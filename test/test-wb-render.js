const http = require('http');
const { spawn } = require('child_process');
const { server } = require('../server.js');

async function check() {
  await new Promise(r => server.listen(4035, r));
  const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
    '--remote-debugging-port=9228',
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--user-data-dir=C:/Users/ACER/AppData/Local/Temp/chrome-cdp-check'
  ]);
  await new Promise(r => setTimeout(r, 2000));
  const WebSocket = require('ws');
  const pages = await new Promise(res => {
    http.get('http://127.0.0.1:9228/json', r => {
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
  await send('Page.navigate', { url: 'http://127.0.0.1:4035/library/western-blot' });
  await new Promise(r => setTimeout(r, 4000));

  const resp = await send('Runtime.evaluate', {
    expression: '(() => { return { katexCount: document.querySelectorAll(".katex").length, hasAutoRender: typeof renderMathInElement, hasKatex: typeof katex, bodyLen: document.body.innerText.length }; })()',
    returnByValue: true
  });
  console.log('Result:', JSON.stringify(resp.result.result.value));
  ws.close();
  chrome.kill();
  server.close();
}
check();
