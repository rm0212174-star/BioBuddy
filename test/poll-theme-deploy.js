const fs = require('fs');

async function check() {
  const cssUrl = `https://biobuddy-2wq3.onrender.com/css/style.css?t=${Date.now()}`;
  const htmlUrl = `https://biobuddy-2wq3.onrender.com/?t=${Date.now()}`;
  try {
    const [cssRes, htmlRes] = await Promise.all([
      fetch(cssUrl, { headers: { 'Cache-Control': 'no-cache, no-store' } }),
      fetch(htmlUrl, { headers: { 'Cache-Control': 'no-cache, no-store' } })
    ]);

    if (!cssRes.ok || !htmlRes.ok) {
      console.log(`HTTP ${cssRes.status} / ${htmlRes.status}`);
      return false;
    }

    const [css, html] = await Promise.all([cssRes.text(), htmlRes.text()]);

    const hasNewVersion = html.includes('style.css?v=3.7.0');
    const hasTealButtonContrast = css.includes('[data-theme="night"] .btn-primary') && css.includes('color: #0f172a !important;');
    const hasStatIconSubtle = css.includes('/* Stat Metric Icons - Clean Professional Palette */');

    console.log(`hasNewVersion: ${hasNewVersion}, hasTealButtonContrast: ${hasTealButtonContrast}, hasStatIconSubtle: ${hasStatIconSubtle}`);
    return hasNewVersion && hasTealButtonContrast && hasStatIconSubtle;
  } catch (err) {
    console.log('Fetch error:', err.message);
    return false;
  }
}

async function loop() {
  console.log('Polling Render production for deployment of commit 41585f8...');
  for (let i = 1; i <= 60; i++) {
    console.log(`[Attempt ${i}/60] Checking https://biobuddy-2wq3.onrender.com ...`);
    const deployed = await check();
    if (deployed) {
      console.log('🎉 Live Render has successfully deployed commit 41585f8!');
      process.exit(0);
    }
    await new Promise(r => setTimeout(r, 6000));
  }
  console.error('Timed out waiting for Render deploy');
  process.exit(1);
}

loop();
