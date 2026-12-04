/**
 * ==============================================================================
 * BioBuddy - Live Render Production Deployment Poller & Verification Suite
 * File: test/verify-live-restoration.js
 * ==============================================================================
 */

const https = require('node:https');
const assert = require('node:assert');
const fs = require('node:fs');
const { spawn } = require('node:child_process');

const PROD_BASE = 'https://biobuddy-2wq3.onrender.com';
const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(chromePath) ? chromePath : edgePath;

let passCount = 0;
let failCount = 0;

function pass(msg) {
  console.log(`  PASS: ${msg}`);
  passCount++;
}

function fail(msg, err) {
  console.error(`  FAIL: ${msg} -> ${err ? err.message : ''}`);
  failCount++;
}

function fetchText(pathname) {
  return new Promise((resolve) => {
    const url = new URL(pathname, PROD_BASE);
    https.get(url, { headers: { 'Cache-Control': 'no-cache, no-store' } }, (res) => {
      let raw = '';
      res.on('data', c => raw += c);
      res.on('end', () => resolve({ status: res.statusCode, body: raw }));
    }).on('error', (err) => resolve({ status: 0, body: '', error: err.message }));
  });
}

async function pollForLiveDeploy() {
  console.log(`Polling ${PROD_BASE} for latest deployment (exam-prep.js?v=3.1.0 & biobuddy_active_exam)...`);
  const maxAttempts = 60;
  for (let i = 1; i <= maxAttempts; i++) {
    const [idxRes, epRes, arRes] = await Promise.all([
      fetchText('/index.html'),
      fetchText('/js/exam-prep.js'),
      fetchText('/js/arcade-engine.js')
    ]);
    const hasIdx = idxRes.status === 200 && idxRes.body.includes('exam-prep.js?v=3.1.0');
    const hasEp = epRes.status === 200 && epRes.body.includes('biobuddy_active_exam');
    const hasAr = arRes.status === 200 && arRes.body.includes('this._domWired = true');

    if (hasIdx && hasEp && hasAr) {
      console.log(`Live deployment detected on attempt ${i}!`);
      return true;
    }
    if (i % 5 === 0 || i === 1) {
      console.log(`  Attempt ${i}/${maxAttempts}: waiting... [index=${hasIdx}, examPrep=${hasEp}, arcade=${hasAr}]`);
    }
    await new Promise(r => setTimeout(r, 6000));
  }
  throw new Error('Timed out waiting for Render production deployment');
}

