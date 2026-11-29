const fs = require('fs');

let html = fs.readFileSync('library/crispr-cas9.html', 'utf8');

// Extra CSS
const extraCss = `
  /* Enhanced Academic Styling: Learning Objectives, Worked Examples, Knowledge Checks */
  .objectives-card {
    background: linear-gradient(135deg, var(--bg-surface) 0%, var(--color-primary-light) 100%);
    border: 1px solid var(--color-primary-border);
    border-left: 5px solid var(--color-primary);
    border-radius: var(--radius-md);
    padding: 1.5rem 1.75rem;
    margin: 2rem 0;
    box-shadow: var(--shadow-sm);
  }
  .objectives-card h3 {
    margin: 0 0 0.75rem 0;
    font-size: 1.15rem;
    font-weight: 800;
    color: var(--color-primary);
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .objectives-list {
    margin: 0;
    padding-left: 1.4rem;
    line-height: 1.7;
    color: var(--text-secondary);
  }
  .objectives-list li { margin-bottom: 0.4rem; }
  .objectives-list strong { color: var(--text-main); }

  .worked-example-box {
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-left: 5px solid #0284c7;
    border-radius: var(--radius-md);
    padding: 1.75rem;
    margin: 2rem 0;
    box-shadow: var(--shadow-sm);
  }
  .worked-example-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .worked-example-title {
    font-size: 1.15rem;
    font-weight: 800;
    color: #0369a1;
    margin: 0;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .worked-example-tag {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    background: #e0f2fe;
    color: #0369a1;
    padding: 0.25rem 0.65rem;
    border-radius: var(--radius-full);
    border: 1px solid #bae6fd;
  }
  .calculation-step {
    background: var(--bg-subtle);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    padding: 1rem 1.25rem;
    margin: 0.85rem 0;
    font-size: 0.95rem;
    line-height: 1.6;
  }
  .step-num {
    font-weight: 800;
    color: var(--color-primary);
    margin-right: 0.35rem;
  }
  .calculation-step code {
    font-family: var(--font-family-mono);
    font-size: 0.9em;
    background: var(--bg-surface);
    padding: 0.15rem 0.4rem;
    border-radius: 4px;
    border: 1px solid var(--border-color);
  }

  .quiz-section {
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    padding: 2.25rem 2rem;
    margin: 3rem 0;
    box-shadow: var(--shadow-md);
  }
  .quiz-header {
    margin-bottom: 1.75rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 1rem;
  }
  .quiz-card {
    background: var(--bg-subtle);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    padding: 1.5rem;
    margin-bottom: 1.5rem;
  }
  .quiz-question {
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--text-main);
    margin-bottom: 1rem;
    line-height: 1.5;
  }
  .quiz-options {
    list-style: none;
    padding: 0;
    margin: 0 0 1rem 0;
  }
  .quiz-option {
    padding: 0.65rem 1rem;
    margin-bottom: 0.5rem;
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    font-size: 0.92rem;
    color: var(--text-secondary);
    display: flex;
    align-items: flex-start;
    gap: 0.6rem;
  }
  .quiz-option-key {
    font-weight: 800;
    color: var(--text-main);
    min-width: 22px;
  }
  .quiz-explanation {
    background: var(--bg-surface);
    border-left: 4px solid var(--color-primary);
    padding: 1rem 1.25rem;
    border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
    font-size: 0.92rem;
    line-height: 1.6;
    margin-top: 0.75rem;
  }
  .quiz-explanation strong { color: var(--color-primary); }
  .ref-doi {
    display: inline-block;
    font-family: var(--font-family-mono);
    font-size: 0.78rem;
    color: var(--text-muted);
    background: var(--bg-subtle);
    padding: 0.1rem 0.45rem;
    border-radius: 4px;
    margin-left: 0.5rem;
    border: 1px solid var(--border-color);
  }
`;

if (!html.includes('.objectives-card')) {
  html = html.replace('</style>', extraCss + '\n</style>');
}

