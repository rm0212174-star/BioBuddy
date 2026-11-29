const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const http = require('http');

const ARTIFACT_DIR = 'C:/Users/ACER/.gemini/antigravity/brain/042b85dc-93d5-46b2-a324-670841e3beab';
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const REMOTE_PORT = 9235;
const SERVER_PORT = 4022;

const targets = [
  { url: `http://127.0.0.1:${SERVER_PORT}/#study-material`, name: 'study-material-hub-desktop-1440.png', width: 1440, height: 900 },
  { url: `http://127.0.0.1:${SERVER_PORT}/#study-material`, name: 'study-material-hub-mobile-390.png', width: 390, height: 844 },
  { url: `http://127.0.0.1:${SERVER_PORT}/#study-material/molecular-biology/mb-ch1-dna-replication-fork`, name: 'study-material-chapter-desktop-1440.png', width: 1440, height: 900 },
  { url: `http://127.0.0.1:${SERVER_PORT}/#study-material/biochemistry/biochem-ch2-enzyme-kinetics-derivation`, name: 'study-material-chapter-mobile-390.png', width: 390, height: 844 },
  { url: `http://127.0.0.1:${SERVER_PORT}/#study-material/genetic-engineering/ge-ch1-restriction-enzymes-ligase`, name: 'study-material-chapter-tablet-768.png', width: 768, height: 1024 }
];

async function launchLocalServer() {
  process.env.PORT = SERVER_PORT;
  process.env.NODE_ENV = 'test';
  const { server } = require('../server.js');
  return new Promise((resolve) => {
    server.listen(SERVER_PORT, '127.0.0.1', () => {
      console.log(`Test server running at http://127.0.0.1:${SERVER_PORT}`);
      resolve(server);
    });
  });
}

async function launchChrome() {
  const chromeProcess = spawn(CHROME_PATH, [
    `--remote-debugging-port=${REMOTE_PORT}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--user-data-dir=C:/Users/ACER/AppData/Local/Temp/chrome-cdp-sm-shots'
  ]);
  await new Promise(r => setTimeout(r, 2000));
  return chromeProcess;
}

function getCdpWsUrl() {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:${REMOTE_PORT}/json`, (res) => {
      let raw = '';
      res.on('data', chunk => raw += chunk);
      res.on('end', () => {
        try {
          const list = JSON.parse(raw);
          const page = list.find(t => t.type === 'page') || list[0];
          if (page && page.webSocketDebuggerUrl) {
            resolve(page.webSocketDebuggerUrl);
          } else {
            reject(new Error('No page target found'));
          }
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function capture() {
  console.log('Starting local server...');
  await launchLocalServer();

  console.log('Launching headless Chrome...');
  const chrome = await launchChrome();

  const wsUrl = await getCdpWsUrl();
  console.log('Connected to CDP at:', wsUrl);

  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let msgId = 1;
  function sendCommand(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = msgId++;
      function onMessage(event) {
        const msg = JSON.parse(event.data);
        if (msg.id === id) {
          ws.removeEventListener('message', onMessage);
          if (msg.error) reject(new Error(msg.error.message));
          else resolve(msg);
        }
      }
      ws.addEventListener('message', onMessage);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await sendCommand('Page.enable');
  await sendCommand('DOM.enable');

  for (const t of targets) {
    console.log(`Capturing ${t.name} at ${t.width}x${t.height}...`);
    await sendCommand('Emulation.setDeviceMetricsOverride', {
      width: t.width,
      height: t.height,
      deviceScaleFactor: 1,
      mobile: t.width < 500
    });

    await sendCommand('Page.navigate', { url: t.url });
    // Allow React/DOM and KaTeX rendering
    await new Promise(r => setTimeout(r, 3000));

    const snap = await sendCommand('Page.captureScreenshot', { format: 'png' });
    const filePath = path.join(ARTIFACT_DIR, t.name);
    fs.writeFileSync(filePath, Buffer.from(snap.result.data, 'base64'));
    console.log(`Saved screenshot to ${filePath}`);
  }

  ws.close();
  chrome.kill();
  console.log('All Study Material screenshots captured successfully.');
  process.exit(0);
}

capture().catch(err => {
  console.error('Screenshot capture failed:', err);
  process.exit(1);
});
