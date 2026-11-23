const fs = require('fs');
const http = require('http');
const path = require('path');
const assert = require('assert');

console.log('\n======================================================');
console.log('🧪 RUNNING BIOBUDDY SITEMAP.XML VERIFICATION SUITE');
console.log('======================================================\n');

// --- 1. Validate sitemap.xml Static Contents & Schema ---
console.log('--- 1. Sitemap File & Schema Validation ---');
const sitemapPath = path.join(__dirname, '..', 'sitemap.xml');
assert(fs.existsSync(sitemapPath), 'sitemap.xml must exist in project root');

const sitemapContent = fs.readFileSync(sitemapPath, 'utf8').trim();
assert(sitemapContent.startsWith('<?xml version="1.0" encoding="UTF-8"?>'), 'Must start with valid XML declaration');
assert(sitemapContent.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'), 'Must contain sitemaps.org namespace');
assert(sitemapContent.endsWith('</urlset>'), 'Must terminate with </urlset>');

const expectedUrls = [
  'https://biobuddy-2wq3.onrender.com/',
  'https://biobuddy-2wq3.onrender.com/library',
  'https://biobuddy-2wq3.onrender.com/library/pcr',
  'https://biobuddy-2wq3.onrender.com/library/dna-replication',
  'https://biobuddy-2wq3.onrender.com/library/glycolysis',
  'https://biobuddy-2wq3.onrender.com/library/sds-page',
  'https://biobuddy-2wq3.onrender.com/library/crispr-cas9',
  'https://biobuddy-2wq3.onrender.com/library/ncbi-blast',
  'https://biobuddy-2wq3.onrender.com/library/western-blot',
  'https://biobuddy-2wq3.onrender.com/library/restriction-digestion',
  'https://biobuddy-2wq3.onrender.com/library/enzyme-kinetics',
  'https://biobuddy-2wq3.onrender.com/library/sanger-sequencing',
  'https://biobuddy-2wq3.onrender.com/library/rt-qpcr',
  'https://biobuddy-2wq3.onrender.com/library/sequence-alignment',
  'https://biobuddy-2wq3.onrender.com/resources',
  'https://biobuddy-2wq3.onrender.com/about',
  'https://biobuddy-2wq3.onrender.com/contact',
  'https://biobuddy-2wq3.onrender.com/privacy',
  'https://biobuddy-2wq3.onrender.com/terms'
];

const locMatches = [...sitemapContent.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
console.log('Extracted URLs from sitemap.xml:', locMatches);

assert.strictEqual(locMatches.length, 19, 'Must contain exactly 19 URLs');
expectedUrls.forEach(url => {
  assert(locMatches.includes(url), `Sitemap must contain ${url}`);
});

// Guard against hash fragments and private/auth routes
locMatches.forEach(url => {
  assert(!url.includes('#'), `Sitemap URL must not contain hash fragments: ${url}`);
  assert(!url.includes('/api/'), `Sitemap URL must not contain API endpoints: ${url}`);
  assert(!url.includes('dashboard'), `Sitemap URL must not contain private dashboard: ${url}`);
  assert(!url.includes('quiz'), `Sitemap URL must not contain private quiz: ${url}`);
  assert(!url.includes('admin'), `Sitemap URL must not contain admin route: ${url}`);
});
console.log('  ✅ PASS: sitemap.xml structure and URLs verified.');

// --- 2. Validate server.js MIME & Allowed File Configuration ---
console.log('\n--- 2. Server Configuration Validation ---');
const serverCode = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
assert(serverCode.includes("'.xml': 'application/xml; charset=utf-8'"), 'MIME_TYPES must map .xml');
assert(serverCode.includes("'.xml'") && serverCode.includes('ALLOWED_STATIC_EXTENSIONS'), 'ALLOWED_STATIC_EXTENSIONS must include .xml');
assert(serverCode.includes("'sitemap.xml'") && serverCode.includes('ALLOWED_ROOT_FILES'), 'ALLOWED_ROOT_FILES must include sitemap.xml');
assert(serverCode.includes("'contact.html'") && serverCode.includes('ALLOWED_ROOT_FILES'), 'ALLOWED_ROOT_FILES must include contact.html');
console.log('  ✅ PASS: server.js configuration correctly includes .xml, sitemap.xml, and contact.html.');

// --- 3. Validate sw.js Bypass Guard ---
console.log('\n--- 3. Service Worker Bypass Guard Validation ---');
const swCode = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
assert(swCode.includes('/sitemap.xml') || swCode.includes('.xml'), 'sw.js must contain bypass for sitemap.xml');
console.log('  ✅ PASS: sw.js bypass guard ensures sitemap requests are never intercepted.');

// --- 4. Live Local HTTP Server Integration Test ---
console.log('\n--- 4. Local Server HTTP Route Integration Test ---');
const { spawn } = require('child_process');
const TEST_PORT = 3899;

const env = { ...process.env, PORT: String(TEST_PORT), FORCE_DOTENV: '1' };
delete env.NODE_ENV;
const serverProcess = spawn('node', ['server.js'], { env, cwd: path.join(__dirname, '..') });

serverProcess.stdout.on('data', d => process.stdout.write('[Server] ' + d));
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

    // Request /sitemap.xml
    const resSitemap = await fetchUrl('/sitemap.xml');
    console.log(`GET /sitemap.xml -> HTTP ${resSitemap.status}, Content-Type: ${resSitemap.headers['content-type']}`);
    assert.strictEqual(resSitemap.status, 200, 'GET /sitemap.xml must return HTTP 200');
    assert(resSitemap.headers['content-type'].includes('application/xml'), 'Content-Type must be application/xml');
    assert.strictEqual(resSitemap.body.trim(), sitemapContent, 'Body must match sitemap.xml verbatim');
    console.log('  ✅ PASS: /sitemap.xml served with HTTP 200 and application/xml.');

    // Request /contact -> must return 200 with contact.html
    const resContact = await fetchUrl('/contact');
    console.log(`GET /contact -> HTTP ${resContact.status}, Content-Type: ${resContact.headers['content-type']}`);
    assert.strictEqual(resContact.status, 200, 'GET /contact must return HTTP 200');
    assert(resContact.body.includes('biobuddy.contact@gmail.com'), 'Contact page must contain official email');
    assert(resContact.body.includes('Contact BioBuddy'), 'Contact page must contain main heading');
    console.log('  ✅ PASS: /contact served with HTTP 200 and authentic Contact Us HTML.');

    // Request /nonexistent.xml -> must return 404, NOT fallback to index.html
    const res404 = await fetchUrl('/nonexistent.xml');
    console.log(`GET /nonexistent.xml -> HTTP ${res404.status}`);
    assert.strictEqual(res404.status, 404, 'Non-existent .xml must return 404');
    assert(!res404.body.includes('<!DOCTYPE html>'), 'Non-existent .xml must not fallback to HTML');
    console.log('  ✅ PASS: Non-existent .xml returns 404 Not Found.');

    console.log('\n======================================================');
    console.log('🎉 ALL SITEMAP VERIFICATION CHECKS PASSED');
    console.log('======================================================\n');
  } catch (err) {
    console.error('Test Failed:', err);
    process.exitCode = 1;
  } finally {
    serverProcess.kill('SIGTERM');
  }
})();
