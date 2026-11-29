const https = require('https');

async function check() {
  const url = `https://biobuddy-2wq3.onrender.com/js/auth-supabase.js?t=${Date.now()}`;
  try {
    const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache, no-store' } });
    if (!res.ok) return false;
    const text = await res.text();
    return text.includes('fetchServerLeaderboard');
  } catch (err) {
    return false;
  }
}

async function loop() {
  console.log('Polling Render production for deployment of commit 380015f...');
  for (let i = 1; i <= 30; i++) {
    process.stdout.write(`[Attempt ${i}/30] Checking live JS assets on Render... `);
    const deployed = await check();
    if (deployed) {
      console.log('✅ LIVE! Commit 380015f is deployed to Render!');
      process.exit(0);
    }
    console.log('Building...');
    await new Promise(r => setTimeout(r, 6000));
  }
  console.error('Timed out waiting for Render deploy');
  process.exit(1);
}

loop();
