const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');
const http = require('node:http');
const WebSocket = require('ws');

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

async function testViewport(cdp, name, width, height, isMobile) {
  console.log(`\n======================================================`);
  console.log(`🔬 TESTING VIEWPORT: ${name} (${width}x${height}, mobile: ${isMobile})`);
  console.log(`======================================================`);

  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: isMobile ? 3 : 1,
    mobile: isMobile,
    hasTouch: isMobile
  });

  const testItems = [
    { id: 'sidebarAboutLink', name: 'About BioBuddy', expectedPath: '/about' },
    { id: 'sidebarLibraryLink', name: 'Learning Library', expectedPath: '/library' },
    { id: 'sidebarResourcesLink', name: 'Learning Resources', expectedPath: '/resources' }
  ];

  for (const item of testItems) {
    console.log(`\n--- [${name}] Testing: ${item.name} (${item.id}) ---`);
    await cdp.send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
    await sleep(3500);

    if (isMobile) {
      // Mobile drawer open
      await cdp.eval(`document.getElementById('mobileMenuBtn').click();`);
      await sleep(400);
      await cdp.eval(`document.querySelector('.sidebar-nav-container').scrollTop = 9999;`);
      await sleep(300);
    } else {
      // Desktop: scroll sidebar into view
      await cdp.eval(`document.querySelector('.sidebar-nav-container').scrollTop = 9999;`);
      await sleep(300);
    }

    // Get position of element
    const info = await cdp.eval(`(() => {
      const el = document.getElementById('${item.id}');
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const cx = Math.round(rect.x + rect.width / 2);
      const cy = Math.round(rect.y + rect.height / 2);
      const topEl = document.elementFromPoint(cx, cy);
      return {
        cx, cy,
        rect: { x: rect.x, y: rect.y, w: rect.width, h: rect.height },
        topElTag: topEl ? topEl.tagName : null,
        topElClass: topEl ? topEl.className : null,
        href: el.getAttribute('href'),
        dataNav: el.getAttribute('data-nav')
      };
    })()`);

    console.log(`Element info for ${item.id}:`, info);

    if (!info) {
      console.log(`❌ ERROR: Element #${item.id} not found in DOM!`);
      continue;
    }

    // Dispatch real pointer clicks
    if (isMobile) {
      console.log(`Dispatching touch/click at (${info.cx}, ${info.cy})...`);
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: [{ x: info.cx, y: info.cy }]
      });
      await sleep(50);
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchEnd',
        touchPoints: []
      });
    }

    console.log(`Dispatching mouse click at (${info.cx}, ${info.cy})...`);
    await cdp.send('Input.dispatchMouseEvent', {
      type: 'mousePressed',
      x: info.cx,
      y: info.cy,
      button: 'left',
      clickCount: 1
    });
    await sleep(50);
    await cdp.send('Input.dispatchMouseEvent', {
      type: 'mouseReleased',
      x: info.cx,
      y: info.cy,
      button: 'left',
      clickCount: 1
    });

    await sleep(3000);
    const finalUrl = await cdp.eval('window.location.href');
    const finalTitle = await cdp.eval('document.title');
    console.log(`Result: URL=${finalUrl} | Title="${finalTitle}"`);
    if (finalUrl.includes(item.expectedPath)) {
      console.log(`✅ SUCCESS: ${item.name} navigated cleanly to ${finalUrl}`);
    } else {
      console.log(`❌ FAILED: ${item.name} did not navigate! Expected path ${item.expectedPath}, but got: ${finalUrl}`);
    }
  }
}

async function main() {
  const browserBin = findBrowserBinary();
  const cdpPort = 9290;
  const tmpProfile = path.join(__dirname, '../.tmp_browser_diag_full');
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

    cdp.eventListeners.push(evt => {
      if (evt.method === 'Runtime.consoleAPICalled') {
        console.log(`  [Console ${evt.params.type}]`, evt.params.args?.map(a => a.value || a.description).join(' '));
      }
      if (evt.method === 'Network.responseReceived') {
        const url = evt.params.response.url;
        if (url.includes('/about') || url.includes('/library') || url.includes('/resources')) {
          console.log(`  [HTTP ${evt.params.response.status}] ${url}`);
        }
      }
    });

    // Test Desktop 1440x900
    await testViewport(cdp, 'Desktop-1440x900', 1440, 900, false);

    // Test Desktop 1024x768
    await testViewport(cdp, 'Desktop-1024x768', 1024, 768, false);

    // Test Mobile 390x844
    await testViewport(cdp, 'Mobile-390x844', 390, 844, true);

    // Test Mobile 320x700
    await testViewport(cdp, 'Mobile-320x700', 320, 700, true);

    ws.close();
  } finally {
    browserProcess.kill('SIGKILL');
  }
}

main().catch(console.error);
