const https = require('https');

async function checkDeployment() {
  const url = `https://biobuddy-2wq3.onrender.com/css/study-material.css?t=${Date.now()}`;
  try {
    const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache' } });
    if (res.status === 200) {
      const text = await res.text();
      if (text.includes('sm-subject-page') && text.includes('sm-unit-box')) {
        return true;
      }
    }
    return false;
  } catch (err) {
    console.log(`[POLL] Error: ${err.message}`);
    return false;
  }
}

async function loop() {
  console.log('Polling Render production for deployment of commit 6e6ac76 (Subject Pages & Sidebar Position)...');
  const maxAttempts = 50;
  for (let i = 1; i <= maxAttempts; i++) {
    console.log(`[Attempt ${i}/${maxAttempts}] Checking Render production...`);
    const deployed = await checkDeployment();
    if (deployed) {
      console.log('\n🚀 CONFIRMED: Render production deployment is LIVE with commit 6e6ac76!');
      process.exit(0);
    }
    await new Promise(r => setTimeout(r, 10000));
  }
  console.error('\n❌ Timed out waiting for Render deployment.');
  process.exit(1);
}

loop();
