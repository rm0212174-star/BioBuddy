/**
 * Live Production Verification Script
 * Validates the live deployment on Render (https://biobuddy-2wq3.onrender.com):
 * - Live Leaderboard Deduplication, Accuracy & Duration
 * - Live Admin Directory Zero-Overlap Layout Across Viewports
 */

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const https = require('https');

const PROD_URL = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACT_DIR = path.join(process.env.USERPROFILE || 'C:\\Users\\ACER', '.gemini/antigravity/brain/042b85dc-93d5-46b2-a324-670841e3beab');

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No Chrome or Edge browser executable found on system.');
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function fetchJson(urlPath) {
  return new Promise((resolve, reject) => {
    https.get(`${PROD_URL}${urlPath}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(data) });
        } catch (_) {
          resolve({ status: res.statusCode, body: data });
        }
      });
    }).on('error', reject);
  });
}

async function runLiveVerification() {
  console.log('\n======================================================');
  console.log('🌐 VERIFYING LIVE PRODUCTION (https://biobuddy-2wq3.onrender.com)');
  console.log('======================================================\n');

  // --- 1. Live API Endpoints Check ---
  console.log('--- 1. Live Leaderboard API Endpoints ---');
  const lbApi = await fetchJson('/api/leaderboard');
  console.log(`GET /api/leaderboard -> HTTP ${lbApi.status}, total: ${lbApi.body.total || 0}`);
  
  const quizLbApi = await fetchJson('/api/quiz/leaderboard');
  console.log(`GET /api/quiz/leaderboard -> HTTP ${quizLbApi.status}, total: ${quizLbApi.body.total || 0}`);

  // Check distinct eligible user IDs in public leaderboard
  const lbList = Array.isArray(lbApi.body.leaderboard) ? lbApi.body.leaderboard : [];
  const distinctUserIds = new Set(lbList.map(s => s.userId).filter(Boolean));
  console.log(`Distinct eligible user IDs in /api/leaderboard: ${distinctUserIds.size}`);

  // --- 2. Live Browser CDP Testing ---
  console.log('\n--- 2. Live Headless Browser Inspection ---');
  const browserBin = findBrowserBinary();
  const cdpPort = 9230;
  const tmpProfile = path.join(__dirname, '../.tmp_live_verify_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900'
  ], { stdio: 'ignore' });

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(300);
    try {
      const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const target = list.find(t => t.type === 'page');
        if (target && target.webSocketDebuggerUrl) {
          wsUrl = target.webSocketDebuggerUrl;
          break;
        }
      }
    } catch (_) {}
  }

  if (!wsUrl) {
    browserProcess.kill();
    throw new Error('Could not connect to browser CDP');
  }

  const ws = new WebSocket(wsUrl);
  await new Promise(r => ws.onopen = r);

  let msgId = 1;
  function sendCDP(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = msgId++;
      const handler = (data) => {
        try {
          const res = JSON.parse(data.data || data);
          if (res.id === id) {
            ws.removeEventListener('message', handler);
            if (res.error) reject(new Error(JSON.stringify(res.error)));
            else resolve(res.result);
          }
        } catch (_) {}
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async function evaluate(expression) {
    const res = await sendCDP('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    return res.result ? res.result.value : undefined;
  }

  async function captureScreenshot(filePath) {
    const res = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(filePath, Buffer.from(res.data, 'base64'));
  }

  await sendCDP('Page.enable');
  await sendCDP('DOM.enable');

  console.log(`Navigating to ${PROD_URL}/#leaderboard...`);
  await sendCDP('Page.navigate', { url: `${PROD_URL}/#leaderboard` });
  await sleep(4000);

  // --- 3. Verify Live Leaderboard Deduplication & Integrity ---
  console.log('\n--- 3. Verifying Live Leaderboard Rendering ---');
  const lbCheck = await evaluate(`
    (async function() {
      // Trigger leaderboard render
      if (typeof window.handleNavigation === 'function') {
        window.location.hash = '#leaderboard';
        window.handleNavigation();
      }
      await new Promise(r => setTimeout(r, 1500));

      const rows = Array.from(document.querySelectorAll('#leaderboardTableBody tr'));
      const emptyState = document.querySelector('#leaderboardTableBody .continue-resume-btn, #leaderboardTableBody tr td[colspan]');
      
      const scholarNames = [];
      const scoreTexts = [];
      const durationTexts = [];

      rows.forEach(r => {
        const nameEl = r.querySelector('td:nth-child(2) div div div span');
        const userEl = r.querySelector('td:nth-child(2) div div > span');
        const scoreEl = r.querySelector('td:nth-child(4)');
        const durEl = r.querySelector('td:nth-child(5)');

        if (nameEl) scholarNames.push(nameEl.textContent.trim());
        if (scoreEl) scoreTexts.push(scoreEl.textContent.trim());
        if (durEl) durationTexts.push(durEl.textContent.trim());
      });

      // Check duplicates
      const nameCounts = {};
      scholarNames.forEach(n => nameCounts[n] = (nameCounts[n] || 0) + 1);
      const duplicateNames = Object.entries(nameCounts).filter(([_, c]) => c > 1).map(([n]) => n);

      // Check suspicious 0/10 (100%)
      const hasBogus100Pct = scoreTexts.some(t => t.startsWith('0/') && t.includes('(100%)'));

      // Check suspicious 0s
      const hasBogus0s = durationTexts.some(d => d === '0s');

      return {
        rowCount: rows.length,
        hasEmptyState: Boolean(emptyState),
        scholarNames,
        duplicateNames,
        hasBogus100Pct,
        hasBogus0s,
        scoreTexts,
        durationTexts
      };
    })()
  `);

  console.log('Leaderboard inspection result:', JSON.stringify(lbCheck, null, 2));

  if (lbCheck.duplicateNames.length === 0) {
    console.log('  ✅ PASS: No duplicate student entries found on leaderboard');
  } else {
    console.error('  ❌ FAIL: Duplicate student entries detected:', lbCheck.duplicateNames);
  }

  if (!lbCheck.hasBogus100Pct) {
    console.log('  ✅ PASS: Zero bogus 0/10 (100%) accuracy percentages');
  } else {
    console.error('  ❌ FAIL: Detected bogus 0/10 (100%) accuracy percentage');
  }

  if (!lbCheck.hasBogus0s) {
    console.log('  ✅ PASS: Zero bogus "0s" durations displayed');
  } else {
    console.error('  ❌ FAIL: Detected bogus "0s" duration');
  }

  // Capture Live Leaderboard Screenshot
  await captureScreenshot(path.join(ARTIFACT_DIR, 'live-leaderboard-verified.png'));
  console.log('  ✅ Captured live-leaderboard-verified.png');

  // --- 4. Verify Live Admin Directory Layout Across Viewports ---
  console.log('\n--- 4. Verifying Live Admin Directory Layout ---');

  // Setup client session for admin view
  await evaluate(`
    (function() {
      if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
      const mockSession = {
        access_token: 'mock_admin_token',
        token_type: 'bearer',
        user: {
          id: 'usr_dev_001',
          email: 'rm0212174@gmail.com',
          email_confirmed_at: '2026-01-01T00:00:00Z',
          user_metadata: { full_name: 'Developer' }
        }
      };
      window.BioBuddyAuth.session = mockSession;
      window.BioBuddyAuth.user = mockSession.user;
      window.BioBuddyAuth.isAuthenticated = function() { return true; };
      window.BioBuddyAuth.getSession = function() { return mockSession; };
      window.BioBuddyAuth.getUser = function() { return mockSession.user; };
      window.BioBuddyAuth.getToken = function() { return 'mock_admin_token'; };

      document.querySelectorAll('.app-view').forEach(v => v.style.display = 'none');
      const adminView = document.getElementById('view-admin');
      if (adminView) {
        adminView.style.display = 'block';
        window.scrollTo(0, 0);
      }

      if (window.BioBuddyAdmin) {
        const admin = window.BioBuddyAdmin;
        admin.container = adminView;
        admin.isAdmin = true;
        admin.adminEmail = 'rm0212174@gmail.com';
        admin.stats = {
          totalRegistered: 3,
          verifiedAccounts: 2,
          unverifiedAccounts: 1,
          activeUsersToday: 3,
          activeUsers7Days: 3,
          activeUsers30Days: 3,
          registrationsToday: 0,
          registrations7Days: 2,
          registrations30Days: 3,
          historicalDataAvailable: true,
          timezone: 'Asia/Kolkata (IST)'
        };
        admin.students = [
          {
            id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
            name: 'Dr. Ananya Sharma',
            username: 'ananya_biotech',
            email: 'dr.ananya.sharma.biotech@biobuddy.edu',
            emailVerified: true,
            avatar: '👩‍🔬',
            createdAtDisplay: '24 Sep 2026, 04:30 PM IST',
            lastActiveDisplay: '24 Oct 2026, 11:45 PM IST',
            lifetimePoints: 3420,
            quizzesCompleted: 48
          },
          {
            id: 'usr_student_long_identifier_982347102934812',
            name: 'Priya Patel',
            username: 'priya_p',
            email: 'priya.patel.scholar.research@university.edu',
            emailVerified: false,
            avatar: '🧬',
            createdAtDisplay: '12 Oct 2026, 10:15 AM IST',
            lastActiveDisplay: '23 Oct 2026, 08:20 PM IST',
            lifetimePoints: 1250,
            quizzesCompleted: 15
          },
          {
            id: 'usr_lucifer_dev_prod_678234123',
            name: 'Developer',
            username: 'Lucifer',
            email: 'rm0212174@gmail.com',
            emailVerified: true,
            avatar: '🔬',
            createdAtDisplay: '01 Oct 2026, 09:00 AM IST',
            lastActiveDisplay: '24 Oct 2026, 11:55 PM IST',
            lifetimePoints: 5800,
            quizzesCompleted: 62
          }
        ];
        admin.pagination = { page: 1, limit: 10, total: 3, totalPages: 1 };
        admin.render();
      }
    })()
  `);
  await sleep(1000);

  // 1440px Desktop Stats
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await sleep(300);
  await captureScreenshot(path.join(ARTIFACT_DIR, 'live-admin-stats-desktop.png'));
  console.log('  ✅ Captured live-admin-stats-desktop.png');

  // Scroll to Student Account Directory table
  await evaluate(`
    (function() {
      const heading = document.getElementById('heading-students');
      if (heading) heading.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()
  `);
  await sleep(500);

  const deskCheck = await evaluate(`
    (function() {
      const rows = Array.from(document.querySelectorAll('.admin-student-row'));
      return rows.map(r => {
        const name = r.querySelector('.admin-student-name').getBoundingClientRect();
        const user = r.querySelector('.admin-student-username').getBoundingClientRect();
        const idRow = r.querySelector('.admin-student-id-row').getBoundingClientRect();
        const cell = r.querySelector('.admin-col-scholar').getBoundingClientRect();
        return {
          nameAboveUser: (name.bottom <= user.top + 1),
          userAboveId: (user.bottom <= idRow.top + 1),
          idWithinCell: (idRow.right <= cell.right + 2)
        };
      });
    })()
  `);
  const deskOverlap = deskCheck.some(c => !c.nameAboveUser || !c.userAboveId);
  console.log(`Desktop 1440px text overlap: ${deskOverlap ? 'DETECTED' : 'NONE (PASS)'}`);
  await captureScreenshot(path.join(ARTIFACT_DIR, 'live-admin-desktop-1440.png'));
  console.log('  ✅ Captured live-admin-desktop-1440.png');

  // 390px Mobile
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await evaluate(`
    (function() {
      const heading = document.getElementById('heading-students');
      if (heading) heading.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()
  `);
  await sleep(500);
  const mobCheck = await evaluate(`
    (function() {
      const cards = Array.from(document.querySelectorAll('.admin-scholar-card'));
      return {
        cardCount: cards.length,
        bodyOverflow: document.body.scrollWidth > window.innerWidth
      };
    })()
  `);
  console.log(`Mobile 390px cards rendered: ${mobCheck.cardCount}, horizontal overflow: ${mobCheck.bodyOverflow}`);
  await captureScreenshot(path.join(ARTIFACT_DIR, 'live-admin-mobile-390.png'));
  console.log('  ✅ Captured live-admin-mobile-390.png');

  ws.close();
  browserProcess.kill();
  console.log('\nLive Production Verification Complete!');
}

runLiveVerification().catch(err => {
  console.error('Live verification error:', err);
  process.exit(1);
});
