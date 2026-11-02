/**
 * ==============================================================================
 * BioBuddy - Secure Server-Side Quiz & Tournament Anti-Cheating Engine
 * File: js/quiz-server.js
 * 
 * Provides:
 * 1. Server-controlled timers (monotonic Date.now(), deadlines, network grace buffer).
 * 2. Question & choice randomization (Fisher-Yates) with secret answer protection.
 * 3. Server-side score validation (impossible scores rejected, duplicate prevention).
 * 4. Fair leaderboard with score and completion-time tie-breaking.
 * 5. Suspicious velocity and excessive interruption pattern detection.
 * 6. Rate-limited quiz start and answer submission endpoints.
 * 
 * Pure Node.js (CommonJS, zero external dependencies).
 * ==============================================================================
 */

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

class BioBuddyQuizServer {
  constructor(options = {}) {
    this.rootDir = options.rootDir || path.join(__dirname, '..');
    this.storageFile = options.storageFile || path.join(this.rootDir, 'data', 'quiz-leaderboard.json');
    this.ephemeral = Boolean(options.ephemeral);
    this.questionsPool = {}; // subjectId -> array of questions
    this.tournamentRounds = [];
    this.attempts = new Map(); // attemptId -> attempt object
    this.leaderboard = []; // array of verified completed attempt summaries
    this.ipRateLimits = new Map(); // ip -> timestamps

    // Configuration defaults
    this.config = {
      defaultSubjectQuizQuestions: 10,
      subjectQuizTimeLimitSeconds: 300, // 5 minutes total for 10 questions
      speedTournamentTimeLimitSeconds: 60, // 60 seconds speed tournament
      perQuestionGraceMs: 3000, // 3.0s fair network latency buffer
      maxQuizStartsPerMinute: 10,
      maxAnswersPerMinute: 60,
      staleAttemptTtlMs: 60 * 60 * 1000, // 1 hour TTL
      ...options
    };

    this.loadQuestionBanks();
    this.initDefaultLeaderboard();

    // Periodic sweep for stale attempts (every 10 minutes)
    if (!options.disableAutoCleanup) {
      this.cleanupInterval = setInterval(() => this.cleanupStaleAttempts(), 10 * 60 * 1000);
      if (this.cleanupInterval.unref) this.cleanupInterval.unref();
    }
  }

  // ----------------------------------------------------------------------------
  // 1. QUESTION BANK LOADING (SERVER MEMORY)
  // ----------------------------------------------------------------------------
  loadQuestionBanks() {
    try {
      const qDir = path.join(this.rootDir, 'js/questions');
      if (fs.existsSync(qDir)) {
        const files = fs.readdirSync(qDir).filter(f => f.endsWith('.js') && f !== 'question-bank-index.js');
        const sandbox = { window: { BIOBUDDY_QUESTION_BANK: {} } };
        vm.createContext(sandbox);

        for (const file of files) {
          const code = fs.readFileSync(path.join(qDir, file), 'utf8');
          vm.runInContext(code, sandbox);
        }

        for (const [subjId, data] of Object.entries(sandbox.window.BIOBUDDY_QUESTION_BANK)) {
          if (data && Array.isArray(data.questions)) {
            this.questionsPool[subjId] = {
              subjectId: subjId,
              subjectName: data.subjectName || subjId,
              category: data.category || 'Biotechnology',
              questions: data.questions
            };
          }
        }
      }

      // Load speed tournament rounds from games-data.js
      const gamesDataPath = path.join(this.rootDir, 'js/games-data.js');
      if (fs.existsSync(gamesDataPath)) {
        const sandbox = { window: { BIOBUDDY_GAMES_DATA: {} } };
        vm.createContext(sandbox);
        const code = fs.readFileSync(gamesDataPath, 'utf8');
        vm.runInContext(code, sandbox);

        const games = sandbox.window.BIOBUDDY_GAMES_DATA;
        if (games && Array.isArray(games.tournamentRounds)) {
          this.tournamentRounds = games.tournamentRounds;
        }
      }
    } catch (err) {
      console.warn('[QuizServer] Warning loading question banks:', err.message);
    }
  }

