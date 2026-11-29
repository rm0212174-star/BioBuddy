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
  console.log(`Polling Render live deployment at ${PROD_URL}...`);
  const maxAttempts = 40; // up to ~4 minutes
  for (let i = 1; i <= maxAttempts; i++) {
    process.stdout.write(`Attempt ${i}/${maxAttempts}: `);
    const aboutRes = await fetchUrl('/about');
    const resourcesRes = await fetchUrl('/resources');
    const homeRes = await fetchUrl('/');

    const isAboutLive = aboutRes.status === 200 && aboutRes.body.includes('About BioBuddy');
    const isResourcesLive = resourcesRes.status === 200 && resourcesRes.body.includes('Biotechnology Learning Resources');
    const isHomeUpdated = homeRes.status === 200 && !homeRes.body.includes('Core Biotechnology Subject Tracks');

    if (isAboutLive && isResourcesLive && isHomeUpdated) {
      console.log('\n======================================================');
      console.log('🎉 LIVE RENDER DEPLOYMENT CONFIRMED LIVE & OPERATIONAL!');
      console.log('======================================================');
      console.log('1. GET /about -> HTTP 200 OK (About BioBuddy verified)');
      console.log('2. GET /resources -> HTTP 200 OK (Learning Resources verified)');
      console.log('3. GET / -> HTTP 200 OK (Enriched educational homepage verified)');
      return true;
    }

    console.log(`Waiting... (About: ${aboutRes.status}, Resources: ${resourcesRes.status}, Home: ${homeRes.status})`);
    await new Promise(r => setTimeout(r, 6000));
  }

  throw new Error('Timed out waiting for Render live deployment');
}

pollDeployment().then(() => process.exit(0)).catch(err => {
  console.error(err.message);
  process.exit(1);
});
