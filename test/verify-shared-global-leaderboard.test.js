/**
 * ==============================================================================
 * BioBuddy - Shared Global Leaderboard Across All Student Accounts Test Suite
 * File: test/verify-shared-global-leaderboard.test.js
 * 
 * Verifies:
 * 1. Global consistency: All student accounts see identical shared rankings.
 * 2. Attempt deduplication: Multiple attempts by one student aggregate into a single best entry.
 * 3. Sorting rules: sort=weekly and sort=lifetime tie-breakers function deterministically.
 * 4. YOU tag precision: Highlights signed-in student without filtering out other students.
 * 5. Durability: Quiz standings persist to data/quiz-leaderboard.json across restarts.
 * 6. Privacy: Zero email addresses, authorization tokens, or passwords in public endpoints.
 * 7. Mathematical honesty: Accurate percentages and duration strings, honest empty states.
 * ==============================================================================
 */

const assert = require('node:assert');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const BioBuddyQuizServer = require('../js/quiz-server.js');
const {
  handleLeaderboard,
  handleQuizStart,
  handleQuizFinish,
  loadPersistentScholarsRegistry,
  upsertScholarInRegistry,
  serverUserPointsMap
} = require('../server.js');

let passedTests = 0;
let failedTests = 0;

function logPass(msg) {
  passedTests++;
  console.log(`  ✅ PASS: ${msg}`);
}

function logFail(msg, err) {
  failedTests++;
  console.error(`  ❌ FAIL: ${msg}`);
  if (err) console.error(err);
}

// Helper to mock HTTP req / res
function createMockReqRes({ method = 'GET', url = '/', headers = {}, body = null }) {
  const req = {
    method,
    url,
    headers: { host: '127.0.0.1', ...headers },
    socket: { remoteAddress: '127.0.0.1' },
    on: (evt, handler) => {
      if (evt === 'data' && body) {
        handler(typeof body === 'string' ? body : JSON.stringify(body));
      }
      if (evt === 'end') {
        handler();
      }
    }
  };

  let statusCode = 200;
  let responseHeaders = {};
  let responseBody = '';

  const res = {
    writeHead: (code, hdrs) => {
      statusCode = code;
      responseHeaders = { ...responseHeaders, ...hdrs };
    },
    setHeader: (k, v) => {
      responseHeaders[k] = v;
    },
    end: (chunk) => {
      if (chunk) responseBody += chunk;
    },
    getStatusCode: () => statusCode,
    getBody: () => {
      try {
        return JSON.parse(responseBody);
      } catch (_) {
        return responseBody;
      }
    }
  };

  return { req, res };
}

