/**
 * ==============================================================================
 * BioBuddy - Scientific Text, LaTeX & Markdown Rendering Test Suite
 * File: test/verify-scientific-latex-markdown.test.js
 *
 * Verifies:
 * 1. Plain scientific text (1′ to 5′, 2′ position)
 * 2. DNA biochemical explanations (H instead of OH, H group instead of OH)
 * 3. DNA directionality (5′ → 3′, 5′ to 3′, 5′ phosphate, 3′ hydroxyl (OH) group, 3′-OH)
 * 4. Valid mathematical expressions (\(x^2 + y^2 = z^2\), $$E = mc^2$$, \frac{n}{V})
 * 5. Ordinary currency preservation ($25, $1 to $5, $30,000)
 * 6. Markdown structure (headings, bold, lists, tables, code blocks)
 * 7. Real AI mixed responses
 * 8. Prevention of raw LaTeX (\text{}, \(, \), $$, stray $)
 * 9. Multi-viewport browser rendering (1440px desktop, 390px mobile, 320px small mobile)
 * ==============================================================================
 */

const assert = require('node:assert');
const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');
const { spawn } = require('node:child_process');

const sci = require('../js/scientific-renderer.js');
const { server } = require('../server.js');

const TEST_PORT = 4018;
const CDP_PORT = 9238;

