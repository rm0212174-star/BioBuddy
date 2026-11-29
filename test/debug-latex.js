const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

async function testBrowserKaTeX() {
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'katex-test-'));
  const browserBinary = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

  const chrome = spawn(browserBinary, [
    '--remote-debugging-port=9495',
    '--headless=new',
    '--disable-extensions',
    '--disable-background-networking',
    `--user-data-dir=${tmpProfileDir}`,
    'about:blank'
  ]);

  let ws = null;
  try {
    await new Promise(r => setTimeout(r, 2000));
    const listRes = await fetch('http://127.0.0.1:9495/json/list');
    const list = await listRes.json();
    ws = new WebSocket(list[0].webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.on('open', res); ws.on('error', rej); });

    let id = 1;
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const cur = id++;
      const timer = setTimeout(() => reject(new Error('Timeout ' + method)), 20000);
      const onMsg = (data) => {
        const msg = JSON.parse(data);
        if (msg.id === cur) {
          clearTimeout(timer);
          ws.off('message', onMsg);
          if (msg.error) reject(new Error(msg.error.message));
          else resolve(msg.result);
        }
      };
      ws.on('message', onMsg);
      ws.send(JSON.stringify({ id: cur, method, params }));
    });

    await send('Page.enable');
    await send('Runtime.enable');

    await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
    await new Promise(r => setTimeout(r, 4000));

    const res = await send('Runtime.evaluate', {
      expression: `(() => {
        const sci = window.BioBuddyScientific;
        const tests = [
          "Adenine (A), Thymine (T), Cytosine (C), Guanine (G)",
          "$\\\\text{A}$, $\\\\text{T}$, $\\\\text{C}$, $\\\\text{G}$",
          "\\\\text{A}, \\\\text{T}, \\\\text{C}, \\\\text{G}",
          "$\\\\text A$, $\\\\text T$, $\\\\text C$, $\\\\text G$",
          "\\\\text A, \\\\text T, \\\\text C, \\\\text G",
          "DNA base pairing: A-T and G-C",
          "\\\\text{Adenine} (A), \\\\text{Thymine} (T)",
          "[\\\\text{A}] + [\\\\text{T}]",
          "Adenine (\\\\text{A})",
          "\\\\text{A} (Adenine), \\\\text{T} (Thymine), \\\\text{C} (Cytosine), \\\\text{G} (Guanine)",
          "\\\\text{dA}, \\\\text{dT}, \\\\text{dC}, \\\\text{dG}"
        ];
        return {
          hasKaTeX: sci.hasKaTeX,
          results: tests.map(t => ({ input: t, output: sci.formatMarkdown(t) }))
        };
      })()`,
      returnByValue: true
    });

    console.log('res:', JSON.stringify(res, null, 2));
    if (!res || !res.result || !res.result.value) {
      console.error('res error:', res?.error);
      return;
    }
    console.log('hasKaTeX:', res.result.value.hasKaTeX);
    for (const r of res.result.value.results) {
      console.log('INPUT :', r.input);
      console.log('OUTPUT:', r.output);
      console.log('---');
    }

    ws.close();
  } finally {
    if (ws) {
      try { ws.close(); } catch (_) {}
    }
    chrome.kill();
    try { fs.rmSync(tmpProfileDir, { recursive: true, force: true }); } catch (_) {}
  }
}

testBrowserKaTeX().catch(console.error);
