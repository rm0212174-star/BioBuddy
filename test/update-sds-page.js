const fs = require('fs');

let html = fs.readFileSync('library/sds-page.html', 'utf8');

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
        <div>Educational Level: <span>Undergraduate &amp; Postgraduate Analytical Biochemistry</span></div>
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
          <li><strong>Detergent Biophysics:</strong> Understand the biochemical stoichiometry of sodium dodecyl sulfate (SDS) binding (1.4 g SDS per 1.0 g protein) and how it imparts a uniform negative charge-to-mass ratio.</li>
          <li><strong>Discontinuous Electrophoresis Chemistry:</strong> Master the Laemmli buffer system (Tris-HCl pH 6.8 stacking vs pH 8.8 resolving) and the physics of isotachophoresis driven by leading chloride (Cl<sup>-</sup>) and trailing glycinate ions.</li>
          <li><strong>Polyacrylamide Crosslinking Chemistry:</strong> Formulate resolving gels across varying polyacrylamide percentages (%T, %C) based on target protein molecular weight ranges.</li>
          <li><strong>Quantitative Molecular Weight Determination:</strong> Construct standard curves of relative mobility (<em>R</em><sub>f</sub>) versus log<sub>10</sub>(MW) to calculate the mass of unknown polypeptides with mathematical precision.</li>
          <li><strong>Sample Preparation &amp; Troubleshooting:</strong> Formulate reducing vs non-reducing Laemmli loading buffers (DTT / β-mercaptoethanol) and systematically diagnose smiling bands, vertical streaks, and precipitation artifacts.</li>
        </ul>
      </section>
`;

if (!html.includes('Learning Objectives')) {
  html = html.replace('<article class="article-content">', '<article class="article-content">\n' + objectivesHtml);
}

// Comparison Table: Electrophoresis Methods
const compTableHtml = `
        <h3 class="subsection-heading">Analytical Electrophoresis Method Comparison</h3>
        <div class="table-responsive">
          <table class="scientific-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>Denaturing State</th>
                <th>Separation Principle</th>
                <th>Resolution Capability</th>
                <th>Primary Application</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>SDS-PAGE (Laemmli)</strong></td>
                <td>Denaturing &amp; Reducing (SDS + DTT/BME)</td>
                <td>Molecular size (mass) exclusively through sieving matrix.</td>
                <td>High (resolves ~1–2 kDa differences in medium MW range).</td>
                <td>Subunit molecular weight estimation, recombinant expression purity, Western blot sample preparation.</td>
              </tr>
              <tr>
                <td><strong>Native PAGE</strong></td>
                <td>Non-denaturing (zero SDS or reducing agents)</td>
                <td>Combined net intrinsic charge, hydrodynamic size, and tertiary/quaternary shape.</td>
                <td>Moderate (dependent on pI and shape).</td>
                <td>Enzyme activity in-gel zymography, multi-subunit oligomeric assembly analysis, protein-ligand binding.</td>
              </tr>
              <tr>
                <td><strong>Two-Dimensional (2D) PAGE</strong></td>
                <td>Denaturing (Urea in 1st dimension, SDS in 2nd)</td>
                <td>1st Dim: Isoelectric point (pI). 2nd Dim: Molecular weight (MW).</td>
                <td>Ultra-high (resolves thousands of individual proteomic spots on single gel).</td>
                <td>Cellular proteomics, global post-translational modification (PTM) profiling, disease biomarker discovery.</td>
              </tr>
              <tr>
                <td><strong>Capillary Gel Electrophoresis (CGE)</strong></td>
                <td>Denaturing (microfluidic SDS replacement)</td>
                <td>Mass-to-charge ratio in narrow capillary with UV/LIF detection.</td>
                <td>Automated high-throughput with real-time digital electropherogram output.</td>
                <td>Monoclonal antibody biopharmaceutical purity QC, release testing, automated size assays.</td>
              </tr>
            </tbody>
          </table>
        </div>
