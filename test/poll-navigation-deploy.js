const https = require('https');

const URL = 'https://biobuddy-2wq3.onrender.com/';
const TARGET_VERSION = 'v=3.9.2';
const MAX_ATTEMPTS = 60;
const DELAY_MS = 6000;

function fetchIndex() {
  return new Promise((resolve, reject) => {
    https.get(URL, { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function main() {
  console.log(`Polling ${URL} for target version ${TARGET_VERSION}...`);
  for (let i = 1; i <= MAX_ATTEMPTS; i++) {
    try {
      const html = await fetchIndex();
      if (html.includes(TARGET_VERSION) && html.includes('biobuddy-cache-v17')) {
        console.log(`\n🎉 NEW VERSION DEPLOYED! (Attempt ${i})`);
        console.log(`Verified ${TARGET_VERSION} and biobuddy-cache-v17 live on Render.`);
        process.exit(0);
      }
      process.stdout.write(`Attempt ${i}/${MAX_ATTEMPTS}: not yet updated...\r`);
    } catch (err) {
      process.stdout.write(`Attempt ${i}/${MAX_ATTEMPTS}: error (${err.message})...\r`);
    }
    await sleep(DELAY_MS);
  }
  console.error('\nDeployment poll timed out after 6 minutes.');
  process.exit(1);
}

main();
