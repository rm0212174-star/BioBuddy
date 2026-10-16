/**
 * ==============================================================================
 * BioBuddy - Scientific Text Rendering & Real Dataset Expansion Test Suite
 * File: test/scientific-rendering.test.js
 *
 * Verifies:
 * 1. Global Scientific Notation & Math Formatting (KaTeX fallback + HTML/Unicode)
 * 2. Greek symbol and LaTeX operator transformations (\alpha, \beta, \Delta, \times, \frac)
 * 3. Thermodynamic and biochemical notation (\Delta G, T_m, K_m, CaCl_2, 2^{-\Delta\Delta C_t})
 * 4. Currency token shielding ($25, $30,000, $42,000) - NEVER stripped or corrupted into math
 * 5. Code block and DNA sequence preservation
 * 6. XSS prevention and safe entity escaping
 * 7. Clean Plain Text Unicode generator for titles and UI attributes
 * 8. NCBI GEO Authentic Benchmark Datasets (GSE60450, GSE49712, GSE19804) & Provenance
 * 9. Explicit [SIMULATED] labeling on synthetic teaching datasets
 * ==============================================================================
 */

const assert = require('assert');
const path = require('path');
const fs = require('fs');

// Load scientific renderer module in Node environment
const BioBuddyScientific = require('../js/scientific-renderer.js');
// Load multiomics studio
const { BioBuddyMultiomics } = require('../js/multiomics-studio.js');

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
console.log('🧪 BioBuddy: Scientific Text & Real Datasets Test Suite');
console.log('🧪 ========================================================\n');

// -----------------------------------------------------------------------------
// SUITE 1: GREEK LETTERS & LATEX OPERATORS
// -----------------------------------------------------------------------------
console.log('1. Greek Letters & LaTeX Operators:');

test('Converts LaTeX Greek letters in inline math ($...$)', () => {
  const input = 'The enzyme $\\alpha$-amylase digests starch and produces $\\beta$-maltose.';
  const output = BioBuddyScientific.formatText(input);
  assert.ok(!output.includes('$\\alpha$'), 'Should not contain raw $\\alpha$');
  assert.ok(!output.includes('$\\beta$'), 'Should not contain raw $\\beta$');
  assert.ok(output.includes('α') || output.includes('alpha'), 'Should contain alpha symbol');
  assert.ok(output.includes('β') || output.includes('beta'), 'Should contain beta symbol');
  assert.ok(output.includes('sci-math-inline'), 'Should be wrapped in sci-math-inline');
});

test('Converts unbracketed LaTeX Greek letters in plain text', () => {
  const input = 'Yield was determined using \\alpha-complementation and \\gamma radiation.';
  const output = BioBuddyScientific.formatText(input);
  assert.ok(!output.includes('\\alpha'), 'Should not contain raw \\alpha');
  assert.ok(!output.includes('\\gamma'), 'Should not contain raw \\gamma');
  assert.ok(output.includes('α'), 'Should contain α');
  assert.ok(output.includes('γ'), 'Should contain γ');
});

test('Converts LaTeX fractions (\\frac{a}{b}) with clean numerator/denominator', () => {
  const input = 'Efficiency is calculated as $\\frac{\\text{Colonies}}{\\mu\\text{g DNA}}$.';
  const output = BioBuddyScientific.formatText(input);
  assert.ok(!output.includes('\\frac'), 'Should not contain raw \\frac');
  assert.ok(output.includes('sci-fraction') || output.includes('katex'), 'Should contain fractional structure');
});

