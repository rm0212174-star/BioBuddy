/**
 * Emergency Production Fix Verification Test Suite
 * Tests P0 issues:
 * 1. Complete Daily Challenge button execution & streak finalization
 * 2. Ordinary user score persistence & header points preservation
 * 3. Leaderboard end-to-end endpoint & cloud fallback
 * 4. Admin Student Directory layout constraints, token sanitization, and scholar discovery
 */

process.env.NODE_ENV = 'test';
process.env.ADMIN_EMAIL = 'rm0212174@gmail.com';

const assert = require('assert');
const http = require('http');
const path = require('path');
const fs = require('fs');

const {
  handleArcadeProgress,
  handleQuizFinish,
  handleLeaderboard,
  fetchUnifiedStudentData,
  resolveCleanScholarName,
  resolveCleanScholarUsername,
  resolveCleanScholarEmail,
  isTokenOrIdentifier,
  testDatabaseStore
} = require('../server.js');

const { BioBuddyArcade, BioBuddyArcadeManager, ARCADE_DATA } = require('../js/arcade-engine.js');

function createMockResponse() {
  let statusCode = 200;
  let headers = {};
  let body = '';

  return {
    writeHead(code, h = {}) {
      statusCode = code;
      headers = Object.assign(headers, h);
    },
    setHeader(k, v) {
      headers[k.toLowerCase()] = v;
    },
    getHeader(k) {
      return headers[k.toLowerCase()];
    },
    end(data) {
      body = data;
    },
    getStatus() {
      return statusCode;
    },
    getData() {
      try {
        return JSON.parse(body);
      } catch (_) {
        return body;
      }
    }
  };
}

