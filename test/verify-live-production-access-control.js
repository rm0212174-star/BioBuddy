const https = require('https');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(chromePath) ? chromePath : edgePath;

const ARTIFACTS_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const PROD_BASE = 'https://biobuddy-2wq3.onrender.com';

function httpReq(method, path, body = null, headers = {}) {
  return new Promise((resolve) => {
    const url = new URL(path, PROD_BASE);
    const reqHeaders = {
      'Cache-Control': 'no-cache, no-store',
      ...headers
    };
    if (body && !reqHeaders['Content-Type']) {
      reqHeaders['Content-Type'] = 'application/json';
    }
    const req = https.request(url, { method, headers: reqHeaders }, (res) => {
      let raw = '';
      res.on('data', chunk => raw += chunk);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(raw); } catch (_) {}
        resolve({ status: res.statusCode, headers: res.headers, body: raw, json });
      });
    });
    req.on('error', (err) => resolve({ status: 0, error: err.message, body: '', json: null }));
    if (body) req.write(typeof body === 'string' ? body : JSON.stringify(body));
    req.end();
  });
}

async function runLiveVerification() {
  console.log('======================================================');
  console.log('🌐 VERIFYING LIVE PRODUCTION ACCESS CONTROL LOCKDOWN');
  console.log(`URL: ${PROD_BASE}`);
  console.log('======================================================\n');

  // --------------------------------------------------------------------------
  // 1. PUBLIC ENDPOINTS (UNPROTECTED)
  // --------------------------------------------------------------------------
  console.log('--- 1. Live Public Infrastructure Endpoints ---');
  const healthRes = await httpReq('GET', '/api/health');
  assert.strictEqual(healthRes.status, 200, 'Health endpoint must return 200');
  console.log('  ✅ PASS: /api/health is accessible without auth (HTTP 200)');

  const configRes = await httpReq('GET', '/api/auth/config');
  assert.strictEqual(configRes.status, 200, 'Auth config endpoint must return 200');
  assert.strictEqual(configRes.json.ok, true);
  console.log('  ✅ PASS: /api/auth/config returns public OAuth configuration (HTTP 200)');

  // --------------------------------------------------------------------------
  // 2. PROTECTED LIVE API ENDPOINTS REJECT UNAUTHENTICATED CALLS
  // --------------------------------------------------------------------------
  console.log('\n--- 2. Live Protected API Endpoints (Rejecting Unauthenticated HTTP 401) ---');
  const endpointsToTest = [
    { method: 'GET', path: '/api/profile', name: 'Student Profile' },
    { method: 'POST', path: '/api/ai/chat', body: { message: 'What is PCR?' }, name: 'Ask AI Tutor' },
    { method: 'GET', path: '/api/ai/allowance', name: 'AI Daily Allowance' },
    { method: 'GET', path: '/api/research/search?query=kinase', name: 'Research Paper Finder' },
    { method: 'POST', path: '/api/quiz/start', body: { subjectId: 'biochemistry' }, name: 'Question Bank Quiz Start' },
    { method: 'GET', path: '/api/arcade/daily', name: 'Puzzle Arcade Daily Question' },
    { method: 'GET', path: '/api/exams/gate-xl/syllabus', name: 'GATE XL Exam Syllabus' },
    { method: 'GET', path: '/api/admin/verify', name: 'Admin Verification Portal' },
    { method: 'GET', path: '/api/admin/stats', name: 'Admin Analytics Stats' }
  ];

  for (const ep of endpointsToTest) {
    const res = await httpReq(ep.method, ep.path, ep.body);
    assert.strictEqual(res.status, 401, `${ep.name} (${ep.method} ${ep.path}) must return HTTP 401`);
    assert.strictEqual(res.json.ok, false);
    assert.strictEqual(res.json.error, 'UNAUTHENTICATED');
    console.log(`  ✅ PASS: ${ep.method} ${ep.path} rejects unauthenticated call with HTTP 401 (${res.json.error})`);
  }

  // --------------------------------------------------------------------------
  // 3. LIVE HEADLESS BROWSER AUDIT IN CHROME
  // --------------------------------------------------------------------------
  console.log('\n--- 3. Live Production Browser Session & UI Inspection ---');
  const cdpPort = 9272;
  const tmpProfile = path.join(__dirname, '../.tmp_test_profile_live_prod');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const proc = spawn(browserBin, [
    '--headless=new',
    '--remote-debugging-port=' + cdpPort,
    '--user-data-dir=' + tmpProfile,
    'about:blank'
  ]);

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 200));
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

  if (!wsUrl) throw new Error('Could not connect to Chrome CDP WebSocket');

  const ws = new WebSocket(wsUrl);
  await new Promise(r => ws.onopen = r);

  let id = 1;
  const send = (m, p = {}) => new Promise((resolve, reject) => {
    const cur = id++;
    const h = (e) => {
      const data = JSON.parse(e.data);
      if (data.id === cur) {
        ws.removeEventListener('message', h);
        if (data.error) reject(data.error);
        else resolve(data.result);
      }
    };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: cur, method: m, params: p }));
  });

  const evaluate = async (expr) => {
    const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
    return res.result ? res.result.value : null;
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');

  try {
    // 3a. Desktop Viewport (1440x900) - Unauthenticated Visit to Production Home
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });

    console.log('Navigating to live production root URL...');
    await send('Page.navigate', { url: `${PROD_BASE}/` });
    await new Promise(r => setTimeout(r, 3500));

    const liveUrl = await evaluate('window.location.href');
    console.log('Live URL after loading root:', liveUrl);
    assert.ok(liveUrl.includes('#login'), `Expected live URL to contain #login, got: ${liveUrl}`);
    console.log('  ✅ PASS: Live visitor automatically redirected to #login');

    const liveDashboardDisplay = await evaluate('getComputedStyle(document.getElementById("view-dashboard")).display');
    const liveLoginDisplay = await evaluate('getComputedStyle(document.getElementById("view-login")).display');
    console.log('Live #view-dashboard display:', liveDashboardDisplay, '| #view-login display:', liveLoginDisplay);
    assert.strictEqual(liveDashboardDisplay, 'none', 'Live dashboard MUST be completely hidden');
    assert.notStrictEqual(liveLoginDisplay, 'none', 'Live login screen MUST be visible');
    console.log('  ✅ PASS: Strict zero-flash gating verified on live production (dashboard hidden, login visible)');

    // Capture desktop live login gate screenshot
    const desktopShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-unauth-login-gate-1440.png'), Buffer.from(desktopShot.data, 'base64'));
    console.log('  📸 Screenshot saved: live-prod-unauth-login-gate-1440.png');

    // 3b. Mobile Viewport (iPhone 390x844) - Mobile Login Screen Inspection
    console.log('\nAuditing live mobile viewport (iPhone 390x844)...');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });
    await new Promise(r => setTimeout(r, 1000));

    const mobileShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-unauth-login-gate-mobile-390.png'), Buffer.from(mobileShot.data, 'base64'));
    console.log('  📸 Screenshot saved: live-prod-unauth-login-gate-mobile-390.png');

    // 3c. Direct Visit to Live /resources Unauthenticated
    console.log('\nNavigating to live /resources unauthenticated...');
    await send('Page.navigate', { url: `${PROD_BASE}/resources` });
    await new Promise(r => setTimeout(r, 3000));

    const resourcesUrl = await evaluate('window.location.href');
    const resourcesPendingNav = await evaluate('sessionStorage.getItem("biobuddy_pending_nav")');
    console.log('Live URL after navigating to /resources:', resourcesUrl);
    console.log('Pending navigation stored in sessionStorage:', resourcesPendingNav);
    assert.ok(resourcesUrl.includes('#login'), `Expected redirect to #login, got: ${resourcesUrl}`);
    assert.strictEqual(resourcesPendingNav, '/resources', 'Pending navigation must store /resources');
    console.log('  ✅ PASS: Live /resources redirected to #login with destination preserved');

    // 3d. Direct Visit to Live /library/western-blot Unauthenticated
    console.log('\nNavigating to live /library/western-blot unauthenticated...');
    await send('Page.navigate', { url: `${PROD_BASE}/library/western-blot` });
    await new Promise(r => setTimeout(r, 3000));

    const guideUrl = await evaluate('window.location.href');
    const guidePendingNav = await evaluate('sessionStorage.getItem("biobuddy_pending_nav")');
    console.log('Live URL after navigating to /library/western-blot:', guideUrl);
    console.log('Pending navigation stored in sessionStorage:', guidePendingNav);
    assert.ok(guideUrl.includes('#login'), `Expected redirect to #login, got: ${guideUrl}`);
    assert.strictEqual(guidePendingNav, '/library/western-blot', 'Pending navigation must store /library/western-blot');
    console.log('  ✅ PASS: Live /library/western-blot redirected to #login with destination preserved');

    console.log('\n======================================================');
    console.log('🎉 ALL LIVE PRODUCTION ACCESS CONTROL AUDITS PASSED!');
    console.log('======================================================\n');
  } finally {
    try { ws.close(); } catch (_) {}
    try { proc.kill('SIGKILL'); } catch (_) {}
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  }
}

runLiveVerification().catch(err => {
  console.error('Fatal error during live production verification:', err);
  process.exit(1);
});
