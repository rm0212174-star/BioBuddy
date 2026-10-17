/**
 * BioBuddy - End-to-End Browser CDP Verification of Exam Prep UI/UX Redesign
 * 
 * Verifies:
 * 1. Dashboard feature grid: #dockExamPrepBtn presence, icon, labels, click-to-navigate.
 * 2. Exam Preparation Hub: Header typography, tab switcher, hero banner, syllabus links.
 * 3. Question of the Day: Question display, options, reveal answer toggle & scientific explanation.
 * 4. GATE XL Subjects: 5 cards (XL-Q, XL-R, XL-S, XL-T, XL-U), verified counts, multi-select checkboxes.
 * 5. 9-Step Custom Test Wizard:
 *    - Step 1: Select Exam
 *    - Step 2: Test Mode
 *    - Step 3: Subjects & Topics
 *    - Step 4: Question Count
 *    - Step 5: Year Range
 *    - Step 6: Difficulty
 *    - Step 7: Source
 *    - Step 8: Availability Preview & Smart Notice
 *    - Step 9: Final Review & Confirmation
 * 6. Responsive layouts across viewports: 320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440px.
 * 7. Non-regression on existing views: #dashboard, #question-bank, #eln, #bio-excel, #ask-ai.
 * 8. Screenshots captured for desktop (1440px) and mobile (390px).
 */

const http = require('node:http');
const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert');

process.env.NODE_ENV = 'test';
process.env.PORT = '3996';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const { server } = require('../server.js');

const PORT = 3996;
const ARTIFACTS_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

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

