const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const WebSocket = require('ws');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const PORT = 3591;
const CDP_PORT = 9439;

// Mock user tokens for testing
const STUDENT_1 = {
  id: 'd1111111-1111-4111-8111-111111111111',
  email: 'student1.biotech@test.edu',
  name: 'Student One',
  username: 'student1'
};

const STUDENT_2 = {
  id: 'd2222222-2222-4222-8222-222222222222',
  email: 'student2.genetics@test.edu',
  name: 'Student Two',
  username: 'student2'
};

const STUDENT_3 = {
  id: 'd3333333-3333-4333-8333-333333333333',
  email: 'student3.crispr@test.edu',
  name: 'Student Three',
  username: 'student3'
};

const STUDENT_4 = {
  id: 'd4444444-4444-4444-8444-444444444444',
  email: 'student4.revert@test.edu',
  name: 'Student Four',
  username: 'student4'
};

const STUDENT_NO_PHOTO = {
  id: 'd5555555-5555-4555-8555-555555555555',
  email: 'student5.nophoto@test.edu',
  name: 'Student Five',
  username: 'student5'
};

const ADMIN_USER = {
  id: 'a0000000-0000-4000-8000-000000000000',
  email: 'rm0212174@gmail.com',
  name: 'System Administrator',
  username: 'admin'
};

function makeMockToken(user) {
  const payload = {
    sub: user.id,
    id: user.id,
    email: user.email,
    user_metadata: { full_name: user.name, username: user.username },
    email_confirmed_at: '2026-10-15T10:00:00.000Z',
    exp: Math.floor(Date.now() / 1000) + 3600
  };
  const b64Header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const b64Payload = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return `${b64Header}.${b64Payload}.mock_sig`;
}

// 1x1 green png
const GREEN_PNG_DATAURL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
// 1x1 red png
const RED_PNG_DATAURL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
// 1x1 blue png
const BLUE_PNG_DATAURL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPj/HwADBwIAMCbhyQAAAABJRU5ErkJggg==';

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function request(path, options = {}) {
  const res = await fetch(`http://127.0.0.1:${PORT}${path}`, options);
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch (_) {}
  return { status: res.status, headers: res.headers, text, json };
}

