const { server } = require('../server.js');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(edgePath) ? edgePath : chromePath;

const ARTIFACTS_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

async function verifyTrueBlackLocal() {
  console.log('🚀 Running Local True Black & Theme Selector Verification...');
  await new Promise(r => server.listen(4008, '0.0.0.0', r));
  const cdpPort = 9248;
  const tmpProfile = path.join(__dirname, '../.tmp_test_profile_true_black');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  const proc = spawn(browserBin, [
    '--headless=new',
    '--remote-debugging-port=' + cdpPort,
    '--user-data-dir=' + tmpProfile,
    'about:blank'
  ]);
  
  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 200));
    try {
      const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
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
  await new Promise(r => ws.onopen = r);

  let id = 1;
  const send = (m, p = {}) => new Promise((resolve, reject) => {
    const cur = id++;
    const h = (e) => {
      const data = JSON.parse(e.data);
      if (data.id === cur) {
        ws.removeEventListener('message', h);
        if (data.error) reject(data.error);
        else resolve(data.result);
      }
    };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: cur, method: m, params: p }));
  });

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });

  await send('Page.navigate', { url: 'http://127.0.0.1:4008/' });
  await new Promise(r => setTimeout(r, 2000));
  await send('Runtime.evaluate', {
    expression: `(() => {
      const s = document.getElementById('appOpeningScreen');
      if (s) s.remove();
    })()`
  });

  // 1. Audit True Black Night Mode
  console.log('\n--- 1. True Black AMOLED Night Mode Audit ---');
  await send('Runtime.evaluate', { expression: `window.BioBuddyTheme.setTheme('night')` });
  await new Promise(r => setTimeout(r, 500));

  const darkMetrics = await send('Runtime.evaluate', {
    expression: `(() => {
      const body = document.body;
      const sidebar = document.querySelector('.sidebar');
      const hero = document.querySelector('.welcome-hero');
      const card = document.querySelector('.widget-card');
      const chip = document.querySelector('.quick-hub-btn');
      const input = document.querySelector('input[type="search"]') || document.querySelector('input');
      const h1 = document.querySelector('.hero-title');
      const p = document.querySelector('.hero-description');
      const sub = document.querySelector('.hero-subtitle');
      const btn = document.querySelector('.search-btn') || document.querySelector('.btn-primary');
      const darkBtn = document.querySelector('.theme-pill-btn[data-set-theme="night"]');
      const lightBtn = document.querySelector('.theme-pill-btn[data-set-theme="light"]');
      const studyBtn = document.querySelector('.theme-pill-btn[data-set-theme="study"]');

      return {
        bodyBg: getComputedStyle(body).backgroundColor,
        sidebarBg: sidebar ? getComputedStyle(sidebar).backgroundColor : null,
        mainCardBg: hero ? getComputedStyle(hero).backgroundColor : null,
        secondaryCardBg: chip ? getComputedStyle(chip).backgroundColor : null,
        inputBg: input ? getComputedStyle(input).backgroundColor : null,
        inputBorder: input ? getComputedStyle(input).borderColor : null,
        inputColor: input ? getComputedStyle(input).color : null,
        headingColor: h1 ? getComputedStyle(h1).color : null,
        bodyColor: p ? getComputedStyle(p).color : null,
        secondaryTextColor: sub ? getComputedStyle(sub).color : null,
        cardBorder: hero ? getComputedStyle(hero).borderColor : null,
        tealAccent: btn ? getComputedStyle(btn).backgroundColor : null,
        themeSelector: {
          darkBtn: {
            height: darkBtn ? getComputedStyle(darkBtn).height : null,
            bg: darkBtn ? getComputedStyle(darkBtn).backgroundColor : null,
            border: darkBtn ? getComputedStyle(darkBtn).borderColor : null,
            color: darkBtn ? getComputedStyle(darkBtn).color : null
          },
          lightBtn: {
            height: lightBtn ? getComputedStyle(lightBtn).height : null,
            bg: lightBtn ? getComputedStyle(lightBtn).backgroundColor : null,
            color: lightBtn ? getComputedStyle(lightBtn).color : null
          },
          studyBtn: {
            height: studyBtn ? getComputedStyle(studyBtn).height : null,
            bg: studyBtn ? getComputedStyle(studyBtn).backgroundColor : null,
            color: studyBtn ? getComputedStyle(studyBtn).color : null
          }
        }
      };
    })()`,
    returnByValue: true
  });
  console.log('True Black Metrics:', JSON.stringify(darkMetrics.result.value, null, 2));

  let ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-true-black-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved local-proof-true-black-1440.png');

  // 2. Light Mode
  console.log('\n--- 2. Light Mode Audit ---');
  await send('Runtime.evaluate', { expression: `window.BioBuddyTheme.setTheme('light')` });
  await new Promise(r => setTimeout(r, 500));
  const lightMetrics = await send('Runtime.evaluate', {
    expression: `(() => {
      const body = document.body;
      const hero = document.querySelector('.welcome-hero');
      const lightBtn = document.querySelector('.theme-pill-btn[data-set-theme="light"]');
      return {
        bodyBg: getComputedStyle(body).backgroundColor,
        cardBg: hero ? getComputedStyle(hero).backgroundColor : null,
        lightBtn: {
          bg: lightBtn ? getComputedStyle(lightBtn).backgroundColor : null,
          color: lightBtn ? getComputedStyle(lightBtn).color : null
        }
      };
    })()`,
    returnByValue: true
  });
  console.log('Light Mode Metrics:', JSON.stringify(lightMetrics.result.value, null, 2));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-light-mode-1440.png'), Buffer.from(ss.data, 'base64'));

  // 3. Study Mode
  console.log('\n--- 3. Study Mode Audit ---');
  await send('Runtime.evaluate', { expression: `window.BioBuddyTheme.setTheme('study')` });
  await new Promise(r => setTimeout(r, 500));
  const studyMetrics = await send('Runtime.evaluate', {
    expression: `(() => {
      const body = document.body;
      const hero = document.querySelector('.welcome-hero');
      const studyBtn = document.querySelector('.theme-pill-btn[data-set-theme="study"]');
      return {
        bodyBg: getComputedStyle(body).backgroundColor,
        cardBg: hero ? getComputedStyle(hero).backgroundColor : null,
        studyBtn: {
          bg: studyBtn ? getComputedStyle(studyBtn).backgroundColor : null,
          color: studyBtn ? getComputedStyle(studyBtn).color : null
        }
      };
    })()`,
    returnByValue: true
  });
  console.log('Study Mode Metrics:', JSON.stringify(studyMetrics.result.value, null, 2));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-study-mode-1440.png'), Buffer.from(ss.data, 'base64'));

  // 4. Mobile Night Mode (390x844)
  console.log('\n--- 4. Mobile Night Mode (390x844) ---');
  await send('Runtime.evaluate', { expression: `window.BioBuddyTheme.setTheme('night')` });
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await new Promise(r => setTimeout(r, 500));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-true-black-mobile-390.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved local-proof-true-black-mobile-390.png');

  // 5. Study Material View
  console.log('\n--- 5. Study Material View in Night Mode ---');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });
  await send('Runtime.evaluate', {
    expression: `(() => {
      const btn = document.getElementById('sidebarStudyMaterialLink') || document.querySelector('[data-nav="study-material"]');
      if (btn) btn.click();
    })()`
  });
  await new Promise(r => setTimeout(r, 1500));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-studymaterial-true-black-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved local-proof-studymaterial-true-black-1440.png');

  // 6. Western Blot Article
  console.log('\n--- 6. Western Blot Article in Night Mode ---');
  await send('Page.navigate', { url: 'http://127.0.0.1:4008/library/western-blot' });
  await new Promise(r => setTimeout(r, 1500));
  await send('Runtime.evaluate', { expression: `if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('night'); else document.documentElement.setAttribute('data-theme', 'night');` });
  await new Promise(r => setTimeout(r, 500));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-westernblot-true-black-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved local-proof-westernblot-true-black-1440.png');

  proc.kill();
  server.close();
  console.log('🎉 Verification completed successfully.');
}

verifyTrueBlackLocal().catch(err => {
  console.error(err);
  process.exit(1);
});
