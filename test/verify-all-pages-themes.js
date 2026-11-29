const { server } = require('../server.js');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browserBin = fs.existsSync(edgePath) ? edgePath : chromePath;

async function testAllPagesThemes() {
  console.log('🧪 Starting Multi-Page Theme Switching & Persistence Verification...');

  await new Promise(r => server.listen(4003, '0.0.0.0', r));
  const cdpPort = 9232;
  const tmpProfile = path.join(__dirname, '../.tmp_test_profile_multipage');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  const proc = spawn(browserBin, [
    '--headless=new',
    '--remote-debugging-port=' + cdpPort,
    '--user-data-dir=' + tmpProfile,
    'about:blank'
  ]);
  
  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 200));
    try {
      const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find(t => t.type === 'page');
        if (page && page.webSocketDebuggerUrl) {
          wsUrl = page.webSocketDebuggerUrl;
          break;
        }
      }
    } catch (_) {}
  }

  const ws = new WebSocket(wsUrl);
  await new Promise(r => ws.onopen = r);

  let id = 1;
  const send = (m, p = {}) => new Promise((resolve, reject) => {
    const cur = id++;
    const h = (e) => {
      const data = JSON.parse(e.data);
      if (data.id === cur) {
        ws.removeEventListener('message', h);
        if (data.error) reject(data.error);
        else resolve(data.result);
      }
    };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: cur, method: m, params: p }));
  });

  await send('Page.enable');

  async function checkPage(url, expectedTheme, expectedBg) {
    await send('Page.navigate', { url: 'http://127.0.0.1:4003' + url });
    await new Promise(r => setTimeout(r, 1000));
    const evalRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const cs = window.getComputedStyle(document.body);
        return {
          url: window.location.pathname,
          themeAttr: document.documentElement.getAttribute('data-theme'),
          bodyBg: cs.backgroundColor,
          savedTheme: localStorage.getItem('biobuddy_theme')
        };
      })()`,
      returnByValue: true
    });
    const val = evalRes.result ? evalRes.result.value : evalRes;
    const ok = val.themeAttr === expectedTheme && val.bodyBg === expectedBg;
    if (ok) {
      console.log(`  ✅ [${url}] Theme: ${val.themeAttr}, Body BG: ${val.bodyBg} (Saved: ${val.savedTheme})`);
    } else {
      console.error(`  ❌ [${url}] FAILED! Expected ${expectedTheme} (${expectedBg}), got ${val.themeAttr} (${val.bodyBg})`, JSON.stringify(val));
      throw new Error(`Theme mismatch on ${url}`);
    }
  }

  async function clickThemeBtn(targetTheme) {
    const clickRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const btn = document.querySelector('[data-set-theme="${targetTheme}"], .theme-pill-btn[data-set-theme="${targetTheme}"]');
        if (btn) {
          btn.click();
          return { clicked: true, target: targetTheme };
        }
        if (window.BioBuddyTheme) {
          window.BioBuddyTheme.setTheme('${targetTheme}');
          return { apiCalled: true, target: targetTheme };
        }
        return { notFound: true };
      })()`,
      returnByValue: true
    });
    await new Promise(r => setTimeout(r, 400));
  }

  // 1. Initial load on / (default light)
  console.log('\n--- 1. Testing Default Theme on / ---');
  await checkPage('/', 'light', 'rgb(248, 250, 252)');

  // 2. Click Study on /
  console.log('\n--- 2. Switching to Study Mode on / ---');
  await clickThemeBtn('study');
  await checkPage('/', 'study', 'rgb(250, 247, 242)');

  // 3. Reload / and check persistence
  console.log('\n--- 3. Page Reload Persistence on / ---');
  await send('Page.reload');
  await new Promise(r => setTimeout(r, 1000));
  await checkPage('/', 'study', 'rgb(250, 247, 242)');

  // 4. Navigate to /about -> should be study
  console.log('\n--- 4. Navigating to /about (Cross-Page Persistence) ---');
  await checkPage('/about', 'study', 'rgb(250, 247, 242)');

  // 5. On /about, switch to Dark (night)
  console.log('\n--- 5. Switching to Dark Mode on /about ---');
  await clickThemeBtn('night');
  await checkPage('/about', 'night', 'rgb(15, 23, 42)');

  // 6. Navigate to /resources -> should be dark (night)
  console.log('\n--- 6. Navigating to /resources (Cross-Page Persistence) ---');
  await checkPage('/resources', 'night', 'rgb(15, 23, 42)');

  // 7. On /resources, switch to Light
  console.log('\n--- 7. Switching to Light Mode on /resources ---');
  await clickThemeBtn('light');
  await checkPage('/resources', 'light', 'rgb(248, 250, 252)');

  // 8. Navigate to /library Hub -> should be light
  console.log('\n--- 8. Navigating to /library Hub ---');
  await checkPage('/library', 'light', 'rgb(248, 250, 252)');

  // 9. Navigate to /library/western-blot -> switch to Dark
  console.log('\n--- 9. Navigating to /library/western-blot & Switching to Dark ---');
  await checkPage('/library/western-blot', 'light', 'rgb(248, 250, 252)');
  await clickThemeBtn('night');
  await checkPage('/library/western-blot', 'night', 'rgb(15, 23, 42)');

  // 10. Navigate back to / -> should be dark (night)
  console.log('\n--- 10. Navigating Back to / (Persistence from Library Article) ---');
  await checkPage('/', 'night', 'rgb(15, 23, 42)');

  console.log('\n======================================================');
  console.log('🎉 ALL MULTI-PAGE THEME PERSISTENCE TESTS PASSED (10/10)!');
  console.log('======================================================\n');

  proc.kill();
  process.exit(0);
}

testAllPagesThemes().catch(err => {
  console.error(err);
  process.exit(1);
});