// Author row
html = html.replace(
  /<div class="author-row">[\s\S]*?<\/div>\s*<\/header>/,
  `<div class="author-row">
        <div>Author: <span class="author-name">BioBuddy Academic Life Sciences Team</span></div>
        <div>Curriculum Alignment: <span>GATE BT/XL, CSIR-NET Life Sciences, University Syllabi</span></div>
        <div>Educational Level: <span>Undergraduate &amp; Postgraduate Genetic Engineering</span></div>
      </div>
    </header>`
);

// Objectives
const objectivesHtml = `
      <!-- Learning Objectives -->
      <section class="objectives-card" aria-label="Learning Objectives">
        <h3>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          Learning Objectives
        </h3>
        <ul class="objectives-list">
          <li><strong>Endogenous Adaptive Immunity:</strong> Trace the evolutionary origin of CRISPR loci in bacteria/archaea, including spacer acquisition from bacteriophages, pre-crRNA processing, and ribonucleoprotein surveillance.</li>
          <li><strong>SpCas9 Structural Architecture:</strong> Dissect the multi-domain architecture of <em>Streptococcus pyogenes</em> Cas9 (REC lobe, HNH endonuclease, RuvC endonuclease, and PAM-Interacting Domain).</li>
          <li><strong>Target Interrogation &amp; Cleavage:</strong> Map the thermodynamic mechanism of 5'-NGG-3' PAM recognition, R-loop strand displacement, and coordinated phosphodiester bond cleavage 3 bp upstream of the PAM.</li>
          <li><strong>Cellular Repair Fates (NHEJ vs HDR):</strong> Differentiate error-prone Non-Homologous End Joining (gene knockout via frameshift indels) from high-fidelity Homology-Directed Repair (precise knock-in via donor templates).</li>
          <li><strong>Next-Generation Precision Editing:</strong> Compare base editors (cytidine/adenine deaminases without double-strand breaks) and prime editors (pegRNA-directed reverse transcriptase) with standard Cas9 nuclease.</li>
          <li><strong>Therapeutics &amp; Biosafety:</strong> Evaluate the clinical milestone of FDA-approved exa-cel (Casgevy) for sickle cell anemia, genome-wide off-target detection methods (GUIDE-seq), and bioethical boundaries.</li>
        </ul>
      </section>
`;

if (!html.includes('Learning Objectives')) {
  html = html.replace('<article class="article-content">', '<article class="article-content">\n' + objectivesHtml);
}

