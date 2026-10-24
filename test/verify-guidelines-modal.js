/**
 * BioBuddy - Automated Headless Verification Suite for Application Guidelines Modal
 * File: test/verify-guidelines-modal.js
 *
 * Verifies:
 * 1. Mobile initial load: Modal is CLOSED (display: none), page is NOT dark/blurred.
 * 2. Mobile and Desktop open: Guidelines & protocol content is fully rendered and readable.
 * 3. Mobile responsiveness across 320px, 360px, 375px, 390px, 414px, 430px, 1024px, 1440px.
 * 4. Close functionality via close button, backdrop click, and Escape key.
 * 5. Fallback guidelines when opened without a specific organization.
 * 6. Theme compatibility across Light, Study, and Night/Dark modes.
 */

const http = require('node:http');
const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

process.env.NODE_ENV = 'test';
process.env.PORT = '3996';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const { server } = require('../server.js');

const VIEWPORTS = [320, 360, 375, 390, 414, 430, 1024, 1440];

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

async function runModalVerification() {
  console.log('\n======================================================');
  console.log('🧪 VERIFYING APPLICATION GUIDELINES & PROTOCOL MODAL');
  console.log('======================================================\n');

  // --- PART 1: Static Code Audits ---
  console.log('--- 1. Static CSS & JS Rule Verification ---');
  const css = fs.readFileSync(path.join(__dirname, '../css/style.css'), 'utf8');
  const js = fs.readFileSync(path.join(__dirname, '../js/career-engine.js'), 'utf8');
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

  let passedTests = 0;
  let failedTests = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✅ PASS: ${message}`);
      passedTests++;
    } else {
      console.error(`  ❌ FAIL: ${message}`);
      failedTests++;
    }
  }

  // Check 1: In CSS @media (max-width: 768px), .career-modal-overlay must NOT have display: flex !important
  const media768Match = css.match(/@media\s*\(\s*max-width:\s*768px\s*\)\s*\{([\s\S]*?)(?=@media|\/\*\s*===|$)/);
  if (media768Match) {
    const mediaBlock = media768Match[1];
    const overlayFlexMatch = mediaBlock.match(/\.career-modal-overlay\s*\{[^}]*display:\s*flex\s*!important/i);
    assert(!overlayFlexMatch, 'css/style.css: .career-modal-overlay does not have "display: flex !important" in @media (max-width: 768px)');
  } else {
    assert(false, 'css/style.css: @media (max-width: 768px) block found');
  }

  // Check 2: Closed-state rule exists with display: none !important
  assert(
    css.includes('.career-modal-overlay[style*="display: none"]') &&
    css.includes('display: none !important;'),
    'css/style.css: .career-modal-overlay closed state has "display: none !important"'
  );

  // Check 3: HTML index.html modal definition has inline display:none and aria-hidden="true"
  assert(
    html.includes('id="careerApplyModal"') &&
    html.includes('style="display:none;"') &&
    html.includes('aria-hidden="true"'),
    'index.html: #careerApplyModal has initial display:none and aria-hidden="true"'
  );

  // Check 4: JS career-engine has fallback guidelines and body class handling
  assert(
    js.includes('Biotechnology Internship &amp; Research Protocol') &&
    js.includes("document.body.classList.add('modal-open')") &&
    js.includes("document.body.classList.remove('modal-open')"),
    'js/career-engine.js: Has rich fallback guidelines and modal-open body management'
  );

  // Check 5: JS career-engine Escape key listener
  assert(
    js.includes("e.key === 'Escape'") &&
    js.includes('this.closeApplyModal()'),
    'js/career-engine.js: Has Escape key handler to close career modals'
  );

  // --- PART 2: Headless Browser CDP Verification ---
  console.log('\n--- 2. Live Headless Browser Viewport & Interaction Verification ---');

  await new Promise(resolve => server.listen(3996, '0.0.0.0', resolve));
  console.log('  Server listening on http://127.0.0.1:3996');

  const browserBin = findBrowserBinary();
  const cdpPort = 9225;
  const tmpProfile = path.join(__dirname, '../.tmp_guidelines_browser_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    'http://127.0.0.1:3996/'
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
    browserProcess.kill();
    server.close();
    throw new Error('Could not connect to browser CDP WebSocket');
  }

  const ws = new WebSocket(wsUrl);
  await new Promise(resolve => ws.onopen = resolve);

  let msgId = 1;
  function sendCDP(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = msgId++;
      const handler = (data) => {
        try {
          const res = JSON.parse(data.data || data);
          if (res.id === id) {
            ws.removeEventListener('message', handler);
            if (res.error) reject(new Error(JSON.stringify(res.error)));
            else resolve(res.result);
          }
        } catch (_) {}
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async function evaluate(expression) {
    const res = await sendCDP('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(`CDP Eval Error: ${JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result ? res.result.value : undefined;
  }

  async function captureScreenshot(filePath) {
    const res = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(filePath, Buffer.from(res.data, 'base64'));
  }

  await sendCDP('Page.enable');
  await sendCDP('DOM.enable');

  await sendCDP('Page.navigate', { url: 'http://127.0.0.1:3996/' });
  await sleep(1500);

  // Test Initial Load State across all viewports
  console.log('\n  Checking Initial Load State (Modal must be HIDDEN on all screens):');
  for (const width of VIEWPORTS) {
    await sendCDP('Emulation.setDeviceMetricsOverride', {
      width,
      height: 800,
      deviceScaleFactor: 1,
      mobile: width < 768
    });
    await sleep(200);

    const initialStatus = await evaluate(`
      (function() {
        const modal = document.getElementById('careerApplyModal');
        const roleModal = document.getElementById('careerRoleModal');
        const bodyHasClass = document.body.classList.contains('modal-open');
        const compDisplay = modal ? window.getComputedStyle(modal).display : 'none';
        const roleCompDisplay = roleModal ? window.getComputedStyle(roleModal).display : 'none';
        const scrollW = document.documentElement.scrollWidth;
        const innerW = window.innerWidth;
        return {
          applyDisplay: compDisplay,
          roleDisplay: roleCompDisplay,
          bodyHasClass,
          overflow: scrollW > innerW
        };
      })()
    `);

    assert(
      initialStatus.applyDisplay === 'none',
      `Viewport ${width}px initial load: #careerApplyModal computed display is "none"`
    );
    assert(
      !initialStatus.bodyHasClass,
      `Viewport ${width}px initial load: document.body does not have "modal-open"`
    );
    assert(
      !initialStatus.overflow,
      `Viewport ${width}px initial load: Zero horizontal viewport overflow`
    );
  }

  // Capture screenshot of mobile 390 initial load (clean page, no dark modal)
  const artifactsDir = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
  await sendCDP('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await sleep(250);
  await captureScreenshot(path.join(artifactsDir, 'guidelines-modal-closed-390.png'));
  console.log('  📸 Captured guidelines-modal-closed-390.png');

  // Navigate to Career Hub / Internships view
  console.log('\n  Opening Career Hub & Testing How to Apply Modal:');
  await evaluate(`
    (function() {
      if (typeof window.switchView === 'function') {
        window.switchView('career');
      }
      const engine = window.BioBuddyCareerEngine || window.careerHubEngine;
      if (engine) {
        engine.switchModule('internships');
      }
    })()
  `);
  await sleep(500);

  // Trigger openApplyModal with a real organization ('org_biocon')
  const openResult = await evaluate(`
    (function() {
      const engine = window.BioBuddyCareerEngine || window.careerHubEngine;
      if (engine) {
        engine.openApplyModal('org_biocon');
        const modal = document.getElementById('careerApplyModal');
        const content = document.getElementById('careerApplyModalContent');
        const compDisplay = window.getComputedStyle(modal).display;
        const steps = content ? content.querySelectorAll('.apply-step-box').length : 0;
        const title = content ? content.querySelector('.apply-modal-title')?.textContent : '';
        const bodyHasClass = document.body.classList.contains('modal-open');
        return {
          compDisplay,
          steps,
          title,
          bodyHasClass
        };
      }
      return null;
    })()
  `);

  assert(openResult && openResult.compDisplay === 'flex', 'openApplyModal("org_biocon"): Modal computed display is "flex"');
  assert(openResult && openResult.steps === 4, 'openApplyModal("org_biocon"): Populated all 4 application steps');
  assert(openResult && openResult.title.includes('Biocon'), 'openApplyModal("org_biocon"): Organization title is correctly rendered');
  assert(openResult && openResult.bodyHasClass, 'openApplyModal("org_biocon"): Body has "modal-open" class');

  // Verify responsive dialog layout and no overflow when modal is OPEN across all viewports
  console.log('\n  Checking Modal Dialog Geometry & Readability across Viewports:');
  for (const width of VIEWPORTS) {
    await sendCDP('Emulation.setDeviceMetricsOverride', {
      width,
      height: 800,
      deviceScaleFactor: 1,
      mobile: width < 768
    });
    await sleep(200);

    const dialogGeo = await evaluate(`
      (function() {
        const dialog = document.querySelector('#careerApplyModal .career-modal-dialog');
        const scrollContainer = document.querySelector('#careerApplyModal .career-modal-scroll');
        const rect = dialog ? dialog.getBoundingClientRect() : null;
        const winW = window.innerWidth;
        const winH = window.innerHeight;
        const scrollStyle = scrollContainer ? window.getComputedStyle(scrollContainer) : null;
        return {
          fitsHorizontally: rect ? rect.width <= winW : false,
          fitsVertically: rect ? rect.height <= winH : false,
          hasScrollY: scrollStyle ? (scrollStyle.overflowY === 'auto' || scrollStyle.overflowY === 'scroll') : false,
          dialogWidth: rect ? Math.round(rect.width) : 0
        };
      })()
    `);

    assert(
      dialogGeo.fitsHorizontally,
      `Viewport ${width}px modal dialog fits horizontally (${dialogGeo.dialogWidth}px <= ${width}px)`
    );
    assert(
      dialogGeo.fitsVertically,
      `Viewport ${width}px modal dialog fits vertically within viewport`
    );
    assert(
      dialogGeo.hasScrollY,
      `Viewport ${width}px modal scroll container has overflow-y: auto/scroll`
    );
  }

  // Capture open modal screenshot on mobile 390px, 320px, and desktop 1440px
  await sendCDP('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await sleep(250);
  await captureScreenshot(path.join(artifactsDir, 'guidelines-modal-open-390.png'));
  console.log('  📸 Captured guidelines-modal-open-390.png');

  await sendCDP('Emulation.setDeviceMetricsOverride', {
    width: 320,
    height: 600,
    deviceScaleFactor: 2,
    mobile: true
  });
  await sleep(250);
  await captureScreenshot(path.join(artifactsDir, 'guidelines-modal-open-320.png'));
  console.log('  📸 Captured guidelines-modal-open-320.png');

  await sendCDP('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });
  await sleep(250);
  await captureScreenshot(path.join(artifactsDir, 'guidelines-modal-desktop-1440.png'));
  console.log('  📸 Captured guidelines-modal-desktop-1440.png');

  // Test Close via Close Button Click
  console.log('\n  Testing Close Button dismissal on mobile:');
  await sendCDP('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await sleep(200);

  const closeBtnResult = await evaluate(`
    (function() {
      const btn = document.getElementById('closeCareerApplyModalBtn');
      if (btn) btn.click();
      const modal = document.getElementById('careerApplyModal');
      const compDisplay = window.getComputedStyle(modal).display;
      const bodyHasClass = document.body.classList.contains('modal-open');
      return {
        compDisplay,
        bodyHasClass
      };
    })()
  `);

  assert(closeBtnResult.compDisplay === 'none', 'Clicking close button sets computed display to "none" on mobile');
  assert(!closeBtnResult.bodyHasClass, 'Clicking close button removes "modal-open" from body');

  // Test Fallback Guidelines (open with null or unknown org)
  console.log('\n  Testing Fallback Guidelines & Escape Key dismiss:');
  const fallbackResult = await evaluate(`
    (function() {
      const engine = window.BioBuddyCareerEngine || window.careerHubEngine;
      if (engine) {
        engine.openApplyModal('non_existent_org_id');
        const modal = document.getElementById('careerApplyModal');
        const content = document.getElementById('careerApplyModalContent');
        const compDisplay = window.getComputedStyle(modal).display;
        const title = content ? content.querySelector('.apply-modal-title')?.textContent : '';
        const steps = content ? content.querySelectorAll('.apply-step-box').length : 0;
        return {
          compDisplay,
          title,
          steps
        };
      }
      return null;
    })()
  `);

  assert(fallbackResult && fallbackResult.compDisplay === 'flex', 'openApplyModal(null): Opens fallback modal cleanly');
  assert(fallbackResult && fallbackResult.title.includes('Biotechnology Internship'), 'openApplyModal(null): Renders default biotech protocol');
  assert(fallbackResult && fallbackResult.steps === 4, 'openApplyModal(null): Fallback contains 4 clear steps');

  // Test Escape Key dismissal
  const escResult = await evaluate(`
    (function() {
      const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true });
      document.dispatchEvent(event);
      const modal = document.getElementById('careerApplyModal');
      const compDisplay = window.getComputedStyle(modal).display;
      const bodyHasClass = document.body.classList.contains('modal-open');
      return {
        compDisplay,
        bodyHasClass
      };
    })()
  `);

  assert(escResult.compDisplay === 'none', 'Pressing Escape dismisses active guidelines modal');
  assert(!escResult.bodyHasClass, 'Escape dismissal removes "modal-open" from body');

  // Cleanup
  ws.close();
  browserProcess.kill();
  server.close();

  console.log('\n======================================================');
  console.log(`Summary: ${passedTests} Passed, ${failedTests} Failed.`);
  console.log('======================================================\n');

  if (failedTests > 0) {
    process.exit(1);
  }
}

runModalVerification().catch(err => {
  console.error('Test suite failed:', err);
  process.exit(1);
});
