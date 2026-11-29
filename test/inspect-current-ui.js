const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const WebSocket = require('ws');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

async function capture() {
  const browserBin = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const cdpPort = 9520;
  const tmpProfile = path.join(__dirname, '.tmp_inspect_browser');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browser = spawn(browserBin, [
    '--headless=new',
    '--remote-debugging-port=' + cdpPort,
    '--no-sandbox',
    '--disable-gpu',
    '--disable-extensions',
    '--user-data-dir=' + tmpProfile,
    '--window-size=1440,900'
  ]);

  await new Promise(r => setTimeout(r, 1500));
  const res = await fetch('http://127.0.0.1:' + cdpPort + '/json/list');
  const list = await res.json();
  const target = list.find(t => t.type === 'page' && !t.url.startsWith('chrome-extension://'));
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);

  let id = 1;
  const send = (method, params={}) => new Promise(resolve => {
    const cur = id++;
    const handler = (m) => {
      const msg = JSON.parse(m);
      if (msg.id === cur) {
        ws.off('message', handler);
        resolve(msg.result);
      }
    };
    ws.on('message', handler);
    ws.send(JSON.stringify({ id: cur, method, params }));
  });

  await send('Page.enable');

  async function takeScreenshot(url, width, height, mobile, outName) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
    await send('Page.navigate', { url });
    await new Promise(r => setTimeout(r, 3000));

    // Force hide splash screen if still around
    await send('Runtime.evaluate', {
      expression: `(() => {
        const s = document.getElementById('appOpeningScreen');
        if (s) s.remove();
        if (typeof switchView === 'function') {
          if (location.hash.includes('bioinformatics')) switchView('bioinformatics');
          if (location.hash.includes('sequence-lab')) switchView('sequenceLab');
        }
      })()`
    });
    await new Promise(r => setTimeout(r, 1000));

    const ss = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    const buffer = Buffer.from(ss.data, 'base64');
    const outPath = path.join(ARTIFACT_DIR, outName);
    fs.writeFileSync(outPath, buffer);
    console.log(`Saved screenshot: ${outPath} (${width}x${height})`);
  }

  console.log('Capturing Desktop 1440px on #bioinformatics...');
  await takeScreenshot('https://biobuddy-2wq3.onrender.com/#bioinformatics', 1440, 900, false, 'broken-bioinformatics-desktop-1440.png');

  console.log('Capturing Mobile 390px on #bioinformatics...');
  await takeScreenshot('https://biobuddy-2wq3.onrender.com/#bioinformatics', 390, 844, true, 'broken-bioinformatics-mobile-390.png');

  console.log('Capturing Desktop 1440px on #sequence-lab...');
  await takeScreenshot('https://biobuddy-2wq3.onrender.com/#sequence-lab', 1440, 900, false, 'broken-sequence-lab-desktop-1440.png');

  browser.kill();
  console.log('Done capturing!');
}

capture().catch(console.error);