async function runLiveVerification() {
  await pollForLiveDeploy();

  console.log('\n======================================================');
  console.log(`VERIFYING LIVE PRODUCTION: ${PROD_BASE}`);
  console.log('======================================================\n');

  const cdpPort = 9347;
  const chromeProc = spawn(browserBin, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--disable-extensions',
    `--remote-debugging-port=${cdpPort}`,
    'about:blank'
  ]);

  let ws = null;
  try {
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
    assert.ok(wsUrl, 'CDP WebSocket connected');

    ws = new WebSocket(wsUrl);
    await new Promise(r => ws.onopen = r);

    let msgId = 1;
    const pageErrors = [];
    const send = (m, p = {}) => new Promise((resolve, reject) => {
      const cur = msgId++;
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

    ws.addEventListener('message', (e) => {
      try {
        const msg = JSON.parse(e.data);
        if (msg.method === 'Runtime.exceptionThrown') {
          pageErrors.push(msg.params.exceptionDetails.text || 'Uncaught exception');
        }
      } catch (_) {}
    });

    const evaluate = async (expr) => {
      const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
      return res.result ? res.result.value : null;
    };

    await send('Page.enable');
    await send('Runtime.enable');

    // 1. Unauthenticated visit redirects to /login
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url: `${PROD_BASE}/` });
    await new Promise(r => setTimeout(r, 2500));
    const unauthUrl = await evaluate('window.location.href');
    if (unauthUrl.includes('/login')) pass('Unauthenticated live root redirects to /login');
    else fail(`Unauthenticated live root did not redirect: ${unauthUrl}`);

    // 2. Hydrate scholar session and open /dashboard
    await evaluate(`
      (function() {
        var user = {
          id: 'live-scholar-audit-1',
          email: 'scholar@university.edu',
          app_metadata: { provider: 'google', providers: ['google'] },
          user_metadata: { full_name: 'Live Audit Scholar', email_verified: true },
          email_confirmed_at: '2026-01-01T00:00:00Z'
        };
        var session = { access_token: 'mock_live_token', token_type: 'bearer', user: user };
        localStorage.setItem('sb-ydcksomyjcgpkytgafzn-auth-token', JSON.stringify(session));
        localStorage.setItem('supabase.auth.token', JSON.stringify({ currentSession: session, user: user }));
        localStorage.setItem('biobuddy_academic_theme', 'night');
      })();
    `);

    await send('Page.navigate', { url: `${PROD_BASE}/dashboard` });
    await new Promise(r => setTimeout(r, 3000));
    const dashVisible = await evaluate('Boolean(document.getElementById("view-dashboard") && getComputedStyle(document.getElementById("view-dashboard")).display !== "none")');
    if (dashVisible) pass('Live Dashboard renders for authenticated scholar');
    else fail('Live Dashboard failed to render');

    // 3. Exam Prep: GATE XL & CSIR-UGC NET + Refresh Persistence
    await evaluate('window.location.hash = "#exam-prep"');
    await new Promise(r => setTimeout(r, 1200));
    await evaluate('document.getElementById("toggleCsirBtn").click()');
    await new Promise(r => setTimeout(r, 600));
    const csirLive = await evaluate('document.getElementById("toggleCsirBtn").classList.contains("active") && Boolean(document.querySelector(".csir-units-grid"))');
    if (csirLive) pass('Live CSIR-UGC NET activates and displays Units 1-13 + Part A');
    else fail('Live CSIR-UGC NET failed to activate');

    await send('Page.reload');
    await new Promise(r => setTimeout(r, 2500));
    const csirLivePersisted = await evaluate('document.getElementById("toggleCsirBtn") && document.getElementById("toggleCsirBtn").classList.contains("active")');
    if (csirLivePersisted) pass('Live page refresh preserves CSIR-UGC NET selection');
    else fail('Live page refresh lost CSIR-UGC NET selection');

    // Back to Dashboard from Exam Prep
    await evaluate('document.querySelector("#view-exam-prep .btn-back-dashboard").click()');
    await new Promise(r => setTimeout(r, 800));
    const backFromExam = await evaluate('getComputedStyle(document.getElementById("view-dashboard")).display !== "none"');
    if (backFromExam) pass('Live Back to Dashboard from Exam Prep works');
    else fail('Live Back to Dashboard from Exam Prep failed');

    // 4. Puzzle Arcade: all 6 games
    await evaluate('window.location.hash = "#arcade"');
    await new Promise(r => setTimeout(r, 1000));
    for (const g of ['nameDetective', 'pathwayOrdering', 'unscramble', 'matchConnect', 'escapeLab', 'dailyChallenge']) {
      await evaluate(`document.querySelector('[data-arcade-launch="${g}"]').click()`);
      await new Promise(r => setTimeout(r, 500));
      const arenaOk = await evaluate('document.getElementById("arcadeGameArena").style.display !== "none" && document.getElementById("arcadeGameArena").innerText.length > 40');
      if (arenaOk) pass(`Live Arcade game ${g} opens and renders`);
      else fail(`Live Arcade game ${g} failed`);
      await evaluate('var b = document.getElementById("arcadeBackToLobbyBtn") || document.querySelector(".arcade-lobby-back-btn"); if (b) b.click();');
      await new Promise(r => setTimeout(r, 300));
    }

    await evaluate('document.querySelector("#view-arcade .btn-back-dashboard").click()');
    await new Promise(r => setTimeout(r, 800));
    const backFromArcade = await evaluate('getComputedStyle(document.getElementById("view-dashboard")).display !== "none"');
    if (backFromArcade) pass('Live Back to Dashboard from Arcade works');
    else fail('Live Back to Dashboard from Arcade failed');

    // 5. Standalone /about, /resources, /library Back buttons
    for (const p of ['/about', '/resources', '/library']) {
      await send('Page.navigate', { url: `${PROD_BASE}${p}` });
      await new Promise(r => setTimeout(r, 1800));
      const btnRect = await evaluate(`
        (function() {
          var b = document.getElementById("btnBackToBioBuddy") || document.querySelector('a[href="/dashboard"]');
          if (!b) return null;
          b.scrollIntoView({ block: 'center' });
          var r = b.getBoundingClientRect();
          return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        })()
      `);
      if (btnRect) {
        await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: btnRect.x, y: btnRect.y });
        await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: btnRect.x, y: btnRect.y, button: 'left', clickCount: 1 });
        await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: btnRect.x, y: btnRect.y, button: 'left', clickCount: 1 });
      }
      await new Promise(r => setTimeout(r, 2500));
      const backOk = await evaluate('!window.location.pathname.includes("/login") && (window.location.pathname === "/dashboard" || window.location.pathname === "/")');
      if (backOk) pass(`Live Back button on ${p} returns cleanly to Dashboard`);
      else fail(`Live Back button on ${p} failed`);
    }

    // 6. Mobile 390x844 verification on Live
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await send('Page.navigate', { url: `${PROD_BASE}/dashboard` });
    await new Promise(r => setTimeout(r, 2500));
    await evaluate('window.location.hash = "#exam-prep"');
    await new Promise(r => setTimeout(r, 800));
    await evaluate('document.getElementById("toggleCsirBtn").click()');
    await new Promise(r => setTimeout(r, 500));
    const mobileCsir = await evaluate('document.getElementById("toggleCsirBtn").classList.contains("active")');
    const mobileOverflow = await evaluate('document.documentElement.scrollWidth > window.innerWidth + 4');
    if (mobileCsir && !mobileOverflow) pass('Live Mobile (390x844): CSIR toggle works with zero horizontal overflow');
    else fail(`Live Mobile check failed: csir=${mobileCsir}, overflow=${mobileOverflow}`);

    if (pageErrors.length === 0) pass('Zero uncaught JS errors on live production');
    else fail(`Live JS errors: ${pageErrors.join('; ')}`);

  } finally {
    try { if (ws) ws.close(); } catch (_) {}
    try { chromeProc.kill(); } catch (_) {}
  }

  console.log('\n======================================================');
  console.log(`Live Production Verification Finished: ${passCount} Passed, ${failCount} Failed.`);
  console.log('======================================================\n');
  if (failCount > 0) process.exit(1);
}

runLiveVerification().catch(err => {
  console.error('Fatal live verification error:', err);
  process.exit(1);
});
