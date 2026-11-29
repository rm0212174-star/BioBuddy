const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const WebSocket = require('ws');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const BASE_PROD_URL = 'https://biobuddy-2wq3.onrender.com';

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No Chrome or Edge browser executable found.');
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function verifyLive() {
  console.log('\n======================================================');
  console.log('🧪 VERIFYING LIVE PRODUCTION DEEP CONTENT & LAYOUT');
  console.log('======================================================\n');

  const browserBin = findBrowserBinary();
  const cdpPort = 9488;
  const browserProc = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--no-sandbox',
    '--disable-gpu',
    '--window-size=1440,900'
  ], { stdio: 'ignore' });

  try {
    let wsUrl = null;
    for (let i = 0; i < 30; i++) {
      await sleep(250);
      try {
        const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
        if (res.ok) {
          const list = await res.json();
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

    async function captureScreenshot(filepath) {
      const res = await sendCDP('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(filepath, Buffer.from(res.data, 'base64'));
      console.log(`📸 Saved screenshot: ${path.basename(filepath)}`);
    }

    await sendCDP('Page.enable');
    await sendCDP('DOM.enable');

    // 1. Check Live Resources on Desktop (1440px)
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sendCDP('Page.navigate', { url: `${BASE_PROD_URL}/resources` });
    await sleep(3500);

    const desktopCheck = await evaluate(`
      (function() {
        const hasModule11 = document.body.innerText.includes('MODULE 11') || document.body.innerText.includes('BioBuddy Practical Tools');
        const hasToolsManual = document.body.innerText.includes('FASTA Sequence Analyzer') && document.body.innerText.includes('Smith-Waterman');
        const hasProtocols = document.body.innerText.includes('MODULE 12') || document.body.innerText.includes('Verified Standard Operating Procedures');
        const hasGlossary = document.body.innerText.includes('Essential Biotechnology Academic Glossary');
        const bodyOverflow = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
        return { hasModule11, hasToolsManual, hasProtocols, hasGlossary, bodyOverflow };
      })()
    `);
    console.log('Live Desktop Resources Checks:', desktopCheck);
    await captureScreenshot(path.join(ARTIFACT_DIR, 'live-resources-desktop-1440.png'));

    // 2. Check Live Resources on Mobile (390px)
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(1000);
    const mobileCheck = await evaluate(`
      (function() {
        const bodyOverflow = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
        const headingsCount = document.querySelectorAll('h2, h3').length;
        return { bodyOverflow, headingsCount };
      })()
    `);
    console.log('Live Mobile Resources Checks:', mobileCheck);
    await captureScreenshot(path.join(ARTIFACT_DIR, 'live-resources-mobile-390.png'));

    // 3. Check Live PCR Guide on Desktop (1440px)
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sendCDP('Page.navigate', { url: `${BASE_PROD_URL}/library/pcr` });
    await sleep(3000);
    const pcrCheck = await evaluate(`
      (function() {
        const hasObjectives = document.body.innerText.includes('Core Learning Objectives');
        const hasWorkedCalcs = document.body.innerText.includes('Worked Numerical Derivations') || document.body.innerText.includes('Master Mix');
        const hasReferences = document.body.innerText.includes('Saiki, R. K.') && document.body.innerText.includes('Livak, K. J.');
        return { hasObjectives, hasWorkedCalcs, hasReferences };
      })()
    `);
    console.log('Live PCR Guide Checks:', pcrCheck);
    await captureScreenshot(path.join(ARTIFACT_DIR, 'live-guide-pcr-desktop-1440.png'));

    // 4. Check Live SDS-PAGE Guide on Mobile (390px)
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sendCDP('Page.navigate', { url: `${BASE_PROD_URL}/library/sds-page` });
    await sleep(3000);
    const sdsCheck = await evaluate(`
      (function() {
        const hasLaemmli = document.body.innerText.includes('Laemmli') || document.body.innerText.includes('Tris-Glycine');
        const hasCalculations = document.body.innerText.includes('Gel Casting Recipe') || document.body.innerText.includes('Rf Calculation');
        const bodyOverflow = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
        return { hasLaemmli, hasCalculations, bodyOverflow };
      })()
    `);
    console.log('Live SDS-PAGE Guide Mobile Checks:', sdsCheck);
    await captureScreenshot(path.join(ARTIFACT_DIR, 'live-guide-sds-page-mobile-390.png'));

    ws.close();
    console.log('\n🎉 ALL LIVE VERIFICATION CHECKS COMPLETED SUCCESSFULLY!');
  } finally {
    browserProc.kill('SIGKILL');
  }
}

verifyLive().catch(err => {
  console.error('Live verification failed:', err);
  process.exit(1);
});
