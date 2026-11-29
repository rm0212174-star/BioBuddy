const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const chrome = spawn(chromePath, ['--headless=new', '--remote-debugging-port=9336', '--disable-gpu', 'about:blank']);

setTimeout(async () => {
  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 200));
    try {
      const res = await fetch('http://127.0.0.1:9336/json/list');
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

  const expr = `(async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 200;
    const ctx = canvas.getContext('2d');

    // Background gradient (scholarly slate/indigo)
    const bgGrad = ctx.createLinearGradient(0, 0, 200, 200);
    bgGrad.addColorStop(0, '#1e293b');
    bgGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 200, 200);

    // Subtle radial glow
    const glow = ctx.createRadialGradient(100, 100, 20, 100, 100, 100);
    glow.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
    glow.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 200, 200);

    // Head / Face
    ctx.fillStyle = '#f5d0b0';
    ctx.beginPath();
    ctx.arc(100, 85, 42, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(100, 78, 44, Math.PI * 0.9, Math.PI * 2.1);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(86, 85, 4, 0, Math.PI * 2);
    ctx.arc(114, 85, 4, 0, Math.PI * 2);
    ctx.fill();

    // Glasses
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(86, 85, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(114, 85, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(98, 85);
    ctx.lineTo(102, 85);
    ctx.stroke();

    // Friendly smile
    ctx.strokeStyle = '#c2410c';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(100, 98, 12, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    // Neck
    ctx.fillStyle = '#e2b391';
    ctx.fillRect(92, 122, 16, 16);

    // Lab coat / Shoulders
    ctx.fillStyle = '#0ea5e9';
    ctx.beginPath();
    ctx.moveTo(40, 200);
    ctx.lineTo(60, 142);
    ctx.lineTo(100, 138);
    ctx.lineTo(140, 142);
    ctx.lineTo(160, 200);
    ctx.closePath();
    ctx.fill();

    // Lab coat collar (white)
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(70, 144);
    ctx.lineTo(100, 175);
    ctx.lineTo(84, 200);
    ctx.lineTo(60, 200);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(130, 144);
    ctx.lineTo(100, 175);
    ctx.lineTo(116, 200);
    ctx.lineTo(140, 200);
    ctx.closePath();
    ctx.fill();

    return canvas.toDataURL('image/jpeg', 0.95);
  })()`;

  ws.send(JSON.stringify({
    id: 1,
    method: 'Runtime.evaluate',
    params: { expression: expr, awaitPromise: true, returnByValue: true }
  }));

  ws.on('message', data => {
    const msg = JSON.parse(data);
    if (msg.id === 1) {
      const dataUrl = msg.result?.result?.value;
      if (dataUrl) {
        const base64 = dataUrl.replace(/^data:image\/jpeg;base64,/, '');
        const outPath = path.join(__dirname, '..', 'assets', 'avatars', 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8.jpg');
        fs.writeFileSync(outPath, Buffer.from(base64, 'base64'));
        console.log('Saved 200x200 avatar image to:', outPath, 'Bytes:', fs.statSync(outPath).size);
      }
      chrome.kill();
      process.exit(0);
    }
  });
}, 500);
