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
  console.log('⏳ Polling Render production deployment for Front-Page Login Redirect & Portal...');
  const maxAttempts = 60; // 5 minutes max

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const [indexRes, loginRes, resourcesRes] = await Promise.all([
      checkEndpoint('/'),
      checkEndpoint('/login'),
      checkEndpoint('/resources')
    ]);

    const hasIndexHeadGuard = indexRes.body.includes("window.location.replace('/login')");
    const noVerificationText = !indexRes.body.includes('Verifying Academic Session...');
    const hasLoginPortal = loginRes.status === 200 && loginRes.body.includes('authGoogleBtn') && loginRes.body.includes('login-portal-card');
    const hasResourcesRedirect = resourcesRes.body.includes("window.location.replace('/login')");

    if (hasIndexHeadGuard && noVerificationText && hasLoginPortal && hasResourcesRedirect) {
      console.log(`\n🎉 Render deployment LIVE and verified at attempt ${attempt}!`);
      console.log('  - Root /: contains synchronous <head> redirect to /login and 0 verification text');
      console.log('  - Login /login: HTTP 200 with dedicated login portal and Google Sign-In');
      console.log('  - Resources /resources: redirects unauthenticated users to /login');
      return true;
    }

    process.stdout.write(`Attempt ${attempt}/${maxAttempts}: waiting for deployment build... [headGuard: ${hasIndexHeadGuard ? '✅' : '⏳'}, noText: ${noVerificationText ? '✅' : '⏳'}, login200: ${hasLoginPortal ? '✅' : '⏳'}]\r`);
    await new Promise(r => setTimeout(r, 6000));
  }

  console.log('\n⚠️ Timeout waiting for deployment.');
  return false;
}

pollDeploy().then((success) => {
  if (!success) process.exit(1);
});
