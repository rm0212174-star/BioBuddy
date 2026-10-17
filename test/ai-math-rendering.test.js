/**
 * ==============================================================================
 * BioBuddy - AI Markdown, Dollar Signs & Scientific Equation Rendering Test Suite
 * File: test/ai-math-rendering.test.js
 *
 * Mandatory Tests (Section 9):
 * 1.  `#### Step 1` renders as a heading without visible hash markers.
 * 2.  `$58.44\\text{ g}$` renders as mathematical notation.
 * 3.  `$\\text{Na}^+$` renders with the correct ionic charge.
 * 4.  `$\\frac{n}{V}$` renders correctly with numerator and denominator.
 * 5.  `$$...$$` display equations render correctly in dedicated formula wrappers.
 * 6.  Ordinary currency text such as `$50` and `$30,000` is not corrupted.
 * 7.  Chemical formulas and units remain scientifically correct (e.g., NaCl intact, Na+ charged).
 * 8.  Malformed LaTeX falls back gracefully without crashing.
 * 9.  Markdown and HTML injection attempts cannot execute scripts (XSS immunity).
 * 10. Saved chat history renders correctly upon retrieval and display.
 * 11. Streaming chunks finalize with well-formed, complete markdown and equations.
 * 12. Question Bank and Exam Prep explanation views use safe scientific rendering.
 * 13. Mobile equations and tables are shielded with responsive scrolling (no page overflow).
 * 14. Existing AI functionality, offline topics, and chat pipeline remain fully operational.
 * ==============================================================================
 */

const assert = require('assert');
const path = require('path');
const fs = require('fs');

