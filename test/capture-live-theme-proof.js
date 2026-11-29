const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(edgePath) ? edgePath : chromePath;

const PROD_BASE = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACTS_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

async function capture() {
  console.log('🚀 Running Live Production Theme Verification on Render...');
  const cdpPort = 9235;
  const tmpProfile = path.join(__dirname, '../.tmp_test_profile_live_theme');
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

  async function takeScreenshot(filePath) {
    const res = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(filePath, Buffer.from(res.data, 'base64'));
    console.log(`  📸 Screenshot saved: ${path.basename(filePath)}`);
  }

  // 1. Desktop 1440x900 - Light Mode Dashboard
  console.log('\n--- Live Production: Desktop Light Mode Dashboard ---');
  await setViewport(1440, 900);
  await send('Page.navigate', { url: PROD_BASE + '/?t=' + Date.now() });
  await new Promise(r => setTimeout(r, 2500));
  await send('Runtime.evaluate', {
    expression: `(() => {
      const s = document.getElementById('appOpeningScreen');
      if (s) s.remove();
      if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('light');
    })()`
  });
  await new Promise(r => setTimeout(r, 600));
  await takeScreenshot(path.join(ARTIFACTS_DIR, 'live-prod-theme-light-desktop-1440.png'));

  // 2. Desktop 1440x900 - Study Mode Dashboard
  console.log('\n--- Live Production: Desktop Study Mode Dashboard ---');
  await send('Runtime.evaluate', {
    expression: `(() => {
      if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('study');
    })()`
  });
  await new Promise(r => setTimeout(r, 600));
  await takeScreenshot(path.join(ARTIFACTS_DIR, 'live-prod-theme-study-desktop-1440.png'));

  // 3. Desktop 1440x900 - Dark Mode Dashboard
  console.log('\n--- Live Production: Desktop Dark Mode Dashboard ---');
  await send('Runtime.evaluate', {
    expression: `(() => {
      if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('night');
    })()`
  });
  await new Promise(r => setTimeout(r, 600));
  await takeScreenshot(path.join(ARTIFACTS_DIR, 'live-prod-theme-dark-desktop-1440.png'));

  // 4. Desktop 1440x900 - Dark Mode Study Material
  console.log('\n--- Live Production: Desktop Dark Mode Study Material ---');
  await send('Runtime.evaluate', {
    expression: `(() => {
      if (typeof window.switchView === 'function') window.switchView('studyMaterial');
    })()`
  });
  await new Promise(r => setTimeout(r, 1000));
  await takeScreenshot(path.join(ARTIFACTS_DIR, 'live-prod-studymaterial-dark-desktop-1440.png'));

  // 5. Mobile 390x844 - Dark Mode Dashboard
  console.log('\n--- Live Production: Mobile Dark Mode Dashboard ---');
  await setViewport(390, 844);
  await send('Runtime.evaluate', {
    expression: `(() => {
      if (typeof window.switchView === 'function') window.switchView('dashboard');
    })()`
  });
  await new Promise(r => setTimeout(r, 600));
  await takeScreenshot(path.join(ARTIFACTS_DIR, 'live-prod-theme-dark-mobile-390.png'));

  // 6. Mobile 390x844 - Light Mode Dashboard
  console.log('\n--- Live Production: Mobile Light Mode Dashboard ---');
  await send('Runtime.evaluate', {
    expression: `(() => {
      if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('light');
    })()`
  });
  await new Promise(r => setTimeout(r, 600));
  await takeScreenshot(path.join(ARTIFACTS_DIR, 'live-prod-theme-light-mobile-390.png'));

  // 7. Desktop 1440x900 - About BioBuddy in Study Mode
  console.log('\n--- Live Production: Desktop About Page in Study Mode ---');
  await setViewport(1440, 900);
  await send('Page.navigate', { url: PROD_BASE + '/about?t=' + Date.now() });
  await new Promise(r => setTimeout(r, 1500));
  await send('Runtime.evaluate', {
    expression: `(() => {
      if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('study');
    })()`
  });
  await new Promise(r => setTimeout(r, 600));
  await takeScreenshot(path.join(ARTIFACTS_DIR, 'live-prod-about-study-desktop-1440.png'));

  // 8. Desktop 1440x900 - Learning Resources in Dark Mode
  console.log('\n--- Live Production: Desktop Resources Page in Dark Mode ---');
  await send('Page.navigate', { url: PROD_BASE + '/resources?t=' + Date.now() });
  await new Promise(r => setTimeout(r, 1500));
  await send('Runtime.evaluate', {
    expression: `(() => {
      if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('night');
    })()`
  });
  await new Promise(r => setTimeout(r, 600));
  await takeScreenshot(path.join(ARTIFACTS_DIR, 'live-prod-resources-dark-desktop-1440.png'));

  // 9. Desktop 1440x900 - Learning Library (Western Blot) in Dark Mode
  console.log('\n--- Live Production: Desktop Western Blot Article in Dark Mode ---');
  await send('Page.navigate', { url: PROD_BASE + '/library/western-blot?t=' + Date.now() });
  await new Promise(r => setTimeout(r, 1500));
  await send('Runtime.evaluate', {
    expression: `(() => {
      if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('night');
    })()`
  });
  await new Promise(r => setTimeout(r, 600));
  await takeScreenshot(path.join(ARTIFACTS_DIR, 'live-prod-westernblot-dark-desktop-1440.png'));

  console.log('\n🎉 ALL LIVE PRODUCTION SCREENSHOTS CAPTURED SUCCESSFULLY!');
  proc.kill();
  process.exit(0);
}

capture().catch(err => {
  console.error(err);
  process.exit(1);
});
