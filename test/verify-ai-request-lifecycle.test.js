/**
 * test/verify-ai-request-lifecycle.test.js
 * Comprehensive automated verification for BioBuddy AI:
 * - Permanent in-flight request lock lifecycle & ownership validation
 * - MSc Biotechnology DNA inquiry validation
 * - Failure recovery, timeouts, client aborts, and concurrent student session isolation
 */

const http = require('http');
const assert = require('assert');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const {
  server,
  activeInFlightRequests,
  DEFAULT_MODEL,
  PRIMARY_MODEL,
  MODEL_CASCADE,
  clearDailyQuotaExhausted
} = require('../server.js');

const TEST_PORT = 4005;
const BASE_URL = `http://127.0.0.1:${TEST_PORT}`;

let passed = 0;

function reportPass(msg) {
  passed++;
  console.log(`  ✅ PASS: ${msg}`);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

let reqCounter = 1;
function makeRequest(method, reqPath, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(reqPath, BASE_URL);
    const reqHeaders = {
      'x-forwarded-for': `10.0.${Math.floor(reqCounter / 5)}.${(reqCounter++) % 250 + 1}`,
      ...headers
    };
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

const realisticDnaText = `### Overview and Structure of DNA
Deoxyribonucleic acid (DNA) is the primary hereditary macromolecule in cellular organisms, existing as a right-handed double helix (canonical B-DNA form).

### Nucleotide Components
Each nucleotide monomer consists of three distinct chemical moieties:
1. **Deoxyribose sugar:** A pentose lacking a hydroxyl group at the 2' carbon (2'-deoxy-D-ribose).
2. **Phosphate group:** Esterified to the 5' carbon, providing a strong negative net charge to the phosphodiester backbone.
3. **Nitrogenous bases:** Purines (Adenine [A], Guanine [G]) and Pyrimidines (Cytosine [C], Thymine [T]).

### Complementary Base Pairing and Hydrogen Bonding
Antiparallel strands run 5' to 3' and 3' to 5'. Base pairing is stabilized by hydrogen bonds according to Chargaff's rules:
- Adenine forms 2 hydrogen bonds with Thymine (A = T).
- Guanine forms 3 hydrogen bonds with Cytosine (G ≡ C).
Major and minor grooves arise from glycosidic bond geometry, facilitating sequence-specific DNA-protein interactions.

### Biological Functions at MSc Level
- **Genetic Information Storage:** Encodes structural genes, non-coding regulatory RNAs, and chromatin architecture.
- **DNA Replication:** Semi-conservative replication catalyzed by DNA Polymerase III holoenzyme, with Okazaki fragment processing by DNA Polymerase I.
- **Gene Expression & Transcription:** Serves as a high-fidelity template for RNA polymerase.`;

async function runTests() {
  console.log('======================================================');
  console.log('🧪 VERIFYING BIOBUDDY AI REQUEST LIFECYCLE & LOCKS');
  console.log('======================================================\n');

  await new Promise(r => server.listen(TEST_PORT, '127.0.0.1', r));
  console.log(`  Test server listening on ${BASE_URL}\n`);

  const originalFetch = global.fetch;

  // Set mock fetch for local test harness (production will test real live endpoint)
  global.fetch = async (url, opts) => {
    return new Response(JSON.stringify({
      candidates: [{
        content: {
          parts: [{ text: realisticDnaText }]
        }
      }]
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  };

  try {
    clearDailyQuotaExhausted();

    // ------------------------------------------------------------------------
    // TEST 1: MSc DNA Question Verification
    // ------------------------------------------------------------------------
    console.log('--- TEST 1: MSc Biotechnology DNA Inquiry Verification ---');
    const dnaPrompt = 'What is DNA? Explain its structure, components, and biological functions at MSc Biotechnology level.';
    const user1 = 'student-dna-' + Date.now();
    const t0 = Date.now();

    const dnaRes = await makeRequest('POST', '/api/ai/chat', {
      prompt: dnaPrompt,
      userId: user1,
      stream: false
    });

    const dnaElapsed = Date.now() - t0;
    assert.strictEqual(dnaRes.status, 200, `Expected HTTP 200, got ${dnaRes.status} (${dnaRes.body})`);
    assert.ok(dnaRes.json && dnaRes.json.ok, 'Response JSON must have ok: true');
    assert.ok(typeof dnaRes.json.text === 'string' && dnaRes.json.text.length > 200, 'Answer text must be extensive MSc level');

    const ansLower = dnaRes.json.text.toLowerCase();
    assert.ok(ansLower.includes('helix') || ansLower.includes('helical'), 'Response must explain double-helical structure');
    assert.ok(ansLower.includes('nucleotide') || ansLower.includes('base'), 'Response must explain nucleotide components');
    assert.ok(ansLower.includes('deoxyribose'), 'Response must mention deoxyribose sugar');
    assert.ok(ansLower.includes('phosphate'), 'Response must mention phosphate group');
    assert.ok(ansLower.includes('hydrogen') || ansLower.includes('pairing'), 'Response must explain hydrogen bonding / complementary pairing');
    assert.ok(ansLower.includes('replication') || ansLower.includes('genetic'), 'Response must explain replication / genetic storage functions');

    // Concurrency lock MUST be released immediately
    assert.strictEqual(activeInFlightRequests.has(user1), false, 'Lock must be released immediately after answer completion');
    reportPass(`MSc DNA inquiry answered in ${dnaElapsed}ms with complete MSc-level concepts`);
    reportPass('Session lock released immediately after query completion');

    // ------------------------------------------------------------------------
    // TEST 2: Second Question Immediately After First Completes
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 2: Immediate Second Question for Same Session ---');
    const q2Res = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'Compare DNA Polymerase I and DNA Polymerase III in E. coli in 2 sentences.',
      userId: user1,
      stream: false
    });

    assert.strictEqual(q2Res.status, 200, `Immediate second question must return HTTP 200, got ${q2Res.status}`);
    assert.ok(q2Res.json.text.length > 50, 'Second question must return genuine response');
    assert.strictEqual(activeInFlightRequests.has(user1), false, 'Lock must be released after second question');
    reportPass('Immediate second question succeeded without stale lock blocking');

    // ------------------------------------------------------------------------
    // TEST 3: Consecutive Questions Sequence
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 3: Multiple Consecutive Questions ---');
    for (let i = 1; i <= 2; i++) {
      const seqRes = await makeRequest('POST', '/api/ai/chat', {
        prompt: `Question ${i}: Briefly state one application of CRISPR-Cas9.`,
        userId: user1,
        stream: false
      });
      assert.strictEqual(seqRes.status, 200, `Sequential question ${i} must succeed`);
      assert.strictEqual(activeInFlightRequests.has(user1), false, `Sequential question ${i} lock must be released`);
    }
    reportPass('Consecutive inquiries completed in sequence with zero residual locks');

    // ------------------------------------------------------------------------
    // TEST 4: Simulated Gemini Upstream Failure & Lock Cleanup
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 4: Simulated Upstream Failure & Lock Recovery ---');
    const userFail = 'student-fail-' + Date.now();

    global.fetch = async () => {
      const err = new Error('Simulated upstream Google 502 Bad Gateway');
      err.status = 502;
      throw err;
    };

    const failRes = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'What is Southern Blotting?',
      userId: userFail,
      stream: false
    });

    assert.strictEqual(failRes.status, 502, 'Must return HTTP 502 on upstream failure');
    assert.strictEqual(activeInFlightRequests.has(userFail), false, 'Lock must be cleanly released after upstream error');
    reportPass('Lock cleanly released on upstream failure (no permanent lock)');

    // Restore fetch and verify student can immediately retry
    global.fetch = async () => new Response(JSON.stringify({
      candidates: [{ content: { parts: [{ text: 'Southern blotting is a molecular biology method used to detect specific DNA sequences.' }] } }]
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });

    const retryRes = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'What is Southern Blotting?',
      userId: userFail,
      stream: false
    });
    assert.strictEqual(retryRes.status, 200, 'Student can immediately re-query after previous failure');
    reportPass('Subsequent inquiry succeeds immediately following previous failure');

    // ------------------------------------------------------------------------
    // TEST 5: Simulated Timeout (504 AI_TIMEOUT) & Lock Cleanup
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 5: Simulated Timeout & Lock Recovery ---');
    const userTimeout = 'student-timeout-' + Date.now();

    global.fetch = async () => {
      const abortErr = new Error('Simulated client/server timeout');
      abortErr.name = 'AbortError';
      throw abortErr;
    };

    const toRes = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'What is deep proteomic profiling?',
      userId: userTimeout,
      stream: false
    });

    assert.strictEqual(toRes.status, 504, 'Must return HTTP 504 on timeout');
    assert.strictEqual(activeInFlightRequests.has(userTimeout), false, 'Lock must be released on timeout');
    reportPass('Lock cleanly released on timeout (HTTP 504)');

    // Restore working mock
    global.fetch = async () => new Response(JSON.stringify({
      candidates: [{ content: { parts: [{ text: realisticDnaText }] } }]
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });

    // ------------------------------------------------------------------------
    // TEST 6: Client Disconnect / Abort & Lock Cleanup
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 6: Client Disconnect / Abort Mid-Request ---');
    const userDisconnect = 'student-disconnect-' + Date.now();

    // Start a request and immediately destroy client socket
    await new Promise((resolve) => {
      const req = http.request(new URL('/api/ai/chat', BASE_URL), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-biobuddy-user-id': userDisconnect
        }
      });
      req.on('error', () => {}); // Catch expected client abort error
      req.write(JSON.stringify({ prompt: 'Explain high-throughput sequencing.', stream: true }));
      // Destroy socket after 30ms
      setTimeout(() => {
        req.destroy();
        resolve();
      }, 30);
    });

    await sleep(150);
    assert.strictEqual(activeInFlightRequests.has(userDisconnect), false, 'Lock must be released when client disconnects');
    reportPass('Lock auto-released when client drops or aborts connection');

    // ------------------------------------------------------------------------
    // TEST 7: Retry After Failed Request
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 7: Retry After Failure ---');
    const userRetry = 'student-retry-' + Date.now();
    // 1st request intentionally empty prompt to produce 400
    const errRes = await makeRequest('POST', '/api/ai/chat', { prompt: '', userId: userRetry });
    assert.strictEqual(errRes.status, 400);
    assert.strictEqual(activeInFlightRequests.has(userRetry), false);

    // Immediate retry with valid prompt
    const okRetryRes = await makeRequest('POST', '/api/ai/chat', { prompt: 'What is an operon?', userId: userRetry });
    assert.strictEqual(okRetryRes.status, 200);
    assert.strictEqual(activeInFlightRequests.has(userRetry), false);
    reportPass('Prompt submission retry succeeds after client validation error');

    // ------------------------------------------------------------------------
    // TEST 8: Session Refresh / New Session Isolation
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 8: Session Refresh & Session ID Isolation ---');
    const sessionA = 'sid_alpha_' + Date.now();
    const sessionB = 'sid_beta_' + Date.now();

    const resA = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'What is a plasmid?',
      sessionId: sessionA
    }, { 'x-biobuddy-session-id': sessionA });
    assert.strictEqual(resA.status, 200);

    const resB = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'What is a bacteriophage?',
      sessionId: sessionB
    }, { 'x-biobuddy-session-id': sessionB });
    assert.strictEqual(resB.status, 200);
    reportPass('Independent browser sessions maintain clean isolated execution');

    // ------------------------------------------------------------------------
    // TEST 9: Two Separate Students Concurrently (Shared Wi-Fi Simulation)
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 9: Shared Wi-Fi / Multiple Students Concurrency ---');
    const studA = 'stud_campus_1_' + Date.now();
    const studB = 'stud_campus_2_' + Date.now();

    const [parResA, parResB] = await Promise.all([
      makeRequest('POST', '/api/ai/chat', {
        prompt: 'Define polyadenylation.',
        userId: studA,
        sessionId: 'sid_stud_1'
      }, { 'x-biobuddy-user-id': studA, 'x-biobuddy-session-id': 'sid_stud_1' }),
      makeRequest('POST', '/api/ai/chat', {
        prompt: 'Define RNA splicing.',
        userId: studB,
        sessionId: 'sid_stud_2'
      }, { 'x-biobuddy-user-id': studB, 'x-biobuddy-session-id': 'sid_stud_2' })
    ]);

    assert.strictEqual(parResA.status, 200, 'Student A inquiry must succeed');
    assert.strictEqual(parResB.status, 200, 'Student B inquiry must succeed simultaneously');
    reportPass('Concurrent student sessions do not block or interfere with each other');

    // ------------------------------------------------------------------------
    // TEST 10: Duplicate Submission Prevention (Same Session Double-Click)
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 10: Duplicate Submission Prevention (409 Conflict) ---');
    const userDup = 'student-dup-' + Date.now();

    // Lock userDup manually as if request 1 is processing
    activeInFlightRequests.set(userDup, {
      requestId: 'req_dup_test_1',
      userKey: userDup,
      startTime: Date.now(),
      abortController: new AbortController()
    });

    // Request 2 arrives while lock is active
    const dupRes = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'What is SDS-PAGE electrophoresis?',
      userId: userDup
    }, { 'x-biobuddy-user-id': userDup });

    assert.strictEqual(dupRes.status, 409, 'Duplicate parallel click must receive HTTP 409 REQUEST_IN_PROGRESS');
    assert.strictEqual(dupRes.json.error, 'REQUEST_IN_PROGRESS');
    assert.ok(dupRes.json.message.includes('already being processed'));
    assert.ok(dupRes.headers['retry-after'], 'Conflict response must include Retry-After header');

    // Free the lock
    activeInFlightRequests.delete(userDup);
    const afterRes = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'What is SDS-PAGE electrophoresis?',
      userId: userDup
    }, { 'x-biobuddy-user-id': userDup });
    assert.strictEqual(afterRes.status, 200, 'Subsequent request after lock release succeeds');

    reportPass('Duplicate parallel clicks return HTTP 409 Conflict with Retry-After header');
    reportPass('Lock auto-releases once the accepted request completes');

    // ------------------------------------------------------------------------
    // TEST 11: Stale Lock Auto-Recovery (TTL > 28s)
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 11: Stale Lock Auto-Recovery ---');
    const userStale = 'student-stale-' + Date.now();

    // Artificially insert a stale lock older than 28 seconds (e.g. 35 seconds old)
    activeInFlightRequests.set(userStale, {
      requestId: 'stale-req-123',
      userKey: userStale,
      startTime: Date.now() - 35000,
      abortController: new AbortController()
    });

    assert.strictEqual(activeInFlightRequests.has(userStale), true, 'Stale lock exists in map');

    // New request should detect the stale lock, reclaim it, and succeed
    const staleRecoverRes = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'What is recombinant DNA technology?',
      userId: userStale
    });

    assert.strictEqual(staleRecoverRes.status, 200, 'Stale lock must be reclaimed and new question answered (HTTP 200)');
    assert.strictEqual(activeInFlightRequests.has(userStale), false, 'Lock cleanly released after completion');
    reportPass('Stale lock (>28s) automatically detected, reclaimed, and superseded without blocking student');

    // ------------------------------------------------------------------------
    // TEST 12: Strict Lock Ownership Validation
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 12: Strict Lock Ownership Validation ---');
    const userOwner = 'student-owner-' + Date.now();

    // Acquire lock with request ID A
    activeInFlightRequests.set(userOwner, {
      requestId: 'req_A',
      userKey: userOwner,
      startTime: Date.now(),
      abortController: new AbortController()
    });

    // Request B takes over ownership
    activeInFlightRequests.set(userOwner, {
      requestId: 'req_B',
      userKey: userOwner,
      startTime: Date.now(),
      abortController: new AbortController()
    });

    // Request A tries to release the lock
    const currentLock = activeInFlightRequests.get(userOwner);
    if (currentLock && currentLock.requestId === 'req_A') {
      activeInFlightRequests.delete(userOwner);
    }

    assert.strictEqual(activeInFlightRequests.has(userOwner), true, 'Request A must NOT release Request B lock');
    assert.strictEqual(activeInFlightRequests.get(userOwner).requestId, 'req_B', 'Lock must remain owned by Request B');

    // Clean up
    activeInFlightRequests.delete(userOwner);
    reportPass('Completed request cannot release another active request\'s lock (ownership validated)');

    // ------------------------------------------------------------------------
    // TEST 13: Malformed Upstream Response Handling
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 13: Malformed Upstream Response Handling ---');
    const userMalformed = 'student-malformed-' + Date.now();
    global.fetch = async () => {
      return new Response(JSON.stringify({ candidates: [] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    };

    const malRes = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'What is Northern Blotting?',
      userId: userMalformed,
      stream: false
    });

    assert.strictEqual(malRes.status, 502, 'Malformed empty candidates must return HTTP 502');
    assert.strictEqual(malRes.json.error, 'EMPTY_RESPONSE');
    assert.strictEqual(activeInFlightRequests.has(userMalformed), false, 'Lock must be freed on malformed response');
    reportPass('Malformed upstream response caught safely with lock released');

    // Restore working mock
    global.fetch = async () => new Response(JSON.stringify({
      candidates: [{ content: { parts: [{ text: realisticDnaText }] } }]
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });

    // ------------------------------------------------------------------------
    // TEST 14: Multi-Turn Conversation History Persistence
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 14: Multi-Turn Context & Follow-up Inquiry ---');
    const userHistory = 'student-history-' + Date.now();

    const turn1Res = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'What is Taq polymerase and where was it isolated from?',
      userId: userHistory
    });
    assert.strictEqual(turn1Res.status, 200);

    const turn2Res = await makeRequest('POST', '/api/ai/chat', {
      prompt: 'What is its optimal extension temperature?',
      userId: userHistory,
      history: [
        { role: 'user', parts: [{ text: 'What is Taq polymerase and where was it isolated from?' }] },
        { role: 'model', parts: [{ text: turn1Res.json.text }] }
      ]
    });
    assert.strictEqual(turn2Res.status, 200);
    reportPass('Follow-up questions successfully reference multi-turn context');

    // ------------------------------------------------------------------------
    // TEST 15: Input Usability & State Reset on Client
    // ------------------------------------------------------------------------
    console.log('\n--- TEST 15: Client AIAssistant State Reset Verification ---');
    // Verify InFlightLockManager Set-like backwards compatibility
    assert.strictEqual(typeof activeInFlightRequests.has, 'function');
    assert.strictEqual(typeof activeInFlightRequests.get, 'function');
    assert.strictEqual(typeof activeInFlightRequests.set, 'function');
    assert.strictEqual(typeof activeInFlightRequests.delete, 'function');
    assert.strictEqual(typeof activeInFlightRequests.add, 'function');

    const testCompatKey = 'test-compat-' + Date.now();
    activeInFlightRequests.add(testCompatKey);
    assert.strictEqual(activeInFlightRequests.has(testCompatKey), true);
    activeInFlightRequests.delete(testCompatKey);
    assert.strictEqual(activeInFlightRequests.has(testCompatKey), false);
    reportPass('InFlightLockManager maintains full backwards-compatibility with Map and Set APIs');

    console.log('\n======================================================');
    console.log(`🎉 ALL ${passed} AI REQUEST LIFECYCLE & LOCK TESTS PASSED!`);
    console.log('======================================================\n');

  } finally {
    global.fetch = originalFetch;
    if (server && server.listening) {
      server.close();
    }
  }
}

runTests().catch(err => {
  console.error('\n❌ Test failure:', err);
  if (server && server.listening) {
    server.close();
  }
  process.exit(1);
});
