const https = require('https');

const TARGET_URL = 'https://biobuddy-2wq3.onrender.com/resources';
const MAX_ATTEMPTS = 120; // 10 minutes max
const INTERVAL_MS = 5000;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function fetchHtml(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data, headers: res.headers }));
    }).on('error', reject);
  });
}

async function poll() {
  console.log('--- Polling Render for Deep Educational Content Deployment ---');
  console.log(`Target: ${TARGET_URL}`);

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const res = await fetchHtml(TARGET_URL);
      const isUpdated = res.body.includes('MODULE 11 &bull; COMPUTATIONAL TOOLS MANUAL') && res.body.includes('Homo_sapiens_TP53_exon7_partial');
      const timestamp = new Date().toISOString();

      if (isUpdated) {
        console.log(`\n🎉 [${timestamp}] DEPLOYMENT DETECTED LIVE ON RENDER (Attempt ${attempt})!`);
        console.log('Verified: Module 11 Computational Tools Manual and authentic worked outputs live on production.');
        return true;
      } else {
        process.stdout.write(`[Attempt ${attempt}/${MAX_ATTEMPTS}] Still waiting for Render build to deploy... (${res.status})\r`);
      }
    } catch (err) {
      console.log(`\n[Attempt ${attempt}] Request error: ${err.message}`);
    }
    await sleep(INTERVAL_MS);
  }

  throw new Error('Timed out waiting for Render deployment.');
}

poll().then(() => process.exit(0)).catch(err => {
  console.error('\n❌ Polling failed:', err);
  process.exit(1);
});
