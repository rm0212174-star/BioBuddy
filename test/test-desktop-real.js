const WebSocket = require('ws');
const http = require('http');
const { spawn } = require('child_process');

async function testDesktopReal() {
  const cdpPort = 9299;
  const browser = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
    '--headless=new',
    '--remote-debugging-port=' + cdpPort,
    '--user-data-dir=C:\\Users\\ACER\\BioBuddy\\.tmp_desktop_real'
  ]);
  await new Promise(r => setTimeout(r, 1500));
  const list = await new Promise((res) => http.get('http://127.0.0.1:' + cdpPort + '/json', r => {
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
  await new Promise(r => setTimeout(r, 3000));

  // Let's check what is visible in viewport without scrolling sidebar:
  const vis = await send('Runtime.evaluate', {
    expression: `(() => {
      const container = document.querySelector('.sidebar-nav-container');
      const about = document.getElementById('sidebarAboutLink');
      const lib = document.getElementById('sidebarLibraryLink');
      const res = document.getElementById('sidebarResourcesLink');
      const cRect = container.getBoundingClientRect();
      const aRect = about.getBoundingClientRect();
      return {
        containerRect: { top: cRect.top, bottom: cRect.bottom },
        aboutRect: { top: aRect.top, bottom: aRect.bottom },
        isAboutVisibleInContainer: aRect.top >= cRect.top && aRect.bottom <= cRect.bottom
      };
    })()`,
    returnByValue: true
  });

  console.log('Visibility check without scroll:', vis.result.value);

  // Now, what happens if we click #sidebarAboutLink with .click()?
  const clickRes = await send('Runtime.evaluate', {
    expression: `(() => {
      try {
        document.getElementById('sidebarAboutLink').click();
        return 'clicked successfully';
      } catch (err) {
        return 'click threw: ' + err.message;
      }
    })()`,
    returnByValue: true
  });
  console.log('clickRes:', clickRes.result.value);

  await new Promise(r => setTimeout(r, 2000));
  const newUrl = (await send('Runtime.evaluate', { expression: 'window.location.href' })).result.value;
  console.log('URL after document.getElementById("sidebarAboutLink").click():', newUrl);

  ws.close();
  browser.kill();
}

testDesktopReal().catch(console.error);
