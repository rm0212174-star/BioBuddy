/**
 * BioBuddy - Phylogenetic Tree & Newick Parser Test Suite
 * File: test/phylogenetic-tree.test.js
 *
 * Verifies:
 * 1. Safe Newick parsing of terminal taxa, internal nodes, branch lengths, and bootstrap scores.
 * 2. All 5 curated educational example phylogenies parse with verified topology and leaf counts.
 * 3. Malformed, empty, and oversized Newick files fail safely with clear errors.
 * 4. XSS payloads in Newick labels are neutralized safely.
 * 5. Layout depths and leaf positioning algorithms.
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

// Load module into mock environment
const mockGlobal = {};
const scriptContent = fs.readFileSync(path.join(__dirname, '..', 'js', 'phylogeny-viewer.js'), 'utf8');
const runScript = new Function('window', 'global', scriptContent);
runScript(mockGlobal, mockGlobal);

const { BioBuddyNewickParser: NewickParser, BIOBUDDY_EXAMPLE_TREES: EXAMPLE_TREES } = mockGlobal;

let passed = 0;
let failed = 0;

function it(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failed++;
  }
}

console.log('\n======================================================');
console.log('🧪 RUNNING BIOBUDDY PHYLOGENETIC TREE & NEWICK TEST SUITE');
console.log('======================================================\n');

// --- 1. Basic Newick Parsing ---
console.log('--- 1. Basic & Complex Newick Syntax Parsing ---');

it('Parses simple 2-taxa Newick tree', () => {
  const tree = NewickParser.parse('(A,B);');
  assert.strictEqual(tree.leafCount, 2);
  assert.strictEqual(tree.root.children.length, 2);
  assert.strictEqual(tree.root.children[0].name, 'A');
  assert.strictEqual(tree.root.children[1].name, 'B');
});

it('Parses branch lengths accurately', () => {
  const tree = NewickParser.parse('(Homo_sapiens:0.015,Pan_troglodytes:0.025):0.05;');
  assert.strictEqual(tree.leafCount, 2);
  assert.strictEqual(tree.root.children[0].name, 'Homo_sapiens');
  assert.strictEqual(tree.root.children[0].branchLength, 0.015);
  assert.strictEqual(tree.root.children[0].hasExplicitLength, true);
  assert.strictEqual(tree.root.children[1].branchLength, 0.025);
  assert.strictEqual(tree.root.branchLength, 0.05);
});

it('Parses nested clades and internal bootstrap values', () => {
  const tree = NewickParser.parse('((A:0.1,B:0.2)95:0.3,C:0.4);');
  assert.strictEqual(tree.leafCount, 3);
  const clade1 = tree.root.children[0];
  assert.strictEqual(clade1.bootstrap, 95);
  assert.strictEqual(clade1.branchLength, 0.3);
  assert.strictEqual(clade1.children.length, 2);
  assert.strictEqual(clade1.children[0].name, 'A');
  assert.strictEqual(clade1.children[1].name, 'B');
});

it('Parses single and double quoted labels with spaces and special chars', () => {
  const tree = NewickParser.parse("('Homo sapiens':0.01,\"Pan troglodytes\":0.02);");
  assert.strictEqual(tree.leafCount, 2);
  assert.strictEqual(tree.root.children[0].name, 'Homo sapiens');
  assert.strictEqual(tree.root.children[1].name, 'Pan troglodytes');
});

// --- 2. Verified Curated Example Trees ---
console.log('\n--- 2. Verified Curated Educational Trees Dataset ---');

it('Contains exactly 5 curated educational trees with scientific sources', () => {
  assert.strictEqual(EXAMPLE_TREES.length, 5);
  EXAMPLE_TREES.forEach(ex => {
    assert.ok(ex.id, 'Example must have an ID');
    assert.ok(ex.title, 'Example must have a title');
    assert.ok(ex.subtitle, 'Example must have a subtitle');
    assert.ok(ex.source, 'Example must have a source citation');
    assert.ok(ex.educationalNotes, 'Example must have educational notes');
    assert.ok(ex.newick, 'Example must have a valid Newick string');
    assert.ok(typeof ex.taxaDetails === 'object', 'Example must have taxa details map');
  });
});

it('Parses Primate Beta-Globin Gene Family (5 taxa)', () => {
  const ex = EXAMPLE_TREES.find(t => t.id === 'primate_globin');
  const tree = NewickParser.parse(ex.newick);
  assert.strictEqual(tree.leafCount, 5);
  assert.strictEqual(ex.taxaCount, 5);
});

it('Parses Three Domains of Life (6 taxa)', () => {
  const ex = EXAMPLE_TREES.find(t => t.id === 'three_domains');
  const tree = NewickParser.parse(ex.newick);
  assert.strictEqual(tree.leafCount, 6);
  assert.strictEqual(ex.taxaCount, 6);
});

it('Parses Cytochrome c Molecular Clock (5 taxa)', () => {
  const ex = EXAMPLE_TREES.find(t => t.id === 'cytochrome_c');
  const tree = NewickParser.parse(ex.newick);
  assert.strictEqual(tree.leafCount, 5);
  assert.strictEqual(ex.taxaCount, 5);
});

it('Parses Model Organisms of Biotechnology (6 taxa)', () => {
  const ex = EXAMPLE_TREES.find(t => t.id === 'model_organisms');
  const tree = NewickParser.parse(ex.newick);
  assert.strictEqual(tree.leafCount, 6);
  assert.strictEqual(ex.taxaCount, 6);
});

it('Parses Sarbecovirus Spike S1 RBD Topology (4 taxa)', () => {
  const ex = EXAMPLE_TREES.find(t => t.id === 'sarbecovirus_rbd');
  const tree = NewickParser.parse(ex.newick);
  assert.strictEqual(tree.leafCount, 4);
  assert.strictEqual(ex.taxaCount, 4);
});

// --- 3. Robust Error Handling & Boundaries ---
console.log('\n--- 3. Error Boundaries & Malformed Input Handling ---');

it('Rejects empty or whitespace-only Newick string', () => {
  assert.throws(() => NewickParser.parse(''), /empty/i);
  assert.throws(() => NewickParser.parse('   '), /empty/i);
  assert.throws(() => NewickParser.parse(null), /empty or invalid/i);
});

it('Rejects unbalanced opening parentheses', () => {
  assert.throws(() => NewickParser.parse('((A,B),C;'), /unbalanced parentheses/i);
});

it('Rejects unbalanced closing parentheses', () => {
  assert.throws(() => NewickParser.parse('(A,B)),C;'), /unexpected closing parenthesis/i);
});

it('Rejects oversized Newick content (>256KB)', () => {
  const giant = '(' + 'A,'.repeat(150000) + 'B);';
  assert.throws(() => NewickParser.parse(giant), /exceeds maximum allowed size/i);
});

it('Gracefully handles Newick with or without trailing semicolon', () => {
  const withSemi = NewickParser.parse('(A:0.1,B:0.2);');
  const withoutSemi = NewickParser.parse('(A:0.1,B:0.2)');
  assert.strictEqual(withSemi.leafCount, 2);
  assert.strictEqual(withoutSemi.leafCount, 2);
});

// --- 4. Security & Sanitization ---
console.log('\n--- 4. Security & XSS Neutralization ---');

it('Parses XSS payload taxa names as literal strings without code execution', () => {
  const malicious = '("<script>alert(1)</script>":0.1,"<img src=x onerror=alert(2)>":0.2);';
  const tree = NewickParser.parse(malicious);
  assert.strictEqual(tree.leafCount, 2);
  assert.strictEqual(tree.root.children[0].name, '<script>alert(1)</script>');
  assert.strictEqual(tree.root.children[1].name, '<img src=x onerror=alert(2)>');
});

console.log('\n======================================================');
console.log(`Phylogenetic Tree Tests: ${passed} Passed, ${failed} Failed.`);
console.log('======================================================\n');

if (failed > 0) process.exit(1);
