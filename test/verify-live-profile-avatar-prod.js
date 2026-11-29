const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const WebSocket = require('ws');

const PROD_URL = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const CDP_PORT = 9448;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function verifyLive() {
  console.log('=== VERIFYING LIVE PRODUCTION BIOBUDDY SITE ===\n');

  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const browserBin = fs.existsSync(chromePath) ? chromePath : edgePath;
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-live-verify-'));

  const chromeProc = spawn(browserBin, [
    `--remote-debugging-port=${CDP_PORT}`,
    '--headless=new',
    '--disable-extensions',
    `--user-data-dir=${tmpDir}`,
    '--window-size=1440,900',
    'about:blank'
  ]);

  await sleep(2500);
  const listRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
  const list = await listRes.json();
  const pageTarget = list.find(t => t.type === 'page') || list[0];
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.on('open', resolve);
    ws.on('error', reject);
  });

  let msgId = 1;
  const cdpSend = (m, p = {}) => new Promise((resolve, reject) => {
    const cur = msgId++;
    const timer = setTimeout(() => reject(new Error(`CDP Timeout: ${m}`)), 20000);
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

  await cdpSend('Page.enable');
  await cdpSend('Runtime.enable');
  await cdpSend('DOM.enable');

  console.log(`Navigating to ${PROD_URL}/...`);
  await cdpSend('Page.navigate', { url: `${PROD_URL}/` });
  await sleep(4000);

  // 1. Desktop Profile Viewport (1440x900)
  console.log('[Desktop] Capturing live desktop student profile view...');
  await cdpSend('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });
  await sleep(1000);

  await cdpSend('Runtime.evaluate', {
    expression: `(() => {
      const splash = document.getElementById('appOpeningScreen');
      if (splash) splash.remove();
      const loader = document.getElementById('app-loading-screen') || document.getElementById('loader');
      if (loader) loader.style.display = 'none';
      if (document.body) document.body.classList.remove('loading');
      if (typeof switchView === 'function') switchView('profile');
    })()`
  });
  await sleep(2000);

  const shotDesktop = await cdpSend('Page.captureScreenshot', { format: 'png' });
  const desktopPath = path.join(ARTIFACT_DIR, 'live-production-profile-desktop-1440.png');
  fs.writeFileSync(desktopPath, Buffer.from(shotDesktop.data, 'base64'));
  console.log(`  ✓ Saved: ${desktopPath}`);

  // 2. Mobile Profile Viewport (390x844)
  console.log('[Mobile] Capturing live mobile student profile view...');
  await cdpSend('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 3,
    mobile: true
  });
  await sleep(1500);

  const shotMobile = await cdpSend('Page.captureScreenshot', { format: 'png' });
  const mobilePath = path.join(ARTIFACT_DIR, 'live-production-profile-mobile-390.png');
  fs.writeFileSync(mobilePath, Buffer.from(shotMobile.data, 'base64'));
  console.log(`  ✓ Saved: ${mobilePath}`);

  // 3. Verify Admin UI components in live code
  const codeCheck = await cdpSend('Runtime.evaluate', {
    expression: `(() => {
      return {
        hasBioBuddyAuth: Boolean(window.BioBuddyAuth),
        hasUploadAvatarMethod: Boolean(window.BioBuddyAuth && typeof window.BioBuddyAuth.uploadAvatar === 'function'),
        hasRemoveAvatarMethod: Boolean(window.BioBuddyAuth && typeof window.BioBuddyAuth.removeAvatar === 'function'),
        hasAdminModule: Boolean(window.BioBuddyAdmin),
        hasProfileAvatarBig: Boolean(document.getElementById('profileAvatarBig')),
        hasUploadBtn: Boolean(document.getElementById('btnUploadPhoto')),
        hasRemoveBtn: Boolean(document.getElementById('btnRemovePhoto')),
        hasTopbarAvatar: Boolean(document.getElementById('topbarAvatar'))
      };
    })()`,
    returnByValue: true
  });

  const checkData = codeCheck.result ? codeCheck.result.value : codeCheck;
  console.log('\nLive Production Component Verification:');
  console.log(JSON.stringify(checkData, null, 2));

  if (!checkData.hasUploadAvatarMethod || !checkData.hasRemoveAvatarMethod || !checkData.hasUploadBtn) {
    throw new Error('Component verification failed on live site!');
  }

  // Cleanup
  ws.close();
  chromeProc.kill();
  await sleep(500);
  try {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  } catch (_) {}

  console.log('\n=== LIVE PRODUCTION AUDIT PASSED WITH 100% SUCCESS ===\n');
}

verifyLive().then(() => {
  process.exit(0);
}).catch(err => {
  console.error('\n❌ Live verification failed:', err);
  process.exit(1);
});
