const https = require('https');

const targetUrl = 'https://biobuddy-2wq3.onrender.com/css/theme.css?t=' + Date.now();

function fetchTheme() {
  return new Promise((resolve) => {
    https.get(targetUrl, { headers: { 'Cache-Control': 'no-cache' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', () => resolve(''));
  });
}

async function poll() {
  console.log('⏳ Polling Render production deployment for True Black AMOLED tokens...');
  for (let i = 1; i <= 60; i++) {
    const css = await fetchTheme();
    if (css.includes('#050505') && css.includes('#141414') && css.includes('#2DD4BF')) {
      console.log(`\n🎉 Render deployment LIVE! Detected #050505 and #141414 in production theme.css at attempt ${i}.`);
      return;
    }
    process.stdout.write(`Attempt ${i}/60: waiting for build... \r`);
    await new Promise(r => setTimeout(r, 5000));
  }
  console.log('\n⚠️ Timeout waiting for deployment.');
}

poll();
