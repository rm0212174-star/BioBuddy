const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

// 1. Prepare new cards HTML for library/index.html
const newCardsHtml = `
      <!-- Article 7: Western Blotting -->
      <a href="/library/western-blot" class="article-card" data-category="techniques molecular-biology" data-title="western blotting protocol towbin transfer buffer pvdf nitrocellulose chemiluminescence troubleshooting" data-keywords="western blot, towbin buffer, pvdf, nitrocellulose, methanol, transfer sandwich, blocking, bsa, skim milk, primary antibody, hrp, ecl, chemiluminescence, stripping, ponceau s">
        <div>
          <div class="card-meta">
            <span class="category-tag">Analytical Techniques</span>
            <span class="difficulty-tag">Laboratory Protocol</span>
            <span class="read-time">18 min read</span>
          </div>
          <h2 class="card-title">Western Blotting: Complete Wet/Semi-Dry Transfer Protocol, Towbin Chemistry &amp; Troubleshooting Guide</h2>
          <p class="card-desc">
            Master quantitative immunodetection: Towbin buffer stoichiometry, methanol functions in SDS stripping and PVDF binding, wet vs semi-dry tank mechanics, blocking agent selection (BSA vs non-fat dry milk), antibody dilution calculations, and 6-point artifact troubleshooting.
          </p>
          <div class="card-tags">
            <span class="tag-chip">Towbin Chemistry</span>
            <span class="tag-chip">PVDF vs Nitrocellulose</span>
            <span class="tag-chip">Transfer Sandwich Vector</span>
            <span class="tag-chip">Blocking Chemistry</span>
            <span class="tag-chip">Artifact Troubleshooting</span>
          </div>
        </div>
        <div class="card-cta">
          <span>Read Complete Technical Guide</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </div>
      </a>

      <!-- Article 8: Restriction Digestion & Cloning -->
      <a href="/library/restriction-digestion" class="article-card" data-category="techniques molecular-biology" data-title="restriction enzyme digestion molecular cloning unit calculations star activity cohesive blunt ligation" data-keywords="restriction enzymes, type ii, endonuclease, palindromic, sticky ends, blunt ends, star activity, glycerol, unit definition, plasmid digestion, t4 dna ligase, 3:1 molar ratio, dephosphorylation, cip, alkaline phosphatase">
        <div>
          <div class="card-meta">
            <span class="category-tag">Molecular Cloning &amp; Genetics</span>
            <span class="difficulty-tag">Laboratory Protocol</span>
            <span class="read-time">17 min read</span>
          </div>
          <h2 class="card-title">Restriction Enzyme Digestion &amp; Molecular Cloning: Unit Calculations, Star Activity &amp; Ligation Optimization</h2>
          <p class="card-desc">
            A comprehensive bench manual for directional recombinant DNA cloning: Type II endonuclease catalytic mechanics, magnesium-dependent phosphodiester hydrolysis, star activity mitigation (&le; 5% glycerol limit), preparative unit calculations, and 3:1 insert-to-vector molar ligation stoichiometry.
          </p>
          <div class="card-tags">
            <span class="tag-chip">Type II Endonucleases</span>
            <span class="tag-chip">Star Activity Mitigation</span>
            <span class="tag-chip">Unit Calculation Derivations</span>
            <span class="tag-chip">3:1 Molar Ratio Equation</span>
            <span class="tag-chip">Cloning Troubleshooting</span>
          </div>
        </div>
        <div class="card-cta">
          <span>Read Complete Technical Guide</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </div>
      </a>

      <!-- Article 9: Lineweaver-Burk & Enzyme Kinetics -->
      <a href="/library/enzyme-kinetics" class="article-card" data-category="biochemistry" data-title="lineweaver burk plot enzyme kinetics michaelis menten briggs haldane competitive noncompetitive uncompetitive" data-keywords="enzyme kinetics, michaelis menten, briggs haldane, steady state, v_max, k_m, lineweaver burk, double reciprocal, competitive inhibition, noncompetitive, uncompetitive, k_cat, turnover number, catalytic efficiency, eadie hofstee, hanes woolf">
        <div>
          <div class="card-meta">
            <span class="category-tag">Biochemistry &amp; Enzymology</span>
            <span class="difficulty-tag">Core Foundation</span>
            <span class="read-time">19 min read</span>
          </div>
          <h2 class="card-title">Lineweaver-Burk Plot &amp; Enzyme Kinetics: Briggs-Haldane Steady-State Derivation, Linear Regression &amp; Inhibition</h2>
          <p class="card-desc">
            Master quantitative enzyme kinetics: complete algebraic derivation of the Michaelis-Menten equation under Briggs-Haldane pseudo-steady-state assumptions, double-reciprocal transformations, competitive vs non-competitive vs uncompetitive inhibition kinetics, worked least-squares regression calculations, and turnover numbers ((k_{cat})).
          </p>
          <div class="card-tags">
            <span class="tag-chip">Briggs-Haldane Derivation</span>
            <span class="tag-chip">Double Reciprocal Plot</span>
            <span class="tag-chip">Inhibition Mechanics</span>
            <span class="tag-chip">Worked Linear Regression</span>
            <span class="tag-chip">k_cat Turnover Catalysis</span>
          </div>
        </div>
        <div class="card-cta">
          <span>Read Complete Technical Guide</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </div>
      </a>

      <!-- Article 10: Sanger Sequencing -->
      <a href="/library/sanger-sequencing" class="article-card" data-category="genomics techniques" data-title="sanger sequencing electropherogram analysis chromatogram phred quality score dye terminator baseline drop heterozygous" data-keywords="sanger sequencing, dideoxy, ddntp, chain termination, capillary electrophoresis, electropherogram, chromatogram, phred score, q score, baseline noise, dye blob, heterozygous snp, poly-a stutter, compressions">
        <div>
          <div class="card-meta">
            <span class="category-tag">Genomics &amp; Diagnostics</span>
            <span class="difficulty-tag">Practical Protocol</span>
            <span class="read-time">18 min read</span>
          </div>
          <h2 class="card-title">Sanger Sequencing Electropherogram Analysis: Peak Reading, Trace Artifacts &amp; Heterozygous Variant Deconvolution</h2>
          <p class="card-desc">
            Demystify capillary Sanger sequencing traces: 2',3'-dideoxynucleotide chain termination chemistry, four-color fluorophore emission, Phred quality score log-probability calculations (Q = -10 log10 P), baseline artifact differentiation (dye blobs, ski-slopes, poly-A stutter), and heterozygous peak identification.
          </p>
          <div class="card-tags">
            <span class="tag-chip">Dideoxy Chain Termination</span>
            <span class="tag-chip">Capillary Chromatograms</span>
            <span class="tag-chip">Phred Q Scoring Math</span>
            <span class="tag-chip">Artifact Deconvolution</span>
            <span class="tag-chip">Sanger Troubleshooting</span>
          </div>
        </div>
        <div class="card-cta">
          <span>Read Complete Technical Guide</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </div>
      </a>

      <!-- Article 11: RT-qPCR -->
      <a href="/library/rt-qpcr" class="article-card" data-category="molecular-biology techniques" data-title="rt-qpcr quantitative pcr primer design 2^-ddct livak schmittgen miqe amplification efficiency standard curve melt curve" data-keywords="rt-qpcr, qpcr, reverse transcription, real-time pcr, sybr green, taqman, miqe guidelines, exon-spanning primers, 2^-deltadelta ct, livak method, amplification efficiency, standard curve, melt curve analysis, reference genes">
        <div>
          <div class="card-meta">
            <span class="category-tag">Molecular Biology &amp; Gene Expression</span>
            <span class="difficulty-tag">Advanced Foundation</span>
            <span class="read-time">20 min read</span>
          </div>
          <h2 class="card-title">RT-qPCR Primer Design &amp; The 2^-ΔΔCt Method: Mathematical Derivation &amp; MIQE Guidelines</h2>
          <p class="card-desc">
            A comprehensive reference for quantitative reverse-transcription PCR: MIQE compliance, exon-spanning and intron-flanking primer thermodynamics, standard curve amplification efficiency calculations (E = 10^(-1/slope) - 1), melt curve dissociation peak deconvolution, and full step-by-step Livak-Schmittgen 2^-ΔΔCt worked problem.
          </p>
          <div class="card-tags">
            <span class="tag-chip">MIQE Checklist Rules</span>
            <span class="tag-chip">Exon-Spanning Primers</span>
            <span class="tag-chip">Amplification Efficiency Formula</span>
            <span class="tag-chip">2^-ΔΔCt Derivation</span>
            <span class="tag-chip">Melt Curve Dissociation</span>
          </div>
        </div>
        <div class="card-cta">
          <span>Read Complete Technical Guide</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </div>
      </a>

      <!-- Article 12: Sequence Alignment -->
      <a href="/library/sequence-alignment" class="article-card" data-category="bioinformatics" data-title="pairwise sequence alignment needleman wunsch smith waterman dynamic programming blosum62 pam250 affine gap traceback" data-keywords="sequence alignment, needleman-wunsch, smith-waterman, dynamic programming, blosum62, pam250, affine gap penalties, gotoh algorithm, traceback, bioinformatics, scoring matrix, global alignment, local alignment">
        <div>
          <div class="card-meta">
            <span class="category-tag">Computational Biology &amp; Bioinformatics</span>
            <span class="difficulty-tag">Core Foundation</span>
            <span class="read-time">22 min read</span>
          </div>
          <h2 class="card-title">Pairwise Sequence Alignment: Needleman-Wunsch vs. Smith-Waterman Dynamic Programming Guide</h2>
          <p class="card-desc">
            Master the algorithmic foundations of biological sequence comparison: global Needleman-Wunsch vs local Smith-Waterman recurrence equations, log-odds scoring matrices (PAM vs BLOSUM), Gotoh affine gap models, step-by-step cell-by-cell matrix calculations with traceback, and complexity analysis.
          </p>
          <div class="card-tags">
            <span class="tag-chip">Needleman-Wunsch Global DP</span>
            <span class="tag-chip">Smith-Waterman Local DP</span>
            <span class="tag-chip">BLOSUM vs PAM Matrices</span>
            <span class="tag-chip">Affine Gap Models</span>
            <span class="tag-chip">Worked Matrix Traceback</span>
          </div>
        </div>
        <div class="card-cta">
          <span>Read Complete Technical Guide</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </div>
      </a>
`;

