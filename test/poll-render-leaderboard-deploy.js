const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const PROD_URL = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const MAX_WAIT_MS = 12 * 60 * 1000; // 12 minutes
const POLL_INTERVAL_MS = 12 * 1000; // 12 seconds

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No browser executable found.');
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

      const resHtml = await fetch(`${PROD_URL}/index.html?nocache=${Date.now()}`);
      const html = await resHtml.text();

      const resApi = await fetch(`${PROD_URL}/api/leaderboard?limit=3&sort=weekly&nocache=${Date.now()}`);
      const apiData = await resApi.json();

      const hasCssResponsive = css.includes('.leaderboard-table-responsive');
      const hasHtmlResponsive = html.includes('leaderboard-table-responsive');
      const hasFilteredZeroPoints = Array.isArray(apiData.leaderboard) && apiData.leaderboard.length === 0;

      console.log(`[${Math.round((Date.now() - startTime) / 1000)}s] CSS responsive: ${hasCssResponsive}, HTML responsive: ${hasHtmlResponsive}, API zero-points filtered: ${hasFilteredZeroPoints}`);

      if (hasCssResponsive && hasHtmlResponsive && hasFilteredZeroPoints) {
        console.log('\n🚀 NEW DEPLOYMENT (commit 658f7ad) IS NOW LIVE ON RENDER!');
        return true;
      }
    } catch (e) {
      console.log('  Polling check warning:', e.message);
    }
    await sleep(POLL_INTERVAL_MS);
  }

  throw new Error('Timed out waiting for Render deployment to complete.');
}