// Comparison Table: Genome Editing Technologies
const compTableHtml = `
        <h3 class="subsection-heading">Genome Editing Technologies: Structural &amp; Functional Comparison</h3>
        <div class="table-responsive">
          <table class="scientific-table">
            <thead>
              <tr>
                <th>Technology</th>
                <th>Targeting Mechanism</th>
                <th>Cleavage Mechanism</th>
                <th>Design / Synthesis Complexity</th>
                <th>Multiplexing Capability</th>
                <th>Off-Target Risk &amp; Fidelity</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Zinc Finger Nucleases (ZFNs)</strong></td>
                <td>Engineered C2H2 zinc finger protein domains (3 bp recognized per finger)</td>
                <td>FokI endonuclease dimer (requires obligate dimerization)</td>
                <td>Very High (laborious protein re-engineering for each new target)</td>
                <td>Very Low (difficult to express multiple pairs)</td>
                <td>Moderate; context-dependent off-target binding.</td>
              </tr>
              <tr>
                <td><strong>TALENs</strong></td>
                <td>TALE protein repeat variable diresidues (RVDs: NI=A, HD=C, NG=T, NN=G)</td>
                <td>FokI endonuclease dimer</td>
                <td>Moderate to High (repetitive DNA constructs require golden-gate cloning)</td>
                <td>Low to Moderate</td>
                <td>High specificity; lower off-target frequency than early Cas9.</td>
              </tr>
              <tr>
                <td><strong>CRISPR-Cas9 Nuclease</strong></td>
                <td>20-nt single-guide RNA (sgRNA) complementary base-pairing</td>
                <td>Intrinsic HNH and RuvC endonucleases generate blunt DSB</td>
                <td>Extremely Low (simple chemical synthesis of 20-nt oligo spacer)</td>
                <td>Exceptional (can target dozens of loci with multiple sgRNAs)</td>
                <td>Moderate; mitigated by high-fidelity Cas9 variants (eSpCas9, SpCas9-HF1, HiFi Cas9).</td>
              </tr>
              <tr>
                <td><strong>Base Editors (CBE / ABE)</strong></td>
                <td>sgRNA targeting via catalytically impaired dCas9 / Cas9 nickase (D10A)</td>
                <td>Deaminase (e.g. TadA for A→G, APOBEC for C→T); zero double-strand break</td>
                <td>Low (sgRNA spacer redesign within strict editing window)</td>
                <td>High</td>
                <td>Very High; eliminates indel formation, translocations, and p53 activation.</td>
              </tr>
              <tr>
                <td><strong>Prime Editors (PE2 / PE3)</strong></td>
                <td>prime editing guide RNA (pegRNA) with spacer, primer binding site (PBS), and reverse transcriptase template (RTT)</td>
                <td>Cas9 nickase (H840A) fused to engineered M-MLV Reverse Transcriptase; zero DSB</td>
                <td>Moderate (requires dual optimization of PBS length and RTT sequence)</td>
                <td>Moderate to High</td>
                <td>Highest precision; enables all 12 base-to-base transitions/transversions plus precise insertions (&lt;50 bp) and deletions.</td>
              </tr>
            </tbody>
          </table>
        </div>
`;

if (!html.includes('Genome Editing Technologies: Structural &amp; Functional Comparison')) {
  html = html.replace('</section>\n\n      <!-- Section 3 -->', compTableHtml + '\n      </section>\n\n      <!-- Section 3 -->');
}

