const https = require('node:https');

const PROD_URL = 'https://biobuddy-2wq3.onrender.com';

function fetchUrl(path) {
  return new Promise((resolve) => {
    https.get(`${PROD_URL}${path}`, { timeout: 10000 }, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    }).on('error', (err) => resolve({ status: 0, error: err.message }));
  });
}

async function pollDeployment() {
  console.log(`Polling Render live deployment at ${PROD_URL} for commit 3b8b4e4...`);
  const maxAttempts = 50;
  for (let i = 1; i <= maxAttempts; i++) {
    process.stdout.write(`Attempt ${i}/${maxAttempts}: `);
    const pcrRes = await fetchUrl('/library/pcr');

    const isUpdated = pcrRes.status === 200 && pcrRes.body.includes('overflow-x: clip');

    if (isUpdated) {
      console.log('\n======================================================');
      console.log('🎉 LIVE RENDER DEPLOYMENT CONFIRMED (Commit 3b8b4e4 is LIVE)!');
      console.log('======================================================');
      return true;
    }

    console.log(`Building... (PCR updated: ${isUpdated})`);
    await new Promise(r => setTimeout(r, 6000));
  }

  throw new Error('Timed out waiting for Render live deployment');
}

pollDeployment().then(() => process.exit(0)).catch(err => {
  console.error(err.message);
  process.exit(1);
});
