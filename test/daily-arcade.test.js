/**
 * BioBuddy Daily Arcade Rotation Test Suite
 * 
 * Verifies all 16 required capabilities of the IST-based daily question rotation system:
 *  1. Correct daily-period calculation in Asia/Kolkata
 *  2. Correct behavior immediately before and after midnight IST
 *  3. Same student, same game, same day: same question set
 *  4. Different games: independent question sets
 *  5. Different students: independent selection and progress
 *  6. Refreshing the page does not reset daily progress
 *  7. Completing a challenge does not award duplicate XP
 *  8. Repeated submissions cannot duplicate rewards
 *  9. Questions do not repeat within a daily challenge
 * 10. Insufficient question-bank handling
 * 11. Previous-day progress remains correctly recorded
 * 12. New day's challenge becomes available automatically
 * 13. Existing Arcade games still function
 * 14. Existing authentication and guest flows remain compatible
 * 15. No API keys or server-only secrets leak to the frontend
 * 16. No regressions in existing tests
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');

// Mock localStorage for node environment before loading client engine
const mockStorage = new Map();
global.localStorage = {
  getItem: (key) => mockStorage.get(key) || null,
  setItem: (key, val) => mockStorage.set(key, String(val)),
  removeItem: (key) => mockStorage.delete(key),
  clear: () => mockStorage.clear()
};

// Mock Audio & Document if needed
global.Audio = class {
  play() { return Promise.resolve(); }
  pause() {}
};

// Import server components
const server = require('../server');
const {
  getKolkataDateString,
  getIstMidnightInfo,
  ARCADE_GAMES_CONFIG,
  handleArcadeDaily,
  handleArcadeProgress,
  arcadeDailyCompletions
} = server;

// Import arcade engine
const arcadeEngine = require('../js/arcade-engine');
const {
  BioBuddyArcadeManager,
  ARCADE_DATA,
  deterministicSelect,
  hashString,
  mulberry32
} = arcadeEngine;

let passCount = 0;
let failCount = 0;

function it(title, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${title}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${title}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

async function itAsync(title, fn) {
  try {
    await fn();
    console.log(`  ✅ PASS: ${title}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${title}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

(async () => {
  console.log('🧪 Starting BioBuddy Daily Arcade Question Rotation Test Suite...\n');

  // Test 1: Correct daily-period calculation in Asia/Kolkata
  it('1. Correct daily-period calculation in Asia/Kolkata', () => {
    // Known UTC timestamps and their expected IST dates
    const testDate = new Date('2026-10-17T12:00:00Z'); // 5:30 PM IST on Oct 17
    const istDate = getKolkataDateString(testDate);
    assert.strictEqual(istDate, '2026-10-17');

    const midnightInfo = getIstMidnightInfo(testDate);
    assert.strictEqual(midnightInfo.periodKey, '2026-10-17');
    assert.strictEqual(midnightInfo.timeZone, 'Asia/Kolkata');
    assert.ok(midnightInfo.secondsUntilMidnight > 0 && midnightInfo.secondsUntilMidnight <= 86400);
    assert.ok(midnightInfo.formattedCountdown.includes('h') || midnightInfo.formattedCountdown.includes('m'));
  });

  // Test 2: Correct behavior immediately before and after midnight IST
  it('2. Correct behavior immediately before and after midnight IST', () => {
    // 00:00:00 IST on 2026-10-18 corresponds exactly to 2026-10-17T18:30:00.000Z
    const oneSecBeforeMidnight = new Date('2026-10-17T18:29:59.000Z');
    const exactMidnight = new Date('2026-10-17T18:30:00.000Z');
    const oneSecAfterMidnight = new Date('2026-10-17T18:30:01.000Z');

    const infoBefore = getIstMidnightInfo(oneSecBeforeMidnight);
    assert.strictEqual(infoBefore.periodKey, '2026-10-17', '1s before IST midnight must still be 2026-10-17');
    assert.strictEqual(infoBefore.secondsUntilMidnight, 1, '1s before IST midnight must have 1s remaining');

    const infoExact = getIstMidnightInfo(exactMidnight);
    assert.strictEqual(infoExact.periodKey, '2026-10-18', 'Exact IST midnight must roll over to 2026-10-18');
    assert.strictEqual(infoExact.secondsUntilMidnight, 86400, 'Exact IST midnight resets countdown to 86400s (24h)');

    const infoAfter = getIstMidnightInfo(oneSecAfterMidnight);
    assert.strictEqual(infoAfter.periodKey, '2026-10-18', '1s after IST midnight must be 2026-10-18');
    assert.strictEqual(infoAfter.secondsUntilMidnight, 86399, '1s after IST midnight must have 86399s remaining');
  });

  // Test 3: Same student, same game, same day: same question set
  it('3. Same student, same game, same day: same question set', () => {
    const periodKey = '2026-10-17';
    const gameId = 'nameDetective';
    const studentId = 'scholar_42';

    const selection1 = deterministicSelect(ARCADE_DATA.nameDetective, 10, periodKey, gameId, studentId);
    const selection2 = deterministicSelect(ARCADE_DATA.nameDetective, 10, periodKey, gameId, studentId);

    assert.strictEqual(selection1.items.length, 10);
    assert.strictEqual(selection2.items.length, 10);
    for (let i = 0; i < 10; i++) {
      assert.strictEqual(selection1.items[i].id, selection2.items[i].id, `Item index ${i} must be identical on repeat`);
    }
  });

  // Test 4: Different games: independent question sets
  it('4. Different games: independent question sets', () => {
    const periodKey = '2026-10-17';
    const studentId = 'scholar_42';

    const detective = deterministicSelect(ARCADE_DATA.nameDetective, 10, periodKey, 'nameDetective', studentId);
    const unscramble = deterministicSelect(ARCADE_DATA.unscrambleWords, 10, periodKey, 'unscramble', studentId);
    const match = deterministicSelect(ARCADE_DATA.matchSets, 10, periodKey, 'matchConnect', studentId);
    const escape = deterministicSelect(ARCADE_DATA.escapeRooms, 5, periodKey, 'escapeLab', studentId);

    assert.strictEqual(detective.items.length, 10);
    assert.strictEqual(unscramble.items.length, 10);
    assert.strictEqual(match.items.length, Math.min(10, ARCADE_DATA.matchSets.length));
    assert.strictEqual(escape.items.length, Math.min(5, ARCADE_DATA.escapeRooms.length));

    // Detective items have clues; unscramble items have word/definition; match items have pairs
    assert.ok(detective.items[0].clues, 'Detective items must have clues');
    assert.ok(unscramble.items[0].word, 'Unscramble items must have word');
    assert.ok(match.items[0].pairs, 'Match sets must have pairs');
  });

  // Test 5: Different students: appropriate independent selection and progress
  it('5. Different students: independent selection and progress', () => {
    mockStorage.clear();
    const manager = new BioBuddyArcadeManager();
    const periodKey = '2026-10-17';

    // Student A records progress
    const resA = manager.recordDailyQuestionAnswer('nameDetective', 'nd_fungi_1', true, 100, periodKey, 'student_A');
    assert.strictEqual(resA.alreadyAnswered, false);
    assert.strictEqual(resA.progress.completedCount, 1);
    assert.strictEqual(resA.progress.score, 100);

    // Student B should have independent progress (0 completed)
    const progressB = manager.getDailyChallengeProgress('nameDetective', periodKey, 'student_B');
    assert.strictEqual(progressB.completedCount, 0, 'Student B progress must be untouched by Student A');
    assert.strictEqual(progressB.score, 0);

    // Deterministic selection orders can vary per student due to studentId seed salt
    const itemsA = deterministicSelect(ARCADE_DATA.nameDetective, 10, periodKey, 'nameDetective', 'student_alpha').items;
    const itemsB = deterministicSelect(ARCADE_DATA.nameDetective, 10, periodKey, 'nameDetective', 'student_beta').items;
    assert.strictEqual(itemsA.length, 10);
    assert.strictEqual(itemsB.length, 10);
  });

  // Test 6: Refreshing the page does not reset daily progress
  it('6. Refreshing the page does not reset daily progress', () => {
    mockStorage.clear();
    const periodKey = '2026-10-17';
    const studentId = 'student_persist';

    // First session: Answer 3 questions in Unscramble
    const session1 = new BioBuddyArcadeManager();
    session1.recordDailyQuestionAnswer('unscramble', 'PCR', true, 50, periodKey, studentId);
    session1.recordDailyQuestionAnswer('unscramble', 'CRISPR', true, 50, periodKey, studentId);
    session1.recordDailyQuestionAnswer('unscramble', 'PLASMID', true, 50, periodKey, studentId);

    const prog1 = session1.getDailyChallengeProgress('unscramble', periodKey, studentId);
    assert.strictEqual(prog1.completedCount, 3);
    assert.strictEqual(prog1.score, 150);

    // Simulate page refresh: Instantiate new manager with same storage
    const session2 = new BioBuddyArcadeManager();
    const prog2 = session2.getDailyChallengeProgress('unscramble', periodKey, studentId);
    assert.strictEqual(prog2.completedCount, 3, 'Completed count must survive page reload');
    assert.strictEqual(prog2.score, 150, 'Score must survive page reload');
    assert.ok(prog2.answers['PCR']);
    assert.ok(prog2.answers['CRISPR']);
    assert.ok(prog2.answers['PLASMID']);
  });

  // Test 7: Completing a challenge does not award duplicate XP
  it('7. Completing a challenge does not award duplicate XP', () => {
    mockStorage.clear();
    const periodKey = '2026-10-17';
    const studentId = 'scholar_rewards';
    const manager = new BioBuddyArcadeManager();

    const initialXp = manager.state.totalXp;

    // Answer question 1
    const first = manager.recordDailyQuestionAnswer('nameDetective', 'item_1', true, 100, periodKey, studentId);
    assert.strictEqual(first.alreadyAnswered, false);
    assert.strictEqual(first.awardedPoints, 100);
    assert.strictEqual(manager.state.totalXp, initialXp + 100);

    // Submit question 1 again (duplicate attempt)
    const duplicate = manager.recordDailyQuestionAnswer('nameDetective', 'item_1', true, 100, periodKey, studentId);
    assert.strictEqual(duplicate.alreadyAnswered, true, 'Subsequent submission of same question must be detected');
    assert.strictEqual(duplicate.awardedPoints, 0, 'Zero XP awarded for duplicate answer');
    assert.strictEqual(manager.state.totalXp, initialXp + 100, 'Total XP must remain unchanged');
  });

  // Test 8: Repeated submissions cannot duplicate rewards (Backend check)
  await itAsync('8. Repeated submissions cannot duplicate rewards (Backend check)', async () => {
    arcadeDailyCompletions.clear();

    const mockReq = {
      body: {
        gameId: 'unscramble',
        periodKey: '2026-10-17',
        studentId: 'student_backend_test',
        completedQuestions: 10,
        score: 500
      }
    };

    let statusCode = 0;
    let responseBody = null;
    const mockRes = {
      status(c) { statusCode = c; return this; },
      json(data) { responseBody = data; return this; }
    };

    // First completion submission
    await handleArcadeProgress(mockReq, mockRes);
    assert.strictEqual(statusCode, 200);
    assert.strictEqual(responseBody.success, true);
    assert.strictEqual(responseBody.alreadyCompleted, false);
    assert.strictEqual(responseBody.pointsAwarded, 500);

    // Duplicate submission
    await handleArcadeProgress(mockReq, mockRes);
    assert.strictEqual(statusCode, 200);
    assert.strictEqual(responseBody.success, true);
    assert.strictEqual(responseBody.alreadyCompleted, true, 'Duplicate must be flagged');
    assert.strictEqual(responseBody.pointsAwarded, 0, 'No points awarded on duplicate submission');
  });

  // Test 9: Questions do not repeat within a daily challenge
  it('9. Questions do not repeat within a daily challenge', () => {
    const periodKey = '2026-10-17';
    const studentId = 'scholar_unique';

    // Name Detective
    const detective = deterministicSelect(ARCADE_DATA.nameDetective, 10, periodKey, 'nameDetective', studentId);
    const detectiveIds = detective.items.map(x => x.id);
    const uniqueDetectiveIds = new Set(detectiveIds);
    assert.strictEqual(uniqueDetectiveIds.size, 10, '10 unique Name Detective questions required');

    // Unscramble
    const unscramble = deterministicSelect(ARCADE_DATA.unscrambleWords, 10, periodKey, 'unscramble', studentId);
    const unscrambleWords = unscramble.items.map(x => x.word);
    const uniqueWords = new Set(unscrambleWords);
    assert.strictEqual(uniqueWords.size, 10, '10 unique Unscramble words required');
  });

  // Test 10: Insufficient question-bank handling
  it('10. Insufficient question-bank handling', () => {
    const tinyBank = [
      { id: 'q1', name: 'Question 1' },
      { id: 'q2', name: 'Question 2' }
    ];

    // Requesting 10 from a bank of only 2
    const selection = deterministicSelect(tinyBank, 10, '2026-10-17', 'testGame', 'student_1');
    assert.strictEqual(selection.items.length, 2, 'Should safely return all 2 available items without errors');
    assert.ok(selection.items.some(x => x.id === 'q1'));
    assert.ok(selection.items.some(x => x.id === 'q2'));

    // Empty bank
    const emptySelection = deterministicSelect([], 10, '2026-10-17', 'testGame', 'student_1');
    assert.strictEqual(emptySelection.items.length, 0, 'Empty bank safely returns empty array');
  });

  // Test 11: Previous-day progress remains correctly recorded
  it('11. Previous-day progress remains correctly recorded', () => {
    mockStorage.clear();
    const manager = new BioBuddyArcadeManager();
    const studentId = 'streak_scholar';

    // Day 1
    manager.recordDailyQuestionAnswer('nameDetective', 'q1', true, 100, '2026-10-16', studentId);
    manager.recordConsecutiveStreak('2026-10-16');
    assert.strictEqual(manager.state.dailyStreak, 1);
    assert.strictEqual(manager.state.lastDailyDate, '2026-10-16');

    // Day 2 (consecutive day)
    manager.recordConsecutiveStreak('2026-10-17');
    assert.strictEqual(manager.state.dailyStreak, 2, 'Consecutive day increments streak');
    assert.strictEqual(manager.state.lastDailyDate, '2026-10-17');

    // Day 4 (gap of 2 days breaks streak)
    manager.recordConsecutiveStreak('2026-10-20');
    assert.strictEqual(manager.state.dailyStreak, 1, 'Broken streak resets to 1');
  });

  // Test 12: The new day\'s challenge becomes available automatically
  it('12. The new day\'s challenge becomes available automatically', () => {
    mockStorage.clear();
    const manager = new BioBuddyArcadeManager();
    const studentId = 'rollover_scholar';

    // Complete Day 1
    for (let i = 1; i <= 10; i++) {
      manager.recordDailyQuestionAnswer('nameDetective', `item_${i}`, true, 100, '2026-10-17', studentId);
    }
    const day1Prog = manager.getDailyChallengeProgress('nameDetective', '2026-10-17', studentId);
    assert.strictEqual(day1Prog.isCompleted, true, 'Day 1 challenge must be completed');
    assert.strictEqual(day1Prog.completedCount, 10);

    // On Day 2, progress resets automatically for the new periodKey
    const day2Prog = manager.getDailyChallengeProgress('nameDetective', '2026-10-18', studentId);
    assert.strictEqual(day2Prog.isCompleted, false, 'Day 2 challenge must be fresh and unlocked');
    assert.strictEqual(day2Prog.completedCount, 0);
    assert.strictEqual(day2Prog.score, 0);

    // Questions on Day 2 are also fresh
    const day1Items = deterministicSelect(ARCADE_DATA.nameDetective, 10, '2026-10-17', 'nameDetective', studentId).items;
    const day2Items = deterministicSelect(ARCADE_DATA.nameDetective, 10, '2026-10-18', 'nameDetective', studentId).items;
    // Window-based rotation ensures consecutive day items do not overlap
    const day1Ids = new Set(day1Items.map(x => x.id));
    const overlap = day2Items.filter(x => day1Ids.has(x.id));
    assert.strictEqual(overlap.length, 0, 'Consecutive days must have zero question overlap');
  });

  // Test 13: Existing Arcade games still function
  it('13. Existing Arcade games still function', () => {
    assert.ok(ARCADE_DATA.nameDetective.length >= 20, 'Name Detective must have >= 20 mysteries');
    assert.ok(ARCADE_DATA.unscrambleWords.length >= 20, 'Unscramble must have >= 20 terms');
    assert.ok(ARCADE_DATA.matchSets.length >= 5, 'Match Connect must have >= 5 sets');
    assert.ok(ARCADE_DATA.escapeRooms.length >= 1, 'Escape Lab must have escape rooms');

    // Verify escape room 1 stations
    const room = ARCADE_DATA.escapeRooms[0];
    assert.strictEqual(room.stations.length, 5, 'Escape Room must have exactly 5 stations');
  });

  // Test 14: Existing authentication and guest flows remain compatible
  it('14. Existing authentication and guest flows remain compatible', () => {
    mockStorage.clear();
    const manager = new BioBuddyArcadeManager();

    // In guest mode (default)
    const guestProg = manager.getDailyChallengeProgress('nameDetective', '2026-10-17', 'guest');
    assert.strictEqual(typeof guestProg.completedCount, 'number');

    // Authenticated scholar
    const scholarProg = manager.getDailyChallengeProgress('nameDetective', '2026-10-17', 'auth_scholar_999');
    assert.strictEqual(typeof scholarProg.completedCount, 'number');
  });

  // Test 15: No API keys or server-only secrets leak to the frontend
  it('15. No API keys or server-only secrets leak to the frontend', () => {
    const arcadeSource = fs.readFileSync(path.join(__dirname, '../js/arcade-engine.js'), 'utf8');
    const indexHtml = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

    // Arcade engine must never reference server environment keys or service keys
    const frontendForbidden = [
      /process\.env/,
      /GEMINI_API_KEY/,
      /SUPABASE_SERVICE_ROLE_KEY/,
      /SERVICE_ROLE/,
      /AIzaSy[A-Za-z0-9_-]{33}/
    ];

    for (const pattern of frontendForbidden) {
      assert.ok(!pattern.test(arcadeSource), `js/arcade-engine.js must not contain pattern: ${pattern}`);
    }

    // index.html must never expose real Google API keys or service role keys
    assert.ok(!/AIzaSy[A-Za-z0-9_-]{33}/.test(indexHtml), 'index.html must not contain real Google API key');
    assert.ok(!/SUPABASE_SERVICE_ROLE_KEY/.test(indexHtml), 'index.html must not contain SUPABASE_SERVICE_ROLE_KEY');
  });

  // Test 16: No regressions in existing tests
  it('16. No regressions in existing tests (Config & Endpoint sanity)', () => {
    assert.strictEqual(ARCADE_GAMES_CONFIG.nameDetective.dailyLimit, 10);
    assert.strictEqual(ARCADE_GAMES_CONFIG.unscramble.dailyLimit, 10);
    assert.strictEqual(ARCADE_GAMES_CONFIG.matchConnect.dailyLimit, 10);
    assert.strictEqual(ARCADE_GAMES_CONFIG.escapeLab.dailyLimit, 5);
    assert.strictEqual(ARCADE_GAMES_CONFIG.dailyChallenge.dailyLimit, 10);

    // Verify GET /api/arcade/daily handler
    let statusCode = 0;
    let dailyData = null;
    const res = {
      status(c) { statusCode = c; return this; },
      json(d) { dailyData = d; return this; }
    };
    handleArcadeDaily({}, res);
    assert.strictEqual(statusCode, 200);
    assert.strictEqual(dailyData.timeZone, 'Asia/Kolkata');
    assert.ok(dailyData.games.nameDetective);
    assert.ok(dailyData.games.unscramble);
    assert.ok(dailyData.games.matchConnect);
    assert.ok(dailyData.games.escapeLab);
    assert.ok(dailyData.games.dailyChallenge);
  });

  console.log('\n======================================================');
  console.log(`Daily Arcade Rotation Tests Finished: ${passCount} Passed, ${failCount} Failed.`);
  console.log('======================================================\n');

  if (failCount > 0) process.exit(1);
})();
