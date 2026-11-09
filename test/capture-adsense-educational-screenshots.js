/**
 * Script: capture-adsense-educational-screenshots.js
 * Uses Chrome DevTools Protocol (CDP) to render and capture high-resolution screenshots
 * of the new educational pages and enriched homepage across Desktop (1440px) and Mobile (390px iPhone)
 */

const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');
const { spawn } = require('node:child_process');
const { server } = require('../server.js');

const PORT = 4022;
const ARTIFACT_DIR = path.resolve('C:/Users/ACER/.gemini/antigravity/brain/042b85dc-93d5-46b2-a324-670841e3beab');

function findChrome() {
  const paths = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Users/ACER/AppData/Local/Google/Chrome/Application/chrome.exe'
  ];
  for (const p of paths) {
    if (fs.existsSync(p)) return p;
  }
  return 'chrome.exe';
}

async function sendCDP(wsUrl, method, params = {}) {
  const WebSocket = require('ws');
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const id = Math.floor(Math.random() * 100000);
    ws.on('open', () => {
      ws.send(JSON.stringify({ id, method, params }));
    });
    ws.on('message', data => {
      const msg = JSON.parse(data);
      if (msg.id === id) {
        ws.close();
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
    ws.on('error', reject);
  });
}

async function captureUrl(chromePath, url, viewport, outFileName) {
  const profileDir = path.join(__dirname, `../.tmp_browser_adsense_${viewport.width}_${Date.now()}`);
  if (!fs.existsSync(profileDir)) fs.mkdirSync(profileDir, { recursive: true });

  const remotePort = 9222 + Math.floor(Math.random() * 500);
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    `--remote-debugging-port=${remotePort}`,
    `--user-data-dir=${profileDir}`,
    `--window-size=${viewport.width},${viewport.height}`,
    '--disable-gpu',
    '--no-sandbox',
    url
  ]);

  try {
    let wsUrl = null;
    for (let i = 0; i < 30; i++) {
      await new Promise(r => setTimeout(r, 300));
      try {
        const resList = await fetch(`http://127.0.0.1:${remotePort}/json/list`);
        if (resList.ok) {
          const list = await resList.json();
          const target = list.find(t => t.type === 'page' && (!t.url || !t.url.startsWith('chrome-extension://')));
          if (target && target.webSocketDebuggerUrl) {
            wsUrl = target.webSocketDebuggerUrl;
            break;
          }
        }
      } catch (_) {}
    }

    if (!wsUrl) throw new Error('Could not connect to Chrome page debugging endpoint');

    // Emulate device metrics
    await sendCDP(wsUrl, 'Emulation.setDeviceMetricsOverride', {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 2,
      mobile: viewport.isMobile || false
    });

    // Wait for page rendering
    await new Promise(r => setTimeout(r, 2000));

    // Capture screenshot
    const shotResult = await sendCDP(wsUrl, 'Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: false
    });

    const outPath = path.join(ARTIFACT_DIR, outFileName);
    fs.writeFileSync(outPath, Buffer.from(shotResult.data, 'base64'));
    console.log(`[Captured] ${outFileName} (${viewport.width}x${viewport.height}) -> ${outPath}`);
  } finally {
    try { chromeProc.kill('SIGKILL'); } catch (_) {}
    try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch (_) {}
  }
}

async function main() {
  await new Promise(resolve => server.listen(PORT, resolve));
  console.log(`Server running on port ${PORT}`);

  const chromePath = findChrome();
  console.log('Using Chrome:', chromePath);

  const targets = [
    {
      url: `http://127.0.0.1:${PORT}/about`,
      viewport: { width: 1440, height: 900, isMobile: false },
      file: 'adsense-about-desktop-1440.png'
    },
    {
      url: `http://127.0.0.1:${PORT}/about`,
      viewport: { width: 390, height: 844, isMobile: true },
      file: 'adsense-about-mobile-390.png'
    },
    {
      url: `http://127.0.0.1:${PORT}/resources`,
      viewport: { width: 1440, height: 900, isMobile: false },
      file: 'adsense-resources-desktop-1440.png'
    },
    {
      url: `http://127.0.0.1:${PORT}/resources`,
      viewport: { width: 390, height: 844, isMobile: true },
      file: 'adsense-resources-mobile-390.png'
    },
    {
      url: `http://127.0.0.1:${PORT}/`,
      viewport: { width: 1440, height: 900, isMobile: false },
      file: 'adsense-homepage-educational-desktop-1440.png'
    },
    {
      url: `http://127.0.0.1:${PORT}/`,
      viewport: { width: 390, height: 844, isMobile: true },
      file: 'adsense-homepage-educational-mobile-390.png'
    }
  ];

  for (const t of targets) {
    try {
      await captureUrl(chromePath, t.url, t.viewport, t.file);
    } catch (err) {
      console.error(`Failed to capture ${t.file}:`, err.message);
    }
  }

  server.close();
  console.log('Finished capturing all verification screenshots.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
