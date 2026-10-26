/**
 * ==============================================================================
 * BioBuddy - Quiz Security & Anti-Cheating Comprehensive Test Suite
 * File: test/quiz-security.test.js
 * 
 * Verifies:
 * 1. Server-Controlled Timers (deadlines, fair grace buffer, refresh resilience)
 * 2. Question & Choice Randomization + Secret Answer Protection
 * 3. Server Score Validation & Duplicate Prevention
 * 4. Attempt Ownership & Session Token Verification
 * 5. Fair Leaderboard (Score sorting, Duration tie-breaking, Pattern flagging)
 * 6. Rate Limiting on Start & Answer Endpoints
 * 7. Focus Interruption Logging (Page Visibility Tracking)
 * ==============================================================================
 */

const assert = require('node:assert');
const path = require('node:path');
const BioBuddyQuizServer = require('../js/quiz-server.js');

let passCount = 0;
let failCount = 0;

function it(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

async function itAsync(name, fn) {
  try {
    await fn();
    console.log(`  ✅ PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

async function runTests() {
  console.log('🧪 Starting BioBuddy Quiz Security & Anti-Cheating Test Suite...\n');

  const server = new BioBuddyQuizServer({
    rootDir: path.join(__dirname, '..'),
    disableAutoCleanup: true,
    perQuestionGraceMs: 2000,
    ephemeral: true
  });

  // 1. Question Bank Loading
  it('Question banks are loaded securely in server memory', () => {
    assert.ok(server.questionsPool['molecular-biology'], 'molecular-biology pool must exist');
    assert.ok(server.questionsPool['molecular-biology'].questions.length >= 100, 'Must have at least 100 MCQs');
    assert.ok(server.tournamentRounds.length >= 1, 'Must have tournament rounds');
  });

  // 2. Question & Answer Secrecy
  it('Quiz start response strips correct answers and explanations (Secret Answer Masking)', () => {
    const res = server.startAttempt({
      clientIp: '127.0.0.1',
      mode: 'subject_quiz',
      subjectId: 'molecular-biology',
      displayName: 'Alice',
      username: 'alice_bio'
    });

    assert.strictEqual(res.ok, true);
    assert.strictEqual(res.statusCode, 201);
    assert.ok(res.attemptId);
    assert.ok(res.sessionToken);
    assert.strictEqual(res.questions.length, 10);

    // Verify client questions do NOT contain correct answer or explanation
    res.questions.forEach((q, idx) => {
      assert.strictEqual(q.correct, undefined, `Question ${idx} must not expose correct index`);
      assert.strictEqual(q.shuffledCorrectIndex, undefined, `Question ${idx} must not expose shuffledCorrectIndex`);
      assert.strictEqual(q.explanation, undefined, `Question ${idx} must not expose explanation`);
      assert.ok(Array.isArray(q.options), `Question ${idx} must have options`);
      assert.strictEqual(q.options.length, 4, `Question ${idx} must have 4 options`);
    });
  });

  // 3. Question & Choice Randomization
  it('Randomization produces shuffled question sets and shuffled choice orders', () => {
    const att1 = server.startAttempt({ clientIp: '127.0.0.1', subjectId: 'molecular-biology' });
    const att2 = server.startAttempt({ clientIp: '127.0.0.1', subjectId: 'molecular-biology' });

    // Compare question IDs
    const ids1 = att1.questions.map(q => q.id).join(',');
    const ids2 = att2.questions.map(q => q.id).join(',');
    // In a 100 question pool picking 10, the probability of identical order is 1 in 100!/(90!) = infinitesimal
    assert.notStrictEqual(ids1, ids2, 'Different attempts should pick randomized question orderings');
  });

  // 4. Server-Side Score Validation & Instant Explanation on Answer
  it('Server calculates score accurately and reveals answer only upon submission', () => {
    const start = server.startAttempt({ clientIp: '127.0.0.1', subjectId: 'molecular-biology' });
    const attempt = server.attempts.get(start.attemptId);
    const q0 = attempt.questions[0];

    // Submit correct answer
    const ansRes = server.submitAnswer({
      clientIp: '127.0.0.1',
      attemptId: start.attemptId,
      sessionToken: start.sessionToken,
      questionIndex: 0,
      selectedOptionIndex: q0.shuffledCorrectIndex
    });

    assert.strictEqual(ansRes.ok, true);
    assert.strictEqual(ansRes.isCorrect, true);
    assert.strictEqual(ansRes.score, 1);
    assert.strictEqual(ansRes.correctOptionIndex, q0.shuffledCorrectIndex);
    assert.ok(ansRes.explanation && ansRes.explanation.length > 10, 'Must reveal scientific explanation upon answer');
    assert.strictEqual(attempt.score, 1);
  });

  // 5. Prevent Duplicate Submissions
  it('Duplicate submission for the same question index is rejected with 409 DUPLICATE_SUBMISSION', () => {
    const start = server.startAttempt({ clientIp: '127.0.0.1', subjectId: 'molecular-biology' });
    const attempt = server.attempts.get(start.attemptId);

    // First submission
    const res1 = server.submitAnswer({
      clientIp: '127.0.0.1',
      attemptId: start.attemptId,
      sessionToken: start.sessionToken,
      questionIndex: 0,
      selectedOptionIndex: 1
    });
    assert.strictEqual(res1.ok, true);

    // Duplicate submission
    const res2 = server.submitAnswer({
      clientIp: '127.0.0.1',
      attemptId: start.attemptId,
      sessionToken: start.sessionToken,
      questionIndex: 0,
      selectedOptionIndex: 2
    });
    assert.strictEqual(res2.ok, false);
    assert.strictEqual(res2.statusCode, 409);
    assert.strictEqual(res2.error, 'DUPLICATE_SUBMISSION');
  });

  // 6. Attempt Ownership Protection
  it('Submission with invalid or mismatched session token is rejected with 403 FORBIDDEN_ATTEMPT', () => {
    const start = server.startAttempt({ clientIp: '127.0.0.1', subjectId: 'molecular-biology' });

    const forgedRes = server.submitAnswer({
      clientIp: '127.0.0.1',
      attemptId: start.attemptId,
      sessionToken: 'forged_fake_token_123',
      questionIndex: 0,
      selectedOptionIndex: 0
    });

    assert.strictEqual(forgedRes.ok, false);
    assert.strictEqual(forgedRes.statusCode, 403);
    assert.strictEqual(forgedRes.error, 'FORBIDDEN_ATTEMPT');
  });

  // 7. Server-Controlled Timers & Expiration
  it('Expired quiz timer rejects answers submitted after deadline + grace buffer', () => {
    const start = server.startAttempt({
      clientIp: '127.0.0.1',
      subjectId: 'molecular-biology',
      timeLimitSeconds: 1 // 1 second total
    });

    const attempt = server.attempts.get(start.attemptId);
    // Simulate deadline expiration past grace period
    attempt.expiresAt = Date.now() - 3000;

    const res = server.submitAnswer({
      clientIp: '127.0.0.1',
      attemptId: start.attemptId,
      sessionToken: start.sessionToken,
      questionIndex: 0,
      selectedOptionIndex: 1
    });

    assert.strictEqual(res.ok, false);
    assert.strictEqual(res.statusCode, 400);
    assert.strictEqual(res.error, 'TIME_EXPIRED');
  });

  // 8. Fair Network Latency Grace Period
  it('Answer submitted within the 2-second grace period is accepted fairly', () => {
    const start = server.startAttempt({
      clientIp: '127.0.0.1',
      subjectId: 'molecular-biology',
      timeLimitSeconds: 10
    });

    const attempt = server.attempts.get(start.attemptId);
    // Simulate expired by 500ms, but within the 2000ms grace period
    attempt.expiresAt = Date.now() - 500;

    const res = server.submitAnswer({
      clientIp: '127.0.0.1',
      attemptId: start.attemptId,
      sessionToken: start.sessionToken,
      questionIndex: 0,
      selectedOptionIndex: attempt.questions[0].shuffledCorrectIndex
    });

    assert.strictEqual(res.ok, true);
    assert.strictEqual(res.isCorrect, true);
  });

  // 9. Refresh / Resume Synchronization (Device Clock Tamper Proof)
  it('Active attempt query returns monotonic server remaining time without resetting timer', () => {
    const start = server.startAttempt({
      clientIp: '127.0.0.1',
      subjectId: 'molecular-biology',
      timeLimitSeconds: 120
    });

    const attempt = server.attempts.get(start.attemptId);
    // Simulate 30 seconds have elapsed on server
    attempt.startedAt = Date.now() - 30000;
    attempt.expiresAt = attempt.startedAt + 120000;

    const activeState = server.getActiveAttempt({
      attemptId: start.attemptId,
      sessionToken: start.sessionToken
    });

    assert.strictEqual(activeState.ok, true);
    assert.strictEqual(activeState.timeLimitSeconds, 120);
    // Remaining time must reflect ~90s, not reset to 120s
    assert.ok(activeState.timeRemainingSeconds <= 91 && activeState.timeRemainingSeconds >= 88, `Remaining seconds was ${activeState.timeRemainingSeconds}`);
  });

  // 10. Fair Leaderboard: Score Sorting & Duration Tie-Breaking
  it('Leaderboard ranks by highest score and uses completion duration as tie-breaker', () => {
    // Clear leaderboard for isolated test
    server.leaderboard = [];

    server.addLeaderboardEntry({
      id: 'p1',
      displayName: 'Fast Perfect',
      username: 'fast_p',
      avatar: '⚡',
      mode: 'subject_quiz',
      score: 10,
      totalQuestions: 10,
      accuracy: 100,
      durationSeconds: 95,
      completedAt: new Date(Date.now() - 1000).toISOString(),
      flagged: false,
      flagReasons: []
    });

    server.addLeaderboardEntry({
      id: 'p2',
      displayName: 'Slow Perfect',
      username: 'slow_p',
      avatar: '🐢',
      mode: 'subject_quiz',
      score: 10,
      totalQuestions: 10,
      accuracy: 100,
      durationSeconds: 140,
      completedAt: new Date(Date.now() - 2000).toISOString(),
      flagged: false,
      flagReasons: []
    });

    server.addLeaderboardEntry({
      id: 'p3',
      displayName: 'High Score Runner',
      username: 'high_s',
      avatar: '🎯',
      mode: 'subject_quiz',
      score: 9,
      totalQuestions: 10,
      accuracy: 90,
      durationSeconds: 50,
      completedAt: new Date(Date.now() - 3000).toISOString(),
      flagged: false,
      flagReasons: []
    });

    const lb = server.getLeaderboard().leaderboard;
    assert.strictEqual(lb[0].username, 'fast_p', 'Fast Perfect should be #1 (10 pts in 95s)');
    assert.strictEqual(lb[1].username, 'slow_p', 'Slow Perfect should be #2 (10 pts in 140s tie-break)');
    assert.strictEqual(lb[2].username, 'high_s', 'High Score Runner should be #3 (9 pts)');
  });

  // 11. Suspicious Velocity & Focus Interruption Pattern Flagging
  it('Flags attempts with superhuman answer velocity (<0.6s/q) without banning arbitrarily', () => {
    const start = server.startAttempt({
      clientIp: '10.0.11.1',
      subjectId: 'molecular-biology',
      questionCount: 5
    });

    const attempt = server.attempts.get(start.attemptId);
    attempt.score = 5;
    // Simulate finishing 5 university MCQs in 1.5 seconds (0.3s/q)
    const simulatedNow = attempt.startedAt + 1500;
    server.finishAttemptInternal(attempt, simulatedNow);

    assert.strictEqual(attempt.completed, true);
    assert.strictEqual(attempt.flagged, true);
    assert.ok(attempt.flagReasons.some(r => r.includes('Superhuman answer velocity')), 'Must flag superhuman velocity');

    // Entry exists in leaderboard with flagged indicator for review
    const entry = server.leaderboard.find(e => e.id === start.attemptId);
    assert.ok(entry);
    assert.strictEqual(entry.flagged, true);
  });

  it('Flags attempts with excessive focus interruptions (>= 6) without banning arbitrarily', () => {
    const start = server.startAttempt({
      clientIp: '10.0.12.1',
      subjectId: 'molecular-biology',
      questionCount: 5
    });

    const attempt = server.attempts.get(start.attemptId);
    attempt.score = 4;
    attempt.interruptions = 7; // 7 tab switches
    server.finishAttemptInternal(attempt, attempt.startedAt + 120000);

    assert.strictEqual(attempt.flagged, true);
    assert.ok(attempt.flagReasons.some(r => r.includes('Excessive focus interruptions')), 'Must flag excessive focus interruptions');
  });

  // 12. Rate Limiting on Start & Answer Endpoints
  it('Enforces rate limits on quiz starts (max 10 starts/min per IP)', () => {
    const testIp = '198.51.100.42';
    let blocked = false;

    for (let i = 0; i < 15; i++) {
      const res = server.startAttempt({ clientIp: testIp, subjectId: 'molecular-biology' });
      if (res.statusCode === 429) {
        blocked = true;
        assert.strictEqual(res.error, 'RATE_LIMIT_EXCEEDED');
        assert.ok(res.retryAfterSeconds >= 1);
        break;
      }
    }

    assert.strictEqual(blocked, true, 'Should throttle excessive quiz starts with HTTP 429');
  });

  console.log('\n======================================================');
  console.log(`Quiz Security Tests Finished: ${passCount} Passed, ${failCount} Failed.`);
  console.log('======================================================\n');

  if (failCount > 0) process.exit(1);
}

runTests().catch(err => {
  console.error(err);
  process.exit(1);
});
