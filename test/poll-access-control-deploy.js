const https = require('https');

function checkEndpoint(path, expectedStatus = 200) {
  return new Promise((resolve) => {
    const url = `https://biobuddy-2wq3.onrender.com${path}?_t=${Date.now()}`;
    const req = https.get(url, { headers: { 'Cache-Control': 'no-cache, no-store' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    });
    req.on('error', () => resolve({ status: 0, body: '' }));
    req.setTimeout(8000, () => {
      req.destroy();
      resolve({ status: 0, body: '' });
    });
  });
}

async function pollDeploy() {
  console.log('⏳ Polling Render production deployment for Global Access Control lockdown...');
  const maxAttempts = 60; // 5 minutes max

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const [indexRes, resourcesRes, apiRes] = await Promise.all([
      checkEndpoint('/'),
      checkEndpoint('/resources'),
      checkEndpoint('/api/profile', 401)
    ]);

    const hasAuthGateOverlay = indexRes.body.includes('id="authGateLoadingOverlay"');
    const hasDashboardHidden = indexRes.body.includes('id="view-dashboard" class="app-view" style="display: none;"');
    const hasResourcesAuthGuard = resourcesRes.body.includes('biobuddy_pending_nav');
    const apiRejected401 = apiRes.status === 401;

    if (hasAuthGateOverlay && hasDashboardHidden && hasResourcesAuthGuard && apiRejected401) {
      console.log(`\n🎉 Render deployment LIVE and verified at attempt ${attempt}!`);
      console.log('  - Root index.html: contains #authGateLoadingOverlay and hidden dashboard');
      console.log('  - Standalone /resources: contains synchronous auth redirect guard');
      console.log('  - Protected /api/profile: rejects unauthenticated requests with HTTP 401');
      return true;
    }

    process.stdout.write(`Attempt ${attempt}/${maxAttempts}: waiting for deployment build to finish... [index: ${hasAuthGateOverlay ? '✅' : '⏳'}, resources: ${hasResourcesAuthGuard ? '✅' : '⏳'}, api401: ${apiRejected401 ? '✅' : '⏳'}]\r`);
    await new Promise(r => setTimeout(r, 6000));
  }

  console.log('\n⚠️ Timeout waiting for deployment.');
  return false;
}

pollDeploy().then((success) => {
  if (!success) process.exit(1);
});
