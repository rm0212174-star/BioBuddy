/**
 * BioBuddy - Poll and Verify Render Production Deployment of Android PWA Commit 653a0f8
 * File: test/poll-android-pwa-deploy.js
 */

const targetCommit = '653a0f8';
const liveUrl = 'https://biobuddy-2wq3.onrender.com';

async function checkDeployment() {
  const t = Date.now();
  try {
    const [htmlRes, manifestRes, jsRes, cssRes, healthRes] = await Promise.all([
      fetch(`${liveUrl}/?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`${liveUrl}/manifest.json?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`${liveUrl}/js/app.js?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`${liveUrl}/css/style.css?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`${liveUrl}/api/health?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } })
    ]);

    if (!htmlRes.ok || !manifestRes.ok || !jsRes.ok || !cssRes.ok || !healthRes.ok) {
      console.log(`[HTTP Status] HTML: ${htmlRes.status}, Manifest: ${manifestRes.status}, JS: ${jsRes.status}`);
      return false;
    }

    const html = await htmlRes.text();
    const manifestText = await manifestRes.text();
    const js = await jsRes.text();
    const css = await cssRes.text();
    const health = await healthRes.json();

    const hasEarlyPrompt = html.includes('window.__biobuddy_deferred_prompt');
    const hasAndroidModal = html.includes('id="androidInstallModal"');
    const hasRootManifest = manifestText.includes('"/assets/icons/biobuddy-icon-192.png"');
    const hasJsAndroid = js.includes('androidInstallModal') && js.includes('openAndroidModal');
    const hasCssBtn30 = css.includes('width: 30px !important');

    console.log(`[Features] earlyPrompt: ${hasEarlyPrompt}, androidModal: ${hasAndroidModal}, rootManifest: ${hasRootManifest}, jsAndroid: ${hasJsAndroid}, cssBtn30: ${hasCssBtn30}, health: ${health.status}`);

    return hasEarlyPrompt && hasAndroidModal && hasRootManifest && hasJsAndroid && hasCssBtn30;
  } catch (err) {
    console.log('Fetch error:', err.message);
    return false;
  }
}

async function loop() {
  console.log(`Polling Render production for deployment of commit ${targetCommit}...`);
  const maxAttempts = 40; // 40 * 10s = ~6.5 minutes
  for (let i = 1; i <= maxAttempts; i++) {
    console.log(`[Attempt ${i}/${maxAttempts}] Checking ${liveUrl} ...`);
    const deployed = await checkDeployment();
    if (deployed) {
      console.log('\n======================================================');
      console.log(`🎉 Render live deployment verified for commit ${targetCommit}!`);
      console.log('======================================================\n');
      process.exit(0);
    }
    await new Promise(r => setTimeout(r, 10000));
  }
  console.error(`Timed out waiting for Render deployment of commit ${targetCommit}`);
  process.exit(1);
}

loop();
