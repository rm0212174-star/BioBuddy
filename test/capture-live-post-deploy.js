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
  console.log('📸 Capturing Live Post-Deploy Verification Screenshots...');
  const browserBin = findBrowserBinary();
  const cdpPort = 9229;
  const tmpProfile = path.join(__dirname, '../.tmp_browser_profile_live');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    'about:blank'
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

  if (!wsUrl) throw new Error('Could not connect to CDP');

  const WebSocket = require('ws');
  const ws = new WebSocket(wsUrl);
  await new Promise(r => ws.once('open', r));

  let reqId = 1;
  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = reqId++;
      const handler = (msg) => {
        const data = JSON.parse(msg);
        if (data.id === id) {
          ws.off('message', handler);
          if (data.error) reject(new Error(JSON.stringify(data.error)));
          else resolve(data.result);
        }
      };
      ws.on('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await send('Page.enable');
  await send('DOM.enable');

  // 1. Navigate to live production homepage
  console.log('Navigating to live production homepage...');
  await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
  await new Promise(r => setTimeout(r, 4000));

  // Desktop Homepage (1440x900)
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });
  await new Promise(r => setTimeout(r, 1000));
  const shot1 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-post-deploy-desktop-1440.png'), Buffer.from(shot1.data, 'base64'));
  console.log('  ✓ Desktop screenshot saved: live-post-deploy-desktop-1440.png');

  // Mobile Homepage (390x844)
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await new Promise(r => setTimeout(r, 1000));
  const shot2 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-post-deploy-mobile-390.png'), Buffer.from(shot2.data, 'base64'));
  console.log('  ✓ Mobile screenshot saved: live-post-deploy-mobile-390.png');

  // 2. Navigate to Leaderboard to verify genuine empty state live
  console.log('Navigating to live Leaderboard...');
  await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/#leaderboard' });
  await new Promise(r => setTimeout(r, 3000));

  // Mobile Leaderboard (390x844)
  const shot3 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-post-deploy-leaderboard-mobile-390.png'), Buffer.from(shot3.data, 'base64'));
  console.log('  ✓ Live mobile leaderboard screenshot saved: live-post-deploy-leaderboard-mobile-390.png');

  // Desktop Leaderboard (1440x900)
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });
  await new Promise(r => setTimeout(r, 1000));
  const shot4 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-post-deploy-leaderboard-desktop-1440.png'), Buffer.from(shot4.data, 'base64'));
  console.log('  ✓ Live desktop leaderboard screenshot saved: live-post-deploy-leaderboard-desktop-1440.png');

  ws.close();
  browserProcess.kill();
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  console.log('🎉 Live Visual QA screenshots captured successfully!');
}

capture().catch(err => {
  console.error('Error during capture:', err);
  process.exit(1);
});
