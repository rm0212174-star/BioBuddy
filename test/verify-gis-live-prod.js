const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const CDP_PORT = 9485;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-gis-live-'));
  let chrome = null;
  let ws = null;
  const consoleMessages = [];

  try {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const browserBinary = fs.existsSync(chromePath) ? chromePath : edgePath;

    console.log(`[Live Prod GIS Test] Launching Chrome: ${browserBinary}`);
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
    if (!pageTarget) throw new Error('No page target found in Chrome CDP');

    console.log(`[Live Prod GIS Test] Connecting WebSocket to page: ${pageTarget.id}`);
    ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.on('open', resolve);
      ws.on('error', reject);
    });

    let msgId = 1;
    const send = (m, p = {}) => new Promise((resolve, reject) => {
      const cur = msgId++;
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

    // Capture console events
    ws.on('message', d => {
      try {
        const msg = JSON.parse(d);
        if (msg.method === 'Runtime.consoleAPICalled') {
          const text = msg.params.args.map(a => a.value || a.description || '').join(' ');
          consoleMessages.push({ type: msg.params.type, text });
        }
      } catch (_) {}
    });

    await send('Runtime.enable');
    await send('Page.enable');
    await send('DOM.enable');

    console.log('[Live Prod GIS Test] Navigating to https://biobuddy-2wq3.onrender.com/#login ...');
    await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/#login' });
    await sleep(4000);

    // Evaluate live DOM state of GIS button and fallback elements
    const domCheck = await send('Runtime.evaluate', {
      expression: `(() => {
        const mount = document.getElementById('gisButtonMount');
        const googleBtn = document.getElementById('authGoogleBtn');
        const fallbackLink = document.getElementById('authGoogleFallbackLink');
        const hasIframe = mount ? Boolean(mount.querySelector('iframe')) : false;
        const childCount = mount ? mount.children.length : 0;
        const mountDisplay = mount ? window.getComputedStyle(mount).display : 'none';
        const googleBtnDisplay = googleBtn ? window.getComputedStyle(googleBtn).display : 'none';
        const fallbackDisplay = fallbackLink ? window.getComputedStyle(fallbackLink).display : 'none';

        return {
          mountExists: Boolean(mount),
          childCount,
          hasIframe,
          mountDisplay,
          googleBtnDisplay,
          fallbackDisplay,
          url: window.location.href,
          gisInitialized: window.BioBuddyAuth ? window.BioBuddyAuth.gisInitialized : null,
          gisPrompted: window.BioBuddyAuth ? window.BioBuddyAuth.gisPrompted : null
        };
      })()`,
      returnByValue: true
    });

    console.log('[Live Prod GIS Test] Live Login View State:', domCheck.result.value);

    // Capture screenshot
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    const shotPath = path.join(ARTIFACT_DIR, 'live-production-gis-v6.png');
    fs.writeFileSync(shotPath, Buffer.from(shot.data, 'base64'));
    console.log(`[Live Prod GIS Test] Saved live screenshot to: ${shotPath}`);

    // Analyze console warnings and errors
    const fedcmErrors = consoleMessages.filter(m => m.text.includes('NotAllowedError') || m.text.includes('credentials.get'));
    const duplicateInitWarnings = consoleMessages.filter(m => m.text.includes('initialize() is called multiple times'));

    console.log('\n--- Live Console Audit Summary ---');
    console.log(`Total console messages: ${consoleMessages.length}`);
    console.log(`Duplicate initialize warnings: ${duplicateInitWarnings.length}`);
    console.log(`FedCM NotAllowedError count: ${fedcmErrors.length}`);

    const passed = (
      domCheck.result.value.mountExists &&
      domCheck.result.value.googleBtnDisplay === 'none' &&
      domCheck.result.value.hasIframe &&
      duplicateInitWarnings.length === 0 &&
      fedcmErrors.length === 0
    );

    console.log(`\n======================================================`);
    console.log(`Live Production GIS Verification: ${passed ? 'PASSED ✅' : 'FAILED ❌'}`);
    console.log(`======================================================\n`);

    if (!passed) {
      process.exit(1);
    }
  } finally {
    if (ws) {
      try { ws.close(); } catch (_) {}
    }
    if (chrome) {
      chrome.kill();
    }
    try {
      fs.rmSync(tmpProfileDir, { recursive: true, force: true });
    } catch (_) {}
  }
}

run().catch(err => {
  console.error('[Live Prod GIS Test Error]', err);
  process.exit(1);
});
