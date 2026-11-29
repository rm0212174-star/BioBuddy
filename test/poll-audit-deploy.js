const https = require('https');

const targetUrl = 'https://biobuddy-2wq3.onrender.com/library/western-blot';
const targetString = 'curated molecular laboratory reference';

console.log('Polling Render production for deployment of commit 1387107...');

function fetch(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    }).on('error', (err) => resolve({ status: 0, error: err.message }));
  });
}

async function poll() {
  const maxAttempts = 35;
  for (let i = 1; i <= maxAttempts; i++) {
    console.log(`[Attempt ${i}/${maxAttempts}] Checking ${targetUrl}...`);
    const res = await fetch(targetUrl);
    if (res.status === 200 && res.body.includes(targetString)) {
      console.log('✅ Render live deployment of commit 1387107 confirmed! Found: ' + targetString);
      process.exit(0);
    } else {
      console.log(`Status: ${res.status}. Marker present: ${res.body.includes(targetString)}. Waiting 10s...`);
      await new Promise(r => setTimeout(r, 10000));
    }
  }
  console.error('Timed out waiting for Render deployment.');
  process.exit(1);
}

poll();
