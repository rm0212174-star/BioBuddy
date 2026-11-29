const fs = require('fs');

const chapters = {};

// 6. Microbiology: Peptidoglycan Cell Wall & Transpeptidase Kinetics
chapters['mbio-ch1-peptidoglycan-envelope'] = {
  id: "mbio-ch1-peptidoglycan-envelope",
  subjectId: "microbiology",
  unitId: "mbio-u1",
  chapterNumber: 1,
  title: "Peptidoglycan Cell Wall Architecture, Transpeptidase Kinetics & Envelope Biophysics",
  readingTimeMin: 38,
  learningObjectives: [
    "Differentiate Gram-positive and Gram-negative envelope architectures, teichoic acids, and periplasmic dimensions.",
    "Detail the enzymatic pathway of peptidoglycan monomer synthesis from UDP-MurNAc-pentapeptide to lipid II flippase translocation.",
    "Formulate transpeptidation catalytic mechanism by Penicillin-Binding Proteins (PBPs) and beta-lactam acyl-enzyme suicide inhibition.",
    "Evaluate turgor pressure resistance (up to 20-30 atm in Gram-positives) and lysozyme hydrolytic cleavage thermodynamics."
  ],
  diagramSvg: `<svg viewBox="0 0 800 420" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#0f172a; border-radius:12px; font-family:system-ui,-apple-system,sans-serif;">
    <rect x="0" y="0" width="800" height="420" fill="#0f172a" rx="12"/>
    <text x="400" y="32" fill="#38bdf8" font-size="16" font-weight="700" text-anchor="middle">Figure 1.1: Peptidoglycan Transpeptidation &amp; Beta-Lactam Acyl-Enzyme Suicide Inhibition</text>
    <!-- Left: Transpeptidation Crosslink -->
    <g transform="translate(40, 60)">
      <rect x="0" y="0" width="340" height="300" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="170" y="28" fill="#10b981" font-size="13" font-weight="700" text-anchor="middle">A. Native D-Ala-D-Ala Transpeptidation</text>
      <!-- Glycan strands -->
      <rect x="20" y="60" width="300" height="24" fill="#0284c7" rx="4"/>
      <text x="170" y="76" fill="#ffffff" font-size="11" text-anchor="middle">Glycan Strand: [-NAG - beta(1,4) - NAM-]n</text>
      <!-- Stem peptides -->
      <g transform="translate(40, 95)" fill="#cbd5e1" font-size="10">
        <text x="0" y="15">L-Ala &rarr; D-Glu &rarr; m-DAP (or L-Lys) &rarr; D-Ala &rarr; D-Ala</text>
        <path d="M 115 25 L 115 70" stroke="#f59e0b" stroke-width="2"/>
        <text x="125" y="50" fill="#f59e0b" font-size="10">Transpeptidase PBP (Ser-OH)</text>
      </g>
      <!-- Cleaved D-Ala release -->
      <g transform="translate(30, 185)">
        <rect x="0" y="0" width="280" height="60" fill="#0f172a" rx="6" stroke="#475569"/>
        <text x="15" y="22" fill="#10b981" font-size="11" font-weight="600">Crosslink Formed:</text>
        <text x="15" y="42" fill="#cbd5e1" font-size="10">m-DAP (epsilon-NH2) &rarr; D-Ala-4 (carbonyl) + Terminal D-Ala Released</text>
      </g>
      <text x="170" y="275" fill="#94a3b8" font-size="11" text-anchor="middle">Provides structural mesh resisting osmotic lysis</text>
    </g>
    <!-- Right: Penicillin Suicide Inhibition -->
    <g transform="translate(420, 60)">
      <rect x="0" y="0" width="340" height="300" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="170" y="28" fill="#ef4444" font-size="13" font-weight="700" text-anchor="middle">B. Beta-Lactam Acyl-Enzyme Suicide Trap</text>
      <!-- Penicillin beta-lactam core -->
      <g transform="translate(30, 50)">
        <rect x="0" y="0" width="280" height="85" fill="#0f172a" rx="6" stroke="#475569"/>
        <text x="15" y="22" fill="#f59e0b" font-size="11" font-weight="600">Beta-Lactam Ring (D-Ala-D-Ala Transition Mimic)</text>
        <text x="15" y="42" fill="#cbd5e1" font-size="10">Four-membered strained ring (high ring strain ~110 kJ/mol)</text>
        <text x="15" y="62" fill="#ef4444" font-size="10">PBP Ser-403 nucleophile attacks carbonyl carbon</text>
      </g>
      <!-- Irreversible Acyl enzyme -->
      <g transform="translate(30, 155)">
        <rect x="0" y="0" width="280" height="100" fill="#0f172a" rx="6" stroke="#ef4444"/>
        <text x="15" y="24" fill="#ef4444" font-size="11" font-weight="600">Covalent Acyl-Enzyme Inactivation</text>
        <text x="15" y="46" fill="#cbd5e1" font-size="10">PBP-O-CO-Penicilloyl (Stable Ester)</text>
        <text x="15" y="66" fill="#94a3b8" font-size="10">Hydrolysis rate constant k3 is extremely slow (~10^-5 s^-1)</text>
        <text x="15" y="86" fill="#10b981" font-size="10">Cell lysis triggered by uncoordinated autolysins</text>
      </g>
    </g>
    <text x="400" y="395" fill="#64748b" font-size="11" text-anchor="middle">BioBuddy Master Study Material — Microbiology: Unit 1, Chapter 1</text>
  </svg>`,
  diagramCaption: "Figure 1.1: Bacterial cell wall peptidoglycan transpeptidation and antibiotic inhibition. (A) Native transpeptidation crosslinking adjacent glycan stem peptides with expulsion of terminal D-alanine. (B) Beta-lactam suicide inhibition forming a dead-end covalent penicilloyl-PBP acyl-enzyme intermediate.",
  contentHtml: `
    <section class="sm-section">
      <h3>1. Bacterial Cell Envelope Architecture &amp; Osmotic Thermodynamics</h3>
      <p>The bacterial cell wall (peptidoglycan or murein sacculus) is an essential covalently closed macromolecular cage encircling the cytoplasmic membrane. It preserves cellular morphology and withstands intracellular turgor pressures of 20 to 30 atmospheres (2.0 - 3.0 MPa) in Gram-positive bacteria and 3 to 5 atmospheres in Gram-negative bacteria.</p>

      <h4>Comparative Architecture:</h4>
      <ul>
        <li><strong>Gram-Positive Envelope:</strong> Thick (20-80 nm), multi-layered (30-40 sheets) peptidoglycan matrix rich in covalently tethered wall teichoic acids (WTA) and lipoteichoic acids (LTA) that chelate \\(\\text{Mg}^{2+}\\) ions and regulate autolysin activity.</li>
        <li><strong>Gram-Negative Envelope:</strong> Thin (2-7 nm, 1-2 sheets) peptidoglycan layer residing within the aqueous periplasmic space (15-20 nm wide), bounded externally by an asymmetric outer membrane composed of phospholipids on the inner leaflet and lipopolysaccharide (LPS, endotoxin) on the outer leaflet. Braun's lipoprotein covalently anchors the outer membrane to the murein sacculus.</li>
      </ul>
    </section>

    <section class="sm-section">
      <h3>2. Peptidoglycan Monomer Biosynthesis &amp; Lipid II Flipping</h3>
      <p>Peptidoglycan biosynthesis proceeds in three distinct spatial compartments:</p>
      <ol class="sm-step-list">
        <li><strong>Cytoplasmic Stage (MurA-F):</strong> UDP-N-acetylglucosamine (UDP-GlcNAc) is converted by MurA (inhibited by fosfomycin) and MurB into UDP-N-acetylmuramic acid (UDP-MurNAc). Sequential ATP-dependent amino acid ligases (MurC, MurD, MurE, and MurF) assemble the stem pentapeptide \\(\\text{L-Ala - D-Glu - m-DAP (or L-Lys) - D-Ala - D-Ala}\\).</li>
        <li><strong>Membrane-Bound Translocation (MraY, MurG, MurJ):</strong> UDP-MurNAc-pentapeptide is transferred to undecaprenyl phosphate (bactoprenol, \\(\\text{C}_{55}\\)-P) by MraY to generate <strong>Lipid I</strong>. MurG transfers GlcNAc from UDP-GlcNAc via a \\(\\beta(1\\to 4)\\) glycosidic bond to form <strong>Lipid II</strong>. The flippase enzyme <strong>MurJ</strong> flips Lipid II across the plasma membrane into the periplasmic space.</li>
        <li><strong>Periplasmic Polymerization &amp; Crosslinking:</strong> Penicillin-binding proteins (PBPs) catalyze transglycosylation (forming linear glycan polymers) and transpeptidation (forming peptide crosslinks). Unbound \\(\\text{C}_{55}\\)-pyrophosphate is dephosphorylated by BacA (inhibited by bacitracin) to regenerate the carrier.</li>
      </ol>
    </section>

    <section class="sm-section sm-exam-section">
      <h3>3. Competitive Examination Practice (CSIR NET Life Sciences)</h3>
      <div class="sm-exam-box">
        <div class="sm-exam-question">
          <strong>Question 1:</strong> Which of the following biochemical events directly causes bacterial lysis following exposure to penicillin?
        </div>
        <div class="sm-exam-options">
          <ol type="A">
            <li>Direct mechanical puncture of the outer membrane lipid bilayer by the hydrophobic penicillin side chain.</li>
            <li>Inactivation of cytoplasmic MurA, halting UDP-MurNAc precursor synthesis.</li>
            <li>Suicide inhibition of transpeptidase PBPs preventing new crosslink synthesis, while ongoing endogenous autolysins (amidase, glucosaminidase) continue hydrolyzing existing murein, leading to catastrophic osmotic rupture.</li>
            <li>Inhibition of MurJ flippase, trapping Lipid II in the inner cytoplasmic leaflet.</li>
          </ol>
        </div>
        <div class="sm-exam-answer">
          <strong>Correct Answer: C. Suicide inhibition of transpeptidase PBPs while autolysins continue hydrolyzing existing murein</strong><br>
          <em>Academic Rationale:</em> Penicillin acts as a suicide substrate mimicking the D-Ala-D-Ala transition state. Covalent penicilloyl-PBP complex formation halts crosslinking. Because growing bacteria require synchronized synthesis and hydrolytic remodeling of the peptidoglycan cage, unrestrained endogenous bacterial autolysins (murein hydrolases) digest the existing peptidoglycan meshwork, resulting in rapid hypoosmotic cell burst.
        </div>
      </div>
    </section>

    <section class="sm-section sm-references-section">
      <h3>4. Primary References &amp; Authoritative Literature</h3>
      <ul class="sm-reference-list">
        <li>Vollmer, W., Blanot, D., &amp; de Pedro, M. A. (2008). Peptidoglycan structure and architecture. <em>FEMS Microbiology Reviews</em>, 32(2), 149-167. DOI: <a href="https://doi.org/10.1111/j.1574-6976.2007.00094.x" target="_blank" rel="noopener">10.1111/j.1574-6976.2007.00094.x</a></li>
        <li>Silhavy, T. J., Kahne, D., &amp; Walker, S. (2010). The bacterial cell envelope. <em>Cold Spring Harbor Perspectives in Biology</em>, 2(5), a000414.</li>
        <li>Sham, L. T., et al. (2014). Bacterial cell division and the peptidoglycan synthesis machine. <em>Microbiology Spectrum</em>, 2(5).</li>
        <li>Madigan, M. T., et al. (2021). <em>Brock Biology of Microorganisms</em> (16th ed.). Pearson.</li>
      </ul>
    </section>
  `
};

