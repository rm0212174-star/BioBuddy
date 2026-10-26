const https = require('https');

async function checkDeploy() {
  const t = Date.now();
  const scriptUrl = `https://biobuddy-2wq3.onrender.com/js/scientific-renderer.js?t=${t}`;

  try {
    const resScript = await fetch(scriptUrl, { headers: { 'Cache-Control': 'no-cache, no-store' } });
    if (!resScript.ok) {
      console.log(`Script HTTP ${resScript.status}`);
      return false;
    }
    const script = await resScript.text();
    const hasPrimeNormalization = script.includes('DNA/RNA Directionality & Prime Notation Standardization');
    const hasBalancedFractions = script.includes('extractBalancedBraces');

    console.log(`Live scientific-renderer has Prime Normalization: ${hasPrimeNormalization}`);
    console.log(`Live scientific-renderer has Balanced Fractions: ${hasBalancedFractions}`);

    return hasPrimeNormalization && hasBalancedFractions;
  } catch (err) {
    console.log(`Fetch error: ${err.message}`);
    return false;
  }
}

async function loop() {
  console.log('Polling Render production for deployment of commit f8aa016 (balanced fractions & operators)...');
  for (let attempt = 1; attempt <= 60; attempt++) {
    console.log(`\n[Attempt ${attempt}/60] Checking https://biobuddy-2wq3.onrender.com ...`);
    const deployed = await checkDeploy();
    if (deployed) {
      console.log('\n🎉 Live Render has successfully deployed commit f8aa016!');
      process.exit(0);
    }
    await new Promise(r => setTimeout(r, 10000));
  }
  console.error('\n❌ Timed out waiting for Render deploy');
  process.exit(1);
}

loop();
