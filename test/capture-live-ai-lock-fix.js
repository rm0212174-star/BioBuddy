const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function capture() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const cdpPort = 3996;

  const chromeProc = spawn(chromePath, [
    `--remote-debugging-port=${cdpPort}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--user-data-dir=' + path.join(__dirname, '../.tmp_chrome_ai_fix')
  ]);

  let ws = null;
  let id = 1;

  function sendCdp(method, params = {}) {
    return new Promise((res, rej) => {
      const msgId = id++;
      const handler = (data) => {
        const msg = JSON.parse(data.toString());
        if (msg.id === msgId) {
          ws.off('message', handler);
          if (msg.error) rej(new Error(msg.error.message));
          else res(msg.result);
        }
      };
      ws.on('message', handler);
      ws.send(JSON.stringify({ id: msgId, method, params }));
    });
  }

  try {
    await sleep(1500);
    const targets = await new Promise((res, rej) => {
      http.get(`http://127.0.0.1:${cdpPort}/json`, r => {
        let d = '';
        r.on('data', c => d += c);
        r.on('end', () => res(JSON.parse(d)));
      }).on('error', rej);
    });

    const pageTarget = targets.find(t => t.type === 'page') || targets[0];
    const WebSocket = require('ws');
    ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise(r => ws.on('open', r));

    await sendCdp('Page.enable');
    await sendCdp('Runtime.enable');
    await sendCdp('DOM.enable');

    console.log(`Navigating to ${LIVE_URL}...`);
    await sendCdp('Page.navigate', { url: LIVE_URL });
    await sleep(3500);

    // Switch to Ask AI
    await sendCdp('Runtime.evaluate', {
      expression: `(() => {
        if (window.BioBuddyAuth) window.BioBuddyAuth.isAuthenticated = () => true;
        if (window.switchView) window.switchView('askAi');
        const view = document.getElementById('view-ask-ai');
        if (view) view.style.display = 'flex';
      })()`
    });
    await sleep(500);

    // 1. Mobile 390px
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 3,
      mobile: true
    });
    await sendCdp('Runtime.evaluate', { expression: `window.dispatchEvent(new Event('resize'));` });
    await sleep(400);

    const ssMobile = await sendCdp('Page.captureScreenshot', { format: 'png' });
    const mobPath = path.join(ARTIFACT_DIR, 'live-verified-ask-ai-mobile-lock-fixed.png');
    fs.writeFileSync(mobPath, Buffer.from(ssMobile.data, 'base64'));
    console.log(`Saved: ${mobPath}`);

    // 2. Desktop 1440px
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });
    await sendCdp('Runtime.evaluate', { expression: `window.dispatchEvent(new Event('resize'));` });
    await sleep(400);

    const ssDesktop = await sendCdp('Page.captureScreenshot', { format: 'png' });
    const deskPath = path.join(ARTIFACT_DIR, 'live-verified-ask-ai-desktop-lock-fixed.png');
    fs.writeFileSync(deskPath, Buffer.from(ssDesktop.data, 'base64'));
    console.log(`Saved: ${deskPath}`);

    console.log('Screenshots captured successfully.');
  } finally {
    if (ws) ws.close();
    chromeProc.kill('SIGKILL');
  }
}

capture().catch(console.error);
