const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const WebSocket = require('ws');

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No browser executable found.');
}

async function run() {
  const browserBin = findBrowserBinary();
  const cdpPort = 9540;
  const tmpProfile = path.join(__dirname, '../.tmp_reqs_browser');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    `--remote-debugging-port=${cdpPort}`,
    `--user-data-dir=${tmpProfile}`,
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=390,844'
  ], { stdio: 'ignore' });

  await new Promise(r => setTimeout(r, 1500));

  try {
    const listRes = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
    const pages = await listRes.json();
    const target = pages.find(t => t.type === 'page');
    if (!target) throw new Error('No target page found');
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise(r => ws.on('open', r));

    let id = 1;
    function send(method, params = {}) {
      return new Promise((res, rej) => {
        const curId = id++;
        const fn = (d) => {
          const m = JSON.parse(d);
          if (m.id === curId) {
            ws.off('message', fn);
            if (m.error) rej(m.error); else res(m.result);
          }
        };
        ws.on('message', fn);
        ws.send(JSON.stringify({ id: curId, method, params }));
      });
    }

    const requests = [];
    const responses = new Map();
    ws.on('message', (d) => {
      try {
        const m = JSON.parse(d.toString());
        if (m.method === 'Network.requestWillBeSent') {
          requests.push({
            reqId: m.params.requestId,
            url: m.params.request.url,
            type: m.params.type,
            ts: m.params.timestamp
          });
        }
        if (m.method === 'Network.responseReceived') {
          responses.set(m.params.requestId, {
            status: m.params.response.status,
            mimeType: m.params.response.mimeType,
            encodedDataLength: m.params.response.encodedDataLength,
            fromCache: m.params.response.fromDiskCache || m.params.response.fromServiceWorker
          });
        }
      } catch (_) {}
    });

    await send('Network.enable');
    await send('Page.enable');
    await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });

    await new Promise(r => setTimeout(r, 7000));

    console.log(`Total Requests on Mobile Initial Boot: ${requests.length}`);
    const scriptReqs = requests.filter(r => r.type === 'Script');
    console.log(`Total Script Requests: ${scriptReqs.length}`);
    
    console.log('\nAll API Requests on Boot:');
    requests.filter(r => r.url.includes('/api/')).forEach(r => {
      const resp = responses.get(r.reqId) || {};
      console.log(`  - [${resp.status || 'pending'}] ${r.url}`);
    });

    console.log('\nScript Requests:');
    scriptReqs.forEach(r => {
      const resp = responses.get(r.reqId) || {};
      const filename = r.url.split('/').pop().split('?')[0];
      console.log(`  - [${resp.status || '?'}] ${filename.padEnd(35)} (fromCache: ${Boolean(resp.fromCache)})`);
    });

    ws.close();
  } finally {
    browserProcess.kill('SIGKILL');
  }
}

run().catch(console.error);
