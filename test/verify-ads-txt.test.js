/**
 * Test Suite: BioBuddy ads.txt Verification
 * File: test/verify-ads-txt.test.js
 */

const fs = require('fs');
const http = require('http');
const path = require('path');
const assert = require('assert');
const { spawn } = require('child_process');

console.log('\n======================================================');
console.log('📢 RUNNING BIOBUDDY ADS.TXT VERIFICATION SUITE');
console.log('======================================================\n');

// --- 1. Validate ads.txt Static Content & Match with index.html ---
console.log('--- 1. ads.txt File & Publisher ID Verification ---');
const adsTxtPath = path.join(__dirname, '..', 'ads.txt');
assert(fs.existsSync(adsTxtPath), 'ads.txt must exist in project root');

const adsTxtContent = fs.readFileSync(adsTxtPath, 'utf8').trim();
console.log('ads.txt content:\n' + adsTxtContent);

// Verify exact format
const expectedRecord = 'google.com, pub-2898509186877238, DIRECT, f08c47fec0942fa0';
assert.strictEqual(adsTxtContent, expectedRecord, 'ads.txt must match exact standard Google AdSense record');

// Verify publisher ID matches index.html
const indexHtml = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const publisherMatch = indexHtml.match(/ca-pub-(\d+)/);
assert(publisherMatch, 'index.html must contain AdSense client ID ca-pub-XXXXX');
const expectedPubId = `pub-${publisherMatch[1]}`;
assert.strictEqual(expectedPubId, 'pub-2898509186877238', 'Publisher ID must be pub-2898509186877238');
assert(adsTxtContent.includes(expectedPubId), 'ads.txt must include the verified publisher ID from index.html');
console.log(`  ✅ PASS: ads.txt contains verified publisher ID ${expectedPubId} and standard Google certification ID.`);

// --- 2. Validate server.js Configuration ---
console.log('\n--- 2. Server Configuration Validation ---');
const serverCode = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
assert(serverCode.includes("'ads.txt'") && serverCode.includes('ALLOWED_ROOT_FILES'), 'ALLOWED_ROOT_FILES must include ads.txt');
assert(serverCode.includes("'.txt': 'text/plain; charset=utf-8'"), "server.js MIME_TYPES must map .txt to 'text/plain; charset=utf-8'");
assert(serverCode.includes("'.txt'") && serverCode.includes('ALLOWED_STATIC_EXTENSIONS'), 'ALLOWED_STATIC_EXTENSIONS must include .txt');
console.log('  ✅ PASS: server.js correctly whitelists ads.txt and maps text/plain; charset=utf-8.');

// --- 3. Validate sw.js Bypass Guard ---
console.log('\n--- 3. Service Worker Bypass Guard Validation ---');
const swCode = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
assert(swCode.includes('/ads.txt'), 'sw.js must contain bypass for /ads.txt');
console.log('  ✅ PASS: sw.js bypass guard ensures /ads.txt requests are never intercepted or cached.');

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

function fetchUrl(pathname, headers = {}) {
  return new Promise((resolve, reject) => {
    http.get({
      hostname: '127.0.0.1',
      port: TEST_PORT,
      path: pathname,
      headers
    }, res => {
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

    // A. Request /ads.txt
    const resAds = await fetchUrl('/ads.txt');
    console.log(`GET /ads.txt -> HTTP ${resAds.status}, Content-Type: ${resAds.headers['content-type']}`);
    assert.strictEqual(resAds.status, 200, 'GET /ads.txt must return HTTP 200');
    assert(resAds.headers['content-type'].includes('text/plain'), 'Content-Type must be text/plain');
    assert.strictEqual(resAds.body.trim(), expectedRecord, 'Body must match standard ads.txt record verbatim');
    console.log('  ✅ PASS: /ads.txt served with HTTP 200 and text/plain; charset=utf-8.');

    // B. Request /ads.txt with Mediapartners-Google User-Agent
    const resAdsCrawler = await fetchUrl('/ads.txt', { 'User-Agent': 'Mediapartners-Google' });
    console.log(`GET /ads.txt (Mediapartners-Google) -> HTTP ${resAdsCrawler.status}`);
    assert.strictEqual(resAdsCrawler.status, 200, 'Crawler must receive HTTP 200 on /ads.txt');
    console.log('  ✅ PASS: AdSense crawler receives HTTP 200 on /ads.txt.');

    // C. Request /robots.txt -> remains 200
    const resRobots = await fetchUrl('/robots.txt');
    console.log(`GET /robots.txt -> HTTP ${resRobots.status}`);
    assert.strictEqual(resRobots.status, 200, 'GET /robots.txt must return HTTP 200');
    console.log('  ✅ PASS: /robots.txt remains accessible with HTTP 200.');

    // D. Request /sitemap.xml -> remains 200
    const resSitemap = await fetchUrl('/sitemap.xml');
    console.log(`GET /sitemap.xml -> HTTP ${resSitemap.status}`);
    assert.strictEqual(resSitemap.status, 200, 'GET /sitemap.xml must return HTTP 200');
    console.log('  ✅ PASS: /sitemap.xml remains accessible with HTTP 200.');

    // E. Request / -> remains 200
    const resHome = await fetchUrl('/');
    console.log(`GET / -> HTTP ${resHome.status}`);
    assert.strictEqual(resHome.status, 200, 'GET / must return HTTP 200');
    console.log('  ✅ PASS: Homepage remains accessible with HTTP 200.');

    // F. Request /privacy and /terms -> remain 200
    const resPrivacy = await fetchUrl('/privacy');
    assert.strictEqual(resPrivacy.status, 200, 'GET /privacy must return HTTP 200');
    const resTerms = await fetchUrl('/terms');
    assert.strictEqual(resTerms.status, 200, 'GET /terms must return HTTP 200');
    console.log('  ✅ PASS: /privacy and /terms remain accessible with HTTP 200.');

    // G. Request /nonexistent.txt -> returns 404
    const res404 = await fetchUrl('/nonexistent.txt');
    assert.strictEqual(res404.status, 404, 'Non-existent .txt must return HTTP 404');
    console.log('  ✅ PASS: Non-existent text files return HTTP 404.');

    console.log('\n======================================================');
    console.log('🎉 ALL ADS.TXT AND ROUTE VERIFICATION CHECKS PASSED');
    console.log('======================================================\n');
  } catch (err) {
    console.error('Test Failed:', err);
    process.exitCode = 1;
  } finally {
    serverProcess.kill('SIGTERM');
  }
})();
