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

async function testRoute(isMobile, urlToOpen) {
  console.log(`\n--- Testing ${urlToOpen} (${isMobile ? 'Mobile' : 'Desktop'}) ---`);
  const browserBin = findBrowserBinary();
  const cdpPort = 9280;
  const tmpProfile = path.join(__dirname, `../.tmp_browser_lib_${isMobile ? 'mob' : 'desk'}`);
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    isMobile ? '--window-size=390,844' : '--window-size=1440,900',
    urlToOpen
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

    const consoleLogs = [];
    cdp.eventListeners.push(evt => {
      if (evt.method === 'Runtime.consoleAPICalled') {
        const text = evt.params.args?.map(a => a.value || a.description).join(' ');
        consoleLogs.push({ type: evt.params.type, text });
        console.log(`[Browser Console ${evt.params.type}]`, text);
      }
      if (evt.method === 'Network.responseReceived') {
        const r = evt.params.response;
        if (r.status >= 400) {
          console.log(`[Failed Network Request] ${r.status} ${r.url}`);
        }
      }
    });

    if (isMobile) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: 390,
        height: 844,
        deviceScaleFactor: 2,
        mobile: true,
        hasTouch: true
      });
    }

    await sleep(4000);

    const pageInfo = await cdp.eval(`(() => {
      return {
        url: window.location.href,
        pathname: window.location.pathname,
        title: document.title,
        bodyTextSnippet: document.body ? document.body.innerText.substring(0, 200).replace(/\\s+/g, ' ') : '',
        h1: document.querySelector('h1')?.innerText || null,
        articlesCount: document.querySelectorAll('.library-card, .article-card, a[href*="/library/"]').length
      };
    })()`);

    console.log('Page Info:', pageInfo);
    ws.close();
  } finally {
    browserProcess.kill('SIGKILL');
  }
}

async function main() {
  await testRoute(false, 'https://biobuddy-2wq3.onrender.com/library');
  await testRoute(true, 'https://biobuddy-2wq3.onrender.com/library');
}

main().catch(console.error);