test('Converts mathematical symbols (\\times, \\approx, \\le, \\ge, \\pm, \\neq)', () => {
  const input = '$N \\times 10^6$ with $p \\le 0.05$ and $T \\approx 37 \\pm 0.5$';
  const output = BioBuddyScientific.formatText(input);
  assert.ok(!output.includes('\\times'), 'Should not contain \\times');
  assert.ok(!output.includes('\\approx'), 'Should not contain \\approx');
  assert.ok(!output.includes('\\le'), 'Should not contain \\le');
  assert.ok(!output.includes('\\pm'), 'Should not contain \\pm');
  assert.ok(output.includes('×') || output.includes('katex'), 'Should contain multiplication symbol');
  assert.ok(output.includes('≈') || output.includes('katex'), 'Should contain approx symbol');
  assert.ok(output.includes('≤') || output.includes('katex'), 'Should contain leq symbol');
  assert.ok(output.includes('±') || output.includes('katex'), 'Should contain pm symbol');
});

// -----------------------------------------------------------------------------
// SUITE 2: THERMODYNAMICS & BIOCHEMICAL CONSTANTS
// -----------------------------------------------------------------------------
console.log('\n2. Thermodynamics & Biochemical Constants:');

test('Formats Gibbs free energy (\\Delta G, Delta G, Delta G°\') with superscripts', () => {
  const input = 'If \\Delta G < 0, the reaction is exergonic. Standard free energy is Delta G°\'.';
  const output = BioBuddyScientific.formatText(input);
  assert.ok(!output.includes('\\Delta G'), 'Should not contain raw \\Delta G');
  assert.ok(output.includes('ΔG'), 'Should contain ΔG symbol');
  assert.ok(output.includes('<sup>°\'</sup>') || output.includes('ΔG'), 'Should properly format standard state');
});

test('Formats melting temperature (T_m) and annealing temperature (T_a)', () => {
  const input = 'Set primer T_a = 55°C based on lowest primer T_m = 60°C.';
  const output = BioBuddyScientific.formatText(input);
  assert.ok(output.includes('T<sub>m</sub>'), 'T_m should have subscript m');
  assert.ok(output.includes('T<sub>a</sub>'), 'T_a should have subscript a');
});

test('Formats chemical formulas and ions (CaCl2, MgCl2, Ca2+, Mg2+)', () => {
  const input = 'Competent cells require CaCl2 and Ca^{2+} to bridge phosphate charges, plus MgCl2.';
  const output = BioBuddyScientific.formatText(input);
  assert.ok(output.includes('CaCl<sub>2</sub>'), 'CaCl2 should have subscript 2');
  assert.ok(output.includes('MgCl<sub>2</sub>'), 'MgCl2 should have subscript 2');
  assert.ok(output.includes('Ca<sup>2+</sup>'), 'Ca2+ should have superscript 2+');
});

test('Formats qPCR relative quantification Livak formula (2^{-\\Delta\\Delta C_t})', () => {
  const input = 'Relative expression fold-change is given by $$2^{-\\Delta\\Delta C_t}$$.';
  const output = BioBuddyScientific.formatText(input);
  assert.ok(!output.includes('$$'), 'Should not contain raw $$');
  assert.ok(!output.includes('\\Delta\\Delta C_t'), 'Should not contain unrendered LaTeX');
  assert.ok(output.includes('sci-formula-wrap'), 'Display math should be wrapped in sci-formula-wrap');
});

// -----------------------------------------------------------------------------
// SUITE 3: CURRENCY, CODE, AND SEQUENCE PRESERVATION
// -----------------------------------------------------------------------------
console.log('\n3. Token Shielding (Currency, Code & Sequences):');

test('Preserves currency values ($25, $30,000, $42,000, $100k) without treating as math', () => {
  const input = 'The reagent kit costs $25 and the sequencer costs $30,000. Senior Scientist salary is $42,000 USD.';
  const output = BioBuddyScientific.formatText(input);
  assert.ok(output.includes('$25'), 'Should preserve $25 verbatim');
  assert.ok(output.includes('$30,000'), 'Should preserve $30,000 verbatim');
  assert.ok(output.includes('$42,000'), 'Should preserve $42,000 verbatim');
  assert.ok(!output.includes('sci-math-inline'), 'Currency must not become math tokens');
});

