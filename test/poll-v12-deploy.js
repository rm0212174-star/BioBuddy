/**
 * Poll Render Production until commit 5700c42 is deployed and live
 */
const https = require('node:https');

async function checkDeployment() {
  const ts = Date.now();
  const indexUrl = `https://biobuddy-2wq3.onrender.com/?_nocache=${ts}`;
  const swUrl = `https://biobuddy-2wq3.onrender.com/sw.js?_nocache=${ts}`;
  const appJsUrl = `https://biobuddy-2wq3.onrender.com/js/app.js?_nocache=${ts}`;
  const seqJsUrl = `https://biobuddy-2wq3.onrender.com/js/sequence-lab.js?_nocache=${ts}`;

  try {
    const [indexRes, swRes, appJsRes, seqJsRes] = await Promise.all([
      fetch(indexUrl, { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } }),
      fetch(swUrl, { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } }),
      fetch(appJsUrl, { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } }),
      fetch(seqJsUrl, { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } })
    ]);

    if (!indexRes.ok || !swRes.ok || !appJsRes.ok || !seqJsRes.ok) {
      console.log(`[Status] index=${indexRes.status}, sw=${swRes.status}, app=${appJsRes.status}, seq=${seqJsRes.status}`);
      return false;
    }

    const indexHtml = await indexRes.text();
    const swText = await swRes.text();
    const appJsText = await appJsRes.text();
    const seqJsText = await seqJsRes.text();

    const hasCacheV12 = swText.includes('biobuddy-cache-v12');
    const hasV260 = indexHtml.includes('js/sequence-lab.js?v=2.6.0');
    const hasGetEngine = appJsText.includes('function getSequenceLabEngine()');
    const hasProtoAliases = seqJsText.includes('SequenceLabEngine.prototype.submitBlast');

    console.log(`[Markers] Cache-v12: ${hasCacheV12} | HTML v=2.6.0: ${hasV260} | App.js getEngine: ${hasGetEngine} | Seq.js proto: ${hasProtoAliases}`);

    return hasCacheV12 && hasV260 && hasGetEngine && hasProtoAliases;
  } catch (err) {
    console.log('[Error checking deployment]:', err.message);
    return false;
  }
}

async function run() {
  console.log('🚀 Monitoring Render production for commit 5700c42...');
  console.log('Target: https://biobuddy-2wq3.onrender.com');

  for (let attempt = 1; attempt <= 45; attempt++) {
    console.log(`\n[Attempt ${attempt}/45 - ${new Date().toLocaleTimeString()}] Polling Render...`);
    const isDeployed = await checkDeployment();
    if (isDeployed) {
      console.log('\n🎉 SUCCESS: Render production is LIVE with commit 5700c42 and Cache v12!');
      process.exit(0);
    }
    await new Promise(r => setTimeout(r, 6000));
  }

  console.error('\n❌ Timed out waiting for Render deployment to go live.');
  process.exit(1);
}

run();
