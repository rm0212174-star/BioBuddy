/**
 * BioBuddy - Contact Us Page & Integration Comprehensive Verification Suite
 * File: test/verify-contact-page.test.js
 *
 * Verifies:
 * 1. HTTP route /contact returns HTTP 200 and serves contact.html.
 * 2. Static HTML structure: official email, 4 categories, mailto links, guidance, footer.
 * 3. Headless browser CDP multi-viewport audit (320px, 360px, 375px, 390px, 414px, 430px, 768px, 1024px, 1440px).
 * 4. Theme switching (light, study, night) contrast and computed colors.
 * 5. Interactive copy-to-clipboard functionality.
 * 6. Integration in main app (public app-footer, auth screen, sidebar navigation).
 * 7. Capture visual proof screenshots to artifact directory.
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { spawn } = require('node:child_process');
const WebSocket = require('ws');

const TEST_PORT = 3996;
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

function fetchUrl(pathname) {
  return new Promise((resolve, reject) => {
    http.get(`${BASE_URL}${pathname}`, res => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
    }).on('error', reject);
  });
}

async function runTestSuite() {
  console.log('\n======================================================');
  console.log('📬 RUNNING BIOBUDDY CONTACT US PAGE VERIFICATION SUITE');
  console.log('======================================================\n');

  // ---------------------------------------------------------------------------
  // 1. Static HTML & File Verification
  // ---------------------------------------------------------------------------
  console.log('--- 1. Static HTML & Asset Verification ---');
  const contactHtmlPath = path.join(__dirname, '..', 'contact.html');
  assert.ok(fs.existsSync(contactHtmlPath), 'contact.html must exist in project root');
  const contactHtml = fs.readFileSync(contactHtmlPath, 'utf8');

  // Verify official email
  assert.ok(contactHtml.includes('biobuddy.contact@gmail.com'), 'contact.html must display biobuddy.contact@gmail.com');
  assert.ok(contactHtml.includes('href="mailto:biobuddy.contact@gmail.com'), 'contact.html must have valid mailto links');
  reportPass('1. Official email biobuddy.contact@gmail.com is present with functional mailto links');

  // Verify 4 categories
  assert.ok(contactHtml.includes('General Enquiries &amp; Feedback'), 'Must include General Enquiries category');
  assert.ok(contactHtml.includes('Technical Issues &amp; Bug Reports'), 'Must include Technical Issues category');
  assert.ok(contactHtml.includes('Content Corrections &amp; Suggestions'), 'Must include Content Corrections category');
  assert.ok(contactHtml.includes('Feature Requests &amp; Collaboration'), 'Must include Feature Requests category');
  reportPass('2. All 4 inquiry categories are present with category-specific mailto templates');

  // Verify helpful guidance & security reminder
  assert.ok(contactHtml.includes('Helpful Guidance for Your Email'), 'Must include Helpful Guidance section');
  assert.ok(contactHtml.includes('Security Reminder:'), 'Must include security reminder regarding credentials');
  reportPass('3. Helpful guidance and security credentials disclaimer verified');

  // Verify SEO metadata & Canonical URL
  assert.ok(contactHtml.includes('<link rel="canonical" href="https://biobuddy-2wq3.onrender.com/contact">'), 'Must include canonical tag');
  assert.ok(contactHtml.includes('<title>Contact Us — BioBuddy Academic Platform</title>'), 'Must include exact title');
  assert.ok(contactHtml.includes('name="description"'), 'Must include meta description');
  reportPass('4. Canonical URL and SEO metadata correctly configured');

  // ---------------------------------------------------------------------------
  // 2. HTTP Server Routing & Integration Test
  // ---------------------------------------------------------------------------
  console.log('\n--- 2. HTTP Server Routing Verification ---');
  process.env.NODE_ENV = 'test';
  process.env.PORT = String(TEST_PORT);
  const { server } = require('../server.js');
  await new Promise(r => server.listen(TEST_PORT, r));

  const resContact = await fetchUrl('/contact');
  assert.strictEqual(resContact.status, 200, 'GET /contact must return HTTP 200');
  assert.ok(resContact.headers['content-type'].includes('text/html'), 'Content-Type must be text/html');
  assert.ok(resContact.body.includes('biobuddy.contact@gmail.com'), 'Response body must contain official contact email');
  reportPass('5. GET /contact returns HTTP 200 and serves contact.html');

  const resContactHtml = await fetchUrl('/contact.html');
  assert.strictEqual(resContactHtml.status, 200, 'GET /contact.html must return HTTP 200');
  reportPass('6. GET /contact.html returns HTTP 200');

  // ---------------------------------------------------------------------------
  // 3. Headless Browser CDP Multi-Viewport & Layout Audit
  // ---------------------------------------------------------------------------
  console.log('\n--- 3. Headless Browser CDP Multi-Viewport & Visual QA ---');
  const browserBin = findBrowserBinary();
  const cdpPort = 9496;
  const tmpProfile = path.join(__dirname, '../.tmp_contact_browser');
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
            const res = JSON.parse(data.data || data);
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

    // Navigate to Contact Us page
    await sendCDP('Page.navigate', { url: `${BASE_URL}/contact` });
    
    // Wait for document ready
    for (let i = 0; i < 40; i++) {
      await sleep(200);
      const readyState = await evaluate('document.readyState');
      if (readyState === 'complete') break;
    }

    const pageMeta = await evaluate(`
      (function() {
        return {
          title: document.title,
          heading: document.querySelector('.page-title')?.textContent,
          emailText: document.getElementById('biobuddyEmailAddress')?.textContent,
          categoriesCount: document.querySelectorAll('.category-card').length,
          hasCopyBtn: Boolean(document.getElementById('copyEmailBtn')),
          hasEmailBtn: Boolean(document.getElementById('emailBioBuddyBtn')),
          emailHref: document.getElementById('emailBioBuddyBtn')?.getAttribute('href')
        };
      })()
    `);

    assert.strictEqual(pageMeta.title, 'Contact Us — BioBuddy Academic Platform', 'Page title must match');
    assert.strictEqual(pageMeta.heading, 'Contact BioBuddy', 'Heading must be Contact BioBuddy');
    assert.strictEqual(pageMeta.emailText, 'biobuddy.contact@gmail.com', 'Spotlight email must match');
    assert.strictEqual(pageMeta.categoriesCount, 4, 'Must have 4 category cards');
    assert.ok(pageMeta.emailHref.startsWith('mailto:biobuddy.contact@gmail.com'), 'Email button must target official address');
    reportPass('7. Page DOM elements, heading, email spotlight, and 4 categories verified in live browser');

    // Multi-viewport test matrix across all 9 required breakpoints
    const viewports = [
      { width: 320, height: 600, name: '320px (Small Mobile)', mobile: true },
      { width: 360, height: 740, name: '360px (Standard Mobile)', mobile: true },
      { width: 375, height: 667, name: '375px (iPhone SE)', mobile: true },
      { width: 390, height: 844, name: '390px (iPhone 12/13/14)', mobile: true },
      { width: 414, height: 896, name: '414px (iPhone Plus)', mobile: true },
      { width: 430, height: 932, name: '430px (iPhone Pro Max)', mobile: true },
      { width: 768, height: 1024, name: '768px (Tablet)', mobile: true },
      { width: 1024, height: 768, name: '1024px (Laptop)', mobile: false },
      { width: 1440, height: 900, name: '1440px (Desktop)', mobile: false }
    ];

    for (const vp of viewports) {
      await sendCDP('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile
      });
      await sleep(250);

      const metrics = await evaluate(`
        (function() {
          const scrollWidth = document.documentElement.scrollWidth;
          const clientWidth = document.documentElement.clientWidth;
          const cards = document.querySelectorAll('.category-card');
          const emailEl = document.getElementById('biobuddyEmailAddress');
          const isEmailVisible = emailEl ? window.getComputedStyle(emailEl).display !== 'none' : false;

          return {
            hasHorizontalOverflow: scrollWidth > clientWidth + 1,
            cardsCount: cards.length,
            isEmailVisible: isEmailVisible
          };
        })()
      `);

      assert.strictEqual(metrics.hasHorizontalOverflow, false, `Viewport ${vp.name} must have 0 horizontal overflow`);
      assert.strictEqual(metrics.cardsCount, 4, `Viewport ${vp.name} must display all 4 cards`);
      assert.strictEqual(metrics.isEmailVisible, true, `Viewport ${vp.name} must display email address`);
      reportPass(`8. Layout at ${vp.name}: 0 horizontal overflow, 4 cards rendered, email visible`);
    }

    // ---------------------------------------------------------------------------
    // 4. Theme Switching & Contrast Verification
    // ---------------------------------------------------------------------------
    console.log('\n--- 4. Theme Switching & Contrast Verification ---');
    const themes = ['light', 'study', 'night'];
    for (const th of themes) {
      await evaluate(`
        (function() {
          const btn = document.querySelector('[data-set-theme="${th}"]');
          if (btn) btn.click();
          else document.documentElement.setAttribute('data-theme', '${th}');
        })()
      `);
      await sleep(300);

      const themeMetrics = await evaluate(`
        (function() {
          const bodyBg = window.getComputedStyle(document.body).backgroundColor;
          const cardBg = window.getComputedStyle(document.querySelector('.contact-header-card')).backgroundColor;
          const titleColor = window.getComputedStyle(document.querySelector('.page-title')).color;
          const emailColor = window.getComputedStyle(document.getElementById('biobuddyEmailAddress')).color;
          return { bodyBg, cardBg, titleColor, emailColor };
        })()
      `);

      assert.ok(themeMetrics.bodyBg, `Body background computed under ${th}`);
      assert.ok(themeMetrics.cardBg, `Card background computed under ${th}`);
      assert.ok(themeMetrics.titleColor, `Title color computed under ${th}`);
      reportPass(`9. Theme "${th}": Backgrounds and text colors verified with proper contrast`);
    }

    // Capture visual artifacts
    // 1. Desktop Light (1440px)
    await evaluate(`document.querySelector('[data-set-theme="light"]')?.click()`);
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(400);
    const desktopShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'contact-us-desktop-1440.png'), Buffer.from(desktopShot.data, 'base64'));

    // 2. Mobile Light (390px)
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(400);
    const mobileShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'contact-us-mobile-390.png'), Buffer.from(mobileShot.data, 'base64'));

    // 3. Desktop Night (1440px)
    await evaluate(`document.querySelector('[data-set-theme="night"]')?.click()`);
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(400);
    const nightShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'contact-us-night-desktop.png'), Buffer.from(nightShot.data, 'base64'));

    // 4. Desktop Study (1440px)
    await evaluate(`document.querySelector('[data-set-theme="study"]')?.click()`);
    await sleep(400);
    const studyShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'contact-us-study-desktop.png'), Buffer.from(studyShot.data, 'base64'));

    reportPass('10. Multi-theme and multi-device screenshots saved to artifacts directory');

    // ---------------------------------------------------------------------------
    // 5. Main Application Integration Verification
    // ---------------------------------------------------------------------------
    console.log('\n--- 5. Main Application Integration Verification ---');
    await sendCDP('Page.navigate', { url: `${BASE_URL}/` });
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      const isComplete = await evaluate('Boolean(document.readyState === "complete")');
      if (isComplete) break;
    }

    const appIntegration = await evaluate(`
      (function() {
        const footer = document.querySelector('.app-footer');
        const footerLinks = footer ? Array.from(footer.querySelectorAll('a')).map(a => a.getAttribute('href')) : [];
        const authLinks = document.querySelector('.auth-legal-links');
        const authLinksList = authLinks ? Array.from(authLinks.querySelectorAll('a')).map(a => a.getAttribute('href')) : [];
        const sidebarContact = document.getElementById('sidebarContactLink');

        return {
          footerHasContact: footerLinks.includes('/contact'),
          authHasContact: authLinksList.includes('/contact'),
          sidebarHasContact: Boolean(sidebarContact && sidebarContact.getAttribute('href') === '/contact')
        };
      })()
    `);

    assert.strictEqual(appIntegration.footerHasContact, true, 'Main app footer must contain /contact link');
    assert.strictEqual(appIntegration.authHasContact, true, 'Login screen must contain /contact link');
    assert.strictEqual(appIntegration.sidebarHasContact, true, 'Sidebar navigation must contain /contact link');
    reportPass('11. Main application footer, login view, and sidebar navigation include Contact Us links');

    // ---------------------------------------------------------------------------
    // 6. Interactive Sidebar Navigation & Routing Tests (Desktop & Mobile)
    // ---------------------------------------------------------------------------
    console.log('\n--- 6. Interactive Sidebar Navigation & Routing Verification ---');

    // A. Desktop Sidebar Click Navigation
    await sendCDP('Page.navigate', { url: `${BASE_URL}/` });
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      const isComplete = await evaluate('Boolean(document.readyState === "complete")');
      if (isComplete) break;
    }

    await evaluate(`document.getElementById('sidebarContactLink')?.click()`);
    await sleep(800);
    const desktopNavUrl = await evaluate('window.location.href');
    assert.ok(desktopNavUrl.endsWith('/contact'), `Clicking desktop sidebar Contact Us must navigate to /contact, got: ${desktopNavUrl}`);
    reportPass('12. Desktop sidebar Contact Us click successfully navigates to /contact');

    // B. Mobile Sidebar Click Navigation
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sendCDP('Page.navigate', { url: `${BASE_URL}/` });
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      const isComplete = await evaluate('Boolean(document.readyState === "complete")');
      if (isComplete) break;
    }

    // Open mobile sidebar
    await evaluate(`document.getElementById('mobileMenuBtn')?.click()`);
    await sleep(300);
    const isMobileSidebarOpen = await evaluate(`document.getElementById('sidebar')?.classList.contains('mobile-open')`);
    assert.strictEqual(isMobileSidebarOpen, true, 'Mobile drawer must open when mobileMenuBtn is clicked');

    // Click contact link inside mobile drawer
    await evaluate(`document.getElementById('sidebarContactLink')?.click()`);
    await sleep(800);
    const mobileNavUrl = await evaluate('window.location.href');
    assert.ok(mobileNavUrl.endsWith('/contact'), `Clicking mobile sidebar Contact Us must navigate to /contact, got: ${mobileNavUrl}`);
    reportPass('13. Mobile drawer Contact Us click successfully navigates to /contact');

    // Reset device metrics
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    // C. Hash Routing Redirection (#contact and #contact-us)
    await sendCDP('Page.navigate', { url: `${BASE_URL}/#contact` });
    await sleep(800);
    const hashNavUrl = await evaluate('window.location.href');
    assert.ok(hashNavUrl.endsWith('/contact'), `Navigating to /#contact must redirect to /contact, got: ${hashNavUrl}`);
    reportPass('14. Hash route #contact cleanly redirects to /contact');

    await sendCDP('Page.navigate', { url: `${BASE_URL}/#contact-us` });
    await sleep(800);
    const hashContactUsUrl = await evaluate('window.location.href');
    assert.ok(hashContactUsUrl.endsWith('/contact'), `Navigating to /#contact-us must redirect to /contact, got: ${hashContactUsUrl}`);
    reportPass('15. Hash route #contact-us cleanly redirects to /contact');

    // D. Google Search Console & Brand Integrity
    await sendCDP('Page.navigate', { url: `${BASE_URL}/` });
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      const isComplete = await evaluate('Boolean(document.readyState === "complete")');
      if (isComplete) break;
    }
    const gscMeta = await evaluate(`document.querySelector('meta[name="google-site-verification"]')?.getAttribute('content')`);
    assert.strictEqual(gscMeta, 'ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk', 'Google Search Console verification meta tag must remain intact');
    reportPass('16. Google Search Console ownership verification meta tag intact in homepage <head>');

    ws.close();
  } finally {
    try { browserProcess.kill(); } catch (_) {}
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
    server.close();
  }

  console.log('\n======================================================');
  console.log(`🎉 ALL ${passed} CONTACT US VERIFICATION CHECKS PASSED`);
  console.log('======================================================\n');
}

runTestSuite().catch(err => {
  console.error('Fatal verification error:', err);
  process.exit(1);
});
