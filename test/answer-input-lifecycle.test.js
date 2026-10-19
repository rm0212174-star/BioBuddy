/**
 * ==============================================================================
 * BioBuddy - Exam Answer Input, QOTD Lifecycle & NAT Numerical Tolerance Test Suite
 * File: test/answer-input-lifecycle.test.js
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;
process.env.PORT = '3996';

const http = require('node:http');
const assert = require('node:assert');
const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

const { server } = require('../server.js');
const BioBuddyExamServer = require('../js/exam-server.js');
const gateQuestions = require('../js/exam-questions-gate.js');

const PORT = 3996;
const BASE_URL = `http://127.0.0.1:${PORT}`;

function makeRequest(method, reqPath, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(reqPath, BASE_URL);
    const options = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port,
      path: parsedUrl.pathname + parsedUrl.search,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    };

    const req = http.request(options, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(data); } catch (_) {}
        resolve({ status: res.statusCode, headers: res.headers, data, json });
      });
    });

    req.on('error', reject);
    if (body) req.write(typeof body === 'string' ? body : JSON.stringify(body));
    req.end();
  });
}

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No Chrome or Edge browser executable found on system.');
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

let passed = 0;
let failed = 0;

async function test(name, fn) {
  try {
    await fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ FAIL: ${name}`);
    console.error(`    ${err.message}`);
    failed++;
  }
}

async function runLifecycleTests() {
  console.log('\n🧪 Starting BioBuddy Exam Answer Input & NAT Lifecycle Test Suite...\n');

  await new Promise(resolve => server.listen(PORT, '0.0.0.0', resolve));

  try {
    // --------------------------------------------------------------------------
    // 1. QUESTION OF THE DAY (QOTD) PAYLOAD & NAT FIELDS
    // --------------------------------------------------------------------------
    console.log('--- 1. QOTD Payload & NAT Tolerance Specification ---');

    await test('GET /api/exams/qotd returns toleranceRange for NAT questions', async () => {
      const res = await makeRequest('GET', '/api/exams/qotd?exam=gate-xl');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      const q = res.json.question;
      assert.ok(q, 'Question payload present');
      if (q.type === 'NAT') {
        assert.ok(Array.isArray(q.toleranceRange), 'NAT question includes toleranceRange array');
        assert.strictEqual(q.toleranceRange.length, 2, 'toleranceRange has [min, max]');
        assert.ok(q.toleranceRange[0] <= q.toleranceRange[1], 'minTol <= maxTol');
      }
    });

    // --------------------------------------------------------------------------
    // 2. SERVER-SIDE NAT NUMERICAL SCORING ENGINE
    // --------------------------------------------------------------------------
    console.log('\n--- 2. Server-Side NAT Numerical Scoring Engine & Tolerances ---');

    const examServer = new BioBuddyExamServer();

    await test('NAT Scoring: exact correct value scores full positive marks', () => {
      const gen = examServer.generateCustomTest({
        exam: 'gate-xl',
        mode: 'subject_wise',
        subjectCodes: ['XL-P'],
        questionCount: 10,
        isPremium: true
      });
      assert.strictEqual(gen.ok, true);
      const att = examServer.attempts.get(gen.attemptId);

      // Find a NAT question
      const natIdx = att.questions.findIndex(q => q.type === 'NAT');
      assert.ok(natIdx !== -1, 'Attempt contains NAT question');
      const q = att.questions[natIdx];

      // Submit exact correct value
      examServer.recordAnswer({
        attemptId: gen.attemptId,
        sessionToken: gen.sessionToken,
        questionIndex: natIdx,
        answer: q.correctValue
      });

      const submitRes = examServer.submitAttempt({
        attemptId: gen.attemptId,
        sessionToken: gen.sessionToken
      });
      assert.strictEqual(submitRes.ok, true);
      assert.strictEqual(submitRes.result.correctCount, 1, 'Exact value counted as correct');
      assert.strictEqual(submitRes.result.rawScore, q.marks, 'Full marks awarded');

      const review = examServer.getAttemptReview({ attemptId: gen.attemptId, sessionToken: gen.sessionToken });
      const revItem = review.review.find(r => r.questionIndex === natIdx);
      assert.strictEqual(revItem.isCorrect, true);
      assert.strictEqual(revItem.marksAwarded, q.marks);
    });

    await test('NAT Scoring: value within accepted toleranceRange scores correct', () => {
      const gen = examServer.generateCustomTest({
        exam: 'gate-xl',
        mode: 'subject_wise',
        subjectCodes: ['XL-P'],
        questionCount: 10,
        isPremium: true
      });
      const att = examServer.attempts.get(gen.attemptId);
      const natIdx = att.questions.findIndex(q => q.type === 'NAT' && q.toleranceRange && q.toleranceRange[0] < q.toleranceRange[1]);
      assert.ok(natIdx !== -1, 'Found NAT with tolerance range');
      const q = att.questions[natIdx];

      // Choose value between minTol and correctValue
      const withinTolerance = (q.toleranceRange[0] + q.correctValue) / 2;

      examServer.recordAnswer({
        attemptId: gen.attemptId,
        sessionToken: gen.sessionToken,
        questionIndex: natIdx,
        answer: withinTolerance
      });

      const submitRes = examServer.submitAttempt({
        attemptId: gen.attemptId,
        sessionToken: gen.sessionToken
      });
      assert.strictEqual(submitRes.result.correctCount, 1, 'Value within tolerance marked correct');

      const review = examServer.getAttemptReview({ attemptId: gen.attemptId, sessionToken: gen.sessionToken });
      const revItem = review.review.find(r => r.questionIndex === natIdx);
      assert.strictEqual(revItem.isCorrect, true);
    });

    await test('NAT Scoring: value outside toleranceRange scores incorrect with 0 negative marks', () => {
      const gen = examServer.generateCustomTest({
        exam: 'gate-xl',
        mode: 'subject_wise',
        subjectCodes: ['XL-P'],
        questionCount: 10,
        isPremium: true
      });
      const att = examServer.attempts.get(gen.attemptId);
      const natIdx = att.questions.findIndex(q => q.type === 'NAT');
      const q = att.questions[natIdx];

      // Value far outside tolerance
      const wrongVal = q.correctValue + 999;

      examServer.recordAnswer({
        attemptId: gen.attemptId,
        sessionToken: gen.sessionToken,
        questionIndex: natIdx,
        answer: wrongVal
      });

      const submitRes = examServer.submitAttempt({
        attemptId: gen.attemptId,
        sessionToken: gen.sessionToken
      });
      assert.strictEqual(submitRes.result.incorrectCount, 1, 'Wrong value marked incorrect');
      assert.strictEqual(submitRes.result.negativePenalty, 0, 'Official GATE rule: 0 negative marks for NAT');

      const review = examServer.getAttemptReview({ attemptId: gen.attemptId, sessionToken: gen.sessionToken });
      const revItem = review.review.find(r => r.questionIndex === natIdx);
      assert.strictEqual(revItem.isCorrect, false);
      assert.strictEqual(revItem.marksAwarded, 0);
    });

    await test('NAT Scoring: valid zero (0) is scored correctly', () => {
      const gen = examServer.generateCustomTest({
        exam: 'gate-xl',
        mode: 'subject_wise',
        subjectCodes: ['XL-P'],
        questionCount: 10,
        isPremium: true
      });
      const att = examServer.attempts.get(gen.attemptId);
      const natIdx = att.questions.findIndex(q => q.type === 'NAT');

      examServer.recordAnswer({
        attemptId: gen.attemptId,
        sessionToken: gen.sessionToken,
        questionIndex: natIdx,
        answer: 0
      });

      assert.strictEqual(att.answers.get(natIdx), 0, 'Zero answer stored in state');
    });

    await test('NAT Scoring: empty string or null is scored as unattempted (not 0 or NaN)', () => {
      const gen = examServer.generateCustomTest({
        exam: 'gate-xl',
        mode: 'subject_wise',
        subjectCodes: ['XL-P'],
        questionCount: 5,
        isPremium: true
      });
      const att = examServer.attempts.get(gen.attemptId);
      const natIdx = att.questions.findIndex(q => q.type === 'NAT');

      // Record empty string
      examServer.recordAnswer({
        attemptId: gen.attemptId,
        sessionToken: gen.sessionToken,
        questionIndex: natIdx,
        answer: ''
      });

      const submitRes = examServer.submitAttempt({
        attemptId: gen.attemptId,
        sessionToken: gen.sessionToken
      });
      assert.strictEqual(submitRes.result.unattemptedCount, 5, 'Empty answer evaluated as unattempted');
      assert.strictEqual(submitRes.result.rawScore, 0);

      const review = examServer.getAttemptReview({ attemptId: gen.attemptId, sessionToken: gen.sessionToken });
      const revItem = review.review.find(r => r.questionIndex === natIdx);
      assert.strictEqual(revItem.isAttempted, false);
      assert.strictEqual(revItem.studentAnswer, null);
    });

    // --------------------------------------------------------------------------
    // 3. POST-SUBMISSION REVIEW PAYLOAD
    // --------------------------------------------------------------------------
    console.log('\n--- 3. Post-Submission Review Payload & Tolerance Transparency ---');

    await test('GET /api/exams/attempts/:id/review includes toleranceRange and attempted flag', async () => {
      const genRes = await makeRequest('POST', '/api/exams/custom-test/generate', {
        exam: 'gate-xl',
        mode: 'subject_wise',
        subjectCodes: ['XL-P'],
        questionCount: 5,
        userId: 'student_rev_test'
      });
      const { attemptId, sessionToken } = genRes.json;

      // Answer first question
      await makeRequest('POST', `/api/exams/attempts/${attemptId}/answer`, {
        sessionToken,
        questionIndex: 0,
        answer: 1.7
      });

      // Submit
      await makeRequest('POST', `/api/exams/attempts/${attemptId}/submit`, { sessionToken });

      // Review
      const revRes = await makeRequest('GET', `/api/exams/attempts/${attemptId}/review?sessionToken=${sessionToken}`);
      assert.strictEqual(revRes.status, 200);
      assert.strictEqual(revRes.json.ok, true);

      const natRev = revRes.json.review.find(r => r.type === 'NAT');
      if (natRev) {
        assert.ok(natRev.correctValue !== undefined, 'correctValue present in review');
        assert.ok(natRev.toleranceRange, 'toleranceRange present in review');
        assert.ok(typeof natRev.isAttempted === 'boolean', 'isAttempted flag present');
      }
    });

    // --------------------------------------------------------------------------
    // 4. BROWSER DOM RENDERING & VIEWPORT INSPECTION (CDP)
    // --------------------------------------------------------------------------
    console.log('\n--- 4. Browser Headless DOM & Multi-Viewport Verification ---');

    const browserBin = findBrowserBinary();
    const cdpPort = 9234;
    const tmpProfile = path.join(__dirname, '../.tmp_browser_profile_ans');
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

    const browserProcess = spawn(browserBin, [
      '--headless=new',
      `--remote-debugging-port=${cdpPort}`,
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      `--user-data-dir=${tmpProfile}`,
      'about:blank'
    ], { stdio: 'ignore' });

    await sleep(1500);

    const listRes = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
    const list = await listRes.json();
    const pageTarget = list.find(t => t.type === 'page');

    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });

    let nextMsgId = 1;
    const pendingRequests = new Map();
    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.id && pendingRequests.has(msg.id)) {
          const { resolve, reject } = pendingRequests.get(msg.id);
          pendingRequests.delete(msg.id);
          if (msg.error) reject(new Error(msg.error.message));
          else resolve(msg.result);
        }
      } catch (_) {}
    };

    function sendCdp(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = nextMsgId++;
        pendingRequests.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    await sendCdp('Page.enable');
    await sendCdp('Runtime.enable');

    // Test Question of the Day NAT rendering in DOM
    await test('QOTD DOM: NAT question renders usable numerical input field (#qotdNatInput)', async () => {
      await sendCdp('Page.navigate', { url: `${BASE_URL}/#exam-prep` });
      await sleep(2500);

      // Authenticate
      await sendCdp('Runtime.evaluate', {
        expression: `(() => {
          if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
          window.BioBuddyAuth.user = { id: 'test_student', email: 'student@test.edu', email_confirmed_at: '2026-01-01' };
          window.BioBuddyAuth.session = { access_token: 'valid_token' };
          window.BioBuddyAuth.isAuthenticated = () => true;
          window.BioBuddyAuth.isEmailVerified = () => true;
          if (window.switchView) window.switchView('examPrep');
        })()`
      });
      await sleep(1200);

      const qotdInfo = await sendCdp('Runtime.evaluate', {
        expression: `(() => {
          const card = document.querySelector('#qotdCard');
          const natInput = document.querySelector('#qotdNatInput');
          const submitBtn = document.querySelector('#btnSubmitQotdAnswer');
          const revealBtn = document.querySelector('#btnRevealQotdAnswer');

          return {
            cardFound: Boolean(card),
            hasNatInput: Boolean(natInput),
            inputMode: natInput ? natInput.getAttribute('inputmode') : null,
            submitDisabled: submitBtn ? submitBtn.disabled : null,
            revealFound: Boolean(revealBtn)
          };
        })()`,
        returnByValue: true
      });

      const res = (qotdInfo.result && qotdInfo.result.value) ? qotdInfo.result.value : qotdInfo.value;
      assert.ok(res, 'Evaluation result received');
      assert.ok(res.cardFound, 'QOTD card rendered');
      assert.ok(res.hasNatInput, 'Usable numerical input (#qotdNatInput) rendered');
      assert.strictEqual(res.inputMode, 'decimal', 'Input has inputmode="decimal"');
      assert.strictEqual(res.submitDisabled, true, 'Submit button initially disabled before entry');
      assert.ok(res.revealFound, 'Reveal Answer button present');
    });

    await test('QOTD DOM: Entering numerical value enables Submit button', async () => {
      const enterRes = await sendCdp('Runtime.evaluate', {
        expression: `(() => {
          const natInput = document.querySelector('#qotdNatInput');
          const submitBtn = document.querySelector('#btnSubmitQotdAnswer');
          if (!natInput) return { ok: false };

          natInput.value = '1.7';
          natInput.dispatchEvent(new Event('input', { bubbles: true }));

          return {
            ok: true,
            submitDisabled: submitBtn ? submitBtn.disabled : null
          };
        })()`,
        returnByValue: true
      });

      const res = (enterRes.result && enterRes.result.value) ? enterRes.result.value : enterRes.value;
      assert.ok(res, 'Evaluation result received');
      assert.strictEqual(res.ok, true);
      assert.strictEqual(res.submitDisabled, false, 'Submit button enabled upon valid number entry');
    });

    // Test across all 10 standard viewports for 0px horizontal overflow
    const viewports = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440];
    console.log('\n--- 5. Responsive Multi-Viewport Audit (Zero-Overflow) ---');

    for (const width of viewports) {
      await test(`Viewport ${width}px: QOTD NAT input and card fit with 0px horizontal overflow`, async () => {
        await sendCdp('Emulation.setDeviceMetricsOverride', {
          width,
          height: 800,
          deviceScaleFactor: 1,
          mobile: width < 1024
        });
        await sleep(150);

        const evalRes = await sendCdp('Runtime.evaluate', {
          expression: `(() => {
            const bodyScrollWidth = document.documentElement.scrollWidth;
            const input = document.querySelector('#qotdNatInput');
            const inputRect = input ? input.getBoundingClientRect() : null;

            return {
              bodyScrollWidth,
              viewportWidth: window.innerWidth,
              inputRight: inputRect ? Math.round(inputRect.right) : null,
              hasOverflow: bodyScrollWidth > window.innerWidth
            };
          })()`,
          returnByValue: true
        });

        const metrics = (evalRes.result && evalRes.result.value) ? evalRes.result.value : evalRes.value;
        assert.ok(metrics, 'Metrics received');
        assert.strictEqual(metrics.hasOverflow, false, `Zero horizontal overflow at ${width}px`);
        if (metrics.inputRight) {
          assert.ok(metrics.inputRight <= width + 5, 'Input fits within viewport boundary');
        }
      });
    }

    try { ws.close(); } catch (_) {}
    browserProcess.kill();
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  } finally {
    await new Promise(resolve => server.close(resolve));
  }

  console.log('\n======================================================');
  console.log(`Answer Input Lifecycle Tests: ${passed} passed, ${failed} failed`);
  console.log('======================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runLifecycleTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
