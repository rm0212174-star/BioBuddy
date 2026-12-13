/**
 * ==============================================================================
 * BioBuddy - 50+ Questions Per Subject/Unit Verification Suite
 * File: test/verify-50-questions-per-subject.test.js
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;
process.env.PORT = '3998';

const http = require('node:http');
const assert = require('node:assert');
const crypto = require('node:crypto');

const { server } = require('../server.js');
const gateQuestions = require('../js/exam-questions-gate.js');
const csirQuestions = require('../js/exam-questions-csir.js');

const PORT = 3998;
const BASE_URL = `http://127.0.0.1:${PORT}`;

function makeTestJwt(userId = 'test_user_50q') {
  const secret = process.env.SUPABASE_JWT_SECRET || process.env.BIOBUDDY_AUTH_SECRET || 'biobuddy-dev-fallback-secret-do-not-use-in-prod';
  const b64 = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
  const header = b64({ alg: 'HS256', typ: 'JWT' });
  const now = Math.floor(Date.now() / 1000);
  const payload = b64({
    sub: userId,
    role: 'authenticated',
    email: `${userId}@example.com`,
    email_verified: true,
    email_confirmed_at: '2026-01-01T00:00:00Z',
    exp: now + 3600
  });
  const sig = crypto.createHmac('sha256', secret).update(`${header}.${payload}`).digest('base64url');
  return `${header}.${payload}.${sig}`;
}

function makeRequest(method, reqPath, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(reqPath, BASE_URL);
    const req = http.request({
      hostname: parsedUrl.hostname,
      port: parsedUrl.port,
      path: parsedUrl.pathname + parsedUrl.search,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    }, res => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(data); } catch (_) {}
        resolve({ status: res.statusCode, headers: res.headers, body: data, json });
      });
    });
    req.on('error', reject);
    if (body) req.write(typeof body === 'string' ? body : JSON.stringify(body));
    req.end();
  });
}

async function run() {
  let passed = 0;
  let failed = 0;

  async function test(name, fn) {
    try {
      await fn();
      console.log(`  ✅ ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ ${name}: ${err.message}`);
      failed++;
    }
  }

  await new Promise(resolve => server.listen(PORT, '127.0.0.1', resolve));
  const token = makeTestJwt();
  const authHeaders = { Authorization: `Bearer ${token}` };

  console.log('\n🔬 Running 50-Question Per Subject/Unit Verification Suite...\n');

  const gateSections = ['GA', 'XL-P', 'XL-Q', 'XL-R', 'XL-S', 'XL-T', 'XL-U'];
  const csirUnits = ['part-a', ...Array.from({ length: 13 }, (_, i) => `unit-${i + 1}`)];

  await test('GATE XL: zero duplicate IDs/stems and >= 50 questions per section', async () => {
    const ids = new Set();
    const stems = new Set();
    const counts = {};
    for (const q of gateQuestions) {
      assert.ok(!ids.has(q.id), `Duplicate GATE ID: ${q.id}`);
      ids.add(q.id);
      const stem = String(q.question || '').trim().toLowerCase();
      assert.ok(!stems.has(stem), `Duplicate GATE stem on ${q.id}`);
      stems.add(stem);
      const sec = q.sectionCode || q.section;
      counts[sec] = (counts[sec] || 0) + 1;
    }
    for (const sec of gateSections) {
      assert.ok((counts[sec] || 0) >= 50, `GATE ${sec} count ${counts[sec] || 0} < 50`);
    }
    console.log('     GATE XL counts:', counts);
  });

  await test('CSIR-UGC NET: zero duplicate IDs/stems, >= 50 per unit, >= 650 in Units 1-13', async () => {
    const ids = new Set();
    const stems = new Set();
    const counts = {};
    let units1to13Total = 0;
    for (const q of csirQuestions) {
      assert.ok(!ids.has(q.id), `Duplicate CSIR ID: ${q.id}`);
      ids.add(q.id);
      const stem = String(q.question || '').trim().toLowerCase();
      assert.ok(!stems.has(stem), `Duplicate CSIR stem on ${q.id}`);
      stems.add(stem);
      counts[q.unitId] = (counts[q.unitId] || 0) + 1;
      if (/^unit-\d+$/.test(q.unitId)) units1to13Total++;
    }
    for (const u of csirUnits) {
      assert.ok((counts[u] || 0) >= 50, `CSIR ${u} count ${counts[u] || 0} < 50`);
    }
    assert.ok(units1to13Total >= 650, `Units 1-13 total ${units1to13Total} < 650`);
    console.log('     CSIR NET counts:', counts, 'Units 1-13 total:', units1to13Total);
  });

  for (const sec of gateSections) {
    await test(`GATE XL ${sec}: 50-question subject_wise session loads 50 unique questions`, async () => {
      const res = await makeRequest('POST', '/api/exams/custom-test/generate', {
        exam: 'gate-xl',
        mode: 'subject_wise',
        subjectCodes: [sec],
        questionCount: 50,
        isCustomPractice: false
      }, authHeaders);
      assert.strictEqual(res.status, 200, `Expected 200, got ${res.status}: ${res.body}`);
      assert.strictEqual(res.json.ok, true);
      assert.strictEqual(res.json.questions.length, 50, `Expected 50 Qs for ${sec}, got ${res.json.questions.length}`);
      const qIds = new Set(res.json.questions.map(q => q.id));
      assert.strictEqual(qIds.size, 50, `Repeated questions in ${sec} session`);
    });
  }

  for (const unit of csirUnits) {
    await test(`CSIR NET ${unit}: 50-question subject_wise session loads 50 unique questions`, async () => {
      const res = await makeRequest('POST', '/api/exams/custom-test/generate', {
        exam: 'csir-net',
        mode: 'subject_wise',
        units: [unit],
        questionCount: 50,
        isCustomPractice: false
      }, authHeaders);
      assert.strictEqual(res.status, 200, `Expected 200, got ${res.status}: ${res.body}`);
      assert.strictEqual(res.json.ok, true);
      assert.strictEqual(res.json.questions.length, 50, `Expected 50 Qs for ${unit}, got ${res.json.questions.length}`);
      const qIds = new Set(res.json.questions.map(q => q.id));
      assert.strictEqual(qIds.size, 50, `Repeated questions in ${unit} session`);
    });
  }

  await test('Retry generates a newly randomized set and submission/review computes score + explanations', async () => {
    const r1 = await makeRequest('POST', '/api/exams/custom-test/generate', {
      exam: 'csir-net',
      mode: 'subject_wise',
      units: ['unit-1'],
      questionCount: 30,
      isCustomPractice: false
    }, authHeaders);
    const r2 = await makeRequest('POST', '/api/exams/custom-test/generate', {
      exam: 'csir-net',
      mode: 'subject_wise',
      units: ['unit-1'],
      questionCount: 30,
      isCustomPractice: false
    }, authHeaders);
    assert.strictEqual(r1.status, 200);
    assert.strictEqual(r2.status, 200);
    const seq1 = r1.json.questions.map(q => q.id).join(',');
    const seq2 = r2.json.questions.map(q => q.id).join(',');
    assert.notStrictEqual(seq1, seq2, 'Retry produced identical sequence');

    // Answer Q0 and submit attempt 1
    const ansRes = await makeRequest('POST', `/api/exams/attempts/${r1.json.attemptId}/answer`, {
      sessionToken: r1.json.sessionToken,
      questionIndex: 0,
      answer: 0
    }, authHeaders);
    assert.strictEqual(ansRes.status, 200);

    const subRes = await makeRequest('POST', `/api/exams/attempts/${r1.json.attemptId}/submit`, {
      sessionToken: r1.json.sessionToken
    }, authHeaders);
    assert.strictEqual(subRes.status, 200);
    assert.strictEqual(subRes.json.ok, true);
    assert.ok(subRes.json.result && typeof subRes.json.result.rawScore === 'number');
    assert.ok(typeof subRes.json.result.maxScore === 'number');
    assert.ok(typeof subRes.json.result.accuracyPct === 'number');

    const revRes = await makeRequest('GET', `/api/exams/attempts/${r1.json.attemptId}/review?sessionToken=${r1.json.sessionToken}`, null, authHeaders);
    assert.strictEqual(revRes.status, 200);
    assert.strictEqual(revRes.json.review.length, 30);
    assert.ok(revRes.json.review.every(item => typeof item.explanation === 'string' && item.explanation.length > 0));
  });

  await test('Static security: expansion question bank files return 404 over HTTP', async () => {
    const blocked = [
      '/js/exam-questions-gate-extra-50.js',
      '/js/exam-questions-gate-upgrade.js',
      '/js/exam-questions-csir-50-a.js',
      '/js/exam-questions-csir-50-b.js',
      '/js/exam-questions-csir-50-c.js',
      '/js/exam-questions-csir-parta-upgrade.js'
    ];
    for (const p of blocked) {
      const res = await makeRequest('GET', p);
      assert.strictEqual(res.status, 404, `Expected 404 for ${p}, got ${res.status}`);
    }
  });

  await new Promise(resolve => server.close(resolve));
  console.log(`\nResults: ${passed} passed, ${failed} failed\n`);
  if (failed > 0) process.exit(1);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
