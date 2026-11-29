const https = require('https');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const TARGET_VERSION = 'v=3.6.0';
const TARGET_CACHE = 'biobuddy-cache-v13';
const MAX_ATTEMPTS = 60;
const DELAY_MS = 6000;

function fetchLive() {
  return new Promise((resolve) => {
    https.get(`${LIVE_URL}/?nocache=${Date.now()}`, (res) => {
      let body = '';
      res.on('data', chunk => { body += chunk; });
      res.on('end', () => {
        const etag = res.headers['etag'];
        const hasVersion = body.includes(TARGET_VERSION);
        const hasCache = body.includes(TARGET_CACHE);
        resolve({
          statusCode: res.statusCode,
          etag,
          hasVersion,
          hasCache,
          headers: res.headers
        });
      });
    }).on('error', (err) => {
      resolve({ error: err.message });
    });
  });
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  console.log(`Polling ${LIVE_URL} for deployment containing ${TARGET_VERSION} and ${TARGET_CACHE}...`);
  for (let i = 1; i <= MAX_ATTEMPTS; i++) {
    const res = await fetchLive();
    if (res.error) {
      console.log(`[Attempt ${i}/${MAX_ATTEMPTS}] Connection error: ${res.error}`);
    } else if (res.hasVersion && res.hasCache) {
      console.log(`\n🎉 NEW DEPLOYMENT DETECTED ON PRODUCTION (Attempt ${i})!`);
      console.log(`Status: ${res.statusCode}`);
      console.log(`ETag Header: ${res.etag || 'None'}`);
      console.log(`Cache-Control: ${res.headers['cache-control']}`);
      console.log(`Target version (${TARGET_VERSION}): FOUND`);
      console.log(`Target cache name (${TARGET_CACHE}): FOUND`);
      process.exit(0);
    } else {
      console.log(`[Attempt ${i}/${MAX_ATTEMPTS}] Waiting for Render deployment... (Version: ${res.hasVersion}, Cache: ${res.hasCache}, Status: ${res.statusCode})`);
    }
    await sleep(DELAY_MS);
  }
  console.error('\n❌ Timed out waiting for Render deployment.');
  process.exit(1);
}

main();
