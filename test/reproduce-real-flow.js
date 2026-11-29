const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const WebSocket = require('ws');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const CDP_PORT = 9525;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-repro-'));
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const chrome = spawn(chromePath, [
    `--remote-debugging-port=${CDP_PORT}`,
    '--headless=new',
    '--disable-extensions',
    `--user-data-dir=${tmpProfileDir}`,
    '--window-size=1440,900',
    'about:blank'
  ]);
  await sleep(2500);

  const listRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
  const list = await listRes.json();
  const pageTarget = list.find(t => t.type === 'page') || list[0];

  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.on('open', resolve);
    ws.on('error', reject);
  });

  let id = 1;
  const send = (m, p = {}) => new Promise((resolve, reject) => {
    const cur = id++;
    const timer = setTimeout(() => reject(new Error(`Timeout: ${m}`)), 20000);
    const listener = (msg) => {
      const parsed = JSON.parse(msg);
      if (parsed.id === cur) {
        clearTimeout(timer);
        ws.removeListener('message', listener);
        if (parsed.error) reject(new Error(JSON.stringify(parsed.error)));
        else resolve(parsed.result);
      }
    };
    ws.on('message', listener);
    ws.send(JSON.stringify({ id: cur, method: m, params: p }));
  });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');

  const logs = [];
  const networkErrors = [];

  ws.on('message', (msg) => {
    const parsed = JSON.parse(msg);
    if (parsed.method === 'Runtime.consoleAPICalled') {
      const text = parsed.params.args.map(a => a.value || JSON.stringify(a)).join(' ');
      logs.push(`[${parsed.params.type}] ${text}`);
      console.log(`BROWSER CONSOLE [${parsed.params.type}]:`, text);
    }
    if (parsed.method === 'Network.responseReceived') {
      const { response } = parsed.params;
      if (response.status >= 400) {
        networkErrors.push({ url: response.url, status: response.status, statusText: response.statusText });
        console.log(`HTTP ${response.status} ERROR:`, response.url);
      }
    }
  });

  const evalJs = async (expr) => {
    const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (res.exceptionDetails) {
      throw new Error('Evaluation failed: ' + JSON.stringify(res.exceptionDetails));
    }
    return res.result.value;
  };

  console.log('--- Navigating to live site ---');
  await send('Page.navigate', { url: LIVE_URL });
  await sleep(4000);

  // Check initial state
  const initState = await evalJs(`
    (() => {
      return {
        view: window.getCurrentViewName ? window.getCurrentViewName() : null,
        isAuth: window.BioBuddyAuth ? window.BioBuddyAuth.isAuthenticated() : false,
        isInit: window.BioBuddyAuth ? window.BioBuddyAuth.isInitialized : false,
        hasUser: window.BioBuddyAuth ? Boolean(window.BioBuddyAuth.user) : false,
        localStorageKeys: Object.keys(localStorage)
      };
    })()
  `);
  console.log('Initial page load state:', initState);

  // Now, what happens if the user goes to the login page?
  console.log('\n--- Switching to login view ---');
  await evalJs(`switchView('login')`);
  await sleep(1000);
  console.log('View after switchView("login"):', await evalJs(`window.getCurrentViewName()`));

  // Now let's inspect the Google Sign In button in DOM
  const googleBtnState = await evalJs(`
    (() => {
      const btn = document.getElementById('authGoogleBtn');
      return {
        found: Boolean(btn),
        disabled: btn?.disabled,
        display: btn?.style.display,
        text: btn?.textContent.trim()
      };
    })()
  `);
  console.log('authGoogleBtn state:', googleBtnState);

  // Now let's simulate the OAuth callback that Supabase generates when returning from Google!
  // In Supabase, the OAuth redirect arrives with URL hash:
  // #access_token=...&refresh_token=...&expires_in=3600&token_type=bearer&type=recovery
  console.log('\n--- Simulating OAuth return with hash fragments ---');
  
  // Real student: Rahul Mishra (rm0212174@gmail.com, ID: d4f7f982-0f29-44a5-b440-b4c885fcd8f8)
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({
    iss: 'https://ydcksomyjcgpkytgafzn.supabase.co/auth/v1',
    sub: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
    aud: 'authenticated',
    exp: Math.floor(Date.now() / 1000) + 3600,
    email: 'rm0212174@gmail.com',
    app_metadata: { provider: 'google', providers: ['google'] },
    user_metadata: {
      full_name: 'Rahul Mishra',
      email: 'rm0212174@gmail.com',
      email_verified: true,
      avatar_url: 'https://lh3.googleusercontent.com/a/mock'
    },
    role: 'authenticated'
  })).toString('base64url');
  const mockJwt = `${header}.${payload}.mockSignature`;

  const oauthHash = `#access_token=${mockJwt}&refresh_token=mock_refresh_token_xyz&expires_in=3600&token_type=bearer&type=bearer`;
  
  await send('Page.navigate', { url: `${LIVE_URL}/${oauthHash}` });
  await sleep(4000);

  const afterOAuthState = await evalJs(`
    (() => {
      return {
        view: window.getCurrentViewName ? window.getCurrentViewName() : null,
        hash: window.location.hash,
        isAuth: window.BioBuddyAuth ? window.BioBuddyAuth.isAuthenticated() : false,
        isInit: window.BioBuddyAuth ? window.BioBuddyAuth.isInitialized : false,
        user: window.BioBuddyAuth ? window.BioBuddyAuth.getUser() : null,
        session: window.BioBuddyAuth ? Boolean(window.BioBuddyAuth.getSession()) : false,
        localStorageKeys: Object.keys(localStorage)
      };
    })()
  `);
  console.log('After OAuth return state:', afterOAuthState);

  // Now, test clicking navigation icons!
  console.log('\n--- Testing navigation clicks ---');
  const navTargets = ['equipment', 'diagrams', 'question-bank', 'ask-ai', 'leaderboard', 'profile', 'sequence-lab'];

  for (const t of navTargets) {
    console.log(`\nClicking nav target: "${t}"`);
    const clickResult = await evalJs(`
      (() => {
        const link = document.querySelector(\`.nav-link[data-nav="\${${JSON.stringify(t)}}"]\`);
        if (!link) return { found: false };
        link.click();
        return {
          found: true,
          viewImmediately: window.getCurrentViewName(),
          isAuth: window.BioBuddyAuth ? window.BioBuddyAuth.isAuthenticated() : false
        };
      })()
    `);
    console.log(`  Immediate result:`, clickResult);
    await sleep(500);
    const viewAfter500ms = await evalJs(`window.getCurrentViewName()`);
    console.log(`  View after 500ms: "${viewAfter500ms}"`);
    if (viewAfter500ms === 'login') {
      console.error(`  🚨 REDIRECTED TO LOGIN on target "${t}"!`);
      // Find out why:
      const whyState = await evalJs(`
        (() => {
          return {
            isAuth: window.BioBuddyAuth ? window.BioBuddyAuth.isAuthenticated() : false,
            user: window.BioBuddyAuth ? window.BioBuddyAuth.user : null,
            session: window.BioBuddyAuth ? Boolean(window.BioBuddyAuth.session) : null,
            isEmailVer: window.BioBuddyAuth && window.BioBuddyAuth.user ? window.BioBuddyAuth.isEmailVerified(window.BioBuddyAuth.user) : null,
            pendingNav: sessionStorage.getItem('biobuddy_pending_protected_nav'),
            localStorageKeys: Object.keys(localStorage)
          };
        })()
      `);
      console.log('  State when redirected to login:', JSON.stringify(whyState, null, 2));
    }
  }

  chrome.kill();
  process.exit(0);
}

run().catch(e => { console.error(e); process.exit(1); });
