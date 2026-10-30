/**
 * Test Suite: BioBuddy robots.txt Verification
 * File: test/verify-robots.test.js
 */

const fs = require('fs');
const http = require('http');
const path = require('path');
const assert = require('assert');
const { spawn } = require('child_process');

console.log('\n======================================================');
console.log('🤖 RUNNING BIOBUDDY ROBOTS.TXT VERIFICATION SUITE');
console.log('======================================================\n');

// --- 1. Validate robots.txt Static Content ---
console.log('--- 1. robots.txt File & Directive Validation ---');
const robotsPath = path.join(__dirname, '..', 'robots.txt');
assert(fs.existsSync(robotsPath), 'robots.txt must exist in project root');

const robotsContent = fs.readFileSync(robotsPath, 'utf8').trim();
console.log('robots.txt content:\n---\n' + robotsContent + '\n---');

assert(robotsContent.includes('User-agent: *'), 'Must contain User-agent: *');
assert(robotsContent.includes('Allow: /'), 'Must contain Allow: /');
assert(robotsContent.includes('Sitemap: https://biobuddy-2wq3.onrender.com/sitemap.xml'), 'Must contain correct Sitemap directive');

// Ensure no accidental disallow rules that block crawlers
assert(!robotsContent.includes('Disallow: /'), 'Must NOT contain broad Disallow: / rule');
console.log('  ✅ PASS: robots.txt structure and crawler directives verified.');

// --- 2. Validate server.js Configuration ---
console.log('\n--- 2. Server Configuration Validation ---');
const serverCode = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
assert(serverCode.includes("'.txt': 'text/plain; charset=utf-8'"), "server.js MIME_TYPES must map .txt to 'text/plain; charset=utf-8'");
assert(serverCode.includes("'.txt'") && serverCode.includes('ALLOWED_STATIC_EXTENSIONS'), 'ALLOWED_STATIC_EXTENSIONS must include .txt');
assert(serverCode.includes("'robots.txt'") && serverCode.includes('ALLOWED_ROOT_FILES'), 'ALLOWED_ROOT_FILES must include robots.txt');
console.log('  ✅ PASS: server.js MIME_TYPES, ALLOWED_STATIC_EXTENSIONS, and ALLOWED_ROOT_FILES verified.');

// --- 3. Validate sw.js Bypass Guard ---
console.log('\n--- 3. Service Worker Bypass Guard Validation ---');
const swCode = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
assert(swCode.includes('/robots.txt'), 'sw.js must contain bypass for /robots.txt');
console.log('  ✅ PASS: sw.js bypass guard ensures /robots.txt requests are never intercepted.');

// --- 4. Local Server HTTP Route Integration Test ---
console.log('\n--- 4. Local Server HTTP Route Integration Test ---');
const TEST_PORT = 3899;

const env = { ...process.env, PORT: String(TEST_PORT), FORCE_DOTENV: '1' };
delete env.NODE_ENV;
const serverProcess = spawn('node', ['server.js'], { env, cwd: path.join(__dirname, '..') });

serverProcess.stdout.on('data', d => {
  const line = d.toString();
  if (line.includes('BioBuddy AI Academic Platform') || line.includes('Server running')) {
    process.stdout.write('[Server] ' + line);
  }
});
serverProcess.stderr.on('data', d => process.stderr.write('[ServerErr] ' + d));

function fetchUrl(pathname) {
  return new Promise((resolve, reject) => {
    http.get(`http://127.0.0.1:${TEST_PORT}${pathname}`, res => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
    }).on('error', reject);
  });
}

