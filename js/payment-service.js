/**
 * ==============================================================================
 * BioBuddy — Daily Paid Custom Practice & Razorpay Payment Service
 * File: js/payment-service.js
 *
 * Implements:
 * - Separate ₹20/day (2000 paise) passes for CSIR-UGC NET & GATE XL Custom Practice
 * - Strict Asia/Kolkata (IST) midnight expiry calculation using server clock
 * - Razorpay order creation, HMAC-SHA256 payment signature verification,
 *   server-to-server payment capture status verification, and raw-body webhook
 *   signature verification with idempotent event deduplication
 * - Dual persistence: Supabase (service_role) + atomic local JSON store fallback
 * ==============================================================================
 */

'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const PASS_PRODUCTS = Object.freeze({
  'csir-net': Object.freeze({
    examType: 'csir-net',
    name: 'CSIR-UGC NET Custom Practice',
    shortName: 'CSIR-UGC NET',
    passName: 'Daily Practice Pass',
    amountPaise: 2000,
    amountInr: 20,
    currency: 'INR',
    includes: [
      'CSIR Custom Practice.',
      'Custom question selection.',
      'Difficulty selection.',
      'Topic selection.',
      'Practice results and explanations.'
    ]
  }),
  'gate-xl': Object.freeze({
    examType: 'gate-xl',
    name: 'GATE XL Custom Practice',
    shortName: 'GATE XL',
    passName: 'Daily Practice Pass',
    amountPaise: 2000,
    amountInr: 20,
    currency: 'INR',
    includes: [
      'GATE XL Custom Practice.',
      'Custom question selection.',
      'Difficulty selection.',
      'Topic selection.',
      'Practice results and explanations.'
    ]
  })
});

function normalizeExamType(rawExam) {
  const val = String(rawExam || '').trim().toLowerCase();
  if (val === 'csir-net' || val === 'csir' || val.includes('csir')) return 'csir-net';
  if (val === 'gate-xl' || val === 'gate' || val.includes('gate')) return 'gate-xl';
  return null;
}

function getIstDateKey(nowMs = Date.now()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date(nowMs));
}

function getIstMidnightExpiryIso(istDateKey) {
  const parts = String(istDateKey || '').split('-').map(n => parseInt(n, 10));
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    throw new Error(`Invalid IST date key: ${istDateKey}`);
  }
  const [year, month, day] = parts;
  // Next IST calendar day 00:00:00+05:30 in UTC = Date.UTC(year, month - 1, day + 1, 0, 0, 0) - 330 minutes
  const utcMidnightMs = Date.UTC(year, month - 1, day + 1, 0, 0, 0) - (330 * 60 * 1000);
  return new Date(utcMidnightMs).toISOString();
}

function formatIstDisplay(isoOrMs) {
  if (!isoOrMs) return '';
  const d = new Date(isoOrMs);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }) + ' IST';
}

function timingSafeHexEqual(expectedHex, providedHex) {
  if (!expectedHex || !providedHex || typeof expectedHex !== 'string' || typeof providedHex !== 'string') {
    return false;
  }
  const a = Buffer.from(expectedHex.trim().toLowerCase(), 'utf8');
  const b = Buffer.from(providedHex.trim().toLowerCase(), 'utf8');
  if (a.length !== b.length || a.length === 0) return false;
  return crypto.timingSafeEqual(a, b);
}

class BioBuddyPaymentService {
  constructor(options = {}) {
    this.rootDir = options.rootDir || path.resolve(__dirname, '..');
    this.storeFile = options.storeFile || path.join(this.rootDir, 'data', 'payments-store.json');
    this.nowFn = typeof options.nowFn === 'function' ? options.nowFn : () => Date.now();
    this.fetchImpl = typeof options.fetchImpl === 'function' ? options.fetchImpl : global.fetch;
    this.getSupabaseConfig = typeof options.getSupabaseConfig === 'function' ? options.getSupabaseConfig : null;
    this.razorpayAdapter = options.razorpayAdapter || null;

    this._writeQueue = Promise.resolve();
    this._state = this._loadLocalStore();
  }

  _enqueue(fn) {
    const next = this._writeQueue.then(fn, fn);
    this._writeQueue = next.catch(() => {});
    return next;
  }

  _emptyState() {
    return {
      payments: [],
      entitlements: [],
      webhookEvents: {}
    };
  }

