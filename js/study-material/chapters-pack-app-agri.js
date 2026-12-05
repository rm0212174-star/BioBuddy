/**
 * BioBuddy - MSc Biotechnology Study Material Pack:
 * Genetic Engineering, Industrial Biotechnology, Bioprocess Engineering,
 * Nanobiotechnology, Plant Biotechnology, Environmental Biotechnology
 * Strict compliance: Zero dollar signs in mathematical formatting.
 */
(function() {
  const root = typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this);
  root.BIOBUDDY_STUDY_MATERIAL_CHAPTERS = Object.assign(root.BIOBUDDY_STUDY_MATERIAL_CHAPTERS || {}, {
  "ge-ch2-cloning-vectors-expression": {
    "id": "ge-ch2-cloning-vectors-expression",
    "subjectId": "genetic-engineering",
    "unitId": "ge-u2",
    "chapterNumber": 2,
    "title": "Plasmid Vectors, pUC19 Blue-White Selection & pET Expression Systems",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Compare cloning vectors by insert capacity: Plasmids (~10 kb), Lambda (~23 kb), Cosmids (~45 kb), BACs (~300 kb), and YACs (~1 Mb).",
      "Explain alpha-complementation in pUC19 blue-white screening (LacZalpha + LacZomega + X-Gal + IPTG).",
      "Trace IPTG-inducible T7 RNA polymerase expression in pET vectors (BL21(DE3), lacI, pLysS) and His6/GST affinity tags."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Vector Capacities &amp; Blue–White Screening</h3>
        <p><strong>pUC19 \\(\\alpha\\)-Complementation:</strong> pUC19 carries a multiple cloning site (MCS) embedded inside the N-terminal <em>lacZ\\(\\alpha\\)</em> peptide. In host strains carrying <em>lacZ\\(\\Delta\\)M15</em> (encoding the C-terminal \\(\\omega\\)-fragment), non-recombinant plasmids restore functional tetrameric \\(\\beta\\)-galactosidase upon IPTG induction, cleaving colorless <strong>X-Gal</strong> into an insoluble <strong>blue</strong> indigo precipitate. Inserting foreign DNA disrupts <em>lacZ\\(\\alpha\\)</em>, yielding <strong>white</strong> recombinant colonies.</p>
        <p><strong>pET–BL21(DE3) Expression:</strong> Target genes cloned downstream of a phage <strong>T7 promoter</strong> are transformed into <em>E. coli</em> BL21(DE3), which carries a chromosomal \\(\\lambda\\)DE3 lysogen expressing <strong>T7 RNA polymerase</strong> under <em>lacUV5</em> control (and lacks Lon/OmpT proteases). Basal leaky expression of toxic proteins is suppressed using <strong>pLysS</strong> (expressing T7 lysozyme, a natural inhibitor of T7 RNAP) and 1% glucose (catabolite repression).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> During directional cloning into pUC19, a researcher obtains a few blue colonies that actually contain a 90 bp in-frame insert. Explain how a recombinant clone can still produce a blue colony.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> If a short insert (a multiple of 3 bp, e.g., 90 bp) lacks in-frame stop codons and preserves the reading frame of <em>lacZ\\(\\alpha\\)</em>, translation produces a functional \\(\\alpha\\)-peptide fusion that still complements \\(\\omega\\)-fragment to cleave X-Gal (false-negative blue colony).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Green, M. R., &amp; Sambrook, J. (2012). <em>Molecular Cloning: A Laboratory Manual</em> (4th ed.). Cold Spring Harbor Laboratory Press.</li>
        </ul>
      </section>
    `
  },

  "ge-ch3-libraries-gibson-assembly": {
    "id": "ge-ch3-libraries-gibson-assembly",
    "subjectId": "genetic-engineering",
    "unitId": "ge-u3",
    "chapterNumber": 3,
    "title": "cDNA Library Construction, Gateway Cloning & Isothermal Gibson Assembly",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Compare genomic libraries (introns/promoters, tissue-independent) vs cDNA libraries (mRNA-derived, intronless, tissue-specific).",
      "Calculate Clarke-Carbon library size N = ln(1 - P) / ln(1 - f) for 99% genome coverage.",
      "Explain seamless isothermal Gibson Assembly (5'-exonuclease, Phusion polymerase, Taq ligase) and Golden Gate (Type IIS BsaI) cloning."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Libraries &amp; Modern Seamless DNA Assembly</h3>
        <div class="sm-math-display">\\[ N = \\frac{\\ln(1 - P)}{\\ln(1 - f)}, \\qquad f = \\frac{I}{G} \\]</div>
        <p><strong>Gibson Assembly (50&deg;C, 1 h):</strong> Overlapping dsDNA fragments (20–40 bp homology) are joined scarlessly in one tube by three enzymes: (1) <strong>T5 exonuclease</strong> chews back 5' ends to expose 3' ssDNA overhangs; (2) complementary overhangs anneal and <strong>Phusion DNA polymerase</strong> fills gaps; (3) <strong>Taq DNA ligase</strong> seals nicks. <strong>Golden Gate Assembly</strong> uses Type IIS restriction enzymes (e.g., <em>BsaI</em>) that cut outside their recognition site, enabling scarless multi-part assembly in one pot.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE BT):</strong> Calculate the minimum number of clones required in a BAC library (average insert \\(I = 150\\text{ kb}\\)) to achieve 99% probability (\\(P = 0.99\\)) of representing a \\(3 \\times 10^9\\text{ bp}\\) mammalian genome. (Use \\(\\ln(0.01) = -4.605\\)).
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> \\(f = 1.5 \\times 10^5 / (3 \\times 10^9) = 5 \\times 10^{-5}\\).<br>
            \\(N = \\ln(0.01) / \\ln(1 - 5 \\times 10^{-5}) \\approx -4.605 / (-5 \\times 10^{-5}) \\approx 92{,}100\\) clones.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Gibson, D. G., et al. (2009). Enzymatic assembly of DNA molecules up to several hundred kilobases. <em>Nature Methods</em>, 6, 343–345.</li>
        </ul>
      </section>
    `
  },

  "ge-ch4-crispr-cas9-mechanisms": {
    "id": "ge-ch4-crispr-cas9-mechanisms",
    "subjectId": "genetic-engineering",
    "unitId": "ge-u4",
    "chapterNumber": 4,
    "title": "CRISPR-Cas9: SpCas9 Architecture, sgRNA Design & Base/Prime Editing",
    "readingTimeMin": 36,
    "learningObjectives": [
      "Trace adaptive bacterial CRISPR immunity (adaptation, crRNA biogenesis, interference) and PAM-dependent self/non-self discrimination.",
      "Explain SpCas9 HNH (cleaves target strand) and RuvC (cleaves non-target strand) blunt DSB 3 bp upstream of 5'-NGG-3' PAM.",
      "Compare NHEJ knockout, HDR knock-in, CRISPRi/a (dCas9), Cytosine/Adenine Base Editors, and Prime Editing (pegRNA + RT)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. SpCas9 Mechanism &amp; Next-Generation Editors</h3>
        <p><em>Streptococcus pyogenes</em> Cas9 (<strong>SpCas9</strong>) complexes with a chimeric <strong>sgRNA</strong> (crRNA + tracrRNA) and scans duplex DNA for the Protospacer Adjacent Motif (<strong>5'-NGG-3'</strong>). PAM recognition triggers local R-loop unwinding; 20-nt spacer complementarity activates two nuclease domains—<strong>HNH</strong> (cuts the target strand complementary to sgRNA) and <strong>RuvC</strong> (cuts the displaced non-target strand)—producing a blunt DSB 3 bp upstream of PAM.</p>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Platform</th>
                <th>Architecture</th>
                <th>Editing Outcome (DSB Required?)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>WT Cas9 + NHEJ / HDR</strong></td>
                <td>Active HNH + RuvC</td>
                <td>Indel knockouts (NHEJ) or templated knock-ins (HDR); requires DSB</td>
              </tr>
              <tr>
                <td><strong>Base Editors (CBE / ABE)</strong></td>
                <td>nCas9(D10A) + cytidine or adenosine deaminase + UGI</td>
                <td>C&bull;G &rarr; T&bull;A or A&bull;T &rarr; G&bull;C transitions without DSBs</td>
              </tr>
              <tr>
                <td><strong>Prime Editing (PE)</strong></td>
                <td>nCas9(H840A) + engineered M-MLV RT + <strong>pegRNA</strong></td>
                <td>All 12 point mutations, small insertions &amp; deletions without DSBs or donor DNA</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Why does an R-loop with a chromosomal <em>CRISPR array</em> locus not trigger self-cleavage by Cas9 inside bacteria?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> The chromosomal CRISPR array spacer is flanked by host direct-repeat DNA lacking the required <strong>PAM sequence (5'-NGG-3')</strong>. Without PAM recognition by Cas9's PAM-interacting domain, duplex melting and nuclease activation cannot initiate.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Doudna, J. A., &amp; Charpentier, E. (2014). The new frontier of genome engineering with CRISPR-Cas9. <em>Science</em>, 346(6213), 1258096.</li>
          <li>Anzalone, A. V., et al. (2019). Search-and-replace genome editing without double-strand breaks or donor DNA. <em>Nature</em>, 576, 149–157.</li>
        </ul>
      </section>
    `
  },

  "ibt-ch1-strain-improvement": {
    "id": "ibt-ch1-strain-improvement",
    "subjectId": "industrial-biotechnology",
    "unitId": "ibt-u1",
    "chapterNumber": 1,
    "title": "Strain Selection, Mutagenesis & Metabolic Pathway Deregulation",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Screen and isolate industrial producers using crowded-plate, indicator-dye, and auxanographic assays.",
      "Design rational metabolic deregulation strategies using antimetabolite analogs (AEC, alpha-methyl-Trp) to isolate feedback-resistant mutants.",
      "Explain auxotrophic strain engineering for lysine (Corynebacterium glutamicum) and penicillin overproduction."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Classical Mutagenesis &amp; Rational Metabolic Deregulation</h3>
        <p>Wild-type microbes tightly regulate primary/secondary metabolites via feedback inhibition and repression. Industrial strain improvement combines mutagenesis (UV, NTG, EMS) with rational selection:</p>
        <ul class="sm-step-list">
          <li><strong>Auxotrophic Deregulation:</strong> In branched pathways (e.g., <em>Corynebacterium glutamicum</em> aspartate family), homoserine auxotrophs (Hom<sup>-</sup>) cannot synthesize threonine, preventing concerted feedback inhibition of aspartokinase by Thr + Lys and boosting <strong>L-lysine</strong> titers &gt;100 g/L.</li>
          <li><strong>Analog-Resistant Mutants:</strong> Plating mutagenized cells on toxic amino acid analogs (e.g., <strong>S-(2-aminoethyl)-L-cysteine [AEC]</strong> for lysine; 5-methyltryptophan for Trp) selects mutants with feedback-insensitive regulatory enzymes that overproduce the natural amino acid to outcompete the analog.</li>
        </ul>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (GATE BT):</strong> How does a <em>homoserine</em>-auxotrophic mutant of <em>Corynebacterium glutamicum</em> overproduce L-lysine when fed limiting methionine and threonine?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Blocking homoserine dehydrogenase cuts off threonine and methionine synthesis. Feeding low, growth-limiting Thr/Met prevents intracellular Thr accumulation, relieving concerted Thr + Lys feedback inhibition on aspartokinase and channeling aspartate-semialdehyde flux exclusively toward L-lysine.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Stanbury, P. F., Whitaker, A., &amp; Hall, S. J. (2017). <em>Principles of Fermentation Technology</em> (3rd ed.). Butterworth-Heinemann.</li>
        </ul>
      </section>
    `
  },

  "ibt-ch2-media-sterilization-kinetics": {
    "id": "ibt-ch2-media-sterilization-kinetics",
    "subjectId": "industrial-biotechnology",
    "unitId": "ibt-u2",
    "chapterNumber": 2,
    "title": "Fermentation Media Design & Thermal Death Del Factor (Nabla) Kinetics",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Formulate industrial carbon/nitrogen sources (molasses, corn steep liquor), precursors (phenylacetic acid for Penicillin G), and antifoams.",
      "Derive first-order thermal death kinetics (ln(N0/N) = kd * t = Nabla), Arrhenius temperature dependence, and D/Z values.",
      "Compare batch sterilization vs continuous HTST sterilization (preserving heat-labile vitamins while achieving sterility)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Thermal Sterilization &amp; Del Factor (\\(\\nabla\\)) Mathematics</h3>
        <div class="sm-math-display">\\[ \\nabla = \\ln\\left(\\frac{N_0}{N}\\right) = k_d \\cdot t, \\qquad k_d = A e^{-E_a / (RT)} \\]</div>
        <p>Designing sterilization cycles balances spore inactivation (e.g., <em>Geobacillus stearothermophilus</em>, \\(E_a \\approx 280\\text{ kJ/mol}\\)) against nutrient degradation (vitamins/amino acids, \\(E_a \\approx 80\\text{–}120\\text{ kJ/mol}\\)). Because spore death has a much higher activation energy, <strong>Continuous High-Temperature Short-Time (HTST)</strong> sterilization (140&deg;C for seconds) achieves the target Del factor (e.g., \\(\\nabla = 30\\)) with far less nutrient destruction than slow batch autoclaving (121&deg;C).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE BT):</strong> A 10,000 L fermenter contains medium contaminated with \\(10^5\\text{ spores/mL}\\). To ensure contamination probability \\(N = 10^{-3}\\) spores in the entire vessel, calculate the required total Del factor \\(\\nabla\\). (Use \\(\\ln 10 = 2.303\\)).
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> Total volume \\(= 10^7\\text{ mL}\\), so \\(N_0 = 10^5 \\times 10^7 = 10^{12}\\) spores.<br>
            \\(\\nabla = \\ln(N_0 / N) = \\ln(10^{12} / 10^{-3}) = \\ln(10^{15}) = 15 \\times 2.303 = 34.55\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Doran, P. M. (2013). <em>Bioprocess Engineering Principles</em> (2nd ed.). Academic Press.</li>
        </ul>
      </section>
    `
  },

  "ibt-ch3-enzyme-immobilization": {
    "id": "ibt-ch3-enzyme-immobilization",
    "subjectId": "industrial-biotechnology",
    "unitId": "ibt-u3",
    "chapterNumber": 3,
    "title": "Enzyme Immobilization Techniques, CLEAs & Industrial Biocatalysis",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Compare adsorption, covalent binding, entrapment (Ca-alginate), membrane confinement, and Cross-Linked Enzyme Aggregates (CLEAs).",
      "Analyze external film and internal pore diffusion limitations (Thiele modulus & effectiveness factor eta) on apparent Km.",
      "Review industrial biocatalysts: glucose isomerase (HFCS), penicillin G acylase (6-APA), and lipases."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Immobilization Strategies &amp; Diffusion Effects</h3>
        <p>Immobilized enzymes enable catalyst reuse, continuous packed-bed operation, and simplified downstream separation. Methods span weak <strong>physical adsorption</strong> (reversible, minimal activity loss, prone to leaching), <strong>covalent coupling</strong> (glutaraldehyde/CNBr, high stability, risk of active-site distortion), <strong>gel entrapment</strong> (Ca-alginate/polyacrylamide, mass-transfer resistance for large substrates), and carrier-free <strong>CLEAs</strong> (precipitated enzyme crosslinked with glutaraldehyde for high volumetric activity). Internal diffusion resistance increases apparent \\(K_m^{\\text{app}}\\) and lowers the effectiveness factor \\(\\eta\\).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why is Ca-alginate entrapment well suited for immobilizing <em>glucose isomerase</em> (converting glucose &rarr; fructose) yet poorly suited for <em>proteases</em> hydrolyzing casein?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Glucose (180 Da) diffuses freely through the porous Ca-alginate matrix to reach entrapped enzyme, whereas macromolecular casein (~24 kDa) is sterically excluded by the gel pores and experiences severe internal diffusion limitation.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Sheldon, R. A., &amp; van Pelt, S. (2013). Enzyme immobilisation in biocatalysis: why, what and how. <em>Chemical Society Reviews</em>, 42, 6223–6235.</li>
        </ul>
      </section>
    `
  },

  "bpe-ch1-bioreactor-hydrodynamics-power": {
    "id": "bpe-ch1-bioreactor-hydrodynamics-power",
    "subjectId": "bioprocess-engineering",
    "unitId": "bpe-u1",
    "chapterNumber": 1,
    "title": "Bioreactor Geometrical Ratios, Impeller Power Number (Np) & Mixing Time",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Specify standard Rushton-turbine Stirred Tank Reactor (STR) geometric ratios (H/Dt, Di/Dt, baffle width).",
      "Calculate Impeller Reynolds Number (Rei), ungassed Power Number (P = Np * rho * N^3 * Di^5), and gassed power drop (Michel-Miller).",
      "Compare Rushton radial-flow turbines vs pitched-blade/marine axial-flow impellers for bacterial vs shear-sensitive mammalian cells."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. STR Geometry &amp; Impeller Power Correlations</h3>
        <p>Standard baffled Rushton-turbine bioreactors use liquid height-to-tank diameter \\(H / D_t \\approx 1\\text{–}3\\), impeller diameter \\(D_i / D_t \\approx 1/3\\), and 4 vertical baffles (\\(w = D_t / 10\\)) to prevent vortexing. Mixing hydrodynamics are governed by:</p>
        <div class="sm-math-display">\\[ Re_i = \\frac{\\rho N D_i^2}{\\mu}, \\qquad P = N_p \\rho N^3 D_i^5 \\]</div>
        <p>In fully turbulent flow (\\(Re_i > 10^4\\)), the Power Number \\(N_p\\) becomes constant (~5–6 for a 6-blade Rushton turbine; ~0.3–1.3 for axial marine propellers). Sparging gas forms trailing cavities behind blades, reducing gassed power \\(P_g\\) by 30–60%.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE BT):</strong> In the turbulent regime (constant \\(N_p\\)), if impeller rotational speed \\(N\\) is doubled while keeping diameter \\(D_i\\) constant, by what factor does ungassed power consumption \\(P\\) increase?
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> Since \\(P \\propto N^3\\), doubling \\(N\\) increases power consumption by \\(2^3 = 8\\)-fold.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Doran, P. M. (2013). <em>Bioprocess Engineering Principles</em> (2nd ed.). Chapter 8: Mixing.</li>
        </ul>
      </section>
    `
  },

  "bpe-ch3-scaleup-cell-disruption": {
    "id": "bpe-ch3-scaleup-cell-disruption",
    "subjectId": "bioprocess-engineering",
    "unitId": "bpe-u3",
    "chapterNumber": 3,
    "title": "Bioreactor Scale-Up Strategies & Mechanical Cell Disruption Kinetics",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Compare bioreactor scale-up criteria: constant P/V, constant kLa, constant impeller tip speed (pi * N * Di), and constant mixing time.",
      "Model intracellular protein release in high-pressure homogenizers (R = 1 - exp(-K * N * P^a)) and bead mills.",
      "Trace downstream purification cascades (harvest, disruption, precipitation, chromatography, ultrafiltration)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Bioreactor Scale-Up &amp; Downstream Cell Disruption</h3>
        <p>It is mathematically impossible to hold all dimensionless groups constant simultaneously during scale-up (e.g., from 2 L to 20,000 L). Aerobic microbial fermentations typically scale on <strong>constant \\(k_L a\\)</strong> or <strong>constant gassed power per unit volume (\\(P_g / V\\))</strong>, whereas shear-sensitive mammalian CHO cultures scale on <strong>constant impeller tip speed (\\(\\pi N D_i\\))</strong> to avoid hydrodynamic cell lysis.</p>
        <div class="sm-math-display">\\[ \\ln\\left(\\frac{R_m}{R_m - R}\\right) = K \\cdot N_{\\text{passes}} \\cdot P^\\alpha \\]</div>
        <p>In high-pressure Manton-Gaulin homogenizers, protein release \\(R\\) follows first-order kinetics with respect to number of passes \\(N_{\\text{passes}}\\) and operating pressure \\(P^\\alpha\\) (typically \\(\\alpha \\approx 2.0\\text{–}2.9\\) for yeast/bacteria).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> If a bioreactor is scaled up 1,000-fold in volume at constant \\(P/V\\) (with geometric similarity, \\(D_2 = 10 D_1\\)), what happens to impeller tip speed and mixing time?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Keeping \\(P/V \\propto N^3 D^2\\) constant when \\(D\\) increases 10&times; requires \\(N\\) to decrease by \\(10^{-2/3} \\approx 0.215\\). Tip speed (\\(\\pi N D\\)) increases by \\(10^{1/3} \\approx 2.15\\times\\) (higher shear), and mixing time (\\(\\propto 1/N\\)) increases ~4.6&times; (leading to pH/O<sub>2</sub> gradients at large scale).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Shuler, M. L., &amp; Kargi, F. (2017). <em>Bioprocess Engineering: Basic Concepts</em> (3rd ed.). Prentice Hall.</li>
        </ul>
      </section>
    `
  },

  "nano-ch1-nanomaterials-physics-synthesis": {
    "id": "nano-ch1-nanomaterials-physics-synthesis",
    "subjectId": "nanobiotechnology",
    "unitId": "nano-u1",
    "chapterNumber": 1,
    "title": "Nanoscale Physics: Quantum Confinement, LSPR & Gold Nanoparticle Synthesis",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Explain quantum confinement in semiconductor Quantum Dots (blue-shift of bandgap as radius < Bohr exciton radius).",
      "Describe Localized Surface Plasmon Resonance (LSPR) in gold/silver nanoparticles and colorimetric aggregation shifts.",
      "Compare top-down lithography vs bottom-up Turkevich citrate reduction and green biological nanoparticle synthesis."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Quantum Confinement, LSPR &amp; Turkevich Synthesis</h3>
        <p>At 1–100 nm, surface-area-to-volume ratio (\\(3/r\\)) surges and electronic states quantize. In <strong>Quantum Dots</strong> (e.g., CdSe/ZnS), shrinking crystal radius below the exciton Bohr radius widens the bandgap (blue-shifting fluorescence emission). In noble-metal nanoparticles (AuNPs, AgNPs), incident light drives coherent conduction-electron oscillations called <strong>Localized Surface Plasmon Resonance (LSPR)</strong> (~520 nm ruby-red peak for 15 nm spherical AuNPs; shifting to blue/purple upon aggregation).</p>
        <p><strong>Turkevich Method:</strong> Boiling HAuCl<sub>4</sub> is reduced by trisodium citrate, which acts simultaneously as reducing agent and electrostatic capping stabilizer.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> How do AuNP-based lateral-flow and colorimetric DNA hybridization assays visually detect target nucleic acids without fluorescence optics?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Dispersed ssDNA-capped AuNPs appear bright red (LSPR ~520 nm). Salt-induced or target-crosslinked aggregation brings AuNPs into close proximity, coupling their plasmon fields and shifting absorbance to &gt;600 nm (visible red &rarr; blue/purple color change).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Niemeyer, C. M., &amp; Mirkin, C. A. (2004). <em>Nanobiotechnology: Concepts, Applications and Perspectives</em>. Wiley-VCH.</li>
        </ul>
      </section>
    `
  },

  "nano-ch2-targeted-drug-delivery-epr": {
    "id": "nano-ch2-targeted-drug-delivery-epr",
    "subjectId": "nanobiotechnology",
    "unitId": "nano-u2",
    "chapterNumber": 2,
    "title": "Nanocarriers: Liposomes, The EPR Effect & Active Receptor Targeting",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Compare liposomes, polymeric PLGA nanoparticles, dendrimers, and solid lipid nanoparticles by payload and release kinetics.",
      "Explain passive tumor targeting via the Enhanced Permeability and Retention (EPR) effect and PEGylation stealth shielding.",
      "Contrast passive EPR accumulation with active ligand-receptor targeting (folate, transferrin, HER2-scFv)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Liposomes, Stealth PEGylation &amp; EPR Targeting</h3>
        <p><strong>Liposomes</strong> are spherical phospholipid bilayers encapsulating hydrophilic drugs in the aqueous core and lipophilic drugs in the bilayer (e.g., Doxil&reg; PEGylated liposomal doxorubicin). Coating nanocarriers with hydrophilic <strong>PEG</strong> creates a steric hydration brush that reduces opsonization and reticuloendothelial (MPS) clearance, prolonging blood circulation. Long-circulating 50–150 nm nanocarriers passively extravasate through leaky 200–800 nm fenestrations of angiogenic tumor vasculature and accumulate due to impaired lymphatic drainage (<strong>EPR Effect</strong>); conjugating antibodies/folate/RGD peptides adds active receptor-mediated endocytosis.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why does active receptor-targeted nanocarrier delivery still depend heavily on the passive EPR effect for solid tumors?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Targeting ligands (such as anti-HER2 or folate) only interact with tumor cells <em>after</em> the nanocarrier extravasates from blood vessels into the tumor interstitium—a step governed by circulation half-life and vascular permeability (EPR). Active targeting primarily enhances cellular internalization and retention rather than tumor extravasation.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Peer, D., et al. (2007). Nanocarriers as an emerging platform for cancer therapy. <em>Nature Nanotechnology</em>, 2, 751–760.</li>
        </ul>
      </section>
    `
  },

  "nano-ch3-nanobiosensors-nanotoxicology": {
    "id": "nano-ch3-nanobiosensors-nanotoxicology",
    "subjectId": "nanobiotechnology",
    "unitId": "nano-u3",
    "chapterNumber": 3,
    "title": "Plasmonic Nanobiosensors, Nanotoxicity Mechanisms & Regulatory Safety",
    "readingTimeMin": 28,
    "learningObjectives": [
      "Explain electrochemical (CNT/graphene glucose sensors) and optical (SPR, SERS) nanobiosensor transduction principles.",
      "Describe nanotoxicity mechanisms: ROS generation, protein corona formation, lysosomal destabilization, and membrane piercing.",
      "Evaluate characterization metrics (DLS hydrodynamic size, zeta potential, TEM) and regulatory safety testing."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Nanobiosensors &amp; Nanotoxicology</h3>
        <p><strong>Nanobiosensors</strong> couple biorecognition elements (enzymes, antibodies, aptamers) with nanoscale transducers: <strong>Surface Plasmon Resonance (SPR)</strong> measures label-free real-time binding kinetics (\\(k_{\\text{on}}, k_{\\text{off}}, K_D\\)) via refractive-index shifts on gold films; <strong>SERS</strong> enhances Raman scattering \\(10^6\\text{–}10^{10}\\)-fold on nanostructured Ag/Au hotspots; carbon-nanotube/graphene FETs detect picomolar charge changes.</p>
        <p><strong>Nanotoxicology:</strong> Upon entering biofluids, nanoparticles rapidly adsorb a <strong>protein corona</strong> that dictates biological identity. Cationic or high-aspect-ratio nanomaterials (e.g., needle-like CNTs) can induce <strong>ROS oxidative stress</strong>, frustrate macrophage phagocytosis, and cause NLRP3 inflammasome activation.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> What does a Zeta Potential of \\(+35\\text{ mV}\\) or \\(-35\\text{ mV}\\) indicate about a nanoparticle suspension compared to \\(-2\\text{ mV}\\)?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> High magnitude Zeta Potential (\\(|\\zeta| > 30\\text{ mV}\\)) indicates strong electrostatic repulsion between particles, conferring good colloidal stability against aggregation, whereas near-zero Zeta Potential (\\(-2\\text{ mV}\\)) predicts rapid flocculation/aggregation.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Nel, A., et al. (2006). Toxic potential of materials at the nanolevel. <em>Science</em>, 311, 622–627.</li>
        </ul>
      </section>
    `
  },

  "pbt-ch1-tissue-culture-organogenesis": {
    "id": "pbt-ch1-tissue-culture-organogenesis",
    "subjectId": "plant-biotechnology",
    "unitId": "pbt-u1",
    "chapterNumber": 1,
    "title": "Cellular Totipotency, Auxin-Cytokinin Ratio & Micropropagation Stages",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Explain Haberlandt's totipotency concept and Skoog-Miller auxin/cytokinin hormonal control of organogenesis vs somatic embryogenesis.",
      "Detail Murashige & Skoog (MS) basal medium composition and surface sterilization protocols.",
      "Trace Stages I-IV of clonal micropropagation and somaclonal variation / synthetic seed applications."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Totipotency &amp; Skoog–Miller Hormonal Morphogenesis</h3>
        <p>Differentiated plant somatic cells retain <strong>totipotency</strong>—the ability to dedifferentiate into unorganized <strong>callus</strong> and regenerate whole fertile plants. Skoog and Miller demonstrated that morphogenesis is governed by the molar ratio of <strong>auxin (IAA, NAA, 2,4-D)</strong> to <strong>cytokinin (BAP, kinetin, zeatin)</strong> on Murashige &amp; Skoog (MS) medium:</p>
        <ul class="sm-step-list">
          <li><strong>High Cytokinin / Low Auxin:</strong> Induces <strong>shoot organogenesis</strong> (caulogenesis).</li>
          <li><strong>High Auxin / Low Cytokinin:</strong> Induces <strong>root organogenesis</strong> (rhizogenesis).</li>
          <li><strong>Balanced Intermediate Ratio:</strong> Sustains unorganized <strong>callus</strong> proliferation; <strong>2,4-D</strong> specifically induces bipolar <strong>somatic embryogenesis</strong> (globular &rarr; heart &rarr; torpedo &rarr; cotyledonary stages).</li>
        </ul>
        <p><strong>Meristem-Tip Culture:</strong> Excising the 0.1–0.5 mm apical dome (which lacks vascular connections and outpaces viral movement) yields <strong>virus-free</strong> clonal planting material.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> How does <em>somatic embryogenesis</em> differ structurally from <em>shoot-root organogenesis</em> in plant tissue culture?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Somatic embryos are <strong>bipolar</strong> structures possessing both a shoot and root apical meristem simultaneously with a closed vascular system (no vascular connection to the mother callus), whereas organogenesis produces <strong>unipolar</strong> adventitious shoots or roots sequentially that remain connected to callus tissue.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Skoog, F., &amp; Miller, C. O. (1957). Chemical regulation of growth and organ formation in plant tissues cultured in vitro. <em>Symposia of the Society for Experimental Biology</em>, 11, 118–131.</li>
        </ul>
      </section>
    `
  },

  "pbt-ch3-transgenic-crops-bt-golden-rice": {
    "id": "pbt-ch3-transgenic-crops-bt-golden-rice",
    "subjectId": "plant-biotechnology",
    "unitId": "pbt-u3",
    "chapterNumber": 3,
    "title": "Commercial Transgenics: Bt Endotoxins, Herbicide Tolerance & Golden Rice Pathway",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Explain Bt Cry delta-endotoxin insecticidal mechanism (alkaline midgut solubilization, proteolytic activation, cadherin/APN receptor pore formation).",
      "Describe glyphosate herbicide tolerance (CP4-EPSPS) and glufosinate (bar/PAT) selectable markers.",
      "Trace metabolic engineering of the beta-carotene (Provitamin A) pathway in Golden Rice 2 (maize psy + Pantoea crtI)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Molecular Engineering of Commercial Transgenic Traits</h3>
        <p><strong>Bt Insect Resistance:</strong> <em>Bacillus thuringiensis</em> Cry1Ac/Cry2Ab protoxin crystals dissolve only in the <strong>alkaline lepidopteran midgut (pH &gt;9)</strong>, are proteolytically cleaved to active ~65 kDa toxin, bind midgut cadherin/aminopeptidase-N receptors, and oligomerize into lytic pores causing osmotic midgut lysis (harmless to humans whose acidic stomach lacks receptors).</p>
        <p><strong>Herbicide Tolerance:</strong> Glyphosate competitively inhibits plant chloroplast <strong>EPSPS</strong> (blocking aromatic amino acid synthesis); expressing <em>Agrobacterium</em> <strong>CP4-EPSPS</strong> (insensitive to glyphosate) confers Roundup Ready tolerance.</p>
        <p><strong>Golden Rice 2:</strong> Expressing endosperm-specific (glutelin promoter) maize <strong>phytoene synthase (<em>psy</em>)</strong> + bacterial <strong>phytoene desaturase (<em>crtI</em>)</strong> converts geranylgeranyl diphosphate (GGPP) into lycopene &rarr; <strong>\\(\\beta\\)-carotene</strong> (provitamin A).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Why was the bacterial <em>crtI</em> gene used in Golden Rice instead of expressing three separate plant desaturase/isomerase enzymes?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Bacterial <em>crtI</em> (from <em>Pantoea ananatis</em>) encodes a single phytoene desaturase capable of catalyzing all four desaturation steps from phytoene directly to <em>trans</em>-lycopene, replacing the multi-enzyme plant PDS/ZDS/CRTISO cascade and simplifying metabolic engineering.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Paine, J. A., et al. (2005). Improving the nutritional value of Golden Rice through increased pro-vitamin A content. <em>Nature Biotechnology</em>, 23, 482–487.</li>
        </ul>
      </section>
    `
  },

  "eb-ch1-wastewater-treatment-bod-uasb": {
    "id": "eb-ch1-wastewater-treatment-bod-uasb",
    "subjectId": "environmental-biotechnology",
    "unitId": "eb-u1",
    "chapterNumber": 1,
    "title": "Activated Sludge Kinetics, BOD/COD Calculations & Anaerobic UASB Digestion",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Compute 5-day Biochemical Oxygen Demand (BOD5) and ultimate BOD (L0) using first-order deoxygenation kinetics, and contrast with COD.",
      "Design aerobic Activated Sludge processes (MLSS, SVI, F/M ratio, SRT) and BNR nitrogen/phosphorus removal.",
      "Trace four-stage anaerobic digestion (hydrolysis, acidogenesis, acetogenesis, methanogenesis) in UASB reactors."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. BOD<sub>5</sub> Mathematics &amp; Aerobic vs Anaerobic Treatment</h3>
        <div class="sm-math-display">\\[ \\text{BOD}_5 = \\frac{(DO_i - DO_f) - (B_i - B_f)(1 - P)}{P}, \\qquad \\text{BOD}_t = L_0\\left(1 - e^{-k t}\\right) \\]</div>
        <p>In <strong>Activated Sludge</strong>, aerobic flocs oxidize organic carbon; maintaining optimal Sludge Retention Time (SRT) and Food-to-Microorganism ratio (F/M) prevents filamentous bulking. In high-strength industrial effluents, <strong>Upflow Anaerobic Sludge Blanket (UASB)</strong> reactors convert organics into <strong>biogas (CH<sub>4</sub> + CO<sub>2</sub>)</strong> via syntrophic hydrolysis &rarr; acidogenesis &rarr; acetogenesis &rarr; methanogenesis without costly aeration energy.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE XL/EY):</strong> In a standard 300 mL BOD bottle, 15 mL of wastewater is diluted to 300 mL (\\(P = 0.05\\)). Initial DO is 8.2 mg/L, and after 5 days at 20&deg;C, final DO is 3.2 mg/L (negligible blank depletion). Calculate BOD<sub>5</sub>.
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> \\(\\text{BOD}_5 = (8.2 - 3.2) / 0.05 = 5.0 / 0.05 = 100\\text{ mg/L}\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Metcalf &amp; Eddy / Tchobanoglous, G. (2014). <em>Wastewater Engineering: Treatment and Resource Recovery</em> (5th ed.). McGraw-Hill.</li>
        </ul>
      </section>
    `
  },

  "eb-ch2-bioremediation-xenobiotics": {
    "id": "eb-ch2-bioremediation-xenobiotics",
    "subjectId": "environmental-biotechnology",
    "unitId": "eb-u2",
    "chapterNumber": 2,
    "title": "Bioremediation Strategies, PAH Ring-Hydroxylating Dioxygenases & Biosurfactants",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Compare in situ (bioventing, biosparging, biostimulation, bioaugmentation) vs ex situ (landfarming, biopiles, slurry reactors) bioremediation.",
      "Explain aerobic aromatic ring activation via Rieske non-heme iron dioxygenases (ortho vs meta catechol cleavage).",
      "Describe anaerobic reductive dechlorination (organohalide respiration) of PCBs/PCE and rhamnolipid biosurfactant emulsification."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Xenobiotic Degradation &amp; Bioremediation Engineering</h3>
        <p>Hydrophobic Polycyclic Aromatic Hydrocarbons (PAHs) and petroleum alkanes resist degradation due to low aqueous solubility and stable aromatic resonance. Microorganisms overcome this using amphipathic <strong>biosurfactants</strong> (e.g., <em>Pseudomonas</em> rhamnolipids, <em>Bacillus</em> surfactin) to increase micellar bioavailability, followed by <strong>ring-hydroxylating dioxygenases</strong> that incorporate both atoms of O<sub>2</sub> to form <em>cis</em>-dihydrodiols &rarr; catechol, which undergoes <strong>ortho</strong> (intradiol) or <strong>meta</strong> (extradiol) cleavage into TCA intermediates. Highly chlorinated solvents (PCE/TCE) require anaerobic <strong>reductive dechlorination</strong> by <em>Dehalococcoides</em> before aerobic mineralization.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Distinguish <strong>biostimulation</strong> from <strong>bioaugmentation</strong> during an oil-spill remediation campaign.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> <strong>Biostimulation</strong> adds limiting nutrients (N, P) or electron acceptors (O<sub>2</sub>) to accelerate indigenous hydrocarbon-degrading microbes; <strong>bioaugmentation</strong> inoculates exogenous specialized microbial consortia (e.g., <em>Pseudomonas</em>/<em>Alcanivorax</em>) when native degraders are absent or too slow.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Rittmann, B. E., &amp; McCarty, P. L. (2020). <em>Environmental Biotechnology: Principles and Applications</em> (2nd ed.). McGraw-Hill.</li>
        </ul>
      </section>
    `
  },

  "eb-ch3-phytoremediation-bioleaching": {
    "id": "eb-ch3-phytoremediation-bioleaching",
    "subjectId": "environmental-biotechnology",
    "unitId": "eb-u3",
    "chapterNumber": 3,
    "title": "Heavy Metal Hyperaccumulation, Phytochelatins & Microbial Bioleaching",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Classify phytoremediation mechanisms: phytoextraction, phytostabilization, phytodegradation, phytovolatilization, and rhizofiltration.",
      "Explain heavy-metal detoxification via glutathione-derived Phytochelatins (PCs) and vacuolar HMA3/ABC sequestration.",
      "Trace direct vs indirect ferric-iron bioleaching of copper/gold sulfide ores by Acidithiobacillus ferrooxidans."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Phytoremediation &amp; Biohydrometallurgy</h3>
        <p><strong>Phytoremediation:</strong> Hyperaccumulators (e.g., <em>Pteris vittata</em> for As; <em>Noccaea caerulescens</em> for Cd/Zn) translocate metals to harvestable shoots (<strong>phytoextraction</strong>) by chelating cytosolic Cd<sup>2+</sup>/As<sup>3+</sup> with cysteine-rich <strong>phytochelatins</strong> (synthesized from glutathione by phytochelatin synthase) and sequestering complexes into vacuoles.</p>
        <p><strong>Microbial Bioleaching:</strong> Chemolithoautotrophic acidophiles (<em>Acidithiobacillus ferrooxidans</em>, pH 1.5–2.5) oxidize Fe<sup>2+</sup> &rarr; Fe<sup>3+</sup> and reduced sulfur to H<sub>2</sub>SO<sub>4</sub>; regenerated Fe<sup>3+</sup> chemically oxidizes insoluble metal sulfides (e.g., CuFeS<sub>2</sub> chalcopyrite) into soluble Cu<sup>2+</sup> for copper and gold recovery.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why is the <em>indirect</em> mechanism (via Fe<sup>3+</sup> regeneration) considered dominant in <em>Acidithiobacillus ferrooxidans</em> bioleaching of sulfide ores?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> <em>A. ferrooxidans</em> continuously re-oxidizes Fe<sup>2+</sup> to Fe<sup>3+</sup> using O<sub>2</sub> at low pH; the resulting Fe<sup>3+</sup> ion acts as a powerful chemical oxidant that attacks sulfide minerals in solution/EPS biofilms, liberating Cu<sup>2+</sup> and regenerating Fe<sup>2+</sup> in a self-sustaining catalytic cycle.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Salt, D. E., Smith, R. D., &amp; Raskin, I. (1998). Phytoremediation. <em>Annual Review of Plant Physiology and Plant Molecular Biology</em>, 49, 643–668.</li>
        </ul>
      </section>
    `
  }
  });
})();
