const https = require('https');

async function checkDeploy() {
  const t = Date.now();
  const indexUrl = `https://biobuddy-2wq3.onrender.com/?t=${t}`;
  const scriptUrl = `https://biobuddy-2wq3.onrender.com/js/scientific-renderer.js?v=2.9.0&t=${t}`;

  try {
    const resIndex = await fetch(indexUrl, { headers: { 'Cache-Control': 'no-cache, no-store' } });
    if (!resIndex.ok) {
      console.log(`Index HTTP ${resIndex.status}`);
      return false;
    }
    const html = await resIndex.text();
    const hasV290 = html.includes('js/scientific-renderer.js?v=2.9.0');

    const resScript = await fetch(scriptUrl, { headers: { 'Cache-Control': 'no-cache, no-store' } });
    if (!resScript.ok) {
      console.log(`Script HTTP ${resScript.status}`);
      return false;
    }
    const script = await resScript.text();
    const hasNormalization = script.includes('normalizeDnaBaseNotation');

    console.log(`Live index has v2.9.0 script tag: ${hasV290}`);
    console.log(`Live scientific-renderer has normalizeDnaBaseNotation: ${hasNormalization}`);

    return hasV290 && hasNormalization;
  } catch (err) {
    console.log(`Fetch error: ${err.message}`);
    return false;
  }
}

async function loop() {
  console.log('Polling Render production for deployment of commit be6763a (v2.9.0 DNA rendering)...');
  for (let attempt = 1; attempt <= 45; attempt++) {
    console.log(`\n[Attempt ${attempt}/45] Checking https://biobuddy-2wq3.onrender.com ...`);
    const deployed = await checkDeploy();
    if (deployed) {
      console.log('\n🎉 Live Render has successfully deployed commit be6763a!');
      process.exit(0);
    }
    await new Promise(r => setTimeout(r, 8000));
  }
  console.error('\n❌ Timed out waiting for Render deploy');
  process.exit(1);
}

loop();
