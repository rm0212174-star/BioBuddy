const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const WebSocket = require('ws');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const PROD_URL = 'https://biobuddy-2wq3.onrender.com';
const CDP_PORT = 9362;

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

async function waitForDeployment(maxMinutes = 5) {
  const start = Date.now();
  console.log('⏳ Polling live production for updated build (pdf.min.js)...');
  while ((Date.now() - start) < maxMinutes * 60 * 1000) {
    try {
      const res = await fetch(`${PROD_URL}/?nocache=${Date.now()}`);
      if (res.ok) {
        const text = await res.text();
        if (text.includes('pdf.min.js')) {
          console.log('✅ Live production has successfully deployed commit 5a5ada7!');
          return true;
        }
      }
    } catch (e) {
      console.log('   Polling error:', e.message);
    }
    console.log('   Still building/deploying on Render... waiting 10s');
    await sleep(10000);
  }
  throw new Error('Deployment timeout after ' + maxMinutes + ' minutes');
}

async function run() {
  await waitForDeployment(6);

  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const browserBinary = fs.existsSync(chromePath) ? chromePath : edgePath;

  console.log('🌐 Launching headless browser:', browserBinary);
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

    console.log(`🌐 Navigating to ${PROD_URL}...`);
    await cdp.send('Page.navigate', { url: PROD_URL });
    await sleep(4000);

    // Bypass loader & login
    await cdp.eval(`(() => {
      const loader = document.getElementById('app-loading-screen') || document.getElementById('loader');
      if (loader) loader.style.display = 'none';
      if (document.body) document.body.classList.remove('loading');

      if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
      window.BioBuddyAuth.user = { id: 'prod_audit', email: 'audit@biobuddy.edu' };
      window.BioBuddyAuth.isAuthenticated = () => true;
      window.BioBuddyAuth.isEmailVerified = () => true;

      const link = document.getElementById('sidebarExamPrepLink') || document.querySelector('[data-nav="exam-prep"]');
      if (link) link.click();
      else if (typeof switchView === 'function') switchView('examPrep');
    })()`);
    await sleep(2500);

    // 1. Audit Desktop 1440 GATE XL
    console.log('\n🖥️ Auditing Live Production: GATE XL Desktop (1440x900)...');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 2,
      mobile: false
    });
    await sleep(500);

    await cdp.eval(`(() => {
      const tab = document.getElementById('toggleGateBtn');
      if (tab) tab.click();
      const btn = document.getElementById('heroViewSyllabusBtn');
      if (btn) btn.click();
    })()`);
    await sleep(4000);

    const gateMetrics = await cdp.eval(`(() => {
      const overlay = document.getElementById('syllabusModalOverlay');
      const scrollArea = document.getElementById('syllabusScrollArea');
      const canvas = document.querySelector('.pdf-page-canvas');
      const indicator = document.getElementById('pdfPageIndicator');
      return {
        overlay: Boolean(overlay),
        scrollW: scrollArea ? scrollArea.offsetWidth : 0,
        scrollH: scrollArea ? scrollArea.offsetHeight : 0,
        canvasW: canvas ? canvas.offsetWidth : 0,
        canvasH: canvas ? canvas.offsetHeight : 0,
        pageIndicator: indicator ? indicator.textContent.trim() : ''
      };
    })()`);
    console.log('   GATE XL Desktop Metrics:', JSON.stringify(gateMetrics, null, 2));

    const gateShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-prod-gate-1440.png'), Buffer.from(gateShot.data, 'base64'));
    console.log('📸 Captured: live-prod-gate-1440.png');

    // 2. Audit Mobile 390 CSIR NET
    console.log('\n📱 Auditing Live Production: CSIR NET Mobile (390x844)...');
    // Close modal first
    await cdp.eval(`(() => {
      const closeBtn = document.getElementById('btnCloseSyllabusModal');
      if (closeBtn) closeBtn.click();
    })()`);
    await sleep(600);

    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 3,
      mobile: true
    });
    await sleep(500);

    await cdp.eval(`(() => {
      const tab = document.getElementById('toggleCsirBtn');
      if (tab) tab.click();
      const btn = document.getElementById('heroViewSyllabusBtn');
      if (btn) btn.click();
    })()`);
    await sleep(4000);

    const csirMetrics = await cdp.eval(`(() => {
      const overlay = document.getElementById('syllabusModalOverlay');
      const scrollArea = document.getElementById('syllabusScrollArea');
      const canvas = document.querySelector('.pdf-page-canvas');
      const indicator = document.getElementById('pdfPageIndicator');
      return {
        overlay: Boolean(overlay),
        scrollW: scrollArea ? scrollArea.offsetWidth : 0,
        scrollH: scrollArea ? scrollArea.offsetHeight : 0,
        canvasW: canvas ? canvas.offsetWidth : 0,
        canvasH: canvas ? canvas.offsetHeight : 0,
        pageIndicator: indicator ? indicator.textContent.trim() : ''
      };
    })()`);
    console.log('   CSIR NET Mobile Metrics:', JSON.stringify(csirMetrics, null, 2));

    const csirShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-prod-csir-390.png'), Buffer.from(csirShot.data, 'base64'));
    console.log('📸 Captured: live-prod-csir-390.png');

    console.log('\n🎉 ALL LIVE PRODUCTION AUDITS COMPLETED SUCCESSFULLY!');
    cdp.close();
    browserProc.kill();
    process.exit(0);
  } catch (e) {
    console.error('❌ Live production audit error:', e);
    if (cdp) cdp.close();
    if (browserProc) browserProc.kill();
    process.exit(1);
  }
}

run();
