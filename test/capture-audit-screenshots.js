const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const http = require('http');

const ARTIFACT_DIR = 'C:/Users/ACER/.gemini/antigravity/brain/042b85dc-93d5-46b2-a324-670841e3beab';
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const REMOTE_PORT = 9233;

const targets = [
  { url: 'https://biobuddy-2wq3.onrender.com/library/western-blot', name: 'audit-western-blot-desktop-1440.png', width: 1440, height: 900 },
  { url: 'https://biobuddy-2wq3.onrender.com/library/western-blot', name: 'audit-western-blot-mobile-390.png', width: 390, height: 844 },
  { url: 'https://biobuddy-2wq3.onrender.com/library/restriction-digestion', name: 'audit-restriction-digestion-desktop-1440.png', width: 1440, height: 900 },
  { url: 'https://biobuddy-2wq3.onrender.com/library/enzyme-kinetics', name: 'audit-enzyme-kinetics-desktop-1440.png', width: 1440, height: 900 },
  { url: 'https://biobuddy-2wq3.onrender.com/library/rt-qpcr', name: 'audit-rt-qpcr-desktop-1440.png', width: 1440, height: 900 }
];

async function launchChrome() {
  const chromeProcess = spawn(CHROME_PATH, [
    `--remote-debugging-port=${REMOTE_PORT}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--user-data-dir=C:/Users/ACER/AppData/Local/Temp/chrome-cdp-audit-shots'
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
          resolve(msg);
        }
      }
      ws.on('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await sendCommand('Page.enable');

  for (const t of targets) {
    console.log(`Capturing ${t.name} at ${t.width}x${t.height}...`);
    await sendCommand('Emulation.setDeviceMetricsOverride', {
      width: t.width,
      height: t.height,
      deviceScaleFactor: 1,
      mobile: t.width < 500
    });

    await sendCommand('Page.navigate', { url: t.url });
    // wait for render
    await new Promise(r => setTimeout(r, 3500));

    const snap = await sendCommand('Page.captureScreenshot', { format: 'png' });
    const filePath = path.join(ARTIFACT_DIR, t.name);
    fs.writeFileSync(filePath, Buffer.from(snap.result.data, 'base64'));
    console.log(`Saved screenshot to ${filePath}`);
  }

  ws.close();
  chrome.kill();
  console.log('Audit screenshots captured successfully.');
}

capture().catch(err => {
  console.error('Screenshot capture failed:', err);
  process.exit(1);
});
