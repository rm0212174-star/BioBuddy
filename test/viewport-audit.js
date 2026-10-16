/**
 * BioBuddy - Automated Headless Viewport Layout & Zero-Overflow Test
 * Tests viewports: 320, 360, 375, 390, 414, 430, 768, 1024, 1440 pixels
 * Tests all key application views across mobile, tablet, and desktop
 */

const http = require('node:http');
const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

// Set test environment
process.env.NODE_ENV = 'test';
process.env.PORT = '3997';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const { server } = require('../server.js');

const VIEWPORTS = [320, 360, 375, 390, 412, 414, 430, 768, 1024, 1440];
const VIEWS = ['#dashboard', '#equipment', '#diagrams', '#question-bank', '#career', '#research-finder', '#arcade', '#leaderboard', '#profile', '#sequence-lab', '#graph-studio', '#bio-excel', '#ask-ai', '#virtual-lab', '#multiomics', '#eln'];

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No Chrome or Edge browser executable found on system.');
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runAudit() {
  console.log('📱 Starting BioBuddy Multi-Viewport & Multi-View Headless Layout Audit...\n');

  await new Promise(resolve => server.listen(3997, '0.0.0.0', resolve));

  const browserBin = findBrowserBinary();
  const cdpPort = 9223;

  const tmpProfile = path.join(__dirname, '../.tmp_browser_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    'http://127.0.0.1:3997/'
  ], { stdio: 'ignore' });

  // Wait for CDP endpoint
  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(300);
    try {
      const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find(t => t.type === 'page');
        if (page && page.webSocketDebuggerUrl) {
          wsUrl = page.webSocketDebuggerUrl;
          break;
        }
      }
    } catch (_) {}
  }

  if (!wsUrl) {
    browserProcess.kill();
    server.close();
    throw new Error('Could not connect to browser CDP WebSocket');
  }

  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let nextMsgId = 1;
  const pendingRequests = new Map();

  ws.onmessage = (event) => {
    try {
      const msg = JSON.parse(event.data);
      if (msg.id && pendingRequests.has(msg.id)) {
        const { resolve, reject } = pendingRequests.get(msg.id);
        pendingRequests.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    } catch (_) {}
  };

  function sendCdp(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = nextMsgId++;
      pendingRequests.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await sendCdp('Page.enable');
  await sendCdp('Runtime.enable');

  // Allow DOM to settle and opening screen to clear
  await sleep(800);

  let totalPassed = 0;
  let totalChecked = 0;

  // 1. Audit Dashboard across all 9 viewports
  console.log('--- Testing Dashboard View across all 9 Viewports ---');
  for (const width of VIEWPORTS) {
    totalChecked++;
    const isMobile = width <= 768;

    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width: width,
      height: 850,
      deviceScaleFactor: 1,
      mobile: isMobile
    });

    await sendCdp('Runtime.evaluate', {
      expression: `window.dispatchEvent(new Event('resize'));`
    });

    await sleep(150);

    const evalRes = await sendCdp('Runtime.evaluate', {
      expression: `(() => {
        const doc = document.documentElement;
        const scrollW = doc.scrollWidth;
        const innerW = window.innerWidth;
        const bodyScrollW = document.body ? document.body.scrollWidth : scrollW;
        const maxScroll = Math.max(scrollW, bodyScrollW);
        const isOverflow = maxScroll > innerW + 2;

        return {
          scrollW: maxScroll,
          innerW,
          isOverflow
        };
      })()`,
      returnByValue: true
    });

    const info = evalRes?.result?.value;
    const passed = info && !info.isOverflow;
    if (passed) totalPassed++;

    const mark = passed ? '✅ PASS' : '❌ FAIL';
    console.log(`  ${mark}: Dashboard at ${width}px | Scroll: ${info?.scrollW}px, Viewport: ${info?.innerW}px`);
  }

  // 2. Audit All Views across Android Viewports (320, 360, 375, 390, 412px)
  const ANDROID_WIDTHS = [320, 360, 375, 390, 412];
  for (const mWidth of ANDROID_WIDTHS) {
    console.log(`\n--- Testing All Views at Android Mobile ${mWidth}px ---`);
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width: mWidth,
      height: 850,
      deviceScaleFactor: 1,
      mobile: true
    });
    await sleep(80);

    for (const viewHash of VIEWS) {
      totalChecked++;
      await sendCdp('Runtime.evaluate', {
        expression: `window.location.hash = '${viewHash}'; window.dispatchEvent(new Event('hashchange'));`
      });
      await sleep(100);

      const evalRes = await sendCdp('Runtime.evaluate', {
        expression: `(() => {
          const doc = document.documentElement;
          const maxScroll = Math.max(doc.scrollWidth, document.body ? document.body.scrollWidth : 0);
          const innerW = window.innerWidth;
          return {
            view: '${viewHash}',
            scrollW: maxScroll,
            innerW,
            isOverflow: maxScroll > innerW + 2
          };
        })()`,
        returnByValue: true
      });

      const info = evalRes?.result?.value;
      const passed = info && !info.isOverflow;
      if (passed) totalPassed++;

      const mark = passed ? '✅ PASS' : '❌ FAIL';
      if (!passed || mWidth === 360 || mWidth === 320) {
        console.log(`  ${mark}: View ${viewHash.padEnd(18)} at ${mWidth}px | Scroll: ${info?.scrollW}px, Viewport: ${info?.innerW}px`);
      }
    }
  }

  // Cleanup
  ws.close();
  browserProcess.kill();
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  await new Promise(resolve => server.close(resolve));

  console.log(`\n======================================================`);
  console.log(`Multi-Viewport & Multi-View Audit: ${totalPassed}/${totalChecked} tests passed.`);
  console.log(`======================================================\n`);

  process.exit(totalPassed === totalChecked ? 0 : 1);
}

runAudit().catch((err) => {
  console.error('Audit failed with error:', err);
  try { server.close(); } catch (_) {}
  process.exit(1);
});
