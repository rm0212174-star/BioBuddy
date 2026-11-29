const https = require('https');

const targetUrl = 'https://biobuddy-2wq3.onrender.com/resources?t=' + Date.now();

function fetchPage() {
  return new Promise((resolve) => {
    https.get(targetUrl, { headers: { 'Cache-Control': 'no-cache' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', () => resolve(''));
  });
}

async function poll() {
  console.log('⏳ Polling Render production deployment for Back Button & Theme v4.2.0...');
  for (let i = 1; i <= 60; i++) {
    const html = await fetchPage();
    if (html.includes('id="btnBackToBioBuddy"') && html.includes('href="/dashboard"') && html.includes('v=4.2.0')) {
      console.log(`\n🎉 Render deployment LIVE! Detected btnBackToBioBuddy and v=4.2.0 in production /resources at attempt ${i}.`);
      return;
    }
    process.stdout.write(`Attempt ${i}/60: waiting for build... \r`);
    await new Promise(r => setTimeout(r, 5000));
  }
  console.log('\n⚠️ Timeout waiting for deployment.');
}

poll();
