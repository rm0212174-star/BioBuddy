const WebSocket = require('ws');
const http = require('http');
const { spawn } = require('child_process');

async function testMobileLibrary() {
  const cdpPort = 9294;
  const browser = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
    '--headless=new',
    '--remote-debugging-port=' + cdpPort,
    '--user-data-dir=C:\\Users\\ACER\\BioBuddy\\.tmp_mobile_library'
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

  const consoleLogs = [];
  const jsExceptions = [];
  const networkRequests = [];

  ws.on('message', (msg) => {
    const parsed = JSON.parse(msg.toString());
    if (parsed.method === 'Runtime.consoleAPICalled') {
      consoleLogs.push(parsed.params);
    }
    if (parsed.method === 'Runtime.exceptionThrown') {
      jsExceptions.push(parsed.params);
    }
    if (parsed.method === 'Network.responseReceived') {
      networkRequests.push({
        url: parsed.params.response.url,
        status: parsed.params.response.status
      });
    }
  });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');

  // Mobile viewport: 390x844
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 3,
    mobile: true,
    hasTouch: true
  });

  console.log('Navigating directly to https://biobuddy-2wq3.onrender.com/library ...');
  await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/library' });
  await new Promise(r => setTimeout(r, 3500));

  const url = (await send('Runtime.evaluate', { expression: 'window.location.href' })).result.value;
  const title = (await send('Runtime.evaluate', { expression: 'document.title' })).result.value;
  const bodyText = (await send('Runtime.evaluate', { expression: 'document.body.innerText.slice(0, 300)' })).result.value;
  const hasCards = (await send('Runtime.evaluate', { expression: 'document.querySelectorAll(".article-card").length' })).result.value;
  const overflow = (await send('Runtime.evaluate', {
    expression: `({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      bodyScrollWidth: document.body.scrollWidth,
      bodyClientWidth: document.body.clientWidth
    })`
  })).result.value;

  console.log('--- Direct Mobile /library Load Results ---');
  console.log('Final URL:', url);
  console.log('Page Title:', title);
  console.log('Article Cards Count:', hasCards);
  console.log('Overflow:', overflow);
  console.log('Body Text Snippet:', bodyText.replace(/\n+/g, ' '));
  console.log('JS Exceptions:', jsExceptions);

  // Now test navigating from home -> open drawer -> click library
  console.log('\n--- Testing Navigation from Home Mobile Drawer ---');
  await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
  await new Promise(r => setTimeout(r, 3000));

  // Open mobile drawer
  await send('Runtime.evaluate', { expression: `document.getElementById('mobileMenuBtn').click();` });
  await new Promise(r => setTimeout(r, 500));

  // Scroll sidebar drawer down
  await send('Runtime.evaluate', { expression: `document.querySelector('.sidebar-nav-container').scrollTop = 9999;` });
  await new Promise(r => setTimeout(r, 500));

  // Check what happens when clicking Library
  const navClickRes = await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('sidebarLibraryLink');
      if (!el) return 'sidebarLibraryLink not found';
      el.click();
      return 'clicked sidebarLibraryLink';
    })()`
  });
  console.log('Mobile drawer click action:', navClickRes.result.value);

  await new Promise(r => setTimeout(r, 3000));
  const postClickUrl = (await send('Runtime.evaluate', { expression: 'window.location.href' })).result.value;
  const postClickTitle = (await send('Runtime.evaluate', { expression: 'document.title' })).result.value;
  console.log('URL after drawer click:', postClickUrl);
  console.log('Title after drawer click:', postClickTitle);

  ws.close();
  browser.kill();
}

testMobileLibrary().catch(console.error);
