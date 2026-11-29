const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(edgePath) ? edgePath : chromePath;

const ARTIFACTS_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com/';

async function captureLiveProductionTrueBlack() {
  console.log('🚀 Starting Automated Live Production Verification & Proof Capture...');
  const cdpPort = 9260;
  const tmpProfile = path.join(__dirname, '../.tmp_test_profile_live_true_black');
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
  await send('Network.enable');
  await send('Network.setCacheDisabled', { cacheDisabled: true });

  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });

  console.log('Navigating to live production:', LIVE_URL);
  await send('Page.navigate', { url: LIVE_URL });
  await new Promise(r => setTimeout(r, 4000));
  await send('Runtime.evaluate', {
    expression: `(() => {
      const s = document.getElementById('appOpeningScreen');
      if (s) s.remove();
    })()`
  });

  // 1. Audit Live True Black AMOLED Dashboard
  console.log('\n--- 1. Live True Black Night Mode Audit ---');
  await send('Runtime.evaluate', { expression: `window.BioBuddyTheme.setTheme('night')` });
  await new Promise(r => setTimeout(r, 800));

  const darkMetrics = await send('Runtime.evaluate', {
    expression: `(() => {
      const body = document.body;
      const sidebar = document.querySelector('.sidebar');
      const hero = document.querySelector('.welcome-hero');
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
  console.log('LIVE True Black Metrics:', JSON.stringify(darkMetrics.result.value, null, 2));

  let ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-true-black-dark-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved live-prod-true-black-dark-1440.png');

  // 2. Light Mode Live
  console.log('\n--- 2. Live Light Mode Audit ---');
  await send('Runtime.evaluate', { expression: `window.BioBuddyTheme.setTheme('light')` });
  await new Promise(r => setTimeout(r, 800));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-light-mode-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved live-prod-light-mode-1440.png');

  // 3. Study Mode Live
  console.log('\n--- 3. Live Study Mode Audit ---');
  await send('Runtime.evaluate', { expression: `window.BioBuddyTheme.setTheme('study')` });
  await new Promise(r => setTimeout(r, 800));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-study-mode-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved live-prod-study-mode-1440.png');

  // 4. Mobile Live True Black
  console.log('\n--- 4. Live Mobile True Black Audit (390x844) ---');
  await send('Runtime.evaluate', { expression: `window.BioBuddyTheme.setTheme('night')` });
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await new Promise(r => setTimeout(r, 800));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-true-black-mobile-390.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved live-prod-true-black-mobile-390.png');

  // Restore Desktop Viewport
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });

  // 5. Study Material View Live
  console.log('\n--- 5. Live Study Material View in True Black ---');
  await send('Runtime.evaluate', {
    expression: `(() => {
      const btn = document.getElementById('sidebarStudyMaterialLink') || document.querySelector('[data-nav="study-material"]');
      if (btn) btn.click();
    })()`
  });
  await new Promise(r => setTimeout(r, 1500));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-studymaterial-true-black-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved live-prod-studymaterial-true-black-1440.png');

  // 6. Question Bank View Live
  console.log('\n--- 6. Live Question Bank View in True Black ---');
  await send('Runtime.evaluate', {
    expression: `(() => {
      const btn = document.querySelector('[data-nav="questionbank"]') || document.querySelector('[data-nav="question-bank"]');
      if (btn) btn.click();
    })()`
  });
  await new Promise(r => setTimeout(r, 1500));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-questionbank-true-black-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved live-prod-questionbank-true-black-1440.png');

  // 7. Western Blot Guide Live
  console.log('\n--- 7. Live Western Blot Article in True Black ---');
  await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/library/western-blot' });
  await new Promise(r => setTimeout(r, 2500));
  await send('Runtime.evaluate', { expression: `if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('night'); else document.documentElement.setAttribute('data-theme', 'night');` });
  await new Promise(r => setTimeout(r, 800));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-westernblot-true-black-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved live-prod-westernblot-true-black-1440.png');

  // 8. Resources Page Live
  console.log('\n--- 8. Live Resources Page in True Black ---');
  await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/resources' });
  await new Promise(r => setTimeout(r, 2500));
  await send('Runtime.evaluate', { expression: `if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('night'); else document.documentElement.setAttribute('data-theme', 'night');` });
  await new Promise(r => setTimeout(r, 800));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-resources-true-black-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved live-prod-resources-true-black-1440.png');

  proc.kill();
  console.log('🎉 Live production verification finished successfully.');
}

captureLiveProductionTrueBlack().catch(err => {
  console.error(err);
  process.exit(1);
});
