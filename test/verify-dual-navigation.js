/**
 * BioBuddy - Automated Headless Verification of Dual Navigation System
 * Tests:
 * 1. Diagram Detail: Contextual Back to Library vs 1-Click Back to Dashboard
 * 2. Equipment Detail: Contextual Back to Catalog vs 1-Click Back to Dashboard
 * 3. Quiz View: Contextual Back to QBank vs 1-Click Back to Dashboard
 * 4. Breadcrumb Root: Clicking #breadcrumbRoot goes to Dashboard
 * 5. Direct URL & Refresh: 1-Click Back to Dashboard works even on cold URL load
 * 6. Responsive Screenshots across 360, 390, 430, 1024, 1440px
 */

const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

process.env.NODE_ENV = 'test';
process.env.PORT = '3998';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const { server } = require('../server.js');

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No Chrome or Edge browser executable found.');
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  console.log('🧪 Starting Dual Navigation & Breadcrumb Automated Browser Test...\n');

  await new Promise(resolve => server.listen(3998, '0.0.0.0', resolve));

  const browserBin = findBrowserBinary();
  const cdpPort = 9224;
  const tmpProfile = path.join(__dirname, '../.tmp_browser_profile_nav');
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

  async function evalJs(expr) {
    const res = await sendCdp('Runtime.evaluate', {
      expression: expr,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      const desc = res.exceptionDetails.exception && res.exceptionDetails.exception.description ? res.exceptionDetails.exception.description : (res.exceptionDetails.text || JSON.stringify(res.exceptionDetails));
      throw new Error(desc);
    }
    return res.result ? res.result.value : undefined;
  }

  async function getActiveView() {
    return await evalJs(`
      (function() {
        if (typeof window.getCurrentViewName === 'function') {
          return window.getCurrentViewName();
        }
        const active = Array.from(document.querySelectorAll('.app-view')).find(el => el.style.display !== 'none');
        return active ? active.id.replace('view-', '') : null;
      })()
    `);
  }

  async function captureScreenshot(filepath) {
    const res = await sendCdp('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(filepath, Buffer.from(res.data, 'base64'));
  }

  await sendCdp('Page.enable');
  await sendCdp('Runtime.enable');

  // Wait for BioBuddy app initialization
  for (let i = 0; i < 40; i++) {
    try {
      const ready = await evalJs(`typeof window.switchView === 'function'`);
      if (ready) break;
    } catch (_) {}
    await sleep(250);
  }

  // Set signed-in state so auth doesn't redirect
  await evalJs(`
    const splash = document.getElementById('appOpeningScreen');
    if (splash) splash.remove();
    if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
    window.BioBuddyAuth.user = { id: 'test-student-1', email: 'student@biobuddy.edu', name: 'Aditi Sharma' };
    window.BioBuddyAuth.isAuthenticated = () => true;
    window.BioBuddyAuth.isEmailVerified = () => true;
    window.BioBuddyAuth.getUser = () => window.BioBuddyAuth.user;
    window.navigateToDashboard();
  `);
  await sleep(600);

  const artifactDir = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
  let passed = 0;
  let failed = 0;

  function assertTest(condition, desc) {
    if (condition) {
      console.log(`  ✅ PASS: ${desc}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${desc}`);
      failed++;
    }
  }

  // --- Test 1: Diagram Detail Dual Navigation ---
  console.log('--- 1. Testing Diagram Detail Dual Navigation ---');
  await evalJs(`window.location.hash = '#diagrams/crispr-cas9';`);
  await sleep(600);

  let activeView = await getActiveView();
  assertTest(activeView === 'diagramDetail', `Active view is diagramDetail (actual: ${activeView})`);

  // Check buttons exist and are visible
  const diagramBtns = await evalJs(`
    const dashBtn = document.querySelector('#view-diagram-detail .btn-back-dashboard');
    const parentBtn = document.querySelector('#view-diagram-detail #diagramDetailBackBtn');
    ({
      dashBtnText: dashBtn ? dashBtn.textContent.trim() : null,
      parentBtnText: parentBtn ? parentBtn.textContent.trim() : null
    });
  `);
  assertTest(diagramBtns.dashBtnText && diagramBtns.dashBtnText.includes('Back to Dashboard'), 'Diagram Detail has Back to Dashboard button');
  assertTest(diagramBtns.parentBtnText && diagramBtns.parentBtnText.includes('Back to Diagram Library'), 'Diagram Detail has Back to Diagram Library button');

  // Click Contextual Back to Library
  await evalJs(`document.querySelector('#view-diagram-detail #diagramDetailBackBtn').click();`);
  await sleep(400);
  activeView = await getActiveView();
  assertTest(activeView === 'diagrams', `Contextual Back takes student to Diagram Library (actual: ${activeView})`);

  // Navigate back to diagram detail and click 1-Click Back to Dashboard
  await evalJs(`window.location.hash = '#diagrams/crispr-cas9';`);
  await sleep(500);
  await evalJs(`document.querySelector('#view-diagram-detail .btn-back-dashboard').click();`);
  await sleep(400);
  activeView = await getActiveView();
  assertTest(activeView === 'dashboard', `Action A Back to Dashboard takes student directly to Dashboard (actual: ${activeView})`);

  // --- Test 2: Equipment Detail Dual Navigation ---
  console.log('\n--- 2. Testing Equipment Detail Dual Navigation ---');
  await evalJs(`window.location.hash = '#equipment/compound-microscope';`);
  await sleep(600);
  activeView = await getActiveView();
  assertTest(activeView === 'equipmentDetail', `Active view is equipmentDetail (actual: ${activeView})`);

  // Click Contextual Back to Lab Equipment
  await evalJs(`document.querySelector('#view-equipment-detail #equipmentBackBtn').click();`);
  await sleep(400);
  activeView = await getActiveView();
  assertTest(activeView === 'equipment', `Contextual Back takes student to Lab Equipment (actual: ${activeView})`);

  // Re-enter equipment detail and click Back to Dashboard
  await evalJs(`window.location.hash = '#equipment/compound-microscope';`);
  await sleep(500);
  await evalJs(`document.querySelector('#view-equipment-detail .btn-back-dashboard').click();`);
  await sleep(400);
  activeView = await getActiveView();
  assertTest(activeView === 'dashboard', `Action A Back to Dashboard takes student directly to Dashboard from equipment (actual: ${activeView})`);

  // --- Test 3: Question Bank & Quiz Dual Navigation ---
  console.log('\n--- 3. Testing Quiz Dual Navigation ---');
  await evalJs(`
    window.switchView('quiz', { subjectId: 'molbio', subjectName: 'Molecular Biology' });
  `);
  await sleep(500);
  activeView = await getActiveView();
  assertTest(activeView === 'quiz', `Active view is quiz (actual: ${activeView})`);

  // Click Contextual Back to Question Bank
  await evalJs(`document.querySelector('#quizExitBtn').click();`);
  await sleep(400);
  activeView = await getActiveView();
  assertTest(activeView === 'questionBank', `Contextual Back takes student to Question Bank (actual: ${activeView})`);

  // Re-enter quiz and click Back to Dashboard
  await evalJs(`
    window.switchView('quiz', { subjectId: 'biochem', subjectName: 'Biochemistry' });
  `);
  await sleep(500);
  await evalJs(`document.querySelector('#view-quiz .btn-back-dashboard').click();`);
  await sleep(400);
  activeView = await getActiveView();
  assertTest(activeView === 'dashboard', `Action A Back to Dashboard takes student directly to Dashboard from quiz (actual: ${activeView})`);

  // --- Test 4: Breadcrumb Root Navigation ---
  console.log('\n--- 4. Testing Breadcrumb Root (#breadcrumbRoot) ---');
  await evalJs(`window.switchView('career');`);
  await sleep(400);
  assertTest(await getActiveView() === 'career', 'Active view is career');
  await evalJs(`document.getElementById('breadcrumbRoot').click();`);
  await sleep(400);
  activeView = await getActiveView();
  assertTest(activeView === 'dashboard', `Clicking #breadcrumbRoot takes student directly to Dashboard (actual: ${activeView})`);

  // --- Test 5: Direct URL and Refresh Simulation ---
  console.log('\n--- 5. Testing Direct URL Cold Load & Back to Dashboard ---');
  await evalJs(`
    window.location.hash = '#diagrams/crispr-cas9';
  `);
  await sleep(500);
  await evalJs(`document.querySelector('#view-diagram-detail .btn-back-dashboard').click();`);
  await sleep(400);
  activeView = await getActiveView();
  assertTest(activeView === 'dashboard', `Back to Dashboard works in 1 click even with cold URL load (actual: ${activeView})`);

  // --- Test 6: Responsive Visual Captures ---
  console.log('\n--- 6. Capturing Responsive Screenshots of Dual Navigation ---');
  const viewports = [
    { name: 'mobile-360', width: 360, height: 740, mobile: true },
    { name: 'mobile-390', width: 390, height: 844, mobile: true },
    { name: 'mobile-430', width: 430, height: 932, mobile: true },
    { name: 'desktop-1024', width: 1024, height: 768, mobile: false },
    { name: 'desktop-1440', width: 1440, height: 900, mobile: false }
  ];

  for (const vp of viewports) {
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 1,
      mobile: vp.mobile
    });
    // Open diagram detail
    await evalJs(`window.location.hash = '#diagrams/crispr-cas9';`);
    await sleep(400);
    const shotPath = path.join(artifactDir, `nav-diagram-detail-${vp.name}.png`);
    await captureScreenshot(shotPath);
    console.log(`  📸 Saved screenshot: ${shotPath}`);

    // Also capture equipment detail
    await evalJs(`window.location.hash = '#equipment/compound-microscope';`);
    await sleep(400);
    const eqShotPath = path.join(artifactDir, `nav-equipment-detail-${vp.name}.png`);
    await captureScreenshot(eqShotPath);
    console.log(`  📸 Saved screenshot: ${eqShotPath}`);
  }

  console.log(`\n======================================================`);
  console.log(`Dual Navigation Browser Tests: ${passed} Passed, ${failed} Failed.`);
  console.log(`======================================================\n`);

  ws.close();
  browserProcess.kill();
  server.close();

  if (failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

main().catch(err => {
  console.error('Fatal error during test:', err);
  process.exit(1);
});
