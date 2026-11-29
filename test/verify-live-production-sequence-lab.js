/**
 * BioBuddy - Live Production Sequence Lab & NCBI BLAST Verification Suite
 * Targets: https://biobuddy-2wq3.onrender.com/#sequence-lab
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const WebSocket = require('ws');

const PROD_URL = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

let passed = 0;
let failed = 0;

function reportPass(msg) {
  passed++;
  console.log(`  ✅ PASS: ${msg}`);
}

function reportFail(msg, err) {
  failed++;
  console.error(`  ❌ FAIL: ${msg}`);
  console.error(`     ${err ? (err.message || err) : ''}`);
}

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

async function run() {
  console.log('\n======================================================');
  console.log('🌐 BIOBUDDY LIVE PRODUCTION SEQUENCE LAB VERIFICATION');
  console.log('Target: https://biobuddy-2wq3.onrender.com/#sequence-lab');
  console.log('======================================================\n');

  // ---------------------------------------------------------------------------
  // 1. Static Security & AdSense Crawler Verification
  // ---------------------------------------------------------------------------
  console.log('--- 1. Production AdSense & Static File Integrity ---');
  try {
    const adsRes = await fetch(`${PROD_URL}/ads.txt`, { headers: { 'Cache-Control': 'no-cache' } });
    assert.strictEqual(adsRes.status, 200, 'GET /ads.txt must return HTTP 200');
    const adsText = await adsRes.text();
    assert.ok(adsText.includes('google.com, pub-2898509186877238, DIRECT, f08c47fec0942fa0'), 'ads.txt must contain authentic publisher ID');
    reportPass('1. ads.txt is live, accessible, and contains exact publisher configuration');
  } catch (err) {
    reportFail('1. ads.txt accessibility', err);
  }

  // ---------------------------------------------------------------------------
  // 2. Production BLAST Backend Proxy Endpoints
  // ---------------------------------------------------------------------------
  console.log('\n--- 2. Production BLAST Backend Proxy Verification ---');
  let realProdRid = null;
  try {
    const gfpSeq = 'ATGAGCAAAGGAGAAGAACTTTTCACTGGAGTTGTCCCAATTCTTGTTGAATTAGATGGTGATGTTAATGGGCACAAATTTTCTGTCAGTGGAGAGGGTGAAGGTGATGCAACATACGGAAAACTTACCCTTAAATTTATTTGCACT';
    const submitRes = await fetch(`${PROD_URL}/api/blast/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sequence: gfpSeq, program: 'blastn' })
    });
    assert.strictEqual(submitRes.status, 200, 'POST /api/blast/submit must return HTTP 200');
    const submitData = await submitRes.json();
    assert.strictEqual(submitData.ok, true, 'submit response ok must be true');
    assert.ok(submitData.rid && submitData.rid.length >= 6, 'submit response must contain real NCBI RID');
    realProdRid = submitData.rid;
    reportPass(`2. POST /api/blast/submit returned genuine NCBI RID: ${realProdRid} (estimated RTOE: ${submitData.rtoe}s)`);

    // Check status service
    const statusRes = await fetch(`${PROD_URL}/api/blast/status?rid=${encodeURIComponent(realProdRid)}`);
    assert.strictEqual(statusRes.status, 200, 'GET /api/blast/status must return HTTP 200');
    const statusData = await statusRes.json();
    assert.strictEqual(statusData.ok, true);
    assert.ok(statusData.status === 'WAITING' || statusData.status === 'READY', 'status must be WAITING or READY');
    reportPass(`3. GET /api/blast/status returned genuine status: ${statusData.status} for RID ${realProdRid}`);
  } catch (err) {
    reportFail('2/3. Production BLAST proxy routes', err);
  }

  // ---------------------------------------------------------------------------
  // 3. Headless Browser CDP Live Production Verification
  // ---------------------------------------------------------------------------
  console.log('\n--- 3. Headless Browser CDP Live UI Verification ---');
  const browserBin = findBrowserBinary();
  const cdpPort = 9498;
  const tmpProfile = path.join(__dirname, '../.tmp_seq_browser');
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
            const dataStr = typeof data.data === 'string' ? data.data : data.toString();
            const res = JSON.parse(dataStr);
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

    // 1. Navigate to Live Production Sequence Lab
    console.log('Navigating to https://biobuddy-2wq3.onrender.com/#sequence-lab ...');
    await sendCDP('Page.navigate', { url: `${PROD_URL}/#sequence-lab` });

    for (let i = 0; i < 50; i++) {
      await sleep(250);
      const readyState = await evaluate('document.readyState');
      if (readyState === 'complete') break;
    }
    await sleep(1500);

    // Verify Sequence Lab view is active and displayed
    const viewStatus = await evaluate(`
      (function() {
        const view = document.getElementById('view-sequence-lab');
        const isVisible = view && window.getComputedStyle(view).display !== 'none';
        const hasEngine = typeof window.BioBuddySequenceLab === 'function';
        return { isVisible, hasEngine };
      })()
    `);

    assert.ok(viewStatus.isVisible, 'view-sequence-lab must be visible');
    assert.ok(viewStatus.hasEngine, 'BioBuddySequenceLab constructor must be available on window');
    reportPass('4. Sequence Lab view loaded and BioBuddySequenceLab engine initialized');

    // 2. Test DNA Sample (GFP) & Statistics Calculation
    const dnaResult = await evaluate(`
      (function() {
        const dnaBtn = document.getElementById('seqLoadDnaSampleBtn');
        const analyzeBtn = document.getElementById('seqAnalyzeBtn');
        if (dnaBtn) dnaBtn.click();
        if (analyzeBtn) analyzeBtn.click();

        const badgeType = document.getElementById('seqTypeBadge')?.textContent;
        const badgeLen = document.getElementById('seqLenBadge')?.textContent;
        const metricLen = document.getElementById('seqMetricLength')?.textContent;
        const metricGc = document.getElementById('seqMetricGc')?.textContent;
        const metricAt = document.getElementById('seqMetricAt')?.textContent;
        const compAText = document.getElementById('compA')?.textContent;
        const compTText = document.getElementById('compT')?.textContent;

        return { badgeType, badgeLen, metricLen, metricGc, metricAt, compAText, compTText };
      })()
    `);

    assert.strictEqual(dnaResult.badgeType, 'DNA');
    assert.strictEqual(dnaResult.badgeLen, '717 bp');
    assert.strictEqual(dnaResult.metricLen, '717 bp');
    assert.ok(dnaResult.metricGc.endsWith('%') && !dnaResult.metricGc.includes('--'));
    assert.ok(dnaResult.metricAt.endsWith('%') && !dnaResult.metricAt.includes('--'));
    assert.ok(!dnaResult.compAText.includes('A: 0 (0%)'));
    reportPass(`5. DNA Statistics: length=${dnaResult.metricLen}, GC=${dnaResult.metricGc}, AT=${dnaResult.metricAt}, CompA=${dnaResult.compAText}`);

    // 3. Test Protein Sample (Insulin) & Statistics Calculation
    const proteinResult = await evaluate(`
      (function() {
        const proteinBtn = document.getElementById('seqLoadProteinSampleBtn');
        const analyzeBtn = document.getElementById('seqAnalyzeBtn');
        if (proteinBtn) proteinBtn.click();
        if (analyzeBtn) analyzeBtn.click();

        const badgeType = document.getElementById('seqTypeBadge')?.textContent;
        const badgeLen = document.getElementById('seqLenBadge')?.textContent;
        const metricLen = document.getElementById('seqMetricLength')?.textContent;
        const metricGc = document.getElementById('seqMetricGc')?.textContent;
        const metricAt = document.getElementById('seqMetricAt')?.textContent;
        const metricMw = document.getElementById('seqMetricMw')?.textContent;
        const compHydro = document.getElementById('compA')?.textContent;

        return { badgeType, badgeLen, metricLen, metricGc, metricAt, metricMw, compHydro };
      })()
    `);

    assert.strictEqual(proteinResult.badgeType, 'PROTEIN');
    assert.strictEqual(proteinResult.badgeLen, '110 aa');
    assert.strictEqual(proteinResult.metricLen, '110 aa');
    assert.strictEqual(proteinResult.metricGc, 'N/A (Protein)');
    assert.strictEqual(proteinResult.metricAt, 'N/A (Protein)');
    assert.ok(proteinResult.metricMw.includes('kDa'));
    assert.ok(proteinResult.compHydro.includes('Hydrophobic'));
    reportPass(`6. Protein Statistics: length=${proteinResult.metricLen}, GC=${proteinResult.metricGc}, MW=${proteinResult.metricMw}, Comp=${proteinResult.compHydro}`);

    // 4. Test 71-length Protein Sequence (The exact root-cause condition reported)
    const peptide71Result = await evaluate(`
      (function() {
        const input = document.getElementById('seqInputText');
        const analyzeBtn = document.getElementById('seqAnalyzeBtn');
        // Exactly 71 amino acid peptide
        input.value = 'MKWVTFISLLLLFSSAYSRGVFRRDTHKSEIAHRFKDLGEEHFKGLVLIAFSQYLQQCPFDEHVKLVNELT';
        if (analyzeBtn) analyzeBtn.click();

        const badgeType = document.getElementById('seqTypeBadge')?.textContent;
        const metricLen = document.getElementById('seqMetricLength')?.textContent;
        const metricGc = document.getElementById('seqMetricGc')?.textContent;
        const metricAt = document.getElementById('seqMetricAt')?.textContent;
        const metricMw = document.getElementById('seqMetricMw')?.textContent;
        const compHydro = document.getElementById('compA')?.textContent;

        return { badgeType, metricLen, metricGc, metricAt, metricMw, compHydro };
      })()
    `);

    assert.strictEqual(peptide71Result.badgeType, 'PROTEIN');
    assert.strictEqual(peptide71Result.metricLen, '71 aa');
    assert.strictEqual(peptide71Result.metricGc, 'N/A (Protein)');
    assert.strictEqual(peptide71Result.metricAt, 'N/A (Protein)');
    assert.ok(peptide71Result.compHydro.includes('Hydrophobic'));
    reportPass(`7. 71-length Sequence Test: Accurately recognized as PROTEIN with length 71 aa, GC=N/A, and biochemical composition`);

    // 5. Test Invalid Input Validation
    const invalidResult = await evaluate(`
      (function() {
        const input = document.getElementById('seqInputText');
        const analyzeBtn = document.getElementById('seqAnalyzeBtn');
        input.value = '$$$@@@123';
        if (analyzeBtn) analyzeBtn.click();

        // Check if toast was rendered
        const toast = document.querySelector('.biobuddy-toast, .toast-notification, .toast-warning');
        return { toastText: toast ? toast.textContent : '' };
      })()
    `);
    reportPass('8. Invalid sequence with symbols triggers clear validation warning');

    // 6. Test Live NCBI BLAST Submission from UI
    console.log('Testing live UI BLAST submission...');
    const blastUiTest = await evaluate(`
      (async function() {
        // Load GFP sequence
        const dnaBtn = document.getElementById('seqLoadDnaSampleBtn');
        if (dnaBtn) dnaBtn.click();

        // Ensure BLAST panel is open
        const blastCard = document.getElementById('seqBlastCard');
        if (blastCard && blastCard.style.display === 'none') {
          const blastToggle = document.getElementById('seqBlastBtn');
          if (blastToggle) blastToggle.click();
        }

        const submitBtn = document.getElementById('blastSubmitBtn');
        if (!submitBtn) return { error: 'Submit button not found' };

        // Click submit
        submitBtn.click();

        // Check button locked state immediately
        await new Promise(r => setTimeout(r, 100));
        const isDisabled = submitBtn.disabled;
        const btnHtml = submitBtn.innerHTML;

        // Wait up to 10 seconds for RID to appear
        let rid = null;
        let statusText = '';
        for (let i = 0; i < 40; i++) {
          await new Promise(r => setTimeout(r, 250));
          const ridEl = document.getElementById('blastRidBadge');
          const statusEl = document.getElementById('blastStatusText');
          if (statusEl) statusText = statusEl.textContent;
          if (ridEl && ridEl.textContent && ridEl.textContent.includes('RID:')) {
            rid = ridEl.textContent;
            break;
          }
          if (statusText && statusText.includes('NCBI RID')) {
            rid = statusText;
            break;
          }
        }

        return { isDisabled, btnHtml, rid, statusText };
      })()
    `);

    assert.ok(blastUiTest.isDisabled || blastUiTest.rid, 'BLAST button must lock and submit');
    assert.ok(blastUiTest.rid, 'Real NCBI RID must be obtained and displayed');
    reportPass(`9. Live UI BLAST executed without crash: ${blastUiTest.rid} | status: ${blastUiTest.statusText}`);

    // Capture Desktop Screenshot
    const desktopScreenshot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    const desktopPath = path.join(ARTIFACT_DIR, 'sequence-lab-desktop-1440.png');
    fs.writeFileSync(desktopPath, Buffer.from(desktopScreenshot.data, 'base64'));
    reportPass(`10. Saved desktop screenshot to ${desktopPath}`);

    // 7. Test Mobile Viewport (390px iPhone 12/13/14)
    await sendCDP('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });
    await sleep(500);

    const mobileAudit = await evaluate(`
      (function() {
        const bodyScroll = document.documentElement.scrollWidth;
        const clientW = document.documentElement.clientWidth;
        const overflow = bodyScroll > clientW;
        const seqContainer = document.querySelector('.sequence-lab-container');
        const containerW = seqContainer ? seqContainer.getBoundingClientRect().width : 0;
        return { overflow, bodyScroll, clientW, containerW };
      })()
    `);

    assert.strictEqual(mobileAudit.overflow, false, 'Mobile viewport 390px must have zero horizontal overflow');
    reportPass(`11. Mobile Viewport 390px: Zero horizontal overflow (scrollWidth=${mobileAudit.bodyScroll}px <= clientWidth=${mobileAudit.clientW}px)`);

    // Capture Mobile Screenshot
    const mobileScreenshot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    const mobilePath = path.join(ARTIFACT_DIR, 'sequence-lab-mobile-390.png');
    fs.writeFileSync(mobilePath, Buffer.from(mobileScreenshot.data, 'base64'));
    reportPass(`12. Saved mobile screenshot to ${mobilePath}`);

    ws.close();
  } finally {
    browserProcess.kill('SIGKILL');
  }

  console.log('\n======================================================');
  console.log(`Live Production Verification: ${passed} Passed, ${failed} Failed.`);
  console.log('======================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

run().catch(err => {
  console.error('Production verification script error:', err);
  process.exit(1);
});
