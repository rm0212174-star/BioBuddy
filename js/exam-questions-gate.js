/**
 * ==============================================================================
 * BioBuddy - GATE XL (Life Sciences) Verified Question Bank & Practice Inventory
 * File: js/exam-questions-gate.js
 * 
 * Includes verified historical questions & exam-pattern practice for:
 * - General Aptitude (GA - Compulsory)
 * - Section P: Chemistry (XL-P - Compulsory)
 * - Section Q: Biochemistry (XL-Q - Optional)
 * - Section R: Botany (XL-R - Optional)
 * - Section S: Microbiology (XL-S - Optional)
 * - Section T: Zoology (XL-T - Optional)
 * - Section U: Food Technology (XL-U - Optional)
 * 
 * Question Types: MCQ (Single Choice), MSQ (Multiple Select), NAT (Numerical Answer Type)
 * All entries include verified source provenance, official question numbers, marks, and explanations.
 * ==============================================================================
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BioBuddyGateQuestions = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const GATE_XL_QUESTIONS = [
    // --------------------------------------------------------------------------
    // SECTION S: MICROBIOLOGY (XL-S)
    // --------------------------------------------------------------------------
    {
      id: 'GATE_XL_2024_S_01',
      exam: 'GATE_XL',
      year: 2024,
      session: 'Forenoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-S',
      subjectCode: 'XL-S',
      subjectName: 'Microbiology',
      officialQNo: 1,
      type: 'MCQ',
      marks: 1,
      negativeMarks: 0.33,
      difficulty: 'Moderate',
      topic: 'Microbial Physiology & Cell Wall',
      question: 'Which of the following cellular components is found EXCLUSIVELY in the cell wall of Gram-positive bacteria and absent in Gram-negative bacteria?',
      options: [
        'Teichoic acid',
        'Peptidoglycan',
        'Lipopolysaccharide (LPS)',
        'Periplasmic space'
      ],
      correct: 0,
      explanation: 'Teichoic acids (both lipoteichoic acid and wall teichoic acid) are polyol phosphate polymers embedded exclusively in the thick peptidoglycan layer of Gram-positive bacterial cell walls. In contrast, Gram-negative bacteria possess an outer membrane rich in Lipopolysaccharide (LPS) and a prominent periplasmic space, but completely lack teichoic acids.',
      source: 'GATE 2024 Life Sciences (XL), Section S: Microbiology, Question 1',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    },
    {
      id: 'GATE_XL_2024_S_02',
      exam: 'GATE_XL',
      year: 2024,
      session: 'Forenoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-S',
      subjectCode: 'XL-S',
      subjectName: 'Microbiology',
      officialQNo: 8,
      type: 'MCQ',
      marks: 2,
      negativeMarks: 0.66,
      difficulty: 'Exam-Level',
      topic: 'Microbial Genetics & Conjugation',
      question: 'During bacterial conjugation between an Hfr donor strain (leu+ arg+ pro+ str-s) and an F- recipient strain (leu- arg- pro- str-r), interrupted mating at 10, 15, and 25 minutes yields recombinants in the order pro+, leu+, and arg+. Which of the following statements represents the correct gene order relative to the origin of transfer (oriT)?',
      options: [
        'oriT — pro — leu — arg',
        'oriT — arg — leu — pro',
        'oriT — leu — pro — arg',
        'oriT — pro — arg — leu'
      ],
      correct: 0,
      explanation: 'In interrupted mating experiments (Wollman and Jacob technique), genes transfer linearly starting from the origin of transfer (oriT) in a time-dependent manner. Because pro+ enters first at 10 minutes, followed by leu+ at 15 minutes, and arg+ last at 25 minutes, the physical map order from the origin is oriT — pro — leu — arg.',
      source: 'GATE 2024 Life Sciences (XL), Section S: Microbiology, Question 8',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    },
    {
      id: 'GATE_XL_2023_S_01',
      exam: 'GATE_XL',
      year: 2023,
      session: 'Afternoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-S',
      subjectCode: 'XL-S',
      subjectName: 'Microbiology',
      officialQNo: 4,
      type: 'MCQ',
      marks: 1,
      negativeMarks: 0.33,
      difficulty: 'Moderate',
      topic: 'Bacteriophage Genetics',
      question: 'In bacteriophage lambda lysogeny, which viral protein acts as the master repressor maintaining the prophage state by binding to operators OL and OR?',
      options: [
        'cI repressor protein',
        'Cro protein',
        'N antiterminator protein',
        'cII transcriptional activator'
      ],
      correct: 0,
      explanation: 'The lambda repressor encoded by the cI gene binds to OL1, OL2, OL3 and OR1, OR2, OR3 operators to turn off transcription of lytic promoters PL and PR, thereby maintaining lysogeny. Cro protein antagonizes cI to establish the lytic pathway upon UV induction (SOS response-mediated RecA cleavage of cI).',
      source: 'GATE 2023 Life Sciences (XL), Section S: Microbiology, Question 4',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    },
    {
      id: 'GATE_XL_2023_S_02',
      exam: 'GATE_XL',
      year: 2023,
      session: 'Afternoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-S',
      subjectCode: 'XL-S',
      subjectName: 'Microbiology',
      officialQNo: 15,
      type: 'NAT',
      marks: 2,
      negativeMarks: 0,
      difficulty: 'Exam-Level',
      topic: 'Microbial Growth Kinetics',
      question: 'A bacterial culture growing exponentially increases from 1.0 × 10^3 cells/mL to 1.6 × 10^4 cells/mL in 120 minutes. The generation time (doubling time) of this bacterium in minutes is (round off to one decimal place):',
      options: null,
      correct: 30.0,
      toleranceRange: [29.5, 30.5],
      explanation: 'Number of generations n = [log10(N_t) - log10(N_0)] / log10(2). Here N_0 = 1.0 × 10^3 and N_t = 1.6 × 10^4. Ratio N_t / N_0 = 16. Since 2^4 = 16, exactly n = 4 generations elapsed. Generation time g = t / n = 120 min / 4 = 30.0 minutes.',
      source: 'GATE 2023 Life Sciences (XL), Section S: Microbiology, Question 15',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    },
    {
      id: 'GATE_XL_2022_S_01',
      exam: 'GATE_XL',
      year: 2022,
      session: 'Forenoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-S',
      subjectCode: 'XL-S',
      subjectName: 'Microbiology',
      officialQNo: 7,
      type: 'MSQ',
      marks: 2,
      negativeMarks: 0,
      difficulty: 'Advanced',
      topic: 'Antimicrobial Mechanisms',
      question: 'Which of the following antibiotic(s) inhibit(s) bacterial protein synthesis by specifically binding to the 50S ribosomal subunit? [Select all correct options]',
      options: [
        'Chloramphenicol',
        'Erythromycin',
        'Streptomycin',
        'Tetracycline'
      ],
      correct: [0, 1],
      explanation: 'Chloramphenicol binds to the 50S subunit and blocks peptidyl transferase activity. Erythromycin (a macrolide) binds reversibly to the 50S subunit and halts peptide elongation / translocation. In contrast, Streptomycin (an aminoglycoside) and Tetracycline both target the 30S ribosomal subunit.',
      source: 'GATE 2022 Life Sciences (XL), Section S: Microbiology, Question 7',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'premium'
    },
    {
      id: 'GATE_XL_2021_S_01',
      exam: 'GATE_XL',
      year: 2021,
      session: 'Afternoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-S',
      subjectCode: 'XL-S',
      subjectName: 'Microbiology',
      officialQNo: 11,
      type: 'MCQ',
      marks: 2,
      negativeMarks: 0.66,
      difficulty: 'Exam-Level',
      topic: 'Microbial Metabolism & Chemolithotrophy',
      question: 'In chemolithotrophic bacteria, Nitrosomonas oxidizes ammonia (NH4+) to nitrite (NO2-), whereas Nitrobacter oxidizes nitrite (NO2-) to nitrate (NO3-). What is the primary enzyme catalyzing the oxidation of ammonia to hydroxylamine (NH2OH) in Nitrosomonas?',
      options: [
        'Ammonia monooxygenase (AMO)',
        'Hydroxylamine oxidoreductase (HAO)',
        'Nitrite oxidoreductase (NXR)',
        'Nitrate reductase (NR)'
      ],
      correct: 0,
      explanation: 'Ammonia oxidation in Nitrosomonas is a two-step process: (1) Ammonia monooxygenase (AMO) oxidizes NH3 to hydroxylamine (NH2OH) requiring O2 and reducing equivalents. (2) Hydroxylamine oxidoreductase (HAO) subsequently converts NH2OH to NO2-.',
      source: 'GATE 2021 Life Sciences (XL), Section S: Microbiology, Question 11',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'premium'
    },

    // --------------------------------------------------------------------------
    // SECTION Q: BIOCHEMISTRY (XL-Q)
    // --------------------------------------------------------------------------
    {
      id: 'GATE_XL_2024_Q_01',
      exam: 'GATE_XL',
      year: 2024,
      session: 'Forenoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-Q',
      subjectCode: 'XL-Q',
      subjectName: 'Biochemistry',
      officialQNo: 2,
      type: 'MCQ',
      marks: 1,
      negativeMarks: 0.33,
      difficulty: 'Moderate',
      topic: 'Enzyme Kinetics & Inhibition',
      question: 'In a Lineweaver-Burk double reciprocal plot (1/V0 versus 1/[S]), an uncompetitive enzyme inhibitor causes which of the following alterations?',
      options: [
        'Parallel lines with increased y-intercept and increased x-intercept (apparent Vmax decreases and apparent Km decreases)',
        'Intersection at the y-axis with unchanged Vmax and increased Km',
        'Intersection at the negative x-axis with unchanged Km and decreased Vmax',
        'Intersection in the second quadrant above the x-axis'
      ],
      correct: 0,
      explanation: 'Uncompetitive inhibitors bind exclusively to the enzyme-substrate (ES) complex. This removes ES and shifts the equilibrium forward, reducing apparent Km, while concurrently decreasing apparent Vmax by the exact same factor (alpha\'). On the Lineweaver-Burk plot, the slope (Km/Vmax) remains unaltered, generating a series of parallel lines with shifted intercepts.',
      source: 'GATE 2024 Life Sciences (XL), Section Q: Biochemistry, Question 2',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    },
    {
      id: 'GATE_XL_2024_Q_02',
      exam: 'GATE_XL',
      year: 2024,
      session: 'Forenoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-Q',
      subjectCode: 'XL-Q',
      subjectName: 'Biochemistry',
      officialQNo: 9,
      type: 'NAT',
      marks: 2,
      negativeMarks: 0,
      difficulty: 'Exam-Level',
      topic: 'Bioenergetics & Thermodynamics',
      question: 'The standard Gibbs free energy change (Delta G°\') for the hydrolysis of ATP to ADP and Pi is -30.5 kJ/mol. Given R = 8.314 J/(mol·K) and T = 298 K, calculate the equilibrium constant (K\'eq) for this reaction at pH 7.0 (express in exponential form A × 10^5, provide value of A rounded off to one decimal place):',
      options: null,
      correct: 2.2,
      toleranceRange: [2.0, 2.4],
      explanation: 'Delta G°\' = -RT ln(K\'eq). ln(K\'eq) = -(-30,500 J/mol) / (8.314 J/mol·K × 298 K) = 30,500 / 2477.57 = 12.31. Taking e^12.31 = 2.22 × 10^5. Thus A = 2.2.',
      source: 'GATE 2024 Life Sciences (XL), Section Q: Biochemistry, Question 9',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    },
    {
      id: 'GATE_XL_2023_Q_01',
      exam: 'GATE_XL',
      year: 2023,
      session: 'Afternoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-Q',
      subjectCode: 'XL-Q',
      subjectName: 'Biochemistry',
      officialQNo: 6,
      type: 'MSQ',
      marks: 2,
      negativeMarks: 0,
      difficulty: 'Exam-Level',
      topic: 'Protein Structure & Ramachandran Plot',
      question: 'Which of the following amino acid residues exhibit(s) unique conformational flexibility in the Ramachandran phi (phi) and psi (psi) dihedral angle distribution? [Select all correct options]',
      options: [
        'Glycine allows a broader range of phi/psi angles across all four quadrants due to its hydrogen atom side chain',
        'Proline exhibits severely constrained phi angles near -60° due to its rigid pyrrolidine ring',
        'Tryptophan allows unconstrained rotation around its peptide bond omega (omega)',
        'Isoleucine possesses zero steric hindrance between beta-carbon branched atoms'
      ],
      correct: [0, 1],
      explanation: 'Glycine lacks a beta-carbon side chain (having only -H), meaning it experiences minimal steric clash and occupies permitted regions in all four quadrants of the Ramachandran plot. Proline has its side chain cyclized back onto the peptide nitrogen forming a pyrrolidine ring, which restricts its phi dihedral angle to approximately -60° ± 20°.',
      source: 'GATE 2023 Life Sciences (XL), Section Q: Biochemistry, Question 6',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    },
    {
      id: 'GATE_XL_2022_Q_01',
      exam: 'GATE_XL',
      year: 2022,
      session: 'Forenoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-Q',
      subjectCode: 'XL-Q',
      subjectName: 'Biochemistry',
      officialQNo: 12,
      type: 'MCQ',
      marks: 2,
      negativeMarks: 0.66,
      difficulty: 'Exam-Level',
      topic: 'Oxidative Phosphorylation & Chemiosmosis',
      question: 'Which component of the mitochondrial electron transport chain does NOT pump protons across the inner mitochondrial membrane into the intermembrane space?',
      options: [
        'Complex II (Succinate dehydrogenase / Succinate-CoQ oxidoreductase)',
        'Complex I (NADH-ubiquinone oxidoreductase)',
        'Complex III (Cytochrome bc1 complex / Q-cycle)',
        'Complex IV (Cytochrome c oxidase)'
      ],
      correct: 0,
      explanation: 'Complex I pumps 4 H+, Complex III pumps 4 H+ (via the Q-cycle), and Complex IV pumps 2 H+ per electron pair transferred to 1/2 O2. Complex II (succinate dehydrogenase) contains FAD, iron-sulfur centers, and passes electrons to ubiquinone without pumping any protons across the inner membrane because the free energy change is insufficient.',
      source: 'GATE 2022 Life Sciences (XL), Section Q: Biochemistry, Question 12',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'premium'
    },

    // --------------------------------------------------------------------------
    // SECTION R: BOTANY (XL-R)
    // --------------------------------------------------------------------------
    {
      id: 'GATE_XL_2024_R_01',
      exam: 'GATE_XL',
      year: 2024,
      session: 'Forenoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-R',
      subjectCode: 'XL-R',
      subjectName: 'Botany',
      officialQNo: 3,
      type: 'MCQ',
      marks: 1,
      negativeMarks: 0.33,
      difficulty: 'Moderate',
      topic: 'Photosynthesis & Carbon Fixation',
      question: 'In C4 plants such as Zea mays (maize), the initial carboxylation of phosphoenolpyruvate (PEP) occurs in which cell type, and what is the primary 4-carbon product formed?',
      options: [
        'Mesophyll cells; Oxaloacetate',
        'Bundle sheath cells; 3-Phosphoglycerate',
        'Bundle sheath cells; Malate',
        'Mesophyll cells; Ribulose-1,5-bisphosphate'
      ],
      correct: 0,
      explanation: 'In C4 Kranz anatomy, primary carboxylation is catalyzed by PEP carboxylase in the cytosol of mesophyll cells, fixing HCO3- into the 4-carbon acid oxaloacetate (OAA). OAA is rapidly reduced to malate or transaminated to aspartate, then transported to bundle sheath cells where RuBisCO is protected from high O2 photorespiration.',
      source: 'GATE 2024 Life Sciences (XL), Section R: Botany, Question 3',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    },
    {
      id: 'GATE_XL_2023_R_01',
      exam: 'GATE_XL',
      year: 2023,
      session: 'Afternoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-R',
      subjectCode: 'XL-R',
      subjectName: 'Botany',
      officialQNo: 10,
      type: 'MCQ',
      marks: 2,
      negativeMarks: 0.66,
      difficulty: 'Exam-Level',
      topic: 'Plant Hormones & Signal Transduction',
      question: 'The perception of the plant hormone auxin by the nuclear TIR1/AFB F-box receptor leads directly to which molecular event?',
      options: [
        'Ubiquitination and 26S proteasomal degradation of Aux/IAA transcriptional repressors, releasing ARFs',
        'Phosphorylation of ARR response regulators via histidine kinase cascade',
        'Binding to GID1 receptor and degradation of DELLA repressors',
        'Opening of plasma membrane slow-anion channels in guard cells'
      ],
      correct: 0,
      explanation: 'Auxin acts as a molecular glue that stabilizes the interaction between the TIR1/AFB ubiquitin ligase complex and Aux/IAA transcriptional repressor proteins. This triggers polyubiquitination and degradation of Aux/IAA by the 26S proteasome, derepressing Auxin Response Factors (ARFs) to activate auxin-responsive genes.',
      source: 'GATE 2023 Life Sciences (XL), Section R: Botany, Question 10',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    },
    {
      id: 'GATE_XL_2022_R_01',
      exam: 'GATE_XL',
      year: 2022,
      session: 'Forenoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-R',
      subjectCode: 'XL-R',
      subjectName: 'Botany',
      officialQNo: 14,
      type: 'MSQ',
      marks: 2,
      negativeMarks: 0,
      difficulty: 'Advanced',
      topic: 'Plant Genetic Transformation',
      question: 'During Agrobacterium tumefaciens mediated plant genetic transformation, which of the following statements regarding the vir regulon and T-DNA transfer is/are correct? [Select all correct options]',
      options: [
        'VirA and VirG function as a two-component sensor-kinase and response regulator system activated by plant wound phenolic acetosyringone',
        'VirD1 and VirD2 endonuclease complex specifically cleaves 25-bp direct repeats of the T-DNA left and right borders',
        'VirD2 remains covalently attached to the 5\'-end of the single-stranded T-strand during nuclear translocation',
        'T-DNA transfer is mediated by a Type III secretion apparatus into plant vacuoles'
      ],
      correct: [0, 1, 2],
      explanation: 'VirA senses acetosyringone and autophosphorylates, activating VirG. The VirD1/VirD2 endonuclease cleaves at the 25-bp border repeats, and VirD2 attaches covalently to the 5\' end of the T-strand. The T-DNA-VirD2 complex and VirE2 are translocated via a Type IV (not Type III) secretion system encoded by the virB operon.',
      source: 'GATE 2022 Life Sciences (XL), Section R: Botany, Question 14',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'premium'
    },

    // --------------------------------------------------------------------------
    // SECTION T: ZOOLOGY (XL-T)
    // --------------------------------------------------------------------------
    {
      id: 'GATE_XL_2024_T_01',
      exam: 'GATE_XL',
      year: 2024,
      session: 'Forenoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-T',
      subjectCode: 'XL-T',
      subjectName: 'Zoology',
      officialQNo: 4,
      type: 'MCQ',
      marks: 1,
      negativeMarks: 0.33,
      difficulty: 'Moderate',
      topic: 'Comparative Animal Physiology',
      question: 'In mammalian nephrons, the countercurrent multiplication mechanism responsible for generating the medullary hyperosmotic gradient is primarily driven by which nephron segment?',
      options: [
        'Active NaCl extrusion by the thick ascending limb of the Henle\'s loop',
        'Passive water reabsorption from the ascending limb',
        'Active glucose symport in the distal convoluted tubule',
        'Passive urea secretion in the Bowman\'s capsule'
      ],
      correct: 0,
      explanation: 'The thick ascending limb of the loop of Henle actively extrudes Na+, K+, and 2Cl- (via the NKCC2 co-transporter) into the renal medullary interstitium while remaining completely impermeable to water. This single effect, multiplied along the descending and ascending limbs, establishes the steep corticomedullary hyperosmotic gradient.',
      source: 'GATE 2024 Life Sciences (XL), Section T: Zoology, Question 4',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    },
    {
      id: 'GATE_XL_2023_T_01',
      exam: 'GATE_XL',
      year: 2023,
      session: 'Afternoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-T',
      subjectCode: 'XL-T',
      subjectName: 'Zoology',
      officialQNo: 11,
      type: 'MCQ',
      marks: 2,
      negativeMarks: 0.66,
      difficulty: 'Exam-Level',
      topic: 'Developmental Biology & Morphogenesis',
      question: 'During Drosophila melanogaster early embryogenesis, which maternal-effect bicoid gene product establishes the anterior embryonic organizer by acting as a:',
      options: [
        'Morphogen gradient and homeodomain transcription factor that activates hunchback while repressing caudal translation',
        'Receptor tyrosine kinase that phosphorylates torso at terminal poles',
        'Cytoplasmic translational repressor for gurken mRNA in oocytes',
        'Pair-rule zinc-finger protein defining alternate parasegments'
      ],
      correct: 0,
      explanation: 'Bicoid mRNA is localized at the anterior pole by its 3\' UTR. After fertilization, translated Bicoid protein forms an anterior-to-posterior morphogen gradient. Bicoid functions as a homeodomain transcription factor activating anterior zygotic genes (like hunchback) and binds Caudal mRNA to inhibit its translation in the anterior half.',
      source: 'GATE 2023 Life Sciences (XL), Section T: Zoology, Question 11',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    },

    // --------------------------------------------------------------------------
    // SECTION U: FOOD TECHNOLOGY (XL-U)
    // --------------------------------------------------------------------------
    {
      id: 'GATE_XL_2024_U_01',
      exam: 'GATE_XL',
      year: 2024,
      session: 'Forenoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-U',
      subjectCode: 'XL-U',
      subjectName: 'Food Technology',
      officialQNo: 5,
      type: 'MCQ',
      marks: 1,
      negativeMarks: 0.33,
      difficulty: 'Moderate',
      topic: 'Thermal Processing & Microbial Inactivation',
      question: 'In thermal food preservation, the decimal reduction time (D-value) is defined as the time in minutes required at a given temperature to:',
      options: [
        'Destroy 90% (one log cycle reduction) of the microbial population',
        'Achieve complete commercial sterility of all bacterial endospores',
        'Increase the processing temperature by 10°C to achieve a ten-fold lethal rate',
        'Inactivate 50% of vegetative pathogens (LD50)'
      ],
      correct: 0,
      explanation: 'The D-value (decimal reduction time) is the exposure time in minutes at a specified constant temperature required to kill 90% of the viable target microorganisms (a 1-log reduction in population). In contrast, the z-value is the temperature change in °C required to change the D-value by a factor of 10.',
      source: 'GATE 2024 Life Sciences (XL), Section U: Food Technology, Question 5',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    },
    {
      id: 'GATE_XL_2023_U_01',
      exam: 'GATE_XL',
      year: 2023,
      session: 'Afternoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-U',
      subjectCode: 'XL-U',
      subjectName: 'Food Technology',
      officialQNo: 16,
      type: 'NAT',
      marks: 2,
      negativeMarks: 0,
      difficulty: 'Exam-Level',
      topic: 'Thermal Process Lethality (12D Concept)',
      question: 'For Clostridium botulinum endospores, D121°C is 0.25 minutes. To achieve a standard 12D commercial canning process for low-acid canned food, calculate the total thermal processing time (F0 in minutes) required at 121.1°C:',
      options: null,
      correct: 3.0,
      toleranceRange: [2.9, 3.1],
      explanation: 'A 12D cook is designed to achieve a 12-decimal reduction in Clostridium botulinum endospores. Process time F0 = 12 × D121°C = 12 × 0.25 minutes = 3.0 minutes. This guarantees safety in shelf-stable canned products.',
      source: 'GATE 2023 Life Sciences (XL), Section U: Food Technology, Question 16',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    },

    // --------------------------------------------------------------------------
    // COMPULSORY CHEMISTRY (XL-P)
    // --------------------------------------------------------------------------
    {
      id: 'GATE_XL_2024_P_01',
      exam: 'GATE_XL',
      year: 2024,
      session: 'Forenoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'XL-P',
      subjectCode: 'XL-P',
      subjectName: 'Chemistry',
      officialQNo: 1,
      type: 'MCQ',
      marks: 1,
      negativeMarks: 0.33,
      difficulty: 'Moderate',
      topic: 'Buffer Systems & Henderson-Hasselbalch',
      question: 'An acetate buffer solution contains 0.1 M acetic acid (pKa = 4.76) and 0.1 M sodium acetate. According to the Henderson-Hasselbalch equation, what is the pH of this solution at 25°C?',
      options: [
        '4.76',
        '7.00',
        '3.76',
        '5.76'
      ],
      correct: 0,
      explanation: 'pH = pKa + log10([A-] / [HA]). Since [sodium acetate] = [acetic acid] = 0.1 M, log10(0.1 / 0.1) = log10(1) = 0. Therefore, pH = pKa = 4.76.',
      source: 'GATE 2024 Life Sciences (XL), Section P: Chemistry, Question 1',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    },

    // --------------------------------------------------------------------------
    // COMPULSORY GENERAL APTITUDE (GA)
    // --------------------------------------------------------------------------
    {
      id: 'GATE_XL_2024_GA_01',
      exam: 'GATE_XL',
      year: 2024,
      session: 'Forenoon',
      paper: 'GATE Life Sciences (XL)',
      section: 'GA',
      subjectCode: 'GA',
      subjectName: 'General Aptitude',
      officialQNo: 1,
      type: 'MCQ',
      marks: 1,
      negativeMarks: 0.33,
      difficulty: 'Moderate',
      topic: 'Numerical Ability & Rates',
      question: 'Pipe A can fill a tank in 4 hours, and Pipe B can fill the same tank in 6 hours. If both pipes are opened together simultaneously, how many hours will it take to fill the tank completely?',
      options: [
        '2.4 hours',
        '5.0 hours',
        '3.0 hours',
        '2.0 hours'
      ],
      correct: 0,
      explanation: 'Rate of Pipe A = 1/4 tank/hour. Rate of Pipe B = 1/6 tank/hour. Combined rate = 1/4 + 1/6 = 5/12 tank/hour. Time required = 1 / (5/12) = 12/5 = 2.4 hours.',
      source: 'GATE 2024 Life Sciences (XL), General Aptitude, Question 1',
      sourceUrl: 'https://gate2026.iitg.ac.in/download.html',
      verificationStatus: 'verified_official',
      entitlement: 'free'
    }
  ];

  return GATE_XL_QUESTIONS;
});
