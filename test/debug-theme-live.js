const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

const CDP_PORT = 9521;
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function testThemeClick() {
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-theme-inspect-'));
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const browserBinary = fs.existsSync(chromePath) ? chromePath : edgePath;

  const chrome = spawn(browserBinary, [
    `--remote-debugging-port=${CDP_PORT}`,
    '--headless=new',
    '--disable-extensions',
    '--disable-background-networking',
    `--user-data-dir=${tmpProfileDir}`,
    '--window-size=1440,900',
    'about:blank'
  ]);

  try {
    await sleep(2500);
    const listRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
    const list = await listRes.json();
    const pageTarget = list.find(t => t.type === 'page') || list[0];

    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.on('open', resolve);
      ws.on('error', reject);
    });

    let id = 1;
    const send = (m, p = {}) => new Promise((resolve, reject) => {
      const cur = id++;
      const timer = setTimeout(() => reject(new Error(`Timeout: ${m}`)), 20000);
      const listener = (msg) => {
        const parsed = JSON.parse(msg);
        if (parsed.id === cur) {
          clearTimeout(timer);
          ws.removeListener('message', listener);
          if (parsed.error) reject(new Error(JSON.stringify(parsed.error)));
          else resolve(parsed.result);
        }
      };
      ws.on('message', listener);
      ws.send(JSON.stringify({ id: cur, method: m, params: p }));
    });

    await send('Page.enable');
    await send('Runtime.enable');

    console.log('Navigating to ' + LIVE_URL + ' ...');
    await send('Page.navigate', { url: LIVE_URL });
    await sleep(4000);

    const evalJs = async (expr) => {
      const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
      if (res.exceptionDetails) {
        throw new Error('Evaluation failed: ' + JSON.stringify(res.exceptionDetails));
      }
      return res.result.value;
    };

    // Remove splash screen if present
    await evalJs(`
      const splash = document.getElementById('appOpeningScreen');
      if (splash) splash.remove();
    `);

    // 1. Initial State
    const initial = await evalJs(`
      (() => {
        const htmlTheme = document.documentElement.getAttribute('data-theme');
        const bodyTheme = document.body.getAttribute('data-theme');
        const bodyClass = document.body.className;
        const bodyBg = window.getComputedStyle(document.body).backgroundColor;
        const bodyColor = window.getComputedStyle(document.body).color;
        const sidebarBg = window.getComputedStyle(document.querySelector('.sidebar') || document.body).backgroundColor;
        const topbarBg = window.getComputedStyle(document.querySelector('.topbar') || document.body).backgroundColor;
        const heroBg = window.getComputedStyle(document.querySelector('.welcome-hero') || document.body).backgroundColor;
        const btns = Array.from(document.querySelectorAll('#themeSelector .theme-pill-btn')).map(b => ({
          text: b.textContent.trim(),
          theme: b.getAttribute('data-set-theme'),
          active: b.classList.contains('active')
        }));
        return { htmlTheme, bodyTheme, bodyClass, bodyBg, bodyColor, sidebarBg, topbarBg, heroBg, btns };
      })()
    `);
    console.log('1. INITIAL STATE:\n', JSON.stringify(initial, null, 2));

    // 2. Click Night Mode button
    console.log('\n--- CLICKING NIGHT BUTTON ---');
    const nightState = await evalJs(`
      (() => {
        const btn = document.querySelector('#themeSelector [data-set-theme="night"]');
        if (!btn) return { error: 'No night button found in #themeSelector' };
        btn.click();
        const htmlTheme = document.documentElement.getAttribute('data-theme');
        const bodyTheme = document.body.getAttribute('data-theme');
        const bodyClass = document.body.className;
        const bodyBg = window.getComputedStyle(document.body).backgroundColor;
        const bodyColor = window.getComputedStyle(document.body).color;
        const sidebarBg = window.getComputedStyle(document.querySelector('.sidebar') || document.body).backgroundColor;
        const topbarBg = window.getComputedStyle(document.querySelector('.topbar') || document.body).backgroundColor;
        const heroBg = window.getComputedStyle(document.querySelector('.welcome-hero') || document.body).backgroundColor;
        const cardBg = window.getComputedStyle(document.querySelector('.catalog-card') || document.body).backgroundColor;
        const localTheme = localStorage.getItem('biobuddy_theme');
        return { htmlTheme, bodyTheme, bodyClass, bodyBg, bodyColor, sidebarBg, topbarBg, heroBg, cardBg, localTheme };
      })()
    `);
    console.log('2. AFTER CLICKING NIGHT:\n', JSON.stringify(nightState, null, 2));

    // 3. Click Study Mode button
    console.log('\n--- CLICKING STUDY BUTTON ---');
    const studyState = await evalJs(`
      (() => {
        const btn = document.querySelector('#themeSelector [data-set-theme="study"]');
        if (!btn) return { error: 'No study button found in #themeSelector' };
        btn.click();
        const htmlTheme = document.documentElement.getAttribute('data-theme');
        const bodyTheme = document.body.getAttribute('data-theme');
        const bodyClass = document.body.className;
        const bodyBg = window.getComputedStyle(document.body).backgroundColor;
        const bodyColor = window.getComputedStyle(document.body).color;
        const sidebarBg = window.getComputedStyle(document.querySelector('.sidebar') || document.body).backgroundColor;
        const topbarBg = window.getComputedStyle(document.querySelector('.topbar') || document.body).backgroundColor;
        const heroBg = window.getComputedStyle(document.querySelector('.welcome-hero') || document.body).backgroundColor;
        const cardBg = window.getComputedStyle(document.querySelector('.catalog-card') || document.body).backgroundColor;
        const localTheme = localStorage.getItem('biobuddy_theme');
        return { htmlTheme, bodyTheme, bodyClass, bodyBg, bodyColor, sidebarBg, topbarBg, heroBg, cardBg, localTheme };
      })()
    `);
    console.log('3. AFTER CLICKING STUDY:\n', JSON.stringify(studyState, null, 2));

    // 4. Reload page to test persistence
    console.log('\n--- RELOADING PAGE TO TEST PERSISTENCE ---');
    await send('Page.reload');
    await sleep(3500);

    const reloadedState = await evalJs(`
      (() => {
        const splash = document.getElementById('appOpeningScreen');
        if (splash) splash.remove();
        const htmlTheme = document.documentElement.getAttribute('data-theme');
        const bodyTheme = document.body.getAttribute('data-theme');
        const bodyClass = document.body.className;
        const bodyBg = window.getComputedStyle(document.body).backgroundColor;
        const bodyColor = window.getComputedStyle(document.body).color;
        const sidebarBg = window.getComputedStyle(document.querySelector('.sidebar') || document.body).backgroundColor;
        const topbarBg = window.getComputedStyle(document.querySelector('.topbar') || document.body).backgroundColor;
        const heroBg = window.getComputedStyle(document.querySelector('.welcome-hero') || document.body).backgroundColor;
        const localTheme = localStorage.getItem('biobuddy_theme');
        return { htmlTheme, bodyTheme, bodyClass, bodyBg, bodyColor, sidebarBg, topbarBg, heroBg, localTheme };
      })()
    `);
    console.log('4. AFTER RELOAD (PERSISTENCE):\n', JSON.stringify(reloadedState, null, 2));

    ws.close();
    chrome.kill();
  } catch (err) {
    console.error('Test error:', err);
    if (chrome) chrome.kill();
  } finally {
    try { fs.rmSync(tmpProfileDir, { recursive: true, force: true }); } catch (_) {}
  }
}

testThemeClick();