  _loadLocalStore() {
    try {
      if (fs.existsSync(this.storeFile)) {
        const raw = fs.readFileSync(this.storeFile, 'utf8');
        const parsed = JSON.parse(raw);
        return {
          payments: Array.isArray(parsed.payments) ? parsed.payments : [],
          entitlements: Array.isArray(parsed.entitlements) ? parsed.entitlements : [],
          webhookEvents: parsed.webhookEvents && typeof parsed.webhookEvents === 'object' ? parsed.webhookEvents : {}
        };
      }
    } catch (err) {
      console.warn('[PaymentService] Could not read local store, starting fresh:', err.message);
    }
    return this._emptyState();
  }

  _saveLocalStore() {
    try {
      const dir = path.dirname(this.storeFile);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      const tmp = `${this.storeFile}.tmp.${process.pid}`;
      fs.writeFileSync(tmp, JSON.stringify(this._state, null, 2), 'utf8');
      fs.renameSync(tmp, this.storeFile);
    } catch (err) {
      console.error('[PaymentService] Failed to persist local store:', err.message);
    }
  }

  getGatewayConfig() {
    const keyId = String(process.env.RAZORPAY_KEY_ID || '').trim();
    const keySecret = String(process.env.RAZORPAY_KEY_SECRET || '').trim();
    const webhookSecret = String(process.env.RAZORPAY_WEBHOOK_SECRET || '').trim();
    const liveApproved = String(process.env.PAYMENT_LIVE_ENABLED || '').trim().toLowerCase() === 'true';
    const testSimulation =
      String(process.env.RAZORPAY_TEST_SIMULATION || '').trim().toLowerCase() === 'true' ||
      Boolean(this.razorpayAdapter);

    const hasCredentials = Boolean(keyId && keySecret);
    const isLiveKey = keyId.startsWith('rzp_live_');
    const mode = hasCredentials
      ? (isLiveKey ? 'live' : 'test')
      : (testSimulation ? 'test_simulation' : 'unconfigured');

    return {
      configured: hasCredentials || testSimulation,
      hasCredentials,
      hasWebhookSecret: Boolean(webhookSecret),
      keyId: hasCredentials ? keyId : (testSimulation ? 'rzp_test_simulation_key' : ''),
      keySecret: hasCredentials ? keySecret : (testSimulation ? 'rzp_test_simulation_secret' : ''),
      webhookSecret: webhookSecret || (testSimulation ? 'rzp_test_webhook_secret' : ''),
      mode,
      isLiveKey,
      liveApproved,
      liveBlockedReason: (isLiveKey && !liveApproved)
        ? 'Live Razorpay key detected, but PAYMENT_LIVE_ENABLED=true is not yet approved.'
        : ''
    };
  }

