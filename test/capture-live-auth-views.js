const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(edgePath) ? edgePath : chromePath;

const PROD_BASE = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACTS_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

async function runAuthProof() {
  console.log('🚀 Running Live Authenticated Views Proof on Render...');
  const cdpPort = 9255;
  const tmpProfile = path.join(__dirname, '../.tmp_test_profile_auth_proof');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  const proc = spawn(browserBin, [
    '--headless=new',
    '--remote-debugging-port=' + cdpPort,
    '--user-data-dir=' + tmpProfile,
    'about:blank'
  ]);
  
  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 200));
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

  const ws = new WebSocket(wsUrl);
  await new Promise(r => ws.onopen = r);

  let id = 1;
  const send = (m, p = {}) => new Promise((resolve, reject) => {
    const cur = id++;
    const h = (e) => {
      const data = JSON.parse(e.data);
      if (data.id === cur) {
        ws.removeEventListener('message', h);
        if (data.error) reject(data.error);
        else resolve(data.result);
      }
    };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: cur, method: m, params: p }));
  });

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });

  await send('Page.navigate', { url: PROD_BASE + '/?nocache=' + Date.now() });
  await new Promise(r => setTimeout(r, 3000));
  await send('Runtime.evaluate', {
    expression: `(() => {
      const s = document.getElementById('appOpeningScreen');
      if (s) s.remove();
      if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
      window.BioBuddyAuth.user = { id: 'test', email: 'scholar@biobuddy.edu', name: 'Dr. Scholar' };
      window.BioBuddyAuth.isAuthenticated = () => true;
      window.BioBuddyAuth.isEmailVerified = () => true;
      window.BioBuddyAuth.getUser = () => window.BioBuddyAuth.user;
      if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('night');
    })()`
  });

  const views = ['questionBank', 'examPrep', 'career', 'leaderboard'];
  for (const v of views) {
    await send('Runtime.evaluate', {
      expression: `if (typeof window.switchView === 'function') window.switchView('${v}');`
    });
    await new Promise(r => setTimeout(r, 1200));
    const ss = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS_DIR, `live-prod-v4-auth-${v.toLowerCase()}-dark-1440.png`), Buffer.from(ss.data, 'base64'));
    console.log(`Saved live-prod-v4-auth-${v.toLowerCase()}-dark-1440.png`);
  }

  proc.kill();
  process.exit(0);
}

runAuthProof().catch(console.error);
