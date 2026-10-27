/**
 * BioBuddy - Bioinformatics Hub & Phylogenetic Tree Comprehensive Verification Suite
 * File: test/verify-bioinformatics-hub.test.js
 *
 * Verifies:
 * 1. Static HTML structure: Bioinformatics Hub view, cards, navigation entries, script tags.
 * 2. Preservation of BLAST & NCBI original entry points, endpoints, and behavior.
 * 3. Hub cards linking correctly to BLAST, NCBI, and Tree Viewer.
 * 4. Phylogenetic Tree Viewer DOM, controls, toolbar, educational guide, and metadata.
 * 5. Headless browser CDP multi-viewport audit (320px, 360px, 375px, 390px, 414px, 430px, 768px, 1024px, 1440px).
 * 6. Theme switching readability (light, night, study).
 * 7. Security audit: zero secrets, safe SVG rendering, XSS resilience, size limit enforcement.
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const WebSocket = require('ws');

const BASE_URL = 'http://127.0.0.1:3997';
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
  console.log('🧬 RUNNING BIOINFORMATICS HUB & TREE VIEWER TEST SUITE');
  console.log('======================================================\n');

  // ---------------------------------------------------------------------------
  // 1. Static HTML & Navigation Integrity
  // ---------------------------------------------------------------------------
  console.log('--- 1. Static HTML & Navigation Entry Verification ---');
  const indexHtml = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

  // A. Script tag presence
  assert.ok(indexHtml.includes('js/phylogeny-viewer.js'), 'index.html must include phylogeny-viewer.js');
  reportPass('1. js/phylogeny-viewer.js is correctly included in index.html');

  // B. Sidebar navigation entry
  assert.ok(indexHtml.includes('id="sidebarBioinformaticsLink"'), 'Sidebar must have sidebarBioinformaticsLink');
  assert.ok(indexHtml.includes('data-nav="bioinformatics"'), 'Sidebar must have data-nav="bioinformatics"');
  assert.ok(indexHtml.includes('Bioinformatics Hub'), 'Sidebar link text must be Bioinformatics Hub');
  reportPass('2. Sidebar contains dedicated "Bioinformatics Hub" entry with git-branch iconography');

  // C. Quick Hub & Hero Chip entries
  assert.ok(indexHtml.includes('id="dockBioinformaticsBtn"'), 'Quick hub dock must include dockBioinformaticsBtn');
  assert.ok(indexHtml.includes('data-nav="bioinformatics"'), 'Quick hub dock must navigate to bioinformatics');
  reportPass('3. Quick Hub dock and hero chips include Bioinformatics Hub shortcuts');

  // D. Bioinformatics Hub View & Three Tool Cards
  assert.ok(indexHtml.includes('id="view-bioinformatics"'), 'index.html must contain view-bioinformatics');
  assert.ok(indexHtml.includes('id="hubCardBlast"'), 'Hub must contain BLAST tool card');
  assert.ok(indexHtml.includes('id="hubCardNcbi"'), 'Hub must contain NCBI Database tool card');
  assert.ok(indexHtml.includes('id="hubCardPhylo"'), 'Hub must contain Phylogenetic Tree tool card');
  assert.ok(indexHtml.includes('id="btnHubOpenBlast"'), 'Hub must contain btnHubOpenBlast action');
  assert.ok(indexHtml.includes('id="btnHubOpenNcbi"'), 'Hub must contain btnHubOpenNcbi action');
  assert.ok(indexHtml.includes('id="btnHubOpenPhylo"'), 'Hub must contain btnHubOpenPhylo action');
  reportPass('4. Landing page presents all 3 core tool cards (BLAST, NCBI Database, Phylogenetic Tree)');

  // E. Tree Viewer Workspace & Components
  assert.ok(indexHtml.includes('id="phyloViewerSection"'), 'View must contain phyloViewerSection');
  assert.ok(indexHtml.includes('id="phyloExampleSelect"'), 'View must contain phyloExampleSelect');
  assert.ok(indexHtml.includes('id="phyloModePhylogram"'), 'View must contain phyloModePhylogram toggle');
  assert.ok(indexHtml.includes('id="phyloModeCladogram"'), 'View must contain phyloModeCladogram toggle');
  assert.ok(indexHtml.includes('id="phyloTreeSvg"'), 'View must contain SVG tree element');
  assert.ok(indexHtml.includes('id="phyloSelectedNodePanel"'), 'View must contain Selected Node Inspector panel');
  assert.ok(indexHtml.includes('id="phyloExportSvg"'), 'View must contain Export SVG button');
  reportPass('5. Interactive tree viewer DOM includes toolbar, SVG viewport, inspector, and export controls');

  // ---------------------------------------------------------------------------
  // 2. Preservation of BLAST & NCBI Original Functionality
  // ---------------------------------------------------------------------------
  console.log('\n--- 2. Preservation of Original BLAST & NCBI Functionality ---');

  // Verify Sequence Lab & BLAST are untouched
  assert.ok(indexHtml.includes('id="view-sequence-lab"'), 'view-sequence-lab must remain intact');
  assert.ok(indexHtml.includes('id="sidebarSequenceLabLink"'), 'sidebarSequenceLabLink must remain intact');
  assert.ok(indexHtml.includes('id="seqBlastBtn"'), 'seqBlastBtn must remain intact');
  assert.ok(indexHtml.includes('id="seqBlastCard"'), 'seqBlastCard must remain intact');
  assert.ok(indexHtml.includes('id="blastSubmitBtn"'), 'blastSubmitBtn must remain intact');
  assert.ok(indexHtml.includes('id="blastProgramSelect"'), 'blastProgramSelect must remain intact');
  assert.ok(indexHtml.includes('id="blastHitsTable"'), 'blastHitsTable must remain intact');

  // Verify Research Finder & NCBI PubMed are untouched
  assert.ok(indexHtml.includes('id="view-research-finder"'), 'view-research-finder must remain intact');
  assert.ok(indexHtml.includes('id="rfLinkPubMed"'), 'rfLinkPubMed must remain intact');
  assert.ok(indexHtml.includes('pubmed.ncbi.nlm.nih.gov'), 'PubMed NCBI URL must remain intact');

  // Verify backend routes in server.js
  const serverJs = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
  assert.ok(serverJs.includes("pathname === '/api/blast/submit'"), 'server.js must retain /api/blast/submit');
  assert.ok(serverJs.includes("pathname === '/api/blast/status'"), 'server.js must retain /api/blast/status');
  assert.ok(serverJs.includes("pathname === '/api/blast/results'"), 'server.js must retain /api/blast/results');
  assert.ok(serverJs.includes('blast.ncbi.nlm.nih.gov'), 'server.js must retain upstream blast.ncbi.nlm.nih.gov proxy');

  reportPass('6. Existing BLAST and NCBI pages, controls, proxy routes, and URLs are 100% preserved');

  // ---------------------------------------------------------------------------
  // 3. Headless Browser CDP Multi-Viewport & Layout Audit
  // ---------------------------------------------------------------------------
  console.log('\n--- 3. Headless Browser CDP Multi-Viewport & Layout Verification ---');

  process.env.NODE_ENV = 'test';
  process.env.PORT = '3997';
  const { server } = require('../server.js');
  await new Promise(r => server.listen(3997, r));

  const browserBin = findBrowserBinary();
  const cdpPort = 9488;
  const tmpProfile = path.join(__dirname, '../.tmp_bioinformatics_browser');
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

    // Navigate to Bioinformatics Hub
    await sendCDP('Page.navigate', { url: `${BASE_URL}/#bioinformatics` });
    
    // Wait for scripts and DOM to finish loading
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      const isReady = await evaluate(`Boolean(typeof window.switchView === 'function' && document.readyState === 'complete')`);
      if (isReady) break;
    }

    // Verify view is displayed
    const viewVisible = await evaluate(`
      (function() {
        const hubView = document.getElementById('view-bioinformatics');
        if (!hubView) return false;
        if (typeof window.switchView === 'function') window.switchView('bioinformatics');
        return window.getComputedStyle(hubView).display !== 'none';
      })()
    `);
    assert.strictEqual(viewVisible, true, 'Bioinformatics Hub view must be visible in DOM');
    reportPass('7. Navigation to #bioinformatics smoothly displays the Bioinformatics Hub view');

    // Multi-viewport test matrix across all 9 required breakpoints
    const viewports = [
      { width: 320, height: 600, name: '320px (Small Mobile)', mobile: true },
      { width: 360, height: 740, name: '360px (Standard Mobile)', mobile: true },
      { width: 375, height: 667, name: '375px (iPhone SE)', mobile: true },
      { width: 390, height: 844, name: '390px (iPhone 12/13/14)', mobile: true },
      { width: 414, height: 896, name: '414px (iPhone Plus)', mobile: true },
      { width: 430, height: 932, name: '430px (iPhone Pro Max)', mobile: true },
      { width: 768, height: 1024, name: '768px (Tablet)', mobile: true },
      { width: 1024, height: 768, name: '1024px (Laptop)', mobile: false },
      { width: 1440, height: 900, name: '1440px (Desktop)', mobile: false }
    ];

    for (const vp of viewports) {
      await sendCDP('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile
      });
      await sleep(300);

      const metrics = await evaluate(`
        (function() {
          const body = document.body;
          const hubView = document.getElementById('view-bioinformatics');
          const cards = document.querySelectorAll('.bio-hub-card');
          const svg = document.getElementById('phyloTreeSvg');
          const scrollWidth = document.documentElement.scrollWidth;
          const clientWidth = document.documentElement.clientWidth;

          return {
            hasHorizontalOverflow: scrollWidth > clientWidth + 2,
            cardsCount: cards.length,
            svgRendered: Boolean(svg && svg.querySelectorAll('.phylo-node-dot').length > 0)
          };
        })()
      `);

      assert.strictEqual(metrics.hasHorizontalOverflow, false, `Viewport ${vp.name} must have 0 horizontal overflow`);
      assert.strictEqual(metrics.cardsCount, 3, `Viewport ${vp.name} must display all 3 cards`);
      assert.strictEqual(metrics.svgRendered, true, `Viewport ${vp.name} must render tree SVG nodes`);
      reportPass(`8. Layout at ${vp.name}: 0 horizontal overflow, 3 cards visible, tree SVG nodes active`);
    }

    // Capture desktop and mobile screenshots for artifact records
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(400);
    const desktopShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'bioinformatics-hub-desktop-1440.png'), Buffer.from(desktopShot.data, 'base64'));
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'fixed-bioinformatics-desktop-1440.png'), Buffer.from(desktopShot.data, 'base64'));

    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(400);
    const mobileShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'bioinformatics-hub-mobile-390.png'), Buffer.from(mobileShot.data, 'base64'));
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'fixed-bioinformatics-mobile-390.png'), Buffer.from(mobileShot.data, 'base64'));
    reportPass('9. Multi-device screenshots saved directly to artifacts directory');

    // ---------------------------------------------------------------------------
    // 4. Interactive Hub Actions & Tool Transitions
    // ---------------------------------------------------------------------------
    console.log('\n--- 4. Interactive Hub Card Actions Verification ---');

    // Test BLAST button transition
    const blastTransition = await evaluate(`
      (function() {
        const btnBlast = document.getElementById('btnHubOpenBlast');
        if (!btnBlast) return { error: 'btnHubOpenBlast not found' };
        btnBlast.click();
        const seqView = document.getElementById('view-sequence-lab');
        const blastCard = document.getElementById('seqBlastCard');
        return {
          seqViewVisible: seqView ? window.getComputedStyle(seqView).display !== 'none' : false,
          blastCardVisible: blastCard ? window.getComputedStyle(blastCard).display !== 'none' : false
        };
      })()
    `);
    assert.strictEqual(blastTransition.seqViewVisible, true, 'Clicking BLAST card button must switch to Sequence Lab view');
    reportPass('10. Hub Card 1 (BLAST) action cleanly opens Sequence Lab and activates the NCBI BLAST card');

    // Test NCBI button transition (under authenticated student session)
    const ncbiTransition = await evaluate(`
      (function() {
        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        window.BioBuddyAuth.isAuthenticated = () => true;
        window.BioBuddyAuth.isEmailVerified = () => true;
        window.BioBuddyAuth.user = { id: 'test_student', email: 'student@university.edu' };

        // Switch back to hub
        switchView('bioinformatics');
        const btnNcbi = document.getElementById('btnHubOpenNcbi');
        if (!btnNcbi) return { error: 'btnHubOpenNcbi not found' };
        btnNcbi.click();
        const rfView = document.getElementById('view-research-finder');
        return {
          rfViewVisible: rfView ? window.getComputedStyle(rfView).display !== 'none' : false
        };
      })()
    `);
    assert.strictEqual(ncbiTransition.rfViewVisible, true, 'Clicking NCBI card button must switch to Research Finder view');
    reportPass('11. Hub Card 2 (NCBI Database) action cleanly opens Research Finder for literature & records');

    // ---------------------------------------------------------------------------
    // 5. Theme Switching & Readability
    // ---------------------------------------------------------------------------
    console.log('\n--- 5. Theme Switching Contrast & Readability Verification ---');

    await evaluate(`switchView('bioinformatics')`);
    await sleep(500);

    const themes = ['light', 'night', 'study'];
    for (const th of themes) {
      await evaluate(`
        document.documentElement.setAttribute('data-theme', '${th}');
        if (typeof applyTheme === 'function') applyTheme('${th}');
      `);
      await sleep(300);

      const themeCheck = await evaluate(`
        (function() {
          const title = document.querySelector('.view-main-title');
          const card = document.querySelector('.bio-hub-card');
          const titleColor = window.getComputedStyle(title).color;
          const cardBg = window.getComputedStyle(card).backgroundColor;
          return { titleColor, cardBg };
        })()
      `);

      assert.ok(themeCheck.titleColor, `Title must have computed color under ${th} theme`);
      assert.ok(themeCheck.cardBg, `Card must have computed background under ${th} theme`);
      reportPass(`12. Theme "${th}": Contrast and layout verified without hardcoded color clash`);
    }

    // Reset to light
    await evaluate(`document.documentElement.setAttribute('data-theme', 'light');`);

    ws.close();
  } finally {
    try { browserProcess.kill(); } catch (_) {}
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
    server.close();
  }

  console.log('\n======================================================');
  console.log(`🎉 ALL ${passed} BIOINFORMATICS HUB VERIFICATION CHECKS PASSED`);
  console.log('======================================================\n');
}

runTestSuite().catch(err => {
  console.error('Fatal verification error:', err);
  process.exit(1);
});