// Update library/index.html
const hubPath = path.join(root, 'library/index.html');
let hubContent = fs.readFileSync(hubPath, 'utf8');

const blastCardEnd = '        </div>\n      </a>\n    </main>';
const blastCardEndCrlf = '        </div>\r\n      </a>\r\n    </main>';

if (hubContent.includes('western-blot')) {
  console.log('library/index.html already contains new cards.');
} else {
  if (hubContent.includes('href="/library/ncbi-blast"')) {
    const mainCloseTag = '</main>';
    const lastCardIdx = hubContent.indexOf(mainCloseTag);
    if (lastCardIdx !== -1) {
      hubContent = hubContent.slice(0, lastCardIdx) + newCardsHtml + '    ' + hubContent.slice(lastCardIdx);
      fs.writeFileSync(hubPath, hubContent, 'utf8');
      console.log('Successfully updated library/index.html with 6 new guide cards.');
    }
  }
}

// Copy updated library/index.html to library.html
fs.writeFileSync(path.join(root, 'library.html'), hubContent, 'utf8');
console.log('Successfully copied to library.html');

// 2. Add cross links to existing library articles:
// sds-page.html -> add links to western-blot and enzyme-kinetics
const sdsPath = path.join(root, 'library/sds-page.html');
let sdsContent = fs.readFileSync(sdsPath, 'utf8');
if (!sdsContent.includes('/library/western-blot')) {
  const target = '<a href="/library/pcr"';
  const addition = `<a href="/library/western-blot" class="cross-link-card">
          <h4>Western Blotting Protocol &amp; Buffer Chemistry</h4>
          <p>Learn Towbin buffer stoichiometry, wet/semi-dry transfer sandwich assembly, and PVDF stripping protocols.</p>
        </a>
        <a href="/library/enzyme-kinetics" class="cross-link-card">
          <h4>Enzyme Kinetics &amp; Lineweaver-Burk Plots</h4>
          <p>Study steady-state kinetics, double-reciprocal linear transformations, and competitive inhibition kinetics.</p>
        </a>
        <a href="/library/pcr"`;
  sdsContent = sdsContent.replace(target, addition);
  fs.writeFileSync(sdsPath, sdsContent, 'utf8');
  console.log('Successfully updated cross-links in library/sds-page.html');
}