// Load scientific renderer
const BioBuddyScientific = require('../js/scientific-renderer.js');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${name}`);
    console.error(`    Error: ${err.message}`);
    failed++;
  }
}

console.log('\n🧪 ========================================================');
console.log('🧪 BioBuddy: AI Markdown & Scientific Equation Test Suite');
console.log('🧪 ========================================================\n');

// -----------------------------------------------------------------------------
// TEST 1: Heading markers (#### Step 1)
// -----------------------------------------------------------------------------
test('Test 1: #### Step 1 renders as an H4 heading without visible hash markers', () => {
  const input = '#### Step 1: Find the molar mass of sodium chloride';
  const html = BioBuddyScientific.formatMarkdown(input);

  assert.ok(!html.includes('####'), 'Should not contain raw #### markers');
  assert.ok(html.includes('<h4') && html.includes('</h4>'), 'Should contain an <h4> tag');
  assert.ok(html.includes('Step 1: Find the molar mass'), 'Should preserve heading text');
  assert.ok(html.includes('ai-msg-h4'), 'Should include ai-msg-h4 class for styling');
});

// -----------------------------------------------------------------------------
// TEST 2: Mathematical notation ($58.44\text{ g}$)
// -----------------------------------------------------------------------------
test('Test 2: $58.44\\text{ g}$ renders as mathematical notation', () => {
  const input = 'We begin with $58.44\\text{ g}$ of pure solute.';
  const html = BioBuddyScientific.formatMarkdown(input);

  assert.ok(!html.includes('$58.44'), 'Should not contain raw opening dollar sign and digits');
  assert.ok(!html.includes('\\text{ g}'), 'Should not contain raw \\text command');
  assert.ok(html.includes('sci-math-inline'), 'Should be wrapped in sci-math-inline span');
  assert.ok(html.includes('58.44'), 'Should contain the numeric value 58.44');
  assert.ok(html.includes('g'), 'Should contain unit g');
});

// -----------------------------------------------------------------------------
// TEST 3: Chemical ion charges ($\text{Na}^+$ and $\text{Cl}^-$)
// -----------------------------------------------------------------------------
test('Test 3: $\\text{Na}^+$ renders with correct ionic charge without corrupting NaCl', () => {
  const input = 'Dissociation of $\\text{NaCl}$ yields $\\text{Na}^+$ and $\\text{Cl}^-$ ions.';
  const html = BioBuddyScientific.formatMarkdown(input);

  assert.ok(!html.includes('\\text{Na}'), 'Should not contain raw LaTeX');
  assert.ok(!html.includes('\\text{Cl}'), 'Should not contain raw LaTeX');
  assert.ok(html.includes('Na<sup>+</sup>') || html.includes('Na+') || html.includes('<sup>+</sup>'), 'Should show positive ion charge');
  assert.ok(html.includes('Cl<sup>-</sup>') || html.includes('Cl-') || html.includes('<sup>-</sup>'), 'Should show negative ion charge');
  // Ensure NaCl did not get turned into Na+Cl
  assert.ok(!html.includes('Na<sup>+</sup>Cl'), 'NaCl must not be corrupted to Na+Cl');
});

// -----------------------------------------------------------------------------
// TEST 4: Fraction formatting ($\frac{n}{V}$)
// -----------------------------------------------------------------------------
test('Test 4: $\\frac{n}{V}$ renders correctly with numerator and denominator', () => {
  const input = 'Molarity is defined as $M = \\frac{n}{V}$.';
  const html = BioBuddyScientific.formatMarkdown(input);

  assert.ok(!html.includes('\\frac'), 'Should not contain raw \\frac command');
  assert.ok(html.includes('sci-fraction'), 'Should contain sci-fraction container');
  assert.ok(html.includes('sci-num') && html.includes('>n<'), 'Should contain numerator n');
  assert.ok(html.includes('sci-den') && html.includes('>V<'), 'Should contain denominator V');
});

// -----------------------------------------------------------------------------
// TEST 5: Display equations ($$...$$)
// -----------------------------------------------------------------------------
test('Test 5: $$...$$ display equations render in dedicated formula wrapper', () => {
  const input = '$$\\text{Molarity} = \\frac{\\text{moles}}{\\text{solution volume}} = \\frac{1.00\\text{ mol}}{2.0\\text{ L}} = 0.50\\text{ mol/L}$$';
  const html = BioBuddyScientific.formatMarkdown(input);

  assert.ok(!html.includes('$$'), 'Should not contain raw $$ delimiters');
  assert.ok(html.includes('sci-formula-wrap'), 'Should be wrapped in sci-formula-wrap container');
  assert.ok(html.includes('sci-math-block'), 'Should contain sci-math-block');
  assert.ok(html.includes('sci-fraction'), 'Should render fractions inside equation');
  assert.ok(html.includes('0.50'), 'Should contain calculated value 0.50');
});

// -----------------------------------------------------------------------------
// TEST 6: Ordinary currency preservation ($50, $30,000)
// -----------------------------------------------------------------------------
test('Test 6: Ordinary currency text such as $50 and $30,000 is preserved verbatim', () => {
  const input = 'The reagent costs $50, and our laboratory received a $30,000 federal grant.';
  const html = BioBuddyScientific.formatMarkdown(input);

  assert.ok(html.includes('$50'), 'Should preserve $50 with dollar sign intact');
  assert.ok(html.includes('$30,000'), 'Should preserve $30,000 with dollar sign intact');
  assert.ok(!html.includes('sci-math-inline">$50'), 'Currency should not be treated as a math equation');

  // Also verify cleanPlainText preserves currency
  const plain = BioBuddyScientific.cleanPlainText(input);
  assert.ok(plain.includes('$50'), 'cleanPlainText must preserve $50');
  assert.ok(plain.includes('$30,000'), 'cleanPlainText must preserve $30,000');
});

// -----------------------------------------------------------------------------
// TEST 7: Chemical formulas and units remain scientifically correct
// -----------------------------------------------------------------------------
test('Test 7: Chemical formulas and units remain scientifically correct', () => {
  const input = 'Prepare a solution with 58.44 g/mol NaCl, 10 mM CaCl2, and 5 mM MgCl2.';
  const html = BioBuddyScientific.formatMarkdown(input);

  assert.ok(html.includes('58.44 g/mol'), 'Should preserve unit g/mol');
  assert.ok(html.includes('NaCl'), 'Compound NaCl must remain intact');
  assert.ok(html.includes('CaCl<sub>2</sub>'), 'CaCl2 should have subscript 2');
  assert.ok(html.includes('MgCl<sub>2</sub>'), 'MgCl2 should have subscript 2');
});

// -----------------------------------------------------------------------------
// TEST 8: Malformed LaTeX fallback
// -----------------------------------------------------------------------------
test('Test 8: Malformed LaTeX falls back gracefully without throwing', () => {
  const malformedInputs = [
    'Unclosed inline $\\frac{a}{b and some text',
    'Unclosed display $$\\sqrt{x',
    'Malformed fraction $\\frac{single_arg}$ and $\\text{broken',
    'Null or empty math: $   $ and $$ $$'
  ];

  for (const text of malformedInputs) {
    assert.doesNotThrow(() => {
      const result = BioBuddyScientific.formatMarkdown(text);
      assert.strictEqual(typeof result, 'string');
      assert.ok(result.length > 0);
    }, `Failed gracefully on: ${text}`);
  }
});

// -----------------------------------------------------------------------------
// TEST 9: Markdown and HTML injection security (XSS immunity)
// -----------------------------------------------------------------------------
test('Test 9: Markdown and HTML injection attempts cannot execute scripts', () => {
  const malicious = [
    '<script>alert("xss")</script>',
    '<img src="x" onerror="alert(1)">',
    '[Click me](javascript:alert(1))',
    '<iframe src="evil.com"></iframe>',
    '"><script src="//evil.com/payload.js"></script>'
  ];

  for (const attack of malicious) {
    const safeHtml = BioBuddyScientific.formatMarkdown(attack);
    assert.ok(!safeHtml.toLowerCase().includes('<script>'), 'Must disallow executable <script>');
    assert.ok(!safeHtml.toLowerCase().includes('onerror='), 'Must neutralize onerror handler');
    assert.ok(!safeHtml.toLowerCase().includes('javascript:'), 'Must neutralize javascript: URIs');
    assert.ok(!safeHtml.toLowerCase().includes('<iframe'), 'Must neutralize iframes');
  }
});

// -----------------------------------------------------------------------------
// TEST 10: Saved chat history renders correctly
// -----------------------------------------------------------------------------
test('Test 10: Saved chat history renders correctly upon retrieval and display', () => {
  // Simulate saved message payload in localStorage/database
  const savedMessage = {
    role: 'assistant',
    content: `### Solution Protocol\n\n#### Step 1: Weigh solute\nMeasure $58.44\\text{ g}$ of $\\text{NaCl}$.\n\n$$\\text{Molarity} = \\frac{1.00\\text{ mol}}{2.0\\text{ L}} = 0.50\\text{ M}$$\n\nTotal solution volume is $2.0\\text{ L}$.`,
    timestamp: Date.now()
  };

  const rendered = BioBuddyScientific.formatMarkdown(savedMessage.content);

  assert.ok(rendered.includes('<h3'), 'Should render H3 header');
  assert.ok(rendered.includes('<h4'), 'Should render H4 header');
  assert.ok(!rendered.includes('###'), 'Zero raw ###');
  assert.ok(!rendered.includes('####'), 'Zero raw ####');
  assert.ok(rendered.includes('sci-formula-wrap'), 'Should render formula wrap');
  assert.ok(rendered.includes('0.50'), 'Should contain molarity 0.50');
  assert.ok(!rendered.includes('\\text{'), 'No unrendered \\text commands');
});

