/**
 * ==============================================================================
 * BioBuddy - AI Response Speed, Concurrency & Bounded Reliability Test Suite
 * File: test/verify-ai-speed-concurrency.test.js
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;
process.env.PORT = '4003';
process.env.RATE_LIMIT_PER_MINUTE = '60';

const http = require('node:http');
const assert = require('node:assert');

const {
  server,
  getGenAIClient,
  callGeminiApi,
  parseGeminiError,
  clearDailyQuotaExhausted,
  activeInFlightRequests,
  ALLOWED_MODELS,
  DEFAULT_MODEL,
  MODEL_CASCADE
} = require('../server.js');

const BASE_URL = 'http://127.0.0.1:4003';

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

async function runTestSuite() {
  console.log('======================================================');
  console.log('🧪 RUNNING BIOBUDDY AI SPEED & CONCURRENCY TEST SUITE');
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

  await new Promise(resolve => server.listen(4003, '0.0.0.0', resolve));

  try {
    // 1. Model Configuration & Defaults
    await test('1. Default model is set to high-efficiency gemini-3.6-flash with verified cascades', async () => {
      assert.strictEqual(DEFAULT_MODEL, 'gemini-3.6-flash');
      assert.ok(ALLOWED_MODELS.includes('gemini-3.6-flash'));
      assert.ok(ALLOWED_MODELS.includes('gemini-2.5-flash'));
      assert.ok(ALLOWED_MODELS.includes('gemini-1.5-flash'));
      assert.strictEqual(MODEL_CASCADE[0], 'gemini-3.6-flash');
      assert.strictEqual(MODEL_CASCADE[1], 'gemini-3.8-flash');
      assert.ok(MODEL_CASCADE.includes('gemini-2.5-flash'));
    });

    // 2. In-Flight Request Locking (Concurrency Protection)
    await test('2. Concurrent duplicate requests from same user/session return 409 REQUEST_IN_PROGRESS', async () => {
      process.env.GEMINI_API_KEY = 'AIzaSy_TEST_CONCURRENCY_KEY';
      clearDailyQuotaExhausted();

      const originalFetch = global.fetch;
      let resolveFirstCall;
      const firstCallPromise = new Promise(r => { resolveFirstCall = r; });

      let fetchCallCount = 0;
      global.fetch = async (url, opts) => {
        fetchCallCount++;
        if (fetchCallCount === 1) {
          await firstCallPromise;
        }
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: 'Response to question.' }] } }]
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      };

      const testUserId = 'test-concurrent-user-' + Date.now();

      // Launch request 1 (will hang until resolveFirstCall is triggered)
      const req1Promise = makeRequest('POST', '/api/ai/chat', {
        prompt: 'What is transcription?',
        userId: testUserId
      });

      // Small delay to ensure request 1 enters in-flight state
      await new Promise(r => setTimeout(r, 40));

      // Launch request 2 while request 1 is still in-flight
      const req2 = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'What is translation?',
        userId: testUserId
      });

      assert.strictEqual(req2.status, 409, 'Parallel request must return HTTP 409');
      assert.strictEqual(req2.json.error, 'REQUEST_IN_PROGRESS');

      // Release request 1
      resolveFirstCall();
      const req1 = await req1Promise;
      assert.strictEqual(req1.status, 200, 'First request must complete with HTTP 200');

      // Now sequential request 3 should succeed because lock was released
      const req3 = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'What is translation?',
        userId: testUserId
      });
      assert.strictEqual(req3.status, 200, 'Sequential request after lock release must succeed');

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;
    });

    // 3. Conversation History Trimming and Model Payload Compaction
    await test('3. Conversation history is capped to recent turns and truncates long model context', async () => {
      process.env.GEMINI_API_KEY = 'AIzaSy_TEST_HISTORY_KEY';
      clearDailyQuotaExhausted();

      let capturedContents = null;
      const originalFetch = global.fetch;
      global.fetch = async (url, opts) => {
        const bodyObj = JSON.parse(opts.body);
        capturedContents = bodyObj.contents;
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: 'Answer with compact history.' }] } }]
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      };

      // Create a bulky history with 10 lengthy messages
      const bulkyHistory = [];
      for (let i = 1; i <= 10; i++) {
        bulkyHistory.push({
          role: 'user',
          parts: [{ text: `Question ${i}: Tell me all about biochemistry topic ${i}` }]
        });
        bulkyHistory.push({
          role: 'model',
          parts: [{ text: `A very long explanation for question ${i}. `.repeat(60) }] // ~2400 chars each
        });
      }

      const res = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'What is enzyme kinetics?',
        history: bulkyHistory,
        userId: 'history-test-user-' + Date.now()
      });

      assert.strictEqual(res.status, 200);
      assert.ok(capturedContents !== null);
      // History should be capped to at most 6 past turns + current prompt (7 total)
      assert.ok(capturedContents.length <= 7, `Captured contents length ${capturedContents.length} should be <= 7`);

      // Verify that prior model messages in capturedContents were truncated
      const priorModelMsgs = capturedContents.filter(m => m.role === 'model');
      for (const m of priorModelMsgs) {
        const text = m.parts[0].text;
        assert.ok(text.length <= 450, `Model message length ${text.length} should be <= 450`);
      }

      // Final message must be the user's prompt without duplicate
      const lastMsg = capturedContents[capturedContents.length - 1];
      assert.strictEqual(lastMsg.role, 'user');
      assert.strictEqual(lastMsg.parts[0].text, 'What is enzyme kinetics?');

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;
    });

    // 4. Bounded Timeout Handling
    await test('4. Upstream timeout triggers 504 AI_TIMEOUT and releases concurrency lock', async () => {
      process.env.GEMINI_API_KEY = 'AIzaSy_TEST_TIMEOUT_KEY';
      clearDailyQuotaExhausted();

      const originalFetch = global.fetch;
      global.fetch = async () => {
        const timeoutErr = new Error('The user aborted a request.');
        timeoutErr.name = 'AbortError';
        throw timeoutErr;
      };

      const testUserId = 'timeout-user-' + Date.now();
      const res = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'What is complex thermodynamics?',
        userId: testUserId
      });

      assert.strictEqual(res.status, 504, 'Must return HTTP 504 on timeout');
      assert.strictEqual(res.json.error, 'AI_TIMEOUT');
      assert.ok(res.json.message.includes('too long'));

      // Concurrency lock must have been released
      assert.strictEqual(activeInFlightRequests.has(testUserId), false, 'Lock must be released after timeout');

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;
    });

    // 5. Scientific Notation & DNA Base Normalization
    await test('5. Generative responses normalize extA/T/C/G DNA base artifacts to clean notation', async () => {
      process.env.GEMINI_API_KEY = 'AIzaSy_TEST_DNA_KEY';
      clearDailyQuotaExhausted();

      const originalFetch = global.fetch;
      global.fetch = async () => {
        return new Response(JSON.stringify({
          candidates: [{
            content: {
              parts: [{
                text: 'DNA contains Adenine (extA), Thymine (extT), Cytosine (extC), and Guanine (extG). Primer extension is performed during PCR. Extraction yields pure DNA.'
              }]
            }
          }]
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      };

      const res = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'Explain DNA bases',
        userId: 'dna-test-user-' + Date.now()
      });

      assert.strictEqual(res.status, 200);
      const text = res.json.text;
      assert.ok(text.includes('Adenine (A)'), 'Must normalize to Adenine (A)');
      assert.ok(text.includes('Thymine (T)'), 'Must normalize to Thymine (T)');
      assert.ok(text.includes('Cytosine (C)'), 'Must normalize to Cytosine (C)');
      assert.ok(text.includes('Guanine (G)'), 'Must normalize to Guanine (G)');
      assert.ok(!text.includes('extA'), 'Must not contain extA artifact');
      assert.ok(!text.includes('extT'), 'Must not contain extT artifact');
      assert.ok(text.includes('extension'), 'Must preserve legitimate word "extension"');
      assert.ok(text.includes('Extraction'), 'Must preserve legitimate word "Extraction"');

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;
    });

  } finally {
    server.close();
  }

  console.log('\n======================================================');
  console.log(`Speed & Concurrency Test Results: ${passed} Passed, ${failed} Failed.`);
  console.log('======================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runTestSuite().catch(err => {
  console.error('Test runner exception:', err);
  process.exit(1);
});