  _getSupabaseRestClient() {
    if (!this.getSupabaseConfig) return null;
    const cfg = this.getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.serviceRoleKey || process.env.NODE_ENV === 'test') {
      return null;
    }
    return { url: cfg.url, serviceRoleKey: cfg.serviceRoleKey };
  }

  async _supabaseRest(method, pathAndQuery, body = null, prefer = 'return=representation') {
    const sb = this._getSupabaseRestClient();
    if (!sb || typeof this.fetchImpl !== 'function') return null;

    const headers = {
      apikey: sb.serviceRoleKey,
      Authorization: `Bearer ${sb.serviceRoleKey}`,
      'Content-Type': 'application/json'
    };
    if (prefer) headers.Prefer = prefer;

    const res = await this.fetchImpl(`${sb.url}/rest/v1/${pathAndQuery}`, {
      method,
      headers,
      body: body !== null ? JSON.stringify(body) : undefined
    });

    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      throw new Error(`Supabase REST ${method} ${pathAndQuery} failed (${res.status}): ${txt.slice(0, 220)}`);
    }
    const text = await res.text();
    if (!text) return [];
    try {
      return JSON.parse(text);
    } catch (_) {
      return [];
    }
  }

  isEntitlementActive(entitlement, nowMs = this.nowFn()) {
    if (!entitlement || entitlement.status !== 'active') return false;
    const currentIstDate = getIstDateKey(nowMs);
    if (String(entitlement.ist_date) !== currentIstDate) return false;
    const expiresMs = Date.parse(entitlement.expires_at);
    if (Number.isNaN(expiresMs)) return false;
    return nowMs < expiresMs;
  }

  async getActiveEntitlement(userId, examType, nowMs = this.nowFn()) {
    const normExam = normalizeExamType(examType);
    if (!userId || !normExam) return null;
    const currentIstDate = getIstDateKey(nowMs);

    // Check Supabase first if configured
    if (this._getSupabaseRestClient()) {
      try {
        const rows = await this._supabaseRest(
          'GET',
          `practice_entitlements?user_id=eq.${encodeURIComponent(userId)}&exam_type=eq.${encodeURIComponent(normExam)}&ist_date=eq.${encodeURIComponent(currentIstDate)}&status=eq.active&limit=1`,
          null,
          null
        );
        if (Array.isArray(rows) && rows.length > 0 && this.isEntitlementActive(rows[0], nowMs)) {
          return rows[0];
        }
      } catch (err) {
        console.warn('[PaymentService] Supabase entitlement lookup fallback:', err.message);
      }
    }

    const match = this._state.entitlements.find(
      e => e.user_id === userId && e.exam_type === normExam && this.isEntitlementActive(e, nowMs)
    );
    return match || null;
  }

  async getStudentEntitlementSummary(userId) {
    const nowMs = this.nowFn();
    const istDate = getIstDateKey(nowMs);
    const midnightIso = getIstMidnightExpiryIso(istDate);

    const [csirEnt, gateEnt] = await Promise.all([
      this.getActiveEntitlement(userId, 'csir-net', nowMs),
      this.getActiveEntitlement(userId, 'gate-xl', nowMs)
    ]);

    const gateway = this.getGatewayConfig();

    return {
      ok: true,
      istDate,
      serverTimeIso: new Date(nowMs).toISOString(),
      validUntilIso: midnightIso,
      validUntilIstDisplay: formatIstDisplay(midnightIso),
      gateway: {
        configured: gateway.configured,
        mode: gateway.mode,
        keyId: gateway.keyId
      },
      passes: {
        'csir-net': {
          active: Boolean(csirEnt),
          product: PASS_PRODUCTS['csir-net'],
          entitlement: csirEnt || null
        },
        'gate-xl': {
          active: Boolean(gateEnt),
          product: PASS_PRODUCTS['gate-xl'],
          entitlement: gateEnt || null
        }
      }
    };
  }

  async createOrder({ userId, userEmail = '', userName = '', examType }) {
    const normExam = normalizeExamType(examType);
    if (!normExam) {
      return { ok: false, statusCode: 400, error: 'INVALID_EXAM_TYPE', message: 'Exam type must be csir-net or gate-xl.' };
    }
    if (!userId) {
      return { ok: false, statusCode: 401, error: 'UNAUTHORIZED', message: 'Authentication required.' };
    }

    const gateway = this.getGatewayConfig();
    if (gateway.isLiveKey && !gateway.liveApproved) {
      return {
        ok: false,
        statusCode: 403,
        error: 'LIVE_PAYMENTS_NOT_APPROVED',
        message: gateway.liveBlockedReason
      };
    }
    if (!gateway.configured) {
      return {
        ok: false,
        statusCode: 503,
        error: 'GATEWAY_NOT_CONFIGURED',
        message: 'Razorpay merchant credentials (RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET) are not configured on the server yet.'
      };
    }

    const nowMs = this.nowFn();
    const existing = await this.getActiveEntitlement(userId, normExam, nowMs);
    if (existing) {
      return {
        ok: true,
        alreadyActive: true,
        examType: normExam,
        entitlement: existing,
        expiresAt: existing.expires_at,
        expiresAtIstDisplay: formatIstDisplay(existing.expires_at)
      };
    }

    const product = PASS_PRODUCTS[normExam];
    const istDate = getIstDateKey(nowMs);
    const expiresAt = getIstMidnightExpiryIso(istDate);
    const receipt = `bb_${normExam === 'csir-net' ? 'csir' : 'gate'}_${istDate.replace(/-/g, '')}_${crypto.randomBytes(4).toString('hex')}`;

    let gatewayOrder = null;

    if (this.razorpayAdapter && typeof this.razorpayAdapter.createOrder === 'function') {
      gatewayOrder = await this.razorpayAdapter.createOrder({
        amount: product.amountPaise,
        currency: product.currency,
        receipt,
        notes: { user_id: userId, exam_type: normExam, ist_date: istDate }
      });
    } else if (gateway.hasCredentials) {
      const authHeader = 'Basic ' + Buffer.from(`${gateway.keyId}:${gateway.keySecret}`).toString('base64');
      const rzpRes = await this.fetchImpl('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          Authorization: authHeader,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          amount: product.amountPaise,
          currency: product.currency,
          receipt,
          notes: {
            user_id: userId,
            exam_type: normExam,
            ist_date: istDate,
            product: product.name
          }
        })
      });
      const rzpData = await rzpRes.json().catch(() => ({}));
      if (!rzpRes.ok || !rzpData.id) {
        const desc = (rzpData.error && rzpData.error.description) || 'Failed to create Razorpay order.';
        return { ok: false, statusCode: 502, error: 'GATEWAY_ORDER_FAILED', message: desc };
      }
      gatewayOrder = rzpData;
    } else {
      // Explicit test_simulation mode
      gatewayOrder = {
        id: `order_sim_${crypto.randomBytes(8).toString('hex')}`,
        amount: product.amountPaise,
        currency: product.currency,
        receipt,
        status: 'created'
      };
    }

    const paymentRow = {
      id: crypto.randomUUID(),
      user_id: userId,
      user_email: String(userEmail || '').trim(),
      user_name: String(userName || '').trim(),
      gateway: 'razorpay',
      gateway_order_id: gatewayOrder.id,
      gateway_payment_id: null,
      gateway_signature: '',
      amount: product.amountPaise,
      currency: product.currency,
      exam_type: normExam,
      payment_status: 'created',
      payment_method: '',
      ist_date: istDate,
      failure_reason: '',
      created_at: new Date(nowMs).toISOString(),
      verified_at: null,
      updated_at: new Date(nowMs).toISOString()
    };

    await this._enqueue(async () => {
      if (this._getSupabaseRestClient()) {
        try {
          const inserted = await this._supabaseRest('POST', 'payments', paymentRow);
          if (Array.isArray(inserted) && inserted[0]) {
            Object.assign(paymentRow, inserted[0]);
          }
        } catch (err) {
          console.error('[PaymentService] Supabase insert payment failed:', err.message);
        }
      }
      this._state.payments.unshift(paymentRow);
      this._saveLocalStore();
    });

    return {
      ok: true,
      orderId: gatewayOrder.id,
      amount: product.amountPaise,
      amountInr: product.amountInr,
      currency: product.currency,
      keyId: gateway.keyId,
      gatewayMode: gateway.mode,
      examType: normExam,
      productName: product.name,
      istDate,
      expiresAt,
      expiresAtIstDisplay: formatIstDisplay(expiresAt),
      prefill: {
        name: userName || '',
        email: userEmail || ''
      }
    };
  }

  _computeRazorpaySignature(orderId, paymentId, keySecret) {
    return crypto
      .createHmac('sha256', keySecret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');
  }

  async _fetchGatewayPaymentStatus(paymentId, gateway) {
    if (this.razorpayAdapter && typeof this.razorpayAdapter.fetchPayment === 'function') {
      return await this.razorpayAdapter.fetchPayment(paymentId);
    }
    if (gateway.hasCredentials) {
      const authHeader = 'Basic ' + Buffer.from(`${gateway.keyId}:${gateway.keySecret}`).toString('base64');
      const res = await this.fetchImpl(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, {
        method: 'GET',
        headers: { Authorization: authHeader }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { ok: false, status: 'unknown', error: (data.error && data.error.description) || 'Gateway lookup failed' };
      }
      return {
        ok: true,
        id: data.id,
        order_id: data.order_id,
        amount: data.amount,
        currency: data.currency,
        status: data.status, // captured | authorized | failed | created
        method: data.method || '',
        error_description: data.error_description || ''
      };
    }
    // In test_simulation mode, simulated payment IDs carry expected status or default to captured
    return {
      ok: true,
      id: paymentId,
      amount: 2000,
      currency: 'INR',
      status: 'captured',
      method: 'upi'
    };
  }

  async _findPaymentByOrderId(orderId) {
    if (this._getSupabaseRestClient()) {
      try {
        const rows = await this._supabaseRest(
          'GET',
          `payments?gateway_order_id=eq.${encodeURIComponent(orderId)}&limit=1`,
          null,
          null
        );
        if (Array.isArray(rows) && rows[0]) return rows[0];
      } catch (err) {
        console.warn('[PaymentService] Supabase order lookup fallback:', err.message);
      }
    }
    return this._state.payments.find(p => p.gateway_order_id === orderId) || null;
  }

  async _upsertEntitlementForVerifiedPayment(payment, nowMs = this.nowFn()) {
    const expiresAt = getIstMidnightExpiryIso(payment.ist_date);
    const existing = this._state.entitlements.find(
      e => e.user_id === payment.user_id && e.exam_type === payment.exam_type && e.ist_date === payment.ist_date
    );
    if (existing) {
      return existing;
    }

    const entitlement = {
      id: crypto.randomUUID(),
      user_id: payment.user_id,
      exam_type: payment.exam_type,
      payment_id: payment.id,
      ist_date: payment.ist_date,
      starts_at: new Date(nowMs).toISOString(),
      expires_at: expiresAt,
      status: 'active',
      created_at: new Date(nowMs).toISOString()
    };

    if (this._getSupabaseRestClient()) {
      try {
        const inserted = await this._supabaseRest(
          'POST',
          'practice_entitlements?on_conflict=user_id,exam_type,ist_date',
          entitlement,
          'resolution=merge-duplicates,return=representation'
        );
        if (Array.isArray(inserted) && inserted[0]) {
          Object.assign(entitlement, inserted[0]);
        }
      } catch (err) {
        console.error('[PaymentService] Supabase insert entitlement failed:', err.message);
      }
    }

    this._state.entitlements.unshift(entitlement);
    this._saveLocalStore();
    return entitlement;
  }

  async _updatePaymentRecord(orderId, patch) {
    if (this._getSupabaseRestClient()) {
      try {
        await this._supabaseRest(
          'PATCH',
          `payments?gateway_order_id=eq.${encodeURIComponent(orderId)}`,
          patch
        );
      } catch (err) {
        console.error('[PaymentService] Supabase update payment failed:', err.message);
      }
    }
    const idx = this._state.payments.findIndex(p => p.gateway_order_id === orderId);
    if (idx !== -1) {
      this._state.payments[idx] = { ...this._state.payments[idx], ...patch };
    }
    this._saveLocalStore();
  }

  async verifyPayment({ userId, orderId, paymentId, signature }) {
    if (!userId) {
      return { ok: false, statusCode: 401, error: 'UNAUTHORIZED', message: 'Authentication required.' };
    }
    if (!orderId || !paymentId || !signature) {
      return { ok: false, statusCode: 400, error: 'MISSING_PAYMENT_FIELDS', message: 'orderId, paymentId, and signature are required.' };
    }

    const gateway = this.getGatewayConfig();
    if (!gateway.configured) {
      return { ok: false, statusCode: 503, error: 'GATEWAY_NOT_CONFIGURED', message: 'Payment gateway is not configured.' };
    }

    return this._enqueue(async () => {
      const payment = await this._findPaymentByOrderId(orderId);
      if (!payment) {
        return { ok: false, statusCode: 404, error: 'ORDER_NOT_FOUND', message: 'Payment order not found.' };
      }
      if (payment.user_id !== userId) {
        return { ok: false, statusCode: 403, error: 'FORBIDDEN_ORDER_OWNER', message: 'Order does not belong to the authenticated student.' };
      }

      // Verify HMAC signature
      const expectedSig = this._computeRazorpaySignature(orderId, paymentId, gateway.keySecret);
      if (!timingSafeHexEqual(expectedSig, signature)) {
        await this._updatePaymentRecord(orderId, {
          payment_status: 'failed',
          failure_reason: 'Invalid payment signature',
          updated_at: new Date(this.nowFn()).toISOString()
        });
        return { ok: false, statusCode: 400, error: 'INVALID_SIGNATURE', message: 'Payment signature verification failed.' };
      }

      // Idempotent return if already captured
      if (payment.payment_status === 'captured') {
        const ent = await this._upsertEntitlementForVerifiedPayment(payment);
        return {
          ok: true,
          alreadyVerified: true,
          paymentStatus: 'captured',
          examType: payment.exam_type,
          entitlement: ent,
          expiresAt: ent.expires_at,
          expiresAtIstDisplay: formatIstDisplay(ent.expires_at)
        };
      }

      // Verify actual captured status from gateway
      const gwPayment = await this._fetchGatewayPaymentStatus(paymentId, gateway);
      if (!gwPayment || !gwPayment.ok) {
        return { ok: false, statusCode: 502, error: 'GATEWAY_VERIFY_FAILED', message: (gwPayment && gwPayment.error) || 'Could not verify payment with gateway.' };
      }
      if (gwPayment.order_id && gwPayment.order_id !== orderId) {
        return { ok: false, statusCode: 400, error: 'ORDER_MISMATCH', message: 'Gateway payment does not match order ID.' };
      }
      if (Number(gwPayment.amount) !== 2000 || String(gwPayment.currency || 'INR').toUpperCase() !== 'INR') {
        return { ok: false, statusCode: 400, error: 'AMOUNT_MISMATCH', message: 'Payment amount or currency mismatch.' };
      }

      const nowIso = new Date(this.nowFn()).toISOString();

      if (gwPayment.status === 'failed') {
        await this._updatePaymentRecord(orderId, {
          gateway_payment_id: paymentId,
          gateway_signature: signature,
          payment_status: 'failed',
          payment_method: gwPayment.method || '',
          failure_reason: gwPayment.error_description || 'Payment failed at gateway',
          updated_at: nowIso
        });
        return { ok: false, statusCode: 402, error: 'PAYMENT_FAILED', paymentStatus: 'failed', message: gwPayment.error_description || 'Payment failed.' };
      }

      if (gwPayment.status !== 'captured') {
        // 'authorized' or 'created' => pending until captured
        await this._updatePaymentRecord(orderId, {
          gateway_payment_id: paymentId,
          gateway_signature: signature,
          payment_status: 'pending',
          payment_method: gwPayment.method || '',
          updated_at: nowIso
        });
        return {
          ok: false,
          statusCode: 202,
          error: 'PAYMENT_PENDING',
          paymentStatus: 'pending',
          message: 'Payment is pending capture. Access will unlock automatically once captured.'
        };
      }

      await this._updatePaymentRecord(orderId, {
        gateway_payment_id: paymentId,
        gateway_signature: signature,
        payment_status: 'captured',
        payment_method: gwPayment.method || '',
        verified_at: nowIso,
        updated_at: nowIso
      });

      const updatedPayment = { ...payment, gateway_payment_id: paymentId, payment_status: 'captured', verified_at: nowIso };
      const entitlement = await this._upsertEntitlementForVerifiedPayment(updatedPayment);

      return {
        ok: true,
        paymentStatus: 'captured',
        examType: payment.exam_type,
        paymentId,
        orderId,
        entitlement,
        expiresAt: entitlement.expires_at,
        expiresAtIstDisplay: formatIstDisplay(entitlement.expires_at)
      };
    });
  }

  async markOrderCancelledOrFailed({ userId, orderId, status = 'cancelled', reason = '' }) {
    if (!userId || !orderId) {
      return { ok: false, statusCode: 400, error: 'BAD_REQUEST', message: 'orderId required.' };
    }
    const targetStatus = status === 'failed' ? 'failed' : 'cancelled';
    return this._enqueue(async () => {
      const payment = await this._findPaymentByOrderId(orderId);
      if (!payment) {
        return { ok: false, statusCode: 404, error: 'ORDER_NOT_FOUND', message: 'Order not found.' };
      }
      if (payment.user_id !== userId) {
        return { ok: false, statusCode: 403, error: 'FORBIDDEN', message: 'Cannot modify another student order.' };
      }
      if (payment.payment_status === 'captured') {
        return { ok: true, paymentStatus: 'captured', message: 'Payment already captured.' };
      }
      await this._updatePaymentRecord(orderId, {
        payment_status: targetStatus,
        failure_reason: String(reason || (targetStatus === 'cancelled' ? 'Checkout dismissed by user' : 'Payment failed')).slice(0, 240),
        updated_at: new Date(this.nowFn()).toISOString()
      });
      return { ok: true, paymentStatus: targetStatus };
    });
  }

  async handleWebhook({ rawBody, signature, eventId = '' }) {
    const gateway = this.getGatewayConfig();
    if (!gateway.webhookSecret) {
      return { ok: false, statusCode: 503, error: 'WEBHOOK_NOT_CONFIGURED', message: 'RAZORPAY_WEBHOOK_SECRET is not configured.' };
    }

    const rawBuffer = Buffer.isBuffer(rawBody) ? rawBody : Buffer.from(String(rawBody || ''), 'utf8');
    const expectedSig = crypto
      .createHmac('sha256', gateway.webhookSecret)
      .update(rawBuffer)
      .digest('hex');

    if (!timingSafeHexEqual(expectedSig, signature)) {
      return { ok: false, statusCode: 401, error: 'INVALID_WEBHOOK_SIGNATURE', message: 'Webhook signature verification failed.' };
    }

    let payload = null;
    try {
      payload = JSON.parse(rawBuffer.toString('utf8'));
    } catch (_) {
      return { ok: false, statusCode: 400, error: 'INVALID_WEBHOOK_JSON', message: 'Invalid webhook JSON.' };
    }

    const eventType = String(payload.event || '');
    const paymentEntity = payload.payload && payload.payload.payment && payload.payload.payment.entity;
    const orderEntity = payload.payload && payload.payload.order && payload.payload.order.entity;
    const orderId = (paymentEntity && paymentEntity.order_id) || (orderEntity && orderEntity.id) || '';
    const paymentId = (paymentEntity && paymentEntity.id) || '';

    const dedupId = String(eventId || '').trim() ||
      crypto.createHash('sha256').update(`${eventType}|${orderId}|${paymentId}`).digest('hex');

    return this._enqueue(async () => {
      // Check idempotency
      if (this._state.webhookEvents[dedupId]) {
        return { ok: true, duplicate: true, eventId: dedupId, eventType };
      }
      if (this._getSupabaseRestClient()) {
        try {
          const existingEvt = await this._supabaseRest(
            'GET',
            `payment_webhook_events?event_id=eq.${encodeURIComponent(dedupId)}&limit=1`,
            null,
            null
          );
          if (Array.isArray(existingEvt) && existingEvt.length > 0) {
            this._state.webhookEvents[dedupId] = existingEvt[0];
            return { ok: true, duplicate: true, eventId: dedupId, eventType };
          }
        } catch (err) {
          console.warn('[PaymentService] Supabase webhook dedup check fallback:', err.message);
        }
      }

      const nowIso = new Date(this.nowFn()).toISOString();
      const evtRecord = {
        event_id: dedupId,
        event_type: eventType,
        gateway_order_id: orderId,
        gateway_payment_id: paymentId,
        processed_at: nowIso
      };

      if (this._getSupabaseRestClient()) {
        try {
          await this._supabaseRest('POST', 'payment_webhook_events', evtRecord);
        } catch (err) {
          console.warn('[PaymentService] Supabase webhook log insert failed:', err.message);
        }
      }
      this._state.webhookEvents[dedupId] = evtRecord;

      if (!orderId) {
        this._saveLocalStore();
        return { ok: true, ignored: true, reason: 'No order_id in event', eventId: dedupId };
      }

      const payment = await this._findPaymentByOrderId(orderId);
      if (!payment) {
        this._saveLocalStore();
        return { ok: true, ignored: true, reason: 'Order not found in BioBuddy', eventId: dedupId };
      }

      if (eventType === 'payment.captured' || eventType === 'order.paid') {
        const amt = paymentEntity ? Number(paymentEntity.amount) : Number(orderEntity && orderEntity.amount_paid);
        if (amt !== 2000) {
          this._saveLocalStore();
          return { ok: false, statusCode: 400, error: 'AMOUNT_MISMATCH', message: 'Webhook amount does not match 2000 paise.' };
        }
        await this._updatePaymentRecord(orderId, {
          gateway_payment_id: paymentId || payment.gateway_payment_id,
          payment_status: 'captured',
          payment_method: (paymentEntity && paymentEntity.method) || payment.payment_method || '',
          verified_at: payment.verified_at || nowIso,
          updated_at: nowIso
        });
        const updatedPayment = { ...payment, gateway_payment_id: paymentId || payment.gateway_payment_id, payment_status: 'captured' };
        await this._upsertEntitlementForVerifiedPayment(updatedPayment);
      } else if (eventType === 'payment.failed') {
        if (payment.payment_status !== 'captured') {
          await this._updatePaymentRecord(orderId, {
            gateway_payment_id: paymentId || payment.gateway_payment_id,
            payment_status: 'failed',
            payment_method: (paymentEntity && paymentEntity.method) || payment.payment_method || '',
            failure_reason: (paymentEntity && paymentEntity.error_description) || 'Payment failed',
            updated_at: nowIso
          });
        }
      } else if (eventType === 'payment.authorized') {
        if (payment.payment_status === 'created') {
          await this._updatePaymentRecord(orderId, {
            gateway_payment_id: paymentId || payment.gateway_payment_id,
            payment_status: 'pending',
            payment_method: (paymentEntity && paymentEntity.method) || payment.payment_method || '',
            updated_at: nowIso
          });
        }
      }

      this._saveLocalStore();
      return { ok: true, processed: true, eventId: dedupId, eventType, orderId };
    });
  }

  async getStudentHistory(userId) {
    if (!userId) {
      return { ok: false, statusCode: 401, error: 'UNAUTHORIZED', message: 'Authentication required.' };
    }
    const nowMs = this.nowFn();
    let payments = this._state.payments.filter(p => p.user_id === userId);
    let entitlements = this._state.entitlements.filter(e => e.user_id === userId);

    if (this._getSupabaseRestClient()) {
      try {
        const [sbPay, sbEnt] = await Promise.all([
          this._supabaseRest('GET', `payments?user_id=eq.${encodeURIComponent(userId)}&order=created_at.desc&limit=50`, null, null),
          this._supabaseRest('GET', `practice_entitlements?user_id=eq.${encodeURIComponent(userId)}&order=created_at.desc&limit=50`, null, null)
        ]);
        if (Array.isArray(sbPay)) payments = sbPay;
        if (Array.isArray(sbEnt)) entitlements = sbEnt;
      } catch (err) {
        console.warn('[PaymentService] Supabase student history fallback:', err.message);
      }
    }

    const paymentById = new Map(payments.map(p => [p.id, p]));
    const activePasses = [];
    const expiredPasses = [];

    for (const ent of entitlements) {
      const pay = paymentById.get(ent.payment_id) || {};
      const product = PASS_PRODUCTS[ent.exam_type] || { name: ent.exam_type, amountInr: 20 };
      const isActive = this.isEntitlementActive(ent, nowMs);
      const item = {
        id: ent.id,
        examType: ent.exam_type,
        examName: product.name,
        amountInr: Math.round((pay.amount || 2000) / 100),
        amountPaise: pay.amount || 2000,
        currency: pay.currency || 'INR',
        istDate: ent.ist_date,
        paidAt: pay.verified_at || pay.created_at || ent.created_at,
        paidAtIstDisplay: formatIstDisplay(pay.verified_at || pay.created_at || ent.created_at),
        expiresAt: ent.expires_at,
        expiresAtIstDisplay: formatIstDisplay(ent.expires_at),
        paymentStatus: pay.payment_status || 'captured',
        transactionReference: pay.gateway_payment_id || pay.gateway_order_id || ent.payment_id,
        active: isActive
      };
      if (isActive) {
        activePasses.push(item);
      } else {
        expiredPasses.push(item);
      }
    }

    const recentPayments = payments.slice(0, 30).map(p => {
      const product = PASS_PRODUCTS[p.exam_type] || { name: p.exam_type };
      return {
        id: p.id,
        examType: p.exam_type,
        examName: product.name,
        amountInr: Math.round((p.amount || 2000) / 100),
        currency: p.currency || 'INR',
        paymentStatus: p.payment_status,
        paymentMethod: p.payment_method || '',
        istDate: p.ist_date,
        createdAt: p.created_at,
        createdAtIstDisplay: formatIstDisplay(p.created_at),
        verifiedAt: p.verified_at,
        transactionReference: p.gateway_payment_id || p.gateway_order_id,
        orderId: p.gateway_order_id
      };
    });

    return {
      ok: true,
      istDate: getIstDateKey(nowMs),
      activePasses,
      expiredPasses,
      recentPayments
    };
  }

  async getAdminAnalytics() {
    let payments = [...this._state.payments];

    if (this._getSupabaseRestClient()) {
      try {
        const sbPay = await this._supabaseRest('GET', 'payments?order=created_at.desc&limit=200', null, null);
        if (Array.isArray(sbPay)) payments = sbPay;
      } catch (err) {
        console.warn('[PaymentService] Supabase admin payments fallback:', err.message);
      }
    }

    const captured = payments.filter(p => p.payment_status === 'captured');
    const failed = payments.filter(p => p.payment_status === 'failed');
    const pending = payments.filter(p => p.payment_status === 'pending' || p.payment_status === 'created' || p.payment_status === 'authorized');

    const totalRevenuePaise = captured.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
    const csirPasses = captured.filter(p => p.exam_type === 'csir-net').length;
    const gatePasses = captured.filter(p => p.exam_type === 'gate-xl').length;
    const gateway = this.getGatewayConfig();

    const records = payments.slice(0, 100).map(p => ({
      id: p.id,
      userId: p.user_id,
      studentName: p.user_name || 'Scholar',
      studentEmail: p.user_email || '',
      examType: p.exam_type,
      examName: (PASS_PRODUCTS[p.exam_type] && PASS_PRODUCTS[p.exam_type].shortName) || p.exam_type,
      amountInr: Math.round((Number(p.amount) || 2000) / 100),
      currency: p.currency || 'INR',
      paymentStatus: p.payment_status,
      paymentMethod: p.payment_method || '',
      istDate: p.ist_date,
      orderId: p.gateway_order_id,
      paymentId: p.gateway_payment_id || '',
      transactionReference: p.gateway_payment_id || p.gateway_order_id,
      createdAt: p.created_at,
      createdAtIstDisplay: formatIstDisplay(p.created_at),
      verifiedAt: p.verified_at
    }));

    return {
      ok: true,
      gatewayMode: gateway.mode,
      gatewayConfigured: gateway.configured,
      summary: {
        totalSuccessfulPayments: captured.length,
        totalRevenuePaise,
        totalRevenueInr: Math.round(totalRevenuePaise / 100),
        csirPassPurchases: csirPasses,
        gatePassPurchases: gatePasses,
        failedTransactions: failed.length,
        pendingTransactions: pending.length
      },
      records
    };
  }
}

module.exports = {
  BioBuddyPaymentService,
  PASS_PRODUCTS,
  normalizeExamType,
  getIstDateKey,
  getIstMidnightExpiryIso,
  formatIstDisplay
};
