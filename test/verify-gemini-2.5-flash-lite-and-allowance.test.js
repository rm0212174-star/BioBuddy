/**
 * ==============================================================================
 * BioBuddy - Gemini 2.5 Flash-Lite & Student Daily Allowance Test Suite
 * File: test/verify-gemini-2.5-flash-lite-and-allowance.test.js
 * ==============================================================================
 */

const assert = require('node:assert');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

process.env.NODE_ENV = 'test';
process.env.PORT = '4009';

const {
  server,
  DEFAULT_MODEL,
  PRIMARY_MODEL,
  FALLBACK_MODEL,
  ALLOWED_MODELS,
  MODEL_CASCADE,
  DAILY_AI_QUESTION_LIMIT,
  ADMIN_DAILY_AI_QUESTION_LIMIT,
  getUserDailyLimit,
  getUserDailyUsage,
  recordUserQuestionSuccess,
  aiUserDailyUsage,
  aiQuestionCache,
  getCachedAiAnswer,
  setCachedAiAnswer,
  checkDailyQuotaState,
  markDailyQuotaExhausted,
  clearDailyQuotaExhausted,
  activeInFlightRequests
} = require('../server.js');

function makeRequest(method, pathname, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request({
      hostname: '127.0.0.1',
      port: 4009,
      path: pathname,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
        ...headers
      }
    }, res => {
      let raw = '';
      res.on('data', chunk => { raw += chunk; });
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(raw); } catch (_) {}
        resolve({ status: res.statusCode, headers: res.headers, raw, json });
      });
    });
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function runTests() {
  console.log('\n======================================================');
  console.log('🧪 RUNNING GEMINI 2.5 FLASH-LITE & ALLOWANCE TEST SUITE');
  console.log('======================================================\n');

  await new Promise(resolve => server.listen(4009, '127.0.0.1', resolve));

  try {
    // --------------------------------------------------------------------------
    // 1. Primary Model Configuration & Cascade Order
    // --------------------------------------------------------------------------
    console.log('--- 1. Primary Model Configuration & Cascade Hierarchy ---');

    assert.strictEqual(DEFAULT_MODEL, 'gemini-2.5-flash-lite', 'DEFAULT_MODEL must be gemini-2.5-flash-lite');
    assert.strictEqual(PRIMARY_MODEL, 'gemini-2.5-flash-lite', 'PRIMARY_MODEL must be gemini-2.5-flash-lite');
    assert.strictEqual(FALLBACK_MODEL, 'gemini-3.5-flash-lite', 'FALLBACK_MODEL should be gemini-3.5-flash-lite');
    assert.strictEqual(MODEL_CASCADE[0], 'gemini-2.5-flash-lite', 'Cascade must start with gemini-2.5-flash-lite');
    assert.strictEqual(MODEL_CASCADE[1], 'gemini-3.5-flash-lite', 'Second in cascade should be gemini-3.5-flash-lite');
    assert.ok(ALLOWED_MODELS.includes('gemini-2.5-flash-lite'), 'ALLOWED_MODELS must include gemini-2.5-flash-lite');
    assert.ok(ALLOWED_MODELS.includes('gemini-3.5-flash-lite'), 'ALLOWED_MODELS must include gemini-3.5-flash-lite');
    assert.ok(ALLOWED_MODELS.includes('gemini-2.5-flash'), 'ALLOWED_MODELS must include gemini-2.5-flash');
    assert.ok(ALLOWED_MODELS.includes('gemini-1.5-flash'), 'ALLOWED_MODELS must include gemini-1.5-flash');
    console.log('  ✅ PASS: 1. Gemini 2.5 Flash-Lite correctly established as PRIMARY_MODEL and top of MODEL_CASCADE');

    // --------------------------------------------------------------------------
    // 2. Student vs Admin Configurable Allowance Limits
    // --------------------------------------------------------------------------
    console.log('\n--- 2. Student & Admin Configurable Allowance Limits ---');

    assert.strictEqual(DAILY_AI_QUESTION_LIMIT, 10, 'Student default allowance must be 10');
    assert.strictEqual(ADMIN_DAILY_AI_QUESTION_LIMIT, 50, 'Admin default allowance must be 50');

    const studentLimit = getUserDailyLimit('student_uuid_101');
    assert.strictEqual(studentLimit, 10, 'Ordinary student must receive 10 questions/day');

    const adminLimit = getUserDailyLimit('admin@biobuddy.edu');
    assert.strictEqual(adminLimit, 50, 'Admin account must receive 50 questions/day');
    console.log('  ✅ PASS: 2. Configurable allowance distinguishes ordinary students (10) and admin accounts (50)');

    // --------------------------------------------------------------------------
    // 3. User Daily Allowance Query Endpoint (/api/ai/allowance)
    // --------------------------------------------------------------------------
    console.log('\n--- 3. /api/ai/allowance Endpoint Verification ---');

    const testStudentId = `student_unit_test_${Date.now()}`;
    const allowanceRes = await makeRequest('GET', '/api/ai/allowance', null, {
      'x-biobuddy-user-id': testStudentId
    });

    assert.strictEqual(allowanceRes.status, 200);
    assert.strictEqual(allowanceRes.json.ok, true);
    assert.strictEqual(allowanceRes.json.total, 10);
    assert.strictEqual(allowanceRes.json.remaining, 10);
    assert.strictEqual(allowanceRes.json.used, 0);
    assert.strictEqual(allowanceRes.json.allowed, true);
    assert.ok(allowanceRes.json.date, 'Must return current period date');
    console.log('  ✅ PASS: 3. /api/ai/allowance reports accurate initial 10-question student allowance');

    // Test UTC query parameter support
    const utcRes = await makeRequest('GET', '/api/ai/allowance?tz=UTC', null, {
      'x-biobuddy-user-id': testStudentId
    });
    assert.strictEqual(utcRes.status, 200);
    assert.strictEqual(utcRes.json.timeZone, 'UTC');
    assert.strictEqual(utcRes.json.resetsAt, 'Midnight UTC');
    console.log('  ✅ PASS: 4. /api/ai/allowance?tz=UTC reports UTC-based date boundary');

    // --------------------------------------------------------------------------
    // 4. Failed Requests DO NOT Deduct Student Daily Allowance
    // --------------------------------------------------------------------------
    console.log('\n--- 4. Allowance Protection on Failed Requests ---');

    process.env.GEMINI_API_KEY = 'AIzaSy_TEST_ALLOWANCE_KEY';
    clearDailyQuotaExhausted();

    const originalFetch = global.fetch;

    // Simulate upstream 502 Bad Gateway
    global.fetch = async () => {
      return new Response(JSON.stringify({
        error: { code: 502, message: 'Bad Gateway from Google upstream' }
      }), { status: 502, headers: { 'Content-Type': 'application/json' } });
    };

    const failRes = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'What is the function of DNA polymerase III?'
    }, {
      'x-biobuddy-user-id': testStudentId
    });

    assert.strictEqual(failRes.status, 502);

    // Verify allowance is still 10 (NO DEDUCTION ON FAILURE)
    const afterFail = getUserDailyUsage(testStudentId);
    assert.strictEqual(afterFail.count, 0, 'Count must remain 0 after failed request');
    assert.strictEqual(afterFail.remaining, 10, 'Remaining must remain 10 after failed request');
    console.log('  ✅ PASS: 5. Upstream error (502) does NOT decrement student daily allowance');

    // --------------------------------------------------------------------------
    // 5. Successful Response Decrements Allowance Accurately
    // --------------------------------------------------------------------------
    console.log('\n--- 5. Allowance Decrement on Successful Delivery ---');

    global.fetch = async (url) => {
      if (url.includes('models/')) {
        return new Response(JSON.stringify({
          candidates: [{
            content: { parts: [{ text: 'DNA polymerase III is the primary prokaryotic replicative enzyme synthesizing DNA in the 5′ to 3′ direction.' }] }
          }]
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return new Response(JSON.stringify({}), { status: 200 });
    };

    const successRes = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'What is the function of DNA polymerase III?'
    }, {
      'x-biobuddy-user-id': testStudentId
    });

    assert.strictEqual(successRes.status, 200);
    assert.strictEqual(successRes.json.ok, true);
    assert.strictEqual(successRes.json.allowance.used, 1);
    assert.strictEqual(successRes.json.allowance.remaining, 9);
    assert.strictEqual(successRes.json.allowance.total, 10);

    const afterSuccess = getUserDailyUsage(testStudentId);
    assert.strictEqual(afterSuccess.count, 1);
    assert.strictEqual(afterSuccess.remaining, 9);
    console.log('  ✅ PASS: 6. Successful answer delivery decrements student allowance (9 remaining)');

    // --------------------------------------------------------------------------
    // 6. Educational Q&A In-Memory Cache Optimization
    // --------------------------------------------------------------------------
    console.log('\n--- 6. Educational Q&A In-Memory Cache Optimization ---');

    let fetchCallsDuringCacheTest = 0;
    global.fetch = async (url) => {
      fetchCallsDuringCacheTest++;
      return new Response(JSON.stringify({
        candidates: [{
          content: { parts: [{ text: 'CRISPR-Cas9 uses sgRNA to induce targeted double-strand breaks at specific genomic loci.' }] }
        }]
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    };

    const studentB = `student_b_${Date.now()}`;
    const studentC = `student_c_${Date.now()}`;

    // Student B asks the question first (cache miss -> calls upstream Gemini)
    const t0 = Date.now();
    const resB = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'Explain the mechanism of CRISPR-Cas9'
    }, {
      'x-biobuddy-user-id': studentB
    });
    const timeB = Date.now() - t0;

    assert.strictEqual(resB.status, 200);
    assert.strictEqual(resB.json.allowance.used, 1);
    assert.strictEqual(fetchCallsDuringCacheTest, 1, 'First query must call upstream API once');

    // Student C asks the identical question (cache hit -> served from cache without upstream call!)
    const t1 = Date.now();
    const resC = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'Explain the mechanism of CRISPR-Cas9'
    }, {
      'x-biobuddy-user-id': studentC
    });
    const timeC = Date.now() - t1;

    assert.strictEqual(resC.status, 200);
    assert.strictEqual(resC.json.cached, true, 'Second identical inquiry must be flagged as cached');
    assert.strictEqual(fetchCallsDuringCacheTest, 1, 'Cache hit must NOT make additional upstream API call');
    assert.strictEqual(resC.json.allowance.used, 1, 'Student C allowance must be decremented properly');
    assert.strictEqual(resC.json.allowance.remaining, 9);
    assert.ok(timeC < 100, `Cached response must be ultra-fast (< 100ms, was ${timeC}ms)`);
    console.log(`  ✅ PASS: 7. Repeated inquiry served from educational cache in ${timeC}ms with 0 upstream API calls consumed`);

    // --------------------------------------------------------------------------
    // 7. Student Daily Allowance Exhaustion (429 user_daily_allowance)
    // --------------------------------------------------------------------------
    console.log('\n--- 7. Student Daily Allowance Exhaustion Enforcement ---');

    const studentD = `student_d_${Date.now()}`;
    // Simulate student asking 10 questions
    for (let i = 1; i <= 10; i++) {
      recordUserQuestionSuccess(studentD, `Question ${i}`);
    }

    const exhaustedUsage = getUserDailyUsage(studentD);
    assert.strictEqual(exhaustedUsage.allowed, false);
    assert.strictEqual(exhaustedUsage.remaining, 0);

    const blockedRes = await makeRequest('POST', '/api/ai/chat', {
      prompt: '11th question of the day'
    }, {
      'x-biobuddy-user-id': studentD
    });

    assert.strictEqual(blockedRes.status, 429);
    assert.strictEqual(blockedRes.json.error, 'DAILY_ALLOWANCE_EXCEEDED');
    assert.strictEqual(blockedRes.json.quotaType, 'user_daily_allowance');
    assert.strictEqual(blockedRes.json.remaining, 0);
    assert.strictEqual(blockedRes.json.message, "You've used all 10 AI questions for today. Your allowance will renew tomorrow.");
    console.log('  ✅ PASS: 8. 11th question blocked with DAILY_ALLOWANCE_EXCEEDED and exact friendly lock message');

    // --------------------------------------------------------------------------
    // 8. Honest Distinction: Provider Quota vs Application Allowance
    // --------------------------------------------------------------------------
    console.log('\n--- 8. Upstream Provider Quota Separation & Honest Error Messaging ---');

    markDailyQuotaExhausted();
    assert.strictEqual(checkDailyQuotaState(), true);

    const freshStudent = `fresh_student_${Date.now()}`;
    const quotaExhaustedRes = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'Uncached inquiry during upstream quota exhaustion'
    }, {
      'x-biobuddy-user-id': freshStudent
    });

    assert.strictEqual(quotaExhaustedRes.status, 429);
    assert.strictEqual(quotaExhaustedRes.json.error, 'DAILY_QUOTA_EXCEEDED');
    assert.strictEqual(quotaExhaustedRes.json.quotaType, 'daily');
    assert.strictEqual(quotaExhaustedRes.json.retryable, false);
    assert.ok(quotaExhaustedRes.json.message.includes('free tier'));
    assert.ok(quotaExhaustedRes.json.message.includes('midnight UTC'));

    // Verify fresh student's personal allowance was NOT decremented by provider quota
    const freshStudentUsage = getUserDailyUsage(freshStudent);
    assert.strictEqual(freshStudentUsage.count, 0, 'Fresh student allowance must not be deducted by provider 429');
    assert.strictEqual(freshStudentUsage.remaining, 10);
    clearDailyQuotaExhausted();
    console.log('  ✅ PASS: 9. Provider daily quota correctly separated from student allowance with midnight UTC message');

    // --------------------------------------------------------------------------
    // 9. Client-Side AI Assistant & DOM Layout Integrity
    // --------------------------------------------------------------------------
    console.log('\n--- 9. Frontend DOM & Client-Side Configuration ---');

    const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
    assert.ok(html.includes('value="gemini-2.5-flash-lite"'), 'index.html must have gemini-2.5-flash-lite option');
    assert.ok(html.includes('id="aiAllowancePill"'), 'index.html must include #aiAllowancePill');
    assert.ok(html.includes('id="aiAllowanceLockedBanner"'), 'index.html must include #aiAllowanceLockedBanner');
    assert.ok(html.includes('biobuddy-cache-v18'), 'index.html must use biobuddy-cache-v18');
    assert.ok(html.includes('js/ai-assistant.js?v=3.2.0'), 'index.html must reference ai-assistant.js?v=3.2.0');
    assert.ok(html.includes('js/app.js?v=3.9.3') || html.includes('js/app.js?v=3.9.4'), 'index.html must reference app.js?v=3.9.3 or newer');

    const aiAssistantJs = fs.readFileSync(path.join(__dirname, '../js/ai-assistant.js'), 'utf8');
    assert.ok(aiAssistantJs.includes("const DEFAULT_MODEL = 'gemini-2.5-flash-lite';"), 'ai-assistant.js must default to gemini-2.5-flash-lite');

    const swJs = fs.readFileSync(path.join(__dirname, '../sw.js'), 'utf8');
    assert.ok(swJs.includes("const CACHE_NAME = 'biobuddy-cache-v18';"), 'sw.js must use biobuddy-cache-v18');

    console.log('  ✅ PASS: 10. index.html, js/ai-assistant.js, and sw.js all verified for Flash-Lite and cache v18');

    // Restore fetch and env
    global.fetch = originalFetch;
    delete process.env.GEMINI_API_KEY;

    console.log('\n======================================================');
    console.log('🎉 ALL 10 GEMINI 2.5 FLASH-LITE & ALLOWANCE TESTS PASSED!');
    console.log('======================================================\n');
  } finally {
    server.close();
  }
}

runTests().catch(err => {
  console.error('\n❌ TEST SUITE FAILED:', err);
  process.exit(1);
});
