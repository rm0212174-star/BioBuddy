const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(edgePath) ? edgePath : chromePath;

const ARTIFACTS_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_BASE = 'https://biobuddy-2wq3.onrender.com';

async function verifyLiveBackAndTheme() {
  console.log('🚀 Starting Comprehensive Live Production Verification...');
  const cdpPort = 9270;
  const tmpProfile = path.join(__dirname, '../.tmp_test_profile_live_back');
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

  // 1. Desktop 1440x900 on live /resources
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });

  console.log('\n--- 1. Live /resources True Black Inspection ---');
  await send('Page.navigate', { url: `${LIVE_BASE}/resources?t=${Date.now()}` });
  await new Promise(r => setTimeout(r, 3500));

  await send('Runtime.evaluate', {
    expression: `if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('night'); else document.documentElement.setAttribute('data-theme', 'night');`
  });
  await new Promise(r => setTimeout(r, 800));

  const resMetrics = await send('Runtime.evaluate', {
    expression: `(() => {
      const body = document.body;
      const header = document.querySelector('.resources-topbar');
      const card = document.querySelector('.resources-card');
      const banner = document.querySelector('.library-featured-banner');
      const title = document.querySelector('.page-title');
      const bannerTitle = document.querySelector('.library-featured-banner h3');
      const lead = document.querySelector('.page-lead');
      const backBtn = document.getElementById('btnBackToBioBuddy');
      const guidePill = document.querySelector('.featured-guide-pill');

      return {
        bodyBg: getComputedStyle(body).backgroundColor,
        headerBg: header ? getComputedStyle(header).backgroundColor : null,
        cardBg: card ? getComputedStyle(card).backgroundColor : null,
        bannerBg: banner ? getComputedStyle(banner).backgroundColor : null,
        titleColor: title ? getComputedStyle(title).color : null,
        bannerTitleColor: bannerTitle ? getComputedStyle(bannerTitle).color : null,
        leadColor: lead ? getComputedStyle(lead).color : null,
        backBtn: {
          exists: Boolean(backBtn),
          href: backBtn ? backBtn.getAttribute('href') : null,
          bg: backBtn ? getComputedStyle(backBtn).backgroundColor : null,
          border: backBtn ? getComputedStyle(backBtn).borderColor : null,
          color: backBtn ? getComputedStyle(backBtn).color : null
        },
        guidePill: {
          bg: guidePill ? getComputedStyle(guidePill).backgroundColor : null,
          color: guidePill ? getComputedStyle(guidePill).color : null
        }
      };
    })()`,
    returnByValue: true
  });
  console.log('LIVE Resources Metrics:', JSON.stringify(resMetrics.result.value, null, 2));

  let ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-resources-true-black-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved live-prod-resources-true-black-1440.png');

  // 2. Mobile (390x844) on live /resources
  console.log('\n--- 2. Live Mobile (390x844) on /resources ---');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await new Promise(r => setTimeout(r, 600));
  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-resources-true-black-mobile-390.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved live-prod-resources-true-black-mobile-390.png');

  // Restore Desktop Viewport
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });

  // 3. Test Back to BioBuddy click on Live Production
  console.log('\n--- 3. Testing Click on Back to BioBuddy on Live Site ---');
  await send('Runtime.evaluate', {
    expression: `(() => {
      const btn = document.getElementById('btnBackToBioBuddy');
      btn.click();
    })()`
  });

  // Wait for live navigation and dashboard rendering
  await new Promise(r => setTimeout(r, 3500));

  const dashMetrics = await send('Runtime.evaluate', {
    expression: `(() => {
      const s = document.getElementById('appOpeningScreen');
      if (s) s.remove();
      const currentUrl = window.location.href;
      const pathname = window.location.pathname;
      const hash = window.location.hash;
      const dashView = document.getElementById('view-dashboard');
      const isVisible = dashView ? getComputedStyle(dashView).display !== 'none' : false;
      const heroTitle = document.querySelector('.hero-title');
      const bodyBg = getComputedStyle(document.body).backgroundColor;

      return {
        currentUrl,
        pathname,
        hash,
        dashViewVisible: isVisible,
        heroTitleText: heroTitle ? heroTitle.textContent.trim() : null,
        bodyBg
      };
    })()`,
    returnByValue: true
  });
  console.log('LIVE Dashboard Navigation Metrics:', JSON.stringify(dashMetrics.result.value, null, 2));

  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-navigated-dashboard-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved live-prod-navigated-dashboard-1440.png');

  // Assertions for live production
  const dVal = dashMetrics.result.value;
  assert.ok(
    dVal.pathname.includes('/dashboard') || dVal.hash.includes('dashboard') || dVal.currentUrl.includes('dashboard'),
    'Live URL must reflect dashboard route'
  );
  assert.strictEqual(dVal.dashViewVisible, true, 'Dashboard view must be visible after Back click on live production');
  console.log('✅ LIVE PRODUCTION VERIFICATION SUCCESSFUL: Back to BioBuddy button navigated cleanly to Dashboard!');

  proc.kill();
}

verifyLiveBackAndTheme().catch(err => {
  console.error('❌ Live Verification Failed:', err);
  process.exit(1);
});