// 7. Plant Biotech: Agrobacterium tumefaciens T-DNA Transfer
chapters['pbt-ch2-agrobacterium-t-dna-transfer'] = {
  id: "pbt-ch2-agrobacterium-t-dna-transfer",
  subjectId: "plant-biotechnology",
  unitId: "pbt-u2",
  chapterNumber: 2,
  title: "Agrobacterium-Mediated Transformation, Ti Plasmid Mechanics & T-DNA Transfer",
  readingTimeMin: 42,
  learningObjectives: [
    "Dissect the molecular architecture of the octopine/nopaline Ti plasmid and vir regulon operons.",
    "Formulate wound-induced phenolic sensing via the VirA/VirG two-component signal transduction cascade.",
    "Detail T-strand generation by VirD1/D2 endonucleases, VirE2 single-strand coating, and Type IV Secretion (T4SS).",
    "Examine binary vector design (helper plasmid vs mini-binary pCAMBIA/pBI121) and illegitimate plant nuclear integration."
  ],
  diagramSvg: `<svg viewBox="0 0 800 420" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#0f172a; border-radius:12px; font-family:system-ui,-apple-system,sans-serif;">
    <rect x="0" y="0" width="800" height="420" fill="#0f172a" rx="12"/>
    <text x="400" y="32" fill="#38bdf8" font-size="16" font-weight="700" text-anchor="middle">Figure 2.1: Agrobacterium Ti Plasmid Vir Activation, T-Complex Assembly &amp; Nuclear Delivery</text>
    <!-- Left: Agrobacterium Cell -->
    <g transform="translate(40, 60)">
      <rect x="0" y="0" width="340" height="300" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="170" y="28" fill="#10b981" font-size="13" font-weight="700" text-anchor="middle">A. Bacterial Sensor &amp; T-Strand Processing</text>
      <!-- Acetosyringone sensing -->
      <g transform="translate(20, 45)">
        <rect x="0" y="0" width="300" height="60" fill="#0f172a" rx="6" stroke="#475569"/>
        <text x="15" y="22" fill="#f59e0b" font-size="11" font-weight="600">1. Wound Signal Sensing (VirA / VirG)</text>
        <text x="15" y="42" fill="#cbd5e1" font-size="10">Acetosyringone binds VirA kinase &rarr; Phosphorylates VirG transcription factor</text>
      </g>
      <!-- Ti plasmid VirD cleavage -->
      <g transform="translate(20, 115)">
        <rect x="0" y="0" width="300" height="75" fill="#0f172a" rx="6" stroke="#475569"/>
        <text x="15" y="22" fill="#38bdf8" font-size="11" font-weight="600">2. T-DNA Nicking &amp; Pilot Capping (VirD1 / VirD2)</text>
        <text x="15" y="42" fill="#cbd5e1" font-size="10">VirD1/D2 cleaves 25-bp Left &amp; Right Borders (LB/RB)</text>
        <text x="15" y="60" fill="#f59e0b" font-size="10">VirD2 covalently attaches to 5' end of single-stranded T-strand</text>
      </g>
      <!-- T4SS VirB -->
      <g transform="translate(20, 200)">
        <rect x="0" y="0" width="300" height="85" fill="#0f172a" rx="6" stroke="#10b981"/>
        <text x="15" y="22" fill="#10b981" font-size="11" font-weight="600">3. Type IV Secretion System (VirB1-VirB11, VirD4)</text>
        <text x="15" y="44" fill="#cbd5e1" font-size="10">Translocates VirD2-T-strand and effector VirE2 into plant cell</text>
        <text x="15" y="65" fill="#94a3b8" font-size="10">VirD4 coupling protein powers ATP-dependent delivery</text>
      </g>
    </g>
    <!-- Right: Plant Cell Integration -->
    <g transform="translate(420, 60)">
      <rect x="0" y="0" width="340" height="300" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="170" y="28" fill="#f59e0b" font-size="13" font-weight="700" text-anchor="middle">B. Plant Cytoplasm &amp; Nuclear Import</text>
      <!-- T-complex assembly -->
      <g transform="translate(20, 50)">
        <rect x="0" y="0" width="300" height="80" fill="#0f172a" rx="6" stroke="#475569"/>
        <text x="15" y="22" fill="#38bdf8" font-size="11" font-weight="600">4. Mature T-Complex Formation (VirE2 Coating)</text>
        <text x="15" y="42" fill="#cbd5e1" font-size="10">VirE2 coats ssDNA cooperatively (1 monomer / 19 nt)</text>
        <text x="15" y="62" fill="#94a3b8" font-size="10">Protects T-strand against host plant cytoplasmic nucleases</text>
      </g>
      <!-- Nuclear Import and Integration -->
      <g transform="translate(20, 145)">
        <rect x="0" y="0" width="300" height="120" fill="#0f172a" rx="6" stroke="#475569"/>
        <text x="15" y="24" fill="#10b981" font-size="11" font-weight="600">5. Importin-alpha Nuclear Entry &amp; Integration</text>
        <text x="15" y="46" fill="#cbd5e1" font-size="10">VirD2 and VirE2 NLS signals recruit host Importin-alpha</text>
        <text x="15" y="68" fill="#f59e0b" font-size="10">Translocates through nuclear pore complex (NPC)</text>
        <text x="15" y="90" fill="#cbd5e1" font-size="10">Integrates into plant genome via microhomology-mediated repair</text>
      </g>
    </g>
    <text x="400" y="395" fill="#64748b" font-size="11" text-anchor="middle">BioBuddy Master Study Material — Plant Biotechnology: Unit 2, Chapter 2</text>
  </svg>`,
  diagramCaption: "Figure 2.1: Agrobacterium tumefaciens T-DNA transfer mechanism. (A) VirA/VirG signal perception of acetosyringone, VirD1/D2 T-strand excision, and Type IV secretion. (B) Cytoplasmic VirE2 protective coating, nuclear pore translocation via host Importin-alpha, and genomic integration.",
  contentHtml: `
    <section class="sm-section">
      <h3>1. Biology of the Tumor-Inducing (Ti) Plasmid &amp; Virulence Regulon</h3>
      <p><em>Agrobacterium tumefaciens</em> is a soil phytopathogen capable of natural inter-kingdom genetic engineering. It transfers a defined single-stranded DNA segment—the transferred DNA (<strong>T-DNA</strong>)—from its large (~200 kb) <strong>Ti plasmid</strong> into the nucleus of susceptible dicotyledonous host plants, causing crown gall disease.</p>

      <h4>Functional Components of the Ti Plasmid:</h4>
      <ul>
        <li><strong>T-DNA Region:</strong> Flanked by 25-bp direct repeats termed the Left Border (LB) and Right Border (RB). The wild-type T-DNA encodes oncogenes for auxin (<em>iaaM, iaaH</em>) and cytokinin (<em>ipt</em>) biosynthesis, and opine synthases (octopine or nopaline). In disarmed biotechnology vectors, these oncogenes are replaced with genes of interest.</li>
        <li><strong>Virulence (vir) Regulon:</strong> An operon cluster spanning ~35 kb that encodes the molecular machinery responsible for signal perception, T-DNA excision, Type IV secretion, and nuclear translocation.</li>
        <li><strong>Opine Catabolism Locus:</strong> Encodes enzymes enabling the bacterium to catabolize specific opines (carbon/nitrogen sources) excreted by transformed plant cells.</li>
      </ul>
    </section>

    <section class="sm-section">
      <h3>2. Molecular Mechanism of T-Complex Formation &amp; Nuclear Delivery</h3>
      <ol class="sm-step-list">
        <li><strong>Phenolic Signal Perception:</strong> Wounded plant tissues exude monophenolic compounds (chiefly <strong>acetosyringone</strong>) and acidic monosaccharides. The transmembrane histidine kinase <strong>VirA</strong> senses acetosyringone and autophosphorylates, transferring its phosphate to the transcriptional activator <strong>VirG</strong>. Phosphorylated VirG binds <em>vir</em> box promoters to induce high-level transcription of <em>virB, virC, virD,</em> and <em>virE</em> operons.</li>
        <li><strong>T-Strand Cleavage:</strong> The site-specific endonuclease <strong>VirD2</strong>, assisted by helicase <strong>VirD1</strong>, nicks the bottom strand within the 25-bp Left and Right Border repeats. VirD2 becomes covalently attached via a catalytic tyrosine (\\(\\text{Tyr-29}\\)) to the 5'-terminal phosphate of the displaced single-stranded T-strand (the "pilot protein").</li>
        <li><strong>Type IV Secretion System (T4SS):</strong> The <em>virB1-virB11</em> and <em>virD4</em> genes assemble a multi-protein envelope-spanning conduit (Type IV secretion). VirD4 acts as a coupling ATPase, pumping the VirD2-T-strand nucleoprotein complex and independent VirE2 monomers into the plant cytoplasm.</li>
        <li><strong>T-Complex Assembly &amp; Protection:</strong> Within the host cytoplasm, <strong>VirE2</strong> (a single-stranded DNA binding protein) coats the T-strand cooperatively (one monomer per ~19 nucleotides), forming a thin helical filament that shields the foreign DNA from plant nucleolytic degradation.</li>
        <li><strong>Nuclear Import &amp; Host Integration:</strong> Both VirD2 and VirE2 carry classic bipartite Nuclear Localization Signals (NLS). These recruit host <strong>Importin-\\(\\alpha\\)</strong>, docking the T-complex to the nuclear pore complex. Inside the nucleus, host DNA repair enzymes mediate illegitimate, non-homologous insertion of the T-DNA into the plant chromosome.</li>
      </ol>
    </section>

    <section class="sm-section sm-exam-section">
      <h3>3. Competitive Examination Practice (GATE XL &amp; CSIR NET)</h3>
      <div class="sm-exam-box">
        <div class="sm-exam-question">
          <strong>Question 1:</strong> In <em>Agrobacterium</em>-mediated genetic transformation, what is the consequence of deleting the Right Border (RB) sequence while keeping the Left Border (LB) sequence intact?
        </div>
        <div class="sm-exam-options">
          <ol type="A">
            <li>T-DNA transfer efficiency increases because VirD2 recognizes the Left Border with higher catalytic affinity.</li>
            <li>T-DNA transfer is completely abolished or drastically reduced because VirD2 cleavage and synthesis polarity strictly initiates at the Right Border and terminates at the Left Border (5' to 3' polarity).</li>
            <li>The entire Ti plasmid backbone is integrated into the host plant genome instead of the T-DNA.</li>
            <li>Plant opine production continues normally, but crown gall tumors fail to form.</li>
          </ol>
        </div>
        <div class="sm-exam-answer">
          <strong>Correct Answer: B. T-DNA transfer is completely abolished or drastically reduced due to 5' to 3' Right Border initiation polarity</strong><br>
          <em>Academic Rationale:</em> T-DNA strand displacement is fundamentally polar: VirD2 cleavage initiates at the Right Border (RB), generating a 5'-capped ssDNA strand that synthesizes sequentially toward the Left Border (LB). If the Right Border is absent or inverted, initiation cannot take place properly, rendering the binary vector virtually incapable of plant transformation.
        </div>
      </div>
    </section>

    <section class="sm-section sm-references-section">
      <h3>4. Primary References &amp; Authoritative Literature</h3>
      <ul class="sm-reference-list">
        <li>Gelvin, S. B. (2003). <em>Agrobacterium</em>-mediated plant transformation: the biology behind the "gene-jockeying" tool. <em>Microbiology and Molecular Biology Reviews</em>, 67(1), 16-37. DOI: <a href="https://doi.org/10.1128/MMBR.67.1.16-37.2003" target="_blank" rel="noopener">10.1128/MMBR.67.1.16-37.2003</a></li>
        <li>Tzfira, T., &amp; Citovsky, V. (2006). <em>Agrobacterium</em>: From Biology to Biotechnology. Springer. ISBN: 978-0387722894.</li>
        <li>Chilton, M. D., et al. (1977). Stable incorporation of plasmid DNA into higher plant cells: the molecular basis of crown gall tumorigenesis. <em>Cell</em>, 11(2), 263-271.</li>
        <li>Slater, A., Scott, N. W., &amp; Fowler, M. R. (2008). <em>Plant Biotechnology: The Genetic Manipulation of Plants</em> (2nd ed.). Oxford University Press.</li>
      </ul>
    </section>
  `
};

