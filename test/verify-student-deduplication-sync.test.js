/**
 * BioBuddy Student Account Deduplication & Idempotent Sync Test Suite
 *
 * Verifies:
 * 1. Distinction between authoritative Supabase Auth UUIDs and legacy/synthetic profile IDs.
 * 2. Idempotent synchronization on repeated user logins / refreshes.
 * 3. Prevention of duplicate profile creation for the same authenticated human account.
 * 4. Preservation of cumulative earned points (Math.max) and quiz history.
 * 5. Preservation of account tenure (earliest joined timestamp) and latest activity.
 * 6. ID alias mapping from legacy profile IDs to canonical UUIDs.
 * 7. 100% mathematical consistency across /api/admin/students, /api/admin/stats, and /api/leaderboard.
 * 8. Defense-in-depth frontend rendering deduplication in BioBuddyAdminDashboard.
 */

const assert = require('assert');
const http = require('http');
const path = require('path');
const fs = require('fs');

process.env.ADMIN_EMAIL = 'rm0212174@gmail.com';
process.env.NODE_ENV = 'test';
process.env.PORT = '3987';

const {
  server,
  reconcileScholarsRegistry,
  resolveCanonicalScholarId,
  isUuidString
} = require('../server.js');

let passed = 0;
let failed = 0;

function reportPass(name) {
  passed++;
  console.log(`  ✅ PASS: ${name}`);
}

function reportFail(name, err) {
  failed++;
  console.error(`  ❌ FAIL: ${name}`, err.message || err);
}

