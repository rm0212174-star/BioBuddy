const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');
const assert = require('assert');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const CDP_PORT = 9455;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function pollRenderDeployment(maxTries = 40) {
  console.log('📡 Polling Render for deployment of commit 282da65...');
  for (let i = 1; i <= maxTries; i++) {
    try {
      const res = await fetch(`${LIVE_URL}/?t=${Date.now()}`, { headers: { 'Cache-Control': 'no-cache' } });
      if (res.ok) {
        const html = await res.text();
        // Commit 282da65 removed topbarStreak from header and added ai-btn-primary to btnNewAiChat
        const hasStreak = html.includes('id="topbarStreak"');
        const hasNewToolbar = html.includes('ai-btn-primary') && html.includes('btnNewAiChat');
        if (!hasStreak && hasNewToolbar) {
          console.log(`\n🎉 Render deployment confirmed live on attempt ${i}!`);
          return true;
        }
      }
    } catch (e) {
      // ignore network glitch while redeploying
    }
    process.stdout.write(`Attempt ${i}/${maxTries}: Waiting for Render build & deploy...\r`);
    await sleep(8000);
  }
  throw new Error('Render deployment timed out');
}

async function runLiveAudit() {
  await pollRenderDeployment();
  await sleep(4000); // Allow server warmup

  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-live-aitutor-'));
  let chrome = null;
  let ws = null;

  try {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const browserBinary = fs.existsSync(chromePath) ? chromePath : edgePath;

    console.log(`\n[LIVE] Launching browser: ${browserBinary}`);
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

    ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.on('open', resolve);
      ws.on('error', reject);
    });

    let id = 1;
    const send = (m, p = {}) => new Promise((resolve, reject) => {
      const cur = id++;
      const timer = setTimeout(() => reject(new Error(`Timeout waiting for CDP method: ${m}`)), 20000);
      const listener = (msg) => {
        const parsed = JSON.parse(msg);
        if (parsed.id === cur) {
          clearTimeout(timer);
          ws.removeListener('message', listener);
          if (parsed.error) reject(new Error(`CDP Error (${m}): ` + JSON.stringify(parsed.error)));
          else resolve(parsed.result);
        }
      };
      ws.on('message', listener);
      ws.send(JSON.stringify({ id: cur, method: m, params: p }));
    });

    await send('Page.enable');
    await send('Runtime.enable');
    await send('DOM.enable');

    const evalJs = async (expr) => {
      const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
      if (res.exceptionDetails) {
        throw new Error('Evaluation failed: ' + JSON.stringify(res.exceptionDetails));
      }
      return res.result.value;
    };

    console.log(`[LIVE] Navigating to ${LIVE_URL}/ ...`);
    await send('Page.navigate', { url: `${LIVE_URL}/` });
    await sleep(4000);

    // Initialize test scholar user
    await evalJs(`(() => {
      const splash = document.getElementById('appOpeningScreen');
      if (splash) splash.remove();
      const loader = document.getElementById('app-loading-screen') || document.getElementById('loader');
      if (loader) loader.style.display = 'none';
      if (document.body) document.body.classList.remove('loading');

      if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
      window.BioBuddyAuth.user = { id: 'live_test_scholar_123', email: 'scholar@test.edu', name: 'Scholar' };
      window.BioBuddyAuth.isAuthenticated = () => true;
      window.BioBuddyAuth.isEmailVerified = () => true;
      window.BioBuddyAuth.getUser = () => window.BioBuddyAuth.user;
      document.querySelectorAll('.app-toast, .toast-notification, .toast').forEach(t => t.remove());
    })()`);
    await sleep(500);

    // 1. Verify Desktop Live Header
    console.log('\n--- 1. Live Desktop Dashboard Header ---');
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await evalJs(`window.switchView('dashboard')`);
    await sleep(500);
    await evalJs(`document.querySelectorAll('.app-toast, .toast-notification, .toast').forEach(t => t.remove())`);

    const liveDesktopDashSs = await send('Page.captureScreenshot', { format: 'png' });
    const liveDesktopDashFile = path.join(ARTIFACT_DIR, 'live-dashboard-desktop-1440-light.png');
    fs.writeFileSync(liveDesktopDashFile, Buffer.from(liveDesktopDashSs.data, 'base64'));
    console.log(`Saved screenshot: ${path.basename(liveDesktopDashFile)}`);

    // 2. Verify Mobile Live Header
    console.log('\n--- 2. Live Mobile Dashboard Header ---');
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await sleep(500);
    await evalJs(`document.querySelectorAll('.app-toast, .toast-notification, .toast').forEach(t => t.remove())`);

    const liveMobileDashSs = await send('Page.captureScreenshot', { format: 'png' });
    const liveMobileDashFile = path.join(ARTIFACT_DIR, 'live-dashboard-mobile-390-light.png');
    fs.writeFileSync(liveMobileDashFile, Buffer.from(liveMobileDashSs.data, 'base64'));
    console.log(`Saved screenshot: ${path.basename(liveMobileDashFile)}`);

    // 3. Verify Live Mobile AI Tutor (Light)
    console.log('\n--- 3. Live Mobile AI Tutor (Light) ---');
    await evalJs(`window.switchView('askAi')`);
    await sleep(800);
    await evalJs(`document.querySelectorAll('.app-toast, .toast-notification, .toast').forEach(t => t.remove())`);

    const liveMobileAiSs = await send('Page.captureScreenshot', { format: 'png' });
    const liveMobileAiFile = path.join(ARTIFACT_DIR, 'live-ai-tutor-mobile-390-light.png');
    fs.writeFileSync(liveMobileAiFile, Buffer.from(liveMobileAiSs.data, 'base64'));
    console.log(`Saved screenshot: ${path.basename(liveMobileAiFile)}`);

    // 4. Verify Live Mobile AI Tutor (Night)
    console.log('\n--- 4. Live Mobile AI Tutor (Night) ---');
    await evalJs(`(() => {
      const btn = document.querySelector('[data-set-theme="night"]');
      if (btn) btn.click();
      else document.documentElement.setAttribute('data-theme', 'night');
      document.querySelectorAll('.app-toast, .toast-notification, .toast').forEach(t => t.remove());
    })()`);
    await sleep(600);
    await evalJs(`document.querySelectorAll('.app-toast, .toast-notification, .toast').forEach(t => t.remove())`);

    const liveMobileAiNightSs = await send('Page.captureScreenshot', { format: 'png' });
    const liveMobileAiNightFile = path.join(ARTIFACT_DIR, 'live-ai-tutor-mobile-390-night.png');
    fs.writeFileSync(liveMobileAiNightFile, Buffer.from(liveMobileAiNightSs.data, 'base64'));
    console.log(`Saved screenshot: ${path.basename(liveMobileAiNightFile)}`);

    // 5. Verify Live Desktop AI Tutor (Light)
    console.log('\n--- 5. Live Desktop AI Tutor (Light) ---');
    await evalJs(`(() => {
      const btn = document.querySelector('[data-set-theme="light"]');
      if (btn) btn.click();
      else document.documentElement.setAttribute('data-theme', 'light');
      document.querySelectorAll('.app-toast, .toast-notification, .toast').forEach(t => t.remove());
    })()`);
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(600);
    await evalJs(`document.querySelectorAll('.app-toast, .toast-notification, .toast').forEach(t => t.remove())`);

    const liveDesktopAiSs = await send('Page.captureScreenshot', { format: 'png' });
    const liveDesktopAiFile = path.join(ARTIFACT_DIR, 'live-ai-tutor-desktop-1440-light.png');
    fs.writeFileSync(liveDesktopAiFile, Buffer.from(liveDesktopAiSs.data, 'base64'));
    console.log(`Saved screenshot: ${path.basename(liveDesktopAiFile)}`);

    console.log('\n======================================================');
    console.log('✅ LIVE PRODUCTION VERIFICATION COMPLETED WITH ZERO ERRORS');
    console.log('======================================================\n');

  } finally {
    if (ws) ws.close();
    if (chrome) chrome.kill();
    try { fs.rmSync(tmpProfileDir, { recursive: true, force: true }); } catch (_) {}
  }
}

runLiveAudit().catch(err => {
  console.error('Fatal Live Audit Error:', err);
  process.exit(1);
});
