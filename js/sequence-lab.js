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
    root.BioBuddySequenceLab = factory();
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
     */
    parseFasta(text) {
      if (!text || typeof text !== 'string') {
        return { header: 'Empty', sequence: '', type: 'DNA', isValid: false, error: 'Empty sequence input.' };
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

      const rawSeq = seqParts.join('').replace(/[\s\d]/g, '').toUpperCase();
      if (!rawSeq) {
        return { header, sequence: '', type: 'DNA', isValid: false, error: 'No valid sequence data found.' };
      }

      const seqType = this.detectType(rawSeq);
      return {
        header,
        sequence: rawSeq,
        type: seqType,
        isValid: true
      };
    }

    /**
     * Detects whether sequence is DNA, RNA, or Protein.
     */
    detectType(seq) {
      if (!seq) return 'DNA';
      const upper = seq.toUpperCase();
      if (upper.includes('U') && !upper.includes('T')) {
        return 'RNA';
      }
      const dnaChars = new Set(['A', 'T', 'C', 'G', 'N']);
      let dnaCount = 0;
      for (let i = 0; i < upper.length; i++) {
        if (dnaChars.has(upper[i])) dnaCount++;
      }
      const dnaRatio = dnaCount / upper.length;
      return dnaRatio >= 0.85 ? 'DNA' : 'PROTEIN';
    }

    /**
     * Computes comprehensive sequence statistics.
     */
    calculateStats(sequence, type = 'DNA') {
      const seq = sequence.toUpperCase();
      const length = seq.length;
      if (length === 0) {
        return { length: 0, gcPercent: 0, composition: {}, molecularWeight: 0 };
      }

      const comp = {};
      for (let i = 0; i < seq.length; i++) {
        const char = seq[i];
        comp[char] = (comp[char] || 0) + 1;
      }

      if (type === 'DNA' || type === 'RNA') {
        const g = comp['G'] || 0;
        const c = comp['C'] || 0;
        const a = comp['A'] || 0;
        const t = comp['T'] || comp['U'] || 0;
        const gcPercent = length > 0 ? (((g + c) / length) * 100).toFixed(2) : '0.00';
        const atPercent = length > 0 ? (((a + t) / length) * 100).toFixed(2) : '0.00';
        
        // Approximate single-stranded DNA/RNA Molecular Weight (Da)
        // Average MW of dNMP = ~330 Da, minus water for phosphodiester bonds
        const mw = (a * 313.21) + (t * 304.20) + (c * 289.18) + (g * 329.21) - 61.96;

        return {
          length,
          type,
          gcPercent: parseFloat(gcPercent),
          atPercent: parseFloat(atPercent),
          composition: comp,
          molecularWeight: Math.max(0, Math.round(mw * 10) / 10),
          counts: { A: a, T: t, C: c, G: g }
        };
      } else {
        // Protein molecular weight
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

        return {
          length,
          type: 'PROTEIN',
          composition: comp,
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
     */
    async submitBlastQuery(sequence, program = 'blastn', database = 'nt') {
      const cleanSeq = sequence.replace(/[\s\d]/g, '').toUpperCase();
      if (!cleanSeq || cleanSeq.length < 15) {
        throw new Error('Sequence too short for NCBI BLAST (minimum 15 nucleotides/amino acids required).');
      }

      // First attempt backend proxy route if server is running
      try {
        const res = await fetch('/api/blast/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sequence: cleanSeq, program, database })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.rid) {
            this.blastActiveRID = data.rid;
            return { ok: true, rid: data.rid, rtoe: data.rtoe || 30 };
          }
        }
      } catch (_) {
        // Fallback to direct NCBI QBlast URL
      }

      // Direct NCBI QBlast Submission
      const params = new URLSearchParams();
      params.append('CMD', 'Put');
      params.append('PROGRAM', program);
      params.append('DATABASE', database);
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
          rtoe: rtoeMatch ? parseInt(rtoeMatch[1], 10) : 30
        };
      }

      throw new Error('Unable to obtain RID from NCBI BLAST server. Please verify sequence format.');
    }

    /**
     * Polls status of submitted BLAST query.
     */
    async checkBlastStatus(rid) {
      const activeRid = rid || this.blastActiveRID;
      if (!activeRid) throw new Error('No active BLAST RID to check.');

      // Check server proxy first
      try {
        const pRes = await fetch(`/api/blast/status?rid=${encodeURIComponent(activeRid)}`);
        if (pRes.ok) {
          const pData = await pRes.json();
          return pData; // { status: 'WAITING' | 'READY' | 'FAILED' }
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
     * Fetches formatted results for a READY BLAST search.
     */
    async fetchBlastResults(rid) {
      const activeRid = rid || this.blastActiveRID;
      if (!activeRid) throw new Error('No active BLAST RID.');

      // Check server proxy first
      try {
        const pRes = await fetch(`/api/blast/results?rid=${encodeURIComponent(activeRid)}`);
        if (pRes.ok) {
          const pData = await pRes.json();
          if (pData && Array.isArray(pData.hits)) return pData.hits;
        }
      } catch (_) {}

      // Direct NCBI Tabular results request
      const url = `https://blast.ncbi.nlm.nih.gov/Blast.cgi?CMD=Get&FORMAT_TYPE=Text&ALIGNMENTS=20&RID=${encodeURIComponent(activeRid)}`;
      const res = await fetch(url);
      const text = await res.text();

      return this.parseNcbiTextResults(text);
    }

    /**
     * Parses NCBI text report into structured hit objects.
     */
    parseNcbiTextResults(text) {
      const hits = [];
      if (!text || typeof text !== 'string') return hits;
      const lines = text.split(/\r?\n/);
      let inTable = false;

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line.includes('Sequences producing significant alignments:')) {
          inTable = true;
          continue;
        }

        if (inTable) {
          if (line.startsWith('>') || line.startsWith('ALIGNMENTS') || line.startsWith('Database:')) {
            break;
          }
          if (!line) continue;

          // Tabular hit: Description | Max Score | Total Score | Query Cover | E value | Per. Ident | Accession
          const parts = line.split(/\s{2,}/);
          if (parts.length >= 4) {
            const desc = parts[0] || 'GenBank Subject Sequence';
            const accession = parts[parts.length - 1] || 'NCBI';
            const evalue = parts[parts.length - 2] || '0.0';
            const bitScore = parts[1] || '100';

            hits.push({
              accession,
              title: desc,
              evalue,
              bitScore,
              genBankUrl: `https://www.ncbi.nlm.nih.gov/nucleotide/${encodeURIComponent(accession)}`
            });
          }
        }
      }

      return hits;
    }
  }

  return SequenceLabEngine;
});
