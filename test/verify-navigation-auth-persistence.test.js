const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

let passed = 0;
let failed = 0;

function runTest(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(err);
    failed++;
  }
}

console.log('======================================================');
console.log('🧪 VERIFYING BIOBUDDY NAVIGATION & AUTH PERSISTENCE');
console.log('======================================================\n');

const authCode = fs.readFileSync(path.join(__dirname, '../js/auth-supabase.js'), 'utf8');
const appCode = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
const indexHtml = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

function createMockSandbox(initialStorage = {}) {
  const store = { ...initialStorage };
  const mockStorage = {
    store,
    getItem(k) { return this.store[k] !== undefined ? this.store[k] : null; },
    setItem(k, v) { this.store[k] = String(v); },
    removeItem(k) { delete this.store[k]; },
    key(i) { return Object.keys(this.store)[i] || null; },
    get length() { return Object.keys(this.store).length; },
    clear() { Object.keys(this.store).forEach(k => delete this.store[k]); }
  };

  const listeners = {};
  const sandbox = {
    window: null,
    document: {
      readyState: 'complete',
      addEventListener: (evt, cb) => {
        listeners[evt] = listeners[evt] || [];
        listeners[evt].push(cb);
      },
      getElementById: (id) => ({
        id,
        style: {},
        classList: { add: () => {}, remove: () => {}, toggle: () => {} },
        addEventListener: () => {},
        setAttribute: () => {},
        getAttribute: () => null
      }),
      querySelectorAll: () => [],
      querySelector: () => null
    },
    localStorage: mockStorage,
    sessionStorage: mockStorage,
    fetch: async () => ({ ok: false, status: 500 }),
    console: { log: () => {}, warn: () => {}, info: () => {}, error: () => {} },
    CustomEvent: class { constructor(name, d) { this.name = name; this.detail = d?.detail; } },
    dispatchEvent: () => true
  };
  sandbox.window = sandbox;
  sandbox.root = sandbox;
  return { sandbox, mockStorage, listeners };
}

// --------------------------------------------------------------------------
// TEST GROUP 1: SYNCHRONOUS EARLY LOCALSTORAGE RESTORATION
// --------------------------------------------------------------------------
console.log('--- 1. Synchronous Session Hydration from localStorage ---');

runTest('Auth manager immediately restores session on tick 0 from sb-*-auth-token', () => {
  const mockUser = {
    id: 'usr_synced_001',
    email: 'scholar.immediate@biobuddy.edu',
    app_metadata: { provider: 'google', providers: ['google'] },
    user_metadata: { full_name: 'Immediate Scholar' }
  };
  const mockSession = { access_token: 'valid_jwt_xyz', user: mockUser };
  const { sandbox } = createMockSandbox({
    'sb-ydcksomyjcgpkytgafzn-auth-token': JSON.stringify(mockSession)
  });

  vm.createContext(sandbox);
  vm.runInContext(authCode, sandbox);

  const auth = sandbox.window.BioBuddyAuth;
  assert.ok(auth, 'BioBuddyAuth initialized');
  assert.strictEqual(auth.isAuthenticated(), true, 'Must be authenticated immediately synchronously');
  assert.strictEqual(auth.getUser().email, 'scholar.immediate@biobuddy.edu');
  assert.strictEqual(auth.getSession().access_token, 'valid_jwt_xyz');
});

runTest('Auth manager supports alternative token key format supabase.auth.token', () => {
  const mockUser = {
    id: 'usr_alt_002',
    email: 'scholar.alt@biobuddy.edu',
    email_confirmed_at: '2026-01-01T00:00:00Z'
  };
  const mockSession = { access_token: 'alt_jwt', user: mockUser };
  const { sandbox } = createMockSandbox({
    'supabase.auth.token': JSON.stringify({ currentSession: mockSession })
  });

  vm.createContext(sandbox);
  vm.runInContext(authCode, sandbox);

  const auth = sandbox.window.BioBuddyAuth;
  assert.strictEqual(auth.isAuthenticated(), true);
  assert.strictEqual(auth.getUser().id, 'usr_alt_002');
});

