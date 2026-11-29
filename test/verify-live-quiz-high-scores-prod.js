/**
 * ==============================================================================
 * BioBuddy - Verify Live Quiz High Scores Leaderboard on Production
 * File: test/verify-live-quiz-high-scores-prod.js
 * ==============================================================================
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const ARTIFACT_DIR = 'C:/Users/ACER/.gemini/antigravity/brain/042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const CDP_PORT = 9277;

let passed = 0;
let failed = 0;

function logPass(msg) {
  passed++;
  console.log(`  ✅ PASS: ${msg}`);
}

function logFail(msg, err) {
  failed++;
  console.error(`  ❌ FAIL: ${msg}`);
  if (err) console.error(err);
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

(async () => {
  console.log('\n======================================================================');
  console.log('🌐 VERIFYING LIVE PRODUCTION QUIZ HIGH SCORES LEADERBOARD');
  console.log('======================================================================\n');

  // --- Step 1: Live API checks ---
  console.log('--- 1. Live Quiz High Scores API Check (/api/quiz/leaderboard) ---');
  try {
    const res = await fetch(`${LIVE_URL}/api/quiz/leaderboard?t=${Date.now()}`);
    const data = await res.json();
    assert.strictEqual(data.ok, true);
    assert.strictEqual(data.leaderboard.length, 4, `Must return 4 qualifying scholars, got ${data.leaderboard.length}`);
    assert.strictEqual(data.leaderboard[0].displayName, 'Developer');
    assert.strictEqual(data.leaderboard[1].displayName, 'Dr. Ananya Sharma');
    assert.strictEqual(data.leaderboard[2].displayName, 'Siddhit Shenvi');
    assert.strictEqual(data.leaderboard[3].displayName, 'Priya Patel');

    // Verify tie-breaking: all scored 10/10, duration in ascending order (88s, 92s, 110s, 125s)
    assert.strictEqual(data.leaderboard[0].durationSeconds, 88);
    assert.strictEqual(data.leaderboard[1].durationSeconds, 92);
    assert.strictEqual(data.leaderboard[2].durationSeconds, 110);
    assert.strictEqual(data.leaderboard[3].durationSeconds, 125);

    logPass('1. Live /api/quiz/leaderboard returns all 4 qualifying scholars in duration tie-break order');
  } catch (err) {
    logFail('1. Live API check failed', err);
  }

  // --- Step 2: Headless Browser CDP Verification ---
  console.log('\n--- 2. Live Browser Rendering Across Accounts (CDP) ---');
  const browserBin = findBrowserBinary();
  const tmpProfile = path.join(__dirname, '../.tmp_cdp_quiz_prod_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${CDP_PORT}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    'about:blank'
  ], { stdio: 'ignore' });

  let wsUrl = null;
  for (let i = 0; i < 40; i++) {
    await sleep(300);
    try {
      const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find(t => t.type === 'page') || list[0];
        if (page && page.webSocketDebuggerUrl) {
          wsUrl = page.webSocketDebuggerUrl;
          break;
        }
      }
    } catch (_) {}
  }

  if (!wsUrl) {
    browserProcess.kill();
    throw new Error('Could not connect to browser CDP WebSocket');
  }

  const ws = new WebSocket(wsUrl);
  await new Promise(resolve => ws.onopen = resolve);

  let msgId = 1;
  function sendCDP(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = msgId++;
      const handler = (evt) => {
        try {
          const res = JSON.parse(evt.data);
          if (res.id === id) {
            ws.removeEventListener('message', handler);
            if (res.error) reject(new Error(res.error.message));
            else resolve(res.result);
          }
        } catch (_) {}
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async function evalJs(expr) {
    const res = await sendCDP('Runtime.evaluate', {
      expression: expr,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(`CDP Eval Error: ${JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result ? res.result.value : undefined;
  }

  try {
    await sendCDP('Page.enable');
    await sendCDP('Runtime.enable');
    await sendCDP('DOM.enable');
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    await sendCDP('Page.navigate', { url: `${LIVE_URL}` });
    await sleep(4000);

    // Setup signed-in session function
    const authenticateInBrowser = async (userObj) => {
      await evalJs(`
        (() => {
          const splash = document.getElementById('appOpeningScreen');
          if (splash) splash.remove();
          const loader = document.getElementById('app-loading-screen') || document.getElementById('loader');
          if (loader) loader.style.display = 'none';

          if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
          const devUser = ${JSON.stringify(userObj)};
          window.BioBuddyAuth.user = devUser;
          window.BioBuddyAuth.session = { access_token: 'fake_test_jwt' };
          window.BioBuddyAuth.getUser = () => devUser;
          window.BioBuddyAuth.isAuthenticated = () => true;
          window.BioBuddyAuth.isEmailVerified = () => true;

          const authBtn = document.getElementById('topbarAuthBtn');
          const userControl = document.getElementById('topbarUserControl');
          const userName = document.getElementById('topbarUserName');
          if (authBtn) authBtn.style.setProperty('display', 'none', 'important');
          if (userControl) userControl.style.setProperty('display', 'inline-flex', 'important');
          if (userName) userName.textContent = devUser.user_metadata?.full_name || 'Scholar';

          // Navigate to leaderboard
          window.location.hash = '#leaderboard';
          window.dispatchEvent(new HashChangeEvent('hashchange'));
        })()
      `);
    };

    // A. Simulate Admin Account (Developer)
    console.log('--- Testing Admin Account Session (Developer) ---');
    await authenticateInBrowser({
      id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
      email: 'rm0212174@gmail.com',
      user_metadata: { full_name: 'Developer' }
    });

    // Wait for leaderboard table rows
    for (let i = 0; i < 20; i++) {
      await sleep(500);
      const count = await evalJs(`document.querySelectorAll('#leaderboardTableBody tr').length`);
      if (count >= 4) break;
    }

    const adminData = await evalJs(`
      (() => {
        const rows = Array.from(document.querySelectorAll('#leaderboardTableBody tr'));
        return {
          rowCount: rows.length,
          rows: rows.map(r => ({
            text: r.innerText.trim(),
            hasYouBadge: Boolean(r.querySelector('.you-badge')),
            isCurrentStudentRow: r.classList.contains('current-student-row')
          })),
          myRankPos: document.getElementById('myRankPos')?.textContent
        };
      })()
    `);

    assert.strictEqual(adminData.rowCount, 4, `Admin MUST see all 4 scholars in Quiz High Scores, got ${adminData.rowCount}`);
    assert(adminData.rows[0].text.includes('Developer'), 'Row 1 must be Developer');
    assert.strictEqual(adminData.rows[0].hasYouBadge, true, 'Row 1 (Developer) must display YOU badge');
    assert.strictEqual(adminData.rows[1].hasYouBadge, false, 'Row 2 must not display YOU badge');
    assert.strictEqual(adminData.rows[2].hasYouBadge, false, 'Row 3 must not display YOU badge');
    assert.strictEqual(adminData.rows[3].hasYouBadge, false, 'Row 4 must not display YOU badge');
    assert(adminData.rows[1].text.includes('Dr. Ananya Sharma'), 'Row 2 must be Dr. Ananya Sharma');
    assert(adminData.rows[2].text.includes('Siddhit Shenvi'), 'Row 3 must be Siddhit Shenvi');
    assert(adminData.rows[3].text.includes('Priya Patel'), 'Row 4 must be Priya Patel');
    assert.strictEqual(adminData.myRankPos, '#1', 'Admin rank badge must show #1');
    logPass('2A. Admin (Developer) sees all 4 scholars in Quiz High Scores with YOU badge on Rank #1');

    // Capture Desktop Admin Screenshot (1440px)
    const adminDesktopShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    const adminDesktopFile = path.join(ARTIFACT_DIR, 'live-quiz-leaderboard-admin-desktop-1440.png');
    fs.writeFileSync(adminDesktopFile, Buffer.from(adminDesktopShot.data, 'base64'));
    console.log(`     Saved desktop screenshot: ${adminDesktopFile}`);

    // Capture Mobile Admin Screenshot (390px)
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(1000);
    const adminMobileShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    const adminMobileFile = path.join(ARTIFACT_DIR, 'live-quiz-leaderboard-admin-mobile-390.png');
    fs.writeFileSync(adminMobileFile, Buffer.from(adminMobileShot.data, 'base64'));
    console.log(`     Saved mobile screenshot: ${adminMobileFile}`);

    // B. Switch back to Desktop for Student Account (Siddhit Shenvi)
    console.log('\n--- Testing Student Account Session (Siddhit Shenvi) ---');
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await authenticateInBrowser({
      id: 'a22fb827-6969-47e2-a135-104f1100aa7f',
      email: 'siddhitshenvi2002@gmail.com',
      user_metadata: { full_name: 'Siddhit Shenvi' }
    });

    await sleep(2000);

    const studentData = await evalJs(`
      (() => {
        const rows = Array.from(document.querySelectorAll('#leaderboardTableBody tr'));
        return {
          rowCount: rows.length,
          rows: rows.map(r => ({
            text: r.innerText.trim(),
            hasYouBadge: Boolean(r.querySelector('.you-badge')),
            isCurrentStudentRow: r.classList.contains('current-student-row')
          })),
          myRankPos: document.getElementById('myRankPos')?.textContent
        };
      })()
    `);

    assert.strictEqual(studentData.rowCount, 4, `Student MUST see all 4 scholars, got ${studentData.rowCount}`);
    assert.strictEqual(studentData.rows[0].hasYouBadge, false, 'Row 1 (Developer) must NOT have YOU badge');
    assert.strictEqual(studentData.rows[1].hasYouBadge, false, 'Row 2 (Dr. Ananya) must NOT have YOU badge');
    assert.strictEqual(studentData.rows[2].hasYouBadge, true, 'Row 3 (Siddhit Shenvi) MUST have YOU badge');
    assert.strictEqual(studentData.rows[3].hasYouBadge, false, 'Row 4 (Priya Patel) must NOT have YOU badge');
    assert.strictEqual(studentData.myRankPos, '#3', 'Siddhit rank position must show #3');
    logPass('2B. Student (Siddhit Shenvi) sees all 4 scholars in Quiz High Scores with YOU badge on Rank #3');

    // Capture Student Desktop Screenshot (1440px)
    const studentDesktopShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    const studentDesktopFile = path.join(ARTIFACT_DIR, 'live-quiz-leaderboard-siddhit-desktop-1440.png');
    fs.writeFileSync(studentDesktopFile, Buffer.from(studentDesktopShot.data, 'base64'));
    console.log(`     Saved student desktop screenshot: ${studentDesktopFile}`);

    // C. Verify Scholar XP Standings Tab
    console.log('\n--- Testing Scholar XP Standings Tab ---');
    await evalJs(`
      (() => {
        const previewBtn = document.getElementById('lbTabPreview');
        if (previewBtn) previewBtn.click();
      })()
    `);

    await sleep(2000);

    const xpData = await evalJs(`
      (() => {
        const rows = Array.from(document.querySelectorAll('#leaderboardTableBody tr'));
        return {
          rowCount: rows.length,
          rows: rows.map(r => r.innerText.trim())
        };
      })()
    `);

    assert(xpData.rowCount >= 4, `Scholar XP Standings must have at least 4 scholars, got ${xpData.rowCount}`);
    logPass(`2C. Scholar XP Standings verified: renders ${xpData.rowCount} active scholars`);

    // Capture Scholar XP Standings Screenshot (1440px)
    const xpDesktopShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    const xpDesktopFile = path.join(ARTIFACT_DIR, 'live-xp-leaderboard-desktop-1440.png');
    fs.writeFileSync(xpDesktopFile, Buffer.from(xpDesktopShot.data, 'base64'));
    console.log(`     Saved XP desktop screenshot: ${xpDesktopFile}`);

  } catch (err) {
    logFail('Browser live verification error', err);
  } finally {
    ws.close();
    browserProcess.kill();
  }

  console.log('\n======================================================================');
  console.log(`Live Verification Finished: ${passed} Passed, ${failed} Failed.`);
  console.log('======================================================================\n');

  if (failed > 0) process.exit(1);
})();
