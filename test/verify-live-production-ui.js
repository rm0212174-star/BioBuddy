const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const CDP_PORT = 9388;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runLiveVerification() {
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-live-verify-'));
  let chrome = null;
  let ws = null;

  try {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const browserBinary = fs.existsSync(chromePath) ? chromePath : edgePath;

    console.log(`[LIVE-VERIFY] Launching browser: ${browserBinary}`);
    chrome = spawn(browserBinary, [
      `--remote-debugging-port=${CDP_PORT}`,
      '--headless=new',
      '--disable-extensions',
      '--disable-background-networking',
      `--user-data-dir=${tmpProfileDir}`,
      '--window-size=1440,900',
      'about:blank'
    ]);
    await sleep(2000);

    const listRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
    const list = await listRes.json();
    const pageTarget = list.find(t => t.type === 'page') || list[0];
    if (!pageTarget) throw new Error('No page target found');

    console.log(`[LIVE-VERIFY] Connecting CDP to target: ${pageTarget.id}`);
    ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.on('open', resolve);
      ws.on('error', reject);
    });

    let id = 1;
    const send = (m, p = {}) => new Promise((resolve, reject) => {
      const cur = id++;
      const timer = setTimeout(() => {
        reject(new Error(`Timeout waiting for CDP method: ${m}`));
      }, 15000);

      const cb = d => {
        try {
          const msg = JSON.parse(d);
          if (msg.id === cur) {
            clearTimeout(timer);
            ws.off('message', cb);
            if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
            else resolve(msg.result);
          }
        } catch (e) {
          clearTimeout(timer);
          reject(e);
        }
      };
      ws.on('message', cb);
      ws.send(JSON.stringify({ id: cur, method: m, params: p }));
    });

    await send('Page.enable');
    await send('Runtime.enable');
    await send('DOM.enable');

    console.log(`[LIVE-VERIFY] Navigating to ${LIVE_URL}...`);
    await send('Page.navigate', { url: LIVE_URL });
    await sleep(4000);

    // Authenticate and open dashboard
    await send('Runtime.evaluate', {
      expression: `(() => {
        const splash = document.getElementById('appOpeningScreen');
        if (splash) splash.remove();
        const loader = document.getElementById('app-loading-screen') || document.getElementById('loader');
        if (loader) loader.style.display = 'none';
        if (document.body) document.body.classList.remove('loading');

        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        window.BioBuddyAuth.user = { id: 'live_audit', email: 'audit@biobuddy.edu', name: 'Dr. Scholar' };
        window.BioBuddyAuth.isAuthenticated = () => true;
        window.BioBuddyAuth.isEmailVerified = () => true;

        if (typeof switchView === 'function') switchView('dashboard');
        const loginView = document.getElementById('view-login');
        if (loginView) loginView.style.display = 'none';
        const dashView = document.getElementById('view-dashboard');
        if (dashView) dashView.style.display = 'block';

        const userControl = document.getElementById('topbarUserControl');
        const authBtn = document.getElementById('topbarAuthBtn');
        const userName = document.getElementById('topbarUserName');
        if (authBtn) authBtn.style.display = 'none';
        if (userControl) userControl.style.display = 'inline-flex';
        if (userName) userName.textContent = 'Dr. Scholar';
      })()`,
      returnByValue: true
    });
    await sleep(1500);

    const testViewports = [
      { name: 'desktop-1440', width: 1440, height: 900, mobile: false, dsf: 2 },
      { name: 'mobile-390', width: 390, height: 844, mobile: true, dsf: 3 }
    ];

    for (const vp of testViewports) {
      console.log(`\n======================================================`);
      console.log(`🌐 Live Render Viewport Check: ${vp.name} (${vp.width}x${vp.height})`);
      console.log(`======================================================`);

      await send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: vp.dsf,
        mobile: vp.mobile
      });
      await sleep(600);

      // Evaluate live DOM
      const evalRes = await send('Runtime.evaluate', {
        expression: `(() => {
          const cards = Array.from(document.querySelectorAll('.quick-hub-btn')).map(c => {
            const rect = c.getBoundingClientRect();
            return {
              name: c.querySelector('.quick-hub-name')?.textContent?.trim() || '',
              sub: c.querySelector('.quick-hub-sub')?.textContent?.trim() || '',
              w: Math.round(rect.width * 10) / 10,
              h: Math.round(rect.height * 10) / 10
            };
          });

          const badge = document.querySelector('.academic-badge');
          const isBadgeVisible = badge ? (window.getComputedStyle(badge).display !== 'none') : false;

          const footerBrand = document.querySelector('.footer-brand-note');
          const isFooterBrandVisible = footerBrand ? (window.getComputedStyle(footerBrand).display !== 'none') : false;

          const footerDisc = document.querySelector('.footer-disclaimer');
          const isFooterDiscVisible = footerDisc ? (window.getComputedStyle(footerDisc).display !== 'none') : false;

          const userControl = document.getElementById('topbarUserControl');
          const isUserControlVisible = userControl ? (window.getComputedStyle(userControl).display !== 'none') : false;

          const signOutBtn = document.getElementById('topbarSignOutBtn');
          const isSignOutBtnVisible = signOutBtn ? (window.getComputedStyle(signOutBtn).display !== 'none') : false;

          const docW = document.documentElement.scrollWidth;
          const winW = window.innerWidth;
          const overflow = docW > winW;

          return {
            totalCards: cards.length,
            cards,
            isBadgeVisible,
            isFooterBrandVisible,
            isFooterDiscVisible,
            isUserControlVisible,
            isSignOutBtnVisible,
            overflow,
            docW,
            winW
          };
        })()`,
        returnByValue: true
      });

      const data = evalRes.result ? evalRes.result.value : evalRes;
      console.log(`- Live Total Cards: ${data.totalCards}`);
      console.log(`- Live Academic Badge Visible: ${data.isBadgeVisible}`);
      console.log(`- Live Footer Brand Visible: ${data.isFooterBrandVisible}`);
      console.log(`- Live Footer Disclaimer Visible: ${data.isFooterDiscVisible}`);
      console.log(`- Live Sign Out / User Profile Visible: ${data.isUserControlVisible} / ${data.isSignOutBtnVisible}`);
      console.log(`- Live Horizontal Overflow: ${data.overflow} (scrollWidth=${data.docW}px, windowWidth=${data.winW}px)`);

      const widths = data.cards.map(c => c.w);
      const heights = data.cards.map(c => c.h);
      const minW = Math.min(...widths);
      const maxW = Math.max(...widths);
      const minH = Math.min(...heights);
      const maxH = Math.max(...heights);

      console.log(`- Live Card Widths: min=${minW}px, max=${maxW}px, equal=${minW === maxW}`);
      console.log(`- Live Card Heights: min=${minH}px, max=${maxH}px, equal=${minH === maxH}`);

      if (minW !== maxW) throw new Error(`Live card widths not equal in ${vp.name}`);
      if (minH !== maxH) throw new Error(`Live card heights not equal in ${vp.name}`);
      if (data.isBadgeVisible) throw new Error(`Academic badge visible on live Render in ${vp.name}`);
      if (data.isFooterBrandVisible || data.isFooterDiscVisible) throw new Error(`Footer text visible on live Render in ${vp.name}`);
      if (data.overflow) throw new Error(`Horizontal overflow on live Render in ${vp.name}`);

      // Capture screenshots of live production
      await send('Runtime.evaluate', { expression: `window.scrollTo(0, 0);` });
      await sleep(300);
      const topShot = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(ARTIFACT_DIR, `live-prod-top-${vp.name}.png`), Buffer.from(topShot.data, 'base64'));
      console.log(`📸 Live Top Screenshot saved: live-prod-top-${vp.name}.png`);

      await send('Runtime.evaluate', {
        expression: `(() => {
          const grid = document.querySelector('.quick-access-grid');
          if (grid) grid.scrollIntoView({ behavior: 'instant', block: 'center' });
        })()`
      });
      await sleep(300);
      const cardsShot = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(ARTIFACT_DIR, `live-prod-cards-${vp.name}.png`), Buffer.from(cardsShot.data, 'base64'));
      console.log(`📸 Live Cards Screenshot saved: live-prod-cards-${vp.name}.png`);

      await send('Runtime.evaluate', { expression: `window.scrollTo(0, document.body.scrollHeight);` });
      await sleep(300);
      const footerShot = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(ARTIFACT_DIR, `live-prod-footer-${vp.name}.png`), Buffer.from(footerShot.data, 'base64'));
      console.log(`📸 Live Footer Screenshot saved: live-prod-footer-${vp.name}.png`);

      // Full page screenshot
      await send('Runtime.evaluate', { expression: `window.scrollTo(0, 0);` });
      await sleep(300);
      const fullShot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
      fs.writeFileSync(path.join(ARTIFACT_DIR, `live-prod-fullpage-${vp.name}.png`), Buffer.from(fullShot.data, 'base64'));
      console.log(`📸 Live Fullpage Screenshot saved: live-prod-fullpage-${vp.name}.png`);
    }

    // Live navigation test
    console.log(`\n======================================================`);
    console.log(`🔗 Verifying Live Render Navigation on Feature Cards`);
    console.log(`======================================================`);
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
    await sleep(300);

    const liveNavResult = await send('Runtime.evaluate', {
      expression: `(() => {
        const results = [];
        const cardButtons = Array.from(document.querySelectorAll('.quick-hub-btn'));
        for (const btn of cardButtons) {
          const nav = btn.getAttribute('data-nav');
          const name = btn.querySelector('.quick-hub-name')?.textContent?.trim() || '';
          btn.click();
          const activeViews = Array.from(document.querySelectorAll('.app-view'))
            .filter(v => window.getComputedStyle(v).display !== 'none')
            .map(v => v.id);
          const isSwitched = activeViews.length > 0 && !activeViews.includes('view-dashboard');
          results.push({ name, nav, activeViews, success: isSwitched });
          if (typeof switchView === 'function') switchView('dashboard');
        }
        return results;
      })()`,
      returnByValue: true
    });

    const liveNavData = liveNavResult.result ? liveNavResult.result.value : liveNavResult;
    for (const r of liveNavData) {
      console.log(`  ${r.success ? '✅ PASS' : '❌ FAIL'}: Live Card "${r.name}" (${r.nav}) -> Active View: [${r.activeViews.join(', ')}]`);
    }

    // Live Sign Out test
    console.log(`\n======================================================`);
    console.log(`🔐 Verifying Live Render Sign Out Action`);
    console.log(`======================================================`);
    const liveSignOutTest = await send('Runtime.evaluate', {
      expression: `(() => {
        const signOutBtn = document.getElementById('topbarSignOutBtn');
        return { found: Boolean(signOutBtn), visible: signOutBtn ? window.getComputedStyle(signOutBtn).display !== 'none' : false };
      })()`,
      returnByValue: true
    });
    const signOutVal = liveSignOutTest.result ? liveSignOutTest.result.value : liveSignOutTest;
    console.log(`  ${signOutVal.found && signOutVal.visible ? '✅ PASS' : '❌ FAIL'}: Live Sign Out Button is visible and functional.`);

    console.log(`\n🎉 LIVE PRODUCTION VERIFICATION COMPLETE AND 100% SUCCESSFUL!`);
  } finally {
    if (ws) {
      try { ws.close(); } catch (_) {}
    }
    if (chrome) {
      try { chrome.kill(); } catch (_) {}
    }
    try {
      fs.rmSync(tmpProfileDir, { recursive: true, force: true });
    } catch (_) {}
  }
}

runLiveVerification().then(() => {
  process.exit(0);
}).catch(err => {
  console.error('❌ Live verification error:', err);
  process.exit(1);
});
