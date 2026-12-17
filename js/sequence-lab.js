/**
 * ==============================================================================
 * BioBuddy - Academic Biotechnology & Science Learning Platform
 * File: js/sequence-lab.js
 * 
 * Sequence Lab: Complete Bioinformatics Sequence Analysis & BLAST Suite
 * - FASTA Parser & Validator (DNA, RNA, Protein)
 * - Sequence Statistics (Length, GC%, Nucleotide & Amino Acid Compositions, MW)
 * - Sequence Operations: Complement, Reverse Complement, Transcription, Translation
 * - 6-Frame Translation & Open Reading Frame (ORF) Finder
 * - NCBI BLAST Integration (blastn / blastp query with RID status polling & GenBank links)
 * - Built-in Local Alignment (Smith-Waterman Algorithm with score matrix & traceback)
 * ==============================================================================
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    const EngineClass = factory();
    root.BioBuddySequenceLab = EngineClass;
    root.SequenceLabEngine = EngineClass;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Standard Genetic Code (Codon -> Amino Acid 1-letter, 3-letter, Full Name)
  const CODON_TABLE = {
    'TTT': { aa: 'F', name3: 'Phe', full: 'Phenylalanine' },
    'TTC': { aa: 'F', name3: 'Phe', full: 'Phenylalanine' },
    'TTA': { aa: 'L', name3: 'Leu', full: 'Leucine' },
    'TTG': { aa: 'L', name3: 'Leu', full: 'Leucine' },
    'CTT': { aa: 'L', name3: 'Leu', full: 'Leucine' },
    'CTC': { aa: 'L', name3: 'Leu', full: 'Leucine' },
    'CTA': { aa: 'L', name3: 'Leu', full: 'Leucine' },
    'CTG': { aa: 'L', name3: 'Leu', full: 'Leucine' },
    'ATT': { aa: 'I', name3: 'Ile', full: 'Isoleucine' },
    'ATC': { aa: 'I', name3: 'Ile', full: 'Isoleucine' },
    'ATA': { aa: 'I', name3: 'Ile', full: 'Isoleucine' },
    'ATG': { aa: 'M', name3: 'Met', full: 'Methionine (Start)' },
    'GTT': { aa: 'V', name3: 'Val', full: 'Valine' },
    'GTC': { aa: 'V', name3: 'Val', full: 'Valine' },
    'GTA': { aa: 'V', name3: 'Val', full: 'Valine' },
    'GTG': { aa: 'V', name3: 'Val', full: 'Valine' },
    'TCT': { aa: 'S', name3: 'Ser', full: 'Serine' },
    'TCC': { aa: 'S', name3: 'Ser', full: 'Serine' },
    'TCA': { aa: 'S', name3: 'Ser', full: 'Serine' },
    'TCG': { aa: 'S', name3: 'Ser', full: 'Serine' },
    'CCT': { aa: 'P', name3: 'Pro', full: 'Proline' },
    'CCC': { aa: 'P', name3: 'Pro', full: 'Proline' },
    'CCA': { aa: 'P', name3: 'Pro', full: 'Proline' },
    'CCG': { aa: 'P', name3: 'Pro', full: 'Proline' },
    'ACT': { aa: 'T', name3: 'Thr', full: 'Threonine' },
    'ACC': { aa: 'T', name3: 'Thr', full: 'Threonine' },
    'ACA': { aa: 'T', name3: 'Thr', full: 'Threonine' },
    'ACG': { aa: 'T', name3: 'Thr', full: 'Threonine' },
    'GCT': { aa: 'A', name3: 'Ala', full: 'Alanine' },
    'GCC': { aa: 'A', name3: 'Ala', full: 'Alanine' },
    'GCA': { aa: 'A', name3: 'Ala', full: 'Alanine' },
    'GCG': { aa: 'A', name3: 'Ala', full: 'Alanine' },
    'TAT': { aa: 'Y', name3: 'Tyr', full: 'Tyrosine' },
    'TAC': { aa: 'Y', name3: 'Tyr', full: 'Tyrosine' },
    'TAA': { aa: '*', name3: 'Stop', full: 'Ochre Stop' },
    'TAG': { aa: '*', name3: 'Stop', full: 'Amber Stop' },
    'CAT': { aa: 'H', name3: 'His', full: 'Histidine' },
    'CAC': { aa: 'H', name3: 'His', full: 'Histidine' },
    'CAA': { aa: 'Q', name3: 'Gln', full: 'Glutamine' },
    'CAG': { aa: 'Q', name3: 'Gln', full: 'Glutamine' },
    'AAT': { aa: 'N', name3: 'Asn', full: 'Asparagine' },
    'AAC': { aa: 'N', name3: 'Asn', full: 'Asparagine' },
    'AAA': { aa: 'K', name3: 'Lys', full: 'Lysine' },
    'AAG': { aa: 'K', name3: 'Lys', full: 'Lysine' },
    'GAT': { aa: 'D', name3: 'Asp', full: 'Aspartic Acid' },
    'GAC': { aa: 'D', name3: 'Asp', full: 'Aspartic Acid' },
    'GAA': { aa: 'E', name3: 'Glu', full: 'Glutamic Acid' },
    'GAG': { aa: 'E', name3: 'Glu', full: 'Glutamic Acid' },
    'TGT': { aa: 'C', name3: 'Cys', full: 'Cysteine' },
    'TGC': { aa: 'C', name3: 'Cys', full: 'Cysteine' },
    'TGA': { aa: '*', name3: 'Stop', full: 'Opal Stop' },
    'TGG': { aa: 'W', name3: 'Trp', full: 'Tryptophan' },
    'CGT': { aa: 'R', name3: 'Arg', full: 'Arginine' },
    'CGC': { aa: 'R', name3: 'Arg', full: 'Arginine' },
    'CGA': { aa: 'R', name3: 'Arg', full: 'Arginine' },
    'CGG': { aa: 'R', name3: 'Arg', full: 'Arginine' },
    'AGT': { aa: 'S', name3: 'Ser', full: 'Serine' },
    'AGC': { aa: 'S', name3: 'Ser', full: 'Serine' },
    'AGA': { aa: 'R', name3: 'Arg', full: 'Arginine' },
    'AGG': { aa: 'R', name3: 'Arg', full: 'Arginine' },
    'GGT': { aa: 'G', name3: 'Gly', full: 'Glycine' },
    'GGC': { aa: 'G', name3: 'Gly', full: 'Glycine' },
    'GGA': { aa: 'G', name3: 'Gly', full: 'Glycine' },
    'GGG': { aa: 'G', name3: 'Gly', full: 'Glycine' }
  };

  // Average monoisotopic molecular weights (Da) for amino acids
  const AA_WEIGHTS = {
    'A': 89.09, 'R': 174.20, 'N': 132.12, 'D': 133.10, 'C': 121.15,
    'E': 147.13, 'Q': 146.15, 'G': 75.07, 'H': 155.16, 'I': 131.17,
    'L': 131.17, 'K': 146.19, 'M': 149.21, 'F': 165.19, 'P': 115.13,
    'S': 105.09, 'T': 119.12, 'W': 204.23, 'Y': 181.19, 'V': 117.15
  };

  class SequenceLabEngine {
    constructor() {
      this.currentHeader = 'Sample_Sequence';
      this.rawInput = '';
      this.cleanSeq = '';
      this.seqType = 'DNA'; // 'DNA' | 'RNA' | 'PROTEIN'
      this.blastActiveRID = null;
      this.blastPollTimer = null;
    }

    /**
     * Parses FASTA or plain text input.
     * Extracts header (if present with '>') and sanitizes body.
     * Removes FASTA headers, line breaks, whitespace, and line numbers.
     * Validates input characters against IUPAC nucleotide or standard amino acid codes.
     */
    parseFasta(text) {
      if (!text || typeof text !== 'string') {
        return { header: 'Empty', sequence: '', type: 'DNA', isValid: false, error: 'Empty sequence input. Please enter or paste a sequence.' };
      }

      const lines = text.trim().split(/\r?\n/);
      let header = 'BioBuddy_Sequence';
      let seqParts = [];

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        if (line.startsWith('>')) {
          if (seqParts.length === 0) {
            header = line.slice(1).trim() || 'Untitled_Sequence';
          }
        } else {
          seqParts.push(line);
        }
      }

      // Remove whitespace, line breaks, carriage returns, and line numbers
      const rawSeq = seqParts.join('').replace(/[\s\d\r\n]/g, '').toUpperCase();
      if (!rawSeq) {
        return { header, sequence: '', type: 'DNA', isValid: false, error: 'No valid sequence data found after removing headers and whitespace.' };
      }

      // Check for illegal non-alphabetic characters (e.g. symbols @, #, $, punctuation)
      const invalidChars = rawSeq.match(/[^A-Z*]/g);
      if (invalidChars && invalidChars.length > 0) {
        const uniqueInvalids = [...new Set(invalidChars)].slice(0, 5).join(' ');
        return {
          header,
          sequence: '',
          type: 'DNA',
          isValid: false,
          error: `Sequence contains invalid non-alphabetic character(s): ${uniqueInvalids}. Only standard IUPAC nucleotide or amino acid codes are supported.`
        };
      }

      const seqType = this.detectType(rawSeq);
      return {
        header,
        sequence: rawSeq,
        type: seqType,
        isValid: true,
        length: rawSeq.length
      };
    }

    /**
     * Detects whether sequence is DNA, RNA, or Protein.
     * Recognizes canonical nucleotides, IUPAC ambiguous nucleotide codes,
     * and protein-specific amino acids.
     */
    detectType(seq) {
      if (!seq || typeof seq !== 'string') return 'DNA';
      const upper = seq.toUpperCase().replace(/[\s\d\r\n*]/g, '');
      if (!upper) return 'DNA';

      // Distinctive amino acids that do NOT exist in IUPAC nucleotide ambiguity code:
      // IUPAC nucleotide codes are: A, C, G, T, U, R, Y, S, W, K, M, B, D, H, V, N.
      // Amino acids that are NEVER in nucleotide IUPAC code: E, F, I, L, P, Q, Z, J
      const proteinOnlyRegex = /[EFILPQZJ]/;
      if (proteinOnlyRegex.test(upper)) {
        return 'PROTEIN';
      }

      // If contains Uracil and no Thymine, and matches nucleotide characters:
      if (upper.includes('U') && !upper.includes('T')) {
        const rnaChars = new Set(['A', 'U', 'C', 'G', 'N', 'R', 'Y', 'S', 'W', 'K', 'M', 'B', 'D', 'H', 'V']);
        let ntCount = 0;
        for (let i = 0; i < upper.length; i++) {
          if (rnaChars.has(upper[i])) ntCount++;
        }
        if (ntCount / upper.length >= 0.85) return 'RNA';
      }

      // Canonical and IUPAC DNA characters
      const dnaChars = new Set(['A', 'T', 'C', 'G', 'N', 'R', 'Y', 'S', 'W', 'K', 'M', 'B', 'D', 'H', 'V']);
      let dnaCount = 0;
      for (let i = 0; i < upper.length; i++) {
        if (dnaChars.has(upper[i])) dnaCount++;
      }
      const dnaRatio = dnaCount / upper.length;

      if (dnaRatio >= 0.85) {
        return 'DNA';
      }

      return 'PROTEIN';
    }

    /**
     * Computes comprehensive sequence statistics.
     * Accurately supports DNA, RNA, and Protein sequences with IUPAC ambiguity handling.
     */
    calculateStats(sequence, type = 'DNA') {
      const seq = (sequence || '').toUpperCase().replace(/[\s\d\r\n]/g, '');
      const length = seq.length;
      if (length === 0) {
        return {
          length: 0,
          type,
          gcPercent: 0,
          atPercent: 0,
          composition: {},
          molecularWeight: 0,
          counts: { A: 0, T: 0, C: 0, G: 0, ambiguous: 0 }
        };
      }

      const comp = {};
      for (let i = 0; i < length; i++) {
        const char = seq[i];
        comp[char] = (comp[char] || 0) + 1;
      }

      if (type === 'DNA' || type === 'RNA') {
        const g = comp['G'] || 0;
        const c = comp['C'] || 0;
        const a = comp['A'] || 0;
        const t = type === 'RNA' ? (comp['U'] || 0) : (comp['T'] || 0);
        const u = comp['U'] || 0;
        const canonicalTotal = a + (type === 'RNA' ? u : t) + c + g;
        const divisor = canonicalTotal > 0 ? canonicalTotal : length;

        const gcPercent = (((g + c) / divisor) * 100).toFixed(2);
        const atPercent = (((a + (type === 'RNA' ? u : t)) / divisor) * 100).toFixed(2);

        let mw = 0;
        if (type === 'DNA') {
          mw = (a * 313.21) + (t * 304.20) + (c * 289.18) + (g * 329.21) - 61.96;
        } else {
          mw = (a * 329.21) + (u * 306.17) + (c * 305.18) + (g * 345.21) - 61.96;
        }

        const ambigCount = Math.max(0, length - canonicalTotal);

        return {
          length,
          type,
          gcPercent: parseFloat(gcPercent),
          atPercent: parseFloat(atPercent),
          composition: comp,
          molecularWeight: Math.max(0, Math.round(mw * 10) / 10),
          counts: {
            A: a,
            T: t,
            C: c,
            G: g,
            U: u,
            ambiguous: ambigCount
          }
        };
      } else {
        // Protein molecular weight calculation
        let totalMw = 0;
        for (const [aa, count] of Object.entries(comp)) {
          if (AA_WEIGHTS[aa]) {
            totalMw += AA_WEIGHTS[aa] * count;
          } else {
            totalMw += 110.0 * count; // Average amino acid weight
          }
        }
        // Subtract water molecules lost during peptide bond formation: (n - 1) * 18.015 Da
        if (length > 1) {
          totalMw -= (length - 1) * 18.015;
        }

        // Biochemical amino acid classifications
        const hydrophobicSet = new Set(['A', 'V', 'I', 'L', 'M', 'F', 'Y', 'W', 'P']);
        const polarSet = new Set(['S', 'T', 'N', 'Q', 'C', 'G']);
        const basicSet = new Set(['K', 'R', 'H']);
        const acidicSet = new Set(['D', 'E']);

        let hydrophobic = 0;
        let polar = 0;
        let basic = 0;
        let acidic = 0;

        for (const [aa, count] of Object.entries(comp)) {
          if (hydrophobicSet.has(aa)) hydrophobic += count;
          else if (polarSet.has(aa)) polar += count;
          else if (basicSet.has(aa)) basic += count;
          else if (acidicSet.has(aa)) acidic += count;
        }

        return {
          length,
          type: 'PROTEIN',
          gcPercent: null,
          atPercent: null,
          counts: null,
          composition: comp,
          proteinComposition: {
            hydrophobic: { count: hydrophobic, percent: ((hydrophobic / length) * 100).toFixed(1) },
            polar: { count: polar, percent: ((polar / length) * 100).toFixed(1) },
            basic: { count: basic, percent: ((basic / length) * 100).toFixed(1) },
            acidic: { count: acidic, percent: ((acidic / length) * 100).toFixed(1) }
          },
          molecularWeightDa: Math.round(totalMw * 10) / 10,
          molecularWeightKDa: (totalMw / 1000).toFixed(2)
        };
      }
    }

    /**
     * DNA Complement ($5' \to 3'$)
     */
    complement(dna) {
      const map = { 'A': 'T', 'T': 'A', 'C': 'G', 'G': 'C', 'N': 'N', 'U': 'A' };
      return dna.toUpperCase().split('').map(b => map[b] || b).join('');
    }

    /**
     * DNA Reverse Complement ($5' \to 3'$)
     */
    reverseComplement(dna) {
      return this.complement(dna).split('').reverse().join('');
    }

    /**
     * Transcription: DNA -> RNA (T -> U)
     */
    transcribe(dna) {
      return dna.toUpperCase().replace(/T/g, 'U');
    }

    /**
     * Reverse Transcription: RNA -> cDNA (U -> T)
     */
    reverseTranscribe(rna) {
      return rna.toUpperCase().replace(/U/g, 'T');
    }

    /**
     * Translates DNA or RNA to Protein in given reading frame (1, 2, 3).
     */
    translate(nucleotides, frame = 1) {
      const rna = this.transcribe(nucleotides);
      const dna = this.reverseTranscribe(nucleotides); // Normalize to T for codon table
      const offset = Math.max(0, Math.min(2, frame - 1));
      let protein = '';

      for (let i = offset; i + 2 < dna.length; i += 3) {
        const codon = dna.slice(i, i + 3);
        const match = CODON_TABLE[codon];
        protein += match ? match.aa : 'X';
      }

      return protein;
    }

    /**
     * 6-Frame Translation: Frames +1, +2, +3, -1, -2, -3.
     */
    translate6Frames(dna) {
      const forward = dna.toUpperCase();
      const reverse = this.reverseComplement(forward);

      return {
        framePlus1: this.translate(forward, 1),
        framePlus2: this.translate(forward, 2),
        framePlus3: this.translate(forward, 3),
        frameMinus1: this.translate(reverse, 1),
        frameMinus2: this.translate(reverse, 2),
        frameMinus3: this.translate(reverse, 3)
      };
    }

    /**
     * Finds Open Reading Frames (ORFs) across 6 reading frames.
     * Starts with ATG and ends with TAA/TAG/TGA.
     */
    findORFs(dna, minLengthAa = 10) {
      const orfs = [];
      const forward = dna.toUpperCase();
      const revComp = this.reverseComplement(forward);

      const scanStrand = (strandSeq, strandSign) => {
        for (let frame = 0; frame < 3; frame++) {
          let open = null;
          for (let i = frame; i + 2 < strandSeq.length; i += 3) {
            const codon = strandSeq.slice(i, i + 3);
            if (codon === 'ATG' && !open) {
              open = { start: i, frame: frame + 1, strand: strandSign, seq: 'ATG' };
            } else if (open) {
              open.seq += codon;
              if (codon === 'TAA' || codon === 'TAG' || codon === 'TGA') {
                const aaLen = Math.floor(open.seq.length / 3) - 1; // Exclude stop
                if (aaLen >= minLengthAa) {
                  orfs.push({
                    strand: strandSign,
                    frame: strandSign === '+' ? open.frame : -open.frame,
                    startNt: open.start + 1,
                    stopNt: i + 3,
                    lengthNt: open.seq.length,
                    lengthAa: aaLen,
                    nucleotideSeq: open.seq,
                    proteinSeq: this.translate(open.seq, 1)
                  });
                }
                open = null;
              }
            }
          }
        }
      };

      scanStrand(forward, '+');
      scanStrand(revComp, '-');

      // Sort by length descending
      orfs.sort((a, b) => b.lengthAa - a.lengthAa);
      return orfs;
    }

    /**
     * Local Sequence Alignment using Smith-Waterman Dynamic Programming.
     * Allows pairwise alignment of two DNA/Protein sequences with local scoring.
     */
    alignSmithWaterman(seqA, seqB, matchScore = 2, mismatchPenalty = -1, gapPenalty = -2) {
      const a = seqA.toUpperCase();
      const b = seqB.toUpperCase();
      const n = a.length;
      const m = b.length;

      if (n === 0 || m === 0) {
        return { score: 0, identityPct: 0, alignedA: '', alignedB: '', matchVisual: '' };
      }

      // Initialize score matrix
      const H = Array.from({ length: n + 1 }, () => new Float32Array(m + 1));
      let maxScore = 0;
      let maxI = 0;
      let maxJ = 0;

      for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= m; j++) {
          const sim = a[i - 1] === b[j - 1] ? matchScore : mismatchPenalty;
          const diag = H[i - 1][j - 1] + sim;
          const up = H[i - 1][j] + gapPenalty;
          const left = H[i][j - 1] + gapPenalty;
          const score = Math.max(0, diag, up, left);
          H[i][j] = score;

          if (score > maxScore) {
            maxScore = score;
            maxI = i;
            maxJ = j;
          }
        }
      }

      // Traceback from maximum cell
      let alignA = '';
      let alignB = '';
      let currI = maxI;
      let currJ = maxJ;
      let matches = 0;
      let totalAligned = 0;

      while (currI > 0 && currJ > 0 && H[currI][currJ] > 0) {
        const score = H[currI][currJ];
        const sim = a[currI - 1] === b[currJ - 1] ? matchScore : mismatchPenalty;
        
        if (score === H[currI - 1][currJ - 1] + sim) {
          alignA = a[currI - 1] + alignA;
          alignB = b[currJ - 1] + alignB;
          if (a[currI - 1] === b[currJ - 1]) matches++;
          totalAligned++;
          currI--;
          currJ--;
        } else if (score === H[currI - 1][currJ] + gapPenalty) {
          alignA = a[currI - 1] + alignA;
          alignB = '-' + alignB;
          totalAligned++;
          currI--;
        } else {
          alignA = '-' + alignA;
          alignB = b[currJ - 1] + alignB;
          totalAligned++;
          currJ--;
        }
      }

      let visual = '';
      for (let k = 0; k < alignA.length; k++) {
        if (alignA[k] === alignB[k] && alignA[k] !== '-') {
          visual += '|';
        } else if (alignA[k] === '-' || alignB[k] === '-') {
          visual += ' ';
        } else {
          visual += ':';
        }
      }

      const identityPct = totalAligned > 0 ? ((matches / totalAligned) * 100).toFixed(1) : '0.0';

      return {
        score: maxScore,
        identityPct: parseFloat(identityPct),
        matches,
        identities: matches,
        alignedLength: totalAligned,
        alignmentLength: totalAligned,
        alignedA: alignA,
        alignedB: alignB,
        matchVisual: visual,
        startA: currI + 1,
        endA: maxI,
        startB: currJ + 1,
        endB: maxJ
      };
    }

    /**
     * Submits a sequence to NCBI BLAST API or server-side proxy.
     * Backwards- and forwards-compatible with both submitBlast and submitBlastQuery signatures.
     * Automatically defaults protein queries (blastp) to 'nr' and nucleotide (blastn) to 'nt'.
     */
    async submitBlastQuery(sequence, program = 'blastn', database = null) {
      const cleanSeq = (sequence || '').replace(/[\s\d\r\n]/g, '').toUpperCase();
      if (!cleanSeq || cleanSeq.length < 15) {
        throw new Error('Sequence too short for NCBI BLAST (minimum 15 nucleotides/amino acids required).');
      }

      const effectiveProgram = (program || 'blastn').toLowerCase();
      let effectiveDb = database;
      if (!effectiveDb || (effectiveProgram === 'blastp' && effectiveDb === 'nt')) {
        effectiveDb = effectiveProgram === 'blastp' ? 'nr' : 'nt';
      }

      // Input type validation for the selected BLAST program
      if (effectiveProgram === 'blastn') {
        const invalidDna = cleanSeq.match(/[^ACGTRYWSKMBVDHN]/g);
        if (invalidDna && invalidDna.length > cleanSeq.length * 0.2) {
          throw new Error('blastn requires nucleotide query sequences (DNA/RNA). Detected potential amino acids. Please switch to blastp.');
        }
      } else if (effectiveProgram === 'blastp') {
        const invalidProtein = cleanSeq.match(/[^ARNDCEQGHKMFPSTWYVXBZJUO]/g);
        if (invalidProtein && invalidProtein.length > 0) {
          throw new Error(`blastp sequence contains invalid amino acid character(s): ${[...new Set(invalidProtein)].slice(0, 5).join(' ')}`);
        }
      }

      if (cleanSeq.length > 25000) {
        throw new Error(`Sequence is ${cleanSeq.length.toLocaleString()} bp/aa, which exceeds NCBI QBlast's web query limit (max 25,000 residues). Please paste a single gene, amplicon, or ORF (15–25,000 residues) for live BLAST.`);
      }

      // First attempt backend proxy route if server is running
      const isBrowserHttp = (typeof window !== 'undefined' && window.location && typeof window.location.protocol === 'string' && window.location.protocol.startsWith('http'));
      try {
        const authHeaders = { 'Content-Type': 'application/json' };
        if (typeof window !== 'undefined' && window.BioBuddyAuth && typeof window.BioBuddyAuth.getToken === 'function') {
          const t = window.BioBuddyAuth.getToken();
          if (t) authHeaders['Authorization'] = `Bearer ${t}`;
        }
        const res = await fetch('/api/blast/submit', {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify({ sequence: cleanSeq, program: effectiveProgram, database: effectiveDb })
        });
        const data = await res.json().catch(() => null);
        if (res.ok && data && data.rid) {
          this.blastActiveRID = data.rid;
          return { ok: true, rid: data.rid, rtoe: data.rtoe || 30, program: effectiveProgram, database: effectiveDb };
        }
        if (isBrowserHttp) {
          const msg = (data && (data.error || data.message)) || `BLAST proxy failed (HTTP ${res.status}).`;
          throw new Error(msg);
        }
      } catch (proxyErr) {
        if (isBrowserHttp) {
          throw proxyErr;
        }
        // Fallback to direct NCBI QBlast URL only in non-browser/Node environments
      }

      // Direct NCBI QBlast Submission
      const params = new URLSearchParams();
      params.append('CMD', 'Put');
      params.append('PROGRAM', effectiveProgram);
      params.append('DATABASE', effectiveDb);
      params.append('QUERY', cleanSeq);

      const ncbiRes = await fetch('https://blast.ncbi.nlm.nih.gov/Blast.cgi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString()
      });

      const bodyText = await ncbiRes.text();
      const ridMatch = bodyText.match(/RID = ([A-Z0-9]+)/);
      const rtoeMatch = bodyText.match(/RTOE = (\d+)/);

      if (ridMatch && ridMatch[1]) {
        this.blastActiveRID = ridMatch[1];
        return {
          ok: true,
          rid: ridMatch[1],
          rtoe: rtoeMatch ? parseInt(rtoeMatch[1], 10) : 30,
          program: effectiveProgram,
          database: effectiveDb
        };
      }

      throw new Error('Unable to obtain RID from NCBI BLAST server. Please verify sequence format.');
    }

    /**
     * Alias for submitBlastQuery to guarantee seamless UI and test compatibility.
     */
    async submitBlast(sequence, program = 'blastn', database = null) {
      return this.submitBlastQuery(sequence, program, database);
    }

    /**
     * Polls status of submitted BLAST query.
     * Backwards- and forwards-compatible with both pollBlastStatus and checkBlastStatus.
     */
    async checkBlastStatus(rid) {
      const activeRid = rid || this.blastActiveRID;
      if (!activeRid) throw new Error('No active BLAST RID to check.');

      // Check server proxy first
      try {
        const authHeaders = {};
        if (typeof window !== 'undefined' && window.BioBuddyAuth && typeof window.BioBuddyAuth.getToken === 'function') {
          const t = window.BioBuddyAuth.getToken();
          if (t) authHeaders['Authorization'] = `Bearer ${t}`;
        }
        const pRes = await fetch(`/api/blast/status?rid=${encodeURIComponent(activeRid)}`, { headers: authHeaders });
        if (pRes.ok) {
          const pData = await pRes.json();
          return pData; // { status: 'WAITING' | 'READY' | 'FAILED', hasHits: boolean }
        }
      } catch (_) {}

      // Direct NCBI QBlast status check
      const url = `https://blast.ncbi.nlm.nih.gov/Blast.cgi?CMD=Get&FORMAT_OBJECT=SearchInfo&RID=${encodeURIComponent(activeRid)}`;
      const res = await fetch(url);
      const text = await res.text();

      if (text.includes('Status=WAITING')) return { status: 'WAITING' };
      if (text.includes('Status=READY')) {
        return text.includes('ThereAreHits=yes') ? { status: 'READY', hasHits: true } : { status: 'READY', hasHits: false };
      }
      if (text.includes('Status=FAILED') || text.includes('Status=UNKNOWN')) {
        return { status: 'FAILED', message: 'NCBI BLAST search expired or failed.' };
      }
      return { status: 'WAITING' };
    }

    /**
     * Alias for checkBlastStatus.
     */
    async pollBlastStatus(rid) {
      return this.checkBlastStatus(rid);
    }

    /**
     * Fetches formatted results for a READY BLAST search.
     * Retrieves hits with both summary metrics and detailed alignment segments.
     */
    async fetchBlastResults(rid, program = 'blastn') {
      const activeRid = rid || this.blastActiveRID;
      if (!activeRid) throw new Error('No active BLAST RID.');

      // Check server proxy first
      try {
        const authHeaders = {};
        if (typeof window !== 'undefined' && window.BioBuddyAuth && typeof window.BioBuddyAuth.getToken === 'function') {
          const t = window.BioBuddyAuth.getToken();
          if (t) authHeaders['Authorization'] = `Bearer ${t}`;
        }
        const pRes = await fetch(`/api/blast/results?rid=${encodeURIComponent(activeRid)}&program=${encodeURIComponent(program)}`, { headers: authHeaders });
        if (pRes.ok) {
          const pData = await pRes.json();
          if (pData && Array.isArray(pData.hits) && pData.hits.length > 0) return pData.hits;
          if (pData && pData.text) return this.parseNcbiTextResults(pData.text, program);
        }
      } catch (_) {}

      // Direct NCBI Tabular / Alignment Text results request
      const url = `https://blast.ncbi.nlm.nih.gov/Blast.cgi?CMD=Get&FORMAT_TYPE=Text&ALIGNMENTS=20&RID=${encodeURIComponent(activeRid)}`;
      const res = await fetch(url);
      const text = await res.text();

      return this.parseNcbiTextResults(text, program);
    }

    /**
     * Parses NCBI text report into structured hit objects.
     * Extracts accession, subject title, bit score, e-value, percentage identity,
     * query/subject alignments, and direct GenBank URL links.
     */
    parseNcbiTextResults(text, program = 'blastn') {
      const hits = [];
      if (!text || typeof text !== 'string') return hits;

      const isProteinDefault = (program || 'blastn').toLowerCase() === 'blastp';

      // 1. First parse summary table if present
      const lines = text.split(/\r?\n/);
      let inTable = false;
      const isEvalueFormat = (str) => /^(?:[0-9]+(?:\.[0-9]+)?(?:[eE][-+]?[0-9]+)?|0\.0|0)$/i.test((str || '').trim());

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line.includes('Sequences producing significant alignments:')) {
          inTable = true;
          continue;
        }
        if (inTable) {
          if (line.startsWith('>') || line.startsWith('ALIGNMENTS') || line.startsWith('Database:')) break;
          if (!line) continue;

          const parts = line.split(/\s{2,}/);
          if (parts.length >= 3) {
            let desc = '';
            let accession = '';
            let evalue = '0.0';
            let bitScore = '100';
            let identityPct = 'N/A';

            const lastPart = parts[parts.length - 1].trim();

            if (lastPart.endsWith('%')) {
              // Official NCBI 4-column format: [Accession Description] [Bit Score] [E-Value] [Identity %]
              identityPct = lastPart;
              evalue = parts[parts.length - 2].trim();
              bitScore = parts[parts.length - 3].trim();
              const firstPart = parts[0].trim();
              accession = firstPart.split(/\s+/)[0];
              desc = firstPart.substring(accession.length).trim() || accession;
            } else if (isEvalueFormat(lastPart)) {
              // Format A: [Accession Description] [Bit Score] [E-Value]
              evalue = lastPart;
              bitScore = parts[parts.length - 2].trim();
              const firstPart = parts[0].trim();
              accession = firstPart.split(/\s+/)[0];
              desc = firstPart.substring(accession.length).trim() || accession;
            } else {
              // Format B: [Description] [Bit Score] [E-Value] [Accession]
              accession = lastPart;
              evalue = parts[parts.length - 2].trim();
              bitScore = parts[1].trim();
              desc = parts[0].trim();
            }

            let cleanAcc = accession;
            if (cleanAcc.includes('|')) {
              const tokens = cleanAcc.split('|').filter(Boolean);
              cleanAcc = tokens[tokens.length - 1] || cleanAcc;
            }

            const isProtein = isProteinDefault || cleanAcc.startsWith('NP_') || cleanAcc.startsWith('XP_') || cleanAcc.startsWith('WP_') || cleanAcc.startsWith('AP_') || cleanAcc.startsWith('YP_');
            const dbRoute = isProtein ? 'protein' : 'nucleotide';

            hits.push({
              accession: cleanAcc,
              rawAccession: accession,
              title: desc,
              evalue,
              bitScore,
              identityPct,
              genBankUrl: `https://www.ncbi.nlm.nih.gov/${dbRoute}/${encodeURIComponent(cleanAcc)}`
            });
          }
        }
      }

      // 2. Parse detailed ALIGNMENTS blocks
      const alignmentBlocks = text.split(/\r?\n(?=>[^\r\n]+)/);

      for (let b = 1; b < alignmentBlocks.length; b++) {
        const block = alignmentBlocks[b];
        const blockLines = block.split(/\r?\n/);
        const headerLine = blockLines[0].replace(/^>/, '').trim();

        let cleanAccession = headerLine.split(/\s+/)[0];
        let title = headerLine.substring(cleanAccession.length).trim();
        if (cleanAccession.includes('|')) {
          const parts = cleanAccession.split('|');
          cleanAccession = parts[parts.length - 1] || parts[parts.length - 2] || cleanAccession;
        }

        let evalue = '0.0';
        let bitScore = '0';
        let identityPct = '100%';
        let identities = '';
        let gaps = '0%';
        let strand = '';

        const scoreMatch = block.match(/Score\s*=\s*([0-9.]+)\s*bits\s*(?:\([^)]+\))?,\s*Expect(?:\s*\([0-9]+\))?\s*=\s*([^\r\n,]+)/i);
        if (scoreMatch) {
          bitScore = scoreMatch[1];
          evalue = scoreMatch[2].trim();
        }

        const identMatch = block.match(/Identities\s*=\s*([0-9]+\/[0-9]+)\s*\(([0-9.]+%)\)(?:,\s*Gaps\s*=\s*([0-9]+\/[0-9]+\s*\([0-9.]+%\)))?/i);
        if (identMatch) {
          identities = identMatch[1];
          identityPct = identMatch[2];
          if (identMatch[3]) gaps = identMatch[3];
        }

        const strandMatch = block.match(/Strand=([^\r\n]+)/i);
        if (strandMatch) strand = strandMatch[1].trim();

        // Extract Query and Sbjct sequence segments
        const queryLines = [];
        const sbjctLines = [];
        let qStart = null, qEnd = null, sStart = null, sEnd = null;

        const qRegex = /^Query\s+(\d+)\s+([A-Za-z\-]+)\s+(\d+)/gm;
        const sRegex = /^Sbjct\s+(\d+)\s+([A-Za-z\-]+)\s+(\d+)/gm;

        let qm;
        while ((qm = qRegex.exec(block)) !== null) {
          if (qStart === null) qStart = parseInt(qm[1], 10);
          qEnd = parseInt(qm[3], 10);
          queryLines.push(qm[2]);
        }

        let sm;
        while ((sm = sRegex.exec(block)) !== null) {
          if (sStart === null) sStart = parseInt(sm[1], 10);
          sEnd = parseInt(sm[3], 10);
          sbjctLines.push(sm[2]);
        }

        const isProtein = isProteinDefault || cleanAccession.startsWith('NP_') || cleanAccession.startsWith('XP_') || cleanAccession.startsWith('WP_') || cleanAccession.startsWith('AP_') || cleanAccession.startsWith('YP_');
        const dbRoute = isProtein ? 'protein' : 'nucleotide';
        const genBankUrl = `https://www.ncbi.nlm.nih.gov/${dbRoute}/${encodeURIComponent(cleanAccession)}`;

        // Check if hit already exists from summary table
        const existingHit = hits.find(h => h.accession === cleanAccession || cleanAccession.includes(h.accession) || h.accession.includes(cleanAccession));
        if (existingHit) {
          if (evalue && evalue !== '0.0') existingHit.evalue = evalue;
          if (bitScore && bitScore !== '0') existingHit.bitScore = bitScore;
          existingHit.identityPct = identityPct;
          existingHit.identities = identities;
          existingHit.gaps = gaps;
          existingHit.strand = strand;
          existingHit.genBankUrl = genBankUrl;
          if (title && (!existingHit.title || existingHit.title.length < title.length)) {
            existingHit.title = title;
          }
          existingHit.querySeq = queryLines.join('');
          existingHit.sbjctSeq = sbjctLines.join('');
          existingHit.queryStart = qStart;
          existingHit.queryEnd = qEnd;
          existingHit.sbjctStart = sStart;
          existingHit.sbjctEnd = sEnd;
        } else {
          hits.push({
            accession: cleanAccession,
            title: title || 'GenBank Subject Alignment',
            evalue,
            bitScore,
            identityPct,
            identities,
            gaps,
            strand,
            genBankUrl,
            querySeq: queryLines.join(''),
            sbjctSeq: sbjctLines.join(''),
            queryStart: qStart,
            queryEnd: qEnd,
            sbjctStart: sStart,
            sbjctEnd: sEnd
          });
        }
      }

      return hits;
    }
  }

  // Explicit prototype mappings to guarantee backwards & forwards compatibility
  SequenceLabEngine.prototype.submitBlast = SequenceLabEngine.prototype.submitBlastQuery;
  SequenceLabEngine.prototype.pollBlastStatus = SequenceLabEngine.prototype.checkBlastStatus;
  SequenceLabEngine.prototype.fetchBlastResults = SequenceLabEngine.prototype.fetchBlastResults;
  SequenceLabEngine.prototype.getBlastResults = SequenceLabEngine.prototype.fetchBlastResults;

  return SequenceLabEngine;
});