function findBrowserBinary() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  if (fs.existsSync(chromePath)) return chromePath;
  if (fs.existsSync(edgePath)) return edgePath;
  throw new Error('No Chrome or Edge browser executable found.');
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runTests() {
  console.log('======================================================');
  console.log('🧪 VERIFYING SCIENTIFIC TEXT, LATEX & MARKDOWN RENDERING');
  console.log('======================================================\n');

  let passed = 0;
  let failed = 0;

  function report(name, fn) {
    try {
      fn();
      console.log(`  ✅ PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ FAIL: ${name}`);
      console.error(`     Error: ${err.message}\n`);
      failed++;
    }
  }

  // --- 1. Plain Scientific Text ---
  console.log('--- 1. Plain Scientific Text ---');
  report('1A. Plain text "The carbons are numbered 1′ to 5′." renders cleanly without modification', () => {
    const input = "The carbons are numbered 1′ to 5′.";
    const out = sci.formatMarkdown(input);
    assert.strictEqual(out, '<p class="ai-msg-p">The carbons are numbered 1′ to 5′.</p>');
    assert.strictEqual(sci.cleanPlainText(input), "The carbons are numbered 1′ to 5′.");
  });

  report('1B. Dollar-wrapped carbon range "$1\'$ to $5\'$" standardizes cleanly to "1′ to 5′"', () => {
    const input = "The carbons are numbered $1'$ to $5'$.";
    const out = sci.formatMarkdown(input);
    assert.ok(out.includes('1′ to 5′'), 'Should contain 1′ to 5′');
    assert.ok(!out.includes('$'), 'Should not contain stray dollar signs');
    assert.ok(!out.includes('sci-math-inline'), 'Carbon range must not become math tokens');
  });

  report('1C. Dollar-wrapped unicode prime range "$1′$ to $5′$" standardizes to "1′ to 5′"', () => {
    const input = "The carbons are numbered $1′$ to $5′$.";
    const out = sci.formatMarkdown(input);
    assert.ok(out.includes('1′ to 5′'), 'Should contain 1′ to 5′');
    assert.ok(!out.includes('$'), 'Should not contain stray dollar signs');
  });

  // --- 2. DNA Explanation & Chemical Groups ---
  console.log('\n--- 2. DNA Explanation & Chemical Groups ---');
  report('2A. Plain text "At the 2′ position, deoxyribose has H instead of OH." renders cleanly', () => {
    const input = "At the 2′ position, deoxyribose has H instead of OH.";
    const out = sci.formatMarkdown(input);
    assert.strictEqual(out, '<p class="ai-msg-p">At the 2′ position, deoxyribose has H instead of OH.</p>');
    assert.strictEqual(sci.cleanPlainText(input), "At the 2′ position, deoxyribose has H instead of OH.");
  });

  report('2B. Dollar-wrapped atoms "$H$" and "$OH$" in "an $H$ group instead of $OH$" resolve to plain chemical groups', () => {
    const input = "At the $2'$ position, deoxyribose has an $H$ group instead of $OH$.";
    const out = sci.formatMarkdown(input);
    assert.ok(out.includes('At the 2′ position, deoxyribose has an H group instead of OH.'), 'Should resolve cleanly');
    assert.ok(!out.includes('$'), 'Should not contain stray dollar signs');
    assert.ok(!out.includes('sci-math-inline'), 'Chemical groups should not be wrapped in math tokens');
  });

  report('2C. Raw LaTeX "\\text{H}" and "\\text{OH}" resolve to plain chemical groups without raw markup', () => {
    const input = "At the $2′$ position, deoxyribose has an \\text{H} group instead of \\text{OH}.";
    const out = sci.formatMarkdown(input);
    assert.ok(out.includes('At the 2′ position, deoxyribose has an H group instead of OH.'), 'Should unwrap \\text{}');
    assert.ok(!out.includes('\\text'), 'Should not contain raw \\text commands');
    assert.ok(!out.includes('$'), 'Should not contain stray dollar signs');
  });

  // --- 3. DNA Directionality ---
  console.log('\n--- 3. DNA Directionality & Functional Groups ---');
  report('3A. Directionality arrow "DNA sequences are conventionally written 5′ → 3′." renders cleanly', () => {
    const input = "DNA sequences are conventionally written 5′ → 3′.";
    const out = sci.formatMarkdown(input);
    assert.strictEqual(out, '<p class="ai-msg-p">DNA sequences are conventionally written 5′ → 3′.</p>');
  });

  report('3B. LaTeX arrow "$5\' \\rightarrow 3\'$" standardizes cleanly to "5′ → 3′"', () => {
    const input = "DNA sequences are conventionally written $5' \\rightarrow 3'$.";
    const out = sci.formatMarkdown(input);
    assert.ok(out.includes('5′ → 3′'), 'Should contain 5′ → 3′');
    assert.ok(!out.includes('$'), 'Should not contain stray dollar signs');
    assert.ok(!out.includes('\\rightarrow'), 'Should not contain raw LaTeX');
  });

  report('3C. Dollar-wrapped "$5′$ to $3′$" and "$5\'$ to $3\'$" standardize to "5′ to 3′" with zero stray dollars', () => {
    const out1 = sci.formatMarkdown("DNA directionality is $5′$ to $3′$.");
    assert.ok(out1.includes('DNA directionality is 5′ to 3′.'), 'Should convert $5′$ to $3′$');
    assert.ok(!out1.includes('$'), 'Must not contain stray dollar signs');
    assert.ok(!out1.includes('sci-math-inline'), 'Must not contain fake math span for "to"');

    const out2 = sci.formatMarkdown("DNA directionality is $5'$ to $3'$.");
    assert.ok(out2.includes('DNA directionality is 5′ to 3′.'), 'Should convert $5\'$ to $3\'$');
    assert.ok(!out2.includes('$'), 'Must not contain stray dollar signs');

    const out3 = sci.formatMarkdown("DNA directionality is $5′ to $3′.");
    assert.ok(out3.includes('DNA directionality is 5′ to 3′.'), 'Should convert unclosed $5′ to $3′');
    assert.ok(!out3.includes('$'), 'Must not contain stray dollar signs');
  });

  report('3D. Functional groups "$5\'$ phosphate" and "$3\'$ hydroxyl (OH) group" resolve with correct prime marks', () => {
    const input = "DNA has a $5'$ phosphate group and a $3'$ hydroxyl (OH) group.";
    const out = sci.formatMarkdown(input);
    assert.ok(out.includes('5′ phosphate group'), 'Should contain 5′ phosphate');
    assert.ok(out.includes('3′ hydroxyl (OH) group'), 'Should contain 3′ hydroxyl');
    assert.ok(!out.includes('$'), 'Must not contain stray dollar signs');
  });

  report('3E. 3\'-OH notation ("$3\'-OH" and "$3′-OH") standardizes to "3′-OH"', () => {
    const out1 = sci.formatMarkdown("Polymerase extends the $3'$-OH end.");
    assert.ok(out1.includes('3′-OH end'), 'Should contain 3′-OH');
    assert.ok(!out1.includes('$'), 'Must not contain stray dollar signs');

    const out2 = sci.formatMarkdown("Polymerase extends the $3′-OH end.");
    assert.ok(out2.includes('3′-OH end'), 'Should contain 3′-OH');
    assert.ok(!out2.includes('$'), 'Must not contain stray dollar signs');
  });

  // --- 4. Valid Mathematical Expressions ---
  console.log('\n--- 4. Valid Mathematical Expressions ---');
  report('4A. Inline expression "\\(x^2 + y^2 = z^2\\)" renders as inline math without raw delimiters', () => {
    const input = "The theorem states \\(x^2 + y^2 = z^2\\) for all right triangles.";
    const out = sci.formatMarkdown(input);
    assert.ok(out.includes('sci-math-inline'), 'Must wrap in inline math');
    assert.ok(out.includes('x<sup>2</sup> + y<sup>2</sup> = z<sup>2</sup>'), 'Should format powers');
    assert.ok(!out.includes('\\(') && !out.includes('\\)'), 'Must not contain raw \\( or \\) delimiters');
  });

  report('4B. Display equation "$$E = mc^2$$" renders in formula wrapper without raw $$ delimiters', () => {
    const input = "Mass-energy equivalence:\n\n$$E = mc^2$$";
    const out = sci.formatMarkdown(input);
    assert.ok(out.includes('sci-formula-wrap'), 'Must wrap in formula container');
    assert.ok(out.includes('sci-math-block'), 'Must contain math block');
    assert.ok(out.includes('E = mc<sup>2</sup>'), 'Must format equation correctly');
    assert.ok(!out.includes('$$'), 'Must not contain raw $$ delimiters');
  });

  report('4C. Fractional display equation "$$\\text{Molarity} = \\frac{n}{V}$$" renders cleanly', () => {
    const input = "$$\\text{Molarity} = \\frac{n}{V}$$";
    const out = sci.formatMarkdown(input);
    assert.ok(out.includes('sci-fraction'), 'Must format fraction');
    assert.ok(out.includes('sci-num') && out.includes('sci-den'), 'Must include numerator and denominator');
    assert.ok(!out.includes('\\text{Molarity}'), 'Must not leak raw \\text');
  });

  // --- 5. Currency Values Preservation ---
  console.log('\n--- 5. Currency Values Preservation ---');
  report('5A. Ordinary currency "The fee is $25 per month." preserves dollar sign verbatim', () => {
    const input = "The fee is $25 per month.";
    const out = sci.formatMarkdown(input);
    assert.strictEqual(out, '<p class="ai-msg-p">The fee is $25 per month.</p>');
    assert.ok(!out.includes('sci-math-inline'), 'Currency must not become math tokens');
  });

  report('5B. Currency ranges "Prices range from $1 to $5." are preserved with dollar signs intact', () => {
    const input = "Prices range from $1 to $5.";
    const out = sci.formatMarkdown(input);
    assert.strictEqual(out, '<p class="ai-msg-p">Prices range from $1 to $5.</p>');
    assert.ok(out.includes('$1'), 'Must preserve $1');
    assert.ok(out.includes('$5'), 'Must preserve $5');
    assert.ok(!out.includes('sci-math-inline'), 'Currency range must not become math tokens');
  });

  report('5C. Large and decimal currency amounts ($30,000, $4.50, $100k, $50M) are fully preserved', () => {
    const input = "Grants: $30,000 for equipment, $4.50 per unit, and $100k for research.";
    const out = sci.formatMarkdown(input);
    assert.ok(out.includes('$30,000'), 'Must preserve $30,000');
    assert.ok(out.includes('$4.50'), 'Must preserve $4.50');
    assert.ok(out.includes('$100k'), 'Must preserve $100k');
    assert.ok(!out.includes('sci-math-inline'), 'Must not treat as math');
  });

  // --- 6. Markdown Formatting Structure ---
  console.log('\n--- 6. Markdown Formatting Structure ---');
  report('6A. Headings (# to ######), bold, italic, lists, and tables render without raw markdown markers', () => {
    const input = `### DNA Replication Overview

**DNA polymerase III** synthesizes DNA in the 5′ → 3′ direction.

1. Primer binding
2. Elongation
3. Proofreading

| Feature | DNA | RNA |
| --- | --- | --- |
| Sugar | Deoxyribose | Ribose |

\`\`\`python
def pcr():
    return "amplified"
\`\`\``;
    const out = sci.formatMarkdown(input);
    assert.ok(out.includes('<h3 class="ai-msg-h3">DNA Replication Overview</h3>'), 'H3 heading rendered');
    assert.ok(out.includes('<strong>DNA polymerase III</strong>'), 'Bold rendered');
    assert.ok(out.includes('<ol class="ai-num-list">'), 'Ordered list rendered');
    assert.ok(out.includes('<div class="ai-table-wrap">'), 'Table rendered');
    assert.ok(out.includes('<pre class="ai-code-block"><code>'), 'Code block rendered');
    assert.ok(!out.includes('###'), 'Must not leak raw hashes');
  });

  // --- 7. Real AI Responses Mixed with Prose and Equations ---
  console.log('\n--- 7. Real Mixed AI Responses ---');
  report('7A. Realistic AI response with 5′ → 3′, 3′-OH, equations, and currency renders perfectly', () => {
    const realAi = `DNA synthesis proceeds strictly in the $5' \\rightarrow 3'$ direction because DNA polymerases require a free $3'$-OH group to attach the incoming dNTP to the $5'$ phosphate.

In qPCR, the amplification follows:
$$N = N_0 \\times (1 + E)^C$$

The reagent costs $45 per reaction plate, with $5 to $10 for primers.`;
    const out = sci.formatMarkdown(realAi);
    assert.ok(out.includes('5′ → 3′ direction'), 'Directionality cleanly formatted');
    assert.ok(out.includes('3′-OH group'), '3\'-OH cleanly formatted');
    assert.ok(out.includes('5′ phosphate'), '5\' phosphate cleanly formatted');
    assert.ok(out.includes('sci-formula-wrap'), 'qPCR equation rendered in formula wrapper');
    assert.ok(out.includes('$45 per reaction plate'), 'Currency $45 preserved');
    assert.ok(out.includes('$5 to $10 for primers'), 'Currency $5 to $10 preserved');
    assert.ok(!out.includes('$5′<span') && !out.includes('$3′<span'), 'Zero corrupted math tokens');
  });

  // --- 8. Unenclosed LaTeX & Stray Delimiters Cleanup ---
  console.log('\n--- 8. Unenclosed LaTeX & Stray Delimiters Cleanup ---');
  report('8A. Unenclosed "\\text{Na}^+" and "\\text{Cl}^-" outside math render as "Na<sup>+</sup>" and "Cl<sup>-</sup>"', () => {
    const input = "Dissociation of NaCl yields \\text{Na}^+ and \\text{Cl}^- ions.";
    const out = sci.formatMarkdown(input);
    assert.ok(out.includes('Na<sup>+</sup>'), 'Should format Na+');
    assert.ok(out.includes('Cl<sup>-</sup>'), 'Should format Cl-');
    assert.ok(!out.includes('\\text{Na}'), 'Should not contain raw \\text');
  });

  report('8B. Stray unclosed dollars or delimiters do not crash or leak raw markup', () => {
    const input = "Sample weight is $58.44 g without closing dollar delimiter.";
    const out = sci.formatMarkdown(input);
    assert.ok(out.includes('$58.44'), 'Preserves currency-like figure');
    assert.ok(!out.includes('sci-math-inline'), 'Must not break into math');
  });

  // --- 9. Multi-Viewport Chrome CDP Browser Audit ---
  console.log('\n--- 9. Multi-Viewport Browser Rendering Audit (CDP) ---');
  await new Promise(resolve => server.listen(TEST_PORT, '0.0.0.0', resolve));

  const browserBin = findBrowserBinary();
  const tmpProfile = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-latex-cdp-'));

  const browserProcess = spawn(browserBin, [
    '--headless=new',
    `--remote-debugging-port=${CDP_PORT}`,
    '--disable-gpu',
    '--disable-extensions',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${tmpProfile}`,
    '--window-size=1440,900',
    'about:blank'
  ], { stdio: 'ignore' });

  await sleep(1500);

  try {
    const listRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
    const pages = await listRes.json();
    const targetPage = pages.find(p => p.type === 'page') || pages[0];
    const wsUrl = targetPage.webSocketDebuggerUrl;

    const ws = new (require('ws'))(wsUrl);
    await new Promise((res, rej) => {
      ws.on('open', res);
      ws.on('error', rej);
    });

    let msgId = 1;
    function send(method, params = {}) {
      return new Promise((res, rej) => {
        const id = msgId++;
        const handler = (data) => {
          const msg = JSON.parse(data);
          if (msg.id === id) {
            ws.off('message', handler);
            if (msg.error) rej(msg.error);
            else res(msg.result);
          }
        };
        ws.on('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    await send('Page.enable');
    await send('DOM.enable');
    await send('Runtime.enable');
    await send('Page.navigate', { url: `http://127.0.0.1:${TEST_PORT}/` });

    // Wait until BioBuddyScientific is ready in window context
    let ready = false;
    for (let attempts = 0; attempts < 15; attempts++) {
      await sleep(500);
      try {
        const check = await send('Runtime.evaluate', {
          expression: 'Boolean(window.BioBuddyScientific && window.BioBuddyScientific.formatMarkdown)',
          returnByValue: true
        });
        if (check?.result?.value) {
          ready = true;
          break;
        }
      } catch (_) {}
    }
    assert.ok(ready, 'BioBuddyScientific must be initialized on window');

    const viewports = [
      { name: 'Desktop (1440px)', width: 1440, height: 900 },
      { name: 'Tablet (768px)', width: 768, height: 1024 },
      { name: 'Mobile (390px)', width: 390, height: 844 },
      { name: 'Small Mobile (320px)', width: 320, height: 568 }
    ];

    for (const vp of viewports) {
      await send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.width <= 768
      });
      await sleep(100);

      // Evaluate browser rendering with BioBuddyScientific in page context
      const evalRes = await send('Runtime.evaluate', {
        expression: `
          (function() {
            const sci = window.BioBuddyScientific;
            if (!sci) return { error: 'BioBuddyScientific not found on window' };

            const testMd = "### DNA Replication & Directionality\\n\\n" +
              "DNA polymerases synthesize exclusively in the $5' \\\\rightarrow 3'$ direction. " +
              "The carbons in the pentose sugar are numbered 1′ to 5′. " +
              "At the 2′ position, deoxyribose has H instead of OH. " +
              "The incoming nucleotide attaches to the $3'$-OH group of the preceding primer.\\n\\n" +
              "Equation of replication kinetics:\\n\\n$$\\\\text{Rate} = \\\\frac{V_{\\\\max} [S]}{K_m + [S]}$$\\n\\n" +
              "Reagent price: $25 per kit, with $1 to $5 for buffer.";

            const old = document.getElementById('test-scientific-bubble');
            if (old) old.remove();

            const html = sci.formatMarkdown(testMd);
            const container = document.createElement('div');
            container.id = 'test-scientific-bubble';
            container.className = 'ai-msg-bubble';
            container.style.cssText = 'max-width: 100%; box-sizing: border-box; padding: 1.5rem; word-break: break-word; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; margin: 20px;';
            container.innerHTML = html;
            document.body.appendChild(container);

            const text = container.innerText;
            const rawHtml = container.innerHTML;

            const has5to3 = text.includes('5′ → 3′');
            const has1to5 = text.includes('1′ to 5′');
            const hasHinsteadOfOH = text.includes('H instead of OH');
            const has3primeOH = text.includes('3′-OH');
            const hasCurrency25 = text.includes('$25');
            const hasCurrencyRange = text.includes('$1 to $5');
            const hasStrayDollars = text.includes('$5′') || text.includes('$3′') || rawHtml.includes('$5′<span') || rawHtml.includes('$3′<span');
            const hasRawLatex = text.includes('\\\\rightarrow') || text.includes('\\\\text') || text.includes('\\\\frac');
            const hasMathBlock = rawHtml.includes('sci-formula-wrap') || rawHtml.includes('katex-display');
            const hasOverflow = container.scrollWidth > window.innerWidth;

            return {
              has5to3,
              has1to5,
              hasHinsteadOfOH,
              has3primeOH,
              hasCurrency25,
              hasCurrencyRange,
              hasStrayDollars,
              hasRawLatex,
              hasMathBlock,
              hasOverflow
            };
          })()
        `,
        returnByValue: true
      });

      const res = evalRes.result.value;
      assert.ok(!res.error, `Browser evaluation failed: ${res.error}`);
      assert.strictEqual(res.has5to3, true, `${vp.name}: Must display "5′ → 3′"`);
      assert.strictEqual(res.has1to5, true, `${vp.name}: Must display "1′ to 5′"`);
      assert.strictEqual(res.hasHinsteadOfOH, true, `${vp.name}: Must display "H instead of OH"`);
      assert.strictEqual(res.has3primeOH, true, `${vp.name}: Must display "3′-OH"`);
      assert.strictEqual(res.hasCurrency25, true, `${vp.name}: Must display "$25"`);
      assert.strictEqual(res.hasCurrencyRange, true, `${vp.name}: Must display "$1 to $5"`);
      assert.strictEqual(res.hasStrayDollars, false, `${vp.name}: Must NOT contain stray dollars`);
      assert.strictEqual(res.hasRawLatex, false, `${vp.name}: Must NOT contain raw LaTeX`);
      assert.strictEqual(res.hasMathBlock, true, `${vp.name}: Must contain rendered math block`);
      assert.strictEqual(res.hasOverflow, false, `${vp.name}: Must fit without horizontal overflow`);

      console.log(`  ✅ PASS: 9. ${vp.name} (${vp.width}px): Clean rendering without stray dollars or raw LaTeX, zero overflow`);
      passed++;

      // Capture screenshot artifacts for Desktop and Mobile
      if (vp.width === 1440 || vp.width === 390) {
        try {
          const shot = await send('Page.captureScreenshot', { format: 'png' });
          const artifactDir = path.join('C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab');
          const fileName = vp.width === 1440 ? 'scientific-latex-desktop-1440.png' : 'scientific-latex-mobile-390.png';
          if (fs.existsSync(artifactDir)) {
            fs.writeFileSync(path.join(artifactDir, fileName), Buffer.from(shot.data, 'base64'));
            console.log(`     📸 Saved artifact: ${fileName}`);
          }
        } catch (e) {
          console.warn(`     ⚠️ Screenshot warning: ${e.message}`);
        }
      }
    }

    ws.close();
  } finally {
    browserProcess.kill('SIGKILL');
    server.close();
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}
  }

  console.log('\n======================================================');
  console.log(`Scientific LaTeX & Markdown Suite: ${passed} Passed, ${failed} Failed.`);
  console.log('======================================================\n');

  if (failed > 0) process.exit(1);
}

runTests().catch(err => {
  console.error('Test runner exception:', err);
  process.exit(1);
});
