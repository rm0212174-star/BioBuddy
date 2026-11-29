const http = require('http');
const { spawn } = require('child_process');
const { server } = require('../server.js');

async function check() {
  await new Promise(r => server.listen(4036, r));
  const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
    '--remote-debugging-port=9229',
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--user-data-dir=C:/Users/ACER/AppData/Local/Temp/chrome-cdp-find'
  ]);
  await new Promise(r => setTimeout(r, 2000));
  const WebSocket = require('ws');
  const pages = await new Promise(res => {
    http.get('http://127.0.0.1:9229/json', r => {
      let d = '';
      r.on('data', c => d += c);
      r.on('end', () => res(JSON.parse(d)));
    });
  });
  const ws = new WebSocket(pages[0].webSocketDebuggerUrl);
  await new Promise(r => ws.on('open', r));
  let msgId = 1;
  function send(method, params = {}) {
    return new Promise(res => {
      const id = msgId++;
      function h(raw) {
        const msg = JSON.parse(raw);
        if (msg.id === id) {
          ws.off('message', h);
          res(msg);
        }
      }
      ws.on('message', h);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }
  await send('Page.navigate', { url: 'http://127.0.0.1:4036/library/western-blot' });
  await new Promise(r => setTimeout(r, 4000));

  const resp = await send('Runtime.evaluate', {
    expression: `(() => {
      // Find all text nodes that are NOT inside .katex or script
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      const found = [];
      while (node = walker.nextNode()) {
        const parent = node.parentElement;
        if (parent.closest('.katex') || parent.closest('script') || parent.closest('style')) continue;
        const text = node.textContent;
        if (text.includes('\\\\frac') || text.includes('\\\\times') || text.includes('1imes') || text.includes('10ext')) {
          found.push({ text: text.trim(), tag: parent.tagName, className: parent.className });
        }
      }
      return found;
    })()`,
    returnByValue: true
  });
  console.log('Found raw tokens outside KaTeX:', resp.result.result.value);
  ws.close();
  chrome.kill();
  server.close();
}
check();