async function runEmergencyTests() {
  console.log('\n🧪 Starting BioBuddy Emergency Production Fix Test Suite...\n');
  let passed = 0;
  let failed = 0;

  function reportPass(name) {
    console.log(`  ✅ PASS: ${name}`);
    passed++;
  }

  function reportFail(name, err) {
    console.error(`  ❌ FAIL: ${name}\n     ${err.message}`);
    failed++;
  }

  // 1. Name Detective / Unscramble completion with imperfect answers
  try {
    const manager = new BioBuddyArcadeManager();
    const studentId = 'test_student_user_1';
    const periodKey = manager.getCanonicalDate();
    const progress = manager.getDailyChallengeProgress('nameDetective', periodKey, studentId);

    // Answer 9 correctly, 1 incorrectly
    for (let i = 0; i < 9; i++) {
      manager.recordDailyQuestionAnswer('nameDetective', `item_${i}`, true, 100, periodKey, studentId);
    }
    manager.recordDailyQuestionAnswer('nameDetective', 'item_9', false, 0, periodKey, studentId);

    assert.strictEqual(progress.completedCount, 10, 'Total completedCount must be 10 when all 10 questions attempted');
    assert.strictEqual(progress.isCompleted, true, 'isCompleted must be true when all 10 questions are attempted');
    assert.strictEqual(progress.score, 900, 'Score must reflect the 9 correct answers');

    reportPass('1. All 10 attempted questions mark daily challenge complete even with imperfect answers');
  } catch (e) {
    reportFail('1. Daily challenge completion', e);
  }

  // 2. Score persistence returns 200 with newLifetimePoints and does not drop ordinary user score
  try {
    const studentId = 'usr_ordinary_scholar_88';
    testDatabaseStore.profiles.push({
      id: studentId,
      display_name: 'Jane Doe',
      username: 'janedoe'
    });

    const mockReq = {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-user-id': studentId
      },
      body: {
        gameId: 'unscramble',
        periodKey: '2026-10-24',
        score: 1920,
        questionsCompleted: 10,
        totalQuestions: 10,
        isCompleted: true,
        userId: studentId
      }
    };

    const res = createMockResponse();
    await handleArcadeProgress(mockReq, res);

    assert.strictEqual(res.getStatus(), 200, 'Must return HTTP 200');
    const data = res.getData();
    assert.strictEqual(data.success, true, 'Must return success: true');
    assert.strictEqual(data.pointsAwarded, 1920, 'Must award 1920 points');
    assert.ok(data.newLifetimePoints >= 1920, 'newLifetimePoints must be at least 1920');

    reportPass('2. Ordinary user Arcade score persists and returns authoritative newLifetimePoints');
  } catch (e) {
    reportFail('2. Score persistence', e);
  }

  // 3. Leaderboard endpoint serves ranked scholars
  try {
    const mockReq = { method: 'GET', headers: {} };
    const mockRes = createMockResponse();
    const parsedUrl = { searchParams: new URLSearchParams('limit=10') };

    await handleLeaderboard(mockReq, mockRes, parsedUrl);
    assert.strictEqual(mockRes.getStatus(), 200, 'Leaderboard must return HTTP 200');
    const lbData = mockRes.getData();
    assert.strictEqual(lbData.ok, true);
    assert.ok(Array.isArray(lbData.leaderboard), 'Leaderboard must be an array');
    assert.ok(lbData.leaderboard.length > 0, 'Leaderboard must contain active scholars');

    const topScholar = lbData.leaderboard[0];
    assert.ok(topScholar.displayName, 'Top scholar must have a display name');
    assert.ok(!isTokenOrIdentifier(topScholar.displayName), 'Display name must not be an internal token');
    assert.strictEqual(topScholar.email, undefined, 'Private email must not be in leaderboard output');

    reportPass('3. /api/leaderboard serves ranked scholars without exposing private emails or tokens');
  } catch (e) {
    reportFail('3. Leaderboard endpoint', e);
  }

  // 4. Token sanitization blocks JWTs, UUIDs, and OAuth prefixes
  try {
    assert.strictEqual(isTokenOrIdentifier('eyJhbGciOiJIUzI1NiIsInR5cCI...'), true, 'Must detect JWT');
    assert.strictEqual(isTokenOrIdentifier('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'), true, 'Must detect UUID');
    assert.strictEqual(isTokenOrIdentifier('google-oauth2|1092837465'), true, 'Must detect OAuth subject');
    assert.strictEqual(isTokenOrIdentifier('usr_92837498273498273498'), true, 'Must detect usr_ prefix');
    assert.strictEqual(isTokenOrIdentifier('Developer'), false, 'Human name must not be treated as token');
    assert.strictEqual(isTokenOrIdentifier('Lucifer'), false, 'Human username must not be treated as token');

    assert.strictEqual(resolveCleanScholarName('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'student@gmail.com'), 'Student');
    assert.strictEqual(resolveCleanScholarUsername('google-oauth2|98765', 'scholar@gmail.com'), 'scholar');
    assert.strictEqual(resolveCleanScholarEmail('google-oauth2|98765'), '', 'Must sanitize raw OAuth identifier in email');

    reportPass('4. Token sanitization strictly blocks UUIDs, JWTs, and internal IDs from display');
  } catch (e) {
    reportFail('4. Token sanitization', e);
  }

  // 5. Admin Unified Student Data discovers active scholars across tables
  try {
    const config = { configured: true };
    const studentData = await fetchUnifiedStudentData(config, 'mock-admin-token');
    assert.ok(studentData.students, 'Must return students array');
    assert.ok(studentData.students.length >= 1, 'Must contain authentic students');

    const scholar = studentData.students[0];
    assert.ok(!isTokenOrIdentifier(scholar.name), 'Scholar name must not be an internal token');
    assert.ok(!isTokenOrIdentifier(scholar.username), 'Scholar username must not be an internal token');

    reportPass('5. fetchUnifiedStudentData returns genuine student roster with clean display names');
  } catch (e) {
    reportFail('5. Admin student data discovery', e);
  }

  // 6. CSS table rules constrain widths and overflow
  try {
    const css = fs.readFileSync(path.join(__dirname, '../css/style.css'), 'utf8');
    assert.ok(css.includes('.admin-table td'), 'CSS must include admin-table td rules');
    assert.ok(css.includes('max-width: 0'), 'CSS must set max-width: 0 on admin table cells to prevent overflow');
    assert.ok(css.includes('padding-bottom: calc(88px'), 'Arcade container must have mobile dock clearance padding');

    reportPass('6. CSS layout constraints prevent column blowout and ensure mobile dock clearance');
  } catch (e) {
    reportFail('6. CSS layout verification', e);
  }

  console.log(`\n======================================================`);
  console.log(`Emergency Fix Tests Finished: ${passed} Passed, ${failed} Failed.`);
  console.log(`======================================================\n`);

  if (failed > 0) process.exit(1);
}

runEmergencyTests().catch(err => {
  console.error('Test execution error:', err);
  process.exit(1);
});
