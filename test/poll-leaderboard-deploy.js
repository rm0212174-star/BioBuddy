async function check() {
  const url = `https://biobuddy-2wq3.onrender.com/api/quiz/leaderboard?t=${Date.now()}`;
  try {
    const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache' } });
    if (!res.ok) {
      console.log(`HTTP ${res.status}`);
      return false;
    }
    const data = await res.json();
    if (data && Array.isArray(data.leaderboard)) {
      const names = data.leaderboard.map(e => e.displayName);
      console.log('Current quiz leaderboard entries on Render:', names);
      const hasDeveloper = names.includes('Developer');
      const hasAnanya = names.includes('Dr. Ananya Sharma');
      const hasMock = names.includes('Fast Perfect');
      if (hasDeveloper && hasAnanya && !hasMock) {
        return true;
      }
    }
    return false;
  } catch (err) {
    console.log('Fetch error:', err.message);
    return false;
  }
}

async function loop() {
  console.log('Polling Render production for deployment of commit 3b47b1a...');
  for (let i = 1; i <= 40; i++) {
    console.log(`[Attempt ${i}/40] Checking Render live quiz leaderboard...`);
    const deployed = await check();
    if (deployed) {
      console.log('🎉 Live Render has deployed commit 3b47b1a!');
      process.exit(0);
    }
    await new Promise(r => setTimeout(r, 8000));
  }
  console.error('Timed out waiting for Render deploy');
  process.exit(1);
}

loop();
