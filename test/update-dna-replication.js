const fs = require('fs');

let html = fs.readFileSync('library/dna-replication.html', 'utf8');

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

// Update author row
html = html.replace(
  /<div class="author-row">[\s\S]*?<\/div>\s*<\/header>/,
  `<div class="author-row">
        <div>Author: <span class="author-name">BioBuddy Academic Life Sciences Team</span></div>
        <div>Curriculum Alignment: <span>GATE BT/XL, CSIR-NET Life Sciences, University Syllabi</span></div>
        <div>Educational Level: <span>Undergraduate &amp; Postgraduate Molecular Biology</span></div>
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
          <li><strong>Semiconservative Density Proof:</strong> Interpret the Meselson-Stahl <sup>15</sup>N/<sup>14</sup>N equilibrium density gradient centrifugation experiment and distinguish semiconservative from conservative and dispersive models.</li>
          <li><strong>Replisome Machine Architecture:</strong> Map homologous enzymatic functions between prokaryotes (DnaA, DnaB, DnaG, DNA Pol III holoenzyme, β-clamp, γ-clamp loader) and eukaryotes (ORC, MCM2-7, Cdc45, GINS, Pol α-primase, Pol δ, Pol ε, PCNA, RFC).</li>
          <li><strong>Replication Fork Coordination:</strong> Explain the Trombone Model coupling leading and lagging strand synthesis, Okazaki fragment looping, RNA primer removal (Pol I vs FEN1/Dna2), and nick sealing by DNA ligase.</li>
          <li><strong>Fidelity &amp; Mismatch Repair:</strong> Analyze the multi-tiered fidelity safeguards (base selection 10<sup>-5</sup>, 3'→5' exonucleolytic proofreading 10<sup>-2</sup>, and post-replicative mismatch repair MutS/MutL/MutH 10<sup>-3</sup>) yielding an overall genomic error rate &lt; 10<sup>-10</sup>.</li>
          <li><strong>The End-Replication Problem:</strong> Characterize linear chromosome shortening in lagging strand telomeres, the ribonucleoprotein structure of telomerase (TERT reverse transcriptase and TERC RNA template), and the shelterin protection complex.</li>
        </ul>
      </section>
`;

if (!html.includes('Learning Objectives')) {
  html = html.replace('<article class="article-content">', '<article class="article-content">\n' + objectivesHtml);
}

// Insert Worked Calculations after Section 4
const workedExamplesHtml = `
      <!-- Worked Laboratory Calculations & Replication Dynamics -->
      <section id="worked-examples" class="content-section">
        <h2 class="section-heading"><span class="num">4B</span> Quantitative Replisome Calculations &amp; Kinetics</h2>
        <p>Understanding replisome mechanics requires quantitative modeling of elongation speed, origin spacing, and Okazaki fragment processing:</p>

        <!-- Worked Example 1 -->
        <div class="worked-example-box">
          <div class="worked-example-header">
            <h4 class="worked-example-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              Worked Example 1: Bacterial Genome Replication Time vs S-Phase Origin Firing Kinetics
            </h4>
            <span class="worked-example-tag">Replisome Kinetics</span>
          </div>
          <p><strong>Scenario:</strong> Compare the replication dynamics of the circular <em>Escherichia coli</em> chromosome (4.64 × 10<sup>6</sup> bp, single origin <em>oriC</em>) with a human diploid fibroblast genome (6.0 × 10<sup>9</sup> bp, S-phase duration = 8.0 hours):</p>
          
          <div class="calculation-step">
            <span class="step-num">Step 1:</span> Calculate <em>E. coli</em> replication time:
            <br>Because replication is bidirectional from <em>oriC</em>, two replication forks move outward at an average velocity of <code>v = 1,000 nucleotides/second/fork</code>.
            <br>Distance per fork = <code>4,640,000 bp / 2 = 2,320,000 bp</code>.
            <br>Time <code>t = 2,320,000 bp / (1,000 nt/s) = 2,320 seconds = <strong>38.67 minutes</strong></code>.
            <br><em>Biological Fact:</em> In nutrient-rich broth where <em>E. coli</em> doubles every 20 minutes, bacteria initiate secondary and tertiary rounds of replication from <em>oriC</em> before the primary round finishes (multifork replication).
          </div>

          <div class="calculation-step">
            <span class="step-num">Step 2:</span> Calculate minimum active replication origins required in human S-phase:
            <br>Eukaryotic replisomes move substantially slower due to nucleosome displacement: <code>v = 50 nucleotides/second/fork</code> (or 100 nt/s per bidirectional replicon).
            <br>Total bases to replicate = 6.0 × 10<sup>9</sup> bp. S-phase time = <code>8.0 hr × 3,600 s/hr = 28,800 seconds</code>.
            <br>DNA replicated per bidirectional origin during 8 hours = <code>100 nt/s × 28,800 s = 2,880,000 bp (2.88 Mb)</code>.
            <br>Minimum simultaneous origins required = <code>6.0 × 10<sup>9</sup> bp / 2.88 × 10<sup>6</sup> bp ≈ <strong>2,084 origins</strong></code>.
            <br><em>Biological Reality:</em> Because origins fire asynchronously in clusters and average replicon size is 50–100 kb, human cells license ~30,000 to 50,000 origins per cell cycle to ensure complete duplication without fork collapse.
          </div>
        </div>

        <!-- Worked Example 2 -->
        <div class="worked-example-box">
          <div class="worked-example-header">
            <h4 class="worked-example-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              Worked Example 2: Okazaki Fragment Stoichiometry &amp; Ligase Energy Consumption
            </h4>
            <span class="worked-example-tag">Lagging Strand Energetics</span>
          </div>
          <p><strong>Scenario:</strong> Calculate the number of Okazaki fragments synthesized and the stoichiometric energy consumption (NAD<sup>+</sup> or ATP) required to replicate a 150-megabase (150 × 10<sup>6</sup> bp) human chromosome:</p>

          <div class="calculation-step">
            <span class="step-num">Step 1:</span> Determine number of Okazaki fragments on lagging strand:
            <br>Lagging strand DNA accounts for 50% of the newly synthesized chromosome (75 × 10<sup>6</sup> bp).
            <br>Average eukaryotic Okazaki fragment size = 150 bp (10 nt RNA primer + 140 nt DNA).
            <br>Total Okazaki fragments = <code>75,000,000 bp / 150 bp = <strong>500,000 fragments</strong></code>.
          </div>

          <div class="calculation-step">
            <span class="step-num">Step 2:</span> Calculate primer excision and ligation energetics:
            <br>Each Okazaki fragment requires:
            <br>1. RNA primer removal by Pol δ displacement synthesis and flap endonuclease FEN1 cleavage.
            <br>2. Phosphodiester bond sealing by eukaryotic <strong>DNA Ligase I</strong>, which consumes 1 molecule of ATP (forming AMP + PP<sub>i</sub>) per nick.
            <br><code>Total ATP consumed by DNA Ligase I = 500,000 moles of ATP per chromosome replication</code>.
            <br><em>Contrast with Prokaryotes:</em> Bacterial DNA ligase consumes <strong>NAD<sup>+</sup></strong> (yielding NMN + AMP) rather than ATP to drive nick sealing.
          </div>
        </div>
      </section>
`;

if (!html.includes('Quantitative Replisome Calculations &amp; Kinetics')) {
  html = html.replace('<!-- Section 5: Scientific Diagram -->', workedExamplesHtml + '\n\n      <!-- Section 5: Scientific Diagram -->');
}

// Insert Replication Inhibitors & Pathology Table into Section 8
const inhibitorsHtml = `
        <h3 class="subsection-heading">Pharmacological Inhibitors of DNA Replication &amp; Clinical Pathology</h3>
        <p>Because rapid DNA replication is the hallmark of proliferating pathogens and neoplastic cancer cells, replisome components serve as primary targets for chemotherapeutics and antibiotics:</p>
        <div class="table-responsive">
          <table class="scientific-table">
            <thead>
              <tr>
                <th>Target Enzyme</th>
                <th>Inhibitor Compound</th>
                <th>Organism Specificity</th>
                <th>Molecular Mechanism of Action</th>
                <th>Clinical / Research Application</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>DNA Gyrase / Topoisomerase IV</strong></td>
                <td>Ciprofloxacin, Levofloxacin (Fluoroquinolones)</td>
                <td>Prokaryotic specific</td>
                <td>Stabilizes covalent enzyme-DNA cleavage complexes, generating lethal double-strand breaks during fork passage.</td>
                <td>Broad-spectrum antibiotic for bacterial urinary, respiratory, and enteric infections.</td>
              </tr>
              <tr>
                <td><strong>Topoisomerase I</strong></td>
                <td>Camptothecin, Irinotecan, Topotecan</td>
                <td>Eukaryotic specific</td>
                <td>Reversibly binds Topo I-DNA cleavable complex, preventing religation; incoming replisomes collide, causing fork collapse.</td>
                <td>Chemotherapy for colorectal, ovarian, and small-cell lung carcinomas.</td>
              </tr>
              <tr>
                <td><strong>Topoisomerase II (Gyrase equivalent)</strong></td>
                <td>Etoposide (VP-16), Doxorubicin</td>
                <td>Eukaryotic specific</td>
                <td>Inhibits Topo II religation, trapping cleavable complexes and inducing p53-dependent apoptosis.</td>
                <td>Treatment for lymphomas, leukemias, and testicular cancer.</td>
              </tr>
              <tr>
                <td><strong>DNA Polymerases α, δ, ε</strong></td>
                <td>Aphidicolin</td>
                <td>Eukaryotic specific</td>
                <td>Competitively inhibits dCTP binding without incorporating into the nascent strand, halting fork progression.</td>
                <td>Laboratory cell-cycle synchronization at G<sub>1</sub>/S boundary.</td>
              </tr>
              <tr>
                <td><strong>Ribonucleotide Reductase (RNR)</strong></td>
                <td>Hydroxyurea</td>
                <td>Eukaryotic &amp; Prokaryotic</td>
                <td>Scavenges tyrosyl free radicals in RNR active site, depleting cellular dNTP pools and inducing replication fork stall.</td>
                <td>Sickle cell disease (induces fetal hemoglobin HbF) and myeloproliferative disorders.</td>
              </tr>
            </tbody>
          </table>
        </div>
`;

if (!html.includes('Pharmacological Inhibitors of DNA Replication')) {
  html = html.replace('</section>\n\n      <!-- Section 9: References -->', inhibitorsHtml + '\n      </section>\n\n      <!-- Section 9: References -->');
}

// Self-Assessment Knowledge Check
const quizHtml = `
      <!-- Section 8B: Knowledge-Check Questions & Pedagogical Explanations -->
      <section id="knowledge-check" class="quiz-section">
        <div class="quiz-header">
          <h2 class="section-heading" style="margin:0;"><span class="num">8B</span> Self-Assessment Knowledge Check</h2>
          <p style="margin:0.5rem 0 0 0; color:var(--text-secondary);">Test your mastery of replisome mechanics, fork progression, and mismatch repair with these examination questions:</p>
        </div>

        <!-- Question 1 -->
        <div class="quiz-card">
          <div class="quiz-question">1. In the Meselson-Stahl density gradient experiment, <em>E. coli</em> cells grown in <sup>15</sup>N medium were shifted to <sup>14</sup>N medium. What band pattern in CsCl equilibrium centrifugation definitively ruled out the conservative hypothesis after exactly ONE generation of growth?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> Appearance of a single hybrid band of intermediate density between <sup>15</sup>N and <sup>14</sup>N.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> Appearance of two distinct bands: one heavy (<sup>15</sup>N-<sup>15</sup>N) and one light (<sup>14</sup>N-<sup>14</sup>N).</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> Appearance of a single light (<sup>14</sup>N-<sup>14</sup>N) band.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> Smearing across the entire centrifuge tube from top to bottom.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: A.</strong> The conservative replication hypothesis predicted that after generation 1, the original parental <sup>15</sup>N-<sup>15</sup>N duplex would remain intact alongside a newly synthesized <sup>14</sup>N-<sup>14</sup>N duplex, yielding TWO distinct bands (one heavy, one light). Instead, Meselson and Stahl observed a SINGLE hybrid band at intermediate density (half <sup>15</sup>N, half <sup>14</sup>N). This intermediate band definitively refuted the conservative model. (Generation 2 subsequently ruled out the dispersive model by yielding one intermediate and one light band).
          </div>
        </div>

        <!-- Question 2 -->
        <div class="quiz-card">
          <div class="quiz-question">2. During eukaryotic DNA replication, which catalytic enzyme pair specifically coordinates the synthesis of the leading strand and the lagging strand, respectively?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> DNA Polymerase α for the leading strand; DNA Polymerase β for the lagging strand.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> DNA Polymerase ε for the leading strand; DNA Polymerase δ for the lagging strand.</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> DNA Polymerase δ for the leading strand; DNA Polymerase ε for the lagging strand.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> DNA Polymerase γ for both leading and lagging strands.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: B.</strong> The established eukaryotic division of labor assigns <strong>DNA Polymerase ε (Pol ε)</strong> to highly processive continuous synthesis on the leading strand, while <strong>DNA Polymerase δ (Pol δ)</strong> synthesizes Okazaki fragments on the lagging strand in conjunction with the PCNA sliding clamp. DNA Polymerase α lacks proofreading and is restricted to laying down initial 10-nt RNA / 20-nt DNA primers; Pol β is involved in base excision repair; and Pol γ functions strictly in mitochondrial DNA replication.
          </div>
        </div>

        <!-- Question 3 -->
        <div class="quiz-card">
          <div class="quiz-question">3. How does the bacterial mismatch repair system (MutS, MutL, MutH) distinguish between the parental template strand and the newly synthesized daughter strand containing an erroneous base pair?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> The daughter strand is temporarily unmethylated at GATC palindromes, allowing MutH to selectively nick the unmethylated strand.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> The parental strand has ribonucleotide primers attached that guide MutS cleavage.</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> The daughter strand is phosphorylated at the 5' terminus while the parental strand is not.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> MutL recognizes uracil bases incorporated selectively into the parental strand.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: A.</strong> In <em>E. coli</em>, Dam methylase methylates the adenine base within <code>5'-GATC-3'</code> sequences. Immediately following replication fork passage, there is a transient window of <strong>hemimethylation</strong> where the parental strand is methylated, but the nascent daughter strand is not yet modified. MutS recognizes the mismatched base pair, recruits MutL, and activates MutH endonuclease, which selectively binds the hemimethylated GATC site and incises the <em>unmethylated</em> daughter strand, targeting it for degradation and resynthesis.
          </div>
        </div>

        <!-- Question 4 -->
        <div class="quiz-card">
          <div class="quiz-question">4. Why is telomerase uniquely described as a specialized reverse transcriptase ribonucleoprotein (RNP)?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> It uses an internal intrinsic RNA subunit (TERC) as a template to synthesize telomeric DNA repeats (TERT subunit).</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> It transcribes telomeric DNA into messenger RNA for nuclear export.</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> It synthesizes tRNA molecules required for eukaryotic translation initiation.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> It degrades damaged DNA templates into ribonucleotides.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: A.</strong> Telomerase is a specialized reverse transcriptase comprised of a catalytic protein subunit (TERT, Telomerase Reverse Transcriptase) and an integral RNA component (TERC, Telomerase RNA Component). TERC contains a complementary template sequence (in humans, <code>3'-CAAUCCCAAUC-5'</code>) that aligns with the 3'-overhang of telomeric DNA, allowing TERT to iteratively synthesize <code>5'-TTAGGG-3'</code> tandem repeats in the 5'→3' direction, resolving the linear end-replication problem.
          </div>
        </div>
      </section>
`;

if (!html.includes('Self-Assessment Knowledge Check')) {
  html = html.replace('<!-- Section 9: References -->', quizHtml + '\n\n      <!-- Section 9: References -->');
}

// Update references
const updatedRefs = `
        <h2 class="section-heading"><span class="num">9</span> Academic References &amp; Authoritative Literature</h2>
        <ol style="margin-left: 1.5rem; line-height: 1.9;">
          <li><strong>Meselson, M., &amp; Stahl, F. W.</strong> (1958). The replication of DNA in Escherichia coli. <em>Proceedings of the National Academy of Sciences USA</em>, 44(7), 671–682. <span class="ref-doi">doi:10.1073/pnas.44.7.671</span> <span class="ref-doi">PMID: 16590258</span></li>
          <li><strong>Alberts, B.</strong> (1984). The DNA replication machinery as a protein machine. <em>Cold Spring Harbor Symposia on Quantitative Biology</em>, 49, 1–12. <span class="ref-doi">doi:10.1101/sqb.1984.049.01.003</span> <span class="ref-doi">PMID: 6397334</span></li>
          <li><strong>Greider, C. W., &amp; Blackburn, E. H.</strong> (1985). Identification of a specific telomere terminal transferase activity in Tetrahymena extracts. <em>Cell</em>, 43(2 Pt 1), 405–413. <span class="ref-doi">doi:10.1016/0092-8674(85)90170-9</span> <span class="ref-doi">PMID: 3907856</span></li>
          <li><strong>Kornberg, A., &amp; Baker, T. A.</strong> (1992). <em>DNA Replication</em> (2nd ed.). W. H. Freeman and Company, New York. <span class="ref-doi">ISBN: 978-0716720034</span></li>
          <li><strong>Bell, S. P., &amp; Dutta, A.</strong> (2002). DNA replication in eukaryotic cells. <em>Annual Review of Biochemistry</em>, 71, 333–374. <span class="ref-doi">doi:10.1146/annurev.biochem.71.110601.135425</span> <span class="ref-doi">PMID: 12045099</span></li>
          <li><strong>Kunkel, T. A., &amp; Erie, D. A.</strong> (2005). DNA mismatch repair. <em>Annual Review of Biochemistry</em>, 74, 681–710. <span class="ref-doi">doi:10.1146/annurev.biochem.74.082803.133243</span> <span class="ref-doi">PMID: 15952900</span></li>
        </ol>
`;

html = html.replace(/<h2 class="section-heading"><span class="num">9<\/span> Academic References &amp; Authoritative Literature<\/h2>[\s\S]*?<\/ol>/, updatedRefs.trim());

fs.writeFileSync('library/dna-replication.html', html, 'utf8');
console.log('library/dna-replication.html upgraded successfully!');
