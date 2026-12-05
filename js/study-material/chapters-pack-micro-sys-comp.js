/**
 * BioBuddy - MSc Biotechnology Study Material Pack:
 * Microbiology, Systems Biology, Metabolomics, Bioinformatics, Biostatistics, Genomics
 * Strict compliance: Zero dollar signs in mathematical formatting.
 */
(function() {
  const root = typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this);
  root.BIOBUDDY_STUDY_MATERIAL_CHAPTERS = Object.assign(root.BIOBUDDY_STUDY_MATERIAL_CHAPTERS || {}, {
  "mbio-ch2-outer-membrane-lps": {
    "id": "mbio-ch2-outer-membrane-lps",
    "subjectId": "microbiology",
    "unitId": "mbio-u1",
    "chapterNumber": 2,
    "title": "Gram-Negative Outer Membrane, Lipopolysaccharide (LPS) & Porins",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Describe the asymmetric architecture of the Gram-negative outer membrane (inner phospholipid leaflet vs outer LPS leaflet).",
      "Detail the three structural domains of LPS (Lipid A endotoxin, Core oligosaccharide, O-antigen) and TLR4-MD2 innate recognition.",
      "Explain Braun's lipoprotein tethering and OmpF/OmpC porin size-exclusion (~600 Da) permeability."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Asymmetric Outer Membrane &amp; LPS Architecture</h3>
        <p>Unlike Gram-positive bacteria, Gram-negative bacteria possess an asymmetric <strong>outer membrane (OM)</strong> anchored to underlying peptidoglycan by <strong>Braun's lipoprotein (Lpp)</strong>. The outer leaflet is composed almost exclusively of <strong>Lipopolysaccharide (LPS)</strong>, bridged laterally by divalent cations (Mg<sup>2+</sup>, Ca<sup>2+</sup>; chelated by EDTA) that neutralize negative phosphate charges.</p>
        <ol class="sm-step-list">
          <li><strong>Lipid A (Endotoxin):</strong> Glucosamine disaccharide phosphorylated at C1/C4' carrying 4–7 saturated acyl chains; recognized by host <strong>TLR4–MD-2</strong> to trigger pyrogenic cytokine storms and endotoxic shock.</li>
          <li><strong>Core Oligosaccharide:</strong> Conserved inner Kdo (2-keto-3-deoxyoctonate) and heptose sugars plus variable outer hexoses.</li>
          <li><strong>O-Antigen Polysaccharide:</strong> Highly variable repeating oligosaccharide units extending into the medium, conferring serotype specificity and resistance to complement MAC lysis.</li>
        </ol>
        <p>Trimeric \\(\\beta\\)-barrel <strong>porins</strong> (OmpF, OmpC) allow passive diffusion of hydrophilic solutes &lt;600 Da while excluding hydrophobic antibiotics (e.g., vancomycin, macrolides).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Why does treating <em>E. coli</em> with EDTA + lysozyme convert rod-shaped cells into spherical spheroplasts, whereas lysozyme alone has minimal effect?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Intact Gram-negative outer membranes exclude lysozyme (~14.4 kDa). EDTA chelates Mg<sup>2+</sup>/Ca<sup>2+</sup> ions that cross-bridge LPS molecules, destabilizing and releasing LPS so lysozyme can access and hydrolyze the periplasmic peptidoglycan layer.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Silhavy, T. J., Kahne, D., &amp; Walker, S. (2010). The bacterial cell envelope. <em>Cold Spring Harbor Perspectives in Biology</em>, 2(5), a000414.</li>
        </ul>
      </section>
    `
  },

  "mbio-ch3-growth-kinetics": {
    "id": "mbio-ch3-growth-kinetics",
    "subjectId": "microbiology",
    "unitId": "mbio-u2",
    "chapterNumber": 3,
    "title": "Mathematical Microbial Growth Kinetics & Chemostat Dynamics",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Derive exponential growth rate (mu), doubling time (td = ln2 / mu), and Monod substrate-limitation kinetics.",
      "Analyze steady-state chemostat mass balances (D = mu, washout criterion D > Dc, and biomass productivity).",
      "Distinguish primary growth-associated vs secondary non-growth-associated metabolite kinetics (Luedeking-Piret)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Exponential Growth &amp; Monod Kinetics</h3>
        <div class="sm-math-display">\\[ \\frac{dX}{dt} = \\mu X, \\qquad t_d = \\frac{\\ln 2}{\\mu}, \\qquad \\mu = \\mu_{\\max} \\frac{S}{K_s + S} \\]</div>
        <p>In a continuous <strong>chemostat</strong> of volume \\(V\\) with feed flow rate \\(F\\), the <strong>dilution rate</strong> is \\(D = F/V\\). At steady state (\\(dX/dt = 0\\)), specific growth rate equals dilution rate (<strong>\\(\\mu = D\\)</strong>), giving steady-state limiting substrate \\(\\bar{S} = K_s D / (\\mu_{\\max} - D)\\) and biomass \\(\\bar{X} = Y_{X/S}(S_0 - \\bar{S})\\). If \\(D\\) exceeds the critical dilution rate \\(D_c = \\mu_{\\max} S_0 / (K_s + S_0)\\), <strong>washout</strong> occurs.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE BT):</strong> A bacterial culture grows exponentially from \\(1 \\times 10^6\\) to \\(6.4 \\times 10^7\\text{ cells/mL}\\) in 3 hours. Calculate the number of generations (\\(n\\)), generation time (\\(g\\)), and specific growth rate (\\(\\mu\\)).
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> \\(N / N_0 = 64 = 2^6 \\implies n = 6\\) generations.<br>
            Generation time \\(g = 180\\text{ min} / 6 = 30\\text{ min} = 0.5\\text{ h}\\).<br>
            Specific growth rate \\(\\mu = \\ln 2 / 0.5\\text{ h} = 1.386\\text{ h}^{-1}\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Madigan, M. T., et al. (2021). <em>Brock Biology of Microorganisms</em> (16th ed.). Pearson.</li>
        </ul>
      </section>
    `
  },

  "mbio-ch4-hgt-conjugation": {
    "id": "mbio-ch4-hgt-conjugation",
    "subjectId": "microbiology",
    "unitId": "mbio-u3",
    "chapterNumber": 4,
    "title": "Horizontal Gene Transfer: Natural Transformation, Hfr Conjugation & Transduction",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Compare transformation, conjugation (F+, F', and Hfr interrupted mating), and generalized vs specialized transduction.",
      "Explain rolling-circle ssDNA transfer from oriT via relaxosome (TraI) and Type IV secretion pilus.",
      "Construct bacterial genetic maps from Hfr interrupted mating time-of-entry and P1 cotransduction frequencies."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Three Modes of Horizontal Gene Transfer</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Mechanism</th>
                <th>Vector / Machinery</th>
                <th>DNase Sensitivity</th>
                <th>Genetic Mapping Utility</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Transformation</strong></td>
                <td>Competent cell uptake of naked dsDNA (ComEA/ComEC; one strand degraded)</td>
                <td>Sensitive</td>
                <td>Short linked loci (&lt;10–20 kb)</td>
              </tr>
              <tr>
                <td><strong>Conjugation</strong></td>
                <td>F-plasmid <em>tra</em> operon, Type IV pilus, rolling-circle nicking at <em>oriT</em></td>
                <td>Resistant</td>
                <td>Hfr interrupted mating maps entire 100-min <em>E. coli</em> chromosome</td>
              </tr>
              <tr>
                <td><strong>Generalized Transduction</strong></td>
                <td>Lytic phage (P1, P22) accidentally packages host chromosomal DNA</td>
                <td>Resistant</td>
                <td>Fine-structure mapping (~1–2 min via Wu's formula \\(d = L(1 - f^{1/3})\\))</td>
              </tr>
              <tr>
                <td><strong>Specialized Transduction</strong></td>
                <td>Temperate phage (\\(\\lambda\\)) imprecise excision from <em>attB</em> (<em>gal</em> or <em>bio</em>)</td>
                <td>Resistant</td>
                <td>Transfers only genes flanking prophage integration site</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Why does an <code>Hfr &times; F-</code> cross rarely convert the recipient <code>F-</code> cell into an <code>Hfr</code> or <code>F+</code> cell?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Transfer begins at <em>oriT</em> inside the integrated F factor, so half of the F plasmid enters first (leading region) while the remaining <em>tra</em> genes lie at the very tail end of the ~100-minute chromosome transfer. Random mating-pair shearing almost always breaks the DNA bridge before the complete F factor reaches the recipient.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Snyder, L., et al. (2013). <em>Molecular Genetics of Bacteria</em> (4th ed.). ASM Press.</li>
        </ul>
      </section>
    `
  },

  "mbio-ch5-phage-biology-lambda": {
    "id": "mbio-ch5-phage-biology-lambda",
    "subjectId": "microbiology",
    "unitId": "mbio-u3",
    "chapterNumber": 5,
    "title": "Bacteriophage Lambda: Lytic vs Lysogenic Genetic Bistable Switch",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Trace the early, delayed-early, and late transcriptional cascade of bacteriophage lambda (N antitermination, Q protein).",
      "Explain the bistable CI (lambda repressor) vs Cro molecular switch across OR1, OR2, and OR3 operators.",
      "Describe CII/CIII/HflB environmental sensing and SOS-RecA cleavage of CI during prophage induction."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. The Lytic–Lysogenic Bistable Switch</h3>
        <p>Upon infecting <em>E. coli</em>, linear 48.5 kb \\(\\lambda\\) DNA circularizes via cohesive <em>cos</em> ends. Host RNAP transcribes from <em>P<sub>L</sub></em> (giving <strong>N</strong> antiterminator) and <em>P<sub>R</sub></em> (giving <strong>Cro</strong>), then reads through terminators to express <strong>CII</strong>, <strong>CIII</strong>, O, P, and <strong>Q</strong>:</p>
        <ul class="sm-step-list">
          <li><strong>Lysogeny Commitment (CII-driven):</strong> High multiplicity of infection (MOI) or nutrient starvation stabilizes <strong>CII</strong> (protected by CIII from host FtsH/HflB protease). CII activates <em>P<sub>RE</sub></em> (synthesizing <strong>CI</strong> repressor), <em>P<sub>I</sub></em> (Integrase for <em>attP &times; attB</em> integration), and <em>P<sub>aQ</sub></em> (antisense inhibition of Q).</li>
          <li><strong>Maintenance via O<sub>R</sub> Cooperative Binding:</strong> CI binds <em>O<sub>R</sub>1</em> &gt; <em>O<sub>R</sub>2</em> &gt; <em>O<sub>R</sub>3</em> cooperatively. Occupying <em>O<sub>R</sub>1</em> and <em>O<sub>R</sub>2</em> represses <em>P<sub>R</sub></em> (lytic genes) while simultaneously activating <em>P<sub>RM</sub></em> (CI autoregulation). Cro binds in reverse affinity (<em>O<sub>R</sub>3</em> &gt; <em>O<sub>R</sub>2</em> &gt; <em>O<sub>R</sub>1</em>), shutting off <em>P<sub>RM</sub></em> to lock in the lytic cycle.</li>
          <li><strong>Prophage Induction:</strong> DNA damage activates host <strong>RecA*</strong>, which stimulates autocatalytic cleavage of CI, de-repressing <em>P<sub>L</sub>/P<sub>R</sub></em> and triggering Excisionase (Xis) + Int prophage excision.</li>
        </ul>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Predict the plaque phenotype (clear vs turbid) of a \\(\\lambda\\) phage carrying a loss-of-function mutation in <em>cI</em> vs a mutation in <em>cro</em>.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> A <em>cI<sup>-</sup></em> mutant cannot establish or maintain lysogeny and enters only the lytic cycle, forming <strong>clear plaques</strong>. A <em>cro<sup>-</sup></em> mutant cannot repress <em>P<sub>RM</sub></em> or early promoters cleanly and is biased toward lysogeny (or forms tiny/defective plaques).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Ptashne, M. (2004). <em>A Genetic Switch: Phage Lambda Revisited</em> (3rd ed.). Cold Spring Harbor Laboratory Press.</li>
        </ul>
      </section>
    `
  },

  "mbio-ch6-amr-mechanisms": {
    "id": "mbio-ch6-amr-mechanisms",
    "subjectId": "microbiology",
    "unitId": "mbio-u4",
    "chapterNumber": 6,
    "title": "Molecular Mechanisms of Antimicrobial Resistance (AMR)",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Classify biochemical AMR mechanisms: enzymatic inactivation, target modification, efflux pumps, and permeability reduction.",
      "Compare Ambler Classes A–D beta-lactamases (ESBLs, KPC, NDM-1 metallo-beta-lactamase) and clavulanic acid inhibition.",
      "Explain vancomycin resistance (VanA D-Ala-D-Lac) and MRSA PBP2a (mecA) resistance."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Biochemical Strategies of Antimicrobial Resistance</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Resistance Strategy</th>
                <th>Molecular Mechanism</th>
                <th>Clinical Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Enzymatic Inactivation</strong></td>
                <td>Hydrolysis of \\(\\beta\\)-lactam ring or acetyl/phosphoryl/adenylyl transfer</td>
                <td>Serine \\(\\beta\\)-lactamases (TEM, KPC); Zn<sup>2+</sup> <strong>NDM-1</strong> carbapenemase; aminoglycoside AAC/APH</td>
              </tr>
              <tr>
                <td><strong>Target Site Modification</strong></td>
                <td>Altered PBP, rRNA methylation, or peptidoglycan stem swap</td>
                <td><strong>MRSA <em>mecA</em></strong> (low-affinity PBP2a); <strong>VRE <em>vanA</em></strong> (D-Ala-D-Ala &rarr; D-Ala-D-Lac, losing 1 H-bond); <em>ermB</em> 23S rRNA methylation</td>
              </tr>
              <tr>
                <td><strong>Active Efflux</strong></td>
                <td>RND-family proton-antiporters spanning inner/outer membranes</td>
                <td><em>P. aeruginosa</em> MexAB-OprM; <em>E. coli</em> AcrAB-TolC</td>
              </tr>
              <tr>
                <td><strong>Reduced Influx</strong></td>
                <td>Porin loss or mutation</td>
                <td>OprD loss conferring carbapenem resistance in <em>P. aeruginosa</em></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why is amoxicillin + clavulanic acid effective against TEM-1 \\(\\beta\\)-lactamase-producing <em>E. coli</em>, yet ineffective against NDM-1 carbapenemase-producing strains?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Clavulanic acid is a suicide inhibitor of Ambler Class A <em>serine</em> \\(\\beta\\)-lactamases (forming a stable acyl-enzyme with the active-site serine). NDM-1 is a Class B <strong>metallo-\\(\\beta\\)-lactamase</strong> that uses catalytic Zn<sup>2+</sup>-activated water rather than a serine nucleophile, rendering it resistant to clavulanate.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Blair, J. M. A., et al. (2015). Molecular mechanisms of antibiotic resistance. <em>Nature Reviews Microbiology</em>, 13, 42–51.</li>
        </ul>
      </section>
    `
  },

  "sys-ch1-network-topology-scale-free": {
    "id": "sys-ch1-network-topology-scale-free",
    "subjectId": "systems-biology",
    "unitId": "sys-u1",
    "chapterNumber": 1,
    "title": "Graph Theory, Scale-Free Biological Networks & Centrality Metrics",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Compare Erdos-Renyi random graphs vs Barabasi-Albert scale-free biological networks (P(k) ~ k^-gamma).",
      "Compute node degree, clustering coefficient, shortest path length, and betweenness centrality.",
      "Explain why scale-free PPI/metabolic networks are robust to random failure yet vulnerable to targeted hub attack."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Topological Properties of Biological Networks</h3>
        <p>Cellular networks (protein-protein interaction, transcriptional, metabolic) are modeled as graphs \\(G = (V, E)\\). Unlike Erd&odblac;s-R&eacute;nyi random graphs (Poisson degree distribution), biological networks are <strong>scale-free</strong>, following a power-law degree distribution \\(P(k) \\sim k^{-\\gamma}\\) (typically \\(2 < \\gamma < 3\\)), meaning most nodes have few links while a few <strong>hubs</strong> are highly connected.</p>
        <div class="sm-math-display">\\[ C_i = \\frac{2 e_i}{k_i(k_i - 1)}, \\qquad g(v) = \\sum_{s \\neq v \\neq t} \\frac{\\sigma_{st}(v)}{\\sigma_{st}} \\]</div>
        <p><strong>Centrality–Lethality Rule:</strong> High-degree hubs and high-betweenness bottlenecks (bridging modules) are disproportionately essential genes and prime drug targets; random mutations rarely hit hubs (error tolerance), whereas targeted hub inhibition fragments the network.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical):</strong> A node in an undirected PPI network has degree \\(k = 4\\) neighbors, and 3 pairs among those 4 neighbors are connected to each other. Calculate its local clustering coefficient \\(C_i\\).
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> Maximum possible edges among 4 neighbors \\(= 4(3)/2 = 6\\). Thus \\(C_i = 3 / 6 = 0.50\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Barab&aacute;si, A.-L., &amp; Oltvai, Z. N. (2004). Network biology: understanding the cell's functional organization. <em>Nature Reviews Genetics</em>, 5, 101–113.</li>
        </ul>
      </section>
    `
  },

  "sys-ch2-network-motifs-ffl": {
    "id": "sys-ch2-network-motifs-ffl",
    "subjectId": "systems-biology",
    "unitId": "sys-u2",
    "chapterNumber": 2,
    "title": "Network Motifs: Coherent & Incoherent Feed-Forward Loops (FFL)",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Define network motifs as statistically overrepresented subgraphs compared to degree-preserving randomized networks.",
      "Contrast dynamic behaviors of Negative Autoregulation (NAR, faster response + noise reduction) vs Positive Autoregulation.",
      "Explain persistence detection in Coherent Type-1 FFLs (AND-gate) vs pulse generation/fold-change detection in Incoherent Type-1 FFLs."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Autoregulation &amp; Feed-Forward Loops</h3>
        <p>Uri Alon showed that transcriptional networks reuse a small set of <strong>network motifs</strong>:</p>
        <ul class="sm-step-list">
          <li><strong>Negative Autoregulation (NAR):</strong> A repressor inhibits its own promoter, accelerating rise time to steady state (~5-fold faster) and buffering promoter-noise fluctuations.</li>
          <li><strong>Coherent Type-1 FFL (C1-FFL with AND gate):</strong> X activates Y, and both X and Y are required to activate Z. Brief transient pulses of X decay before Y accumulates above threshold—acting as a <strong>sign-sensitive delay / persistence detector</strong> filtering noisy inputs.</li>
          <li><strong>Incoherent Type-1 FFL (I1-FFL):</strong> X rapidly activates Z directly while slowly activating repressor Y, which later shuts Z off—producing a sharp <strong>adaptive pulse</strong> and fold-change detection.</li>
        </ul>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why do bacterial sensory pathways frequently use a Coherent Type-1 FFL (AND-gate) upstream of expensive metabolic operons like arabinose catabolism?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Because the AND-gate C1-FFL acts as a persistence detector: it prevents the cell from wasting ATP/ribosomes to synthesize catabolic enzymes during brief spurious spikes of inducer, activating Z only when the signal persists long enough for intermediate Y to accumulate.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Alon, U. (2019). <em>An Introduction to Systems Biology: Design Principles of Biological Circuits</em> (2nd ed.). CRC Press.</li>
        </ul>
      </section>
    `
  },

  "sys-ch3-flux-balance-analysis-fba": {
    "id": "sys-ch3-flux-balance-analysis-fba",
    "subjectId": "systems-biology",
    "unitId": "sys-u3",
    "chapterNumber": 3,
    "title": "Stoichiometric Matrix Reconstruction & Constraint-Based Flux Balance Analysis (FBA)",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Formulate the stoichiometric matrix S (m metabolites x n reactions) and pseudo-steady-state mass balance S * v = 0.",
      "Set up Linear Programming (LP) objective functions (biomass maximization) subject to thermodynamic reversibility and uptake bounds.",
      "Apply FBA to predict gene-knockout lethality, synthetic lethals, and metabolic engineering yields."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Constraint-Based Modeling &amp; Linear Programming</h3>
        <p>Genome-scale metabolic models (GEMs) avoid unknown enzyme kinetic parameters (\\(K_m, k_{\\text{cat}}\\)) by imposing mass conservation at pseudo-steady state:</p>
        <div class="sm-math-display">\\[ \\max_{v} \\; c^T v \\quad \\text{subject to} \\quad S \\cdot v = 0, \\quad v_i^{\\min} \\le v_i \\le v_i^{\\max} \\]</div>
        <p>Here \\(S\\) is the \\(m \\times n\\) stoichiometric matrix and \\(v\\) is the flux vector. Because \\(n > m\\), \\(S \\cdot v = 0\\) is underdetermined (defining a feasible flux cone); Linear Programming selects optimal flux distributions maximizing biomass growth (\\(v_{\\text{biomass}}\\)) or target product yield. Setting \\(v_j = 0\\) simulates <em>in silico</em> gene knockouts.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> What is Flux Variability Analysis (FVA), and why is it performed after standard FBA?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Standard FBA often yields multiple alternative optimal flux distributions achieving the exact same maximum objective value. FVA minimizes and maximizes each individual reaction flux \\(v_i\\) while holding the objective at its optimum, revealing pathway redundancy and flux flexibility.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Orth, J. D., Thiele, I., &amp; Palsson, B. &Oslash;. (2010). What is flux balance analysis? <em>Nature Biotechnology</em>, 28, 245–248.</li>
        </ul>
      </section>
    `
  },

  "met-ch1-sample-prep-quenching": {
    "id": "met-ch1-sample-prep-quenching",
    "subjectId": "metabolomics",
    "unitId": "met-u1",
    "chapterNumber": 1,
    "title": "Rapid Metabolic Quenching, Solvent Extraction & Quality Control Workflows",
    "readingTimeMin": 28,
    "learningObjectives": [
      "Explain why sub-second metabolic quenching (-40 deg C methanol or liquid nitrogen) is mandatory given sub-second metabolite turnover.",
      "Compare biphasic Folch/Bligh-Dyer/MTBE extraction vs monophasic polar extraction.",
      "Design pooled Quality Control (QC) injections, internal standards, and blank subtraction for batch-drift correction."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Quenching, Extraction &amp; QC</h3>
        <p>Intracellular ATP, NADH, and glycolytic intermediates turn over in <strong>&lt;1 second</strong>. Delaying harvest distorts energy charge (\\(([\\text{ATP}] + 0.5[\\text{ADP}])/([\\text{ATP}]+[\\text{ADP}]+[\\text{AMP}])\\)). Instantaneous quenching uses cold (-40&deg;C) 60% buffered methanol (minimizing leakage) or liquid-nitrogen snap-freezing, followed by biphasic <strong>MTBE/methanol/water</strong> or chloroform/methanol/water extraction to partition polar metabolites and nonpolar lipids cleanly. Pooled QC samples injected every 5–10 runs monitor retention-time drift and RSD (&lt;20–30%).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why is MTBE (methyl tert-butyl ether) increasingly preferred over chloroform in biphasic lipidomics/metabolomics extraction?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> MTBE has lower density than water, forming the <em>upper</em> organic layer above the aqueous phase and protein pellet—allowing clean pipetting of lipids without piercing through the aqueous layer or disturbing the pellet, while being less toxic than chloroform.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Villas-B&ocirc;as, S. G., et al. (2007). <em>Metabolome Analysis: An Introduction</em>. Wiley.</li>
        </ul>
      </section>
    `
  },

  "met-ch2-analytical-gcms-lcms-nmr": {
    "id": "met-ch2-analytical-gcms-lcms-nmr",
    "subjectId": "metabolomics",
    "unitId": "met-u2",
    "chapterNumber": 2,
    "title": "Analytical Hyphenation: GC-MS Derivatization, HILIC-MS & 1H-NMR Profiling",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Explain methoximation + silylation (MSTFA/BSTFA) derivatization for volatile GC-MS analysis of polar sugars and amino acids.",
      "Compare Reversed-Phase (C18) vs HILIC-LC-MS chromatography for nonpolar vs polar ionic metabolites.",
      "Evaluate 1H-NMR (quantitative, non-destructive, lower sensitivity) vs LC-MS/GC-MS (picomolar sensitivity, matrix effects)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Complementary Analytical Platforms</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Platform</th>
                <th>Target Metabolites</th>
                <th>Key Strengths &amp; Preparation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>GC-MS (EI 70 eV)</strong></td>
                <td>Organic acids, sugars, amino acids, fatty acids</td>
                <td>Two-step derivatization (methoximation + TMS silylation); reproducible EI spectra match NIST libraries</td>
              </tr>
              <tr>
                <td><strong>RP-LC-MS (C18)</strong></td>
                <td>Lipids, bile acids, secondary metabolites</td>
                <td>High sensitivity (nM–pM); ESI (+/-); poor retention of very polar sugars/phosphates</td>
              </tr>
              <tr>
                <td><strong>HILIC-LC-MS</strong></td>
                <td>Amino acids, nucleotides, sugar phosphates</td>
                <td>Polar stationary phase + high-organic mobile phase retains hydrophilic ions</td>
              </tr>
              <tr>
                <td><strong><sup>1</sup>H-NMR</strong></td>
                <td>Abundant metabolites (&gt;\\(\\mu\\text{M}\\))</td>
                <td>Non-destructive, inherently quantitative (peak area \\(\\propto\\) proton count), minimal prep</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why is two-step oximation (methoxylamine) followed by trimethylsilylation (MSTFA) performed before GC-MS analysis of reducing sugars like glucose?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Polar -OH, -NH, and -COOH groups form hydrogen bonds and are non-volatile; silylation replaces active hydrogens with volatile -Si(CH<sub>3</sub>)<sub>3</sub> groups. Methoximation first opens reducing sugar rings and locks carbonyls, preventing multiple anomeric/enol peaks per sugar.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Patti, G. J., Yanes, O., &amp; Siuzdak, G. (2012). Metabolomics: the apogee of the omics trilogy. <em>Nature Reviews Molecular Cell Biology</em>, 13, 263–269.</li>
        </ul>
      </section>
    `
  },

  "met-ch3-multivariate-statistics-pca": {
    "id": "met-ch3-multivariate-statistics-pca",
    "subjectId": "metabolomics",
    "unitId": "met-u3",
    "chapterNumber": 3,
    "title": "Multivariate Statistics: Unsupervised PCA, Supervised PLS-DA & Pathway Topology",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Differentiate unsupervised PCA (variance maximization) from supervised PLS-DA / OPLS-DA (class-separation maximization).",
      "Interpret scores plots, loadings/S-plots, VIP scores (>1.0), R2Y, and Q2 cross-validation metrics.",
      "Explain why permutation testing is mandatory to guard against PLS-DA overfitting in high-dimensional data (p >> n)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. PCA vs PLS-DA &amp; Overfitting Control</h3>
        <p>Metabolomics datasets are high-dimensional (\\(p \\gg n\\)). After log-transformation and Pareto/autoscaling, <strong>PCA</strong> projects samples onto orthogonal principal components maximizing total variance without class labels—ideal for spotting outliers and QC clustering. <strong>PLS-DA / OPLS-DA</strong> uses class labels to maximize covariance between metabolites (X) and phenotype (Y), identifying biomarkers via <strong>VIP &gt; 1.0</strong>. Because supervised models can overfit random noise when \\(p \\gg n\\), validation requires <strong>Q<sup>2</sup></strong> (k-fold cross-validation) and <strong>permutation testing</strong> (e.g., 1,000 random label shuffles).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> A PLS-DA model yields \\(R^2Y = 0.98\\) but \\(Q^2 = 0.05\\). What does this discrepancy indicate?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Severe <strong>overfitting</strong>. The model fits the training labels well (high \\(R^2Y\\)) but has virtually zero predictive power on held-out samples (near-zero \\(Q^2\\)), meaning the apparent separation is driven by noise rather than genuine biological differences.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Worley, B., &amp; Powers, R. (2013). Multivariate analysis in metabolomics. <em>Current Metabolomics</em>, 1, 92–107.</li>
        </ul>
      </section>
    `
  },

  "bioinf-ch1-databases-retrieval": {
    "id": "bioinf-ch1-databases-retrieval",
    "subjectId": "bioinformatics",
    "unitId": "bioinf-u1",
    "chapterNumber": 1,
    "title": "Biological Database Architecture, UniProt Curation & Entrez Indexing",
    "readingTimeMin": 28,
    "learningObjectives": [
      "Classify primary archival (GenBank/ENA/DDBJ, PDB), curated secondary (UniProtKB/Swiss-Prot, Pfam), and composite databases.",
      "Compare Swiss-Prot (manually reviewed) vs TrEMBL (computationally annotated) and RefSeq accession prefixes (NM_, NP_, NC_).",
      "Describe standard biological data formats (FASTA, GenBank flatfile, GFF3, PDB/mmCIF, VCF)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Primary vs Secondary Databases &amp; File Formats</h3>
        <p><strong>INSDC</strong> (GenBank, ENA, DDBJ) synchronizes raw nucleotide submissions daily. <strong>NCBI RefSeq</strong> provides curated, non-redundant reference sequences: <code>NC_</code> (complete chromosome), <code>NM_</code> (curated mRNA), <code>NP_</code> (curated protein), <code>XM_/XP_</code> (predicted models). <strong>UniProtKB</strong> integrates manually reviewed <strong>Swiss-Prot</strong> entries with automated <strong>TrEMBL</strong> translations. Domain signatures are classified in <strong>Pfam</strong> (HMMs) and <strong>InterPro</strong>; 3D structures reside in <strong>wwPDB</strong> (PDB/mmCIF).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (GATE BT):</strong> Match the NCBI RefSeq prefixes <code>NC_</code>, <code>NM_</code>, <code>NP_</code>, and <code>NG_</code> to their corresponding sequence types.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> <code>NC_</code> = Complete genomic molecule (chromosome/organelle); <code>NM_</code> = Curated mature mRNA transcript; <code>NP_</code> = Curated protein product; <code>NG_</code> = Incomplete genomic region (e.g., gene cluster).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Mount, D. W. (2004). <em>Bioinformatics: Sequence and Genome Analysis</em> (2nd ed.). Cold Spring Harbor Laboratory Press.</li>
        </ul>
      </section>
    `
  },

  "bioinf-ch3-blast-algorithm-evalues": {
    "id": "bioinf-ch3-blast-algorithm-evalues",
    "subjectId": "bioinformatics",
    "unitId": "bioinf-u3",
    "chapterNumber": 3,
    "title": "NCBI BLAST: Heuristic Seeding, Extension & Karlin-Altschul E-Value Mathematics",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Trace the 3-phase BLAST heuristic (word seeding W=3/11, ungapped HSP extension, gapped Smith-Waterman extension).",
      "Compute Bit Score (S') and Karlin-Altschul Expect Value (E = m * n * 2^-S') and interpret statistical significance.",
      "Select appropriate substitution matrices (BLOSUM62 vs PAM250) and BLAST variants (BLASTP, BLASTX, TBLASTN, PSI-BLAST)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Heuristic Seeding &amp; Karlin–Altschul Statistics</h3>
        <p>Unlike exhaustive dynamic programming (\\(O(mn)\\)), BLAST achieves ~50–100&times; speedup by indexing query <em>k</em>-mers (words of length \\(W = 3\\) aa for BLASTP; \\(W = 11\\) nt for BLASTN), scanning the database for high-scoring hits above threshold \\(T\\), and extending High-Scoring Segment Pairs (HSPs) until the cumulative score drops by \\(X\\). Statistical significance is given by:</p>
        <div class="sm-math-display">\\[ S' = \\frac{\\lambda S - \\ln K}{\\ln 2}, \\qquad E = m \\cdot n \\cdot 2^{-S'} = K m n e^{-\\lambda S} \\]</div>
        <p>where \\(m\\) is effective query length and \\(n\\) is effective database length. Smaller E-values (&lt; \\(10^{-5}\\) or \\(10^{-10}\\)) indicate homology rather than chance similarity. <strong>BLOSUM62</strong> (derived from blocks &ge;62% identity) is standard for general searches; <strong>BLOSUM80/PAM30</strong> suit close homologs, whereas <strong>BLOSUM45/PAM250</strong> detect distant homologs. <strong>PSI-BLAST</strong> iteratively builds a Position-Specific Scoring Matrix (PSSM) to detect remote homologs in the twilight zone (&lt;25% identity).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE XL):</strong> A BLAST alignment has Bit Score \\(S' = 50\\) against a database of effective size \\(n = 10^9\\) with effective query length \\(m = 250\\). Estimate the E-value (use \\(2^{50} \\approx 1.126 \\times 10^{15}\\)).
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> \\(E = m \\cdot n \\cdot 2^{-S'} = 250 \\times 10^9 / (1.126 \\times 10^{15}) \\approx 2.22 \\times 10^{-4}\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Altschul, S. F., et al. (1997). Gapped BLAST and PSI-BLAST: a new generation of protein database search programs. <em>Nucleic Acids Research</em>, 25, 3389–3402.</li>
        </ul>
      </section>
    `
  },

  "bioinf-ch4-phylogenetics-trees": {
    "id": "bioinf-ch4-phylogenetics-trees",
    "subjectId": "bioinformatics",
    "unitId": "bioinf-u4",
    "chapterNumber": 4,
    "title": "Multiple Alignment & Tree Reconstruction: UPGMA, Neighbor-Joining & Bootstrapping",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Explain progressive Multiple Sequence Alignment (ClustalW) vs consistency/iterative methods (MUSCLE, MAFFT).",
      "Compare distance-matrix methods (UPGMA assuming molecular clock vs Neighbor-Joining) and character-based methods (Maximum Parsimony, Maximum Likelihood, Bayesian).",
      "Interpret Felsenstein bootstrap support values and distinguish orthologs from paralogs."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Distance vs Character-Based Phylogenetics</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>Type &amp; Assumptions</th>
                <th>Key Properties</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>UPGMA</strong></td>
                <td>Distance; assumes strict <strong>molecular clock</strong></td>
                <td>Produces ultrametric, rooted tree; fails under unequal evolutionary rates (long-branch attraction)</td>
              </tr>
              <tr>
                <td><strong>Neighbor-Joining (NJ)</strong></td>
                <td>Distance; relaxes molecular clock</td>
                <td>Minimizes total branch length; yields unrooted additive tree quickly</td>
              </tr>
              <tr>
                <td><strong>Maximum Parsimony (MP)</strong></td>
                <td>Character; minimizes evolutionary steps</td>
                <td>Uses informative sites; susceptible to long-branch attraction</td>
              </tr>
              <tr>
                <td><strong>Maximum Likelihood (ML)</strong></td>
                <td>Character + explicit substitution model (JC69, GTR, JTT)</td>
                <td>Statistically consistent; evaluates \\(P(\\text{Data} \\mid \\text{Tree, Model})\\)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Bootstrapping:</strong> Columns of the MSA are resampled with replacement (typically 1,000 pseudoreplicates) to quantify branch support; nodes &ge;70–80% are generally considered well supported. <strong>Orthologs</strong> diverge via speciation (retain function); <strong>paralogs</strong> diverge via gene duplication (neofunctionalization/subfunctionalization).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why is Neighbor-Joining preferred over UPGMA when reconstructing a phylogeny of rapidly evolving viral strains alongside conserved host homologs?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> UPGMA assumes a constant molecular clock across all lineages. Because viruses evolve much faster than host genes, UPGMA distorts branch lengths and misgroups slow-evolving taxa together. Neighbor-Joining allows variable substitution rates across branches without requiring ultrametricity.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Felsenstein, J. (2004). <em>Inferring Phylogenies</em>. Sinauer Associates.</li>
        </ul>
      </section>
    `
  },

  "biostat-ch1-descriptive-distributions": {
    "id": "biostat-ch1-descriptive-distributions",
    "subjectId": "biostatistics",
    "unitId": "biostat-u1",
    "chapterNumber": 1,
    "title": "Measures of Dispersion, SEM vs SD & Gaussian Normal Probability",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Compute sample variance (s^2 with Bessel's n-1 correction), standard deviation (SD), and Standard Error of the Mean (SEM = SD / sqrt(n)).",
      "Distinguish when to report SD (biological variability) vs SEM/95% CI (precision of estimated mean).",
      "Apply Z-scores and Binomial/Poisson/Normal probability distributions to biological count and measurement data."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Dispersion, SEM vs SD &amp; Probability Distributions</h3>
        <div class="sm-math-display">\\[ s = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{n - 1}}, \\qquad \\text{SEM} = \\frac{s}{\\sqrt{n}}, \\qquad Z = \\frac{x - \\mu}{\\sigma} \\]</div>
        <p><strong>SD vs SEM:</strong> Standard deviation quantifies spread among individual observations and stays roughly constant as sample size \\(n\\) grows. <strong>SEM</strong> quantifies uncertainty of the sample mean and shrinks as \\(1/\\sqrt{n}\\). For a Gaussian distribution, ~68.27%, 95.45%, and 99.73% of observations fall within \\(\\mu \\pm 1\\sigma, \\pm 2\\sigma, \\pm 3\\sigma\\). Rare independent counts (e.g., bacterial colonies, ddPCR droplets, radioactive decays) follow the <strong>Poisson distribution</strong> where variance equals mean (\\(\\sigma^2 = \\mu = \\lambda\\)).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - CSIR NET):</strong> A sample of \\(n = 25\\) leaves has mean chlorophyll content \\(\\bar{x} = 40\\text{ mg/g}\\) and sample \\(\\text{SD} = 10\\text{ mg/g}\\). Calculate the SEM and approximate 95% confidence interval (using \\(t_{0.05, 24} \\approx 2.06\\)).
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> \\(\\text{SEM} = 10 / \\sqrt{25} = 2.0\\text{ mg/g}\\).<br>
            95% CI \\(= 40 \\pm (2.06 \\times 2.0) = 40 \\pm 4.12 = [35.88,\\; 44.12]\\text{ mg/g}\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Zar, J. H. (2010). <em>Biostatistical Analysis</em> (5th ed.). Pearson.</li>
        </ul>
      </section>
    `
  },

  "biostat-ch2-hypothesis-t-test": {
    "id": "biostat-ch2-hypothesis-t-test",
    "subjectId": "biostatistics",
    "unitId": "biostat-u2",
    "chapterNumber": 2,
    "title": "Hypothesis Testing Principles, Paired vs Unpaired Student's t-Tests",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Define Null (H0) vs Alternative (H1) hypotheses, Type I error (alpha), Type II error (beta), Statistical Power (1 - beta), and p-value.",
      "Select and compute unpaired two-sample t-test (df = n1 + n2 - 2) vs paired t-test (df = n - 1) and Mann-Whitney U non-parametric alternatives.",
      "Explain multiple-testing correction (Bonferroni vs Benjamini-Hochberg FDR) in omics studies."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Type I/II Errors &amp; Student's <em>t</em>-Tests</h3>
        <p>The <strong>p-value</strong> is the probability of observing a test statistic at least as extreme as the sample result assuming \\(H_0\\) is true (never the probability that \\(H_0\\) is true!). Rejecting a true \\(H_0\\) is a <strong>Type I error (\\(\\alpha\\))</strong>; failing to reject a false \\(H_0\\) is a <strong>Type II error (\\(\\beta\\))</strong>, with <strong>Power = \\(1 - \\beta\\)</strong>.</p>
        <div class="sm-math-display">\\[ t_{\\text{unpaired}} = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_p \\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}}, \\qquad t_{\\text{paired}} = \\frac{\\bar{d}}{s_d / \\sqrt{n}} \\]</div>
        <p><strong>Paired <em>t</em>-test</strong> is used when observations are matched (before/after treatment on the same patient), removing inter-subject variance and increasing power. When testing 20,000 genes in RNA-Seq, <strong>Benjamini-Hochberg FDR</strong> controls the expected proportion of false discoveries without the excessive conservativeness of Bonferroni (\\(\\alpha/m\\)).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> If an investigator lowers the significance threshold from \\(\\alpha = 0.05\\) to \\(\\alpha = 0.001\\) without increasing sample size \\(n\\), what happens to Type II error (\\(\\beta\\)) and Statistical Power?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Making the rejection criterion stricter reduces Type I error (\\(\\alpha\\)) but increases <strong>Type II error (\\(\\beta\\))</strong> and consequently <strong>decreases Statistical Power (\\(1 - \\beta\\))</strong>.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Motulsky, H. (2018). <em>Intuitive Biostatistics</em> (4th ed.). Oxford University Press.</li>
        </ul>
      </section>
    `
  },

  "biostat-ch3-anova-tukey": {
    "id": "biostat-ch3-anova-tukey",
    "subjectId": "biostatistics",
    "unitId": "biostat-u3",
    "chapterNumber": 3,
    "title": "One-Way ANOVA: Sum of Squares, Mean Squares, F-Ratio & Tukey HSD",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Explain why multiple pairwise t-tests inflate family-wise Type I error and how One-Way ANOVA partitions SST = SSB + SSW.",
      "Construct an ANOVA table (df, SS, MS, F = MSB / MSW) and test significance against F-critical.",
      "Apply post-hoc tests (Tukey HSD, Dunnett's test against control) and non-parametric Kruskal-Wallis."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Partitioning Variance in One-Way ANOVA</h3>
        <p>Comparing \\(k\\) groups via \\(k(k-1)/2\\) separate <em>t</em>-tests inflates family-wise Type I error to \\(1 - (1-\\alpha)^m\\). <strong>One-Way ANOVA</strong> tests the global null \\(\\mu_1 = \\mu_2 = \\dots = \\mu_k\\) simultaneously by partitioning total sum of squares into between-group and within-group (error) variance:</p>
        <div class="sm-math-display">\\[ SS_{\\text{Total}} = SS_{\\text{Between}} + SS_{\\text{Within}}, \\qquad F = \\frac{MS_{\\text{Between}}}{MS_{\\text{Within}}} = \\frac{SS_B / (k - 1)}{SS_W / (N - k)} \\]</div>
        <p>A significant \\(F\\)-ratio (\\(p < 0.05\\)) indicates at least one group mean differs, prompting <em>post-hoc</em> pairwise comparisons such as <strong>Tukey's HSD</strong> (all pairs) or <strong>Dunnett's test</strong> (treatments vs single control). Non-normal data use the rank-based <strong>Kruskal-Wallis</strong> test.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE XL):</strong> A One-Way ANOVA across \\(k = 4\\) drug doses with \\(n = 6\\) mice per group (\\(N = 24\\)) gives \\(SS_{\\text{Between}} = 90\\) and \\(SS_{\\text{Within}} = 200\\). Compute the \\(F\\)-statistic.
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> \\(df_B = 4 - 1 = 3\\); \\(df_W = 24 - 4 = 20\\).<br>
            \\(MS_B = 90 / 3 = 30\\); \\(MS_W = 200 / 20 = 10\\).<br>
            \\(F = 30 / 10 = 3.0\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Sokal, R. R., &amp; Rohlf, F. J. (2012). <em>Biometry</em> (4th ed.). W. H. Freeman.</li>
        </ul>
      </section>
    `
  },

  "biostat-ch4-chisquare-regression": {
    "id": "biostat-ch4-chisquare-regression",
    "subjectId": "biostatistics",
    "unitId": "biostat-u4",
    "chapterNumber": 4,
    "title": "Chi-Square Contingency Tests, Pearson Correlation & Linear Regression",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Compute Pearson's Chi-Square statistic for Mendelian goodness-of-fit (df = c - 1) and r x c contingency independence (df = (r-1)(c-1)).",
      "Differentiate Pearson correlation coefficient (r), coefficient of determination (R^2), and Spearman rank correlation (rho).",
      "Formulate ordinary least-squares linear regression (y = mx + b) and interpret residual diagnostics."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Chi-Square Tests &amp; Regression Analysis</h3>
        <div class="sm-math-display">\\[ \\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}, \\qquad r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\sum (y_i - \\bar{y})^2}} \\]</div>
        <p><strong>Chi-Square Assumptions:</strong> Data must be raw counts (not percentages), independent, with expected frequencies \\(E_i \\ge 5\\) in &ge;80% of cells (otherwise use <strong>Fisher's Exact Test</strong>). <strong>Pearson's \\(r\\)</strong> (\\(-1 \\le r \\le +1\\)) measures linear association, while <strong>\\(R^2\\)</strong> gives the proportion of variance in \\(Y\\) explained by \\(X\\). Ordinary Least Squares (OLS) regression predicts \\(\\hat{y} = b_0 + b_1 x\\) by minimizing \\(\\sum (y_i - \\hat{y}_i)^2\\).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - CSIR NET):</strong> In a Mendelian monohybrid F<sub>2</sub> cross of 160 plants, 110 are tall and 50 are dwarf. Compute \\(\\chi^2\\) against the expected 3:1 ratio (\\(\\chi^2_{0.05, 1} = 3.84\\)).
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> Expected: Tall = 120, Dwarf = 40.<br>
            \\(\\chi^2 = (110 - 120)^2 / 120 + (50 - 40)^2 / 40 = 100/120 + 100/40 = 0.833 + 2.50 = 3.333\\).<br>
            Since \\(3.333 < 3.84\\) (\\(df = 1\\)), we fail to reject \\(H_0\\) (consistent with 3:1 segregation).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Zar, J. H. (2010). <em>Biostatistical Analysis</em> (5th ed.). Chapters 17–22.</li>
        </ul>
      </section>
    `
  },

  "genom-ch2-assembly-debruijn-n50": {
    "id": "genom-ch2-assembly-debruijn-n50",
    "subjectId": "genomics",
    "unitId": "genom-u2",
    "chapterNumber": 2,
    "title": "De Novo Assembly: De Bruijn Graphs, Eulerian Walks & N50 Calculations",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Compare Overlap-Layout-Consensus (OLC) for long reads vs De Bruijn Graph (k-mer Eulerian path) assembly for short reads.",
      "Calculate N50, L50, and NG50 assembly contiguity metrics and assess completeness with BUSCO.",
      "Explain why tandem/interspersed repeats cause graph bubbles and tangles resolved by HiFi/Nanopore long reads."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. De Bruijn Graphs &amp; Assembly Contiguity</h3>
        <p>Short-read assemblers (SPAdes, Velvet) break reads into overlapping <strong><em>k</em>-mers</strong>: each <em>k</em>-mer is a directed edge connecting its (<em>k</em>-1)-mer prefix and suffix nodes, reducing assembly from an NP-hard Hamiltonian path problem to a polynomial-time <strong>Eulerian path</strong>. Long-read assemblers (Canu, Hifiasm) use OLC / string graphs to span repeats.</p>
        <p><strong>N50 Metric:</strong> Sort all contigs from longest to shortest and sum their lengths; <strong>N50</strong> is the length of the contig at which the cumulative sum reaches &ge;50% of the total assembly length (and <strong>L50</strong> is the count of contigs needed to reach N50). Completeness of single-copy orthologs is benchmarked with <strong>BUSCO</strong>.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE BT):</strong> A genome assembly yields contigs of lengths (kb): 100, 80, 60, 40, 20. Calculate the N50 and L50.
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> Total length \\(= 100 + 80 + 60 + 40 + 20 = 300\\text{ kb}\\); 50% threshold \\(= 150\\text{ kb}\\).<br>
            Cumulative sums: 100 (&lt;150), 100 + 80 = 180 (&ge;150).<br>
            Therefore, <strong>N50 = 80 kb</strong> and <strong>L50 = 2 contigs</strong>.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Compeau, P. E. C., Pevzner, P. A., &amp; Tesler, G. (2011). How to apply de Bruijn graphs to genome assembly. <em>Nature Biotechnology</em>, 29, 987–991.</li>
        </ul>
      </section>
    `
  },

  "genom-ch3-annotation-synteny-snps": {
    "id": "genom-ch3-annotation-synteny-snps",
    "subjectId": "genomics",
    "unitId": "genom-u3",
    "chapterNumber": 3,
    "title": "Genome Annotation Pipelines: Hidden Markov Models & Synteny Analysis",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Distinguish structural annotation (ab initio HMMs like AUGUSTUS + RNA-Seq/homology evidence in MAKER) from functional annotation.",
      "Explain repeat masking (RepeatMasker), synteny/collinearity blocks, and variant calling (BWA-MEM -> GATK HaplotypeCaller -> VCF).",
      "Interpret dN/dS (Ka/Ks) ratios as signatures of purifying (<1), neutral (=1), or positive (>1) selection."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Structural &amp; Functional Genome Annotation</h3>
        <p>Before predicting genes, transposable elements are masked (RepeatMasker). <strong>Structural annotation</strong> combines <em>ab initio</em> Generalized Hidden Markov Models (GENSCAN, AUGUSTUS, Prodigal) with empirical RNA-Seq splice-junction evidence and protein homology (MAKER/BRAKER). <strong>Functional annotation</strong> assigns Gene Ontology (GO) terms, KEGG pathways, and InterPro/Pfam domains.</p>
        <p><strong>Evolutionary &amp; Comparative Genomics:</strong> Conserved gene order across species (<strong>synteny</strong>) reveals ancient whole-genome duplications and chromosomal rearrangements. Comparing non-synonymous to synonymous substitution rates yields \\(\\omega = d_N / d_S\\): \\(\\omega < 1\\) indicates purifying selection, \\(\\omega \\approx 1\\) neutral drift, and \\(\\omega > 1\\) positive adaptive selection.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why is eukaryotic gene prediction significantly more challenging than prokaryotic gene prediction for <em>ab initio</em> algorithms?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Prokaryotic genomes have high gene density (~85–90% coding) and lack spliceosomal introns, so long contiguous ORFs after Shine-Dalgarno motifs suffice. Eukaryotic genomes contain vast intergenic/repetitive DNA, short exons interrupted by large introns, alternative splicing isoforms, and weaker promoter signals—requiring splice-site HMMs and empirical RNA-Seq support.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Yandell, M., &amp; Ence, D. (2012). A beginner's guide to eukaryotic genome annotation. <em>Nature Reviews Genetics</em>, 13, 329–342.</li>
        </ul>
      </section>
    `
  }
  });
})();
