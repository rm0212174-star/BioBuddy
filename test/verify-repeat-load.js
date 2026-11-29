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
  const cdpPort = 9545;
  const tmpProfile = path.join(__dirname, '../.tmp_repeat_profile');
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

    await send('Network.enable');
    await send('Page.enable');

    console.log('--- Initial First Load (Cold Cache) ---');
    const t0 = performance.now();
    await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
    await new Promise(r => setTimeout(r, 6000));
    console.log(`First load completed in ${Math.round(performance.now() - t0)}ms`);

    console.log('\n--- Subsequent Load (Warm Disk Cache & Service Worker) ---');
    let cachedCount = 0;
    let notModified304Count = 0;
    let totalRepeatReqs = 0;

    ws.on('message', (d) => {
      try {
        const m = JSON.parse(d.toString());
        if (m.method === 'Network.responseReceived') {
          totalRepeatReqs++;
          const resp = m.params.response;
          if (resp.fromDiskCache || resp.fromServiceWorker) {
            cachedCount++;
          }
          if (resp.status === 304) {
            notModified304Count++;
          }
        }
      } catch (_) {}
    });

    const t1 = performance.now();
    await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
    await new Promise(r => setTimeout(r, 4000));
    const repeatDuration = Math.round(performance.now() - t1);
    console.log(`Repeat load completed in ${repeatDuration}ms`);
    console.log(`Total Responses: ${totalRepeatReqs}`);
    console.log(`Cached Responses (Disk / SW): ${cachedCount}`);
    console.log(`HTTP 304 Responses: ${notModified304Count}`);

    // Capture mobile screenshot of production
    const scr = await send('Page.captureScreenshot', { format: 'png' });
    const scrPath = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab\\live-perf-mobile-390.png';
    fs.writeFileSync(scrPath, Buffer.from(scr.data, 'base64'));
    console.log(`\n📸 Captured live-perf-mobile-390.png (${fs.statSync(scrPath).size} bytes)`);

    // Switch to desktop and capture desktop screenshot
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });
    await new Promise(r => setTimeout(r, 1000));
    const scrDesk = await send('Page.captureScreenshot', { format: 'png' });
    const scrDeskPath = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab\\live-perf-desktop-1440.png';
    fs.writeFileSync(scrDeskPath, Buffer.from(scrDesk.data, 'base64'));
    console.log(`📸 Captured live-perf-desktop-1440.png (${fs.statSync(scrDeskPath).size} bytes)`);

    ws.close();
  } finally {
    browserProcess.kill('SIGKILL');
  }
}

run().catch(console.error);
