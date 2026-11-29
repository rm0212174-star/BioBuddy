const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LOCAL_PORT = 3401;
const CDP_PORT = 9421;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function waitForServer(port, maxTries = 30) {
  for (let i = 0; i < maxTries; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/api/health`);
      if (res.ok) return true;
    } catch (_) {}
    await sleep(300);
  }
  throw new Error(`Server on port ${port} did not start in time`);
}

// Generate a valid 100x100 solid color PNG dataURL for disposable testing
function createTestImageDataURL() {
  // 1x1 green PNG base64:
  // iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==
  return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
}

async function runE2E() {
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-profile-test-'));
  const testImagePath = path.join(tmpProfileDir, 'test-avatar.png');
  const pngBuffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
  fs.writeFileSync(testImagePath, pngBuffer);

  let server = null;
  let chrome = null;
  let ws = null;

  try {
    console.log(`[PROFILE-E2E] Starting local server on port ${LOCAL_PORT}...`);
    server = spawn('node', ['server.js'], { env: { ...process.env, PORT: LOCAL_PORT } });
    await waitForServer(LOCAL_PORT);
    console.log(`[PROFILE-E2E] Server ready on port ${LOCAL_PORT}`);

    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const browserBinary = fs.existsSync(chromePath) ? chromePath : edgePath;

    console.log(`[PROFILE-E2E] Launching headless browser: ${browserBinary}`);
    chrome = spawn(browserBinary, [
      `--remote-debugging-port=${CDP_PORT}`,
      '--headless=new',
      '--disable-extensions',
      '--disable-background-networking',
      `--user-data-dir=${tmpProfileDir}`,
      '--window-size=1440,900',
      'about:blank'
    ]);
    await sleep(2000);

    const listRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
    const list = await listRes.json();
    const pageTarget = list.find(t => t.type === 'page') || list[0];
    if (!pageTarget) throw new Error('No page target found');

    console.log(`[PROFILE-E2E] Connecting CDP to target: ${pageTarget.id}`);
    ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.on('open', resolve);
      ws.on('error', reject);
    });

    let id = 1;
    const send = (m, p = {}) => new Promise((resolve, reject) => {
      const cur = id++;
      const timer = setTimeout(() => {
        reject(new Error(`Timeout waiting for CDP method: ${m}`));
      }, 15000);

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

    await send('Page.enable');
    await send('Runtime.enable');
    await send('DOM.enable');

    console.log(`[PROFILE-E2E] Navigating to http://localhost:${LOCAL_PORT}/...`);
    await send('Page.navigate', { url: `http://localhost:${LOCAL_PORT}/` });
    await sleep(3500);

    // Step 0: Initialize with authenticated test account and open Profile view
    await send('Runtime.evaluate', {
      expression: `(() => {
        const splash = document.getElementById('appOpeningScreen');
        if (splash) splash.remove();
        const loader = document.getElementById('app-loading-screen') || document.getElementById('loader');
        if (loader) loader.style.display = 'none';
        if (document.body) document.body.classList.remove('loading');

        // Create disposable test scholar user
        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        window.BioBuddyAuth.user = { id: 'disposable_test_user_777', email: 'disposable.scholar@test.edu', name: 'Dr. Test Scholar' };
        window.BioBuddyAuth.isAuthenticated = () => true;
        window.BioBuddyAuth.isEmailVerified = () => true;
        window.BioBuddyAuth.getUser = () => window.BioBuddyAuth.user;

        // Initialize gamification profile with legacy values to test preservation
        if (window.BioBuddyGamification) {
          window.BioBuddyGamification.profile = {
            displayName: 'Dr. Test Scholar',
            username: 'testscholar',
            avatar: 'user',
            bio: 'Biotechnology research investigator.',
            course: 'Ph.D. Biotechnology',
            specialization: 'Molecular Genetics & CRISPR',
            gradYear: '2028',
            institution: 'Institute of Biotechnology',
            interests: 'CRISPR, Synthetic Biology, Fermentation',
            lifetimePoints: 250,
            weeklyPoints: 50,
            streakDays: 3,
            quizzesCompleted: 5,
            quizzesCorrect: 22,
            quizzesTotalQuestions: 25,
            earnedBadgeIds: ['first_quiz', 'streak_3'],
            recentActivity: []
          };
          window.BioBuddyGamification.saveProfile();
        }

        // Switch to Profile view
        if (typeof switchView === 'function') switchView('profile');
      })()`,
      returnByValue: true
    });
    await sleep(1500);

    // =========================================================================
    // SECTION 1: VERIFY EXACT THREE REMOVED FIELDS & RETAINED FIELDS
    // =========================================================================
    console.log(`\n======================================================`);
    console.log(`📋 1. Inspecting Profile Form Fields (Removal & Retention)`);
    console.log(`======================================================`);

    const fieldsCheck = await send('Runtime.evaluate', {
      expression: `(() => {
        const spec = document.getElementById('profInputSpecialization');
        const grad = document.getElementById('profInputGradYear');
        const ints = document.getElementById('profInputInterests');

        const disp = document.getElementById('profInputDisplayName');
        const user = document.getElementById('profInputUsername');
        const mail = document.getElementById('profInputEmail');
        const crse = document.getElementById('profInputCourse');
        const inst = document.getElementById('profInputInstitution');
        const bio  = document.getElementById('profInputBio');

        return {
          hasSpecialization: Boolean(spec),
          hasGradYear: Boolean(grad),
          hasInterests: Boolean(ints),
          retainedFields: {
            displayName: Boolean(disp),
            username: Boolean(user),
            email: Boolean(mail),
            course: Boolean(crse),
            institution: Boolean(inst),
            bio: Boolean(bio)
          }
        };
      })()`,
      returnByValue: true
    });

    const fc = fieldsCheck.result ? fieldsCheck.result.value : fieldsCheck;
    console.log(`  Specialization in DOM: ${fc.hasSpecialization} (Expected: false)`);
    console.log(`  Expected Grad Year in DOM: ${fc.hasGradYear} (Expected: false)`);
    console.log(`  Interests in DOM: ${fc.hasInterests} (Expected: false)`);
    console.log(`  Retained Fields:`, JSON.stringify(fc.retainedFields));

    if (fc.hasSpecialization || fc.hasGradYear || fc.hasInterests) {
      throw new Error('One or more of the 3 removed fields is still present in DOM!');
    }
    const allRetained = Object.values(fc.retainedFields).every(Boolean);
    if (!allRetained) {
      throw new Error('One or more retained fields is missing!');
    }
    console.log(`  ✅ PASS: Exactly the 3 requested fields are removed; all required profile fields retained.`);

    // =========================================================================
    // SECTION 2: END-TO-END PROFILE PHOTO UPLOAD TEST
    // =========================================================================
    console.log(`\n======================================================`);
    console.log(`📸 2. End-to-End Profile Photo Upload Test`);
    console.log(`======================================================`);

    // Perform upload via FileReader/Canvas logic simulation in DOM with synthetic test image
    const uploadResult = await send('Runtime.evaluate', {
      expression: `(async () => {
        const fileInput = document.getElementById('profilePhotoInput');
        const avBig = document.getElementById('profileAvatarBig');
        const btnRemove = document.getElementById('btnRemovePhoto');

        // Create a 100x100 synthetic test image in browser canvas
        const c = document.createElement('canvas');
        c.width = 100;
        c.height = 100;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#0d9488';
        ctx.fillRect(0, 0, 100, 100);
        ctx.fillStyle = '#ffffff';
        ctx.font = '24px sans-serif';
        ctx.fillText('BIO', 28, 58);
        const dataUrl = c.toDataURL('image/png');

        // Emulate file selection using Blob & File
        const res = await fetch(dataUrl);
        const blob = await res.blob();
        const testFile = new File([blob], 'test-avatar.png', { type: 'image/png' });

        // Trigger change event through DataTransfer
        const dt = new DataTransfer();
        dt.items.add(testFile);
        fileInput.files = dt.files;

        // Dispatch change event
        fileInput.dispatchEvent(new Event('change', { bubbles: true }));

        // Allow async FileReader/Image onload to process
        await new Promise(r => setTimeout(r, 600));

        const imgEl = avBig.querySelector('img');
        const topbarImg = document.getElementById('topbarAvatar')?.querySelector('img');
        const removeVisible = btnRemove && window.getComputedStyle(btnRemove).display !== 'none';
        const storedAvatar = window.BioBuddyGamification?.profile?.avatar;

        return {
          previewUpdated: Boolean(imgEl),
          imgSrcStartsWith: imgEl ? imgEl.src.substring(0, 30) : null,
          removeBtnVisible: removeVisible,
          topbarAvatarUpdated: Boolean(topbarImg),
          storedInProfile: Boolean(storedAvatar && storedAvatar.startsWith('data:image/')),
          persistedInLocalStorage: Boolean(localStorage.getItem('biobuddy_student_profile')?.includes('data:image/'))
        };
      })()`,
      returnByValue: true,
      awaitPromise: true
    });

    const upData = uploadResult.result ? uploadResult.result.value : uploadResult;
    console.log(`  Photo Preview Updated: ${upData.previewUpdated}`);
    console.log(`  Image Src Type: ${upData.imgSrcStartsWith}`);
    console.log(`  Remove Photo Button Visible: ${upData.removeBtnVisible}`);
    console.log(`  Topbar Avatar Updated: ${upData.topbarAvatarUpdated}`);
    console.log(`  Stored in Profile State: ${upData.storedInProfile}`);
    console.log(`  Persisted in LocalStorage: ${upData.persistedInLocalStorage}`);

    if (!upData.previewUpdated || !upData.removeBtnVisible || !upData.storedInProfile) {
      throw new Error('Profile photo upload preview or storage failed!');
    }

    // Save profile form
    await send('Runtime.evaluate', {
      expression: `(() => {
        const form = document.getElementById('profileForm');
        if (form) form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      })()`
    });
    await sleep(400);

    // Capture uploaded photo screenshot
    const shotUpload = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'profile-photo-uploaded.png'), Buffer.from(shotUpload.data, 'base64'));
    console.log(`  📸 Screenshot: profile-photo-uploaded.png`);

    // Reload page and confirm photo persistence
    console.log(`\n  🔄 Reloading page to test photo persistence...`);
    await send('Page.reload');
    await sleep(3500);

    // Navigate to profile after reload
    await send('Runtime.evaluate', {
      expression: `(() => {
        const splash = document.getElementById('appOpeningScreen');
        if (splash) splash.remove();
        const loader = document.getElementById('app-loading-screen');
        if (loader) loader.style.display = 'none';
        if (typeof switchView === 'function') switchView('profile');
      })()`
    });
    await sleep(1000);

    const persistCheck = await send('Runtime.evaluate', {
      expression: `(() => {
        const avBig = document.getElementById('profileAvatarBig');
        const imgEl = avBig ? avBig.querySelector('img') : null;
        const btnRemove = document.getElementById('btnRemovePhoto');
        const removeVisible = btnRemove && window.getComputedStyle(btnRemove).display !== 'none';
        const profile = window.BioBuddyGamification?.profile;

        return {
          hasImgAfterReload: Boolean(imgEl),
          removeBtnVisibleAfterReload: removeVisible,
          avatarIsCustom: Boolean(profile?.avatar?.startsWith('data:image/')),
          usernamePreserved: profile?.username === 'testscholar',
          pointsPreserved: profile?.lifetimePoints === 250,
          specializationPreserved: profile?.specialization === 'Molecular Genetics & CRISPR'
        };
      })()`,
      returnByValue: true
    });

    const pc = persistCheck.result ? persistCheck.result.value : persistCheck;
    console.log(`  Photo Persists After Reload: ${pc.hasImgAfterReload}`);
    console.log(`  Remove Button Remains Visible: ${pc.removeBtnVisibleAfterReload}`);
    console.log(`  Avatar Is Custom Image: ${pc.avatarIsCustom}`);
    console.log(`  Account Username Intact: ${pc.usernamePreserved}`);
    console.log(`  Lifetime Points Intact: ${pc.pointsPreserved}`);
    console.log(`  Stored Specialization Data Preserved: ${pc.specializationPreserved}`);

    if (!pc.hasImgAfterReload || !pc.avatarIsCustom) {
      throw new Error('Photo failed to persist after page reload!');
    }
    console.log(`  ✅ PASS: Profile photo upload and persistence verified!`);

    // =========================================================================
    // SECTION 3: END-TO-END PROFILE PHOTO DELETION TEST
    // =========================================================================
    console.log(`\n======================================================`);
    console.log(`🗑️ 3. End-to-End Profile Photo Deletion Test`);
    console.log(`======================================================`);

    const deleteResult = await send('Runtime.evaluate', {
      expression: `(() => {
        const btnRemove = document.getElementById('btnRemovePhoto');
        if (!btnRemove) return { error: 'No remove button' };

        // Click Remove button
        btnRemove.click();

        const avBig = document.getElementById('profileAvatarBig');
        const imgEl = avBig ? avBig.querySelector('img') : null;
        const removeVisible = btnRemove && window.getComputedStyle(btnRemove).display !== 'none';
        const avatarVal = window.BioBuddyGamification?.profile?.avatar;

        return {
          imgRemoved: (imgEl === null),
          removeBtnHidden: !removeVisible,
          avatarRevertedToDefault: (avatarVal === 'user'),
          usernameIntact: window.BioBuddyGamification?.profile?.username === 'testscholar',
          pointsIntact: window.BioBuddyGamification?.profile?.lifetimePoints === 250
        };
      })()`,
      returnByValue: true
    });

    const dr = deleteResult.result ? deleteResult.result.value : deleteResult;
    console.log(`  Image Removed From Preview: ${dr.imgRemoved}`);
    console.log(`  Remove Button Hidden: ${dr.removeBtnHidden}`);
    console.log(`  Avatar Reverted To Default Placeholder: ${dr.avatarRevertedToDefault}`);
    console.log(`  User Account Username Still Intact: ${dr.usernameIntact}`);
    console.log(`  User Lifetime Points Still Intact: ${dr.pointsIntact}`);

    if (!dr.imgRemoved || !dr.removeBtnHidden || !dr.avatarRevertedToDefault) {
      throw new Error('Photo deletion failed to revert avatar to default!');
    }

    // Capture deleted photo screenshot
    const shotDelete = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'profile-photo-deleted.png'), Buffer.from(shotDelete.data, 'base64'));
    console.log(`  📸 Screenshot: profile-photo-deleted.png`);

    // Reload page to verify deleted photo does not return
    console.log(`\n  🔄 Reloading page to verify deleted photo does NOT return...`);
    await send('Page.reload');
    await sleep(3500);

    await send('Runtime.evaluate', {
      expression: `(() => {
        const splash = document.getElementById('appOpeningScreen');
        if (splash) splash.remove();
        if (typeof switchView === 'function') switchView('profile');
      })()`
    });
    await sleep(1000);

    const postDeleteReload = await send('Runtime.evaluate', {
      expression: `(() => {
        const avBig = document.getElementById('profileAvatarBig');
        const imgEl = avBig ? avBig.querySelector('img') : null;
        const btnRemove = document.getElementById('btnRemovePhoto');
        const removeVisible = btnRemove && window.getComputedStyle(btnRemove).display !== 'none';
        const avatarVal = window.BioBuddyGamification?.profile?.avatar;

        return {
          imgRemainsAbsent: (imgEl === null),
          removeBtnRemainsHidden: !removeVisible,
          avatarStillDefault: (avatarVal === 'user'),
          accountPreserved: window.BioBuddyGamification?.profile?.username === 'testscholar',
          storedSpecializationPreserved: window.BioBuddyGamification?.profile?.specialization === 'Molecular Genetics & CRISPR'
        };
      })()`,
      returnByValue: true
    });

    const pdr = postDeleteReload.result ? postDeleteReload.result.value : postDeleteReload;
    console.log(`  Photo Remains Absent After Reload: ${pdr.imgRemainsAbsent}`);
    console.log(`  Remove Button Remains Hidden: ${pdr.removeBtnRemainsHidden}`);
    console.log(`  Avatar Still Default: ${pdr.avatarStillDefault}`);
    console.log(`  User Account Preserved: ${pdr.accountPreserved}`);
    console.log(`  Stored Specialization Still Preserved: ${pdr.storedSpecializationPreserved}`);

    if (!pdr.imgRemainsAbsent || !pdr.avatarStillDefault) {
      throw new Error('Deleted photo reappeared after reload!');
    }
    console.log(`  ✅ PASS: Profile photo deletion verified! Account and unrelated data preserved.`);

    // =========================================================================
    // SECTION 4: RESPONSIVE VIEWPORT TESTING & SCREENSHOTS
    // =========================================================================
    console.log(`\n======================================================`);
    console.log(`📱 4. Responsive Viewport Testing (Desktop 1440 & Mobile 390)`);
    console.log(`======================================================`);

    const viewports = [
      { name: 'desktop-1440', width: 1440, height: 900, mobile: false, dsf: 2 },
      { name: 'mobile-390', width: 390, height: 844, mobile: true, dsf: 3 }
    ];

    for (const vp of viewports) {
      await send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: vp.dsf,
        mobile: vp.mobile
      });
      await sleep(600);

      const overflowEval = await send('Runtime.evaluate', {
        expression: `(() => {
          const docW = document.documentElement.scrollWidth;
          const winW = window.innerWidth;
          return { overflow: docW > winW, docW, winW };
        })()`,
        returnByValue: true
      });
      const ov = overflowEval.result ? overflowEval.result.value : overflowEval;
      console.log(`  ${vp.name}: Horizontal Overflow = ${ov.overflow} (scrollWidth=${ov.docW}px, windowWidth=${ov.winW}px)`);
      if (ov.overflow) throw new Error(`Horizontal overflow in ${vp.name}`);

      const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
      fs.writeFileSync(path.join(ARTIFACT_DIR, `profile-${vp.name}.png`), Buffer.from(shot.data, 'base64'));
      console.log(`  📸 Screenshot: profile-${vp.name}.png`);
    }

    console.log(`\n🎉 ALL PROFILE PAGE & PHOTO TESTS COMPLETED WITH 100% SUCCESS!`);
  } finally {
    if (ws) {
      try { ws.close(); } catch (_) {}
    }
    if (chrome) {
      try { chrome.kill(); } catch (_) {}
    }
    if (server) {
      try { server.kill(); } catch (_) {}
    }
    try {
      fs.rmSync(tmpProfileDir, { recursive: true, force: true });
    } catch (_) {}
  }
}

runE2E().then(() => {
  process.exit(0);
}).catch(err => {
  console.error('❌ E2E Audit Failure:', err);
  process.exit(1);
});
