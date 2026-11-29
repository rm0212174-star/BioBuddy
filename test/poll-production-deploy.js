/**
 * poll-production-deploy.js
 * Polls Render live production until commit c59ac56 is live
 * (detected when /api/leaderboard returns total: 0 and leaderboard: [])
 */

const https = require('https');

async function checkLeaderboard() {
  const url = `https://biobuddy-2wq3.onrender.com/api/leaderboard?t=${Date.now()}`;
  try {
    const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache' } });
    if (!res.ok) {
      console.log(`[POLL] HTTP status: ${res.status}`);
      return false;
    }
    const data = await res.json();
    console.log(`[POLL] Leaderboard entries: ${data.leaderboard ? data.leaderboard.length : 'unknown'}, total: ${data.total}`);
    // Prior deployment had 4 entries with scores; new deployment has 0 entries with 0 points
    if (data.ok && Array.isArray(data.leaderboard) && data.leaderboard.length === 0) {
      return true;
    }
    return false;
  } catch (err) {
    console.log(`[POLL] Error: ${err.message}`);
    return false;
  }
}

async function loop() {
  console.log('Polling Render production for deployment of commit c59ac56...');
  for (let i = 1; i <= 30; i++) {
    console.log(`[Attempt ${i}/30] Checking https://biobuddy-2wq3.onrender.com/api/leaderboard ...`);
    const deployed = await checkLeaderboard();
    if (deployed) {
      console.log('🎉 Live Render has deployed commit c59ac56! Leaderboard points reset confirmed live.');
      process.exit(0);
    }
    await new Promise(r => setTimeout(r, 6000));
  }
  console.error('Timed out waiting for Render deploy');
  process.exit(1);
}

loop();