// pcr.html -> add links to rt-qpcr and restriction-digestion
const pcrPath = path.join(root, 'library/pcr.html');
let pcrContent = fs.readFileSync(pcrPath, 'utf8');
if (!pcrContent.includes('/library/rt-qpcr')) {
  const target = '<a href="/library/dna-replication"';
  const addition = `<a href="/library/rt-qpcr" class="cross-link-card">
          <h4>RT-qPCR &amp; The 2^-ΔΔCt Method</h4>
          <p>Master MIQE-compliant exon-spanning primer design, amplification efficiency, and fold-change math.</p>
        </a>
        <a href="/library/restriction-digestion" class="cross-link-card">
          <h4>Restriction Digestion &amp; Molecular Cloning</h4>
          <p>Explore Type II endonuclease unit calculations, star activity mitigation, and 3:1 molar ligation formulas.</p>
        </a>
        <a href="/library/dna-replication"`;
  pcrContent = pcrContent.replace(target, addition);
  fs.writeFileSync(pcrPath, pcrContent, 'utf8');
  console.log('Successfully updated cross-links in library/pcr.html');
}

// ncbi-blast.html -> add links to sequence-alignment and sanger-sequencing
const blastPath = path.join(root, 'library/ncbi-blast.html');
let blastContent = fs.readFileSync(blastPath, 'utf8');
if (!blastContent.includes('/library/sequence-alignment')) {
  const target = '<a href="/library/crispr-cas9"';
  const addition = `<a href="/library/sequence-alignment" class="cross-link-card">
          <h4>Pairwise Sequence Alignment (NW &amp; SW)</h4>
          <p>Understand Needleman-Wunsch global and Smith-Waterman local dynamic programming with worked matrix derivations.</p>
        </a>
        <a href="/library/sanger-sequencing" class="cross-link-card">
          <h4>Sanger Sequencing &amp; Chromatogram Analysis</h4>
          <p>Learn fluorophore peak reading, Phred quality scoring (Q = -10 log10 P), and trace troubleshooting.</p>
        </a>
        <a href="/library/crispr-cas9"`;
  blastContent = blastContent.replace(target, addition);
  fs.writeFileSync(blastPath, blastContent, 'utf8');
  console.log('Successfully updated cross-links in library/ncbi-blast.html');
}

