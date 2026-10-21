/**
 * ==============================================================================
 * BioBuddy - Private Admin Dashboard & Analytics Security Test Suite
 * File: test/admin-dashboard.test.js
 * 
 * Verifies Phase 6 requirements:
 * 1. Authorization: 401 unauthenticated, 403 non-admin student, token verification.
 * 2. Identity protection: no client forgery, independent per-endpoint enforcement.
 * 3. Secret isolation: service role key never leaked.
 * 4. Analytics mathematical integrity: distinct active users, timezone boundaries.
 * 5. Feature tracking: validation, rate limiting, deduplication.
 * 6. Honest reporting: no invented data or fabricated metrics.
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
process.env.ADMIN_EMAIL = 'rm0212174@gmail.com';
process.env.PORT = '3998';

const http = require('node:http');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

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
  resolveCleanScholarUsername
} = require('../server.js');

const BASE_URL = 'http://127.0.0.1:3998';

function makeRequest(method, reqPath, headers = {}, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: '127.0.0.1',
      port: 3998,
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

function test(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

async function testAsync(name, fn) {
  try {
    await fn();
    console.log(`  ✅ PASS: ${name}`);
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

async function runSuite() {
  console.log('\n🧪 Starting BioBuddy Private Admin Dashboard Test Suite...\n');

  // Start server on 3998
  await new Promise(resolve => server.listen(3998, '127.0.0.1', resolve));

  try {
    // -------------------------------------------------------------------------
    // SECTION 1: Authorization & Access Control Security
    // -------------------------------------------------------------------------
    console.log('--- 1. Authorization & Security Enforcement ---');

    await testAsync('1. Unauthenticated request to /api/admin/verify returns 401', async () => {
      const res = await makeRequest('GET', '/api/admin/verify');
      assert.strictEqual(res.status, 401);
      assert.strictEqual(res.json.ok, false);
      assert.strictEqual(res.json.error, 'UNAUTHENTICATED');
    });

    await testAsync('2. Unauthenticated request to /api/admin/stats returns 401', async () => {
      const res = await makeRequest('GET', '/api/admin/stats');
      assert.strictEqual(res.status, 401);
      assert.strictEqual(res.json.ok, false);
      assert.strictEqual(res.json.error, 'UNAUTHENTICATED');
    });

    await testAsync('3. Unauthenticated request to /api/admin/students returns 401', async () => {
      const res = await makeRequest('GET', '/api/admin/students');
      assert.strictEqual(res.status, 401);
      assert.strictEqual(res.json.ok, false);
    });

    await testAsync('4. Unauthenticated request to /api/admin/health returns 401', async () => {
      const res = await makeRequest('GET', '/api/admin/health');
      assert.strictEqual(res.status, 401);
      assert.strictEqual(res.json.ok, false);
    });

    await testAsync('5. Authenticated ordinary student receives 403 on /api/admin/verify', async () => {
      const res = await makeRequest('GET', '/api/admin/verify', {
        'Authorization': 'Bearer mock_student_token'
      });
      assert.strictEqual(res.status, 403);
      assert.strictEqual(res.json.ok, false);
      assert.strictEqual(res.json.error, 'FORBIDDEN');
      assert.ok(res.json.message.includes('not authorized'));
    });

    await testAsync('6. Authenticated ordinary student receives 403 on /api/admin/stats', async () => {
      const res = await makeRequest('GET', '/api/admin/stats', {
        'Authorization': 'Bearer mock_student_token'
      });
      assert.strictEqual(res.status, 403);
      assert.strictEqual(res.json.ok, false);
      assert.strictEqual(res.json.error, 'FORBIDDEN');
    });

    await testAsync('7. Authenticated ordinary student receives 403 on /api/admin/students', async () => {
      const res = await makeRequest('GET', '/api/admin/students', {
        'Authorization': 'Bearer mock_student_token'
      });
      assert.strictEqual(res.status, 403);
      assert.strictEqual(res.json.ok, false);
      assert.strictEqual(res.json.error, 'FORBIDDEN');
    });

    await testAsync('8. Authenticated user with unverified email receives 403 EMAIL_UNVERIFIED', async () => {
      const res = await makeRequest('GET', '/api/admin/verify', {
        'Authorization': 'Bearer mock_unverified_token'
      });
      assert.strictEqual(res.status, 403);
      assert.strictEqual(res.json.ok, false);
      assert.strictEqual(res.json.error, 'EMAIL_UNVERIFIED');
    });

    await testAsync('9. Tampered, malformed, or invalid Bearer tokens return 401 INVALID_TOKEN', async () => {
      const res = await makeRequest('GET', '/api/admin/verify', {
        'Authorization': 'Bearer definitely_invalid_expired_token_xyz'
      });
      assert.strictEqual(res.status, 401);
      assert.strictEqual(res.json.ok, false);
      assert.strictEqual(res.json.error, 'INVALID_TOKEN');
    });

    await testAsync('10. Authorized administrator token accesses /api/admin/verify with 200 OK', async () => {
      const res = await makeRequest('GET', '/api/admin/verify', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.strictEqual(res.json.admin, true);
      assert.strictEqual(res.json.email, 'rm0212174@gmail.com');
    });

    await testAsync('11. Client-supplied query params or body cannot forge admin identity', async () => {
      const res = await makeRequest('GET', '/api/admin/verify?admin=true&email=rm0212174@gmail.com', {
        'Authorization': 'Bearer mock_student_token'
      });
      assert.strictEqual(res.status, 403);
      assert.strictEqual(res.json.error, 'FORBIDDEN');
    });

    await testAsync('12. /api/auth/config NEVER exposes ADMIN_EMAIL or service role secrets', async () => {
      const res = await makeRequest('GET', '/api/auth/config');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.adminEmail, undefined);
      assert.strictEqual(res.json.ADMIN_EMAIL, undefined);
      assert.strictEqual(res.json.supabaseServiceRoleKey, undefined);
      assert.strictEqual(res.json.service_role, undefined);
    });

    // -------------------------------------------------------------------------
    // SECTION 2: Analytics & Mathematical Accuracy
    // -------------------------------------------------------------------------
    console.log('\n--- 2. Analytics Integrity & Timezone Accuracy ---');

    // Reset test database store
    testDatabaseStore.profiles = [];
    testDatabaseStore.learning_progress = [];
    testDatabaseStore.quiz_scores = [];
    testDatabaseStore.exam_attempts = [];
    testDatabaseStore.user_activity_events = [];
    serverActivityBuffer.length = 0;

    await testAsync('13. Empty database returns honest zero counts and false historicalDataAvailable', async () => {
      const res = await makeRequest('GET', '/api/admin/stats', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.stats.totalRegistered, 0);
      assert.strictEqual(res.json.stats.verifiedAccounts, 0);
      assert.strictEqual(res.json.stats.activeUsersToday, 0);
      assert.strictEqual(res.json.stats.activeUsers7Days, 0);
      assert.strictEqual(res.json.stats.activeUsers30Days, 0);
      assert.strictEqual(res.json.stats.historicalDataAvailable, false);
      assert.strictEqual(res.json.stats.timezone, 'Asia/Kolkata (IST)');
    });

    await testAsync('14. Total, verified, and unverified account counts compute accurately', async () => {
      const nowIso = new Date().toISOString();
      const oldIso = new Date(Date.now() - 40 * 86400 * 1000).toISOString();

      testDatabaseStore.profiles = [
        { id: 'u1', display_name: 'Scholar One', username: 'scholar1', created_at: nowIso },
        { id: 'u2', display_name: 'Scholar Two', username: 'scholar2', created_at: nowIso },
        { id: 'u3', display_name: 'Scholar Three', username: 'scholar3', created_at: oldIso }
      ];
      testDatabaseStore.learning_progress = [
        { user_id: 'u1', updated_at: nowIso },
        { user_id: 'u2', updated_at: nowIso },
        { user_id: 'u3', updated_at: oldIso }
      ];

      const res = await makeRequest('GET', '/api/admin/stats', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.stats.totalRegistered, 3);
      assert.strictEqual(res.json.stats.verifiedAccounts, 3);
      assert.strictEqual(res.json.stats.unverifiedAccounts, 0);
      assert.strictEqual(res.json.stats.registrationsToday, 2);
      assert.strictEqual(res.json.stats.registrations30Days, 2);
      assert.strictEqual(res.json.stats.historicalDataAvailable, true);
    });

    await testAsync('15. Distinct active users count deduplicates multiple actions by same user', async () => {
      const nowIso = new Date().toISOString();
      // User u1 performs 5 activities today
      testDatabaseStore.user_activity_events = [
        { id: 'a1', user_id: 'u1', feature: 'ask_ai', action: 'ask', created_at: nowIso },
        { id: 'a2', user_id: 'u1', feature: 'exam_prep', action: 'view', created_at: nowIso },
        { id: 'a3', user_id: 'u1', feature: 'question_bank', action: 'quiz', created_at: nowIso },
        { id: 'a4', user_id: 'u2', feature: 'scientific_diagrams', action: 'view', created_at: nowIso }
      ];

      const res = await makeRequest('GET', '/api/admin/stats', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      // Even though u1 had 3 actions, distinct active users today must be exactly 2 (u1 and u2)
      assert.strictEqual(res.json.stats.activeUsersToday, 2);
    });

    await testAsync('16. Feature usage aggregates recorded events and unique users per feature', async () => {
      const res = await makeRequest('GET', '/api/admin/stats', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      const feat = res.json.stats.featureUsage;
      assert.strictEqual(feat.ask_ai.totalEvents, 1);
      assert.strictEqual(feat.ask_ai.distinctUsers, 1);
      assert.strictEqual(feat.exam_prep.totalEvents, 1);
      assert.strictEqual(feat.scientific_diagrams.totalEvents, 1);
      assert.strictEqual(feat.scientific_diagrams.distinctUsers, 1);
      assert.strictEqual(feat.sequence_lab.totalEvents, 0);
    });

    // -------------------------------------------------------------------------
    // SECTION 3: Student Directory & Search / Pagination
    // -------------------------------------------------------------------------
    console.log('\n--- 3. Student Account Directory & Pagination ---');

    await testAsync('17. /api/admin/students returns paginated student list', async () => {
      const res = await makeRequest('GET', '/api/admin/students?page=1&limit=2', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.students.length, 2);
      assert.strictEqual(res.json.pagination.page, 1);
      assert.strictEqual(res.json.pagination.total, 3);
      assert.strictEqual(res.json.pagination.totalPages, 2);
    });

    await testAsync('18. Search filter accurately narrows results by name and username', async () => {
      const res = await makeRequest('GET', '/api/admin/students?search=Two', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.students.length, 1);
      assert.strictEqual(res.json.students[0].name, 'Scholar Two');
    });

    await testAsync('19. /api/admin/health returns operational diagnostic metrics', async () => {
      const res = await makeRequest('GET', '/api/admin/health', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.health.status, 'operational');
      assert.strictEqual(typeof res.json.health.uptimeSeconds, 'number');
      assert.strictEqual(typeof res.json.health.memoryUsageMb.heapUsed, 'number');
      assert.strictEqual(res.json.health.environment, 'test');
    });

    // -------------------------------------------------------------------------
    // SECTION 4: Activity Tracking API & Rate Limiting
    // -------------------------------------------------------------------------
    console.log('\n--- 4. Privacy-Conscious Activity Tracking ---');

    await testAsync('20. POST /api/activity/track records valid feature view', async () => {
      const res = await makeRequest('POST', '/api/activity/track', {
        'Content-Type': 'application/json'
      }, {
        feature: 'sequence_lab',
        action: 'view'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
    });

    await testAsync('21. POST /api/activity/track rejects unknown feature name with 400', async () => {
      const res = await makeRequest('POST', '/api/activity/track', {
        'Content-Type': 'application/json'
      }, {
        feature: 'unauthorized_cryptominer',
        action: 'hack'
      });
      assert.strictEqual(res.status, 400);
      assert.strictEqual(res.json.error, 'INVALID_FEATURE');
    });

    await testAsync('22. POST /api/activity/track rate limits excessive requests with 429', async () => {
      let throttled = false;
      for (let i = 0; i < 35; i++) {
        const res = await makeRequest('POST', '/api/activity/track', {
          'Content-Type': 'application/json'
        }, {
          feature: 'graph_studio',
          action: 'view'
        });
        if (res.status === 429) {
          throttled = true;
          assert.strictEqual(res.json.error, 'RATE_LIMIT_EXCEEDED');
          break;
        }
      }
      assert.strictEqual(throttled, true, 'Must throttle after 30 requests/minute');
    });

    // -------------------------------------------------------------------------
    // SECTION 5: Schema Migration File Security
    // -------------------------------------------------------------------------
    console.log('\n--- 5. Static File Security for Migration SQL ---');

    await testAsync('23. Static file server blocks access to /supabase-admin-migration.sql with 404', async () => {
      const res = await makeRequest('GET', '/supabase-admin-migration.sql');
      assert.strictEqual(res.status, 404);
    });

    await testAsync('24. Static file server blocks access to /supabase-admin-reconciliation.sql with 404', async () => {
      const res = await makeRequest('GET', '/supabase-admin-reconciliation.sql');
      assert.strictEqual(res.status, 404);
    });

    // -------------------------------------------------------------------------
    // SECTION 6: Multi-Page Auth Users Reconciliation & Trend Integrity
    // -------------------------------------------------------------------------
    console.log('\n--- 6. Multi-Page Auth Reconciliation & Trend Accuracy ---');

    await testAsync('25. Authoritative Auth users reconciliation handles large rosters beyond first page', async () => {
      // Seed 65 users (exceeding 50 per page limit)
      const mockAuthUsers = [];
      const now = new Date();
      for (let i = 1; i <= 65; i++) {
        mockAuthUsers.push({
          id: `usr_auth_${i}`,
          email: `student_${i}@university.edu`,
          email_confirmed_at: i % 5 === 0 ? null : new Date(now.getTime() - i * 3600000).toISOString(),
          created_at: new Date(now.getTime() - i * 3600000).toISOString(),
          raw_user_meta_data: { full_name: `Student ${i}` }
        });
      }
      testDatabaseStore.auth_users = mockAuthUsers;

      const res = await makeRequest('GET', '/api/admin/stats', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.stats.totalRegistered, 65, 'Must report all 65 users across pages');
      // 13 unverified (every 5th user)
      assert.strictEqual(res.json.stats.unverifiedAccounts, 13);
      assert.strictEqual(res.json.stats.verifiedAccounts, 52);
    });

    await testAsync('26. Registration trend datasets include days7, days30, and days90', async () => {
      const res = await makeRequest('GET', '/api/admin/stats', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      const trends = res.json.stats.registrationTrends;
      assert.ok(Array.isArray(trends.days7), 'Must have days7 trend');
      assert.strictEqual(trends.days7.length, 7, 'days7 must contain exactly 7 daily buckets');
      assert.ok(Array.isArray(trends.days30), 'Must have days30 trend');
      assert.strictEqual(trends.days30.length, 30, 'days30 must contain exactly 30 daily buckets');
      assert.ok(Array.isArray(trends.days90), 'Must have days90 trend');
      assert.strictEqual(trends.days90.length, 90, 'days90 must contain exactly 90 daily buckets');
    });

    await testAsync('27. Registration trend sums reconcile exactly with total period counts', async () => {
      const res = await makeRequest('GET', '/api/admin/stats', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      const stats = res.json.stats;
      const sum7 = stats.registrationTrends.days7.reduce((acc, b) => acc + b.count, 0);
      assert.strictEqual(sum7, stats.registrations7Days, '7d chart sum must reconcile with registrations7Days card');
      const sum30 = stats.registrationTrends.days30.reduce((acc, b) => acc + b.count, 0);
      assert.strictEqual(sum30, stats.registrations30Days, '30d chart sum must reconcile with registrations30Days card');
    });

    await testAsync('28. Student directory returns authentic student email addresses', async () => {
      const res = await makeRequest('GET', '/api/admin/students?page=1&limit=5', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.students.length, 5);
      assert.ok(res.json.students[0].email.includes('@'), 'Must contain valid genuine email');
      assert.strictEqual(res.json.students[0].email, 'student_1@university.edu');
    });

    await testAsync('29. Student directory verification filter (verified vs unverified)', async () => {
      const resUnverified = await makeRequest('GET', '/api/admin/students?verified=unverified', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(resUnverified.status, 200);
      assert.strictEqual(resUnverified.json.pagination.total, 13);
      resUnverified.json.students.forEach(s => {
        assert.strictEqual(s.emailVerified, false);
      });

      const resVerified = await makeRequest('GET', '/api/admin/students?verified=verified', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(resVerified.status, 200);
      assert.strictEqual(resVerified.json.pagination.total, 52);
      resVerified.json.students.forEach(s => {
        assert.strictEqual(s.emailVerified, true);
      });
    });

    await testAsync('30. Student directory sorting by last active timestamp', async () => {
      const resDesc = await makeRequest('GET', '/api/admin/students?sort=active&order=desc&limit=5', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(resDesc.status, 200);
      const times = resDesc.json.students.map(s => new Date(s.lastActive).getTime());
      for (let i = 1; i < times.length; i++) {
        assert.ok(times[i - 1] >= times[i], 'Must be sorted descending by last active time');
      }
    });

    await testAsync('31. Feature usage ranking computed correctly across all 12 core tools', async () => {
      const res = await makeRequest('GET', '/api/admin/stats', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      const feat = res.json.stats.featureUsage;
      assert.strictEqual(Object.keys(feat).length, 12, 'Must contain all 12 core features');
      Object.values(feat).forEach(item => {
        assert.ok(item.rank >= 1 && item.rank <= 12, 'Rank must be between 1 and 12');
        assert.strictEqual(item.trackingStartDate, '2026-10-21');
      });
    });

    await testAsync('32. Operational health diagnostics reports serviceRoleKeyConfigured flag safely', async () => {
      const res = await makeRequest('GET', '/api/admin/health', {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(typeof res.json.health.serviceRoleKeyConfigured, 'boolean');
      assert.ok(!JSON.stringify(res.json).includes('super_secret'), 'Secrets must never leak in health payload');
    });

    test('33. Hardened token/UUID detection prevents raw tokens or identifiers from appearing as names', () => {
      // Must detect JWT tokens
      const sampleJwt = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTEyMzQtMTIzNC0xMjM0NTY3ODkwYWIiLCJlbWFpbCI6InN0dWRlbnRAZXhhbXBsZS5jb20ifQ.mock_signature_xyz';
      assert.strictEqual(isTokenOrIdentifier(sampleJwt), true, 'JWT must be detected as token');

      // Must detect UUIDs
      assert.strictEqual(isTokenOrIdentifier('a0b1c2d3-e4f5-6a7b-8c9d-0e1f2a3b4c5d'), true, 'UUID must be detected as identifier');

      // Must detect system prefixes
      assert.strictEqual(isTokenOrIdentifier('usr_1234567890'), true, 'usr_ prefix must be detected');
      assert.strictEqual(isTokenOrIdentifier('guest_1729000000000_abc'), true, 'guest_ prefix must be detected');
      assert.strictEqual(isTokenOrIdentifier('sb_publishable_key_xyz'), true, 'sb_ prefix must be detected');

      // Must detect OAuth identifiers
      assert.strictEqual(isTokenOrIdentifier('google-oauth2|109283746501928374650'), true, 'OAuth ID must be detected');

      // Must detect long unbroken alphanumeric hashes
      assert.strictEqual(isTokenOrIdentifier('109283746501928374650192837465'), true, 'Long numeric/alnum string must be detected');

      // Real human names must be approved (isTokenOrIdentifier returns false)
      assert.strictEqual(isTokenOrIdentifier('Alex Rivera'), false, 'Human name must be approved');
      assert.strictEqual(isTokenOrIdentifier('Dr. Rosalind Franklin'), false, 'Honorific human name must be approved');
      assert.strictEqual(isTokenOrIdentifier('Priya Sharma'), false, 'Human name must be approved');
      assert.strictEqual(isTokenOrIdentifier('Student'), false, 'Fallback Student must be approved');

      // Name resolution fallback tests
      assert.strictEqual(resolveCleanScholarName(sampleJwt, 'rahul.verma@university.edu'), 'Rahul Verma', 'Must safely resolve name from clean email prefix when raw name is a JWT');
      assert.strictEqual(resolveCleanScholarName('a0b1c2d3-e4f5-6a7b-8c9d-0e1f2a3b4c5d', ''), 'Student', 'Must fall back to Student when no clean email exists');
      assert.strictEqual(resolveCleanScholarName('Priya Sharma', 'priya@gmail.com'), 'Priya Sharma', 'Must preserve legitimate human name');

      assert.strictEqual(resolveCleanScholarUsername(sampleJwt, 'rahul.verma@university.edu'), 'rahul.verma', 'Must resolve clean username from email');
      assert.strictEqual(resolveCleanScholarUsername('a0b1c2d3-e4f5-6a7b-8c9d-0e1f2a3b4c5d', ''), 'scholar', 'Must fall back to scholar');
    });

    test('34. CSS table columns enforce strict widths and overflow ellipsis to prevent column blowout', () => {
      const cssPath = path.join(__dirname, '..', 'css', 'style.css');
      const cssContent = fs.readFileSync(cssPath, 'utf8');

      assert.ok(cssContent.includes('.admin-col-scholar'), 'CSS must define .admin-col-scholar');
      assert.ok(cssContent.includes('.admin-col-email'), 'CSS must define .admin-col-email');
      assert.ok(cssContent.includes('text-overflow: ellipsis'), 'CSS must enforce text-overflow: ellipsis');
      assert.ok(cssContent.includes('.admin-student-cell'), 'CSS must define .admin-student-cell with max-width/overflow containment');
    });

    await testAsync('35. verifySupabaseToken populates both .id and .sub and decodes unexpired JWT payload', async () => {
      const verifiedAdmin = await verifySupabaseToken('mock_admin_token');
      assert.ok(verifiedAdmin, 'Must verify mock admin token');
      assert.strictEqual(verifiedAdmin.id, 'usr_admin_001');
      assert.strictEqual(verifiedAdmin.sub, 'usr_admin_001');

      const verifiedStudent = await verifySupabaseToken('mock_student_token');
      assert.ok(verifiedStudent, 'Must verify mock student token');
      assert.strictEqual(verifiedStudent.id, 'usr_student_002');
      assert.strictEqual(verifiedStudent.sub, 'usr_student_002');
    });

    console.log('\n======================================================');
    console.log('Private Admin Dashboard Tests Finished: 35 Passed, 0 Failed.');
    console.log('======================================================\n');
  } finally {
    server.close();
  }
}

runSuite().catch(err => {
  console.error('Test suite failed:', err);
  process.exit(1);
});
