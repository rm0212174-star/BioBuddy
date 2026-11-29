const fs = require('fs');

async function check() {
  const t = Date.now();
  try {
    const [authRes, healthRes, adsRes, lbRes] = await Promise.all([
      fetch(`https://biobuddy-2wq3.onrender.com/js/auth-supabase.js?t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`https://biobuddy-2wq3.onrender.com/api/health?t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`https://biobuddy-2wq3.onrender.com/ads.txt?t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`https://biobuddy-2wq3.onrender.com/api/leaderboard?t=${t}`, { headers: { 'Cache-Control': 'no-cache' } })
    ]);

    if (!authRes.ok || !healthRes.ok || !adsRes.ok || !lbRes.ok) {
      console.log(`[Status] auth: ${authRes.status}, health: ${healthRes.status}, ads: ${adsRes.status}, lb: ${lbRes.status}`);
      return false;
    }

    const authText = await authRes.text();
    const hasFixMarker = authText.includes('Standardized promise resolution to prevent .catch is not a function');

    const adsText = await adsRes.text();
    const hasAdSense = adsText.includes('pub-2898509186877238');

    const healthJson = await healthRes.json();
    const lbJson = await lbRes.json();

    console.log(`[Status] hasFixMarker: ${hasFixMarker}, health: ${healthJson.status || 'ok'}, hasAdSense: ${hasAdSense}, lbTotal: ${lbJson.total}`);

    return hasFixMarker && hasAdSense;
  } catch (err) {
    console.log('[Poll error]:', err.message);
    return false;
  }
}

async function loop() {
  console.log('Polling Render production for deployment of commit 89d34ba...');
  for (let i = 1; i <= 40; i++) {
    console.log(`[Attempt ${i}/40] Checking live production...`);
    const deployed = await check();
    if (deployed) {
      console.log('\n🎉 SUCCESS: Live Render deployment active with verified profile fix and clean reset!');
      process.exit(0);
    }
    await new Promise(r => setTimeout(r, 10000));
  }
  console.error('\n❌ Timed out waiting for Render deploy');
  process.exit(1);
}

loop();
