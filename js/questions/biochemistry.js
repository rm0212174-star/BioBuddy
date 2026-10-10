/**
 * BioBuddy - Biochemistry Question Bank
 * Exactly 100 Genuinely Distinct, University-Grade MCQs
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["biochemistry"] = {
  "subjectId": "biochemistry",
  "subjectName": "Biochemistry",
  "category": "Core Molecular & Cellular",
  "total": 100,
  "questions": [
    {
      "id": "BCH-001",
      "question": "Which amino acid lacks a chiral \u03b1-carbon center and is optically inactive?",
      "options": [
        "Glycine",
        "Proline",
        "Alanine",
        "Valine"
      ],
      "correct": 0,
      "explanation": "Glycine has two hydrogen atoms bonded to its \u03b1-carbon, making it achiral (symmetric) and optically inactive, unlike the other 19 standard proteinogenic amino acids.",
      "topic": "Protein Structure",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-002",
      "question": "Which amino acid contains an indole ring in its side chain and serves as the metabolic precursor for serotonin and melatonin?",
      "options": [
        "Histidine",
        "Phenylalanine",
        "Tyrosine",
        "Tryptophan"
      ],
      "correct": 3,
      "explanation": "Tryptophan contains a bicyclic indole functional group. It has the largest side chain of any amino acid and is the biosynthetic precursor for niacin, serotonin, and melatonin.",
      "topic": "Protein Structure",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-003",
      "question": "In a Ramachandran plot, what two dihedral torsional angles along the polypeptide backbone are plotted to define permitted conformations?",
      "options": [
        "Chi (\u03c7) and Psi (\u03c8)",
        "Omega (\u03c9) and Phi (\u03c6)",
        "Phi (\u03c6, C\u03b1-N bond) and Psi (\u03c8, C\u03b1-C bond)",
        "Alpha and Beta angles"
      ],
      "correct": 2,
      "explanation": "The Ramachandran plot maps the dihedral angle \u03c6 (phi, rotation around the N-C\u03b1 bond) versus \u03c8 (psi, rotation around the C\u03b1-C=O bond) to depict stereochemically allowed steric conformations of secondary structures.",
      "topic": "Protein Structure",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-004",
      "question": "In a canonical right-handed \u03b1-helix, hydrogen bonds form between the carbonyl oxygen of residue i and the amide hydrogen of residue:",
      "options": [
        "i + 4",
        "i + 5",
        "i + 3",
        "i + 2"
      ],
      "correct": 0,
      "explanation": "In an \u03b1-helix, intra-chain hydrogen bonds form between the backbone C=O of residue i and the N-H of residue i+4. The helix features 3.6 residues per turn and an axial rise of 1.5 \u00c5 per residue.",
      "topic": "Protein Structure",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-005",
      "question": "Why is proline frequently termed an '\u03b1-helix breaker'?",
      "options": [
        "Its cyclic pyrrolidine ring restricts \u03c6 angle rotation to ~ -60\u00b0 and lacks a backbone amide hydrogen for hydrogen bonding",
        "It forms covalent disulfide bonds",
        "It has a bulky negative charge",
        "It is achiral"
      ],
      "correct": 0,
      "explanation": "Proline's side chain is cyclized onto its backbone nitrogen, creating steric clash and a rigid \u03c6 angle while lacking the amide hydrogen necessary to participate in the (i -> i+4) backbone hydrogen-bonding network.",
      "topic": "Protein Structure",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-006",
      "question": "Disulfide bonds that stabilize the tertiary and quaternary structures of secreted proteins are formed by the oxidation of which amino acid?",
      "options": [
        "Threonine",
        "Cysteine (forming cystine)",
        "Serine",
        "Methionine"
      ],
      "correct": 1,
      "explanation": "Two cysteine sulfhydryl (-SH) thiol groups undergo oxidation in the lumen of the ER to form a covalent disulfide (-S-S-) linkage, creating cystine and conferring immense structural stability to extracellular proteins.",
      "topic": "Protein Structure",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-007",
      "question": "The isoelectric point (pI) of an amino acid or protein is defined as the pH at which:",
      "options": [
        "The buffering capacity is maximal",
        "All carboxyl groups are protonated",
        "The molecule carries a net electrical charge of zero (zwitterion) and does not migrate in an electric field",
        "The protein undergoes complete denaturation"
      ],
      "correct": 2,
      "explanation": "At the pI, positive charges balance negative charges exactly, yielding a net charge of zero. Proteins exhibit minimum solubility, minimum osmotic pressure, and zero electrophoretic mobility at their pI.",
      "topic": "Protein Structure",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-008",
      "question": "Sickle cell anemia is caused by what specific amino acid substitution in the human \u03b2-globin chain?",
      "options": [
        "Histidine to Tyrosine at position 58",
        "Valine to Alanine at position 6",
        "Lysine to Glutamate at position 12",
        "Glutamate to Valine at position 6 (Glu6Val)"
      ],
      "correct": 3,
      "explanation": "A point mutation (GAG -> GTG) replaces hydrophilic glutamate with hydrophobic valine at position 6 of the \u03b2-globin chain, creating a sticky hydrophobic patch that causes deoxygenated hemoglobin (HbS) to polymerize into rigid sickle fibers.",
      "topic": "Protein Structure",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-009",
      "question": "What is the primary thermodynamic driving force governing protein tertiary folding in aqueous solution?",
      "options": [
        "Disulfide bonds",
        "The Hydrophobic Effect (burial of non-polar side chains in the core, increasing solvent water entropy)",
        "Formation of salt bridges",
        "Hydrogen bonding with solvent"
      ],
      "correct": 1,
      "explanation": "Burial of hydrophobic non-polar residues inside the protein interior releases ordered clathrate water cages back into the bulk solvent, causing a large favorable gain in conformational entropy (\u0394S > 0) of the solvent.",
      "topic": "Protein Structure",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-010",
      "question": "Christian Anfinsen's classic ribonuclease A denaturation and refolding experiment demonstrated that:",
      "options": [
        "Chaperones are mandatory for all folding in vitro",
        "Proteins require ATP to fold",
        "The primary amino acid sequence contains all the intrinsic information necessary to specify the native 3D tertiary structure",
        "RNA templates the folding of proteins"
      ],
      "correct": 2,
      "explanation": "Anfinsen denatured ribonuclease A with urea and \u03b2-mercaptoethanol. Upon dialysis removing both denaturant and reductant in air, active ribonuclease spontaneously refolded with correct disulfide pairings, proving sequence dictates fold.",
      "topic": "Protein Structure",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-011",
      "question": "Which amino acid possesses an imidazole side chain with a pKa (~6.0) near physiological pH, making it ideal for acid-base catalytic triads in enzymes?",
      "options": [
        "Aspartate",
        "Lysine",
        "Histidine",
        "Arginine"
      ],
      "correct": 2,
      "explanation": "Histidine's imidazole ring has a pKa around 6.0-6.5. In biological systems (pH 7.0-7.4), it can alternate easily between protonated and deprotonated states, serving as an effective proton donor/acceptor in catalytic triads.",
      "topic": "Protein Structure",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-012",
      "question": "Collagen's unique structural stability and tensile strength rely on a triple-helical tropocollagen unit characterized by which repeating sequence motif?",
      "options": [
        "Lys-Arg-His",
        "Ala-Gly-Ser",
        "Cys-Cys-Gly",
        "Gly-X-Y (where X is often proline and Y is 4-hydroxyproline)"
      ],
      "correct": 3,
      "explanation": "Collagen triple helices require glycine at every third position (Gly-X-Y) because only glycine's tiny hydrogen atom can fit into the crowded central axis of the tight three-stranded superhelix.",
      "topic": "Protein Structure",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-013",
      "question": "Scurvy results from vitamin C (ascorbic acid) deficiency because vitamin C is a required cofactor for:",
      "options": [
        "Lysyl oxidase",
        "Protein disulfide isomerase",
        "Collagen peptidase",
        "Prolyl and lysyl hydroxylases that post-translationally hydroxylate collagen residues"
      ],
      "correct": 3,
      "explanation": "Prolyl-4-hydroxylase requires Fe2+ and ascorbic acid to maintain iron in the reduced ferrous (Fe2+) state. Without vitamin C, hydroxyproline cannot be synthesized, collagen melts at body temperature, causing tissue bleeding and tooth loss.",
      "topic": "Protein Structure",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-014",
      "question": "What is the structural basis of myoglobin versus hemoglobin oxygen-binding curves?",
      "options": [
        "Both are sigmoidal",
        "Myoglobin is monomeric and exhibits a hyperbolic curve; hemoglobin is a tetramer displaying allosteric cooperativity with a sigmoidal curve",
        "Myoglobin is a tetramer with low affinity",
        "Hemoglobin binds only CO2"
      ],
      "correct": 1,
      "explanation": "Myoglobin is a single-subunit oxygen-storage protein with non-cooperative hyperbolic binding (P50 ~2.8 torr). Hemoglobin is an \u03b12\u03b22 tetramer displaying positive cooperativity (Hill coefficient n ~2.8) and a sigmoidal curve (P50 ~26 torr).",
      "topic": "Protein Structure",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-015",
      "question": "The Bohr Effect describes how hemoglobin oxygen affinity is regulated: high [H+] (low pH) and high CO2 promote:",
      "options": [
        "Complete dissociation into monomers",
        "Irreversible carbon monoxide poisoning",
        "The R (relaxed, high affinity) state",
        "The T (tense, low affinity) state, shifting the oxygen-binding curve to the right and unloading oxygen in peripheral tissues"
      ],
      "correct": 3,
      "explanation": "In metabolically active tissues, high CO2 and lactic acid produce protons. Protons protonate His146, forming salt bridges that stabilize the deoxy T-state, shifting the binding curve rightward and releasing O2 where needed.",
      "topic": "Protein Structure",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-016",
      "question": "In Michaelis-Menten enzyme kinetics: v0 = (Vmax * [S]) / (Km + [S]), what is the biochemical definition of Km (the Michaelis constant)?",
      "options": [
        "The substrate concentration at which the initial reaction velocity is exactly half of the maximum velocity (v0 = 0.5 Vmax)",
        "The maximum velocity of the enzyme",
        "The total enzyme concentration",
        "The rate constant of product release"
      ],
      "correct": 0,
      "explanation": "Km has units of concentration (M) and equals [S] when v0 = Vmax/2. Under Briggs-Haldane steady-state assumptions, Km = (k-1 + k2) / k1. Low Km reflects high apparent substrate affinity.",
      "topic": "Enzymology",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-017",
      "question": "What does the catalytic turnover number (kcat) of an enzyme represent?",
      "options": [
        "The optimum pH of the reaction",
        "The activation energy in kJ/mol",
        "The binding affinity constant",
        "The number of substrate molecules converted into product per active site per unit time at saturating substrate concentration (kcat = Vmax / [Et])"
      ],
      "correct": 3,
      "explanation": "kcat (with units of s\u207b\u00b9) measures the maximum catalytic capacity of a single active site: kcat = Vmax / [Et]. It describes how rapidly the enzyme-substrate complex turns over substrate into product.",
      "topic": "Enzymology",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-018",
      "question": "The ratio kcat / Km is the universal metric used to evaluate an enzyme's:",
      "options": [
        "Catalytic efficiency and specificity toward competing substrates",
        "Thermal stability",
        "Quaternary subunit cooperativity",
        "Isoelectric precipitation point"
      ],
      "correct": 0,
      "explanation": "kcat/Km (the specificity constant, M\u207b\u00b9s\u207b\u00b9) measures the second-order rate constant for reaction between free enzyme and free substrate at low [S]. Its upper theoretical limit is the diffusion-controlled limit (~10\u2078 to 10\u2079 M\u207b\u00b9s\u207b\u00b9).",
      "topic": "Enzymology",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-019",
      "question": "In a Lineweaver-Burk double-reciprocal plot (1/v0 vs 1/[S]), the y-intercept and x-intercept correspond to:",
      "options": [
        "y-intercept = Km/Vmax; x-intercept = 1/Vmax",
        "y-intercept = Vmax; x-intercept = Km",
        "y-intercept = -1/Km; x-intercept = 1/Vmax",
        "y-intercept = 1/Vmax; x-intercept = -1/Km"
      ],
      "correct": 3,
      "explanation": "Taking the reciprocal of the Michaelis-Menten equation yields: 1/v0 = (Km/Vmax)(1/[S]) + 1/Vmax. The slope is Km/Vmax, the y-intercept (when 1/[S] = 0) is 1/Vmax, and the x-intercept (when 1/v0 = 0) is -1/Km.",
      "topic": "Enzymology",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-020",
      "question": "How does a competitive inhibitor alter the apparent kinetic parameters (Vmax and Km) of an enzyme?",
      "options": [
        "Apparent Km increases, while Vmax remains unchanged",
        "Both Km and Vmax increase",
        "Both Km and Vmax decrease",
        "Vmax decreases, while Km remains unchanged"
      ],
      "correct": 0,
      "explanation": "A competitive inhibitor binds reversibly to the active site, competing with substrate. At high substrate concentrations, substrate outcompetes the inhibitor to reach the same Vmax, but higher [S] is required (Km increases).",
      "topic": "Enzymology",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-021",
      "question": "How does a pure non-competitive inhibitor affect kinetic parameters in a Lineweaver-Burk plot?",
      "options": [
        "Increases Vmax",
        "Decreases Vmax while Km remains unchanged (lines intersect on the negative x-axis at -1/Km)",
        "Decreases both Km and Vmax (parallel lines)",
        "Increases Km while Vmax remains unchanged"
      ],
      "correct": 1,
      "explanation": "Pure non-competitive inhibitors bind with equal affinity to free enzyme (E) and enzyme-substrate complex (ES) at an allosteric site. They reduce catalytic capacity (Vmax decreases) without altering substrate binding affinity (Km unchanged).",
      "topic": "Enzymology",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-022",
      "question": "Uncompetitive inhibition occurs when the inhibitor binds exclusively to which species, producing parallel lines on a Lineweaver-Burk plot?",
      "options": [
        "The free Enzyme (E) only",
        "The free Substrate only",
        "The Enzyme-Substrate (ES) complex only",
        "The Product-Enzyme complex"
      ],
      "correct": 2,
      "explanation": "An uncompetitive inhibitor binds only to the ES complex, trapping it. This lowers both apparent Vmax and apparent Km by the exact same ratio (\u03b1'), resulting in parallel lines on a double-reciprocal plot.",
      "topic": "Enzymology",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-023",
      "question": "What are the three catalytic residues comprising the catalytic triad of serine proteases (chymotrypsin, trypsin, elastase)?",
      "options": [
        "Glutamate, Lysine, and Serine",
        "Cysteine, Histidine, and Asparagine",
        "Serine-195, Histidine-57, and Aspartate-102",
        "Threonine, Histidine, and Glutamate"
      ],
      "correct": 2,
      "explanation": "Asp102 polarizes His57, which acts as a general base to deprotonate the nucleophilic Ser195 hydroxyl, enabling Ser195 to attack the scissile peptide bond carbonyl carbon, forming a tetrahedral covalent acyl-enzyme intermediate.",
      "topic": "Enzymology",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-024",
      "question": "What determines the substrate cleavage specificity between Chymotrypsin, Trypsin, and Elastase?",
      "options": [
        "The presence of zinc ions",
        "The catalytic triad residues",
        "The N-terminal sequence",
        "The geometry and chemical lining of the S1 substrate-binding pocket (specificity pocket)"
      ],
      "correct": 3,
      "explanation": "All three share the identical Ser-His-Asp triad. Trypsin has an Asp189 at the bottom of a deep pocket (binds basic Lys/Arg). Chymotrypsin has a deep hydrophobic pocket (binds aromatic Phe/Trp/Tyr). Elastase has bulky valine/threonine residues (binds small Gly/Ala).",
      "topic": "Enzymology",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-025",
      "question": "Penicillin acts as a suicide (mechanism-based irreversible) inhibitor of bacterial transpeptidase because it:",
      "options": [
        "Blocks mRNA translation",
        "Degrades the enzyme backbone",
        "Chelates active-site magnesium",
        "Forms a stable, covalent ester bond with the active-site Serine residue that cannot be hydrolyzed"
      ],
      "correct": 3,
      "explanation": "Penicillin mimics the D-Ala-D-Ala substrate. Transpeptidase attacks the strained \u03b2-lactam ring, forming a covalent penicilloyl-serine ester that hydrolyzes extremely slowly (half-life > hours), permanently inactivating the enzyme.",
      "topic": "Enzymology",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-026",
      "question": "In allosteric enzyme regulation, sigmoidal velocity curves are characteristic of cooperative behavior described by the MWC model, where:",
      "options": [
        "Enzymes lack quaternary structure",
        "Enzymes exist in equilibrium between a low-affinity T (tense) state and a high-affinity R (relaxed) state",
        "Enzymes undergo irreversible cleavage",
        "Km remains constant at all substrate levels"
      ],
      "correct": 1,
      "explanation": "The Monod-Wyman-Changeux (MWC) concerted model posits that allosteric oligomers transition concertedly between inactive T-states and active R-states. Substrate binding shifts equilibrium toward the R-state, yielding sigmoidal cooperativity.",
      "topic": "Enzymology",
      "difficulty": "Advanced"
    },
    {
      "id": "BCH-027",
      "question": "Aspartate Transcarbamoylase (ATCase) is allosterically feedback-inhibited by which pyrimidine end-product and activated by which purine?",
      "options": [
        "Inhibited by CTP (shifts to T-state) and activated by ATP (shifts to R-state)",
        "Inhibited by cAMP",
        "Inhibited by UTP and activated by GTP",
        "Inhibited by ATP and activated by CTP"
      ],
      "correct": 0,
      "explanation": "CTP is the final pyrimidine end-product that allosterically inhibits ATCase (negative feedback). ATP is a purine that allosterically activates ATCase, ensuring equal balance between cellular purine and pyrimidine pools.",
      "topic": "Enzymology",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-028",
      "question": "Zymogens (proenzymes) like pepsinogen, trypsinogen, and chymotrypsinogen are activated by:",
      "options": [
        "Ubiquitination",
        "Reversible serine phosphorylation",
        "Irreversible, specific proteolytic cleavage of one or more peptide bonds",
        "Allosteric binding of ATP"
      ],
      "correct": 2,
      "explanation": "Zymogens are inactive enzyme precursors synthesized to protect pancreatic/gastric tissue from autodigestion. Specific proteolytic cleavage (e.g. enteropeptidase cleaving trypsinogen) causes conformational realignment that creates the functional active site.",
      "topic": "Enzymology",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-029",
      "question": "What is the role of Coenzyme A (CoA-SH) in cellular metabolism?",
      "options": [
        "Acts as an amino group donor",
        "Carries electrons and protons in redox reactions",
        "Carries one-carbon units",
        "Acts as an acyl-group carrier by forming high-energy thioester bonds (e.g. Acetyl-CoA)"
      ],
      "correct": 3,
      "explanation": "Coenzyme A terminates in a reactive thiol (-SH) derived from \u03b2-mercaptoethylamine. It forms high-energy thioester bonds (\u0394G\u00b0' of hydrolysis \u2248 -31.5 kJ/mol) with acyl groups, activating them for metabolic reactions.",
      "topic": "Enzymology",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-030",
      "question": "Which B-vitamin is the biochemical precursor of Nicotinamide Adenine Dinucleotide (NAD+ and NADH)?",
      "options": [
        "Thiamine (Vitamin B1)",
        "Niacin (Vitamin B3)",
        "Pantothenic acid (Vitamin B5)",
        "Riboflavin (Vitamin B2)"
      ],
      "correct": 1,
      "explanation": "Niacin (nicotinic acid / nicotinamide, Vitamin B3) forms the nicotinamide ring of NAD+ and NADP+. Riboflavin (B2) forms FAD/FMN; Thiamine (B1) forms TPP; Pantothenate (B5) forms Coenzyme A.",
      "topic": "Enzymology",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-031",
      "question": "What is the net yield of ATP and NADH per molecule of glucose metabolized through standard aerobic glycolysis?",
      "options": [
        "2 ATP and 2 NADH",
        "2 ATP and 4 NADH",
        "32 ATP and 0 NADH",
        "4 ATP and 2 NADH"
      ],
      "correct": 0,
      "explanation": "Glycolysis consumes 2 ATP in the preparatory phase (hexokinase and PFK-1) and produces 4 ATP (substrate-level phosphorylation by phosphoglycerate kinase and pyruvate kinase) plus 2 NADH, yielding a net 2 ATP + 2 NADH per glucose.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-032",
      "question": "Which enzyme catalyzes the committed, primary rate-limiting regulatory step of glycolysis?",
      "options": [
        "Pyruvate Kinase",
        "Phosphofructokinase-1 (PFK-1)",
        "Hexokinase",
        "Aldolase"
      ],
      "correct": 1,
      "explanation": "PFK-1 catalyzes the irreversible phosphorylation of fructose-6-phosphate to fructose-1,6-bisphosphate using ATP. It is allosterically inhibited by ATP and citrate and potently activated by AMP and fructose-2,6-bisphosphate.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-033",
      "question": "What is the most potent physiological allosteric activator of Phosphofructokinase-1 (PFK-1) in liver cells?",
      "options": [
        "Citrate",
        "Fructose-2,6-bisphosphate (F-2,6-BP)",
        "Glucose-6-phosphate",
        "ATP"
      ],
      "correct": 1,
      "explanation": "Fructose-2,6-bisphosphate is synthesized by PFK-2 in response to insulin. It binds PFK-1 with high affinity, relieving ATP inhibition and dramatically shifting the enzyme into the active R-state to stimulate glycolysis.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-034",
      "question": "Under anaerobic conditions in exercising skeletal muscle, pyruvate is reduced to lactate by lactate dehydrogenase in order to:",
      "options": [
        "Neutralize cellular pH",
        "Inactivate pyruvate kinase",
        "Produce additional ATP directly",
        "Regenerate NAD+ required for the continuous operation of Glyceraldehyde-3-Phosphate Dehydrogenase in glycolysis"
      ],
      "correct": 3,
      "explanation": "Glyceraldehyde-3-phosphate dehydrogenase requires oxidized NAD+ to oxidize G3P. Without oxygen, electron transport stops; reducing pyruvate to lactate oxidizes NADH back to NAD+, allowing anaerobic ATP generation via glycolysis to persist.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-035",
      "question": "The Pyruvate Dehydrogenase Complex (PDC) catalyzes the oxidative decarboxylation of pyruvate to Acetyl-CoA inside the mitochondrial matrix using which five coenzymes?",
      "options": [
        "TPP, Lipoamide, FAD, NAD+, and Coenzyme A",
        "Biotin, ATP, Mg2+, NAD+, and FAD",
        "GTP, CoQ, Cytochrome c, TPP, and Biotin",
        "PLP, SAM, Tetrahydrofolate, NADH, and FAD"
      ],
      "correct": 0,
      "explanation": "PDC uses three catalytic enzymes (E1, E2, E3) and five cofactors: Thiamine pyrophosphate (TPP on E1), Lipoic acid / lipoamide (on E2), Coenzyme A (substrate for E2), FAD (on E3), and NAD+ (final electron acceptor).",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-036",
      "question": "In the Citric Acid Cycle, which reaction produces a nucleoside triphosphate (GTP or ATP) via substrate-level phosphorylation?",
      "options": [
        "Succinyl-CoA Synthetase (Succinate Thiokinase)",
        "Fumarase",
        "Citrate Synthase",
        "Isocitrate Dehydrogenase"
      ],
      "correct": 0,
      "explanation": "Succinyl-CoA synthetase couples the cleavage of the high-energy thioester bond of succinyl-CoA to the phosphorylation of GDP (or ADP) to GTP (or ATP) plus free succinate.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-037",
      "question": "Which enzyme of the Citric Acid Cycle is embedded directly in the inner mitochondrial membrane and functions simultaneously as Complex II of the electron transport chain?",
      "options": [
        "Succinate Dehydrogenase",
        "Alpha-Ketoglutarate Dehydrogenase",
        "Aconitase",
        "Malate Dehydrogenase"
      ],
      "correct": 0,
      "explanation": "Succinate dehydrogenase is the only membrane-bound TCA cycle enzyme (all others are soluble in the matrix). It oxidizes succinate to fumarate while reducing bound FAD to FADH2, delivering electrons to coenzyme Q as Complex II.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-038",
      "question": "One complete turn of the Citric Acid Cycle oxidizes one molecule of Acetyl-CoA to produce:",
      "options": [
        "4 NADH, 0 FADH2, 1 ATP, and 3 CO2",
        "2 NADH, 2 FADH2, 2 ATP, and 1 CO2",
        "1 NADH, 1 FADH2, 3 ATP, and 2 CO2",
        "3 NADH, 1 FADH2, 1 GTP (ATP), and 2 CO2"
      ],
      "correct": 3,
      "explanation": "Each acetyl-CoA generates 2 CO2, 3 NADH (via isocitrate DH, \u03b1-ketoglutarate DH, and malate DH), 1 FADH2 (via succinate DH), and 1 GTP/ATP (via succinyl-CoA synthetase).",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-039",
      "question": "Fluoroacetate acts as a lethal metabolic poison because it is converted into fluorocitrate, which suicide-inhibits which TCA cycle enzyme?",
      "options": [
        "Aconitase",
        "Citrate synthase",
        "Malate dehydrogenase",
        "Fumarase"
      ],
      "correct": 0,
      "explanation": "Citrate synthase condenses fluoroacetyl-CoA with oxaloacetate to form (2R,3S)-fluorocitrate. Fluorocitrate binds tightly to the [4Fe-4S] cluster of aconitase, irreversibly inhibiting it and halting the TCA cycle.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-040",
      "question": "Gluconeogenesis bypasses the irreversible pyruvate kinase step of glycolysis in a two-step reaction catalyzed by which two enzymes?",
      "options": [
        "Fructose-1,6-bisphosphatase and Hexokinase",
        "Pyruvate Dehydrogenase and Lactate Dehydrogenase",
        "Pyruvate Carboxylase (biotin-dependent) and Phosphoenolpyruvate Carboxykinase (PEPCK)",
        "Enolase and Phosphoglycerate Mutase"
      ],
      "correct": 2,
      "explanation": "Pyruvate carboxylase carboxylates pyruvate to oxaloacetate in mitochondria using ATP and biotin. Oxaloacetate is then decarboxylated and phosphorylated to phosphoenolpyruvate (PEP) by PEPCK using GTP.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-041",
      "question": "Which enzyme bypasses the PFK-1 step during gluconeogenesis?",
      "options": [
        "Glucose-6-Phosphatase",
        "Phosphoglucomutase",
        "Fructose-1,6-Bisphosphatase (FBPase-1)",
        "Pyruvate Kinase"
      ],
      "correct": 2,
      "explanation": "Fructose-1,6-bisphosphatase-1 hydrolyzes the C1 phosphate of fructose-1,6-bisphosphate to generate fructose-6-phosphate and inorganic phosphate (Pi), bypassing the ATP-generating PFK-1 kinase reaction.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-042",
      "question": "The Cori Cycle transports metabolites between which two tissues to regenerate glucose during intensive exercise?",
      "options": [
        "Heart and Kidney",
        "Skeletal muscle (produces lactate) and Liver (converts lactate to glucose via gluconeogenesis)",
        "Brain and Liver",
        "Adipose tissue and Pancreas"
      ],
      "correct": 1,
      "explanation": "In vigorously exercising muscle, anaerobic glycolysis generates lactate. Lactate enters the blood, travels to the liver, where lactate dehydrogenase converts it to pyruvate for gluconeogenesis. Newly synthesized glucose returns to muscle via circulation.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-043",
      "question": "The oxidative phase of the Pentose Phosphate Pathway (PPP) generates which two essential cellular biochemical products?",
      "options": [
        "NADH and Pyruvate",
        "FADH2 and Erythrose-4-phosphate",
        "NADPH (for reductive biosynthesis and antioxidant defenses) and Ribose-5-phosphate (for nucleotide synthesis)",
        "ATP and Lactate"
      ],
      "correct": 2,
      "explanation": "Glucose-6-phosphate dehydrogenase (G6PD) and 6-phosphogluconate dehydrogenase reduce 2 NADP+ to 2 NADPH and decarboxylate G6P to ribulose-5-phosphate (isomerized to ribose-5-phosphate for DNA/RNA synthesis).",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-044",
      "question": "Glucose-6-Phosphate Dehydrogenase (G6PD) deficiency causes acute hemolytic anemia following exposure to oxidative drugs or fava beans because red blood cells cannot:",
      "options": [
        "Produce ATP via glycolysis",
        "Produce sufficient NADPH to regenerate reduced glutathione (GSH) to detoxify reactive oxygen species",
        "Pump sodium ions",
        "Synthesize hemoglobin"
      ],
      "correct": 1,
      "explanation": "Erythrocytes lack mitochondria and rely solely on G6PD in the PPP to make NADPH. Glutathione reductase requires NADPH to reduce GSSG back to GSH. Without GSH, H2O2 oxidizes hemoglobin into Heinz bodies, triggering hemolysis.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-045",
      "question": "In glycogenolysis, glycogen phosphorylase cleaves \u03b1-(1,4)-glycosidic linkages using inorganic phosphate (phosphorolysis) to release:",
      "options": [
        "Free unphosphorylated glucose",
        "UDP-glucose",
        "Glucose-6-Phosphate",
        "Glucose-1-Phosphate (G-1-P)"
      ],
      "correct": 3,
      "explanation": "Glycogen phosphorylase uses inorganic phosphate (Pi) to cleave non-reducing ends of glycogen, releasing glucose-1-phosphate. Phosphoglucomutase then isomerizes G-1-P to G-6-P without consuming an ATP molecule.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-046",
      "question": "Debranching enzyme in glycogen breakdown possesses which two distinct enzymatic activities?",
      "options": [
        "Hydrolase and ligase",
        "\u03b1-(1,4)->\u03b1-(1,4) glucanotransferase and \u03b1-(1,6)-glucosidase (releasing free glucose)",
        "Phosphorylase and kinase",
        "Branching enzyme and isomerase"
      ],
      "correct": 1,
      "explanation": "Debranching enzyme transfers three glucose residues from a four-residue branch to a nearby non-reducing end (transferase activity), then hydrolyzes the remaining \u03b1-(1,6)-linked branch-point glucose to release free glucose.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-047",
      "question": "Glycogen synthase is allosterically activated and covalently regulated by:",
      "options": [
        "Activated by glucagon",
        "Allosterically activated by Glucose-6-phosphate; active in its dephosphorylated state (promoted by insulin / protein phosphatase 1)",
        "Inhibited by insulin",
        "Active when phosphorylated"
      ],
      "correct": 1,
      "explanation": "Glycogen synthase is active when dephosphorylated (form a). Insulin stimulates protein phosphatase 1 (PP1), which removes inhibitory phosphates placed by GSK3. Glucose-6-phosphate serves as a potent allosteric activator.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-048",
      "question": "Von Gierke's Disease (Type I Glycogen Storage Disease) is caused by a genetic deficiency in which enzyme, resulting in severe fasting hypoglycemia and hepatomegaly?",
      "options": [
        "Lysosomal \u03b1-Glucosidase (Pompe's)",
        "Muscle Glycogen Phosphorylase (McArdle's)",
        "Liver Glycogen Phosphorylase",
        "Glucose-6-Phosphatase"
      ],
      "correct": 3,
      "explanation": "Glucose-6-phosphatase hydrolyzes G-6-P to free glucose for release into blood. Its deficiency in the liver blocks the final common step of both glycogenolysis and gluconeogenesis, causing profound fasting hypoglycemia.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-049",
      "question": "Which shuttle mechanism transfers reducing equivalents from cytosolic NADH into the mitochondrial matrix in cardiac muscle and liver, yielding ~2.5 ATP per NADH?",
      "options": [
        "Glycerol-3-Phosphate Shuttle (yields ~1.5 ATP)",
        "Carnitine Shuttle",
        "Malate-Aspartate Shuttle",
        "Citrate-Malate Shuttle"
      ],
      "correct": 2,
      "explanation": "The Malate-Aspartate shuttle transfers electrons from cytosolic NADH to oxaloacetate, forming malate which enters the matrix via a transporter and reduces matrix NAD+ to NADH for Complex I, conserving maximum energy (~2.5 ATP).",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-050",
      "question": "Oligomycin antibiotic inhibits mitochondrial ATP synthesis by binding directly to which component of ATP synthase?",
      "options": [
        "The Fo proton-translocating channel, blocking proton passage across the inner membrane",
        "Complex IV",
        "The central gamma stalk",
        "The F1 catalytic \u03b2 subunit"
      ],
      "correct": 0,
      "explanation": "Oligomycin binds the c-subunit ring of the Fo domain of ATP synthase, physically blocking the proton channel. Inhibiting proton flow halts c-ring rotation and halts ATP synthesis in F1.",
      "topic": "Carbohydrate Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-051",
      "question": "Long-chain fatty acids (LCFAs) are transported from the cytosol across the inner mitochondrial membrane for \u03b2-oxidation via which transport system?",
      "options": [
        "Glycerol Phosphate Shuttle",
        "Citrate-Malate Shuttle",
        "Carnitine Shuttle (CPT-I, Carnitine-Acylcarnitine Translocase, and CPT-II)",
        "Malate-Aspartate Shuttle"
      ],
      "correct": 2,
      "explanation": "Carnitine palmitoyltransferase-I (CPT-I) on the outer mitochondrial membrane conjugates fatty acyl-CoA to carnitine. Acylcarnitine translocates across the inner membrane where CPT-II regenerates fatty acyl-CoA in the matrix.",
      "topic": "Lipid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-052",
      "question": "What is the primary physiological allosteric inhibitor of Carnitine Palmitoyltransferase-I (CPT-I), preventing simultaneous fatty acid synthesis and \u03b2-oxidation?",
      "options": [
        "Malonyl-CoA",
        "Citrate",
        "Acetyl-CoA",
        "Palmitoyl-CoA"
      ],
      "correct": 0,
      "explanation": "Malonyl-CoA, synthesized by Acetyl-CoA carboxylase during fatty acid synthesis, allosterically inhibits CPT-I. This shuts down carnitine shuttle transport, preventing futile oxidation of newly synthesized fatty acids.",
      "topic": "Lipid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-053",
      "question": "Each cycle of mitochondrial \u03b2-oxidation of saturated fatty acids consists of which sequence of four enzymatic reactions?",
      "options": [
        "Hydration -> Oxidation -> Condensation -> Cleavage",
        "Phosphorylation -> Decarboxylation -> Oxidation -> Ligation",
        "Reduction -> Dehydration -> Reduction -> Cleavage",
        "Oxidation (FAD) -> Hydration -> Oxidation (NAD+) -> Thiolytic cleavage (Thiolase with CoA)"
      ],
      "correct": 3,
      "explanation": "\u03b2-Oxidation consists of: 1) Acyl-CoA DH (oxidizes C\u03b1-C\u03b2, yields FADH2); 2) Enoyl-CoA hydratase (adds H2O); 3) \u03b2-hydroxyacyl-CoA DH (oxidizes to \u03b2-ketoacyl, yields NADH); 4) Thiolase (cleaves Acetyl-CoA using CoA-SH).",
      "topic": "Lipid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-054",
      "question": "Complete \u03b2-oxidation of one molecule of Palmitic acid (16:0) yields how many molecules of Acetyl-CoA?",
      "options": [
        "7 Acetyl-CoA",
        "4 Acetyl-CoA",
        "8 Acetyl-CoA (via 7 cycles of \u03b2-oxidation)",
        "16 Acetyl-CoA"
      ],
      "correct": 2,
      "explanation": "A 16-carbon saturated fatty acid undergoes (16/2 - 1) = 7 cycles of \u03b2-oxidation, yielding 7 FADH2, 7 NADH, and 8 molecules of Acetyl-CoA.",
      "topic": "Lipid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-055",
      "question": "The committed, rate-limiting step of fatty acid de novo biosynthesis is catalyzed by which enzyme in the cytoplasm?",
      "options": [
        "HMG-CoA Reductase",
        "Fatty Acid Synthase (FAS)",
        "Acetyl-CoA Carboxylase (ACC), which requires Biotin and ATP to form Malonyl-CoA",
        "ATP-Citrate Lyase"
      ],
      "correct": 2,
      "explanation": "Acetyl-CoA Carboxylase (ACC) carboxylates acetyl-CoA to malonyl-CoA using ATP, CO2, and a covalently bound biotin cofactor. ACC is allosterically activated by citrate and inhibited by palmitoyl-CoA and AMPK phosphorylation.",
      "topic": "Lipid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-056",
      "question": "Fatty Acid Synthase (FAS) in mammals is a multifunctional homodimeric enzyme containing which prosthetic group on the Acyl Carrier Protein (ACP) domain?",
      "options": [
        "Lipoic acid",
        "Biotin",
        "Thiamine pyrophosphate",
        "4'-phosphopantetheine"
      ],
      "correct": 3,
      "explanation": "The ACP domain carries a flexible 4'-phosphopantetheine prosthetic arm (derived from coenzyme A) with a terminal -SH group that swings growing acyl intermediates between active catalytic centers.",
      "topic": "Lipid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-057",
      "question": "What is the primary reducing cofactor required for fatty acid biosynthesis catalyzed by Fatty Acid Synthase?",
      "options": [
        "NADPH (provided primarily by the Pentose Phosphate Pathway and Malic Enzyme)",
        "FADH2",
        "NADH",
        "FMNH2"
      ],
      "correct": 0,
      "explanation": "Each cycle of fatty acid elongation requires two reduction steps that utilize NADPH as electron donor (14 NADPH per synthesized palmitate molecule), primarily supplied by the pentose phosphate pathway.",
      "topic": "Lipid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-058",
      "question": "Ketone bodies (Acetoacetate, \u03b2-hydroxybutyrate, and Acetone) are synthesized in hepatic mitochondria when:",
      "options": [
        "Oxaloacetate is depleted by gluconeogenesis during prolonged starvation or untreated diabetes, causing acetyl-CoA to accumulate",
        "Glucose levels are high",
        "Insulin is elevated",
        "Fatty acid synthesis is active"
      ],
      "correct": 0,
      "explanation": "During starvation or diabetic ketoacidosis, intense gluconeogenesis drains oxaloacetate. Massive adipose lipolysis floods liver with acetyl-CoA that cannot enter the TCA cycle, diverting it into ketogenesis.",
      "topic": "Lipid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-059",
      "question": "Why is the liver incapable of utilizing ketone bodies as an energy source for its own metabolic needs?",
      "options": [
        "The liver cannot oxidize fatty acids",
        "Ketones are toxic to hepatocytes",
        "The liver lacks mitochondria",
        "The liver lacks \u03b2-ketoacyl-CoA transferase (Thiophorase / SCOT)"
      ],
      "correct": 3,
      "explanation": "To utilize acetoacetate, tissues require succinyl-CoA:3-ketoacid CoA transferase (thiophorase / SCOT) to transfer CoA from succinyl-CoA to acetoacetate. Liver tissue lacks thiophorase, preventing self-consumption of ketones.",
      "topic": "Lipid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-060",
      "question": "The rate-limiting enzyme in cholesterol biosynthesis and primary target of statin drugs is:",
      "options": [
        "Squalene Synthase",
        "HMG-CoA Synthase",
        "HMG-CoA Reductase",
        "7\u03b1-Hydroxylase"
      ],
      "correct": 2,
      "explanation": "HMG-CoA reductase in the ER membrane reduces HMG-CoA to mevalonate using 2 NADPH. Statins (atorvastatin, simvastatin) are structural analogs of HMG-CoA that competitively inhibit this enzyme, lowering blood LDL-cholesterol.",
      "topic": "Lipid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-061",
      "question": "Familial Hypercholesterolemia (FH) is an autosomal dominant disease caused primarily by genetic mutations in:",
      "options": [
        "Lipoprotein lipase",
        "The cell surface Low-Density Lipoprotein (LDL) receptor",
        "HMG-CoA reductase",
        "ApoA-1"
      ],
      "correct": 1,
      "explanation": "Defects in the LDL receptor (or ApoB-100) prevent receptor-mediated endocytosis of circulating LDL particles by hepatocytes, leading to severe hypercholesterolemia, tendon xanthomas, and premature atherosclerosis.",
      "topic": "Lipid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-062",
      "question": "Aspirin (acetylsalicylic acid) permanently suppresses inflammation and platelet aggregation by irreversibly inhibiting:",
      "options": [
        "Cyclooxygenase-1 and -2 (COX-1/COX-2) via covalent acetylation of an active-site Serine residue",
        "Lipoxygenase",
        "Phospholipase A2",
        "Prostaglandin synthase"
      ],
      "correct": 0,
      "explanation": "Aspirin transfers its acetyl group to Ser530 of COX-1 (and Ser516 of COX-2), sterically blocking arachidonic acid from reaching the catalytic pocket and preventing synthesis of thromboxane A2 and prostaglandins.",
      "topic": "Lipid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-063",
      "question": "Which apolipoprotein activates Lipoprotein Lipase (LPL) on capillary endothelial surfaces to unload triglycerides from chylomicrons and VLDL?",
      "options": [
        "ApoB-100",
        "ApoE",
        "ApoC-II",
        "ApoA-I"
      ],
      "correct": 2,
      "explanation": "Apolipoprotein C-II (ApoC-II) is an essential cofactor that activates lipoprotein lipase (LPL) in adipose and muscle capillaries, allowing hydrolysis of core triglycerides into free fatty acids and glycerol.",
      "topic": "Lipid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-064",
      "question": "Very Long-Chain Fatty Acids (VLCFAs, >22 carbons) cannot enter mitochondria directly and undergo initial oxidation in which organelle?",
      "options": [
        "Endoplasmic reticulum",
        "Lysosomes",
        "Golgi apparatus",
        "Peroxisomes (via peroxisomal \u03b2-oxidation)"
      ],
      "correct": 3,
      "explanation": "Peroxisomes initiate \u03b2-oxidation of VLCFAs (and branched-chain phytanic acid via \u03b1-oxidation). The initial oxidation transfers electrons directly to O2, producing hydrogen peroxide (H2O2) detoxified by catalase.",
      "topic": "Lipid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-065",
      "question": "Zellweger syndrome is a lethal congenital disorder caused by defective peroxisome biogenesis (mutations in PEX genes), leading to toxic accumulation of:",
      "options": [
        "Glycogen",
        "Urea",
        "Very Long-Chain Fatty Acids (VLCFAs) and phytanic acid",
        "Cholesterol crystals"
      ],
      "correct": 2,
      "explanation": "Mutations in PEX genes disrupt the import of peroxisomal matrix enzymes, causing complete absence of functional peroxisomes. VLCFAs and bile acid intermediates accumulate to neurotoxic levels, causing infant death.",
      "topic": "Lipid Metabolism",
      "difficulty": "Advanced"
    },
    {
      "id": "BCH-066",
      "question": "Brown adipose tissue generates heat without shivering through which inner mitochondrial membrane protein?",
      "options": [
        "Cytochrome c",
        "UCP1 (Thermogenin)",
        "Adenine nucleotide translocase",
        "UCP2"
      ],
      "correct": 1,
      "explanation": "UCP1 (thermogenin) acts as a regulated proton conductor in the inner mitochondrial membrane, short-circuiting the proton gradient generated by fuel oxidation and releasing the energy purely as heat.",
      "topic": "Lipid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-067",
      "question": "Phospholipase C hydrolyzes membrane phosphatidylinositol 4,5-bisphosphate (PIP2) to yield which two second messengers?",
      "options": [
        "Diacylglycerol (DAG) and Inositol 1,4,5-trisphosphate (IP3)",
        "Lysophospholipid and Arachidonate",
        "Phosphatidic acid and Choline",
        "Ceramide and Sphingosine"
      ],
      "correct": 0,
      "explanation": "PLC cleaves PIP2 before the phosphate group, releasing water-soluble IP3 (which triggers ER calcium release) and lipid-soluble DAG (which recruits and activates Protein Kinase C at the plasma membrane).",
      "topic": "Lipid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-068",
      "question": "Sphingomyelin differs from standard glycerophospholipids because its structural backbone is:",
      "options": [
        "Glycerol with three esterified fatty acids",
        "Sphingosine (an amino alcohol with an 18-carbon unsaturated hydrocarbon chain) rather than glycerol",
        "A steroid nucleus",
        "A cyclic polyol"
      ],
      "correct": 1,
      "explanation": "Sphingomyelin is built upon sphingosine (sphingoid base). A fatty acid is attached via an amide bond to C2 (forming ceramide), and a phosphocholine polar head group is attached to the C1 hydroxyl.",
      "topic": "Lipid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-069",
      "question": "Aminotransferases (transaminases) transfer \u03b1-amino groups from amino acids to \u03b1-ketoglutarate using which essential B6-derived prosthetic group?",
      "options": [
        "Thiamine pyrophosphate (TPP)",
        "Pyridoxal Phosphate (PLP)",
        "Flavin mononucleotide (FMN)",
        "Biotin"
      ],
      "correct": 1,
      "explanation": "PLP is covalently bound to a lysine \u03b5-amino group as an internal aldimine (Schiff base). During transamination, it forms an external aldimine with the substrate amino acid, shuttling the amino group to pyridoxamine phosphate.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-070",
      "question": "The primary circulating non-toxic carriers of waste ammonia in human blood from peripheral tissues to the liver are:",
      "options": [
        "Glutamine (from most tissues) and Alanine (from skeletal muscle via the glucose-alanine cycle)",
        "Free ammonium ions (NH4+)",
        "Urea exclusively",
        "Uric acid"
      ],
      "correct": 0,
      "explanation": "Free ammonia is neurotoxic. Tissues convert ammonia into neutral glutamine via glutamine synthetase. Exercising muscle transfers amino groups to pyruvate to form alanine, which travels to liver for urea synthesis.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-071",
      "question": "The rate-limiting committed enzyme of the Urea Cycle is located in the mitochondrial matrix and catalyzed by:",
      "options": [
        "Argininosuccinate Synthetase",
        "Ornithine Transcarbamoylase (OTC)",
        "Carbamoyl Phosphate Synthetase I (CPS-I), which requires N-acetylglutamate as an obligate allosteric activator",
        "Arginase"
      ],
      "correct": 2,
      "explanation": "CPS-I condenses NH4+, HCO3-, and 2 ATP to form carbamoyl phosphate inside mitochondria. CPS-I has an absolute requirement for N-acetylglutamate (NAG) as an allosteric activator.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-072",
      "question": "The two nitrogen atoms in a molecule of urea (NH2-CO-NH2) originate from which two donors?",
      "options": [
        "One from free ammonium ion (NH4+) via carbamoyl phosphate, and one from Aspartate",
        "Both from Glutamine",
        "One from Alanine and one from Glycine",
        "Both from free ammonia"
      ],
      "correct": 0,
      "explanation": "The first nitrogen enters as free ammonium (NH4+) in the CPS-I reaction. The second nitrogen is contributed by the amino group of Aspartate during the argininosuccinate synthetase reaction in the cytosol.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-073",
      "question": "Which enzyme catalyzes the final cytosolic reaction of the Urea Cycle, hydrolyzing arginine to yield urea and regenerating ornithine?",
      "options": [
        "Ornithine transcarbamoylase",
        "Arginase",
        "Urease",
        "Argininosuccinase (Argininosuccinate lyase)"
      ],
      "correct": 1,
      "explanation": "Arginase (predominantly Arginase-1 in hepatocytes) hydrolyzes the guanidino group of L-arginine, releasing urea and regenerating L-ornithine, which is transported back into mitochondria.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-074",
      "question": "Phenylketonuria (PKU) is an autosomal recessive inborn error of metabolism caused by a deficiency in:",
      "options": [
        "Phenylalanine Hydroxylase (PAH) or its cofactor Tetrahydrobiopterin (BH4)",
        "Homogentisate 1,2-dioxygenase",
        "Tyrosinase",
        "Branched-chain \u03b1-ketoacid dehydrogenase"
      ],
      "correct": 0,
      "explanation": "PAH converts phenylalanine to tyrosine using O2 and tetrahydrobiopterin (BH4). Enzyme deficiency leads to toxic accumulation of phenylalanine and phenylketones (phenylpyruvate, phenyllactate), causing severe neurotoxicity.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-075",
      "question": "Maple Syrup Urine Disease (MSUD) is caused by a metabolic block in the degradation of which group of amino acids?",
      "options": [
        "Basic amino acids: Lys, Arg, His",
        "Sulfur-containing amino acids: Cys, Met",
        "Aromatic amino acids: Phe, Tyr, Trp",
        "Branched-Chain Amino Acids: Leucine, Isoleucine, and Valine"
      ],
      "correct": 3,
      "explanation": "MSUD is caused by deficiency of the Branched-Chain \u03b1-Ketoacid Dehydrogenase complex (BCKDC), leading to accumulation of leucine, isoleucine, valine, and their \u03b1-keto acids, imparting a sweet maple syrup odor to urine.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-076",
      "question": "Alkaptonuria (characterized by urine turning black upon standing and dark connective tissue pigmentation) is caused by a deficiency of:",
      "options": [
        "Phenylalanine hydroxylase",
        "Fumarylacetoacetase",
        "Homogentisate 1,2-dioxygenase in tyrosine catabolism",
        "Tyrosinase"
      ],
      "correct": 2,
      "explanation": "Archibald Garrod identified alkaptonuria as the first 'inborn error of metabolism'. Homogentisic acid accumulates, oxidizes in air to an alkapton polymer, turning urine black and causing ochronotic arthritis.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-077",
      "question": "Albinism is caused by an inherited deficiency of which copper-dependent enzyme required for melanin pigment synthesis from tyrosine?",
      "options": [
        "DOPA decarboxylase",
        "Peroxidase",
        "Phenylalanine hydroxylase",
        "Tyrosinase"
      ],
      "correct": 3,
      "explanation": "Tyrosinase catalyzes the initial two steps converting L-tyrosine to DOPA and dopaquinone in melanocytes. Enzyme deficiency abolishes synthesis of eumelanin and pheomelanin, causing oculocutaneous albinism.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-078",
      "question": "Nitric Oxide (NO), a potent gaseous signaling vasodilator and neurotransmitter, is synthesized endogenously from which amino acid by Nitric Oxide Synthase (NOS)?",
      "options": [
        "L-Lysine",
        "L-Histidine",
        "L-Glutamate",
        "L-Arginine (yielding NO and Citrulline)"
      ],
      "correct": 3,
      "explanation": "NOS enzymes (eNOS, nNOS, iNOS) use NADPH, O2, FAD, FMN, and tetrahydrobiopterin (BH4) to oxidize the guanidino nitrogen of L-arginine, producing nitric oxide (NO) and L-citrulline.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-079",
      "question": "S-Adenosylmethionine (SAM), the universal methyl donor in cellular transmethylation reactions, is synthesized from ATP and:",
      "options": [
        "Serine",
        "Homocysteine",
        "Methionine",
        "Cysteine"
      ],
      "correct": 2,
      "explanation": "Methionine adenosyltransferase condenses methionine with ATP, displacing triphosphate to form SAM. The sulfonium methyl group is energetically primed for transfer to DNA, RNA, lipids, and proteins.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-080",
      "question": "Histamine, a potent chemical mediator of allergic responses and gastric acid secretion, is formed by decarboxylation of histidine catalyzed by:",
      "options": [
        "Histidase",
        "Monoamine oxidase",
        "DOPA decarboxylase",
        "Histidine decarboxylase (requiring PLP)"
      ],
      "correct": 3,
      "explanation": "Histidine decarboxylase is a PLP-dependent enzyme that cleaves the \u03b1-carboxyl group from L-histidine to generate histamine, stored in mast cell granules and basophils.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-081",
      "question": "GABA (\u03b3-aminobutyric acid), the primary inhibitory neurotransmitter in the mammalian central nervous system, is synthesized by decarboxylation of:",
      "options": [
        "Glycine",
        "Glutamine",
        "L-Glutamate by glutamate decarboxylase (GAD)",
        "L-Aspartate"
      ],
      "correct": 2,
      "explanation": "Glutamate decarboxylase (GAD) uses pyridoxal phosphate (PLP) to decarboxylate the excitatory neurotransmitter glutamate into the principal inhibitory neurotransmitter GABA.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-082",
      "question": "The tripeptide antioxidant Glutathione (GSH), which protects cells from oxidative damage, consists of:",
      "options": [
        "Alanyl-glycyl-cysteine",
        "\u03b3-L-Glutamyl-L-cysteinyl-glycine",
        "Aspartyl-phenylalanine methyl ester",
        "Glycyl-histidyl-lysine"
      ],
      "correct": 1,
      "explanation": "Glutathione is a tripeptide (\u03b3-Glu-Cys-Gly) featuring an atypical isopeptide bond between the glutamate \u03b3-carboxyl group and cysteine amino group, protecting it from cellular aminopeptidases.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-083",
      "question": "Creatine, which buffers cellular ATP pools as phosphocreatine in skeletal muscle, is biosynthesized from which three amino acids?",
      "options": [
        "Leucine, Isoleucine, and Valine",
        "Lysine, Histidine, and Tyrosine",
        "Glycine, Arginine, and Methionine (via SAM)",
        "Serine, Threonine, and Alanine"
      ],
      "correct": 2,
      "explanation": "In kidneys, arginine and glycine form guanidinoacetate. In liver, SAM methylates guanidinoacetate to form creatine, which enters muscle to be phosphorylated by creatine kinase into phosphocreatine.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-084",
      "question": "Heme biosynthesis begins in the mitochondrial matrix with the condensation of succinyl-CoA and glycine, catalyzed by the rate-limiting enzyme:",
      "options": [
        "Porphobilinogen deaminase",
        "Uroporphyrinogen decarboxylase",
        "\u03b4-Aminolevulinic Acid Synthase (ALAS), requiring PLP",
        "Ferrochelatase"
      ],
      "correct": 2,
      "explanation": "ALAS condenses glycine and succinyl-CoA to form \u03b4-aminolevulinic acid (ALA). It is allosterically feedback-inhibited and transcriptionally repressed by free heme/hemin. Lead inhibits downstream ALA dehydratase.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-085",
      "question": "Lead poisoning causes microcytic sideroblastic anemia primarily by inhibiting which two enzymes of the heme biosynthetic pathway?",
      "options": [
        "ALA synthase and Biliverdin reductase",
        "Uroporphyrinogen decarboxylase and Catalase",
        "Cytochrome oxidase",
        "\u03b4-Aminolevulinic acid dehydratase (ALAD) and Ferrochelatase"
      ],
      "correct": 3,
      "explanation": "Lead (Pb2+) binds essential sulfhydryl groups and displaces zinc in ALA dehydratase (porphobilinogen synthase) and iron in ferrochelatase, causing zinc-protoporphyrin accumulation and anemia.",
      "topic": "Amino Acid Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-086",
      "question": "In de novo purine nucleotide biosynthesis, the purine ring is assembled step-by-step starting on which activated ribose precursor?",
      "options": [
        "Ribulose-5-phosphate",
        "Ribose-5-phosphate",
        "5-Phosphoribosyl-1-pyrophosphate (PRPP)",
        "Glucose-6-phosphate"
      ],
      "correct": 2,
      "explanation": "Unlike pyrimidines, purine rings are built directly atom-by-atom on a ribose backbone. PRPP synthetase activates ribose-5-phosphate with ATP to form PRPP, the foundation for purine ring construction.",
      "topic": "Nucleotide Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-087",
      "question": "The committed step of de novo purine biosynthesis is catalyzed by PRPP glutamyl amidotransferase, which transfers an amino group from:",
      "options": [
        "Ammonia directly",
        "Aspartate",
        "Glycine",
        "Glutamine (yielding 5-phosphoribosylamine and glutamate)"
      ],
      "correct": 3,
      "explanation": "Glutamine-PRPP amidotransferase displaces pyrophosphate from PRPP using an amide nitrogen from glutamine, forming 5-phosphoribosyl-1-amine. It is inhibited by IMP, AMP, and GMP.",
      "topic": "Nucleotide Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-088",
      "question": "In de novo pyrimidine biosynthesis, what is the primary initial nucleotide intermediate synthesized before conversion to UMP, CMP, and TMP?",
      "options": [
        "Hypoxanthine",
        "Inosine monophosphate (IMP)",
        "Xanthine",
        "Orotate (Orotic acid)"
      ],
      "correct": 3,
      "explanation": "Unlike purines, the pyrimidine ring is synthesized as free orotate before attachment to PRPP. Orotate phosphoribosyltransferase couples orotate to PRPP, forming OMP, which is decarboxylated to UMP.",
      "topic": "Nucleotide Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-089",
      "question": "Methotrexate and aminopterin are potent anticancer chemotherapeutic agents that block dTMP synthesis by competitively inhibiting:",
      "options": [
        "Thymidylate Synthase",
        "PRPP Synthetase",
        "Ribonucleotide Reductase",
        "Dihydrofolate Reductase (DHFR)"
      ],
      "correct": 3,
      "explanation": "Methotrexate is a structural analog of folic acid that binds DHFR with 1,000-fold higher affinity than substrate. Inhibiting DHFR starves cells of tetrahydrofolate (N5,N10-methylene-THF), arresting dTMP and purine synthesis.",
      "topic": "Nucleotide Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-090",
      "question": "5-Fluorouracil (5-FU) is an antimetabolite prodrug converted intracellularly into FdUMP, which functions as a suicide inhibitor of:",
      "options": [
        "Thymidylate Synthase",
        "Cytidine Deaminase",
        "Dihydrofolate Reductase",
        "DNA Polymerase \u03b1"
      ],
      "correct": 0,
      "explanation": "FdUMP acts as a mechanism-based suicide inhibitor of thymidylate synthase. It forms a covalent ternary complex with enzyme and N5,N10-methylene-THF that cannot undergo \u03b2-elimination, halting thymidine synthesis ('thymineless death').",
      "topic": "Nucleotide Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-091",
      "question": "Ribonucleotide Reductase (RNR) reduces ribonucleoside diphosphates (NDPs) into deoxynucleoside diphosphates (dNDPs) using electrons donated by:",
      "options": [
        "FADH2",
        "Cytochrome c",
        "NADH directly",
        "Thioredoxin or Glutaredoxin"
      ],
      "correct": 3,
      "explanation": "RNR uses a catalytic tyrosyl free radical to reduce ribonucleotides. Redox-active cysteine pairs at the active site are oxidized to a disulfide bond, which is regenerated by reduced thioredoxin or glutaredoxin.",
      "topic": "Nucleotide Metabolism",
      "difficulty": "Advanced"
    },
    {
      "id": "BCH-092",
      "question": "Lesch-Nyhan syndrome is a severe X-linked recessive neurological disorder characterized by self-mutilation and hyperuricemia, caused by deficiency of:",
      "options": [
        "Adenosine Deaminase",
        "Adenine Phosphoribosyltransferase (APRT)",
        "Xanthine Oxidase",
        "Hypoxanthine-Guanine Phosphoribosyltransferase (HGPRT)"
      ],
      "correct": 3,
      "explanation": "HGPRT salvages hypoxanthine and guanine by transferring them onto PRPP to reform IMP and GMP. Enzyme deficiency stops purine salvage, elevating PRPP, driving massive de novo purine synthesis and degradation into uric acid.",
      "topic": "Nucleotide Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-093",
      "question": "Severe Combined Immunodeficiency (SCID) in children can be caused by an inherited deficiency of which purine catabolic enzyme, leading to toxic dATP accumulation in lymphocytes?",
      "options": [
        "Purine Nucleoside Phosphorylase (PNP)",
        "Adenosine Deaminase (ADA)",
        "Xanthine Oxidase",
        "Guanase"
      ],
      "correct": 1,
      "explanation": "ADA converts adenosine and deoxyadenosine to inosine. Without ADA, deoxyadenosine is phosphorylated to dATP, which allosterically inhibits ribonucleotide reductase, starving T and B lymphocytes of other dNTPs and causing cell death.",
      "topic": "Nucleotide Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-094",
      "question": "Allopurinol treats clinical gout (hyperuricemia) by inhibiting which enzyme responsible for oxidizing hypoxanthine to xanthine, and xanthine to uric acid?",
      "options": [
        "Urate oxidase",
        "HGPRT",
        "Uricase",
        "Xanthine Oxidase"
      ],
      "correct": 3,
      "explanation": "Allopurinol is oxidized by xanthine oxidase to alloxanthine (oxypurinol), which acts as a suicide inhibitor of xanthine oxidase, lowering insoluble uric acid formation and increasing excretion of more soluble hypoxanthine and xanthine.",
      "topic": "Nucleotide Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-095",
      "question": "In humans, the ultimate end-product of purine degradation excreted in urine is:",
      "options": [
        "Allantoin",
        "Uric acid",
        "Urea",
        "Ammonia"
      ],
      "correct": 1,
      "explanation": "Humans and higher apes lack the enzyme urate oxidase (uricase), meaning purine catabolism terminates at uric acid (urate). Most other mammals oxidize uric acid to water-soluble allantoin.",
      "topic": "Nucleotide Metabolism",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-096",
      "question": "Unlike purine degradation, catabolism of pyrimidine bases (thymine, uracil, cytosine) produces:",
      "options": [
        "Highly water-soluble metabolites: \u03b2-alanine, \u03b2-aminoisobutyrate, NH4+, and CO2",
        "Insoluble uric acid crystals",
        "Xanthine precipitates",
        "Urea crystals"
      ],
      "correct": 0,
      "explanation": "Pyrimidine rings undergo reductive ring opening, yielding soluble amino acids (\u03b2-alanine from uracil/cytosine and \u03b2-aminoisobutyrate from thymine) that are easily excreted or converted to succinyl-CoA without crystal formation.",
      "topic": "Nucleotide Metabolism",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-097",
      "question": "Which hormone activates hormone-sensitive lipase (HSL) in adipocytes via cAMP-PKA signaling to stimulate lipolysis?",
      "options": [
        "Growth hormone alone",
        "Insulin",
        "Thyroxine",
        "Glucagon and Epinephrine"
      ],
      "correct": 3,
      "explanation": "Glucagon and epinephrine bind Gs-coupled receptors on adipocytes, stimulating adenylyl cyclase, cAMP, and PKA. PKA phosphorylates perilipin and Hormone-Sensitive Lipase (HSL), triggering lipid droplet hydrolysis into free fatty acids.",
      "topic": "Metabolic Integration",
      "difficulty": "Beginner"
    },
    {
      "id": "BCH-098",
      "question": "Conversely, insulin promotes energy storage in liver and adipose tissue by activating which phosphodiesterase that degrades cAMP?",
      "options": [
        "AMPK",
        "PKA",
        "Phosphodiesterase 3B (PDE3B) and Protein Phosphatase 1 (PP1)",
        "Adenylyl cyclase"
      ],
      "correct": 2,
      "explanation": "Insulin stimulates Akt, which phosphorylates and activates PDE3B to hydrolyze cAMP to 5'-AMP. This deactivates PKA and stimulates Protein Phosphatase 1 (PP1), dephosphorylating and shutting down glycogen phosphorylase and lipolysis.",
      "topic": "Metabolic Integration",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-099",
      "question": "AMP-activated protein kinase (AMPK) acts as the cellular master energy sensor. It is activated by elevated AMP/ATP ratios and functions to:",
      "options": [
        "Switch on ATP-generating catabolic pathways (glycolysis, fatty acid oxidation) while switching off ATP-consuming anabolic pathways (fatty acid and protein synthesis)",
        "Promote glycogen and cholesterol synthesis",
        "Inhibit autophagy",
        "Inhibit glucose uptake"
      ],
      "correct": 0,
      "explanation": "AMPK detects low cellular energy (high AMP:ATP). It phosphorylates and inhibits ACC (shutting down fatty acid synthesis) and mTORC1 (shutting down protein synthesis), while promoting glucose uptake (GLUT4 translocation), fatty acid oxidation, and autophagy.",
      "topic": "Metabolic Integration",
      "difficulty": "Intermediate"
    },
    {
      "id": "BCH-100",
      "question": "During the first 24-48 hours of fasting, what is the primary metabolic process responsible for maintaining blood glucose levels?",
      "options": [
        "Hepatic Glycogenolysis",
        "Hepatic Gluconeogenesis from muscle amino acids",
        "Adipose lipolysis",
        "Ketogenesis"
      ],
      "correct": 0,
      "explanation": "During the initial phase of fasting, breakdown of liver glycogen stores (hepatic glycogenolysis) provides the vast majority of circulating blood glucose. As liver glycogen depletes after 24 hours, hepatic gluconeogenesis becomes the dominant glucose source.",
      "topic": "Metabolic Integration",
      "difficulty": "Beginner"
    }
  ]
};