// Worked Calculations Section
const workedExamplesHtml = `
      <!-- Worked Laboratory Calculations & sgRNA Design Protocol -->
      <section id="worked-examples" class="content-section">
        <h2 class="section-heading"><span class="num">5B</span> Laboratory Protocol Calculations &amp; sgRNA Design</h2>
        <p>Successful CRISPR experiments demand quantitative biophysical design, thermodynamic scoring, and donor template engineering:</p>

        <!-- Worked Example 1 -->
        <div class="worked-example-box">
          <div class="worked-example-header">
            <h4 class="worked-example-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              Worked Example 1: sgRNA Selection &amp; PAM Scanning on Human Beta-Globin (HBB) Exon 1
            </h4>
            <span class="worked-example-tag">Oligo Design Protocol</span>
          </div>
          <p><strong>Scenario:</strong> You are targeting the sickle cell mutation (Glu6Val: GAG → GTG) located in human <em>HBB</em> exon 1. Inspect the genomic region and design an optimal sgRNA:</p>
          <pre style="background:var(--bg-subtle); padding:0.75rem 1rem; border-radius:6px; font-family:var(--font-family-mono); font-size:0.88rem; overflow-x:auto;">
Sense (5'→3'):   5'- C T G A C T C C T G A G G A G A A G T C T G C C G T T A C T -3'
Antisense (3'→5'): 3'- G A C T G A G G A C T C C T C T T C A G A C G G C A A T G A -5'
          </pre>

          <div class="calculation-step">
            <span class="step-num">Step 1:</span> Scan for canonical 5'-NGG-3' SpCas9 PAM motifs:
            <br>• On the sense strand, note the sequence: <code>...C T G A G <strong>G A G</strong>...</code> (no NGG). But adjacent: <code>...C T C C T G A <strong>G G A</strong> G A A G T C <strong>T G C</strong> <strong>C G T</strong>...</code>
            <br>• On the antisense strand: looking 5'→3' (right to left): <code>5'- A G T A A C G G C A G A C T T C T <strong>C C T</strong> C A G G A G T C A G -3'</code>.
            <br>Found PAM motif: <code>5'-CCT-3'</code> on antisense strand corresponds to <strong>5'-AGG-3'</strong> on sense strand!
          </div>

          <div class="calculation-step">
            <span class="step-num">Step 2:</span> Extract the 20-nt spacer immediately 5' upstream of the PAM:
            <br>Antisense target spacer: <code>5'- G T A A C G G C A G A C T T C T C C T C -3'</code> (PAM is AGG).
            <br>Calculate GC content: G+C = 11 bases / 20 = <strong>55.0%</strong> (ideal 40–60% window).
            <br>Check poly-T check: No tract of 4 or more consecutive T's (which causes premature termination by RNA Polymerase III during U6 promoter transcription).
          </div>

          <div class="calculation-step">
            <span class="step-num">Step 3:</span> Identify exact cleavage site:
            <br>SpCas9 endonucleases cleave exactly <strong>3 base pairs upstream</strong> of the PAM.
            <br>Because the sickle mutation site (codon 6) is located 2 bp from this cleavage plane, Cas9 cut occurs precisely within the pathogenic locus, maximizing HDR efficiency!
          </div>
        </div>

        <!-- Worked Example 2 -->
        <div class="worked-example-box">
          <div class="worked-example-header">
            <h4 class="worked-example-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              Worked Example 2: Designing an Asymmetric ssODN Donor for Precise Point Mutation Repair
            </h4>
            <span class="worked-example-tag">HDR Template Engineering</span>
          </div>
          <p><strong>Scenario:</strong> Design a single-stranded oligodeoxynucleotide (ssODN) donor template to correct the sickle mutation (GTG → GAG) via Homology-Directed Repair (HDR):</p>

          <div class="calculation-step">
            <span class="step-num">Step 1:</span> Establish homology arm lengths:
            <br>High-efficiency single-stranded donors require asymmetric homology arms complementary to the non-target strand:
            <br>• Distal arm (3' of cut): ~36 nucleotides.
            <br>• Proximal arm (5' of cut): ~90 nucleotides. Total oligo length = 127 nucleotides.
          </div>

          <div class="calculation-step">
            <span class="step-num">Step 2:</span> Introduce the corrective nucleotide and blocking mutations:
            <br>1. Replace mutant T with normal wild-type A: <code>GTG (Val) → GAG (Glu)</code>.
            <br>2. <strong>Crucial Silent Blocking Mutation:</strong> Introduce a synonymous silent mutation in the PAM motif (e.g. change <code>5'-AGG-3'</code> to <code>5'-AGA-3'</code>, Arg codon preserved).
            <br><em>Mechanism:</em> Disabling the PAM in the repair template prevents Cas9 from binding and re-cleaving the newly edited chromosomal allele, increasing overall knock-in efficiency from ~5% to &gt;40%!
          </div>
        </div>
      </section>
`;

if (!html.includes('Laboratory Protocol Calculations &amp; sgRNA Design')) {
  html = html.replace('<!-- Section 6: Cellular Repair Pathways -->', workedExamplesHtml + '\n\n      <!-- Section 6: Cellular Repair Pathways -->');
}

