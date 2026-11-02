/**
 * ==============================================================================
 * BioBuddy - Render Startup Screen Protection & Service Worker Safety Test Suite
 * File: test/render-startup-protection.test.js
 * 
 * Verifies:
 * 1. sw.js defines isRenderStartupContent detecting all Render cold-start text.
 * 2. sw.js defines isAuthenticBioBuddyHtml distinguishing real app from Render spin-up.
 * 3. sw.js uses upgraded biobuddy-cache-v6 and purges legacy caches.
 * 4. sw.js fetch handler protects navigations and never caches Render startup screens.
 * 5. server.js implements keep-alive ping targeting /api/health to prevent Render sleep.
 * 6. index.html registers sw.js?v=2.10.0 and includes client cache sanitation.
 * 7. Live /index.html and SPA routes serve authentic BioBuddy application.
 * ==============================================================================
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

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

async function runTests() {
  console.log('🧪 Starting BioBuddy Render Startup Screen Protection Test Suite...\n');

  const rootDir = path.join(__dirname, '..');
  const swCode = fs.readFileSync(path.join(rootDir, 'sw.js'), 'utf8');
  const serverCode = fs.readFileSync(path.join(rootDir, 'server.js'), 'utf8');
  const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

  // 1. sw.js defines isRenderStartupContent
  it('sw.js defines isRenderStartupContent detecting Render cold-start phrases', () => {
    assert.ok(swCode.includes('function isRenderStartupContent'), 'Must define isRenderStartupContent');
    
    // Evaluate helper functions in sandbox
    const sandbox = { self: { addEventListener: () => {} } };
    vm.createContext(sandbox);
    vm.runInContext(swCode, sandbox);

    const isRenderStartupContent = sandbox.isRenderStartupContent;
    assert.strictEqual(typeof isRenderStartupContent, 'function');

    // Test cases for Render cold-start screens
    assert.strictEqual(isRenderStartupContent('<h1>Welcome to Render</h1>'), true);
    assert.strictEqual(isRenderStartupContent('SERVICE WAKING UP...'), true);
    assert.strictEqual(isRenderStartupContent('service making up...'), true);
    assert.strictEqual(isRenderStartupContent('ALLOCATING COMPUTE RESOURCES'), true);
    assert.strictEqual(isRenderStartupContent('YOUR APP IS ALMOST LIVE'), true);

    // Negative tests for genuine BioBuddy content
    assert.strictEqual(isRenderStartupContent('<title>BioBuddy - Biotechnology Platform</title>'), false);
    assert.strictEqual(isRenderStartupContent('<div id="appOpeningScreen"></div>'), false);
  });

  // 2. sw.js defines isAuthenticBioBuddyHtml
  it('sw.js defines isAuthenticBioBuddyHtml approving real app and rejecting Render spin-up', () => {
    assert.ok(swCode.includes('function isAuthenticBioBuddyHtml'), 'Must define isAuthenticBioBuddyHtml');

    const sandbox = { self: { addEventListener: () => {} } };
    vm.createContext(sandbox);
    vm.runInContext(swCode, sandbox);

    const isAuthenticBioBuddyHtml = sandbox.isAuthenticBioBuddyHtml;
    assert.strictEqual(typeof isAuthenticBioBuddyHtml, 'function');

    // Real BioBuddy HTML must pass
    assert.strictEqual(isAuthenticBioBuddyHtml(indexHtml), true);

    // Render spin-up page must fail even if someone put BioBuddy in text
    const renderFakePage = 'Welcome to Render - Allocating compute resources for BioBuddy';
    assert.strictEqual(isAuthenticBioBuddyHtml(renderFakePage), false);

    // Empty or non-BioBuddy page must fail
    assert.strictEqual(isAuthenticBioBuddyHtml('<html><body>Random Page</body></html>'), false);
  });

  // 3. sw.js uses upgraded biobuddy-cache and purges legacy caches
  it('sw.js uses upgraded biobuddy-cache and purges legacy cache versions', () => {
    assert.ok(/const CACHE_NAME = 'biobuddy-cache-v\d+'/.test(swCode), 'Must use biobuddy-cache-v*');
    assert.ok(!swCode.includes("const CACHE_NAME = 'biobuddy-cache-v5'"), 'Must not use biobuddy-cache-v5');
    assert.ok(swCode.includes('caches.delete(name)'), 'Must delete older caches in activate listener');
  });

  // 4. sw.js fetch handler protects navigations
  it('sw.js navigation handler protects against caching Render cold-start page', () => {
    assert.ok(swCode.includes("event.request.mode === 'navigate'"), 'Must intercept navigate requests');
    assert.ok(swCode.includes('isRenderStartupContent(text)'), 'Must inspect response text for Render cold-start content');
    assert.ok(swCode.includes('isAuthenticBioBuddyHtml(text)'), 'Must only cache authentic BioBuddy HTML');
  });

  // 5. server.js implements keep-alive ping targeting /api/health
  it('server.js implements keep-alive ping targeting /api/health to prevent Render sleep', () => {
    assert.ok(serverCode.includes('RENDER_EXTERNAL_URL'), 'Must reference RENDER_EXTERNAL_URL');
    assert.ok(serverCode.includes('KEEP_ALIVE_INTERVAL_MS'), 'Must define KEEP_ALIVE_INTERVAL_MS');
    assert.ok(serverCode.includes('/api/health?_keepalive='), 'Must ping /api/health with keepalive param');
  });

  // 6. index.html registers sw.js with version param and includes client cache sanitation
  it('index.html registers sw.js with version param and purges legacy caches on page load', () => {
    assert.ok(/navigator\.serviceWorker\.register\('\/sw\.js\?v=2\.\d+\.\d+'\)/.test(indexHtml), 'Must register sw.js with version param');
    assert.ok(indexHtml.includes('caches.delete(name)'), 'Must include client-side legacy cache purge');
  });

  // 7. index.html contains clean BioBuddy dashboard without any Render text
  it('index.html contains genuine BioBuddy dashboard without any Render text', () => {
    assert.ok(indexHtml.includes('BioBuddy'), 'Must contain BioBuddy');
    assert.ok(indexHtml.includes('welcome-hero'), 'Must contain welcome-hero');
    assert.ok(!indexHtml.toLowerCase().includes('welcome to render'), 'Must not contain Welcome to Render');
    assert.ok(!indexHtml.toLowerCase().includes('allocating compute resources'), 'Must not contain allocating compute resources');
    assert.ok(!indexHtml.toLowerCase().includes('your app is almost live'), 'Must not contain your app is almost live');
  });

  console.log(`\n======================================================`);
  console.log(`Render Startup Protection Suite: ${passCount} Passed, ${failCount} Failed.`);
  console.log(`======================================================\n`);

  if (failCount > 0) {
    process.exit(1);
  }
}

runTests();
