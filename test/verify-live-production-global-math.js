const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const REMOTE_PORT = 9242;

const livePages = [
  { url: 'https://biobuddy-2wq3.onrender.com/resources', name: 'resources' },
  { url: 'https://biobuddy-2wq3.onrender.com/library/pcr', name: 'library-pcr' },
  { url: 'https://biobuddy-2wq3.onrender.com/library/sds-page', name: 'library-sds-page' },
  { url: 'https://biobuddy-2wq3.onrender.com/library/glycolysis', name: 'library-glycolysis' },
  { url: 'https://biobuddy-2wq3.onrender.com/library/western-blot', name: 'library-western-blot' },
  { url: 'https://biobuddy-2wq3.onrender.com/about', name: 'about' },
  { url: 'https://biobuddy-2wq3.onrender.com/', name: 'home' }
];

async function launchChrome() {
  const chromeProcess = spawn(CHROME_PATH, [
    `--remote-debugging-port=${REMOTE_PORT}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--user-data-dir=C:/Users/ACER/AppData/Local/Temp/chrome-cdp-global-math'
  ]);
  await new Promise(r => setTimeout(r, 2000));
  return chromeProcess;
}

function getCdpWsUrl() {
  return new Promise((resolve, reject) => {
    http.get(`http://127.0.0.1:${REMOTE_PORT}/json`, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const pages = JSON.parse(data);
        resolve(pages[0].webSocketDebuggerUrl);
      });
    }).on('error', reject);
  });
}

async function runLiveAudit() {
  console.log('========================================================');
  console.log('🌐 AUDITING PRODUCTION MATHEMATICAL RENDERING OVER CDP');
  console.log('========================================================\n');

  const chrome = await launchChrome();
  const WebSocket = require('ws');
  const wsUrl = await getCdpWsUrl();
  const ws = new WebSocket(wsUrl);

  await new Promise(r => ws.on('open', r));
  let msgId = 1;

  function sendCommand(method, params = {}) {
    return new Promise(resolve => {
      const id = msgId++;
      function handler(raw) {
        const msg = JSON.parse(raw);
        if (msg.id === id) {
          ws.off('message', handler);
          resolve(msg);
        }
      }
      ws.on('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await sendCommand('Page.enable');
  await sendCommand('Runtime.enable');

  const artifactDir = 'C:/Users/ACER/.gemini/antigravity/brain/042b85dc-93d5-46b2-a324-670841e3beab';

  let globalAuditFailed = false;

  for (const page of livePages) {
    console.log(`\n--------------------------------------------------------`);
    console.log(`Testing Live URL: ${page.url}`);
    console.log(`--------------------------------------------------------`);

    // 1. Desktop Test (1440x900)
    await sendCommand('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });

    await sendCommand('Page.navigate', { url: page.url });
    // Wait for KaTeX auto-render
    for (let attempt = 0; attempt < 20; attempt++) {
      await new Promise(r => setTimeout(r, 300));
      const chk = await sendCommand('Runtime.evaluate', {
        expression: 'document.querySelectorAll(".katex").length'
      });
      if (chk.result && chk.result.result && chk.result.result.value > 0) break;
    }

    const evalRes = await sendCommand('Runtime.evaluate', {
      expression: `(() => {
        const katexElements = document.querySelectorAll('.katex');
        const katexErrors = document.querySelectorAll('.katex-error');

        // Check for raw math delimiters or corrupted tokens in DOM text outside .katex
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const rawTokens = [];
        let node;
        const badArtifacts = ['1imes', '10ext', '$$', '\\\\frac', '\\\\times', 'mu\\\\text', '\\\\mu '];
        while ((node = walker.nextNode())) {
          const parent = node.parentElement;
          if (parent && (parent.closest('.katex') || parent.closest('script') || parent.closest('style') || parent.closest('pre'))) {
            continue;
          }
          const text = node.textContent;
          badArtifacts.forEach(a => {
            if (text.includes(a)) {
              rawTokens.push({ artifact: a, text: text.trim().slice(0, 60), tag: parent.tagName });
            }
          });
        }

        const scrollWidth = document.documentElement.scrollWidth;
        const clientWidth = document.documentElement.clientWidth;

        return {
          katexCount: katexElements.length,
          errorCount: katexErrors.length,
          rawTokens,
          scrollWidth,
          clientWidth,
          hasHorizontalOverflow: scrollWidth > clientWidth
        };
      })()`,
      returnByValue: true
    });

    const data = evalRes.result.result.value || {};
    console.log(`[DESKTOP 1440px] KaTeX Rendered Elements: ${data.katexCount}`);
    console.log(`[DESKTOP 1440px] KaTeX Errors: ${data.errorCount}`);
    console.log(`[DESKTOP 1440px] Raw Tokens Outside KaTeX: ${data.rawTokens.length}`);
    console.log(`[DESKTOP 1440px] Horizontal Overflow: ${data.hasHorizontalOverflow} (${data.scrollWidth}px vs ${data.clientWidth}px)`);

    if (data.rawTokens.length > 0) {
      console.error('Raw tokens detected:', JSON.stringify(data.rawTokens, null, 2));
      globalAuditFailed = true;
    }
    if (data.errorCount > 0) {
      console.error('KaTeX errors detected on live page!');
      globalAuditFailed = true;
    }

    // Capture desktop screenshot
    const shot = await sendCommand('Page.captureScreenshot', { format: 'png' });
    const deskPath = path.join(artifactDir, `live-math-${page.name}-desktop-1440.png`);
    fs.writeFileSync(deskPath, Buffer.from(shot.result.data, 'base64'));
    console.log(`📸 Desktop screenshot saved: ${deskPath}`);

    // 2. Mobile Test (390x844 - iPhone 14 standard)
    await sendCommand('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });
    await new Promise(r => setTimeout(r, 600));

    const mobileEval = await sendCommand('Runtime.evaluate', {
      expression: `(() => {
        const scrollWidth = document.documentElement.scrollWidth;
        const clientWidth = document.documentElement.clientWidth;
        return {
          scrollWidth,
          clientWidth,
          hasHorizontalOverflow: scrollWidth > clientWidth + 1
        };
      })()`,
      returnByValue: true
    });
    const mData = mobileEval.result.result.value || {};
    console.log(`[MOBILE 390px] Horizontal Overflow: ${mData.hasHorizontalOverflow} (${mData.scrollWidth}px vs ${mData.clientWidth}px)`);

    const mobileShot = await sendCommand('Page.captureScreenshot', { format: 'png' });
    const mobPath = path.join(artifactDir, `live-math-${page.name}-mobile-390.png`);
    fs.writeFileSync(mobPath, Buffer.from(mobileShot.result.data, 'base64'));
    console.log(`📸 Mobile screenshot saved: ${mobPath}`);
  }

  try {
    chrome.kill();
  } catch(e) {}

  if (globalAuditFailed) {
    throw new Error('Live mathematical audit encountered errors on production.');
  }

  console.log('\n======================================================');
  console.log('✅ ALL PRODUCTION PAGES VERIFIED: 0 ERRORS, 0 RAW TOKENS!');
  console.log('======================================================');
}

runLiveAudit().then(() => process.exit(0)).catch(err => {
  console.error('\n❌ AUDIT FAILED:', err.message);
  process.exit(1);
});
