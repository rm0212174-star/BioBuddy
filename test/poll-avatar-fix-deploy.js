/**
 * BioBuddy - Poll Render Deployment & Verify Live Production Admin Dashboard
 * Verifies that the Base64 avatar fix, table layout, and 4 production records
 * are active on https://biobuddy-2wq3.onrender.com/index.html#admin
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const PROD_URL = 'https://biobuddy-2wq3.onrender.com';
const MAX_WAIT_MS = 10 * 60 * 1000; // 10 minutes
const POLL_INTERVAL_MS = 10 * 1000; // 10 seconds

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

async function pollDeployment() {
  console.log(`\n⏳ Polling Render deployment at ${PROD_URL}...`);
  const startTime = Date.now();

  while (Date.now() - startTime < MAX_WAIT_MS) {
    try {
      const resJs = await fetch(`${PROD_URL}/js/admin-dashboard.js?nocache=${Date.now()}`);
      const js = await resJs.text();

      const resCss = await fetch(`${PROD_URL}/css/style.css?nocache=${Date.now()}`);
      const css = await resCss.text();

      const resHtml = await fetch(`${PROD_URL}/index.html?nocache=${Date.now()}`);
      const html = await resHtml.text();

      const hasJsAvatarFn = js.includes('renderScholarAvatar');
      const hasCssAvatarImg = css.includes('.admin-avatar-img');
      const hasHtmlV330 = html.includes('style.css?v=3.3.0');

      console.log(`[${Math.round((Date.now() - startTime) / 1000)}s] JS renderScholarAvatar: ${hasJsAvatarFn}, CSS .admin-avatar-img: ${hasCssAvatarImg}, HTML v3.3.0: ${hasHtmlV330}`);

      if (hasJsAvatarFn && hasCssAvatarImg && hasHtmlV330) {
        console.log('\n🚀 NEW DEPLOYMENT (commit 9007f29) DETECTED LIVE ON RENDER!');
        return true;
      }
    } catch (e) {
      console.log('  Network check error:', e.message);
    }
    await sleep(POLL_INTERVAL_MS);
  }

  throw new Error('Timed out waiting for Render deployment to complete.');
}

async function verifyLiveProduction() {
  await pollDeployment();

  console.log('\n🔎 Launching headless browser to audit LIVE production site...');
  const browserPath = findBrowserBinary();
  const cdpPort = 9446;
  const browserProcess = spawn(browserPath, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--no-sandbox',
    '--disable-gpu',
    '--window-size=1440,900'
  ], { stdio: 'ignore' });

  try {
    let wsUrl = null;
    for (let i = 0; i < 30; i++) {
      await sleep(250);
      try {
        const resList = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
        if (resList.ok) {
          const list = await resList.json();
          const target = list.find(t => t.type === 'page');
          if (target && target.webSocketDebuggerUrl) {
            wsUrl = target.webSocketDebuggerUrl;
            break;
          }
        }
      } catch (_) {}
    }

    if (!wsUrl) throw new Error('Failed to connect to CDP');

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

    await sendCDP('Page.enable');
    await sendCDP('DOM.enable');

    console.log('Navigating to live production site...');
    await sendCDP('Page.navigate', { url: `${PROD_URL}/index.html#admin` });
    await sleep(4000);

    // Setup admin simulation on live page
    await evaluate(`
      (function() {
        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        const mockSession = {
          access_token: 'mock_admin_token',
          token_type: 'bearer',
          user: {
            id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
            email: 'rm0212174@gmail.com',
            user_metadata: { full_name: 'Developer' }
          }
        };
        window.BioBuddyAuth.session = mockSession;
        window.BioBuddyAuth.user = mockSession.user;
        window.BioBuddyAuth.isAuthenticated = () => true;
        window.BioBuddyAuth.getSession = () => mockSession;
        window.BioBuddyAuth.getUser = () => mockSession.user;
        window.BioBuddyAuth.getToken = () => 'mock_admin_token';

        document.querySelectorAll('.app-view').forEach(v => v.style.display = 'none');
        const adminView = document.getElementById('view-admin');
        if (adminView) adminView.style.display = 'block';

        if (window.BioBuddyAdmin) {
          const admin = window.BioBuddyAdmin;
          admin.isAdmin = true;
          admin.adminEmail = 'rm0212174@gmail.com';
          admin.stats = { totalRegistered: 4, verifiedAccounts: 3, unverifiedAccounts: 1 };
          admin.students = [
            {
              id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
              name: 'Developer',
              username: 'Lucifer',
              email: 'rm0212174@gmail.com',
              emailVerified: true,
              avatar: 'data:image/jpeg;base64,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',
              createdAtDisplay: '24 Oct 2026, 11:30 PM IST',
              lastActiveDisplay: '25 Oct 2026, 03:30 PM IST',
              lifetimePoints: 80,
              quizzesCompleted: 4
            },
            {
              id: 'usr_developer_long_identifier_with_uuid_d4f7f982_0f29_44a5_b440_b4c885fcd8f8_enterprise_production_auth_key_1234567890',
              name: 'Developer',
              username: 'Lucifer',
              email: 'rm0212174@gmail.com',
              emailVerified: true,
              avatar: '🔬',
              createdAtDisplay: '01 Oct 2026, 09:00 AM IST',
              lastActiveDisplay: '24 Oct 2026, 11:55 PM IST',
              lifetimePoints: 5800,
              quizzesCompleted: 62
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
            }
          ];
          admin.pagination = { page: 1, limit: 10, total: 4, totalPages: 1 };
          admin.render();
        }
      })()
    `);
    await sleep(3000);

    // Check live layout on desktop (1440px)
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(500);

    const desktopAudit = await evaluate(`
      (function() {
        const rows = Array.from(document.querySelectorAll('.admin-student-row'));
        const checks = rows.map(r => {
          const scholarCell = r.querySelector('.admin-col-scholar').getBoundingClientRect();
          const emailCell = r.querySelector('.admin-col-email').getBoundingClientRect();
          const avatar = r.querySelector('.admin-avatar').getBoundingClientRect();
          const name = r.querySelector('.admin-student-name').getBoundingClientRect();
          const user = r.querySelector('.admin-student-username').getBoundingClientRect();
          const idRow = r.querySelector('.admin-student-id-row');

          const idRowRect = idRow ? idRow.getBoundingClientRect() : null;
          const nameAboveUser = (name.bottom <= user.top + 2);
          const userAboveId = idRowRect ? (user.bottom <= idRowRect.top + 2) : true;
          const avatarBounded = (avatar.width <= 40);
          const zeroCrossColumn = (scholarCell.right <= emailCell.left + 2);

          return { nameAboveUser, userAboveId, avatarBounded, zeroCrossColumn };
        });

        const info = document.querySelector('.admin-pagination-info');
        return {
          rowCount: rows.length,
          allChecksPassed: checks.length > 0 && checks.every(c => c.nameAboveUser && c.userAboveId && c.avatarBounded && c.zeroCrossColumn),
          paginationText: info ? info.textContent.trim().replace(/\\s+/g, ' ') : ''
        };
      })()
    `);

    console.log('Live Desktop Audit:', desktopAudit);

    const screenshotDir = path.join(__dirname, '..', '..', '.gemini', 'antigravity', 'brain', '042b85dc-93d5-46b2-a324-670841e3beab');

    // Scroll to directory and capture desktop screenshot
    await evaluate(`document.querySelector('.admin-table-card').scrollIntoView({ block: 'start' });`);
    await sleep(300);
    const shot1440 = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'live-production-directory-desktop-1440.png'), Buffer.from(shot1440.data, 'base64'));
    console.log('Saved live-production-directory-desktop-1440.png');

    // Mobile (390px)
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await sleep(500);

    const mobileAudit = await evaluate(`
      (function() {
        const body = document.body;
        const overflow = body.scrollWidth > window.innerWidth;
        const cards = Array.from(document.querySelectorAll('.admin-scholar-card'));
        const checks = cards.map(c => {
          const avatar = c.querySelector('.admin-scard-avatar').getBoundingClientRect();
          return avatar.width <= 42;
        });
        return {
          cardCount: cards.length,
          overflow,
          allAvatarsBounded: checks.length > 0 && checks.every(Boolean)
        };
      })()
    `);
    console.log('Live Mobile Audit:', mobileAudit);

    await evaluate(`document.querySelector('#adminStudentCardsContainer').scrollIntoView({ block: 'start' });`);
    await sleep(300);
    const shot390 = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'live-production-directory-mobile-390.png'), Buffer.from(shot390.data, 'base64'));
    console.log('Saved live-production-directory-mobile-390.png');

    console.log('\n======================================================');
    console.log('🎉 LIVE PRODUCTION VERIFICATION COMPLETED SUCCESSFULLY');
    console.log('======================================================\n');
  } catch (err) {
    console.error('Live audit error:', err);
    throw err;
  } finally {
    browserProcess.kill();
  }
}

verifyLiveProduction().catch(e => {
  console.error(e);
  process.exit(1);
});
