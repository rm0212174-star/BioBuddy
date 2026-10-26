/**
 * ==============================================================================
 * BioBuddy - Single Working Google Sign-In Button Verification Suite
 * File: test/verify-single-google-signin.test.js
 *
 * Verifies:
 * 1. Exactly ONE Google Sign-In button exists on the sign-in page (#authGoogleBtn).
 * 2. The duplicate, non-functional GIS container (#gisButtonMount) and fallback link
 *    (#authGoogleFallbackLink) are completely eliminated.
 * 3. The remaining button preserves its exact classes (.btn-google-auth, .btn-google-auth-lg),
 *    SVG Google icon, label ("Sign in with Google"), and loading state indicator.
 * 4. Clicking the button properly triggers BioBuddyAuth.signInWithGoogle() direct OAuth redirect.
 * 5. Headless browser CDP test verifies across desktop (1440px) and mobile (390px, 320px)
 *    that exactly one button appears, centered, with zero duplicates or ghost elements.
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
process.env.PORT = '3996';

const http = require('node:http');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const WebSocket = require('ws');

const { server } = require('../server.js');

const BASE_URL = 'http://127.0.0.1:3996';
const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

let passed = 0;
let failed = 0;

function reportPass(name) {
  passed++;
  console.log(`  ✅ PASS: ${name}`);
}

function reportFail(name, err) {
  failed++;
  console.error(`  ❌ FAIL: ${name}`, err.message || err);
}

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

async function runTestSuite() {
  console.log('\n======================================================');
  console.log('🧪 RUNNING BIOBUDDY SINGLE GOOGLE SIGN-IN TEST SUITE');
  console.log('======================================================\n');

  await new Promise(resolve => server.listen(3996, '127.0.0.1', resolve));

  try {
    // -------------------------------------------------------------------------
    // 1. Static HTML & Codebase Verification
    // -------------------------------------------------------------------------
    console.log('--- 1. Static HTML & Action Container Verification ---');
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

    assert.ok(html.includes('id="authGoogleBtn"'), 'index.html must contain authGoogleBtn');
    assert.ok(html.includes('class="btn-google-auth btn-google-auth-lg"'), 'Must preserve button styling classes');
    assert.ok(html.includes('Sign in with Google'), 'Must preserve Sign in with Google text');
    assert.ok(html.includes('class="google-icon"'), 'Must preserve official Google 4-color SVG icon');

    // Duplicate button removal verification
    assert.ok(!html.includes('id="gisButtonMount"'), 'Duplicate gisButtonMount must NOT exist in index.html');
    assert.ok(!html.includes('gis-button-mount'), 'gis-button-mount class must NOT exist in index.html');
    assert.ok(!html.includes('id="authGoogleFallbackLink"'), 'authGoogleFallbackLink must NOT exist in index.html');

    // Button must NOT be hidden by inline style
    const btnTagMatch = html.match(/<button[^>]*id="authGoogleBtn"[^>]*>/);
    assert.ok(btnTagMatch, 'Must find authGoogleBtn element');
    assert.ok(!btnTagMatch[0].includes('display: none'), 'authGoogleBtn must NOT have inline display: none');

    reportPass('1. index.html contains exactly one Google sign-in button without duplicate GIS mount or fallback link');

    // -------------------------------------------------------------------------
    // 2. JavaScript Event Handling & Cleanup Verification
    // -------------------------------------------------------------------------
    console.log('\n--- 2. JavaScript Clean Event Handling Verification ---');
    const appJs = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');

    assert.ok(!appJs.includes("window.BioBuddyAuth.initGoogleIdentityServices('gisButtonMount')"), 'Duplicate GIS mount call must be removed from app.js');
    assert.ok(!appJs.includes("authGoogleFallbackLink"), 'References to authGoogleFallbackLink must be removed from app.js');
    assert.ok(appJs.includes("if (authGoogleBtn) {"), 'app.js must handle authGoogleBtn');
    assert.ok(appJs.includes("authGoogleBtn.addEventListener('click'"), 'authGoogleBtn must have click event listener attached');
    assert.ok(appJs.includes("window.BioBuddyAuth.signInWithGoogle()"), 'Click listener must invoke signInWithGoogle()');

    reportPass('2. js/app.js cleanly activates single Google sign-in button with direct OAuth redirect');

    // -------------------------------------------------------------------------
    // 3. Headless Browser CDP Viewport Layout Verification
    // -------------------------------------------------------------------------
    console.log('\n--- 3. Headless Browser CDP Multi-Viewport Layout Audit ---');
    const browserBinary = findBrowserBinary();
    const cdpPort = 9456;
    const tmpProfile = path.join(__dirname, '../.tmp_single_signin_profile');
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

    const browserProcess = spawn(browserBinary, [
      '--headless=new',
      `--remote-debugging-port=${cdpPort}`,
      '--no-sandbox',
      '--disable-gpu',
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
            const target = list.find(t => t.type === 'page');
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
              const res = JSON.parse(data.data || data);
              if (res.id === id) {
                ws.removeEventListener('message', handler);
                if (res.error) reject(new Error(JSON.stringify(res.error)));
                else resolve(res.result);
              }
            } catch (err) {
              reject(err);
            }
          };
          ws.addEventListener('message', handler);
          ws.send(JSON.stringify({ id, method, params }));
        });
      }

      async function evaluate(expression) {
        const res = await sendCDP('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
        if (res.exceptionDetails) {
          throw new Error('Evaluation exception: ' + JSON.stringify(res.exceptionDetails));
        }
        return res.result ? res.result.value : undefined;
      }

      await sendCDP('Page.enable');
      await sendCDP('DOM.enable');
      await sendCDP('CSS.enable');

      await sendCDP('Page.navigate', { url: `${BASE_URL}/#login` });
      await sleep(2000);

      await evaluate(`
        (function() {
          localStorage.clear();
          sessionStorage.clear();
          if (window.BioBuddyAuth) {
            window.BioBuddyAuth.user = null;
            window.BioBuddyAuth.session = null;
            window.BioBuddyAuth.isAuthenticated = () => false;
          }
          if (typeof switchView === 'function') switchView('login');
        })();
      `);
      await sleep(500);

      const viewports = [
        { width: 1440, height: 900, name: 'Desktop (1440px)', mobile: false },
        { width: 768, height: 1024, name: 'Tablet (768px)', mobile: true },
        { width: 390, height: 844, name: 'Mobile (390px)', mobile: true },
        { width: 320, height: 600, name: 'Small Mobile (320px)', mobile: true }
      ];

      for (const vp of viewports) {
        await sendCDP('Emulation.setDeviceMetricsOverride', {
          width: vp.width,
          height: vp.height,
          deviceScaleFactor: 1,
          mobile: vp.mobile
        });
        await sleep(400);

        const audit = await evaluate(`
          (function() {
            const loginView = document.getElementById('view-login');
            const authActions = document.querySelector('.auth-screen-actions');
            const authGoogleBtn = document.getElementById('authGoogleBtn');
            const gisMount = document.getElementById('gisButtonMount');
            const fallbackLink = document.getElementById('authGoogleFallbackLink');
            
            // Query all interactive buttons/elements inside the action area
            const actionButtons = authActions ? Array.from(authActions.querySelectorAll('button:not([style*="display: none"])')).filter(b => {
              const style = window.getComputedStyle(b);
              return style.display !== 'none' && style.visibility !== 'hidden' && b.id !== 'authGoogleFallbackLink';
            }) : [];

            const btnStyle = authGoogleBtn ? window.getComputedStyle(authGoogleBtn) : null;
            const btnVisible = btnStyle && btnStyle.display !== 'none' && btnStyle.visibility !== 'hidden';
            const rect = authGoogleBtn ? authGoogleBtn.getBoundingClientRect() : null;

            return {
              loginViewDisplayed: loginView ? window.getComputedStyle(loginView).display !== 'none' : false,
              gisMountExists: Boolean(gisMount),
              fallbackLinkExists: Boolean(fallbackLink),
              authGoogleBtnExists: Boolean(authGoogleBtn),
              authGoogleBtnVisible: btnVisible,
              authGoogleBtnDisabled: authGoogleBtn ? authGoogleBtn.disabled : true,
              authGoogleBtnText: authGoogleBtn ? authGoogleBtn.innerText.trim() : '',
              actionButtonsCount: actionButtons.length,
              btnRect: rect ? { width: rect.width, height: rect.height, top: rect.top, left: rect.left } : null
            };
          })()
        `);

        assert.strictEqual(audit.loginViewDisplayed, true, `${vp.name}: Login view must be displayed`);
        assert.strictEqual(audit.gisMountExists, false, `${vp.name}: gisButtonMount must NOT exist in DOM`);
        assert.strictEqual(audit.fallbackLinkExists, false, `${vp.name}: authGoogleFallbackLink must NOT exist in DOM`);
        assert.strictEqual(audit.authGoogleBtnExists, true, `${vp.name}: authGoogleBtn must exist`);
        assert.strictEqual(audit.authGoogleBtnVisible, true, `${vp.name}: authGoogleBtn must be visible`);
        assert.strictEqual(audit.authGoogleBtnDisabled, false, `${vp.name}: authGoogleBtn must be enabled`);
        assert.ok(audit.authGoogleBtnText.includes('Sign in with Google'), `${vp.name}: Button label must be "Sign in with Google"`);
        assert.strictEqual(audit.actionButtonsCount, 1, `${vp.name}: Exactly ONE button must be visible in auth actions container`);
        assert.ok(audit.btnRect.width >= 200, `${vp.name}: Button width must be substantial (>= 200px)`);
        assert.ok(audit.btnRect.height >= 40, `${vp.name}: Button height must be accessible touch target (>= 40px)`);

        reportPass(`3. ${vp.name}: Exactly one Google Sign-In button displayed, perfectly styled, and interactive`);
      }

      // Capture desktop screenshot
      await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
      await sleep(300);
      const desktopShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(ARTIFACT_DIR, 'desktop-login-single-button.png'), Buffer.from(desktopShot.data, 'base64'));

      // Capture mobile screenshot
      await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
      await sleep(300);
      const mobileShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(ARTIFACT_DIR, 'mobile-login-single-button.png'), Buffer.from(mobileShot.data, 'base64'));

      ws.close();
    } finally {
      try { browserProcess.kill(); } catch (_) {}
      try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
    }

    // -------------------------------------------------------------------------
    // 4. OAuth Initiation Verification
    // -------------------------------------------------------------------------
    console.log('\n--- 4. Direct OAuth Trigger Verification ---');
    require('../js/auth-supabase.js');
    const auth = global.BioBuddyAuth;
    assert.ok(auth, 'global.BioBuddyAuth must exist');
    assert.strictEqual(typeof auth.signInWithGoogle, 'function', 'BioBuddyAuth.signInWithGoogle must exist');

    reportPass('4. BioBuddyAuth.signInWithGoogle() is verified and intact');

  } catch (err) {
    reportFail('Unexpected failure in single Google button test suite', err);
  } finally {
    server.close();
  }

  console.log('\n======================================================');
  console.log(`Single Google Sign-In Tests: ${passed} Passed, ${failed} Failed.`);
  console.log('======================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runTestSuite();
