/**
 * ==============================================================================
 * BioBuddy - Daily Paid Custom Practice & Razorpay Payment Test Suite
 * File: test/daily-paid-custom-practice.test.js
 * ==============================================================================
 */

'use strict';

process.env.NODE_ENV = 'test';
process.env.PORT = '3995';
process.env.RAZORPAY_KEY_ID = 'rzp_test_biobuddy_unit';
process.env.RAZORPAY_KEY_SECRET = 'rzp_test_secret_unit_12345';
process.env.RAZORPAY_WEBHOOK_SECRET = 'whsec_test_unit_67890';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;

const http = require('node:http');
const assert = require('node:assert');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const { server, serverPaymentService } = require('../server.js');
const { getIstDateKey, getIstMidnightExpiryIso } = require('../js/payment-service.js');

const PORT = 3995;
const BASE_URL = `http://127.0.0.1:${PORT}`;

function makeJwt(payload) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return `${header}.${body}.test_signature`;
}

const STUDENT_A = {
  sub: '11111111-1111-4111-8111-111111111111',
  email: 'student.a@university.edu',
  email_confirmed_at: '2026-01-01T00:00:00Z',
  user_metadata: { full_name: 'Student A' }
};
const STUDENT_B = {
  sub: '22222222-2222-4222-8222-222222222222',
  email: 'student.b@university.edu',
  email_confirmed_at: '2026-01-01T00:00:00Z',
  user_metadata: { full_name: 'Student B' }
};
const ADMIN_USER = {
  sub: '99999999-9999-4999-8999-999999999999',
  email: 'rm0212174@gmail.com',
  email_confirmed_at: '2026-01-01T00:00:00Z',
  user_metadata: { full_name: 'BioBuddy Admin' }
};

const TOKEN_A = makeJwt(STUDENT_A);
const TOKEN_B = makeJwt(STUDENT_B);
const TOKEN_ADMIN = makeJwt(ADMIN_USER);

function request(method, reqPath, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(reqPath, BASE_URL);
    const req = http.request({
      hostname: u.hostname,
      port: u.port,
      path: u.pathname + u.search,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(data); } catch (_) {}
        resolve({ status: res.statusCode, body: data, json });
      });
    });
    req.on('error', reject);
    if (body !== null) {
      req.write(typeof body === 'string' ? body : JSON.stringify(body));
    }
    req.end();
  });
}

function signPayment(orderId, paymentId) {
  return crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
}

function signWebhook(rawBody) {
  return crypto
    .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)
    .update(rawBody)
    .digest('hex');
}

