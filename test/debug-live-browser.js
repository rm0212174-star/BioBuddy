const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No browser');
}

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

(async () => {
  const browserBin = findBrowserBinary();
  const cdpPort = 9266;
  const tmpProfile = path.join(__dirname, '../.tmp_cdp_debug_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    'https://biobuddy-2wq3.onrender.com/#leaderboard'
  ], { stdio: 'ignore' });

  let wsUrl = null;
  for (let i = 0; i < 40; i++) {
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

  const ws = new WebSocket(wsUrl);
  await new Promise(r => ws.onopen = r);

  let msgId = 1;
  function sendCDP(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = msgId++;
      const handler = (evt) => {
        try {
          const res = JSON.parse(evt.data);
          if (res.id === id) {
            ws.removeEventListener('message', handler);
            if (res.error) reject(new Error(res.error.message));
            else resolve(res.result);
          }
        } catch (_) {}
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  const logs = [];
  ws.addEventListener('message', (evt) => {
    try {
      const m = JSON.parse(evt.data);
      if (m.method === 'Runtime.consoleAPICalled') {
        logs.push(`[CONSOLE ${m.params.type}] ${m.params.args.map(a => a.value || JSON.stringify(a)).join(' ')}`);
      }
      if (m.method === 'Runtime.exceptionThrown') {
        logs.push(`[EXCEPTION] ${JSON.stringify(m.params.exceptionDetails)}`);
      }
    } catch (_) {}
  });

  await sendCDP('Page.enable');
  await sendCDP('Runtime.enable');

  await sleep(4000);

  const evalRes = await sendCDP('Runtime.evaluate', {
    expression: `(() => {
      return {
        hash: window.location.hash,
        tbodyHtml: document.getElementById('leaderboardTableBody')?.innerHTML?.slice(0, 300),
        activeView: Array.from(document.querySelectorAll('.app-view')).find(v => v.style.display !== 'none')?.id,
        authLoaded: Boolean(window.BioBuddyAuth),
        authConfigured: Boolean(window.BioBuddyAuth?.isConfigured?.())
      };
    })()`,
    returnByValue: true
  });

  console.log('DOM State:', evalRes.result.value);
  console.log('Console Logs / Exceptions:');
  logs.forEach(l => console.log(' ', l));

  ws.close();
  browserProcess.kill();
})();