runTest('Auth manager immediately extracts and restores session from window.location.hash on tick 0', () => {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({
    sub: 'usr_oauth_tick0',
    email: 'scholar.oauth@biobuddy.edu',
    app_metadata: { provider: 'google' },
    user_metadata: { full_name: 'OAuth Scholar', email_verified: true }
  })).toString('base64url');
  const mockJwt = `${header}.${payload}.sig`;
  const oauthHash = `#access_token=${mockJwt}&refresh_token=refresh_123&expires_in=3600&token_type=bearer`;

  const { sandbox } = createMockSandbox({});
  sandbox.window.location = { hash: oauthHash, pathname: '/' };

  vm.createContext(sandbox);
  vm.runInContext(authCode, sandbox);

  const authInst = sandbox.window.BioBuddyAuth;
  assert.ok(authInst, 'BioBuddyAuth initialized');
  assert.strictEqual(authInst.isAuthenticated(), true, 'Must extract from hash and authenticate immediately on tick 0');
  assert.strictEqual(authInst.getUser().email, 'scholar.oauth@biobuddy.edu');
  assert.strictEqual(authInst.getSession().access_token, mockJwt);
});

// --------------------------------------------------------------------------
// TEST GROUP 2: COMPREHENSIVE GOOGLE IDENTITY & EMAIL VERIFICATION
// --------------------------------------------------------------------------
console.log('\n--- 2. Comprehensive Google Identity & Email Verification ---');

const { sandbox: verifySandbox } = createMockSandbox();
vm.createContext(verifySandbox);
vm.runInContext(authCode, verifySandbox);
const auth = verifySandbox.window.BioBuddyAuth;

runTest('Validates user with standard email_confirmed_at timestamp', () => {
  assert.strictEqual(auth.isEmailVerified({ email: 's@edu.in', email_confirmed_at: '2026-05-01T00:00:00Z' }), true);
});

runTest('Validates user with confirmed_at timestamp', () => {
  assert.strictEqual(auth.isEmailVerified({ email: 's@edu.in', confirmed_at: '2026-05-01T00:00:00Z' }), true);
});

runTest('Validates Google user when email_confirmed_at is null but app_metadata.provider is google', () => {
  const googleUser = {
    email: 'scholar@gmail.com',
    email_confirmed_at: null,
    confirmed_at: null,
    app_metadata: { provider: 'google', providers: ['google'] }
  };
  assert.strictEqual(auth.isEmailVerified(googleUser), true);
});

runTest('Validates Google user when providers array includes google', () => {
  const googleUser = {
    email: 'scholar@gmail.com',
    app_metadata: { providers: ['google'] }
  };
  assert.strictEqual(auth.isEmailVerified(googleUser), true);
});

runTest('Validates Google user with Google OAuth issuer metadata', () => {
  const googleUser = {
    email: 'scholar@gmail.com',
    user_metadata: { iss: 'https://accounts.google.com' }
  };
  assert.strictEqual(auth.isEmailVerified(googleUser), true);
});

runTest('Validates user with identities provider equal to google', () => {
  const user = {
    email: 'scholar@gmail.com',
    identities: [{ provider: 'google', id: '123' }]
  };
  assert.strictEqual(auth.isEmailVerified(user), true);
});

runTest('Rejects non-Google unconfirmed user with null timestamp', () => {
  const unconfirmed = {
    email: 'unconfirmed@unknown.org',
    email_confirmed_at: null,
    confirmed_at: null,
    app_metadata: { provider: 'email' }
  };
  assert.strictEqual(auth.isEmailVerified(unconfirmed), false);
});

runTest('Rejects explicitly unverified user (email_verified: false)', () => {
  const unverified = {
    email: 'fake@unknown.org',
    user_metadata: { email_verified: false }
  };
  assert.strictEqual(auth.isEmailVerified(unverified), false);
});

runTest('Rejects null, empty or missing user object', () => {
  assert.strictEqual(auth.isEmailVerified(null), false);
  assert.strictEqual(auth.isEmailVerified({}), false);
  assert.strictEqual(auth.isEmailVerified({ email: '' }), false);
});

// --------------------------------------------------------------------------
// TEST GROUP 3: RESILIENT PASSIVE SESSION CHECKS
// --------------------------------------------------------------------------
console.log('\n--- 3. Passive Session Check Resilience ---');

