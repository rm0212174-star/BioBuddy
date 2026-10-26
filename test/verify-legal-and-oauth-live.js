const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

async function testLive() {
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verify-live-legal-'));
  const browserBinary = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const chrome = spawn(browserBinary, [
    '--remote-debugging-port=9495',
    '--headless=new',
    '--disable-extensions',
    '--user-data-dir=' + tmpProfileDir,
    '--window-size=1440,900',
    'about:blank'
  ]);

  try {
    await new Promise(r => setTimeout(r, 2000));
    const listRes = await fetch('http://127.0.0.1:9495/json/list');
    const list = await listRes.json();
    const targetPage = list.find(t => t.type === 'page') || list[0];
    const ws = new WebSocket(targetPage.webSocketDebuggerUrl);
    await new Promise(r => ws.on('open', r));

    let id = 1;
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const cur = id++;
      const onMsg = (data) => {
        const msg = JSON.parse(data);
        if (msg.id === cur) {
          ws.off('message', onMsg);
          if (msg.error) reject(msg.error);
          else resolve(msg.result);
        }
      };
      ws.on('message', onMsg);
      ws.send(JSON.stringify({ id: cur, method, params }));
    });

    async function navigateAndWait(url, waitTime = 3000) {
      await send('Page.navigate', { url });
      await new Promise(r => setTimeout(r, waitTime));
      for (let i = 0; i < 10; i++) {
        const state = await send('Runtime.evaluate', {
          expression: 'document.readyState',
          returnByValue: true
        });
        if (state.result.value === 'complete') break;
        await new Promise(r => setTimeout(r, 500));
      }
    }

    await send('Page.enable');
    await send('Runtime.enable');

    // 1. Verify /privacy
    await navigateAndWait('https://biobuddy-2wq3.onrender.com/privacy', 3000);
    const privacyCheck = await send('Runtime.evaluate', {
      expression: 'JSON.stringify({ title: document.title, heading: document.querySelector("h1")?.innerText })',
      returnByValue: true
    });
    console.log('Live Privacy page:', JSON.parse(privacyCheck.result.value));

    // 2. Verify /terms
    await navigateAndWait('https://biobuddy-2wq3.onrender.com/terms', 3000);
    const termsCheck = await send('Runtime.evaluate', {
      expression: 'JSON.stringify({ title: document.title, heading: document.querySelector("h1")?.innerText })',
      returnByValue: true
    });
    console.log('Live Terms page:', JSON.parse(termsCheck.result.value));

    // 3. Verify /#login view
    await navigateAndWait('https://biobuddy-2wq3.onrender.com/#login', 4000);
    const loginCheck = await send('Runtime.evaluate', {
      expression: 'JSON.stringify({ hasLegalLinks: Boolean(document.querySelector(".auth-legal-links")), legalText: document.querySelector(".auth-legal-links")?.innerText, googleBtnCount: document.querySelectorAll("#authGoogleBtn").length })',
      returnByValue: true
    });
    console.log('Live Login view:', JSON.parse(loginCheck.result.value));

    // 4. Capture screenshot of live login view showing legal links and single button
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    const shotPath = path.join(ARTIFACT_DIR, 'live-prod-login-with-legal-links.png');
    fs.writeFileSync(shotPath, Buffer.from(shot.data, 'base64'));
    console.log('Saved screenshot to:', shotPath);

    ws.close();
  } finally {
    chrome.kill();
    try { fs.rmSync(tmpProfileDir, { recursive: true, force: true }); } catch (_) {}
  }
}
testLive().catch(console.error);
