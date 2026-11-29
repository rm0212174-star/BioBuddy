/**
 * BioBuddy - Live Browser Verification of Exam Prep NAT & QOTD
 * File: test/verify-live-qotd-nat-browser.js
 */

const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const CDP_PORT = 9390;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runBrowserVerification() {
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-nat-verify-'));
  let chrome = null;
  let ws = null;

  try {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const browserBinary = fs.existsSync(chromePath) ? chromePath : edgePath;

    console.log(`[BROWSER-VERIFY] Launching browser: ${browserBinary}`);
    chrome = spawn(browserBinary, [
      `--remote-debugging-port=${CDP_PORT}`,
      '--headless=new',
      '--disable-extensions',
      '--disable-background-networking',
      `--user-data-dir=${tmpProfileDir}`,
      '--window-size=1440,900',
      'about:blank'
    ]);
    await sleep(2500);

    const listRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
    const list = await listRes.json();
    const pageTarget = list.find(t => t.type === 'page') || list[0];
    if (!pageTarget) throw new Error('No page target found');

    console.log(`[BROWSER-VERIFY] Connecting CDP to target: ${pageTarget.id}`);
    ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.on('open', resolve);
      ws.on('error', reject);
    });

    let id = 1;
    const send = (m, p = {}) => new Promise((resolve, reject) => {
      const cur = id++;
      const timer = setTimeout(() => {
        reject(new Error(`Timeout waiting for CDP method: ${m}`));
      }, 15000);

      const cb = d => {
        try {
          const msg = JSON.parse(d);
          if (msg.id === cur) {
            clearTimeout(timer);
            ws.off('message', cb);
            if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
            else resolve(msg.result);
          }
        } catch (e) {
          clearTimeout(timer);
          reject(e);
        }
      };
      ws.on('message', cb);
      ws.send(JSON.stringify({ id: cur, method: m, params: p }));
    });

    await send('Page.enable');
    await send('Runtime.enable');
    await send('DOM.enable');

    console.log(`[BROWSER-VERIFY] Navigating to ${LIVE_URL}...`);
    await send('Page.navigate', { url: LIVE_URL });
    await sleep(4000);

    // Set up authentication and switch to examPrep
    await send('Runtime.evaluate', {
      expression: `(() => {
        const splash = document.getElementById('appOpeningScreen');
        if (splash) splash.remove();
        const loader = document.getElementById('app-loading-screen') || document.getElementById('loader');
        if (loader) loader.style.display = 'none';
        if (document.body) document.body.classList.remove('loading');

        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        window.BioBuddyAuth.user = { id: 'live_audit', email: 'audit@biobuddy.edu', name: 'Dr. Scholar' };
        window.BioBuddyAuth.isAuthenticated = () => true;
        window.BioBuddyAuth.isEmailVerified = () => true;

        if (typeof switchView === 'function') {
          switchView('examPrep');
        } else if (window.BioBuddyExamPrepInstance) {
          const ev = document.getElementById('view-exam-prep');
          if (ev) window.BioBuddyExamPrepInstance.mount(ev);
        }
      })()`,
      returnByValue: true
    });
    await sleep(3500);

    // Test on Mobile (360px) and Desktop (1440px)
    const viewports = [
      { name: 'mobile-360', width: 360, height: 780, mobile: true, dsf: 3 },
      { name: 'desktop-1440', width: 1440, height: 900, mobile: false, dsf: 2 }
    ];

    for (const vp of viewports) {
      console.log(`\n--- Testing Live Viewport: ${vp.name} (${vp.width}x${vp.height}) ---`);
      await send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: vp.dsf,
        mobile: vp.mobile
      });
      await sleep(1000);

      // Evaluate QOTD and NAT elements in live DOM
      const evalRes = await send('Runtime.evaluate', {
        expression: `(() => {
          const qotdCard = document.getElementById('examQotdSection') || document.querySelector('.exam-qotd-card');
          const natInput = document.getElementById('qotdNatInput');
          const submitBtn = document.getElementById('btnSubmitQotdAnswer');
          const revealBtn = document.getElementById('btnRevealQotdAnswer');
          const docW = document.documentElement.scrollWidth;
          const winW = window.innerWidth;
          const overflow = docW > winW;

          let initialDisabled = submitBtn ? submitBtn.disabled : null;

          // Test live input typing
          let enabledAfterInput = false;
          if (natInput && submitBtn) {
            natInput.value = '42.5';
            natInput.dispatchEvent(new Event('input', { bubbles: true }));
            enabledAfterInput = !submitBtn.disabled;
          }

          return {
            qotdFound: Boolean(qotdCard),
            natInputFound: Boolean(natInput),
            natInputType: natInput ? natInput.getAttribute('type') : null,
            natInputMode: natInput ? natInput.getAttribute('inputmode') : null,
            submitBtnFound: Boolean(submitBtn),
            initialDisabled,
            enabledAfterInput,
            docW,
            winW,
            overflow
          };
        })()`,
        returnByValue: true
      });

      const res = evalRes.result ? evalRes.result.value : evalRes;
      console.log(`  QOTD Card Present: ${res.qotdFound}`);
      console.log(`  NAT Numerical Input Field Present: ${res.natInputFound}`);
      console.log(`  Input Mode: ${res.natInputMode}, Type: ${res.natInputType}`);
      console.log(`  Submit Initially Disabled: ${res.initialDisabled}`);
      console.log(`  Submit Enabled After Entering Value: ${res.enabledAfterInput}`);
      console.log(`  Horizontal Overflow: ${res.overflow} (scrollWidth=${res.docW}px, windowWidth=${res.winW}px)`);

      if (!res.natInputFound) throw new Error(`NAT input #qotdNatInput was not found in ${vp.name}`);
      if (!res.enabledAfterInput) throw new Error(`Entering number did not enable Submit button in ${vp.name}`);
      if (res.overflow) throw new Error(`Horizontal overflow detected in ${vp.name}`);

      // Scroll to QOTD and capture screenshot
      await send('Runtime.evaluate', {
        expression: `(() => {
          const qotd = document.getElementById('examQotdSection') || document.querySelector('.exam-qotd-card');
          if (qotd) qotd.scrollIntoView({ behavior: 'instant', block: 'center' });
        })()`
      });
      await sleep(500);

      const shot = await send('Page.captureScreenshot', { format: 'png' });
      const filename = `live-production-qotd-nat-${vp.name}.png`;
      fs.writeFileSync(path.join(ARTIFACT_DIR, filename), Buffer.from(shot.data, 'base64'));
      console.log(`  📸 Screenshot saved: ${filename}`);
    }

    console.log(`\n🎉 ALL LIVE PRODUCTION BROWSER CHECKS PASSED!`);
  } finally {
    if (ws) {
      try { ws.close(); } catch (_) {}
    }
    if (chrome) {
      try { chrome.kill(); } catch (_) {}
    }
    try {
      fs.rmSync(tmpProfileDir, { recursive: true, force: true });
    } catch (_) {}
  }
}

runBrowserVerification()
  .then(() => process.exit(0))
  .catch(err => {
    console.error('❌ Browser verification error:', err);
    process.exit(1);
  });