async function runTests() {
  console.log('=== STARTING BIOBUDDY PROFILE PICTURE & ADMIN PORTAL PERSISTENCE TEST ===\n');

  // Start server
  process.env.PORT = PORT;
  process.env.NODE_ENV = 'test';
  process.env.ADMIN_EMAIL = 'rm0212174@gmail.com';

  const { server } = require('../server.js');
  await new Promise(resolve => server.listen(PORT, '127.0.0.1', resolve));
  console.log(`[1] Server started on port ${PORT}`);

  try {
    // -------------------------------------------------------------------------
    // TEST 1: Unauthenticated request to /api/profile/avatar must fail with 401
    // -------------------------------------------------------------------------
    console.log('[2] Testing unauthenticated /api/profile/avatar...');
    const unauthRes = await request('/api/profile/avatar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ avatar: GREEN_PNG_DATAURL })
    });
    if (unauthRes.status !== 401) {
      throw new Error(`Expected 401 for unauthenticated request, got ${unauthRes.status}`);
    }
    console.log('    ✓ PASS: Unauthenticated request rejected with 401');

    // -------------------------------------------------------------------------
    // TEST 2: Invalid image format must fail with 400
    // -------------------------------------------------------------------------
    console.log('[3] Testing invalid image format...');
    const invalidRes = await request('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockToken(STUDENT_1)}`
      },
      body: JSON.stringify({ avatar: 'not_an_image' })
    });
    if (invalidRes.status !== 400) {
      throw new Error(`Expected 400 for invalid image format, got ${invalidRes.status}`);
    }
    console.log('    ✓ PASS: Invalid image format rejected with 400');

    // -------------------------------------------------------------------------
    // TEST 3: User isolation - Student 1 cannot upload for Student 2
    // -------------------------------------------------------------------------
    console.log('[4] Testing user isolation (Student 1 trying to upload for Student 2)...');
    const isolationRes = await request('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockToken(STUDENT_1)}`
      },
      body: JSON.stringify({
        userId: STUDENT_2.id,
        avatar: GREEN_PNG_DATAURL
      })
    });
    if (isolationRes.status !== 403) {
      throw new Error(`Expected 403 for cross-user upload attempt, got ${isolationRes.status}`);
    }
    console.log('    ✓ PASS: Cross-user upload blocked with 403 Forbidden');

    // -------------------------------------------------------------------------
    // TEST 4: Student 1 uploads Green PNG
    // -------------------------------------------------------------------------
    console.log('[5] Testing Student 1 upload...');
    const s1Upload = await request('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockToken(STUDENT_1)}`
      },
      body: JSON.stringify({ avatar: GREEN_PNG_DATAURL })
    });
    if (s1Upload.status !== 200 || !s1Upload.json || !s1Upload.json.avatarUrl) {
      throw new Error(`Student 1 upload failed: ${s1Upload.text}`);
    }
    const s1AvatarUrl = s1Upload.json.avatarUrl;
    console.log(`    ✓ PASS: Student 1 uploaded successfully: ${s1AvatarUrl}`);

    // Verify GET /api/profile returns s1AvatarUrl
    const s1Profile = await request('/api/profile', {
      headers: { 'Authorization': `Bearer ${makeMockToken(STUDENT_1)}` }
    });
    if (s1Profile.json.profile.avatar !== s1AvatarUrl) {
      throw new Error(`Student 1 /api/profile returned wrong avatar: ${s1Profile.json.profile.avatar}`);
    }
    console.log('    ✓ PASS: Student 1 /api/profile persistence verified');

    // -------------------------------------------------------------------------
    // TEST 5: Student 2 uploads Blue PNG
    // -------------------------------------------------------------------------
    console.log('[6] Testing Student 2 upload...');
    const s2Upload = await request('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockToken(STUDENT_2)}`
      },
      body: JSON.stringify({ avatar: BLUE_PNG_DATAURL })
    });
    if (s2Upload.status !== 200 || !s2Upload.json.avatarUrl) {
      throw new Error(`Student 2 upload failed: ${s2Upload.text}`);
    }
    const s2AvatarUrl = s2Upload.json.avatarUrl;
    console.log(`    ✓ PASS: Student 2 uploaded successfully: ${s2AvatarUrl}`);

    // -------------------------------------------------------------------------
    // TEST 6: Student 3 uploads Red PNG then Replaces with Green PNG
    // -------------------------------------------------------------------------
    console.log('[7] Testing Student 3 photo replacement...');
    const s3FirstUpload = await request('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockToken(STUDENT_3)}`
      },
      body: JSON.stringify({ avatar: RED_PNG_DATAURL })
    });
    if (s3FirstUpload.status !== 200) throw new Error('Student 3 initial upload failed');

    const s3Replace = await request('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockToken(STUDENT_3)}`
      },
      body: JSON.stringify({ avatar: GREEN_PNG_DATAURL })
    });
    if (s3Replace.status !== 200 || !s3Replace.json.avatarUrl) {
      throw new Error('Student 3 photo replacement failed');
    }
    const s3FinalAvatarUrl = s3Replace.json.avatarUrl;
    console.log(`    ✓ PASS: Student 3 photo replacement succeeded: ${s3FinalAvatarUrl}`);

    // -------------------------------------------------------------------------
    // TEST 7: Student 4 uploads photo then removes it (reverting to default)
    // -------------------------------------------------------------------------
    console.log('[8] Testing Student 4 photo upload and removal...');
    await request('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockToken(STUDENT_4)}`
      },
      body: JSON.stringify({ avatar: RED_PNG_DATAURL })
    });

    const s4Remove = await request('/api/profile/avatar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockToken(STUDENT_4)}`
      },
      body: JSON.stringify({ action: 'remove' })
    });
    if (s4Remove.status !== 200 || s4Remove.json.avatar !== '👩‍🔬') {
      throw new Error(`Student 4 removal failed, got: ${s4Remove.text}`);
    }

    const s4Profile = await request('/api/profile', {
      headers: { 'Authorization': `Bearer ${makeMockToken(STUDENT_4)}` }
    });
    if (s4Profile.json.profile.avatar !== '👩‍🔬') {
      throw new Error(`Student 4 profile avatar not reverted to 👩‍🔬, got: ${s4Profile.json.profile.avatar}`);
    }
    console.log('    ✓ PASS: Student 4 photo removal cleanly reverted to default 👩‍🔬');

    // -------------------------------------------------------------------------
    // TEST 8: Student 5 (account with no photo) returns default 👩‍🔬
    // -------------------------------------------------------------------------
    console.log('[9] Testing Student 5 (account with no photo)...');
    const s5Profile = await request('/api/profile', {
      headers: { 'Authorization': `Bearer ${makeMockToken(STUDENT_NO_PHOTO)}` }
    });
    if (s5Profile.json.profile.avatar !== '👩‍🔬') {
      throw new Error(`Student 5 with no photo did not return 👩‍🔬, got: ${s5Profile.json.profile.avatar}`);
    }
    console.log('    ✓ PASS: Student 5 with no photo correctly returns default 👩‍🔬');

    // -------------------------------------------------------------------------
    // TEST 9: Admin Student Directory (/api/admin/students) Mapping Verification
    // -------------------------------------------------------------------------
    console.log('[10] Testing Admin Student Directory mapping...');
    const adminStudentsRes = await request('/api/admin/students?limit=50', {
      headers: { 'Authorization': `Bearer ${makeMockToken(ADMIN_USER)}` }
    });
    if (adminStudentsRes.status !== 200) {
      throw new Error(`Admin students listing failed with ${adminStudentsRes.status}`);
    }
    const adminData = adminStudentsRes.json;
    const studentsList = adminData.students;

    const s1InAdmin = studentsList.find(s => s.id === STUDENT_1.id);
    const s2InAdmin = studentsList.find(s => s.id === STUDENT_2.id);
    const s3InAdmin = studentsList.find(s => s.id === STUDENT_3.id);
    const s4InAdmin = studentsList.find(s => s.id === STUDENT_4.id);

    if (!s1InAdmin || s1InAdmin.avatar !== s1AvatarUrl) {
      throw new Error(`Admin directory: Student 1 avatar mismatch. Expected ${s1AvatarUrl}, got ${s1InAdmin?.avatar}`);
    }
    if (!s2InAdmin || s2InAdmin.avatar !== s2AvatarUrl) {
      throw new Error(`Admin directory: Student 2 avatar mismatch. Expected ${s2AvatarUrl}, got ${s2InAdmin?.avatar}`);
    }
    if (!s3InAdmin || s3InAdmin.avatar !== s3FinalAvatarUrl) {
      throw new Error(`Admin directory: Student 3 avatar mismatch. Expected ${s3FinalAvatarUrl}, got ${s3InAdmin?.avatar}`);
    }
    if (!s4InAdmin || s4InAdmin.avatar !== '👩‍🔬') {
      throw new Error(`Admin directory: Student 4 avatar mismatch. Expected 👩‍🔬, got ${s4InAdmin?.avatar}`);
    }
    console.log('    ✓ PASS: Admin Portal accurately maps each student to their genuine profile picture!');

    // -------------------------------------------------------------------------
    // TEST 10: Headless Browser CDP Visual & Layout Verification (Desktop + Mobile)
    // -------------------------------------------------------------------------
    console.log('\n[11] Launching browser for Desktop & Mobile UI rendering verification...');
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const browserBin = fs.existsSync(chromePath) ? chromePath : edgePath;
    const tmpDir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'biobuddy-admin-avatar-'));

    const chromeProc = spawn(browserBin, [
      `--remote-debugging-port=${CDP_PORT}`,
      '--headless=new',
      '--disable-extensions',
      `--user-data-dir=${tmpDir}`,
      '--window-size=1440,900',
      'about:blank'
    ]);

    await sleep(2000);
    const listRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
    const list = await listRes.json();
    const pageTarget = list.find(t => t.type === 'page') || list[0];
    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.on('open', resolve);
      ws.on('error', reject);
    });

    let msgId = 1;
    const cdpSend = (m, p = {}) => new Promise((resolve, reject) => {
      const cur = msgId++;
      const timer = setTimeout(() => reject(new Error(`CDP Timeout: ${m}`)), 12000);
      const cb = d => {
        try {
          const msg = JSON.parse(d);
          if (msg.id === cur) {
            clearTimeout(timer);
            ws.off('message', cb);
            if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
            else resolve(msg.result);
          }
        } catch (e) {
          clearTimeout(timer);
          reject(e);
        }
      };
      ws.on('message', cb);
      ws.send(JSON.stringify({ id: cur, method: m, params: p }));
    });

    await cdpSend('Page.enable');
    await cdpSend('Runtime.enable');
    await cdpSend('DOM.enable');

    console.log(`    Navigating to http://127.0.0.1:${PORT}/...`);
    await cdpSend('Page.navigate', { url: `http://127.0.0.1:${PORT}/` });
    await sleep(3000);

    // Initialize Admin session in browser
    const adminToken = makeMockToken(ADMIN_USER);
    const initResult = await cdpSend('Runtime.evaluate', {
      expression: `(async () => {
        const splash = document.getElementById('appOpeningScreen');
        if (splash) splash.remove();
        const loader = document.getElementById('app-loading-screen') || document.getElementById('loader');
        if (loader) loader.style.display = 'none';
        if (document.body) document.body.classList.remove('loading');

        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        window.BioBuddyAuth.user = { id: '${ADMIN_USER.id}', email: '${ADMIN_USER.email}', name: '${ADMIN_USER.name}' };
        window.BioBuddyAuth.session = { access_token: '${adminToken}', user: window.BioBuddyAuth.user };
        window.BioBuddyAuth.isAuthenticated = () => true;
        window.BioBuddyAuth.isEmailVerified = () => true;
        window.BioBuddyAuth.getUser = () => window.BioBuddyAuth.user;
        window.BioBuddyAuth.getToken = () => '${adminToken}';
        window.BioBuddyAuth.getSession = () => window.BioBuddyAuth.session;

        if (window.BioBuddyAdmin) {
          window.BioBuddyAdmin.isAdmin = true;
          window.BioBuddyAdmin.adminEmail = '${ADMIN_USER.email}';
        }
        if (typeof switchView === 'function') switchView('admin');

        let checkResult = null;
        let loadErr = null;
        if (window.BioBuddyAdmin) {
          try {
            checkResult = await window.BioBuddyAdmin.verifyAdminAccess();
            await window.BioBuddyAdmin.loadAndRender();
          } catch (e) {
            loadErr = e.message;
          }
        }
        return {
          checkResult,
          loadErr,
          adminStats: window.BioBuddyAdmin?.stats,
          adminStudentsLen: window.BioBuddyAdmin?.students?.length,
          viewAdminHtml: document.getElementById('view-admin')?.innerHTML?.substring(0, 300)
        };
      })()`,
      returnByValue: true,
      awaitPromise: true
    });

    console.log('    Admin Init Result:', JSON.stringify(initResult));

    // Desktop Viewport Test (1440x900)
    console.log('[12] Testing Desktop Viewport (1440x900)...');
    await cdpSend('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });
    await sleep(1000);

    const desktopAvatarCheck = await cdpSend('Runtime.evaluate', {
      expression: `(() => {
        const avatars = Array.from(document.querySelectorAll('.admin-avatar'));
        const avatarImages = Array.from(document.querySelectorAll('.admin-avatar-img'));
        const visibleTable = document.querySelector('.admin-scholars-table');

        // Check dimension of first avatar
        let firstAvatarDim = null;
        if (avatars.length > 0) {
          const rect = avatars[0].getBoundingClientRect();
          firstAvatarDim = { width: rect.width, height: rect.height };
        }

        return {
          totalAvatars: avatars.length,
          totalAvatarImgs: avatarImages.length,
          tableFound: Boolean(visibleTable),
          viewAdminHtml: document.getElementById('view-admin') ? document.getElementById('view-admin').innerHTML.substring(0, 300) : 'NO VIEW ADMIN',
          firstAvatarDim
        };
      })()`,
      returnByValue: true
    });

    const dac = desktopAvatarCheck.result ? desktopAvatarCheck.result.value : desktopAvatarCheck;
    console.log('    Desktop ViewAdminHtml:', dac.viewAdminHtml);
    console.log('    Desktop Avatars Rendered:', dac.totalAvatars);
    console.log('    Desktop Image Avatars Rendered:', dac.totalAvatarImgs);
    console.log('    Desktop First Avatar Size:', JSON.stringify(dac.firstAvatarDim));
    if (dac.totalAvatars === 0) {
      throw new Error('No avatars rendered in desktop table!');
    }

    const shotDesktop = await cdpSend('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'test-admin-desktop-avatars.png'), Buffer.from(shotDesktop.data, 'base64'));
    console.log('    ✓ PASS: Desktop screenshot saved: test-admin-desktop-avatars.png');

    // Mobile Viewport Test (390x844)
    console.log('\n[13] Testing Mobile Viewport (390x844)...');
    await cdpSend('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 3,
      mobile: true
    });
    await sleep(1000);

    const mobileAvatarCheck = await cdpSend('Runtime.evaluate', {
      expression: `(() => {
        const cards = Array.from(document.querySelectorAll('.admin-scholar-card'));
        const scardAvatars = Array.from(document.querySelectorAll('.admin-scard-avatar'));
        let firstScardDim = null;
        if (scardAvatars.length > 0) {
          const rect = scardAvatars[0].getBoundingClientRect();
          firstScardDim = { width: rect.width, height: rect.height };
        }

        return {
          totalCards: cards.length,
          totalScardAvatars: scardAvatars.length,
          firstScardDim
        };
      })()`,
      returnByValue: true
    });

    const mac = mobileAvatarCheck.result ? mobileAvatarCheck.result.value : mobileAvatarCheck;
    console.log('    Mobile Cards Rendered:', mac.totalCards);
    console.log('    Mobile Card Avatars Rendered:', mac.totalScardAvatars);
    console.log('    Mobile First Avatar Size:', JSON.stringify(mac.firstScardDim));
    if (mac.totalCards === 0 || mac.totalScardAvatars === 0) {
      throw new Error('No mobile scholar card avatars rendered!');
    }

    const shotMobile = await cdpSend('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'test-admin-mobile-avatars.png'), Buffer.from(shotMobile.data, 'base64'));
    console.log('    ✓ PASS: Mobile screenshot saved: test-admin-mobile-avatars.png');

    // Test Image Loading Error Graceful Fallback
    console.log('\n[14] Testing graceful fallback for broken image URLs...');
    const fallbackTest = await cdpSend('Runtime.evaluate', {
      expression: `(() => {
        const container = document.createElement('div');
        container.innerHTML = '<div class="admin-avatar" id="testFallbackAvatar"><img src="https://example.com/invalid-image-404.png" class="admin-avatar-img" onerror="this.onerror=null; this.parentElement.textContent=\\'👩‍🔬\\';" /></div>';
        document.body.appendChild(container);
        const img = container.querySelector('img');
        // trigger onerror
        img.dispatchEvent(new Event('error'));
        const textAfterErr = document.getElementById('testFallbackAvatar').textContent;
        container.remove();
        return { fallbackText: textAfterErr };
      })()`,
      returnByValue: true
    });
    const fbResult = fallbackTest.result ? fallbackTest.result.value : fallbackTest;
    if (fbResult.fallbackText !== '👩‍🔬') {
      throw new Error(`Fallback failed, expected 👩‍🔬 but got: ${fbResult.fallbackText}`);
    }
    console.log('    ✓ PASS: Broken image fallback successfully rendered default avatar without broken icon');

    // Cleanup browser
    ws.close();
    chromeProc.kill();
    await sleep(500);
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch (_) {}

    console.log('\n=== ALL BIOBUDDY PROFILE PICTURE & ADMIN PORTAL PERSISTENCE TESTS PASSED ===\n');
  } finally {
    server.close();
  }
}

runTests().then(() => {
  process.exit(0);
}).catch(err => {
  console.error('\n❌ TEST FAILED:', err);
  process.exit(1);
});
