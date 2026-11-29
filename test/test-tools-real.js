const fs = require('fs');

// Test SequenceLabEngine
const SequenceLab = require('../js/sequence-lab.js');
console.log('SequenceLab loaded:', typeof SequenceLab);

const sampleDna = `>sample_sequence_human_p53_exon
ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAGCCCCCTCTGAGTCAGGAAACATTTTCAGACCTATGGAAACTACTTCCTGAAAACAACGTTCTGTCCCCCTTGCCGTCCCAAGCAATGGATGATTTGATGCTGTCCCCGGACGATATTGAACAATGGTTCACTGAAGACCCAGGTCCAGATGAAGCTCCCAGAATGCCAGAGGCTGCTCCCCGCGTGGCCCCTGCACCAGCAGCTCCTACACCGGCGGCCCCTGCACCAGCCCCCTCCTGGCCCCTGTCATCTTCTGTCCCTTCCCAGAAAACCTACCAGGGCAGCTACGGTTTCCGTCTGGGCTTCTTGCATTCTGGGACAGCCAAGTCTGTGACTTGCACGTACTCCCCTGCCCTCAACAAGATGTTTTGCCAACTGGCCAAGACCTGCCCTGTGCAGCTGTGGGTTGATTCCACACCCCCGCCCGGCACCCGCGTCCGCGCCATGGCCATCTACAAGCAGTCACAGCACATGACGGAGGTTGTGAGGCGCTGCCCCCACCATGAGCGCTGCTCAGATAGCGATGGTCTGGCCCCTCCTCAGCATCTTATCCGAGTGGAAGGAAATTTGCGTGTGGAGTATTTGGATGACAGAAACACTTTTCGACATAGTGTGGTGGTGCCCTATGAGCCGCCTGAGGTTGGCTCTGACTGTACCACCATCCACTACAACTACATGTGTAACAGTTCCTGCATGGGCGGCATGAACCGGAGGCCCATCCTCACCATCATCACACTGGAAGACTCCAGTGGTAATCTACTGGGACGGAACAGCTTTGAGGTGCGTGTTTGTGCCTGTCCTGGGAGAGACCGGCGCACAGAGGAAGAGAATCTCCGCAAGAAAGGGGAGCCTCACCACGAGCTGCCCCCAGGGAGCACTAAGCGAGCACTGCCCAACAACACCAGCTCCTCTCCCCAGCCAAAGAAGAAACCACTGGATGGAGAATATTTCACCCTTCAGATCCGTGGGCGTGAGCGCTTCGAGATGTTCCGAGAGCTGAATGAGGCCTTGGAACTCAAGGATGCCCAGGCTGGGAAGGAGCCAGGGGGGAGCAGGGCTCACTCCAGCCACCTGAAGTCCAAAAAGGGTCAGTCTACCTCCCGCCATAAAAAACTCATGTTCAAGACAGAAGGGCCTGACTCAGACTGA`;

// 1. FASTA Parser & Stats
const parsed = SequenceLab.parseFasta(sampleDna);
console.log('\n--- 1. FASTA Parser ---');
console.log('Parsed headers/seqs:', parsed.length, 'ID:', parsed[0]?.id, 'Len:', parsed[0]?.seq?.length);

const stats = SequenceLab.calculateStats(parsed[0].seq, 'dna');
console.log('Stats:', stats);

// 2. Reverse Complement
console.log('\n--- 2. Reverse Complement ---');
const revComp = SequenceLab.reverseComplement(parsed[0].seq.slice(0, 60));
console.log('First 60bp:', parsed[0].seq.slice(0, 60));
console.log('RevComp:', revComp);

// 3. Transcription
console.log('\n--- 3. Transcription ---');
const rna = SequenceLab.transcribe(parsed[0].seq.slice(0, 60));
console.log('Transcribed mRNA (60nt):', rna);

// 4. Six-Frame Translation
console.log('\n--- 4. Six-Frame Translation ---');
const sixFrames = SequenceLab.sixFrameTranslate(parsed[0].seq.slice(0, 90));
console.log('Frame +1:', sixFrames['+1']?.aaSeq);
console.log('Frame +2:', sixFrames['+2']?.aaSeq);
console.log('Frame +3:', sixFrames['+3']?.aaSeq);
console.log('Frame -1:', sixFrames['-1']?.aaSeq);

// 5. ORF Finder
console.log('\n--- 5. ORF Finder ---');
const orfs = SequenceLab.findORFs(parsed[0].seq, 50); // min 50 codons
console.log('ORFs found (min 50 codons):', orfs.length);
if (orfs.length > 0) {
  console.log('Top ORF:', { frame: orfs[0].frame, start: orfs[0].start, end: orfs[0].end, lenAA: orfs[0].aaLength, mw: orfs[0].molecularWeight });
}

// 6. Pairwise Alignment (Smith-Waterman)
console.log('\n--- 6. Pairwise Alignment ---');
const seqA = 'ACCGTGACTGCATCG';
const seqB = 'ACCGTGACTACATCG';
const alignRes = SequenceLab.alignSmithWaterman(seqA, seqB, { match: 2, mismatch: -1, gap: -2 });
console.log('Smith-Waterman Score:', alignRes.score);
console.log('Aligned A:', alignRes.alignedA);
console.log('Identity:', alignRes.identities, '/', alignRes.alignmentLength, `(${alignRes.percentIdentity}%)`);
console.log('Aligned B:', alignRes.alignedB);
