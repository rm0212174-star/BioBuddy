const fs = require('fs');

const PROD_URL = 'https://biobuddy-2wq3.onrender.com';
const MAX_WAIT_MS = 10 * 60 * 1000;
const POLL_INTERVAL_MS = 8000;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function pollDeployment() {
  console.log(`\n⏳ Polling Render deployment at ${PROD_URL} for commit 84397db...`);
  const startTime = Date.now();

  while (Date.now() - startTime < MAX_WAIT_MS) {
    try {
      // 1. Check /api/profile/avatar POST (returns 401 when new server.js is live)
      const resApi = await fetch(`${PROD_URL}/api/profile/avatar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const apiStatus = resApi.status;
      const apiJson = await resApi.json().catch(() => null);
      const isNewApiLive = (apiStatus === 401 && apiJson && apiJson.error === 'UNAUTHENTICATED');

      // 2. Check /js/admin-dashboard.js for test_accounts
      const resJs = await fetch(`${PROD_URL}/js/admin-dashboard.js?nocache=${Date.now()}`);
      const jsText = await resJs.text();
      const isNewJsLive = jsText.includes('test_accounts') && jsText.includes('admin-avatar-initials');

      // 3. Check /js/auth-supabase.js for uploadAvatar
      const resAuth = await fetch(`${PROD_URL}/js/auth-supabase.js?nocache=${Date.now()}`);
      const authText = await resAuth.text();
      const isNewAuthLive = authText.includes('uploadAvatar(dataUrl)');

      const elapsed = Math.round((Date.now() - startTime) / 1000);
      console.log(`[${elapsed}s] /api/profile/avatar live: ${isNewApiLive} (HTTP ${apiStatus}), admin-dashboard.js live: ${isNewJsLive}, auth-supabase.js live: ${isNewAuthLive}`);

      if (isNewApiLive && isNewJsLive && isNewAuthLive) {
        console.log('\n🚀 NEW DEPLOYMENT (commit 84397db) FULLY LIVE ON PRODUCTION!');
        return true;
      }
    } catch (e) {
      console.log('  Network check error:', e.message);
    }
    await sleep(POLL_INTERVAL_MS);
  }

  throw new Error('Timed out waiting for Render deployment to complete.');
}

pollDeployment().then(() => {
  process.exit(0);
}).catch(err => {
  console.error('\n❌ Deployment poll failed:', err);
  process.exit(1);
});
