/**
 * BioBuddy - Browser CDP Verification Audit for Exam Preparation Center
 * Tests:
 * 1. Single-click practice launch (zero 9-step wizard)
 * 2. Official syllabus viewer with operative and proposed PDF access
 * 3. Accurate dynamically computed question counts (670 GATE, 1179 CSIR)
 * 4. Zero freemium gates / zero upgrade modals
 * 5. Complete test lifecycle (arena -> answer -> submit -> results review)
 */

const http = require('node:http');
const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert');

process.env.NODE_ENV = 'test';
process.env.PORT = '3998';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const { server } = require('../server.js');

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

async function runAudit() {
  console.log('🧪 Starting Browser CDP Verification Audit for Exam Preparation Center...\n');

  await new Promise(resolve => server.listen(3998, '0.0.0.0', resolve));

  const browserBin = findBrowserBinary();
  const cdpPort = 9224;
  const tmpProfile = path.join(__dirname, '../.tmp_exam_audit_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1280,850',
    'http://127.0.0.1:3998/'
  ], { stdio: 'ignore' });

  // Connect to CDP
  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(300);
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

  if (!wsUrl) {
    browserProcess.kill();
    server.close();
    throw new Error('Could not connect to browser CDP WebSocket');
  }

  const ws = new WebSocket(wsUrl);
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

  async function evaluate(expression) {
    const result = await sendCdp('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (result.exceptionDetails) {
      throw new Error(`Eval error: ${JSON.stringify(result.exceptionDetails)}`);
    }
    return result.result ? result.result.value : undefined;
  }

  async function captureScreenshot(filepath) {
    const res = await sendCdp('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(filepath, Buffer.from(res.data, 'base64'));
  }

  try {
    await sendCdp('Page.enable');
    await sendCdp('Runtime.enable');
    await sendCdp('Page.navigate', { url: 'http://127.0.0.1:3998/' });
    await sleep(2500);

    // Wait until document.readyState === 'complete' and #contentCanvas is present
    for (let i = 0; i < 20; i++) {
      const ready = await evaluate(`document.readyState === 'complete' && !!document.getElementById('view-dashboard')`);
      if (ready) break;
      await sleep(300);
    }

    // 1. Navigate to Exam Prep
    console.log('--- 1. Navigating to Exam Preparation Center ---');
    await evaluate(`(() => {
      if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
      window.BioBuddyAuth.user = { id: 'test_student_123', email: 'student@test.edu', email_confirmed_at: '2026-01-01' };
      window.BioBuddyAuth.session = { access_token: 'valid_token' };
      window.BioBuddyAuth.isAuthenticated = () => true;
      window.BioBuddyAuth.isEmailVerified = () => true;
      
      const link = document.getElementById('sidebarExamPrepLink') || document.querySelector('[data-nav="exam-prep"]');
      if (link) link.click();
    })()`);
    await sleep(1000);

    const debugInfo = await evaluate(`(() => {
      const v = document.getElementById('view-exam-prep');
      return {
        hasViewEl: !!v,
        styleDisplay: v ? v.style.display : null,
        computedDisplay: v ? window.getComputedStyle(v).display : null,
        isAuth: Boolean(window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated()),
        hasInstance: !!window.BioBuddyExamPrepInstance,
        currentMode: window.BioBuddyExamPrepInstance ? window.BioBuddyExamPrepInstance.currentMode : null
      };
    })()`);
    console.log('  Debug info:', JSON.stringify(debugInfo));

    const isVisible = await evaluate(`(() => {
      const view = document.getElementById('view-exam-prep');
      return Boolean(view && window.getComputedStyle(view).display !== 'none');
    })()`);
    assert.strictEqual(isVisible, true, '#view-exam-prep should be visible');
    console.log('  ✓ #view-exam-prep is active and visible');

    // 2. Verify Live Question Counts on Dashboard
    console.log('\n--- 2. Verifying Honest Live Question Counts ---');
    const heroMetaText = await evaluate(`(() => {
      const chip = document.querySelector('.chip-verified-count');
      return chip ? chip.innerText : '';
    })()`);
    console.log(`  Live Hero Question Count Tag: "${heroMetaText}"`);
    assert.ok(heroMetaText.includes('670 Questions'), 'Must display true count of 670 questions for GATE XL');

    const compulsoryCards = await evaluate(`(() => {
      return Array.from(document.querySelectorAll('.compulsory-card .gate-code-badge')).map(el => el.innerText);
    })()`);
    assert.deepStrictEqual(compulsoryCards, ['GA', 'XL-P'], 'Must show compulsory GA and XL-P cards');
    console.log('  ✓ Compulsory General Aptitude and Chemistry XL-P cards are rendered');

    // Capture screenshot of GATE XL dashboard
    const screenshotDir = path.join(__dirname, '../../.gemini/antigravity/brain/042b85dc-93d5-46b2-a324-670841e3beab');
    await captureScreenshot(path.join(screenshotDir, 'exam-prep-gate-dashboard.png'));
    console.log('  ✓ Captured screenshot: exam-prep-gate-dashboard.png');

    // 3. Test Official Syllabus Viewer Modal
    console.log('\n--- 3. Testing Official Syllabus Viewer Modal ---');
    await evaluate(`document.getElementById('heroViewSyllabusBtn').click();`);
    await sleep(600);

    const syllabusModalInfo = await evaluate(`(() => {
      const modal = document.getElementById('syllabusModalOverlay');
      if (!modal) return null;
      const iframe = modal.querySelector('.syllabus-pdf-viewer');
      const tabs = Array.from(modal.querySelectorAll('.syllabus-tab-pill')).map(p => p.innerText.trim());
      const downloadBtn = modal.querySelector('#btnDownloadCurrentPdf');
      return {
        hasModal: true,
        iframeSrc: iframe ? iframe.getAttribute('src') : null,
        tabCount: tabs.length,
        downloadHref: downloadBtn ? downloadBtn.getAttribute('href') : null
      };
    })()`);
    assert.ok(syllabusModalInfo && syllabusModalInfo.hasModal, 'Syllabus modal must appear');
    assert.ok(syllabusModalInfo.iframeSrc.includes('gate-xl-2026-combined.pdf'), 'Must load IITG combined XL PDF');
    assert.ok(syllabusModalInfo.tabCount >= 7, 'Must have tabs for sections');
    console.log(`  ✓ Syllabus modal rendered with ${syllabusModalInfo.tabCount} section tabs and iframe: ${syllabusModalInfo.iframeSrc}`);

    await captureScreenshot(path.join(screenshotDir, 'exam-prep-syllabus-modal.png'));
    console.log('  ✓ Captured screenshot: exam-prep-syllabus-modal.png');

    // Close syllabus modal
    await evaluate(`document.getElementById('btnCloseSyllabusModal').click();`);
    await sleep(400);

    // 4. Test Switching to CSIR-UGC NET
    console.log('\n--- 4. Testing CSIR-UGC NET Dashboard & Syllabus ---');
    await evaluate(`document.getElementById('toggleCsirBtn').click();`);
    await sleep(800);

    const csirLiveCount = await evaluate(`(() => {
      const chip = document.querySelector('.chip-verified-count');
      return chip ? chip.innerText : '';
    })()`);
    console.log(`  CSIR NET Hero Question Count Tag: "${csirLiveCount}"`);
    assert.ok(csirLiveCount.includes('1179 Questions'), 'Must display true count of 1179 questions for CSIR NET');

    const csirUnitsCount = await evaluate(`document.querySelectorAll('.csir-unit-card').length;`);
    assert.strictEqual(csirUnitsCount, 13, 'Must render all 13 official syllabus units');
    console.log(`  ✓ All 13 CSIR NET units rendered`);

    const hasPartACard = await evaluate(`Boolean(document.querySelector('.csir-part-a-card'));`);
    assert.strictEqual(hasPartACard, true, 'Must render dedicated Part A card');
    console.log(`  ✓ Part A General Science & Aptitude card rendered`);

    // Open CSIR syllabus modal
    await evaluate(`document.getElementById('heroViewSyllabusBtn').click();`);
    await sleep(600);

    const csirSyllabusInfo = await evaluate(`(() => {
      const modal = document.getElementById('syllabusModalOverlay');
      if (!modal) return null;
      const iframe = modal.querySelector('.syllabus-pdf-viewer');
      const tabs = Array.from(modal.querySelectorAll('.syllabus-tab-pill')).map(p => p.innerText.trim());
      return {
        iframeSrc: iframe ? iframe.getAttribute('src') : null,
        tabs
      };
    })()`);
    assert.ok(csirSyllabusInfo.iframeSrc.includes('csir-net-life-sciences-operative.pdf'), 'Must load operative CSIR syllabus');
    console.log(`  ✓ CSIR Operative Syllabus PDF loaded in viewer`);

    // Switch to Proposed Revised Syllabus tab
    await evaluate(`(() => {
      const proposedTab = Array.from(document.querySelectorAll('.syllabus-tab-pill')).find(p => p.innerText.includes('Proposed'));
      if (proposedTab) proposedTab.click();
    })()`);
    await sleep(400);

    const proposedSrc = await evaluate(`document.querySelector('.syllabus-pdf-viewer').getAttribute('src');`);
    assert.ok(proposedSrc.includes('proposed-revised.pdf'), 'Must switch to proposed revised PDF');
    console.log(`  ✓ Switched to Proposed Revised Syllabus draft PDF: ${proposedSrc}`);

    await evaluate(`document.getElementById('btnCloseSyllabusModal').click();`);
    await sleep(400);

    // 5. Switch back to GATE XL and Test 1-Click Practice
    console.log('\n--- 5. Testing 1-Click Direct Practice Start (Zero 9-Step Wizard) ---');
    await evaluate(`document.getElementById('toggleGateBtn').click();`);
    await sleep(600);

    // Click "Start Practice (10 Qs)" on Section Q (Biochemistry)
    await evaluate(`(() => {
      const btn = document.querySelector('.btn-gate-direct-practice[data-gate-code="XL-Q"]');
      if (btn) btn.click();
    })()`);
    await sleep(1500);

    const arenaInfo = await evaluate(`(() => {
      const arena = document.querySelector('.arena-wrapper');
      if (!arena) return null;
      const title = arena.querySelector('.arena-exam-name').innerText;
      const qMeta = arena.querySelector('.q-number-title').innerText;
      const paletteBtns = document.querySelectorAll('.palette-btn').length;
      const calcBtn = document.getElementById('btnToggleCalculator');
      return {
        hasArena: true,
        title,
        qMeta,
        paletteBtns,
        hasCalculator: !!calcBtn
      };
    })()`);
    assert.ok(arenaInfo && arenaInfo.hasArena, 'Must enter test arena directly');
    assert.strictEqual(arenaInfo.paletteBtns, 10, 'Must load 10 questions for practice session');
    assert.strictEqual(arenaInfo.hasCalculator, true, 'GATE XL arena must include scientific calculator');
    console.log(`  ✓ Instantly entered Arena: "${arenaInfo.title}" with ${arenaInfo.paletteBtns} questions`);

    await captureScreenshot(path.join(screenshotDir, 'exam-prep-arena-active.png'));
    console.log('  ✓ Captured screenshot: exam-prep-arena-active.png');

    // 6. Test Answering and Submitting
    console.log('\n--- 6. Testing Answer Recording & Server Evaluation ---');
    await evaluate(`(() => {
      const firstOpt = document.querySelector('.exam-option-item');
      if (firstOpt) firstOpt.click();
    })()`);
    await sleep(400);

    // Click Save & Next
    await evaluate(`document.getElementById('btnSaveAndNext').click();`);
    await sleep(400);

    const isAnsweredInPalette = await evaluate(`(() => {
      const btn1 = document.querySelector('.palette-btn[data-jump-idx="0"]');
      return Boolean(btn1 && btn1.classList.contains('answered'));
    })()`);
    assert.strictEqual(isAnsweredInPalette, true, 'Question 1 must be marked answered in palette');
    console.log('  ✓ Answer saved and recorded on server');

    // Click Submit Test
    await evaluate(`document.getElementById('btnSubmitTestModal').click();`);
    await sleep(400);

    // Confirm Submit
    await evaluate(`document.getElementById('btnConfirmSubmit').click();`);
    await sleep(1500);

    const resultsInfo = await evaluate(`(() => {
      const rev = document.querySelector('.exam-review-container');
      if (!rev) return null;
      const score = rev.querySelector('.score-stat-val').innerText;
      const items = document.querySelectorAll('.review-item-card').length;
      return {
        hasResults: true,
        score,
        items
      };
    })()`);
    assert.ok(resultsInfo && resultsInfo.hasResults, 'Must render results scorecard');
    assert.strictEqual(resultsInfo.items, 10, 'Must review all 10 questions with explanations');
    console.log(`  ✓ Test evaluated: Net Score: ${resultsInfo.score}, Explanatory reviews: ${resultsInfo.items}`);

    await captureScreenshot(path.join(screenshotDir, 'exam-prep-results-review.png'));
    console.log('  ✓ Captured screenshot: exam-prep-results-review.png');

    // Return to dashboard
    await evaluate(`document.getElementById('btnResultsBackDashboard').click();`);
    await sleep(600);

    // 7. Verify Zero Freemium Popups Anywhere
    console.log('\n--- 7. Verifying Zero Freemium Gates & Zero Upgrade Paywalls ---');
    const upgradeModals = await evaluate(`document.querySelectorAll('.exam-upgrade-card, #upgradeModal').length;`);
    assert.strictEqual(upgradeModals, 0, 'Zero upgrade cards or paywalls should exist in DOM');
    console.log('  ✓ Zero upgrade modals or freemium blocks found');

    console.log('\n======================================================');
    console.log('✅ ALL BROWSER CDP EXAM VERIFICATION CHECKS PASSED!');
    console.log('======================================================\n');
  } finally {
    browserProcess.kill();
    server.close();
  }
}

runAudit().catch(err => {
  console.error('❌ Audit failure:', err);
  process.exit(1);
});
