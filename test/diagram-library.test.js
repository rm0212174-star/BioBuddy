/**
 * ==============================================================================
 * BioBuddy - Scientific Diagram Library Test Suite
 * File: test/diagram-library.test.js
 * ==============================================================================
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

console.log('🧪 Starting BioBuddy Scientific Diagram Library Test Suite...\n');

// 1. Set up clean browser-like global environment
global.window = {};
const dataFile = path.resolve(__dirname, '../js/diagrams-data.js');
const fileContent = fs.readFileSync(dataFile, 'utf8');
eval(fileContent);

let passed = 0;
let failed = 0;

function runTest(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}\n     ${err.message}`);
    failed++;
  }
}

const diagrams = window.BIOBUDDY_DIAGRAMS;
const categories = window.BIOBUDDY_DIAGRAM_CATEGORIES;
const map = window.BIOBUDDY_DIAGRAM_MAP;

// Category definitions
const EXPECTED_CATEGORIES = [
  'All',
  'Molecular Biology and Genetics',
  'Biotechnology Techniques',
  'Biochemistry and Metabolism',
  'Cell Biology and Immunology',
  'Microbiology and Bioprocessing',
  'Environmental Biotechnology'
];

const EXPECTED_COUNTS_BY_CATEGORY = {
  'Molecular Biology and Genetics': 6,
  'Biotechnology Techniques': 9,
  'Biochemistry and Metabolism': 5,
  'Cell Biology and Immunology': 17,
  'Microbiology and Bioprocessing': 11,
  'Environmental Biotechnology': 8
};

// Test Suite: Library Totals & Category Integrity
runTest('Exactly 56 verified scientific diagrams defined in master dataset', () => {
  assert.ok(Array.isArray(diagrams), 'BIOBUDDY_DIAGRAMS must be an array');
  assert.strictEqual(diagrams.length, 56, `Expected exactly 56 diagrams, got ${diagrams.length}`);
});

runTest('Diagram categories defined with exactly 7 elements starting with "All"', () => {
  assert.ok(Array.isArray(categories), 'BIOBUDDY_DIAGRAM_CATEGORIES must be an array');
  assert.deepStrictEqual(categories, EXPECTED_CATEGORIES);
});

runTest('Category distribution matches curriculum mandate', () => {
  Object.entries(EXPECTED_COUNTS_BY_CATEGORY).forEach(([cat, expectedCount]) => {
    const actual = diagrams.filter(d => d.category === cat).length;
    assert.strictEqual(
      actual,
      expectedCount,
      `Category "${cat}" expected ${expectedCount} diagrams, found ${actual}`
    );
  });
});

runTest('Diagram lookup map contains all 56 diagrams indexed by unique ID', () => {
  assert.ok(map && typeof map === 'object', 'BIOBUDDY_DIAGRAM_MAP must be an object');
  assert.strictEqual(Object.keys(map).length, 56);
  diagrams.forEach(d => {
    assert.ok(d.id, 'Every diagram must have an id');
    assert.strictEqual(map[d.id], d, `Map lookup for ${d.id} must return matching diagram object`);
  });
});

runTest('Unique numbering from 1 to 56 with no duplicates', () => {
  const numbers = diagrams.map(d => d.number);
  const uniqueNumbers = new Set(numbers);
  assert.strictEqual(uniqueNumbers.size, 56, 'Each diagram must have a unique number');
  for (let i = 1; i <= 56; i++) {
    assert.ok(numbers.includes(i), `Number ${i} must exist in diagrams`);
  }
});

// Test Suite: Individual Diagram Schema & Structure
const requiredFields = [
  'id', 'number', 'title', 'category', 'categoryIcon', 'keywords',
  'overview', 'svg', 'components', 'mechanism', 'keyFacts',
  'commonMistakes', 'mcqs', 'vivaQuestions'
];

runTest('All 56 diagrams possess required fields and valid schema', () => {
  diagrams.forEach(d => {
    requiredFields.forEach(field => {
      assert.ok(
        d[field] !== undefined && d[field] !== null,
        `Diagram "${d.id}" missing required field "${field}"`
      );
    });
    assert.ok(typeof d.title === 'string' && d.title.trim().length > 0);
    assert.ok(typeof d.overview === 'string' && d.overview.trim().length > 50, `Overview too short for ${d.id}`);
    assert.ok(Array.isArray(d.keywords) && d.keywords.length >= 3, `Keywords must have >= 3 tags for ${d.id}`);
  });
});

runTest('All 56 diagrams have valid, responsive inline SVG strings', () => {
  diagrams.forEach(d => {
    const svg = d.svg.trim();
    assert.ok(svg.startsWith('<svg'), `Diagram "${d.id}" SVG does not start with <svg`);
    assert.ok(svg.endsWith('</svg>'), `Diagram "${d.id}" SVG does not end with </svg>`);
    assert.ok(svg.includes('viewBox='), `Diagram "${d.id}" SVG missing viewBox attribute`);
    assert.ok(svg.includes('xmlns='), `Diagram "${d.id}" SVG missing xmlns attribute`);
    // Ensure text labels exist inside SVG
    assert.ok(svg.includes('<text'), `Diagram "${d.id}" SVG contains no <text> labels`);
  });
});

runTest('All 56 diagrams have >= 4 detailed anatomical/molecular components', () => {
  diagrams.forEach(d => {
    assert.ok(Array.isArray(d.components), `Components must be an array for ${d.id}`);
    assert.ok(d.components.length >= 4, `Expected >= 4 components for "${d.id}", got ${d.components.length}`);
    d.components.forEach(comp => {
      assert.ok(typeof comp.name === 'string' && comp.name.trim().length > 0, `Component name missing in ${d.id}`);
      assert.ok(typeof comp.function === 'string' && comp.function.trim().length > 10, `Component function missing in ${d.id}`);
    });
  });
});

runTest('All 56 diagrams have >= 4 sequential mechanism steps', () => {
  diagrams.forEach(d => {
    assert.ok(Array.isArray(d.mechanism), `Mechanism must be an array for ${d.id}`);
    assert.ok(d.mechanism.length >= 4, `Expected >= 4 mechanism steps for "${d.id}", got ${d.mechanism.length}`);
    d.mechanism.forEach(step => {
      assert.ok(typeof step === 'string' && step.trim().length > 15, `Mechanism step too short in ${d.id}`);
    });
  });
});

runTest('All 56 diagrams have >= 3 exam key facts and >= 2 student mistakes', () => {
  diagrams.forEach(d => {
    assert.ok(Array.isArray(d.keyFacts), `Key facts must be an array for ${d.id}`);
    assert.ok(d.keyFacts.length >= 3, `Expected >= 3 key facts for "${d.id}", got ${d.keyFacts.length}`);
    assert.ok(Array.isArray(d.commonMistakes), `Common mistakes must be an array for ${d.id}`);
    assert.ok(d.commonMistakes.length >= 2, `Expected >= 2 common mistakes for "${d.id}", got ${d.commonMistakes.length}`);
  });
});

// Test Suite: MCQs and Viva Questions
runTest('All 56 diagrams have exactly 5 MCQs (280 total) with 4 options and valid answer indices', () => {
  let totalMcqs = 0;
  diagrams.forEach(d => {
    assert.ok(Array.isArray(d.mcqs), `MCQs must be an array for ${d.id}`);
    assert.strictEqual(d.mcqs.length, 5, `Expected exactly 5 MCQs for "${d.id}", got ${d.mcqs.length}`);
    d.mcqs.forEach((mcq, idx) => {
      totalMcqs++;
      assert.ok(typeof mcq.question === 'string' && mcq.question.trim().length > 10, `MCQ ${idx + 1} question missing in ${d.id}`);
      assert.ok(Array.isArray(mcq.options), `MCQ ${idx + 1} options must be an array in ${d.id}`);
      assert.strictEqual(mcq.options.length, 4, `MCQ ${idx + 1} must have exactly 4 options in ${d.id}`);
      assert.ok(
        Number.isInteger(mcq.answerIndex) && mcq.answerIndex >= 0 && mcq.answerIndex <= 3,
        `MCQ ${idx + 1} answerIndex must be 0, 1, 2, or 3 in ${d.id}, got ${mcq.answerIndex}`
      );
      assert.ok(typeof mcq.explanation === 'string' && mcq.explanation.trim().length > 15, `MCQ ${idx + 1} explanation missing in ${d.id}`);
    });
  });
  assert.strictEqual(totalMcqs, 280, `Expected 280 total MCQs across 56 diagrams, got ${totalMcqs}`);
});

runTest('All 56 diagrams have exactly 2 Viva Voce defense questions (112 total) with model answers', () => {
  let totalViva = 0;
  diagrams.forEach(d => {
    assert.ok(Array.isArray(d.vivaQuestions), `Viva questions must be an array for ${d.id}`);
    assert.strictEqual(d.vivaQuestions.length, 2, `Expected exactly 2 Viva questions for "${d.id}", got ${d.vivaQuestions.length}`);
    d.vivaQuestions.forEach((viva, idx) => {
      totalViva++;
      assert.ok(typeof viva.question === 'string' && viva.question.trim().length > 15, `Viva ${idx + 1} question missing in ${d.id}`);
      assert.ok(typeof viva.answer === 'string' && viva.answer.trim().length > 30, `Viva ${idx + 1} answer missing in ${d.id}`);
    });
  });
  assert.strictEqual(totalViva, 112, `Expected 112 total Viva questions across 56 diagrams, got ${totalViva}`);
});

// Test Suite: Curriculum-Specific Scientific Accuracy Audits
runTest('Glycolysis diagram specifies all 10 enzyme-catalyzed reactions in order', () => {
  const glycolysis = map['glycolysis'];
  assert.ok(glycolysis, 'Glycolysis pathway diagram must exist');
  assert.strictEqual(glycolysis.components.length, 10, 'Glycolysis components must define all 10 enzymatic reactions');
  
  const expectedEnzymes = [
    'Hexokinase',
    'Phosphoglucose Isomerase',
    'Phosphofructokinase-1',
    'Aldolase',
    'Triose Phosphate Isomerase',
    'GAPDH',
    'Phosphoglycerate Kinase',
    'Phosphoglycerate Mutase',
    'Enolase',
    'Pyruvate Kinase'
  ];

  expectedEnzymes.forEach((enz, idx) => {
    const comp = glycolysis.components[idx];
    assert.ok(
      comp.name.toLowerCase().includes(enz.toLowerCase()),
      `Component ${idx + 1} of Glycolysis must reference "${enz}". Got: "${comp.name}"`
    );
  });
});

runTest('DNA Replication Fork diagram defines leading and lagging strand machinery', () => {
  const repl = map['dna-replication-fork'];
  assert.ok(repl, 'DNA replication fork must exist');
  const compNames = repl.components.map(c => c.name.toLowerCase());
  assert.ok(compNames.some(n => n.includes('helicase')), 'Must include Helicase');
  assert.ok(compNames.some(n => n.includes('primase')), 'Must include Primase');
  assert.ok(compNames.some(n => n.includes('dna polymerase iii')), 'Must include DNA Polymerase III');
  assert.ok(compNames.some(n => n.includes('ligase')), 'Must include DNA Ligase');
  
  // Verify Okazaki and lagging strand in mechanism
  const mechanismText = repl.mechanism.join(' ').toLowerCase();
  assert.ok(mechanismText.includes('lagging') && mechanismText.includes('okazaki'), 'Must detail lagging strand and Okazaki fragment synthesis');
});

runTest('CRISPR-Cas9 mechanism diagram includes gRNA, PAM site, and Cas9 endonuclease', () => {
  const crispr = map['crispr-cas9'];
  assert.ok(crispr, 'CRISPR diagram must exist');
  const compNames = crispr.components.map(c => c.name.toLowerCase());
  assert.ok(compNames.some(n => n.includes('cas9')), 'Must include Cas9');
  assert.ok(compNames.some(n => n.includes('grna') || n.includes('crrna') || n.includes('guide rna')), 'Must include Guide RNA');
  assert.ok(compNames.some(n => n.includes('pam')), 'Must include PAM sequence');
});

runTest('Enzyme inhibition covers competitive, noncompetitive, and uncompetitive models', () => {
  const inhib = map['enzyme-inhibition'];
  assert.ok(inhib, 'Enzyme inhibition diagram must exist');
  const compNames = inhib.components.map(c => c.name.toLowerCase());
  assert.ok(compNames.some(n => n.includes('competitive')), 'Must cover competitive inhibition');
  assert.ok(compNames.some(n => n.includes('noncompetitive')), 'Must cover noncompetitive inhibition');
  assert.ok(compNames.some(n => n.includes('uncompetitive')), 'Must cover uncompetitive inhibition');
});

runTest('Bacterial growth curve covers all 4 growth phases', () => {
  const bgc = map['bacterial-growth-curve'];
  assert.ok(bgc, 'Bacterial growth curve must exist');
  const compNames = bgc.components.map(c => c.name.toLowerCase());
  assert.ok(compNames.some(n => n.includes('lag')), 'Must cover Lag phase');
  assert.ok(compNames.some(n => n.includes('exponential') || n.includes('log')), 'Must cover Log/Exponential phase');
  assert.ok(compNames.some(n => n.includes('stationary')), 'Must cover Stationary phase');
  assert.ok(compNames.some(n => n.includes('death') || n.includes('decline')), 'Must cover Death phase');
});

runTest('Fermenter bioreactor diagram includes sparger, impeller, baffles, and cooling jacket', () => {
  const ferm = map['bioreactor-components'];
  assert.ok(ferm, 'Fermenter diagram must exist');
  const compNames = ferm.components.map(c => c.name.toLowerCase());
  assert.ok(compNames.some(n => n.includes('sparger')), 'Must cover Sparger');
  assert.ok(compNames.some(n => n.includes('impeller') || n.includes('agitator')), 'Must cover Impeller');
  assert.ok(compNames.some(n => n.includes('baffle')), 'Must cover Baffles');
  assert.ok(compNames.some(n => n.includes('jacket')), 'Must cover Jacket');
});

// Test Suite: Browser Entry Point & Navigation Architecture
runTest('index.html contains valid Diagram Library DOM views, buttons, and scripts', () => {
  const indexHtml = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
  assert.ok(indexHtml.includes('id="view-diagrams"'), 'Must have #view-diagrams container');
  assert.ok(indexHtml.includes('id="view-diagram-detail"'), 'Must have #view-diagram-detail container');
  assert.ok(indexHtml.includes('id="diagramsGrid"'), 'Must have #diagramsGrid element');
  assert.ok(indexHtml.includes('id="diagramCategoryTabs"'), 'Must have #diagramCategoryTabs element');
  assert.ok(indexHtml.includes('id="diagramsSearchInput"'), 'Must have #diagramsSearchInput element');
  assert.ok(indexHtml.includes('id="dockDiagramsBtn"'), 'Must have #dockDiagramsBtn quick access button');
  assert.ok(indexHtml.includes('data-nav="diagrams"'), 'Must have data-nav="diagrams" attribute');
  assert.ok(indexHtml.includes('js/diagrams-data.js'), 'Must load js/diagrams-data.js script');
});

runTest('BioBuddyGamification provides required compatibility methods for dashboard widgets', () => {
  const gamificationFile = path.resolve(__dirname, '../js/gamification.js');
  const gamCode = fs.readFileSync(gamificationFile, 'utf8');
  const mockWin = {
    document: { documentElement: { setAttribute() {}, getAttribute() { return 'light'; } } },
    localStorage: { getItem() { return null; }, setItem() {} },
    dispatchEvent() {}
  };
  class MockCustomEvent { constructor(t, d) { this.type = t; this.detail = d; } }
  const ctx = {
    window: mockWin,
    document: mockWin.document,
    localStorage: mockWin.localStorage,
    CustomEvent: MockCustomEvent,
    console: console
  };
  require('node:vm').runInNewContext(gamCode, ctx);
  const inst = ctx.window.BioBuddyGamification;
  assert.ok(inst, 'BioBuddyGamification singleton must be exported');
  assert.strictEqual(typeof inst.getStudent, 'function', 'getStudent must be a function');
  assert.strictEqual(typeof inst.awardPoints, 'function', 'awardPoints must be a function');
  assert.strictEqual(typeof inst.awardDailyChallenge, 'function', 'awardDailyChallenge must be a function');
  assert.strictEqual(typeof inst.getTopScholars, 'function', 'getTopScholars must be a function');
  assert.strictEqual(typeof inst.getRecentActivity, 'function', 'getRecentActivity must be a function');

  const student = inst.getStudent();
  assert.ok(student && typeof student === 'object', 'getStudent must return student object');
  assert.ok(student.rank, 'Student must have rank');
  assert.ok(student.accuracy !== undefined && student.accuracy !== null, 'Student must have accuracy');
});
runTest('Diagram search filter correctly resolves keyword and category queries', () => {
  // Test search for "CRISPR"
  const crisprResults = diagrams.filter(d => 
    d.title.toLowerCase().includes('crispr') || 
    (d.keywords || []).some(k => k.toLowerCase().includes('crispr'))
  );
  assert.ok(crisprResults.length >= 1, 'Search for "crispr" must yield results');
  assert.strictEqual(crisprResults[0].id, 'crispr-cas9');

  // Test search for "Glycolysis"
  const glycResults = diagrams.filter(d => 
    d.title.toLowerCase().includes('glycolysis') ||
    (d.keywords || []).some(k => k.toLowerCase().includes('glycolysis'))
  );
  assert.ok(glycResults.length >= 1, 'Search for "glycolysis" must yield results');
  assert.strictEqual(glycResults[0].id, 'glycolysis');

  // Test search for "Chemostat" in Microbiology
  const chemostatResults = diagrams.filter(d =>
    d.title.toLowerCase().includes('continuous') ||
    (d.keywords || []).some(k => k.toLowerCase().includes('chemostat'))
  );
  assert.ok(chemostatResults.length >= 1, 'Search for "chemostat" must yield results');
  assert.strictEqual(chemostatResults[0].id, 'culture-modes');
});

console.log(`\n==================================================`);
console.log(`Diagram Library Test Results: ${passed} passed, ${failed} failed`);
console.log(`==================================================\n`);

if (failed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
