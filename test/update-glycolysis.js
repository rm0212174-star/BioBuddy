const fs = require('fs');

let html = fs.readFileSync('library/glycolysis.html', 'utf8');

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
        <div>Educational Level: <span>Undergraduate &amp; Postgraduate Biochemistry</span></div>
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
          <li><strong>Pathway Stoichiometry &amp; Thermodynamics:</strong> Master the 10 chemical steps of the Embden-Meyerhof-Parnas (EMP) pathway and correlate standard free energy (ΔG°') with physiological cellular free energy (ΔG).</li>
          <li><strong>The Three Irreversible Checkpoints:</strong> Explain why Hexokinase, Phosphofructokinase-1 (PFK-1), and Pyruvate Kinase are thermodynamically non-equilibrium pacing steps regulated by allosteric effectors.</li>
          <li><strong>Allosteric &amp; Hormonal Coordination:</strong> Analyze the reciprocal regulation of PFK-1 / FBPase-1 by Fructose 2,6-bisphosphate (F-2,6-BP) under the control of insulin and glucagon.</li>
          <li><strong>Substrate-Level Phosphorylation:</strong> Trace high-energy phosphoryl group transfers from 1,3-bisphosphoglycerate and phosphoenolpyruvate to ADP without an electrochemical proton gradient.</li>
          <li><strong>Redox Balance &amp; The Warburg Effect:</strong> Contrast anaerobic lactate fermentation (LDH) and mitochondrial shuttle mechanisms (glycerol 3-phosphate vs malate-aspartate) with the aerobic glycolysis characteristic of rapidly dividing cancer cells.</li>
        </ul>
      </section>
`;

if (!html.includes('Learning Objectives')) {
  html = html.replace('<article class="article-content">', '<article class="article-content">\n' + objectivesHtml);
}

// Worked Calculations Section
const workedExamplesHtml = `
      <!-- Worked Laboratory Calculations & Thermodynamics -->
      <section id="worked-examples" class="content-section">
        <h2 class="section-heading"><span class="num">4B</span> Quantitative Bioenergetics &amp; Stoichiometric Calculations</h2>
        <p>Mastering glycolysis requires fluency in thermodynamic equilibria, cellular free energy calculations, and stoichiometric metabolic accounting:</p>

        <!-- Worked Example 1 -->
        <div class="worked-example-box">
          <div class="worked-example-header">
            <h4 class="worked-example-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              Worked Example 1: Thermodynamic Net Free Energy (ΔG°' vs Cellular ΔG) of Glycolysis
            </h4>
            <span class="worked-example-tag">Metabolic Thermodynamics</span>
          </div>
          <p><strong>Scenario:</strong> Calculate the overall standard free energy change (ΔG°') and compare it to the actual physiological free energy change (ΔG) measured in human erythrocytes for the conversion of 1 mole of glucose into 2 moles of pyruvate:</p>
          
          <div class="calculation-step">
            <span class="step-num">Step 1:</span> Sum standard free energies of the two coupled processes:
            <br>• Glucose oxidation to 2 Pyruvate + 2 NADH: <code>ΔG°'<sub>1</sub> = -146.0 kJ/mol</code>
            <br>• Coupled phosphorylation of 2 ADP + 2 P<sub>i</sub> → 2 ATP: <code>ΔG°'<sub>2</sub> = 2 × (+30.5 kJ/mol) = +61.0 kJ/mol</code>
            <br>• Overall Standard Free Energy: <code>ΔG°'<sub>net</sub> = -146.0 + 61.0 = <strong>-85.0 kJ/mol</strong></code>.
          </div>

          <div class="calculation-step">
            <span class="step-num">Step 2:</span> Compute actual cellular free energy under physiological erythrocyte concentrations:
            <br>Using <code>ΔG = ΔG°' + RT ln([Products] / [Reactants])</code> where:
            <br>[Glucose] = 5.0 mM, [Pyruvate] = 0.05 mM, [ATP] = 1.85 mM, [ADP] = 0.14 mM, [P<sub>i</sub>] = 1.0 mM, [NADH]/[NAD<sup>+</sup>] = 0.001.
            <br>Substituting cellular values yields: <code>ΔG<sub>cellular</sub> ≈ <strong>-73.3 kJ/mol</strong></code>.
            <br><em>Biological Significance:</em> Both ΔG°' and cellular ΔG are strongly negative, driving the pathway forward irreversibly in vivo. The three regulatory enzymes (Hexokinase, PFK-1, Pyruvate Kinase) account for over 90% of this total free energy drop.
          </div>
        </div>

        <!-- Worked Example 2 -->
        <div class="worked-example-box">
          <div class="worked-example-header">
            <h4 class="worked-example-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              Worked Example 2: ATP Yield Comparison: Free Glucose vs Glycogen Phosphorolysis
            </h4>
            <span class="worked-example-tag">Comparative Stoichiometry</span>
          </div>
          <p><strong>Scenario:</strong> Calculate and compare the net molar ATP yield per glucosyl unit entering glycolysis from free extracellular glucose versus intracellular glycogen mobilization:</p>

          <div class="calculation-step">
            <span class="step-num">Case A: Free D-Glucose</span>
            <br>1. Hexokinase investment: -1 ATP (Glucose → G6P).
            <br>2. PFK-1 investment: -1 ATP (F6P → F1,6BP).
            <br>3. Payoff phase: +4 ATP (2 from PGK step + 2 from PK step).
            <br><code>Net ATP Yield from Free Glucose = -1 - 1 + 4 = <strong>2 ATP per glucose</strong></code>.
          </div>

          <div class="calculation-step">
            <span class="step-num">Case B: Glycogen-Derived Glucose 1-Phosphate</span>
            <br>1. Glycogen phosphorylase cleaves terminal α(1→4) bonds using inorganic phosphate (P<sub>i</sub>) without consuming ATP, forming Glucose 1-phosphate (G1P).
            <br>2. Phosphoglucomutase isomerizes G1P to Glucose 6-phosphate (G6P) with zero ATP consumption.
            <br>3. The Hexokinase step is completely bypassed! Only PFK-1 consumes -1 ATP.
            <br>4. Payoff phase: +4 ATP.
            <br><code>Net ATP Yield from Glycogen Glucosyl Unit = -1 + 4 = <strong>3 ATP per glucosyl residue</strong></code> (a 50% energetic gain).
          </div>
        </div>

        <!-- Worked Example 3 -->
        <div class="worked-example-box">
          <div class="worked-example-header">
            <h4 class="worked-example-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              Worked Example 3: Arsenate Poisoning &amp; Uncoupling of Substrate-Level Phosphorylation
            </h4>
            <span class="worked-example-tag">Toxicology &amp; Enzymology</span>
          </div>
          <p><strong>Scenario:</strong> Explain why arsenate (AsO<sub>4</sub><sup>3-</sup>) uncouples ATP synthesis in glycolysis without halting overall substrate throughput to pyruvate:</p>

          <div class="calculation-step">
            <span class="step-num">Step 1:</span> GAPDH incorporates arsenate in place of inorganic phosphate (P<sub>i</sub>):
            <br>Glyceraldehyde 3-phosphate + NAD<sup>+</sup> + <strong>HAsO<sub>4</sub><sup>2-</sup></strong> → <strong>1-arseno-3-phosphoglycerate</strong> + NADH + H<sup>+</sup>.
          </div>

          <div class="calculation-step">
            <span class="step-num">Step 2:</span> Spontaneous non-enzymatic hydrolysis:
            <br>The mixed anhydride bond between arsenic and carbon is unstable in aqueous solution. It spontaneously hydrolyzes immediately:
            <br><code>1-arseno-3-phosphoglycerate + H<sub>2</sub>O → 3-phosphoglycerate + HAsO<sub>4</sub><sup>2-</sup></code>.
          </div>

          <div class="calculation-step">
            <span class="step-num">Step 3:</span> Energetic outcome:
            <br>The phosphoglycerate kinase (PGK) step is bypassed entirely. No ATP is generated from Step 7!
            <br>• ATP invested: -2 ATP (Hexokinase and PFK-1).
            <br>• ATP generated: only +2 ATP (at Step 10 by Pyruvate Kinase).
            <br><code>Net ATP Yield in presence of Arsenate = -2 + 2 = <strong>0 ATP</strong></code>.
            <br><em>Pathological Impact:</em> Cells rapidly deplete ATP reserves while continuing to metabolize glucose, leading to cellular energetic collapse and cell death.
          </div>
        </div>
      </section>
`;

if (!html.includes('Quantitative Bioenergetics &amp; Stoichiometric Calculations')) {
  html = html.replace('<!-- Section 5: Scientific Diagram -->', workedExamplesHtml + '\n\n      <!-- Section 5: Scientific Diagram -->');
}

// Metabolic Inhibitors Table
const inhibitorsHtml = `
        <h3 class="subsection-heading">Classical Glycolytic Enzyme Inhibitors &amp; Clinical Pathology</h3>
        <p>Targeted biochemical inhibitors of glycolysis have historically illuminated metabolic pathways and remain pivotal in medicine and toxicology:</p>
        <div class="table-responsive">
          <table class="scientific-table">
            <thead>
              <tr>
                <th>Inhibitor Compound</th>
                <th>Target Enzyme</th>
                <th>Inhibition Mechanism</th>
                <th>Physiological / Diagnostic Consequence</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Sodium Fluoride (NaF)</strong></td>
                <td>Enolase (Step 9)</td>
                <td>Forms a fluorophosphate-Mg<sup>2+</sup> complex that binds the active site, blocking 2-phosphoglycerate dehydration.</td>
                <td>Added to clinical blood collection tubes (gray top) to prevent erythrocytes from consuming blood glucose before laboratory testing.</td>
              </tr>
              <tr>
                <td><strong>Iodoacetate / Iodoacetamide</strong></td>
                <td>Glyceraldehyde 3-Phosphate Dehydrogenase (GAPDH, Step 6)</td>
                <td>Irreversibly alkylates the essential catalytic cysteine sulfhydryl (-SH) nucleophile in the active site.</td>
                <td>Completely arrests glycolysis at Step 6, accumulating fructose 1,6-bisphosphate and triose phosphates.</td>
              </tr>
              <tr>
                <td><strong>2-Deoxyglucose (2-DG)</strong></td>
                <td>Hexokinase (Step 1)</td>
                <td>Phosphorylated to 2-deoxyglucose-6-phosphate, which cannot be isomerized by phosphohexose isomerase and competitively inhibits hexokinase.</td>
                <td>Used in cancer metabolic research to starve tumors of ATP; structural basis of <sup>18</sup>F-FDG PET oncology imaging.</td>
              </tr>
              <tr>
                <td><strong>Arsenite (AsO<sub>2</sub><sup>-</sup>)</strong></td>
                <td>Pyruvate Dehydrogenase Complex (PDH)</td>
                <td>Binds tightly to the dihydrolipoyl sulfhydryl groups of E2 (dihydrolipoyl transacetylase), halting pyruvate entry into the TCA cycle.</td>
                <td>Causes massive lactic acidosis as accumulating pyruvate is diverted exclusively to lactate by LDH.</td>
              </tr>
            </tbody>
          </table>
        </div>
`;

if (!html.includes('Classical Glycolytic Enzyme Inhibitors')) {
  html = html.replace('</section>\n\n      <!-- Section 9: References -->', inhibitorsHtml + '\n      </section>\n\n      <!-- Section 9: References -->');
}

// Self-Assessment Knowledge Check
const quizHtml = `
      <!-- Section 8B: Knowledge-Check Questions & Pedagogical Explanations -->
      <section id="knowledge-check" class="quiz-section">
        <div class="quiz-header">
          <h2 class="section-heading" style="margin:0;"><span class="num">8B</span> Self-Assessment Knowledge Check</h2>
          <p style="margin:0.5rem 0 0 0; color:var(--text-secondary);">Test your comprehension of glycolytic reactions, allosteric regulation, and bioenergetics with these competitive examination questions:</p>
        </div>

        <!-- Question 1 -->
        <div class="quiz-card">
          <div class="quiz-question">1. In human liver cells, why does Fructose 2,6-bisphosphate (F-2,6-BP) act as the most potent allosteric activator of Phosphofructokinase-1 (PFK-1), even in the presence of physiological inhibitory concentrations of ATP?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> It shifts the PFK-1 quaternary equilibrium from the inactive T-state to the active R-state, dramatically reducing the enzyme's K<sub>m</sub> for Fructose 6-phosphate.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> It covalently phosphorylates the PFK-1 active site to accelerate phosphodiester cleavage.</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> It competes directly with ATP at the catalytic substrate site to prevent feedback inhibition.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> It hydrolyzes citrate to prevent allosteric repression.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: A.</strong> F-2,6-BP is not an intermediate in glycolysis; it is a dedicated regulatory signaling molecule synthesized by bifunctional enzyme PFK-2/FBPase-2 in response to insulin. F-2,6-BP binds allosterically to PFK-1 and stabilizes the relaxed, catalytically active <strong>R-state</strong> conformation. This eliminates ATP-mediated allosteric inhibition and lowers the <em>K</em><sub>m</sub> for Fructose 6-phosphate by more than 10-fold, maximizing glycolytic flux even when cellular energy charge is high.
          </div>
        </div>

        <!-- Question 2 -->
        <div class="quiz-card">
          <div class="quiz-question">2. During vigorous anaerobic muscle contraction, what is the indispensable biochemical purpose of converting pyruvate to lactate via Lactate Dehydrogenase (LDH)?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> To generate an additional molecule of ATP by substrate-level phosphorylation.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> To regenerate cytosolic NAD<sup>+</sup> from NADH, allowing continuous turnover of Glyceraldehyde 3-Phosphate Dehydrogenase (Step 6).</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> To neutralize intracellular lactic acidosis by consuming protons.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> To transport pyruvate across the outer mitochondrial membrane.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: B.</strong> Glyceraldehyde 3-phosphate dehydrogenase (Step 6) requires oxidized NAD<sup>+</sup> as a stoichiometric electron acceptor. In the absence of oxygen, the mitochondrial electron transport chain cannot reoxidize NADH to NAD<sup>+</sup>. Without an alternative mechanism, cytosolic NAD<sup>+</sup> would be exhausted in seconds, causing total arrest of glycolysis at Step 6 and zero ATP generation. Lactate dehydrogenase couples pyruvate reduction to NADH oxidation, regenerating NAD<sup>+</sup> to sustain anaerobic ATP synthesis.
          </div>
        </div>

        <!-- Question 3 -->
        <div class="quiz-card">
          <div class="quiz-question">3. Which enzyme catalyzes the first substrate-level phosphorylation step in glycolysis?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> Hexokinase</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> Phosphofructokinase-1</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> Phosphoglycerate Kinase</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> Pyruvate Kinase</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: C.</strong> Phosphoglycerate Kinase (Step 7) catalyzes the transfer of the high-energy 1-phosphate group from 1,3-bisphosphoglycerate (1,3-BPG) to ADP, producing 3-phosphoglycerate and <strong>ATP</strong>. Because 1 mole of glucose yields 2 moles of 1,3-BPG, this step produces 2 ATP, exactly balancing the 2 ATP invested in Steps 1 and 3. Pyruvate Kinase (Step 10) is the <em>second</em> substrate-level phosphorylation step, generating the net 2 ATP profit.
          </div>
        </div>

        <!-- Question 4 -->
        <div class="quiz-card">
          <div class="quiz-question">4. Why do aggressive solid tumors exhibit high rates of glucose uptake and aerobic glycolysis even in the presence of abundant oxygen (the Warburg Effect)?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> Glycolysis provides rapid biosynthetic precursors (ribose-5-phosphate via PPP, amino acids via 3-PG) and NADPH while generating ATP at high velocity.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> Tumor cell mitochondria lack the enzymes of the citric acid cycle completely.</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> Oxygen is completely toxic to all mammalian tumor cells.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> Lactate dehydrogenase is irreversible in cancerous tissue.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: A.</strong> Proliferating cancer cells prioritize biomass accumulation (nucleotides, lipids, proteins) over maximal ATP yield per glucose molecule. Diverting glycolytic intermediates into branching anabolic pathways (e.g., G6P into the Pentose Phosphate Pathway for ribose and NADPH; 3-phosphoglycerate into serine/glycine biosynthesis) provides the raw building blocks required to double cellular mass. Furthermore, high glycolytic flux generates ATP up to 100 times faster than oxidative phosphorylation.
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
          <li><strong>Nelson, D. L., &amp; Cox, M. M.</strong> (2021). <em>Lehninger Principles of Biochemistry</em> (8th ed.). W. H. Freeman and Company / Macmillan Learning, New York. <span class="ref-doi">ISBN: 978-1319228002</span></li>
          <li><strong>Warburg, O.</strong> (1956). On the origin of cancer cells. <em>Science</em>, 123(3191), 309–314. <span class="ref-doi">doi:10.1126/science.123.3191.309</span> <span class="ref-doi">PMID: 13298683</span></li>
          <li><strong>Fothergill-Gilmore, L. A., &amp; Michels, P. A.</strong> (1993). Evolution of glycolysis. <em>Progress in Biophysics and Molecular Biology</em>, 59(2), 105–235. <span class="ref-doi">doi:10.1016/0079-6107(93)90001-5</span> <span class="ref-doi">PMID: 8387210</span></li>
          <li><strong>Vander Heiden, M. G., Cantley, L. C., &amp; Thompson, C. B.</strong> (2009). Understanding the Warburg effect: the metabolic requirements of cell proliferation. <em>Science</em>, 324(5930), 1029–1033. <span class="ref-doi">doi:10.1126/science.1160809</span> <span class="ref-doi">PMID: 19460998</span></li>
          <li><strong>Berg, J. M., Tymoczko, J. L., Gatto, G. J. Jr., &amp; Stryer, L.</strong> (2019). <em>Biochemistry</em> (9th ed.). W. H. Freeman, New York. <span class="ref-doi">ISBN: 978-1319114671</span></li>
        </ol>
`;

html = html.replace(/<h2 class="section-heading"><span class="num">9<\/span> Academic References &amp; Authoritative Literature<\/h2>[\s\S]*?<\/ol>/, updatedRefs.trim());

fs.writeFileSync('library/glycolysis.html', html, 'utf8');
console.log('library/glycolysis.html upgraded successfully!');
