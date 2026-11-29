const { spawn } = require('child_process');
const http = require('http');

const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const REMOTE_PORT = 9232;

const liveGuides = [
  'https://biobuddy-2wq3.onrender.com/library/western-blot',
  'https://biobuddy-2wq3.onrender.com/library/restriction-digestion',
  'https://biobuddy-2wq3.onrender.com/library/enzyme-kinetics',
  'https://biobuddy-2wq3.onrender.com/library/sanger-sequencing',
  'https://biobuddy-2wq3.onrender.com/library/rt-qpcr',
  'https://biobuddy-2wq3.onrender.com/library/sequence-alignment'
];

async function launchChrome() {
  const chromeProcess = spawn(CHROME_PATH, [
    `--remote-debugging-port=${REMOTE_PORT}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--user-data-dir=C:/Users/ACER/AppData/Local/Temp/chrome-cdp-live-katex'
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
  console.log('🌐 VERIFYING LIVE RENDER PRODUCTION KATEX RENDERING');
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

  let totalErrors = 0;

  for (const url of liveGuides) {
    console.log(`\nNavigating to ${url}...`);

    await sendCommand('Page.navigate', { url });
    // Wait for KaTeX auto-render to complete on live page
    for (let attempt = 0; attempt < 25; attempt++) {
      await new Promise(r => setTimeout(r, 300));
      const chk = await sendCommand('Runtime.evaluate', {
        expression: 'document.querySelectorAll(".katex").length'
      });
      if (chk.result && chk.result.result && chk.result.result.value > 0) break;
    }

    // Evaluate KaTeX DOM health
    const evalRes = await sendCommand('Runtime.evaluate', {
      expression: `(() => {
        const katexElements = document.querySelectorAll('.katex');
        const katexErrors = document.querySelectorAll('.katex-error');
        
        // Find all visible text nodes outside of .katex, script, style
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        const found = [];
        const badArtifacts = ['1imes', '10ext', '10\\times', '\\\\frac', '\\\\times', 'mu\\\\text', '\\\\mu '];
        while (node = walker.nextNode()) {
          const parent = node.parentElement;
          if (parent.closest('.katex') || parent.closest('script') || parent.closest('style')) continue;
          const text = node.textContent;
          badArtifacts.forEach(a => {
            if (text.includes(a)) {
              found.push({ artifact: a, text: text.trim().slice(0, 60), tag: parent.tagName });
            }
          });
        }

        return {
          katexCount: katexElements.length,
          errorCount: katexErrors.length,
          errorMessages: Array.from(katexErrors).map(e => e.innerText || e.title),
          rawArtifactsFound: found
        };
      })()`,
      returnByValue: true
    });

    const result = evalRes.result.result.value;
    console.log(`  Rendered .katex math elements: ${result.katexCount}`);
    console.log(`  KaTeX rendering errors: ${result.errorCount}`);
    if (result.errorCount > 0) {
      console.error(`  ❌ KaTeX Errors:`, result.errorMessages);
      totalErrors += result.errorCount;
    }
    console.log(`  Raw unprocessed LaTeX artifacts outside math: ${result.rawArtifactsFound.length}`);
    if (result.rawArtifactsFound.length > 0) {
      console.error(`  ❌ Found raw artifacts:`, result.rawArtifactsFound);
      totalErrors += result.rawArtifactsFound.length;
    }
    if (result.katexCount > 0 && result.errorCount === 0 && result.rawArtifactsFound.length === 0) {
      console.log(`  ✅ PASS: LIVE page renders math cleanly with 0 errors and 0 artifacts.`);
    }
  }

  ws.close();
  chrome.kill();

  console.log('\n========================================================');
  if (totalErrors === 0) {
    console.log('🎉 ALL 6 LIVE PRODUCTION GUIDES RENDER MATH WITH 0 ERRORS AND 0 ARTIFACTS');
  } else {
    console.error(`❌ FAILED WITH ${totalErrors} ISSUES ON LIVE PRODUCTION`);
    process.exit(1);
  }
  console.log('========================================================\n');
}

runLiveAudit().catch(err => {
  console.error('Live audit error:', err);
  process.exit(1);
});
