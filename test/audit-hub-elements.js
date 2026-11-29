const { spawn } = require('child_process');
const path = require('path');
const WebSocket = require('ws');

(async () => {
  const browserBin = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const cdpPort = 9521;
  const tmpProfile = path.join(__dirname, '.tmp_audit_hub_browser');
  const browser = spawn(browserBin, [
    '--headless=new',
    '--remote-debugging-port=' + cdpPort,
    '--no-sandbox',
    '--disable-gpu',
    '--disable-extensions',
    '--user-data-dir=' + tmpProfile,
    '--window-size=1440,900'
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
      const cardsGrid = document.querySelector('.bio-hub-tools-grid');
      const cards = Array.from(document.querySelectorAll('.bio-hub-card')).map(c => {
        const rect = c.getBoundingClientRect();
        const title = c.querySelector('.bio-hub-card-title');
        const desc = c.querySelector('.bio-hub-card-desc');
        const btn = c.querySelector('.bio-hub-action-btn');
        const icon = c.querySelector('.bio-hub-icon-wrap');
        return {
          id: c.id,
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          top: Math.round(rect.top),
          left: Math.round(rect.left),
          titleText: title ? title.textContent : null,
          titleRect: title ? title.getBoundingClientRect() : null,
          descRect: desc ? desc.getBoundingClientRect() : null,
          btnRect: btn ? btn.getBoundingClientRect() : null,
          iconRect: icon ? icon.getBoundingClientRect() : null
        };
      });

      const svgViewport = document.getElementById('phyloSvgViewport');
      const svg = document.getElementById('phyloTreeSvg');
      const canvasGroup = document.getElementById('phyloTreeCanvasGroup');
      const vpRect = svgViewport ? svgViewport.getBoundingClientRect() : null;
      const svgRect = svg ? svg.getBoundingClientRect() : null;
      const gTransform = canvasGroup ? canvasGroup.getAttribute('transform') : null;
      const gBBox = canvasGroup && typeof canvasGroup.getBBox === 'function' ? canvasGroup.getBBox() : null;
      const childCount = canvasGroup ? canvasGroup.childNodes.length : 0;

      const sidebar = document.querySelector('.phylo-sidebar');
      const sidebarRect = sidebar ? sidebar.getBoundingClientRect() : null;

      const workspaceGrid = document.querySelector('.phylo-workspace-grid');
      const wsStyle = workspaceGrid ? window.getComputedStyle(workspaceGrid) : null;

      return {
        cards,
        viewportRect: vpRect,
        svgRect,
        gTransform,
        gBBox,
        childCount,
        sidebarRect,
        workspaceDisplay: wsStyle ? wsStyle.display : null,
        workspaceGridCols: wsStyle ? wsStyle.gridTemplateColumns : null
      };
    })()`,
    returnByValue: true
  });

  console.log('--- Layout Audit of Live Bioinformatics Hub ---');
  console.log(JSON.stringify(result.result.value, null, 2));

  browser.kill();
})();
