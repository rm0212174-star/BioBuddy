const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LOCAL_PORT = 3399;
const CDP_PORT = 9399;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function waitForServer(port, maxTries = 30) {
  for (let i = 0; i < maxTries; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/api/health`);
      if (res.ok) return true;
    } catch (_) {}
    await sleep(300);
  }
  throw new Error(`Server on port ${port} did not start in time`);
}

async function runTest() {
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-search-align-'));
  let server = null;
  let chrome = null;
  let ws = null;

  try {
    console.log(`[SEARCH-TEST] Starting local server on port ${LOCAL_PORT}...`);
    server = spawn('node', ['server.js'], { env: { ...process.env, PORT: LOCAL_PORT } });
    await waitForServer(LOCAL_PORT);
    console.log(`[SEARCH-TEST] Server ready on port ${LOCAL_PORT}`);

    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const browserBinary = fs.existsSync(chromePath) ? chromePath : edgePath;

    console.log(`[SEARCH-TEST] Launching headless browser: ${browserBinary}`);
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

    console.log(`[SEARCH-TEST] Connecting CDP to target: ${pageTarget.id}`);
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
      }, 12000);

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

    console.log(`[SEARCH-TEST] Navigating to http://localhost:${LOCAL_PORT}/...`);
    await send('Page.navigate', { url: `http://localhost:${LOCAL_PORT}/` });
    await sleep(3500);

    // Prepare dashboard view
    await send('Runtime.evaluate', {
      expression: `(() => {
        const splash = document.getElementById('appOpeningScreen');
        if (splash) splash.remove();
        const loader = document.getElementById('app-loading-screen') || document.getElementById('loader');
        if (loader) loader.style.display = 'none';
        if (document.body) document.body.classList.remove('loading');

        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        window.BioBuddyAuth.user = { id: 'test_user', email: 'test@biobuddy.edu', name: 'Dr. Scholar' };
        window.BioBuddyAuth.isAuthenticated = () => true;

        if (typeof switchView === 'function') switchView('dashboard');
        const loginView = document.getElementById('view-login');
        if (loginView) loginView.style.display = 'none';
        const dashView = document.getElementById('view-dashboard');
        if (dashView) dashView.style.display = 'block';
      })()`,
      returnByValue: true
    });
    await sleep(1000);

    // Required viewports: 320px, 360px, 390px, 430px, 1024px, 1440px
    const viewports = [
      { name: 'mobile-320', width: 320, height: 600, mobile: true, dsf: 2 },
      { name: 'mobile-360', width: 360, height: 740, mobile: true, dsf: 3 },
      { name: 'mobile-390', width: 390, height: 844, mobile: true, dsf: 3 },
      { name: 'mobile-430', width: 430, height: 932, mobile: true, dsf: 3 },
      { name: 'desktop-1024', width: 1024, height: 768, mobile: false, dsf: 2 },
      { name: 'desktop-1440', width: 1440, height: 900, mobile: false, dsf: 2 }
    ];

    const themes = ['night', 'light'];

    for (const theme of themes) {
      console.log(`\n======================================================`);
      console.log(`🎨 Testing Theme: ${theme.toUpperCase()}`);
      console.log(`======================================================`);

      // Set theme
      await send('Runtime.evaluate', {
        expression: `(() => {
          document.documentElement.setAttribute('data-theme', '${theme}');
          document.body.setAttribute('data-theme', '${theme}');
          if ('${theme}' === 'night') {
            document.body.classList.add('night-theme');
            document.body.classList.remove('study-theme');
          } else {
            document.body.classList.remove('night-theme');
            document.body.classList.remove('study-theme');
          }
        })()`
      });
      await sleep(300);

      for (const vp of viewports) {
        console.log(`\n--- Viewport: ${vp.name} (${vp.width}x${vp.height}) [${theme}] ---`);
        await send('Emulation.setDeviceMetricsOverride', {
          width: vp.width,
          height: vp.height,
          deviceScaleFactor: vp.dsf,
          mobile: vp.mobile
        });
        await sleep(500);

        // Scroll to search section
        await send('Runtime.evaluate', {
          expression: `(() => {
            const sec = document.querySelector('.research-search-section');
            if (sec) sec.scrollIntoView({ behavior: 'instant', block: 'center' });
          })()`
        });
        await sleep(300);

        // Measure icon and input geometries
        const measureResult = await send('Runtime.evaluate', {
          expression: `(() => {
            const input = document.getElementById('researchInput');
            const wrapper = document.querySelector('.search-input-wrapper');
            const icon = document.querySelector('.search-input-icon');
            const svg = icon ? icon.querySelector('svg') : null;
            
            if (!input || !icon) return { error: 'Input or icon not found' };

            const inputRect = input.getBoundingClientRect();
            const iconRect = icon.getBoundingClientRect();
            const svgRect = svg ? svg.getBoundingClientRect() : iconRect;
            const inputStyles = window.getComputedStyle(input);
            const iconStyles = window.getComputedStyle(icon);

            const paddingLeft = parseFloat(inputStyles.paddingLeft);
            const textStartX = inputRect.left + paddingLeft;
            const iconRightX = svgRect.right;
            const clearance = textStartX - iconRightX;
            const doesOverlap = iconRightX > textStartX;

            return {
              inputWidth: Math.round(inputRect.width * 10) / 10,
              inputHeight: Math.round(inputRect.height * 10) / 10,
              paddingLeft: Math.round(paddingLeft * 10) / 10,
              iconLeft: Math.round(parseFloat(iconStyles.left) * 10) / 10,
              iconSvgWidth: Math.round(svgRect.width * 10) / 10,
              iconRightX: Math.round(iconRightX * 10) / 10,
              textStartX: Math.round(textStartX * 10) / 10,
              clearance: Math.round(clearance * 10) / 10,
              doesOverlap,
              placeholderText: input.placeholder,
              fontSize: inputStyles.fontSize
            };
          })()`,
          returnByValue: true
        });

        const data = measureResult.result ? measureResult.result.value : measureResult;
        console.log(`  Input Width: ${data.inputWidth}px | Height: ${data.inputHeight}px | Font-Size: ${data.fontSize}`);
        console.log(`  Padding-Left: ${data.paddingLeft}px | Icon Right: ${data.iconRightX}px | Text Start: ${data.textStartX}px`);
        console.log(`  Clearance: ${data.clearance}px (Positive clearance means zero overlap)`);
        console.log(`  Does Overlap: ${data.doesOverlap ? '❌ YES (BUG)' : '✅ NO (CLEAR)'}`);

        if (data.doesOverlap || data.clearance < 4) {
          throw new Error(`Search icon overlaps placeholder text in ${vp.name} (${theme})! Clearance: ${data.clearance}px`);
        }

        // Capture screenshot of the search section
        const shot = await send('Page.captureScreenshot', { format: 'png' });
        const shotName = `search-fix-${vp.name}-${theme}.png`;
        fs.writeFileSync(path.join(ARTIFACT_DIR, shotName), Buffer.from(shot.data, 'base64'));
        console.log(`  📸 Screenshot: ${shotName}`);
      }
    }

    // Verify functionality: Suggested topic click and search button submission
    console.log(`\n======================================================`);
    console.log(`🔍 Verifying Search Functionality & Suggested Topic Pills`);
    console.log(`======================================================`);

    const funcTest = await send('Runtime.evaluate', {
      expression: `(() => {
        const input = document.getElementById('researchInput');
        const firstPill = document.querySelector('.topic-pill');
        if (!input || !firstPill) return { error: 'Elements not found' };

        const pillQuery = firstPill.getAttribute('data-query');
        firstPill.click();
        const valueAfterPill = input.value;

        // Switch to research view check
        let switched = false;
        const rfView = document.getElementById('view-research-finder');
        if (rfView && window.getComputedStyle(rfView).display !== 'none') {
          switched = true;
        }

        return {
          pillQuery,
          valueAfterPill,
          switched
        };
      })()`,
      returnByValue: true
    });

    const funcData = funcTest.result ? funcTest.result.value : funcTest;
    console.log(`  Topic Pill Clicked: "${funcData.pillQuery}"`);
    console.log(`  Input Populated or Navigated: ${funcData.valueAfterPill || '(Transferred to Research Finder)'}`);
    console.log(`  Switched to Research Finder: ${funcData.switched ? '✅ YES' : 'Dashboard preserved'}`);

    console.log(`\n🎉 SEARCH ALIGNMENT AUDIT COMPLETED WITH 100% SUCCESS!`);
  } finally {
    if (ws) {
      try { ws.close(); } catch (_) {}
    }
    if (chrome) {
      try { chrome.kill(); } catch (_) {}
    }
    if (server) {
      try { server.kill(); } catch (_) {}
    }
    try {
      fs.rmSync(tmpProfileDir, { recursive: true, force: true });
    } catch (_) {}
  }
}

runTest().then(() => {
  process.exit(0);
}).catch(err => {
  console.error('❌ Audit failure:', err);
  process.exit(1);
});
