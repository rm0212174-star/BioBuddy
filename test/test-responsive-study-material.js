const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const http = require('http');

const ARTIFACT_DIR = 'C:/Users/ACER/.gemini/antigravity/brain/042b85dc-93d5-46b2-a324-670841e3beab';
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const REMOTE_PORT = 9245;
const SERVER_PORT = 4028;

async function launchLocalServer() {
  process.env.PORT = SERVER_PORT;
  process.env.NODE_ENV = 'test';
  const { server } = require('../server.js');
  return new Promise((resolve) => {
    server.listen(SERVER_PORT, '127.0.0.1', () => {
      console.log(`Test server running at http://127.0.0.1:${SERVER_PORT}`);
      resolve(server);
    });
  });
}

async function launchChrome() {
  const chromeProcess = spawn(CHROME_PATH, [
    `--remote-debugging-port=${REMOTE_PORT}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--user-data-dir=C:/Users/ACER/AppData/Local/Temp/chrome-cdp-responsive-test'
  ]);
  await new Promise(r => setTimeout(r, 2000));
  return chromeProcess;
}

function getCdpWsUrl() {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:${REMOTE_PORT}/json`, (res) => {
      let raw = '';
      res.on('data', chunk => raw += chunk);
      res.on('end', () => {
        try {
          const list = JSON.parse(raw);
          const page = list.find(t => t.type === 'page') || list[0];
          if (page && page.webSocketDebuggerUrl) {
            resolve(page.webSocketDebuggerUrl);
          } else {
            reject(new Error('No page target found'));
          }
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function run() {
  console.log('--- 1. Launching Local Server & Chrome CDP ---');
  const server = await launchLocalServer();
  const chrome = await launchChrome();

  const wsUrl = await getCdpWsUrl();
  console.log('Connected to CDP at:', wsUrl);

  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let msgId = 1;
  function sendCommand(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = msgId++;
      function onMessage(event) {
        const msg = JSON.parse(event.data);
        if (msg.id === id) {
          ws.removeEventListener('message', onMessage);
          if (msg.error) reject(new Error(msg.error.message));
          else resolve(msg);
        }
      }
      ws.addEventListener('message', onMessage);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await sendCommand('Page.enable');
  await sendCommand('DOM.enable');

  async function evaluate(expression) {
    const res = await sendCommand('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.result && res.result.exceptionDetails) {
      throw new Error(JSON.stringify(res.result.exceptionDetails));
    }
    if (res.result && res.result.result) {
      return res.result.result.value;
    }
    return res.result ? res.result.value : null;
  }

  async function setViewport(width, height) {
    await sendCommand('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 2,
      mobile: width < 768
    });
    await sendCommand('Emulation.setVisibleSize', { width, height });
  }

  async function captureScreenshot(filepath) {
    const shot = await sendCommand('Page.captureScreenshot', { format: 'png', fromSurface: true });
    fs.writeFileSync(filepath, Buffer.from(shot.result.data, 'base64'));
    console.log(`  📸 Saved screenshot: ${path.basename(filepath)}`);
  }

  try {
    console.log('\n--- 2. Verifying Desktop 1440x900 Navigation & Flow ---');
    await setViewport(1440, 900);
    await sendCommand('Page.navigate', { url: `http://127.0.0.1:${SERVER_PORT}/` });
    await new Promise(r => setTimeout(r, 2000));

    // 1. Check sidebar order
    const orderCheck = await evaluate(`(() => {
      const links = Array.from(document.querySelectorAll('.sidebar .nav-link, .nav-item a'));
      const smIdx = links.findIndex(a => a.getAttribute('data-nav') === 'study-material');
      const qbIdx = links.findIndex(a => a.getAttribute('data-nav') === 'question-bank');
      return { smIdx, qbIdx, ok: smIdx !== -1 && qbIdx !== -1 && smIdx === qbIdx - 1 };
    })()`);
    console.log('Sidebar item order (SM immediately before QB):', orderCheck);
    if (!orderCheck.ok) throw new Error('Study Material is not immediately before Question Bank!');

    // 2. Click Study Material
    console.log('Clicking Study Material in sidebar...');
    await evaluate(`(() => {
      const link = document.getElementById('sidebarStudyMaterialLink') || document.querySelector('[data-nav="study-material"]');
      link.click();
    })()`);
    await new Promise(r => setTimeout(r, 800));

    const hubState = await evaluate(`(() => {
      const view = document.getElementById('view-study-material');
      const cards = document.querySelectorAll('.sm-subject-card');
      const hash = window.location.hash;
      return {
        viewVisible: view && window.getComputedStyle(view).display !== 'none',
        cardCount: cards.length,
        hash
      };
    })()`);
    console.log('Study Material Hub State:', hubState);
    if (!hubState.viewVisible || hubState.cardCount !== 24) throw new Error(`Hub verification failed: ${JSON.stringify(hubState)}`);

    await captureScreenshot(path.join(ARTIFACT_DIR, 'study-material-hub-desktop-1440.png'));

    // 3. Open Subject (Molecular Biology)
    console.log('Opening Subject: Molecular Biology...');
    await evaluate(`(() => {
      const btn = document.querySelector('.sm-open-subject-btn[data-subject="molecular-biology"]') || document.querySelector('.sm-open-subject-btn');
      btn.click();
    })()`);
    await new Promise(r => setTimeout(r, 800));

    const subjectPageState = await evaluate(`(() => {
      const title = document.querySelector('.sm-subject-hero-title');
      const units = document.querySelectorAll('.sm-unit-box');
      const chCards = document.querySelectorAll('.sm-chapter-card');
      const hash = window.location.hash;
      return {
        title: title ? title.textContent : null,
        unitsCount: units.length,
        chaptersCount: chCards.length,
        hash
      };
    })()`);
    console.log('Dedicated Subject Page State:', subjectPageState);
    if (!subjectPageState.title || subjectPageState.unitsCount === 0 || subjectPageState.chaptersCount === 0) {
      throw new Error(`Subject Page verification failed: ${JSON.stringify(subjectPageState)}`);
    }

    await captureScreenshot(path.join(ARTIFACT_DIR, 'study-material-subject-page-desktop-1440.png'));

    // 4. Click Read Chapter 1
    console.log('Clicking Read Chapter 1...');
    await evaluate(`(() => {
      const readBtn = document.querySelector('.sm-read-chapter-btn');
      readBtn.click();
    })()`);
    await new Promise(r => setTimeout(r, 800));

    const chapterState = await evaluate(`(() => {
      const title = document.querySelector('.sm-chapter-title');
      const hash = window.location.hash;
      return { title: title ? title.textContent : null, hash };
    })()`);
    console.log('Chapter Reader State:', chapterState);
    if (!chapterState.title) throw new Error(`Chapter Reader failed: ${JSON.stringify(chapterState)}`);

    await captureScreenshot(path.join(ARTIFACT_DIR, 'study-material-chapter-desktop-1440.png'));

    // 5. Test Back to Subject button
    console.log('Testing Back to Subject button...');
    await evaluate(`(() => {
      const backSubBtn = document.querySelector('.sm-back-subject-btn') || document.querySelector('.sm-back-subject-link');
      backSubBtn.click();
    })()`);
    await new Promise(r => setTimeout(r, 800));

    const backSubState = await evaluate(`(() => {
      const title = document.querySelector('.sm-subject-hero-title');
      return { title: title ? title.textContent : null, hash: window.location.hash };
    })()`);
    console.log('Back to Subject result:', backSubState);
    if (!backSubState.title) throw new Error('Back to Subject button failed');

    // 6. Test Back to All 24 Subjects
    console.log('Testing Back to Hub button...');
    await evaluate(`(() => {
      const backHubBtn = document.querySelector('.sm-back-hub-btn');
      backHubBtn.click();
    })()`);
    await new Promise(r => setTimeout(r, 800));

    const backHubCards = await evaluate(`document.querySelectorAll('.sm-subject-card').length`);
    console.log('Returned to Hub, card count:', backHubCards);
    if (backHubCards !== 24) throw new Error('Return to Hub failed');

    console.log('\n--- 3. Verifying Responsive Viewports (320px to 1024px) & Zero Overflow ---');
    const viewports = [
      { width: 320, height: 568, name: 'mobile-320' },
      { width: 360, height: 640, name: 'mobile-360' },
      { width: 375, height: 667, name: 'mobile-375' },
      { width: 390, height: 844, name: 'mobile-390' },
      { width: 414, height: 896, name: 'mobile-414' },
      { width: 430, height: 932, name: 'mobile-430' },
      { width: 768, height: 1024, name: 'tablet-768' },
      { width: 1024, height: 768, name: 'laptop-1024' }
    ];

    for (const vp of viewports) {
      await setViewport(vp.width, vp.height);
      await new Promise(r => setTimeout(r, 300));

      const overflow = await evaluate(`(() => {
        const scrollW = document.documentElement.scrollWidth;
        const innerW = window.innerWidth;
        return { scrollW, innerW, hasOverflow: scrollW > innerW + 1 };
      })()`);

      console.log(`Viewport ${vp.name} (${vp.width}x${vp.height}) - Overflow Check:`, overflow);
      if (overflow.hasOverflow) {
        throw new Error(`Horizontal overflow detected on ${vp.name}: scrollWidth=${overflow.scrollW}, innerWidth=${overflow.innerW}`);
      }

      if (vp.name === 'mobile-390') {
        await captureScreenshot(path.join(ARTIFACT_DIR, 'study-material-hub-mobile-390.png'));

        // Test mobile open subject
        await evaluate(`document.querySelector('.sm-open-subject-btn').click()`);
        await new Promise(r => setTimeout(r, 600));
        await captureScreenshot(path.join(ARTIFACT_DIR, 'study-material-subject-page-mobile-390.png'));

        // Test mobile open chapter
        await evaluate(`document.querySelector('.sm-read-chapter-btn').click()`);
        await new Promise(r => setTimeout(r, 600));
        await captureScreenshot(path.join(ARTIFACT_DIR, 'study-material-chapter-mobile-390.png'));
      }
    }

    console.log('\n======================================================');
    console.log('🎉 ALL RESPONSIVE & FUNCTIONAL TESTS PASSED PERFECTLY!');
    console.log('======================================================\n');
  } finally {
    try { ws.close(); } catch (_) {}
    try { chrome.kill(); } catch (_) {}
    try { server.close(); } catch (_) {}
  }
}

run().catch(err => {
  console.error('❌ Test failed with error:', err);
  process.exit(1);
});