// -----------------------------------------------------------------------------
// TEST 11: Streaming responses finish with complete markdown and equations
// -----------------------------------------------------------------------------
test('Test 11: Streaming responses finish with complete markdown and equations', () => {
  // Simulate chunks arriving incrementally
  const chunks = [
    '#### Step 1: Find ',
    'the molar mass\n\n',
    'Molar mass of $\\text{NaCl}$ = $58.44\\text{ g/mol}$.\n\n',
    '$$\\text{M} = \\frac{1.00}{2.0} = 0.50\\text{ M}$$'
  ];

  let accumulated = '';
  for (const chunk of chunks) {
    accumulated += chunk;
  }

  // Once streaming completes, format accumulated text
  const finalHtml = BioBuddyScientific.formatMarkdown(accumulated);

  assert.ok(finalHtml.includes('<h4'), 'Completed stream renders H4');
  assert.ok(!finalHtml.includes('####'), 'Completed stream has no raw hash markers');
  assert.ok(finalHtml.includes('sci-formula-wrap'), 'Completed stream renders formula block');
  assert.ok(!finalHtml.includes('\\frac'), 'Completed stream has no unrendered fractions');
});

// -----------------------------------------------------------------------------
// TEST 12: Question Bank and Exam Prep explanation views
// -----------------------------------------------------------------------------
test('Test 12: Question Bank and Exam Prep explanation views use safe scientific rendering', () => {
  const examPrepExplanation = 'According to the Nernst equation: $$\\Delta G = \\Delta G^\\circ + RT \\ln(Q)$$ At equilibrium, $\\Delta G = 0$.';
  const rendered = BioBuddyScientific.formatMarkdown(examPrepExplanation);

  assert.ok(rendered.includes('sci-formula-wrap'), 'Exam prep formula rendered in formula wrapper');
  assert.ok(!rendered.includes('$$'), 'Display delimiters removed');
  assert.ok(rendered.includes('ΔG') || rendered.includes('Delta G'), 'Greek Delta formatted');

  const qbQuestion = 'What is the pH of a solution with $[H^+] = 1.0 \\times 10^{-7}\\text{ M}$?';
  const qbRendered = BioBuddyScientific.formatText(qbQuestion);

  assert.ok(qbRendered.includes('sci-math-inline'), 'Inline math in question rendered');
  assert.ok(!qbRendered.includes('\\times'), 'LaTeX times converted');
});

