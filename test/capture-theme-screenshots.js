const { server } = require('../server.js');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No browser executable found.');
}

async function capture() {
  console.log('📸 Capturing High-Resolution Verification Screenshots for Themes...');
  await new Promise(r => server.listen(4003, '0.0.0.0', r));
  const browserBin = findBrowserBinary();
  const cdpPort = 9228;
  const tmpProfile = path.join(__dirname, '../.tmp_browser_profile_shots');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    'http://127.0.0.1:4003/'
  ], { stdio: 'ignore' });

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 300));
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

  if (!wsUrl) throw new Error('Could not connect to browser CDP');

  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let nextId = 1;
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = nextId++;
    const handler = (e) => {
      const m = JSON.parse(e.data);
      if (m.id === id) {
        ws.removeEventListener('message', handler);
        if (m.error) reject(new Error(m.error.message));
        else resolve(m.result);
      }
    };
    ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id, method, params }));
  });

  await send('Page.enable');
  await send('Runtime.enable');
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
  await new Promise(r => setTimeout(r, 1200));

  // Authenticate & remove splash
  await send('Runtime.evaluate', {
    expression: `(() => {
      const splash = document.getElementById('appOpeningScreen');
      if (splash) splash.remove();
      if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
      window.BioBuddyAuth.user = { id: 'test', email: 'test@biobuddy.edu', name: 'Dr. Scholar' };
      window.BioBuddyAuth.isAuthenticated = () => true;
      window.BioBuddyAuth.isEmailVerified = () => true;
      window.BioBuddyAuth.getUser = () => window.BioBuddyAuth.user;
    })()`
  });

  const targets = [
    { view: 'bioExcel', theme: 'light', width: 1440, height: 900, name: 'bioexcel-light-desktop-1440.png' },
    { view: 'bioExcel', theme: 'study', width: 1440, height: 900, name: 'bioexcel-study-desktop-1440.png' },
    { view: 'bioExcel', theme: 'night', width: 1440, height: 900, name: 'bioexcel-night-desktop-1440.png' },
    { view: 'bioExcel', theme: 'night', width: 390, height: 844, name: 'bioexcel-night-mobile-390.png' },
    { view: 'graphStudio', theme: 'night', width: 1440, height: 900, name: 'graphstudio-night-desktop-1440.png' },
    { view: 'sequenceLab', theme: 'night', width: 1440, height: 900, name: 'sequencelab-night-desktop-1440.png' },
    { view: 'examPrep', theme: 'night', width: 1440, height: 900, name: 'examprep-night-desktop-1440.png' },
    { view: 'examPrep', theme: 'study', width: 1440, height: 900, name: 'examprep-study-desktop-1440.png' },
    { view: 'career', theme: 'night', width: 1440, height: 900, name: 'career-night-desktop-1440.png' },
    { view: 'leaderboard', theme: 'night', width: 1440, height: 900, name: 'leaderboard-night-desktop-1440.png' }
  ];

  for (const t of targets) {
    await send('Emulation.setDeviceMetricsOverride', {
      width: t.width,
      height: t.height,
      deviceScaleFactor: 1,
      mobile: t.width <= 500
    });

    await send('Runtime.evaluate', {
      expression: `(() => {
        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        window.BioBuddyAuth.user = { id: 'dev_user', email: 'scholar@biobuddy.edu', name: 'Dr. Scholar' };
        window.BioBuddyAuth.isAuthenticated = () => true;
        window.BioBuddyAuth.isEmailVerified = () => true;
        window.BioBuddyAuth.getUser = () => window.BioBuddyAuth.user;

        document.documentElement.setAttribute('data-theme', '${t.theme}');
        if (typeof window.switchView === 'function') window.switchView('${t.view}');
      })()`
    });

    await new Promise(r => setTimeout(r, 600));

    const shot = await send('Page.captureScreenshot', { format: 'png' });
    const filePath = path.join(ARTIFACT_DIR, t.name);
    fs.writeFileSync(filePath, Buffer.from(shot.data, 'base64'));
    console.log(`  📸 Saved screenshot: ${t.name} (${t.view} - ${t.theme} - ${t.width}px)`);
  }

  ws.close();
  browserProcess.kill();
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  server.close();
  console.log('✅ All screenshots saved successfully.');
  process.exit(0);
}

capture().catch(err => {
  console.error(err);
  process.exit(1);
});
