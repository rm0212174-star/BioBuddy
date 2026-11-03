/**
 * ==============================================================================
 * BioBuddy - Academic Biotechnology & Science Learning Platform
 * File: test/verify-sequence-lab.test.js
 * 
 * Comprehensive Test Suite for Sequence Lab & NCBI BLAST Integration:
 * 1. FASTA & Raw Sequence Parsing & Sanitization
 * 2. Sequence Type Detection (DNA, RNA, IUPAC Ambiguous, Protein)
 * 3. Sequence Statistics Calculations (Length, GC%, AT%, MW Da/kDa, Compositions)
 * 4. Sequence Operations (Complement, Reverse Complement, Transcribe, Translate, ORFs)
 * 5. Dynamic Programming Local Alignment (Smith-Waterman Algorithm)
 * 6. NCBI BLAST Integration (submitBlast, pollBlastStatus, Database Mapping, Alignment Parser)
 * 7. Live NCBI QBlast Communication Verification
 * ==============================================================================
 */

const assert = require('node:assert');
const http = require('node:http');
const https = require('node:https');
const SequenceLabEngine = require('../js/sequence-lab.js');

let passCount = 0;
let failCount = 0;

function it(desc, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${desc}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${desc}`);
    console.error(`     ${err.message}`);
    failCount++;
  }
}

async function itAsync(desc, fn) {
  try {
    await fn();
    console.log(`  ✅ PASS: ${desc}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${desc}`);
    console.error(`     ${err.message}`);
    failCount++;
  }
}

console.log('\n======================================================');
console.log('🧪 RUNNING COMPREHENSIVE SEQUENCE LAB & BLAST TEST SUITE');
console.log('======================================================\n');

const engine = new SequenceLabEngine();

// --- 1. FASTA & SEQUENCE PARSING (10 Specific Cases) ---
console.log('--- 1. Input Parsing & Validation (10 Specific Test Cases) ---');

// Case 1: Raw canonical DNA
it('Case 1: Parses raw canonical DNA without header', () => {
  const res = engine.parseFasta('ATGCTAGCTAGCTAGCTA');
  assert.strictEqual(res.isValid, true);
  assert.strictEqual(res.type, 'DNA');
  assert.strictEqual(res.sequence, 'ATGCTAGCTAGCTAGCTA');
  assert.strictEqual(res.length, 18);
});

// Case 2: FASTA format DNA with header
it('Case 2: Parses FASTA format DNA with header line', () => {
  const fasta = '>pUC19_cloning_vector_fragment\nATGCGTAGCTAGCTAGCTAGCGATCGATC';
  const res = engine.parseFasta(fasta);
  assert.strictEqual(res.isValid, true);
  assert.strictEqual(res.header, 'pUC19_cloning_vector_fragment');
  assert.strictEqual(res.sequence, 'ATGCGTAGCTAGCTAGCTAGCGATCGATC');
  assert.strictEqual(res.type, 'DNA');
});

// Case 3: Lowercase nucleotide sequence normalized to uppercase
it('Case 3: Lowercase sequence is normalized cleanly to uppercase', () => {
  const res = engine.parseFasta('atgctagctagcta');
  assert.strictEqual(res.isValid, true);
  assert.strictEqual(res.sequence, 'ATGCTAGCTAGCTA');
  assert.strictEqual(res.type, 'DNA');
});

// Case 4: Multiline sequence with internal spaces, tabs, and line numbers
it('Case 4: Strips multiline line breaks, spaces, tabs, and line numbers', () => {
  const multiline = `
    1 atgc tagc tagc tagc
    17 tagc gatc gatc
  `;
  const res = engine.parseFasta(multiline);
  assert.strictEqual(res.isValid, true);
  assert.strictEqual(res.sequence, 'ATGCTAGCTAGCTAGCTAGCGATCGATC');
  assert.strictEqual(res.type, 'DNA');
});

// Case 5: Ambiguous IUPAC nucleotide characters (R, Y, S, W, K, M, B, D, H, V, N)
it('Case 5: Correctly parses IUPAC ambiguous nucleotide characters as DNA', () => {
  const ambiguousDna = 'ATGCRYSWKMBDHVNATGC';
  const res = engine.parseFasta(ambiguousDna);
  assert.strictEqual(res.isValid, true);
  assert.strictEqual(res.type, 'DNA');
  assert.strictEqual(res.sequence, 'ATGCRYSWKMBDHVNATGC');
});

// Case 6: Invalid/illegal sequence characters (e.g. @, #, $, numbers in raw sequence)
it('Case 6: Reports clear validation error for non-alphabetic illegal characters', () => {
  const invalid = 'ATGC@#$123TAGC';
  const res = engine.parseFasta(invalid);
  assert.strictEqual(res.isValid, false);
  assert.match(res.error, /invalid non-alphabetic character/i);
});

// Case 7: Raw standard protein sequence
it('Case 7: Parses raw protein sequence and recognizes PROTEIN type', () => {
  const insulin = 'MALWMRLLPLLALLALWGPDPAAAFVNQHLCGSHLVEALYLVCGERGFFYTPKTRREAEDLQVGQVELGGGPGAGSLQPLALEGSLQKRGIVEQCCTSICSLYQLENYCN';
  const res = engine.parseFasta(insulin);
  assert.strictEqual(res.isValid, true);
  assert.strictEqual(res.type, 'PROTEIN');
  assert.strictEqual(res.sequence.length, 110);
});

// Case 8: FASTA protein sequence with header
it('Case 8: Parses FASTA protein with header correctly', () => {
  const fastaProtein = '>Homo_sapiens_Insulin (110 aa)\nMALWMRLLPLLALLALWGPDPAAA';
  const res = engine.parseFasta(fastaProtein);
  assert.strictEqual(res.isValid, true);
  assert.strictEqual(res.header, 'Homo_sapiens_Insulin (110 aa)');
  assert.strictEqual(res.type, 'PROTEIN');
  assert.strictEqual(res.sequence, 'MALWMRLLPLLALLALWGPDPAAA');
});

// Case 9: Empty sequence input
it('Case 9: Reports clear validation error for empty or whitespace-only input', () => {
  const res1 = engine.parseFasta('');
  assert.strictEqual(res1.isValid, false);
  assert.match(res1.error, /empty sequence input/i);

  const res2 = engine.parseFasta('   \n  \t  ');
  assert.strictEqual(res2.isValid, false);
});

// Case 10: Malformed sequence with special punctuation
it('Case 10: Detects malformed sequence containing symbols and brackets', () => {
  const res = engine.parseFasta('>Bad_Seq\nATGC[TAGC]!??');
  assert.strictEqual(res.isValid, false);
  assert.match(res.error, /invalid non-alphabetic character/i);
});

// --- 2. SEQUENCE STATISTICS CALCULATIONS ---
console.log('\n--- 2. Sequence Statistics & Composition Calculations ---');

it('Calculates accurate DNA length, GC content, AT content, and MW', () => {
  // A: 2, T: 2, G: 3, C: 3 -> Total 10 bp
  // GC: 6/10 = 60.00%, AT: 4/10 = 40.00%
  const dna = 'AATTGGCCCC';
  const stats = engine.calculateStats(dna, 'DNA');
  assert.strictEqual(stats.length, 10);
  assert.strictEqual(stats.type, 'DNA');
  assert.strictEqual(stats.gcPercent, 60.00);
  assert.strictEqual(stats.atPercent, 40.00);
  assert.strictEqual(stats.counts.A, 2);
  assert.strictEqual(stats.counts.T, 2);
  assert.strictEqual(stats.counts.G, 2);
  assert.strictEqual(stats.counts.C, 4);
  assert.strictEqual(stats.counts.ambiguous, 0);
  assert.strictEqual(typeof stats.molecularWeight, 'number');
  assert.ok(stats.molecularWeight > 2000);
});

it('Handles ambiguous IUPAC nucleotide statistics without crashing or NaNs', () => {
  // DNA with ambiguous bases: A T G C N R Y
  const dna = 'ATGCNRY';
  const stats = engine.calculateStats(dna, 'DNA');
  assert.strictEqual(stats.length, 7);
  assert.strictEqual(stats.counts.A, 1);
  assert.strictEqual(stats.counts.T, 1);
  assert.strictEqual(stats.counts.G, 1);
  assert.strictEqual(stats.counts.C, 1);
  assert.strictEqual(stats.counts.ambiguous, 3);
  assert.strictEqual(stats.gcPercent, 50.00); // 2 canonical GC out of 4 canonical bases
  assert.strictEqual(stats.atPercent, 50.00);
});

it('Calculates RNA statistics with Uracil in place of Thymine', () => {
  const rna = 'AUGCAUGCAUGC'; // 12 nt
  const stats = engine.calculateStats(rna, 'RNA');
  assert.strictEqual(stats.length, 12);
  assert.strictEqual(stats.type, 'RNA');
  assert.strictEqual(stats.counts.U, 3);
  assert.strictEqual(stats.counts.A, 3);
  assert.strictEqual(stats.counts.G, 3);
  assert.strictEqual(stats.counts.C, 3);
  assert.strictEqual(stats.gcPercent, 50.00);
  assert.strictEqual(stats.atPercent, 50.00);
});

it('Calculates Protein statistics: length in aa, MW in Da/kDa, no confusing nucleotide counts', () => {
  // 10 amino acid peptide
  const peptide = 'MKWVTFISLL';
  const stats = engine.calculateStats(peptide, 'PROTEIN');
  assert.strictEqual(stats.length, 10);
  assert.strictEqual(stats.type, 'PROTEIN');
  assert.strictEqual(stats.gcPercent, null);
  assert.strictEqual(stats.atPercent, null);
  assert.strictEqual(stats.counts, null);
  assert.ok(stats.molecularWeightDa > 1000);
  assert.ok(parseFloat(stats.molecularWeightKDa) > 1.0);
  assert.ok(stats.proteinComposition.hydrophobic.count >= 7);
});

// --- 3. SEQUENCE OPERATIONS & ORF FINDER ---
console.log('\n--- 3. Sequence Operations, Translation & ORF Finder ---');

it('Computes correct DNA complement and reverse complement', () => {
  const seq = 'ATGC';
  assert.strictEqual(engine.complement(seq), 'TACG');
  assert.strictEqual(engine.reverseComplement(seq), 'GCAT');
});

it('Transcribes DNA to RNA and reverse transcribes RNA to cDNA', () => {
  const dna = 'ATGC';
  const rna = engine.transcribe(dna);
  assert.strictEqual(rna, 'AUGC');
  assert.strictEqual(engine.reverseTranscribe(rna), 'ATGC');
});

it('Translates codons into protein according to universal genetic code', () => {
  const dna = 'ATGGCCATTGTA'; // ATG (M) GCC (A) ATT (I) GTA (V)
  const protein = engine.translate(dna, 1);
  assert.strictEqual(protein, 'MAIV');
});

it('Computes 6-frame peptide translations', () => {
  const dna = 'ATGAGCAAAGGAGAAGAACTTTTCACTGGA';
  const frames = engine.translate6Frames(dna);
  assert.ok(frames.framePlus1.startsWith('MSKGEELFTG') || frames.framePlus1.startsWith('M'));
  assert.ok(typeof frames.framePlus2 === 'string');
  assert.ok(typeof frames.frameMinus1 === 'string');
});

it('Identifies Open Reading Frames (ORFs) starting with ATG and ending with Stop codon', () => {
  // Artificial ORF: ATG + 10 codons + TAA (12 codons total)
  const dna = 'ATG' + 'GCTGCTGCTGCTGCTGCTGCTGCTGCT' + 'TAA';
  const orfs = engine.findORFs(dna, 5);
  assert.ok(orfs.length > 0);
  assert.strictEqual(orfs[0].strand, '+');
  assert.strictEqual(orfs[0].frame, 1);
  assert.strictEqual(orfs[0].lengthAa, 10);
  assert.strictEqual(orfs[0].proteinSeq, 'MAAAAAAAAA*');
});

// --- 4. SMITH-WATERMAN LOCAL ALIGNMENT ---
console.log('\n--- 4. Local Pairwise Sequence Alignment (Smith-Waterman) ---');

it('Aligns identical sequences with 100% identity and positive score', () => {
  const res = engine.alignSmithWaterman('ATGCATGC', 'ATGCATGC');
  assert.strictEqual(res.identityPct, 100);
  assert.strictEqual(res.matches, 8);
  assert.strictEqual(res.matchVisual, '||||||||');
});

it('Identifies mismatches and gaps in local sequence alignment', () => {
  const res = engine.alignSmithWaterman('ATGCATGC', 'ATGAATGC');
  assert.ok(res.score > 0);
  assert.ok(res.identityPct < 100);
  assert.ok(res.identityPct >= 75);
});

// --- 5. NCBI BLAST INTEGRATION & ALIGNMENT PARSER ---
console.log('\n--- 5. NCBI BLAST Integration & Method Aliases ---');

it('Exposes both submitBlast and submitBlastQuery on engine prototype', () => {
  assert.strictEqual(typeof engine.submitBlast, 'function');
  assert.strictEqual(typeof engine.submitBlastQuery, 'function');
});

it('Exposes both pollBlastStatus and checkBlastStatus on engine prototype', () => {
  assert.strictEqual(typeof engine.pollBlastStatus, 'function');
  assert.strictEqual(typeof engine.checkBlastStatus, 'function');
});

it('Exposes fetchBlastResults and parseNcbiTextResults on engine prototype', () => {
  assert.strictEqual(typeof engine.fetchBlastResults, 'function');
  assert.strictEqual(typeof engine.parseNcbiTextResults, 'function');
});

it('Rejects sequence shorter than 15 bases with a clear error', async () => {
  let errorCaught = null;
  try {
    await engine.submitBlast('ATGCATGC');
  } catch (err) {
    errorCaught = err;
  }
  assert.ok(errorCaught);
  assert.match(errorCaught.message, /minimum 15/i);
});

it('Parses NCBI text report with both summary hits and detailed alignments', () => {
  const sampleNcbiReport = `
BLASTN 2.14.0+
Reference: Zheng Zhang, Scott Schwartz, Lukas Wagner, and Webb Miller (2000), "A greedy algorithm for aligning DNA sequences", J Comput Biol 2000; 7(1-2):203-14.

Database: nt
           89,520,387 sequences; 423,546,781,210 total bases

Query= BioBuddy_GFP (147 letters)

                                                                      Score     E
Sequences producing significant alignments:                          (Bits)  Value

gb|U55761.1|  Aequorea victoria mutant green-fluorescent protein ...   261    3e-65
ref|NM_001234.1| Synthetic green fluorescent protein mRNA               240    1e-58

ALIGNMENTS
>gb|U55761.1| Aequorea victoria mutant green-fluorescent protein mRNA, complete cds
Length=968

 Score = 261 bits (141),  Expect = 3e-65
 Identities = 146/147 (99%), Gaps = 0/147 (0%)
 Strand=Plus/Plus

Query  1    ATGAGCAAAGGAGAAGAACTTTTCACTGGAGTTGTCCCAATTCTTGTTGAATTAGATGGT  60
            ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
Sbjct  78   ATGAGCAAAGGAGAAGAACTTTTCACTGGAGTTGTCCCAATTCTTGTTGAATTAGATGGT  137

Query  61   GATGTTAATGGGCACAAATTTTCTGTCAGTGGAGAGGGTGAAGGTGATGCAACATACGGA  120
            ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
Sbjct  138  GATGTTAATGGGCACAAATTTTCTGTCAGTGGAGAGGGTGAAGGTGATGCAACATACGGA  197

Query  121  AAACTTACCCTTAAATTTATTTGCACT  147
            |||||||||||||||||||||||||||
Sbjct  198  AAACTTACCCTTAAATTTATTTGCACT  224
  `;

  const hits = engine.parseNcbiTextResults(sampleNcbiReport, 'blastn');
  assert.ok(hits.length >= 1);
  const topHit = hits[0];
  assert.strictEqual(topHit.accession, 'U55761.1');
  assert.strictEqual(topHit.bitScore, '261');
  assert.strictEqual(topHit.evalue, '3e-65');
  assert.strictEqual(topHit.identityPct, '99%');
  assert.strictEqual(topHit.identities, '146/147');
  assert.strictEqual(topHit.strand, 'Plus/Plus');
  assert.strictEqual(topHit.genBankUrl, 'https://www.ncbi.nlm.nih.gov/nucleotide/U55761.1');
  assert.ok(topHit.querySeq.startsWith('ATGAGCAAAG'));
  assert.strictEqual(topHit.queryStart, 1);
  assert.strictEqual(topHit.queryEnd, 147);
  assert.strictEqual(topHit.sbjctStart, 78);
  assert.strictEqual(topHit.sbjctEnd, 224);
});

it('Parses protein BLAST hits and maps to NCBI protein database URL', () => {
  const sampleProteinReport = `
BLASTP 2.14.0+
Reference: Stephen F. Altschul, Thomas L. Madden, Alejandro A. Schaffer, Jinghui Zhang, Zheng Zhang, Webb Miller, and David J. Lipman (1997)

Database: nr
           500,000,000 sequences

Query= BioBuddy_Insulin (50 letters)

                                                                      Score     E
Sequences producing significant alignments:                          (Bits)  Value

ref|NP_000198.1|  insulin preproprotein [Homo sapiens]                 231    2e-74

ALIGNMENTS
>ref|NP_000198.1| insulin preproprotein [Homo sapiens]
Length=110

 Score = 231 bits (589),  Expect = 2e-74
 Identities = 50/50 (100%), Gaps = 0/50 (0%)

Query  1   MALWMRLLPLLALLALWGPDPAAAFVNQHLCGSHLVEALYLVCGERGFFY  50
           MALWMRLLPLLALLALWGPDPAAAFVNQHLCGSHLVEALYLVCGERGFFY
Sbjct  1   MALWMRLLPLLALLALWGPDPAAAFVNQHLCGSHLVEALYLVCGERGFFY  50
  `;

  const hits = engine.parseNcbiTextResults(sampleProteinReport, 'blastp');
  assert.ok(hits.length >= 1);
  const hit = hits[0];
  assert.strictEqual(hit.accession, 'NP_000198.1');
  assert.strictEqual(hit.identityPct, '100%');
  assert.strictEqual(hit.genBankUrl, 'https://www.ncbi.nlm.nih.gov/protein/NP_000198.1');
});

// --- 6. REAL LIVE NCBI QBLAST COMMUNICATION ---
console.log('\n--- 6. Real Live NCBI QBlast Communication Verification ---');

async function testLiveNcbiQBlast() {
  await itAsync('Submits actual query to live NCBI QBlast and retrieves real RID', async () => {
    // 147 bp GFP sequence
    const gfpFragment = 'ATGAGCAAAGGAGAAGAACTTTTCACTGGAGTTGTCCCAATTCTTGTTGAATTAGATGGTGATGTTAATGGGCACAAATTTTCTGTCAGTGGAGAGGGTGAAGGTGATGCAACATACGGAAAACTTACCCTTAAATTTATTTGCACT';
    const subRes = await engine.submitBlastQuery(gfpFragment, 'blastn', 'nt');

    assert.strictEqual(subRes.ok, true);
    assert.ok(subRes.rid && subRes.rid.length >= 6);
    assert.strictEqual(subRes.program, 'blastn');
    console.log(`     [Live NCBI Response] Received Real RID: ${subRes.rid}, Estimated RTOE: ${subRes.rtoe}s`);

    // Poll status once to confirm status service communication
    const statusRes = await engine.checkBlastStatus(subRes.rid);
    assert.ok(statusRes.status === 'WAITING' || statusRes.status === 'READY');
    console.log(`     [Live NCBI Response] RID ${subRes.rid} Status Check: ${statusRes.status}`);
  });
}

// Run test suite
async function run() {
  await testLiveNcbiQBlast();

  console.log('\n======================================================');
  console.log(`Sequence Lab Tests Finished: ${passCount} Passed, ${failCount} Failed.`);
  console.log('======================================================\n');

  if (failCount > 0) {
    process.exit(1);
  }
}

run().catch(err => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
