/**
 * ==============================================================================
 * BioBuddy - Static File Serving & Sensitive File Access Security Test Suite
 * File: test/static-security.test.js
 * 
 * Verifies:
 * 1. Sensitive files (.env, .git, server.js, package.json, quiz-server.js, tests) are strictly blocked (404/403).
 * 2. Directory traversal attacks (standard, encoded, double-encoded, null-byte) are blocked.
 * 3. Legitimate public static assets (HTML, CSS, JS, manifest, icons) serve correctly with 200 OK.
 * 4. Legitimate extensionless SPA routes fallback safely to index.html while blocked folders do not.
 * 5. Security headers (X-Content-Type-Options, X-Frame-Options, CORS) are attached.
 * 6. Secrets (GEMINI_API_KEY) are never leaked in any response.
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;
process.env.PORT = '3998';

const http = require('node:http');
const assert = require('node:assert');
const path = require('node:path');

const { server } = require('../server.js');
const BASE_URL = 'http://127.0.0.1:3998';

function makeRequest(method, reqPath, headers = {}) {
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
    req.end();
  });
}

async function runStaticSecurityTests() {
  console.log('🧪 Starting BioBuddy Static Serving & Sensitive File Security Test Suite...\n');
  let passed = 0;
  let failed = 0;

  async function test(name, fn) {
    try {
      await fn();
      console.log(`  ✅ PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ FAIL: ${name}`);
      console.error(`     Error: ${err.message}\n`);
      failed++;
    }
  }

  await new Promise(resolve => server.listen(3998, '0.0.0.0', resolve));

  try {
    // -------------------------------------------------------------
    // PART 1: SENSITIVE FILE ACCESS BLOCKING (Must NEVER return 200)
    // -------------------------------------------------------------
    await test('Blocks direct access to root .env file with 404', async () => {
      const res = await makeRequest('GET', '/.env');
      assert.strictEqual(res.status, 404, `Expected 404, got ${res.status}`);
      assert.ok(!res.body.includes('GEMINI_API_KEY'), 'Must not leak .env contents');
    });

    await test('Serves /.well-known/assetlinks.json with 200 OK and JSON MIME type for Android TWA', async () => {
      const res = await makeRequest('GET', '/.well-known/assetlinks.json');
      assert.strictEqual(res.status, 200, `Expected 200, got ${res.status}`);
      assert.ok((res.headers['content-type'] || '').includes('application/json'), 'Expected JSON content-type');
      const parsed = JSON.parse(res.body);
      assert.ok(Array.isArray(parsed) && parsed[0].target.package_name === 'com.biobuddy.app');
    });

    await test('Serves /delete-account with 200 OK and HTML MIME type for Play Store compliance', async () => {
      const res = await makeRequest('GET', '/delete-account');
      assert.strictEqual(res.status, 200, `Expected 200, got ${res.status}`);
      assert.ok((res.headers['content-type'] || '').includes('text/html'), 'Expected HTML content-type');
      assert.ok(res.body.includes('Account &amp; Data Deletion'));
    });

    await test('Blocks access to .env variations (.env.example, .env.local) with 404', async () => {
      const resExample = await makeRequest('GET', '/.env.example');
      assert.strictEqual(resExample.status, 404, `Expected 404, got ${resExample.status}`);

      const resLocal = await makeRequest('GET', '/.env.local');
      assert.strictEqual(resLocal.status, 404, `Expected 404, got ${resLocal.status}`);
    });

    await test('Blocks access to git repository internals (.git, .git/HEAD) with 404', async () => {
      const resGit = await makeRequest('GET', '/.git');
      assert.strictEqual(resGit.status, 404, `Expected 404, got ${resGit.status}`);

      const resHead = await makeRequest('GET', '/.git/HEAD');
      assert.strictEqual(resHead.status, 404, `Expected 404, got ${resHead.status}`);
    });

    await test('Blocks access to .gitignore with 404', async () => {
      const res = await makeRequest('GET', '/.gitignore');
      assert.strictEqual(res.status, 404, `Expected 404, got ${res.status}`);
    });

    await test('Blocks access to backend server source server.js with 404', async () => {
      const res = await makeRequest('GET', '/server.js');
      assert.strictEqual(res.status, 404, `Expected 404, got ${res.status}`);
      assert.ok(!res.body.includes('const http = require'), 'Must not leak server.js source');
    });

    await test('Blocks access to package.json and package-lock.json with 404', async () => {
      const resPkg = await makeRequest('GET', '/package.json');
      assert.strictEqual(resPkg.status, 404, `Expected 404, got ${resPkg.status}`);

      const resLock = await makeRequest('GET', '/package-lock.json');
      assert.strictEqual(resLock.status, 404, `Expected 404, got ${resLock.status}`);
    });

    await test('Blocks access to backend quiz engine js/quiz-server.js with 404', async () => {
      const res = await makeRequest('GET', '/js/quiz-server.js');
      assert.strictEqual(res.status, 404, `Expected 404, got ${res.status}`);
      assert.ok(!res.body.includes('BioBuddyQuizServer'), 'Must not leak backend quiz engine');
    });

    await test('Blocks access to test directory and test scripts with 404', async () => {
      const resTestScript = await makeRequest('GET', '/test/ai-server.test.js');
      assert.strictEqual(resTestScript.status, 404, `Expected 404, got ${resTestScript.status}`);

      const resTestSec = await makeRequest('GET', '/test/static-security.test.js');
      assert.strictEqual(resTestSec.status, 404, `Expected 404, got ${resTestSec.status}`);
    });

    await test('Blocks access to node_modules directory with 404', async () => {
      const res = await makeRequest('GET', '/node_modules/dotenv/package.json');
      assert.strictEqual(res.status, 404, `Expected 404, got ${res.status}`);
    });

    await test('Blocks access to markdown documentation (*.md) with 404', async () => {
      const res = await makeRequest('GET', '/README.md');
      assert.strictEqual(res.status, 404, `Expected 404, got ${res.status}`);
    });

    // -------------------------------------------------------------
    // PART 2: PATH TRAVERSAL & ANOMALY PROTECTIONS
    // -------------------------------------------------------------
    await test('Blocks unencoded path traversal outside root (/../../Windows/win.ini) with 403', async () => {
      const res = await makeRequest('GET', '/../../Windows/win.ini');
      assert.strictEqual(res.status, 403, `Expected 403, got ${res.status}`);
    });

    await test('Blocks single-encoded path traversal (/%2e%2e/Windows/win.ini) with 403', async () => {
      const res = await makeRequest('GET', '/%2e%2e/Windows/win.ini');
      assert.strictEqual(res.status, 403, `Expected 403, got ${res.status}`);
    });

    await test('Blocks encoded slash traversal (/..%2f.env) with 403', async () => {
      const res = await makeRequest('GET', '/..%2f.env');
      assert.strictEqual(res.status, 403, `Expected 403, got ${res.status}`);
    });

    await test('Blocks traversal within public tree (/css/../server.js) with 404', async () => {
      const res = await makeRequest('GET', '/css/../server.js');
      assert.strictEqual(res.status, 404, `Expected 404, got ${res.status}`);
    });

    await test('Blocks null-byte injection (/%00 and /index.html%00) with 400', async () => {
      const res1 = await makeRequest('GET', '/%00');
      assert.strictEqual(res1.status, 400, `Expected 400, got ${res1.status}`);

      const res2 = await makeRequest('GET', '/index.html%00');
      assert.strictEqual(res2.status, 400, `Expected 400, got ${res2.status}`);
    });

    await test('Blocks NTFS alternate data stream (::$DATA) with 403', async () => {
      const res = await makeRequest('GET', '/server.js::$DATA');
      assert.strictEqual(res.status, 403, `Expected 403, got ${res.status}`);
    });

    // -------------------------------------------------------------
    // PART 3: LEGITIMATE FRONTEND & STATIC ASSET ACCESS
    // -------------------------------------------------------------
    await test('Serves homepage at / with 200 OK and security headers', async () => {
      const res = await makeRequest('GET', '/');
      assert.strictEqual(res.status, 200);
      assert.ok(res.body.includes('BioBuddy'), 'Must contain BioBuddy app title');
      assert.strictEqual(res.headers['x-content-type-options'], 'nosniff');
      assert.strictEqual(res.headers['x-frame-options'], 'SAMEORIGIN');
    });

    await test('Serves /index.html with 200 OK and HTML MIME type', async () => {
      const res = await makeRequest('GET', '/index.html');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.headers['content-type'], 'text/html; charset=utf-8');
      assert.ok(res.body.includes('<!DOCTYPE html>'));
    });

    await test('Serves /css/style.css with 200 OK and CSS MIME type', async () => {
      const res = await makeRequest('GET', '/css/style.css');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.headers['content-type'], 'text/css; charset=utf-8');
      assert.ok(res.body.includes(':root') || res.body.includes('body'));
    });

    await test('Serves /js/app.js with 200 OK and JavaScript MIME type', async () => {
      const res = await makeRequest('GET', '/js/app.js');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.headers['content-type'], 'application/javascript; charset=utf-8');
    });

    await test('Serves /js/ai-assistant.js with 200 OK', async () => {
      const res = await makeRequest('GET', '/js/ai-assistant.js');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.headers['content-type'], 'application/javascript; charset=utf-8');
    });

    await test('Serves frontend question bank js/questions/molecular-biology.js with 200 OK', async () => {
      const res = await makeRequest('GET', '/js/questions/molecular-biology.js');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.headers['content-type'], 'application/javascript; charset=utf-8');
    });

    await test('Serves /manifest.json with 200 OK and JSON MIME type', async () => {
      const res = await makeRequest('GET', '/manifest.json');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.headers['content-type'], 'application/json; charset=utf-8');
      assert.ok(res.json && (res.json.short_name === 'BioBuddy' || res.json.name.includes('BioBuddy')));
    });

    await test('Serves /sw.js with 200 OK', async () => {
      const res = await makeRequest('GET', '/sw.js');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.headers['content-type'], 'application/javascript; charset=utf-8');
    });

    await test('Serves brand assets /assets/icons/biobuddy-logo.png with 200 OK', async () => {
      const res = await makeRequest('GET', '/assets/icons/biobuddy-logo.png');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.headers['content-type'], 'image/png');
    });

    await test('Handles HEAD requests on static files with headers and no body', async () => {
      const res = await makeRequest('HEAD', '/');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.body, '');
      assert.strictEqual(res.headers['x-content-type-options'], 'nosniff');
    });

    // -------------------------------------------------------------
    // PART 4: SPA ROUTING & BLOCKED FOLDER ISOLATION
    // -------------------------------------------------------------
    await test('Extensionless SPA route /dashboard falls back to index.html with 200 OK', async () => {
      const res = await makeRequest('GET', '/dashboard');
      assert.strictEqual(res.status, 200);
      assert.ok(res.body.includes('BioBuddy'));
    });

    await test('Extensionless SPA route /quizzes falls back to index.html with 200 OK', async () => {
      const res = await makeRequest('GET', '/quizzes');
      assert.strictEqual(res.status, 200);
      assert.ok(res.body.includes('BioBuddy'));
    });

    await test('Blocked folder without extension /test does NOT fallback and returns 404', async () => {
      const res = await makeRequest('GET', '/test');
      assert.strictEqual(res.status, 404, `Expected 404, got ${res.status}`);
    });

    await test('Blocked folder without extension /node_modules does NOT fallback and returns 404', async () => {
      const res = await makeRequest('GET', '/node_modules');
      assert.strictEqual(res.status, 404, `Expected 404, got ${res.status}`);
    });

    // -------------------------------------------------------------
    // PART 5: SECURITY HEADERS ON RESPONSES
    // -------------------------------------------------------------
    await test('Security headers (nosniff, SAMEORIGIN, Referrer-Policy, Permissions-Policy) present on 404 responses', async () => {
      const res = await makeRequest('GET', '/non-existent-file.txt');
      assert.strictEqual(res.status, 404);
      assert.strictEqual(res.headers['x-content-type-options'], 'nosniff');
      assert.strictEqual(res.headers['x-frame-options'], 'SAMEORIGIN');
      assert.strictEqual(res.headers['referrer-policy'], 'strict-origin-when-cross-origin');
      assert.strictEqual(res.headers['permissions-policy'], 'camera=(), microphone=(), geolocation=()');
    });

    await test('Security headers (Referrer-Policy, Permissions-Policy) present on 200 static asset responses', async () => {
      const res = await makeRequest('GET', '/css/style.css');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.headers['referrer-policy'], 'strict-origin-when-cross-origin');
      assert.strictEqual(res.headers['permissions-policy'], 'camera=(), microphone=(), geolocation=()');
    });

  } finally {
    await new Promise(resolve => server.close(resolve));
  }

  console.log('\n======================================================');
  console.log(`Static File Security Tests: ${passed} passed, ${failed} failed`);
  console.log('======================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runStaticSecurityTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
