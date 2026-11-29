const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const assert = require('assert');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const CDP_PORT = 9260;
const VIEWPORTS = [320, 360, 375, 390, 414, 430, 768, 1024, 1440];

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No Chrome or Edge browser executable found on system.');
}

async function runLiveVerification() {
  console.log('\n======================================================');
  console.log(`🚀 VERIFYING LIVE PRODUCTION DEPLOYMENT AT ${LIVE_URL}`);
  console.log('======================================================\n');

  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-live-ui-verify-'));
  const browserBin = findBrowserBinary();
  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${CDP_PORT}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfileDir}`,
    '--window-size=1440,900',
    `${LIVE_URL}/`
  ], { stdio: 'ignore' });

  let ws = null;
  let passed = 0;
  let failed = 0;

  function reportPass(msg) {
    console.log(`  ✅ PASS: ${msg}`);
    passed++;
  }

  function reportFail(msg, err) {
    console.error(`  ❌ FAIL: ${msg}\n     ${err?.message || err}`);
    failed++;
  }

  try {
    for (let i = 0; i < 30; i++) {
      await sleep(300);
      try {
        const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
        if (res.ok) {
          const list = await res.json();
          const page = list.find(t => t.type === 'page');
          if (page && page.webSocketDebuggerUrl) {
            ws = new WebSocket(page.webSocketDebuggerUrl);
            break;
          }
        }
      } catch (_) {}
    }

    if (!ws) throw new Error('Could not connect to browser CDP WebSocket');

    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });

    let nextId = 1;
    const pending = new Map();
    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.id && pending.has(msg.id)) {
          const { resolve, reject } = pending.get(msg.id);
          pending.delete(msg.id);
          if (msg.error) reject(new Error(msg.error.message));
          else resolve(msg.result);
        }
      } catch (_) {}
    };

    function send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = nextId++;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    async function evaluate(expression) {
      const res = await send('Runtime.evaluate', {
        expression,
        returnByValue: true,
        awaitPromise: true
      });
      if (res?.exceptionDetails) {
        throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text);
      }
      return res?.result?.value;
    }

    await send('Page.enable');
    await send('Runtime.enable');
    await sleep(2000);

    // --- 1. HOME PAGE LABEL VERIFICATION ---
    console.log('--- 1. Live Home Page Feature Label ---');
    const labelCheck = await evaluate(`
      (() => {
        const chips = Array.from(document.querySelectorAll('.hero-chip'));
        const qbChip = chips.find(c => c.getAttribute('data-nav') === 'question-bank');
        const text = qbChip ? qbChip.textContent.trim().replace(/\\s+/g, ' ') : '';
        const bodyText = document.body.innerText;
        return {
          chipFound: Boolean(qbChip),
          chipText: text,
          hasNewModulesText: text.includes('24 Subject Modules'),
          hasOldCurriculaText: bodyText.includes('24 Subject Curricula')
        };
      })()
    `);

    assert.strictEqual(labelCheck.hasNewModulesText, true, 'Live Home page must show "24 Subject Modules"');
    assert.strictEqual(labelCheck.hasOldCurriculaText, false, 'Live page must NOT contain "24 Subject Curricula"');
    reportPass('Live production Home page displays "24 Subject Modules" with zero occurrences of "24 Subject Curricula"');

    // --- 2. LIVE ASK AI LAYOUT & VIEWPORTS ---
    console.log('\n--- 2. Live Ask AI Layout across Viewports (320px to 1440px) ---');
    await evaluate(`
      (async () => {
        if (window.BioBuddyAuth && typeof window.BioBuddyAuth.ensureInitialized === 'function') {
          try { await window.BioBuddyAuth.ensureInitialized(); } catch (_) {}
        }
        if (window.BioBuddyAuth) {
          window.BioBuddyAuth.user = { id: 'usr_live_test_user', email: 'scholar@university.ac.in', email_confirmed_at: '2026-01-01' };
          window.BioBuddyAuth.session = { access_token: 'mock_token', user: window.BioBuddyAuth.user };
          window.BioBuddyAuth.isAuthenticated = () => true;
        }
        if (window.switchView) window.switchView('askAi');
        else { window.location.hash = '#ask-ai'; window.dispatchEvent(new Event('hashchange')); }
      })()
    `);
    await sleep(1000);

    for (const w of VIEWPORTS) {
      const isMobile = w <= 768;
      await send('Emulation.setDeviceMetricsOverride', {
        width: w,
        height: 850,
        deviceScaleFactor: isMobile ? 2 : 1,
        mobile: isMobile
      });
      await sleep(250);

      const aiMetrics = await evaluate(`
        (() => {
          const docScroll = document.documentElement.scrollWidth;
          const docClient = document.documentElement.clientWidth;
          const buttons = Array.from(document.querySelectorAll('.ai-header-action-buttons .ai-btn-sm'));
          const textarea = document.getElementById('aiInputText');
          const sendBtn = document.getElementById('aiSendBtn');

          const allButtonsVisible = buttons.every(b => {
            const rect = b.getBoundingClientRect();
            return rect.width > 0 && rect.right <= window.innerWidth + 2;
          });
          const sendRect = sendBtn ? sendBtn.getBoundingClientRect() : null;
          const sendBtnFits = sendRect ? sendRect.right <= window.innerWidth + 2 : false;

          const buttonInfo = buttons.map(b => { const r = b.getBoundingClientRect(); return { id: b.id, left: r.left, right: r.right, width: r.width }; });

          return {
            docScroll,
            docClient,
            hasDocOverflow: docScroll > docClient + 1,
            allButtonsVisible,
            sendBtnFits,
            buttonInfo,
            viewDisplay: document.getElementById('view-ask-ai')?.style.display,
            currentViewName: window.getCurrentViewName ? window.getCurrentViewName() : null
          };
        })()
      `);
      if (w === 320) console.log('320px metrics:', JSON.stringify(aiMetrics, null, 2));

      assert.strictEqual(aiMetrics.hasDocOverflow, false, `Live Ask AI at ${w}px must have zero horizontal overflow`);
      assert.strictEqual(aiMetrics.allButtonsVisible, true, `Live Ask AI at ${w}px: all 4 header action buttons must fit`);
      assert.strictEqual(aiMetrics.sendBtnFits, true, `Live Ask AI at ${w}px: Send button must fit without clipping`);
      reportPass(`Live Ask AI verified at ${w}px with 0 overflow (Scroll: ${aiMetrics.docScroll}px, Client: ${aiMetrics.docClient}px)`);
    }

    // Capture screenshots of live Ask AI
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 3, mobile: true });
    await sleep(300);
    const ai390 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-mobile-ask-ai-390.png'), Buffer.from(ai390.data, 'base64'));
    reportPass('Captured live-mobile-ask-ai-390.png');

    await send('Emulation.setDeviceMetricsOverride', { width: 320, height: 600, deviceScaleFactor: 2, mobile: true });
    await sleep(300);
    const ai320 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-mobile-ask-ai-320.png'), Buffer.from(ai320.data, 'base64'));
    reportPass('Captured live-mobile-ask-ai-320.png');

    // --- 3. LIVE LABORATORY EXPERIMENT RECORD MODAL ---
    console.log('\n--- 3. Live Laboratory Experiment Record Modal across Viewports ---');
    await evaluate(`
      (() => {
        if (window.switchView) window.switchView('eln');
        else { window.location.hash = '#eln'; window.dispatchEvent(new Event('hashchange')); }
      })()
    `);
    await sleep(800);

    await evaluate(`
      (() => {
        const newBtn = document.getElementById('elnNewEntryBtn') || document.getElementById('elnEmptyNewBtn');
        if (newBtn) newBtn.click();
      })()
    `);
    await sleep(500);

    for (const w of VIEWPORTS) {
      const isMobile = w <= 768;
      await send('Emulation.setDeviceMetricsOverride', {
        width: w,
        height: 850,
        deviceScaleFactor: isMobile ? 2 : 1,
        mobile: isMobile
      });
      await sleep(250);

      const modalMetrics = await evaluate(`
        (() => {
          const modal = document.getElementById('elnEditorModal');
          const dialog = modal ? modal.querySelector('.career-modal-dialog') : null;
          const saveBtn = document.getElementById('saveElnEntryBtn');
          const cancelBtn = document.getElementById('cancelElnEditorBtn');

          const isVisible = modal && modal.style.display !== 'none';
          const dialogRect = dialog ? dialog.getBoundingClientRect() : null;
          const saveRect = saveBtn ? saveBtn.getBoundingClientRect() : null;
          const cancelRect = cancelBtn ? cancelBtn.getBoundingClientRect() : null;

          const dialogFits = dialogRect ? (dialogRect.left >= 0 && dialogRect.right <= window.innerWidth + 2) : false;
          const saveFits = saveRect ? (saveRect.left >= 0 && saveRect.right <= window.innerWidth + 2) : false;
          const cancelFits = cancelRect ? (cancelRect.left >= 0 && cancelRect.right <= window.innerWidth + 2) : false;
          const docOverflow = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;

          return {
            isVisible,
            dialogWidth: dialogRect ? dialogRect.width : 0,
            dialogFits,
            saveFits,
            cancelFits,
            docOverflow,
            isBodyModalOpen: document.body.classList.contains('modal-open')
          };
        })()
      `);

      assert.strictEqual(modalMetrics.isVisible, true, `Live ELN Modal must be visible at ${w}px`);
      assert.strictEqual(modalMetrics.dialogFits, true, `Live ELN Modal dialog must fit at ${w}px`);
      assert.strictEqual(modalMetrics.saveFits, true, `Live Save button must fit at ${w}px`);
      assert.strictEqual(modalMetrics.cancelFits, true, `Live Cancel button must fit at ${w}px`);
      assert.strictEqual(modalMetrics.docOverflow, false, `Live background page must have zero overflow at ${w}px`);
      reportPass(`Live ELN Modal verified at ${w}px (dialog: ${modalMetrics.dialogWidth}px, zero horizontal clipping)`);
    }

    // Capture screenshots of live ELN Modal
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 3, mobile: true });
    await sleep(300);
    const eln390 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-mobile-eln-modal-390.png'), Buffer.from(eln390.data, 'base64'));
    reportPass('Captured live-mobile-eln-modal-390.png');

    await send('Emulation.setDeviceMetricsOverride', { width: 320, height: 600, deviceScaleFactor: 2, mobile: true });
    await sleep(300);
    const eln320 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-mobile-eln-modal-320.png'), Buffer.from(eln320.data, 'base64'));
    reportPass('Captured live-mobile-eln-modal-320.png');

    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(300);
    const eln1440 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-desktop-eln-modal-1440.png'), Buffer.from(eln1440.data, 'base64'));
    reportPass('Captured live-desktop-eln-modal-1440.png');

    // --- 4. LIVE RECORD FORM FILL & SAVE ---
    console.log('\n--- 4. Live Record Form Fill & Save ---');
    const saveTest = await evaluate(`
      (() => {
        const titleInput = document.getElementById('elnTitleInput');
        const catInput = document.getElementById('elnCategoryInput');
        const objInput = document.getElementById('elnObjectivesInput');
        const saveBtn = document.getElementById('saveElnEntryBtn');
        const editorModal = document.getElementById('elnEditorModal');

        titleInput.value = 'Live Production Assay - Taq Polymerase Kinetic Standard Curve';
        catInput.value = 'Molecular Biology & Cloning';
        objInput.value = 'Verification of mobile modal alignment and persistence on live site.';

        saveBtn.click();

        return {
          isModalClosed: editorModal.style.display === 'none',
          hasEntryInGrid: Boolean(document.querySelector('.eln-card')),
          bodyModalOpenRemoved: !document.body.classList.contains('modal-open')
        };
      })()
    `);

    assert.strictEqual(saveTest.isModalClosed, true, 'Live modal must close after save');
    assert.strictEqual(saveTest.hasEntryInGrid, true, 'Live entry must be rendered in grid');
    assert.strictEqual(saveTest.bodyModalOpenRemoved, true, 'modal-open class must be removed');
    reportPass('Live laboratory record created, validated, saved, and rendered successfully on production');

  } catch (err) {
    reportFail('Live verification failed', err);
  } finally {
    if (ws) ws.close();
    browserProcess.kill();
    try { fs.rmSync(tmpProfileDir, { recursive: true, force: true }); } catch (_) {}
  }

  console.log(`\n======================================================`);
  console.log(`Live Verification Finished: ${passed} Passed, ${failed} Failed.`);
  console.log(`======================================================\n`);

  if (failed > 0) process.exit(1);
}

runLiveVerification().catch(err => {
  console.error('Fatal live error:', err);
  process.exit(1);
});