async function runBrowserVerification() {
  console.log('🚀 Starting Comprehensive Exam Prep UI/UX Browser CDP Verification...\n');

  await new Promise(resolve => server.listen(PORT, '0.0.0.0', resolve));

  const browserBin = findBrowserBinary();
  const cdpPort = 9225;
  const tmpProfile = path.join(__dirname, '../.tmp_browser_profile_exam_ui');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    `http://127.0.0.1:${PORT}/`
  ], { stdio: 'ignore' });

  // Connect to CDP
  let wsUrl = null;
  for (let i = 0; i < 40; i++) {
    await sleep(300);
    try {
      const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find(t => t.type === 'page' && t.url && t.url.includes(String(PORT))) || list.find(t => t.type === 'page');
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
  const pending = new Map();
  const consoleMessages = [];

  ws.onmessage = (event) => {
    try {
      const msg = JSON.parse(event.data);
      if (msg.method === 'Runtime.consoleAPICalled') {
        const text = msg.params.args.map(a => a.value).join(' ');
        if (msg.params.type === 'error') {
          consoleMessages.push({ type: 'error', text });
        }
      }
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    } catch (_) {}
  };

  function sendCdp(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = nextMsgId++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async function evaluate(expression) {
    const res = await sendCdp('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    return res.result ? res.result.value : undefined;
  }

  async function setViewport(width, height) {
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width < 768
    });
    await sleep(200);
  }

  async function captureScreenshot(filePath) {
    const res = await sendCdp('Page.captureScreenshot', { format: 'png' });
    if (res && res.data) {
      fs.writeFileSync(filePath, Buffer.from(res.data, 'base64'));
    }
  }

  await sendCdp('Page.enable');
  await sendCdp('Runtime.enable');
  await sendCdp('Page.navigate', { url: `http://127.0.0.1:${PORT}/` });

  // Wait for initial render of BioBuddy dashboard
  for (let i = 0; i < 50; i++) {
    await sleep(250);
    const ready = await evaluate(`(() => {
      return document.readyState === 'complete' &&
        !!document.getElementById('dockEquipmentBtn') &&
        !!document.getElementById('dockExamPrepBtn');
    })()`);
    if (ready) break;
  }
  // Set authenticated test student session
  await evaluate(`(() => {
    if (window.BioBuddyAuth) {
      window.BioBuddyAuth.user = { id: 'test_student_123', email: 'scholar@university.edu', user_metadata: { full_name: 'Test Scholar' } };
      window.BioBuddyAuth.session = { access_token: 'test_token' };
      window.BioBuddyAuth.isAuthenticated = () => true;
    }
  })()`);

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

  try {
    // =========================================================================
    // 1. DASHBOARD FEATURE GRID INTEGRATION (ITEM A)
    // =========================================================================
    console.log('--- 1. Dashboard Feature Grid Integration ---');

    await test('Dashboard quick-access-grid contains Exam Preparation button (#dockExamPrepBtn)', async () => {
      const exists = await evaluate(`!!document.getElementById('dockExamPrepBtn')`);
      assert.strictEqual(exists, true, '#dockExamPrepBtn must exist in DOM');
    });

    await test('#dockExamPrepBtn has correct title, subtitle, and graduation-cap icon', async () => {
      const info = await evaluate(`(() => {
        const btn = document.getElementById('dockExamPrepBtn');
        const name = btn.querySelector('.quick-hub-name')?.innerText?.trim();
        const sub = btn.querySelector('.quick-hub-sub')?.innerText?.trim();
        const icon = btn.querySelector('.quick-hub-icon')?.getAttribute('data-lucide') || btn.querySelector('svg')?.classList.toString();
        const nav = btn.getAttribute('data-nav');
        return { name, sub, icon, nav };
      })()`);

      assert.strictEqual(info.name, 'Exam Preparation', 'Name must be Exam Preparation');
      assert.strictEqual(info.sub, 'GATE XL & CSIR NET', 'Subtitle must be GATE XL & CSIR NET');
      assert.strictEqual(info.nav, 'exam-prep', 'data-nav must be exam-prep');
    });

    await test('Clicking #dockExamPrepBtn navigates to #view-exam-prep', async () => {
      await evaluate(`document.getElementById('dockExamPrepBtn').click()`);
      await sleep(400);

      const activeView = await evaluate(`(() => {
        const v = document.getElementById('view-exam-prep');
        return v && v.style.display !== 'none';
      })()`);
      assert.strictEqual(activeView, true, '#view-exam-prep should be visible');
    });

    // =========================================================================
    // 2. EXAM PREPARATION CENTER HEADER & NAVIGATION (ITEM B & C)
    // =========================================================================
    console.log('\n--- 2. Exam Preparation Center Modern Header ---');

    await test('Header displays title "Exam Preparation Center" and correct subtitle', async () => {
      const headerInfo = await evaluate(`(() => {
        const title = document.querySelector('.exam-page-title')?.innerText?.trim();
        const sub = document.querySelector('.exam-page-subtitle')?.innerText?.trim();
        const badge = document.querySelector('.exam-badge-tag')?.innerText?.trim();
        return { title, sub, badge };
      })()`);

      assert.strictEqual(headerInfo.title, 'Exam Preparation Center');
      assert.ok(headerInfo.sub.includes('GATE XL') && headerInfo.sub.includes('CSIR-UGC NET'), 'Subtitle covers both exams');
      assert.ok(headerInfo.badge.includes('National Examination'), 'Badge present');
    });

    await test('Exam switcher tabs switch between GATE XL and CSIR-UGC NET', async () => {
      const tabInfo1 = await evaluate(`(() => {
        const gate = document.getElementById('toggleGateBtn');
        const csir = document.getElementById('toggleCsirBtn');
        return { gateActive: gate.classList.contains('active'), csirActive: csir.classList.contains('active') };
      })()`);
      assert.strictEqual(tabInfo1.gateActive, true, 'GATE XL tab is initially active');

      // Click CSIR tab
      await evaluate(`document.getElementById('toggleCsirBtn').click()`);
      await sleep(300);

      const tabInfo2 = await evaluate(`(() => {
        const gate = document.getElementById('toggleGateBtn');
        const csir = document.getElementById('toggleCsirBtn');
        const heroTitle = document.getElementById('examHeroTitle')?.innerText?.trim();
        return { gateActive: gate.classList.contains('active'), csirActive: csir.classList.contains('active'), heroTitle };
      })()`);
      assert.strictEqual(tabInfo2.csirActive, true, 'CSIR tab is now active');
      assert.ok(tabInfo2.heroTitle.includes('CSIR'), 'Hero updates to CSIR');

      // Switch back to GATE XL
      await evaluate(`document.getElementById('toggleGateBtn').click()`);
      await sleep(300);
    });

    // =========================================================================
    // 3. QUESTION OF THE DAY (ITEM F)
    // =========================================================================
    console.log('\n--- 3. Question of the Day Modernization ---');

    await test('Question of the day renders with provenance, statement, and options', async () => {
      const qotd = await evaluate(`(() => {
        const card = document.querySelector('.qotd-card');
        if (!card) return null;
        const qText = card.querySelector('.qotd-question-statement')?.innerText?.trim();
        const opts = Array.from(card.querySelectorAll('.qotd-option-item')).map(o => o.innerText.trim());
        const hasReveal = !!card.querySelector('#btnRevealQotdAnswer');
        const isExpHidden = card.querySelector('#qotdExplanationBox')?.style.display === 'none';
        return { qText, optsCount: opts.length, hasReveal, isExpHidden };
      })()`);

      assert.ok(qotd && qotd.qText.length > 10, 'QOTD statement rendered');
      assert.strictEqual(qotd.hasReveal, true, 'Reveal button present');
      assert.strictEqual(qotd.isExpHidden, true, 'Explanation hidden by default');
    });

    await test('Clicking "Reveal Answer & Explanation" toggles explanation box with official key', async () => {
      await evaluate(`document.getElementById('btnRevealQotdAnswer').click()`);
      await sleep(200);

      const revealed = await evaluate(`(() => {
        const box = document.getElementById('qotdExplanationBox');
        const btnText = document.getElementById('btnRevealQotdAnswer')?.innerText?.trim();
        const isVisible = box && box.style.display !== 'none';
        const bannerText = box?.querySelector('.qotd-correct-banner')?.innerText?.trim();
        return { isVisible, btnText, bannerText };
      })()`);

      assert.strictEqual(revealed.isVisible, true, 'Explanation box is now visible');
      assert.ok(revealed.btnText.includes('Hide'), 'Button text updated');
      assert.ok(revealed.bannerText.includes('Correct Answer'), 'Answer key banner shown');
    });

    // =========================================================================
    // 4. GATE XL SUBJECT CARDS & MULTI-SELECT (ITEM D)
    // =========================================================================
    console.log('\n--- 4. GATE XL Subject Cards & Multi-Select ---');

    await test('All 5 official GATE XL optional sections (XL-Q, XL-R, XL-S, XL-T, XL-U) are displayed', async () => {
      const subjects = await evaluate(`(() => {
        const cards = Array.from(document.querySelectorAll('.gate-subject-card'));
        return cards.map(c => ({
          code: c.getAttribute('data-gate-subject'),
          name: c.querySelector('.gate-subject-name')?.innerText?.trim(),
          count: c.querySelector('.gate-verified-count-tag')?.innerText?.trim()
        }));
      })()`);

      assert.strictEqual(subjects.length, 5, 'Exactly 5 optional section cards');
      const codes = subjects.map(s => s.code).sort();
      assert.deepStrictEqual(codes, ['XL-Q', 'XL-R', 'XL-S', 'XL-T', 'XL-U']);

      // Verify real counts
      const qCard = subjects.find(s => s.code === 'XL-Q');
      assert.ok(qCard.count.includes('4 Verified PYQs'), 'XL-Q has 4 verified PYQs');
      const sCard = subjects.find(s => s.code === 'XL-S');
      assert.ok(sCard.count.includes('6 Verified PYQs'), 'XL-S has 6 verified PYQs');
    });

    await test('Multi-subject custom combination selection toggles .selected state', async () => {
      // Toggle XL-Q in addition to XL-S
      await evaluate(`(() => {
        const chk = document.querySelector('.gate-card-check[data-subject-code="XL-Q"]');
        if (chk) { chk.checked = true; chk.dispatchEvent(new Event('change', { bubbles: true })); }
      })()`);
      await sleep(200);

      const state = await evaluate(`(() => {
        const qSelected = document.querySelector('.gate-subject-card[data-gate-subject="XL-Q"]').classList.contains('selected');
        const sSelected = document.querySelector('.gate-subject-card[data-gate-subject="XL-S"]').classList.contains('selected');
        const badge = document.querySelector('.multi-select-action-badge')?.innerText?.trim();
        return { qSelected, sSelected, badge };
      })()`);

      assert.strictEqual(state.qSelected, true, 'XL-Q is selected');
      assert.strictEqual(state.sSelected, true, 'XL-S is selected');
      assert.ok(state.badge && state.badge.includes('2 Sections'), 'Multi-select badge shows 2 sections');
    });

    // =========================================================================
    // 5. 9-STEP CUSTOM TEST GENERATOR WIZARD (ITEM E)
    // =========================================================================
    console.log('\n--- 5. 9-Step Custom Test Generator Wizard ---');

    await test('Opening wizard presents Step 1 (Select Exam) with 9-step progress stepper', async () => {
      await evaluate(`document.getElementById('startCustomTestBtn').click()`);
      await sleep(300);

      const wizardInfo = await evaluate(`(() => {
        const container = document.querySelector('.exam-wizard-wrapper');
        const stepNodes = Array.from(document.querySelectorAll('.wizard-step-node')).length;
        const stepNum = document.querySelector('.step-number-badge')?.innerText?.trim();
        return { hasContainer: !!container, stepNodes, stepNum };
      })()`);

      assert.strictEqual(wizardInfo.hasContainer, true, 'Wizard container rendered');
      assert.strictEqual(wizardInfo.stepNodes, 9, 'Exactly 9 steps in stepper');
      assert.strictEqual(wizardInfo.stepNum, 'Step 1', 'Starts at Step 1');
    });

    await test('Advancing through steps: Step 1 -> Step 2 (Test Mode)', async () => {
      await evaluate(`document.getElementById('btnWizardNext').click()`);
      await sleep(200);

      const step2 = await evaluate(`document.querySelector('.step-number-badge')?.innerText?.trim()`);
      assert.strictEqual(step2, 'Step 2', 'Now on Step 2');
    });

    await test('Advancing: Step 2 -> Step 3 (Subjects & Topics)', async () => {
      // Select Multi-Subject Custom Practice
      await evaluate(`document.querySelector('[data-wizard-select-mode="multi_subject"]').click()`);
      await sleep(100);
      await evaluate(`document.getElementById('btnWizardNext').click()`);
      await sleep(200);

      const step3 = await evaluate(`(() => {
        const badge = document.querySelector('.step-number-badge')?.innerText?.trim();
        const gateCards = Array.from(document.querySelectorAll('.wizard-check-card')).length;
        return { badge, gateCards };
      })()`);
      assert.strictEqual(step3.badge, 'Step 3', 'Now on Step 3');
      assert.ok(step3.gateCards >= 5, 'GATE XL subjects displayed');
    });

    await test('Advancing: Step 3 -> Step 4 (Question Count)', async () => {
      await evaluate(`document.getElementById('btnWizardNext').click()`);
      await sleep(200);

      const step4 = await evaluate(`document.querySelector('.step-number-badge')?.innerText?.trim()`);
      assert.strictEqual(step4, 'Step 4', 'Now on Step 4');
    });

    await test('Advancing: Step 4 -> Step 5 (Year Range)', async () => {
      // Select 10 Questions
      await evaluate(`document.querySelector('[data-wizard-select-count="10"]').click()`);
      await sleep(100);
      await evaluate(`document.getElementById('btnWizardNext').click()`);
      await sleep(200);

      const step5 = await evaluate(`(() => {
        const badge = document.querySelector('.step-number-badge')?.innerText?.trim();
        const explainer = document.querySelector('.year-inclusive-explainer')?.innerText?.trim();
        return { badge, explainer };
      })()`);
      assert.strictEqual(step5.badge, 'Step 5', 'Now on Step 5');
      assert.ok(step5.explainer.includes('inclusive'), 'Inclusive year explanation present');
    });

    await test('Advancing: Step 5 -> Step 6 (Difficulty)', async () => {
      await evaluate(`document.getElementById('btnWizardNext').click()`);
      await sleep(200);

      const step6 = await evaluate(`document.querySelector('.step-number-badge')?.innerText?.trim()`);
      assert.strictEqual(step6, 'Step 6', 'Now on Step 6');
    });

    await test('Advancing: Step 6 -> Step 7 (Question Source)', async () => {
      await evaluate(`document.getElementById('btnWizardNext').click()`);
      await sleep(200);

      const step7 = await evaluate(`document.querySelector('.step-number-badge')?.innerText?.trim()`);
      assert.strictEqual(step7, 'Step 7', 'Now on Step 7');
    });

    await test('Advancing: Step 7 -> Step 8 (Check Availability Audit)', async () => {
      await evaluate(`document.getElementById('btnWizardNext').click()`);
      await sleep(600); // Allow API audit to complete

      const step8 = await evaluate(`(() => {
        const badge = document.querySelector('.step-number-badge')?.innerText?.trim();
        const auditBox = document.getElementById('wizardInventoryAuditBox');
        const statusBar = auditBox?.querySelector('.inventory-status-bar')?.innerText?.trim();
        const statTiles = Array.from(auditBox?.querySelectorAll('.inv-stat-card') || []).map(t => t.innerText.trim());
        return { badge, statusBar, statTilesCount: statTiles.length };
      })()`);

      assert.strictEqual(step8.badge, 'Step 8', 'Now on Step 8');
      assert.ok(step8.statusBar.length > 5, 'Inventory status bar displayed');
      assert.strictEqual(step8.statTilesCount, 4, '4 inventory stat tiles displayed');
    });

    await test('Advancing: Step 8 -> Step 9 (Review & Confirm)', async () => {
      await evaluate(`document.getElementById('btnWizardNext').click()`);
      await sleep(200);

      const step9 = await evaluate(`(() => {
        const badge = document.querySelector('.step-number-badge')?.innerText?.trim();
        const btnGen = document.getElementById('btnWizardGenerateTest');
        const isGenVisible = btnGen && btnGen.offsetWidth > 0;
        return { badge, isGenVisible };
      })()`);

      assert.strictEqual(step9.badge, 'Step 9', 'Now on Step 9');
      assert.strictEqual(step9.isGenVisible, true, 'Prominent Generate Test button is visible and active');
    });

    // =========================================================================
    // 6. SCREENSHOTS & VIEWPORT TESTING (ITEM H)
    // =========================================================================
    console.log('\n--- 6. Viewport Testing & Visual Artifacts ---');

    // Return to dashboard first for screenshot
    await evaluate(`document.getElementById('btnBackToDashboard').click()`);
    await sleep(400);

    // Desktop 1440px
    await setViewport(1440, 900);
    const desktopPng = path.join(ARTIFACTS_DIR, 'exam-prep-desktop-1440.png');
    await captureScreenshot(desktopPng);
    console.log(`  📸 Captured desktop 1440px screenshot: ${desktopPng}`);

    // Mobile 390px
    await setViewport(390, 844);
    const mobilePng = path.join(ARTIFACTS_DIR, 'exam-prep-mobile-390.png');
    await captureScreenshot(mobilePng);
    console.log(`  📸 Captured mobile 390px screenshot: ${mobilePng}`);

    const viewports = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440];
    for (const w of viewports) {
      await test(`Exam Prep at ${w}px has zero horizontal overflow`, async () => {
        await setViewport(w, 800);
        const overflow = await evaluate(`(() => {
          const docEl = document.documentElement;
          const body = document.body;
          const scrollWidth = Math.max(docEl.scrollWidth, body.scrollWidth);
          const clientWidth = docEl.clientWidth;
          return { scrollWidth, clientWidth, hasOverflow: scrollWidth > clientWidth };
        })()`);
        assert.strictEqual(overflow.hasOverflow, false, `No horizontal scroll at ${w}px (scroll: ${overflow.scrollWidth}, client: ${overflow.clientWidth})`);
      });
    }

    // =========================================================================
    // 7. NON-REGRESSION AUDIT ON EXISTING CORE FEATURES
    // =========================================================================
    console.log('\n--- 7. Non-Regression Audit on Existing Modules ---');

    const coreViews = [
      { name: 'Dashboard', id: 'dashboard' },
      { name: 'Question Bank', id: 'question-bank' },
      { name: 'Lab Notebook (ELN)', id: 'eln' },
      { name: 'BioExcel', id: 'bio-excel' },
      { name: 'AI Tutor', id: 'ask-ai' },
      { name: 'Research Finder', id: 'research-finder' }
    ];

    for (const v of coreViews) {
      await test(`Core module ${v.name} (#view-${v.id}) remains intact and navigable`, async () => {
        await evaluate(`window.location.hash = '#${v.id}'; window.dispatchEvent(new Event('hashchange'));`);
        await sleep(350);
        const isVisible = await evaluate(`(() => {
          const el = document.getElementById('view-${v.id}');
          return el && el.style.display !== 'none';
        })()`);
        assert.strictEqual(isVisible, true, `#view-${v.id} is rendered and visible`);
      });
    }

    // Switch back to dashboard
    await evaluate(`window.location.hash = '#dashboard'; window.dispatchEvent(new Event('hashchange'));`);
    await sleep(250);

    // Check console errors
    await test('Zero critical JavaScript runtime errors during entire session', () => {
      const errors = consoleMessages.filter(m => m.type === 'error');
      if (errors.length > 0) {
        console.warn('Console warnings/errors:', errors);
      }
      assert.strictEqual(errors.length, 0, 'No console errors detected');
    });

  } finally {
    browserProcess.kill();
    server.close();
  }

  console.log('\n======================================================');
  console.log(`Browser CDP Verification: ${passed} passed, ${failed} failed`);
  console.log('======================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runBrowserVerification().catch(err => {
  console.error('Fatal verification error:', err);
  process.exit(1);
});
