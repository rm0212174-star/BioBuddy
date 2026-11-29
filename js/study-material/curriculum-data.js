/**
 * BioBuddy - Master MSc Biotechnology Study Material Catalog
 * Complete 24-Subject Postgraduate Core Curriculum & Unit Taxonomy
 * Strict compliance: Zero dollar signs in mathematical formatting.
 */

(function() {
  const root = typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this);
  root.BIOBUDDY_STUDY_MATERIAL_CATALOG = [
  {
    "id": "molecular-biology",
    "name": "Molecular Biology",
    "category": "Core Molecular & Cellular",
    "icon": "🧬",
    "color": "#0d9488",
    "shortDescription": "Central dogma, replisome dynamics, eukaryotic transcription factors, spliceosome chemistry, translation kinetics, operon networks, and DNA repair.",
    "overview": "Postgraduate Molecular Biology investigates the macromolecular mechanics governing genetic transmission and expression. This curriculum covers prokaryotic and eukaryotic replisomes, chromatin dynamics, basal and inducible transcriptional machinery, alternative splicing networks, ribosome decoding kinetics, regulatory non-coding RNAs, and complex DNA repair pathways.",
    "recommendedTextbooks": [
      "Molecular Biology of the Cell (Alberts et al., 7th Ed., Garland Science)",
      "Molecular Cell Biology (Lodish et al., 9th Ed., Macmillan)",
      "Genes XII (Lewin, Krebs, Goldstein & Kilpatrick, Jones & Bartlett)"
    ],
    "linkedQuestionBankId": "molecular-biology",
    "linkedTools": [
      {
        "name": "Sequence Lab",
        "nav": "sequence-lab",
        "icon": "dna"
      },
      {
        "name": "Diagram Library",
        "nav": "diagrams",
        "icon": "layers"
      },
      {
        "name": "Ask BioBuddy AI",
        "nav": "ask-ai",
        "icon": "bot"
      }
    ],
    "units": [
      {
        "id": "mb-u1",
        "unitNumber": 1,
        "title": "Genome Architecture & DNA Replication Dynamics",
        "overview": "Detailed topological organization of bacterial nucleoids, eukaryotic chromatin, origin recognition complexes, bidirectional fork mechanics, and end-replication dilemmas.",
        "chapters": [
          {
            "id": "mb-ch1-dna-replication-fork",
            "chapterNumber": 1,
            "title": "Prokaryotic & Eukaryotic DNA Replication Fork Mechanics",
            "shortSummary": "Detailed molecular anatomy of the replication fork: DNA Pol III holoenzyme, DnaB helicase, primase, sliding clamp PCNA/beta, RFC loader, and leading vs lagging strand coordination.",
            "readingTimeMin": 35,
            "keyTerms": [
              "DnaA origin firing",
              "Trombone model",
              "PCNA clamp",
              "Okazaki processing",
              "DNA Pol delta & epsilon"
            ]
          },
          {
            "id": "mb-ch2-chromatin-telomeres",
            "chapterNumber": 2,
            "title": "Chromatin Architecture, Nucleosome Dynamics & Telomere Maintenance",
            "shortSummary": "Higher-order nucleosome remodeling (SWI/SNF, ISWI), histone octamer charge interactions, telomerase reverse transcriptase (TERT/TERC), and shelterin complex protection.",
            "readingTimeMin": 30,
            "keyTerms": [
              "Histone tail modifications",
              "TERT ribonucleoprotein",
              "Shelterin complex",
              "T-loop formation",
              "Chromatin loops"
            ]
          },
          {
            "id": "mb-ch3-dna-topoisomerases",
            "chapterNumber": 3,
            "title": "DNA Topoisomerases: Mechanism, Supercoiling & Chemotherapy Targets",
            "shortSummary": "Type IA, IB, and Type II topoisomerase strand passage mechanisms, linking number math, gyrase inhibitors, and camptothecin/etoposide pharmacology.",
            "readingTimeMin": 28,
            "keyTerms": [
              "Linking number",
              "Twist and writhe",
              "DNA gyrase",
              "Topoisomerase IIalpha",
              "Covalent phosphotyrosine intermediate"
            ]
          }
        ]
      },
      {
        "id": "mb-u2",
        "unitNumber": 2,
        "title": "Transcription & Transcriptional Regulation",
        "overview": "Promoter recognition, RNA Polymerase I, II, III holoenzyme complexes, transcription factor cascades, mediator complex interactions, and elongation control.",
        "chapters": [
          {
            "id": "mb-ch4-prokaryotic-transcription",
            "chapterNumber": 4,
            "title": "Prokaryotic Transcription: Sigma Factor Switching & Termination Cascades",
            "shortSummary": "Bacterial RNA polymerase core vs holoenzyme, sigma-70, sigma-32, sigma-54 promoter binding (-10/-35 elements), abortive initiation, intrinsic Rho-independent hairpins, and Rho-dependent termination.",
            "readingTimeMin": 30,
            "keyTerms": [
              "Sigma factor regulons",
              "Abortive cycling",
              "Open promoter complex",
              "Rho hexamer translocase",
              "Stem-loop terminator"
            ]
          },
          {
            "id": "mb-ch5-eukaryotic-rna-pol-ii",
            "chapterNumber": 5,
            "title": "Eukaryotic RNA Polymerase II Transcription & Mediator Architecture",
            "shortSummary": "Pre-initiation complex assembly (TFIID, TFIIA, TFIIB, TFIIE, TFIIF, TFIIH), TATA-box binding protein (TBP), CTD heptapeptide repeat phosphorylation, and Mediator coactivation.",
            "readingTimeMin": 35,
            "keyTerms": [
              "RNA Pol II CTD phosphorylation",
              "Serine-5 & Serine-2 kinetics",
              "TFIID-TBP complex",
              "Mediator complex",
              "Enhancer-promoter looping"
            ]
          },
          {
            "id": "mb-ch6-rna-processing-splicing",
            "chapterNumber": 6,
            "title": "Post-Transcriptional RNA Processing: 5'-Capping, Cleavage & Spliceosome Catalysis",
            "shortSummary": "7-methylguanosine 5'-5' triphosphate cap addition, CPSF/CstF polyadenylation, major U2-dependent and minor U12-dependent spliceosomes, lariat formation, and alternative splicing isoforms.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Triphosphatase guanylyltransferase",
              "CPSF endonuclease",
              "U1/U2/U4/U5/U6 snRNPs",
              "Lariat branch point adenosine",
              "SR proteins and hnRNPs"
            ]
          }
        ]
      },
      {
        "id": "mb-u3",
        "unitNumber": 3,
        "title": "Translation & Post-Translational Regulation",
        "overview": "Ribosome assembly, aminoacyl-tRNA synthetase proofreading, initiation factor dynamics, peptide elongation, termination release factors, and post-translational covalent modifications.",
        "chapters": [
          {
            "id": "mb-ch7-ribosome-translation",
            "chapterNumber": 7,
            "title": "Ribosomal Decoding, Translation Elongation & Peptidyl Transfer",
            "shortSummary": "Prokaryotic 70S vs eukaryotic 80S ribosome architecture, EF-Tu/EF-G and eEF1A/eEF2 GTPase cycles, A-P-E site tRNA translocation, 23S/28S rRNA peptidyl transferase ribozyme catalysis, and codon-anticodon fidelity.",
            "readingTimeMin": 35,
            "keyTerms": [
              "Peptidyl transferase ribozyme",
              "EF-Tu GTPase proofreading",
              "Wobble hypothesis",
              "eIF4F cap-binding complex",
              "Kozak consensus sequence"
            ]
          },
          {
            "id": "mb-ch8-translational-control",
            "chapterNumber": 8,
            "title": "Translational Quality Control, Ribosome Stalling & Degradation",
            "shortSummary": "Nonsense-mediated decay (NMD) mediated by exon junction complexes, non-stop decay, ribosome collision sensing by ZAK-alpha, and eukaryotic initiation factor eIF2-alpha phosphorylation during integrated stress response.",
            "readingTimeMin": 28,
            "keyTerms": [
              "Exon junction complex",
              "Nonsense-mediated mRNA decay",
              "eIF2-alpha kinase PERK/GCN2",
              "Upf1 helicase",
              "Ribosome-associated quality control"
            ]
          }
        ]
      },
      {
        "id": "mb-u4",
        "unitNumber": 4,
        "title": "Gene Regulatory Networks & Epigenetics",
        "overview": "Prokaryotic operon switches, eukaryotic enhancer architecture, DNA methylation, histone covalent modifications, chromatin accessibility, and non-coding RNA networks.",
        "chapters": [
          {
            "id": "mb-ch9-operon-regulation",
            "chapterNumber": 9,
            "title": "Bacterial Operon Networks: Lac, Trp Attenuation & Arabinose Dual Switching",
            "shortSummary": "Allosteric repression and CAP-cAMP catabolite activation of the lac operon, leader peptide translation and 2:3 vs 3:4 hairpin attenuation in trp operon, and AraC looping mechanics.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Lac repressor tetramer",
              "Catabolite activator protein (CAP)",
              "Leader peptide translation",
              "Trp attenuation hairpins",
              "AraC dual-state regulator"
            ]
          },
          {
            "id": "mb-ch10-epigenetics-chromatin",
            "chapterNumber": 10,
            "title": "Epigenetic Regulation: DNA Methylation, Histone Code & Chromatin Remodeling",
            "shortSummary": "DNMT1 maintenance and DNMT3A/3B de novo DNA methylation, TET-mediated 5-hydroxymethylcytosine active demethylation, histone acetyltransferases (HATs), HDACs, HMTs, and Polycomb/Trithorax complexes.",
            "readingTimeMin": 35,
            "keyTerms": [
              "CpG island hypermethylation",
              "TET dioxygenase",
              "H3K4me3 active promoter",
              "H3K27me3 Polycomb silencing",
              "Bromodomain & chromodomain readers"
            ]
          }
        ]
      },
      {
        "id": "mb-u5",
        "unitNumber": 5,
        "title": "DNA Repair & Recombination Mechanisms",
        "overview": "Base excision repair, nucleotide excision repair, mismatch repair, homologous recombination, and non-homologous end joining.",
        "chapters": [
          {
            "id": "mb-ch11-dna-repair-pathways",
            "chapterNumber": 11,
            "title": "Excision Repair & Mismatch Proofreading Cascades (BER, NER, MMR)",
            "shortSummary": "Uracil-DNA glycosylase and AP endonuclease base excision repair (BER), global genomic (GG-NER) vs transcription-coupled (TC-NER) repair of UV pyrimidine dimers, and MutS-MutL-MutH mismatch repair.",
            "readingTimeMin": 34,
            "keyTerms": [
              "Uracil DNA glycosylase",
              "AP site lyase",
              "XPA/XPC damage sensors",
              "CSB transcription coupling",
              "MutSalpha mismatch recognition"
            ]
          },
          {
            "id": "mb-ch12-homologous-recombination",
            "chapterNumber": 12,
            "title": "Double-Strand Break Repair: Homologous Recombination (HR) & NHEJ",
            "shortSummary": "MRN complex sensing, ATM/ATR checkpoint kinase activation, 5'-to-3' resection, Rad51 nucleoprotein filament formation, D-loop invasion, Holliday junction branch migration, and Ku70/80-mediated classical NHEJ.",
            "readingTimeMin": 36,
            "keyTerms": [
              "MRN complex / CtIP resection",
              "Rad51 recombinase",
              "D-loop displacement",
              "Holliday junction resolvase",
              "Ku70/Ku80 heterodimer DNA-PKcs"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cell-biology",
    "name": "Cell Biology",
    "category": "Core Molecular & Cellular",
    "icon": "🔬",
    "color": "#0284c7",
    "shortDescription": "Lipid bilayers, membrane transport thermodynamics, cytoskeleton dynamics, vesicular trafficking, GPCR cascades, RTKs, cell cycle checkpoints, and apoptotic pathways.",
    "overview": "Cell Biology examines the structural organization, dynamic organellar networks, and physiological regulatory pathways of eukaryotic cells. Key modules include fluid-mosaic membrane biophysics, active and passive solute translocators, actin-microtubule cytoskeletal molecular motors, Golgi-ER sorting signals, G-protein coupled receptors, and the molecular triggers of programmed cell death.",
    "recommendedTextbooks": [
      "Molecular Biology of the Cell (Alberts et al., 7th Ed.)",
      "Cell and Molecular Biology: Concepts and Experiments (Karp et al., 9th Ed., Wiley)",
      "The Cell: A Molecular Approach (Cooper & Hausman, 8th Ed., Oxford University Press)"
    ],
    "linkedQuestionBankId": "cell-biology",
    "linkedTools": [
      {
        "name": "Scientific Diagrams",
        "nav": "diagrams",
        "icon": "layers"
      },
      {
        "name": "Ask BioBuddy AI",
        "nav": "ask-ai",
        "icon": "bot"
      }
    ],
    "units": [
      {
        "id": "cb-u1",
        "unitNumber": 1,
        "title": "Membrane Architecture, Biophysics & Solute Transport",
        "overview": "Lipid bilayer asymmetry, membrane fluidity thermodynamics, lipid rafts, channel gating kinetics, and primary/secondary active transport mechanisms.",
        "chapters": [
          {
            "id": "cb-ch1-membrane-biophysics",
            "chapterNumber": 1,
            "title": "Membrane Structure, Lipid Rafts & Thermodynamic Fluidity",
            "shortSummary": "Phosphoglycerides, sphingolipids, and cholesterol phase transitions, flippase/floppase/scramblase ATP-dependent lipid asymmetry, GPI-anchored proteins, and detergent-resistant membrane rafts.",
            "readingTimeMin": 30,
            "keyTerms": [
              "Transition temperature (Tm)",
              "Cholesterol buffer",
              "Lipid rafts & caveolae",
              "P-type flippase",
              "Glycocalyx"
            ]
          },
          {
            "id": "cb-ch2-solute-transport",
            "chapterNumber": 2,
            "title": "Transport Across Membranes: Ion Channels, P-Type ATPases & ABC Transporters",
            "shortSummary": "Electrochemical potential gradient math, voltage-gated K+ channel selectivity filter, Na+/K+ ATPase E1/E2 cycle, and ABCB1/MDR1 multidrug resistance pumps.",
            "readingTimeMin": 34,
            "keyTerms": [
              "Nernst-Planck equation",
              "P-type ATPase E1-E2 cycle",
              "Sodium-potassium pump stoichiometry",
              "SGLT1 secondary active symport",
              "ABC nucleotide-binding domains"
            ]
          }
        ]
      },
      {
        "id": "cb-u2",
        "unitNumber": 2,
        "title": "Cytoskeleton, Motor Proteins & Intracellular Motility",
        "overview": "Actin microfilaments, tubulin microtubules, intermediate filaments, dynamic instability, treadmilling kinetics, and kinesin/dynein/myosin molecular motors.",
        "chapters": [
          {
            "id": "cb-ch3-microtubules-motors",
            "chapterNumber": 3,
            "title": "Microtubule Dynamic Instability & Kinesin-Dynein Directed Transport",
            "shortSummary": "Alpha/beta tubulin heterodimer GTP cap hydrolysis, catastrophe and rescue kinetics, centrosomal gamma-TuRC nucleation, kinesin-1 hand-over-hand 8-nm stepping, and retrograde cytoplasmic dynein-dynactin motility.",
            "readingTimeMin": 35,
            "keyTerms": [
              "GTP cap catastrophe",
              "gamma-TuRC nucleation",
              "Kinesin hand-over-hand 8nm step",
              "Cytoplasmic dynein-dynactin",
              "Taxol and colchicine pharmacology"
            ]
          },
          {
            "id": "cb-ch4-actin-cytoskeleton",
            "chapterNumber": 4,
            "title": "Actin Dynamics, Treadmilling Kinetics & Myosin Crossbridge Cycling",
            "shortSummary": "G-actin to F-actin polymerization kinetics, critical concentration (Cc) at barbed vs pointed ends, profilin, cofilin, Arp2/3 branched nucleation, and sliding filament myosin power-stroke mechanochemistry.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Critical concentration (Cc)",
              "Arp2/3 branching nucleation",
              "Profilin and cofilin severing",
              "Myosin power-stroke",
              "Formin unbranched elongation"
            ]
          }
        ]
      },
      {
        "id": "cb-u3",
        "unitNumber": 3,
        "title": "Intracellular Trafficking, Secretion & Organelles",
        "overview": "Signal peptides, SRP targeting, Sec61 translocon, COPI/COPII coat complexes, clathrin-mediated endocytosis, SNARE-mediated vesicle fusion, and lysosomal degradation.",
        "chapters": [
          {
            "id": "cb-ch5-er-translocation-cop",
            "chapterNumber": 5,
            "title": "Endoplasmic Reticulum Translocation, Protein Quality Control & Vesicle Budding",
            "shortSummary": "N-terminal hydrophobic signal peptide recognition by SRP, GTP-dependent docking to SRP receptor, Sec61 translocon pore, BiP chaperone gating, calnexin/calreticulin cycle, and COPII anterograde vesicle assembly.",
            "readingTimeMin": 34,
            "keyTerms": [
              "Signal recognition particle (SRP)",
              "Sec61 translocon pore",
              "Calnexin-calreticulin cycle",
              "COPII Sar1 GTPase coat",
              "KDEL retrograde retrieval receptor"
            ]
          },
          {
            "id": "cb-ch6-snare-fusion-lysosomes",
            "chapterNumber": 6,
            "title": "SNARE-Mediated Membrane Fusion & Endolysosomal Sorting Pathways",
            "shortSummary": "v-SNARE (VAMP/synaptobrevin) and t-SNARE (syntaxin/SNAP-25) 4-helix bundle zippering, Rab GTPase targeting, NSF-alphaSNAP bundle disassembly, and mannose-6-phosphate lysosomal hydrolase sorting.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Trans-SNARE 4-helix bundle",
              "Rab-GTP tethering effectors",
              "NSF ATPase disassembly",
              "Mannose-6-phosphate receptor",
              "Clathrin triskelion AP2 adapter"
            ]
          }
        ]
      },
      {
        "id": "cb-u4",
        "unitNumber": 4,
        "title": "Signal Transduction Pathways & Cellular Communication",
        "overview": "GPCR activation, heterotrimeric G-proteins, adenylate cyclase, PLC-beta/IP3/DAG/calcium signaling, Receptor Tyrosine Kinases (RTKs), Ras-MAPK cascade, and JAK-STAT pathways.",
        "chapters": [
          {
            "id": "cb-ch7-gpcr-signaling",
            "chapterNumber": 7,
            "title": "G-Protein Coupled Receptors (GPCRs), Second Messengers & Desensitization",
            "shortSummary": "7-transmembrane receptor conformational shifts, G-alpha-s, G-alpha-i, G-alpha-q heterotrimeric activation, cAMP-PKA cascade, PLC-beta cleavage of PIP2 into IP3 and DAG, and GRK/beta-arrestin desensitization.",
            "readingTimeMin": 36,
            "keyTerms": [
              "Heterotrimeric G-protein cycle",
              "Adenylate cyclase cAMP-PKA",
              "Phospholipase C-beta (PLC)",
              "IP3 calcium mobilization & DAG-PKC",
              "Beta-arrestin internalization"
            ]
          },
          {
            "id": "cb-ch8-rtk-mapk-pathway",
            "chapterNumber": 8,
            "title": "Receptor Tyrosine Kinases (RTKs), Ras-Raf-MEK-ERK & PI3K-Akt Cascades",
            "shortSummary": "Ligand-induced dimerization, trans-autophosphorylation, SH2 domain recruitment (Grb2), Sos guanine nucleotide exchange factor, Ras GTPase activation, Raf-MEK-ERK phosphorylation cascade, and PI3K-Akt-mTOR survival signaling.",
            "readingTimeMin": 36,
            "keyTerms": [
              "Receptor dimerization and autophosphorylation",
              "Grb2-Sos complex",
              "Ras GTPase binary switch",
              "MEK1/2 and ERK1/2 kinase cascade",
              "PI3K-Akt-mTOR survival axis"
            ]
          }
        ]
      },
      {
        "id": "cb-u5",
        "unitNumber": 5,
        "title": "Cell Cycle, Apoptosis & Oncogenesis",
        "overview": "Cyclin-CDK oscillation, restriction point control, retinoblastoma protein (Rb), p53 surveillance, intrinsic vs extrinsic apoptosis, and cancer hallmarking.",
        "chapters": [
          {
            "id": "cb-ch9-cell-cycle-cdk",
            "chapterNumber": 9,
            "title": "Cell Cycle Oscillators: Cyclin-CDK Complexes & Checkpoint Enforcement",
            "shortSummary": "Cyclin D-CDK4/6 phosphorylation of Rb, E2F release at the restriction point, Cyclin E-CDK2 in G1/S transition, CAK phosphorylation vs Wee1/Cdc25 regulation of Cyclin B-CDK1 (MPF), and spindle assembly checkpoint (SAC).",
            "readingTimeMin": 35,
            "keyTerms": [
              "Cyclin-dependent kinase (CDK)",
              "Retinoblastoma (Rb) phosphorylation",
              "Wee1 kinase and Cdc25 phosphatase",
              "Anaphase-promoting complex (APC/C)",
              "Mad2-BubR1 spindle checkpoint"
            ]
          },
          {
            "id": "cb-ch10-apoptosis-mechanisms",
            "chapterNumber": 10,
            "title": "Programmed Cell Death: Intrinsic Mitochondrial & Extrinsic Death Receptor Apoptosis",
            "shortSummary": "Bcl-2 family balance (Bax/Bak vs Bcl-2/Bcl-xL), cytochrome c release, Apaf-1 apoptosome formation, procaspase-9 activation, FasL/Fas-induced DISC assembly with FADD and caspase-8, and executioner caspase-3/7 cleavage cascades.",
            "readingTimeMin": 35,
            "keyTerms": [
              "Bax/Bak pore formation",
              "Cytochrome c and Apaf-1 apoptosome",
              "Initiator Caspase-9 & Caspase-8",
              "Executioner Caspase-3 cleavage",
              "Smac/DIABLO and IAP inhibition"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "microbiology",
    "name": "Microbiology",
    "category": "Microbial & Systems",
    "icon": "🧫",
    "color": "#059669",
    "shortDescription": "Bacterial cell envelopes, peptidoglycan transpeptidation, Monod growth kinetics, chemostats, horizontal gene transfer, lytic vs lysogenic phages, and AMR mechanisms.",
    "overview": "Microbiology covers the physiological, genetic, and industrial aspects of bacteria, archaea, viruses, and fungi. Topics include peptidoglycan synthesis, Gram-positive vs Gram-negative envelope biochemistry, mathematical growth kinetics in batch and continuous cultures, transformation, conjugation, transduction, bacteriophage lambda genetic switches, and the biochemical mechanisms of beta-lactam and aminoglycoside resistance.",
    "recommendedTextbooks": [
      "Prescott's Microbiology (Willey, Sherwood & Woolverton, 11th Ed., McGraw-Hill)",
      "Brock Biology of Microorganisms (Madigan et al., 16th Ed., Pearson)",
      "Microbiology: An Introduction (Tortora, Funke & Case, 13th Ed.)"
    ],
    "linkedQuestionBankId": "microbiology",
    "linkedTools": [
      {
        "name": "Lab Equipment",
        "nav": "equipment",
        "icon": "flask-conical"
      },
      {
        "name": "Question Bank",
        "nav": "question-bank",
        "icon": "book-open"
      }
    ],
    "units": [
      {
        "id": "mbio-u1",
        "unitNumber": 1,
        "title": "Bacterial Ultrastructure & Cell Envelope Biochemistry",
        "overview": "Peptidoglycan biosynthesis, transpeptidation kinetics, Lipopolysaccharide (LPS) endotoxins, outer membrane porins, flagellar rotary motor mechanics, and endospore dormancy.",
        "chapters": [
          {
            "id": "mbio-ch1-peptidoglycan-envelope",
            "chapterNumber": 1,
            "title": "Peptidoglycan Architecture, Transpeptidation & Beta-Lactam Targets",
            "shortSummary": "N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) beta-(1,4) glycan polymers, pentapeptide stem cross-linking via D-alanyl-D-alanine transpeptidases (PBPs), and lipid II bactoprenol translocation.",
            "readingTimeMin": 32,
            "keyTerms": [
              "NAG-NAM glycan backbone",
              "D-alanyl-D-alanine pentapeptide",
              "Penicillin-binding proteins (PBPs)",
              "Bactoprenol phosphate cycle",
              "Teichoic and lipoteichoic acids"
            ]
          },
          {
            "id": "mbio-ch2-outer-membrane-lps",
            "chapterNumber": 2,
            "title": "Gram-Negative Outer Membrane, Lipopolysaccharide (LPS) & Porins",
            "shortSummary": "Asymmetric outer membrane architecture, Lipid A endotoxic moiety, core oligosaccharide, O-antigen repeating units, TonB-dependent receptors, and general OmpF/OmpC diffusion porins.",
            "readingTimeMin": 28,
            "keyTerms": [
              "Lipid A endotoxin",
              "O-antigen polysaccharide",
              "OmpF and OmpC trimeric porins",
              "Periplasmic space",
              "Braun's lipoprotein"
            ]
          }
        ]
      },
      {
        "id": "mbio-u2",
        "unitNumber": 2,
        "title": "Microbial Growth Kinetics & Continuous Culture Systems",
        "overview": "Binary fission mathematics, lag-log-stationary-death phases, Monod growth kinetics, substrate limitation, and chemostat vs turbidostat steady states.",
        "chapters": [
          {
            "id": "mbio-ch3-growth-kinetics",
            "chapterNumber": 3,
            "title": "Mathematical Microbial Growth Kinetics & Chemostat Dynamics",
            "shortSummary": "Specific growth rate equation, doubling time derivation, Monod equation relating mu to substrate concentration, and steady-state dilution rate (D = mu) in continuous bioreactor chemostats.",
            "readingTimeMin": 34,
            "keyTerms": [
              "Specific growth rate (mu)",
              "Doubling time (td)",
              "Monod affinity constant (Ks)",
              "Dilution rate (D)",
              "Chemostat washout kinetics"
            ]
          }
        ]
      },
      {
        "id": "mbio-u3",
        "unitNumber": 3,
        "title": "Microbial Genetics & Horizontal Gene Transfer",
        "overview": "Transformation natural competence, F-plasmid conjugation pilus dynamics, generalized vs specialized bacteriophage transduction, and transposon transposition.",
        "chapters": [
          {
            "id": "mbio-ch4-hgt-conjugation",
            "chapterNumber": 4,
            "title": "Horizontal Gene Transfer: Natural Transformation, Hfr Conjugation & Transduction",
            "shortSummary": "Com machinery competence in Bacillus/Streptococcus, F-plasmid rolling-circle nicking by TraI relaxase, high-frequency recombination (Hfr) chromosomal transfer, and P1 vs Lambda phage transduction.",
            "readingTimeMin": 35,
            "keyTerms": [
              "Tra operon relaxosome",
              "Rolling-circle transfer (oriT)",
              "Hfr interrupted mating mapping",
              "Natural competence Com pseudopilus",
              "Specialized Gal/Bio transduction"
            ]
          },
          {
            "id": "mbio-ch5-phage-biology-lambda",
            "chapterNumber": 5,
            "title": "Bacteriophage Lambda: Lytic vs Lysogenic Genetic Bistable Switch",
            "shortSummary": "C1 repressor vs Cro transcriptional competition, PRM, PR, and PL promoters, cooperative DNA binding, recA-mediated autocatalytic cleavage of C1 during UV SOS stress, and prophage induction.",
            "readingTimeMin": 33,
            "keyTerms": [
              "Lambda C1 repressor dimer",
              "Cro antagonistic repressor",
              "PRM and PR promoters",
              "Cooperative DNA looping",
              "SOS-induced C1 self-cleavage"
            ]
          }
        ]
      },
      {
        "id": "mbio-u4",
        "unitNumber": 4,
        "title": "Antimicrobial Resistance & Microbial Control",
        "overview": "Beta-lactamases, ESBLs, carbapenemases, target modification (MRSA PBP2a, vancomycin VanA/VanB), aminoglycoside modifying enzymes, and active efflux pumps.",
        "chapters": [
          {
            "id": "mbio-ch6-amr-mechanisms",
            "chapterNumber": 6,
            "title": "Molecular Mechanisms of Antimicrobial Resistance (AMR)",
            "shortSummary": "Ambler class A-D beta-lactamases (NDM-1 metallo-carbapenemase), mecA-encoded PBP2a in MRSA, D-Ala-D-Lac lipid II remodeling in VRE, fluoroquinolone GyrA mutations, and RND-family multidrug efflux pumps.",
            "readingTimeMin": 36,
            "keyTerms": [
              "Ambler classification beta-lactamases",
              "NDM-1 zinc metallo-carbapenemase",
              "mecA gene and PBP2a",
              "Vancomycin D-Ala-D-Lac alteration",
              "AcrAB-TolC efflux pump"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "biochemistry",
    "name": "Biochemistry",
    "category": "Core Molecular & Cellular",
    "icon": "🧪",
    "color": "#0891b2",
    "shortDescription": "Protein folding thermodynamics, Michaelis-Menten & Lineweaver-Burk kinetics, allostery, glycolysis stoichiometry, Krebs cycle, and oxidative phosphorylation.",
    "overview": "Biochemistry investigates the chemical principles and molecular transformations underlying living systems. Core modules include amino acid stereochemistry, Ramachandran dihedral angles, steady-state enzyme kinetics, competitive and non-competitive inhibition derivations, central carbon catabolic pathways, substrate-level phosphorylation, mitochondrial chemiosmotic proton gradients, and beta-oxidation of fatty acids.",
    "recommendedTextbooks": [
      "Lehninger Principles of Biochemistry (Nelson & Cox, 8th Ed., Macmillan)",
      "Biochemistry (Berg, Tymoczko, Gatto & Stryer, 9th Ed., W. H. Freeman)",
      "Biochemistry (Voet & Voet, 5th Ed., Wiley)"
    ],
    "linkedQuestionBankId": "biochemistry",
    "linkedTools": [
      {
        "name": "BioExcel Calculators",
        "nav": "bio-excel",
        "icon": "table-2"
      },
      {
        "name": "Graph Studio",
        "nav": "graph-studio",
        "icon": "line-chart"
      }
    ],
    "units": [
      {
        "id": "biochem-u1",
        "unitNumber": 1,
        "title": "Protein Architecture, Thermodynamics & Folding Dynamics",
        "overview": "Amino acid side-chain pKa values, peptide bond planar resonance, secondary structure hydrogen bonding, tertiary hydrophobic collapse, and chaperone-assisted folding.",
        "chapters": [
          {
            "id": "biochem-ch1-protein-structure-ramachandran",
            "chapterNumber": 1,
            "title": "Amino Acid Chemistry, Dihedral Angles & The Ramachandran Plot",
            "shortSummary": "Zwitterionic equilibria, Henderson-Hasselbalch equation, partial double-bond character of peptide linkage, phi and psi torsional angles, and steric collision boundaries in alpha-helices and beta-sheets.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Isoelectric point (pI)",
              "Peptide bond planar resonance",
              "Phi and Psi dihedral angles",
              "Ramachandran permitted zones",
              "Anfinsen dogma & molten globule"
            ]
          }
        ]
      },
      {
        "id": "biochem-u2",
        "unitNumber": 2,
        "title": "Enzyme Kinetics, Catalytic Mechanisms & Allostery",
        "overview": "Briggs-Haldane steady-state derivation, Km, Vmax, kcat, catalytic efficiency, Lineweaver-Burk transformations, enzyme inhibition modes, and allosteric MWC/KNF models.",
        "chapters": [
          {
            "id": "biochem-ch2-enzyme-kinetics-derivation",
            "chapterNumber": 2,
            "title": "Michaelis-Menten Kinetics: Derivation, Transformations & Inhibition Modes",
            "shortSummary": "Step-by-step mathematical derivation of Michaelis-Menten equation, Lineweaver-Burk double reciprocal plots, competitive, uncompetitive, and non-competitive inhibition kinetics, and turnover numbers.",
            "readingTimeMin": 36,
            "keyTerms": [
              "Briggs-Haldane steady-state assumption",
              "Michaelis constant (Km)",
              "Turnover frequency (kcat)",
              "Competitive inhibition Ki",
              "Lineweaver-Burk double reciprocal plot"
            ]
          },
          {
            "id": "biochem-ch3-catalytic-mechanisms",
            "chapterNumber": 3,
            "title": "Enzymatic Catalysis: Serine Proteases & Transition State Stabilization",
            "shortSummary": "Catalytic triad (Ser-His-Asp) charge-relay mechanism in chymotrypsin, oxyanion hole tetrahedral intermediate stabilization, general acid-base catalysis, and covalent catalysis.",
            "readingTimeMin": 30,
            "keyTerms": [
              "Catalytic triad Ser-His-Asp",
              "Oxyanion hole stabilization",
              "Tetrahedral transition state",
              "Covalent acyl-enzyme intermediate",
              "Proximity and orientation effects"
            ]
          }
        ]
      },
      {
        "id": "biochem-u3",
        "unitNumber": 3,
        "title": "Bioenergetics & Central Carbohydrate Catabolism",
        "overview": "Gibbs free energy of ATP hydrolysis, 10-step Embden-Meyerhof-Parnas glycolysis, pyruvate dehydrogenase complex multienzyme architecture, and the Tricarboxylic Acid (TCA) cycle.",
        "chapters": [
          {
            "id": "biochem-ch4-glycolysis-energetics",
            "chapterNumber": 4,
            "title": "Glycolysis: 10 Enzymatic Steps, Stoichiometry & Phosphofructokinase Control",
            "shortSummary": "Preparatory vs payoff phase stoichiometry, hexokinase vs glucokinase, PFK-1 allosteric regulation by fructose-2,6-bisphosphate, substrate-level phosphorylation, and NADH recycling.",
            "readingTimeMin": 35,
            "keyTerms": [
              "Phosphofructokinase-1 (PFK-1)",
              "Fructose-2,6-bisphosphate",
              "Glyceraldehyde-3-phosphate dehydrogenase",
              "Substrate-level phosphorylation",
              "Warburg aerobic glycolysis"
            ]
          },
          {
            "id": "biochem-ch5-tca-cycle-pdh",
            "chapterNumber": 5,
            "title": "Pyruvate Dehydrogenase Multienzyme Complex & The TCA Cycle",
            "shortSummary": "E1, E2, E3 multienzyme architecture and 5 coenzymes (TPP, lipoamide, CoA, FAD, NAD+), citrate synthase stereospecificity, isocitrate dehydrogenase decarboxylation, and succinate thiokinase GTP generation.",
            "readingTimeMin": 34,
            "keyTerms": [
              "PDH E1-E2-E3 multienzyme assembly",
              "Lipoamide swinging arm",
              "Substrate channeling",
              "Isocitrate dehydrogenase regulation",
              "Anaplerotic pyruvate carboxylase"
            ]
          }
        ]
      },
      {
        "id": "biochem-u4",
        "unitNumber": 4,
        "title": "Oxidative Phosphorylation & Mitochondrial Bioenergetics",
        "overview": "Electron Transport Chain Complexes I, II, III, IV, Q-cycle mechanism, Mitchell chemiosmotic hypothesis, and FoF1-ATP synthase rotary catalysis.",
        "chapters": [
          {
            "id": "biochem-ch6-etc-atp-synthase",
            "chapterNumber": 6,
            "title": "Electron Transport Chain, Q-Cycle & FoF1-ATP Synthase Rotary Catalysis",
            "shortSummary": "Redox potentials of Complexes I-IV, Cytochrome c shuttling, Complex III Q-cycle proton pumping stoichiometry (4H+/2e-), and Boyer's binding-change rotary mechanism in FoF1-ATP synthase.",
            "readingTimeMin": 38,
            "keyTerms": [
              "NADH-Q oxidoreductase (Complex I)",
              "Q-cycle bifurcation",
              "Cytochrome c oxidase (Complex IV)",
              "Proton motive force (pmf)",
              "Boyer binding change rotary mechanism"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "genetics",
    "name": "Genetics",
    "category": "Core Molecular & Cellular",
    "icon": "🧬",
    "color": "#6366f1",
    "shortDescription": "Mendelian ratios, epistasis, Morgan linkage mapping, three-point testcrosses, chromosomal nondisjunction, Hardy-Weinberg equilibrium, and quantitative trait loci.",
    "overview": "Postgraduate Genetics covers classical, molecular, and population genetics. Focus areas include non-allelic gene interactions, recombination frequency mathematics, centimorgan mapping via three-point testcrosses, chromosomal inversions and translocations, aneuploidy syndromes, Hardy-Weinberg equilibrium with selection coefficients, and polygenic inheritance.",
    "recommendedTextbooks": [
      "Introduction to Genetic Analysis (Griffiths et al., 12th Ed., W. H. Freeman)",
      "Genetics: From Genes to Genomes (Hartwell et al., 7th Ed., McGraw-Hill)",
      "Principles of Genetics (Snustad & Simmons, 7th Ed., Wiley)"
    ],
    "linkedQuestionBankId": "genetics",
    "linkedTools": [
      {
        "name": "Question Bank",
        "nav": "question-bank",
        "icon": "book-open"
      },
      {
        "name": "Ask BioBuddy AI",
        "nav": "ask-ai",
        "icon": "bot"
      }
    ],
    "units": [
      {
        "id": "gen-u1",
        "unitNumber": 1,
        "title": "Mendelian Principles, Extensions & Gene Interactions",
        "overview": "Segregation and independent assortment, incomplete dominance, codominance, multiple alleles, lethal genes, and recessive/dominant epistatic gene interaction ratios.",
        "chapters": [
          {
            "id": "gen-ch1-epistasis-interactions",
            "chapterNumber": 1,
            "title": "Non-Allelic Gene Interactions: Epistasis, Complementation & Pleiotropy",
            "shortSummary": "Biochemical basis of modified dihybrid ratios: recessive epistasis (9:3:4), dominant epistasis (12:3:1), duplicate recessive epistasis (9:7), duplicate dominant (15:1), and genetic complementation groups.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Recessive epistasis (9:3:4)",
              "Duplicate genes (15:1)",
              "Complementation test",
              "Penetrance and expressivity",
              "Pleiotropy"
            ]
          }
        ]
      },
      {
        "id": "gen-u2",
        "unitNumber": 2,
        "title": "Linkage, Recombination & Genetic Mapping",
        "overview": "Thomas Hunt Morgan linkage experiments in Drosophila, coupling vs repulsion, crossing over cytological proof, two-point and three-point testcrosses, and interference.",
        "chapters": [
          {
            "id": "gen-ch2-linkage-mapping-three-point",
            "chapterNumber": 2,
            "title": "Linkage Analysis, Three-Point Testcross & Coefficient of Coincidence",
            "shortSummary": "Determining gene order, calculation of recombinant frequencies, double crossover detection, map distance in centimorgans (cM), coefficient of coincidence (C), and positive/negative interference.",
            "readingTimeMin": 35,
            "keyTerms": [
              "Recombination frequency",
              "Centimorgan (cM) map distance",
              "Three-point testcross mapping",
              "Coefficient of coincidence",
              "Genetic interference"
            ]
          }
        ]
      },
      {
        "id": "gen-u3",
        "unitNumber": 3,
        "title": "Chromosomal Aberrations & Human Cytogenetics",
        "overview": "Deletions, duplications, pericentric/paracentric inversions, Robertsonian and reciprocal translocations, aneuploidy mechanisms, and polyploidy.",
        "chapters": [
          {
            "id": "gen-ch3-chromosomal-mutations",
            "chapterNumber": 3,
            "title": "Structural & Numerical Chromosomal Aberrations: Inversions, Translocations & Aneuploidy",
            "shortSummary": "Inversion loops during meiosis, dicentric bridge and acentric fragment formation, Philadelphia chromosome t(9;22) BCR-ABL oncogene, meiotic nondisjunction, and trisomy 21.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Paracentric vs pericentric inversion",
              "Dicentric bridge and acentric fragment",
              "Reciprocal translocation t(9;22)",
              "Meiotic nondisjunction",
              "Robertsonian translocation"
            ]
          }
        ]
      },
      {
        "id": "gen-u4",
        "unitNumber": 4,
        "title": "Population Genetics & Quantitative Inheritance",
        "overview": "Hardy-Weinberg equilibrium assumptions and mathematical derivation, genetic drift, bottleneck effect, founder effect, natural selection coefficients, and QTL mapping.",
        "chapters": [
          {
            "id": "gen-ch4-hardy-weinberg-drift",
            "chapterNumber": 4,
            "title": "Hardy-Weinberg Law, Selection Pressures & Sewall Wright Genetic Drift",
            "shortSummary": "Derivation of p^2 + 2pq + q^2 = 1, chi-square goodness of fit testing, fitness (w) and selection coefficient (s), fixation index (Fst), and random genetic drift in finite populations.",
            "readingTimeMin": 34,
            "keyTerms": [
              "Hardy-Weinberg equilibrium",
              "Selection coefficient (s = 1 - w)",
              "Heterozygote advantage",
              "Wright-Fisher genetic drift",
              "Fixation index (Fst)"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "genetic-engineering",
    "name": "Genetic Engineering and Recombinant DNA Technology",
    "category": "Applied & Industrial",
    "icon": "✂️",
    "color": "#7c3aed",
    "shortDescription": "Type II restriction endonucleases, star activity, cloning vectors, pUC19 blue-white screening, Gibson assembly, CRISPR-Cas9, and recombinant protein overexpression.",
    "overview": "This curriculum covers the molecular toolset and strategies of recombinant DNA technology. Modules include restriction endonuclease cleavage kinetics, DNA ligase thermodynamics, plasmid/phagemid/BAC vectors, alpha-complementation screening, cDNA and genomic library design, heterologous expression in E. coli, Pichia pastoris, and mammalian systems, and targeted genome engineering using CRISPR-Cas9 ribonucleoproteins.",
    "recommendedTextbooks": [
      "Principles of Gene Manipulation and Genomics (Primrose & Twyman, 7th Ed., Blackwell)",
      "Molecular Biotechnology: Principles and Applications of Recombinant DNA (Glick & Patten, 6th Ed., ASM Press)",
      "Recombinant DNA: Genes and Genomes - A Short Course (Watson et al., 3rd Ed., W. H. Freeman)"
    ],
    "linkedQuestionBankId": "genetic-engineering",
    "linkedTools": [
      {
        "name": "Sequence Lab",
        "nav": "sequence-lab",
        "icon": "dna"
      },
      {
        "name": "Bioinformatics Hub",
        "nav": "bioinformatics",
        "icon": "git-branch"
      }
    ],
    "units": [
      {
        "id": "ge-u1",
        "unitNumber": 1,
        "title": "Molecular Tool Enzymes & Cleavage Thermodynamics",
        "overview": "Type II restriction endonucleases, blunt vs sticky ends, star activity mitigation, DNA polymerases, T4 DNA ligase, alkaline phosphatases, and polynucleotide kinase.",
        "chapters": [
          {
            "id": "ge-ch1-restriction-enzymes-ligase",
            "chapterNumber": 1,
            "title": "Type II Restriction Enzymes, Star Activity & DNA Ligase Mechanics",
            "shortSummary": "Palindromic recognition sequences, isoschizomers and neoschizomers, star activity causes (glycerol, high pH, Mn2+), T4 DNA ligase ATP-dependent adenylation, and blunt vs cohesive end ligation kinetics.",
            "readingTimeMin": 34,
            "keyTerms": [
              "Type II restriction endonuclease",
              "Isoschizomer and neoschizomer",
              "Star activity mitigation",
              "T4 DNA ligase Lys-AMP intermediate",
              "Calf intestinal phosphatase (CIP)"
            ]
          }
        ]
      },
      {
        "id": "ge-u2",
        "unitNumber": 2,
        "title": "Cloning & Expression Vector Architecture",
        "overview": "High-copy plasmids (pUC19), pET T7 expression systems, bacteriophage lambda vectors, cosmids, BACs, YACs, and yeast expression systems.",
        "chapters": [
          {
            "id": "ge-ch2-cloning-vectors-expression",
            "chapterNumber": 2,
            "title": "Plasmid Vectors, pUC19 Blue-White Selection & pET Expression Systems",
            "shortSummary": "Origin of replication (pMB1, ColE1), multiple cloning sites (MCS), lacZ-alpha complementation mechanism using X-gal and IPTG, and T7 RNA polymerase pET system inducible by IPTG in BL21(DE3).",
            "readingTimeMin": 35,
            "keyTerms": [
              "ColE1 copy number control",
              "lacZ-alpha complementation",
              "X-gal and IPTG chromogenic selection",
              "pET T7 expression BL21(DE3)",
              "His-tag and immobilized metal affinity chromatography (IMAC)"
            ]
          }
        ]
      },
      {
        "id": "ge-u3",
        "unitNumber": 3,
        "title": "Genomic & cDNA Libraries, Screening & Modern Assembly",
        "overview": "Reverse transcriptase, oligo-dT priming, cDNA library construction, colony hybridization screening, Gateway recombination cloning, and Gibson assembly.",
        "chapters": [
          {
            "id": "ge-ch3-libraries-gibson-assembly",
            "chapterNumber": 3,
            "title": "cDNA Library Construction, Gateway Cloning & Isothermal Gibson Assembly",
            "shortSummary": "First and second strand cDNA synthesis, linkers and adaptors, Gateway attB/attP site-specific recombination (BP and LR reactions), and 3-enzyme Gibson isothermal assembly (5' exonuclease, polymerase, ligase).",
            "readingTimeMin": 34,
            "keyTerms": [
              "Reverse transcriptase cDNA synthesis",
              "Oligo-dT priming and RNase H",
              "Gateway att recombination",
              "Gibson isothermal assembly",
              "Colony hybridization screening"
            ]
          }
        ]
      },
      {
        "id": "ge-u4",
        "unitNumber": 4,
        "title": "Genome Editing & CRISPR-Cas Systems",
        "overview": "Zinc finger nucleases (ZFNs), TALENs, Streptococcus pyogenes Cas9 architecture, sgRNA design, PAM sequence constraints, and off-target cleavage mitigation.",
        "chapters": [
          {
            "id": "ge-ch4-crispr-cas9-mechanisms",
            "chapterNumber": 4,
            "title": "CRISPR-Cas9: SpCas9 Architecture, sgRNA Design & Base/Prime Editing",
            "shortSummary": "SpCas9 structural lobes (REC and NUC), RuvC and HNH catalytic nuclease domains, 5'-NGG-3' PAM recognition, NHEJ-mediated indels vs HDR knock-ins, and dCas9 cytidine/adenine base editing without DSBs.",
            "readingTimeMin": 38,
            "keyTerms": [
              "SpCas9 REC and NUC lobes",
              "RuvC and HNH nuclease cuts",
              "Protospacer adjacent motif (PAM NGG)",
              "Single guide RNA (sgRNA)",
              "Base editing & prime editing (PE2)"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "immunology",
    "name": "Immunology",
    "category": "Medical & Healthcare",
    "icon": "🛡️",
    "color": "#e11d48",
    "shortDescription": "Innate pathogen recognition (TLRs), classical/alternative complement, antibody domain architecture, V(D)J recombination, MHC restriction, and CAR-T immunotherapy.",
    "overview": "Immunology examines the cellular and molecular mechanisms of host defense against pathogens and abnormal self-cells. Topics include toll-like receptors and DAMP/PAMP sensing, the three complement pathways, immunoglobulin heavy/light chain folds, RAG1/2 V(D)J somatic recombination, MHC Class I vs Class II processing pipelines, TCR signaling cascades, germinal center affinity maturation, and checkpoint inhibitor monoclonal antibody therapeutics.",
    "recommendedTextbooks": [
      "Janeway's Immunobiology (Murphy & Weaver, 9th Ed., Garland Science)",
      "Cellular and Molecular Immunology (Abbas, Lichtman & Pillai, 10th Ed., Elsevier)",
      "Kuby Immunology (Punt, Stranford, Jones & Owen, 8th Ed., W. H. Freeman)"
    ],
    "linkedQuestionBankId": "immunology",
    "linkedTools": [
      {
        "name": "Diagram Library",
        "nav": "diagrams",
        "icon": "layers"
      },
      {
        "name": "Ask BioBuddy AI",
        "nav": "ask-ai",
        "icon": "bot"
      }
    ],
    "units": [
      {
        "id": "imm-u1",
        "unitNumber": 1,
        "title": "Innate Immunity, Pattern Recognition & The Complement System",
        "overview": "PAMPs and DAMPs, Toll-Like Receptors (TLR signaling via MyD88/TRIF), NOD-like receptors and inflammasomes, and Classical, Lectin, and Alternative complement activation.",
        "chapters": [
          {
            "id": "imm-ch1-tlr-complement-cascade",
            "chapterNumber": 1,
            "title": "Pattern Recognition Receptors (TLRs) & The Three Complement Cascades",
            "shortSummary": "TLR4-MD2 LPS recognition, MyD88-dependent NF-kappaB activation, Classical pathway (C1qrs, C4b2a C3 convertase), Alternative pathway (C3bBb properdin loop), and C5b-9 Membrane Attack Complex (MAC) pore assembly.",
            "readingTimeMin": 35,
            "keyTerms": [
              "Toll-like receptor 4 (TLR4)",
              "MyD88 and TRIF cascades",
              "C3 convertase complexes",
              "Membrane attack complex (MAC C5b-9)",
              "Opsonization and anaphylatoxins C3a/C5a"
            ]
          }
        ]
      },
      {
        "id": "imm-u2",
        "unitNumber": 2,
        "title": "Antibody Structure, Somatic Recombination & Diversity",
        "overview": "Immunoglobulin superfamily domain folds, Fab and Fc fragments, isotypes (IgG, IgM, IgA, IgE, IgD), RAG1/RAG2 V(D)J recombination, and AID-mediated somatic hypermutation.",
        "chapters": [
          {
            "id": "imm-ch2-antibody-structure-vdj",
            "chapterNumber": 2,
            "title": "Immunoglobulin Domain Architecture & RAG1/2 V(D)J Recombination",
            "shortSummary": "Variable and constant domain beta-sandwich folds, complementarity-determining regions (CDR1, CDR2, CDR3), recombination signal sequences (12/23 rule), RAG1/RAG2 hairpin cleavage, and TdT N-nucleotide addition.",
            "readingTimeMin": 36,
            "keyTerms": [
              "Complementarity-determining regions (CDRs)",
              "12/23 RSS spacer rule",
              "RAG1/RAG2 endonuclease",
              "Terminal deoxynucleotidyl transferase (TdT)",
              "Activation-induced cytidine deaminase (AID)"
            ]
          }
        ]
      },
      {
        "id": "imm-u3",
        "unitNumber": 3,
        "title": "MHC Architecture & Antigen Processing / Presentation",
        "overview": "MHC Class I (alpha chain + beta-2-microglobulin) vs MHC Class II (alpha/beta heterodimer), cytosolic proteasomal TAP pathway, and endocytic invariant chain (CLIP) pathway.",
        "chapters": [
          {
            "id": "imm-ch3-mhc-antigen-presentation",
            "chapterNumber": 3,
            "title": "MHC Restriction: Endogenous TAP Pathway vs Exogenous Invariant Chain Processing",
            "shortSummary": "MHC Class I closed peptide-binding groove (8-10 amino acids) loaded via TAP1/2 and tapasin in ER, and MHC Class II open groove (13-18 amino acids) loaded in MIIC endosomes following HLA-DM mediated CLIP exchange.",
            "readingTimeMin": 34,
            "keyTerms": [
              "MHC Class I beta-2 microglobulin",
              "TAP transporter and tapasin chaperone",
              "MHC Class II invariant chain (Ii)",
              "CLIP peptide and HLA-DM exchanger",
              "Cross-presentation in dendritic cells"
            ]
          }
        ]
      },
      {
        "id": "imm-u4",
        "unitNumber": 4,
        "title": "Immune Tolerance, Hypersensitivity & Immunotherapy",
        "overview": "Central and peripheral T-cell tolerance, Coombs and Gell Types I-IV hypersensitivity, autoimmune pathology, immune checkpoint blockade (anti-PD-1, anti-CTLA-4), and CAR-T cell engineering.",
        "chapters": [
          {
            "id": "imm-ch4-hypersensitivity-car-t",
            "chapterNumber": 4,
            "title": "Hypersensitivity Classification & CAR-T Cell Engineering in Oncology",
            "shortSummary": "Type I IgE-mast cell degranulation, Type II antibody-mediated cytotoxicity, Type III immune complex deposition, Type IV delayed-type T-cell hypersensitivity, and chimeric antigen receptor (CAR) scFv-CD28-CD3zeta T-cell design.",
            "readingTimeMin": 36,
            "keyTerms": [
              "Gell and Coombs Types I-IV",
              "IgE Fc-epsilon-RI receptor crosslinking",
              "Autoimmune regulator (AIRE)",
              "Chimeric antigen receptor (CAR) construct",
              "PD-1/PD-L1 checkpoint blockade"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "biotechnology-fundamentals",
    "name": "Biotechnology Fundamentals",
    "category": "Core Molecular & Cellular",
    "icon": "📐",
    "color": "#0f766e",
    "shortDescription": "Laboratory stoichiometry, buffer capacity, Henderson-Hasselbalch equations, Beer-Lambert spectrophotometry, centrifugation mathematics, and biosafety levels.",
    "overview": "This foundational course equips postgraduate scholars with analytical rigour and quantitative laboratory competencies. Modules cover solution stoichiometry, normality, molarity, Henderson-Hasselbalch buffer calculations, Beer-Lambert absorptivity calculations, differential vs density gradient centrifugation, biosafety levels (BSL-1 to BSL-4), GLP, and Indian/international patenting frameworks.",
    "recommendedTextbooks": [
      "Biochemical Calculations (Segel, 2nd Ed., Wiley)",
      "Laboratory Biosafety Manual (World Health Organization, 4th Ed.)",
      "Principles and Techniques of Biochemistry and Molecular Biology (Wilson & Walker, 8th Ed., Cambridge)"
    ],
    "linkedQuestionBankId": "biotechnology-fundamentals",
    "linkedTools": [
      {
        "name": "BioExcel",
        "nav": "bio-excel",
        "icon": "table-2"
      },
      {
        "name": "Lab Equipment",
        "nav": "equipment",
        "icon": "flask-conical"
      }
    ],
    "units": [
      {
        "id": "bf-u1",
        "unitNumber": 1,
        "title": "Quantitative Chemical Calculations & Buffer Systems",
        "overview": "Molarity, molality, normality, percentage solutions, dilution factor formulas (C1V1 = C2V2), buffer capacity (beta), and Henderson-Hasselbalch derivations.",
        "chapters": [
          {
            "id": "bf-ch1-buffers-calculations",
            "chapterNumber": 1,
            "title": "Solution Stoichiometry, Buffer Preparation & Henderson-Hasselbalch Equation",
            "shortSummary": "Exact calculations for Tris, phosphate, and acetate biological buffers, ionic strength calculation, temperature dependence of Tris pKa, and serial dilution mathematics for quantitative assays.",
            "readingTimeMin": 30,
            "keyTerms": [
              "Henderson-Hasselbalch equation",
              "Buffer capacity index (beta)",
              "Ionic strength of solutions",
              "Tris-HCl temperature coefficient",
              "Serial dilution C1V1 = C2V2"
            ]
          }
        ]
      },
      {
        "id": "bf-u2",
        "unitNumber": 2,
        "title": "Spectrophotometry, Photometry & Beer-Lambert Law",
        "overview": "Electromagnetic radiation absorption, molar absorptivity coefficient (epsilon), deviations from Beer-Lambert law, protein quantification (A280, Bradford, BCA, Lowry).",
        "chapters": [
          {
            "id": "bf-ch2-beer-lambert-spectrophotometry",
            "chapterNumber": 2,
            "title": "Beer-Lambert Law: Derivation, Absorptivity & Protein Quantification Assays",
            "shortSummary": "Derivation of A = epsilon * c * l, absorbance vs transmittance, chemical and instrumental limitations, Coomassie G-250 dye shift in Bradford assay, and bicinchoninic acid (BCA) Cu+ coordination chemistry.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Beer-Lambert Law derivation",
              "Molar extinction coefficient (epsilon)",
              "Bradford Coomassie G-250 595nm shift",
              "BCA assay Cu+ chelation",
              "A260/A280 nucleic acid purity ratio"
            ]
          }
        ]
      },
      {
        "id": "bf-u3",
        "unitNumber": 3,
        "title": "Centrifugation Principles & Sedimentation Mechanics",
        "overview": "Relative Centrifugal Force (RCF / g-force) derivation, sedimentation coefficient (Svedberg unit), differential pelleting, and isopycnic cesium chloride density gradient centrifugation.",
        "chapters": [
          {
            "id": "bf-ch3-centrifugation-mechanics",
            "chapterNumber": 3,
            "title": "Centrifugation: RCF Mathematics, Svedberg Units & Density Gradients",
            "shortSummary": "Derivation of RCF = 1.118 * 10^-5 * r * (RPM)^2, Svedberg sedimentation equation, clearing factor (k-factor), differential fractionation of subcellular organelles, and sucrose rate-zonal vs CsCl isopycnic separation.",
            "readingTimeMin": 30,
            "keyTerms": [
              "Relative Centrifugal Force (RCF)",
              "Svedberg sedimentation coefficient (S)",
              "Rotor k-factor clearance",
              "Isopycnic density gradient",
              "Subcellular fractionation protocol"
            ]
          }
        ]
      },
      {
        "id": "bf-u4",
        "unitNumber": 4,
        "title": "Biosafety, Bioethics & Quality Systems (GLP/GMP)",
        "overview": "WHO Risk Groups 1-4, Biosafety Containment Levels BSL-1 to BSL-4, HEPA laminar airflow, institutional biosafety committees (IBSC/RCGM), and GLP documentation.",
        "chapters": [
          {
            "id": "bf-ch4-biosafety-levels-ethics",
            "chapterNumber": 4,
            "title": "Biosafety Levels (BSL-1 to BSL-4), Bioethics & Regulatory Frameworks",
            "shortSummary": "Engineering controls and personal protective equipment for BSL-1 through BSL-4, Class I/II/III biosafety cabinets, recombinant DNA guidelines (RCGM in India), and ethical considerations of human gene editing.",
            "readingTimeMin": 28,
            "keyTerms": [
              "Biosafety containment levels BSL 1-4",
              "Class II Type A2/B2 biosafety cabinet",
              "HEPA filtration efficiency (99.97%)",
              "IBSC and RCGM regulatory approval",
              "Good Laboratory Practice (GLP) standards"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "plant-biotechnology",
    "name": "Plant Biotechnology (PBT)",
    "category": "Agricultural & Environmental",
    "icon": "🌱",
    "color": "#16a34a",
    "shortDescription": "Plant tissue culture, cellular totipotency, somatic embryogenesis, Agrobacterium T-DNA transfer mechanism, binary vectors, Bt cotton, and Golden Rice engineering.",
    "overview": "Plant Biotechnology explores the in vitro culture, genetic manipulation, and molecular breeding of plants for enhanced crop yield, biotic/abiotic stress resilience, and secondary metabolite production. Core topics include Murashige & Skoog (MS) media hormones, auxin-cytokinin organogenesis switches, Agrobacterium tumefaciens vir gene cascades, particle bombardment, transgenic crops, and CRISPR plant genome editing.",
    "recommendedTextbooks": [
      "Plant Biotechnology: The Genetic Manipulation of Plants (Slater, Scott & Fowler, 2nd Ed., Oxford)",
      "Introduction to Plant Tissue Culture (Razdan, 3rd Ed., Science Publishers)",
      "Plant Breeding and Biotechnology (Gaur et al., Springer)"
    ],
    "linkedQuestionBankId": "plant-biotechnology",
    "linkedTools": [
      {
        "name": "Diagram Library",
        "nav": "diagrams",
        "icon": "layers"
      },
      {
        "name": "Question Bank",
        "nav": "question-bank",
        "icon": "book-open"
      }
    ],
    "units": [
      {
        "id": "pbt-u1",
        "unitNumber": 1,
        "title": "Plant Tissue Culture Fundamentals & Organogenesis",
        "overview": "Gottlieb Haberlandt's cellular totipotency concept, MS media composition, auxin:cytokinin ratio hormonal control of shoot vs root induction, and haploid anther culture.",
        "chapters": [
          {
            "id": "pbt-ch1-tissue-culture-organogenesis",
            "chapterNumber": 1,
            "title": "Cellular Totipotency, Auxin-Cytokinin Ratio & Micropropagation Stages",
            "shortSummary": "Murashige and Skoog (MS) macro/micronutrient formulation, Skoog and Miller hormonal ratio model (high auxin -> roots; high cytokinin -> shoots; balanced -> callus), and 5-stage micropropagation.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Cellular totipotency",
              "Murashige & Skoog (MS) salts",
              "Auxin:cytokinin organogenic ratio",
              "Callus induction and dedifferentiation",
              "Clonal micropropagation stages"
            ]
          }
        ]
      },
      {
        "id": "pbt-u2",
        "unitNumber": 2,
        "title": "Agrobacterium Tumefaciens Biology & T-DNA Transfer",
        "overview": "Ti plasmid architecture (T-DNA, vir region, opine catabolism), phenolic signal perception (acetosyringone by VirA/VirG), VirD1/D2 nicking, and T-complex nuclear import in plant cells.",
        "chapters": [
          {
            "id": "pbt-ch2-agrobacterium-t-dna-transfer",
            "chapterNumber": 2,
            "title": "Agrobacterium-Mediated Transformation: vir Regulon & T-DNA Integration",
            "shortSummary": "Ti-plasmid 25-bp left/right border repeats, VirA histidine kinase autophosphorylation, VirG response regulator, VirD2 pilot protein covalent attachment, VirB/VirD4 Type IV secretion system, and binary vector systems.",
            "readingTimeMin": 36,
            "keyTerms": [
              "Ti plasmid vir regulon",
              "Acetosyringone phenolic induction",
              "VirD2 single-strand pilot nuclease",
              "Type IV secretion system (VirB)",
              "Binary vector system (pBIN19/pCAMBIA)"
            ]
          }
        ]
      },
      {
        "id": "pbt-u3",
        "unitNumber": 3,
        "title": "Transgenic Crops: Case Studies & Molecular Breeding",
        "overview": "Bacillus thuringiensis Cry delta-endotoxin crystal mechanism in Bt cotton, glyphosate resistance EPSP synthase (Roundup Ready), Golden Rice beta-carotene pathway engineering, and marker-assisted selection (MAS).",
        "chapters": [
          {
            "id": "pbt-ch3-transgenic-crops-bt-golden-rice",
            "chapterNumber": 3,
            "title": "Commercial Transgenics: Bt Endotoxins, Herbicide Tolerance & Golden Rice Pathway",
            "shortSummary": "Cry1Ac protoxin solubilization at alkaline insect midgut pH and pore formation in brush border membranes, CP4 EPSPS glyphosate insensitivity, and daffodil phytoene synthase (psy) / crtI carotenoid pathway in Golden Rice 2.",
            "readingTimeMin": 35,
            "keyTerms": [
              "Bacillus thuringiensis Cry1Ac toxin",
              "Brush border membrane pore lysis",
              "CP4 EPSPS glyphosate resistance",
              "Golden Rice beta-carotene pathway (psy/crtI)",
              "Marker-assisted selection (MAS)"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "animal-biotechnology",
    "name": "Animal Biotechnology",
    "category": "Medical & Healthcare",
    "icon": "🐾",
    "color": "#ea580c",
    "shortDescription": "Primary cell culture, serum-free media, hybridoma monoclonal antibody technology, HAT selection, iPSCs, somatic cell nuclear transfer cloning, and bioreactor scale-up.",
    "overview": "Animal Biotechnology focuses on mammalian cell culture, stem cell biology, genetic engineering of livestock, and transgenic animal bioreactors. Core modules include primary explant culture, Hayflick limit and telomerase immortalization, HAT selection chemistry in Kohler-Milstein hybridoma generation, induced pluripotent stem cells (Yamanaka factors), Somatic Cell Nuclear Transfer (SCNT), and recombinant therapeutic protein production in CHO cells.",
    "recommendedTextbooks": [
      "Culture of Animal Cells: A Manual of Basic Technique and Specialized Applications (Freshney, 8th Ed., Wiley)",
      "Animal Cell Culture: Essential Methods (Davis, Wiley-Blackwell)",
      "Animal Biotechnology: Models in Discovery and Translation (Verma & Singh, Academic Press)"
    ],
    "linkedQuestionBankId": "animal-biotechnology",
    "linkedTools": [
      {
        "name": "Lab Equipment",
        "nav": "equipment",
        "icon": "flask-conical"
      },
      {
        "name": "Diagram Library",
        "nav": "diagrams",
        "icon": "layers"
      }
    ],
    "units": [
      {
        "id": "ab-u1",
        "unitNumber": 1,
        "title": "Mammalian Cell Culture Fundamentals & Media Formulation",
        "overview": "Primary cultures vs continuous cell lines, contact inhibition, Hayflick limit, DMEM/RPMI-1640 media, fetal bovine serum (FBS) role, CO2 incubator buffering, and cryopreservation with DMSO.",
        "chapters": [
          {
            "id": "ab-ch1-mammalian-cell-culture",
            "chapterNumber": 1,
            "title": "Mammalian Cell Culture: Media Chemistry, Bicarbonate Buffering & Cryopreservation",
            "shortSummary": "DMEM nutrient components, sodium bicarbonate-CO2 buffering equilibrium, serum-free defined media formulations, DMSO vitrification freezing curves (-1°C/min), and liquid nitrogen (-196°C) storage.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Primary culture vs established cell line",
              "Hayflick limit and SV40 T-antigen immortalization",
              "Bicarbonate/CO2 pH buffer system",
              "DMSO cryoprotective agent",
              "CHO (Chinese Hamster Ovary) host cells"
            ]
          }
        ]
      },
      {
        "id": "ab-u2",
        "unitNumber": 2,
        "title": "Hybridoma Technology & Monoclonal Antibody Production",
        "overview": "Kohler and Milstein technique, spleen B-cell and myeloma fusion using PEG, Hypoxanthine-Aminopterin-Thymidine (HAT) metabolic selection, and limiting dilution cloning.",
        "chapters": [
          {
            "id": "ab-ch2-hybridoma-hat-selection",
            "chapterNumber": 2,
            "title": "Hybridoma Technology: PEG Fusion, HAT Salvage Pathway Selection & mAb Purification",
            "shortSummary": "De novo nucleotide synthesis blockade by aminopterin, HGPRT and thymidine kinase (TK) salvage pathway enzyme genetics in myeloma cells, PEG cell membrane fusion, ELISA screening, and protein A/G affinity purification.",
            "readingTimeMin": 35,
            "keyTerms": [
              "Kohler & Milstein hybridoma principle",
              "Polyethylene glycol (PEG) fusogen",
              "HAT medium metabolic selection",
              "HGPRT salvage pathway deficiency",
              "Protein A affinity chromatography"
            ]
          }
        ]
      },
      {
        "id": "ab-u3",
        "unitNumber": 3,
        "title": "Stem Cells & Somatic Cell Nuclear Transfer (SCNT)",
        "overview": "Embryonic stem cells, Yamanaka pluripotency factors (Oct4, Sox2, Klf4, c-Myc), adult mesenchymal stem cells, enucleation techniques, Dolly the sheep SCNT, and ethical cloning boundaries.",
        "chapters": [
          {
            "id": "ab-ch3-stem-cells-scnt-cloning",
            "chapterNumber": 3,
            "title": "Pluripotent Stem Cells (iPSCs), Reprogramming Factors & SCNT Cloning",
            "shortSummary": "Pluripotency gene regulatory networks, retroviral/episomal induction of iPSCs, teratoma formation assays, oocyte metaphase II enucleation, electrofusion, epigenetic reprogramming barriers, and Dolly the sheep methodology.",
            "readingTimeMin": 35,
            "keyTerms": [
              "Induced pluripotent stem cells (iPSCs)",
              "Yamanaka factors (OSKM)",
              "Teratoma formation assay",
              "Metaphase II oocyte enucleation",
              "Somatic cell nuclear transfer (SCNT)"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "medical-biotechnology",
    "name": "Medical Biotechnology",
    "category": "Medical & Healthcare",
    "icon": "💉",
    "color": "#dc2626",
    "shortDescription": "Molecular diagnostics, TaqMan qPCR, ELISA, cancer oncogenes, viral gene therapy vectors (AAV, Lentivirus), CAR-T cell engineering, and mRNA vaccine platforms.",
    "overview": "Medical Biotechnology harnesses molecular biology, genetics, and cell engineering to diagnose, prevent, and treat human diseases. Core modules include real-time PCR diagnostic assays, antibody-based ELISA assays, oncogene/tumor-suppressor genetics (TP53, RB1), adeno-associated virus (AAV) and lentiviral gene therapy vectors, ex vivo gene editing, and mRNA-LNP vaccine nanotechnology.",
    "recommendedTextbooks": [
      "Molecular Diagnostics: Fundamentals, Methods, and Clinical Applications (Buckingham, 3rd Ed., F. A. Davis)",
      "Medical Biotechnology (Pratibha Nallari & V. Venugopal Rao, Oxford University Press)",
      "Cancer Biology (Weinberg, The Biology of Cancer, 2nd Ed., Garland Science)"
    ],
    "linkedQuestionBankId": "medical-biotechnology",
    "linkedTools": [
      {
        "name": "Ask BioBuddy AI",
        "nav": "ask-ai",
        "icon": "bot"
      },
      {
        "name": "Diagram Library",
        "nav": "diagrams",
        "icon": "layers"
      }
    ],
    "units": [
      {
        "id": "med-u1",
        "unitNumber": 1,
        "title": "Molecular Diagnostics & Clinical Assays",
        "overview": "Qualitative vs quantitative PCR diagnostics, TaqMan fluorogenic 5'-nuclease probes, SYBR Green melting curves, ELISA direct/indirect/sandwich, and lateral flow rapid strips.",
        "chapters": [
          {
            "id": "med-ch1-molecular-diagnostics-pcr-elisa",
            "chapterNumber": 1,
            "title": "TaqMan Real-Time qPCR Diagnostics & Sandwich ELISA Platforms",
            "shortSummary": "TaqMan probe 5'-fluorophore and 3'-quencher FRET mechanism, cycle threshold (Ct) quantification, sandwich ELISA capture and detection antibody kinetics, and COVID-19 RT-qPCR / antigen testing case studies.",
            "readingTimeMin": 34,
            "keyTerms": [
              "TaqMan 5'-nuclease FRET probe",
              "Cycle threshold (Ct value)",
              "Sandwich ELISA format",
              "Horse radish peroxidase (HRP) substrate",
              "Lateral flow immunochromatography"
            ]
          }
        ]
      },
      {
        "id": "med-u2",
        "unitNumber": 2,
        "title": "Cancer Molecular Biology, Biomarkers & Targeted Therapies",
        "overview": "Proto-oncogene activation (RAS, MYC, HER2), two-hit hypothesis of tumor suppressors (TP53, RB1, BRCA1/2), liquid biopsy ctDNA, and kinase inhibitor drugs (Imatinib).",
        "chapters": [
          {
            "id": "med-ch2-cancer-genetics-therapies",
            "chapterNumber": 2,
            "title": "Cancer Molecular Genetics: Oncogenic Kinases, p53 Pathway & Targeted Biologics",
            "shortSummary": "Knudson's two-hit kinetics, p53 MDM2 ubiquitin degradation and DNA damage response, BCR-ABL ATP-binding pocket inhibition by Imatinib (Gleevec), and Trastuzumab (Herceptin) HER2 receptor blockade.",
            "readingTimeMin": 36,
            "keyTerms": [
              "Knudson two-hit hypothesis",
              "p53-MDM2 regulatory loop",
              "BCR-ABL fusion kinase",
              "Imatinib (Gleevec) kinase inhibitor",
              "Circulating tumor DNA (ctDNA) liquid biopsy"
            ]
          }
        ]
      },
      {
        "id": "med-u3",
        "unitNumber": 3,
        "title": "Gene Therapy Vectors & mRNA Vaccine Platforms",
        "overview": "Recombinant Adeno-Associated Virus (rAAV) serotypes and inverted terminal repeats (ITRs), VSV-G pseudotyped Lentiviral vectors, Lipid Nanoparticle (LNP) mRNA formulation, and pseudouridine immune evasion.",
        "chapters": [
          {
            "id": "med-ch3-gene-therapy-mrna-vaccines",
            "chapterNumber": 3,
            "title": "Viral Gene Delivery (AAV & Lentivirus) & mRNA-LNP Nanotechnology",
            "shortSummary": "Triple-transfection packaging of rAAV, stable lentiviral integration, N1-methylpseudouridine incorporation into in vitro transcribed mRNA, ionizable lipid LNP endosomal escape, and Luxturna/Zolgensma clinical precedents.",
            "readingTimeMin": 38,
            "keyTerms": [
              "Recombinant AAV (rAAV) ITRs",
              "Lentiviral packaging vectors",
              "N1-methylpseudouridine mRNA modification",
              "Ionizable lipid nanoparticle (LNP)",
              "Endosomal escape mechanism"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "industrial-biotechnology",
    "name": "Industrial Biotechnology (IBT)",
    "category": "Applied & Industrial",
    "icon": "🏭",
    "color": "#b45309",
    "shortDescription": "Industrial microorganisms, media formulation, Del factor sterilization kinetics, batch/fed-batch fermentation, enzyme immobilization, and downstream chromatography.",
    "overview": "Industrial Biotechnology (White Biotechnology) covers the biomanufacturing of enzymes, biochemicals, antibiotics, biofuels, and primary/secondary metabolites at commercial scale. Key topics include classical and rational strain improvement, continuous and fed-batch bioreactors, thermal sterilization kinetics (Del factor), oxygen mass transfer coefficient (kLa), enzyme immobilization on solid supports, and chromatographic downstream purification.",
    "recommendedTextbooks": [
      "Bioprocess Engineering Principles (Doran, 2nd Ed., Academic Press)",
      "Industrial Microbiology (Casida, New Age International)",
      "Principles of Fermentation Technology (Stanbury, Whitaker & Hall, 3rd Ed., Butterworth-Heinemann)"
    ],
    "linkedQuestionBankId": "industrial-biotechnology",
    "linkedTools": [
      {
        "name": "Lab Equipment",
        "nav": "equipment",
        "icon": "flask-conical"
      },
      {
        "name": "BioExcel",
        "nav": "bio-excel",
        "icon": "table-2"
      }
    ],
    "units": [
      {
        "id": "ibt-u1",
        "unitNumber": 1,
        "title": "Industrial Microorganisms & Strain Improvement",
        "overview": "Isolation of industrial strains, enrichment cultures, UV/chemical mutagenesis, rational selection of feedback-resistant mutants, protoplast fusion, and metabolic engineering.",
        "chapters": [
          {
            "id": "ibt-ch1-strain-improvement",
            "chapterNumber": 1,
            "title": "Strain Selection, Mutagenesis & Metabolic Pathway Deregulation",
            "shortSummary": "Primary and secondary screening methods, auxotrophic mutant isolation for amino acid overproduction (e.g., Corynebacterium glutamicum lysine), deregulation of feedback inhibition, and high-throughput microtiter screening.",
            "readingTimeMin": 30,
            "keyTerms": [
              "Auxotrophic mutant selection",
              "Feedback inhibition deregulation",
              "Corynebacterium glutamicum lysine synthesis",
              "Secondary screening assays",
              "Protoplast fusion"
            ]
          }
        ]
      },
      {
        "id": "ibt-u2",
        "unitNumber": 2,
        "title": "Fermentation Media, Thermal Sterilization & Kinetics",
        "overview": "Carbon and nitrogen sources (molasses, corn steep liquor), antifoams, Arrhenius thermal death kinetics, Del factor (nabla) calculation, and continuous steam injection sterilization.",
        "chapters": [
          {
            "id": "ibt-ch2-media-sterilization-kinetics",
            "chapterNumber": 2,
            "title": "Fermentation Media Design & Thermal Death Del Factor (Nabla) Kinetics",
            "shortSummary": "Mathematical derivation of Del factor (\\nabla = \\ln(N_0/N_t) = \\int k dt), Arrhenius activation energy for spore destruction vs nutrient degradation, batch vs continuous holding tubes, and air filtration depth filters.",
            "readingTimeMin": 34,
            "keyTerms": [
              "Del factor (nabla) derivation",
              "Arrhenius thermal inactivation kinetics",
              "Bacillus stearothermophilus spores",
              "Continuous thermal sterilization",
              "Corn steep liquor & molasses media"
            ]
          }
        ]
      },
      {
        "id": "ibt-u3",
        "unitNumber": 3,
        "title": "Industrial Enzymes, Immobilization & Biocatalysis",
        "overview": "Production of bacterial alpha-amylases, proteases, lipases, enzyme immobilization techniques (adsorption, covalent bonding, entrapment, cross-linking CLEAs), and packed-bed biocatalytic reactors.",
        "chapters": [
          {
            "id": "ibt-ch3-enzyme-immobilization",
            "chapterNumber": 3,
            "title": "Enzyme Immobilization Techniques, CLEAs & Industrial Biocatalysis",
            "shortSummary": "Glutaraldehyde covalent coupling, calcium alginate gel entrapment, Cross-Linked Enzyme Aggregates (CLEAs), effectiveness factor (eta) under internal/external mass transfer limitation, and high-fructose corn syrup glucose isomerase reactors.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Cross-linked enzyme aggregates (CLEAs)",
              "Calcium alginate matrix entrapment",
              "Effectiveness factor (eta)",
              "Thiele modulus mass transfer",
              "Glucose isomerase industrial reactor"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "environmental-biotechnology",
    "name": "Environmental Biotechnology",
    "category": "Agricultural & Environmental",
    "icon": "🌍",
    "color": "#047857",
    "shortDescription": "Activated sludge wastewater treatment, BOD/COD calculations, anaerobic digestion, petroleum bioremediation, phytoremediation hyperaccumulators, and bioleaching.",
    "overview": "Environmental Biotechnology applies biological processes to remediate pollution, treat municipal and industrial effluents, recover metals, and monitor environmental hazards. Core topics include aerobic activated sludge kinetics, Biochemical Oxygen Demand (BOD) and Chemical Oxygen Demand (COD) calculations, anaerobic methanogenesis in UASB reactors, microbial biodegradation of xenobiotics, phytoremediation hyperaccumulators, and Thiobacillus biomining.",
    "recommendedTextbooks": [
      "Environmental Biotechnology: Principles and Applications (Rittmann & McCarty, 2nd Ed., McGraw-Hill)",
      "Wastewater Engineering: Treatment and Resource Recovery (Metcalf & Eddy, 5th Ed., McGraw-Hill)",
      "Bioremediation: Principles and Applications (Crawford & Crawford, Cambridge University Press)"
    ],
    "linkedQuestionBankId": "environmental-biotechnology",
    "linkedTools": [
      {
        "name": "BioExcel",
        "nav": "bio-excel",
        "icon": "table-2"
      },
      {
        "name": "Question Bank",
        "nav": "question-bank",
        "icon": "book-open"
      }
    ],
    "units": [
      {
        "id": "eb-u1",
        "unitNumber": 1,
        "title": "Wastewater Treatment Systems & Water Quality Engineering",
        "overview": "BOD5 and COD test mechanics, primary sedimentation, aerobic activated sludge process (ASP), trickling filters, and Upflow Anaerobic Sludge Blanket (UASB) reactors.",
        "chapters": [
          {
            "id": "eb-ch1-wastewater-treatment-bod-uasb",
            "chapterNumber": 1,
            "title": "Activated Sludge Kinetics, BOD/COD Calculations & Anaerobic UASB Digestion",
            "shortSummary": "Mathematical calculation of BOD5 ((BOD = (DO_0 - DO_5) \\times \\text{Dilution Factor})), food-to-microorganism (F/M) ratio, sludge retention time (SRT), four stages of anaerobic digestion (hydrolysis, acidogenesis, acetogenesis, methanogenesis), and UASB granules.",
            "readingTimeMin": 35,
            "keyTerms": [
              "Biochemical Oxygen Demand (BOD5)",
              "Chemical Oxygen Demand (COD)",
              "Food-to-microorganism (F/M) ratio",
              "Sludge volume index (SVI)",
              "UASB anaerobic methanogenesis"
            ]
          }
        ]
      },
      {
        "id": "eb-u2",
        "unitNumber": 2,
        "title": "Bioremediation & Xenobiotic Biodegradation",
        "overview": "In situ vs ex situ bioremediation (bioventing, biosparging, bioaugmentation), microbial degradation of polycyclic aromatic hydrocarbons (PAHs), and chlorinated solvent cometabolism.",
        "chapters": [
          {
            "id": "eb-ch2-bioremediation-xenobiotics",
            "chapterNumber": 2,
            "title": "Bioremediation Strategies, PAH Ring-Hydroxylating Dioxygenases & Biosurfactants",
            "shortSummary": "Biostimulation vs bioaugmentation, rhamnolipid and sophorolipid biosurfactant mobilization of hydrocarbons, Pseudomonas putida TOL and NAH plasmid pathways, and ring-cleaving catechol dioxygenase cascades.",
            "readingTimeMin": 32,
            "keyTerms": [
              "In situ biostimulation and bioaugmentation",
              "TOL plasmid meta-cleavage pathway",
              "Catechol 2,3-dioxygenase",
              "Pseudomonas rhamnolipids",
              "Dehalococcoides reductive dechlorination"
            ]
          }
        ]
      },
      {
        "id": "eb-u3",
        "unitNumber": 3,
        "title": "Phytoremediation & Bioleaching",
        "overview": "Phytoextraction, phytostabilization, phytovolatilization, metal hyperaccumulation mechanisms (metallothioneins, phytochelatins), and Acidithiobacillus ferrooxidans biomining.",
        "chapters": [
          {
            "id": "eb-ch3-phytoremediation-bioleaching",
            "chapterNumber": 3,
            "title": "Heavy Metal Hyperaccumulation, Phytochelatins & Microbial Bioleaching",
            "shortSummary": "Translocation factor and bioconcentration factor calculations, phytochelatin synthase glutathione polymerization, Acidithiobacillus ferrooxidans iron/sulfur oxidation chemistry in copper and gold heap leaching.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Phytoextraction hyperaccumulation",
              "Phytochelatins (gamma-Glu-Cys)n-Gly",
              "Acidithiobacillus ferrooxidans",
              "Bioleaching indirect ferric mechanism",
              "Bioconcentration factor (BCF)"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "pharmaceutical-biotechnology",
    "name": "Pharmaceutical Biotechnology",
    "category": "Medical & Healthcare",
    "icon": "💊",
    "color": "#be185d",
    "shortDescription": "Recombinant therapeutic proteins, monoclonal antibody formulation, pharmacokinetic clearance, glycosylation heterogeneity, cGMP validation, and stability testing.",
    "overview": "Pharmaceutical Biotechnology bridges molecular engineering and pharmacology to develop, formulate, and manufacture biopharmaceuticals. Focus areas include recombinant human insulin and erythropoietin production, monoclonal antibody formulation stability, aggregation mitigation, N-linked glycosylation critical quality attributes, pharmacokinetic two-compartment modeling, AUC calculations, and cGMP cleanroom regulatory compliance.",
    "recommendedTextbooks": [
      "Pharmaceutical Biotechnology: Fundamentals and Applications (Crommelin, Sindelar & Meibohm, 5th Ed., Springer)",
      "Biopharmaceuticals: Biochemistry and Biotechnology (Walsh, 2nd Ed., Wiley)",
      "Applied Biopharmaceutics & Pharmacokinetics (Shargel & Yu, 7th Ed., McGraw-Hill)"
    ],
    "linkedQuestionBankId": "pharmaceutical-biotechnology",
    "linkedTools": [
      {
        "name": "BioExcel",
        "nav": "bio-excel",
        "icon": "table-2"
      },
      {
        "name": "Ask BioBuddy AI",
        "nav": "ask-ai",
        "icon": "bot"
      }
    ],
    "units": [
      {
        "id": "pharm-u1",
        "unitNumber": 1,
        "title": "Recombinant Biopharmaceuticals & Therapeutic Proteins",
        "overview": "Recombinant human insulin dual-chain vs proinsulin manufacturing, human growth hormone (somatropin), erythropoietin (EPO) glycosylation, and clotting factor VIII.",
        "chapters": [
          {
            "id": "pharm-ch1-therapeutic-proteins-insulin",
            "chapterNumber": 1,
            "title": "Recombinant Insulin Manufacturing, EPO Glycosylation & Host Cell Platforms",
            "shortSummary": "Two-chain E. coli A-chain and B-chain chemical disulfide coupling vs single-chain proinsulin refolding, mammalian CHO cell expression for erythropoietin sialylation, and immunogenicity of non-human glycans (Neu5Gc).",
            "readingTimeMin": 34,
            "keyTerms": [
              "Proinsulin inclusion body refolding",
              "Disulfide bond formation (A7-B7, A20-B19, A6-A11)",
              "Erythropoietin tetra-antennary sialylation",
              "Host cell protein (HCP) clearance",
              "Immunogenicity of glycoforms"
            ]
          }
        ]
      },
      {
        "id": "pharm-u2",
        "unitNumber": 2,
        "title": "Pharmacokinetics & Pharmacodynamics of Biologics",
        "overview": "One-compartment vs two-compartment PK models, volume of distribution (Vd), clearance (Cl), elimination half-life (t1/2), Area Under the Curve (AUC), and target-mediated drug disposition (TMDD).",
        "chapters": [
          {
            "id": "pharm-ch2-pharmacokinetics-biologics",
            "chapterNumber": 2,
            "title": "Pharmacokinetic Modeling: Clearance, AUC Trapezoidal Rule & TMDD",
            "shortSummary": "Mathematical calculation of AUC via trapezoidal rule, clearance formula ((Cl = \\text{Dose}/AUC)), elimination half-life ((t_{1/2} = 0.693 \\times V_d / Cl)), neonatal Fc receptor (FcRn) IgG recycling, and non-linear target-mediated drug disposition.",
            "readingTimeMin": 36,
            "keyTerms": [
              "Area Under the Curve (AUC) trapezoidal rule",
              "Clearance and volume of distribution",
              "Neonatal Fc receptor (FcRn) salvage",
              "Target-mediated drug disposition (TMDD)",
              "PEGylation half-life extension"
            ]
          }
        ]
      },
      {
        "id": "pharm-u3",
        "unitNumber": 3,
        "title": "Formulation, Stability & cGMP Quality Systems",
        "overview": "Protein degradation pathways (deamidation, oxidation, aggregation), polysorbate surfactant stabilization, lyophilization freeze-drying cycle, and ICH Q6B / cGMP validation guidelines.",
        "chapters": [
          {
            "id": "pharm-ch3-formulation-stability-cgmp",
            "chapterNumber": 3,
            "title": "Monoclonal Antibody Formulation, Lyophilization & ICH Q6B Specifications",
            "shortSummary": "Subvisible particle aggregation prevention using polysorbate 20/80 and trehalose lyoprotectants, freeze-drying sublimation stages (primary vs secondary drying), and ICH Q6B analytical characterization of biologics.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Protein aggregation and deamidation",
              "Trehalose and sucrose lyoprotectants",
              "Lyophilization glass transition temperature (Tg')",
              "ICH Q6B critical quality attributes",
              "Current Good Manufacturing Practices (cGMP)"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "bioinformatics",
    "name": "Bioinformatics",
    "category": "Computational & Bioethics",
    "icon": "💻",
    "color": "#2563eb",
    "shortDescription": "Biological databases (NCBI, UniProt), Needleman-Wunsch & Smith-Waterman DP matrices, BLAST heuristic algorithm, E-value math, UPGMA phylogenetics, and molecular docking.",
    "overview": "Bioinformatics integrates computer science, mathematics, and molecular biology to manage, analyze, and interpret large-scale biological datasets. Core modules include biological database architecture, dynamic programming sequence alignment (Needleman-Wunsch, Smith-Waterman), heuristic database search algorithms (BLAST word matching and E-value derivations), molecular phylogenetics, and structure-based drug discovery via molecular docking.",
    "recommendedTextbooks": [
      "Bioinformatics and Functional Genomics (Pevsner, 3rd Ed., Wiley-Blackwell)",
      "Bioinformatics: Sequence and Genome Analysis (Mount, 2nd Ed., CSHL Press)",
      "Introduction to Bioinformatics (Lesk, 5th Ed., Oxford University Press)"
    ],
    "linkedQuestionBankId": "bioinformatics",
    "linkedTools": [
      {
        "name": "Bioinformatics Hub",
        "nav": "bioinformatics",
        "icon": "git-branch"
      },
      {
        "name": "Sequence Lab",
        "nav": "sequence-lab",
        "icon": "dna"
      }
    ],
    "units": [
      {
        "id": "bioinf-u1",
        "unitNumber": 1,
        "title": "Biological Databases & Information Retrieval",
        "overview": "Primary sequence databases (GenBank, EMBL, DDBJ), curated protein databases (UniProtKB/Swiss-Prot), structural repositories (PDB), and Entrez query syntax.",
        "chapters": [
          {
            "id": "bioinf-ch1-databases-retrieval",
            "chapterNumber": 1,
            "title": "Biological Database Architecture, UniProt Curation & Entrez Indexing",
            "shortSummary": "INSDC international sequence collaboration, Swiss-Prot expert manual annotation vs TrEMBL unreviewed entries, PDB mmCIF coordinate file formats, and Boolean Boolean Entrez search queries.",
            "readingTimeMin": 30,
            "keyTerms": [
              "INSDC (GenBank, ENA, DDBJ)",
              "UniProtKB/Swiss-Prot vs TrEMBL",
              "Protein Data Bank (PDB) mmCIF",
              "Accession number vs GI number",
              "Entrez search syntax"
            ]
          }
        ]
      },
      {
        "id": "bioinf-u2",
        "unitNumber": 2,
        "title": "Pairwise Sequence Alignment & Dynamic Programming",
        "overview": "Dot matrix plots, scoring matrices (PAM vs BLOSUM log-odds derivations), Needleman-Wunsch global alignment algorithm, and Smith-Waterman local alignment algorithm.",
        "chapters": [
          {
            "id": "bioinf-ch2-dynamic-programming-alignment",
            "chapterNumber": 2,
            "title": "Dynamic Programming: Needleman-Wunsch & Smith-Waterman Matrices",
            "shortSummary": "PAM and BLOSUM62 log-odds substitution scoring matrices, affine gap penalty models ((W = g + r \\times k)), matrix initialization, recurrence relation filling, and traceback path generation.",
            "readingTimeMin": 38,
            "keyTerms": [
              "Needleman-Wunsch global dynamic programming",
              "Smith-Waterman local alignment",
              "BLOSUM62 log-odds matrix",
              "Affine gap penalty (g + rk)",
              "Traceback matrix path"
            ]
          }
        ]
      },
      {
        "id": "bioinf-u3",
        "unitNumber": 3,
        "title": "Heuristic Database Searching & BLAST Algorithm",
        "overview": "BLASTP, BLASTN, BLASTX, TBLASTN, TBLASTX architectures, word matching, high-scoring segment pairs (HSPs), and Karlin-Altschul E-value / Bit Score mathematics.",
        "chapters": [
          {
            "id": "bioinf-ch3-blast-algorithm-evalues",
            "chapterNumber": 3,
            "title": "NCBI BLAST: Heuristic Seeding, Extension & Karlin-Altschul E-Value Mathematics",
            "shortSummary": "Neighborhood word generation with threshold T, two-hit seeding, ungapped extension, gapped band extension, bit score conversion, and Expectation Value formula derivation ((E = K \\cdot m \\cdot n \\cdot e^{-\\lambda S})).",
            "readingTimeMin": 36,
            "keyTerms": [
              "Word length W and threshold T",
              "High-scoring Segment Pair (HSP)",
              "Karlin-Altschul equation",
              "Bit score S' and E-value derivation",
              "BLAST program variants"
            ]
          }
        ]
      },
      {
        "id": "bioinf-u4",
        "unitNumber": 4,
        "title": "Multiple Sequence Alignment & Molecular Phylogenetics",
        "overview": "Progressive alignment heuristics (ClustalW, MUSCLE), distance-based phylogenetic trees (UPGMA, Neighbor-Joining), character-based methods (Maximum Parsimony, Maximum Likelihood), and bootstrap validation.",
        "chapters": [
          {
            "id": "bioinf-ch4-phylogenetics-trees",
            "chapterNumber": 4,
            "title": "Multiple Alignment & Tree Reconstruction: UPGMA, Neighbor-Joining & Bootstrapping",
            "shortSummary": "Guide tree construction, progressive profile-profile alignment, UPGMA ultrametric distance clustering, Neighbor-Joining additive branch length formula, and Felsenstein bootstrap resampling statistical validation.",
            "readingTimeMin": 35,
            "keyTerms": [
              "Progressive alignment heuristic",
              "UPGMA distance clustering",
              "Saitou & Nei Neighbor-Joining (NJ)",
              "Maximum Parsimony and homoplasy",
              "Felsenstein bootstrap resampling (1000 replicates)"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "biostatistics",
    "name": "Biostatistics",
    "category": "Computational & Bioethics",
    "icon": "📊",
    "color": "#4f46e5",
    "shortDescription": "Descriptive statistics, Gaussian distribution, Student's t-test, One-Way ANOVA, Tukey HSD, Chi-square test of independence, and linear regression analysis.",
    "overview": "Biostatistics provides the mathematical foundations for experimental design, biological hypothesis testing, and quantitative interpretation in the life sciences. Core modules include central tendency and dispersion metrics, normal distribution z-scores, Student's t-tests, One-Way and Two-Way Analysis of Variance (ANOVA), post-hoc multiple comparisons (Tukey HSD), Chi-square contingency tests, and Pearson correlation / linear regression.",
    "recommendedTextbooks": [
      "Biostatistical Analysis (Zar, 5th Ed., Pearson)",
      "Fundamentals of Biostatistics (Rosner, 8th Ed., Cengage Learning)",
      "Intuitive Biostatistics (Motulsky, 4th Ed., Oxford University Press)"
    ],
    "linkedQuestionBankId": "biostatistics",
    "linkedTools": [
      {
        "name": "Graph Studio",
        "nav": "graph-studio",
        "icon": "line-chart"
      },
      {
        "name": "BioExcel",
        "nav": "bio-excel",
        "icon": "table-2"
      }
    ],
    "units": [
      {
        "id": "biostat-u1",
        "unitNumber": 1,
        "title": "Descriptive Statistics, Dispersion & Probability Distributions",
        "overview": "Mean, median, mode, sample variance, standard deviation, standard error of the mean (SEM), normal distribution properties, and Central Limit Theorem.",
        "chapters": [
          {
            "id": "biostat-ch1-descriptive-distributions",
            "chapterNumber": 1,
            "title": "Measures of Dispersion, SEM vs SD & Gaussian Normal Probability",
            "shortSummary": "Mathematical calculation of variance ((s^2 = \\sum (x - \\bar{x})^2 / (n-1))), standard error of the mean ((SEM = s / \\sqrt{n})), 68-95-99.7 empirical rule, and standard normal z-score transformation.",
            "readingTimeMin": 30,
            "keyTerms": [
              "Sample variance and degrees of freedom",
              "Standard deviation vs Standard error (SEM)",
              "Gaussian normal probability density",
              "Z-score standardization",
              "Central Limit Theorem"
            ]
          }
        ]
      },
      {
        "id": "biostat-u2",
        "unitNumber": 2,
        "title": "Hypothesis Testing: Student's t-Test & Z-Test",
        "overview": "Null (H0) vs alternative (H1) hypotheses, Type I error (alpha) and Type II error (beta), one-sample t-test, independent two-sample t-test, and paired t-test.",
        "chapters": [
          {
            "id": "biostat-ch2-hypothesis-t-test",
            "chapterNumber": 2,
            "title": "Hypothesis Testing Principles, Paired vs Unpaired Student's t-Tests",
            "shortSummary": "Formulation of hypotheses, p-value interpretation, pooled variance formula for two-sample t-test, paired difference t-test for before-and-after drug trials, and critical t-value distribution tables.",
            "readingTimeMin": 34,
            "keyTerms": [
              "Type I and Type II statistical errors",
              "p-value threshold (alpha = 0.05)",
              "Two-sample independent Student's t-test",
              "Paired Student's t-test",
              "Statistical power (1 - beta)"
            ]
          }
        ]
      },
      {
        "id": "biostat-u3",
        "unitNumber": 3,
        "title": "Analysis of Variance (ANOVA) & Multiple Comparisons",
        "overview": "One-Way ANOVA derivation, Between-Group vs Within-Group Sum of Squares, F-distribution test statistic, Two-Way factorial ANOVA, and Tukey's Honestly Significant Difference (HSD).",
        "chapters": [
          {
            "id": "biostat-ch3-anova-tukey",
            "chapterNumber": 3,
            "title": "One-Way ANOVA: Sum of Squares, Mean Squares, F-Ratio & Tukey HSD",
            "shortSummary": "Partitioning of total sum of squares ((SS_{total} = SS_{between} + SS_{within})), calculation of Mean Squares, F-ratio test statistic ((F = MS_{between} / MS_{within})), and Tukey HSD post-hoc paired comparisons.",
            "readingTimeMin": 35,
            "keyTerms": [
              "Between-group vs within-group variance",
              "Mean Square Between (MSB)",
              "F-distribution test ratio",
              "Tukey Honestly Significant Difference (HSD)",
              "Family-wise error rate control"
            ]
          }
        ]
      },
      {
        "id": "biostat-u4",
        "unitNumber": 4,
        "title": "Chi-Square Tests, Correlation & Linear Regression",
        "overview": "Pearson's chi-square test for goodness of fit, 2x2 contingency table test of independence, Pearson product-moment correlation (r), and ordinary least squares linear regression.",
        "chapters": [
          {
            "id": "biostat-ch4-chisquare-regression",
            "chapterNumber": 4,
            "title": "Chi-Square Contingency Tests, Pearson Correlation & Linear Regression",
            "shortSummary": "Calculation of expected frequencies ((E = (R \\times C)/N)), Chi-square test statistic ((\\chi^2 = \\sum (O - E)^2 / E)), Pearson correlation coefficient r, and least-squares regression line ((y = mx + c)) slope/intercept formulas.",
            "readingTimeMin": 34,
            "keyTerms": [
              "Chi-square test of independence",
              "Observed vs expected frequencies",
              "Pearson correlation coefficient (r)",
              "Coefficient of determination (R^2)",
              "Ordinary least squares regression slope"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "bioprocess-engineering",
    "name": "Bioprocess Engineering",
    "category": "Applied & Industrial",
    "icon": "⚙️",
    "color": "#0369a1",
    "shortDescription": "Bioreactor hydrodynamics, Rushton turbine power numbers, oxygen mass transfer coefficient (kLa), dynamic gassing out, heat transfer, and scale-up criteria.",
    "overview": "Bioprocess Engineering integrates fluid mechanics, transport phenomena, and reaction kinetics for industrial biological reactors. Core modules include stirred-tank bioreactor geometry, impeller power numbers (Np), volumetric oxygen mass transfer coefficient (kLa) measurement via dynamic gassing-out, aeration sparger dynamics, metabolic heat dissipation, and scale-up criteria based on constant power-per-unit-volume (P/V) or tip speed.",
    "recommendedTextbooks": [
      "Bioprocess Engineering: Basic Concepts (Shuler, Kargi & DeLisa, 3rd Ed., Prentice Hall)",
      "Bioprocess Engineering Principles (Doran, 2nd Ed., Academic Press)",
      "Biochemical Engineering Fundamentals (Bailey & Ollis, 2nd Ed., McGraw-Hill)"
    ],
    "linkedQuestionBankId": "bioprocess-engineering",
    "linkedTools": [
      {
        "name": "BioExcel",
        "nav": "bio-excel",
        "icon": "table-2"
      },
      {
        "name": "Lab Equipment",
        "nav": "equipment",
        "icon": "flask-conical"
      }
    ],
    "units": [
      {
        "id": "bpe-u1",
        "unitNumber": 1,
        "title": "Bioreactor Configurations, Impellers & Mixing Hydrodynamics",
        "overview": "Stirred tank reactor (STR) standard dimensions, Rushton disc turbine vs marine propeller, baffle function, Reynolds number (NRe), and Impeller Power Number (Np).",
        "chapters": [
          {
            "id": "bpe-ch1-bioreactor-hydrodynamics-power",
            "chapterNumber": 1,
            "title": "Bioreactor Geometrical Ratios, Impeller Power Number (Np) & Mixing Time",
            "shortSummary": "Standard 1:3 diameter-to-height ratio, power consumption formula in laminar vs turbulent regimes ((P = N_p \\cdot \\rho \\cdot N^3 \\cdot D_i^5)), fluid flow patterns, and mixing time estimation.",
            "readingTimeMin": 35,
            "keyTerms": [
              "Rushton 6-flat-blade disc turbine",
              "Baffle vortex suppression",
              "Impeller Reynolds number (NRe)",
              "Power number (Np) curve",
              "Turbulent power dissipation"
            ]
          }
        ]
      },
      {
        "id": "bpe-u2",
        "unitNumber": 2,
        "title": "Gas-Liquid Mass Transfer & Volumetric kLa Determination",
        "overview": "Two-film theory of gas-liquid mass transfer, Oxygen Transfer Rate (OTR), Oxygen Uptake Rate (OUR), and experimental determination of kLa using dynamic gassing-out.",
        "chapters": [
          {
            "id": "bpe-ch2-mass-transfer-kla",
            "chapterNumber": 2,
            "title": "Two-Film Theory, Oxygen Mass Transfer (kLa) & Dynamic Gassing-Out Method",
            "shortSummary": "Mathematical formulation of OTR ((OTR = k_L a (C^* - C_L))), mass transfer resistance across interfacial films, dynamic nitrogen deoxygenation method for kLa calculation, and sulfite oxidation chemical method.",
            "readingTimeMin": 36,
            "keyTerms": [
              "Two-film mass transfer theory",
              "Volumetric oxygen transfer coefficient (kLa)",
              "Oxygen Transfer Rate (OTR)",
              "Oxygen Uptake Rate (OUR)",
              "Dynamic gassing-out reoxygenation slope"
            ]
          }
        ]
      },
      {
        "id": "bpe-u3",
        "unitNumber": 3,
        "title": "Bioprocess Scale-Up & Downstream Unit Operations",
        "overview": "Scale-up criteria: constant power per unit volume (P/V), constant tip speed, constant kLa, and downstream cell disruption (high-pressure homogenizer, bead mill).",
        "chapters": [
          {
            "id": "bpe-ch3-scaleup-cell-disruption",
            "chapterNumber": 3,
            "title": "Bioreactor Scale-Up Strategies & Mechanical Cell Disruption Kinetics",
            "shortSummary": "Comparison of scale-up rules from benchtop (5 L) to production (10,000 L), high-pressure homogenization shear stress kinetics, bead milling, and rotary drum vacuum filtration.",
            "readingTimeMin": 34,
            "keyTerms": [
              "Scale-up constant power per volume (P/V)",
              "Maximum impeller tip speed (v_tip = pi*N*D)",
              "High-pressure homogenization valve shear",
              "Bead mill grinding kinetics",
              "Downstream recovery yield"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "systems-biology",
    "name": "Systems Biology",
    "category": "Microbial & Systems",
    "icon": "🕸️",
    "color": "#6d28d9",
    "shortDescription": "Biological networks, scale-free topology, power-law degree distributions, feed-forward network motifs, constraint-based Flux Balance Analysis (FBA), and multi-omics.",
    "overview": "Systems Biology approaches biological phenomena from an integrated, mathematical network perspective rather than isolated components. Topics include topological properties of biological networks (clustering coefficient, path length, power-law degree distributions), transcriptional network motifs (feed-forward loops), stoichiometric metabolic reconstruction, constraint-based Flux Balance Analysis (FBA) using linear programming, and dynamic ordinary differential equation (ODE) modeling.",
    "recommendedTextbooks": [
      "An Introduction to Systems Biology: Design Principles of Biological Circuits (Alon, 2nd Ed., CRC Press)",
      "Systems Biology: Simulation of Dynamic Network States (Palsson, Cambridge University Press)",
      "Computational Systems Biology (Kriete & Eils, Academic Press)"
    ],
    "linkedQuestionBankId": "systems-biology",
    "linkedTools": [
      {
        "name": "Multiomics Studio",
        "nav": "multiomics",
        "icon": "activity"
      },
      {
        "name": "Graph Studio",
        "nav": "graph-studio",
        "icon": "line-chart"
      }
    ],
    "units": [
      {
        "id": "sys-u1",
        "unitNumber": 1,
        "title": "Network Biology Architecture & Topological Properties",
        "overview": "Graph theory fundamentals, nodes, edges, adjacency matrices, degree distribution P(k) ~ k^-gamma, scale-free networks, small-world phenomenon, and network centrality.",
        "chapters": [
          {
            "id": "sys-ch1-network-topology-scale-free",
            "chapterNumber": 1,
            "title": "Graph Theory, Scale-Free Biological Networks & Centrality Metrics",
            "shortSummary": "Barabasi-Albert preferential attachment model, robustness against random failures vs vulnerability to targeted hub attack, clustering coefficient C(k), and betweenness/closeness centrality calculations.",
            "readingTimeMin": 34,
            "keyTerms": [
              "Scale-free network power law P(k)",
              "Degree centrality and Betweenness centrality",
              "Clustering coefficient",
              "Barabasi-Albert preferential attachment",
              "Hub-and-spoke biological resilience"
            ]
          }
        ]
      },
      {
        "id": "sys-u2",
        "unitNumber": 2,
        "title": "Transcriptional Network Motifs & Dynamic Properties",
        "overview": "Uri Alon network motif taxonomy, autoregulation, coherent and incoherent feed-forward loops (FFL), sign-sensitive delays, and bistable switches.",
        "chapters": [
          {
            "id": "sys-ch2-network-motifs-ffl",
            "chapterNumber": 2,
            "title": "Network Motifs: Coherent & Incoherent Feed-Forward Loops (FFL)",
            "shortSummary": "Mathematical analysis of Coherent Type-1 FFL as sign-sensitive delay filters protecting against transient input pulses, Incoherent Type-1 FFL generating biphasic pulses and acceleration, and positive feedback bistability.",
            "readingTimeMin": 35,
            "keyTerms": [
              "Network motif statistical significance (Z-score)",
              "Coherent Type-1 FFL sign-sensitive delay",
              "Incoherent Type-1 FFL pulse generator",
              "Negative autoregulation response accelerator",
              "Bistable toggle switch"
            ]
          }
        ]
      },
      {
        "id": "sys-u3",
        "unitNumber": 3,
        "title": "Metabolic Network Reconstruction & Flux Balance Analysis (FBA)",
        "overview": "Stoichiometric matrix (S-matrix), steady-state assumption (S * v = 0), thermodynamic reversibility constraints, objective function formulation, and linear programming.",
        "chapters": [
          {
            "id": "sys-ch3-flux-balance-analysis-fba",
            "chapterNumber": 3,
            "title": "Stoichiometric Matrix Reconstruction & Constraint-Based Flux Balance Analysis (FBA)",
            "shortSummary": "Building the stoichiometric matrix S (m metabolites x n reactions), steady-state mass balance S*v = 0, bounding flux constraints (v_min <= v <= v_max), biomass objective function definition, and linear programming optimization.",
            "readingTimeMin": 36,
            "keyTerms": [
              "Stoichiometric matrix (S-matrix)",
              "Steady-state constraint S*v = 0",
              "Linear programming optimization",
              "Biomass objective function (Z = c^T * v)",
              "Gene deletion in silico phenotype screening"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "genomics",
    "name": "Genomics",
    "category": "Computational & Bioethics",
    "icon": "🗺️",
    "color": "#0284c7",
    "shortDescription": "Genome sequencing platforms (Illumina, PacBio, Oxford Nanopore), de novo assembly algorithms (De Bruijn graphs), N50 metrics, and functional annotation.",
    "overview": "Genomics explores the sequencing, structural assembly, comparative evolution, and functional annotation of complete genomes. Topics include first-generation Sanger chemistry, second-generation short-read Illumina cyclic reversible termination, third-generation single-molecule long reads (PacBio SMRT and Oxford Nanopore), Overlap-Layout-Consensus (OLC) vs De Bruijn graph assemblers, N50 assembly quality metrics, and automated functional annotation pipelines.",
    "recommendedTextbooks": [
      "Genomes 4 (Brown, Garland Science)",
      "Principles of Genome Analysis and Genomics (Primrose & Twyman, 3rd Ed., Blackwell)",
      "Bioinformatics and Functional Genomics (Pevsner, 3rd Ed., Wiley)"
    ],
    "linkedQuestionBankId": "genomics",
    "linkedTools": [
      {
        "name": "Sequence Lab",
        "nav": "sequence-lab",
        "icon": "dna"
      },
      {
        "name": "Bioinformatics Hub",
        "nav": "bioinformatics",
        "icon": "git-branch"
      }
    ],
    "units": [
      {
        "id": "genom-u1",
        "unitNumber": 1,
        "title": "DNA Sequencing Platforms & Next-Generation Sequencing (NGS)",
        "overview": "Capillary Sanger sequencing, Illumina flow cell bridge amplification and dye-terminators, PacBio Zero-Mode Waveguides (ZMWs), and Oxford Nanopore protein nanopores.",
        "chapters": [
          {
            "id": "genom-ch1-ngs-sequencing-technologies",
            "chapterNumber": 1,
            "title": "Sequencing Chemistry: Illumina SBS vs PacBio SMRT & Oxford Nanopore",
            "shortSummary": "Four-color cyclic reversible terminator chemistry on patterned flow cells, PacBio Zero-Mode Waveguide single-molecule real-time phospholinked hexaphosphate nucleotides, and Nanopore resistive pulse ionic current sequencing.",
            "readingTimeMin": 36,
            "keyTerms": [
              "Bridge amplification and cluster generation",
              "Cyclic reversible termination (Illumina)",
              "PacBio Zero-Mode Waveguide (ZMW)",
              "Oxford Nanopore ionic translocation current",
              "Phred quality score Q = -10 log10(P)"
            ]
          }
        ]
      },
      {
        "id": "genom-u2",
        "unitNumber": 2,
        "title": "De Novo Genome Assembly & Quality Metrics",
        "overview": "K-mer frequency distributions, Overlap-Layout-Consensus (OLC) graph algorithms, Eulerian paths in De Bruijn graphs, contig scaffolding, and N50 / L50 calculations.",
        "chapters": [
          {
            "id": "genom-ch2-assembly-debruijn-n50",
            "chapterNumber": 2,
            "title": "De Novo Assembly: De Bruijn Graphs, Eulerian Walks & N50 Calculations",
            "shortSummary": "Decomposition of reads into k-mers and (k-1)-mer nodes, bubble popping and chimeric tip removal, contig construction, paired-end scaffolding across repeats, and mathematical calculation of contig N50 and L50.",
            "readingTimeMin": 36,
            "keyTerms": [
              "De Bruijn graph k-mer decomposition",
              "Eulerian walk vs Hamiltonian path",
              "Contig N50 and L50 mathematical metric",
              "Paired-end insert size scaffolding",
              "Repeat resolution dilemma"
            ]
          }
        ]
      },
      {
        "id": "genom-u3",
        "unitNumber": 3,
        "title": "Genome Annotation & Comparative Genomics",
        "overview": "Structural annotation (ab initio gene prediction, HMMs, Augustus), functional annotation (BLAST2GO, InterProScan), synteny mapping, and single-nucleotide polymorphism (SNP) calling.",
        "chapters": [
          {
            "id": "genom-ch3-annotation-synteny-snps",
            "chapterNumber": 3,
            "title": "Genome Annotation Pipelines: Hidden Markov Models & Synteny Analysis",
            "shortSummary": "Hidden Markov Model (HMM) prediction of donor/acceptor splice sites and open reading frames, RNA-Seq transcript alignment evidence, ortholog detection via reciprocal best hits, and Mauve synteny alignment.",
            "readingTimeMin": 34,
            "keyTerms": [
              "Ab initio gene prediction (Augustus/Glimmer)",
              "Hidden Markov Model (HMM) state transitions",
              "Reciprocal best hits (RBH) orthology",
              "Synteny blocks and chromosome inversions",
              "VCF variant call format"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "proteomics",
    "name": "Proteomics",
    "category": "Core Molecular & Cellular",
    "icon": "🔬",
    "color": "#0891b2",
    "shortDescription": "2D-PAGE, 2D-DIGE, MALDI-TOF mass spectrometry, ESI-Q-TOF, bottom-up peptide mass fingerprinting, and quantitative SILAC/iTRAQ labeling.",
    "overview": "Proteomics focuses on the large-scale qualitative and quantitative study of complete cellular proteomes, post-translational modifications (PTMs), and protein interactomes. Key modules include isoelectric focusing and SDS-PAGE separation in 2D-PAGE/2D-DIGE, matrix-assisted laser desorption/ionization (MALDI), electrospray ionization (ESI), collision-induced dissociation (CID) tandem MS/MS, peptide fragment fingerprinting, and quantitative isobaric tagging (iTRAQ/TMT) or metabolic labeling (SILAC).",
    "recommendedTextbooks": [
      "Principles of Proteomics (Twyman, 2nd Ed., Garland Science)",
      "Proteomics: Introduction to Methods and Applications (Liebler, Humana Press)",
      "Mass Spectrometry: A Foundation Course (Downard, Royal Society of Chemistry)"
    ],
    "linkedQuestionBankId": "proteomics",
    "linkedTools": [
      {
        "name": "Lab Equipment",
        "nav": "equipment",
        "icon": "flask-conical"
      },
      {
        "name": "Diagram Library",
        "nav": "diagrams",
        "icon": "layers"
      }
    ],
    "units": [
      {
        "id": "prot-u1",
        "unitNumber": 1,
        "title": "Gel-Based Proteomics: 2D-PAGE & 2D-DIGE",
        "overview": "First dimension isoelectric focusing (IEF) on immobilized pH gradient (IPG) strips, second dimension SDS-PAGE, and 2D-Difference Gel Electrophoresis (2D-DIGE) with CyDye fluorophores.",
        "chapters": [
          {
            "id": "prot-ch1-2d-page-dige",
            "chapterNumber": 1,
            "title": "Two-Dimensional Gel Electrophoresis (2D-PAGE) & 2D-DIGE Multi-Plexing",
            "shortSummary": "Carrier ampholytes vs IPG strips, protein solubility in urea/thiourea/CHAPS, molecular weight sieving in second dimension, Cy2, Cy3, and Cy5 size-and-charge matched fluorescent dye multiplexing, and image spot quantification.",
            "readingTimeMin": 34,
            "keyTerms": [
              "Immobilized pH Gradient (IPG) strips",
              "Isoelectric focusing (IEF) to neutral pI",
              "Second dimension Laemmli SDS-PAGE",
              "2D-DIGE CyDye fluorescent multiplexing",
              "Internal standard normalization"
            ]
          }
        ]
      },
      {
        "id": "prot-u2",
        "unitNumber": 2,
        "title": "Mass Spectrometry Instrumentation: Ionization & Mass Analyzers",
        "overview": "Soft ionization techniques (MALDI, ESI), mass analyzers (Time-of-Flight, Quadrupole, Orbitrap), resolution and mass accuracy, and tandem MS/MS fragmentation.",
        "chapters": [
          {
            "id": "prot-ch2-mass-spectrometry-instrumentation",
            "chapterNumber": 2,
            "title": "Mass Spectrometry: MALDI vs ESI Ionization, Orbitrap & Tandem MS/MS",
            "shortSummary": "Sinapinic acid and CHCA matrix laser desorption, Taylor cone electrospray droplet desolvation, m/z time-of-flight drift tube equation ((t = d \\sqrt{m/2zV})), Orbitrap harmonic oscillation frequency measurement, and b/y fragment ion series.",
            "readingTimeMin": 38,
            "keyTerms": [
              "Matrix-Assisted Laser Desorption Ionization (MALDI)",
              "Electrospray Ionization (ESI) multiple charging",
              "Time-of-Flight (TOF) m/z separation",
              "Orbitrap harmonic electrostatic trapping",
              "Collision-Induced Dissociation (CID) b- and y-ions"
            ]
          }
        ]
      },
      {
        "id": "prot-u3",
        "unitNumber": 3,
        "title": "Quantitative Proteomics & Post-Translational Modifications",
        "overview": "Stable isotope labeling by amino acids in cell culture (SILAC), isobaric tags for relative and absolute quantitation (iTRAQ/TMT), label-free quantification (LFQ), and phosphoproteomics.",
        "chapters": [
          {
            "id": "prot-ch3-quantitative-proteomics-silac-itraq",
            "chapterNumber": 3,
            "title": "Quantitative Proteomics: Metabolic SILAC, Isobaric iTRAQ/TMT & Phospho-Enrichment",
            "shortSummary": "Incorporation of heavy 13C6-lysine/15N4-arginine into growing cells, amine-reactive isobaric tags with reporter and balance groups, TiO2 and IMAC phosphopeptide enrichment, and precursor ion LFQ intensity extraction.",
            "readingTimeMin": 35,
            "keyTerms": [
              "SILAC metabolic heavy isotope labeling",
              "iTRAQ/TMT isobaric amine tagging",
              "Reporter ion MS/MS quantification",
              "TiO2 and Fe-NTA phosphopeptide enrichment",
              "Label-Free Quantification (LFQ) peak area"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "metabolomics",
    "name": "Metabolomics",
    "category": "Microbial & Systems",
    "icon": "🔬",
    "color": "#059669",
    "shortDescription": "Metabolic profiling, cold methanol quenching, GC-MS derivatization, LC-HRMS, 1D/2D 1H-NMR, Principal Component Analysis (PCA), and pathway enrichment.",
    "overview": "Metabolomics investigates the comprehensive qualitative and quantitative analysis of all small-molecule metabolites (molecular weight < 1500 Da) in a biological specimen under defined physiological conditions. Focus areas include rapid metabolic quenching, extraction protocols, analytical instrumentation (GC-MS with methoximation-silylation, reversed-phase and HILIC LC-MS, high-field 1H-NMR), multivariate statistical modeling (PCA, PLS-DA), and pathway enrichment mapping.",
    "recommendedTextbooks": [
      "Metabolomics in Practice: Successful Strategies to Generate and Analyze Metabolic Data (Lämmerhofer & Weckwerth, Wiley-VCH)",
      "The Handbook of Metabolomics (Lindon, Nicholson & Holmes, Humana Press)",
      "Metabolic Profiling: Its Role in Biomarker Discovery and Gene Function Analysis (Harrigan & Goodacre, Springer)"
    ],
    "linkedQuestionBankId": "metabolomics",
    "linkedTools": [
      {
        "name": "Multiomics Studio",
        "nav": "multiomics",
        "icon": "activity"
      },
      {
        "name": "Graph Studio",
        "nav": "graph-studio",
        "icon": "line-chart"
      }
    ],
    "units": [
      {
        "id": "met-u1",
        "unitNumber": 1,
        "title": "Sample Preparation, Metabolic Quenching & Extraction",
        "overview": "Turnover rates of intracellular metabolites, rapid cold solvent quenching (-40°C methanol), phase separation extraction (Folch vs Bligh-Dyer), and quality control pooled samples.",
        "chapters": [
          {
            "id": "met-ch1-sample-prep-quenching",
            "chapterNumber": 1,
            "title": "Rapid Metabolic Quenching, Solvent Extraction & Quality Control Workflows",
            "shortSummary": "Instant arrest of cellular enzymatic reactions to avoid metabolic turnover, biphasic liquid-liquid extraction of polar metabolites vs non-polar lipids, and the role of pooled QC samples in analytical drift correction.",
            "readingTimeMin": 30,
            "keyTerms": [
              "Rapid metabolic quenching (-40°C)",
              "Enzymatic turnover arrest",
              "Bligh and Dyer two-phase extraction",
              "Pooled Quality Control (QC) injections",
              "Batch drift normalization"
            ]
          }
        ]
      },
      {
        "id": "met-u2",
        "unitNumber": 2,
        "title": "Analytical Platforms: GC-MS, LC-MS & High-Field NMR",
        "overview": "Chemical derivatization for GC-MS (MOX + MSTFA), Reversed-Phase vs Hydrophilic Interaction Chromatography (HILIC) in LC-MS, and non-destructive 1H-NMR spectroscopy.",
        "chapters": [
          {
            "id": "met-ch2-analytical-gcms-lcms-nmr",
            "chapterNumber": 2,
            "title": "Analytical Hyphenation: GC-MS Derivatization, HILIC-MS & 1H-NMR Profiling",
            "shortSummary": "Methoximation of carbonyls and trimethylsilylation of hydroxyl/amines, HILIC separation of polar amino acids and organic acids on zwitterionic stationary phases, and quantitative 1H-NMR chemical shift fingerprinting.",
            "readingTimeMin": 36,
            "keyTerms": [
              "Methoximation and TMS silylation",
              "Gas chromatography retention index (Kovats)",
              "HILIC polar metabolite separation",
              "Electrospray high-resolution mass spectrometry",
              "1D 1H-NMR chemical shift (ppm)"
            ]
          }
        ]
      },
      {
        "id": "met-u3",
        "unitNumber": 3,
        "title": "Multivariate Statistics & Pathway Enrichment",
        "overview": "Data normalization and Pareto scaling, unsupervised Principal Component Analysis (PCA), supervised Partial Least Squares Discriminant Analysis (PLS-DA), VIP scores, and MetaboAnalyst.",
        "chapters": [
          {
            "id": "met-ch3-multivariate-statistics-pca",
            "chapterNumber": 3,
            "title": "Multivariate Statistics: Unsupervised PCA, Supervised PLS-DA & Pathway Topology",
            "shortSummary": "Dimensionality reduction using orthogonal principal components, covariance vs correlation matrices, score and loading plots, supervised PLS-DA over-fitting mitigation using permutation tests, and Variable Importance in Projection (VIP > 1).",
            "readingTimeMin": 35,
            "keyTerms": [
              "Pareto scaling and log transformation",
              "Principal Component Analysis (PCA) scores/loadings",
              "Partial Least Squares Discriminant Analysis (PLS-DA)",
              "Variable Importance in Projection (VIP score)",
              "KEGG metabolic pathway topology enrichment"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "structural-biology",
    "name": "Structural Biology",
    "category": "Core Molecular & Cellular",
    "icon": "💎",
    "color": "#0d9488",
    "shortDescription": "Protein crystallization, Bragg's Law, Phase Problem solutions, Cryo-EM vitrification, single-particle reconstruction, and multidimensional NMR spectroscopy.",
    "overview": "Structural Biology investigates the atomic and near-atomic 3D architectures of biological macromolecules to elucidate their biochemical functions and molecular mechanisms. Core modules include vapor diffusion protein crystallization, X-ray diffraction and Bragg's law, solving the phase problem via Molecular Replacement and Isomorphous Replacement, single-particle Cryo-Electron Microscopy (Cryo-EM) vitrification and Fourier shell correlation (FSC), and biomolecular NMR.",
    "recommendedTextbooks": [
      "Biomolecular Crystallography: Principles, Practice, and Application to Structural Biology (Rupp, Garland Science)",
      "Cryo-EM of Macromolecular Assemblies (Frank, Cambridge University Press)",
      "Protein Physics: A Course of Lectures (Finkelstein & Ptitsyn, 2nd Ed., Academic Press)"
    ],
    "linkedQuestionBankId": "structural-biology",
    "linkedTools": [
      {
        "name": "Diagram Library",
        "nav": "diagrams",
        "icon": "layers"
      },
      {
        "name": "Ask BioBuddy AI",
        "nav": "ask-ai",
        "icon": "bot"
      }
    ],
    "units": [
      {
        "id": "sb-u1",
        "unitNumber": 1,
        "title": "Macromolecular X-Ray Crystallography & The Phase Problem",
        "overview": "Vapor diffusion crystallization methods, crystal symmetry and space groups, Bragg's Law derivation, electron density maps, and solving the Phase Problem.",
        "chapters": [
          {
            "id": "sb-ch1-xray-crystallography-phases",
            "chapterNumber": 1,
            "title": "X-Ray Diffraction, Bragg's Law & Solving The Phase Problem (MR, MAD, SAD)",
            "shortSummary": "Derivation of Bragg's Law ((n \\lambda = 2d \\sin \\theta)), structure factor equation, loss of experimental phase information in detector intensities, Molecular Replacement using homologous models, and anomalous dispersion.",
            "readingTimeMin": 38,
            "keyTerms": [
              "Bragg's Law n*lambda = 2d*sin(theta)",
              "Reciprocal space and Ewald sphere",
              "Phase problem in crystallography",
              "Molecular Replacement (Patterson rotation/translation)",
              "Multi-wavelength Anomalous Dispersion (MAD)"
            ]
          }
        ]
      },
      {
        "id": "sb-u2",
        "unitNumber": 2,
        "title": "Cryo-Electron Microscopy (Cryo-EM) & Single-Particle Analysis",
        "overview": "Vitrification in liquid ethane, contrast transfer function (CTF), low-dose electron imaging on direct electron detectors, 2D class averaging, and 3D refinement to near-atomic resolution.",
        "chapters": [
          {
            "id": "sb-ch2-cryo-em-single-particle",
            "chapterNumber": 2,
            "title": "Single-Particle Cryo-EM: Vitrification, Motion Correction & 3D Reconstruction",
            "shortSummary": "Rapid plunge-freezing into liquid ethane preventing crystalline ice formation, Direct Electron Detector (DED) movie frame alignment, Contrast Transfer Function (CTF) estimation, angular orientation assignment, and Fourier Shell Correlation (FSC 0.143 gold-standard).",
            "readingTimeMin": 36,
            "keyTerms": [
              "Amorphous vitrification in liquid ethane",
              "Direct Electron Detector (DED) motion correction",
              "Contrast Transfer Function (CTF) defocus oscillation",
              "2D classification and Euler angle assignment",
              "Fourier Shell Correlation (FSC 0.143 resolution threshold)"
            ]
          }
        ]
      },
      {
        "id": "sb-u3",
        "unitNumber": 3,
        "title": "Biomolecular NMR & Structure Refinement",
        "overview": "Nuclear spin quantum numbers, 1H, 13C, 15N isotopic labeling, 2D HSQC correlation fingerprinting, NOESY inter-proton distance restraints, and Ramachandran validation.",
        "chapters": [
          {
            "id": "sb-ch3-nmr-structure-determination",
            "chapterNumber": 3,
            "title": "Multidimensional NMR: 1H-15N HSQC Fingerprinting & NOESY Distance Restraints",
            "shortSummary": "Larmor precession frequency, 2D 1H-15N Heteronuclear Single Quantum Coherence (HSQC) as a protein folding diagnostic, Nuclear Overhauser Effect (NOE) scaling with 1/r^6 distance restraints, and simulated annealing structure ensembles.",
            "readingTimeMin": 34,
            "keyTerms": [
              "Nuclear magnetic resonance Larmor frequency",
              "2D 1H-15N HSQC spectrum",
              "Nuclear Overhauser Effect (NOE ~ 1/r^6)",
              "Simulated annealing conformational sampling",
              "Ensemble root-mean-square deviation (RMSD)"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "nanobiotechnology",
    "name": "Nanobiotechnology",
    "category": "Applied & Industrial",
    "icon": "🔬",
    "color": "#475569",
    "shortDescription": "Nanomaterial classification, quantum confinement, localized surface plasmon resonance (LSPR), gold/lipid nanoparticles, drug delivery, and nanotoxicology.",
    "overview": "Nanobiotechnology bridges nanoscience and biotechnology to design nanoscale devices, targeted drug delivery carriers, biosensors, and therapeutic nano-formulations (1-100 nm). Key topics include quantum confinement and surface-area-to-volume scaling, Localized Surface Plasmon Resonance (LSPR) in noble gold/silver nanoparticles, green synthesis, lipid and polymeric nanocarriers, passive EPR effect vs active ligand targeting, and nanotoxicology safety regulations.",
    "recommendedTextbooks": [
      "Nanotechnology in Biology and Medicine: Methods, Devices, and Applications (Vo-Dinh, 2nd Ed., CRC Press)",
      "Bionanotechnology: Lessons from Nature (Goodsell, Wiley-Liss)",
      "Nanomedicine: Principles and Perspectives (Ge, Springer)"
    ],
    "linkedQuestionBankId": "nanobiotechnology",
    "linkedTools": [
      {
        "name": "Lab Equipment",
        "nav": "equipment",
        "icon": "flask-conical"
      },
      {
        "name": "Diagram Library",
        "nav": "diagrams",
        "icon": "layers"
      }
    ],
    "units": [
      {
        "id": "nano-u1",
        "unitNumber": 1,
        "title": "Nanomaterials Physics, Surface Chemistry & Synthesis",
        "overview": "Classification of nanomaterials (0D, 1D, 2D, 3D), surface-area-to-volume ratio scaling, quantum dots, localized surface plasmon resonance (LSPR), and Turkevich citrate reduction synthesis.",
        "chapters": [
          {
            "id": "nano-ch1-nanomaterials-physics-synthesis",
            "chapterNumber": 1,
            "title": "Nanoscale Physics: Quantum Confinement, LSPR & Gold Nanoparticle Synthesis",
            "shortSummary": "Surface area enhancement mathematics, band-gap broadening in quantum dots, collective electron oscillation in gold nanoparticles causing 520 nm absorption, and Turkevich sodium citrate reduction of HAuCl4.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Surface-to-volume scaling ratio",
              "Quantum confinement and band gap",
              "Localized Surface Plasmon Resonance (LSPR)",
              "Turkevich gold nanoparticle synthesis",
              "Dynamic Light Scattering (DLS) hydrodynamic diameter"
            ]
          }
        ]
      },
      {
        "id": "nano-u2",
        "unitNumber": 2,
        "title": "Targeted Nanomedicine & Drug Delivery Systems",
        "overview": "Liposomes (Doxil), polymeric micelles, dendrimers, Enhanced Permeability and Retention (EPR) effect, and active receptor-mediated endocytosis targeting (folate, transferrin).",
        "chapters": [
          {
            "id": "nano-ch2-targeted-drug-delivery-epr",
            "chapterNumber": 2,
            "title": "Nanocarriers: Liposomes, The EPR Effect & Active Receptor Targeting",
            "shortSummary": "Phospholipid bilayer vesicle formulation (thin-film hydration and extrusion), PEGylation stealth technology avoiding reticuloendothelial clearance, tumor leaky vasculature EPR extravasation, and folate receptor active ligand targeting.",
            "readingTimeMin": 35,
            "keyTerms": [
              "PEGylated stealth liposomes (Doxil)",
              "Enhanced Permeability and Retention (EPR) effect",
              "Reticuloendothelial system (RES) clearance",
              "Active ligand-receptor endocytosis",
              "pH-responsive drug release"
            ]
          }
        ]
      },
      {
        "id": "nano-u3",
        "unitNumber": 3,
        "title": "Nanobiosensors & Nanotoxicology Regulations",
        "overview": "Colorimetric plasmonic sensors, electrochemical nano-aptasensors, reactive oxygen species (ROS) generation by metallic nanoparticles, and regulatory OECD guidelines.",
        "chapters": [
          {
            "id": "nano-ch3-nanobiosensors-nanotoxicology",
            "chapterNumber": 3,
            "title": "Plasmonic Nanobiosensors, Nanotoxicity Mechanisms & Regulatory Safety",
            "shortSummary": "Colorimetric DNA hybridization detection via salt-induced gold nanoparticle aggregation, electrochemical carbon nanotube biosensors, oxidative stress / membrane disruption toxicology mechanisms, and OECD testing standards.",
            "readingTimeMin": 32,
            "keyTerms": [
              "Colorimetric gold nanoparticle aggregation",
              "Surface-Enhanced Raman Scattering (SERS)",
              "Reactive Oxygen Species (ROS) generation",
              "Zeta potential colloidal stability",
              "OECD nanotoxicology guidelines"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "advanced-molecular-biology",
    "name": "Advanced Molecular Biology and Techniques",
    "category": "Core Molecular & Cellular",
    "icon": "⚡",
    "color": "#0f766e",
    "shortDescription": "qPCR 2^-ΔΔCt mathematical derivation, Digital Droplet PCR (ddPCR), single-cell RNA-seq (10x Chromium), ChIP-seq, ATAC-seq, and super-resolution microscopy.",
    "overview": "This advanced master module examines cutting-edge molecular biophysical and genomic methodologies transforming biomedical discovery. Modules include quantitative real-time PCR (qPCR) mathematical derivations (Pfaffl and 2^-ΔΔCt models) and MIQE compliance, absolute Poisson partitioning in Digital Droplet PCR (ddPCR), single-cell RNA sequencing (scRNA-seq droplet barcoding), chromatin immunoprecipitation sequencing (ChIP-seq), Assay for Transposase-Accessible Chromatin (ATAC-seq), and super-resolution fluorescence microscopy (STED and STORM).",
    "recommendedTextbooks": [
      "Molecular Biology of the Cell (Alberts et al., 7th Ed.)",
      "Current Protocols in Molecular Biology (Ausubel et al., Wiley)",
      "Next-Generation DNA Sequencing Informatics (Brown, CSHL Press)"
    ],
    "linkedQuestionBankId": "advanced-molecular-biology",
    "linkedTools": [
      {
        "name": "Sequence Lab",
        "nav": "sequence-lab",
        "icon": "dna"
      },
      {
        "name": "Bioinformatics Hub",
        "nav": "bioinformatics",
        "icon": "git-branch"
      },
      {
        "name": "Ask BioBuddy AI",
        "nav": "ask-ai",
        "icon": "bot"
      }
    ],
    "units": [
      {
        "id": "amb-u1",
        "unitNumber": 1,
        "title": "Quantitative Nucleic Acid Amplification: qPCR & ddPCR",
        "overview": "MIQE guidelines, Livak 2^-ΔΔCt vs Pfaffl amplification efficiency models, Poisson distribution mathematics in Digital Droplet PCR (ddPCR), and rare allele detection.",
        "chapters": [
          {
            "id": "amb-ch1-qpcr-ddpcr-mathematics",
            "chapterNumber": 1,
            "title": "qPCR Relative Quantification (2^-ΔΔCt & Pfaffl) & Digital Droplet PCR (ddPCR)",
            "shortSummary": "Complete step-by-step mathematical derivation of Livak 2^-ΔΔCt method, Pfaffl equation accounting for primer efficiency differences, droplet generation water-in-oil emulsion chemistry, and Poisson absolute copy number calculation.",
            "readingTimeMin": 38,
            "keyTerms": [
              "Livak 2^-ΔΔCt mathematical derivation",
              "Pfaffl efficiency-corrected equation",
              "MIQE guideline compliance",
              "Water-in-oil emulsion droplet partitioning",
              "Poisson distribution absolute quantification"
            ]
          }
        ]
      },
      {
        "id": "amb-u2",
        "unitNumber": 2,
        "title": "High-Throughput Epigenomics: ChIP-Seq & ATAC-Seq",
        "overview": "Formaldehyde crosslinking, sonication, antibody immunoprecipitation, peak calling algorithms (MACS2), Tn5 transposase tagging of open chromatin, and nucleosome positioning.",
        "chapters": [
          {
            "id": "amb-ch2-chip-seq-atac-seq",
            "chapterNumber": 2,
            "title": "Epigenomic Mapping: ChIP-Seq Transcription Factor Profiling & ATAC-Seq Chromatin Accessibility",
            "shortSummary": "Chromatin shearing fragment distribution, crosslinking reversal, MACS2 Poisson model peak calling, hyperactive Tn5 transposase cut-and-paste simultaneous cleavage and adapter ligation (tagmentation), and promoter accessibility profiling.",
            "readingTimeMin": 36,
            "keyTerms": [
              "Chromatin Immunoprecipitation Sequencing (ChIP-Seq)",
              "MACS2 model-based peak calling",
              "Hyperactive Tn5 transposase tagmentation",
              "ATAC-seq open chromatin accessibility",
              "Transcription factor footprinting"
            ]
          }
        ]
      },
      {
        "id": "amb-u3",
        "unitNumber": 3,
        "title": "Single-Cell Genomics & Super-Resolution Microscopy",
        "overview": "10x Genomics Chromium droplet microfluidics, Unique Molecular Identifiers (UMIs), cell-type clustering (t-SNE/UMAP), and bypassing Abbe's diffraction limit (STED, STORM).",
        "chapters": [
          {
            "id": "amb-ch3-single-cell-scrna-superresolution",
            "chapterNumber": 3,
            "title": "Single-Cell RNA-Seq (scRNA-Seq) Droplet Barcoding & Super-Resolution Microscopy",
            "shortSummary": "Gel bead-in-emulsion (GEM) droplet microfluidics, cell barcode and UMI de-duplication, Seurat graph-based clustering, and optical physics of bypassing Abbe's diffraction limit using STED donut depletion and single-molecule localization STORM.",
            "readingTimeMin": 38,
            "keyTerms": [
              "Single-cell droplet barcoding (GEM)",
              "Unique Molecular Identifier (UMI)",
              "t-SNE and UMAP manifold reduction",
              "STED stimulated emission depletion donut",
              "STORM photoactivatable stochastic localization"
            ]
          }
        ]
      }
    ]
  }
];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BIOBUDDY_STUDY_MATERIAL_CATALOG: root.BIOBUDDY_STUDY_MATERIAL_CATALOG };
  }
})();

