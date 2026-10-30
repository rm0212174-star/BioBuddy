/**
 * Post-Deployment Verification: BioBuddy Live robots.txt and Public Endpoints
 * File: test/verify-live-robots.js
 */

const assert = require('assert');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';

async function runLiveVerification() {
  console.log('\n======================================================');
  console.log('🌐 VERIFYING LIVE PRODUCTION DEPLOYMENT ON RENDER');
  console.log(`Target: ${LIVE_URL}`);
  console.log('======================================================\n');

  // 1. Check /robots.txt
  console.log('--- 1. Checking https://biobuddy-2wq3.onrender.com/robots.txt ---');
  const resRobots = await fetch(`${LIVE_URL}/robots.txt?t=${Date.now()}`, {
    headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' }
  });
  console.log(`GET /robots.txt -> HTTP ${resRobots.status}, Content-Type: ${resRobots.headers.get('content-type')}`);
  assert.strictEqual(resRobots.status, 200, 'Live /robots.txt must return HTTP 200');
  assert(resRobots.headers.get('content-type').includes('text/plain'), 'Content-Type must be text/plain');

  const robotsText = await resRobots.text();
  console.log('Live robots.txt body:\n' + robotsText.trim());
  assert(robotsText.includes('User-agent: *'), 'Must contain User-agent: *');
  assert(robotsText.includes('Allow: /'), 'Must contain Allow: /');
  assert(robotsText.includes('Sitemap: https://biobuddy-2wq3.onrender.com/sitemap.xml'), 'Must contain sitemap reference');
  console.log('  ✅ PASS: /robots.txt is live with HTTP 200 and valid directives.');

  // 2. Check /sitemap.xml
  console.log('\n--- 2. Checking https://biobuddy-2wq3.onrender.com/sitemap.xml ---');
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

  // 3. Check Public Pages: Homepage, Contact, Privacy, Terms
  console.log('\n--- 3. Checking Core Public HTML Routes ---');
  const pages = [
    { path: '/', name: 'Homepage' },
    { path: '/contact', name: 'Contact Us' },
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
    const body = await res.text();
    assert(body.length > 500, `${p.name} must return authentic HTML body`);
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
