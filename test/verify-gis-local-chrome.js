const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LOCAL_PORT = 3000;
const CDP_PORT = 9482;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function waitForServer(port, maxTries = 40) {
  for (let i = 0; i < maxTries; i++) {
    try {
      const res = await fetch(`http://localhost:${port}/api/health`);
      if (res.ok) return true;
    } catch (_) {}
    await sleep(250);
  }
  throw new Error(`Server on port ${port} did not start in time`);
}

async function run() {
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-gis-chrome-'));
  let server = null;
  let chrome = null;
  let ws = null;
  const consoleMessages = [];

  try {
    console.log(`[Local Chrome GIS Test] Launching server on port ${LOCAL_PORT}...`);
    server = spawn('node', ['server.js'], {
      cwd: path.join(__dirname, '..'),
      env: {
        ...process.env,
        PORT: LOCAL_PORT,
        SUPABASE_URL: process.env.SUPABASE_URL || 'https://ydcksomyjcgpkytgafzn.supabase.co',
        SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY || 'test_anon_key_for_testing',
        GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || '552950465162-4jouha3836srnjgoabl3nfouc8q5ab1p.apps.googleusercontent.com'
      }
    });
    server.stderr.on('data', d => console.error('[Server Err]', d.toString()));
    await waitForServer(LOCAL_PORT);
    console.log(`[Local Chrome GIS Test] Server running at http://localhost:${LOCAL_PORT}`);

    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const browserBinary = fs.existsSync(chromePath) ? chromePath : edgePath;

    console.log(`[Local Chrome GIS Test] Launching Chrome: ${browserBinary}`);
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

    console.log(`[Local Chrome GIS Test] Connecting WebSocket to page: ${pageTarget.id}`);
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

    console.log('[Local Chrome GIS Test] Navigating to http://localhost:3000/#login ...');
    await send('Page.navigate', { url: `http://localhost:${LOCAL_PORT}/#login` });
    await sleep(3500);

    // Evaluate DOM state of GIS button and fallback elements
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
          url: window.location.href
        };
      })()`,
      returnByValue: true
    });

    console.log('[Local Chrome GIS Test] Initial Login View State:', domCheck.result.value);

    // Simulate reopening login view multiple times to test idempotency and view re-opening
    console.log('[Local Chrome GIS Test] Simulating view navigation and reopening login...');
    await send('Runtime.evaluate', {
      expression: `(() => {
        if (window.switchView) {
          window.switchView('dashboard');
          setTimeout(() => window.switchView('login'), 300);
          setTimeout(() => window.switchView('dashboard'), 600);
          setTimeout(() => window.switchView('login'), 900);
        }
      })()`
    });
    await sleep(2500);

    const reopeningCheck = await send('Runtime.evaluate', {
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
          gisInitialized: window.BioBuddyAuth ? window.BioBuddyAuth.gisInitialized : null,
          gisPrompted: window.BioBuddyAuth ? window.BioBuddyAuth.gisPrompted : null
        };
      })()`,
      returnByValue: true
    });

    console.log('[Local Chrome GIS Test] State After View Re-openings:', reopeningCheck.result.value);

    // Capture light mode screenshot
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    const shotPath = path.join(ARTIFACT_DIR, 'gis-local-chrome-verification.png');
    fs.writeFileSync(shotPath, Buffer.from(shot.data, 'base64'));
    console.log(`[Local Chrome GIS Test] Saved light mode screenshot to: ${shotPath}`);

    // Switch to Night Mode and capture screenshot
    console.log('[Local Chrome GIS Test] Switching to Night Mode...');
    await send('Runtime.evaluate', {
      expression: `(() => {
        document.documentElement.setAttribute('data-theme', 'night');
        if (window.switchTheme) window.switchTheme('night');
      })()`
    });
    await sleep(1000);
    const nightShot = await send('Page.captureScreenshot', { format: 'png' });
    const nightShotPath = path.join(ARTIFACT_DIR, 'gis-local-chrome-night.png');
    fs.writeFileSync(nightShotPath, Buffer.from(nightShot.data, 'base64'));
    console.log(`[Local Chrome GIS Test] Saved night mode screenshot to: ${nightShotPath}`);

    // Analyze console warnings and errors
    const fedcmErrors = consoleMessages.filter(m => m.text.includes('NotAllowedError') || m.text.includes('credentials.get'));
    const duplicateInitWarnings = consoleMessages.filter(m => m.text.includes('initialize() is called multiple times'));

    console.log('\n--- Console Audit Summary ---');
    console.log(`Total console messages: ${consoleMessages.length}`);
    console.log(`Duplicate initialize warnings: ${duplicateInitWarnings.length}`);
    console.log(`FedCM NotAllowedError count: ${fedcmErrors.length}`);

    if (duplicateInitWarnings.length > 0) {
      console.warn('⚠️ Found duplicate initialize warnings:', duplicateInitWarnings);
    }
    if (fedcmErrors.length > 0) {
      console.warn('⚠️ Found FedCM errors:', fedcmErrors);
    }

    const passed = (
      domCheck.result.value.mountExists &&
      domCheck.result.value.googleBtnDisplay === 'none' &&
      reopeningCheck.result.value.mountExists &&
      reopeningCheck.result.value.googleBtnDisplay === 'none' &&
      duplicateInitWarnings.length === 0 &&
      fedcmErrors.length === 0
    );

    console.log(`\n======================================================`);
    console.log(`Local Chrome GIS Verification: ${passed ? 'PASSED ✅' : 'FAILED ❌'}`);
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
    if (server) {
      server.kill();
    }
    try {
      fs.rmSync(tmpProfileDir, { recursive: true, force: true });
    } catch (_) {}
  }
}

run().catch(err => {
  console.error('[Local Chrome GIS Test Error]', err);
  process.exit(1);
});
