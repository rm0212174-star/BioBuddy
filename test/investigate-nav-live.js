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

async function run() {
  const browserBin = findBrowserBinary();
  const cdpPort = 9280;
  const tmpProfile = path.join(__dirname, '../.tmp_browser_investigate_nav');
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
        console.log(`[Console ${evt.params.type}]`, evt.params.args?.map(a => a.value || a.description).join(' '));
      }
      if (evt.method === 'Network.responseReceived') {
        const url = evt.params.response.url;
        if (url.includes('/about') || url.includes('/library') || url.includes('/resources')) {
          console.log(`[HTTP ${evt.params.response.status}] ${url}`);
        }
      }
    });

    console.log('=== INVESTIGATION PART 1: MOBILE VIEWPORT (390x844) ===');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 3,
      mobile: true,
      hasTouch: true
    });

    await cdp.send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
    await sleep(4000);

    // Test Mobile Learning Library specifically
    console.log('\n--- Mobile: Opening drawer and inspecting links ---');
    await cdp.eval(`document.getElementById('mobileMenuBtn').click();`);
    await sleep(500);

    // Scroll nav container
    await cdp.eval(`document.querySelector('.sidebar-nav-container').scrollTop = 9999;`);
    await sleep(300);

    const mobileLinksInfo = await cdp.eval(`(() => {
      const ids = ['sidebarAboutLink', 'sidebarLibraryLink', 'sidebarResourcesLink'];
      return ids.map(id => {
        const el = document.getElementById(id);
        if (!el) return { id, error: 'NOT_FOUND' };
        const rect = el.getBoundingClientRect();
        const ptX = Math.round(rect.x + rect.width / 2);
        const ptY = Math.round(rect.y + rect.height / 2);
        const topEl = document.elementFromPoint(ptX, ptY);
        return {
          id,
          href: el.getAttribute('href'),
          dataNav: el.getAttribute('data-nav'),
          rect: { x: rect.x, y: rect.y, w: rect.width, h: rect.height },
          topEl: topEl ? topEl.outerHTML.substring(0, 100) : null,
          isSelfOrChild: topEl ? (topEl === el || el.contains(topEl)) : false
        };
      });
    })()`);
    console.log('Mobile Links Info after scroll:', JSON.stringify(mobileLinksInfo, null, 2));

    // Now let's try a REAL touch/click on sidebarLibraryLink
    console.log('\n--- Mobile: Dispatching click on #sidebarLibraryLink ---');
    const libRect = mobileLinksInfo.find(i => i.id === 'sidebarLibraryLink').rect;
    const clickX = Math.round(libRect.x + libRect.w / 2);
    const clickY = Math.round(libRect.y + libRect.h / 2);
    console.log(`Dispatching touch/click at (${clickX}, ${clickY})...`);

    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x: clickX, y: clickY }]
    });
    await sleep(50);
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchEnd',
      touchPoints: []
    });
    // Also dispatch mouse click as browsers do
    await cdp.send('Input.dispatchMouseEvent', {
      type: 'mousePressed',
      x: clickX,
      y: clickY,
      button: 'left',
      clickCount: 1
    });
    await cdp.send('Input.dispatchMouseEvent', {
      type: 'mouseReleased',
      x: clickX,
      y: clickY,
      button: 'left',
      clickCount: 1
    });

    await sleep(3000);
    const afterMobileLibUrl = await cdp.eval('window.location.href');
    console.log('Mobile URL after clicking Library:', afterMobileLibUrl);

    console.log('\n=== INVESTIGATION PART 2: DESKTOP VIEWPORT (1440x900) ===');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
      hasTouch: false
    });

    await cdp.send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
    await sleep(4000);

    const desktopInitInfo = await cdp.eval(`(() => {
      const container = document.querySelector('.sidebar-nav-container');
      const ids = ['sidebarAboutLink', 'sidebarLibraryLink', 'sidebarResourcesLink'];
      return {
        containerScrollHeight: container.scrollHeight,
        containerClientHeight: container.clientHeight,
        containerScrollTop: container.scrollTop,
        items: ids.map(id => {
          const el = document.getElementById(id);
          const rect = el ? el.getBoundingClientRect() : null;
          return { id, rect };
        })
      };
    })()`);
    console.log('Desktop initial sidebar state:', JSON.stringify(desktopInitInfo, null, 2));

    // Now scroll desktop sidebar to bottom
    console.log('\n--- Scrolling desktop sidebar to bottom ---');
    await cdp.eval(`document.querySelector('.sidebar-nav-container').scrollTop = 9999;`);
    await sleep(500);

    const desktopScrolledInfo = await cdp.eval(`(() => {
      const container = document.querySelector('.sidebar-nav-container');
      const ids = ['sidebarAboutLink', 'sidebarLibraryLink', 'sidebarResourcesLink'];
      return {
        containerScrollTop: container.scrollTop,
        items: ids.map(id => {
          const el = document.getElementById(id);
          const rect = el.getBoundingClientRect();
          const ptX = Math.round(rect.x + rect.width / 2);
          const ptY = Math.round(rect.y + rect.height / 2);
          const topEl = document.elementFromPoint(ptX, ptY);
          return {
            id,
            rect: { x: rect.x, y: rect.y, w: rect.width, h: rect.height },
            topEl: topEl ? {
              tagName: topEl.tagName,
              id: topEl.id,
              className: topEl.className,
              text: topEl.textContent?.substring(0, 30)
            } : null,
            isSelfOrChild: topEl ? (topEl === el || el.contains(topEl)) : false
          };
        })
      };
    })()`);
    console.log('Desktop scrolled state and elementFromPoint:', JSON.stringify(desktopScrolledInfo, null, 2));

    // Try clicking About on Desktop using CDP mouse click
    console.log('\n--- Desktop: Dispatching mouse click on About ---');
    const aboutItem = desktopScrolledInfo.items.find(i => i.id === 'sidebarAboutLink');
    if (aboutItem && aboutItem.rect) {
      const ax = Math.round(aboutItem.rect.x + aboutItem.rect.w / 2);
      const ay = Math.round(aboutItem.rect.y + aboutItem.rect.h / 2);
      console.log(`Clicking About at (${ax}, ${ay})... TopEl:`, aboutItem.topEl);
      await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: ax, y: ay, button: 'left', clickCount: 1 });
      await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: ax, y: ay, button: 'left', clickCount: 1 });
    }
    await sleep(3000);
    const afterDesktopAboutUrl = await cdp.eval('window.location.href');
    console.log('Desktop URL after clicking About:', afterDesktopAboutUrl);

    ws.close();
  } finally {
    browserProcess.kill('SIGKILL');
  }
}

run().catch(console.error);
