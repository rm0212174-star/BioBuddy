process.env.NODE_ENV = 'test';
process.env.ADMIN_EMAIL = 'rm0212174@gmail.com';

const http = require('node:http');
const assert = require('node:assert');
const path = require('node:path');
const fs = require('node:fs');

const {
  server,
  testDatabaseStore,
  handleProfileGet,
  handleProfileAvatar,
  resolveScholarAvatar,
  persistAvatarDataUrl,
  autoMigrateLegacyAvatarsToStorage,
  getScholarFromRegistry,
  upsertScholarInRegistry,
  loadPersistentScholarsRegistry
} = require('../server.js');

const PORT = 3592;

// Test JWT generator
function createMockJwt(user) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({
    sub: user.id,
    id: user.id,
    email: user.email,
    user_metadata: { full_name: user.name, username: user.username },
    email_confirmed_at: '2026-10-15T10:00:00.000Z',
    role: 'authenticated',
    exp: Math.floor(Date.now() / 1000) + 3600
  })).toString('base64url');
  return `${header}.${payload}.mockSig`;
}

function makeRequest(path, options = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, `http://127.0.0.1:${PORT}`);
    const req = http.request(url, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(data); } catch (_) {}
        resolve({ status: res.statusCode, headers: res.headers, text: data, json });
      });
    });
    req.on('error', reject);
    if (options.body) req.write(options.body);
    req.end();
  });
}

// 1x1 test image data URLs
const SAMPLE_PNG_BASE64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const REPLACEMENT_PNG_BASE64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

const ADMIN_USER = {
  id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
  email: 'rm0212174@gmail.com',
  name: 'Developer',
  username: 'Lucifer'
};

const STUDENT_A = {
  id: 'd1111111-aaaa-4111-8111-111111111111',
  email: 'student.a@test.edu',
  name: 'Student A',
  username: 'student_a'
};

const STUDENT_B = {
  id: 'd2222222-bbbb-4222-8222-222222222222',
  email: 'student.b@test.edu',
  name: 'Student B',
  username: 'student_b'
};

const STUDENT_C = {
  id: 'd3333333-cccc-4333-8333-333333333333',
  email: 'student.c@test.edu',
  name: 'Student C',
  username: 'student_c'
};

