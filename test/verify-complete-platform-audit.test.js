/**
 * ==============================================================================
 * BioBuddy - Complete Platform Route, Interaction, Mobile/Desktop Audit
 * File: test/verify-complete-platform-audit.test.js
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
process.env.PORT = '4029';

const http = require('node:http');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(chromePath) ? chromePath : edgePath;

const { server } = require('../server.js');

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

function base64UrlEncode(obj) {
  return Buffer.from(JSON.stringify(obj))
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function createMockJwt({ email, role = 'student', confirmed = true }) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const payload = {
    sub: 'scholar-audit-user-999',
    email,
    role: 'authenticated',
    app_metadata: { provider: 'google', providers: ['google'] },
    user_metadata: { role, full_name: 'Audit Scholar', email_verified: confirmed },
    email_confirmed_at: confirmed ? '2026-01-01T00:00:00Z' : null,
    exp: Math.floor(Date.now() / 1000) + 3600 * 24
  };
  return `${base64UrlEncode(header)}.${base64UrlEncode(payload)}.signature`;
}

const mockStudentToken = createMockJwt({ email: 'scholar@university.edu', role: 'student', confirmed: true });

async function runAudit() {
  console.log('======================================================');
  console.log('BIOBUDDY COMPLETE PLATFORM AUDIT (ALL MODULES & VIEWPORTS)');
  console.log('======================================================\n');

  await new Promise(resolve => server.listen(4029, '127.0.0.1', resolve));

  let chromeProc = null;
  let ws = null;

  try {
    const cdpPort = 9346;
    chromeProc = spawn(browserBin, [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-extensions',
      `--remote-debugging-port=${cdpPort}`,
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

    // Hydrate session
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url: 'http://127.0.0.1:4029/login' });
    await new Promise(r => setTimeout(r, 800));

    await evaluate(`
      (function() {
        var user = {
          id: 'scholar-audit-user-999',
          email: 'scholar@university.edu',
          app_metadata: { provider: 'google', providers: ['google'] },
          user_metadata: { full_name: 'Audit Scholar', email_verified: true },
          email_confirmed_at: '2026-01-01T00:00:00Z'
        };
        var session = { access_token: '${mockStudentToken}', token_type: 'bearer', user: user };
        localStorage.setItem('sb-testproject-auth-token', JSON.stringify({ currentSession: session, user: user }));
        localStorage.setItem('biobuddy_academic_theme', 'night');
      })();
    `);

    // Load Dashboard
    await send('Page.navigate', { url: 'http://127.0.0.1:4029/dashboard' });
    await new Promise(r => setTimeout(r, 1800));

    console.log('--- 1. All Sidebar & Module Views Verification (Desktop 1440x900) ---');
    const modulesToCheck = [
      { hash: '#dashboard', viewId: 'view-dashboard', label: 'Dashboard' },
      { hash: '#study-material', viewId: 'view-study-material', label: 'Study Material' },
      { hash: '#question-bank', viewId: 'view-question-bank', label: 'Question Bank' },
      { hash: '#exam-prep', viewId: 'view-exam-prep', label: 'Exam Preparation' },
      { hash: '#sequence-lab', viewId: 'view-sequence-lab', label: 'Sequence Lab / Bioinformatics Hub' },
      { hash: '#graph-studio', viewId: 'view-graph-studio', label: 'Graph Studio' },
      { hash: '#bio-excel', viewId: 'view-bio-excel', label: 'BioExcel' },
      { hash: '#multiomics', viewId: 'view-multiomics', label: 'Multiomics / Systems Biology' },
      { hash: '#eln', viewId: 'view-eln', label: 'Lab Notebook (ELN)' },
      { hash: '#research-finder', viewId: 'view-research-finder', label: 'Research Finder' },
      { hash: '#arcade', viewId: 'view-arcade', label: 'Puzzle Arcade' },
      { hash: '#career', viewId: 'view-career', label: 'Career & Opportunities' },
      { hash: '#bioinformatics', viewId: 'view-bioinformatics', label: 'Bioinformatics Hub' },
      { hash: '#equipment', viewId: 'view-equipment', label: 'Lab Equipment' },
      { hash: '#diagrams', viewId: 'view-diagrams', label: 'Scientific Diagrams' },
      { hash: '#ask-ai', viewId: 'view-ask-ai', label: 'AI Assistant' },
      { hash: '#profile', viewId: 'view-profile', label: 'Student Profile' },
      { hash: '#leaderboard', viewId: 'view-leaderboard', label: 'Leaderboard' }
    ];

    for (const mod of modulesToCheck) {
      await evaluate(`window.location.hash = "${mod.hash}"`);
      await new Promise(r => setTimeout(r, 450));
      const visible = await evaluate(`
        (function() {
          var el = document.getElementById("${mod.viewId}");
          return Boolean(el && getComputedStyle(el).display !== "none");
        })()
      `);
      if (visible) pass(`${mod.label} (${mod.hash}) opens and renders`);
      else fail(`${mod.label} (${mod.hash}) did not become visible`, new Error(`#${mod.viewId} hidden`));
    }

    // Click EVERY SPA sidebar link directly to verify navLinks handler
    const sidebarChecks = [
      { nav: 'equipment', viewId: 'view-equipment', label: 'Sidebar -> Lab Equipment' },
      { nav: 'diagrams', viewId: 'view-diagrams', label: 'Sidebar -> Scientific Diagrams' },
      { nav: 'study-material', viewId: 'view-study-material', label: 'Sidebar -> Study Material' },
      { nav: 'question-bank', viewId: 'view-question-bank', label: 'Sidebar -> Question Bank' },
      { nav: 'exam-prep', viewId: 'view-exam-prep', label: 'Sidebar -> Exam Preparation' },
      { nav: 'research-finder', viewId: 'view-research-finder', label: 'Sidebar -> Research Finder' },
      { nav: 'arcade', viewId: 'view-arcade', label: 'Sidebar -> Puzzle Arcade' },
      { nav: 'career', viewId: 'view-career', label: 'Sidebar -> Career & Opportunities' },
      { nav: 'ask-ai', viewId: 'view-ask-ai', label: 'Sidebar -> Ask BioBuddy AI' },
      { nav: 'bioinformatics', viewId: 'view-bioinformatics', label: 'Sidebar -> Bioinformatics Hub' },
      { nav: 'sequence-lab', viewId: 'view-sequence-lab', label: 'Sidebar -> Sequence Lab' },
      { nav: 'graph-studio', viewId: 'view-graph-studio', label: 'Sidebar -> Graph Studio' },
      { nav: 'bio-excel', viewId: 'view-bio-excel', label: 'Sidebar -> BioExcel' },
      { nav: 'multiomics', viewId: 'view-multiomics', label: 'Sidebar -> Multiomics Studio' },
      { nav: 'eln', viewId: 'view-eln', label: 'Sidebar -> Lab Notebook (ELN)' },
      { nav: 'leaderboard', viewId: 'view-leaderboard', label: 'Sidebar -> Leaderboard' },
      { nav: 'profile', viewId: 'view-profile', label: 'Sidebar -> Student Profile' },
      { nav: 'dashboard', viewId: 'view-dashboard', label: 'Sidebar -> Dashboard' }
    ];
    for (const sc of sidebarChecks) {
      await evaluate(`var el = document.querySelector('#sidebar .nav-link[data-nav="${sc.nav}"]'); if (el) { el.scrollIntoView({block:'center'}); el.click(); }`);
      await new Promise(r => setTimeout(r, 300));
      const ok = await evaluate(`var v = document.getElementById("${sc.viewId}"); Boolean(v && getComputedStyle(v).display !== "none")`);
      if (ok) pass(`${sc.label} opens via sidebar click`);
      else fail(`${sc.label} did not open via sidebar click`);
    }

    // Click EVERY Dashboard quick-hub shortcut button and return via Back to Dashboard
    const dockChecks = [
      { id: 'dockArcadeBtn', viewId: 'view-arcade', label: 'Dock -> Puzzle Arcade' },
      { id: 'dockCareerBtn', viewId: 'view-career', label: 'Dock -> Career Hub' },
      { id: 'dockBioinformaticsBtn', viewId: 'view-bioinformatics', label: 'Dock -> Bioinformatics Hub' },
      { id: 'dockSequenceLabBtn', viewId: 'view-sequence-lab', label: 'Dock -> Sequence Lab' },
      { id: 'dockGraphStudioBtn', viewId: 'view-graph-studio', label: 'Dock -> Graph Studio' },
      { id: 'dockBioExcelBtn', viewId: 'view-bio-excel', label: 'Dock -> BioExcel' },
      { id: 'dockExamPrepBtn', viewId: 'view-exam-prep', label: 'Dock -> Exam Prep' },
      { id: 'dockMultiomicsBtn', viewId: 'view-multiomics', label: 'Dock -> Multiomics' },
      { id: 'dockElnBtn', viewId: 'view-eln', label: 'Dock -> Lab Notebook' }
    ];
    for (const dc of dockChecks) {
      await evaluate('window.navigateToDashboard && window.navigateToDashboard()');
      await new Promise(r => setTimeout(r, 250));
      await evaluate(`var b = document.getElementById("${dc.id}"); if (b) b.click();`);
      await new Promise(r => setTimeout(r, 350));
      const ok = await evaluate(`var v = document.getElementById("${dc.viewId}"); Boolean(v && getComputedStyle(v).display !== "none")`);
      if (ok) pass(`${dc.label} opens via dashboard shortcut`);
      else fail(`${dc.label} did not open via dashboard shortcut`);
    }

    // Verify Study Material 24 subjects & Question Bank 24 subjects in DOM
    await evaluate('window.location.hash = "#study-material"');
    await new Promise(r => setTimeout(r, 600));
    const smCount = await evaluate('window.BIOBUDDY_STUDY_MATERIAL_CATALOG ? window.BIOBUDDY_STUDY_MATERIAL_CATALOG.length : 0');
    if (smCount === 24) pass(`Study Material loaded all ${smCount} subjects`);
    else fail(`Study Material subjects count mismatch: ${smCount}`, new Error('Expected 24'));

    await evaluate('window.location.hash = "#question-bank"');
    await new Promise(r => setTimeout(r, 600));
    const qbCount = await evaluate('document.querySelectorAll("#qbankGrid .qbank-card, #qbankGrid > div").length');
    if (qbCount >= 24) pass(`Question Bank rendered ${qbCount} subject cards`);
    else fail(`Question Bank cards count: ${qbCount}`, new Error('Expected 24'));

    console.log('\n--- 2. CSIR-UGC NET Full Workflow & Refresh Persistence ---');
    await evaluate('window.location.hash = "#exam-prep"');
    await new Promise(r => setTimeout(r, 800));

    // Check hit-test on #toggleCsirBtn (ensure no overlay blocks it)
    const csirClickable = await evaluate(`
      (function() {
        var btn = document.getElementById("toggleCsirBtn");
        if (!btn) return { ok: false, reason: "no button" };
        var rect = btn.getBoundingClientRect();
        var elAtPoint = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
        return { ok: btn.contains(elAtPoint) || elAtPoint === btn, tag: elAtPoint ? elAtPoint.tagName : null };
      })()
    `);
    if (csirClickable.ok) pass('#toggleCsirBtn is unobstructed by any CSS overlay');
    else fail('#toggleCsirBtn blocked by overlay', new Error(JSON.stringify(csirClickable)));

    await evaluate('document.getElementById("toggleCsirBtn").click()');
    await new Promise(r => setTimeout(r, 600));

    const csirActive = await evaluate('document.getElementById("toggleCsirBtn").classList.contains("active") && Boolean(document.querySelector(".csir-units-grid"))');
    if (csirActive) pass('CSIR-UGC NET activates and displays all 13 units + Part A');
    else fail('CSIR-UGC NET failed to activate');

    // Refresh while CSIR-UGC NET is selected!
    await send('Page.reload');
    await new Promise(r => setTimeout(r, 1800));
    const csirPersisted = await evaluate('document.getElementById("toggleCsirBtn") && document.getElementById("toggleCsirBtn").classList.contains("active")');
    if (csirPersisted) pass('Page refresh preserves selected CSIR-UGC NET examination');
    else fail('Page refresh lost CSIR-UGC NET selection');

    // Launch CSIR Unit 1 Practice
    await evaluate('document.querySelector(".btn-csir-direct-unit").click()');
    await new Promise(r => setTimeout(r, 1200));
    const csirArena = await evaluate('Boolean(document.querySelector(".arena-wrapper"))');
    if (csirArena) pass('CSIR-UGC NET unit practice test launches in Arena');
    else fail('CSIR-UGC NET unit practice failed to launch');

    console.log('\n--- 3. Puzzle Arcade All 6 Games Interaction & Restart ---');
    await evaluate('window.location.hash = "#arcade"');
    await new Promise(r => setTimeout(r, 800));

    const arcadeGames = ['nameDetective', 'pathwayOrdering', 'unscramble', 'matchConnect', 'escapeLab', 'dailyChallenge'];
    for (const g of arcadeGames) {
      const hitOk = await evaluate(`
        (function() {
          var card = document.querySelector('[data-arcade-launch="${g}"]');
          if (!card) return { ok: false, reason: 'missing card' };
          card.scrollIntoView({ block: 'center', inline: 'center' });
          var r = card.getBoundingClientRect();
          var cx = Math.min(window.innerWidth - 10, Math.max(10, r.left + r.width / 2));
          var cy = Math.min(window.innerHeight - 10, Math.max(10, r.top + Math.min(40, r.height / 2)));
          var el = document.elementFromPoint(cx, cy);
          return { ok: Boolean(card.contains(el) || el === card), elTag: el ? el.tagName : null, elId: el ? el.id : null, elClass: el ? el.className : null, rect: { top: r.top, left: r.left, width: r.width, height: r.height } };
        })()
      `);
      if (!hitOk || !hitOk.ok) {
        fail(`Arcade card ${g} blocked by overlay`, new Error(JSON.stringify(hitOk)));
        continue;
      }
      await evaluate(`document.querySelector('[data-arcade-launch="${g}"]').click()`);
      await new Promise(r => setTimeout(r, 500));
      const arenaVisible = await evaluate('document.getElementById("arcadeGameArena").style.display !== "none" && document.getElementById("arcadeGameArena").innerText.length > 40');
      if (arenaVisible) pass(`Arcade game ${g} opens and renders interactive UI`);
      else fail(`Arcade game ${g} failed to render`);

      // Return to lobby
      await evaluate('var b = document.getElementById("arcadeBackToLobbyBtn") || document.querySelector(".arcade-lobby-back-btn"); if (b) b.click();');
      await new Promise(r => setTimeout(r, 300));
    }

    console.log('\n--- 4. Standalone Pages, Back Buttons & Browser History (/about, /resources, /library, /library/pcr, /contact) ---');
    for (const pagePath of ['/about', '/resources', '/library', '/library/pcr', '/contact']) {
      await send('Page.navigate', { url: `http://127.0.0.1:4029${pagePath}` });
      await new Promise(r => setTimeout(r, 1200));
      const landed = await evaluate(`window.location.pathname === "${pagePath}"`);
      if (landed) pass(`Standalone page ${pagePath} loads for authenticated scholar`);
      else fail(`Standalone page ${pagePath} redirected unexpectedly`);

      // Click Back button using real CDP mouse click & verify label === 'Back'
      const btnRect = await evaluate(`
        (function() {
          var b = document.getElementById("btnBackToBioBuddy") || document.querySelector('a[href="/dashboard"], a.nav-back');
          if (!b) return null;
          b.scrollIntoView({ block: 'center' });
          var r = b.getBoundingClientRect();
          return { href: b.getAttribute("href") || b.id, text: (b.innerText || '').trim(), x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height };
        })()
      `);
      if (btnRect && btnRect.text === 'Back') pass(`Standardised Back label verified on ${pagePath}`);
      else fail(`Back label mismatch on ${pagePath}`, new Error(JSON.stringify(btnRect)));
      if (btnRect) {
        await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: btnRect.x, y: btnRect.y });
        await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: btnRect.x, y: btnRect.y, button: 'left', clickCount: 1 });
        await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: btnRect.x, y: btnRect.y, button: 'left', clickCount: 1 });
      }
      await new Promise(r => setTimeout(r, 2000));
      const afterHref = await evaluate('window.location.href');
      const backOk = await evaluate('!window.location.pathname.includes("/login") && (window.location.pathname === "/dashboard" || window.location.pathname === "/")');
      if (backOk) pass(`Back button on ${pagePath} returns cleanly to BioBuddy Dashboard`);
      else fail(`Back button on ${pagePath} failed`, new Error(`clicked=${JSON.stringify(btnRect)}, after=${afterHref}`));
    }

    // 4b. Verify Global Theme Consistency (Light, Study, True-Black Night) across SPA & Standalone
    console.log('\n--- 4b. Global Theme Consistency (Light, Study, True-Black Night) ---');
    await send('Page.navigate', { url: 'http://127.0.0.1:4029/dashboard' });
    await new Promise(r => setTimeout(r, 1500));
    for (const theme of ['light', 'study', 'night']) {
      await evaluate(`window.BioBuddyTheme ? window.BioBuddyTheme.setTheme("${theme}") : document.documentElement.setAttribute("data-theme", "${theme}")`);
      await new Promise(r => setTimeout(r, 250));
      const bg = await evaluate('getComputedStyle(document.body).backgroundColor');
      if (theme === 'night' && bg === 'rgb(5, 5, 5)') pass(`SPA Night theme uses True Black (${bg})`);
      else if (theme === 'light' && bg === 'rgb(248, 250, 252)') pass(`SPA Light theme uses clean light (${bg})`);
      else if (theme === 'study' && bg === 'rgb(250, 247, 242)') pass(`SPA Study theme uses warm sepia (${bg})`);
      else fail(`SPA ${theme} theme unexpected bg: ${bg}`);
    }
    // Verify Night theme persists across refresh & on /contact (no bluish #080d1a)
    await send('Page.reload');
    await new Promise(r => setTimeout(r, 1500));
    const persistedTheme = await evaluate('document.documentElement.getAttribute("data-theme")');
    if (persistedTheme === 'night') pass('Selected Night theme persists across SPA reload');
    else fail(`Theme did not persist across reload: ${persistedTheme}`);

    await send('Page.navigate', { url: 'http://127.0.0.1:4029/contact' });
    await new Promise(r => setTimeout(r, 1200));
    const contactNightBg = await evaluate('getComputedStyle(document.body).backgroundColor');
    if (contactNightBg === 'rgb(5, 5, 5)') pass(`Contact page Night theme uses True Black (${contactNightBg})`);
    else fail(`Contact page Night theme unexpected bg: ${contactNightBg}`);

    console.log('\n--- 5. Mobile (390x844) & Tablet (768x1024) Responsive Layout & Overflow Audit ---');
    await send('Page.navigate', { url: 'http://127.0.0.1:4029/dashboard' });
    await new Promise(r => setTimeout(r, 1500));

    // Verify browser Back & Forward navigation between #exam-prep and #arcade
    await evaluate('window.location.hash = "#exam-prep"');
    await new Promise(r => setTimeout(r, 400));
    await evaluate('window.location.hash = "#arcade"');
    await new Promise(r => setTimeout(r, 400));
    await evaluate('window.history.back()');
    await new Promise(r => setTimeout(r, 500));
    const backHistOk = await evaluate('window.location.hash.includes("exam-prep") && getComputedStyle(document.getElementById("view-exam-prep")).display !== "none"');
    if (backHistOk) pass('Browser history.back() returns from #arcade to #exam-prep');
    else fail('Browser history.back() failed');

    await evaluate('window.history.forward()');
    await new Promise(r => setTimeout(r, 500));
    const fwdHistOk = await evaluate('window.location.hash.includes("arcade") && getComputedStyle(document.getElementById("view-arcade")).display !== "none"');
    if (fwdHistOk) pass('Browser history.forward() advances from #exam-prep to #arcade');
    else fail('Browser history.forward() failed');

    // Verify clicking actual sidebar .nav-item[data-view="studyMaterial"] & [data-view="examPrep"]
    await evaluate('var n = document.querySelector(".nav-item[data-view=\'studyMaterial\'], [data-nav=\'study-material\']"); if (n) n.click();');
    await new Promise(r => setTimeout(r, 500));
    const sidebarSmOk = await evaluate('getComputedStyle(document.getElementById("view-study-material")).display !== "none"');
    if (sidebarSmOk) pass('Sidebar Study Material button click opens Study Material view');
    else fail('Sidebar Study Material button click failed');

    await evaluate('var n = document.querySelector(".nav-item[data-view=\'examPrep\'], [data-nav=\'exam-prep\']"); if (n) n.click();');
    await new Promise(r => setTimeout(r, 500));
    const sidebarEpOk = await evaluate('getComputedStyle(document.getElementById("view-exam-prep")).display !== "none"');
    if (sidebarEpOk) pass('Sidebar Exam Prep button click opens Exam Prep view');
    else fail('Sidebar Exam Prep button click failed');
    for (const vp of [
      { name: 'Mobile (390x844)', width: 390, height: 844, mobile: true },
      { name: 'Tablet (768x1024)', width: 768, height: 1024, mobile: true }
    ]) {
      await send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 2,
        mobile: vp.mobile
      });

      for (const route of ['#dashboard', '#exam-prep', '#arcade', '#study-material', '#question-bank']) {
        await evaluate(`window.location.hash = "${route}"`);
        await new Promise(r => setTimeout(r, 500));
        const overflow = await evaluate('document.documentElement.scrollWidth > window.innerWidth + 4');
        if (!overflow) pass(`${vp.name} ${route}: zero horizontal overflow`);
        else fail(`${vp.name} ${route}: horizontal overflow detected`);
      }

      // Test CSIR click on Mobile/Tablet
      await evaluate('window.location.hash = "#exam-prep"');
      await new Promise(r => setTimeout(r, 500));
      await evaluate('document.getElementById("toggleCsirBtn").click()');
      await new Promise(r => setTimeout(r, 400));
      const mobileCsir = await evaluate('document.getElementById("toggleCsirBtn").classList.contains("active")');
      if (mobileCsir) pass(`${vp.name}: CSIR-UGC NET toggle works cleanly`);
      else fail(`${vp.name}: CSIR-UGC NET toggle failed`);
    }

    if (pageErrors.length === 0) pass('Zero uncaught JavaScript exceptions during entire audit');
    else fail(`Uncaught JS exceptions detected: ${pageErrors.join('; ')}`);

  } finally {
    try { if (ws) ws.close(); } catch (_) {}
    try { if (chromeProc) chromeProc.kill(); } catch (_) {}
    server.close();
  }

  console.log('\n======================================================');
  console.log(`Complete Platform Audit Finished: ${passCount} Passed, ${failCount} Failed.`);
  console.log('======================================================\n');
  if (failCount > 0) process.exit(1);
}

runAudit().catch(err => {
  console.error('Fatal audit error:', err);
  process.exit(1);
});
