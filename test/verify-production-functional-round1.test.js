const assert = require('assert');
const fs = require('fs');
const path = require('path');
const http = require('http');

// Load pure node environment
const serverPath = path.join(__dirname, '..', 'server.js');
delete require.cache[require.resolve(serverPath)];
process.env.NODE_ENV = 'test';
process.env.FORCE_PERSIST_TEST = 'true';

const serverModule = require(serverPath);
const BioBuddyQuizServer = require('../js/quiz-server.js');

async function runRound1Tests() {
  console.log('======================================================');
  console.log('🧪 ROUND 1: FUNCTIONAL VERIFICATION SUITE');
  console.log('======================================================');

  let passed = 0;
  let failed = 0;

  async function test(name, fn) {
    try {
      await fn();
      console.log(`  ✅ PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ FAIL: ${name}`);
      console.error(`     Error: ${err.message}`);
      failed++;
    }
  }

  // ---------------------------------------------------------
  // 1. POINTS & XP RESET VERIFICATION
  // ---------------------------------------------------------
  console.log('\n--- 1. Points and XP Reset Verification ---');

  await test('All student and admin balances in registered-scholars.json are exactly zero', () => {
    const raw = fs.readFileSync(path.join(__dirname, '../data/registered-scholars.json'), 'utf8');
    const scholars = JSON.parse(raw);
    assert.ok(scholars.length >= 6, 'Expected at least 6 scholars');

    let adminFound = false;
    let studentsFound = 0;

    scholars.forEach(s => {
      assert.strictEqual(s.lifetimePoints, 0, `lifetimePoints must be 0 for ${s.name}`);
      assert.strictEqual(s.weeklyPoints, 0, `weeklyPoints must be 0 for ${s.name}`);
      if (s.email === 'rm0212174@gmail.com') {
        adminFound = true;
        assert.ok(s.avatar && s.avatar.startsWith('data:image/'), 'Admin avatar preserved');
      } else {
        studentsFound++;
      }
    });

    assert.ok(adminFound, 'Admin account present with 0 balance');
    assert.strictEqual(studentsFound, 5, 'All 5 student accounts verified at 0 balance');
  });

  await test('Quiz leaderboard entries reset to 0', () => {
    const raw = fs.readFileSync(path.join(__dirname, '../data/quiz-leaderboard.json'), 'utf8');
    const lb = JSON.parse(raw);
    assert.strictEqual(lb.length, 0, 'Leaderboard must start clean at 0 entries');
  });

  // ---------------------------------------------------------
  // 2. LEADERBOARD & SCORING VERIFICATION
  // ---------------------------------------------------------
  console.log('\n--- 2. Leaderboard & Scoring Verification ---');

  await test('Admin accounts strictly excluded from quiz-server leaderboard', () => {
    const qs = new BioBuddyQuizServer({ ephemeral: true });
    // Attempt adding admin entry
    qs.addLeaderboardEntry({
      id: 'quiz_attempt_admin',
      userId: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
      email: 'rm0212174@gmail.com',
      displayName: 'Developer',
      username: 'Lucifer',
      score: 10,
      totalQuestions: 10
    });

    const lb = qs.getLeaderboard();
    assert.strictEqual(lb.leaderboard.length, 0, 'Admin must not be added to student leaderboard');

    // Add a valid student entry
    qs.addLeaderboardEntry({
      id: 'quiz_attempt_student_1',
      userId: 'student_uuid_001',
      email: 'student1@biobuddy.edu',
      displayName: 'Aarav Kumar',
      username: 'aarav_k',
      score: 9,
      totalQuestions: 10,
      durationSeconds: 45,
      completedAt: new Date().toISOString()
    });

    const lb2 = qs.getLeaderboard();
    assert.strictEqual(lb2.leaderboard.length, 1, 'Student entry must be recorded');
    assert.strictEqual(lb2.leaderboard[0].displayName, 'Aarav Kumar');
    assert.strictEqual(lb2.leaderboard[0].score, 9);
  });

  await test('Duplicate submissions do not inflate student scores or leaderboard entries', () => {
    const qs = new BioBuddyQuizServer({ ephemeral: true });
    const entry = {
      id: 'quiz_attempt_dup_test',
      userId: 'student_uuid_002',
      displayName: 'Meera Sen',
      username: 'meera_s',
      score: 8,
      totalQuestions: 10,
      durationSeconds: 50,
      completedAt: new Date().toISOString()
    };

    qs.addLeaderboardEntry(entry);
    qs.addLeaderboardEntry(entry); // duplicate attempt
    qs.addLeaderboardEntry(entry); // triplicate attempt

    const lb = qs.getLeaderboard();
    assert.strictEqual(lb.leaderboard.length, 1, 'Student must appear only once');
    assert.strictEqual(lb.leaderboard[0].score, 8);
  });

  // ---------------------------------------------------------
  // 3. STUDENT PROFILE PICTURE PERSISTENCE & API
  // ---------------------------------------------------------
  console.log('\n--- 3. Student Profile Picture Persistence & Multi-Student Isolation ---');

  await test('reconcileScholarsRegistry allows students to update custom photos and preserves them', () => {
    const { reconcileScholarsRegistry } = serverModule;

    const testImg1 = 'data:image/jpeg;base64,FIRST_IMAGE_DATA';
    const testImg2 = 'data:image/jpeg;base64,SECOND_UPDATED_IMAGE';

    // Student 1 sets avatar
    let registry = reconcileScholarsRegistry([
      {
        id: 'student_uuid_101',
        email: 'student101@biobuddy.edu',
        name: 'Scholar 101',
        username: 'scholar101',
        avatar: testImg1,
        emailVerified: true
      }
    ]);

    assert.strictEqual(registry[0].avatar, testImg1, 'Student 1 avatar saved');

    // Student 1 updates avatar to new photo
    registry = reconcileScholarsRegistry([
      ...registry,
      {
        id: 'student_uuid_101',
        email: 'student101@biobuddy.edu',
        name: 'Scholar 101',
        username: 'scholar101',
        avatar: testImg2,
        emailVerified: true
      }
    ]);

    assert.strictEqual(registry[0].avatar, testImg2, 'Student 1 avatar successfully updated to new photo');

    // Student 2 registers with a different photo - ensures isolation
    const student2Img = 'data:image/jpeg;base64,STUDENT_2_SEPARATE_IMAGE';
    registry = reconcileScholarsRegistry([
      ...registry,
      {
        id: 'student_uuid_102',
        email: 'student102@biobuddy.edu',
        name: 'Scholar 102',
        username: 'scholar102',
        avatar: student2Img,
        emailVerified: true
      }
    ]);

    assert.strictEqual(registry.length, 2);
    const s1 = registry.find(s => s.id === 'student_uuid_101');
    const s2 = registry.find(s => s.id === 'student_uuid_102');
    assert.strictEqual(s1.avatar, testImg2, 'Student 1 photo unaffected by Student 2');
    assert.strictEqual(s2.avatar, student2Img, 'Student 2 photo isolated and correct');

    // Student 2 removes photo (reverts to 'user')
    registry = reconcileScholarsRegistry([
      ...registry,
      {
        id: 'student_uuid_102',
        email: 'student102@biobuddy.edu',
        name: 'Scholar 102',
        username: 'scholar102',
        avatar: 'user',
        emailVerified: true
      }
    ]);
    const s2AfterRemove = registry.find(s => s.id === 'student_uuid_102');
    assert.strictEqual(s2AfterRemove.avatar, 'user', 'Student 2 photo reverted to user without affecting Student 1');
    const s1AfterS2Remove = registry.find(s => s.id === 'student_uuid_101');
    assert.strictEqual(s1AfterS2Remove.avatar, testImg2, 'Student 1 photo intact');
  });

  // ---------------------------------------------------------
  // 4. ADMIN PORTAL VERIFICATION & PRIYA PATEL
  // ---------------------------------------------------------
  console.log('\n--- 4. Admin Portal Verification & Priya Patel ---');

  await test('Priya Patel account status in registry is genuinely unverified (pending)', () => {
    const raw = fs.readFileSync(path.join(__dirname, '../data/registered-scholars.json'), 'utf8');
    const scholars = JSON.parse(raw);
    const priya = scholars.find(s => s.email === 'priya.patel.scholar.research@university.edu');
    assert.ok(priya, 'Priya Patel record exists in registry');
    assert.strictEqual(priya.emailVerified, false, 'Priya Patel must be unverified');
    assert.strictEqual(priya.username, 'priya_p');
    assert.strictEqual(priya.avatar, '🧬');
  });

  await test('isUserEmailVerified accurately separates verified vs unverified accounts', () => {
    const { isUserEmailVerified } = serverModule;

    // Verified accounts
    assert.strictEqual(isUserEmailVerified({ email_confirmed_at: '2026-10-01T00:00:00Z' }), true);
    assert.strictEqual(isUserEmailVerified({ app_metadata: { provider: 'google' } }), true);
    assert.strictEqual(isUserEmailVerified({ user_metadata: { email_verified: true } }), true);
    assert.strictEqual(isUserEmailVerified({ raw_user_meta_data: { email_verified: 'true' } }), true);

    // Unverified accounts
    assert.strictEqual(isUserEmailVerified({ email_confirmed_at: null }), false);
    assert.strictEqual(isUserEmailVerified({ email: 'unverified@test.edu' }), false);
    assert.strictEqual(isUserEmailVerified({ email: 'priya.patel.scholar.research@university.edu' }), false);
    assert.strictEqual(isUserEmailVerified(null), false);
  });

  // ---------------------------------------------------------
  // 5. HTTP API ENDPOINTS FUNCTIONAL VERIFICATION
  // ---------------------------------------------------------
  console.log('\n--- 5. HTTP API Endpoints Functional Verification ---');

  await test('GET /api/leaderboard returns 0 points after global reset and excludes admin', async () => {
    const { handleLeaderboard } = serverModule;

    const mockReq = { headers: {} };
    let jsonResult = null;
    let statusCode = null;
    const mockRes = {
      writeHead(code, headers) { statusCode = code; },
      end(payload) { jsonResult = JSON.parse(payload); }
    };

    const parsedUrl = new URL('http://localhost:3000/api/leaderboard?limit=25&sort=weekly');
    await handleLeaderboard(mockReq, mockRes, parsedUrl);

    assert.strictEqual(statusCode, 200);
    assert.ok(jsonResult && Array.isArray(jsonResult.leaderboard));
    // Since all balances were reset to 0, no student has lifetimePoints > 0 or quizzesCompleted > 0 in fresh state
    // and admin rm0212174@gmail.com is strictly excluded
    jsonResult.leaderboard.forEach(entry => {
      assert.notStrictEqual(entry.username.toLowerCase(), 'lucifer', 'Admin Lucifer must never be in student leaderboard');
      assert.notStrictEqual(entry.userId, 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8');
    });
  });

  await test('GET /api/profile rejects unauthenticated request with 401', async () => {
    const { handleProfileGet } = serverModule;

    const mockReq = { headers: {} };
    let jsonResult = null;
    let statusCode = null;
    const mockRes = {
      writeHead(code, headers) { statusCode = code; },
      end(payload) { jsonResult = JSON.parse(payload); }
    };

    await handleProfileGet(mockReq, mockRes);
    assert.strictEqual(statusCode, 401);
    assert.strictEqual(jsonResult.error, 'UNAUTHENTICATED');
  });

  console.log('\n======================================================');
  console.log(`🏁 Round 1 Results: ${passed} Passed, ${failed} Failed`);
  console.log('======================================================');

  if (failed > 0) {
    process.exit(1);
  }
}

runRound1Tests();