// Self-Assessment Knowledge Check
const quizHtml = `
      <!-- Section 8B: Knowledge-Check Questions & Pedagogical Explanations -->
      <section id="knowledge-check" class="quiz-section">
        <div class="quiz-header">
          <h2 class="section-heading" style="margin:0;"><span class="num">8B</span> Self-Assessment Knowledge Check</h2>
          <p style="margin:0.5rem 0 0 0; color:var(--text-secondary);">Test your comprehension of CRISPR-Cas9 molecular architecture, cleavage mechanics, and cellular repair with these examination questions:</p>
        </div>

        <!-- Question 1 -->
        <div class="quiz-card">
          <div class="quiz-question">1. In the <em>Streptococcus pyogenes</em> Cas9 nuclease, which catalytic domain is specifically responsible for cleaving the DNA strand complementary to the sgRNA guide (target strand)?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> RuvC endonuclease domain</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> HNH endonuclease domain</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> PAM-Interacting Domain (PID)</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> REC1 recognition lobe</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: B.</strong> SpCas9 contains two distinct catalytic nuclease domains: The <strong>HNH domain</strong> cleaves the target strand (the strand hybridized directly to the 20-nt guide RNA), while the <strong>RuvC-like domain</strong> cleaves the non-target displaced strand. Both cuts occur coordinately 3 base pairs upstream of the PAM, generating a clean blunt-ended double-strand break (DSB). Mutating catalytic residues in HNH (e.g. H840A) or RuvC (e.g. D10A) converts Cas9 into a single-stranded nickase.
          </div>
        </div>

        <!-- Question 2 -->
        <div class="quiz-card">
          <div class="quiz-question">2. What happens immediately if a 20-nucleotide sgRNA has perfect complementarity to a genomic locus, but the adjacent 3' flanking genomic sequence is 5'-AGC-3' instead of 5'-NGG-3'?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> Cas9 cleaves normally because RNA-DNA complementarity is the sole determinant of activity.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> Cas9 binds transiently but fails to form a stable R-loop, resulting in zero DNA cleavage.</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> Cas9 converts into a non-specific exonuclease and degrades the surrounding chromosome.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> Cellular DNA ligase seals the complex before cleavage can initiate.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: B.</strong> The Protospacer Adjacent Motif (PAM, <code>5'-NGG-3'</code> for SpCas9) is an absolute physical prerequisite for target recognition. The PAM-Interacting Domain (PID) of Cas9 must first bind the major and minor grooves of the duplex PAM to trigger local DNA unzipping and seed sequence interrogation. Without a valid PAM, Cas9 cannot initiate duplex unwinding, R-loop formation cannot occur, and zero endonuclease cleavage takes place.
          </div>
        </div>

        <!-- Question 3 -->
        <div class="quiz-card">
          <div class="quiz-question">3. Why is Homology-Directed Repair (HDR) largely restricted to the S and G<sub>2</sub> phases of the eukaryotic cell cycle, whereas Non-Homologous End Joining (NHEJ) operates throughout the entire cell cycle?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> HDR requires sister chromatids and CDK1-mediated phosphorylation to activate resection nucleases (CtIP, MRN complex), which are active only in S/G<sub>2</sub>.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> Cas9 cannot enter the cell nucleus during G<sub>1</sub> phase.</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> DNA ligase IV is destroyed during S-phase.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> RNA guides are degraded by ribonucleases outside S/G<sub>2</sub>.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: A.</strong> Homology-Directed Repair requires an initial 5'→3' end-resection step to generate 3' single-stranded DNA tails capable of invading a homologous template (mediated by Rad51). The key resection factor, CtIP, is activated by Cyclin-dependent kinase (CDK1/CDK2) phosphorylation, which only occurs during S and G<sub>2</sub> phases when a sister chromatid is physically available as a repair template. In G<sub>1</sub>, low CDK activity keeps Ku70/Ku80 and NHEJ dominant.
          </div>
        </div>

        <!-- Question 4 -->
        <div class="quiz-card">
          <div class="quiz-question">4. How does base editing (such as an Adenine Base Editor, ABE) achieve precise single-nucleotide C•G to T•A or A•T to G•C conversions without generating double-strand DNA breaks?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> It fuses a deaminated RNA polymerase to standard Cas9.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> It fuses an engineered single-stranded DNA deaminase to a Cas9 nickase, chemically modifying the target base within a displaced R-loop window, followed by nicking the unedited strand.</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> It synthesizes synthetic nucleotides inside the ribosomal core.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> It replaces the entire histone octamer with a mutated chromatin fiber.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: B.</strong> Base editors consist of a catalytically impaired Cas9 nickase (e.g. Cas9-D10A) covalently tethered to a nucleobase deaminase enzyme (such as an evolved TadA deaminase for ABEs or an APOBEC/rAPOBEC1 cytidine deaminase for CBEs). The sgRNA directs Cas9 to unwind the target DNA, exposing a single-stranded non-target loop (the editing window, typically positions 4–8 of the protospacer). The deaminase converts target adenine to inosine (which cellular polymerases read as guanine) or cytidine to uracil (read as thymine), while the nickase nicks the unedited opposite strand to bias mismatch repair toward incorporating the desired edit—all without creating cytotoxic double-strand breaks.
          </div>
        </div>
      </section>
`;

