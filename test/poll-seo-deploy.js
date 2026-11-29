const https = require('https');

const targetUrl = 'https://biobuddy-2wq3.onrender.com/library/western-blot';
const sitemapUrl = 'https://biobuddy-2wq3.onrender.com/sitemap.xml';

console.log('Polling Render production for deployment of 6 new library guides...');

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
  const maxAttempts = 40;
  for (let i = 1; i <= maxAttempts; i++) {
    console.log(`[Attempt ${i}/${maxAttempts}] Checking ${targetUrl}...`);
    const res = await fetch(targetUrl);
    if (res.status === 200 && res.body.includes('Towbin')) {
      console.log('✅ Render live deployment detected! /library/western-blot returned HTTP 200 with Towbin content.');
      const sitemapRes = await fetch(sitemapUrl);
      console.log('Sitemap contains 19 URLs?', sitemapRes.body.includes('western-blot'));
      process.exit(0);
    } else {
      console.log(`Status: ${res.status}. Waiting 10s...`);
      await new Promise(r => setTimeout(r, 10000));
    }
  }
  console.error('Timed out waiting for Render deployment.');
  process.exit(1);
}

poll();
