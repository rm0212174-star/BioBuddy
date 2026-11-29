/**
 * Poll Render Production until commit 8eda855 is deployed and live
 */
const https = require('node:https');

async function checkDeployment() {
  const ts = Date.now();
  // Check index.html for the new % Identity table column
  const indexUrl = `https://biobuddy-2wq3.onrender.com/?_nocache=${ts}`;
  const jsUrl = `https://biobuddy-2wq3.onrender.com/js/sequence-lab.js?_nocache=${ts}`;
  const appJsUrl = `https://biobuddy-2wq3.onrender.com/js/app.js?_nocache=${ts}`;

  try {
    const [indexRes, jsRes, appJsRes] = await Promise.all([
      fetch(indexUrl, { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } }),
      fetch(jsUrl, { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } }),
      fetch(appJsUrl, { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } })
    ]);

    if (!indexRes.ok || !jsRes.ok || !appJsRes.ok) {
      console.log(`[Status] Responses: index=${indexRes.status}, js=${jsRes.status}, app=${appJsRes.status}`);
      return false;
    }

    const indexHtml = await indexRes.text();
    const jsText = await jsRes.text();
    const appJsText = await appJsRes.text();

    const hasIdentityHeader = indexHtml.includes('<th>% Identity</th>');
    const hasSubmitBlastAlias = jsText.includes('async submitBlast(sequence, program');
    const hasProteinMetric = appJsText.includes("N/A (Protein)");

    console.log(`[Markers] Index % Identity: ${hasIdentityHeader} | JS submitBlast alias: ${hasSubmitBlastAlias} | App.js Protein Metric: ${hasProteinMetric}`);

    return hasIdentityHeader && hasSubmitBlastAlias && hasProteinMetric;
  } catch (err) {
    console.log('[Error checking deployment]:', err.message);
    return false;
  }
}

async function run() {
  console.log('🚀 Monitoring Render production for commit 8eda855...');
  console.log('Target: https://biobuddy-2wq3.onrender.com');

  for (let attempt = 1; attempt <= 45; attempt++) {
    console.log(`\n[Attempt ${attempt}/45 - ${new Date().toLocaleTimeString()}] Polling Render...`);
    const isDeployed = await checkDeployment();
    if (isDeployed) {
      console.log('\n🎉 SUCCESS: Render production is LIVE with commit 8eda855!');
      process.exit(0);
    }
    await new Promise(r => setTimeout(r, 6000));
  }

  console.error('\n❌ Timed out waiting for Render deployment to go live.');
  process.exit(1);
}

run();
