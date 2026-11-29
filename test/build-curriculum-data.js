const fs = require('fs');
const path = require('path');

const subjectsCatalog = [
  {
    id: "molecular-biology",
    name: "Molecular Biology",
    category: "Core Molecular & Cellular",
    icon: "🧬",
    color: "#0d9488",
    shortDescription: "Central dogma, replisome dynamics, eukaryotic transcription factors, spliceosome chemistry, translation kinetics, operon networks, and DNA repair.",
    overview: "Postgraduate Molecular Biology investigates the macromolecular mechanics governing genetic transmission and expression. This curriculum covers prokaryotic and eukaryotic replisomes, chromatin dynamics, basal and inducible transcriptional machinery, alternative splicing networks, ribosome decoding kinetics, regulatory non-coding RNAs, and complex DNA repair pathways.",
    recommendedTextbooks: [
      "Molecular Biology of the Cell (Alberts et al., 7th Ed.)",
      "Molecular Cell Biology (Lodish et al., 9th Ed.)",
      "Genes XII (Lewin / Krebs et al.)"
    ],
    linkedQuestionBankId: "molecular-biology",
    linkedTools: [
      { name: "Sequence Lab", nav: "sequence-lab", icon: "dna" },
      { name: "Diagram Library", nav: "diagrams", icon: "layers" },
      { name: "Ask BioBuddy AI", nav: "ask-ai", icon: "bot" }
    ],
    units: [
      {
        id: "mb-u1",
        unitNumber: 1,
        title: "Genome Architecture & DNA Replication Dynamics",
        overview: "Detailed topological organization of bacterial nucleoids, eukaryotic chromatin, origin recognition complexes, bidirectional fork mechanics, and end-replication dilemmas.",
        chapters: [
          {
            id: "mb-ch1-dna-replication-fork",
            chapterNumber: 1,
            title: "Prokaryotic & Eukaryotic DNA Replication Fork Mechanics",
            shortSummary: "Detailed molecular anatomy of the replication fork: DNA Pol III holoenzyme, DnaB helicase, primase, sliding clamp PCNA/beta, RFC loader, and leading vs lagging strand coordination.",
            readingTimeMin: 35,
            keyTerms: ["DnaA origin firing", "Trombone model", "PCNA clamp", "Okazaki processing", "DNA Pol delta & epsilon"]
          },
          {
            id: "mb-ch2-chromatin-telomeres",
            chapterNumber: 2,
            title: "Chromatin Architecture, Nucleosome Dynamics & Telomere Maintenance",
            shortSummary: "Higher-order nucleosome remodeling (SWI/SNF, ISWI), histone octamer charge interactions, telomerase reverse transcriptase (TERT/TERC), and shelterin complex protection.",
            readingTimeMin: 30,
            keyTerms: ["Histone tail modifications", "TERT ribonucleoprotein", "Shelterin complex", "T-loop formation", "Chromatin loops"]
          },
          {
            id: "mb-ch3-dna-topoisomerases",
            chapterNumber: 3,
            title: "DNA Topoisomerases: Mechanism, Supercoiling & Chemotherapy Targets",
            shortSummary: "Type IA, IB, and Type II topoisomerase strand passage mechanisms, linking number math (\(L_k = T_w + W_r\)), gyrase inhibitors, and camptothecin/etoposide pharmacology.",
            readingTimeMin: 28,
            keyTerms: ["Linking number", "Twist and writhe", "DNA gyrase", "Topoisomerase IIalpha", "Covalent phosphotyrosine intermediate"]
          }
        ]
      },
      {
        id: "mb-u2",
        unitNumber: 2,
        title: "Transcription & Transcriptional Regulation",
        overview: "Promoter recognition, RNA Polymerase I, II, III holoenzyme complexes, transcription factor cascades, mediator complex interactions, and elongation control.",
        chapters: [
          {
            id: "mb-ch4-prokaryotic-transcription",
            chapterNumber: 4,
            title: "Prokaryotic Transcription: Sigma Factor Switching & Termination Cascades",
            shortSummary: "Bacterial RNA polymerase core vs holoenzyme, sigma-70, sigma-32, sigma-54 promoter binding (-10/-35 elements), abortive initiation, intrinsic Rho-independent hairpins, and Rho-dependent termination.",
            readingTimeMin: 30,
            keyTerms: ["Sigma factor regulons", "Abortive cycling", "Open promoter complex", "Rho hexamer translocase", "Stem-loop terminator"]
          },
          {
            id: "mb-ch5-eukaryotic-rna-pol-ii",
            chapterNumber: 5,
            title: "Eukaryotic RNA Polymerase II Transcription & Mediator Architecture",
            shortSummary: "Pre-initiation complex assembly (TFIID, TFIIA, TFIIB, TFIIE, TFIIF, TFIIH), TATA-box binding protein (TBP), CTD heptapeptide repeat phosphorylation, and Mediator coactivation.",
            readingTimeMin: 35,
            keyTerms: ["RNA Pol II CTD phosphorylation", "Serine-5 & Serine-2 kinetics", "TFIID-TBP complex", "Mediator complex", "Enhancer-promoter looping"]
          },
          {
            id: "mb-ch6-rna-processing-splicing",
            chapterNumber: 6,
            title: "Post-Transcriptional RNA Processing: 5'-Capping, Cleavage & Spliceosome Catalysis",
            shortSummary: "7-methylguanosine 5'-5' triphosphate cap addition, CPSF/CstF polyadenylation, major U2-dependent and minor U12-dependent spliceosomes, lariat formation, and alternative splicing isoforms.",
            readingTimeMin: 32,
            keyTerms: ["Triphosphatase guanylyltransferase", "CPSF endonuclease", "U1/U2/U4/U5/U6 snRNPs", "Lariat branch point adenosine", "SR proteins and hnRNPs"]
          }
        ]
      },
      {
        id: "mb-u3",
        unitNumber: 3,
        title: "Translation & Post-Translational Regulation",
        overview: "Ribosome assembly, aminoacyl-tRNA synthetase proofreading, initiation factor dynamics, peptide elongation, termination release factors, and post-translational covalent modifications.",
        chapters: [
          {
            id: "mb-ch7-ribosome-translation",
            chapterNumber: 7,
            title: "Ribosomal Decoding, Translation Elongation & Peptidyl Transfer",
            shortSummary: "Prokaryotic 70S vs eukaryotic 80S ribosome architecture, EF-Tu/EF-G and eEF1A/eEF2 GTPase cycles, A-P-E site tRNA translocation, 23S/28S rRNA peptidyl transferase ribozyme catalysis, and codon-anticodon fidelity.",
            readingTimeMin: 35,
            keyTerms: ["Peptidyl transferase ribozyme", "EF-Tu GTPase proofreading", "Wobble hypothesis", "eIF4F cap-binding complex", "Kozak consensus sequence"]
          },
          {
            id: "mb-ch8-translational-control",
            chapterNumber: 8,
            title: "Translational Quality Control, Ribosome Stalling & Degradation",
            shortSummary: "Nonsense-mediated decay (NMD) mediated by exon junction complexes, non-stop decay, ribosome collision sensing by ZAK-alpha, and eukaryotic initiation factor eIF2-alpha phosphorylation during integrated stress response.",
            readingTimeMin: 28,
            keyTerms: ["Exon junction complex", "Nonsense-mediated mRNA decay", "eIF2-alpha kinase PERK/GCN2", "Upf1 helicase", "Ribosome-associated quality control"]
          }
        ]
      },
      {
        id: "mb-u4",
        unitNumber: 4,
        title: "Gene Regulatory Networks & Epigenetics",
        overview: "Prokaryotic operon switches, eukaryotic enhancer architecture, DNA methylation, histone covalent modifications, chromatin accessibility, and non-coding RNA networks.",
        chapters: [
          {
            id: "mb-ch9-operon-regulation",
            chapterNumber: 9,
            title: "Bacterial Operon Networks: Lac, Trp Attenuation & Arabinose Dual Switching",
            shortSummary: "Allosteric repression and CAP-cAMP catabolite activation of the lac operon, leader peptide translation and 2:3 vs 3:4 hairpin attenuation in trp operon, and AraC looping mechanics.",
            readingTimeMin: 32,
            keyTerms: ["Lac repressor tetramer", "Catabolite activator protein (CAP)", "Leader peptide translation", "Trp attenuation hairpins", "AraC dual-state regulator"]
          },
          {
            id: "mb-ch10-epigenetics-chromatin",
            chapterNumber: 10,
            title: "Epigenetic Regulation: DNA Methylation, Histone Code & Chromatin Remodeling",
            shortSummary: "DNMT1 maintenance and DNMT3A/3B de novo DNA methylation, TET-mediated 5-hydroxymethylcytosine active demethylation, histone acetyltransferases (HATs), HDACs, HMTs, and Polycomb/Trithorax complexes.",
            readingTimeMin: 35,
            keyTerms: ["CpG island hypermethylation", "TET dioxygenase", "H3K4me3 active promoter", "H3K27me3 Polycomb silencing", "Bromodomain & chromodomain readers"]
          }
        ]
      },
      {
        id: "mb-u5",
        unitNumber: 5,
        title: "DNA Repair & Recombination Mechanisms",
        overview: "Base excision repair, nucleotide excision repair, mismatch repair, homologous recombination, and non-homologous end joining.",
        chapters: [
          {
            id: "mb-ch11-dna-repair-pathways",
            chapterNumber: 11,
            title: "Excision Repair & Mismatch Proofreading Cascades (BER, NER, MMR)",
            shortSummary: "Uracil-DNA glycosylase and AP endonuclease base excision repair (BER), global genomic (GG-NER) vs transcription-coupled (TC-NER) repair of UV pyrimidine dimers, and MutS-MutL-MutH mismatch repair.",
            readingTimeMin: 34,
            keyTerms: ["Uracil DNA glycosylase", "AP site lyase", "XPA/XPC damage sensors", "CSB transcription coupling", "MutSalpha mismatch recognition"]
          },
          {
            id: "mb-ch12-homologous-recombination",
            chapterNumber: 12,
            title: "Double-Strand Break Repair: Homologous Recombination (HR) & NHEJ",
            shortSummary: "MRN complex sensing, ATM/ATR checkpoint kinase activation, 5'-to-3' resection, Rad51 nucleoprotein filament formation, D-loop invasion, Holliday junction branch migration, and Ku70/80-mediated classical NHEJ.",
            readingTimeMin: 36,
            keyTerms: ["MRN complex / CtIP resection", "Rad51 recombinase", "D-loop displacement", "Holliday junction resolvase", "Ku70/Ku80 heterodimer DNA-PKcs"]
          }
        ]
      }
    ]
  },
  {
    id: "cell-biology",
    name: "Cell Biology",
    category: "Core Molecular & Cellular",
    icon: "🔬",
    color: "#0284c7",
    shortDescription: "Lipid bilayers, membrane transport thermodynamics, cytoskeleton dynamics, vesicular trafficking, GPCR cascades, RTKs, cell cycle checkpoints, and apoptotic pathways.",
    overview: "Cell Biology examines the structural organization, dynamic organellar networks, and physiological regulatory pathways of eukaryotic cells. Key modules include fluid-mosaic membrane biophysics, active and passive solute translocators, actin-microtubule cytoskeletal molecular motors, Golgi-ER sorting signals, G-protein coupled receptors, and the molecular triggers of programmed cell death.",
    recommendedTextbooks: [
      "Molecular Biology of the Cell (Alberts et al.)",
      "Cell and Molecular Biology: Concepts and Experiments (Karp et al.)",
      "The Cell: A Molecular Approach (Cooper)"
    ],
    linkedQuestionBankId: "cell-biology",
    linkedTools: [
      { name: "Scientific Diagrams", nav: "diagrams", icon: "layers" },
      { name: "Ask BioBuddy AI", nav: "ask-ai", icon: "bot" }
    ],
    units: [
      {
        id: "cb-u1",
        unitNumber: 1,
        title: "Membrane Architecture, Biophysics & Solute Transport",
        overview: "Lipid bilayer asymmetry, membrane fluidity thermodynamics, lipid rafts, channel gating kinetics, and primary/secondary active transport mechanisms.",
        chapters: [
          {
            id: "cb-ch1-membrane-biophysics",
            chapterNumber: 1,
            title: "Membrane Structure, Lipid Rafts & Thermodynamic Fluidity",
            shortSummary: "Phosphoglycerides, sphingolipids, and cholesterol phase transitions, flippase/floppase/scramblase ATP-dependent lipid asymmetry, GPI-anchored proteins, and detergent-resistant membrane rafts.",
            readingTimeMin: 30,
            keyTerms: ["Transition temperature (Tm)", "Cholesterol buffer", "Lipid rafts & caveolae", "P-type flippase", "Glycocalyx"]
          },
          {
            id: "cb-ch2-solute-transport",
            chapterNumber: 2,
            title: "Transport Across Membranes: Ion Channels, P-Type ATPases & ABC Transporters",
            shortSummary: "Electrochemical potential gradient math (\(\Delta \mu = RT \ln([C_i]/[C_o]) + zF\Delta \Psi\)), voltage-gated K+ channel selectivity filter, Na+/K+ ATPase E1/E2 cycle, and ABCB1/MDR1 multidrug resistance pumps.",
            readingTimeMin: 34,
            keyTerms: ["Nernst-Planck equation", "P-type ATPase E1-E2 cycle", "Sodium-potassium pump stoichiometry", "SGLT1 secondary active symport", "ABC nucleotide-binding domains"]
          }
        ]
      },
      {
        id: "cb-u2",
        unitNumber: 2,
        title: "Cytoskeleton, Motor Proteins & Intracellular Motility",
        overview: "Actin microfilaments, tubulin microtubules, intermediate filaments, dynamic instability, treadmilling kinetics, and kinesin/dynein/myosin molecular motors.",
        chapters: [
          {
            id: "cb-ch3-microtubules-motors",
            chapterNumber: 3,
            title: "Microtubule Dynamic Instability & Kinesin-Dynein Directed Transport",
            shortSummary: "Alpha/beta tubulin heterodimer GTP cap hydrolysis, catastrophe and rescue kinetics, centrosomal gamma-TuRC nucleation, kinesin-1 hand-over-hand 8-nm stepping, and retrograde cytoplasmic dynein-dynactin motility.",
            readingTimeMin: 35,
            keyTerms: ["GTP cap catastrophe", "gamma-TuRC nucleation", "Kinesin hand-over-hand 8nm step", "Cytoplasmic dynein-dynactin", "Taxol and colchicine pharmacology"]
          },
          {
            id: "cb-ch4-actin-cytoskeleton",
            chapterNumber: 4,
            title: "Actin Dynamics, Treadmilling Kinetics & Myosin Crossbridge Cycling",
            shortSummary: "G-actin to F-actin polymerization kinetics, critical concentration (Cc) at barbed vs pointed ends, profilin, cofilin, Arp2/3 branched nucleation, and sliding filament myosin power-stroke mechanochemistry.",
            readingTimeMin: 32,
            keyTerms: ["Critical concentration (Cc)", "Arp2/3 branching nucleation", "Profilin and cofilin severing", "Myosin power-stroke", "Formin unbranched elongation"]
          }
        ]
      },
      {
        id: "cb-u3",
        unitNumber: 3,
        title: "Intracellular Trafficking, Secretion & Organelles",
        overview: "Signal peptides, SRP targeting, Sec61 translocon, COPI/COPII coat complexes, clathrin-mediated endocytosis, SNARE-mediated vesicle fusion, and lysosomal degradation.",
        chapters: [
          {
            id: "cb-ch5-er-translocation-cop",
            chapterNumber: 5,
            title: "Endoplasmic Reticulum Translocation, Protein Quality Control & Vesicle Budding",
            shortSummary: "N-terminal hydrophobic signal peptide recognition by SRP, GTP-dependent docking to SRP receptor, Sec61 translocon pore, BiP chaperone gating, calnexin/calreticulin cycle, and COPII anterograde vesicle assembly.",
            readingTimeMin: 34,
            keyTerms: ["Signal recognition particle (SRP)", "Sec61 translocon pore", "Calnexin-calreticulin cycle", "COPII Sar1 GTPase coat", "KDEL retrograde retrieval receptor"]
          },
          {
            id: "cb-ch6-snare-fusion-lysosomes",
            chapterNumber: 6,
            title: "SNARE-Mediated Membrane Fusion & Endolysosomal Sorting Pathways",
            shortSummary: "v-SNARE (VAMP/synaptobrevin) and t-SNARE (syntaxin/SNAP-25) 4-helix bundle zippering, Rab GTPase targeting, NSF-alphaSNAP bundle disassembly, and mannose-6-phosphate lysosomal hydrolase sorting.",
            readingTimeMin: 32,
            keyTerms: ["Trans-SNARE 4-helix bundle", "Rab-GTP tethering effectors", "NSF ATPase disassembly", "Mannose-6-phosphate receptor", "Clathrin triskelion AP2 adapter"]
          }
        ]
      },
      {
        id: "cb-u4",
        unitNumber: 4,
        title: "Signal Transduction Pathways & Cellular Communication",
        overview: "GPCR activation, heterotrimeric G-proteins, adenylate cyclase, PLC-beta/IP3/DAG/calcium signaling, Receptor Tyrosine Kinases (RTKs), Ras-MAPK cascade, and JAK-STAT pathways.",
        chapters: [
          {
            id: "cb-ch7-gpcr-signaling",
            chapterNumber: 7,
            title: "G-Protein Coupled Receptors (GPCRs), Second Messengers & Desensitization",
            shortSummary: "7-transmembrane receptor conformational shifts, G-alpha-s, G-alpha-i, G-alpha-q heterotrimeric activation, cAMP-PKA cascade, PLC-beta cleavage of PIP2 into IP3 and DAG, and GRK/beta-arrestin desensitization.",
            readingTimeMin: 36,
            keyTerms: ["Heterotrimeric G-protein cycle", "Adenylate cyclase cAMP-PKA", "Phospholipase C-beta (PLC)", "IP3 calcium mobilization & DAG-PKC", "Beta-arrestin internalization"]
          },
          {
            id: "cb-ch8-rtk-mapk-pathway",
            chapterNumber: 8,
            title: "Receptor Tyrosine Kinases (RTKs), Ras-Raf-MEK-ERK & PI3K-Akt Cascades",
            shortSummary: "Ligand-induced dimerization, trans-autophosphorylation, SH2 domain recruitment (Grb2), Sos guanine nucleotide exchange factor, Ras GTPase activation, Raf-MEK-ERK phosphorylation cascade, and PI3K-Akt-mTOR survival signaling.",
            readingTimeMin: 36,
            keyTerms: ["Receptor dimerization and autophosphorylation", "Grb2-Sos complex", "Ras GTPase binary switch", "MEK1/2 and ERK1/2 kinase cascade", "PI3K-Akt-mTOR survival axis"]
          }
        ]
      },
      {
        id: "cb-u5",
        unitNumber: 5,
        title: "Cell Cycle, Apoptosis & Oncogenesis",
        overview: "Cyclin-CDK oscillation, restriction point control, retinoblastoma protein (Rb), p53 surveillance, intrinsic vs extrinsic apoptosis, and cancer hallmarking.",
        chapters: [
          {
            id: "cb-ch9-cell-cycle-cdk",
            chapterNumber: 9,
            title: "Cell Cycle Oscillators: Cyclin-CDK Complexes & Checkpoint Enforcement",
            shortSummary: "Cyclin D-CDK4/6 phosphorylation of Rb, E2F release at the restriction point, Cyclin E-CDK2 in G1/S transition, CAK phosphorylation vs Wee1/Cdc25 regulation of Cyclin B-CDK1 (MPF), and spindle assembly checkpoint (SAC).",
            readingTimeMin: 35,
            keyTerms: ["Cyclin-dependent kinase (CDK)", "Retinoblastoma (Rb) phosphorylation", "Wee1 kinase and Cdc25 phosphatase", "Anaphase-promoting complex (APC/C)", "Mad2-BubR1 spindle checkpoint"]
          },
          {
            id: "cb-ch10-apoptosis-mechanisms",
            chapterNumber: 10,
            title: "Programmed Cell Death: Intrinsic Mitochondrial & Extrinsic Death Receptor Apoptosis",
            shortSummary: "Bcl-2 family balance (Bax/Bak vs Bcl-2/Bcl-xL), cytochrome c release, Apaf-1 apoptosome formation, procaspase-9 activation, FasL/Fas-induced DISC assembly with FADD and caspase-8, and executioner caspase-3/7 cleavage cascades.",
            readingTimeMin: 35,
            keyTerms: ["Bax/Bak pore formation", "Cytochrome c and Apaf-1 apoptosome", "Initiator Caspase-9 & Caspase-8", "Executioner Caspase-3 cleavage", "Smac/DIABLO and IAP inhibition"]
          }
        ]
      }
    ]
  }
];

console.log('Template subjects catalog configured with core molecular and cell biology.');
