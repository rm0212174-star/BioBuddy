const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');
const http = require('node:http');
const assert = require('node:assert');
const WebSocket = require('ws');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const TARGET_URL = process.argv[2] || process.env.TEST_TARGET_URL || null;

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No browser executable found.');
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
}

async function captureScreenshot(cdp, filename) {
  const res = await cdp.send('Page.captureScreenshot', { format: 'png' });
  const filepath = path.join(ARTIFACT_DIR, filename);
  fs.writeFileSync(filepath, Buffer.from(res.data, 'base64'));
  console.log(`  📸 Screenshot saved: ${filename}`);
}

async function runMatrix(targetBaseUrl) {
  console.log('======================================================');
  console.log(`🧪 TESTING NAVIGATION MATRIX AGAINST: ${targetBaseUrl}`);
  console.log('======================================================');

  const browserBin = findBrowserBinary();
  const cdpPort = 9295;
  const tmpProfile = path.join(__dirname, '../.tmp_browser_matrix');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    'about:blank'
  ], { stdio: 'ignore' });

  try {
    let wsUrl = null;
    for (let i = 0; i < 30; i++) {
      await sleep(300);
      try {
        const targets = await fetchJson(`http://127.0.0.1:${cdpPort}/json`);
        const pageTarget = targets.find(t => t.type === 'page');
        if (pageTarget && pageTarget.webSocketDebuggerUrl) {
          wsUrl = pageTarget.webSocketDebuggerUrl;
          break;
        }
      } catch (_) {}
    }

    const ws = new WebSocket(wsUrl);
    await new Promise(r => ws.on('open', r));
    const cdp = new CDPClient(ws);

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');

    const viewports = [
      // Desktop viewports (1440x900, 1024x768)
      { name: 'Desktop-1440x900', w: 1440, h: 900, isMobile: false },
      { name: 'Desktop-1024x768', w: 1024, h: 768, isMobile: false },
      // Mobile viewports (390x844, 430x932, 375x812, 320x700)
      { name: 'Mobile-390x844', w: 390, h: 844, isMobile: true },
      { name: 'Mobile-430x932', w: 430, h: 932, isMobile: true },
      { name: 'Mobile-375x812', w: 375, h: 812, isMobile: true },
      { name: 'Mobile-320x700', w: 320, h: 700, isMobile: true }
    ];

    const navTargets = [
      { id: 'sidebarAboutLink', name: 'About BioBuddy', expectedRoute: '/about', key: 'about' },
      { id: 'sidebarLibraryLink', name: 'Learning Library', expectedRoute: '/library', key: 'library' },
      { id: 'sidebarResourcesLink', name: 'Learning Resources', expectedRoute: '/resources', key: 'resources' }
    ];

    let totalPassed = 0;
    let totalFailed = 0;

    for (const vp of viewports) {
      console.log(`\n------------------------------------------------------`);
      console.log(`📱 Testing Viewport: ${vp.name} (${vp.w}x${vp.h})`);
      console.log(`------------------------------------------------------`);

      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.w,
        height: vp.h,
        deviceScaleFactor: vp.isMobile ? 3 : 1,
        mobile: vp.isMobile,
        hasTouch: vp.isMobile
      });

      for (const target of navTargets) {
        console.log(`\n  [${vp.name}] Navigating via click: ${target.name}...`);
        await cdp.send('Page.navigate', { url: `${targetBaseUrl}/` });
        await sleep(2500);

        if (vp.isMobile) {
          // Open mobile drawer
          await cdp.eval(`document.getElementById('mobileMenuBtn').click();`);
          await sleep(350);
          await cdp.eval(`(() => {
            const el = document.getElementById('${target.id}');
            if (el) el.scrollIntoView({ block: 'center', inline: 'nearest' });
          })()`);
          await sleep(250);
        } else {
          // Desktop: ensure link is in view
          await cdp.eval(`(() => {
            const el = document.getElementById('${target.id}');
            if (el) el.scrollIntoView({ block: 'center', inline: 'nearest' });
          })()`);
          await sleep(250);
        }

        // Get coordinates of the link
        const coords = await cdp.eval(`(() => {
          const el = document.getElementById('${target.id}');
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return {
            x: Math.round(rect.x + rect.width / 2),
            y: Math.round(rect.y + rect.height / 2)
          };
        })()`);

        assert.ok(coords, `Element #${target.id} must exist in DOM`);

        // Dispatch pointer click
        if (vp.isMobile) {
          await cdp.send('Input.dispatchTouchEvent', {
            type: 'touchStart',
            touchPoints: [{ x: coords.x, y: coords.y }]
          });
          await sleep(40);
          await cdp.send('Input.dispatchTouchEvent', {
            type: 'touchEnd',
            touchPoints: []
          });
        }

        await cdp.send('Input.dispatchMouseEvent', {
          type: 'mousePressed',
          x: coords.x,
          y: coords.y,
          button: 'left',
          clickCount: 1
        });
        await sleep(40);
        await cdp.send('Input.dispatchMouseEvent', {
          type: 'mouseReleased',
          x: coords.x,
          y: coords.y,
          button: 'left',
          clickCount: 1
        });

        await sleep(2500);

        const currentUrl = await cdp.eval('window.location.href');
        const pageTitle = await cdp.eval('document.title');

        if (currentUrl.includes(target.expectedRoute)) {
          console.log(`  ✅ PASS: [${vp.name}] -> ${target.name} navigated to ${currentUrl} ("${pageTitle}")`);
          totalPassed++;
        } else {
          console.log(`  ❌ FAIL: [${vp.name}] -> ${target.name} expected ${target.expectedRoute}, got ${currentUrl}`);
          totalFailed++;
        }

        // Capture evidence screenshots for primary viewports
        if (vp.w === 1440 || vp.w === 390) {
          const modeTag = vp.isMobile ? 'mobile' : 'desktop';
          const filename = targetBaseUrl.includes('render') 
            ? `live-evidence-${modeTag}-${target.key}-${vp.w}.png`
            : `evidence-${modeTag}-${target.key}-${vp.w}.png`;
          await captureScreenshot(cdp, filename);
          // Also save to default name for consistency
          await captureScreenshot(cdp, `evidence-${modeTag}-${target.key}-${vp.w}.png`);
        }
      }
    }

    ws.close();

    console.log('\n======================================================');
    console.log(`📊 MATRIX SUMMARY: ${totalPassed} Passed, ${totalFailed} Failed.`);
    console.log('======================================================');
    assert.strictEqual(totalFailed, 0, 'All viewport navigation combinations must pass');
  } finally {
    browserProcess.kill('SIGKILL');
  }
}

async function main() {
  if (TARGET_URL) {
    await runMatrix(TARGET_URL);
  } else {
    process.env.NODE_ENV = 'test';
    const TEST_PORT = 4032;
    process.env.PORT = String(TEST_PORT);
    const { server } = require('../server.js');
    await new Promise(resolve => server.listen(TEST_PORT, resolve));
    console.log(`Local test server running on http://127.0.0.1:${TEST_PORT}`);
    try {
      await runMatrix(`http://127.0.0.1:${TEST_PORT}`);
    } finally {
      server.close();
    }
  }
}

main().catch(err => {
  console.error('\n❌ Matrix Test Error:', err);
  process.exit(1);
});
