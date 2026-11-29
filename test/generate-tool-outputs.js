const SequenceLab = require('../js/sequence-lab.js');
const { BioExcelEngine } = require('../js/bio-excel.js');
const graphStudioModule = require('../js/graph-studio.js');

const engine = new SequenceLab();
const bioexcel = new BioExcelEngine();

console.log('=== REAL TOOL OUTPUTS AUDIT ===');

// Tool 1: FASTA Parser & Stats
const fastaInput = `>Homo_sapiens_TP53_exon7_partial
ATGGGCGGCATGAACCGGAGGCCCATCCTCACCATCATCACACTGGAAGACTCCAGTGGTAATCTACTGGGACGGAACAGCTTTGAGGTGCGTGTTTGTGCCTGTCCTGGGAGAGACCGGCGCACAGAGGAAGAGAATCTCCGCAAGAAAGGGGAGCCTCACCACGAGCTGCCCCCAGGGAGCACTAAGCGAGCACTGCCCAACAACACCAGCTCCTCTCCCCAGCCAAAGAAGAAACCACTGGATGGAGAATATTTCACCCTTCAGATCCGTGGGCGTGAGCGCTTCGAGATGTTCCGAGAGCTGAATGAGGCCTTGGAACTCAAGGATGCCCAGGCTGGGAAGGAGCCAGGGGGGAGCAGGGCTCACTCCAGCCACCTGAAGTCCAAAAAGGGTCAGTCTACCTCCCGCCATAAAAAACTCATGTTCAAGACAGAAGGGCCTGACTCAGACTGA`;

const parsed = engine.parseFasta(fastaInput);
const stats = engine.calculateStats(parsed.sequence, 'DNA');
console.log('Tool 1 FASTA Parser & Stats:');
console.log({
  header: parsed.header,
  type: parsed.type,
  length: parsed.length,
  gcPercent: stats.gcPercent,
  atPercent: stats.atPercent,
  molecularWeight: stats.molecularWeight,
  counts: stats.counts
});

// Tool 2: Reverse Complement
const testDna = 'ATGGGCGGCATGAACCGGAGGCCCATC';
const revComp = engine.reverseComplement(testDna);
console.log('\nTool 2 Reverse Complement:');
console.log({ input: testDna, complement: engine.complement(testDna), reverseComplement: revComp });

// Tool 3: Transcription
const mrna = engine.transcribe(testDna);
const cdna = engine.reverseTranscribe(mrna);
console.log('\nTool 3 Transcription:');
console.log({ inputDna: testDna, outputMrna: mrna, reversedToCdna: cdna });

// Tool 4: Six-Frame Translation
const sixFrames = engine.translate6Frames(testDna + 'A');
console.log('\nTool 4 Six-Frame Translation:');
console.log({
  framePlus1: sixFrames.framePlus1,
  framePlus2: sixFrames.framePlus2,
  framePlus3: sixFrames.framePlus3,
  frameMinus1: sixFrames.frameMinus1,
  frameMinus2: sixFrames.frameMinus2,
  frameMinus3: sixFrames.frameMinus3
});

// Tool 5: ORF Finder
const orfs = engine.findORFs(parsed.sequence, 30);
console.log('\nTool 5 ORF Finder:');
console.log('ORFs found:', orfs.length, 'Top ORF:', {
  strand: orfs[0]?.strand,
  frame: orfs[0]?.frame,
  start: orfs[0]?.start,
  end: orfs[0]?.end,
  lengthAa: orfs[0]?.lengthAa,
  proteinSeq: orfs[0]?.proteinSeq?.slice(0, 30) + '...'
});

// Tool 6: Pairwise Alignment (Smith-Waterman)
const swRes = engine.alignSmithWaterman('ATGGGCGGCATGAACCGGAGGC', 'ATGGGCGTCATGAACAGGAGGC');
console.log('\nTool 6 Smith-Waterman Alignment:');
console.log({
  score: swRes.score,
  identityPct: swRes.identityPct,
  matches: swRes.matches,
  mismatches: swRes.mismatches,
  querySeq: swRes.querySeq,
  matchVisual: swRes.matchVisual,
  targetSeq: swRes.targetSeq
});

// Tool 8: Graph Studio Bradford Assay Regression
const bradfordData = [
  { x: 0, y: 0.00 },
  { x: 2.5, y: 0.08 },
  { x: 5.0, y: 0.17 },
  { x: 10.0, y: 0.32 },
  { x: 15.0, y: 0.49 },
  { x: 20.0, y: 0.64 },
  { x: 25.0, y: 0.81 }
];
// Manual linear regression calculation on this dataset:
const n = bradfordData.length;
const sumX = bradfordData.reduce((acc, p) => acc + p.x, 0);
const sumY = bradfordData.reduce((acc, p) => acc + p.y, 0);
const sumXY = bradfordData.reduce((acc, p) => acc + p.x * p.y, 0);
const sumX2 = bradfordData.reduce((acc, p) => acc + p.x * p.x, 0);
const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
const intercept = (sumY - slope * sumX) / n;
console.log('\nTool 8 Graph Studio Linear Regression:');
console.log({ slope: slope.toFixed(4), intercept: intercept.toFixed(4), formula: `y = ${slope.toFixed(4)}x + ${intercept.toFixed(4)}` });

// Tool 9: BioExcel Calculations
console.log('\nTool 9 BioExcel Calculators:');
const dilution = bioexcel.calculateDilution(1.0, 'M', 20.0, 'mM', 500.0, 'mL');
console.log('Dilution Result:', dilution);

const molarity = bioexcel.calculateMolarityMass(0.5, 'M', 250.0, 'mL', 121.14); // Tris base
console.log('Molarity Mass Result:', molarity);

const beerLambert = bioexcel.calculateBeerLambert(0.680, 6630, 1.0); // Absorbance at 280nm
console.log('Beer-Lambert Result:', beerLambert);

const norm = bioexcel.normalizeReplicates([0.450, 0.462, 0.448, 0.455], 0.050); // Blank corrected
console.log('Replicate Normalization Result:', norm);
