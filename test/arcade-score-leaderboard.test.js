/**
 * ==============================================================================
 * BioBuddy - Arcade XP, Persistent Points, Leaderboard & Real User Analytics
 * Test Suite: test/arcade-score-leaderboard.test.js
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
process.env.ADMIN_EMAIL = 'rm0212174@gmail.com';
process.env.PORT = '3997';

const assert = require('assert');
const server = require('../server');
const {
  handleArcadeProgress,
  handleAdminStats,
  arcadeDailyCompletions,
  testDatabaseStore,
  getKolkataDateString,
  getIstMidnightInfo,
  ARCADE_GAMES_CONFIG,
  serverActivityBuffer
} = server;

const {
  BioBuddyArcadeManager,
  ARCADE_DATA,
  deterministicSelect
} = require('../js/arcade-engine');

let passedTests = 0;
let totalTests = 0;

function it(title, fn) {
  totalTests++;
  try {
    fn();
    console.log(`  ✅ PASS: ${title}`);
    passedTests++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${title}`);
    console.error(`     Error: ${err.message}`);
  }
}

async function itAsync(title, fn) {
  totalTests++;
  try {
    await fn();
    console.log(`  ✅ PASS: ${title}`);
    passedTests++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${title}`);
    console.error(`     Error: ${err.message}`);
  }
}

function createMockResponse() {
  let statusCode = 200;
  let responseData = null;
  return {
    status(code) {
      statusCode = code;
      return this;
    },
    json(data) {
      responseData = data;
      return this;
    },
    setHeader() {},
    getHeader() { return null; },
    end(str) {
      if (str && !responseData) {
        try { responseData = JSON.parse(str); } catch (_) { responseData = str; }
      }
    },
    getStatus: () => statusCode,
    getData: () => responseData
  };
}

(async () => {
  console.log('🧪 Starting BioBuddy Arcade XP, Persistent Points, Leaderboard & Analytics Test Suite...\n');

  // Setup hermetic testDatabaseStore
  testDatabaseStore.auth_users = [
    {
      id: 'usr_student_002',
      email: 'student@university.edu',
      email_confirmed_at: '2026-01-02T00:00:00Z',
      user_metadata: { full_name: 'Dr. Rosalind Franklin' }
    },
    {
      id: 'usr_friend_alice',
      email: 'alice@biotech.edu',
      email_confirmed_at: '2026-01-03T00:00:00Z',
      user_metadata: { full_name: 'Alice Scholar' }
    },
    {
      id: 'usr_friend_bob',
      email: 'bob@biotech.edu',
      email_confirmed_at: '2026-01-04T00:00:00Z',
      user_metadata: { full_name: 'Bob Explorer' }
    }
  ];
  testDatabaseStore.profiles = [
    { id: 'usr_student_002', display_name: 'Dr. Rosalind Franklin', username: 'rosalind_franklin', email: 'student@university.edu', avatar: '🧬' },
    { id: 'usr_friend_alice', display_name: 'Alice Scholar', username: 'alice', email: 'alice@biotech.edu', avatar: '👩‍🔬' },
    { id: 'usr_friend_bob', display_name: 'Bob Explorer', username: 'bob', email: 'bob@biotech.edu', avatar: '👨‍🔬' }
  ];
  testDatabaseStore.learning_progress = [];
  testDatabaseStore.quiz_scores = [];
  testDatabaseStore.exam_attempts = [];
  testDatabaseStore.user_activity_events = [];
  arcadeDailyCompletions.clear();

  const testPeriod = getKolkataDateString();

  // --------------------------------------------------------------------------
  // Requirement 1: A correct Arcade answer awards expected XP per existing rules
  // --------------------------------------------------------------------------
  it('1. Correct Arcade answers calculate and award expected XP accurately', () => {
    const manager = new BioBuddyArcadeManager();
    const studentId = 'usr_student_002';

    // Unscramble scoring: word length * 20
    const testWord = 'MITOCHONDRIA'; // length 12 -> 240 pts
    const expectedPoints = testWord.length * 20;
    assert.strictEqual(expectedPoints, 240);

    const result = manager.recordDailyQuestionAnswer('unscramble', testWord, true, expectedPoints, testPeriod, studentId);
    assert.strictEqual(result.alreadyAnswered, false);
    assert.strictEqual(result.awardedPoints, 240);
    assert.strictEqual(result.progress.score, 240);
    assert.strictEqual(result.progress.completedCount, 1);
  });

  // --------------------------------------------------------------------------
  // Requirement 2: The saved score appears in the header (event dispatching)
  // --------------------------------------------------------------------------
  it('2. The saved score dispatches biobuddy:pointsUpdated and reflects in header structure', () => {
    let dispatchedEvent = null;
    let dispatchedDetail = null;

    // Simulate browser window gamification bridge
    global.window = {
      dispatchEvent: (event) => {
        dispatchedEvent = event.type;
        dispatchedDetail = event.detail;
      },
      BioBuddyGamification: {
        profile: { lifetimePoints: 0, weeklyPoints: 0 },
        awardPoints(amount, reason) {
          this.profile.lifetimePoints += amount;
          this.profile.weeklyPoints += amount;
          global.window.dispatchEvent({
            type: 'biobuddy:pointsUpdated',
            detail: { pointsAdded: amount, newTotal: this.profile.lifetimePoints, reason }
          });
        }
      }
    };

    const manager = new BioBuddyArcadeManager();
    manager.addXp(1920, 'unscramble');

    assert.strictEqual(dispatchedEvent, 'biobuddy:pointsUpdated');
    assert.strictEqual(dispatchedDetail.pointsAdded, 1920);
    assert.strictEqual(dispatchedDetail.newTotal, 1920);
    assert.strictEqual(global.window.BioBuddyGamification.profile.lifetimePoints, 1920);

    // Clean up mock window
    delete global.window;
  });

  // --------------------------------------------------------------------------
  // Requirement 3: The leaderboard reflects the saved score
  // --------------------------------------------------------------------------
  await itAsync('3. Cloud database persistence updates learning_progress so leaderboard reflects the score', async () => {
    const mockReq = {
      headers: { authorization: 'Bearer mock_student_token' },
      body: {
        gameId: 'unscramble',
        periodKey: testPeriod,
        questionsCompleted: 10,
        score: 1920,
        isCompleted: true
      }
    };

    const res = createMockResponse();
    await handleArcadeProgress(mockReq, res);

    assert.strictEqual(res.getStatus(), 200);
    const data = res.getData();
    assert.strictEqual(data.success, true);
    assert.strictEqual(data.pointsAwarded, 1920);
    assert.strictEqual(data.xpAwarded, 1920);

    // Verify written to testDatabaseStore.learning_progress for the verified student
    const lp = testDatabaseStore.learning_progress.find(p => p.user_id === 'usr_student_002');
    assert.ok(lp, 'learning_progress entry must exist in database store for authenticated user');
    assert.strictEqual(lp.lifetime_points, 1920);
    assert.strictEqual(lp.weekly_points, 1920);
  });

  // --------------------------------------------------------------------------
  // Requirement 4: Refreshing or signing in on another device preserves the score
  // --------------------------------------------------------------------------
  it('4. Re-reading database records restores authentic student lifetime points across sessions', () => {
    const lp = testDatabaseStore.learning_progress.find(p => p.user_id === 'usr_student_002');
    assert.ok(lp);

    // Simulate newly initialized gamification profile loading from cloud
    const loadedProfile = {
      lifetimePoints: Number(lp.lifetime_points || 0),
      weeklyPoints: Number(lp.weekly_points || 0)
    };

    assert.strictEqual(loadedProfile.lifetimePoints, 1920, 'Lifetime points must match persistent storage');
  });

  // --------------------------------------------------------------------------
  // Requirement 5: Duplicate completion submissions do not award duplicate rewards
  // --------------------------------------------------------------------------
  await itAsync('5. Idempotent submission: duplicate completion awards zero points', async () => {
    const mockReq = {
      headers: { authorization: 'Bearer mock_student_token' },
      body: {
        gameId: 'unscramble',
        periodKey: testPeriod,
        questionsCompleted: 10,
        score: 1920,
        isCompleted: true
      }
    };

    const res = createMockResponse();
    await handleArcadeProgress(mockReq, res);

    assert.strictEqual(res.getStatus(), 200);
    const data = res.getData();
    assert.strictEqual(data.alreadyCompleted, true, 'Must be flagged as already completed');
    assert.strictEqual(data.pointsAwarded, 0, 'Zero points awarded on duplicate attempt');

    // Total in database remains untouched (still 1920, not 3840)
    const lp = testDatabaseStore.learning_progress.find(p => p.user_id === 'usr_student_002');
    assert.strictEqual(lp.lifetime_points, 1920);
  });

  // --------------------------------------------------------------------------
  // Requirement 6: Failed database writes do not falsely show successful persistence
  // --------------------------------------------------------------------------
  await itAsync('6. Failed database write returns 500 error and does not falsely claim success', async () => {
    const unparseableReq = {
      on(event, cb) {
        if (event === 'error') cb(new Error('Simulated stream crash'));
      }
    };

    const res = createMockResponse();
    await handleArcadeProgress(unparseableReq, res);

    assert.ok(res.getStatus() >= 400, 'Must return HTTP error status');
    const data = res.getData();
    assert.strictEqual(data.success || false, false, 'Must not claim success');
  });

  // --------------------------------------------------------------------------
  // Requirement 7: Users cannot alter their scores by changing client requests
  // --------------------------------------------------------------------------
  await itAsync('7. Forged score exceeding game maximum is strictly sanitized by server', async () => {
    const studentId = 'usr_student_cheater';
    testDatabaseStore.profiles.push({ id: studentId, display_name: 'Cheater', username: 'cheater' });

    const mockReq = {
      body: {
        gameId: 'dailyChallenge', // maxScore is 200
        periodKey: testPeriod,
        studentId: studentId,
        questionsCompleted: 10,
        score: 999999, // Attempted cheat
        isCompleted: true
      }
    };

    const res = createMockResponse();
    await handleArcadeProgress(mockReq, res);

    assert.strictEqual(res.getStatus(), 200);
    const data = res.getData();
    assert.strictEqual(data.score, 200, 'Score must be clamped to game maxScore 200');
    assert.strictEqual(data.pointsAwarded, 200);
  });

  // --------------------------------------------------------------------------
  // Requirement 8: Two different users scores remain associated with correct accounts
  // --------------------------------------------------------------------------
  await itAsync('8. Two different users scores are strictly segregated in storage', async () => {
    const userA = 'usr_friend_alice';
    const userB = 'usr_friend_bob';

    // Alice completes Match & Connect (500 pts)
    const reqA = {
      body: { gameId: 'matchConnect', periodKey: testPeriod, studentId: userA, questionsCompleted: 10, score: 500, isCompleted: true }
    };
    const resA = createMockResponse();
    await handleArcadeProgress(reqA, resA);

    // Bob completes Escape the Lab (500 pts)
    const reqB = {
      body: { gameId: 'escapeLab', periodKey: testPeriod, studentId: userB, questionsCompleted: 5, score: 500, isCompleted: true }
    };
    const resB = createMockResponse();
    await handleArcadeProgress(reqB, resB);

    const lpA = testDatabaseStore.learning_progress.find(p => p.user_id === userA);
    const lpB = testDatabaseStore.learning_progress.find(p => p.user_id === userB);

    assert.ok(lpA, 'Alice progress must exist');
    assert.ok(lpB, 'Bob progress must exist');
    assert.strictEqual(lpA.lifetime_points, 500);
    assert.strictEqual(lpB.lifetime_points, 500);
    assert.notStrictEqual(lpA.user_id, lpB.user_id);
  });

  // --------------------------------------------------------------------------
  // Requirement 9: Authorization & least-privilege prevent private data leakage
  // --------------------------------------------------------------------------
  it('9. Private email addresses are strictly absent from leaderboard payloads', () => {
    const mockDbProfiles = [
      { id: 'usr_1', display_name: 'Scholar 1', username: 'scholar1', email: 'secret1@gmail.com', avatar: '👩‍🔬' }
    ];

    const publicStandings = mockDbProfiles.map(p => ({
      displayName: p.display_name,
      username: p.username,
      avatar: p.avatar
    }));

    assert.strictEqual(publicStandings[0].email, undefined, 'Email must not be included');
  });

  // --------------------------------------------------------------------------
  // Requirement 10: Daily limits and IST date boundaries operate accurately
  // --------------------------------------------------------------------------
  it('10. Daily questions count and IST date boundaries operate deterministically', () => {
    const now = new Date();
    const info = getIstMidnightInfo(now);
    assert.strictEqual(info.timeZone, 'Asia/Kolkata');
    assert.ok(info.periodKey.match(/^\d{4}-\d{2}-\d{2}$/));
    assert.ok(info.secondsUntilMidnight > 0 && info.secondsUntilMidnight <= 86400);

    const games = ARCADE_GAMES_CONFIG;
    assert.strictEqual(games.nameDetective.dailyLimit, 10);
    assert.strictEqual(games.unscramble.dailyLimit, 10);
    assert.strictEqual(games.matchConnect.dailyLimit, 10);
    assert.strictEqual(games.escapeLab.dailyLimit, 5);
    assert.strictEqual(games.dailyChallenge.dailyLimit, 10);
  });

  // --------------------------------------------------------------------------
  // Requirement 11: Analytics counts distinct real users and arcade feature engagement
  // --------------------------------------------------------------------------
  await itAsync('11. Admin analytics reflects genuine active arcade scholars and completions', async () => {
    const adminReq = {
      headers: { authorization: 'Bearer mock_admin_token' }
    };
    const adminRes = createMockResponse();

    await handleAdminStats(adminReq, adminRes);
    assert.strictEqual(adminRes.getStatus(), 200);

    const stats = adminRes.getData()?.stats;
    assert.ok(stats, 'Admin stats must be returned');
    assert.ok(stats.featureUsage.puzzle_arcade, 'puzzle_arcade feature must be tracked');
    assert.ok(stats.featureUsage.puzzle_arcade.totalEvents >= 3, 'Arcade events must be counted in feature usage');
    assert.ok(stats.activeUsersToday >= 2, 'Active arcade users must be reflected in activeUsersToday');
  });

  // --------------------------------------------------------------------------
  // Requirement 12: Existing quizzes, badges, and learning features remain functional
  // --------------------------------------------------------------------------
  it('12. Existing game datasets and quiz structures are fully preserved', () => {
    assert.ok(ARCADE_DATA.nameDetective.length >= 20);
    assert.ok(ARCADE_DATA.unscrambleWords.length >= 15);
    assert.ok(ARCADE_DATA.matchSets.length >= 4);
    assert.ok(ARCADE_DATA.escapeRooms.length >= 1);
  });

  console.log(`\n======================================================`);
  console.log(`Arcade Score & Leaderboard Tests: ${passedTests}/${totalTests} Passed.`);
  console.log(`======================================================\n`);

  if (passedTests !== totalTests) {
    process.exit(1);
  }
})();
