const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const assert = require('assert');

process.env.NODE_ENV = 'test';
process.env.PORT = '3998';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const { server } = require('../server.js');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const CDP_PORT = 9255;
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

async function runVerification() {
  console.log('\n======================================================');
  console.log('🧪 VERIFYING BIOBUDDY MOBILE UI ALIGNMENT & TEXT CORRECTION');
  console.log('======================================================\n');

  await new Promise(resolve => server.listen(3998, '0.0.0.0', resolve));

  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-ui-verify-'));
  const browserBin = findBrowserBinary();
  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${CDP_PORT}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfileDir}`,
    '--window-size=1440,900',
    'http://127.0.0.1:3998/'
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
    await send('Page.navigate', { url: 'http://127.0.0.1:3998/' });
    for (let wait = 0; wait < 15; wait++) {
      await sleep(500);
      const isReady = await evaluate(`Boolean(document.body && document.querySelector('.hero-chip'))`);
      if (isReady) break;
    }

    // --- TEST 1: HOME PAGE FEATURE LABEL CORRECTION ---
    console.log('--- 1. Home Page Feature Label Correction ---');
    const labelCheck = await evaluate(`
      (() => {
        const chips = Array.from(document.querySelectorAll('.hero-chip'));
        const qbChip = chips.find(c => c.getAttribute('data-nav') === 'question-bank');
        const text = qbChip ? qbChip.textContent.trim().replace(/\\s+/g, ' ') : '';
        const bodyText = document.body ? document.body.innerText : '';
        return {
          chipFound: Boolean(qbChip),
          chipText: text,
          hasNewModulesText: text.includes('24 Subject Modules'),
          hasOldCurriculaText: bodyText.includes('24 Subject Curricula')
        };
      })()
    `);

    assert.strictEqual(labelCheck.hasNewModulesText, true, 'Hero chip must read "24 Subject Modules"');
    assert.strictEqual(labelCheck.hasOldCurriculaText, false, 'Home page must not render "24 Subject Curricula"');
    reportPass('Home page feature label corrected to "24 Subject Modules" with zero remaining "24 Subject Curricula"');

    // --- TEST 2: ASK AI MOBILE LAYOUT & NO HORIZONTAL OVERFLOW ---
    console.log('\n--- 2. Ask AI Layout across Viewports (320px to 1440px) ---');

    // Set mock authentication for protected views
    await evaluate(`
      (() => {
        if (window.BioBuddyAuth) {
          window.BioBuddyAuth.user = { id: 'usr_test_123', email: 'scholar@university.ac.in', email_confirmed_at: '2026-01-01' };
          window.BioBuddyAuth.session = { access_token: 'mock_token', user: window.BioBuddyAuth.user };
        }
        if (typeof window.switchView === 'function') {
          window.switchView('askAi');
        }
        const v = document.getElementById('view-ask-ai');
        if (v) v.style.display = 'block';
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
          const view = document.getElementById('view-ask-ai');
          if (view && getComputedStyle(view).display === 'none') {
            document.querySelectorAll('.app-view').forEach(el => el.style.display = 'none');
            view.style.display = 'block';
          }
          const header = document.querySelector('.ai-chat-header');
          const thread = document.getElementById('aiChatThread');
          const inputBar = document.querySelector('.ai-chat-input-bar');
          const textarea = document.getElementById('aiInputText');
          const sendBtn = document.getElementById('aiSendBtn');
          const buttons = Array.from(document.querySelectorAll('.ai-header-action-buttons .ai-btn-sm'));

          // Check if any element exceeds viewport width
          const docScroll = document.documentElement.scrollWidth;
          const docClient = document.documentElement.clientWidth;
          const bodyScroll = document.body.scrollWidth;

          // Check header buttons visibility
          const allButtonsVisible = buttons.every(b => {
            const rect = b.getBoundingClientRect();
            return rect.width > 0 && rect.right <= window.innerWidth + 2;
          });

          // Check input and send button visibility
          const inputRect = textarea ? textarea.getBoundingClientRect() : null;
          const sendRect = sendBtn ? sendBtn.getBoundingClientRect() : null;
          const sendBtnFits = sendRect ? sendRect.right <= window.innerWidth + 2 : false;

          return {
            buttonMetrics: buttons.map(b => ({ id: b.id, right: b.getBoundingClientRect().right, width: b.getBoundingClientRect().width, innerWidth: window.innerWidth })),
            docScroll,
            docClient,
            bodyScroll,
            hasDocOverflow: docScroll > docClient + 1,
            hasBodyOverflow: bodyScroll > window.innerWidth + 1,
            allButtonsVisible,
            sendBtnFits,
            threadScroll: thread ? thread.scrollWidth : 0,
            threadClient: thread ? thread.clientWidth : 0
          };
        })()
      `);

      if (!aiMetrics.allButtonsVisible) {
        console.log('Failed buttons at ' + w + ':', JSON.stringify(aiMetrics.buttonMetrics));
      }
      assert.strictEqual(aiMetrics.hasDocOverflow, false, `Viewport ${w}px must have zero document horizontal overflow`);
      assert.strictEqual(aiMetrics.allButtonsVisible, true, `Viewport ${w}px: all 4 header action buttons must fit within screen`);
      assert.strictEqual(aiMetrics.sendBtnFits, true, `Viewport ${w}px: Send button must fit without horizontal clipping`);
      reportPass(`Ask AI fits perfectly at ${w}px with 0 overflow (Scroll: ${aiMetrics.docScroll}px, Client: ${aiMetrics.docClient}px)`);
    }

    // Capture mobile Ask AI screenshots
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 3,
      mobile: true
    });
    await sleep(300);
    const ai390 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'mobile-ask-ai-390.png'), Buffer.from(ai390.data, 'base64'));
    reportPass('Captured mobile-ask-ai-390.png');

    await send('Emulation.setDeviceMetricsOverride', {
      width: 320,
      height: 600,
      deviceScaleFactor: 2,
      mobile: true
    });
    await sleep(300);
    const ai320 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'mobile-ask-ai-320.png'), Buffer.from(ai320.data, 'base64'));
    reportPass('Captured mobile-ask-ai-320.png');

    // Test sending and rendering AI message on mobile
    console.log('\n--- 3. Testing AI Chat Message Generation & Formula Wrapping ---');
    const sendResult = await evaluate(`
      (async () => {
        const input = document.getElementById('aiInputText');
        const form = document.getElementById('aiChatForm');
        input.value = 'Explain the role of Taq polymerase in PCR and show reaction kinetics.';
        
        // Directly append test assistant response with long scientific words, headings, code, and math
        if (typeof window.appendAiMessage === 'function') {
          window.appendAiMessage('user', input.value);
          window.appendAiMessage('assistant', \`
            <h3>Thermostable DNA Polymerization Kinetics</h3>
            <p>Taq polymerase catalyzes primer extension with high fidelity and thermal stability. Long scientific nomenclature: Ribulose-1,5-bisphosphate-carboxylase-oxygenase and Phosphofructokinase-1.</p>
            <div class="katex-display"><span class="katex">v = \\\\frac{V_{max}[S]}{K_m + [S]}</span></div>
            <div class="ai-code-block">5'-ATGAGCAAAGGAGAAGAACTTTTCACTGGAGTTGTCCCAATTCTTGTT-3'</div>
          \`, true);
        }

        const thread = document.getElementById('aiChatThread');
        const lastMsg = thread ? thread.querySelector('.ai-msg:last-child') : null;
        const lastBubble = lastMsg ? lastMsg.querySelector('.ai-msg-bubble') : null;

        return {
          msgAppended: Boolean(lastMsg),
          bubbleWidth: lastBubble ? lastBubble.clientWidth : 0,
          bubbleScroll: lastBubble ? lastBubble.scrollWidth : 0,
          hasBubbleOverflow: lastBubble ? lastBubble.scrollWidth > lastBubble.clientWidth + 2 : false
        };
      })()
    `);

    assert.strictEqual(sendResult.msgAppended, true, 'AI message must append successfully');
    assert.strictEqual(sendResult.hasBubbleOverflow, false, 'AI message bubble must not overflow horizontally on 320px');
    reportPass('AI messages, long scientific terminology, formulas, and code blocks wrap cleanly within viewport at 320px');

    // --- TEST 4: LABORATORY EXPERIMENT RECORD MODAL ---
    console.log('\n--- 4. Laboratory Experiment Record Modal across Viewports ---');

    // Navigate to ELN view and open New Entry modal
    await evaluate(`
      (() => {
        if (window.switchView) window.switchView('eln');
        else {
          window.location.hash = '#eln';
          window.dispatchEvent(new Event('hashchange'));
        }
      })()
    `);
    await sleep(600);

    await evaluate(`
      (() => {
        const newBtn = document.getElementById('elnNewEntryBtn') || document.getElementById('elnEmptyNewBtn');
        if (newBtn) newBtn.click();
      })()
    `);
    await sleep(400);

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
          const header = modal ? modal.querySelector('.career-modal-header-bar') : null;
          const scroll = modal ? modal.querySelector('.career-modal-scroll') : null;
          const form = document.getElementById('elnEntryForm');
          const title = document.getElementById('elnTitleInput');
          const saveBtn = document.getElementById('saveElnEntryBtn');
          const cancelBtn = document.getElementById('cancelElnEditorBtn');

          const isVisible = modal && modal.style.display !== 'none';
          const dialogRect = dialog ? dialog.getBoundingClientRect() : null;
          const saveRect = saveBtn ? saveBtn.getBoundingClientRect() : null;
          const cancelRect = cancelBtn ? cancelBtn.getBoundingClientRect() : null;

          const dialogFits = dialogRect ? (dialogRect.left >= 0 && dialogRect.right <= window.innerWidth + 2) : false;
          const saveFits = saveRect ? (saveRect.left >= 0 && saveRect.right <= window.innerWidth + 2) : false;
          const cancelFits = cancelRect ? (cancelRect.left >= 0 && cancelRect.right <= window.innerWidth + 2) : false;

          // Check if scroll area is scrollable if needed
          const scrollOverflowY = scroll ? (scroll.scrollHeight >= scroll.clientHeight) : false;

          // Check background page overflow
          const docOverflow = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;

          return {
            isVisible,
            dialogWidth: dialogRect ? dialogRect.width : 0,
            dialogFits,
            saveFits,
            cancelFits,
            scrollOverflowY,
            docOverflow,
            isBodyModalOpen: document.body.classList.contains('modal-open')
          };
        })()
      `);

      assert.strictEqual(modalMetrics.isVisible, true, `Modal must be visible at ${w}px`);
      assert.strictEqual(modalMetrics.dialogFits, true, `Modal dialog must fit within screen at ${w}px`);
      assert.strictEqual(modalMetrics.saveFits, true, `"Save Laboratory Entry" button must fit within screen at ${w}px`);
      assert.strictEqual(modalMetrics.cancelFits, true, `"Cancel" button must fit within screen at ${w}px`);
      assert.strictEqual(modalMetrics.docOverflow, false, `Background page must have zero horizontal overflow at ${w}px`);
      assert.strictEqual(modalMetrics.isBodyModalOpen, true, `document.body must have modal-open class`);
      reportPass(`ELN Modal fits perfectly at ${w}px with dialog width ${modalMetrics.dialogWidth}px and zero clipping`);
    }

    // Capture screenshots of ELN Modal
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 3,
      mobile: true
    });
    await sleep(300);
    const eln390 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'mobile-eln-modal-390.png'), Buffer.from(eln390.data, 'base64'));
    reportPass('Captured mobile-eln-modal-390.png');

    await send('Emulation.setDeviceMetricsOverride', {
      width: 320,
      height: 600,
      deviceScaleFactor: 2,
      mobile: true
    });
    await sleep(300);
    const eln320 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'mobile-eln-modal-320.png'), Buffer.from(eln320.data, 'base64'));
    reportPass('Captured mobile-eln-modal-320.png');

    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });
    await sleep(300);
    const eln1440 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'desktop-eln-modal-1440.png'), Buffer.from(eln1440.data, 'base64'));
    reportPass('Captured desktop-eln-modal-1440.png');

    // --- TEST 5: LABORATORY RECORD FORM VALIDATION & SAVING ---
    console.log('\n--- 5. Laboratory Record Form Validation & Saving ---');
    const saveTest = await evaluate(`
      (() => {
        const titleInput = document.getElementById('elnTitleInput');
        const catInput = document.getElementById('elnCategoryInput');
        const objInput = document.getElementById('elnObjectivesInput');
        const saveBtn = document.getElementById('saveElnEntryBtn');
        const editorModal = document.getElementById('elnEditorModal');

        // Fill form
        titleInput.value = 'Automated Verification Assay of Taq Polymerase';
        catInput.value = 'Molecular Biology & Cloning';
        objInput.value = 'Verify mobile modal saving and rendering fidelity.';

        // Click save
        saveBtn.click();

        const isModalClosed = editorModal.style.display === 'none';
        const hasEntryInGrid = Boolean(document.querySelector('.eln-card'));

        return {
          isModalClosed,
          hasEntryInGrid,
          bodyModalOpenRemoved: !document.body.classList.contains('modal-open')
        };
      })()
    `);

    assert.strictEqual(saveTest.isModalClosed, true, 'Modal must close after successful save');
    assert.strictEqual(saveTest.hasEntryInGrid, true, 'New laboratory record must appear in grid');
    assert.strictEqual(saveTest.bodyModalOpenRemoved, true, 'modal-open class must be removed from body');
    reportPass('Laboratory record validated, saved, and rendered into ELN grid cleanly');

  } catch (err) {
    reportFail('Verification failed', err);
  } finally {
    if (ws) ws.close();
    browserProcess.kill();
    server.close();
    try { fs.rmSync(tmpProfileDir, { recursive: true, force: true }); } catch (_) {}
  }

  console.log(`\n======================================================`);
  console.log(`Verification Complete: ${passed} Passed, ${failed} Failed.`);
  console.log(`======================================================\n`);

  if (failed > 0) process.exit(1);
}

runVerification().catch(err => {
  console.error('Test execution fatal error:', err);
  process.exit(1);
});
