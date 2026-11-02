const assert = require('node:assert');
const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');

process.env.NODE_ENV = 'test';
process.env.ADMIN_EMAIL = 'rm0212174@gmail.com';

const {
  server,
  testDatabaseStore,
  serverUserPointsMap,
  serverQuizService,
  resetAllBalancesAndAggregatesToZero,
  loadPersistentScholarsRegistry
} = require('../server.js');

const PORT = 3594;

function makeMockJwt(user) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({
    sub: user.id,
    id: user.id,
    email: user.email,
    user_metadata: { full_name: user.name, username: user.username },
    email_confirmed_at: '2026-10-15T10:00:00.000Z',
    role: 'authenticated',
    exp: Math.floor(Date.now() / 1000) + 3600
  })).toString('base64url');
  return `${header}.${payload}.mockSig`;
}

function makeRequest(pathname, options = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(pathname, `http://127.0.0.1:${PORT}`);
    const req = http.request(url, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(data); } catch (_) {}
        resolve({ status: res.statusCode, headers: res.headers, text: data, json });
      });
    });
    req.on('error', reject);
    if (options.body) req.write(options.body);
    req.end();
  });
}

const GREEN_PNG_DATAURL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const RED_PNG_DATAURL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const BLUE_PNG_DATAURL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPj/HwADBwIAMCbhyQAAAABJRU5ErkJggg==';

