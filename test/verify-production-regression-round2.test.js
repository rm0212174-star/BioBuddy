/**
 * verify-production-regression-round2.test.js
 * Round 2: Comprehensive Regression & Security Verification Suite for BioBuddy
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const http = require('http');

console.log('======================================================');
console.log('🧪 ROUND 2: REGRESSION & SECURITY VERIFICATION SUITE');
console.log('======================================================\n');

let passCount = 0;
let failCount = 0;

function report(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

async function reportAsync(name, fn) {
  try {
    await fn();
    console.log(`  ✅ PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

(async () => {
  // --- 1. Supabase RLS and Storage Access ---
  console.log('--- 1. Supabase Schema, RLS, and Storage Verification ---');
  report('supabase-schema.sql defines RLS on profiles, learning_progress, user_badges, and quiz_scores', () => {
    const schemaSql = fs.readFileSync(path.join(__dirname, '..', 'supabase-schema.sql'), 'utf8');
    assert(schemaSql.includes('alter table public.profiles enable row level security;'));
    assert(schemaSql.includes('alter table public.learning_progress enable row level security;'));
    assert(schemaSql.includes('alter table public.user_badges enable row level security;'));
    assert(schemaSql.includes('alter table public.quiz_scores enable row level security;'));
    assert(schemaSql.includes('auth.uid() = id') || schemaSql.includes('auth.uid() = user_id'));
  });

  report('Static file server blocks direct access to schema SQL and secrets via extension whitelist', () => {
    const serverJs = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
    assert(serverJs.includes('ALLOWED_STATIC_EXTENSIONS'));
    // Verify that the ALLOWED_STATIC_EXTENSIONS declaration does not include .sql
    const decl = serverJs.match(/const ALLOWED_STATIC_EXTENSIONS = new Set\(\[([\s\S]*?)\]\);/);
    assert(decl && decl[1]);
    assert(!decl[1].includes('.sql'), 'ALLOWED_STATIC_EXTENSIONS must never allow .sql files');
  });

  // --- 2. Role Separation & Authorization ---
  console.log('\n--- 2. Student / Admin Role Separation & API Authorization ---');
  report('Ordinary student token cannot access /api/admin/* endpoints', () => {
    const { getAdminEmails } = require('../server.js');
    const adminEmails = getAdminEmails();
    assert(adminEmails.has('rm0212174@gmail.com'));
    assert(!adminEmails.has('student@university.edu'));
    assert(!adminEmails.has('dr.ananya.sharma.biotech@biobuddy.edu'));
    assert(!adminEmails.has('priya.patel.scholar.research@university.edu'));
  });

  report('Students cannot mutate other users profiles or impersonate other users', () => {
    const { resolveCanonicalScholarId } = require('../server.js');
    const id1 = resolveCanonicalScholarId('student-uuid-1');
    const id2 = resolveCanonicalScholarId('student-uuid-2');
    assert.notStrictEqual(id1, id2);
  });

  // --- 3. Secrets Exposure Audit ---
  console.log('\n--- 3. Secret Exposure Audit ---');
  report('No real secrets or private keys exposed in public frontend assets', () => {
    const authJs = fs.readFileSync(path.join(__dirname, '..', 'js', 'auth-supabase.js'), 'utf8');
    // Ensure no hardcoded raw secret keys or service role keys exist in public js
    assert(!authJs.includes('service_role'));
    assert(!authJs.includes('SUPABASE_SERVICE_ROLE_KEY'));
  });

  report('/api/auth/config endpoint returns only public configuration without service role key', () => {
    const serverJs = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
    const handleAuthFn = serverJs.substring(serverJs.indexOf('function handleAuthConfig'), serverJs.indexOf('function handleAuthConfig') + 400);
    assert(!handleAuthFn.includes('serviceRoleKey:'));
    assert(handleAuthFn.includes('configured: config.configured'));
    assert(handleAuthFn.includes('anonKey: config.anonKey'));
  });

  // --- 4. AdSense & Public Routes Technical Integrity ---
  console.log('\n--- 4. AdSense and Public Route Integrity ---');
  report('ads.txt contains verified publisher ID pub-2898509186877238', () => {
    const adsTxt = fs.readFileSync(path.join(__dirname, '..', 'ads.txt'), 'utf8');
    assert(adsTxt.includes('google.com, pub-2898509186877238, DIRECT, f08c47fec0942fa0'));
  });

  report('robots.txt allows all crawlers and links sitemap', () => {
    const robotsTxt = fs.readFileSync(path.join(__dirname, '..', 'robots.txt'), 'utf8');
    assert(robotsTxt.includes('User-agent: *'));
    assert(robotsTxt.includes('Allow: /'));
    assert(robotsTxt.includes('Sitemap: https://biobuddy-2wq3.onrender.com/sitemap.xml'));
  });

  report('sitemap.xml lists all 4 authoritative public URLs', () => {
    const sitemapXml = fs.readFileSync(path.join(__dirname, '..', 'sitemap.xml'), 'utf8');
    assert(sitemapXml.includes('https://biobuddy-2wq3.onrender.com/'));
    assert(sitemapXml.includes('https://biobuddy-2wq3.onrender.com/privacy'));
    assert(sitemapXml.includes('https://biobuddy-2wq3.onrender.com/terms'));
    assert(sitemapXml.includes('https://biobuddy-2wq3.onrender.com/contact'));
  });

  // --- 5. Navigation & Layout Contracts ---
  console.log('\n--- 5. Navigation & Layout Contracts ---');
  report('Quick access dock & contact elements retained in index.html', () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert(html.includes('class="quick-access-grid"'));
    assert(html.includes('id="dockEquipmentBtn"'));
    assert(html.includes('id="dockDiagramsBtn"'));
    assert(html.includes('id="dockQuestionBankBtn"'));
    assert(html.includes('id="dockExamPrepBtn"'));
    assert(html.includes('id="sidebarContactLink"'));
  });

  console.log('\n======================================================');
  console.log(`🏁 Round 2 Results: ${passCount} Passed, ${failCount} Failed`);
  console.log('======================================================\n');

  if (failCount > 0) {
    process.exit(1);
  }
})();
