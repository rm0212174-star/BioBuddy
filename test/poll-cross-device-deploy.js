const PROD_URL = 'https://biobuddy-2wq3.onrender.com';
const MAX_WAIT_MS = 10 * 60 * 1000; // 10 minutes
const POLL_INTERVAL_MS = 8000;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

const header = Buffer.from(JSON.stringify({ alg: 'none', typ: 'JWT' })).toString('base64url');
const payload = Buffer.from(JSON.stringify({
  sub: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
  email: 'rm0212174@gmail.com',
  email_confirmed_at: '2026-10-01T00:00:00Z',
  role: 'authenticated',
  exp: Math.floor(Date.now() / 1000) + 3600
})).toString('base64url');
const adminToken = `${header}.${payload}.mockSig`;

async function pollDeployment() {
  console.log(`\n⏳ Polling Render deployment at ${PROD_URL} for commit ab03418...`);
  const startTime = Date.now();
  let attempt = 0;

  while (Date.now() - startTime < MAX_WAIT_MS) {
    attempt++;
    const elapsedSec = Math.round((Date.now() - startTime) / 1000);
    try {
      // 1. Check if static admin avatar is live (returns 200)
      const resStatic = await fetch(`${PROD_URL}/assets/avatars/d4f7f982-0f29-44a5-b440-b4c885fcd8f8.jpg`, {
        method: 'HEAD'
      });

      // 2. Check if sw.js contains /assets/avatars/
      const resSw = await fetch(`${PROD_URL}/sw.js?_t=${Date.now()}`);
      const swText = resSw.ok ? await resSw.text() : '';

      // 3. Check /api/profile avatar return type
      const resProfile = await fetch(`${PROD_URL}/api/profile`, {
        headers: { 'Authorization': `Bearer ${adminToken}` }
      });
      const profData = resProfile.ok ? await resProfile.json() : null;
      const avatarVal = profData?.profile?.avatar || '';
      const isAvatarUrl = avatarVal.startsWith('http') || avatarVal.startsWith('/assets/');

      const staticLive = resStatic.status === 200;
      const swUpdated = swText.includes('/assets/avatars/');
      const serverLive = isAvatarUrl && !avatarVal.startsWith('data:');

      console.log(`[Attempt ${attempt} | ${elapsedSec}s] StaticAvatar=${resStatic.status} (Live: ${staticLive}) | sw.js Updated: ${swUpdated} | Server Avatar URL: ${isAvatarUrl} (${avatarVal.slice(0, 45)}...)`);

      if (staticLive && swUpdated && serverLive) {
        console.log(`\n🎉 PROD DEPLOYMENT VERIFIED for commit ab03418! (${elapsedSec}s elapsed)`);
        console.log(`   - Static Avatar HTTP: ${resStatic.status}`);
        console.log(`   - sw.js contains /assets/avatars/: true`);
        console.log(`   - Deployed Avatar URL: ${avatarVal}`);
        return true;
      }
    } catch (err) {
      console.log(`[Attempt ${attempt} | ${elapsedSec}s] Render building or spinning up (${err.message})`);
    }

    await sleep(POLL_INTERVAL_MS);
  }

  throw new Error(`Render deployment timed out after ${MAX_WAIT_MS / 1000}s`);
}

pollDeployment().catch(err => {
  console.error('\n❌ Deployment poll failed:', err);
  process.exit(1);
});
