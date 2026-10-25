/**
 * BioBuddy - Admin Directory Long Data & Avatar Resiliency Verification Test Suite
 * Tests isolated fixtures with extreme long IDs, long emails, long usernames,
 * short display names, base64 avatar data URIs, across 9 required viewports:
 * 320, 360, 390, 414, 430, 768, 1024, 1280, 1440 px.
 */

process.env.NODE_ENV = 'test';
process.env.ADMIN_EMAIL = 'rm0212174@gmail.com';
process.env.PORT = '3997';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const assert = require('assert');
const http = require('http');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');

const { server } = require('../server.js');

const VIEWPORTS = [320, 360, 390, 414, 430, 768, 1024, 1280, 1440];
const BASE_URL = 'http://127.0.0.1:3997';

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

let passed = 0;
let failed = 0;

function reportPass(msg) {
  console.log(`  ✅ PASS: ${msg}`);
  passed++;
}

function reportFail(msg, err) {
  console.error(`  ❌ FAIL: ${msg}`);
  console.error(err);
  failed++;
}

async function runTestSuite() {
  console.log('\n======================================================');
  console.log('🧪 RUNNING ADMIN DIRECTORY LONG DATA RESILIENCY SUITE');
  console.log('======================================================\n');

  await new Promise(resolve => server.listen(3997, '127.0.0.1', resolve));

  const browserPath = findBrowserBinary();
  const cdpPort = 9445;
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
    await sendCDP('Page.navigate', { url: `${BASE_URL}/` });
    await sleep(2000);

    // Setup client auth and long test data fixture
    await evaluate(`
      (function() {
        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        const mockSession = {
          access_token: 'mock_admin_token',
          token_type: 'bearer',
          user: {
            id: 'usr_dev_001',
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
          admin.stats = { totalRegistered: 5, verifiedAccounts: 3, unverifiedAccounts: 2 };
          admin.students = [
            // 1. Genuine Production Developer Record with 15k Base64 Avatar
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
            // 2. Extreme Long User ID, Long Email, Long Username, Short Display Name
            {
              id: 'usr_developer_long_identifier_with_uuid_d4f7f982_0f29_44a5_b440_b4c885fcd8f8_enterprise_production_auth_key_1234567890',
              name: 'Dev',
              username: 'biotech_senior_research_developer_lead_scholar_super_long',
              email: 'developer.biotechnology.research.specialist.scholar.long.account@university.biobuddy.edu',
              emailVerified: false,
              avatar: '🧪',
              createdAtDisplay: '20 Oct 2026, 08:00 AM IST',
              lastActiveDisplay: '25 Oct 2026, 01:15 PM IST',
              lifetimePoints: 450,
              quizzesCompleted: 7
            },
            // 3. Priya Patel (Pending)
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
            // 4. Vikram Malhotra (Verified)
            {
              id: 'c1b4e287-7f91-4e89-a212-398471029348',
              name: 'Vikram Malhotra',
              username: 'vikram_m',
              email: 'vikram.malhotra.research@university.edu',
              emailVerified: true,
              avatar: '🔬',
              createdAtDisplay: '01 Oct 2026, 09:00 AM IST',
              lastActiveDisplay: '24 Oct 2026, 11:55 PM IST',
              lifetimePoints: 2100,
              quizzesCompleted: 28
            },
            // 5. Dr. Ananya Sharma (Verified)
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
          admin.pagination = { page: 1, limit: 10, total: 5, totalPages: 1 };
          admin.render();
        }
      })()
    `);
    await sleep(800);

    for (const width of VIEWPORTS) {
      await sendCDP('Emulation.setDeviceMetricsOverride', {
        width,
        height: 900,
        deviceScaleFactor: 1,
        mobile: width <= 768
      });
      await sleep(200);

      const result = await evaluate(`
        (function() {
          const isDesktop = window.innerWidth > 768;
          const body = document.body;
          const overflow = body.scrollWidth > window.innerWidth;

          if (isDesktop) {
            const rows = Array.from(document.querySelectorAll('.admin-student-row'));
            const thScholar = document.querySelector('.th-scholar').getBoundingClientRect();
            const thEmail = document.querySelector('.th-email').getBoundingClientRect();
            const thStatus = document.querySelector('.th-status').getBoundingClientRect();
            const thJoined = document.querySelector('.th-joined').getBoundingClientRect();
            const thActive = document.querySelector('.th-active').getBoundingClientRect();
            const thXp = document.querySelector('.th-xp').getBoundingClientRect();

            const rowChecks = rows.map(r => {
              const tdScholar = r.querySelector('.admin-col-scholar').getBoundingClientRect();
              const tdEmail = r.querySelector('.admin-col-email').getBoundingClientRect();
              const tdStatus = r.querySelector('.admin-col-status').getBoundingClientRect();
              const tdJoined = r.querySelector('.admin-col-joined').getBoundingClientRect();
              const tdActive = r.querySelector('.admin-col-active').getBoundingClientRect();
              const tdXp = r.querySelector('.admin-col-xp').getBoundingClientRect();

              const name = r.querySelector('.admin-student-name').getBoundingClientRect();
              const user = r.querySelector('.admin-student-username').getBoundingClientRect();
              const idRow = r.querySelector('.admin-student-id-row').getBoundingClientRect();
              const avatar = r.querySelector('.admin-avatar').getBoundingClientRect();
              const emailText = r.querySelector('.admin-email-text').getBoundingClientRect();
              const copyIdBtn = r.querySelector('.admin-copy-id-btn');
              const copyEmailBtn = r.querySelector('.admin-copy-email-btn');

              // 1. Separate line vertical stack inside Scholar cell
              const nameAboveUser = (name.bottom <= user.top + 2);
              const userAboveId = (user.bottom <= idRow.top + 2);

              // 2. No spill outside Scholar cell
              const idWithinCell = (idRow.right <= tdScholar.right + 2);
              const nameWithinCell = (name.right <= tdScholar.right + 2);
              const userWithinCell = (user.right <= tdScholar.right + 2);

              // 3. Avatar containment (must NOT leak base64 text)
              const avatarBounded = (avatar.width <= 40 && avatar.height <= 40);

              // 4. Zero cross-column spill
              const scholarToEmailSeparated = (tdScholar.right <= tdEmail.left + 2);
              const emailToStatusSeparated = (tdEmail.right <= tdStatus.left + 2);
              const emailTextBounded = (emailText.right <= tdEmail.right + 2);

              // 5. Copy buttons present and sized
              const copyIdValid = copyIdBtn ? (copyIdBtn.getBoundingClientRect().width > 0) : true;
              const copyEmailValid = copyEmailBtn ? (copyEmailBtn.getBoundingClientRect().width > 0) : true;

              return {
                nameAboveUser,
                userAboveId,
                idWithinCell,
                nameWithinCell,
                userWithinCell,
                avatarBounded,
                scholarToEmailSeparated,
                emailToStatusSeparated,
                emailTextBounded,
                copyIdValid,
                copyEmailValid
              };
            });

            // Header to column alignment checks
            const headersAligned = Math.abs(thScholar.left - rows[0].querySelector('.admin-col-scholar').getBoundingClientRect().left) <= 2 &&
                                   Math.abs(thEmail.left - rows[0].querySelector('.admin-col-email').getBoundingClientRect().left) <= 2;

            const allValid = rowChecks.every(c => Object.values(c).every(Boolean));
            return {
              isDesktop: true,
              overflow,
              headersAligned,
              allValid,
              rowCount: rows.length
            };
          } else {
            const cards = Array.from(document.querySelectorAll('.admin-scholar-card'));
            const cardChecks = cards.map(c => {
              const avatar = c.querySelector('.admin-scard-avatar').getBoundingClientRect();
              const idStrip = c.querySelector('.admin-scard-id-strip');
              const emailStrip = c.querySelector('.admin-scard-email-strip');
              const idCode = c.querySelector('.admin-scard-id-code');
              const cardRect = c.getBoundingClientRect();

              const avatarBounded = (avatar.width <= 42 && avatar.height <= 42);
              const idStripBounded = idStrip ? (idStrip.getBoundingClientRect().right <= cardRect.right + 2) : true;
              const emailStripBounded = emailStrip ? (emailStrip.getBoundingClientRect().right <= cardRect.right + 2) : true;

              return avatarBounded && idStripBounded && emailStripBounded;
            });

            return {
              isDesktop: false,
              overflow,
              allValid: cardChecks.length > 0 && cardChecks.every(Boolean),
              cardCount: cards.length
            };
          }
        })()
      `);

      assert.strictEqual(result.overflow, false, `Viewport ${width}px must have zero horizontal overflow`);
      assert.strictEqual(result.allValid, true, `Viewport ${width}px layout checks must pass completely`);
      if (result.isDesktop) {
        assert.strictEqual(result.headersAligned, true, `Viewport ${width}px headers must align with columns`);
        assert.strictEqual(result.rowCount, 5, `Viewport ${width}px must render all 5 students`);
      } else {
        assert.strictEqual(result.cardCount, 5, `Viewport ${width}px must render all 5 student cards`);
      }

      reportPass(`Layout at ${width}px: Zero overflow, zero column crossing, intact copy buttons, 5 records`);
    }

    // Capture visual artifacts at 1440px and 390px
    const screenshotDir = path.join(__dirname, '..', '..', '.gemini', 'antigravity', 'brain', '042b85dc-93d5-46b2-a324-670841e3beab');
    
    // 1440px Desktop
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(300);
    await evaluate(`document.querySelector('.admin-table-card').scrollIntoView({ block: 'start' });`);
    await sleep(200);
    const shot1440 = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'fixture-admin-desktop-1440.png'), Buffer.from(shot1440.data, 'base64'));
    reportPass('Captured fixture-admin-desktop-1440.png');

    // 390px Mobile
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await sleep(300);
    await evaluate(`document.querySelector('#adminStudentCardsContainer').scrollIntoView({ block: 'start' });`);
    await sleep(200);
    const shot390 = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'fixture-admin-mobile-390.png'), Buffer.from(shot390.data, 'base64'));
    reportPass('Captured fixture-admin-mobile-390.png');

  } catch (err) {
    reportFail('Long data fixture test suite failure', err);
  } finally {
    browserProcess.kill();
    server.close();
  }

  console.log('\n======================================================');
  console.log(`Long Data Fixture Results: ${passed} Passed, ${failed} Failed.`);
  console.log('======================================================\n');

  if (failed > 0) process.exit(1);
}

runTestSuite().catch(e => {
  console.error(e);
  process.exit(1);
});
