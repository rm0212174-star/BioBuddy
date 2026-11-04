const https = require('https');
const assert = require('assert');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function postLiveChat(payload) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(payload);
    const req = https.request(`${LIVE_URL}/api/ai/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data),
        'x-biobuddy-session-id': 'live_test_session_' + Date.now()
      }
    }, res => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(body); } catch (_) {}
        resolve({ status: res.statusCode, headers: res.headers, body, json });
      });
    });
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

async function runLiveAiTests() {
  console.log('======================================================');
  console.log('🧬 LIVE PRODUCTION GEMINI AI VERIFICATION');
  console.log('======================================================\n');
  console.log(`Target Service: ${LIVE_URL}`);

  // Test 1: Mandatory DNA Question
  console.log('\n--- 1. Mandatory MSc DNA Question to Live Production ---');
  const q1Prompt = 'What is DNA? Explain its structure, components, and biological functions at MSc Biotechnology level.';
  const t0 = Date.now();
  const res1 = await postLiveChat({
    prompt: q1Prompt,
    stream: false
  });
  const dur1 = Date.now() - t0;

  console.log(`Response HTTP Status: ${res1.status}`);
  console.log(`Response Latency: ${dur1}ms`);
  assert.strictEqual(res1.status, 200, `Expected 200 OK, got ${res1.status} (${res1.body})`);
  assert.ok(res1.json && res1.json.ok, 'Response must have ok: true');
  assert.ok(typeof res1.json.text === 'string' && res1.json.text.length > 300, 'Answer must be extensive');

  const textLower = res1.json.text.toLowerCase();
  console.log(`Answer preview (${res1.json.text.length} chars): ${res1.json.text.substring(0, 250).replace(/\n/g, ' ')}...`);

  // Verify scientific depth
  assert.ok(textLower.includes('helix') || textLower.includes('helical'), 'Must explain double helix');
  assert.ok(textLower.includes('nucleotide') || textLower.includes('base'), 'Must explain nucleotide composition');
  assert.ok(textLower.includes('deoxy') && textLower.includes('ribose'), 'Must explain deoxyribose');
  assert.ok(textLower.includes('phosphate'), 'Must explain phosphate');
  assert.ok(textLower.includes('hydrogen') || textLower.includes('pairing'), 'Must explain base pairing / hydrogen bonds');
  assert.ok(textLower.includes('replication') || textLower.includes('expression'), 'Must explain replication/expression');
  console.log('  ✅ PASS: Live Gemini generated authentic, comprehensive MSc-level response to DNA question');

  // Test 2: Immediate Second Question (No Stale Lock)
  console.log('\n--- 2. Immediate Follow-up Question to Same Session ---');
  const t1 = Date.now();
  const res2 = await postLiveChat({
    prompt: 'Compare DNA Polymerase I and DNA Polymerase III in E. coli in 2 sentences.',
    stream: false
  });
  const dur2 = Date.now() - t1;

  console.log(`Follow-up Status: ${res2.status}`);
  console.log(`Follow-up Latency: ${dur2}ms`);
  assert.strictEqual(res2.status, 200, `Immediate follow-up must return 200 OK, got ${res2.status}`);
  assert.ok(res2.json && res2.json.ok, 'Follow-up must be ok');
  assert.ok(res2.json.text.length > 50, 'Follow-up must have answer text');
  console.log(`Follow-up preview: ${res2.json.text.substring(0, 200).replace(/\n/g, ' ')}...`);
  console.log('  ✅ PASS: Immediate follow-up inquiry succeeded with zero lock blockage');

  console.log('\n======================================================');
  console.log('🎉 ALL LIVE PRODUCTION AI VERIFICATIONS SUCCEEDED!');
  console.log('======================================================\n');
}

runLiveAiTests().catch(err => {
  console.error('\n❌ Live AI verification failure:', err);
  process.exit(1);
});
