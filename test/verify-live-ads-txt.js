/**
 * Post-Deployment Verification: BioBuddy Live ads.txt, robots.txt, and Core Endpoints
 * File: test/verify-live-ads-txt.js
 */

const assert = require('assert');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const EXPECTED_ADS_TXT = 'google.com, pub-2898509186877238, DIRECT, f08c47fec0942fa0';

async function runLiveVerification() {
  console.log('\n======================================================');
  console.log('🌐 VERIFYING LIVE PRODUCTION ADS.TXT DEPLOYMENT ON RENDER');
  console.log(`Target: ${LIVE_URL}`);
  console.log('======================================================\n');

  // 1. Check /ads.txt
  console.log('--- 1. Checking https://biobuddy-2wq3.onrender.com/ads.txt ---');
  const resAds = await fetch(`${LIVE_URL}/ads.txt?t=${Date.now()}`, {
    headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' }
  });
  console.log(`GET /ads.txt -> HTTP ${resAds.status}, Content-Type: ${resAds.headers.get('content-type')}`);
  assert.strictEqual(resAds.status, 200, 'Live /ads.txt must return HTTP 200');
  assert(resAds.headers.get('content-type').includes('text/plain'), 'Content-Type must be text/plain');

  const adsText = await resAds.text();
  console.log('Live ads.txt body:\n' + adsText.trim());
  assert.strictEqual(adsText.trim(), EXPECTED_ADS_TXT, 'Live ads.txt must match expected record verbatim');
  console.log('  ✅ PASS: /ads.txt is live with HTTP 200 and exact publisher record.');

  // 2. Check /robots.txt
  console.log('\n--- 2. Checking https://biobuddy-2wq3.onrender.com/robots.txt ---');
  const resRobots = await fetch(`${LIVE_URL}/robots.txt?t=${Date.now()}`, {
    headers: { 'Cache-Control': 'no-cache' }
  });
  console.log(`GET /robots.txt -> HTTP ${resRobots.status}, Content-Type: ${resRobots.headers.get('content-type')}`);
  assert.strictEqual(resRobots.status, 200, 'Live /robots.txt must return HTTP 200');
  assert(resRobots.headers.get('content-type').includes('text/plain'), 'Content-Type must be text/plain');
  const robotsText = await resRobots.text();
  assert(robotsText.includes('User-agent: *'), 'Must contain User-agent: *');
  assert(robotsText.includes('Allow: /'), 'Must contain Allow: /');
  console.log('  ✅ PASS: /robots.txt remains live with HTTP 200 and valid directives.');

  // 3. Check /sitemap.xml
  console.log('\n--- 3. Checking https://biobuddy-2wq3.onrender.com/sitemap.xml ---');
  const resSitemap = await fetch(`${LIVE_URL}/sitemap.xml?t=${Date.now()}`, {
    headers: { 'Cache-Control': 'no-cache' }
  });
  console.log(`GET /sitemap.xml -> HTTP ${resSitemap.status}, Content-Type: ${resSitemap.headers.get('content-type')}`);
  assert.strictEqual(resSitemap.status, 200, 'Live /sitemap.xml must return HTTP 200');
  assert(resSitemap.headers.get('content-type').includes('application/xml'), 'Content-Type must be application/xml');
  const sitemapText = await resSitemap.text();
  assert(sitemapText.includes('https://biobuddy-2wq3.onrender.com/'), 'Sitemap must contain homepage');
  assert(sitemapText.includes('https://biobuddy-2wq3.onrender.com/privacy'), 'Sitemap must contain /privacy');
  assert(sitemapText.includes('https://biobuddy-2wq3.onrender.com/terms'), 'Sitemap must contain /terms');
  assert(sitemapText.includes('https://biobuddy-2wq3.onrender.com/contact'), 'Sitemap must contain /contact');
  console.log('  ✅ PASS: /sitemap.xml remains live, accessible, and contains all canonical URLs.');

  // 4. Check Public Pages: Homepage, Privacy, Terms
  console.log('\n--- 4. Checking Core Public HTML Routes ---');
  const pages = [
    { path: '/', name: 'Homepage' },
    { path: '/privacy', name: 'Privacy Policy' },
    { path: '/terms', name: 'Terms of Service' }
  ];

  for (const p of pages) {
    const res = await fetch(`${LIVE_URL}${p.path}?t=${Date.now()}`, {
      headers: { 'Cache-Control': 'no-cache' }
    });
    console.log(`GET ${p.path} (${p.name}) -> HTTP ${res.status}, Content-Type: ${res.headers.get('content-type')}`);
    assert.strictEqual(res.status, 200, `${p.name} must return HTTP 200`);
    assert(res.headers.get('content-type').includes('text/html'), `${p.name} Content-Type must be text/html`);
    console.log(`  ✅ PASS: ${p.name} (${p.path}) is healthy.`);
  }

  console.log('\n======================================================');
  console.log('🎉 ALL LIVE PRODUCTION VERIFICATION CHECKS PASSED');
  console.log('======================================================\n');
}

runLiveVerification().catch(err => {
  console.error('❌ Live Verification Failed:', err);
  process.exit(1);
});
