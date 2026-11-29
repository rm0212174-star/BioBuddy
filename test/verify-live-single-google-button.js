const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const CDP_PORT = 9489;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function testLiveProduction() {
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-live-verify-'));
  const browserBinary = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

  console.log('[Live Production Verification] Launching Chrome CDP on port', CDP_PORT);
  const chrome = spawn(browserBinary, [
    `--remote-debugging-port=${CDP_PORT}`,
    '--headless=new',
    '--disable-extensions',
    '--disable-background-networking',
    `--user-data-dir=${tmpProfileDir}`,
    '--window-size=1440,900',
    'about:blank'
  ]);

  let ws = null;
  try {
    await sleep(2500);
    const listRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
    const list = await listRes.json();
    const pageTarget = list.find(t => t.type === 'page') || list[0];
    if (!pageTarget) throw new Error('No Chrome page target found');

    ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.on('open', resolve);
      ws.on('error', reject);
    });

    let id = 1;
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const cur = id++;
      const timer = setTimeout(() => reject(new Error(`Timeout ${method}`)), 20000);
      const onMsg = (data) => {
        const msg = JSON.parse(data);
        if (msg.id === cur) {
          clearTimeout(timer);
          ws.off('message', onMsg);
          if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
          else resolve(msg.result);
        }
      };
      ws.on('message', onMsg);
      ws.send(JSON.stringify({ id: cur, method, params }));
    });

    await send('Page.enable');
    await send('DOM.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    console.log('[Live Production Verification] Navigating to https://biobuddy-2wq3.onrender.com/#login ...');
    await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/#login' });
    await sleep(4000);

    const checkDomState = () => {
      const gisMount = document.getElementById('gisButtonMount');
      const googleBtn = document.getElementById('authGoogleBtn');
      const fallbackLink = document.getElementById('authGoogleFallbackLink');
      const buttonsInActions = document.querySelectorAll('.auth-screen-actions button');
      const googleBtns = Array.from(document.querySelectorAll('button')).filter(b => (b.textContent || '').includes('Google') || (b.id && b.id.toLowerCase().includes('google')));
      const googleBtnComputed = googleBtn ? window.getComputedStyle(googleBtn) : null;
      return {
        gisMountExists: Boolean(gisMount),
        fallbackLinkExists: Boolean(fallbackLink),
        googleBtnExists: Boolean(googleBtn),
        googleBtnVisible: googleBtnComputed ? googleBtnComputed.display !== 'none' && googleBtnComputed.visibility !== 'hidden' : false,
        googleBtnDisplay: googleBtnComputed ? googleBtnComputed.display : null,
        googleBtnText: googleBtn ? googleBtn.innerText.trim() : null,
        actionsButtonCount: buttonsInActions.length,
        totalGoogleButtonsFound: googleBtns.length
      };
    };

    const desktopState = await send('Runtime.evaluate', {
      expression: `(${checkDomState.toString()})()`,
      returnByValue: true
    });

    console.log('[Live Production Verification] Live Desktop (1440px) State:', desktopState.result.value);

    // Capture desktop screenshot
    const shotDesktop = await send('Page.captureScreenshot', { format: 'png' });
    const shotDesktopPath = path.join(ARTIFACT_DIR, 'live-prod-login-desktop-verified.png');
    fs.writeFileSync(shotDesktopPath, Buffer.from(shotDesktop.data, 'base64'));
    console.log(`[Live Production Verification] Saved desktop screenshot to: ${shotDesktopPath}`);

    // Switch to mobile viewport (390px)
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(2000);

    const mobileState = await send('Runtime.evaluate', {
      expression: `(${checkDomState.toString()})()`,
      returnByValue: true
    });

    console.log('[Live Production Verification] Live Mobile (390px) State:', mobileState.result.value);

    // Capture mobile screenshot
    const shotMobile = await send('Page.captureScreenshot', { format: 'png' });
    const shotMobilePath = path.join(ARTIFACT_DIR, 'live-prod-login-mobile-verified.png');
    fs.writeFileSync(shotMobilePath, Buffer.from(shotMobile.data, 'base64'));
    console.log(`[Live Production Verification] Saved mobile screenshot to: ${shotMobilePath}`);

    // Test button click interaction to verify OAuth in-flight loading state
    const clickResult = await send('Runtime.evaluate', {
      expression: `(() => {
        const googleBtn = document.getElementById('authGoogleBtn');
        if (!googleBtn) return { success: false, reason: 'Button not found' };
        googleBtn.click();
        return {
          success: true,
          disabledAfterClick: googleBtn.disabled,
          ariaBusy: googleBtn.getAttribute('aria-busy'),
          hasLoadingSpinner: Boolean(googleBtn.querySelector('.btn-spinner'))
        };
      })()`,
      returnByValue: true
    });

    console.log('[Live Production Verification] Live Button Click Interaction:', clickResult.result.value);

    // Assertions
    const d = desktopState.result.value;
    const m = mobileState.result.value;
    const c = clickResult.result.value;

    const ok = (
      !d.gisMountExists &&
      !d.fallbackLinkExists &&
      d.googleBtnExists &&
      d.googleBtnVisible &&
      d.actionsButtonCount === 1 &&
      d.totalGoogleButtonsFound === 1 &&
      !m.gisMountExists &&
      !m.fallbackLinkExists &&
      m.googleBtnExists &&
      m.googleBtnVisible &&
      m.actionsButtonCount === 1 &&
      m.totalGoogleButtonsFound === 1 &&
      c.success &&
      c.disabledAfterClick
    );

    console.log('\n======================================================');
    console.log(`Live Production Verification: ${ok ? 'PASSED ✅' : 'FAILED ❌'}`);
    console.log('======================================================\n');

    if (!ok) process.exit(1);

  } finally {
    if (ws) {
      try { ws.close(); } catch (_) {}
    }
    chrome.kill();
    try { fs.rmSync(tmpProfileDir, { recursive: true, force: true }); } catch (_) {}
  }
}

testLiveProduction().catch(err => {
  console.error('[Live Production Verification Error]', err);
  process.exit(1);
});
