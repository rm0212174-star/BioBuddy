/**
 * ==============================================================================
 * BioBuddy - AI Server, Security & Quota Integration Test Suite
 * File: test/ai-server.test.js
 * 
 * 100% Mocked - NEVER performs live network calls to Google Gemini API.
 * ==============================================================================
 */

// Ensure clean test environment without loading production .env
process.env.NODE_ENV = 'test';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;
process.env.PORT = '3999';
process.env.RATE_LIMIT_PER_MINUTE = '5'; // Low limit for rapid rate-limit testing
process.env.MAX_PROMPT_LENGTH = '500';

const http = require('node:http');
const assert = require('node:assert');
const path = require('node:path');

const {
  server,
  checkRateLimit,
  getGeminiApiKey,
  callGeminiApi,
  parseGeminiError,
  checkDailyQuotaState,
  markDailyQuotaExhausted,
  clearDailyQuotaExhausted
} = require('../server.js');

const BASE_URL = 'http://127.0.0.1:3999';

function makeRequest(method, path, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const reqHeaders = { ...headers };
    let payload = null;

    if (body !== null) {
      payload = typeof body === 'string' ? body : JSON.stringify(body);
      reqHeaders['Content-Type'] = reqHeaders['Content-Type'] || 'application/json';
      reqHeaders['Content-Length'] = Buffer.byteLength(payload);
    }

    const req = http.request(url, { method, headers: reqHeaders }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        let json = null;
        try {
          json = JSON.parse(data);
        } catch (_) {}
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: data,
          json
        });
      });
    });

    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Starting BioBuddy AI Server & Quota Test Suite (100% Mocked)...\n');
  let passed = 0;
  let failed = 0;

  async function test(name, fn) {
    try {
      await fn();
      console.log(`  ✅ PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ FAIL: ${name}`);
      console.error(`     Error: ${err.message}\n`);
      failed++;
    }
  }

  // Start server on test port
  await new Promise(resolve => server.listen(3999, '0.0.0.0', resolve));

  try {
    // Test 1: Static file serving (Index)
    await test('Static file server serves index.html at root /', async () => {
      const res = await makeRequest('GET', '/');
      assert.strictEqual(res.status, 200);
      assert.ok(res.body.includes('BioBuddy'), 'Response should contain BioBuddy title');
      assert.strictEqual(res.headers['x-content-type-options'], 'nosniff');
    });

    // Test 2: Directory traversal prevention
    await test('Directory traversal attack is blocked with 403 or 404', async () => {
      const res = await makeRequest('GET', '/../../Windows/win.ini');
      assert.ok(res.status === 403 || res.status === 404, `Status was ${res.status}`);
    });

    // Test 3: Health endpoint
    await test('GET /api/health reports server health, model, and dynamic CORS headers', async () => {
      const res = await makeRequest('GET', '/api/health', null, { 'Origin': 'http://localhost:3000' });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.status, 'ok');
      assert.strictEqual(res.json.geminiConfigured, false);
      assert.strictEqual(res.json.dailyQuotaExhausted, false);
      assert.strictEqual(res.headers['access-control-allow-origin'], 'http://localhost:3000');
      assert.ok(res.json.timestamp);
    });

    // Test 4: CORS OPTIONS preflight
    await test('OPTIONS /api/ai/chat returns 204 with dynamic CORS preflight headers', async () => {
      const res = await makeRequest('OPTIONS', '/api/ai/chat', null, { 'Origin': 'http://localhost:3000' });
      assert.strictEqual(res.status, 204);
      assert.strictEqual(res.headers['access-control-allow-origin'], 'http://localhost:3000');
      assert.ok(res.headers['access-control-allow-methods'].includes('POST'));
    });

    // Test 4b: Production CORS behavior
    await test('Production CORS allows APP_ORIGIN and denies unknown origins', async () => {
      process.env.APP_ORIGIN = 'https://biobuddy.com';
      
      // Allowed
      const allowedRes = await makeRequest('GET', '/api/health', null, { 'Origin': 'https://biobuddy.com' });
      assert.strictEqual(allowedRes.headers['access-control-allow-origin'], 'https://biobuddy.com');
      
      // Denied
      const deniedRes = await makeRequest('GET', '/api/health', null, { 'Origin': 'https://evil.com' });
      assert.strictEqual(deniedRes.headers['access-control-allow-origin'], undefined);
      
      delete process.env.APP_ORIGIN;
    });

    // Test 5: Status endpoint when unconfigured
    await test('GET /api/ai/status reports configured: false without API key', async () => {
      const res = await makeRequest('GET', '/api/ai/status');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.strictEqual(res.json.configured, false);
      assert.strictEqual(typeof res.json.apiKey, 'undefined', 'Secret apiKey must never be exposed');
      assert.ok(Array.isArray(res.json.allowedModels));
    });

    // Test 6: Diagnostics probe when unconfigured
    await test('POST /api/ai/test reports unconfigured state honestly', async () => {
      const res = await makeRequest('POST', '/api/ai/test');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.configured, false);
      assert.strictEqual(res.json.live, false);
      assert.ok(res.json.message.includes('GEMINI_API_KEY is not set'));
    });

    // Test 7: Chat endpoint when unconfigured
    await test('POST /api/ai/chat returns 503 GEMINI_NOT_CONFIGURED when key is absent', async () => {
      const res = await makeRequest('POST', '/api/ai/chat', { prompt: 'What is CRISPR?' });
      assert.strictEqual(res.status, 503);
      assert.strictEqual(res.json.ok, false);
      assert.strictEqual(res.json.error, 'GEMINI_NOT_CONFIGURED');
    });

    // Test 8: Input Validation - Empty Prompt
    await test('POST /api/ai/chat rejects empty prompt with 400 EMPTY_PROMPT', async () => {
      const res = await makeRequest('POST', '/api/ai/chat', { prompt: '   ' });
      assert.strictEqual(res.status, 400);
      assert.strictEqual(res.json.error, 'EMPTY_PROMPT');
    });

    // Test 9: Input Validation - Oversized Prompt
    await test('POST /api/ai/chat rejects oversized prompt with 400 PROMPT_TOO_LONG', async () => {
      const hugePrompt = 'A'.repeat(600); // MAX_PROMPT_LENGTH set to 500 in test
      const res = await makeRequest('POST', '/api/ai/chat', { prompt: hugePrompt });
      assert.strictEqual(res.status, 400);
      assert.strictEqual(res.json.error, 'PROMPT_TOO_LONG');
    });

    // Test 10: Input Validation - Malformed JSON
    await test('POST /api/ai/chat rejects malformed JSON with 400 INVALID_JSON', async () => {
      const res = await makeRequest('POST', '/api/ai/chat', '{ bad json: 123 }');
      assert.strictEqual(res.status, 400);
      assert.strictEqual(res.json.error, 'INVALID_JSON');
    });

    // Test 11: Rate limiting (Per-IP sliding window) - Zero live Gemini calls
    await test('Per-IP Rate limiter enforces 429 when threshold exceeded', async () => {
      const testHeaders = { 'x-forwarded-for': '198.51.100.42' };
      for (let i = 0; i < 5; i++) {
        await makeRequest('POST', '/api/ai/chat', { prompt: `Test question ${i}` }, testHeaders);
      }
      const blockedRes = await makeRequest('POST', '/api/ai/chat', { prompt: 'Overflow question' }, testHeaders);
      assert.strictEqual(blockedRes.status, 429);
      assert.strictEqual(blockedRes.json.error, 'RATE_LIMIT_EXCEEDED');
      assert.ok(blockedRes.headers['retry-after'], 'Should include Retry-After header');
    });

    // Test 12: parseGeminiError Classification & Sanitization Unit Tests
    await test('parseGeminiError accurately classifies daily vs per-minute quotas and redacts keys', async () => {
      // 1. Daily Quota error
      const dailyErr = {
        status: 429,
        message: JSON.stringify({
          error: {
            code: 429,
            message: 'Quota exceeded for quota metric Queries and limit Queries per day of service generativelanguage.googleapis.com',
            status: 'RESOURCE_EXHAUSTED',
            details: [{ '@type': 'type.googleapis.com/google.rpc.QuotaFailure', violations: [{ description: 'Queries per day' }] }]
          }
        })
      };
      const parsedDaily = parseGeminiError(dailyErr);
      assert.strictEqual(parsedDaily.status, 429);
      assert.strictEqual(parsedDaily.isDailyQuota, true);
      assert.strictEqual(parsedDaily.isPerMinuteQuota, false);

      // 2. Per-minute rate limit with RetryInfo
      const rateErr = {
        status: 429,
        message: JSON.stringify({
          error: {
            code: 429,
            message: 'Resource exhausted: rate limit exceeded for key=AIzaSy_SECRET_987',
            status: 'RESOURCE_EXHAUSTED',
            details: [{ '@type': 'type.googleapis.com/google.rpc.RetryInfo', retryDelay: '14.2s' }]
          }
        })
      };
      const parsedRate = parseGeminiError(rateErr);
      assert.strictEqual(parsedRate.status, 429);
      assert.strictEqual(parsedRate.isDailyQuota, false);
      assert.strictEqual(parsedRate.isPerMinuteQuota, true);
      assert.strictEqual(parsedRate.retryDelaySeconds, 15);
      assert.ok(!parsedRate.sanitizedMessage.includes('AIzaSy_SECRET_987'), 'Key must be redacted');
      assert.ok(parsedRate.sanitizedMessage.includes('[REDACTED]'), 'Key replaced with [REDACTED]');

      // 3. 503 High Demand / Overloaded error
      const overloadErr = {
        status: 503,
        message: 'This model is currently experiencing high demand. Spikes in demand are causing temporary unavailability. Please try again later.'
      };
      const parsedOverload = parseGeminiError(overloadErr);
      assert.strictEqual(parsedOverload.status, 503);
      assert.strictEqual(parsedOverload.isOverloaded, true);
      assert.strictEqual(parsedOverload.is503, true);
      assert.strictEqual(parsedOverload.retryDelaySeconds, 3);
    });

    // Test 13: Mock Gemini Upstream Test with Multi-Turn Conversation Context
    await test('Server proxies query to Gemini, includes headers, and preserves multi-turn context', async () => {
      const originalFetch = global.fetch;
      let interceptedUrl = null;
      let interceptedHeaders = null;
      let interceptedBody = null;

      global.fetch = async (url, opts) => {
        interceptedUrl = String(url);
        interceptedHeaders = opts.headers;
        interceptedBody = JSON.parse(opts.body);
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: 'Taq polymerase is a thermostable DNA polymerase from Thermus aquaticus.' }] } }]
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_MOCK_TEST_KEY_123456';
      clearDailyQuotaExhausted();

      const chatRes = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'Explain Taq polymerase in PCR',
        model: 'gemini-1.5-flash',
        history: [
          { role: 'user', parts: [{ text: 'What is PCR?' }] },
          { role: 'model', parts: [{ text: 'PCR is polymerase chain reaction.' }] }
        ]
      }, { 'x-forwarded-for': '198.51.100.99' });

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(chatRes.status, 200);
      assert.strictEqual(chatRes.json.ok, true);
      assert.ok(chatRes.json.text.includes('Taq polymerase'));
      assert.ok(interceptedUrl.includes('models/gemini-1.5-flash:generateContent'));
      assert.strictEqual(interceptedBody.contents.length, 3, 'Must contain 2 history turns plus current question');
    });

    // Test 14: Upstream Daily Quota Exhaustion returns HTTP 429 DAILY_QUOTA_EXCEEDED
    await test('Upstream Daily Quota Exhaustion returns 429 DAILY_QUOTA_EXCEEDED with non-retryable flag', async () => {
      const originalFetch = global.fetch;
      global.fetch = async () => {
        return new Response(JSON.stringify({
          error: {
            code: 429,
            message: 'Quota exceeded for quota metric Queries and limit Queries per day of service generativelanguage.googleapis.com',
            status: 'RESOURCE_EXHAUSTED',
            details: [{ '@type': 'type.googleapis.com/google.rpc.QuotaFailure', violations: [{ description: 'Queries per day' }] }]
          }
        }), { status: 429, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_MOCK_TEST_KEY_123456';
      clearDailyQuotaExhausted();

      const chatRes = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'What is SDS-PAGE?'
      }, { 'x-forwarded-for': '198.51.100.101' });

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(chatRes.status, 429);
      assert.strictEqual(chatRes.json.ok, false);
      assert.strictEqual(chatRes.json.error, 'DAILY_QUOTA_EXCEEDED');
      assert.strictEqual(chatRes.json.quotaType, 'daily');
      assert.strictEqual(chatRes.json.retryable, false);
      assert.ok(chatRes.json.message.includes('Daily Gemini API quota'));
      assert.strictEqual(checkDailyQuotaState(), true, 'Server state must record daily quota exhausted');
    });

    // Test 15: Subsequent chat calls short-circuit immediately without making upstream requests
    await test('Subsequent requests short-circuit immediately while daily quota is exhausted', async () => {
      let upstreamCalled = false;
      const originalFetch = global.fetch;
      global.fetch = async () => {
        upstreamCalled = true;
        return new Response('{}', { status: 200 });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_MOCK_TEST_KEY_123456';
      markDailyQuotaExhausted();

      const chatRes = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'Another query during daily quota lockout'
      }, { 'x-forwarded-for': '198.51.100.102' });

      global.fetch = originalFetch;
      clearDailyQuotaExhausted();
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(upstreamCalled, false, 'Upstream must NOT be called when daily quota is exhausted');
      assert.strictEqual(chatRes.status, 429);
      assert.strictEqual(chatRes.json.error, 'DAILY_QUOTA_EXCEEDED');
    });

    // Test 16: Upstream Temporary Rate Limit returns RATE_LIMIT_EXCEEDED with Retry-After header
    await test('Upstream temporary rate limit returns RATE_LIMIT_EXCEEDED with Retry-After header', async () => {
      const originalFetch = global.fetch;
      global.fetch = async () => {
        return new Response(JSON.stringify({
          error: {
            code: 429,
            message: 'Resource exhausted: rate limit exceeded per minute',
            status: 'RESOURCE_EXHAUSTED',
            details: [{ '@type': 'type.googleapis.com/google.rpc.RetryInfo', retryDelay: '8s' }]
          }
        }), { status: 429, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_MOCK_TEST_KEY_123456';
      clearDailyQuotaExhausted();

      const chatRes = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'Calculate DNA melting temperature'
      }, { 'x-forwarded-for': '198.51.100.103' });

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(chatRes.status, 429);
      assert.strictEqual(chatRes.json.error, 'RATE_LIMIT_EXCEEDED');
      assert.strictEqual(chatRes.json.quotaType, 'per_minute');
      assert.strictEqual(chatRes.json.retryable, true);
      assert.strictEqual(chatRes.json.retryAfter, 8);
      assert.strictEqual(chatRes.headers['retry-after'], '8');
    });

    // Test 17: Bounded retry for transient rate limits
    await test('Server executes bounded retry for transient limits with short delays', async () => {
      const originalFetch = global.fetch;
      let attemptCount = 0;

      global.fetch = async () => {
        attemptCount++;
        if (attemptCount === 1) {
          return new Response(JSON.stringify({
            error: {
              code: 429,
              message: 'Temporary rate limit burst',
              status: 'RESOURCE_EXHAUSTED',
              details: [{ '@type': 'type.googleapis.com/google.rpc.RetryInfo', retryDelay: '1s' }]
            }
          }), { status: 429, headers: { 'Content-Type': 'application/json' } });
        }
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: 'DNA Tm is approximately 64.9 + 41 * (yG + zC - 16.4) / (wA + xT + yG + zC)' }] } }]
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_MOCK_TEST_KEY_123456';
      clearDailyQuotaExhausted();

      const chatRes = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'Calculate primer Tm'
      }, { 'x-forwarded-for': '198.51.100.104' });

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(attemptCount, 2, 'Should retry exactly once for short transient delay');
      assert.strictEqual(chatRes.status, 200);
      assert.strictEqual(chatRes.json.ok, true);
      assert.ok(chatRes.json.text.includes('DNA Tm'));
    });

    // Test 18: Upstream 503 high demand returns HTTP 503 MODEL_HIGH_DEMAND with Retry-After header and user-friendly message
    await test('Upstream 503 high demand returns HTTP 503 MODEL_HIGH_DEMAND with Retry-After header and clear student message', async () => {
      const originalFetch = global.fetch;
      let callCount = 0;
      global.fetch = async () => {
        callCount++;
        return new Response(JSON.stringify({
          error: {
            code: 503,
            message: 'This model is currently experiencing high demand. Spikes in demand are causing temporary unavailability. Please try again later.',
            status: 'UNAVAILABLE'
          }
        }), { status: 503, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_MOCK_TEST_KEY_123456';
      clearDailyQuotaExhausted();

      const chatRes = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'What is recombinant DNA technology?'
      }, { 'x-forwarded-for': '198.51.100.105' });

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(chatRes.status, 503);
      assert.strictEqual(chatRes.json.ok, false);
      assert.strictEqual(chatRes.json.error, 'MODEL_HIGH_DEMAND');
      assert.strictEqual(chatRes.json.retryable, true);
      assert.ok(chatRes.json.message.includes('experiencing high demand'));
      assert.ok(chatRes.headers['retry-after']);
      assert.ok(callCount >= 2, 'Should have executed retry or fallback before returning 503');
    });

    // Test 19: GET /api/ai/allowance reports 10 questions/day allowance in Asia/Kolkata
    await test('GET /api/ai/allowance returns accurate initial student allowance in Asia/Kolkata', async () => {
      const res = await makeRequest('GET', '/api/ai/allowance', null, {
        'x-biobuddy-user-id': 'student_test_alpha'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.strictEqual(res.json.total, 10);
      assert.strictEqual(res.json.remaining, 10);
      assert.strictEqual(res.json.used, 0);
      assert.strictEqual(res.json.allowed, true);
      assert.strictEqual(res.json.timeZone, 'Asia/Kolkata');
      assert.strictEqual(res.json.message, '10 of 10 questions remaining today');
    });

    // Test 20: Successful AI response decrements user daily allowance; failed attempts do NOT deduct
    await test('Successful AI response decrements allowance; failed attempts do NOT deduct quota', async () => {
      const testUserId = 'student_test_beta';

      // 1. Failed request (unconfigured key) should NOT deduct
      const failedRes = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'What is CRISPR?',
        userId: testUserId
      }, { 'x-forwarded-for': '198.51.100.110' });
      assert.strictEqual(failedRes.status, 503);

      const check1 = await makeRequest('GET', '/api/ai/allowance', null, {
        'x-biobuddy-user-id': testUserId
      });
      assert.strictEqual(check1.json.remaining, 10, 'Failed query must not deduct from 10 allowance');

      // 2. Successful request DOES deduct exactly 1
      const originalFetch = global.fetch;
      global.fetch = async () => {
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: 'CRISPR is a gene-editing mechanism.' }] } }]
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_MOCK_TEST_KEY_123456';
      clearDailyQuotaExhausted();

      const successRes = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'What is CRISPR?',
        userId: testUserId
      }, { 'x-forwarded-for': '198.51.100.111' });

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(successRes.status, 200);
      assert.strictEqual(successRes.json.allowance.remaining, 9);
      assert.strictEqual(successRes.json.allowance.used, 1);

      const check2 = await makeRequest('GET', '/api/ai/allowance', null, {
        'x-biobuddy-user-id': testUserId
      });
      assert.strictEqual(check2.json.remaining, 9);
      assert.strictEqual(check2.json.used, 1);
      assert.strictEqual(check2.json.message, '9 of 10 questions remaining today');
    });

    // Test 21: Exhausting 10 questions rejects subsequent requests with exact lock message
    await test('Exhausting all 10 questions locks endpoint with exact renewal message', async () => {
      const testUserId = 'student_test_gamma';
      const originalFetch = global.fetch;
      global.fetch = async () => {
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: 'Answer for science.' }] } }]
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_MOCK_TEST_KEY_123456';
      clearDailyQuotaExhausted();

      // Submit 10 questions
      for (let i = 1; i <= 10; i++) {
        const res = await makeRequest('POST', '/api/ai/chat', {
          prompt: `Question number ${i}`,
          userId: testUserId
        }, { 'x-forwarded-for': `198.51.100.${120 + i}` });
        assert.strictEqual(res.status, 200);
        assert.strictEqual(res.json.allowance.used, i);
        assert.strictEqual(res.json.allowance.remaining, 10 - i);
      }

      // 11th request must be blocked
      const blockedRes = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'Question number 11',
        userId: testUserId
      }, { 'x-forwarded-for': '198.51.100.135' });

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(blockedRes.status, 429);
      assert.strictEqual(blockedRes.json.error, 'DAILY_ALLOWANCE_EXCEEDED');
      assert.strictEqual(blockedRes.json.remaining, 0);
      assert.strictEqual(blockedRes.json.message, "You've used all 10 AI questions for today. Your allowance will renew tomorrow.");

      // Check allowance endpoint
      const allowanceRes = await makeRequest('GET', '/api/ai/allowance', null, {
        'x-biobuddy-user-id': testUserId
      });
      assert.strictEqual(allowanceRes.json.allowed, false);
      assert.strictEqual(allowanceRes.json.remaining, 0);
      assert.strictEqual(allowanceRes.json.message, "You've used all 10 AI questions for today. Your allowance will renew tomorrow.");
    });

  } finally {
    server.close();
  }

  console.log(`\n======================================================`);
  console.log(`Test Suite Finished: ${passed} passed, ${failed} failed`);
  console.log(`======================================================\n`);

  if (failed > 0) {
    process.exit(1);
  }
}

runTests().catch(err => {
  console.error('Test Suite Fatal Error:', err);
  process.exit(1);
});
