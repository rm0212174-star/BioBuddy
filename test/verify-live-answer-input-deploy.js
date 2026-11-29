/**
 * BioBuddy - Comprehensive Live Production Smoke Test
 * File: test/verify-live-answer-input-deploy.js
 */

const assert = require('assert');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';

async function runLiveSmokeTests() {
  console.log('🧪 Starting BioBuddy Live Production Post-Deploy Smoke Tests...\n');
  let passed = 0;
  let failed = 0;

  const test = async (name, fn) => {
    try {
      await fn();
      console.log(`  ✅ PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ FAIL: ${name}\n     ${err.message}`);
      failed++;
    }
  };

  // 1. Homepage & Core Assets
  await test('Homepage returns HTTP 200 with valid title', async () => {
    const res = await fetch(`${LIVE_URL}/?_t=${Date.now()}`);
    assert.strictEqual(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('BioBuddy'), 'Missing BioBuddy in title/content');
    assert.ok(!html.includes('Your free instance will spin down'), 'Render startup screen cached in production');
  });

  await test('Manifest and Service Worker are live and accessible', async () => {
    const [mRes, swRes] = await Promise.all([
      fetch(`${LIVE_URL}/manifest.json?_t=${Date.now()}`),
      fetch(`${LIVE_URL}/sw.js?_t=${Date.now()}`)
    ]);
    assert.strictEqual(mRes.status, 200);
    assert.strictEqual(swRes.status, 200);
    const manifest = await mRes.json();
    assert.strictEqual(manifest.name, 'BioBuddy — Biotechnology Learning Platform');
    assert.strictEqual(manifest.short_name, 'BioBuddy');
  });

  await test('PWA Icons are accessible with valid images', async () => {
    const [icon192, icon512] = await Promise.all([
      fetch(`${LIVE_URL}/assets/icons/biobuddy-icon-192.png`),
      fetch(`${LIVE_URL}/assets/icons/biobuddy-icon-512.png`)
    ]);
    assert.strictEqual(icon192.status, 200);
    assert.strictEqual(icon512.status, 200);
    assert.ok(parseInt(icon192.headers.get('content-length') || '1') > 500);
    assert.ok(parseInt(icon512.headers.get('content-length') || '1') > 1000);
  });

  // 2. Security Shielding & Secret Blocking
  await test('Server blocks static access to sensitive files (.env, server.js, package.json)', async () => {
    const blockedPaths = [
      '/.env',
      '/server.js',
      '/package.json',
      '/data/questions/gate-xl-master.json',
      '/data/questions/csir-net-master.json'
    ];
    for (const p of blockedPaths) {
      const res = await fetch(`${LIVE_URL}${p}`);
      assert.ok(res.status === 404 || res.status === 403, `Path ${p} was not blocked: ${res.status}`);
    }
  });

  // 3. AI Health Endpoint
  await test('AI Health endpoint returns HTTP 200 and healthy status', async () => {
    const res = await fetch(`${LIVE_URL}/api/health?_t=${Date.now()}`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.status, 'ok');
    assert.strictEqual(data.service, 'BioBuddy AI Scientific Assistant Server');
  });

  // 4. Exam API Endpoints & QOTD NAT Tolerance
  await test('GET /api/exams/gate-xl/syllabus returns valid syllabus structure', async () => {
    const res = await fetch(`${LIVE_URL}/api/exams/gate-xl/syllabus`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.ok && data.exam);
    assert.strictEqual(data.exam.examId, 'gate-xl');
  });

  await test('GET /api/exams/gate-xl/questions/availability returns itemized counts', async () => {
    const res = await fetch(`${LIVE_URL}/api/exams/gate-xl/questions/availability?sections=all&years=all&types=all&sourceMode=all`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.ok);
    assert.ok(data.totalAvailable >= 100);
  });

  await test('GET /api/exams/qotd returns daily challenge with NAT toleranceRange', async () => {
    const res = await fetch(`${LIVE_URL}/api/exams/qotd?_t=${Date.now()}`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.ok && data.question);
    assert.ok(data.date, 'Missing QOTD rotation date');
    if (data.question.type === 'NAT') {
      assert.ok(Array.isArray(data.question.toleranceRange), 'Missing toleranceRange for live NAT QOTD');
      assert.strictEqual(data.question.toleranceRange.length, 2);
    }
  });

  await test('POST /api/exams/custom-test/generate produces sanitized active attempt', async () => {
    const res = await fetch(`${LIVE_URL}/api/exams/custom-test/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        exam: 'GATE-XL',
        questionCount: 5,
        sections: ['XL-P'],
        yearStart: 2020,
        yearEnd: 2026,
        types: ['MCQ', 'NAT', 'MSQ'],
        sourceMode: 'all',
        durationMinutes: 10
      })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.ok && data.attemptId);
    assert.strictEqual(data.questions.length, 5);
    // Ensure answers and explanations are strictly stripped
    for (const q of data.questions) {
      assert.strictEqual(q.correct, undefined, 'Secret answer leaked in active attempt');
      assert.strictEqual(q.correctValue, undefined, 'Secret correctValue leaked in active attempt');
      assert.strictEqual(q.toleranceRange, undefined, 'Secret toleranceRange leaked in active attempt');
      assert.strictEqual(q.explanation, undefined, 'Secret explanation leaked in active attempt');
    }
  });

  // 5. CSS and JS Asset Verification for Commit 93fe68d
  await test('Live CSS contains deployed NAT styling rules', async () => {
    const res = await fetch(`${LIVE_URL}/css/style.css?_t=${Date.now()}`);
    assert.strictEqual(res.status, 200);
    const css = await res.text();
    assert.ok(css.includes('.nat-numeric-field'), 'Missing .nat-numeric-field in live CSS');
    assert.ok(css.includes('.nat-field-label'), 'Missing .nat-field-label in live CSS');
    assert.ok(css.includes('.qotd-nat-box'), 'Missing .qotd-nat-box in live CSS');
    assert.ok(css.includes('[data-theme="night"] .nat-numeric-field'), 'Missing Night mode NAT CSS');
    assert.ok(css.includes('[data-theme="study"] .nat-numeric-field'), 'Missing Study mode NAT CSS');
  });

  await test('Live JS contains deployed NAT input wiring and palette updater', async () => {
    const res = await fetch(`${LIVE_URL}/js/exam-prep.js?_t=${Date.now()}`);
    assert.strictEqual(res.status, 200);
    const js = await res.text();
    assert.ok(js.includes('qotdNatInput'), 'Missing qotdNatInput in live JS');
    assert.ok(js.includes('btnNatClearInput'), 'Missing btnNatClearInput in live JS');
    assert.ok(js.includes('updatePaletteButton'), 'Missing updatePaletteButton in live JS');
  });

  console.log(`\n======================================================`);
  console.log(`Live Smoke Test Summary: ${passed} Passed, ${failed} Failed`);
  console.log(`======================================================\n`);

  if (failed > 0) {
    throw new Error(`${failed} live smoke tests failed.`);
  }
}

if (require.main === module) {
  runLiveSmokeTests()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

module.exports = { runLiveSmokeTests };
