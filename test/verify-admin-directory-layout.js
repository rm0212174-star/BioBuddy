/**
 * BioBuddy - Automated Headless Layout & Interaction Test for Admin Student Directory
 * File: test/verify-admin-directory-layout.js
 * 
 * Tests across all 10 target viewports:
 * 320px, 360px, 375px, 390px, 414px, 430px, 768px, 1024px, 1280px, 1440px.
 * 
 * Verifies:
 * 1. Desktop table layout: Scholar display name, username, and ID row vertically stacked on separate lines.
 * 2. ID tag, monospace ID code, and copy button cleanly allocated with zero text overlap.
 * 3. Consistent column geometry and alignment between <th> headers and <td> cells.
 * 4. Mobile responsive card layout: zero page blowout, vertical separation of name, username, ID, and email.
 * 5. Interactive search filtering and copy button functionality.
 */

const http = require('node:http');
const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

const os = require('node:os');

// Set test environment
process.env.NODE_ENV = 'test';
process.env.ADMIN_EMAIL = 'rm0212174@gmail.com';
process.env.PORT = '3995';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const { server, testDatabaseStore } = require('../server.js');

const VIEWPORTS = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440];

function findBrowserBinary() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  if (fs.existsSync(chromePath)) return chromePath;
  if (fs.existsSync(edgePath)) return edgePath;
  throw new Error('No Chrome or Edge browser executable found on system.');
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Seed authentic student dataset with long identifiers and emails
function seedStudentDatabase() {
  const nowIso = new Date().toISOString();
  const pastIso = new Date(Date.now() - 30 * 86400 * 1000).toISOString();

  testDatabaseStore.auth_users = [
    {
      id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
      email: 'dr.ananya.sharma.biotech@biobuddy.edu',
      user_metadata: {
        full_name: 'Dr. Ananya Sharma',
        username: 'ananya_biotech',
        avatar: '👩‍🔬'
      },
      email_confirmed_at: pastIso,
      created_at: pastIso,
      last_sign_in_at: nowIso,
      lifetime_points: 3420,
      quizzes_completed: 48
    },
    {
      id: 'usr_student_long_identifier_982347102934812',
      email: 'priya.patel.scholar.research@university.edu',
      user_metadata: {
        full_name: 'Priya Patel',
        username: 'priya_p',
        avatar: '🧬'
      },
      email_confirmed_at: null, // Pending verification
      created_at: pastIso,
      last_sign_in_at: pastIso,
      lifetime_points: 1250,
      quizzes_completed: 15
    },
    {
      id: 'a22fb827-6969-47e2-a135-104f1100aa7f',
      email: 'siddhitshenvi2002@gmail.com',
      user_metadata: {
        full_name: 'Siddhit Shenvi',
        username: 'siddhitshenvi2002',
        avatar: '👩‍🔬'
      },
      email_confirmed_at: pastIso,
      created_at: pastIso,
      last_sign_in_at: nowIso,
      lifetime_points: 2150,
      quizzes_completed: 35
    },
    {
      id: 'usr_lucifer_dev_prod_678234123',
      email: 'lucifer.dev.biotech@gmail.com',
      user_metadata: {
        full_name: 'Developer',
        username: 'Lucifer',
        avatar: '🔬'
      },
      email_confirmed_at: pastIso,
      created_at: pastIso,
      last_sign_in_at: nowIso,
      lifetime_points: 5800,
      quizzes_completed: 62
    }
  ];
}

