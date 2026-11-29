const fs = require('fs');

async function check() {
  const url = `https://biobuddy-2wq3.onrender.com/?t=${Date.now()}`;
  try {
    const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache' } });
    if (!res.ok) {
      console.log(`HTTP ${res.status}`);
      return false;
    }
    const html = await res.text();
    const hasBadge = html.includes('academic-badge');
    const has22Inst = html.includes('22 Instruments');
    const hasFooter = html.includes('footer-brand-note');
    console.log(`Badge present: ${hasBadge}, '22 Instruments' present: ${has22Inst}, Footer present: ${hasFooter}`);
    return has22Inst && !hasBadge && !hasFooter;
  } catch (err) {
    console.log('Fetch error:', err.message);
    return false;
  }
}

async function loop() {
  console.log('Polling Render production for deployment of commit 6a6a063...');
  for (let i = 1; i <= 36; i++) {
    console.log(`[Attempt ${i}/36] Checking https://biobuddy-2wq3.onrender.com ...`);
    const deployed = await check();
    if (deployed) {
      console.log('🎉 Live Render has deployed commit 6a6a063!');
      process.exit(0);
    }
    await new Promise(r => setTimeout(r, 10000));
  }
  console.error('Timed out waiting for Render deploy');
  process.exit(1);
}

loop();