async function runCrossDeviceTests() {
  console.log('🧪 Starting BioBuddy Cross-Device Profile Picture Inconsistency Test Suite...\n');

  // Start test server
  await new Promise(resolve => server.listen(PORT, '127.0.0.1', resolve));
  console.log(`  [Server] Listening on port ${PORT}`);

  try {
    // -------------------------------------------------------------------------
    // TEST 1: Dual Lookup by UUID and Email in getScholarFromRegistry
    // -------------------------------------------------------------------------
    console.log('\n--- Test 1: Dual Lookup by UUID and Verified Email ---');
    const byId = getScholarFromRegistry(ADMIN_USER.id);
    assert.ok(byId, 'Must resolve admin scholar by exact UUID');
    assert.strictEqual(byId.email, ADMIN_USER.email);

    // Query with alternate/different UUID but matching email
    const byEmail = getScholarFromRegistry('different-uuid-from-oauth', ADMIN_USER.email);
    assert.ok(byEmail, 'Must resolve scholar by verified email when UUID differs');
    assert.strictEqual(byEmail.email, ADMIN_USER.email);
    console.log('  ✅ PASS: getScholarFromRegistry matches by canonical ID and by verified email');

    // -------------------------------------------------------------------------
    // TEST 2: Round 1 - Phone auto-migration of base64 avatar to persistent storage
    // -------------------------------------------------------------------------
    console.log('\n--- Test 2: Phone Auto-Migration of Base64 Avatar to Storage ---');
    // Simulate phone upload/migration via /api/profile/avatar
    const phoneUploadRes = await makeRequest('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${createMockJwt(ADMIN_USER)}`
      },
      body: JSON.stringify({ avatar: SAMPLE_PNG_BASE64 })
    });

    assert.strictEqual(phoneUploadRes.status, 200);
    assert.strictEqual(phoneUploadRes.json.ok, true);
    assert.ok(phoneUploadRes.json.avatarUrl, 'Must return persistent avatar URL');
    assert.ok(phoneUploadRes.json.avatarUrl.includes(ADMIN_USER.id), 'Persistent URL must reference scholar ID');
    const persistentAdminUrl = phoneUploadRes.json.avatarUrl;
    console.log(`  ✅ PASS: Phone successfully uploaded/migrated avatar: ${persistentAdminUrl}`);

    // -------------------------------------------------------------------------
    // TEST 3: Round 1 - PC fresh login retrieves identical persistent avatar
    // -------------------------------------------------------------------------
    console.log('\n--- Test 3: PC Fresh Login (Zero Local Storage) Retrieves Identical Avatar ---');
    // PC browser has zero localStorage. It makes an authenticated GET /api/profile
    const pcProfileRes = await makeRequest('/api/profile', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${createMockJwt(ADMIN_USER)}`
      }
    });

    assert.strictEqual(pcProfileRes.status, 200);
    assert.strictEqual(pcProfileRes.json.ok, true);
    assert.strictEqual(pcProfileRes.json.profile.avatar, persistentAdminUrl, 'PC must receive the exact persistent storage URL');
    console.log(`  ✅ PASS: PC retrieved identical persistent avatar: ${pcProfileRes.json.profile.avatar}`);

    // -------------------------------------------------------------------------
    // TEST 4: Round 2 - Cross-device photo update on PC reflected on Phone
    // -------------------------------------------------------------------------
    console.log('\n--- Test 4: Cross-Device Update - Update on PC Reflected on Phone ---');
    // Admin updates photo on PC
    const pcUpdateRes = await makeRequest('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${createMockJwt(ADMIN_USER)}`
      },
      body: JSON.stringify({ avatar: REPLACEMENT_PNG_BASE64 })
    });

    assert.strictEqual(pcUpdateRes.status, 200);
    const updatedUrl = pcUpdateRes.json.avatarUrl;
    assert.ok(updatedUrl, 'Updated photo must return new URL');

    // Phone calls /api/profile on refresh / sync
    const phoneSyncRes = await makeRequest('/api/profile', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${createMockJwt(ADMIN_USER)}`
      }
    });

    assert.strictEqual(phoneSyncRes.status, 200);
    assert.strictEqual(phoneSyncRes.json.profile.avatar, updatedUrl, 'Phone must immediately receive the updated photo URL');
    console.log(`  ✅ PASS: Updated photo reflected across devices: ${updatedUrl}`);

    // -------------------------------------------------------------------------
    // TEST 5: Round 2 - Photo removal on Phone reflected on PC
    // -------------------------------------------------------------------------
    console.log('\n--- Test 5: Cross-Device Photo Removal ---');
    const phoneRemoveRes = await makeRequest('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${createMockJwt(ADMIN_USER)}`
      },
      body: JSON.stringify({ action: 'remove' })
    });

    assert.strictEqual(phoneRemoveRes.status, 200);
    assert.strictEqual(phoneRemoveRes.json.action, 'removed');

    // PC fetches /api/profile
    const pcAfterRemoveRes = await makeRequest('/api/profile', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${createMockJwt(ADMIN_USER)}`
      }
    });

    assert.strictEqual(pcAfterRemoveRes.status, 200);
    assert.strictEqual(pcAfterRemoveRes.json.profile.avatar, '👩‍🔬', 'PC must receive default avatar after removal');
    console.log('  ✅ PASS: Photo removal cleanly synchronizes to default 👩‍🔬 across devices');

    // Restore admin photo for subsequent checks
    await makeRequest('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${createMockJwt(ADMIN_USER)}`
      },
      body: JSON.stringify({ avatar: SAMPLE_PNG_BASE64 })
    });

    // -------------------------------------------------------------------------
    // TEST 6: Round 3 - Three distinct student accounts upload pictures
    // -------------------------------------------------------------------------
    console.log('\n--- Test 6: Multi-Student Profile Picture Isolation & Upload ---');
    const uploadA = await makeRequest('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${createMockJwt(STUDENT_A)}`
      },
      body: JSON.stringify({ avatar: SAMPLE_PNG_BASE64 })
    });
    assert.strictEqual(uploadA.status, 200);
    const urlA = uploadA.json.avatarUrl;

    const uploadB = await makeRequest('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${createMockJwt(STUDENT_B)}`
      },
      body: JSON.stringify({ avatar: REPLACEMENT_PNG_BASE64 })
    });
    assert.strictEqual(uploadB.status, 200);
    const urlB = uploadB.json.avatarUrl;

    // Student C: No photo uploaded (default)
    const profileC = await makeRequest('/api/profile', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${createMockJwt(STUDENT_C)}`
      }
    });
    assert.strictEqual(profileC.status, 200);
    assert.strictEqual(profileC.json.profile.avatar, '👩‍🔬');

    console.log(`  ✅ PASS: Student A avatar: ${urlA}`);
    console.log(`  ✅ PASS: Student B avatar: ${urlB}`);
    console.log('  ✅ PASS: Student C default avatar: 👩‍🔬');

    // -------------------------------------------------------------------------
    // TEST 7: Admin Portal displays distinct student pictures
    // -------------------------------------------------------------------------
    console.log('\n--- Test 7: Admin Portal Student Directory Avatar Visibility ---');
    const adminDirectoryRes = await makeRequest('/api/admin/students?limit=100', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${createMockJwt(ADMIN_USER)}`
      }
    });

    assert.strictEqual(adminDirectoryRes.status, 200);
    assert.ok(Array.isArray(adminDirectoryRes.json.students), 'Admin students must be an array');
    const students = adminDirectoryRes.json.students;

    const foundA = students.find(s => s.id === STUDENT_A.id || s.email === STUDENT_A.email);
    assert.ok(foundA, 'Student A must appear in admin directory');
    assert.strictEqual(foundA.avatar, urlA, 'Student A avatar in directory must match uploaded image URL');

    const foundB = students.find(s => s.id === STUDENT_B.id || s.email === STUDENT_B.email);
    assert.ok(foundB, 'Student B must appear in admin directory');
    assert.strictEqual(foundB.avatar, urlB, 'Student B avatar in directory must match uploaded image URL');

    const foundAdmin = students.find(s => s.email === ADMIN_USER.email);
    assert.ok(foundAdmin, 'Admin must appear in directory');
    assert.ok(foundAdmin.avatar.startsWith('http') || foundAdmin.avatar.startsWith('/assets/'), 'Admin avatar must be a valid URL');
    console.log('  ✅ PASS: Admin Portal correctly displays each student\'s genuine profile picture');

    // -------------------------------------------------------------------------
    // TEST 8: Public static avatars served cleanly without service-worker caching
    // -------------------------------------------------------------------------
    console.log('\n--- Test 8: Static Avatar Serving & Service Worker Bypass ---');
    const swContent = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
    assert.ok(swContent.includes('/assets/avatars/'), 'sw.js must explicitly bypass /assets/avatars/');

    // Request the static admin avatar file directly
    const staticRes = await makeRequest(`/assets/avatars/${ADMIN_USER.id}.png`);
    // Or check if .jpg exists
    const staticJpgRes = await makeRequest(`/assets/avatars/${ADMIN_USER.id}.jpg`);
    assert.ok(staticRes.status === 200 || staticJpgRes.status === 200, 'Server must serve static avatar file with HTTP 200');
    console.log('  ✅ PASS: Static avatar files served with HTTP 200 and bypassed by service worker');

    console.log('\n======================================================');
    console.log('🎉 ALL BIOBUDDY CROSS-DEVICE AVATAR TESTS PASSED!');
    console.log('======================================================\n');
  } finally {
    server.close();
  }
}

runCrossDeviceTests().catch(err => {
  console.error('\n❌ TEST FAILED:', err);
  process.exit(1);
});
