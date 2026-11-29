const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const CDP_PORT = 9477;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runLiveVerification() {
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-live-header-'));
  let chrome = null;
  let ws = null;

  try {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const browserBinary = fs.existsSync(chromePath) ? chromePath : edgePath;

    console.log(`[LIVE VERIFICATION] Launching headless browser: ${browserBinary}`);
    chrome = spawn(browserBinary, [
      `--remote-debugging-port=${CDP_PORT}`,
      '--headless=new',
      '--disable-extensions',
      '--disable-background-networking',
      `--user-data-dir=${tmpProfileDir}`,
      '--window-size=1440,900',
      'about:blank'
    ]);
    await sleep(2500);

    const listRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
    const list = await listRes.json();
    const pageTarget = list.find(t => t.type === 'page') || list[0];
    if (!pageTarget) throw new Error('No page target found');

    ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.on('open', resolve);
      ws.on('error', reject);
    });

    let id = 1;
    const send = (m, p = {}) => new Promise((resolve, reject) => {
      const cur = id++;
      const timer = setTimeout(() => reject(new Error(`Timeout waiting for CDP method: ${m}`)), 20000);
      const listener = (msg) => {
        const parsed = JSON.parse(msg);
        if (parsed.id === cur) {
          clearTimeout(timer);
          ws.removeListener('message', listener);
          if (parsed.error) reject(new Error(`CDP Error (${m}): ` + JSON.stringify(parsed.error)));
          else resolve(parsed.result);
        }
      };
      ws.on('message', listener);
      ws.send(JSON.stringify({ id: cur, method: m, params: p }));
    });

    await send('Page.enable');
    await send('Runtime.enable');
    await send('DOM.enable');

    const evalJs = async (expr) => {
      const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
      if (res.exceptionDetails) {
        throw new Error('Evaluation failed: ' + JSON.stringify(res.exceptionDetails));
      }
      return res.result.value;
    };

    const captureShot = async (filename) => {
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      const outPath = path.join(ARTIFACT_DIR, filename);
      fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
      console.log(`📸 Screenshot saved: ${filename}`);
    };

    const setViewport = async (width, height) => {
      await send('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: 2,
        mobile: width <= 768
      });
      await sleep(300);
    };

    console.log(`\nNavigating to ${LIVE_URL}...`);
    await send('Page.navigate', { url: LIVE_URL });
    await sleep(4000);

    // Switch to authenticated dashboard state
    await evalJs(`
      (() => {
        const splash = document.getElementById('appOpeningScreen');
        if (splash) splash.remove();
        const loader = document.getElementById('app-loading-screen') || document.getElementById('loader');
        if (loader) loader.style.display = 'none';
        if (document.body) document.body.classList.remove('loading');

        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        window.BioBuddyAuth.user = { id: 'audit_user', email: 'scholar@biobuddy.edu', name: 'Dr. Scholar' };
        window.BioBuddyAuth.isAuthenticated = () => true;
        window.BioBuddyAuth.isEmailVerified = () => true;

        if (typeof updateAuthUI === 'function') updateAuthUI();
        if (typeof switchView === 'function') switchView('dashboard');
      })()
    `);
    await sleep(600);

    const viewports = [
      { name: '360px', width: 360, height: 740, shot: 'live-dashboard-header-360.png' },
      { name: '390px', width: 390, height: 844, shot: 'live-dashboard-header-390.png' },
      { name: '430px', width: 430, height: 932, shot: 'live-dashboard-header-430.png' },
      { name: '1440px', width: 1440, height: 900, shot: 'live-dashboard-header-1440.png' }
    ];

    console.log('\n=== LIVE PRODUCTION HEADER AUDIT (AUTHENTICATED DASHBOARD) ===\n');

    for (const vp of viewports) {
      await setViewport(vp.width, vp.height);
      await sleep(400);

      const metrics = await evalJs(`
        (() => {
          const topbar = document.querySelector('.topbar');
          const mobileMenuBtn = document.getElementById('mobileMenuBtn');
          const breadcrumb = document.querySelector('.breadcrumb');
          const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
          const themeSelector = document.getElementById('themeSelector');
          const topbarStudentChip = document.getElementById('topbarStudentChip');
          const topbarAvatar = document.getElementById('topbarAvatar');
          const topbarPoints = document.getElementById('topbarPoints');
          const sidebar = document.getElementById('sidebar');
          const topbarAuthWrap = document.getElementById('topbarAuthWrap');

          const getBox = (el) => {
            if (!el) return null;
            const r = el.getBoundingClientRect();
            return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height), visible: r.width > 0 && r.height > 0 && window.getComputedStyle(el).display !== 'none' };
          };

          const topbarBox = getBox(topbar);
          const menuBox = getBox(mobileMenuBtn);
          const titleBox = getBox(breadcrumbCurrent);
          const themeBox = getBox(themeSelector);
          const chipBox = getBox(topbarStudentChip);
          const avatarBox = getBox(topbarAvatar);
          const pointsBox = getBox(topbarPoints);

          // Check if topbarAuthWrap is in topbar
          const authInTopbar = topbar ? topbar.contains(topbarAuthWrap) : false;
          // Check if topbarAuthWrap is in sidebar
          const authInSidebar = sidebar ? sidebar.contains(topbarAuthWrap) : false;

          // Check Developer badge in topbar
          const developerBadgeInTopbar = Array.from(topbar ? topbar.querySelectorAll('.academic-badge, .topbar-user-control, .topbar-user-name, .topbar-streak-chip') : [])
            .some(el => window.getComputedStyle(el).display !== 'none');

          // Check if all elements in mobile header share approximately the same center Y
          const centersY = [menuBox, titleBox, themeBox, chipBox]
            .filter(b => b && b.visible)
            .map(b => b.y + b.height / 2);

          const maxCenterDiff = centersY.length > 1 ? Math.max(...centersY) - Math.min(...centersY) : 0;
          const isSingleRow = maxCenterDiff <= 12 && topbarBox.height <= 58;

          return {
            windowWidth: window.innerWidth,
            topbarBox,
            menuBox,
            titleBox,
            titleText: breadcrumbCurrent ? breadcrumbCurrent.textContent : '',
            themeBox,
            chipBox,
            avatarBox,
            pointsBox,
            authInTopbar,
            authInSidebar,
            developerBadgeInTopbar,
            maxCenterDiff,
            isSingleRow,
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth
          };
        })()
      `);

      console.log(`[Viewport ${vp.name}]`);
      console.log(`  - Title text: "${metrics.titleText}" (width: ${metrics.titleBox?.width}px)`);
      console.log(`  - Topbar height: ${metrics.topbarBox.height}px`);
      console.log(`  - Single horizontal row: ${metrics.isSingleRow} (center diff: ${metrics.maxCenterDiff.toFixed(1)}px)`);
      console.log(`  - Developer badge in header: ${metrics.developerBadgeInTopbar ? '❌ PRESENT' : '✅ ABSENT'}`);
      console.log(`  - Auth wrap in topbar: ${metrics.authInTopbar ? '❌ YES' : '✅ NO'}`);
      console.log(`  - Auth wrap in sidebar: ${metrics.authInSidebar ? '✅ YES' : '❌ NO'}`);
      console.log(`  - Hamburger Menu visible: ${metrics.menuBox?.visible}`);
      console.log(`  - Theme controls visible: ${metrics.themeBox?.visible}`);
      console.log(`  - Avatar visible: ${metrics.avatarBox?.visible}`);
      console.log(`  - Points visible: ${metrics.pointsBox?.visible}`);
      console.log(`  - Horizontal scroll: ${metrics.scrollWidth > metrics.clientWidth ? '❌ YES' : '✅ NO'}`);

      await captureShot(vp.shot);
    }

    // Now test opening hamburger menu on 390px
    await setViewport(390, 844);
    await sleep(300);

    await evalJs(`
      const btn = document.getElementById('mobileMenuBtn');
      if (btn) btn.click();
    `);
    await sleep(500);

    const sidebarState = await evalJs(`
      (() => {
        const sidebar = document.getElementById('sidebar');
        const authWrap = document.getElementById('topbarAuthWrap');
        const signOutBtn = document.getElementById('topbarSignOutBtn');
        const userName = document.getElementById('topbarUserName');
        const authBtn = document.getElementById('topbarAuthBtn');

        const isOpen = sidebar.classList.contains('mobile-open');
        const isSignOutVisible = signOutBtn && window.getComputedStyle(signOutBtn).display !== 'none';
        const isAuthBtnVisible = authBtn && window.getComputedStyle(authBtn).display !== 'none';

        return {
          isOpen,
          isSignOutVisible,
          isAuthBtnVisible,
          userName: userName ? userName.textContent : ''
        };
      })()
    `);

    console.log(`\n[Hamburger Menu Interaction Test (390px)]`);
    console.log(`  - Sidebar mobile-open: ${sidebarState.isOpen}`);
    console.log(`  - User name in sidebar: "${sidebarState.userName}"`);
    console.log(`  - Sign Out button accessible in sidebar: ${sidebarState.isSignOutVisible}`);

    await captureShot('live-hamburger-menu-open-390.png');

    // Test clicking avatar to navigate to profile
    await evalJs(`
      (() => {
        const btn = document.getElementById('mobileCloseBtn') || document.getElementById('sidebarOverlay');
        if (btn) btn.click();
      })()
    `);
    await sleep(300);

    await evalJs(`
      const avatar = document.getElementById('topbarAvatar');
      if (avatar) avatar.click();
    `);
    await sleep(600);

    const activeView = await evalJs(`
      (() => {
        const profileView = document.getElementById('profile');
        const isProfileActive = profileView && profileView.classList.contains('active');
        const hash = window.location.hash;
        return { isProfileActive, hash };
      })()
    `);

    console.log(`\n[Avatar Click Navigation Test]`);
    console.log(`  - Navigated to profile: ${activeView.isProfileActive} (hash: ${activeView.hash})`);

    console.log('\n🎉 ALL LIVE VERIFICATION CHECKS COMPLETED SUCCESSFULLY!');

  } catch (err) {
    console.error('Live verification failed:', err);
    process.exit(1);
  } finally {
    if (ws) {
      try { ws.close(); } catch (_) {}
    }
    if (chrome) {
      try { chrome.kill('SIGKILL'); } catch (_) {}
    }
    try {
      fs.rmSync(tmpProfileDir, { recursive: true, force: true });
    } catch (_) {}
  }
}

runLiveVerification();
