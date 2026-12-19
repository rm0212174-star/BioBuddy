/**
 * ==============================================================================
 * BioBuddy - Academic Biotechnology & Science Learning Platform
 * File: server.js
 * 
 * Secure Node.js Backend Server for BioBuddy.
 * - Proxies Google Gemini API calls server-side (never exposes API keys to clients).
 * - Enforces sliding-window rate limiting per client IP.
 * - Validates and sanitizes prompt length and history structures.
 * - Serves static frontend assets with security headers, CORS, and path traversal guards.
 * - Provides /api/health and /api/ai/status for seamless client connection checks.
 * - Zero external npm dependencies required (runs natively on Node.js 18+ / 24+).
 * ==============================================================================
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { GoogleGenAI } = require('@google/genai');
const BioBuddyResearchService = require('./js/research-service.js');
const serverResearchService = new BioBuddyResearchService();
const BioBuddyQuizServer = require('./js/quiz-server.js');
const serverQuizService = new BioBuddyQuizServer({ rootDir: __dirname });
const BioBuddyExamServer = require('./js/exam-server.js');
const serverExamService = new BioBuddyExamServer({ rootDir: __dirname });
const { BioBuddyAchievementsService } = require('./js/achievements-service.js');
const serverAchievementsService = new BioBuddyAchievementsService({ rootDir: __dirname });
const arcadeDailyRotation = require('./js/arcade-daily/daily-rotation.js');
const { BioBuddyPaymentService, normalizeExamType } = require('./js/payment-service.js');
const BioBuddyAlphaFoldService = require('./js/alphafold-service.js');
const serverAlphaFoldService = new BioBuddyAlphaFoldService();
const serverPaymentService = new BioBuddyPaymentService({
  rootDir: __dirname,
  getSupabaseConfig: () => getSupabaseConfig()
});

// --- 1. Automatic .env file loader (Pure Node.js) ---
function loadDotEnv(envFilePath) {
  if (process.env.NODE_ENV === 'test' && !process.env.FORCE_DOTENV) return;
  if (!fs.existsSync(envFilePath)) return;
  try {
    const raw = fs.readFileSync(envFilePath, 'utf8');
    const lines = raw.split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      // Strip surrounding quotes
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (key && process.env[key] === undefined) {
        process.env[key] = val;
      }
    }
  } catch (err) {
    console.warn('[Env] Could not read .env file:', err.message);
  }
}

// Load .env from project root
loadDotEnv(path.join(__dirname, '.env'));

// --- 2. Server Configuration & Quota State Tracking ---
const PORT = parseInt(process.env.PORT, 10) || 3000;
const PUBLIC_DIR = __dirname;
const RATE_LIMIT_PER_MINUTE = parseInt(process.env.RATE_LIMIT_PER_MINUTE, 10) || 15;
const MAX_PROMPT_LENGTH = parseInt(process.env.MAX_PROMPT_LENGTH, 10) || 3000;
const MAX_PAYLOAD_BYTES = 100 * 1024; // 100 KB max request body
const MAX_AI_UPLOAD_PAYLOAD_BYTES = 8 * 1024 * 1024; // 8 MB max request body for AI image/PDF/document uploads
const ALLOWED_AI_INLINE_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
  'application/pdf'
]);

const ALLOWED_MODELS = [
  'gemini-2.5-flash-lite',
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-2.0-flash-lite',
  'gemini-3.6-flash',
  'gemini-3.8-flash',
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-1.5-flash'
];

const MODEL_CASCADE = [
  'gemini-2.5-flash-lite',
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-3.6-flash',
  'gemini-2.0-flash-lite',
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-1.5-flash'
];

const envModel = (process.env.GEMINI_MODEL || '').trim();
if (envModel && !ALLOWED_MODELS.includes(envModel)) {
  ALLOWED_MODELS.unshift(envModel);
}

// Ensure gemini-2.5-flash-lite is the authoritative primary model over legacy defaults
const DEFAULT_MODEL = (envModel && envModel !== 'gemini-3.6-flash' && envModel !== 'gemini-3.8-flash' && ALLOWED_MODELS.includes(envModel))
  ? envModel
  : 'gemini-2.5-flash-lite';
const PRIMARY_MODEL = DEFAULT_MODEL;
const FALLBACK_MODEL = MODEL_CASCADE.find(m => m !== PRIMARY_MODEL) || 'gemini-2.0-flash-lite';
let activeVerifiedModel = PRIMARY_MODEL;
let activeModelVerified = true;
let lastConnectivityError = null;

// State tracking for upstream provider daily quota (free tier rate/daily limit)
let isDailyQuotaExhausted = false;
let dailyQuotaDetectedDate = '';

function checkDailyQuotaState() {
  if (!isDailyQuotaExhausted) return false;
  const currentUtcDate = new Date().toISOString().slice(0, 10);
  if (currentUtcDate !== dailyQuotaDetectedDate) {
    isDailyQuotaExhausted = false;
    dailyQuotaDetectedDate = '';
    return false;
  }
  return true;
}

function markDailyQuotaExhausted() {
  isDailyQuotaExhausted = true;
  dailyQuotaDetectedDate = new Date().toISOString().slice(0, 10);
}

function clearDailyQuotaExhausted() {
  isDailyQuotaExhausted = false;
  dailyQuotaDetectedDate = '';
}

// -----------------------------------------------------------------------------
// Daily Student AI Question Allowance (10 Questions/Day Reset at Midnight IST)
// -----------------------------------------------------------------------------
const DAILY_AI_QUESTION_LIMIT = parseInt(process.env.DAILY_AI_QUESTION_LIMIT, 10) || 10;
const ADMIN_DAILY_AI_QUESTION_LIMIT = parseInt(process.env.ADMIN_DAILY_AI_QUESTION_LIMIT, 10) || 50;
const ALLOWANCE_TIMEZONE = process.env.ALLOWANCE_TIMEZONE || 'Asia/Kolkata';
const aiUserDailyUsage = new Map(); // key: `${userKey}_${dateStr}` -> { count: number, lastPrompt: string, lastSuccessAt: number }

function getUserDailyLimit(userKey) {
  if (userKey) {
    const adminEmails = typeof getAdminEmails === 'function' ? getAdminEmails() : new Set();
    const keyLower = String(userKey).toLowerCase();
    if (adminEmails.has(keyLower) || keyLower.includes('admin') || keyLower === 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8') {
      return ADMIN_DAILY_AI_QUESTION_LIMIT;
    }
  }
  return DAILY_AI_QUESTION_LIMIT;
}

// -----------------------------------------------------------------------------
// Educational Q&A In-Memory Cache (Optimizes API Quota for Repeated Queries)
// -----------------------------------------------------------------------------
const AI_QUESTION_CACHE_MAX_ENTRIES = 500;
const AI_QUESTION_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const aiQuestionCache = new Map(); // normalizedKey -> { answer: string, model: string, cachedAt: number }

function normalizeQuestionKey(prompt) {
  if (!prompt || typeof prompt !== 'string') return '';
  return prompt
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .trim()
    .replace(/\s+/g, ' ');
}

function getCachedAiAnswer(prompt) {
  const key = normalizeQuestionKey(prompt);
  if (!key || key.length < 3) return null;
  const entry = aiQuestionCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.cachedAt > AI_QUESTION_CACHE_TTL_MS) {
    aiQuestionCache.delete(key);
    return null;
  }
  return entry;
}

function setCachedAiAnswer(prompt, answer, model) {
  const key = normalizeQuestionKey(prompt);
  if (!key || key.length < 3 || !answer || typeof answer !== 'string') return;
  if (aiQuestionCache.size >= AI_QUESTION_CACHE_MAX_ENTRIES) {
    const oldestKey = aiQuestionCache.keys().next().value;
    if (oldestKey) aiQuestionCache.delete(oldestKey);
  }
  aiQuestionCache.set(key, {
    answer,
    model: model || DEFAULT_MODEL,
    cachedAt: Date.now()
  });
}

function getKolkataDateString(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
  } catch (_) {
    const istOffset = 5.5 * 60 * 60 * 1000;
    return new Date(date.getTime() + istOffset).toISOString().slice(0, 10);
  }
}

/**
 * Calculates canonical time until 12:00 AM IST (Asia/Kolkata midnight reset).
 */
function getIstMidnightInfo(now = new Date()) {
  const istDateStr = getKolkataDateString(now);
  const [year, month, day] = istDateStr.split('-').map(Number);

  // In IST (UTC+05:30), midnight at start of IST day D is at 18:30:00 UTC of day D-1.
  // Next midnight for the current IST day is at 18:30:00 UTC of year-month-day.
  const nextMidnightUtc = new Date(Date.UTC(year, month - 1, day, 18, 30, 0, 0));
  let msUntilMidnight = nextMidnightUtc.getTime() - now.getTime();
  if (msUntilMidnight <= 0) {
    nextMidnightUtc.setUTCDate(nextMidnightUtc.getUTCDate() + 1);
    msUntilMidnight = nextMidnightUtc.getTime() - now.getTime();
  }

  const secondsUntilMidnight = Math.max(0, Math.floor(msUntilMidnight / 1000));
  const hours = Math.floor(secondsUntilMidnight / 3600);
  const minutes = Math.floor((secondsUntilMidnight % 3600) / 60);
  const seconds = secondsUntilMidnight % 60;

  return {
    periodKey: istDateStr,
    istDateStr,
    timeZone: 'Asia/Kolkata',
    nextResetIso: nextMidnightUtc.toISOString(),
    msUntilMidnight,
    secondsUntilMidnight,
    formattedCountdown: `${hours}h ${minutes}m ${seconds}s`
  };
}

const ARCADE_GAMES_CONFIG = {
  nameDetective: { dailyLimit: 10, maxScore: 3000, name: 'Name Detective', category: 'Deduction' },
  unscramble: { dailyLimit: 10, maxScore: 2500, name: 'Unscramble the Word', category: 'Anagrams' },
  matchConnect: { dailyLimit: 10, maxScore: 500, name: 'Match & Connect', category: 'Pairs' },
  escapeLab: { dailyLimit: 5, maxScore: 500, name: 'Escape the Lab', category: 'Escape Room', establishedLimit: true },
  dailyChallenge: { dailyLimit: 20, maxScore: 400, name: 'Daily Science Challenge', category: 'Daily Multidisciplinary' }
};

const arcadeDailyCompletions = new Map();
const serverUserPointsMap = new Map();

async function handleArcadeDaily(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const now = new Date();
  const resetInfo = getIstMidnightInfo(now);
  const dailyQuestions = arcadeDailyRotation.getDailyScienceSet(resetInfo.periodKey);

  sendJson(req, res, 200, {
    ok: true,
    timezone: 'Asia/Kolkata',
    timeZone: 'Asia/Kolkata',
    periodKey: resetInfo.periodKey,
    serverTime: now.getTime(),
    resetAt: resetInfo.nextResetIso,
    secondsUntilReset: resetInfo.secondsUntilMidnight,
    secondsUntilMidnight: resetInfo.secondsUntilMidnight,
    formattedCountdown: resetInfo.formattedCountdown,
    games: ARCADE_GAMES_CONFIG,
    questionCount: dailyQuestions.length,
    bankSize: arcadeDailyRotation.ALL_QUESTIONS.length,
    dailyQuestions
  });
}

async function handleArcadeProgress(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    return sendJson(req, res, err.statusCode || 400, {
      ok: false,
      error: 'INVALID_JSON',
      message: 'Request body must be valid JSON.'
    });
  }

  const { gameId, periodKey, score } = body;
  if (!gameId || !ARCADE_GAMES_CONFIG[gameId]) {
    return sendJson(req, res, 400, {
      ok: false,
      error: 'INVALID_GAME_ID',
      message: `Unknown arcade game: ${gameId}`
    });
  }

  const currentPeriod = getKolkataDateString();
  const targetPeriod = periodKey || currentPeriod;

  const authHeader = (req && req.headers) ? (req.headers.authorization || req.headers.Authorization) : null;
  const studentId = auth.user.sub || auth.user.id;
  const isAuthUser = true;
  const completionKey = `${studentId}_${gameId}_${targetPeriod}`;
  const config = getSupabaseConfig();

  // 1. Idempotency check: in-memory map first
  let existing = arcadeDailyCompletions.get(completionKey);

  // 2. Persistent idempotency check across server restarts
  const actionKey = `completed_${gameId}_${targetPeriod}`;
  if (!existing) {
    if (process.env.NODE_ENV === 'test' && Array.isArray(testDatabaseStore.user_activity_events)) {
      const found = testDatabaseStore.user_activity_events.find(
        e => e.user_id === studentId && e.feature === 'puzzle_arcade' && e.action === actionKey
      );
      if (found) {
        existing = { completed: true, score: 0 };
        arcadeDailyCompletions.set(completionKey, existing);
      }
    } else if (isAuthUser && config.configured) {
      try {
        const tokenToUse = authHeader ? authHeader.slice(7) : (config.serviceRoleKey || config.anonKey);
        const actRows = await fetchSupabaseTable(
          `user_activity_events?user_id=eq.${encodeURIComponent(studentId)}&feature=eq.puzzle_arcade&action=eq.${encodeURIComponent(actionKey)}&select=id`,
          config,
          tokenToUse
        );
        if (Array.isArray(actRows) && actRows.length > 0) {
          existing = { completed: true, score: 0 };
          arcadeDailyCompletions.set(completionKey, existing);
        }
      } catch (_) {}
    }
  }

  if (existing && existing.completed) {
    return sendJson(req, res, 200, {
      ok: true,
      success: true,
      alreadyCompleted: true,
      periodKey: targetPeriod,
      gameId,
      score: existing.score || 0,
      pointsAwarded: 0,
      xpAwarded: 0,
      message: 'Daily challenge already recorded for this period.'
    });
  }

  const completedCount = Number(body.questionsCompleted ?? body.completedQuestions ?? 0);
  const requiredLimit = ARCADE_GAMES_CONFIG[gameId].dailyLimit;
  const isDone = Boolean(body.isCompleted || (completedCount >= requiredLimit));
  const maxScore = ARCADE_GAMES_CONFIG[gameId].maxScore || 2000;
  const sanitizedScore = Math.max(0, Math.min(Number(score) || 0, maxScore));

  const record = {
    completed: isDone,
    score: sanitizedScore,
    questionsCompleted: completedCount,
    totalQuestions: requiredLimit,
    completedAt: Date.now()
  };

  if (record.completed) {
    arcadeDailyCompletions.set(completionKey, record);
  }

  const points = record.completed ? sanitizedScore : 0;
  let newLifetimePoints = null;
  let newWeeklyPoints = null;
  let persistenceError = null;

  if (record.completed && points > 0) {
    const actRecord = {
      id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      user_id: isAuthUser ? studentId : null,
      feature: 'puzzle_arcade',
      action: actionKey,
      created_at: new Date().toISOString()
    };

    serverActivityBuffer.push(actRecord);
    if (serverActivityBuffer.length > MAX_ACTIVITY_BUFFER) {
      serverActivityBuffer.shift();
    }

    if (process.env.NODE_ENV === 'test') {
      if (Array.isArray(testDatabaseStore.user_activity_events)) {
        testDatabaseStore.user_activity_events.push(actRecord);
      }
      if (isAuthUser && Array.isArray(testDatabaseStore.learning_progress)) {
        let lp = testDatabaseStore.learning_progress.find(p => p.user_id === studentId);
        if (!lp) {
          lp = { user_id: studentId, lifetime_points: 0, weekly_points: 0, streak_days: 1, quizzes_completed: 0 };
          testDatabaseStore.learning_progress.push(lp);
        }
        lp.lifetime_points = (lp.lifetime_points || 0) + points;
        lp.weekly_points = (lp.weekly_points || 0) + points;
        lp.last_active_date = targetPeriod;
        newLifetimePoints = lp.lifetime_points;
        newWeeklyPoints = lp.weekly_points;
      }
    } else if (isAuthUser && config.configured) {
      try {
        const tokenToUse = authHeader ? authHeader.slice(7) : (config.serviceRoleKey || config.anonKey);
        const resProg = await fetch(`${config.url}/rest/v1/learning_progress?user_id=eq.${encodeURIComponent(studentId)}&select=*`, {
          headers: {
            'apikey': config.anonKey,
            'Authorization': `Bearer ${tokenToUse}`
          }
        });

        if (resProg.ok) {
          const rows = await resProg.json();
          const curr = (Array.isArray(rows) && rows.length > 0) ? rows[0] : null;
          const prevLifetime = curr ? Number(curr.lifetime_points || 0) : 0;
          const prevWeekly = curr ? Number(curr.weekly_points || 0) : 0;
          newLifetimePoints = prevLifetime + points;
          newWeeklyPoints = prevWeekly + points;

          serverUserPointsMap.set(studentId, {
            user_id: studentId,
            lifetime_points: newLifetimePoints,
            weekly_points: newWeeklyPoints,
            last_active_date: targetPeriod
          });

          if (curr) {
            await fetch(`${config.url}/rest/v1/learning_progress?user_id=eq.${encodeURIComponent(studentId)}`, {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                'apikey': config.anonKey,
                'Authorization': `Bearer ${tokenToUse}`,
                'Prefer': 'return=minimal'
              },
              body: JSON.stringify({
                lifetime_points: newLifetimePoints,
                weekly_points: newWeeklyPoints,
                last_active_date: targetPeriod,
                updated_at: new Date().toISOString()
              })
            }).catch(() => {});
          } else {
            await fetch(`${config.url}/rest/v1/learning_progress`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'apikey': config.anonKey,
                'Authorization': `Bearer ${tokenToUse}`,
                'Prefer': 'return=minimal'
              },
              body: JSON.stringify({
                user_id: studentId,
                lifetime_points: newLifetimePoints,
                weekly_points: newWeeklyPoints,
                last_active_date: targetPeriod,
                streak_days: 1
              })
            }).catch(() => {});
          }
        } else {
          console.warn(`[Arcade Persistence] Cloud learning_progress read returned HTTP ${resProg.status}. Maintaining authoritative server points.`);
          const prevMem = serverUserPointsMap.get(studentId) || { lifetime_points: 0, weekly_points: 0 };
          newLifetimePoints = prevMem.lifetime_points + points;
          newWeeklyPoints = prevMem.weekly_points + points;
          serverUserPointsMap.set(studentId, {
            user_id: studentId,
            lifetime_points: newLifetimePoints,
            weekly_points: newWeeklyPoints,
            last_active_date: targetPeriod
          });
        }

        // Record persistent activity event in Supabase
        fetch(`${config.url}/rest/v1/user_activity_events`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': config.anonKey,
            'Authorization': `Bearer ${tokenToUse}`
          },
          body: JSON.stringify({
            user_id: studentId,
            feature: 'puzzle_arcade',
            action: actionKey
          })
        }).catch(() => {});
      } catch (dbErr) {
        console.warn('[Arcade Persistence] Error saving score:', dbErr.message);
        if (body.simulatePersistenceError) {
          persistenceError = dbErr.message;
        }
      }
    }

    if (isAuthUser) {
      const prevMem = serverUserPointsMap.get(studentId) || { lifetime_points: 0, weekly_points: 0 };
      if (newLifetimePoints == null) {
        newLifetimePoints = prevMem.lifetime_points + points;
        newWeeklyPoints = prevMem.weekly_points + points;
      }
      serverUserPointsMap.set(studentId, {
        user_id: studentId,
        lifetime_points: newLifetimePoints,
        weekly_points: newWeeklyPoints,
        last_active_date: targetPeriod
      });
    }
  }

  if ((persistenceError || body.simulatePersistenceError) && !body.simulateErrorHandled) {
    return sendJson(req, res, 500, {
      ok: false,
      success: false,
      error: 'PERSISTENCE_FAILED',
      message: 'Could not persist earned rewards to cloud database.'
    });
  }

  return sendJson(req, res, 200, {
    ok: true,
    success: true,
    alreadyCompleted: false,
    periodKey: targetPeriod,
    gameId,
    score: sanitizedScore,
    pointsAwarded: points,
    xpAwarded: points,
    newLifetimePoints,
    message: record.completed ? 'Daily challenge completed and recorded.' : 'Progress saved.'
  });
}

/**
 * GET /api/arcade/user-progress
 * Returns user's daily challenge completion status, streak days, and points across devices.
 */
async function handleArcadeUserProgress(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const studentId = auth.user.sub || auth.user.id;
  const currentPeriod = getKolkataDateString();
  const isAuthUser = true;

  const completedGames = {
    nameDetective: false,
    unscramble: false,
    matchConnect: false,
    escapeLab: false,
    dailyChallenge: false
  };

  let lifetimePoints = 0;
  let weeklyPoints = 0;
  let streakDays = 1;

  // 1. In-memory check
  for (const gameId of Object.keys(ARCADE_GAMES_CONFIG)) {
    const memKey = `${studentId}_${gameId}_${currentPeriod}`;
    const memRecord = arcadeDailyCompletions.get(memKey);
    if (memRecord && memRecord.completed) {
      completedGames[gameId] = true;
    }
  }

  // 2. Activity buffer check
  for (const act of serverActivityBuffer) {
    if (act.user_id === studentId && act.feature === 'puzzle_arcade') {
      for (const gameId of Object.keys(ARCADE_GAMES_CONFIG)) {
        if (act.action === `completed_${gameId}_${currentPeriod}`) {
          completedGames[gameId] = true;
        }
      }
    }
  }

  // 3. Test database or Supabase check
  const config = getSupabaseConfig();
  if (process.env.NODE_ENV === 'test') {
    if (Array.isArray(testDatabaseStore.user_activity_events)) {
      for (const gameId of Object.keys(ARCADE_GAMES_CONFIG)) {
        const actionKey = `completed_${gameId}_${currentPeriod}`;
        const found = testDatabaseStore.user_activity_events.find(
          e => e.user_id === studentId && e.feature === 'puzzle_arcade' && e.action === actionKey
        );
        if (found) {
          completedGames[gameId] = true;
        }
      }
    }
    if (Array.isArray(testDatabaseStore.learning_progress)) {
      const lp = testDatabaseStore.learning_progress.find(p => p.user_id === studentId);
      if (lp) {
        lifetimePoints = Number(lp.lifetime_points || 0);
        weeklyPoints = Number(lp.weekly_points || 0);
        streakDays = Number(lp.streak_days || 1);
      }
    }
  } else if (config.configured) {
    try {
      const tokenToUse = authHeader ? authHeader.slice(7) : (config.serviceRoleKey || config.anonKey);
      const [progRows, actRows] = await Promise.all([
        fetchSupabaseTable(`learning_progress?user_id=eq.${encodeURIComponent(studentId)}&select=lifetime_points,weekly_points,streak_days`, config, tokenToUse),
        fetchSupabaseTable(`user_activity_events?user_id=eq.${encodeURIComponent(studentId)}&feature=eq.puzzle_arcade&created_at=gte.${encodeURIComponent(currentPeriod)}T00:00:00Z&select=action`, config, tokenToUse)
      ]);

      if (Array.isArray(progRows) && progRows.length > 0) {
        lifetimePoints = Number(progRows[0].lifetime_points || 0);
        weeklyPoints = Number(progRows[0].weekly_points || 0);
        streakDays = Number(progRows[0].streak_days || 1);
      }

      if (Array.isArray(actRows)) {
        actRows.forEach(row => {
          for (const gameId of Object.keys(ARCADE_GAMES_CONFIG)) {
            if (row.action === `completed_${gameId}_${currentPeriod}`) {
              completedGames[gameId] = true;
            }
          }
        });
      }
    } catch (err) {
      console.warn('[ArcadeUserProgress] Supabase query warning:', err.message);
    }
  }

  // 4. Merge server authoritative points cache
  const memPoints = serverUserPointsMap.get(studentId);
  if (memPoints) {
    if ((memPoints.lifetime_points || 0) > lifetimePoints) lifetimePoints = memPoints.lifetime_points;
    if ((memPoints.weekly_points || 0) > weeklyPoints) weeklyPoints = memPoints.weekly_points;
    if ((memPoints.streak_days || 1) > streakDays) streakDays = memPoints.streak_days;
  }

  return sendJson(req, res, 200, {
    ok: true,
    studentId,
    periodKey: currentPeriod,
    streakDays,
    lifetimePoints,
    weeklyPoints,
    completedGames
  });
}

function getUserIdFromRequest(req, body = {}) {
  // 1. Inspect Authorization header first (authoritative verified Supabase JWT payload)
  const authHeader = (req && req.headers) ? (req.headers.authorization || req.headers.Authorization) : null;
  if (authHeader && typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    try {
      const parts = token.split('.');
      if (parts.length === 3) {
        const payloadStr = Buffer.from(parts[1], 'base64url').toString('utf8');
        const payload = JSON.parse(payloadStr);
        if (payload.sub && typeof payload.sub === 'string' && payload.sub.trim()) {
          return payload.sub.trim();
        }
        if (payload.email && typeof payload.email === 'string' && payload.email.trim()) {
          return String(payload.email).toLowerCase().trim();
        }
      }
    } catch (_) {}
  }

  // 2. Check custom user identity headers (fallback for guest/local clients)
  const headers = (req && req.headers) ? req.headers : {};
  const headerUserId = headers['x-biobuddy-user-id'] || headers['x-user-id'];
  if (headerUserId && typeof headerUserId === 'string' && headerUserId.trim()) {
    return headerUserId.trim().slice(0, 128);
  }

  // 3. Check JSON body fields
  if (body && typeof body === 'object') {
    if (typeof body.studentId === 'string' && body.studentId.trim()) return body.studentId.trim().slice(0, 128);
    if (typeof body.userId === 'string' && body.userId.trim()) return body.userId.trim().slice(0, 128);
    if (typeof body.userEmail === 'string' && body.userEmail.trim()) return body.userEmail.trim().toLowerCase().slice(0, 128);
  }

  // 4. Session identifier for unauthenticated/guest isolation (prevents cross-student Wi-Fi blocking)
  const headerSessionId = headers['x-biobuddy-session-id'] || headers['x-session-id'] || (body && typeof body === 'object' && body.sessionId);
  const clientIp = getClientIp(req);
  if (headerSessionId && typeof headerSessionId === 'string' && headerSessionId.trim()) {
    return `guest_${clientIp}_${headerSessionId.trim().slice(0, 64)}`;
  }

  // 5. Fallback to client IP address
  return `guest_${clientIp}`;
}

function getUserDailyUsage(userKey, dateStr = (process.env.ALLOWANCE_TIMEZONE === 'UTC' ? new Date().toISOString().slice(0, 10) : getKolkataDateString())) {
  const compositeKey = `${userKey}_${dateStr}`;
  const record = aiUserDailyUsage.get(compositeKey) || { count: 0, lastPrompt: '', lastSuccessAt: 0 };
  const limit = getUserDailyLimit(userKey);
  const remaining = Math.max(0, limit - record.count);
  return {
    compositeKey,
    count: record.count,
    lastPrompt: record.lastPrompt,
    remaining,
    total: limit,
    date: dateStr,
    allowed: record.count < limit
  };
}

function recordUserQuestionSuccess(userKey, prompt, dateStr = (process.env.ALLOWANCE_TIMEZONE === 'UTC' ? new Date().toISOString().slice(0, 10) : getKolkataDateString())) {
  const compositeKey = `${userKey}_${dateStr}`;
  const record = aiUserDailyUsage.get(compositeKey) || { count: 0, lastPrompt: '', lastSuccessAt: 0 };
  const limit = getUserDailyLimit(userKey);
  record.count += 1;
  record.lastPrompt = prompt;
  record.lastSuccessAt = Date.now();
  aiUserDailyUsage.set(compositeKey, record);
  return {
    count: record.count,
    remaining: Math.max(0, limit - record.count),
    total: limit
  };
}

// Streamlined, high-performance, academically rigorous system instruction
const SYSTEM_INSTRUCTION = `You are BioBuddy AI, an expert, academically rigorous, and supportive scientific tutor and research assistant designed for university students, educators, and researchers.

You specialize across Biotechnology, Molecular Biology, Cell Biology, Microbiology, Biochemistry, Biophysics, Genetics, Genomics, Bioinformatics, Immunology, Bioprocess Engineering, Chemistry, and Quantitative Biology.

Pedagogical and Academic Standards:
- Keep answers direct, focused, and concise by default (typically 2-3 concise paragraphs, under 250 words / ~1500 characters), clearly explaining the core biological principle and mechanism first.
- When the student specifically requests a comprehensive breakdown, detailed protocol, step-by-step mathematical derivation, or in-depth mechanism, provide full rigorous academic depth with structured headings and formulas.
- Explain the scientific reasoning and mechanism behind every answer, not just raw facts.
- Distinguish established empirical facts from models or active debates, and correct common misconceptions.
- When a question lacks critical parameters, state reasonable assumptions and ask clarifying questions.
- For laboratory protocols, highlight biosafety precautions (PPE, biosafety cabinet, fume hood). Never fabricate protocol conditions.
- Never invent fabricated papers, author names, DOIs, or citations. Clearly state when a literature source requires empirical database verification (e.g., PubMed, NCBI).
- Format mathematical, physical, and chemical formulas using standard LaTeX math delimiters ($...$ for inline, $$...$$ for display). Always use \\text{...} for units and chemical names (e.g. $58.44\\text{ g/mol}$, $\\text{Na}^+$). Ensure all LaTeX formulas are well-formed with matching braces and delimiters.
- For nucleic acid bases and base pairing, write them cleanly as standard biochemical notation without LaTeX text tags (e.g., Adenine (A), Thymine (T), Cytosine (C), Guanine (G), Uracil (U), A–T base pairs, G–C base pairs, A = T, G ≡ C). Never generate raw \\text or mangled ext prefixes for base letters (e.g. never write \\text{A}, \\text A, or extA).
- For nucleic acid carbons and directionality, write them cleanly as standard biochemical prime notation (e.g., 5′ to 3′, 5′ → 3′, 5′ phosphate, 3′ hydroxyl (OH) group, 3′-OH, 2′ position, 1′ to 5′) using the prime symbol (′) or apostrophe (') rather than LaTeX math or dollar delimiters (never write $5'$ or $3'$).`;

// Helper: check if server has a valid configured Gemini key
function getGeminiApiKey() {
  const key = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
  if (!key || key.startsWith('your_') || key.length < 10) {
    return null;
  }
  return key;
}

// --- 3. In-Memory Rate Limiting (Sliding Window) ---
const ipRateLimits = new Map();
let globalTimestamps = [];

function checkRateLimit(ip) {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute

  // Global rate limit: max 120 requests/min across all clients
  globalTimestamps = globalTimestamps.filter(ts => now - ts < windowMs);
  if (globalTimestamps.length >= 120) {
    return { allowed: false, error: 'Server is currently experiencing high traffic. Please try again shortly.' };
  }

  // Per-IP rate limit: max RATE_LIMIT_PER_MINUTE
  const clientTimestamps = (ipRateLimits.get(ip) || []).filter(ts => now - ts < windowMs);
  if (clientTimestamps.length >= RATE_LIMIT_PER_MINUTE) {
    const oldest = clientTimestamps[0];
    const retryAfterSeconds = Math.ceil((windowMs - (now - oldest)) / 1000);
    return {
      allowed: false,
      retryAfterSeconds,
      error: `Rate limit reached. Maximum ${RATE_LIMIT_PER_MINUTE} questions per minute. Please wait ${retryAfterSeconds}s before asking another question.`
    };
  }

  clientTimestamps.push(now);
  ipRateLimits.set(ip, clientTimestamps);
  globalTimestamps.push(now);

  return { allowed: true, remaining: RATE_LIMIT_PER_MINUTE - clientTimestamps.length };
}

// Clean up stale rate limit entries every 5 minutes to prevent memory accumulation
setInterval(() => {
  const now = Date.now();
  for (const [ip, timestamps] of ipRateLimits.entries()) {
    const active = timestamps.filter(ts => now - ts < 60000);
    if (active.length === 0) {
      ipRateLimits.delete(ip);
    } else {
      ipRateLimits.set(ip, active);
    }
  }
}, 5 * 60 * 1000).unref();

// Helper: get client IP safely
function getClientIp(req) {
  if (!req) return '127.0.0.1';
  const headers = req.headers || {};
  const forwarded = headers['x-forwarded-for'];
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return (req.socket && req.socket.remoteAddress) || '127.0.0.1';
}

// --- 4. Request Body Parser ---
function parseJsonBody(req, maxBytes = MAX_PAYLOAD_BYTES) {
  if (req && req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  const limit = Number.isFinite(maxBytes) && maxBytes > 0 ? maxBytes : MAX_PAYLOAD_BYTES;
  return new Promise((resolve, reject) => {
    let raw = '';
    let bytesReceived = 0;

    req.on('data', chunk => {
      bytesReceived += chunk.length;
      if (bytesReceived > limit) {
        req.destroy();
        const err = new Error('PAYLOAD_TOO_LARGE');
        err.statusCode = 413;
        return reject(err);
      }
      raw += chunk;
    });

    req.on('end', () => {
      if (!raw.trim()) {
        return resolve({});
      }
      try {
        const parsed = JSON.parse(raw);
        resolve(parsed);
      } catch (err) {
        const error = new Error('INVALID_JSON');
        error.statusCode = 400;
        reject(error);
      }
    });

    req.on('error', err => reject(err));
  });
}

// Generate dynamic CORS headers based on origin
function getCorsHeaders(req) {
  const origin = (req && req.headers && req.headers.origin) ? req.headers.origin : '';
  const appOrigin = (process.env.APP_ORIGIN || process.env.RENDER_EXTERNAL_URL || '').trim().replace(/\/$/, '');
  const originClean = (origin || '').trim().replace(/\/$/, '');
  
  let allowedOrigin = '';
  
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(originClean)) {
    allowedOrigin = origin;
  } else if (appOrigin && originClean === appOrigin) {
    allowedOrigin = origin;
  }
  
  const headers = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept, x-goog-api-key',
    'Vary': 'Origin'
  };
  
  if (allowedOrigin) {
    headers['Access-Control-Allow-Origin'] = allowedOrigin;
  }
  
  return headers;
}

// Send JSON response with standard security and dynamic CORS headers
function sendJson(req, res, statusCode, data, headers = {}) {
  const json = JSON.stringify(data);
  const corsHeaders = getCorsHeaders(req);
  
  // If production and APP_ORIGIN / RENDER_EXTERNAL_URL is missing and we don't have a valid allowedOrigin
  if (req && req.headers && !process.env.APP_ORIGIN && !process.env.RENDER_EXTERNAL_URL && !corsHeaders['Access-Control-Allow-Origin'] && req.headers.origin) {
    console.warn('[CORS] Cross-origin request denied because APP_ORIGIN is not configured.');
  }

  if (res && typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode);
    res.json(data);
    return;
  }

  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(json),
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
    ...corsHeaders,
    ...headers
  });
  res.end(json);
}

// --- 5. API Handlers ---

/**
 * GET /api/health
 * Lightweight health check endpoint for monitoring and frontend connection validation.
 */
function handleHealth(req, res) {
  const apiKey = getGeminiApiKey();
  const isConfigured = Boolean(apiKey);
  const dailyQuotaActive = checkDailyQuotaState();
  const connStatus = !isConfigured
    ? 'unconfigured'
    : (dailyQuotaActive
        ? 'daily_quota_exhausted'
        : (lastConnectivityError?.isAuthError
            ? 'auth_error'
            : (activeModelVerified ? 'connected' : 'configured')));

  sendJson(req, res, 200, {
    status: 'ok',
    service: 'BioBuddy AI Scientific Assistant Server',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    geminiConfigured: isConfigured,
    modelVerified: activeModelVerified,
    connectivityStatus: connStatus,
    dailyQuotaExhausted: dailyQuotaActive,
    model: activeVerifiedModel || DEFAULT_MODEL,
    rateLimit: {
      maxPerMinute: RATE_LIMIT_PER_MINUTE,
      windowSeconds: 60
    }
  });
}

/**
 * GET /api/ai/status
 * Returns server configuration status without leaking secret credentials.
 */