(async () => {
  try {
    // Wait for server to start with retries
    let serverReady = false;
    for (let i = 0; i < 30; i++) {
      try {
        await new Promise(r => setTimeout(r, 200));
        await fetchUrl('/api/health');
        serverReady = true;
        break;
      } catch (_) {}
    }
    if (!serverReady) {
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    // A. Request /robots.txt
    const resRobots = await fetchUrl('/robots.txt');
    console.log(`GET /robots.txt -> HTTP ${resRobots.status}, Content-Type: ${resRobots.headers['content-type']}`);
    assert.strictEqual(resRobots.status, 200, 'GET /robots.txt must return HTTP 200');
    assert(resRobots.headers['content-type'].includes('text/plain'), 'Content-Type must be text/plain');
    assert.strictEqual(resRobots.body.trim(), robotsContent, 'Body must match robots.txt verbatim');
    console.log('  ✅ PASS: /robots.txt served with HTTP 200 and text/plain.');

    // B. Request /sitemap.xml
    const resSitemap = await fetchUrl('/sitemap.xml');
    console.log(`GET /sitemap.xml -> HTTP ${resSitemap.status}, Content-Type: ${resSitemap.headers['content-type']}`);
    assert.strictEqual(resSitemap.status, 200, 'GET /sitemap.xml must return HTTP 200');
    assert(resSitemap.headers['content-type'].includes('application/xml'), 'Content-Type must be application/xml');
    console.log('  ✅ PASS: /sitemap.xml served with HTTP 200 and application/xml.');

    // C. Request /
    const resHome = await fetchUrl('/');
    console.log(`GET / -> HTTP ${resHome.status}, Content-Type: ${resHome.headers['content-type']}`);
    assert.strictEqual(resHome.status, 200, 'GET / must return HTTP 200');
    assert(resHome.headers['content-type'].includes('text/html'), 'Content-Type must be text/html');
    console.log('  ✅ PASS: / served with HTTP 200 and text/html.');

    // D. Request /privacy
    const resPrivacy = await fetchUrl('/privacy');
    console.log(`GET /privacy -> HTTP ${resPrivacy.status}, Content-Type: ${resPrivacy.headers['content-type']}`);
    assert.strictEqual(resPrivacy.status, 200, 'GET /privacy must return HTTP 200');
    assert(resPrivacy.headers['content-type'].includes('text/html'), 'Content-Type must be text/html');
    console.log('  ✅ PASS: /privacy served with HTTP 200 and text/html.');

    // E. Request /terms
    const resTerms = await fetchUrl('/terms');
    console.log(`GET /terms -> HTTP ${resTerms.status}, Content-Type: ${resTerms.headers['content-type']}`);
    assert.strictEqual(resTerms.status, 200, 'GET /terms must return HTTP 200');
    assert(resTerms.headers['content-type'].includes('text/html'), 'Content-Type must be text/html');
    console.log('  ✅ PASS: /terms served with HTTP 200 and text/html.');

    // F. Request /contact
    const resContact = await fetchUrl('/contact');
    console.log(`GET /contact -> HTTP ${resContact.status}, Content-Type: ${resContact.headers['content-type']}`);
    assert.strictEqual(resContact.status, 200, 'GET /contact must return HTTP 200');
    assert(resContact.headers['content-type'].includes('text/html'), 'Content-Type must be text/html');
    console.log('  ✅ PASS: /contact served with HTTP 200 and text/html.');

    // G. Request /nonexistent.txt -> must return 404, NOT fallback to index.html or disclose other files
    const res404 = await fetchUrl('/nonexistent.txt');
    console.log(`GET /nonexistent.txt -> HTTP ${res404.status}`);
    assert.strictEqual(res404.status, 404, 'Non-existent .txt must return 404');
    assert(!res404.body.includes('<!DOCTYPE html>'), 'Non-existent .txt must not fallback to HTML');
    console.log('  ✅ PASS: Non-existent .txt returns 404 Not Found.');

    console.log('\n======================================================');
    console.log('🎉 ALL ROBOTS.TXT AND PUBLIC ROUTE CHECKS PASSED');
    console.log('======================================================\n');
  } catch (err) {
    console.error('Test Failed:', err);
    process.exitCode = 1;
  } finally {
    serverProcess.kill('SIGTERM');
  }
})();
