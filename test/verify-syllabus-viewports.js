/**
 * ==============================================================================
 * BioBuddy - Multi-Viewport Syllabus Verification (Local Express Server)
 * File: test/verify-syllabus-viewports.js
 * ==============================================================================
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const assert = require('assert');
const WebSocket = require('ws');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LOCAL_PORT = 3389;
const CDP_PORT = 9360;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 1;
    this.ws = null;
    this.callbacks = new Map();
  }

  async connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.on('open', resolve);
      this.ws.on('error', reject);
      this.ws.on('message', (data) => {
        const msg = JSON.parse(data.toString());
        if (msg.id && this.callbacks.has(msg.id)) {
          const { res, rej } = this.callbacks.get(msg.id);
          this.callbacks.delete(msg.id);
          if (msg.error) rej(new Error(msg.error.message));
          else res(msg.result);
        }
      });
    });
  }

  async send(method, params = {}) {
    const id = this.id++;
    return new Promise((res, rej) => {
      this.callbacks.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(`Eval error: ${JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result && 'value' in res.result ? res.result.value : null;
  }

  close() {
    if (this.ws) {
      try { this.ws.close(); } catch (_) {}
    }
  }
}

async function main() {
  console.log('🚀 Starting local BioBuddy server on port ' + LOCAL_PORT + '...');
  const serverPath = path.join(__dirname, '..', 'server.js');
  const serverProc = spawn('node', [serverPath], {
    env: { ...process.env, PORT: LOCAL_PORT }
  });

  await sleep(2500);

  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const browserBinary = fs.existsSync(chromePath) ? chromePath : edgePath;

  const browserProc = spawn(browserBinary, [
    `--remote-debugging-port=${CDP_PORT}`,
    '--headless=new',
    '--window-size=1440,900',
    'about:blank'
  ]);

  await sleep(2500);

  let cdp = null;

  try {
    const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
    const list = await res.json();
    const page = list.find(t => t.type === 'page');
    cdp = new CDPClient(page.webSocketDebuggerUrl);
    await cdp.connect();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('DOM.enable');

    console.log(`🌐 Navigating to http://localhost:${LOCAL_PORT}...`);
    await cdp.send('Page.navigate', { url: `http://localhost:${LOCAL_PORT}/` });
    await sleep(3000);

    // Authenticate and navigate to exam-prep
    await cdp.eval(`(() => {
      const loader = document.getElementById('app-loading-screen') || document.getElementById('loader');
      if (loader) loader.style.display = 'none';
      if (document.body) document.body.classList.remove('loading');

      if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
      window.BioBuddyAuth.user = { id: 'test_qa', email: 'qa@biobuddy.edu' };
      window.BioBuddyAuth.isAuthenticated = () => true;
      window.BioBuddyAuth.isEmailVerified = () => true;

      const link = document.getElementById('sidebarExamPrepLink') || document.querySelector('[data-nav="exam-prep"]');
      if (link) link.click();
      else if (typeof switchView === 'function') switchView('examPrep');
    })()`);
    await sleep(2000);

    const viewports = [
      { name: 'gate-1440', exam: 'gate-xl', width: 1440, height: 900, isMobile: false },
      { name: 'gate-1280', exam: 'gate-xl', width: 1280, height: 800, isMobile: false },
      { name: 'gate-1024', exam: 'gate-xl', width: 1024, height: 768, isMobile: false },
      { name: 'csir-1440', exam: 'csir-net', width: 1440, height: 900, isMobile: false },
      { name: 'csir-430', exam: 'csir-net', width: 430, height: 932, isMobile: true },
      { name: 'csir-390', exam: 'csir-net', width: 390, height: 844, isMobile: true },
      { name: 'gate-360', exam: 'gate-xl', width: 360, height: 740, isMobile: true }
    ];

    for (const vp of viewports) {
      console.log(`\n📱 Auditing Viewport: ${vp.name} (${vp.width}x${vp.height}) - ${vp.exam}...`);

      // Set viewport
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 2,
        mobile: vp.isMobile
      });
      await sleep(500);

      // Close existing modal if open
      await cdp.eval(`(() => {
        const closeBtn = document.getElementById('btnCloseSyllabusModal');
        if (closeBtn) closeBtn.click();
      })()`);
      await sleep(500);

      // Switch to appropriate exam tab
      if (vp.exam === 'gate-xl') {
        await cdp.eval(`(() => {
          const tab = document.getElementById('toggleGateBtn');
          if (tab) tab.click();
        })()`);
      } else {
        await cdp.eval(`(() => {
          const tab = document.getElementById('toggleCsirBtn');
          if (tab) tab.click();
        })()`);
      }
      await sleep(800);

      // Open Syllabus Modal
      await cdp.eval(`(() => {
        const btn = document.getElementById('heroViewSyllabusBtn');
        if (btn) btn.click();
      })()`);
      await sleep(3500);

      // Inspect layout metrics
      const metrics = await cdp.eval(`(() => {
        const overlay = document.getElementById('syllabusModalOverlay');
        const scrollArea = document.getElementById('syllabusScrollArea');
        const firstCanvas = document.querySelector('.pdf-page-canvas');
        const firstContainer = document.querySelector('.pdf-page-container');
        const pageIndicator = document.getElementById('pdfPageIndicator');
        const closeBtn = document.getElementById('btnCloseSyllabusModal');
        const downloadBtn = document.getElementById('btnDownloadSyllabusPdf');
        const fullWindowBtn = document.getElementById('btnOpenFullSyllabusPdf');

        const overlayRect = overlay ? overlay.getBoundingClientRect() : null;
        const scrollRect = scrollArea ? scrollArea.getBoundingClientRect() : null;
        const canvasRect = firstCanvas ? firstCanvas.getBoundingClientRect() : null;
        const containerRect = firstContainer ? firstContainer.getBoundingClientRect() : null;

        return {
          overlayVisible: Boolean(overlay),
          viewportW: window.innerWidth,
          viewportH: window.innerHeight,
          overlayW: overlayRect ? overlayRect.width : 0,
          overlayH: overlayRect ? overlayRect.height : 0,
          scrollAreaW: scrollRect ? scrollRect.width : 0,
          scrollAreaH: scrollRect ? scrollRect.height : 0,
          canvasW: canvasRect ? canvasRect.width : 0,
          canvasH: canvasRect ? canvasRect.height : 0,
          containerW: containerRect ? containerRect.width : 0,
          containerH: containerRect ? containerRect.height : 0,
          pageIndicatorText: pageIndicator ? pageIndicator.textContent.trim() : '',
          hasCloseBtn: Boolean(closeBtn),
          hasDownloadBtn: Boolean(downloadBtn && downloadBtn.href),
          hasFullWindowBtn: Boolean(fullWindowBtn && fullWindowBtn.href)
        };
      })()`);

      console.log(`   - Viewport: ${metrics.viewportW}x${metrics.viewportH}`);
      console.log(`   - ScrollArea: ${metrics.scrollAreaW}x${metrics.scrollAreaH}`);
      console.log(`   - Rendered Canvas: ${metrics.canvasW}x${metrics.canvasH}`);
      console.log(`   - Page Indicator: "${metrics.pageIndicatorText}"`);

      // Critical Assertions
      assert.strictEqual(metrics.overlayVisible, true, 'Syllabus overlay must be visible');
      assert.ok(metrics.scrollAreaW >= vp.width - 2, 'ScrollArea fills width');
      assert.ok(metrics.scrollAreaH >= vp.height * 0.5, 'ScrollArea uses available height');
      assert.ok(metrics.canvasW >= (vp.isMobile ? vp.width - 40 : 700), `Canvas width (${metrics.canvasW}px) must be substantial and fit screen`);
      assert.ok(metrics.canvasH >= 350, `Canvas height (${metrics.canvasH}px) must not be crushed`);
      assert.ok(metrics.pageIndicatorText.includes('Page 1 of'), 'Page indicator correctly initialized');
      assert.strictEqual(metrics.hasCloseBtn, true, 'Close button present');
      assert.strictEqual(metrics.hasDownloadBtn, true, 'Download link present');
      assert.strictEqual(metrics.hasFullWindowBtn, true, 'Full window link present');

      // Capture screenshot
      const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
      const filename = `viewport-syllabus-${vp.name}.png`;
      fs.writeFileSync(path.join(ARTIFACT_DIR, filename), Buffer.from(shot.data, 'base64'));
      console.log(`📸 Captured: ${filename}`);
    }

    console.log('\n🏆 ALL MULTI-VIEWPORT AUDITS PASSED WITH ZERO ERRORS!');

    cdp.close();
    browserProc.kill();
    serverProc.kill();
    process.exit(0);
  } catch (err) {
    console.error('❌ Multi-viewport audit failed:', err);
    if (cdp) cdp.close();
    if (browserProc) browserProc.kill();
    if (serverProc) serverProc.kill();
    process.exit(1);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
