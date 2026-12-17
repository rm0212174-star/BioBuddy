/**
 * ==============================================================================
 * BioBuddy - Scientific Games Database & Logic Engines
 * File: js/games-data.js
 * Contains genuine educational content and puzzle structures for 8 games:
 * 1. Scientific MCQ Challenge
 * 2. Daily Science Challenge
 * 3. Scientific Terminology Matching
 * 4. Biological Pathway Ordering
 * 5. Equipment Identification
 * 6. Diagram Identification
 * 7. Genetics Problem Solving
 * 8. Timed Quiz Tournaments
 * ==============================================================================
 */

window.BIOBUDDY_GAMES_DATA = {
  /* ----------------------------------------------------------------------------
     1. SCIENTIFIC MCQ CHALLENGE BANK
     ---------------------------------------------------------------------------- */
  mcqChallenge: [
    {
      id: "mcq_1",
      domain: "Molecular Biology",
      difficulty: "Medium",
      question: "Which DNA repair mechanism specifically removes bulky pyrimidine dimers induced by UV radiation in human cells?",
      options: [
        "Base Excision Repair (BER)",
        "Nucleotide Excision Repair (NER)",
        "Non-Homologous End Joining (NHEJ)",
        "Mismatch Repair (MMR)"
      ],
      correct: 1,
      explanation: "Nucleotide Excision Repair (NER) recognizes helical distortions such as UV-induced cyclobutane pyrimidine dimers and 6-4 photoproducts, excising a short oligonucleotide fragment containing the lesion."
    },
    {
      id: "mcq_2",
      domain: "Genetic Engineering",
      difficulty: "Easy",
      question: "What is the role of alkaline phosphatase during molecular plasmid cloning?",
      options: [
        "Cleaves phosphodiester bonds at palindromic restriction sites",
        "Removes 5'-phosphate groups from linearized plasmid vectors to prevent recircularization",
        "Adds poly-A tails to synthesized RNA transcripts",
        "Ligates blunt DNA ends via ATP hydrolysis"
      ],
      correct: 1,
      explanation: "Alkaline phosphatase removes terminal 5'-phosphate groups from linearized vector DNA. Without 5'-phosphates, DNA ligase cannot self-ligate the vector, drastically lowering empty vector background colonies."
    },
    {
      id: "mcq_3",
      domain: "Bioprocess Engineering",
      difficulty: "Hard",
      question: "In microbial fermentation kinetics, the Monod equation relates specific growth rate (mu) to substrate concentration (S). When S equals Ks:",
      options: [
        "Specific growth rate mu equals zero",
        "Specific growth rate mu equals maximum specific growth rate (mu_max)",
        "Specific growth rate mu equals half of mu_max",
        "Cell death rate exceeds division rate"
      ],
      correct: 2,
      explanation: "In the Monod model mu = mu_max * [S] / (Ks + [S]), when [S] = Ks, the equation becomes mu = mu_max * Ks / (2 * Ks) = 0.5 * mu_max. Ks is the substrate saturation constant."
    },
    {
      id: "mcq_4",
      domain: "Immunology",
      difficulty: "Medium",
      question: "Which enzyme is essential for somatic hypermutation and class switch recombination in activated B lymphocytes?",
      options: [
        "Activation-Induced Cytidine Deaminase (AID)",
        "Terminal Deoxynucleotidyl Transferase (TdT)",
        "Recombination Activating Gene 1 (RAG1)",
        "DNA Ligase IV"
      ],
      correct: 0,
      explanation: "AID (Activation-Induced Cytidine Deaminase) deaminates deoxycytidine to deoxyuracil in immunoglobulin genes, initiating somatic hypermutation and isotype class switching."
    },
    {
      id: "mcq_5",
      domain: "Bioinformatics",
      difficulty: "Medium",
      question: "Which substitution matrix is mathematically designed for comparing very closely related protein sequences with minimal divergence (~1% mutation rate)?",
      options: [
        "PAM250",
        "BLOSUM62",
        "PAM1",
        "BLOSUM45"
      ],
      correct: 2,
      explanation: "PAM1 represents 1 Point Accepted Mutation per 100 amino acids (~1% divergence), making it suitable for closely related proteins. Conversely, higher PAM numbers (PAM250) or lower BLOSUM numbers (BLOSUM45) are for divergent sequences."
    },
    {
      id: "mcq_6",
      domain: "Cell Biology",
      difficulty: "Hard",
      question: "During which cell cycle phase do the multi-protein cohesin complexes get cleaved by separase to trigger chromatid disjunction?",
      options: [
        "Prophase",
        "Metaphase-to-Anaphase transition",
        "Telophase",
        "G2 phase"
      ],
      correct: 1,
      explanation: "At the metaphase-to-anaphase transition, the Anaphase-Promoting Complex/Cyclosome (APC/C) ubiquitylates securin, releasing active separase protease to cleave Scc1 cohesin subunits and initiate sister chromatid separation."
    }
  ],

  /* ----------------------------------------------------------------------------
     2. SCIENTIFIC TERMINOLOGY MATCHING PAIRS
     ---------------------------------------------------------------------------- */
  terminologyMatching: [
    {
      set: "Molecular Genetics",
      pairs: [
        { term: "Okazaki Fragments", definition: "Short, discontinuous DNA segments synthesized on the lagging template strand during replication." },
        { term: "Spliceosome", definition: "Large ribonucleoprotein complex that removes introns and ligates exons from pre-mRNA." },
        { term: "Shine-Dalgarno Sequence", definition: "Ribosomal binding site in prokaryotic mRNA situated ~8 bases upstream of the start codon." },
        { term: "Klenow Fragment", definition: "Proteolytic fragment of DNA Pol I retaining 5'->3' polymerase and 3'->5' exonuclease activities." }
      ]
    },
    {
      set: "Biochemical Techniques",
      pairs: [
        { term: "Western Blotting", definition: "Immunodetection technique identifying specific target proteins using antibodies following SDS-PAGE transfer." },
        { term: "Far-UV Circular Dichroism", definition: "Biophysical spectroscopy method measuring optical activity to determine alpha-helix and beta-sheet content." },
        { term: "Isothermal Titration Calorimetry", definition: "Microcalorimetric assay directly measuring binding enthalpy (delta-H) and affinity (Kd) without labels." },
        { term: "Sanger Sequencing", definition: "Chain termination DNA sequencing utilizing fluorescent dideoxynucleotides (ddNTPs)." }
      ]
    }
  ],

  /* ----------------------------------------------------------------------------
     3. BIOLOGICAL PATHWAY ORDERING PUZZLES
     ---------------------------------------------------------------------------- */
  pathwayOrdering: [
    {
      id: "pathway_1",
      title: "PCR Thermal Cycling Steps",
      description: "Arrange the three cardinal steps of a single standard PCR cycle in correct sequential order:",
      steps: [
        { id: "s1", text: "Denaturation of double-stranded template DNA at 94°C–95°C", correctOrder: 1 },
        { id: "s2", text: "Annealing of oligonucleotide forward and reverse primers at 55°C–65°C", correctOrder: 2 },
        { id: "s3", text: "Enzymatic elongation/extension catalyzed by Taq polymerase at 72°C", correctOrder: 3 }
      ]
    },
    {
      id: "pathway_2",
      title: "Eukaryotic Pre-mRNA Processing to Translation",
      description: "Order the developmental journey of an mRNA molecule from transcription to peptide translation:",
      steps: [
        { id: "m1", text: "RNA Polymerase II initiates transcription at the core promoter TATA box", correctOrder: 1 },
        { id: "m2", text: "Addition of 7-methylguanosine cap to the 5' end of the nascent transcript", correctOrder: 2 },
        { id: "m3", text: "Spliceosome excises introns and ligates mature coding exons", correctOrder: 3 },
        { id: "m4", text: "Cleavage and polyadenylation of the 3' terminus forming the poly-A tail", correctOrder: 4 },
        { id: "m5", text: "Nuclear export through the nuclear pore complex into the cytoplasm", correctOrder: 5 },
        { id: "m6", text: "Small ribosomal subunit (40S) scans for the Kozak sequence to start translation", correctOrder: 6 }
      ]
    },
    {
      id: "pathway_3",
      title: "CRISPR-Cas9 Gene Knockout Mechanism",
      description: "Order the molecular sequence of events during targeted CRISPR-Cas9 genome editing:",
      steps: [
        { id: "c1", text: "sgRNA forms a ribonucleoprotein (RNP) complex with Cas9 endonuclease", correctOrder: 1 },
        { id: "c2", text: "Cas9 interrogates genomic DNA and binds the 5'-NGG-3' PAM motif", correctOrder: 2 },
        { id: "c3", text: "R-loop formation with 20-nt guide RNA complementary to target protospacer", correctOrder: 3 },
        { id: "c4", text: "RuvC and HNH catalytic domains induce a double-strand break 3 bp upstream of PAM", correctOrder: 4 },
        { id: "c5", text: "Error-prone Non-Homologous End Joining (NHEJ) repair introduces frameshift indels", correctOrder: 5 }
      ]
    },
    {
      id: "pathway_4",
      title: "Glycolysis (Embden-Meyerhof-Parnas Pathway)",
      description: "Arrange the key enzymatic stages converting glucose to pyruvate in the cytosol:",
      steps: [
        { id: "g1", text: "Hexokinase phosphorylates glucose to glucose-6-phosphate (consumes 1 ATP)", correctOrder: 1 },
        { id: "g2", text: "Phosphoglucose isomerase converts G6P to fructose-6-phosphate", correctOrder: 2 },
        { id: "g3", text: "PFK-1 catalyzes committed phosphorylation to fructose-1,6-bisphosphate", correctOrder: 3 },
        { id: "g4", text: "Aldolase cleaves F1,6BP into DHAP and glyceraldehyde-3-phosphate", correctOrder: 4 },
        { id: "g5", text: "GAPDH & PGK oxidize G3P, generating NADH and substrate-level ATP", correctOrder: 5 },
        { id: "g6", text: "Pyruvate kinase transfers phosphate from PEP to ADP, yielding pyruvate + ATP", correctOrder: 6 }
      ]
    },
    {
      id: "pathway_5",
      title: "Citric Acid (Krebs / TCA) Cycle",
      description: "Order the mitochondrial matrix reactions of the tricarboxylic acid cycle:",
      steps: [
        { id: "t1", text: "Citrate synthase condenses acetyl-CoA with oxaloacetate to form citrate", correctOrder: 1 },
        { id: "t2", text: "Aconitase isomerizes citrate to isocitrate via cis-aconitate", correctOrder: 2 },
        { id: "t3", text: "Isocitrate dehydrogenase oxidatively decarboxylates isocitrate to alpha-ketoglutarate", correctOrder: 3 },
        { id: "t4", text: "Alpha-ketoglutarate dehydrogenase forms succinyl-CoA, NADH, and CO2", correctOrder: 4 },
        { id: "t5", text: "Succinyl-CoA synthetase generates GTP/ATP via substrate-level phosphorylation", correctOrder: 5 },
        { id: "t6", text: "Succinate dehydrogenase, fumarase, and malate dehydrogenase regenerate oxaloacetate", correctOrder: 6 }
      ]
    },
    {
      id: "pathway_6",
      title: "Mitochondrial Electron Transport & Oxidative Phosphorylation",
      description: "Order the flow of electrons and protons across the inner mitochondrial membrane:",
      steps: [
        { id: "e1", text: "Complexes I & II oxidize NADH and FADH2, transferring electrons to ubiquinone (CoQ)", correctOrder: 1 },
        { id: "e2", text: "Ubiquinol (CoQH2) shuttles electrons to Complex III (cytochrome bc1)", correctOrder: 2 },
        { id: "e3", text: "Cytochrome c carries single electrons from Complex III to Complex IV", correctOrder: 3 },
        { id: "e4", text: "Complex IV reduces molecular O2 to H2O while pumping protons into intermembrane space", correctOrder: 4 },
        { id: "e5", text: "Proton-motive force drives F0F1-ATP synthase rotation to phosphorylate ADP", correctOrder: 5 }
      ]
    },
    {
      id: "pathway_7",
      title: "Urea Cycle (Ornithine Cycle)",
      description: "Arrange the hepatic nitrogen-detoxification steps converting toxic ammonia into urea:",
      steps: [
        { id: "u1", text: "Carbamoyl phosphate synthetase I combines NH4+ and HCO3- in mitochondria", correctOrder: 1 },
        { id: "u2", text: "Ornithine transcarbamylase condenses carbamoyl phosphate with ornithine to citrulline", correctOrder: 2 },
        { id: "u3", text: "Argininosuccinate synthetase ligates citrulline with aspartate using ATP", correctOrder: 3 },
        { id: "u4", text: "Argininosuccinate lyase cleaves argininosuccinate into arginine and fumarate", correctOrder: 4 },
        { id: "u5", text: "Arginase hydrolyzes arginine to excrete urea and regenerate ornithine", correctOrder: 5 }
      ]
    },
    {
      id: "pathway_8",
      title: "Calvin-Benson Cycle (C3 Carbon Fixation)",
      description: "Order the chloroplast stroma reactions fixing atmospheric CO2 into triose phosphates:",
      steps: [
        { id: "cb1", text: "RuBisCO carboxylates ribulose-1,5-bisphosphate (RuBP) yielding two 3-PGA molecules", correctOrder: 1 },
        { id: "cb2", text: "Phosphoglycerate kinase phosphorylates 3-PGA to 1,3-bisphosphoglycerate using ATP", correctOrder: 2 },
        { id: "cb3", text: "GAPDH reduces 1,3-BPG to glyceraldehyde-3-phosphate (G3P) using NADPH", correctOrder: 3 },
        { id: "cb4", text: "One net G3P exits the cycle for sucrose or starch biosynthesis", correctOrder: 4 },
        { id: "cb5", text: "Transketolase and phosphoribulokinase regenerate RuBP from remaining trioses", correctOrder: 5 }
      ]
    },
    {
      id: "pathway_9",
      title: "Fatty Acid Beta-Oxidation (Mitochondrial Matrix)",
      description: "Arrange the steps breaking down long-chain fatty acids into acetyl-CoA:",
      steps: [
        { id: "fa1", text: "Acyl-CoA synthetase activates cytosolic fatty acid to fatty acyl-CoA", correctOrder: 1 },
        { id: "fa2", text: "Carnitine shuttle (CPT-I & CPT-II) transports acyl group into mitochondrial matrix", correctOrder: 2 },
        { id: "fa3", text: "Acyl-CoA dehydrogenase introduces a trans-double bond, generating FADH2", correctOrder: 3 },
        { id: "fa4", text: "Enoyl-CoA hydratase & L-3-hydroxyacyl-CoA dehydrogenase produce NADH", correctOrder: 4 },
        { id: "fa5", text: "Beta-ketothiolase cleaves 3-ketoacyl-CoA, releasing acetyl-CoA + shortened acyl-CoA", correctOrder: 5 }
      ]
    },
    {
      id: "pathway_10",
      title: "Pentose Phosphate Pathway (PPP)",
      description: "Order the cytosolic reactions generating NADPH and ribose-5-phosphate:",
      steps: [
        { id: "pp1", text: "Glucose-6-phosphate dehydrogenase (G6PD) oxidizes G6P, generating the first NADPH", correctOrder: 1 },
        { id: "pp2", text: "6-Phosphogluconolactonase hydrolyzes the lactone ring to 6-phosphogluconate", correctOrder: 2 },
        { id: "pp3", text: "6-Phosphogluconate dehydrogenase releases CO2 and second NADPH, forming ribulose-5-P", correctOrder: 3 },
        { id: "pp4", text: "Ribose-5-phosphate isomerase converts ribulose-5-P into ribose-5-P for nucleotides", correctOrder: 4 },
        { id: "pp5", text: "Transketolase and transaldolase convert excess pentoses back to F6P and G3P", correctOrder: 5 }
      ]
    },
    {
      id: "pathway_11",
      title: "Prokaryotic DNA Replication Fork Progression",
      description: "Arrange the enzymatic events at a bacterial chromosomal replication fork:",
      steps: [
        { id: "dr1", text: "DnaA initiator proteins bind oriC AT-rich 9-mer/13-mer repeats to melt duplex", correctOrder: 1 },
        { id: "dr2", text: "DnaB helicase unwinds parental dsDNA while SSB stabilizes single strands", correctOrder: 2 },
        { id: "dr3", text: "DnaG primase synthesizes short RNA primers with free 3'-OH ends", correctOrder: 3 },
        { id: "dr4", text: "DNA Polymerase III holoenzyme extends leading strand and Okazaki fragments", correctOrder: 4 },
        { id: "dr5", text: "DNA Polymerase I removes RNA primers via 5'->3' exonuclease and fills gaps", correctOrder: 5 },
        { id: "dr6", text: "DNA Ligase seals phosphodiester nicks between adjacent Okazaki fragments", correctOrder: 6 }
      ]
    },
    {
      id: "pathway_12",
      title: "Lac Operon Induction in E. coli",
      description: "Order the dual positive and negative regulatory events activating lac transcription:",
      steps: [
        { id: "lo1", text: "Glucose depletion activates adenylate cyclase, elevating intracellular cAMP", correctOrder: 1 },
        { id: "lo2", text: "cAMP binds catabolite activator protein (CAP/CRP), inducing conformational change", correctOrder: 2 },
        { id: "lo3", text: "Intracellular allolactose binds the LacI tetrameric repressor protein", correctOrder: 3 },
        { id: "lo4", text: "LacI repressor dissociates from the operator (lacO) site", correctOrder: 4 },
        { id: "lo5", text: "CAP-cAMP recruits RNA Polymerase to transcribe polycistronic lacZYA mRNA", correctOrder: 5 }
      ]
    },
    {
      id: "pathway_13",
      title: "Western Blot (Immunoblotting) Workflow",
      description: "Arrange the laboratory steps for specific protein detection by immunoblotting:",
      steps: [
        { id: "wb1", text: "Lyse cells in RIPA buffer with protease inhibitors and quantify protein (BCA)", correctOrder: 1 },
        { id: "wb2", text: "Separate denatured proteins by molecular weight using SDS-PAGE", correctOrder: 2 },
        { id: "wb3", text: "Electrotransfer resolved protein bands onto PVDF or nitrocellulose membrane", correctOrder: 3 },
        { id: "wb4", text: "Block non-specific binding sites on membrane using 5% BSA or non-fat milk", correctOrder: 4 },
        { id: "wb5", text: "Probe with target-specific primary antibody followed by HRP-secondary antibody", correctOrder: 5 },
        { id: "wb6", text: "Add ECL substrate and image chemiluminescent protein bands", correctOrder: 6 }
      ]
    },
    {
      id: "pathway_14",
      title: "Sanger (Dideoxy) DNA Sequencing",
      description: "Order the chain-termination sequencing workflow from template to chromatogram:",
      steps: [
        { id: "ss1", text: "Denature dsDNA template and anneal a single sequence-specific primer", correctOrder: 1 },
        { id: "ss2", text: "DNA polymerase extends primer using dNTPs mixed with fluorescent ddNTPs", correctOrder: 2 },
        { id: "ss3", text: "Random ddNTP incorporation (lacking 3'-OH) terminates strand elongation", correctOrder: 3 },
        { id: "ss4", text: "Capillary electrophoresis resolves fluorescent fragments at 1-nt resolution", correctOrder: 4 },
        { id: "ss5", text: "Laser detector reads dye peaks in order to call the 5'->3' base sequence", correctOrder: 5 }
      ]
    },
    {
      id: "pathway_15",
      title: "Gluconeogenesis Bypass Reactions",
      description: "Order the irreversible bypass steps synthesizing glucose from pyruvate:",
      steps: [
        { id: "gn1", text: "Pyruvate carboxylase converts mitochondrial pyruvate into oxaloacetate (OAA)", correctOrder: 1 },
        { id: "gn2", text: "PEPCK decarboxylates and phosphorylates oxaloacetate into PEP using GTP", correctOrder: 2 },
        { id: "gn3", text: "Fructose-1,6-bisphosphatase hydrolyzes F1,6BP to F6P (bypassing PFK-1)", correctOrder: 3 },
        { id: "gn4", text: "Glucose-6-phosphatase in the ER lumen cleaves G6P into free glucose", correctOrder: 4 },
        { id: "gn5", text: "Free glucose is exported from hepatocytes into bloodstream via GLUT2", correctOrder: 5 }
      ]
    }
  ],

  /* ----------------------------------------------------------------------------
     4. EQUIPMENT IDENTIFICATION RIDDLES
     ---------------------------------------------------------------------------- */
  equipmentIdentification: [
    {
      id: "eq_id_1",
      title: "Laboratory Clue #1",
      clues: [
        "I use surface tension to hold a liquid droplet between two quartz optical pedestals.",
        "I do not require quartz cuvettes and work with only 1 to 2 microliters of sample.",
        "I report A260/A280 purity ratios and calculate nucleic acid concentration in ng/uL in seconds."
      ],
      options: ["NanoDrop Spectrophotometer", "HPLC System", "Electroporator", "Flow Cytometer"],
      correct: 0,
      explanation: "The NanoDrop Microvolume Spectrophotometer uses surface tension to bridge a 1-2 uL droplet between pedestals, calculating DNA/RNA concentration via the Beer-Lambert law."
    },
    {
      id: "eq_id_2",
      title: "Laboratory Clue #2",
      clues: [
        "I spin rotors at up to 100,000 rpm inside a deep vacuum chamber.",
        "I generate forces up to 800,000 x g to pellet viral particles and separate macromolecules.",
        "My chamber is encased in heavy armored steel to contain catastrophic energy releases."
      ],
      options: ["Preparative Ultracentrifuge", "Vortex Mixer", "Class II Biosafety Cabinet", "CO2 Incubator"],
      correct: 0,
      explanation: "Preparative Ultracentrifuges operate at ultra-high rotational speeds under vacuum to prevent frictional overheating, separating viral particles and density gradients."
    },
    {
      id: "eq_id_3",
      title: "Laboratory Clue #3",
      clues: [
        "I discharge high-voltage microsecond electrical pulses across cell suspensions.",
        "I exceed the native membrane dielectric breakdown threshold to create transient nanoscale pores.",
        "I am used to transform electrocompetent bacteria and transfect primary human T-cells with Cas9 RNPs."
      ],
      options: ["Electroporation System", "Gel Documentation System", "Lyophilizer", "Autoclave"],
      correct: 0,
      explanation: "The Gene Pulser Electroporator discharges high-voltage electric pulses that temporarily permeabilize cell membranes, facilitating foreign DNA uptake."
    }
  ],

  /* ----------------------------------------------------------------------------
     5. DIAGRAM IDENTIFICATION PUZZLES
     ---------------------------------------------------------------------------- */
  diagramIdentification: [
    {
      id: "diag_id_1",
      title: "Bacterial Operon Architecture",
      prompt: "Identify the element labeled 'Operator' in a bacterial inducible operon:",
      options: [
        "DNA sequence where RNA Polymerase holoenzyme initially binds to begin transcription",
        "DNA sequence between promoter and structural genes where a repressor protein binds to block transcription",
        "The open reading frame that encodes beta-galactosidase",
        "The upstream polyadenylation signal"
      ],
      correct: 1,
      explanation: "The operator is the negative regulatory DNA sequence located adjacent to or downstream of the promoter. When repressor protein binds the operator, RNA Polymerase is physically blocked."
    },
    {
      id: "diag_id_2",
      title: "B-DNA Double Helix Dimensions",
      prompt: "What is the pitch (length of one complete 360-degree helical turn) and number of base pairs in standard B-DNA?",
      options: [
        "3.4 nm (34 Angstroms) containing approximately 10.5 base pairs",
        "2.8 nm containing 11 base pairs",
        "4.5 nm containing 12 base pairs",
        "1.0 nm containing 5 base pairs"
      ],
      correct: 0,
      explanation: "B-form DNA has a helical rise of 0.34 nm per base pair and 10.5 base pairs per helical turn, giving an overall pitch of approximately 3.4 nm (34 Angstroms)."
    }
  ],

  /* ----------------------------------------------------------------------------
     6. GENETICS PROBLEM SOLVING
     ---------------------------------------------------------------------------- */
  geneticsProblems: [
    {
      id: "gen_1",
      title: "Dihybrid Cross Probability",
      scenario: "In pea plants, Yellow seeds (Y) are dominant over Green seeds (y), and Round seeds (R) are dominant over Wrinkled seeds (r). If a heterozygous dihybrid plant (YyRr) is crossed with a green wrinkled plant (yyrr), what proportion of the offspring will have Yellow Round seeds?",
      options: [
        "9/16 (56.25%)",
        "1/4 (25.0%)",
        "3/16 (18.75%)",
        "1/16 (6.25%)"
      ],
      correct: 1,
      explanation: "This is a dihybrid testcross (YyRr x yyrr). The heterozygous parent produces 4 gametes in equal proportion: 1/4 YR, 1/4 Yr, 1/4 yR, 1/4 yr. Only the YR gamete fertilized by the yr gamete produces Yellow Round (YyRr) offspring, which equals 1/4 or 25%."
    },
    {
      id: "gen_2",
      title: "X-Linked Recessive Inheritance",
      scenario: "A woman whose father had hemophilia A (an X-linked recessive bleeding disorder) marries a man with normal blood clotting. What is the probability that their first son will be affected with hemophilia?",
      options: [
        "100% (all sons affected)",
        "50% (half of sons affected)",
        "25% (one quarter of sons affected)",
        "0% (no sons affected)"
      ],
      correct: 1,
      explanation: "Since the woman's father had hemophilia (X^h Y), she must have inherited his affected X chromosome, making her an obligate carrier (X^H X^h). The father is normal (X^H Y). Any son inherits the Y from the father and either X^H or X^h from the mother with equal 50% probability."
    },
    {
      id: "gen_3",
      title: "Recombination Frequency and Gene Mapping",
      scenario: "In a two-point testcross between linked genes A and B, out of 1,000 total progeny, 450 are AB, 450 are ab, 50 are Ab, and 50 are aB. What is the genetic distance between genes A and B in centimorgans (cM)?",
      options: [
        "5 cM",
        "10 cM",
        "20 cM",
        "50 cM"
      ],
      correct: 1,
      explanation: "Recombinant progeny are Ab (50) and aB (50), totaling 100 recombinants. Recombination frequency = (100 / 1000) * 100% = 10%. Since 1% recombination frequency equals 1 map unit or 1 cM, the distance is 10 cM."
    }
  ],

  /* ----------------------------------------------------------------------------
     7. TIMED QUIZ TOURNAMENT (Speed Mode)
     ---------------------------------------------------------------------------- */
  tournamentRounds: [
    {
      id: "tourn_1",
      name: "Weekly Biotech Championship - Speed Round",
      timeLimitSeconds: 60,
      questions: [
        {
          q: "What bond links adjacent amino acids in a polypeptide?",
          options: ["Peptide bond", "Phosphodiester bond", "Glycosidic bond", "Ester bond"],
          correct: 0
        },
        {
          q: "Which organism is the classic biological model for prokaryotic gene regulation?",
          options: ["Escherichia coli", "Saccharomyces cerevisiae", "Arabidopsis thaliana", "Drosophila melanogaster"],
          correct: 0
        },
        {
          q: "What is the maximum magnification achievable with standard brightfield light microscopy?",
          options: ["100x", "1,000x", "100,000x", "1,000,000x"],
          correct: 1
        },
        {
          q: "Which temperature is standard for primer annealing in PCR?",
          options: ["95°C", "55°C", "72°C", "4°C"],
          correct: 1
        },
        {
          q: "Which antibiotic inhibits bacterial cell wall synthesis by blocking transpeptidase?",
          options: ["Penicillin", "Tetracycline", "Chloramphenicol", "Ciprofloxacin"],
          correct: 0
        }
      ]
    }
  ]
};
