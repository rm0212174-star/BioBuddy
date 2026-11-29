/**
 * BioBuddy - Direct Live Render Inspection
 * Fetches and prints actual content from https://biobuddy-2wq3.onrender.com
 */

async function inspectLive() {
  const t = Date.now();
  console.log('======================================================');
  console.log('LIVE RENDER PRODUCTION PWA VERIFICATION');
  console.log('Target: https://biobuddy-2wq3.onrender.com');
  console.log('Timestamp:', new Date().toISOString());
  console.log('======================================================\n');

  // 1. Live manifest.json
  console.log('--- 1. Live manifest.json Content ---');
  const mRes = await fetch(`https://biobuddy-2wq3.onrender.com/manifest.json?_t=${t}`, {
    headers: { 'Cache-Control': 'no-cache' }
  });
  console.log(`HTTP Status: ${mRes.status}`);
  const mText = await mRes.text();
  console.log(mText);

  // 2. Live sw.js
  console.log('\n--- 2. Live sw.js Content ---');
  const swRes = await fetch(`https://biobuddy-2wq3.onrender.com/sw.js?_t=${t}`, {
    headers: { 'Cache-Control': 'no-cache' }
  });
  console.log(`HTTP Status: ${swRes.status}`);
  const swText = await swRes.text();
  console.log('Includes maskable icons in urlsToCache:', swText.includes('/assets/icons/biobuddy-maskable-192.png'));
  console.log('Includes accounts.google.com bypass:', swText.includes('accounts.google.com'));
  console.log('Includes supabase.co bypass:', swText.includes('supabase.co'));
  console.log('\nFirst 25 lines of live sw.js:\n' + swText.split('\n').slice(0, 25).join('\n'));

  // 3. Live icons
  console.log('\n--- 3. Live Icons Over HTTPS ---');
  const icons = [
    '/assets/icons/biobuddy-icon-192.png',
    '/assets/icons/biobuddy-icon-512.png',
    '/assets/icons/biobuddy-maskable-192.png',
    '/assets/icons/biobuddy-maskable-512.png',
    '/assets/icons/apple-touch-icon.png'
  ];
  for (const ic of icons) {
    const res = await fetch(`https://biobuddy-2wq3.onrender.com${ic}?_t=${t}`, {
      headers: { 'Cache-Control': 'no-cache' }
    });
    const buf = await res.arrayBuffer();
    console.log(`${ic} -> HTTP ${res.status} | Content-Type: ${res.headers.get('content-type')} | Size: ${buf.byteLength} bytes`);
  }

  // 4. Live index.html
  console.log('\n--- 4. Live index.html PWA Elements ---');
  const hRes = await fetch(`https://biobuddy-2wq3.onrender.com/?_t=${t}`, {
    headers: { 'Cache-Control': 'no-cache' }
  });
  console.log(`HTTP Status: ${hRes.status}`);
  const hText = await hRes.text();
  console.log('Has <link rel="manifest" href="manifest.json">:', hText.includes('<link rel="manifest" href="manifest.json">'));
  console.log('Has #sidebarInstallItem:', hText.includes('id="sidebarInstallItem"'));
  console.log('Has #sidebarInstallBtn:', hText.includes('id="sidebarInstallBtn"'));
  console.log('Has #topbarInstallBtn:', hText.includes('id="topbarInstallBtn"'));
  console.log('Has #offlineIndicator:', hText.includes('id="offlineIndicator"'));
  console.log('Has #iosInstallModal:', hText.includes('id="iosInstallModal"'));

  // 5. Live js/app.js
  console.log('\n--- 5. Live js/app.js PWA Controller ---');
  const jRes = await fetch(`https://biobuddy-2wq3.onrender.com/js/app.js?_t=${t}`, {
    headers: { 'Cache-Control': 'no-cache' }
  });
  console.log(`HTTP Status: ${jRes.status}`);
  const jText = await jRes.text();
  console.log('Has initPwaManager():', jText.includes('function initPwaManager()'));
  console.log('Has beforeinstallprompt listener:', jText.includes("'beforeinstallprompt'"));
  console.log('Has appinstalled listener:', jText.includes("'appinstalled'"));
  console.log('Has window.BioBuddyPwa API:', jText.includes('window.BioBuddyPwa = {'));

  // 6. Live css/style.css
  console.log('\n--- 6. Live css/style.css PWA Styles ---');
  const cRes = await fetch(`https://biobuddy-2wq3.onrender.com/css/style.css?_t=${t}`, {
    headers: { 'Cache-Control': 'no-cache' }
  });
  console.log(`HTTP Status: ${cRes.status}`);
  const cText = await cRes.text();
  console.log('Has .sidebar-install-btn styles:', cText.includes('.sidebar-install-btn'));
  console.log('Has .topbar-install-btn styles:', cText.includes('.topbar-install-btn'));
  console.log('Has .offline-indicator styles:', cText.includes('.offline-indicator'));
  console.log('Has .ios-install-modal-card styles:', cText.includes('.ios-install-modal-card'));
}

inspectLive().catch(console.error);
