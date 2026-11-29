const WebSocket = require('ws');
const http = require('http');
const { spawn } = require('child_process');

async function debugClicks() {
  const cdpPort = 9298;
  const browser = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
    '--headless=new',
    '--remote-debugging-port=' + cdpPort,
    '--user-data-dir=C:\\Users\\ACER\\BioBuddy\\.tmp_debug_clicks'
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
  await send('DOM.enable');

  // Let's test against live production!
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
  await new Promise(r => setTimeout(r, 3000));

  // Inspect elements in DOM
  const inspectElements = await send('Runtime.evaluate', {
    expression: `(() => {
      const about = document.getElementById('sidebarAboutLink');
      const library = document.getElementById('sidebarLibraryLink');
      const resources = document.getElementById('sidebarResourcesLink');
      const topbarLib = document.getElementById('topbarLibraryLink');
      const topbarRes = document.getElementById('topbarResourcesLink');
      const topbarAbout = document.getElementById('topbarAboutLink');
      
      const getInfo = (el) => {
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        const style = window.getComputedStyle(el);
        return {
          id: el.id,
          href: el.getAttribute('href'),
          dataNav: el.getAttribute('data-nav'),
          rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
          display: style.display,
          visibility: style.visibility,
          pointerEvents: style.pointerEvents,
          zIndex: style.zIndex,
          outerHTML: el.outerHTML
        };
      };

      return {
        sidebarAbout: getInfo(about),
        sidebarLibrary: getInfo(library),
        sidebarResources: getInfo(resources),
        topbarLib: getInfo(topbarLib),
        topbarRes: getInfo(topbarRes),
        topbarAbout: getInfo(topbarAbout),
        sidebarScrollHeight: document.querySelector('.sidebar-nav-container')?.scrollHeight,
        sidebarClientHeight: document.querySelector('.sidebar-nav-container')?.clientHeight
      };
    })()`,
    returnByValue: true
  });

  console.log('DOM Elements info:\n', JSON.stringify(inspectElements.result.value, null, 2));

  ws.close();
  browser.kill();
}

debugClicks().catch(console.error);
