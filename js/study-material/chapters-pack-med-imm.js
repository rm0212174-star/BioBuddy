/**
 * BioBuddy - MSc Biotechnology Study Material Pack:
 * Immunology, Animal Biotechnology, Medical Biotechnology, Pharmaceutical Biotechnology
 * Strict compliance: Zero dollar signs in mathematical formatting.
 */
(function() {
  const root = typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this);
  root.BIOBUDDY_STUDY_MATERIAL_CHAPTERS = Object.assign(root.BIOBUDDY_STUDY_MATERIAL_CHAPTERS || {}, {
  "imm-ch1-tlr-complement-cascade": {
    "id": "imm-ch1-tlr-complement-cascade",
    "subjectId": "immunology",
    "unitId": "imm-u1",
    "chapterNumber": 1,
    "title": "Pattern Recognition Receptors (TLRs) & The Three Complement Cascades",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Classify Toll-like Receptors (TLRs) by cellular localization (surface vs endosomal), PAMP ligands, and MyD88 vs TRIF adaptors.",
      "Trace Classical (C1qrs), Lectin (MBL-MASP), and Alternative (C3bBb) complement pathways to C3/C5 convertases and MAC (C5b-9).",
      "Explain complement regulatory proteins (Factor H, DAF/CD55, CD59) preventing host self-lysis."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Toll-Like Receptors &amp; Innate Signaling</h3>
        <p>Innate immune cells detect conserved Pathogen-Associated Molecular Patterns (PAMPs) via germline-encoded PRRs. Surface TLRs recognize microbial envelope components (<strong>TLR4</strong>: LPS via MD-2; <strong>TLR2/1 &amp; TLR2/6</strong>: lipopeptides; <strong>TLR5</strong>: flagellin), whereas endosomal TLRs sense nucleic acids (<strong>TLR3</strong>: dsRNA; <strong>TLR7/8</strong>: ssRNA; <strong>TLR9</strong>: unmethylated CpG DNA). All TLRs except TLR3 signal through <strong>MyD88</strong> &rarr; IRAK4/1 &rarr; TRAF6 &rarr; <strong>NF-\\(\\kappa\\)B</strong> (pro-inflammatory cytokines); TLR3 (and endocytosed TLR4) signals via <strong>TRIF</strong> &rarr; TBK1 &rarr; <strong>IRF3</strong> (Type I interferons).</p>
      </section>

      <section class="sm-section">
        <h3>2. The Three Complement Activation Pathways</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Pathway</th>
                <th>Initiator</th>
                <th>C3 Convertase</th>
                <th>C5 Convertase</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Classical</strong></td>
                <td>C1q binds IgM or IgG1/3 Fc on antigen</td>
                <td>C4b2a (C4b2b)</td>
                <td>C4b2a3b</td>
              </tr>
              <tr>
                <td><strong>Lectin</strong></td>
                <td>MBL / Ficolins bind microbial mannose + MASP-1/2</td>
                <td>C4b2a</td>
                <td>C4b2a3b</td>
              </tr>
              <tr>
                <td><strong>Alternative</strong></td>
                <td>Spontaneous C3 tick-over + Factor B/D on pathogen</td>
                <td>C3bBb (stabilized by Properdin)</td>
                <td>C3bBb3b</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>All three pathways converge on C3 cleavage (<strong>C3b</strong> opsonization; <strong>C3a/C5a</strong> anaphylatoxins) and C5b-9 <strong>Membrane Attack Complex (MAC)</strong> pore formation. Host cells are shielded by <strong>DAF (CD55)</strong>, <strong>Factor H/I</strong>, and <strong>CD59 (protectin)</strong>.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Paroxysmal Nocturnal Hemoglobinuria (PNH) results from somatic mutation of <em>PIGA</em>, preventing GPI-anchor synthesis. Why do PNH erythrocytes undergo spontaneous complement-mediated lysis?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Both <strong>DAF (CD55)</strong> (which accelerates decay of C3/C5 convertases) and <strong>CD59</strong> (which blocks C9 polymerization into the MAC) are GPI-anchored membrane proteins. Without GPI anchors, erythrocytes lack surface CD55/CD59 and are lysed by spontaneous alternative-pathway complement activation.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Murphy, K., &amp; Weaver, C. (2022). <em>Janeway's Immunobiology</em> (10th ed.). W. W. Norton.</li>
        </ul>
      </section>
    `
  },

  "imm-ch3-mhc-antigen-presentation": {
    "id": "imm-ch3-mhc-antigen-presentation",
    "subjectId": "immunology",
    "unitId": "imm-u3",
    "chapterNumber": 3,
    "title": "MHC Restriction: Endogenous TAP Pathway vs Exogenous Invariant Chain Processing",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Compare MHC Class I (alpha1-3 + beta2-microglobulin; 8-10 aa; CD8+ T cells) vs MHC Class II (alpha1-2 + beta1-2; 13-25 aa; CD4+ T cells).",
      "Trace endogenous proteasomal/TAP/tapasin loading vs exogenous endolysosomal CLIP/HLA-DM loading.",
      "Explain cross-presentation by cDC1 dendritic cells in antiviral and antitumor immunity."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Class I vs Class II Antigen Processing</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>MHC Class I</th>
                <th>MHC Class II</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Tissue Distribution</strong></td>
                <td>All nucleated cells + platelets</td>
                <td>Professional APCs (DCs, macrophages, B cells)</td>
              </tr>
              <tr>
                <td><strong>Antigen Source &amp; Protease</strong></td>
                <td>Endogenous/viral cytosolic proteins &rarr; <strong>Immunoproteasome</strong></td>
                <td>Exogenous endocytosed proteins &rarr; Acid endolysosomal <strong>Cathepsins</strong></td>
              </tr>
              <tr>
                <td><strong>ER Loading &amp; Chaperones</strong></td>
                <td><strong>TAP1/TAP2</strong> pumps peptides into ER; <strong>Tapasin</strong>/calreticulin/ERp57 peptide-loading complex</td>
                <td><strong>Invariant chain (Ii/CD74)</strong> blocks groove in ER &rarr; cleaved to <strong>CLIP</strong> &rarr; swapped for peptide by <strong>HLA-DM</strong></td>
              </tr>
              <tr>
                <td><strong>T-Cell Coreceptor</strong></td>
                <td>CD8<sup>+</sup> cytotoxic T lymphocytes</td>
                <td>CD4<sup>+</sup> helper T cells</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Cross-Presentation:</strong> Specialized CD8\\(\\alpha\\)<sup>+</sup> / XCR1<sup>+</sup> cDC1 dendritic cells divert internalized exogenous tumor/viral antigens from phagosomes into the cytosolic/TAP MHC-I pathway to prime naive CD8<sup>+</sup> CTLs.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Why does Bare Lymphocyte Syndrome Type I (defective <em>TAP1</em> or <em>TAP2</em>) cause near-complete loss of cell-surface MHC Class I molecules, whereas MHC Class II surface expression remains normal?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Empty MHC Class I heterodimers are unstable in the ER and fail quality-control export unless loaded with 8–10 aa peptides imported from the cytosol via TAP1/TAP2. In contrast, MHC Class II is stabilized in the ER by the Invariant chain (Ii) and acquires peptides independently of TAP in endolysosomes.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Rock, K. L., Reits, E., &amp; Neefjes, J. (2016). Present yourself! By MHC class I and MHC class II molecules. <em>Trends in Immunology</em>, 37, 724–737.</li>
        </ul>
      </section>
    `
  },

  "imm-ch4-hypersensitivity-car-t": {
    "id": "imm-ch4-hypersensitivity-car-t",
    "subjectId": "immunology",
    "unitId": "imm-u4",
    "chapterNumber": 4,
    "title": "Hypersensitivity Classification & CAR-T Cell Engineering in Oncology",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Classify Gell and Coombs Hypersensitivity Types I-IV by immune mediators, kinetics, and clinical examples.",
      "Explain central vs peripheral tolerance (AIRE in thymic medulla, FoxP3+ Treg, CTLA-4/PD-1 checkpoints).",
      "Detail Chimeric Antigen Receptor (CAR-T) structural generations (scFv + hinge/TM + CD28/4-1BB + CD3zeta) and CRS management."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Gell &amp; Coombs Hypersensitivity Types</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Mediator</th>
                <th>Mechanism &amp; Clinical Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Type I (Immediate)</strong></td>
                <td>IgE + Fc\\(\\epsilon\\)RI on Mast cells/Basophils</td>
                <td>Crosslinking triggers histamine/leukotriene degranulation (anaphylaxis, allergic asthma)</td>
              </tr>
              <tr>
                <td><strong>Type II (Cytotoxic)</strong></td>
                <td>IgG / IgM against cell-surface/matrix Ag</td>
                <td>Complement/ADCC lysis or receptor modulation (hemolytic transfusion reaction, Myasthenia gravis)</td>
              </tr>
              <tr>
                <td><strong>Type III (Immune Complex)</strong></td>
                <td>Soluble Ag–IgG complexes</td>
                <td>Vascular deposition &rarr; C3a/C5a neutrophil inflammation (Arthus reaction, SLE nephritis)</td>
              </tr>
              <tr>
                <td><strong>Type IV (Delayed-Type)</strong></td>
                <td>CD4<sup>+</sup> Th1 / CD8<sup>+</sup> CTLs (antibody-independent)</td>
                <td>48–72 h cytokine/macrophage response (Tuberculin Mantoux test, contact dermatitis)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section">
        <h3>2. CAR-T Cell Engineering &amp; Checkpoint Blockade</h3>
        <p><strong>CAR-T Architecture:</strong> Second-generation FDA-approved CARs (e.g., anti-CD19 tisagenlecleucel/axicabtagene) fuse an extracellular <strong>scFv</strong> (recognizing surface tumor antigen independent of MHC!) to a transmembrane domain, a costimulatory domain (<strong>CD28</strong> for rapid effector burst or <strong>4-1BB</strong> for memory persistence), and <strong>CD3\\(\\zeta\\)</strong> ITAM signaling motifs. Major toxicities include <strong>Cytokine Release Syndrome (CRS)</strong> (treated with anti-IL-6R <em>tocilizumab</em>) and ICANS neurotoxicity.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why can CAR-T cells eradicate tumor cells that have downregulated MHC Class I expression to evade endogenous CD8<sup>+</sup> T cells?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Unlike native \\(\\alpha\\beta\\) TCRs, a CAR's extracellular domain is an antibody-derived <strong>scFv</strong> that binds intact native cell-surface antigens (e.g., CD19, BCMA) directly, completely independent of MHC processing or presentation.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>June, C. H., et al. (2018). CAR T cell immunotherapy for human cancer. <em>Science</em>, 359, 1361–1365.</li>
        </ul>
      </section>
    `
  },

  "ab-ch1-mammalian-cell-culture": {
    "id": "ab-ch1-mammalian-cell-culture",
    "subjectId": "animal-biotechnology",
    "unitId": "ab-u1",
    "chapterNumber": 1,
    "title": "Mammalian Cell Culture: Media Chemistry, Bicarbonate Buffering & Cryopreservation",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Formulate basal media (DMEM, RPMI-1640) components, CO2-bicarbonate buffering (5% CO2 / pH 7.4), and serum-free chemically defined media.",
      "Compare anchorage-dependent (HeLa, Vero, HEK293) vs suspension-adapted (CHO, hybridoma) culture systems.",
      "Explain slow-rate cryopreservation (-1 deg C/min in 10% DMSO) and Mycoplasma contamination detection."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Media Formulation &amp; CO<sub>2</sub>–Bicarbonate Buffering</h3>
        <p>Mammalian cultures require physiological pH 7.2–7.4, osmolality (280–320 mOsm/kg), and 37&deg;C. Standard media (DMEM, RPMI-1640) use a <strong>NaHCO<sub>3</sub> / 5–10% CO<sub>2</sub></strong> equilibrium buffer (phenol red indicates acidic yellow shift upon overgrowth or bacterial contamination). Because animal serum (10% FBS) introduces batch variability and viral/prion risk, biopharmaceutical production uses <strong>chemically defined serum-free media</strong> supplemented with recombinant insulin, transferrin, selenium (ITS), and Pluronic F-68 shear protectant.</p>
        <p><strong>Cryopreservation:</strong> Cells harvested in log phase are suspended in <strong>10% DMSO</strong> (colligative cryoprotectant preventing lethal intracellular ice crystals) and cooled at <strong>-1&deg;C/min</strong> in an isopropanol/controlled-rate freezer before liquid nitrogen storage (-196&deg;C); thawing must be rapid (37&deg;C water bath) to prevent recrystallization and DMSO toxicity.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why must mammalian cells be frozen slowly (-1&deg;C/min) yet thawed rapidly (37&deg;C)?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Slow cooling allows controlled osmotic efflux of water so ice forms extracellularly rather than tearing intracellular organelles. Rapid thawing passes quickly through the dangerous -50&deg;C to 0&deg;C recrystallization zone and limits prolonged exposure to concentrated DMSO at room temperature.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Freshney, R. I. (2016). <em>Culture of Animal Cells: A Manual of Basic Technique and Specialized Applications</em> (7th ed.). Wiley-Blackwell.</li>
        </ul>
      </section>
    `
  },

  "ab-ch2-hybridoma-hat-selection": {
    "id": "ab-ch2-hybridoma-hat-selection",
    "subjectId": "animal-biotechnology",
    "unitId": "ab-u2",
    "chapterNumber": 2,
    "title": "Hybridoma Technology: PEG Fusion, HAT Salvage Pathway Selection & mAb Purification",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Trace Kohler and Milstein's hybridoma workflow: immunization, PEG/electrofusion of B-cells with HGPRT- myeloma cells, and limiting-dilution cloning.",
      "Explain the biochemical rationale of HAT (Hypoxanthine, Aminopterin, Thymidine) selection.",
      "Compare murine, chimeric (-ximab), humanized (-zumab), and fully human (-umab via phage display/transgenic mice) mAbs."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. HAT Selection Biochemistry</h3>
        <p>Polyethylene glycol (PEG) fuses antigen-primed mortal splenic B cells (<strong>HGPRT<sup>+</sup>, TK<sup>+</sup></strong>) with immortal myeloma cells engineered to lack <strong>HGPRT<sup>-</sup></strong> (cannot synthesize purines via salvage pathway). Cells are plated in <strong>HAT medium</strong>:</p>
        <ol class="sm-step-list">
          <li><strong>Aminopterin:</strong> Inhibits dihydrofolate reductase (DHFR), completely blocking <em>de novo</em> purine and dTMP synthesis in all cells.</li>
          <li><strong>Unfused Myeloma Cells (HGPRT<sup>-</sup>):</strong> Cannot use Hypoxanthine via salvage &rarr; <strong>die</strong>.</li>
          <li><strong>Unfused Splenic B Cells:</strong> Survive briefly via salvage but are mortal &rarr; <strong>die</strong> within 1–2 weeks.</li>
          <li><strong>Hybridomas (B cell &times; Myeloma):</strong> Inherit immortality from myeloma + functional <strong>HGPRT &amp; TK</strong> from B cell to convert Hypoxanthine/Thymidine into nucleotides &rarr; <strong>survive and proliferate</strong>.</li>
        </ol>
        <p>Antibody-secreting clones are isolated by limiting dilution + ELISA, and purified by <strong>Protein A/G affinity chromatography</strong>.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> How are <code>HGPRT<sup>-</sup></code> mutant myeloma cells routinely selected prior to hybridoma fusion?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> By growing myeloma cells in medium containing the toxic purine analog <strong>8-azaguanine</strong> or <strong>6-thioguanine</strong>. Wild-type HGPRT<sup>+</sup> cells incorporate the analog into lethal nucleotides and die, whereas spontaneous HGPRT<sup>-</sup> mutants survive.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>K&ouml;hler, G., &amp; Milstein, C. (1975). Continuous cultures of fused cells secreting antibody of predefined specificity. <em>Nature</em>, 256, 495–497.</li>
        </ul>
      </section>
    `
  },

  "ab-ch3-stem-cells-scnt-cloning": {
    "id": "ab-ch3-stem-cells-scnt-cloning",
    "subjectId": "animal-biotechnology",
    "unitId": "ab-u3",
    "chapterNumber": 3,
    "title": "Pluripotent Stem Cells (iPSCs), Reprogramming Factors & SCNT Cloning",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Classify totipotent, pluripotent (ESCs/iPSCs), multipotent (HSCs/MSCs), and unipotent stem cells.",
      "Explain Yamanaka's OSKM reprogramming factors (Oct4, Sox2, Klf4, c-Myc) and pluripotency circuitry (Nanog).",
      "Trace Somatic Cell Nuclear Transfer (SCNT) vs therapeutic cloning and organoid disease modeling."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Pluripotency &amp; Yamanaka iPSC Reprogramming</h3>
        <p>Embryonic Stem Cells (ESCs) derived from the blastocyst inner cell mass (ICM) maintain self-renewal and pluripotency through a core transcriptional triad: <strong>Oct4, Sox2, and Nanog</strong>. In 2006, Shinya Yamanaka demonstrated that introducing four transcription factors—<strong>Oct4, Sox2, Klf4, and c-Myc (OSKM)</strong>—reprograms terminally differentiated somatic fibroblasts into <strong>induced Pluripotent Stem Cells (iPSCs)</strong> capable of generating all three germ layers (ectoderm, mesoderm, endoderm) and germline chimeras.</p>
        <p><strong>Somatic Cell Nuclear Transfer (SCNT):</strong> A quiescent (G0) somatic nucleus is transferred into an enucleated MII oocyte; oocyte cytoplasmic factors erase somatic epigenetic marks and reprogram the genome to totipotency (Dolly the sheep; therapeutic patient-specific ESC derivation).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why have modern clinical iPSC protocols replaced integrating retroviruses and c-Myc with non-integrating Sendai virus/episomal vectors and L-Myc/Glis1?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Integrating retroviruses risk insertional mutagenesis (activating host oncogenes), and reactivation of the proto-oncogene <em>c-Myc</em> causes teratomas/tumors in chimeric or transplanted tissues. Non-integrating vectors leave a footprint-free genome.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Takahashi, K., &amp; Yamanaka, S. (2006). Induction of pluripotent stem cells from mouse embryonic and adult fibroblast cultures by defined factors. <em>Cell</em>, 126, 663–676.</li>
        </ul>
      </section>
    `
  },

  "med-ch1-molecular-diagnostics-pcr-elisa": {
    "id": "med-ch1-molecular-diagnostics-pcr-elisa",
    "subjectId": "medical-biotechnology",
    "unitId": "med-u1",
    "chapterNumber": 1,
    "title": "TaqMan Real-Time qPCR Diagnostics & Sandwich ELISA Platforms",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Explain TaqMan 5'-nuclease FRET probe chemistry vs Molecular Beacons and RT-LAMP isothermal point-of-care assays.",
      "Compare Direct, Indirect, Sandwich, and Competitive ELISA formats with HRP/ALP substrate kinetics.",
      "Calculate diagnostic Sensitivity, Specificity, Positive Predictive Value (PPV), and ROC-AUC."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. TaqMan RT-qPCR &amp; Sandwich ELISA</h3>
        <p><strong>TaqMan Probe Mechanism:</strong> An internal target-specific oligonucleotide carries a 5' fluorophore reporter (FAM) and 3' quencher (TAMRA/BHQ) undergoing FRET quenching when intact. During PCR extension, <em>Taq</em> polymerase's <strong>5'&rarr;3' exonuclease activity</strong> cleaves the hybridized probe, liberating the fluorophore so fluorescence increases proportionally to amplicon copy number.</p>
        <p><strong>Sandwich ELISA:</strong> A capture antibody immobilized on a 96-well plate binds multivalent antigen; an enzyme-linked detection antibody (HRP + TMB substrate &rarr; 450 nm) forms an antibody–antigen–antibody sandwich, achieving high specificity and pg/mL sensitivity.</p>
        <div class="sm-math-display">\\[ \\text{Sensitivity} = \\frac{TP}{TP + FN}, \\qquad \\text{Specificity} = \\frac{TN}{TN + FP} \\]</div>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why is a <strong>Sandwich ELISA</strong> unsuitable for detecting tiny monovalent haptens (e.g., steroid hormones like cortisol), and which ELISA format is used instead?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Small haptens lack two distinct, non-overlapping epitopes required to bind both capture and detection antibodies simultaneously. Instead, a <strong>Competitive ELISA</strong> is used, where sample antigen competes with enzyme-labeled antigen for limited immobilized antibody (signal is inversely proportional to analyte concentration).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Bustin, S. A., et al. (2009). The MIQE guidelines: minimum information for publication of quantitative real-time PCR experiments. <em>Clinical Chemistry</em>, 55, 611–622.</li>
        </ul>
      </section>
    `
  },

  "med-ch2-cancer-genetics-therapies": {
    "id": "med-ch2-cancer-genetics-therapies",
    "subjectId": "medical-biotechnology",
    "unitId": "med-u2",
    "chapterNumber": 2,
    "title": "Cancer Molecular Genetics: Oncogenic Kinases, p53 Pathway & Targeted Biologics",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Differentiate gain-of-function proto-oncogenes (dominant) from loss-of-function tumor suppressors (Knudson's two-hit hypothesis).",
      "Explain p53 stabilization upon DNA damage (ATM/ATR -> Chk1/2 -> disrupts MDM2) and p21/PUMA/BAX transcription.",
      "Compare targeted small-molecule kinase inhibitors (imatinib, osimertinib) vs therapeutic mAbs (trastuzumab, pembrolizumab)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Oncogenes, Tumor Suppressors &amp; Targeted Biologics</h3>
        <p>Hanahan &amp; Weinberg's <strong>Hallmarks of Cancer</strong> arise from activation of <strong>oncogenes</strong> (single-allele gain-of-function via point mutation, amplification e.g. <em>ERBB2/HER2</em>, or translocation e.g. <em>BCR-ABL1</em>) and inactivation of <strong>tumor suppressors</strong> (<em>TP53</em>, <em>RB1</em>, <em>APC</em>—following Knudson's two-hit model; note <em>TP53</em> missense mutants also exert dominant-negative tetramer poisoning).</p>
        <p><strong>Precision Oncology:</strong> <strong>Imatinib</strong> competitively blocks the ATP-binding pocket of BCR-ABL1 tyrosine kinase in its inactive DFG-out conformation; <strong>Trastuzumab</strong> targets HER2/ERBB2 extracellular domain IV in breast cancer; <strong>Pembrolizumab/Nivolumab</strong> block PD-1 to reinvigorate exhausted tumor-infiltrating CD8<sup>+</sup> T cells.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Explain how Knudson's two-hit hypothesis accounts for earlier onset and bilateral tumors in hereditary retinoblastoma compared to sporadic retinoblastoma.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Both <em>RB1</em> alleles must be inactivated for tumor initiation. Hereditary patients inherit one germline mutant <em>RB1</em> allele in every retinal cell, requiring only a single somatic "second hit" (e.g., LOH) to lose Rb function—causing early, multifocal/bilateral disease. Sporadic patients require two independent somatic hits in the same cell.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Hanahan, D. (2022). Hallmarks of cancer: new dimensions. <em>Cancer Discovery</em>, 12, 31–46.</li>
        </ul>
      </section>
    `
  },

  "med-ch3-gene-therapy-mrna-vaccines": {
    "id": "med-ch3-gene-therapy-mrna-vaccines",
    "subjectId": "medical-biotechnology",
    "unitId": "med-u3",
    "chapterNumber": 3,
    "title": "Viral Gene Delivery (AAV & Lentivirus) & mRNA-LNP Nanotechnology",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Compare AAV (episomal, ~4.7 kb capacity, serotype tropism) vs Lentivirus (integrating, ~8-10 kb, ex vivo HSC/CAR-T).",
      "Explain why N1-methylpseudouridine (m1Psi) modification and dsRNA purification (HPLC) are critical for mRNA vaccines.",
      "Describe the 4-lipid composition of Lipid Nanoparticles (ionizable cationic lipid, DSPC, cholesterol, PEG-lipid) and endosomal escape."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Viral Gene Therapy Vectors</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Vector</th>
                <th>Packaging Limit</th>
                <th>Genome State &amp; Tropism</th>
                <th>Clinical Use</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>rAAV (Adeno-Associated Virus)</strong></td>
                <td>~4.7 kb</td>
                <td>Non-integrating episome in post-mitotic cells; serotypes AAV2/8/9</td>
                <td><em>In vivo</em> liver, retina (Luxturna), CNS (Zolgensma for SMA)</td>
              </tr>
              <tr>
                <td><strong>SIN Lentivirus</strong></td>
                <td>~8–10 kb</td>
                <td>Integrates into host chromatin (transduces dividing &amp; non-dividing cells)</td>
                <td><em>Ex vivo</em> HSC gene therapy &amp; CAR-T manufacturing</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section">
        <h3>2. mRNA–LNP Vaccine Architecture</h3>
        <p>Karik&oacute; and Weissman discovered that replacing uridine with <strong>N1-methylpseudouridine (m<sup>1</sup>\\(\\Psi\\))</strong> evades endosomal TLR7/8 innate immune sensing and suppresses eIF2\\(\\alpha\\) translational arrest, boosting antigen translation. <strong>Lipid Nanoparticles (LNPs)</strong> use <strong>ionizable cationic lipids</strong> (neutral at pH 7.4 to minimize toxicity, positively charged inside acidic pH ~5.5 endosomes) to disrupt the endosomal membrane and release mRNA into the cytosol.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why do modern mRNA vaccines use <em>ionizable</em> lipids (pK<sub>a</sub> ~6.2–6.5) rather than permanently charged cationic lipids?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Permanently cationic lipids bind serum proteins and cause severe cytotoxicity/hemolysis in circulation. Ionizable lipids remain nearly neutral at physiological pH 7.4 (high biocompatibility) yet protonate inside acidic endosomes (pH &lt;6.5) to fuse with anionic endosomal lipids and mediate cytosolic mRNA escape.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Karik&oacute;, K., et al. (2005). Suppression of RNA recognition by Toll-like receptors: the impact of nucleoside modification. <em>Immunity</em>, 23, 165–175.</li>
          <li>Hou, X., et al. (2021). Lipid nanoparticles for mRNA delivery. <em>Nature Reviews Materials</em>, 6, 1078–1094.</li>
        </ul>
      </section>
    `
  },

  "pharm-ch1-therapeutic-proteins-insulin": {
    "id": "pharm-ch1-therapeutic-proteins-insulin",
    "subjectId": "pharmaceutical-biotechnology",
    "unitId": "pharm-u1",
    "chapterNumber": 1,
    "title": "Recombinant Insulin Manufacturing, EPO Glycosylation & Host Cell Platforms",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Compare E. coli (inclusion body refolding, no N-glycosylation), Pichia pastoris, and CHO mammalian expression systems.",
      "Trace recombinant human insulin production (two-chain vs proinsulin fusion cleavage + sulfitolysis/disulfide pairing) and rapid/long-acting analogs.",
      "Explain why sialylated N-glycosylation of Erythropoietin (EPO) in CHO cells governs serum half-life."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Expression Hosts &amp; Recombinant Biologics</h3>
        <p><strong>Host Selection:</strong> <em>E. coli</em> gives high volumetric yields for small non-glycosylated proteins (e.g., <strong>human insulin</strong>, filgrastim/G-CSF), often as insoluble inclusion bodies requiring guanidine/urea solubilization and redox refolding. Complex glycoproteins such as <strong>Erythropoietin (EPO)</strong> and monoclonal antibodies require <strong>CHO (Chinese Hamster Ovary)</strong> cells to execute human-like N/O-glycosylation.</p>
        <p><strong>Insulin Engineering:</strong> Rapid-acting <em>Insulin Lispro</em> swaps ProB28-LysB29 &rarr; LysB28-ProB29 to weaken hexamer self-association for fast subcutaneous absorption; long-acting <em>Insulin Glargine</em> shifts pI to ~6.7 (GlyA21 + two Arg at B31-B32) so it precipitates at physiological pH 7.4 and dissolves slowly over 24 h.</p>
        <p><strong>EPO Sialylation:</strong> Terminal <strong>sialic acid</strong> caps on EPO's three N-glycans shield underlying galactose from hepatic <em>asialoglycoprotein receptors</em>, extending serum half-life; darbepoetin alfa adds two extra N-glycosylation sites to triple half-life.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why is recombinant human Erythropoietin (EPO) expressed in <em>E. coli</em> biologically active <em>in vitro</em> yet rapidly cleared from blood <em>in vivo</em>?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> <em>E. coli</em> lacks eukaryotic ER/Golgi N-glycosylation machinery. Non-glycosylated EPO binds EPO-R <em>in vitro</em>, but without sialylated N-glycans it has reduced hydrodynamic radius (fast renal filtration) and poor conformational stability, leading to rapid <em>in vivo</em> clearance.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Walsh, G. (2018). Biopharmaceutical benchmarks 2018. <em>Nature Biotechnology</em>, 36, 1136–1145.</li>
        </ul>
      </section>
    `
  },

  "pharm-ch2-pharmacokinetics-biologics": {
    "id": "pharm-ch2-pharmacokinetics-biologics",
    "subjectId": "pharmaceutical-biotechnology",
    "unitId": "pharm-u2",
    "chapterNumber": 2,
    "title": "Pharmacokinetic Modeling: Clearance, AUC Trapezoidal Rule & TMDD",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Compute elimination rate constant (ke), half-life (t1/2 = 0.693 / ke), Clearance (CL = Dose / AUC), and Volume of Distribution (Vd).",
      "Apply the linear trapezoidal rule to calculate Area Under the Curve (AUC0-t) from plasma concentration-time data.",
      "Explain FcRn neonatal receptor recycling (IgG ~21-day half-life) and Target-Mediated Drug Disposition (TMDD) nonlinear PK."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Biologics Pharmacokinetics &amp; FcRn Salvage</h3>
        <div class="sm-math-display">\\[ t_{1/2} = \\frac{\\ln 2}{k_e} = \\frac{0.693 \\cdot V_d}{CL}, \\qquad CL = \\frac{\\text{Dose}}{AUC_{0\\to\\infty}}, \\qquad AUC_{t_1\\to t_2} = \\frac{C_1 + C_2}{2}(t_2 - t_1) \\]</div>
        <p>Unlike small molecules cleared by CYP450/renal filtration, monoclonal antibodies (~150 kDa) escape glomerular filtration and undergo <strong>FcRn-mediated endosomal recycling</strong>: pinocytosed IgG binds FcRn at acidic endosomal pH (~6.0) and is returned to the plasma membrane (pH 7.4 release), conferring a ~21-day half-life. At low doses, high-affinity binding to cell-surface target receptors causes saturable receptor-mediated endocytosis and nonlinear clearance known as <strong>Target-Mediated Drug Disposition (TMDD)</strong>.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE BT):</strong> An IV bolus dose of 100 mg of a biologic yields \\(AUC_{0\\to\\infty} = 500\\text{ mg}\\cdot\\text{h/L}\\) and \\(k_e = 0.03465\\text{ h}^{-1}\\). Calculate Clearance (\\(CL\\)), half-life (\\(t_{1/2}\\)), and Volume of Distribution (\\(V_d\\)).
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong><br>
            1. \\(CL = \\text{Dose} / AUC = 100 / 500 = 0.20\\text{ L/h}\\).<br>
            2. \\(t_{1/2} = 0.693 / 0.03465 = 20\\text{ hours}\\).<br>
            3. \\(V_d = CL / k_e = 0.20 / 0.03465 \\approx 5.77\\text{ L}\\).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Rowland, M., &amp; Tozer, T. N. (2011). <em>Clinical Pharmacokinetics and Pharmacodynamics</em> (4th ed.). Lippincott Williams &amp; Wilkins.</li>
        </ul>
      </section>
    `
  },

  "pharm-ch3-formulation-stability-cgmp": {
    "id": "pharm-ch3-formulation-stability-cgmp",
    "subjectId": "pharmaceutical-biotechnology",
    "unitId": "pharm-u3",
    "chapterNumber": 3,
    "title": "Monoclonal Antibody Formulation, Lyophilization & ICH Q6B Specifications",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Identify physical (aggregation, surface adsorption) and chemical (Asn deamidation, Met oxidation) degradation pathways in biologics.",
      "Select formulation excipients: non-ionic surfactants (Polysorbate 20/80), lyoprotectants (trehalose/sucrose), and antioxidants.",
      "Explain lyophilization (freezing, primary sublimation, secondary desorption) and ICH Q6B Critical Quality Attributes (CQAs)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Biologic Stability, Excipients &amp; Lyophilization</h3>
        <p>Protein therapeutics face chemical degradation (Asn deamidation to isoaspartate at alkaline pH; Met oxidation; disulfide scrambling) and physical aggregation (immunogenic subvisible particles). Formulations combine pH buffers (histidine/acetate pH 5.5–6.5), <strong>Polysorbate 20/80</strong> (prevents air-water interfacial agitation aggregation), and non-reducing disaccharides (<strong>sucrose/trehalose</strong>—preferential exclusion stabilizes folded native state in solution and forms an amorphous glassy matrix replacing H-bonds during <strong>lyophilization</strong>).</p>
        <p><strong>ICH Q6B &amp; cGMP Release Testing:</strong> Every batch is verified for identity, potency (cell-based bioassay), purity (SEC-HPLC monomer %, CE-SDS), host cell protein/DNA residuals, endotoxin (LAL assay), and sterility.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>2. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why are <em>non-reducing</em> sugars (sucrose, trehalose) used as lyoprotectants in mAb formulations instead of reducing sugars such as lactose or glucose?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Reducing sugars contain reactive open-chain aldehyde/ketone groups that undergo the <strong>Maillard reaction (glycation)</strong> with lysine \\(\\epsilon\\)-amino groups on the protein during storage, causing chemical modification and loss of potency.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>3. Academic References</h3>
        <ul class="sm-reference-list">
          <li>ICH Harmonised Tripartite Guideline Q6B (1999). <em>Specifications: Test Procedures and Acceptance Criteria for Biotechnological/Biological Products</em>.</li>
        </ul>
      </section>
    `
  }
  });
})();