// 8. Genomics: Next-Generation Sequencing Technologies
chapters['genom-ch1-ngs-sequencing-technologies'] = {
  id: "genom-ch1-ngs-sequencing-technologies",
  subjectId: "genomics",
  unitId: "genom-u1",
  chapterNumber: 1,
  title: "Next-Generation Sequencing (NGS) Platforms: SBS, SMRT & Nanopore Mechanics",
  readingTimeMin: 45,
  learningObjectives: [
    "Delineate Illumina Sequencing-by-Synthesis (SBS) chemistry using four-color cyclic reversible dye terminators and bridge amplification.",
    "Analyze Pacific Biosciences Single-Molecule Real-Time (SMRT) zero-mode waveguide (ZMW) physics and circular consensus sequencing (HiFi).",
    "Examine Oxford Nanopore protein nanopore (R9.4/R10.4) electrophysiology, ionic current disruption, and basecalling deep learning neural networks.",
    "Formulate sequencing depth, genome coverage calculations (Lander-Waterman equation), and Phred quality score (Q-score) error thermodynamics."
  ],
  diagramSvg: `<svg viewBox="0 0 800 420" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#0f172a; border-radius:12px; font-family:system-ui,-apple-system,sans-serif;">
    <rect x="0" y="0" width="800" height="420" fill="#0f172a" rx="12"/>
    <text x="400" y="32" fill="#38bdf8" font-size="16" font-weight="700" text-anchor="middle">Figure 1.1: Next-Generation Sequencing Methodologies: SBS, PacBio SMRT &amp; Oxford Nanopore</text>
    <!-- Col 1: Illumina SBS -->
    <g transform="translate(30, 60)">
      <rect x="0" y="0" width="225" height="290" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="112" y="26" fill="#10b981" font-size="12" font-weight="700" text-anchor="middle">A. Illumina (SBS)</text>
      <!-- Flow cell cluster -->
      <rect x="15" y="45" width="195" height="65" fill="#0f172a" rx="6" stroke="#475569"/>
      <text x="25" y="68" fill="#38bdf8" font-size="10" font-weight="600">Reversible Dye Terminators</text>
      <text x="25" y="85" fill="#cbd5e1" font-size="9">3'-O-azidomethyl block</text>
      <text x="25" y="98" fill="#94a3b8" font-size="9">Cleavable fluorophore linker</text>
      <!-- Cycle mechanics -->
      <g transform="translate(15, 120)" fill="#cbd5e1" font-size="9">
        <text x="0" y="15">1. dNTP incorporation (DNA Pol)</text>
        <text x="0" y="35">2. Total internal fluorescence imaging</text>
        <text x="0" y="55">3. Chemical cleavage (TCEP reductive)</text>
        <text x="0" y="75">4. Unblock 3'-OH for next cycle</text>
      </g>
      <rect x="15" y="215" width="195" height="50" fill="#0f172a" rx="4"/>
      <text x="112" y="235" fill="#10b981" font-size="10" font-weight="600" text-anchor="middle">Short-Read Precision</text>
      <text x="112" y="252" fill="#94a3b8" font-size="9" text-anchor="middle">Accuracy &gt; 99.9% (Q30+)</text>
    </g>
    <!-- Col 2: PacBio SMRT -->
    <g transform="translate(285, 60)">
      <rect x="0" y="0" width="225" height="290" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="112" y="26" fill="#f59e0b" font-size="12" font-weight="700" text-anchor="middle">B. PacBio SMRT (HiFi)</text>
      <!-- ZMW Chamber -->
      <rect x="15" y="45" width="195" height="65" fill="#0f172a" rx="6" stroke="#475569"/>
      <text x="25" y="68" fill="#f59e0b" font-size="10" font-weight="600">Zero-Mode Waveguide (ZMW)</text>
      <text x="25" y="85" fill="#cbd5e1" font-size="9">Diameter ~70 nm (&lt;&lt; wavelength)</text>
      <text x="25" y="98" fill="#94a3b8" font-size="9">Decaying evanescent illumination</text>
      <!-- Real-time chemistry -->
      <g transform="translate(15, 120)" fill="#cbd5e1" font-size="9">
        <text x="0" y="15">Single DNA Pol immobilized at bottom</text>
        <text x="0" y="35">Phospholinked hexaphosphate fluorophore</text>
        <text x="0" y="55">Natural pyrophosphate cleavage</text>
        <text x="0" y="75">Circular Consensus Sequencing (CCS)</text>
      </g>
      <rect x="15" y="215" width="195" height="50" fill="#0f172a" rx="4"/>
      <text x="112" y="235" fill="#f59e0b" font-size="10" font-weight="600" text-anchor="middle">Long Reads (15-25 kb)</text>
      <text x="112" y="252" fill="#94a3b8" font-size="9" text-anchor="middle">HiFi Q30 accuracy via multi-pass</text>
    </g>
    <!-- Col 3: Oxford Nanopore -->
    <g transform="translate(540, 60)">
      <rect x="0" y="0" width="230" height="290" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="115" y="26" fill="#38bdf8" font-size="12" font-weight="700" text-anchor="middle">C. Oxford Nanopore (ONT)</text>
      <!-- Nanopore Channel -->
      <rect x="15" y="45" width="200" height="65" fill="#0f172a" rx="6" stroke="#475569"/>
      <text x="25" y="68" fill="#38bdf8" font-size="10" font-weight="600">Protein Pore (CsgG / R10.4)</text>
      <text x="25" y="85" fill="#cbd5e1" font-size="9">Continuous ionic current (~180 mV)</text>
      <text x="25" y="98" fill="#94a3b8" font-size="9">Motor helicase ratchets ssDNA (400 bp/s)</text>
      <!-- Current disruption -->
      <g transform="translate(15, 120)" fill="#cbd5e1" font-size="9">
        <text x="0" y="15">K-mer occupies narrow pore constriction</text>
        <text x="0" y="35">Picoampere current squiggles</text>
        <text x="0" y="55">Direct native DNA methylation detection</text>
        <text x="0" y="75">RNN / Transformer neural basecalling</text>
      </g>
      <rect x="15" y="215" width="200" height="50" fill="#0f172a" rx="4"/>
      <text x="115" y="235" fill="#38bdf8" font-size="10" font-weight="600" text-anchor="middle">Ultra-Long Reads (100 kb+)</text>
      <text x="115" y="252" fill="#94a3b8" font-size="9" text-anchor="middle">Direct native DNA/RNA profiling</text>
    </g>
    <text x="400" y="385" fill="#64748b" font-size="11" text-anchor="middle">BioBuddy Master Study Material — Genomics &amp; Proteomics: Unit 1, Chapter 1</text>
  </svg>`,
  diagramCaption: "Figure 1.1: Tripartite comparison of contemporary Next-Generation and Third-Generation sequencing technologies: (A) Illumina cyclic reversible termination; (B) PacBio single-molecule zero-mode waveguide confinement; (C) Oxford Nanopore resistive-pulse ionic current profiling.",
  contentHtml: `
    <section class="sm-section">
      <h3>1. Sequencing Chemistry &amp; Technical Paradigms</h3>
      <p>Deciphering complete genomes, transcriptomes, and epigenomes requires high-throughput DNA sequencing. Sequencing platforms are categorized into second-generation (massively parallel short-read sequencing by synthesis) and third-generation (single-molecule real-time long-read sequencing).</p>

      <div class="sm-table-container">
        <table class="sm-academic-table">
          <thead>
            <tr>
              <th>Platform Category</th>
              <th>Underlying Chemistry</th>
              <th>Typical Read Length</th>
              <th>Primary Error Mode</th>
              <th>Consensus Accuracy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Illumina (NovaSeq, NextSeq)</strong></td>
              <td>Cyclic reversible dye-terminators (\\(3'\\text{-O-azidomethyl}\\)) on patterned flow cells.</td>
              <td>150 - 300 bp (Paired-End)</td>
              <td>Substitution errors (increasing toward read end due to dephasing).</td>
              <td>&gt; 99.9% (\\(Q \\ge 30\\))</td>
            </tr>
            <tr>
              <td><strong>PacBio SMRT (Revio, Sequel II)</strong></td>
              <td>Phospholinked hexaphosphate fluorophores in Zero-Mode Waveguides (ZMWs).</td>
              <td>15,000 - 25,000 bp (HiFi)</td>
              <td>Indels (stochastic, completely eliminated by circular consensus multi-pass).</td>
              <td>&gt; 99.95% (\\(Q \\ge 33\\))</td>
            </tr>
            <tr>
              <td><strong>Oxford Nanopore (PromethION, MinION)</strong></td>
              <td>Resistive-pulse ionic current deconvolution through engineered protein nanopores.</td>
              <td>10,000 to &gt; 1,000,000 bp (Ultra-long)</td>
              <td>Homopolymer indels (improved in dual-reader R10.4 pores).</td>
              <td>&gt; 99.2% (Q20+ duplex)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="sm-section">
      <h3>2. Mathematical Principles: Quality Scores &amp; Lander-Waterman Coverage</h3>
      <p>The statistical reliability of base assignments is quantified using the logarithmic <strong>Phred quality score</strong> (\\(Q\\)):</p>
      <div class="sm-math-display">
        \\[ Q = -10 \\log_{10}(P_{\\text{error}}) \\iff P_{\\text{error}} = 10^{-Q/10} \\]
      </div>
      <p>For instance, a score of \\(Q = 30\\) denotes a base-call error probability of \\(10^{-3} = 0.001\\) (99.9% base accuracy), while \\(Q = 20\\) denotes a 1% error probability (99.0% accuracy).</p>

      <h4>Lander-Waterman Genomic Coverage Theorem:</h4>
      <p>To sequence a genome of length \\(G\\) using \\(N\\) reads of average length \\(L\\), the theoretical fold-coverage (\\(C\\)) is:</p>
      <div class="sm-math-display">
        \\[ C = \\frac{N \\cdot L}{G} \\]
      </div>
      <p>Assuming random Poisson-distributed fragmentation, the probability that any given genomic nucleotide remains unsequenced (gap probability \\(P_0\\)) is governed by:</p>
      <div class="sm-math-display">
        \\[ P_0 = e^{-C} \\]
      </div>
    </section>

    <section class="sm-section sm-exam-section">
      <h3>3. Competitive Examination Practice (GATE &amp; DBT BET)</h3>
      <div class="sm-exam-box">
        <div class="sm-exam-question">
          <strong>GATE Numerical Problem:</strong> A clinical genetics laboratory intends to achieve 30X fold-coverage of the complete diploid human genome (\\(G = 6.0 \\times 10^9 \\text{ bp}\\) for maternal + paternal complements) using an Illumina NovaSeq 6000 operating with paired-end 150-bp reads (\\(2 \\times 150 \\text{ bp} = 300 \\text{ bp}\\) per cluster).<br>
          1. Calculate the minimum total number of paired-end sequencing read pairs (clusters) required.<br>
          2. Under Poisson distribution assumptions, calculate the fraction of the genome expected to receive zero coverage at 30X average depth.
        </div>
        <div class="sm-exam-answer">
          <strong>Step-by-Step Numerical Solution:</strong><br>
          <strong>Step 1: Compute Total Clusters Required:</strong><br>
          Total bases required = \\(G \\times C = 6.0 \\times 10^9 \\text{ bp} \\times 30 = 1.8 \\times 10^{11} \\text{ bp} = 180 \\text{ Gigabases (Gb)}\\).<br>
          Each paired-end cluster yields: \\(L = 2 \\times 150 \\text{ bp} = 300 \\text{ bp}\\).<br>
          Total clusters \\(N = \\frac{1.8 \\times 10^{11} \\text{ bp}}{300 \\text{ bp/cluster}} = 6.0 \\times 10^8 \\text{ clusters} = 600 \\text{ million read pairs}\\).<br><br>

          <strong>Step 2: Uncovered Genome Fraction (Lander-Waterman):</strong><br>
          \\(P_0 = e^{-C} = e^{-30} = 9.36 \\times 10^{-14}\\).<br>
          Multiplying by \\(6.0 \\times 10^9 \\text{ bp}\\):<br>
          Expected unsequenced bases = \\(6.0 \\times 10^9 \\times 9.36 \\times 10^{-14} \\approx 0.00056 \\text{ bases} \\approx 0\\).<br><br>

          <em>Academic Rationale:</em> At 30X theoretical Poisson depth, virtually the entire unique single-copy genome is sequenced multiple times. Remaining real-world gaps in draft assemblies stem from extreme GC-content bias, centromeric satellite arrays, and complex tandem repeats rather than Poisson sampling deficits.
        </div>
      </div>
    </section>

    <section class="sm-section sm-references-section">
      <h3>4. Primary References &amp; Authoritative Literature</h3>
      <ul class="sm-reference-list">
        <li>Bentley, D. R., et al. (2008). Accurate whole human genome sequencing using reversible terminator chemistry. <em>Nature</em>, 456(7218), 53-59. DOI: <a href="https://doi.org/10.1038/nature07517" target="_blank" rel="noopener">10.1038/nature07517</a></li>
        <li>Eid, J., et al. (2009). Real-time DNA sequencing from single polymerase molecules. <em>Science</em>, 323(5910), 133-138.</li>
        <li>Jain, M., et al. (2018). Nanopore sequencing and assembly of a human genome with ultra-long reads. <em>Nature Biotechnology</em>, 36(4), 338-345.</li>
        <li>Lander, E. S., &amp; Waterman, M. S. (1988). Genomic mapping by partial digestion of random clones: a mathematical analysis. <em>Genomics</em>, 2(3), 231-239.</li>
      </ul>
    </section>
  `
};

// Assemble into chapters-content.js
const currentPath = 'js/study-material/chapters-content.js';
let currentContent = fs.readFileSync(currentPath, 'utf8');

let newContentAdded = '';
for (const [key, val] of Object.entries(chapters)) {
  newContentAdded += `,\n  "${key}": ${JSON.stringify(val, null, 2)}`;
}

const targetAnchor = '}\n};\n\n  if (typeof module !== \'undefined\'';

if (currentContent.includes(targetAnchor)) {
  currentContent = currentContent.replace(targetAnchor, '}' + newContentAdded + '\n};\n\n  if (typeof module !== \'undefined\'');
  fs.writeFileSync(currentPath, currentContent, 'utf8');
  console.log(`Successfully appended ${Object.keys(chapters).length} additional bespoke chapters to chapters-content.js!`);
} else {
  console.error('Target anchor not found in chapters-content.js');
}
