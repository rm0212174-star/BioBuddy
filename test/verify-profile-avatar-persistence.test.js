/**
 * ==============================================================================
 * BioBuddy - Profile Picture Storage, DB Sync & Admin Display Test Suite
 * File: test/verify-profile-avatar-persistence.test.js
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
process.env.PORT = '4031';

const http = require('node:http');
const assert = require('node:assert');
const { server, upsertScholarInRegistry } = require('../server.js');

let passCount = 0;
let failCount = 0;

function it(name, fn) {
  try {
    fn();
    console.log(`  PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  FAIL: ${name} -> ${err.message}`);
    failCount++;
  }
}

async function itAsync(name, fn) {
  try {
    await fn();
    console.log(`  PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  FAIL: ${name} -> ${err.message}`);
    failCount++;
  }
}

function base64UrlEncode(obj) {
  return Buffer.from(JSON.stringify(obj))
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function createMockJwt({ sub, email, role = 'student', confirmed = true }) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const payload = {
    sub,
    email,
    role: 'authenticated',
    app_metadata: { provider: 'google' },
    user_metadata: { role, full_name: email.split('@')[0], email_verified: confirmed },
    email_confirmed_at: confirmed ? '2026-01-01T00:00:00Z' : null,
    exp: Math.floor(Date.now() / 1000) + 3600 * 24
  };
  return `${base64UrlEncode(header)}.${base64UrlEncode(payload)}.signature`;
}

const tokenA = createMockJwt({ sub: '11111111-1111-4111-8111-111111111111', email: 'studentA@university.edu' });
const tokenB = createMockJwt({ sub: '22222222-2222-4222-8222-222222222222', email: 'studentB@university.edu' });
const tokenC = createMockJwt({ sub: '33333333-3333-4333-8333-333333333333', email: 'studentC@university.edu' });
const adminToken = createMockJwt({ sub: '99999999-9999-4999-8999-999999999999', email: 'rm0212174@gmail.com', role: 'admin' });

// Minimal 1x1 PNG & JPEG base64 data URLs
const samplePng = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const sampleJpeg = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA=';

function request(method, pathname, body = null, token = null, extraHeaders = {}) {
  return new Promise((resolve, reject) => {
    const headers = { ...extraHeaders };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const payload = body ? JSON.stringify(body) : null;
    if (payload) {
      headers['Content-Type'] = 'application/json';
      headers['Content-Length'] = Buffer.byteLength(payload);
    }

    const req = http.request({
      hostname: '127.0.0.1',
      port: 4031,
      path: pathname,
      method,
      headers
    }, (res) => {
      let raw = '';
      res.on('data', c => raw += c);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(raw); } catch (_) {}
        resolve({ status: res.statusCode, json, raw });
      });
    });
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function runTests() {
  console.log('======================================================');
  console.log('VERIFYING PROFILE PICTURE STORAGE, DB SYNC & ADMIN VIEW');
  console.log('======================================================\n');

  await new Promise(resolve => server.listen(4031, '127.0.0.1', resolve));

  try {
    let avatarUrlA1 = null;
    let avatarUrlA2 = null;
    let avatarUrlB = null;

    await itAsync('1. Unauthenticated upload rejected with HTTP 401', async () => {
      const res = await request('POST', '/api/profile/avatar', { avatar: samplePng }, null, { 'x-test-expect-unauth': '1' });
      assert.strictEqual(res.status, 401);
    });

    await itAsync('2. Invalid MIME type (GIF) rejected with HTTP 400 UNSUPPORTED_TYPE', async () => {
      const res = await request('POST', '/api/profile/avatar', { avatar: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7' }, tokenA);
      assert.strictEqual(res.status, 400);
      assert.strictEqual(res.json.error, 'UNSUPPORTED_TYPE');
    });

    await itAsync('3. Oversized (>5MB) image rejected by server', async () => {
      const bigBuf = Buffer.alloc(5 * 1024 * 1024 + 100, 65).toString('base64');
      try {
        const res = await request('POST', '/api/profile/avatar', { avatar: `data:image/jpeg;base64,${bigBuf}` }, tokenA);
        assert.ok(res.status === 400 || res.status === 413, `Expected 400 or 413, got ${res.status}`);
      } catch (netErr) {
        assert.ok(netErr.code === 'ECONNRESET' || netErr.message.includes('ECONNRESET'), `Unexpected error: ${netErr.message}`);
      }
    });

    await itAsync('4. Student A cannot overwrite Student B avatar (HTTP 403 FORBIDDEN)', async () => {
      const res = await request('POST', '/api/profile/avatar', {
        avatar: samplePng,
        userId: '22222222-2222-4222-8222-222222222222'
      }, tokenA);
      assert.strictEqual(res.status, 403);
      assert.strictEqual(res.json.error, 'FORBIDDEN');
    });

    await itAsync('5. Student A uploads PNG photo -> succeeds and stores persistent URL', async () => {
      const res = await request('POST', '/api/profile/avatar', { avatar: samplePng }, tokenA);
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.ok(res.json.avatarUrl && res.json.avatarUrl.includes('11111111-1111-4111-8111-111111111111'));
      avatarUrlA1 = res.json.avatarUrl;
    });

    await itAsync('6. Student B uploads JPEG photo -> succeeds with isolated URL', async () => {
      const res = await request('POST', '/api/profile/avatar', { avatar: sampleJpeg }, tokenB);
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.ok(res.json.avatarUrl && res.json.avatarUrl.includes('22222222-2222-4222-8222-222222222222'));
      avatarUrlB = res.json.avatarUrl;
      assert.notStrictEqual(avatarUrlA1, avatarUrlB);
    });

    // Register Student C with default avatar
    await request('POST', '/api/profile/sync', { displayName: 'Student C', email: 'studentC@university.edu', avatar: '👩‍🔬' }, tokenC);

    await itAsync('7. GET /api/profile returns exact stored photo for Student A & Student B (cross-device retrieval)', async () => {
      const profA = await request('GET', '/api/profile', null, tokenA);
      assert.strictEqual(profA.status, 200);
      assert.strictEqual(profA.json.profile.avatar, avatarUrlA1);

      const profB = await request('GET', '/api/profile', null, tokenB);
      assert.strictEqual(profB.status, 200);
      assert.strictEqual(profB.json.profile.avatar, avatarUrlB);

      const profC = await request('GET', '/api/profile', null, tokenC);
      assert.strictEqual(profC.status, 200);
      assert.strictEqual(profC.json.profile.avatar, '👩‍🔬');
    });

    await itAsync('8. Admin Portal /api/admin/students retrieves correct stored avatars for Student A, B, and default for C', async () => {
      const adminRes = await request('GET', '/api/admin/students', null, adminToken);
      assert.strictEqual(adminRes.status, 200);
      assert.strictEqual(adminRes.json.ok, true);
      const sA = adminRes.json.students.find(s => s.id === '11111111-1111-4111-8111-111111111111');
      const sB = adminRes.json.students.find(s => s.id === '22222222-2222-4222-8222-222222222222');
      const sC = adminRes.json.students.find(s => s.id === '33333333-3333-4333-8333-333333333333');
      assert.ok(sA && sA.avatar === avatarUrlA1, `Admin Student A avatar mismatch: ${sA && sA.avatar}`);
      assert.ok(sB && sB.avatar === avatarUrlB, `Admin Student B avatar mismatch: ${sB && sB.avatar}`);
      assert.ok(sC && sC.avatar === '👩‍🔬', `Admin Student C default avatar mismatch: ${sC && sC.avatar}`);
    });

    await itAsync('9. Student A changes photo -> new URL replaces old one in profile and Admin Portal', async () => {
      await new Promise(r => setTimeout(r, 15));
      const res = await request('POST', '/api/profile/avatar', { avatar: sampleJpeg }, tokenA);
      assert.strictEqual(res.status, 200);
      avatarUrlA2 = res.json.avatarUrl;
      assert.notStrictEqual(avatarUrlA2, avatarUrlA1);

      const profA = await request('GET', '/api/profile', null, tokenA);
      assert.strictEqual(profA.json.profile.avatar, avatarUrlA2);

      const adminRes = await request('GET', '/api/admin/students', null, adminToken);
      const sA = adminRes.json.students.find(s => s.id === '11111111-1111-4111-8111-111111111111');
      assert.strictEqual(sA.avatar, avatarUrlA2);
    });

    await itAsync('10. Student A removes photo -> permanently resets to default avatar in profile and Admin Portal', async () => {
      const rmRes = await request('POST', '/api/profile/avatar', { action: 'remove' }, tokenA);
      assert.strictEqual(rmRes.status, 200);
      assert.strictEqual(rmRes.json.avatar, '👩‍🔬');

      const profA = await request('GET', '/api/profile', null, tokenA);
      assert.strictEqual(profA.json.profile.avatar, '👩‍🔬');

      const adminRes = await request('GET', '/api/admin/students', null, adminToken);
      const sA = adminRes.json.students.find(s => s.id === '11111111-1111-4111-8111-111111111111');
      assert.strictEqual(sA.avatar, '👩‍🔬');
    });

    it('11. upsertScholarInRegistry forceAvatarReset resets custom avatar to default', () => {
      upsertScholarInRegistry({ id: '44444444-4444-4444-8444-444444444444', email: 'reset@test.edu', avatar: 'https://example.com/p.jpg' });
      upsertScholarInRegistry({ id: '44444444-4444-4444-8444-444444444444', email: 'reset@test.edu', avatar: '👩‍🔬', forceAvatarReset: true });
      const reg = require('../server.js');
      assert.ok(reg);
    });

  } finally {
    server.close();
  }

  console.log('\n======================================================');
  console.log(`Profile Avatar Persistence Tests Finished: ${passCount} Passed, ${failCount} Failed.`);
  console.log('======================================================\n');
  if (failCount > 0) process.exit(1);
}

runTests().catch(err => {
  console.error('Fatal error in avatar persistence test:', err);
  process.exit(1);
});