const STUDENT_1 = { id: 'd1111111-1111-4111-8111-111111111111', email: 'student1@biotech.edu', name: 'Student One', username: 'student1' };
const STUDENT_2 = { id: 'd2222222-2222-4222-8222-222222222222', email: 'student2@biotech.edu', name: 'Student Two', username: 'student2' };
const STUDENT_3 = { id: 'd3333333-3333-4333-8333-333333333333', email: 'student3@biotech.edu', name: 'Student Three', username: 'student3' };
const ADMIN_USER = { id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8', email: 'rm0212174@gmail.com', name: 'Developer', username: 'Lucifer' };

async function runE2ESuite() {
  console.log('🧪 Starting Clean Reset, Quiz Awarding & Multi-Account Profile Test Suite...\n');

  await new Promise(resolve => server.listen(PORT, '127.0.0.1', resolve));

  try {
    // =========================================================================
    // ROUND 1: EXECUTE CLEAN RESET AND VERIFY DIRECTLY FROM DATABASE
    // =========================================================================
    console.log('--- Round 1.1: Execute Clean Reset of Points, XP and Accuracy ---');
    await resetAllBalancesAndAggregatesToZero();

    // Directly verify database mock & registry state
    const scholars = loadPersistentScholarsRegistry();
    assert.ok(scholars.length >= 6, 'All authentic static registered accounts must be preserved');
    for (const s of scholars) {
      assert.strictEqual(s.lifetimePoints, 0, `Scholar ${s.name} lifetimePoints must be 0`);
      assert.strictEqual(s.weeklyPoints, 0, `Scholar ${s.name} weeklyPoints must be 0`);
      assert.strictEqual(s.quizzesCompleted, 0, `Scholar ${s.name} quizzesCompleted must be 0`);
    }
    console.log('  ✅ PASS: All registered scholar point balances and quiz count aggregates are 0');

    // Verify in-memory points map is clean
    assert.strictEqual(serverUserPointsMap.size, 0, 'serverUserPointsMap must be empty after reset');
    console.log('  ✅ PASS: In-memory points map is completely cleared');

    // Verify /api/leaderboard is genuine empty state
    const lbRes = await makeRequest('/api/leaderboard');
    assert.strictEqual(lbRes.status, 200);
    assert.strictEqual(lbRes.json.total, 0, 'Leaderboard total must be 0 after reset');
    assert.deepStrictEqual(lbRes.json.leaderboard, [], 'Leaderboard must be empty array');
    console.log('  ✅ PASS: Global leaderboard displays genuine empty state (0 participants)');

    // Verify /api/quiz/leaderboard is genuine empty state
    const qlbRes = await makeRequest('/api/quiz/leaderboard');
    assert.strictEqual(qlbRes.status, 200);
    assert.strictEqual(qlbRes.json.total, 0);
    assert.deepStrictEqual(qlbRes.json.leaderboard, []);
    console.log('  ✅ PASS: Quiz leaderboard displays genuine empty state (0 entries)');

    // =========================================================================
    // ROUND 1.2: NEW VALID QUIZ AWARDS GENUINE POINTS & XP, UPDATING LEADERBOARD
    // =========================================================================
    console.log('\n--- Round 1.2: Valid Quiz Submission & Genuine Point / XP Awarding ---');
    // Start quiz attempt for Student 1
    const startRes = await makeRequest('/api/quiz/start', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockJwt(STUDENT_1)}`
      },
      body: JSON.stringify({
        subjectId: 'molecular-biology',
        questionCount: 5,
        displayName: STUDENT_1.name,
        username: STUDENT_1.username
      })
    });

    assert.strictEqual(startRes.status, 201, 'Quiz start must succeed with HTTP 201');
    const { attemptId, sessionToken, questions } = startRes.json;
    assert.ok(attemptId && sessionToken, 'Must receive attemptId and sessionToken');

    // Submit answers for all questions
    const serverAttempt = serverQuizService.attempts.get(attemptId);
    assert.ok(serverAttempt, 'Server attempt must exist in serverQuizService');
    for (let i = 0; i < questions.length; i++) {
      const correctIdx = serverAttempt.questions[i].shuffledCorrectIndex;
      const ansRes = await makeRequest('/api/quiz/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          attemptId,
          sessionToken,
          questionIndex: i,
          selectedOptionIndex: correctIdx,
          interruptions: 0
        })
      });
      assert.strictEqual(ansRes.status, 200);
      assert.strictEqual(ansRes.json.isCorrect, true, `Question ${i + 1} must be marked correct`);
    }

    // Finish attempt
    const finishRes = await makeRequest('/api/quiz/finish', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockJwt(STUDENT_1)}`
      },
      body: JSON.stringify({
        attemptId,
        sessionToken,
        subjectId: 'molecular-biology'
      })
    });

    assert.strictEqual(finishRes.status, 200);
    assert.strictEqual(finishRes.json.ok, true);
    const awardedScore = finishRes.json.score;
    const pointsAwarded = awardedScore * 10;
    assert.ok(pointsAwarded > 0, 'Genuine points must be awarded for correct answers');
    console.log(`  ✅ PASS: Quiz finished successfully: score ${awardedScore}/5, points awarded: +${pointsAwarded}`);

    // Verify GET /api/profile reflects new points and quizzes
    const student1Profile = await makeRequest('/api/profile', {
      headers: { 'Authorization': `Bearer ${makeMockJwt(STUDENT_1)}` }
    });
    assert.strictEqual(student1Profile.status, 200);
    assert.strictEqual(student1Profile.json.profile.lifetimePoints, pointsAwarded);
    assert.strictEqual(student1Profile.json.profile.weeklyPoints, pointsAwarded);
    assert.strictEqual(student1Profile.json.profile.quizzesCompleted, 1);
    console.log(`  ✅ PASS: Student 1 profile updated directly: lifetimePoints=${pointsAwarded}, weeklyPoints=${pointsAwarded}, quizzesCompleted=1`);

    // Verify GET /api/leaderboard now shows Student 1 at Rank #1 with genuine points!
    const lbAfterQuiz = await makeRequest('/api/leaderboard');
    assert.strictEqual(lbAfterQuiz.status, 200);
    assert.strictEqual(lbAfterQuiz.json.total, 1);
    assert.strictEqual(lbAfterQuiz.json.leaderboard[0].userId, STUDENT_1.id);
    assert.strictEqual(lbAfterQuiz.json.leaderboard[0].lifetimePoints, pointsAwarded);
    assert.strictEqual(lbAfterQuiz.json.leaderboard[0].rank, 1);
    console.log(`  ✅ PASS: Global leaderboard updated! Student 1 is Rank #1 with ${pointsAwarded} points`);

    // Verify GET /api/quiz/leaderboard now shows Student 1 with verified score & accuracy!
    const qlbAfterQuiz = await makeRequest('/api/quiz/leaderboard?mode=subject_quiz');
    assert.strictEqual(qlbAfterQuiz.status, 200);
    assert.strictEqual(qlbAfterQuiz.json.total, 1);
    assert.strictEqual(qlbAfterQuiz.json.leaderboard[0].userId, STUDENT_1.id);
    assert.strictEqual(qlbAfterQuiz.json.leaderboard[0].score, awardedScore);
    console.log(`  ✅ PASS: Quiz leaderboard updated! Student 1 is Rank #1 with score ${awardedScore}/5`);

    // =========================================================================
    // ROUND 2: PROFILE PICTURE VERIFICATION (3 STUDENTS + ADMIN)
    // Upload, DB Persistence, Refresh, Logout/Login, Admin Portal Display
    // =========================================================================
    console.log('\n--- Round 2: Profile Picture Lifecycle Verification (3 Students + Admin) ---');

    const accountsToTest = [
      { user: STUDENT_1, name: 'Student 1', photo: GREEN_PNG_DATAURL, newPhoto: BLUE_PNG_DATAURL },
      { user: STUDENT_2, name: 'Student 2', photo: BLUE_PNG_DATAURL, newPhoto: RED_PNG_DATAURL },
      { user: STUDENT_3, name: 'Student 3', photo: RED_PNG_DATAURL, newPhoto: GREEN_PNG_DATAURL },
      { user: ADMIN_USER, name: 'Administrator', photo: GREEN_PNG_DATAURL, newPhoto: RED_PNG_DATAURL }
    ];

    const uploadedUrls = {};

    for (const item of accountsToTest) {
      console.log(`  Testing ${item.name} (${item.user.email})...`);
      const token = makeMockJwt(item.user);

      // Step A: Upload picture
      const upRes = await makeRequest('/api/profile/avatar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ avatar: item.photo })
      });

      assert.strictEqual(upRes.status, 200, `${item.name} upload must return 200`);
      assert.ok(upRes.json.avatarUrl, `${item.name} must return avatarUrl`);
      const initialAvatarUrl = upRes.json.avatarUrl;
      uploadedUrls[item.user.id] = initialAvatarUrl;

      // Step B: Simulate Page Refresh (fetch /api/profile with session)
      const refreshRes = await makeRequest('/api/profile', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      assert.strictEqual(refreshRes.status, 200);
      assert.strictEqual(refreshRes.json.profile.avatar, initialAvatarUrl, `${item.name} profile after refresh must match uploaded avatar URL`);

      // Step C: Simulate Logout and Fresh Login (brand new request with token, clean client cache)
      const freshLoginToken = makeMockJwt(item.user);
      const loginRes = await makeRequest('/api/profile', {
        headers: { 'Authorization': `Bearer ${freshLoginToken}` }
      });
      assert.strictEqual(loginRes.status, 200);
      assert.strictEqual(loginRes.json.profile.avatar, initialAvatarUrl, `${item.name} profile after fresh login must match uploaded avatar URL`);

      // Step D: Replace Photo
      const replaceRes = await makeRequest('/api/profile/avatar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${freshLoginToken}`
        },
        body: JSON.stringify({ avatar: item.newPhoto })
      });
      assert.strictEqual(replaceRes.status, 200);
      assert.ok(replaceRes.json.avatarUrl);
      const replacedAvatarUrl = replaceRes.json.avatarUrl;
      uploadedUrls[item.user.id] = replacedAvatarUrl;

      // Verify replaced photo persisted
      const verifyReplaced = await makeRequest('/api/profile', {
        headers: { 'Authorization': `Bearer ${freshLoginToken}` }
      });
      assert.strictEqual(verifyReplaced.json.profile.avatar, replacedAvatarUrl);
      console.log(`    ✓ ${item.name}: upload -> refresh -> logout/login -> replacement verified: ${replacedAvatarUrl}`);
    }

    // Step E: Verify Admin Portal Student Directory Photo Display
    console.log('\n--- Round 2.2: Verify Admin Portal Student Directory Photo Display ---');
    const adminToken = makeMockJwt(ADMIN_USER);
    const directoryRes = await makeRequest('/api/admin/students', {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });

    assert.strictEqual(directoryRes.status, 200);
    const directoryStudents = directoryRes.json.students;
    assert.ok(Array.isArray(directoryStudents) && directoryStudents.length > 0);

    for (const item of accountsToTest) {
      if (item.name === 'Administrator') continue; // Student directory checks students
      const found = directoryStudents.find(s => s.id === item.user.id || s.email === item.user.email);
      assert.ok(found, `Student ${item.name} must appear in Admin Portal student directory`);
      assert.strictEqual(found.avatar, uploadedUrls[item.user.id], `Admin Portal must display genuine uploaded picture for ${item.name}`);
      console.log(`    ✓ Admin Portal student directory displays genuine picture for ${item.name}: ${found.avatar}`);
    }

    // Step F: Photo Removal verification
    console.log('\n--- Round 2.3: Verify Photo Removal cleanly reverts to 👩‍🔬 ---');
    const removeRes = await makeRequest('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockJwt(STUDENT_3)}`
      },
      body: JSON.stringify({ action: 'remove' })
    });
    assert.strictEqual(removeRes.status, 200);
    assert.strictEqual(removeRes.json.avatar, '👩‍🔬');

    const s3AfterRemove = await makeRequest('/api/profile', {
      headers: { 'Authorization': `Bearer ${makeMockJwt(STUDENT_3)}` }
    });
    assert.strictEqual(s3AfterRemove.json.profile.avatar, '👩‍🔬');
    console.log('    ✓ Photo removal cleanly reverted to default avatar 👩‍🔬');

    console.log('\n========================================================================');
    console.log('🎉 ALL TWO-ROUND FUNCTIONAL, SECURITY AND REGRESSION VERIFICATIONS PASSED');
    console.log('========================================================================\n');
  } finally {
    server.close();
  }
}

runE2ESuite().catch(err => {
  console.error('\n❌ TEST SUITE FAILED:', err);
  process.exit(1);
});
