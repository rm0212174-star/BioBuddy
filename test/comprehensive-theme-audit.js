const { server } = require('../server.js');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const THEMES = ['light', 'study', 'night'];
const VIEWS = [
  'dashboard', 'equipment', 'diagrams', 'questionBank', 'examPrep',
  'career', 'researchFinder', 'arcade', 'leaderboard', 'profile',
  'sequenceLab', 'graphStudio', 'bioExcel', 'askAi', 'multiomics', 'eln'
];

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No browser executable found.');
}

async function runAudit() {
  console.log('🔍 Starting Comprehensive Application-Wide Theme Audit across Light, Study, and Night...\n');

  await new Promise(r => server.listen(4001, '0.0.0.0', r));
  const browserBin = findBrowserBinary();
  const cdpPort = 9227;
  const tmpProfile = path.join(__dirname, '../.tmp_browser_profile_theme');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    'http://127.0.0.1:4001/'
  ], { stdio: 'ignore' });

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 300));
    try {
      const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find(t => t.type === 'page');
        if (page && page.webSocketDebuggerUrl) {
          wsUrl = page.webSocketDebuggerUrl;
          break;
        }
      }
    } catch (_) {}
  }

  if (!wsUrl) throw new Error('Could not connect to browser CDP');

  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let nextId = 1;
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = nextId++;
    const handler = (e) => {
      const m = JSON.parse(e.data);
      if (m.id === id) {
        ws.removeEventListener('message', handler);
        if (m.error) reject(new Error(m.error.message));
        else resolve(m.result);
      }
    };
    ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id, method, params }));
  });

  await send('Page.enable');
  await send('Runtime.enable');
  await new Promise(r => setTimeout(r, 1500));

  // Initialize authenticated state
  await send('Runtime.evaluate', {
    expression: `(() => {
      const splash = document.getElementById('appOpeningScreen');
      if (splash) splash.remove();
      if (!window.BioBuddyAuth) window.BioBuddyAuth = {};
      window.BioBuddyAuth.user = { id: 'test', email: 'test@biobuddy.edu', name: 'Test' };
      window.BioBuddyAuth.isAuthenticated = () => true;
      window.BioBuddyAuth.isEmailVerified = () => true;
      window.BioBuddyAuth.getUser = () => window.BioBuddyAuth.user;
    })()`
  });

  const auditResults = {};

  for (const theme of THEMES) {
    auditResults[theme] = { issues: [] };
    console.log(`\n======================================================`);
    console.log(`AUDITING THEME: [${theme.toUpperCase()}]`);
    console.log(`======================================================`);

    for (const view of VIEWS) {
      const issues = await send('Runtime.evaluate', {
        expression: `(() => {
          if (window.BioBuddyTheme && typeof window.BioBuddyTheme.setTheme === 'function') {
            window.BioBuddyTheme.setTheme('${theme}');
          } else {
            document.documentElement.setAttribute('data-theme', '${theme}');
            document.body.setAttribute('data-theme', '${theme}');
          }
          if (typeof window.switchView === 'function') {
            window.switchView('${view}');
          }

          function parseRgb(colorStr) {
            if (!colorStr || colorStr === 'transparent' || colorStr === 'rgba(0, 0, 0, 0)') return null;
            const m = colorStr.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)/);
            if (m) return { r: parseInt(m[1]), g: parseInt(m[2]), b: parseInt(m[3]) };
            return null;
          }

          function getLuminance(rgb) {
            if (!rgb) return 0;
            const a = [rgb.r, rgb.g, rgb.b].map(v => {
              v /= 255;
              return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
            });
            return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
          }

          function contrastRatio(rgb1, rgb2) {
            if (!rgb1 || !rgb2) return null;
            const lum1 = getLuminance(rgb1);
            const lum2 = getLuminance(rgb2);
            const brightest = Math.max(lum1, lum2);
            const darkest = Math.min(lum1, lum2);
            return (brightest + 0.05) / (darkest + 0.05);
          }

          const viewEl = document.querySelector('.app-view:not([style*=\"display: none\"])');
          if (!viewEl) return [];

          const foundIssues = [];

          // 1. Audit Buttons in view
          const buttons = viewEl.querySelectorAll('button:not([style*=\"display: none\"]), .btn');
          buttons.forEach(btn => {
            if (btn.offsetParent === null) return; // not visible
            const cs = window.getComputedStyle(btn);
            let bgRgb = parseRgb(cs.backgroundColor);
            let fgRgb = parseRgb(cs.color);

            // If background is transparent/buttonface
            const isNight = '${theme}' === 'night';
            const isStudy = '${theme}' === 'study';

            if (isNight) {
              // Check if button is bright white in night mode
              if (bgRgb && bgRgb.r > 200 && bgRgb.g > 200 && bgRgb.b > 200) {
                // If text is also light or button has glaring white background
                foundIssues.push({
                  element: btn.tagName + (btn.id ? '#' + btn.id : '') + (btn.className ? '.' + btn.className.split(' ').join('.') : ''),
                  text: (btn.textContent || '').trim().slice(0, 30),
                  issue: 'Glaring light background in Night mode (' + cs.backgroundColor + ') with text color (' + cs.color + ')'
                });
              } else if (bgRgb && fgRgb) {
                const ratio = contrastRatio(bgRgb, fgRgb);
                if (ratio !== null && ratio < 3.0) {
                  foundIssues.push({
                    element: btn.tagName + (btn.id ? '#' + btn.id : '') + (btn.className ? '.' + btn.className.split(' ').join('.') : ''),
                    text: (btn.textContent || '').trim().slice(0, 30),
                    issue: 'Low contrast ratio: ' + ratio.toFixed(2) + ':1 (' + cs.backgroundColor + ' vs ' + cs.color + ')'
                  });
                }
              }
            }

            if (isStudy) {
              if (bgRgb && fgRgb) {
                const ratio = contrastRatio(bgRgb, fgRgb);
                if (ratio !== null && ratio < 3.0) {
                  foundIssues.push({
                    element: btn.tagName + (btn.id ? '#' + btn.id : '') + (btn.className ? '.' + btn.className.split(' ').join('.') : ''),
                    text: (btn.textContent || '').trim().slice(0, 30),
                    issue: 'Low contrast in Study mode: ' + ratio.toFixed(2) + ':1'
                  });
                }
              }
            }
          });

          // 2. Audit Inputs, Selects, Textareas
          const inputs = viewEl.querySelectorAll('input:not([type=\"hidden\"]), select, textarea');
          inputs.forEach(inp => {
            if (inp.offsetParent === null) return;
            const cs = window.getComputedStyle(inp);
            let bgRgb = parseRgb(cs.backgroundColor);
            let fgRgb = parseRgb(cs.color);
            const isNight = '${theme}' === 'night';

            if (isNight) {
              if (bgRgb && bgRgb.r > 200 && bgRgb.g > 200 && bgRgb.b > 200 && fgRgb && fgRgb.r > 200) {
                foundIssues.push({
                  element: inp.tagName + (inp.id ? '#' + inp.id : ''),
                  issue: 'Input has light background (' + cs.backgroundColor + ') and light text (' + cs.color + ') in Night mode'
                });
              }
            }
          });

          return foundIssues;
        })()`,
        returnByValue: true
      });

      const list = issues.result.value || [];
      if (list.length > 0) {
        console.log(`  ⚠️ View [${view}]: Found ${list.length} issue(s)`);
        list.forEach(iss => {
          console.log(`     - [${iss.element}] "${iss.text || ''}": ${iss.issue}`);
          auditResults[theme].issues.push({ view, ...iss });
        });
      } else {
        console.log(`  ✅ View [${view}]: No button/input contrast issues`);
      }
    }
  }

  ws.close();
  browserProcess.kill();
  server.close();

  const totalIssues = Object.values(auditResults).reduce((sum, r) => sum + r.issues.length, 0);
  console.log(`\n======================================================`);
  console.log(`Theme Audit Finished: ${totalIssues} total issue(s) detected.`);
  console.log(`======================================================\n`);
}

runAudit().catch(err => {
  console.error('Audit failed:', err);
  process.exit(1);
});
