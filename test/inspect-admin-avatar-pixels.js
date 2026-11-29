const { spawn } = require('child_process');
const fs = require('fs');
const WebSocket = require('ws');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const chrome = spawn(chromePath, ['--headless=new', '--remote-debugging-port=9335', '--disable-gpu', 'about:blank']);

setTimeout(async () => {
  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 200));
    try {
      const res = await fetch('http://127.0.0.1:9335/json/list');
      if (res.ok) {
        const list = await res.json();
        const page = list.find(t => t.type === 'page');
        if (page && page.webSocketDebuggerUrl) {
          wsUrl = page.webSocketDebuggerUrl;
          break;
        }
      }
    } catch (_) {}
  }

  const ws = new WebSocket(wsUrl);
  await new Promise(r => ws.once('open', r));

  const imgBase64 = fs.readFileSync('assets/avatars/d4f7f982-0f29-44a5-b440-b4c885fcd8f8.jpg').toString('base64');
  const expr = `(async () => {
    const img = new Image();
    img.src = 'data:image/jpeg;base64,` + imgBase64 + `';
    await new Promise(r => { img.onload = r; img.onerror = r; });
    const canvas = document.createElement('canvas');
    canvas.width = img.width || 200;
    canvas.height = img.height || 200;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const samples = [];
    for (let y = 0; y < canvas.height; y += 15) {
      const p = ctx.getImageData(Math.floor(canvas.width / 2), y, 1, 1).data;
      samples.push({ y, r: p[0], g: p[1], b: p[2], a: p[3] });
    }
    return { width: img.width, height: img.height, samples };
  })()`;

  ws.send(JSON.stringify({
    id: 1,
    method: 'Runtime.evaluate',
    params: { expression: expr, awaitPromise: true, returnByValue: true }
  }));

  ws.on('message', data => {
    const msg = JSON.parse(data);
    if (msg.id === 1) {
      console.log('Result:', JSON.stringify(msg.result?.result?.value, null, 2));
      chrome.kill();
      process.exit(0);
    }
  });
}, 500);
