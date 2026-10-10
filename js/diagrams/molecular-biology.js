/**
 * BioBuddy - Scientific Diagram Library
 * Category 1: Molecular Biology and Genetics (6 Diagrams)
 */

const MOLECULAR_BIOLOGY_DIAGRAMS = [
  {
    "id": "dna-structure",
    "title": "DNA structure and complementary base pairing",
    "category": "Molecular Biology and Genetics",
    "categoryIcon": "🧬",
    "keywords": [
      "B-DNA",
      "double helix",
      "Watson-Crick",
      "hydrogen bonds",
      "phosphodiester",
      "antiparallel",
      "major groove",
      "minor groove",
      "Chargaff rule"
    ],
    "overview": "Deoxyribonucleic acid (DNA) is the molecular blueprint of cellular life, structured as a right-handed, antiparallel double helix originally elucidated by Watson and Crick in 1953. In canonical B-DNA, two polynucleotide strands run in opposite polarities (5' to 3' and 3' to 5') stabilized by a hydrophobic interior of stacked nitrogenous heterocyclic bases and an outer hydrophilic sugar-phosphate backbone. Complementary Watson-Crick base pairing strictly dictates adenine (A) pairing with thymine (T) via two hydrogen bonds, and guanine (G) pairing with cytosine (C) via three hydrogen bonds. The spatial geometry generates repeating major grooves (~22 Å) and minor grooves (~12 Å) that mediate sequence-specific recognition by regulatory DNA-binding proteins and transcription factors.",
    "components": [
      {
        "name": "Deoxyribose Sugar",
        "function": "A 5-carbon pentose sugar lacking a 2'-hydroxyl group, conferring greater chemical and hydrolytic stability to DNA compared to ribose in RNA."
      },
      {
        "name": "Phosphodiester Backbone",
        "function": "Repeating covalent bridges linking the 3'-carbon of one deoxyribose to the 5'-carbon of the next via a phosphate group, imparting a constant negative electrostatic charge at physiological pH."
      },
      {
        "name": "Purine Bases (A & G)",
        "function": "Planar bicyclic aromatic nitrogenous bases; Adenine forms 2 hydrogen bonds with Thymine, while Guanine forms 3 hydrogen bonds with Cytosine."
      },
      {
        "name": "Pyrimidine Bases (T & C)",
        "function": "Monocyclic aromatic nitrogenous bases; Thymine features a C5 methyl group that distinguishes it from Uracil, contributing to DNA damage recognition."
      },
      {
        "name": "Hydrogen Bond Network",
        "function": "Non-covalent electrostatic interactions between purines and pyrimidines (A=T: 2 H-bonds; G≡C: 3 H-bonds) providing base-pairing fidelity and reversible strand denaturing."
      },
      {
        "name": "Base-Stacking Interactions",
        "function": "Hydrophobic and van der Waals pi-pi orbital interactions between adjacent planar base pairs that provide over 60% of the thermodynamic duplex stabilization free energy."
      },
      {
        "name": "Major and Minor Grooves",
        "function": "Unequal surface helical indentations (major: 2.2 nm wide; minor: 1.2 nm wide) arising from the 120° and 240° angles across the glycosidic bonds, exposing distinct hydrogen-bond donors and acceptors."
      }
    ],
    "mechanism": [
      "Polynucleotide Polymerization: Monomers of 2'-deoxynucleoside triphosphates (dNTPs) are covalently joined by DNA polymerase via in-line nucleophilic attack of the 3'-OH group on the alpha-phosphate, releasing inorganic pyrophosphate (PPi).",
      "Antiparallel Chain Alignment: The two complementary chains align in antiparallel orientation (5'->3' opposite 3'->5'), optimizing hydrogen-bond dipole geometry between the heterocyclic rings.",
      "Watson-Crick Pairing & Stereochemistry: Planar purine-pyrimidine base pairs form perpendicular to the helical axis (10.5 base pairs per helical turn; 0.34 nm axial rise per base pair; 3.4 nm helical pitch).",
      "Pi-Orbital Electron Cloud Overlap: Vertical base stacking drives water exclusion from the duplex core, with hydrophobic thermodynamics providing the predominant driving force for helix stability.",
      "Groove Presentation & Protein Recognition: The resulting asymmetric cylindrical geometry exposes specific chemical patterns in the major groove (hydrogen bond donors, acceptors, methyl groups) enabling sequence-specific protein binding without unzipping the helix."
    ],
    "keyFacts": [
      "Dimensions of canonical B-DNA: Diameter = 2.0 nm (20 Å); Pitch per turn = 3.4 nm (34 Å); Base pair rise = 0.34 nm; 10.4–10.5 base pairs per complete 360° turn.",
      "Chargaff's Rules: In duplex DNA, [A] = [T] and [G] = [C]; consequently, purines [A + G] = pyrimidines [T + C], but the (A+T)/(G+C) ratio varies substantially between species.",
      "Thermodynamic Stability: G≡C pairs (3 hydrogen bonds) possess higher thermal melting temperatures (Tm) and thermodynamic stability than A=T pairs (2 hydrogen bonds).",
      "DNA Conformations: B-DNA is the physiological right-handed form; A-DNA is a dehydrated right-handed form with 11 bp/turn; Z-DNA is a left-handed zigzag duplex with 12 bp/turn formed at alternating purine-pyrimidine tracts."
    ],
    "commonMistakes": [
      "Confusing phosphodiester covalent bonds (which link adjacent nucleotides along a single strand) with hydrogen bonds (which hold the two opposing strands together).",
      "Assuming that hydrogen bonding alone stabilizes the double helix; base-stacking hydrophobic interactions actually contribute the majority of helical stabilization enthalpy.",
      "Drawing strands in parallel polarity rather than antiparallel polarity (5'->3' must face 3'->5').",
      "Believing A=T pairs have 3 hydrogen bonds and G≡C has 2 (G≡C has 3 hydrogen bonds; A=T has 2)."
    ],
    "mcqs": [
      {
        "question": "What is the axial rise per base pair and the helical pitch in canonical Watson-Crick B-DNA?",
        "options": [
          "0.34 nm axial rise and 3.4 nm pitch per turn",
          "0.26 nm axial rise and 2.8 nm pitch per turn",
          "0.37 nm axial rise and 4.5 nm pitch per turn",
          "0.20 nm axial rise and 2.0 nm pitch per turn"
        ],
        "answerIndex": 0,
        "explanation": "In canonical B-DNA, each base pair advances the helix along the central axis by 0.34 nm (3.4 Å). With approximately 10.5 base pairs per turn, the pitch of one complete helical turn is 3.4 nm (34 Å)."
      },
      {
        "question": "Which chemical interaction provides the greatest thermodynamic contribution to duplex DNA stability in aqueous solution?",
        "options": [
          "Base stacking via hydrophobic and pi-pi electron interactions",
          "Direct hydrogen bonding between complementary base pairs",
          "Electrostatic attraction between opposite phosphate groups",
          "Covalent disulfide linkages between deoxyribose rings"
        ],
        "answerIndex": 0,
        "explanation": "While Watson-Crick hydrogen bonding confers specificity of pairing, base-stacking interactions (hydrophobic effect and pi-pi orbital interactions between stacked aromatic rings) contribute the largest portion of the free energy stabilizing the duplex structure."
      },
      {
        "question": "According to Chargaff's rules, if a double-stranded DNA sample contains 28% Cytosine, what percentage of Adenine is present?",
        "options": [
          "22%",
          "28%",
          "44%",
          "14%"
        ],
        "answerIndex": 0,
        "explanation": "If Cytosine = 28%, then by complementary base pairing, Guanine = 28% (total G+C = 56%). The remaining 44% represents A+T. Since [A] = [T], Adenine = 44% / 2 = 22%."
      },
      {
        "question": "Which of the following DNA forms is characterized by a left-handed helical twist and a zigzag sugar-phosphate backbone?",
        "options": [
          "Z-DNA",
          "A-DNA",
          "B-DNA",
          "C-DNA"
        ],
        "answerIndex": 0,
        "explanation": "Z-DNA is a left-handed double helix containing 12 base pairs per turn with a characteristic zigzag backbone configuration, often adopted by alternating purine-pyrimidine sequences such as poly(dG-dC)."
      },
      {
        "question": "Why do sequence-specific DNA-binding proteins predominantly recognize target sites through the major groove rather than the minor groove?",
        "options": [
          "The major groove presents a distinct, unambiguous chemical code of hydrogen bond donors, acceptors, and methyl groups for all four base pair combinations",
          "The minor groove has no exposed atoms accessible to amino acid side chains",
          "The minor groove is completely shielded by divalent magnesium ions",
          "The major groove is entirely non-polar and excludes solvent water molecules"
        ],
        "answerIndex": 0,
        "explanation": "The major groove is wider (22 Å) and displays four unique patterns of hydrogen-bond donors, hydrogen-bond acceptors, and non-polar methyl groups (T) for A-T, T-A, G-C, and C-G, allowing unambiguous discrimination without strand separation."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Explain the thermodynamic basis of DNA denaturation (melting) and how G+C content affects the Tm.",
        "answer": "DNA denaturation occurs when thermal energy overcomes the non-covalent forces stabilizing the duplex (base-stacking and hydrogen bonds). The melting temperature (Tm) is defined as the temperature at which 50% of the double-stranded DNA is denatured into single strands. Because G≡C pairs have three hydrogen bonds and exhibit stronger base-stacking enthalpies than A=T pairs (which have two hydrogen bonds), DNA molecules with higher G+C content require greater thermal energy to melt, exhibiting a linearly higher Tm according to the Marmur-Doty relationship: Tm = 69.3 + 0.41(%G+C)."
      },
      {
        "question": "Contrast the structural features and biological significance of B-DNA, A-DNA, and Z-DNA.",
        "answer": "B-DNA is the physiological conformation in aqueous solution: right-handed, 2.0 nm diameter, 10.5 bp/turn, with distinct major and minor grooves. A-DNA forms in dehydrated conditions or in double-stranded RNA and RNA-DNA hybrids: right-handed, wider (2.6 nm diameter), 11 bp/turn, with base pairs tilted 20° off-axis, a deep narrow major groove, and shallow broad minor groove. Z-DNA is left-handed, slim (1.8 nm diameter), 12 bp/turn, forming in alternating purine-pyrimidine sequences under high salt or negative supercoiling, with purines in syn conformation and pyrimidines in anti conformation."
      }
    ],
    "svg": "<svg viewBox=\"0 0 800 500\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"DNA Double Helix Anatomy\">\n  <defs>\n    <linearGradient id=\"bbBackbone1\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#0284c7\"/>\n      <stop offset=\"100%\" stop-color=\"#0369a1\"/>\n    </linearGradient>\n    <linearGradient id=\"bbBackbone2\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#0d9488\"/>\n      <stop offset=\"100%\" stop-color=\"#0f766e\"/>\n    </linearGradient>\n    <filter id=\"bbShadow\" x=\"-10%\" y=\"-10%\" width=\"120%\" height=\"120%\">\n      <feDropShadow dx=\"1\" dy=\"2\" stdDeviation=\"3\" flood-opacity=\"0.15\"/>\n    </filter>\n  </defs>\n  \n  <rect width=\"100%\" height=\"100%\" fill=\"var(--bg-surface, #ffffff)\" rx=\"12\"/>\n  \n  <!-- Diagram Title Header -->\n  <text x=\"30\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"800\" fill=\"#0f172a\">DNA DOUBLE HELIX ARCHITECTURE (B-DNA)</text>\n  <text x=\"30\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0d9488\">Watson-Crick Antiparallel Complementary Duplex Model</text>\n  \n  <!-- Main Helix Illustration -->\n  <g transform=\"translate(140, 80)\">\n    <!-- Base Pairs Lines Across Helix -->\n    <!-- Turn 1 -->\n    <line x1=\"120\" y1=\"20\" x2=\"280\" y2=\"20\" stroke=\"#f43f5e\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n    <text x=\"200\" y=\"16\" font-family=\"monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#ffffff\" text-anchor=\"middle\">A = T</text>\n    \n    <line x1=\"105\" y1=\"50\" x2=\"295\" y2=\"50\" stroke=\"#10b981\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n    <text x=\"200\" y=\"46\" font-family=\"monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#ffffff\" text-anchor=\"middle\">G ≡ C</text>\n    \n    <line x1=\"110\" y1=\"80\" x2=\"290\" y2=\"80\" stroke=\"#f59e0b\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n    <text x=\"200\" y=\"76\" font-family=\"monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#ffffff\" text-anchor=\"middle\">T = A</text>\n    \n    <line x1=\"135\" y1=\"110\" x2=\"265\" y2=\"110\" stroke=\"#10b981\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n    <text x=\"200\" y=\"106\" font-family=\"monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#ffffff\" text-anchor=\"middle\">C ≡ G</text>\n    \n    <line x1=\"170\" y1=\"140\" x2=\"230\" y2=\"140\" stroke=\"#f43f5e\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n    <text x=\"200\" y=\"136\" font-family=\"monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#ffffff\" text-anchor=\"middle\">A = T</text>\n    \n    <!-- Crossover point -->\n    <circle cx=\"200\" cy=\"170\" r=\"6\" fill=\"#64748b\"/>\n    \n    <!-- Turn 2 -->\n    <line x1=\"170\" y1=\"200\" x2=\"230\" y2=\"200\" stroke=\"#10b981\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n    <text x=\"200\" y=\"196\" font-family=\"monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#ffffff\" text-anchor=\"middle\">G ≡ C</text>\n    \n    <line x1=\"135\" y1=\"230\" x2=\"265\" y2=\"230\" stroke=\"#f43f5e\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n    <text x=\"200\" y=\"226\" font-family=\"monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#ffffff\" text-anchor=\"middle\">T = A</text>\n    \n    <line x1=\"110\" y1=\"260\" x2=\"290\" y2=\"260\" stroke=\"#10b981\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n    <text x=\"200\" y=\"256\" font-family=\"monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#ffffff\" text-anchor=\"middle\">C ≡ G</text>\n    \n    <line x1=\"105\" y1=\"290\" x2=\"295\" y2=\"290\" stroke=\"#f59e0b\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n    <text x=\"200\" y=\"286\" font-family=\"monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#ffffff\" text-anchor=\"middle\">A = T</text>\n    \n    <line x1=\"120\" y1=\"320\" x2=\"280\" y2=\"320\" stroke=\"#10b981\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n    <text x=\"200\" y=\"316\" font-family=\"monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#ffffff\" text-anchor=\"middle\">G ≡ C</text>\n\n    <!-- Strand 1 (Leading / 5' to 3') Sine curve ribbon -->\n    <path d=\"M 120,0 C 80,60 120,130 200,170 C 280,210 320,280 280,340\" fill=\"none\" stroke=\"url(#bbBackbone1)\" stroke-width=\"12\" stroke-linecap=\"round\" filter=\"url(#bbShadow)\"/>\n    \n    <!-- Strand 2 (Antiparallel / 3' to 5') Sine curve ribbon -->\n    <path d=\"M 280,0 C 320,60 280,130 200,170 C 120,210 80,280 120,340\" fill=\"none\" stroke=\"url(#bbBackbone2)\" stroke-width=\"12\" stroke-linecap=\"round\" filter=\"url(#bbShadow)\"/>\n\n    <!-- Polarity End Tags -->\n    <rect x=\"90\" y=\"-18\" width=\"45\" height=\"20\" rx=\"4\" fill=\"#0284c7\"/>\n    <text x=\"112\" y=\"-4\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">5' (P)</text>\n    \n    <rect x=\"265\" y=\"-18\" width=\"45\" height=\"20\" rx=\"4\" fill=\"#0d9488\"/>\n    <text x=\"287\" y=\"-4\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">3' (OH)</text>\n    \n    <rect x=\"265\" y=\"345\" width=\"45\" height=\"20\" rx=\"4\" fill=\"#0284c7\"/>\n    <text x=\"287\" y=\"359\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">3' (OH)</text>\n    \n    <rect x=\"90\" y=\"345\" width=\"45\" height=\"20\" rx=\"4\" fill=\"#0d9488\"/>\n    <text x=\"112\" y=\"359\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">5' (P)</text>\n  </g>\n  \n  <!-- Dimension & Anatomical Annotations -->\n  <!-- Diameter Bracket -->\n  <line x1=\"220\" y1=\"120\" x2=\"460\" y2=\"120\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/>\n  <line x1=\"220\" y1=\"140\" x2=\"220\" y2=\"100\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"460\" y1=\"140\" x2=\"460\" y2=\"100\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <rect x=\"300\" y=\"108\" width=\"105\" height=\"24\" rx=\"4\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/>\n  <text x=\"352\" y=\"124\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">Diameter = 2.0 nm</text>\n  \n  <!-- Helical Pitch 3.4 nm (10 bp) -->\n  <line x1=\"490\" y1=\"80\" x2=\"490\" y2=\"420\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <line x1=\"480\" y1=\"80\" x2=\"500\" y2=\"80\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <line x1=\"480\" y1=\"420\" x2=\"500\" y2=\"420\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <rect x=\"500\" y=\"235\" width=\"135\" height=\"40\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#38bdf8\"/>\n  <text x=\"567\" y=\"253\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#0369a1\" text-anchor=\"middle\">Pitch: 3.4 nm</text>\n  <text x=\"567\" y=\"268\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#0284c7\" text-anchor=\"middle\">1 complete turn (10 bp)</text>\n  \n  <!-- Major and Minor Grooves -->\n  <path d=\"M 230,130 L 140,110\" stroke=\"#7c3aed\" stroke-width=\"1.5\" marker-end=\"url(#bbArrow)\"/>\n  <rect x=\"20\" y=\"145\" width=\"130\" height=\"34\" rx=\"6\" fill=\"#f5f3ff\" stroke=\"#c4b5fd\"/>\n  <text x=\"85\" y=\"161\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\" text-anchor=\"middle\">Major Groove (2.2 nm)</text>\n  <text x=\"85\" y=\"173\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">TF Binding Pocket</text>\n  \n  <rect x=\"20\" y=\"250\" width=\"130\" height=\"34\" rx=\"6\" fill=\"#f5f3ff\" stroke=\"#c4b5fd\"/>\n  <text x=\"85\" y=\"266\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\" text-anchor=\"middle\">Minor Groove (1.2 nm)</text>\n  <text x=\"85\" y=\"278\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">Narrow Glycosidic Angle</text>\n  \n  <!-- Base Legend Box -->\n  <g transform=\"translate(520, 310)\">\n    <rect width=\"250\" height=\"150\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n    <text x=\"15\" y=\"22\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">WATSON-CRICK BASE PAIRING</text>\n    \n    <circle cx=\"25\" cy=\"45\" r=\"7\" fill=\"#f43f5e\"/>\n    <text x=\"40\" y=\"49\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">Adenine (Purine) = Thymine (Pyr)</text>\n    <text x=\"40\" y=\"62\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"500\" fill=\"#64748b\">2 Hydrogen Bonds (N1-H...O4, N6-H...O4)</text>\n    \n    <circle cx=\"25\" cy=\"88\" r=\"7\" fill=\"#10b981\"/>\n    <text x=\"40\" y=\"92\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">Guanine (Purine) ≡ Cytosine (Pyr)</text>\n    <text x=\"40\" y=\"105\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"500\" fill=\"#64748b\">3 Hydrogen Bonds (Higher Tm Stability)</text>\n    \n    <rect x=\"18\" y=\"120\" width=\"12\" height=\"12\" rx=\"2\" fill=\"#0284c7\"/>\n    <text x=\"38\" y=\"130\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#334155\">Phosphodiester Bond Backbone</text>\n  </g>\n</svg>"
  },
  {
    "id": "dna-replication-fork",
    "title": "DNA replication fork, including leading and lagging strands",
    "category": "Molecular Biology and Genetics",
    "categoryIcon": "🧬",
    "keywords": [
      "replisome",
      "leading strand",
      "lagging strand",
      "Okazaki fragments",
      "helicase",
      "primase",
      "DNA polymerase III",
      "DNA ligase",
      "topoisomerase"
    ],
    "overview": "The DNA replication fork is the dynamic molecular machinery where parental double-stranded DNA is unwound and semi-conservatively duplicated with extraordinary fidelity. Coordinated by a multiprotein complex termed the replisome, replicative helicase (DnaB in prokaryotes, CMG complex in eukaryotes) unwinds the duplex at the replication apex. Because all known DNA polymerases synthesize DNA strictly in the 5' to 3' direction, synthesis is inherently asymmetric: the leading strand is synthesized continuously in the direction of fork progression, while the lagging strand is synthesized discontinuously away from the fork as discrete Okazaki fragments (~1,000–2,000 nt in bacteria; ~100–200 nt in eukaryotes) initiated by RNA primers.",
    "components": [
      {
        "name": "Replicative Helicase",
        "function": "Hexameric ring motor (DnaB / MCM2-7) that unwinds the parental DNA duplex by hydrolyzing ATP, moving along the replication fork."
      },
      {
        "name": "DNA Topoisomerase / Gyrase",
        "function": "Relieves positive supercoiling and torsional strain ahead of the progressing fork by introducing transient single- or double-strand breaks."
      },
      {
        "name": "Single-Stranded DNA-Binding Proteins (SSBs / RPA)",
        "function": "Cooperatively bind single-stranded DNA to prevent reannealing and protect against nucleolytic degradation without covering the base sequence."
      },
      {
        "name": "DNA Primase (DnaG)",
        "function": "Specialized RNA polymerase that synthesizes short RNA primers (~10–12 nt) complementary to the single-stranded template, providing essential 3'-OH termini."
      },
      {
        "name": "DNA Polymerase III Holoenzyme",
        "function": "Primary replicative polymerase with high catalytic speed and intrinsic 3'->5' proofreading exonuclease activity conferring high fidelity."
      },
      {
        "name": "Beta Sliding Clamp (PCNA in eukaryotes)",
        "function": "Toroidal ring dimer that encircles duplex DNA, tethering DNA Polymerase III to the template to confer extraordinary processivity (>50,000 bp without dissociation)."
      },
      {
        "name": "DNA Polymerase I",
        "function": "Removes RNA primers via unique 5'->3' nick-translation exonuclease activity and synthesizes repair DNA to fill the resulting gap."
      },
      {
        "name": "DNA Ligase",
        "function": "Catalyzes phosphodiester bond formation between adjacent 3'-OH and 5'-phosphate groups, sealing nicks between contiguous Okazaki fragments using NAD+ or ATP."
      }
    ],
    "mechanism": [
      "Initiation and Unwinding: DnaA binds oriC, recruiting DnaB helicase. DnaB hydrolyzes ATP to unzip parental base pairs, while DNA gyrase relieves accumulating upstream positive supercoils.",
      "Template Stabilization: SSBs coat the exposed single-stranded template strands to maintain an open replication bubble and prevent secondary hairpin formation.",
      "Primer Synthesis: DnaG primase synthesizes short RNA oligonucleotides (providing the required free 3'-OH group) on both the continuous leading strand and repeatedly on the lagging strand.",
      "Asymmetric Elongation: The replisome coordinates synthesis; the leading strand pol III extends continuously toward the fork, while the lagging strand pol III loops through a trombone model, synthesizing Okazaki fragments in the 5' to 3' direction away from fork progression.",
      "Primer Maturation and Nick Sealing: DNA Pol I binds the Okazaki fragment junction, removes the RNA primer in the 5'->3' direction while extending DNA, and leaves a single phosphodiester nick. DNA ligase covalently seals the nick using ATP/NAD+ to establish an unbroken daughter duplex."
    ],
    "keyFacts": [
      "Strict Polarity: All known DNA polymerases synthesize DNA exclusively in the 5' to 3' direction by adding deoxynucleoside monophosphates to a pre-existing 3'-OH primer terminus.",
      "Fidelity Mechanisms: Overall replication error rate is ~10^-10, achieved through nucleotide base selectivity (10^-5), 3'->5' exonuclease proofreading (10^-2), and post-replicative mismatch repair (10^-3).",
      "Okazaki Fragment Size: Bacterial Okazaki fragments average 1,000 to 2,000 nucleotides, whereas eukaryotic Okazaki fragments are much shorter, averaging 100 to 200 nucleotides.",
      "Trombone Model: Proposed by Bruce Alberts, the lagging strand template loops outward from the replisome, allowing both leading and lagging polymerases to move together coordinately along the duplex."
    ],
    "commonMistakes": [
      "Assuming that the lagging strand is synthesized chemically in the 3' to 5' direction; DNA synthesis on BOTH strands occurs strictly in the 5' to 3' direction.",
      "Believing primase synthesizes DNA primers; primase is an RNA polymerase that synthesizes RNA primers.",
      "Confusing DNA Polymerase I 5'->3' exonuclease (primer removal) with DNA Polymerase III 3'->5' exonuclease (proofreading error correction).",
      "Forgetting that topoisomerase acts upstream (ahead of the fork), not behind the replication machinery."
    ],
    "mcqs": [
      {
        "question": "Which enzymatic activity of bacterial DNA Polymerase I is responsible for the removal of RNA primers from Okazaki fragments?",
        "options": [
          "5' to 3' exonuclease activity",
          "3' to 5' exonuclease activity",
          "5' to 3' endonuclease activity",
          "3' to 5' polymerase activity"
        ],
        "answerIndex": 0,
        "explanation": "DNA Polymerase I possesses a unique 5' to 3' exonuclease activity that hydrolyzes RNA primers ahead of the synthesizing enzyme in a process termed nick translation, while its 3' to 5' exonuclease activity provides proofreading."
      },
      {
        "question": "What is the function of the toroidal beta-clamp (PCNA homolog) during prokaryotic DNA replication?",
        "options": [
          "It encircles the DNA duplex to tether DNA Polymerase III, drastically increasing processivity",
          "It hydrolyzes ATP to unwind the parental double helix at the fork apex",
          "It synthesizes complementary RNA primers for Okazaki fragment initiation",
          "It seals single-strand phosphodiester nicks between contiguous fragments"
        ],
        "answerIndex": 0,
        "explanation": "The beta sliding clamp is a ring-shaped protein loaded around DNA by the clamp loader; it locks DNA Polymerase III onto the template, converting an enzyme that would fall off after a few dozen bases into one capable of continuous replication across millions of base pairs."
      },
      {
        "question": "During lagging strand synthesis in Escherichia coli, Okazaki fragments are approximately how long?",
        "options": [
          "1,000 to 2,000 nucleotides",
          "100 to 200 nucleotides",
          "10 to 15 nucleotides",
          "10,000 to 20,000 nucleotides"
        ],
        "answerIndex": 0,
        "explanation": "In prokaryotes such as E. coli, Okazaki fragments are relatively long, spanning 1,000 to 2,000 nucleotides. In contrast, eukaryotic Okazaki fragments are roughly 100 to 200 nucleotides long."
      },
      {
        "question": "What role do Single-Stranded DNA-Binding (SSB) proteins play at the replication fork?",
        "options": [
          "They prevent the unwound single strands from reannealing or forming secondary hairpin structures",
          "They introduce negative supercoils into double-stranded DNA ahead of helicase",
          "They hydrolyze ribonucleotides to provide energy for replisome migration",
          "They activate origin recognition complex at the replication start site"
        ],
        "answerIndex": 0,
        "explanation": "SSBs bind cooperatively and with high affinity to exposed single-stranded DNA behind the helicase, preventing strand re-annealing and protecting vulnerable ssDNA from nucleases without obscuring bases from the polymerase."
      },
      {
        "question": "Which enzyme seals the final phosphodiester nick between adjacent Okazaki fragments after primer removal and gap filling?",
        "options": [
          "DNA Ligase",
          "DNA Polymerase III",
          "DnaG Primase",
          "DNA Topoisomerase I"
        ],
        "answerIndex": 0,
        "explanation": "Once DNA Pol I removes the RNA primer and fills the resulting gap with dNTPs, a nick remains between the 3'-OH of the newly synthesized DNA and the 5'-phosphate of the downstream fragment. DNA Ligase couples ATP or NAD+ cleavage to seal this phosphodiester bond."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Explain how the Trombone Model resolves the geometric paradox of simultaneous bidirectional replication by dimeric DNA Pol III.",
        "answer": "The paradox arises because parental DNA is antiparallel, yet both core polymerases within the replisome move forward coordinately with the fork. In the Trombone Model (proposed by Bruce Alberts), the lagging strand template loops around the lagging core polymerase. As pol III synthesizes an Okazaki fragment (5'->3'), the loop expands like the slide of a trombone. Upon completing the fragment, pol III releases the beta clamp, the loop collapses, and the enzyme re-associates with a new RNA primer and sliding clamp closer to the fork apex."
      },
      {
        "question": "Contrast the energy cofactor requirements and reaction mechanisms of bacterial versus bacteriophage T4 / eukaryotic DNA ligases.",
        "answer": "Bacterial DNA ligase (e.g., E. coli LigA) utilizes nicotinamide adenine dinucleotide (NAD+) as its energy cofactor, releasing nicotinamide mononucleotide (NMN) and AMP. In contrast, bacteriophage T4 DNA ligase and eukaryotic DNA ligases use adenosine triphosphate (ATP), releasing inorganic pyrophosphate (PPi). Both proceed through an identical three-step mechanism: (1) Formation of a covalent enzyme-AMP intermediate (adenylylation of active-site lysine); (2) Transfer of AMP to the 5'-phosphate of the nicked substrate to form an adenylylated DNA intermediate (AppDNA); (3) Nucleophilic attack by the adjacent 3'-OH on the 5'-phosphate, forming the phosphodiester bond and releasing free AMP."
      }
    ],
    "svg": "<svg viewBox=\"0 0 800 500\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"DNA Replication Fork\">\n  <defs>\n    <marker id=\"rfArrow\" viewBox=\"0 0 10 10\" refX=\"6\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/>\n    </marker>\n  </defs>\n  <rect width=\"100%\" height=\"100%\" fill=\"var(--bg-surface, #ffffff)\" rx=\"12\"/>\n  \n  <text x=\"30\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"800\" fill=\"#0f172a\">DNA REPLICATION FORK ARCHITECTURE</text>\n  <text x=\"30\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0d9488\">Asymmetric Replisome &amp; Semi-Discontinuous Polymerization</text>\n\n  <!-- Unwound parental fork -->\n  <!-- Parental Double Helix on Right -->\n  <path d=\"M 520,240 C 600,240 680,220 760,220\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"6\"/>\n  <path d=\"M 520,260 C 600,260 680,280 760,280\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"6\"/>\n  <!-- Base pair rungs in parental helix -->\n  <line x1=\"560\" y1=\"237\" x2=\"560\" y2=\"263\" stroke=\"#cbd5e1\" stroke-width=\"3\"/>\n  <line x1=\"600\" y1=\"233\" x2=\"600\" y2=\"267\" stroke=\"#cbd5e1\" stroke-width=\"3\"/>\n  <line x1=\"650\" y1=\"228\" x2=\"650\" y2=\"272\" stroke=\"#cbd5e1\" stroke-width=\"3\"/>\n  <line x1=\"710\" y1=\"223\" x2=\"710\" y2=\"277\" stroke=\"#cbd5e1\" stroke-width=\"3\"/>\n  \n  <text x=\"730\" y=\"205\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#475569\">Parental 3'</text>\n  <text x=\"730\" y=\"305\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#475569\">Parental 5'</text>\n  \n  <!-- DNA Topoisomerase ahead of fork -->\n  <circle cx=\"680\" cy=\"250\" r=\"28\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"2\"/>\n  <text x=\"680\" y=\"247\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#854d0e\" text-anchor=\"middle\">DNA GYRASE</text>\n  <text x=\"680\" y=\"259\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"600\" fill=\"#a16207\" text-anchor=\"middle\">Topoisomerase II</text>\n  \n  <!-- DNA Helicase Hexamer Ring at fork junction -->\n  <polygon points=\"490,210 540,230 540,270 490,290 460,250\" fill=\"#f59e0b\" stroke=\"#d97706\" stroke-width=\"2.5\"/>\n  <text x=\"500\" y=\"247\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">HELICASE</text>\n  <text x=\"500\" y=\"260\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"700\" fill=\"#ffffff\" text-anchor=\"middle\">(DnaB hexamer)</text>\n  \n  <!-- Upper Fork Arm: Leading Strand Template (3' to 5') -->\n  <path d=\"M 480,220 C 400,160 300,130 50,130\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"6\"/>\n  <text x=\"25\" y=\"125\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">3' End</text>\n  \n  <!-- Leading Strand Synthesis (Continuous 5' to 3' toward fork) -->\n  <path d=\"M 80,155 L 430,155\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"6\" marker-end=\"url(#rfArrow)\"/>\n  <text x=\"45\" y=\"160\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#0284c7\">5'</text>\n  \n  <!-- DNA Pol III on Leading Strand -->\n  <rect x=\"360\" y=\"120\" width=\"75\" height=\"55\" rx=\"8\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"397\" y=\"145\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">DNA POL III</text>\n  <text x=\"397\" y=\"158\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"600\" fill=\"#0369a1\" text-anchor=\"middle\">+ Sliding Clamp</text>\n\n  <!-- Lower Fork Arm: Lagging Strand Template (5' to 3') -->\n  <path d=\"M 480,280 C 400,340 300,370 50,370\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"6\"/>\n  <text x=\"25\" y=\"385\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">5' End</text>\n\n  <!-- SSB proteins stabilizing single strands -->\n  <circle cx=\"340\" cy=\"345\" r=\"9\" fill=\"#a78bfa\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/>\n  <circle cx=\"365\" cy=\"340\" r=\"9\" fill=\"#a78bfa\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/>\n  <circle cx=\"390\" cy=\"325\" r=\"9\" fill=\"#a78bfa\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/>\n  <circle cx=\"415\" cy=\"305\" r=\"9\" fill=\"#a78bfa\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/>\n  <text x=\"380\" y=\"368\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#6d28d9\">SSB Tetramers</text>\n\n  <!-- Lagging Strand Discontinuous Okazaki Fragments -->\n  <!-- Fragment 1 (Oldest, sealed by Ligase) -->\n  <rect x=\"80\" y=\"345\" width=\"25\" height=\"6\" fill=\"#f43f5e\" rx=\"2\"/>\n  <line x1=\"108\" y1=\"348\" x2=\"190\" y2=\"348\" stroke=\"#0284c7\" stroke-width=\"6\" marker-end=\"url(#rfArrow)\"/>\n  \n  <!-- Fragment 2 (Being synthesized) -->\n  <rect x=\"210\" y=\"345\" width=\"25\" height=\"6\" fill=\"#f43f5e\" rx=\"2\"/>\n  <line x1=\"238\" y1=\"348\" x2=\"310\" y2=\"348\" stroke=\"#0284c7\" stroke-width=\"6\" marker-end=\"url(#rfArrow)\"/>\n  \n  <!-- DNA Ligase sealing nick between fragments -->\n  <ellipse cx=\"202\" cy=\"348\" rx=\"14\" ry=\"18\" fill=\"#ec4899\" stroke=\"#db2777\" stroke-width=\"2\"/>\n  <text x=\"202\" y=\"352\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">LIGASE</text>\n\n  <!-- RNA Primase synthesizing new primer -->\n  <rect x=\"420\" y=\"355\" width=\"60\" height=\"35\" rx=\"6\" fill=\"#fb7185\" stroke=\"#e11d48\" stroke-width=\"2\"/>\n  <text x=\"450\" y=\"372\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">PRIMASE</text>\n  <text x=\"450\" y=\"383\" font-family=\"system-ui, sans-serif\" font-size=\"7\" font-weight=\"600\" fill=\"#ffffff\" text-anchor=\"middle\">RNA Primer</text>\n\n  <!-- Explanatory Label Banners -->\n  <g transform=\"translate(40, 420)\">\n    <rect width=\"720\" height=\"60\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n    <text x=\"20\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\">LEADING STRAND:</text>\n    <text x=\"145\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"500\" fill=\"#334155\">Continuous synthesis pointing directly into the opening replication fork (5'→3').</text>\n    <text x=\"20\" y=\"46\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#e11d48\">LAGGING STRAND:</text>\n    <text x=\"150\" y=\"46\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"500\" fill=\"#334155\">Discontinuous Okazaki fragments initiated by RNA primers (pink) and joined by DNA Ligase.</text>\n  </g>\n</svg>"
  },
  {
    "id": "transcription-rna-processing",
    "title": "Transcription and RNA processing",
    "category": "Molecular Biology and Genetics",
    "categoryIcon": "🧬",
    "keywords": [
      "transcription",
      "RNA polymerase",
      "promoter",
      "TATA box",
      "capping",
      "splicing",
      "polyadenylation",
      "introns",
      "spliceosome"
    ],
    "overview": "Transcription is the enzymatic synthesis of RNA molecules from a complementary DNA template, representing the primary node of genetic regulation. In prokaryotes, a single core RNA polymerase holoenzyme complexed with a sigma factor transcribes polycistronic mRNAs without compartmentalized post-transcriptional processing. In eukaryotes, three distinct RNA polymerases operate inside the nucleus, with RNA Polymerase II transcribing protein-coding pre-mRNAs. Eukaryotic pre-mRNA undergoes extensive co-transcriptional processing: 5' capping with 7-methylguanosine, removal of non-coding introns by the dynamic spliceosome (U1–U6 snRNPs), and 3' cleavage and polyadenylation, yielding mature mRNA competent for nuclear export and translation.",
    "components": [
      {
        "name": "RNA Polymerase II",
        "function": "Multisubunit eukaryotic enzyme that synthesizes pre-mRNA 5' to 3'; its C-terminal domain (CTD) heptapeptide repeat coordinates RNA-processing factors."
      },
      {
        "name": "Core Promoter (TATA Box / Inr)",
        "function": "Specific DNA sequences (~-25 to -30 bp upstream) recognized by General Transcription Factors (TFIID/TBP) to recruit Pol II and initiate assembly."
      },
      {
        "name": "Sigma Factor (Prokaryotes) / GTFs (Eukaryotes)",
        "function": "Transiently associate with core polymerase to ensure sequence-specific promoter binding and open-complex formation."
      },
      {
        "name": "5' Cap (7-methylguanosine)",
        "function": "A 5'-to-5' triphosphate bridge cap added early in transcription that protects mRNA from 5' exonucleases and recruits the ribosome initiation factor eIF4E."
      },
      {
        "name": "Spliceosome (snRNPs U1, U2, U4, U5, U6)",
        "function": "Large ribonucleoprotein machine that catalyzes two sequential transesterification reactions to excise non-coding introns as a lariat and splice exons together."
      },
      {
        "name": "Branch Point Adenosine",
        "function": "Conserved adenosine residue inside the intron whose 2'-OH carries out the first nucleophilic attack on the 5' splice donor site."
      },
      {
        "name": "Poly(A) Polymerase & Cleavage Factors (CPSF/CstF)",
        "function": "Endonucleolytically cleave pre-mRNA downstream of the AAUAAA consensus signal and add 200–250 adenine residues to the 3' end to promote stability and nuclear export."
      }
    ],
    "mechanism": [
      "Promoter Recognition and Pre-Initiation: General transcription factors (TFIIA, TFIIB, TFIID/TBP, TFIIE, TFIIF, TFIIH) assemble at the TATA box, recruiting RNA Polymerase II into a closed complex.",
      "Open Complex Formation & Promoter Escape: TFIIH helicase unwinds ~14 bp of DNA around the transcription start site. TFIIH kinase phosphorylates Ser5 of the Pol II CTD, enabling promoter escape.",
      "Elongation & 5' Capping: As RNA emerges from Pol II (~20–30 nt), capping enzymes bind Ser5-P CTD and attach 7-methylguanosine via an atypical 5'-to-5' triphosphate linkage.",
      "Spliceosome Assembly & Splicing: As Ser2 of CTD is phosphorylated, the spliceosome assembles cotranscriptionally. U1 binds 5' GU donor site, U2 binds the branch point A. Two transesterification reactions cleave introns as a lariat and ligate exons.",
      "Cleavage, Polyadenylation & Termination: Pol II transcribes the poly(A) signal (AAUAAA). CPSF and CstF bind, cleave the nascent pre-mRNA, and Poly(A) Polymerase adds a poly(A) tail of ~200 adenines without requiring a template."
    ],
    "keyFacts": [
      "RNA Polymerase Classes: Pol I transcribes 28S, 18S, 5.8S rRNAs; Pol II transcribes pre-mRNA, snRNA, miRNA; Pol III transcribes tRNA, 5S rRNA, and U6 snRNA.",
      "Splice Junction Consensus: Canonical eukaryotic introns adhere to the \"Chambon rule\" with conserved 5' GU donor, branch site adenosine, and 3' AG acceptor dinucleotides.",
      "Transesterification Chemistry: Splicing involves two isoenergetic transesterification steps requiring no ATP for bond formation (ATP is consumed for spliceosome rearrangement).",
      "Inhibitor Pharmacology: Alpha-amanitin (from Amanita phalloides) selectively inhibits eukaryotic RNA Pol II at low nanomolar concentrations, Pol III at higher concentrations, and Pol I not at all."
    ],
    "commonMistakes": [
      "Believing RNA Polymerase requires an RNA primer to initiate transcription; RNA polymerases can initiate de novo, unlike DNA polymerases.",
      "Confusing the template strand (antisense, read 3'->5') with the coding strand (sense, identical in sequence to mRNA except T->U).",
      "Assuming that bacterial mRNAs undergo splicing and 5' capping; standard prokaryotic mRNAs lack capping, polyadenylation, and splicing.",
      "Thinking polyadenylation requires a poly-T DNA template; poly(A) polymerase synthesizes the poly(A) tail template-independently using ATP."
    ],
    "mcqs": [
      {
        "question": "Which chemical linkage connects the 7-methylguanosine cap to the first nucleotide of eukaryotic pre-mRNA?",
        "options": [
          "5' to 5' triphosphate bridge",
          "3' to 5' phosphodiester bond",
          "2' to 5' phosphodiester linkage",
          "1' to 5' glycosidic linkage"
        ],
        "answerIndex": 0,
        "explanation": "The 5' cap is formed by adding a guanosine nucleotide upside-down to the initial triphosphate of pre-mRNA, creating a unique 5'-to-5' triphosphate bridge that is resistant to cellular 5' exoribonucleases."
      },
      {
        "question": "Which eukaryotic RNA polymerase is responsible for synthesizing ribosomal 5S rRNA and tRNAs?",
        "options": [
          "RNA Polymerase III",
          "RNA Polymerase I",
          "RNA Polymerase II",
          "Mitochondrial RNA Polymerase"
        ],
        "answerIndex": 0,
        "explanation": "RNA Polymerase III transcribes small non-coding RNAs including all transfer RNAs (tRNAs), 5S ribosomal RNA, and U6 spliceosomal snRNA."
      },
      {
        "question": "What nucleophile initiates the first transesterification step of pre-mRNA splicing?",
        "options": [
          "The 2'-hydroxyl group of the invariant branch-point adenosine",
          "The 3'-hydroxyl group of the upstream exon",
          "The 5'-phosphate of the downstream intron",
          "The amino nitrogen of the U1 snRNP lysine residue"
        ],
        "answerIndex": 0,
        "explanation": "The first transesterification reaction is initiated when the 2'-OH of the conserved branch-point adenosine attacks the 5' splice donor site, releasing the 5' exon and forming a branched lariat intermediate."
      },
      {
        "question": "What conserved hexanucleotide sequence in eukaryotic pre-mRNA signals endonucleolytic cleavage and polyadenylation?",
        "options": [
          "AAUAAA",
          "TATAAA",
          "UAAUAA",
          "GGCCGG"
        ],
        "answerIndex": 0,
        "explanation": "The consensus sequence AAUAAA located 10 to 30 nucleotides upstream of the cleavage site is recognized by Cleavage and Polyadenylation Specificity Factor (CPSF)."
      },
      {
        "question": "Alpha-amanitin, a deadly toxin from the death cap mushroom Amanita phalloides, preferentially inhibits which enzyme at nanomolar concentrations?",
        "options": [
          "RNA Polymerase II",
          "RNA Polymerase I",
          "Taq DNA Polymerase",
          "DNA Ligase IV"
        ],
        "answerIndex": 0,
        "explanation": "Alpha-amanitin binds tightly to the funnel and bridge helix of eukaryotic RNA Polymerase II, halting translocation at concentrations as low as 10^-8 M."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Detail the two-step chemical transesterification mechanism catalyzed by the spliceosome during pre-mRNA splicing.",
        "answer": "Splicing proceeds through two isoenergetic transesterification reactions: Step 1: The 2'-OH of the conserved branch-point adenosine carries out a nucleophilic attack on the phosphodiester bond at the 5' splice donor site (GU). This cleaves the 5' exon and forms an atypical 2'-5' phosphodiester bond between the branch adenosine and the 5' guanosine, creating a lariat intron-3' exon intermediate. Step 2: The liberated 3'-OH of the 5' exon attacks the phosphodiester bond at the 3' splice acceptor site (AG). This ligates the two exons via a standard 3'-5' phosphodiester bond and releases the excised intron lariat, which is subsequently debranched and degraded."
      },
      {
        "question": "Describe the functional role of the RNA Polymerase II C-Terminal Domain (CTD) phosphorylation cycle in coordinating transcription with RNA processing.",
        "answer": "The CTD of eukaryotic Pol II consists of tandem heptapeptide repeats (consensus Tyr1-Ser2-Pro3-Thr4-Ser5-Pro6-Ser7). Dynamic phosphorylation acts as a regulatory landing pad: at initiation, TFIIH phosphorylates Ser5, which recruits capping enzymes (guanylyltransferase) as the transcript emerges (~25 nt). During the transition to productive elongation, P-TEFb kinase phosphorylates Ser2 while Ser5 is dephosphorylated; Ser2 phosphorylation recruits spliceosomal complexes and polyadenylation cleavage factors (CPSF/CstF). Thus, the CTD phosphorylation code spatially and temporally couples transcription with mRNA maturation."
      }
    ],
    "svg": "<svg viewBox=\"0 0 800 500\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Transcription Mechanism\">\n  <rect width=\"100%\" height=\"100%\" fill=\"var(--bg-surface, #ffffff)\" rx=\"12\"/>\n  \n  <text x=\"30\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"800\" fill=\"#0f172a\">TRANSCRIPTION BUBBLE &amp; mRNA SYNTHESIS</text>\n  <text x=\"30\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0d9488\">DNA-Directed RNA Polymerase Catalytic Cycle</text>\n\n  <!-- DNA Strands -->\n  <!-- Coding Strand 5' to 3' -->\n  <path d=\"M 40,160 L 260,160 C 310,100 450,100 500,160 L 760,160\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"6\"/>\n  <text x=\"15\" y=\"165\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"800\" fill=\"#0f172a\">5'</text>\n  <text x=\"770\" y=\"165\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"800\" fill=\"#0f172a\">3'</text>\n  <text x=\"110\" y=\"145\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#475569\">Coding (Sense) Strand</text>\n\n  <!-- Template Strand 3' to 5' -->\n  <path d=\"M 40,240 L 260,240 C 310,300 450,300 500,240 L 760,240\" fill=\"none\" stroke=\"#334155\" stroke-width=\"6\"/>\n  <text x=\"15\" y=\"245\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"800\" fill=\"#0f172a\">3'</text>\n  <text x=\"770\" y=\"245\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"800\" fill=\"#0f172a\">5'</text>\n  <text x=\"110\" y=\"260\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#475569\">Template (Antisense) Strand</text>\n\n  <!-- RNA Polymerase Hologram / Bubble Boundary -->\n  <ellipse cx=\"380\" cy=\"200\" rx=\"140\" ry=\"110\" fill=\"#a7f3d0\" stroke=\"#059669\" stroke-width=\"3\" opacity=\"0.6\"/>\n  <text x=\"380\" y=\"115\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"900\" fill=\"#065f46\" text-anchor=\"middle\">RNA POLYMERASE II</text>\n\n  <!-- Active Site -->\n  <circle cx=\"390\" cy=\"225\" r=\"16\" fill=\"#10b981\" stroke=\"#047857\" stroke-width=\"2\"/>\n  <text x=\"390\" y=\"229\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">Mg2+</text>\n\n  <!-- Nascent mRNA Transcript (Red) coming out from active site -->\n  <path d=\"M 400,225 C 370,225 320,230 280,260 C 240,290 200,380 140,380\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n  <!-- 5' Cap on mRNA -->\n  <circle cx=\"140\" cy=\"380\" r=\"14\" fill=\"#f43f5e\" stroke=\"#be123c\" stroke-width=\"2\"/>\n  <text x=\"140\" y=\"384\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">m7G</text>\n  <text x=\"140\" y=\"410\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#be123c\" text-anchor=\"middle\">5' Cap</text>\n  <text x=\"410\" y=\"215\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#e11d48\">3' Growing End</text>\n\n  <!-- rNTP Precursors Entering -->\n  <g transform=\"translate(480, 270)\">\n    <rect width=\"110\" height=\"34\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#f59e0b\"/>\n    <text x=\"55\" y=\"16\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#b45309\" text-anchor=\"middle\">rNTP Precursors</text>\n    <text x=\"55\" y=\"28\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"600\" fill=\"#78350f\" text-anchor=\"middle\">ATP, UTP, GTP, CTP</text>\n    <line x1=\"15\" y1=\"5\" x2=\"-40\" y2=\"-30\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-dasharray=\"3 3\"/>\n  </g>\n\n  <!-- Promoter Box Marker -->\n  <rect x=\"180\" y=\"145\" width=\"60\" height=\"30\" rx=\"4\" fill=\"#bfdbfe\" stroke=\"#3b82f6\"/>\n  <text x=\"210\" y=\"164\" font-family=\"monospace\" font-size=\"11\" font-weight=\"800\" fill=\"#1e40af\" text-anchor=\"middle\">-10 TATA</text>\n\n  <!-- Legend Box -->\n  <g transform=\"translate(520, 340)\">\n    <rect width=\"250\" height=\"130\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n    <text x=\"15\" y=\"22\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">KEY TRANSCRIPTION PHASES</text>\n    <text x=\"15\" y=\"44\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#0284c7\">1. Initiation:</text>\n    <text x=\"80\" y=\"44\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"500\" fill=\"#334155\">TFII factors bind TATA promoter.</text>\n    <text x=\"15\" y=\"66\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#059669\">2. Elongation:</text>\n    <text x=\"88\" y=\"66\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"500\" fill=\"#334155\">RNA Pol II unwinds ~17 bp bubble.</text>\n    <text x=\"15\" y=\"88\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#e11d48\">3. Termination:</text>\n    <text x=\"96\" y=\"88\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"500\" fill=\"#334155\">Polyadenylation signal (AAUAAA).</text>\n    <text x=\"15\" y=\"112\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#64748b\">Direction: 5'→3' Synthesis (No Primer Required)</text>\n  </g>\n</svg>"
  },
  {
    "id": "translation",
    "title": "Translation, including ribosome, mRNA, tRNA, codons, and peptide formation",
    "category": "Molecular Biology and Genetics",
    "categoryIcon": "🧬",
    "keywords": [
      "translation",
      "ribosome",
      "peptidyl transferase",
      "ribozyme",
      "tRNA",
      "codon",
      "anticodon",
      "EF-Tu",
      "EF-G",
      "Shine-Dalgarno"
    ],
    "overview": "Translation is the cellular process of decoding genetic information encoded in messenger RNA into a polypeptide chain of specific amino acid sequence. Catalyzed by the ribosome (a massive ribonucleoprotein complex acting as a ribozyme), translation occurs across three phases: initiation, elongation, and termination. Transfer RNAs (tRNAs) act as molecular adaptors, each covalently charged with its cognate amino acid by an aminoacyl-tRNA synthetase and possessing a trinucleotide anticodon. The ribosome orchestrates accurate codon-anticodon pairing across its three functional sites: Aminoacyl (A), Peptidyl (P), and Exit (E) sites, driving peptide bond synthesis and GTP-dependent translocation.",
    "components": [
      {
        "name": "Small Ribosomal Subunit (30S / 40S)",
        "function": "Binds mRNA and inspects codon-anticodon base pairing with ribosomal RNA (16S / 18S) decoding center, ensuring translational accuracy."
      },
      {
        "name": "Large Ribosomal Subunit (50S / 60S)",
        "function": "Contains the Peptidyl Transferase Center (PTC), where 23S / 28S rRNA catalyzes peptide bond synthesis without direct protein side-chain involvement."
      },
      {
        "name": "Transfer RNA (tRNA)",
        "function": "Cloverleaf-structured adaptor featuring an anticodon triplet at one end and a 3'-CCA amino acid attachment terminus charged by aminoacyl-tRNA synthetases."
      },
      {
        "name": "A (Aminoacyl) Site",
        "function": "Receives the incoming aminoacyl-tRNA delivering the next amino acid specified by the mRNA codon."
      },
      {
        "name": "P (Peptidyl) Site",
        "function": "Holds the tRNA carrying the growing nascent polypeptide chain, and receives the initiator Met-tRNA during initiation."
      },
      {
        "name": "E (Exit) Site",
        "function": "Binds the deacylated (uncharged) tRNA after translocation before ejecting it back into the cytoplasm."
      },
      {
        "name": "Elongation Factors (EF-Tu & EF-G / eEF1A & eEF2)",
        "function": "GTPases that escort aminoacyl-tRNA to the A-site (EF-Tu) and catalyze ratchet-like translocation of mRNA-tRNAs through the ribosome (EF-G)."
      },
      {
        "name": "Release Factors (RF1/RF2/RF3 / eRF1)",
        "function": "Recognize stop codons (UAA, UAG, UGA) in the A-site, triggering hydrolytic release of the completed polypeptide chain by peptidyl transferase."
      }
    ],
    "mechanism": [
      "Aminoacylation (Charging): Aminoacyl-tRNA synthetase uses ATP to activate an amino acid as aminoacyl-AMP, then transfers the aminoacyl group to the 3'-OH or 2'-OH of the cognate tRNA terminal adenosine.",
      "Initiation Complex Assembly: In prokaryotes, 16S rRNA base-pairs with the Shine-Dalgarno sequence upstream of AUG; initiator fMet-tRNA binds directly into the P-site with IF2-GTP; the large subunit joins to form the functional 70S complex.",
      "A-Site Decoding and Accommodation: EF-Tu-GTP delivers the correct cognate aminoacyl-tRNA to the A-site. Base-pairing with the codon triggers GTP hydrolysis, EF-Tu release, and tRNA accommodation.",
      "Peptide Bond Formation: The peptidyl transferase center of 23S rRNA positions the alpha-amino group of the A-site aminoacyl-tRNA to attack the ester carbonyl of the P-site peptidyl-tRNA, transferring the peptide to the A-site tRNA.",
      "Translocation and Ribosome Recycling: EF-G-GTP hydrolyzes GTP to drive a synchronized three-nucleotide translocation: peptidyl-tRNA shifts from A to P site, uncharged tRNA moves from P to E site and exits. Stop codon entry recruits release factors to hydrolyze the ester bond and liberate the protein."
    ],
    "keyFacts": [
      "The Ribosome is a Ribozyme: Thomas Steitz's high-resolution crystallographic structure proved there are no protein side-chains within 18 Å of the catalytic peptidyl transferase center; 23S rRNA alone catalyzes peptide synthesis.",
      "Thermodynamic Cost of Translation: Synthesis of each peptide bond consumes 4 high-energy phosphate equivalents: 2 ATP equivalents for aminoacyl-tRNA charging (ATP->AMP + 2 PPi), 1 GTP for EF-Tu decoding, and 1 GTP for EF-G translocation.",
      "Wobble Hypothesis: Proposed by Francis Crick (1966), relaxed base-pairing rules at the third codon position (5' base of anticodon: Inosine can pair with U, C, or A) allow fewer than 61 tRNAs to decode all 61 sense codons.",
      "Stop Codons: UAA (ochre), UAG (amber), and UGA (opal) do not specify amino acids in canonical translation and are recognized by protein release factors instead of tRNAs."
    ],
    "commonMistakes": [
      "Thinking initiator tRNA enters the ribosomal A-site like all other tRNAs; initiator tRNA (fMet-tRNA or Met-tRNAi) enters directly into the ribosomal P-site during initiation.",
      "Assuming peptide bond formation requires direct ATP hydrolysis in the ribosome; the energy is pre-stored in the high-energy ester bond of aminoacyl-tRNA during charging.",
      "Confusing the mRNA codon (5'->3') with the tRNA anticodon (antiparallel 3'->5').",
      "Believing ribosomal proteins catalyze peptide bond synthesis (it is catalyzed by the 23S/28S rRNA ribozyme core)."
    ],
    "mcqs": [
      {
        "question": "What is the minimum number of high-energy phosphate bonds consumed to incorporate one amino acid into a nascent polypeptide chain during translation?",
        "options": [
          "4 high-energy phosphate bonds (2 ATP equivalents + 2 GTP)",
          "2 high-energy phosphate bonds (1 ATP + 1 GTP)",
          "1 high-energy phosphate bond (1 ATP only)",
          "6 high-energy phosphate bonds (3 ATP + 3 GTP)"
        ],
        "answerIndex": 0,
        "explanation": "Amino acid activation requires 2 high-energy bonds (ATP -> AMP + PPi, followed by pyrophosphatase hydrolysis to 2 Pi). Delivery of aa-tRNA by EF-Tu consumes 1 GTP, and ribosomal translocation catalyzed by EF-G consumes 1 GTP, totaling 4 high-energy phosphate bonds per peptide bond."
      },
      {
        "question": "Which component of the prokaryotic 70S ribosome directly catalyzes peptide bond formation?",
        "options": [
          "23S ribosomal RNA of the 50S subunit",
          "16S ribosomal RNA of the 30S subunit",
          "Ribosomal protein L2 of the large subunit",
          "Ribosomal protein S1 of the small subunit"
        ],
        "answerIndex": 0,
        "explanation": "The peptidyl transferase center is located entirely within the 23S rRNA of the large 50S ribosomal subunit. The ribosome is a ribozyme; no protein atoms are situated within catalytic distance of the active site."
      },
      {
        "question": "During translation elongation, where does an uncharged (deacylated) tRNA move immediately following peptide bond formation and translocation?",
        "options": [
          "From the P-site to the E-site",
          "From the A-site to the P-site",
          "Directly into the cytoplasm from the P-site",
          "From the E-site back to the A-site"
        ],
        "answerIndex": 0,
        "explanation": "Translocation shifts the newly formed peptidyl-tRNA from the A-site to the P-site, while concurrently shifting the now-deacylated tRNA from the P-site into the E (Exit) site, from which it dissociates."
      },
      {
        "question": "According to Francis Crick's Wobble Hypothesis, non-canonical base pairing occurs predominantly at which position?",
        "options": [
          "The 3' end of the mRNA codon and the 5' end of the tRNA anticodon",
          "The 5' end of the mRNA codon and the 3' end of the tRNA anticodon",
          "The central base of both codon and anticodon",
          "The invariant adenine of the tRNA 3'-CCA stem"
        ],
        "answerIndex": 0,
        "explanation": "Wobble occurs between the 3rd nucleotide of the codon (at the 3' end) and the 1st nucleotide of the anticodon (at the 5' end), allowing a single tRNA anticodon to decode multiple synonymous codons."
      },
      {
        "question": "Which antibiotic specifically inhibits prokaryotic translation by mimicking the 3' tyrosyl-tRNA structure, entering the ribosomal A-site and causing premature chain termination?",
        "options": [
          "Puromycin",
          "Tetracycline",
          "Chloramphenicol",
          "Erythromycin"
        ],
        "answerIndex": 0,
        "explanation": "Puromycin acts as an analog of the 3' end of an aminoacylated tRNA. It binds the ribosomal A-site, accepts the nascent polypeptide chain from the P-site via peptide bond formation, and terminates elongation because it lacks a scissile ester bond."
      }
    ],
    "vivaQuestions": [
      {
        "question": "How do aminoacyl-tRNA synthetases achieve extraordinary aminoacylation fidelity (error rate < 1 in 10,000), using isoleucyl-tRNA synthetase as an example?",
        "answer": "Aminoacyl-tRNA synthetases utilize a \"double-sieve\" proofreading mechanism. The first synthetic active site sieve excludes amino acids larger than the correct substrate (isoleucine). Smaller amino acids, such as valine (differing by only a single methylene group), can occasionally fit into the synthetic site and be activated as valyl-AMP. However, a second editing (hydrolytic) site specifically accommodates amino acids smaller than isoleucine. Valyl-AMP or misacylated Val-tRNA^Ile swings into this editing pocket and is rapidly hydrolyzed, whereas the correctly charged Ile-tRNA^Ile is too bulky to enter the editing site and is preserved."
      },
      {
        "question": "Explain how the Shine-Dalgarno sequence in prokaryotes differs from the Kozak consensus sequence in eukaryotes regarding translation initiation.",
        "answer": "In prokaryotes, the Shine-Dalgarno sequence is a purine-rich consensus (5'-AGGAGGU-3') located 6–10 nucleotides upstream of the AUG start codon that base-pairs directly with the complementary pyrimidine-rich 3' end of 16S rRNA (3'-UCCUCCA-5'), allowing internal ribosome entry and polycistronic translation. In eukaryotes, translation occurs predominantly via 5' cap-dependent scanning: the 43S pre-initiation complex binds the 5' 7-methylguanosine cap and scans processively along the 5' UTR until it encounters an AUG embedded within the Kozak consensus context (5'-ACCAUGG-3', where a purine at -3 and G at +4 are crucial for efficient recognition)."
      }
    ],
    "svg": "<svg viewBox=\"0 0 800 500\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Ribosomal Translation\">\n  <rect width=\"100%\" height=\"100%\" fill=\"var(--bg-surface, #ffffff)\" rx=\"12\"/>\n  \n  <text x=\"30\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"800\" fill=\"#0f172a\">RIBOSOMAL TRANSLATION ELONGATION CYCLE</text>\n  <text x=\"30\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0d9488\">A-P-E Site Deciphering &amp; Ribozyme Peptidyl Transfer</text>\n\n  <!-- mRNA Ribbon -->\n  <rect x=\"50\" y=\"360\" width=\"700\" height=\"24\" rx=\"4\" fill=\"#0284c7\"/>\n  <text x=\"30\" y=\"377\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"900\" fill=\"#0284c7\">5'</text>\n  <text x=\"760\" y=\"377\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"900\" fill=\"#0284c7\">3'</text>\n  \n  <!-- Codons on mRNA -->\n  <g font-family=\"monospace\" font-size=\"11\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">\n    <text x=\"120\" y=\"376\">AUG</text>\n    <text x=\"210\" y=\"376\">UAC</text>\n    <text x=\"300\" y=\"376\">E: GAG</text>\n    <text x=\"390\" y=\"376\">P: UUC</text>\n    <text x=\"480\" y=\"376\">A: GCA</text>\n    <text x=\"570\" y=\"376\">CCU</text>\n    <text x=\"660\" y=\"376\">UAA</text>\n  </g>\n\n  <!-- Small Ribosomal Subunit (Bottom) -->\n  <path d=\"M 230,375 C 230,440 550,440 550,375 Z\" fill=\"#93c5fd\" stroke=\"#3b82f6\" stroke-width=\"3\" opacity=\"0.85\"/>\n  <text x=\"390\" y=\"420\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#1e3a8a\" text-anchor=\"middle\">Small Subunit (30S / 40S)</text>\n\n  <!-- Large Ribosomal Subunit (Top dome) -->\n  <path d=\"M 210,360 C 210,120 570,120 570,360 Z\" fill=\"#6ee7b7\" stroke=\"#059669\" stroke-width=\"3\" opacity=\"0.85\"/>\n  <text x=\"390\" y=\"150\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"900\" fill=\"#064e3b\" text-anchor=\"middle\">Large Subunit (50S / 60S)</text>\n\n  <!-- Three Pockets: E, P, A -->\n  <!-- E Site -->\n  <rect x=\"260\" y=\"240\" width=\"70\" height=\"110\" rx=\"8\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-dasharray=\"3 3\"/>\n  <text x=\"295\" y=\"230\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"900\" fill=\"#475569\" text-anchor=\"middle\">E (Exit)</text>\n\n  <!-- P Site -->\n  <rect x=\"355\" y=\"240\" width=\"70\" height=\"110\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"390\" y=\"230\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"900\" fill=\"#0369a1\" text-anchor=\"middle\">P (Peptidyl)</text>\n\n  <!-- A Site -->\n  <rect x=\"450\" y=\"240\" width=\"70\" height=\"110\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n  <text x=\"485\" y=\"230\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"900\" fill=\"#b45309\" text-anchor=\"middle\">A (Aminoacyl)</text>\n\n  <!-- tRNA in P Site -->\n  <path d=\"M 375,340 C 375,280 405,280 405,340\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"7\"/>\n  <text x=\"390\" y=\"348\" font-family=\"monospace\" font-size=\"10\" font-weight=\"800\" fill=\"#0284c7\" text-anchor=\"middle\">AAG</text>\n  \n  <!-- Growing Polypeptide Chain from P site -->\n  <g transform=\"translate(390, 260)\">\n    <circle cx=\"0\" cy=\"-20\" r=\"10\" fill=\"#10b981\"/>\n    <circle cx=\"-12\" cy=\"-38\" r=\"10\" fill=\"#3b82f6\"/>\n    <circle cx=\"-5\" cy=\"-58\" r=\"10\" fill=\"#f59e0b\"/>\n    <circle cx=\"10\" cy=\"-75\" r=\"10\" fill=\"#ec4899\"/>\n    <circle cx=\"20\" cy=\"-95\" r=\"12\" fill=\"#8b5cf6\"/>\n    <text x=\"20\" y=\"-91\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">N</text>\n    <text x=\"45\" y=\"-60\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#0f172a\">Nascent Peptide</text>\n  </g>\n\n  <!-- Incoming Aminoacyl-tRNA entering A Site -->\n  <path d=\"M 470,340 C 470,280 500,280 500,340\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"7\"/>\n  <text x=\"485\" y=\"348\" font-family=\"monospace\" font-size=\"10\" font-weight=\"800\" fill=\"#f59e0b\" text-anchor=\"middle\">CGU</text>\n  <circle cx=\"485\" cy=\"250\" r=\"11\" fill=\"#f59e0b\"/>\n  <text x=\"485\" y=\"254\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">Ala</text>\n\n  <!-- Peptide bond formation arrow -->\n  <path d=\"M 390,240 C 420,210 470,210 480,240\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"3\" stroke-dasharray=\"4 2\"/>\n  <text x=\"435\" y=\"200\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#be123c\" text-anchor=\"middle\">Peptide Bond Transfer</text>\n\n  <!-- Empty tRNA leaving E site -->\n  <path d=\"M 280,340 C 280,300 310,300 310,340\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"6\"/>\n  <path d=\"M 270,280 L 210,240\" stroke=\"#64748b\" stroke-width=\"2\" marker-end=\"url(#rfArrow)\"/>\n  <text x=\"200\" y=\"230\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#64748b\">Uncharged tRNA Exit</text>\n</svg>"
  },
  {
    "id": "lac-operon",
    "title": "Lac operon regulation",
    "category": "Molecular Biology and Genetics",
    "categoryIcon": "🧬",
    "keywords": [
      "lac operon",
      "beta-galactosidase",
      "lactose permease",
      "allolactose",
      "cAMP",
      "CAP",
      "CRP",
      "catabolite repression",
      "IPTG"
    ],
    "overview": "The Escherichia coli lactose (lac) operon is the archetypal paradigm of bacterial transcriptional gene regulation, first described by François Jacob and Jacques Monod in 1961. The operon encodes three structural enzymes required for lactose catabolism: lacZ (beta-galactosidase), lacY (lactose permease), and lacA (thiogalactoside transacetylase). Regulation occurs through dual control: negative inducible control mediated by the LacI repressor tetramer binding to the operator sequence (O), which is relieved by allolactose; and positive catabolite control mediated by the cyclic AMP (cAMP) and catabolite activator protein (CAP/CRP) complex in the absence of glucose, ensuring maximum operon transcription only when glucose is absent and lactose is available.",
    "components": [
      {
        "name": "Regulatory Gene (lacI)",
        "function": "Encodes the constitutively synthesized homotetrameric LacI repressor protein from its upstream promoter (Pi)."
      },
      {
        "name": "Promoter (Plac)",
        "function": "Binding site for RNA polymerase holoenzyme; contains a consensus -10 (Pribnow box) and -35 region, alongside an upstream CAP binding site."
      },
      {
        "name": "Operator (lacO)",
        "function": "Specific palindromic DNA sequence that overlaps the promoter; bound by LacI repressor tetramer to physically block RNA polymerase transcription initiation."
      },
      {
        "name": "CAP / CRP Binding Site",
        "function": "DNA site upstream of the promoter that binds the cAMP-CAP complex, bending DNA ~90° and recruiting RNA polymerase to stimulate transcription."
      },
      {
        "name": "lacZ Gene",
        "function": "Encodes beta-galactosidase, a homotetrameric enzyme that hydrolyzes lactose into glucose and galactose, and isomerizes lactose into the physiological inducer allolactose."
      },
      {
        "name": "lacY Gene",
        "function": "Encodes lactose permease (galactoside permease), a membrane symporter that transports lactose across the bacterial inner membrane into the cytoplasm."
      },
      {
        "name": "lacA Gene",
        "function": "Encodes beta-galactoside transacetylase, transferring an acetyl group from acetyl-CoA to non-metabolizable beta-galactosides for cellular detoxification."
      },
      {
        "name": "Allolactose / IPTG",
        "function": "Allolactose is the physiological inducer produced by beta-galactosidase; IPTG (isopropyl beta-D-1-thiogalactopyranoside) is a non-metabolizable synthetic gratuitous inducer."
      }
    ],
    "mechanism": [
      "Condition 1: +Glucose, -Lactose (Repressed): Intracellular cAMP is low (inactive CAP). Active LacI repressor tetramer binds lacO operators, looping the DNA and sterically blocking RNA polymerase. Operon is OFF.",
      "Condition 2: +Glucose, +Lactose (Basal / Leaky Expression): Basal lactose enters via trace permease. Beta-galactosidase isomerizes lactose to allolactose, which binds LacI repressor, causing an allosteric conformational shift that releases it from lacO. However, glucose keeps cAMP low, so CAP is inactive. Operon exhibits low basal expression.",
      "Condition 3: -Glucose, -Lactose (Repressed): Glucose starvation stimulates adenylate cyclase to produce high cAMP. cAMP binds CAP, forming active cAMP-CAP that binds the promoter. However, active LacI repressor remains firmly bound to the operator, preventing transcription. Operon is OFF.",
      "Condition 4: -Glucose, +Lactose (Fully Induced): In the absence of glucose, high cAMP binds CAP to recruit RNA pol II; simultaneously, allolactose inactivate LacI repressor, releasing it from the operator. High-level transcription occurs (~1000-fold increase in lacZ, lacY, lacA mRNA).",
      "Inducer Exclusion: Glucose transport via the phosphotransferase system (PTS) maintains unphosphorylated EIIA^Glc, which allosterically inhibits LacY permease, directly preventing lactose uptake."
    ],
    "keyFacts": [
      "Dual Regulatory Logic: Lac operon acts as a biological AND NOT gate: High expression occurs ONLY when [Lactose] is present AND [Glucose] is absent.",
      "Basal Expression is Essential: A repressed lac operon is never completely turned off (leaky expression); a few molecules of permease and beta-galactosidase must exist in the cell to allow initial lactose entry and allolactose synthesis.",
      "Jacob and Monod Nobel Prize: François Jacob, Jacques Monod, and André Lwoff received the 1965 Nobel Prize in Physiology or Medicine for discovering the operon concept.",
      "Diauxic Growth: E. coli cultured in glucose + lactose exhibits a biphasic growth curve: it metabolizes glucose first, enters a brief second lag phase while synthesizing lac enzymes, and then resumes exponential growth on lactose."
    ],
    "commonMistakes": [
      "Believing lactose itself directly binds the LacI repressor; lactose is isomerized by beta-galactosidase into allolactose, which is the actual physiological inducer.",
      "Assuming glucose directly binds the lac operator to repress transcription; glucose acts indirectly by lowering cAMP levels and inhibiting permease (inducer exclusion).",
      "Thinking transcription is 100% shut down in the absence of lactose; if basal expression were zero, lactose could never enter the cell to induce the operon.",
      "Assuming IPTG is hydrolyzed by beta-galactosidase; IPTG is a gratuitous inducer that binds LacI with high affinity but is not metabolized."
    ],
    "mcqs": [
      {
        "question": "Under which environmental growth condition is the E. coli lac operon transcribed at its maximum rate?",
        "options": [
          "Absence of glucose and presence of lactose",
          "Presence of both glucose and lactose",
          "Presence of glucose and absence of lactose",
          "Absence of both glucose and lactose"
        ],
        "answerIndex": 0,
        "explanation": "Maximal transcription requires two simultaneous conditions: the absence of glucose (which elevates cAMP, allowing the cAMP-CAP complex to recruit RNA polymerase) AND the presence of lactose/allolactose (which inactivates the LacI repressor, vacating the operator)."
      },
      {
        "question": "What is the true physiological inducer that binds to the LacI repressor to relieve transcriptional repression?",
        "options": [
          "Allolactose",
          "Lactose",
          "Galactose",
          "Cyclic AMP"
        ],
        "answerIndex": 0,
        "explanation": "Beta-galactosidase catalyzes two distinct reactions: the hydrolysis of lactose into glucose and galactose, and a minor transglycosylation reaction that converts lactose into allolactose (beta-1,6 linkage), which binds the LacI repressor."
      },
      {
        "question": "Why is isopropyl beta-D-1-thiogalactopyranoside (IPTG) classified as a \"gratuitous inducer\" in recombinant protein expression systems?",
        "options": [
          "It binds and inactivates the LacI repressor but is not metabolized or cleaved by beta-galactosidase",
          "It activates adenylate cyclase without requiring cyclic AMP",
          "It functions as both an antibiotic selection marker and a carbon source",
          "It mutates the lac operator into a constitutively active state"
        ],
        "answerIndex": 0,
        "explanation": "IPTG is termed a gratuitous inducer because it mimics allolactose, binding tightly to the LacI repressor to trigger continuous operon induction, but cannot be cleaved by beta-galactosidase, maintaining constant inducer concentration."
      },
      {
        "question": "What is the mechanism of \"inducer exclusion\" by which glucose inhibits the utilization of lactose?",
        "options": [
          "Unphosphorylated PTS component EIIA^Glc allosterically inhibits lactose permease (LacY)",
          "Glucose directly phosphorylates the LacI repressor to strengthen operator binding",
          "Glucose cleaves beta-galactosidase into inactive monomers",
          "Glucose binds the lac promoter to prevent RNA polymerase recruitment"
        ],
        "answerIndex": 0,
        "explanation": "During rapid glucose transport via the phosphoenolpyruvate:carbohydrate phosphotransferase system (PTS), EIIA^Glc remains unphosphorylated. Free unphosphorylated EIIA^Glc binds allosterically to lactose permease (LacY), blocking lactose entry into the cytoplasm."
      },
      {
        "question": "An E. coli strain carries a constitutive mutation in the lac operator (lacO^c). What is the phenotypic consequence?",
        "options": [
          "Constitutive expression of lac structural genes regardless of lactose presence, acting in cis",
          "Complete inability to express lac enzymes under any conditions",
          "Super-repression that cannot be relieved even by high concentrations of IPTG",
          "Overproduction of the LacI repressor acting in trans on other operons"
        ],
        "answerIndex": 0,
        "explanation": "The lacO^c mutation alters the operator nucleotide sequence such that the LacI repressor can no longer bind. As a result, the operon is constitutively expressed even in the absence of lactose. Because the operator is a DNA regulatory site, it acts strictly in cis."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Explain the molecular mechanism underlying diauxic growth in Escherichia coli when cultured in a medium containing both glucose and lactose.",
        "answer": "Diauxic growth refers to the two-phase growth curve seen when E. coli is provided two sugars. Initially, the cells grow exponentially on glucose (the preferred carbon source). During this phase, glucose transport maintains unphosphorylated EIIA^Glc, which exerts inducer exclusion by inhibiting lactose permease (LacY), while adenylate cyclase is inactive, keeping cAMP levels low. Once glucose is exhausted, growth temporarily ceases (a second lag phase), during which phosphorylated EIIA^Glc accumulates, activating adenylate cyclase to produce cAMP. cAMP-CAP binds Plac, while residual lactose enters and is converted to allolactose to derepress LacI. Lac enzymes are synthesized, and growth resumes exponentially on lactose."
      },
      {
        "question": "Distinguish between the genetic behavior of a lacI^- mutant and a lacI^s (super-repressor) mutant in partial diploid (merodiploid) analysis.",
        "answer": "In merodiploid analysis (using F' episomes): A lacI^- mutant encodes a non-functional repressor unable to bind the operator, causing constitutive expression. In a merodiploid (F' lacI^+ / lacI^-), the wild-type lacI^+ produces functional repressor that diffuses in trans to repress both operators; thus lacI^+ is trans-dominant over lacI^-. In contrast, a lacI^s mutant produces a \"super-repressor\" that has an altered inducer-binding site: it binds the operator normally but cannot bind allolactose or IPTG. In a merodiploid (F' lacI^s / lacI^+), the LacI^s repressor permanently occupies both operators and cannot be induced; thus lacI^s is trans-dominant over wild-type lacI^+."
      }
    ],
    "svg": "<svg viewBox=\"0 0 800 500\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Lac Operon Regulation\">\n  <rect width=\"100%\" height=\"100%\" fill=\"var(--bg-surface, #ffffff)\" rx=\"12\"/>\n  \n  <text x=\"30\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"800\" fill=\"#0f172a\">E. COLI LAC OPERON GENETIC SWITCH</text>\n  <text x=\"30\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0d9488\">Inducible Metabolic Circuit: LacI Repression &amp; CAP-cAMP Activation</text>\n\n  <!-- State A: Lactose Absent (Repressed) -->\n  <g transform=\"translate(40, 85)\">\n    <rect width=\"720\" height=\"175\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/>\n    <text x=\"20\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#b91c1c\">STATE A: LACTOSE ABSENT → OPERON REPRESSED (OFF)</text>\n\n    <!-- DNA Bar -->\n    <rect x=\"30\" y=\"45\" width=\"660\" height=\"24\" rx=\"4\" fill=\"#334155\"/>\n    \n    <!-- Genes on DNA -->\n    <rect x=\"40\" y=\"47\" width=\"90\" height=\"20\" rx=\"3\" fill=\"#64748b\"/>\n    <text x=\"85\" y=\"61\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">lacI Gene</text>\n\n    <rect x=\"180\" y=\"47\" width=\"65\" height=\"20\" rx=\"3\" fill=\"#f59e0b\"/>\n    <text x=\"212\" y=\"61\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">CAP Site</text>\n\n    <rect x=\"250\" y=\"47\" width=\"60\" height=\"20\" rx=\"3\" fill=\"#0284c7\"/>\n    <text x=\"280\" y=\"61\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">Promoter</text>\n\n    <rect x=\"315\" y=\"47\" width=\"55\" height=\"20\" rx=\"3\" fill=\"#e11d48\"/>\n    <text x=\"342\" y=\"61\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">Operator</text>\n\n    <rect x=\"380\" y=\"47\" width=\"110\" height=\"20\" rx=\"3\" fill=\"#0d9488\"/>\n    <text x=\"435\" y=\"61\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">lacZ (β-Gal)</text>\n\n    <rect x=\"495\" y=\"47\" width=\"85\" height=\"20\" rx=\"3\" fill=\"#0d9488\"/>\n    <text x=\"537\" y=\"61\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">lacY (Perm)</text>\n\n    <rect x=\"585\" y=\"47\" width=\"85\" height=\"20\" rx=\"3\" fill=\"#0d9488\"/>\n    <text x=\"627\" y=\"61\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">lacA (Trans)</text>\n\n    <!-- Active Repressor Bound to Operator -->\n    <path d=\"M 85,75 L 85,115 C 85,130 330,130 342,75\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"3 3\"/>\n    <ellipse cx=\"342\" cy=\"57\" rx=\"18\" ry=\"24\" fill=\"#e11d48\" stroke=\"#be123c\" stroke-width=\"2\"/>\n    <text x=\"342\" y=\"61\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">LacI</text>\n\n    <!-- RNA Pol Blocked -->\n    <rect x=\"255\" y=\"80\" width=\"70\" height=\"30\" rx=\"6\" fill=\"#94a3b8\"/>\n    <text x=\"290\" y=\"98\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">RNA Pol</text>\n    <text x=\"355\" y=\"98\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">⛔ BLOCKED AT OPERATOR</text>\n  </g>\n\n  <!-- State B: Lactose Present, Low Glucose (Induced) -->\n  <g transform=\"translate(40, 280)\">\n    <rect width=\"720\" height=\"195\" rx=\"8\" fill=\"#f0fdf4\" stroke=\"#a7f3d0\"/>\n    <text x=\"20\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#047857\">STATE B: + LACTOSE, - GLUCOSE → DEREPRESSED &amp; ACTIVATED (HIGH ON)</text>\n\n    <!-- DNA Bar -->\n    <rect x=\"30\" y=\"45\" width=\"660\" height=\"24\" rx=\"4\" fill=\"#334155\"/>\n    <rect x=\"40\" y=\"47\" width=\"90\" height=\"20\" rx=\"3\" fill=\"#64748b\"/>\n    <rect x=\"180\" y=\"47\" width=\"65\" height=\"20\" rx=\"3\" fill=\"#f59e0b\"/>\n    <rect x=\"250\" y=\"47\" width=\"60\" height=\"20\" rx=\"3\" fill=\"#0284c7\"/>\n    <rect x=\"315\" y=\"47\" width=\"55\" height=\"20\" rx=\"3\" fill=\"#e11d48\"/>\n    <rect x=\"380\" y=\"47\" width=\"110\" height=\"20\" rx=\"3\" fill=\"#0d9488\"/>\n    <rect x=\"495\" y=\"47\" width=\"85\" height=\"20\" rx=\"3\" fill=\"#0d9488\"/>\n    <rect x=\"585\" y=\"47\" width=\"85\" height=\"20\" rx=\"3\" fill=\"#0d9488\"/>\n\n    <!-- CAP-cAMP Complex Active on CAP site -->\n    <ellipse cx=\"212\" cy=\"38\" rx=\"22\" ry=\"16\" fill=\"#f59e0b\" stroke=\"#d97706\" stroke-width=\"2\"/>\n    <text x=\"212\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"7\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">CAP-cAMP</text>\n\n    <!-- RNA Pol transcribing -->\n    <ellipse cx=\"280\" cy=\"57\" rx=\"24\" ry=\"18\" fill=\"#10b981\" stroke=\"#059669\" stroke-width=\"2\"/>\n    <text x=\"280\" y=\"60\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">RNA Pol</text>\n    <path d=\"M 310,57 L 680,57\" stroke=\"#10b981\" stroke-width=\"3\" stroke-dasharray=\"4 2\" marker-end=\"url(#rfArrow)\"/>\n\n    <!-- Inactive Repressor + Allolactose complex floating away -->\n    <g transform=\"translate(320, 100)\">\n      <ellipse cx=\"20\" cy=\"20\" rx=\"18\" ry=\"14\" fill=\"#fca5a5\" stroke=\"#ef4444\"/>\n      <circle cx=\"28\" cy=\"24\" r=\"7\" fill=\"#3b82f6\"/>\n      <text x=\"20\" y=\"23\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#991b1b\" text-anchor=\"middle\">LacI</text>\n      <text x=\"50\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#1e40af\">+ Allolactose</text>\n      <text x=\"50\" y=\"36\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"600\" fill=\"#64748b\">(Conformational Change → Cannot Bind Operator)</text>\n    </g>\n\n    <!-- Polycistronic mRNA Produced -->\n    <rect x=\"380\" y=\"145\" width=\"290\" height=\"12\" rx=\"4\" fill=\"#0d9488\"/>\n    <text x=\"525\" y=\"155\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">Polycistronic mRNA (lacZ + lacY + lacA)</text>\n  </g>\n</svg>"
  },
  {
    "id": "crispr-cas9",
    "title": "CRISPR-Cas9 mechanism",
    "category": "Molecular Biology and Genetics",
    "categoryIcon": "🧬",
    "keywords": [
      "CRISPR",
      "Cas9",
      "sgRNA",
      "crRNA",
      "tracrRNA",
      "PAM",
      "double-strand break",
      "NHEJ",
      "HDR",
      "gene editing"
    ],
    "overview": "The clustered regularly interspaced short palindromic repeats (CRISPR)-Cas9 system is an RNA-guided adaptive immune defense mechanism found in Streptococcus pyogenes, adapted into a revolutionary programmable genome-editing platform. The ribonucleoprotein effector complex consists of the Cas9 multidomain endonuclease and a single guide RNA (sgRNA, an engineered fusion of crRNA and tracrRNA). Cas9 scans genomic DNA for a conserved Protospacer Adjacent Motif (PAM, 5'-NGG-3'). Upon PAM binding and DNA unwinding, the 20-nucleotide spacer of the sgRNA interrogates the adjacent target strand via complementary base pairing to form an R-loop. Two distinct nuclease domains (HNH and RuvC) cleave the complementary and non-complementary strands respectively, creating a blunt double-strand break (DSB) that triggers cellular repair via error-prone Non-Homologous End Joining (NHEJ) or precision Homology-Directed Repair (HDR).",
    "components": [
      {
        "name": "Cas9 Endonuclease",
        "function": "Multidomain protein consisting of a Recognition (REC) lobe that binds sgRNA and a Nuclease (NUC) lobe harboring the catalytic cutting domains."
      },
      {
        "name": "Single Guide RNA (sgRNA)",
        "function": "Chimeric fusion of CRISPR RNA (crRNA, providing 20-nt target specificity) and trans-activating crRNA (tracrRNA, providing scaffold loop for Cas9 binding)."
      },
      {
        "name": "Protospacer Adjacent Motif (PAM)",
        "function": "A conserved 5'-NGG-3' DNA triplet (for SpCas9) immediately 3' of the target sequence essential for initial Cas9 binding and unwinding."
      },
      {
        "name": "HNH Nuclease Domain",
        "function": "Catalytic endonuclease domain that cleaves the target DNA strand complementary to the sgRNA spacer 3 bp upstream of the PAM."
      },
      {
        "name": "RuvC Nuclease Domain",
        "function": "Catalytic endonuclease domain that cleaves the non-target (displaced) DNA strand 3 bp upstream of the PAM."
      },
      {
        "name": "Non-Homologous End Joining (NHEJ)",
        "function": "Dominant error-prone cellular repair pathway that rejoins broken DNA ends without a template, introducing insertion/deletion (indel) mutations that cause gene knockouts."
      },
      {
        "name": "Homology-Directed Repair (HDR)",
        "function": "High-fidelity cellular repair pathway utilizing an exogenous donor DNA repair template with homologous arms to achieve precise targeted gene insertions or edits."
      },
      {
        "name": "Catalytically Dead Cas9 (dCas9)",
        "function": "Mutant Cas9 (D10A and H840A mutations) that retains RNA-guided DNA binding without cleavage, used for transcriptional regulation (CRISPRi/CRISPRa) and epigenome editing."
      }
    ],
    "mechanism": [
      "PAM Interrogation: The Cas9-sgRNA ribonucleoprotein complex rapidly diffuses along genomic DNA, specifically inspecting the minor groove for the 5'-NGG-3' PAM sequence using its C-terminal PAM-interacting domain.",
      "DNA Melting and R-Loop Propagation: PAM binding destabilizes the adjacent double helix, initiating strand separation. The 20-nt guide RNA invades, base-pairing with the target DNA from the PAM-proximal \"seed region\" (bases 1–10) toward the 5' end to establish an R-loop.",
      "Conformational Checkpoint Activation: Full guide-target complementary base pairing induces a large-scale allosteric shift, swinging the HNH domain into catalytic alignment with the scissile phosphate.",
      "Dual-Strand Cleavage: HNH cleaves the target strand, while RuvC cleaves the non-target strand, generating a clean blunt double-strand break (DSB) precisely 3 base pairs upstream of the PAM.",
      "Host DNA Repair Pathway Resolution: The cellular repair machinery resolves the DSB. NHEJ frequently introduces frameshifting insertions or deletions (indels) leading to premature stop codons (knockout). If an exogenous donor DNA template is co-delivered during S/G2 phase, HDR incorporates precise genetic alterations (knock-in)."
    ],
    "keyFacts": [
      "Nobel Prize Recognition: Emmanuelle Charpentier and Jennifer Doudna were awarded the 2020 Nobel Prize in Chemistry for reprogramming CRISPR-Cas9 into a versatile genome editing tool.",
      "PAM Specificity: Streptococcus pyogenes Cas9 (SpCas9) recognizes 5'-NGG-3'. Cas9 cannot bind or cleave a sequence lacking this PAM, regardless of guide RNA complementarity.",
      "Cleavage Geometry: The DSB occurs exactly 3 base pairs 5' of the PAM sequence on both DNA strands.",
      "Seed Region Sensitivity: Mismatches within the 8–10 nucleotides immediately adjacent to the PAM (\"seed sequence\") drastically reduce Cas9 binding and cleavage, dictating targeting fidelity.",
      "dCas9 Engineering: Point mutations D10A (inactivating RuvC) and H840A (inactivating HNH) create \"dead\" Cas9 (dCas9), which can be fused to KRAB (CRISPRi), VP64 (CRISPRa), or cytidine/adenine base deaminases."
    ],
    "commonMistakes": [
      "Thinking the PAM sequence is designed into the single guide RNA; the PAM exists strictly on the target genomic DNA, not in the sgRNA.",
      "Assuming Cas9 cleaves DNA randomly when guided to a gene; it cuts precisely 3 base pairs upstream of the PAM sequence.",
      "Confusing NHEJ with HDR: NHEJ does not require a repair template and causes random indel knockouts; HDR requires a homologous donor template for precise knock-in editing.",
      "Believing Cas9 can cleave RNA directly (SpCas9 targets dsDNA; other CRISPR effectors like Cas13 target single-stranded RNA)."
    ],
    "mcqs": [
      {
        "question": "What is the canonical Protospacer Adjacent Motif (PAM) recognized by Streptococcus pyogenes Cas9 (SpCas9)?",
        "options": [
          "5'-NGG-3'",
          "5'-TTTV-3'",
          "5'-NNGRRT-3'",
          "5'-GATC-3'"
        ],
        "answerIndex": 0,
        "explanation": "SpCas9 recognizes the 5'-NGG-3' PAM sequence immediately adjacent to the 3' end of the 20-nucleotide protospacer target on the non-target DNA strand."
      },
      {
        "question": "Which catalytic domain of Cas9 is responsible for cleaving the DNA strand complementary to the guide RNA?",
        "options": [
          "HNH domain",
          "RuvC domain",
          "PI (PAM-interacting) domain",
          "REC1 domain"
        ],
        "answerIndex": 0,
        "explanation": "Cas9 contains two distinct endonuclease domains: the HNH domain cleaves the target strand (complementary to sgRNA), while the RuvC domain cleaves the displaced non-target strand."
      },
      {
        "question": "Where is the blunt double-strand break (DSB) positioned relative to the PAM sequence in SpCas9 cleavage?",
        "options": [
          "Exactly 3 base pairs upstream (5') of the PAM",
          "Directly inside the PAM sequence",
          "10 base pairs downstream (3') of the PAM",
          "At the extreme 5' terminus of the guide RNA"
        ],
        "answerIndex": 0,
        "explanation": "Both HNH and RuvC domains cleave their respective DNA strands precisely 3 base pairs upstream (toward the 5' end of the protospacer) from the PAM sequence."
      },
      {
        "question": "What is the primary cellular DNA repair pathway responsible for generating random insertion/deletion (indel) gene knockouts following Cas9 cleavage?",
        "options": [
          "Non-Homologous End Joining (NHEJ)",
          "Homology-Directed Repair (HDR)",
          "Nucleotide Excision Repair (NER)",
          "Base Excision Repair (BER)"
        ],
        "answerIndex": 0,
        "explanation": "NHEJ directly ligates broken DNA ends without requiring a homologous template. Because it is error-prone, it frequently introduces small insertions or deletions that disrupt the open reading frame, causing functional gene knockouts."
      },
      {
        "question": "Which two amino acid substitutions are introduced into wild-type Cas9 to generate catalytically dead Cas9 (dCas9)?",
        "options": [
          "D10A and H840A",
          "K848A and K1003A",
          "E762A and D986A",
          "S205A and T850A"
        ],
        "answerIndex": 0,
        "explanation": "Mutating aspartate-10 to alanine (D10A) in the RuvC domain and histidine-840 to alanine (H840A) in the HNH domain abolishes endonuclease activity while retaining programmable, high-affinity DNA binding."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Explain why the PAM sequence is biologically indispensable for preventing CRISPR self-targeting in the bacterial host genome.",
        "answer": "In the native bacterial CRISPR locus, the CRISPR array stores past viral spacers separated by repeats. If Cas9 cleaved any sequence complementary to its crRNA, it would cleave the bacterial chromosome itself, causing lethal self-destruction. The PAM sequence provides a critical self versus non-self discrimination mechanism: the viral protospacer contains an adjacent PAM (5'-NGG-3'), but the bacterial repeat sequence in the CRISPR array does NOT contain this PAM motif. Because Cas9 requires PAM binding to initiate local DNA unwinding and R-loop formation, it never cleaves its own CRISPR loci, targeting only foreign viral DNA."
      },
      {
        "question": "Contrast Cas9-mediated gene knockout via NHEJ with gene knock-in via Homology-Directed Repair (HDR), highlighting cell-cycle constraints.",
        "answer": "NHEJ is an active, error-prone pathway present throughout all cell-cycle phases (G1, S, G2, M). When Cas9 creates a DSB, Ku70/80 binds and recruits DNA-PKcs and Ligase IV to directly re-ligate ends, often introducing small frameshift indels (1–10 bp) that cause nonsense-mediated decay or truncated non-functional proteins (knockout). In contrast, HDR requires an intact sister chromatid or exogenous donor template with flanking homology arms. HDR operates with high fidelity but is strictly restricted to the late S and G2 phases when homologous recombination proteins (e.g., Rad51, BRCA1/2) and cyclin-dependent kinase 1 (CDK1) are active. In non-dividing post-mitotic cells (e.g. neurons), HDR efficiency is near zero, making precision knock-in challenging without specialized base editors or prime editors."
      }
    ],
    "svg": "<svg viewBox=\"0 0 800 500\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"CRISPR-Cas9 Mechanism\">\n  <rect width=\"100%\" height=\"100%\" fill=\"var(--bg-surface, #ffffff)\" rx=\"12\"/>\n  \n  <text x=\"30\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"800\" fill=\"#0f172a\">CRISPR-Cas9 GENE EDITING NUCLEASE</text>\n  <text x=\"30\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0d9488\">sgRNA Target Recognition, PAM Verification, &amp; Dual DSB Cleavage</text>\n\n  <!-- Cas9 Large Protein Bilobe Body -->\n  <path d=\"M 120,220 C 120,100 480,100 520,200 C 560,300 480,420 220,400 C 140,390 120,320 120,220 Z\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"3\" opacity=\"0.75\"/>\n  <text x=\"220\" y=\"145\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"900\" fill=\"#b45309\">Cas9 NUCLEASE PROTEIN</text>\n\n  <!-- Target DNA Duplex -->\n  <!-- Non-target strand (top) -->\n  <path d=\"M 40,210 L 220,210 C 270,165 410,165 460,210 L 760,210\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"6\"/>\n  <text x=\"20\" y=\"215\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">5'</text>\n  <text x=\"770\" y=\"215\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">3'</text>\n\n  <!-- Target strand (bottom) -->\n  <path d=\"M 40,270 L 220,270 C 260,270 280,270 460,270 L 760,270\" fill=\"none\" stroke=\"#334155\" stroke-width=\"6\"/>\n  <text x=\"20\" y=\"275\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">3'</text>\n  <text x=\"770\" y=\"275\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">5'</text>\n\n  <!-- PAM Site (5'-NGG-3') -->\n  <rect x=\"470\" y=\"200\" width=\"55\" height=\"20\" rx=\"3\" fill=\"#ef4444\"/>\n  <text x=\"497\" y=\"214\" font-family=\"monospace\" font-size=\"11\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">5'-NGG</text>\n  <text x=\"497\" y=\"190\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#dc2626\" text-anchor=\"middle\">PAM MOTIF</text>\n\n  <!-- sgRNA (Guide RNA in Cyan/Purple) -->\n  <!-- 20-nt Guide Hybridizing with Target Strand -->\n  <line x1=\"260\" y1=\"260\" x2=\"455\" y2=\"260\" stroke=\"#06b6d4\" stroke-width=\"6\"/>\n  <!-- Base pair rungs between sgRNA and Target Strand -->\n  <line x1=\"280\" y1=\"260\" x2=\"280\" y2=\"270\" stroke=\"#0891b2\" stroke-width=\"2\"/>\n  <line x1=\"310\" y1=\"260\" x2=\"310\" y2=\"270\" stroke=\"#0891b2\" stroke-width=\"2\"/>\n  <line x1=\"340\" y1=\"260\" x2=\"340\" y2=\"270\" stroke=\"#0891b2\" stroke-width=\"2\"/>\n  <line x1=\"370\" y1=\"260\" x2=\"370\" y2=\"270\" stroke=\"#0891b2\" stroke-width=\"2\"/>\n  <line x1=\"400\" y1=\"260\" x2=\"400\" y2=\"270\" stroke=\"#0891b2\" stroke-width=\"2\"/>\n  <line x1=\"430\" y1=\"260\" x2=\"430\" y2=\"270\" stroke=\"#0891b2\" stroke-width=\"2\"/>\n  <text x=\"350\" y=\"250\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#0891b2\" text-anchor=\"middle\">20-nt Protospacer Pairing</text>\n\n  <!-- tracrRNA Hairpin Loops inside Cas9 handle -->\n  <path d=\"M 260,260 C 230,260 210,290 230,320 C 250,350 300,320 280,360 C 260,390 320,380 340,340\" fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n  <text x=\"310\" y=\"375\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#6d28d9\">tracrRNA Scaffold</text>\n\n  <!-- Cleavage Sites (Scissors) -->\n  <!-- HNH Cleavage on Target Strand -->\n  <polygon points=\"420,265 425,285 415,285\" fill=\"#dc2626\"/>\n  <circle cx=\"420\" cy=\"300\" r=\"16\" fill=\"#fee2e2\" stroke=\"#ef4444\"/>\n  <text x=\"420\" y=\"304\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#dc2626\" text-anchor=\"middle\">HNH</text>\n\n  <!-- RuvC Cleavage on Non-Target Strand -->\n  <polygon points=\"420,215 425,195 415,195\" fill=\"#dc2626\"/>\n  <circle cx=\"420\" cy=\"180\" r=\"16\" fill=\"#fee2e2\" stroke=\"#ef4444\"/>\n  <text x=\"420\" y=\"184\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#dc2626\" text-anchor=\"middle\">RuvC</text>\n\n  <!-- DSB Label -->\n  <rect x=\"360\" y=\"80\" width=\"120\" height=\"24\" rx=\"4\" fill=\"#fef2f2\" stroke=\"#f87171\"/>\n  <text x=\"420\" y=\"96\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#b91c1c\" text-anchor=\"middle\">DSB 3 bp from PAM</text>\n\n  <!-- Cellular Repair Pathways Box -->\n  <g transform=\"translate(540, 270)\">\n    <rect width=\"230\" height=\"200\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/>\n    <text x=\"15\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">CELLULAR DSB REPAIR:</text>\n    \n    <rect x=\"15\" y=\"40\" width=\"200\" height=\"60\" rx=\"6\" fill=\"#fff1f2\" stroke=\"#fecdd3\"/>\n    <text x=\"25\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#be123c\">1. NHEJ (Non-Homologous):</text>\n    <text x=\"25\" y=\"74\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"500\" fill=\"#881337\">Error-prone indel mutations</text>\n    <text x=\"25\" y=\"88\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#e11d48\">Result: Gene Knockout (KO)</text>\n\n    <rect x=\"15\" y=\"115\" width=\"200\" height=\"60\" rx=\"6\" fill=\"#f0fdf4\" stroke=\"#bbf7d0\"/>\n    <text x=\"25\" y=\"133\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#15803d\">2. HDR (Homology-Directed):</text>\n    <text x=\"25\" y=\"149\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"500\" fill=\"#166534\">Supplied donor template</text>\n    <text x=\"25\" y=\"163\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#16a34a\">Result: Precision Knock-in (KI)</text>\n  </g>\n</svg>"
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = MOLECULAR_BIOLOGY_DIAGRAMS;
}
if (typeof window !== 'undefined') {
  window.BIOBUDDY_DIAGRAMS_MOLBIO = MOLECULAR_BIOLOGY_DIAGRAMS;
}
