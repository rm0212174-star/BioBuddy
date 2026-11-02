process.env.NODE_ENV = 'test';
process.env.ADMIN_EMAIL = 'rm0212174@gmail.com';
process.env.PORT = '3997';

const http = require('node:http');
const assert = require('node:assert');

const { server, testDatabaseStore } = require('../server.js');

function createAdminJwt(email = 'rm0212174@gmail.com') {
  const header = Buffer.from(JSON.stringify({ alg: 'none', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({
    sub: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
    email,
    email_confirmed_at: '2026-10-01T00:00:00Z',
    role: 'authenticated',
    exp: Math.floor(Date.now() / 1000) + 3600
  })).toString('base64url');
  return `${header}.${payload}.mockSig`;
}

function makeRequest(path, headers = {}) {
  return new Promise((resolve, reject) => {
    http.get({
      hostname: '127.0.0.1',
      port: 3997,
      path,
      headers
    }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, json: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, text: data });
        }
      });
    }).on('error', reject);
  });
}

async function runAuditTests() {
  console.log('======================================================');
  console.log('🧪 VERIFYING ADMIN ACCOUNT AUDIT & TEST FILTERING');
  console.log('======================================================\n');

  // Populate testDatabaseStore with exact production fixture accounts
  testDatabaseStore.auth_users = [
    {
      id: '9394d698-aa4d-408a-ab12-3af2a4608234',
      email: 'srinivasanharshavardini48@gmail.com',
      email_confirmed_at: '2026-10-25T15:12:46.000Z',
      app_metadata: { provider: 'google' },
      user_metadata: { full_name: 'Harshavardini Srinivasan', name: 'Harshavardini Srinivasan' },
      created_at: '2026-10-25T15:12:45.99287Z',
      last_sign_in_at: '2026-10-25T15:12:46.116038Z'
    },
    {
      id: 'c25e53f6-3e5c-4021-9d97-cb4cd432ae46',
      email: 'harshavardhini@gmail.com',
      email_confirmed_at: null,
      app_metadata: { provider: 'email' },
      user_metadata: { full_name: 'harshavardhini' },
      created_at: '2026-10-26T05:51:56.979806Z'
    },
    {
      id: '99be2b84-dadd-451a-aa6e-05cf5270ef9b',
      email: 'harsha@gmail.com',
      email_confirmed_at: null,
      app_metadata: { provider: 'email' },
      user_metadata: { full_name: 'harsha' },
      created_at: '2026-10-26T05:51:59.900677Z'
    },
    {
      id: '04e24660-01f3-454d-84a3-8ac09be82af4',
      email: 'biobuddy.probe.test@gmail.com',
      email_confirmed_at: null,
      app_metadata: { provider: 'email' },
      user_metadata: { full_name: 'biobuddy.probe.test' },
      created_at: '2026-10-24T20:22:54.997303Z'
    },
    {
      id: 'ab8c13b8-d742-4b4a-8b88-1aa80c889ed6',
      email: 'gauthamsaiju1@gmail.com',
      email_confirmed_at: null,
      app_metadata: { provider: 'email' },
      user_metadata: { full_name: 'gauthamsaiju1' },
      created_at: '2026-10-13T16:08:20.573942Z'
    },
    {
      id: 'df9da18a-e138-4c56-957c-f42e9fe7b786',
      email: 'richapagi155@gmail.com',
      email_confirmed_at: '2026-11-02T04:14:14.806327Z',
      app_metadata: { provider: 'google' },
      user_metadata: { full_name: 'Richa Pagi' },
      created_at: '2026-11-02T04:14:14.806327Z'
    },
    {
      id: 'a3469d4d-dedb-4396-8f94-8325a19087ca',
      email: 'sushma18704@gmail.com',
      email_confirmed_at: '2026-11-01T02:49:02.85133Z',
      app_metadata: { provider: 'google' },
      user_metadata: { full_name: 'Sushma MS' },
      created_at: '2026-11-01T02:49:02.85133Z'
    }
  ];
  testDatabaseStore.profiles = [];
  testDatabaseStore.learning_progress = [];
  testDatabaseStore.registered_scholars = [];
  testDatabaseStore.usePersistentRegistry = false;

  await new Promise(resolve => server.listen(3997, '127.0.0.1', resolve));
  const token = createAdminJwt();

  try {
    // 1. Check /api/admin/students default
    console.log('--- 1. Fetching All Accounts (/api/admin/students) ---');
    const { status: s1, json: dataAll } = await makeRequest('/api/admin/students?limit=100', {
      'Authorization': `Bearer ${token}`
    });
    assert.strictEqual(s1, 200, 'Expected HTTP 200');
    assert.strictEqual(dataAll.ok, true);
    assert.strictEqual(dataAll.pagination.total, 7);
    assert.strictEqual(dataAll.counts.totalRegistered, 7);
    assert.strictEqual(dataAll.counts.verifiedAccounts, 3);
    assert.strictEqual(dataAll.counts.unverifiedAccounts, 4);
    assert.strictEqual(dataAll.counts.testAccounts, 1);
    console.log(`  ✅ Total accounts: ${dataAll.pagination.total}`);
    console.log(`  ✅ Counts:`, dataAll.counts);

    // 2. Check verified filter
    console.log('--- 2. Fetching Verified Accounts ---');
    const { status: s2, json: dataVer } = await makeRequest('/api/admin/students?verified=verified&limit=100', {
      'Authorization': `Bearer ${token}`
    });
    assert.strictEqual(s2, 200);
    assert.strictEqual(dataVer.ok, true);
    assert.strictEqual(dataVer.students.length, 3);
    assert.ok(dataVer.students.every(s => s.emailVerified === true), 'All accounts must be verified');
    console.log(`  ✅ Verified count: ${dataVer.students.length}`);

    // 3. Check unverified filter
    console.log('--- 3. Fetching Unverified Accounts ---');
    const { status: s3, json: dataUnver } = await makeRequest('/api/admin/students?verified=unverified&limit=100', {
      'Authorization': `Bearer ${token}`
    });
    assert.strictEqual(s3, 200);
    assert.strictEqual(dataUnver.ok, true);
    assert.strictEqual(dataUnver.students.length, 4);
    assert.ok(dataUnver.students.every(s => s.emailVerified === false), 'All accounts must be unverified');
    console.log(`  ✅ Unverified count: ${dataUnver.students.length}`);

    // 4. Check test_accounts filter
    console.log('--- 4. Fetching Test Accounts ---');
    const { status: s4, json: dataTest } = await makeRequest('/api/admin/students?verified=test_accounts&limit=100', {
      'Authorization': `Bearer ${token}`
    });
    assert.strictEqual(s4, 200);
    assert.strictEqual(dataTest.ok, true);
    assert.strictEqual(dataTest.students.length, 1);
    assert.strictEqual(dataTest.students[0].email, 'biobuddy.probe.test@gmail.com');
    assert.strictEqual(dataTest.students[0].isTestAccount, true);
    console.log(`  ✅ Test accounts count: ${dataTest.students.length}`);
    console.log(`  ✅ Isolated test account: ${dataTest.students[0].email}`);

    // 5. Check Harsha records
    console.log('--- 5. Searching Harsha Records ---');
    const { status: s5, json: dataHarsha } = await makeRequest('/api/admin/students?search=harsha&limit=100', {
      'Authorization': `Bearer ${token}`
    });
    assert.strictEqual(s5, 200);
    assert.strictEqual(dataHarsha.students.length, 3);
    console.log(`  ✅ Matching Harsha accounts: ${dataHarsha.students.length}`);
    dataHarsha.students.forEach(s => {
      console.log(`     - Name: "${s.name}", Email: "${s.email}", Verified: ${s.emailVerified}, ID: ${s.id}`);
    });

    const origHarsha = dataHarsha.students.find(s => s.email === 'srinivasanharshavardini48@gmail.com');
    assert.ok(origHarsha, 'Original Harshavardini Srinivasan account must exist');
    assert.strictEqual(origHarsha.emailVerified, true, 'Original account must be verified');

    console.log('\n======================================================');
    console.log('Audit Verification Suite: ALL PASSED!');
    console.log('======================================================');
  } finally {
    server.close();
  }
}

runAuditTests().catch(err => {
  console.error('Audit Test Failed:', err);
  process.exit(1);
});
