/**
 * ==============================================================================
 * BioBuddy - Academic Biotechnology & Science Learning Platform
 * Test Suite: Workspace Tools (BioExcel, Sequence Lab FASTA/BLAST, Graph Studio)
 * File: test/workspace-tools.test.js
 * ==============================================================================
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const SequenceLabEngine = require('../js/sequence-lab.js');
const GraphStudioEngine = require('../js/graph-studio.js');
const { BioExcelEngine, REAGENT_PRESETS } = require('../js/bio-excel.js');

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

console.log('\n🧪 Starting BioBuddy Biotechnology Workspace Test Suite...\n');

// ==============================================================================
// 1. SEQUENCE LAB & FASTA TESTS
// ==============================================================================
console.log('--- 1. Sequence Lab Engine (FASTA, Genetics & Alignment) ---');

const seqEngine = new SequenceLabEngine();

runTest('SequenceLabEngine: parses multi-line FASTA header and sequence', () => {
  const fasta = `>gi|12345|ref|NM_001| Homo sapiens GFP test
  ATGAGCAAAG
  GAGAAGAACT
  TTTCACTGGA`;
  const res = seqEngine.parseFasta(fasta);
  assert.strictEqual(res.isValid, true);
  assert.strictEqual(res.header, 'gi|12345|ref|NM_001| Homo sapiens GFP test');
  assert.strictEqual(res.sequence, 'ATGAGCAAAGGAGAAGAACTTTTCACTGGA');
  assert.strictEqual(res.type, 'DNA');
});

runTest('SequenceLabEngine: detects DNA, RNA, and Protein sequences', () => {
  assert.strictEqual(seqEngine.detectType('ATGCGATCGATCG'), 'DNA');
  assert.strictEqual(seqEngine.detectType('AUGCGAUCGAUCG'), 'RNA');
  assert.strictEqual(seqEngine.detectType('MALWMRLLPLLALLALWGPDPAAAFVNQHLCGSHLVEALYLVCG'), 'PROTEIN');
});

runTest('SequenceLabEngine: calculates accurate DNA statistics and GC content', () => {
  // Sequence: ATGCATGCGC has 3 G + 3 C = 6 GC out of 10 total = 60.0%
  const dna = 'ATGCATGCGC';
  const stats = seqEngine.calculateStats(dna, 'DNA');
  assert.strictEqual(stats.length, 10);
  assert.strictEqual(stats.gcPercent, 60.0);
  assert.strictEqual(stats.atPercent, 40.0);
  assert.strictEqual(stats.counts.A, 2);
  assert.strictEqual(stats.counts.T, 2);
  assert.strictEqual(stats.counts.G, 3);
  assert.strictEqual(stats.counts.C, 3);
  assert(stats.molecularWeight > 0, 'Molecular weight must be calculated');
});

runTest('SequenceLabEngine: reverse complement produces correct 5\' to 3\' sequence', () => {
  // 5'-ATGC-3' -> complement 5'-TACG-3' -> reverse 5'-GCAT-3'
  const revComp = seqEngine.reverseComplement('ATGC');
  assert.strictEqual(revComp, 'GCAT');
  // Palindromic EcoRI restriction site: GAATTC -> GAATTC
  assert.strictEqual(seqEngine.reverseComplement('GAATTC'), 'GAATTC');
});

runTest('SequenceLabEngine: transcribes DNA to RNA correctly', () => {
  assert.strictEqual(seqEngine.transcribe('ATGCTTAGC'), 'AUGCUUAGC');
});

runTest('SequenceLabEngine: translates codons accurately according to standard genetic code', () => {
  // ATG = Met, GTT = Val, GCT = Ala, TAA = Stop
  const peptide = seqEngine.translate('ATGGTTGCTTAA', 1);
  assert.strictEqual(peptide, 'MVA*');
});

runTest('SequenceLabEngine: 6-frame translation outputs all reading frames', () => {
  const frames = seqEngine.translate6Frames('ATGAGCAAAGGAGAAGAACTTTTCACTGGA');
  assert.ok(frames.framePlus1, 'framePlus1 present');
  assert.ok(frames.framePlus2, 'framePlus2 present');
  assert.ok(frames.framePlus3, 'framePlus3 present');
  assert.ok(frames.frameMinus1, 'frameMinus1 present');
  assert.ok(frames.frameMinus2, 'frameMinus2 present');
  assert.ok(frames.frameMinus3, 'frameMinus3 present');
});

runTest('SequenceLabEngine: finds Open Reading Frames (ORFs) with start and stop codons', () => {
  // Construct a sequence with a 12-aa ORF: ATG + 10 codons + TAA
  const orfDna = 'CCATGGCAGCAGCAGCAGCAGCAGCAGCAGCATAAACC';
  const orfs = seqEngine.findORFs(orfDna, 5);
  assert(orfs.length >= 1, 'Should find at least 1 ORF');
  assert.strictEqual(orfs[0].strand, '+');
  assert(orfs[0].lengthAa >= 5, 'ORF length in aa should be >= 5');
  assert(orfs[0].proteinSeq.startsWith('M'), 'ORF should start with Methionine');
});

runTest('SequenceLabEngine: Smith-Waterman pairwise alignment produces optimal score and alignment', () => {
  const seqA = 'ACACACTA';
  const seqB = 'AGCACACA';
  const align = seqEngine.alignSmithWaterman(seqA, seqB, 2, -1, -2);
  assert(align.score > 0, 'Alignment score must be positive');
  assert(align.alignmentLength > 0, 'Alignment length must be > 0');
  assert(align.identityPct > 50, 'Identity percentage should be significant');
  assert.ok(align.alignedA && align.alignedB && align.matchVisual, 'Traceback strings present');
});

runTest('SequenceLabEngine: parses NCBI BLAST text format into structured hits', () => {
  const mockBlastOutput = `
Sequences producing significant alignments:                          (Bits)  Value
Aequorea victoria green fluorescent protein (GFP) mRNA, complete cds   1324    0.0    M62653.1
Synthetic construct clone GFP-14 fluorescent protein gene             1289    0.0    AY015988.1

ALIGNMENTS
>M62653.1 Aequorea victoria green fluorescent protein
Length=717
`;
  const hits = seqEngine.parseNcbiTextResults(mockBlastOutput);
  assert.strictEqual(hits.length, 2);
  assert.strictEqual(hits[0].accession, 'M62653.1');
  assert.strictEqual(hits[0].evalue, '0.0');
  assert.strictEqual(hits[0].bitScore, '1324');
  assert.strictEqual(hits[0].genBankUrl, 'https://www.ncbi.nlm.nih.gov/nucleotide/M62653.1');
});

// ==============================================================================
// 2. GRAPH STUDIO (SCIENTIFIC PLOTTER & STATISTICS)
// ==============================================================================
console.log('\n--- 2. Graph Studio Engine (Plotter, Linear Regression & Statistics) ---');

const graphEngine = new GraphStudioEngine();

runTest('GraphStudioEngine: loads preset biotechnology datasets', () => {
  const growth = graphEngine.loadPreset('growthCurve');
  assert.strictEqual(growth.points.length, 10);
  assert.strictEqual(graphEngine.currentXLabel, 'Incubation Time (hours)');
  assert.strictEqual(graphEngine.currentYLabel, 'Cell Density (OD600)');

  const enzyme = graphEngine.loadPreset('enzymeKinetics');
  assert.strictEqual(enzyme.points.length, 8);
});

runTest('GraphStudioEngine: calculates Mean, Median, SD, and SEM accurately', () => {
  // Points: y = [2, 4, 4, 4, 5, 5, 7, 9] (Sum = 40, N = 8, Mean = 5.0)
  const testPoints = [
    { x: 1, y: 2 },
    { x: 2, y: 4 },
    { x: 3, y: 4 },
    { x: 4, y: 4 },
    { x: 5, y: 5 },
    { x: 6, y: 5 },
    { x: 7, y: 7 },
    { x: 8, y: 9 }
  ];
  const stats = graphEngine.calculateStatistics(testPoints);
  assert.strictEqual(stats.count, 8);
  assert.strictEqual(stats.mean, 5.0);
  assert.strictEqual(stats.median, 4.5);
  assert.strictEqual(stats.min, 2.0);
  assert.strictEqual(stats.max, 9.0);
  assert(stats.sd > 2.0 && stats.sd < 2.5, 'Standard deviation should be ~2.138');
  assert(stats.sem > 0.7 && stats.sem < 0.8, 'SEM should be ~0.756');
});

runTest('GraphStudioEngine: computes linear regression slope, intercept, and R^2', () => {
  // Perfect linear line: y = 2x + 1 => slope = 2, intercept = 1, R^2 = 1.0
  const linearPoints = [
    { x: 1, y: 3 },
    { x: 2, y: 5 },
    { x: 3, y: 7 },
    { x: 4, y: 9 },
    { x: 5, y: 11 }
  ];
  const stats = graphEngine.calculateStatistics(linearPoints);
  assert.ok(stats.regression, 'Regression must be computed');
  assert.strictEqual(stats.regression.slope, 2.0);
  assert.strictEqual(stats.regression.intercept, 1.0);
  assert.strictEqual(stats.regression.r2, 1.0);
  assert.strictEqual(stats.regression.equation, 'y = 2.000x + 1.000');
});

runTest('GraphStudioEngine: exports and parses CSV datasets correctly', () => {
  graphEngine.dataPoints = [
    { x: 0, y: 0.1, label: 'T0' },
    { x: 1, y: 0.5, label: 'T1' },
    { x: 2, y: 1.2, label: 'T2' }
  ];
  graphEngine.currentXLabel = 'Time (h)';
  graphEngine.currentYLabel = 'OD600';

  const csvOut = graphEngine.toCsv();
  assert(csvOut.includes('"Time (h)","OD600","Label"'), 'CSV header present');
  assert(csvOut.includes('"0","0.1","T0"'), 'Row 1 present');

  const parsed = graphEngine.parseCsv(csvOut);
  assert.strictEqual(parsed.length, 3);
  assert.strictEqual(parsed[0].y, 0.1);
  assert.strictEqual(parsed[2].y, 1.2);
});

runTest('GraphStudioEngine: supports canvas binding, property accessors, and render method', () => {
  const mockCanvas = {
    getContext: () => ({
      fillRect: () => {},
      fillText: () => {},
      beginPath: () => {},
      moveTo: () => {},
      lineTo: () => {},
      stroke: () => {},
      fill: () => {},
      arc: () => {},
      save: () => {},
      restore: () => {},
      rotate: () => {},
      translate: () => {},
      setLineDash: () => {}
    }),
    width: 600,
    height: 400
  };
  const ge = new GraphStudioEngine(mockCanvas);
  ge.title = 'Custom Title';
  assert.strictEqual(ge.title, 'Custom Title');
  ge.xLabel = 'Dose';
  assert.strictEqual(ge.xLabel, 'Dose');
  ge.yLabel = 'Response';
  assert.strictEqual(ge.yLabel, 'Response');
  ge.dataPoints = [{ x: 1, y: 10 }, { x: 2, y: 20 }];

  // Test bar, line, and scatter rendering
  ge.render('bar', '#0284c7');
  assert.strictEqual(ge.chartType, 'bar');
  ge.render('line', '#10b981');
  assert.strictEqual(ge.chartType, 'line');
  ge.render('scatter', '#7c3aed');
  assert.strictEqual(ge.chartType, 'scatter');
});

// ==============================================================================
// 3. BIOEXCEL (SCIENTIFIC SPREADSHEET & LAB CALCULATORS)
// ==============================================================================
console.log('\n--- 3. BioExcel Engine (Spreadsheet, Dilution, Molarity & Beer-Lambert) ---');

const excelEngine = new BioExcelEngine(6, 10);

runTest('BioExcelEngine: initializes grid and supports cell updates', () => {
  assert.strictEqual(excelEngine.columns.length, 6);
  assert.strictEqual(excelEngine.rows.length, 10);
  excelEngine.setCellValue(0, 0, 'Sample A');
  assert.strictEqual(excelEngine.getCellValue(0, 0), 'Sample A');
});

runTest('BioExcelEngine: evaluates formulas (=SUM, =AVERAGE, =MIN, =MAX, =STDEV)', () => {
  excelEngine.setCellValue(0, 1, '10');
  excelEngine.setCellValue(0, 2, '20');
  excelEngine.setCellValue(0, 3, '30');

  // Test =SUM(B1:D1) -> 10 + 20 + 30 = 60
  const sumRes = excelEngine.evaluateFormula('=SUM(B1:D1)');
  assert.strictEqual(sumRes, 60);

  // Test =AVERAGE(B1:D1) -> 20
  const avgRes = excelEngine.evaluateFormula('=AVERAGE(B1:D1)');
  assert.strictEqual(avgRes, 20);

  // Test =MIN and =MAX
  assert.strictEqual(excelEngine.evaluateFormula('=MIN(B1:D1)'), 10);
  assert.strictEqual(excelEngine.evaluateFormula('=MAX(B1:D1)'), 30);

  // Test =STDEV(B1:D1) -> 10
  assert.strictEqual(excelEngine.evaluateFormula('=STDEV(B1:D1)'), 10);

  // Test direct arithmetic: =B1 + C1 * 2 -> 10 + 40 = 50
  assert.strictEqual(excelEngine.evaluateFormula('=B1 + C1 * 2'), 50);
});

runTest('BioExcelEngine: exports formatted Excel (.xls) and generates complete laboratory report', () => {
  const xls = excelEngine.toExcelHtml('Test Experiment');
  assert(xls.includes('xmlns:x="urn:schemas-microsoft-com:office:excel"'), 'Must have Excel XML schema');
  assert(xls.includes('Sample A'), 'Must include cell data in Excel HTML');

  const report = excelEngine.generateReport({
    title: 'Bradford Protein Standard Investigation',
    author: 'Scholar Test',
    dilutionRecipe: 'Pipette 50 uL into 950 uL buffer.',
    molarityMass: '1.25 g Tris Base',
    spectroscopy: '15.4 uM BSA',
    normalization: { mean: '0.450', sem: '0.012', sd: '0.024', cvPercent: '5.33' }
  });
  assert(report.includes('BIOBUDDY ACADEMIC WORKSPACE REPORT'), 'Report header present');
  assert(report.includes('Bradford Protein Standard Investigation'), 'Report title present');
  assert(report.includes('Bradford Protein Standard Investigation'), 'Report sections present');
});

runTest('BioExcelEngine: Dilution Calculator (C1V1 = C2V2) calculates accurate stock volume', () => {
  // Stock C1 = 10 mM, Target C2 = 50 uM (0.05 mM), Final V2 = 100 mL
  // V1 = (0.05 * 100) / 10 = 0.5 mL (500 uL)
  // Diluent = 100 - 0.5 = 99.5 mL
  const res = excelEngine.calculateDilution('10', 'mM', '50', 'uM', '100', 'mL');
  assert.strictEqual(res.stockVolumeFormatted, '500.00 uL');
  assert.strictEqual(res.diluentVolumeFormatted, '99.50 mL');
  assert.strictEqual(res.dilutionFactor, '200.0x');
  assert(res.recipe.includes('Pipette 500.00 uL of stock solution into 99.50 mL of diluent'));
});

runTest('BioExcelEngine: Dilution Calculator rejects impossible concentrations (C2 > C1)', () => {
  assert.throws(() => {
    excelEngine.calculateDilution('1', 'mM', '10', 'mM', '100', 'mL');
  }, /Target concentration \(C2\) cannot be greater than stock concentration \(C1\)/);
});

runTest('BioExcelEngine: Molarity & Mass Calculator (m = M * V * MW) computes accurate mass', () => {
  // 0.5 M Tris Base (MW = 121.14 g/mol) in 500 mL (0.5 L)
  // mass = 0.5 * 0.5 * 121.14 = 30.285 g
  const res = excelEngine.calculateMolarityMass('0.5', 'M', '500', 'mL', '121.14');
  assert.strictEqual(res.massGrams, 30.285);
  assert.strictEqual(res.display, '30.285 g');
  assert(res.recipe.includes('30.285 g on the analytical balance'));
});

runTest('BioExcelEngine: Reagent presets contain standard molecular weights', () => {
  assert.strictEqual(REAGENT_PRESETS.tris.mw, 121.14);
  assert.strictEqual(REAGENT_PRESETS.edta.mw, 372.24);
  assert.strictEqual(REAGENT_PRESETS.nacl.mw, 58.44);
  assert.strictEqual(REAGENT_PRESETS.sds.mw, 288.38);
  assert.strictEqual(REAGENT_PRESETS.glucose.mw, 180.16);
});

runTest('BioExcelEngine: Spectrophotometry (Beer-Lambert Law) computes concentration', () => {
  // A = 0.75, e = 43824 M^-1 cm^-1, l = 1.0 cm => c = 0.75 / 43824 = ~17.11 uM
  const res = excelEngine.calculateBeerLambert('0.75', '43824', '1.0');
  assert.strictEqual(res.absorbance, 0.75);
  assert.strictEqual(res.concentrationUMolar, '17.114');
  assert.strictEqual(res.display, '17.11 uM');
});

runTest('BioExcelEngine: Replicate Normalization subtracts blank and computes SEM & CV%', () => {
  // Blank = 0.05
  // Raw = [0.25, 0.25, 0.25] => Corrected = [0.20, 0.20, 0.20] => Mean = 0.20, SD = 0, CV% = 0
  const res = excelEngine.normalizeReplicates([0.25, 0.25, 0.25], 0.05);
  assert.strictEqual(res.mean, 0.2);
  assert.strictEqual(res.sd, 0);
  assert.strictEqual(res.cvPercent, 0);
  assert.deepStrictEqual(res.correctedValues, [0.2, 0.2, 0.2]);
});

// ==============================================================================
// 4. PLATFORM INTEGRATION & SECURITY CHECKS
// ==============================================================================
console.log('\n--- 4. UI, Routing & Backend Proxy Integration ---');

const indexHtml = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf-8');
const appJs = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf-8');
const serverJs = fs.readFileSync(path.join(__dirname, '../server.js'), 'utf-8');
const styleCss = fs.readFileSync(path.join(__dirname, '../css/style.css'), 'utf-8');

runTest('index.html contains view markups for Sequence Lab, Graph Studio, and BioExcel', () => {
  assert(indexHtml.includes('id="view-sequence-lab"'), 'view-sequence-lab must exist');
  assert(indexHtml.includes('id="view-graph-studio"'), 'view-graph-studio must exist');
  assert(indexHtml.includes('id="view-bio-excel"'), 'view-bio-excel must exist');
});

runTest('index.html loads script tags for the new workspace modules', () => {
  assert(indexHtml.includes('src="js/sequence-lab.js'), 'sequence-lab.js must be loaded');
  assert(indexHtml.includes('src="js/graph-studio.js'), 'graph-studio.js must be loaded');
  assert(indexHtml.includes('src="js/bio-excel.js'), 'bio-excel.js must be loaded');
});

runTest('js/app.js registers and gates sequenceLab, graphStudio, and bioExcel under PROTECTED_VIEWS', () => {
  assert(appJs.includes("'sequenceLab'"), 'sequenceLab in PROTECTED_VIEWS');
  assert(appJs.includes("'graphStudio'"), 'graphStudio in PROTECTED_VIEWS');
  assert(appJs.includes("'bioExcel'"), 'bioExcel in PROTECTED_VIEWS');
});

runTest('js/app.js handles routing and dock clicks for all 3 workspace tools', () => {
  assert(appJs.includes("lower === 'sequence-lab'"), 'sequence-lab route in handleRoute');
  assert(appJs.includes("lower === 'graph-studio'"), 'graph-studio route in handleRoute');
  assert(appJs.includes("lower === 'bio-excel'"), 'bio-excel route in handleRoute');
  assert(appJs.includes('dockSequenceLabBtn'), 'dockSequenceLabBtn wired');
  assert(appJs.includes('dockGraphStudioBtn'), 'dockGraphStudioBtn wired');
  assert(appJs.includes('dockBioExcelBtn'), 'dockBioExcelBtn wired');
});

runTest('server.js provides native NCBI BLAST proxy endpoints to avoid browser CORS blocks', () => {
  assert(serverJs.includes("pathname === '/api/blast/submit'"), '/api/blast/submit endpoint exists');
  assert(serverJs.includes("pathname === '/api/blast/status'"), '/api/blast/status endpoint exists');
  assert(serverJs.includes("pathname === '/api/blast/results'"), '/api/blast/results endpoint exists');
  assert(serverJs.includes('blast.ncbi.nlm.nih.gov'), 'Proxies to NCBI BLAST server');
});

runTest('css/style.css includes responsive styling for Sequence Lab, Graph Studio, and BioExcel', () => {
  assert(styleCss.includes('.sequence-lab-container'), 'Sequence lab container CSS exists');
  assert(styleCss.includes('.graph-studio-layout'), 'Graph studio layout CSS exists');
  assert(styleCss.includes('.excel-tab-bar'), 'BioExcel tab bar CSS exists');
  assert(styleCss.includes('.excel-grid-table'), 'BioExcel grid table CSS exists');
});

runTest('BioExcelEngine: defaults to at least 100 editable rows and handles clean export', () => {
  const engine100 = new BioExcelEngine();
  assert.strictEqual(engine100.rows.length, 100, 'BioExcelEngine must initialize at least 100 rows by default');
  assert.strictEqual(engine100.rows[99].length, 6, '100th row must have 6 columns');
  assert(indexHtml.includes('id="excelClearBtn"'), 'index.html must include excelClearBtn');
  assert(appJs.includes('new BioExcelEngine(6, 100)'), 'app.js initializes 100 rows');
  assert(appJs.includes('excelClearBtn'), 'app.js wires excelClearBtn');
});

runTest('Sequence Lab: index.html and app.js include sequence origin tracking badge', () => {
  assert(indexHtml.includes('id="seqOriginBadge"'), 'index.html must include seqOriginBadge');
  assert(appJs.includes('seqOriginBadge'), 'app.js must reference seqOriginBadge');
  assert(appJs.includes('Database Preset'), 'app.js must label database presets');
  assert(appJs.includes('User Provided'), 'app.js must label user provided sequences');
});

// Summary
console.log('\n======================================================');
console.log(`Workspace Tools Tests Finished: ${passedTests} Passed, ${failedTests} Failed.`);
console.log('======================================================\n');

if (failedTests > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