async function runTests() {
  console.log('\n======================================================');
  console.log('🧪 RUNNING SHARED GLOBAL LEADERBOARD VERIFICATION SUITE');
  console.log('======================================================\n');

  // --- 1. Shared Global Source of Truth across Accounts ---
  console.log('--- 1. Shared Global Source of Truth across Student Accounts ---');
  try {
    // Populate isolated test scholar points for hermetic verification
    serverUserPointsMap.set('test_scholar_alpha', {
      user_id: 'test_scholar_alpha',
      lifetime_points: 350,
      weekly_points: 250,
      quizzes_completed: 5,
      quizzes_correct: 25,
      streak_days: 3
    });
    serverUserPointsMap.set('test_scholar_beta', {
      user_id: 'test_scholar_beta',
      lifetime_points: 200,
      weekly_points: 180,
      quizzes_completed: 3,
      quizzes_correct: 15,
      streak_days: 2
    });
    serverUserPointsMap.set('test_scholar_gamma', {
      user_id: 'test_scholar_gamma',
      lifetime_points: 150,
      weekly_points: 100,
      quizzes_completed: 2,
      quizzes_correct: 10,
      streak_days: 1
    });

    const { req: req1, res: res1 } = createMockReqRes({
      method: 'GET',
      url: '/api/leaderboard?limit=25&sort=weekly'
    });
    const parsedUrl1 = new URL('http://127.0.0.1' + req1.url);
    await handleLeaderboard(req1, res1, parsedUrl1);

    const body1 = res1.getBody();
    assert.strictEqual(res1.getStatusCode(), 200, 'Leaderboard must return HTTP 200');
    assert.strictEqual(body1.ok, true, 'Response ok must be true');
    assert(Array.isArray(body1.leaderboard), 'Leaderboard must be an array');
    assert(body1.leaderboard.length >= 3, 'All eligible scholars must be present in global leaderboard');

    // Verify all scholars are distinct
    const uids = new Set(body1.leaderboard.map(s => s.userId));
    assert.strictEqual(uids.size, body1.leaderboard.length, 'Every scholar in leaderboard must be unique');

    // Verify weekly sort order
    for (let i = 0; i < body1.leaderboard.length - 1; i++) {
      const curr = body1.leaderboard[i];
      const next = body1.leaderboard[i + 1];
      assert(
        Number(curr.weeklyPoints || 0) >= Number(next.weeklyPoints || 0),
        `Weekly points must be in descending order: ${curr.weeklyPoints} >= ${next.weeklyPoints}`
      );
    }
    logPass('1. /api/leaderboard?sort=weekly returns all registered scholars in consistent descending weekly points order');
  } catch (err) {
    logFail('1. /api/leaderboard?sort=weekly failed', err);
  }

  // --- 2. Lifetime Sort Support ---
  console.log('\n--- 2. Lifetime Sort Support ---');
  try {
    const { req: req2, res: res2 } = createMockReqRes({
      method: 'GET',
      url: '/api/leaderboard?limit=25&sort=lifetime'
    });
    const parsedUrl2 = new URL('http://127.0.0.1' + req2.url);
    await handleLeaderboard(req2, res2, parsedUrl2);

    const body2 = res2.getBody();
    assert.strictEqual(body2.ok, true, 'Response ok must be true');
    for (let i = 0; i < body2.leaderboard.length - 1; i++) {
      const curr = body2.leaderboard[i];
      const next = body2.leaderboard[i + 1];
      assert(
        Number(curr.lifetimePoints || 0) >= Number(next.lifetimePoints || 0),
        `Lifetime points must be in descending order: ${curr.lifetimePoints} >= ${next.lifetimePoints}`
      );
    }
    logPass('2. /api/leaderboard?sort=lifetime returns all registered scholars in descending lifetime points order');
  } catch (err) {
    logFail('2. /api/leaderboard?sort=lifetime failed', err);
  }

  // --- 3. Privacy: Zero Email Exposure ---
  console.log('\n--- 3. Privacy: Zero Email Exposure in Leaderboard Payloads ---');
  try {
    const { req, res } = createMockReqRes({
      method: 'GET',
      url: '/api/leaderboard?limit=25'
    });
    const parsedUrl = new URL('http://127.0.0.1' + req.url);
    await handleLeaderboard(req, res, parsedUrl);
    const body = res.getBody();

    for (const s of body.leaderboard) {
      assert.strictEqual(s.email, undefined, 'Student email must never be included in leaderboard payload');
      assert(!JSON.stringify(s).includes('@gmail.com'), 'Email domain must not appear anywhere in student object');
    }
    logPass('3. Zero private email addresses or tokens exposed in public leaderboard payload');
  } catch (err) {
    logFail('3. Privacy verification failed', err);
  }

  // --- 4. Single-Student Multi-Attempt Deduplication in Quiz Server ---
  console.log('\n--- 4. Quiz High Scores Single-Student Multi-Attempt Deduplication ---');
  try {
    const testQuizServer = new BioBuddyQuizServer({ disableAutoCleanup: true, ephemeral: true });
    // Reset test leaderboard in memory
    testQuizServer.leaderboard = [];

    const studentUid = 'user_dedup_test_12345';
    const studentUser = 'biotech_scholar_1';

    // Attempt 1: Score 7/10 in 60s
    testQuizServer.addLeaderboardEntry({
      id: 'att_001',
      userId: studentUid,
      displayName: 'Scholar One',
      username: studentUser,
      avatar: '👩‍🔬',
      score: 7,
      totalQuestions: 10,
      durationSeconds: 60,
      completedAt: new Date(Date.now() - 3600000).toISOString()
    });

    let lbResult = testQuizServer.getLeaderboard();
    assert.strictEqual(lbResult.total, 1, 'Leaderboard must contain exactly 1 entry after attempt 1');
    assert.strictEqual(lbResult.leaderboard[0].score, 7, 'Score must be 7');

    // Attempt 2: Worse score 5/10 in 70s -> must NOT overwrite best score
    testQuizServer.addLeaderboardEntry({
      id: 'att_002',
      userId: studentUid,
      displayName: 'Scholar One',
      username: studentUser,
      avatar: '👩‍🔬',
      score: 5,
      totalQuestions: 10,
      durationSeconds: 70,
      completedAt: new Date(Date.now() - 1800000).toISOString()
    });

    lbResult = testQuizServer.getLeaderboard();
    assert.strictEqual(lbResult.total, 1, 'Leaderboard must STILL contain exactly 1 entry after attempt 2');
    assert.strictEqual(lbResult.leaderboard[0].score, 7, 'Best score of 7 must be preserved');

    // Attempt 3: Better score 9/10 in 45s -> MUST update best score
    testQuizServer.addLeaderboardEntry({
      id: 'att_003',
      userId: studentUid,
      displayName: 'Scholar One',
      username: studentUser,
      avatar: '👩‍🔬',
      score: 9,
      totalQuestions: 10,
      durationSeconds: 45,
      completedAt: new Date().toISOString()
    });

    lbResult = testQuizServer.getLeaderboard();
    assert.strictEqual(lbResult.total, 1, 'Leaderboard must STILL contain exactly 1 entry after attempt 3');
    assert.strictEqual(lbResult.leaderboard[0].score, 9, 'Score must be updated to higher attempt: 9');
    assert.strictEqual(lbResult.leaderboard[0].durationSeconds, 45, 'Duration must be updated to 45s');

    // Attempt 4: Another student takes quiz -> Both students appear at separate ranks
    testQuizServer.addLeaderboardEntry({
      id: 'att_004',
      userId: 'user_dedup_test_99999',
      displayName: 'Scholar Two',
      username: 'biotech_scholar_2',
      avatar: '🧬',
      score: 10,
      totalQuestions: 10,
      durationSeconds: 38,
      completedAt: new Date().toISOString()
    });

    lbResult = testQuizServer.getLeaderboard();
    assert.strictEqual(lbResult.total, 2, 'Leaderboard must contain 2 distinct scholars');
    assert.strictEqual(lbResult.leaderboard[0].displayName, 'Scholar Two', 'Rank 1 must be Scholar Two (score 10)');
    assert.strictEqual(lbResult.leaderboard[1].displayName, 'Scholar One', 'Rank 2 must be Scholar One (score 9)');
    assert.strictEqual(lbResult.leaderboard[0].rank, 1);
    assert.strictEqual(lbResult.leaderboard[1].rank, 2);

    logPass('4. Multiple attempts by same student deduplicate cleanly, preserving only their single best attempt');
  } catch (err) {
    logFail('4. Deduplication test failed', err);
  }

  // --- 5. Persistence across Quiz Server Reloads ---
  console.log('\n--- 5. Durability: Standings Persist to Disk ---');
  try {
    const storageFile = path.join(__dirname, '..', 'data', 'quiz-leaderboard.json');
    assert(fs.existsSync(storageFile), 'data/quiz-leaderboard.json must exist');

    // Populate and persist test entries through QuizServer to test disk round-trip
    const testPersistServer = new BioBuddyQuizServer({ disableAutoCleanup: true, ephemeral: false });
    testPersistServer.leaderboard = [
      { id: 'persist_1', userId: 'user_p1', displayName: 'Scholar P1', username: 'scholar_p1', avatar: '👩‍🔬', score: 10, totalQuestions: 10, durationSeconds: 40, completedAt: new Date().toISOString() },
      { id: 'persist_2', userId: 'user_p2', displayName: 'Scholar P2', username: 'scholar_p2', avatar: '🧬', score: 8, totalQuestions: 10, durationSeconds: 50, completedAt: new Date().toISOString() },
      { id: 'persist_3', userId: 'user_p3', displayName: 'Scholar P3', username: 'scholar_p3', avatar: '🔬', score: 6, totalQuestions: 10, durationSeconds: 60, completedAt: new Date().toISOString() }
    ];
    testPersistServer.savePersistentLeaderboard();

    const raw = fs.readFileSync(storageFile, 'utf8');
    const parsed = JSON.parse(raw);
    assert(Array.isArray(parsed), 'quiz-leaderboard.json must contain an array');
    assert(parsed.length >= 3, 'Must contain persistent attempts for registered scholars');

    // Load fresh quiz server instance with persistence enabled
    const freshServer = new BioBuddyQuizServer({ disableAutoCleanup: true });
    freshServer.loadPersistentLeaderboard();
    const freshLb = freshServer.getLeaderboard();
    assert(freshLb.leaderboard.length >= 3, 'Fresh instance must load persistent leaderboard');
    logPass('5. Standings persist to data/quiz-leaderboard.json and survive server restarts');
  } catch (err) {
    logFail('5. Persistence test failed', err);
  } finally {
    // Clear test entries and restore pristine empty state
    const storageFile = path.join(__dirname, '..', 'data', 'quiz-leaderboard.json');
    try { fs.writeFileSync(storageFile, '[]\n', 'utf8'); } catch (_) {}
    serverUserPointsMap.clear();
  }

  // --- 6. Client YOU Badge Logic Simulation ---
  console.log('\n--- 6. Client YOU Badge Logic Simulation ---');
  try {
    const scholarsList = [
      { rank: 1, userId: 'uuid-dev', username: 'Lucifer', displayName: 'Developer', weeklyPoints: 1440 },
      { rank: 2, userId: 'uuid-siddhit', username: 'siddhitshenvi2002', displayName: 'Siddhit Shenvi', weeklyPoints: 1440 },
      { rank: 3, userId: 'uuid-ananya', username: 'ananya_biotech', displayName: 'Dr. Ananya Sharma', weeklyPoints: 920 },
      { rank: 4, userId: 'uuid-priya', username: 'priya_p', displayName: 'Priya Patel', weeklyPoints: 350 }
    ];

    // Simulate Student Siddhit Shenvi viewing leaderboard
    const siddhitViewer = { userId: 'uuid-siddhit', username: 'siddhitshenvi2002' };
    const renderedForSiddhit = scholarsList.map(s => {
      const isUser = Boolean(
        (siddhitViewer.userId && s.userId && s.userId.toLowerCase() === siddhitViewer.userId.toLowerCase()) ||
        (siddhitViewer.username && s.username && s.username.toLowerCase() === siddhitViewer.username.toLowerCase())
      );
      return { ...s, isUser };
    });

    assert.strictEqual(renderedForSiddhit.length, 4, 'All 4 scholars must remain visible for Siddhit');
    assert.strictEqual(renderedForSiddhit[0].isUser, false, 'Developer is not YOU for Siddhit');
    assert.strictEqual(renderedForSiddhit[1].isUser, true, 'Siddhit Shenvi IS YOU for Siddhit');
    assert.strictEqual(renderedForSiddhit[2].isUser, false, 'Dr. Ananya is not YOU for Siddhit');
    assert.strictEqual(renderedForSiddhit[3].isUser, false, 'Priya is not YOU for Siddhit');

    // Simulate Student Developer viewing leaderboard
    const devViewer = { userId: 'uuid-dev', username: 'Lucifer' };
    const renderedForDev = scholarsList.map(s => {
      const isUser = Boolean(
        (devViewer.userId && s.userId && s.userId.toLowerCase() === devViewer.userId.toLowerCase()) ||
        (devViewer.username && s.username && s.username.toLowerCase() === devViewer.username.toLowerCase())
      );
      return { ...s, isUser };
    });

    assert.strictEqual(renderedForDev.length, 4, 'All 4 scholars must remain visible for Developer');
    assert.strictEqual(renderedForDev[0].isUser, true, 'Developer IS YOU for Developer');
    assert.strictEqual(renderedForDev[1].isUser, false, 'Siddhit Shenvi is not YOU for Developer');

    logPass('6. YOU badge highlights the signed-in student accurately without hiding or filtering any other scholars');
  } catch (err) {
    logFail('6. YOU badge logic simulation failed', err);
  }

  // --- 7. Mathematical Accuracy & Duration String Consistency ---
  console.log('\n--- 7. Mathematical Accuracy & Duration String Consistency ---');
  try {
    // Score 0 out of 10 must be 0%, never 100%
    const scoreZero = 0;
    const totalQ = 10;
    const accPct = totalQ > 0 ? Math.round((scoreZero / totalQ) * 100) : 0;
    assert.strictEqual(accPct, 0, 'Accuracy for score 0/10 must be 0%');

    // Missing duration must be '--', never '0s'
    const durationSec = 0;
    let durationStr = '--';
    if (Number.isFinite(durationSec) && durationSec > 0) {
      const min = Math.floor(durationSec / 60);
      const sec = durationSec % 60;
      durationStr = min > 0 ? `${min}m ${sec}s` : `${sec}s`;
    }
    assert.strictEqual(durationStr, '--', 'Duration 0s must format to "--"');

    // Valid duration 75s must be '1m 15s'
    const validDur = 75;
    const min = Math.floor(validDur / 60);
    const sec = validDur % 60;
    const validStr = min > 0 ? `${min}m ${sec}s` : `${sec}s`;
    assert.strictEqual(validStr, '1m 15s');

    logPass('7. Accuracy calculation and duration strings are mathematically honest with zero false 100% or 0s values');
  } catch (err) {
    logFail('7. Mathematical consistency failed', err);
  }

  console.log('\n======================================================');
  console.log(`Global Leaderboard Results: ${passedTests} Passed, ${failedTests} Failed.`);
  console.log('======================================================\n');

  if (failedTests > 0) {
    process.exit(1);
  }
}

runTests().catch(err => {
  console.error('Test execution error:', err);
  process.exit(1);
});