// -----------------------------------------------------------------------------
// TEST 13: Mobile equations do not create horizontal overflow
// -----------------------------------------------------------------------------
test('Test 13: Mobile equations and tables are styled for responsive scrolling', () => {
  const css = fs.readFileSync(path.join(__dirname, '..', 'css', 'style.css'), 'utf8');

  // Verify responsive formula wrapper styles
  assert.ok(css.includes('.sci-formula-wrap'), 'CSS defines .sci-formula-wrap');
  assert.ok(css.includes('overflow-x: auto'), 'CSS specifies overflow-x: auto for scroll');
  assert.ok(css.includes('-webkit-overflow-scrolling: touch'), 'CSS specifies smooth touch scrolling');

  // Verify responsive table wrapper styles
  assert.ok(css.includes('.ai-table-wrap'), 'CSS defines .ai-table-wrap');
  assert.ok(css.includes('max-width: 100%'), 'CSS limits maximum width to 100%');

  // Verify KaTeX display wrapper styles
  assert.ok(css.includes('.katex-display'), 'CSS defines .katex-display');
});

// -----------------------------------------------------------------------------
// TEST 14: Existing AI functionality and curated topics
// -----------------------------------------------------------------------------
test('Test 14: Existing AI offline topics and calculation examples are fully functional', () => {
  // Load AI Assistant code
  const aiCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'ai-assistant.js'), 'utf8');

  assert.ok(aiCode.includes("'nacl':"), 'ai-assistant.js includes nacl curated topic');
  assert.ok(aiCode.includes('58.44'), 'Includes 58.44 g calculation');
  assert.ok(aiCode.includes('2.0'), 'Includes 2.0 L solution volume');
  assert.ok(aiCode.includes('0.50 M NaCl'), 'Includes 0.50 M NaCl answer');
  assert.ok(aiCode.includes('entire final solution'), 'Explicitly notes 2.0 L is entire solution volume');

  // Verify formatMarkdown delegation
  assert.ok(aiCode.includes('formatMarkdown') && (aiCode.includes('sci.formatMarkdown') || aiCode.includes('BioBuddyScientific.formatMarkdown')), 'ai-assistant delegates to BioBuddyScientific.formatMarkdown');
});

console.log('========================================================');
console.log(`Results: ${passed} Passed, ${failed} Failed`);
console.log('========================================================\n');

if (failed > 0) {
  process.exit(1);
}
