/**
 * ==============================================================================
 * BioBuddy - Production Deployment Poller & Live Verification (V2)
 * File: test/poll-production-v2.js
 * ==============================================================================
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const assert = require('assert');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const CDP_PORT = 9340;

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No Chrome or Edge browser executable found.');
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 1;
    this.ws = null;
    this.callbacks = new Map();
  }

  async connect() {
    return new Promise((resolve, reject) => {
      const WebSocket = require('ws');
      this.ws = new WebSocket(this.wsUrl);
      this.ws.on('open', () => resolve());
      this.ws.on('error', (err) => reject(err));
      this.ws.on('message', (data) => {
        const msg = JSON.parse(data.toString());
        if (msg.id && this.callbacks.has(msg.id)) {
          const { res, rej } = this.callbacks.get(msg.id);
          this.callbacks.delete(msg.id);
          if (msg.error) rej(new Error(msg.error.message));
          else res(msg.result);
        }
      });
    });
  }

  async send(method, params = {}) {
    const id = this.id++;
    return new Promise((res, rej) => {
      this.callbacks.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(`Eval error: ${JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result && 'value' in res.result ? res.result.value : null;
  }

  close() {
    if (this.ws) {
      try { this.ws.close(); } catch (_) {}
    }
  }
}

async function waitForLiveDeployment(maxMinutes = 8) {
  console.log(`\n⏳ Polling Render live deployment (${LIVE_URL})...`);
  const startTime = Date.now();
  const maxWaitMs = maxMinutes * 60 * 1000;

  while (Date.now() - startTime < maxWaitMs) {
    try {
      const pdfRes = await fetch(`${LIVE_URL}/assets/syllabus/gate-xl-official-syllabus.pdf?t=${Date.now()}`);
      const gateRes = await fetch(`${LIVE_URL}/api/exams/gate-xl/questions/availability?t=${Date.now()}`);
      
      if (pdfRes.status === 200 && gateRes.status === 200) {
        const gateData = await gateRes.json();
        if (gateData.totalAvailable === 176) {
          console.log(`\n🎉 New deployment is LIVE on Render!`);
          console.log(`   - gate-xl-official-syllabus.pdf: HTTP ${pdfRes.status}`);
          console.log(`   - GATE XL Audited Questions: ${gateData.totalAvailable}`);
          return true;
        } else {
          process.stdout.write(`[Old version running: ${gateData.totalAvailable} questions]... `);
        }
      } else {
        process.stdout.write(`[Status: PDF ${pdfRes.status}, API ${gateRes.status}]... `);
      }
    } catch (err) {
      process.stdout.write(`[Connecting: ${err.message}]... `);
    }
    await sleep(15000);
  }
  throw new Error(`Timeout waiting for live deployment after ${maxMinutes} minutes.`);
}

async function runLiveVerification() {
  await waitForLiveDeployment();

  console.log('\n📊 Verifying Live Production APIs...');
  const csirPdfRes = await fetch(`${LIVE_URL}/assets/syllabus/csir-net-life-sciences-official.pdf?t=${Date.now()}`);
  assert.strictEqual(csirPdfRes.status, 200, 'CSIR official syllabus PDF must be accessible');
  console.log('✅ CSIR NET Official Syllabus PDF is accessible (HTTP 200)');

  const csirRes = await fetch(`${LIVE_URL}/api/exams/csir-net/questions/availability?t=${Date.now()}`);
  const csirData = await csirRes.json();
  assert.strictEqual(csirData.totalAvailable, 84, 'CSIR NET must have exactly 84 audited canonical questions');
  console.log('✅ CSIR NET Audited Questions count verified: 84');

  const qotdRes = await fetch(`${LIVE_URL}/api/exams/qotd?t=${Date.now()}`);
  const qotdData = await qotdRes.json();
  const qStem = qotdData.question.question || qotdData.question.stem;
  assert.ok(qotdData && qotdData.question && qStem, 'QOTD API should return question');
  console.log(`✅ QOTD API verified: "${qStem.substring(0, 50)}..."`);

  console.log('\n🌐 Launching Headless Browser for Live CDP Verification...');
  const browserBinary = findBrowserBinary();
  const userDataDir = path.join(ARTIFACT_DIR, 'scratch', 'browser-live-v2-profile');
  fs.mkdirSync(userDataDir, { recursive: true });

  const browserProc = spawn(browserBinary, [
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${userDataDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--headless=new',
    '--window-size=1440,900',
    'about:blank'
  ]);

  let cdp = null;

  try {
    let wsUrl = null;
    for (let i = 0; i < 20; i++) {
      await sleep(500);
      try {
        const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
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
    if (!wsUrl) throw new Error('Could not find CDP page target WebSocket URL');

    cdp = new CDPClient(wsUrl);
    await cdp.connect();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');

    console.log(`⏳ Navigating to ${LIVE_URL}...`);
    await cdp.send('Page.navigate', { url: LIVE_URL });
    await sleep(4000);

    // Dismiss splash loader
    await cdp.eval(`(() => {
      const loader = document.getElementById('app-loading-screen') || document.getElementById('loader') || document.querySelector('.initial-loader');
      if (loader) loader.style.display = 'none';
      if (document.body) document.body.classList.remove('loading');
    })()`);

    // Authenticate
    await cdp.eval(`(() => {
      if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
      window.BioBuddyAuth.user = { id: 'production_test_student', email: 'student@biobuddy.app' };
      window.BioBuddyAuth.isAuthenticated = () => true;
      window.BioBuddyAuth.isEmailVerified = () => true;
    })()`);

    // Navigate to exam-prep
    console.log('👉 Navigating to Exam Prep view...');
    await cdp.eval(`(() => {
      const link = document.getElementById('sidebarExamPrepLink') || document.querySelector('[data-nav="exam-prep"]');
      if (link) {
        link.click();
      } else if (typeof switchView === 'function') {
        switchView('examPrep');
      }
    })()`);

    for (let i = 0; i < 25; i++) {
      const loaded = await cdp.eval(`(() => {
        const view = document.getElementById('view-exam-prep');
        const heroPill = document.querySelector('.chip-verified-count');
        return Boolean(view && window.getComputedStyle(view).display !== 'none' && heroPill);
      })()`);
      if (loaded) break;
      await sleep(500);
    }

    // 1. Verify True Audited Counts on Dashboard
    const stats = await cdp.eval(`(() => {
      const heroPill = document.querySelector('.chip-verified-count');
      const customBtn = document.getElementById('heroCustomFilterBtn');
      const syllabusBtn = document.getElementById('heroViewSyllabusBtn');
      const mockBtn = document.getElementById('heroStartFullMockBtn');
      return {
        heroPillText: heroPill ? heroPill.textContent.trim() : null,
        hasCustomBtn: Boolean(customBtn),
        hasSyllabusBtn: Boolean(syllabusBtn),
        hasMockBtn: Boolean(mockBtn)
      };
    })()`);
    console.log('📊 Dashboard Stats on Live Production:', stats);
    assert.ok(stats.heroPillText.includes('176 Unique Questions'), 'Reports 176 unique GATE questions');
    assert.strictEqual(stats.hasCustomBtn, true, 'Custom Practice button is present');

    const dashShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-v2-exam-prep-dashboard.png'), Buffer.from(dashShot.data, 'base64'));
    console.log('📸 Captured: live-v2-exam-prep-dashboard.png');

    // 2. Test Question of the Day Interactive Selection & Submission
    console.log('👉 Testing Question of the Day (QOTD) Selection & Submit...');
    const qotdBefore = await cdp.eval(`(() => {
      const options = document.querySelectorAll('.qotd-option-item');
      const submitBtn = document.getElementById('btnSubmitQotdAnswer');
      return {
        optionsCount: options.length,
        submitDisabled: submitBtn ? submitBtn.disabled : null
      };
    })()`);
    console.log('   QOTD Initial State:', qotdBefore);
    assert.ok(qotdBefore.optionsCount >= 4, 'Has at least 4 options');

    // Click Option A (index 0)
    await cdp.eval(`(() => {
      const firstOpt = document.querySelector('.qotd-option-item[data-opt-idx="0"]');
      if (firstOpt) firstOpt.click();
    })()`);
    await sleep(500);

    // Click Submit
    await cdp.eval(`(() => {
      const submitBtn = document.getElementById('btnSubmitQotdAnswer');
      if (submitBtn) submitBtn.click();
    })()`);
    await sleep(800);

    const qotdSubmitted = await cdp.eval(`(() => {
      const feedbackBanner = document.querySelector('.qotd-feedback-banner');
      const explBox = document.getElementById('qotdExplanationBox');
      const officialKeyPill = document.querySelector('.qotd-key-pill');
      return {
        hasFeedback: Boolean(feedbackBanner),
        feedbackText: feedbackBanner ? feedbackBanner.textContent.trim() : null,
        explVisible: Boolean(explBox && window.getComputedStyle(explBox).display !== 'none'),
        hasOfficialKeyPill: Boolean(officialKeyPill)
      };
    })()`);
    console.log('   QOTD Post-Submission State:', qotdSubmitted);
    assert.strictEqual(qotdSubmitted.hasFeedback, true, 'Feedback banner shown');
    assert.strictEqual(qotdSubmitted.explVisible, true, 'Scientific rationale displayed');
    assert.strictEqual(qotdSubmitted.hasOfficialKeyPill, true, 'Official key highlighted');

    const qotdShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-v2-exam-prep-qotd-submitted.png'), Buffer.from(qotdShot.data, 'base64'));
    console.log('📸 Captured: live-v2-exam-prep-qotd-submitted.png');

    // 3. Test Full-Screen Syllabus Viewer
    console.log('👉 Testing Full-Screen Syllabus Viewer on Live Production...');
    await cdp.eval(`(() => {
      const btn = document.getElementById('heroViewSyllabusBtn');
      if (btn) btn.click();
    })()`);
    await sleep(1500);

    const syllabusState = await cdp.eval(`(() => {
      const overlay = document.getElementById('syllabusModalOverlay');
      const card = document.querySelector('.syllabus-modal-card');
      const iframe = document.querySelector('.syllabus-pdf-viewer');
      const activeTab = document.querySelector('.syllabus-tab-pill.active');
      const closeBtn = document.getElementById('btnCloseSyllabusModal');
      const rect = card ? card.getBoundingClientRect() : null;
      return {
        isOpen: Boolean(overlay),
        cardWidth: rect ? rect.width : 0,
        cardHeight: rect ? rect.height : 0,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        activeTabLabel: activeTab ? activeTab.textContent.trim() : null,
        iframeSrc: iframe ? iframe.src : null,
        hasCloseBtn: Boolean(closeBtn)
      };
    })()`);
    console.log('   Syllabus Full-Screen State:', syllabusState);
    assert.strictEqual(syllabusState.isOpen, true, 'Syllabus modal open');
    assert.strictEqual(syllabusState.cardWidth, syllabusState.viewportWidth, 'Card uses 100vw full width');
    assert.strictEqual(syllabusState.cardHeight, syllabusState.viewportHeight, 'Card uses 100vh full height');
    assert.ok(syllabusState.iframeSrc.includes('gate-xl-official-syllabus.pdf'), 'Loads official organizing institute PDF');

    const syllabusShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-v2-exam-prep-fullscreen-syllabus.png'), Buffer.from(syllabusShot.data, 'base64'));
    console.log('📸 Captured: live-v2-exam-prep-fullscreen-syllabus.png');

    // Close Syllabus Viewer using Escape key
    console.log('👉 Closing Syllabus Viewer via Escape key...');
    await cdp.eval(`window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))`);
    await sleep(800);

    const syllabusClosed = await cdp.eval(`Boolean(document.getElementById('syllabusModalOverlay'))`);
    assert.strictEqual(syllabusClosed, false, 'Syllabus closed by Escape key');

    // 4. Test GATE Practice Arena & Scientific Calculator
    console.log('👉 Launching GATE XL Practice Arena & Testing Calculator...');
    await cdp.eval(`(() => {
      const gaBtn = document.querySelector('.btn-gate-direct-practice[data-gate-code="GA"]');
      if (gaBtn) gaBtn.click();
    })()`);
    await sleep(2500);

    const arenaState = await cdp.eval(`(() => {
      const arena = document.querySelector('.arena-wrapper');
      const calcBtn = document.getElementById('btnToggleCalculator');
      return {
        arenaVisible: Boolean(arena && window.getComputedStyle(arena).display !== 'none'),
        hasCalcBtn: Boolean(calcBtn)
      };
    })()`);
    console.log('   Arena State:', arenaState);
    assert.strictEqual(arenaState.arenaVisible, true, 'Arena is open');
    assert.strictEqual(arenaState.hasCalcBtn, true, 'Calculator button is present in GATE XL');

    // Open Scientific Calculator
    await cdp.eval(`(() => {
      const calcBtn = document.getElementById('btnToggleCalculator');
      if (calcBtn) calcBtn.click();
    })()`);
    await sleep(800);

    const calcState = await cdp.eval(`(() => {
      const modal = document.getElementById('examPrepScientificCalculator');
      const card = document.getElementById('calcCardMain');
      const title = card ? card.querySelector('.calc-title').textContent.trim() : null;
      const display = card ? card.querySelector('#calcMainDisplay').textContent.trim() : null;
      return {
        isOpen: Boolean(modal && window.getComputedStyle(modal).display !== 'none'),
        title,
        display
      };
    })()`);
    console.log('   Calculator Modal State:', calcState);
    assert.strictEqual(calcState.isOpen, true, 'Calculator modal is open');
    assert.ok(calcState.title.includes('BioBuddy Practice Calculator'), 'Properly labeled');

    // Test calculation on keypad: 2 5 + 1 5 =
    await cdp.eval(`(() => {
      const key2 = document.querySelector('.calc-key[data-num="2"]');
      const key5 = document.querySelector('.calc-key[data-num="5"]');
      const keyPlus = document.querySelector('.calc-key[data-action="op-add"]');
      const key1 = document.querySelector('.calc-key[data-num="1"]');
      const keyEval = document.querySelector('.calc-key[data-action="evaluate"]');
      if (key2) key2.click();
      if (key5) key5.click();
      if (keyPlus) keyPlus.click();
      if (key1) key1.click();
      if (key5) key5.click();
      if (keyEval) keyEval.click();
    })()`);
    await sleep(500);

    const calcValue = await cdp.eval(`document.getElementById('calcMainDisplay').textContent.trim()`);
    console.log('   Calculator Display Value:', calcValue);
    assert.strictEqual(calcValue, '40', 'Evaluates 25 + 15 = 40');

    const calcShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-v2-exam-prep-arena-calculator.png'), Buffer.from(calcShot.data, 'base64'));
    console.log('📸 Captured: live-v2-exam-prep-arena-calculator.png');

    // Close calculator and submit test
    await cdp.eval(`(() => {
      const closeBtn = document.getElementById('calcCloseBtn');
      if (closeBtn) closeBtn.click();
    })()`);
    await sleep(500);

    await cdp.eval(`(() => {
      const submitBtn = document.getElementById('btnSubmitTestModal');
      if (submitBtn) submitBtn.click();
    })()`);
    await sleep(800);
    await cdp.eval(`(() => {
      const confirmBtn = document.getElementById('btnConfirmSubmit');
      if (confirmBtn) confirmBtn.click();
    })()`);
    await sleep(2500);

    // Return to dashboard
    await cdp.eval(`(() => {
      const backBtn = document.getElementById('btnResultsBackDashboard');
      if (backBtn) backBtn.click();
    })()`);
    await sleep(1500);

    // 5. Switch to CSIR NET & Test Unit Practice
    console.log('👉 Switching to CSIR NET and Testing Direct Practice on Live Production...');
    await cdp.eval(`(() => {
      const csirTab = document.getElementById('toggleCsirBtn');
      if (csirTab) csirTab.click();
    })()`);
    await sleep(1500);

    const csirUnitStats = await cdp.eval(`(() => {
      const heroPill = document.querySelector('.chip-verified-count');
      const unit6Btn = document.querySelector('.btn-csir-direct-unit[data-unit-code="Unit 6"]');
      return {
        heroText: heroPill ? heroPill.textContent.trim() : null,
        unit6BtnText: unit6Btn ? unit6Btn.textContent.trim() : null
      };
    })()`);
    console.log('   CSIR Unit Stats:', csirUnitStats);
    assert.ok(csirUnitStats.heroText.includes('84 Unique Questions'), 'Reports 84 unique CSIR questions');

    // Launch Unit 6 Direct Practice
    await cdp.eval(`(() => {
      const unit6Btn = document.querySelector('.btn-csir-direct-unit[data-unit-code="Unit 6"]');
      if (unit6Btn) unit6Btn.click();
    })()`);
    await sleep(2500);

    const csirArena = await cdp.eval(`(() => {
      const arena = document.querySelector('.arena-wrapper');
      const calcBtn = document.getElementById('btnToggleCalculator');
      return {
        arenaVisible: Boolean(arena && window.getComputedStyle(arena).display !== 'none'),
        calcForbidden: !calcBtn
      };
    })()`);
    console.log('   CSIR Unit 6 Arena Launched:', csirArena);
    assert.strictEqual(csirArena.arenaVisible, true, 'CSIR arena is visible');
    assert.strictEqual(csirArena.calcForbidden, true, 'Calculator is properly omitted in CSIR NET arena');

    const csirShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-v2-exam-prep-csir-unit6.png'), Buffer.from(csirShot.data, 'base64'));
    console.log('📸 Captured: live-v2-exam-prep-csir-unit6.png');

    cdp.close();
    browserProc.kill();
    console.log('\n🏆 ALL PRODUCTION LIVE CDP AUDITS PASSED WITH ZERO ERRORS!');
  } catch (err) {
    if (cdp) cdp.close();
    if (browserProc) browserProc.kill();
    console.error('❌ Live production audit failed:', err);
    process.exit(1);
  }
}

runLiveVerification().catch(err => {
  console.error(err);
  process.exit(1);
});