if (!html.includes('Self-Assessment Knowledge Check')) {
  html = html.replace('<!-- Section 9: Academic References -->', quizHtml + '\n\n      <!-- Section 9: Academic References -->');
}

// Update references
const updatedRefs = `
        <h2 class="section-heading"><span class="num">9</span> Academic References &amp; Foundational Literature</h2>
        <ol style="margin-left: 1.5rem; line-height: 1.9;">
          <li><strong>Jinek, M., Chylinski, K., Fonfara, I., Hauer, M., Doudna, J. A., &amp; Charpentier, E.</strong> (2012). A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity. <em>Science</em>, 337(6096), 816–821. <span class="ref-doi">doi:10.1126/science.1225829</span> <span class="ref-doi">PMID: 22745249</span></li>
          <li><strong>Cong, L., Ran, F. A., Cox, D., Lin, S., Barretto, R., Habib, N., Hsu, P. D., Wu, X., Jiang, W., Marraffini, L. A., &amp; Zhang, F.</strong> (2013). Multiplex genome engineering using CRISPR/Cas systems. <em>Science</em>, 339(6121), 819–823. <span class="ref-doi">doi:10.1126/science.1231143</span> <span class="ref-doi">PMID: 23287718</span></li>
          <li><strong>Mali, P., Yang, L., Esvelt, K. M., Aach, J., Guell, M., DiCarlo, J. E., Norville, J. E., &amp; Church, G. M.</strong> (2013). RNA-guided human genome engineering via Cas9. <em>Science</em>, 339(6121), 823–826. <span class="ref-doi">doi:10.1126/science.1232033</span> <span class="ref-doi">PMID: 23287722</span></li>
          <li><strong>Doudna, J. A., &amp; Charpentier, E.</strong> (2014). The new frontier of genome engineering with CRISPR-Cas9. <em>Science</em>, 346(6213), 1258096. <span class="ref-doi">doi:10.1126/science.1258096</span> <span class="ref-doi">PMID: 25430774</span></li>
          <li><strong>Komor, A. C., Kim, Y. B., Packer, M. S., Zuris, J. A., &amp; Liu, D. R.</strong> (2016). Programmable editing of a target base in genomic DNA without double-stranded DNA cleavage. <em>Nature</em>, 533(7603), 420–424. <span class="ref-doi">doi:10.1038/nature17946</span> <span class="ref-doi">PMID: 27096365</span></li>
          <li><strong>Anzalone, A. V., Randolph, P. B., Davis, J. R., et al.</strong> (2019). Search-and-replace local sequence genome editing without double-strand breaks or donor DNA. <em>Nature</em>, 576(7785), 149–157. <span class="ref-doi">doi:10.1038/s41586-019-1711-4</span> <span class="ref-doi">PMID: 31634902</span></li>
        </ol>
`;

html = html.replace(/<h2 class="section-heading"><span class="num">9<\/span> Academic References &amp; Foundational Literature<\/h2>[\s\S]*?<\/ol>/, updatedRefs.trim());

fs.writeFileSync('library/crispr-cas9.html', html, 'utf8');
console.log('library/crispr-cas9.html upgraded successfully!');
