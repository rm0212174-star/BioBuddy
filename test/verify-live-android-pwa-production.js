/**
 * BioBuddy - Comprehensive Live Production Verification Suite (Android PWA Deployment)
 * File: test/verify-live-android-pwa-production.js
 * Target: https://biobuddy-2wq3.onrender.com
 * Commit: 653a0f8
 */

const liveUrl = 'https://biobuddy-2wq3.onrender.com';
const expectedCommit = '653a0f8';

let passCount = 0;
let failCount = 0;

function it(name, condition, detail = '') {
  if (condition) {
    console.log(`  ✅ PASS: ${name}`);
    passCount++;
  } else {
    console.error(`  ❌ FAIL: ${name}${detail ? ` -> ${detail}` : ''}`);
    failCount++;
  }
}

async function fetchWithNoCache(endpoint) {
  const t = Date.now();
  const sep = endpoint.includes('?') ? '&' : '?';
  const url = `${liveUrl}${endpoint}${sep}_t=${t}`;
  return fetch(url, {
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache'
    }
  });
}

async function runProductionVerification() {
  console.log(`\n🌍 Starting Comprehensive Live Production Verification on Render`);
  console.log(`Target URL: ${liveUrl}`);
  console.log(`Target Commit: ${expectedCommit}\n`);

  // --- SECTION 1: HOMEPAGE & HTML METADATA ---
  console.log('--- 1. Live Homepage & HTML Metadata ---');
  const homeRes = await fetchWithNoCache('/');
  it('Homepage returns HTTP 200 OK', homeRes.status === 200);

  const homeHtml = await homeRes.text();
  it('Homepage contains genuine BioBuddy application shell (no Render spin-up text)', homeHtml.includes('BioBuddy') && !homeHtml.toLowerCase().includes('welcome to render'));
  it('Homepage declares manifest link <link rel="manifest" href="/manifest.json">', homeHtml.includes('<link rel="manifest" href="/manifest.json">'));
  it('Homepage declares apple-touch-icon link', homeHtml.includes('<link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png">'));
  it('Homepage declares theme-color meta tag (#10b981)', homeHtml.includes('<meta name="theme-color" content="#10b981">'));
  it('Homepage declares mobile-web-app-capable & iOS tags', homeHtml.includes('<meta name="apple-mobile-web-app-capable" content="yes">') && homeHtml.includes('<meta name="mobile-web-app-capable" content="yes">'));
  it('Homepage declares msapplication-TileColor & TileImage', homeHtml.includes('<meta name="msapplication-TileColor" content="#10b981">') && homeHtml.includes('/assets/icons/biobuddy-icon-192.png'));
  it('Homepage contains early beforeinstallprompt capture script in <head>', homeHtml.includes('window.__biobuddy_deferred_prompt') && homeHtml.includes("addEventListener('beforeinstallprompt'"));
  it('Homepage contains #sidebarInstallItem and #sidebarInstallBtn', homeHtml.includes('id="sidebarInstallItem"') && homeHtml.includes('id="sidebarInstallBtn"'));
  it('Homepage contains #topbarInstallBtn', homeHtml.includes('id="topbarInstallBtn"'));
  it('Homepage contains #offlineIndicator floating banner', homeHtml.includes('id="offlineIndicator"'));
  it('Homepage contains #iosInstallModal instructions modal', homeHtml.includes('id="iosInstallModal"') && homeHtml.includes('id="iosInstallCloseBtn"') && homeHtml.includes('id="iosInstallDoneBtn"'));
  it('Homepage contains #androidInstallModal instructions modal', homeHtml.includes('id="androidInstallModal"') && homeHtml.includes('id="androidInstallCloseBtn"') && homeHtml.includes('id="androidInstallDoneBtn"'));
  it('Homepage registers service worker with v=2.10.0 and cache-v6 cleanup', homeHtml.includes("register('/sw.js?v=2.10.0')") && homeHtml.includes('biobuddy-cache-v6'));

  // --- SECTION 2: WEB APP MANIFEST ---
  console.log('\n--- 2. Live Web App Manifest (manifest.json) ---');
  const manifestRes = await fetchWithNoCache('/manifest.json');
  it('manifest.json returns HTTP 200 OK', manifestRes.status === 200);

  let manifest = null;
  try {
    manifest = await manifestRes.json();
  } catch (e) {
    it('manifest.json parses as valid JSON', false, e.message);
  }

  if (manifest) {
    it('manifest.json parses as valid JSON', true);
    it('manifest.json name is "BioBuddy — Biotechnology Learning Platform"', manifest.name === 'BioBuddy — Biotechnology Learning Platform');
    it('manifest.json short_name is "BioBuddy"', manifest.short_name === 'BioBuddy');
    it('manifest.json id is "/"', manifest.id === '/');
    it('manifest.json start_url is "/index.html"', manifest.start_url === '/index.html');
    it('manifest.json scope is "/"', manifest.scope === '/');
    it('manifest.json display is "standalone"', manifest.display === 'standalone');
    it('manifest.json orientation is "any"', manifest.orientation === 'any');
    it('manifest.json theme_color is "#10b981"', manifest.theme_color === '#10b981');
    it('manifest.json background_color is "#ffffff"', manifest.background_color === '#ffffff');
    it('manifest.json includes root-relative 192px and 512px standard icons', manifest.icons.some(i => i.src === '/assets/icons/biobuddy-icon-192.png' && i.sizes === '192x192') && manifest.icons.some(i => i.src === '/assets/icons/biobuddy-icon-512.png' && i.sizes === '512x512'));
    it('manifest.json includes root-relative 192px and 512px maskable icons', manifest.icons.some(i => i.src === '/assets/icons/biobuddy-maskable-192.png' && i.purpose === 'maskable') && manifest.icons.some(i => i.src === '/assets/icons/biobuddy-maskable-512.png' && i.purpose === 'maskable'));
  }

  // --- SECTION 3: APP ICONS OVER HTTPS ---
  console.log('\n--- 3. Live App Icons Over HTTPS ---');
  const iconsToTest = [
    '/assets/icons/biobuddy-icon-192.png',
    '/assets/icons/biobuddy-icon-512.png',
    '/assets/icons/biobuddy-maskable-192.png',
    '/assets/icons/biobuddy-maskable-512.png',
    '/assets/icons/apple-touch-icon.png',
    '/favicon.ico'
  ];

  for (const iconPath of iconsToTest) {
    const iconRes = await fetchWithNoCache(iconPath);
    const contentType = iconRes.headers.get('content-type') || '';
    it(`Icon ${iconPath} returns 200 OK (${contentType})`, iconRes.status === 200 && (contentType.includes('image') || contentType.includes('octet-stream')));
  }

  // --- SECTION 4: SERVICE WORKER ---
  console.log('\n--- 4. Live Service Worker (sw.js) ---');
  const swRes = await fetchWithNoCache('/sw.js');
  it('sw.js returns HTTP 200 OK', swRes.status === 200);

  const swCode = await swRes.text();
  it('sw.js specifies biobuddy-cache-v6', swCode.includes("const CACHE_NAME = 'biobuddy-cache-v6';"));
  it('sw.js pre-caches core icons and maskable assets', swCode.includes('biobuddy-maskable-192.png') && swCode.includes('biobuddy-maskable-512.png') && swCode.includes('js/icons.js'));
  it('sw.js retains Render cold-start detection (isRenderStartupContent)', swCode.includes('function isRenderStartupContent'));
  it('sw.js retains authentic BioBuddy HTML verification (isAuthenticBioBuddyHtml)', swCode.includes('function isAuthenticBioBuddyHtml'));
  it('sw.js bypasses Google Identity Services traffic (accounts.google.com)', swCode.includes("event.request.url.includes('accounts.google.com')"));
  it('sw.js bypasses Supabase authentication traffic (supabase.co)', swCode.includes("event.request.url.includes('supabase.co')"));
  it('sw.js bypasses backend API routes (/api/)', swCode.includes("event.request.url.includes('/api/')"));

  // --- SECTION 5: JAVASCRIPT CONTROLLER ---
  console.log('\n--- 5. Live Application Scripts (js/app.js) ---');
  const jsRes = await fetchWithNoCache('/js/app.js');
  it('js/app.js returns HTTP 200 OK', jsRes.status === 200);

  const jsCode = await jsRes.text();
  it('js/app.js defines initPwaManager() controller', jsCode.includes('function initPwaManager()'));
  it('js/app.js reads early prompt from window.__biobuddy_deferred_prompt', jsCode.includes('window.__biobuddy_deferred_prompt'));
  it('js/app.js provides Android detection and androidInstallModal handlers', jsCode.includes('isAndroid') && jsCode.includes('androidInstallModal') && jsCode.includes('closeAndroidModal'));
  it('js/app.js captures beforeinstallprompt and appinstalled events', jsCode.includes("'beforeinstallprompt'") && jsCode.includes("'appinstalled'"));
  it('js/app.js handles online and offline network events', jsCode.includes("'online'") && jsCode.includes("'offline'"));
  it('js/app.js exposes window.BioBuddyPwa test and state harness', jsCode.includes('window.BioBuddyPwa = {'));

  // --- SECTION 6: STYLESHEET PWA & THEME TOKENS ---
  console.log('\n--- 6. Live Stylesheet (css/style.css) ---');
  const cssRes = await fetchWithNoCache('/css/style.css');
  it('css/style.css returns HTTP 200 OK', cssRes.status === 200);

  const cssCode = await cssRes.text();
  it('css/style.css contains .sidebar-install-btn and .nav-badge-pwa styles', cssCode.includes('.sidebar-install-btn') && cssCode.includes('.nav-badge-pwa'));
  it('css/style.css contains .topbar-install-btn 30px circular mobile styles', cssCode.includes('width: 30px !important') && cssCode.includes('border-radius: var(--radius-full) !important'));
  it('css/style.css contains .offline-indicator styles with pulse animation', cssCode.includes('.offline-indicator') && cssCode.includes('.offline-dot'));
  it('css/style.css contains .ios-install-modal-overlay and card styles', cssCode.includes('.ios-install-modal-overlay') && cssCode.includes('.ios-install-modal-card'));
  it('css/style.css contains theme support for study and night modes', cssCode.includes('[data-theme="study"] .topbar-install-btn') && cssCode.includes('[data-theme="night"] .topbar-install-btn'));
  it('css/style.css contains mobile responsive adaptations with bottom dock clearance', cssCode.includes('calc(68px + env(safe-area-inset-bottom, 0px))'));

  // --- SECTION 7: AUTHENTICATION CONFIGURATION ---
  console.log('\n--- 7. Live Authentication & Security Configuration ---');
  it('Homepage includes official Google Identity Services SDK (<script src="https://accounts.google.com/gsi/client")', homeHtml.includes('https://accounts.google.com/gsi/client'));
  it('Homepage includes official Supabase client SDK (<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2")', homeHtml.includes('@supabase/supabase-js@2'));
  it('Zero Supabase service-role secrets leaked in HTML', !homeHtml.includes('service_role') && !homeHtml.includes('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlkY2tzb215amNncGt5dGdhZnpuIiwicm9sZSI6InNlcnZpY2Vfcm9sZSI'));

  // --- SECTION 8: BACKEND AI HEALTH & SECURITY ---
  console.log('\n--- 8. Live Backend AI Health & Security Endpoints ---');
  const healthRes = await fetchWithNoCache('/api/health');
  it('GET /api/health returns HTTP 200 OK', healthRes.status === 200);

  let healthData = null;
  try {
    healthData = await healthRes.json();
  } catch (_) {}
  it('GET /api/health returns valid JSON with status "ok"', Boolean(healthData && healthData.status === 'ok'));

  // --- SECTION 9: BLOCKED SECRET FILES ---
  console.log('\n--- 9. Live Blocked Secret Files Verification ---');
  const blockedFiles = ['/.env', '/server.js', '/package.json', '/.git/config'];
  for (const secretFile of blockedFiles) {
    const blockedRes = await fetchWithNoCache(secretFile);
    it(`GET ${secretFile} is strictly blocked (HTTP ${blockedRes.status})`, blockedRes.status === 404 || blockedRes.status === 403);
  }

  // --- FINAL REPORT ---
  console.log('\n============================================================');
  console.log(`Live Production Verification: ${passCount} Passed, ${failCount} Failed.`);
  console.log('============================================================\n');

  if (failCount > 0) {
    process.exit(1);
  }
}

runProductionVerification().catch(err => {
  console.error('Fatal error during production verification:', err);
  process.exit(1);
});
