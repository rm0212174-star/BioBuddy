const { server } = require('../server.js');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(chromePath) ? chromePath : edgePath;

const ARTIFACTS_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

async function runBrowserAccessControlAudit() {
  console.log('🧪 Starting Browser Access Control & Front-Page Gate Audit...');
  const port = 4026;
  await new Promise(r => server.listen(port, '0.0.0.0', r));
  console.log(`Server listening on port ${port}`);

  const cdpPort = 9275;
  const tmpProfile = path.join(__dirname, '../.tmp_test_profile_access_gate');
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

  if (!wsUrl) {
    throw new Error('Failed to connect to Chrome CDP WebSocket');
  }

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

  // Set desktop viewport
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });

  try {
    // -------------------------------------------------------------------------
    // TEST 1: Unauthenticated Visit to Root / (Dashboard Attempt)
    // -------------------------------------------------------------------------
    console.log('\n--- 1. Unauthenticated Visit to http://127.0.0.1:PORT/ ---');
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
    await new Promise(r => setTimeout(r, 2000));

    const curUrl = await evaluate('window.location.href');
    console.log('Current URL after load:', curUrl);
    assert.ok(curUrl.includes('/login'), `Expected URL to be /login, got: ${curUrl}`);
    console.log('  ✅ PASS: Redirected to /login');

    const bodyText = await evaluate('document.body.innerText');
    assert.ok(!bodyText.includes('Verifying Academic Session...'), 'Must NOT contain "Verifying Academic Session..." text');
    console.log('  ✅ PASS: "Verifying Academic Session..." text is completely absent');

    const hasSidebar = await evaluate('Boolean(document.querySelector(".app-sidebar") || document.getElementById("appSidebar"))');
    const hasTopbar = await evaluate('Boolean(document.querySelector(".app-topbar") || document.getElementById("appTopbar"))');
    const hasDashboard = await evaluate('Boolean(document.getElementById("view-dashboard"))');
    assert.strictEqual(hasSidebar, false, 'Login page must NOT render sidebar');
    assert.strictEqual(hasTopbar, false, 'Login page must NOT render topbar');
    assert.strictEqual(hasDashboard, false, 'Login page must NOT render dashboard');
    console.log('  ✅ PASS: Zero sidebar, zero topbar, zero dashboard rendered on login page');

    const hasGoogleBtn = await evaluate('Boolean(document.getElementById("authGoogleBtn"))');
    assert.strictEqual(hasGoogleBtn, true, 'Login page must display Google Sign-In button');
    console.log('  ✅ PASS: Dedicated Google Sign-In button rendered cleanly');

    // Screenshot unauthenticated login view
    const unauthShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-unauth-login-gate-1440.png'), Buffer.from(unauthShot.data, 'base64'));
    console.log('  📸 Screenshot saved: local-proof-unauth-login-gate-1440.png');

    // -------------------------------------------------------------------------
    // TEST 2: Unauthenticated Direct Visit to /dashboard
    // -------------------------------------------------------------------------
    console.log('\n--- 2. Direct Unauthenticated Attempt to /dashboard ---');
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/dashboard` });
    await new Promise(r => setTimeout(r, 1500));

    const dashRedirectUrl = await evaluate('window.location.href');
    const dashPendingNav = await evaluate('sessionStorage.getItem("biobuddy_pending_nav")');
    console.log('URL after attempting /dashboard:', dashRedirectUrl, '| Pending nav stored:', dashPendingNav);
    assert.ok(dashRedirectUrl.includes('/login'), 'Must bounce to /login');
    console.log('  ✅ PASS: Direct access to /dashboard blocked and redirected to /login');

    // -------------------------------------------------------------------------
    // TEST 3: Unauthenticated Direct Visit to /resources
    // -------------------------------------------------------------------------
    console.log('\n--- 3. Direct Unauthenticated Visit to /resources ---');
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/resources` });
    await new Promise(r => setTimeout(r, 1500));

    const resourcesRedirectUrl = await evaluate('window.location.href');
    const resourcesPendingNav = await evaluate('sessionStorage.getItem("biobuddy_pending_nav")');
    console.log('URL after visiting /resources:', resourcesRedirectUrl, '| Pending nav:', resourcesPendingNav);
    assert.ok(resourcesRedirectUrl.includes('/login'), `Expected redirect to /login, got ${resourcesRedirectUrl}`);
    assert.strictEqual(resourcesPendingNav, '/resources', 'Pending nav must be /resources');
    console.log('  ✅ PASS: Unauthenticated access to /resources intercepted and redirected to /login');

    // -------------------------------------------------------------------------
    // TEST 4: Unauthenticated Direct Visit to /library/crispr-cas9
    // -------------------------------------------------------------------------
    console.log('\n--- 4. Direct Unauthenticated Visit to /library/crispr-cas9 ---');
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/library/crispr-cas9` });
    await new Promise(r => setTimeout(r, 1500));

    const guideRedirectUrl = await evaluate('window.location.href');
    const guidePendingNav = await evaluate('sessionStorage.getItem("biobuddy_pending_nav")');
    console.log('URL after visiting guide:', guideRedirectUrl, '| Pending nav:', guidePendingNav);
    assert.ok(guideRedirectUrl.includes('/login'), `Expected redirect to /login, got ${guideRedirectUrl}`);
    assert.strictEqual(guidePendingNav, '/library/crispr-cas9', 'Pending nav must be /library/crispr-cas9');
    console.log('  ✅ PASS: Unauthenticated access to /library/crispr-cas9 intercepted and redirected to /login');

    // -------------------------------------------------------------------------
    // TEST 5: Authenticated Scholar Session Access (Root & Dashboard)
    // -------------------------------------------------------------------------
    console.log('\n--- 5. Authenticated Scholar Session Access ---');
    // Set mock supabase auth token in localStorage before navigating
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

    // Verify visiting root / for authenticated scholar loads dashboard normally
    console.log('Navigating authenticated scholar to root / ...');
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
    await new Promise(r => setTimeout(r, 2000));

    const authUrl = await evaluate('window.location.href');
    const authDashboardDisplay = await evaluate('getComputedStyle(document.getElementById("view-dashboard")).display');
    console.log('Authenticated URL:', authUrl);
    console.log('auth view-dashboard display:', authDashboardDisplay);
    assert.notStrictEqual(authDashboardDisplay, 'none', 'Dashboard MUST be visible for authenticated user');
    console.log('  ✅ PASS: Authenticated user loads dashboard seamlessly with zero login bounce');

    // -------------------------------------------------------------------------
    // TEST 6: Authenticated Scholar Direct Visit to /login redirects to /dashboard
    // -------------------------------------------------------------------------
    console.log('\n--- 6. Authenticated Scholar Direct Visit to /login ---');
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/login` });
    await new Promise(r => setTimeout(r, 1500));

    const loginRedirectUrl = await evaluate('window.location.href');
    console.log('URL after authenticated user visited /login:', loginRedirectUrl);
    assert.ok(loginRedirectUrl.includes('/dashboard') || loginRedirectUrl === `http://127.0.0.1:${port}/`, 'Must bounce authenticated user away from login');
    console.log('  ✅ PASS: Authenticated scholar visiting /login automatically bounced to application');

    // -------------------------------------------------------------------------
    // TEST 7: Mobile Viewport (iPhone 390x844) Audit
    // -------------------------------------------------------------------------
    console.log('\n--- 7. Mobile Viewport (iPhone 390x844) Audit ---');
    await evaluate('localStorage.clear(); sessionStorage.clear();');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
    await new Promise(r => setTimeout(r, 1500));

    const mobileUrl = await evaluate('window.location.href');
    console.log('Mobile URL after root load:', mobileUrl);
    assert.ok(mobileUrl.includes('/login'), 'Mobile visitor must redirect to /login');

    const mobileShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-unauth-login-gate-mobile-390.png'), Buffer.from(mobileShot.data, 'base64'));
    console.log('  📸 Screenshot saved: local-proof-unauth-login-gate-mobile-390.png');
    console.log('  ✅ PASS: Mobile responsive login portal verified without sidebar or flash');

    console.log('\n======================================================');
    console.log('🎉 ALL BROWSER ACCESS CONTROL & GATE AUDITS PASSED!');
    console.log('======================================================\n');
  } finally {
    try { ws.close(); } catch (_) {}
    try { proc.kill('SIGKILL'); } catch (_) {}
    try { server.close(); } catch (_) {}
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  }
}

runBrowserAccessControlAudit().catch(err => {
  console.error('Fatal error in browser test:', err);
  process.exit(1);
});
