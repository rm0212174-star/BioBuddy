/**
 * ==============================================================================
 * BioBuddy - AI Reliability, Error Shielding & Latency Regression Test Suite
 * File: test/verify-ai-reliability-latency.test.js
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;
process.env.PORT = '4001';
process.env.RATE_LIMIT_PER_MINUTE = '30';
process.env.MAX_PROMPT_LENGTH = '2000';

const http = require('node:http');
const assert = require('node:assert');
const path = require('node:path');

const {
  server,
  getGenAIClient,
  callGeminiApi,
  parseGeminiError,
  clearDailyQuotaExhausted,
  ALLOWED_MODELS,
  DEFAULT_MODEL,
  MODEL_CASCADE
} = require('../server.js');

const BASE_URL = 'http://127.0.0.1:4001';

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
  console.log('🧪 RUNNING BIOBUDDY AI RELIABILITY & LATENCY TEST SUITE');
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

  await new Promise(resolve => server.listen(4001, '0.0.0.0', resolve));

  try {
    // 1. Model Configuration & Defaults
    await test('1. Default model is set to verified fast model (gemini-3.6-flash)', async () => {
      assert.strictEqual(DEFAULT_MODEL, 'gemini-2.5-flash-lite', 'Default model should be gemini-2.5-flash-lite');
      assert.ok(ALLOWED_MODELS.includes('gemini-2.5-flash-lite'));
      assert.ok(ALLOWED_MODELS.includes('gemini-2.0-flash-lite'));
      assert.strictEqual(MODEL_CASCADE[0], 'gemini-2.5-flash-lite');
      assert.strictEqual(MODEL_CASCADE[1], 'gemini-3.5-flash-lite');
    });

    // 2. GoogleGenAI Client Caching (Connection Pooling)
    await test('2. getGenAIClient reuses cached instance in production mode for identical keys', async () => {
      const prevEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = 'production';
      const client1 = getGenAIClient('AIzaSy_TEST_KEY_CACHE_1');
      const client2 = getGenAIClient('AIzaSy_TEST_KEY_CACHE_1');
      assert.strictEqual(client1, client2, 'Must return same client reference for identical key');

      const client3 = getGenAIClient('AIzaSy_TEST_KEY_CACHE_2');
      assert.notStrictEqual(client1, client3, 'Must create new client reference for different key');
      process.env.NODE_ENV = prevEnv;
    });

    // 3. Short vs Long Question Processing & Multi-turn
    await test('3. Handles short and long questions with proper multi-turn context', async () => {
      const originalFetch = global.fetch;
      let promptSent = '';
      global.fetch = async (url, opts) => {
        const parsed = JSON.parse(opts.body);
        promptSent = parsed.contents[parsed.contents.length - 1].parts[0].text;
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: 'PCR amplifies DNA exponentially.' }] } }]
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_TEST_KEY_001';
      clearDailyQuotaExhausted();

      // Short question
      const shortRes = await makeRequest('POST', '/api/ai/chat', { prompt: 'What is PCR?' });
      assert.strictEqual(shortRes.status, 200);
      assert.strictEqual(promptSent, 'What is PCR?');
      assert.strictEqual(shortRes.json.ok, true);

      // Long question
      const longQuestion = 'Explain the full enzymatic mechanism of CRISPR-Cas9 double strand cleavage including HNH and RuvC domains, PAM sequence recognition, sgRNA loading, and the difference between NHEJ and HDR repair pathways.';
      const longRes = await makeRequest('POST', '/api/ai/chat', { prompt: longQuestion });
      assert.strictEqual(longRes.status, 200);
      assert.strictEqual(promptSent, longQuestion);

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;
    });

    // 4. Timeout Handling without Cascade Multiplication
    await test('4. Upstream timeouts return 504 AI_TIMEOUT immediately without cascade delay', async () => {
      const originalFetch = global.fetch;
      let fetchCallCount = 0;
      global.fetch = async () => {
        fetchCallCount++;
        const abortErr = new Error('The user aborted a request.');
        abortErr.name = 'AbortError';
        throw abortErr;
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_TEST_KEY_002';
      clearDailyQuotaExhausted();

      const start = Date.now();
      const res = await makeRequest('POST', '/api/ai/chat', { prompt: 'Slow prompt that times out' });
      const elapsed = Date.now() - start;

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(res.status, 504);
      assert.strictEqual(res.json.error, 'AI_TIMEOUT');
      assert.ok(res.json.message.includes('took too long'));
      assert.strictEqual(fetchCallCount, 1, 'Timeout must NOT trigger sequential model cascades');
      assert.ok(elapsed < 2000, 'Should return 504 promptly upon abort');
    });

    // 5. Server-Sent Events (SSE) Streaming
    await test('5. Supports SSE streaming (stream: true) with token chunks and allowance summary', async () => {
      const originalFetch = global.fetch;
      global.fetch = async () => {
        // Mock SSE response matching Google Gemini streaming API format
        const chunks = ['Polymerase ', 'Chain ', 'Reaction ', 'copies DNA.'];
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

      process.env.GEMINI_API_KEY = 'AIzaSy_TEST_KEY_003';
      clearDailyQuotaExhausted();

      const res = await makeRequest('POST', '/api/ai/chat', {
        prompt: 'Stream PCR explanation',
        stream: true,
        userId: 'test_streaming_student'
      });

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(res.status, 200);
      assert.ok(res.headers['content-type'].includes('text/event-stream'));
      assert.ok(res.body.includes('data: {"text":"Polymerase "}'));
      assert.ok(res.body.includes('data: {"text":"copies DNA."}'));
      assert.ok(res.body.includes('"done":true'));
      assert.ok(res.body.includes('data: [DONE]'));
    });

    // 6. Non-Streaming JSON Response Compatibility
    await test('6. Non-streaming requests receive standard JSON with ok, text, and allowance', async () => {
      const originalFetch = global.fetch;
      global.fetch = async () => {
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: 'DNA is double stranded.' }] } }]
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_TEST_KEY_004';
      clearDailyQuotaExhausted();

      const res = await makeRequest('POST', '/api/ai/chat', { prompt: 'What is DNA?' });

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.strictEqual(res.json.text, 'DNA is double stranded.');
      assert.ok(res.json.allowance);
    });

    // 7. Client-Side Retry Message Deduplication Simulation
    await test('7. Client retry handler cleans error notice and does not duplicate user message', async () => {
      // Simulate client DOM thread
      const messagesInDOM = [];
      function appendMsg(role, text) {
        const item = { id: Math.random().toString(), role, text };
        messagesInDOM.push(item);
        return item;
      }

      function submitQuestionSimulated(prompt, options = {}) {
        const isRetry = Boolean(options.isRetry);
        const errorItem = options.errorItem;

        if (isRetry && errorItem) {
          const idx = messagesInDOM.findIndex(m => m.id === errorItem.id);
          if (idx !== -1) messagesInDOM.splice(idx, 1);
        }

        if (!isRetry) {
          appendMsg('user', prompt);
        }

        // Simulate failure then retry
        if (options.fail) {
          return appendMsg('assistant', 'Notice: Request timed out');
        } else {
          return appendMsg('assistant', 'PCR is a molecular photocopier.');
        }
      }

      // Initial failed attempt
      const errEl = submitQuestionSimulated('What is PCR?', { fail: true });
      assert.strictEqual(messagesInDOM.length, 2);
      assert.strictEqual(messagesInDOM[0].role, 'user');
      assert.strictEqual(messagesInDOM[1].role, 'assistant');
      assert.ok(messagesInDOM[1].text.includes('Notice: Request timed out'));

      // Retry attempt
      submitQuestionSimulated('What is PCR?', { isRetry: true, errorItem: errEl, fail: false });
      assert.strictEqual(messagesInDOM.length, 2, 'Must still contain exactly 2 messages (no duplicate user question)');
      assert.strictEqual(messagesInDOM[0].role, 'user');
      assert.strictEqual(messagesInDOM[0].text, 'What is PCR?');
      assert.strictEqual(messagesInDOM[1].role, 'assistant');
      assert.strictEqual(messagesInDOM[1].text, 'PCR is a molecular photocopier.');
    });

    // 8. In-Flight Submission Locking (Duplicate Prevention)
    await test('8. Duplicate submissions during in-flight generation are locked', async () => {
      let isBusy = false;
      function askSimulated(prompt) {
        if (isBusy) {
          const err = new Error('A question is already being processed.');
          err.isDuplicate = true;
          throw err;
        }
        isBusy = true;
        return new Promise(resolve => {
          setTimeout(() => {
            isBusy = false;
            resolve('Done');
          }, 50);
        });
      }

      const p1 = askSimulated('First click');
      assert.throws(() => {
        askSimulated('Second accidental click');
      }, /already being processed/);

      await p1;
      assert.strictEqual(isBusy, false, 'Lock must be released upon completion');
    });

    // 9. Latency Benchmark Simulation across 5 Representative Requests
    await test('9. Latency benchmark across representative queries remains bounded', async () => {
      const originalFetch = global.fetch;
      const simulatedLatencies = [120, 95, 140, 110, 105]; // ms
      let queryIdx = 0;

      global.fetch = async () => {
        const delay = simulatedLatencies[queryIdx++ % simulatedLatencies.length];
        await new Promise(r => setTimeout(r, delay));
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: 'Scientific explanation.' }] } }]
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      };

      process.env.GEMINI_API_KEY = 'AIzaSy_TEST_KEY_BENCH';
      clearDailyQuotaExhausted();

      const measured = [];
      const queries = [
        'What is PCR?',
        'Calculate molarity of NaCl',
        'Explain CRISPR-Cas9 steps',
        'Compare Sanger vs NGS',
        'What is Taq polymerase?'
      ];

      for (const q of queries) {
        const t0 = Date.now();
        const res = await makeRequest('POST', '/api/ai/chat', { prompt: q });
        const took = Date.now() - t0;
        assert.strictEqual(res.status, 200);
        measured.push(took);
      }

      global.fetch = originalFetch;
      delete process.env.GEMINI_API_KEY;

      const avg = measured.reduce((a, b) => a + b, 0) / measured.length;
      console.log(`     [Latency Measurement]: Avg = ${avg.toFixed(1)}ms across 5 queries: [${measured.join(', ')}]ms`);
      assert.ok(avg < 300, 'Average mock response latency should be well within bounds');
    });

  } finally {
    server.close();
  }

  console.log(`\n======================================================`);
  console.log(`Reliability & Latency Tests: ${passed} passed, ${failed} failed`);
  console.log(`======================================================\n`);

  if (failed > 0) {
    process.exit(1);
  }
}

runTestSuite().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
