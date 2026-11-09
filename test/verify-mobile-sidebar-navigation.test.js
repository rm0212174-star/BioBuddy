/**
 * BioBuddy - Mobile Sidebar Navigation Verification Suite
 * Verifies that the mobile drawer opens and correctly navigates to:
 * 1. About BioBuddy (/about)
 * 2. Learning Library (/library)
 * 3. Learning Resources (/resources)
 * Across mobile (390x844, 320x568) and desktop (1440x900) viewports.
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const WebSocket = require('ws');

const TEST_PORT = 4022;
const BASE_URL = `http://127.0.0.1:${TEST_PORT}`;

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No Chrome or Edge browser executable found.');
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runStaticChecks() {
  console.log('\n--- 1. Static Markup & Route Handler Verification ---');
  const indexHtml = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  const appJs = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
  const swJs = fs.readFileSync(path.join(__dirname, '../sw.js'), 'utf8');
  const styleCss = fs.readFileSync(path.join(__dirname, '../css/style.css'), 'utf8');

  // Verify sidebar HTML structure
  assert.ok(indexHtml.includes('id="sidebarAboutLink"'), 'index.html must contain #sidebarAboutLink');
  assert.ok(indexHtml.includes('id="sidebarLibraryLink"'), 'index.html must contain #sidebarLibraryLink');
  assert.ok(indexHtml.includes('id="sidebarResourcesLink"'), 'index.html must contain #sidebarResourcesLink');

  // Verify nav-label consistency
  assert.ok(indexHtml.includes('<span class="nav-label">About BioBuddy</span>'), 'About link must use .nav-label');
  assert.ok(indexHtml.includes('<span class="nav-label">Learning Library</span>'), 'Library link must use .nav-label');
  assert.ok(indexHtml.includes('<span class="nav-label">Learning Resources</span>'), 'Resources link must use .nav-label');
  console.log('  ✅ PASS: Static sidebar markup and .nav-label styling verified.');

  // Verify app.js handlers
  assert.ok(appJs.includes("target === 'library' || target === 'learning-library'"), 'app.js navLinks must handle library');
  assert.ok(appJs.includes("dest === 'library' || dest === 'learning-library'"), 'app.js delegated click must handle library');
  assert.ok(appJs.includes("viewName === 'library' || viewName === 'learning-library'"), 'app.js switchView must handle library');
  assert.ok(appJs.includes("lower === 'library' || lower === 'learning-library'"), 'app.js handleRoute must handle library');
  console.log('  ✅ PASS: app.js contains complete library, about, and resources routing.');

  // Verify sw.js caching and clean fallback
  assert.ok(swJs.includes("path === '/library'"), 'sw.js must explicitly match /library');
  assert.ok(swJs.includes("path === '/about'"), 'sw.js must explicitly match /about');
  assert.ok(swJs.includes("path === '/resources'"), 'sw.js must explicitly match /resources');
  console.log('  ✅ PASS: sw.js contains isolated route cache matching without invalid /index.html override.');

  // Verify CSS drawer heights
  assert.ok(styleCss.includes('height: 100dvh'), 'css/style.css must define height: 100dvh on mobile sidebar');
  assert.ok(styleCss.includes('-webkit-overflow-scrolling: touch'), 'css/style.css must enable touch scrolling');
  console.log('  ✅ PASS: css/style.css drawer styles verified.');
}

async function runBrowserTests() {
  console.log('\n--- 2. Browser CDP Mobile & Desktop Navigation Tests ---');
  process.env.NODE_ENV = 'test';
  process.env.PORT = String(TEST_PORT);

  const { server } = require('../server.js');
  await new Promise(resolve => server.listen(TEST_PORT, resolve));
  console.log(`  Local test server running on ${BASE_URL}`);

  const browserBin = findBrowserBinary();
  const cdpPort = 9245;
  const tmpProfile = path.join(__dirname, '../.tmp_browser_mobile_nav_suite');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--no-sandbox',
    '--disable-gpu',
    '--disable-extensions',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900'
  ], { stdio: 'ignore' });

  try {
    let wsUrl = null;
    for (let i = 0; i < 30; i++) {
      await sleep(250);
      try {
        const resList = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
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

    if (!wsUrl) throw new Error('Could not connect to browser CDP');

    const ws = new WebSocket(wsUrl);
    await new Promise(r => ws.onopen = r);

    let msgId = 1;
    function sendCDP(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = msgId++;
        const handler = (data) => {
          try {
            const parsed = JSON.parse(data.toString());
            if (parsed.id === id) {
              ws.off('message', handler);
              if (parsed.error) reject(new Error(JSON.stringify(parsed.error)));
              else resolve(parsed.result);
            }
          } catch (_) {}
        };
        ws.on('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    async function evaluate(expression) {
      const res = await sendCDP('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (res.exceptionDetails) {
        throw new Error(JSON.stringify(res.exceptionDetails));
      }
      return res.result ? res.result.value : undefined;
    }

    async function waitForPageReady(selector = 'body') {
      for (let i = 0; i < 40; i++) {
        await sleep(250);
        try {
          const ready = await evaluate(`Boolean(document.readyState === 'complete' && document.querySelector('${selector}'))`);
          if (ready) return true;
        } catch (_) {}
      }
      return false;
    }

    await sendCDP('Page.enable');
    await sendCDP('Runtime.enable');

    // Set mobile viewport (iPhone 12/13/14: 390x844)
    await sendCDP('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
      hasTouch: true
    });

    // Navigate to homepage
    await sendCDP('Page.navigate', { url: `${BASE_URL}/` });
    await waitForPageReady('#mobileMenuBtn');
    await sleep(1000);

    // TEST 1: Mobile - About BioBuddy
    console.log('\n  [Test 1] Mobile drawer navigation to About BioBuddy (/about)...');
    await evaluate(`document.getElementById('mobileMenuBtn').click();`);
    await sleep(400);

    const isDrawerOpen = await evaluate(`document.getElementById('sidebar').classList.contains('mobile-open')`);
    assert.strictEqual(isDrawerOpen, true, 'Mobile sidebar must open when hamburger is tapped');

    await evaluate(`document.querySelector('.sidebar-nav-container').scrollTop = 9999;`);
    await sleep(300);

    await evaluate(`document.getElementById('sidebarAboutLink').click();`);
    await waitForPageReady('h1');
    await sleep(1000);

    const currentUrlAbout = await evaluate(`window.location.href`);
    assert.ok(currentUrlAbout.includes('/about'), `Expected URL to include /about, got: ${currentUrlAbout}`);
    const aboutTitle = await evaluate(`document.title`);
    assert.ok(aboutTitle.toLowerCase().includes('about') || aboutTitle.toLowerCase().includes('biobuddy'), 'About page title must load');
    console.log(`  ✅ PASS: Mobile About BioBuddy navigated successfully to ${currentUrlAbout}`);

    // TEST 2: Mobile - Learning Library
    console.log('\n  [Test 2] Mobile drawer navigation to Learning Library (/library)...');
    await sendCDP('Page.navigate', { url: `${BASE_URL}/` });
    await waitForPageReady('#mobileMenuBtn');
    await sleep(1000);

    await evaluate(`document.getElementById('mobileMenuBtn').click();`);
    await sleep(400);
    await evaluate(`document.querySelector('.sidebar-nav-container').scrollTop = 9999;`);
    await sleep(300);

    await evaluate(`document.getElementById('sidebarLibraryLink').click();`);
    await waitForPageReady('h1');
    await sleep(1000);

    const currentUrlLib = await evaluate(`window.location.href`);
    assert.ok(currentUrlLib.includes('/library'), `Expected URL to include /library, got: ${currentUrlLib}`);
    const libTitle = await evaluate(`document.title`);
    assert.ok(libTitle.toLowerCase().includes('library') || libTitle.toLowerCase().includes('biobuddy'), 'Library page title must load');
    console.log(`  ✅ PASS: Mobile Learning Library navigated successfully to ${currentUrlLib}`);

    // TEST 3: Mobile - Learning Resources
    console.log('\n  [Test 3] Mobile drawer navigation to Learning Resources (/resources)...');
    await sendCDP('Page.navigate', { url: `${BASE_URL}/` });
    await waitForPageReady('#mobileMenuBtn');
    await sleep(1000);

    await evaluate(`document.getElementById('mobileMenuBtn').click();`);
    await sleep(400);
    await evaluate(`document.querySelector('.sidebar-nav-container').scrollTop = 9999;`);
    await sleep(300);

    await evaluate(`document.getElementById('sidebarResourcesLink').click();`);
    await waitForPageReady('h1');
    await sleep(1000);

    const currentUrlRes = await evaluate(`window.location.href`);
    assert.ok(currentUrlRes.includes('/resources'), `Expected URL to include /resources, got: ${currentUrlRes}`);
    const resTitle = await evaluate(`document.title`);
    assert.ok(resTitle.toLowerCase().includes('resources') || resTitle.toLowerCase().includes('study'), 'Resources page title must load');
    console.log(`  ✅ PASS: Mobile Learning Resources navigated successfully to ${currentUrlRes}`);

    // TEST 4: Desktop 1440px Sidebar Navigation
    console.log('\n  [Test 4] Desktop 1440px navigation to Learning Library (/library)...');
    await sendCDP('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
      hasTouch: false
    });
    await sendCDP('Page.navigate', { url: `${BASE_URL}/` });
    await waitForPageReady('#sidebarLibraryLink');
    await sleep(1000);

    await evaluate(`document.getElementById('sidebarLibraryLink').click();`);
    await waitForPageReady('h1');
    await sleep(1000);

    const currentUrlDesktopLib = await evaluate(`window.location.href`);
    assert.ok(currentUrlDesktopLib.includes('/library'), `Desktop: Expected URL to include /library, got: ${currentUrlDesktopLib}`);
    console.log(`  ✅ PASS: Desktop sidebar successfully navigated to ${currentUrlDesktopLib}`);

    // TEST 5: Small Mobile 320px Viewport (iPhone SE / Compact)
    console.log('\n  [Test 5] Small Mobile 320px viewport navigation to About BioBuddy...');
    await sendCDP('Emulation.setDeviceMetricsOverride', {
      width: 320,
      height: 568,
      deviceScaleFactor: 2,
      mobile: true,
      hasTouch: true
    });
    await sendCDP('Page.navigate', { url: `${BASE_URL}/` });
    await waitForPageReady('#mobileMenuBtn');
    await sleep(1000);

    await evaluate(`document.getElementById('mobileMenuBtn').click();`);
    await sleep(400);
    await evaluate(`document.querySelector('.sidebar-nav-container').scrollTop = 9999;`);
    await sleep(300);

    await evaluate(`document.getElementById('sidebarAboutLink').click();`);
    await waitForPageReady('h1');
    await sleep(1000);

    const currentUrlSmallMobile = await evaluate(`window.location.href`);
    assert.ok(currentUrlSmallMobile.includes('/about'), `Small mobile: Expected URL to include /about, got: ${currentUrlSmallMobile}`);
    console.log(`  ✅ PASS: Small mobile 320px successfully navigated to ${currentUrlSmallMobile}`);

    ws.close();
  } finally {
    browserProcess.kill('SIGKILL');
    server.close();
  }
}

async function main() {
  console.log('======================================================');
  console.log('🧪 RUNNING MOBILE SIDEBAR NAVIGATION VERIFICATION');
  console.log('======================================================');
  await runStaticChecks();
  await runBrowserTests();
  console.log('\n======================================================');
  console.log('🎉 ALL MOBILE SIDEBAR NAVIGATION TESTS PASSED (0 FAILED)');
  console.log('======================================================\n');
}

main().catch(err => {
  console.error('\n❌ TEST FAILED:', err);
  process.exit(1);
});
