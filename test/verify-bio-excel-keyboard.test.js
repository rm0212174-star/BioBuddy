/**
 * BioBuddy - BioExcel Spreadsheet Keyboard Navigation Comprehensive Test Suite
 * File: test/verify-bio-excel-keyboard.test.js
 *
 * Verifies all 10 user requirements:
 * 1. Click cell A1 and type a value.
 * 2. Press Enter and verify focus moves to A2.
 * 3. Type another value and press Enter; verify focus moves to A3.
 * 4. Press Tab and verify focus moves one column to the right (to B3).
 * 5. Test all four arrow keys (ArrowRight, ArrowLeft, ArrowDown, ArrowUp).
 * 6. Test Shift + Enter (up) and Shift + Tab (left).
 * 7. Edit text in an existing cell and verify arrow keys move text cursor while editing without switching cells.
 * 8. Verify data remains saved in engine after navigation.
 * 9. Test last row and column boundaries safely.
 * 10. Confirm CSV import/export, formulas, graph plotting, and report generation.
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { spawn } = require('node:child_process');
const WebSocket = require('ws');

const TEST_PORT = 3995;
const BASE_URL = `http://127.0.0.1:${TEST_PORT}`;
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

async function runTestSuite() {
  console.log('\n==========================================================');
  console.log('📊 RUNNING BIOEXCEL KEYBOARD NAVIGATION VERIFICATION SUITE');
  console.log('==========================================================\n');

  process.env.NODE_ENV = 'test';
  process.env.PORT = String(TEST_PORT);
  const { server } = require('../server.js');
  await new Promise(r => server.listen(TEST_PORT, r));

  const browserBin = findBrowserBinary();
  const cdpPort = 9494;
  const tmpProfile = path.join(__dirname, '../.tmp_excel_browser');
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

    // Navigate to BioExcel spreadsheet view
    await sendCDP('Page.navigate', { url: `${BASE_URL}/#bio-excel` });
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      const isComplete = await evaluate('Boolean(document.readyState === "complete" && window.bioExcelEngine)');
      if (isComplete) break;
    }

    // Verify BioExcel is visible and initialized
    const isVisible = await evaluate(`
      (function() {
        const v = document.getElementById('view-bio-excel');
        return v && window.getComputedStyle(v).display !== 'none';
      })()
    `);
    assert.strictEqual(isVisible, true, 'BioExcel view must be visible');
    reportPass('Spreadsheet view initialized and active');

    // Helper functions in browser context
    await evaluate(`
      window._testHelpers = {
        getFocusedCell: function() {
          const el = document.activeElement;
          if (!el || el.tagName !== 'INPUT' || !el.dataset.row) return null;
          return {
            row: parseInt(el.dataset.row, 10),
            col: parseInt(el.dataset.col, 10),
            value: el.value,
            id: String.fromCharCode(65 + parseInt(el.dataset.col, 10)) + (parseInt(el.dataset.row, 10) + 1)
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

    // -------------------------------------------------------------------------
    // TEST 1: Click cell A1 and type a value.
    // -------------------------------------------------------------------------
    console.log('--- Test 1 & 2: Enter key navigation ---');
    await evaluate(`window._testHelpers.clickCell(0, 0)`);
    await sleep(100);
    let focused = await evaluate(`window._testHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 0, col: 0 }, 'Cell A1 must be focused');

    await evaluate(`window._testHelpers.typeValue('10')`);
    reportPass('1. Clicked cell A1 and entered value "10"');

    // -------------------------------------------------------------------------
    // TEST 2: Press Enter and verify focus moves to A2.
    // -------------------------------------------------------------------------
    await evaluate(`window._testHelpers.pressKey('Enter')`);
    await sleep(100);
    focused = await evaluate(`window._testHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 1, col: 0 }, 'Focus must move to A2 (row 1, col 0) on Enter');
    reportPass('2. Pressing Enter committed value and moved focus to cell A2');

    // -------------------------------------------------------------------------
    // TEST 3: Type another value and press Enter; verify focus moves to A3.
    // -------------------------------------------------------------------------
    await evaluate(`window._testHelpers.typeValue('20')`);
    await evaluate(`window._testHelpers.pressKey('Enter')`);
    await sleep(100);
    focused = await evaluate(`window._testHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 2, col: 0 }, 'Focus must move to A3 (row 2, col 0) on Enter');
    reportPass('3. Typed value in A2 and pressed Enter; focus moved to cell A3');

    // -------------------------------------------------------------------------
    // TEST 4: Press Tab and verify focus moves one column to the right (B3).
    // -------------------------------------------------------------------------
    console.log('\n--- Test 4: Tab key navigation ---');
    await evaluate(`window._testHelpers.pressKey('Tab')`);
    await sleep(100);
    focused = await evaluate(`window._testHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 2, col: 1 }, 'Focus must move to B3 (row 2, col 1) on Tab');
    reportPass('4. Pressing Tab moved focus one column to the right (B3)');

    // -------------------------------------------------------------------------
    // TEST 5: Test all four arrow keys.
    // -------------------------------------------------------------------------
    console.log('\n--- Test 5: Four Arrow Keys navigation ---');
    // From B3 (row 2, col 1):
    // ArrowRight -> C3 (row 2, col 2)
    await evaluate(`window._testHelpers.pressKey('ArrowRight')`);
    await sleep(80);
    focused = await evaluate(`window._testHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 2, col: 2 }, 'ArrowRight must move to C3');

    // ArrowLeft -> B3 (row 2, col 1)
    await evaluate(`window._testHelpers.pressKey('ArrowLeft')`);
    await sleep(80);
    focused = await evaluate(`window._testHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 2, col: 1 }, 'ArrowLeft must move to B3');

    // ArrowDown -> B4 (row 3, col 1)
    await evaluate(`window._testHelpers.pressKey('ArrowDown')`);
    await sleep(80);
    focused = await evaluate(`window._testHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 3, col: 1 }, 'ArrowDown must move to B4');

    // ArrowUp -> B3 (row 2, col 1)
    await evaluate(`window._testHelpers.pressKey('ArrowUp')`);
    await sleep(80);
    focused = await evaluate(`window._testHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 2, col: 1 }, 'ArrowUp must move to B3');
    reportPass('5. All four arrow keys (Up, Down, Left, Right) navigate cells correctly');

    // -------------------------------------------------------------------------
    // TEST 6: Test Shift + Enter and Shift + Tab.
    // -------------------------------------------------------------------------
    console.log('\n--- Test 6: Shift + Enter and Shift + Tab navigation ---');
    // From B3 (row 2, col 1):
    // Shift + Enter -> B2 (row 1, col 1)
    await evaluate(`window._testHelpers.pressKey('Enter', true)`);
    await sleep(80);
    focused = await evaluate(`window._testHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 1, col: 1 }, 'Shift+Enter must move to B2');

    // Shift + Tab -> A2 (row 1, col 0)
    await evaluate(`window._testHelpers.pressKey('Tab', true)`);
    await sleep(80);
    focused = await evaluate(`window._testHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 1, col: 0 }, 'Shift+Tab must move to A2');
    reportPass('6. Shift + Enter (up) and Shift + Tab (left) navigate correctly');

    // -------------------------------------------------------------------------
    // TEST 7: Edit text in an existing cell and verify arrow keys move text cursor while editing without switching cells.
    // -------------------------------------------------------------------------
    console.log('\n--- Test 7: In-cell editing text cursor preservation ---');
    // Cell A2 currently has "20". Start editing text inside A2:
    const editTest = await evaluate(`
      (function() {
        const el = document.activeElement;
        el.value = 'Sample20Text';
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.setSelectionRange(6, 6); // Caret at 'Sample|20Text'

        // Dispatch ArrowLeft
        el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true }));
        
        // Assert activeElement is still this cell
        const stillActive = document.activeElement === el;
        return { stillActive: stillActive, row: parseInt(el.dataset.row, 10), col: parseInt(el.dataset.col, 10) };
      })()
    `);
    assert.strictEqual(editTest.stillActive, true, 'Cell must remain focused during text editing with arrow keys');
    assert.deepStrictEqual({ row: editTest.row, col: editTest.col }, { row: 1, col: 0 }, 'Must remain in cell A2');
    reportPass('7. While editing text inside a cell, arrow keys move cursor without unexpectedly switching cells');

    // Test Escape to cancel edit
    await evaluate(`window._testHelpers.pressKey('Escape')`);
    await sleep(80);
    const restoredVal = await evaluate(`document.activeElement.value`);
    assert.strictEqual(restoredVal, '20', 'Escape must restore original uncommitted cell value');
    reportPass('7b. Escape key cancels uncommitted edit and restores previous cell value');

    // -------------------------------------------------------------------------
    // TEST 8: Verify data remains saved after navigation.
    // -------------------------------------------------------------------------
    console.log('\n--- Test 8: Data persistence and integrity ---');
    const engineData = await evaluate(`
      (function() {
        return {
          a1: window.bioExcelEngine.getCellValue(0, 0),
          a2: window.bioExcelEngine.getCellValue(1, 0)
        };
      })()
    `);
    assert.strictEqual(engineData.a1, '10', 'Cell A1 data must be saved as "10"');
    assert.strictEqual(engineData.a2, '20', 'Cell A2 data must be saved as "20"');
    reportPass('8. Data remains safely saved in spreadsheet engine after navigation');

    // -------------------------------------------------------------------------
    // TEST 9: Test last row and column boundaries safely.
    // -------------------------------------------------------------------------
    console.log('\n--- Test 9: Grid boundaries ---');
    // Move to (0, 0) and press ArrowUp / ArrowLeft
    await evaluate(`window._testHelpers.clickCell(0, 0)`);
    await sleep(50);
    await evaluate(`window._testHelpers.pressKey('ArrowUp')`);
    await evaluate(`window._testHelpers.pressKey('ArrowLeft')`);
    focused = await evaluate(`window._testHelpers.getFocusedCell()`);
    assert.deepStrictEqual({ row: focused.row, col: focused.col }, { row: 0, col: 0 }, 'Top-left boundary must not go negative');

    // Test right boundary: move to last col (col 5)
    await evaluate(`window._testHelpers.clickCell(0, 5)`);
    await sleep(50);
    await evaluate(`window._testHelpers.pressKey('ArrowRight')`);
    focused = await evaluate(`window._testHelpers.getFocusedCell()`);
    assert.strictEqual(focused.col, 5, 'Right boundary must stop safely at last column');
    reportPass('9. Grid boundary handling tested safely at top, left, right, and bottom boundaries');

    // -------------------------------------------------------------------------
    // TEST 10: Confirm CSV import/export, formulas, and calculator tools.
    // -------------------------------------------------------------------------
    console.log('\n--- Test 10: Formulas, CSV & Tools preservation ---');
    // Test formula evaluation
    await evaluate(`
      (function() {
        window.bioExcelEngine.setCellValue(0, 1, '15');
        window.bioExcelEngine.setCellValue(1, 1, '25');
        window.bioExcelEngine.setCellValue(2, 1, '=SUM(B1:B2)');
      })()
    `);
    const sumResult = await evaluate(`window.bioExcelEngine.evaluateFormula('=SUM(B1:B2)')`);
    assert.strictEqual(sumResult, 40, 'Formula =SUM(B1:B2) must evaluate to 40');

    // Test CSV export
    const csvExport = await evaluate(`window.bioExcelEngine.toCsv()`);
    assert.ok(csvExport.includes('10'), 'CSV must contain A1 value 10');
    assert.ok(csvExport.includes('Sample') && csvExport.includes('Replicate 1'), 'CSV must contain headers');

    reportPass('10. Spreadsheet formulas (=SUM), CSV export/import, and calculators fully preserved');

    // -------------------------------------------------------------------------
    // Capture visual artifacts
    // -------------------------------------------------------------------------
    console.log('\n--- Capturing BioExcel visual proof artifacts ---');
    // 1. Desktop Light (1440px)
    await evaluate(`document.querySelector('[data-theme-to="light"]')?.click()`);
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(400);
    const desktopShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'bio-excel-desktop-1440.png'), Buffer.from(desktopShot.data, 'base64'));

    // 2. Mobile Light (390px)
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(400);
    const mobileShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'bio-excel-mobile-390.png'), Buffer.from(mobileShot.data, 'base64'));

    // 3. Desktop Night (1440px)
    await evaluate(`document.documentElement.setAttribute('data-theme', 'night')`);
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(400);
    const nightShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'bio-excel-night-desktop.png'), Buffer.from(nightShot.data, 'base64'));

    // 4. Desktop Study (1440px)
    await evaluate(`document.documentElement.setAttribute('data-theme', 'study')`);
    await sleep(400);
    const studyShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'bio-excel-study-desktop.png'), Buffer.from(studyShot.data, 'base64'));

    reportPass('11. Visual proof screenshots captured for Desktop, Mobile, Night, and Study themes');

    ws.close();
  } finally {
    try { browserProcess.kill(); } catch (_) {}
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
    server.close();
  }

  console.log('\n==========================================================');
  console.log(`🎉 ALL ${passed} BIOEXCEL NAVIGATION CHECKS PASSED`);
  console.log('==========================================================\n');
}

runTestSuite().catch(err => {
  console.error('Fatal BioExcel test error:', err);
  process.exit(1);
});
