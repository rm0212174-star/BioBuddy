/**
 * BioBuddy - Inspect Custom Practice Mobile Layout & Functionality
 * File: test/inspect-custom-practice-mobile.js
 */

const http = require('node:http');
const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

process.env.NODE_ENV = 'test';
process.env.PORT = '3998';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const { server } = require('../server.js');

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No Chrome or Edge browser executable found on system.');
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
  await new Promise(resolve => server.listen(3998, '0.0.0.0', resolve));

  const browserBin = findBrowserBinary();
  const cdpPort = 9224;

  const tmpProfile = path.join(__dirname, '../.tmp_browser_profile_cp');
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
    console.error('Failed to connect to CDP endpoint');
    browserProcess.kill();
    server.close();
    process.exit(1);
  }

  const ws = new WebSocket(wsUrl);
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
  await sleep(1000);

  // Authenticate user initially
  await sendCdp('Runtime.evaluate', {
    expression: `(() => {
      if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
      window.BioBuddyAuth.user = { id: 'test_student_123', email: 'student@test.edu', email_confirmed_at: '2026-01-01' };
      window.BioBuddyAuth.session = { access_token: 'valid_token' };
      window.BioBuddyAuth.isAuthenticated = () => true;
      window.BioBuddyAuth.isEmailVerified = () => true;
      if (window.switchView) window.switchView('examPrep');
    })()`
  });
  await sleep(600);

  const viewports = [
    { name: 'Android 320px', width: 320, height: 640 },
    { name: 'Android 360px', width: 360, height: 740 },
    { name: 'iPhone SE 375px', width: 375, height: 667 },
    { name: 'iPhone 13/14 390px', width: 390, height: 844 },
    { name: 'Android 412px', width: 412, height: 915 },
    { name: 'iPhone XR 414px', width: 414, height: 896 },
    { name: 'iPhone Pro Max 430px', width: 430, height: 932 },
    { name: 'Tablet 768px', width: 768, height: 1024 },
    { name: 'Desktop 1024px', width: 1024, height: 768 },
    { name: 'Desktop 1280px', width: 1280, height: 800 },
    { name: 'Desktop 1440px', width: 1440, height: 900 }
  ];

  console.log('📱 Inspecting Custom Practice Modal Across All 11 Viewports...\n');

  let allPassed = true;

  for (const vp of viewports) {
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 1,
      mobile: vp.width < 1024
    });
    await sleep(200);

    const evalRes = await sendCdp('Runtime.evaluate', {
      expression: `(async () => {
        // Remove any old modal
        const oldModal = document.querySelector('#customFilterModalOverlay');
        if (oldModal) oldModal.remove();

        // Open custom practice modal
        if (window.BioBuddyExamPrepInstance) {
          window.BioBuddyExamPrepInstance.openCustomFilterModal();
        } else {
          const btn = document.querySelector('#heroCustomFilterBtn');
          if (btn) btn.click();
        }

        // Wait a tick for availability preview
        await new Promise(r => setTimeout(r, 200));

        const modal = document.querySelector('#customFilterModalOverlay');
        if (!modal) return { error: 'No #customFilterModalOverlay' };
        const card = modal.querySelector('.custom-filter-modal-card');
        const yearRow = modal.querySelector('.year-range-grid') || modal.querySelector('.year-range-row');
        const yearStart = modal.querySelector('#filterYearStart');
        const yearEnd = modal.querySelector('#filterYearEnd');
        const submitBtn = modal.querySelector('#btnSubmitCustomFilter');
        const availBanner = modal.querySelector('#filterAvailabilityBanner');

        const cardRect = card ? card.getBoundingClientRect() : null;
        const yearRowRect = yearRow ? yearRow.getBoundingClientRect() : null;
        const yearStartRect = yearStart ? yearStart.getBoundingClientRect() : null;
        const yearEndRect = yearEnd ? yearEnd.getBoundingClientRect() : null;
        const submitRect = submitBtn ? submitBtn.getBoundingClientRect() : null;

        const countPills = Array.from(modal.querySelectorAll('.count-pill-card, .count-pill')).map(p => {
          const rect = p.getBoundingClientRect();
          const inp = p.querySelector('input');
          return { val: inp ? inp.value : '', width: Math.round(rect.width), height: Math.round(rect.height), top: Math.round(rect.top), left: Math.round(rect.left) };
        });

        const diffPills = Array.from(modal.querySelectorAll('.difficulty-pill-card, .difficulty-pill')).map(p => {
          const rect = p.getBoundingClientRect();
          const inp = p.querySelector('input');
          return { val: inp ? inp.value : '', width: Math.round(rect.width), height: Math.round(rect.height), top: Math.round(rect.top), left: Math.round(rect.left) };
        });

        const sourcePills = Array.from(modal.querySelectorAll('.source-pill-card, .source-pill')).map(p => {
          const rect = p.getBoundingClientRect();
          const inp = p.querySelector('input');
          return { val: inp ? inp.value : '', width: Math.round(rect.width), height: Math.round(rect.height), top: Math.round(rect.top), left: Math.round(rect.left) };
        });

        const bodyScrollWidth = document.documentElement.scrollWidth;
        const cardScrollWidth = card ? card.scrollWidth : 0;
        const cardClientWidth = card ? card.clientWidth : 0;

        return {
          innerWidth: window.innerWidth,
          bodyScrollWidth,
          card: {
            width: Math.round(cardRect.width),
            right: Math.round(cardRect.right),
            left: Math.round(cardRect.left),
            cardScrollWidth,
            cardClientWidth,
            overflows: (cardRect.right > window.innerWidth + 1) || (cardRect.left < -1)
          },
          yearRow: yearRowRect ? {
            width: Math.round(yearRowRect.width),
            right: Math.round(yearRowRect.right),
            overflowsCard: yearRowRect.right > (cardRect.right + 1),
            overflowsViewport: yearRowRect.right > (window.innerWidth + 1)
          } : null,
          yearEnd: yearEndRect ? {
            width: Math.round(yearEndRect.width),
            right: Math.round(yearEndRect.right),
            overflowsCard: yearEndRect.right > (cardRect.right + 1),
            overflowsViewport: yearEndRect.right > (window.innerWidth + 1)
          } : null,
          countPills,
          diffPills,
          sourcePills,
          submitBtn: submitRect ? {
            top: Math.round(submitRect.top),
            bottom: Math.round(submitRect.bottom),
            height: Math.round(submitRect.height),
            inViewport: submitRect.bottom <= window.innerHeight + 5
          } : null,
          availText: availBanner ? availBanner.innerText.trim() : null
        };
      })()`,
      awaitPromise: true,
      returnByValue: true
    });

    if (evalRes && evalRes.exceptionDetails) {
      console.log('Exception in evaluate:', evalRes.exceptionDetails);
    }
    const result = (evalRes && evalRes.result && evalRes.result.value) ? evalRes.result.value : (evalRes.result || {});
    console.log(`[Viewport: ${vp.name} (${vp.width}x${vp.height}px)]`);
    if (result.error) {
      console.log(`  ❌ Error: ${result.error}`);
      allPassed = false;
    } else {
      const cardOk = !result.card.overflows;
      const yearOk = result.yearRow && !result.yearRow.overflowsViewport && !result.yearRow.overflowsCard;
      const endOk = result.yearEnd && !result.yearEnd.overflowsViewport && !result.yearEnd.overflowsCard;
      const bodyOk = result.bodyScrollWidth <= vp.width + 1;

      if (!cardOk || !yearOk || !endOk || !bodyOk) {
        allPassed = false;
      }

      console.log(`  Card: width=${result.card.width}px, right=${result.card.right}px, overflows=${result.card.overflows}`);
      console.log(`  Year Grid: width=${result.yearRow ? result.yearRow.width : 'N/A'}px, right=${result.yearRow ? result.yearRow.right : 'N/A'}px, overflowsViewport=${result.yearRow ? result.yearRow.overflowsViewport : 'N/A'}`);
      console.log(`  Year End Select: width=${result.yearEnd ? result.yearEnd.width : 'N/A'}px, right=${result.yearEnd ? result.yearEnd.right : 'N/A'}px, overflowsViewport=${result.yearEnd ? result.yearEnd.overflowsViewport : 'N/A'}`);
      console.log(`  Body Scroll: ${result.bodyScrollWidth}px / Viewport: ${vp.width}px (Zero-Overflow: ${bodyOk})`);
      console.log(`  Availability Banner: "${result.availText ? result.availText.slice(0, 70) : ''}..."`);
      console.log(`  Count pills wrap rows:`, getRows(result.countPills));
      console.log(`  Difficulty pills wrap rows:`, getRows(result.diffPills));
      console.log(`  Source pills wrap rows:`, getRows(result.sourcePills));
      console.log(`  Submit button: inViewport=${result.submitBtn ? result.submitBtn.inViewport : false}, height=${result.submitBtn ? result.submitBtn.height : 0}px`);
    }
    console.log('----------------------------------------------------');
  }

  function getRows(pills) {
    const rows = {};
    pills.forEach(p => {
      rows[p.top] = rows[p.top] || [];
      rows[p.top].push(`${p.val} (${p.width}x${p.height}px)`);
    });
    return Object.values(rows).map(r => r.join(' | '));
  }

  ws.close();
  browserProcess.kill();
  server.close();
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  console.log(`\nOverall Custom Practice Layout Result: ${allPassed ? '✅ ALL VIEWPORTS PASS' : '❌ ISSUES DETECTED'}\n`);
  process.exit(allPassed ? 0 : 1);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
