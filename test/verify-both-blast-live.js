/**
 * Verify both nucleotide (blastn) and protein (blastp) queries on live production
 */
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const WebSocket = require('ws');

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No Chrome or Edge browser executable found.');
}

async function run() {
  const browserBin = findBrowserBinary();
  const cdpPort = 9522;
  const tmpProfile = path.join(__dirname, '../.tmp_blast_dual_browser');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    `--remote-debugging-port=${cdpPort}`,
    `--user-data-dir=${tmpProfile}`,
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=1440,900'
  ], { stdio: 'ignore' });

  await new Promise(r => setTimeout(r, 1500));

  try {
    const listRes = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
    const pages = await listRes.json();
    const wsUrl = pages[0].webSocketDebuggerUrl;
    const ws = new WebSocket(wsUrl);

    await new Promise((resolve, reject) => {
      ws.on('open', resolve);
      ws.on('error', reject);
    });

    let msgId = 1;
    function send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = msgId++;
        const handler = (data) => {
          try {
            const parsed = JSON.parse(data);
            if (parsed.id === id) {
              ws.off('message', handler);
              if (parsed.error) reject(new Error(parsed.error.message));
              else resolve(parsed.result);
            }
          } catch (_) {}
        };
        ws.on('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    const consoleLogs = [];
    ws.on('message', (data) => {
      try {
        const parsed = JSON.parse(data);
        if (parsed.method === 'Console.messageAdded') {
          consoleLogs.push(`[${parsed.params.message.level}] ${parsed.params.message.text}`);
        }
        if (parsed.method === 'Runtime.consoleAPICalled') {
          const args = parsed.params.args.map(a => a.value || a.description || '').join(' ');
          consoleLogs.push(`[${parsed.params.type}] ${args}`);
        }
      } catch (_) {}
    });

    await send('Console.enable');
    await send('Runtime.enable');
    await send('Page.enable');

    await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/#sequence-lab' });
    await new Promise(r => setTimeout(r, 3500));

    // Test 1: Preset DNA and Submit Nucleotide BLAST
    console.log('Testing Nucleotide BLAST (blastn)...');
    const dnaTestRes = await send('Runtime.evaluate', {
      expression: `(async () => {
        const loadDnaBtn = document.getElementById('seqLoadDnaSampleBtn');
        if (loadDnaBtn) loadDnaBtn.click();
        const blastBtn = document.getElementById('seqBlastBtn');
        if (blastBtn && document.getElementById('seqBlastCard').style.display === 'none') blastBtn.click();
        const progSelect = document.getElementById('blastProgramSelect');
        if (progSelect) progSelect.value = 'blastn';
        const submitBtn = document.getElementById('blastSubmitBtn');
        if (submitBtn) submitBtn.click();
        await new Promise(r => setTimeout(r, 2000));
        return {
          status: document.getElementById('blastStatusText').textContent,
          ridBadge: document.getElementById('blastRidBadge').textContent,
          badgeDisplay: document.getElementById('blastRidBadge').style.display
        };
      })()`,
      awaitPromise: true,
      returnByValue: true
    });
    console.log('DNA BLAST result:', dnaTestRes.value);

    // Test 2: Preset Protein and Submit Protein BLAST (blastp)
    console.log('Testing Protein BLAST (blastp)...');
    const proteinTestRes = await send('Runtime.evaluate', {
      expression: `(async () => {
        const loadProteinBtn = document.getElementById('seqLoadProteinSampleBtn');
        if (loadProteinBtn) loadProteinBtn.click();
        const progSelect = document.getElementById('blastProgramSelect');
        if (progSelect) progSelect.value = 'blastp';
        const submitBtn = document.getElementById('blastSubmitBtn');
        if (submitBtn) submitBtn.click();
        await new Promise(r => setTimeout(r, 2000));
        return {
          status: document.getElementById('blastStatusText').textContent,
          ridBadge: document.getElementById('blastRidBadge').textContent,
          badgeDisplay: document.getElementById('blastRidBadge').style.display
        };
      })()`,
      awaitPromise: true,
      returnByValue: true
    });
    console.log('Protein BLAST result:', proteinTestRes.value);

    const hasErrors = consoleLogs.filter(l => l.includes('submitBlast is not a function') || l.includes('TypeError'));
    console.log('Console Errors found:', hasErrors);

    ws.close();
  } finally {
    browserProcess.kill('SIGKILL');
  }
}

run().catch(console.error);
