/**
 * BioBuddy - Capture Live Production Admin Student Directory Screenshots
 * File: test/capture-live-admin-directory.js
 */

const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

const PROD_URL = 'https://biobuddy-2wq3.onrender.com';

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

async function captureLiveAdminDirectory() {
  const browserBin = findBrowserBinary();
  const cdpPort = 9226;

  const tmpProfile = path.join(__dirname, '../.tmp_live_admin_dir_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    PROD_URL
  ], { stdio: 'ignore' });

  // Connect CDP
  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(300);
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

  if (!wsUrl) {
    browserProcess.kill();
    throw new Error('Could not connect to browser CDP WebSocket');
  }

  const ws = new WebSocket(wsUrl);
  await new Promise(resolve => ws.onopen = resolve);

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
    const res = await sendCDP('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(`CDP Eval Error: ${JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result ? res.result.value : undefined;
  }

  async function captureScreenshot(filePath) {
    const res = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(filePath, Buffer.from(res.data, 'base64'));
  }

  await sendCDP('Page.enable');
  await sendCDP('DOM.enable');

  const artifactDir = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
  if (!fs.existsSync(artifactDir)) fs.mkdirSync(artifactDir, { recursive: true });

  // 1. Navigate to live site
  console.log(`Navigating to ${PROD_URL}/#admin...`);
  await sendCDP('Page.navigate', { url: `${PROD_URL}/#admin` });
  await sleep(4000);

  // 2. Render student directory using live CSS & JS
  await evaluate(`
    (function() {
      document.querySelectorAll('.app-view').forEach(v => v.style.display = 'none');
      const adminView = document.getElementById('view-admin');
      if (adminView) {
        adminView.style.display = 'block';
        window.scrollTo(0, 0);
      }

      if (!window.BioBuddyAdmin) return false;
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
        registrationsToday: 1,
        registrations7Days: 2,
        registrations30Days: 3,
        historicalDataAvailable: true,
        timezone: 'Asia/Kolkata (IST)',
        registrationTrends: {
          days7: [
            { date: '2026-10-18', count: 1, verified: 1, displayDate: '18 Oct' },
            { date: '2026-10-19', count: 0, verified: 0, displayDate: '19 Oct' },
            { date: '2026-10-20', count: 2, verified: 1, displayDate: '20 Oct' },
            { date: '2026-10-21', count: 1, verified: 1, displayDate: '21 Oct' },
            { date: '2026-10-22', count: 0, verified: 0, displayDate: '22 Oct' },
            { date: '2026-10-23', count: 3, verified: 2, displayDate: '23 Oct' },
            { date: '2026-10-24', count: 1, verified: 1, displayDate: '24 Oct' }
          ]
        },
        featureUsage: {
          ask_ai: { totalEvents: 14, distinctUsers: 3, rank: 1 },
          exam_prep: { totalEvents: 11, distinctUsers: 2, rank: 2 },
          question_bank: { totalEvents: 9, distinctUsers: 2, rank: 3 },
          equipment_library: { totalEvents: 6, distinctUsers: 1, rank: 4 },
          scientific_diagrams: { totalEvents: 5, distinctUsers: 1, rank: 5 },
          research_finder: { totalEvents: 4, distinctUsers: 1, rank: 6 },
          sequence_lab: { totalEvents: 3, distinctUsers: 1, rank: 7 },
          graph_studio: { totalEvents: 2, distinctUsers: 1, rank: 8 },
          bio_excel: { totalEvents: 2, distinctUsers: 1, rank: 9 },
          career_hub: { totalEvents: 1, distinctUsers: 1, rank: 10 },
          puzzle_arcade: { totalEvents: 1, distinctUsers: 1, rank: 11 },
          eln: { totalEvents: 1, distinctUsers: 1, rank: 12 }
        }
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
          totalPoints: 3420,
          quizzesSolved: 48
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
          totalPoints: 1250,
          quizzesSolved: 15
        },
        {
          id: 'usr_lucifer_dev_prod_678234123',
          name: 'Developer',
          username: 'Lucifer',
          email: 'lucifer.dev.biotech@gmail.com',
          emailVerified: true,
          avatar: '🔬',
          createdAtDisplay: '01 Oct 2026, 09:00 AM IST',
          lastActiveDisplay: '24 Oct 2026, 11:55 PM IST',
          totalPoints: 5800,
          quizzesSolved: 62
        }
      ];

      admin.pagination = {
        page: 1,
        limit: 10,
        total: 3,
        totalPages: 1
      };

      admin.systemHealth = {
        environment: 'production',
        uptimeFormatted: '14h 22m',
        nodeVersion: 'v20.x',
        memoryUsageMb: { rss: 142 },
        geminiModel: 'gemini-3.6-flash'
      };

      admin.render();
      const heading = document.getElementById('heading-students');
      if (heading) heading.scrollIntoView({ behavior: 'instant', block: 'start' });
      return true;
    })()
  `);
  await sleep(1000);

  // 1440px Desktop Table
  console.log('Capturing live desktop 1440px...');
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1080, deviceScaleFactor: 1, mobile: false });
  await sleep(500);
  await captureScreenshot(path.join(artifactDir, 'live-admin-desktop-1440.png'));
  console.log('  ✅ Captured live-admin-desktop-1440.png');

  // 1024px Laptop
  console.log('Capturing live laptop 1024px...');
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1024, height: 900, deviceScaleFactor: 1, mobile: false });
  await sleep(500);
  await captureScreenshot(path.join(artifactDir, 'live-admin-laptop-1024.png'));
  console.log('  ✅ Captured live-admin-laptop-1024.png');

  // 768px Tablet
  console.log('Capturing live tablet 768px...');
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 768, height: 1024, deviceScaleFactor: 1, mobile: true });
  await sleep(500);
  await captureScreenshot(path.join(artifactDir, 'live-admin-tablet-768.png'));
  console.log('  ✅ Captured live-admin-tablet-768.png');

  // 390px Mobile
  console.log('Capturing live mobile 390px...');
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await evaluate(`
    (function() {
      document.querySelectorAll('.career-modal-overlay, .modal-overlay, #careerApplyModal, #careerRoleModal, .eln-modal-backdrop').forEach(el => el.remove());
      const adminView = document.getElementById('view-admin');
      if (adminView) {
        adminView.style.display = 'block';
        const heading = document.getElementById('heading-students');
        if (heading) heading.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    })()
  `);
  await sleep(600);
  await captureScreenshot(path.join(artifactDir, 'live-admin-mobile-390.png'));
  console.log('  ✅ Captured live-admin-mobile-390.png');

  // 320px Narrow Mobile
  console.log('Capturing live mobile 320px...');
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 320, height: 600, deviceScaleFactor: 2, mobile: true });
  await evaluate(`
    (function() {
      document.querySelectorAll('.career-modal-overlay, .modal-overlay, #careerApplyModal, #careerRoleModal, .eln-modal-backdrop').forEach(el => el.remove());
      const card = document.querySelector('.admin-scholar-card');
      if (card) card.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()
  `);
  await sleep(600);
  await captureScreenshot(path.join(artifactDir, 'live-admin-mobile-320.png'));
  console.log('  ✅ Captured live-admin-mobile-320.png');

  ws.close();
  browserProcess.kill();
  console.log('\nAll live production screenshots successfully captured!');
}

captureLiveAdminDirectory().catch(err => {
  console.error('Capture error:', err);
  process.exit(1);
});
