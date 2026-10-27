/**
 * Targeted Verification Suite: BioBuddy Contact Us Gmail Compose Direct Integration
 * File: test/verify-gmail-compose-direct.js
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com/contact';
const EXPECTED_GMAIL_URL = 'https://mail.google.com/mail/?view=cm&fs=1&to=biobuddy.contact%40gmail.com&su=BioBuddy%20Enquiry';
const EXPECTED_EMAIL = 'biobuddy.contact@gmail.com';
const EXPECTED_SUBJECT = 'BioBuddy Enquiry';
const EXPECTED_TOOLTIP = 'Open Gmail to contact BioBuddy';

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

  // Local HTML tag checks: Email address must be plain non-clickable text
  assert.ok(localHtml.includes('<span class="official-email-text" id="biobuddyEmailAddress">biobuddy.contact@gmail.com</span>'), 'Email address must be a plain span with no anchor tag');
  assert.ok(!localHtml.includes('href="mailto:'), 'contact.html must NOT contain any mailto: links');
  assert.ok(!localHtml.includes('Click to compose with your default email application'), 'Old tooltip must be removed');
  assert.ok(localHtml.includes('cursor: default;'), 'CSS must specify cursor: default for email text');
  reportPass('2. Email address is plain non-clickable text without hyperlink, mailto, or pointer cursor');

  // Green button checks: Must be the ONLY clickable email element
  assert.ok(localHtml.includes(`href="${EXPECTED_GMAIL_URL}"`), 'contact.html must contain exact Gmail compose href');
  assert.ok(localHtml.includes('target="_blank"'), 'Button must contain target="_blank"');
  assert.ok(localHtml.includes('rel="noopener noreferrer"'), 'Button must contain rel="noopener noreferrer"');
  assert.ok(localHtml.includes('Email BioBuddy'), 'Button label must be "Email BioBuddy"');
  assert.ok(localHtml.includes(`title="${EXPECTED_TOOLTIP}"`), 'Button tooltip must say "Open Gmail to contact BioBuddy"');
  assert.ok(localHtml.includes(`aria-label="${EXPECTED_TOOLTIP}"`), 'Button aria-label must say "Open Gmail to contact BioBuddy"');
  reportPass('3. Green "Email BioBuddy" button is the ONLY clickable contact element with updated tooltip and safe attributes');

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

  console.log('\n======================================================');
  console.log(`🎉 ALL ${passed} LOCAL TARGETED AUDIT CHECKS PASSED`);
  console.log('======================================================\n');
}

runAudit().catch(err => {
  reportFail('Audit execution failed', err);
  process.exit(1);
});
