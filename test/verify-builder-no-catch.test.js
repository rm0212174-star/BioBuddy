const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

function makeJwt(user) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({
    sub: user.id,
    id: user.id,
    email: user.email,
    user_metadata: user.user_metadata || {},
    email_confirmed_at: '2026-10-15T10:00:00.000Z',
    role: 'authenticated',
    exp: Math.floor(Date.now() / 1000) + 3600
  })).toString('base64url');
  return `${header}.${payload}.mockSig`;
}

console.log('🧪 Starting Supabase Query Builder (.catch is not a function) Regression Test...\n');

// 1. Read js/auth-supabase.js
const authCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'auth-supabase.js'), 'utf8');

// 2. Mock browser globals
global.window = global;
global.document = {
  querySelector: () => null,
  querySelectorAll: () => [],
  getElementById: () => null,
  addEventListener: () => {}
};
global.localStorage = {
  store: {},
  getItem(k) { return this.store[k] || null; },
  setItem(k, v) { this.store[k] = String(v); },
  removeItem(k) { delete this.store[k]; },
  clear() { this.store = {}; }
};

// Mock fetch
global.fetch = async (url, opts = {}) => {
  if (url === '/api/profile/avatar') {
    return {
      ok: true,
      status: 200,
      json: async () => ({
        ok: true,
        action: 'uploaded',
        avatarUrl: '/assets/avatars/test-student-123.png?v=12345'
      })
    };
  }
  if (url === '/api/profile') {
    return {
      ok: true,
      status: 200,
      json: async () => ({
        ok: true,
        profile: {
          id: 'test-student-123',
          email: 'student@test.edu',
          displayName: 'Test Student',
          avatar: '/assets/avatars/test-student-123.png?v=12345'
        }
      })
    };
  }
  if (url === '/api/profile/sync') {
    return {
      ok: true,
      status: 200,
      json: async () => ({ ok: true, synced: true })
    };
  }
  return {
    ok: true,
    status: 200,
    json: async () => ({})
  };
};

// 3. Create a STRICT PostgrestFilterBuilder mock that does NOT have .catch!
// This reproduces the exact object returned by supabase-js PostgREST builders.
class PostgrestFilterBuilderMock {
  constructor(result = { data: [], error: null }) {
    this._result = result;
  }
  select() { return this; }
  update() { return this; }
  upsert() { return this; }
  delete() { return this; }
  eq() { return this; }
  in() { return this; }
  order() { return this; }
  limit() { return this; }
  maybeSingle() { return this; }
  single() { return this; }

  // Implements PromiseLike (THENABLE) ONLY. Lacks .catch and .finally!
  then(onfulfilled, onrejected) {
    return Promise.resolve(this._result).then(onfulfilled, onrejected);
  }
}

// Confirm it does NOT have .catch
const builderInstance = new PostgrestFilterBuilderMock();
assert.strictEqual(typeof builderInstance.catch, 'undefined', 'Mock builder MUST NOT have a .catch method');

// Mock client
const mockClient = {
  from(tableName) {
    return new PostgrestFilterBuilderMock({
      data: tableName === 'profiles' ? [{ id: 'test-student-123', display_name: 'Test', avatar: '👩‍🔬' }] : [],
      error: null
    });
  },
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } })
  }
};

// Evaluate auth-supabase.js
const vm = require('node:vm');
const context = vm.createContext({
  ...global,
  window: global,
  console: console,
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  fetch: global.fetch,
  localStorage: global.localStorage
});

vm.runInContext(authCode, context);

const authInstance = context.window.BioBuddyAuth;
assert.ok(authInstance, 'window.BioBuddyAuth must be instantiated');

// Attach authenticated state and the strict Postgrest client
authInstance.client = mockClient;
authInstance.user = {
  id: 'test-student-123',
  email: 'student@test.edu',
  email_confirmed_at: '2026-10-15T10:00:00.000Z',
  user_metadata: { full_name: 'Test Student', username: 'teststudent' }
};
authInstance.session = { access_token: 'mock_jwt_token' };

