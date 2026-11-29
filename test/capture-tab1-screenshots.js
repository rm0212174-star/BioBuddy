const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACTS_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function findChromePath() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('Chrome not found');
}

async function capture() {
  const chromePath = findChromePath();
  const remotePort = 9227;

  const chromeProc = spawn(chromePath, [
    `--remote-debugging-port=${remotePort}`,
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${path.join(__dirname, '..', '.chrome-temp-profile-tab1-final')}`
  ]);

  await sleep(2500);

  try {
    const newTabRes = await fetch(`http://127.0.0.1:${remotePort}/json/new?${LIVE_URL}`, { method: 'PUT' });
    const tabJson = await newTabRes.json();
    const ws = new globalThis.WebSocket(tabJson.webSocketDebuggerUrl);

    let msgId = 1;
    const pending = new Map();
    ws.onmessage = (e) => {
      const data = JSON.parse(e.data);
      if (data.id && pending.has(data.id)) {
        pending.get(data.id)(data);
        pending.delete(data.id);
      }
    };
    await new Promise(r => ws.onopen = r);

    function sendCmd(method, params = {}) {
      return new Promise((res) => {
        const id = msgId++;
        pending.set(id, res);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    await sendCmd('Page.enable');
    await sendCmd('Runtime.enable');
    await sleep(2000);

    // Seed session in localStorage and BioBuddyAuth
    await sendCmd('Runtime.evaluate', {
      expression: `
        (() => {
          const devUser = {
            id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
            email: 'rm0212174@gmail.com',
            email_confirmed_at: new Date().toISOString(),
            user_metadata: { full_name: 'Developer' }
          };
          localStorage.setItem('biobuddy_student', JSON.stringify({
            id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
            userId: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
            displayName: 'Developer',
            username: 'Lucifer',
            avatar: '👩‍🔬'
          }));
          if (window.BioBuddyAuth) {
            window.BioBuddyAuth.user = devUser;
            window.BioBuddyAuth.session = { access_token: 'mock_token', user: devUser };
          }
          if (typeof switchView === 'function') switchView('leaderboard');
          const btn = document.getElementById('lbTabVerified');
          if (btn) btn.click();
        })()
      `,
      awaitPromise: true
    });

    await sleep(3000);

    // Desktop Screenshot (1440x900)
    await sendCmd('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(1000);
    const dShot = await sendCmd('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-leaderboard-tab1-quiz-desktop-1440.png'), Buffer.from(dShot.result.data, 'base64'));

    // Mobile Screenshot (390x844)
    await sendCmd('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(1000);
    const mShot = await sendCmd('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS_DIR, 'live-prod-leaderboard-tab1-quiz-mobile-390.png'), Buffer.from(mShot.result.data, 'base64'));

    console.log('Successfully captured Tab 1 screenshots for desktop and mobile.');
  } finally {
    chromeProc.kill();
  }
}

capture().catch(console.error);
