const { server } = require('../server.js');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(edgePath) ? edgePath : chromePath;

async function run() {
  await new Promise(r => server.listen(4002, '0.0.0.0', r));
  const cdpPort = 9231;
  const tmpProfile = path.join(__dirname, '../.tmp_test_profile_btn');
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
  await send('Page.navigate', { url: 'http://127.0.0.1:4002/' });
  await new Promise(r => setTimeout(r, 2000));

  await send('DOM.enable');
  await send('CSS.enable');
  await send('Page.navigate', { url: 'http://127.0.0.1:4002/' });
  await new Promise(r => setTimeout(r, 2000));
  const res = await send('Runtime.evaluate', {
    expression: `(() => {
      localStorage.setItem('biobuddy_theme', 'night');
      localStorage.setItem('biobuddy_academic_theme', 'night');
      window.location.reload();
    })()`
  });
  await new Promise(r => setTimeout(r, 2000));
  const check = await send('Runtime.evaluate', {
    expression: `(() => {
      return {
        themeAttrHtml: document.documentElement.getAttribute('data-theme'),
        themeAttrBody: document.body.getAttribute('data-theme'),
        bodyClass: document.body.className,
        bodyBg: window.getComputedStyle(document.body).backgroundColor,
        bgAppHtml: window.getComputedStyle(document.documentElement).getPropertyValue('--bg-app'),
        bgAppBody: window.getComputedStyle(document.body).getPropertyValue('--bg-app')
      };
    })()`,
    returnByValue: true
  });
  console.log('Reload with night in localStorage:', JSON.stringify(check.result ? check.result.value : check, null, 2));
  proc.kill();
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
