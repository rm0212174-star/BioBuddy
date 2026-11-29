const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const http = require('http');

const ARTIFACT_DIR = 'C:/Users/ACER/.gemini/antigravity/brain/042b85dc-93d5-46b2-a324-670841e3beab';
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const REMOTE_PORT = 9224;

const pagesToCapture = [
  { url: 'https://biobuddy-2wq3.onrender.com/library', name: 'live-seo-library-hub-desktop-1440.png', width: 1440, height: 900 },
  { url: 'https://biobuddy-2wq3.onrender.com/library/western-blot', name: 'live-seo-western-blot-desktop-1440.png', width: 1440, height: 900 },
  { url: 'https://biobuddy-2wq3.onrender.com/library/enzyme-kinetics', name: 'live-seo-enzyme-kinetics-desktop-1440.png', width: 1440, height: 900 },
  { url: 'https://biobuddy-2wq3.onrender.com/library/sequence-alignment', name: 'live-seo-sequence-alignment-mobile-390.png', width: 390, height: 844 },
  { url: 'https://biobuddy-2wq3.onrender.com/library/rt-qpcr', name: 'live-seo-rt-qpcr-mobile-390.png', width: 390, height: 844 }
];

async function launchChrome() {
  const chromeProcess = spawn(CHROME_PATH, [
    `--remote-debugging-port=${REMOTE_PORT}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-extensions',
    '--user-data-dir=C:/Users/ACER/AppData/Local/Temp/chrome-cdp-seo'
  ]);
  await new Promise(r => setTimeout(r, 2000));
  return chromeProcess;
}

function getCdpWsUrl() {
  return new Promise((resolve, reject) => {
    http.get(`http://127.0.0.1:${REMOTE_PORT}/json`, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const pages = JSON.parse(data);
        resolve(pages[0].webSocketDebuggerUrl);
      });
    }).on('error', reject);
  });
}

async function capture() {
  console.log('Launching Chrome for live production visual verification...');
  const chrome = await launchChrome();

  const WebSocket = require('ws');
  const wsUrl = await getCdpWsUrl();
  const ws = new WebSocket(wsUrl);

  await new Promise(r => ws.on('open', r));
  let msgId = 1;

  function sendCommand(method, params = {}) {
    return new Promise(resolve => {
      const id = msgId++;
      function handler(raw) {
        const msg = JSON.parse(raw);
        if (msg.id === id) {
          ws.off('message', handler);
          resolve(msg.result);
        }
      }
      ws.on('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await sendCommand('Page.enable');
  await sendCommand('DOM.enable');

  for (const page of pagesToCapture) {
    console.log(`Capturing ${page.url} at ${page.width}x${page.height}...`);
    await sendCommand('Emulation.setDeviceMetricsOverride', {
      width: page.width,
      height: page.height,
      deviceScaleFactor: 1,
      mobile: page.width < 500
    });

    await sendCommand('Page.navigate', { url: page.url });
    await new Promise(r => setTimeout(r, 3500));

    const snap = await sendCommand('Page.captureScreenshot', { format: 'png' });
    const filePath = path.join(ARTIFACT_DIR, page.name);
    fs.writeFileSync(filePath, Buffer.from(snap.data, 'base64'));
    console.log(`Saved screenshot to ${filePath}`);
  }

  ws.close();
  chrome.kill();
  console.log('All live screenshots captured successfully.');
}

capture().catch(err => {
  console.error('Screenshot capture failed:', err);
  process.exit(1);
});
