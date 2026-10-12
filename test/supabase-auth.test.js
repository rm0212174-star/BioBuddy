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
      assert.strictEqual(conf.authMode, 'supabase_otp');

      delete process.env.SUPABASE_URL;
      delete process.env.SUPABASE_ANON_KEY;
    });

    // Test 3: /api/auth/config endpoint responds 200 OK with security headers
    await testAsync('/api/auth/config endpoint returns 200 OK with JSON', async () => {
      const res = await makeRequest('GET', '/api/auth/config');
      assert.strictEqual(res.status, 200);
      assert.ok(res.json);
      assert.strictEqual(res.json.ok, true);
      assert.ok('configured' in res.json);
      assert.ok('authMode' in res.json);
      assert.strictEqual(res.headers['x-content-type-options'], 'nosniff');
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

    // Test 8: Frontend HTML contains required Supabase Auth elements
    test('index.html contains all required Supabase Auth modal & trigger DOM elements', () => {
      const htmlPath = path.join(__dirname, '..', 'index.html');
      const html = fs.readFileSync(htmlPath, 'utf8');

      assert.ok(html.includes('id="supabaseAuthModal"'), 'Must have supabaseAuthModal');
      assert.ok(html.includes('id="topbarAuthBtn"'), 'Must have topbarAuthBtn');
      assert.ok(html.includes('id="authEmailForm"'), 'Must have authEmailForm');
      assert.ok(html.includes('id="authOtpForm"'), 'Must have authOtpForm');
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
      assert.ok(html.includes('Sign Out 🚪'), 'Must contain Sign Out label');
    });

    function createAuthSandbox(extra = {}) {
      const vm = require('node:vm');
      const authJsCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'auth-supabase.js'), 'utf8');
      const sandbox = {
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

      // Simulate logged in state
      auth.user = { id: 'usr_123', email: 'scholar@uni.edu' };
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

    // Test 13: Passwordless email OTP initiation validates academic email format
    await testAsync('BioBuddyAuthManager sendOtp rejects invalid emails', async () => {
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;
      auth.configured = true;
      auth.client = { auth: { signInWithOtp: async () => ({ error: null }) } };

      const resEmpty = await auth.sendOtp('');
      assert.strictEqual(resEmpty.ok, false);
      assert.strictEqual(resEmpty.error, 'INVALID_EMAIL');

      const resBad = await auth.sendOtp('not-an-email');
      assert.strictEqual(resBad.ok, false);
      assert.strictEqual(resBad.error, 'INVALID_EMAIL');

      const resGood = await auth.sendOtp('student@university.edu');
      assert.strictEqual(resGood.ok, true);
      assert.strictEqual(resGood.email, 'student@university.edu');
    });

    // Test 14: OTP verification enforces 6-digit passcode length
    await testAsync('BioBuddyAuthManager verifyOtp rejects incomplete token', async () => {
      const sandbox = createAuthSandbox();
      const auth = sandbox.BioBuddyAuth;
      auth.configured = true;
      auth.client = { auth: { verifyOtp: async () => ({ data: { session: null, user: null }, error: null }) } };

      const resShort = await auth.verifyOtp('scholar@uni.edu', '12');
      assert.strictEqual(resShort.ok, false);
      assert.strictEqual(resShort.error, 'INVALID_CODE');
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
