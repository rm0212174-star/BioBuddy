const { spawn } = require('child_process');
const http = require('http');

async function findOverflow() {
  const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
    '--remote-debugging-port=9243',
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--user-data-dir=C:/Users/ACER/AppData/Local/Temp/chrome-overflow-debug'
  ]);
  await new Promise(r => setTimeout(r, 2000));
  const WebSocket = require('ws');
  http.get('http://127.0.0.1:9243/json', res => {
    let data = '';
    res.on('data', c => data += c);
    res.on('end', async () => {
      const p = JSON.parse(data)[0];
      const ws = new WebSocket(p.webSocketDebuggerUrl);
      ws.on('open', async () => {
        let id = 1;
        function send(method, params = {}) {
          return new Promise(res => {
            const cur = id++;
            function h(raw) {
              const m = JSON.parse(raw);
              if (m.id === cur) { ws.off('message', h); res(m); }
            }
            ws.on('message', h);
            ws.send(JSON.stringify({ id: cur, method, params }));
          });
        }
        await send('Page.enable');
        await send('Runtime.enable');
        await send('Emulation.setDeviceMetricsOverride', {
          width: 390,
          height: 844,
          deviceScaleFactor: 2,
          mobile: true
        });
        await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/library/pcr' });
        await new Promise(r => setTimeout(r, 2500));
        const res = await send('Runtime.evaluate', {
          expression: `(() => {
            const docWidth = document.documentElement.clientWidth;
            const overflowing = [];
            document.querySelectorAll('*').forEach(el => {
              const rect = el.getBoundingClientRect();
              if (rect.right > docWidth + 2) {
                overflowing.push({
                  tag: el.tagName,
                  class: el.className,
                  id: el.id,
                  right: Math.round(rect.right),
                  width: Math.round(rect.width)
                });
              }
            });
            return overflowing.slice(0, 10);
          })()`,
          returnByValue: true
        });
        console.log('Overflowing elements on mobile:', JSON.stringify(res.result.result.value, null, 2));
        chrome.kill();
        process.exit(0);
      });
    });
  });
}
findOverflow();
