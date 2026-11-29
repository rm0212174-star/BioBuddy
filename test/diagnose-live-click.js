const { spawn } = require('child_process');
const http = require('http');

const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const REMOTE_PORT = 9240;

async function run() {
  const chrome = spawn(CHROME_PATH, [
    `--remote-debugging-port=${REMOTE_PORT}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--user-data-dir=C:/Users/ACER/AppData/Local/Temp/chrome-cdp-eval-test'
  ]);
  await new Promise(r => setTimeout(r, 2000));

  const list = await new Promise((resolve, reject) => {
    http.get(`http://localhost:${REMOTE_PORT}/json`, res => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });

  const wsUrl = list[0].webSocketDebuggerUrl;
  const ws = new WebSocket(wsUrl);
  await new Promise(r => ws.onopen = r);

  let id = 1;
  function call(method, params = {}) {
    return new Promise((resolve) => {
      const curId = id++;
      function onMsg(e) {
        const d = JSON.parse(e.data);
        if (d.id === curId) {
          ws.removeEventListener('message', onMsg);
          resolve(d);
        }
      }
      ws.addEventListener('message', onMsg);
      ws.send(JSON.stringify({ id: curId, method, params }));
    });
  }

  const logs = [];
  ws.addEventListener('message', e => {
    const d = JSON.parse(e.data);
    if (d.method === 'Runtime.consoleAPICalled') {
      logs.push(d.params.type + ': ' + d.params.args.map(a => a.value).join(' '));
    }
    if (d.method === 'Runtime.exceptionThrown') {
      logs.push('EXCEPTION: ' + JSON.stringify(d.params.exceptionDetails));
    }
  });

  await call('Runtime.enable');
  await call('Page.enable');

  console.log('Navigating to live render...');
  await call('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
  await new Promise(r => setTimeout(r, 4500));

  console.log('--- CONSOLE LOGS ---');
  logs.forEach(l => console.log(l));

  const evalRes = await call('Runtime.evaluate', {
    expression: `({
      catalog: typeof window.BIOBUDDY_STUDY_MATERIAL_CATALOG !== 'undefined',
      catalogLength: window.BIOBUDDY_STUDY_MATERIAL_CATALOG ? window.BIOBUDDY_STUDY_MATERIAL_CATALOG.length : 0,
      chapters: typeof window.BIOBUDDY_STUDY_MATERIAL_CHAPTERS !== 'undefined',
      engine: typeof window.BioBuddyStudyMaterial !== 'undefined',
      viewEl: Boolean(document.getElementById('view-study-material')),
      sidebarLink: Boolean(document.querySelector('[data-nav="study-material"]')),
      sidebarLinkHref: document.querySelector('[data-nav="study-material"]') ? document.querySelector('[data-nav="study-material"]').getAttribute('href') : null
    })`,
    returnByValue: true
  });

  console.log('\n--- GLOBAL OBJECTS EVALUATION ---');
  console.log(JSON.stringify(evalRes));

  // Now try clicking the sidebar link in the DOM!
  const clickRes = await call('Runtime.evaluate', {
    expression: `(() => {
      const link = document.querySelector('[data-nav="study-material"]');
      if (!link) return { error: 'Link not found!' };
      link.click();
      return {
        clicked: true,
        hash: window.location.hash,
        activeViewDisplay: document.getElementById('view-study-material') ? document.getElementById('view-study-material').style.display : 'none',
        dashboardDisplay: document.getElementById('view-dashboard') ? document.getElementById('view-dashboard').style.display : 'none',
        innerHtmlLength: document.getElementById('view-study-material') ? document.getElementById('view-study-material').innerHTML.length : 0,
        cardsCount: document.querySelectorAll('.sm-subject-card').length
      };
    })()`,
    returnByValue: true
  });

  console.log('\n--- DESKTOP CLICK TEST ---');
  console.log(JSON.stringify(clickRes));

  ws.close();
  chrome.kill();
}

run().catch(console.error);
