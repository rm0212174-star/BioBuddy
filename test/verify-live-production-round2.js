/**
 * verify-live-production-round2.js
 * Verifies live production website on Render
 */

const https = require('https');

const BASE_URL = 'https://biobuddy-2wq3.onrender.com';
const URLS = [
  '/',
  '/privacy',
  '/terms',
  '/contact',
  '/robots.txt',
  '/sitemap.xml',
  '/ads.txt'
];

const USER_AGENTS = {
  'Default': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
  'Googlebot': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
  'Mediapartners-Google': 'Mediapartners-Google'
};

async function testUrlWithUa(path, uaName, uaString) {
  const url = `${BASE_URL}${path}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': uaString,
      'Cache-Control': 'no-cache'
    }
  });
  const contentType = res.headers.get('content-type') || '';
  const body = await res.text();
  return {
    status: res.status,
    contentType,
    length: body.length,
    bodyPreview: body.slice(0, 100).replace(/[\r\n]+/g, ' ')
  };
}

async function run() {
  console.log('======================================================');
  console.log('🌐 BIOBUDDY LIVE PRODUCTION POST-DEPLOYMENT AUDIT');
  console.log(`Base URL: ${BASE_URL}`);
  console.log('======================================================\n');

  for (const path of URLS) {
    console.log(`URL: ${path}`);
    for (const [uaName, uaString] of Object.entries(USER_AGENTS)) {
      try {
        const result = await testUrlWithUa(path, uaName, uaString);
        console.log(`  [${uaName.padEnd(20)}] HTTP ${result.status} | Content-Type: ${result.contentType}`);
      } catch (err) {
        console.log(`  [${uaName.padEnd(20)}] ERROR: ${err.message}`);
      }
    }
  }

  // Also check /ads.txt content directly
  console.log('\n--- ads.txt Content Verification ---');
  const adsRes = await fetch(`${BASE_URL}/ads.txt`);
  const adsText = await adsRes.text();
  console.log(`ads.txt content: ${adsText.trim()}`);

  // Also check /robots.txt content directly
  console.log('\n--- robots.txt Content Verification ---');
  const robRes = await fetch(`${BASE_URL}/robots.txt`);
  const robText = await robRes.text();
  console.log(`robots.txt content:\n${robText.trim()}`);

  // Also check /api/leaderboard directly
  console.log('\n--- /api/leaderboard Verification ---');
  const lbRes = await fetch(`${BASE_URL}/api/leaderboard`);
  const lbData = await lbRes.json();
  console.log(`Leaderboard response: ${JSON.stringify(lbData)}`);
}

run();