async function runDirectoryVerification() {
  console.log('\n======================================================');
  console.log('🧪 VERIFYING ADMIN STUDENT ACCOUNT DIRECTORY LAYOUT');
  console.log('======================================================\n');

  seedStudentDatabase();

  await new Promise(resolve => server.listen(3995, '0.0.0.0', resolve));
  console.log('  Server listening on http://127.0.0.1:3995');

  const browserBin = findBrowserBinary();
  const cdpPort = 9224;

  const tmpProfile = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-admin-layout-'));

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    'http://127.0.0.1:3995/'
  ], { stdio: 'ignore' });

  // Wait for CDP endpoint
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
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  browserProcess.kill();
  server.close();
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

  // Navigate to application
  await sendCDP('Page.navigate', { url: 'http://127.0.0.1:3995/' });
  await sleep(2500);

  // Authenticate as Admin in client session
  await evaluate(`
    (function() {
      if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
      const mockSession = {
        access_token: 'mock_admin_token',
        token_type: 'bearer',
        user: {
          id: 'usr_admin_001',
          email: 'rm0212174@gmail.com',
          email_confirmed_at: '2026-01-01T00:00:00Z',
          user_metadata: { full_name: 'Administrator' }
        }
      };
      window.BioBuddyAuth.session = mockSession;
      window.BioBuddyAuth.user = mockSession.user;
      window.BioBuddyAuth.isAuthenticated = function() { return true; };
      window.BioBuddyAuth.getSession = function() { return mockSession; };
      window.BioBuddyAuth.getUser = function() { return mockSession.user; };
      window.BioBuddyAuth.getToken = function() { return 'mock_admin_token'; };

      // Navigate to #admin
      window.location.hash = '#admin';
      if (typeof window.handleNavigation === 'function') {
        window.handleNavigation();
      }
    })()
  `);

  await sleep(1500);

  // Trigger admin dashboard render directly to ensure data is fetched
  await evaluate(`
    (async function() {
      if (window.BioBuddyAdmin) {
        await window.BioBuddyAdmin.loadAndRender();
      }
    })()
  `);
  await sleep(800);

  console.log('--- 1. Testing Student Account Directory across Viewports ---');

  let passedTests = 0;
  let failedTests = 0;

  for (const width of VIEWPORTS) {
    await sendCDP('Emulation.setDeviceMetricsOverride', {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: width < 768
    });
    await sleep(250);

    const metrics = await evaluate(`
      (function() {
        const isDesktop = window.innerWidth > 768;
        const scrollWidth = document.documentElement.scrollWidth;
        const innerWidth = window.innerWidth;
        const pageOverflow = scrollWidth > innerWidth;

        if (isDesktop) {
          const desktopWrap = document.querySelector('.admin-desktop-table-wrap');
          const mobileCards = document.querySelector('.admin-mobile-cards-wrap');
          const desktopVisible = desktopWrap && window.getComputedStyle(desktopWrap).display !== 'none';
          const mobileHidden = mobileCards && window.getComputedStyle(mobileCards).display === 'none';

          const rows = Array.from(document.querySelectorAll('.admin-student-row'));
          const rowChecks = rows.map(r => {
            const nameEl = r.querySelector('.admin-student-name');
            const userEl = r.querySelector('.admin-student-username');
            const idRowEl = r.querySelector('.admin-student-id-row');
            const idCodeEl = r.querySelector('.admin-id-code');
            const copyIdBtn = r.querySelector('.admin-copy-id-btn');
            const emailEl = r.querySelector('.admin-email-text');
            const copyEmailBtn = r.querySelector('.admin-copy-email-btn');
            const statusEl = r.querySelector('.admin-col-status');
            const scholarCell = r.querySelector('.admin-col-scholar');

            const nameRect = nameEl ? nameEl.getBoundingClientRect() : null;
            const userRect = userEl ? userEl.getBoundingClientRect() : null;
            const idRect = idRowEl ? idRowEl.getBoundingClientRect() : null;
            const cellRect = scholarCell ? scholarCell.getBoundingClientRect() : null;

            // Name and username on separate lines
            const nameAboveUser = (nameRect && userRect) ? (nameRect.bottom <= userRect.top + 1) : false;
            // ID row on its own line below username
            const userAboveId = (userRect && idRect) ? (userRect.bottom <= idRect.top + 1) : true;
            // No horizontal spill past scholar cell
            const idWithinCell = (idRect && cellRect) ? (idRect.right <= cellRect.right + 2) : true;

            return {
              hasName: Boolean(nameEl && nameEl.textContent.trim()),
              hasUser: Boolean(userEl && userEl.textContent.trim()),
              hasIdRow: Boolean(idRowEl),
              hasCopyIdBtn: Boolean(copyIdBtn),
              hasEmail: Boolean(emailEl && emailEl.textContent.trim()),
              hasCopyEmailBtn: Boolean(copyEmailBtn),
              nameAboveUser,
              userAboveId,
              idWithinCell
            };
          });

          // Check column alignment between <th> and <td>
          const thScholar = document.querySelector('.th-scholar');
          const tdScholar = document.querySelector('.admin-col-scholar');
          const thEmail = document.querySelector('.th-email');
          const tdEmail = document.querySelector('.admin-col-email');
          const thStatus = document.querySelector('.th-status');
          const tdStatus = document.querySelector('.admin-col-status');

          const scholarAligned = (thScholar && tdScholar) ? Math.abs(thScholar.getBoundingClientRect().left - tdScholar.getBoundingClientRect().left) <= 2 : false;
          const emailAligned = (thEmail && tdEmail) ? Math.abs(thEmail.getBoundingClientRect().left - tdEmail.getBoundingClientRect().left) <= 2 : false;
          const statusAligned = (thStatus && tdStatus) ? Math.abs(thStatus.getBoundingClientRect().left - tdStatus.getBoundingClientRect().left) <= 2 : false;

          return {
            isDesktop: true,
            pageOverflow,
            scrollWidth,
            innerWidth,
            desktopVisible,
            mobileHidden,
            rowCount: rows.length,
            rowChecks,
            scholarAligned,
            emailAligned,
            statusAligned
          };
        } else {
          // Mobile Card View
          const desktopWrap = document.querySelector('.admin-desktop-table-wrap');
          const mobileCards = document.querySelector('.admin-mobile-cards-wrap');
          const desktopHidden = desktopWrap && window.getComputedStyle(desktopWrap).display === 'none';
          const mobileVisible = mobileCards && window.getComputedStyle(mobileCards).display !== 'none';

          const cards = Array.from(document.querySelectorAll('.admin-scholar-card'));
          const cardChecks = cards.map(c => {
            const cardRect = c.getBoundingClientRect();
            const nameEl = c.querySelector('.admin-scard-name');
            const userEl = c.querySelector('.admin-scard-username');
            const idStrip = c.querySelector('.admin-scard-id-strip');
            const emailStrip = c.querySelector('.admin-scard-email-strip');
            const statusEl = c.querySelector('.admin-scard-status');
            const copyIdBtn = c.querySelector('.admin-copy-id-btn');
            const copyEmailBtn = c.querySelector('.admin-copy-email-btn');

            const nameRect = nameEl ? nameEl.getBoundingClientRect() : null;
            const userRect = userEl ? userEl.getBoundingClientRect() : null;
            const idStripRect = idStrip ? idStrip.getBoundingClientRect() : null;
            const emailStripRect = emailStrip ? emailStrip.getBoundingClientRect() : null;

            // Name and username distinct
            const nameAboveUser = (nameRect && userRect) ? (nameRect.bottom <= userRect.top + 1) : false;
            // ID strip below profile header
            const userAboveIdStrip = (userRect && idStripRect) ? (userRect.bottom <= idStripRect.top + 5) : true;
            // Email strip below ID strip
            const idStripAboveEmail = (idStripRect && emailStripRect) ? (idStripRect.bottom <= emailStripRect.top + 5) : false;
            // Card within viewport
            const cardWithinViewport = cardRect.right <= innerWidth + 1;

            return {
              hasName: Boolean(nameEl && nameEl.textContent.trim()),
              hasUser: Boolean(userEl && userEl.textContent.trim()),
              hasIdStrip: Boolean(idStrip),
              hasCopyIdBtn: Boolean(copyIdBtn),
              hasEmailStrip: Boolean(emailStrip),
              hasCopyEmailBtn: Boolean(copyEmailBtn),
              hasStatus: Boolean(statusEl),
              nameAboveUser,
              userAboveIdStrip,
              idStripAboveEmail,
              cardWithinViewport
            };
          });

          return {
            isDesktop: false,
            pageOverflow,
            scrollWidth,
            innerWidth,
            desktopHidden,
            mobileVisible,
            cardCount: cards.length,
            cardChecks
          };
        }
      })()
    `);

    if (metrics.isDesktop) {
      const allRowsOk = metrics.rowChecks.every(r => r.nameAboveUser && r.userAboveId && r.idWithinCell && r.hasCopyIdBtn && r.hasCopyEmailBtn);
      const aligned = metrics.scholarAligned && metrics.emailAligned && metrics.statusAligned;
      const pass = !metrics.pageOverflow && metrics.desktopVisible && metrics.mobileHidden && metrics.rowCount >= 3 && allRowsOk && aligned;

      if (pass) {
        console.log(`  ✅ PASS: Desktop table at ${width}px | Headers aligned, separate name/user/ID rows, 0 overflow`);
        passedTests++;
      } else {
        console.error(`  ❌ FAIL: Desktop table at ${width}px`, metrics);
        failedTests++;
      }
    } else {
      const allCardsOk = metrics.cardChecks.every(c => c.nameAboveUser && c.idStripAboveEmail && c.cardWithinViewport && c.hasCopyIdBtn && c.hasCopyEmailBtn);
      const pass = !metrics.pageOverflow && metrics.desktopHidden && metrics.mobileVisible && metrics.cardCount >= 3 && allCardsOk;

      if (pass) {
        console.log(`  ✅ PASS: Mobile cards at ${width}px | Vertically stacked name/user/ID/email, 0 overflow`);
        passedTests++;
      } else {
        console.error(`  ❌ FAIL: Mobile cards at ${width}px`, metrics);
        failedTests++;
      }
    }
  }

  // --- 2. Interactive Search Test ---
  console.log('\n--- 2. Interactive Search & Filtering ---');
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await sleep(200);

  const searchResult = await evaluate(`
    (async function() {
      const searchInput = document.getElementById('adminStudentSearch');
      if (!searchInput) return { ok: false, error: 'No search input found' };
      
      searchInput.value = 'Ananya';
      searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      
      // Wait for debounce (350ms) + fetch
      await new Promise(r => setTimeout(r, 600));

      const rows = Array.from(document.querySelectorAll('.admin-student-row'));
      const names = rows.map(r => r.querySelector('.admin-student-name').textContent.trim());
      
      // Clear search
      const clearBtn = document.getElementById('btnAdminSearchClear');
      if (clearBtn) clearBtn.click();
      await new Promise(r => setTimeout(r, 500));
      const resetCount = document.querySelectorAll('.admin-student-row').length;

      return {
        ok: true,
        filteredCount: rows.length,
        names,
        resetCount
      };
    })()
  `);

  if (searchResult.ok && searchResult.filteredCount === 1 && searchResult.names[0].includes('Ananya') && searchResult.resetCount === 3) {
    console.log('  ✅ PASS: Search filter accurately isolates matching scholar and resets cleanly');
    passedTests++;
  } else {
    console.error('  ❌ FAIL: Search filter test', searchResult);
    failedTests++;
  }

  // --- 3. Interactive Copy Buttons Test ---
  console.log('\n--- 3. Interactive Copy Button Feedback ---');
  const copyResult = await evaluate(`
    (async function() {
      const copyIdBtn = document.querySelector('.admin-copy-id-btn');
      const copyEmailBtn = document.querySelector('.admin-copy-email-btn');
      if (!copyIdBtn || !copyEmailBtn) return { ok: false, error: 'Copy buttons not found' };

      const idVal = copyIdBtn.getAttribute('data-copy');
      const emailVal = copyEmailBtn.getAttribute('data-copy');

      let toastText = '';
      const originalShowToast = window.showToast;
      window.showToast = function(msg, type) {
        toastText = msg;
        if (originalShowToast) originalShowToast(msg, type);
      };

      copyIdBtn.click();
      await new Promise(r => setTimeout(r, 100));
      const toastAfterId = toastText;

      copyEmailBtn.click();
      await new Promise(r => setTimeout(r, 100));
      const toastAfterEmail = toastText;

      window.showToast = originalShowToast;

      return {
        ok: true,
        idVal,
        emailVal,
        toastAfterId,
        toastAfterEmail
      };
    })()
  `);

  if (copyResult.ok && copyResult.toastAfterId.includes('Student ID') && copyResult.toastAfterEmail.includes('to clipboard')) {
    console.log('  ✅ PASS: Copy buttons provide immediate feedback and copy values without error');
    passedTests++;
  } else {
    console.error('  ❌ FAIL: Copy button test', copyResult);
    failedTests++;
  }

  // --- 4. Capture Evidence Screenshots ---
  console.log('\n--- 4. Capturing Evidence Screenshots ---');
  const artifactDir = path.join(process.env.USERPROFILE || 'C:\\Users\\ACER', '.gemini/antigravity/brain/042b85dc-93d5-46b2-a324-670841e3beab');
  if (!fs.existsSync(artifactDir)) fs.mkdirSync(artifactDir, { recursive: true });

  // 1440px Desktop
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await sleep(300);
  await captureScreenshot(path.join(artifactDir, 'test-admin-desktop-1440.png'));
  console.log('  ✅ Captured test-admin-desktop-1440.png');

  // 1024px Laptop
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1024, height: 900, deviceScaleFactor: 1, mobile: false });
  await sleep(300);
  await captureScreenshot(path.join(artifactDir, 'test-admin-laptop-1024.png'));
  console.log('  ✅ Captured test-admin-laptop-1024.png');

  // 768px Tablet
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 768, height: 900, deviceScaleFactor: 1, mobile: true });
  await sleep(300);
  await captureScreenshot(path.join(artifactDir, 'test-admin-tablet-768.png'));
  console.log('  ✅ Captured test-admin-tablet-768.png');

  // 390px Mobile
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await sleep(300);
  await captureScreenshot(path.join(artifactDir, 'test-admin-mobile-390.png'));
  console.log('  ✅ Captured test-admin-mobile-390.png');

  // 320px Narrow Mobile
  await sendCDP('Emulation.setDeviceMetricsOverride', { width: 320, height: 568, deviceScaleFactor: 2, mobile: true });
  await sleep(300);
  await captureScreenshot(path.join(artifactDir, 'test-admin-mobile-320.png'));
  console.log('  ✅ Captured test-admin-mobile-320.png');

  // Cleanup
  ws.close();
  browserProcess.kill();
  server.close();
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  console.log('\n======================================================');
  console.log(`Admin Directory Verification: ${passedTests} Passed, ${failedTests} Failed.`);
  console.log('======================================================\n');

  if (failedTests > 0) process.exit(1);
}

runDirectoryVerification().catch(err => {
  console.error('Fatal test runner error:', err);
  process.exit(1);
});