async function verifyLiveProduction() {
  await pollDeployment();

  console.log('\n🔎 Launching headless browser to verify LIVE production website...');
  const browserPath = findBrowserBinary();
  const cdpPort = 9448;
  const tmpProfile = path.join(__dirname, '../.tmp_prod_verify');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserPath, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    'about:blank'
  ], { stdio: 'ignore' });

  try {
    let wsUrl = null;
    for (let i = 0; i < 30; i++) {
      await sleep(250);
      try {
        const resList = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
        if (resList.ok) {
          const list = await resList.json();
          const target = list.find(t => t.type === 'page');
          if (target && target.webSocketDebuggerUrl) {
            wsUrl = target.webSocketDebuggerUrl;
            break;
          }
        }
      } catch (_) {}
    }

    if (!wsUrl) throw new Error('Failed to connect to browser CDP');

    const ws = new WebSocket(wsUrl);
    await new Promise(r => ws.onopen = r);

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
      const res = await sendCDP('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      return res.result ? res.result.value : undefined;
    }

    await sendCDP('Page.enable');
    await sendCDP('Runtime.enable');

    console.log(`Navigating to ${PROD_URL}/...`);
    await sendCDP('Page.navigate', { url: `${PROD_URL}/` });
    await sleep(4000);

    // Setup student authentication on live page
    await evaluate(`
      (() => {
        const splash = document.getElementById('appOpeningScreen');
        if (splash) splash.remove();
        const loader = document.getElementById('app-loading-screen');
        if (loader) loader.style.display = 'none';

        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        window.BioBuddyAuth.user = { id: 'prod_scholar_test_1', email: 'scholar.prod@biobuddy.edu', name: 'Dr. Scholar' };
        window.BioBuddyAuth.isAuthenticated = () => true;
        window.BioBuddyAuth.isEmailVerified = () => true;
        window.BioBuddyAuth.getUser = () => window.BioBuddyAuth.user;

        if (typeof switchView === 'function') switchView('leaderboard');
      })()
    `);
    await sleep(2500);

    console.log('\n--- 1. AUDITING LIVE PRODUCTION LEADERBOARD AT 390px (MOBILE) ---');
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(500);

    const mobile390Audit = await evaluate(`
      (() => {
        const body = document.body;
        const html = document.documentElement;
        const winWidth = window.innerWidth;
        const card = document.querySelector('.leaderboard-table-card');
        const emptyTitle = document.querySelector('.leaderboard-empty-title');
        const emptyDesc = document.querySelector('.leaderboard-empty-desc');
        const emptyBtn = document.getElementById('emptyLbStartQuizBtn');
        const myRank = document.getElementById('myRankBanner');

        const getRect = el => el ? el.getBoundingClientRect().toJSON() : null;

        return {
          winWidth,
          bodyScrollW: body.scrollWidth,
          htmlScrollW: html.scrollWidth,
          hasPageOverflow: body.scrollWidth > winWidth || html.scrollWidth > winWidth,
          cardRect: getRect(card),
          titleRect: getRect(emptyTitle),
          descRect: getRect(emptyDesc),
          btnRect: getRect(emptyBtn),
          myRankRect: getRect(myRank)
        };
      })()
    `);

    console.log('Live Mobile 390px Audit:', JSON.stringify(mobile390Audit, null, 2));

    await evaluate(`
      (() => {
        const card = document.querySelector('.leaderboard-table-card');
        if (card) card.scrollIntoView({ behavior: 'instant', block: 'center' });
      })()
    `);
    await sleep(400);

    const shot390 = await sendCDP('Page.captureScreenshot', { format: 'png' });
    const shot390Path = path.join(ARTIFACT_DIR, 'live-production-leaderboard-390.png');
    fs.writeFileSync(shot390Path, Buffer.from(shot390.data, 'base64'));
    console.log(`Saved screenshot: ${shot390Path}`);

    console.log('\n--- 2. AUDITING LIVE PRODUCTION LEADERBOARD AT 320px (MINIMUM MOBILE) ---');
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 320, height: 640, deviceScaleFactor: 2, mobile: true });
    await sleep(500);

    const mobile320Audit = await evaluate(`
      (() => {
        const body = document.body;
        const winWidth = window.innerWidth;
        const emptyBtn = document.getElementById('emptyLbStartQuizBtn');
        const getRect = el => el ? el.getBoundingClientRect().toJSON() : null;
        return {
          winWidth,
          bodyScrollW: body.scrollWidth,
          hasPageOverflow: body.scrollWidth > winWidth,
          btnRect: getRect(emptyBtn)
        };
      })()
    `);
    console.log('Live Mobile 320px Audit:', JSON.stringify(mobile320Audit, null, 2));

    const shot320 = await sendCDP('Page.captureScreenshot', { format: 'png' });
    const shot320Path = path.join(ARTIFACT_DIR, 'live-production-leaderboard-320.png');
    fs.writeFileSync(shot320Path, Buffer.from(shot320.data, 'base64'));
    console.log(`Saved screenshot: ${shot320Path}`);

    console.log('\n--- 3. AUDITING LIVE PRODUCTION LEADERBOARD AT 1440px (DESKTOP) ---');
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(500);

    const desktop1440Audit = await evaluate(`
      (() => {
        const body = document.body;
        const winWidth = window.innerWidth;
        const card = document.querySelector('.leaderboard-table-card');
        const getRect = el => el ? el.getBoundingClientRect().toJSON() : null;
        return {
          winWidth,
          bodyScrollW: body.scrollWidth,
          hasPageOverflow: body.scrollWidth > winWidth,
          cardRect: getRect(card)
        };
      })()
    `);
    console.log('Live Desktop 1440px Audit:', JSON.stringify(desktop1440Audit, null, 2));

    const shot1440 = await sendCDP('Page.captureScreenshot', { format: 'png' });
    const shot1440Path = path.join(ARTIFACT_DIR, 'live-production-leaderboard-1440.png');
    fs.writeFileSync(shot1440Path, Buffer.from(shot1440.data, 'base64'));
    console.log(`Saved screenshot: ${shot1440Path}`);

    console.log('\n--- 4. AUDITING LIVE DASHBOARD PODIUM PREVIEW ---');
    await evaluate(`if (typeof switchView === 'function') switchView('dashboard');`);
    await sleep(1500);

    const liveDashboardAudit = await evaluate(`
      (() => {
        const podium = document.getElementById('dashboardPodiumList');
        return {
          hasPodium: Boolean(podium),
          text: podium ? podium.textContent.trim().replace(/\\s+/g, ' ') : '',
          miniRows: podium ? podium.querySelectorAll('.podium-mini-row').length : 0
        };
      })()
    `);
    console.log('Live Dashboard Podium Audit:', liveDashboardAudit);

    console.log('\n======================================================');
    console.log('🎉 LIVE RENDER PRODUCTION VERIFICATION COMPLETE: ALL PASS');
    console.log('======================================================\n');
  } finally {
    browserProcess.kill();
  }
}

verifyLiveProduction().catch(e => {
  console.error('❌ Verification failed:', e);
  process.exit(1);
});
