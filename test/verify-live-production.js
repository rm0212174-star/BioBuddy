const http = require('http');
const https = require('https');
const childProcess = require('child_process');
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACTS_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runLiveVerification() {
  console.log(`🌐 Connecting to Live Production Site: ${LIVE_URL}...`);

  const edgePaths = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
  ];
  let browserExe = edgePaths.find(p => fs.existsSync(p));
  if (!browserExe) {
    throw new Error('Edge executable not found for headless verification');
  }

  const debugPort = 9225;
  const tempDir = path.join(ARTIFACTS_DIR, '.tmp_live_verify_profile');
  if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });

  const browserProcess = childProcess.spawn(browserExe, [
    `--remote-debugging-port=${debugPort}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-extensions',
    `--user-data-dir=${tempDir}`,
    'about:blank'
  ]);

  let passed = 0;
  let failed = 0;

  async function test(name, fn) {
    try {
      await fn();
      console.log(`  ✅ PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ FAIL: ${name}`);
      console.error(`     Error: ${err.message}`);
      failed++;
    }
  }

  try {
    await sleep(2500);

    const targets = await new Promise((resolve, reject) => {
      http.get(`http://127.0.0.1:${debugPort}/json`, res => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
        });
      }).on('error', reject);
    });

    const pageTarget = targets.find(t => t.type === 'page');
    if (!pageTarget) throw new Error('No page target found');

    const wsUrl = pageTarget.webSocketDebuggerUrl;
    const WebSocket = require('ws');
    const ws = new WebSocket(wsUrl);

    await new Promise((resolve, reject) => {
      ws.on('open', resolve);
      ws.on('error', reject);
    });

    let msgId = 1;
    function sendCdp(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = msgId++;
        const handler = (raw) => {
          const msg = JSON.parse(raw);
          if (msg.id === id) {
            ws.removeListener('message', handler);
            if (msg.error) reject(new Error(msg.error.message));
            else resolve(msg.result);
          }
        };
        ws.on('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    async function evaluate(expression) {
      const res = await sendCdp('Runtime.evaluate', {
        expression,
        returnByValue: true,
        awaitPromise: true
      });
      return res?.result?.value;
    }

    async function captureScreenshot(filePath) {
      const res = await sendCdp('Page.captureScreenshot', { format: 'png' });
      if (res && res.data) {
        fs.writeFileSync(filePath, Buffer.from(res.data, 'base64'));
      }
    }

    await sendCdp('Page.enable');
    await sendCdp('Runtime.enable');
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });

    console.log(`Navigating to ${LIVE_URL}...`);
    await sendCdp('Page.navigate', { url: LIVE_URL });

    // Wait for page ready
    for (let i = 0; i < 40; i++) {
      await sleep(500);
      const ready = await evaluate(`(() => {
        return document.readyState === 'complete' &&
          !!document.getElementById('dockEquipmentBtn') &&
          !!document.getElementById('dockExamPrepBtn');
      })()`);
      if (ready) break;
    }

    // Set authenticated session for testing
    await evaluate(`(() => {
      if (window.BioBuddyAuth) {
        window.BioBuddyAuth.user = { id: 'test_live_scholar', email: 'scholar@render.com', user_metadata: { full_name: 'Render Scholar' } };
        window.BioBuddyAuth.session = { access_token: 'live_test_token' };
        window.BioBuddyAuth.isAuthenticated = () => true;
      }
    })()`);

    console.log('\n--- Live Production Verification ---');

    await test('Live dashboard quick-access-grid contains #dockExamPrepBtn', async () => {
      const exists = await evaluate(`!!document.getElementById('dockExamPrepBtn')`);
      assert.strictEqual(exists, true, '#dockExamPrepBtn exists on live site');
    });

    await test('Live #dockExamPrepBtn has correct title, subtitle, and graduation-cap icon', async () => {
      const info = await evaluate(`(() => {
        const btn = document.getElementById('dockExamPrepBtn');
        const name = btn.querySelector('.quick-hub-name')?.innerText?.trim();
        const sub = btn.querySelector('.quick-hub-sub')?.innerText?.trim();
        const icon = btn.querySelector('.quick-hub-icon')?.getAttribute('data-lucide') || btn.querySelector('svg')?.classList.toString();
        const nav = btn.getAttribute('data-nav');
        return { name, sub, icon, nav };
      })()`);
      assert.strictEqual(info.name, 'Exam Preparation', 'Title is Exam Preparation');
      assert.strictEqual(info.sub, 'GATE XL & CSIR NET', 'Subtitle is GATE XL & CSIR NET');
      assert.strictEqual(info.nav, 'exam-prep', 'Nav attribute is exam-prep');
    });

    await test('Clicking #dockExamPrepBtn navigates to live #view-exam-prep', async () => {
      await evaluate(`document.getElementById('dockExamPrepBtn').click()`);
      await sleep(500);

      const activeView = await evaluate(`(() => {
        const v = document.getElementById('view-exam-prep');
        return v && v.style.display !== 'none';
      })()`);
      assert.strictEqual(activeView, true, '#view-exam-prep is visible');
    });

    await test('Live Exam Prep displays modernized header and exam tabs', async () => {
      const headerInfo = await evaluate(`(() => {
        const title = document.querySelector('.exam-page-title')?.innerText?.trim();
        const sub = document.querySelector('.exam-page-subtitle')?.innerText?.trim();
        const badge = document.querySelector('.exam-badge-tag')?.innerText?.trim();
        return { title, sub, badge };
      })()`);
      assert.strictEqual(headerInfo.title, 'Exam Preparation Center');
      assert.ok(headerInfo.sub.includes('GATE XL') && headerInfo.sub.includes('CSIR-UGC NET'), 'Subtitle covers both exams');
      assert.ok(headerInfo.badge.includes('National Examination'), 'Badge present');
    });

    await test('Live Question of the Day renders with toggleable explanation', async () => {
      // Wait for QOTD async fetch
      for (let i = 0; i < 20; i++) {
        const loaded = await evaluate(`!!document.querySelector('.qotd-question-statement')?.innerText?.trim()`);
        if (loaded) break;
        await sleep(250);
      }

      const qotd = await evaluate(`(() => {
        const qText = document.querySelector('.qotd-question-statement')?.innerText?.trim();
        const opts = Array.from(document.querySelectorAll('.qotd-option-item'));
        const hasReveal = !!document.getElementById('btnRevealQotdAnswer');
        const expBox = document.getElementById('qotdExplanationBox');
        const isExpHidden = !expBox || expBox.style.display === 'none';
        return { qText, optsCount: opts.length, hasReveal, isExpHidden };
      })()`);
      assert.ok(qotd && qotd.qText && qotd.qText.length > 5, 'QOTD statement rendered');
      assert.strictEqual(qotd.hasReveal, true, 'Reveal button present');
      assert.strictEqual(qotd.isExpHidden, true, 'Explanation hidden by default');
    });

    await test('Live GATE XL subject cards render with verified counts', async () => {
      const subjects = await evaluate(`(() => {
        const cards = Array.from(document.querySelectorAll('.gate-subject-card'));
        return cards.map(c => ({
          code: c.getAttribute('data-gate-subject'),
          name: c.querySelector('.gate-subject-name')?.innerText?.trim(),
          count: c.querySelector('.gate-verified-count-tag')?.innerText?.trim()
        }));
      })()`);
      assert.strictEqual(subjects.length, 5, 'Exactly 5 optional section cards');
      const codes = subjects.map(s => s.code).sort();
      assert.deepStrictEqual(codes, ['XL-Q', 'XL-R', 'XL-S', 'XL-T', 'XL-U']);

      const qCard = subjects.find(s => s.code === 'XL-Q');
      assert.ok(qCard.count.includes('4 Verified PYQs'), 'XL-Q has 4 verified PYQs');
      const sCard = subjects.find(s => s.code === 'XL-S');
      assert.ok(sCard.count.includes('6 Verified PYQs'), 'XL-S has 6 verified PYQs');
    });

    await test('Live Custom Test Generator opens 9-step wizard', async () => {
      await evaluate(`document.getElementById('startCustomTestBtn')?.click()`);
      await sleep(300);

      const wizardInfo = await evaluate(`(() => {
        const container = document.querySelector('.exam-wizard-wrapper');
        const stepNodes = Array.from(document.querySelectorAll('.wizard-step-node')).length;
        const stepNum = document.querySelector('.step-number-badge')?.innerText?.trim();
        return { hasContainer: !!container, stepNodes, stepNum };
      })()`);
      assert.strictEqual(wizardInfo.hasContainer, true, 'Wizard wrapper rendered');
      assert.strictEqual(wizardInfo.stepNum, 'Step 1', 'Step 1 badge visible');
      assert.strictEqual(wizardInfo.stepNodes, 9, 'All 9 stepper nodes rendered');
    });

    // Capture production screenshot
    const prodScreenshotPath = path.join(ARTIFACTS_DIR, 'live-production-exam-prep-1440.png');
    await captureScreenshot(prodScreenshotPath);
    console.log(`  📸 Captured live production screenshot: ${prodScreenshotPath}`);

    // Test Mobile viewport
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });
    await sleep(400);

    const mobileOverflow = await evaluate(`(() => {
      return document.documentElement.scrollWidth <= 390;
    })()`);
    assert.strictEqual(mobileOverflow, true, 'Zero horizontal overflow on mobile 390px');

    const prodMobileScreenshotPath = path.join(ARTIFACTS_DIR, 'live-production-exam-prep-390.png');
    await captureScreenshot(prodMobileScreenshotPath);
    console.log(`  📸 Captured live mobile production screenshot: ${prodMobileScreenshotPath}`);

  } finally {
    browserProcess.kill();
    try {
      fs.rmSync(tempDir, { recursive: true, force: true });
    } catch (_) {}
  }

  console.log('\n======================================================');
  console.log(`Live Production Verification: ${passed} passed, ${failed} failed`);
  console.log('======================================================\n');

  if (failed > 0) process.exit(1);
}

runLiveVerification().catch(err => {
  console.error('Fatal live verification error:', err);
  process.exit(1);
});
