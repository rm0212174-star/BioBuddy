const WebSocket = require('ws');
const http = require('http');
const { spawn } = require('child_process');

async function testTopbar() {
  const cdpPort = 9297;
  const browser = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
    '--headless=new',
    '--disable-extensions',
    '--no-first-run',
    '--remote-debugging-port=' + cdpPort,
    '--user-data-dir=C:\\Users\\ACER\\BioBuddy\\.tmp_topbar'
  ]);
  await new Promise(r => setTimeout(r, 1500));
  const list = await new Promise((res, rej) => http.get('http://127.0.0.1:' + cdpPort + '/json', r => {
    let d = ''; r.on('data', c => d += c); r.on('end', () => res(JSON.parse(d)));
  }));
  const pageTarget = list.find(t => t.type === 'page' && t.webSocketDebuggerUrl);
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise(r => ws.on('open', r));
  let id = 1;
  const send = (m, p={}) => new Promise(r => {
    const cur = id++;
    const fn = (raw) => {
      const msg = JSON.parse(raw);
      if (msg.id === cur) { ws.off('message', fn); r(msg.result); }
    };
    ws.on('message', fn);
    ws.send(JSON.stringify({ id: cur, method: m, params: p }));
  });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
  await new Promise(r => setTimeout(r, 2500));

  // Test topbar quick link Library
  await send('Runtime.evaluate', { expression: `document.querySelector('.topbar-quick-link[href="/library"]').click()` });
  await new Promise(r => setTimeout(r, 2000));
  let url = (await send('Runtime.evaluate', { expression: 'window.location.href' })).result.value;
  console.log('✅ Topbar Library click navigated to:', url);

  // Navigate back to home
  await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
  await new Promise(r => setTimeout(r, 2000));

  // Test topbar quick link Resources
  await send('Runtime.evaluate', { expression: `document.querySelector('.topbar-quick-link[href="/resources"]').click()` });
  await new Promise(r => setTimeout(r, 2000));
  url = (await send('Runtime.evaluate', { expression: 'window.location.href' })).result.value;
  console.log('✅ Topbar Resources click navigated to:', url);

  // Navigate back to home
  await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
  await new Promise(r => setTimeout(r, 2000));

  // Test topbar quick link About
  await send('Runtime.evaluate', { expression: `document.querySelector('.topbar-quick-link[href="/about"]').click()` });
  await new Promise(r => setTimeout(r, 2000));
  url = (await send('Runtime.evaluate', { expression: 'window.location.href' })).result.value;
  console.log('✅ Topbar About click navigated to:', url);

  ws.close();
  browser.kill();
}
testTopbar().catch(err => {
  console.error(err);
  process.exit(1);
});
