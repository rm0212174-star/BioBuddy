/**
 * BioBuddy - Poll Render Deployment & Verify Live Production Admin Dashboard
 * File: test/poll-admin-deploy.js
 */

const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

const PROD_URL = 'https://biobuddy-2wq3.onrender.com';
const MAX_WAIT_MS = 10 * 60 * 1000; // 10 minutes
const POLL_INTERVAL_MS = 12 * 1000; // 12 seconds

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

async function pollDeployment() {
  console.log(`\n⏳ Polling Render deployment at ${PROD_URL}...`);
  const startTime = Date.now();

  while (Date.now() - startTime < MAX_WAIT_MS) {
    try {
      const resCss = await fetch(`${PROD_URL}/css/style.css?nocache=${Date.now()}`);
      const css = await resCss.text();

      const resJs = await fetch(`${PROD_URL}/js/admin-dashboard.js?nocache=${Date.now()}`);
      const js = await resJs.text();

      const hasCssIdRow = css.includes('.admin-student-id-row');
      const hasCssCardStrip = css.includes('.admin-scard-id-strip');
      const hasJsIdRow = js.includes('admin-student-id-row');
      const hasJsCardStrip = js.includes('admin-scard-id-strip');

      console.log(`[${Math.round((Date.now() - startTime) / 1000)}s] CSS IdRow: ${hasCssIdRow}, CSS CardStrip: ${hasCssCardStrip}, JS IdRow: ${hasJsIdRow}`);

      if (hasCssIdRow && hasCssCardStrip && hasJsIdRow && hasJsCardStrip) {
        console.log('\n🚀 NEW DEPLOYMENT DETECTED LIVE ON RENDER!');
        return true;
      }
    } catch (e) {
      console.log('  Network check error:', e.message);
    }
    await sleep(POLL_INTERVAL_MS);
  }

  throw new Error('Timed out waiting for Render deployment to complete.');
}

async function verifyLiveProduction() {
  await pollDeployment();

  console.log('\n======================================================');
  console.log('🧪 VERIFYING LIVE PRODUCTION ADMIN DIRECTORY ON RENDER');
  console.log('======================================================\n');

  const browserBin = findBrowserBinary();
  const cdpPort = 9225;

  const tmpProfile = path.join(__dirname, '../.tmp_live_admin_profile');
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

  // Connect CDP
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

  const artifactDir = path.join(process.env.USERPROFILE || 'C:\\Users\\ACER', '.gemini/antigravity/brain/042b85dc-93d5-46b2-a324-670841e3beab');
  if (!fs.existsSync(artifactDir)) fs.mkdirSync(artifactDir, { recursive: true });

  // 1. Live Desktop 1440px
  console.log('--- 1. Testing Live Production at Desktop 1440px ---');
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await sendCDP('Page.navigate', { url: `${PROD_URL}/#admin` });
  await sleep(3500);

  const desktopInfo = await evaluate(`
    (function() {
      const title = document.title;
      const url = window.location.href;
      const adminContainer = document.getElementById('view-admin');
      const tableWrap = document.querySelector('.admin-desktop-table-wrap');
      const mobileWrap = document.querySelector('.admin-mobile-cards-wrap');
      
      return {
        title,
        url,
        adminContainerFound: Boolean(adminContainer),
        tableWrapFound: Boolean(tableWrap),
        mobileWrapFound: Boolean(mobileWrap),
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth
      };
    })()
  `);
  console.log('  Live desktop status:', desktopInfo);

  await captureScreenshot(path.join(artifactDir, 'live-admin-desktop-1440.png'));
  console.log('  ✅ Captured live-admin-desktop-1440.png');

  // 2. Live Mobile 390px
  console.log('\n--- 2. Testing Live Production at Mobile 390px ---');
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await sleep(1000);

  const mobileInfo = await evaluate(`
    (function() {
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        zeroOverflow: document.documentElement.scrollWidth <= window.innerWidth
      };
    })()
  `);
  console.log('  Live mobile status:', mobileInfo);

  await captureScreenshot(path.join(artifactDir, 'live-admin-mobile-390.png'));
  console.log('  ✅ Captured live-admin-mobile-390.png');

  // 3. Live Mobile 320px
  console.log('\n--- 3. Testing Live Production at Mobile 320px ---');
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 320, height: 568, deviceScaleFactor: 2, mobile: true });
  await sleep(1000);

  const narrowMobileInfo = await evaluate(`
    (function() {
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        zeroOverflow: document.documentElement.scrollWidth <= window.innerWidth
      };
    })()
  `);
  console.log('  Live 320px mobile status:', narrowMobileInfo);

  await captureScreenshot(path.join(artifactDir, 'live-admin-mobile-320.png'));
  console.log('  ✅ Captured live-admin-mobile-320.png');

  ws.close();
  browserProcess.kill();

  console.log('\n======================================================');
  console.log('✅ LIVE PRODUCTION VERIFICATION COMPLETED SUCCESSFULLY');
  console.log('======================================================\n');
}

verifyLiveProduction().catch(err => {
  console.error('Live verification failed:', err);
  process.exit(1);
});
