const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const { server } = require('../server.js');

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No browser executable found.');
}

async function run() {
  const port = 4056;
  await new Promise(r => server.listen(port, '127.0.0.1', r));
  const browserBin = findBrowserBinary();
  const cdpPort = 9240;
  const tmpProfile = path.join(__dirname, '../.tmp_lb_test2');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=390,844',
    `http://127.0.0.1:${port}/`
  ], { stdio: 'ignore' });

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

  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let nextId = 1;
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = nextId++;
    const handler = (e) => {
      const m = JSON.parse(e.data);
      if (m.id === id) {
        ws.removeEventListener('message', handler);
        if (m.error) reject(new Error(m.error.message));
        else resolve(m.result);
      }
    };
    ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id, method, params }));
  });

  await send('Page.enable');
  await send('Runtime.enable');

  await new Promise(r => setTimeout(r, 2000));

  // Emulate mobile viewport: 390x844
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });

  // Navigate to leaderboard view with auth
  await send('Runtime.evaluate', {
    expression: `(() => {
      const splash = document.getElementById('appOpeningScreen');
      if (splash) splash.remove();
      if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
      window.BioBuddyAuth.user = { id: 'test_student_123', email: 'test.student@biobuddy.edu', name: 'Test Scholar' };
      window.BioBuddyAuth.isAuthenticated = () => true;
      window.BioBuddyAuth.isEmailVerified = () => true;
      window.BioBuddyAuth.getUser = () => window.BioBuddyAuth.user;

      if (typeof switchView === 'function') switchView('leaderboard');
    })()`
  });

  await new Promise(r => setTimeout(r, 1000));

  // Apply trial fix: hide thead when empty, style empty td
  await send('Runtime.evaluate', {
    expression: `(() => {
      const head = document.getElementById('leaderboardTableHead');
      if (head) head.style.display = 'none';
      const card = document.querySelector('.leaderboard-table-card');
      if (card) {
        card.scrollIntoView({ behavior: 'instant', block: 'center' });
      }
    })()`
  });

  await new Promise(r => setTimeout(r, 500));

  const evalRes = await send('Runtime.evaluate', {
    expression: `(() => {
      const lb = document.getElementById('view-leaderboard');
      const table = document.querySelector('.leaderboard-table');
      const card = document.querySelector('.leaderboard-table-card');
      const btn = document.getElementById('emptyLbStartQuizBtn');
      const myRank = document.getElementById('myRankBanner');
      const head = document.getElementById('leaderboardTableHead');
      const emptyTd = table ? table.querySelector('tbody td') : null;
      return {
        windowInnerWidth: window.innerWidth,
        documentScrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        lbScrollWidth: lb ? lb.scrollWidth : null,
        lbClientWidth: lb ? lb.clientWidth : null,
        cardRect: card ? card.getBoundingClientRect().toJSON() : null,
        tableRect: table ? table.getBoundingClientRect().toJSON() : null,
        btnRect: btn ? btn.getBoundingClientRect().toJSON() : null,
        myRankRect: myRank ? myRank.getBoundingClientRect().toJSON() : null,
        emptyTdRect: emptyTd ? emptyTd.getBoundingClientRect().toJSON() : null
      };
    })()`,
    returnByValue: true
  });

  console.log('Result at 390px (authenticated):\n', JSON.stringify(evalRes.result.value, null, 2));

  // Capture screenshot
  const ss = await send('Page.captureScreenshot', { format: 'png' });
  const artifactPath = path.join('C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab', 'current-leaderboard-390.png');
  fs.writeFileSync(artifactPath, Buffer.from(ss.data, 'base64'));
  console.log('Saved screenshot to:', artifactPath);

  browserProcess.kill();
  server.close();
  process.exit(0);
}

run().catch(e => { console.error(e); process.exit(1); });
