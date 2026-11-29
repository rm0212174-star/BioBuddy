/**
 * Measure live Render backend response time, TTFB, and API latency
 */
const https = require('node:https');

async function measureEndpoint(url, label) {
  const start = performance.now();
  try {
    const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache' } });
    const end = performance.now();
    const text = await res.text();
    return {
      label,
      url,
      status: res.status,
      durationMs: Math.round(end - start),
      bytes: text.length,
      ok: res.ok
    };
  } catch (err) {
    return {
      label,
      url,
      status: 'ERROR',
      durationMs: Math.round(performance.now() - start),
      bytes: 0,
      error: err.message,
      ok: false
    };
  }
}

async function runAudit() {
  console.log('====================================================');
  console.log('🚀 LIVE PRODUCTION PERFORMANCE AUDIT (Render Web Service)');
  console.log('Target: https://biobuddy-2wq3.onrender.com');
  console.log('====================================================\n');

  const endpoints = [
    ['https://biobuddy-2wq3.onrender.com/', 'HTML Homepage (/)'],
    ['https://biobuddy-2wq3.onrender.com/css/style.css', 'Main CSS (style.css)'],
    ['https://biobuddy-2wq3.onrender.com/js/diagrams-data.js', 'Diagrams Data (1 MB)'],
    ['https://biobuddy-2wq3.onrender.com/js/equipment-data.js', 'Equipment Data (285 KB)'],
    ['https://biobuddy-2wq3.onrender.com/js/pdf.min.js', 'PDF.js (320 KB)'],
    ['https://biobuddy-2wq3.onrender.com/js/app.js', 'App Core JS (app.js)'],
    ['https://biobuddy-2wq3.onrender.com/api/auth/config', 'API Auth Config (/api/auth/config)'],
    ['https://biobuddy-2wq3.onrender.com/api/leaderboard?limit=3&sort=weekly', 'API Podium (/api/leaderboard?limit=3)'],
    ['https://biobuddy-2wq3.onrender.com/api/admin/stats', 'API Admin Stats (/api/admin/stats)'],
    ['https://biobuddy-2wq3.onrender.com/ads.txt', 'Static File (/ads.txt)']
  ];

  console.log('1. Measuring Backend TTFB and API Latencies...');
  const results = [];
  for (const [url, label] of endpoints) {
    const res = await measureEndpoint(url, label);
    results.push(res);
    console.log(`  - [${res.status}] ${res.label.padEnd(36)}: ${res.durationMs}ms (${(res.bytes / 1024).toFixed(1)} KB)`);
  }

  // Measure sequential vs parallel simulation
  console.log('\n2. Sequential Boot API Latency vs Parallel Boot API Latency:');
  const t0 = performance.now();
  await fetch('https://biobuddy-2wq3.onrender.com/api/auth/config');
  await fetch('https://biobuddy-2wq3.onrender.com/api/leaderboard?limit=3&sort=weekly');
  const seqTime = Math.round(performance.now() - t0);

  const t1 = performance.now();
  await Promise.all([
    fetch('https://biobuddy-2wq3.onrender.com/api/auth/config'),
    fetch('https://biobuddy-2wq3.onrender.com/api/leaderboard?limit=3&sort=weekly')
  ]);
  const parTime = Math.round(performance.now() - t1);

  console.log(`  - Sequential /api/auth/config -> /api/leaderboard: ${seqTime}ms`);
  console.log(`  - Parallel Promise.all: ${parTime}ms (Saved ${seqTime - parTime}ms)`);
}

runAudit().catch(console.error);