`;

if (!html.includes('Analytical Electrophoresis Method Comparison')) {
  html = html.replace('</section>\n\n      <!-- Section 2 -->', compTableHtml + '\n      </section>\n\n      <!-- Section 2 -->');
}

// Worked Calculations Section
const workedExamplesHtml = `
      <!-- Worked Laboratory Calculations & Electrophoresis Standard Curves -->
      <section id="worked-examples" class="content-section">
        <h2 class="section-heading"><span class="num">6B</span> Laboratory Protocol Calculations &amp; Standard Curves</h2>
        <p>Quantitative protein electrophoresis requires accurate buffer preparation, polymer casting calculations, and semi-log calibration curves:</p>

        <!-- Worked Example 1 -->
        <div class="worked-example-box">
          <div class="worked-example-header">
            <h4 class="worked-example-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              Worked Example 1: Formulating 12% Resolving and 4% Stacking Gels (Two 1.0 mm Mini-Gels)
            </h4>
            <span class="worked-example-tag">Wet-Lab Casting Recipe</span>
          </div>
          <p><strong>Scenario:</strong> You need to cast two 1.0 mm mini-gels (requires 10.0 mL of 12% resolving gel and 4.0 mL of 4% stacking gel) from stock reagents (30% w/v acrylamide / 0.8% bis-acrylamide, 1.5 M Tris-HCl pH 8.8, 0.5 M Tris-HCl pH 6.8, 10% w/v SDS, 10% w/v APS, and TEMED):</p>
          
          <div class="table-responsive">
            <table class="scientific-table">
              <thead>
                <tr>
                  <th>Reagent Constituent</th>
                  <th>12% Resolving Gel (10.0 mL Total)</th>
                  <th>4% Stacking Gel (4.0 mL Total)</th>
                  <th>Biochemical Role in Matrix</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>ddH<sub>2</sub>O (deionized water)</td>
                  <td>3.35 mL</td>
                  <td>2.44 mL</td>
                  <td>Solvent volume adjustment</td>
                </tr>
                <tr>
                  <td>30% Acrylamide/Bis Stock (29:1 or 37.5:1)</td>
                  <td><code>(0.12 × 10) / 0.30 = <strong>4.00 mL</strong></code></td>
                  <td><code>(0.04 × 4) / 0.30 = <strong>0.53 mL</strong></code></td>
                  <td>Monomer and crosslinker matrix scaffold</td>
                </tr>
                <tr>
                  <td>1.5 M Tris-HCl (pH 8.8)</td>
                  <td>2.50 mL (final 0.375 M)</td>
                  <td>-</td>
                  <td>Resolving buffer; deprotonates glycine</td>
                </tr>
                <tr>
                  <td>0.5 M Tris-HCl (pH 6.8)</td>
                  <td>-</td>
                  <td>1.00 mL (final 0.125 M)</td>
                  <td>Stacking buffer; keeps glycine zwitterionic</td>
                </tr>
                <tr>
                  <td>10% (w/v) SDS</td>
                  <td>0.10 mL (100 µL)</td>
                  <td>0.04 mL (40 µL)</td>
                  <td>Denaturant; maintains negative charge</td>
                </tr>
                <tr>
                  <td>10% (w/v) Ammonium Persulfate (APS)</td>
                  <td>0.10 mL (100 µL)</td>
                  <td>0.04 mL (40 µL)</td>
                  <td>Free radical initiator (prepare fresh)</td>
                </tr>
                <tr>
                  <td>TEMED (N,N,N',N'-tetramethylethylenediamine)</td>
                  <td>0.01 mL (10 µL)</td>
                  <td>0.004 mL (4 µL)</td>
                  <td>Free radical catalyst; accelerates polymerization</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p><em>Practical Tip:</em> Add TEMED last after swirling! Overlay resolving gel with 200 µL isopropanol or water-saturated isobutanol to exclude atmospheric oxygen (which inhibits free radical chain elongation) and produce a sharp, flat interface.</p>
        </div>

        <!-- Worked Example 2 -->
        <div class="worked-example-box">
          <div class="worked-example-header">
            <h4 class="worked-example-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              Worked Example 2: Determining Unknown Protein Molecular Weight via Relative Mobility (R<sub>f</sub>)
            </h4>
            <span class="worked-example-tag">Quantitative Standard Curve</span>
          </div>
          <p><strong>Scenario:</strong> You run a recombinant human cytokine alongside a pre-stained protein ladder on a 12% SDS-PAGE gel. The bromophenol blue dye front migrates <strong>80.0 mm</strong> from the top of the resolving gel. The ladder bands and unknown protein migrate as follows:</p>

          <div class="table-responsive">
            <table class="scientific-table">
              <thead>
                <tr>
                  <th>Protein Standard</th>
                  <th>Molecular Weight (Da)</th>
                  <th>log<sub>10</sub>(MW)</th>
                  <th>Migration Distance (mm)</th>
                  <th>Relative Mobility (R<sub>f</sub> = Dist / 80.0 mm)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Phosphorylase b</td><td>97,400</td><td>4.988</td><td>12.0 mm</td><td>0.150</td></tr>
                <tr><td>Bovine Serum Albumin (BSA)</td><td>66,200</td><td>4.821</td><td>20.8 mm</td><td>0.260</td></tr>
                <tr><td>Ovalbumin</td><td>45,000</td><td>4.653</td><td>32.0 mm</td><td>0.400</td></tr>
                <tr><td>Carbonic Anhydrase</td><td>29,000</td><td>4.462</td><td>45.6 mm</td><td>0.570</td></tr>
                <tr><td>Soybean Trypsin Inhibitor</td><td>21,500</td><td>4.332</td><td>55.2 mm</td><td>0.690</td></tr>
                <tr><td>Lysozyme</td><td>14,400</td><td>4.158</td><td>67.2 mm</td><td>0.840</td></tr>
                <tr style="background:var(--color-primary-light);">
                  <td><strong>Unknown Cytokine Band</strong></td>
                  <td><strong>?</strong></td>
                  <td><strong>?</strong></td>
                  <td><strong>37.6 mm</strong></td>
                  <td><strong>0.470</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="calculation-step">
            <span class="step-num">Step 1:</span> Determine linear regression equation relating log<sub>10</sub>(MW) to <em>R</em><sub>f</sub>:
            <br>Fitting the 6 standard calibration points: <code>log<sub>10</sub>(MW) = -1.205 × R<sub>f</sub> + 5.150</code> with correlation coefficient <code>R<sup>2</sup> = 0.996</code>.
          </div>

          <div class="calculation-step">
            <span class="step-num">Step 2:</span> Substitute unknown <em>R</em><sub>f</sub> = 0.470 into the linear calibration equation:
            <br><code>log<sub>10</sub>(MW<sub>unknown</sub>) = -1.205 × (0.470) + 5.150</code>
            <br><code>log<sub>10</sub>(MW<sub>unknown</sub>) = -0.566 + 5.150 = <strong>4.584</strong></code>.
          </div>

          <div class="calculation-step">
            <span class="step-num">Step 3:</span> Calculate molecular weight by anti-log:
            <br><code>MW<sub>unknown</sub> = 10<sup>4.584</sup> = <strong>38,370 Da ≈ 38.4 kDa</strong></code>.
            <br><em>Biological Interpretation:</em> The calculated mass of 38.4 kDa matches the expected molecular weight of glycosylated recombinant human erythropoietin (EPO), confirming target protein identity.
          </div>
        </div>
      </section>