  // ----------------------------------------------------------------------------
  // 2. GENUINE LEADERBOARD INITIALIZER (Zero Fabricated Accounts)
  // ----------------------------------------------------------------------------
  initDefaultLeaderboard() {
    this.leaderboard = [];
    if (process.env.NODE_ENV !== 'test' || process.env.FORCE_PERSIST_TEST) {
      this.loadPersistentLeaderboard();
    }
  }

  loadPersistentLeaderboard() {
    try {
      if (!this.storageFile) return;
      if (fs.existsSync(this.storageFile)) {
        const raw = fs.readFileSync(this.storageFile, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          this.leaderboard = parsed;
        }
      }
    } catch (err) {
      console.warn('[Quiz Server] Error loading persistent quiz leaderboard:', err.message);
    }
  }

  savePersistentLeaderboard() {
    try {
      if (this.ephemeral) {
        return;
      }
      if (process.env.NODE_ENV === 'test' && !process.env.FORCE_PERSIST_TEST) {
        return;
      }
      if (!this.storageFile) return;
      const dataDir = path.dirname(this.storageFile);
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      fs.writeFileSync(this.storageFile, JSON.stringify(this.leaderboard, null, 2), 'utf8');
    } catch (err) {
      console.warn('[Quiz Server] Error saving persistent quiz leaderboard:', err.message);
    }
  }

  // ----------------------------------------------------------------------------
  // 3. RATE LIMITING HELPERS
  // ----------------------------------------------------------------------------
  checkEndpointRateLimit(ip, endpoint, maxPerMinute) {
    const now = Date.now();
    const windowMs = 60 * 1000;
    const key = `${ip}:${endpoint}`;

    const timestamps = (this.ipRateLimits.get(key) || []).filter(ts => now - ts < windowMs);
    if (timestamps.length >= maxPerMinute) {
      const oldest = timestamps[0];
      const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
      return { allowed: false, retryAfterSeconds, error: `Rate limit reached for ${endpoint}. Please wait ${retryAfterSeconds}s.` };
    }

    timestamps.push(now);
    this.ipRateLimits.set(key, timestamps);
    return { allowed: true };
  }

