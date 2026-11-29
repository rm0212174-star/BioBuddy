const { spawn } = require('child_process');
const path = require('path');
const WebSocket = require('ws');

(async () => {
  const browserBin = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const cdpPort = 9522;
  const tmpProfile = path.join(__dirname, '.tmp_audit_mobile_browser');
  const browser = spawn(browserBin, [
    '--headless=new',
    '--remote-debugging-port=' + cdpPort,
    '--no-sandbox',
    '--disable-gpu',
    '--disable-extensions',
    '--user-data-dir=' + tmpProfile,
    '--window-size=390,844'
  ]);

  await new Promise(r => setTimeout(r, 1200));
  const res = await fetch('http://127.0.0.1:' + cdpPort + '/json/list');
  const list = await res.json();
  const target = list.find(t => t.type === 'page' && !t.url.startsWith('chrome-extension://'));
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);

  let id = 1;
  const send = (method, params={}) => new Promise(resolve => {
    const cur = id++;
    const handler = (m) => {
      const msg = JSON.parse(m);
      if (msg.id === cur) {
        ws.off('message', handler);
        resolve(msg.result);
      }
    };
    ws.on('message', handler);
    ws.send(JSON.stringify({ id: cur, method, params }));
  });

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/#bioinformatics' });
  await new Promise(r => setTimeout(r, 3500));

  await send('Runtime.evaluate', {
    expression: `(() => {
      const s = document.getElementById('appOpeningScreen');
      if (s) s.remove();
      if (typeof switchView === 'function') switchView('bioinformatics');
    })()`
  });
  await new Promise(r => setTimeout(r, 1000));

  const result = await send('Runtime.evaluate', {
    expression: `(() => {
      const cards = Array.from(document.querySelectorAll('.bio-hub-card')).map(c => {
        const rect = c.getBoundingClientRect();
        const title = c.querySelector('.bio-hub-card-title');
        const desc = c.querySelector('.bio-hub-card-desc');
        const btn = c.querySelector('.bio-hub-action-btn');
        return {
          id: c.id,
          w: Math.round(rect.width),
          h: Math.round(rect.height),
          top: Math.round(rect.top),
          title: title ? { text: title.textContent, top: Math.round(title.getBoundingClientRect().top), h: Math.round(title.getBoundingClientRect().height) } : null,
          desc: desc ? { text: desc.textContent.slice(0, 30), top: Math.round(desc.getBoundingClientRect().top), h: Math.round(desc.getBoundingClientRect().height) } : null,
          btn: btn ? { top: Math.round(btn.getBoundingClientRect().top), h: Math.round(btn.getBoundingClientRect().height) } : null
        };
      });

      const toolbar = document.querySelector('.phylo-toolbar');
      const tbRect = toolbar ? toolbar.getBoundingClientRect() : null;

      const viewport = document.getElementById('phyloSvgViewport');
      const vpRect = viewport ? viewport.getBoundingClientRect() : null;

      const treeSvg = document.getElementById('phyloTreeSvg');
      const branches = document.querySelectorAll('.phylo-branch');
      const taxaLabels = Array.from(document.querySelectorAll('.phylo-taxa-label')).map(l => ({
        text: l.textContent,
        x: l.getAttribute('x'),
        y: l.getAttribute('y')
      }));

      return {
        cards,
        toolbarHeight: tbRect ? Math.round(tbRect.height) : 0,
        viewportWidth: vpRect ? Math.round(vpRect.width) : 0,
        viewportHeight: vpRect ? Math.round(vpRect.height) : 0,
        branchCount: branches.length,
        taxaLabels
      };
    })()`,
    returnByValue: true
  });

  console.log('--- Mobile 390px Audit ---');
  console.log(JSON.stringify(result.result.value, null, 2));

  browser.kill();
})();
