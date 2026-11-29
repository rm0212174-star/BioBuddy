const https = require('https');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const MAX_ATTEMPTS = 60;
const DELAY_MS = 5000;

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    }).on('error', reject);
  });
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function poll() {
  console.log(`⏳ Polling Render live deployment at ${LIVE_URL}...`);
  for (let i = 1; i <= MAX_ATTEMPTS; i++) {
    try {
      const res = await fetchUrl(`${LIVE_URL}/index.html`);
      if (res.status === 200 && res.data.includes('24 Subject Modules')) {
        console.log(`\n🎉 New deployment is LIVE! "24 Subject Modules" detected on production.`);
        return true;
      }
      console.log(`[Attempt ${i}/${MAX_ATTEMPTS}] Waiting for new build deployment...`);
    } catch (e) {
      console.log(`[Attempt ${i}/${MAX_ATTEMPTS}] Error connecting: ${e.message}`);
    }
    await sleep(DELAY_MS);
  }
  throw new Error('Timeout waiting for deployment');
}

poll().then(() => process.exit(0)).catch(e => {
  console.error(e);
  process.exit(1);
});
