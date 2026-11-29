const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(edgePath) ? edgePath : chromePath;

const PROD_BASE = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACTS_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

async function runLiveProof() {
  console.log('🚀 Running Live Production Proof on Render (Commit 013afa0)...');
  const cdpPort = 9250;
  const tmpProfile = path.join(__dirname, '../.tmp_test_profile_live_v4');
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

  async function setViewport(width, height) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width < 600
    });
  }

  async function takeScreenshot(fileName) {
    const res = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS_DIR, fileName), Buffer.from(res.data, 'base64'));
    console.log(`  📸 Saved screenshot: ${fileName}`);
  }

  // 1. Desktop 1440x900 Dark Mode Dashboard on Live Production
  console.log('\n--- 1. Live Production: Desktop Dark Mode Dashboard ---');
  await setViewport(1440, 900);
  await send('Page.navigate', { url: PROD_BASE + '/?nocache=' + Date.now() });
  await new Promise(r => setTimeout(r, 3000));
  await send('Runtime.evaluate', {
    expression: `(() => {
      const s = document.getElementById('appOpeningScreen');
      if (s) s.remove();
      if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('night');
    })()`
  });
  await new Promise(r => setTimeout(r, 800));

  const darkStyles = await send('Runtime.evaluate', {
    expression: `(() => {
      const hero = document.querySelector('.welcome-hero');
      const chip = document.querySelector('.quick-hub-btn');
      const h1 = document.querySelector('.hero-title');
      const p = document.querySelector('.hero-description');
      const sub = document.querySelector('.hero-subtitle');
      const btn = document.querySelector('.search-btn');
      return {
        pageBg: getComputedStyle(document.body).backgroundColor,
        mainCardBg: hero ? getComputedStyle(hero).backgroundColor : null,
        secondaryCardBg: chip ? getComputedStyle(chip).backgroundColor : null,
        headingColor: h1 ? getComputedStyle(h1).color : null,
        bodyTextColor: p ? getComputedStyle(p).color : null,
        secondaryTextColor: sub ? getComputedStyle(sub).color : null,
        borderColor: hero ? getComputedStyle(hero).borderColor : null,
        accentBg: btn ? getComputedStyle(btn).backgroundColor : null
      };
    })()`,
    returnByValue: true
  });
  console.log('Live Dark Mode Computed Styles:', JSON.stringify(darkStyles.result.value, null, 2));
  await takeScreenshot('live-prod-v4-dark-desktop-1440.png');

  // 2. Desktop 1440x900 Light Mode Dashboard on Live Production
  console.log('\n--- 2. Live Production: Desktop Light Mode Dashboard ---');
  await send('Runtime.evaluate', {
    expression: `if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('light');`
  });
  await new Promise(r => setTimeout(r, 600));
  await takeScreenshot('live-prod-v4-light-desktop-1440.png');

  // 3. Desktop 1440x900 Study Mode Dashboard on Live Production
  console.log('\n--- 3. Live Production: Desktop Study Mode Dashboard ---');
  await send('Runtime.evaluate', {
    expression: `if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('study');`
  });
  await new Promise(r => setTimeout(r, 600));
  await takeScreenshot('live-prod-v4-study-desktop-1440.png');

  // Switch back to Dark for remaining checks
  await send('Runtime.evaluate', {
    expression: `if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('night');`
  });
  await new Promise(r => setTimeout(r, 400));

  // 4. Mobile 390x844 Dark Mode Dashboard
  console.log('\n--- 4. Live Production: Mobile Dark Mode Dashboard ---');
  await setViewport(390, 844);
  await new Promise(r => setTimeout(r, 600));
  await takeScreenshot('live-prod-v4-dark-mobile-390.png');

  // 5. Mobile 390x844 Light Mode Dashboard
  console.log('\n--- 5. Live Production: Mobile Light Mode Dashboard ---');
  await send('Runtime.evaluate', {
    expression: `if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('light');`
  });
  await new Promise(r => setTimeout(r, 600));
  await takeScreenshot('live-prod-v4-light-mobile-390.png');

  // Switch back to Desktop 1440x900 & Dark Mode
  await setViewport(1440, 900);
  await send('Runtime.evaluate', {
    expression: `if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('night');`
  });
  await new Promise(r => setTimeout(r, 400));

  // 6. Desktop Dark Mode Study Material View
  console.log('\n--- 6. Live Production: Study Material View ---');
  await send('Runtime.evaluate', {
    expression: `if (typeof window.switchView === 'function') window.switchView('studyMaterial');`
  });
  await new Promise(r => setTimeout(r, 1200));
  await takeScreenshot('live-prod-v4-studymaterial-dark-1440.png');

  // 7. Desktop Dark Mode Question Bank View
  console.log('\n--- 7. Live Production: Question Bank View ---');
  await send('Runtime.evaluate', {
    expression: `if (typeof window.switchView === 'function') window.switchView('questionBank');`
  });
  await new Promise(r => setTimeout(r, 1200));
  await takeScreenshot('live-prod-v4-questionbank-dark-1440.png');

  // 8. Desktop Dark Mode Learning Resources Page
  console.log('\n--- 8. Live Production: Learning Resources Page ---');
  await send('Page.navigate', { url: PROD_BASE + '/resources?nocache=' + Date.now() });
  await new Promise(r => setTimeout(r, 2000));
  await send('Runtime.evaluate', {
    expression: `if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('night');`
  });
  await new Promise(r => setTimeout(r, 600));
  await takeScreenshot('live-prod-v4-resources-dark-1440.png');

  // 9. Desktop Dark Mode Western Blot Guide
  console.log('\n--- 9. Live Production: Western Blot Scientific Guide ---');
  await send('Page.navigate', { url: PROD_BASE + '/library/western-blot?nocache=' + Date.now() });
  await new Promise(r => setTimeout(r, 2000));
  await send('Runtime.evaluate', {
    expression: `if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('night');`
  });
  await new Promise(r => setTimeout(r, 600));
  await takeScreenshot('live-prod-v4-westernblot-dark-1440.png');

  console.log('\n🎉 ALL LIVE PRODUCTION SCREENSHOTS CAPTURED SUCCESSFULLY!');
  proc.kill();
  process.exit(0);
}

runLiveProof().catch(err => {
  console.error(err);
  process.exit(1);
});
