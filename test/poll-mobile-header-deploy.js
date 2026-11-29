const fs = require('fs');

async function check() {
  const url = `https://biobuddy-2wq3.onrender.com/?t=${Date.now()}`;
  try {
    const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache, no-store' } });
    if (!res.ok) {
      console.log(`HTTP ${res.status}`);
      return false;
    }
    const html = await res.text();
    // Unique marker in commit 5d8c425:
    // topbarAuthWrap inside sidebar
    const hasSidebarAuthMarker = html.includes('Sidebar / Hamburger Menu Auth & Sign Out Controls');
    // Also verify header doesn't contain topbarAuthWrap
    const topbarIndex = html.indexOf('class="topbar"');
    const headerSlice = topbarIndex !== -1 ? html.slice(topbarIndex, topbarIndex + 2000) : '';
    const headerHasAuthWrap = headerSlice.includes('id="topbarAuthWrap"');

    console.log(`Sidebar auth marker present: ${hasSidebarAuthMarker}, Header has auth wrap: ${headerHasAuthWrap}`);
    return hasSidebarAuthMarker && !headerHasAuthWrap;
  } catch (err) {
    console.log('Fetch error:', err.message);
    return false;
  }
}

async function loop() {
  console.log('Polling Render production for deployment of commit 5d8c425...');
  for (let i = 1; i <= 40; i++) {
    console.log(`[Attempt ${i}/40] Checking https://biobuddy-2wq3.onrender.com ...`);
    const deployed = await check();
    if (deployed) {
      console.log('🎉 Live Render has successfully deployed commit 5d8c425!');
      process.exit(0);
    }
    await new Promise(r => setTimeout(r, 10000));
  }
  console.error('Timed out waiting for Render deploy');
  process.exit(1);
}

loop();
