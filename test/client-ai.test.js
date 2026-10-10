/**
 * ==============================================================================
 * BioBuddy - Client-Side AI Assistant Service Unit Test
 * File: test/client-ai.test.js
 * ==============================================================================
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

// Setup mock window & localStorage environment
const mockStorage = {
  store: {},
  getItem(key) { return this.store[key] || null; },
  setItem(key, val) { this.store[key] = String(val); },
  removeItem(key) { delete this.store[key]; },
  clear() { this.store = {}; }
};

// Seed an old leak key to verify migration removes it
mockStorage.setItem('biobuddy_gemini_api_key', 'AIzaSy_OLD_LEAKED_KEY_12345');

const mockCustomEvents = [];
global.window = {
  location: { protocol: 'http:', origin: 'http://localhost:3000' },
  dispatchEvent(evt) { mockCustomEvents.push(evt); }
};
global.localStorage = mockStorage;
global.CustomEvent = class {
  constructor(type, detail) {
    this.type = type;
    this.detail = detail.detail;
  }
};

// Mock fetch for offline/unconfigured testing
global.fetch = async (url) => {
  if (url.includes('/api/health')) {
    return {
      ok: true,
      json: async () => ({
        status: 'ok',
        service: 'BioBuddy AI Scientific Assistant Server',
        geminiConfigured: false,
        model: 'gemini-1.5-flash'
      })
    };
  }
  if (url.includes('/api/ai/status')) {
    return {
      ok: true,
      json: async () => ({
        ok: true,
        configured: false,
        model: 'gemini-1.5-flash',
        message: 'GEMINI_API_KEY not configured on server'
      })
    };
  }
  throw new Error(`Unhandled fetch: ${url}`);
};

// Load js/ai-assistant.js
const clientJsCode = fs.readFileSync(path.join(__dirname, '../js/ai-assistant.js'), 'utf8');
eval(clientJsCode);

async function runClientTests() {
  console.log('🧪 Running Client-Side AI Assistant Unit Tests...\n');

  // Test 1: Old secret key migration removal
  assert.strictEqual(
    mockStorage.getItem('biobuddy_gemini_api_key'),
    null,
    'Stale biobuddy_gemini_api_key must be eradicated from localStorage on initialization'
  );
  console.log('  ✅ PASS: Migration eradicated old biobuddy_gemini_api_key from localStorage');

  const assistant = window.BioBuddyAIAssistant;
  assert.ok(assistant, 'BioBuddyAIAssistant must be exported on window');

  // Test 2: Check server status with /api/health
  const status = await assistant.checkServerStatus();
  assert.strictEqual(status.configured, false);
  assert.strictEqual(status.online, true);
  console.log('  ✅ PASS: checkServerStatus() accurately reflects unconfigured backend via /api/health');

  // Test 3: Curated offline topic test (CRISPR)
  const crisprRes = await assistant.ask('Can you explain CRISPR-Cas9 steps?');
  assert.strictEqual(crisprRes.isLive, false);
  assert.strictEqual(crisprRes.offlineGuide, true);
  assert.ok(crisprRes.text.includes('Protospacer Adjacent Motif (PAM)'));
  assert.ok(crisprRes.text.includes('Curated Biotechnology Library'));
  console.log('  ✅ PASS: Curated inquiries return rich offline curriculum answers');

  // Test 4: Custom question when unconfigured shows honest setup message
  const customRes = await assistant.ask('Design a novel fusion protein for bioremediation');
  assert.strictEqual(customRes.isLive, false);
  assert.strictEqual(customRes.requiresSetup, true);
  assert.ok(customRes.text.includes('Server-Side AI Configuration Required'));
  assert.ok(!customRes.text.includes('Enter your Google Gemini API key into settings'));
  assert.ok(customRes.text.toLowerCase().includes('never asked'));
  console.log('  ✅ PASS: Custom inquiries display honest setup-required message without asking visitor for key');

  // Test 5: Model preference setting
  assistant.setModel('gemini-2.0-flash');
  assert.strictEqual(assistant.getModel(), 'gemini-2.0-flash');
  assert.strictEqual(mockStorage.getItem('biobuddy_gemini_model'), 'gemini-2.0-flash');
  console.log('  ✅ PASS: Non-secret UI model preference persists safely in localStorage');

  // Test 6: New chat / Clear history
  assistant.newChat();
  assert.strictEqual(assistant.getHistory().length, 0);
  console.log('  ✅ PASS: newChat() resets conversation history');

  // Test 7: Duplicate submission locking
  assistant.isRequestInProgress = true;
  let duplicateCaught = false;
  try {
    await assistant.ask('Concurrent duplicate question');
  } catch (err) {
    if (err.isDuplicate) duplicateCaught = true;
  }
  assistant.isRequestInProgress = false;
  assert.strictEqual(duplicateCaught, true, 'Concurrent submission must be blocked with isDuplicate');
  console.log('  ✅ PASS: In-flight submission locking blocks duplicate parallel queries');

  // Test 8: Daily Quota Exhaustion handling from /api/ai/chat
  global.fetch = async (url) => {
    if (url.includes('/api/ai/chat')) {
      return {
        ok: false,
        status: 429,
        json: async () => ({
          ok: false,
          error: 'DAILY_QUOTA_EXCEEDED',
          quotaType: 'daily',
          retryable: false,
          message: 'Daily Gemini API quota has been reached for today.'
        })
      };
    }
    if (url.includes('/api/health')) {
      return {
        ok: true,
        json: async () => ({ status: 'ok', geminiConfigured: true, dailyQuotaExhausted: false, model: 'gemini-1.5-flash' })
      };
    }
    return { ok: true, json: async () => ({}) };
  };
  assistant.serverStatus.configured = true;
  assistant.serverStatus.online = true;
  assistant.dailyQuotaExhausted = false;

  const quotaRes = await assistant.ask('Arbitrary uncurated question on cell membranes');
  assert.strictEqual(quotaRes.isDailyQuota, true, 'Must flag isDailyQuota: true');
  assert.strictEqual(quotaRes.retryable, false, 'Must flag retryable: false');
  assert.ok(quotaRes.text.includes('Daily Gemini API Quota Reached'));
  assert.strictEqual(assistant.isDailyQuotaExhausted(), true, 'Must track dailyQuotaExhausted state');
  console.log('  ✅ PASS: Daily quota 429 response handled gracefully with educational guidance');

  // Test 9: Temporary rate limit with provider retry delay
  global.fetch = async (url) => {
    if (url.includes('/api/ai/chat')) {
      return {
        ok: false,
        status: 429,
        headers: { get: (name) => name.toLowerCase() === 'retry-after' ? '12' : null },
        json: async () => ({
          ok: false,
          error: 'RATE_LIMIT_EXCEEDED',
          quotaType: 'per_minute',
          retryAfter: 12,
          message: 'Rate limit reached. Please wait 12s.'
        })
      };
    }
    return { ok: true, json: async () => ({}) };
  };
  assistant.dailyQuotaExhausted = false;
  assistant.serverStatus.dailyQuotaExhausted = false;

  let rateLimitCaught = false;
  try {
    await assistant.ask('Burst query');
  } catch (err) {
    if (err.isRateLimit && err.retryAfter === 12 && err.retryable === true) {
      rateLimitCaught = true;
    }
  }
  assert.strictEqual(rateLimitCaught, true, 'Rate limit must throw with retryAfter: 12');
  console.log('  ✅ PASS: Temporary rate limit correctly parses retry delay and marks retryable');

  // Test 10: Curated offline topic works even when daily quota is active
  assistant.dailyQuotaExhausted = true;
  const offlineDuringQuota = await assistant.ask('Can you explain CRISPR-Cas9 steps?');
  assert.strictEqual(offlineDuringQuota.offlineGuide, true);
  assert.ok(offlineDuringQuota.text.includes('Protospacer Adjacent Motif'));
  console.log('  ✅ PASS: Curated educational answers remain fully functional while daily quota is paused');

  console.log('\n======================================================');
  console.log('All Client-Side Assistant Tests Passed Successfully!');
  console.log('======================================================\n');
}

runClientTests().catch(err => {
  console.error('Client Tests Failed:', err);
  process.exit(1);
});
