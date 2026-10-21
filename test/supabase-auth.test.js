/**
 * ==============================================================================
 * BioBuddy - Supabase Auth & Cloud Sync Security Test Suite
 * File: test/supabase-auth.test.js
 * 
 * Verifies:
 * 1. Supabase configuration detection (configured vs. guest mode).
 * 2. Secret isolation: service_role key and GEMINI_API_KEY are NEVER leaked.
 * 3. /api/auth/config endpoint returns valid JSON with proper headers and CORS.
 * 4. SQL schema migration integrity: tables, RLS enabled, user policies.
 * 5. Frontend DOM elements for Auth modal, topbar button, and profile card.
 * 6. Static file security blocking access to raw schema files (.sql).
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;
delete process.env.SUPABASE_SERVICE_ROLE_KEY;
process.env.PORT = '3997';

const http = require('node:http');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const { server, getSupabaseConfig } = require('../server.js');
const BASE_URL = 'http://127.0.0.1:3997';

function makeRequest(method, reqPath, headers = {}) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: '127.0.0.1',
      port: 3997,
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
    req.end();
  });
}

async function runTests() {
  console.log('\n🧪 Starting BioBuddy Supabase Auth & Cloud Sync Test Suite...\n');
  let passed = 0;
  let failed = 0;

  function test(name, fn) {
    try {
      fn();
      console.log(`  ✅ PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ FAIL: ${name}`);
      console.error(`     Error: ${err.message}`);
      failed++;
    }
  }

  async function testAsync(name, fn) {
    try {
      await fn();
      console.log(`  ✅ PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ FAIL: ${name}`);
      console.error(`     Error: ${err.message}`);
      failed++;
    }
  }

  // Start HTTP server for testing
  await new Promise(resolve => server.listen(3997, '127.0.0.1', resolve));

  try {
    // Test 1: Fallback to Guest Mode when Supabase variables are absent
    test('getSupabaseConfig returns safe guest fallback when env is missing', () => {
      const origUrl = process.env.SUPABASE_URL;
      const origKey = process.env.SUPABASE_ANON_KEY;
      delete process.env.SUPABASE_URL;
      delete process.env.SUPABASE_ANON_KEY;

      const conf = getSupabaseConfig();
      assert.strictEqual(conf.configured, false);
      assert.strictEqual(conf.url, '');
      assert.strictEqual(conf.anonKey, '');
      assert.strictEqual(conf.authMode, 'guest_local');
      assert.deepStrictEqual(conf.missingFields, ['SUPABASE_URL', 'SUPABASE_ANON_KEY']);
      assert.ok(conf.diagnostics.includes('SUPABASE_URL'));
      assert.ok(conf.diagnostics.includes('SUPABASE_ANON_KEY'));

      if (origUrl) process.env.SUPABASE_URL = origUrl;
      if (origKey) process.env.SUPABASE_ANON_KEY = origKey;
    });

    // Test 2: Correct detection when publishable key is present
    test('getSupabaseConfig returns configured status with public anon key', () => {
      process.env.SUPABASE_URL = 'https://ydcksomyjcgpkytgafzn.supabase.co';
      process.env.SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy_anon_for_test';

      const conf = getSupabaseConfig();
      assert.strictEqual(conf.configured, true);
      assert.strictEqual(conf.url, 'https://ydcksomyjcgpkytgafzn.supabase.co');
      assert.strictEqual(conf.anonKey, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy_anon_for_test');
      assert.strictEqual(conf.authMode, 'supabase_google');
      assert.deepStrictEqual(conf.missingFields, []);
      assert.strictEqual(conf.diagnostics, 'Supabase configuration complete.');

      delete process.env.SUPABASE_URL;
      delete process.env.SUPABASE_ANON_KEY;
    });

    // Test 3: /api/auth/config endpoint responds 200 OK with security headers and diagnostics
    await testAsync('/api/auth/config endpoint returns 200 OK with JSON', async () => {
      const res = await makeRequest('GET', '/api/auth/config');
      assert.strictEqual(res.status, 200);
      assert.ok(res.json);
      assert.strictEqual(res.json.ok, true);
      assert.ok('configured' in res.json);
      assert.ok('authMode' in res.json);
      assert.ok('missingFields' in res.json);
      assert.ok('diagnostics' in res.json);
      assert.strictEqual(res.headers['x-content-type-options'], 'nosniff');
      assert.strictEqual(res.headers['referrer-policy'], 'strict-origin-when-cross-origin');
      assert.strictEqual(res.headers['permissions-policy'], 'camera=(), microphone=(), geolocation=()');
    });

    // Test 4: /api/auth/config NEVER leaks service_role secret even if set in env
    await testAsync('/api/auth/config NEVER leaks SUPABASE_SERVICE_ROLE_KEY', async () => {
      process.env.SUPABASE_SERVICE_ROLE_KEY = 'super_secret_service_role_key_should_never_leak';
      process.env.SUPABASE_URL = 'https://ydcksomyjcgpkytgafzn.supabase.co';
      process.env.SUPABASE_ANON_KEY = 'public_anon_key_only';

      const res = await makeRequest('GET', '/api/auth/config');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.body.includes('super_secret_service_role_key_should_never_leak'), false);
      assert.strictEqual(res.json.anonKey, 'public_anon_key_only');
      assert.strictEqual(res.json.serviceRoleKey, undefined);

      delete process.env.SUPABASE_SERVICE_ROLE_KEY;
      delete process.env.SUPABASE_URL;
      delete process.env.SUPABASE_ANON_KEY;
    });

    // Test 5: /api/auth/config rejects POST and DELETE methods with 405 Method Not Allowed
    await testAsync('/api/auth/config rejects POST method with 405', async () => {
      const res = await makeRequest('POST', '/api/auth/config');
      assert.strictEqual(res.status, 405);
    });

    // Test 6: Verify SQL schema migration file structure & RLS
    test('supabase-schema.sql creates all 4 required tables with RLS enabled', () => {
      const sqlPath = path.join(__dirname, '..', 'supabase-schema.sql');
      assert.ok(fs.existsSync(sqlPath), 'supabase-schema.sql must exist');
      const sql = fs.readFileSync(sqlPath, 'utf8');

      // Check required tables
      assert.ok(sql.includes('create table if not exists public.profiles'), 'Must create public.profiles table');
      assert.ok(sql.includes('create table if not exists public.learning_progress'), 'Must create public.learning_progress table');
      assert.ok(sql.includes('create table if not exists public.quiz_scores'), 'Must create public.quiz_scores table');
      assert.ok(sql.includes('create table if not exists public.user_badges'), 'Must create public.user_badges table');

      // Check RLS enabled on all 4 tables
      assert.ok(sql.includes('alter table public.profiles enable row level security;'), 'Must enable RLS on profiles');
      assert.ok(sql.includes('alter table public.learning_progress enable row level security;'), 'Must enable RLS on learning_progress');
      assert.ok(sql.includes('alter table public.quiz_scores enable row level security;'), 'Must enable RLS on quiz_scores');
      assert.ok(sql.includes('alter table public.user_badges enable row level security;'), 'Must enable RLS on user_badges');

      // Check auth.uid() user isolation policies
      assert.ok(sql.includes('auth.uid() = id'), 'Profiles must isolate to auth.uid()');
      assert.ok(sql.includes('auth.uid() = user_id'), 'Progress and scores must isolate to auth.uid()');
      assert.ok(sql.includes('"Users can update own badges"'), 'Must have UPDATE policy on user_badges for idempotent upserts');
      assert.ok(sql.includes('search_path = public, auth'), 'Must set secure search_path on SECURITY DEFINER trigger function');
      assert.ok(sql.includes('handle_new_user'), 'Must contain auto-provisioning trigger for new signups');
      assert.ok(!sql.toLowerCase().includes('drop policy'), 'Must not contain DROP POLICY (Zero-Drop verification)');
      assert.ok(!sql.toLowerCase().includes('drop trigger'), 'Must not contain DROP TRIGGER (Zero-Drop verification)');
    });

    // Test 7: Static file server blocks access to supabase-schema.sql
    await testAsync('Static server strictly blocks access to /supabase-schema.sql with 404', async () => {
      const res = await makeRequest('GET', '/supabase-schema.sql');
      assert.strictEqual(res.status, 404);
    });

    // Test 8: Frontend HTML contains dedicated Scholar Sign-In screen (view-login) and no popup modals
    test('index.html contains dedicated Scholar Sign-In screen (view-login) and no popup modals', () => {
      const htmlPath = path.join(__dirname, '..', 'index.html');
      const html = fs.readFileSync(htmlPath, 'utf8');

      assert.ok(html.includes('id="view-login"'), 'Must have dedicated view-login screen');
      assert.ok(!html.includes('id="supabaseAuthModal"'), 'Must not have popup modal (supabaseAuthModal removed)');
      assert.ok(html.includes('id="topbarAuthBtn"'), 'Must have topbarAuthBtn');
      assert.ok(html.includes('id="topbarUserControl"'), 'Must have topbarUserControl');
      assert.ok(html.includes('id="topbarUserName"'), 'Must have topbarUserName');
      assert.ok(html.includes('id="topbarSignOutBtn"'), 'Must have topbarSignOutBtn');
      assert.ok(html.includes('id="authGoogleBtn"'), 'Must have authGoogleBtn');
      assert.ok(!html.includes('id="authEmailForm"'), 'Must not have legacy authEmailForm');
      assert.ok(!html.includes('id="authOtpForm"'), 'Must not have legacy authOtpForm');
      assert.ok(html.includes('id="profileAuthActionBtn"'), 'Must have profileAuthActionBtn');
      assert.ok(html.includes('id="profileAuthBadge"'), 'Must have profileAuthBadge');
      assert.ok(html.includes('js/auth-supabase.js'), 'Must load js/auth-supabase.js');
    });

    // Test 9: Client script js/auth-supabase.js exists and parses cleanly
    test('js/auth-supabase.js exists and has valid syntax', () => {
      const authJsPath = path.join(__dirname, '..', 'js', 'auth-supabase.js');
      assert.ok(fs.existsSync(authJsPath), 'js/auth-supabase.js must exist');
      const code = fs.readFileSync(authJsPath, 'utf8');
      assert.doesNotThrow(() => {
        new Function(code);
      }, 'js/auth-supabase.js must parse with zero syntax errors');
    });

    // Test 10: Static file server serves js/auth-supabase.js with 200 OK
    await testAsync('Static server serves /js/auth-supabase.js with 200 OK and JS MIME type', async () => {
      const res = await makeRequest('GET', '/js/auth-supabase.js');
      assert.strictEqual(res.status, 200);
      assert.ok(res.headers['content-type'].includes('application/javascript'));
    });

    // Test 11: index.html contains visible Sign Out button in Student Profile
    test('index.html contains clearly visible Sign Out button (profileSignOutBtn)', () => {
      const htmlPath = path.join(__dirname, '..', 'index.html');
      const html = fs.readFileSync(htmlPath, 'utf8');
      assert.ok(html.includes('id="profileSignOutBtn"'), 'Must have profileSignOutBtn in Student Profile');
      assert.ok(html.includes('Sign Out'), 'Must contain Sign Out label');
    });

    function createAuthSandbox(extra = {}) {
      const vm = require('node:vm');
      const authJsCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'auth-supabase.js'), 'utf8');
      const sandbox = {
        URLSearchParams: global.URLSearchParams || URLSearchParams,
        URL: global.URL || URL,
        crypto: globalThis.crypto || (typeof require === 'function' ? require('node:crypto').webcrypto : null),
        TextEncoder: global.TextEncoder || TextEncoder,
        dispatchEvent: () => {},
        CustomEvent: class { constructor(t, opt) { this.type = t; this.detail = opt ? opt.detail : {}; } },
        BioBuddyGamification: { resetGuestProfile: () => {} },
        fetch: async () => ({ ok: false, status: 404 }),
        ...extra
      };
      sandbox.window = sandbox;
      sandbox.global = sandbox;
      sandbox.globalThis = sandbox;
      vm.runInNewContext(authJsCode, sandbox);
      sandbox.BioBuddyAuth.initPromise = Promise.resolve();
      return sandbox;
    }

    // Test 12: BioBuddyAuthManager signOut resets session, user, and dispatches SIGNED_OUT
    await testAsync('BioBuddyAuthManager signOut resets user session and dispatches SIGNED_OUT', async () => {
      let dispatchedEvent = null;
      const sandbox = createAuthSandbox({
        dispatchEvent: (evt) => { dispatchedEvent = evt; }
      });
      const auth = sandbox.BioBuddyAuth;

      // Simulate logged in verified state
      auth.user = { id: 'usr_123', email: 'scholar@uni.edu', email_confirmed_at: '2026-10-14T10:00:00Z' };
      auth.session = { access_token: 'fake_jwt_token' };
      assert.strictEqual(auth.isAuthenticated(), true);

      // Call signOut
      const outRes = await auth.signOut();
      assert.strictEqual(outRes.ok, true);
      assert.strictEqual(auth.user, null);
      assert.strictEqual(auth.session, null);
      assert.strictEqual(auth.isAuthenticated(), false);
      assert.ok(dispatchedEvent);
      assert.strictEqual(dispatchedEvent.detail.event, 'SIGNED_OUT');
      assert.strictEqual(dispatchedEvent.detail.authenticated, false);
    });

    // Test 13: BioBuddyAuthManager.isEmailVerified validates verified email fields
    test('BioBuddyAuthManager isEmailVerified validates email_confirmed_at, confirmed_at, and OAuth metadata', () => {
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;

      // Primary email_confirmed_at
      assert.strictEqual(auth.isEmailVerified({ email: 's@uni.edu', email_confirmed_at: '2026-10-14T10:00:00Z' }), true);
      // Fallback confirmed_at
      assert.strictEqual(auth.isEmailVerified({ email: 's@uni.edu', confirmed_at: '2026-10-14T10:00:00Z' }), true);
      // Google user_metadata.email_verified
      assert.strictEqual(auth.isEmailVerified({ email: 's@uni.edu', user_metadata: { email_verified: true } }), true);
      assert.strictEqual(auth.isEmailVerified({ email: 's@uni.edu', user_metadata: { email_verified: 'true' } }), true);
      // Google identity_data
      assert.strictEqual(auth.isEmailVerified({
        email: 's@uni.edu',
        identities: [{ provider: 'google', identity_data: { email_verified: true } }]
      }), true);

      // Unverified accounts must return false
      assert.strictEqual(auth.isEmailVerified(null), false);
      assert.strictEqual(auth.isEmailVerified({}), false);
      assert.strictEqual(auth.isEmailVerified({ email: '' }), false);
      assert.strictEqual(auth.isEmailVerified({ email: 'unverified@uni.edu', email_confirmed_at: null }), false);
      assert.strictEqual(auth.isEmailVerified({ email: 'unverified@uni.edu', user_metadata: { email_verified: false } }), false);
    });

    // Test 14: BioBuddyAuthManager isAuthenticated strictly denies unverified accounts
    test('BioBuddyAuthManager isAuthenticated strictly requires verified email address', () => {
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;

      // Session exists but email is unverified -> isAuthenticated MUST be false
      auth.user = { id: 'u_unverified', email: 'unverified@uni.edu' };
      auth.session = { access_token: 'fake_jwt' };
      assert.strictEqual(auth.isAuthenticated(), false, 'Unverified email must not be authenticated');

      // Verified email -> isAuthenticated is true
      auth.user = { id: 'u_verified', email: 'verified@uni.edu', email_confirmed_at: '2026-10-14T10:00:00Z' };
      assert.strictEqual(auth.isAuthenticated(), true, 'Verified email must be authenticated');
    });

    // Test 15: Cloud Sync strictly blocks unauthenticated guests from modifying Supabase
    await testAsync('syncProfileToCloud rejects unauthenticated guest save requests', async () => {
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;
      auth.user = null;
      auth.session = null;

      const syncRes = await auth.syncProfileToCloud({ displayName: 'Guest' });
      assert.strictEqual(syncRes.ok, false);
      assert.strictEqual(syncRes.error, 'NOT_AUTHENTICATED');
    });

    // Test 16: recordQuizScoreToCloud strictly blocks unauthenticated guests from saving quiz scores
    await testAsync('recordQuizScoreToCloud rejects unauthenticated guest score requests', async () => {
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;
      auth.user = null;
      auth.session = null;

      const scoreRes = await auth.recordQuizScoreToCloud({ score: 10, totalQuestions: 10 });
      assert.strictEqual(scoreRes.ok, false);
      assert.strictEqual(scoreRes.error, 'NOT_AUTHENTICATED');
    });

    // Test 17: js/gamification.js contains ZERO mock players or fake demo accounts
    test('js/gamification.js contains zero fake players and handles genuine empty leaderboard', () => {
      const gamificationCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'gamification.js'), 'utf8');
      assert.ok(!gamificationCode.includes('MOCK_LEADERBOARD_PLAYERS'), 'Must not contain MOCK_LEADERBOARD_PLAYERS');
      assert.ok(!gamificationCode.includes('Sarah Connor'), 'Must not contain fake name Sarah Connor');
      assert.ok(!gamificationCode.includes('Liam Vance'), 'Must not contain fake name Liam Vance');
      assert.ok(!gamificationCode.includes('Maya Patel'), 'Must not contain fake name Maya Patel');
      assert.ok(!gamificationCode.includes('Kenji Sato'), 'Must not contain fake name Kenji Sato');
    });

    // Test 18: BioBuddyQuizServer leaderboard starts completely empty with 0 fake seeds
    test('BioBuddyQuizServer leaderboard starts completely empty without fake seeds', () => {
      const BioBuddyQuizServer = require('../js/quiz-server.js');
      const quizServer = new BioBuddyQuizServer();
      assert.strictEqual(quizServer.leaderboard.length, 0, 'Server leaderboard must start with 0 entries');
      const lb = quizServer.getLeaderboard();
      assert.strictEqual(lb.total, 0, 'Leaderboard total must be 0');
      assert.deepStrictEqual(lb.leaderboard, [], 'Leaderboard array must be empty');
    });

    // Test 19: fetchLeaderboard never leaks email addresses and breaks ties consistently
    await testAsync('fetchLeaderboard never exposes email addresses and breaks ties consistently', async () => {
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;

      // Mock client with 2 test scores having same score but different durations
      auth.configured = true;
      auth.initPromise = Promise.resolve();
      auth.client = {
        from: (table) => {
          if (table === 'quiz_scores') {
            return {
              select: () => ({
                order: () => ({
                  order: () => ({
                    order: () => ({
                      limit: async () => ({
                        data: [
                          { id: 'sc_1', user_id: 'u1', score: 10, total_questions: 10, duration_seconds: 45, accuracy_pct: 100, completed_at: '2026-10-12T10:00:00Z' },
                          { id: 'sc_2', user_id: 'u2', score: 10, total_questions: 10, duration_seconds: 60, accuracy_pct: 100, completed_at: '2026-10-12T10:05:00Z' }
                        ],
                        error: null
                      })
                    })
                  })
                })
              })
            };
          }
          if (table === 'profiles') {
            return {
              select: () => ({
                in: async () => ({
                  data: [
                    { id: 'u1', display_name: 'Genuine Scholar A', username: 'scholar_a', avatar: '🧬' },
                    { id: 'u2', display_name: 'Genuine Scholar B', username: 'scholar_b', avatar: '🧪' }
                  ],
                  error: null
                })
              })
            };
          }
          return {};
        }
      };

      const lbRes = await auth.fetchLeaderboard({ limit: 10 });
      assert.strictEqual(lbRes.ok, true);
      assert.strictEqual(lbRes.total, 2);
      assert.strictEqual(lbRes.leaderboard[0].username, 'scholar_a', 'Faster 45s attempt should be ranked #1');
      assert.strictEqual(lbRes.leaderboard[1].username, 'scholar_b', 'Slower 60s attempt should be ranked #2');

      // Verify ZERO email fields in response
      lbRes.leaderboard.forEach(entry => {
        assert.strictEqual(entry.email, undefined, 'Leaderboard entry must NEVER contain user email');
      });
    });

    // Test 20: BioBuddyGamification loadProfile purges legacy 420-point mock data and starts at clean 0 points
    test('BioBuddyGamification loadProfile automatically purges legacy 420-point mock data', () => {
      const vm = require('node:vm');
      const gamCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'gamification.js'), 'utf8');
      const storageMock = {
        'biobuddy_student_profile_v2': JSON.stringify({
          displayName: 'Alex Chen',
          username: 'alex_biotech',
          lifetimePoints: 420,
          weeklyPoints: 180,
          streakDays: 4,
          quizzesCompleted: 7,
          quizzesCorrect: 28,
          quizzesTotalQuestions: 35
        })
      };

      const mockWin = {
        document: { documentElement: { setAttribute() {}, getAttribute() { return 'light'; } } },
        localStorage: {
          getItem: (k) => storageMock[k] || null,
          setItem: (k, v) => { storageMock[k] = v; }
        },
        dispatchEvent() {}
      };
      class MockCustomEvent { constructor(t, d) { this.type = t; this.detail = d; } }
      const ctx = {
        window: mockWin,
        document: mockWin.document,
        localStorage: mockWin.localStorage,
        CustomEvent: MockCustomEvent,
        console
      };
      vm.runInNewContext(gamCode, ctx);

      const inst = ctx.window.BioBuddyGamification;
      assert.ok(inst, 'BioBuddyGamification instance exists');
      const profile = inst.getProfile();
      assert.strictEqual(profile.lifetimePoints, 0, 'Legacy 420 points must be purged to 0');
      assert.strictEqual(profile.weeklyPoints, 0, 'Legacy 180 weekly points must be purged to 0');
      assert.strictEqual(profile.quizzesCompleted, 0, 'Legacy 7 completed quizzes must be purged to 0');
      assert.strictEqual(profile.displayName, 'Scholar', 'Legacy Alex Chen name must be reset to Scholar');
    });

    // Test 21: Topbar auth UI components are properly styled and integrated
    test('index.html contains modern topbar auth wrapper and two-state controls', () => {
      const htmlPath = path.join(__dirname, '..', 'index.html');
      const html = fs.readFileSync(htmlPath, 'utf8');
      assert.ok(html.includes('class="topbar-auth-wrap"'), 'Must have topbar-auth-wrap');
      assert.ok(html.includes('class="topbar-auth-icon"'), 'Must have modern SVG icon in topbar-auth-btn');
      assert.ok(html.includes('class="topbar-user-control"'), 'Must have topbar-user-control');
      assert.ok(html.includes('class="topbar-user-btn"'), 'Must have topbar-user-btn');
      assert.ok(html.includes('class="user-status-dot"'), 'Must have user-status-dot');
      assert.ok(html.includes('class="topbar-signout-btn"'), 'Must have topbar-signout-btn');

      // Verify zero hardcoded 420 pts in topbar static HTML
      assert.ok(!html.includes('>420 pts<'), 'Must not have hardcoded 420 pts in topbar HTML');
      assert.ok(html.includes('id="authGuestModeNotice"'), 'Must have authGuestModeNotice container');
    });

    // Test 22: BioBuddyAuthManager init denies unverified Google sessions and safely signs out
    await testAsync('BioBuddyAuthManager init denies unverified Google sessions and safely signs out', async () => {
      let signedOut = false;
      const sandbox = createAuthSandbox({
        fetch: async () => ({
          ok: true,
          status: 200,
          json: async () => ({
            configured: true,
            url: 'https://test.supabase.co',
            anonKey: 'test_anon_key',
            authMode: 'supabase_google'
          })
        }),
        supabase: {
          createClient: () => ({
            auth: {
              getSession: async () => ({
                data: {
                  session: {
                    access_token: 'fake_unverified_token',
                    user: { id: 'u_bad', email: 'unverified@gmail.com', email_confirmed_at: null }
                  }
                },
                error: null
              }),
              onAuthStateChange: () => {},
              signOut: async () => { signedOut = true; return { error: null }; }
            }
          })
        }
      });
      const auth = sandbox.BioBuddyAuth;
      delete auth.initPromise;
      await auth.init();

      assert.strictEqual(signedOut, true, 'Must call signOut for unverified accounts');
      assert.strictEqual(auth.user, null, 'User must be null after rejection');
      assert.strictEqual(auth.session, null, 'Session must be null after rejection');
      assert.strictEqual(auth.isAuthenticated(), false);
      const err = auth.getOAuthError();
      assert.ok(err && err.includes('Access Denied'), 'Must set friendly Access Denied message');
    });

    // Test 23: BioBuddyAuthManager onAuthStateChange denies unverified Google accounts
    await testAsync('BioBuddyAuthManager onAuthStateChange denies unverified Google accounts', async () => {
      let authChangeCb = null;
      let signedOut = false;
      let dispatchedEvents = [];

      const sandbox = createAuthSandbox({
        dispatchEvent: (e) => { dispatchedEvents.push(e); },
        fetch: async () => ({
          ok: true,
          status: 200,
          json: async () => ({
            configured: true,
            url: 'https://test.supabase.co',
            anonKey: 'test_anon_key',
            authMode: 'supabase_google'
          })
        }),
        supabase: {
          createClient: () => ({
            auth: {
              getSession: async () => ({ data: { session: null }, error: null }),
              onAuthStateChange: (cb) => { authChangeCb = cb; },
              signOut: async () => { signedOut = true; return { error: null }; }
            }
          })
        }
      });
      const auth = sandbox.BioBuddyAuth;
      delete auth.initPromise;
      await auth.init();

      assert.ok(authChangeCb, 'Must register onAuthStateChange listener');
      // Fire auth change with unverified Google user
      await authChangeCb('SIGNED_IN', {
        access_token: 'tok_unverified',
        user: { id: 'u_google_unverified', email: 'unverified@gmail.com', email_confirmed_at: null }
      });

      assert.strictEqual(signedOut, true, 'Must call signOut when unverified user attempts sign-in');
      assert.strictEqual(auth.user, null, 'User must not be logged in');
      assert.strictEqual(auth.isAuthenticated(), false);
    });

    // Test 24: Legacy OTP methods are completely disabled in favor of Google OAuth
    await testAsync('BioBuddyAuthManager sendOtp and verifyOtp report OTP_DISABLED', async () => {
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;

      const otpRes = await auth.sendOtp('scholar@uni.edu');
      assert.strictEqual(otpRes.ok, false);
      assert.strictEqual(otpRes.error, 'OTP_DISABLED');

      const vRes = await auth.verifyOtp('scholar@uni.edu', '123456');
      assert.strictEqual(vRes.ok, false);
      assert.strictEqual(vRes.error, 'OTP_DISABLED');
    });

    // Test 25: Contextual feature gate notice elements and styles
    test('index.html and css/style.css contain contextual feature gate notice', () => {
      const htmlPath = path.join(__dirname, '..', 'index.html');
      const html = fs.readFileSync(htmlPath, 'utf8');
      assert.ok(html.includes('id="authFeatureGateNotice"'), 'Must have authFeatureGateNotice in modal');
      assert.ok(html.includes('id="authGateFeatureName"'), 'Must have authGateFeatureName in modal');
      assert.ok(html.includes('id="authGateMessage"'), 'Must have authGateMessage in modal');

      const cssPath = path.join(__dirname, '..', 'css', 'style.css');
      const css = fs.readFileSync(cssPath, 'utf8');
      assert.ok(css.includes('.auth-feature-gate-notice'), 'Must have styles for .auth-feature-gate-notice');
      assert.ok(css.includes('.gate-notice-title'), 'Must have styles for .gate-notice-title');
    });

    // Test 26: Global Email Verification Gate protects student features including dashboard
    test('js/app.js protects student features including dashboard while keeping public features open', () => {
      const appJsPath = path.join(__dirname, '..', 'js', 'app.js');
      const appJs = fs.readFileSync(appJsPath, 'utf8');

      // Check PROTECTED_VIEWS contains dashboard, equipment, diagrams, and all student features
      assert.ok(appJs.includes("'dashboard'"), 'Must protect dashboard');
      assert.ok(appJs.includes("'equipment'"), 'Must protect equipment (Lab)');
      assert.ok(appJs.includes("'diagrams'"), 'Must protect diagrams (Diagrams)');
      assert.ok(appJs.includes("'askAi'"), 'Must protect askAi');
      assert.ok(appJs.includes("'researchFinder'"), 'Must protect researchFinder');
      assert.ok(appJs.includes("'questionBank'"), 'Must protect questionBank');
      assert.ok(appJs.includes("'quiz'"), 'Must protect quiz');
      assert.ok(appJs.includes("'arcade'"), 'Must protect arcade');
      assert.ok(appJs.includes("'career'"), 'Must protect career');
      assert.ok(appJs.includes("'leaderboard'"), 'Must protect leaderboard');
      assert.ok(appJs.includes("'profile'"), 'Must protect profile');

      // Check interceptor logic exists in switchView
      assert.ok(appJs.includes('PROTECTED_VIEWS.has(viewName) && !isAuth'), 'Must check PROTECTED_VIEWS in switchView');
      assert.ok(appJs.includes('promptProtectedFeatureVerification'), 'Must prompt verification when unauthenticated');
    });

    // Test 27: Google OAuth navigation resumption and protected route gating in js/app.js
    test('js/app.js handles Google OAuth initiation and resumes pending navigation from sessionStorage', () => {
      const appJsPath = path.join(__dirname, '..', 'js', 'app.js');
      const appJs = fs.readFileSync(appJsPath, 'utf8');

      assert.ok(appJs.includes('signInWithGoogle'), 'Must call signInWithGoogle');
      assert.ok(appJs.includes('checkAndResumePendingNavigation'), 'Must resume navigation to intended target after Google sign-in');
      assert.ok(appJs.includes('biobuddy_pending_protected_nav'), 'Must persist pending navigation in sessionStorage across OAuth redirect');
    });

    // Test 28: BioBuddyAuthManager.signInWithGoogle initiates OAuth with provider: google and production redirect
    await testAsync('BioBuddyAuthManager signInWithGoogle initiates OAuth with provider google and production redirect', async () => {
      let oauthArgs = null;
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;
      auth.configured = true;
      auth.client = {
        auth: {
          signInWithOAuth: async (args) => {
            oauthArgs = args;
            return { data: { provider: 'google', url: 'https://accounts.google.com/o/oauth2/v2/auth' }, error: null };
          }
        }
      };

      const res = await auth.signInWithGoogle();
      assert.strictEqual(res.ok, true);
      assert.ok(oauthArgs, 'Must call signInWithOAuth');
      assert.strictEqual(oauthArgs.provider, 'google');
      assert.ok(oauthArgs.options.redirectTo, 'Must provide redirectTo');
      assert.strictEqual(oauthArgs.options.redirectTo, 'https://biobuddy-2wq3.onrender.com/');
      assert.strictEqual(oauthArgs.options.queryParams.prompt, 'select_account');
    });

    // Test 29: BioBuddyAuthManager.signInWithGoogle reports safe diagnostics when unconfigured
    await testAsync('BioBuddyAuthManager signInWithGoogle reports safe diagnostics when unconfigured', async () => {
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;
      auth.configured = false;
      auth.client = null;
      auth.missingFields = ['SUPABASE_URL', 'SUPABASE_ANON_KEY'];

      const res = await auth.signInWithGoogle();
      assert.strictEqual(res.ok, false);
      assert.strictEqual(res.error, 'CONFIG_MISSING');
      assert.ok(res.message.includes('Guest Scholar Mode'));
    });

    // Test 30: BioBuddyAuthManager init captures and clears OAuth error params from URL without crashing
    await testAsync('BioBuddyAuthManager init detects and clears OAuth errors in URL gracefully', async () => {
      let replacedUrl = null;
      const sandbox = createAuthSandbox({
        location: {
          search: '?error=access_denied&error_description=User+cancelled+sign-in',
          hash: '',
          pathname: '/'
        },
        history: {
          replaceState: (state, title, url) => { replacedUrl = url; }
        }
      });
      const auth = sandbox.BioBuddyAuth;
      delete auth.initPromise; // force re-init
      await auth.init();

      const oErr = auth.getOAuthError();
      assert.ok(oErr, 'Must capture OAuth error');
      assert.ok(oErr.includes('cancelled') || oErr.includes('declined'), 'Must present friendly cancelled message');
      assert.strictEqual(replacedUrl, '/', 'Must clean URL query parameters without full reload');
    });

    // Test 31: BioBuddyAuthManager.syncOnLogin populates profile with Google user metadata
    await testAsync('BioBuddyAuthManager syncOnLogin populates profile with Google user metadata', async () => {
      let savedProfile = null;
      const sandbox = createAuthSandbox({
        BioBuddyGamification: {
          profile: null,
          saveProfile: function() { savedProfile = this.profile; },
          renderProfileView: () => {},
          renderTopbarChip: () => {}
        }
      });
      const auth = sandbox.BioBuddyAuth;
      auth.user = {
        id: 'usr_google_456',
        email: 'priya.sharma@university.ac.in',
        email_confirmed_at: '2026-10-14T10:00:00Z',
        user_metadata: {
          full_name: 'Dr. Priya Sharma',
          name: 'Dr. Priya Sharma',
          email_verified: true
        }
      };
      auth.session = { access_token: 'fake_jwt' };
      auth.loadProfileFromCloud = async () => null; // New account
      auth.syncProfileToCloud = async (p) => ({ ok: true });

      await auth.syncOnLogin();
      assert.ok(savedProfile, 'Must save profile on login');
      assert.strictEqual(savedProfile.displayName, 'Dr. Priya Sharma', 'Must use Google full_name for displayName');
      assert.strictEqual(savedProfile.lifetimePoints, 0, 'New account must start with 0 points');
    });

    // Test 32: index.html contains Sign in with Google button and clean branding on dedicated screen
    test('index.html contains Sign in with Google button and clean branding on dedicated screen', () => {
      const htmlPath = path.join(__dirname, '..', 'index.html');
      const html = fs.readFileSync(htmlPath, 'utf8');

      assert.ok(html.includes('id="authGoogleBtn"'), 'Must have authGoogleBtn on sign-in screen');
      assert.ok(html.includes('Sign in with Google'), 'Must have Sign in with Google label');
      assert.ok(html.includes('id="authGoogleLoading"'), 'Must have authGoogleLoading indicator');
      assert.ok(html.includes('id="authGoogleError"'), 'Must have authGoogleError container');

      // Verify no provider branding is shown in user-facing screen
      const loginSection = html.slice(html.indexOf('id="view-login"'), html.indexOf('id="view-dashboard"'));
      assert.ok(!loginSection.includes('Supabase Auth'), 'Sign-in screen must not display Supabase Auth branding');
      assert.ok(loginSection.includes('BioBuddy Academic Platform'), 'Sign-in screen must display BioBuddy Academic branding');
    });

    // Test 33: index.html dedicated sign-in screen contains no email OTP inputs or magic link prompts
    test('index.html dedicated sign-in screen contains no email OTP inputs or magic link prompts', () => {
      const htmlPath = path.join(__dirname, '..', 'index.html');
      const html = fs.readFileSync(htmlPath, 'utf8');

      // Find the user-facing sign-in screen
      const loginSection = html.slice(html.indexOf('id="view-login"'), html.indexOf('id="view-dashboard"'));
      assert.ok(!loginSection.includes('authOtpInput'), 'Sign-in screen must not contain OTP code input');
      assert.ok(!loginSection.includes('authResendBtn'), 'Sign-in screen must not contain resend code button');
      assert.ok(!loginSection.includes('authChangeEmailBtn'), 'Sign-in screen must not contain change email button');
      assert.ok(!loginSection.includes('magic-link'), 'Must not prompt user for magic link');
    });

    // Test 34: BioBuddyAuthManager scrubs sensitive access_token fragment from URL hash after session restoration
    await testAsync('BioBuddyAuthManager init scrubs sensitive access_token fragment from URL hash after session restoration', async () => {
      let replacedUrl = null;
      const sandbox = createAuthSandbox({
        location: {
          search: '',
          hash: '#access_token=secret_token&expires_in=3600&token_type=bearer',
          pathname: '/'
        },
        history: {
          replaceState: (state, title, url) => { replacedUrl = url; }
        },
        fetch: async () => ({
          ok: true,
          json: async () => ({
            configured: true,
            url: 'https://ydcksomyjcgpkytgafzn.supabase.co',
            anonKey: 'fake_anon'
          })
        }),
        supabase: {
          createClient: () => ({
            auth: {
              getSession: async () => ({
                data: {
                  session: {
                    user: {
                      id: 'usr_verified_1',
                      email: 'student@university.edu',
                      email_confirmed_at: '2026-10-14T10:00:00Z'
                    }
                  }
                },
                error: null
              }),
              onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } })
            }
          })
        }
      });
      const auth = sandbox.BioBuddyAuth;
      delete auth.initPromise;
      await auth.init();

      assert.strictEqual(auth.isAuthenticated(), true);
      assert.strictEqual(replacedUrl, '/', 'Must scrub access_token from address bar after session restore');
    });

    // Test 35: js/app.js ignores OAuth callback tokens in hash and checkAndResumePendingNavigation returns boolean
    test('js/app.js ignores OAuth callback tokens in hash and checkAndResumePendingNavigation returns boolean', () => {
      const appJs = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');
      assert.ok(appJs.includes("raw.startsWith('access_token=')"), 'handleRoute must detect and ignore access_token in hash');
      assert.ok(appJs.includes('function checkAndResumePendingNavigation()'), 'Must define checkAndResumePendingNavigation');
      assert.ok(appJs.includes('return true;'), 'checkAndResumePendingNavigation must return true on successful resume');
      assert.ok(appJs.includes('return false;'), 'checkAndResumePendingNavigation must return false when not resumed');
    });

    // Test 36: Mobile header prevents title cutoff, aligns controls, and hides non-essential notification button on mobile
    test('Mobile header CSS prevents title cutoff and aligns 5 core controls without overlap', () => {
      const css = fs.readFileSync(path.join(__dirname, '..', 'css', 'style.css'), 'utf8');
      assert.ok(css.includes('.topbar-left'), 'Must have .topbar-left styles');
      assert.ok(css.includes('flex: 0 0 auto;'), 'topbar-left must not shrink title to 0');
      assert.ok(css.includes('#breadcrumbCurrent'), 'Must style #breadcrumbCurrent');
      assert.ok(css.includes('#notificationBtn') && css.includes('display: none !important;'), 'Must hide #notificationBtn on mobile header');
      assert.ok(css.includes('.theme-selector-wrap'), 'Must have compact theme controls');
      assert.ok(css.includes('.topbar-student-chip'), 'Must have compact student chip');
      assert.ok(css.includes('.topbar-auth-wrap'), 'Must have auth button wrapper');
    });

    // Test 37: Mobile bottom dock keeps 5 destinations evenly spaced with safe-area insets and no horizontal scroll
    test('Mobile bottom dock has 5 evenly spaced items with safe-area insets and no horizontal scroll', () => {
      const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
      assert.ok(html.includes('data-nav="dashboard"'), 'Must have Home in bottom dock');
      assert.ok(html.includes('data-nav="equipment"'), 'Must have Lab in bottom dock');
      assert.ok(html.includes('data-nav="diagrams"'), 'Must have Diagrams in bottom dock');
      assert.ok(html.includes('data-nav="question-bank"'), 'Must have Practice in bottom dock');
      assert.ok(html.includes('data-nav="ask-ai"'), 'Must have Ask AI in bottom dock');

      const css = fs.readFileSync(path.join(__dirname, '..', 'css', 'style.css'), 'utf8');
      assert.ok(css.includes('env(safe-area-inset-bottom, 0px)'), 'Must respect safe-area insets on mobile bottom dock');
      assert.ok(css.includes('width: 100%;') && css.includes('max-width: 100vw;'), 'Must prevent horizontal overflow on bottom dock');
      assert.ok(css.includes('max-width: 20%;'), 'Must keep 5 items evenly spaced at 20% width');
      assert.ok(css.includes('text-overflow: ellipsis;'), 'Must handle label overflow cleanly');
    });

    // Test 38: Student actions strictly require authentication before running
    test('Student actions startQuiz, submitAiQuestion, and executeResearchSearch enforce authentication', () => {
      const appJs = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');
      assert.ok(appJs.includes("promptProtectedFeatureVerification('quiz')"), 'startQuiz must enforce authentication');
      assert.ok(appJs.includes("promptProtectedFeatureVerification('askAi')"), 'submitAiQuestion must enforce authentication');
      assert.ok(appJs.includes("promptProtectedFeatureVerification('researchFinder')"), 'executeResearchSearch must enforce authentication');
    });

    // Test 39: index.html contains complete student profile photo upload, email display, and academic details
    test('index.html contains profile photo upload/remove, email display, and academic details', () => {
      const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
      assert.ok(html.includes('id="btnUploadPhoto"'), 'Must have upload photo button');
      assert.ok(html.includes('id="btnRemovePhoto"'), 'Must have remove photo button');
      assert.ok(html.includes('id="profilePhotoInput"'), 'Must have file input for photo upload');
      assert.ok(html.includes('id="profileEmailDisplay"'), 'Must display scholar email in sidebar');
      assert.ok(html.includes('id="profInputDisplayName"'), 'Must have display name field');
      assert.ok(html.includes('id="profInputUsername"'), 'Must have username field');
      assert.ok(html.includes('id="profInputEmail"'), 'Must have email field in form');
      assert.ok(html.includes('id="profInputCourse"'), 'Must have degree field');
      assert.ok(html.includes('id="profInputInstitution"'), 'Must have institution field');
      assert.ok(html.includes('id="profInputBio"'), 'Must have bio field');
      assert.ok(!html.includes('id="profInputSpecialization"'), 'Specialization field must be removed');
      assert.ok(!html.includes('id="profInputGradYear"'), 'Expected grad year field must be removed');
      assert.ok(!html.includes('id="profInputInterests"'), 'Biotechnology interests field must be removed');
      assert.ok(html.includes('id="btnCancelProfile"'), 'Must have cancel profile edit button');
      assert.ok(html.includes('id="profQuizzesCompleted"'), 'Must show quizzes completed metric');
      assert.ok(html.includes('id="profQuestionsAnswered"'), 'Must show questions answered metric');
    });

    // Test 40: index.html and app.js support 10-question AI allowance UI and lock banner
    test('AI Assistant UI includes 10-question daily allowance pill and locked banner', () => {
      const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
      assert.ok(html.includes('id="aiAllowancePill"'), 'Must have #aiAllowancePill in AI chat header');
      assert.ok(html.includes('id="aiAllowanceText"'), 'Must have #aiAllowanceText in pill');
      assert.ok(html.includes('id="aiAllowanceLockedBanner"'), 'Must have #aiAllowanceLockedBanner');
      assert.ok(html.includes("You've used all 10 AI questions for today. Your allowance will renew tomorrow."), 'Must have exact 10-question lock message');

      const appJs = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');
      assert.ok(appJs.includes('updateAiAllowanceUI'), 'Must define updateAiAllowanceUI');
      assert.ok(appJs.includes('biobuddy:aiAllowanceChanged'), 'Must listen for biobuddy:aiAllowanceChanged event');
    });

    // Test 41: gamification DEFAULT_PROFILE includes specialization and gradYear fields
    test('gamification DEFAULT_PROFILE includes specialization and gradYear fields', () => {
      const gamificationJs = fs.readFileSync(path.join(__dirname, '..', 'js', 'gamification.js'), 'utf8');
      assert.ok(gamificationJs.includes('specialization:'), 'DEFAULT_PROFILE must have specialization');
      assert.ok(gamificationJs.includes('gradYear:'), 'DEFAULT_PROFILE must have gradYear');
    });

    // Test 42: /api/auth/config and getSupabaseConfig supply public googleClientId
    await testAsync('/api/auth/config supplies public googleClientId', async () => {
      process.env.SUPABASE_URL = 'https://ydcksomyjcgpkytgafzn.supabase.co';
      process.env.SUPABASE_ANON_KEY = 'test_anon_key';
      process.env.GOOGLE_CLIENT_ID = 'test-client-id.apps.googleusercontent.com';

      const conf = getSupabaseConfig();
      assert.strictEqual(conf.googleClientId, 'test-client-id.apps.googleusercontent.com');

      const res = await makeRequest('GET', '/api/auth/config');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.googleClientId, 'test-client-id.apps.googleusercontent.com');

      delete process.env.SUPABASE_URL;
      delete process.env.SUPABASE_ANON_KEY;
      delete process.env.GOOGLE_CLIENT_ID;
    });

    // Test 43: BioBuddyAuthManager.generateAuthNonce generates cryptographic UUID and SHA-256 hex
    await testAsync('BioBuddyAuthManager generateAuthNonce produces valid UUID and 64-char SHA-256 hex', async () => {
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;

      const { rawNonce, hashedNonce } = await auth.generateAuthNonce();
      assert.ok(rawNonce, 'Must return rawNonce');
      assert.ok(hashedNonce, 'Must return hashedNonce');
      assert.strictEqual(typeof rawNonce, 'string');
      assert.strictEqual(typeof hashedNonce, 'string');
      assert.match(hashedNonce, /^[a-f0-9]{64}$/, 'Hashed nonce must be a valid 64-character hex string');
      assert.notStrictEqual(rawNonce, hashedNonce, 'Raw nonce must differ from hashed nonce');
    });

    // Test 44: BioBuddyAuthManager.signInWithGoogleIdToken securely validates nonce and calls signInWithIdToken
    await testAsync('BioBuddyAuthManager signInWithGoogleIdToken validates nonce and delegates to client', async () => {
      let receivedParams = null;
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;

      auth.configured = true;
      auth.client = {
        auth: {
          signInWithIdToken: async (params) => {
            receivedParams = params;
            return {
              data: {
                session: { access_token: 'test_gis_jwt' },
                user: { id: 'gis_usr_1', email: 'scholar@uni.edu', email_confirmed_at: '2026-10-19T10:00:00Z' }
              },
              error: null
            };
          },
          signOut: async () => ({})
        },
        from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null }) }) }) })
      };

      // 1. Rejects if nonce is missing
      const failRes = await auth.signInWithGoogleIdToken('fake_jwt_credential', null);
      assert.strictEqual(failRes.ok, false);
      assert.strictEqual(failRes.error, 'NONCE_MISSING');

      // 2. Succeeds when valid nonce and token are provided
      const successRes = await auth.signInWithGoogleIdToken('fake_jwt_credential', 'raw_uuid_nonce_123');
      assert.strictEqual(successRes.ok, true);
      assert.strictEqual(receivedParams.provider, 'google');
      assert.strictEqual(receivedParams.token, 'fake_jwt_credential');
      assert.strictEqual(receivedParams.nonce, 'raw_uuid_nonce_123');
      assert.strictEqual(auth.isAuthenticated(), true);
    });

    // Test 45: BioBuddyAuthManager.signInWithGoogleIdToken enforces email verification and signs out unverified
    await testAsync('BioBuddyAuthManager signInWithGoogleIdToken rejects unverified email addresses', async () => {
      let signOutCalled = false;
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;

      auth.configured = true;
      auth.client = {
        auth: {
          signInWithIdToken: async () => ({
            data: {
              session: { access_token: 'test_gis_jwt' },
              user: { id: 'unverified_usr', email: 'unverified@uni.edu' }
            },
            error: null
          }),
          signOut: async () => { signOutCalled = true; }
        }
      };

      const res = await auth.signInWithGoogleIdToken('fake_jwt', 'valid_nonce_456');
      assert.strictEqual(res.ok, false);
      assert.strictEqual(res.error, 'EMAIL_UNVERIFIED');
      assert.strictEqual(signOutCalled, true);
      assert.strictEqual(auth.isAuthenticated(), false);
    });

    // Test 46: index.html contains GIS SDK script, gisButtonMount, and preserved authGoogleBtn fallback
    test('index.html contains GIS SDK script, gisButtonMount, and preserved authGoogleBtn fallback', () => {
      const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
      assert.ok(html.includes('https://accounts.google.com/gsi/client'), 'Must include GIS client SDK in index.html');
      assert.ok(html.includes('id="gisButtonMount"'), 'Must have gisButtonMount container in view-login');
      assert.ok(html.includes('id="authGoogleBtn"'), 'Must preserve authGoogleBtn redirect fallback');
      assert.ok(html.includes('id="authGoogleFallbackLink"'), 'Must have authGoogleFallbackLink');
    });

    // Test 47: initGoogleIdentityServices is idempotent: repeated calls invoke initialize and prompt only once
    await testAsync('BioBuddyAuthManager initGoogleIdentityServices is idempotent across repeated calls', async () => {
      let initCount = 0;
      let promptCount = 0;
      let renderCount = 0;

      const mockMount = {
        firstElementChild: null,
        children: [],
        innerHTML: '',
        style: {}
      };

      const mockGoogle = {
        accounts: {
          id: {
            initialize: () => { initCount++; },
            renderButton: (elem) => {
              renderCount++;
              elem.children.push({ tagName: 'IFRAME' });
              elem.firstElementChild = elem.children[0];
            },
            prompt: () => { promptCount++; }
          }
        }
      };

      const sandbox = createAuthSandbox({
        google: mockGoogle,
        fetch: async () => ({
          ok: true,
          status: 200,
          json: async () => ({
            configured: true,
            url: 'https://test.supabase.co',
            anonKey: 'anon',
            googleClientId: 'test-client-id.apps.googleusercontent.com'
          })
        })
      });
      sandbox.document = {
        getElementById: (id) => (id === 'gisButtonMount' ? mockMount : null),
        documentElement: { getAttribute: () => 'light' }
      };
      const auth = sandbox.BioBuddyAuth;
      auth.configured = true;
      auth.client = { auth: {} };
      auth.config = { googleClientId: 'test-client-id.apps.googleusercontent.com' };

      // First call: initialize, render, and prompt
      const res1 = await auth.initGoogleIdentityServices('gisButtonMount');
      assert.strictEqual(res1.ok, true);
      assert.strictEqual(initCount, 1, 'Must initialize GIS on first call');
      assert.strictEqual(renderCount, 1, 'Must render button on first call');
      assert.strictEqual(promptCount, 1, 'Must prompt on first call');

      // Subsequent calls (simulating rapid view switches / re-openings):
      const res2 = await auth.initGoogleIdentityServices('gisButtonMount');
      const res3 = await auth.initGoogleIdentityServices('gisButtonMount');
      assert.strictEqual(res2.ok, true);
      assert.strictEqual(res3.ok, true);

      // Verify no duplicate initialization or FedCM prompt calls occurred
      assert.strictEqual(initCount, 1, 'Must NOT re-initialize GIS on subsequent calls');
      assert.strictEqual(promptCount, 1, 'Must NOT re-prompt FedCM on subsequent calls');
      assert.strictEqual(renderCount, 1, 'Must NOT re-render button if mount container already has child elements');
    });

    // Test 48: initGoogleIdentityServices handles missing or blocked GIS SDK gracefully
    await testAsync('BioBuddyAuthManager initGoogleIdentityServices gracefully handles missing or blocked GIS SDK', async () => {
      const sandbox = createAuthSandbox({
        google: undefined // Simulating blocked or unreached SDK
      });
      const auth = sandbox.BioBuddyAuth;
      auth.configured = true;
      auth.client = { auth: {} };
      auth.config = { googleClientId: 'test-client-id.apps.googleusercontent.com' };

      const res = await auth.initGoogleIdentityServices('gisButtonMount');
      assert.strictEqual(res.ok, false);
      assert.strictEqual(res.reason, 'GIS_SDK_NOT_LOADED');
    });

    // Test 49: signOut resets gisPrompted so One Tap can prompt when returning to login
    await testAsync('BioBuddyAuthManager signOut resets gisPrompted state', async () => {
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;
      auth.gisPrompted = true;

      await auth.signOut();
      assert.strictEqual(auth.gisPrompted, false, 'signOut must reset gisPrompted to false');
    });

    // Test 50: js/app.js updateAuthScreenState integrates GIS with verification fallback timer
    test('js/app.js updateAuthScreenState hides authGoogleBtn when GIS resolves ok with fallback verification timer', () => {
      const appJs = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');
      assert.ok(appJs.includes("window.BioBuddyAuth.initGoogleIdentityServices('gisButtonMount')"), 'Must mount GIS button');
      assert.ok(appJs.includes("if (authGoogleBtn) authGoogleBtn.style.display = 'none';"), 'Must hide standard button on GIS success');
      assert.ok(appJs.includes("if (authGoogleFallbackLink) authGoogleFallbackLink.style.display = 'inline-block';"), 'Must show fallback link');
      assert.ok(appJs.includes("setTimeout(() => {"), 'Must include verification timer');
    });

    // Test 51: decodeJwtPayload correctly parses base64url JWT payload and handles malformed strings safely
    test('BioBuddyAuthManager decodeJwtPayload parses base64url claims and returns null on bad input', () => {
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;

      // Construct sample token: header.payload.signature
      const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
      const payloadObj = { iss: 'https://accounts.google.com', sub: '12345', email: 'scholar@uni.edu', nonce: 'test_hash_hex_123' };
      const payload = Buffer.from(JSON.stringify(payloadObj)).toString('base64url');
      const token = `${header}.${payload}.mock_sig`;

      const decoded = auth.decodeJwtPayload(token);
      assert.strictEqual(decoded.email, 'scholar@uni.edu');
      assert.strictEqual(decoded.nonce, 'test_hash_hex_123');

      // Test bad input
      assert.strictEqual(auth.decodeJwtPayload(null), null);
      assert.strictEqual(auth.decodeJwtPayload('not_a_jwt'), null);
      assert.strictEqual(auth.decodeJwtPayload('header.invalid-base64-json!.sig'), null);
    });

    // Test 52: computeSha256Hex accurately calculates lowercase hex hash matching standard SHA-256
    await testAsync('BioBuddyAuthManager computeSha256Hex calculates exact SHA-256 lowercase hex', async () => {
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;

      const testInput = 'biobuddy-scholar-nonce-entropy';
      const expectedHash = require('node:crypto').createHash('sha256').update(testInput).digest('hex');

      const computed = await auth.computeSha256Hex(testInput);
      assert.strictEqual(computed, expectedHash);
      assert.match(computed, /^[a-f0-9]{64}$/);
    });

    // Test 53: persistAuthNonce and clearAuthNonce manage sessionStorage and history
    test('BioBuddyAuthManager persistAuthNonce and clearAuthNonce maintain sessionStorage persistence', () => {
      const mockStorage = {};
      const sandbox = createAuthSandbox({
        sessionStorage: {
          getItem: (k) => mockStorage[k] || null,
          setItem: (k, v) => { mockStorage[k] = String(v); },
          removeItem: (k) => { delete mockStorage[k]; }
        }
      });
      const auth = sandbox.BioBuddyAuth;

      auth.persistAuthNonce('raw_nonce_abc', 'hash_nonce_123');
      assert.strictEqual(auth.currentRawNonce, 'raw_nonce_abc');

      const storedActive = JSON.parse(mockStorage['biobuddy_auth_nonce']);
      assert.strictEqual(storedActive.rawNonce, 'raw_nonce_abc');
      assert.strictEqual(storedActive.hashedNonce, 'hash_nonce_123');

      const storedHistory = JSON.parse(mockStorage['biobuddy_auth_nonce_history']);
      assert.ok(Array.isArray(storedHistory));
      assert.strictEqual(storedHistory.length, 1);
      assert.strictEqual(storedHistory[0].rawNonce, 'raw_nonce_abc');

      auth.clearAuthNonce();
      assert.strictEqual(auth.currentRawNonce, null);
      assert.strictEqual(mockStorage['biobuddy_auth_nonce'], undefined);
      assert.strictEqual(mockStorage['biobuddy_auth_nonce_history'], undefined);
    });

    // Test 54: resolveMatchingRawNonce recovers raw nonce after simulated iOS tab backgrounding / memory wipe
    await testAsync('BioBuddyAuthManager resolveMatchingRawNonce recovers raw nonce from sessionStorage across memory eviction', async () => {
      const mockStorage = {};
      const sandbox = createAuthSandbox({
        sessionStorage: {
          getItem: (k) => mockStorage[k] || null,
          setItem: (k, v) => { mockStorage[k] = String(v); },
          removeItem: (k) => { delete mockStorage[k]; }
        }
      });
      const auth = sandbox.BioBuddyAuth;

      const rawNonce = 'ios_safari_persisted_nonce_999';
      const hashedNonce = require('node:crypto').createHash('sha256').update(rawNonce).digest('hex');

      // Persist nonce and then simulate in-memory heap eviction on iOS
      auth.persistAuthNonce(rawNonce, hashedNonce);
      auth.currentRawNonce = null; // Memory wiped by iOS WebKit tab suspension

      // Verify that resolveMatchingRawNonce successfully recovers rawNonce using tokenNonce claim
      const recovered = await auth.resolveMatchingRawNonce(hashedNonce);
      assert.strictEqual(recovered, rawNonce, 'Must recover raw nonce from sessionStorage');
      assert.strictEqual(auth.currentRawNonce, rawNonce, 'Must re-hydrate in-memory reference');
    });

    // Test 55: signInWithGoogleIdToken introspects JWT payload to match embedded nonce and passes to Supabase
    await testAsync('BioBuddyAuthManager signInWithGoogleIdToken introspects JWT and sends matched nonce', async () => {
      let receivedParams = null;
      const mockStorage = {};
      const sandbox = createAuthSandbox({
        sessionStorage: {
          getItem: (k) => mockStorage[k] || null,
          setItem: (k, v) => { mockStorage[k] = String(v); },
          removeItem: (k) => { delete mockStorage[k]; }
        }
      });
      const auth = sandbox.BioBuddyAuth;
      auth.configured = true;

      const rawNonce = 'my_raw_scholar_nonce_777';
      const hashedNonce = require('node:crypto').createHash('sha256').update(rawNonce).digest('hex');
      auth.persistAuthNonce(rawNonce, hashedNonce);

      auth.client = {
        auth: {
          signInWithIdToken: async (params) => {
            receivedParams = params;
            return {
              data: {
                session: { access_token: 'auth_jwt' },
                user: { id: 'usr_verified', email: 'scholar@uni.edu', email_confirmed_at: '2026-10-19T10:00:00Z' }
              },
              error: null
            };
          }
        },
        from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null }) }) }) })
      };

      // Construct valid JWT carrying hashedNonce
      const header = Buffer.from(JSON.stringify({ alg: 'RS256' })).toString('base64url');
      const payload = Buffer.from(JSON.stringify({ iss: 'https://accounts.google.com', nonce: hashedNonce, email: 'scholar@uni.edu' })).toString('base64url');
      const idToken = `${header}.${payload}.sig`;

      // Call without explicit rawNonce - manager must introspect and match
      const res = await auth.signInWithGoogleIdToken(idToken);
      assert.strictEqual(res.ok, true);
      assert.strictEqual(receivedParams.nonce, rawNonce, 'Must supply matched raw nonce to Supabase');
      assert.strictEqual(auth.isAuthenticated(), true);
    });

    // Test 56: signInWithGoogleIdToken maps "Nonces mismatch" error to clear explanation
    await testAsync('BioBuddyAuthManager signInWithGoogleIdToken maps Nonces mismatch to friendly explanation', async () => {
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;
      auth.configured = true;
      auth.client = {
        auth: {
          signInWithIdToken: async () => ({
            data: null,
            error: { code: 'validation_failed', message: 'Nonces mismatch' }
          })
        }
      };

      const res = await auth.signInWithGoogleIdToken('mock_jwt', 'mismatched_nonce');
      assert.strictEqual(res.ok, false);
      assert.strictEqual(res.error, 'validation_failed');
      assert.ok(res.message.includes('Authentication security challenge expired or mismatched'), 'Must provide friendly challenge message');
    });

    // Test 57: initGoogleIdentityServices configures itp_support: true and disables FedCM on WebKit
    await testAsync('BioBuddyAuthManager initGoogleIdentityServices enables itp_support and disables FedCM on WebKit', async () => {
      let initOptions = null;
      const mockGoogle = {
        accounts: {
          id: {
            initialize: (opts) => { initOptions = opts; },
            renderButton: () => {},
            prompt: () => {}
          }
        }
      };

      // Simulate iPhone Safari user agent
      const sandbox = createAuthSandbox({
        google: mockGoogle,
        navigator: { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1' }
      });
      const auth = sandbox.BioBuddyAuth;
      auth.configured = true;
      auth.client = { auth: {} };
      auth.config = { googleClientId: 'test-google-client.apps.googleusercontent.com' };

      const res = await auth.initGoogleIdentityServices('gisButtonMount');
      assert.strictEqual(res.ok, true);
      assert.ok(initOptions, 'Must call initialize');
      assert.strictEqual(initOptions.itp_support, true, 'Must enable itp_support for Safari/WebKit');
      assert.strictEqual(initOptions.use_fedcm_for_prompt, false, 'Must disable FedCM on WebKit/iOS');
    });

    // Test 58: js/app.js biobuddy:gis-error maps nonce mismatch and reveals fallback link
    test('js/app.js biobuddy:gis-error maps nonce error and exposes authGoogleFallbackLink', () => {
      const appJs = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');
      assert.ok(appJs.includes("if (rawMsg.toLowerCase().includes('nonces mismatch') || rawMsg.toLowerCase().includes('nonce'))"), 'Must detect nonce error');
      assert.ok(appJs.includes("if (authGoogleFallbackLink) authGoogleFallbackLink.style.display = 'inline-block';"), 'Must display fallback link on error');
    });

    // Test 59: BioBuddyAuthManager isMobileOrWebKit accurately detects iOS and Safari
    test('BioBuddyAuthManager isMobileOrWebKit detects iOS, WebKit Safari, and mobile user agents', () => {
      const iphoneSandbox = createAuthSandbox({
        navigator: { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4_1 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1', maxTouchPoints: 5 }
      });
      assert.strictEqual(iphoneSandbox.BioBuddyAuth.isMobileOrWebKit(), true, 'Must detect iPhone');

      const ipadSandbox = createAuthSandbox({
        navigator: { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15', platform: 'MacIntel', maxTouchPoints: 5 }
      });
      assert.strictEqual(ipadSandbox.BioBuddyAuth.isMobileOrWebKit(), true, 'Must detect iPad');

      const desktopChromeSandbox = createAuthSandbox({
        navigator: { userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36', maxTouchPoints: 0 }
      });
      assert.strictEqual(desktopChromeSandbox.BioBuddyAuth.isMobileOrWebKit(), false, 'Must recognize desktop Chrome');
    });

    // Test 60: resolveMatchingRawNonce checks localStorage and avoids returning tokenNonce hash
    await testAsync('BioBuddyAuthManager resolveMatchingRawNonce checks localStorage and avoids returning tokenNonce hash', async () => {
      const mockLocal = {};
      const sandbox = createAuthSandbox({
        sessionStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
        localStorage: {
          getItem: (k) => mockLocal[k] || null,
          setItem: (k, v) => { mockLocal[k] = String(v); },
          removeItem: (k) => { delete mockLocal[k]; }
        }
      });
      const auth = sandbox.BioBuddyAuth;

      const rawNonce = 'local_storage_survivor_nonce_123';
      const hashedNonce = require('node:crypto').createHash('sha256').update(rawNonce).digest('hex');

      // Persist to localStorage
      auth.persistAuthNonce(rawNonce, hashedNonce);

      // Verify resolution from localStorage when memory and sessionStorage are empty
      auth.currentRawNonce = null;
      const resolved = await auth.resolveMatchingRawNonce(hashedNonce);
      assert.strictEqual(resolved, rawNonce, 'Must resolve raw nonce from localStorage');

      // Crucial test: When tokenNonce has NO match, must return null (NEVER return hashed tokenNonce)
      const unresolvable = await auth.resolveMatchingRawNonce('unknown_foreign_hash_999');
      assert.strictEqual(unresolvable, null, 'Must return null rather than hash to prevent GoTrue crash');
    });

    // Test 61: signInWithGoogleIdToken safely handles unresolvable nonce as NONCE_EXPIRED
    await testAsync('BioBuddyAuthManager signInWithGoogleIdToken rejects unresolvable nonce as NONCE_EXPIRED', async () => {
      const sandbox = createAuthSandbox({
        sessionStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
        localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} }
      });
      const auth = sandbox.BioBuddyAuth;
      auth.configured = true;
      auth.client = { auth: { signInWithIdToken: async () => ({ data: null, error: null }) } };
      auth.currentRawNonce = null;

      const header = Buffer.from(JSON.stringify({ alg: 'RS256' })).toString('base64url');
      const payload = Buffer.from(JSON.stringify({ iss: 'https://accounts.google.com', nonce: 'unmatched_hash_888', email: 'scholar@uni.edu' })).toString('base64url');
      const idToken = `${header}.${payload}.sig`;

      const res = await auth.signInWithGoogleIdToken(idToken);
      assert.strictEqual(res.ok, false);
      assert.strictEqual(res.error, 'NONCE_EXPIRED');
      assert.ok(res.message.includes('Authentication session expired'), 'Must provide friendly expired message');
    });

    // Test 62: signInWithGoogle assigns data.url to window.location
    await testAsync('BioBuddyAuthManager signInWithGoogle triggers window.location.assign for direct OAuth redirect', async () => {
      let assignedUrl = null;
      const locObj = {
        origin: 'https://biobuddy-2wq3.onrender.com',
        assign: (url) => { assignedUrl = url; }
      };
      const sandbox = createAuthSandbox({
        location: locObj,
        window: {
          location: locObj
        }
      });
      const auth = sandbox.BioBuddyAuth;
      auth.configured = true;
      auth.client = {
        auth: {
          signInWithOAuth: async () => ({
            data: { provider: 'google', url: 'https://accounts.google.com/o/oauth2/v2/auth?test=1' },
            error: null
          })
        }
      };

      const res = await auth.signInWithGoogle();
      assert.strictEqual(res.ok, true);
      assert.strictEqual(assignedUrl, 'https://accounts.google.com/o/oauth2/v2/auth?test=1', 'Must assign OAuth url');
    });

    // Test 63: server.js includes Cross-Origin-Opener-Policy: same-origin-allow-popups
    test('server.js includes Cross-Origin-Opener-Policy: same-origin-allow-popups', () => {
      const srvCode = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
      assert.ok(srvCode.includes("'Cross-Origin-Opener-Policy': 'same-origin-allow-popups'"), 'Must include COOP header');
    });

    // Test 64: sw.js excludes auth-supabase.js from service worker caching
    test('sw.js excludes auth-supabase.js from service worker caching', () => {
      const swCode = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
      assert.ok(swCode.includes("event.request.url.includes('auth-supabase.js')"), 'Must exclude auth-supabase.js');
    });

    // Test 65: js/app.js updateAuthScreenState shows authGoogleBtn directly on iOS/mobile
    test('js/app.js updateAuthScreenState shows authGoogleBtn directly on iOS/mobile', () => {
      const appCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');
      assert.ok(appCode.includes('if (isMobileOrApple) {'), 'Must check isMobileOrApple');
      assert.ok(appCode.includes("if (authGoogleBtn) authGoogleBtn.style.display = 'inline-flex';"), 'Must show authGoogleBtn on mobile');
      assert.ok(appCode.includes("if (gisMount) gisMount.style.display = 'none';"), 'Must hide gisMount on mobile');
    });

  } finally {
    await new Promise(resolve => server.close(resolve));
  }

  console.log('\n======================================================');
  console.log(`Supabase Auth Tests Finished: ${passed} Passed, ${failed} Failed.`);
  console.log('======================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
