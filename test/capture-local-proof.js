const { server } = require('../server.js');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(edgePath) ? edgePath : chromePath;

const ARTIFACTS_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

async function runLocalProof() {
  console.log('🚀 Running Local Verification & Proof Capture...');
  await new Promise(r => server.listen(4005, '0.0.0.0', r));
  const cdpPort = 9245;
  const tmpProfile = path.join(__dirname, '../.tmp_test_profile_local_proof');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  const proc = spawn(browserBin, [
    '--headless=new',
    '--remote-debugging-port=' + cdpPort,
    '--user-data-dir=' + tmpProfile,
    'about:blank'
  ]);
  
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
  await new Promise(r => ws.onopen = r);

  let id = 1;
  const send = (m, p = {}) => new Promise((resolve, reject) => {
    const cur = id++;
    const h = (e) => {
      const data = JSON.parse(e.data);
      if (data.id === cur) {
        ws.removeEventListener('message', h);
        if (data.error) reject(data.error);
        else resolve(data.result);
      }
    };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: cur, method: m, params: p }));
  });

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });

  await send('Page.navigate', { url: 'http://127.0.0.1:4005/' });
  await new Promise(r => setTimeout(r, 2000));
  await send('Runtime.evaluate', {
    expression: `(() => {
      const s = document.getElementById('appOpeningScreen');
      if (s) s.remove();
    })()`
  });

  // 1. Dark Mode
  console.log('\n--- 1. Local Dark Mode ---');
  await send('Runtime.evaluate', {
    expression: `window.BioBuddyTheme.setTheme('night')`
  });
  await new Promise(r => setTimeout(r, 500));
  
  const darkComputed = await send('Runtime.evaluate', {
    expression: `(() => {
      const body = document.body;
      const hero = document.querySelector('.welcome-hero');
      const card = document.querySelector('.widget-card');
      const chip = document.querySelector('.quick-hub-btn');
      const h1 = document.querySelector('.hero-title');
      const p = document.querySelector('.hero-description');
      const sub = document.querySelector('.hero-subtitle');
      const btn = document.querySelector('.search-btn');

      return {
        pageBg: getComputedStyle(body).backgroundColor,
        mainCardBg: getComputedStyle(hero).backgroundColor,
        widgetCardBg: card ? getComputedStyle(card).backgroundColor : null,
        secondaryCardBg: getComputedStyle(chip).backgroundColor,
        headingColor: getComputedStyle(h1).color,
        bodyTextColor: getComputedStyle(p).color,
        secondaryTextColor: getComputedStyle(sub).color,
        borderColor: getComputedStyle(hero).borderColor,
        tealAccentColor: btn ? getComputedStyle(btn).backgroundColor : null
      };
    })()`,
    returnByValue: true
  });
  console.log('Local Dark Mode Computed Styles:', JSON.stringify(darkComputed.result.value, null, 2));

  let ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-dark-mode-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved local-proof-dark-mode-1440.png');

  // 2. Light Mode
  console.log('\n--- 2. Local Light Mode ---');
  await send('Runtime.evaluate', {
    expression: `window.BioBuddyTheme.setTheme('light')`
  });
  await new Promise(r => setTimeout(r, 500));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-light-mode-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved local-proof-light-mode-1440.png');

  // 3. Study Mode
  console.log('\n--- 3. Local Study Mode ---');
  await send('Runtime.evaluate', {
    expression: `window.BioBuddyTheme.setTheme('study')`
  });
  await new Promise(r => setTimeout(r, 500));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-study-mode-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved local-proof-study-mode-1440.png');

  proc.kill();
  server.close();
  console.log('🎉 Local proof capture finished successfully.');
}

runLocalProof().catch(err => {
  console.error(err);
  process.exit(1);
});
