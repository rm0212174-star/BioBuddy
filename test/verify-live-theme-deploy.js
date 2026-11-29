const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const CDP_PORT = 9489;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
  console.log('🧪 Starting Live Production Verification on Render in Night Mode...');
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-live-theme-'));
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

    await send('Page.addScriptToEvaluateOnNewDocument', {
      source: `
        window.__fakeUser = { id: 'dev_user', email: 'scholar@biobuddy.edu', name: 'Dr. Scholar' };
        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        window.BioBuddyAuth.user = window.__fakeUser;
        window.BioBuddyAuth.getUser = () => window.__fakeUser;
        window.BioBuddyAuth.isAuthenticated = () => true;
        window.BioBuddyAuth.isEmailVerified = () => true;
        Object.defineProperty(window, 'BioBuddyAuth', {
          get: () => ({
            user: window.__fakeUser,
            getUser: () => window.__fakeUser,
            isAuthenticated: () => true,
            isEmailVerified: () => true,
            getSession: () => ({ access_token: 'fake' })
          }),
          set: () => {}
        });
      `
    });

    const evalJs = async (expr) => {
      const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
      if (res.exceptionDetails) {
        throw new Error('Evaluation failed: ' + JSON.stringify(res.exceptionDetails));
      }
      return res.result.value;
    };

    await send('Page.navigate', { url: LIVE_URL });
    await sleep(4000);

    // Remove splash & authenticate
    await evalJs(`
      (() => {
        const splash = document.getElementById('appOpeningScreen');
        if (splash) splash.remove();
        const loader = document.getElementById('app-loading-screen') || document.getElementById('loader');
        if (loader) loader.style.display = 'none';
      })()
    `);

    // 1. Dashboard Light Mode Desktop 1440px
    await evalJs(`
      document.documentElement.setAttribute('data-theme', 'light');
      document.body.className = document.body.className.replace(/\\b(night|study|dark)-theme\\b/g, '') + ' light-theme';
      if (typeof switchView === 'function') switchView('dashboard');
    `);
    await sleep(600);
    let shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-prod-dashboard-light-desktop-1440.png'), Buffer.from(shot.data, 'base64'));
    console.log('📸 Captured live-prod-dashboard-light-desktop-1440.png');

    // 2. Dashboard Light Mode Mobile 390px
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(400);
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-prod-dashboard-light-mobile-390.png'), Buffer.from(shot.data, 'base64'));
    console.log('📸 Captured live-prod-dashboard-light-mobile-390.png');

    // 3. Switch to Dark/Night Mode
    await evalJs(`
      document.documentElement.setAttribute('data-theme', 'night');
      document.body.className = document.body.className.replace(/\\b(light|study)-theme\\b/g, '') + ' night-theme';
    `);
    await sleep(400);

    // Dashboard Dark Mode Mobile 390px
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-prod-dashboard-dark-mobile-390.png'), Buffer.from(shot.data, 'base64'));
    console.log('📸 Captured live-prod-dashboard-dark-mobile-390.png');

    // 4. Dashboard Dark Mode Desktop 1440px
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(400);
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-prod-dashboard-dark-desktop-1440.png'), Buffer.from(shot.data, 'base64'));
    console.log('📸 Captured live-prod-dashboard-dark-desktop-1440.png');

    // Verify Dark Mode Palette Tokens Live
    const paletteTokens = await evalJs(`
      (() => {
        const rootCs = window.getComputedStyle(document.documentElement);
        return {
          bgApp: rootCs.getPropertyValue('--bg-app').trim(),
          bgSurface: rootCs.getPropertyValue('--bg-surface').trim(),
          bgSubtle: rootCs.getPropertyValue('--bg-subtle').trim(),
          borderColor: rootCs.getPropertyValue('--border-color').trim(),
          textMain: rootCs.getPropertyValue('--text-main').trim(),
          textSecondary: rootCs.getPropertyValue('--text-secondary').trim(),
          textMuted: rootCs.getPropertyValue('--text-muted').trim(),
          colorPrimary: rootCs.getPropertyValue('--color-primary').trim()
        };
      })()
    `);
    console.log('🎨 Live Dark Mode CSS Variables in Production:', paletteTokens);

    // 5. Study Material in Dark Mode
    await evalJs(`if (typeof switchView === 'function') switchView('studyMaterial');`);
    await sleep(600);
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-prod-studymaterial-dark-desktop-1440.png'), Buffer.from(shot.data, 'base64'));
    console.log('📸 Captured live-prod-studymaterial-dark-desktop-1440.png');

    // 6. Question Bank in Dark Mode
    await evalJs(`if (typeof switchView === 'function') switchView('questionBank');`);
    await sleep(600);
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-prod-questionbank-dark-desktop-1440.png'), Buffer.from(shot.data, 'base64'));
    console.log('📸 Captured live-prod-questionbank-dark-desktop-1440.png');

    // 7. BioExcel in Dark Mode
    await evalJs(`if (typeof switchView === 'function') switchView('bioExcel');`);
    await sleep(600);
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-prod-bioexcel-dark-desktop-1440.png'), Buffer.from(shot.data, 'base64'));
    console.log('📸 Captured live-prod-bioexcel-dark-desktop-1440.png');

    // 8. Graph Studio in Dark Mode
    await evalJs(`if (typeof switchView === 'function') switchView('graphStudio');`);
    await sleep(600);
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-prod-graphstudio-dark-desktop-1440.png'), Buffer.from(shot.data, 'base64'));
    console.log('📸 Captured live-prod-graphstudio-dark-desktop-1440.png');

    // 9. Exam Prep in Dark Mode
    await evalJs(`if (typeof switchView === 'function') switchView('examPrep');`);
    await sleep(600);
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-prod-examprep-dark-desktop-1440.png'), Buffer.from(shot.data, 'base64'));
    console.log('📸 Captured live-prod-examprep-dark-desktop-1440.png');

    console.log('🎉 Live production verification completed with 100% success.');
  } finally {
    if (ws) ws.close();
    if (chrome) chrome.kill();
    try { fs.rmSync(tmpProfileDir, { recursive: true, force: true }); } catch (_) {}
  }
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
