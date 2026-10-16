/**
 * Visual Scientific & Dataset Verification Script
 * Validates rendering of scientific notation, LaTeX fallback, and NCBI GEO dataset audit
 * across Desktop (1440px) and Mobile (360px) viewports using Headless Chrome/Edge.
 */

const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

process.env.NODE_ENV = 'test';
process.env.PORT = '3998';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const { server } = require('../server.js');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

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

async function runVisualAudit() {
  console.log('🔬 Starting Visual Scientific & GEO Benchmark Audit...\n');

  await new Promise(resolve => server.listen(3998, '0.0.0.0', resolve));

  const browserBin = findBrowserBinary();
  const cdpPort = 9224;

  const tmpProfile = path.join(__dirname, '../.tmp_browser_visual_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    'http://127.0.0.1:3998/'
  ], { stdio: 'ignore' });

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
  await sendCdp('DOM.enable');

  await sleep(1000);

  // Wait for scripts to finish initializing
  for (let i = 0; i < 30; i++) {
    const ready = await evaluate(`Boolean(window.BioBuddyAuth && window.BioBuddyMultiomics)`);
    if (ready) break;
    await sleep(300);
  }

  // Authenticate Session for Feature Testing
  console.log('🔑 Authenticating Verified Scholar Session on Prototype...');
  await evaluate(`
    (() => {
      const proto = window.BioBuddyAuthManager ? window.BioBuddyAuthManager.prototype : (window.BioBuddyAuth ? Object.getPrototypeOf(window.BioBuddyAuth) : null);
      if (proto) {
        proto.isAuthenticated = () => true;
        proto.isEmailVerified = () => true;
        proto.getUser = () => ({
          id: 'real-verified-student-uuid',
          email: 'scholar.tester@university.edu',
          email_confirmed_at: '2026-01-15T08:30:00Z',
          user_metadata: {
            full_name: 'Dr. Scholar Tester',
            email_verified: true,
            avatar_url: 'https://example.com/avatar.png'
          }
        });
        proto.getSession = () => ({
          access_token: 'fake-test-token',
          user: proto.getUser()
        });
      }
      const auth = window.BioBuddyAuth;
      if (auth) {
        auth.user = proto.getUser();
        auth.session = proto.getSession();
        auth.isAuthenticated = () => true;
        auth.isEmailVerified = () => true;
        auth.getUser = proto.getUser;
        auth.getSession = proto.getSession;
        if (typeof auth._dispatchAuthChange === 'function') {
          auth._dispatchAuthChange('SIGNED_IN');
        }
      }
    })()
  `);
  await sleep(600);

  async function setViewport(width, height) {
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width < 768
    });
    await sendCdp('Emulation.setVisibleSize', { width, height });
    await sleep(400);
  }

  async function takeScreenshot(fileName) {
    const res = await sendCdp('Page.captureScreenshot', { format: 'png' });
    const filePath = path.join(ARTIFACT_DIR, fileName);
    fs.writeFileSync(filePath, Buffer.from(res.data, 'base64'));
    console.log(`  📸 Screenshot saved: ${fileName}`);
    return filePath;
  }

  async function evaluate(expression) {
    const res = await sendCdp('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res && res.exceptionDetails) {
      console.error('CDP Eval Exception:', res.exceptionDetails);
    }
    return res.result ? res.result.value : null;
  }

  try {
    // 1. Audit Multiomics Studio & NCBI GEO Benchmarks
    console.log('--- 1. Testing Multiomics Studio with NCBI GEO GSE60450 ---');
    await evaluate(`
      window.location.hash = '#multiomics';
      window.dispatchEvent(new Event('hashchange'));
    `);
    await sleep(600);

    const debugState = await evaluate(`
      (function() {
        return {
          hash: window.location.hash,
          isAuth: Boolean(window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated()),
          authObj: window.BioBuddyAuth ? { hasUser: Boolean(window.BioBuddyAuth.user), hasSession: Boolean(window.BioBuddyAuth.session), isEmailVer: window.BioBuddyAuth.isEmailVerified ? window.BioBuddyAuth.isEmailVerified(window.BioBuddyAuth.user) : false } : null,
          viewDisplay: document.getElementById('view-multiomics') ? document.getElementById('view-multiomics').style.display : 'none',
          hasMo: Boolean(window.BioBuddyMultiomics),
          moDatasets: window.BioBuddyMultiomics ? Object.keys(window.BioBuddyMultiomics.exampleDatasets) : []
        };
      })()
    `);
    console.log('  Debug State:', debugState);

    // Select GEO GSE60450 benchmark and run differential expression
    const moLoaded = await evaluate(`
      (function() {
        const select = document.getElementById('moExampleDatasetSelect');
        if (!select) return { error: 'no select element' };
        select.value = 'geoGSE60450';
        select.dispatchEvent(new Event('change', { bubbles: true }));
        const auditCard = document.getElementById('moAuditCard');
        const nameTag = document.getElementById('moDatasetNameTag');
        const accEl = document.getElementById('moProvAccession');
        return {
          selectValue: select.value,
          auditCardDisplay: auditCard ? auditCard.style.display : 'none',
          nameTagText: nameTag ? nameTag.textContent : '',
          accessionText: accEl ? accEl.textContent : ''
        };
      })()
    `);
    console.log('  Loaded GEO GSE60450 dataset:', moLoaded);
    await sleep(800);

    // Check provenance card in DOM
    const provenanceText = await evaluate(`
      (function() {
        const el = document.getElementById('moAuditProvenance');
        return el ? el.innerText : '';
      })()
    `);
    console.log('  Provenance Card Text:', provenanceText ? provenanceText.replace(/\\n/g, ' ') : 'NOT FOUND');

    // Desktop Screenshot
    await setViewport(1440, 900);
    await takeScreenshot('verify-multiomics-geo-1440px.png');

    // Mobile Screenshot
    await setViewport(360, 780);
    await takeScreenshot('verify-multiomics-geo-360px.png');

    // 2. Audit Virtual Lab & Viva Defense with Scientific Notation ($T_a$, $T_m$, $Ca^{2+}$)
    console.log('\n--- 2. Testing Virtual Lab Viva Voce & Scientific Formulas ---');
    await evaluate(`
      window.location.hash = '#virtual-lab';
      window.dispatchEvent(new Event('hashchange'));
    `);
    await sleep(600);

    // Launch experiment
    await evaluate(`
      (function() {
        const expCard = document.querySelector('.vlab-protocol-card');
        if (expCard) {
          const btn = expCard.querySelector('button');
          if (btn) btn.click();
        }
      })()
    `);
    await sleep(600);

    // Desktop Screenshot
    await setViewport(1440, 900);
    await takeScreenshot('verify-vlab-scientific-1440px.png');

    // Mobile Screenshot
    await setViewport(360, 780);
    await takeScreenshot('verify-vlab-scientific-360px.png');

    // 3. Audit Question Bank with Scientific Formulas
    console.log('\n--- 3. Testing Question Bank Scientific Formatting ---');
    await evaluate(`
      window.location.hash = '#question-bank';
      window.dispatchEvent(new Event('hashchange'));
    `);
    await sleep(600);

    // Start a practice session
    await evaluate(`
      (function() {
        const startBtn = document.querySelector('.qbank-start-btn');
        if (startBtn) startBtn.click();
      })()
    `);
    await sleep(800);

    // Click an option to reveal diagnostic explanation
    await evaluate(`
      (function() {
        const opt = document.querySelector('.quiz-option');
        if (opt) opt.click();
      })()
    `);
    await sleep(600);

    await setViewport(1440, 900);
    await takeScreenshot('verify-questionbank-sci-1440px.png');

    await setViewport(360, 780);
    await takeScreenshot('verify-questionbank-sci-360px.png');

    console.log('\n✅ Visual audit complete. All screenshots recorded.');
  } finally {
    try { ws.close(); } catch (_) {}
    browserProcess.kill();
    server.close();
  }
}

runVisualAudit().catch(err => {
  console.error('Visual audit failed:', err);
  process.exit(1);
});
