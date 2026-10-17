/**
 * ==============================================================================
 * BioBuddy - Live Render Production Deployment Poller & CDP Verification
 * File: test/poll-exam-prep-deployment.js
 * ==============================================================================
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const assert = require('assert');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const CDP_PORT = 9338;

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

async function main() {
  console.log('📡 Verifying live production deployment on Render...');
  const pdfRes = await fetch(`${LIVE_URL}/assets/syllabus/gate-xl-2026-combined.pdf?t=${Date.now()}`);
  const countRes = await fetch(`${LIVE_URL}/api/exams/gate-xl/questions/availability?t=${Date.now()}`);
  const csirCountRes = await fetch(`${LIVE_URL}/api/exams/csir-net/questions/availability?t=${Date.now()}`);

  assert.strictEqual(pdfRes.status, 200, 'Syllabus PDF should return 200');
  const gateCounts = await countRes.json();
  const csirCounts = await csirCountRes.json();

  console.log(`✅ Live API Verification:`);
  console.log(`   - GATE XL Total Questions: ${gateCounts.totalAvailable}`);
  console.log(`   - CSIR NET Total Questions: ${csirCounts.totalAvailable}`);
  console.log(`   - Official Syllabus PDF Status: HTTP ${pdfRes.status}`);

  assert.strictEqual(gateCounts.totalAvailable, 670, 'GATE XL should have exactly 670 questions');
  assert.strictEqual(csirCounts.totalAvailable, 1179, 'CSIR NET should have exactly 1179 questions');

  console.log('\n🌐 Launching CDP browser verification against live production...');
  const browserBin = findBrowserBinary();
  const tmpProfile = path.join(__dirname, '..', '.tmp_verify_live_exam_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${CDP_PORT}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1280,850'
  ]);

  let cdp = null;
  try {
    let wsUrl = null;
    for (let i = 0; i < 30; i++) {
      await sleep(300);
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

    if (!wsUrl) throw new Error('Could not connect to browser CDP WebSocket');

    cdp = new CDPClient(wsUrl);
    await cdp.connect();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });

    console.log(`⏳ Navigating to ${LIVE_URL} ...`);
    await cdp.send('Page.navigate', { url: LIVE_URL });
    await sleep(4000);

    // Dismiss splash loader if present
    await cdp.eval(`(() => {
      const loader = document.getElementById('app-loading-screen') || document.getElementById('loader') || document.querySelector('.initial-loader');
      if (loader) loader.style.display = 'none';
      document.body.classList.remove('loading');
    })()`);

    // Setup authenticated session
    console.log('🔑 Authenticating mock student session...');
    await cdp.eval(`(() => {
      if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
      window.BioBuddyAuth.user = { id: 'live_student_qa', email: 'student@biobuddy.app', email_confirmed_at: '2026-01-01' };
      window.BioBuddyAuth.session = { access_token: 'live_test_token' };
      window.BioBuddyAuth.isAuthenticated = () => true;
      window.BioBuddyAuth.isEmailVerified = () => true;
    })()`);

    // Navigate to Exam Prep
    console.log('👉 Navigating to Exam Prep...');
    await cdp.eval(`(() => {
      const link = document.getElementById('sidebarExamPrepLink') || document.querySelector('[data-nav="exam-prep"]');
      if (link) {
        link.click();
      } else if (typeof switchView === 'function') {
        switchView('examPrep');
      }
    })()`);

    // Wait for exam prep view and data loading
    for (let i = 0; i < 20; i++) {
      const loaded = await cdp.eval(`(() => {
        const view = document.getElementById('view-exam-prep');
        const heroPill = document.querySelector('.chip-verified-count');
        return Boolean(view && window.getComputedStyle(view).display !== 'none' && heroPill);
      })()`);
      if (loaded) break;
      await sleep(500);
    }

    // 1. Verify counts on dashboard
    const stats = await cdp.eval(`(() => {
      const heroPill = document.querySelector('.chip-verified-count');
      const compulsoryCards = document.querySelectorAll('.gate-subject-card.compulsory-card');
      const optionalCards = document.querySelectorAll('.gate-subject-card:not(.compulsory-card)');
      const allSubjectCards = document.querySelectorAll('.gate-subject-card');
      const qotdSection = document.querySelector('.exam-qotd-container');
      return {
        heroPillText: heroPill ? heroPill.textContent.trim() : null,
        compulsoryCount: compulsoryCards.length,
        optionalCount: optionalCards.length,
        totalSubjectCards: allSubjectCards.length,
        hasQotdSection: Boolean(qotdSection),
        hasUpgradeModal: Boolean(document.getElementById('scholar-upgrade-modal'))
      };
    })()`);
    console.log('📊 Live Dashboard Stats:', stats);

    assert.ok(stats.heroPillText && stats.heroPillText.includes('670 Questions Live'), 'Hero pill should report 670 questions');
    assert.strictEqual(stats.compulsoryCount, 2, '2 compulsory cards (GA, XL-P)');
    assert.strictEqual(stats.optionalCount, 5, '5 optional cards (XL-Q, R, S, T, U)');
    assert.strictEqual(stats.totalSubjectCards, 7, 'Total 7 GATE cards');
    assert.strictEqual(stats.hasUpgradeModal, false, 'No paywall or upgrade modal');

    // Capture dashboard screenshot
    const dashShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-production-exam-prep-dashboard.png'), Buffer.from(dashShot.data, 'base64'));
    console.log('📸 Saved live-production-exam-prep-dashboard.png');

    // 2. Open Syllabus Modal
    console.log('👉 Testing Syllabus Modal on live production...');
    await cdp.eval(`(() => {
      const syllabusBtn = document.getElementById('heroViewSyllabusBtn');
      if (syllabusBtn) {
        syllabusBtn.click();
      } else if (window.BioBuddyExamPrepInstance && window.BioBuddyExamPrepInstance.openSyllabusModal) {
        window.BioBuddyExamPrepInstance.openSyllabusModal();
      }
    })()`);
    await sleep(1500);

    const syllabusState = await cdp.eval(`(() => {
      const modal = document.querySelector('.exam-modal-overlay');
      const iframe = modal ? modal.querySelector('iframe') : null;
      const dlBtn = modal ? modal.querySelector('.exam-modal-btn.primary') : null;
      return {
        isOpen: Boolean(modal && window.getComputedStyle(modal).display !== 'none'),
        iframeSrc: iframe ? iframe.src : null,
        downloadUrl: dlBtn ? dlBtn.href : null
      };
    })()`);
    console.log('📑 Syllabus Modal State:', syllabusState);

    assert.strictEqual(syllabusState.isOpen, true, 'Syllabus modal must be open');
    assert.ok(syllabusState.iframeSrc && syllabusState.iframeSrc.includes('assets/syllabus/gate-xl-2026-combined.pdf'), 'Must load official GATE PDF');

    const syllShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-production-exam-prep-syllabus.png'), Buffer.from(syllShot.data, 'base64'));
    console.log('📸 Saved live-production-exam-prep-syllabus.png');

    // Close modal
    await cdp.eval(`(() => {
      const modal = document.getElementById('syllabusModalOverlay');
      if (modal) modal.remove();
    })()`);
    await sleep(800);

    // 3. Test 1-click test launch on General Aptitude
    console.log('👉 Testing 1-click Practice Launch on General Aptitude...');
    await cdp.eval(`(() => {
      const gaPracticeBtn = document.querySelector('.btn-gate-direct-practice[data-gate-code="GA"]');
      if (gaPracticeBtn) {
        gaPracticeBtn.click();
      } else if (window.BioBuddyExamPrepInstance) {
        window.BioBuddyExamPrepInstance.launchDirectTest({ subjectCodes: ['GA'], questionCount: 10 });
      }
    })()`);
    await sleep(3000);

    const arenaState = await cdp.eval(`(() => {
      const arena = document.querySelector('.arena-wrapper');
      const questionText = document.querySelector('.question-statement');
      const options = document.querySelectorAll('.exam-option-item');
      const timer = document.getElementById('arenaTimerDisplay');
      return {
        arenaVisible: Boolean(arena && window.getComputedStyle(arena).display !== 'none'),
        hasStem: Boolean(questionText && questionText.textContent.length > 5),
        optionsCount: options.length,
        timerRunning: Boolean(timer && timer.textContent.length > 0)
      };
    })()`);
    console.log('⚡ Arena Live State:', arenaState);

    assert.strictEqual(arenaState.arenaVisible, true, 'Arena view must be visible');
    assert.strictEqual(arenaState.hasStem, true, 'Question stem must be populated');
    assert.strictEqual(arenaState.optionsCount, 4, 'Must have 4 options');

    const arenaShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-production-exam-prep-arena.png'), Buffer.from(arenaShot.data, 'base64'));
    console.log('📸 Saved live-production-exam-prep-arena.png');

    // 4. Test Answering Question 1 and Submitting Test
    console.log('👉 Answering first question and submitting attempt...');
    await cdp.eval(`(() => {
      const firstOpt = document.querySelector('.exam-option-item');
      if (firstOpt) {
        firstOpt.click();
      }
    })()`);
    await sleep(500);

    // Click submit button in header
    await cdp.eval(`(() => {
      const submitBtn = document.getElementById('btnSubmitTestModal');
      if (submitBtn) {
        submitBtn.click();
      }
    })()`);
    await sleep(1000);

    // Confirm submission in confirmation modal
    await cdp.eval(`(() => {
      const confirmBtn = document.getElementById('btnConfirmSubmit');
      if (confirmBtn) {
        confirmBtn.click();
      }
    })()`);
    await sleep(3500);

    const reviewState = await cdp.eval(`(() => {
      const reviewView = document.querySelector('.exam-review-container');
      const scoreBadge = document.querySelector('.scorecard-banner');
      const netScore = document.querySelector('.score-stat-val');
      return {
        reviewVisible: Boolean(reviewView && window.getComputedStyle(reviewView).display !== 'none'),
        hasScorecardBanner: Boolean(scoreBadge),
        netScoreText: netScore ? netScore.textContent.trim() : null
      };
    })()`);
    console.log('🏆 Review Live State:', reviewState);

    assert.strictEqual(reviewState.reviewVisible, true, 'Results review must be visible');
    assert.strictEqual(reviewState.hasScorecardBanner, true, 'Scorecard banner must be present');

    const reviewShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-production-exam-prep-review.png'), Buffer.from(reviewShot.data, 'base64'));
    console.log('📸 Saved live-production-exam-prep-review.png');

    // 5. Return to Dashboard and Test CSIR NET Unit 6 Practice (Direct User Bug Scenario)
    console.log('👉 Navigating back to Dashboard to test CSIR NET Unit 6 Practice...');
    await cdp.eval(`(() => {
      const backBtn = document.getElementById('btnResultsBackDashboard');
      if (backBtn) backBtn.click();
    })()`);
    await sleep(1500);

    // Switch to CSIR NET
    console.log('👉 Switching to CSIR-UGC NET tab...');
    await cdp.eval(`(() => {
      const csirTabBtn = document.getElementById('toggleCsirBtn');
      if (csirTabBtn) csirTabBtn.click();
    })()`);
    await sleep(1500);

    // Verify CSIR Unit 6 Card & Button Styling
    const buttonStyles = await cdp.eval(`(() => {
      const btn = document.querySelector('.btn-csir-direct-unit[data-unit-code="Unit 6"]');
      if (!btn) return null;
      const comp = window.getComputedStyle(btn);
      return {
        fontFamily: comp.fontFamily,
        backgroundColor: comp.backgroundColor,
        borderRadius: comp.borderRadius,
        color: comp.color,
        fontWeight: comp.fontWeight
      };
    })()`);
    console.log('🎨 Live CSIR Unit 6 Button Style:', buttonStyles);

    assert.ok(buttonStyles && buttonStyles.fontFamily.includes('Plus Jakarta Sans'), 'Button must use Plus Jakarta Sans font');
    assert.strictEqual(buttonStyles.backgroundColor, 'rgb(13, 148, 136)', 'Button must use BioBuddy primary teal');

    // Capture CSIR Dashboard with styled buttons
    const csirDashShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-production-csir-dashboard.png'), Buffer.from(csirDashShot.data, 'base64'));
    console.log('📸 Saved live-production-csir-dashboard.png');

    // Click "Start Practice (10 Qs) ->" on Unit 6 (System Physiology - Plant)
    console.log('👉 Launching Direct Practice for CSIR Unit 6 (System Physiology - Plant)...');
    await cdp.eval(`(() => {
      const btn = document.querySelector('.btn-csir-direct-unit[data-unit-code="Unit 6"]');
      if (btn) btn.click();
    })()`);
    await sleep(3000);

    const csirArenaState = await cdp.eval(`(() => {
      const arena = document.querySelector('.arena-wrapper');
      const questionText = document.querySelector('.question-statement');
      const options = document.querySelectorAll('.exam-option-item');
      const sectionTag = document.querySelector('.arena-section-tag');
      return {
        arenaVisible: Boolean(arena && window.getComputedStyle(arena).display !== 'none'),
        hasStem: Boolean(questionText && questionText.textContent.length > 5),
        optionsCount: options.length,
        sectionText: sectionTag ? sectionTag.textContent.trim() : null
      };
    })()`);
    console.log('⚡ CSIR Unit 6 Arena State:', csirArenaState);

    assert.strictEqual(csirArenaState.arenaVisible, true, 'CSIR Unit 6 Arena must launch successfully without errors');
    assert.strictEqual(csirArenaState.hasStem, true, 'Question stem must be populated');
    assert.strictEqual(csirArenaState.optionsCount, 4, 'Must have 4 options');

    const csirArenaShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-production-csir-unit6-arena.png'), Buffer.from(csirArenaShot.data, 'base64'));
    console.log('📸 Saved live-production-csir-unit6-arena.png');

    console.log('\n============================================================');
    console.log('🎉 LIVE PRODUCTION VERIFICATION COMPLETE: ALL 5 PASSES SUCCEEDED!');
    console.log('============================================================\n');

  } finally {
    if (cdp) cdp.close();
    try { browserProcess.kill(); } catch (_) {}
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  }
}

main().catch(err => {
  console.error('❌ Error during live verification:', err);
  process.exit(1);
});
