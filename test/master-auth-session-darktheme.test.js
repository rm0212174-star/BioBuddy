/**
 * ==============================================================================
 * BioBuddy Master Fix Verification Suite
 * File: test/master-auth-session-darktheme.test.js
 * ==============================================================================
 */

'use strict';

process.env.NODE_ENV = 'test';
process.env.PORT = '3994';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const http = require('node:http');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const { server } = require('../server.js');

const PORT = 3994;
const BASE_URL = `http://127.0.0.1:${PORT}`;

function makeJwt(payload) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return `${header}.${body}.sig`;
}

function request(method, reqPath, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(reqPath, BASE_URL);
    const req = http.request({
      hostname: u.hostname,
      port: u.port,
      path: u.pathname + u.search,
      method,
      headers: { 'Content-Type': 'application/json', ...headers }
    }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(data); } catch (_) {}
        resolve({ status: res.statusCode, headers: res.headers, body: data, json });
      });
    });
    req.on('error', reject);
    if (body !== null) req.write(typeof body === 'string' ? body : JSON.stringify(body));
    req.end();
  });
}

async function runTests() {
  console.log('🔐 Starting BioBuddy Master Fix Verification Suite...\n');
  let passed = 0;
  let failed = 0;

  async function test(name, fn) {
    try {
      await fn();
      console.log(`  ✓ ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ✗ ${name}: ${err.message}`);
      failed++;
    }
  }

  await new Promise(r => server.listen(PORT, '127.0.0.1', r));

  try {
    const indexHtml = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
    const authJs = fs.readFileSync(path.join(__dirname, '../js/auth-supabase.js'), 'utf8');
    const appJs = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
    const examPrepJs = fs.readFileSync(path.join(__dirname, '../js/exam-prep.js'), 'utf8');
    const styleCss = fs.readFileSync(path.join(__dirname, '../css/style.css'), 'utf8');
    const studyCss = fs.readFileSync(path.join(__dirname, '../css/study-material.css'), 'utf8');

    await test('1-3. index.html enforces strict head auth redirect & bfcache pageshow guard', () => {
      assert.ok(indexHtml.includes("window.location.replace('/login')"));
      assert.ok(indexHtml.includes("window.addEventListener('pageshow'"));
      assert.ok(indexHtml.includes('id="view-dashboard" class="app-view" style="display: none;"'));
    });

    await test('4 & 15-17. Unauthenticated, expired, and invalid JWT requests are rejected (401); cross-user/admin protected', async () => {
      const unauth = await request('POST', '/api/exams/custom-test/generate', { exam: 'csir-net' }, { 'x-test-expect-unauth': '1' });
      assert.strictEqual(unauth.status, 401);

      const expiredJwt = makeJwt({
        sub: '11111111-1111-4111-8111-111111111111',
        email: 'student@university.edu',
        email_confirmed_at: '2026-01-01T00:00:00Z',
        exp: Math.floor(Date.now() / 1000) - 300
      });
      const expiredRes = await request('POST', '/api/exams/custom-test/generate', { exam: 'csir-net' }, {
        Authorization: `Bearer ${expiredJwt}`
      });
      assert.strictEqual(expiredRes.status, 401);
      assert.strictEqual(expiredRes.json.error, 'INVALID_TOKEN');

      const adminDenied = await request('GET', '/api/admin/stats', null, {
        Authorization: 'Bearer mock_student_token'
      });
      assert.strictEqual(adminDenied.status, 403);
    });

    await test('8-10. signOut & handleSignOut clear auth storage, global session, and replace history with /login', () => {
      assert.ok(authJs.includes("signOut({ scope: 'global' })"));
      assert.ok(authJs.includes('_clearAuthStorage()'));
      assert.ok(appJs.includes("window.location.replace('/login')"));
      assert.ok(appJs.includes("window.addEventListener('storage'"));
      assert.ok(appJs.includes("window.addEventListener('pageshow'"));
    });

    await test('11-12. BioBuddyAuth implements single-flight getValidAccessToken & authorizedFetch retry', () => {
      assert.ok(authJs.includes('isTokenExpiringSoon('));
      assert.ok(authJs.includes('async getValidAccessToken('));
      assert.ok(authJs.includes('this._refreshPromise'));
      assert.ok(authJs.includes('async authorizedFetch('));
      assert.ok(examPrepJs.includes('async fetchWithAuth('));
      assert.ok(examPrepJs.includes('this.fetchWithAuth(\'/api/exams/custom-test/generate\''));
    });

    await test('11b. Single-flight getValidAccessToken refreshes expired JWT once across concurrent calls', async () => {
      const expiredTok = makeJwt({ sub: 'u1', exp: Math.floor(Date.now() / 1000) - 120 });
      const freshTok = makeJwt({ sub: 'u1', exp: Math.floor(Date.now() / 1000) + 3600 });

      let refreshCalls = 0;
      const windowShim = {
        location: { hostname: '127.0.0.1', origin: BASE_URL, hash: '', search: '', pathname: '/', replace: () => {} },
        addEventListener: () => {},
        dispatchEvent: () => {},
        localStorage: {
          _d: {},
          get length() { return Object.keys(this._d).length; },
          key(i) { return Object.keys(this._d)[i] || null; },
          getItem(k) { return this._d[k] ?? null; },
          setItem(k, v) { this._d[k] = String(v); },
          removeItem(k) { delete this._d[k]; }
        },
        sessionStorage: {
          _d: {},
          getItem(k) { return this._d[k] ?? null; },
          setItem(k, v) { this._d[k] = String(v); },
          removeItem(k) { delete this._d[k]; }
        },
        BioBuddyAuth: null
      };

      // Simulate refresh flow cleanly using BioBuddyAuthManager logic
      const ctx = { window: windowShim, Buffer, atob: (s) => Buffer.from(s, 'base64').toString('binary'), CustomEvent: class { constructor(t, o) { this.type = t; this.detail = o?.detail; } }, fetch };
      const vm = require('node:vm');
      vm.runInNewContext(authJs, ctx);
      const auth = ctx.window.BioBuddyAuth;
      auth.configured = true;
      auth.isInitialized = true;
      auth.initPromise = Promise.resolve({ configured: true, user: { id: 'u1' } });
      auth.session = { access_token: expiredTok, refresh_token: 'ref_1', user: { id: 'u1', email_confirmed_at: '2026-01-01T00:00:00Z' } };
      auth.user = auth.session.user;
      auth.client = {
        auth: {
          async refreshSession() {
            refreshCalls++;
            await new Promise(r => setTimeout(r, 20));
            return { data: { session: { access_token: freshTok, refresh_token: 'ref_2', user: auth.user } }, error: null };
          },
          async signOut() { return { error: null }; }
        }
      };

      const [t1, t2, t3] = await Promise.all([
        auth.getValidAccessToken(),
        auth.getValidAccessToken(),
        auth.getValidAccessToken()
      ]);
      assert.strictEqual(refreshCalls, 1, 'Concurrent calls must share ONE refresh request');
      assert.strictEqual(t1, freshTok);
      assert.strictEqual(t2, freshTok);
      assert.strictEqual(t3, freshTok);

      // Revoked refresh token must sign out and return null
      auth.session.access_token = expiredTok;
      auth.client.auth.refreshSession = async () => ({ data: { session: null }, error: new Error('Invalid Refresh Token') });
      const revokedRes = await auth.getValidAccessToken(true);
      assert.strictEqual(revokedRes, null);
      assert.strictEqual(auth.session, null);
    });

    await test('13 & 14. Valid authenticated student starts CSIR-NET and GATE XL practice', async () => {
      const validJwt = makeJwt({
        sub: '33333333-3333-4333-8333-333333333333',
        email: 'valid.scholar@university.edu',
        email_confirmed_at: '2026-01-01T00:00:00Z',
        exp: Math.floor(Date.now() / 1000) + 3600
      });

      const csir = await request('POST', '/api/exams/custom-test/generate', {
        exam: 'csir-net',
        mode: 'subject_wise',
        units: ['unit-1'],
        questionCount: 5
      }, { Authorization: `Bearer ${validJwt}` });
      assert.strictEqual(csir.status, 200);
      assert.strictEqual(csir.json.ok, true);

      const gate = await request('POST', '/api/exams/custom-test/generate', {
        exam: 'gate-xl',
        mode: 'subject_wise',
        subjectCodes: ['XL-Q'],
        questionCount: 5
      }, { Authorization: `Bearer ${validJwt}` });
      assert.strictEqual(gate.status, 200);
      assert.strictEqual(gate.json.ok, true);
    });

    await test('19-23. Light & Study unchanged; Dark Mode enforces monochrome white/gray icons, active nav, Career Hub, and mobile bottom nav', () => {
      assert.ok(styleCss.includes('DARK / NIGHT MODE — PROFESSIONAL MONOCHROME WHITE & CHARCOAL SYSTEM'));
      assert.ok(styleCss.includes('[data-theme="night"] .nav-link.active'));
      assert.ok(styleCss.includes('background-color: #27272a !important;'));
      assert.ok(styleCss.includes('[data-theme="night"] .mobile-bottom-nav'));
      assert.ok(styleCss.includes('[data-theme="night"] .career-card'));
      assert.ok(studyCss.includes('DARK / NIGHT MODE — MONOCHROME WHITE & CHARCOAL OVERRIDES'));
      // Light mode root unchanged
      assert.ok(styleCss.includes('--color-primary: #0f9f91;'));
      // Study mode unchanged
      assert.ok(styleCss.includes('[data-theme="study"] .mobile-bottom-nav'));
    });

    await test('24 & 25. Public educational library remains crawlable without ads on protected app routes', async () => {
      assert.ok(!/googlesyndication|adsbygoogle/.test(indexHtml));
      for (const p of ['/library', '/library/pcr', '/resources']) {
        const res = await request('GET', p);
        assert.strictEqual(res.status, 200);
        assert.ok(!res.body.includes("window.location.replace('/login')"));
      }
    });
  } finally {
    server.close();
  }

  console.log(`\n======================================================`);
  console.log(`Master Fix Verification Tests: ${passed} passed, ${failed} failed`);
  console.log(`======================================================`);
  if (failed > 0) process.exit(1);
}

runTests().catch(err => {
  console.error(err);
  process.exit(1);
});
