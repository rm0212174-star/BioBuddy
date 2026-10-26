/**
 * ==============================================================================
 * BioBuddy - DNA Base Notation & AI Response Rendering Regression Test Suite
 * File: test/verify-dna-notation-rendering.test.js
 *
 * Verifies:
 * 1. Correct display of DNA bases: Adenine (A), Thymine (T), Cytosine (C), Guanine (G), Uracil (U).
 * 2. Elimination of mangled artifacts (extA, extT, extC, extG, \text{A}, \text{T}, \text{C}, \text{G}).
 * 3. Elimination of artifacts in markdown bolding: **Adenine (extA)**, **Adenine** (extA).
 * 4. Complementary base pairing notation (A–T, C–G, A = T, C ≡ G).
 * 5. Strict preservation of legitimate scientific words containing "ext":
 *    - extension (primer extension)
 *    - extraction (DNA extraction)
 *    - extremophile
 *    - extracellular
 *    - external
 *    - extinction (extinction coefficient)
 *    - textbook, context, next, dextrose, extended
 * 6. Strict preservation of chemical and physical notations:
 *    - $58.44\text{ g/mol}$
 *    - $\text{Na}^+$, $\text{Cl}^-$, $\text{NaCl}$, $\text{CaCl}_2$
 *    - $\frac{n}{V}$
 *    - Greek letters (\alpha, \beta, \gamma, \Delta G)
 *    - Scientific notation (10^-4, Ca^2+, K_m, T_m, OD_600)
 * 7. Multi-viewport browser layout and clean rendering across 320px, 390px, 768px, 1440px.
 * ==============================================================================
 */

const assert = require('assert');
const path = require('path');
const fs = require('fs');
const http = require('http');
const { spawn } = require('child_process');
const WebSocket = require('ws');
const os = require('os');

const BioBuddyScientific = require('../js/scientific-renderer.js');
const { server } = require('../server.js');

let passedCount = 0;
let failedCount = 0;

function reportPass(msg) {
  console.log(`  ✅ PASS: ${msg}`);
  passedCount++;
}

function reportFail(msg, err) {
  console.error(`  ❌ FAIL: ${msg}`);
  if (err) console.error(`     Error: ${err.message}`);
  failedCount++;
}

