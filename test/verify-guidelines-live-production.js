/**
 * BioBuddy - Live Production Verification for Guidelines Modal Emergency Fix
 * File: test/verify-guidelines-live-production.js
 * Target: https://biobuddy-2wq3.onrender.com
 */

const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

const PROD_URL = 'https://biobuddy-2wq3.onrender.com';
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

async function runLiveVerification() {
  console.log('\n======================================================');
  console.log(`🧪 VERIFYING LIVE PRODUCTION DEPLOYMENT AT ${PROD_URL}`);
  console.log('======================================================\n');

  const browserBin = findBrowserBinary();
  const cdpPort = 9226;
  const tmpProfile = path.join(__dirname, '../.tmp_live_guidelines_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    PROD_URL
  ], { stdio: 'ignore' });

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
    throw new Error('Could not connect to browser CDP WebSocket');
  }

  const ws = new WebSocket(wsUrl);
  await new Promise(resolve => ws.onopen = resolve);

  let msgId = 1;
  function sendCDP(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = msgId++;
      const handler = (data) => {
        try {
          const res = JSON.parse(data.data || data);
          if (res.id === id) {
            ws.removeEventListener('message', handler);
            if (res.error) reject(new Error(JSON.stringify(res.error)));
            else resolve(res.result);
          }
        } catch (_) {}
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async function evaluate(expression) {
    const res = await sendCDP('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(`CDP Eval Error: ${JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result ? res.result.value : undefined;
  }

  async function captureScreenshot(filePath) {
    const res = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(filePath, Buffer.from(res.data, 'base64'));
  }

  await sendCDP('Page.enable');
  await sendCDP('DOM.enable');

  // Set mobile 390px viewport
  await sendCDP('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });

  console.log('--- 1. Testing Live Production Initial Load on Mobile (390px & 320px) ---');
  await sendCDP('Page.navigate', { url: PROD_URL });
  await sleep(3000);

  const initial390 = await evaluate(`
    (function() {
      const applyModal = document.getElementById('careerApplyModal');
      const roleModal = document.getElementById('careerRoleModal');
      const bodyHasClass = document.body.classList.contains('modal-open');
      const applyDisplay = applyModal ? window.getComputedStyle(applyModal).display : 'none';
      const roleDisplay = roleModal ? window.getComputedStyle(roleModal).display : 'none';
      const scrollW = document.documentElement.scrollWidth;
      const innerW = window.innerWidth;
      return {
        applyDisplay,
        roleDisplay,
        bodyHasClass,
        hasOverflow: scrollW > innerW
      };
    })()
  `);

  console.log(`  Live 390px Initial Apply Modal Display: ${initial390.applyDisplay}`);
  console.log(`  Live 390px Initial Role Modal Display: ${initial390.roleDisplay}`);
  console.log(`  Live 390px Body modal-open class: ${initial390.bodyHasClass}`);
  console.log(`  Live 390px Horizontal Overflow: ${initial390.hasOverflow}`);

  if (initial390.applyDisplay !== 'none') {
    throw new Error('FAIL: #careerApplyModal is still visible on initial load in live production!');
  }
  if (initial390.bodyHasClass) {
    throw new Error('FAIL: body still has modal-open class on initial load in live production!');
  }

  await captureScreenshot(path.join(ARTIFACTS_DIR, 'live-mobile-390-initial.png'));
  console.log('  📸 Captured live-mobile-390-initial.png');

  // Test at 320px
  await sendCDP('Emulation.setDeviceMetricsOverride', {
    width: 320,
    height: 600,
    deviceScaleFactor: 2,
    mobile: true
  });
  await sleep(500);

  const initial320 = await evaluate(`
    (function() {
      const applyModal = document.getElementById('careerApplyModal');
      const compDisplay = applyModal ? window.getComputedStyle(applyModal).display : 'none';
      const bodyHasClass = document.body.classList.contains('modal-open');
      return { compDisplay, bodyHasClass };
    })()
  `);

  console.log(`  Live 320px Initial Apply Modal Display: ${initial320.compDisplay}`);
  if (initial320.compDisplay !== 'none') {
    throw new Error('FAIL: #careerApplyModal is visible on initial load at 320px in live production!');
  }

  await captureScreenshot(path.join(ARTIFACTS_DIR, 'live-mobile-320-initial.png'));
  console.log('  📸 Captured live-mobile-320-initial.png');

  // Step 2: Open Career Hub and trigger How to Apply modal
  console.log('\n--- 2. Testing Opening Guidelines Modal in Live Production ---');
  await sendCDP('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await sleep(200);

  await evaluate(`
    (function() {
      if (typeof window.switchView === 'function') {
        window.switchView('career');
      }
      if (window.BioBuddyCareerEngine) {
        window.BioBuddyCareerEngine.switchModule('internships');
      }
    })()
  `);
  await sleep(1000);

  const openResult = await evaluate(`
    (function() {
      if (window.BioBuddyCareerEngine) {
        window.BioBuddyCareerEngine.openApplyModal('org_biocon');
        const modal = document.getElementById('careerApplyModal');
        const content = document.getElementById('careerApplyModalContent');
        const compDisplay = window.getComputedStyle(modal).display;
        const steps = content ? content.querySelectorAll('.apply-step-box').length : 0;
        const title = content ? content.querySelector('.apply-modal-title')?.textContent : '';
        const bodyHasClass = document.body.classList.contains('modal-open');
        return {
          compDisplay,
          steps,
          title,
          bodyHasClass
        };
      }
      return null;
    })()
  `);

  console.log(`  Live openApplyModal("org_biocon") display: ${openResult?.compDisplay}`);
  console.log(`  Live populated step boxes: ${openResult?.steps}`);
  console.log(`  Live modal title: ${openResult?.title}`);

  if (!openResult || openResult.compDisplay !== 'flex' || openResult.steps !== 4) {
    throw new Error('FAIL: Guidelines modal did not open or populate correctly in live production!');
  }

  await captureScreenshot(path.join(ARTIFACTS_DIR, 'live-mobile-390-modal-open.png'));
  console.log('  📸 Captured live-mobile-390-modal-open.png');

  // Capture at 320px open
  await sendCDP('Emulation.setDeviceMetricsOverride', {
    width: 320,
    height: 600,
    deviceScaleFactor: 2,
    mobile: true
  });
  await sleep(300);
  await captureScreenshot(path.join(ARTIFACTS_DIR, 'live-mobile-320-modal-open.png'));
  console.log('  📸 Captured live-mobile-320-modal-open.png');

  // Step 3: Test Close Button in live production
  console.log('\n--- 3. Testing Close Button Dismissal in Live Production ---');
  await sendCDP('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await sleep(200);

  const closeResult = await evaluate(`
    (function() {
      const btn = document.getElementById('closeCareerApplyModalBtn');
      if (btn) btn.click();
      const modal = document.getElementById('careerApplyModal');
      const compDisplay = window.getComputedStyle(modal).display;
      const bodyHasClass = document.body.classList.contains('modal-open');
      return { compDisplay, bodyHasClass };
    })()
  `);

  console.log(`  Live after close button click display: ${closeResult.compDisplay}`);
  console.log(`  Live body modal-open class after close: ${closeResult.bodyHasClass}`);

  if (closeResult.compDisplay !== 'none') {
    throw new Error('FAIL: Modal did not close upon clicking close button in live production!');
  }

  await captureScreenshot(path.join(ARTIFACTS_DIR, 'live-mobile-390-closed.png'));
  console.log('  📸 Captured live-mobile-390-closed.png');

  // Step 4: Test Desktop 1440px
  console.log('\n--- 4. Testing Desktop (1440px) in Live Production ---');
  await sendCDP('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });
  await sleep(300);

  await evaluate(`
    (function() {
      if (window.BioBuddyCareerEngine) {
        window.BioBuddyCareerEngine.openApplyModal('org_biocon');
      }
    })()
  `);
  await sleep(300);

  const desktopOpen = await evaluate(`
    (function() {
      const modal = document.getElementById('careerApplyModal');
      const dialog = modal.querySelector('.career-modal-dialog');
      const compDisplay = window.getComputedStyle(modal).display;
      const rect = dialog ? dialog.getBoundingClientRect() : null;
      return {
        compDisplay,
        dialogWidth: rect ? Math.round(rect.width) : 0
      };
    })()
  `);

  console.log(`  Live Desktop open display: ${desktopOpen.compDisplay}, dialogWidth: ${desktopOpen.dialogWidth}px`);
  await captureScreenshot(path.join(ARTIFACTS_DIR, 'live-desktop-1440-modal-open.png'));
  console.log('  📸 Captured live-desktop-1440-modal-open.png');

  // Close desktop modal
  await evaluate(`
    (function() {
      if (window.BioBuddyCareerEngine) {
        window.BioBuddyCareerEngine.closeApplyModal();
      }
    })()
  `);

  // Cleanup
  ws.close();
  browserProcess.kill();

  console.log('\n======================================================');
  console.log('🎉 LIVE PRODUCTION VERIFICATION SUCCEEDED WITH 100% PASS');
  console.log('======================================================\n');
}

runLiveVerification().catch(err => {
  console.error('Live verification failed:', err);
  process.exit(1);
});
