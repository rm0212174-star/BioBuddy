/**
 * BioBuddy - Poll and Verify Render Production Deployment of PWA Commit 33068df
 * File: test/poll-pwa-deploy.js
 */

const targetCommit = '33068df';
const liveUrl = 'https://biobuddy-2wq3.onrender.com';

async function checkDeployment() {
  const t = Date.now();
  try {
    const [htmlRes, manifestRes, swRes, jsRes, cssRes] = await Promise.all([
      fetch(`${liveUrl}/?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`${liveUrl}/manifest.json?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`${liveUrl}/sw.js?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`${liveUrl}/js/app.js?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`${liveUrl}/css/style.css?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } })
    ]);

    if (!htmlRes.ok || !manifestRes.ok || !swRes.ok || !jsRes.ok || !cssRes.ok) {
      console.log(`[HTTP Status] HTML: ${htmlRes.status}, Manifest: ${manifestRes.status}, SW: ${swRes.status}`);
      return false;
    }

    const html = await htmlRes.text();
    const manifestText = await manifestRes.text();
    const sw = await swRes.text();
    const js = await jsRes.text();
    const css = await cssRes.text();

    const hasHtmlInstall = html.includes('id="sidebarInstallItem"') && html.includes('id="topbarInstallBtn"') && html.includes('id="offlineIndicator"');
    const hasManifestPwa = manifestText.includes('"id": "/"') && manifestText.includes('biobuddy-maskable-192.png');
    const hasSwPwa = sw.includes('biobuddy-maskable-192.png') && sw.includes('accounts.google.com');
    const hasJsPwa = js.includes('function initPwaManager()');
    const hasCssPwa = css.includes('.sidebar-install-btn') && css.includes('.offline-indicator');

    console.log(`[Status] HTML: ${hasHtmlInstall}, Manifest: ${hasManifestPwa}, SW: ${hasSwPwa}, JS: ${hasJsPwa}, CSS: ${hasCssPwa}`);

    return hasHtmlInstall && hasManifestPwa && hasSwPwa && hasJsPwa && hasCssPwa;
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
