const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const CDP_PORT = 9411;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function pollRenderDeployment(maxTries = 36) {
  console.log('📡 Polling Render for deployment of commit f2f61d0...');
  for (let i = 1; i <= maxTries; i++) {
    try {
      const res = await fetch(`${LIVE_URL}/css/style.css?t=${Date.now()}`, { headers: { 'Cache-Control': 'no-cache' } });
      if (res.ok) {
        const css = await res.text();
        if (css.includes('2.65rem')) {
          console.log(`\n🎉 Render deployment confirmed live with 2.65rem search padding on attempt ${i}!`);
          return true;
        }
      }
    } catch (_) {}
    process.stdout.write(`Attempt ${i}/${maxTries}: Waiting for Render build & deploy...\r`);
    await sleep(10000);
  }
  throw new Error('Render deployment timed out');
}

async function runLiveVerification() {
  await pollRenderDeployment();
  await sleep(4000); // Allow server warmup

  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-live-search-'));
  let chrome = null;
  let ws = null;

  try {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const browserBinary = fs.existsSync(chromePath) ? chromePath : edgePath;

    console.log(`\n[LIVE-AUDIT] Launching headless browser: ${browserBinary}`);
    chrome = spawn(browserBinary, [
      `--remote-debugging-port=${CDP_PORT}`,
      '--headless=new',
      '--disable-extensions',
      '--disable-background-networking',
      `--user-data-dir=${tmpProfileDir}`,
      '--window-size=1440,900',
      'about:blank'
    ]);
    await sleep(2000);

    const listRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
    const list = await listRes.json();
    const pageTarget = list.find(t => t.type === 'page') || list[0];
    if (!pageTarget) throw new Error('No page target found');

    console.log(`[LIVE-AUDIT] Connecting CDP to page target: ${pageTarget.id}`);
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

    console.log(`[LIVE-AUDIT] Navigating to ${LIVE_URL}...`);
    await send('Page.navigate', { url: LIVE_URL });
    await sleep(4000);

    // Authenticate and open dashboard in night theme
    await send('Runtime.evaluate', {
      expression: `(() => {
        const splash = document.getElementById('appOpeningScreen');
        if (splash) splash.remove();
        const loader = document.getElementById('app-loading-screen') || document.getElementById('loader');
        if (loader) loader.style.display = 'none';
        if (document.body) document.body.classList.remove('loading');

        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        window.BioBuddyAuth.user = { id: 'live_test', email: 'test@biobuddy.edu', name: 'Dr. Scholar' };
        window.BioBuddyAuth.isAuthenticated = () => true;

        if (typeof switchView === 'function') switchView('dashboard');
        const loginView = document.getElementById('view-login');
        if (loginView) loginView.style.display = 'none';
        const dashView = document.getElementById('view-dashboard');
        if (dashView) dashView.style.display = 'block';

        // Enable night theme as seen in user screenshot
        document.documentElement.setAttribute('data-theme', 'night');
        document.body.setAttribute('data-theme', 'night');
        document.body.classList.add('night-theme');
      })()`,
      returnByValue: true
    });
    await sleep(1500);

    const liveViewports = [
      { name: 'mobile-390', width: 390, height: 844, mobile: true, dsf: 3 },
      { name: 'mobile-360', width: 360, height: 740, mobile: true, dsf: 3 },
      { name: 'mobile-320', width: 320, height: 600, mobile: true, dsf: 2 },
      { name: 'desktop-1440', width: 1440, height: 900, mobile: false, dsf: 2 }
    ];

    for (const vp of liveViewports) {
      console.log(`\n======================================================`);
      console.log(`🌐 Live Render Audit: ${vp.name} (${vp.width}x${vp.height})`);
      console.log(`======================================================`);

      await send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: vp.dsf,
        mobile: vp.mobile
      });
      await sleep(600);

      // Scroll to research search section
      await send('Runtime.evaluate', {
        expression: `(() => {
          const sec = document.querySelector('.research-search-section');
          if (sec) sec.scrollIntoView({ behavior: 'instant', block: 'center' });
        })()`
      });
      await sleep(400);

      const liveMeasure = await send('Runtime.evaluate', {
        expression: `(() => {
          const input = document.getElementById('researchInput');
          const icon = document.querySelector('.search-input-icon');
          const svg = icon ? icon.querySelector('svg') : null;
          if (!input || !icon) return { error: 'Not found' };

          const inputRect = input.getBoundingClientRect();
          const svgRect = svg ? svg.getBoundingClientRect() : icon.getBoundingClientRect();
          const inputStyles = window.getComputedStyle(input);

          const paddingLeft = parseFloat(inputStyles.paddingLeft);
          const textStartX = inputRect.left + paddingLeft;
          const iconRightX = svgRect.right;
          const clearance = textStartX - iconRightX;
          const doesOverlap = iconRightX > textStartX;

          return {
            inputWidth: Math.round(inputRect.width * 10) / 10,
            paddingLeft: Math.round(paddingLeft * 10) / 10,
            iconRightX: Math.round(iconRightX * 10) / 10,
            textStartX: Math.round(textStartX * 10) / 10,
            clearance: Math.round(clearance * 10) / 10,
            doesOverlap
          };
        })()`,
        returnByValue: true
      });

      const m = liveMeasure.result ? liveMeasure.result.value : liveMeasure;
      console.log(`- Input Width: ${m.inputWidth}px | Padding-Left: ${m.paddingLeft}px`);
      console.log(`- Icon Right Edge: ${m.iconRightX}px | Placeholder Text Start: ${m.textStartX}px`);
      console.log(`- Clearance: ${m.clearance}px (Positive clearance = zero overlap)`);
      console.log(`- Does Overlap: ${m.doesOverlap ? '❌ YES (OVERLAP)' : '✅ NO (CLEAN CLEARANCE)'}`);

      if (m.doesOverlap) {
        throw new Error(`Live Render has search overlap in ${vp.name}!`);
      }

      // Capture screenshot of live production search card
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      const filename = `live-search-fix-${vp.name}.png`;
      fs.writeFileSync(path.join(ARTIFACT_DIR, filename), Buffer.from(shot.data, 'base64'));
      console.log(`📸 Live Screenshot Captured: ${filename}`);
    }

    console.log(`\n🎉 ALL LIVE PRODUCTION VERIFICATIONS COMPLETED SUCCESSFULLY!`);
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

runLiveVerification().then(() => {
  process.exit(0);
}).catch(err => {
  console.error('❌ Live audit failed:', err);
  process.exit(1);
});