`;

if (!html.includes('Laboratory Protocol Calculations &amp; Standard Curves')) {
  html = html.replace('<!-- Section 7 -->', workedExamplesHtml + '\n\n      <!-- Section 7 -->');
}

// Self-Assessment Knowledge Check
const quizHtml = `
      <!-- Section 8B: Knowledge-Check Questions & Pedagogical Explanations -->
      <section id="knowledge-check" class="quiz-section">
        <div class="quiz-header">
          <h2 class="section-heading" style="margin:0;"><span class="num">8B</span> Self-Assessment Knowledge Check</h2>
          <p style="margin:0.5rem 0 0 0; color:var(--text-secondary);">Test your comprehension of SDS-PAGE buffer chemistry, stacking mechanics, and molecular weight estimation with these examination questions:</p>
        </div>

        <!-- Question 1 -->
        <div class="quiz-card">
          <div class="quiz-question">1. In the Laemmli discontinuous SDS-PAGE system, why does the stacking gel operate at pH 6.8 while the resolving gel operates at pH 8.8?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> At pH 6.8, glycine exists predominantly as a neutral zwitterion with near-zero mobility, trailing behind SDS-protein complexes; at pH 8.8, glycine becomes negatively charged and overtakes the proteins.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> At pH 6.8, acrylamide polymerizes into larger pores than at pH 8.8.</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> At pH 8.8, SDS precipitates out of solution to allow proteins to refold.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> At pH 6.8, chloride ions lose their negative charge to create an electrical gradient.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: A.</strong> Glycine has an isoelectric point (pI) of 5.97. In the stacking gel buffer at pH 6.8, only a minute fraction of glycine molecules carry a net negative charge; the vast majority are neutral zwitterions, giving glycine very low electrophoretic mobility. Fully ionized chloride ions (Cl<sup>-</sup>) race ahead as <strong>leading ions</strong>, while slow glycine serves as the <strong>trailing ion</strong>. SDS-protein complexes have intermediate mobility and are compressed into a razor-thin stack between them (isotachophoresis). When entering the pH 8.8 resolving gel, glycine deprotonates into negatively charged glycinate, accelerating past the proteins, which then separate strictly by molecular sieving.
          </div>
        </div>

        <!-- Question 2 -->
        <div class="quiz-card">
          <div class="quiz-question">2. A researcher runs an SDS-PAGE gel and observes that the protein bands bow upwards at the edges of the gel, producing a characteristic curved "smiling" pattern. What is the primary physical cause and solution?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> Running the gel at excessive voltage, causing Joule heating that dissipates faster at the outer edges than the center; run at lower constant voltage with cold running buffer.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> Over-polymerization of TEMED; decrease TEMED volume by 50%.</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> Incomplete reduction of disulfide bonds; increase DTT in loading dye.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> High salt concentration in sample; dilute sample 10-fold in pure water.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: A.</strong> The "smiling" effect occurs when the center of the polyacrylamide gel heats up more than the outer edges due to excessive electrical power (Joule heating: <em>P = I<sup>2</sup>R</em>). Heat lowers buffer viscosity and increases electrophoretic mobility in the central lanes, causing middle bands to migrate faster than edge bands. The fix is to reduce running voltage/current (e.g. from 200V to 100–120V) and ensure the electrophoresis buffer tank is adequately chilled.
          </div>
        </div>

        <!-- Question 3 -->
        <div class="quiz-card">
          <div class="quiz-question">3. Why must protein samples be heated to 95°C–100°C for 3–5 minutes in the presence of SDS and β-mercaptoethanol prior to loading onto an SDS-PAGE gel?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> Heat and reducing agent denature protein secondary/tertiary structures and cleave covalent disulfide bonds, allowing SDS to coat the extended linear polypeptide chain uniformly.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> Heat activates the bromophenol blue tracking dye to bind polyacrylamide.</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> Heat evaporates excess water to concentrate dilute protein samples.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> β-mercaptoethanol hydrolyzes peptide bonds into uniform 100-amino acid segments.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: A.</strong> Native proteins have complex 3D globular conformations held together by hydrophobic cores, ionic interactions, hydrogen bonds, and covalent disulfide crosslinks (-S-S-). Heating to 95°C disrupts non-covalent folding, while β-mercaptoethanol (or DTT) reduces disulfide bridges to free sulfhydryls (-SH). This unfolds the protein into an extended random-coil conformation, enabling SDS to bind stoichiometrically (1.4 g SDS per 1.0 g protein) and confer a uniform charge density proportional strictly to polypeptide length.
          </div>
        </div>

        <!-- Question 4 -->
        <div class="quiz-card">
          <div class="quiz-question">4. Which resolving gel percentage is most optimal for resolving low-molecular-weight peptides ranging from 10 kDa to 30 kDa?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> 6% polyacrylamide</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> 8% polyacrylamide</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> 10% polyacrylamide</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> 15% polyacrylamide</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: D.</strong> Gel pore size is inversely related to total acrylamide monomer concentration (%T). High percentage gels (15% to 18%) feature dense polymer meshworks with narrow pore diameters, which provide the high sieving friction necessary to retard and resolve small proteins (10–30 kDa) that would otherwise run rapidly at the dye front in lower percentage gels. Conversely, 6% to 8% gels feature wide pores suitable for resolving high-molecular-weight complexes (100–300 kDa).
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
          <li><strong>Laemmli, U. K.</strong> (1970). Cleavage of structural proteins during the assembly of the head of bacteriophage T4. <em>Nature</em>, 227(5259), 680–685. <span class="ref-doi">doi:10.1038/227680a0</span> <span class="ref-doi">PMID: 5432063</span></li>
          <li><strong>Shapiro, A. L., Viñuela, E., &amp; Maizel, J. V. Jr.</strong> (1967). Molecular weight estimation of polypeptide chains by electrophoresis in SDS-polyacrylamide gels. <em>Biochemical and Biophysical Research Communications</em>, 28(5), 815–820. <span class="ref-doi">doi:10.1016/0006-291x(67)90391-9</span> <span class="ref-doi">PMID: 6050881</span></li>
          <li><strong>Weber, K., &amp; Osborn, M.</strong> (1969). The reliability of molecular weight determinations by dodecyl sulfate-polyacrylamide gel electrophoresis. <em>Journal of Biological Chemistry</em>, 244(16), 4406–4412. <span class="ref-doi">PMID: 5806584</span></li>
          <li><strong>Gallagher, S. R.</strong> (2012). One-dimensional SDS gel electrophoresis of proteins. <em>Current Protocols in Molecular Biology</em>, Chapter 10, Unit 10.2A. <span class="ref-doi">doi:10.1002/0471142727.mb1002as97</span> <span class="ref-doi">PMID: 22470064</span></li>
          <li><strong>Sambrook, J., &amp; Russell, D. W.</strong> (2001). <em>Molecular Cloning: A Laboratory Manual</em> (3rd ed.). Cold Spring Harbor Laboratory Press, Cold Spring Harbor, NY. <span class="ref-doi">ISBN: 978-087969577-4</span></li>
        </ol>
`;

html = html.replace(/<h2 class="section-heading"><span class="num">9<\/span> Academic References &amp; Authoritative Literature<\/h2>[\s\S]*?<\/ol>/, updatedRefs.trim());

fs.writeFileSync('library/sds-page.html', html, 'utf8');
console.log('library/sds-page.html upgraded successfully!');
