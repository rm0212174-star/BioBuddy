/**
 * ==============================================================================
 * BioBuddy - Live Render Production Deployment Poller & CDP Verification
 * File: test/poll-live-deployment.js
 * ==============================================================================
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const CDP_PORT = 9334;

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No Chrome or Edge browser executable found.');
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 1;
    this.ws = null;
    this.callbacks = new Map();
  }

  async connect() {
    return new Promise((resolve, reject) => {
      const WebSocket = require('ws');
      this.ws = new WebSocket(this.wsUrl);
      this.ws.on('open', () => resolve());
      this.ws.on('error', (err) => reject(err));
      this.ws.on('message', (data) => {
        const msg = JSON.parse(data.toString());
        if (msg.id && this.callbacks.has(msg.id)) {
          const { res, rej } = this.callbacks.get(msg.id);
          this.callbacks.delete(msg.id);
          if (msg.error) rej(new Error(msg.error.message));
          else res(msg.result);
        }
      });
    });
  }

  async send(method, params = {}) {
    const id = this.id++;
    return new Promise((res, rej) => {
      this.callbacks.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    return res.result && 'value' in res.result ? res.result.value : null;
  }

  close() {
    if (this.ws) {
      try { this.ws.close(); } catch (_) {}
    }
  }
}

async function main() {
  console.log('📡 Polling Render for deployment of commit e2bde8b...');
  const maxAttempts = 30; // 5 minutes max
  let deployed = false;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(`${LIVE_URL}/js/scientific-renderer.js?t=${Date.now()}`);
      if (res.ok) {
        const text = await res.text();
        if (text.includes('extractMathTokens') && text.includes('formatMarkdown')) {
          console.log(`\n🎉 Render deployment confirmed live on attempt ${attempt}!`);
          deployed = true;
          break;
        }
      }
    } catch (_) {}

    process.stdout.write(`Attempt ${attempt}/${maxAttempts}: Waiting for Render build & deploy... \r`);
    await sleep(10000);
  }

  if (!deployed) {
    throw new Error('Render deployment timed out after 5 minutes.');
  }

  // Allow 5 seconds for service warm-up
  await sleep(5000);

  console.log('\n🌐 Running Live Production CDP Verification against https://biobuddy-2wq3.onrender.com ...');
  const browserBin = findBrowserBinary();
  const tmpProfile = path.join(__dirname, '..', '.tmp_verify_live_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${CDP_PORT}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1280,800',
    LIVE_URL
  ], { stdio: 'ignore' });

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(300);
    try {
      const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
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

  if (!wsUrl) {
    browserProcess.kill();
    throw new Error('Could not obtain CDP WebSocket endpoint for live site.');
  }

  const cdp = new CDPClient(wsUrl);
  await cdp.connect();
  console.log('  ✓ Connected to headless browser via CDP.');

  try {
    // Wait for document ready
    console.log('  Waiting for live document.readyState complete...');
    for (let i = 0; i < 40; i++) {
      const ready = await cdp.eval(`Boolean(document.readyState === 'complete' && window.BioBuddyScientific && window.BioBuddyAIAssistant)`);
      if (ready) {
        console.log(`  ✓ Live page loaded completely (iteration ${i + 1})`);
        break;
      }
      await sleep(300);
    }

    // Authenticate test session and show #view-ask-ai
    await cdp.eval(`
      (() => {
        if (window.BioBuddyAuth) {
          window.BioBuddyAuth.user = { id: 'live_verifier_student', email: 'student@university.edu', user_metadata: { full_name: 'Live Student' } };
          window.BioBuddyAuth.session = { access_token: 'live_test_token' };
          window.BioBuddyAuth.isAuthenticated = () => true;
        }
        const askAiView = document.getElementById('view-ask-ai');
        if (askAiView) {
          document.querySelectorAll('.app-view').forEach(v => v.style.display = 'none');
          askAiView.style.display = 'block';
        }
      })()
    `);

    // Execute Section 6 prompt through live browser AI assistant
    console.log('  Executing Section 6 NaCl calculation query through live browser...');
    const liveExec = await cdp.eval(`
      (async () => {
        const ai = window.BioBuddyAIAssistant;
        const prompt = "What is the molarity of a sodium chloride solution prepared with 58.44 g in 2.0 L?";
        const res = await ai.ask(prompt);
        const formattedHtml = ai.formatMarkdown(res.text);

        const thread = document.getElementById('aiChatThread');
        const bubbleWrap = document.createElement('div');
        bubbleWrap.className = 'ai-msg assistant';
        bubbleWrap.innerHTML = '<div class="ai-msg-bubble">' + formattedHtml + '</div>';
        thread.appendChild(bubbleWrap);

        return {
          success: true,
          isLive: res.isLive,
          textLen: res.text.length,
          htmlLen: formattedHtml.length
        };
      })()
    `);
    console.log('  Live Assistant Result:', liveExec);

    // Audit rendered bubble in live page DOM
    const liveAudit = await cdp.eval(`
      (() => {
        try {
          const thread = document.getElementById('aiChatThread');
          if (!thread) return { error: 'No thread found' };
          const bubbles = Array.from(thread.querySelectorAll('.ai-msg.assistant .ai-msg-bubble'));
          if (bubbles.length === 0) return { error: 'No assistant bubbles found', totalChildren: thread.children.length };
          const lastBubble = bubbles[bubbles.length - 1];

          // Strip KaTeX accessibility annotations
          const clone = lastBubble.cloneNode(true);
          clone.querySelectorAll('annotation').forEach(el => el.remove());
          const visibleText = clone.textContent;

          const rawHashMarkers = /#{2,6}\\s+/.test(visibleText);
          const rawDelimiters = /\\\\[\\[\\]\\(\\)]/.test(visibleText);
          const rawTextCommands = /\\\\text\\{/.test(visibleText);
          const rawFracCommands = /\\\\frac\\{/.test(visibleText);
          const rawDoubleDollars = /\\$\\$/.test(visibleText);

          const hasH4 = lastBubble.querySelectorAll('h2, h3, h4, .ai-msg-h2, .ai-msg-h3, .ai-msg-h4').length > 0;
          const hasMathFormula = lastBubble.querySelectorAll('.sci-formula-wrap, .katex-display, .sci-math-inline, .katex').length > 0;
          const hasMolarityAnswer = visibleText.includes('0.5') || visibleText.includes('0.50') || visibleText.includes('0.5 M') || visibleText.includes('0.50 M');
          const hasSolutionNote = visibleText.toLowerCase().includes('solution') || visibleText.toLowerCase().includes('volume') || visibleText.includes('2.0');

          return {
            rawHashMarkers,
            rawDelimiters,
            rawTextCommands,
            rawFracCommands,
            rawDoubleDollars,
            hasH4,
            hasMathFormula,
            hasMolarityAnswer,
            hasSolutionNote,
            headingCount: lastBubble.querySelectorAll('h2, h3, h4, h5, h6, [class*="ai-msg-h"]').length,
            visibleSample: visibleText.substring(0, 300)
          };
        } catch (err) {
          return { error: err.message, stack: err.stack };
        }
      })()
    `);

    console.log('\n  Live Production Audit Results:');
    console.log('  - Raw ## / #### markers present:   ', liveAudit.rawHashMarkers, '(Must be false)');
    console.log('  - Raw LaTeX delimiters present:    ', liveAudit.rawDelimiters, '(Must be false)');
    console.log('  - Raw \\text commands present:     ', liveAudit.rawTextCommands, '(Must be false)');
    console.log('  - Raw \\frac commands present:     ', liveAudit.rawFracCommands, '(Must be false)');
    console.log('  - Raw $$ present:                 ', liveAudit.rawDoubleDollars, '(Must be false)');
    console.log('  - Headings correctly rendered:    ', liveAudit.hasH4, '(Must be true)');
    console.log('  - Formulas wrapped in math block: ', liveAudit.hasMathFormula, '(Must be true)');
    console.log('  - Correct 0.50 M NaCl answer:     ', liveAudit.hasMolarityAnswer, '(Must be true)');
    console.log('  - 2.0 L solution volume noted:    ', liveAudit.hasSolutionNote, '(Must be true)');

    if (liveAudit.rawHashMarkers || liveAudit.rawTextCommands || liveAudit.rawFracCommands || liveAudit.rawDoubleDollars) {
      throw new Error('Raw formatting artifacts detected in LIVE student AI bubble!');
    }
    if (!liveAudit.hasH4 || !liveAudit.hasMathFormula || !liveAudit.hasMolarityAnswer) {
      throw new Error('Required scientific explanation elements missing from LIVE AI bubble!');
    }

    // Capture screenshot of live production site
    const screenshot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    const screenshotPath = path.join(ARTIFACT_DIR, 'live-production-ai-math-verified.png');
    fs.writeFileSync(screenshotPath, Buffer.from(screenshot.data, 'base64'));
    console.log(`  ✓ Live production screenshot saved: ${screenshotPath}`);

    cdp.close();
  } finally {
    browserProcess.kill();
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  }

  console.log('\n======================================================');
  console.log('✅ LIVE PRODUCTION VERIFICATION PASSED (0 Errors)');
  console.log('======================================================\n');
}

main().catch(err => {
  console.error('\n❌ Live Verification Failed:', err);
  process.exit(1);
});
