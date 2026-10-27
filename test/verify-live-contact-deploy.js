/**
 * BioBuddy - Live Post-Deployment Verification Suite for Contact Us Page
 * File: test/verify-live-contact-deploy.js
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const WebSocket = require('ws');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

const GMAIL_COMPOSE_URL = 'https://mail.google.com/mail/?view=cm&fs=1&to=biobuddy.contact%40gmail.com&su=BioBuddy%20Enquiry';
const MAILTO_URL = 'mailto:biobuddy.contact@gmail.com?subject=BioBuddy%20Enquiry';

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
  console.log('🌐 RUNNING LIVE POST-DEPLOYMENT VERIFICATION ON RENDER');
  console.log(`Target: ${LIVE_URL}`);
  console.log('======================================================\n');

  // 1. Direct HTTP Checks
  console.log('--- 1. Live HTTP Route & Header Checks ---');
  
  // A. /contact
  const resContact = await fetch(`${LIVE_URL}/contact`, { headers: { 'Cache-Control': 'no-cache' } });
  assert.strictEqual(resContact.status, 200, 'Live /contact must return HTTP 200');
  const contactText = await resContact.text();
  assert.ok(contactText.includes('biobuddy.contact@gmail.com'), 'Live /contact must contain biobuddy.contact@gmail.com');
  assert.ok(contactText.includes('Contact BioBuddy'), 'Live /contact must contain heading');
  assert.ok(contactText.includes('Have a question or feedback? Contact us by email.'), 'Live /contact must contain description');
  assert.ok(contactText.includes(GMAIL_COMPOSE_URL), 'Live /contact must contain exact Gmail compose URL');
  assert.ok(contactText.includes('<span class="official-email-text" id="biobuddyEmailAddress">biobuddy.contact@gmail.com</span>'), 'Live /contact must contain plain email text in span');
  assert.ok(!contactText.includes('href="mailto:'), 'Live /contact must NOT contain any mailto: URL');
  reportPass('1. Live GET /contact returns HTTP 200 with authentic simplified Contact Us HTML');

  // B. /sitemap.xml
  const resSitemap = await fetch(`${LIVE_URL}/sitemap.xml`, { headers: { 'Cache-Control': 'no-cache' } });
  assert.strictEqual(resSitemap.status, 200, 'Live /sitemap.xml must return HTTP 200');
  assert.ok(resSitemap.headers.get('content-type').includes('application/xml'), 'Sitemap Content-Type must be XML');
  const sitemapText = await resSitemap.text();
  assert.ok(sitemapText.includes(`${LIVE_URL}/contact`), 'Sitemap must contain /contact');
  assert.ok(sitemapText.includes(`${LIVE_URL}/privacy`), 'Sitemap must contain /privacy');
  assert.ok(sitemapText.includes(`${LIVE_URL}/terms`), 'Sitemap must contain /terms');
  assert.ok(sitemapText.includes(`${LIVE_URL}/`), 'Sitemap must contain homepage');
  reportPass('2. Live GET /sitemap.xml returns HTTP 200, application/xml, and all 4 canonical URLs');

  // C. /privacy & /terms
  const resPrivacy = await fetch(`${LIVE_URL}/privacy`, { headers: { 'Cache-Control': 'no-cache' } });
  assert.strictEqual(resPrivacy.status, 200, 'Live /privacy must return HTTP 200');
  const privacyText = await resPrivacy.text();
  assert.ok(privacyText.includes('biobuddy.contact@gmail.com'), 'Live Privacy must contain official contact email');
  assert.ok(privacyText.includes('/contact'), 'Live Privacy must link to /contact');
  reportPass('3. Live GET /privacy returns HTTP 200 with updated official email and /contact link');

  const resTerms = await fetch(`${LIVE_URL}/terms`, { headers: { 'Cache-Control': 'no-cache' } });
  assert.strictEqual(resTerms.status, 200, 'Live /terms must return HTTP 200');
  const termsText = await resTerms.text();
  assert.ok(termsText.includes('biobuddy.contact@gmail.com'), 'Live Terms must contain official contact email');
  assert.ok(termsText.includes('/contact'), 'Live Terms must link to /contact');
  reportPass('4. Live GET /terms returns HTTP 200 with updated official email and /contact link');

  // D. Homepage Search Console Verification Tag
  const resHome = await fetch(`${LIVE_URL}/`, { headers: { 'Cache-Control': 'no-cache' } });
  assert.strictEqual(resHome.status, 200, 'Live homepage must return HTTP 200');
  const homeText = await resHome.text();
  assert.ok(homeText.includes('<meta name="google-site-verification" content="ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk"'), 'Google Search Console verification meta tag must be present on live homepage');
  assert.ok(homeText.includes('id="sidebarContactLink"'), 'Live homepage must contain sidebarContactLink');
  assert.ok(homeText.includes('class="app-footer"'), 'Live homepage must contain app-footer');
  reportPass('5. Live homepage returns HTTP 200, Google Search Console meta tag intact, and navigation links present');

  // 2. Headless Browser Live Navigation & Visual Proof
  console.log('\n--- 2. Live Browser Navigation & Visual Verification ---');
  const browserBin = findBrowserBinary();
  const cdpPort = 9497;
  const tmpProfile = path.join(__dirname, '../.tmp_live_contact_browser');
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

    // Navigate to live Contact page
    await sendCDP('Page.navigate', { url: `${LIVE_URL}/contact` });
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      const readyState = await evaluate('document.readyState');
      if (readyState === 'complete') break;
    }

    const liveContactMeta = await evaluate(`
      (function() {
        const emailEl = document.getElementById('biobuddyEmailAddress');
        const emailBtn = document.getElementById('emailBioBuddyBtn');
        return {
          title: document.title,
          heading: document.querySelector('.page-title')?.textContent?.trim(),
          subheading: document.querySelector('.page-subtitle')?.textContent?.trim(),
          emailTag: emailEl?.tagName,
          emailText: emailEl?.textContent?.trim(),
          emailHref: emailEl?.getAttribute('href'),
          emailCursor: window.getComputedStyle(emailEl).cursor,
          btnText: emailBtn?.textContent?.trim(),
          btnHref: emailBtn?.getAttribute('href'),
          btnTarget: emailBtn?.getAttribute('target'),
          btnTitle: emailBtn?.getAttribute('title'),
          categoryCardsCount: document.querySelectorAll('.category-card').length,
          footerLinksCount: document.querySelectorAll('.footer-links-row a').length,
          mailtoCount: document.querySelectorAll('a[href^="mailto:"]').length
        };
      })()
    `);

    assert.strictEqual(liveContactMeta.title, 'Contact Us — BioBuddy Academic Platform');
    assert.strictEqual(liveContactMeta.heading, 'Contact BioBuddy');
    assert.strictEqual(liveContactMeta.subheading, 'Have a question or feedback? Contact us by email.');
    assert.strictEqual(liveContactMeta.emailTag, 'SPAN', 'Email element must be a plain SPAN tag');
    assert.strictEqual(liveContactMeta.emailText, 'biobuddy.contact@gmail.com');
    assert.strictEqual(liveContactMeta.emailHref, null, 'Email text must NOT have an href');
    assert.notStrictEqual(liveContactMeta.emailCursor, 'pointer', 'Email text must NOT have pointer cursor');
    assert.strictEqual(liveContactMeta.mailtoCount, 0, 'Must NOT have any mailto links on the page');
    assert.ok(liveContactMeta.btnText.includes('Email BioBuddy'));
    assert.strictEqual(liveContactMeta.btnHref, GMAIL_COMPOSE_URL);
    assert.strictEqual(liveContactMeta.btnTarget, '_blank');
    assert.strictEqual(liveContactMeta.btnTitle, 'Open Gmail to contact BioBuddy');
    assert.strictEqual(liveContactMeta.categoryCardsCount, 0);
    assert.strictEqual(liveContactMeta.footerLinksCount, 4);
    reportPass('6. Live Contact page DOM loaded with plain non-clickable email text and Gmail compose button');

    // Capture live desktop screenshot
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(500);
    const liveDesktopShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-contact-us-desktop-1440.png'), Buffer.from(liveDesktopShot.data, 'base64'));

    // Capture live mobile screenshot
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(500);
    const liveMobileShot = await sendCDP('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-contact-us-mobile-390.png'), Buffer.from(liveMobileShot.data, 'base64'));
    reportPass('7. Live production screenshots captured and saved to artifacts directory');

    // Navigate to live homepage and verify footer and sidebar links
    await sendCDP('Page.navigate', { url: `${LIVE_URL}/` });
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      const readyState = await evaluate('document.readyState');
      if (readyState === 'complete') break;
    }

    const liveAppMeta = await evaluate(`
      (function() {
        const sidebarLink = document.getElementById('sidebarContactLink');
        const footer = document.querySelector('.app-footer');
        const footerContactLink = footer ? footer.querySelector('a[href="/contact"]') : null;
        return {
          sidebarLinkExists: Boolean(sidebarLink),
          sidebarHref: sidebarLink ? sidebarLink.getAttribute('href') : null,
          footerContactExists: Boolean(footerContactLink)
        };
      })()
    `);

    assert.strictEqual(liveAppMeta.sidebarLinkExists, true, 'Sidebar Contact link must exist on live homepage');
    assert.strictEqual(liveAppMeta.sidebarHref, '/contact', 'Sidebar Contact link must point to /contact');
    assert.strictEqual(liveAppMeta.footerContactExists, true, 'Footer Contact link must exist on live homepage');
    reportPass('8. Live homepage footer and sidebar contain verified Contact Us links');

    // ---------------------------------------------------------------------------
    // 3. Live Interactive Sidebar Click & Navigation Verification
    // ---------------------------------------------------------------------------
    console.log('\n--- 3. Live Interactive Sidebar Navigation Verification ---');

    // A. Desktop Live Click Test
    await sendCDP('Page.navigate', { url: `${LIVE_URL}/` });
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      const isComplete = await evaluate('Boolean(document.readyState === "complete")');
      if (isComplete) break;
    }

    await evaluate(`document.getElementById('sidebarContactLink')?.click()`);
    let liveDesktopNavUrl = '';
    for (let i = 0; i < 20; i++) {
      await sleep(400);
      liveDesktopNavUrl = await evaluate('window.location.href');
      if (liveDesktopNavUrl.endsWith('/contact')) break;
    }
    assert.ok(liveDesktopNavUrl.endsWith('/contact'), `Live desktop click must navigate to /contact, got: ${liveDesktopNavUrl}`);
    reportPass('9. Live Desktop: clicking sidebar Contact Us link successfully opens Contact Us page');

    // B. Mobile Live Click Test
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sendCDP('Page.navigate', { url: `${LIVE_URL}/` });
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      const isComplete = await evaluate('Boolean(document.readyState === "complete")');
      if (isComplete) break;
    }

    await evaluate(`document.getElementById('mobileMenuBtn')?.click()`);
    await sleep(350);
    await evaluate(`document.getElementById('sidebarContactLink')?.click()`);
    let liveMobileNavUrl = '';
    for (let i = 0; i < 20; i++) {
      await sleep(400);
      liveMobileNavUrl = await evaluate('window.location.href');
      if (liveMobileNavUrl.endsWith('/contact')) break;
    }
    assert.ok(liveMobileNavUrl.endsWith('/contact'), `Live mobile click must navigate to /contact, got: ${liveMobileNavUrl}`);
    reportPass('10. Live Mobile: opening mobile drawer and clicking Contact Us successfully opens Contact Us page');

    // Reset device metrics
    await sendCDP('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    // C. Live Hash Route Redirection Test (#contact)
    await sendCDP('Page.navigate', { url: `${LIVE_URL}/#contact` });
    let liveHashNavUrl = '';
    for (let i = 0; i < 20; i++) {
      await sleep(500);
      liveHashNavUrl = await evaluate('window.location.href');
      if (liveHashNavUrl.endsWith('/contact')) break;
    }
    assert.ok(liveHashNavUrl.endsWith('/contact'), `Live hash navigation /#contact must redirect to /contact, got: ${liveHashNavUrl}`);
    reportPass('11. Live URL: navigating directly to #contact cleanly redirects to /contact');

    ws.close();
  } finally {
    try { browserProcess.kill(); } catch (_) {}
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  }

  console.log('\n======================================================');
  console.log(`🎉 ALL ${passed} LIVE POST-DEPLOYMENT VERIFICATION CHECKS PASSED`);
  console.log('======================================================\n');
}

runLiveVerification().catch(err => {
  console.error('Fatal live verification error:', err);
  process.exit(1);
});
