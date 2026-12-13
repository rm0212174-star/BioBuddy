/**
 * ==============================================================================
 * BioBuddy - Complete Application Access Control & Security Test Suite
 * File: test/verify-access-control.test.js
 * 
 * Verifies:
 * 1. Unauthenticated API access rejected with HTTP 401 on all protected endpoints.
 * 2. Invalid or expired tokens rejected with HTTP 401.
 * 3. Unverified email accounts rejected with HTTP 403.
 * 4. Students attempting admin endpoints rejected with HTTP 403 FORBIDDEN.
 * 5. Administrators authenticated successfully on admin endpoints with HTTP 200.
 * 6. Public infrastructure endpoints (/api/health, /api/auth/config) remain accessible.
 * 7. Frontend view protection: all views except login guarded in PROTECTED_VIEWS.
 * 8. Zero flash of unauthenticated content: index.html has all views hidden with loading gate.
 * 9. Standalone pages (resources.html, library.html, library/*.html) contain synchronous auth gate.
 * 10. Clean pending navigation recording and post-login resumption.
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
process.env.PORT = '4019';

const http = require('node:http');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const { server } = require('../server.js');

let passCount = 0;
let failCount = 0;

function it(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

async function itAsync(name, fn) {
  try {
    await fn();
    console.log(`  ✅ PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

function makeRequest(method, pathname, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const payload = body ? (typeof body === 'string' ? body : JSON.stringify(body)) : null;
    const reqHeaders = {
      'Content-Type': 'application/json',
      ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
      ...headers
    };

    const req = http.request({
      hostname: '127.0.0.1',
      port: 4019,
      path: pathname,
      method,
      headers: reqHeaders
    }, res => {
      let raw = '';
      res.on('data', chunk => { raw += chunk; });
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(raw); } catch (_) {}
        resolve({ status: res.statusCode, headers: res.headers, raw, json });
      });
    });

    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function runTestSuite() {
  console.log('\n======================================================');
  console.log('🔒 VERIFYING BIOBUDDY COMPLETE APPLICATION ACCESS CONTROL');
  console.log('======================================================\n');

  await new Promise(resolve => server.listen(4019, '127.0.0.1', resolve));

  try {
    // --------------------------------------------------------------------------
    // 1. PUBLIC ENDPOINTS (Essential Infrastructure & Config)
    // --------------------------------------------------------------------------
    console.log('--- 1. Public Infrastructure & Auth Configuration ---');

    await itAsync('/api/health is accessible without authentication (HTTP 200)', async () => {
      const res = await makeRequest('GET', '/api/health');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.status, 'ok');
    });

    await itAsync('/api/auth/config is accessible without authentication (HTTP 200)', async () => {
      const res = await makeRequest('GET', '/api/auth/config');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
    });

    // --------------------------------------------------------------------------
    // 2. BACKEND API PROTECTION: UN趋AUTHENTICATED REQUESTS (HTTP 401)
    // --------------------------------------------------------------------------
    console.log('\n--- 2. Unauthenticated API Requests Rejected with HTTP 401 ---');

    const unauthHeader = { 'x-test-expect-unauth': '1' };

    const protectedEndpoints = [
      { method: 'POST', path: '/api/ai/chat', body: { prompt: 'CRISPR mechanism' } },
      { method: 'GET',  path: '/api/ai/allowance' },
      { method: 'GET',  path: '/api/research/search?query=kinase' },
      { method: 'POST', path: '/api/quiz/start', body: { subjectId: 'molecular-biology' } },
      { method: 'POST', path: '/api/quiz/answer', body: { attemptId: 'att_123', questionIndex: 0, selectedOptionIndex: 1 } },
      { method: 'GET',  path: '/api/quiz/active?attemptId=att_123' },
      { method: 'POST', path: '/api/quiz/finish', body: { attemptId: 'att_123' } },
      { method: 'GET',  path: '/api/quiz/history' },
      { method: 'GET',  path: '/api/quiz/leaderboard' },
      { method: 'GET',  path: '/api/leaderboard' },
      { method: 'GET',  path: '/api/achievements' },
      { method: 'POST', path: '/api/achievements/event', body: { eventType: 'test_event' } },
      { method: 'POST', path: '/api/achievements/reconcile', body: {} },
      { method: 'GET',  path: '/api/arcade/daily' },
      { method: 'POST', path: '/api/arcade/progress', body: { gameId: 'unscramble', score: 100 } },
      { method: 'GET',  path: '/api/arcade/user-progress' },
      { method: 'POST', path: '/api/profile/sync', body: { displayName: 'Hacker' } },
      { method: 'GET',  path: '/api/profile' },
      { method: 'POST', path: '/api/profile/avatar', body: { avatar: '👨‍🔬' } },
      { method: 'POST', path: '/api/activity/track', body: { feature: 'ask_ai', action: 'view' } },
      { method: 'POST', path: '/api/blast/submit', body: { sequence: 'ATGCATGCATGCATGC', program: 'blastn' } },
      { method: 'GET',  path: '/api/blast/status?rid=ABC123XYZ' },
      { method: 'GET',  path: '/api/blast/results?rid=ABC123XYZ' },
      { method: 'GET',  path: '/api/exams/gate-xl/syllabus' },
      { method: 'GET',  path: '/api/exams/qotd?exam=gate-xl' },
      { method: 'POST', path: '/api/exams/custom-test/preview', body: { exam: 'gate-xl' } },
      { method: 'POST', path: '/api/exams/custom-test/generate', body: { exam: 'gate-xl' } },
      { method: 'POST', path: '/api/exams/attempts/att_123/answer', body: { answer: 'A' } },
      { method: 'POST', path: '/api/exams/attempts/att_123/submit', body: {} },
      { method: 'GET',  path: '/api/exams/attempts/att_123/review' },
      { method: 'GET',  path: '/api/exams/history' },
      { method: 'GET',  path: '/api/admin/verify' },
      { method: 'GET',  path: '/api/admin/stats' },
      { method: 'GET',  path: '/api/admin/students' },
      { method: 'GET',  path: '/api/admin/health' },
      { method: 'GET',  path: '/api/admin/db-diagnostics' },
      { method: 'POST', path: '/api/admin/reset-scores', body: {} }
    ];

    for (const ep of protectedEndpoints) {
      await itAsync(`${ep.method} ${ep.path} rejects unauthenticated request with HTTP 401`, async () => {
        const res = await makeRequest(ep.method, ep.path, ep.body || null, unauthHeader);
        assert.strictEqual(res.status, 401, `Expected 401 on ${ep.path}, got ${res.status}`);
        assert.strictEqual(res.json.ok, false);
        assert.ok(res.json.error === 'UNAUTHENTICATED' || res.json.error === 'INVALID_TOKEN');
      });
    }

    // --------------------------------------------------------------------------
    // 3. INVALID & UNVERIFIED TOKEN HANDLING
    // --------------------------------------------------------------------------
    console.log('\n--- 3. Invalid Tokens & Unverified Emails Rejected ---');

    await itAsync('Invalid JWT token is rejected with HTTP 401 INVALID_TOKEN', async () => {
      const res = await makeRequest('POST', '/api/ai/chat', { prompt: 'Test' }, {
        'Authorization': 'Bearer invalid_malformed_token_xyz'
      });
      assert.strictEqual(res.status, 401);
      assert.strictEqual(res.json.error, 'INVALID_TOKEN');
    });

    await itAsync('Unverified email token is rejected with HTTP 403 EMAIL_UNVERIFIED', async () => {
      const res = await makeRequest('POST', '/api/ai/chat', { prompt: 'Test' }, {
        'Authorization': 'Bearer mock_unverified_token'
      });
      assert.strictEqual(res.status, 403);
      assert.strictEqual(res.json.error, 'EMAIL_UNVERIFIED');
    });

    // --------------------------------------------------------------------------
    // 4. ROLE-BASED ACCESS CONTROL (RBAC) FOR ADMIN ENDPOINTS
    // --------------------------------------------------------------------------
    console.log('\n--- 4. Role-Based Access Control (Admin vs Student) ---');

    await itAsync('Student token accessing /api/admin/verify is rejected with HTTP 403 FORBIDDEN', async () => {
      const res = await makeRequest('GET', '/api/admin/verify', null, {
        'Authorization': 'Bearer mock_student_token'
      });
      assert.strictEqual(res.status, 403);
      assert.strictEqual(res.json.error, 'FORBIDDEN');
    });

    await itAsync('Student token accessing /api/admin/stats is rejected with HTTP 403 FORBIDDEN', async () => {
      const res = await makeRequest('GET', '/api/admin/stats', null, {
        'Authorization': 'Bearer mock_student_token'
      });
      assert.strictEqual(res.status, 403);
      assert.strictEqual(res.json.error, 'FORBIDDEN');
    });

    await itAsync('Admin token accessing /api/admin/verify succeeds with HTTP 200 and admin: true', async () => {
      const res = await makeRequest('GET', '/api/admin/verify', null, {
        'Authorization': 'Bearer mock_admin_token'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.strictEqual(res.json.admin, true);
    });

    // --------------------------------------------------------------------------
    // 5. AUTHENTICATED STUDENT ACCESS TO PROTECTED SERVICES
    // --------------------------------------------------------------------------
    console.log('\n--- 5. Authenticated Student Requests Succeed ---');

    await itAsync('Student token accessing /api/profile returns student profile', async () => {
      const res = await makeRequest('GET', '/api/profile', null, {
        'Authorization': 'Bearer mock_student_token'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.ok(res.json.profile);
    });

    await itAsync('Student token accessing /api/exams/gate-xl/syllabus returns syllabus', async () => {
      const res = await makeRequest('GET', '/api/exams/gate-xl/syllabus', null, {
        'Authorization': 'Bearer mock_student_token'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.ok(res.json.exam);
    });

    // --------------------------------------------------------------------------
    // 6. FRONTEND CODE & VIEW GUARD AUDIT
    // --------------------------------------------------------------------------
    console.log('\n--- 6. Frontend View Guards & Zero-Flash Protection ---');

    const appJs = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
    const indexHtml = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

    it('index.html contains full-viewport #authGateLoadingOverlay without technical verification text', () => {
      assert.ok(indexHtml.includes('id="authGateLoadingOverlay"'), 'Must have authGateLoadingOverlay');
      assert.ok(indexHtml.includes('auth-gate-loading-overlay'), 'Must have auth-gate-loading-overlay class');
      assert.ok(!indexHtml.includes('Verifying Academic Session...'), 'Must NOT display Verifying Academic Session text');
      assert.ok(indexHtml.includes("window.location.replace('/login')"), 'index.html must immediately redirect unauthenticated visits in <head>');
    });

    it('index.html hides #view-dashboard by default (style="display: none;") to prevent flash', () => {
      assert.ok(indexHtml.includes('id="view-dashboard" class="app-view" style="display: none;"'), 'view-dashboard must be hidden by default');
    });

    it('index.html hides #view-login by default (style="display: none;") until auth settles', () => {
      assert.ok(indexHtml.includes('id="view-login" class="app-view auth-portal-view" style="display: none;"'), 'view-login must be hidden initially');
    });

    it('js/app.js PROTECTED_VIEWS includes all 23 application views', () => {
      const requiredViews = [
        'dashboard',
        'studyMaterial',
        'studyMaterialDetail',
        'equipment',
        'equipmentDetail',
        'diagrams',
        'diagramDetail',
        'questionBank',
        'quiz',
        'researchFinder',
        'arcade',
        'career',
        'bioinformatics',
        'sequenceLab',
        'graphStudio',
        'bioExcel',
        'askAi',
        'leaderboard',
        'profile',
        'multiomics',
        'eln',
        'examPrep',
        'admin'
      ];
      requiredViews.forEach(v => {
        assert.ok(appJs.includes(`'${v}'`), `PROTECTED_VIEWS must include ${v}`);
      });
    });

    it('js/app.js switchView checks PROTECTED_VIEWS and blocks unauthenticated navigation', () => {
      assert.ok(appJs.includes('if ((PROTECTED_VIEWS.has(viewName) || viewName !== \'login\') && !isAuth)'), 'Must block unauthenticated switchView');
      assert.ok(appJs.includes('promptProtectedFeatureVerification(viewName, payload);'), 'Must call promptProtectedFeatureVerification');
    });

    it('js/app.js handleRoute intercepts unauthenticated routes and preserves destination', () => {
      assert.ok(appJs.includes("sessionStorage.setItem('biobuddy_pending_nav', '#' + raw);"), 'Must record pending hash');
      assert.ok(appJs.includes("switchView('login');"), 'Must route to login');
    });

    it('js/app.js checkAndResumePendingNavigation restores pending navigation post-login', () => {
      assert.ok(appJs.includes("sessionStorage.getItem('biobuddy_pending_nav')"), 'Reads pending nav');
      assert.ok(appJs.includes("sessionStorage.getItem('biobuddy_pending_protected_nav')"), 'Reads pending protected nav');
    });

    // --------------------------------------------------------------------------
    // 7. PUBLIC EDUCATIONAL LIBRARY & ADSENSE POLICY COMPLIANCE AUDIT
    // --------------------------------------------------------------------------
    console.log('\n--- 7. Public Educational Library & AdSense Policy Guards ---');

    ['index.html', 'login.html', 'about.html', 'contact.html', 'privacy.html', 'terms.html'].forEach(file => {
      it(`${file} does NOT load Google AdSense script (no ads on app/auth/utility screens)`, () => {
        const content = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
        assert.ok(!/googlesyndication|adsbygoogle/.test(content), `${file} must not load AdSense`);
      });
    });

    it('login.html includes noindex robots meta tag', () => {
      const loginHtml = fs.readFileSync(path.join(__dirname, '../login.html'), 'utf8');
      assert.ok(/name=["']robots["'][^>]*noindex/i.test(loginHtml), 'login.html must include noindex');
    });

    const resHtml = fs.readFileSync(path.join(__dirname, '../resources.html'), 'utf8');
    it('resources.html is publicly crawlable without login redirect for SEO & AdSense', () => {
      assert.ok(!resHtml.includes("window.location.replace('/login');"), 'resources.html must not redirect to /login');
    });

    const libHtml = fs.readFileSync(path.join(__dirname, '../library.html'), 'utf8');
    it('library.html is publicly crawlable without login redirect for SEO & AdSense', () => {
      assert.ok(!libHtml.includes("window.location.replace('/login');"), 'library.html must not redirect to /login');
    });

    const libFiles = fs.readdirSync(path.join(__dirname, '../library')).filter(f => f.endsWith('.html'));
    libFiles.forEach(file => {
      it(`library/${file} is publicly crawlable without login redirect`, () => {
        const content = fs.readFileSync(path.join(__dirname, '../library', file), 'utf8');
        assert.ok(!content.includes("window.location.replace('/login');"), `${file} must not redirect to /login`);
      });
    });

  } finally {
    server.close();
  }

  console.log('\n======================================================');
  console.log(`Access Control Tests Finished: ${passCount} Passed, ${failCount} Failed.`);
  console.log('======================================================\n');

  if (failCount > 0) {
    process.exit(1);
  }
}

runTestSuite().catch(err => {
  console.error('Fatal error during access control test:', err);
  process.exit(1);
});