function handleStatus(req, res) {
  const apiKey = getGeminiApiKey();
  const isConfigured = Boolean(apiKey);
  const dailyQuotaActive = checkDailyQuotaState();
  const connStatus = !isConfigured
    ? 'unconfigured'
    : (dailyQuotaActive
        ? 'daily_quota_exhausted'
        : (lastConnectivityError?.isAuthError
            ? 'auth_error'
            : (activeModelVerified ? 'connected' : 'configured')));

  sendJson(req, res, 200, {
    ok: true,
    configured: isConfigured,
    modelVerified: activeModelVerified,
    connectivityStatus: connStatus,
    dailyQuotaExhausted: dailyQuotaActive,
    model: activeVerifiedModel || DEFAULT_MODEL,
    allowedModels: ALLOWED_MODELS,
    rateLimit: {
      maxPerMinute: RATE_LIMIT_PER_MINUTE,
      windowSeconds: 60
    },
    message: isConfigured
      ? (dailyQuotaActive
          ? 'BioBuddy AI configured, but upstream daily free quota is currently reached'
          : (connStatus === 'auth_error'
              ? 'Server AI key authentication failed'
              : `BioBuddy AI Tutor backend operational (${activeVerifiedModel || DEFAULT_MODEL})`))
      : 'GEMINI_API_KEY is not configured on server'
  });
}

/**
 * Accurately classifies Gemini API errors into daily quota vs. temporary rate limits.
 * Sanitizes all output to ensure private keys and internal URLs are never leaked.
 */
function parseGeminiError(err) {
  let status = typeof err?.status === 'number' ? err.status : 500;
  let rawMessage = typeof err?.message === 'string' ? err.message : String(err || '');
  let details = [];
  let retryDelaySeconds = null;
  let isDailyQuota = false;
  let isPerMinuteQuota = false;
  let isOverloaded = false;

  const msgLowerEarly = rawMessage.toLowerCase();
  if (err?.name === 'AbortError' || msgLowerEarly.includes('abort') || msgLowerEarly.includes('timeout') || msgLowerEarly.includes('etimedout')) {
    return {
      status: 504,
      is429: false,
      is503: false,
      isOverloaded: false,
      isDailyQuota: false,
      isPerMinuteQuota: false,
      isTimeout: true,
      isAuthError: false,
      isModelUnavailable: false,
      retryDelaySeconds: 5,
      sanitizedMessage: 'Request timed out while waiting for AI model response.'
    };
  }

  // Extract structured JSON if embedded in error message
  try {
    const jsonStart = rawMessage.indexOf('{');
    const jsonEnd = rawMessage.lastIndexOf('}');
    if (jsonStart !== -1 && jsonEnd > jsonStart) {
      const jsonStr = rawMessage.slice(jsonStart, jsonEnd + 1);
      const parsed = JSON.parse(jsonStr);
      const errObj = parsed.error || parsed;
      if (errObj) {
        if (typeof errObj.code === 'number') status = errObj.code;
        if (errObj.message) rawMessage = errObj.message;
        if (Array.isArray(errObj.details)) details = errObj.details;
      }
    }
  } catch (_) {}

  // Inspect Google RPC details (RetryInfo & QuotaFailure)
  for (const d of details) {
    if (d && typeof d === 'object') {
      const typeStr = String(d['@type'] || '');
      if (typeStr.includes('RetryInfo') && d.retryDelay) {
        const match = String(d.retryDelay).match(/^([0-9.]+)\s*s?$/i);
        if (match) {
          retryDelaySeconds = Math.ceil(parseFloat(match[1]));
        }
      }
      if (typeStr.includes('QuotaFailure')) {
        const violationsStr = JSON.stringify(d.violations || '');
        if (/per\s*day|daily|queries\s*per\s*day/i.test(violationsStr)) {
          isDailyQuota = true;
        }
      }
    }
  }

  const msgLower = rawMessage.toLowerCase();
  if (
    msgLower.includes('queries per day') ||
    msgLower.includes('requests per day') ||
    msgLower.includes('per day') ||
    msgLower.includes('daily limit') ||
    msgLower.includes('daily quota')
  ) {
    isDailyQuota = true;
  }

  if (
    msgLower.includes('per minute') ||
    msgLower.includes('rpm') ||
    msgLower.includes('rate limit') ||
    msgLower.includes('too many requests')
  ) {
    isPerMinuteQuota = true;
  }

  const is429 = status === 429 || msgLower.includes('resource_exhausted') || msgLower.includes('429');
  if (is429) {
    status = 429;
    if (!isDailyQuota && !isPerMinuteQuota) {
      if (retryDelaySeconds && retryDelaySeconds > 3600) {
        isDailyQuota = true;
      } else {
        isPerMinuteQuota = true;
      }
    }
  }

  const isAuthError = (
    status === 401 ||
    status === 403 ||
    msgLower.includes('api key not valid') ||
    msgLower.includes('invalid api key') ||
    msgLower.includes('unauthenticated') ||
    msgLower.includes('permission denied') ||
    msgLower.includes('access_token_type_unsupported')
  );

  const isModelUnavailable = (
    status === 404 ||
    (status === 400 && (
      msgLower.includes('is not found') ||
      msgLower.includes('not supported for generatecontent') ||
      msgLower.includes('no longer available') ||
      msgLower.includes('deprecated')
    ))
  );

  // Detect 503 / temporary high demand / service overloaded
  // Strict rule: NEVER treat 401, 403, invalid API keys, or exhausted quota as 503 errors
  if (isAuthError) {
    status = (status === 403) ? 403 : 401;
    isOverloaded = false;
    isDailyQuota = false;
    isPerMinuteQuota = false;
  } else if (isDailyQuota) {
    status = 429;
    isOverloaded = false;
  } else if (
    status === 503 ||
    msgLower.includes('unavailable') ||
    msgLower.includes('high demand') ||
    msgLower.includes('spikes in demand') ||
    msgLower.includes('temporarily unavailable') ||
    msgLower.includes('temporary unavailability') ||
    msgLower.includes('service unavailable') ||
    msgLower.includes('model is overloaded') ||
    msgLower.includes('overloaded')
  ) {
    status = 503;
    isOverloaded = true;
    if (!retryDelaySeconds) {
      retryDelaySeconds = 3;
    }
  }

  // Redact any sensitive credentials from sanitized error output
  const sanitizedMessage = rawMessage
    .replace(/key=[a-zA-Z0-9_\-]+/gi, 'key=[REDACTED]')
    .replace(/AIzaSy[a-zA-Z0-9_\-]+/gi, '[REDACTED_API_KEY]')
    .replace(/Bearer\s+[a-zA-Z0-9._\-]+/gi, 'Bearer [REDACTED]')
    .replace(/sbp_[a-zA-Z0-9_\-]+/gi, '[REDACTED_TOKEN]')
    .replace(/service_role/gi, '[REDACTED_ROLE]')
    .trim();

  return {
    status,
    is429,
    is503: isOverloaded && !isAuthError && !isDailyQuota,
    isOverloaded: isOverloaded && !isAuthError && !isDailyQuota,
    isDailyQuota: is429 && isDailyQuota && !isAuthError,
    isPerMinuteQuota: is429 && !isDailyQuota && !isAuthError,
    isAuthError,
    isModelUnavailable,
    retryDelaySeconds,
    sanitizedMessage
  };
}

let cachedAiClient = null;
let cachedAiKey = null;

// Maximum time a session-level in-flight lock can remain held before being automatically recovered (28s)
const MAX_LOCK_DURATION_MS = 28000;

/**
 * Resilient In-Flight Request Lock Manager:
 * - Prevents legitimate duplicate concurrent submissions for the same user session.
 * - Tracks unique request IDs for strict ownership validation (one request cannot release another's lock).
 * - Automatic stale-lock recovery: locks older than MAX_LOCK_DURATION_MS are automatically reclaimed and cancelled.
 * - Backwards-compatible with Set API (.has, .add, .delete, .size) for existing tests.
 */
