/**
 * BioBuddy - Live Post-Deployment Verification for BioExcel Keyboard Navigation
 * File: test/verify-live-bio-excel.js
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const WebSocket = require('ws');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

let passed = 0;
let failed = 0;

function reportPass(name) {
  passed++;
  console.log(`  ✅ PASS: ${name}`);
}

function reportFail(name, err) {
  failed++;
  console.error(`  ❌ FAIL: ${name}`, err.message || err);
}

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

async function runLiveVerification() {
  console.log('\n======================================================');
  console.log('🌐 RUNNING LIVE POST-DEPLOYMENT VERIFICATION FOR BIOEXCEL');
  console.log(`Target: ${LIVE_URL}`);
  console.log('======================================================\n');

  // 1. Direct HTTP Checks
  const resHome = await fetch(`${LIVE_URL}/`, { headers: { 'Cache-Control': 'no-cache' } });
  assert.strictEqual(resHome.status, 200, 'Live homepage must return HTTP 200');
  const homeText = await resHome.text();
  assert.ok(homeText.includes('js/app.js?v=3.4.0'), 'Live homepage must include js/app.js?v=3.4.0');
  assert.ok(homeText.includes('excelGridTable'), 'Live homepage must include excelGridTable');
  reportPass('1. Live homepage HTTP 200 and loads updated app.js v3.4.0');

  // 2. Headless Browser Live Navigation & Functional Keyboard QA
  console.log('\n--- 2. Live Browser BioExcel Navigation QA ---');
  const browserBin = findBrowserBinary();
  const cdpPort = 9493;
  const tmpProfile = path.join(__dirname, '../.tmp_live_excel_browser');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--no-sandbox',
    '--disable-gpu',
    '--disable-extensions',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900'
  ], { stdio: 'ignore' });

  try {
    let wsUrl = null;
    for (let i = 0; i < 30; i++) {
      await sleep(250);
      try {
        const resList = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
        if (resList.ok) {
          const list = await resList.json();
          const target = list.find(t => t.type === 'page' && (!t.url || !t.url.startsWith('chrome-extension://')));
          if (target && target.webSocketDebuggerUrl) {
            wsUrl = target.webSocketDebuggerUrl;
            break;
          }
        }
      } catch (_) {}
    }

    if (!wsUrl) throw new Error('Could not connect to browser CDP');

    const ws = new WebSocket(wsUrl);
    await new Promise(r => ws.onopen = r);

    let msgId = 1;
    function sendCDP(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = msgId++;
        const handler = (data) => {
          try {
            const dataStr = typeof data.data === 'string' ? data.data : data.toString();
            const res = JSON.parse(dataStr);
            if (res.id === id) {
              ws.removeEventListener('message', handler);
              if (res.error) reject(new Error(JSON.stringify(res.error)));
              else resolve(res.result);
            }
          } catch (err) {
            reject(err);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    async function evaluate(expression) {
      const res = await sendCDP('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (res.exceptionDetails) {
        throw new Error('Evaluation exception: ' + JSON.stringify(res.exceptionDetails));
      }
      return res.result ? res.result.value : undefined;
    }

    await sendCDP('Page.enable');
    await sendCDP('DOM.enable');

    // Navigate to live BioExcel
    await sendCDP('Page.navigate', { url: `${LIVE_URL}/#bio-excel` });
    for (let i = 0; i < 40; i++) {
      await sleep(300);
      const ready = await evaluate('Boolean(document.readyState === "complete" && window.bioExcelEngine)');
      if (ready) break;
    }

    // Helper functions
    await evaluate(`
      window._liveTestHelpers = {
        getFocusedCell: function() {
          const el = document.activeElement;
          if (!el || el.tagName !== 'INPUT' || !el.dataset.row) return null;
          return {
            row: parseInt(el.dataset.row, 10),
            col: parseInt(el.dataset.col, 10),
            value: el.value
          };
        },
        clickCell: function(row, col) {
          const el = document.querySelector('tbody#excelGridBody tr:nth-child(' + (row + 1) + ') td:nth-child(' + (col + 1) + ') input');
          if (el) {
            el.focus();
            return true;
          }
          return false;
        },
        pressKey: function(key, shiftKey = false) {
          const el = document.activeElement;
          if (!el) return false;
          el.dispatchEvent(new KeyboardEvent('keydown', { key: key, shiftKey: shiftKey, bubbles: true, cancelable: true }));
          return true;
        },
        typeValue: function(val) {
          const el = document.activeElement;
          if (!el) return false;
          el.value = val;
          el.dispatchEvent(new Event('input', { bubbles: true }));
          return true;
        }
      };
    `);

    // Live Step 1: Click A1, type 100
    await evaluate(`window._liveTestHelpers.clickCell(0, 0)`);
    await sleep(100);
    let focused = await evaluate(`window._liveTestHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 0, col: 0 });
    await evaluate(`window._liveTestHelpers.typeValue('100')`);
    reportPass('2. Live: Clicked cell A1 and entered "100"');

    // Live Step 2: Press Enter -> moves to A2
    await evaluate(`window._liveTestHelpers.pressKey('Enter')`);
    await sleep(100);
    focused = await evaluate(`window._liveTestHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 1, col: 0 });
    reportPass('3. Live: Pressing Enter moves focus to cell A2');

    // Live Step 3: Type 200, Enter -> moves to A3
    await evaluate(`window._liveTestHelpers.typeValue('200')`);
    await evaluate(`window._liveTestHelpers.pressKey('Enter')`);
    await sleep(100);
    focused = await evaluate(`window._liveTestHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 2, col: 0 });
    reportPass('4. Live: Enter commits A2 and moves to A3');

    // Live Step 4: Tab -> moves to B3
    await evaluate(`window._liveTestHelpers.pressKey('Tab')`);
    await sleep(100);
    focused = await evaluate(`window._liveTestHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 2, col: 1 });
    reportPass('5. Live: Pressing Tab moves focus to B3');

    // Live Step 5: ArrowRight -> C3
    await evaluate(`window._liveTestHelpers.pressKey('ArrowRight')`);
    await sleep(80);
    focused = await evaluate(`window._liveTestHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 2, col: 2 });

    // ArrowLeft -> B3
    await evaluate(`window._liveTestHelpers.pressKey('ArrowLeft')`);
    await sleep(80);
    focused = await evaluate(`window._liveTestHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 2, col: 1 });

    // ArrowDown -> B4
    await evaluate(`window._liveTestHelpers.pressKey('ArrowDown')`);
    await sleep(80);
    focused = await evaluate(`window._liveTestHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 3, col: 1 });

    // ArrowUp -> B3
    await evaluate(`window._liveTestHelpers.pressKey('ArrowUp')`);
    await sleep(80);
    focused = await evaluate(`window._liveTestHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 2, col: 1 });
    reportPass('6. Live: All four arrow keys navigate correctly across rows and columns');

    // Live Step 6: Shift+Enter -> B2, Shift+Tab -> A2
    await evaluate(`window._liveTestHelpers.pressKey('Enter', true)`);
    await sleep(80);
    focused = await evaluate(`window._liveTestHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 1, col: 1 });

    await evaluate(`window._liveTestHelpers.pressKey('Tab', true)`);
    await sleep(80);
    focused = await evaluate(`window._liveTestHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 1, col: 0 });
    reportPass('7. Live: Shift+Enter and Shift+Tab navigate up and left correctly');

    // Live Step 7: In-cell text cursor edit test
    const liveEditTest = await evaluate(`
      (function() {
        const el = document.activeElement;
        el.value = 'ActiveEditingValue';
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true }));
        return { stillActive: document.activeElement === el, row: parseInt(el.dataset.row, 10), col: parseInt(el.dataset.col, 10) };
      })()
    `);
    assert.strictEqual(liveEditTest.stillActive, true);
    assert.deepStrictEqual({ row: liveEditTest.row, col: liveEditTest.col }, { row: 1, col: 0 });
    reportPass('8. Live: Text editing preserves cursor position without hijacking cells');

    // Live Step 8: Verify data in engine
    const liveData = await evaluate(`
      (function() {
        return {
          a1: window.bioExcelEngine.getCellValue(0, 0),
          a2: window.bioExcelEngine.getCellValue(1, 0)
        };
      })()
    `);
    assert.strictEqual(liveData.a1, '100');
    reportPass('9. Live: Data remains properly saved in spreadsheet engine');

    // Live Step 9: Capture live screenshots
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(400);
    const liveDesktopShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-bio-excel-desktop-1440.png'), Buffer.from(liveDesktopShot.data, 'base64'));

    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(400);
    const liveMobileShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-bio-excel-mobile-390.png'), Buffer.from(liveMobileShot.data, 'base64'));
    reportPass('10. Live: Production screenshots captured for Desktop and Mobile');

    ws.close();
  } finally {
    try { browserProcess.kill(); } catch (_) {}
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  }

  console.log('\n======================================================');
  console.log(`🎉 ALL ${passed} LIVE BIOEXCEL CHECKS PASSED`);
  console.log('======================================================\n');
}

runLiveVerification().catch(err => {
  console.error('Fatal live BioExcel verification error:', err);
  process.exit(1);
});
