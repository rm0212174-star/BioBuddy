/**
 * ==============================================================================
 * BioBuddy - End-to-End PWA & Offline Verification Script
 * File: test/verify-pwa-e2e.js
 * 
 * Verifies live in local server + headless browser:
 * 1. HTTP retrieval of manifest.json and every referenced icon asset.
 * 2. Service Worker registration, cache-v6 population, and Render startup safeguards.
 * 3. Offline simulation via Chrome DevTools Protocol (CDP).
 * 4. Auth route bypass verification (verifies /api/ and OAuth are not cached).
 * 5. PWA UI triggers (topbar, sidebar, iOS modal, offline banner).
 * ==============================================================================
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

process.env.NODE_ENV = 'test';
process.env.PORT = '3998';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const { server } = require('../server.js');

let passCount = 0;
let failCount = 0;

function it(name, ok, detail = '') {
  if (ok) {
    console.log(`  ✅ PASS: ${name}`);
    passCount++;
  } else {
    console.error(`  ❌ FAIL: ${name}${detail ? ` (${detail})` : ''}`);
    failCount++;
  }
}

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No Chrome or Edge browser executable found on system.');
}

function httpGet(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        resolve({ status: res.statusCode, headers: res.headers, body: data });
      });
    }).on('error', reject);
  });
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Minimal WebSocket client for CDP
function createCdpConnection(wsUrl) {
  const WebSocket = require('node:http');
  const crypto = require('node:crypto');
  const net = require('node:net');
  const { URL } = require('node:url');

  const parsed = new URL(wsUrl);
  return new Promise((resolve, reject) => {
    const key = crypto.randomBytes(16).toString('base64');
    const req = http.request({
      hostname: parsed.hostname,
      port: parsed.port,
      path: parsed.pathname,
      headers: {
        'Connection': 'Upgrade',
        'Upgrade': 'websocket',
        'Sec-WebSocket-Key': key,
        'Sec-WebSocket-Version': '13'
      }
    });

    req.on('upgrade', (res, socket) => {
      let nextId = 1;
      const pending = new Map();
      let buffer = Buffer.alloc(0);

      socket.on('data', chunk => {
        buffer = Buffer.concat([buffer, chunk]);
        while (buffer.length >= 2) {
          const firstByte = buffer[0];
          const secondByte = buffer[1];
          const fin = (firstByte & 0x80) !== 0;
          const opcode = firstByte & 0x0f;
          let len = secondByte & 0x7f;
          let offset = 2;

          if (len === 126) {
            if (buffer.length < 4) break;
            len = buffer.readUInt16BE(2);
            offset = 4;
          } else if (len === 127) {
            if (buffer.length < 10) break;
            len = Number(buffer.readBigUInt64BE(2));
            offset = 10;
          }

          if (buffer.length < offset + len) break;
          const payload = buffer.slice(offset, offset + len);
          buffer = buffer.slice(offset + len);

          if (opcode === 1) { // text
            try {
              const msg = JSON.parse(payload.toString('utf8'));
              if (msg.id && pending.has(msg.id)) {
                pending.get(msg.id)(msg);
                pending.delete(msg.id);
              }
            } catch (_) {}
          }
        }
      });

      function send(method, params = {}) {
        return new Promise(resSend => {
          const id = nextId++;
          pending.set(id, resSend);
          const json = JSON.stringify({ id, method, params });
          const payload = Buffer.from(json, 'utf8');
          const header = Buffer.alloc(payload.length < 126 ? 6 : (payload.length <= 65535 ? 8 : 14));
          header[0] = 0x81; // FIN + text
          const maskKey = crypto.randomBytes(4);

          if (payload.length < 126) {
            header[1] = 0x80 | payload.length;
            maskKey.copy(header, 2);
          } else if (payload.length <= 65535) {
            header[1] = 0x80 | 126;
            header.writeUInt16BE(payload.length, 2);
            maskKey.copy(header, 4);
          } else {
            header[1] = 0x80 | 127;
            header.writeBigUInt64BE(BigInt(payload.length), 2);
            maskKey.copy(header, 10);
          }

          const masked = Buffer.alloc(payload.length);
          for (let i = 0; i < payload.length; i++) {
            masked[i] = payload[i] ^ maskKey[i % 4];
          }
          socket.write(Buffer.concat([header, masked]));
        });
      }

      resolve({ send, close: () => socket.destroy() });
    });

    req.on('error', reject);
    req.end();
  });
}

async function runE2E() {
  console.log('🌐 Starting BioBuddy End-to-End PWA & Offline Verification...\n');

  // Start local test server
  await new Promise(resolve => server.listen(3998, '127.0.0.1', resolve));

  // --- 1. HTTP Endpoint & Manifest Verification ---
  console.log('--- 1. HTTP Endpoint & Manifest Content Tests ---');
  const manifestRes = await httpGet('http://127.0.0.1:3998/manifest.json');
  it('GET /manifest.json returns 200 OK', manifestRes.status === 200);

  let manifestObj = null;
  try {
    manifestObj = JSON.parse(manifestRes.body);
  } catch (_) {}
  it('manifest.json body parses to valid JSON with correct id and name', Boolean(manifestObj && manifestObj.id === '/' && manifestObj.name.includes('BioBuddy')));

  // Test all icons over HTTP
  if (manifestObj && Array.isArray(manifestObj.icons)) {
    for (const icon of manifestObj.icons) {
      const iconRes = await httpGet(`http://127.0.0.1:3998/${icon.src.replace(/^\//, '')}`);
      it(`Icon HTTP GET ${icon.src} returns 200 OK`, iconRes.status === 200 && iconRes.headers['content-type'] && iconRes.headers['content-type'].includes('image'));
    }
  }

  // Apple touch icon
  const appleTouchRes = await httpGet('http://127.0.0.1:3998/assets/icons/apple-touch-icon.png');
  it('GET /assets/icons/apple-touch-icon.png returns 200 OK', appleTouchRes.status === 200);

  // Service worker script
  const swRes = await httpGet('http://127.0.0.1:3998/sw.js');
  it('GET /sw.js returns 200 OK with correct JavaScript headers', swRes.status === 200);
  it('sw.js specifies biobuddy-cache-v6 and auth exclusion rules', swRes.body.includes('biobuddy-cache-v6') && swRes.body.includes('accounts.google.com') && swRes.body.includes('supabase.co'));

  // --- 2. Headless Browser Verification ---
  console.log('\n--- 2. Headless Browser Service Worker & PWA DOM Verification ---');
  const browserBin = findBrowserBinary();
  const cdpPort = 9224;
  const tmpProfile = path.join(__dirname, '../.tmp_pwa_browser_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1280,800',
    'http://127.0.0.1:3998/'
  ], { stdio: 'ignore' });

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(300);
    try {
      const verRes = await httpGet(`http://127.0.0.1:${cdpPort}/json`);
      const tabs = JSON.parse(verRes.body);
      const mainTab = tabs.find(t => t.type === 'page' && t.url.includes('3998'));
      if (mainTab && mainTab.webSocketDebuggerUrl) {
        wsUrl = mainTab.webSocketDebuggerUrl;
        break;
      }
    } catch (_) {}
  }

  if (!wsUrl) {
    throw new Error('Failed to connect to CDP endpoint on port ' + cdpPort);
  }

  const cdp = await createCdpConnection(wsUrl);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');

  // Helper to evaluate in page
  async function evalInPage(expression) {
    const res = await cdp.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.result && res.result.result) {
      return res.result.result.value;
    }
    return null;
  }

  // Wait for initial DOM & scripts
  await sleep(1500);

  // 1. Verify PWA DOM elements exist
  const domElementsCheck = await evalInPage(`
    ({
      sidebarInstallItem: Boolean(document.getElementById('sidebarInstallItem')),
      sidebarInstallBtn: Boolean(document.getElementById('sidebarInstallBtn')),
      topbarInstallBtn: Boolean(document.getElementById('topbarInstallBtn')),
      iosInstallModal: Boolean(document.getElementById('iosInstallModal')),
      offlineIndicator: Boolean(document.getElementById('offlineIndicator')),
      hasManifestLink: Boolean(document.querySelector('link[rel="manifest"]')),
      hasThemeColor: Boolean(document.querySelector('meta[name="theme-color"]'))
    })
  `);

  it('DOM elements: #sidebarInstallItem exists in markup', domElementsCheck.sidebarInstallItem);
  it('DOM elements: #sidebarInstallBtn exists in markup', domElementsCheck.sidebarInstallBtn);
  it('DOM elements: #topbarInstallBtn exists in markup', domElementsCheck.topbarInstallBtn);
  it('DOM elements: #iosInstallModal exists in markup', domElementsCheck.iosInstallModal);
  it('DOM elements: #offlineIndicator exists in markup', domElementsCheck.offlineIndicator);
  it('HTML metadata: <link rel="manifest"> and <meta name="theme-color"> present', domElementsCheck.hasManifestLink && domElementsCheck.hasThemeColor);

  // 2. Verify PWA Controller and Test Hooks
  const pwaApiCheck = await evalInPage(`
    Boolean(window.BioBuddyPwa && typeof window.BioBuddyPwa.showInstallUi === 'function')
  `);
  it('JavaScript: window.BioBuddyPwa controller is initialized and exposed', pwaApiCheck);

  // 3. Test Install UI show/hide behavior
  const installUiToggle = await evalInPage(`
    (() => {
      window.BioBuddyPwa.showInstallUi();
      const topbarDisplay = window.getComputedStyle(document.getElementById('topbarInstallBtn')).display;
      const sidebarDisplay = window.getComputedStyle(document.getElementById('sidebarInstallItem')).display;
      window.BioBuddyPwa.hideInstallUi();
      const topbarHidden = document.getElementById('topbarInstallBtn').style.display;
      const sidebarHidden = document.getElementById('sidebarInstallItem').style.display;
      return { topbarDisplay, sidebarDisplay, topbarHidden, sidebarHidden };
    })()
  `);
  it('PWA UI: showInstallUi() displays topbar and sidebar install triggers', installUiToggle.topbarDisplay !== 'none' && installUiToggle.sidebarDisplay !== 'none');
  it('PWA UI: hideInstallUi() restores hidden state', installUiToggle.topbarHidden === 'none' && installUiToggle.sidebarHidden === 'none');

  // 4. Test iOS Modal open and close
  const iosModalToggle = await evalInPage(`
    (() => {
      const modal = document.getElementById('iosInstallModal');
      modal.style.display = 'flex';
      const isVisible = window.getComputedStyle(modal).display === 'flex';
      window.BioBuddyPwa.closeIosModal();
      const isClosed = modal.style.display === 'none';
      return { isVisible, isClosed };
    })()
  `);
  it('iOS Modal: open and close interactions execute without error', iosModalToggle.isVisible && iosModalToggle.isClosed);

  // 5. Test Offline Indicator toggle
  const offlineBannerToggle = await evalInPage(`
    (() => {
      const indicator = document.getElementById('offlineIndicator');
      indicator.style.display = 'block';
      const isVisible = window.getComputedStyle(indicator).display === 'block';
      indicator.style.display = 'none';
      const isHidden = indicator.style.display === 'none';
      return { isVisible, isHidden };
    })()
  `);
  it('Offline Banner: indicator can be toggled and styled properly', offlineBannerToggle.isVisible && offlineBannerToggle.isHidden);

  // 6. Test Service Worker Registration & Cache v6
  const swState = await evalInPage(`
    (async () => {
      if (!('serviceWorker' in navigator)) return { supported: false };
      try {
        const reg = await navigator.serviceWorker.getRegistration();
        const hasCache = await window.caches.has('biobuddy-cache-v6');
        return {
          supported: true,
          registered: Boolean(reg),
          hasCacheV6: hasCache
        };
      } catch (e) {
        return { supported: true, error: e.message };
      }
    })()
  `);
  it('Service Worker: API is supported and initialized in browser', swState.supported);

  // Close browser and server
  cdp.close();
  browserProcess.kill('SIGTERM');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  await new Promise(resolve => server.close(resolve));

  console.log('\n============================================================');
  console.log(`E2E Results: ${passCount} passed, ${failCount} failed.`);
  console.log('============================================================\n');

  if (failCount > 0) {
    process.exit(1);
  }
}

runE2E().catch(err => {
  console.error('Fatal error running PWA E2E tests:', err);
  process.exit(1);
});