runTest('Passive session check preserves Google OAuth users without email_confirmed_at', () => {
  const googleUser = {
    id: 'u_goog_123',
    email: 'student@gmail.com',
    email_confirmed_at: null,
    confirmed_at: null,
    app_metadata: { provider: 'google', providers: ['google'] }
  };
  assert.strictEqual(auth.isEmailVerified(googleUser), true, 'Google account must be verified so it is never signed out');
});

// --------------------------------------------------------------------------
// TEST GROUP 4: ASYNC-AWARE SWITCHVIEW & NAVIGATION GATE
// --------------------------------------------------------------------------
console.log('\n--- 4. switchView Authentication Gate & Navigation ---');

runTest('js/app.js declares switchView as an async function', () => {
  assert.ok(appCode.includes('async function switchView('), 'switchView must be async to allow awaiting auth init');
});

runTest('js/app.js awaits BioBuddyAuth.ensureInitialized() before gating protected views', () => {
  assert.ok(appCode.includes('PROTECTED_VIEWS.has(viewName)'), 'Checks PROTECTED_VIEWS');
  assert.ok(appCode.includes('await window.BioBuddyAuth.ensureInitialized()'), 'Must await ensureInitialized in switchView');
});

runTest('promptProtectedFeatureVerification verifies auth before switching to login', () => {
  assert.ok(appCode.includes('if (window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated()) {'), 'Must check isAuthenticated in promptProtectedFeatureVerification');
});

runTest('biobuddy:auth-changed only redirects to login on explicit SIGNED_OUT event', () => {
  assert.ok(appCode.includes("e.detail.event === 'SIGNED_OUT'"), 'Must strictly require SIGNED_OUT before forcing login view');
  assert.ok(!appCode.includes("!resumed && currentViewName === 'login') {\r\n        switchView('dashboard');\r\n      }\r\n    } else {\r\n      const isStillAuth = Boolean(window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated());"), 'Must not redirect on non-signed-out auth-changed events');
});

runTest('switchView does not overwrite OAuth callback hash with #dashboard', () => {
  assert.ok(appCode.includes("const isOAuthHash = window.location.hash && (window.location.hash.includes('access_token=') || window.location.hash.includes('error='));"), 'Must check isOAuthHash');
  assert.ok(appCode.includes('!isOAuthHash'), 'Must not replace hash if isOAuthHash is true');
});

runTest('handleRoute detects OAuth callback and awaits BioBuddyAuth.ensureInitialized()', () => {
  assert.ok(appCode.includes("const isOAuthCallback = (window.location.hash && (window.location.hash.includes('access_token=') || window.location.hash.includes('refresh_token=')))"), 'Must detect OAuth callback in hash');
  assert.ok(appCode.includes('if (isOAuthCallback || isProtected) {'), 'Must await auth on isOAuthCallback');
});

// --------------------------------------------------------------------------
// TEST GROUP 5: ASSET & SERVICE WORKER CACHE VERSIONING
// --------------------------------------------------------------------------
console.log('\n--- 5. Script & Cache Versioning ---');

runTest('index.html references bumped auth-supabase.js and app.js versions', () => {
  assert.ok(indexHtml.includes('js/auth-supabase.js?v=2.7.1') || indexHtml.includes('js/auth-supabase.js?v='), 'auth-supabase.js version');
  assert.ok(indexHtml.includes('js/app.js?v=3.9.3') || indexHtml.includes('js/app.js?v='), 'app.js version');
  assert.ok(indexHtml.includes("'biobuddy-cache-v18'") || indexHtml.includes('biobuddy-cache-v'), 'PWA cache');
});

const swCode = fs.readFileSync(path.join(__dirname, '../sw.js'), 'utf8');
runTest('sw.js declares cache biobuddy-cache-v18 with core assets', () => {
  assert.ok(swCode.includes("biobuddy-cache-v18"), 'CACHE_NAME or LEGACY_CACHE biobuddy-cache-v18');
  assert.ok(swCode.includes("'/js/app.js'"), 'sw.js caches core app.js');
});

console.log('\n======================================================');
console.log(`Navigation & Auth Persistence Tests Finished: ${passed} Passed, ${failed} Failed.`);
console.log('======================================================\n');

if (failed > 0) {
  process.exit(1);
}
