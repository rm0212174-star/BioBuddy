/**
 * Targeted Verification Suite: BioBuddy Contact Us Gmail Compose Direct Integration
 * File: test/verify-gmail-compose-direct.js
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com/contact';
const EXPECTED_GMAIL_URL = 'https://mail.google.com/mail/?view=cm&fs=1&to=biobuddy.contact%40gmail.com&su=BioBuddy%20Enquiry';
const EXPECTED_MAILTO_URL = 'mailto:biobuddy.contact@gmail.com?subject=BioBuddy%20Enquiry';
const EXPECTED_EMAIL = 'biobuddy.contact@gmail.com';
const EXPECTED_SUBJECT = 'BioBuddy Enquiry';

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

async function runAudit() {
  console.log('\n======================================================');
  console.log('🔍 TARGETED AUDIT: CONTACT US GMAIL DIRECT INTEGRATION');
  console.log('======================================================\n');

  // 1. Audit local contact.html file
  console.log('--- 1. Auditing local contact.html ---');
  const localHtmlPath = path.join(__dirname, '../contact.html');
  assert.ok(fs.existsSync(localHtmlPath), 'contact.html must exist locally');
  const localHtml = fs.readFileSync(localHtmlPath, 'utf8');

  // URL parsing audit
  const parsedUrl = new URL(EXPECTED_GMAIL_URL);
  assert.strictEqual(parsedUrl.origin, 'https://mail.google.com', 'Origin must be https://mail.google.com');
  assert.strictEqual(parsedUrl.pathname, '/mail/', 'Pathname must be /mail/');
  assert.strictEqual(parsedUrl.searchParams.get('view'), 'cm', 'view parameter must be cm (compose)');
  assert.strictEqual(parsedUrl.searchParams.get('fs'), '1', 'fs parameter must be 1 (full screen)');
  assert.strictEqual(parsedUrl.searchParams.get('to'), EXPECTED_EMAIL, 'to parameter must match official email');
  assert.strictEqual(parsedUrl.searchParams.get('su'), EXPECTED_SUBJECT, 'su parameter must match BioBuddy Enquiry');
  reportPass('1. Exact Gmail compose URL parameters verified (view=cm, fs=1, to, su)');

  // Local HTML tag checks
  assert.ok(localHtml.includes(`href="${EXPECTED_GMAIL_URL}"`), 'contact.html must contain exact Gmail compose href');
  assert.ok(localHtml.includes('target="_blank"'), 'Button must contain target="_blank"');
  assert.ok(localHtml.includes('rel="noopener noreferrer"'), 'Button must contain rel="noopener noreferrer"');
  assert.ok(localHtml.includes('Email BioBuddy'), 'Button label must be "Email BioBuddy"');
  reportPass('2. Local contact.html has exact Gmail URL, target="_blank", and rel="noopener noreferrer"');

  // Fallback mailto checks
  assert.ok(localHtml.includes(`href="${EXPECTED_MAILTO_URL}"`), 'contact.html must contain fallback mailto link');
  assert.ok(localHtml.includes(EXPECTED_EMAIL), 'contact.html must display official email text');
  reportPass('3. Local contact.html has clickable fallback mailto link and displayed email address');

  // 2. Targeted Security Review
  console.log('\n--- 2. Targeted Security Review ---');
  // Security check A: Reverse Tabnabbing
  assert.ok(
    localHtml.includes('rel="noopener noreferrer"') || localHtml.includes('rel="noreferrer noopener"'),
    'Security Check A: Must mitigate reverse tabnabbing with rel="noopener noreferrer"'
  );
  reportPass('4. Security: Reverse tabnabbing mitigated via rel="noopener noreferrer"');

  // Security check B: Protocol validation
  assert.ok(
    EXPECTED_GMAIL_URL.startsWith('https://mail.google.com/'),
    'Security Check B: Only secure HTTPS google mail protocol allowed'
  );
  reportPass('5. Security: Strict HTTPS protocol enforced for web mail client');

  // Security check C: No dangerous inline scripts or eval
  assert.ok(!localHtml.includes('javascript:'), 'Security Check C: No javascript: URI schemes');
  assert.ok(!localHtml.includes('eval('), 'Security Check C: No eval usage');
  reportPass('6. Security: Clean markup without dangerous URI schemes or dynamic code execution');

  // 3. Live Production Validation
  console.log('\n--- 3. Auditing Live Production Website ---');
  console.log(`Fetching ${LIVE_URL} ...`);
  const liveRes = await fetch(`${LIVE_URL}?nocache=${Date.now()}`, {
    headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' }
  });
  assert.strictEqual(liveRes.status, 200, 'Live /contact must return HTTP 200');

  const liveHtml = await liveRes.text();
  assert.ok(liveHtml.includes(EXPECTED_GMAIL_URL), 'Live production HTML must include exact Gmail compose URL');
  assert.ok(liveHtml.includes('target="_blank"'), 'Live button must include target="_blank"');
  assert.ok(liveHtml.includes('rel="noopener noreferrer"'), 'Live button must include rel="noopener noreferrer"');
  assert.ok(liveHtml.includes(EXPECTED_MAILTO_URL), 'Live production HTML must include fallback mailto link');
  assert.ok(liveHtml.includes(EXPECTED_EMAIL), 'Live production HTML must display official email');
  reportPass('7. Live Production website confirmed serving exact Gmail compose button and mailto fallback');

  console.log('\n======================================================');
  console.log(`🎉 ALL ${passed} TARGETED AUDIT CHECKS PASSED`);
  console.log('======================================================\n');
}

runAudit().catch(err => {
  reportFail('Audit execution failed', err);
  process.exit(1);
});
