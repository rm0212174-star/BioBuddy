/**
 * BioBuddy - Proteomics Question Bank
 * Exactly 100 Beginner-Friendly, Clear & Practical MCQs
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["proteomics"] = {
  "subjectId": "proteomics",
  "subjectName": "Proteomics",
  "category": "Core Molecular & Cellular",
  "total": 100,
  "questions": [
    {
      "id": "PRT-001",
      "question": "What is the cleavage specificity of trypsin in bottom-up proteomics?",
      "options": [
        "N-terminal to hydrophobic residues (Leu, Ile, Val)",
        "C-terminal to Lysine and Arginine (unless followed by Proline)",
        "C-terminal to Aspartate and Glutamate",
        "Non-specifically at aromatic amino acids"
      ],
      "correct": 1,
      "explanation": "Trypsin specifically hydrolyzes peptide bonds at the carboxyl side of basic amino acids Lysine and Arginine. However, if either is followed immediately by a Proline residue (Lys-Pro or Arg-Pro), steric hindrance prevents cleavage.",
      "topic": "Sample Preparation",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-002",
      "question": "In 2D-PAGE, what properties separate proteins in the first and second dimensions?",
      "options": [
        "1st: Sedimentation coefficient; 2nd: Isoelectric point",
        "1st: Molecular mass; 2nd: Hydrophobicity",
        "1st: Isoelectric point (IEF); 2nd: Molecular weight (SDS-PAGE)",
        "1st: Net positive charge; 2nd: UV absorbance at 280 nm"
      ],
      "correct": 2,
      "explanation": "In 2D-PAGE, proteins are first separated by charge along an immobilized pH gradient strip according to their isoelectric points (IEF). The strip is then equilibrated with SDS and electrophoresed perpendicularly on a polyacrylamide gel, separating by molecular weight.",
      "topic": "2D-PAGE",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-003",
      "question": "Which diagnostic ion series are predominantly formed by CID fragmentation of peptides?",
      "options": [
        "b-ions (N-terminal) and y-ions (C-terminal)",
        "c-ions and z-ions from N-Calpha cleavage",
        "a-ions and x-ions from electron capture",
        "d-ions and w-ions from UV photodissociation"
      ],
      "correct": 0,
      "explanation": "Low-energy collision-induced dissociation (CID) and higher-energy collisional dissociation (HCD) primarily cleave the peptide amide bond (CO-NH), generating complementary b-type ions (retaining the charge at the N-terminus) and y-type ions (retaining the charge at the C-terminus).",
      "topic": "Tandem Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-004",
      "question": "How does an Orbitrap mass analyzer measure the mass-to-charge ratio (m/z) of ions?",
      "options": [
        "Filtering resonant ion trajectories in a quadrupole field",
        "Measuring flight time through a field-free drift tube",
        "Deflecting ions in a static magnetic sector",
        "Measuring axial oscillation frequency around a central spindle via Fourier transform"
      ],
      "correct": 3,
      "explanation": "In an Orbitrap, ions are trapped in electrostatic orbits around a central spindle-shaped electrode. The harmonic frequency of axial oscillations along the spindle is strictly inversely proportional to the square root of m/z, detected as image currents and converted by Fourier transform into ultra-high-resolution spectra.",
      "topic": "Mass Analyzers",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-005",
      "question": "What is the key difference between DDA and DIA (SWATH-MS) acquisition modes?",
      "options": [
        "DDA fragments top intense precursors; DIA fragments all ions in wide m/z windows",
        "DDA uses radioactive isotopes; DIA is non-radioactive",
        "DDA skips MS2 scans; DIA collects only MS2 scans",
        "DIA analyzes single peptides; DDA analyzes complex mixtures"
      ],
      "correct": 0,
      "explanation": "DDA dynamically picks the top most abundant precursor ions from an MS1 survey scan for sequential MS2 fragmentation. In contrast, DIA (e.g., SWATH) systematically steps through broad precursor m/z windows (e.g., 25 Da wide), fragmenting all concurrent ions simultaneously to eliminate missing values.",
      "topic": "Acquisition Modes",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-006",
      "question": "In SILAC, which essential amino acids are commonly labeled with heavy 13C/15N isotopes?",
      "options": [
        "Tryptophan and Histidine",
        "Alanine and Glycine",
        "Cysteine and Methionine",
        "Lysine and Arginine"
      ],
      "correct": 3,
      "explanation": "SILAC incorporates stable heavy isotopes of Lysine (e.g., 13C6, 15N2-Lys) and Arginine (e.g., 13C6, 15N4-Arg) because tryptic digestion cleaves at Lys and Arg, ensuring virtually every resulting peptide (except the extreme C-terminal peptide) contains exactly one labeled heavy residue.",
      "topic": "Quantitative Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-007",
      "question": "In isobaric labeling (TMT/iTRAQ), when are quantitative reporter ions released?",
      "options": [
        "In the MS1 survey scan as mass offsets",
        "During MS2/MS3 fragmentation of the cleavable tag linker",
        "Before HPLC separation via UV absorbance",
        "During enzymatic digestion on spin columns"
      ],
      "correct": 1,
      "explanation": "Isobaric tags (TMT/iTRAQ) have identical overall mass in MS1, causing labeled peptide variants from different multiplexed samples to co-elute and produce a single MS1 peak. Upon collision-induced fragmentation (MS2 or MS3), the cleavable linker releases distinct low-mass reporter ions whose relative intensities reflect sample abundance.",
      "topic": "Quantitative Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-008",
      "question": "Which enrichment method is standardly used for global phosphoproteomics?",
      "options": [
        "Lectin concanavalin-A affinity chromatography",
        "Protein A/G agarose immunoaffinity purification",
        "TiO2 or Fe3+/Ti4+ Immobilized Metal Affinity Chromatography (IMAC)",
        "Hydrophobic interaction chromatography (HIC)"
      ],
      "correct": 2,
      "explanation": "Negatively charged phosphate groups on phosphorylated serine, threonine, and tyrosine residues chelate with high affinity to multivalent metal ions (Fe3+, Ti4+) immobilized on chelating resins (IMAC) or to titanium dioxide (TiO2) metal oxide surfaces under acidic loading conditions.",
      "topic": "Post-Translational Modifications",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-009",
      "question": "After tryptic digestion of ubiquitinated proteins, what remnant stays on the target lysine?",
      "options": [
        "A mono-phosphoester adduct (+79.97 Da)",
        "The full 76-amino acid ubiquitin chain",
        "A di-glycine (Gly-Gly) remnant (+114.04 Da)",
        "An acetyl group (+42.01 Da)"
      ],
      "correct": 2,
      "explanation": "Ubiquitin terminates in Arg-Gly-Gly. Trypsin cleaves after the Arg residue of ubiquitin, leaving the terminal Gly-Gly dipeptide covalently linked via an isopeptide bond to the ε-amino group of the target lysine (mass shift of +114.04 Da), creating a signature ubiquitin remnant motif.",
      "topic": "Ubiquitination",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-010",
      "question": "Which targeted MS method uses a triple quadrupole to monitor specific precursor-product pairs?",
      "options": [
        "Selected/Multiple Reaction Monitoring (SRM/MRM)",
        "Peptide Mass Fingerprinting (PMF)",
        "Top-down gas-phase unfolding",
        "Ion mobility spectrometry (FAIMS)"
      ],
      "correct": 0,
      "explanation": "In SRM/MRM on triple quadrupole instruments, Q1 acts as a mass filter for a specific precursor m/z, Q2 serves as the collision cell to induce fragmentation, and Q3 selectively filters a specific product ion transition, achieving attomole-level quantitative sensitivity.",
      "topic": "Targeted Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-011",
      "question": "Why is deep proteomic profiling of human blood plasma challenging without depletion?",
      "options": [
        "Plasma proteins are insoluble in aqueous buffers",
        "Plasma proteins lack Lysine and Arginine residues",
        "Plasma proteins cannot ionize via ESI",
        "A huge dynamic range dominated by albumin and immunoglobulins"
      ],
      "correct": 3,
      "explanation": "Human blood plasma spans over 10-12 orders of magnitude in protein concentration. The top 10-14 abundant proteins (dominated by human serum albumin at ~40 mg/mL and IgGs) represent >90% of total protein mass, swamping detection of low-abundance clinically relevant biomarkers.",
      "topic": "Clinical Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-012",
      "question": "What is the fundamental distinction between 'bottom-up' and 'top-down' proteomics?",
      "options": [
        "Bottom-up measures cytosolic proteins; top-down measures nuclear proteins",
        "Bottom-up digests proteins into peptides; top-down analyzes intact proteins",
        "Bottom-up uses NMR; top-down uses X-ray crystallography",
        "Bottom-up is native; top-down requires carboxymethylation"
      ],
      "correct": 1,
      "explanation": "Bottom-up proteomics (shotgun proteomics) proteolytically cleaves proteins into small peptides (typically 7-25 amino acids) prior to mass spectrometry, whereas top-down proteomics introduces whole intact proteins into the mass spectrometer to resolve proteoforms and combinatorial PTMs.",
      "topic": "Proteomic Strategies",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-013",
      "question": "In BioID/TurboID proximity labeling, what enzyme is fused to the bait protein?",
      "options": [
        "Alkaline phosphatase",
        "Horseradish peroxidase",
        "TEV protease",
        "A promiscuous bacterial biotin ligase (BirA*)"
      ],
      "correct": 3,
      "explanation": "BioID uses a mutant Escherichia coli biotin ligase (BirA R118G) that prematurely releases reactive biotinoyl-AMP intermediates, covalently tagging neighboring proteins within a ~10 nm radius in living cells, subsequently captured on streptavidin beads.",
      "topic": "Interactomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-014",
      "question": "In Label-Free Quantification (LFQ), what is the Extracted Ion Chromatogram (XIC) area metric?",
      "options": [
        "Integer count of MS2 spectra matched to a protein",
        "Integrated chromatographic peak area of a precursor ion over retention time",
        "Total UV absorbance at 214 nm in the HPLC flow cell",
        "Ratio of heavy to light isotope intensity in MS1"
      ],
      "correct": 1,
      "explanation": "XIC-based label-free quantification extracts the ion signal intensity of a specific precursor m/z over its HPLC chromatographic retention time window; the integrated area under the curve is directly proportional to peptide abundance across runs.",
      "topic": "Label-Free Quantification",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-015",
      "question": "Under what condition is Peptide Mass Fingerprinting (PMF) by MALDI-TOF most effective?",
      "options": [
        "Identifying novel proteins with no reference genome",
        "Analyzing unfractionated whole-cell lysates",
        "Identifying a single purified protein from a 2D gel spot",
        "Distinguishing isobaric Leu and Ile substitutions"
      ],
      "correct": 2,
      "explanation": "PMF matches experimentally determined monoisotopic masses of tryptic fragments against theoretical digests from protein sequence databases. It requires clean, isolated proteins (e.g., excised 2D-PAGE spots); complex multi-protein mixtures yield overlapping masses that produce ambiguous database hits.",
      "topic": "Peptide Mass Fingerprinting",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-016",
      "question": "Why is Lys-C often paired with trypsin in tandem protein digestion protocols?",
      "options": [
        "Lys-C stays active in 8 M urea to cleave tightly folded proteins",
        "Lys-C cleaves disulfide bonds without DTT",
        "Lys-C hydrolyzes acidic residues to neutralize charges",
        "Lys-C labels peptide N-termini with isobaric tags"
      ],
      "correct": 0,
      "explanation": "Lys-C is exceptionally resilient to denaturants such as 8 M urea. Performing an initial Lys-C digest allows proteins to be cleaved while fully denatured. Subsequent dilution to <2 M urea allows trypsin to complete cleavage at arginine and remaining lysine residues, dramatically reducing missed cleavages at poly-basic motifs.",
      "topic": "Sample Preparation",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-017",
      "question": "What is the cleavage specificity of chymotrypsin in bottom-up proteomics?",
      "options": [
        "C-terminal to basic residues (Lys, Arg)",
        "C-terminal to bulky hydrophobic/aromatic residues (Phe, Tyr, Trp, Leu)",
        "N-terminal to small aliphatic residues (Gly, Ala)",
        "Specifically at Proline residues"
      ],
      "correct": 1,
      "explanation": "Chymotrypsin is a serine endopeptidase that selectively cleaves peptide bonds on the carboxyl-terminal side of aromatic amino acids (Phe, Tyr, Trp) and large hydrophobic residues like Leucine. It is widely used to digest membrane proteins or regions lacking Lys/Arg.",
      "topic": "Sample Preparation",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-018",
      "question": "Which protease cleaves peptide bonds N-terminal to Aspartate (Asp) residues?",
      "options": [
        "Endoproteinase Glu-C",
        "Thermolysin",
        "Endoproteinase Asp-N",
        "Subtilisin"
      ],
      "correct": 2,
      "explanation": "Endoproteinase Asp-N is a zinc metalloprotease that specifically hydrolyzes peptide bonds on the amino-terminal (N-terminal) side of Aspartate residues and cysteic acid (cysteine oxidized to sulfonate). Glu-C, by contrast, cleaves C-terminal to Glutamate/Aspartate.",
      "topic": "Sample Preparation",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-019",
      "question": "How does Filter-Aided Sample Preparation (FASP) remove SDS before trypsin digestion?",
      "options": [
        "Retaining proteins on a MWCO filter while washing out SDS with 8 M urea",
        "Evaporating SDS under high vacuum",
        "Precipitating SDS with concentrated HCl at -80 °C",
        "Degrading SDS with bacterial sulfatases"
      ],
      "correct": 0,
      "explanation": "FASP utilizes a centrifugal ultrafiltration unit (typically 10-30 kDa MWCO). Intact proteins are retained on the membrane filter while low-molecular-weight detergents like SDS are washed out in an 8 M urea buffer. After reduction and alkylation directly on the membrane, digestion is carried out and resulting peptides pass through the filter.",
      "topic": "Sample Preparation",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-020",
      "question": "Why are proteins reduced with DTT/TCEP and alkylated with iodoacetamide before digestion?",
      "options": [
        "To prevent trypsin from cleaving at cysteine",
        "To add a positive charge for MALDI ionization",
        "To generate fluorescent adducts for HPLC detection",
        "To break disulfide bonds and block their reformation"
      ],
      "correct": 3,
      "explanation": "Disulfide bonds cross-link polypeptides and resist denaturation. Reducing agents (DTT, TCEP) cleave disulfides to free thiols (-SH). Alkylation with iodoacetamide transfers an acetamide group to the sulfur atom (+57.021 Da), preventing air-oxidation and re-formation of disulfide linkages during downstream handling.",
      "topic": "Sample Preparation",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-021",
      "question": "What artifact occurs when proteins are heated above 37 °C in concentrated urea?",
      "options": [
        "Carbamylation of primary amines (+43 Da) by isocyanate",
        "Oxidation of methionine to methionine sulfoxide",
        "Deamidation of asparagine to isoaspartate",
        "Pyroglutamate formation from N-terminal glutamine"
      ],
      "correct": 0,
      "explanation": "In aqueous solution, particularly at temperatures above 37 °C, urea exists in equilibrium with ammonium and cyanate ions. Isocyanic acid readily reacts with unprotonated primary amines (N-termini and lysine side chains), covalently adding a carbamyl moiety (+43.01 Da) that blocks tryptic cleavage and confounds database searching.",
      "topic": "Sample Preparation",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-022",
      "question": "Why is 0.1% formic acid added to mobile phases in nano-RPLC-ESI-MS?",
      "options": [
        "To reduce disulfide bonds on the column",
        "To denature silica particles and expand pores",
        "To acetylate hydrophilic peptide termini",
        "To protonate peptides for positive-mode ESI and improve peak shape"
      ],
      "correct": 3,
      "explanation": "Formic acid (0.1% v/v) maintains mobile phase pH at ~2.5, ensuring acidic carboxyl groups (-COOH) are uncharged while basic groups (amino termini, Lys, Arg, His) are protonated. This enhances retention reproducibility, sharpens peak shape via weak ion-pairing, and supplies protons for high positive-mode electrospray ionization efficiency without suppressing signal (unlike TFA).",
      "topic": "Chromatography",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-023",
      "question": "In Strong Cation Exchange (SCX) at pH 2.7, what governs tryptic peptide elution order?",
      "options": [
        "Total hydrophobic surface area",
        "Net positive charge (number of basic residues)",
        "Molecular weight exclusion by resin pores",
        "Number of phosphorylated Ser/Thr residues"
      ],
      "correct": 1,
      "explanation": "At pH 2.7, carboxyl groups on peptide C-termini and Glu/Asp side chains are fully protonated (uncharged, ~pKa 3.5-4.5). The peptide net charge is determined by basic groups: the free N-terminus (+1), Arg (+1), Lys (+1), and His (partially +1). Peptides elute with increasing salt (e.g. KCl or ammonium formate) according to net positive charge.",
      "topic": "Chromatography",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-024",
      "question": "How does HILIC separate peptides compared to reversed-phase chromatography?",
      "options": [
        "By hydrodynamic radius on non-porous silica",
        "Using C18 ligands and eluting with pure water",
        "Using a polar stationary phase and decreasing organic solvent gradient",
        "Using magnetic beads to bind phosphopeptides"
      ],
      "correct": 2,
      "explanation": "HILIC is considered an orthogonal 'reverse-reversed-phase' chromatography. It pairs a polar hydrophilic stationary phase (e.g., bare silica, zwitterionic, or amide resins) with an organic-rich mobile phase (high acetonitrile). Hydrophilic and post-translationally modified peptides (e.g., glycopeptides) partition into an immobilized aqueous water layer and elute upon increasing water content.",
      "topic": "Chromatography",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-025",
      "question": "How does MudPIT achieve 2D peptide separation directly on-line before MS?",
      "options": [
        "Connecting a 2D-PAGE gel slab to an ESI needle",
        "Linking two HPLC instruments with a robotic fraction collector",
        "Packing SCX and C18 reversed-phase resins in one microcapillary column",
        "Heating an affinity column from 20 °C to 95 °C"
      ],
      "correct": 2,
      "explanation": "Pioneered by John Yates, MudPIT uses a biphasic fused-silica microcapillary column packed with SCX material upstream of C18 RP material. Peptides bound to SCX are stepwise displaced onto the RP material using discrete ammonium salt steps, followed by organic acetonitrile gradients on the RP phase to deliver resolved peptides directly into the ESI source.",
      "topic": "Chromatography",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-026",
      "question": "In Electrospray Ionization (ESI), what happens at the Rayleigh stability limit?",
      "options": [
        "Coulombic repulsion overcomes surface tension, causing droplet fission",
        "Corona discharge strips electrons from analytes",
        "Solvent freezes into an amorphous solid",
        "Peptide backbones cleave into radical a- and x-ions"
      ],
      "correct": 0,
      "explanation": "As solvent evaporates from charged electrospray droplets, charge density increases until the electrostatic repulsive force balances surface tension (the Rayleigh limit). At this point, unstable droplets undergo 'Coulombic explosion' or jet fission, emitting an array of nanoscale offspring droplets that ultimately desolvate into gas-phase ions.",
      "topic": "Ionization Mechanisms",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-027",
      "question": "Which MALDI matrix compound is optimal for analyzing intact proteins larger than 10 kDa?",
      "options": [
        "α-Cyano-4-hydroxycinnamic acid (CHCA)",
        "2-(4-Hydroxyphenylazo)benzoic acid (HABA)",
        "2,5-Dihydroxybenzoic acid (DHB)",
        "Sinapinic acid"
      ],
      "correct": 3,
      "explanation": "Sinapinic acid is the preferred MALDI matrix for large intact proteins (>10 kDa) due to its soft desorption/ionization characteristics and ability to isolate large macromolecules. Conversely, CHCA is optimal for small peptides (<3 kDa, bottom-up), while DHB is preferred for phosphopeptides and oligosaccharides.",
      "topic": "Ionization Techniques",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-028",
      "question": "How does a reflectron (ion mirror) improve mass resolution in TOF mass spectrometers?",
      "options": [
        "Accelerating ions to relativistic speeds with RF cavities",
        "Correcting kinetic energy spread so identical m/z ions arrive together",
        "Converting singly charged ions to multiply charged ions",
        "Filtering uncharged matrix molecules magnetically"
      ],
      "correct": 1,
      "explanation": "In a linear TOF, ions of identical m/z arrive at slightly different times due to initial kinetic energy spreads. A reflectron consists of a retarding electrostatic field: ions with greater kinetic energy penetrate deeper into the mirror before turning around, traveling a longer path and arriving at the detector at the exact same instant as lower-energy ions.",
      "topic": "Mass Analyzers",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-029",
      "question": "In a quadrupole mass analyzer, which voltages define ion stability on the Mathieu diagram?",
      "options": [
        "Magnetic field strength B and sector radius R",
        "Carrier gas velocity and chamber temperature",
        "Laser pulse duration and beam diameter",
        "Direct-current voltage U and radio-frequency voltage V"
      ],
      "correct": 3,
      "explanation": "A quadrupole applies combined direct-current (DC, voltage U) and radiofrequency (RF, voltage V0 cos(ωt)) potentials to opposing hyperbolic or cylindrical rods. Ion motion obeys the Mathieu differential equation; stable transmission without striking the rods occurs only within a specific envelope defined by dimensionless parameters a and q.",
      "topic": "Mass Analyzers",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-030",
      "question": "What advantage does a 2D linear ion trap have over a 3D spherical Paul ion trap?",
      "options": [
        "Complete elimination of RF electric fields",
        "Much higher ion trapping capacity and reduced space-charge effects",
        "Exclusive preservation of negative ion charge states",
        "Analysis of 10-MDa capsids without vacuum pumps"
      ],
      "correct": 1,
      "explanation": "Traditional 3D Paul traps confine ions at a central point, making them vulnerable to space-charge effects (Coulombic repulsion among accumulated ions) that cause mass shifts and spectral distortion. 2D linear ion traps distribute ions along a line, providing ~10-fold higher volume and trapping capacity with superior ion capture efficiency.",
      "topic": "Mass Analyzers",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-031",
      "question": "What physical principle underlies ion detection in FT-ICR mass spectrometry?",
      "options": [
        "Refractive index shifts proportional to polarizability",
        "Flight time proportional to the square root of m/z",
        "Cyclotron frequency in a magnetic field inversely proportional to m/z",
        "Axial oscillation proportional to quadrupole rod spacing"
      ],
      "correct": 2,
      "explanation": "In an FT-ICR cell, ions are trapped in a strong magnetic field (B). Under Lorentz forces, ions orbit with a cyclotron frequency ω_c = (z*e*B)/m, which is strictly inversely proportional to m/z. Because frequencies can be measured with immense precision over time, FT-ICR achieves unparalleled resolving power (>1,000,000).",
      "topic": "Mass Analyzers",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-032",
      "question": "Why can HCD detect low-mass TMT reporter ions that are lost in ion-trap CID?",
      "options": [
        "HCD fragments ions in a non-trapping multipole cell without a low-mass cutoff",
        "HCD uses 193 nm UV lasers instead of collision gas",
        "HCD eliminates N-terminal fragments via oxidation",
        "HCD operates at atmospheric pressure"
      ],
      "correct": 0,
      "explanation": "In resonant CID within an ion trap, the radiofrequency trap parameter q_z must be maintained (typically ~0.25) to trap precursors during excitation. By the Mathieu stability equation, this introduces a 'one-third rule' low-mass cut-off, causing product ions below ~28% of precursor m/z to be ejected. HCD occurs in a non-trapping multipole cell, allowing all fragment masses down to m/z 50 to be collected and detected in the Orbitrap.",
      "topic": "Tandem Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-033",
      "question": "What reaction mechanism drives Electron Transfer Dissociation (ETD) in MS/MS?",
      "options": [
        "Collision of neutral helium atoms with peptide carbonyls",
        "Electron transfer from radical anions to multiply protonated peptides",
        "Hydride transfer from sodium borohydride",
        "High-energy electron ionization of aromatic rings"
      ],
      "correct": 1,
      "explanation": "In ETD, multiply protonated peptide cations react with radical anions (like fluoranthene or azobenzene). Electron transfer forms odd-electron radical cations [M+nH](n-1)+•, undergoing rapid non-ergodic cleavage of the peptide backbone N-Cα bond to produce c- and z-type fragments, preserving labile modifications like phosphorylation and O-GlcNAcylation intact.",
      "topic": "Tandem Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-034",
      "question": "What distinguishes Electron Capture Dissociation (ECD) from Electron Transfer Dissociation (ETD)?",
      "options": [
        "ECD yields b/y ions; ETD yields a/x ions",
        "ECD operates at atmospheric pressure",
        "ECD captures free thermal electrons in a magnetic field; ETD uses reagent anions",
        "ECD analyzes only negatively charged peptide anions"
      ],
      "correct": 2,
      "explanation": "Both ECD and ETD produce c- and z-type ions via radical rearrangement. However, ECD captures free thermal electrons (emitted by an incandescent filament or cathode) and requires the strong magnetic confinement of an FT-ICR cell. ETD was developed to enable electron-based fragmentation in RF ion traps by using reagent carrier anions (like fluoranthene) instead of free electrons.",
      "topic": "Tandem Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-035",
      "question": "Which fragmentation method uses 193 nm UV laser pulses to generate a, b, c, x, y, and z ions?",
      "options": [
        "Ultraviolet Photodissociation (UVPD)",
        "Surface-Induced Dissociation (SID)",
        "Pulsed Q Dissociation (PQD)",
        "Blackbody Infrared Radiative Dissociation (BIRD)"
      ],
      "correct": 0,
      "explanation": "Ultraviolet Photodissociation (UVPD) uses high-energy UV laser pulses (commonly 193 nm from an ArF excimer laser). Absorption of single or multiple photons deposits substantial electronic energy, cleaving peptide and protein backbones across multiple bond types (Cα-C, C-N, and N-Cα) to generate rich mixtures of a, b, c, x, y, and z ions, ideal for comprehensive proteoform mapping.",
      "topic": "Tandem Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-036",
      "question": "In peptide MS/MS nomenclature, which backbone bond cleaves to form an 'a-type' ion?",
      "options": [
        "The C-N peptide amide bond",
        "The N-Calpha bond",
        "The Calpha-Cbeta side-chain bond",
        "The Calpha-C bond between alpha and carbonyl carbons"
      ],
      "correct": 3,
      "explanation": "In peptide MS/MS nomenclature: cleavage of the Cα-C bond generates an a-ion (N-terminal) or x-ion (C-terminal); cleavage of the C-N peptide bond generates a b-ion (N-terminal) or y-ion (C-terminal); and cleavage of the N-Cα bond generates a c-ion (N-terminal) or z-ion (C-terminal).",
      "topic": "Tandem Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-037",
      "question": "In MS/MS spectra, an intense immonium ion at m/z 136 indicates which amino acid?",
      "options": [
        "Tyrosine (Tyr)",
        "Phenylalanine (Phe)",
        "Histidine (His)",
        "Proline (Pro)"
      ],
      "correct": 0,
      "explanation": "Immonium ions are internal fragment ions formed by two backbone cleavages with structure R-CH=NH2+. Diagnostic immonium ions include: Proline (m/z 70), Valine (m/z 72), Isoleucine/Leucine (m/z 86), Histidine (m/z 110), Phenylalanine (m/z 120), and Tyrosine (m/z 136).",
      "topic": "Tandem Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-038",
      "question": "In a concatenated target-decoy database search, how is the False Discovery Rate (FDR) estimated?",
      "options": [
        "FDR = 1 - (Target / Decoy)",
        "FDR = (Target - Decoy) / Total entries",
        "FDR = Decoy / (Target * 100)",
        "FDR ≈ (2 * Decoy) / (Target + Decoy)"
      ],
      "correct": 3,
      "explanation": "In the target-decoy approach, candidate spectra are searched against a database containing forward (target) and reversed or shuffled (decoy) sequences. Because random matches are equally likely to hit target or decoy sequences, the number of decoy hits represents the estimated number of false positives in the target set. When target and decoy databases are searched together in a concatenated database, FDR = (2 * N_decoy) / (N_target + N_decoy).",
      "topic": "Database Searching",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-039",
      "question": "What primary score does the SEQUEST search engine compute for peptide-spectrum matches?",
      "options": [
        "MOWSE hypergeometric probability score",
        "Cross-correlation score (Xcorr) between experimental and theoretical spectra",
        "Dynamic programming expectation value",
        "Kruskal-Wallis rank-sum statistic"
      ],
      "correct": 1,
      "explanation": "SEQUEST, developed by Jimmy Eng and John Yates, uses cross-correlation analysis. It converts both the experimental tandem mass spectrum and a theoretical fragmentation spectrum into discretized vectors and calculates the cross-correlation function (Xcorr) at zero offset versus non-zero offsets (yielding ΔCn), measuring matching peak positions and intensities.",
      "topic": "Database Searching",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-040",
      "question": "In Mascot, how is the peptide score calculated from the random match probability p?",
      "options": [
        "Score = 1 / p",
        "Score = p * 100",
        "Score = -10 * log10(p)",
        "Score = ln(p) / 10"
      ],
      "correct": 2,
      "explanation": "Mascot utilizes the MOWSE (Molecular Weight Search) scoring algorithm based on the probability (p) that an observed peptide-spectral match is a completely random event. To produce an intuitive score where higher values denote greater statistical confidence, it reports Score = -10 * log10(p), analogous to a Phred score.",
      "topic": "Database Searching",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-041",
      "question": "What distinguishes global FDR from Posterior Error Probability (PEP) in proteomics?",
      "options": [
        "Global FDR is for Orbitraps; PEP is for TOF analyzers",
        "Global FDR tracks PTMs; PEP tracks digestion efficiency",
        "Global FDR applies to a whole list; PEP is the error probability for one PSM",
        "Global FDR uses decoys; PEP requires synthetic heavy peptides"
      ],
      "correct": 2,
      "explanation": "Global FDR (or q-value) is a property of a group or list: it specifies the proportion of false positives among all identifications scoring at or above a given threshold. PEP (local FDR) evaluates an individual PSM, estimating the posterior probability that that specific assignment is false, taking into account peptide length and search space.",
      "topic": "Database Searching",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-042",
      "question": "How does MaxQuant's 'Match Between Runs' (MBR) reduce missing values in DDA?",
      "options": [
        "Transferring IDs across runs using aligned retention time and accurate m/z",
        "Imputing missing intensities with Gaussian noise",
        "Automatically re-injecting samples on the autosampler",
        "Predicting missing peptides with neural networks"
      ],
      "correct": 0,
      "explanation": "In DDA, stochastic precursor selection causes identical peptides to be missed in some runs even when present in MS1. MaxQuant's Match Between Runs (MBR) aligns retention times non-linearly across runs and transfers peptide identifications to un-sequenced MS1 precursor features that match precisely in accurate mass and aligned retention time.",
      "topic": "Quantitative Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-043",
      "question": "Why cannot Leucine (Leu) and Isoleucine (Ile) be distinguished by standard low-energy CID?",
      "options": [
        "They are destroyed by iodoacetamide alkylation",
        "They undergo transamination during electrospray",
        "They carry permanent negative charges",
        "They are structural isomers with identical exact masses"
      ],
      "correct": 3,
      "explanation": "Leucine and Isoleucine are isobaric isomers: both have chemical formula C6H13NO2 (residue mass 113.08406 Da). Under low-energy CID, their peptide backbones cleave identically. Distinguishing them requires high-energy fragmentation (e.g. UVPD, EThcD, or high-energy CID) that induces side-chain fragmentation to generate unique d- or w-type radical ions.",
      "topic": "Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-044",
      "question": "What mass difference separates Lysine (Lys) and Glutamine (Gln) in MS?",
      "options": [
        "1.008 Da; resolved by any unit-mass quadrupole",
        "0.0364 Da; requiring high-resolution MS (Orbitrap/FT-ICR)",
        "0.984 Da; requiring ETD fragmentation",
        "Zero; they have identical chemical formulas"
      ],
      "correct": 1,
      "explanation": "Lysine (C6H12N2O, residue mass 128.09496 Da) and Glutamine (C5H8N2O2, residue mass 128.05858 Da) share the same nominal integer mass of 128 Da, but differ by 0.03638 Da (the mass difference between CH4 and O). Distinguishing them requires high mass accuracy and resolving power (>30,000-50,000) accessible in Orbitrap and FT-ICR instruments.",
      "topic": "Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-045",
      "question": "Why does SILAC have lower technical variability than post-digestion chemical labeling?",
      "options": [
        "SILAC tags crosslink to magnetic beads",
        "SILAC uses radioactive phosphorus-32",
        "SILAC eliminates the need for protease digestion",
        "Samples are pooled as living cells before lysis and digestion"
      ],
      "correct": 3,
      "explanation": "In SILAC, cells synthesize heavy proteins in vivo. Because experimental and control cells (or lysates) are pooled together before cell lysis, fractionations, protein extraction, reduction, alkylation, and enzymatic digestion, all subsequent sample handling steps affect both light and heavy channels identically, eliminating technical variation.",
      "topic": "Quantitative Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-046",
      "question": "How does 'Super-SILAC' enable quantification of human clinical tissue biopsies?",
      "options": [
        "Perfusing patient tissue with radioactive amino acids",
        "Spiking a heavy SILAC-labeled cell-line mix as an internal standard",
        "Growing patient tumors in mice on heavy 13C glucose",
        "Chemically synthesizing thousands of heavy recombinant proteins"
      ],
      "correct": 1,
      "explanation": "Pioneered by Matthias Mann, Super-SILAC creates an internal standard by pooling lysates from multiple cell lines that broadly represent the tissue or tumor of interest grown in heavy SILAC medium. When spiked into patient tissue homogenates, the heavy peptides provide reference peaks for accurate quantification of clinical specimens.",
      "topic": "Quantitative Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-047",
      "question": "What analytical challenge arises from whole-organism metabolic 15N labeling?",
      "options": [
        "15N inhibits tryptic cleavage at arginine",
        "15N makes peptides insoluble in RPLC buffers",
        "Mass shifts vary per peptide depending on nitrogen atom count",
        "15N quenches positive-mode electrospray ionization"
      ],
      "correct": 2,
      "explanation": "Unlike SILAC (where only Lys and Arg are labeled, causing predictable +6 or +10 Da shifts), 15N metabolic labeling incorporates 15N into every nitrogen atom in the proteome. Because each peptide contains a different number of nitrogen atoms depending on its sequence and length, mass shifts vary from peptide to peptide, complicating database searching and isotope envelope modeling.",
      "topic": "Quantitative Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-048",
      "question": "Which chemical groups are targeted by TMT and iTRAQ isobaric labeling reagents?",
      "options": [
        "Primary amines (peptide N-termini and Lysine side chains)",
        "Thiol groups of reduced cysteines",
        "Phenolic hydroxyls of tyrosine",
        "Carboxylic acids of C-termini and Asp/Glu"
      ],
      "correct": 0,
      "explanation": "TMT and iTRAQ reagents utilize amine-reactive N-hydroxysuccinimide (NHS) ester groups. At slightly basic pH (pH 8.0-8.5), NHS esters react rapidly and specifically with unprotonated primary amines, covalently modifying all peptide N-termini and lysine ε-amino groups with the isobaric mass tag.",
      "topic": "Quantitative Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-049",
      "question": "What causes 'ratio compression' in MS2-based TMT/iTRAQ quantification?",
      "options": [
        "Degradation of reporter ions by residual trypsin",
        "Co-isolation of interfering background peptides in the precursor window",
        "Precipitation of heavy peptides on the ESI needle",
        "Saturation of the Orbitrap detector at high laser power"
      ],
      "correct": 1,
      "explanation": "In standard MS2-based isobaric labeling, the precursor isolation window (typically 0.4 to 1.2 Da wide) frequently co-isolates interfering background peptides alongside the target precursor. Fragmentation of this co-isolated mixture generates reporter ions from all species, diluting and compressing true fold-change ratios toward 1:1.",
      "topic": "Quantitative Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-050",
      "question": "How does Synchronous Precursor Selection (SPS-MS3) reduce TMT ratio compression?",
      "options": [
        "Measuring reporter ions in the MS1 survey scan",
        "Replacing chemical tags with radioactive phosphorus",
        "Selecting multiple peptide-specific MS2 fragments for MS3 reporter release",
        "Running three consecutive HPLC columns before ESI"
      ],
      "correct": 2,
      "explanation": "SPS-MS3 isolates the precursor and generates MS2 fragments in an ion trap. It then selects up to 10-20 specific fragment ions from the MS2 spectrum simultaneously ('multi-notch') and performs an additional HCD fragmentation step (MS3). Because the selected MS2 fragments are derived from the true target peptide, the resulting MS3 reporter ions are free from co-isolated contaminants.",
      "topic": "Quantitative Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-051",
      "question": "Which reagents are used in stable isotope dimethyl labeling of primary amines?",
      "options": [
        "Formaldehyde and sodium cyanoborohydride (+28, +32, +36 Da)",
        "Succinic anhydride and ammonium hydroxide",
        "Iodoacetamide and heavy water",
        "NHS-biotin and avidin"
      ],
      "correct": 0,
      "explanation": "Stable isotope dimethyl labeling chemically modifies primary amines (N-termini and lysine ε-amines) through reductive amination using combinations of light/deuterated formaldehyde (CH2O or CD2O) and light/deuterated sodium cyanoborohydride (NaBH3CN or NaBD3CN). This introduces dimethylamino groups with mass shifts of +28.031 Da (light), +32.056 Da (medium), or +36.076 Da (heavy).",
      "topic": "Quantitative Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-052",
      "question": "What are the three structural domains of an Isotope-Coded Affinity Tag (ICAT) reagent?",
      "options": [
        "An amine-reactive NHS ester, a cleavable linker, and GFP",
        "A phosphate-binding TiO2 group, an alkyl linker, and a His-tag",
        "A photo-cleavable diazirine, a PEG spacer, and a magnetic bead",
        "A thiol-reactive group, an isotopically labeled linker, and a biotin tag"
      ],
      "correct": 3,
      "explanation": "Pioneered by Ruedi Aebersold, the ICAT reagent comprises: (1) a thiol-reactive iodoacetyl group that covalently targets reduced cysteines, (2) an isotopically labeled linker containing zero or eight deuteriums (d0/d8, 8 Da difference) or 13C atoms, and (3) a biotin handle allowing selective avidin affinity enrichment of cysteine-containing peptides.",
      "topic": "Quantitative Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-053",
      "question": "How does the MaxLFQ algorithm quantify proteins across runs despite missing values?",
      "options": [
        "Using pairwise peptide ratios and least-squares normalization",
        "Replacing all missing peptide intensities with zero",
        "Averaging only the top 3 most abundant proteins",
        "Converting peak areas into binary presence/absence flags"
      ],
      "correct": 0,
      "explanation": "MaxLFQ extracts pairwise peptide intensity ratios between all pairs of samples for a given protein. It calculates the median ratio for each pair (which is insensitive to outliers) and structures these into an interconnected linear equation system, simultaneously solving for normalized protein abundances across all samples via least-squares optimization.",
      "topic": "Label-Free Quantification",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-054",
      "question": "How does Parallel Reaction Monitoring (PRM) differ from Selected Reaction Monitoring (SRM)?",
      "options": [
        "PRM skips precursor isolation before fragmentation",
        "PRM requires radioactive isotope labeling",
        "PRM analyzes only intact, unfragmented proteins",
        "PRM isolates a precursor and records all product ions in high resolution"
      ],
      "correct": 3,
      "explanation": "In SRM on triple quadrupoles, Q3 acts as a narrow mass filter transmitting only one predefined fragment ion transition at a time. In PRM on hybrid Q-Orbitrap instruments, Q1 isolates the precursor, HCD fragments it, and the Orbitrap records a full high-resolution MS2 spectrum containing all product ions concurrently, providing post-acquisition transition selection and superior specificity.",
      "topic": "Targeted Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-055",
      "question": "In AQUA targeted proteomics, what internal standard is spiked into the sample?",
      "options": [
        "Chymotrypsin-digested BSA",
        "Synthetic heavy 13C/15N-labeled peptides of known concentration",
        "Recombinant 6xHis-tagged GFP",
        "Tritium-labeled dNTP analogs"
      ],
      "correct": 1,
      "explanation": "The AQUA (Absolute QUAntification) approach utilizes synthetic peptide standards synthesized with heavy stable isotopes (e.g., 13C6, 15N2-Lys or 13C6, 15N4-Arg). Because AQUA peptides are chemically and chromatographically identical to endogenous peptides but possess a defined mass offset, spiking known concentrations enables precise absolute quantification.",
      "topic": "Targeted Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-056",
      "question": "How is the Limit of Quantitation (LOQ) defined in targeted MRM/PRM assays?",
      "options": [
        "Highest concentration before detector saturation",
        "Concentration where signal-to-noise ratio equals 1.0",
        "Lowest concentration quantified with acceptable precision and accuracy",
        "Concentration of an unspiked blank sample"
      ],
      "correct": 2,
      "explanation": "In targeted mass spectrometry, the Limit of Detection (LOD) is the lowest concentration distinguishable from background noise (typically blank mean + 3*SD, or S/N ~ 3). The Limit of Quantitation (LOQ / LLOQ) is the lowest concentration that meets strict analytical criteria: coefficient of variation (CV) < 20% and accuracy within 80-120% (often S/N ~ 10).",
      "topic": "Targeted Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-057",
      "question": "How are multiplexed MS2 spectra deconvoluted in SWATH-MS / DIA proteomics?",
      "options": [
        "Predicting 3D structures with AlphaFold in real time",
        "Identifying isolated isotopic envelopes in low-res MS1 scans",
        "Matching co-eluting fragment XIC profiles against a spectral library",
        "Comparing total ion current against a cDNA transcriptome"
      ],
      "correct": 2,
      "explanation": "In DIA (e.g. SWATH-MS), wide precursor windows (e.g. 25 m/z) are systematically stepped across the mass range, fragmenting multiple co-eluting precursors at once. To deconvolute these multiplexed MS2 spectra, algorithms extract chromatograms (XICs) for 5-6 signature fragment ions; co-elution of these fragment peaks matching retention time and intensity profiles in a spectral library confirms identification.",
      "topic": "Data-Independent Acquisition",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-058",
      "question": "What is the purpose of Gas-Phase Fractionation (GPF) for DIA spectral libraries?",
      "options": [
        "Analyzing narrow precursor m/z sub-ranges across multiple injections",
        "Separating peptides by boiling point in a drift tube",
        "Removing organic solvents from HPLC waste",
        "Eliminating multiply charged ions before ESI"
      ],
      "correct": 0,
      "explanation": "Gas-phase fractionation (GPF) injects the same pooled sample multiple times using narrow precursor windows (e.g., 4 Da windows covering 400-500 m/z in run 1, 500-600 m/z in run 2, etc.). This dramatically reduces spectral complexity and precursor interference, producing a deep, high-coverage chromatogram spectral library for subsequent single-injection DIA deconvolution.",
      "topic": "Data-Independent Acquisition",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-059",
      "question": "What neutral loss peak is characteristic of phosphoserine/threonine peptides in CID?",
      "options": [
        "80 Da (loss of SO3)",
        "44 Da (loss of CO2)",
        "18 Da (loss of H2O only)",
        "98 Da (loss of phosphoric acid, H3PO4)"
      ],
      "correct": 3,
      "explanation": "Phosphoester bonds on serine and threonine are photolabile and thermolabile. In low-energy CID, they readily undergo gas-phase beta-elimination to lose phosphoric acid (H3PO4, neutral mass 97.98 Da, converting pSer to dehydroalanine and pThr to dehydrobutyrine), often dominating the MS2 spectrum and suppressing backbone b/y ion series.",
      "topic": "Post-Translational Modifications",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-060",
      "question": "What problem do phosphosite localization tools like Ascore and phosphoRS solve?",
      "options": [
        "Predicting which kinase phosphorylates a peptide in the ER",
        "Assigning the phosphate group to the exact Ser/Thr/Tyr residue in a peptide",
        "Distinguishing phosphorylation from ubiquitination in MS1",
        "Measuring binding affinity to TiO2 beads"
      ],
      "correct": 1,
      "explanation": "When a tryptic peptide contains multiple serine, threonine, or tyrosine residues (e.g., a peptide with three serines and one phosphate group), database search engines might identify the peptide sequence, but cannot easily determine which exact residue carries the modification. Localization algorithms (Ascore, phosphoRS) calculate site-determining fragment ion probabilities to assign confidence scores to each potential site.",
      "topic": "Post-Translational Modifications",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-061",
      "question": "In N-glycoproteomics, how does PNGase F treatment mark former N-glycosylation sites?",
      "options": [
        "Trypsin cleaves the glycan, leaving a hexose (+162 Da)",
        "Endo H converts Serine to Threonine (-14 Da)",
        "Alkaline phosphatase removes mannose (-80 Da)",
        "PNGase F removes the glycan and converts Asn to Asp (+0.984 Da)"
      ],
      "correct": 3,
      "explanation": "Peptide-N-glycosidase F (PNGase F) cleaves the amide linkage between the inner N-acetylglucosamine (GlcNAc) and the asparagine residue of N-linked glycoproteins (motif Asn-X-Ser/Thr, where X ≠ Pro). This enzymatic deamidation converts Asn to Asp, creating a mass shift of +0.984 Da (1 Da nominal). In 18O-water, incorporation of 18O yields an unambiguous +2.989 Da signature.",
      "topic": "Post-Translational Modifications",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-062",
      "question": "Why is O-linked glycopeptide analysis more challenging than N-linked glycopeptide analysis?",
      "options": [
        "O-glycans fragment into radicals during HPLC",
        "O-glycosylation lacks a strict consensus motif and a universal deglycosidase",
        "O-glycans are destroyed by electrospray ionization",
        "O-glycans contain only D-amino acids"
      ],
      "correct": 1,
      "explanation": "Unlike N-glycosylation (which occurs at Asn-X-Ser/Thr and can be cleanly cleaved by PNGase F), O-glycosylation (mucin-type GalNAc attached to Ser/Thr) lacks a defined consensus sequence, displays enormous heterogeneity, and lacks a broad-spectrum endoglycosidase. Intact glycopeptides must therefore be analyzed directly using soft fragmentation (ETD/EThcD) to preserve glycan-peptide connectivity.",
      "topic": "Post-Translational Modifications",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-063",
      "question": "How does N-alpha-terminal acetylation differ from Lysine epsilon-acetylation?",
      "options": [
        "N-terminal acetylation adds +80 Da; Lysine adds +42 Da",
        "N-terminal acetylation occurs only in bacterial periplasms",
        "N-terminal acetylation is irreversible; Lysine acetylation is reversible",
        "Lysine acetylation prevents alpha-helix formation"
      ],
      "correct": 2,
      "explanation": "N-terminal acetylation occurs co-translationally on >80% of human proteins catalyzed by N-terminal acetyltransferases (NATs); it is irreversible. In contrast, Lysine ε-amino acetylation (+42.0106 Da) is a reversible, post-translational regulatory modification catalyzed by lysine acetyltransferases (KATs/HATs) and removed by histone deacetylases (HDACs/sirtuins).",
      "topic": "Post-Translational Modifications",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-064",
      "question": "Why is high-resolution MS required to distinguish Lysine trimethylation from acetylation?",
      "options": [
        "They both add +42 Da nominally, differing by only 0.0364 Da",
        "They are enantiomers with identical exact masses",
        "Both dissociate spontaneously at the vacuum orifice",
        "They produce identical b/y isotopic envelopes"
      ],
      "correct": 0,
      "explanation": "Both acetylation (addition of C2H2O) and trimethylation (addition of 3 x CH2 = C3H6) have a nominal mass increase of +42 Da. However, their exact monoisotopic masses are 42.01056 Da and 42.04695 Da, respectively. The difference is only 0.03639 Da (the mass of CH4 vs O), requiring high-resolution mass analyzers (Orbitrap or FT-ICR) to avoid misidentification.",
      "topic": "Post-Translational Modifications",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-065",
      "question": "What are the three steps of the Biotin Switch Assay for protein S-nitrosylation?",
      "options": [
        "Oxidation with performic acid, trypsin digestion, TiO2 enrichment",
        "Block free thiols (MMTS), reduce S-NO (ascorbate), label new thiols (biotin-HPDP)",
        "Tag amines with TMT, cleave with CNBr, capture on avidin",
        "Label with 35S-Met, run 2D-PAGE, autoradiograph"
      ],
      "correct": 1,
      "explanation": "The Biotin Switch Assay (Jaffrey et al.) works in three distinct steps: (1) Free unmodified cysteine thiols are irreversibly blocked with methyl methanethiosulfonate (MMTS); (2) Labile S-nitrosylated cysteines are selectively reduced back to free thiols using sodium ascorbate; and (3) The newly generated thiols are tagged with biotin-HPDP, enabling streptavidin affinity capture and MS identification.",
      "topic": "Post-Translational Modifications",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-066",
      "question": "What is the main advantage of MS-cleavable cross-linkers like DSSO in XL-MS?",
      "options": [
        "They shift peptides into negative charge states",
        "They cleave peptide backbones without trypsin",
        "CID cleaves the cross-linker first, simplifying database search to linear pairs",
        "They cross-link peptides via non-covalent hydrophobic stacking"
      ],
      "correct": 2,
      "explanation": "Standard non-cleavable cross-linkers require searching a quadratic n^2 database of all possible cross-linked peptide pairs. MS-cleavable cross-linkers like DSSO contain labile C-S bonds adjacent to the sulfoxide: in CID, these cleave first, generating characteristic doublet peaks differing by a defined mass offset (e.g. alkene and sulfenic acid remnants). This reveals individual peptide masses, converting the quadratic search into two linear database searches.",
      "topic": "Structural Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-067",
      "question": "What structural constraint do non-cleavable NHS-ester cross-linkers (DSS/BS3) provide?",
      "options": [
        "An upper-bound Calpha-Calpha distance restraint of ~30 Å between lysines",
        "Direct measurement of fluorescence anisotropy",
        "A 1.5 Å crystallographic electron density map",
        "An exact bond angle of 109.5 degrees"
      ],
      "correct": 0,
      "explanation": "DSS and BS3 have a spacer arm length of 11.4 Å. Accounting for the extended side chains of two cross-linked lysine residues (~6.5 Å each) plus backbone conformational flexibility, two cross-linked lysines must have their Cα carbons within an upper limit of ~30-35 Å in the native structure, providing spatial restraints for docking and structural modeling.",
      "topic": "Structural Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-068",
      "question": "In HDX-MS, why is the exchange reaction quenched at pH 2.5 and 0 °C?",
      "options": [
        "Deuterium decays to tritium at neutral pH",
        "Trypsin is maximally active at pH 2.5 and 0 °C",
        "ESI droplets freeze to preserve deuterium positions",
        "Amide hydrogen/deuterium back-exchange is minimized at pH 2.5 and 0 °C"
      ],
      "correct": 3,
      "explanation": "HDX measures the exchange of backbone amide hydrogens with deuterium in D2O, which reflects solvent accessibility and conformational dynamics. Because deuterium rapidly back-exchanges with water during chromatographic separation, the reaction must be quenched: at pH 2.5 and 0 °C, the exchange rate drops by >4-5 orders of magnitude (half-life extends to hours), freezing deuterium in place for fast online pepsin digestion and LC-MS.",
      "topic": "Structural Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-069",
      "question": "How does Limited Proteolysis MS (LiP-MS) detect conformational changes in cell lysates?",
      "options": [
        "A brief native protease pulse cleaves only exposed, flexible regions",
        "Proteins are boiled in 10% SDS for 2 hours",
        "UV lasers vaporize surface tryptophan residues",
        "Antibodies against all human proteins are added"
      ],
      "correct": 0,
      "explanation": "LiP-MS subjects native, folded proteomes to a brief, controlled pulse of a non-specific protease (like proteinase K). Cleavage occurs only in exposed, flexible regions; ligand binding or conformational changes alter surface accessibility, protecting or exposing cleavage sites. Subsequent complete denaturing tryptic digestion and LC-MS reveals altered proteolytic patterns across thousands of proteins.",
      "topic": "Structural Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-070",
      "question": "Why does Native MS use ammonium acetate buffer instead of PBS or HEPES?",
      "options": [
        "Ammonium acetate acts as a fluorescent tracer",
        "Ammonium acetate denatures proteins to boost charge",
        "Ammonium acetate cross-links subunit interfaces",
        "Ammonium acetate maintains native pH and volatilizes cleanly during ESI"
      ],
      "correct": 3,
      "explanation": "Non-volatile salts like NaCl, KCl, or phosphate buffers (in PBS) do not evaporate during electrospray, forming extensive metal-ion adduct clusters on protein complexes that broaden and obliterate mass spectral peaks. Ammonium acetate (100-200 mM, pH ~7) maintains physiological osmolarity and native tertiary/quaternary structures while desolvating cleanly into gaseous NH3 and CH3COOH.",
      "topic": "Structural Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-071",
      "question": "In Surface Plasmon Resonance (SPR), what physical change measures biomolecular binding?",
      "options": [
        "FRET efficiency between labeled fluorophores",
        "Refractive index shift at a gold sensor surface upon analyte binding",
        "NMR chemical shift perturbations of amide protons",
        "Turbidimetric precipitation of protein aggregates"
      ],
      "correct": 1,
      "explanation": "In SPR, polarized light illuminates a gold-coated glass sensor chip under total internal reflection, exciting surface plasmons. Analyte binding to an immobilized ligand on the chip surface increases the local refractive index within the evanescent field, shifting the resonance angle (measured in Response Units, RU) in real time to calculate ka, kd, and KD.",
      "topic": "Biophysical Methods",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-072",
      "question": "How does Bio-Layer Interferometry (BLI) differ from SPR in measuring binding kinetics?",
      "options": [
        "BLI uses radioactive scintillation counting",
        "BLI uses ionizing radiation to measure mass",
        "BLI measures white-light interference on a dip-and-read sensor tip",
        "BLI measures current across a protein nanopore"
      ],
      "correct": 2,
      "explanation": "BLI is an optical analytical technique that monitors binding of analytes to ligands immobilized on a biosensor tip. White light reflected from the sensor surface interferes with light reflected from an internal reference layer. Binding changes the optical layer thickness, shifting the interference spectrum in real time. Because it uses dip-and-read sensors in microplates, it avoids the clogging prone microfluidics of SPR.",
      "topic": "Biophysical Methods",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-073",
      "question": "What advantage does TurboID have over BioID for proximity-dependent labeling?",
      "options": [
        "TurboID requires no exogenous biotin",
        "TurboID labels only nuclear histones",
        "Much faster labeling kinetics (10-30 min vs 18-24 h)",
        "TurboID digests target proteins inside mitochondria"
      ],
      "correct": 2,
      "explanation": "The original BioID utilizes a mutant E. coli biotin ligase (BirA* R118G) that has low catalytic efficiency, requiring 18-24 hours of labeling. This long incubation causes substantial background and captures kinetic averages. TurboID (engineered by Alice Ting via yeast display) is dramatically faster, achieving robust proximity labeling in just 10-30 minutes, capturing dynamic interactomes with high temporal resolution.",
      "topic": "Interactomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-074",
      "question": "What chemical reaction does APEX2 catalyze for proximity-dependent proteomic tagging?",
      "options": [
        "H2O2-driven oxidation of biotin-phenol into short-lived phenoxyl radicals",
        "Reduction of O2 to superoxide that fragments backbones",
        "ATP-dependent ligation of biotinyl-AMP to lysines",
        "Poly-ubiquitination via E1-E2-E3 ligases"
      ],
      "correct": 0,
      "explanation": "APEX2 is an engineered ascorbate peroxidase. Upon addition of biotin-phenol and a 1-minute pulse of 1 mM H2O2, APEX2 catalyzes the oxidation of biotin-phenol into reactive biotin-phenoxyl radicals. Because these radicals have a half-life of <1 millisecond, they can only diffuse ~10-20 nm before quenching, covalently tagging electron-rich residues (mainly Tyr) on neighboring proteins.",
      "topic": "Interactomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-075",
      "question": "How does hyperLOPIT resolve protein subcellular locations proteome-wide?",
      "options": [
        "Laser microdissection of single cells under EM",
        "Staining cells with 1,000 fluorescent antibodies",
        "Ammonium sulfate precipitation of proteins",
        "Density-gradient organelle fractionation paired with TMT-MS"
      ],
      "correct": 3,
      "explanation": "hyperLOPIT gently lyses cells and separates intact organelles across an iodixanol density gradient via equilibrium ultracentrifugation. Gradient fractions are collected, labeled with distinct TMT isobaric tags, and analyzed by LC-MS. Because proteins from the same organelle exhibit characteristic distribution profiles across fractions, machine learning models (e.g. SVMs or Bayesian models) map thousands of proteins to specific organelles.",
      "topic": "Spatial Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-076",
      "question": "Why are immunoaffinity depletion columns (e.g., MARS-14) used on human plasma samples?",
      "options": [
        "To precipitate insoluble membrane kinases",
        "To remove the top 14 high-abundance proteins (like albumin and IgG)",
        "To enrich phosphorylated tau and amyloid-beta",
        "To remove bacterial lipopolysaccharides"
      ],
      "correct": 1,
      "explanation": "Human plasma is dominated by a few proteins: albumin alone represents ~50% of total protein mass, and the top 14 proteins (albumin, IgGs, transferrin, haptoglobin, fibrinogen, etc.) account for >94-95% of total protein content. Depleting these via immobilized polyclonal antibodies (e.g., MARS-14) allows deeper mass spectrometric sampling of low-abundance disease biomarkers.",
      "topic": "Clinical Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-077",
      "question": "In plasma proteomics, what is the 'Vroman effect' on nanoparticle protein coronas?",
      "options": [
        "Rapid protein denaturation at liquid-air interfaces",
        "Nanoparticle-catalyzed digestion of albumin",
        "Selective adsorption of nucleic acids over proteins",
        "Abundant proteins bind first, then are displaced by higher-affinity low-abundance proteins"
      ],
      "correct": 3,
      "explanation": "The Vroman effect describes the time-dependent competitive adsorption of proteins onto surfaces. When nanoparticles are incubated in plasma, abundant proteins with high diffusion rates (like albumin and fibrinogen) coat the nanoparticle first. Over time, these are displaced by lower-abundance proteins with higher surface affinities (like apolipoproteins and complement factors), creating a unique protein corona for deep proteome mining.",
      "topic": "Clinical Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-078",
      "question": "What is the major clinical application of Dried Blood Spot (DBS) tandem MS?",
      "options": [
        "Sequencing full-length 2-MDa titin",
        "Newborn screening for metabolic disorders via amino acid/acylcarnitine profiling",
        "Automated 3D protein crystallization",
        "Chromatin conformation capture in red blood cells"
      ],
      "correct": 1,
      "explanation": "Dried Blood Spots (DBS)—capillary blood collected on Guthrie filter paper cards—are routinely analyzed worldwide via electrospray ionization tandem mass spectrometry (MS/MS). Targeted profiling of amino acids and acylcarnitines allows rapid, high-throughput detection of dozens of life-threatening congenital metabolic disorders (such as PKU and MCAD deficiency) from a single blood drop.",
      "topic": "Clinical Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-079",
      "question": "Under CPTAC guidelines, what defines a 'Tier 1' targeted proteomic assay?",
      "options": [
        "An exploratory shotgun DDA screen without standards",
        "A qualitative Western blot using polyclonal sera",
        "A clinically validated assay using stable-isotope internal standards",
        "A computer simulation of protein interactomes"
      ],
      "correct": 2,
      "explanation": "CPTAC defines three assay tiers: Tier 1 represents clinical-grade targeted MRM assays with verified analytical parameters (absolute standards, validated LOD/LOQ, intra- and inter-day precision, recovery, stability); Tier 2 represents research-grade verification assays for measuring biological changes across hundreds of clinical samples; and Tier 3 represents exploratory discovery assays.",
      "topic": "Clinical Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-080",
      "question": "In SCoPE2 single-cell proteomics, what is the role of the 'carrier proteome' channel?",
      "options": [
        "A 100-200 cell TMT channel that boosts MS1/MS2 signal for peptide ID",
        "Degrading keratin contaminants with thermophilic proteases",
        "Levitating single cells into the MS orifice",
        "Labeling single cells with radioactive 14C"
      ],
      "correct": 0,
      "explanation": "Single cells contain only ~100-200 picograms of protein, insufficient to trigger DDA MS2 scans or yield confident sequence identifications. SCoPE2 includes a 'carrier channel' (e.g., 100-200 cell equivalents labeled with one TMT tag) alongside single-cell channels. The carrier proteome provides sufficient ion intensity for robust MS1 precursor selection and MS2 sequence identification, while single-cell channels yield quantitative reporter ion peaks.",
      "topic": "Single-Cell Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-081",
      "question": "What principle defines PASEF on the timsTOF Pro mass spectrometer?",
      "options": [
        "Two Orbitraps operating in opposite magnetic polarities",
        "TIMS ion accumulation followed by mobility-synchronized MS/MS fragmentation",
        "Capillary electrophoresis inside an evacuated drift tube",
        "Four HPLC columns feeding a single MALDI source"
      ],
      "correct": 1,
      "explanation": "Trapped Ion Mobility Spectrometry (TIMS) traps ions in the gas phase against a counteracting gas flow using an axial electric field. In PASEF, ions are accumulated in an entry region while previously stored ions are released serially according to collisional cross-section (CCS). The downstream quadrupole synchronizes its isolation window to precursor elution, enabling acquisition of multiple MS/MS spectra (>100 Hz) with nearly 100% ion utilization.",
      "topic": "Mass Analyzers",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-082",
      "question": "How does the Olink Proximity Extension Assay (PEA) quantify protein biomarkers?",
      "options": [
        "Vaporizing metal-tagged antibodies in an ICP torch",
        "Trypsin digestion inside microfluidic droplets",
        "Dual DNA-tagged antibodies hybridize upon binding, enabling qPCR/NGS readout",
        "Chemiluminescent ELISA on photographic film"
      ],
      "correct": 2,
      "explanation": "PEA combines dual antibody specificity with PCR sensitivity. Two target-specific antibodies, each carrying a complementary single-stranded DNA oligonucleotide, must bind simultaneously to the same protein molecule. This brings the DNA tags into close spatial proximity, enabling hybridization and DNA polymerase extension to generate a surrogate DNA template quantified via real-time qPCR or next-generation sequencing.",
      "topic": "Affinity Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-083",
      "question": "In SomaScan, what makes SOMAmers bind target proteins with higher affinity than standard aptamers?",
      "options": [
        "Modified deoxyuridine bases carrying hydrophobic aromatic side chains",
        "Double-stranded RNA hairpins that trigger mRNA cleavage",
        "Cyclic peptides with quadruple disulfide bonds",
        "Synthetic antibodies displayed on M13 phage"
      ],
      "correct": 0,
      "explanation": "Standard nucleic acid aptamers bind poorly to hydrophobic protein patches because DNA/RNA is highly charged. SOMAmers incorporate modified nucleotides (e.g., dU modified at the 5-position with benzyl, napthyl, or indole moieties). These hydrophobic appendages mimic amino acid side chains, enabling SOMAmers to establish hydrophobic contacts and achieve exceptional target affinity (KD in pM range) and slow dissociation rates.",
      "topic": "Affinity Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-084",
      "question": "How is the term 'proteoform' defined in top-down proteomics?",
      "options": [
        "Any tryptic peptide generated in vitro",
        "A transient denatured intermediate during unfolding",
        "A multi-protein complex assembled in the cytoplasm",
        "Each distinct molecular form of a protein from a gene, including variants and PTMs"
      ],
      "correct": 3,
      "explanation": "A single gene can produce hundreds of distinct molecular entities due to single nucleotide variants (SNVs), alternative splicing, and combinatorial PTMs (phosphorylation, acetylation, glycosylation). The term 'proteoform' designates the specific, unique molecular structure of an intact protein molecule accounting for all its primary sequence variations and modifications.",
      "topic": "Proteoforms",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-085",
      "question": "In intact protein ESI-MS, what does charge-state deconvolution accomplish?",
      "options": [
        "Converting a multiply charged m/z envelope into the neutral intact protein mass",
        "Cleaving peptide bonds to find amino acid composition",
        "Neutralizing ion charges with alpha emitters",
        "Aligning retention times across LC columns"
      ],
      "correct": 0,
      "explanation": "Electrospray ionization of large intact proteins generates a Gaussian-like distribution of multiply charged ions (e.g., [M+15H]15+ to [M+30H]30+). Deconvolution algorithms (like Xtract, UniDec, or MaxEnt) determine the charge z of adjacent peaks from their m/z spacing and mathematically reconstruct the neutral, zero-charge mass of the intact protein.",
      "topic": "Top-Down Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-086",
      "question": "Why does Top-Down MS avoid the 'peptide-to-protein inference problem'?",
      "options": [
        "Top-down instruments require no vacuum pumps",
        "Top-down uses genomic DNA primers for sequencing",
        "Top-down sequences 100,000 proteins per second",
        "Intact proteins are analyzed directly without prior digestion"
      ],
      "correct": 3,
      "explanation": "In bottom-up proteomics, proteins are cleaved into short peptides. When peptides match multiple homologous proteins or isoforms, or when different modifications occur on distant parts of a sequence, it is impossible to infer which specific proteoforms existed in the intact state. Top-down MS analyzes whole intact proteins, preserving the linkage of combinatorial PTMs and sequence variations.",
      "topic": "Top-Down Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-087",
      "question": "Why is Top-Down or Middle-Down MS essential for studying the combinatorial 'histone code'?",
      "options": [
        "Histones lack Lysine and Arginine for trypsin",
        "It preserves co-occurring PTMs on the same intact histone tail",
        "Histone PTMs decompose in water during sample prep",
        "Histones are destroyed on polyacrylamide gels"
      ],
      "correct": 1,
      "explanation": "Histone H3 contains multiple modification sites on its 50-amino acid N-terminal tail (e.g., H3K4me3, H3K9ac, H3S10ph, H3K27me3). Bottom-up tryptic digestion cuts the tail into small 2-5 residue peptides, destroying information regarding which modifications co-exist on the same individual nucleosome. Top-down/middle-down preserves the intact tail, resolving combinatorial PTM patterns.",
      "topic": "Top-Down Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-088",
      "question": "What is the working principle of S-Trap for rapid proteomics sample preparation?",
      "options": [
        "Trapping proteins in magnetic carbon nanotubes",
        "Separating proteins by gas-phase ion mobility",
        "Acid-precipitating SDS-solubilized proteins onto a porous quartz filter for digestion",
        "Immobilizing proteins on gold nanoparticles via thiols"
      ],
      "correct": 2,
      "explanation": "S-Trap uses high SDS (e.g. 5%) to achieve complete protein solubilization and denaturation. Adding phosphoric acid and methanolic buffer precipitates the denatured proteins into a fine colloidal suspension that is trapped within a three-dimensional porous quartz depth filter. Detergents and salts wash through freely; trypsin is then added for rapid, efficient on-filter digestion.",
      "topic": "Sample Preparation",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-089",
      "question": "Why is Pepsin used instead of trypsin for protein digestion in HDX-MS?",
      "options": [
        "Pepsin cleaves only at phosphoserine",
        "Pepsin incorporates deuterium into the backbone",
        "Pepsin remains active at pH 2.5 quench conditions where back-exchange is minimal",
        "Pepsin resists thermal denaturation up to 100 °C"
      ],
      "correct": 2,
      "explanation": "In HDX-MS, quenching occurs at pH 2.5 and 0 °C to stop back-exchange. Standard proteases like trypsin are completely inactive at pH 2.5. Pepsin is an aspartic protease derived from gastric juice that is uniquely active and stable under strongly acidic conditions (pH 1.5-2.5), enabling rapid on-line digestion of quenched deuterated proteins into 10-20 amino acid peptides within minutes.",
      "topic": "Structural Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-090",
      "question": "What does Normalized Collision Energy (NCE) do in Orbitrap and QQQ instruments?",
      "options": [
        "Scales collision voltage by precursor m/z and charge for uniform fragmentation",
        "Adjusts laser power to keep source temperature constant",
        "Normalizes all fragment peaks to 100% intensity",
        "Removes isotopic peaks by deconvolution"
      ],
      "correct": 0,
      "explanation": "Larger peptides and lower charge states require higher collision energy to achieve optimal fragmentation than smaller or highly charged peptides. Normalized Collision Energy (NCE) mathematically scales the applied collision cell potential as a function of the precursor ion's mass-to-charge ratio and charge state, ensuring reproducible fragmentation spectra across wide m/z ranges.",
      "topic": "Tandem Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-091",
      "question": "In shotgun proteomics, how does the 'parsimony principle' resolve protein inference?",
      "options": [
        "Grouping proteins by organelle localization",
        "Reporting every database protein sharing a peptide",
        "Discarding all proteins shorter than 100 residues",
        "Reporting the minimal set of proteins that explains all observed peptides"
      ],
      "correct": 3,
      "explanation": "Shared (degenerate) peptides match to multiple homologous proteins or isoforms, creating ambiguity in protein identification. The parsimony principle (e.g. implemented in ProteinProphet or MaxQuant) resolves this by finding the smallest minimal set of proteins that explains all identified peptides, grouping remaining ambiguous accessions into protein groups.",
      "topic": "Bioinformatics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-092",
      "question": "A peptide has theoretical mass 1,250.6000 Da and measured mass 1,250.6050 Da. What is the mass error in ppm?",
      "options": [
        "+40.0 ppm",
        "+4.0 ppm",
        "+0.4 ppm",
        "+5.0 ppm"
      ],
      "correct": 1,
      "explanation": "Mass error in ppm is calculated as: ppm = [(Measured Mass - Theoretical Mass) / Theoretical Mass] * 10^6. Here, ppm = [(1250.6050 - 1250.6000) / 1250.6000] * 10^6 = (0.0050 / 1250.6000) * 10^6 = +3.998 ppm ≈ +4.0 ppm.",
      "topic": "Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-093",
      "question": "What is the difference between 'monoisotopic mass' and 'average mass' of a peptide?",
      "options": [
        "Average mass is the median mass of all lysate peptides",
        "Monoisotopic mass is for QQQ; average mass is for Orbitrap",
        "Monoisotopic mass includes hydration water molecules",
        "Monoisotopic uses the most abundant isotope per element; average uses weighted atomic weights"
      ],
      "correct": 3,
      "explanation": "Monoisotopic mass is calculated from the exact mass of the most abundant stable isotope for each element (12C = 12.000000, 1H = 1.007825, 14N = 14.003074, 16O = 15.994915, 32S = 31.972071). Average mass uses elemental atomic weights that represent the weighted average of all natural isotopes (e.g. C = 12.011, H = 1.008). High-resolution MS resolves individual monoisotopic peaks.",
      "topic": "Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-094",
      "question": "Why is the biotin-streptavidin interaction so useful in proximity labeling pull-downs?",
      "options": [
        "It forms a light-cleavable thioester bond",
        "Its femtomolar affinity (KD ~ 10^-15 M) withstands harsh denaturing washes",
        "It binds only to nuclear phosphotyrosine",
        "It triggers spontaneous phosphorylation of bait proteins"
      ],
      "correct": 1,
      "explanation": "The biotin-streptavidin interaction has a dissociation constant KD of ~10^-14 to 10^-15 M (femtomolar affinity). Because this non-covalent bond is exceptionally stable, beads can be washed with aggressive denaturants (2% SDS, 8 M urea, high salt) to strip away all non-specifically bound background proteins without releasing the biotinylated target peptides.",
      "topic": "Interactomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-095",
      "question": "What is the physical basis of Thermal Proteome Profiling (TPP / CETSA-MS)?",
      "options": [
        "Drugs cleave peptide backbones at high temperatures",
        "Ligand binding shifts protein pI on 2D gels",
        "Small-molecule binding alters a target protein's thermal stability (Tm)",
        "Drugs trigger immediate 26S proteasomal degradation upon heating"
      ],
      "correct": 2,
      "explanation": "Thermal Proteome Profiling (CETSA MS / TPP) exploits ligand-induced thermal stabilization. Cell lysates or intact cells are treated with a drug or vehicle, heated across a temperature gradient (e.g., 37-67 °C), and centrifuged to separate soluble proteins from denatured precipitates. Multiplexed TMT quantification of the soluble fractions identifies direct drug targets via shifts in melting curves (Tm).",
      "topic": "Thermal Proteome Profiling",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-096",
      "question": "What are the three components of an Activity-Based Protein Profiling (ABPP) probe?",
      "options": [
        "A reactive warhead, a linker region, and a reporter tag",
        "An RNA promoter, a ribosome binding site, and a resistance marker",
        "A heavy isotope, a light isotope, and an internal standard",
        "A restriction enzyme, an alkaline phosphatase, and a DNA ligase"
      ],
      "correct": 0,
      "explanation": "Activity-Based Protein Profiling (ABPP, pioneered by Benjamin Cravatt) uses active-site directed chemical probes comprising: (1) a reactive functional group (warhead, e.g. fluorophosphonate for serine hydrolases) that covalently reacts with catalytic nucleophiles, (2) a flexible linker, and (3) a reporter handle (biotin for enrichment, or rhodamine for fluorescence visualization).",
      "topic": "Activity-Based Profiling",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-097",
      "question": "In in-gel digestion, why is the gel piece dehydrated with acetonitrile before adding trypsin?",
      "options": [
        "To cross-link the gel matrix against peptide diffusion",
        "To shrink the gel so it absorbs cold trypsin solution by capillary action",
        "To hydrolyze Coomassie dye into volatile gases",
        "To boost trypsin catalytic activity 100-fold"
      ],
      "correct": 1,
      "explanation": "Polyacrylamide gel plugs retain water. Dehydrating the destained, reduced, and alkylated gel pieces with 100% acetonitrile expels all water, causing the gel pieces to turn opaque white and shrink. When cold trypsin buffer is added, the dehydrated gel matrix acts like a sponge, rapidly absorbing the enzyme solution into the interior where trapped proteins reside.",
      "topic": "Sample Preparation",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-098",
      "question": "How is a triple quadrupole configured during a 'precursor ion scan'?",
      "options": [
        "Q1 transmits one fixed m/z while Q3 scans all fragments",
        "Q1 and Q3 scan together with a fixed mass offset",
        "Q1 scans precursor m/z while Q3 is fixed on one diagnostic fragment ion",
        "Q1, Q2, and Q3 all run in RF-only mode"
      ],
      "correct": 2,
      "explanation": "In a precursor ion scan, Q1 scans across the entire mass range transmitting ions into the collision cell (Q2). Q3 is set to transmit only one specific diagnostic fragment ion (e.g., m/z 79 for PO3- or m/z 216.04 for phosphotyrosine). A signal is detected only when a precursor that yields that specific diagnostic fragment passes through Q1, pinpointing modified peptides.",
      "topic": "Targeted Proteomics",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-099",
      "question": "In glycoproteomics, what does the diagnostic oxonium ion at m/z 204.087 indicate?",
      "options": [
        "Protonated N-acetylhexosamine ([HexNAc + H]+)",
        "Protonated hexose-mannose disaccharide",
        "Protonated sialic acid (Neu5Ac)",
        "Phosphotyrosine immonium ion"
      ],
      "correct": 0,
      "explanation": "Low-energy HCD fragmentation of glycopeptides readily cleaves glycosidic bonds before peptide backbones, generating low-mass diagnostic carbohydrate oxonium ions. The peak at m/z 204.0867 corresponds to protonated HexNAc+ (N-acetylglucosamine or N-acetylgalactosamine); other diagnostic oxonium ions include m/z 366.14 (HexHexNAc+) and m/z 274.09 / 290.09 (Neu5Ac / sialic acid fragments).",
      "topic": "Post-Translational Modifications",
      "difficulty": "Easy"
    },
    {
      "id": "PRT-100",
      "question": "What defines 'Middle-Down' proteomics compared to bottom-up and top-down approaches?",
      "options": [
        "Thermal denaturation at 50 °C without enzymes",
        "Complete acid hydrolysis into free amino acids",
        "Direct MS sequencing of live bacterial colonies",
        "Restricted proteolysis into large 3-10 kDa peptides to preserve PTM linkages"
      ],
      "correct": 3,
      "explanation": "Middle-down proteomics cleaves proteins into large peptides (typically 3 to 10 kDa) using limited proteolysis or specific proteases like Asp-N, Glu-C, or IdeS (for antibodies). This preserves the co-occurrence of multiple PTMs along functional domains (like histone tails or antibody subunits) while avoiding the severe solubility, ionization, and dynamic range challenges of intact 50-150 kDa top-down proteomics.",
      "topic": "Middle-Down Proteomics",
      "difficulty": "Easy"
    }
  ]
};
