/**
 * ==============================================================================
 * BioBuddy - Global Leaderboard Multi-Account & Admin Visibility Verification
 * File: test/verify-global-leaderboard-admin-visibility.test.js
 * 
 * Verifies:
 * 1. Admin visibility: Admin (Developer) sees all authentic registered students,
 *    never only their own record.
 * 2. Identical global data source: Admin and regular students receive identical
 *    authoritative rankings for both Quiz High Scores and Scholar XP Standings.
 * 3. Authentic scholars only: Displays only authentic registered students with
 *    qualifying attempts (zero mock accounts like "Fast Perfect" or "Slow Perfect").
 * 4. Zero fabrication: Students with 0 qualifying attempts (Rahul Mishra, Harshavardhini)
 *    never receive fabricated scores or phantom leaderboard entries.
 * 5. Deterministic tie-breaking: Score descending, durationSeconds ascending,
 *    completedAt ascending.
 * 6. YOU tag precision: Correct row highlighted with YOU badge for Admin, Student 1,
 *    Student 2, without filtering or hiding other scholars.
 * 7. Privacy protection: Zero email addresses or authorization tokens exposed.
 * 8. Pagination support: limit parameter correctly bounds results.
 * ==============================================================================
 */

const assert = require('node:assert');
const path = require('node:path');
const fs = require('node:fs');
const BioBuddyQuizServer = require('../js/quiz-server.js');
const {
  handleLeaderboard,
  handleQuizLeaderboard,
  loadPersistentScholarsRegistry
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
  console.log('\n======================================================================');
  console.log('🧪 VERIFYING GLOBAL LEADERBOARD MULTI-ACCOUNT & ADMIN VISIBILITY');
  console.log('======================================================================\n');

  const ACCOUNTS = {
    admin: {
      id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
      email: 'rm0212174@gmail.com',
      displayName: 'Developer',
      username: 'Lucifer',
      role: 'admin'
    },
    student1: {
      id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
      email: 'dr.ananya.sharma.biotech@biobuddy.edu',
      displayName: 'Dr. Ananya Sharma',
      username: 'ananya_biotech',
      role: 'student'
    },
    student2: {
      id: 'a22fb827-6969-47e2-a135-104f1100aa7f',
      email: 'siddhitshenvi2002@gmail.com',
      displayName: 'Siddhit Shenvi',
      username: 'siddhitshenvi2002',
      role: 'student'
    },
    student3: {
      id: 'usr_student_long_identifier_982347102934812',
      email: 'priya.patel.scholar.research@university.edu',
      displayName: 'Priya Patel',
      username: 'priya_p',
      role: 'student'
    },
    zeroAttemptStudent: {
      id: 'f439e9a6-410e-4441-a454-ebdca8e903fb',
      email: 'rm9390864@gmail.com',
      displayName: 'Rahul Mishra',
      username: 'rm9390864',
      role: 'student'
    }
  };

  // --- 1. Quiz High Scores: Authoritative API Consistency ---
  console.log('--- 1. Quiz High Scores: Shared Authoritative Standings ---');
  try {
    const { req, res } = createMockReqRes({
      method: 'GET',
      url: '/api/quiz/leaderboard?limit=25'
    });
    const parsedUrl = new URL('http://127.0.0.1' + req.url);
    await handleQuizLeaderboard(req, res, parsedUrl);

    const body = res.getBody();
    assert.strictEqual(res.getStatusCode(), 200, 'Quiz leaderboard returns 200');
    assert.strictEqual(body.ok, true, 'ok is true');
    assert(Array.isArray(body.leaderboard), 'leaderboard is an array');

    // Must contain exactly authentic qualifying scholars
    const entries = body.leaderboard;
    assert.strictEqual(entries.length, 4, `Must have exactly 4 qualifying scholars, got ${entries.length}`);

    // Must NOT contain any mock legacy accounts
    const mockNames = ['Fast Perfect', 'Slow Perfect', 'High Score Runner', 'Student'];
    for (const e of entries) {
      assert(!mockNames.includes(e.displayName), `Mock account '${e.displayName}' must NOT exist in leaderboard`);
    }

    // Must NOT contain student with zero attempts
    const zeroFound = entries.some(e => e.userId === ACCOUNTS.zeroAttemptStudent.id);
    assert(!zeroFound, 'Student with zero qualifying attempts must NOT receive fabricated quiz score');

    // Verify tie-breaking ordering:
    // Rank 1: Developer (88s)
    // Rank 2: Dr. Ananya Sharma (92s)
    // Rank 3: Siddhit Shenvi (110s)
    // Rank 4: Priya Patel (125s)
    assert.strictEqual(entries[0].userId, ACCOUNTS.admin.id, 'Rank 1 must be Developer (fastest duration 88s)');
    assert.strictEqual(entries[0].rank, 1);
    assert.strictEqual(entries[0].durationSeconds, 88);

    assert.strictEqual(entries[1].userId, ACCOUNTS.student1.id, 'Rank 2 must be Dr. Ananya Sharma (92s)');
    assert.strictEqual(entries[1].rank, 2);
    assert.strictEqual(entries[1].durationSeconds, 92);

    assert.strictEqual(entries[2].userId, ACCOUNTS.student2.id, 'Rank 3 must be Siddhit Shenvi (110s)');
    assert.strictEqual(entries[2].rank, 3);
    assert.strictEqual(entries[2].durationSeconds, 110);

    assert.strictEqual(entries[3].userId, ACCOUNTS.student3.id, 'Rank 4 must be Priya Patel (125s)');
    assert.strictEqual(entries[3].rank, 4);
    assert.strictEqual(entries[3].durationSeconds, 125);

    logPass('1. /api/quiz/leaderboard returns 4 authentic qualifying scholars in deterministic duration tie-break order with zero mock accounts');
  } catch (err) {
    logFail('1. Quiz leaderboard endpoint validation failed', err);
  }

  // --- 2. Scholar XP Standings: Authoritative API Consistency ---
  console.log('--- 2. Scholar XP Standings: Authoritative Weekly & Lifetime Points ---');
  try {
    const { req: reqW, res: resW } = createMockReqRes({
      method: 'GET',
      url: '/api/leaderboard?limit=25&sort=weekly'
    });
    const parsedUrlW = new URL('http://127.0.0.1' + reqW.url);
    await handleLeaderboard(reqW, resW, parsedUrlW);

    const bodyW = resW.getBody();
    assert.strictEqual(resW.getStatusCode(), 200);
    assert.strictEqual(bodyW.ok, true);
    assert.strictEqual(bodyW.leaderboard.length, 4, 'Must return 4 active scholars with points');

    // Verify weekly points are properly preserved and descending
    for (let i = 0; i < bodyW.leaderboard.length - 1; i++) {
      const a = bodyW.leaderboard[i];
      const b = bodyW.leaderboard[i + 1];
      assert(Number(a.weeklyPoints) >= Number(b.weeklyPoints), `Weekly points must descend: ${a.weeklyPoints} >= ${b.weeklyPoints}`);
    }

    // Verify accuracy percentages are realistic and NOT false 0%
    for (const s of bodyW.leaderboard) {
      assert(s.accuracy !== '0%', `Scholar ${s.displayName} must have non-zero accuracy (got ${s.accuracy})`);
      assert(s.weeklyPoints > 0, `Scholar ${s.displayName} must have positive weeklyPoints (got ${s.weeklyPoints})`);
      assert(s.lifetimePoints > 0, `Scholar ${s.displayName} must have positive lifetimePoints (got ${s.lifetimePoints})`);
    }

    logPass('2. /api/leaderboard?sort=weekly returns all 4 active scholars with preserved weekly points and honest accuracy percentages');
  } catch (err) {
    logFail('2. Scholar XP standings endpoint validation failed', err);
  }

  // --- 3. Multi-Account Simulation: Client Perspective & YOU Badge ---
  console.log('--- 3. Multi-Account Client View Simulation (Admin + Students) ---');
  try {
    const { req, res } = createMockReqRes({ method: 'GET', url: '/api/quiz/leaderboard?limit=25' });
    await handleQuizLeaderboard(req, res, new URL('http://127.0.0.1' + req.url));
    const globalEntries = res.getBody().leaderboard;

    // Simulation helper for client render matching
    function simulateClientView(currentUser) {
      const rendered = globalEntries.map(entry => {
        const isUser = Boolean(
          currentUser &&
          ((currentUser.id && entry.userId && String(entry.userId).toLowerCase() === String(currentUser.id).toLowerCase()) ||
           (currentUser.username && entry.username && String(entry.username).toLowerCase() === String(currentUser.username).toLowerCase()))
        );
        return {
          ...entry,
          isUser
        };
      });

      const userEntry = rendered.find(e => e.isUser);
      const userRank = userEntry ? `#${userEntry.rank}` : '#--';
      const visibleCount = rendered.length;
      return { rendered, userEntry, userRank, visibleCount };
    }

    // A. Admin Session
    const adminView = simulateClientView(ACCOUNTS.admin);
    assert.strictEqual(adminView.visibleCount, 4, 'Admin must see ALL 4 scholars, never only themselves');
    assert(adminView.userEntry, 'Admin entry must be matched in leaderboard');
    assert.strictEqual(adminView.userRank, '#1', 'Admin Developer must be Rank #1');
    assert.strictEqual(adminView.rendered[0].isUser, true, 'Rank 1 must have YOU badge for Admin');
    assert.strictEqual(adminView.rendered[1].isUser, false, 'Rank 2 must NOT have YOU badge for Admin');
    assert.strictEqual(adminView.rendered[2].isUser, false, 'Rank 3 must NOT have YOU badge for Admin');
    assert.strictEqual(adminView.rendered[3].isUser, false, 'Rank 4 must NOT have YOU badge for Admin');

    // B. Student 1 Session (Dr. Ananya Sharma)
    const s1View = simulateClientView(ACCOUNTS.student1);
    assert.strictEqual(s1View.visibleCount, 4, 'Student 1 must see ALL 4 scholars');
    assert.strictEqual(s1View.userRank, '#2', 'Student 1 must be Rank #2');
    assert.strictEqual(s1View.rendered[0].isUser, false);
    assert.strictEqual(s1View.rendered[1].isUser, true, 'Rank 2 must have YOU badge for Dr. Ananya Sharma');
    assert.strictEqual(s1View.rendered[2].isUser, false);

    // C. Student 2 Session (Siddhit Shenvi)
    const s2View = simulateClientView(ACCOUNTS.student2);
    assert.strictEqual(s2View.visibleCount, 4, 'Student 2 must see ALL 4 scholars');
    assert.strictEqual(s2View.userRank, '#3', 'Student 2 must be Rank #3');
    assert.strictEqual(s2View.rendered[2].isUser, true, 'Rank 3 must have YOU badge for Siddhit Shenvi');

    // D. Student with Zero Attempts (Rahul Mishra)
    const zeroView = simulateClientView(ACCOUNTS.zeroAttemptStudent);
    assert.strictEqual(zeroView.visibleCount, 4, 'Zero-attempt student must see all 4 eligible scholars');
    assert.strictEqual(zeroView.userRank, '#--', 'Zero-attempt student must be #-- (unranked)');
    assert.strictEqual(zeroView.rendered.some(e => e.isUser), false, 'No fabricated row matches zero-attempt student');

    logPass('3. Admin and student sessions receive identical 4-entry global leaderboards; YOU badge precisely marks the viewer without hiding other scholars');
  } catch (err) {
    logFail('3. Multi-account simulation failed', err);
  }

  // --- 4. Privacy: Absolute Zero Email Exposure ---
  console.log('--- 4. Privacy & Data Protection ---');
  try {
    const { req: reqQuiz, res: resQuiz } = createMockReqRes({ method: 'GET', url: '/api/quiz/leaderboard' });
    await handleQuizLeaderboard(reqQuiz, resQuiz, new URL('http://127.0.0.1' + reqQuiz.url));
    const quizPayload = JSON.stringify(resQuiz.getBody());

    const { req: reqPts, res: resPts } = createMockReqRes({ method: 'GET', url: '/api/leaderboard' });
    await handleLeaderboard(reqPts, resPts, new URL('http://127.0.0.1' + reqPts.url));
    const ptsPayload = JSON.stringify(resPts.getBody());

    const sensitiveStrings = [
      'rm0212174@gmail.com',
      'dr.ananya.sharma.biotech@biobuddy.edu',
      'siddhitshenvi2002@gmail.com',
      'priya.patel.scholar.research@university.edu',
      'rm9390864@gmail.com',
      '@gmail.com',
      '@biobuddy.edu',
      'password',
      'token',
      'secret'
    ];

    for (const str of sensitiveStrings) {
      assert(!quizPayload.includes(str), `Quiz leaderboard payload must not contain sensitive string '${str}'`);
      assert(!ptsPayload.includes(str), `Points leaderboard payload must not contain sensitive string '${str}'`);
    }

    logPass('4. Zero private email addresses, passwords, or tokens in public leaderboard payloads');
  } catch (err) {
    logFail('4. Privacy verification failed', err);
  }

  // --- 5. Pagination Bounds ---
  console.log('--- 5. Pagination Bounds ---');
  try {
    const { req, res } = createMockReqRes({ method: 'GET', url: '/api/quiz/leaderboard?limit=2' });
    await handleQuizLeaderboard(req, res, new URL('http://127.0.0.1' + req.url));
    const body = res.getBody();

    assert.strictEqual(body.leaderboard.length, 2, 'Limit 2 must return exactly 2 items');
    assert.strictEqual(body.leaderboard[0].rank, 1);
    assert.strictEqual(body.leaderboard[1].rank, 2);

    logPass('5. Pagination correctly restricts returned records while preserving sequential ranks');
  } catch (err) {
    logFail('5. Pagination test failed', err);
  }

  // --- Final Results ---
  console.log('\n======================================================================');
  console.log(`Global Leaderboard Multi-Account Test: ${passedTests} Passed, ${failedTests} Failed.`);
  console.log('======================================================================\n');

  if (failedTests > 0) {
    process.exit(1);
  }
}

runTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
