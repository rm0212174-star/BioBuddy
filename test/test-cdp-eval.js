const http = require('http');
const { spawn } = require('child_process');
const { server } = require('../server.js');

const TEST_PORT = 4031;
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const REMOTE_PORT = 9226;

async function test() {
  await new Promise(r => server.listen(TEST_PORT, r));
  const chrome = spawn(CHROME_PATH, [
    `--remote-debugging-port=${REMOTE_PORT}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--user-data-dir=C:/Users/ACER/AppData/Local/Temp/chrome-cdp-test'
  ]);
  await new Promise(r => setTimeout(r, 2000));

  const WebSocket = require('ws');
  const pages = await new Promise(res => {
    http.get(`http://127.0.0.1:${REMOTE_PORT}/json`, r => {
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

  await send('Page.navigate', { url: `http://127.0.0.1:${TEST_PORT}/library/western-blot` });
  await new Promise(r => setTimeout(r, 3000));

  const resp = await send('Runtime.evaluate', {
    expression: '({ katexCount: document.querySelectorAll(".katex").length, errorCount: document.querySelectorAll(".katex-error").length })',
    returnByValue: true
  });
  console.log('Evaluate response:', JSON.stringify(resp));

  ws.close();
  chrome.kill();
  server.close();
}
test();
