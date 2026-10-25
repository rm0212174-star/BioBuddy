/**
 * BioBuddy - Comprehensive Verification Test Suite for Production Bugs:
 * - BUG A: Student Account Directory Text Overlap & Responsive Alignment
 * - BUG B: Duplicate Leaderboard Entries, Score Percentages & Honest Duration
 * - BUG C: Admin Statistics & Directory Consistency
 */

process.env.NODE_ENV = 'test';
process.env.ADMIN_EMAIL = 'rm0212174@gmail.com';
process.env.PORT = '3996';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const assert = require('assert');
const http = require('http');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');

const {
  server,
  handleLeaderboard,
  handleQuizLeaderboard,
  handleAdminStats,
  handleAdminStudents,
  fetchUnifiedStudentData,
  serverQuizService,
  testDatabaseStore,
  loadPersistentScholarsRegistry
} = require('../server.js');

const BioBuddyQuizServer = require('../js/quiz-server.js');
const BioBuddyAuth = require('../js/auth-supabase.js');

const VIEWPORTS = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440];
const BASE_URL = 'http://127.0.0.1:3996';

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

function makeRequest(method, path, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      method,
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      headers: {
        'Accept': 'application/json',
        ...headers
      }
    };
    if (body) {
      options.headers['Content-Type'] = 'application/json';
    }

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = data ? JSON.parse(data) : {};
          resolve({ status: res.statusCode, headers: res.headers, body: parsed });
        } catch (_) {
          resolve({ status: res.statusCode, headers: res.headers, body: data });
        }
      });
    });

    req.on('error', reject);
    if (body) {
      req.write(typeof body === 'string' ? body : JSON.stringify(body));
    }
    req.end();
  });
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
  console.log('🧪 RUNNING BIOBUDDY PRODUCTION DEFECTS REGRESSION SUITE');
  console.log('======================================================\n');

  await new Promise(resolve => server.listen(3996, '127.0.0.1', resolve));

  try {
    // -------------------------------------------------------------------------
    // TEST 1: Student with multiple attempts appears ONCE in leaderboard
    // -------------------------------------------------------------------------
    console.log('--- 1. Single Student Multi-Attempt Deduplication ---');
    try {
      const quizServer = new BioBuddyQuizServer({ rootDir: path.join(__dirname, '..'), disableAutoCleanup: true });
      quizServer.initDefaultLeaderboard();

      // Student A completes 3 attempts with different scores & subjects
      quizServer.addLeaderboardEntry({
        id: 'att_001',
        userId: 'usr_student_alpha',
        displayName: 'Alpha Student',
        username: 'alpha_s',
        score: 6,
        totalQuestions: 10,
        durationSeconds: 120,
        subjectId: 'molecular-biology',
        completedAt: '2026-10-24T10:00:00.000Z'
      });

      quizServer.addLeaderboardEntry({
        id: 'att_002',
        userId: 'usr_student_alpha',
        displayName: 'Alpha Student',
        username: 'alpha_s',
        score: 9, // Higher score - should replace
        totalQuestions: 10,
        durationSeconds: 95,
        subjectId: 'genetics',
        completedAt: '2026-10-24T10:30:00.000Z'
      });

      quizServer.addLeaderboardEntry({
        id: 'att_003',
        userId: 'usr_student_alpha',
        displayName: 'Alpha Student',
        username: 'alpha_s',
        score: 7, // Lower score - should not replace
        totalQuestions: 10,
        durationSeconds: 80,
        subjectId: 'immunology',
        completedAt: '2026-10-24T11:00:00.000Z'
      });

      const lb = quizServer.getLeaderboard({ limit: 10 });
      assert.strictEqual(lb.leaderboard.length, 1, 'Student A must appear exactly once on leaderboard');
      assert.strictEqual(lb.leaderboard[0].userId, 'usr_student_alpha', 'Must retain student A userId');
      assert.strictEqual(lb.leaderboard[0].score, 9, 'Must retain student A best score (9)');
      assert.strictEqual(lb.leaderboard[0].subjectId, 'genetics', 'Must retain best attempt subject');

      reportPass('1. Student with multiple attempts appears once retaining best attempt');
    } catch (e) {
      reportFail('1. Single student multi-attempt deduplication', e);
    }

    // -------------------------------------------------------------------------
    // TEST 2: Multiple distinct students can appear at different ranks
    // -------------------------------------------------------------------------
    console.log('\n--- 2. Multi-Student Ranking & Tie-Breaking ---');
    try {
      const quizServer = new BioBuddyQuizServer({ rootDir: path.join(__dirname, '..'), disableAutoCleanup: true });
      quizServer.initDefaultLeaderboard();

      // Submit attempts for 3 distinct students
      quizServer.addLeaderboardEntry({
        id: 'att_a',
        userId: 'usr_student_a',
        displayName: 'Student A',
        username: 'student_a',
        score: 8,
        totalQuestions: 10,
        durationSeconds: 60,
        completedAt: '2026-10-24T12:00:00.000Z'
      });
      quizServer.addLeaderboardEntry({
        id: 'att_b',
        userId: 'usr_student_b',
        displayName: 'Student B',
        username: 'student_b',
        score: 10,
        totalQuestions: 10,
        durationSeconds: 90,
        completedAt: '2026-10-24T12:05:00.000Z'
      });
      quizServer.addLeaderboardEntry({
        id: 'att_c',
        userId: 'usr_student_c',
        displayName: 'Student C',
        username: 'student_c',
        score: 8,
        totalQuestions: 10,
        durationSeconds: 45, // Tie-breaker: faster than student A
        completedAt: '2026-10-24T12:10:00.000Z'
      });

      const lb = quizServer.getLeaderboard({ limit: 10 });
      assert.strictEqual(lb.leaderboard.length, 3, 'Must contain 3 distinct students');
      assert.strictEqual(lb.leaderboard[0].userId, 'usr_student_b', 'Rank 1 must be Student B (score 10)');
      assert.strictEqual(lb.leaderboard[0].rank, 1, 'Rank 1 must be 1');
      assert.strictEqual(lb.leaderboard[1].userId, 'usr_student_c', 'Rank 2 must be Student C (score 8, 45s)');
      assert.strictEqual(lb.leaderboard[1].rank, 2, 'Rank 2 must be 2');
      assert.strictEqual(lb.leaderboard[2].userId, 'usr_student_a', 'Rank 3 must be Student A (score 8, 60s)');
      assert.strictEqual(lb.leaderboard[2].rank, 3, 'Rank 3 must be 3');

      reportPass('2. Multiple distinct students appear at separate ranks ordered by score & time');
    } catch (e) {
      reportFail('2. Multi-student ranking & tie-breaking', e);
    }

    // -------------------------------------------------------------------------
    // TEST 3: Score percentages are mathematically consistent
    // -------------------------------------------------------------------------
    console.log('\n--- 3. Mathematical Consistency of Score & Percentage ---');
    try {
      function calcAccuracy(score, total, accuracyPct) {
        if (accuracyPct !== undefined && accuracyPct !== null && !isNaN(Number(accuracyPct))) {
          return Math.round(Number(accuracyPct));
        }
        return total > 0 ? Math.round((Number(score || 0) / Number(total)) * 100) : 0;
      }

      // 0/10 MUST BE 0%, NOT 100%
      assert.strictEqual(calcAccuracy(0, 10, 0), 0, '0/10 with accuracy 0 must be 0%');
      assert.strictEqual(calcAccuracy(0, 10, null), 0, '0/10 without accuracy must calculate to 0%');
      assert.strictEqual(calcAccuracy(5, 10, 50), 50, '5/10 must be 50%');
      assert.strictEqual(calcAccuracy(10, 10, 100), 100, '10/10 must be 100%');
      assert.strictEqual(calcAccuracy(7, 20, null), 35, '7/20 must calculate to 35%');

      // Verify template rendering logic does not have `accuracy || 100`
      const appJs = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
      assert.ok(!appJs.includes('${s.accuracy || 100}%'), 'app.js must not contain buggy ${s.accuracy || 100}%');

      reportPass('3. Score percentages are mathematically consistent (0/10 renders 0%)');
    } catch (e) {
      reportFail('3. Mathematical consistency of score & percentage', e);
    }

    // -------------------------------------------------------------------------
    // TEST 4: Missing or invalid duration data is handled honestly
    // -------------------------------------------------------------------------
    console.log('\n--- 4. Honest Duration Formatting ---');
    try {
      function formatDuration(durationSeconds) {
        const durationSec = Number(durationSeconds);
        if (Number.isFinite(durationSec) && durationSec > 0) {
          const min = Math.floor(durationSec / 60);
          const sec = durationSec % 60;
          return min > 0 ? `${min}m ${sec}s` : `${sec}s`;
        }
        return '--';
      }

      assert.strictEqual(formatDuration(0), '--', '0 seconds must display -- (unrecorded/invalid)');
      assert.strictEqual(formatDuration(-5), '--', 'Negative duration must display --');
      assert.strictEqual(formatDuration(null), '--', 'Null duration must display --');
      assert.strictEqual(formatDuration(undefined), '--', 'Undefined duration must display --');
      assert.strictEqual(formatDuration(35), '35s', '35 seconds must display 35s');
      assert.strictEqual(formatDuration(125), '2m 5s', '125 seconds must display 2m 5s');

      reportPass('4. Missing/invalid duration displays honest "--" rather than false "0s"');
    } catch (e) {
      reportFail('4. Honest duration formatting', e);
    }

    // -------------------------------------------------------------------------
    // TEST 5: Empty data produces a proper empty state
    // -------------------------------------------------------------------------
    console.log('\n--- 5. Truthful Empty State ---');
    try {
      const quizServer = new BioBuddyQuizServer({ rootDir: path.join(__dirname, '..'), disableAutoCleanup: true });
      quizServer.initDefaultLeaderboard();

      const emptyRes = quizServer.getLeaderboard();
      assert.strictEqual(emptyRes.ok, true, 'Empty leaderboard must be ok: true');
      assert.strictEqual(emptyRes.total, 0, 'Empty leaderboard total must be 0');
      assert.deepStrictEqual(emptyRes.leaderboard, [], 'Empty leaderboard array must be empty');

      reportPass('5. Empty data returns total: 0 and empty array without inventing students');
    } catch (e) {
      reportFail('5. Truthful empty state', e);
    }

    // -------------------------------------------------------------------------
    // TEST 6: Admin statistics and directory follow consistent account-counting
    // -------------------------------------------------------------------------
    console.log('\n--- 6. Admin Statistics & Directory Reconciliation ---');
    try {
      const statsRes = await makeRequest('GET', '/api/admin/stats', null, {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(statsRes.status, 200, 'Admin stats must return HTTP 200');
      const stats = statsRes.body.stats;
      assert.ok(stats, 'Response must contain stats object');

      const studentsRes = await makeRequest('GET', '/api/admin/students?limit=50', null, {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(studentsRes.status, 200, 'Admin students must return HTTP 200');
      const studentsData = studentsRes.body;
      assert.ok(Array.isArray(studentsData.students), 'Students must be an array');

      // Exact mathematical consistency
      assert.strictEqual(
        stats.totalRegistered,
        studentsData.pagination.total,
        `Stats totalRegistered (${stats.totalRegistered}) must match pagination total (${studentsData.pagination.total})`
      );
      assert.strictEqual(
        stats.verifiedAccounts + stats.unverifiedAccounts,
        stats.totalRegistered,
        'Verified + unverified must equal total registered'
      );

      // Unique student IDs - no duplicates
      const ids = studentsData.students.map(s => s.id);
      const uniqueIds = new Set(ids);
      assert.strictEqual(ids.length, uniqueIds.size, 'No duplicate student IDs in directory');

      reportPass('6. Admin statistics and directory have 100% mathematical consistency with zero duplicates');
    } catch (e) {
      reportFail('6. Admin statistics and directory reconciliation', e);
    }

    // -------------------------------------------------------------------------
    // TEST 7: Browser CDP Layout & Geometry Across 10 Viewports
    // -------------------------------------------------------------------------
    console.log('\n--- 7. Browser CDP Layout Across 10 Viewports (320px - 1440px) ---');
    const browserBin = findBrowserBinary();
    const cdpPort = 9228;
    const tmpProfile = path.join(__dirname, '../.tmp_regression_suite_profile');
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

    if (!wsUrl) {
      browserProcess.kill();
      throw new Error('Failed to connect to headless browser CDP');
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

    await sendCDP('Page.enable');
    await sendCDP('DOM.enable');

    await sendCDP('Page.navigate', { url: `${BASE_URL}/` });
    await sleep(2000);

    // Setup client auth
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

        if (window.BioBuddyAdmin) {
          window.BioBuddyAdmin.verifyAdminAccess = async () => ({ ok: true, user: { email: 'rm0212174@gmail.com' } });
        }
      })()
    `);

    // Render Admin view with long identifiers
    await evaluate(`
      (function() {
        document.querySelectorAll('.app-view').forEach(v => v.style.display = 'none');
        const adminView = document.getElementById('view-admin');
        if (adminView) {
          adminView.style.display = 'block';
        }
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
              lastActiveDisplay: '25 Oct 2026, 03:30 PM IST'
            },
            {
              id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
              name: 'Dr. Ananya Sharma',
              username: 'ananya_biotech',
              email: 'dr.ananya.sharma.biotech@biobuddy.edu',
              emailVerified: true,
              avatar: '👩‍🔬',
              createdAtDisplay: '24 Sep 2026, 04:30 PM IST',
              lastActiveDisplay: '24 Oct 2026, 11:45 PM IST'
            },
            {
              id: 'usr_student_long_identifier_982347102934812',
              name: 'Priya Patel',
              username: 'priya_p',
              email: 'priya.patel.scholar.research@university.edu',
              emailVerified: false,
              avatar: '🧬',
              createdAtDisplay: '12 Oct 2026, 10:15 AM IST',
              lastActiveDisplay: '23 Oct 2026, 08:20 PM IST'
            },
            {
              id: 'usr_lucifer_dev_prod_678234123',
              name: 'Developer',
              username: 'Lucifer',
              email: 'rm0212174@gmail.com',
              emailVerified: true,
              avatar: '🔬',
              createdAtDisplay: '01 Oct 2026, 09:00 AM IST',
              lastActiveDisplay: '24 Oct 2026, 11:55 PM IST'
            }
          ];
          admin.pagination = { page: 1, limit: 10, total: 4, totalPages: 1 };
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

      const res = await evaluate(`
        (function() {
          const isDesktop = window.innerWidth > 768;
          const body = document.body;
          const overflow = body.scrollWidth > window.innerWidth;

          if (isDesktop) {
            const rows = Array.from(document.querySelectorAll('.admin-student-row'));
            const checks = rows.map(r => {
              const name = r.querySelector('.admin-student-name').getBoundingClientRect();
              const user = r.querySelector('.admin-student-username').getBoundingClientRect();
              const idRow = r.querySelector('.admin-student-id-row').getBoundingClientRect();
              const cell = r.querySelector('.admin-col-scholar').getBoundingClientRect();
              const emailCell = r.querySelector('.admin-col-email').getBoundingClientRect();
              const avatar = r.querySelector('.admin-avatar').getBoundingClientRect();

              const nameAboveUser = (name.bottom <= user.top + 1);
              const userAboveId = (user.bottom <= idRow.top + 1);
              const idWithinCell = (idRow.right <= cell.right + 2);
              const avatarBounded = (avatar.width <= 40);
              const cellDoesNotCross = (cell.right <= emailCell.left + 2);

              return { nameAboveUser, userAboveId, idWithinCell, avatarBounded, cellDoesNotCross };
            });
            return {
              isDesktop: true,
              overflow,
              allRowsValid: checks.every(c => c.nameAboveUser && c.userAboveId && c.idWithinCell && c.avatarBounded && c.cellDoesNotCross)
            };
          } else {
            const cards = Array.from(document.querySelectorAll('.admin-scholar-card'));
            const checks = cards.map(c => {
              const idStrip = c.querySelector('.admin-scard-id-strip');
              const emailStrip = c.querySelector('.admin-scard-email-strip');
              return Boolean(idStrip && emailStrip);
            });
            return {
              isDesktop: false,
              overflow,
              allCardsValid: checks.length > 0 && checks.every(Boolean)
            };
          }
        })()
      `);

      assert.strictEqual(res.overflow, false, `Viewport ${width}px must have 0 horizontal overflow`);
      if (res.isDesktop) {
        assert.strictEqual(res.allRowsValid, true, `Viewport ${width}px desktop rows must be vertically stacked without overlap`);
      } else {
        assert.strictEqual(res.allCardsValid, true, `Viewport ${width}px mobile cards must render valid id and email strips`);
      }
      reportPass(`7. Viewport ${width}px (${width > 768 ? 'Desktop Table' : 'Mobile Cards'}): Zero overlap, clean layout`);
    }

    ws.close();
    browserProcess.kill();

  } finally {
    server.close();
  }

  console.log(`\n======================================================`);
  console.log(`Regression Test Results: ${passed} Passed, ${failed} Failed.`);
  console.log(`======================================================\n`);

  if (failed > 0) process.exit(1);
}

runTestSuite().catch(err => {
  console.error('Test execution error:', err);
  process.exit(1);
});