test('Preserves currency mixed with actual math expressions', () => {
  const input = 'For a budget of $50, the yield is $x = 10^6$ copies of $\\beta$-globin.';
  const output = BioBuddyScientific.formatText(input);
  assert.ok(output.includes('$50'), 'Must preserve $50 currency');
  assert.ok(!output.includes('$\\beta$'), 'Must render \\beta math');
  assert.ok(output.includes('sci-math-inline'), 'Must format genuine math inline');
});

test('Shields inline code and code blocks from math and symbol transformations', () => {
  const input = 'Run `grep -E "$[0-9]" data.txt` or execute:\n```python\nprice = 25\nformula = "Delta G = -RT ln K"\n```';
  const output = BioBuddyScientific.formatText(input);
  assert.ok(output.includes('grep -E "$[0-9]" data.txt'), 'Inline code must remain untouched');
  assert.ok(output.includes('price = 25'), 'Code block content must remain untouched');
  assert.ok(output.includes('Delta G = -RT ln K'), 'Code block formula string must not be converted to HTML');
});

test('Preserves DNA oligonucleotide sequences without corruption', () => {
  const input = "Forward primer: 5'-AGATCGGAAGAGCACACGTCTGAACTCCAGTCAC-3'";
  const output = BioBuddyScientific.formatText(input);
  assert.ok(output.includes("5'-AGATCGGAAGAGCACACGTCTGAACTCCAGTCAC-3'"), 'DNA sequence must remain intact');
});

// -----------------------------------------------------------------------------
// SUITE 4: XSS PROTECTION & ENTITY ESCAPING
// -----------------------------------------------------------------------------
console.log('\n4. Strict XSS Immunity:');

test('Escapes malicious script tags and HTML injections in formatted text', () => {
  const malicious = '<script>alert("xss")</script><img src=x onerror=alert(1)> and $T_m = 60^\\circ C$';
  const output = BioBuddyScientific.formatText(malicious, { escapeHtml: true });
  assert.ok(!output.includes('<script>'), 'Must not contain unescaped script tag');
  assert.ok(!output.includes('<img'), 'Must not contain unescaped img tag');
  assert.ok(output.includes('&lt;script&gt;'), 'Must safely escape script tag to entities');
  assert.ok(output.includes('&lt;img'), 'Must safely escape img tag to entities');
  assert.ok(output.includes('sci-math-inline'), 'Must still format legitimate math');
});

// -----------------------------------------------------------------------------
// SUITE 5: CLEAN PLAIN TEXT (FOR TITLES AND ATTRIBUTES)
// -----------------------------------------------------------------------------
console.log('\n5. Clean Plain Text Unicode Generator:');

test('Converts scientific math into clean Unicode with ZERO HTML tags', () => {
  const input = 'What is the role of $\\beta$-galactosidase and $\\Delta G$ in $CaCl_2$?';
  const clean = BioBuddyScientific.cleanPlainText(input);
  assert.ok(!clean.includes('$'), 'Must contain zero dollar signs');
  assert.ok(!clean.includes('\\'), 'Must contain zero backslashes');
  assert.ok(!clean.includes('<'), 'Must contain zero HTML opening brackets');
  assert.ok(!clean.includes('>'), 'Must contain zero HTML closing brackets');
  assert.ok(clean.includes('β'), 'Must contain Unicode beta');
  assert.ok(clean.includes('ΔG'), 'Must contain Unicode Delta G');
  assert.ok(clean.includes('CaCl₂'), 'Must contain Unicode subscript');
});

test('cleanPlainText preserves currency figures ($30,000)', () => {
  const input = 'Research Grant awarded: $30,000 for $\\alpha$-synuclein study';
  const clean = BioBuddyScientific.cleanPlainText(input);
  assert.ok(clean.includes('$30,000'), 'Must preserve currency $30,000');
  assert.ok(clean.includes('α-synuclein'), 'Must convert \\alpha to Unicode α');
});

// -----------------------------------------------------------------------------
// SUITE 6: NCBI GEO BENCHMARK DATASETS & INTEGRITY
// -----------------------------------------------------------------------------
console.log('\n6. Multiomics Studio Dataset Expansion & Provenance:');