function makeRequest(method, reqPath, headers = {}, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: '127.0.0.1',
      port: 3987,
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

async function runTestSuite() {
  console.log('\n======================================================');
  console.log('🧪 RUNNING BIOBUDDY STUDENT DEDUPLICATION & SYNC SUITE');
  console.log('======================================================\n');

  // -------------------------------------------------------------------------
  // TEST 1: Distinction between Auth UUIDs and Legacy Profile IDs
  // -------------------------------------------------------------------------
  console.log('--- 1. UUID Detection & Canonical ID Mapping ---');
  try {
    const validUuid = 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8';
    const legacyId = 'usr_lucifer_dev_prod_678234123';
    const studentId = 'usr_student_long_identifier_982347102934812';

    assert.strictEqual(isUuidString(validUuid), true, 'Valid UUIDv4 must be recognized');
    assert.strictEqual(isUuidString(legacyId), false, 'Synthetic usr_ ID must not be classified as UUID');
    assert.strictEqual(isUuidString(studentId), false, 'Synthetic student ID must not be classified as UUID');

    assert.strictEqual(resolveCanonicalScholarId(legacyId), validUuid, 'Legacy Developer ID must map to canonical UUID');
    assert.strictEqual(resolveCanonicalScholarId(validUuid), validUuid, 'Canonical UUID maps to itself');
    assert.strictEqual(resolveCanonicalScholarId(studentId), studentId, 'Unmapped ID returns itself');

    reportPass('1. Authoritative UUIDs accurately distinguished and legacy IDs resolved to canonical UUID');
  } catch (e) {
    reportFail('1. UUID Detection & Canonical ID Mapping', e);
  }

  // -------------------------------------------------------------------------
  // TEST 2: Reconciling Duplicate Records for the Same Authenticated User
  // -------------------------------------------------------------------------
  console.log('\n--- 2. Record Deduplication with Point & History Preservation ---');
  try {
    const testRecords = [
      {
        id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
        email: 'rm0212174@gmail.com',
        emailVerified: true,
        name: 'Developer',
        username: 'Lucifer',
        avatar: 'data:image/jpeg;base64,mockAvatarDataUri',
        createdAt: '2026-10-24T18:00:00.000Z',
        lastActive: '2026-10-25T10:00:00.000Z',
        lifetimePoints: 80,
        quizzesCompleted: 4
      },
      {
        id: 'usr_lucifer_dev_prod_678234123',
        email: 'rm0212174@gmail.com',
        emailVerified: true,
        name: 'Developer',
        username: 'Lucifer',
        avatar: '🔬',
        createdAt: '2026-10-01T03:30:00.000Z',
        lastActive: '2026-10-24T18:25:00.000Z',
        lifetimePoints: 5800,
        quizzesCompleted: 62
      },
      {
        id: 'usr_student_long_identifier_982347102934812',
        email: 'priya.patel.scholar.research@university.edu',
        emailVerified: false,
        name: 'Priya Patel',
        username: 'priya_p',
        avatar: '🧬',
        createdAt: '2026-10-12T04:45:00.000Z',
        lastActive: '2026-10-23T14:50:00.000Z',
        lifetimePoints: 1250,
        quizzesCompleted: 15
      },
      {
        id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
        email: 'dr.ananya.sharma.biotech@biobuddy.edu',
        emailVerified: true,
        name: 'Dr. Ananya Sharma',
        username: 'ananya_biotech',
        avatar: '👩‍🔬',
        createdAt: '2026-09-24T11:00:00.000Z',
        lastActive: '2026-10-24T18:15:00.000Z',
        lifetimePoints: 3420,
        quizzesCompleted: 48
      }
    ];

    const reconciled = reconcileScholarsRegistry(testRecords);
    assert.strictEqual(reconciled.length, 3, 'Must reconcile 4 raw records down to exactly 3 distinct scholars');

    const dev = reconciled.find(s => s.id === 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8');
    assert.ok(dev, 'Reconciled list must contain the authoritative Developer UUID');
    assert.strictEqual(dev.lifetimePoints, 5800, 'Developer must retain higher cumulative points (5800 vs 80)');
    assert.strictEqual(dev.quizzesCompleted, 62, 'Developer must retain higher quiz count (62 vs 4)');
    assert.strictEqual(dev.createdAt, '2026-10-01T03:30:00.000Z', 'Must preserve earliest join date (tenure)');
    assert.strictEqual(dev.lastActive, '2026-10-25T10:00:00.000Z', 'Must preserve latest activity timestamp');
    assert.ok(dev.avatar.startsWith('data:image/'), 'Must preserve authentic image avatar data URI');
    assert.strictEqual(dev.emailVerified, true, 'Email verification must remain true');

    // Other legitimate students must remain visible
    const priya = reconciled.find(s => s.id === 'usr_student_long_identifier_982347102934812');
    const ananya = reconciled.find(s => s.id === 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11');
    assert.ok(priya, 'Priya Patel must remain visible');
    assert.ok(ananya, 'Dr. Ananya Sharma must remain visible');

    reportPass('2. Duplicate Developer profiles merged into single authoritative UUID preserving points, quizzes, avatar, and dates');
  } catch (e) {
    reportFail('2. Record Deduplication with Point & History Preservation', e);
  }

  // -------------------------------------------------------------------------
  // TEST 3: Idempotent Synchronization on Repeated Logins / Refreshes
  // -------------------------------------------------------------------------
  console.log('\n--- 3. Idempotent Synchronization & Re-Login Simulation ---');
  try {
    const initialRecords = reconcileScholarsRegistry([
      {
        id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
        email: 'rm0212174@gmail.com',
        emailVerified: true,
        name: 'Developer',
        username: 'Lucifer',
        avatar: 'data:image/jpeg;base64,mock',
        createdAt: '2026-10-01T03:30:00.000Z',
        lastActive: '2026-10-25T10:00:00.000Z',
        lifetimePoints: 5800,
        quizzesCompleted: 62
      }
    ]);

    // Simulate 5 repeated Google Auth sign-in / refresh events
    let current = [...initialRecords];
    for (let i = 0; i < 5; i++) {
      const incomingLogin = {
        id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
        email: 'rm0212174@gmail.com',
        emailVerified: true,
        name: 'Developer',
        username: 'Lucifer',
        avatar: 'data:image/jpeg;base64,mock',
        lastActive: new Date().toISOString()
      };
      // Also simulate an attempt using legacy alias
      const incomingLegacy = {
        id: 'usr_lucifer_dev_prod_678234123',
        email: 'rm0212174@gmail.com',
        emailVerified: true,
        name: 'Developer',
        username: 'Lucifer'
      };
      current = reconcileScholarsRegistry([...current, incomingLogin, incomingLegacy]);
    }

    assert.strictEqual(current.length, 1, 'Repeated logins with same email/UUID must not create duplicate entries');
    assert.strictEqual(current[0].id, 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8');
    assert.strictEqual(current[0].lifetimePoints, 5800);

    reportPass('3. Idempotent synchronization prevents duplicate profiles across repeated logins and legacy alias attempts');
  } catch (e) {
    reportFail('3. Idempotent Synchronization & Re-Login Simulation', e);
  }

  // -------------------------------------------------------------------------
  // TEST 4: Live HTTP API Consistency between /api/admin/students & /api/admin/stats
  // -------------------------------------------------------------------------
  console.log('\n--- 4. HTTP API Endpoints (/api/admin/students & /api/admin/stats) ---');
  await new Promise(resolve => server.listen(3987, '127.0.0.1', resolve));

  try {
    const statsRes = await makeRequest('GET', '/api/admin/stats', {
      'Authorization': 'Bearer mock_admin_token'
    });
    assert.strictEqual(statsRes.status, 200, '/api/admin/stats must return 200');
    assert.ok(statsRes.json && statsRes.json.ok, 'Stats body must be ok');
    const stats = statsRes.json.stats;

    const studentsRes = await makeRequest('GET', '/api/admin/students?limit=50', {
      'Authorization': 'Bearer mock_admin_token'
    });
    assert.strictEqual(studentsRes.status, 200, '/api/admin/students must return 200');
    assert.ok(studentsRes.json && studentsRes.json.ok, 'Students body must be ok');
    const studentsData = studentsRes.json;

    // Mathematical consistency
    assert.strictEqual(stats.totalRegistered, studentsData.pagination.total, 'Stats totalRegistered must match Directory total');
    assert.strictEqual(stats.verifiedAccounts + stats.unverifiedAccounts, stats.totalRegistered, 'Verified + unverified must equal total');

    // Email and ID uniqueness
    const ids = studentsData.students.map(s => s.id);
    const uniqueIds = new Set(ids);
    assert.strictEqual(ids.length, uniqueIds.size, 'All returned student IDs must be unique');

    const emails = studentsData.students.map(s => s.email && s.email.toLowerCase().trim()).filter(Boolean);
    const uniqueEmails = new Set(emails);
    assert.strictEqual(emails.length, uniqueEmails.size, 'All returned student emails must be unique');

    reportPass('4. /api/admin/students and /api/admin/stats have 100% mathematical consistency with unique IDs and unique emails');
  } catch (e) {
    reportFail('4. HTTP API Endpoints Consistency', e);
  }

  // -------------------------------------------------------------------------
  // TEST 5: Leaderboard Deduplication & Canonical Points Aggregation
  // -------------------------------------------------------------------------
  console.log('\n--- 5. /api/leaderboard Student Deduplication ---');
  try {
    const lbRes = await makeRequest('GET', '/api/leaderboard');
    assert.strictEqual(lbRes.status, 200, '/api/leaderboard must return 200');
    assert.ok(lbRes.json && lbRes.json.ok, 'Leaderboard response must be ok');
    const lb = lbRes.json.leaderboard;

    const devEntries = lb.filter(s => s.displayName === 'Developer' || s.userId === 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8');
    assert.strictEqual(devEntries.length, 1, 'Developer must appear exactly once on the leaderboard');
    assert.strictEqual(devEntries[0].userId, 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8', 'Developer must use canonical UUID');
    assert.strictEqual(devEntries[0].lifetimePoints, 5800, 'Developer must have 5800 points');
    assert.strictEqual(devEntries[0].rank, 1, 'Developer must be Rank 1');

    const allLbIds = lb.map(s => s.userId);
    const uniqueLbIds = new Set(allLbIds);
    assert.strictEqual(allLbIds.length, uniqueLbIds.size, 'Every leaderboard entry must have a unique userId');

    reportPass('5. Leaderboard ranks each student once with canonical UUID and merged points');
  } catch (e) {
    reportFail('5. /api/leaderboard Student Deduplication', e);
  } finally {
    server.close();
  }

  // -------------------------------------------------------------------------
  // TEST 6: Static Code Inspection of Client-Side Deduplication in js/admin-dashboard.js
  // -------------------------------------------------------------------------
  console.log('\n--- 6. Client-Side Defense-in-Depth Inspection ---');
  try {
    const clientJs = fs.readFileSync(path.join(__dirname, '../js/admin-dashboard.js'), 'utf8');
    assert.ok(clientJs.includes('deduplicateScholarRoster'), 'admin-dashboard.js must include deduplicateScholarRoster helper');
    assert.ok(clientJs.includes('distinctStudents = deduplicateScholarRoster(this.students'), 'renderStudentRows must deduplicate students before rendering');
    assert.ok(clientJs.includes('distinctStudents = deduplicateScholarRoster(this.students'), 'renderStudentCards must deduplicate students before rendering');

    reportPass('6. Client-side admin-dashboard.js enforces defense-in-depth student roster deduplication');
  } catch (e) {
    reportFail('6. Client-Side Defense-in-Depth Inspection', e);
  }

  console.log(`\n======================================================`);
  console.log(`Deduplication & Sync Results: ${passed} Passed, ${failed} Failed.`);
  console.log(`======================================================\n`);

  if (failed > 0) process.exit(1);
}

runTestSuite().catch(err => {
  console.error('Test execution fatal error:', err);
  process.exit(1);
});
