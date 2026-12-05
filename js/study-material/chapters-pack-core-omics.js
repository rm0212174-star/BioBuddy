/**
 * BioBuddy - MSc Biotechnology Study Material Pack:
 * Genetics, Biotechnology Fundamentals, Proteomics, Structural Biology, Advanced Molecular Biology
 * Strict compliance: Zero dollar signs in mathematical formatting.
 */
(function() {
  const root = typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this);
  root.BIOBUDDY_STUDY_MATERIAL_CHAPTERS = Object.assign(root.BIOBUDDY_STUDY_MATERIAL_CHAPTERS || {}, {
  "gen-ch1-epistasis-interactions": {
    "id": "gen-ch1-epistasis-interactions",
    "subjectId": "genetics",
    "unitId": "gen-u1",
    "chapterNumber": 1,
    "title": "Non-Allelic Gene Interactions: Epistasis, Complementation & Pleiotropy",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Distinguish intragenic (allelic) interactions from intergenic (epistatic) dihybrid F2 ratio modifications (9:3:4, 12:3:1, 9:7, 15:1).",
      "Interpret cis-trans complementation tests to assign recessive mutations into functional cistrons/genes.",
      "Differentiate penetrance, expressivity, phenocopy, pleiotropy, and synthetic lethality."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Epistatic Modifications of the 9:3:3:1 F<sub>2</sub> Ratio</h3>
        <p>When two unlinked loci participate in a shared biochemical or developmental pathway, one gene masks or modifies the phenotypic expression of the other (<strong>epistasis</strong>), altering the classic 9:3:3:1 dihybrid ratio:</p>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Interaction Type</th>
                <th>F<sub>2</sub> Phenotypic Ratio</th>
                <th>Biochemical / Pathway Basis</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Recessive Epistasis</strong></td>
                <td><strong>9 : 3 : 4</strong></td>
                <td>Homozygous recessive <em>aa</em> blocks an upstream step, masking <em>B/-</em> vs <em>bb</em> (e.g., Bombay phenotype, coat color)</td>
              </tr>
              <tr>
                <td><strong>Dominant Epistasis</strong></td>
                <td><strong>12 : 3 : 1</strong></td>
                <td>Dominant allele <em>A-</em> masks locus B regardless of genotype (e.g., summer squash color)</td>
              </tr>
              <tr>
                <td><strong>Duplicate Recessive (Complementary)</strong></td>
                <td><strong>9 : 7</strong></td>
                <td>Both functional enzymes (<em>A-</em> AND <em>B-</em>) are required in series to synthesize pigment</td>
              </tr>
              <tr>
                <td><strong>Duplicate Dominant</strong></td>
                <td><strong>15 : 1</strong></td>
                <td>Redundant paralogs; either <em>A-</em> OR <em>B-</em> suffices for wild-type phenotype</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section">
        <h3>2. Complementation Testing &amp; Quantitative Modifiers</h3>
        <p>Crossing two homozygous recessive mutants (\\(m_1/m_1 \\times m_2/m_2\\)) tests whether they lie in the same gene: a <strong>wild-type F<sub>1</sub></strong> indicates <strong>complementation</strong> (two different genes), whereas a <strong>mutant F<sub>1</sub></strong> indicates <strong>non-complementation</strong> (allelic mutations in the same cistron). <em>Penetrance</em> measures the fraction of genotype carriers showing any phenotype, while <em>expressivity</em> measures severity.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Five recessive white-flower mutants (w1–w5) are crossed pairwise. F<sub>1</sub> is white for (w1&times;w3) and (w2&times;w4), and purple for all other pairs. How many complementation groups (genes) are represented?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> <strong>3 complementation groups</strong>: Group A = {w1, w3}, Group B = {w2, w4}, Group C = {w5}.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Snustad, D. P., &amp; Simmons, M. J. (2015). <em>Principles of Genetics</em> (7th ed.). Wiley.</li>
          <li>Griffiths, A. J. F., et al. (2020). <em>Introduction to Genetic Analysis</em> (12th ed.). W. H. Freeman.</li>
        </ul>
      </section>
    `
  },

  "gen-ch2-linkage-mapping-three-point": {
    "id": "gen-ch2-linkage-mapping-three-point",
    "subjectId": "genetics",
    "unitId": "gen-u2",
    "chapterNumber": 2,
    "title": "Linkage Analysis, Three-Point Testcross & Coefficient of Coincidence",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Derive map distance in centiMorgans (cM) from recombinant frequency and apply Haldane/Kosambi mapping functions.",
      "Determine gene order, parental vs double-crossover (DCO) classes, and recombination distances in a three-point testcross.",
      "Calculate Coefficient of Coincidence (CoC) and Interference (I = 1 - CoC)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Three-Point Testcross &amp; Interference</h3>
        <p>In a three-point testcross (\\(ABC/abc \\times abc/abc\\)), the two <strong>most frequent</strong> progeny classes are Parental (non-recombinant), and the two <strong>least frequent</strong> classes are Double Crossovers (DCO). Comparing DCO alleles against Parental alleles immediately identifies the <strong>middle gene</strong> (the single locus whose allele swapped relative to the two flanking markers).</p>
        <div class="sm-math-display">\\[ \\text{Map Distance (cM)} = \\frac{\\text{SCO} + \\text{DCO}}{\\text{Total Progeny}} \\times 100, \\qquad \\text{CoC} = \\frac{\\text{Observed DCO}}{\\text{Expected DCO}}, \\qquad I = 1 - \\text{CoC} \\]</div>
        <p>where \\(\\text{Expected DCO} = r_1 \\times r_2 \\times N\\). Positive interference (\\(I > 0\\)) indicates that one chiasma inhibits nearby second crossovers.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - CSIR NET):</strong> In a three-point testcross of 1,000 progeny with gene order <em>a–b–c</em>, the <em>a–b</em> interval is 10 cM, the <em>b–c</em> interval is 20 cM, and 8 DCO progeny are observed. Calculate CoC and Interference.
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> Expected DCO \\(= 0.10 \\times 0.20 \\times 1000 = 20\\).<br>
            \\(\\text{CoC} = 8 / 20 = 0.40\\).<br>
            Interference \\(I = 1 - 0.40 = 0.60\\) (60% positive crossover interference).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Griffiths, A. J. F., et al. (2020). <em>Introduction to Genetic Analysis</em> (12th ed.). Chapter 4: Mapping Eukaryote Chromosomes by Recombination.</li>
        </ul>
      </section>
    `
  },

  "gen-ch3-chromosomal-mutations": {
    "id": "gen-ch3-chromosomal-mutations",
    "subjectId": "genetics",
    "unitId": "gen-u3",
    "chapterNumber": 3,
    "title": "Structural & Numerical Chromosomal Aberrations: Inversions, Translocations & Aneuploidy",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Contrast meiotic pairing and gamete viability in paracentric vs pericentric inversions (dicentric bridge + acentric fragment).",
      "Explain reciprocal and Robertsonian translocations (adjacent-1 vs alternate segregation) and oncogenic fusion genes (BCR-ABL1).",
      "Classify aneuploidy (monosomy 2n-1, trisomy 2n+1) vs euploidy/allopolyploidy resulting from meiotic nondisjunction."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Structural Rearrangements &amp; Meiotic Consequences</h3>
        <p><strong>Inversions:</strong> Inversion heterozygotes form an <em>inversion loop</em> during pachytene. A single crossover within a <strong>paracentric inversion</strong> (excluding the centromere) generates a <strong>dicentric bridge</strong> (breaks at anaphase I) and an <strong>acentric fragment</strong> (lost), yielding ~50% inviable unbalanced gametes and suppressing observed recombination. A crossover inside a <strong>pericentric inversion</strong> (including the centromere) produces gametes with duplications and deletions.</p>
        <p><strong>Translocations:</strong> Reciprocal translocation heterozygotes form a <em>quadrivalent</em> cross at meiosis I: <strong>Alternate segregation</strong> yields 100% balanced gametes, whereas <strong>Adjacent-1/Adjacent-2</strong> yield duplicated/deleted gametes (semisterility). Clinically, t(9;22)(q34;q11) creates the <strong>Philadelphia chromosome (BCR-ABL1)</strong> in CML, and Robertsonian translocation rob(14;21) causes familial Down syndrome.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> A parent is a balanced carrier of a Robertsonian translocation between chromosomes 14 and 21 (45,XX,rob(14;21)). Explain why this carrier has 45 chromosomes yet is phenotypically normal, and list the possible meiotic outcomes.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Robertsonian fusion joins the long arms (q arms) of two acrocentric chromosomes (14 and 21) while losing the tiny heterochromatic short p-arms (which contain redundant rRNA genes), so no essential single-copy genes are lost. At meiosis, trivalent segregation can produce normal gametes, balanced carrier gametes, trisomy 21 (translocation Down syndrome), or lethal monosomy 21/14.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Pierce, B. A. (2020). <em>Genetics: A Conceptual Approach</em> (7th ed.). Chapter 8: Chromosome Variation.</li>
        </ul>
      </section>
    `
  },

  "gen-ch4-hardy-weinberg-drift": {
    "id": "gen-ch4-hardy-weinberg-drift",
    "subjectId": "genetics",
    "unitId": "gen-u4",
    "chapterNumber": 4,
    "title": "Hardy-Weinberg Law, Selection Pressures & Sewall Wright Genetic Drift",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Apply Hardy-Weinberg Equilibrium (p^2 + 2pq + q^2 = 1) to autosomal and X-linked loci, including inbreeding coefficient F.",
      "Model directional selection, overdominance (heterozygote advantage), and mutation-selection balance.",
      "Quantify effective population size (Ne) and genetic drift fixation probabilities."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Hardy-Weinberg Equilibrium &amp; Evolutionary Forces</h3>
        <p>Under random mating, infinite population size, and absence of selection, mutation, or migration, allele frequencies \\(p\\) and \\(q = 1-p\\) yield genotype frequencies \\(p^2, 2pq, q^2\\) in one generation. With inbreeding coefficient \\(F\\), heterozygosity declines to \\(H = 2pq(1-F)\\). At equilibrium under <strong>heterozygote advantage</strong> (fitnesses \\(w_{AA}=1-s_1\\), \\(w_{Aa}=1\\), \\(w_{aa}=1-s_2\\)), stable polymorphic frequency is \\(\\hat{q} = s_1/(s_1+s_2)\\). For a lethal recessive maintained by mutation rate \\(\\mu\\), equilibrium frequency is \\(\\hat{q} \\approx \\sqrt{\\mu/s}\\).</p>
        <div class="sm-math-display">\\[ N_e = \\frac{4 N_m N_f}{N_m + N_f}, \\qquad \\Delta H_t = -\\frac{1}{2N_e} H_{t-1} \\]</div>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - CSIR NET):</strong> An autosomal recessive disease affects 1 in 10,000 newborns in a Hardy-Weinberg population. What percentage of the population are unaffected heterozygous carriers?
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> \\(q^2 = 1/10{,}000 \\implies q = 0.01\\), \\(p = 0.99\\).<br>
            Carrier frequency \\(= 2pq = 2(0.99)(0.01) = 0.0198 \\approx 1.98\\%\\) (~1 in 50 individuals).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Hartl, D. L., &amp; Clark, A. G. (2007). <em>Principles of Population Genetics</em> (4th ed.). Sinauer Associates.</li>
        </ul>
      </section>
    `
  },

  "bf-ch1-buffers-calculations": {
    "id": "bf-ch1-buffers-calculations",
    "subjectId": "biotechnology-fundamentals",
    "unitId": "bf-u1",
    "chapterNumber": 1,
    "title": "Solution Stoichiometry, Buffer Preparation & Henderson-Hasselbalch Equation",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Derive and apply the Henderson-Hasselbalch equation for weak-acid/conjugate-base biochemical buffers.",
      "Calculate molarity, normality, osmolality, and serial dilution factors for molecular biology reagents.",
      "Select appropriate Good's buffers (Tris, HEPES, MES, MOPS) based on pKa, temperature coefficient, and metal-chelation properties."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Buffer Thermodynamics &amp; Laboratory Stoichiometry</h3>
        <div class="sm-math-display">\\[ \\text{pH} = \\text{p}K_a + \\log_{10}\\left(\\frac{[\\text{A}^-]}{[\\text{HA}]}\\right), \\qquad C_1 V_1 = C_2 V_2 \\]</div>
        <p>Maximum buffering capacity (\\(\\beta = dC_b / d\\text{pH}\\)) occurs at \\(\\text{pH} = \\text{p}K_a\\) within an effective window of \\(\\text{p}K_a \\pm 1\\). In laboratory practice, <strong>Tris</strong> (\\(\\text{p}K_a = 8.06\\) at 25&deg;C) exhibits a strong temperature coefficient (\\(-0.028\\text{ pH}/^\\circ\\text{C}\\)): a Tris buffer adjusted to pH 8.0 at 25&deg;C shifts to ~pH 8.6 in a 4&deg;C cold room and ~pH 6.7 at 72&deg;C PCR extension. Zwitterionic <strong>Good's buffers</strong> (HEPES pK<sub>a</sub> 7.55, MOPS pK<sub>a</sub> 7.20, MES pK<sub>a</sub> 6.15) minimize membrane permeability and temperature drift.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE XL):</strong> How many milliliters of 0.1 M NaOH must be added to 100 mL of 0.1 M acetic acid (\\(\\text{p}K_a = 4.76\\)) to obtain a buffer of pH 4.76?
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> At \\(\\text{pH} = \\text{p}K_a\\), \\([\\text{CH}_3\\text{COO}^-] = [\\text{CH}_3\\text{COOH}]\\), meaning exactly half of the 10 mmol acetic acid (5 mmol) must be neutralized by NaOH. Volume of 0.1 M NaOH \\(= 5\\text{ mmol} / 0.1\\text{ M} = 50\\text{ mL}\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Good, N. E., et al. (1966). Hydrogen ion buffers for biological research. <em>Biochemistry</em>, 5, 467–477.</li>
          <li>Segel, I. H. (1976). <em>Biochemical Calculations</em> (2nd ed.). Wiley.</li>
        </ul>
      </section>
    `
  },

  "bf-ch2-beer-lambert-spectrophotometry": {
    "id": "bf-ch2-beer-lambert-spectrophotometry",
    "subjectId": "biotechnology-fundamentals",
    "unitId": "bf-u2",
    "chapterNumber": 2,
    "title": "Beer-Lambert Law: Derivation, Absorptivity & Protein Quantification Assays",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Apply the Beer-Lambert equation (A = epsilon * c * l) and explain chemical/instrumental deviations at high concentration.",
      "Quantify DNA/RNA concentration and purity using A260, A260/A280, and A260/A230 ratios.",
      "Compare UV A280, Bradford (Coomassie G-250), Lowry, and BCA protein assays by sensitivity and reagent compatibility."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Beer-Lambert Law &amp; Nucleic Acid / Protein Quantification</h3>
        <div class="sm-math-display">\\[ A = -\\log_{10}(T) = \\log_{10}\\left(\\frac{I_0}{I}\\right) = \\varepsilon \\cdot c \\cdot l \\]</div>
        <p>At 260 nm (1 cm pathlength), \\(1\\text{ A}_{260}\\) unit corresponds to <strong>50 \\(\\mu\\text{g/mL}\\) dsDNA</strong>, <strong>40 \\(\\mu\\text{g/mL}\\) RNA</strong>, and ~<strong>33 \\(\\mu\\text{g/mL}\\) ssDNA</strong>. Pure DNA yields \\(A_{260}/A_{280} \\approx 1.8\\) (pure RNA ~2.0); lower ratios indicate protein/phenol contamination, while low \\(A_{260}/A_{230}\\) (&lt;1.8) indicates guanidinium salts or carbohydrates.</p>
        <p><strong>Protein Assays:</strong> <em>A<sub>280</sub></em> relies on Trp/Tyr/Cys-Cys absorbance (non-destructive); <em>Bradford</em> (595 nm) detects dye binding to Arg/Lys/aromatic residues (incompatible with SDS &gt;0.1%); <em>BCA</em> (562 nm) reduces Cu<sup>2+</sup> &rarr; Cu<sup>+</sup> via peptide bonds and Trp/Tyr/Cys (compatible with detergents like SDS/Triton, sensitive to reducing agents DTT).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE XL):</strong> A 1:50 dilution of a purified plasmid DNA prep gives \\(A_{260} = 0.24\\) in a 1 cm cuvette. Calculate the original stock concentration in \\(\\mu\\text{g/mL}\\).
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> \\([\\text{DNA}] = 0.24 \\times 50\\,\\mu\\text{g/mL} \\times 50 = 600\\,\\mu\\text{g/mL}\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Wilson, K., &amp; Walker, J. (2018). <em>Principles and Techniques of Biochemistry and Molecular Biology</em> (8th ed.). Cambridge University Press.</li>
        </ul>
      </section>
    `
  },

  "bf-ch3-centrifugation-mechanics": {
    "id": "bf-ch3-centrifugation-mechanics",
    "subjectId": "biotechnology-fundamentals",
    "unitId": "bf-u3",
    "chapterNumber": 3,
    "title": "Centrifugation: RCF Mathematics, Svedberg Units & Density Gradients",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Convert rotor speed (RPM) and radius (r in cm) into Relative Centrifugal Force (RCF / g-force).",
      "Relate sedimentation coefficient (S = v / omega^2 r, 1 S = 10^-13 s) to molecular mass, shape, and solvent viscosity.",
      "Distinguish differential centrifugation, rate-zonal (sucrose), and isopycnic equilibrium (CsCl) density gradient centrifugation."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Centrifugal Force &amp; Sedimentation Mathematics</h3>
        <div class="sm-math-display">\\[ \\text{RCF} = 1.118 \\times 10^{-5} \\times r_{\\text{cm}} \\times (\\text{RPM})^2, \\qquad s = \\frac{v}{\\omega^2 r} = \\frac{M(1 - \\bar{v}\\rho)}{N_A f} \\]</div>
        <p><strong>Rate-Zonal Centrifugation</strong> separates particles by <em>size and shape</em> (sedimentation rate) through a shallow density gradient (e.g., 5–20% sucrose) and must be stopped before reaching the bottom. <strong>Isopycnic (Equilibrium) Centrifugation</strong> separates molecules purely by <em>buoyant density</em> (e.g., CsCl gradient for supercoiled plasmid vs chromosomal DNA, or <sup>15</sup>N/<sup>14</sup>N DNA in Meselson-Stahl) until \\(\\rho_{\\text{particle}} = \\rho_{\\text{medium}}\\).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE XL):</strong> Calculate the RCF (\\(\\times g\\)) experienced by a sample at radius \\(r = 10\\text{ cm}\\) spinning at 10,000 RPM.
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> \\(\\text{RCF} = 1.118 \\times 10^{-5} \\times 10 \\times (10^4)^2 = 1.118 \\times 10^4 = 11{,}180 \\times g\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Wilson, K., &amp; Walker, J. (2018). <em>Principles and Techniques of Biochemistry and Molecular Biology</em> (8th ed.). Chapter 3: Centrifugation.</li>
        </ul>
      </section>
    `
  },

  "bf-ch4-biosafety-levels-ethics": {
    "id": "bf-ch4-biosafety-levels-ethics",
    "subjectId": "biotechnology-fundamentals",
    "unitId": "bf-u4",
    "chapterNumber": 4,
    "title": "Biosafety Levels (BSL-1 to BSL-4), Bioethics & Regulatory Frameworks",
    "readingTimeMin": 28,
    "learningObjectives": [
      "Classify pathogens and containment practices across Biosafety Levels BSL-1 through BSL-4 and Biosafety Cabinet classes (I, II, III).",
      "Explain GLP, cGMP, ISO 9001, and Cartagena Protocol / GEAC / Institutional Biosafety Committee (IBSC) governance.",
      "Analyze bioethical principles (Belmont Report: autonomy, beneficence, justice) in CRISPR germline editing and biobanking."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Biosafety Containment &amp; Regulatory Governance</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Level</th>
                <th>Agent Risk Profile &amp; Examples</th>
                <th>Primary Containment &amp; Engineering Controls</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>BSL-1</strong></td>
                <td>Non-pathogenic in healthy adults (<em>E. coli</em> K-12, <em>B. subtilis</em>)</td>
                <td>Open bench, standard microbiological practices, sink</td>
              </tr>
              <tr>
                <td><strong>BSL-2</strong></td>
                <td>Moderate hazard, treatable/preventable (<em>S. aureus</em>, HBV, lentiviral vectors)</td>
                <td>Class II Biosafety Cabinet (HEPA-filtered laminar flow) for aerosols, autoclave</td>
              </tr>
              <tr>
                <td><strong>BSL-3</strong></td>
                <td>Serious/lethal via aerosol transmission (<em>M. tuberculosis</em>, SARS-CoV-2, <em>Y. pestis</em>)</td>
                <td>Negative-pressure directional airflow, double-door entry, HEPA exhaust, respirators</td>
              </tr>
              <tr>
                <td><strong>BSL-4</strong></td>
                <td>High-consequence agents with no vaccine/cure (Ebola, Marburg, Variola)</td>
                <td>Positive-pressure encapsulated suit or Class III glovebox cabinet, dedicated air/effluent decontamination</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Regulatory &amp; Ethical Frameworks:</strong> Recombinant DNA research in India is overseen hierarchically by <strong>IBSC</strong> (institutional), <strong>RCGM</strong> (DBT), and <strong>GEAC</strong> (MoEFCC), while international transboundary GMO movement is governed by the <strong>Cartagena Protocol on Biosafety</strong>.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why is a horizontal laminar-flow clean bench (used in plant tissue culture) unsafe for handling BSL-2 mammalian pathogens or lentiviruses?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> A horizontal clean bench blows HEPA-filtered air directly across the work surface <em>toward the operator</em>, protecting only the sample while exposing the user to infectious aerosols. A <strong>Class II Biosafety Cabinet</strong> uses an inward air curtain and vertical HEPA-filtered laminar flow to protect product, personnel, and environment.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>CDC/NIH (2020). <em>Biosafety in Microbiological and Biomedical Laboratories (BMBL)</em> (6th ed.).</li>
          <li>WHO (2020). <em>Laboratory Biosafety Manual</em> (4th ed.).</li>
        </ul>
      </section>
    `
  },

  "prot-ch1-2d-page-dige": {
    "id": "prot-ch1-2d-page-dige",
    "subjectId": "proteomics",
    "unitId": "prot-u1",
    "chapterNumber": 1,
    "title": "Two-Dimensional Gel Electrophoresis (2D-PAGE) & 2D-DIGE Multi-Plexing",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Explain orthogonal separation by isoelectric focusing (IEF on IPG strips) in dimension 1 and SDS-PAGE molecular mass in dimension 2.",
      "Describe 2D-DIGE multiplexing using minimal-labeling Cy2, Cy3, and Cy5 NHS-ester fluors with an internal pooled standard.",
      "Evaluate strengths and limitations (hydrophobic membrane proteins, extreme pI/MW, dynamic range) of gel-based proteomics."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Orthogonal 2D-PAGE &amp; 2D-DIGE Workflow</h3>
        <p><strong>Dimension 1 (IEF):</strong> Proteins solubilized in non-ionic/zwitterionic chaotropic lysis buffer (urea, thiourea, CHAPS, DTT—never ionic SDS) migrate along an Immobilized pH Gradient (IPG) strip until reaching their <strong>isoelectric point (pI)</strong> where net charge is zero.</p>
        <p><strong>Dimension 2 (SDS-PAGE):</strong> The focused IPG strip is equilibrated with SDS (imparting uniform negative charge-to-mass ratio) and DTT/iodoacetamide (reducing and alkylating Cys), then placed atop a polyacrylamide slab gel to resolve proteins by molecular weight (\\(M_r\\)).</p>
        <p><strong>2D-DIGE (Difference Gel Electrophoresis):</strong> Eliminates gel-to-gel variability by labeling Control (Cy3), Treated (Cy5), and a <strong>Pooled Internal Standard</strong> (Cy2, equal mix of all samples) with mass- and charge-matched cyanine dyes (~1–3% Lys minimal labeling), co-separating all three on a single gel for ratiometric spot normalization.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why must ionic detergents like SDS be excluded during Dimension 1 Isoelectric Focusing (IEF) in 2D-PAGE?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> SDS binds stoichiometrically (~1.4 g/g protein) and masks native side-chain charges with strongly acidic sulfate groups, destroying each protein's intrinsic isoelectric point (pI) and preventing IEF focusing.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>G&ouml;rg, A., Weiss, W., &amp; Dunn, M. J. (2004). Current two-dimensional electrophoresis technology for proteomics. <em>Proteomics</em>, 4, 3665–3685.</li>
        </ul>
      </section>
    `
  },

  "prot-ch2-mass-spectrometry-instrumentation": {
    "id": "prot-ch2-mass-spectrometry-instrumentation",
    "subjectId": "proteomics",
    "unitId": "prot-u2",
    "chapterNumber": 2,
    "title": "Mass Spectrometry: MALDI vs ESI Ionization, Orbitrap & Tandem MS/MS",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Compare soft ionization methods: MALDI (pulsed laser, singly charged ions) vs ESI (liquid LC coupling, multiply charged envelopes).",
      "Analyze mass analyzers (TOF, Quadrupole, Orbitrap, FT-ICR) by mass accuracy (ppm), resolution, and m/z range.",
      "Interpret tandem MS/MS peptide fragmentation (b- and y-ions in CID/HCD; c- and z-ions in ETD) for de novo/database sequencing."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Soft Ionization &amp; Mass Analyzers</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Component</th>
                <th>Principle</th>
                <th>Key Analytical Characteristics</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>MALDI</strong></td>
                <td>Co-crystallized matrix (CHCA/sinapinic acid) absorbs UV laser, protonating analyte</td>
                <td>Predominantly +1 ions; tolerant of salts; ideal for Peptide Mass Fingerprinting (PMF)</td>
              </tr>
              <tr>
                <td><strong>Electrospray (ESI)</strong></td>
                <td>High-voltage Taylor cone sprays charged droplets &rarr; desolvation</td>
                <td>Multiply charged ions (\\([M+nH]^{n+}\\)); directly couples to nano-LC</td>
              </tr>
              <tr>
                <td><strong>Time-of-Flight (TOF)</strong></td>
                <td>\\(t \\propto \\sqrt{m/z}\\) in field-free drift tube; reflectron corrects kinetic spread</td>
                <td>High upper m/z limit; fast acquisition</td>
              </tr>
              <tr>
                <td><strong>Orbitrap</strong></td>
                <td>Axial oscillation frequency \\(\\omega = \\sqrt{k/(m/z)}\\) around central spindle electrode; FFT</td>
                <td>Ultra-high resolution (&gt;100,000) &amp; &lt;1–3 ppm mass accuracy</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Tandem MS/MS Peptide Sequencing:</strong> Trypsin cleaves C-terminal to Lys/Arg, leaving a basic residue at the C-terminus. Collision-Induced Dissociation (CID/HCD) cleaves the amide C–N bond, generating N-terminal <strong>b-ions</strong> and C-terminal <strong>y-ions</strong>; Electron Transfer Dissociation (ETD) cleaves N–C\\(_\\alpha\\) bonds (<strong>c/z-ions</strong>), preserving labile phosphorylations.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE XL):</strong> An ESI mass spectrum of a purified protein shows two adjacent charge-state peaks at \\(m/z = 1001.0\\) (charge \\(z\\)) and \\(m/z = 910.1\\) (charge \\(z+1\\)). Estimate the molecular mass \\(M\\) of the protein.
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> Using \\(m_1 z = M + z\\) and \\(m_2(z+1) = M + z + 1\\) (taking H<sup>+</sup> &approx; 1 Da):<br>
            \\(z = \\frac{m_2 - 1}{m_1 - m_2} = \\frac{909.1}{90.9} = 10\\).<br>
            \\(M = 10(1001.0 - 1) = 10{,}000\\text{ Da}\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Aebersold, R., &amp; Mann, M. (2016). Mass-spectrometric exploration of proteome structure and function. <em>Nature</em>, 537, 347–355.</li>
        </ul>
      </section>
    `
  },

  "prot-ch3-quantitative-proteomics-silac-itraq": {
    "id": "prot-ch3-quantitative-proteomics-silac-itraq",
    "subjectId": "proteomics",
    "unitId": "prot-u3",
    "chapterNumber": 3,
    "title": "Quantitative Proteomics: Metabolic SILAC, Isobaric iTRAQ/TMT & Phospho-Enrichment",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Compare metabolic (SILAC), chemical isobaric (iTRAQ/TMT), and label-free (LFQ/DIA) quantitative proteomics.",
      "Explain why iTRAQ/TMT quantification occurs in MS2 reporter ions whereas SILAC quantification occurs in MS1.",
      "Describe TiO2 / IMAC phosphopeptide enrichment and ubiquitin di-Gly remnant (K-epsilon-GG) profiling."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Quantitative Workflows &amp; PTM Profiling</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>Labeling Stage</th>
                <th>Quantification Level</th>
                <th>Multiplexing &amp; Key Trade-Off</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>SILAC</strong></td>
                <td>Metabolic (<sup>13</sup>C<sub>6</sub>-Arg/Lys in live culture)</td>
                <td>MS1 precursor ion doublets/triplets</td>
                <td>2–3-plex; minimal technical variance, requires dividing cells</td>
              </tr>
              <tr>
                <td><strong>TMT / iTRAQ</strong></td>
                <td>Chemical amine-reactive (post-digestion peptides)</td>
                <td>MS2 (or SPS-MS3) low-m/z reporter ions</td>
                <td>Up to 18-plex (TMTpro); works on tissues/biofluids; watch ratio compression</td>
              </tr>
              <tr>
                <td><strong>Label-Free (LFQ / DIA)</strong></td>
                <td>None</td>
                <td>MS1 XIC area or DIA fragment traces</td>
                <td>Unlimited samples; requires strict LC reproducibility</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Phosphoproteomics Enrichment:</strong> Low-abundance phosphopeptides are selectively captured via <strong>IMAC</strong> (Fe<sup>3+</sup>/Ga<sup>3+</sup>) or <strong>TiO<sub>2</sub></strong> metal-oxide affinity chromatography prior to LC-MS/MS.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why do identical peptides labeled with different TMT channels co-elute as a single precursor peak in MS1 yet yield distinct quantitative reporter peaks in MS2?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> TMT tags are <strong>isobaric</strong>: each tag combines a reporter group and a mass-balancer group with different heavy-isotope distributions that sum to the exact same total mass shift in MS1. Upon HCD fragmentation in MS2, the labile bond between the reporter and balancer cleaves, releasing distinct low-m/z reporter ions proportional to each sample's abundance.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Ong, S.-E., &amp; Mann, M. (2005). Mass spectrometry-based proteomics turns quantitative. <em>Nature Chemical Biology</em>, 1, 252–262.</li>
        </ul>
      </section>
    `
  },

  "sb-ch1-xray-crystallography-phases": {
    "id": "sb-ch1-xray-crystallography-phases",
    "subjectId": "structural-biology",
    "unitId": "sb-u1",
    "chapterNumber": 1,
    "title": "X-Ray Diffraction, Bragg's Law & Solving The Phase Problem (MR, MAD, SAD)",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Apply Bragg's Law (n lambda = 2d sin theta) and explain why atomic-resolution diffraction requires crystals and ~1 Angstrom X-rays.",
      "State the Phase Problem in the structure factor equation and compare Molecular Replacement (MR), MIR, and SeMet SAD/MAD.",
      "Evaluate crystallographic quality metrics: resolution, R-factor, R-free (cross-validation), and Ramachandran outliers."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Bragg's Law &amp; The Phase Problem</h3>
        <p>Constructive interference from crystal lattice planes spaced by \\(d\\) obeys <strong>Bragg's Law</strong>:</p>
        <div class="sm-math-display">\\[ n\\lambda = 2d\\sin\\theta, \\qquad \\rho(x,y,z) = \\frac{1}{V}\\sum_{h,k,l} |F_{hkl}| e^{i\\alpha_{hkl}} e^{-2\\pi i(hx+ky+lz)} \\]</div>
        <p>Detectors record reflection intensities (\\(I_{hkl} \\propto |F_{hkl}|^2\\)), yielding amplitudes \\(|F_{hkl}|\\) while losing phase angles \\(\\alpha_{hkl}\\) (<strong>The Phase Problem</strong>). Phases are recovered by: (1) <strong>Molecular Replacement (MR)</strong> using a homologous structure (&ge;25–30% sequence identity); (2) <strong>MIR</strong> (heavy-atom soaking); or (3) <strong>SAD/MAD</strong> using anomalous scattering from selenomethionine (SeMet) near the Se K-edge.</p>
        <p>To prevent overfitting, 5–10% of reflections are excluded from refinement to compute <strong>R<sub>free</sub></strong> (Br&uuml;nger); well-refined models typically show \\(R_{\\text{work}} < 0.20\\) and \\(R_{\\text{free}} - R_{\\text{work}} < 0.04\\).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why is \\(R_{\\text{free}}\\) more reliable than \\(R_{\\text{work}}\\) for assessing whether a crystallographic model has been overfitted?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> \\(R_{\\text{work}}\\) is minimized directly against the working reflection set, so adding excessive parameters (e.g., spurious waters) can artificially lower \\(R_{\\text{work}}\\) by fitting noise. \\(R_{\\text{free}}\\) is calculated on a held-out 5–10% test set never used in refinement; true model improvements lower both, whereas overfitting raises \\(R_{\\text{free}}\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Rhodes, G. (2006). <em>Crystallography Made Crystal Clear</em> (3rd ed.). Academic Press.</li>
        </ul>
      </section>
    `
  },

  "sb-ch2-cryo-em-single-particle": {
    "id": "sb-ch2-cryo-em-single-particle",
    "subjectId": "structural-biology",
    "unitId": "sb-u2",
    "chapterNumber": 2,
    "title": "Single-Particle Cryo-EM: Vitrification, Motion Correction & 3D Reconstruction",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Explain plunge-freezing vitrification in liquid ethane (~-180 deg C) to form amorphous vitreous ice without crystalline ice damage.",
      "Trace the single-particle pipeline: Direct Electron Detectors (DEDs), beam-induced motion correction, CTF estimation, 2D/3D classification.",
      "Apply the Fourier Shell Correlation (FSC = 0.143 gold-standard) criterion and compare Cryo-EM vs X-ray crystallography."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Vitrification &amp; Single-Particle Reconstruction</h3>
        <p><strong>Sample Vitrification (Dubochet):</strong> Thin aqueous films (~50 nm) on EM grids are plunge-frozen at &gt;10<sup>4</sup> K/s into liquid ethane, trapping water in glass-like <strong>vitreous ice</strong> that preserves native hydrated conformations without ice crystal diffraction.</p>
        <p><strong>Resolution Revolution:</strong> Modern <strong>Direct Electron Detectors (DEDs)</strong> capture multi-frame movies at high Detective Quantum Efficiency (DQE), enabling algorithmic correction of beam-induced particle drift. After Contrast Transfer Function (CTF) correction and 2D/3D maximum-likelihood classification (sorting conformational heterogeneity <em>in silico</em>), 2D projections are combined via the <strong>Central Section Theorem</strong> into a 3D Coulomb potential map, with resolution defined at <strong>gold-standard FSC = 0.143</strong> between two independent half-maps.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why can single-particle Cryo-EM resolve multiple conformational states of a large flexible membrane-protein complex from a single sample, whereas X-ray crystallography often fails?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> X-ray crystallography requires homogeneous packing into a 3D crystal lattice, which flexible complexes resist or lock into one state. Cryo-EM images individual frozen-hydrated particles in solution and uses computational 3D classification to sort distinct conformational states into separate high-resolution 3D maps.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Cheng, Y., Grigorieff, N., Penczek, P. A., &amp; Walz, T. (2015). A primer to single-particle cryo-electron microscopy. <em>Cell</em>, 161, 438–449.</li>
        </ul>
      </section>
    `
  },

  "sb-ch3-nmr-structure-determination": {
    "id": "sb-ch3-nmr-structure-determination",
    "subjectId": "structural-biology",
    "unitId": "sb-u3",
    "chapterNumber": 3,
    "title": "Multidimensional NMR: 1H-15N HSQC Fingerprinting & NOESY Distance Restraints",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Explain nuclear spin (I = 1/2) Larmor precession, chemical shift dispersion, and isotopic 15N/13C labeling.",
      "Interpret 2D 1H-15N HSQC spectra as a residue-by-residue backbone fingerprint for folding and ligand binding.",
      "Distinguish through-bond scalar coupling (COSY/TOCSY/HNCACB) from through-space dipolar NOESY (r^-6 distance restraints)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. 2D HSQC &amp; NOESY Distance Restraints</h3>
        <p>Recombinant proteins expressed in minimal M9 media with <sup>15</sup>NH<sub>4</sub>Cl and [<sup>13</sup>C]-glucose enable heteronuclear multidimensional NMR. A <strong>2D <sup>1</sup>H–<sup>15</sup>N HSQC</strong> spectrum produces one cross-peak per backbone amide N–H (except Proline) plus Trp/Asn/Gln side chains—serving as a sensitive "fingerprint" of folding and chemical-shift perturbation upon ligand binding.</p>
        <p>While through-bond 3D experiments (HNCA, HNCACB) assign sequential backbone resonances, the <strong>Nuclear Overhauser Effect (NOE)</strong> transfers magnetization <em>through space</em> with intensity proportional to \\(r^{-6}\\) (detecting protons &lt;5–6 &Aring; apart). Hundreds of NOESY distance restraints plus dihedral restraints (Karplus equation) drive simulated annealing to generate an NMR structural ensemble.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why is solution NMR typically limited to proteins under ~35–50 kDa unless TROSY and deuteration are used?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Large macromolecules tumble slowly in solution (long rotational correlation time \\(\\tau_c\\)), causing rapid transverse spin-spin relaxation (short \\(T_2\\)), severe line broadening, and signal loss, alongside spectral crowding.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Cavanagh, J., et al. (2007). <em>Protein NMR Spectroscopy: Principles and Practice</em> (2nd ed.). Academic Press.</li>
        </ul>
      </section>
    `
  },

  "amb-ch1-qpcr-ddpcr-mathematics": {
    "id": "amb-ch1-qpcr-ddpcr-mathematics",
    "subjectId": "advanced-molecular-biology",
    "unitId": "amb-u1",
    "chapterNumber": 1,
    "title": "qPCR Relative Quantification (2^-ΔΔCt & Pfaffl) & Digital Droplet PCR (ddPCR)",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Derive PCR amplification efficiency E from standard curve slope and compare Livak 2^-ΔΔCt vs Pfaffl efficiency-corrected equations.",
      "Compare SYBR Green I melt-curve specificity vs TaqMan 5'-nuclease probe chemistry.",
      "Apply Poisson statistics in Digital Droplet PCR (ddPCR) for absolute copy-number quantification without standard curves."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Real-Time qPCR Mathematics &amp; ddPCR Poisson Statistics</h3>
        <div class="sm-math-display">\\[ E = 10^{-1/\\text{slope}} - 1, \\qquad \\text{Fold Change} = 2^{-\\Delta\\Delta C_t}, \\qquad \\lambda = -\\ln\\left(1 - \\frac{k}{N}\\right) \\]</div>
        <p>An ideal 100% efficient PCR doubles every cycle (\\(E = 1.0\\), 10-fold serial dilution slope \\(= -3.32\\)). When target and reference efficiencies differ, the <strong>Pfaffl equation</strong> \\(R = (E_{\\text{target}})^{\\Delta C_{t,\\text{target}}} / (E_{\\text{ref}})^{\\Delta C_{t,\\text{ref}}}\\) avoids bias. In <strong>ddPCR</strong>, partitioning a 20 \\(\\mu\\text{L}\\) reaction into ~20,000 nanoliter droplets turns amplification into binary endpoint counting (\\(k\\) positive of \\(N\\) total), yielding absolute copies/droplet \\(\\lambda = -\\ln(1 - k/N)\\) independent of amplification efficiency.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE BT):</strong> In a qPCR experiment, treated cells show Target \\(C_t = 22.0\\) and GAPDH \\(C_t = 18.0\\); control cells show Target \\(C_t = 25.0\\) and GAPDH \\(C_t = 18.0\\). Calculate the relative fold change using \\(2^{-\\Delta\\Delta C_t}\\).
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> \\(\\Delta C_{t,\\text{treated}} = 22 - 18 = 4\\); \\(\\Delta C_{t,\\text{control}} = 25 - 18 = 7\\).<br>
            \\(\\Delta\\Delta C_t = 4 - 7 = -3\\). Fold change \\(= 2^{-(-3)} = 2^3 = 8\\)-fold upregulation.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Livak, K. J., &amp; Schmittgen, T. D. (2001). Analysis of relative gene expression data using real-time quantitative PCR and the 2(-Delta Delta C(T)) Method. <em>Methods</em>, 25, 402–408.</li>
          <li>Hindson, B. J., et al. (2011). High-throughput droplet digital PCR system for absolute quantitation of DNA copy number. <em>Analytical Chemistry</em>, 83, 8604–8610.</li>
        </ul>
      </section>
    `
  },

  "amb-ch2-chip-seq-atac-seq": {
    "id": "amb-ch2-chip-seq-atac-seq",
    "subjectId": "advanced-molecular-biology",
    "unitId": "amb-u2",
    "chapterNumber": 2,
    "title": "Epigenomic Mapping: ChIP-Seq Transcription Factor Profiling & ATAC-Seq Chromatin Accessibility",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Trace the ChIP-Seq workflow (formaldehyde crosslinking, sonication/MNase, immunoprecipitation, library prep, MACS2 peak calling).",
      "Compare ChIP-Seq against CUT&RUN / CUT&Tag antibody-tethered enzymatic profiling.",
      "Explain Tn5 transposase tagmentation in ATAC-Seq and interpret nucleosome-free vs mononucleosomal fragment ladders."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. ChIP-Seq vs CUT&amp;Tag &amp; ATAC-Seq</h3>
        <p><strong>ChIP-Seq</strong> maps genome-wide protein-DNA occupancy: cells are crosslinked with 1% formaldehyde, chromatin is sheared (200–500 bp), immunoprecipitated with target antibody (vs IgG/Input controls), reverse-crosslinked, and sequenced. Newer <strong>CUT&amp;RUN</strong> (pA-MNase) and <strong>CUT&amp;Tag</strong> (pA-Tn5) eliminate sonication and require 100–1,000-fold fewer cells with minimal background.</p>
        <p><strong>ATAC-Seq (Assay for Transposase-Accessible Chromatin):</strong> Hyperactive <strong>Tn5 transposase</strong> loaded with sequencing adapters simultaneously fragments and tags (<em>tagmentation</em>) open, nucleosome-free chromatin in 50,000 intact nuclei. Bioanalyzer/fragment-size plots display a characteristic ~200 bp nucleosomal periodicity (NFR &lt;100 bp, mononucleosome ~200 bp, dinucleosome ~400 bp) and transcription factor <em>footprinting</em>.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why is an "Input DNA" (non-immunoprecipitated sheared chromatin) control essential in ChIP-Seq peak-calling algorithms such as MACS2?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Open euchromatin shears more easily and copy-number-amplified or repetitive genomic regions naturally yield higher background read counts. Normalizing ChIP enrichment against Input DNA prevents open/amplified regions from being miscalled as false-positive binding peaks.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Buenrostro, J. D., et al. (2013). Transposition of native chromatin for fast and sensitive epigenomic profiling. <em>Nature Methods</em>, 10, 1213–1218.</li>
        </ul>
      </section>
    `
  },

  "amb-ch3-single-cell-scrna-superresolution": {
    "id": "amb-ch3-single-cell-scrna-superresolution",
    "subjectId": "advanced-molecular-biology",
    "unitId": "amb-u3",
    "chapterNumber": 3,
    "title": "Single-Cell RNA-Seq (scRNA-Seq) Droplet Barcoding & Super-Resolution Microscopy",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Explain droplet microfluidic scRNA-Seq barcoding (Cell Barcode + Unique Molecular Identifier UMI) to eliminate PCR amplification bias.",
      "Interpret UMAP/t-SNE dimensionality reduction, Leiden clustering, and pseudotime trajectory inference.",
      "Compare diffraction-limit breaking super-resolution methods: STED, SIM, and PALM/STORM (~20 nm resolution)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Droplet scRNA-Seq &amp; UMI Deduplication</h3>
        <p>In droplet-based scRNA-Seq (e.g., 10x Chromium), individual cells are co-encapsulated with gel beads carrying oligo(dT) primers bearing a shared <strong>Cell Barcode</strong> (assigning reads to one cell) and a random <strong>Unique Molecular Identifier (UMI)</strong> (collapsing PCR duplicates to count true mRNA molecules). After QC filtering (mitochondrial % &amp; doublet removal), PCA + UMAP/Leiden clustering resolves distinct cell states and rare stem/immune populations.</p>
      </section>

      <section class="sm-section">
        <h3>2. Breaking Abbe's Diffraction Limit</h3>
        <p>Conventional light microscopy is diffraction-limited to \\(d = \\lambda / (2\\,\\text{NA}) \\approx 200\\text{–}250\\text{ nm}\\). Three Nobel-winning strategies bypass this barrier: <strong>SIM</strong> (structured illumination, ~100 nm), <strong>STED</strong> (donut-shaped depletion laser shrinks effective PSF, ~30–50 nm), and <strong>PALM/STORM</strong> (stochastic single-molecule photoswitching + Gaussian centroid localization, ~15–20 nm).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> What is the distinct functional difference between the Cell Barcode and the UMI on a 10x Genomics scRNA-Seq gel bead?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Every primer on a single gel bead shares the same <strong>Cell Barcode</strong> (identifying which single cell a transcript came from), whereas every individual primer molecule carries a unique random <strong>UMI</strong> (distinguishing original mRNA molecules from PCR duplicates generated during library amplification).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Macosko, E. Z., et al. (2015). Highly parallel genome-wide expression profiling of individual cells using nanoliter droplets. <em>Cell</em>, 161, 1202–1214.</li>
          <li>Sahl, S. J., Hell, S. W., &amp; Jakobs, S. (2017). Fluorescence nanoscopy in cell biology. <em>Nature Reviews Molecular Cell Biology</em>, 18, 685–701.</li>
        </ul>
      </section>
    `
  }
  });
})();
