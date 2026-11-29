const fs = require('fs');

async function check() {
  const t = Date.now();
  try {
    const [htmlRes, swRes] = await Promise.all([
      fetch(`https://biobuddy-2wq3.onrender.com/?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`https://biobuddy-2wq3.onrender.com/sw.js?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } })
    ]);

    if (!htmlRes.ok || !swRes.ok) {
      console.log(`[HTTP Status] HTML: ${htmlRes.status}, sw.js: ${swRes.status}`);
      return false;
    }

    const html = await htmlRes.text();
    const sw = await swRes.text();

    const hasAppV23 = html.includes('js/app.js?v=2.3.0');
    const hasSwV210 = html.includes('sw.js?v=2.10.0');
    const hasCacheV6Html = html.includes('biobuddy-cache-v6');
    const hasCacheV6Sw = sw.includes("const CACHE_NAME = 'biobuddy-cache-v6';");
    const hasHiddenBtn = html.includes('id="authGoogleBtn" class="btn-google-auth btn-google-auth-lg" style="display: none;"');

    console.log(`[Status] hasAppV23: ${hasAppV23}, hasSwV210: ${hasSwV210}, hasCacheV6Html: ${hasCacheV6Html}, hasCacheV6Sw: ${hasCacheV6Sw}, hasHiddenBtn: ${hasHiddenBtn}`);

    return hasAppV23 && hasSwV210 && hasCacheV6Html && hasCacheV6Sw && hasHiddenBtn;
  } catch (err) {
    console.log('Fetch error:', err.message);
    return false;
  }
}

async function loop() {
  console.log('Polling Render production for deployment of commit 400f6df...');
  const maxAttempts = 40; // 40 * 10s = ~6.5 minutes
  for (let i = 1; i <= maxAttempts; i++) {
    console.log(`[Attempt ${i}/${maxAttempts}] Checking https://biobuddy-2wq3.onrender.com ...`);
    const deployed = await check();
    if (deployed) {
      console.log('\n======================================================');
      console.log('🎉 Render live deployment verified for commit 400f6df!');
      console.log('======================================================\n');
      process.exit(0);
    }
    await new Promise(r => setTimeout(r, 10000));
  }
  console.error('Timed out waiting for Render deployment of commit 400f6df');
  process.exit(1);
}

loop();
