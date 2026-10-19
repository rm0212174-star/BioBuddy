/**
 * ==============================================================================
 * BioBuddy - Progressive Web App (PWA) Comprehensive Verification Test Suite
 * File: test/pwa-comprehensive.test.js
 * 
 * Verifies:
 * 1. Web App Manifest (manifest.json) syntax, required keys, icons, and maskable assets.
 * 2. Service Worker (sw.js) cache-v6 retention, Render startup protection, and security bypasses.
 * 3. HTML Metadata (index.html) manifest, apple-touch-icon, theme-color, and PWA DOM elements.
 * 4. PWA Controller (js/app.js) beforeinstallprompt, appinstalled, iOS fallback, and network listeners.
 * 5. CSS Stylesheet (css/style.css) PWA components across light, study, and night themes.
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
  console.log('🧪 Starting BioBuddy PWA Comprehensive Test Suite...\n');

  const rootDir = path.join(__dirname, '..');
  const manifestPath = path.join(rootDir, 'manifest.json');
  const swPath = path.join(rootDir, 'sw.js');
  const indexPath = path.join(rootDir, 'index.html');
  const appJsPath = path.join(rootDir, 'js', 'app.js');
  const styleCssPath = path.join(rootDir, 'css', 'style.css');

  // ============================================================================
  // SECTION 1: MANIFEST.JSON AUDIT
  // ============================================================================
  console.log('--- 1. Web App Manifest (manifest.json) Verification ---');

  it('manifest.json exists and parses as valid JSON', () => {
    assert.ok(fs.existsSync(manifestPath), 'manifest.json must exist');
    const raw = fs.readFileSync(manifestPath, 'utf8');
    const manifest = JSON.parse(raw);
    assert.strictEqual(typeof manifest, 'object', 'Manifest must be an object');
  });

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

  it('manifest.json contains required PWA identification fields', () => {
    assert.ok(manifest.name && manifest.name.includes('BioBuddy'), 'name must contain BioBuddy');
    assert.strictEqual(manifest.short_name, 'BioBuddy');
    assert.strictEqual(manifest.id, '/');
    assert.strictEqual(manifest.start_url, '/index.html');
    assert.strictEqual(manifest.scope, '/');
    assert.strictEqual(manifest.display, 'standalone');
    assert.strictEqual(manifest.theme_color, '#10b981');
    assert.strictEqual(manifest.background_color, '#ffffff');
  });

  it('manifest.json specifies standard and maskable icon configurations', () => {
    assert.ok(Array.isArray(manifest.icons), 'icons must be an array');
    assert.ok(manifest.icons.length >= 4, 'Must have at least 4 icon definitions');

    const has192Any = manifest.icons.some(i => i.sizes === '192x192' && (i.purpose === 'any' || !i.purpose));
    const has512Any = manifest.icons.some(i => i.sizes === '512x512' && (i.purpose === 'any' || !i.purpose));
    const has192Maskable = manifest.icons.some(i => i.sizes === '192x192' && i.purpose === 'maskable');
    const has512Maskable = manifest.icons.some(i => i.sizes === '512x512' && i.purpose === 'maskable');

    assert.ok(has192Any, 'Must declare 192x192 standard icon');
    assert.ok(has512Any, 'Must declare 512x512 standard icon');
    assert.ok(has192Maskable, 'Must declare 192x192 maskable icon');
    assert.ok(has512Maskable, 'Must declare 512x512 maskable icon');
  });

  it('all manifest icons physically exist on disk and have valid file sizes', () => {
    manifest.icons.forEach(iconDef => {
      const relPath = iconDef.src.replace(/^\//, '');
      const fullPath = path.join(rootDir, relPath);
      assert.ok(fs.existsSync(fullPath), `Icon file missing on disk: ${relPath}`);
      const stats = fs.statSync(fullPath);
      assert.ok(stats.size > 1000, `Icon file is unexpectedly empty: ${relPath} (${stats.size} bytes)`);
    });
  });

  // ============================================================================
  // SECTION 2: SERVICE WORKER (sw.js) AUDIT
  // ============================================================================
  console.log('\n--- 2. Service Worker (sw.js) Verification ---');

  const swCode = fs.readFileSync(swPath, 'utf8');

  it('sw.js preserves biobuddy-cache-v6 cache version', () => {
    assert.ok(swCode.includes("const CACHE_NAME = 'biobuddy-cache-v6'"), 'Must retain biobuddy-cache-v6');
  });

  it('sw.js pre-caches core application shell, icons, and maskable assets', () => {
    const requiredUrls = [
      '/index.html',
      '/css/style.css',
      '/js/app.js',
      '/js/icons.js',
      '/js/lucide.min.js',
      '/manifest.json',
      '/assets/icons/biobuddy-icon-192.png',
      '/assets/icons/biobuddy-icon-512.png',
      '/assets/icons/biobuddy-maskable-192.png',
      '/assets/icons/biobuddy-maskable-512.png',
      '/assets/icons/apple-touch-icon.png'
    ];
    requiredUrls.forEach(url => {
      assert.ok(swCode.includes(`'${url}'`), `sw.js urlsToCache must include ${url}`);
    });
  });

  it('sw.js excludes /api/ dynamic requests from interception', () => {
    assert.ok(swCode.includes("event.request.url.includes('/api/')"), 'Must exclude /api/');
  });

  it('sw.js strictly excludes Google Identity Services and Supabase authentication traffic', () => {
    assert.ok(
      swCode.includes("event.request.url.includes('accounts.google.com')") &&
      swCode.includes("event.request.url.includes('supabase.co')"),
      'Must bypass accounts.google.com and supabase.co'
    );
  });

  it('sw.js retains Render startup page interception and authentic HTML check', () => {
    assert.ok(swCode.includes('isRenderStartupContent'), 'Must retain isRenderStartupContent');
    assert.ok(swCode.includes('isAuthenticBioBuddyHtml'), 'Must retain isAuthenticBioBuddyHtml');
  });

  // ============================================================================
  // SECTION 3: HTML METADATA & DOM STRUCTURE (index.html) AUDIT
  // ============================================================================
  console.log('\n--- 3. HTML Metadata & Markup (index.html) Verification ---');

  const indexHtml = fs.readFileSync(indexPath, 'utf8');

  it('index.html links to manifest.json and apple-touch-icon', () => {
    assert.ok(indexHtml.includes('rel="manifest"') && indexHtml.includes('manifest.json'), 'Must link to manifest.json');
    assert.ok(indexHtml.includes('<link rel="apple-touch-icon"'), 'Must define apple-touch-icon');
    assert.ok(indexHtml.includes('name="theme-color" content="#10b981"'), 'Must define theme-color');
    assert.ok(indexHtml.includes('name="apple-mobile-web-app-capable" content="yes"'), 'Must define iOS app-capable');
    assert.ok(indexHtml.includes('name="mobile-web-app-capable" content="yes"'), 'Must define mobile-web-app-capable');
    assert.ok(indexHtml.includes('name="msapplication-TileColor" content="#10b981"'), 'Must define TileColor');
  });

  it('index.html contains early beforeinstallprompt capture script in head', () => {
    assert.ok(indexHtml.includes('window.__biobuddy_deferred_prompt'), 'Must define window.__biobuddy_deferred_prompt');
    assert.ok(indexHtml.includes("addEventListener('beforeinstallprompt'"), 'Must attach early beforeinstallprompt listener');
  });

  it('index.html contains discreet install elements: sidebar, topbar, modals, and offline indicator', () => {
    assert.ok(indexHtml.includes('id="sidebarInstallItem"'), 'Must include sidebarInstallItem');
    assert.ok(indexHtml.includes('id="sidebarInstallBtn"'), 'Must include sidebarInstallBtn');
    assert.ok(indexHtml.includes('id="topbarInstallBtn"'), 'Must include topbarInstallBtn');
    assert.ok(indexHtml.includes('id="offlineIndicator"'), 'Must include offlineIndicator');
    assert.ok(indexHtml.includes('id="iosInstallModal"'), 'Must include iosInstallModal');
    assert.ok(indexHtml.includes('id="iosInstallCloseBtn"'), 'Must include iosInstallCloseBtn');
    assert.ok(indexHtml.includes('id="iosInstallDoneBtn"'), 'Must include iosInstallDoneBtn');
    assert.ok(indexHtml.includes('id="androidInstallModal"'), 'Must include androidInstallModal');
    assert.ok(indexHtml.includes('id="androidInstallCloseBtn"'), 'Must include androidInstallCloseBtn');
    assert.ok(indexHtml.includes('id="androidInstallDoneBtn"'), 'Must include androidInstallDoneBtn');
  });

  it('index.html registers service worker with cache-v6 cleanup', () => {
    assert.ok(indexHtml.includes("navigator.serviceWorker.register('/sw.js?v=2.10.0')"), 'Must register sw.js with v=2.10.0');
    assert.ok(indexHtml.includes('biobuddy-cache-v6'), 'Must sanitize legacy caches');
  });

  // ============================================================================
  // SECTION 4: JAVASCRIPT CONTROLLER (js/app.js) AUDIT
  // ============================================================================
  console.log('\n--- 4. PWA Controller (js/app.js) Verification ---');

  const appJsCode = fs.readFileSync(appJsPath, 'utf8');

  it('js/app.js defines and invokes initPwaManager', () => {
    assert.ok(appJsCode.includes('function initPwaManager()'), 'Must define initPwaManager');
    assert.ok(appJsCode.includes('initPwaManager();'), 'Must invoke initPwaManager');
  });

  it('js/app.js handles beforeinstallprompt and appinstalled events', () => {
    assert.ok(appJsCode.includes("'beforeinstallprompt'"), 'Must attach beforeinstallprompt listener');
    assert.ok(appJsCode.includes("'appinstalled'"), 'Must attach appinstalled listener');
    assert.ok(appJsCode.includes('e.preventDefault()'), 'Must prevent default mini-infobar');
  });

  it('js/app.js handles online and offline network status transitions', () => {
    assert.ok(appJsCode.includes("'online'"), 'Must attach online listener');
    assert.ok(appJsCode.includes("'offline'"), 'Must attach offline listener');
    assert.ok(appJsCode.includes('navigator.onLine'), 'Must check navigator.onLine');
  });

  it('js/app.js provides Android and iOS Safari installation guidance triggers', () => {
    assert.ok(appJsCode.includes('isAndroid'), 'Must detect Android');
    assert.ok(appJsCode.includes('isIos'), 'Must detect iOS');
    assert.ok(appJsCode.includes('androidInstallModal'), 'Must reference androidInstallModal');
    assert.ok(appJsCode.includes('iosInstallModal'), 'Must reference iosInstallModal');
    assert.ok(appJsCode.includes('closeAndroidModal'), 'Must provide Android close handler');
    assert.ok(appJsCode.includes('closeIosModal'), 'Must provide iOS close handler');
  });

  // ============================================================================
  // SECTION 5: CSS STYLESHEET (css/style.css) AUDIT
  // ============================================================================
  console.log('\n--- 5. CSS Stylesheet (css/style.css) Verification ---');

  const styleCss = fs.readFileSync(styleCssPath, 'utf8');

  it('css/style.css includes styles for sidebar and topbar install buttons', () => {
    assert.ok(styleCss.includes('.sidebar-install-btn'), 'Must style .sidebar-install-btn');
    assert.ok(styleCss.includes('.nav-badge-pwa'), 'Must style .nav-badge-pwa');
    assert.ok(styleCss.includes('.topbar-install-btn'), 'Must style .topbar-install-btn');
  });

  it('css/style.css includes styles for offline indicator and iOS install modal', () => {
    assert.ok(styleCss.includes('.offline-indicator'), 'Must style .offline-indicator');
    assert.ok(styleCss.includes('.offline-dot'), 'Must style .offline-dot');
    assert.ok(styleCss.includes('.ios-install-modal-overlay'), 'Must style .ios-install-modal-overlay');
    assert.ok(styleCss.includes('.ios-install-modal-card'), 'Must style .ios-install-modal-card');
  });

  it('css/style.css includes theme support for study and night modes', () => {
    assert.ok(styleCss.includes('[data-theme="study"] .topbar-install-btn'), 'Must style study mode topbar button');
    assert.ok(styleCss.includes('[data-theme="night"] .topbar-install-btn'), 'Must style night mode topbar button');
    assert.ok(styleCss.includes('[data-theme="study"] .ios-install-modal-card'), 'Must style study mode iOS modal');
    assert.ok(styleCss.includes('[data-theme="night"] .ios-install-modal-card'), 'Must style night mode iOS modal');
  });

  it('css/style.css includes mobile responsive adaptations and bottom dock clearance', () => {
    assert.ok(styleCss.includes('@media (max-width: 768px)'), 'Must include 768px media query');
    assert.ok(styleCss.includes('bottom: calc(68px + env(safe-area-inset-bottom, 0px))'), 'Must clear mobile bottom nav');
    assert.ok(styleCss.includes('@media (max-width: 480px)'), 'Must include 480px media query');
  });

  // ============================================================================
  // FINAL SUMMARY
  // ============================================================================
  console.log('\n============================================================');
  console.log(`Results: ${passCount} passed, ${failCount} failed.`);
  console.log('============================================================\n');

  if (failCount > 0) {
    process.exit(1);
  }
}

runTests().catch(err => {
  console.error('Fatal error running PWA tests:', err);
  process.exit(1);
});
