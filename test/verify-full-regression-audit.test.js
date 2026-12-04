/**
 * ==============================================================================
 * BioBuddy - Comprehensive Full Website Regression Audit Test Suite
 * File: test/verify-full-regression-audit.test.js
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
process.env.PORT = '4028';

const http = require('node:http');
const https = require('node:https');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(chromePath) ? chromePath : edgePath;

const { server, serverExamService } = require('../server.js');
const { ARCADE_DATA, BioBuddyArcade, BioBuddyArcadeManager } = require('../js/arcade-engine.js');

let passCount = 0;
let failCount = 0;

function it(name, fn) {
  try {
    fn();
    console.log(`  PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

async function itAsync(name, fn) {
  try {
    await fn();
    console.log(`  PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

function base64UrlEncode(obj) {
  return Buffer.from(JSON.stringify(obj))
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function createMockJwt({ email, role = 'student', confirmed = true }) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const payload = {
    sub: 'scholar-regression-user-123',
    email,
    role: 'authenticated',
    app_metadata: { provider: 'email' },
    user_metadata: { role, full_name: 'Regression Scholar', email_verified: confirmed },
    email_confirmed_at: confirmed ? '2026-01-01T00:00:00Z' : null,
    exp: Math.floor(Date.now() / 1000) + 3600 * 24
  };
  return `${base64UrlEncode(header)}.${base64UrlEncode(payload)}.signature`;
}

const mockStudentToken = createMockJwt({ email: 'scholar@university.edu', role: 'student', confirmed: true });

function apiRequest(method, pathname, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const reqHeaders = {
      'Authorization': `Bearer ${mockStudentToken}`,
      ...headers
    };
    if (body && !reqHeaders['Content-Type']) {
      reqHeaders['Content-Type'] = 'application/json';
    }
    const payloadStr = body ? (typeof body === 'string' ? body : JSON.stringify(body)) : null;
    if (payloadStr) {
      reqHeaders['Content-Length'] = Buffer.byteLength(payloadStr);
    }

    const req = http.request({
      hostname: '127.0.0.1',
      port: 4028,
      path: pathname,
      method,
      headers: reqHeaders
    }, (res) => {
      let raw = '';
      res.on('data', chunk => raw += chunk);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(raw); } catch (_) {}
        resolve({ status: res.statusCode, headers: res.headers, body: raw, json });
      });
    });

    req.on('error', reject);
    if (payloadStr) req.write(payloadStr);
    req.end();
  });
}

async function runTestSuite() {
  console.log('======================================================');
  console.log('VERIFYING BIOBUDDY FULL WEBSITE REGRESSION AUDIT');
  console.log('======================================================\n');

  // Start test server on port 4028
  await new Promise(resolve => server.listen(4028, '127.0.0.1', resolve));

  let chromeProc = null;
  let ws = null;

  try {
    // --------------------------------------------------------------------------
    // 1. EXAM PREP SUITE: GATE XL & CSIR NET
    // --------------------------------------------------------------------------
    console.log('--- 1. Exam Prep Backend Services: GATE XL & CSIR NET ---');

    it('Exam server loaded both GATE XL and CSIR NET question banks', () => {
      assert.ok(serverExamService.gateQuestions.length >= 100, `GATE questions count: ${serverExamService.gateQuestions.length}`);
      assert.ok(serverExamService.csirQuestions.length >= 50, `CSIR questions count: ${serverExamService.csirQuestions.length}`);
    });

    await itAsync('GET /api/exams/gate-xl/syllabus returns complete GATE XL specification', async () => {
      const res = await apiRequest('GET', '/api/exams/gate-xl/syllabus');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.strictEqual(res.json.exam.examId, 'gate-xl');
      assert.ok(Array.isArray(res.json.exam.structure.compulsory), 'Must have compulsory sections');
      assert.ok(Array.isArray(res.json.exam.structure.optionalSectionsAvailable), 'Must have optional sections');
    });

    await itAsync('GET /api/exams/csir-net/syllabus returns complete CSIR NET specification', async () => {
      const res = await apiRequest('GET', '/api/exams/csir-net/syllabus');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.strictEqual(res.json.exam.examId, 'csir-net');
      assert.ok(Array.isArray(res.json.exam.parts), 'Must have Parts A, B, C');
      assert.ok(Array.isArray(res.json.exam.units), 'Must have Units 1-13');
      assert.strictEqual(res.json.exam.units.length, 13);
    });

    await itAsync('GET /api/exams/gate-xl/questions/availability returns live counts', async () => {
      const res = await apiRequest('GET', '/api/exams/gate-xl/questions/availability');
      assert.strictEqual(res.status, 200);
      assert.ok(res.json.totalAvailable > 0, 'Total available questions must be > 0');
    });

    await itAsync('GET /api/exams/csir-net/questions/availability returns live counts', async () => {
      const res = await apiRequest('GET', '/api/exams/csir-net/questions/availability');
      assert.strictEqual(res.status, 200);
      assert.ok(res.json.totalAvailable > 0, 'Total available questions must be > 0');
    });

    await itAsync('GET /api/exams/qotd returns daily questions for both exams', async () => {
      const gateRes = await apiRequest('GET', '/api/exams/qotd?exam=gate-xl');
      assert.strictEqual(gateRes.status, 200);
      assert.strictEqual(gateRes.json.ok, true);
      assert.ok(gateRes.json.question.id, 'GATE QOTD has ID');

      const csirRes = await apiRequest('GET', '/api/exams/qotd?exam=csir-net');
      assert.strictEqual(csirRes.status, 200);
      assert.strictEqual(csirRes.json.ok, true);
      assert.ok(csirRes.json.question.id, 'CSIR QOTD has ID');
    });

    let gateAttemptId = null;
    let gateSessionToken = null;

    await itAsync('POST /api/exams/custom-test/generate generates GATE XL test session', async () => {
      const res = await apiRequest('POST', '/api/exams/custom-test/generate', {
        exam: 'gate-xl',
        mode: 'subject_wise',
        subjectCodes: ['XL-S'],
        questionCount: 5,
        yearStart: 2020,
        yearEnd: 2026,
        difficulty: 'All',
        sourceMode: 'all',
        userId: 'scholar-regression-user-123'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.ok(res.json.attemptId, 'Must return attemptId');
      assert.ok(res.json.sessionToken, 'Must return sessionToken');
      assert.strictEqual(res.json.questions.length, 5);
      gateAttemptId = res.json.attemptId;
      gateSessionToken = res.json.sessionToken;
    });

    await itAsync('POST /api/exams/attempts/:id/answer records answer for GATE test', async () => {
      const res = await apiRequest('POST', `/api/exams/attempts/${gateAttemptId}/answer`, {
        sessionToken: gateSessionToken,
        questionIndex: 0,
        answer: 1
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
    });

    await itAsync('POST /api/exams/attempts/:id/submit scores GATE test and returns breakdown', async () => {
      const res = await apiRequest('POST', `/api/exams/attempts/${gateAttemptId}/submit`, {
        sessionToken: gateSessionToken
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.ok(typeof res.json.result.rawScore === 'number', 'Must return rawScore');
    });

    await itAsync('POST /api/exams/custom-test/generate generates CSIR NET test session', async () => {
      const res = await apiRequest('POST', '/api/exams/custom-test/generate', {
        exam: 'csir-net',
        mode: 'subject_wise',
        units: ['part-a'],
        questionCount: 5,
        yearStart: 2020,
        yearEnd: 2026,
        difficulty: 'All',
        sourceMode: 'all',
        userId: 'scholar-regression-user-123'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.ok(res.json.questions.length > 0, 'CSIR test must return questions');
    });

    // --------------------------------------------------------------------------
    // 2. PUZZLE ARCADE: ALL 6 GAMES DATA INTEGRITY & APIS
    // --------------------------------------------------------------------------
    console.log('\n--- 2. Puzzle Arcade: All 6 Games Data Integrity & Backend ---');

    it('ARCADE_DATA has valid data for all 6 playable games', () => {
      assert.ok(Array.isArray(ARCADE_DATA.nameDetective) && ARCADE_DATA.nameDetective.length >= 10, 'Game 1: Name Detective');
      assert.ok(Array.isArray(ARCADE_DATA.pathwayOrdering) && ARCADE_DATA.pathwayOrdering.length >= 3, 'Game 2: Pathway Ordering');
      assert.ok(Array.isArray(ARCADE_DATA.unscrambleWords) && ARCADE_DATA.unscrambleWords.length >= 10, 'Game 3: Unscramble');
      assert.ok(Array.isArray(ARCADE_DATA.matchSets) && ARCADE_DATA.matchSets.length >= 4, 'Game 4: Match Connect');
      assert.ok(Array.isArray(ARCADE_DATA.escapeRooms) && ARCADE_DATA.escapeRooms.length >= 1, 'Game 5: Escape Lab');
      assert.ok(ARCADE_DATA.nameDetective.length > 0, 'Game 6: Daily Challenge dependencies');
    });

    await itAsync('GET /api/arcade/daily returns active daily arcade challenge metadata', async () => {
      const res = await apiRequest('GET', '/api/arcade/daily');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.ok(res.json.games, 'Must return games config');
    });

    await itAsync('POST /api/arcade/progress records progress without resetting state', async () => {
      const res = await apiRequest('POST', '/api/arcade/progress', {
        gameId: 'nameDetective',
        score: 50,
        completedCount: 1,
        totalLimit: 5
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
    });

    // --------------------------------------------------------------------------
    // 3. AUTOMATED BROWSER AUDIT VIA CHROME / EDGE CDP
    // --------------------------------------------------------------------------
    console.log('\n--- 3. Browser End-to-End Visual & Interaction Verification ---');

    const cdpPort = 9345;
    chromeProc = spawn(browserBin, [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-extensions',
      `--remote-debugging-port=${cdpPort}`,
      'about:blank'
    ]);

    let wsUrl = null;
    for (let attempt = 0; attempt < 30; attempt++) {
      await new Promise(r => setTimeout(r, 200));
      try {
        const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
        if (res.ok) {
          const list = await res.json();
          const page = list.find(t => t.type === 'page');
          if (page && page.webSocketDebuggerUrl) {
            wsUrl = page.webSocketDebuggerUrl;
            break;
          }
        }
      } catch (_) {}
    }

    assert.ok(wsUrl, 'Chrome CDP WebSocket must connect');

    ws = new WebSocket(wsUrl);
    await new Promise(r => ws.onopen = r);

    let msgId = 1;
    const send = (m, p = {}) => new Promise((resolve, reject) => {
      const cur = msgId++;
      const h = (e) => {
        const data = JSON.parse(e.data);
        if (data.id === cur) {
          ws.removeEventListener('message', h);
          if (data.error) reject(data.error);
          else resolve(data.result);
        }
      };
      ws.addEventListener('message', h);
      ws.send(JSON.stringify({ id: cur, method: m, params: p }));
    });

    const evaluate = async (expr) => {
      const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
      return res.result ? res.result.value : null;
    };

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');

    // 3a. Unauthenticated visit to root
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });

    console.log('Testing Unauthenticated visit to http://127.0.0.1:4028/');
    await send('Page.navigate', { url: 'http://127.0.0.1:4028/' });
    await new Promise(r => setTimeout(r, 1500));

    let currentUrl = await evaluate('window.location.href');
    assert.ok(currentUrl.includes('/login'), `Unauthenticated visit must redirect to /login, got: ${currentUrl}`);
    console.log('  PASS: Unauthenticated root visit correctly redirected to /login');

    // 3b. Authenticate Scholar Session in localStorage
    console.log('Hydrating authenticated scholar session in localStorage...');
    const authStorageScript = `
      (function() {
        var user = {
          id: 'scholar-regression-user-123',
          email: 'scholar@university.edu',
          app_metadata: { provider: 'google', providers: ['google'] },
          user_metadata: { full_name: 'Regression Scholar', email_verified: true },
          email_confirmed_at: '2026-01-01T00:00:00Z'
        };
        var session = {
          access_token: '${mockStudentToken}',
          token_type: 'bearer',
          user: user
        };
        localStorage.setItem('sb-testproject-auth-token', JSON.stringify({ currentSession: session, user: user }));
        localStorage.setItem('biobuddy_academic_theme', 'night');
      })();
    `;
    await evaluate(authStorageScript);

    // 3c. Navigate to /dashboard
    console.log('Navigating to http://127.0.0.1:4028/dashboard with authenticated session...');
    await send('Page.navigate', { url: 'http://127.0.0.1:4028/dashboard' });
    await new Promise(r => setTimeout(r, 2000));

    currentUrl = await evaluate('window.location.href');
    assert.ok(!currentUrl.includes('/login'), 'Authenticated scholar must NOT be redirected to /login');
    const isDashboardVisible = await evaluate('document.getElementById("view-dashboard").style.display !== "none"');
    assert.strictEqual(isDashboardVisible, true, 'Dashboard view must be visible');
    console.log('  PASS: Authenticated scholar loads Dashboard successfully');

    // 3d. Navigate to Exam Prep (#exam-prep)
    console.log('Testing Exam Prep Center (#exam-prep)...');
    await evaluate('window.location.hash = "#exam-prep"');
    await new Promise(r => setTimeout(r, 1200));

    const isExamPrepVisible = await evaluate('document.getElementById("view-exam-prep").style.display !== "none"');
    assert.strictEqual(isExamPrepVisible, true, 'Exam Prep view must be visible');

    // Verify GATE XL active by default
    const isGateActive = await evaluate('document.getElementById("toggleGateBtn").classList.contains("active")');
    assert.strictEqual(isGateActive, true, 'GATE XL button must be active by default');
    console.log('  PASS: Exam Prep opens with GATE XL active');

    // Switch to CSIR NET
    console.log('Clicking CSIR NET Toggle button...');
    await evaluate('document.getElementById("toggleCsirBtn").click()');
    await new Promise(r => setTimeout(r, 500));

    const isCsirActive = await evaluate('document.getElementById("toggleCsirBtn").classList.contains("active")');
    assert.strictEqual(isCsirActive, true, 'CSIR NET button must become active immediately');
    const hasCsirUnits = await evaluate('Boolean(document.querySelector(".csir-units-grid"))');
    assert.strictEqual(hasCsirUnits, true, 'CSIR Units 1-13 grid must be rendered');
    console.log('  PASS: Switching to CSIR-UGC NET Life Sciences is instant and renders all units');

    // Switch back to GATE XL
    console.log('Clicking GATE XL Toggle button...');
    await evaluate('document.getElementById("toggleGateBtn").click()');
    await new Promise(r => setTimeout(r, 500));

    const isGateActiveAgain = await evaluate('document.getElementById("toggleGateBtn").classList.contains("active")');
    assert.strictEqual(isGateActiveAgain, true, 'GATE XL button must become active again');
    console.log('  PASS: Switching back to GATE XL works smoothly');

    // Toggle optional section selection
    const initialSelectedCard = await evaluate('document.querySelector(".gate-subject-card[data-gate-subject=\'XL-Q\']").classList.contains("selected")');
    await evaluate('document.querySelector(".gate-subject-card[data-gate-subject=\'XL-Q\']").click()');
    await new Promise(r => setTimeout(r, 300));
    const toggledSelectedCard = await evaluate('document.querySelector(".gate-subject-card[data-gate-subject=\'XL-Q\']").classList.contains("selected")');
    assert.notStrictEqual(initialSelectedCard, toggledSelectedCard, 'Clicking optional card must toggle selection state');
    console.log('  PASS: GATE XL optional subject cards selection updates visually');

    // Launch Direct Test (5 questions)
    console.log('Launching 5-question direct practice test in GATE XL...');
    await evaluate('document.querySelector(".btn-gate-direct-practice").click()');
    await new Promise(r => setTimeout(r, 1500));

    const arenaOpen = await evaluate('Boolean(document.querySelector(".arena-wrapper"))');
    assert.strictEqual(arenaOpen, true, 'Arena test view must open');
    const hasTimer = await evaluate('Boolean(document.getElementById("arenaTimerDisplay"))');
    assert.strictEqual(hasTimer, true, 'Timer must be present and running');
    console.log('  PASS: Test arena launches directly with active timer');

    // Handle answer input whether MCQ/MSQ or NAT
    const answerResult = await evaluate(`
      (function() {
        var opt = document.querySelector(".exam-option-item");
        if (opt) {
          opt.click();
          return { answered: true, type: 'MCQ_MSQ', isSelected: opt.classList.contains("selected") };
        }
        var nat = document.getElementById("natAnswerInput");
        if (nat) {
          nat.value = "42";
          nat.dispatchEvent(new Event("input", { bubbles: true }));
          return { answered: true, type: 'NAT', isSelected: true };
        }
        return { answered: false };
      })()
    `);
    assert.strictEqual(answerResult.answered, true, 'Question must allow answering');
    assert.strictEqual(answerResult.isSelected, true, 'Option/input must reflect state');
    console.log('  PASS: Question interaction records answer and updates UI visually');

    // Submit test modal
    console.log('Submitting test...');
    await evaluate('document.getElementById("btnSubmitTestModal").click()');
    await new Promise(r => setTimeout(r, 500));
    // Confirm submit inside modal
    await evaluate('document.getElementById("btnConfirmSubmit").click()');
    await new Promise(r => setTimeout(r, 2000));

    const resultsOpen = await evaluate('Boolean(document.querySelector(".exam-review-container"))');
    assert.strictEqual(resultsOpen, true, 'Exam results view must render with scored breakdown');
    console.log('  PASS: Test successfully submitted and scored on server');

    // Click "Back" from results -> returns to Exam Prep hub, then Back -> Dashboard
    console.log('Clicking "Back" from exam results...');
    await evaluate('document.getElementById("btnResultsBackDashboard").click()');
    await new Promise(r => setTimeout(r, 600));
    await evaluate('document.querySelector("#view-exam-prep .view-back-btn").click()');
    await new Promise(r => setTimeout(r, 800));

    const backAtDash = await evaluate('document.getElementById("view-dashboard").style.display !== "none"');
    assert.strictEqual(backAtDash, true, 'Must return cleanly to #dashboard');
    console.log('  PASS: "Back" from exam results -> Exam Prep -> Dashboard');

    // 3e. Navigate to Puzzle Arcade (#arcade)
    console.log('\nTesting Puzzle Arcade (#arcade)...');
    await evaluate('window.location.hash = "#arcade"');
    await new Promise(r => setTimeout(r, 1200));

    const isArcadeVisible = await evaluate('document.getElementById("view-arcade").style.display !== "none"');
    assert.strictEqual(isArcadeVisible, true, 'Arcade view must be visible');

    // Verify all 6 game cards exist in the lobby
    const gameCardsCount = await evaluate('document.querySelectorAll("[data-arcade-launch]").length');
    assert.strictEqual(gameCardsCount, 6, 'Must display all 6 game cards');
    console.log('  PASS: All 6 game cards rendered in Arcade lobby');

    // Test launching each of the 6 games and returning to lobby
    const games = [
      'nameDetective',
      'pathwayOrdering',
      'unscramble',
      'matchConnect',
      'escapeLab',
      'dailyChallenge'
    ];

    for (const g of games) {
      console.log(`Launching Arcade Game: ${g}...`);
      await evaluate(`document.querySelector('[data-arcade-launch="${g}"]').click()`);
      await new Promise(r => setTimeout(r, 600));

      const arenaDisplayed = await evaluate('document.getElementById("arcadeGameArena").style.display !== "none"');
      assert.strictEqual(arenaDisplayed, true, `Game arena must be visible for ${g}`);

      // Click Back to Lobby
      await evaluate(`
        (function() {
          var btn = document.getElementById("arcadeBackToLobbyBtn") || document.querySelector(".arcade-lobby-back-btn");
          if (btn) btn.click();
        })()
      `);
      await new Promise(r => setTimeout(r, 400));

      const lobbyDisplayed = await evaluate('document.getElementById("arcadeLobbyView").style.display !== "none"');
      assert.strictEqual(lobbyDisplayed, true, `Lobby must be visible after returning from ${g}`);
      console.log(`  PASS: Game ${g} launched and returned cleanly to lobby`);
    }

    // Click "Back" from Arcade top bar
    console.log('Clicking "Back" from Arcade...');
    await evaluate('document.querySelector("#view-arcade .view-back-btn").click()');
    await new Promise(r => setTimeout(r, 800));

    const returnedToDashFromArcade = await evaluate('document.getElementById("view-dashboard").style.display !== "none"');
    assert.strictEqual(returnedToDashFromArcade, true, 'Must return cleanly to #dashboard from Arcade');
    console.log('  PASS: "Back to Dashboard" from Arcade top bar navigates to dashboard');

    // 3f. Test Session Persistence on Refresh
    console.log('\nTesting session persistence across page reload on #exam-prep...');
    await evaluate('window.location.hash = "#exam-prep"');
    await new Promise(r => setTimeout(r, 500));
    await send('Page.reload');
    await new Promise(r => setTimeout(r, 2000));

    currentUrl = await evaluate('window.location.href');
    assert.ok(!currentUrl.includes('/login'), `Page reload must NOT logout user to /login, got: ${currentUrl}`);
    const examPrepStillVisible = await evaluate('document.getElementById("view-exam-prep").style.display !== "none"');
    assert.strictEqual(examPrepStillVisible, true, 'Exam prep remains visible post-reload');
    console.log('  PASS: Refreshing on #exam-prep preserves scholar session and view');

    // 3g. Test Standalone Resources Page "Back to BioBuddy"
    console.log('\nTesting /resources "Back to BioBuddy" button...');
    await send('Page.navigate', { url: 'http://127.0.0.1:4028/resources' });
    await new Promise(r => setTimeout(r, 2000));

    const onResources = await evaluate('window.location.pathname === "/resources"');
    assert.strictEqual(onResources, true, 'Loaded /resources');

    // Click Back to BioBuddy
    await evaluate('document.getElementById("btnBackToBioBuddy").click()');
    await new Promise(r => setTimeout(r, 2000));

    const landedAtBioBuddy = await evaluate('window.location.pathname === "/" || window.location.pathname === "/dashboard"');
    assert.strictEqual(landedAtBioBuddy, true, 'Back to BioBuddy button navigated back to application');
    const stillAuthAfterBack = await evaluate('!window.location.href.includes("/login")');
    assert.strictEqual(stillAuthAfterBack, true, 'User remains authenticated after clicking Back to BioBuddy');
    console.log('  PASS: "Back to BioBuddy" on /resources navigates cleanly without logout');

  } finally {
    try { if (ws) ws.close(); } catch (_) {}
    try { if (chromeProc) chromeProc.kill(); } catch (_) {}
    server.close();
  }

  console.log('\n======================================================');
  console.log(`Full Regression Tests Finished: ${passCount} Passed, ${failCount} Failed.`);
  console.log('======================================================\n');

  if (failCount > 0) {
    process.exit(1);
  }
}

runTestSuite().catch(err => {
  console.error('Fatal error during full regression audit test:', err);
  process.exit(1);
});