// resources.html -> add links in modules 7, 8, 11
const resPath = path.join(root, 'resources.html');
let resContent = fs.readFileSync(resPath, 'utf8');
let resModified = false;
if (!resContent.includes('/library/western-blot')) {
  resContent = resContent.replace(
    'href="/library/sds-page"',
    'href="/library/western-blot" style="margin-right:0.5rem;">Western Blotting Guide</a> &bull; <a href="/library/sds-page"'
  );
  resModified = true;
}
if (!resContent.includes('/library/enzyme-kinetics')) {
  resContent = resContent.replace(
    'href="/library/glycolysis"',
    'href="/library/enzyme-kinetics" style="margin-right:0.5rem;">Enzyme Kinetics Guide</a> &bull; <a href="/library/glycolysis"'
  );
  resModified = true;
}
if (!resContent.includes('/library/sequence-alignment')) {
  resContent = resContent.replace(
    'href="/library/ncbi-blast"',
    'href="/library/sequence-alignment" style="margin-right:0.5rem;">Dynamic Programming Alignment</a> &bull; <a href="/library/ncbi-blast"'
  );
  resModified = true;
}
if (resModified) {
  fs.writeFileSync(resPath, resContent, 'utf8');
  console.log('Successfully updated cross-links in resources.html');
}

console.log('All library hubs and cross-links updated successfully.');