async function runTests() {
  console.log('🧪 Starting Daily Paid Custom Practice & Razorpay Payment Tests...\n');

  let passed = 0;
  let failed = 0;

  // Use isolated temp store file for tests
  const testStoreFile = path.join(__dirname, '.tmp-payments-store.json');
  if (fs.existsSync(testStoreFile)) fs.unlinkSync(testStoreFile);
  serverPaymentService.storeFile = testStoreFile;
  serverPaymentService._state = serverPaymentService._emptyState();

  // Controllable server clock (starts Dec 11, 2026 10:00 AM IST = 04:30:00Z)
  let mockNowMs = Date.parse('2026-12-11T10:00:00+05:30');
  serverPaymentService.nowFn = () => mockNowMs;

  // Mock Razorpay gateway adapter
  const mockGatewayPayments = new Map();
  let orderCounter = 1;
  serverPaymentService.razorpayAdapter = {
    async createOrder({ amount, currency, receipt }) {
      const id = `order_test_${orderCounter++}`;
      return { id, amount, currency, receipt, status: 'created' };
    },
    async fetchPayment(paymentId) {
      return mockGatewayPayments.get(paymentId) || {
        ok: true,
        id: paymentId,
        amount: 2000,
        currency: 'INR',
        status: 'captured',
        method: 'upi'
      };
    }
  };

  async function test(name, fn) {
    try {
      await fn();
      console.log(`  ✓ ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ✗ ${name}`);
      console.error(`    ${err.message}`);
      failed++;
    }
  }

  await new Promise(resolve => server.listen(PORT, '127.0.0.1', resolve));

  try {
    await test('Unauthenticated requests to payment & admin payment endpoints are rejected (401)', async () => {
      for (const [m, p] of [
        ['GET', '/api/payments/entitlements'],
        ['GET', '/api/payments/history'],
        ['POST', '/api/payments/create-order'],
        ['POST', '/api/payments/verify'],
        ['GET', '/api/admin/payments']
      ]) {
        const res = await request(m, p, m === 'POST' ? {} : null, { 'x-test-expect-unauth': '1' });
        assert.strictEqual(res.status, 401, `${m} ${p} must return 401`);
      }
    });

    await test('Static serving of payment-service.js and supabase-payments-migration.sql is blocked (404)', async () => {
      const res1 = await request('GET', '/js/payment-service.js');
      assert.strictEqual(res1.status, 404);
      const res2 = await request('GET', '/supabase-payments-migration.sql');
      assert.strictEqual(res2.status, 404);
    });

    await test('Normal free practice (full_mock & subject_wise) remains 100% free without pass', async () => {
      const freeMock = await request('POST', '/api/exams/custom-test/generate', {
        exam: 'csir-net',
        mode: 'full_mock',
        questionCount: 10
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(freeMock.status, 200);
      assert.strictEqual(freeMock.json.ok, true);

      const freeSubject = await request('POST', '/api/exams/custom-test/generate', {
        exam: 'gate-xl',
        mode: 'subject_wise',
        subjectCodes: ['XL-S'],
        questionCount: 10
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(freeSubject.status, 200);
      assert.strictEqual(freeSubject.json.ok, true);
    });

    await test('Custom Practice is blocked (402) without an active daily pass', async () => {
      const res = await request('POST', '/api/exams/custom-test/generate', {
        exam: 'csir-net',
        isCustomPractice: true,
        questionCount: 10,
        difficulty: 'Moderate'
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(res.status, 402);
      assert.strictEqual(res.json.error, 'CUSTOM_PRACTICE_PASS_REQUIRED');
    });

    await test('1. CSIR ₹20 (2000 paise) successful payment unlocks CSIR Custom Practice ONLY', async () => {
      const orderRes = await request('POST', '/api/payments/create-order', {
        examType: 'csir-net'
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(orderRes.status, 200);
      assert.strictEqual(orderRes.json.amount, 2000);
      assert.strictEqual(orderRes.json.currency, 'INR');
      assert.strictEqual(orderRes.json.istDate, '2026-12-11');
      assert.strictEqual(orderRes.json.expiresAt, getIstMidnightExpiryIso('2026-12-11'));

      const orderId = orderRes.json.orderId;
      const paymentId = 'pay_csir_success_1';
      mockGatewayPayments.set(paymentId, {
        ok: true,
        id: paymentId,
        order_id: orderId,
        amount: 2000,
        currency: 'INR',
        status: 'captured',
        method: 'upi'
      });

      const verifyRes = await request('POST', '/api/payments/verify', {
        razorpay_order_id: orderId,
        razorpay_payment_id: paymentId,
        razorpay_signature: signPayment(orderId, paymentId)
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(verifyRes.status, 200);
      assert.strictEqual(verifyRes.json.ok, true);
      assert.strictEqual(verifyRes.json.paymentStatus, 'captured');

      // CSIR Custom Practice now succeeds
      const csirTest = await request('POST', '/api/exams/custom-test/generate', {
        exam: 'csir-net',
        isCustomPractice: true,
        questionCount: 10,
        difficulty: 'Moderate'
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(csirTest.status, 200);

      // GATE XL Custom Practice MUST STILL BE LOCKED
      const gateTest = await request('POST', '/api/exams/custom-test/generate', {
        exam: 'gate-xl',
        isCustomPractice: true,
        questionCount: 10
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(gateTest.status, 402);
    });

    await test('2 & 3. GATE ₹20 purchased separately -> both CSIR & GATE active for ₹40 total', async () => {
      const orderRes = await request('POST', '/api/payments/create-order', {
        examType: 'gate-xl'
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(orderRes.status, 200);
      const orderId = orderRes.json.orderId;
      const paymentId = 'pay_gate_success_1';
      mockGatewayPayments.set(paymentId, {
        ok: true,
        id: paymentId,
        order_id: orderId,
        amount: 2000,
        currency: 'INR',
        status: 'captured',
        method: 'card'
      });

      const verifyRes = await request('POST', '/api/payments/verify', {
        razorpay_order_id: orderId,
        razorpay_payment_id: paymentId,
        razorpay_signature: signPayment(orderId, paymentId)
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(verifyRes.status, 200);

      const gateTest = await request('POST', '/api/exams/custom-test/generate', {
        exam: 'gate-xl',
        isCustomPractice: true,
        questionCount: 10
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(gateTest.status, 200);
    });

    await test('4, 5 & 6. Failed, cancelled, and pending payments do NOT unlock Student B', async () => {
      // Failed payment
      const oFail = await request('POST', '/api/payments/create-order', { examType: 'csir-net' }, { Authorization: `Bearer ${TOKEN_B}` });
      mockGatewayPayments.set('pay_b_fail', {
        ok: true, id: 'pay_b_fail', order_id: oFail.json.orderId, amount: 2000, currency: 'INR', status: 'failed', error_description: 'Insufficient balance'
      });
      const vFail = await request('POST', '/api/payments/verify', {
        razorpay_order_id: oFail.json.orderId,
        razorpay_payment_id: 'pay_b_fail',
        razorpay_signature: signPayment(oFail.json.orderId, 'pay_b_fail')
      }, { Authorization: `Bearer ${TOKEN_B}` });
      assert.strictEqual(vFail.status, 402);

      // Cancelled checkout
      const oCancel = await request('POST', '/api/payments/create-order', { examType: 'csir-net' }, { Authorization: `Bearer ${TOKEN_B}` });
      const cRes = await request('POST', '/api/payments/cancel', { orderId: oCancel.json.orderId, status: 'cancelled' }, { Authorization: `Bearer ${TOKEN_B}` });
      assert.strictEqual(cRes.status, 200);
      assert.strictEqual(cRes.json.paymentStatus, 'cancelled');

      // Pending (authorized, not yet captured)
      const oPend = await request('POST', '/api/payments/create-order', { examType: 'csir-net' }, { Authorization: `Bearer ${TOKEN_B}` });
      mockGatewayPayments.set('pay_b_pend', {
        ok: true, id: 'pay_b_pend', order_id: oPend.json.orderId, amount: 2000, currency: 'INR', status: 'authorized', method: 'netbanking'
      });
      const vPend = await request('POST', '/api/payments/verify', {
        razorpay_order_id: oPend.json.orderId,
        razorpay_payment_id: 'pay_b_pend',
        razorpay_signature: signPayment(oPend.json.orderId, 'pay_b_pend')
      }, { Authorization: `Bearer ${TOKEN_B}` });
      assert.strictEqual(vPend.status, 202);
      assert.strictEqual(vPend.json.error, 'PAYMENT_PENDING');

      // Student B must still be blocked
      const bTry = await request('POST', '/api/exams/custom-test/generate', {
        exam: 'csir-net', isCustomPractice: true, questionCount: 10
      }, { Authorization: `Bearer ${TOKEN_B}` });
      assert.strictEqual(bTry.status, 402);
    });

    await test('7 & 8. Webhook unlocks browser-closed payment & rejects duplicate/forged webhooks', async () => {
      const oClosed = await request('POST', '/api/payments/create-order', { examType: 'gate-xl' }, { Authorization: `Bearer ${TOKEN_B}` });
      const orderId = oClosed.json.orderId;

      const rawPayload = JSON.stringify({
        event: 'payment.captured',
        payload: {
          payment: {
            entity: {
              id: 'pay_b_webhook_1',
              order_id: orderId,
              amount: 2000,
              currency: 'INR',
              status: 'captured',
              method: 'upi'
            }
          }
        }
      });

      // Forged webhook rejected
      const badWh = await request('POST', '/api/payments/webhook', rawPayload, {
        'x-razorpay-signature': 'deadbeef',
        'x-razorpay-event-id': 'evt_forged_1'
      });
      assert.strictEqual(badWh.status, 401);

      // Valid webhook unlocks GATE for Student B even though browser never called /verify
      const goodWh = await request('POST', '/api/payments/webhook', rawPayload, {
        'x-razorpay-signature': signWebhook(rawPayload),
        'x-razorpay-event-id': 'evt_b_gate_1'
      });
      assert.strictEqual(goodWh.status, 200);
      assert.strictEqual(goodWh.json.processed, true);

      // Duplicate webhook is safely ignored
      const dupWh = await request('POST', '/api/payments/webhook', rawPayload, {
        'x-razorpay-signature': signWebhook(rawPayload),
        'x-razorpay-event-id': 'evt_b_gate_1'
      });
      assert.strictEqual(dupWh.status, 200);
      assert.strictEqual(dupWh.json.duplicate, true);

      // Student B GATE Custom Practice now succeeds
      const bGate = await request('POST', '/api/exams/custom-test/generate', {
        exam: 'gate-xl', isCustomPractice: true, questionCount: 10
      }, { Authorization: `Bearer ${TOKEN_B}` });
      assert.strictEqual(bGate.status, 200);
    });

    await test('12. Student cannot verify/hijack another student order or read admin payments', async () => {
      const oA = await request('POST', '/api/payments/create-order', { examType: 'csir-net' }, { Authorization: `Bearer ${TOKEN_B}` });
      const hijack = await request('POST', '/api/payments/verify', {
        razorpay_order_id: oA.json.orderId,
        razorpay_payment_id: 'pay_hijack',
        razorpay_signature: signPayment(oA.json.orderId, 'pay_hijack')
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(hijack.status, 403);

      const adminDenied = await request('GET', '/api/admin/payments', null, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(adminDenied.status, 403);
    });

    await test('9, 10 & 11. Midnight IST expiry denies access at 12:00 AM Dec 12 and allows fresh next-day pass', async () => {
      // 11:30 PM IST on Dec 11 -> still active (expires in 30 mins)
      mockNowMs = Date.parse('2026-12-11T23:30:00+05:30');
      assert.strictEqual(getIstDateKey(mockNowMs), '2026-12-11');
      const lateTry = await request('POST', '/api/exams/custom-test/generate', {
        exam: 'csir-net', isCustomPractice: true, questionCount: 10
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(lateTry.status, 200);

      // 12:00:00 AM IST on Dec 12 -> EXPIRED!
      mockNowMs = Date.parse('2026-12-12T00:00:00+05:30');
      assert.strictEqual(getIstDateKey(mockNowMs), '2026-12-12');
      const expiredTry = await request('POST', '/api/exams/custom-test/generate', {
        exam: 'csir-net', isCustomPractice: true, questionCount: 10
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(expiredTry.status, 402);

      // Purchase fresh Dec 12 pass -> granted again
      const nextOrder = await request('POST', '/api/payments/create-order', { examType: 'csir-net' }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(nextOrder.json.istDate, '2026-12-12');
      mockGatewayPayments.set('pay_a_dec12', {
        ok: true, id: 'pay_a_dec12', order_id: nextOrder.json.orderId, amount: 2000, currency: 'INR', status: 'captured', method: 'upi'
      });
      const vNext = await request('POST', '/api/payments/verify', {
        razorpay_order_id: nextOrder.json.orderId,
        razorpay_payment_id: 'pay_a_dec12',
        razorpay_signature: signPayment(nextOrder.json.orderId, 'pay_a_dec12')
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(vNext.status, 200);

      const newDayTry = await request('POST', '/api/exams/custom-test/generate', {
        exam: 'csir-net', isCustomPractice: true, questionCount: 10
      }, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(newDayTry.status, 200);
    });

    await test('14. Student history & Admin Portal payment analytics count ONLY verified captured payments', async () => {
      const histA = await request('GET', '/api/payments/history', null, { Authorization: `Bearer ${TOKEN_A}` });
      assert.strictEqual(histA.status, 200);
      assert.strictEqual(histA.json.activePasses.length, 1); // Dec 12 CSIR active
      assert.strictEqual(histA.json.expiredPasses.length, 2); // Dec 11 CSIR + Dec 11 GATE expired

      const adminRes = await request('GET', '/api/admin/payments', null, { Authorization: `Bearer ${TOKEN_ADMIN}` });
      assert.strictEqual(adminRes.status, 200);
      const s = adminRes.json.summary;
      // Captured: Student A (CSIR Dec11, GATE Dec11, CSIR Dec12) + Student B (GATE Dec11 via webhook) = 4 passes = ₹80
      assert.strictEqual(s.totalSuccessfulPayments, 4);
      assert.strictEqual(s.totalRevenueInr, 80);
      assert.strictEqual(s.csirPassPurchases, 2);
      assert.strictEqual(s.gatePassPurchases, 2);
      assert.strictEqual(s.failedTransactions, 1);
      assert.ok(s.pendingTransactions >= 1);
    });
  } finally {
    server.close();
    if (fs.existsSync(testStoreFile)) fs.unlinkSync(testStoreFile);
  }

  console.log(`\n======================================================`);
  console.log(`Daily Paid Custom Practice Tests: ${passed} passed, ${failed} failed`);
  console.log(`======================================================`);
  if (failed > 0) process.exit(1);
}

runTests().catch(err => {
  console.error(err);
  process.exit(1);
});
