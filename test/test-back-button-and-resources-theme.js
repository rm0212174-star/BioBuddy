const { server } = require('../server.js');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(edgePath) ? edgePath : chromePath;

const ARTIFACTS_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

async function testBackButtonAndResourcesTheme() {
  console.log('🧪 Starting Local Back Button & Resources Theme Audit...');
  const port = 4018;
  await new Promise(r => server.listen(port, '0.0.0.0', r));
  const cdpPort = 9265;
  const tmpProfile = path.join(__dirname, '../.tmp_test_profile_back_btn');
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

  // Set desktop viewport
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });

  // Step 1: Navigate directly to /resources
  console.log('\n--- Step 1: Navigating to /resources ---');
  await send('Page.navigate', { url: `http://127.0.0.1:${port}/resources` });
  await new Promise(r => setTimeout(r, 2000));

  // Set theme to night
  await send('Runtime.evaluate', {
    expression: `if (window.BioBuddyTheme) window.BioBuddyTheme.setTheme('night'); else document.documentElement.setAttribute('data-theme', 'night');`
  });
  await new Promise(r => setTimeout(r, 500));

  // Verify computed styles on /resources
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
  console.log('Resources True Black Metrics:', JSON.stringify(resMetrics.result.value, null, 2));

  let ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-resources-true-black-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved local-proof-resources-true-black-1440.png');

  // Assertions on Resources Page
  const val = resMetrics.result.value;
  assert.strictEqual(val.bodyBg, 'rgb(5, 5, 5)', 'Body canvas must be #050505');
  assert.strictEqual(val.cardBg, 'rgb(20, 20, 20)', 'Resources card must be #141414');
  assert.strictEqual(val.titleColor, 'rgb(255, 255, 255)', 'Main title must be pure white #FFFFFF');
  assert.strictEqual(val.bannerTitleColor, 'rgb(255, 255, 255)', 'Treatises heading must be pure white #FFFFFF');
  assert.strictEqual(val.leadColor, 'rgb(245, 245, 245)', 'Lead paragraph text must be #F5F5F5');
  assert.ok(val.backBtn.exists, 'Back button must exist');
  assert.strictEqual(val.backBtn.href, '/dashboard', 'Back button href must be /dashboard');
  console.log('✅ Resources page styles & Back button attributes verified!');

  // Step 2: Click "Back to BioBuddy" button and verify navigation to dashboard
  console.log('\n--- Step 2: Clicking Back to BioBuddy button ---');
  await send('Runtime.evaluate', {
    expression: `(() => {
      const btn = document.getElementById('btnBackToBioBuddy');
      btn.click();
    })()`
  });

  // Wait for navigation and dashboard initialization
  await new Promise(r => setTimeout(r, 2500));

  // Verify destination URL and Dashboard view state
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

      return {
        currentUrl,
        pathname,
        hash,
        dashViewVisible: isVisible,
        heroTitleText: heroTitle ? heroTitle.textContent.trim() : null
      };
    })()`,
    returnByValue: true
  });
  console.log('Dashboard Navigation Result:', JSON.stringify(dashMetrics.result.value, null, 2));

  ss = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'local-proof-navigated-dashboard-1440.png'), Buffer.from(ss.data, 'base64'));
  console.log('Saved local-proof-navigated-dashboard-1440.png');

  const dashVal = dashMetrics.result.value;
  assert.ok(
    dashVal.pathname.includes('/dashboard') || dashVal.hash.includes('dashboard') || dashVal.currentUrl.includes('dashboard'),
    'URL must reflect dashboard route'
  );
  assert.strictEqual(dashVal.dashViewVisible, true, 'Dashboard view must be visible after click');
  assert.ok(dashVal.heroTitleText && dashVal.heroTitleText.includes('BioBuddy'), 'Hero title must be present');
  console.log('✅ Back to BioBuddy button successfully navigated to Dashboard!');

  proc.kill();
  server.close();
  console.log('🎉 All Local Back Button & Resources Theme Tests Passed!');
}

testBackButtonAndResourcesTheme().catch(err => {
  console.error('❌ Test Failed:', err);
  process.exit(1);
});