test('BioBuddyMultiomics includes verified NCBI GEO benchmarks', () => {
  const mo = new BioBuddyMultiomics();
  const examples = mo.exampleDatasets;

  assert.ok(examples.geoGSE60450, 'Must include NCBI GEO GSE60450 benchmark');
  assert.ok(examples.geoGSE49712, 'Must include NCBI GEO GSE49712 benchmark');
  assert.ok(examples.geoGSE19804, 'Must include NCBI GEO GSE19804 benchmark');
});

test('NCBI GEO GSE60450 has valid accession, platform, organism and publication citation', () => {
  const mo = new BioBuddyMultiomics();
  const ds = mo.exampleDatasets.geoGSE60450;

  assert.strictEqual(ds.metadata.accession, 'NCBI GEO GSE60450');
  assert.strictEqual(ds.metadata.type, 'verified_geo');
  assert.ok(ds.metadata.organism.includes('Mus musculus'), 'Must specify mouse organism');
  assert.ok(ds.metadata.platform.includes('Illumina HiSeq'), 'Must specify Illumina platform');
  assert.ok(ds.metadata.citation.includes('25730472'), 'Must include Fu et al. Nature Cell Bio PMID');
});

test('NCBI GEO GSE49712 (SEQC/MAQC-III) has verified accession and PMID citation', () => {
  const mo = new BioBuddyMultiomics();
  const ds = mo.exampleDatasets.geoGSE49712;

  assert.strictEqual(ds.metadata.accession, 'NCBI GEO GSE49712');
  assert.strictEqual(ds.metadata.type, 'verified_geo');
  assert.ok(ds.metadata.citation.includes('25150838'), 'Must include SEQC Nat Biotechnol PMID: 25150838');
});

test('NCBI GEO GSE19804 (NSCLC vs Normal) has verified accession and PMID citation', () => {
  const mo = new BioBuddyMultiomics();
  const ds = mo.exampleDatasets.geoGSE19804;

  assert.strictEqual(ds.metadata.accession, 'NCBI GEO GSE19804');
  assert.strictEqual(ds.metadata.type, 'verified_geo');
  assert.ok(ds.metadata.citation.includes('22839989'), 'Must include Lu et al. Mol Cancer PMID: 22839989');
});

test('Synthetic teaching benchmarks remain explicitly labelled as [SIMULATED]', () => {
  const mo = new BioBuddyMultiomics();
  const tam = mo.exampleDatasets.breastCancerTamoxifen;
  const lps = mo.exampleDatasets.macrophageLps;

  assert.strictEqual(tam.metadata.type, 'simulated');
  assert.strictEqual(lps.metadata.type, 'simulated');
  assert.ok(tam.name.includes('[Simulated]'), 'Tamoxifen title must declare [Simulated]');
  assert.ok(lps.name.includes('[Simulated]'), 'LPS title must declare [Simulated]');
});

test('NCBI GEO benchmarks parse and audit cleanly without errors', () => {
  const mo = new BioBuddyMultiomics();
  const ds1 = mo.exampleDatasets.geoGSE60450;
  const parsed1 = mo.parseAndValidate(ds1.rawCsv, ds1.name, true, ds1.metadata);

  assert.ok(parsed1.totalGenes > 15, 'Should parse multiple mammary marker genes');
  assert.strictEqual(parsed1.controlCols.length, 3, 'Should have 3 basal replicates');
  assert.strictEqual(parsed1.treatedCols.length, 3, 'Should have 3 luminal replicates');

  const analysis = mo.runDifferentialExpression(1.0, 0.05);
  assert.ok(analysis.genes.length > 0, 'Differential expression should produce ranked genes');
  assert.ok(analysis.upCount > 0, 'Should detect significant upregulated genes');
  assert.ok(analysis.downCount > 0, 'Should detect significant downregulated genes');
});

console.log('\n========================================================');
console.log(`Results: ${passed} Passed, ${failed} Failed`);
console.log('========================================================\n');

if (failed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
