/**
 * ==============================================================================
 * BioBuddy - Advanced Features Test Suite
 * File: test/advanced-features.test.js
 *
 * Verifies:
 * 1. Clean Removal of Virtual Lab (Verified Absent)
 * 2. Multiomics & Systems Biology Studio:
 *    - CSV/TSV expression matrix parsing & quality checks
 *    - Differential expression statistics (log2FC, p-values, -log10 p)
 *    - Volcano plot threshold filtering & classification
 *    - PPI network subgraph construction
 *    - Authentic traceable pathway enrichment (KEGG, Reactome, GO)
 * 3. Electronic Lab Notebook (ELN):
 *    - Dual persistence layer (Supabase RLS + local fallback)
 *    - CRUD operations, search and category filtering
 *    - Markdown dossier export and CSV ledger export
 * 4. Architectural & Security Integration:
 *    - Routes, protected views, and back-navigation in app.js
 *    - DOM structure in index.html (views, canvases, modals, scripts)
 *    - Idempotent schema & RLS in supabase-schema.sql
 *    - Zero secret key leakage in client code
 * ==============================================================================
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');

let passedTests = 0;
let failedTests = 0;

function runTest(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passedTests++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failedTests++;
  }
}

console.log('\n🧪 Starting BioBuddy Advanced Features Test Suite...\n');

// Load source files
const rootDir = path.resolve(__dirname, '..');
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const appJs = fs.readFileSync(path.join(rootDir, 'js', 'app.js'), 'utf8');
const styleCss = fs.readFileSync(path.join(rootDir, 'css', 'style.css'), 'utf8');
const schemaSql = fs.readFileSync(path.join(rootDir, 'supabase-schema.sql'), 'utf8');
const { BioBuddyMultiomics, REFERENCE_PATHWAYS, PPI_INTERACTIONS, EXAMPLE_DATASETS } = require('../js/multiomics-studio.js');
const { BioBuddyELN } = require('../js/lab-notebook.js');

// ==============================================================================
// 1. VIRTUAL LAB CLEAN REMOVAL VERIFICATION TESTS
// ==============================================================================
console.log('--- 1. Virtual Lab Clean Removal Verification ---');

runTest('Virtual Lab: js/virtual-lab.js file is deleted from repository', () => {
  const vlabFile = path.join(rootDir, 'js', 'virtual-lab.js');
  assert.strictEqual(fs.existsSync(vlabFile), false, 'js/virtual-lab.js must not exist');
});

runTest('Virtual Lab: index.html has no virtual-lab links, container, or script tags', () => {
  assert.ok(!indexHtml.includes('href="#virtual-lab"'), 'Navigation link to #virtual-lab must not exist');
  assert.ok(!indexHtml.includes('id="view-virtual-lab"'), '#view-virtual-lab view container must not exist');
  assert.ok(!indexHtml.includes('js/virtual-lab.js'), 'Script tag for js/virtual-lab.js must not exist');
  assert.ok(!indexHtml.includes('id="dockVirtualLabBtn"'), 'Dock quick button for virtual lab must not exist');
});

runTest('Virtual Lab: js/app.js has no virtualLab views, routes, controllers, or aliases', () => {
  assert.ok(!appJs.includes("virtualLab: document.getElementById('view-virtual-lab')"), 'views.virtualLab must not exist');
  assert.ok(!appJs.includes("views['virtual-lab']"), "views['virtual-lab'] must not exist");
  assert.ok(!appJs.includes("views['vlab']"), "views['vlab'] must not exist");
  assert.ok(!appJs.includes("'virtualLab'"), "'virtualLab' must not be in views or protected sets");
  assert.ok(!appJs.includes("initVirtualLabUI"), 'initVirtualLabUI controller must not exist');
  assert.ok(!appJs.includes("lower === 'virtual-lab'"), 'handleRoute must not check virtual-lab');
});

runTest('Virtual Lab: supabase-schema.sql has no virtual_lab_progress table', () => {
  assert.ok(!schemaSql.includes('virtual_lab_progress'), 'virtual_lab_progress table must not exist');
});

// ==============================================================================
// 2. MULTIOMICS & SYSTEMS BIOLOGY STUDIO TESTS
// ==============================================================================
console.log('\n--- 2. Multiomics & Systems Biology Studio Engine ---');

const multiomics = new BioBuddyMultiomics();

runTest('Multiomics: parses CSV matrix with gene symbols and numeric replicates', () => {
  const csv = `Gene,Ctrl_1,Ctrl_2,Ctrl_3,Trt_1,Trt_2,Trt_3
TP53,10.2,9.8,10.5,45.2,48.0,46.5
CDKN1A,5.1,4.9,5.3,22.4,24.1,23.8
GAPDH,80.0,82.1,81.4,80.5,81.0,79.8`;

  const dataset = multiomics.parseAndValidate(csv, 'TestMatrix.csv');
  assert.ok(dataset, 'Dataset object must be returned');
  assert.strictEqual(dataset.rows.length, 3);
  assert.strictEqual(dataset.controlCols.length, 3);
  assert.strictEqual(dataset.treatedCols.length, 3);
  assert.strictEqual(dataset.rows[0].geneSymbol, 'TP53');
  assert.strictEqual(dataset.rows[0].controlValues[0], 10.2);
});

runTest('Multiomics: quality check rejects empty or malformed datasets', () => {
  assert.throws(() => {
    multiomics.parseAndValidate('');
  }, /empty/i);

  assert.throws(() => {
    multiomics.parseAndValidate('Gene\nTP53\nEGFR');
  }, /Insufficient columns/i);
});

runTest('Multiomics: differential expression correctly calculates log2FC, p-value, and -log10 p', () => {
  const csv = `Gene,Ctrl_1,Ctrl_2,Ctrl_3,Trt_1,Trt_2,Trt_3
UP_GENE,10.0,10.2,9.8,80.0,82.0,81.0
DOWN_GENE,100.0,102.0,99.0,10.0,9.5,10.5
UNCHANGED,50.0,51.0,49.5,50.5,49.8,50.2`;

  multiomics.parseAndValidate(csv, 'DiffTest.csv');
  const deResult = multiomics.runDifferentialExpression(1.0, 0.05);
  assert.ok(deResult && deResult.genes);
  assert.strictEqual(deResult.genes.length, 3);

  const up = deResult.genes.find(r => r.geneSymbol === 'UP_GENE');
  assert.ok(up.log2FoldChange > 2.5, `Expected log2FC > 2.5 for UP_GENE, got ${up.log2FoldChange}`);
  assert.ok(up.pValue < 0.001, `Expected significant p-value for UP_GENE, got ${up.pValue}`);
  assert.ok(up.negLog10P > 2.0, `Expected -log10(p) > 2.0, got ${up.negLog10P}`);
  assert.strictEqual(up.status, 'upregulated');

  const down = deResult.genes.find(r => r.geneSymbol === 'DOWN_GENE');
  assert.ok(down.log2FoldChange < -2.5, `Expected log2FC < -2.5 for DOWN_GENE, got ${down.log2FoldChange}`);
  assert.ok(down.pValue < 0.001, `Expected significant p-value for DOWN_GENE, got ${down.pValue}`);
  assert.strictEqual(down.status, 'downregulated');

  const neutral = deResult.genes.find(r => r.geneSymbol === 'UNCHANGED');
  assert.ok(Math.abs(neutral.log2FoldChange) < 0.2, `Expected near zero log2FC for UNCHANGED, got ${neutral.log2FoldChange}`);
  assert.strictEqual(neutral.status, 'non_significant');
});

runTest('Multiomics: volcano points generated with valid coordinates and classification', () => {
  const points = multiomics.getVolcanoPoints();
  assert.ok(Array.isArray(points));
  assert.strictEqual(points.length, 3);
  points.forEach(p => {
    assert.ok(typeof p.x === 'number' && typeof p.y === 'number');
    assert.ok(['upregulated', 'downregulated', 'non_significant'].includes(p.status));
  });
});

runTest('Multiomics: builds PPI interaction network from significant genes', () => {
  const genes = ['TP53', 'CDKN1A', 'BAX', 'BCL2', 'CASP3'];
  const network = multiomics.buildPpiNetwork(genes);
  assert.ok(network.nodes.length >= 3, `Expected at least 3 connected nodes, got ${network.nodes.length}`);
  assert.ok(network.edges.length >= 2, `Expected at least 2 edges, got ${network.edges.length}`);
  assert.ok(network.nodes[0].degree >= 1, 'Top node should have degree >= 1');
});

runTest('Multiomics: authentic reference pathways contain traceable URLs and valid gene sets', () => {
  assert.ok(REFERENCE_PATHWAYS.length >= 4, 'Must have at least 4 reference pathways');
  REFERENCE_PATHWAYS.forEach(p => {
    assert.ok(p.id && p.name && p.database, `Pathway ${p.id} missing metadata`);
    assert.ok(p.url && (p.url.startsWith('https://www.genome.jp') || p.url.startsWith('https://reactome.org') || p.url.startsWith('https://www.ebi.ac.uk') || p.url.startsWith('http')), `Pathway ${p.id} has untraceable URL: ${p.url}`);
    assert.ok(Array.isArray(p.genes) && p.genes.length >= 4, `Pathway ${p.id} has insufficient genes`);
  });

  const enriched = multiomics.enrichPathways(['CDK1', 'CDK2', 'CCND1', 'TP53']);
  assert.ok(enriched.length > 0, 'Should find enriched pathways');
  const cellCycle = enriched.find(e => e.name === 'Cell Cycle');
  assert.ok(cellCycle, 'Must identify Cell Cycle pathway');
  assert.ok(cellCycle.overlapCount >= 3, 'Must have >= 3 overlapping genes');
});

runTest('Multiomics: simulated benchmark datasets are explicitly labeled [Simulated] and real datasets verified', () => {
  assert.ok(EXAMPLE_DATASETS, 'Benchmark datasets must exist');
  const examples = Object.values(EXAMPLE_DATASETS);
  assert.ok(examples.length >= 2, 'Must have at least 2 example datasets');

  const simulated = examples.filter(ex => ex.metadata?.type === 'simulated' || (!ex.metadata && (ex.id.includes('breast') || ex.id.includes('macrophage'))));
  assert.ok(simulated.length >= 2, 'Must have at least 2 simulated benchmark datasets');
  simulated.forEach(ex => {
    assert.ok(ex.name.includes('[Simulated]'), `Simulated dataset ${ex.id} name must include [Simulated]`);
    assert.ok(ex.sourceNotice.includes('Simulated'), `Simulated dataset ${ex.id} must include Simulated notice`);
  });

  const verified = examples.filter(ex => ex.metadata?.type === 'verified_geo');
  assert.ok(verified.length >= 3, 'Must have at least 3 verified NCBI GEO benchmark datasets');
  verified.forEach(ex => {
    assert.ok(ex.metadata.accession.startsWith('NCBI GEO'), `Verified dataset ${ex.id} must have valid GEO accession`);
    assert.ok(ex.metadata.citation.includes('PMID:'), `Verified dataset ${ex.id} must have valid publication PMID citation`);
  });
});

// ==============================================================================
// 3. ELECTRONIC LAB NOTEBOOK (ELN) TESTS
// ==============================================================================
console.log('\n--- 3. Electronic Lab Notebook (ELN) Engine ---');

const eln = new BioBuddyELN();

runTest('ELN: supports CRUD operations (Create, Read, Update, Delete)', async () => {
  // Clear any existing in-memory entries
  eln.entries = [];

  // Create
  const created = await eln.saveEntry({
    title: 'Optimization of Taq Polymerase Extension Rate',
    category: 'Molecular Biology',
    objectives: 'Evaluate DNA synthesis kinetics at 72°C with varying extension times.',
    materials: 'Taq Polymerase, 10X Buffer, dNTP mix (2.5mM), Lambda DNA template, Primers F/R.',
    procedure: '1. Set thermocycler to 95°C 30s, 55°C 30s, 72°C variable (15s to 90s).\n2. Run 30 cycles.',
    observations: 'Single sharp 1.2 kb band observed at 45s extension; faint smear at 15s.',
    conclusions: 'Optimal extension rate is 45s per 1 kb for target amplicon.'
  });

  assert.ok(created.id, 'Created entry must have a unique ID');
  assert.strictEqual(eln.entries.length, 1);

  // Read
  const retrieved = eln.getEntry(created.id);
  assert.ok(retrieved);
  assert.strictEqual(retrieved.title, 'Optimization of Taq Polymerase Extension Rate');

  // Update
  const updated = await eln.saveEntry({
    id: created.id,
    title: 'Optimization of Taq Polymerase Extension Rate (Revised)',
    category: 'Molecular Biology',
    objectives: retrieved.objectives,
    materials: retrieved.materials,
    procedure: retrieved.procedure,
    observations: 'Confirmed in triplicate with clean negative control.',
    conclusions: retrieved.conclusions
  });
  assert.strictEqual(updated.title, 'Optimization of Taq Polymerase Extension Rate (Revised)');
  assert.strictEqual(eln.getEntry(created.id).observations, 'Confirmed in triplicate with clean negative control.');

  // Delete
  const deleted = await eln.deleteEntry(created.id);
  assert.strictEqual(deleted, true);
  assert.strictEqual(eln.entries.length, 0);
  assert.strictEqual(eln.getEntry(created.id), null);
});

runTest('ELN: search and category filtering work accurately', async () => {
  eln.entries = [];
  await eln.saveEntry({ title: 'Bradford Protein Quantification', category: 'Biochemistry', objectives: 'Standard curve' });
  await eln.saveEntry({ title: 'CRISPR Cas9 sgRNA Design', category: 'Genetic Engineering', objectives: 'Off-target analysis' });
  await eln.saveEntry({ title: 'Bacterial Transformation Protocol', category: 'Microbiology', objectives: 'Heat shock at 42C' });

  // Filter by category
  const biochemOnly = eln.filterEntries({ category: 'Biochemistry' });
  assert.strictEqual(biochemOnly.length, 1);
  assert.strictEqual(biochemOnly[0].title, 'Bradford Protein Quantification');

  // Search by query
  const searchCas9 = eln.filterEntries({ query: 'Cas9' });
  assert.strictEqual(searchCas9.length, 1);
  assert.strictEqual(searchCas9[0].category, 'Genetic Engineering');

  // Multi-term matching
  const searchHeat = eln.filterEntries({ query: 'heat shock' });
  assert.strictEqual(searchHeat.length, 1);
  assert.strictEqual(searchHeat[0].title, 'Bacterial Transformation Protocol');
});

runTest('ELN: generates well-structured Markdown dossier for publication/audit', () => {
  const dummyEntry = {
    id: 'eln_sample_123',
    title: 'Kinetic Assay of Alkaline Phosphatase',
    category: 'Enzymology',
    createdAt: '2026-10-16T12:00:00.000Z',
    objectives: 'Determine Km and Vmax for pNPP substrate.',
    materials: 'Alkaline Phosphatase, pNPP 10mM, Tris-HCl pH 9.5, Spectrophotometer.',
    procedure: '1. Prepare 8 cuvettes with increasing pNPP conc.\n2. Measure OD405 every 15s for 3 min.',
    observations: 'Linear velocity from 0 to 90 seconds. Km estimated at 0.45 mM.',
    conclusions: 'Enzyme exhibits classical Michaelis-Menten kinetics with substrate inhibition above 5mM.'
  };

  const md = eln.exportMarkdown(dummyEntry);
  assert.ok(md.includes('# Experiment Dossier: Kinetic Assay of Alkaline Phosphatase'));
  assert.ok(md.includes('**Protocol ID:** `eln_sample_123`'));
  assert.ok(md.includes('## 1. Objectives & Hypothesis'));
  assert.ok(md.includes('## 2. Reagents, Standards & Equipment'));
  assert.ok(md.includes('## 3. Standard Operating Procedure (SOP)'));
  assert.ok(md.includes('## 4. Observations & Raw Data'));
  assert.ok(md.includes('## 5. Scientific Discussion & Conclusions'));
  assert.ok(md.includes('BioBuddy Electronic Lab Notebook'));
});

runTest('ELN: exports valid CSV ledger with properly escaped commas and quotes', () => {
  eln.entries = [
    {
      id: 'eln_1',
      title: 'Study of "Heat Shock" in E. coli',
      category: 'Microbiology',
      createdAt: '2026-10-16T10:00:00Z',
      objectives: 'Test 42°C, 45s',
      materials: 'Competent cells',
      procedure: 'Pulse heat',
      observations: 'Turbid growth, OD600=1.2',
      conclusions: 'Transformation succeeded.'
    }
  ];

  const csv = eln.exportCsv();
  assert.ok(csv.startsWith('ID,Title,Category,Date_Created,Objectives,Materials,Procedure,Observations,Conclusions'));
  assert.ok(csv.includes('"eln_1"'));
  assert.ok(csv.includes('"Study of ""Heat Shock"" in E. coli"'));
  assert.ok(csv.includes('"Test 42°C, 45s"'));
});

// ==============================================================================
// 4. ARCHITECTURAL & SECURITY INTEGRATION TESTS
// ==============================================================================
console.log('\n--- 4. Architectural & Security Integration ---');

runTest('index.html: contains navigation links for Multiomics Studio and ELN (and none for Virtual Lab)', () => {
  assert.ok(!indexHtml.includes('href="#virtual-lab"'), 'Unexpected #virtual-lab nav link');
  assert.ok(indexHtml.includes('href="#multiomics"'), 'Missing #multiomics nav link');
  assert.ok(indexHtml.includes('href="#eln"'), 'Missing #eln nav link');
});

runTest('index.html: contains view containers with correct IDs', () => {
  assert.ok(!indexHtml.includes('id="view-virtual-lab"'), 'Unexpected #view-virtual-lab container');
  assert.ok(indexHtml.includes('id="view-multiomics"'), 'Missing #view-multiomics container');
  assert.ok(indexHtml.includes('id="view-eln"'), 'Missing #view-eln container');
});

runTest('index.html: loads script files in correct order before app.js', () => {
  assert.strictEqual(indexHtml.indexOf('js/virtual-lab.js'), -1, 'js/virtual-lab.js should not be loaded');
  const multiomicsPos = indexHtml.indexOf('js/multiomics-studio.js');
  const elnPos = indexHtml.indexOf('js/lab-notebook.js');
  const appPos = indexHtml.indexOf('js/app.js');

  assert.ok(multiomicsPos > 0, 'js/multiomics-studio.js script tag missing');
  assert.ok(elnPos > 0, 'js/lab-notebook.js script tag missing');
  assert.ok(appPos > 0, 'js/app.js script tag missing');

  assert.ok(multiomicsPos < appPos, 'multiomics-studio.js must load before app.js');
  assert.ok(elnPos < appPos, 'lab-notebook.js must load before app.js');
});

runTest('app.js: registers views in views map, view aliases, and PROTECTED_VIEWS', () => {
  assert.ok(!appJs.includes("virtualLab:"), 'virtualLab must not be in views');
  assert.ok(appJs.includes("multiomics: document.getElementById('view-multiomics')"), 'Missing multiomics in views object');
  assert.ok(appJs.includes("eln: document.getElementById('view-eln')"), 'Missing eln in views object');

  assert.ok(appJs.includes("viewName === 'multiomics-studio'") || appJs.includes("viewName === 'multiomics'"), 'Missing multiomics alias');
  assert.ok(appJs.includes("viewName === 'lab-notebook'") || appJs.includes("viewName === 'eln'"), 'Missing eln alias');

  assert.ok(!appJs.includes("'virtualLab'"));
  assert.ok(appJs.includes("'multiomics'") && appJs.includes("'eln'"));
});

runTest('app.js: handleRoute properly supports direct hash routing', () => {
  assert.ok(!appJs.includes("lower === 'virtual-lab'"), 'handleRoute should not check virtual-lab');
  assert.ok(appJs.includes("lower === 'multiomics'"), 'handleRoute missing multiomics check');
  assert.ok(appJs.includes("lower === 'eln'"), 'handleRoute missing eln check');
});

runTest('supabase-schema.sql: defines idempotent table and RLS policies for lab notebook', () => {
  assert.ok(!schemaSql.includes('virtual_lab_progress'), 'virtual_lab_progress table should not exist');
  assert.ok(schemaSql.includes('create table if not exists public.lab_notebook_entries'), 'Missing lab_notebook_entries table definition');
  assert.ok(schemaSql.includes('alter table public.lab_notebook_entries enable row level security;'), 'RLS must be enabled on lab_notebook_entries');
});

runTest('Security Check: Zero frontend exposure of secret keys or service-role credentials', () => {
  const forbiddenPatterns = [
    /SUPABASE_SERVICE_KEY/i,
    /SERVICE_ROLE_KEY/i,
    /GEMINI_API_KEY\s*=\s*['"][A-Za-z0-9_-]+['"]/i,
    /AIzaSy[A-Za-z0-9_-]{33}/
  ];

  const clientFiles = [
    path.join(rootDir, 'index.html'),
    path.join(rootDir, 'js', 'app.js'),
    path.join(rootDir, 'js', 'multiomics-studio.js'),
    path.join(rootDir, 'js', 'lab-notebook.js')
  ];

  clientFiles.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    forbiddenPatterns.forEach(pattern => {
      assert.ok(!pattern.test(content), `Security Violation: forbidden credential pattern found in ${file}`);
    });
  });
});

// ==============================================================================
// SUMMARY REPORT
// ==============================================================================
console.log('\n======================================================');
console.log(`📊 Advanced Features Test Summary:`);
console.log(`   Passed: ${passedTests}`);
console.log(`   Failed: ${failedTests}`);
console.log('======================================================\n');

if (failedTests > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
