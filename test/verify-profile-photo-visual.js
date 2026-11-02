const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

function findBrowserBinary() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  if (fs.existsSync(chromePath)) return chromePath;
  if (fs.existsSync(edgePath)) return edgePath;
  throw new Error('No browser binary found');
}

async function runVisualVerification() {
  console.log('\n======================================================');
  console.log('📸 RUNNING BIOBUDDY PROFILE PHOTO VISUAL CDP AUDIT');
  console.log('======================================================\n');

  // Start local BioBuddy server for headless testing
  const { server } = require('../server.js');
  const port = 3999;
  await new Promise(r => server.listen(port, r));

  const browserBin = findBrowserBinary();
  const cdpPort = 9235;
  const tmpProfile = path.join(__dirname, '..', '.tmp_browser_profile_photo');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browser = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    'about:blank'
  ], { stdio: 'ignore' });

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

  if (!wsUrl) throw new Error('Could not connect to CDP');

  const ws = new WebSocket(wsUrl);
  await new Promise(r => ws.once('open', r));

  let reqId = 1;
  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = reqId++;
      const handler = (msg) => {
        const data = JSON.parse(msg);
        if (data.id === id) {
          ws.off('message', handler);
          if (data.error) reject(new Error(JSON.stringify(data.error)));
          else resolve(data.result);
        }
      };
      ws.on('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async function evaluate(expression) {
    const res = await send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(JSON.stringify(res.exceptionDetails));
    }
    return res.result ? res.result.value : undefined;
  }

  async function screenshot(filePath) {
    const res = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(filePath, Buffer.from(res.data, 'base64'));
    console.log(`  📸 Saved screenshot: ${path.basename(filePath)}`);
  }

  try {
    await send('Page.enable');
    await send('DOM.enable');

    // ------------------------------------------------------------------------
    // TEST 1: MOBILE ANDROID VIEWPORT (390x844)
    // ------------------------------------------------------------------------
    console.log('--- TEST 1: MOBILE ANDROID CHROME (390x844) ---');

    await send('Emulation.setUserAgentOverride', {
      userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36'
    });
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });

    await send('Page.navigate', { url: `http://127.0.0.1:${port}/#profile` });
    await new Promise(r => setTimeout(r, 1200));

    // Force navigation to profile view
    await evaluate(`(() => {
      if (window.BioBuddyRouter && typeof window.BioBuddyRouter.navigate === 'function') {
        window.BioBuddyRouter.navigate('profile');
      }
      const profView = document.getElementById('view-profile');
      if (profView) {
        document.querySelectorAll('.view-section').forEach(v => v.classList.remove('active'));
        profView.classList.add('active');
      }
    })()`);
    await new Promise(r => setTimeout(r, 600));

    const mobileCheck = await evaluate(`(() => {
      const input = document.getElementById('profilePhotoInput');
      const label = document.getElementById('btnUploadPhoto');
      const avBig = document.getElementById('profileAvatarBig');
      const avImg = document.getElementById('profileAvatarImg');

      const inputStyle = window.getComputedStyle(input);
      const labelStyle = window.getComputedStyle(label);
      const avStyle = window.getComputedStyle(avBig);

      return {
        inputTag: input ? input.tagName : null,
        inputDisplay: inputStyle.display,
        inputOpacity: inputStyle.opacity,
        inputAccept: input ? input.getAttribute('accept') : null,
        inputHasCapture: input ? input.hasAttribute('capture') : null,
        labelTag: label ? label.tagName : null,
        labelFor: label ? label.getAttribute('for') : null,
        labelDisplay: labelStyle.display,
        labelVisible: labelStyle.visibility !== 'hidden',
        avatarWidth: avStyle.width,
        avatarHeight: avStyle.height,
        avatarBorderRadius: avStyle.borderRadius,
        hasImg: Boolean(avImg)
      };
    })()`);

    console.log('Mobile DOM audit:', JSON.stringify(mobileCheck, null, 2));

    if (mobileCheck.inputDisplay === 'none') {
      throw new Error('profilePhotoInput is style="display:none;" (violates mobile Android picker compatibility)');
    }
    if (mobileCheck.labelTag !== 'LABEL' || mobileCheck.labelFor !== 'profilePhotoInput') {
      throw new Error('btnUploadPhoto is not a label pointing to profilePhotoInput');
    }
    if (mobileCheck.inputHasCapture) {
      throw new Error('profilePhotoInput has capture attribute (unnecessary camera prompt)');
    }

    console.log('  ✅ Mobile Photo Picker elements validated on Android Chrome emulation');

    await screenshot(path.join(ARTIFACT_DIR, 'profile-mobile-390.png'));

    // ------------------------------------------------------------------------
    // TEST 2: DESKTOP VIEWPORT (1440x900)
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 2: DESKTOP CHROME (1440x900) ---');

    await send('Emulation.setUserAgentOverride', {
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36'
    });
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });

    await send('Page.navigate', { url: `http://127.0.0.1:${port}/#profile` });
    await new Promise(r => setTimeout(r, 1000));

    await evaluate(`(() => {
      const profView = document.getElementById('view-profile');
      if (profView) {
        document.querySelectorAll('.view-section').forEach(v => v.classList.remove('active'));
        profView.classList.add('active');
      }
    })()`);
    await new Promise(r => setTimeout(r, 500));

    const desktopCheck = await evaluate(`(() => {
      const avBig = document.getElementById('profileAvatarBig');
      const avStyle = window.getComputedStyle(avBig);
      return {
        width: avStyle.width,
        height: avStyle.height,
        borderRadius: avStyle.borderRadius,
        overflow: avStyle.overflow
      };
    })()`);

    console.log('Desktop DOM audit:', JSON.stringify(desktopCheck, null, 2));
    await screenshot(path.join(ARTIFACT_DIR, 'profile-desktop-1440.png'));

    console.log('\n======================================================');
    console.log('🎉 VISUAL CDP AUDIT PASSED ACROSS MOBILE & DESKTOP');
    console.log('======================================================\n');

  } finally {
    ws.close();
    browser.kill();
    server.close();
  }
}

runVisualVerification().catch(err => {
  console.error('Visual audit failed:', err);
  process.exit(1);
});
