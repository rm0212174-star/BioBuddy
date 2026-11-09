const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { spawn } = require('node:child_process');
const WebSocket = require('ws');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No Chrome or Edge browser executable found.');
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

class CDPClient {
  constructor(ws) {
    this.ws = ws;
    this.id = 1;
    this.callbacks = new Map();
    this.eventListeners = [];
    ws.on('message', (msg) => {
      const parsed = JSON.parse(msg.toString());
      if (parsed.id && this.callbacks.has(parsed.id)) {
        const { resolve, reject } = this.callbacks.get(parsed.id);
        this.callbacks.delete(parsed.id);
        if (parsed.error) reject(new Error(JSON.stringify(parsed.error)));
        else resolve(parsed.result);
      } else if (parsed.method) {
        this.eventListeners.forEach(fn => fn(parsed));
      }
    });
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.id++;
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(`Eval error: ${JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result?.value;
  }

  async captureScreenshot(filename) {
    const res = await this.send('Page.captureScreenshot', { format: 'png' });
    const buffer = Buffer.from(res.data, 'base64');
    const outPath = path.join(ARTIFACT_DIR, filename);
    fs.writeFileSync(outPath, buffer);
    console.log(`  📸 Saved live screenshot: ${filename}`);
  }
}

async function waitForPageReady(cdp, selector = 'body') {
  for (let i = 0; i < 40; i++) {
    await sleep(250);
    try {
      const ready = await cdp.eval(`Boolean(document.readyState === 'complete' && document.querySelector('${selector}'))`);
      if (ready) return true;
    } catch (_) {}
  }
  return false;
}

async function main() {
  console.log('\n======================================================');
  console.log('🌐 VERIFYING MOBILE SIDEBAR NAVIGATION ON LIVE PRODUCTION');
  console.log('Target:', LIVE_URL);
  console.log('======================================================\n');

  const browserBin = findBrowserBinary();
  const cdpPort = 9260;
  const tmpProfile = path.join(__dirname, '../.tmp_browser_live_verify');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--no-sandbox',
    '--disable-gpu',
    '--disable-extensions',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=390,844'
  ], { stdio: 'ignore' });

  try {
    let wsUrl = null;
    for (let i = 0; i < 30; i++) {
      await sleep(250);
      try {
        const targets = await fetchJson(`http://127.0.0.1:${cdpPort}/json`);
        const pageTarget = targets.find(t => t.type === 'page');
        if (pageTarget && pageTarget.webSocketDebuggerUrl) {
          wsUrl = pageTarget.webSocketDebuggerUrl;
          break;
        }
      } catch (_) {}
    }

    if (!wsUrl) throw new Error('Could not connect to browser CDP');

    const ws = new WebSocket(wsUrl);
    await new Promise(r => ws.on('open', r));
    const cdp = new CDPClient(ws);

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    // Emulate Mobile Device (iPhone 12/13/14 390x844)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
      hasTouch: true
    });

    // 1. TEST ABOUT BIOBUDDY
    console.log('[Live Test 1] Mobile drawer navigation to About BioBuddy (/about)...');
    await cdp.send('Page.navigate', { url: `${LIVE_URL}/` });
    await waitForPageReady(cdp, '#mobileMenuBtn');
    await sleep(1500);

    await cdp.eval(`document.getElementById('mobileMenuBtn').click();`);
    await sleep(500);
    await cdp.eval(`document.querySelector('.sidebar-nav-container').scrollTop = 9999;`);
    await sleep(300);

    await cdp.eval(`document.getElementById('sidebarAboutLink').click();`);
    await waitForPageReady(cdp, 'h1');
    await sleep(1500);

    const liveAboutUrl = await cdp.eval(`window.location.href`);
    console.log(`  Live URL after click: ${liveAboutUrl}`);
    if (!liveAboutUrl.includes('/about')) throw new Error(`Expected /about, got: ${liveAboutUrl}`);
    await cdp.captureScreenshot('live-mobile-nav-about-390.png');
    console.log('  ✅ PASS: Live mobile navigation to About BioBuddy verified!');

    // 2. TEST LEARNING LIBRARY
    console.log('\n[Live Test 2] Mobile drawer navigation to Learning Library (/library)...');
    await cdp.send('Page.navigate', { url: `${LIVE_URL}/` });
    await waitForPageReady(cdp, '#mobileMenuBtn');
    await sleep(1500);

    await cdp.eval(`document.getElementById('mobileMenuBtn').click();`);
    await sleep(500);
    await cdp.eval(`document.querySelector('.sidebar-nav-container').scrollTop = 9999;`);
    await sleep(300);

    await cdp.eval(`document.getElementById('sidebarLibraryLink').click();`);
    await waitForPageReady(cdp, 'h1');
    await sleep(1500);

    const liveLibraryUrl = await cdp.eval(`window.location.href`);
    console.log(`  Live URL after click: ${liveLibraryUrl}`);
    if (!liveLibraryUrl.includes('/library')) throw new Error(`Expected /library, got: ${liveLibraryUrl}`);
    await cdp.captureScreenshot('live-mobile-nav-library-390.png');
    console.log('  ✅ PASS: Live mobile navigation to Learning Library verified!');

    // 3. TEST LEARNING RESOURCES
    console.log('\n[Live Test 3] Mobile drawer navigation to Learning Resources (/resources)...');
    await cdp.send('Page.navigate', { url: `${LIVE_URL}/` });
    await waitForPageReady(cdp, '#mobileMenuBtn');
    await sleep(1500);

    await cdp.eval(`document.getElementById('mobileMenuBtn').click();`);
    await sleep(500);
    await cdp.eval(`document.querySelector('.sidebar-nav-container').scrollTop = 9999;`);
    await sleep(300);

    await cdp.eval(`document.getElementById('sidebarResourcesLink').click();`);
    await waitForPageReady(cdp, 'h1');
    await sleep(1500);

    const liveResourcesUrl = await cdp.eval(`window.location.href`);
    console.log(`  Live URL after click: ${liveResourcesUrl}`);
    if (!liveResourcesUrl.includes('/resources')) throw new Error(`Expected /resources, got: ${liveResourcesUrl}`);
    await cdp.captureScreenshot('live-mobile-nav-resources-390.png');
    console.log('  ✅ PASS: Live mobile navigation to Learning Resources verified!');

    // 4. TEST DESKTOP VIEWPORT
    console.log('\n[Live Test 4] Desktop sidebar navigation to Learning Library (/library)...');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
      hasTouch: false
    });
    await cdp.send('Page.navigate', { url: `${LIVE_URL}/` });
    await waitForPageReady(cdp, '#sidebarLibraryLink');
    await sleep(1500);

    await cdp.eval(`document.getElementById('sidebarLibraryLink').click();`);
    await waitForPageReady(cdp, 'h1');
    await sleep(1500);

    const liveDesktopUrl = await cdp.eval(`window.location.href`);
    console.log(`  Live URL after desktop click: ${liveDesktopUrl}`);
    if (!liveDesktopUrl.includes('/library')) throw new Error(`Expected /library, got: ${liveDesktopUrl}`);
    await cdp.captureScreenshot('live-desktop-nav-library-1440.png');
    console.log('  ✅ PASS: Live desktop navigation to Learning Library verified!');

    ws.close();
  } finally {
    browserProcess.kill('SIGKILL');
  }
}

main().catch(err => {
  console.error('\n❌ LIVE VERIFICATION FAILED:', err);
  process.exit(1);
});
