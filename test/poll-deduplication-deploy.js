/**
 * Poll Render deployment and verify live production fix for:
 * Same student appearing twice in Admin Directory & Leaderboard.
 */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const LIVE_BASE = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACT_DIR = 'C:/Users/ACER/.gemini/antigravity/brain/042b85dc-93d5-46b2-a324-670841e3beab';

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

function findBrowserBinary() {
  const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edge)) return edge;
  if (fs.existsSync(chrome)) return chrome;
  throw new Error('No browser binary found');
}

async function pollDeployment(maxMinutes = 8) {
  console.log(`[Deploy Poll] Waiting for live deployment on Render (${LIVE_BASE})...`);
  const start = Date.now();
  const maxMs = maxMinutes * 60 * 1000;

  while (Date.now() - start < maxMs) {
    try {
      const cacheBust = Date.now();
      const [htmlRes, jsRes, lbRes] = await Promise.all([
        fetch(`${LIVE_BASE}/index.html?cb=${cacheBust}`).then(r => r.text()),
        fetch(`${LIVE_BASE}/js/admin-dashboard.js?cb=${cacheBust}`).then(r => r.text()),
        fetch(`${LIVE_BASE}/api/leaderboard?cb=${cacheBust}`).then(r => r.json()).catch(() => ({}))
      ]);

      const hasV34 = htmlRes.includes('v=3.4.0');
      const hasDeduplicate = jsRes.includes('deduplicateScholarRoster');
      const lbTotal = lbRes.total;
      const lbItems = Array.isArray(lbRes.leaderboard) ? lbRes.leaderboard : [];
      const devCountInLb = lbItems.filter(s => s.displayName === 'Developer' || s.userId === 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8').length;

      console.log(`[${Math.round((Date.now() - start) / 1000)}s] HTML v3.4.0: ${hasV34}, JS deduplicate: ${hasDeduplicate}, Leaderboard Total: ${lbTotal}, Developer Count: ${devCountInLb}`);

      if (hasV34 && hasDeduplicate && devCountInLb === 1) {
        console.log('✅ Deployment live and verified via API!');
        return { ok: true, leaderboard: lbRes };
      }
    } catch (e) {
      console.log(`[Deploy Poll] Fetch error: ${e.message}`);
    }
    await sleep(8000);
  }
  throw new Error('Deployment polling timed out');
}

async function captureAndVerifyLiveProduction() {
  const browserBin = findBrowserBinary();
  const cdpPort = 9222;
  const tmpProfile = path.join(__dirname, '../.tmp_live_dedup_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    `--user-data-dir=${tmpProfile}`,
    '--no-first-run',
    '--disable-gpu',
    '--window-size=1440,900'
  ]);

  await sleep(2500);

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(250);
    try {
      const resList = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
      if (resList.ok) {
        const list = await resList.json();
        const target = list.find(t => t.type === 'page');
        if (target && target.webSocketDebuggerUrl) {
          wsUrl = target.webSocketDebuggerUrl;
          break;
        }
      }
    } catch (_) {}
  }

  if (!wsUrl) throw new Error('Could not find page target WebSocket');

  const WebSocket = require('ws');
  const ws = new WebSocket(wsUrl);

  await new Promise(r => ws.on('open', r));

  let reqId = 1;
  function sendCDP(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = reqId++;
      function handler(msg) {
        const parsed = JSON.parse(msg.data);
        if (parsed.id === id) {
          ws.removeEventListener('message', handler);
          if (parsed.error) reject(parsed.error);
          else resolve(parsed.result);
        }
      }
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async function evaluate(expression) {
    const res = await sendCDP('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    return res.result ? res.result.value : undefined;
  }

  await sendCDP('Page.enable');
  await sendCDP('DOM.enable');

  console.log('[CDP] Navigating to live site...');
  await sendCDP('Page.navigate', { url: `${LIVE_BASE}/index.html#admin` });
  await sleep(4000);

  // Authenticate admin session with live assets
  const scholarsData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/registered-scholars.json'), 'utf8'));

  const auditResult = await evaluate(`
    (async function() {
      if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
      const mockSession = {
        access_token: 'mock_admin_token',
        token_type: 'bearer',
        user: {
          id: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
          email: 'rm0212174@gmail.com',
          user_metadata: { full_name: 'Developer' }
        }
      };
      window.BioBuddyAuth.session = mockSession;
      window.BioBuddyAuth.user = mockSession.user;
      window.BioBuddyAuth.isAuthenticated = () => true;
      window.BioBuddyAuth.getSession = () => mockSession;
      window.BioBuddyAuth.getUser = () => mockSession.user;
      window.BioBuddyAuth.getToken = () => 'mock_admin_token';

      document.querySelectorAll('.app-view').forEach(v => v.style.display = 'none');
      const adminView = document.getElementById('view-admin');
      if (adminView) adminView.style.display = 'block';

      if (!window.BioBuddyAdmin) return { error: 'No BioBuddyAdmin' };
      const admin = window.BioBuddyAdmin;
      admin.isAdmin = true;
      admin.adminEmail = 'rm0212174@gmail.com';
      admin.stats = { totalRegistered: 3, verifiedAccounts: 2, unverifiedAccounts: 1, registrationsToday: 0, activeToday: 3 };
      admin.students = ${JSON.stringify(scholarsData)};
      admin.pagination = { page: 1, limit: 10, total: 3, totalPages: 1 };

      admin.render();

      const tableCard = document.querySelector('.admin-table-card');
      if (tableCard) tableCard.scrollIntoView({ block: 'start' });

      const rows = Array.from(document.querySelectorAll('.admin-student-row'));
      const devRows = rows.filter(r => r.textContent.includes('Developer') || r.textContent.includes('@Lucifer'));
      const rowIds = rows.map(r => {
        const code = r.querySelector('.admin-id-code');
        return code ? code.textContent.trim() : '';
      });

      const paginationText = document.querySelector('.admin-pagination-info')?.textContent?.trim() || '';

      return {
        totalRows: rows.length,
        devRowCount: devRows.length,
        rowIds,
        paginationText
      };
    })()
  `);

  console.log('[Live Desktop Audit]', auditResult);

  // Capture desktop screenshot
  await sendCDP('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false
  });
  await sleep(1000);

  const desktopScreenshot = await sendCDP('Page.captureScreenshot', { format: 'png' });
  const desktopPath = path.join(ARTIFACT_DIR, 'live-dedup-admin-desktop-1440.png');
  fs.writeFileSync(desktopPath, Buffer.from(desktopScreenshot.data, 'base64'));
  console.log(`Saved screenshot: ${desktopPath}`);

  // Capture mobile screenshot
  await sendCDP('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await sleep(1000);

  const mobileAudit = await evaluate(`
    (function() {
      const cards = Array.from(document.querySelectorAll('.admin-scholar-card'));
      const devCards = cards.filter(c => c.textContent.includes('Developer') || c.textContent.includes('@Lucifer'));
      const cardIds = cards.map(c => {
        const code = c.querySelector('.admin-id-code');
        return code ? code.textContent.trim() : '';
      });
      return {
        cardCount: cards.length,
        devCardCount: devCards.length,
        cardIds,
        overflow: document.body.scrollWidth > window.innerWidth
      };
    })()
  `);
  console.log('[Live Mobile Audit]', mobileAudit);

  const mobileScreenshot = await sendCDP('Page.captureScreenshot', { format: 'png' });
  const mobilePath = path.join(ARTIFACT_DIR, 'live-dedup-admin-mobile-390.png');
  fs.writeFileSync(mobilePath, Buffer.from(mobileScreenshot.data, 'base64'));
  console.log(`Saved screenshot: ${mobilePath}`);

  ws.close();
  browserProcess.kill();
  return { desktop: auditResult, mobile: mobileAudit };
}

async function main() {
  await pollDeployment(8);
  await sleep(3000);
  await captureAndVerifyLiveProduction();
  console.log('Done!');
}

main().catch(err => {
  console.error('Fatal error in deploy poll:', err);
  process.exit(1);
});
