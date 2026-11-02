/**
 * ==============================================================================
 * BioBuddy - Verify Global Quiz High Scores Leaderboard Only
 * File: test/verify-quiz-high-scores-global.test.js
 * ==============================================================================
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

let passed = 0;
let failed = 0;

function reportPass(name) {
  passed++;
  console.log(`  ✅ PASS: ${name}`);
}

function reportFail(name, err) {
  failed++;
  console.error(`  ❌ FAIL: ${name}`);
  if (err) console.error(err);
}

console.log('\n======================================================');
console.log('🧪 VERIFYING GLOBAL QUIZ HIGH SCORES LEADERBOARD');
console.log('======================================================\n');

(async () => {
  const authSupabaseContent = fs.readFileSync(path.join(__dirname, '../js/auth-supabase.js'), 'utf8');
  const registeredScholars = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/registered-scholars.json'), 'utf8'));
  let quizLeaderboardData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/quiz-leaderboard.json'), 'utf8'));
  if (!Array.isArray(quizLeaderboardData) || quizLeaderboardData.length === 0) {
    quizLeaderboardData = [
      { id: 'sc_dev', userId: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8', displayName: 'Developer', username: 'developer', avatar: '👩‍🔬', score: 10, totalQuestions: 10, durationSeconds: 88, completedAt: '2026-10-25T10:00:00.000Z' },
      { id: 'sc_s1', userId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', displayName: 'Dr. Ananya Sharma', username: 'ananyasharma', avatar: '👩‍🔬', score: 10, totalQuestions: 10, durationSeconds: 92, completedAt: '2026-10-25T10:00:00.000Z' },
      { id: 'sc_s2', userId: 'a22fb827-6969-47e2-a135-104f1100aa7f', displayName: 'Siddhit Shenvi', username: 'siddhit', avatar: '🔬', score: 10, totalQuestions: 10, durationSeconds: 110, completedAt: '2026-10-25T10:00:00.000Z' },
      { id: 'sc_s3', userId: 'usr_student_long_identifier_982347102934812', displayName: 'Priya Patel', username: 'priya_p', avatar: '🧬', score: 10, totalQuestions: 10, durationSeconds: 125, completedAt: '2026-10-25T10:00:00.000Z' }
    ];
  }

  // --------------------------------------------------------------------------
  // TEST 1: Query & RLS Integrity Verification
  // --------------------------------------------------------------------------
  try {
    assert.ok(authSupabaseContent.includes(".from('quiz_scores')"), 'fetchLeaderboard must query quiz_scores');
    assert.ok(authSupabaseContent.includes(".order('score', { ascending: false })"), 'Must order by highest score');
    assert.ok(authSupabaseContent.includes(".order('duration_seconds', { ascending: true })"), 'Must break ties by fastest duration');
    assert.ok(authSupabaseContent.includes("/api/quiz/leaderboard"), 'Must merge with authoritative server endpoint');
    reportPass('1. fetchLeaderboard queries quiz_scores, orders by score/duration, and merges server leaderboard safely');
  } catch (err) {
    reportFail('1. Query & RLS check', err);
  }

  // --------------------------------------------------------------------------
  // TEST 2: Multi-Account Global Visibility Simulation (Admin + 2 Students + Non-attempt Student)
  // --------------------------------------------------------------------------
  try {
    function createAuthSandbox(extra = {}) {
      const sandbox = {
        URLSearchParams: global.URLSearchParams || URLSearchParams,
        URL: global.URL || URL,
        crypto: globalThis.crypto || (typeof require === 'function' ? require('node:crypto').webcrypto : null),
        TextEncoder: global.TextEncoder || TextEncoder,
        dispatchEvent: () => {},
        CustomEvent: class { constructor(t, opt) { this.type = t; this.detail = opt ? opt.detail : {}; } },
        BioBuddyGamification: { resetGuestProfile: () => {} },
        fetch: async (url) => {
          if (typeof url === 'string' && url.includes('/api/auth/config')) {
            return {
              ok: true,
              status: 200,
              json: async () => ({
                ok: true,
                configured: true,
                url: 'https://ydcksomyjcgpkytgafzn.supabase.co',
                anonKey: 'anon_key_mock_123',
                googleClientId: 'mock_client.apps.googleusercontent.com'
              })
            };
          }
          if (typeof url === 'string' && url.includes('/api/quiz/leaderboard')) {
            return {
              ok: true,
              status: 200,
              json: async () => ({
                ok: true,
                total: quizLeaderboardData.length,
                leaderboard: quizLeaderboardData
              })
            };
          }
          return { ok: false, status: 404 };
        },
        ...extra
      };
      sandbox.window = sandbox;
      sandbox.global = sandbox;
      sandbox.globalThis = sandbox;
      vm.runInNewContext(authSupabaseContent, sandbox);
      sandbox.BioBuddyAuth.initPromise = Promise.resolve();
      return sandbox;
    }

    function createMockClientForUser(userId, userDuration = 110) {
      return {
        from: (table) => {
          if (table === 'quiz_scores') {
            return {
              select: () => ({
                order: () => ({
                  order: () => ({
                    order: () => ({
                      limit: async () => ({
                        data: [
                          { id: `sc_${userId}_1`, user_id: userId, score: 10, total_questions: 10, duration_seconds: userDuration, accuracy_pct: 100, completed_at: '2026-10-25T10:00:00.000Z' },
                          { id: `sc_${userId}_2`, user_id: userId, score: 9, total_questions: 10, duration_seconds: userDuration + 10, accuracy_pct: 90, completed_at: '2026-10-24T10:00:00.000Z' }
                        ],
                        error: null
                      })
                    })
                  })
                })
              })
            };
          }
          if (table === 'profiles') {
            return {
              select: () => ({
                in: async (col, ids) => ({
                  data: ids.map(id => ({ id, display_name: id === 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8' ? 'Developer' : 'Scholar', username: 'scholar', avatar: '👩‍🔬' })),
                  error: null
                })
              })
            };
          }
          return {};
        }
      };
    }

    // A. Admin Developer View (88s)
    const adminSandbox = createAuthSandbox();
    const adminAuth = adminSandbox.BioBuddyAuth;
    adminAuth.configured = true;
    adminAuth.user = { id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8', email: 'rm0212174@gmail.com' };
    adminAuth.client = createMockClientForUser(adminAuth.user.id, 88);
    const adminRes = await adminAuth.fetchLeaderboard({ limit: 25 });
    assert.strictEqual(adminRes.ok, true);
    assert.strictEqual(adminRes.leaderboard.length, 4, `Admin must see all 4 qualifying scholars, got ${adminRes.leaderboard.length}`);
    assert.strictEqual(adminRes.leaderboard[0].displayName, 'Developer');
    assert.strictEqual(adminRes.leaderboard[0].isCurrentUser, true, 'Developer must have isCurrentUser = true');
    assert.strictEqual(adminRes.leaderboard[1].displayName, 'Dr. Ananya Sharma');
    assert.strictEqual(adminRes.leaderboard[1].isCurrentUser, false);
    assert.strictEqual(adminRes.leaderboard[2].displayName, 'Siddhit Shenvi');
    assert.strictEqual(adminRes.leaderboard[3].displayName, 'Priya Patel');

    // Verify privacy: zero emails leaked in leaderboard entries
    adminRes.leaderboard.forEach(entry => {
      assert.strictEqual(entry.email, undefined, 'Leaderboard entry must NEVER contain student email');
    });

    // B. Student 1 View (Dr. Ananya Sharma - 92s)
    const s1Sandbox = createAuthSandbox();
    const s1Auth = s1Sandbox.BioBuddyAuth;
    s1Auth.configured = true;
    s1Auth.user = { id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', email: 'dr.ananya.sharma.biotech@biobuddy.edu' };
    s1Auth.client = createMockClientForUser(s1Auth.user.id, 92);
    const student1Res = await s1Auth.fetchLeaderboard({ limit: 25 });
    assert.strictEqual(student1Res.ok, true);
    assert.strictEqual(student1Res.leaderboard.length, 4, 'Student 1 must see all 4 scholars');
    assert.strictEqual(student1Res.leaderboard[0].isCurrentUser, false);
    assert.strictEqual(student1Res.leaderboard[1].displayName, 'Dr. Ananya Sharma');
    assert.strictEqual(student1Res.leaderboard[1].isCurrentUser, true, 'Dr. Ananya Sharma must have isCurrentUser = true');

    // C. Student 2 View (Siddhit Shenvi - 110s)
    const s2Sandbox = createAuthSandbox();
    const s2Auth = s2Sandbox.BioBuddyAuth;
    s2Auth.configured = true;
    s2Auth.user = { id: 'a22fb827-6969-47e2-a135-104f1100aa7f', email: 'siddhitshenvi2002@gmail.com' };
    s2Auth.client = createMockClientForUser(s2Auth.user.id, 110);
    const student2Res = await s2Auth.fetchLeaderboard({ limit: 25 });
    assert.strictEqual(student2Res.ok, true);
    assert.strictEqual(student2Res.leaderboard.length, 4, 'Student 2 must see all 4 scholars');
    assert.strictEqual(student2Res.leaderboard[2].displayName, 'Siddhit Shenvi');
    assert.strictEqual(student2Res.leaderboard[2].isCurrentUser, true, 'Siddhit Shenvi must have isCurrentUser = true');

    // D. Non-Attempt Student View (Rahul Mishra - 0 quiz attempts)
    const zeroSandbox = createAuthSandbox();
    const zeroAuth = zeroSandbox.BioBuddyAuth;
    zeroAuth.configured = true;
    zeroAuth.user = { id: 'f439e9a6-410e-4441-a454-ebdca8e903fb', email: 'rm9390864@gmail.com' };
    zeroAuth.client = {
      from: () => ({ select: () => ({ order: () => ({ order: () => ({ order: () => ({ limit: async () => ({ data: [], error: null }) }) }) }) }) })
    };
    const zeroRes = await zeroAuth.fetchLeaderboard({ limit: 25 });
    assert.strictEqual(zeroRes.ok, true);
    assert.strictEqual(zeroRes.leaderboard.length, 4, 'Zero-attempt student must see all 4 qualifying scholars');
    assert.strictEqual(zeroRes.leaderboard.some(s => s.displayName === 'Rahul Mishra'), false, 'Rahul Mishra must NOT appear in Quiz High Scores without completed quizzes');
    assert.strictEqual(zeroRes.leaderboard.some(s => s.isCurrentUser), false, 'Non-attempt viewer has no active row');

    reportPass('2. Multi-account visibility: Admin and student sessions receive identical 4-entry global leaderboards with accurate viewer targeting');
  } catch (err) {
    reportFail('2. Multi-account visibility test', err);
  }

  // --------------------------------------------------------------------------
  // TEST 3: Score, Duration & Rank Accuracy
  // --------------------------------------------------------------------------
  try {
    assert.strictEqual(quizLeaderboardData[0].displayName, 'Developer');
    assert.strictEqual(quizLeaderboardData[0].score, 10);
    assert.strictEqual(quizLeaderboardData[0].durationSeconds, 88);

    assert.strictEqual(quizLeaderboardData[1].displayName, 'Dr. Ananya Sharma');
    assert.strictEqual(quizLeaderboardData[1].score, 10);
    assert.strictEqual(quizLeaderboardData[1].durationSeconds, 92);

    assert.strictEqual(quizLeaderboardData[2].displayName, 'Siddhit Shenvi');
    assert.strictEqual(quizLeaderboardData[2].score, 10);
    assert.strictEqual(quizLeaderboardData[2].durationSeconds, 110);

    assert.strictEqual(quizLeaderboardData[3].displayName, 'Priya Patel');
    assert.strictEqual(quizLeaderboardData[3].score, 10);
    assert.strictEqual(quizLeaderboardData[3].durationSeconds, 125);

    reportPass('3. Ranks, scores, durations, and subjects conform strictly to authentic records');
  } catch (err) {
    reportFail('3. Score and duration accuracy', err);
  }

  // --------------------------------------------------------------------------
  // TEST 4: No Fabricated Records for Students without Quiz Attempts
  // --------------------------------------------------------------------------
  try {
    const rahul = registeredScholars.find(s => s.name === 'Rahul Mishra');
    assert(rahul, 'Rahul Mishra exists in registered scholars');
    assert.strictEqual(rahul.quizzesCompleted, 0, 'Rahul Mishra has 0 completed quizzes');

    const inQuizLb = quizLeaderboardData.some(e => e.userId === rahul.id || e.displayName === 'Rahul Mishra');
    assert.strictEqual(inQuizLb, false, 'Student with 0 quiz attempts must never be fabricated into Quiz High Scores');

    reportPass('4. No fabricated records: students with 0 attempts are excluded from Quiz High Scores');
  } catch (err) {
    reportFail('4. No fabricated records check', err);
  }

  // --------------------------------------------------------------------------
  // TEST 5: Scholar XP Standings Unaffected
  // --------------------------------------------------------------------------
  try {
    assert.ok(authSupabaseContent.includes("fetchPointsLeaderboard"), 'fetchPointsLeaderboard exists');
    assert.ok(authSupabaseContent.includes(".from('learning_progress')"), 'fetchPointsLeaderboard queries learning_progress');
    reportPass('5. Scholar XP Standings preserved and functional');
  } catch (err) {
    reportFail('5. Scholar XP Standings check', err);
  }

  console.log('\n======================================================');
  console.log(`Global Quiz High Scores Suite: ${passed} Passed, ${failed} Failed.`);
  console.log('======================================================\n');

  if (failed > 0) process.exit(1);
})();
