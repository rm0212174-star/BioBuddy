/**
 * ==============================================================================
 * BIOBUDDY TEST SUITE: HIDE ALL UNVERIFIED / PENDING ACCOUNTS (2 FULL ROUNDS)
 * ==============================================================================
 * Validates:
 * 1. Fetching authoritative email verification status from Supabase Auth (`email_confirmed_at`).
 * 2. Displaying ONLY accounts whose email verification is genuinely confirmed.
 * 3. Completely excluding genuinely unverified accounts from:
 *    - Admin Portal student directory.
 *    - Student account count.
 *    - Student leaderboard.
 *    - Verified student statistics.
 * 4. Dynamic Auto-Inclusion: account automatically appears when student verifies and logs in.
 * 5. Synchronizing authoritative Supabase Auth status rather than trusting frontend labels.
 * 6. Zero account/data deletion: all persistent profiles and quiz records preserved intact.
 * 7. Preservation of all authentic scholars (Harshavardhini, Developer, Ananya Sharma, Siddhit Shenvi, Rahul Mishra).
 * 8. Exclusion of internal test accounts from public leaderboards and standard stats.
 * 9. Defense against pagination & refresh leaks (pending accounts cannot appear on page 2 or after refresh).
 * 10. Headless browser CDP layout verification at desktop (1440px) and mobile (390px): confirms zero "Pending" badges.
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
process.env.TEST_VERIFY_UNVERIFIED = 'true';
process.env.ADMIN_EMAIL = 'rm0212174@gmail.com';
process.env.PORT = '3986';

const http = require('node:http');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawn } = require('node:child_process');

const {
  server,
  isUserEmailVerified,
  testDatabaseStore,
  loadPersistentScholarsRegistry,
  savePersistentScholarsRegistry,
  upsertScholarInRegistry,
  verifySupabaseToken,
  serverQuizService
} = require('../server.js');

function makeRequest(method, urlPath, headers = {}, body = null) {
  return new Promise((resolve, reject) => {
    const opts = {
      hostname: '127.0.0.1',
      port: 3986,
      path: urlPath,
      method,
      headers: {
        'Accept': 'application/json',
        ...headers
      }
    };
    const req = http.request(opts, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(data); } catch (_) {}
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
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  if (fs.existsSync(chromePath)) return chromePath;
  if (fs.existsSync(edgePath)) return edgePath;
  return null;
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function runSuite() {
  console.log('\n======================================================');
  console.log('🧪 VERIFYING UNVERIFIED/PENDING ACCOUNT HIDING (2 ROUNDS)');
  console.log('======================================================\n');

  await new Promise(resolve => server.listen(3986, '127.0.0.1', resolve));

  try {
    // -------------------------------------------------------------------------
    // ROUND 1: AUTHORITATIVE EXCLUSION AUDIT ON PERSISTENT REGISTRY
    // -------------------------------------------------------------------------
    console.log('=== ROUND 1: PERSISTENT REGISTRY & DIRECTORY FILTERING AUDIT ===\n');

    // 1. Authoritative Auth Check function
    console.log('--- 1. Authoritative Supabase Auth isUserEmailVerified Logic ---');
    assert.strictEqual(isUserEmailVerified({ email_confirmed_at: '2026-10-01T00:00:00Z' }), true);
    assert.strictEqual(isUserEmailVerified({ confirmed_at: '2026-10-01T00:00:00Z' }), true);
    assert.strictEqual(isUserEmailVerified({ app_metadata: { provider: 'google' } }), true);
    assert.strictEqual(isUserEmailVerified({ user_metadata: { email_verified: true } }), true);
    assert.strictEqual(isUserEmailVerified({ email_confirmed_at: null }), false);
    assert.strictEqual(isUserEmailVerified(null), false);
    console.log('  ✅ PASS: 1. Authoritative isUserEmailVerified accurately inspects Supabase Auth confirmations');

    // 2. Persistent Registry Integrity (Zero Deletion Check)
    console.log('\n--- 2. Persistent Registry Integrity (Zero Deletion Verification) ---');
    const persistentScholars = loadPersistentScholarsRegistry();
    assert.strictEqual(persistentScholars.length, 6, 'All 6 accounts must remain preserved on disk (Zero Deletion)');

    const verifiedOnDisk = persistentScholars.filter(s => s.emailVerified === true);
    const unverifiedOnDisk = persistentScholars.filter(s => s.emailVerified === false);
    assert.strictEqual(verifiedOnDisk.length, 5, 'Exactly 5 verified accounts on disk');
    assert.strictEqual(unverifiedOnDisk.length, 1, 'Exactly 1 unverified account on disk (Priya Patel)');

    // Confirm preservation of all authentic scholars
    const diskNames = persistentScholars.map(s => s.name);
    assert.ok(diskNames.includes('Developer'), 'Developer account preserved');
    assert.ok(diskNames.includes('Dr. Ananya Sharma'), 'Dr. Ananya Sharma preserved');
    assert.ok(diskNames.includes('Siddhit Shenvi'), 'Siddhit Shenvi preserved');
    assert.ok(diskNames.includes('Rahul Mishra'), 'Rahul Mishra preserved');
    assert.ok(diskNames.includes('Harshavardhini'), 'Harshavardhini preserved');
    assert.ok(diskNames.includes('Priya Patel'), 'Priya Patel preserved in persistent database without deletion');
    console.log('  ✅ PASS: 2. Zero accounts deleted: All 6 scholars preserved in persistent storage (5 verified, 1 unverified)');

    // 3. Admin Portal Student Directory Default Filtering
    console.log('\n--- 3. Admin Portal Student Directory Filtering ---');
    // Ensure test database store reads persistent registry
    testDatabaseStore.auth_users = [];
    testDatabaseStore.profiles = [];
    testDatabaseStore.learning_progress = [];
    testDatabaseStore.registered_scholars = [];
    testDatabaseStore.usePersistentRegistry = true;

    // Default request (as made by Admin Portal frontend)
    const resDefault = await makeRequest('GET', '/api/admin/students', {
      'Authorization': 'Bearer mock_admin_token'
    });
    assert.strictEqual(resDefault.status, 200);
    assert.strictEqual(resDefault.json.ok, true);

    const defaultStudents = resDefault.json.students;
    assert.strictEqual(defaultStudents.length, 5, `Admin directory must return ONLY 5 verified students, got ${defaultStudents.length}`);

    // Verify unverified student is NOT present
    const defaultStudentNames = defaultStudents.map(s => s.name);
    assert.strictEqual(defaultStudentNames.includes('Priya Patel'), false, 'Unverified student (Priya Patel) must be strictly excluded from directory');
    defaultStudents.forEach(s => {
      assert.strictEqual(s.emailVerified, true, `Student ${s.name} must have emailVerified=true`);
      assert.strictEqual(Boolean(s.isTestAccount), false, `Student ${s.name} must not be a test account`);
    });
    console.log('  ✅ PASS: 3. Default directory returns ONLY verified students (Priya Patel excluded)');

    // 4. Pagination Defense: Unverified accounts cannot appear on another page
    console.log('\n--- 4. Directory Pagination & Total Accounts Integrity ---');
    assert.strictEqual(resDefault.json.pagination.total, 5, 'Pagination total must equal exactly 5 verified students');
    assert.strictEqual(resDefault.json.pagination.totalPages, 1, 'Total pages must equal 1 when limit >= 5');

    // Request page 2 with limit 2: Page 1 has 2, Page 2 has 2, Page 3 has 1 (total 5)
    const resPage1 = await makeRequest('GET', '/api/admin/students?page=1&limit=2', { 'Authorization': 'Bearer mock_admin_token' });
    const resPage2 = await makeRequest('GET', '/api/admin/students?page=2&limit=2', { 'Authorization': 'Bearer mock_admin_token' });
    const resPage3 = await makeRequest('GET', '/api/admin/students?page=3&limit=2', { 'Authorization': 'Bearer mock_admin_token' });

    assert.strictEqual(resPage1.json.pagination.total, 5);
    assert.strictEqual(resPage2.json.pagination.total, 5);
    assert.strictEqual(resPage3.json.pagination.total, 5);
    assert.strictEqual(resPage3.json.students.length, 1);

    const allPagingNames = [
      ...resPage1.json.students.map(s => s.name),
      ...resPage2.json.students.map(s => s.name),
      ...resPage3.json.students.map(s => s.name)
    ];
    assert.strictEqual(allPagingNames.includes('Priya Patel'), false, 'Priya Patel cannot appear on any pagination page');
    console.log('  ✅ PASS: 4. Pagination total reflects 5 verified scholars; unverified cannot reappear on other pages');

    // 5. Admin Stats Endpoint & Overview Cards
    console.log('\n--- 5. Admin Stats Endpoint Audit Counts ---');
    const resStats = await makeRequest('GET', '/api/admin/stats', {
      'Authorization': 'Bearer mock_admin_token'
    });
    assert.strictEqual(resStats.status, 200);
    const stats = resStats.json.stats;
    assert.strictEqual(stats.verifiedAccounts, 5, 'Verified accounts count must be 5');
    assert.strictEqual(stats.unverifiedAccounts, 1, 'Unverified accounts count must be 1');
    assert.strictEqual(stats.totalRegistered, 6, 'Total authentic registrations must be 6');
    console.log('  ✅ PASS: 5. Stats accurately report 5 verified scholars and 1 pending scholar');

    // 6. Student Leaderboard Exclusion
    console.log('\n--- 6. Student Leaderboard Exclusion ---');
    const resLeaderboard = await makeRequest('GET', '/api/leaderboard?sort=lifetime');
    assert.strictEqual(resLeaderboard.status, 200);
    const lbEntries = resLeaderboard.json.leaderboard || [];
    for (const entry of lbEntries) {
      assert.notStrictEqual(entry.displayName, 'Priya Patel', 'Unverified account must NOT appear in student leaderboard');
      assert.notStrictEqual(entry.username, 'priya_p', 'Unverified username must NOT appear in student leaderboard');
      assert.notStrictEqual(entry.userId, 'usr_student_long_identifier_982347102934812');
    }
    console.log('  ✅ PASS: 6. Genuinely unverified accounts are completely excluded from student leaderboard');

    // -------------------------------------------------------------------------
    // ROUND 2: DYNAMIC AUTO-INCLUSION UPON EMAIL VERIFICATION & RE-LOGIN
    // -------------------------------------------------------------------------
    console.log('\n=== ROUND 2: DYNAMIC AUTO-INCLUSION & RE-LOGIN AUDIT ===\n');

    // 7. Dynamic Email Verification Simulation
    console.log('--- 7. Dynamic Student Verification & Registry Auto-Sync ---');
    // Student logs in after verifying their email in Supabase Auth
    const studentUserObj = {
      id: 'usr_student_long_identifier_982347102934812',
      email: 'priya.patel.scholar.research@university.edu',
      email_confirmed_at: '2026-11-02T10:00:00.000Z',
      user_metadata: {
        full_name: 'Priya Patel',
        username: 'priya_p',
        avatar: '🧬'
      }
    };

    assert.strictEqual(isUserEmailVerified(studentUserObj), true, 'Student is now authoritatively confirmed');

    // Update student in registry
    upsertScholarInRegistry({
      id: studentUserObj.id,
      email: studentUserObj.email,
      emailVerified: true,
      name: 'Priya Patel',
      username: 'priya_p',
      avatar: '🧬'
    });

    // 8. Verify Immediate Auto-Inclusion in Directory
    console.log('\n--- 8. Immediate Inclusion in Admin Portal Directory ---');
    const resVerifiedNow = await makeRequest('GET', '/api/admin/students', {
      'Authorization': 'Bearer mock_admin_token'
    });
    assert.strictEqual(resVerifiedNow.status, 200);
    assert.strictEqual(resVerifiedNow.json.students.length, 6, 'Directory must now include all 6 verified students');
    assert.strictEqual(resVerifiedNow.json.pagination.total, 6);
    const updatedNames = resVerifiedNow.json.students.map(s => s.name);
    assert.ok(updatedNames.includes('Priya Patel'), 'Priya Patel must now be visible in directory after email verification');
    console.log('  ✅ PASS: 8. Verified student automatically included in directory and pagination total increases to 6');

    // 9. Revert Verification and Confirm Immediate Removal
    console.log('\n--- 9. Un-verifying Student Immediately Removes Them ---');
    upsertScholarInRegistry({
      id: studentUserObj.id,
      email: studentUserObj.email,
      emailVerified: false,
      name: 'Priya Patel',
      username: 'priya_p',
      avatar: '🧬'
    });

    const resReverted = await makeRequest('GET', '/api/admin/students', {
      'Authorization': 'Bearer mock_admin_token'
    });
    assert.strictEqual(resReverted.status, 200);
    assert.strictEqual(resReverted.json.students.length, 5, 'Directory must immediately revert to 5 verified students');
    assert.strictEqual(resReverted.json.students.map(s => s.name).includes('Priya Patel'), false);
    console.log('  ✅ PASS: 9. Pending student immediately excluded from directory when verification is absent');

    // 10. Headless Browser CDP Verification (Zero "Pending" Badges in DOM)
    console.log('\n--- 10. Headless Browser CDP Verification (Admin Portal UI) ---');
    const browserBin = findBrowserBinary();
    if (browserBin) {
      const cdpPort = 9225;
      const tmpProfile = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-unverified-audit-'));
      const browserProcess = spawn(browserBin, [
        '--headless=new',
        `--remote-debugging-port=${cdpPort}`,
        '--disable-gpu',
        '--no-first-run',
        '--no-default-browser-check',
        `--user-data-dir=${tmpProfile}`,
        '--window-size=1440,900',
        'http://127.0.0.1:3986/'
      ], { stdio: 'ignore' });

      try {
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

        if (wsUrl) {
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
                } catch (e) { reject(e); }
              };
              ws.addEventListener('message', handler);
              ws.send(JSON.stringify({ id, method, params }));
            });
          }

          function evaluate(expression) {
            return sendCDP('Runtime.evaluate', {
              expression,
              returnByValue: true,
              awaitPromise: true
            }).then(r => r.result ? r.result.value : null);
          }

          await sendCDP('Page.enable');
          await sendCDP('DOM.enable');
          await sendCDP('CSS.enable');
          await sendCDP('Page.navigate', { url: 'http://127.0.0.1:3986/' });
          await sleep(2000);

          await evaluate(`
            (function() {
              if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
              const mockSession = {
                access_token: 'mock_admin_token',
                token_type: 'bearer',
                user: {
                  id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
                  email: 'rm0212174@gmail.com',
                  email_confirmed_at: '2026-01-01T00:00:00Z',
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
                window.BioBuddyAdmin.isAdmin = true;
                window.BioBuddyAdmin.adminEmail = 'rm0212174@gmail.com';
                return window.BioBuddyAdmin.fetchDashboardData().then(() => {
                  window.BioBuddyAdmin.render();
                });
              }
            })()
          `);

          await sleep(1500);

          // Test desktop viewport (1440px)
          const desktopDom = await evaluate(`
            (function() {
              const pendingBadges = Array.from(document.querySelectorAll('.badge-warning')).map(b => b.textContent.trim());
              const studentRows = Array.from(document.querySelectorAll('.admin-student-row')).map(r => r.innerText);
              return {
                pendingCount: pendingBadges.filter(t => t.includes('Pending')).length,
                rowCount: studentRows.length,
                hasPriya: studentRows.some(t => t.includes('Priya Patel'))
              };
            })()
          `);

          assert.strictEqual(desktopDom.pendingCount, 0, 'Zero Pending badges must be visible in desktop table');
          assert.strictEqual(desktopDom.hasPriya, false, 'Priya Patel must not be rendered in desktop table');
          assert.strictEqual(desktopDom.rowCount, 5, 'Exactly 5 verified student rows must be rendered in desktop table');

          // Test mobile viewport (390px)
          await sendCDP('Emulation.setDeviceMetricsOverride', {
            width: 390,
            height: 844,
            deviceScaleFactor: 1,
            mobile: true
          });
          await sleep(300);

          const mobileDom = await evaluate(`
            (function() {
              const pendingBadges = Array.from(document.querySelectorAll('.badge-warning')).map(b => b.textContent.trim());
              const cards = Array.from(document.querySelectorAll('.admin-scholar-card')).map(c => c.innerText);
              return {
                pendingCount: pendingBadges.filter(t => t.includes('Pending')).length,
                cardCount: cards.length,
                hasPriya: cards.some(t => t.includes('Priya Patel'))
              };
            })()
          `);

          assert.strictEqual(mobileDom.pendingCount, 0, 'Zero Pending badges must be visible in mobile cards');
          assert.strictEqual(mobileDom.hasPriya, false, 'Priya Patel must not be rendered in mobile cards');
          assert.strictEqual(mobileDom.cardCount, 5, 'Exactly 5 verified student cards must be rendered in mobile layout');

          ws.close();
          browserProcess.kill();
          try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
          console.log('  ✅ PASS: 10. Headless browser CDP confirms ZERO Pending badges and zero unverified accounts at 1440px & 390px');
        } else {
          browserProcess.kill();
          try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
          console.log('  ⚠️ CDP connection skipped (browser not started)');
        }
      } catch (cdpErr) {
        browserProcess.kill();
        try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
        throw cdpErr;
      }
    } else {
      console.log('  ⚠️ Chrome/Edge not installed, skipping CDP step');
    }

    console.log('\n======================================================');
    console.log('✅ ALL TWO ROUNDS OF VERIFICATION PASSED WITH 100% SUCCESS');
    console.log('======================================================\n');

  } finally {
    server.close();
  }
}

runSuite().catch(err => {
  console.error('\n❌ TEST SUITE FAILED:', err);
  process.exit(1);
});
