/**
 * ==============================================================================
 * BioBuddy - Gemini HTTP 503 Resilience, Bounded Retries & Fallback Test Suite
 * File: test/verify-gemini-503-resilience.test.js
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;
process.env.PORT = '4007';
process.env.RATE_LIMIT_PER_MINUTE = '60';

const http = require('node:http');
const assert = require('node:assert');

const {
  server,
  DEFAULT_MODEL,
  PRIMARY_MODEL,
  FALLBACK_MODEL,
  MODEL_CASCADE,
  callGeminiApi,
  parseGeminiError,
  clearDailyQuotaExhausted
} = require('../server.js');

const BASE_URL = 'http://127.0.0.1:4007';

function makeRequest(method, reqPath, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(reqPath, BASE_URL);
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
  console.log('======================================================');
  console.log('🧪 VERIFYING GEMINI 503 RESILIENCE, RETRIES & FALLBACK');
  console.log('======================================================\n');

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

  await new Promise(resolve => server.listen(4007, '0.0.0.0', resolve));

  try {
    // 1. Model Configuration Audit
    await test('1. Primary model is configured as fast Flash model with verified alternative fallback', async () => {
      assert.ok(PRIMARY_MODEL, 'Primary model must be defined');
      assert.strictEqual(PRIMARY_MODEL, 'gemini-2.5-flash-lite', 'Primary model should default to gemini-2.5-flash-lite');
      assert.ok(FALLBACK_MODEL, 'Fallback model must be defined');
      assert.notStrictEqual(PRIMARY_MODEL, FALLBACK_MODEL, 'Fallback model must differ from primary model');
      assert.ok(MODEL_CASCADE.includes(PRIMARY_MODEL), 'Primary model must be in cascade');
      assert.ok(MODEL_CASCADE.includes(FALLBACK_MODEL), 'Fallback model must be in cascade');
      console.log(`     [Configured Models]: Primary=${PRIMARY_MODEL}, Fallback=${FALLBACK_MODEL}`);
    });

    // 2. Simulated Transient 503 Failure with Single Retry Success
    await test('2. Request returning temporary 503 retries with backoff and succeeds on retry', async () => {
      const originalFetch = global.fetch;
      let fetchAttempts = 0;
      const t0 = Date.now();

      global.fetch = async (url) => {
        fetchAttempts++;
        if (fetchAttempts === 1) {
          // First attempt fails with 503 UNAVAILABLE
          return new Response(JSON.stringify({
            error: {
              code: 503,
              message: 'The service is temporarily unavailable. Spikes in demand.',
              status: 'UNAVAILABLE'
            }
          }), { status: 503, headers: { 'Content-Type': 'application/json' } });
        }
        // Second attempt (retry 1) succeeds
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: 'DNA polymerase synthesizes DNA in 5 to 3 direction.' }] } }]
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_TEST_503_RETRY';
      clearDailyQuotaExhausted();

      const res = await makeRequest('POST', '/api/ai/chat', { prompt: 'How does DNA polymerase work?' });
      const elapsed = Date.now() - t0;

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(res.status, 200, 'Must succeed with HTTP 200 after retry');
      assert.strictEqual(res.json.ok, true);
      assert.ok(res.json.text.includes('DNA polymerase'));
      assert.strictEqual(fetchAttempts, 2, 'Must have made exactly 2 calls (1 initial + 1 retry)');
      console.log(`     [Transient 503 Recovered]: Attempts=${fetchAttempts}, Elapsed=${elapsed}ms`);
    });

    // 3. Persistent 503 on Primary with Fallback Model Success (At Most Twice Retried)
    await test('3. Request retries 503 at most twice on primary, then switches to fallback model', async () => {
      const originalFetch = global.fetch;
      const modelCalls = [];
      const t0 = Date.now();

      global.fetch = async (url, opts) => {
        // Extract model name from URL: /models/<model>:generateContent
        const match = url.toString().match(/models\/([a-zA-Z0-9_\-\.]+):generateContent/);
        const model = match ? match[1] : 'unknown';
        modelCalls.push(model);

        if (model === PRIMARY_MODEL) {
          // Primary model consistently returns 503 UNAVAILABLE
          return new Response(JSON.stringify({
            error: {
              code: 503,
              message: `Model ${PRIMARY_MODEL} is overloaded.`,
              status: 'UNAVAILABLE'
            }
          }), { status: 503, headers: { 'Content-Type': 'application/json' } });
        }

        // Fallback model succeeds
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: `Answer successfully generated by fallback model ${model}.` }] } }]
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_TEST_503_FALLBACK';
      clearDailyQuotaExhausted();

      const res = await makeRequest('POST', '/api/ai/chat', { prompt: 'Explain CRISPR Cas9 mechanism' });
      const elapsed = Date.now() - t0;

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(res.status, 200, 'Must succeed via fallback model');
      assert.strictEqual(res.json.ok, true);
      assert.strictEqual(res.json.model, FALLBACK_MODEL, 'Response must indicate fallback model');

      const primaryCalls = modelCalls.filter(m => m === PRIMARY_MODEL);
      const fallbackCalls = modelCalls.filter(m => m === FALLBACK_MODEL);

      assert.strictEqual(primaryCalls.length, 3, 'Primary model must be called 1 initial + exactly 2 retries (3 calls total)');
      assert.strictEqual(fallbackCalls.length, 1, 'Fallback model must be invoked upon primary exhaustion');
      console.log(`     [Fallback Switch Succeeded]: Primary calls=${primaryCalls.length}, Fallback calls=${fallbackCalls.length}, Time=${elapsed}ms`);
    });

    // 4. Strict Isolation: Permanent Errors (401, 403, Daily Quota) Never Treated as 503
    await test('4. Authentication errors (401, 403, invalid key) and daily quota are NEVER retried as 503', async () => {
      const originalFetch = global.fetch;

      // Test 4a: 401 Invalid Key
      let fetch401Count = 0;
      global.fetch = async () => {
        fetch401Count++;
        return new Response(JSON.stringify({
          error: { code: 401, message: 'API key not valid. Please pass a valid API key.', status: 'UNAUTHENTICATED' }
        }), { status: 401, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_INVALID_KEY';
      clearDailyQuotaExhausted();

      const res401 = await makeRequest('POST', '/api/ai/chat', { prompt: 'Test 401 non-retry' });
      assert.strictEqual(res401.status, 502);
      assert.strictEqual(res401.json.error, 'AI_AUTH_ERROR');
      assert.strictEqual(fetch401Count, 1, '401 MUST NOT be retried (call count must be exactly 1)');

      // Test 4b: 429 Daily Quota Exhaustion
      let fetchQuotaCount = 0;
      global.fetch = async () => {
        fetchQuotaCount++;
        return new Response(JSON.stringify({
          error: {
            code: 429,
            message: 'Quota exceeded: limit Queries per day of service generativelanguage.googleapis.com',
            status: 'RESOURCE_EXHAUSTED',
            details: [{ '@type': 'type.googleapis.com/google.rpc.QuotaFailure', violations: [{ description: 'Queries per day' }] }]
          }
        }), { status: 429, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_QUOTA_TEST';
      clearDailyQuotaExhausted();

      const resQuota = await makeRequest('POST', '/api/ai/chat', { prompt: 'Test quota non-retry' });
      assert.strictEqual(resQuota.status, 429);
      assert.strictEqual(resQuota.json.error, 'DAILY_QUOTA_EXCEEDED');
      assert.strictEqual(fetchQuotaCount, 1, 'Daily quota exhaustion MUST NOT be retried as 503');

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;
    });

    // 5. Bounded Retries: All Models Failing with 503 Stops Cleanly Without Infinite Loops
    await test('5. When all models return 503, retries are bounded and server returns 503 with Retry-After', async () => {
      const originalFetch = global.fetch;
      let totalFetchCalls = 0;

      global.fetch = async () => {
        totalFetchCalls++;
        return new Response(JSON.stringify({
          error: {
            code: 503,
            message: 'Upstream cluster overloaded.',
            status: 'UNAVAILABLE'
          }
        }), { status: 503, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_TEST_ALL_503';
      clearDailyQuotaExhausted();

      const res = await makeRequest('POST', '/api/ai/chat', { prompt: 'Universal 503 test' });

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(res.status, 503, 'Must terminate with HTTP 503');
      assert.strictEqual(res.json.error, 'MODEL_HIGH_DEMAND');
      assert.strictEqual(res.json.retryable, true);
      assert.ok(res.headers['retry-after']);
      // Each model called 1 + 2 = 3 times max
      assert.ok(totalFetchCalls <= MODEL_CASCADE.length * 3, 'Must not exceed max bounded calls across cascade');
      console.log(`     [Clean Bounded Termination]: Total attempts across cascade=${totalFetchCalls}`);
    });

    // 6. Streaming SSE 503 Failover
    await test('6. Streaming requests encounter 503 on primary, retries, and fails over to streaming fallback', async () => {
      const originalFetch = global.fetch;
      const streamModelsInvoked = [];

      global.fetch = async (url) => {
        const match = url.toString().match(/models\/([a-zA-Z0-9_\-\.]+):streamGenerateContent/);
        const model = match ? match[1] : 'unknown';
        streamModelsInvoked.push(model);

        if (model === PRIMARY_MODEL) {
          // Primary stream returns 503
          return new Response(JSON.stringify({
            error: { code: 503, message: 'Primary model stream unavailable', status: 'UNAVAILABLE' }
          }), { status: 503, headers: { 'Content-Type': 'application/json' } });
        }

        // Fallback model streams chunks
        const chunks = ['Gel ', 'electrophoresis ', 'separates ', 'macromolecules.'];
        const stream = new ReadableStream({
          async start(controller) {
            for (const chunk of chunks) {
              const payload = 'data: ' + JSON.stringify({
                candidates: [{ content: { parts: [{ text: chunk }] } }]
              }) + '\r\n\r\n';
              controller.enqueue(new TextEncoder().encode(payload));
            }
            controller.close();
          }
        });
        return new Response(stream, { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_STREAM_503';
      clearDailyQuotaExhausted();

      const res = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'Explain agarose gel electrophoresis',
        stream: true,
        userId: 'stream_student_503'
      });

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(res.status, 200);
      assert.ok(res.headers['content-type'].includes('text/event-stream'));
      assert.ok(res.body.includes('data: {"text":"Gel "}'));
      assert.ok(res.body.includes('data: {"text":"macromolecules."}'));
      assert.ok(res.body.includes('"done":true'));

      const primaryStreams = streamModelsInvoked.filter(m => m === PRIMARY_MODEL);
      const fallbackStreams = streamModelsInvoked.filter(m => m === FALLBACK_MODEL);
      assert.ok(primaryStreams.length >= 1, 'Primary stream must have been attempted');
      assert.ok(fallbackStreams.length >= 1, 'Fallback stream must have succeeded');
      console.log(`     [Streaming 503 Failover]: Primary stream attempts=${primaryStreams.length}, Fallback stream=${fallbackStreams.length}`);
    });

  } finally {
    server.close();
  }

  console.log('\n======================================================');
  console.log(`Gemini 503 Resilience Suite: ${passed} Passed, ${failed} Failed.`);
  console.log('======================================================\n');

  if (failed > 0) process.exit(1);
}

runTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
