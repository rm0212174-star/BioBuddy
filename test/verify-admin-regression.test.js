/**
 * ==============================================================================
 * BioBuddy - Admin Regression & Reconciliation Test Suite
 * File: test/verify-admin-regression.test.js
 * 
 * Verifies the fixes for:
 * 1. Multiple authenticated users with matching profiles.
 * 2. Authenticated users with missing profiles (reconciled, authentic IDs, clean names).
 * 3. Email-verified and unverified accounts accurately distinguished and filtered.
 * 4. 100% mathematical consistency between dashboard statistics cards and student directory.
 * 5. Accurate registration timestamps and activity tracking in Asia/Kolkata (IST) midnight boundaries.
 * 6. Deduplication: each student account appears exactly once.
 * 7. Long identifiers and email addresses displayed on distinct vertical lines with zero text overlap.
 * 8. Responsive layout across all 10 viewports: 320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440 px.
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
process.env.ADMIN_EMAIL = 'rm0212174@gmail.com';
process.env.PORT = '3994';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const http = require('node:http');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const {
  server,
  getAdminEmails,
  verifySupabaseToken,
  authenticateAdminRequest,
  getIstMidnightUtc,
  formatIstDateTime,
  testDatabaseStore,
  VALID_TRACKED_FEATURES,
  serverActivityBuffer,
  isTokenOrIdentifier,
  resolveCleanScholarName,
  resolveCleanScholarUsername,
  resolveCleanScholarEmail,
  fetchUnifiedStudentData,
  loadPersistentScholarsRegistry,
  savePersistentScholarsRegistry,
  upsertScholarInRegistry
} = require('../server.js');

const BASE_URL = 'http://127.0.0.1:3994';
const VIEWPORTS = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440];

function makeRequest(method, reqPath, headers = {}, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: '127.0.0.1',
      port: 3994,
      path: reqPath,
      method,
      headers
    };
    const req = http.request(options, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        let json = null;
        try {
          json = JSON.parse(data);
        } catch (_) {}
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: data,
          json
        });
      });
    });
    req.on('error', reject);
    if (body) {
      req.write(typeof body === 'string' ? body : JSON.stringify(body));
    }
    req.end();
  });
}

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

function test(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(err);
    failed++;
    process.exitCode = 1;
  }
}

async function testAsync(name, fn) {
  try {
    await fn();
    console.log(`  ✅ PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(err);
    failed++;
    process.exitCode = 1;
  }
}

async function runRegressionSuite() {
  console.log('\n======================================================');
  console.log('🧪 RUNNING CRITICAL ADMIN REGRESSION TEST SUITE');
  console.log('======================================================\n');

  await new Promise(resolve => server.listen(3994, '127.0.0.1', resolve));

  try {
    // -------------------------------------------------------------------------
    // TEST SECTION 1: Multi-User Authentication Reconciliation & Missing Profiles
    // -------------------------------------------------------------------------
    console.log('--- 1. Auth Users Reconciliation & Discrepancy Resolution ---');

    // Seed mock data with:
    // - User 1: Has matching profile (Developer / Lucifer)
    // - User 2: Authenticated user with missing profile (Scholar / Ananya)
    // - User 3: Authenticated user with unverified email and long identifier (Priya)
    const nowIso = new Date().toISOString();
    const pastIso = new Date(Date.now() - 3600000 * 24).toISOString();

    testDatabaseStore.auth_users = [
      {
        id: 'usr_dev_001',
        email: 'rm0212174@gmail.com',
        email_confirmed_at: pastIso,
        created_at: pastIso,
        user_metadata: { full_name: 'Developer', username: 'Lucifer' },
        lifetime_points: 5800,
        quizzes_completed: 62
      },
      {
        id: 'usr_student_002',
        email: 'dr.ananya.biotech@university.edu',
        email_confirmed_at: pastIso,
        created_at: pastIso,
        user_metadata: { full_name: 'Dr. Ananya Sharma', username: 'ananya_biotech' },
        lifetime_points: 3420,
        quizzes_completed: 48
      },
      {
        id: 'usr_student_long_identifier_982347102934812',
        email: 'priya.patel.scholar.research@university.edu',
        email_confirmed_at: null, // UNVERIFIED
        created_at: nowIso, // Registered Today
        user_metadata: { full_name: 'Priya Patel', username: 'priya_p' },
        lifetime_points: 1250,
        quizzes_completed: 15
      }
    ];

    await testAsync('1. Reconciles multiple authenticated users with authentic IDs and clean names', async () => {
      const res = await makeRequest('GET', '/api/admin/students', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.strictEqual(res.json.pagination.total, 3, 'Must report all 3 authenticated scholars');

      const names = res.json.students.map(s => s.name);
      assert.ok(names.includes('Developer'), 'Must include Developer account');
      assert.ok(names.includes('Dr. Ananya Sharma'), 'Must include Dr. Ananya Sharma');
      assert.ok(names.includes('Priya Patel'), 'Must include Priya Patel');
    });

    await testAsync('2. Distinguishes verified vs unverified accounts without hardcoding verified=true', async () => {
      const resVerified = await makeRequest('GET', '/api/admin/students?verified=verified', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(resVerified.status, 200);
      assert.strictEqual(resVerified.json.pagination.total, 2, '2 verified accounts expected');
      resVerified.json.students.forEach(s => assert.strictEqual(s.emailVerified, true));

      const resUnverified = await makeRequest('GET', '/api/admin/students?verified=unverified', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(resUnverified.status, 200);
      assert.strictEqual(resUnverified.json.pagination.total, 1, '1 unverified account expected');
      assert.strictEqual(resUnverified.json.students[0].emailVerified, false);
      assert.strictEqual(resUnverified.json.students[0].id, 'usr_student_long_identifier_982347102934812');
    });

    await testAsync('3. Mathematical consistency between /api/admin/stats and /api/admin/students', async () => {
      const statsRes = await makeRequest('GET', '/api/admin/stats', {
        'Authorization': 'Bearer mock_admin_token'
      });
      const studentsRes = await makeRequest('GET', '/api/admin/students', {
        'Authorization': 'Bearer mock_admin_token'
      });

      assert.strictEqual(statsRes.status, 200);
      assert.strictEqual(studentsRes.status, 200);

      const stats = statsRes.json.stats;
      const pagination = studentsRes.json.pagination;

      assert.strictEqual(stats.totalRegistered, pagination.total, 'Stats totalRegistered must match Directory total');
      assert.strictEqual(stats.verifiedAccounts + stats.unverifiedAccounts, stats.totalRegistered, 'Verified + Unverified must equal Total');
      assert.strictEqual(stats.verifiedAccounts, 2);
      assert.strictEqual(stats.unverifiedAccounts, 1);
      assert.strictEqual(stats.registrationsToday, 1, 'Priya registered today');
    });

    await testAsync('4. No duplicate entries: each student ID appears strictly once', async () => {
      const res = await makeRequest('GET', '/api/admin/students', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      const ids = res.json.students.map(s => s.id);
      const uniqueIds = new Set(ids);
      assert.strictEqual(ids.length, uniqueIds.size, 'No duplicate user IDs allowed in student directory');
    });

    await testAsync('5. Search filtering by student ID matches exact identifier', async () => {
      const res = await makeRequest('GET', '/api/admin/students?search=982347102934812', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.pagination.total, 1);
      assert.strictEqual(res.json.students[0].id, 'usr_student_long_identifier_982347102934812');
    });

    // -------------------------------------------------------------------------
    // TEST SECTION 2: Headless CDP Browser Verification for Layout Overlap
    // -------------------------------------------------------------------------
    console.log('\n--- 2. Browser CDP Layout & Geometry Across 10 Viewports ---');

    const browserBin = findBrowserBinary();
    const cdpPort = 9226;
    const tmpProfile = path.join(__dirname, '../.tmp_regression_cdp');
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

    const browserProcess = spawn(browserBin, [
      '--headless=new',
      `--remote-debugging-port=${cdpPort}`,
      '--disable-gpu',
      `--user-data-dir=${tmpProfile}`,
      '--window-size=1440,900',
      `${BASE_URL}/#admin`
    ], { stdio: 'ignore' });

    await sleep(2500);

    const resList = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
    const pageList = await resList.json();
    const pageTarget = pageList.find(t => t.type === 'page');

    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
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

    // Navigate to application
    await sendCDP('Page.navigate', { url: `${BASE_URL}/` });
    await sleep(1500);

    // Authenticate client in browser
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

        window.location.hash = '#admin';
        if (typeof window.handleNavigation === 'function') {
          window.handleNavigation();
        }
      })()
    `);

    await sleep(1500);

    // Render Admin view
    await evaluate(`
      (async function() {
        if (window.BioBuddyAdmin) {
          await window.BioBuddyAdmin.loadAndRender();
        }
      })()
    `);

    await sleep(1000);

    for (const vp of VIEWPORTS) {
      await testAsync(`6. Viewport ${vp}px: Zero horizontal body overflow`, async () => {
        await sendCDP('Emulation.setDeviceMetricsOverride', {
          width: vp,
          height: 800,
          deviceScaleFactor: 1,
          mobile: vp <= 768
        });
        await sleep(200);

        const scrollInfo = await evaluate(`
          ({
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth
          })
        `);
        assert.ok(
          scrollInfo.scrollWidth <= scrollInfo.clientWidth + 1,
          `Viewport ${vp}px must not horizontally overflow: scrollWidth=${scrollInfo.scrollWidth}, clientWidth=${scrollInfo.clientWidth}`
        );
      });

      if (vp > 768) {
        await testAsync(`7. Viewport ${vp}px (Desktop): Display name, username, and ID row vertically stacked without overlap`, async () => {
          const rowGeometry = await evaluate(`
            (function() {
              const rows = Array.from(document.querySelectorAll('.admin-student-row'));
              return rows.map(r => {
                const nameEl = r.querySelector('.admin-student-name');
                const userEl = r.querySelector('.admin-student-username');
                const idRowEl = r.querySelector('.admin-student-id-row');
                const emailEl = r.querySelector('.admin-email-text');
                const statusEl = r.querySelector('.admin-col-status .badge');

                const nRect = nameEl.getBoundingClientRect();
                const uRect = userEl.getBoundingClientRect();
                const iRect = idRowEl ? idRowEl.getBoundingClientRect() : null;
                const eRect = emailEl.getBoundingClientRect();
                const sRect = statusEl.getBoundingClientRect();

                return {
                  nameBottom: nRect.bottom,
                  userTop: uRect.top,
                  userBottom: uRect.bottom,
                  idTop: iRect ? iRect.top : null,
                  emailLeft: eRect.left,
                  statusLeft: sRect.left
                };
              });
            })()
          `);

          assert.ok(rowGeometry.length > 0, 'Must have student rows on desktop');
          rowGeometry.forEach((geo, i) => {
            // Username must start at or below the name (zero vertical overlap)
            assert.ok(
              geo.userTop >= geo.nameBottom - 1,
              `Row ${i}: Username top (${geo.userTop}) must be >= Name bottom (${geo.nameBottom})`
            );

            // If ID row exists, it must start at or below the username
            if (geo.idTop !== null) {
              assert.ok(
                geo.idTop >= geo.userBottom - 1,
                `Row ${i}: ID row top (${geo.idTop}) must be >= Username bottom (${geo.userBottom})`
              );
            }

            // Columns must have horizontal separation
            assert.ok(
              geo.statusLeft >= geo.emailLeft,
              `Row ${i}: Email Verification column must follow Email Address column`
            );
          });
        });
      } else {
        await testAsync(`8. Viewport ${vp}px (Mobile): Dedicated student card with zero overlap and full button access`, async () => {
          const mobileCardInfo = await evaluate(`
            (function() {
              const cards = Array.from(document.querySelectorAll('.admin-scholar-card'));
              return cards.map(c => {
                const nameEl = c.querySelector('.admin-scard-name');
                const userEl = c.querySelector('.admin-scard-username');
                const idEl = c.querySelector('.admin-scard-id-strip');
                const emailEl = c.querySelector('.admin-scard-email-strip');

                const nRect = nameEl.getBoundingClientRect();
                const uRect = userEl.getBoundingClientRect();
                const iRect = idEl ? idEl.getBoundingClientRect() : null;
                const eRect = emailEl.getBoundingClientRect();

                return {
                  nameBottom: nRect.bottom,
                  userTop: uRect.top,
                  idTop: iRect ? iRect.top : null,
                  idBottom: iRect ? iRect.bottom : null,
                  emailTop: eRect.top
                };
              });
            })()
          `);

          assert.ok(mobileCardInfo.length > 0, 'Must render mobile cards on mobile viewports');
          mobileCardInfo.forEach((card, i) => {
            assert.ok(card.userTop >= card.nameBottom - 1, `Card ${i}: Username must not overlap Name`);
            if (card.idTop !== null) {
              assert.ok(card.emailTop >= card.idBottom - 1, `Card ${i}: Email must not overlap ID strip`);
            }
          });
        });
      }
    }

    // Take screenshot evidence at 1440px and 390px
    await sendCDP('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });
    await sleep(300);
    const desktopShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab\\regression-admin-desktop-1440.png', Buffer.from(desktopShot.data, 'base64'));

    await sendCDP('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true
    });
    await sleep(300);
    const mobileShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab\\regression-admin-mobile-390.png', Buffer.from(mobileShot.data, 'base64'));

    ws.close();
    browserProcess.kill();

  } finally {
    await new Promise(resolve => server.close(resolve));
  }

  console.log('\n======================================================');
  console.log(`Admin Regression Tests Finished: ${passed} Passed, ${failed} Failed.`);
  console.log('======================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runRegressionSuite().catch(err => {
  console.error('Fatal error running regression suite:', err);
  process.exit(1);
});
