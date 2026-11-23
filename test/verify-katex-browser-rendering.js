const http = require('http');
const { spawn } = require('child_process');
const { server } = require('../server.js');

const TEST_PORT = 4038;
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const REMOTE_PORT = 9231;

const guides = [
  '/library/western-blot',
  '/library/restriction-digestion',
  '/library/enzyme-kinetics',
  '/library/sanger-sequencing',
  '/library/rt-qpcr',
  '/library/sequence-alignment'
];

async function launchChrome() {
  const chromeProcess = spawn(CHROME_PATH, [
    `--remote-debugging-port=${REMOTE_PORT}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-extensions',
    '--user-data-dir=C:/Users/ACER/AppData/Local/Temp/chrome-cdp-katex-full'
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

async function runBrowserAudit() {
  console.log('========================================================');
  console.log('🧪 VERIFYING KATEX IN HEADLESS CHROME ACROSS ALL GUIDES');
  console.log('========================================================\n');

  await new Promise(resolve => server.listen(TEST_PORT, resolve));
  console.log(`Local test server running on http://127.0.0.1:${TEST_PORT}`);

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

  for (const guide of guides) {
    const url = `http://127.0.0.1:${TEST_PORT}${guide}`;
    console.log(`\nTesting ${guide}...`);

    await sendCommand('Page.navigate', { url });
    // Wait for KaTeX auto-render to complete
    for (let attempt = 0; attempt < 20; attempt++) {
      await new Promise(r => setTimeout(r, 250));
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
        
        // Find all visible text nodes that are outside of .katex, script, style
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
      console.log(`  ✅ PASS: ${guide} renders math cleanly with 0 errors and 0 artifacts.`);
    }
  }

  ws.close();
  chrome.kill();
  server.close();

  console.log('\n========================================================');
  if (totalErrors === 0) {
    console.log('🎉 ALL 6 GUIDES RENDER MATH WITH 0 ERRORS AND 0 ARTIFACTS');
  } else {
    console.error(`❌ FAILED WITH ${totalErrors} ISSUES`);
    process.exit(1);
  }
  console.log('========================================================\n');
}

runBrowserAudit().catch(err => {
  console.error('Browser audit error:', err);
  process.exit(1);
});
