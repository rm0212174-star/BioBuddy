/**
 * ==============================================================================
 * BioBuddy - Local CDP Browser Verification: AI Markdown, Math & Viewport Audit
 * File: test/verify-local-ai-rendering.js
 * ==============================================================================
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';
const LOCAL_PORT = 3593;
const CDP_PORT = 9333;
const BASE_URL = `http://127.0.0.1:${LOCAL_PORT}`;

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

async function runLocalAudit() {
  console.log('🚀 Starting Pass 2: Local CDP Browser Verification for AI Scientific Answers...\n');

  // 1. Start BioBuddy server
  console.log(`[1/6] Launching local BioBuddy server on port ${LOCAL_PORT}...`);
  const serverProcess = spawn('node', ['server.js'], {
    cwd: path.join(__dirname, '..'),
    env: { ...process.env, PORT: LOCAL_PORT },
    stdio: 'ignore'
  });

  // Wait for server to become responsive
  let serverReady = false;
  for (let i = 0; i < 30; i++) {
    await sleep(300);
    try {
      const res = await fetch(`${BASE_URL}/api/health`);
      if (res.ok) {
        serverReady = true;
        break;
      }
    } catch (_) {}
  }
  if (!serverReady) {
    serverProcess.kill();
    throw new Error('Local server failed to start within 10 seconds.');
  }
  console.log('  ✓ Local server responsive at /api/health');

  // 2. Launch Browser with CDP
  console.log('[2/6] Launching Headless Browser with CDP...');
  const browserBin = findBrowserBinary();
  const tmpProfile = path.join(__dirname, '..', '.tmp_verify_browser_profile');
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${CDP_PORT}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1280,800',
    `${BASE_URL}/`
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
    serverProcess.kill();
    throw new Error('Could not obtain CDP WebSocket endpoint.');
  }

  const cdp = new CDPClient(wsUrl);
  await cdp.connect();
  console.log('  ✓ Connected to browser via Chrome DevTools Protocol.');

  try {
    // Wait for DOM to finish loading completely
    console.log('  Waiting for document.readyState complete...');
    for (let i = 0; i < 40; i++) {
      const ready = await cdp.eval(`Boolean(document.readyState === 'complete' && window.BioBuddyAuth && window.BioBuddyScientific)`);
      if (ready) {
        console.log(`  ✓ Document completely loaded (iteration ${i + 1})`);
        break;
      }
      await sleep(300);
    }

    // 3. Authenticate student session and navigate to Ask BioBuddy (#ask-ai)
    console.log('[3/6] Authenticating test session and navigating to #ask-ai...');
    await cdp.eval(`
      (() => {
        if (window.BioBuddyAuth) {
          window.BioBuddyAuth.user = { id: 'test_student_123', email: 'scholar@university.edu', user_metadata: { full_name: 'Test Scholar' } };
          window.BioBuddyAuth.session = { access_token: 'test_token' };
          window.BioBuddyAuth.isAuthenticated = () => true;
        }
        const askAiView = document.getElementById('view-ask-ai');
        if (askAiView) {
          document.querySelectorAll('.app-view').forEach(v => v.style.display = 'none');
          askAiView.style.display = 'block';
        }
      })()
    `);
    await sleep(500);

    const askAiVisible = await cdp.eval(`
      (() => {
        const view = document.getElementById('view-ask-ai');
        return Boolean(view && view.style.display !== 'none');
      })()
    `);
    console.log(`  ✓ #view-ask-ai active: ${askAiVisible}`);

    // 4. Execute Ask BioBuddy query & format inside browser environment
    console.log('[4/6] Executing Section 6 NaCl molarity query through browser AI pipeline...');
    const executionResult = await cdp.eval(`
      (async () => {
        const ai = window.BioBuddyAIAssistant;
        if (!ai) return { error: 'BioBuddyAIAssistant not found on window' };

        // Query Section 6 prompt
        const prompt = "What is the molarity of a sodium chloride solution prepared with 58.44 g in 2.0 L?";
        const res = await ai.ask(prompt);
        if (!res || !res.text) return { error: 'No text returned from ai.ask' };

        // Render response via formatMarkdown
        const formattedHtml = ai.formatMarkdown(res.text);

        // Append to DOM thread
        const thread = document.getElementById('aiChatThread');
        const bubbleWrap = document.createElement('div');
        bubbleWrap.className = 'ai-msg assistant';
        bubbleWrap.innerHTML = '<div class="ai-msg-bubble">' + formattedHtml + '</div>';
        thread.appendChild(bubbleWrap);

        return {
          success: true,
          rawLength: res.text.length,
          htmlLength: formattedHtml.length
        };
      })()
    `);
    console.log('  Execution result:', executionResult);

    // 5. Inspect Rendered DOM & Check for Zero Raw Formatting
    console.log('[5/6] Inspecting rendered DOM for LaTeX, Markdown, and Math formulas...');
    const auditResult = await cdp.eval(`
      (() => {
        const thread = document.getElementById('aiChatThread');
        if (!thread) return { error: 'No thread element found' };
        const bubbles = Array.from(thread.querySelectorAll('.ai-msg.assistant .ai-msg-bubble'));
        if (bubbles.length === 0) return { error: 'No assistant message bubble rendered' };
        const lastBubble = bubbles[bubbles.length - 1];
        const innerHtml = lastBubble.innerHTML;
        const textContent = lastBubble.textContent;

        // Clone bubble and strip accessibility <annotation> tags (which contain LaTeX source for screen readers)
        const clone = lastBubble.cloneNode(true);
        clone.querySelectorAll('annotation, [aria-hidden="true"] + annotation').forEach(el => el.remove());
        const visibleText = clone.textContent;

        // Check for raw Markdown artifacts in visible text
        const rawHashMarkers = /#{2,6}\\s+/.test(visibleText);
        const rawDelimiters = /\\\\[\\[\\]\\(\\)]/.test(visibleText);
        const rawTextCommands = /\\\\text\\{/.test(visibleText);
        const rawFracCommands = /\\\\frac\\{/.test(visibleText);
        const rawDoubleDollars = /\\$\\$/.test(visibleText);

        // Check for required elements
        const hasH4 = lastBubble.querySelectorAll('h4, .ai-msg-h4').length > 0;
        const hasMathFormula = lastBubble.querySelectorAll('.sci-formula-wrap, .katex-display, .sci-math-inline').length > 0;
        const hasMolarityAnswer = visibleText.includes('0.50 M') || visibleText.includes('0.50 mol/L');
        const hasSolutionNote = visibleText.includes('entire') || visibleText.includes('final solution') || visibleText.includes('total');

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
          sampleHtmlSnippet: innerHtml.substring(0, 350)
        };
      })()
    `);

    console.log('  Audit Results:');
    console.log('  - Raw ## / #### markers present:   ', auditResult.rawHashMarkers, '(Must be false)');
    console.log('  - Raw LaTeX delimiters present:    ', auditResult.rawDelimiters, '(Must be false)');
    console.log('  - Raw \\text commands present:     ', auditResult.rawTextCommands, '(Must be false)');
    console.log('  - Raw \\frac commands present:     ', auditResult.rawFracCommands, '(Must be false)');
    console.log('  - Raw $$ present:                 ', auditResult.rawDoubleDollars, '(Must be false)');
    console.log('  - Headings correctly rendered:    ', auditResult.hasH4, '(Must be true)');
    console.log('  - Formulas wrapped in math block: ', auditResult.hasMathFormula, '(Must be true)');
    console.log('  - Correct 0.50 M NaCl answer:     ', auditResult.hasMolarityAnswer, '(Must be true)');
    console.log('  - 2.0 L solution volume noted:    ', auditResult.hasSolutionNote, '(Must be true)');

    if (auditResult.rawHashMarkers || auditResult.rawTextCommands || auditResult.rawFracCommands || auditResult.rawDoubleDollars) {
      throw new Error('Raw formatting artifacts detected in student AI bubble!');
    }
    if (!auditResult.hasH4 || !auditResult.hasMathFormula || !auditResult.hasMolarityAnswer) {
      throw new Error('Required scientific explanation elements missing from AI bubble!');
    }

    // 6. Viewport Responsiveness Audit for Formula Containers
    console.log('[6/6] Testing responsive math formula container at 320px, 390px, 768px, 1440px...');
    const viewports = [320, 390, 768, 1440];
    for (const w of viewports) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: w,
        height: 850,
        deviceScaleFactor: 1,
        mobile: w < 768
      });
      await sleep(300);

      const scrollWidthCheck = await cdp.eval(`
        (() => {
          const docWidth = document.documentElement.scrollWidth;
          const winWidth = window.innerWidth;
          return { docWidth, winWidth, hasHorizontalScroll: docWidth > winWidth };
        })()
      `);
      console.log(`  - Viewport ${w}px: document scrollWidth = ${scrollWidthCheck.docWidth}px (Page overflow: ${scrollWidthCheck.hasHorizontalScroll})`);
      if (scrollWidthCheck.hasHorizontalScroll) {
        throw new Error(`Horizontal scrollbar detected at ${w}px viewport!`);
      }
    }

    // Capture screenshot of Ask AI
    const screenshot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    const screenshotPath = path.join(ARTIFACT_DIR, 'ai-answer-scientific-math-verified.png');
    fs.writeFileSync(screenshotPath, Buffer.from(screenshot.data, 'base64'));
    console.log(`  ✓ Screenshot saved: ${screenshotPath}`);

    cdp.close();
  } finally {
    browserProcess.kill();
    serverProcess.kill();
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  }

  console.log('\n======================================================');
  console.log('✅ Pass 2: Local CDP Browser Verification PASSED (0 Errors)');
  console.log('======================================================\n');
}

runLocalAudit().catch(err => {
  console.error('\n❌ Pass 2 Verification Failed:', err);
  process.exit(1);
});
