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
  console.log('🌐 VERIFYING LIVE PRODUCTION FRONT-PAGE LOGIN GATE');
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

  const loginPageRes = await httpReq('GET', '/login');
  assert.strictEqual(loginPageRes.status, 200, 'Login page must return 200');
  assert.ok(loginPageRes.body.includes('authGoogleBtn'), 'Login page must contain Google Sign-In button');
  assert.ok(loginPageRes.body.includes('login-portal-card'), 'Login page must contain login card');
  assert.ok(!loginPageRes.body.includes('app-sidebar'), 'Login page must NOT have app-sidebar');
  assert.ok(!loginPageRes.body.includes('Verifying Academic Session...'), 'Must NOT have session verification text');
  console.log('  ✅ PASS: /login serves dedicated login portal (HTTP 200) with 0 sidebar and 0 verification text');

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
  // 3. LIVE HEADLESS BROWSER AUDIT IN CHROME (GENUINELY LOGGED-OUT BROWSER SESSION)
  // --------------------------------------------------------------------------
  console.log('\n--- 3. Live Production Browser Session & UI Inspection ---');
  const cdpPort = 9278;
  const tmpProfile = path.join(__dirname, '../.tmp_test_profile_live_prod_gate');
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
    // 3a. Desktop Viewport (1440x900) - Unauthenticated Visit to Production Root
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });

    console.log('Navigating to live production root URL: ' + PROD_BASE);
    await send('Page.navigate', { url: `${PROD_BASE}/` });
    await new Promise(r => setTimeout(r, 3000));

    const liveUrl = await evaluate('window.location.href');
    console.log('Live URL after loading root:', liveUrl);
    assert.ok(liveUrl.includes('/login'), `Expected live URL to be /login, got: ${liveUrl}`);
    console.log('  ✅ PASS: Live visitor automatically redirected to /login');

    const bodyText = await evaluate('document.body.innerText');
    assert.ok(!bodyText.includes('Verifying Academic Session...'), 'Must NOT display "Verifying Academic Session..." text');
    console.log('  ✅ PASS: "Verifying Academic Session..." text NEVER appears');

    const hasSidebar = await evaluate('Boolean(document.querySelector(".app-sidebar") || document.getElementById("appSidebar"))');
    const hasTopbar = await evaluate('Boolean(document.querySelector(".app-topbar") || document.getElementById("appTopbar"))');
    const hasDashboard = await evaluate('Boolean(document.getElementById("view-dashboard"))');
    assert.strictEqual(hasSidebar, false, 'Login page must NOT render sidebar');
    assert.strictEqual(hasTopbar, false, 'Login page must NOT render topbar');
    assert.strictEqual(hasDashboard, false, 'Login page must NOT render dashboard');
    console.log('  ✅ PASS: Zero sidebar, zero navigation icons, zero dashboard rendered on login page');

    // Capture desktop live login gate screenshot
    const desktopShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-unauth-login-gate-1440.png'), Buffer.from(desktopShot.data, 'base64'));
    console.log('  📸 Screenshot saved: live-prod-unauth-login-gate-1440.png');

    // 3b. Direct Visit to Live /dashboard while logged out
    console.log('\nNavigating directly to live /dashboard while logged out...');
    await send('Page.navigate', { url: `${PROD_BASE}/dashboard` });
    await new Promise(r => setTimeout(r, 2000));

    const liveDashUrl = await evaluate('window.location.href');
    console.log('Live URL after loading /dashboard:', liveDashUrl);
    assert.ok(liveDashUrl.includes('/login'), 'Must bounce logged-out visitor to /login');
    console.log('  ✅ PASS: Live /dashboard immediately bounces logged-out visitor to /login');

    // 3c. Mobile Viewport (iPhone 390x844) - Mobile Login Screen Inspection
    console.log('\nAuditing live mobile viewport (iPhone 390x844)...');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });
    await send('Page.navigate', { url: `${PROD_BASE}/` });
    await new Promise(r => setTimeout(r, 2000));

    const mobileUrl = await evaluate('window.location.href');
    console.log('Live mobile URL:', mobileUrl);
    assert.ok(mobileUrl.includes('/login'), 'Mobile visitor must redirect to /login');

    const mobileShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-unauth-login-gate-mobile-390.png'), Buffer.from(mobileShot.data, 'base64'));
    console.log('  📸 Screenshot saved: live-prod-unauth-login-gate-mobile-390.png');

    // 3d. Direct Visit to Live /resources Unauthenticated
    console.log('\nNavigating to live /resources unauthenticated...');
    await send('Page.navigate', { url: `${PROD_BASE}/resources` });
    await new Promise(r => setTimeout(r, 2000));

    const resourcesUrl = await evaluate('window.location.href');
    const resourcesPendingNav = await evaluate('sessionStorage.getItem("biobuddy_pending_nav")');
    console.log('Live URL after navigating to /resources:', resourcesUrl);
    console.log('Pending navigation stored in sessionStorage:', resourcesPendingNav);
    assert.ok(resourcesUrl.includes('/login'), `Expected redirect to /login, got: ${resourcesUrl}`);
    assert.strictEqual(resourcesPendingNav, '/resources', 'Pending navigation must store /resources');
    console.log('  ✅ PASS: Live /resources redirected to /login with destination preserved');

    // 3e. Direct Visit to Live /library/western-blot Unauthenticated
    console.log('\nNavigating to live /library/western-blot unauthenticated...');
    await send('Page.navigate', { url: `${PROD_BASE}/library/western-blot` });
    await new Promise(r => setTimeout(r, 2000));

    const guideUrl = await evaluate('window.location.href');
    const guidePendingNav = await evaluate('sessionStorage.getItem("biobuddy_pending_nav")');
    console.log('Live URL after navigating to /library/western-blot:', guideUrl);
    console.log('Pending navigation stored in sessionStorage:', guidePendingNav);
    assert.ok(guideUrl.includes('/login'), `Expected redirect to /login, got: ${guideUrl}`);
    assert.strictEqual(guidePendingNav, '/library/western-blot', 'Pending navigation must store /library/western-blot');
    console.log('  ✅ PASS: Live /library/western-blot redirected to /login with destination preserved');

    // 3f. Authenticated Scholar Session Access on Live Production
    console.log('\n--- 3f. Authenticated Scholar Session Access on Live Production ---');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });

    await evaluate(`(() => {
      const mockSession = {
        access_token: "mock_student_token",
        token_type: "bearer",
        expires_in: 3600,
        user: {
          id: "scholar_test_123",
          email: "scholar@university.edu",
          email_confirmed_at: "2026-01-01T00:00:00Z",
          user_metadata: {
            full_name: "Dr. Elena Rostova",
            email: "scholar@university.edu"
          }
        }
      };
      localStorage.setItem("sb-ydcksomyjcgpkytgafzn-auth-token", JSON.stringify(mockSession));
      localStorage.setItem("supabase.auth.token", JSON.stringify({ currentSession: mockSession }));
    })()`);

    console.log('Navigating authenticated scholar to live root / ...');
    await send('Page.navigate', { url: `${PROD_BASE}/` });
    await new Promise(r => setTimeout(r, 3000));

    const liveAuthUrl = await evaluate('window.location.href');
    const liveAuthDashDisplay = await evaluate('getComputedStyle(document.getElementById("view-dashboard")).display');
    console.log('Live Authenticated URL:', liveAuthUrl);
    console.log('Live view-dashboard display for authenticated user:', liveAuthDashDisplay);
    assert.notStrictEqual(liveAuthDashDisplay, 'none', 'Dashboard MUST be visible for authenticated user');
    console.log('  ✅ PASS: Authenticated scholar loads live dashboard seamlessly');

    // Verify navigating to Study Material
    console.log('Navigating authenticated scholar to #study-material...');
    await evaluate('window.location.hash = "#study-material"');
    await new Promise(r => setTimeout(r, 1500));

    const liveSmDisplay = await evaluate('getComputedStyle(document.getElementById("view-studyMaterial")).display');
    console.log('Live view-studyMaterial display:', liveSmDisplay);
    assert.notStrictEqual(liveSmDisplay, 'none', 'Study Material view must be visible for authenticated user');
    console.log('  ✅ PASS: Authenticated scholar switches to Study Material without hindrance');

    // Screenshot authenticated live study material
    const authShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-auth-dashboard-1440.png'), Buffer.from(authShot.data, 'base64'));
    console.log('  📸 Screenshot saved: live-prod-auth-dashboard-1440.png');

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