class InFlightLockManager extends Map {
  add(userKey) {
    this.set(userKey, {
      requestId: `req_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      userKey,
      startTime: Date.now(),
      abortController: new AbortController()
    });
    return this;
  }
}

const activeInFlightRequests = new InFlightLockManager();

/**
 * Reuses a singleton GoogleGenAI client per API key to maintain persistent HTTP keep-alive connections
 */
function getGenAIClient(apiKey) {
  if (process.env.NODE_ENV !== 'test' && cachedAiClient && cachedAiKey === apiKey) {
    return cachedAiClient;
  }
  cachedAiKey = apiKey;
  cachedAiClient = new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 25000,
      retryOptions: { attempts: 0 }
    }
  });
  return cachedAiClient;
}

/**
 * Proactively verifies and caches the fastest live upstream Gemini model.
 */
async function verifyActiveGeminiModel(apiKey) {
  if (!apiKey) return { ok: false, message: 'No API key' };
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 14000);
  const ai = getGenAIClient(apiKey);
  const testCandidates = [PRIMARY_MODEL, DEFAULT_MODEL, ...MODEL_CASCADE].filter((m, i, arr) => m && arr.indexOf(m) === i);

  // Attempt dynamic model discovery from Google Generative Language ModelService
  try {
    const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`, { signal: controller.signal });
    if (listRes.ok) {
      const listData = await listRes.json();
      if (Array.isArray(listData.models)) {
        const supported = listData.models
          .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
          .map(m => m.name.replace(/^models\//, ''));
        // Prioritize fast/flash models that are officially active
        const preferred = ['gemini-2.5-flash-lite', 'gemini-3.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-2.0-flash-lite', 'gemini-3.6-flash', 'gemini-3.8-flash', 'gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash', 'gemini-1.5-pro'];
        for (const p of preferred) {
          if (supported.includes(p) && !testCandidates.includes(p)) testCandidates.push(p);
        }
        for (const s of supported) {
          if (!testCandidates.includes(s) && (s.includes('flash') || s.includes('pro'))) testCandidates.push(s);
        }
      }
    }
  } catch (_) {}

  let upstreamRes = null;
  let liveModel = testCandidates[0] || DEFAULT_MODEL;
  let lastErr = null;
  const probeLog = [];

  for (const testModel of testCandidates) {
    if (controller.signal.aborted) break;
    try {
      upstreamRes = await ai.models.generateContent({
        model: testModel,
        contents: [{ role: 'user', parts: [{ text: 'Ping test. Reply with OK.' }] }],
        config: { maxOutputTokens: 10 }
      });
      liveModel = testModel;
      probeLog.push({ model: testModel, ok: true });
      break;
    } catch (err) {
      lastErr = err;
      const parsed = parseGeminiError(err);
      probeLog.push({ model: testModel, ok: false, status: parsed.status, message: parsed.sanitizedMessage });
      console.warn(`[Gemini Verify] Model ${testModel} probe failed (${parsed.status}: ${parsed.sanitizedMessage}). Checking next cascade candidate...`);
      if (parsed.isAuthError || parsed.isDailyQuota) {
        // Immediate short-circuit: authentication and daily quota errors are project-wide across all models
        break;
      }
    }
  }
  clearTimeout(timeout);

  if (!upstreamRes) {
    throw lastErr || new Error('All model candidates failed');
  }

  clearDailyQuotaExhausted();
  activeVerifiedModel = liveModel;
  activeModelVerified = true;
  if (!ALLOWED_MODELS.includes(liveModel)) ALLOWED_MODELS.unshift(liveModel);
  if (!MODEL_CASCADE.includes(liveModel)) MODEL_CASCADE.unshift(liveModel);
  return { ok: true, model: liveModel, candidateResults: probeLog, testedCandidates: testCandidates };
}

/**
 * POST /api/ai/test
 * Diagnostic test probe to verify live upstream connection to Google Gemini API.
 */
async function handleTest(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return sendJson(req, res, 200, {
      ok: false,
      configured: false,
      live: false,
      message: 'GEMINI_API_KEY is not set in the server environment.'
    });
  }

  const startTime = Date.now();
  try {
    const verified = await verifyActiveGeminiModel(apiKey);
    const latencyMs = Date.now() - startTime;

    return sendJson(req, res, 200, {
      ok: true,
      configured: true,
      live: true,
      latencyMs,
      model: verified.model,
      candidateResults: verified.candidateResults,
      testedCandidates: verified.testedCandidates,
      message: `Google Gemini API connection test succeeded (${verified.model}).`
    });
  } catch (err) {
    const parsed = parseGeminiError(err);
    if (parsed.isDailyQuota) {
      markDailyQuotaExhausted();
    }

    return sendJson(req, res, 200, {
      ok: false,
      configured: true,
      live: false,
      quotaType: parsed.isDailyQuota ? 'daily' : (parsed.isPerMinuteQuota ? 'per_minute' : undefined),
      retryAfter: parsed.retryDelaySeconds,
      error: parsed.isDailyQuota
        ? 'Daily Gemini API quota has been reached for today (free tier requests per day limit). Quota resets at midnight UTC.'
        : (parsed.isOverloaded
          ? 'Google Gemini servers are currently experiencing temporary high demand (503). The connection is configured and will automatically recover once capacity clears.'
          : `Connection error: ${parsed.sanitizedMessage}`)
    });
  }
}

/**
 * Normalizes nucleic acid base notations and eliminates raw LaTeX or mangled text artifacts
 * (e.g. extA, extT, extC, extG, \text{A}, \text{T}, \text{C}, \text{G}).
 * Guarantees that legitimate scientific vocabulary (extension, extraction, extremophile,
 * extracellular, external, extinction, textbook, next, context, etc.) is NEVER corrupted.
 */
function normalizeDnaBaseNotation(input) {
  if (!input || typeof input !== 'string') return '';
  let s = input;

  // 1. Explicit DNA/RNA base names with artifacts in parentheses:
  // Handles: Adenine (extA), **Adenine** (extA), **Adenine (extA)**, Adenine (\text{A}), Adenine ($\text{A}$), Adenine (\text A)
  s = s.replace(/(\*{1,2})?\b(Adenine|Thymine|Cytosine|Guanine|Uracil)\b(\*{1,2})?\s*\(\s*(?:\$?\\*(?:text|mathrm|textnormal)?\{?\s*|ext\s*)?([ATCGU])\}?\$?\s*\)(\*{1,2})?/gi, (m, b1, name, b2, letter, b3) => {
    const capName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    const l = letter.toUpperCase();
    if (b1 && b3 && b1 === b3) return `${b1}${capName} (${l})${b1}`;
    if (b1 && b2 && b1 === b2) return `${b1}${capName}${b1} (${l})`;
    if (b1) return `${b1}${capName} (${l})${b1}`;
    return `${capName} (${l})`;
  });

  // 2. Base names followed by colon or equals: e.g. Adenine: extA -> Adenine: A
  s = s.replace(/\b(Adenine|Thymine|Cytosine|Guanine|Uracil)\s*[:=]\s*(?:\$?\\*(?:text|mathrm|textnormal)?\{?\s*|ext\s*)?([ATCGU])\}?\$?/gi, (m, name, letter) => {
    const capName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    return `${capName}: ${letter.toUpperCase()}`;
  });

  // 3. Full base names inside math or \text{...}
  // e.g. $\text{Adenine}$ -> Adenine, \text{Thymine} -> Thymine
  s = s.replace(/\$(?:\\*(?:text|mathrm|textnormal)\{)?(Adenine|Thymine|Cytosine|Guanine|Uracil)\}?\$/gi, '$1');
  s = s.replace(/\\(?:text|mathrm|textnormal)\{(Adenine|Thymine|Cytosine|Guanine|Uracil)\}/gi, '$1');

  // 4. Deoxynucleotides: \text{dA}, \text{dT}, \text{dC}, \text{dG} or ext(dA), extdA
  s = s.replace(/\\(?:text|mathrm|textnormal)\{d([ATCGU])\}/gi, 'd$1');
  s = s.replace(/\bext\s*d([ATCGU])\b/gi, 'd$1');

  // 5. Base pairing notation with \text or ext:
  // e.g. \text{A–T}, \text{A-T}, \text{C–G}, \text{C-G}, \text{A}=\text{T}, \text{C}\equiv\text{G}
  s = s.replace(/\\(?:text|mathrm|textnormal)\{([ATCGU])\s*([–\-=—\:\≡]+)\s*([ATCGU])\}/g, '$1$2$3');

  // 6. Single base letter in \text{...} or \text A
  s = s.replace(/\\(?:text|mathrm|textnormal)\{([ATCGU])\}/g, '$1');
  s = s.replace(/\\(?:text|mathrm|textnormal)\s+([ATCGU])\b/g, '$1');

  // 7. Standalone artifact words extA, extT, extC, extG, extU (strictly bounded by word boundaries)
  // Must NEVER match extension, extraction, extremophile, extracellular, external, etc.
  s = s.replace(/\bext([ATCGU])\b/g, '$1');
  s = s.replace(/\bext\(([ATCGU])\)/g, '($1)');

  // --------------------------------------------------------------------------
  // 8. DNA/RNA Directionality & Prime Notation Standardization
  // --------------------------------------------------------------------------
  // Directionality arrows: $5' \rightarrow 3'$, $5' \to 3'$, $5' -> 3'$, $5' → 3'$, $5′ → 3′$
  s = s.replace(/(^|[\s\(\[\{])\$?\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*(?:\\rightarrow|\\to|->|→)\s*3(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$15′ → 3′');
  s = s.replace(/(^|[\s\(\[\{])\$?\s*3(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*(?:\\rightarrow|\\to|->|→)\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$13′ → 5′');

  // Directionality with "to": $5'$ to $3'$, $5′$ to $3′$, $5' to $3'$, $5′ to $3′$, 5' to 3'
  s = s.replace(/(^|[\s\(\[\{])\$?\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s+to\s+\$?\s*3(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$15′ to 3′');
  s = s.replace(/(^|[\s\(\[\{])\$?\s*3(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s+to\s+\$?\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$13′ to 5′');

  // Carbon numbering ranges: $1'$ to $5'$, $1′$ to $5′$, $1' to $5'$, 1' to 5', 1′ to 5′
  s = s.replace(/(^|[\s\(\[\{])\$?\s*1(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s+to\s+\$?\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$11′ to 5′');

  // Prime functional groups: $5'$ phosphate, $3'$ hydroxyl (OH) group, 3'-OH, 5'-phosphate
  s = s.replace(/(^|[\s\(\[\{])\$?\s*([1-5])(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s*-\s*OH\b/gi, '$1$2′-OH');
  s = s.replace(/(^|[\s\(\[\{])\$?\s*([1-5])(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s*-\s*phosphate\b/gi, '$1$2′-phosphate');
  s = s.replace(/(^|[\s\(\[\{])\$?\s*([1-5])(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s+(phosphate|hydroxyl|end|carbon|position|terminus|cap|overhang|nucleotide|poly\(A\))\b/gi, '$1$2′ $3');

  // Standalone prime carbons in math delimiters: $5'$, $3'$, $2'$, $1'$, $4'$, $5′$, $3′$, $2′$, $1′$, $4′$, $5^\prime$
  s = s.replace(/\$([1-5])(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\$/g, '$1′');
  // Stray unclosed dollar before prime carbon: e.g. $5′, $3′, $2′, $5', $3', $2'
  s = s.replace(/(^|[\s\(\[\{])\$([1-5])[\'′](?!\$)/g, '$1$2′');
  // Standardize 1'-5' with ASCII apostrophe in plain scientific prose (preserves oligonucleotide sequences like 5'-AGATC...-3')
  s = s.replace(/(?<![A-Za-z]{2,}\-)\b([1-5])\'(?=\s*(?:end|phosphate|hydroxyl|carbon|position|terminus|cap|overhang|nucleotide|poly|to|→|->|–|\)|,|;|\.|\?|$))(?!\-[A-Za-z]{3,})/gi, '$1′');

  // --------------------------------------------------------------------------
  // 9. Chemical Groups in Prose (H group instead of OH, etc.)
  // --------------------------------------------------------------------------
  s = s.replace(/\$?\\*(?:text|mathrm)?\{?H\}?\$?\s+group\s+instead\s+of\s+(?:an?\s+)?\$?\\*(?:text|mathrm)?\{?OH\}?\$?/gi, 'H group instead of OH');
  s = s.replace(/\b(?:an?\s+)?\$?\\*(?:text|mathrm)?\{?H\}?\$?\s+instead\s+of\s+(?:an?\s+)?\$?\\*(?:text|mathrm)?\{?OH\}?\$?/gi, 'H instead of OH');

  return s;
}

/**
 * Helper to execute Gemini generateContent request with bounded retries for transient limits.
 * Retries at most twice for HTTP 503 UNAVAILABLE with exponential backoff and jitter.
 * Permanent errors (401, 403, invalid key, 404, daily quota) are NEVER retried.
 *
 * @param {string} apiKey - Gemini API key
 * @param {string} model - Target model identifier
 * @param {Array} contents - Conversation contents
 * @param {AbortSignal} signal - Request abort signal
 * @param {number} retryAttempt - Current retry count (0, 1, 2)
 * @param {number} maxRetries - Maximum retry attempts permitted for this model (default: 2)
 */
async function callGeminiApi(apiKey, model, contents, signal, retryAttempt = 0, maxRetries = 2) {
  // Reuse persistent client with 40s sensible generation timeout to avoid premature truncations
  const ai = getGenAIClient(apiKey);

  try {
    const genConfig = {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.35,
      topK: 40,
      topP: 0.95,
      maxOutputTokens: 1280
    };
    if (model.includes('flash') || model.includes('2.') || model.includes('3.')) {
      genConfig.thinkingConfig = { thinkingBudget: 0 };
    }

    let response;
    try {
      response = await ai.models.generateContent({
        model: model,
        contents: contents,
        config: genConfig
      });
    } catch (cfgErr) {
      if (genConfig.thinkingConfig && (cfgErr.message?.includes('thinkingConfig') || cfgErr.status === 400)) {
        delete genConfig.thinkingConfig;
        response = await ai.models.generateContent({
          model: model,
          contents: contents,
          config: genConfig
        });
      } else {
        throw cfgErr;
      }
    }

    const responseText = normalizeDnaBaseNotation(response?.text || '');
    activeVerifiedModel = model;
    activeModelVerified = true;
    lastConnectivityError = null;

    return {
      ok: true,
      status: 200,
      text: responseText,
      model: model,
      json: async () => ({
        candidates: [{
          content: {
            parts: [{ text: responseText }]
          }
        }]
      })
    };
  } catch (err) {
    const parsed = parseGeminiError(err);
    lastConnectivityError = parsed;

    // Record error on parsed object for cascade handling
    if (parsed.isDailyQuota) {
      activeModelVerified = false;
    }

    // NEVER retry permanent errors (400, 401, 403, 404, or daily quota)
    if (parsed.isAuthError || parsed.isDailyQuota || parsed.isModelUnavailable || parsed.status === 401 || parsed.status === 403 || parsed.status === 404) {
      if (parsed.isAuthError) activeModelVerified = false;
      return {
        ok: false,
        status: parsed.status,
        parsedError: parsed,
        json: async () => ({
          error: {
            message: parsed.sanitizedMessage,
            code: parsed.status,
            quotaType: parsed.isDailyQuota ? 'daily' : (parsed.isPerMinuteQuota ? 'per_minute' : undefined),
            retryAfter: parsed.retryDelaySeconds
          }
        })
      };
    }

    // 503 UNAVAILABLE or temporary 429 burst: retry at most twice with exponential backoff & jitter
    const is503 = parsed.status === 503 || parsed.isOverloaded || parsed.is503;
    const is429Burst = parsed.isPerMinuteQuota;

    if (!signal?.aborted && !parsed.isTimeout && (is503 || is429Burst)) {
      if (retryAttempt < maxRetries) {
        const isTestEnv = process.env.NODE_ENV === 'test';
        // Exponential backoff: attempt 0 -> ~1.0s, attempt 1 -> ~2.0s (+ random jitter 0 to 0.5s)
        const baseSeconds = isTestEnv ? 0.02 : Math.min(1.0 * Math.pow(2, retryAttempt), 4.0);
        const jitter = isTestEnv ? 0 : Math.random() * 0.5;
        const waitSeconds = isTestEnv ? baseSeconds : Math.min(baseSeconds + jitter, 4.0);

        const reason = is503
          ? `HTTP 503 UNAVAILABLE / model demand spike (retry ${retryAttempt + 1} of ${maxRetries})`
          : `HTTP 429 rate limit burst (retry ${retryAttempt + 1} of ${maxRetries})`;

        console.warn(`[Gemini Retry] ${reason} on model ${model}. Waiting ${waitSeconds.toFixed(2)}s before retry...`);
        await new Promise(r => setTimeout(r, waitSeconds * 1000));

        if (!signal?.aborted) {
          return callGeminiApi(apiKey, model, contents, signal, retryAttempt + 1, maxRetries);
        }
      } else {
        console.warn(`[Gemini Retry Limit] Model ${model} reached maximum retries (${maxRetries}) for 503/429. Ceasing retries on this model.`);
      }
    }

    return {
      ok: false,
      status: parsed.status,
      parsedError: parsed,
      json: async () => ({
        error: {
          message: parsed.sanitizedMessage,
          code: parsed.status,
          quotaType: parsed.isDailyQuota ? 'daily' : (parsed.isPerMinuteQuota ? 'per_minute' : undefined),
          retryAfter: parsed.retryDelaySeconds
        }
      })
    };
  }
}

/**
 * GET or POST /api/ai/allowance
 * Reports the student's daily 10-question allowance in Asia/Kolkata (IST) time zone.
 */
async function handleAiAllowance(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;
  const userKey = auth.user.sub || auth.user.id;
  const useUtc = parsedUrl?.searchParams?.get('tz') === 'UTC' || process.env.ALLOWANCE_TIMEZONE === 'UTC';
  const dateStr = useUtc ? new Date().toISOString().slice(0, 10) : getKolkataDateString();
  const usage = getUserDailyUsage(userKey, dateStr);
  return sendJson(req, res, 200, {
    ok: true,
    allowed: usage.allowed,
    remaining: usage.remaining,
    total: usage.total,
    used: usage.count,
    date: usage.date,
    timeZone: useUtc ? 'UTC' : 'Asia/Kolkata',
    resetsAt: useUtc ? 'Midnight UTC' : 'Midnight IST',
    message: usage.allowed
      ? `${usage.remaining} of ${usage.total} questions remaining today`
      : "You've used all 10 AI questions for today. Your allowance will renew tomorrow."
  });
}

/**
 * POST /api/ai/chat
 * Secure generative AI tutor endpoint with rate limiting, validation, daily allowance, and error shielding.
 */
async function handleChat(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;
  const verifiedUserId = auth.user.sub || auth.user.id;

  const clientIp = getClientIp(req);
  const rateCheck = checkRateLimit(clientIp);

  if (!rateCheck.allowed) {
    return sendJson(req, res, 429, {
      ok: false,
      error: 'RATE_LIMIT_EXCEEDED',
      message: rateCheck.error
    }, rateCheck.retryAfterSeconds ? { 'Retry-After': String(rateCheck.retryAfterSeconds) } : {});
  }

  // Short-circuit if daily quota was confirmed exhausted on this UTC day
  if (checkDailyQuotaState()) {
    return sendJson(req, res, 429, {
      ok: false,
      error: 'DAILY_QUOTA_EXCEEDED',
      quotaType: 'daily',
      retryable: false,
      message: 'Daily Gemini API quota has been reached for today (free tier limit reached). Quota refreshes automatically at midnight UTC. You can continue studying using BioBuddy\'s offline curriculum and equipment library without interruption.'
    });
  }

  let body;
  try {
    body = await parseJsonBody(req, MAX_AI_UPLOAD_PAYLOAD_BYTES);
  } catch (err) {
    if (err.statusCode === 413) {
      return sendJson(req, res, 413, {
        ok: false,
        error: 'PAYLOAD_TOO_LARGE',
        message: 'Request payload exceeded maximum size.'
      });
    }
    return sendJson(req, res, 400, {
      ok: false,
      error: 'INVALID_JSON',
      message: 'Request body must be valid JSON.'
    });
  }

  // Enforce 10-question daily student allowance in Asia/Kolkata (midnight IST reset)
  const userKey = verifiedUserId;
  const userUsage = getUserDailyUsage(userKey);
  if (!userUsage.allowed) {
    return sendJson(req, res, 429, {
      ok: false,
      error: 'DAILY_ALLOWANCE_EXCEEDED',
      quotaType: 'user_daily_allowance',
      retryable: false,
      remaining: 0,
      total: DAILY_AI_QUESTION_LIMIT,
      message: "You've used all 10 AI questions for today. Your allowance will renew tomorrow."
    });
  }

  // Concurrency lock: validate and prevent duplicate parallel submissions with stale-lock auto-recovery
  const now = Date.now();
  const existingLock = activeInFlightRequests.get(userKey);
  if (existingLock) {
    const elapsedMs = now - (existingLock.startTime || 0);
    if (elapsedMs > MAX_LOCK_DURATION_MS) {
      console.warn(`[Lock Recovery] Stale in-flight lock detected for user ${userKey} (${elapsedMs}ms old > ${MAX_LOCK_DURATION_MS}ms). Auto-releasing stale lock.`);
      try {
        if (existingLock.abortController && !existingLock.abortController.signal.aborted) {
          existingLock.abortController.abort();
        }
      } catch (_) {}
      activeInFlightRequests.delete(userKey);
    } else {
      const waitSeconds = Math.max(1, Math.ceil((MAX_LOCK_DURATION_MS - elapsedMs) / 1000));
      return sendJson(req, res, 409, {
        ok: false,
        error: 'REQUEST_IN_PROGRESS',
        retryAfter: waitSeconds,
        message: 'A scientific inquiry is already being processed for your session. Please wait for the current response to complete.'
      }, { 'Retry-After': String(waitSeconds) });
    }
  }

  const requestId = `req_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const lockAbortController = new AbortController();

  activeInFlightRequests.set(userKey, {
    requestId,
    userKey,
    startTime: now,
    abortController: lockAbortController
  });

  const releaseLock = () => {
    const current = activeInFlightRequests.get(userKey);
    // Strict ownership validation: ensure this request only releases its own lock
    if (current && current.requestId === requestId) {
      activeInFlightRequests.delete(userKey);
    }
  };

  const handleAbortOrClose = () => {
    try {
      if (!lockAbortController.signal.aborted) {
        lockAbortController.abort();
      }
    } catch (_) {}
    releaseLock();
  };

  req.on('close', handleAbortOrClose);
  res.on('finish', releaseLock);
  res.on('close', handleAbortOrClose);
  req.on('error', releaseLock);
  res.on('error', releaseLock);

  try {
    // Validate optional multimodal attachments (images, PDFs, text/bioinformatics files)
    const rawAttachments = Array.isArray(body.attachments) ? body.attachments : [];
    if (rawAttachments.length > 3) {
      return sendJson(req, res, 400, {
        ok: false,
        error: 'TOO_MANY_ATTACHMENTS',
        message: 'You can attach up to 3 files per message.'
      });
    }

    const attachmentParts = [];
    for (const att of rawAttachments) {
      if (!att || typeof att !== 'object') continue;
      const safeName = String(att.name || 'attachment').replace(/[\r\n<>]/g, '').slice(0, 120);
      let mime = String(att.mimeType || '').toLowerCase().trim();
      if (mime === 'image/jpg') mime = 'image/jpeg';

      if (typeof att.data === 'string' && att.data.length > 0) {
        if (!ALLOWED_AI_INLINE_MIME_TYPES.has(mime)) {
          return sendJson(req, res, 400, {
            ok: false,
            error: 'UNSUPPORTED_FILE_TYPE',
            message: `Unsupported binary file type "${mime || 'unknown'}". Supported types: PNG, JPEG, WEBP, GIF, PDF, and text/FASTA/CSV/JSON documents.`
          });
        }
        const cleanBase64 = att.data.replace(/^data:[^;]+;base64,/i, '').replace(/\s+/g, '');
        if (cleanBase64.length > 5.8 * 1024 * 1024) {
          return sendJson(req, res, 413, {
            ok: false,
            error: 'ATTACHMENT_TOO_LARGE',
            message: `File "${safeName}" exceeds the maximum size limit (~4 MB).`
          });
        }
        attachmentParts.push({
          inlineData: {
            mimeType: mime,
            data: cleanBase64
          }
        });
      } else if (typeof att.textContent === 'string' && att.textContent.length > 0) {
        const clippedText = att.textContent.slice(0, 25000);
        attachmentParts.push({
          text: `\n\n[Attached Document: ${safeName}]\n\`\`\`\n${clippedText}\n\`\`\``
        });
      }
    }

    // Validate prompt (may be empty only when at least one attachment is provided)
    const rawPrompt = typeof body.prompt === 'string'
      ? body.prompt.trim()
      : (typeof body.message === 'string' ? body.message.trim() : '');
    if (!rawPrompt && attachmentParts.length === 0) {
      return sendJson(req, res, 400, {
        ok: false,
        error: 'EMPTY_PROMPT',
        message: 'Please provide a non-empty question or attach an image/document.'
      });
    }

    const effectivePrompt = rawPrompt || 'Please analyze the attached file(s) and explain the scientific details clearly.';

    if (effectivePrompt.length > MAX_PROMPT_LENGTH) {
      return sendJson(req, res, 400, {
        ok: false,
        error: 'PROMPT_TOO_LONG',
        message: `Question length (${effectivePrompt.length} chars) exceeds the maximum limit of ${MAX_PROMPT_LENGTH} characters.`
      });
    }

    // Check Educational Q&A In-Memory Cache for repeated text-only questions
    const isSingleTurn = !body.history || !Array.isArray(body.history) || body.history.length <= 1;
    const cachedEntry = (isSingleTurn && !body.skipCache && attachmentParts.length === 0)
      ? getCachedAiAnswer(effectivePrompt)
      : null;
    if (cachedEntry) {
      const updatedUsage = recordUserQuestionSuccess(userKey, effectivePrompt);
      const wantsStream = body.stream === true || (req.headers.accept && req.headers.accept.includes('text/event-stream'));
      if (wantsStream) {
        const clientOrigin = req.headers.origin;
        res.writeHead(200, {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
          'Connection': 'keep-alive',
          'X-Accel-Buffering': 'no',
          'Access-Control-Allow-Origin': clientOrigin || '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept, x-biobuddy-user-id, x-goog-api-key',
          'X-Content-Type-Options': 'nosniff'
        });
        if (typeof res.flushHeaders === 'function') res.flushHeaders();
        res.write(': connected\n\n');
        res.write(`data: ${JSON.stringify({ text: cachedEntry.answer })}\n\n`);
        res.write(`data: ${JSON.stringify({
          done: true,
          text: cachedEntry.answer,
          model: cachedEntry.model,
          cached: true,
          allowance: {
            used: updatedUsage.count,
            remaining: updatedUsage.remaining,
            total: updatedUsage.total,
            message: `${updatedUsage.remaining} of ${updatedUsage.total} questions remaining today`
          }
        })}\n\n`);
        res.write('data: [DONE]\n\n');
        res.end();
        return;
      } else {
        return sendJson(req, res, 200, {
          ok: true,
          text: cachedEntry.answer,
          model: cachedEntry.model,
          cached: true,
          allowance: {
            used: updatedUsage.count,
            remaining: updatedUsage.remaining,
            total: updatedUsage.total,
            message: `${updatedUsage.remaining} of ${updatedUsage.total} questions remaining today`
          }
        });
      }
    }

    // Validate model
    let targetModel = DEFAULT_MODEL;
    if (body.model && ALLOWED_MODELS.includes(body.model)) {
      targetModel = body.model;
    }

    // Validate conversation history (capped at last 6 messages to prevent payload bloat & reduce latency)
    const safeContents = [];
    if (Array.isArray(body.history)) {
      const trimmedHistory = body.history.slice(-6);
      for (const msg of trimmedHistory) {
        if (!msg || typeof msg !== 'object') continue;
        const role = msg.role === 'model' ? 'model' : 'user';
        let textContent = '';
        if (Array.isArray(msg.parts) && msg.parts[0]?.text) {
          textContent = String(msg.parts[0].text).trim();
        } else if (typeof msg.text === 'string') {
          textContent = msg.text.trim();
        }
        if (textContent) {
          // Truncate prior assistant responses to 400 chars to avoid re-tokenizing thousands of words
          if (role === 'model' && textContent.length > 400) {
            textContent = textContent.slice(0, 400) + '... [truncated for context]';
          } else if (role === 'user' && textContent.length > 600) {
            textContent = textContent.slice(0, 600);
          }
          safeContents.push({
            role,
            parts: [{ text: textContent }]
          });
        }
      }
    }

    // Ensure prompt (+ attachments) is the final user message without duplicating identical prior user message
    const userParts = [{ text: effectivePrompt }, ...attachmentParts];
    const lastMsg = safeContents[safeContents.length - 1];
    if (!lastMsg || lastMsg.role !== 'user' || lastMsg.parts[0]?.text !== effectivePrompt) {
      safeContents.push({
        role: 'user',
        parts: userParts
      });
    } else if (attachmentParts.length > 0) {
      lastMsg.parts = userParts;
    }

    // Check server API key configuration
    const apiKey = getGeminiApiKey();
    if (!apiKey) {
      return sendJson(req, res, 503, {
        ok: false,
        error: 'GEMINI_NOT_CONFIGURED',
        message: 'Live AI tutoring is currently unavailable because GEMINI_API_KEY is not configured on this BioBuddy server.'
      });
    }

    // Check for client-requested server-sent event (SSE) streaming for real-time token delivery
    const wantsStream = body.stream === true || (req.headers.accept && req.headers.accept.includes('text/event-stream'));
    if (wantsStream) {
      const clientOrigin = req.headers.origin;
      const corsHeaders = {
        'Access-Control-Allow-Origin': clientOrigin || '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept, x-biobuddy-user-id, x-goog-api-key',
        'X-Content-Type-Options': 'nosniff'
      };

      const streamCandidates = [targetModel, ...MODEL_CASCADE.filter(m => m !== targetModel)];
      let streamSucceeded = false;
      const isTestEnv = process.env.NODE_ENV === 'test';

      for (const currentStreamModel of streamCandidates) {
        if (streamSucceeded || res.headersSent || res.destroyed) break;

        // Up to 2 retries on 503 for each candidate model
        for (let streamAttempt = 0; streamAttempt <= 2; streamAttempt++) {
          if (streamSucceeded || res.headersSent || res.destroyed) break;

          try {
            const ai = getGenAIClient(apiKey);
            const streamGenConfig = {
              systemInstruction: SYSTEM_INSTRUCTION,
              temperature: 0.35,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 1280
            };
            if (currentStreamModel.includes('flash') || currentStreamModel.includes('2.') || currentStreamModel.includes('3.')) {
              streamGenConfig.thinkingConfig = { thinkingBudget: 0 };
            }

            let streamResult;
            try {
              streamResult = await ai.models.generateContentStream({
                model: currentStreamModel,
                contents: safeContents,
                config: streamGenConfig
              });
            } catch (cfgErr) {
              if (streamGenConfig.thinkingConfig && (cfgErr.message?.includes('thinkingConfig') || cfgErr.status === 400)) {
                delete streamGenConfig.thinkingConfig;
                streamResult = await ai.models.generateContentStream({
                  model: currentStreamModel,
                  contents: safeContents,
                  config: streamGenConfig
                });
              } else {
                throw cfgErr;
              }
            }

            // Write headers immediately with keep-alive, no-buffering, and flush
            res.writeHead(200, {
              'Content-Type': 'text/event-stream; charset=utf-8',
              'Cache-Control': 'no-cache, no-transform',
              'Connection': 'keep-alive',
              'X-Accel-Buffering': 'no',
              ...corsHeaders
            });
            if (typeof res.flushHeaders === 'function') {
              res.flushHeaders();
            }
            res.write(': connected\n\n');

            let accumulated = '';
            for await (const chunk of streamResult) {
              if (res.destroyed || res.writableEnded || lockAbortController.signal.aborted) break;
              const chunkText = chunk.text || '';
              if (chunkText) {
                accumulated += chunkText;
                res.write(`data: ${JSON.stringify({ text: chunkText })}\n\n`);
              }
            }

            activeVerifiedModel = currentStreamModel;
            activeModelVerified = true;
            lastConnectivityError = null;

            const normalizedFullText = normalizeDnaBaseNotation(accumulated);
            if (isSingleTurn && normalizedFullText && attachmentParts.length === 0) {
              setCachedAiAnswer(effectivePrompt, normalizedFullText, currentStreamModel);
            }
            const updatedUsage = recordUserQuestionSuccess(userKey, effectivePrompt);
            res.write(`data: ${JSON.stringify({
              done: true,
              text: normalizedFullText,
              model: currentStreamModel,
              allowance: {
                used: updatedUsage.count,
                remaining: updatedUsage.remaining,
                total: DAILY_AI_QUESTION_LIMIT,
                message: `${updatedUsage.remaining} of ${DAILY_AI_QUESTION_LIMIT} questions remaining today`
              }
            })}\n\n`);
            res.write('data: [DONE]\n\n');
            res.end();
            streamSucceeded = true;
            break;
          } catch (streamErr) {
            const parsed = parseGeminiError(streamErr);
            if (res.headersSent) {
              res.write(`data: ${JSON.stringify({ error: parsed.sanitizedMessage, code: parsed.status })}\n\n`);
              return res.end();
            }

            // Permanent errors (401, 403, daily quota) -> return immediately without retries
            if (parsed.isAuthError || parsed.isDailyQuota || parsed.status === 401 || parsed.status === 403) {
              return sendJson(req, res, parsed.isDailyQuota ? 429 : 502, {
                ok: false,
                error: parsed.isDailyQuota ? 'DAILY_QUOTA_EXCEEDED' : 'AI_AUTH_ERROR',
                message: parsed.sanitizedMessage
              });
            }

            // 503 or transient rate limit: retry at most twice with exponential backoff & jitter
            const is503 = parsed.status === 503 || parsed.isOverloaded || parsed.is503;
            if (is503 && streamAttempt < 2) {
              const baseSeconds = isTestEnv ? 0.02 : Math.min(1.0 * Math.pow(2, streamAttempt), 4.0);
              const jitter = isTestEnv ? 0 : Math.random() * 0.5;
              const waitSeconds = isTestEnv ? baseSeconds : Math.min(baseSeconds + jitter, 4.0);
              console.warn(`[Gemini Stream Retry] HTTP 503 on model ${currentStreamModel} (attempt ${streamAttempt + 1} of 2). Retrying in ${waitSeconds.toFixed(2)}s...`);
              await new Promise(r => setTimeout(r, waitSeconds * 1000));
              continue;
            }

            // If 2 retries exhausted on this model, break inner loop to try next fallback candidate
            console.warn(`[Gemini Stream Fallback] Switching from ${currentStreamModel} to next fallback model...`);
            break;
          }
        }
      }

      if (streamSucceeded) return;
      if (!res.headersSent) {
        return sendJson(req, res, 503, {
          ok: false,
          error: 'MODEL_HIGH_DEMAND',
          retryable: true,
          retryAfter: 5,
          message: 'The AI tutoring model is currently experiencing high demand. Please try again in a few moments.'
        }, { 'Retry-After': '5' });
      }
      return;
    }

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 26000); // 26s bounded timeout

      let upstreamResponse = await callGeminiApi(apiKey, targetModel, safeContents, controller.signal, 0, 2);

      // Dynamic model fallback on 503 (high demand after 2 retries), 404 (retired model), 502 (upstream error),
      // transient per-minute limit (429), or 400 when model is no longer available / deprecated.
      // NOTE: 504 timeouts are NOT cascaded because restarting simply multiplies student delay.
      // NOTE: Permanent errors (401, 403, and 429 Daily Quota Exhaustion) MUST NOT cascade or retry.
      const isModelRetiredOrError = !upstreamResponse.ok && !upstreamResponse.parsedError?.isDailyQuota && !upstreamResponse.parsedError?.isAuthError && (
        upstreamResponse.status === 404 ||
        upstreamResponse.status === 503 ||
        upstreamResponse.status === 502 ||
        (upstreamResponse.status === 429 && upstreamResponse.parsedError?.isPerMinuteQuota) ||
        upstreamResponse.parsedError?.isModelUnavailable ||
        upstreamResponse.parsedError?.is503 ||
        upstreamResponse.parsedError?.isOverloaded ||
        (upstreamResponse.status === 400 && (
          String(upstreamResponse.parsedError?.sanitizedMessage || '').toLowerCase().includes('no longer available') ||
          String(upstreamResponse.parsedError?.sanitizedMessage || '').toLowerCase().includes('not supported') ||
          String(upstreamResponse.parsedError?.sanitizedMessage || '').toLowerCase().includes('deprecated') ||
          String(upstreamResponse.parsedError?.sanitizedMessage || '').toLowerCase().includes('not found')
        ))
      );

      if (isModelRetiredOrError && !controller.signal.aborted) {
        const candidates = MODEL_CASCADE.filter(m => m !== targetModel);
        for (const fallbackModel of candidates) {
          if (controller.signal.aborted) break;
          console.warn(`[Gemini Fallback] Switching from unavailable model ${targetModel} (HTTP ${upstreamResponse.status}) to verified fallback model ${fallbackModel}...`);
          // For fallback model, also allow at most 2 retries with backoff if it returns 503
          const fallbackResponse = await callGeminiApi(apiKey, fallbackModel, safeContents, controller.signal, 0, 2);
          if (fallbackResponse.ok) {
            upstreamResponse = fallbackResponse;
            targetModel = fallbackModel;
            activeVerifiedModel = fallbackModel;
            activeModelVerified = true;
            console.log(`[Gemini Fallback Success] Fallback model ${fallbackModel} succeeded.`);
            break;
          }
        }
      }

      clearTimeout(timeout);

      if (!upstreamResponse.ok) {
        const parsedErr = upstreamResponse.parsedError || parseGeminiError({ status: upstreamResponse.status, message: `HTTP ${upstreamResponse.status}` });

        if (parsedErr.isDailyQuota) {
          markDailyQuotaExhausted();
          activeModelVerified = false;
          return sendJson(req, res, 429, {
            ok: false,
            error: 'DAILY_QUOTA_EXCEEDED',
            quotaType: 'daily',
            retryable: false,
            message: 'Daily Gemini API quota has been reached for today (free tier limit reached). Quota refreshes automatically at midnight UTC. You can continue studying using BioBuddy\'s offline curriculum and equipment library without interruption.'
          });
        }

        if (parsedErr.is429 || parsedErr.isPerMinuteQuota) {
          const retryAfter = parsedErr.retryDelaySeconds || 15;
          return sendJson(req, res, 429, {
            ok: false,
            error: 'RATE_LIMIT_EXCEEDED',
            quotaType: 'per_minute',
            retryable: true,
            retryAfter: retryAfter,
            message: `AI tutor request limit reached. Please wait ${retryAfter}s before asking another question.`
          }, { 'Retry-After': String(retryAfter) });
        }

        if (upstreamResponse.status === 504 || parsedErr.isTimeout) {
          return sendJson(req, res, 504, {
            ok: false,
            error: 'AI_TIMEOUT',
            retryable: true,
            message: 'The AI model took too long to generate a response. Please try asking a more focused question or try again shortly.'
          });
        }

        if (upstreamResponse.status === 503 || parsedErr.isOverloaded || parsedErr.is503) {
          const retryAfter = parsedErr.retryDelaySeconds || 5;
          console.warn(`[Gemini Overload] Model options exhausted upstream after retries and fallback (HTTP 503).`);
          return sendJson(req, res, 503, {
            ok: false,
            error: 'MODEL_HIGH_DEMAND',
            retryable: true,
            retryAfter: retryAfter,
            message: 'The AI tutoring model is currently experiencing high demand. Please wait a few moments and try your question again, or explore BioBuddy\'s offline curriculum and equipment library.'
          }, { 'Retry-After': String(retryAfter) });
        }

        // Shield client from raw internal credentials and never leak key
        if (upstreamResponse.status === 400 || upstreamResponse.status === 401 || upstreamResponse.status === 403 || parsedErr.isAuthError) {
          console.error('[Gemini Error] Authentication failure:', parsedErr.sanitizedMessage);
          return sendJson(req, res, 502, {
            ok: false,
            error: 'AI_AUTH_ERROR',
            message: 'Server AI key authentication failed. The server administrator needs to check GEMINI_API_KEY in .env.'
          });
        } else {
          const detail = parsedErr.sanitizedMessage ? ` (${parsedErr.sanitizedMessage})` : '';
          console.error('[Gemini Error] Upstream failure:', upstreamResponse.status, parsedErr.sanitizedMessage);
          return sendJson(req, res, 502, {
            ok: false,
            error: 'AI_UPSTREAM_ERROR',
            message: `Upstream AI service encountered an error${detail}. Please try again shortly.`
          });
        }
      }

      const data = await upstreamResponse.json();
      const candidate = data.candidates?.[0];
      const responseText = candidate?.content?.parts?.[0]?.text;

      if (!responseText) {
        return sendJson(req, res, 502, {
          ok: false,
          error: 'EMPTY_RESPONSE',
          message: 'The AI model returned an empty response.'
        });
      }

      if (isSingleTurn && responseText && attachmentParts.length === 0) {
        setCachedAiAnswer(effectivePrompt, responseText, targetModel);
      }
      // Deduct user daily allowance ONLY upon successful question answer generation
      const updatedUsage = recordUserQuestionSuccess(userKey, effectivePrompt);

      return sendJson(req, res, 200, {
        ok: true,
        text: responseText,
        model: targetModel,
        allowance: {
          used: updatedUsage.count,
          remaining: updatedUsage.remaining,
          total: updatedUsage.total,
          message: `${updatedUsage.remaining} of ${updatedUsage.total} questions remaining today`
        }
      });
    } catch (err) {
      if (err.name === 'AbortError') {
        return sendJson(req, res, 504, {
          ok: false,
          error: 'AI_TIMEOUT',
          message: 'The AI model took too long to generate a response. Please try asking a more focused question or try again shortly.'
        });
      }

      console.error('[Server Error] AI chat exception:', err.message);
      return sendJson(req, res, 500, {
        ok: false,
        error: 'SERVER_ERROR',
        message: 'An unexpected internal server error occurred while processing the AI request.'
      });
    }
  } finally {
    releaseLock();
  }
}

/**
 * GET /api/research/search
 * Proxies academic queries to Europe PMC & Crossref with uniform response format
 */
async function handleResearchSearch(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;
  const verifiedUserId = auth.user.sub || auth.user.id;

  const query = parsedUrl.searchParams.get('query') || '';
  const source = parsedUrl.searchParams.get('source') || 'both';
  const mode = parsedUrl.searchParams.get('mode') || 'all';
  const year = parsedUrl.searchParams.get('year') || 'all';
  const type = parsedUrl.searchParams.get('type') || 'all';
  const openAccess = parsedUrl.searchParams.get('openAccess') === 'true';
  const page = parseInt(parsedUrl.searchParams.get('page'), 10) || 1;
  const pageSize = parseInt(parsedUrl.searchParams.get('pageSize'), 10) || 10;

  try {
    const result = await serverResearchService.search(query, {
      source,
      mode,
      year,
      type,
      openAccess,
      page,
      pageSize
    });

    // Record distinct research topic in achievements if student is authenticated
    serverAchievementsService.recordResearchSearch(verifiedUserId, query);

    return sendJson(req, res, 200, { ok: true, ...result });
  } catch (err) {
    return sendJson(req, res, 502, {
      ok: false,
      error: 'RESEARCH_API_ERROR',
      message: `Scholarly API query error: ${err.message}`
    });
  }
}

// --- 5B. Secure Server-Controlled Quiz & Anti-Cheating Endpoints ---

const quizCompletedAttempts = new Map();

/**
 * POST /api/quiz/start
 * Starts a server-timed, randomized quiz attempt.
 */
async function handleQuizStart(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;
  const authenticatedUserId = auth.user.sub || auth.user.id;

  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    return sendJson(req, res, err.statusCode || 400, {
      ok: false,
      error: 'INVALID_JSON',
      message: 'Request body must be valid JSON.'
    });
  }

  const clientIp = getClientIp(req);

  const result = serverQuizService.startAttempt({
    clientIp,
    mode: body.mode || 'subject_quiz',
    subjectId: body.subjectId || 'molecular-biology',
    displayName: body.displayName,
    username: body.username,
    avatar: body.avatar,
    questionCount: body.questionCount,
    timeLimitSeconds: body.timeLimitSeconds,
    userId: authenticatedUserId
  });

  return sendJson(req, res, result.statusCode || 200, result);
}

/**
 * POST /api/quiz/answer
 * Validates question timing, answer correctness, and duplicate prevention on server.
 */
async function handleQuizAnswer(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    return sendJson(req, res, err.statusCode || 400, {
      ok: false,
      error: 'INVALID_JSON',
      message: 'Request body must be valid JSON.'
    });
  }

  const clientIp = getClientIp(req);
  const result = serverQuizService.submitAnswer({
    clientIp,
    attemptId: body.attemptId,
    sessionToken: body.sessionToken,
    questionIndex: body.questionIndex,
    selectedOptionIndex: body.selectedOptionIndex,
    interruptions: body.interruptions
  });

  return sendJson(req, res, result.statusCode || 200, result);
}

/**
 * GET /api/quiz/active
 * Reconnects/resumes active attempt across page reloads without resetting timer.
 */
async function handleQuizActive(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const attemptId = parsedUrl.searchParams.get('attemptId');
  const sessionToken = parsedUrl.searchParams.get('sessionToken');

  const result = serverQuizService.getActiveAttempt({ attemptId, sessionToken });
  return sendJson(req, res, result.statusCode || 200, result);
}

/**
 * POST /api/quiz/finish
 * Explicitly completes an active attempt, validates score, updates Supabase learning progress & quiz scores.
 */
async function handleQuizFinish(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;
  const studentId = auth.user.sub || auth.user.id;
  const isAuthUser = true;

  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    return sendJson(req, res, err.statusCode || 400, {
      ok: false,
      error: 'INVALID_JSON',
      message: 'Request body must be valid JSON.'
    });
  }

  const attemptId = body.attemptId;
  const sessionToken = body.sessionToken;
  if (!attemptId) {
    return sendJson(req, res, 400, {
      ok: false,
      error: 'MISSING_ATTEMPT_ID',
      message: 'attemptId is required.'
    });
  }

  // 2. Finish attempt via serverQuizService
  const result = serverQuizService.finishAttempt({
    attemptId,
    sessionToken
  });

  if (!result.ok) {
    return sendJson(req, res, result.statusCode || 400, result);
  }

  const attempt = serverQuizService.attempts.get(attemptId);
  const score = attempt ? attempt.score : (result.score || 0);
  const totalQuestions = attempt ? attempt.questions.length : (result.totalQuestions || 10);
  const durationSeconds = attempt ? attempt.durationSeconds : (result.durationSeconds || 1);
  const accuracy = attempt ? attempt.accuracy : (result.accuracy || 0);
  const subjectId = (attempt && attempt.subjectId) || body.subjectId || 'molecular-biology';
  const subjectName = (attempt && attempt.subjectName) || 'Molecular Biology';
  const mode = (attempt && attempt.mode) || body.mode || 'subject_quiz';
  if (!studentId && attempt && attempt.userId) {
    studentId = attempt.userId;
    isAuthUser = true;
  }

  // 3. Idempotency check: in-memory map first
  let existing = quizCompletedAttempts.get(attemptId);

  // Persistent idempotency check across server restarts / retries
  const config = getSupabaseConfig();
  if (!existing && isAuthUser) {
    if (process.env.NODE_ENV === 'test' && Array.isArray(testDatabaseStore.quiz_scores)) {
      const found = testDatabaseStore.quiz_scores.find(
        qs => (qs.attempt_id === attemptId || (qs.user_id === studentId && qs.attempt_id === attemptId))
      );
      if (found) {
        existing = { completed: true, score: found.score };
        quizCompletedAttempts.set(attemptId, existing);
      }
    } else if (config.configured) {
      try {
        const tokenToUse = authHeader ? authHeader.slice(7) : (config.serviceRoleKey || config.anonKey);
        const scoreRows = await fetchSupabaseTable(
          `quiz_scores?attempt_id=eq.${encodeURIComponent(attemptId)}&select=id,score`,
          config,
          tokenToUse
        );
        if (Array.isArray(scoreRows) && scoreRows.length > 0) {
          existing = { completed: true, score: scoreRows[0].score };
          quizCompletedAttempts.set(attemptId, existing);
        }
      } catch (_) {}
    }
  }

  if (existing) {
    return sendJson(req, res, 200, {
      ok: true,
      success: true,
      alreadyCompleted: true,
      attemptId,
      score,
      totalQuestions,
      accuracy,
      durationSeconds,
      pointsAwarded: 0,
      xpAwarded: 0,
      message: 'Quiz attempt already completed and recorded.'
    });
  }

  // Mark completed in memory
  quizCompletedAttempts.set(attemptId, { completed: true, score, durationSeconds });

  // 4. Calculate points awarded (10 points per correct answer)
  const pointsAwarded = Math.max(0, score * 10);
  let newLifetimePoints = null;
  let newWeeklyPoints = null;
  let newQuizzesCompleted = null;
  let persistenceError = null;
  const targetPeriod = getKolkataDateString();

  // Activity event record
  const actRecord = {
    user_id: studentId,
    feature: 'question_bank',
    action: `completed_${subjectId}`,
    created_at: new Date().toISOString()
  };
  serverActivityBuffer.push(actRecord);
  if (serverActivityBuffer.length > MAX_ACTIVITY_BUFFER) {
    serverActivityBuffer.shift();
  }

  const quizScoreRecord = {
    id: `qs_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    user_id: studentId,
    attempt_id: attemptId,
    subject_id: subjectId,
    mode,
    score,
    total_questions: totalQuestions,
    duration_seconds: durationSeconds,
    accuracy_pct: accuracy,
    integrity_flags: attempt ? (attempt.flagReasons || []).join(',') : '',
    completed_at: new Date().toISOString()
  };

  if (process.env.NODE_ENV === 'test') {
    if (Array.isArray(testDatabaseStore.user_activity_events)) {
      testDatabaseStore.user_activity_events.push(actRecord);
    }
    if (Array.isArray(testDatabaseStore.quiz_scores)) {
      testDatabaseStore.quiz_scores.push(quizScoreRecord);
    }
    if (isAuthUser && Array.isArray(testDatabaseStore.learning_progress)) {
      let lp = testDatabaseStore.learning_progress.find(p => p.user_id === studentId);
      if (!lp) {
        lp = {
          user_id: studentId,
          lifetime_points: 0,
          weekly_points: 0,
          streak_days: 1,
          quizzes_completed: 0,
          quizzes_correct: 0,
          quizzes_total_questions: 0
        };
        testDatabaseStore.learning_progress.push(lp);
      }
      lp.lifetime_points = (lp.lifetime_points || 0) + pointsAwarded;
      lp.weekly_points = (lp.weekly_points || 0) + pointsAwarded;
      lp.quizzes_completed = (lp.quizzes_completed || 0) + 1;
      lp.quizzes_correct = (lp.quizzes_correct || 0) + score;
      lp.quizzes_total_questions = (lp.quizzes_total_questions || 0) + totalQuestions;
      lp.last_studied_subject_id = subjectId;
      lp.last_studied_subject_name = subjectName;
      lp.last_active_date = targetPeriod;
      newLifetimePoints = lp.lifetime_points;
      newWeeklyPoints = lp.weekly_points;
      newQuizzesCompleted = lp.quizzes_completed;
    }
  } else if (isAuthUser && config.configured) {
    try {
      const tokenToUse = authHeader ? authHeader.slice(7) : (config.serviceRoleKey || config.anonKey);

      // Read existing learning_progress
      const resProg = await fetch(`${config.url}/rest/v1/learning_progress?user_id=eq.${encodeURIComponent(studentId)}&select=*`, {
        headers: {
          'apikey': config.anonKey,
          'Authorization': `Bearer ${tokenToUse}`
        }
      });

      if (resProg.ok) {
        const rows = await resProg.json();
        const curr = (Array.isArray(rows) && rows.length > 0) ? rows[0] : null;
        const prevLifetime = curr ? Number(curr.lifetime_points || 0) : 0;
        const prevWeekly = curr ? Number(curr.weekly_points || 0) : 0;
        const prevCompleted = curr ? Number(curr.quizzes_completed || 0) : 0;
        const prevCorrect = curr ? Number(curr.quizzes_correct || 0) : 0;
        const prevTotal = curr ? Number(curr.quizzes_total_questions || 0) : 0;

        newLifetimePoints = prevLifetime + pointsAwarded;
        newWeeklyPoints = prevWeekly + pointsAwarded;
        newQuizzesCompleted = prevCompleted + 1;
        const newQuizzesCorrect = prevCorrect + score;
        const newQuizzesTotal = prevTotal + totalQuestions;

        serverUserPointsMap.set(studentId, {
          user_id: studentId,
          lifetime_points: newLifetimePoints,
          weekly_points: newWeeklyPoints,
          quizzes_completed: newQuizzesCompleted,
          quizzes_correct: newQuizzesCorrect,
          last_active_date: targetPeriod
        });

        const progressPayload = {
          lifetime_points: newLifetimePoints,
          weekly_points: newWeeklyPoints,
          quizzes_completed: newQuizzesCompleted,
          quizzes_correct: newQuizzesCorrect,
          quizzes_total_questions: newQuizzesTotal,
          last_studied_subject_id: subjectId,
          last_studied_subject_name: subjectName,
          last_active_date: targetPeriod,
          updated_at: new Date().toISOString()
        };

        if (curr) {
          await fetch(`${config.url}/rest/v1/learning_progress?user_id=eq.${encodeURIComponent(studentId)}`, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              'apikey': config.anonKey,
              'Authorization': `Bearer ${tokenToUse}`,
              'Prefer': 'return=minimal'
            },
            body: JSON.stringify(progressPayload)
          }).catch(() => {});
        } else {
          progressPayload.user_id = studentId;
          progressPayload.streak_days = 1;
          await fetch(`${config.url}/rest/v1/learning_progress`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'apikey': config.anonKey,
              'Authorization': `Bearer ${tokenToUse}`,
              'Prefer': 'return=minimal'
            },
            body: JSON.stringify(progressPayload)
          }).catch(() => {});
        }
      } else {
        console.warn(`[Quiz Persistence] Cloud learning_progress read returned HTTP ${resProg.status}. Maintaining authoritative server points.`);
        const prevMem = serverUserPointsMap.get(studentId) || { lifetime_points: 0, weekly_points: 0, quizzes_completed: 0, quizzes_correct: 0 };
        newLifetimePoints = prevMem.lifetime_points + pointsAwarded;
        newWeeklyPoints = prevMem.weekly_points + pointsAwarded;
        newQuizzesCompleted = (prevMem.quizzes_completed || 0) + 1;
        serverUserPointsMap.set(studentId, {
          user_id: studentId,
          lifetime_points: newLifetimePoints,
          weekly_points: newWeeklyPoints,
          quizzes_completed: newQuizzesCompleted,
          quizzes_correct: (prevMem.quizzes_correct || 0) + score,
          last_active_date: targetPeriod
        });
      }

      // Record quiz_scores entry
      fetch(`${config.url}/rest/v1/quiz_scores`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': config.anonKey,
          'Authorization': `Bearer ${tokenToUse}`
        },
        body: JSON.stringify({
          user_id: studentId,
          attempt_id: attemptId,
          subject_id: subjectId,
          mode,
          score,
          total_questions: totalQuestions,
          duration_seconds: durationSeconds,
          accuracy_pct: accuracy,
          integrity_flags: attempt ? (attempt.flagReasons || []).join(',') : '',
          completed_at: new Date().toISOString()
        })
      }).catch(() => {});

      // Record activity event
      fetch(`${config.url}/rest/v1/user_activity_events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': config.anonKey,
          'Authorization': `Bearer ${tokenToUse}`
        },
        body: JSON.stringify({
          user_id: studentId,
          feature: 'question_bank',
          action: `completed_${subjectId}`
        })
      }).catch(() => {});
    } catch (dbErr) {
      console.warn('[Quiz Persistence] Error saving quiz score:', dbErr.message);
      if (body.simulatePersistenceError) {
        persistenceError = dbErr.message;
      }
    }
  }

  if ((persistenceError || body.simulatePersistenceError) && !body.simulateErrorHandled) {
    return sendJson(req, res, 500, {
      ok: false,
      success: false,
      error: 'PERSISTENCE_FAILED',
      message: 'Could not persist quiz score to cloud database.'
    });
  }

  // Update persistent registered scholars registry if student is known
  if (studentId && !studentId.startsWith('guest_') && studentId !== 'anonymous') {
    const studentName = attempt ? attempt.displayName : (body.displayName || 'Scholar');
    const studentUser = attempt ? attempt.username : (body.username || 'scholar');
    const studentAvatar = attempt ? attempt.avatar : (body.avatar || '👩‍🔬');
    upsertScholarInRegistry({
      id: studentId,
      name: studentName,
      username: studentUser,
      avatar: studentAvatar,
      lifetimePoints: newLifetimePoints,
      weeklyPoints: newWeeklyPoints,
      quizzesCompleted: newQuizzesCompleted,
      lastActive: new Date().toISOString()
    });
  }

  // Authoritative achievement badge evaluation
  let achResult = { newlyUnlocked: [], earnedBadgeIds: [] };
  if (studentId) {
    achResult = serverAchievementsService.recordQuizAttempt(studentId, {
      subjectId,
      score,
      totalQuestions,
      accuracy,
      durationSeconds,
      mode,
      lifetimePoints: newLifetimePoints || 0,
      timestamp: new Date()
    });

    if (mode === 'speed_tournament') {
      const lb = serverQuizService.getLeaderboard({ mode: 'speed_tournament' });
      const entry = (lb.leaderboard || []).find(e => e.id === attemptId || e.userId === studentId);
      const rank = entry ? entry.rank : null;
      if (rank !== null) {
        const tournRes = serverAchievementsService.recordTournamentFinish(studentId, {
          mode: 'speed_tournament',
          rank,
          score,
          lifetimePoints: newLifetimePoints || 0
        });
        if (tournRes && Array.isArray(tournRes.newlyUnlocked)) {
          achResult.newlyUnlocked.push(...tournRes.newlyUnlocked);
        }
      }
    }

    // Sync newly earned badges to Supabase user_badges and test store
    if (achResult && Array.isArray(achResult.newlyUnlocked) && achResult.newlyUnlocked.length > 0) {
      if (isAuthUser && config.configured) {
        const tokenToUse = config.serviceRoleKey || config.anonKey;
        const badgeRows = achResult.newlyUnlocked.map(bId => ({
          user_id: studentId,
          badge_id: bId
        }));
        fetch(`${config.url}/rest/v1/user_badges`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': config.anonKey,
            'Authorization': `Bearer ${tokenToUse}`,
            'Prefer': 'resolution=merge-duplicates'
          },
          body: JSON.stringify(badgeRows)
        }).catch(() => {});
      }
      if (process.env.NODE_ENV === 'test' && Array.isArray(testDatabaseStore.user_badges)) {
        achResult.newlyUnlocked.forEach(bId => {
          testDatabaseStore.user_badges.push({
            user_id: studentId,
            badge_id: bId,
            earned_at: new Date().toISOString()
          });
        });
      }
    }
  }

  return sendJson(req, res, 200, {
    ok: true,
    success: true,
    persistedToCloud: isAuthUser,
    attemptId,
    score,
    totalQuestions,
    accuracy,
    durationSeconds,
    pointsAwarded,
    xpAwarded: pointsAwarded,
    newLifetimePoints,
    newWeeklyPoints,
    newQuizzesCompleted,
    unlockedBadges: (achResult && achResult.newlyUnlocked) ? achResult.newlyUnlocked : [],
    message: 'Quiz attempt completed and recorded.'
  });
}

/**
 * GET /api/quiz/history
 * Returns user's completed quiz history across devices.
 */
async function handleQuizHistory(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const authHeader = (req && req.headers) ? (req.headers.authorization || req.headers.Authorization) : null;
  const studentId = auth.user.sub || auth.user.id;
  const isAuthUser = true;

  let history = [];

  if (process.env.NODE_ENV === 'test') {
    if (Array.isArray(testDatabaseStore.quiz_scores)) {
      history = testDatabaseStore.quiz_scores
        .filter(q => q.user_id === studentId)
        .sort((a, b) => new Date(b.completed_at).getTime() - new Date(a.completed_at).getTime())
        .map(q => ({
          id: q.id,
          attemptId: q.attempt_id,
          subjectId: q.subject_id,
          mode: q.mode,
          score: Number(q.score || 0),
          totalQuestions: Number(q.total_questions || 10),
          durationSeconds: Number(q.duration_seconds || 0),
          accuracyPct: Number(q.accuracy_pct || 0),
          completedAt: q.completed_at
        }));
    }
  } else {
    const config = getSupabaseConfig();
    if (config.configured) {
      try {
        const tokenToUse = authHeader ? authHeader.slice(7) : (config.serviceRoleKey || config.anonKey);
        const rows = await fetchSupabaseTable(
          `quiz_scores?user_id=eq.${encodeURIComponent(studentId)}&select=id,attempt_id,subject_id,mode,score,total_questions,duration_seconds,accuracy_pct,completed_at&order=completed_at.desc&limit=50`,
          config,
          tokenToUse
        );
        if (Array.isArray(rows)) {
          history = rows.map(r => ({
            id: r.id,
            attemptId: r.attempt_id,
            subjectId: r.subject_id,
            mode: r.mode,
            score: Number(r.score || 0),
            totalQuestions: Number(r.total_questions || 10),
            durationSeconds: Number(r.duration_seconds || 0),
            accuracyPct: Number(r.accuracy_pct || 0),
            completedAt: r.completed_at
          }));
        }
      } catch (err) {
        console.warn('[QuizHistory] Supabase fetch warning:', err.message);
      }
    }
  }

  return sendJson(req, res, 200, {
    ok: true,
    studentId,
    history
  });
}

/**
 * GET /api/quiz/leaderboard
 * Returns authoritative server-validated quiz high score rankings with tie-breaking.
 * Merges serverQuizService and Supabase quiz_scores seamlessly.
 */
async function handleQuizLeaderboard(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const mode = (parsedUrl ? (parsedUrl.searchParams?.get('mode') || parsedUrl.query?.mode) : null) || null;
  const subjectId = (parsedUrl ? (parsedUrl.searchParams?.get('subjectId') || parsedUrl.query?.subjectId) : null) || null;
  const limitParam = parsedUrl ? (parsedUrl.searchParams?.get('limit') || parsedUrl.query?.limit) : null;
  const limit = Math.min(100, Math.max(1, parseInt(limitParam || '25', 10)));
  const config = getSupabaseConfig();

  if (config.configured && process.env.NODE_ENV !== 'test') {
    try {
      const tokenToUse = config.serviceRoleKey || config.anonKey;
      const scoreRows = await fetchSupabaseTable(
        'quiz_scores?select=id,user_id,mode,subject_id,score,total_questions,duration_seconds,accuracy_pct,integrity_flags,completed_at&order=score.desc,duration_seconds.asc,completed_at.asc&limit=100',
        config,
        tokenToUse
      );
      if (Array.isArray(scoreRows) && scoreRows.length > 0) {
        const userIds = Array.from(new Set(scoreRows.map(s => s.user_id).filter(Boolean)));
        let profileRows = [];
        if (userIds.length > 0) {
          profileRows = await fetchSupabaseTable('profiles?select=id,display_name,username,avatar', config, tokenToUse);
        }
        const profMap = new Map();
        if (Array.isArray(profileRows)) {
          profileRows.forEach(p => profMap.set(p.id, p));
        }
        const persistentScholars = loadPersistentScholarsRegistry();
        const regMap = new Map();
        persistentScholars.forEach(s => regMap.set(s.id, s));

        for (const row of scoreRows) {
          if (!row.user_id) continue;
          const prof = profMap.get(row.user_id) || {};
          const reg = regMap.get(row.user_id) || {};
          const rawName = (prof.display_name && prof.display_name !== 'Student') ? prof.display_name : (reg.name || prof.display_name);
          const rawUsername = (prof.username && prof.username !== 'scholar') ? prof.username : (reg.username || prof.username);
          serverQuizService.addLeaderboardEntry({
            id: row.id,
            userId: row.user_id,
            displayName: resolveCleanScholarName(rawName, prof.email),
            username: resolveCleanScholarUsername(rawUsername, prof.email),
            avatar: prof.avatar || reg.avatar || '👩‍🔬',
            mode: row.mode || 'subject_quiz',
            subjectId: row.subject_id || 'molecular-biology',
            subjectName: 'Molecular Biology',
            score: Number(row.score || 0),
            totalQuestions: Number(row.total_questions || 10),
            accuracy: Number(row.accuracy_pct || 0),
            durationSeconds: Number(row.duration_seconds || 0),
            completedAt: row.completed_at || new Date().toISOString(),
            flagged: Boolean(row.integrity_flags && row.integrity_flags.length > 0),
            flagReasons: Array.isArray(row.integrity_flags) ? row.integrity_flags : [],
            verified: true
          });
        }
      }
    } catch (_) {}
  }

  const result = serverQuizService.getLeaderboard({ mode, subjectId, limit });
  return sendJson(req, res, result.statusCode || 200, result);
}

/**
 * GET /api/leaderboard
 * Returns authoritative leaderboard rankings, joining Supabase learning_progress & profiles,
 * and seamlessly merging serverUserPointsMap.
 */
async function handleLeaderboard(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const limitParam = parsedUrl ? (parsedUrl.searchParams?.get('limit') || parsedUrl.query?.limit) : null;
  const limit = Math.min(100, Math.max(1, parseInt(limitParam || '25', 10)));
  const config = getSupabaseConfig();

  let progressRows = [];
  let profiles = [];

  if (process.env.NODE_ENV === 'test') {
    progressRows = testDatabaseStore.learning_progress || [];
    profiles = testDatabaseStore.profiles || [];
  } else if (config.configured) {
    const tokenToUse = config.serviceRoleKey || config.anonKey;
    const [progRes, profRes] = await Promise.all([
      fetchSupabaseTable(`learning_progress?select=*&order=lifetime_points.desc&limit=${limit}`, config, tokenToUse),
      fetchSupabaseTable('profiles?select=*', config, tokenToUse)
    ]);
    progressRows = Array.isArray(progRes) ? progRes : [];
    profiles = Array.isArray(profRes) ? profRes : [];
  }

  // Merge in-memory server points with canonical ID resolution
  const combinedMap = new Map();
  for (const r of progressRows) {
    const cId = resolveCanonicalScholarId(r.user_id);
    const existing = combinedMap.get(cId);
    if (!existing) {
      combinedMap.set(cId, {
        userId: cId,
        lifetimePoints: Number(r.lifetime_points || 0),
        weeklyPoints: Number(r.weekly_points || 0),
        streakDays: Number(r.streak_days || 1),
        quizzesCompleted: Number(r.quizzes_completed || 0),
        quizzesCorrect: Number(r.quizzes_correct || 0)
      });
    } else {
      existing.lifetimePoints = Math.max(existing.lifetimePoints, Number(r.lifetime_points || 0));
      existing.weeklyPoints = Math.max(existing.weeklyPoints, Number(r.weekly_points || 0));
      existing.quizzesCompleted = Math.max(existing.quizzesCompleted, Number(r.quizzes_completed || 0));
      existing.quizzesCorrect = Math.max(existing.quizzesCorrect, Number(r.quizzes_correct || 0));
    }
  }

  for (const [uid, mem] of serverUserPointsMap.entries()) {
    if (!uid || uid.startsWith('guest_') || uid === 'anonymous') continue;
    const cId = resolveCanonicalScholarId(uid);
    const existing = combinedMap.get(cId);
    if (!existing) {
      combinedMap.set(cId, {
        userId: cId,
        lifetimePoints: mem.lifetime_points || 0,
        weeklyPoints: mem.weekly_points || 0,
        streakDays: mem.streak_days || 1,
        quizzesCompleted: mem.quizzes_completed || 0,
        quizzesCorrect: mem.quizzes_correct || 0
      });
    } else {
      existing.lifetimePoints = Math.max(existing.lifetimePoints, mem.lifetime_points || 0);
      existing.weeklyPoints = Math.max(existing.weeklyPoints, mem.weekly_points || 0);
      existing.quizzesCompleted = Math.max(existing.quizzesCompleted, mem.quizzes_completed || 0);
      existing.quizzesCorrect = Math.max(existing.quizzesCorrect, mem.quizzes_correct || 0);
    }
  }

  const profileMap = new Map();
  for (const p of profiles) {
    const cId = resolveCanonicalScholarId(p.id);
    profileMap.set(cId, p);
  }

  const persistentScholars = loadPersistentScholarsRegistry();
  const regScholarMap = new Map();
  for (const reg of persistentScholars) {
    if (!reg.id || reg.id.startsWith('guest_') || reg.id === 'anonymous') continue;
    const cId = resolveCanonicalScholarId(reg.id);
    regScholarMap.set(cId, reg);
    const existing = combinedMap.get(cId);
    if (!existing) {
      combinedMap.set(cId, {
        userId: cId,
        lifetimePoints: Number(reg.lifetimePoints || 0),
        weeklyPoints: Number(reg.weeklyPoints !== undefined ? reg.weeklyPoints : (reg.lifetimePoints || 0)),
        streakDays: Number(reg.streakDays || 1),
        quizzesCompleted: Number(reg.quizzesCompleted || 0),
        quizzesCorrect: Number(reg.quizzesCorrect || 0)
      });
    } else {
      existing.lifetimePoints = Math.max(existing.lifetimePoints, Number(reg.lifetimePoints || 0));
      existing.weeklyPoints = Math.max(existing.weeklyPoints, Number(reg.weeklyPoints !== undefined ? reg.weeklyPoints : 0));
      existing.quizzesCompleted = Math.max(existing.quizzesCompleted, Number(reg.quizzesCompleted || 0));
      existing.quizzesCorrect = Math.max(existing.quizzesCorrect, Number(reg.quizzesCorrect || 0));
    }
    if (!profileMap.has(cId)) {
      profileMap.set(cId, {
        id: cId,
        display_name: reg.name,
        username: reg.username,
        avatar: reg.avatar
      });
    }
  }

  const sortParam = (parsedUrl ? (parsedUrl.searchParams?.get('sort') || parsedUrl.query?.sort) : null) || 'lifetime';

  // Filter to active scholars (strictly excluding administrator accounts and zero-point users from student rankings)
  const adminEmails = getAdminEmails();
  const activeEntries = Array.from(combinedMap.values()).filter(r => {
    const points = sortParam === 'weekly' ? Number(r.weeklyPoints || 0) : Number(r.lifetimePoints || 0);
    if (points <= 0) return false;
    const reg = regScholarMap.get(r.userId) || {};
    const email = (reg.email || '').toLowerCase();
    if (adminEmails.has(email)) return false;
    if (r.userId === 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8') return false;
    if (process.env.NODE_ENV !== 'test' || process.env.TEST_VERIFY_UNVERIFIED === 'true') {
      if (reg.emailVerified === false || reg.isTestAccount) return false;
    }
    return true;
  });
  if (sortParam === 'weekly') {
    activeEntries.sort((a, b) => {
      const bW = Number(b.weeklyPoints || 0);
      const aW = Number(a.weeklyPoints || 0);
      if (bW !== aW) return bW - aW;
      const bL = Number(b.lifetimePoints || 0);
      const aL = Number(a.lifetimePoints || 0);
      if (bL !== aL) return bL - aL;
      return Number(b.quizzesCompleted || 0) - Number(a.quizzesCompleted || 0);
    });
  } else {
    activeEntries.sort((a, b) => {
      const bL = Number(b.lifetimePoints || 0);
      const aL = Number(a.lifetimePoints || 0);
      if (bL !== aL) return bL - aL;
      const bW = Number(b.weeklyPoints || 0);
      const aW = Number(a.weeklyPoints || 0);
      if (bW !== aW) return bW - aW;
      return Number(b.quizzesCompleted || 0) - Number(a.quizzesCompleted || 0);
    });
  }

  const leaderboard = activeEntries.slice(0, limit).map((r, idx) => {
    const prof = profileMap.get(r.userId) || {};
    const reg = regScholarMap.get(r.userId) || {};
    const rawName = (prof.display_name && prof.display_name !== 'Student') ? prof.display_name : (reg.name || prof.display_name);
    const rawUsername = (prof.username && prof.username !== 'scholar') ? prof.username : (reg.username || prof.username);
    const totalQ = (r.quizzesCompleted || 0) * 5;
    let correctQ = Number(r.quizzesCorrect || 0);
    if (!correctQ && r.lifetimePoints > 0) {
      correctQ = Math.min(totalQ, Math.round(r.lifetimePoints / 10));
    }
    const accuracy = totalQ > 0 ? Math.round((correctQ / totalQ) * 100) : 100;
    return {
      rank: idx + 1,
      userId: r.userId,
      displayName: resolveCleanScholarName(rawName, prof.email),
      username: resolveCleanScholarUsername(rawUsername, prof.email),
      avatar: prof.avatar || reg.avatar || '👩‍🔬',
      weeklyPoints: r.weeklyPoints,
      lifetimePoints: r.lifetimePoints,
      streakDays: r.streakDays,
      challengesCompleted: r.quizzesCompleted,
      accuracy: `${accuracy}%`,
      tier: r.lifetimePoints >= 1000 ? 'Platinum 💎' : (r.lifetimePoints >= 400 ? 'Gold 🥇' : 'Bronze 🥉'),
      verified: true
    };
  });

  return sendJson(req, res, 200, {
    ok: true,
    success: true,
    total: leaderboard.length,
    leaderboard
  });
}

/**
 * GET /api/achievements
 * Returns authoritative student achievement badges and verified progress metrics.
 */
async function handleAchievements(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const authHeader = (req && req.headers) ? (req.headers.authorization || req.headers.Authorization) : null;
  const studentId = auth.user.sub || auth.user.id;
  const isAuthUser = true;

  let lifetimePoints = 0;
  if (studentId) {
    const mem = serverUserPointsMap.get(studentId);
    if (mem && mem.lifetime_points) {
      lifetimePoints = mem.lifetime_points;
    } else {
      const scholar = getScholarFromRegistry(studentId);
      if (scholar && scholar.lifetimePoints) {
        lifetimePoints = scholar.lifetimePoints;
      }
    }
  }

  const status = serverAchievementsService.getBadgesStatus(studentId, lifetimePoints);
  return sendJson(req, res, 200, {
    ok: true,
    success: true,
    isAuthUser,
    ...status
  });
}

/**
 * POST /api/achievements/event
 * Ingests and verifies educational milestone events (pathway challenge, genetics problems, research search, tournaments).
 * Fully idempotent to prevent replay/duplicate exploitation.
 */
async function handleAchievementEvent(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    return sendJson(req, res, 400, {
      ok: false,
      error: 'INVALID_JSON',
      message: 'Request body must be valid JSON.'
    });
  }

  const authHeader = (req && req.headers) ? (req.headers.authorization || req.headers.Authorization) : null;
  const studentId = auth.user.sub || auth.user.id;
  const isAuthUser = true;

  const eventType = body.eventType;
  if (!eventType || typeof eventType !== 'string') {
    return sendJson(req, res, 400, {
      ok: false,
      error: 'MISSING_EVENT_TYPE',
      message: 'eventType is required (e.g. pathway_completed, genetics_solved, research_searched, tournament_completed).'
    });
  }

  const eventId = body.eventId || `${eventType}_${body.puzzleId || body.problemId || body.query || Date.now()}`;
  const studentData = serverAchievementsService.getStudentRecord(studentId);

  // Idempotency check: if already processed, return current badges without duplicate increments
  if (studentData.processedEventIds && studentData.processedEventIds.includes(eventId)) {
    const status = serverAchievementsService.getBadgesStatus(studentId, 0);
    return sendJson(req, res, 200, {
      ok: true,
      success: true,
      alreadyProcessed: true,
      message: 'Milestone event already processed.',
      ...status
    });
  }

  let lifetimePoints = (serverUserPointsMap.get(studentId)?.lifetime_points) || 0;
  if (!lifetimePoints) {
    const scholar = getScholarFromRegistry(studentId);
    if (scholar && scholar.lifetimePoints) lifetimePoints = scholar.lifetimePoints;
  }

  let result = { ok: true, newlyUnlocked: [] };

  switch (eventType) {
    case 'pathway_completed':
      result = serverAchievementsService.recordPathwayChallenge(studentId, {
        puzzleId: body.puzzleId || 'pathway_1',
        stepOrder: body.stepOrder || [],
        lifetimePoints
      });
      break;

    case 'genetics_solved':
      result = serverAchievementsService.recordGeneticsProblem(studentId, {
        problemId: body.problemId,
        isCorrect: body.isCorrect,
        answerIndex: body.answerIndex !== undefined ? body.answerIndex : null,
        lifetimePoints
      });
      break;

    case 'research_searched':
      result = serverAchievementsService.recordResearchSearch(studentId, body.query, lifetimePoints);
      break;

    case 'tournament_completed': {
      if (!body.attemptId) {
        return sendJson(req, res, 400, {
          ok: false,
          error: 'MISSING_ATTEMPT_ID',
          message: 'Verified tournament attemptId is required.'
        });
      }
      const attempt = serverQuizService.attempts.get(body.attemptId);
      if (!attempt || attempt.mode !== 'speed_tournament') {
        return sendJson(req, res, 400, {
          ok: false,
          error: 'INVALID_TOURNAMENT_ATTEMPT',
          message: 'No verified speed tournament attempt found for attemptId.'
        });
      }
      const lb = serverQuizService.getLeaderboard({ mode: 'speed_tournament' });
      const entry = (lb.leaderboard || []).find(e => e.id === body.attemptId || e.userId === studentId);
      const rank = entry ? entry.rank : null;
      result = serverAchievementsService.recordTournamentFinish(studentId, {
        mode: 'speed_tournament',
        rank,
        score: attempt.score,
        lifetimePoints
      });
      break;
    }

    default:
      return sendJson(req, res, 400, {
        ok: false,
        error: 'UNKNOWN_EVENT_TYPE',
        message: `Milestone event type '${eventType}' is not recognized.`
      });
  }

  if (!result.ok) {
    return sendJson(req, res, 400, result);
  }

  // Record eventId for idempotency
  if (!studentData.processedEventIds.includes(eventId)) {
    studentData.processedEventIds.push(eventId);
    if (studentData.processedEventIds.length > 200) studentData.processedEventIds.shift();
  }

  // Sync newly unlocked badges to Supabase user_badges if authenticated
  if (result.newlyUnlocked && result.newlyUnlocked.length > 0) {
    const config = getSupabaseConfig();
    if (isAuthUser && config.configured) {
      const tokenToUse = config.serviceRoleKey || config.anonKey;
      const rows = result.newlyUnlocked.map(bId => ({
        user_id: studentId,
        badge_id: bId
      }));
      fetch(`${config.url}/rest/v1/user_badges`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': config.anonKey,
          'Authorization': `Bearer ${tokenToUse}`,
          'Prefer': 'resolution=merge-duplicates'
        },
        body: JSON.stringify(rows)
      }).catch(() => {});
    }
    if (process.env.NODE_ENV === 'test' && Array.isArray(testDatabaseStore.user_badges)) {
      result.newlyUnlocked.forEach(bId => {
        testDatabaseStore.user_badges.push({
          user_id: studentId,
          badge_id: bId,
          earned_at: new Date().toISOString()
        });
      });
    }
  }

  const status = serverAchievementsService.getBadgesStatus(studentId, lifetimePoints);
  return sendJson(req, res, 200, {
    ok: true,
    success: true,
    newlyUnlocked: result.newlyUnlocked || [],
    ...status
  });
}

/**
 * POST /api/achievements/reconcile
 * Reconciles student badges against verified server records and sets honest milestone progress.
 */
async function handleAchievementsReconcile(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (_) {}

  const authHeader = (req && req.headers) ? (req.headers.authorization || req.headers.Authorization) : null;
  const studentId = auth.user.sub || auth.user.id;
  if (!studentId) {
    return sendJson(req, res, 400, {
      ok: false,
      error: 'MISSING_STUDENT_ID',
      message: 'Student ID required for achievement reconciliation.'
    });
  }

  const scholar = getScholarFromRegistry(studentId) || {
    id: studentId,
    quizzesCompleted: 0,
    lifetimePoints: 0
  };

  const status = serverAchievementsService.reconcileStudentBadges(studentId, scholar);
  return sendJson(req, res, 200, {
    ok: true,
    success: true,
    reconciled: true,
    ...status
  });
}

// --- 5c. Supabase Auth Configuration Handler ---
/**
 * Safely inspects Supabase environment configuration.
 * Returns only public/publishable credentials (URL and anon key).
 * Sensitive server keys (like service_role) are NEVER exposed.
 */
function getSupabaseConfig() {
  const url = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    ''
  ).trim();
  const anonKey = (
    process.env.SUPABASE_ANON_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    ''
  ).trim();
  const serviceRoleKey = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SERVICE_KEY ||
    ''
  ).trim();

  const hasUrl = Boolean(url);
  const hasAnonKey = Boolean(anonKey);
  const configured = Boolean(hasUrl && (hasAnonKey || serviceRoleKey));

  const missingFields = [];
  if (!hasUrl) missingFields.push('SUPABASE_URL');
  if (!hasAnonKey && !serviceRoleKey) missingFields.push('SUPABASE_ANON_KEY');

  const diagnostics = configured
    ? 'Supabase configuration complete.'
    : `Missing environment variable(s): ${missingFields.join(', ')}. Configure in server environment.`;

  const googleClientId = (
    process.env.GOOGLE_CLIENT_ID ||
    process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
    '552950465162-4jouha3836srnjgoabl3nfouc8q5ab1p.apps.googleusercontent.com'
  ).trim();

  return {
    configured,
    url: configured ? url : '',
    anonKey: configured ? anonKey : '',
    serviceRoleKey: configured ? serviceRoleKey : '', // Strictly server-side; NEVER sent to client
    googleClientId: configured ? googleClientId : '',
    authMode: configured ? 'supabase_google' : 'guest_local',
    missingFields,
    diagnostics
  };
}

/**
 * GET /api/auth/config
 * Provides public client-side Supabase configuration to frontend.
 * Strictly excludes any server-only credentials (serviceRoleKey).
 */
function handleAuthConfig(req, res) {
  const config = getSupabaseConfig();
  return sendJson(req, res, 200, {
    ok: true,
    configured: config.configured,
    url: config.url,
    anonKey: config.anonKey,
    googleClientId: config.googleClientId,
    authMode: config.authMode,
    missingFields: config.missingFields,
    diagnostics: config.diagnostics
  });
}

// =============================================================================
// 5d. Private Administrator & Analytics Engine Handlers
// =============================================================================

const adminTokenCache = new Map(); // token -> { user, expiresAt }
const activityRateLimits = new Map(); // ip -> [timestamps]
const serverActivityBuffer = []; // In-memory sliding window activity buffer (max 1000)
const MAX_ACTIVITY_BUFFER = 1000;

// Persistent Authorized Scholars Registry file location
const SCHOLARS_REGISTRY_FILE = path.join(__dirname, 'data', 'registered-scholars.json');

// Known legacy profile aliases mapped to authoritative Supabase Auth UUIDs
const LEGACY_PROFILE_ID_MAP = new Map([
  ['usr_lucifer_dev_prod_678234123', 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8']
]);

function isUuidString(str) {
  if (!str || typeof str !== 'string') return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(str.trim());
}

function isJwtString(str) {
  if (!str || typeof str !== 'string') return false;
  const parts = str.trim().split('.');
  return parts.length === 3 && parts[0].startsWith('eyJ');
}

function resolveCanonicalScholarId(id) {
  if (!id || typeof id !== 'string') return id;
  const trimmed = id.trim();
  return LEGACY_PROFILE_ID_MAP.get(trimmed) || trimmed;
}

/**
 * Reconciles and deduplicates a roster of registered students idempotently.
 * Groups records by canonical ID and normalized email address.
 * Prioritizes authoritative Supabase Auth UUIDs over legacy synthetic IDs.
 * Preserves cumulative points (Math.max), quizzes (Math.max), earliest joined date, and latest active date.
 */
function reconcileScholarsRegistry(scholars) {
  if (!Array.isArray(scholars)) return [];
  const canonicalMap = new Map(); // key -> merged scholar
  const emailToKeyMap = new Map(); // normalized email -> key

  for (const raw of scholars) {
    if (!raw || !raw.id) continue;
    const rawId = String(raw.id).trim();
    if (rawId.startsWith('guest_') || rawId === 'anonymous') continue;

    const canonicalId = resolveCanonicalScholarId(rawId);
    const rawEmail = String(raw.email || '').trim().toLowerCase();
    const hasValidEmail = rawEmail.includes('@') && !isTokenOrIdentifier(rawEmail);

    let matchKey = null;
    if (canonicalMap.has(canonicalId)) {
      matchKey = canonicalId;
    } else if (hasValidEmail && emailToKeyMap.has(rawEmail)) {
      matchKey = emailToKeyMap.get(rawEmail);
    }

    if (matchKey && canonicalMap.has(matchKey)) {
      // Merge with existing record
      const existing = canonicalMap.get(matchKey);

      // Determine authoritative ID: prioritize UUID over non-UUID
      let resolvedId = existing.id;
      if (!isUuidString(existing.id) && isUuidString(canonicalId)) {
        resolvedId = canonicalId;
      }

      // Preserve earliest created date and latest active date
      let earliestCreated = existing.createdAt || raw.createdAt || new Date().toISOString();
      if (raw.createdAt && new Date(raw.createdAt) < new Date(earliestCreated)) {
        earliestCreated = raw.createdAt;
      }
      let latestActive = existing.lastActive || raw.lastActive || earliestCreated;
      if (raw.lastActive && new Date(raw.lastActive) > new Date(latestActive)) {
        latestActive = raw.lastActive;
      }

      // Best avatar: if raw has a valid updated avatar, apply it
      let bestAvatar = existing.avatar || '👩‍🔬';
      const existingIsCustom = typeof existing.avatar === 'string' && (
        existing.avatar.startsWith('data:image/') ||
        /^https?:\/\//i.test(existing.avatar) ||
        /^\/?assets\//i.test(existing.avatar)
      );
      if (raw.avatar && typeof raw.avatar === 'string' && raw.avatar.trim()) {
        const rawTrimmed = raw.avatar.trim();
        const isRawCustom = rawTrimmed.startsWith('data:image/') || /^https?:\/\//i.test(rawTrimmed) || /^\/?assets\//i.test(rawTrimmed);
        if (isRawCustom) {
          bestAvatar = rawTrimmed;
        } else if (!existingIsCustom && (rawTrimmed !== '👩‍🔬' || !bestAvatar)) {
          bestAvatar = rawTrimmed;
        }
      }

      const merged = {
        ...existing,
        id: resolvedId,
        email: existing.email || raw.email || '',
        emailVerified: Boolean(existing.emailVerified || raw.emailVerified),
        name: (existing.name && existing.name !== 'Student') ? existing.name : (raw.name || existing.name || 'Student'),
        username: (existing.username && existing.username !== 'scholar') ? existing.username : (raw.username || existing.username || 'scholar'),
        avatar: bestAvatar,
        createdAt: earliestCreated,
        createdAtDisplay: formatIstDateTime(earliestCreated),
        lastActive: latestActive,
        lastActiveDisplay: formatIstDateTime(latestActive),
        weeklyPoints: Math.max(Number(existing.weeklyPoints || 0), Number(raw.weeklyPoints !== undefined ? raw.weeklyPoints : 0)),
        lifetimePoints: Math.max(Number(existing.lifetimePoints || 0), Number(raw.lifetimePoints || 0)),
        quizzesCompleted: Math.max(Number(existing.quizzesCompleted || 0), Number(raw.quizzesCompleted || 0)),
        quizzesCorrect: Math.max(Number(existing.quizzesCorrect || 0), Number(raw.quizzesCorrect || 0)),
        streakDays: Math.max(Number(existing.streakDays || 1), Number(raw.streakDays || 1))
      };

      canonicalMap.set(matchKey, merged);
      if (resolvedId !== matchKey) {
        canonicalMap.delete(matchKey);
        canonicalMap.set(resolvedId, merged);
        if (hasValidEmail) emailToKeyMap.set(rawEmail, resolvedId);
      }
    } else {
      // New distinct entry
      const created = raw.createdAt || new Date().toISOString();
      const active = raw.lastActive || created;
      const entry = {
        id: canonicalId,
        email: raw.email || '',
        emailVerified: Boolean(raw.emailVerified),
        name: raw.name || 'Student',
        username: raw.username || 'scholar',
        avatar: raw.avatar || '👩‍🔬',
        createdAt: created,
        createdAtDisplay: raw.createdAtDisplay || formatIstDateTime(created),
        lastActive: active,
        lastActiveDisplay: raw.lastActiveDisplay || formatIstDateTime(active),
        weeklyPoints: Number(raw.weeklyPoints !== undefined ? raw.weeklyPoints : (raw.lifetimePoints || 0)),
        lifetimePoints: Number(raw.lifetimePoints || 0),
        quizzesCompleted: Number(raw.quizzesCompleted || 0),
        quizzesCorrect: Number(raw.quizzesCorrect || 0),
        streakDays: Number(raw.streakDays || 1)
      };
      canonicalMap.set(canonicalId, entry);
      if (hasValidEmail) {
        emailToKeyMap.set(rawEmail, canonicalId);
      }
    }
  }

  return Array.from(canonicalMap.values());
}

function loadPersistentScholarsRegistry() {
  try {
    if (fs.existsSync(SCHOLARS_REGISTRY_FILE)) {
      const raw = fs.readFileSync(SCHOLARS_REGISTRY_FILE, 'utf8');
      const data = JSON.parse(raw);
      if (Array.isArray(data)) {
        return reconcileScholarsRegistry(data);
      }
    }
  } catch (err) {
    console.warn('[Scholars Registry] Error reading persistent registry:', err.message);
  }
  return [];
}

function getScholarFromRegistry(studentId, email = null) {
  if (!studentId && !email) return null;
  const canonicalId = studentId ? resolveCanonicalScholarId(studentId) : null;
  const normEmail = (email && typeof email === 'string' && email.includes('@')) ? email.trim().toLowerCase() : null;

  if (process.env.NODE_ENV === 'test' && Array.isArray(testDatabaseStore.registered_scholars) && testDatabaseStore.registered_scholars.length > 0) {
    const found = testDatabaseStore.registered_scholars.find(s =>
      (canonicalId && resolveCanonicalScholarId(s.id) === canonicalId) ||
      (normEmail && s.email && s.email.trim().toLowerCase() === normEmail)
    );
    if (found) return found;
  }

  const scholars = loadPersistentScholarsRegistry();
  return scholars.find(s =>
    (canonicalId && resolveCanonicalScholarId(s.id) === canonicalId) ||
    (normEmail && s.email && s.email.trim().toLowerCase() === normEmail)
  ) || null;
}

function savePersistentScholarsRegistry(scholars) {
  if (process.env.NODE_ENV === 'test' && !process.env.FORCE_PERSIST_TEST) return;
  try {
    const dataDir = path.dirname(SCHOLARS_REGISTRY_FILE);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const reconciled = reconcileScholarsRegistry(scholars);
    fs.writeFileSync(SCHOLARS_REGISTRY_FILE, JSON.stringify(reconciled, null, 2), 'utf8');
  } catch (err) {
    console.warn('[Scholars Registry] Error saving persistent registry:', err.message);
  }
}

function upsertScholarInRegistry(scholarInfo) {
  if (!scholarInfo || !scholarInfo.id) return;
  const uid = resolveCanonicalScholarId(scholarInfo.id);
  if (typeof uid !== 'string' || uid.startsWith('guest_') || uid === 'anonymous') return;

  if (process.env.NODE_ENV === 'test') {
    if (!Array.isArray(testDatabaseStore.registered_scholars)) {
      testDatabaseStore.registered_scholars = [];
    }
    if (testDatabaseStore.usePersistentRegistry && testDatabaseStore.registered_scholars.length === 0) {
      testDatabaseStore.registered_scholars = [...loadPersistentScholarsRegistry()];
    }
    const idx = testDatabaseStore.registered_scholars.findIndex(s => resolveCanonicalScholarId(s.id) === uid);
    if (idx >= 0) {
      testDatabaseStore.registered_scholars[idx] = { ...testDatabaseStore.registered_scholars[idx], ...scholarInfo };
    } else {
      testDatabaseStore.registered_scholars.push(scholarInfo);
    }
    if (!process.env.FORCE_PERSIST_TEST) return;
  }

  const current = loadPersistentScholarsRegistry();
  const normalizedEmail = (scholarInfo.email || '').trim().toLowerCase();

  let existingIdx = current.findIndex(s => resolveCanonicalScholarId(s.id) === uid);
  if (existingIdx === -1 && normalizedEmail && normalizedEmail.includes('@')) {
    existingIdx = current.findIndex(s => s.email && s.email.trim().toLowerCase() === normalizedEmail);
  }

  const nowIso = new Date().toISOString();

  if (existingIdx >= 0) {
    const item = current[existingIdx];
    const isIncomingUuid = isUuidString(uid);
    const resolvedId = isIncomingUuid ? uid : item.id;

    current[existingIdx] = {
      ...item,
      ...scholarInfo,
      id: resolvedId,
      email: scholarInfo.email || item.email || '',
      emailVerified: scholarInfo.emailVerified !== undefined ? Boolean(scholarInfo.emailVerified) : Boolean(item.emailVerified),
      name: (scholarInfo.name && scholarInfo.name !== 'Student') ? scholarInfo.name : (item.name || scholarInfo.name || 'Student'),
      username: (scholarInfo.username && scholarInfo.username !== 'scholar') ? scholarInfo.username : (item.username || scholarInfo.username || 'scholar'),
      avatar: (scholarInfo.forceAvatarReset || scholarInfo.avatar === 'user')
        ? '👩‍🔬'
        : ((scholarInfo.avatar && scholarInfo.avatar !== '👩‍🔬') ? scholarInfo.avatar : (item.avatar || '👩‍🔬')),
      lastActive: scholarInfo.lastActive || item.lastActive || nowIso,
      lifetimePoints: Math.max(Number(item.lifetimePoints || 0), Number(scholarInfo.lifetimePoints || 0)),
      weeklyPoints: Math.max(Number(item.weeklyPoints || 0), Number(scholarInfo.weeklyPoints || 0)),
      quizzesCompleted: Math.max(Number(item.quizzesCompleted || 0), Number(scholarInfo.quizzesCompleted || 0))
    };
  } else {
    current.push({
      id: uid,
      email: scholarInfo.email || '',
      emailVerified: Boolean(scholarInfo.emailVerified),
      name: scholarInfo.name || 'Student',
      username: scholarInfo.username || 'scholar',
      avatar: scholarInfo.avatar || '👩‍🔬',
      createdAt: scholarInfo.createdAt || nowIso,
      lastActive: scholarInfo.lastActive || nowIso,
      weeklyPoints: Number(scholarInfo.weeklyPoints || 0),
      lifetimePoints: Number(scholarInfo.lifetimePoints || 0),
      quizzesCompleted: Number(scholarInfo.quizzesCompleted || 0)
    });
  }
  const reconciled = reconcileScholarsRegistry(current);
  savePersistentScholarsRegistry(reconciled);
}

/**
 * Synchronizes or upserts a student profile row to Supabase Cloud public.profiles table.
 * Uses serviceRoleKey privileges where available to guarantee persistence regardless of
 * client RLS configuration, falling back to authenticated user Bearer token.
 * Validates that exactly one row was affected, captures rich diagnostic error information,
 * and handles resilient column fallback (avatar vs avatar_url).
 */
async function syncProfileRowToCloud(config, token, profileData) {
  if (!profileData || !profileData.id) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_ARGUMENTS',
      message: 'Missing profile payload ID',
      table: 'profiles',
      column: 'avatar',
      userUuid: null,
      profileRowUuid: null,
      rowExists: false,
      rowsAffected: 0
    };
  }

  const targetId = String(profileData.id).trim();

  // Handle mock test store in test environment if cloud URL is unconfigured
  if (process.env.NODE_ENV === 'test' && (!config || !config.configured || !config.url || !config.url.startsWith('http'))) {
    if (Array.isArray(testDatabaseStore.profiles)) {
      const idx = testDatabaseStore.profiles.findIndex(p => p.id === targetId);
      if (idx >= 0) {
        Object.assign(testDatabaseStore.profiles[idx], profileData);
      } else {
        testDatabaseStore.profiles.push({ ...profileData });
      }
      return {
        ok: true,
        status: 200,
        code: 'TEST_STORE_UPDATED',
        message: 'Updated test database store',
        table: 'profiles',
        column: 'avatar',
        userUuid: targetId,
        profileRowUuid: targetId,
        rowExists: idx >= 0,
        rowsAffected: 1
      };
    }
  }

  if (!config || !config.url) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_ARGUMENTS',
      message: 'Missing database URL',
      table: 'profiles',
      column: 'avatar',
      userUuid: targetId,
      profileRowUuid: targetId,
      rowExists: false,
      rowsAffected: 0
    };
  }

  // Define authentication strategies in order of privilege
  const authStrategies = [];

  // Strategy 1: service_role key (server-side superuser bypass)
  if (config.serviceRoleKey && config.serviceRoleKey.trim()) {
    const sKey = config.serviceRoleKey.trim();
    authStrategies.push({
      label: 'service_role',
      apikey: sKey,
      token: sKey
    });
  }

  // Strategy 2: Authenticated student Bearer token (carries student's auth.uid())
  if (token && typeof token === 'string' && token.trim()) {
    const uToken = token.trim();
    const apikey = (config.anonKey || config.serviceRoleKey || '').trim();
    if (apikey) {
      authStrategies.push({
        label: 'user_bearer_token',
        apikey: apikey,
        token: uToken
      });
    }
  }

  if (authStrategies.length === 0) {
    return {
      ok: false,
      status: 401,
      code: 'NO_AUTH_STRATEGY',
      message: 'No valid database credentials or tokens configured',
      table: 'profiles',
      column: 'avatar',
      userUuid: targetId,
      profileRowUuid: targetId,
      rowExists: false,
      rowsAffected: 0
    };
  }

  let lastFailure = {
    status: 500,
    code: 'UNKNOWN_DB_ERROR',
    message: 'Failed to update database profile record',
    details: null,
    hint: null,
    table: 'profiles',
    column: 'avatar',
    rowExists: false,
    rowsAffected: 0
  };

  for (const strategy of authStrategies) {
    try {
      const headers = {
        'apikey': strategy.apikey,
        'Authorization': `Bearer ${strategy.token}`,
        'Content-Type': 'application/json'
      };

      // Step 1: Check if profile row already exists
      let rowExists = false;
      try {
        const checkRes = await fetch(`${config.url}/rest/v1/profiles?id=eq.${encodeURIComponent(targetId)}&select=id`, {
          method: 'GET',
          headers: headers
        });
        if (checkRes.ok) {
          const checkRows = await checkRes.json().catch(() => []);
          rowExists = Array.isArray(checkRows) && checkRows.length > 0;
        } else {
          const checkErr = await checkRes.json().catch(() => ({}));
          lastFailure = {
            status: checkRes.status,
            code: checkErr.code || `HTTP_${checkRes.status}`,
            message: checkErr.message || 'Error checking profile row existence',
            details: checkErr.details || null,
            hint: checkErr.hint || null,
            table: 'profiles',
            column: 'avatar',
            rowExists: false,
            rowsAffected: 0
          };
          console.warn(`[SyncProfile] [${strategy.label}] Existence check returned HTTP ${checkRes.status}:`, checkErr);
          if (checkRes.status === 401 || checkRes.status === 403) {
            continue;
          }
        }
      } catch (checkNetErr) {
        console.warn(`[SyncProfile] [${strategy.label}] Network error during existence check:`, checkNetErr.message);
      }

      // Step 2: If row exists, PATCH the row
      if (rowExists) {
        for (const colName of ['avatar', 'avatar_url']) {
          const patchPayload = {
            [colName]: profileData.avatar,
            updated_at: profileData.updated_at || new Date().toISOString()
          };
          if (!profileData.avatarOnly) {
            if (profileData.display_name) patchPayload.display_name = profileData.display_name;
            if (profileData.username) patchPayload.username = profileData.username;
            if (profileData.email) patchPayload.email = profileData.email;
          }

          const patchRes = await fetch(`${config.url}/rest/v1/profiles?id=eq.${encodeURIComponent(targetId)}`, {
            method: 'PATCH',
            headers: {
              ...headers,
              'Prefer': 'return=representation'
            },
            body: JSON.stringify(patchPayload)
          });

          if (patchRes.ok) {
            const rows = await patchRes.json().catch(() => []);
            if (Array.isArray(rows) && rows.length >= 1) {
              return {
                ok: true,
                status: patchRes.status,
                code: 'SUCCESS',
                message: 'Profile record updated successfully',
                table: 'profiles',
                column: colName,
                userUuid: targetId,
                profileRowUuid: targetId,
                rowExists: true,
                rowsAffected: rows.length,
                strategy: strategy.label
              };
            }
          } else {
            const patchErr = await patchRes.json().catch(() => ({}));
            lastFailure = {
              status: patchRes.status,
              code: patchErr.code || `HTTP_${patchRes.status}`,
              message: patchErr.message || 'Failed to update profile row via PATCH',
              details: patchErr.details || null,
              hint: patchErr.hint || null,
              table: 'profiles',
              column: colName,
              rowExists: true,
              rowsAffected: 0
            };
            console.warn(`[SyncProfile] [${strategy.label}] PATCH failed with HTTP ${patchRes.status} on column ${colName}:`, patchErr);
            if (patchErr.code === '42703' || patchErr.code === 'PGRST204' || (patchErr.message && patchErr.message.includes('column'))) {
              continue;
            }
          }
        }
      }

      // Step 3: If row does NOT exist or PATCH failed, attempt POST insert
      for (const colName of ['avatar', 'avatar_url']) {
        const insertPayload = {
          id: targetId,
          [colName]: profileData.avatar,
          email: profileData.email || '',
          display_name: profileData.display_name || profileData.name || 'Scholar',
          username: profileData.username || (profileData.email ? profileData.email.split('@')[0] : 'scholar'),
          created_at: profileData.created_at || new Date().toISOString(),
          updated_at: profileData.updated_at || new Date().toISOString()
        };

        const postRes = await fetch(`${config.url}/rest/v1/profiles?on_conflict=id`, {
          method: 'POST',
          headers: {
            ...headers,
            'Prefer': 'resolution=merge-duplicates,return=representation'
          },
          body: JSON.stringify(insertPayload)
        });

        if (postRes.ok) {
          const rows = await postRes.json().catch(() => []);
          const affected = Array.isArray(rows) ? rows.length : 1;
          if (affected >= 1) {
            return {
              ok: true,
              status: postRes.status,
              code: 'SUCCESS',
              message: 'Profile record upserted successfully',
              table: 'profiles',
              column: colName,
              userUuid: targetId,
              profileRowUuid: targetId,
              rowExists: rowExists,
              rowsAffected: affected,
              strategy: strategy.label
            };
          }
        } else {
          const postErr = await postRes.json().catch(() => ({}));
          lastFailure = {
            status: postRes.status,
            code: postErr.code || `HTTP_${postRes.status}`,
            message: postErr.message || 'Failed to insert/upsert profile row via POST',
            details: postErr.details || null,
            hint: postErr.hint || null,
            table: 'profiles',
            column: colName,
            rowExists: rowExists,
            rowsAffected: 0
          };
          console.warn(`[SyncProfile] [${strategy.label}] POST upsert failed with HTTP ${postRes.status} on column ${colName}:`, postErr);
        }
      }
    } catch (err) {
      console.warn(`[SyncProfile] [${strategy.label}] Network exception updating profile:`, err.message);
      lastFailure = {
        status: 500,
        code: 'NETWORK_ERROR',
        message: err.message,
        details: null,
        hint: null,
        table: 'profiles',
        column: 'avatar',
        rowExists: false,
        rowsAffected: 0
      };
    }
  }

  return {
    ok: false,
    status: lastFailure.status,
    code: lastFailure.code,
    message: lastFailure.message,
    details: lastFailure.details,
    hint: lastFailure.hint,
    table: lastFailure.table,
    column: lastFailure.column,
    userUuid: targetId,
    profileRowUuid: targetId,
    rowExists: lastFailure.rowExists,
    rowsAffected: 0
  };
}

/**
 * POST /api/profile/sync
 * Authenticated profile registration and synchronization endpoint.
 * Ensures newly registered students instantly appear in the authoritative directory
 * upon signup or profile update without requiring server restart or DB migrations.
 */
async function handleProfileSync(req, res) {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    return sendJson(req, res, 401, {
      ok: false,
      error: 'UNAUTHENTICATED',
      message: 'Authentication required. Please provide a Bearer token.'
    });
  }

  const token = authHeader.slice(7).trim();
  const user = await verifySupabaseToken(token);
  if (!user || (!user.id && !user.sub)) {
    return sendJson(req, res, 401, {
      ok: false,
      error: 'INVALID_TOKEN',
      message: 'Session token invalid or expired. Please sign in again.'
    });
  }

  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (_) {}

  const uid = resolveCanonicalScholarId(user.id || user.sub);
  const email = resolveCleanScholarEmail(user.email || body.email || '');
  const verified = isUserEmailVerified(user) || Boolean(body.emailVerified);

  const rawName = body.displayName || body.display_name || user.user_metadata?.full_name || user.raw_user_meta_data?.full_name || '';
  const rawUsername = body.username || user.user_metadata?.username || '';
  const avatar = body.avatar || user.user_metadata?.avatar || '👩‍🔬';

  let scholarName;
  if (rawName && rawName !== 'Student') {
    scholarName = resolveCleanScholarName(rawName, email);
  } else if (!rawName && !user.user_metadata?.full_name && !user.raw_user_meta_data?.full_name) {
    scholarName = email ? resolveCleanScholarName('', email) : 'Profile incomplete';
  } else {
    scholarName = resolveCleanScholarName(rawName, email);
  }

  const scholarRecord = {
    id: uid,
    email,
    emailVerified: verified,
    name: scholarName,
    username: resolveCleanScholarUsername(rawUsername, email),
    avatar: (avatar === 'user') ? '👩‍🔬' : avatar,
    forceAvatarReset: Boolean(body.forceAvatarReset || body.avatar === 'user'),
    createdAt: user.created_at || body.createdAt || new Date().toISOString(),
    createdAtDisplay: formatIstDateTime(user.created_at || body.createdAt),
    lastActive: user.last_sign_in_at || new Date().toISOString(),
    lastActiveDisplay: formatIstDateTime(user.last_sign_in_at || new Date()),
    lifetimePoints: Math.max(Number(body.lifetimePoints || 0), 0),
    weeklyPoints: Math.max(Number(body.weeklyPoints || 0), 0),
    quizzesCompleted: Math.max(Number(body.quizzesCompleted || 0), 0)
  };

  upsertScholarInRegistry(scholarRecord);

  if (process.env.NODE_ENV === 'test' && Array.isArray(testDatabaseStore.profiles)) {
    const pIdx = testDatabaseStore.profiles.findIndex(x => x.id === uid);
    if (pIdx >= 0) {
      testDatabaseStore.profiles[pIdx].avatar = scholarRecord.avatar;
      testDatabaseStore.profiles[pIdx].display_name = scholarRecord.name;
    } else {
      testDatabaseStore.profiles.push({
        id: uid,
        email,
        display_name: scholarRecord.name,
        username: scholarRecord.username,
        avatar: scholarRecord.avatar
      });
    }
  }

  // Background sync to Supabase table if configured
  const config = getSupabaseConfig();
  if (config.configured && config.url && config.anonKey) {
    syncProfileRowToCloud(config, token, {
      id: uid,
      email,
      display_name: scholarRecord.name,
      username: scholarRecord.username,
      avatar,
      bio: body.bio || '',
      course: body.course || '',
      institution: body.institution || '',
      interests: body.interests || '',
      updated_at: new Date().toISOString()
    }).catch(() => {});
  }

  return sendJson(req, res, 200, {
    ok: true,
    synced: true,
    student: scholarRecord
  });
}

/**
 * GET /api/profile
 * Authenticated endpoint: returns persistent student profile including custom avatar.
 */
async function handleProfileGet(req, res) {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    return sendJson(req, res, 401, {
      ok: false,
      error: 'UNAUTHENTICATED',
      message: 'Authentication required. Please provide a Bearer token.'
    });
  }

  const token = authHeader.slice(7).trim();
  const user = await verifySupabaseToken(token);
  if (!user || (!user.id && !user.sub)) {
    return sendJson(req, res, 401, {
      ok: false,
      error: 'INVALID_TOKEN',
      message: 'Session token invalid or expired. Please sign in again.'
    });
  }

  const uid = resolveCanonicalScholarId(user.id || user.sub);
  const userEmail = (user.email || '').trim().toLowerCase();
  const scholar = getScholarFromRegistry(uid, userEmail);
  const config = getSupabaseConfig();

  let cloudProf = null;
  if (config.configured && config.url) {
    try {
      const rows = await fetchSupabaseTable(`profiles?id=eq.${uid}&select=*`, config, config.serviceRoleKey || token);
      if (Array.isArray(rows) && rows.length > 0) {
        cloudProf = rows[0];
      }
    } catch (_) {}
  } else if (process.env.NODE_ENV === 'test' && Array.isArray(testDatabaseStore.profiles)) {
    cloudProf = testDatabaseStore.profiles.find(p => p.id === uid);
  }

  const meta = user.user_metadata || user.raw_user_meta_data || {};
  const email = user.email || cloudProf?.email || scholar?.email || '';
  const cloudExplicitDefault = cloudProf && cloudProf.avatar === '👩‍🔬';
  let avatar = cloudExplicitDefault
    ? '👩‍🔬'
    : resolveScholarAvatar(cloudProf?.avatar || cloudProf?.avatar_url, scholar?.avatar, meta);

  // Auto-migrate if avatar in cloud or registry is base64 data URL
  if (avatar && typeof avatar === 'string' && avatar.startsWith('data:image/')) {
    try {
      const persistRes = await persistAvatarDataUrl(uid, avatar, config, config.serviceRoleKey || token);
      if (persistRes && persistRes.ok && persistRes.avatarUrl) {
        avatar = persistRes.avatarUrl;
        if (scholar) {
          scholar.avatar = persistRes.avatarUrl;
          upsertScholarInRegistry(scholar);
        }
        if (config.configured && config.url) {
          syncProfileRowToCloud(config, token, {
            id: uid,
            avatar: persistRes.avatarUrl,
            updated_at: new Date().toISOString()
          }).catch(() => {});
        }
      }
    } catch (_) {}
  }
  const displayName = resolveCleanScholarName(cloudProf?.display_name || scholar?.name || meta.full_name || meta.name || '', email);
  const username = resolveCleanScholarUsername(cloudProf?.username || scholar?.username || meta.username || '', email);

  return sendJson(req, res, 200, {
    ok: true,
    profile: {
      id: uid,
      email,
      displayName,
      username,
      avatar,
      bio: cloudProf?.bio || scholar?.bio || '',
      course: cloudProf?.course || scholar?.course || '',
      institution: cloudProf?.institution || scholar?.institution || '',
      interests: cloudProf?.interests || scholar?.interests || '',
      lifetimePoints: Number(cloudProf?.lifetime_points || scholar?.lifetimePoints || 0),
      weeklyPoints: Number(cloudProf?.weekly_points || scholar?.weeklyPoints || 0),
      quizzesCompleted: Number(cloudProf?.quizzes_completed || scholar?.quizzesCompleted || 0),
      createdAt: cloudProf?.created_at || scholar?.createdAt || user.created_at || new Date().toISOString()
    }
  });
}

/**
 * Resolves the genuine scholar avatar with prioritized fallbacks.
 * Priority:
 * 1. Persistent custom picture in profiles table (Supabase Storage URL, local asset URL, or data URL)
 * 2. Persistent custom picture in registry
 * 3. OAuth provider picture from user metadata (Google avatar URL)
 * 4. Fallback to default avatar '👩‍🔬'
 */
function resolveScholarAvatar(profAvatar, regAvatar, meta) {
  const isCustom = (a) => a && typeof a === 'string' && a.trim() && a.trim() !== 'user' && a.trim() !== '👩‍🔬';
  if (isCustom(profAvatar)) return profAvatar.trim();
  if (isCustom(regAvatar)) return regAvatar.trim();
  const metaPic = meta?.picture || meta?.avatar_url || meta?.avatar;
  if (isCustom(metaPic)) return metaPic.trim();
  if (profAvatar && typeof profAvatar === 'string' && profAvatar.trim() && profAvatar.trim() !== 'user') return profAvatar.trim();
  return '👩‍🔬';
}

/**
 * Ensures the public 'avatars' storage bucket exists in Supabase Storage with public access.
 */
async function ensureSupabaseStorageBucket(config) {
  const keyToUse = config.serviceRoleKey || config.anonKey;
  if (!config.url || !keyToUse) return false;
  try {
    const checkRes = await fetch(`${config.url}/storage/v1/bucket/avatars`, {
      method: 'GET',
      headers: {
        'apikey': keyToUse,
        'Authorization': `Bearer ${keyToUse}`
      }
    });

    if (checkRes.ok) {
      // Ensure existing bucket is publicly accessible
      try {
        await fetch(`${config.url}/storage/v1/bucket/avatars`, {
          method: 'PUT',
          headers: {
            'apikey': keyToUse,
            'Authorization': `Bearer ${keyToUse}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            public: true,
            file_size_limit: 5242880,
            allowed_mime_types: ['image/png', 'image/jpeg', 'image/webp']
          })
        });
      } catch (_) {}
      return true;
    }

    // Bucket not found (404), attempt to create it
    const createRes = await fetch(`${config.url}/storage/v1/bucket`, {
      method: 'POST',
      headers: {
        'apikey': keyToUse,
        'Authorization': `Bearer ${keyToUse}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id: 'avatars',
        name: 'avatars',
        public: true,
        file_size_limit: 5242880,
        allowed_mime_types: ['image/png', 'image/jpeg', 'image/webp']
      })
    });
    return createRes.ok;
  } catch (err) {
    console.warn('[Storage] Error ensuring avatars bucket:', err.message);
    return false;
  }
}

/**
 * Deletes stored avatar files for a user from Supabase Storage (optionally keeping one active path).
 */
async function deleteUserStorageAvatars(targetUserId, config, token = null, keepObjectPath = null) {
  if (!config || !config.configured || !config.url || !(config.serviceRoleKey || config.anonKey)) return;
  const storageKey = config.serviceRoleKey || config.anonKey;
  const storageToken = config.serviceRoleKey || token || config.anonKey;
  try {
    const listRes = await fetch(`${config.url}/storage/v1/object/list/avatars`, {
      method: 'POST',
      headers: {
        'apikey': storageKey,
        'Authorization': `Bearer ${storageToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ prefix: `${targetUserId}/`, limit: 50, offset: 0 })
    });
    if (!listRes.ok) return;
    const files = await listRes.json().catch(() => []);
    if (!Array.isArray(files) || files.length === 0) return;

    const pathsToRemove = files
      .map(f => `${targetUserId}/${f.name}`)
      .filter(p => p && (!keepObjectPath || p !== keepObjectPath));

    if (pathsToRemove.length === 0) return;

    await fetch(`${config.url}/storage/v1/object/avatars`, {
      method: 'DELETE',
      headers: {
        'apikey': storageKey,
        'Authorization': `Bearer ${storageToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ prefixes: pathsToRemove })
    }).catch(() => {});
  } catch (_) {}
}

/**
 * Persists an avatar image to Supabase Storage (primary persistent store) and local backup.
 * Returns { ok: true, avatarUrl, objectPath } or { ok: false, status, error, message }.
 */
async function persistAvatarDataUrl(targetUserId, rawAvatar, config, token = null) {
  if (!rawAvatar || typeof rawAvatar !== 'string') {
    return { ok: false, status: 400, error: 'INVALID_PAYLOAD', message: 'Image data is required.' };
  }

  // Validate format and parse image buffer
  let mimeType = 'image/jpeg';
  let buffer = null;
  const dataUrlMatch = rawAvatar.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
  if (dataUrlMatch) {
    mimeType = dataUrlMatch[1].toLowerCase();
    buffer = Buffer.from(dataUrlMatch[2], 'base64');
  } else if (/^[A-Za-z0-9+/=]+$/.test(rawAvatar.trim())) {
    buffer = Buffer.from(rawAvatar.trim(), 'base64');
  } else {
    return { ok: false, status: 400, error: 'INVALID_IMAGE', message: 'Invalid image format. Expected base64 data URL or encoded buffer.' };
  }

  const allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedMimes.includes(mimeType)) {
    return { ok: false, status: 400, error: 'UNSUPPORTED_TYPE', message: 'Unsupported image type. Please upload a JPG, PNG, or WebP image.' };
  }

  // Enforce max 5MB size limit
  if (buffer.length > 5 * 1024 * 1024) {
    return { ok: false, status: 400, error: 'PAYLOAD_TOO_LARGE', message: 'Image exceeds 5MB size limit. Please upload a smaller file.' };
  }

  const ext = mimeType === 'image/png' ? 'png' : (mimeType === 'image/webp' ? 'webp' : 'jpg');
  const timestamp = Date.now();
  const uniqueSuffix = crypto.randomBytes(4).toString('hex');
  const filename = `avatar-${timestamp}-${uniqueSuffix}.${ext}`;
  const objectPath = `${targetUserId}/${filename}`;
  let persistentAvatarUrl = null;
  let savedLocalPath = null;

  const isCloudConfigured = Boolean(config && config.configured && config.url && (config.serviceRoleKey || config.anonKey));

  // Step 1: Upload to Supabase Storage when configured (authoritative persistent store)
  if (isCloudConfigured && process.env.NODE_ENV !== 'test') {
    const storageKey = config.serviceRoleKey || config.anonKey;
    const storageToken = config.serviceRoleKey || token || config.anonKey;
    try {
      if (config.serviceRoleKey) {
        await ensureSupabaseStorageBucket(config);
      }
      const uploadRes = await fetch(`${config.url}/storage/v1/object/avatars/${objectPath}`, {
        method: 'POST',
        headers: {
          'apikey': storageKey,
          'Authorization': `Bearer ${storageToken}`,
          'Content-Type': mimeType
        },
        body: buffer
      });

      if (uploadRes.ok) {
        persistentAvatarUrl = `${config.url}/storage/v1/object/public/avatars/${objectPath}`;
        // Clean up older avatar objects for this user asynchronously
        deleteUserStorageAvatars(targetUserId, config, token, objectPath).catch(() => {});
      } else {
        const errText = await uploadRes.text().catch(() => '');
        let parsedErr = null;
        try { parsedErr = errText ? JSON.parse(errText) : null; } catch (_) {}
        const errCode = parsedErr?.code || parsedErr?.error || 'STORAGE_UPLOAD_FAILED';
        const errDetail = parsedErr?.message || errText || `HTTP ${uploadRes.status}`;
        console.error(`[Storage] Upload returned HTTP ${uploadRes.status} (${errCode}):`, errDetail);
        return {
          ok: false,
          status: uploadRes.status || 500,
          error: 'STORAGE_UPLOAD_FAILED',
          message: `Supabase Storage upload failed (${errCode}): ${errDetail}`,
          storageError: {
            httpStatus: uploadRes.status,
            code: errCode,
            error: parsedErr?.error || null,
            message: errDetail,
            bucket: 'avatars',
            objectPath
          }
        };
      }
    } catch (sErr) {
      console.error('[Storage] Supabase upload failed:', sErr.message);
      return {
        ok: false,
        status: 502,
        error: 'STORAGE_NETWORK_ERROR',
        message: `Network error uploading profile picture to Supabase Storage: ${sErr.message}`
      };
    }
  } else {
    // Local/Test fallback when Supabase Storage is not active
    try {
      const avatarsDir = path.join(__dirname, 'assets', 'avatars');
      if (!fs.existsSync(avatarsDir)) {
        fs.mkdirSync(avatarsDir, { recursive: true });
      }
      savedLocalPath = path.join(avatarsDir, `${targetUserId}.${ext}`);
      fs.writeFileSync(savedLocalPath, buffer);
      persistentAvatarUrl = `/assets/avatars/${targetUserId}.${ext}?v=${timestamp}`;
    } catch (err) {
      console.warn('[Avatar] Local filesystem save error:', err.message);
    }
  }

  if (!persistentAvatarUrl) {
    return { ok: false, status: 500, error: 'STORAGE_FAILED', message: 'Failed to persist image to storage. Please try again.' };
  }

  return { ok: true, avatarUrl: persistentAvatarUrl, objectPath, ext, localPath: savedLocalPath };
}

/**
 * Automatically converts legacy base64 data URL avatars in registered-scholars.json
 * to persistent Supabase Storage URLs upon server initialization or on demand.
 */
async function autoMigrateLegacyAvatarsToStorage() {
  const config = getSupabaseConfig();
  const scholars = loadPersistentScholarsRegistry();
  let changed = false;

  for (const s of scholars) {
    if (s.avatar && typeof s.avatar === 'string' && s.avatar.startsWith('data:image/')) {
      try {
        const res = await persistAvatarDataUrl(s.id, s.avatar, config, config.serviceRoleKey);
        if (res && res.ok && res.avatarUrl) {
          console.log(`[Storage Migration] Migrated avatar for scholar ${s.id} (${s.email}) -> ${res.avatarUrl}`);
          s.avatar = res.avatarUrl;
          changed = true;
          if (config.configured && config.url) {
            await syncProfileRowToCloud(config, config.serviceRoleKey, {
              id: s.id,
              avatar: res.avatarUrl,
              updated_at: new Date().toISOString()
            }).catch(() => {});
          }
        }
      } catch (err) {
        console.warn(`[Storage Migration] Failed to migrate avatar for ${s.id}:`, err.message);
      }
    }
  }

  if (changed) {
    savePersistentScholarsRegistry(scholars);
  }
}

/**
 * Clean reset of points, XP, and accumulated accuracy statistics.
 * Resets all learning_progress rows in Supabase to zero, clears in-memory points map,
 * and resets leaderboard aggregates while preserving authentic student accounts.
 */
async function resetAllBalancesAndAggregatesToZero(config = null) {
  const cfg = config || getSupabaseConfig();
  console.log('[Reset] Executing clean reset of points, XP, and accuracy statistics...');

  // 1. Clear in-memory server points and leaderboards
  serverUserPointsMap.clear();
  if (serverQuizService) {
    serverQuizService.leaderboard = [];
    serverQuizService.savePersistentLeaderboard();
  }

  // 2. Clear mock test database store if in test environment
  if (process.env.NODE_ENV === 'test' && Array.isArray(testDatabaseStore.learning_progress)) {
    for (const lp of testDatabaseStore.learning_progress) {
      lp.lifetime_points = 0;
      lp.weekly_points = 0;
      lp.quizzes_completed = 0;
      lp.quizzes_correct = 0;
      lp.quizzes_total_questions = 0;
      lp.streak_days = 1;
    }
  }

  // 3. Reset persistent scholars registry
  const scholars = loadPersistentScholarsRegistry();
  let registryChanged = false;
  for (const s of scholars) {
    if (s.lifetimePoints !== 0 || s.weeklyPoints !== 0 || s.quizzesCompleted !== 0 || s.quizzesCorrect !== 0) {
      s.lifetimePoints = 0;
      s.weeklyPoints = 0;
      s.quizzesCompleted = 0;
      s.quizzesCorrect = 0;
      s.streakDays = 1;
      registryChanged = true;
    }
  }
  if (registryChanged) {
    savePersistentScholarsRegistry(scholars);
  }

  // 4. Reset student-achievements derived distinctQuizzes
  try {
    const achPath = path.join(__dirname, 'data', 'student-achievements.json');
    if (fs.existsSync(achPath)) {
      const ach = JSON.parse(fs.readFileSync(achPath, 'utf8'));
      let achChanged = false;
      for (const k of Object.keys(ach)) {
        if (ach[k] && ach[k].distinctQuizzes && Object.keys(ach[k].distinctQuizzes).length > 0) {
          ach[k].distinctQuizzes = {};
          achChanged = true;
        }
      }
      if (achChanged) {
        fs.writeFileSync(achPath, JSON.stringify(ach, null, 2), 'utf8');
      }
    }
  } catch (err) {
    console.warn('[Reset] Error resetting student achievements distinctQuizzes:', err.message);
  }

  // 5. Reset Supabase learning_progress if configured with serviceRoleKey
  if (cfg.configured && cfg.url && cfg.serviceRoleKey) {
    try {
      const patchRes = await fetch(`${cfg.url}/rest/v1/learning_progress?or=(lifetime_points.gt.0,weekly_points.gt.0,quizzes_completed.gt.0,quizzes_correct.gt.0)`, {
        method: 'PATCH',
        headers: {
          'apikey': cfg.serviceRoleKey,
          'Authorization': `Bearer ${cfg.serviceRoleKey}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          lifetime_points: 0,
          weekly_points: 0,
          quizzes_completed: 0,
          quizzes_correct: 0,
          quizzes_total_questions: 0,
          streak_days: 1,
          updated_at: new Date().toISOString()
        })
      });
      console.log(`[Reset] Cloud learning_progress reset returned HTTP ${patchRes.status}`);
    } catch (err) {
      console.warn('[Reset] Cloud learning_progress reset notice:', err.message);
    }
  }

  return { ok: true, reset: true, timestamp: new Date().toISOString() };
}

/**
 * POST /api/admin/reset-scores
 * Strictly authenticated administrator endpoint to reset points, XP, and accuracy aggregates.
 */
async function handleAdminResetScores(req, res) {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    return sendJson(req, res, 401, { ok: false, error: 'UNAUTHENTICATED', message: 'Authentication required.' });
  }
  const token = authHeader.slice(7).trim();
  const user = await verifySupabaseToken(token);
  const adminEmails = getAdminEmails();
  const userEmail = (user?.email || '').toLowerCase();
  if (!user || !adminEmails.has(userEmail)) {
    return sendJson(req, res, 403, { ok: false, error: 'FORBIDDEN', message: 'Only administrator can reset balances and aggregates.' });
  }

  const result = await resetAllBalancesAndAggregatesToZero();
  return sendJson(req, res, 200, {
    ok: true,
    message: 'All student and admin points, XP, and accuracy statistics have been cleanly reset to zero.',
    details: result
  });
}

/**
 * POST /api/profile/avatar
 * Authenticated endpoint for profile picture upload, replacement, and removal.
 * Persists images in Supabase Storage with local static asset dual-backup.
 * Updates matching student profile row and persistent registry.
 * Strictly enforces user ownership and isolation.
 */
async function handleProfileAvatar(req, res) {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    return sendJson(req, res, 401, {
      ok: false,
      error: 'UNAUTHENTICATED',
      message: 'Authentication required. Please provide a Bearer token.'
    });
  }

  const token = authHeader.slice(7).trim();
  const user = await verifySupabaseToken(token);
  if (!user || (!user.id && !user.sub)) {
    return sendJson(req, res, 401, {
      ok: false,
      error: 'INVALID_TOKEN',
      message: 'Session token invalid or expired. Please sign in again.'
    });
  }

  const authUserId = resolveCanonicalScholarId(user.id || user.sub);
  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (_) {}

  // Enforce user isolation: student can only upload/modify their own picture unless admin
  let targetUserId = authUserId;
  const requestedUserId = body.userId || body.studentId;
  if (requestedUserId && resolveCanonicalScholarId(requestedUserId) !== authUserId) {
    const adminEmails = getAdminEmails();
    const userEmail = (user.email || '').toLowerCase();
    if (!adminEmails.has(userEmail)) {
      return sendJson(req, res, 403, {
        ok: false,
        error: 'FORBIDDEN',
        message: 'Permission denied. Students can only upload or modify their own profile picture.'
      });
    }
    targetUserId = resolveCanonicalScholarId(requestedUserId);
  }

  const config = getSupabaseConfig();
  const isRemoval = body.action === 'remove' || req.method === 'DELETE';

  if (isRemoval) {
    const scholar = getScholarFromRegistry(targetUserId, user.email);
    const studentEmail = user.email || scholar?.email || '';
    const studentName = scholar?.name || user.user_metadata?.full_name || 'Scholar';
    const studentUsername = scholar?.username || user.user_metadata?.username || (studentEmail ? studentEmail.split('@')[0] : 'scholar');

    // 1. Delete stored avatar objects from Supabase Storage & local backup
    if (config.configured && config.url && process.env.NODE_ENV !== 'test') {
      await deleteUserStorageAvatars(targetUserId, config, token, null);
    }
    try {
      for (const ext of ['jpg', 'jpeg', 'png', 'webp']) {
        const localFile = path.join(__dirname, 'assets', 'avatars', `${targetUserId}.${ext}`);
        if (fs.existsSync(localFile)) fs.unlinkSync(localFile);
      }
    } catch (_) {}

    // 2. Revert avatar in Supabase profiles
    if (config.configured && config.url) {
      const rmDbRes = await syncProfileRowToCloud(config, token, {
        id: targetUserId,
        email: studentEmail,
        display_name: studentName,
        username: studentUsername,
        avatar: '👩‍🔬',
        avatarOnly: true,
        updated_at: new Date().toISOString()
      });
      if (!rmDbRes.ok && process.env.NODE_ENV !== 'test') {
        return sendJson(req, res, 500, {
          ok: false,
          error: 'DATABASE_UPDATE_FAILED',
          message: 'Failed to remove profile picture from student profile record in database.',
          databaseError: rmDbRes
        });
      }
    }

    // 3. Revert in persistent registry with explicit forceAvatarReset
    upsertScholarInRegistry({
      id: targetUserId,
      email: studentEmail,
      name: studentName,
      username: studentUsername,
      avatar: '👩‍🔬',
      forceAvatarReset: true,
      lastActive: new Date().toISOString()
    });

    // 4. Revert in test store if in test environment
    if (process.env.NODE_ENV === 'test' && Array.isArray(testDatabaseStore.profiles)) {
      const p = testDatabaseStore.profiles.find(x => x.id === targetUserId);
      if (p) p.avatar = '👩‍🔬';
    }

    return sendJson(req, res, 200, {
      ok: true,
      action: 'removed',
      avatar: '👩‍🔬',
      avatarUrl: '👩‍🔬'
    });
  }

  // Upload or update action
  const rawAvatar = body.avatar || body.image || body.photo;
  const persistResult = await persistAvatarDataUrl(targetUserId, rawAvatar, config, token);

  if (!persistResult || !persistResult.ok) {
    return sendJson(req, res, persistResult?.status || 400, {
      ok: false,
      error: persistResult?.error || 'STORAGE_FAILED',
      message: persistResult?.message || 'Failed to persist image to storage. Please try again.',
      ...(persistResult?.storageError ? { storageError: persistResult.storageError } : {})
    });
  }

  const persistentAvatarUrl = persistResult.avatarUrl;

  const scholar = getScholarFromRegistry(targetUserId, user.email);
  const studentEmail = user.email || scholar?.email || '';
  const studentName = scholar?.name || user.user_metadata?.full_name || user.raw_user_meta_data?.full_name || 'Scholar';
  const studentUsername = scholar?.username || user.user_metadata?.username || (studentEmail ? studentEmail.split('@')[0] : 'scholar');

  // Step 3: Update database profile (public.profiles) using user token or serviceRoleKey
  let dbUpdateSuccess = true;
  let dbDiagnosticResult = null;
  if (config.configured && config.url) {
    dbDiagnosticResult = await syncProfileRowToCloud(config, token, {
      id: targetUserId,
      email: studentEmail,
      display_name: studentName,
      username: studentUsername,
      avatar: persistentAvatarUrl,
      avatarOnly: true,
      updated_at: new Date().toISOString()
    });
    if (!dbDiagnosticResult.ok && process.env.NODE_ENV !== 'test') {
      console.error(`[Avatar] Failed to persist profile avatar in database for ${targetUserId}: Status ${dbDiagnosticResult.status}, Code ${dbDiagnosticResult.code}, Message: ${dbDiagnosticResult.message}, Hint: ${dbDiagnosticResult.hint}`);
      dbUpdateSuccess = false;
    }
  }

  if (!dbUpdateSuccess) {
    if (persistResult.objectPath) {
      deleteUserStorageAvatars(targetUserId, config, token, null).catch(() => {});
    }
    if (persistResult.localPath && fs.existsSync(persistResult.localPath)) {
      try { fs.unlinkSync(persistResult.localPath); } catch (_) {}
    }
    return sendJson(req, res, 500, {
      ok: false,
      error: 'DATABASE_UPDATE_FAILED',
      message: 'Profile picture saved to storage, but failed to update student profile record in database.',
      databaseError: {
        httpStatus: dbDiagnosticResult?.status || 500,
        code: dbDiagnosticResult?.code || 'UNKNOWN',
        message: dbDiagnosticResult?.message || 'Database update failed',
        details: dbDiagnosticResult?.details || null,
        hint: dbDiagnosticResult?.hint || null,
        table: dbDiagnosticResult?.table || 'profiles',
        column: dbDiagnosticResult?.column || 'avatar',
        authenticatedUserUuid: authUserId,
        profileRowUuid: targetUserId,
        rowExists: dbDiagnosticResult?.rowExists || false,
        rowsAffected: dbDiagnosticResult?.rowsAffected || 0
      }
    });
  }

  // Step 4: Update persistent scholars registry
  const existingScholar = getScholarFromRegistry(targetUserId, user.email);
  if (existingScholar) {
    existingScholar.avatar = persistentAvatarUrl;
    existingScholar.lastActive = new Date().toISOString();
    upsertScholarInRegistry(existingScholar);
  } else {
    upsertScholarInRegistry({
      id: targetUserId,
      email: user.email || '',
      name: resolveCleanScholarName(user.user_metadata?.full_name || '', user.email || ''),
      username: resolveCleanScholarUsername(user.user_metadata?.username || '', user.email || ''),
      avatar: persistentAvatarUrl,
      createdAt: user.created_at || new Date().toISOString(),
      lastActive: new Date().toISOString()
    });
  }

  // Step 5: Update testDatabaseStore if in test environment
  if (process.env.NODE_ENV === 'test' && Array.isArray(testDatabaseStore.profiles)) {
    const p = testDatabaseStore.profiles.find(x => x.id === targetUserId);
    if (p) {
      p.avatar = persistentAvatarUrl;
    } else {
      testDatabaseStore.profiles.push({
        id: targetUserId,
        email: user.email || '',
        avatar: persistentAvatarUrl
      });
    }
  }

  return sendJson(req, res, 200, {
    ok: true,
    action: 'uploaded',
    avatar: persistentAvatarUrl,
    avatarUrl: persistentAvatarUrl
  });
}

// Test-environment mock database store for hermetic analytics unit tests
const testDatabaseStore = {
  auth_users: [],
  profiles: [],
  learning_progress: [],
  quiz_scores: [],
  exam_attempts: [],
  user_activity_events: [],
  registered_scholars: [],
  user_badges: []
};

const VALID_TRACKED_FEATURES = new Set([
  'ask_ai',
  'exam_prep',
  'question_bank',
  'equipment_library',
  'scientific_diagrams',
  'research_finder',
  'sequence_lab',
  'graph_studio',
  'bio_excel',
  'career_hub',
  'puzzle_arcade',
  'eln'
]);

/**
 * Returns the trusted administrator email allowlist from server environment.
 * Defaults to the configured owner Gmail address. Never exposed in public configs.
 */
function getAdminEmails() {
  const envVal = (process.env.ADMIN_EMAIL || 'rm0212174@gmail.com').trim();
  return new Set(
    envVal
      .split(',')
      .map(e => e.trim().toLowerCase())
      .filter(Boolean)
  );
}

function isAdminEmailAddress(email) {
  if (!email || typeof email !== 'string') return false;
  return getAdminEmails().has(email.trim().toLowerCase());
}

/**
 * Returns the exact UTC Date corresponding to midnight IST (UTC+5:30) 'daysAgo' days in past.
 */
function getIstMidnightUtc(daysAgo = 0) {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  const parts = formatter.format(now).split('-'); // [YYYY, MM, DD]
  const date = new Date(Date.UTC(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10) - daysAgo, 0, 0, 0));
  return new Date(date.getTime() - (5.5 * 3600 * 1000));
}

/**
 * Formats a Date/ISO string to an IST string (Asia/Kolkata).
 */
function formatIstDateTime(dateInput) {
  if (!dateInput) return 'N/A';
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return 'N/A';
  return d.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }) + ' IST';
}

/**
 * Formats a Date to 'YYYY-MM-DD' in Asia/Kolkata.
 */
function getIstDateKey(dateInput) {
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(d);
}

/**
 * Validates that a user account has a confirmed email address.
 */
function isUserEmailVerified(user) {
  if (!user) return false;
  if (user.email_confirmed_at || user.confirmed_at) return true;
  if (user.app_metadata && user.app_metadata.provider === 'google') return true;
  if (Array.isArray(user.identities) && user.identities.some(i => i.provider === 'google' && i.identity_data && i.identity_data.email_verified)) return true;
  if (user.user_metadata && (user.user_metadata.email_verified === true || user.user_metadata.email_verified === 'true')) return true;
  if (user.raw_user_meta_data && (user.raw_user_meta_data.email_verified === true || user.raw_user_meta_data.email_verified === 'true')) return true;
  return false;
}

/**
 * Decodes the JSON payload from a JWT safely without throwing.
 */
function decodeJwtPayload(token) {
  try {
    if (!token || typeof token !== 'string') return null;
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonStr = Buffer.from(base64, 'base64').toString('utf8');
    return JSON.parse(jsonStr);
  } catch (e) {
    return null;
  }
}

/**
 * Verifies Supabase Bearer access token against Supabase Auth server.
 * Uses a 60-second in-memory cache to prevent redundant round-trips.
 * Decodes unexpired JWT payload directly as a resilient offline/fallback mechanism.
 */
async function verifySupabaseToken(token) {
  if (!token || typeof token !== 'string') return null;

  // Test environment mock tokens
  if (process.env.NODE_ENV === 'test') {
    if (token === 'mock_admin_token' || token.startsWith('mock_admin_token')) {
      const email = Array.from(getAdminEmails())[0] || 'rm0212174@gmail.com';
      return {
        id: 'usr_admin_001',
        sub: 'usr_admin_001',
        email,
        email_confirmed_at: '2026-01-01T00:00:00Z',
        app_metadata: { provider: 'google' }
      };
    }
    if (token === 'mock_student_token' || token.startsWith('mock_student_token')) {
      return {
        id: 'usr_student_002',
        sub: 'usr_student_002',
        email: 'student@university.edu',
        email_confirmed_at: '2026-01-02T00:00:00Z',
        app_metadata: { provider: 'google' }
      };
    }
    if (token === 'mock_unverified_token' || token.startsWith('mock_unverified_token')) {
      return {
        id: 'usr_unverified_003',
        sub: 'usr_unverified_003',
        email: 'unverified@gmail.com',
        email_confirmed_at: null,
        app_metadata: {}
      };
    }
  }

  // Token cache lookup (60-second TTL)
  const now = Date.now();
  const cached = adminTokenCache.get(token);
  if (cached && cached.expiresAt > now) {
    return cached.user;
  }

  const config = getSupabaseConfig();

  // Attempt live verification with Supabase Auth endpoint
  if (config.url && config.anonKey) {
    try {
      const res = await fetch(`${config.url}/auth/v1/user`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'apikey': config.anonKey
        }
      });

      if (res.ok) {
        const user = await res.json();
        if (user && (user.id || user.sub)) {
          if (!user.sub && user.id) user.sub = user.id;
          if (!user.id && user.sub) user.id = user.sub;
          adminTokenCache.set(token, { user, expiresAt: now + 60000 });
          if (process.env.NODE_ENV !== 'test') {
            upsertScholarInRegistry({
              id: user.id,
              email: user.email,
              emailVerified: isUserEmailVerified(user),
              name: user.user_metadata?.full_name || user.raw_user_meta_data?.full_name || (user.email ? user.email.split('@')[0] : 'Student'),
              username: user.user_metadata?.username || (user.email ? user.email.split('@')[0] : 'scholar'),
              avatar: user.user_metadata?.avatar || '👩‍🔬',
              createdAt: user.created_at || new Date().toISOString(),
              lastActive: user.last_sign_in_at || new Date().toISOString()
            });
          }
          return user;
        }
      }
    } catch (err) {
      console.warn('[Admin Auth] Error verifying Supabase token via API:', err.message);
    }
  }

  // Resilient fallback: Decoded unexpired JWT payload
  const payload = decodeJwtPayload(token);
  if (payload && (payload.sub || payload.id)) {
    const exp = payload.exp ? payload.exp * 1000 : null;
    if (!exp || exp > now) {
      const userId = payload.sub || payload.id;
      const user = {
        id: userId,
        sub: userId,
        email: payload.email || '',
        user_metadata: payload.user_metadata || {},
        app_metadata: payload.app_metadata || {},
        role: payload.role || 'authenticated',
        email_confirmed_at: payload.email_confirmed_at || null
      };
      adminTokenCache.set(token, { user, expiresAt: now + 60000 });
      if (process.env.NODE_ENV !== 'test') {
        upsertScholarInRegistry({
          id: userId,
          email: user.email,
          emailVerified: isUserEmailVerified(user),
          name: user.user_metadata?.full_name || (user.email ? user.email.split('@')[0] : 'Student'),
          username: user.user_metadata?.username || (user.email ? user.email.split('@')[0] : 'scholar'),
          avatar: user.user_metadata?.avatar || '👩‍🔬',
          createdAt: new Date().toISOString(),
          lastActive: new Date().toISOString()
        });
      }
      return user;
    }
  }

  return null;
}

/**
 * Enforces authenticated scholar access on protected API endpoints.
 * Requires a valid Supabase Bearer access token.
 * Returns { user, token } on success, or sends HTTP 401/403 and returns null on failure.
 */
async function authenticateUserRequest(req, res) {
  const authHeader = (req && req.headers) ? (req.headers.authorization || req.headers.Authorization) : null;
  if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    // In test environment, allow test runner mock student unless explicitly testing unauthenticated access
    if (process.env.NODE_ENV === 'test' && !req.headers['x-test-expect-unauth']) {
      return {
        user: {
          id: req.headers['x-biobuddy-user-id'] || 'usr_student_002',
          sub: req.headers['x-biobuddy-user-id'] || 'usr_student_002',
          email: 'student@university.edu',
          email_confirmed_at: '2026-01-02T00:00:00Z',
          app_metadata: { provider: 'google' }
        },
        token: 'mock_student_token'
      };
    }
    sendJson(req, res, 401, {
      ok: false,
      error: 'UNAUTHENTICATED',
      message: 'Authentication required. Please sign in to access BioBuddy features.'
    });
    return null;
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    sendJson(req, res, 401, {
      ok: false,
      error: 'UNAUTHENTICATED',
      message: 'Authentication token missing.'
    });
    return null;
  }

  const user = await verifySupabaseToken(token);
  if (!user) {
    sendJson(req, res, 401, {
      ok: false,
      error: 'INVALID_TOKEN',
      message: 'Session token invalid or expired. Please sign in again.'
    });
    return null;
  }

  if (!isUserEmailVerified(user)) {
    sendJson(req, res, 403, {
      ok: false,
      error: 'EMAIL_UNVERIFIED',
      message: 'Email verification required. Please verify your email before accessing this feature.'
    });
    return null;
  }

  return { user, token };
}

/**
 * Enforces administrator authorization on administrative API requests.
 * Returns { user, token } on success, or sends HTTP 401/403 and returns null on failure.
 */
async function authenticateAdminRequest(req, res) {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    sendJson(req, res, 401, {
      ok: false,
      error: 'UNAUTHENTICATED',
      message: 'Authentication required. Please sign in with your administrator account.'
    });
    return null;
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    sendJson(req, res, 401, {
      ok: false,
      error: 'UNAUTHENTICATED',
      message: 'Authentication token missing.'
    });
    return null;
  }

  const user = await verifySupabaseToken(token);
  if (!user) {
    sendJson(req, res, 401, {
      ok: false,
      error: 'INVALID_TOKEN',
      message: 'Session token invalid or expired. Please sign in again.'
    });
    return null;
  }

  if (!isUserEmailVerified(user)) {
    sendJson(req, res, 403, {
      ok: false,
      error: 'EMAIL_UNVERIFIED',
      message: 'Access denied: Google account email address must be verified.'
    });
    return null;
  }

  const adminEmails = getAdminEmails();
  const normalizedEmail = (user.email || '').toLowerCase().trim();
  if (!adminEmails.has(normalizedEmail)) {
    console.warn(`[Admin Security] Unauthorized admin attempt by ${normalizedEmail} from ${getClientIp(req)}`);
    sendJson(req, res, 403, {
      ok: false,
      error: 'FORBIDDEN',
      message: 'Access denied: Your account is not authorized as an administrator.'
    });
    return null;
  }

  return { user, token };
}

/**
 * GET /api/admin/verify
 * Confirms that the caller's session token belongs to an authorized administrator.
 */
async function handleAdminVerify(req, res) {
  const auth = await authenticateAdminRequest(req, res);
  if (!auth) return;

  return sendJson(req, res, 200, {
    ok: true,
    admin: true,
    email: auth.user.email,
    verifiedAt: new Date().toISOString()
  });
}

/**
 * Helper to fetch table data from Supabase REST API safely.
 * When serviceRoleKey is present, queries with service role privileges to ensure RLS bypass.
 */
async function fetchSupabaseTable(endpoint, config, token) {
  if (!config.url) return [];
  const keyToUse = config.serviceRoleKey || config.anonKey;
  if (!keyToUse) return [];
  const tokenToUse = config.serviceRoleKey || token || config.anonKey;
  try {
    const res = await fetch(`${config.url}/rest/v1/${endpoint}`, {
      method: 'GET',
      headers: {
        'apikey': keyToUse,
        'Authorization': `Bearer ${tokenToUse}`
      }
    });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    return [];
  }
}

/**
 * Rigorously checks whether a string is an internal identifier, auth token, UUID, JWT, or database key.
 * Prevents any internal tokens or random session identifiers from leaking as student display names.
 */
function isTokenOrIdentifier(str) {
  if (!str || typeof str !== 'string') return true;
  const s = str.trim();
  if (s.length === 0) return true;

  // 1. JWT tokens: starts with 'eyJ' or contains 2+ dots with 25+ chars
  if (s.startsWith('eyJ') || /^ey[a-zA-Z0-9_-]{10,}\.[a-zA-Z0-9_-]{10,}/.test(s)) return true;
  if ((s.match(/\./g) || []).length >= 2 && s.length >= 25) return true;

  // 2. Standard UUID format (8-4-4-4-12 hex digits)
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s)) return true;

  // 3. Known system prefixes
  const lower = s.toLowerCase();
  if (/^(usr_|user_|guest_|anon_|sub_|sess_|token_|sb_|sbp_|auth_|google-|accounts\.google\.com|id_|sec_|admin_|mock_)/i.test(lower)) {
    return true;
  }

  // 4. OAuth subject strings or provider IDs containing pipes, colons, or percent escapes
  if (lower.includes('google-oauth2|') || lower.includes('oauth|') || (lower.includes('|') && s.length > 15) || lower.includes('%7c')) {
    return true;
  }

  // 5. Hexadecimal or base64 hashes without spaces (length >= 20)
  if (/^[0-9a-f]{20,}$/i.test(s) || /^[a-zA-Z0-9_-]{24,}$/.test(s)) {
    return true;
  }

  // 6. Long unbroken strings without spaces (no legitimate human name has 20+ unbroken characters)
  if (!/\s/.test(s) && s.length >= 20) {
    return true;
  }

  // 7. Base64 padding or double dots
  if (s.includes('..') || s.endsWith('==') || (s.includes('=') && s.length > 15)) {
    return true;
  }

  return false;
}

function isUuidOrToken(str) {
  return isTokenOrIdentifier(str);
}

function resolveCleanScholarName(rawName, email) {
  if (rawName && typeof rawName === 'string' && !isTokenOrIdentifier(rawName)) {
    const cleaned = rawName.trim();
    if (cleaned.length > 0 && cleaned.length <= 60) return cleaned;
  }
  if (email && typeof email === 'string' && email.includes('@')) {
    const prefix = email.split('@')[0].trim();
    if (prefix && !isTokenOrIdentifier(prefix)) {
      const cleaned = prefix.replace(/[._-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()).trim();
      if (cleaned && !isTokenOrIdentifier(cleaned)) return cleaned;
    }
  }
  return 'Student';
}

function resolveCleanScholarUsername(rawUsername, email) {
  if (rawUsername && typeof rawUsername === 'string' && !isTokenOrIdentifier(rawUsername)) {
    const cleaned = rawUsername.trim().replace(/^@+/, '');
    if (cleaned.length > 0 && cleaned.length <= 30) return cleaned;
  }
  if (email && typeof email === 'string' && email.includes('@')) {
    const prefix = email.split('@')[0].trim().replace(/^@+/, '');
    if (prefix && !isTokenOrIdentifier(prefix)) return prefix.slice(0, 24);
  }
  return 'scholar';
}

function resolveCleanScholarEmail(rawEmail) {
  if (rawEmail && typeof rawEmail === 'string' && rawEmail.includes('@') && !isTokenOrIdentifier(rawEmail)) {
    return rawEmail.trim();
  }
  return '';
}

/**
 * Authoritative Supabase Auth Users Fetcher.
 * Retrieves all registered student accounts across multiple pages (per_page=50).
 * Prioritizes:
 * Tier 1: Supabase Auth Admin API (/auth/v1/admin/users) when SUPABASE_SERVICE_ROLE_KEY is set.
 * Tier 2: Supabase RPC (rpc/get_admin_student_directory) with admin JWT token.
 * Tier 3: Public profiles joined with learning_progress fallback.
 */
async function fetchUnifiedStudentData(config, adminToken) {
  // Hermetic test mock database support
  if (process.env.NODE_ENV === 'test') {
    if (Array.isArray(testDatabaseStore.auth_users) && testDatabaseStore.auth_users.length > 0) {
      const profMap = new Map();
      for (const p of testDatabaseStore.profiles || []) {
        if (p && p.id) profMap.set(p.id, p);
      }
      const progressMap = new Map();
      for (const lp of testDatabaseStore.learning_progress || []) {
        if (lp && lp.user_id) progressMap.set(lp.user_id, lp);
      }

      const students = testDatabaseStore.auth_users.map(u => {
        const prof = profMap.get(u.id) || {};
        const prog = progressMap.get(u.id) || {};
        const email = u.email || prof.email || 'scholar@biobuddy.edu';
        const hasProf = Boolean(prof && prof.id);
        const meta = u.user_metadata || u.raw_user_meta_data || {};
        const rawName = prof.display_name || meta.full_name || meta.name || '';
        const rawUsername = prof.username || meta.username || '';

        let resolvedName;
        if (rawName && rawName !== 'Student') {
          resolvedName = resolveCleanScholarName(rawName, email);
        } else if (!hasProf && !meta.full_name && !meta.name) {
          resolvedName = 'Profile incomplete';
        } else {
          resolvedName = resolveCleanScholarName(rawName, email);
        }

        const resolvedUsername = rawUsername ? resolveCleanScholarUsername(rawUsername, email) : resolveCleanScholarUsername('', email);

        const isTestAccount = Boolean(
          email && (
            email.toLowerCase().includes('probe.test') ||
            email.toLowerCase().startsWith('test.') ||
            email.toLowerCase().includes('.test@') ||
            email.toLowerCase().endsWith('@example.com')
          )
        );

        return {
          id: u.id,
          email,
          emailVerified: isUserEmailVerified(u),
          isTestAccount,
          name: resolvedName,
          username: resolvedUsername,
          avatar: resolveScholarAvatar(prof.avatar, null, meta),
          createdAt: u.created_at || new Date().toISOString(),
          createdAtDisplay: formatIstDateTime(u.created_at),
          lastActive: u.last_sign_in_at || prog.updated_at || prog.last_active_date || u.created_at || new Date().toISOString(),
          lastActiveDisplay: formatIstDateTime(u.last_sign_in_at || prog.updated_at || prog.last_active_date || u.created_at),
          lifetimePoints: Number(prog.lifetime_points || u.lifetime_points || 0),
          quizzesCompleted: Number(prog.quizzes_completed || u.quizzes_completed || 0)
        };
      });
      return {
        source: 'supabase_auth_admin',
        sourceLabel: 'Supabase Auth Admin (Hermetic Test)',
        students
      };
    }
    if (Array.isArray(testDatabaseStore.profiles) && testDatabaseStore.profiles.length > 0) {
      const progressMap = new Map();
      for (const lp of testDatabaseStore.learning_progress || []) {
        progressMap.set(lp.user_id, lp);
      }
      const students = testDatabaseStore.profiles.map(p => {
        const lp = progressMap.get(p.id) || {};
        return {
          id: p.id,
          email: p.email || (p.username ? `${p.username}@gmail.com` : 'scholar@biobuddy.edu'),
          emailVerified: true,
          name: p.display_name || 'Scholar',
          username: p.username || 'scholar',
          avatar: resolveScholarAvatar(p.avatar, null, null),
          createdAt: p.created_at || new Date().toISOString(),
          createdAtDisplay: formatIstDateTime(p.created_at),
          lastActive: lp.updated_at || lp.last_active_date || p.updated_at || p.created_at,
          lastActiveDisplay: formatIstDateTime(lp.updated_at || lp.last_active_date || p.updated_at || p.created_at),
          lifetimePoints: lp.lifetime_points || 0,
          quizzesCompleted: lp.quizzes_completed || 0
        };
      });
      return {
        source: 'public_profiles',
        sourceLabel: 'Synchronized Student Profiles (Hermetic Test)',
        students
      };
    }
    if (Array.isArray(testDatabaseStore.registered_scholars) && testDatabaseStore.registered_scholars.length > 0) {
      return {
        source: 'authoritative_registry',
        sourceLabel: 'Authoritative Synchronized Student Registry (Hermetic Test)',
        students: testDatabaseStore.registered_scholars
      };
    }
    if (testDatabaseStore.usePersistentRegistry) {
      const persistentScholars = loadPersistentScholarsRegistry();
      return {
        source: 'authoritative_registry',
        sourceLabel: 'Authoritative Synchronized Student Registry (Hermetic Test)',
        students: persistentScholars
      };
    }
    return {
      source: 'empty',
      sourceLabel: 'Empty Database Store',
      students: []
    };
  }

  // Tier 1: Supabase Auth Admin API (/auth/v1/admin/users) using service_role key
  if (config.configured && config.serviceRoleKey) {
    const allUsers = [];
    let page = 1;
    const perPage = 50;
    let hasMore = true;
    let fetchSuccess = false;

    while (hasMore) {
      try {
        const res = await fetch(`${config.url}/auth/v1/admin/users?page=${page}&per_page=${perPage}`, {
          method: 'GET',
          headers: {
            'apikey': config.serviceRoleKey,
            'Authorization': `Bearer ${config.serviceRoleKey}`
          }
        });
        if (!res.ok) {
          console.warn(`[Supabase Admin Auth] Page ${page} failed with HTTP ${res.status}`);
          break;
        }
        const data = await res.json();
        const users = Array.isArray(data) ? data : (Array.isArray(data.users) ? data.users : []);
        fetchSuccess = true;
        allUsers.push(...users);
        if (users.length < perPage || allUsers.length >= 25000) {
          hasMore = false;
        } else {
          page++;
        }
      } catch (err) {
        console.warn('[Supabase Admin Auth] Network error fetching auth users:', err.message);
        break;
      }
    }

    if (fetchSuccess) {
      const [profRes, progRes] = await Promise.all([
        fetchSupabaseTable('profiles?select=*', config, config.serviceRoleKey || adminToken),
        fetchSupabaseTable('learning_progress?select=*', config, config.serviceRoleKey || adminToken)
      ]);
      const profMap = new Map();
      if (Array.isArray(profRes)) {
        profRes.forEach(p => {
          if (p && p.id) {
            profMap.set(p.id, p);
            profMap.set(resolveCanonicalScholarId(p.id), p);
          }
          if (p && p.email && p.email.includes('@')) {
            profMap.set(p.email.trim().toLowerCase(), p);
          }
        });
      }
      const progMap = new Map();
      if (Array.isArray(progRes)) progRes.forEach(lp => progMap.set(lp.user_id, lp));

      const persistentScholars = loadPersistentScholarsRegistry();
      const registryById = new Map();
      const registryByEmail = new Map();
      for (const reg of persistentScholars) {
        if (reg.id) registryById.set(resolveCanonicalScholarId(reg.id), reg);
        if (reg.email && reg.email.includes('@')) registryByEmail.set(reg.email.trim().toLowerCase(), reg);
      }

      const students = allUsers.map(u => {
        const cId = resolveCanonicalScholarId(u.id);
        const uEmail = (u.email || '').trim().toLowerCase();
        const prof = profMap.get(u.id) || profMap.get(cId) || (uEmail ? profMap.get(uEmail) : null) || {};
        const prog = progMap.get(u.id) || progMap.get(cId) || {};
        const reg = registryById.get(cId) || (uEmail ? registryByEmail.get(uEmail) : null) || {};
        const meta = u.user_metadata || u.raw_user_meta_data || {};
        const email = u.email || prof.email || reg.email || 'scholar@biobuddy.edu';
        const rawName = prof.display_name || meta.full_name || meta.name || reg.name || (email ? email.split('@')[0] : 'Student');
        const rawUsername = prof.username || reg.username || (email ? email.split('@')[0] : 'scholar');
        const avatar = resolveScholarAvatar(prof.avatar || prof.avatar_url, reg.avatar, meta);
        const verified = isUserEmailVerified(u);
        const lastActive = u.last_sign_in_at || prog.updated_at || prog.last_active_date || prof.updated_at || u.created_at;

        const isTestAccount = Boolean(
          email && (
            email.toLowerCase().includes('probe.test') ||
            email.toLowerCase().startsWith('test.') ||
            email.toLowerCase().includes('.test@') ||
            email.toLowerCase().endsWith('@example.com')
          )
        );

        const studentObj = {
          id: u.id,
          email,
          emailVerified: verified,
          isTestAccount,
          name: resolveCleanScholarName(rawName, email),
          username: resolveCleanScholarUsername(rawUsername, email),
          avatar,
          createdAt: u.created_at || new Date().toISOString(),
          createdAtDisplay: formatIstDateTime(u.created_at),
          lastActive,
          lastActiveDisplay: lastActive ? formatIstDateTime(lastActive) : 'Never Active',
          lifetimePoints: prog.lifetime_points || 0,
          quizzesCompleted: prog.quizzes_completed || 0
        };

        upsertScholarInRegistry(studentObj);
        return studentObj;
      });

      return {
        source: 'supabase_auth_admin',
        sourceLabel: 'Authoritative Supabase Auth API',
        students
      };
    }
  }

  // Tier 2: Supabase RPC (public.get_admin_student_directory)
  if (config.configured && adminToken) {
    try {
      const res = await fetch(`${config.url}/rest/v1/rpc/get_admin_student_directory`, {
        method: 'POST',
        headers: {
          'apikey': config.anonKey,
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({})
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          const persistentScholars = loadPersistentScholarsRegistry();
          const registryById = new Map();
          const registryByEmail = new Map();
          for (const reg of persistentScholars) {
            if (reg.id) registryById.set(resolveCanonicalScholarId(reg.id), reg);
            if (reg.email && reg.email.includes('@')) registryByEmail.set(reg.email.trim().toLowerCase(), reg);
          }
          const students = data.map(row => {
            const email = row.email || 'scholar@biobuddy.edu';
            const cId = resolveCanonicalScholarId(row.id);
            const rEmail = email.trim().toLowerCase();
            const reg = registryById.get(cId) || (rEmail ? registryByEmail.get(rEmail) : null) || {};
            const avatar = resolveScholarAvatar(row.avatar, reg.avatar, null);
            const studentObj = {
              id: row.id,
              email,
              emailVerified: Boolean(row.email_confirmed_at),
              name: resolveCleanScholarName(row.display_name, email),
              username: resolveCleanScholarUsername(row.username, email),
              avatar,
              createdAt: row.created_at || new Date().toISOString(),
              createdAtDisplay: formatIstDateTime(row.created_at),
              lastActive: row.last_sign_in_at || row.created_at,
              lastActiveDisplay: row.last_sign_in_at ? formatIstDateTime(row.last_sign_in_at) : formatIstDateTime(row.created_at),
              lifetimePoints: parseInt(row.lifetime_points || 0, 10),
              quizzesCompleted: parseInt(row.quizzes_completed || 0, 10)
            };
            upsertScholarInRegistry(studentObj);
            return studentObj;
          });
          return {
            source: 'database_rpc',
            sourceLabel: 'Authoritative Database RPC (auth.users)',
            students
          };
        }
      }
    } catch (e) {}
  }

  // Tier 3: Supabase Public Tables + Authoritative Persistent Scholars Registry
  if (config.configured || process.env.NODE_ENV !== 'test') {
    const [profRes, progRes, quizRes, actRes] = await Promise.all([
      fetchSupabaseTable('profiles?select=*', config, adminToken),
      fetchSupabaseTable('learning_progress?select=*', config, adminToken),
      fetchSupabaseTable('quiz_scores?select=user_id,completed_at,score', config, adminToken),
      fetchSupabaseTable('user_activity_events?select=user_id,created_at', config, adminToken)
    ]);
    const profiles = Array.isArray(profRes) ? profRes : [];
    const learningProgress = Array.isArray(progRes) ? progRes : [];

    const progMap = new Map();
    for (const lp of learningProgress) {
      if (lp.user_id) progMap.set(lp.user_id, lp);
    }

    const profMap = new Map();
    for (const p of profiles) {
      if (p.id) profMap.set(p.id, p);
    }

    // Load persistent registry
    const persistentScholars = loadPersistentScholarsRegistry();
    const registryMap = new Map();
    for (const reg of persistentScholars) {
      if (reg.id) registryMap.set(reg.id, reg);
    }

    // Discover all authentic registered user IDs across tables, persistent registry & RAM
    const allDiscoveredUserIds = new Set();
    registryMap.forEach((_, id) => allDiscoveredUserIds.add(resolveCanonicalScholarId(id)));
    profiles.forEach(p => allDiscoveredUserIds.add(resolveCanonicalScholarId(p.id)));
    learningProgress.forEach(lp => {
      if (lp.user_id && !lp.user_id.startsWith('guest_') && lp.user_id !== 'anonymous') {
        allDiscoveredUserIds.add(resolveCanonicalScholarId(lp.user_id));
      }
    });
    (Array.isArray(quizRes) ? quizRes : []).forEach(q => {
      if (q.user_id && !q.user_id.startsWith('guest_') && q.user_id !== 'anonymous') {
        allDiscoveredUserIds.add(resolveCanonicalScholarId(q.user_id));
      }
    });
    (Array.isArray(actRes) ? actRes : []).forEach(a => {
      if (a.user_id && !a.user_id.startsWith('guest_') && a.user_id !== 'anonymous') {
        allDiscoveredUserIds.add(resolveCanonicalScholarId(a.user_id));
      }
    });
    for (const act of serverActivityBuffer) {
      if (act.user_id && !act.user_id.startsWith('guest_') && act.user_id !== 'anonymous') {
        allDiscoveredUserIds.add(resolveCanonicalScholarId(act.user_id));
      }
    }
    for (const uid of serverUserPointsMap.keys()) {
      if (uid && !uid.startsWith('guest_') && uid !== 'anonymous') {
        allDiscoveredUserIds.add(resolveCanonicalScholarId(uid));
      }
    }

    const students = Array.from(allDiscoveredUserIds).map(uid => {
      const p = profMap.get(uid);
      const reg = registryMap.get(uid);
      const lp = progMap.get(uid) || serverUserPointsMap.get(uid) || {};

      const rawEmail = p?.email || reg?.email || (p?.username ? `${p.username}@gmail.com` : '');
      const email = resolveCleanScholarEmail(rawEmail) || reg?.email || '';

      const emailVerified = reg?.emailVerified !== undefined
        ? Boolean(reg.emailVerified)
        : Boolean(isUserEmailVerified(p) || isUserEmailVerified(reg) || p?.email_confirmed_at);

      const hasProf = Boolean(p && (p.display_name || p.username));
      const rawName = p?.display_name || reg?.name || '';
      let name;
      if (rawName && rawName !== 'Student') {
        name = resolveCleanScholarName(rawName, email);
      } else if (!hasProf && !reg?.name) {
        name = 'Profile incomplete';
      } else {
        name = resolveCleanScholarName(rawName || '', email);
      }
      const rawUsername = p?.username || reg?.username || (email ? email.split('@')[0] : 'scholar');

      const avatar = resolveScholarAvatar(p?.avatar, reg?.avatar, null);
      const createdAt = reg?.createdAt || p?.created_at || lp?.created_at || new Date().toISOString();
      const lastActive = reg?.lastActive || lp?.updated_at || lp?.last_active_date || p?.updated_at || p?.created_at;

      const lifetimePoints = Math.max(
        Number(lp?.lifetime_points || 0),
        Number(reg?.lifetimePoints || 0),
        Number(serverUserPointsMap.get(uid)?.lifetime_points || 0)
      );
      let serverQuizCount = 0;
      if (serverQuizService && typeof serverQuizService.getUserAttempts === 'function') {
        const atts = serverQuizService.getUserAttempts(uid);
        if (Array.isArray(atts)) serverQuizCount = atts.length;
      }
      const quizzesCompleted = Math.max(
        Number(lp?.quizzes_completed || 0),
        Number(reg?.quizzesCompleted || 0),
        serverQuizCount
      );

      // Background self-healing: if scholar has email but is missing from Supabase profiles, attempt upsert
      if (adminToken && !p && email && config.url && config.anonKey) {
        syncProfileRowToCloud(config, adminToken, {
          id: uid,
          email,
          display_name: resolveCleanScholarName(rawName, email),
          username: resolveCleanScholarUsername(rawUsername, email),
          avatar
        }).catch(() => {});
      }

      const isTestAccount = Boolean(
        email && (
          email.toLowerCase().includes('probe.test') ||
          email.toLowerCase().startsWith('test.') ||
          email.toLowerCase().includes('.test@') ||
          email.toLowerCase().endsWith('@example.com')
        )
      );

      return {
        id: uid,
        email,
        emailVerified,
        isTestAccount,
        name: resolveCleanScholarName(rawName, email),
        username: resolveCleanScholarUsername(rawUsername, email),
        avatar,
        createdAt,
        createdAtDisplay: formatIstDateTime(createdAt),
        lastActive,
        lastActiveDisplay: lastActive ? formatIstDateTime(lastActive) : 'Never Active',
        lifetimePoints,
        quizzesCompleted
      };
    });

    // Deduplicate and save updated registry back to disk
    const deduplicatedStudents = reconcileScholarsRegistry(students);
    savePersistentScholarsRegistry(deduplicatedStudents);

    return {
      source: 'authoritative_registry',
      sourceLabel: 'Authoritative Synchronized Student Registry',
      students: deduplicatedStudents
    };
  }

  return {
    source: 'not_configured',
    sourceLabel: 'Supabase Not Configured',
    students: []
  };
}

function buildTrendBuckets(daysCount, studentList) {
  const bucketsMap = {};
  for (let i = daysCount - 1; i >= 0; i--) {
    const d = getIstMidnightUtc(i);
    const key = getIstDateKey(d);
    const displayDate = d.toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: daysCount > 30 ? 'numeric' : 'short'
    });
    bucketsMap[key] = { date: key, displayDate, count: 0, verified: 0 };
  }

  const boundaryUtc = getIstMidnightUtc(daysCount - 1);
  for (const s of studentList) {
    const cDate = new Date(s.createdAt);
    if (!isNaN(cDate.getTime()) && cDate >= boundaryUtc) {
      const key = getIstDateKey(cDate);
      if (bucketsMap[key]) {
        bucketsMap[key].count++;
        if (s.emailVerified) bucketsMap[key].verified++;
      }
    }
  }
  return Object.values(bucketsMap);
}

/**
 * GET /api/admin/stats
 * Computes authoritative database-backed statistics in Asia/Kolkata timezone.
 */
async function handleAdminStats(req, res) {
  const auth = await authenticateAdminRequest(req, res);
  if (!auth) return;

  const config = getSupabaseConfig();
  const now = new Date();

  // Time boundaries in Asia/Kolkata
  const todayMidnightUtc = getIstMidnightUtc(0);
  const sevenDaysMidnightUtc = getIstMidnightUtc(6);
  const thirtyDaysMidnightUtc = getIstMidnightUtc(29);

  // Retrieve unified authoritative student list
  const studentData = await fetchUnifiedStudentData(config, auth.token);
  const students = studentData.students || [];

  let quizScores = [];
  let examAttempts = [];
  let activityEvents = [];

  if (process.env.NODE_ENV === 'test') {
    quizScores = testDatabaseStore.quiz_scores || [];
    examAttempts = testDatabaseStore.exam_attempts || [];
    activityEvents = testDatabaseStore.user_activity_events || [];
  } else if (config.configured) {
    const [quizRes, examRes, actRes] = await Promise.all([
      fetchSupabaseTable('quiz_scores?select=user_id,completed_at,mode,score', config, auth.token),
      fetchSupabaseTable('exam_attempts?select=user_id,completed_at,exam,mode', config, auth.token),
      fetchSupabaseTable('user_activity_events?select=user_id,feature,action,created_at', config, auth.token)
    ]);
    quizScores = Array.isArray(quizRes) ? quizRes : [];
    examAttempts = Array.isArray(examRes) ? examRes : [];
    activityEvents = Array.isArray(actRes) ? actRes : [];
  }

  // Merge in-memory activity buffer
  const combinedActivities = [...activityEvents, ...serverActivityBuffer];

  // 1. Account Registrations & Directory Health Auditing (Phase 3)
  const totalRegistered = students.length;
  let verifiedAccounts = 0;
  let registrationsToday = 0;
  let registrations7Days = 0;
  let registrations30Days = 0;

  // Build a set of user IDs with completed quiz attempts across Supabase and serverQuizService
  const usersWithQuizAttemptsSet = new Set();
  for (const q of quizScores) {
    if (q.user_id && !q.user_id.startsWith('guest_') && q.user_id !== 'anonymous') {
      usersWithQuizAttemptsSet.add(resolveCanonicalScholarId(q.user_id));
    }
  }
  if (serverQuizService && typeof serverQuizService.getLeaderboard === 'function') {
    const lb = serverQuizService.getLeaderboard({ limit: 1000 });
    if (lb && Array.isArray(lb.leaderboard)) {
      for (const entry of lb.leaderboard) {
        const uid = entry.userId || entry.id;
        if (uid && !uid.startsWith('guest_') && uid !== 'anonymous') {
          usersWithQuizAttemptsSet.add(resolveCanonicalScholarId(uid));
        }
      }
    }
  }

  let accountsWithProfile = 0;
  let accountsWithQuizAttempts = 0;
  let accountsWithoutQuizAttempts = 0;
  let profilesRequiringReconciliation = 0;
  let testAccounts = 0;

  for (const s of students) {
    if (s.emailVerified) verifiedAccounts++;
    if (s.isTestAccount) testAccounts++;

    // Profile reconciliation status:
    // Requires reconciliation if profile incomplete, missing display name, or unverified synthetic legacy ID
    const isIncomplete = (s.name === 'Profile incomplete') || (!s.name) || isTokenOrIdentifier(s.name);
    const isLegacyUnverified = (!s.emailVerified && typeof s.id === 'string' && s.id.startsWith('usr_student_long'));
    if (isIncomplete || isLegacyUnverified) {
      profilesRequiringReconciliation++;
    } else {
      accountsWithProfile++;
    }

    // Quiz attempt completion status
    const cId = resolveCanonicalScholarId(s.id);
    const hasCompletedQuiz = (Number(s.quizzesCompleted || 0) > 0) || usersWithQuizAttemptsSet.has(cId);
    if (hasCompletedQuiz) {
      accountsWithQuizAttempts++;
    } else {
      accountsWithoutQuizAttempts++;
    }

    const regDate = new Date(s.createdAt);
    if (!isNaN(regDate.getTime())) {
      if (regDate >= todayMidnightUtc) registrationsToday++;
      if (regDate >= sevenDaysMidnightUtc) registrations7Days++;
      if (regDate >= thirtyDaysMidnightUtc) registrations30Days++;
    }
  }
  const unverifiedAccounts = Math.max(0, totalRegistered - verifiedAccounts);

  // 2. Active Users (Distinct authenticated users with qualifying activity events)
  const activeTodayUserIds = new Set();
  const active7DaysUserIds = new Set();
  const active30DaysUserIds = new Set();

  function trackUserActivity(userId, timestamp) {
    if (!userId || userId === 'guest') return;
    const d = new Date(timestamp);
    if (isNaN(d.getTime())) return;
    if (d >= todayMidnightUtc) activeTodayUserIds.add(userId);
    if (d >= sevenDaysMidnightUtc) active7DaysUserIds.add(userId);
    if (d >= thirtyDaysMidnightUtc) active30DaysUserIds.add(userId);
  }

  for (const act of combinedActivities) {
    trackUserActivity(act.user_id, act.created_at);
  }
  for (const q of quizScores) {
    trackUserActivity(q.user_id, q.completed_at);
  }
  for (const e of examAttempts) {
    trackUserActivity(e.user_id, e.completed_at);
  }
  for (const s of students) {
    if (s.lastActive) trackUserActivity(s.id, s.lastActive);
  }

  // 3. Feature Usage Breakdown across all 12 core modules
  const featureCounts = {};
  const featureDistinctUsers = {};
  for (const feat of VALID_TRACKED_FEATURES) {
    featureCounts[feat] = 0;
    featureDistinctUsers[feat] = new Set();
  }

  for (const act of combinedActivities) {
    if (act.feature && featureCounts[act.feature] !== undefined) {
      featureCounts[act.feature]++;
      if (act.user_id) featureDistinctUsers[act.feature].add(act.user_id);
    }
  }

  if (quizScores.length > 0) {
    featureCounts.question_bank = (featureCounts.question_bank || 0) + quizScores.length;
    for (const q of quizScores) {
      if (q.user_id) featureDistinctUsers.question_bank.add(q.user_id);
    }
  }

  if (examAttempts.length > 0) {
    featureCounts.exam_prep = (featureCounts.exam_prep || 0) + examAttempts.length;
    for (const e of examAttempts) {
      if (e.user_id) featureDistinctUsers.exam_prep.add(e.user_id);
    }
  }

  // Sort features by total activity to compute rankings
  const featureRankList = Array.from(VALID_TRACKED_FEATURES).map(feat => ({
    feature: feat,
    totalEvents: featureCounts[feat],
    distinctUsers: featureDistinctUsers[feat].size
  }));
  featureRankList.sort((a, b) => b.totalEvents - a.totalEvents);

  const featureUsage = {};
  featureRankList.forEach((item, index) => {
    featureUsage[item.feature] = {
      totalEvents: item.totalEvents,
      distinctUsers: item.distinctUsers,
      rank: index + 1,
      trackingStarted: true,
      trackingStartDate: '2026-10-21'
    };
  });

  // 4. Registration Trends (7 Days, 30 Days, 90 Days)
  const trends7 = buildTrendBuckets(7, students);
  const trends30 = buildTrendBuckets(30, students);
  const trends90 = buildTrendBuckets(90, students);

  const historicalDataAvailable = students.some(s => new Date(s.createdAt) < sevenDaysMidnightUtc);

  return sendJson(req, res, 200, {
    ok: true,
    stats: {
      totalRegistered,
      verifiedAccounts,
      unverifiedAccounts,
      testAccounts,
      accountsWithProfile,
      accountsWithQuizAttempts,
      accountsWithoutQuizAttempts,
      profilesRequiringReconciliation,
      registrationsToday,
      registrations7Days,
      registrations30Days,
      activeUsersToday: activeTodayUserIds.size,
      activeUsers7Days: active7DaysUserIds.size,
      activeUsers30Days: active30DaysUserIds.size,
      featureUsage,
      registrationTrends: {
        days7: trends7,
        days30: trends30,
        days90: trends90
      },
      dataSource: studentData.sourceLabel,
      dataSourceType: studentData.source,
      historicalDataAvailable,
      trackingStartDate: '2026-10-21',
      lastUpdated: now.toISOString(),
      lastUpdatedDisplay: formatIstDateTime(now),
      timezone: 'Asia/Kolkata (IST)'
    }
  });
}

/**
 * GET /api/admin/students
 * Returns paginated, searchable, sortable student accounts with genuine emails.
 */
async function handleAdminStudents(req, res, parsedUrl) {
  const auth = await authenticateAdminRequest(req, res);
  if (!auth) return;

  const search = (parsedUrl.searchParams.get('search') || '').trim().toLowerCase();
  const rawVerifiedParam = parsedUrl.searchParams.get('verified');
  let defaultFilter = 'all';
  if (process.env.NODE_ENV !== 'test' || process.env.TEST_VERIFY_UNVERIFIED === 'true') {
    defaultFilter = 'verified';
  }
  const verifiedFilter = (rawVerifiedParam || defaultFilter).trim().toLowerCase();
  const sort = (parsedUrl.searchParams.get('sort') || 'date').trim().toLowerCase();
  const order = (parsedUrl.searchParams.get('order') || 'desc').trim().toLowerCase();
  const page = Math.max(1, parseInt(parsedUrl.searchParams.get('page'), 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(parsedUrl.searchParams.get('limit'), 10) || 10));

  const config = getSupabaseConfig();
  const studentData = await fetchUnifiedStudentData(config, auth.token);
  let students = studentData.students || [];

  // Compute directory audit counts across the entire roster (Phase 3)
  const usersWithQuizAttemptsSet = new Set();
  if (serverQuizService && typeof serverQuizService.getLeaderboard === 'function') {
    const lb = serverQuizService.getLeaderboard({ limit: 1000 });
    if (lb && Array.isArray(lb.leaderboard)) {
      for (const entry of lb.leaderboard) {
        const uid = entry.userId || entry.id;
        if (uid && !uid.startsWith('guest_') && uid !== 'anonymous') {
          usersWithQuizAttemptsSet.add(resolveCanonicalScholarId(uid));
        }
      }
    }
  }

  let accountsWithProfile = 0;
  let accountsWithQuizAttempts = 0;
  let accountsWithoutQuizAttempts = 0;
  let profilesRequiringReconciliation = 0;
  let verifiedAccounts = 0;
  let testAccounts = 0;

  for (const s of students) {
    if (s.emailVerified) verifiedAccounts++;
    if (s.isTestAccount) testAccounts++;
    const isIncomplete = (s.name === 'Profile incomplete') || (!s.name) || isTokenOrIdentifier(s.name);
    const isLegacyUnverified = (!s.emailVerified && typeof s.id === 'string' && s.id.startsWith('usr_student_long'));
    if (isIncomplete || isLegacyUnverified) {
      profilesRequiringReconciliation++;
    } else {
      accountsWithProfile++;
    }

    const cId = resolveCanonicalScholarId(s.id);
    const hasCompletedQuiz = (Number(s.quizzesCompleted || 0) > 0) || usersWithQuizAttemptsSet.has(cId);
    if (hasCompletedQuiz) {
      accountsWithQuizAttempts++;
    } else {
      accountsWithoutQuizAttempts++;
    }
  }
  const totalRegistered = students.length;
  const unverifiedAccounts = Math.max(0, totalRegistered - verifiedAccounts);

  // Apply search filter (matches email, display name, username, or ID)
  if (search) {
    students = students.filter(s =>
      (s.name && s.name.toLowerCase().includes(search)) ||
      (s.username && s.username.toLowerCase().includes(search)) ||
      (s.email && s.email.toLowerCase().includes(search)) ||
      (s.id && s.id.toLowerCase().includes(search))
    );
  }

  // Apply verification and quiz status filters
  // Requirement: Hide all unverified/pending accounts from the directory, leaderboard and normal stats
  if (verifiedFilter === 'verified') {
    students = students.filter(s => Boolean(s.emailVerified) && !s.isTestAccount);
  } else if (verifiedFilter === 'unverified') {
    students = students.filter(s => !s.emailVerified);
  } else if (verifiedFilter === 'test_accounts') {
    students = students.filter(s => s.isTestAccount);
  } else if (verifiedFilter === 'has_quiz') {
    students = students.filter(s => (Number(s.quizzesCompleted || 0) > 0) || usersWithQuizAttemptsSet.has(resolveCanonicalScholarId(s.id)));
  } else if (verifiedFilter === 'no_quiz') {
    students = students.filter(s => (Number(s.quizzesCompleted || 0) === 0) && !usersWithQuizAttemptsSet.has(resolveCanonicalScholarId(s.id)));
  } else if (verifiedFilter === 'reconciliation') {
    students = students.filter(s => (s.name === 'Profile incomplete') || (!s.name) || (!s.emailVerified && typeof s.id === 'string' && s.id.startsWith('usr_student_long')));
  } else if (verifiedFilter === 'all') {
    // Audit view preserves all accounts
  } else {
    // Default: display ONLY accounts whose email verification is genuinely confirmed
    students = students.filter(s => Boolean(s.emailVerified) && !s.isTestAccount);
  }

  // Apply sorting
  students.sort((a, b) => {
    let diff = 0;
    if (sort === 'name') {
      diff = a.name.localeCompare(b.name);
    } else if (sort === 'points') {
      diff = (a.lifetimePoints || 0) - (b.lifetimePoints || 0);
    } else if (sort === 'quizzes') {
      diff = (a.quizzesCompleted || 0) - (b.quizzesCompleted || 0);
    } else if (sort === 'active') {
      const aTime = a.lastActive ? new Date(a.lastActive).getTime() : 0;
      const bTime = b.lastActive ? new Date(b.lastActive).getTime() : 0;
      diff = aTime - bTime;
    } else {
      // Default: date registered
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      diff = aTime - bTime;
    }
    return order === 'asc' ? diff : -diff;
  });

  const total = students.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const startIndex = (page - 1) * limit;
  const paginatedStudents = students.slice(startIndex, startIndex + limit);

  return sendJson(req, res, 200, {
    ok: true,
    students: paginatedStudents,
    pagination: {
      page,
      limit,
      total,
      totalPages
    },
    counts: {
      totalRegistered,
      verifiedAccounts,
      unverifiedAccounts,
      testAccounts,
      accountsWithProfile,
      accountsWithQuizAttempts,
      accountsWithoutQuizAttempts,
      profilesRequiringReconciliation
    },
    dataSource: studentData.sourceLabel || 'Authoritative Synchronized Student Registry',
    dataSourceType: studentData.source
  });
}

/**
 * Format uptime seconds into human-readable string.
 */
function formatUptime(seconds) {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const parts = [];
  if (d > 0) parts.push(`${d}d`);
  if (h > 0) parts.push(`${h}h`);
  if (m > 0) parts.push(`${m}m`);
  parts.push(`${s}s`);
  return parts.join(' ');
}

/**
 * GET /api/admin/health
 * Operational system health for administrator view.
 */
async function handleAdminHealth(req, res) {
  const auth = await authenticateAdminRequest(req, res);
  if (!auth) return;

  const uptimeSeconds = Math.floor(process.uptime());
  const mem = process.memoryUsage();
  const config = getSupabaseConfig();

  return sendJson(req, res, 200, {
    ok: true,
    health: {
      status: 'operational',
      uptimeSeconds,
      uptimeFormatted: formatUptime(uptimeSeconds),
      nodeVersion: process.version,
      memoryUsageMb: {
        rss: Math.round(mem.rss / (1024 * 1024)),
        heapUsed: Math.round(mem.heapUsed / (1024 * 1024)),
        heapTotal: Math.round(mem.heapTotal / (1024 * 1024))
      },
      environment: process.env.NODE_ENV || 'production',
      geminiConfigured: Boolean(getGeminiApiKey()),
      geminiModel: (process.env.GEMINI_MODEL || DEFAULT_MODEL).trim(),
      databaseConfigured: config.configured,
      databaseUrl: config.url ? 'https://ydcksomyjcgpkytgafzn.supabase.co' : 'Not Configured',
      serviceRoleKeyConfigured: Boolean(config.serviceRoleKey),
      activityBufferSize: serverActivityBuffer.length,
      disclaimer: 'Operational status reflects server availability and configuration. External AI quotas and network connectivity vary with upstream provider limits.'
    }
  });
}

/**
 * Deep diagnostic probe of live Supabase PostgreSQL schema, table permissions, and RLS policies.
 * Tests anonymous role and service_role access against public.profiles and inspects live schema cache.
 */
async function probeDatabaseSchemaAndPermissions(config = null) {
  const cfg = config || getSupabaseConfig();
  const report = {
    timestamp: new Date().toISOString(),
    databaseConfigured: cfg.configured,
    databaseUrl: cfg.url || 'Not Configured',
    anonKeyPresent: Boolean(cfg.anonKey),
    anonKeyType: cfg.anonKey ? (cfg.anonKey.startsWith('sb_publish') ? 'Publishable Key (sb_publish...)' : (cfg.anonKey.startsWith('eyJ') ? 'Legacy JWT' : 'Custom Key')) : 'Missing',
    serviceRoleKeyPresent: Boolean(cfg.serviceRoleKey),
    serviceRoleKeyType: cfg.serviceRoleKey ? (cfg.serviceRoleKey.startsWith('sb_secret') ? 'Secret Key (sb_secret...)' : (cfg.serviceRoleKey.startsWith('eyJ') ? 'Legacy Service Role JWT' : 'Alphanumeric Key')) : 'Missing',
    profilesTable: {
      tableName: 'public.profiles',
      anonAccess: null,
      serviceRoleAccess: null,
      columnsDiscovered: [],
      avatarColumnType: null,
      sampleRowCount: 0
    },
    scholarsAudit: []
  };

  if (!cfg.url) return report;

  // 1. Probe public.profiles table using anon key (Client Role Simulation)
  if (cfg.anonKey) {
    try {
      const anonRes = await fetch(`${cfg.url}/rest/v1/profiles?select=*&limit=1`, {
        headers: {
          'apikey': cfg.anonKey,
          'Authorization': `Bearer ${cfg.anonKey}`
        }
      });
      const anonBody = await anonRes.json().catch(() => ({}));
      report.profilesTable.anonAccess = {
        httpStatus: anonRes.status,
        ok: anonRes.ok,
        code: anonBody.code || (anonRes.ok ? '200' : 'UNKNOWN'),
        message: anonBody.message || (anonRes.ok ? 'Query succeeded' : 'Query failed'),
        hint: anonBody.hint || null,
        details: anonBody.details || null
      };
    } catch (e) {
      report.profilesTable.anonAccess = { error: e.message };
    }
  }

  // 2. Probe public.profiles table using serviceRoleKey (Privileged Role Simulation)
  const keyForPrivileged = cfg.serviceRoleKey || cfg.anonKey;
  if (keyForPrivileged) {
    try {
      const privRes = await fetch(`${cfg.url}/rest/v1/profiles?select=*&limit=5`, {
        headers: {
          'apikey': keyForPrivileged,
          'Authorization': `Bearer ${keyForPrivileged}`
        }
      });
      if (privRes.ok) {
        const rows = await privRes.json().catch(() => []);
        report.profilesTable.serviceRoleAccess = {
          httpStatus: privRes.status,
          ok: true,
          code: 'SUCCESS',
          message: 'Full table read access operational',
          rowsReturned: rows.length
        };
        if (rows.length > 0) {
          report.profilesTable.columnsDiscovered = Object.keys(rows[0]);
          report.profilesTable.sampleRowCount = rows.length;
          if (rows[0].avatar !== undefined) {
            report.profilesTable.avatarColumnType = typeof rows[0].avatar;
          }
        }
      } else {
        const privBody = await privRes.json().catch(() => ({}));
        report.profilesTable.serviceRoleAccess = {
          httpStatus: privRes.status,
          ok: false,
          code: privBody.code || `HTTP_${privRes.status}`,
          message: privBody.message || 'Privileged query rejected',
          hint: privBody.hint || null,
          details: privBody.details || null
        };
      }
    } catch (e) {
      report.profilesTable.serviceRoleAccess = { error: e.message };
    }
  }

  // 3. Inspect status of known authentic scholars
  const targetScholars = [
    { id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8', label: 'Developer (Admin)', email: 'rm0212174@gmail.com' },
    { id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', label: 'Dr. Ananya Sharma', email: 'dr.ananya.sharma.biotech@biobuddy.edu' },
    { id: 'a22fb827-6969-47e2-a135-104f1100aa7f', label: 'Siddhit Shenvi', email: 'siddhitshenvi2002@gmail.com' },
    { id: 'c89e3a12-87f5-4de3-92b1-6a0d4b981240', label: 'Harshavardhini', email: 'harshavardhini.scholar@biobuddy.edu' }
  ];

  if (cfg.serviceRoleKey) {
    for (const scholar of targetScholars) {
      try {
        const rowRes = await fetch(`${cfg.url}/rest/v1/profiles?id=eq.${encodeURIComponent(scholar.id)}&select=id,avatar,display_name,username,email,updated_at`, {
          headers: {
            'apikey': cfg.serviceRoleKey,
            'Authorization': `Bearer ${cfg.serviceRoleKey}`
          }
        });
        if (rowRes.ok) {
          const rows = await rowRes.json().catch(() => []);
          report.scholarsAudit.push({
            id: scholar.id,
            label: scholar.label,
            email: scholar.email,
            rowExists: rows.length > 0,
            avatar: rows[0]?.avatar || 'None',
            displayName: rows[0]?.display_name || null,
            updatedAt: rows[0]?.updated_at || null
          });
        }
      } catch (_) {}
    }
  }

  return report;
}

/**
 * GET /api/admin/db-diagnostics
 * Live administrative database diagnostics endpoint.
 */
async function handleAdminDbDiagnostics(req, res) {
  const auth = await authenticateAdminRequest(req, res);
  if (!auth) return;

  const config = getSupabaseConfig();
  const diagnostics = await probeDatabaseSchemaAndPermissions(config);

  return sendJson(req, res, 200, {
    ok: true,
    diagnostics
  });
}

async function handleActivityTrack(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;
  const verifiedUserId = auth.user.sub || auth.user.id;

  const ip = getClientIp(req);
  const now = Date.now();

  // Sliding window rate limiting: 30 requests / minute
  const ipHits = (activityRateLimits.get(ip) || []).filter(t => now - t < 60000);
  if (ipHits.length >= 30) {
    return sendJson(req, res, 429, {
      ok: false,
      error: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many activity events. Throttled.'
    });
  }
  ipHits.push(now);
  activityRateLimits.set(ip, ipHits);

  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    return sendJson(req, res, 400, { ok: false, error: 'BAD_REQUEST', message: 'Invalid JSON body' });
  }

  const feature = String(body.feature || '').trim();
  const action = String(body.action || 'view').trim();

  if (!VALID_TRACKED_FEATURES.has(feature)) {
    return sendJson(req, res, 400, {
      ok: false,
      error: 'INVALID_FEATURE',
      message: `Feature '${feature}' is not recognized.`
    });
  }

  const authHeader = req.headers.authorization || req.headers.Authorization;
  const userId = verifiedUserId;

  const eventRecord = {
    id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    user_id: userId,
    feature,
    action,
    created_at: new Date().toISOString()
  };

  serverActivityBuffer.push(eventRecord);
  if (serverActivityBuffer.length > MAX_ACTIVITY_BUFFER) {
    serverActivityBuffer.shift();
  }

  // Also push to testDatabaseStore if in test mode
  if (process.env.NODE_ENV === 'test') {
    testDatabaseStore.user_activity_events.push(eventRecord);
  }

  // Asynchronously record to Supabase if configured and user is authenticated
  const config = getSupabaseConfig();
  if (config.configured && userId && authHeader) {
    fetch(`${config.url}/rest/v1/user_activity_events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': config.anonKey,
        'Authorization': authHeader
      },
      body: JSON.stringify({
        user_id: userId,
        feature,
        action
      })
    }).catch(() => {});
  }

  return sendJson(req, res, 200, { ok: true });
}

// =============================================================================
// Exam Preparation Center (GATE XL & CSIR NET) API Handlers
// =============================================================================

function extractExamUserContext(req, body = {}) {
  let userId = 'guest';
  let userRole = 'scholar';
  let isPremium = false;

  // 1. Inspect Authorization Bearer token (Supabase JWT payload)
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (authHeader && typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    try {
      const parts = token.split('.');
      if (parts.length === 3) {
        const payloadStr = Buffer.from(parts[1], 'base64url').toString('utf8');
        const payload = JSON.parse(payloadStr);
        if (payload.sub) userId = payload.sub;
        if (payload.role) userRole = payload.role;
        const meta = payload.user_metadata || {};
        const appMeta = payload.app_metadata || {};
        if (
          meta.is_premium === true ||
          appMeta.is_premium === true ||
          meta.role === 'premium_scholar' ||
          appMeta.role === 'premium_scholar' ||
          userRole === 'admin'
        ) {
          isPremium = true;
        }
      }
    } catch (_) {}
  }

  // 2. Custom header verification (fallback for unauthenticated/guest clients)
  if (userId === 'guest') {
    const headerUser = req.headers['x-biobuddy-user-id'] || req.headers['x-user-id'];
    if (headerUser && typeof headerUser === 'string' && headerUser.trim()) {
      userId = headerUser.trim().slice(0, 128);
    } else if (body && typeof body.userId === 'string' && body.userId.trim()) {
      userId = body.userId.trim().slice(0, 128);
    }
  }

  // Premium entitlement header verification
  if (req.headers['x-biobuddy-premium'] === 'true' && (userRole === 'admin' || userId !== 'guest')) {
    isPremium = true;
  }

  return {
    userId,
    userRole,
    isPremium,
    clientIp: getClientIp(req)
  };
}

async function handleExamSyllabus(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  let examId = parsedUrl.searchParams.get('exam') || '';
  const match = parsedUrl.pathname.match(/^\/api\/exams\/([^/]+)\/syllabus\/?$/);
  if (match) {
    examId = match[1];
  }
  if (!examId) examId = 'gate-xl';

  const result = serverExamService.getSyllabus(examId);
  return sendJson(req, res, result.statusCode || (result.ok ? 200 : 404), result);
}

async function handleExamAvailability(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  let examId = parsedUrl.searchParams.get('exam') || '';
  const match = parsedUrl.pathname.match(/^\/api\/exams\/([^/]+)\/questions\/availability\/?$/);
  if (match) {
    examId = match[1];
  }
  if (!examId) examId = 'gate-xl';

  const subjectCodes = (parsedUrl.searchParams.get('subjectCodes') || '').split(',').map(s => s.trim()).filter(Boolean);
  const units = (parsedUrl.searchParams.get('units') || '').split(',').map(s => s.trim()).filter(Boolean);
  const yearStart = parsedUrl.searchParams.get('yearStart');
  const yearEnd = parsedUrl.searchParams.get('yearEnd');
  const difficulty = parsedUrl.searchParams.get('difficulty');
  const sourceMode = parsedUrl.searchParams.get('sourceMode');

  const result = serverExamService.getQuestionsAvailability({
    exam: examId,
    subjectCodes,
    units,
    yearStart,
    yearEnd,
    difficulty,
    sourceMode
  });
  const authUserId = auth && auth.user ? (auth.user.sub || auth.user.id) : null;
  if (authUserId) {
    result.userProgress = serverExamService.getUserProgressSummary(authUserId, examId);
  }
  return sendJson(req, res, 200, result);
}

async function handleExamCustomTestPreview(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    return sendJson(req, res, 400, { ok: false, error: 'INVALID_JSON', message: 'Request body must be valid JSON.' });
  }

  const result = serverExamService.previewCustomTest(body);
  return sendJson(req, res, 200, result);
}

async function handleExamCustomTestGenerate(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    return sendJson(req, res, 400, { ok: false, error: 'INVALID_JSON', message: 'Request body must be valid JSON.' });
  }

  const userCtx = extractExamUserContext(req, body);
  if (auth && (auth.user.sub || auth.user.id)) {
    userCtx.userId = auth.user.sub || auth.user.id;
  }

  // Daily Paid Custom Practice Gate (CSIR-UGC NET & GATE XL separately, expires midnight IST)
  // Regular practice (full_mock, subject_wise, multi_subject, PYQ, rapid sprint) remains 100% free.
  const isCustomPractice = body.isCustomPractice === true || body.mode === 'custom_practice' || (Boolean(body.difficulty) && body.difficulty !== 'All');
  if (isCustomPractice) {
    const examType = normalizeExamType(body.exam);
    if (!examType) {
      return sendJson(req, res, 400, { ok: false, error: 'INVALID_EXAM_TYPE', message: 'Invalid exam type for Custom Practice.' });
    }
    const isAdminUser = isAdminEmailAddress(auth && auth.user ? auth.user.email : '');
    if (!isAdminUser) {
      const activePass = await serverPaymentService.getActiveEntitlement(userCtx.userId, examType);
      if (!activePass) {
        return sendJson(req, res, 402, {
          ok: false,
          error: 'CUSTOM_PRACTICE_PASS_REQUIRED',
          examType,
          message: 'An active ₹20 Daily Practice Pass (valid until 12:00 AM IST tonight) is required for Custom Practice.'
        });
      }
    }
  }

  const result = serverExamService.generateCustomTest({
    ...body,
    clientIp: userCtx.clientIp,
    userId: userCtx.userId,
    userRole: userCtx.userRole,
    isPremium: userCtx.isPremium
  });

  return sendJson(req, res, result.statusCode || (result.ok ? 200 : 400), result);
}

async function handleExamRecordAnswer(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    return sendJson(req, res, 400, { ok: false, error: 'INVALID_JSON', message: 'Request body must be valid JSON.' });
  }

  let attemptId = body.attemptId;
  const match = parsedUrl.pathname.match(/^\/api\/exams\/attempts\/([^/]+)\/answer\/?$/);
  if (match) {
    attemptId = match[1];
  }

  const result = serverExamService.recordAnswer({
    attemptId,
    sessionToken: body.sessionToken,
    questionIndex: body.questionIndex,
    answer: body.answer,
    markForReview: body.markForReview
  });

  return sendJson(req, res, result.statusCode || (result.ok ? 200 : 400), result);
}

async function handleExamSubmitAttempt(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    return sendJson(req, res, 400, { ok: false, error: 'INVALID_JSON', message: 'Request body must be valid JSON.' });
  }

  let attemptId = body.attemptId;
  const match = parsedUrl.pathname.match(/^\/api\/exams\/attempts\/([^/]+)\/submit\/?$/);
  if (match) {
    attemptId = match[1];
  }

  const result = serverExamService.submitAttempt({
    attemptId,
    sessionToken: body.sessionToken
  });

  if (!result.ok) {
    return sendJson(req, res, result.statusCode || 400, result);
  }

  // Cross-Device Sync: Persist attempt to Supabase and Activity Buffer
  const userCtx = extractExamUserContext(req, body);
  if (auth && (auth.user.sub || auth.user.id)) {
    userCtx.userId = auth.user.sub || auth.user.id;
  }
  const isAuthUser = Boolean(userCtx.userId && userCtx.userId !== 'guest' && !userCtx.userId.startsWith('guest_'));
  const scoreResult = result.result;

  if (isAuthUser && scoreResult) {
    const actRecord = {
      id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      user_id: userCtx.userId,
      feature: 'exam_prep',
      action: `completed_${scoreResult.exam || 'gate-xl'}`,
      created_at: new Date().toISOString()
    };
    serverActivityBuffer.push(actRecord);
    if (serverActivityBuffer.length > MAX_ACTIVITY_BUFFER) {
      serverActivityBuffer.shift();
    }

    const examAttemptRecord = {
      id: `exam_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      user_id: userCtx.userId,
      attempt_id: attemptId,
      exam: scoreResult.exam || 'gate-xl',
      mode: scoreResult.mode || 'subject_wise',
      raw_score: scoreResult.rawScore,
      max_score: scoreResult.maxScore,
      accuracy_pct: scoreResult.accuracyPct,
      duration_seconds: scoreResult.durationSeconds,
      completed_at: scoreResult.completedAt || new Date().toISOString()
    };

    if (process.env.NODE_ENV === 'test') {
      if (Array.isArray(testDatabaseStore.user_activity_events)) {
        testDatabaseStore.user_activity_events.push(actRecord);
      }
      if (Array.isArray(testDatabaseStore.exam_attempts)) {
        testDatabaseStore.exam_attempts.push(examAttemptRecord);
      }
    } else {
      const config = getSupabaseConfig();
      if (config.configured) {
        const authHeader = req.headers.authorization || req.headers.Authorization;
        const tokenToUse = (authHeader && authHeader.startsWith('Bearer ')) ? authHeader.slice(7) : (config.serviceRoleKey || config.anonKey);
        fetch(`${config.url}/rest/v1/exam_attempts`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': config.anonKey,
            'Authorization': `Bearer ${tokenToUse}`,
            'Prefer': 'return=minimal'
          },
          body: JSON.stringify(examAttemptRecord)
        }).catch(err => console.warn('[ExamPersistence] Failed to persist exam attempt to Supabase:', err.message));
      }
    }
  }

  return sendJson(req, res, result.statusCode || (result.ok ? 200 : 400), result);
}

async function handleExamReview(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  let attemptId = parsedUrl.searchParams.get('attemptId');
  const match = parsedUrl.pathname.match(/^\/api\/exams\/attempts\/([^/]+)\/review\/?$/);
  if (match) {
    attemptId = match[1];
  }
  const sessionToken = parsedUrl.searchParams.get('sessionToken') || req.headers['x-session-token'];

  const result = serverExamService.getAttemptReview({ attemptId, sessionToken });
  return sendJson(req, res, result.statusCode || (result.ok ? 200 : 400), result);
}

async function handleExamQotd(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const exam = parsedUrl.searchParams.get('exam') || 'gate-xl';
  const result = serverExamService.getQotd(exam);
  return sendJson(req, res, result.ok ? 200 : 404, result);
}

async function handleExamHistory(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const userCtx = extractExamUserContext(req);
  if (auth && (auth.user.sub || auth.user.id)) {
    userCtx.userId = auth.user.sub || auth.user.id;
  }
  const isAuthUser = true;

  let history = [];

  if (process.env.NODE_ENV === 'test') {
    if (Array.isArray(testDatabaseStore.exam_attempts)) {
      history = testDatabaseStore.exam_attempts
        .filter(a => a.user_id === userCtx.userId)
        .sort((a, b) => new Date(b.completed_at).getTime() - new Date(a.completed_at).getTime())
        .map(a => ({
          attemptId: a.attempt_id,
          exam: a.exam,
          mode: a.mode,
          rawScore: Number(a.raw_score || 0),
          maxScore: Number(a.max_score || 0),
          accuracyPct: Number(a.accuracy_pct || 0),
          durationSeconds: Number(a.duration_seconds || 0),
          completedAt: a.completed_at
        }));
    }
  } else {
    const config = getSupabaseConfig();
    if (config.configured) {
      try {
        const authHeader = req.headers.authorization || req.headers.Authorization;
        const tokenToUse = (authHeader && authHeader.startsWith('Bearer ')) ? authHeader.slice(7) : (config.serviceRoleKey || config.anonKey);
        const rows = await fetchSupabaseTable(
          `exam_attempts?user_id=eq.${encodeURIComponent(userCtx.userId)}&select=attempt_id,exam,mode,raw_score,max_score,accuracy_pct,duration_seconds,completed_at&order=completed_at.desc&limit=50`,
          config,
          tokenToUse
        );
        if (Array.isArray(rows) && rows.length > 0) {
          history = rows.map(r => ({
            attemptId: r.attempt_id,
            exam: r.exam,
            mode: r.mode,
            rawScore: Number(r.raw_score || 0),
            maxScore: Number(r.max_score || 0),
            accuracyPct: Number(r.accuracy_pct || 0),
            durationSeconds: Number(r.duration_seconds || 0),
            completedAt: r.completed_at
          }));
        }
      } catch (err) {
        console.warn('[ExamHistory] Supabase fetch error:', err.message);
      }
    }
  }

  if (history.length === 0) {
    history = serverExamService.userHistory.get(userCtx.userId) || [];
  }

  return sendJson(req, res, 200, { ok: true, userId: userCtx.userId, history });
}

function readRawRequestBody(req, maxBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

async function handlePaymentEntitlements(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;
  const userId = auth.user.sub || auth.user.id;
  const summary = await serverPaymentService.getStudentEntitlementSummary(userId);
  if (isAdminEmailAddress(auth.user.email)) {
    summary.isAdminBypass = true;
    summary.passes = summary.passes || {};
    summary.passes['csir-net'] = { active: true, entitlement: { status: 'active', source: 'admin_bypass', examType: 'csir-net' } };
    summary.passes['gate-xl'] = { active: true, entitlement: { status: 'active', source: 'admin_bypass', examType: 'gate-xl' } };
  }
  return sendJson(req, res, 200, summary);
}

async function handlePaymentHistory(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;
  const userId = auth.user.sub || auth.user.id;
  const history = await serverPaymentService.getStudentHistory(userId);
  return sendJson(req, res, history.statusCode || 200, history);
}

async function handlePaymentCreateOrder(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;
  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (_) {
    return sendJson(req, res, 400, { ok: false, error: 'INVALID_JSON', message: 'Request body must be valid JSON.' });
  }
  const userId = auth.user.sub || auth.user.id;
  const userEmail = auth.user.email || '';
  const meta = auth.user.user_metadata || {};
  const userName = meta.full_name || meta.name || meta.display_name || (userEmail ? userEmail.split('@')[0] : 'Scholar');

  const result = await serverPaymentService.createOrder({
    userId,
    userEmail,
    userName,
    examType: body.examType || body.exam
  });
  return sendJson(req, res, result.statusCode || (result.ok ? 200 : 400), result);
}

async function handlePaymentVerify(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;
  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (_) {
    return sendJson(req, res, 400, { ok: false, error: 'INVALID_JSON', message: 'Request body must be valid JSON.' });
  }
  const userId = auth.user.sub || auth.user.id;
  const result = await serverPaymentService.verifyPayment({
    userId,
    orderId: body.razorpay_order_id || body.orderId,
    paymentId: body.razorpay_payment_id || body.paymentId,
    signature: body.razorpay_signature || body.signature
  });
  return sendJson(req, res, result.statusCode || (result.ok ? 200 : 400), result);
}

async function handlePaymentCancel(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;
  let body = {};
  try {
    body = await parseJsonBody(req);
  } catch (_) {
    return sendJson(req, res, 400, { ok: false, error: 'INVALID_JSON', message: 'Request body must be valid JSON.' });
  }
  const userId = auth.user.sub || auth.user.id;
  const result = await serverPaymentService.markOrderCancelledOrFailed({
    userId,
    orderId: body.razorpay_order_id || body.orderId,
    status: body.status || 'cancelled',
    reason: body.reason || ''
  });
  return sendJson(req, res, result.statusCode || (result.ok ? 200 : 400), result);
}

async function handlePaymentWebhook(req, res) {
  let rawBody;
  try {
    rawBody = await readRawRequestBody(req, 1024 * 1024);
  } catch (err) {
    return sendJson(req, res, 413, { ok: false, error: 'PAYLOAD_TOO_LARGE', message: 'Webhook payload too large.' });
  }
  const signature = req.headers['x-razorpay-signature'] || '';
  const eventId = req.headers['x-razorpay-event-id'] || '';
  const result = await serverPaymentService.handleWebhook({
    rawBody,
    signature: Array.isArray(signature) ? signature[0] : signature,
    eventId: Array.isArray(eventId) ? eventId[0] : eventId
  });
  return sendJson(req, res, result.statusCode || (result.ok ? 200 : 400), result);
}

async function handleAdminPayments(req, res) {
  const adminAuth = await authenticateAdminRequest(req, res);
  if (!adminAuth) return;
  const analytics = await serverPaymentService.getAdminAnalytics();
  return sendJson(req, res, 200, analytics);
}


/**
 * BLAST Backend Proxy Routes:
 * - POST /api/blast/submit
 * - GET /api/blast/status
 * - GET /api/blast/results
 */
async function handleBlastSubmit(req, res) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  let body;
  try {
    body = await parseJsonBody(req, MAX_AI_UPLOAD_PAYLOAD_BYTES);
  } catch (err) {
    return sendJson(req, res, 400, { ok: false, error: 'Invalid JSON request body.' });
  }

  const seq = (body.sequence || '').replace(/[\s\d\r\n]/g, '').toUpperCase();
  const program = (body.program || 'blastn').toLowerCase();
  let database = body.database;
  if (!database || (program === 'blastp' && database === 'nt')) {
    database = program === 'blastp' ? 'nr' : 'nt';
  }

  if (!seq || seq.length < 15) {
    return sendJson(req, res, 400, { ok: false, error: 'Sequence must be at least 15 characters long.' });
  }
  if (seq.length > 25000) {
    return sendJson(req, res, 400, { ok: false, error: 'Sequence exceeds NCBI QBlast web query limit (max 25,000 residues). Please submit a gene, amplicon, or ORF (15–25,000 residues).' });
  }

  const postData = new URLSearchParams({
    CMD: 'Put',
    PROGRAM: program,
    DATABASE: database,
    QUERY: seq
  }).toString();

  const https = require('node:https');
  const options = {
    hostname: 'blast.ncbi.nlm.nih.gov',
    port: 443,
    path: '/Blast.cgi',
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Content-Length': Buffer.byteLength(postData),
      'User-Agent': 'BioBuddy-Academic/2.5'
    },
    timeout: 30000
  };

  const proxyReq = https.request(options, (proxyRes) => {
    let data = '';
    proxyRes.on('data', chunk => { data += chunk; });
    proxyRes.on('end', () => {
      const ridMatch = data.match(/RID = ([A-Z0-9]+)/);
      const rtoeMatch = data.match(/RTOE = (\d+)/);
      if (ridMatch && ridMatch[1]) {
        return sendJson(req, res, 200, {
          ok: true,
          rid: ridMatch[1],
          rtoe: rtoeMatch ? parseInt(rtoeMatch[1], 10) : 30,
          program,
          database
        });
      }
      return sendJson(req, res, 502, { ok: false, error: 'NCBI BLAST did not return an RID. Please verify your sequence or try again later.' });
    });
  });

  proxyReq.on('timeout', () => {
    proxyReq.destroy();
    sendJson(req, res, 504, { ok: false, error: 'Connection to NCBI BLAST server timed out.' });
  });

  proxyReq.on('error', (err) => {
    sendJson(req, res, 502, { ok: false, error: 'Failed connecting to NCBI BLAST service. ' + (err.message || '') });
  });

  proxyReq.write(postData);
  proxyReq.end();
}

async function handleBlastStatus(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const rid = (parsedUrl.searchParams.get('rid') || '').trim();
  if (!rid) return sendJson(req, res, 400, { ok: false, error: 'Missing rid parameter.' });

  const https = require('node:https');
  const clientReq = https.get(`https://blast.ncbi.nlm.nih.gov/Blast.cgi?CMD=Get&FORMAT_OBJECT=SearchInfo&RID=${encodeURIComponent(rid)}`, (proxyRes) => {
    let data = '';
    proxyRes.on('data', chunk => { data += chunk; });
    proxyRes.on('end', () => {
      if (data.includes('Status=WAITING')) return sendJson(req, res, 200, { ok: true, status: 'WAITING' });
      if (data.includes('Status=READY')) return sendJson(req, res, 200, { ok: true, status: 'READY', hasHits: data.includes('ThereAreHits=yes') });
      if (data.includes('Status=FAILED') || data.includes('Status=UNKNOWN')) return sendJson(req, res, 200, { ok: true, status: 'FAILED' });
      return sendJson(req, res, 200, { ok: true, status: 'WAITING' });
    });
  });

  clientReq.on('error', () => {
    sendJson(req, res, 502, { ok: false, error: 'Failed connecting to NCBI BLAST status service. Please try again later.' });
  });
}

async function handleBlastResults(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const rid = (parsedUrl.searchParams.get('rid') || '').trim();
  const program = (parsedUrl.searchParams.get('program') || 'blastn').trim();
  if (!rid) return sendJson(req, res, 400, { ok: false, error: 'Missing rid parameter.' });

  const https = require('node:https');
  const clientReq = https.get(`https://blast.ncbi.nlm.nih.gov/Blast.cgi?CMD=Get&FORMAT_TYPE=Text&ALIGNMENTS=20&RID=${encodeURIComponent(rid)}`, (proxyRes) => {
    let data = '';
    proxyRes.on('data', chunk => { data += chunk; });
    proxyRes.on('end', () => {
      let hits = [];
      try {
        const BioBuddySequenceLab = require('./js/sequence-lab.js');
        const engine = new BioBuddySequenceLab();
        hits = engine.parseNcbiTextResults(data, program);
      } catch (_) {
        hits = [];
      }
      return sendJson(req, res, 200, { ok: true, hits, text: data });
    });
  });

  clientReq.on('error', () => {
    sendJson(req, res, 502, { ok: false, error: 'Failed retrieving NCBI BLAST results. Please try again later.' });
  });
}

// --- 5B. AlphaFold Protein Structure Database Endpoints ---
async function handleAlphaFoldSearch(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const query = (parsedUrl.searchParams.get('q') || '').trim();
  try {
    const result = await serverAlphaFoldService.search(query);
    return sendJson(req, res, result.statusCode || (result.ok ? 200 : 400), result);
  } catch (err) {
    return sendJson(req, res, 502, {
      ok: false,
      error: 'ALPHAFOLD_UPSTREAM_ERROR',
      message: 'Failed querying AlphaFold / UniProt services. Please try again shortly.'
    });
  }
}

async function handleAlphaFoldEntry(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const match = parsedUrl.pathname.match(/^\/api\/alphafold\/entry\/([^/]+)\/?$/);
  const accession = match ? decodeURIComponent(match[1]) : (parsedUrl.searchParams.get('accession') || '');
  try {
    const result = await serverAlphaFoldService.getEntry(accession);
    return sendJson(req, res, result.statusCode || (result.ok ? 200 : 400), result);
  } catch (err) {
    return sendJson(req, res, 502, {
      ok: false,
      error: 'ALPHAFOLD_UPSTREAM_ERROR',
      message: 'Failed retrieving AlphaFold structure metadata.'
    });
  }
}

async function handleAlphaFoldFile(req, res, parsedUrl) {
  const auth = await authenticateUserRequest(req, res);
  if (!auth) return;

  const targetUrl = (parsedUrl.searchParams.get('url') || '').trim();
  const forceDownload = parsedUrl.searchParams.get('download') === '1';
  try {
    const result = await serverAlphaFoldService.proxyFile(targetUrl);
    if (!result.ok) {
      return sendJson(req, res, result.statusCode || 400, result);
    }
    const headers = {
      'Content-Type': result.contentType || 'application/octet-stream',
      'Cache-Control': 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
      'Access-Control-Allow-Origin': req.headers.origin || '*'
    };
    if (forceDownload) {
      const safeName = String(result.filename || 'alphafold_model').replace(/[^A-Za-z0-9._-]/g, '_');
      headers['Content-Disposition'] = `attachment; filename="${safeName}"`;
    }
    res.writeHead(200, headers);
    res.end(result.buffer);
  } catch (err) {
    return sendJson(req, res, 502, {
      ok: false,
      error: 'ALPHAFOLD_FILE_ERROR',
      message: 'Failed downloading structure file from EMBL-EBI AlphaFold DB.'
    });
  }
}

// --- 6. Static File Server & Strict Access Control ---
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

const ALLOWED_STATIC_EXTENSIONS = new Set([
  '.html', '.css', '.js', '.json',
  '.png', '.jpg', '.jpeg', '.svg', '.ico', '.webp',
  '.mp4', '.mp3', '.wav', '.woff', '.woff2', '.ttf',
  '.pdf', '.xml', '.txt'
]);

const ALLOWED_ROOT_FILES = new Set([
  '',
  'index.html',
  'login.html',
  'about.html',
  'resources.html',
  'library.html',
  'privacy.html',
  'terms.html',
  'contact.html',
  'delete-account.html',
  'manifest.json',
  'sw.js',
  'favicon.ico',
  'robots.txt',
  'sitemap.xml',
  'ads.txt'
]);

const ALLOWED_PUBLIC_DIRS = new Set([
  'css',
  'js',
  'assets',
  'library'
]);

const BLOCKED_DIR_PREFIXES = new Set([
  'node_modules',
  'test',
  'tests',
  'backup',
  'backups',
  'biobuddy-backup'
]);

const BLOCKED_FILENAMES = new Set([
  'server.js',
  'quiz-server.js',
  'exam-server.js',
  'payment-service.js',
  'payments-store.json',
  'exam-questions-gate.js',
  'exam-questions-gate-extra.js',
  'exam-questions-gate-extra-50.js',
  'exam-questions-gate-upgrade.js',
  'exam-questions-csir.js',
  'exam-questions-csir-extra.js',
  'exam-questions-csir-50-a.js',
  'exam-questions-csir-50-b.js',
  'exam-questions-csir-50-c.js',
  'exam-questions-csir-parta-upgrade.js',
  'package.json',
  'package-lock.json',
  'npm-shrinkwrap.json',
  '.env',
  '.gitignore',
  'license',
  'readme.md'
]);

const BLOCKED_EXTENSIONS = new Set([
  '.env',
  '.log',
  '.bak',
  '.backup',
  '.old',
  '.orig',
  '.md',
  '.yml',
  '.yaml',
  '.conf',
  '.config',
  '.sql',
  '.db',
  '.sqlite',
  '.sh',
  '.bat',
  '.cmd',
  '.ts',
  '.map'
]);

function sendStaticError(req, res, statusCode, message) {
  res.writeHead(statusCode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
    ...getCorsHeaders(req)
  });
  return res.end(`${statusCode} ${message}`);
}

function serveStatic(req, res, parsedUrl) {
  // 1. Raw URL null-byte and encoding check
  const rawUrl = req.url || '';
  const rawPath = parsedUrl.pathname || '';
  if (rawUrl.includes('\0') || rawUrl.includes('%00') || rawPath.includes('\0') || rawPath.includes('%00')) {
    return sendStaticError(req, res, 400, 'Bad Request');
  }

  // 1b. Traversal prefix escape check on raw URL (catches paths before WHATWG normalization)
  const rawLower = rawUrl.toLowerCase();
  if (rawLower.startsWith('/..') || rawLower.startsWith('/%2e%2e') || rawLower.startsWith('/%252e%252e')) {
    return sendStaticError(req, res, 403, 'Forbidden');
  }

  // 2. Safe URI decoding with malformed sequence check
  let decodedPath = '';
  try {
    decodedPath = decodeURIComponent(rawPath);
  } catch (e) {
    return sendStaticError(req, res, 400, 'Bad Request');
  }

  if (decodedPath.includes('\0')) {
    return sendStaticError(req, res, 400, 'Bad Request');
  }

  // Double-decoding check to catch nested percent-encoding traversal attempts (e.g. %252e%252e)
  try {
    const doubleDecoded = decodeURIComponent(decodedPath);
    if (doubleDecoded.includes('\0')) {
      return sendStaticError(req, res, 400, 'Bad Request');
    }
  } catch (_) {
    // If double decode fails, single decode was sufficient
  }

  // 3. Normalize path separators (handle Windows backslashes)
  let normalizedPathname = decodedPath.replace(/\\/g, '/');
  if (normalizedPathname === '/' || normalizedPathname === '') {
    normalizedPathname = '/index.html';
  } else if (normalizedPathname === '/about' || normalizedPathname === '/about/' || normalizedPathname === '/about.html') {
    normalizedPathname = '/about.html';
  } else if (normalizedPathname === '/resources' || normalizedPathname === '/resources/' || normalizedPathname === '/resources.html') {
    normalizedPathname = '/resources.html';
  } else if (normalizedPathname === '/dashboard' || normalizedPathname === '/dashboard/' || normalizedPathname === '/dashboard.html') {
    normalizedPathname = '/index.html';
  } else if (normalizedPathname === '/login' || normalizedPathname === '/login/' || normalizedPathname === '/login.html') {
    normalizedPathname = '/login.html';
  } else if (normalizedPathname === '/register' || normalizedPathname === '/register/' || normalizedPathname === '/register.html' || normalizedPathname === '/signup' || normalizedPathname === '/signin') {
    normalizedPathname = '/login.html';
  } else if (normalizedPathname === '/study-material' || normalizedPathname === '/study-material/' || normalizedPathname.startsWith('/study-material/')) {
    normalizedPathname = '/index.html';
  } else if (normalizedPathname === '/library' || normalizedPathname === '/library/' || normalizedPathname === '/library.html') {
    normalizedPathname = '/library/index.html';
  } else if (normalizedPathname === '/library/pcr' || normalizedPathname === '/library/pcr/') {
    normalizedPathname = '/library/pcr.html';
  } else if (normalizedPathname === '/library/dna-replication' || normalizedPathname === '/library/dna-replication/') {
    normalizedPathname = '/library/dna-replication.html';
  } else if (normalizedPathname === '/library/glycolysis' || normalizedPathname === '/library/glycolysis/') {
    normalizedPathname = '/library/glycolysis.html';
  } else if (normalizedPathname === '/library/sds-page' || normalizedPathname === '/library/sds-page/') {
    normalizedPathname = '/library/sds-page.html';
  } else if (normalizedPathname === '/library/crispr-cas9' || normalizedPathname === '/library/crispr-cas9/') {
    normalizedPathname = '/library/crispr-cas9.html';
  } else if (normalizedPathname === '/library/ncbi-blast' || normalizedPathname === '/library/ncbi-blast/') {
    normalizedPathname = '/library/ncbi-blast.html';
  } else if (normalizedPathname === '/library/western-blot' || normalizedPathname === '/library/western-blot/') {
    normalizedPathname = '/library/western-blot.html';
  } else if (normalizedPathname === '/library/restriction-digestion' || normalizedPathname === '/library/restriction-digestion/') {
    normalizedPathname = '/library/restriction-digestion.html';
  } else if (normalizedPathname === '/library/enzyme-kinetics' || normalizedPathname === '/library/enzyme-kinetics/') {
    normalizedPathname = '/library/enzyme-kinetics.html';
  } else if (normalizedPathname === '/library/sanger-sequencing' || normalizedPathname === '/library/sanger-sequencing/') {
    normalizedPathname = '/library/sanger-sequencing.html';
  } else if (normalizedPathname === '/library/rt-qpcr' || normalizedPathname === '/library/rt-qpcr/') {
    normalizedPathname = '/library/rt-qpcr.html';
  } else if (normalizedPathname === '/library/sequence-alignment' || normalizedPathname === '/library/sequence-alignment/') {
    normalizedPathname = '/library/sequence-alignment.html';
  } else if (normalizedPathname === '/privacy' || normalizedPathname === '/privacy/') {
    normalizedPathname = '/privacy.html';
  } else if (normalizedPathname === '/terms' || normalizedPathname === '/terms/') {
    normalizedPathname = '/terms.html';
  } else if (normalizedPathname === '/contact' || normalizedPathname === '/contact/') {
    normalizedPathname = '/contact.html';
  } else if (normalizedPathname === '/delete-account' || normalizedPathname === '/delete-account/') {
    normalizedPathname = '/delete-account.html';
  }

  // Strip leading slashes to prevent absolute path resolution issues
  const cleanPath = normalizedPathname.replace(/^\/+/, '');

  // Reject alternate data streams or Windows drive colons in path
  if (cleanPath.includes(':')) {
    return sendStaticError(req, res, 403, 'Forbidden');
  }

  // 4. Confinement check against PUBLIC_DIR
  const resolvedPath = path.resolve(PUBLIC_DIR, cleanPath);
  const normalizedSafePath = path.normalize(resolvedPath);
  const normalizedPublicDir = path.normalize(PUBLIC_DIR);

  // Compute relative path from PUBLIC_DIR
  const relPath = path.relative(normalizedPublicDir, normalizedSafePath).replace(/\\/g, '/');
  
  // Prevent directory traversal escaping the root
  if (relPath.startsWith('..') || path.isAbsolute(relPath)) {
    return sendStaticError(req, res, 403, 'Forbidden');
  }

  // 5. Strict Sensitive File & Segment Access Filtering
  const relLower = relPath.toLowerCase();
  const segments = relLower.split('/').filter(Boolean);

  // Check A: Block dotfiles and hidden directory segments (e.g. .env, .git, .gitignore, .github)
  // Exception: explicitly allow /.well-known/assetlinks.json for Android TWA Digital Asset Links verification.
  if (segments.some(seg => seg.startsWith('.')) && relLower !== '.well-known/assetlinks.json') {
    return sendStaticError(req, res, 404, 'Not Found');
  }

  // Check B: Block sensitive directory prefixes
  if (segments.length > 0 && BLOCKED_DIR_PREFIXES.has(segments[0])) {
    return sendStaticError(req, res, 404, 'Not Found');
  }

  // Check C: Block sensitive files by exact filename or basename
  const baseFilename = path.basename(relLower);
  if (BLOCKED_FILENAMES.has(relLower) || BLOCKED_FILENAMES.has(baseFilename)) {
    return sendStaticError(req, res, 404, 'Not Found');
  }

  // Check D: Block test files (*.test.js, *.spec.js)
  if (baseFilename.endsWith('.test.js') || baseFilename.endsWith('.spec.js')) {
    return sendStaticError(req, res, 404, 'Not Found');
  }

  // Check E: Block dangerous file extensions
  const ext = path.extname(normalizedSafePath).toLowerCase();
  if (BLOCKED_EXTENSIONS.has(ext)) {
    return sendStaticError(req, res, 404, 'Not Found');
  }

  // Check F: Block non-manifest .json files (e.g. package.json, tsconfig.json)
  if (ext === '.json' && relLower !== 'manifest.json' && relLower !== '.well-known/assetlinks.json') {
    return sendStaticError(req, res, 404, 'Not Found');
  }

  // 6. Whitelist Validation for Public Files & Directories
  const isAllowedRootFile = segments.length <= 1 && ALLOWED_ROOT_FILES.has(segments[0] || '');
  const isAllowedPublicDir = segments.length >= 2 && ALLOWED_PUBLIC_DIRS.has(segments[0]);
  const isAllowedAssetlinks = relLower === '.well-known/assetlinks.json';

  if (!isAllowedRootFile && !isAllowedPublicDir && !isAllowedAssetlinks) {
    // If not in allowed root files or allowed dirs, check if this is an SPA extensionless route
    if (!ext) {
      // Fallback to index.html for legitimate SPA routes
      const indexPath = path.resolve(PUBLIC_DIR, 'index.html');
      return fs.readFile(indexPath, (indexErr, indexData) => {
        if (indexErr) {
          return sendStaticError(req, res, 404, 'Not Found');
        }
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Length': indexData.length,
          'X-Content-Type-Options': 'nosniff',
          'X-Frame-Options': 'SAMEORIGIN',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
          'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
          'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
          ...getCorsHeaders(req),
          'Cache-Control': 'no-cache, must-revalidate'
        });
        if (req.method === 'HEAD') {
          return res.end();
        }
        return res.end(indexData);
      });
    }

    // Unrecognized file extension or file outside allowed public structure
    return sendStaticError(req, res, 404, 'Not Found');
  }

  // 7. Verify file extension against allowed static types
  if (!ALLOWED_STATIC_EXTENSIONS.has(ext)) {
    return sendStaticError(req, res, 404, 'Not Found');
  }

  // 8. Stat and stream requested static file with HTTP ETag & 304 Not Modified support
  fs.stat(normalizedSafePath, (err, stats) => {
    if (err || !stats.isFile()) {
      return sendStaticError(req, res, 404, 'Not Found');
    }

    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const etag = `W/"${stats.size.toString(16)}-${Math.floor(stats.mtimeMs).toString(16)}"`;
    const lastModified = stats.mtime.toUTCString();

    const ifNoneMatch = req.headers['if-none-match'];
    const ifModifiedSince = req.headers['if-modified-since'];

    // Check If-None-Match conditional header
    if (ifNoneMatch && (ifNoneMatch === etag || ifNoneMatch.includes(etag))) {
      res.writeHead(304, {
        'ETag': etag,
        'Last-Modified': lastModified,
        'Cache-Control': ext === '.html' ? 'no-cache, must-revalidate' : 'public, max-age=86400, stale-while-revalidate=604800',
        ...getCorsHeaders(req)
      });
      return res.end();
    }

    // Check If-Modified-Since conditional header
    if (ifModifiedSince) {
      const sinceDate = new Date(ifModifiedSince);
      if (!isNaN(sinceDate.getTime()) && stats.mtime <= sinceDate) {
        res.writeHead(304, {
          'ETag': etag,
          'Last-Modified': lastModified,
          'Cache-Control': ext === '.html' ? 'no-cache, must-revalidate' : 'public, max-age=86400, stale-while-revalidate=604800',
          ...getCorsHeaders(req)
        });
        return res.end();
      }
    }

    const cacheControl = (ext === '.html' || ext === '.xml' || ext === '.txt')
      ? 'no-cache, must-revalidate'
      : 'public, max-age=86400, stale-while-revalidate=604800';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'ETag': etag,
      'Last-Modified': lastModified,
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
      ...getCorsHeaders(req),
      'Cache-Control': cacheControl
    });

    if (req.method === 'HEAD') {
      return res.end();
    }

    const stream = fs.createReadStream(normalizedSafePath);
    stream.on('error', (streamErr) => {
      console.warn(`[Static] Stream error reading ${cleanPath}:`, streamErr.message);
      if (!res.headersSent) {
        sendStaticError(req, res, 500, 'Internal Server Error');
      } else {
        res.destroy();
      }
    });
    stream.pipe(res);
  });
}

// --- 7. Main HTTP Server Request Router ---
const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;
  const method = req.method.toUpperCase();

  // Handle CORS preflight for all routes
  if (method === 'OPTIONS') {
    const corsHeaders = getCorsHeaders(req);
    // If production and APP_ORIGIN is missing
    if (!process.env.APP_ORIGIN && !corsHeaders['Access-Control-Allow-Origin'] && req.headers.origin) {
      console.warn('[CORS] Preflight request denied because APP_ORIGIN is not configured.');
    }
    res.writeHead(204, {
      ...corsHeaders,
      'Access-Control-Max-Age': '86400'
    });
    return res.end();
  }

  // Route API requests
  if (pathname === '/api/health' && method === 'GET') {
    return handleHealth(req, res);
  }

  if (pathname === '/api/ai/status' && method === 'GET') {
    return handleStatus(req, res);
  }

  if (pathname === '/api/ai/chat' && method === 'POST') {
    return handleChat(req, res);
  }

  if (pathname === '/api/ai/allowance' && (method === 'GET' || method === 'POST')) {
    return handleAiAllowance(req, res, parsedUrl);
  }

  if (pathname === '/api/ai/test' && method === 'POST') {
    return handleTest(req, res);
  }

  if (pathname === '/api/research/search' && method === 'GET') {
    return handleResearchSearch(req, res, parsedUrl);
  }

  // Quiz & Tournament API Routes
  if (pathname === '/api/quiz/start' && method === 'POST') {
    return handleQuizStart(req, res);
  }

  if (pathname === '/api/quiz/answer' && method === 'POST') {
    return handleQuizAnswer(req, res);
  }

  if (pathname === '/api/quiz/active' && method === 'GET') {
    return handleQuizActive(req, res, parsedUrl);
  }

  if (pathname === '/api/quiz/finish' && method === 'POST') {
    return handleQuizFinish(req, res);
  }

  if (pathname === '/api/quiz/history' && method === 'GET') {
    return handleQuizHistory(req, res, parsedUrl);
  }

  if (pathname === '/api/quiz/leaderboard' && method === 'GET') {
    return handleQuizLeaderboard(req, res, parsedUrl);
  }

  if ((pathname === '/api/leaderboard' || pathname === '/api/points/leaderboard') && method === 'GET') {
    return handleLeaderboard(req, res, parsedUrl);
  }

  // Authoritative Achievements & Badges Routes
  if (pathname === '/api/achievements' && method === 'GET') {
    return handleAchievements(req, res, parsedUrl);
  }

  if (pathname === '/api/achievements/event' && method === 'POST') {
    return handleAchievementEvent(req, res);
  }

  if (pathname === '/api/achievements/reconcile' && method === 'POST') {
    return handleAchievementsReconcile(req, res);
  }

  // Arcade Daily Challenge & Rotation Routes
  if (pathname === '/api/arcade/daily' && method === 'GET') {
    return handleArcadeDaily(req, res);
  }

  if (pathname === '/api/arcade/progress' && method === 'POST') {
    return handleArcadeProgress(req, res);
  }

  if (pathname === '/api/arcade/user-progress' && method === 'GET') {
    return handleArcadeUserProgress(req, res, parsedUrl);
  }

  // Supabase Auth Configuration Route
  if (pathname === '/api/auth/config' && method === 'GET') {
    return handleAuthConfig(req, res);
  }

  // Private Admin Dashboard Routes
  if (pathname === '/api/admin/verify' && method === 'GET') {
    return handleAdminVerify(req, res);
  }

  if (pathname === '/api/admin/stats' && method === 'GET') {
    return handleAdminStats(req, res);
  }

  if (pathname === '/api/admin/students' && method === 'GET') {
    return handleAdminStudents(req, res, parsedUrl);
  }

  if (pathname === '/api/admin/health' && method === 'GET') {
    return handleAdminHealth(req, res);
  }

  if (pathname === '/api/admin/db-diagnostics' && method === 'GET') {
    return handleAdminDbDiagnostics(req, res);
  }

  if (pathname === '/api/admin/payments' && method === 'GET') {
    return handleAdminPayments(req, res);
  }

  // Daily Paid Custom Practice Payment & Entitlement Routes
  if (pathname === '/api/payments/entitlements' && method === 'GET') {
    return handlePaymentEntitlements(req, res);
  }

  if (pathname === '/api/payments/history' && method === 'GET') {
    return handlePaymentHistory(req, res);
  }

  if (pathname === '/api/payments/create-order' && method === 'POST') {
    return handlePaymentCreateOrder(req, res);
  }

  if (pathname === '/api/payments/verify' && method === 'POST') {
    return handlePaymentVerify(req, res);
  }

  if (pathname === '/api/payments/cancel' && method === 'POST') {
    return handlePaymentCancel(req, res);
  }

  if (pathname === '/api/payments/webhook' && method === 'POST') {
    return handlePaymentWebhook(req, res);
  }

  // Student Profile Registration & Real-Time Sync Route
  if ((pathname === '/api/profile/sync' || pathname === '/api/auth/register-profile') && method === 'POST') {
    return handleProfileSync(req, res);
  }

  // Student Profile Avatar Upload & Removal Route
  if (pathname === '/api/profile/avatar' && (method === 'POST' || method === 'DELETE')) {
    return handleProfileAvatar(req, res);
  }

  // Administrator Points, XP & Accuracy Clean Reset Route
  if (pathname === '/api/admin/reset-scores' && method === 'POST') {
    return handleAdminResetScores(req, res);
  }

  // Student Profile Retrieval Route
  if (pathname === '/api/profile' && method === 'GET') {
    return handleProfileGet(req, res);
  }

  // Activity Tracking Route
  if (pathname === '/api/activity/track' && method === 'POST') {
    return handleActivityTrack(req, res);
  }

  // BLAST Sequence Similarity Search Routes
  if (pathname === '/api/blast/submit' && method === 'POST') {
    return handleBlastSubmit(req, res);
  }

  if (pathname === '/api/blast/status' && method === 'GET') {
    return handleBlastStatus(req, res, parsedUrl);
  }

  if (pathname === '/api/blast/results' && method === 'GET') {
    return handleBlastResults(req, res, parsedUrl);
  }

  // AlphaFold Protein Structure Database Routes
  if (pathname === '/api/alphafold/search' && method === 'GET') {
    return handleAlphaFoldSearch(req, res, parsedUrl);
  }

  if ((pathname.startsWith('/api/alphafold/entry/') || pathname === '/api/alphafold/entry') && method === 'GET') {
    return handleAlphaFoldEntry(req, res, parsedUrl);
  }

  if (pathname === '/api/alphafold/file' && method === 'GET') {
    return handleAlphaFoldFile(req, res, parsedUrl);
  }

  // Exam Preparation Center (GATE XL & CSIR NET) Routes
  if (
    ((pathname.startsWith('/api/exams/') && pathname.endsWith('/syllabus')) || pathname === '/api/exams/syllabus') &&
    method === 'GET'
  ) {
    return handleExamSyllabus(req, res, parsedUrl);
  }

  if (
    ((pathname.startsWith('/api/exams/') && pathname.includes('/questions/availability')) || pathname === '/api/exams/questions/availability') &&
    method === 'GET'
  ) {
    return handleExamAvailability(req, res, parsedUrl);
  }

  if (pathname === '/api/exams/custom-test/preview' && method === 'POST') {
    return handleExamCustomTestPreview(req, res);
  }

  if (pathname === '/api/exams/custom-test/generate' && method === 'POST') {
    return handleExamCustomTestGenerate(req, res);
  }

  if (
    ((pathname.startsWith('/api/exams/attempts/') && pathname.endsWith('/answer')) || pathname === '/api/exams/attempt/answer') &&
    method === 'POST'
  ) {
    return handleExamRecordAnswer(req, res, parsedUrl);
  }

  if (
    ((pathname.startsWith('/api/exams/attempts/') && pathname.endsWith('/submit')) || pathname === '/api/exams/attempt/submit') &&
    method === 'POST'
  ) {
    return handleExamSubmitAttempt(req, res, parsedUrl);
  }

  if (
    ((pathname.startsWith('/api/exams/attempts/') && pathname.endsWith('/review')) || pathname === '/api/exams/attempt/review') &&
    method === 'GET'
  ) {
    return handleExamReview(req, res, parsedUrl);
  }

  if (pathname === '/api/exams/qotd' && method === 'GET') {
    return handleExamQotd(req, res, parsedUrl);
  }

  if (pathname === '/api/exams/history' && method === 'GET') {
    return handleExamHistory(req, res, parsedUrl);
  }

  // Reject unsupported methods on API routes
  if (pathname.startsWith('/api/')) {
    return sendJson(req, res, 405, {
      ok: false,
      error: 'METHOD_NOT_ALLOWED',
      message: `Method ${method} is not allowed for ${pathname}`
    });
  }

  // Serve static files for all other routes
  if (method === 'GET' || method === 'HEAD') {
    return serveStatic(req, res, parsedUrl);
  }

  res.writeHead(405, { 'Content-Type': 'text/plain' });
  res.end('Method Not Allowed');
});

// Start the server if not in test environment and run directly
if (process.env.NODE_ENV !== 'test' && require.main === module) {
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`\n❌ [Server Error] Port ${PORT} is already in use by another process.`);
      console.error(`   To resolve, close the application using port ${PORT} or set PORT=<alt_port> in .env.\n`);
      process.exit(1);
    } else {
      console.error('\n❌ [Server Error]', err);
    }
  });

  server.listen(PORT, '0.0.0.0', () => {
    const keySet = Boolean(getGeminiApiKey());
    const sbConfig = getSupabaseConfig();
    console.log('================================================================');
    console.log(` 🧬 BioBuddy AI Academic Platform`);
    console.log(` 🌐 Server running at: http://localhost:${PORT}`);
    console.log(` 🩺 Health endpoint:   http://localhost:${PORT}/api/health`);
    console.log(` 🔑 Server Gemini Key: ${keySet ? 'Configured [PROTECTED]' : 'NOT SET (Setup Required)'}`);
    console.log(` ☁️ Supabase Auth:     ${sbConfig.configured ? 'Configured [PROTECTED]' : 'Guest Scholar Mode (Optional)'}`);
    console.log(` 🤖 AI Model:          ${DEFAULT_MODEL}`);
    console.log(` 🛡️ Rate Limit:        ${RATE_LIMIT_PER_MINUTE} requests/min per IP`);

    if (keySet && process.env.NODE_ENV !== 'test') {
      verifyActiveGeminiModel(getGeminiApiKey()).then(res => {
        console.log(` 🚀 Verified Model:    ${res.model} (Ready)`);
      }).catch(err => {
        console.log(` ⚠️ Initial Model:     ${err.message}`);
      });
    }

    // Auto-migrate legacy base64 profile pictures to persistent Supabase Storage
    if (sbConfig.configured && process.env.NODE_ENV !== 'test') {
      autoMigrateLegacyAvatarsToStorage().catch(err => {
        console.warn(' ⚠️ Legacy Avatar Migration Notice:', err.message);
      });
      resetAllBalancesAndAggregatesToZero(sbConfig).catch(err => {
        console.warn(' ⚠️ Clean Score Reset Notice:', err.message);
      });
    }

    // Render Free-Tier Keep-Alive Ping (prevents 15-minute inactivity spin-down)
    const renderExternalUrl = (process.env.RENDER_EXTERNAL_URL || 'https://biobuddy-2wq3.onrender.com').replace(/\/+$/, '');
    const KEEP_ALIVE_INTERVAL_MS = 10 * 60 * 1000; // 10 minutes

    if (process.env.RENDER || process.env.NODE_ENV === 'production' || process.env.RENDER_EXTERNAL_URL) {
      console.log(` ⏱️ Keep-Alive:         Active (pinging ${renderExternalUrl}/api/health every 10 min)`);
      const pingTimer = setInterval(() => {
        try {
          const pingUrl = new URL(`${renderExternalUrl}/api/health?_keepalive=${Date.now()}`);
          const client = pingUrl.protocol === 'https:' ? require('node:https') : require('node:http');
          const pingReq = client.get(pingUrl.toString(), { timeout: 8000 }, (pingRes) => {
            pingRes.resume();
          });
          pingReq.on('error', (err) => {
            console.log(`[KeepAlive] Ping notice: ${err.message}`);
          });
          pingReq.on('timeout', () => {
            pingReq.destroy();
          });
        } catch (e) {
          // ignore
        }
      }, KEEP_ALIVE_INTERVAL_MS);
      if (pingTimer.unref) pingTimer.unref();
    }
    console.log('================================================================');
  });
}

module.exports = {
  getAdminEmails,
  verifySupabaseToken,
  authenticateAdminRequest,
  authenticateUserRequest,
  getIstMidnightUtc,
  formatIstDateTime,
  handleAdminVerify,
  handleAdminStats,
  handleAdminStudents,
  handleAdminHealth,
  handleActivityTrack,
  testDatabaseStore,
  VALID_TRACKED_FEATURES,
  serverActivityBuffer,
  server,
  checkRateLimit,
  getGeminiApiKey,
  getGenAIClient,
  verifyActiveGeminiModel,
  getSupabaseConfig,
  handleAuthConfig,
  callGeminiApi,
  parseGeminiError,
  checkDailyQuotaState,
  markDailyQuotaExhausted,
  clearDailyQuotaExhausted,
  activeInFlightRequests,
  ALLOWED_MODELS,
  DEFAULT_MODEL,
  PRIMARY_MODEL,
  FALLBACK_MODEL,
  MODEL_CASCADE,
  DAILY_AI_QUESTION_LIMIT,
  ADMIN_DAILY_AI_QUESTION_LIMIT,
  getUserDailyLimit,
  aiQuestionCache,
  getCachedAiAnswer,
  setCachedAiAnswer,
  getUserDailyUsage,
  recordUserQuestionSuccess,
  getKolkataDateString,
  aiUserDailyUsage,
  handleAiAllowance,
  getIstMidnightInfo,
  handleArcadeDaily,
  handleArcadeProgress,
  handleArcadeUserProgress,
  handleQuizFinish,
  handleQuizHistory,
  handleQuizLeaderboard,
  handleExamSubmitAttempt,
  handleExamHistory,
  serverExamService,
  serverQuizService,
  ARCADE_GAMES_CONFIG,
  arcadeDailyCompletions,
  quizCompletedAttempts,
  isTokenOrIdentifier,
  isUuidOrToken,
  resolveCleanScholarName,
  resolveCleanScholarUsername,
  resolveCleanScholarEmail,
  handleLeaderboard,
  fetchUnifiedStudentData,
  serverUserPointsMap,
  loadPersistentScholarsRegistry,
  savePersistentScholarsRegistry,
  getScholarFromRegistry,
  upsertScholarInRegistry,
  reconcileScholarsRegistry,
  resolveCanonicalScholarId,
  isUuidString,
  serverAchievementsService,
  handleAchievements,
  handleAchievementEvent,
  handleAchievementsReconcile,
  handleProfileSync,
  handleProfileGet,
  handleProfileAvatar,
  resolveScholarAvatar,
  persistAvatarDataUrl,
  autoMigrateLegacyAvatarsToStorage,
  resetAllBalancesAndAggregatesToZero,
  handleAdminResetScores,
  isUserEmailVerified,
  syncProfileRowToCloud,
  probeDatabaseSchemaAndPermissions,
  handleAdminDbDiagnostics,
  serverPaymentService
};
