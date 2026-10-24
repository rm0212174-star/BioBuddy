const https = require('https');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const MAX_ATTEMPTS = 60; // 5 minutes
const DELAY_MS = 6000;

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
      const cacheBust = Date.now();
      const resCss = await fetchUrl(`${LIVE_URL}/css/style.css?_cb=${cacheBust}`);
      const hasCssPatch = resCss.statusCode === 200 && resCss.body.includes('.apply-modal-header');

      const resJs = await fetchUrl(`${LIVE_URL}/js/career-engine.js?_cb=${cacheBust}`);
      const hasJsPatch = resJs.statusCode === 200 && resJs.body.includes('Biotechnology Internship &amp; Research Protocol');

      console.log(`[Attempt ${i}/${MAX_ATTEMPTS}] /css/style.css: ${hasCssPatch ? 'PATCHED' : 'old'}, /js/career-engine.js: ${hasJsPatch ? 'PATCHED' : 'old'}`);

      if (hasCssPatch && hasJsPatch) {
        console.log(`\n🎉 New deployment with guidelines modal emergency fix is LIVE on Render!`);
        return true;
      }
    } catch (err) {
      console.log(`[Attempt ${i}/${MAX_ATTEMPTS}] Error connecting: ${err.message}`);
    }
    await sleep(DELAY_MS);
  }

  throw new Error('Deployment polling timed out after 6 minutes.');
}

pollDeployment().then(() => {
  process.exit(0);
}).catch(err => {
  console.error('Polling failed:', err);
  process.exit(1);
});
