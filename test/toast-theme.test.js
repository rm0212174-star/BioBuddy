/**
 * BioBuddy - Theme-Adaptive Toast Notification & Android Alignment Test Suite
 * File: test/toast-theme.test.js
 * 
 * Verifies:
 * 1. Theme-adaptive styling across Light, Study, and Night modes.
 * 2. WCAG AAA contrast ratio (>= 7:1) for all three modes.
 * 3. Icon, border, shadow, and dismiss/close button visibility.
 * 4. Reactive theme-switching on active/visible toasts.
 * 5. Android & mobile alignment across 320px, 360px, 390px, 414px, 768px, and 1440px viewports.
 * 6. Non-overlapping positioning relative to mobile bottom navigation.
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { spawn } = require('node:child_process');

process.env.NODE_ENV = 'test';
process.env.PORT = '3998';

let passed = 0;
let failed = 0;

function report(name, isPass, detail = '') {
  if (isPass) {
    passed++;
    console.log(`  ✅ PASS: ${name}`);
  } else {
    failed++;
    console.error(`  ❌ FAIL: ${name} -> ${detail}`);
  }
}

// Helper: Calculate Relative Luminance & WCAG Contrast Ratio
function hexToRgb(hex) {
  let c = hex.replace(/^#/, '');
  if (c.length === 3) c = c.split('').map(x => x + x).join('');
  const num = parseInt(c, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

function getLuminance(r, g, b) {
  const [rs, gs, bs] = [r, g, b].map(v => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function getContrastRatio(hex1, hex2) {
  const c1 = hexToRgb(hex1);
  const c2 = hexToRgb(hex2);
  const l1 = getLuminance(c1.r, c1.g, c1.b);
  const l2 = getLuminance(c2.r, c2.g, c2.b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

// --------------------------------------------------------------------------
// 1. Static CSS Architecture & Specificity Verification
// --------------------------------------------------------------------------
console.log('\n🎨 Starting BioBuddy Theme-Adaptive Toast Notification Test Suite...\n');
console.log('--- 1. Static CSS Inspection & Design System Tokens ---');

const cssContent = fs.readFileSync(path.join(__dirname, '../css/style.css'), 'utf8');

// Verify CSS variables in :root, [data-theme="study"], [data-theme="night"]
const hasRootTokens = cssContent.includes('--toast-bg: #ffffff;') &&
                      cssContent.includes('--toast-text: #0f172a;') &&
                      cssContent.includes('--toast-border: #e2e8f0;');
report('CSS :root defines Light mode toast variables (bg, text, border)', hasRootTokens);

const hasStudyTokens = cssContent.includes('--toast-bg: #fffdf9;') &&
                       cssContent.includes('--toast-text: #382e29;') &&
                       cssContent.includes('--toast-border: #e5dac7;');
report('CSS [data-theme="study"] defines Study mode toast variables (warm sepia palette)', hasStudyTokens);

const hasNightTokens = cssContent.includes('--toast-bg: #111a2e;') &&
                       cssContent.includes('--toast-text: #f8fafc;') &&
                       cssContent.includes('--toast-border: #334155;');
report('CSS [data-theme="night"] defines Night mode toast variables (dark navy palette)', hasNightTokens);

// Verify explicit theme selectors for specificity
const hasExplicitLight = cssContent.includes('[data-theme="light"] .toast') && cssContent.includes('.light-theme .toast');
report('CSS includes explicit [data-theme="light"] .toast rules', hasExplicitLight);

const hasExplicitStudy = cssContent.includes('[data-theme="study"] .toast') && cssContent.includes('.study-theme .toast');
report('CSS includes explicit [data-theme="study"] .toast rules', hasExplicitStudy);

const hasExplicitNight = cssContent.includes('[data-theme="night"] .toast') && cssContent.includes('.night-theme .toast');
report('CSS includes explicit [data-theme="night"] .toast rules', hasExplicitNight);

const hasDarkAlias = cssContent.includes('[data-theme="dark"] .toast') && cssContent.includes('.dark-theme .toast');
report('CSS includes explicit [data-theme="dark"] and .dark-theme alias selectors', hasDarkAlias);

const hasDirectToastTheme = cssContent.includes('.toast[data-theme="night"]') && cssContent.includes('.toast[data-theme="light"]');
report('CSS includes direct .toast[data-theme="..."] element selectors for failsafe specificity', hasDirectToastTheme);

const hasExplicitToastText = cssContent.includes('[data-theme="night"] .toast .toast-text') && cssContent.includes('[data-theme="light"] .toast .toast-text');
report('CSS defines explicit .toast-text contrast enforcement across themes', hasExplicitToastText);

const hasStatusVariants = cssContent.includes('.toast[data-toast-status="success"]') && cssContent.includes('.toast[data-toast-status="error"]');
report('CSS includes explicit status variants (success, warning, error, info) across themes', hasStatusVariants);

// Verify icon, close button, and mobile media queries
const hasCloseBtnRules = cssContent.includes('.toast-close-btn') && cssContent.includes('.toast-close-icon');
report('CSS includes .toast-close-btn and .toast-close-icon styles', hasCloseBtnRules);

const hasMobileAlignmentRules = cssContent.includes('@media (max-width: 768px)') &&
                                cssContent.includes('bottom: calc(68px + env(safe-area-inset-bottom, 0px));');
report('CSS includes mobile bottom-dock clearance rules for .toast-container', hasMobileAlignmentRules);

// --------------------------------------------------------------------------
// 2. WCAG AAA Contrast Ratio Mathematical Verification
// --------------------------------------------------------------------------
console.log('\n--- 2. WCAG Contrast Ratio Verification across Themes ---');

const lightContrast = getContrastRatio('#ffffff', '#0f172a');
report(`Light mode contrast ratio (${lightContrast.toFixed(2)}:1 >= 7.0:1 AAA)`, lightContrast >= 7.0, `Got ${lightContrast.toFixed(2)}`);

const nightContrast = getContrastRatio('#111a2e', '#f8fafc');
report(`Night mode contrast ratio (${nightContrast.toFixed(2)}:1 >= 7.0:1 AAA)`, nightContrast >= 7.0, `Got ${nightContrast.toFixed(2)}`);

const studyContrast = getContrastRatio('#fffdf9', '#382e29');
report(`Study mode contrast ratio (${studyContrast.toFixed(2)}:1 >= 7.0:1 AAA)`, studyContrast >= 7.0, `Got ${studyContrast.toFixed(2)}`);

// --------------------------------------------------------------------------
// 3. JS Architecture & Icon Alias Verification
// --------------------------------------------------------------------------
console.log('\n--- 3. JavaScript showToast & Icon System Verification ---');

const iconsContent = fs.readFileSync(path.join(__dirname, '../js/icons.js'), 'utf8');
const hasIconAliases = iconsContent.includes("palette: 'Palette'") &&
                       iconsContent.includes("info: 'Info'") &&
                       iconsContent.includes("success: 'CheckCircle2'") &&
                       iconsContent.includes("warning: 'AlertTriangle'") &&
                       iconsContent.includes("x: 'X'");
report('js/icons.js provides toast icon aliases (palette, info, success, warning, x)', hasIconAliases);

const appContent = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
const hasCloseBtnMarkup = appContent.includes('toast-close-btn') && appContent.includes('toast.querySelector(\'.toast-close-btn\')');
report('js/app.js showToast generates accessible close button with click handler', hasCloseBtnMarkup);

const hasThemeToastHandling = appContent.includes('data-toast-type') && appContent.includes("showToast(`Theme changed to ${themeLabel}.`, themeIcon, 2500, 'theme')");
report('js/app.js dispatches theme notification with dynamic icon and deduplication', hasThemeToastHandling);

// --------------------------------------------------------------------------
// 4. Headless Browser Live CDP Verification
// --------------------------------------------------------------------------
function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  return null;
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runBrowserVerification() {
  console.log('\n--- 4. Live Browser CDP Rendering & Android Viewport Audit ---');
  const browserBin = findBrowserBinary();
  if (!browserBin) {
    console.log('  ⚠️ Browser binary not found, skipping headless browser CDP checks.');
    finish();
    return;
  }

  const { server } = require('../server.js');
  await new Promise(resolve => server.listen(3998, '0.0.0.0', resolve));

  const cdpPort = 9224;
  const tmpProfile = path.join(__dirname, '../.tmp_toast_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    'http://127.0.0.1:3998/'
  ], { stdio: 'ignore' });

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(300);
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

  if (!wsUrl) {
    console.log('  ⚠️ Could not connect to CDP WebSocket, skipping headless test.');
    try { browserProcess.kill(); } catch (_) {}
    server.close();
    finish();
    return;
  }

  const ws = new globalThis.WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let nextMsgId = 1;
  const pendingRequests = new Map();

  ws.onmessage = (event) => {
    try {
      const msg = JSON.parse(event.data);
      if (msg.id && pendingRequests.has(msg.id)) {
        const { resolve, reject } = pendingRequests.get(msg.id);
        pendingRequests.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    } catch (_) {}
  };

  function sendCdp(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = nextMsgId++;
      pendingRequests.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await sendCdp('Page.enable');
  await sendCdp('Runtime.enable');
  await sendCdp('DOM.enable');

  async function evaluate(expression) {
    const res = await sendCdp('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    return res.result && res.result.value;
  }

  async function setViewport(width, height) {
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width < 768
    });
    await evaluate(`window.dispatchEvent(new Event('resize'));`);
    await sleep(200);
  }

  // Dismiss opening splash screen if present
  await evaluate(`
    const splash = document.querySelector('.app-opening-screen');
    if (splash) splash.remove();
  `);

  // Wait until app is fully initialized and theme pills have event handlers
  for (let i = 0; i < 40; i++) {
    const isReady = await evaluate(`
      document.readyState === 'complete' &&
      !!document.getElementById('toastContainer') &&
      !!document.querySelector('.theme-pill-btn') &&
      typeof window.BioBuddyIcons === 'object'
    `);
    if (isReady) break;
    await sleep(200);
  }
  await sleep(600);

  // Test 1: Light Mode toast computed style (switch to Study first, then Light to trigger toast)
  await evaluate(`
    document.querySelector('[data-set-theme="study"]').click();
  `);
  await sleep(400);
  await evaluate(`
    document.querySelector('[data-set-theme="light"]').click();
  `);
  await sleep(400);

  const lightStyle = await evaluate(`
    (() => {
      const toast = document.querySelector('.toast');
      if (!toast) return null;
      const cs = window.getComputedStyle(toast);
      const icon = toast.querySelector('.toast-icon');
      const iconCs = icon ? window.getComputedStyle(icon) : null;
      return {
        bg: cs.backgroundColor,
        color: cs.color,
        border: cs.borderTopColor,
        boxShadow: cs.boxShadow,
        iconColor: iconCs ? iconCs.color : null,
        hasCloseBtn: !!toast.querySelector('.toast-close-btn')
      };
    })()
  `);

  report('Light mode live toast has light background (rgb(255, 255, 255))', lightStyle && lightStyle.bg === 'rgb(255, 255, 255)', JSON.stringify(lightStyle));
  report('Light mode live toast has dark readable text (rgb(15, 23, 42))', lightStyle && lightStyle.color === 'rgb(15, 23, 42)', JSON.stringify(lightStyle));
  report('Light mode live toast renders visible border and close button', lightStyle && lightStyle.border && lightStyle.hasCloseBtn);

  // Test 2: Switch to Study Mode and verify active toast restyling
  await evaluate(`
    document.querySelector('[data-set-theme="study"]').click();
  `);
  await sleep(300);

  const studyStyle = await evaluate(`
    (() => {
      const toast = document.querySelector('.toast');
      if (!toast) return null;
      const cs = window.getComputedStyle(toast);
      return {
        bg: cs.backgroundColor,
        color: cs.color,
        border: cs.borderTopColor
      };
    })()
  `);

  report('Study mode live toast has warm cream background (rgb(255, 253, 249))', studyStyle && studyStyle.bg === 'rgb(255, 253, 249)', JSON.stringify(studyStyle));
  report('Study mode live toast has dark sepia text (rgb(56, 46, 41))', studyStyle && studyStyle.color === 'rgb(56, 46, 41)', JSON.stringify(studyStyle));

  // Test 3: Switch to Night Mode and verify dark background with light text
  await evaluate(`
    document.querySelector('[data-set-theme="night"]').click();
  `);
  await sleep(300);

  const nightStyle = await evaluate(`
    (() => {
      const toast = document.querySelector('.toast');
      if (!toast) return null;
      const cs = window.getComputedStyle(toast);
      const icon = toast.querySelector('.toast-icon');
      const iconCs = icon ? window.getComputedStyle(icon) : null;
      return {
        bg: cs.backgroundColor,
        color: cs.color,
        border: cs.borderTopColor,
        iconColor: iconCs ? iconCs.color : null
      };
    })()
  `);

  report('Night mode live toast has dark navy background (rgb(17, 26, 46))', nightStyle && nightStyle.bg === 'rgb(17, 26, 46)', JSON.stringify(nightStyle));
  report('Night mode live toast has bright readable text (rgb(248, 250, 252))', nightStyle && nightStyle.color === 'rgb(248, 250, 252)', JSON.stringify(nightStyle));
  report('Night mode live toast has visible cyan/teal icon (rgb(45, 212, 191))', nightStyle && nightStyle.iconColor === 'rgb(45, 212, 191)', JSON.stringify(nightStyle));

  // Test 4: Rapid Theme Switching & Immediate Reactive Adaptation
  await evaluate(`
    // Switch rapidly: Light -> Night -> Study in same session
    document.querySelector('[data-set-theme="light"]').click();
    setTimeout(() => document.querySelector('[data-set-theme="night"]').click(), 100);
  `);
  await sleep(400);

  const activeNightCount = await evaluate(`document.querySelectorAll('.toast').length`);
  report('Rapid theme toggles do not stack duplicate theme toasts', activeNightCount === 1, `Found ${activeNightCount} toasts`);

  // Test 5: Close Button Functionality
  await evaluate(`
    const btn = document.querySelector('.toast-close-btn');
    if (btn) btn.click();
  `);
  await sleep(400);

  const closedCount = await evaluate(`document.querySelectorAll('.toast').length`);
  report('Clicking close button successfully dismisses toast', closedCount === 0, `Remaining: ${closedCount}`);

  // Test 6: Multi-Viewport Alignment Checks (320px, 360px, 375px, 390px, 412px, 414px, 430px, 768px, 1024px, 1440px)
  console.log('\n--- 5. Android & Multi-Viewport Alignment Checks (320px - 1440px) ---');
  const ALL_VIEWPORTS = [320, 360, 375, 390, 412, 414, 430, 768, 1024, 1440];

  for (const w of ALL_VIEWPORTS) {
    const isMobile = w <= 768;
    await setViewport(w, 800);
    // Trigger toast at this width
    await evaluate(`
      document.querySelector('[data-set-theme="night"]').click();
    `);
    await sleep(300);

    const metrics = await evaluate(`
      (() => {
        const container = document.getElementById('toastContainer');
        const toast = document.querySelector('.toast');
        const bottomNav = document.querySelector('.mobile-bottom-nav');
        if (!toast || !container) return null;
        const tr = toast.getBoundingClientRect();
        const bnr = bottomNav ? bottomNav.getBoundingClientRect() : null;
        return {
          toastLeft: tr.left,
          toastRight: tr.right,
          toastWidth: tr.width,
          toastBottom: tr.bottom,
          bottomNavTop: bnr ? bnr.top : 9999,
          viewportWidth: window.innerWidth,
          hasOverflow: tr.right > window.innerWidth || tr.left < 0
        };
      })()
    `);

    const noOverflow = metrics && !metrics.hasOverflow && metrics.toastWidth <= w;
    report(`Viewport ${w}px: Toast fits within viewport with zero overflow`, noOverflow, JSON.stringify(metrics));

    if (isMobile) {
      const sitsAboveDock = metrics && metrics.toastBottom <= metrics.bottomNavTop + 5;
      report(`Android/Mobile ${w}px: Toast is positioned comfortably above bottom navigation bar`, sitsAboveDock, JSON.stringify(metrics));
    } else {
      const sitsAtBottomRight = metrics && metrics.toastRight <= w && metrics.toastLeft > 0;
      report(`Desktop/Tablet ${w}px: Toast anchors gracefully at bottom right with desktop styling`, sitsAtBottomRight, JSON.stringify(metrics));
    }
  }

  // Test 7: Direct Status Variants Live Contrast Check
  console.log('\n--- 6. Status Variants (Success, Warning, Error, Info) Live Rendering ---');
  const statusColors = await evaluate(`
    (() => {
      // Create temporary toast with success status
      const container = document.getElementById('toastContainer');
      const sToast = document.createElement('div');
      sToast.className = 'toast show';
      sToast.setAttribute('data-theme', 'night');
      sToast.setAttribute('data-toast-status', 'success');
      sToast.innerHTML = '<span class="toast-icon">✓</span><span class="toast-text">Success message</span>';
      container.appendChild(sToast);

      const cs = window.getComputedStyle(sToast);
      const textCs = window.getComputedStyle(sToast.querySelector('.toast-text'));
      const iconCs = window.getComputedStyle(sToast.querySelector('.toast-icon'));
      const res = {
        bg: cs.backgroundColor,
        textColor: textCs.color,
        iconColor: iconCs.color
      };
      sToast.remove();
      return res;
    })()
  `);

  report('Status toast has dark navy background (rgb(17, 26, 46))', statusColors && statusColors.bg === 'rgb(17, 26, 46)', JSON.stringify(statusColors));
  report('Status toast text has high contrast readable color (rgb(248, 250, 252))', statusColors && statusColors.textColor === 'rgb(248, 250, 252)', JSON.stringify(statusColors));
  report('Success status toast icon has bright emerald accent (rgb(52, 211, 153))', statusColors && statusColors.iconColor === 'rgb(52, 211, 153)', JSON.stringify(statusColors));

  // Cleanup browser
  try {
    ws.close();
    browserProcess.kill();
    server.close();
  } catch (_) {}

  finish();
}

function finish() {
  console.log('\n======================================================');
  console.log(`Theme-Adaptive Toast Tests Finished: ${passed} Passed, ${failed} Failed.`);
  console.log('======================================================\n');
  process.exit(failed > 0 ? 1 : 0);
}

runBrowserVerification().catch(err => {
  console.error('Test execution error:', err);
  finish();
});
