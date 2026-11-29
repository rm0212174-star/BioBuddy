/**
 * BioBuddy - Android Mobile PWA Audit Script
 * File: test/audit-android-pwa.js
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

process.env.NODE_ENV = 'test';
process.env.PORT = '3995';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const { server } = require('../server.js');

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

function createCdpConnection(wsUrl) {
  const crypto = require('node:crypto');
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
          header[0] = 0x81;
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

async function auditAndroid() {
  console.log('📱 Starting Android PWA Audit in Headless Mobile Browser...');
  await new Promise(r => server.listen(3995, '127.0.0.1', r));

  const browserBin = findBrowserBinary();
  const cdpPort = 9226;
  const tmpProfile = path.join(__dirname, '../.tmp_android_audit');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  // Emulate Android Mobile Chrome User-Agent
  const androidUa = 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36';

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=390,844',
    `--user-agent=${androidUa}`,
    'http://127.0.0.1:3995/'
  ], { stdio: 'ignore' });

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(300);
    try {
      const verRes = await httpGet(`http://127.0.0.1:${cdpPort}/json`);
      const tabs = JSON.parse(verRes.body);
      const mainTab = tabs.find(t => t.type === 'page' && t.url.includes('3995'));
      if (mainTab && mainTab.webSocketDebuggerUrl) {
        wsUrl = mainTab.webSocketDebuggerUrl;
        break;
      }
    } catch (_) {}
  }

  if (!wsUrl) throw new Error('Could not connect to CDP');
  const cdp = await createCdpConnection(wsUrl);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');

  async function evalInPage(expression) {
    const res = await cdp.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    return res.result && res.result.result ? res.result.result.value : null;
  }

  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });

  await sleep(1500);

  // Check state on Android initial load (before any beforeinstallprompt has fired)
  const initialAndroidState = await evalInPage(`
    (() => {
      try {
        const topbarBtn = document.getElementById('topbarInstallBtn');
        const sidebarItem = document.getElementById('sidebarInstallItem');
        const androidModal = document.getElementById('androidInstallModal');
        const topbarRect = topbarBtn ? topbarBtn.getBoundingClientRect() : null;
        return {
          topbarStyleDisplay: topbarBtn ? topbarBtn.style.display : null,
          topbarComputedDisplay: topbarBtn ? window.getComputedStyle(topbarBtn).display : null,
          sidebarStyleDisplay: sidebarItem ? sidebarItem.style.display : null,
          sidebarComputedDisplay: sidebarItem ? window.getComputedStyle(sidebarItem).display : null,
          hasPwaApi: Boolean(window.BioBuddyPwa),
          isAndroid: window.BioBuddyPwa ? window.BioBuddyPwa.isAndroid : null,
          isStandalone: window.BioBuddyPwa ? window.BioBuddyPwa.isStandalone() : null,
          androidModalPresent: Boolean(androidModal),
          topbarBtnRect: topbarRect ? {
            x: Math.round(topbarRect.x),
            y: Math.round(topbarRect.y),
            width: Math.round(topbarRect.width),
            height: Math.round(topbarRect.height)
          } : null
        };
      } catch (err) {
        return { error: err.message, stack: err.stack };
      }
    })()
  `);

  console.log('\n[1. Initial Android State on Mobile Load]:');
  console.log(JSON.stringify(initialAndroidState, null, 2));

  // Test clicking topbar install button when beforeinstallprompt has not fired:
  // Should open androidInstallModal with clear instructions!
  const clickFallbackTest = await evalInPage(`
    (() => {
      const topbarBtn = document.getElementById('topbarInstallBtn');
      const androidModal = document.getElementById('androidInstallModal');
      topbarBtn.click();
      const modalDisplay = window.getComputedStyle(androidModal).display;
      window.BioBuddyPwa.closeAndroidModal();
      const modalClosed = androidModal.style.display === 'none';
      return { modalDisplay, modalClosed };
    })()
  `);

  console.log('\n[2. Android Fallback Modal Interaction Test]:');
  console.log(JSON.stringify(clickFallbackTest, null, 2));

  // Test when native beforeinstallprompt is captured:
  const promptExecutionTest = await evalInPage(`
    (async () => {
      let promptCalled = false;
      const mockPrompt = {
        prompt: () => { promptCalled = true; },
        userChoice: Promise.resolve({ outcome: 'accepted' })
      };
      window.BioBuddyPwa.onBeforeInstallPrompt(mockPrompt);
      await window.BioBuddyPwa.handleInstallClick();
      return { promptCalled, promptCleared: window.BioBuddyPwa.getDeferredPrompt() === null };
    })()
  `);

  console.log('\n[3. Native beforeinstallprompt Execution Test]:');
  console.log(JSON.stringify(promptExecutionTest, null, 2));

  cdp.close();
  browserProcess.kill('SIGTERM');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  await new Promise(r => server.close(r));
}

auditAndroid().catch(console.error);
