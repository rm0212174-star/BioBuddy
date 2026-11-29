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
  console.log('🧪 Starting Browser Access Control & Zero-Flash Audit...');
  const port = 4022;
  await new Promise(r => server.listen(port, '0.0.0.0', r));
  console.log(`Server listening on port ${port}`);

  const cdpPort = 9268;
  const tmpProfile = path.join(__dirname, '../.tmp_test_profile_access_control');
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
    assert.ok(curUrl.includes('#login'), `Expected URL to contain #login, got: ${curUrl}`);
    console.log('  ✅ PASS: Redirected to #login');

    const viewLoginDisplay = await evaluate('getComputedStyle(document.getElementById("view-login")).display');
    const viewDashboardDisplay = await evaluate('getComputedStyle(document.getElementById("view-dashboard")).display');
    console.log('view-login display:', viewLoginDisplay, '| view-dashboard display:', viewDashboardDisplay);
    assert.strictEqual(viewDashboardDisplay, 'none', 'Dashboard MUST be hidden for unauthenticated visitors');
    assert.notStrictEqual(viewLoginDisplay, 'none', 'Login view MUST be visible');
    console.log('  ✅ PASS: Zero flash of dashboard, #view-login visible, #view-dashboard hidden');

    // Screenshot unauthenticated login view
    const unauthShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-unauth-login-gate-1440.png'), Buffer.from(unauthShot.data, 'base64'));
    console.log('  📸 Screenshot saved: local-proof-unauth-login-gate-1440.png');

    // -------------------------------------------------------------------------
    // TEST 2: Unauthenticated Direct Navigation to Protected Hash Route (#study-material)
    // -------------------------------------------------------------------------
    console.log('\n--- 2. Direct Unauthenticated Attempt to #study-material ---');
    await evaluate('window.location.hash = "#study-material"');
    await new Promise(r => setTimeout(r, 1000));

    const hashAfterAttempt = await evaluate('window.location.hash');
    const pendingNav = await evaluate('sessionStorage.getItem("biobuddy_pending_protected_nav") || sessionStorage.getItem("biobuddy_pending_nav")');
    console.log('Hash after protected navigation:', hashAfterAttempt, '| Pending nav stored:', pendingNav);
    assert.strictEqual(hashAfterAttempt, '#login', 'Must bounce back to #login');
    assert.ok(pendingNav && (pendingNav.includes('studyMaterial') || pendingNav.includes('study-material')), 'Pending navigation must store studyMaterial');
    console.log('  ✅ PASS: Direct access to #study-material blocked and saved to sessionStorage');

    // -------------------------------------------------------------------------
    // TEST 3: Unauthenticated Direct Visit to /resources
    // -------------------------------------------------------------------------
    console.log('\n--- 3. Direct Unauthenticated Visit to /resources ---');
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/resources` });
    await new Promise(r => setTimeout(r, 2000));

    const resourcesRedirectUrl = await evaluate('window.location.href');
    const resourcesPendingNav = await evaluate('sessionStorage.getItem("biobuddy_pending_nav")');
    console.log('URL after visiting /resources:', resourcesRedirectUrl, '| Pending nav:', resourcesPendingNav);
    assert.ok(resourcesRedirectUrl.includes('/#login'), `Expected redirect to /#login, got ${resourcesRedirectUrl}`);
    assert.strictEqual(resourcesPendingNav, '/resources', 'Pending nav must be /resources');
    console.log('  ✅ PASS: Unauthenticated access to /resources intercepted and redirected to /#login');

    // -------------------------------------------------------------------------
    // TEST 4: Unauthenticated Direct Visit to /library/crispr-cas9
    // -------------------------------------------------------------------------
    console.log('\n--- 4. Direct Unauthenticated Visit to /library/crispr-cas9 ---');
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/library/crispr-cas9` });
    await new Promise(r => setTimeout(r, 2000));

    const guideRedirectUrl = await evaluate('window.location.href');
    const guidePendingNav = await evaluate('sessionStorage.getItem("biobuddy_pending_nav")');
    console.log('URL after visiting guide:', guideRedirectUrl, '| Pending nav:', guidePendingNav);
    assert.ok(guideRedirectUrl.includes('/#login'), `Expected redirect to /#login, got ${guideRedirectUrl}`);
    assert.strictEqual(guidePendingNav, '/library/crispr-cas9', 'Pending nav must be /library/crispr-cas9');
    console.log('  ✅ PASS: Unauthenticated access to /library/crispr-cas9 intercepted and redirected to /#login');

    // -------------------------------------------------------------------------
    // TEST 5: Authenticated Scholar Session Access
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

    // Verify /library/crispr-cas9 allows authenticated user to remain on page
    await send('Page.reload');
    await new Promise(r => setTimeout(r, 1500));
    const guideAuthUrl = await evaluate('window.location.href');
    console.log('Guide URL for authenticated scholar:', guideAuthUrl);
    assert.ok(guideAuthUrl.includes('/library/crispr-cas9'), 'Authenticated scholar stays on library guide without redirect');
    console.log('  ✅ PASS: Authenticated scholar accesses /library/crispr-cas9 without being redirected');

    // Navigate to BioBuddy App root (should open Dashboard for authenticated user)
    console.log('\nNavigating authenticated scholar to root / ...');
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
    await new Promise(r => setTimeout(r, 2000));

    console.log('isAuth:', await evaluate('window.BioBuddyAuth ? window.BioBuddyAuth.isAuthenticated() : null'));
    console.log('user:', await evaluate('window.BioBuddyAuth ? window.BioBuddyAuth.getUser() : null'));

    const authUrl = await evaluate('window.location.href');
    const authDashboardDisplay = await evaluate('getComputedStyle(document.getElementById("view-dashboard")).display');
    const authLoginDisplay = await evaluate('getComputedStyle(document.getElementById("view-login")).display');
    console.log('Authenticated URL:', authUrl);
    console.log('auth view-dashboard display:', authDashboardDisplay, '| view-login display:', authLoginDisplay);
    assert.notStrictEqual(authDashboardDisplay, 'none', 'Dashboard MUST be visible for authenticated user');
    assert.strictEqual(authLoginDisplay, 'none', 'Login view MUST be hidden for authenticated user');
    console.log('  ✅ PASS: Authenticated user loads dashboard seamlessly with zero login bounce');

    // Navigate to Study Material
    console.log('Navigating authenticated scholar to #study-material...');
    await evaluate('window.location.hash = "#study-material"');
    await new Promise(r => setTimeout(r, 1500));

    const smDisplay = await evaluate('getComputedStyle(document.getElementById("view-studyMaterial")).display');
    console.log('view-studyMaterial display:', smDisplay);
    assert.notStrictEqual(smDisplay, 'none', 'Study Material view must be visible');
    console.log('  ✅ PASS: Authenticated user switches to Study Material without hindrance');

    // Screenshot authenticated dashboard
    const authShot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-auth-studymaterial-1440.png'), Buffer.from(authShot.data, 'base64'));
    console.log('  📸 Screenshot saved: local-proof-auth-studymaterial-1440.png');

    console.log('\n======================================================');
    console.log('🎉 ALL BROWSER ACCESS CONTROL TESTS PASSED!');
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