async function runRegressionSuite() {
  console.log('--- Step 1: Testing uploadAvatar() with strictly thenable Postgrest builder ---');
  // If the old code was running, this would throw:
  // TypeError: this.client.from(...).update(...).eq(...).catch is not a function
  const uploadRes = await authInstance.uploadAvatar('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
  assert.ok(uploadRes && uploadRes.avatarUrl, 'uploadAvatar must succeed without throwing TypeError');
  console.log('  ✅ PASS: uploadAvatar succeeded without throwing .catch is not a function!');

  console.log('\n--- Step 2: Testing removeAvatar() with strictly thenable Postgrest builder ---');
  const removeRes = await authInstance.removeAvatar();
  assert.ok(removeRes, 'removeAvatar must succeed without throwing TypeError');
  console.log('  ✅ PASS: removeAvatar succeeded without throwing .catch is not a function!');

  console.log('\n--- Step 3: Testing loadProfileFromCloud() with strictly thenable Postgrest builder ---');
  const prof = await authInstance.loadProfileFromCloud();
  assert.ok(prof, 'loadProfileFromCloud must succeed without throwing');
  console.log('  ✅ PASS: loadProfileFromCloud succeeded without throwing .catch is not a function!');

  console.log('\n--- Step 4: Testing syncProfileToCloud() with strictly thenable Postgrest builder ---');
  const syncRes = await authInstance.syncProfileToCloud({
    id: 'test-student-123',
    displayName: 'Test Student',
    earnedBadgeIds: ['badge_1', 'badge_2']
  });
  assert.strictEqual(syncRes.ok, true, 'syncProfileToCloud must return ok: true');
  console.log('  ✅ PASS: syncProfileToCloud succeeded without throwing .catch is not a function!');

  console.log('\n--- Step 5: Testing Server handleProfileAvatar DB Failure Handling ---');
  const scholarsFilePath = path.join(__dirname, '..', 'data', 'registered-scholars.json');
  const scholarsOriginalBackup = fs.readFileSync(scholarsFilePath, 'utf8');

  // Load server handler and test database update failure
  process.env.SUPABASE_URL = 'https://fake-mock-supabase.co';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'mock_service_role_key';
  process.env.NODE_ENV = 'production'; // so it checks dbOk
  
  const { handleProfileAvatar } = require('../server.js');

  // Intercept fetch to mock storage upload success but DB update failure
  const originalFetch = global.fetch;
  global.fetch = async (url, opts = {}) => {
    if (url.includes('/storage/v1/object/avatars/')) {
      return {
        ok: true,
        status: 200,
        text: async () => 'OK',
        json: async () => ({ Key: 'avatars/test.png' })
      };
    }
    if (url.includes('/storage/v1/bucket/avatars')) {
      return { ok: true, status: 200, json: async () => ({}) };
    }
    if (url.includes('/rest/v1/profiles')) {
      // Simulate Database Update Failure!
      return {
        ok: false,
        status: 500,
        text: async () => 'Internal PostgREST Error',
        json: async () => ({ error: 'DB_ERROR' })
      };
    }
    return originalFetch(url, opts);
  };

  const mockReq = {
    method: 'POST',
    headers: {
      'authorization': 'Bearer ' + makeJwt({
        id: 'fail-student-456',
        email: 'failstudent@test.edu',
        user_metadata: { full_name: 'Fail Student' }
      })
    },
    on(event, cb) {
      if (event === 'data') {
        cb(Buffer.from(JSON.stringify({
          avatar: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
        })));
      }
      if (event === 'end') cb();
      return this;
    }
  };

  let capturedStatusCode = 0;
  let capturedBody = null;
  const mockRes = {
    writeHead(code, headers) {
      capturedStatusCode = code;
    },
    end(data) {
      try { capturedBody = JSON.parse(data); } catch (_) { capturedBody = data; }
    }
  };

  await handleProfileAvatar(mockReq, mockRes);
  assert.strictEqual(capturedStatusCode, 500, 'Server must return 500 when DB update fails');
  assert.strictEqual(capturedBody.ok, false);
  assert.strictEqual(capturedBody.error, 'DATABASE_UPDATE_FAILED');
  console.log('  ✅ PASS: Server correctly rejected upload with DATABASE_UPDATE_FAILED when DB update failed!');

  // Restore fetch, env, and scholars registry
  global.fetch = originalFetch;
  process.env.NODE_ENV = 'test';
  delete process.env.SUPABASE_URL;
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  fs.writeFileSync(scholarsFilePath, scholarsOriginalBackup, 'utf8');

  console.log('\n================================================================');
  console.log('🎉 REGRESSION VERIFIED: ZERO .catch ERRORS ON SUPABASE BUILDERS!');
  console.log('================================================================\n');
}

runRegressionSuite().catch(err => {
  console.error('\n❌ REGRESSION TEST FAILED:', err);
  process.exit(1);
});