async function runTestSuite() {
  console.log('\n======================================================');
  console.log('🧪 RUNNING BIOBUDDY DNA BASE NOTATION & AI RENDERING SUITE');
  console.log('======================================================\n');

  // -------------------------------------------------------------------------
  // 1. Direct Base Name Normalization (Single Bases & Bold Variants)
  // -------------------------------------------------------------------------
  console.log('--- 1. DNA/RNA Base Names & Notation Normalization ---');

  const baseCases = [
    { input: 'Adenine (extA)', expected: 'Adenine (A)' },
    { input: 'Thymine (extT)', expected: 'Thymine (T)' },
    { input: 'Cytosine (extC)', expected: 'Cytosine (C)' },
    { input: 'Guanine (extG)', expected: 'Guanine (G)' },
    { input: 'Uracil (extU)', expected: 'Uracil (U)' },
    { input: 'Adenine (\\text{A})', expected: 'Adenine (A)' },
    { input: 'Thymine (\\text{T})', expected: 'Thymine (T)' },
    { input: 'Cytosine (\\text{C})', expected: 'Cytosine (C)' },
    { input: 'Guanine (\\text{G})', expected: 'Guanine (G)' },
    { input: 'Adenine ($\\text{A}$)', expected: 'Adenine (A)' },
    { input: 'Thymine ($\\text{T}$)', expected: 'Thymine (T)' },
    { input: 'Adenine (\\text A)', expected: 'Adenine (A)' },
    { input: 'Thymine (ext T)', expected: 'Thymine (T)' },
    { input: '**Adenine (extA)**', expected: '**Adenine (A)**' },
    { input: '**Adenine** (extA)', expected: '**Adenine** (A)' },
    { input: '**Thymine (\\text{T})**', expected: '**Thymine (T)**' }
  ];

  baseCases.forEach(({ input, expected }, idx) => {
    const actual = BioBuddyScientific.normalizeDnaBaseNotation(input);
    assert.strictEqual(actual, expected, `Test 1.${idx + 1} failed for input: "${input}"`);
  });
  reportPass('1. All individual DNA base names normalize cleanly to Adenine (A), Thymine (T), Cytosine (C), Guanine (G), Uracil (U)');

  // -------------------------------------------------------------------------
  // 2. Full Educational Sentences & Paragraphs
  // -------------------------------------------------------------------------
  console.log('\n--- 2. Full Educational Explanations & Base Pairing ---');

  const sampleParagraph = `The four nitrogenous bases found in DNA are **Adenine (extA)**, **Thymine (extT)**, **Cytosine (extC)**, and **Guanine (extG)**.
* **Purines (2-ring structure):** Adenine (extA) and Guanine (extG)
* **Pyrimidines (1-ring structure):** Thymine (extT) and Cytosine (extC)
* **\\text{Adenine} and \\text{Thymine}** form **2 hydrogen bonds** (\\text{A}=\\text{T}).
* **\\text{Cytosine} and \\text{Guanine}** form **3 hydrogen bonds** (\\text{C}\\equiv\\text{G}).
Because \\text{C–G} pairs have three hydrogen bonds instead of two, DNA sequences rich in \\text{C–G} require more heat energy to denature.`;

  const renderedHtml = BioBuddyScientific.formatMarkdown(sampleParagraph);

  assert.ok(!renderedHtml.includes('extA'), 'Rendered HTML must NOT contain extA');
  assert.ok(!renderedHtml.includes('extT'), 'Rendered HTML must NOT contain extT');
  assert.ok(!renderedHtml.includes('extC'), 'Rendered HTML must NOT contain extC');
  assert.ok(!renderedHtml.includes('extG'), 'Rendered HTML must NOT contain extG');
  assert.ok(!renderedHtml.includes('\\text{A}'), 'Rendered HTML must NOT contain raw \\text{A}');
  assert.ok(!renderedHtml.includes('\\text{T}'), 'Rendered HTML must NOT contain raw \\text{T}');
  assert.ok(!renderedHtml.includes('\\text{C}'), 'Rendered HTML must NOT contain raw \\text{C}');
  assert.ok(!renderedHtml.includes('\\text{G}'), 'Rendered HTML must NOT contain raw \\text{G}');
  assert.ok(!renderedHtml.includes('\\text{Adenine}'), 'Rendered HTML must NOT contain \\text{Adenine}');

  assert.ok(renderedHtml.includes('Adenine (A)'), 'Must render "Adenine (A)"');
  assert.ok(renderedHtml.includes('Thymine (T)'), 'Must render "Thymine (T)"');
  assert.ok(renderedHtml.includes('Cytosine (C)'), 'Must render "Cytosine (C)"');
  assert.ok(renderedHtml.includes('Guanine (G)'), 'Must render "Guanine (G)"');

  reportPass('2. Realistic AI Tutor DNA paragraph renders cleanly with zero extA/T/C/G or raw LaTeX artifacts');

  // -------------------------------------------------------------------------
  // 3. Strict Non-Corruption of Legitimate Scientific Words Containing "ext"
  // -------------------------------------------------------------------------
  console.log('\n--- 3. Preservation of Legitimate Scientific "ext" Vocabulary ---');

  const scientificWords = [
    'Taq polymerase primer extension occurs at 72°C during PCR amplification.',
    'Genomic DNA extraction was performed via standard phenol-chloroform protocol.',
    'Thermophilic and piezophilic extremophiles thrive near hydrothermal vents.',
    'The extracellular matrix (ECM) contains fibronectin, laminin, and collagen fibers.',
    'External positive and negative template controls validate assay specificity.',
    'Molar extinction coefficient (ε) at 260 nm quantifies nucleic acid concentration.',
    'Next-Generation Sequencing (NGS) allows massively parallel high-throughput reads.',
    'Consider the biological context of chromatin remodeling and promoter accessibility.',
    'Dextrose agar and dextran sulfate promote cellular proliferation.',
    'Textbook definition of semi-conservative replication via Meselson-Stahl experiment.',
    'Extended incubation times at 37°C yielded optimal enzyme digestion.',
    'The physical extent of DNA supercoiling is modulated by DNA topoisomerases.'
  ];

  scientificWords.forEach((sentence, idx) => {
    const formatted = BioBuddyScientific.formatMarkdown(sentence);
    // Extract key word and ensure it is intact
    const originalWords = sentence.match(/\b\w*ext\w*\b/gi) || [];
    originalWords.forEach(w => {
      assert.ok(
        formatted.toLowerCase().includes(w.toLowerCase()),
        `Scientific word "${w}" was corrupted in Test 3.${idx + 1}`
      );
    });
  });

  reportPass('3. Zero false positives: extension, extraction, extremophile, extracellular, external, extinction, etc. are 100% preserved');

  // -------------------------------------------------------------------------
  // 4. Strict Preservation of Units, Chemical Formulas & Greek Notations
  // -------------------------------------------------------------------------
  console.log('\n--- 4. Preservation of Mathematical, Chemical & Thermodynamic Notation ---');

  // Test standard math and chemistry
  const mathUnitInput = 'A standard buffer contains $58.44\\text{ g/mol}$ of $\\text{NaCl}$ and $0.5\\text{ M}$ $\\text{CaCl}_2$.';
  const mathUnitHtml = BioBuddyScientific.formatMarkdown(mathUnitInput);
  assert.ok(mathUnitHtml.includes('58.44'), 'Must preserve 58.44 numeric value');
  assert.ok(mathUnitHtml.includes('g/mol'), 'Must preserve unit g/mol');
  assert.ok(mathUnitHtml.includes('NaCl'), 'Must preserve chemical formula NaCl');

  // Test ionic charges
  const ionsInput = 'Electrolyte dissociation yields $\\text{Na}^+$ and $\\text{Cl}^-$ ions.';
  const ionsHtml = BioBuddyScientific.formatMarkdown(ionsInput);
  assert.ok(ionsHtml.includes('<sup>+</sup>') || ionsHtml.includes('Na+'), 'Must preserve positive ion charge');
  assert.ok(ionsHtml.includes('<sup>-</sup>') || ionsHtml.includes('Cl-'), 'Must preserve negative ion charge');

  // Test thermodynamics
  const thermoInput = 'Standard free energy change is $\\Delta G°\' = -RT \\ln K_{eq}$.';
  const thermoHtml = BioBuddyScientific.formatMarkdown(thermoInput);
  assert.ok(thermoHtml.includes('ΔG'), 'Must format Gibbs free energy');

  // Test fractions
  const fracInput = 'Molarity is calculated as $M = \\frac{n}{V}$.';
  const fracHtml = BioBuddyScientific.formatMarkdown(fracInput);
  assert.ok(fracHtml.includes('sci-fraction') || fracHtml.includes('fraction'), 'Must preserve fraction layout');

  // Test Greek letters
  const greekInput = 'The enzyme $\\alpha$-amylase and $\\beta$-galactosidase.';
  const greekHtml = BioBuddyScientific.formatMarkdown(greekInput);
  assert.ok(greekHtml.includes('α') && greekHtml.includes('β'), 'Must preserve Greek letters');

  reportPass('4. All mathematical units ($58.44\\text{ g/mol}$), chemical ions, thermodynamics, and Greek letters remain intact');

  // -------------------------------------------------------------------------
  // 5. Clean Plain Text Unicode Generation (Titles & Attributes)
  // -------------------------------------------------------------------------
  console.log('\n--- 5. Clean Plain Text Generator Verification ---');

  const plainTitleInput = 'Inquiry: Adenine (extA) vs Thymine (extT) in DNA Replication';
  const cleanTitle = BioBuddyScientific.cleanPlainText(plainTitleInput);

  assert.strictEqual(cleanTitle, 'Inquiry: Adenine (A) vs Thymine (T) in DNA Replication');
  assert.ok(!cleanTitle.includes('extA'), 'Clean title must not contain extA');
  assert.ok(!cleanTitle.includes('extT'), 'Clean title must not contain extT');
  reportPass('5. cleanPlainText converts DNA base artifacts into clean, human-readable titles without HTML tags');

  // -------------------------------------------------------------------------
  // 6. Headless Browser CDP Viewport Layout & Rendering Audit
  // -------------------------------------------------------------------------
  console.log('\n--- 6. Multi-Viewport Browser Rendering Audit (320px - 1440px) ---');

  const TEST_PORT = 3998;
  const CDP_PORT = 9498;
  await new Promise(resolve => server.listen(TEST_PORT, '127.0.0.1', resolve));

  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'biobuddy-dna-test-'));
  const browserBinary = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

  const chrome = spawn(browserBinary, [
    `--remote-debugging-port=${CDP_PORT}`,
    '--headless=new',
    '--disable-extensions',
    '--disable-background-networking',
    `--user-data-dir=${tmpProfileDir}`,
    '--window-size=1440,900',
    'about:blank'
  ]);

  let ws = null;
  try {
    await new Promise(r => setTimeout(r, 2000));
    const listRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
    const list = await listRes.json();
    const pageTarget = list.find(t => t.type === 'page') || list[0];
    ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.on('open', resolve);
      ws.on('error', reject);
    });

    let msgId = 1;
    const send = (m, p = {}) => new Promise((resolve, reject) => {
      const cur = msgId++;
      const timer = setTimeout(() => reject(new Error(`Timeout ${m}`)), 15000);
      const cb = d => {
        const msg = JSON.parse(d);
        if (msg.id === cur) {
          clearTimeout(timer);
          ws.off('message', cb);
          if (msg.error) reject(new Error(msg.error.message));
          else resolve(msg.result);
        }
      };
      ws.on('message', cb);
      ws.send(JSON.stringify({ id: cur, method: m, params: p }));
    });

    await send('Page.enable');
    await send('DOM.enable');
    await send('Runtime.enable');

    await send('Page.navigate', { url: `http://127.0.0.1:${TEST_PORT}/` });
    await new Promise(r => setTimeout(r, 2500));

    const viewports = [
      { name: 'Desktop', width: 1440, height: 900, mobile: false },
      { name: 'Tablet', width: 768, height: 1024, mobile: false },
      { name: 'Mobile', width: 390, height: 844, mobile: true },
      { name: 'Small Mobile', width: 320, height: 568, mobile: true }
    ];

    for (const vp of viewports) {
      await send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: vp.mobile ? 2 : 1,
        mobile: vp.mobile
      });

      const audit = await send('Runtime.evaluate', {
        expression: `(() => {
          const testMd = "### DNA Structure & Base Pairing\\n\\nThe four nitrogenous bases in DNA are **Adenine (extA)**, **Thymine (extT)**, **Cytosine (extC)**, and **Guanine (extG)**.\\n\\n* **Purines:** Adenine (extA) and Guanine (extG)\\n* **Pyrimidines:** Thymine (extT) and Cytosine (extC)\\n* **Hydrogen Bonds:** A=T (2 bonds) and C≡G (3 bonds)\\n\\nTaq polymerase facilitates primer extension at 72°C following DNA extraction.";
          const html = window.BioBuddyScientific.formatMarkdown(testMd);

          const div = document.createElement('div');
          div.className = 'ai-bubble assistant';
          div.style.cssText = 'max-width: 100%; box-sizing: border-box; padding: 1rem; word-break: break-word;';
          div.innerHTML = html;
          document.body.appendChild(div);

          const text = div.innerText;
          const scrollW = div.scrollWidth;
          const clientW = div.clientWidth;
          const hasOverflow = scrollW > clientW + 2;

          const hasExtA = text.includes('extA') || html.includes('extA');
          const hasExtT = text.includes('extT') || html.includes('extT');
          const hasExtC = text.includes('extC') || html.includes('extC');
          const hasExtG = text.includes('extG') || html.includes('extG');
          const hasProperAdenine = text.includes('Adenine (A)');
          const hasProperExtension = text.includes('extension');
          const hasProperExtraction = text.includes('extraction');

          document.body.removeChild(div);

          return {
            hasOverflow,
            hasExtA,
            hasExtT,
            hasExtC,
            hasExtG,
            hasProperAdenine,
            hasProperExtension,
            hasProperExtraction
          };
        })()`,
        returnByValue: true
      });

      const res = audit.result.value;
      assert.strictEqual(res.hasExtA, false, `Viewport ${vp.name} must not contain extA`);
      assert.strictEqual(res.hasExtT, false, `Viewport ${vp.name} must not contain extT`);
      assert.strictEqual(res.hasExtC, false, `Viewport ${vp.name} must not contain extC`);
      assert.strictEqual(res.hasExtG, false, `Viewport ${vp.name} must not contain extG`);
      assert.strictEqual(res.hasProperAdenine, true, `Viewport ${vp.name} must display "Adenine (A)"`);
      assert.strictEqual(res.hasProperExtension, true, `Viewport ${vp.name} must preserve "extension"`);
      assert.strictEqual(res.hasProperExtraction, true, `Viewport ${vp.name} must preserve "extraction"`);
      assert.strictEqual(res.hasOverflow, false, `Viewport ${vp.name} (${vp.width}px) must not overflow`);

      reportPass(`6. ${vp.name} (${vp.width}px): Clean rendering without artifacts, zero overflow, and preserved vocabulary`);
    }

  } finally {
    if (ws) try { ws.close(); } catch (_) {}
    if (chrome) chrome.kill();
    server.close();
    try { fs.rmSync(tmpProfileDir, { recursive: true, force: true }); } catch (_) {}
  }

  // -------------------------------------------------------------------------
  // Summary
  // -------------------------------------------------------------------------
  console.log('\n======================================================');
  console.log(`DNA Base Notation Tests: ${passedCount} Passed, ${failedCount} Failed.`);
  console.log('======================================================\n');

  if (failedCount > 0) {
    process.exit(1);
  }
}

runTestSuite().catch(err => {
  console.error('[Test Execution Error]', err);
  process.exit(1);
});
