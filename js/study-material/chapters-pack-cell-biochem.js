/**
 * BioBuddy - MSc Biotechnology Study Material Pack: Cell Biology & Biochemistry
 * Strict compliance: Zero dollar signs in mathematical formatting.
 */
(function() {
  const root = typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this);
  root.BIOBUDDY_STUDY_MATERIAL_CHAPTERS = Object.assign(root.BIOBUDDY_STUDY_MATERIAL_CHAPTERS || {}, {
  "cb-ch1-membrane-biophysics": {
    "id": "cb-ch1-membrane-biophysics",
    "subjectId": "cell-biology",
    "unitId": "cb-u1",
    "chapterNumber": 1,
    "title": "Membrane Structure, Lipid Rafts & Thermodynamic Fluidity",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Explain amphipathic self-assembly of glycerophospholipids, sphingolipids, and sterols driven by the hydrophobic effect.",
      "Compare lateral diffusion, transverse flip-flop thermodynamics, and the roles of flippases, floppases, and scramblases.",
      "Analyze liquid-ordered (Lo) lipid rafts and phase transition temperature (Tm) modulation by acyl-chain unsaturation and cholesterol."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Fluid Mosaic Model &amp; Lipid Asymmetry</h3>
        <p>Biological membranes are ~4–5 nm thick bilayers stabilized by the entropy-driven <strong>hydrophobic effect</strong>. Eukaryotic plasma membranes exhibit strict <strong>transbilayer asymmetry</strong>: phosphatidylcholine (PC) and sphingomyelin (SM) predominate in the outer (exoplasmic) leaflet, whereas phosphatidylserine (PS, net negative charge), phosphatidylethanolamine (PE), and phosphatidylinositol (PI/PIP<sub>2</sub>) reside in the cytosolic leaflet.</p>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Translocase</th>
                <th>Direction</th>
                <th>ATP Dependence</th>
                <th>Physiological Role</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Flippase (P4-ATPase)</strong></td>
                <td>Exoplasmic &rarr; Cytosolic</td>
                <td>ATP-dependent</td>
                <td>Maintains PS/PE inward asymmetry</td>
              </tr>
              <tr>
                <td><strong>Floppase (ABC Transporter)</strong></td>
                <td>Cytosolic &rarr; Exoplasmic</td>
                <td>ATP-dependent</td>
                <td>Exports PC, cholesterol, and xenobiotics</td>
              </tr>
              <tr>
                <td><strong>Scramblase (TMEM16F / Xkr8)</strong></td>
                <td>Bidirectional equilibration</td>
                <td>ATP-independent (Ca<sup>2+</sup> or caspase-activated)</td>
                <td>Exposes PS on outer leaflet as an "eat-me" apoptotic signal or platelet coagulation scaffold</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section">
        <h3>2. Cholesterol, Phase Transitions &amp; Lipid Rafts</h3>
        <p>Saturated acyl chains pack tightly (high \\(T_m\\)), whereas <em>cis</em>-double bonds introduce kinks that lower \\(T_m\\) and increase fluidity. <strong>Cholesterol</strong> acts as a bidirectional fluidity buffer: above \\(T_m\\) its rigid steroid ring restricts acyl-chain motion; below \\(T_m\\) it prevents crystalline packing. Sphingolipids and cholesterol laterally segregate into dynamic 10–200 nm <strong>liquid-ordered (L<sub>o</sub>) lipid rafts</strong> enriched in GPI-anchored proteins and Src-family kinases, resistant to cold non-ionic detergents (Triton X-100).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> In a FRAP (Fluorescence Recovery After Photobleaching) experiment, a transmembrane receptor shows 80% fluorescence recovery with diffusion coefficient \\(D = 1.2 \\times 10^{-10}\\text{ cm}^2/\\text{s}\\), whereas a cortical-actin-tethered protein shows only 15% recovery. What do mobile fraction and recovery rate measure?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> The rate of fluorescence recovery yields the lateral diffusion coefficient \\(D\\), while the plateau percentage represents the <strong>mobile fraction</strong>. The 15% recovery indicates that 85% of that protein population is immobilized by cytoskeletal tethering or extracellular matrix interactions.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Alberts, B., et al. (2022). <em>Molecular Biology of the Cell</em> (7th ed.). Chapter 10: Membrane Structure.</li>
          <li>Sezgin, E., et al. (2017). The mystery of membrane organization: composition, regulation and roles of lipid rafts. <em>Nature Reviews Molecular Cell Biology</em>, 18, 361–374.</li>
        </ul>
      </section>
    `
  },

  "cb-ch3-microtubules-motors": {
    "id": "cb-ch3-microtubules-motors",
    "subjectId": "cell-biology",
    "unitId": "cb-u2",
    "chapterNumber": 3,
    "title": "Microtubule Dynamic Instability & Kinesin-Dynein Directed Transport",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Explain alpha/beta-tubulin heterodimer polarity, GTP-cap stability, catastrophe, and rescue kinetics.",
      "Compare plus-end-directed Kinesin-1 and minus-end-directed Cytoplasmic Dynein-Dynactin mechanochemical cycles.",
      "Analyze microtubule-targeting drugs (paclitaxel, colchicine, vincristine) in mitotic spindle arrest."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Polarity &amp; Dynamic Instability</h3>
        <p>Microtubules are hollow 25-nm cylinders built from 13 parallel protofilaments of \\(\\alpha/\\beta\\)-tubulin heterodimers nucleated at \\(\\gamma\\)-TuRC (centrosome/MTOC). Because \\(\\alpha\\)-tubulin is exposed at the <strong>minus (-) end</strong> and \\(\\beta\\)-tubulin at the fast-growing <strong>plus (+) end</strong>, microtubules are intrinsically polar.</p>
        <p><strong>Dynamic Instability (Mitchison &amp; Kirschner):</strong> Both subunits bind GTP, but only \\(\\beta\\)-tubulin's GTP (E-site) is hydrolyzed to GDP shortly after incorporation. When GTP-tubulin addition outpaces hydrolysis, a protective <strong>GTP cap</strong> stabilizes straight protofilaments (growth). Loss of the GTP cap exposes curved GDP-tubulin protofilaments that peel outward (<strong>catastrophe</strong>); re-acquisition of GTP-tubulin restores growth (<strong>rescue</strong>).</p>
      </section>

      <section class="sm-section">
        <h3>2. Molecular Motors &amp; Pharmacology</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Motor / Drug</th>
                <th>Direction / Target</th>
                <th>Mechanism</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Kinesin-1</strong></td>
                <td>(-) &rarr; (+) end (anterograde)</td>
                <td>Hand-over-hand 8-nm steps; ATP binding to leading head swings neck-linker forward</td>
              </tr>
              <tr>
                <td><strong>Cytoplasmic Dynein + Dynactin</strong></td>
                <td>(+) &rarr; (-) end (retrograde)</td>
                <td>AAA+ hexameric ring; linker swing coupled to ATP hydrolysis; requires BicD2/cargo adaptor</td>
              </tr>
              <tr>
                <td><strong>Colchicine / Vincristine</strong></td>
                <td>Free tubulin dimers</td>
                <td>Binds soluble tubulin &amp; prevents polymerization (depolymerizes spindle)</td>
              </tr>
              <tr>
                <td><strong>Paclitaxel (Taxol)</strong></td>
                <td>\\(\\beta\\)-tubulin lumen in polymerized MTs</td>
                <td>Hyper-stabilizes microtubules, blocking dynamic instability &amp; triggering spindle assembly checkpoint</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Addition of a non-hydrolyzable GTP analog (GMPCPP) to purified tubulin eliminates microtubule catastrophe. Explain why.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> GMPCPP cannot be hydrolyzed by \\(\\beta\\)-tubulin's catalytic E-site. Consequently, the entire microtubule lattice remains locked in the straight GTP-bound conformation, maintaining a permanent stabilizing cap and preventing protofilament curling/catastrophe.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Alberts, B., et al. (2022). <em>Molecular Biology of the Cell</em> (7th ed.). Chapter 16: The Cytoskeleton.</li>
          <li>Vale, R. D. (2003). The molecular motor toolbox for intracellular transport. <em>Cell</em>, 112, 467–480.</li>
        </ul>
      </section>
    `
  },

  "cb-ch4-actin-cytoskeleton": {
    "id": "cb-ch4-actin-cytoskeleton",
    "subjectId": "cell-biology",
    "unitId": "cb-u2",
    "chapterNumber": 4,
    "title": "Actin Dynamics, Treadmilling Kinetics & Myosin Crossbridge Cycling",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Derive the critical concentration (Cc) difference between barbed (+) and pointed (-) ends driving actin treadmilling.",
      "Compare Arp2/3 branched nucleation (lamellipodia) vs Formin linear elongation (filopodia/stress fibers).",
      "Trace the Lymn-Taylor ATPase crossbridge cycle of Myosin II and Rho-family GTPase (RhoA, Rac1, Cdc42) regulation."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Actin Polymerization &amp; Treadmilling</h3>
        <p>Globular G-actin (ATP-bound) polymerizes into polar 7-nm helical F-actin filaments with a fast-growing <strong>barbed (+) end</strong> and slow-growing <strong>pointed (-) end</strong>. Because ATP hydrolysis follows incorporation, the barbed end has a lower critical concentration (\\(C_c^+ \\approx 0.1\\,\\mu\\text{M}\\)) than the pointed end (\\(C_c^- \\approx 0.6\\,\\mu\\text{M}\\)). At intermediate G-actin concentrations (\\(C_c^+ < [G\\text{-actin}] < C_c^-\\)), net addition at (+) equals net loss at (-), producing steady-state <strong>treadmilling</strong>.</p>
        <p><strong>Nucleators &amp; Regulators:</strong> <strong>Arp2/3 complex</strong> (activated by WASP/WAVE) nucleates 70&deg; branched actin networks in lamellipodia; <strong>Formins</strong> processively elongate unbranched filaments; <strong>Profilin</strong> catalyzes ADP&rarr;ATP exchange on G-actin; <strong>Cofilin</strong> severs older ADP-actin filaments; <strong>Cytochalasin D</strong> caps barbed ends, while <strong>Phalloidin</strong> stabilizes F-actin.</p>
      </section>

      <section class="sm-section">
        <h3>2. Myosin Crossbridge Cycle &amp; Rho GTPases</h3>
        <ol class="sm-step-list">
          <li><strong>Rigor State:</strong> Myosin head is tightly bound to F-actin without nucleotide.</li>
          <li><strong>ATP Binding &amp; Dissociation:</strong> ATP binds myosin's cleft, immediately reducing affinity for actin and detaching the head.</li>
          <li><strong>Hydrolysis &amp; Cocking:</strong> ATP &rarr; ADP + P<sub>i</sub> cocks the lever arm into a high-energy state.</li>
          <li><strong>Power Stroke:</strong> Re-binding to actin triggers P<sub>i</sub> release, driving the force-generating lever-arm swing, followed by ADP release.</li>
        </ol>
        <p><strong>Rho GTPase Polarity:</strong> <strong>Cdc42</strong> induces filopodia, <strong>Rac1</strong> drives WAVE/Arp2/3 lamellipodia, and <strong>RhoA</strong> (via ROCK &amp; mDia) promotes stress fibers and actomyosin contractility.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Why does depletion of cellular ATP cause skeletal muscle <em>rigor mortis</em> rather than muscle relaxation?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> In the myosin crossbridge cycle, <strong>ATP binding</strong> (not hydrolysis) is required to dissociate the myosin head from actin. Without ATP, myosin remains locked in the high-affinity nucleotide-free rigor state bound to F-actin.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Pollard, T. D. (2016). Actin and actin-binding proteins. <em>Cold Spring Harbor Perspectives in Biology</em>, 8(8), a018226.</li>
          <li>Lodish, H., et al. (2021). <em>Molecular Cell Biology</em> (9th ed.). Chapter 17: Cell Organization and Movement I.</li>
        </ul>
      </section>
    `
  },

  "cb-ch5-er-translocation-cop": {
    "id": "cb-ch5-er-translocation-cop",
    "subjectId": "cell-biology",
    "unitId": "cb-u3",
    "chapterNumber": 5,
    "title": "Endoplasmic Reticulum Translocation, Protein Quality Control & Vesicle Budding",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Trace co-translational SRP-Sec61 translocation and topogenic membrane insertion (start-transfer vs stop-transfer).",
      "Explain N-linked glycosylation (dolichol pyrophosphate), calnexin/calreticulin folding, and ERAD retrotranslocation.",
      "Compare COPI, COPII, and Clathrin vesicle coat assembly driven by Sar1/Arf1 GTPases and dynamin scission."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Co-Translational ER Translocation &amp; Quality Control</h3>
        <p>As a hydrophobic N-terminal <strong>signal peptide</strong> emerges from the ribosome, the <strong>Signal Recognition Particle (SRP)</strong> arrests elongation and docks onto the ER <strong>SRP receptor</strong> via reciprocal GTPase activation. The nascent chain enters the aqueous <strong>Sec61\\(\\alpha\\beta\\gamma\\) translocon</strong>, where signal peptidase cleaves the signal peptide.</p>
        <p>In the ER lumen, oligosaccharyltransferase transfers a pre-assembled 14-sugar core (<strong>Glc<sub>3</sub>Man<sub>9</sub>GlcNAc<sub>2</sub></strong>) from <strong>dolichol pyrophosphate</strong> onto Asn-X-Ser/Thr motifs. Glucosidases I/II trim two glucoses so monoglucosylated glycoproteins cycle on <strong>calnexin/calreticulin</strong> chaperones. Terminally misfolded proteins are mannose-trimmed (EDEM), retrotranslocated via Hrd1/p97 (VCP), and degraded by the cytosolic 26S proteasome (<strong>ERAD</strong>). Persistent ER stress activates the <strong>Unfolded Protein Response (UPR)</strong> via IRE1, PERK, and ATF6.</p>
      </section>

      <section class="sm-section">
        <h3>2. Coated Vesicle Trafficking</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Coat</th>
                <th>Route</th>
                <th>Initiating GTPase / GEF</th>
                <th>Inner/Outer Coat &amp; Scission</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>COPII</strong></td>
                <td>ER &rarr; ERGIC / cis-Golgi (anterograde)</td>
                <td><strong>Sar1-GTP</strong> (GEF: Sec12)</td>
                <td>Sec23/24 (cargo) + Sec13/31 cage</td>
              </tr>
              <tr>
                <td><strong>COPI</strong></td>
                <td>Golgi &rarr; ER (retrograde KDEL/KKXX retrieval)</td>
                <td><strong>Arf1-GTP</strong> (GEF: GBF1; blocked by Brefeldin A)</td>
                <td>Heptameric coatomer complex</td>
              </tr>
              <tr>
                <td><strong>Clathrin</strong></td>
                <td>Plasma membrane / TGN &rarr; Endosomes</td>
                <td>Arf1 (TGN) / PI(4,5)P<sub>2</sub> (PM)</td>
                <td>AP-2/AP-1 adaptors + Clathrin triskelion + <strong>Dynamin</strong> GTPase scission</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Treating mammalian cells with <strong>Brefeldin A</strong> causes rapid collapse and redistribution of Golgi membranes back into the ER. Explain its molecular target.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Brefeldin A inhibits the Sec7-domain Arf1-GEF (GBF1), preventing Arf1-GDP &rarr; Arf1-GTP exchange and blocking COPI coat recruitment while unopposed retrograde membrane tubules fuse back into the ER.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Alberts, B., et al. (2022). <em>Molecular Biology of the Cell</em> (7th ed.). Chapters 12 &amp; 13.</li>
          <li>Bonifacino, J. S., &amp; Glick, B. S. (2004). The mechanisms of vesicle budding and fusion. <em>Cell</em>, 116, 153–166.</li>
        </ul>
      </section>
    `
  },

  "cb-ch6-snare-fusion-lysosomes": {
    "id": "cb-ch6-snare-fusion-lysosomes",
    "subjectId": "cell-biology",
    "unitId": "cb-u3",
    "chapterNumber": 6,
    "title": "SNARE-Mediated Membrane Fusion & Endolysosomal Sorting Pathways",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Explain Rab GTPase tethering and v-SNARE/t-SNARE four-helix bundle zipping plus NSF/alpha-SNAP disassembly.",
      "Trace Mannose-6-Phosphate (M6P) lysosomal hydrolase sorting and ESCRT-mediated MVB biogenesis.",
      "Describe macroautophagy initiation (ULK1, Beclin-1/VPS34, LC3-II) and autophagosome-lysosome fusion."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Rab Tethering &amp; SNARE Fusion Cycle</h3>
        <p>Vesicle targeting specificity relies on a two-step lock: (1) <strong>Rab-GTP</strong> on the vesicle recruits compartment-specific tethering factors (e.g., Rab5-EEA1 on early endosomes); (2) complementary <strong>v-SNAREs</strong> (R-SNAREs, e.g., synaptobrevin) and <strong>t-SNAREs</strong> (Q-SNAREs, e.g., syntaxin + SNAP-25) zip from N- to C-terminus into a thermostable parallel four-helix <em>trans</em>-SNARE bundle, overcoming hydration repulsion to fuse membranes. Afterward, the AAA+ ATPase <strong>NSF</strong> and cofactor <strong>\\(\\alpha\\)-SNAP</strong> hydrolyze ATP to unwind the post-fusion <em>cis</em>-SNARE complex for recycling.</p>
      </section>

      <section class="sm-section">
        <h3>2. Lysosomal Sorting (M6P) &amp; Autophagy</h3>
        <p>Soluble lysosomal acid hydrolases receive <strong>Mannose-6-Phosphate (M6P)</strong> tags in the <em>cis</em>-Golgi (via GlcNAc-1-phosphotransferase + uncovering enzyme). M6P receptors in the TGN pack them into clathrin-coated vesicles bound for late endosomes (pH ~5.5, causing hydrolase release; deficiency of GlcNAc-1-phosphotransferase causes <strong>I-cell disease</strong>). Membrane proteins destined for degradation are ubiquitinated and sorted into intraluminal vesicles of multivesicular bodies (MVBs) by <strong>ESCRT-0, I, II, III, and Vps4</strong>.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Botulinum neurotoxin and Tetanus toxin both cleave neuronal SNARE proteins, yet Botulinum causes flaccid paralysis while Tetanus causes spastic paralysis. Explain why.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Both toxins are Zn<sup>2+</sup> metalloproteases that cleave SNAREs (synaptobrevin, SNAP-25, or syntaxin) to block exocytosis. Botulinum acts peripherally at the neuromuscular junction to block acetylcholine release (flaccid paralysis), whereas Tetanus undergoes retrograde axonal transport into spinal cord inhibitory interneurons, blocking GABA/glycine release and causing unopposed motor neuron firing (spastic paralysis).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>S&uuml;dhof, T. C., &amp; Rothman, J. E. (2009). Membrane fusion: grappling with SNARE and SM proteins. <em>Science</em>, 323, 474–477.</li>
          <li>Mizushima, N., &amp; Komatsu, M. (2011). Autophagy: renovation of cells and tissues. <em>Cell</em>, 147, 728–741.</li>
        </ul>
      </section>
    `
  },

  "cb-ch7-gpcr-signaling": {
    "id": "cb-ch7-gpcr-signaling",
    "subjectId": "cell-biology",
    "unitId": "cb-u4",
    "chapterNumber": 7,
    "title": "G-Protein Coupled Receptors (GPCRs), Second Messengers & Desensitization",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Trace the heterotrimeric G-protein (Galpha-Gbeta-Ggamma) GDP/GTP activation cycle and RGS GAP termination.",
      "Compare Gs (cAMP/PKA), Gi (inhibition/GIRK), and Gq (PLCbeta -> IP3/Ca2+ + DAG/PKC) second-messenger cascades.",
      "Explain homologous desensitization via GRK phosphorylation and beta-arrestin recruitment."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. GPCR Architecture &amp; Heterotrimeric G-Protein Cycle</h3>
        <p>GPCRs share a conserved <strong>seven-transmembrane (7TM)</strong> \\(\\alpha\\)-helical bundle and function as ligand-activated Guanine Nucleotide Exchange Factors (GEFs) for heterotrimeric G-proteins (\\(G_\\alpha\\), \\(G_\\beta\\), \\(G_\\gamma\\)). Ligand binding stabilizes an outward shift of TM6, triggering GDP release and GTP binding on \\(G_\\alpha\\), which dissociates from \\(G_{\\beta\\gamma}\\) so both subunits signal to downstream effectors until \\(G_\\alpha\\)'s intrinsic GTPase (accelerated by <strong>RGS</strong> GAPs) restores \\(G_\\alpha\\)-GDP.</p>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>G\\(_\\alpha\\) Family</th>
                <th>Primary Effector</th>
                <th>Second Messenger(s)</th>
                <th>Bacterial Toxin Modulator</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>G\\(_s\\)</strong></td>
                <td>Activates Adenylyl Cyclase</td>
                <td>&uarr; cAMP &rarr; PKA &rarr; CREB / Glycogenolysis</td>
                <td><strong>Cholera toxin</strong> ADP-ribosylates Arg201, locking G\\(_s\\) ON</td>
              </tr>
              <tr>
                <td><strong>G\\(_i\\)</strong></td>
                <td>Inhibits Adenylyl Cyclase; G\\(_{\\beta\\gamma}\\) opens GIRK K<sup>+</sup> channels</td>
                <td>&darr; cAMP, membrane hyperpolarization</td>
                <td><strong>Pertussis toxin</strong> ADP-ribosylates Cys351, locking G\\(_i\\) OFF</td>
              </tr>
              <tr>
                <td><strong>G\\(_q\\)</strong></td>
                <td>Activates Phospholipase C-\\(\\beta\\) (PLC\\(\\beta\\))</td>
                <td>Cleaves PIP<sub>2</sub> &rarr; <strong>IP<sub>3</sub></strong> (ER Ca<sup>2+</sup> release) + <strong>DAG</strong> (activates PKC)</td>
                <td>&mdash;</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section">
        <h3>2. Desensitization: GRKs &amp; \\(\\beta\\)-Arrestins</h3>
        <p>Sustained agonist exposure triggers <strong>homologous desensitization</strong>: <strong>G-protein-coupled Receptor Kinases (GRKs)</strong> phosphorylate Ser/Thr residues on the active GPCR C-terminal tail, creating a high-affinity docking site for <strong>\\(\\beta\\)-arrestin</strong>. \\(\\beta\\)-Arrestin sterically blocks further G-protein coupling, recruits AP-2/clathrin for receptor endocytosis, and scaffolds MAPK cascades.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Compare the molecular consequences of Cholera toxin vs Pertussis toxin on intracellular cAMP levels in intestinal epithelial cells.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Both toxins elevate cAMP, but by opposite mechanisms: Cholera toxin ADP-ribosylates G\\(_s\\alpha\\) to abolish its GTPase activity (constitutively activating adenylyl cyclase), whereas Pertussis toxin ADP-ribosylates G\\(_i\\alpha\\) to prevent receptor coupling (removing inhibitory G\\(_i\\) brake on adenylyl cyclase).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Weis, W. I., &amp; Kobilka, B. K. (2018). The molecular basis of G protein-coupled receptor activation. <em>Annual Review of Biochemistry</em>, 87, 897–919.</li>
          <li>Alberts, B., et al. (2022). <em>Molecular Biology of the Cell</em> (7th ed.). Chapter 15: Cell Signaling.</li>
        </ul>
      </section>
    `
  },

  "cb-ch8-rtk-mapk-pathway": {
    "id": "cb-ch8-rtk-mapk-pathway",
    "subjectId": "cell-biology",
    "unitId": "cb-u4",
    "chapterNumber": 8,
    "title": "Receptor Tyrosine Kinases (RTKs), Ras-Raf-MEK-ERK & PI3K-Akt Cascades",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Explain ligand-induced RTK dimerization, trans-autophosphorylation, and SH2/PTB phosphotyrosine docking.",
      "Trace the Grb2-SOS-Ras-Raf-MEK-ERK phosphorylation cascade and MAPK scaffold/feedback regulation.",
      "Analyze the PI3K-PIP3-PDK1-Akt-mTORC1 survival axis and its antagonism by the tumor suppressor PTEN."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. RTK Activation &amp; The Ras-MAPK Cascade</h3>
        <p>Receptor Tyrosine Kinases (e.g., EGFR, PDGFR, Insulin Receptor) transduce growth-factor signals across a single transmembrane helix. Ligand binding induces receptor dimerization (or conformational rearrangement in pre-dimerized IR) and <strong>trans-autophosphorylation</strong> of activation-loop and cytoplasmic-tail tyrosines, generating docking motifs for <strong>SH2</strong> and <strong>PTB</strong> domains.</p>
        <ol class="sm-step-list">
          <li><strong>Grb2–SOS Recruitment:</strong> Adapter <strong>Grb2</strong> binds phosphotyrosine via its SH2 domain and recruits the Ras-GEF <strong>SOS</strong> via its SH3 domains to the plasma membrane.</li>
          <li><strong>Ras Activation:</strong> SOS promotes GDP&rarr;GTP exchange on membrane-anchored <strong>Ras</strong> (H/K/N-Ras). (Neurofibromin NF1 is a Ras-GAP.)</li>
          <li><strong>Three-Tiered MAPK Module:</strong> Ras-GTP recruits and activates <strong>Raf</strong> (MAPKKK, Ser/Thr kinase) &rarr; phosphorylates <strong>MEK1/2</strong> (MAPKK, dual-specificity Tyr/Thr kinase) &rarr; phosphorylates <strong>ERK1/2</strong> (MAPK) on its TEY motif. Activated ERK translocates to the nucleus to phosphorylate Elk-1 and Myc, driving G1/S entry.</li>
        </ol>
      </section>

      <section class="sm-section">
        <h3>2. The PI3K–Akt–mTOR Survival Pathway</h3>
        <p>Class IA <strong>PI3K</strong> (p85 regulatory + p110 catalytic) binds RTK phosphotyrosines and phosphorylates PI(4,5)P<sub>2</sub> at the 3'-position to generate <strong>PI(3,4,5)P<sub>3</sub> (PIP<sub>3</sub>)</strong>. PIP<sub>3</sub> recruits PH-domain kinases <strong>PDK1</strong> and <strong>Akt (PKB)</strong>; PDK1 phosphorylates Thr308 and mTORC2 phosphorylates Ser473 for full Akt activation. Akt phosphorylates and inhibits pro-apoptotic <strong>BAD</strong>, <strong>FOXO</strong> transcription factors, and <strong>TSC2</strong> (activating mTORC1 to drive protein synthesis). The lipid phosphatase <strong>PTEN</strong> dephosphorylates PIP<sub>3</sub> back to PIP<sub>2</sub> and is one of the most frequently inactivated tumor suppressors in human cancer.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Oncogenic <em>KRAS</em> G12V mutations lock Ras in a constitutively active state even in the absence of EGF ligand. Explain biochemically why G12V impairs GTP hydrolysis.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Gly12 lies in the P-loop adjacent to the \\(\\gamma\\)-phosphate of GTP. Substituting bulky Valine sterically prevents insertion of the catalytic "arginine finger" from Ras-GAP (NF1) into the active site, blocking GAP-stimulated GTP hydrolysis and trapping Ras in its active GTP-bound signaling conformation.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Lemmon, M. A., &amp; Schlessinger, J. (2010). Cell signaling by receptor tyrosine kinases. <em>Cell</em>, 141, 1117–1134.</li>
          <li>Manning, B. D., &amp; Toker, A. (2017). AKT/PKB signaling: navigating the network. <em>Cell</em>, 169, 381–405.</li>
        </ul>
      </section>
    `
  },

  "cb-ch9-cell-cycle-cdk": {
    "id": "cb-ch9-cell-cycle-cdk",
    "subjectId": "cell-biology",
    "unitId": "cb-u5",
    "chapterNumber": 9,
    "title": "Cell Cycle Oscillators: Cyclin-CDK Complexes & Checkpoint Enforcement",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Map stage-specific Cyclin-CDK pairs (D-CDK4/6, E-CDK2, A-CDK2, B-CDK1) across G1, S, G2, and M phases.",
      "Explain multi-layered CDK regulation: CAK Thr160 phosphorylation, Wee1/Myt1 inhibitory Tyr15 phosphorylation, Cdc25 phosphatases, and CKIs (p21, p27, p16).",
      "Detail the Restriction Point (Rb-E2F) and the Spindle Assembly Checkpoint (Mad2-Cdc20-APC/C)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Cyclin–CDK Oscillators &amp; Multi-Layer Control</h3>
        <p>Eukaryotic cell-cycle progression is driven by oscillating <strong>Cyclin</strong> levels activating constitutively expressed <strong>Cyclin-Dependent Kinases (CDKs)</strong>: <strong>Cyclin D–CDK4/6</strong> (early G1), <strong>Cyclin E–CDK2</strong> (G1/S transition), <strong>Cyclin A–CDK2</strong> (S phase), and <strong>Cyclin B–CDK1 (MPF)</strong> (G2/M mitosis).</p>
        <p>Full CDK1 activation requires: (1) Cyclin B binding, (2) activating phosphorylation of T-loop Thr161 by <strong>CAK</strong> (CDK7/Cyclin H), and (3) removal of inhibitory Thr14/Tyr15 phosphates (placed by <strong>Wee1/Myt1</strong>) by the dual-specificity phosphatase <strong>Cdc25C</strong>, creating a bistable positive feedback loop at mitotic entry. INK4 inhibitors (<strong>p16<sup>INK4a</sup></strong>) selectively inhibit CDK4/6, whereas Cip/Kip inhibitors (<strong>p21<sup>Cip1</sup></strong> induced by p53; <strong>p27<sup>Kip1</sup></strong>) inhibit broad Cyclin-CDK complexes.</p>
      </section>

      <section class="sm-section">
        <h3>2. G1/S Restriction Point &amp; Metaphase-Anaphase Switch</h3>
        <p><strong>Rb–E2F Switch:</strong> Hypophosphorylated <strong>Rb</strong> sequesters E2F transcription factors in early G1. Mitogen-induced Cyclin D–CDK4/6 monophosphorylates Rb, followed by Cyclin E–CDK2 hyperphosphorylation, releasing E2F to transcribe S-phase genes (Cyclin E, PCNA, DHFR) and commit the cell past the Restriction Point.</p>
        <p><strong>APC/C &amp; Spindle Assembly Checkpoint (SAC):</strong> Unattached kinetochores generate the Mitotic Checkpoint Complex (MCC: <strong>Mad2–BubR1–Bub3–Cdc20</strong>), which inhibits <strong>APC/C<sup>Cdc20</sup></strong>. Once all sister chromatids achieve amphitelic bi-orientation, SAC silences and APC/C<sup>Cdc20</sup> polyubiquitinates <strong>Securin</strong> (liberating <strong>Separase</strong> to cleave cohesin Scc1) and <strong>Cyclin B</strong> (triggering mitotic exit).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Expression of a non-degradable Cyclin B mutant (lacking its N-terminal D-box destruction motif) in dividing cells allows normal chromosome condensation and sister-chromatid separation, yet arrests cells in late telophase. Explain why.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Securin still retains its D-box and is degraded by APC/C<sup>Cdc20</sup>, so Separase activates and sister chromatids separate (anaphase). However, non-degradable Cyclin B keeps CDK1 constitutively active, preventing chromosome decondensation, nuclear envelope reformation, and cytokinesis (mitotic exit requires CDK1 inactivation).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Morgan, D. O. (2007). <em>The Cell Cycle: Principles of Control</em>. New Science Press.</li>
          <li>Musacchio, A. (2015). The molecular biology of spindle assembly checkpoint signaling dynamics. <em>Current Biology</em>, 25, R1002–R1018.</li>
        </ul>
      </section>
    `
  },

  "cb-ch10-apoptosis-mechanisms": {
    "id": "cb-ch10-apoptosis-mechanisms",
    "subjectId": "cell-biology",
    "unitId": "cb-u5",
    "chapterNumber": 10,
    "title": "Programmed Cell Death: Intrinsic Mitochondrial & Extrinsic Death Receptor Apoptosis",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Differentiate Caspase-dependent apoptosis from necrosis, necroptosis (RIPK1-RIPK3-MLKL), and pyroptosis.",
      "Compare the Extrinsic (Fas/TNF -> FADD -> Caspase-8) and Intrinsic (BH3-only -> Bax/Bak -> Cytochrome c -> Apaf-1 -> Caspase-9) pathways.",
      "Explain BCL-2 family interactions (anti-apoptotic, pro-apoptotic effectors, BH3-only sensitizers/activators) and XIAP inhibition by Smac/DIABLO."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Extrinsic vs Intrinsic Apoptotic Cascades</h3>
        <p>Apoptosis is executed by cysteine-aspartic proteases (<strong>caspases</strong>) synthesized as inactive zymogens. <strong>Initiator caspases</strong> (Caspase-8, -9, -10) are activated by dimerization on scaffolding platforms, then cleave and activate <strong>executioner caspases</strong> (Caspase-3, -6, -7), which cleave ICAD (releasing CAD DNase for 180-bp internucleosomal laddering), nuclear lamins, and PARP.</p>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Extrinsic Pathway</th>
                <th>Intrinsic (Mitochondrial) Pathway</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Trigger</strong></td>
                <td>Death ligands: FasL (CD95L), TNF\\(\\alpha\\), TRAIL</td>
                <td>DNA damage (p53 &rarr; PUMA/NOXA), growth factor withdrawal, ER stress</td>
              </tr>
              <tr>
                <td><strong>Activation Platform</strong></td>
                <td><strong>DISC</strong> (Death Receptor + FADD + Procaspase-8)</td>
                <td><strong>Apoptosome</strong> (Cytochrome c + Apaf-1 + dATP + Procaspase-9)</td>
              </tr>
              <tr>
                <td><strong>Key Regulatory Gate</strong></td>
                <td>c-FLIP inhibits Caspase-8; Bid links to mitochondria</td>
                <td><strong>MOMP</strong> controlled by BCL-2 family (Bax/Bak pores vs Bcl-2/Bcl-xL/Mcl-1)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section">
        <h3>2. Mitochondrial Outer Membrane Permeabilization (MOMP)</h3>
        <p>BH3-only sensors (Bid, Bim, PUMA, Bad) neutralize anti-apoptotic Bcl-2/Bcl-xL/Mcl-1 and/or directly activate pore-forming effectors <strong>Bax and Bak</strong>, which oligomerize in the outer mitochondrial membrane. MOMP releases <strong>cytochrome c</strong> (assembling the heptameric Apaf-1 apoptosome) and <strong>Smac/DIABLO</strong> (neutralizing XIAP, an inhibitor of Caspases-3/7/9). In cancer therapy, BH3-mimetics such as <strong>Venetoclax</strong> selectively inhibit Bcl-2.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> In Type II cells (such as hepatocytes), Fas-mediated apoptosis is blocked by Bcl-2 overexpression, even though Caspase-8 is activated at the DISC. Explain the cross-talk mechanism.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> In Type II cells, Caspase-8 levels at the DISC are insufficient to directly activate enough Caspase-3 (often due to high XIAP). Instead, Caspase-8 cleaves cytosolic <strong>Bid &rarr; tBid</strong>, which translocates to mitochondria to trigger Bax/Bak-mediated MOMP, cytochrome c/Smac release, and apoptosome amplification. Overexpressing Bcl-2 blocks tBid-induced MOMP and prevents apoptosis.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Singh, R., Letai, A., &amp; Sarosiek, K. (2019). Regulation of apoptosis in health and disease: the balancing act of BCL-2 family proteins. <em>Nature Reviews Molecular Cell Biology</em>, 20, 175–193.</li>
          <li>Taylor, R. C., Cullen, S. P., &amp; Martin, S. J. (2008). Apoptosis: controlled demolition at the cellular level. <em>Nature Reviews Molecular Cell Biology</em>, 9, 231–241.</li>
        </ul>
      </section>
    `
  },

  "biochem-ch1-protein-structure-ramachandran": {
    "id": "biochem-ch1-protein-structure-ramachandran",
    "subjectId": "biochemistry",
    "unitId": "biochem-u1",
    "chapterNumber": 1,
    "title": "Amino Acid Chemistry, Dihedral Angles & The Ramachandran Plot",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Calculate net charge and isoelectric point (pI) of ionizable amino acids and peptides using Henderson-Hasselbalch equilibria.",
      "Explain the partial double-bond character of the peptide bond (omega = 180 deg trans) and phi/psi torsion angles.",
      "Interpret allowed vs disallowed regions of the Ramachandran plot for alpha-helices, beta-sheets, Glycine, and Proline."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Peptide Bond Planarity &amp; Torsion Angles</h3>
        <p>Resonance delocalization between the carbonyl oxygen and amide nitrogen confers ~40% partial double-bond character to the C–N peptide bond (1.32 &Aring; vs 1.47 &Aring; single bond), locking the six backbone atoms in a rigid plane with \\(\\omega \\approx 180^\\circ\\) (<em>trans</em>; except ~6% of X-Pro bonds in <em>cis</em>, \\(\\omega \\approx 0^\\circ\\)). Polypeptide backbone conformation is therefore determined by two rotatable single bonds per residue: <strong>\\(\\phi\\) (phi, N–C\\(_\\alpha\\))</strong> and <strong>\\(\\psi\\) (psi, C\\(_\\alpha\\)–C)</strong>.</p>
      </section>

      <section class="sm-section">
        <h3>2. The Ramachandran Plot &amp; Secondary Structures</h3>
        <p>G. N. Ramachandran mapped sterically allowed \\((\\phi, \\psi)\\) pairs using hard-sphere van der Waals radii:</p>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Structure / Residue</th>
                <th>Typical \\((\\phi, \\psi)\\) Angles</th>
                <th>Structural Characteristics</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Right-handed \\(\\alpha\\)-helix</strong></td>
                <td>\\(\\phi \\approx -57^\\circ, \\psi \\approx -47^\\circ\\)</td>
                <td>3.6 residues/turn; 5.4 &Aring; pitch; H-bond \\(i \\to i+4\\) (13-atom ring)</td>
              </tr>
              <tr>
                <td><strong>Antiparallel \\(\\beta\\)-sheet</strong></td>
                <td>\\(\\phi \\approx -139^\\circ, \\psi \\approx +135^\\circ\\)</td>
                <td>Linear H-bonds (more stable); 3.47 &Aring;/residue</td>
              </tr>
              <tr>
                <td><strong>Parallel \\(\\beta\\)-sheet</strong></td>
                <td>\\(\\phi \\approx -119^\\circ, \\psi \\approx +113^\\circ\\)</td>
                <td>Angled H-bonds; 3.25 &Aring;/residue</td>
              </tr>
              <tr>
                <td><strong>Left-handed \\(\\alpha\\)-helix</strong></td>
                <td>\\(\\phi \\approx +57^\\circ, \\psi \\approx +47^\\circ\\)</td>
                <td>Sterically unfavorable for L-amino acids (populated mainly by Glycine)</td>
              </tr>
              <tr>
                <td><strong>Glycine vs Proline</strong></td>
                <td>Gly: broad allowed area; Pro: \\(\\phi \\approx -60^\\circ\\) locked</td>
                <td>Gly (H side chain) is maximally flexible; Pro's pyrrolidine ring restricts \\(\\phi\\) &amp; lacks amide H</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Anfinsen's Thermodynamic Hypothesis:</strong> Denaturation/renaturation of Ribonuclease A (8 Cys &rarr; 4 disulfides) with urea and \\(\\beta\\)-mercaptoethanol proved that the primary amino acid sequence contains all information necessary to fold into the native minimum-free-energy state.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE XL):</strong> Calculate the isoelectric point (pI) of Glutamate (\\(pK_{a1} = 2.19\\) for \\(\\alpha\\)-COOH, \\(pK_{aR} = 4.25\\) for \\(\\gamma\\)-COOH, \\(pK_{a2} = 9.67\\) for \\(\\alpha\\)-NH<sub>3</sub><sup>+</sup>).
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> For an acidic amino acid, the zwitterion (net charge 0) lies between the two carboxyl pK<sub>a</sub> values: \\(\\text{pI} = (2.19 + 4.25) / 2 = 3.22\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Nelson, D. L., &amp; Cox, M. M. (2021). <em>Lehninger Principles of Biochemistry</em> (8th ed.). Chapters 3 &amp; 4.</li>
          <li>Ramachandran, G. N., Ramakrishnan, C., &amp; Sasisekharan, V. (1963). Stereochemistry of polypeptide chain configurations. <em>Journal of Molecular Biology</em>, 7, 95–99.</li>
        </ul>
      </section>
    `
  },

  "biochem-ch3-catalytic-mechanisms": {
    "id": "biochem-ch3-catalytic-mechanisms",
    "subjectId": "biochemistry",
    "unitId": "biochem-u2",
    "chapterNumber": 3,
    "title": "Enzymatic Catalysis: Serine Proteases & Transition State Stabilization",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Explain transition-state stabilization (binding energy DeltaGb) and catalytic strategies (acid-base, covalent, metal-ion).",
      "Trace the chymotrypsin Ser195–His57–Asp102 catalytic triad, acyl-enzyme intermediate, and oxyanion hole.",
      "Distinguish S1 specificity pockets of chymotrypsin, trypsin, and elastase, and interpret burst-phase pre-steady-state kinetics."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Transition-State Theory &amp; Serine Protease Triad</h3>
        <p>Enzymes accelerate reactions by \\(10^6\\) to \\(10^{17}\\)-fold by using favorable non-covalent binding energy (\\(\\Delta G_B\\)) preferentially to stabilize the <strong>transition state (ES<sup>&ddagger;</sup>)</strong> rather than the ground state, lowering \\(\\Delta G^\\ddagger\\) without altering overall \\(\\Delta G^\\circ\\) or equilibrium.</p>
        <ol class="sm-step-list">
          <li><strong>Substrate Binding &amp; S1 Pocket:</strong> Chymotrypsin's deep hydrophobic S1 pocket binds aromatic side chains (Phe, Trp, Tyr); Trypsin has Asp189 at the bottom to bind Lys/Arg; Elastase has bulky Val/Thr occluding the pocket to prefer small Ala/Gly.</li>
          <li><strong>Nucleophilic Attack (Acylation):</strong> Asp102 positions and polarizes <strong>His57</strong>, which acts as a general base to deprotonate <strong>Ser195</strong>-OH. Ser195-O<sup>-</sup> attacks the peptide carbonyl, forming Tetrahedral Intermediate 1 stabilized by two backbone NH hydrogen bonds in the <strong>oxyanion hole</strong> (Gly193, Ser195).</li>
          <li><strong>Covalent Acyl-Enzyme &amp; Deacylation:</strong> His57 donates a proton to the leaving amine (first product released). Water then enters, is deprotonated by His57, attacks the acyl-enzyme ester via Tetrahedral Intermediate 2, and releases the carboxylic acid product.</li>
        </ol>
        <p><strong>Pre-Steady-State Burst Kinetics:</strong> Using <em>p</em>-nitrophenyl acetate, chymotrypsin exhibits a rapid initial stoichiometric burst of <em>p</em>-nitrophenolate (fast acylation, \\(k_2\\)) followed by a slower linear steady state limited by deacylation (\\(k_3\\)).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Site-directed mutagenesis of Asp102 &rarr; Asn in trypsin reduces \\(k_{\\text{cat}}\\) by \\(10^4\\)-fold while leaving \\(K_m\\) nearly unchanged. Explain why.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Asp102 is buried away from the substrate-binding S1 pocket (so ground-state substrate binding, reflected approximately by \\(K_m\\), is unaffected), but its negative charge is essential to orient His57's imidazole ring and raise its pK<sub>a</sub> so His57 can act as a general base to activate Ser195 during catalysis (\\(k_{\\text{cat}}\\)).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Fersht, A. (1999). <em>Structure and Mechanism in Protein Science</em>. W. H. Freeman.</li>
          <li>Hedstrom, L. (2002). Serine protease mechanism and specificity. <em>Chemical Reviews</em>, 102, 4501–4524.</li>
        </ul>
      </section>
    `
  },

  "biochem-ch4-glycolysis-energetics": {
    "id": "biochem-ch4-glycolysis-energetics",
    "subjectId": "biochemistry",
    "unitId": "biochem-u3",
    "chapterNumber": 4,
    "title": "Glycolysis: 10 Enzymatic Steps, Stoichiometry & Phosphofructokinase Control",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Trace all 10 reactions of the preparatory and payoff phases of glycolysis with enzymes, cofactors, and free-energy steps.",
      "Explain substrate-level phosphorylation by PGK and Pyruvate Kinase and NAD+ regeneration under anaerobic conditions.",
      "Analyze reciprocal allosteric regulation of PFK-1 vs FBPase-1 by Fructose-2,6-bisphosphate, ATP, AMP, and citrate."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Pathway Overview &amp; Energetics</h3>
        <p>Glycolysis converts 1 glucose (6C) into 2 pyruvate (3C) in the cytosol with net yield: <strong>2 ATP</strong> and <strong>2 NADH</strong> (\\(\\Delta G^{\\prime\\circ} \\approx -85\\text{ kJ/mol}\\)). Three strongly exergonic, irreversible steps serve as control points: <strong>Hexokinase/Glucokinase</strong> (Step 1), <strong>Phosphofructokinase-1 (PFK-1)</strong> (Step 3, committed step), and <strong>Pyruvate Kinase</strong> (Step 10).</p>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Enzyme</th>
                <th>Reaction / Mechanism</th>
                <th>Key Regulators</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Hexokinase I–III vs IV (Glucokinase)</strong></td>
                <td>Glucose + ATP &rarr; G6P + ADP</td>
                <td>HK I–III: low \\(K_m\\) (~0.1 mM), inhibited by G6P; Glucokinase (liver): high \\(K_m\\) (~10 mM), no G6P inhibition</td>
              </tr>
              <tr>
                <td><strong>PFK-1</strong></td>
                <td>F6P + ATP &rarr; F-1,6-BP + ADP</td>
                <td>Activated by <strong>F-2,6-BP</strong> &amp; AMP; inhibited by ATP &amp; citrate</td>
              </tr>
              <tr>
                <td><strong>GAPDH</strong></td>
                <td>GAP + NAD<sup>+</sup> + P<sub>i</sub> &rarr; 1,3-BPG + NADH</td>
                <td>Covalent Cys-thioester + acyl-phosphate (inhibited by iodoacetate; uncoupled by arsenate)</td>
              </tr>
              <tr>
                <td><strong>PGK &amp; Pyruvate Kinase</strong></td>
                <td>Substrate-level phosphorylation (1,3-BPG &rarr; 3PG; PEP &rarr; Pyruvate)</td>
                <td>PK activated feed-forward by F-1,6-BP; inhibited by ATP, Ala, and glucagon-PKA phosphorylation (liver)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Hormonal Control via F-2,6-BP:</strong> Insulin activates PFK-2 (raising F-2,6-BP, stimulating PFK-1 and glycolysis); Glucagon activates PKA &rarr; FBPase-2 domain (lowering F-2,6-BP, favoring gluconeogenesis).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Addition of arsenate (\\(\\text{AsO}_4^{3-}\\)) to a glycolyzing yeast extract allows glucose consumption and NADH formation to continue, but net ATP synthesis drops to zero. Explain the exact enzymatic step affected.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Arsenate mimics inorganic phosphate (P<sub>i</sub>) as a substrate for <strong>GAPDH</strong>, forming 1-arseno-3-phosphoglycerate, which spontaneously hydrolyzes to 3-phosphoglycerate without generating ATP at the Phosphoglycerate Kinase (PGK) step. Thus 2 ATP spent in the preparatory phase are only matched by 2 ATP from Pyruvate Kinase, yielding <strong>0 net ATP</strong>.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Nelson, D. L., &amp; Cox, M. M. (2021). <em>Lehninger Principles of Biochemistry</em> (8th ed.). Chapter 14: Glycolysis, Gluconeogenesis, and the Pentose Phosphate Pathway.</li>
        </ul>
      </section>
    `
  },

  "biochem-ch5-tca-cycle-pdh": {
    "id": "biochem-ch5-tca-cycle-pdh",
    "subjectId": "biochemistry",
    "unitId": "biochem-u3",
    "chapterNumber": 5,
    "title": "Pyruvate Dehydrogenase Multienzyme Complex & The TCA Cycle",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Trace the five-cofactor mechanism of the Pyruvate Dehydrogenase Complex (E1-TPP, E2-Lipoamide, E3-FAD/NAD+).",
      "Detail all 8 reactions of the Tricarboxylic Acid (TCA) cycle, stoichiometry per acetyl-CoA, and anaplerotic replenishment.",
      "Explain regulation of PDH (PDK/PDP) and TCA dehydrogenases by NADH, ATP, and Ca2+."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Pyruvate Dehydrogenase Complex (PDC)</h3>
        <p>Mitochondrial PDC links glycolysis to the TCA cycle via irreversible oxidative decarboxylation: \\(\\text{Pyruvate} + \\text{CoA-SH} + \\text{NAD}^+ \\to \\text{Acetyl-CoA} + \\text{CO}_2 + \\text{NADH} + \\text{H}^+\\). Three enzymes act sequentially using five cofactors: <strong>E1</strong> (Pyruvate dehydrogenase, uses <strong>TPP</strong> to decarboxylate pyruvate), <strong>E2</strong> (Dihydrolipoyl transacetylase, uses a swinging <strong>lipoamide</strong> arm to oxidize the hydroxyethyl group and transfer acetyl to <strong>CoA-SH</strong>), and <strong>E3</strong> (Dihydrolipoyl dehydrogenase, uses <strong>FAD</strong> and <strong>NAD<sup>+</sup></strong> to re-oxidize dihydrolipoamide). Arsenite and mercury poison E2 by chelating vicinal thiols on reduced lipoamide.</p>
      </section>

      <section class="sm-section">
        <h3>2. The 8-Step Citric Acid Cycle &amp; Anaplerosis</h3>
        <p>Each acetyl-CoA (2C) condensing with oxaloacetate (4C) yields <strong>3 NADH, 1 FADH<sub>2</sub>, 1 GTP (or ATP), and 2 CO<sub>2</sub></strong> (~10 ATP equivalents). Key regulated enzymes are <strong>Citrate Synthase</strong>, <strong>Isocitrate Dehydrogenase</strong> (activated by ADP/Ca<sup>2+</sup>, inhibited by ATP/NADH), and <strong>\\(\\alpha\\)-Ketoglutarate Dehydrogenase</strong> (homologous to PDC). <strong>Succinate Dehydrogenase</strong> (Complex II) is the sole membrane-bound TCA enzyme. When TCA intermediates are drawn off for biosynthesis (cataplerosis), <strong>Pyruvate Carboxylase</strong> (biotin-dependent, activated by acetyl-CoA) replenishes oxaloacetate (anaplerosis).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET Isotope Tracing):</strong> If [1-<sup>14</sup>C]-pyruvate is oxidized by PDC and the TCA cycle, at which step is the <sup>14</sup>C label released as <sup>14</sup>CO<sub>2</sub>? What if [2-<sup>14</sup>C]-pyruvate is used?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> C1 of pyruvate is released immediately as <sup>14</sup>CO<sub>2</sub> by the <strong>Pyruvate Dehydrogenase Complex (E1)</strong> before entering the TCA cycle. For [2-<sup>14</sup>C]-pyruvate, C2 becomes C1 (carbonyl) of acetyl-CoA; in turn 1 of the TCA cycle, both CO<sub>2</sub> molecules released come from oxaloacetate, so C1 of acetyl-CoA is retained in succinate/OAA and only released as <sup>14</sup>CO<sub>2</sub> during <strong>turn 2</strong> (at Isocitrate Dehydrogenase / \\(\\alpha\\)-KG Dehydrogenase).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Nelson, D. L., &amp; Cox, M. M. (2021). <em>Lehninger Principles of Biochemistry</em> (8th ed.). Chapter 16: The Citric Acid Cycle.</li>
        </ul>
      </section>
    `
  },

  "biochem-ch6-etc-atp-synthase": {
    "id": "biochem-ch6-etc-atp-synthase",
    "subjectId": "biochemistry",
    "unitId": "biochem-u4",
    "chapterNumber": 6,
    "title": "Electron Transport Chain, Q-Cycle & FoF1-ATP Synthase Rotary Catalysis",
    "readingTimeMin": 36,
    "learningObjectives": [
      "Calculate standard free energy change (DeltaG' = -nF DeltaE') across Complexes I-IV of the respiratory chain.",
      "Explain the Coenzyme Q (Q-cycle) electron bifurcation in Complex III and proton-pumping stoichiometry (10 H+ / NADH; 6 H+ / FADH2).",
      "Describe Boyer's binding-change mechanism (O, L, T states) of F1-ATPase driven by c-ring proton rotation in Fo."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Redox Thermodynamics &amp; Respiratory Complexes</h3>
        <p>Mitchell's <strong>Chemiosmotic Theory</strong> couples exergonic electron transfer (\\(\\Delta G^{\\prime\\circ} = -nF\\Delta E^{\\prime\\circ}\\)) to proton pumping across the inner mitochondrial membrane, establishing the proton-motive force (\\(\\Delta p = \\Delta\\Psi - 2.3\\frac{RT}{F}\\Delta\\text{pH}\\)).</p>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Complex</th>
                <th>Redox Pair &amp; Prosthetic Groups</th>
                <th>H<sup>+</sup> Pumped</th>
                <th>Classic Inhibitors</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Complex I (NADH-Q Oxidoreductase)</strong></td>
                <td>NADH &rarr; FMN &rarr; Fe-S &rarr; Q</td>
                <td>4 H<sup>+</sup> / 2 e<sup>-</sup></td>
                <td>Rotenone, Piericidin A, Amytal</td>
              </tr>
              <tr>
                <td><strong>Complex II (Succinate-Q Reductase)</strong></td>
                <td>Succinate &rarr; FAD &rarr; Fe-S &rarr; Q</td>
                <td>0 H<sup>+</sup></td>
                <td>Malonate, Carboxin</td>
              </tr>
              <tr>
                <td><strong>Complex III (Cytochrome bc<sub>1</sub>)</strong></td>
                <td>QH<sub>2</sub> &rarr; Rieske Fe-S / Cyt b<sub>L</sub>, b<sub>H</sub>, c<sub>1</sub> &rarr; Cyt c (<strong>Q-cycle</strong>)</td>
                <td>4 H<sup>+</sup> / 2 e<sup>-</sup></td>
                <td>Antimycin A (Q<sub>i</sub> site), Myxothiazol (Q<sub>o</sub> site)</td>
              </tr>
              <tr>
                <td><strong>Complex IV (Cytochrome c Oxidase)</strong></td>
                <td>Cyt c &rarr; Cu<sub>A</sub>, Heme a, a<sub>3</sub>–Cu<sub>B</sub> &rarr; O<sub>2</sub></td>
                <td>2 H<sup>+</sup> / 2 e<sup>-</sup></td>
                <td>Cyanide (CN<sup>-</sup>), Azide (N<sub>3</sub><sup>-</sup>), CO</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section">
        <h3>2. F<sub>o</sub>F<sub>1</sub>-ATP Synthase &amp; Uncouplers</h3>
        <p>Proton flow through the <strong>F<sub>o</sub></strong> <em>a</em>-subunit half-channels drives rotation of the <em>c</em>-ring and asymmetric central <strong>\\(\\gamma\\)-stalk</strong> inside the \\(\\alpha_3\\beta_3\\) hexamer of <strong>F<sub>1</sub></strong>, cycling each \\(\\beta\\)-subunit through <strong>Loose (L) &rarr; Tight (T, synthesizes ATP) &rarr; Open (O, releases ATP)</strong> states (Boyer's binding-change mechanism). Oligomycin blocks F<sub>o</sub>; protonophores (<strong>DNP</strong>, FCCP) and physiological <strong>UCP1 (thermogenin)</strong> dissipate \\(\\Delta p\\) as heat while accelerating O<sub>2</sub> consumption.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE XL):</strong> Calculate \\(\\Delta G^{\\prime\\circ}\\) for electron transfer from NADH (\\(E^{\\prime\\circ} = -0.32\\text{ V}\\)) to O<sub>2</sub> (\\(E^{\\prime\\circ} = +0.82\\text{ V}\\)) for 2 electrons. (Take \\(F = 96.5\\text{ kJ/V}\\cdot\\text{mol}\\)).
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> \\(\\Delta E^{\\prime\\circ} = +0.82 - (-0.32) = +1.14\\text{ V}\\).<br>
            \\(\\Delta G^{\\prime\\circ} = -nF\\Delta E^{\\prime\\circ} = -2 \\times 96.5 \\times 1.14 = -220.02\\text{ kJ/mol}\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Nicholls, D. G., &amp; Ferguson, S. J. (2013). <em>Bioenergetics</em> (4th ed.). Academic Press.</li>
          <li>Walker, J. E. (2013). The ATP synthase: the understood, the uncertain and the unknown. <em>Biochemical Society Transactions</em>, 41, 1–16.</li>
        </ul>
      </section>
    `
  }
  });
})();