  // ----------------------------------------------------------------------------
  // 4. FISHER-YATES SHUFFLE HELPER
  // ----------------------------------------------------------------------------
  shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ----------------------------------------------------------------------------
  // 5. START ATTEMPT (SERVER-CONTROLLED TIMER & SECRET RANDOMIZATION)
  // ----------------------------------------------------------------------------
  startAttempt({
    clientIp = '127.0.0.1',
    mode = 'subject_quiz', // 'subject_quiz' or 'speed_tournament'
    subjectId = 'molecular-biology',
    displayName = 'Student',
    username = 'student',
    avatar = '👩‍🔬',
    questionCount = 10,
    timeLimitSeconds = null,
    userId = null
  }) {
    // Check rate limit
    const rateCheck = this.checkEndpointRateLimit(clientIp, 'start', this.config.maxQuizStartsPerMinute);
    if (!rateCheck.allowed) {
      return { ok: false, statusCode: 429, error: 'RATE_LIMIT_EXCEEDED', message: rateCheck.error, retryAfterSeconds: rateCheck.retryAfterSeconds };
    }

    let rawQuestions = [];
    let subjectName = 'Biotechnology';

    if (mode === 'speed_tournament') {
      const round = this.tournamentRounds[0];
      if (round && Array.isArray(round.questions)) {
        rawQuestions = round.questions.map((q, idx) => ({
          id: `tourn_${idx + 1}`,
          question: q.q,
          options: q.options,
          correct: q.correct,
          explanation: `Verified tournament answer for: ${q.q}`,
          difficulty: 'Speed',
          topic: 'Championship'
        }));
        subjectName = round.name || 'Weekly Biotech Championship';
      }
    } else {
      const subjData = this.questionsPool[subjectId] || this.questionsPool['molecular-biology'];
      if (!subjData || !Array.isArray(subjData.questions) || subjData.questions.length === 0) {
        return { ok: false, statusCode: 404, error: 'SUBJECT_NOT_FOUND', message: `Subject '${subjectId}' not found in question bank.` };
      }
      rawQuestions = subjData.questions;
      subjectName = subjData.subjectName;
    }

    // 1. Randomize question selection from pool
    const shuffledPool = this.shuffleArray(rawQuestions);
    const count = Math.min(questionCount || this.config.defaultSubjectQuizQuestions, shuffledPool.length);
    const selectedQuestions = shuffledPool.slice(0, count);

    // 2. Randomize options and store secret answers ONLY on the server
    const serverQuestions = [];
    const clientQuestions = [];

    selectedQuestions.forEach((q, idx) => {
      const originalOptions = q.options || [];
      const originalCorrectIndex = typeof q.correct === 'number' ? q.correct : 0;
      const correctOptionText = originalOptions[originalCorrectIndex];

      // Shuffle options
      const shuffledOptions = this.shuffleArray(originalOptions);
      const shuffledCorrectIndex = shuffledOptions.indexOf(correctOptionText);

      // Secret server record
      serverQuestions.push({
        id: q.id || `Q_${idx + 1}`,
        question: q.question,
        shuffledOptions,
        shuffledCorrectIndex,
        explanation: q.explanation || 'Verified biotechnology principle.',
        difficulty: q.difficulty || 'Intermediate',
        topic: q.topic || subjectName
      });

      // Public client record (STRICTLY NO ANSWERS OR EXPLANATIONS)
      clientQuestions.push({
        questionIndex: idx,
        id: q.id || `Q_${idx + 1}`,
        question: q.question,
        options: shuffledOptions,
        topic: q.topic || subjectName,
        difficulty: q.difficulty || 'Intermediate'
      });
    });

    // 3. Server-Controlled Monotonic Timers
    const now = Date.now();
    const effectiveLimit = timeLimitSeconds
      ? parseInt(timeLimitSeconds, 10)
      : (mode === 'speed_tournament' ? this.config.speedTournamentTimeLimitSeconds : this.config.subjectQuizTimeLimitSeconds);

    const expiresAt = now + (effectiveLimit * 1000);
    const attemptId = crypto.randomUUID ? crypto.randomUUID() : `att_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const sessionToken = crypto.randomBytes(16).toString('hex');

    const attempt = {
      id: attemptId,
      sessionToken,
      clientIp,
      mode,
      subjectId,
      subjectName,
      displayName: (String(displayName).trim().slice(0, 32)) || 'Student',
      username: (String(username).trim().slice(0, 32)) || 'student',
      avatar: (String(avatar).slice(0, 8)) || '👩‍🔬',
      userId: userId || null,
      startedAt: now,
      timeLimitSeconds: effectiveLimit,
      expiresAt,
      gracePeriodMs: this.config.perQuestionGraceMs,
      questions: serverQuestions,
      currentQuestionIndex: 0,
      questionDeliveredAt: now,
      score: 0,
      answers: {}, // questionIndex -> { selectedOptionIndex, isCorrect, timeSpentMs, answeredAt }
      interruptions: 0,
      completed: false,
      completedAt: null,
      flagged: false,
      flagReasons: []
    };

    this.attempts.set(attemptId, attempt);

    return {
      ok: true,
      statusCode: 201,
      attemptId,
      sessionToken,
      mode,
      subjectId,
      subjectName,
      totalQuestions: clientQuestions.length,
      timeLimitSeconds: effectiveLimit,
      expiresAt,
      serverTime: now,
      questions: clientQuestions
    };
  }

  // ----------------------------------------------------------------------------
  // 6. SUBMIT ANSWER (SERVER-VALIDATED SCORE & MONOTONIC TIMING)
  // ----------------------------------------------------------------------------
  submitAnswer({
    clientIp = '127.0.0.1',
    attemptId,
    sessionToken,
    questionIndex,
    selectedOptionIndex,
    interruptions = 0
  }) {
    // Check rate limit
    const rateCheck = this.checkEndpointRateLimit(clientIp, 'answer', this.config.maxAnswersPerMinute);
    if (!rateCheck.allowed) {
      return { ok: false, statusCode: 429, error: 'RATE_LIMIT_EXCEEDED', message: rateCheck.error, retryAfterSeconds: rateCheck.retryAfterSeconds };
    }

    if (!attemptId || !this.attempts.has(attemptId)) {
      return { ok: false, statusCode: 404, error: 'ATTEMPT_NOT_FOUND', message: 'Quiz attempt not found or expired.' };
    }

    const attempt = this.attempts.get(attemptId);

    // Validate attempt ownership
    if (attempt.sessionToken !== sessionToken) {
      return { ok: false, statusCode: 403, error: 'FORBIDDEN_ATTEMPT', message: 'Invalid session token for this attempt.' };
    }

    if (attempt.completed) {
      return { ok: false, statusCode: 400, error: 'ATTEMPT_COMPLETED', message: 'This quiz attempt is already completed.' };
    }

    const now = Date.now();

    // SERVER-CONTROLLED TIMER VALIDATION (with fair network grace)
    if (now > attempt.expiresAt + attempt.gracePeriodMs) {
      this.finishAttemptInternal(attempt, now);
      return {
        ok: false,
        statusCode: 400,
        error: 'TIME_EXPIRED',
        message: 'Quiz attempt time limit has expired on the server.',
        timeRemainingSeconds: 0,
        completed: true
      };
    }

    const qIdx = parseInt(questionIndex, 10);
    if (isNaN(qIdx) || qIdx < 0 || qIdx >= attempt.questions.length) {
      return { ok: false, statusCode: 400, error: 'INVALID_QUESTION_INDEX', message: 'Question index is out of bounds.' };
    }

    // PREVENT DUPLICATE SUBMISSION
    if (attempt.answers[qIdx] !== undefined) {
      return {
        ok: false,
        statusCode: 409,
        error: 'DUPLICATE_SUBMISSION',
        message: 'This question has already been answered. Duplicate submissions are rejected.'
      };
    }

    const currentQ = attempt.questions[qIdx];
    const optIdx = (selectedOptionIndex === null || selectedOptionIndex === undefined) ? null : parseInt(selectedOptionIndex, 10);

    // Validate selected option bounds
    if (optIdx !== null && (isNaN(optIdx) || optIdx < 0 || optIdx >= currentQ.shuffledOptions.length)) {
      return { ok: false, statusCode: 400, error: 'INVALID_OPTION_INDEX', message: 'Selected option index is invalid.' };
    }

    // Track interruptions reported by client (Page Visibility API)
    if (typeof interruptions === 'number' && interruptions >= 0) {
      attempt.interruptions = Math.max(attempt.interruptions, interruptions);
    }

    const timeSpentMs = Math.max(50, now - attempt.questionDeliveredAt);
    const isCorrect = optIdx !== null && optIdx === currentQ.shuffledCorrectIndex;

    if (isCorrect) {
      attempt.score += 1;
    }

    // Record server-validated answer
    attempt.answers[qIdx] = {
      selectedOptionIndex: optIdx,
      isCorrect,
      timeSpentMs,
      answeredAt: now
    };

    attempt.currentQuestionIndex = qIdx + 1;
    attempt.questionDeliveredAt = now;

    const remainingSeconds = Math.max(0, Math.round((attempt.expiresAt - now) / 1000));
    const allAnswered = Object.keys(attempt.answers).length >= attempt.questions.length;

    if (allAnswered) {
      this.finishAttemptInternal(attempt, now);
    }

    // Reveal correct answer and explanation ONLY for this answered question
    return {
      ok: true,
      statusCode: 200,
      questionIndex: qIdx,
      isCorrect,
      correctOptionIndex: currentQ.shuffledCorrectIndex,
      explanation: currentQ.explanation,
      score: attempt.score,
      totalAnswered: Object.keys(attempt.answers).length,
      totalQuestions: attempt.questions.length,
      timeRemainingSeconds: remainingSeconds,
      isCompleted: allAnswered
    };
  }

  // ----------------------------------------------------------------------------
  // 7. GET ACTIVE ATTEMPT (RESUME / REFRESH-PROOF SYNCHRONIZATION)
  // ----------------------------------------------------------------------------
  getActiveAttempt({ attemptId, sessionToken }) {
    if (!attemptId || !this.attempts.has(attemptId)) {
      return { ok: false, statusCode: 404, error: 'ATTEMPT_NOT_FOUND', message: 'Active attempt not found.' };
    }

    const attempt = this.attempts.get(attemptId);
    if (attempt.sessionToken !== sessionToken) {
      return { ok: false, statusCode: 403, error: 'FORBIDDEN_ATTEMPT', message: 'Invalid session token.' };
    }

    const now = Date.now();
    const isExpired = now > attempt.expiresAt + attempt.gracePeriodMs;

    if (isExpired && !attempt.completed) {
      this.finishAttemptInternal(attempt, now);
    }

    const remainingSeconds = Math.max(0, Math.round((attempt.expiresAt - now) / 1000));

    // Construct client-safe state (never exposing future answers)
    const clientQuestions = attempt.questions.map((q, idx) => ({
      questionIndex: idx,
      id: q.id,
      question: q.question,
      options: q.shuffledOptions,
      topic: q.topic,
      difficulty: q.difficulty,
      answered: attempt.answers[idx] !== undefined,
      // If already answered, reveal the result
      answerResult: attempt.answers[idx] ? {
        selectedOptionIndex: attempt.answers[idx].selectedOptionIndex,
        isCorrect: attempt.answers[idx].isCorrect,
        correctOptionIndex: q.shuffledCorrectIndex,
        explanation: q.explanation
      } : null
    }));

    return {
      ok: true,
      statusCode: 200,
      attemptId: attempt.id,
      mode: attempt.mode,
      subjectId: attempt.subjectId,
      subjectName: attempt.subjectName,
      displayName: attempt.displayName,
      score: attempt.score,
      currentQuestionIndex: attempt.currentQuestionIndex,
      totalQuestions: attempt.questions.length,
      totalAnswered: Object.keys(attempt.answers).length,
      timeLimitSeconds: attempt.timeLimitSeconds,
      timeRemainingSeconds: remainingSeconds,
      completed: attempt.completed,
      interruptions: attempt.interruptions,
      questions: clientQuestions
    };
  }

  // ----------------------------------------------------------------------------
  // 8. FINISH ATTEMPT & RECORD TO LEADERBOARD
  // ----------------------------------------------------------------------------
  finishAttempt({ attemptId, sessionToken }) {
    if (!attemptId || !this.attempts.has(attemptId)) {
      return { ok: false, statusCode: 404, error: 'ATTEMPT_NOT_FOUND', message: 'Attempt not found.' };
    }

    const attempt = this.attempts.get(attemptId);
    if (attempt.sessionToken !== sessionToken) {
      return { ok: false, statusCode: 403, error: 'FORBIDDEN_ATTEMPT', message: 'Invalid session token.' };
    }

    if (!attempt.completed) {
      this.finishAttemptInternal(attempt, Date.now());
    }

    return {
      ok: true,
      statusCode: 200,
      attemptId: attempt.id,
      score: attempt.score,
      totalQuestions: attempt.questions.length,
      accuracy: attempt.accuracy,
      durationSeconds: attempt.durationSeconds,
      interruptions: attempt.interruptions,
      flagged: attempt.flagged,
      flagReasons: attempt.flagReasons,
      verified: true,
      subjectId: attempt.subjectId,
      subjectName: attempt.subjectName,
      mode: attempt.mode,
      userId: attempt.userId
    };
  }

  finishAttemptInternal(attempt, now) {
    attempt.completed = true;
    attempt.completedAt = now;
    attempt.durationSeconds = Math.max(1, Math.round((now - attempt.startedAt) / 1000));
    attempt.accuracy = attempt.questions.length > 0 ? Math.round((attempt.score / attempt.questions.length) * 100) : 0;

    // SUSPICIOUS PATTERN DETECTION
    const totalQ = attempt.questions.length;
    const avgVelocitySeconds = totalQ > 0 ? (attempt.durationSeconds / totalQ) : 999;

    // 1. Superhuman velocity detection (e.g. < 0.6s per university MCQ with high score)
    if (attempt.score >= 5 && avgVelocitySeconds < 0.6) {
      attempt.flagged = true;
      attempt.flagReasons.push(`Superhuman answer velocity: ${avgVelocitySeconds.toFixed(2)}s/question average across ${totalQ} questions.`);
    }

    // 2. Excessive tab/screen interruptions detection
    if (attempt.interruptions >= 6) {
      attempt.flagged = true;
      attempt.flagReasons.push(`Excessive focus interruptions: ${attempt.interruptions} tab switches recorded.`);
    }

    // Insert into server-verified leaderboard
    this.addLeaderboardEntry({
      id: attempt.id,
      userId: attempt.userId || null,
      displayName: attempt.displayName,
      username: attempt.username,
      avatar: attempt.avatar,
      mode: attempt.mode,
      subjectId: attempt.subjectId,
      subjectName: attempt.subjectName,
      score: attempt.score,
      totalQuestions: totalQ,
      accuracy: attempt.accuracy,
      durationSeconds: attempt.durationSeconds,
      interruptions: attempt.interruptions,
      completedAt: new Date(attempt.completedAt).toISOString(),
      flagged: attempt.flagged,
      flagReasons: attempt.flagReasons,
      verified: true
    });
  }

  // ----------------------------------------------------------------------------
  // 9. LEADERBOARD RANKING (VALIDATED SCORE & COMPLETION TIME TIE-BREAKER)
  // ----------------------------------------------------------------------------
  addLeaderboardEntry(entry) {
    if (!entry) return;

    // Strictly exclude administrator accounts from student leaderboard rankings
    const adminEmails = new Set(['rm0212174@gmail.com']);
    const isAdm = (entry.email && adminEmails.has(String(entry.email).toLowerCase())) ||
      (entry.userId === 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8') ||
      (entry.displayName === 'Developer' && entry.username === 'Lucifer');
    if (isAdm) return;
    if (entry.emailVerified === false || entry.verified === false || entry.isTestAccount) return;

    const uid = entry.userId || (entry.username ? entry.username.toLowerCase() : null) || entry.id;
    if (!uid) return;

    // A student is identified by their stable user ID or username: ensure each student appears once per leaderboard
    const existingIdx = this.leaderboard.findIndex(e => {
      if (entry.userId && e.userId) {
        return e.userId === entry.userId;
      }
      if (entry.username && e.username) {
        return e.username.toLowerCase() === entry.username.toLowerCase();
      }
      return (e.id && e.id === uid) || (e.userId && e.userId === uid);
    });

    if (existingIdx !== -1) {
      const existing = this.leaderboard[existingIdx];
      const newScore = Number(entry.score || 0);
      const oldScore = Number(existing.score || 0);
      let isBetter = false;
      if (newScore > oldScore) {
        isBetter = true;
      } else if (newScore === oldScore) {
        const newDur = Number(entry.durationSeconds || 0);
        const oldDur = Number(existing.durationSeconds || 0);
        if (newDur > 0 && (oldDur <= 0 || newDur < oldDur)) {
          isBetter = true;
        } else if (newDur === oldDur) {
          if (new Date(entry.completedAt) < new Date(existing.completedAt)) {
            isBetter = true;
          }
        }
      }
      if (isBetter) {
        this.leaderboard[existingIdx] = { ...existing, ...entry };
      }
    } else {
      this.leaderboard.push(entry);
    }

    // Sort: 1) Score descending, 2) durationSeconds ascending (tie-breaker), 3) completedAt ascending
    this.leaderboard.sort((a, b) => {
      const bScore = Number(b.score || 0);
      const aScore = Number(a.score || 0);
      if (bScore !== aScore) return bScore - aScore;

      const aDur = Number(a.durationSeconds || 0);
      const bDur = Number(b.durationSeconds || 0);
      if (aDur > 0 && bDur > 0 && aDur !== bDur) return aDur - bDur;
      if (aDur > 0 && bDur <= 0) return -1;
      if (bDur > 0 && aDur <= 0) return 1;

      return new Date(a.completedAt) - new Date(b.completedAt);
    });

    // Cap at top 50
    if (this.leaderboard.length > 50) {
      this.leaderboard = this.leaderboard.slice(0, 50);
    }

    this.savePersistentLeaderboard();
  }

  getLeaderboard({ mode = null, subjectId = null, limit = 20 } = {}) {
    let filtered = [...this.leaderboard];

    let unverifiedUserIds = new Set();
    let unverifiedEmails = new Set();
    if (process.env.NODE_ENV !== 'test' || process.env.TEST_VERIFY_UNVERIFIED === 'true') {
      try {
        const regPath = path.join(this.rootDir, 'data', 'registered-scholars.json');
        if (fs.existsSync(regPath)) {
          const scholars = JSON.parse(fs.readFileSync(regPath, 'utf8'));
          if (Array.isArray(scholars)) {
            for (const s of scholars) {
              if (s.emailVerified === false || s.isTestAccount) {
                if (s.id) unverifiedUserIds.add(s.id);
                if (s.email) unverifiedEmails.add(s.email.toLowerCase());
              }
            }
          }
        }
      } catch (_) {}
    }

    // Strictly exclude administrator accounts, unverified accounts, test accounts, and zero-score attempts from student leaderboard rankings
    filtered = filtered.filter(e => {
      if (e.userId === 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8') return false;
      if (e.username && e.username.toLowerCase() === 'lucifer') return false;
      if (e.displayName && e.displayName.toLowerCase() === 'developer') return false;
      if (e.email && e.email.toLowerCase() === 'rm0212174@gmail.com') return false;
      if (e.emailVerified === false || e.verified === false || e.isTestAccount) return false;
      if (e.userId && unverifiedUserIds.has(e.userId)) return false;
      if (e.email && unverifiedEmails.has(e.email.toLowerCase())) return false;
      if (Number(e.score || 0) <= 0) return false;
      return true;
    });

    if (mode) {
      filtered = filtered.filter(e => e.mode === mode);
    }
    if (subjectId) {
      filtered = filtered.filter(e => e.subjectId === subjectId);
    }

    // Sort: 1) Score descending, 2) durationSeconds ascending (tie-breaker), 3) completedAt ascending
    filtered.sort((a, b) => {
      const bScore = Number(b.score || 0);
      const aScore = Number(a.score || 0);
      if (bScore !== aScore) return bScore - aScore;

      const aDur = Number(a.durationSeconds || 0);
      const bDur = Number(b.durationSeconds || 0);
      if (aDur > 0 && bDur > 0 && aDur !== bDur) return aDur - bDur;
      if (aDur > 0 && bDur <= 0) return -1;
      if (bDur > 0 && aDur <= 0) return 1;

      return new Date(a.completedAt || 0) - new Date(b.completedAt || 0);
    });

    // Enforce unique students per leaderboard (preserving best attempt)
    const seenUsers = new Set();
    const unique = [];
    for (const entry of filtered) {
      const uid = entry.userId || (entry.username ? entry.username.toLowerCase() : null) || entry.id;
      if (uid && !seenUsers.has(uid)) {
        seenUsers.add(uid);
        unique.push(entry);
      }
    }

    // Add rank numbering
    const maxLimit = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));
    const ranked = unique.slice(0, maxLimit).map((entry, idx) => ({
      rank: idx + 1,
      ...entry
    }));

    return {
      ok: true,
      statusCode: 200,
      total: ranked.length,
      mode: mode || 'all',
      isPersistentDatabase: true,
      leaderboard: ranked
    };
  }

  // ----------------------------------------------------------------------------
  // 10. STALE ATTEMPTS CLEANUP
  // ----------------------------------------------------------------------------
  cleanupStaleAttempts() {
    const now = Date.now();
    for (const [id, attempt] of this.attempts.entries()) {
      if (now - attempt.startedAt > this.config.staleAttemptTtlMs) {
        this.attempts.delete(id);
      }
    }
  }
}

module.exports = BioBuddyQuizServer;
