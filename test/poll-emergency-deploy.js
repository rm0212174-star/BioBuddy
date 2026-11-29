const https = require('https');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const MAX_ATTEMPTS = 60; // 5 minutes
const DELAY_MS = 5000;

function fetchUrl(url, options = {}) {
  return new Promise((resolve, reject) => {
    https.get(url, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: data
        });
      });
    }).on('error', reject);
  });
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function pollDeployment() {
  console.log(`\n⏳ Polling Render live deployment at ${LIVE_URL}...`);

  for (let i = 1; i <= MAX_ATTEMPTS; i++) {
    try {
      // Check /api/leaderboard - this is a newly added endpoint in this commit
      const res = await fetchUrl(`${LIVE_URL}/api/leaderboard?limit=5`);
      console.log(`[Attempt ${i}/${MAX_ATTEMPTS}] GET /api/leaderboard -> HTTP ${res.statusCode}`);
      if (res.statusCode === 200) {
        try {
          const json = JSON.parse(res.body);
          if (json.ok && Array.isArray(json.leaderboard)) {
            console.log(`\n🎉 New deployment is LIVE! /api/leaderboard returned HTTP 200 with ${json.leaderboard.length} scholars.`);
            return true;
          }
        } catch (_) {}
      }
    } catch (err) {
      console.log(`[Attempt ${i}/${MAX_ATTEMPTS}] Error connecting: ${err.message}`);
    }
    await sleep(DELAY_MS);
  }

  throw new Error('Deployment polling timed out after 5 minutes.');
}

pollDeployment().then(() => {
  process.exit(0);
}).catch(err => {
  console.error('Polling failed:', err);
  process.exit(1);
});
