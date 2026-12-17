/**
 * BioBuddy - Metabolomics Question Bank
 * Exactly 100 Beginner-Friendly, Clear & Practical MCQs
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["metabolomics"] = {
  "subjectId": "metabolomics",
  "subjectName": "Metabolomics",
  "category": "Microbial & Systems",
  "total": 100,
  "questions": [
    {
      "id": "MET-001",
      "question": "Why is rapid metabolic quenching (e.g., cold methanol or liquid N2) critical during cell harvesting?",
      "options": [
        "It denatures cell walls to prevent DNA contamination",
        "Intracellular metabolite turnover occurs on sub-second timescales",
        "It evaporates water without vacuum lyophilization",
        "It reduces all organic acids to volatile alkanes"
      ],
      "correct": 1,
      "explanation": "Intracellular metabolites have extremely high turnover rates (intermediates like glycolytic phospho-sugars turn over within milliseconds to seconds). Rapid cooling below -40°C halts enzyme activity instantaneously to capture an authentic physiological snapshot.",
      "topic": "Sample Preparation",
      "difficulty": "Easy"
    },
    {
      "id": "MET-002",
      "question": "Which two-step derivatization is standard before GC-MS analysis of polar metabolites like sugars?",
      "options": [
        "Cyanogen bromide cleavage and performic acid oxidation",
        "Acetylation and sodium borohydride reduction",
        "Methoximation followed by silylation (e.g., TMS)",
        "Dansylation followed by isoelectric focusing"
      ],
      "correct": 2,
      "explanation": "Methoximation protects carbonyl groups (aldehydes and ketones) to stabilize keto-enol tautomers and prevent ring opening/closing in sugars. Subsequent silylation replaces active hydrogens (-OH, -NH2, -COOH) with trimethylsilyl (TMS) groups, rendering polar compounds volatile and thermally stable for GC.",
      "topic": "Analytical Derivatization",
      "difficulty": "Easy"
    },
    {
      "id": "MET-003",
      "question": "What is the key difference between unsupervised PCA and supervised PLS-DA in metabolomics?",
      "options": [
        "PCA models variance without class labels; PLS-DA uses class labels to maximize separation",
        "PCA only analyzes NMR spectra; PLS-DA only analyzes MS data",
        "PCA automatically removes all experimental outliers",
        "PLS-DA cannot overfit data and needs no cross-validation"
      ],
      "correct": 0,
      "explanation": "PCA is an unsupervised dimensional reduction technique that projects data along axes of maximal variance without class information. In contrast, PLS-DA is supervised: it incorporates experimental group metadata (e.g., control vs disease) to rotate projection axes toward maximal group discrimination.",
      "topic": "Chemometrics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-004",
      "question": "In PLS-DA modeling, what diagnostic metric indicates the predictive ability of the model and guards against overfitting?",
      "options": [
        "The chromatographic peak retention time drift",
        "R2X (explained variance of predictor variables)",
        "The total number of detected chromatographic peaks",
        "Q2 (cross-validated goodness of prediction)"
      ],
      "correct": 3,
      "explanation": "While R2Y measures goodness of fit to the training set, Q2 measures the model's cross-validated predictive ability on withheld data. A high R2Y with a negative or markedly lower Q2 is a hallmark of an overfitted PLS-DA model.",
      "topic": "Multivariate Validation",
      "difficulty": "Easy"
    },
    {
      "id": "MET-005",
      "question": "Which LC stationary phase is preferred for highly polar metabolites unretained on C18 columns?",
      "options": [
        "HILIC (Hydrophilic Interaction Liquid Chromatography)",
        "Reversed-phase C8 silica columns",
        "Size-exclusion dextran gel columns",
        "Hydrophobic Interaction Chromatography (HIC)"
      ],
      "correct": 0,
      "explanation": "HILIC combines a hydrophilic polar stationary phase (bare silica, zwitterionic, or amino-functionalized) with water-miscible organic mobile phases (acetonitrile/water), providing strong retention and separation for hydrophilic metabolites like amino acids, organic acids, and nucleotides.",
      "topic": "Chromatography",
      "difficulty": "Easy"
    },
    {
      "id": "MET-006",
      "question": "In positive-mode ESI LC-MS (ESI+), which adduct ions commonly accompany protonated [M+H]+?",
      "options": [
        "[M+SO4]2- and [M+PO4]3-",
        "[M-H]- and [M+Cl]-",
        "[M+HCOO]- and [M+CH3COO]-",
        "[M+Na]+ and [M+K]+"
      ],
      "correct": 3,
      "explanation": "In positive mode ESI, trace alkali metal cations present in glassware, solvents, and biological buffers readily form sodium adducts ([M+Na]+, +22.989 Da) and potassium adducts ([M+K]+, +38.963 Da) in competition with [M+H]+.",
      "topic": "Mass Spectrometry Adducts",
      "difficulty": "Easy"
    },
    {
      "id": "MET-007",
      "question": "According to the Metabolomics Standards Initiative (MSI), Level 1 identification requires:",
      "options": [
        "Matching monoisotopic mass within 5 ppm to KEGG without a standard",
        "Matching at least two orthogonal properties to an authentic chemical standard",
        "Classifying by isotope pattern alone",
        "Predicting structure solely with deep learning"
      ],
      "correct": 1,
      "explanation": "MSI Level 1 requires non-ambiguous identification: experimental retention time and fragmentation spectrum (or 1D/2D NMR spectra) must precisely match an authentic chemical reference standard run on the same instrument and method.",
      "topic": "Reporting Standards",
      "difficulty": "Easy"
    },
    {
      "id": "MET-008",
      "question": "Which compound serves as the 0.0 ppm chemical shift reference in aqueous 1H-NMR metabolomics?",
      "options": [
        "Fluorescein isothiocyanate (FITC)",
        "Tetramethylsilane (TMS) in chloroform",
        "TSP (trimethylsilylpropionate) or DSS",
        "Deuterated chloroform (CDCl3) alone"
      ],
      "correct": 2,
      "explanation": "TSP (3-(trimethylsilyl)propionic-2,2,3,3-d4 acid sodium salt) and DSS are water-soluble organosilicon compounds that exhibit a sharp, intense singlet at exactly 0.00 ppm, far removed from biochemical metabolite resonances in 1H-NMR.",
      "topic": "NMR Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-009",
      "question": "In PLS-DA/OPLS-DA, what does a Variable Importance in Projection (VIP) score > 1.0 indicate?",
      "options": [
        "The feature is indistinguishable from background noise",
        "The feature is an analytical contamination artifact",
        "The feature contributes strongly to separation between biological classes",
        "The metabolite concentration exceeds 1 mM"
      ],
      "correct": 2,
      "explanation": "VIP is a weighted summary of the importance of each X-variable in explaining class variation Y. Since the average of squared VIP scores equals 1, variables with VIP > 1.0 (often > 1.5) are recognized as major discriminant biomarker candidates.",
      "topic": "Biomarker Discovery",
      "difficulty": "Easy"
    },
    {
      "id": "MET-010",
      "question": "Which public database curates comprehensive chemical, clinical, and spectral data for human metabolites?",
      "options": [
        "HMDB (Human Metabolome Database)",
        "UniProt Knowledgebase",
        "PDB (Protein Data Bank)",
        "Pfam Database"
      ],
      "correct": 0,
      "explanation": "The Human Metabolome Database (HMDB) is a comprehensive public repository containing detailed chemical, clinical, physiological, and experimental spectral records for over 200,000 human metabolites.",
      "topic": "Metabolomic Databases",
      "difficulty": "Easy"
    },
    {
      "id": "MET-011",
      "question": "What is the primary purpose of Probabilistic Quotient Normalization (PQN) in clinical urine metabolomics?",
      "options": [
        "To calculate reaction Gibbs free energy values",
        "To correct baseline drift in UV detectors",
        "To align retention time shifts from column aging",
        "To normalize for sample dilution and hydration differences across donors"
      ],
      "correct": 3,
      "explanation": "Urine concentration varies dramatically due to patient hydration. PQN calculates the quotient of all metabolite signals relative to a reference median spectrum and normalizes by the median quotient, outperforming simple total-sum or creatinine normalization.",
      "topic": "Data Normalization",
      "difficulty": "Easy"
    },
    {
      "id": "MET-012",
      "question": "In Stable Isotope-Resolved Metabolomics (SIRM), feeding uniformly labeled [U-13C]-glucose to cancer cells allows researchers to trace:",
      "options": [
        "Global transcription rate of rRNA genes",
        "13C isotopomer incorporation into lactate, TCA intermediates, and amino acids",
        "Thermodynamic enthalpy of ATP hydrolysis",
        "Total copy number of mitochondrial DNA"
      ],
      "correct": 1,
      "explanation": "SIRM introduces stable 13C tracers (e.g., [U-13C]-glucose) and uses high-resolution MS or NMR to quantify mass isotopomer distributions (m+0, m+1, m+2, etc.) in downstream intermediates, mapping active pathways such as the Warburg effect and glutaminolysis.",
      "topic": "Isotope Tracing",
      "difficulty": "Easy"
    },
    {
      "id": "MET-013",
      "question": "What key advantage does 1H-NMR spectroscopy possess over LC-MS in untargeted metabolomics?",
      "options": [
        "Analyzing hydrophobic membranes without liquid suspension",
        "Picomolar sensitivity for trace signaling lipids",
        "Complete absence of spectral peak overlap",
        "High reproducibility, non-destructive analysis, and universal quantitative response"
      ],
      "correct": 3,
      "explanation": "1H-NMR is non-destructive, non-selective, and uniquely quantitative: resonance area is strictly proportional to the number of resonating protons, requiring no individual authentic response curves, unlike MS where ionization efficiencies vary by orders of magnitude.",
      "topic": "NMR vs MS",
      "difficulty": "Easy"
    },
    {
      "id": "MET-014",
      "question": "In untargeted LC-MS data processing software (such as XCMS or MZmine), what does 'feature extraction' fundamentally accomplish?",
      "options": [
        "Translating nucleotide codons into amino acids",
        "Grouping 2D LC-MS data into peaks defined by retention time and m/z pairs",
        "Crystallizing purified metabolites onto silica plates",
        "Sequencing peptide bonds de novo"
      ],
      "correct": 1,
      "explanation": "In untargeted MS informatics, a 'metabolomic feature' is defined by a distinct chromatographic peak characterized by an accurate mass-to-charge ratio (m/z) and a specific retention time (RT), integrated across the chromatographic run.",
      "topic": "Metabolomic Informatics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-015",
      "question": "Secondary metabolites produced by plants and filamentous fungi (e.g., taxol, penicillin, anthocyanins) primarily function to:",
      "options": [
        "Providing building blocks for ribosomal RNA",
        "Serving as core intermediates in glycolysis and the TCA cycle",
        "Mediating ecological defense, signaling, or pollinator attraction",
        "Acting as primary mitochondrial electron carriers"
      ],
      "correct": 2,
      "explanation": "Unlike primary metabolites essential for growth and reproduction, secondary metabolites are specialized compounds synthesized from primary pathway precursors that provide adaptive ecological advantages (herbivore defense, antimicrobial competition, UV protection).",
      "topic": "Secondary Metabolism",
      "difficulty": "Easy"
    },
    {
      "id": "MET-016",
      "question": "How does the Matyash MTBE lipid extraction improve on traditional Folch/Bligh-Dyer chloroform methods?",
      "options": [
        "The lipid-rich MTBE organic phase forms the upper layer above the aqueous phase and pellet",
        "It hydrolyzes esters for direct GC without derivatization",
        "It requires no solvent evaporation before GC injection",
        "It solubilizes only neutral lipids and precipitates phospholipids"
      ],
      "correct": 0,
      "explanation": "In Folch and Bligh-Dyer systems, lipids partition into the heavy bottom chloroform layer, requiring pipetting through the protein interphase. In the Matyash MTBE protocol, the low-density MTBE forms the upper phase, allowing clean collection of the lipid fraction without disturbing the protein pellet.",
      "topic": "Lipid Extraction",
      "difficulty": "Easy"
    },
    {
      "id": "MET-017",
      "question": "What is the main cause of matrix ionization suppression during ESI LC-MS of biofluids?",
      "options": [
        "Condensation of free amino acids into oligopeptides",
        "Co-eluting salts and phospholipids competing for droplet charge and desolvation",
        "Photochemical destruction of analytes by UV lamps",
        "Oxidation of mobile-phase solvents into radical cations"
      ],
      "correct": 1,
      "explanation": "Matrix effects in ESI arise when non-volatile matrix components (salts, abundant phospholipids) co-elute with target analytes, competing for droplet surface charge, increasing droplet surface tension, and hindering efficient ion evaporation into the gas phase.",
      "topic": "Mass Spectrometry Matrix Effects",
      "difficulty": "Easy"
    },
    {
      "id": "MET-018",
      "question": "Why are pooled Quality Control (QC) samples injected periodically in untargeted metabolomics runs?",
      "options": [
        "To eliminate chemical background noise stoichiometrically",
        "To replace biological replicates in hypothesis testing",
        "To monitor instrument drift and filter features by reproducibility (RSD)",
        "To equilibrate autosampler temperature without run time"
      ],
      "correct": 2,
      "explanation": "Pooled QCs (created by mixing small aliquots of all experimental samples) provide a representative matrix to track retention time stability, mass calibration, and signal intensity decay across analytical batches. Features with RSD > 30% in QCs are typically removed as unreliable.",
      "topic": "Quality Assurance & QC",
      "difficulty": "Easy"
    },
    {
      "id": "MET-019",
      "question": "The 'Seven Golden Rules' developed by Kind and Fiehn are computational heuristics used in untargeted metabolomics to:",
      "options": [
        "Filter and validate elemental compositions (molecular formulas) generated from accurate mass and isotopic data",
        "Determine the maximum permissible injection volume based on HPLC column inner diameter",
        "Quantify the thermodynamic equilibrium constant of metabolic enzyme-substrate complexes",
        "Predict the exact three-dimensional crystallographic coordinates of unknown metabolites"
      ],
      "correct": 0,
      "explanation": "The Seven Golden Rules filter candidate molecular formulas derived from high-resolution MS data by checking chemical valence (Senior/Lewis rules), element ratios (H/C, heteroatoms), isotopic pattern fits, and element probability heuristics.",
      "topic": "Metabolite Identification",
      "difficulty": "Easy"
    },
    {
      "id": "MET-020",
      "question": "In gas chromatography-mass spectrometry (GC-MS), how is the Kovats Retention Index (RI) of a target metabolite calculated?",
      "options": [
        "Ratio of molecular ion intensity to base peak intensity",
        "Ratio of analyte retention time to pure water at 100°C",
        "Exact molecular weight divided by carrier gas pressure",
        "Interpolating retention time against a homologous series of n-alkanes"
      ],
      "correct": 3,
      "explanation": "The Kovats Retention Index normalizes chromatographic retention by comparing the retention time of the compound to those of adjacent n-alkanes (where each alkane with n carbons is assigned an index of 100*n), eliminating inter-laboratory column flow and temperature variations.",
      "topic": "Gas Chromatography",
      "difficulty": "Easy"
    },
    {
      "id": "MET-021",
      "question": "Why is the CPMG spin-echo pulse sequence used in 1H-NMR metabolomics of blood serum or plasma?",
      "options": [
        "To suppress broad macromolecular (protein/lipoprotein) signals with short T2 relaxation",
        "To selectively excite water protons",
        "To enhance antibody signals while hiding organic acids",
        "To collapse all scalar couplings into singlets"
      ],
      "correct": 0,
      "explanation": "Large macromolecules like serum albumin and lipoproteins tumble slowly and exhibit very short transverse relaxation times (T2). CPMG spin-echo sequences use a train of refocusing pulses during which rapidly decaying macromolecular signals vanish, leaving sharp, baseline-resolved peaks of small mobile metabolites.",
      "topic": "NMR Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-022",
      "question": "Under standard LIPID MAPS shorthand notation, what does the biological lipid designation 'PE 16:0_18:1' indicate?",
      "options": [
        "A phosphatidylcholine molecule with 16 double bonds and 18 carbon atoms",
        "A phosphatidylethanolamine where 16 carbons are on the sn-1 position and exactly 18 are on the phosphate headgroup",
        "A polyether lipid containing 16 saturated ether links and 18 double bonds",
        "A phosphatidylethanolamine containing a palmitic acid and an oleic acid acyl chain"
      ],
      "correct": 3,
      "explanation": "In LIPID MAPS notation, 'PE' denotes phosphatidylethanolamine. An underscore ('_') indicates that the two fatty acyl chains (16:0 and 18:1) are identified by composition, but their specific stereospecific glycerol attachment positions (sn-1 vs sn-2) have not been experimentally established.",
      "topic": "Lipidomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-023",
      "question": "What core requirement must be met to apply isotopic steady-state 13C Metabolic Flux Analysis (13C-MFA) in growing microbial cultures?",
      "options": [
        "Metabolite synthesis must be halted with inhibitors",
        "Both metabolic fluxes and intermediate 13C labeling must be at steady state",
        "All enzymes must have identical Km for labeled and unlabeled substrates",
        "Cultures must grow strictly autotrophically"
      ],
      "correct": 1,
      "explanation": "Stationary (isotopic steady-state) 13C-MFA requires two steady states: metabolic steady state (constant pool sizes and fluxes, typical of chemostat or mid-exponential balanced growth) and isotopic steady state (stable mass isotopomer distributions over the sampling window).",
      "topic": "Fluxomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-024",
      "question": "Which ionization method is best for non-polar metabolites (carotenoids, sterols) that ionize poorly in ESI?",
      "options": [
        "Negative-mode ion-pairing MALDI",
        "Hydrophilic interaction electrospray",
        "APCI (Atmospheric Pressure Chemical Ionization) or APPI",
        "Direct droplet infusion without ionization"
      ],
      "correct": 2,
      "explanation": "Non-polar and neutral metabolites lack easily ionizable acidic or basic functional groups. APCI (gas-phase charge transfer/corona discharge) and APPI (photoionization via krypton lamps) efficiently ionize hydrophobic, non-polar compounds that fail to charge in liquid-phase ESI.",
      "topic": "Mass Spectrometry Ionization",
      "difficulty": "Easy"
    },
    {
      "id": "MET-025",
      "question": "In untargeted LC-MS/MS metabolomics, how does Data-Dependent Acquisition (DDA) operate during chromatographic elution?",
      "options": [
        "Fragments only pre-selected mass transitions",
        "Fragments every 25 Da window sequentially across the spectrum",
        "Scans MS1 and triggers MS/MS for the top N most intense precursor ions",
        "Uses a constant 70 eV electron beam in the source"
      ],
      "correct": 2,
      "explanation": "In DDA ('Top-N' approach), the instrument acquires a survey MS1 scan, identifies the most intense precursor ions meeting user criteria, and rapidly isolates and fragments each in the collision cell to record MS/MS spectra before returning to MS1.",
      "topic": "MS Acquisition Modes",
      "difficulty": "Easy"
    },
    {
      "id": "MET-026",
      "question": "What is the main advantage of Data-Independent Acquisition (DIA) over DDA in untargeted metabolomics?",
      "options": [
        "It systematically fragments all precursor ions across wide m/z windows without stochastic bias",
        "It completely prevents sodium and potassium adduct formation",
        "It eliminates the need for chromatography",
        "It produces only monoisotopic fragment ions"
      ],
      "correct": 0,
      "explanation": "DIA fragments all ions entering pre-defined sequential m/z windows (swaths) throughout the run, providing a permanent digital record of all precursors and fragments. Unlike DDA, it is not biased toward high-intensity peaks and does not miss low-abundance precursor ions.",
      "topic": "MS Acquisition Modes",
      "difficulty": "Easy"
    },
    {
      "id": "MET-027",
      "question": "In targeted metabolomics using a triple quadrupole mass spectrometer (QqQ), what occurs during Multiple Reaction Monitoring (MRM)?",
      "options": [
        "Q1 scans all masses, Q2 traps ions, and Q3 performs FT analysis",
        "All three quadrupoles act as RF-only collision cells",
        "Q1 and Q3 scan broad ranges while Q2 is under high vacuum",
        "Q1 selects a precursor ion, Q2 fragments it, and Q3 monitors specific product ions"
      ],
      "correct": 3,
      "explanation": "MRM (or SRM) on a QqQ instrument provides exceptional sensitivity and dynamic range: Q1 selects the precursor m/z, Q2 dissociates it via collision-induced dissociation, and Q3 selectively transmits a diagnostic fragment ion, virtually eliminating chemical noise.",
      "topic": "Targeted Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-028",
      "question": "How is mass resolving power (R) defined by the Full Width at Half Maximum (FWHM) convention?",
      "options": [
        "R = Δm_50% × (m/z)^2",
        "R = (m/z) / Δm_50%, where Δm_50% is peak width at 50% height",
        "R = Base Peak Intensity / Precursor Intensity",
        "R = Total Ion Current / Scan Time"
      ],
      "correct": 1,
      "explanation": "Resolving power R = m / Delta m, where Delta m is the peak width measured at 50% of the maximum peak height (FWHM). For example, an Orbitrap resolving a peak at m/z 400 with a peak width of 0.004 Da has R = 400 / 0.004 = 100,000.",
      "topic": "Mass Spectrometry Instrumentation",
      "difficulty": "Easy"
    },
    {
      "id": "MET-029",
      "question": "Mutations in IDH1 or IDH2 in acute myeloid leukemia and gliomas lead to the pathological accumulation of which oncometabolite?",
      "options": [
        "L-2-hydroxyglutarate from malate dehydrogenase",
        "Citrate from ATP-citrate lyase inhibition",
        "Succinyl-CoA from defective synthetase",
        "D-2-hydroxyglutarate from neomorphic reduction of α-ketoglutarate"
      ],
      "correct": 3,
      "explanation": "Mutant IDH1/2 enzymes acquire a neomorphic (novel) catalytic activity: instead of reversibly converting isocitrate to alpha-ketoglutarate (alpha-KG), they reduce alpha-KG to D-2-hydroxyglutarate (D-2-HG), which competitively inhibits alpha-KG-dependent dioxygenases (TET2, Jumonji histone demethylases).",
      "topic": "Oncometabolites",
      "difficulty": "Easy"
    },
    {
      "id": "MET-030",
      "question": "In metabolomics chemometrics, what is the key advantage of Pareto scaling over Unit Variance (UV) auto-scaling?",
      "options": [
        "Takes the absolute value of every peak area",
        "Divides centered variables by the square root of SD, reducing noise inflation",
        "Sets the mean to zero without changing standard deviations",
        "Converts data into binary presence/absence flags"
      ],
      "correct": 1,
      "explanation": "UV scaling divides by standard deviation s, giving all variables equal weight (including noisy low-abundance peaks). Pareto scaling divides by sqrt(s), partially dampening the influence of massive peaks while preserving some biological magnitude information and avoiding noise amplification.",
      "topic": "Data Preprocessing",
      "difficulty": "Easy"
    },
    {
      "id": "MET-031",
      "question": "According to the Nitrogen Rule in MS, an odd nominal molecular weight for a CHNOS-halogen molecule means:",
      "options": [
        "The molecule contains zero nitrogen atoms",
        "The molecule has an even number of carbons",
        "The molecule contains an odd number of nitrogen atoms",
        "The molecule underwent radical rearrangement"
      ],
      "correct": 2,
      "explanation": "Because nitrogen has an even nominal atomic mass (14 Da) but an odd chemical valence (typically 3), any neutral organic molecule with ordinary valences and an odd nominal molecular weight must possess an odd number of nitrogen atoms.",
      "topic": "Mass Spectrometry Principles",
      "difficulty": "Easy"
    },
    {
      "id": "MET-032",
      "question": "Why is False Discovery Rate (FDR) correction (e.g., Benjamini-Hochberg) essential in untargeted metabolomics?",
      "options": [
        "To control false positives across thousands of simultaneous hypothesis tests",
        "To force exactly 5% of metabolites to be significant",
        "To speed up retention time alignment",
        "To prevent peak splitting at high flow rates"
      ],
      "correct": 0,
      "explanation": "When testing thousands of metabolite features at alpha = 0.05, hundreds of false positives would occur purely by chance. Controlling the FDR (e.g., using Benjamini-Hochberg q-values) limits the expected fraction of false discoveries among rejected null hypotheses.",
      "topic": "Statistical Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-033",
      "question": "What correlation is observed in a 2D 1H-13C HSQC NMR spectrum?",
      "options": [
        "Protons correlated to carbons 2–4 bonds away",
        "Direct one-bond coupling between a proton and its attached carbon",
        "Through-space dipolar relaxation within 5 Å",
        "Exchange of amide protons with solvent deuterons"
      ],
      "correct": 1,
      "explanation": "1H-13C HSQC transfers magnetization via one-bond heteronuclear scalar coupling (1J_CH ~ 125-160 Hz), generating a cross-peak at the intersection of the proton and directly bonded carbon chemical shifts, serving as a powerful 2D structural tool.",
      "topic": "NMR Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-034",
      "question": "Which three Short-Chain Fatty Acids (SCFAs) are the major products of gut microbial fiber fermentation?",
      "options": [
        "Formate, oxalate, and malonate",
        "Palmitate, stearate, and oleate",
        "Acetate, propionate, and butyrate",
        "Lactate, pyruvate, and citrate"
      ],
      "correct": 2,
      "explanation": "In the human colon, microbial anaerobic fermentation of non-digestible dietary fibers produces short-chain fatty acids, predominantly acetate (C2), propionate (C3), and butyrate (C4), accounting for >95% of the total SCFA pool.",
      "topic": "Microbiome Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-035",
      "question": "Which technique uses a coated fused-silica fiber to sample volatile plant metabolites from headspace vapor?",
      "options": [
        "Headspace Solid-Phase Microextraction (HS-SPME)",
        "Accelerated solvent extraction with liquid N2",
        "Hydrophilic interaction fractionation",
        "Soxhlet reflux extraction"
      ],
      "correct": 0,
      "explanation": "HS-SPME exposes a polymer-coated fiber (e.g., PDMS, CAR/PDMS) to the headspace above biological samples in a sealed vial, partitioning volatile and semi-volatile metabolites onto the coating for subsequent thermal desorption directly in a GC injection port.",
      "topic": "Plant Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-036",
      "question": "In HILIC chromatography, how do metabolites typically elute compared to reversed-phase C18?",
      "options": [
        "Strictly by molecular weight regardless of polarity",
        "Strongly hydrophobic lipids elute last on HILIC",
        "All metabolites co-elute at the void volume",
        "Non-polar metabolites elute early, while polar metabolites are retained and elute later"
      ],
      "correct": 3,
      "explanation": "HILIC uses a polar stationary phase and a water-miscible organic mobile phase (high acetonitrile starting conditions). Non-polar solutes partition weakly into the aqueous layer on the polar stationary phase and elute first, while hydrophilic compounds are strongly retained—the exact inverse of reversed-phase.",
      "topic": "Chromatographic Separation",
      "difficulty": "Easy"
    },
    {
      "id": "MET-037",
      "question": "What chemical feature makes the metabolome analytically more challenging than the proteome or transcriptome?",
      "options": [
        "Enormous structural diversity across wide polarity, mass, and concentration ranges",
        "Composition from identical repeating pentose subunits",
        "Synthesis strictly on ribosomes with tRNA adaptors",
        "Ability to be amplified exponentially by PCR"
      ],
      "correct": 0,
      "explanation": "Unlike DNA, RNA, and proteins—which are linear polymers constructed from a small set of defined building blocks (4 bases or 20 amino acids)—metabolites encompass chemically heterogeneous molecules (sugars, lipids, amino acids, alkaloids, steroids) with no shared template, preventing universal single-platform extraction or detection.",
      "topic": "Metabolome Characteristics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-038",
      "question": "In tandem MS newborn screening, which amino acid profile is diagnostic for classical Phenylketonuria (PKU)?",
      "options": [
        "Low methionine with elevated cystathionine",
        "Elevated Leu, Ile, Val with low alanine",
        "Complete absence of aromatic amino acids",
        "Markedly elevated phenylalanine and high Phe/Tyr ratio"
      ],
      "correct": 3,
      "explanation": "Phenylketonuria is caused by deficiency of phenylalanine hydroxylase (PAH), which converts phenylalanine to tyrosine. Consequently, phenylalanine accumulates to toxic concentrations while tyrosine is reduced, causing a characteristically elevated Phe/Tyr ratio on flow-injection tandem MS.",
      "topic": "Clinical Inborn Errors",
      "difficulty": "Easy"
    },
    {
      "id": "MET-039",
      "question": "In an Orbitrap mass analyzer, how are the mass-to-charge ratios (m/z) of trapped ions measured?",
      "options": [
        "Measuring drift time down a 2-meter flight tube",
        "Detecting axial oscillation frequencies along a central spindle electrode",
        "Ejecting ions from an octupole trap with RF voltages",
        "Deflecting ions through a 90-degree sector magnet"
      ],
      "correct": 1,
      "explanation": "In an Orbitrap, ions are trapped in electrostatic orbits around a central spindle. The frequency of harmonic oscillation along the axial z-axis is independent of ion energy and strictly proportional to (m/z)^(-1/2). An image current is recorded on split outer electrodes and converted to m/z by Fast Fourier Transform.",
      "topic": "Mass Spectrometry Instrumentation",
      "difficulty": "Easy"
    },
    {
      "id": "MET-040",
      "question": "In 1H-NMR spectra of human urine, what causes the methyl resonance of L-lactate to appear as a doublet at 1.33 ppm?",
      "options": [
        "Selective nuclear Overhauser enhancement from dissolved water protons",
        "Presence of two distinct optical enantiomers (D- and L-lactate) in equal concentrations",
        "Homonuclear scalar spin-spin coupling with the single neighboring alpha-methine proton",
        "Chemical exchange between free lactate and protein-bound lactate"
      ],
      "correct": 2,
      "explanation": "Lactate contains a methyl group (-CH3, 3 equivalent protons) adjacent to a single methine proton (-CH(OH)-). Under the N+1 rule of scalar J-coupling, the three methyl protons are split into a doublet (1+1=2) by coupling to the vicinal methine proton with 3J_HH ~ 6.9 Hz.",
      "topic": "NMR Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-041",
      "question": "What advantage does OPLS-DA offer over standard PLS-DA in metabolomic biomarker discovery?",
      "options": [
        "It eliminates the need for permutation testing",
        "It restricts analysis to linear pathways only",
        "It separates class-correlated variance from orthogonal (uncorrelated) variance",
        "It computes exact p-values without parametric assumptions"
      ],
      "correct": 2,
      "explanation": "Standard PLS-DA mixes predictive and orthogonal (unrelated) variation across its components. OPLS-DA rotates the model to separate predictive variation (correlated with biological class Y) from orthogonal variation (instrument drift, technical noise, physiological covariates), yielding cleaner score plots and easier biomarker identification.",
      "topic": "Multivariate Statistics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-042",
      "question": "Which MS dissociation method reacts ozone with lipid ions to pinpoint carbon-carbon double bond positions?",
      "options": [
        "Ozone-Induced Dissociation (OzID)",
        "Infrared Multiphoton Dissociation (IRMPD)",
        "Electron-Transfer Dissociation (ETD)",
        "Surface-Induced Dissociation (SID)"
      ],
      "correct": 0,
      "explanation": "OzID introduces ozone vapor into the collision region of a mass spectrometer. Ozone undergoes a 1,3-dipolar cycloaddition with C=C double bonds in unsaturated lipids, forming an ozonide that fragments into diagnostic aldehyde and Criegee ion pairs that uniquely pinpoint double-bond positions.",
      "topic": "Lipidomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-043",
      "question": "With [1,2-13C2]-glucose tracing, how does lactate labeling distinguish glycolysis from the oxidative PPP?",
      "options": [
        "Glycolysis gives m+0 lactate; PPP gives m+6 lactate",
        "Glycolysis gives m+1 lactate; PPP gives m+3 lactate",
        "Glycolysis gives m+2 lactate; PPP destroys all lactate",
        "Glycolysis yields m+2 lactate, whereas oxidative PPP loses C-1 as 13CO2, yielding m+1 lactate"
      ],
      "correct": 3,
      "explanation": "[1,2-13C2]-glucose passing through glycolysis yields [2,3-13C2]-pyruvate and consequently m+2 lactate. In contrast, passing through the oxidative PPP decarboxylates C-1 into 13CO2 via 6-phosphogluconate dehydrogenase, leaving a 13C label only at C-1 of ribulose-5-phosphate, which recycles to yield m+1 lactate.",
      "topic": "Isotope Tracing",
      "difficulty": "Easy"
    },
    {
      "id": "MET-044",
      "question": "In GC-MS metabolomics of reducing carbohydrates, why is methoximation performed prior to trimethylsilylation?",
      "options": [
        "To permanently cleave hexose rings into three-carbon aldehydes",
        "To open and protect the carbonyl group of reducing sugars as methyloximes",
        "To convert all carboxylic acids into volatile methyl esters",
        "To introduce heavy stable nitrogen isotopes for quantitative internal standardization"
      ],
      "correct": 1,
      "explanation": "Reducing sugars exist in solution as mutarotating mixtures of alpha- and beta-furanose/pyranose anomers and open-chain forms. Methoximation (using methoxyamine hydrochloride in pyridine) reacts with the open-chain carbonyl to form stable methyloximes, reducing the complex mixture to just syn and anti geometric isomers (maximum 2 peaks).",
      "topic": "Analytical Derivatization",
      "difficulty": "Easy"
    },
    {
      "id": "MET-045",
      "question": "In GNPS molecular networking, how is similarity between two MS/MS spectra quantified?",
      "options": [
        "Difference in C18 retention times",
        "Matching 1H-NMR integrals against a database",
        "Ratio of electron ionization cross-sections",
        "Modified cosine similarity score aligning fragment m/z and precursor mass shifts"
      ],
      "correct": 3,
      "explanation": "GNPS calculates a vector cosine score between pairs of MS/MS spectra: it aligns matching fragment ions and matches shifted fragments that share the exact precursor mass difference (reflecting identical neutral losses or structural modifications), building a molecular network.",
      "topic": "Metabolomic Informatics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-046",
      "question": "A mass spectrum shows an M+2 peak at ~33% intensity of the M peak. Which element is present?",
      "options": [
        "Bromine (79Br and 81Br)",
        "Chlorine (35Cl and 37Cl)",
        "Sulfur (34S)",
        "Silicon (30Si)"
      ],
      "correct": 1,
      "explanation": "Chlorine exists naturally as two stable isotopes: 35Cl (~75.8%) and 37Cl (~24.2%). This ~3:1 abundance ratio produces a characteristic isotope pattern where the M+2 peak is roughly one-third (32-33%) the height of the monoisotopic M peak for monochlorinated molecules.",
      "topic": "Mass Spectrometry Isotopes",
      "difficulty": "Easy"
    },
    {
      "id": "MET-047",
      "question": "What major conceptual drawback is associated with Over-Representation Analysis (ORA) in metabolomic pathway enrichment?",
      "options": [
        "It works only for metabolites with <6 carbons",
        "It requires crystal structures of all enzymes",
        "It ignores pathway topology and treats all metabolites independently",
        "It assumes all reactions are irreversible"
      ],
      "correct": 2,
      "explanation": "ORA evaluates whether a list of differential metabolites is enriched in a pathway using hypergeometric or Fisher's exact tests. However, it treats all metabolites as equal nodes, completely ignoring pathway architecture, reaction flux direction, and the strategic importance of metabolic hubs.",
      "topic": "Pathway Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "MET-048",
      "question": "Why are volatile buffers (ammonium acetate/formate) used in LC-MS instead of phosphate buffers?",
      "options": [
        "Non-volatile phosphate salts precipitate in the ESI source and cause severe ion suppression",
        "Phosphate buffers permanently alkylate C18 columns",
        "Ammonium buffers act as universal fluorophores",
        "Volatile buffers eliminate [M+H]+ ion formation"
      ],
      "correct": 0,
      "explanation": "Non-volatile buffers like potassium or sodium phosphate precipitate upon droplet desolvation in the ESI source, rapidly contaminating the ion transfer capillary, blocking orifices, and suppressing ionization. Ammonium acetate and formate are volatile, subliming into gaseous NH3, CO2, and H2O.",
      "topic": "Chromatographic Solvents",
      "difficulty": "Easy"
    },
    {
      "id": "MET-049",
      "question": "In newborn screening, Maple Syrup Urine Disease (MSUD) is indicated by elevated levels of:",
      "options": [
        "Dicarboxylic acids (adipic, suberic)",
        "Branched-chain amino acids (Leu, Ile, Val) and their keto acids",
        "Aromatic amino acids (Phe, Tyr, Trp)",
        "Sulfur amino acids (homocysteine, methionine)"
      ],
      "correct": 1,
      "explanation": "MSUD is caused by deficiency of the branched-chain alpha-keto acid dehydrogenase complex (BCKDC). This defect impairs the catabolism of leucine, isoleucine, and valine, resulting in the neurotoxic accumulation of these branched-chain amino acids and their alpha-keto acids in blood and urine.",
      "topic": "Clinical Inborn Errors",
      "difficulty": "Easy"
    },
    {
      "id": "MET-050",
      "question": "In Flux Balance Analysis (FBA), what equation enforces steady-state mass conservation?",
      "options": [
        "S + v = 1",
        "S / v = Km",
        "S · v = 0 (stoichiometric matrix times flux vector equals zero)",
        "det(S) = 0"
      ],
      "correct": 2,
      "explanation": "In FBA, the time derivative of metabolite concentrations is given by dC/dt = S * v. At metabolic steady state, intermediate concentrations remain constant (dC/dt = 0), leading to the fundamental system of linear equations S * v = 0, where S is the m x n stoichiometric matrix and v is the flux vector.",
      "topic": "Metabolic Modeling",
      "difficulty": "Easy"
    },
    {
      "id": "MET-051",
      "question": "Which mass analyzer achieves ultra-high resolving power (>1,000,000) to resolve fine isotopic splits?",
      "options": [
        "Fourier Transform Ion Cyclotron Resonance (FT-ICR)",
        "Single Quadrupole Mass Filter",
        "Short-path Time-of-Flight (TOF)",
        "Linear Quadrupole Ion Trap"
      ],
      "correct": 0,
      "explanation": "FT-ICR instruments utilize high-field superconducting magnets (e.g., 7-21 Tesla) to measure ion cyclotron resonance frequencies over long transient acquisition times, routinely achieving resolving powers exceeding 10^6, resolving sub-millidalton mass differences like 13C vs 15N splits.",
      "topic": "Mass Spectrometry Instrumentation",
      "difficulty": "Easy"
    },
    {
      "id": "MET-052",
      "question": "Pro-atherogenic TMAO is formed in the liver from trimethylamine (TMA). What is the source of TMA?",
      "options": [
        "Breakdown of branched-chain amino acids",
        "Mitochondrial synthesis from urea cycle intermediates",
        "Hemoglobin degradation in splenic macrophages",
        "Gut microbial cleavage of dietary choline and carnitine"
      ],
      "correct": 3,
      "explanation": "Dietary nutrients containing trimethylamine moieties (choline, phosphatidylcholine, carnitine) are cleaved by intestinal bacterial enzymes (e.g., choline TMA-lyase, CutC/D) to release gaseous TMA, which is absorbed into portal blood and oxidized to TMAO by flavin monooxygenase 3 (FMO3) in the liver.",
      "topic": "Host-Microbiome Co-metabolism",
      "difficulty": "Easy"
    },
    {
      "id": "MET-053",
      "question": "What distinct capability makes Capillary Electrophoresis coupled to Mass Spectrometry (CE-MS) particularly attractive for metabolomics?",
      "options": [
        "Superior separation of highly polar and charged metabolites (amino acids, nucleotides)",
        "Exclusive separation of non-polar triacylglycerols",
        "Operation without electrical voltages or sheath fluids",
        "Direct analysis of intact eukaryotic cells without extraction"
      ],
      "correct": 0,
      "explanation": "CE separates analytes in narrow capillaries under high electric fields based on their charge-to-hydrodynamic radius ratio. It excels at separating polar, charged metabolites (phosphorylated sugars, coenzyme A esters, nucleoside triphosphates) that lack retention on reversed-phase columns.",
      "topic": "Capillary Electrophoresis",
      "difficulty": "Easy"
    },
    {
      "id": "MET-054",
      "question": "In an OPLS-DA S-plot, what do the two axes—covariance p[1] and correlation p(corr)[1]—represent when identifying potential biomarkers?",
      "options": [
        "p[1] is retention time; p(corr)[1] is m/z",
        "p[1] is peak width; p(corr)[1] is signal-to-noise",
        "p[1] is sample size; p(corr)[1] is q-value",
        "p[1] shows contribution magnitude (covariance); p(corr)[1] shows reliability (correlation)"
      ],
      "correct": 3,
      "explanation": "In an S-plot, the X-axis (p[1], covariance) indicates the magnitude of the metabolite's contribution (fold change/abundance), while the Y-axis (p(corr)[1], correlation) indicates the reliability of the feature in distinguishing the classes. Biomarker candidates sit in the upper-right and lower-left wings (high magnitude, high reliability).",
      "topic": "Chemometrics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-055",
      "question": "What is 'in-source fragmentation' in ESI LC-MS metabolomics?",
      "options": [
        "Photolytic cleavage inside autosampler vials",
        "Premature dissociation of labile ions in the atmospheric-pressure ion transfer region",
        "Thermal breakdown of silica stationary phase",
        "Combustion of mobile-phase organic solvents"
      ],
      "correct": 1,
      "explanation": "Energetic collisions during ion desolvation and transfer through atmospheric pressure nozzles/funnels can cause fragile molecules (glucuronides, acylcarnitines, nucleotides) to fragment prematurely. These fragment ions appear at the parent's retention time and can be misidentified as discrete low-mass metabolites.",
      "topic": "Mass Spectrometry Artifacts",
      "difficulty": "Easy"
    },
    {
      "id": "MET-056",
      "question": "Why must biofluids like urine be buffered to a constant pH (e.g., pH 7.0–7.4) before 1H-NMR?",
      "options": [
        "To hydrolyze all proteins and peptides",
        "To precipitate salts that block NMR coils",
        "Because chemical shifts of ionizable metabolites vary strongly with pH",
        "To prevent spin-lattice relaxation (T1) of protons"
      ],
      "correct": 2,
      "explanation": "Chemical shifts in 1H-NMR are highly sensitive to electron density. Changes in pH alter the protonation state of carboxyl, amino, and imidazole groups (e.g., citrate, histidine), shifting resonance positions by up to several tenths of a ppm and severely impairing automated spectral alignment and compound identification.",
      "topic": "NMR Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-057",
      "question": "Which chemical feature defines the class of sphingolipids, distinguishing them from glycerophospholipids?",
      "options": [
        "A glycerol backbone esterified to three identical saturated fatty acid chains",
        "A core cyclopentanoperhydrophenanthrene four-ring nucleus",
        "A long-chain amino alcohol backbone linked to a fatty acid via an amide bond",
        "A central isoprenoid chain containing multiple alternating conjugated double bonds"
      ],
      "correct": 2,
      "explanation": "Unlike glycerolipids built on a 3-carbon glycerol backbone with ester linkages, sphingolipids are constructed upon a long-chain sphingoid base (e.g., sphingosine, 18 carbons), where a fatty acid is attached through an amide bond at C-2, and polar headgroups (phosphocholine, sugars) attach at C-1.",
      "topic": "Lipidomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-058",
      "question": "In Stable Isotope-Resolved Metabolomics, what is a 'mass isotopomer'?",
      "options": [
        "Molecules of a given compound that contain different numbers of isotopic atoms and thus differ in nominal molecular mass",
        "Isomers that possess identical elemental composition but differ in the spatial positioning of isotopic labels within the molecule",
        "Molecules that have identical stereochemical configurations but different biological functions",
        "Molecules that elute at identical retention times regardless of mobile phase composition"
      ],
      "correct": 0,
      "explanation": "Mass isotopomers (measured by MS) are species of a metabolite that differ in the total number of heavy isotopes incorporated, resulting in distinct nominal masses (m+0, m+1, m+2).",
      "topic": "Isotope Tracing",
      "difficulty": "Easy"
    },
    {
      "id": "MET-059",
      "question": "Compared to LC-MS, what represents the primary analytical disadvantage of 1H-NMR spectroscopy in untargeted biofluid metabolomics?",
      "options": [
        "Complete destruction of samples during measurement, preventing any subsequent re-analysis",
        "High compound-specific ionization variability requiring individual response curves for every metabolite",
        "Inability to analyze polar, water-soluble organic compounds",
        "Low sensitivity and congested spectral overlap in complex matrices"
      ],
      "correct": 3,
      "explanation": "1H-NMR has an intrinsically low sensitivity (LOD ~ 1-10 uM), missing trace signaling molecules, hormones, and secondary metabolites readily detected by LC-MS (LOD nM to pM). Additionally, the ~10 ppm 1H spectral window suffers from heavy signal crowding.",
      "topic": "NMR vs MS",
      "difficulty": "Easy"
    },
    {
      "id": "MET-060",
      "question": "Why is 70 eV electron energy standard for Electron Ionization (EI) in GC-MS reference libraries?",
      "options": [
        "It is the minimum energy to evaporate helium",
        "It yields reproducible, information-rich fragmentation patterns across instruments",
        "It prevents fragmentation to yield only [M]+ ions",
        "It breaks all bonds down to individual carbon atoms"
      ],
      "correct": 1,
      "explanation": "At 70 eV, the de Broglie wavelength of ionizing electrons matches intra-molecular bond distances, maximizing energy transfer and ionization cross-section. Crucially, 70 eV EI fragmentation patterns are reproducible across all commercial GC-MS instruments, enabling universal spectral library searching.",
      "topic": "Gas Chromatography",
      "difficulty": "Easy"
    },
    {
      "id": "MET-061",
      "question": "In untargeted LC-MS data processing, what is the role of the OBI-Warp algorithm implemented in tools like XCMS?",
      "options": [
        "Deconvolution of 1D 1H-NMR Lorentzian peaks",
        "Removal of high-frequency electrical spikes",
        "Prediction of column backpressure via van Deemter",
        "Non-linear retention time alignment across runs via dynamic time warping"
      ],
      "correct": 3,
      "explanation": "OBI-Warp (Ordered Bi-directional Alignment Algorithm) aligns chromatographic runs by comparing whole extracted ion chromatograms and applying dynamic time warping without relying on pre-identified feature peak lists, correcting non-linear retention time drift across batches.",
      "topic": "Metabolomic Informatics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-062",
      "question": "Under hypoxia, how do proliferating cells use reductive glutamine metabolism for lipid synthesis?",
      "options": [
        "Glutamine dimerizes directly into palmitate",
        "Glutamine -> α-ketoglutarate -> reductive carboxylation to citrate -> acetyl-CoA",
        "Glutamine converts to urea to donate two-carbon units",
        "Glutamine degrades exclusively into glycine"
      ],
      "correct": 1,
      "explanation": "Under hypoxia or ETC dysfunction, forward TCA cycle flux is suppressed. Cells reprogram metabolism by using cytosolic IDH1 (or mitochondrial IDH2) in reverse: reducing glutamine-derived alpha-ketoglutarate to isocitrate/citrate (consuming NADPH), which is cleaved by ATP-citrate lyase into acetyl-CoA for lipogenesis.",
      "topic": "Cellular Metabolism",
      "difficulty": "Easy"
    },
    {
      "id": "MET-063",
      "question": "Why are ion-pairing reagents like tributylamine (TBA) added in LC-MS of phosphorylated metabolites?",
      "options": [
        "They hydrolyze phosphates into neutral nucleosides",
        "They convert phosphates into TMS derivatives",
        "Lipophilic alkyl chains bind C18 while the positively charged amine pairs with negative phosphates",
        "They coat the detector to boost electron multiplier gain"
      ],
      "correct": 2,
      "explanation": "Phosphorylated metabolites have multiple negative charges and elute unretained in the void volume on standard C18 columns. Ion-pairing reagents like tributylamine pair their protonated tertiary ammonium cation with analyte phosphate anions, while their lipophilic butyl chains partition into the C18 stationary phase.",
      "topic": "Chromatographic Separation",
      "difficulty": "Easy"
    },
    {
      "id": "MET-064",
      "question": "What causes 'redundant features' that inflate untargeted LC-MS peak counts if not deconvoluted?",
      "options": [
        "Isotope peaks, adducts, multimers, and in-source fragments from the same metabolite",
        "Photons from the autosampler LED",
        "Radiofrequencies from laboratory Wi-Fi",
        "Transmutation of 12C into 13C during chromatography"
      ],
      "correct": 0,
      "explanation": "A single biological metabolite can yield dozens of analytical features in LC-MS: natural isotopes (M+1, M+2), adducts ([M+H]+, [M+Na]+, [M+NH4]+), multimers ([2M+H]+), and in-source fragments. Software like CAMERA or cliqueMS groups these co-eluting features into a single compound spectrum.",
      "topic": "Metabolomic Informatics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-065",
      "question": "Which secondary bile acids are formed in the colon via bacterial 7α-dehydroxylation of primary bile acids?",
      "options": [
        "Glycocholic and taurocholic acids",
        "Deoxycholic and lithocholic acids",
        "Hyocholic and muricholic acids",
        "Biliverdin and stercobilin"
      ],
      "correct": 1,
      "explanation": "Primary bile acids (cholic acid and chenodeoxycholic acid) synthesized by the liver are deconjugated and subsequently 7alpha-dehydroxylated by colonic gut bacteria (such as Clostridium scindens) to yield the secondary bile acids deoxycholic acid (DCA) and lithocholic acid (LCA).",
      "topic": "Host-Microbiome Co-metabolism",
      "difficulty": "Easy"
    },
    {
      "id": "MET-066",
      "question": "Why is butylated hydroxytoluene (BHT) frequently added to organic extraction solvents prior to lipidomic tissue homogenization?",
      "options": [
        "To cleave sphingolipid headgroups",
        "To serve as an internal standard co-eluting with cholesterol",
        "To act as an antioxidant preventing ex vivo peroxidation of polyunsaturated fatty acids",
        "To denature stainless-steel homogenizer blades"
      ],
      "correct": 2,
      "explanation": "Polyunsaturated fatty acids (PUFAs) in glycerophospholipids and free fatty acids are highly susceptible to free radical-mediated autoxidation during tissue disruption and processing. BHT is a lipophilic phenolic antioxidant that quenches peroxyl radicals, preventing artifactual lipid oxidation.",
      "topic": "Sample Preparation",
      "difficulty": "Easy"
    },
    {
      "id": "MET-067",
      "question": "Which 1H-NMR pulse sequence uses weak RF presaturation to suppress the ~55 M water signal in plasma?",
      "options": [
        "1D NOESY-presat",
        "Solid-state CPMAS",
        "Adiabatic inversion-recovery echo",
        "Inverse heteronuclear J-resolved spectroscopy"
      ],
      "correct": 0,
      "explanation": "The 1D NOESY presaturation experiment (noesygppr1d) applies selective low-power RF irradiation at the water resonance frequency (4.7 ppm) during the relaxation delay and mixing time, suppressing the enormous solvent signal by orders of magnitude while preserving baseline flatness for metabolite quantification.",
      "topic": "NMR Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-068",
      "question": "In tandem mass spectrometry, how does Collision-Induced Dissociation (CID) induce fragmentation of metabolite precursor ions?",
      "options": [
        "By passing ions through a magnetic field that strips core electrons from nitrogen atoms",
        "By exposing ions to a high-intensity 193 nm excimer UV laser beam",
        "By capturing thermal electrons to induce radical-directed cleavage",
        "By colliding accelerated ions with inert neutral target gas molecules"
      ],
      "correct": 3,
      "explanation": "In CID (or CAD), precursor ions are accelerated by an electrical potential and collide with neutral gas molecules (Ar, N2, He). A fraction of the kinetic energy is converted into internal vibrational energy of the ion, exciting bonds above their dissociation threshold to induce unimolecular fragmentation.",
      "topic": "Mass Spectrometry Instrumentation",
      "difficulty": "Easy"
    },
    {
      "id": "MET-069",
      "question": "In metabolomics volcano plot visualization, what metrics are plotted on the X and Y axes?",
      "options": [
        "Log2 fold change (X-axis) versus -Log10 p-value or q-value (Y-axis)",
        "Retention time (X-axis) versus mass-to-charge ratio (Y-axis)",
        "Principal Component 1 (X-axis) versus Principal Component 2 (Y-axis)",
        "Peak width (X-axis) versus signal-to-noise ratio (Y-axis)"
      ],
      "correct": 0,
      "explanation": "A volcano plot combines biological effect size and statistical significance: the X-axis plots log2 fold change (magnitude and direction of metabolite concentration difference), while the Y-axis plots -log10(p-value), displaying the most significantly altered biomarkers in the upper corners.",
      "topic": "Statistical Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-070",
      "question": "In diagnostic biomarker validation, an Area Under the Receiver Operating Characteristic Curve (ROC-AUC) of 1.0 indicates:",
      "options": [
        "A completely non-informative biomarker performing no better than random guessing",
        "That the metabolite concentration is perfectly identical between cases and controls",
        "That 100% of the sample measurements were corrupted by instrument background noise",
        "Perfect diagnostic accuracy with 100% sensitivity and 100% specificity across all decision thresholds"
      ],
      "correct": 3,
      "explanation": "The ROC curve plots sensitivity (true positive rate) against 1 - specificity (false positive rate). An AUC of 0.5 represents a random test with no predictive ability, whereas an AUC of 1.0 represents ideal, flawless discrimination between disease and healthy control cohorts.",
      "topic": "Biomarker Discovery",
      "difficulty": "Easy"
    },
    {
      "id": "MET-071",
      "question": "Which plant pathway uses erythrose-4-phosphate and PEP to synthesize chorismate for aromatic compounds?",
      "options": [
        "Mevalonate pathway",
        "Shikimate pathway",
        "Calvin-Benson-Bassham cycle",
        "MEP pathway"
      ],
      "correct": 1,
      "explanation": "The shikimate pathway (absent in animals, present in plants and microorganisms) condenses phosphoenolpyruvate with erythrose-4-phosphate to synthesize chorismate. Chorismate is the key branch-point intermediate leading to phenylalanine, tyrosine, tryptophan, flavonoids, tannins, and lignin precursors.",
      "topic": "Plant Specialized Metabolism",
      "difficulty": "Easy"
    },
    {
      "id": "MET-072",
      "question": "How does Precursor Ion Scanning (PIS) on a triple quadrupole detect all PC and SM lipid species?",
      "options": [
        "Both Q1 and Q3 scan identically with no collision gas",
        "Q1 is fixed at m/z 184.1 while Q3 scans acyl fragments",
        "Q1 scans precursor masses while Q3 is fixed on the m/z 184.1 phosphocholine fragment",
        "Q2 traps ions and ejects them by chirality"
      ],
      "correct": 2,
      "explanation": "All choline-containing phospholipids (PC, SM, lyso-PC) fragment under positive ESI collision-induced dissociation to produce an intense, characteristic phosphocholine headgroup cation at m/z 184.07. By setting Q3 to monitor m/z 184.1 while Q1 scans across the precursor m/z range, only choline lipids are detected.",
      "topic": "Lipidomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-073",
      "question": "Why is the regular injection of solvent blanks (e.g., pure solvent without biological sample) critical in untargeted LC-MS workflows?",
      "options": [
        "To recalibrate the RF quadrupole voltages automatically before each biological injection",
        "To regenerate the stationary phase by stripping covalently bonded alkyl chains",
        "To detect chromatographic carryover from previous samples",
        "To clean the electron multiplier detector by direct solvent washing"
      ],
      "correct": 2,
      "explanation": "Solvent blanks reveal analytical artifacts including carryover of lipophilic metabolites stuck to injection valves, chemical impurities in LC-MS solvents, column bleed, and contaminants leached from plastic tips/tubing (e.g., phthalates, PEG polymers), allowing their subtraction before statistical analysis.",
      "topic": "Quality Assurance & QC",
      "difficulty": "Easy"
    },
    {
      "id": "MET-074",
      "question": "Why does washing harvested microbial cells with cold hypotonic buffer cause intracellular metabolite loss?",
      "options": [
        "Cold and osmotic shock permeabilize membranes, causing metabolite leakage",
        "Water completely dissolves peptidoglycan cell walls",
        "Cytosolic amino acids immediately dimerize",
        "Extracellular nutrients are enzymatically phosphorylated"
      ],
      "correct": 0,
      "explanation": "Exposing warm microbial cells to abrupt temperature drops ('cold shock') or low osmolarity buffers ('osmotic shock') disrupts membrane bilayer integrity and activates mechanosensitive channels, causing rapid leakage of high-turnover intracellular pools into the supernatant, invalidating endometabolome data.",
      "topic": "Sample Preparation",
      "difficulty": "Easy"
    },
    {
      "id": "MET-075",
      "question": "Which open-access database is curated specifically for plant/microbial natural products and their taxonomy?",
      "options": [
        "RCSB Protein Data Bank",
        "Ensembl Genome Browser",
        "OMIM database",
        "KNApSAcK database"
      ],
      "correct": 3,
      "explanation": "KNApSAcK is a comprehensive species-metabolite relationship database specifically detailing specialized (secondary) metabolites across plants, microorganisms, and fungi, linking chemical structures with their taxonomic biological origins.",
      "topic": "Metabolomic Databases",
      "difficulty": "Easy"
    },
    {
      "id": "MET-076",
      "question": "In cell culture metabolomics, what is the 'metabolic footprint' (exometabolome profiling)?",
      "options": [
        "Physical bench space of the HPLC instrument",
        "Quantitative profiling of metabolites consumed from and secreted into growth medium",
        "Total genomic DNA per million cells",
        "Cell membrane stiffness measured by AFM"
      ],
      "correct": 1,
      "explanation": "Metabolic footprinting (or exometabolomics) analyzes the extracellular nutrient consumption (e.g., glucose, glutamine uptake) and waste/product secretion (e.g., lactate, alanine, secondary metabolites) in spent cell culture media, providing non-invasive insights into dynamic cellular metabolic states.",
      "topic": "Cell Culture Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-077",
      "question": "In 2D NMR metabolomics, what information does a Total Correlation Spectroscopy (TOCSY) experiment provide?",
      "options": [
        "Distance restraints between protons located on opposite ends of a macromolecule through dipolar relaxation",
        "Measurement of the translational diffusion coefficient of intact organelles",
        "Direct one-bond correlations between 1H and 15N nuclei",
        "Cross-peaks correlating all protons that belong to the same scalar-coupled spin system"
      ],
      "correct": 3,
      "explanation": "TOCSY uses an isotropic mixing sequence (e.g., DIPSI or MLEV) to propagate magnetization throughout an entire scalar-coupled spin system via homonuclear relays. This creates cross-peaks between all protons belonging to an uninterrupted chemical network (e.g., all protons within an amino acid residue or sugar ring).",
      "topic": "NMR Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-078",
      "question": "Why is ammonium hydroxide or ammonium bicarbonate added to mobile phases in negative-mode ESI LC-MS?",
      "options": [
        "To convert organic acids into neutral esters",
        "To maintain alkaline pH for deprotonation into negative ions while remaining volatile",
        "To oxidatively cleave fatty acid double bonds",
        "To prevent water vaporization in the source"
      ],
      "correct": 1,
      "explanation": "In negative ESI mode, analytes must form negative ions (typically by losing a proton, [M-H]-). Basic volatile additives like ammonium hydroxide or ammonium bicarbonate elevate mobile phase pH above the pKa of organic carboxylic and phosphoric acids, driving complete deprotonation without leaving non-volatile residue.",
      "topic": "Chromatographic Solvents",
      "difficulty": "Easy"
    },
    {
      "id": "MET-079",
      "question": "In Principal Component Analysis (PCA), what does a Scree plot display?",
      "options": [
        "Retention time versus column backpressure",
        "Distribution of missing values across samples",
        "Eigenvalues (variance explained) plotted against principal component numbers",
        "Detector temperature versus baseline noise"
      ],
      "correct": 2,
      "explanation": "A Scree plot displays the variance (eigenvalue) captured by each successive principal component in descending order. Analysts look for the 'elbow' or inflection point where the curve flattens out, indicating that subsequent components capture primarily random background noise rather than meaningful biological structure.",
      "topic": "Chemometrics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-080",
      "question": "What is the biological role of acylcarnitines, which are key diagnostic metabolites profiled in metabolomic screening?",
      "options": [
        "Transporting long-chain fatty acids into mitochondria for beta-oxidation",
        "Serving as precursors for nucleolar rRNA synthesis",
        "Acting as post-synaptic cholinergic neurotransmitters",
        "Stabilizing actin microfilaments during cytokinesis"
      ],
      "correct": 0,
      "explanation": "Long-chain acyl-CoA molecules cannot directly cross the inner mitochondrial membrane. Carnitine palmitoyltransferase 1 (CPT1) conjugates fatty acyl groups to carnitine, forming acylcarnitines that traverse the membrane via carnitine-acylcarnitine translocase for subsequent beta-oxidation inside the mitochondrial matrix.",
      "topic": "Lipid Metabolism",
      "difficulty": "Easy"
    },
    {
      "id": "MET-081",
      "question": "When tracing cancer metabolism with [U-13C]-glucose, what does the detection of fully labeled m+3 serine indicate?",
      "options": [
        "Catabolism of dietary serine via the urea cycle",
        "De novo serine synthesis from glycolytic 3-phosphoglycerate",
        "Degradation of collagen peptides",
        "Pyruvate decarboxylation by PDH"
      ],
      "correct": 1,
      "explanation": "In the serine synthesis pathway, glycolytic 3-phosphoglycerate (3-PG, 3 carbons) is converted by PHGDH, PSAT1, and PSPH into serine. If [U-13C]-glucose is the substrate, 3-PG is fully labeled (m+3), and subsequent transamination and dephosphorylation yield m+3 serine without carbon loss.",
      "topic": "Isotope Tracing",
      "difficulty": "Easy"
    },
    {
      "id": "MET-082",
      "question": "In high-resolution mass spectrometry, what is the 'mass defect' of an atomic nucleus or molecule?",
      "options": [
        "The mechanical loss of ions colliding with quadrupole rods during mass filtering",
        "The shift in chromatographic retention time caused by column contamination",
        "The difference between its exact monoisotopic mass and its nominal integer mass number",
        "The electronic detector dead-time during intense ion bursts"
      ],
      "correct": 2,
      "explanation": "The mass defect is defined as the difference between exact monoisotopic mass and nominal integer mass (e.g., 1H exact mass is 1.007825 Da, mass defect = +0.007825 Da; 16O is 15.994915 Da, mass defect = -0.005085 Da). Mass defect filtering is used to screen specific compound classes (e.g., halogenated xenobiotics or lipids).",
      "topic": "Mass Spectrometry Principles",
      "difficulty": "Easy"
    },
    {
      "id": "MET-083",
      "question": "How does Paternò-Büchi photochemical derivatization locate double bonds in lipidomics MS/MS?",
      "options": [
        "UV-activated ketone adds across the double bond to form an oxetane ring that cleaves diagnostically",
        "Deuterium gas reduces all double bonds to single bonds",
        "It thermally desorbs lipids without high voltage",
        "It hydrolyzes all ester linkages to free glycerol"
      ],
      "correct": 0,
      "explanation": "The Paternò-Büchi reaction uses UV light (254 nm) to induce a photochemical [2+2] cycloaddition between a reagent ketone and lipid C=C double bonds, yielding an oxetane ring. During subsequent collision-induced dissociation, the oxetane ring cleaves regiospecifically, producing fragment ions that unequivocally locate the double bond.",
      "topic": "Lipidomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-084",
      "question": "Why must plasma, serum, and urine samples be stored at -80°C rather than -20°C for long-term metabolomics?",
      "options": [
        "Stable isotopes decay into radioactive nuclides at -20°C",
        "Metabolite glass transitions occur only above -10°C",
        "Water expands below -40°C and pulverizes molecules",
        "Residual enzymatic activity and spontaneous oxidation continue at -20°C"
      ],
      "correct": 3,
      "explanation": "At -20°C, unfrozen micro-pockets of concentrated solute remain liquid, and enzymes (such as lipases, esterases, and phosphatases) retain substantial catalytic activity. Over weeks to months at -20°C, metabolites undergo degradation, oxidation, and hydrolysis. Deep freezing at -80°C or below arrests these processes.",
      "topic": "Sample Preparation",
      "difficulty": "Easy"
    },
    {
      "id": "MET-085",
      "question": "How does Higher-energy Collisional Dissociation (HCD) in Orbitraps differ from ion-trap resonant CID?",
      "options": [
        "HCD is beam-type dissociation in a multipole collision cell without low-mass cutoff",
        "HCD uses gamma rays instead of collision gas",
        "HCD fragments ions using magnetic induction in a flight tube",
        "HCD only fragments singly charged anions"
      ],
      "correct": 0,
      "explanation": "Traditional resonant CID in ion traps excites ions at a specific resonance frequency, preventing trapping of fragments with m/z < 1/3 of the precursor (1/3 cutoff rule). HCD is a beam-type dissociation occurring in a multipole collision cell, trapping and transmitting all fragment ions down to low m/z into the Orbitrap.",
      "topic": "Mass Spectrometry Instrumentation",
      "difficulty": "Easy"
    },
    {
      "id": "MET-086",
      "question": "Which central metabolite links glycolysis, the pentose phosphate pathway, and glycogen synthesis?",
      "options": [
        "Succinyl-CoA",
        "Phosphoenolpyruvate (PEP)",
        "Oxaloacetate",
        "Glucose-6-phosphate (G6P)"
      ],
      "correct": 3,
      "explanation": "Upon phosphorylation of glucose by hexokinase/glucokinase, glucose-6-phosphate (G6P) sits at the critical metabolic nexus: it can enter glycolysis (via phosphoglucose isomerase), the pentose phosphate pathway (via G6PDH), glycogen synthesis (via phosphoglucomutase), or the hexosamine pathway (via fructose-6-phosphate).",
      "topic": "Central Metabolism",
      "difficulty": "Easy"
    },
    {
      "id": "MET-087",
      "question": "What is the purpose of a permutation test when validating supervised multivariate models like PLS-DA in metabolomics?",
      "options": [
        "Randomly removes peaks to speed up matrix inversion",
        "Tests model significance by randomly shuffling class labels and comparing Q2/R2",
        "Converts 2D NMR peaks into 3D electron density contours",
        "Calculates Gibbs free energy of all pathways"
      ],
      "correct": 1,
      "explanation": "Supervised PLS-DA easily overfits data, generating apparent group separation even on random numbers. In a permutation test, class labels Y are randomly scrambled while keeping the metabolome data X fixed. Recalculating R2 and Q2 for hundreds of scrambled permutations proves whether the original model is genuinely predictive.",
      "topic": "Multivariate Validation",
      "difficulty": "Easy"
    },
    {
      "id": "MET-088",
      "question": "Why can urinary creatinine normalization introduce bias in clinical metabolomics studies?",
      "options": [
        "Creatinine evaporates rapidly during thawing",
        "Creatinine permanently clogs C18 columns",
        "Creatinine excretion varies with muscle mass, age, sex, and kidney function",
        "Creatinine cannot be detected by MS or NMR"
      ],
      "correct": 2,
      "explanation": "Although commonly used to adjust for variable urine hydration, creatinine excretion is not biologically constant: it depends heavily on lean muscle mass, age, sex, ethnic background, meat consumption, and glomerular filtration rate. Normalizing by creatinine can introduce false associations across heterogeneous populations.",
      "topic": "Clinical Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-089",
      "question": "What is the main analytical limitation of GC-MS compared to LC-MS in untargeted metabolomics?",
      "options": [
        "GC-MS cannot resolve structural isomers",
        "GC-MS lacks reproducible fragmentation spectra",
        "Analytes must be volatile and thermally stable (often requiring derivatization)",
        "Helium carrier gas reacts covalently with metabolites"
      ],
      "correct": 2,
      "explanation": "GC-MS operates in the gas phase at high temperatures (up to 300°C). Consequently, analytes must be volatile and thermally robust. Large metabolites, complex intact lipids, oligosaccharides, nucleotides, and fragile conjugates cannot be vaporized without decomposing, rendering them inaccessible to GC-MS.",
      "topic": "Analytical Platforms",
      "difficulty": "Easy"
    },
    {
      "id": "MET-090",
      "question": "In electrospray mass spectrometry, what is an 'adduct ion'?",
      "options": [
        "An ion formed by non-covalent association of a neutral analyte with a solution ion (e.g., Na+)",
        "A covalent dimer formed by UV crosslinking",
        "A fragment ion from cosmic ray bombardment",
        "An artifact from carrier gas condensing on the detector"
      ],
      "correct": 0,
      "explanation": "Electrospray ionization produces ions by desolvating charged droplets. In addition to protonation ([M+H]+) or deprotonation ([M-H]-), analyte molecules associate with ubiquitous electrolyte cations or anions in the solvent to form adducts such as [M+Na]+, [M+K]+, [M+NH4]+, or [M+HCOO]-.",
      "topic": "Mass Spectrometry Principles",
      "difficulty": "Easy"
    },
    {
      "id": "MET-091",
      "question": "When tracing the TCA cycle with [U-13C]-glucose, what citrate isotopomer forms in the first turn via PDH?",
      "options": [
        "m+6 citrate",
        "m+1 citrate from transamination",
        "m+5 citrate from CO loss",
        "m+2 citrate from condensation of [1,2-13C2]-acetyl-CoA with unlabeled oxaloacetate"
      ],
      "correct": 3,
      "explanation": "[U-13C]-glucose generates [U-13C]-pyruvate (m+3). Pyruvate dehydrogenase decarboxylates this pyruvate, releasing unlabeled/labeled CO2 and producing [1,2-13C2]-acetyl-CoA (m+2). Condensation of this m+2 acetyl-CoA with unlabeled oxaloacetate (m+0) catalyzed by citrate synthase yields m+2 citrate.",
      "topic": "Isotope Tracing",
      "difficulty": "Easy"
    },
    {
      "id": "MET-092",
      "question": "In metabolomics data normalization, how is 'Auto-scaling' (Unit Variance scaling) mathematically performed on a data matrix?",
      "options": [
        "Dividing each value by the row maximum",
        "Mean-centering each variable and dividing by its standard deviation",
        "Taking the natural log without centering",
        "Dividing each peak area by total sample peak sum"
      ],
      "correct": 1,
      "explanation": "Auto-scaling (UV scaling) mean-centers each metabolite variable (subtracting the variable mean) and divides by its standard deviation (s). This scales all metabolites to have a mean of 0 and a variance/standard deviation of 1, allowing low-abundance and high-abundance metabolites to contribute equally to multivariate models.",
      "topic": "Data Preprocessing",
      "difficulty": "Easy"
    },
    {
      "id": "MET-093",
      "question": "Which human biofluid contains the greatest diversity of xenobiotics, dietary compounds, and gut metabolites?",
      "options": [
        "Cerebrospinal fluid (CSF)",
        "Synovial fluid",
        "Aqueous humor",
        "Urine"
      ],
      "correct": 3,
      "explanation": "While blood plasma is homeostatically buffered to maintain physiological stability, urine functions as the primary excretory pathway for hydrophilic end products, foreign xenobiotics, phase II drug conjugates, dietary phytochemical metabolites, and microbial co-metabolites, resulting in immense chemical diversity.",
      "topic": "Biofluid Characteristics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-094",
      "question": "How is the mass measurement error of a high-resolution mass spectrometer calculated in parts-per-million (ppm)?",
      "options": [
        "Error (ppm) = [(Experimental Mass * Theoretical Mass) / 10^6]",
        "Error (ppm) = [(Experimental Mass - Theoretical Mass) / Theoretical Mass] * 10^6",
        "Error (ppm) = [(Theoretical Mass - Experimental Mass) / Peak Width] * 100",
        "Error (ppm) = [Signal Intensity / Background Noise] * 10^6"
      ],
      "correct": 1,
      "explanation": "Mass accuracy reflects the deviation between experimental measured mass and theoretical exact monoisotopic mass, normalized in parts-per-million: Delta m / m * 10^6 = (m_exp - m_theor) / m_theor * 10^6. Modern HRMS (Q-TOF, Orbitrap) typically achieve <3-5 ppm accuracy.",
      "topic": "Mass Spectrometry Calculations",
      "difficulty": "Easy"
    },
    {
      "id": "MET-095",
      "question": "Why are stable isotope-labeled internal standards (e.g., 13C/15N analogs) spiked before LC-MS extraction?",
      "options": [
        "They cleave native metabolites for fluorometry",
        "They inhibit bacterial growth in autosampler vials",
        "They share identical extraction and chromatographic behavior to correct for matrix effects",
        "They cool the mass spectrometer source"
      ],
      "correct": 2,
      "explanation": "A stable isotope-labeled internal standard (e.g., 13C-glucose for glucose) has identical physical and chemical properties and co-elutes with the target analyte, experiencing the exact same matrix suppression and extraction losses, while being resolved in the mass spectrometer by its mass difference, ensuring absolute quantitative accuracy.",
      "topic": "Quantitative Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-096",
      "question": "Which technique uses laser desorption with matrix on intact tissue sections to map metabolite spatial distribution?",
      "options": [
        "MALDI Mass Spectrometry Imaging (MALDI-MSI)",
        "Capillary zone electrophoresis",
        "Differential scanning calorimetry",
        "Hydrophilic interaction column chromatography"
      ],
      "correct": 0,
      "explanation": "MALDI Mass Spectrometry Imaging coats fresh-frozen tissue sections with a chemical matrix (e.g., DHB, 9-AA) that absorbs UV laser pulses. Rastering the laser across the tissue grid generates localized mass spectra, producing 2D false-color ion intensity maps that correlate metabolite abundance with histological architecture.",
      "topic": "Spatial Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-097",
      "question": "Odd-chain fatty acids (C15:0 and C17:0) in human blood lipidomics primarily serve as biomarkers for:",
      "options": [
        "Severe omega-3 fatty acid deficiency",
        "Dietary intake of dairy fat and ruminant meat",
        "Peroxisomal alpha-oxidation failure",
        "Exclusive refined cane sugar intake"
      ],
      "correct": 1,
      "explanation": "Mammalian de novo fatty acid synthesis predominantly produces even-chain fatty acids via acetyl-CoA (2-carbon units). Odd-chain fatty acids (C15:0, C17:0) are synthesized by rumen bacterial fermentation of plant fiber into propionate (3-carbon primer) and incorporated into dairy fat and meat, making them validated nutritional biomarkers.",
      "topic": "Lipidomics & Nutrition",
      "difficulty": "Easy"
    },
    {
      "id": "MET-098",
      "question": "The 'Warburg Effect' (aerobic glycolysis), a classical metabolic hallmark of cancer cells, is characterized by:",
      "options": [
        "Complete shutdown of glycolysis and reliance on fatty acid oxidation",
        "Oxidation of glutamine directly into nitrogen gas",
        "High glucose uptake and lactate fermentation even with ample oxygen",
        "ATP synthesis via anaerobic cholesterol fermentation"
      ],
      "correct": 2,
      "explanation": "First observed by Otto Warburg in the 1920s, proliferating cancer cells markedly upregulate glucose uptake and glycolytic flux, fermenting pyruvate into lactate rather than oxidizing it in the mitochondria even under normoxic conditions (aerobic glycolysis), rapidly generating ATP and biosynthetic intermediates.",
      "topic": "Cancer Metabolism",
      "difficulty": "Easy"
    },
    {
      "id": "MET-099",
      "question": "In 1H-NMR metabolomics, what is the purpose of adding deuterated water (D2O) to aqueous biofluid samples?",
      "options": [
        "To provide a field-frequency lock signal and reduce solvent 1H background",
        "To act as a suicide inhibitor of mammalian enzymes",
        "To precipitate all nucleic acids",
        "To convert metabolites into heavy isotopes for MS"
      ],
      "correct": 0,
      "explanation": "NMR spectrometers utilize the deuterium (2H) resonance frequency of D2O as an internal 'lock' to monitor and automatically correct for drift in the superconducting magnetic field during acquisition. Replacing a portion of H2O with D2O also marginally reduces the massive solvent 1H signal.",
      "topic": "NMR Metabolomics",
      "difficulty": "Easy"
    },
    {
      "id": "MET-100",
      "question": "In systems biology, how does 'Top-down' metabolomics integration differ from 'Bottom-up' modeling?",
      "options": [
        "Top-down uses UV spectrophotometry; bottom-up uses X-ray crystallography",
        "Top-down analyzes gas-phase metabolites; bottom-up analyzes solids",
        "Top-down applies only to plants; bottom-up applies only to viruses",
        "Top-down infers network behavior from global profiling; bottom-up builds kinetic models from enzyme parameters"
      ],
      "correct": 3,
      "explanation": "Top-down metabolomics takes a holistic, data-driven approach: it profiles global metabolomes (untargeted MS/NMR) to identify phenotypes, perturbed pathways, and biomarkers without prior assumptions. Bottom-up modeling builds mathematical/kinetic simulations (e.g., differential equations of enzyme kinetics) from individual components upward to predict system-level behaviors.",
      "topic": "Systems Biology",
      "difficulty": "Easy"
    }
  ]
};
