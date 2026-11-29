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

async function main() {
  console.log('--- Inspecting Desktop Sidebar on Live Production ---');
  const browserBin = findBrowserBinary();
  const cdpPort = 9270;
  const tmpProfile = path.join(__dirname, '../.tmp_browser_diag_desktop');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    'https://biobuddy-2wq3.onrender.com/'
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

    cdp.eventListeners.push(evt => {
      if (evt.method === 'Runtime.consoleAPICalled') {
        console.log(`[Browser Console ${evt.params.type}]`, evt.params.args?.map(a => a.value || a.description).join(' '));
      }
    });

    console.log('Waiting for live page load...');
    await sleep(4000);

    const initUrl = await cdp.eval('window.location.href');
    console.log('Initial Desktop URL:', initUrl);

    // Inspect elements
    const desktopInfo = await cdp.eval(`(() => {
      const items = ['sidebarAboutLink', 'sidebarLibraryLink', 'sidebarResourcesLink'];
      return items.map(id => {
        const el = document.getElementById(id);
        if (!el) return { id, error: 'NOT_FOUND' };
        const rect = el.getBoundingClientRect();
        const ptX = Math.round(rect.x + rect.width / 2);
        const ptY = Math.round(rect.y + rect.height / 2);
        const topEl = document.elementFromPoint(ptX, ptY);
        const style = window.getComputedStyle(el);
        return {
          id,
          href: el.getAttribute('href'),
          dataNav: el.getAttribute('data-nav'),
          rect: { x: rect.x, y: rect.y, w: rect.width, h: rect.height },
          display: style.display,
          visibility: style.visibility,
          pointerEvents: style.pointerEvents,
          zIndex: style.zIndex,
          topElement: topEl ? {
            tag: topEl.tagName,
            id: topEl.id,
            className: topEl.className,
            text: topEl.innerText?.substring(0, 30)
          } : null,
          isSelfOrChild: topEl ? (topEl === el || el.contains(topEl)) : false
        };
      });
    })()`);
    console.log('Desktop Links Inspection:', JSON.stringify(desktopInfo, null, 2));

    // Try clicking About BioBuddy on Desktop
    console.log('\n--- Attempting click on #sidebarAboutLink on Desktop ---');
    await cdp.eval(`(() => {
      const el = document.getElementById('sidebarAboutLink');
      console.log('Clicking sidebarAboutLink programmatically...');
      el.click();
    })()`);
    await sleep(2000);
    const afterAboutUrl = await cdp.eval('window.location.href');
    console.log('Desktop URL after clicking About:', afterAboutUrl);

    // If navigated, let's navigate back to /
    await cdp.send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
    await sleep(3000);

    // Try clicking Learning Library with CDP Mouse Event on Desktop
    console.log('\n--- Attempting mouse click on #sidebarLibraryLink on Desktop ---');
    const libItem = desktopInfo.find(i => i.id === 'sidebarLibraryLink');
    if (libItem && libItem.rect) {
      const x = Math.round(libItem.rect.x + libItem.rect.w / 2);
      const y = Math.round(libItem.rect.y + libItem.rect.h / 2);
      console.log(`Dispatching mouse click at (${x}, ${y})...`);
      await cdp.send('Input.dispatchMouseEvent', {
        type: 'mousePressed',
        x,
        y,
        button: 'left',
        clickCount: 1
      });
      await cdp.send('Input.dispatchMouseEvent', {
        type: 'mouseReleased',
        x,
        y,
        button: 'left',
        clickCount: 1
      });
    }
    await sleep(2000);
    const afterLibUrl = await cdp.eval('window.location.href');
    console.log('Desktop URL after mouse click on Library:', afterLibUrl);

    // If navigated, let's navigate back to /
    await cdp.send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
    await sleep(3000);

    // Try clicking Learning Resources with CDP Mouse Event on Desktop
    console.log('\n--- Attempting mouse click on #sidebarResourcesLink on Desktop ---');
    const resItem = desktopInfo.find(i => i.id === 'sidebarResourcesLink');
    if (resItem && resItem.rect) {
      const x = Math.round(resItem.rect.x + resItem.rect.w / 2);
      const y = Math.round(resItem.rect.y + resItem.rect.h / 2);
      console.log(`Dispatching mouse click at (${x}, ${y})...`);
      await cdp.send('Input.dispatchMouseEvent', {
        type: 'mousePressed',
        x,
        y,
        button: 'left',
        clickCount: 1
      });
      await cdp.send('Input.dispatchMouseEvent', {
        type: 'mouseReleased',
        x,
        y,
        button: 'left',
        clickCount: 1
      });
    }
    await sleep(2000);
    const afterResUrl = await cdp.eval('window.location.href');
    console.log('Desktop URL after mouse click on Resources:', afterResUrl);

    ws.close();
  } finally {
    browserProcess.kill('SIGKILL');
  }
}

main().catch(console.error);
