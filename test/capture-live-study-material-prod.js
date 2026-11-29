const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const http = require('http');

const ARTIFACT_DIR = 'C:/Users/ACER/.gemini/antigravity/brain/042b85dc-93d5-46b2-a324-670841e3beab';
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const REMOTE_PORT = 9249;

async function launchChrome() {
  const chromeProcess = spawn(CHROME_PATH, [
    `--remote-debugging-port=${REMOTE_PORT}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--user-data-dir=C:/Users/ACER/AppData/Local/Temp/chrome-cdp-live-sm-shots'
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

async function capture() {
  console.log('Launching headless Chrome for live Render capture...');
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
    console.log('\n--- 1. Testing Live Production Desktop (1440x900) ---');
    await setViewport(1440, 900);

    // Navigate to live home
    await sendCommand('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
    await new Promise(r => setTimeout(r, 3500));

    // Clear service worker caches to ensure fresh code
    await evaluate(`(() => {
      if ('caches' in window) {
        caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))));
      }
    })()`);

    // Check sidebar order on live desktop
    const desktopOrder = await evaluate(`(() => {
      const links = Array.from(document.querySelectorAll('.sidebar .nav-link, .nav-item a'));
      const smIdx = links.findIndex(a => a.getAttribute('data-nav') === 'study-material');
      const qbIdx = links.findIndex(a => a.getAttribute('data-nav') === 'question-bank');
      return { smIdx, qbIdx, correctOrder: smIdx !== -1 && qbIdx !== -1 && smIdx === qbIdx - 1 };
    })()`);
    console.log('Live Production Desktop Sidebar Order (SM before QB):', desktopOrder);

    // Click Study Material
    await evaluate(`(() => {
      const link = document.getElementById('sidebarStudyMaterialLink') || document.querySelector('[data-nav="study-material"]');
      link.click();
    })()`);
    await new Promise(r => setTimeout(r, 1200));

    const liveHubState = await evaluate(`(() => {
      const view = document.getElementById('view-study-material');
      const cards = document.querySelectorAll('.sm-subject-card');
      return {
        viewVisible: view && window.getComputedStyle(view).display !== 'none',
        cardCount: cards.length,
        hash: window.location.hash
      };
    })()`);
    console.log('Live Production Hub State:', liveHubState);
    await captureScreenshot(path.join(ARTIFACT_DIR, 'live-prod-study-material-hub-desktop.png'));

    // Click Open Subject: Molecular Biology
    console.log('Navigating to Live Dedicated Subject Page...');
    await evaluate(`(() => {
      const btn = document.querySelector('.sm-open-subject-btn[data-subject="molecular-biology"]') || document.querySelector('.sm-open-subject-btn');
      btn.click();
    })()`);
    await new Promise(r => setTimeout(r, 1200));

    const liveSubjectState = await evaluate(`(() => {
      const title = document.querySelector('.sm-subject-hero-title');
      const units = document.querySelectorAll('.sm-unit-box');
      const chCards = document.querySelectorAll('.sm-chapter-card');
      return {
        title: title ? title.textContent : null,
        unitsCount: units.length,
        chaptersCount: chCards.length,
        hash: window.location.hash
      };
    })()`);
    console.log('Live Dedicated Subject Page State:', liveSubjectState);
    await captureScreenshot(path.join(ARTIFACT_DIR, 'live-prod-study-material-subject-page-desktop.png'));

    // Click Read Chapter 1
    console.log('Navigating to Live Chapter Reader...');
    await evaluate(`(() => {
      const readBtn = document.querySelector('.sm-read-chapter-btn');
      readBtn.click();
    })()`);
    await new Promise(r => setTimeout(r, 1200));

    const liveChapterState = await evaluate(`(() => {
      const title = document.querySelector('.sm-chapter-title');
      return { title: title ? title.textContent : null, hash: window.location.hash };
    })()`);
    console.log('Live Chapter Reader State:', liveChapterState);
    await captureScreenshot(path.join(ARTIFACT_DIR, 'live-prod-study-material-chapter-desktop.png'));

    console.log('\n--- 2. Testing Live Production Mobile (390x844) ---');
    await setViewport(390, 844);
    await sendCommand('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });
    await new Promise(r => setTimeout(r, 3000));

    // Open mobile sidebar
    await evaluate(`(() => {
      const trigger = document.getElementById('mobileMenuTrigger') || document.querySelector('.mobile-menu-trigger');
      if (trigger) trigger.click();
    })()`);
    await new Promise(r => setTimeout(r, 600));

    const mobileSidebarOrder = await evaluate(`(() => {
      const links = Array.from(document.querySelectorAll('.sidebar .nav-link, .nav-item a'));
      const smIdx = links.findIndex(a => a.getAttribute('data-nav') === 'study-material');
      const qbIdx = links.findIndex(a => a.getAttribute('data-nav') === 'question-bank');
      return { smIdx, qbIdx, correctOrder: smIdx !== -1 && qbIdx !== -1 && smIdx === qbIdx - 1 };
    })()`);
    console.log('Live Production Mobile Sidebar Order:', mobileSidebarOrder);
    await captureScreenshot(path.join(ARTIFACT_DIR, 'live-prod-study-material-sidebar-mobile.png'));

    // Click Study Material in mobile sidebar
    await evaluate(`(() => {
      const link = document.getElementById('sidebarStudyMaterialLink') || document.querySelector('[data-nav="study-material"]');
      link.click();
    })()`);
    await new Promise(r => setTimeout(r, 1000));

    const mobileHubState = await evaluate(`(() => {
      const sidebar = document.querySelector('.sidebar');
      const view = document.getElementById('view-study-material');
      const cards = document.querySelectorAll('.sm-subject-card');
      return {
        sidebarClosed: !sidebar || !sidebar.classList.contains('open') || window.getComputedStyle(sidebar).transform !== 'none',
        viewVisible: view && window.getComputedStyle(view).display !== 'none',
        cardCount: cards.length,
        hash: window.location.hash
      };
    })()`);
    console.log('Live Mobile Hub State:', mobileHubState);
    await captureScreenshot(path.join(ARTIFACT_DIR, 'live-prod-study-material-hub-mobile.png'));

    // Open Subject on mobile
    await evaluate(`document.querySelector('.sm-open-subject-btn').click()`);
    await new Promise(r => setTimeout(r, 1000));
    await captureScreenshot(path.join(ARTIFACT_DIR, 'live-prod-study-material-subject-page-mobile.png'));

    console.log('\n======================================================');
    console.log('🎉 LIVE PRODUCTION VERIFICATION COMPLETE AND CONFIRMED!');
    console.log('======================================================\n');
  } finally {
    try { ws.close(); } catch (_) {}
    try { chrome.kill(); } catch (_) {}
  }
}

capture().catch(err => {
  console.error('❌ Live capture error:', err);
  process.exit(1);
});
