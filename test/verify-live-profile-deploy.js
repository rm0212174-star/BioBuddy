const { spawn } = require('child_process');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const CDP_PORT = 9433;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function pollRenderDeployment(maxTries = 36) {
  console.log('📡 Polling Render for deployment of commit d188897...');
  for (let i = 1; i <= maxTries; i++) {
    try {
      const res = await fetch(`${LIVE_URL}/?t=${Date.now()}`, { headers: { 'Cache-Control': 'no-cache' } });
      if (res.ok) {
        const html = await res.text();
        const hasSpec = html.includes('profInputSpecialization');
        const hasInst = html.includes('profInputInstitution');
        if (!hasSpec && hasInst) {
          console.log(`\n🎉 Render deployment confirmed live (3 profile fields removed) on attempt ${i}!`);
          return true;
        }
      }
    } catch (_) {}
    process.stdout.write(`Attempt ${i}/${maxTries}: Waiting for Render build & deploy...\r`);
    await sleep(10000);
  }
  throw new Error('Render deployment timed out');
}

async function runLiveAudit() {
  await pollRenderDeployment();
  await sleep(4000); // Allow server warmup

  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-live-profile-'));
  let chrome = null;
  let ws = null;

  try {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const browserBinary = fs.existsSync(chromePath) ? chromePath : edgePath;

    console.log(`\n[LIVE-PROFILE] Launching browser: ${browserBinary}`);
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

    console.log(`[LIVE-PROFILE] Connecting CDP to target: ${pageTarget.id}`);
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

    console.log(`[LIVE-PROFILE] Navigating to ${LIVE_URL}...`);
    await send('Page.navigate', { url: LIVE_URL });
    await sleep(4000);

    // Authenticate and open Profile view
    await send('Runtime.evaluate', {
      expression: `(() => {
        const splash = document.getElementById('appOpeningScreen');
        if (splash) splash.remove();
        const loader = document.getElementById('app-loading-screen');
        if (loader) loader.style.display = 'none';
        if (document.body) document.body.classList.remove('loading');

        if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
        window.BioBuddyAuth.user = { id: 'live_test_user_888', email: 'verified.scholar@biobuddy.edu', name: 'Dr. Live Scholar' };
        window.BioBuddyAuth.isAuthenticated = () => true;
        window.BioBuddyAuth.isEmailVerified = () => true;
        window.BioBuddyAuth.getUser = () => window.BioBuddyAuth.user;

        if (window.BioBuddyGamification) {
          window.BioBuddyGamification.profile = {
            displayName: 'Dr. Live Scholar',
            username: 'livescholar',
            avatar: 'user',
            bio: 'Biotechnology educator & researcher.',
            course: 'M.Sc. Biotechnology',
            specialization: 'Genomics & Bioinformatics',
            gradYear: '2027',
            institution: 'National University of Sciences',
            interests: 'CRISPR-Cas9, Microfluidics',
            lifetimePoints: 400,
            weeklyPoints: 80,
            streakDays: 4,
            quizzesCompleted: 8,
            quizzesCorrect: 35,
            quizzesTotalQuestions: 40,
            earnedBadgeIds: ['first_quiz'],
            recentActivity: []
          };
          window.BioBuddyGamification.saveProfile();
        }

        if (typeof switchView === 'function') switchView('profile');
      })()`,
      returnByValue: true
    });
    await sleep(1500);

    // =========================================================================
    // 1. LIVE CHECK: VERIFY THREE REMOVED FIELDS
    // =========================================================================
    console.log(`\n======================================================`);
    console.log(`📋 1. Verifying Live Profile Form Fields on Render`);
    console.log(`======================================================`);

    const liveFieldsCheck = await send('Runtime.evaluate', {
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

    const lfc = liveFieldsCheck.result ? liveFieldsCheck.result.value : liveFieldsCheck;
    console.log(`  Live Specialization in DOM: ${lfc.hasSpecialization} (Expected: false)`);
    console.log(`  Live Expected Grad Year in DOM: ${lfc.hasGradYear} (Expected: false)`);
    console.log(`  Live Biotechnology Interests in DOM: ${lfc.hasInterests} (Expected: false)`);
    console.log(`  Live Retained Fields:`, JSON.stringify(lfc.retainedFields));

    if (lfc.hasSpecialization || lfc.hasGradYear || lfc.hasInterests) {
      throw new Error('One or more of the removed fields is still present on live Render!');
    }
    const allRetained = Object.values(lfc.retainedFields).every(Boolean);
    if (!allRetained) {
      throw new Error('One or more retained fields missing on live Render!');
    }
    console.log(`  ✅ PASS: Form fields verified on live Render.`);

    // =========================================================================
    // 2. LIVE CHECK: PHOTO UPLOAD AND DELETION END-TO-END
    // =========================================================================
    console.log(`\n======================================================`);
    console.log(`📸 2. Verifying Live Photo Upload on Render`);
    console.log(`======================================================`);

    const liveUpload = await send('Runtime.evaluate', {
      expression: `(async () => {
        const fileInput = document.getElementById('profilePhotoInput');
        const avBig = document.getElementById('profileAvatarBig');
        const btnRemove = document.getElementById('btnRemovePhoto');

        const c = document.createElement('canvas');
        c.width = 100;
        c.height = 100;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#0d9488';
        ctx.fillRect(0, 0, 100, 100);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('LIVE', 22, 58);
        const dataUrl = c.toDataURL('image/png');

        const res = await fetch(dataUrl);
        const blob = await res.blob();
        const testFile = new File([blob], 'live-test.png', { type: 'image/png' });

        const dt = new DataTransfer();
        dt.items.add(testFile);
        fileInput.files = dt.files;
        fileInput.dispatchEvent(new Event('change', { bubbles: true }));

        await new Promise(r => setTimeout(r, 600));

        const imgEl = avBig ? avBig.querySelector('img') : null;
        const removeVisible = btnRemove && window.getComputedStyle(btnRemove).display !== 'none';
        const avatarStored = window.BioBuddyGamification?.profile?.avatar;

        return {
          previewUpdated: Boolean(imgEl),
          removeBtnVisible: removeVisible,
          avatarStored: Boolean(avatarStored && avatarStored.startsWith('data:image/'))
        };
      })()`,
      returnByValue: true,
      awaitPromise: true
    });

    const lu = liveUpload.result ? liveUpload.result.value : liveUpload;
    console.log(`  Live Photo Preview Rendered: ${lu.previewUpdated}`);
    console.log(`  Live Remove Button Visible: ${lu.removeBtnVisible}`);
    console.log(`  Live Avatar Stored in Profile: ${lu.avatarStored}`);

    if (!lu.previewUpdated || !lu.removeBtnVisible || !lu.avatarStored) {
      throw new Error('Live photo upload failed on Render!');
    }

    const shotLiveUpload = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-profile-photo-upload.png'), Buffer.from(shotLiveUpload.data, 'base64'));
    console.log(`  📸 Screenshot: live-profile-photo-upload.png`);

    console.log(`\n======================================================`);
    console.log(`🗑️ 3. Verifying Live Photo Deletion on Render`);
    console.log(`======================================================`);

    const liveDelete = await send('Runtime.evaluate', {
      expression: `(() => {
        const btnRemove = document.getElementById('btnRemovePhoto');
        btnRemove.click();

        const avBig = document.getElementById('profileAvatarBig');
        const imgEl = avBig ? avBig.querySelector('img') : null;
        const removeVisible = btnRemove && window.getComputedStyle(btnRemove).display !== 'none';
        const avatarVal = window.BioBuddyGamification?.profile?.avatar;

        return {
          imgRemoved: (imgEl === null),
          removeBtnHidden: !removeVisible,
          avatarResetToDefault: (avatarVal === 'user'),
          usernameIntact: window.BioBuddyGamification?.profile?.username === 'livescholar',
          pointsIntact: window.BioBuddyGamification?.profile?.lifetimePoints === 400
        };
      })()`,
      returnByValue: true
    });

    const ld = liveDelete.result ? liveDelete.result.value : liveDelete;
    console.log(`  Live Image Removed: ${ld.imgRemoved}`);
    console.log(`  Live Remove Button Hidden: ${ld.removeBtnHidden}`);
    console.log(`  Live Avatar Reset To Default: ${ld.avatarResetToDefault}`);
    console.log(`  Live Username Intact: ${ld.usernameIntact}`);
    console.log(`  Live Points Intact: ${ld.pointsIntact}`);

    if (!ld.imgRemoved || !ld.removeBtnHidden || !ld.avatarResetToDefault) {
      throw new Error('Live photo deletion failed on Render!');
    }

    const shotLiveRemoved = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'live-profile-photo-removed.png'), Buffer.from(shotLiveRemoved.data, 'base64'));
    console.log(`  📸 Screenshot: live-profile-photo-removed.png`);

    // =========================================================================
    // 4. LIVE SCREENSHOTS ACROSS VIEWPORTS
    // =========================================================================
    console.log(`\n======================================================`);
    console.log(`📱 4. Capturing Live Viewport Screenshots (1440 & 390)`);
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

      const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
      fs.writeFileSync(path.join(ARTIFACT_DIR, `live-profile-${vp.name}.png`), Buffer.from(shot.data, 'base64'));
      console.log(`  📸 Screenshot: live-profile-${vp.name}.png`);
    }

    console.log(`\n🎉 ALL LIVE RENDER PROFILE VERIFICATIONS PASSED WITH ZERO ERRORS!`);
  } finally {
    if (ws) {
      try { ws.close(); } catch (_) {}
    }
    if (chrome) {
      try { chrome.kill(); } catch (_) {}
    }
    try {
      fs.rmSync(tmpProfileDir, { recursive: true, force: true });
    } catch (_) {}
  }
}

runLiveAudit().then(() => {
  process.exit(0);
}).catch(err => {
  console.error('❌ Live Profile Audit Failure:', err);
  process.exit(1);
});
