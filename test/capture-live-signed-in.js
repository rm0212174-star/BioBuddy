const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const CDP_PORT = 9488;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-live-sidebar-'));
  let chrome = null;
  let ws = null;

  try {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const browserBinary = fs.existsSync(chromePath) ? chromePath : edgePath;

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

    ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.on('open', resolve);
      ws.on('error', reject);
    });

    let id = 1;
    const send = (m, p = {}) => new Promise((resolve, reject) => {
      const cur = id++;
      const timer = setTimeout(() => reject(new Error(`Timeout: ${m}`)), 20000);
      const listener = (msg) => {
        const parsed = JSON.parse(msg);
        if (parsed.id === cur) {
          clearTimeout(timer);
          ws.removeListener('message', listener);
          if (parsed.error) reject(new Error(JSON.stringify(parsed.error)));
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

    await send('Page.navigate', { url: LIVE_URL });
    await sleep(4000);

    // Set signed-in state as "Developer"
    await evalJs(`
      (() => {
        const splash = document.getElementById('appOpeningScreen');
        if (splash) splash.remove();
        const loader = document.getElementById('app-loading-screen') || document.getElementById('loader');
        if (loader) loader.style.display = 'none';

        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        const devUser = { id: 'dev_user', email: 'developer@biobuddy.edu', user_metadata: { full_name: 'Developer' } };
        window.BioBuddyAuth.user = devUser;
        window.BioBuddyAuth.getUser = () => devUser;
        window.BioBuddyAuth.isAuthenticated = () => true;
        window.BioBuddyAuth.isEmailVerified = () => true;

        const authBtn = document.getElementById('topbarAuthBtn');
        const userControl = document.getElementById('topbarUserControl');
        const userName = document.getElementById('topbarUserName');
        if (authBtn) authBtn.style.setProperty('display', 'none', 'important');
        if (userControl) userControl.style.setProperty('display', 'inline-flex', 'important');
        if (userName) userName.textContent = 'Developer';

        if (typeof switchView === 'function') switchView('dashboard');
      })()
    `);
    await sleep(400);

    // 1. Capture signed-in 390px mobile dashboard header
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(400);

    let shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-dashboard-signed-in-390.png'), Buffer.from(shot.data, 'base64'));
    console.log('Saved live-dashboard-signed-in-390.png');

    // 2. Open hamburger menu to show Developer + Sign Out button in sidebar footer
    await evalJs(`
      const btn = document.getElementById('mobileMenuBtn');
      if (btn) btn.click();
    `);
    await sleep(500);

    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-sidebar-signed-in-390.png'), Buffer.from(shot.data, 'base64'));
    console.log('Saved live-sidebar-signed-in-390.png');

    console.log('Done capturing signed-in live states!');
  } finally {
    if (ws) try { ws.close(); } catch (_) {}
    if (chrome) try { chrome.kill('SIGKILL'); } catch (_) {}
    try { fs.rmSync(tmpProfileDir, { recursive: true, force: true }); } catch (_) {}
  }
}

run();
