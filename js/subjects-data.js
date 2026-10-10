/**
 * BioBuddy - 30 Subject Biotechnology Academic Database
 * Scalable data structure for university biotechnology students.
 */

window.BIOBUDDY_CATEGORIES = [
  "All",
  "Core Molecular & Cellular",
  "Applied & Industrial",
  "Medical & Healthcare",
  "Agricultural & Environmental",
  "Microbial & Systems",
  "Computational & Bioethics"
];

window.BIOBUDDY_SUBJECTS = [
  /* 1. Molecular Biology */
  {
    id: "molecular-biology",
    name: "Molecular Biology",
    category: "Core Molecular & Cellular",
    icon: "🧬",
    shortDescription: "Central dogma, DNA replication, transcriptional controls, chromatin architecture, and molecular cloning techniques.",
    topicCount: 10,
    overview: "Molecular Biology examines the molecular basis of biological activity within cells, centering on DNA, RNA, protein biosynthesis, and gene regulation cascades. It forms the foundational bedrock of all modern biotechnology disciplines.",
    shortNotes: "Central Dogma (DNA -> RNA -> Protein). DNA is double helical B-form (Watson-Crick). Semiconservative replication requires DNA polymerases, helicase, and primase. Transcription utilizes RNA Polymerase holoenzymes. Translation decodes triplet codons at 70S/80S ribosomes.",
    topics: [
      {
        title: "DNA Structure",
        shortNote: "Double helix composed of antiparallel polynucleotide chains held by Watson-Crick hydrogen bonding (A=T, G≡C). B-DNA features 10.5 base pairs per helical turn with major and minor grooves.",
        importantPoints: ["Antiparallel 5' to 3' orientation", "Purine-pyrimidine complementary pairing", "Major and minor grooves mediate protein binding", "Chargaff's stoichiometric rules apply"],
        relatedTechniques: ["X-ray crystallography", "UV spectrophotometry (A260/A280)", "Agarose gel electrophoresis"]
      },
      {
        title: "DNA Replication",
        shortNote: "Semiconservative process initiated at origins of replication. Leading strand synthesis is continuous, while lagging strand synthesis produces Okazaki fragments catalyzed by DNA Polymerase III/delta.",
        importantPoints: ["RNA primers synthesized by primase", "Helicase unwinds the double helix", "DNA ligase seals phosphodiester nicks", "Proofreading occurs via 3' to 5' exonuclease"],
        relatedTechniques: ["Pulse-chase labeling", "BrdU incorporation assay", "In vitro replication assays"]
      },
      {
        title: "Transcription",
        shortNote: "RNA synthesis catalyzed by RNA Polymerases copying the antisense template strand. Governed by promoters (TATA box, Pribnow box), sigma factors, and transcription factors.",
        importantPoints: ["Promoter recognition and open complex formation", "No primer required for initiation", "Elongation in 5' to 3' direction", "Rho-dependent and Rho-independent termination in prokaryotes"],
        relatedTechniques: ["Run-on transcription", "Electrophoretic Mobility Shift Assay (EMSA)", "RT-qPCR"]
      },
      {
        title: "RNA Processing",
        shortNote: "Post-transcriptional modifications in eukaryotes: 5' 7-methylguanosine capping, 3' polyadenylation, and snRNP-mediated splicing of introns to yield mature mRNA.",
        importantPoints: ["5' cap protects from 5' exonucleases and assists ribosome binding", "Poly-A tail regulates stability and nuclear export", "Spliceosome recognizes GU-AG consensus splice sites", "Alternative splicing increases proteomic diversity"],
        relatedTechniques: ["Northern blotting", "RACE-PCR", "RNA-Seq"]
      },
      {
        title: "Translation",
        shortNote: "Ribosomal synthesis of polypeptide chains based on mRNA codons. Initiated at AUG by initiator tRNA-Met/fMet, elongated via EF-Tu/EF-G, and terminated by release factors.",
        importantPoints: ["Shine-Dalgarno / Kozak consensus sequence recognition", "A, P, and E ribosomal sites", "Peptidyl transferase activity is a ribozyme (23S/28S rRNA)", "GTP hydrolysis drives translocation"],
        relatedTechniques: ["Polysome profiling", "In vitro translation kits", "Western blotting"]
      },
      {
        title: "Gene Regulation",
        shortNote: "Control of gene expression through operons in prokaryotes (Lac, Trp) and combinatorial chromatin remodeling, enhancers, and epigenetic marks in eukaryotes.",
        importantPoints: ["Lac operon exhibits negative and catabolite repression", "Trp operon features attenuation mechanisms", "Enhancers loop to interact with core promoters via Mediator", "CpG methylation correlates with gene silencing"],
        relatedTechniques: ["ChIP-qPCR", "Luciferase reporter assay", "DNase I footprinting"]
      },
      {
        title: "Mutations",
        shortNote: "Heritable changes in nucleotide sequence categorized as point mutations (silent, missense, nonsense), frameshifts, duplications, and chromosomal rearrangements.",
        importantPoints: ["Transitions (purine to purine) vs Transversions (purine to pyrimidine)", "Nonsense mutations generate premature stop codons", "Indels shift open reading frames", "Caused by replication errors or mutagenic agents"],
        relatedTechniques: ["Ames test", "Sanger sequencing", "Mismatch cleavage assay"]
      },
      {
        title: "DNA Repair",
        shortNote: "Cellular pathways counteracting DNA damage, including Base Excision Repair (BER), Nucleotide Excision Repair (NER), Mismatch Repair (MMR), and Homologous Recombination (HR).",
        importantPoints: ["BER uses DNA glycosylases for oxidative damage", "NER removes bulky UV-induced pyrimidine dimers", "MMR rectifies post-replicative mismatches", "Non-homologous end joining (NHEJ) is error-prone"],
        relatedTechniques: ["Comet assay (Single-cell gel electrophoresis)", "gamma-H2AX foci immunofluorescence", "Host-cell reactivation assay"]
      },
      {
        title: "PCR (Polymerase Chain Reaction)",
        shortNote: "Exponential enzymatic amplification of target DNA in three cyclic thermal steps: denaturation (94°C), primer annealing (50-65°C), and extension (72°C) via thermostable Taq/Pfu polymerase.",
        importantPoints: ["Amplification follows 2^n kinetics", "Thermostable polymerases resist heat denaturation", "Annealing temperature determined by primer Tm", "Taq adds a 3' adenine overhang; Pfu possesses proofreading"],
        relatedTechniques: ["RT-PCR", "Quantitative Real-Time PCR (qPCR)", "Digital droplet PCR (ddPCR)"]
      },
      {
        title: "Recombinant DNA Technology",
        shortNote: "In vitro molecular assembly combining DNA fragments using restriction endonucleases, plasmid cloning vectors, and T4 DNA ligase followed by bacterial transformation.",
        importantPoints: ["Type II restriction endonucleases cleave at palindromes", "Plasmids contain MCS, origin, and selectable markers", "Blue-white screening utilizes alpha-complementation of LacZ", "Competent cells take up DNA via heat shock or electroporation"],
        relatedTechniques: ["Alkaline lysis plasmid miniprep", "Restriction digest mapping", "Colony PCR screening"]
      }
    ],
    diagrams: [
      { title: "B-DNA Double Helix Model", description: "Shows antiparallel sugar-phosphate backbone, major and minor grooves, base pairing spacing (0.34 nm rise, 3.4 nm pitch)." },
      { title: "Prokaryotic Lac Operon Architecture", description: "Promoter, operator, LacZYA structural genes, CAP-cAMP binding site, and LacI repressor dynamics under glucose/lactose variations." },
      { title: "PCR Thermal Cycling Stages", description: "Three-step temperature schematic demonstrating denaturation (95°C), annealing (55°C), and extension (72°C)." }
    ],
    laboratoryTechniques: [
      { title: "Agarose Gel Electrophoresis", description: "Separation of nucleic acid fragments based on charge-to-mass ratio using TAE/TBE buffer and ethidium bromide or GelRed visualization." },
      { title: "Plasmid DNA Isolation (Alkaline Lysis)", description: "Lysis of cells with SDS/NaOH, neutralization with potassium acetate to precipitate genomic DNA, recovering plasmid in supernatant." },
      { title: "Sanger Dideoxy Chain Termination", description: "Sequencing employing fluorescent ddNTP terminators and capillary electrophoresis." }
    ],
    experiments: [
      { title: "Isolation of Genomic DNA from Bacteria", objective: "Lyse cells, digest cellular proteins with Proteinase K, and precipitate high-molecular-weight DNA with ice-cold isopropanol.", protocol: "1. Harvest cells at OD600 ~0.8. 2. Incubate with lysis buffer and lysozyme. 3. Treat with Proteinase K. 4. Chloroform extraction. 5. Ethanol precipitation." },
      { title: "PCR Amplification of 16S rRNA Gene", objective: "Amplify the ~1500 bp bacterial 16S ribosomal RNA gene using universal 27F and 1492R primers.", protocol: "1. Prepare 25 uL master mix (dNTPs, buffer, primers, Taq). 2. Add template DNA. 3. Thermocycle 30 rounds. 4. Analyze on 1% agarose gel." }
    ],
    mcqs: [
      {
        question: "Which enzyme is responsible for synthesizing RNA primers during prokaryotic DNA replication?",
        options: ["DNA Polymerase I", "DNA Primase (DnaG)", "DNA Polymerase III", "RNA Polymerase II"],
        correct: 1,
        explanation: "DnaG is the bacterial RNA primase that synthesizes short 10-12 nucleotide RNA primers required by DNA Polymerase III."
      },
      {
        question: "In the Lac operon, allolactose acts as a(n):",
        options: ["Corepressor", "Inducer", "Activator", "Apoenzyme"],
        correct: 1,
        explanation: "Allolactose binds to the LacI repressor protein, causing a conformational change that prevents it from binding the operator."
      }
    ],
    vivaQuestions: [
      {
        question: "Why does DNA replication require an RNA primer rather than starting de novo?",
        answer: "DNA polymerases require a free 3'-OH group to attach the incoming deoxynucleotide triphosphate; they cannot initiate synthesis de novo like RNA polymerases."
      },
      {
        question: "What is the difference between Taq polymerase and Pfu polymerase in molecular cloning?",
        answer: "Taq lacks 3' to 5' exonuclease proofreading activity and generates 3'-A overhangs. Pfu possesses proofreading, resulting in 10-fold higher fidelity and blunt ends."
      }
    ],
    researchPapers: [
      { title: "Molecular Structure of Nucleic Acids: A Structure for Deoxyribose Nucleic Acid", authors: "Watson, J.D., Crick, F.H.C.", journal: "Nature", year: 1953, note: "Landmark paper introducing the double helix model." },
      { title: "Specific Enzymatic Amplification of DNA In Vitro: The Polymerase Chain Reaction", authors: "Mullis, K., et al.", journal: "Cold Spring Harb Symp Quant Biol", year: 1986, note: "Pioneering paper describing the PCR method." }
    ]
  },

  /* 2. Cell Biology */
  {
    id: "cell-biology",
    name: "Cell Biology",
    category: "Core Molecular & Cellular",
    icon: "🔬",
    shortDescription: "Cellular architecture, fluid mosaic membranes, organelle dynamics, cytoskeleton, cell division, and intracellular signaling.",
    topicCount: 10,
    overview: "Cell Biology explores the fundamental unit of life. It details the structural organization, bioenergetics of mitochondria/chloroplasts, transport vesicles, cytoskeletal tracks, and signal transduction cascades regulating cell survival and division.",
    shortNotes: "Plasma membrane conforms to Singer-Nicolson Fluid Mosaic model. Mitochondria and chloroplasts originated via endosymbiosis. Endomembrane trafficking proceeds ER -> Golgi -> Lysosome/Secretory vesicles. Cyclin-CDK complexes drive cell cycle checkpoints.",
    topics: [
      {
        title: "Cell Structure",
        shortNote: "Prokaryotic vs eukaryotic compartmentalization. Eukaryotes possess membrane-bound organelles, linear chromosomes bound by histones, and endomembrane systems.",
        importantPoints: ["High surface-area-to-volume ratio", "Nucleus encloses genetic material with double-membrane envelope", "Cytosol provides biochemical reaction milieu", "Prokaryotes lack internal organellar compartmentalization"],
        relatedTechniques: ["Transmission Electron Microscopy (TEM)", "Subcellular fractionation", "Confocal fluorescence microscopy"]
      },
      {
        title: "Cell Membrane",
        shortNote: "Phospholipid bilayer with embedded integral and peripheral proteins conforming to the Fluid Mosaic Model. Exhibits selective permeability and maintains membrane potential.",
        importantPoints: ["Amphipathic phosphoglycerides and sphingolipids", "Cholesterol buffers membrane fluidity across temperatures", "Lipid rafts enrich signaling receptors", "Asymmetric distribution of phosphatidylserine (inner leaflet)"],
        relatedTechniques: ["FRAP (Fluorescence Recovery After Photobleaching)", "Freeze-fracture electron microscopy", "Liposome reconstitution"]
      },
      {
        title: "Membrane Transport",
        shortNote: "Passive transport (simple diffusion, facilitated diffusion) and active transport (primary ATP-driven pumps, secondary cotransporters) governing ion/nutrient fluxes.",
        importantPoints: ["Na+/K+ ATPase maintains electrochemical gradient (3 Na+ out, 2 K+ in)", "Aquaporins facilitate rapid water osmosis", "SGLT1 represents secondary active symport", "Ion channels open via voltage or ligand gating"],
        relatedTechniques: ["Patch-clamp electrophysiology", "Fluorescent calcium indicator imaging", "Ussing chamber transport assay"]
      },
      {
        title: "Organelles",
        shortNote: "Specialized intracellular compartments: Endoplasmic Reticulum (protein/lipid synthesis), Golgi (glycosylation/sorting), Mitochondria (ATP synthesis), and Lysosomes (autophagy/degradation).",
        importantPoints: ["Rough ER studded with ribosomes for secretory proteins", "Golgi cisternae possess cis-to-trans polarity", "Mitochondrial inner membrane houses oxidative phosphorylation complexes", "Lysosomal acid hydrolases function optimally at pH 4.5-5.0"],
        relatedTechniques: ["Differential centrifugation", "Organelle-targeted fluorescent dyes (MitoTracker, LysoTracker)", "Immunogold labeling"]
      },
      {
        title: "Cytoskeleton",
        shortNote: "Filamentous protein network comprising Microfilaments (actin), Intermediate Filaments (keratins, lamins), and Microtubules (alpha/beta tubulin) providing mechanical integrity.",
        importantPoints: ["Actin filaments drive cell motility, cytokinesis, and phagocytosis", "Microtubules form mitotic spindle and tracks for kinesin/dynein", "Intermediate filaments provide tensile strength against shearing", "Dynamic instability characterized by GTP-cap hydrolysis on microtubules"],
        relatedTechniques: ["Phalloidin staining of F-actin", "TIRF microscopy", "In vitro motility assays"]
      },
      {
        title: "Cell Cycle",
        shortNote: "Ordered series of events: G1 (growth), S (DNA synthesis), G2 (preparation), and M phase (mitosis), governed by Cyclin-CDK complexes and surveillance checkpoints.",
        importantPoints: ["Restriction point in G1 commits cell to division", "Cyclin D-CDK4/6 phosphorylates Rb protein", "p53 acts as guardian of genome pausing at G1/S upon DNA damage", "Spindle assembly checkpoint (SAC) verifies kinetochore attachment"],
        relatedTechniques: ["Propidium iodide flow cytometry (cell cycle profiling)", "BrdU/EdU click chemistry", "BrdU pulse-labeling"]
      },
      {
        title: "Mitosis",
        shortNote: "Nuclear division producing two genetically identical diploid daughter cells through Prophase, Prometaphase, Metaphase, Anaphase, and Telophase.",
        importantPoints: ["Chromosomes condense during prophase", "Nuclear envelope breaks down in prometaphase", "Metaphase plate alignment via bipolar spindle tension", "Cohesin cleavage by separase triggers sister chromatid separation in anaphase"],
        relatedTechniques: ["Live-cell spinning disk confocal imaging", "Giemsa karyotyping", "Immunostaining for alpha-tubulin and CENP-A"]
      },
      {
        title: "Meiosis",
        shortNote: "Two successive nuclear divisions yielding four haploid gametes with genetic recombination occurring during Prophase I (crossing over).",
        importantPoints: ["Synaptonemal complex forms during pachytene", "Chiasmata represent sites of homologous crossing over", "Reductional division occurs in Meiosis I (homolog separation)", "Equational division occurs in Meiosis II (chromatid separation)"],
        relatedTechniques: ["Squash preparation of grasshopper/onion flower buds", "FISH (Fluorescence in situ hybridization)", "Comparative genomic hybridization"]
      },
      {
        title: "Apoptosis",
        shortNote: "Programmed cell death characterized by cell shrinkage, membrane blebbing, chromatin condensation, and caspase cascade activation without provoking inflammation.",
        importantPoints: ["Intrinsic pathway triggered by cytochrome c release from mitochondria", "Bcl-2 family balances pro-apoptotic (Bax/Bak) and anti-apoptotic proteins", "Extrinsic pathway initiated by FasL/TNF binding death receptors", "Executioner caspases-3 and 7 cleave cellular substrates"],
        relatedTechniques: ["Annexin V / PI staining", "TUNEL assay", "DNA fragmentation laddering assay"]
      },
      {
        title: "Cell Signaling",
        shortNote: "Intercellular communication pathways including GPCRs, Receptor Tyrosine Kinases (RTKs), second messengers (cAMP, IP3, DAG, Ca2+), and MAPK phosphorylation cascades.",
        importantPoints: ["Ligand binding induces receptor dimerization or conformational change", "Heterotrimeric G proteins dissociate into G-alpha and G-beta/gamma", "RTKs autophosphorylate on tyrosine residues recruiting SH2 domain proteins", "Cross-talk ensures coordinated cellular responses"],
        relatedTechniques: ["Western blotting for phospho-proteins", "FRET biosensors", "ELISA for cytokine signaling"]
      }
    ],
    diagrams: [
      { title: "Fluid Mosaic Plasma Membrane", description: "Bilayer with phospholipids, cholesterol, integral glycoproteins, peripheral proteins, and oligosaccharide glycocalyx." },
      { title: "Mitochondrial Ultrastructure & OXPHOS", description: "Outer membrane, intermembrane space proton gradient, inner folded cristae, and ATP synthase complexes." },
      { title: "Intrinsic vs Extrinsic Apoptotic Cascades", description: "Mitochondrial cytochrome c apoptosome pathway contrasted with Fas/FasL death-domain caspase-8 signaling." }
    ],
    laboratoryTechniques: [
      { title: "Flow Cytometry (FACS)", description: "Laser-based interrogation of cell size (FSC), granularity (SSC), and fluorophore-tagged surface/intracellular markers." },
      { title: "Immunofluorescence Microscopy", description: "Detection of specific cytoskeletal and organellar antigens using primary and fluorophore-conjugated secondary antibodies." },
      { title: "Subcellular Organelle Fractionation", description: "Differential centrifugation of cell homogenates to isolate nuclear, mitochondrial, microsomal, and cytosolic fractions." }
    ],
    experiments: [
      { title: "Study of Mitosis in Onion Root Tip Cells", objective: "Identify mitotic stages (prophase, metaphase, anaphase, telophase) in acetocarmine squashes of Allium cepa root meristems.", protocol: "1. Fix root tips in Carnoy's fluid. 2. Hydrolyze in 1N HCl at 60°C. 3. Stain with 2% acetocarmine. 4. Squash under coverslip and observe at 400x." },
      { title: "Cell Viability Assay via Trypan Blue Exclusion", objective: "Differentiate live cells with intact membranes from dead cells with compromised membranes using a hemocytometer.", protocol: "1. Mix cell suspension 1:1 with 0.4% trypan blue. 2. Load into hemocytometer. 3. Count clear (viable) vs blue (non-viable) cells." }
    ],
    mcqs: [
      {
        question: "During which phase of the eukaryotic cell cycle does DNA replication take place?",
        options: ["G1 Phase", "S Phase", "G2 Phase", "M Phase"],
        correct: 1,
        explanation: "The S (Synthesis) phase is dedicated to replicating genomic DNA and centrosomes."
      },
      {
        question: "Release of cytochrome c from mitochondria into the cytosol activates which apoptotic initiator?",
        options: ["Caspase-8", "Apaf-1 / Caspase-9", "Caspase-3", "Perforin"],
        correct: 1,
        explanation: "Cytochrome c binds to Apaf-1 in the presence of dATP to assemble the apoptosome, which recruits and activates initiator Caspase-9."
      }
    ],
    vivaQuestions: [
      {
        question: "How does cholesterol influence membrane fluidity at high versus low temperatures?",
        answer: "At high temperatures, cholesterol restricts phospholipid fatty acid movement, decreasing fluidity. At low temperatures, it prevents tight packing and crystallization, maintaining fluidity."
      },
      {
        question: "What is the biochemical basis of the Trypan Blue exclusion test?",
        answer: "Viable cells have intact plasma membranes that exclude the negatively charged diazo dye Trypan Blue, remaining clear; non-viable cells with damaged membranes take up the dye and appear blue."
      }
    ],
    researchPapers: [
      { title: "The Fluid Mosaic Model of the Structure of Cell Membranes", authors: "Singer, S.J., Nicolson, G.L.", journal: "Science", year: 1972, note: "Pioneering membrane dynamics model." },
      { title: "Apoptosis: A Basic Biological Phenomenon with Wide-ranging Implications in Tissue Kinetics", authors: "Kerr, J.F., Wyllie, A.H., Currie, A.R.", journal: "Br J Cancer", year: 1972, note: "Foundational paper defining apoptosis." }
    ]
  },

  /* 3. Biotechnology (General / Applied Principles) */
  {
    id: "biotechnology",
    name: "Biotechnology",
    category: "Applied & Industrial",
    icon: "🌱",
    shortDescription: "Integrated application of biochemistry, microbiology, and chemical engineering to exploit organisms for industrial, agricultural, and clinical goods.",
    topicCount: 10,
    overview: "Biotechnology synthesizes cellular and biomolecular processes to develop cutting-edge technologies and products that improve human health, agricultural yields, and environmental sustainability. It spans red (medical), green (agricultural), white (industrial), and blue (marine) domains.",
    shortNotes: "Biotechnology bridges biology and engineering. Key milestones include recombinant insulin production (1978), animal cloning (Dolly the sheep, 1996), and CRISPR gene editing (2012). Process pipeline involves upstream strain development and downstream purification.",
    topics: [
      {
        title: "Recombinant DNA Technology",
        shortNote: "Cutting, splicing, and cloning genetic sequences across organismal boundaries using restriction enzymes and plasmid or viral vectors.",
        importantPoints: ["Molecular scissors (endonucleases) and glue (ligases)", "Transformation of host organisms", "Selection via antibiotic resistance markers", "Expression under strong inducible promoters"],
        relatedTechniques: ["Gene cloning", "Southern blot validation", "Transformation efficiency assays"]
      },
      {
        title: "Genetic Engineering",
        shortNote: "Direct manipulation of an organism's genes using biotechnology to modify phenotype, introduce novel traits, or eliminate pathological mutations.",
        importantPoints: ["Site-directed mutagenesis", "Transgene insertion protocols", "Knock-out and knock-in genetic models", "Zinc-finger nucleases, TALENs, and CRISPR-Cas9"],
        relatedTechniques: ["Electroporation", "Microinjection", "CRISPR-Cas9 ribonucleoprotein delivery"]
      },
      {
        title: "Tissue Culture",
        shortNote: "Aseptic growth of cells, tissues, or organs in vitro on nutrient-rich artificial media under controlled temperature and photoperiod conditions.",
        importantPoints: ["Totipotency of plant cells", "Callus induction and organogenesis", "Hormonal control via auxin-cytokinin ratios", "Primary animal cell culture vs immortalized cell lines"],
        relatedTechniques: ["Biosafety cabinet laminar flow maintenance", "Trypsinization / cell passaging", "Cryopreservation in DMSO"]
      },
      {
        title: "Fermentation",
        shortNote: "Biochemical conversion of organic substrates into acids, alcohols, or complex secondary metabolites through microbial or enzymatic pathways.",
        importantPoints: ["Batch, fed-batch, and continuous fermentation modes", "Primary metabolites (growth-associated) vs secondary metabolites (idiophase)", "Aerobic vs anaerobic fermentations", "Submerged vs solid-state fermentation"],
        relatedTechniques: ["HPLC metabolite profiling", "Off-gas mass spectrometry", "Biomass dry weight determination"]
      },
      {
        title: "Bioreactors",
        shortNote: "Engineered vessels providing optimal physicochemical environments (pH, dissolved oxygen, temperature, agitation) for microbial or cell culture bioprocessing.",
        importantPoints: ["Stirred-tank bioreactor impeller and sparger design", "Airlift bioreactors for shear-sensitive mammalian cells", "Scale-up criteria: volumetric mass transfer coefficient (kLa)", "Sterilization-in-place (SIP) and cleaning-in-place (CIP) protocols"],
        relatedTechniques: ["Dissolved oxygen probe calibration", "kLa measurement by dynamic gassing-out", "Foam control systems"]
      },
      {
        title: "Industrial Biotechnology",
        shortNote: "White biotechnology utilizing enzymes and microbes to manufacture bulk chemicals, biofuels (bioethanol, biodiesel), bioplastics (PHA, PLA), and detergent enzymes.",
        importantPoints: ["Immobilized enzyme systems enhance thermal stability and reuse", "Biocatalysis replaces harsh organic synthesis routes", "Lignocellulosic biomass valorization", "Carbon footprint reduction in chemical manufacturing"],
        relatedTechniques: ["Enzyme immobilization in calcium alginate beads", "Gas chromatography-FID for biofuel analysis", "Thermostability assays"]
      },
      {
        title: "Medical Biotechnology",
        shortNote: "Red biotechnology applied to pharmaceutical manufacturing, diagnostic assays, recombinant therapeutics, monoclonal antibodies, and gene therapy vectors.",
        importantPoints: ["Recombinant human insulin and erythropoietin", "Monoclonal antibodies via hybridoma and CHO cell platforms", "AAV vectors in in vivo gene therapies", "Point-of-care rapid molecular diagnostics"],
        relatedTechniques: ["Enzyme-Linked Immunosorbent Assay (ELISA)", "Surface Plasmon Resonance (SPR)", "Cell-based potency assays"]
      },
      {
        title: "Plant Biotechnology",
        shortNote: "Green biotechnology applying genetic transformation, marker-assisted selection, and tissue culture to breed disease-resistant and nutrient-fortified crops.",
        importantPoints: ["Agrobacterium tumefaciens mediated T-DNA transfer", "Bt crops expressing Bacillus thuringiensis endotoxins", "Golden Rice biofortified with beta-carotene", "Herbicide tolerance (glyphosate-resistant EPSPS)"],
        relatedTechniques: ["Floral dip transformation in Arabidopsis", "GUS histochemical staining", "Marker-assisted PCR selection"]
      },
      {
        title: "Animal Biotechnology",
        shortNote: "Manipulation of animal genomes and cell systems for biopharming, transgenic livestock, reproductive technologies (IVF, ICSI), and disease models.",
        importantPoints: ["Somatic Cell Nuclear Transfer (SCNT) cloning", "Production of human therapeutic proteins in goat/cow milk (pharming)", "Embryonic stem cell derivation", "Transgenic animal disease models (NOD-SCID mice)"],
        relatedTechniques: ["Micromanipulation for pronuclear microinjection", "Embryo cryopreservation", "Karyotyping of transgenic lines"]
      },
      {
        title: "Environmental Biotechnology",
        shortNote: "Gray biotechnology harnessing biological agents for wastewater treatment, oil spill bioremediation, heavy metal phytoremediation, and bioleaching of ores.",
        importantPoints: ["Activated sludge process in municipal wastewater plants", "Microbial degradation of petroleum hydrocarbons by Pseudomonas", "Hyperaccumulating plants for heavy metal extraction", "Methanogenic anaerobic digestion generating biogas"],
        relatedTechniques: ["Biological Oxygen Demand (BOD) testing", "Chemical Oxygen Demand (COD) titrations", "16S metagenomic profiling of contaminated soils"]
      }
    ],
    diagrams: [
      { title: "Standard Stirred-Tank Bioreactor Anatomy", description: "Baffles, Rushton turbine impellers, sparger, cooling jacket, pH and DO probes, and exhaust condenser." },
      { title: "Agrobacterium-Mediated Plant Transformation", description: "Ti-plasmid vir gene induction, T-DNA excision, transfer to plant nucleus, and regeneration via hormone ratios." },
      { title: "Monoclonal Antibody Hybridoma Production", description: "Immunization, spleen B-cell fusion with myeloma cells, HAT medium selection, and ELISA screening." }
    ],
    laboratoryTechniques: [
      { title: "Enzyme Immobilization in Alginate", description: "Entrapping invertase or yeast cells into calcium alginate beads for continuous bioreactor conversion." },
      { title: "BOD5 Assay for Water Quality", description: "Incubation of diluted wastewater samples at 20°C for 5 days to determine microbial oxygen consumption." },
      { title: "Plant Tissue Culture Initiation", description: "Surface sterilization of nodal explants and inoculation onto Murashige and Skoog (MS) medium with vitamins." }
    ],
    experiments: [
      { title: "Microbial Production of Citric Acid via Aspergillus niger", objective: "Ferment sucrose medium with A. niger and quantify citric acid output by titration against 0.1 N NaOH.", protocol: "1. Prepare fermentation medium with 15% sucrose. 2. Inoculate A. niger spores. 3. Shake flask culture for 7 days at 30°C. 4. Filter mycelia and titrate broth." },
      { title: "Immobilization of Yeast Cells in Calcium Alginate", objective: "Produce stable biocatalytic beads to demonstrate continuous sucrose inversion.", protocol: "1. Mix yeast slurry with 2% sodium alginate. 2. Drop into 0.1 M CaCl2 using syringe. 3. Cure beads for 1 hour. 4. Pack into column and test sugar conversion." }
    ],
    mcqs: [
      {
        question: "In plant tissue culture, high cytokinin-to-auxin ratio favors the induction of:",
        options: ["Root formation (Rhizogenesis)", "Shoot formation (Caulogenesis)", "Callus maintenance without organogenesis", "Programmed cell death"],
        correct: 1,
        explanation: "In Skoog and Miller's classic experiments, a high cytokinin to auxin ratio induces shoot differentiation, while high auxin favors rooting."
      },
      {
        question: "Which microorganism is commercially exploited for the production of vinegar (acetic acid)?",
        options: ["Saccharomyces cerevisiae", "Acetobacter aceti", "Corynebacterium glutamicum", "Clostridium acetobutylicum"],
        correct: 1,
        explanation: "Acetobacter aceti oxidizes ethanol into acetic acid aerobically during vinegar fermentation."
      }
    ],
    vivaQuestions: [
      {
        question: "What is the function of baffles in a stirred-tank bioreactor?",
        answer: "Baffles prevent vortex formation at high agitation speeds, promote turbulent mixing, and improve the volumetric oxygen transfer coefficient (kLa)."
      },
      {
        question: "Explain the difference between primary and secondary metabolites with examples.",
        answer: "Primary metabolites (e.g., ethanol, lactic acid) are produced during the exponential growth phase and are essential for cellular growth. Secondary metabolites (e.g., penicillin, streptomycin) are synthesized during the stationary phase (idiophase) and often serve ecological defense roles."
      }
    ],
    researchPapers: [
      { title: "Expression in Escherichia coli of Chemically Synthesized Genes for Human Insulin", authors: "Goeddel, D.V., et al.", journal: "Proc Natl Acad Sci USA", year: 1979, note: "Pioneering milestone in commercial medical biotechnology." },
      { title: "Continuous Cultures of Fused Cells Secreting Antibody of Predefined Specificity", authors: "Kohler, G., Milstein, C.", journal: "Nature", year: 1975, note: "Original description of the hybridoma technique." }
    ]
  },

  /* 4. Microbiology */
  {
    id: "microbiology",
    name: "Microbiology",
    category: "Microbial & Systems",
    icon: "🧫",
    shortDescription: "Bacterial anatomy, growth kinetics, cultivation, physical and chemical sterilization, Gram staining, antibiotics, and virology.",
    topicCount: 10,
    overview: "Microbiology explores the biology of microscopic organisms, including bacteria, archaea, viruses, fungi, and protozoa. Understanding microbial metabolism, pathogenicity, and genetic exchange is foundational to industrial bioprocesses and clinical therapies.",
    shortNotes: "Bacteria reproduce predominantly by binary fission. Growth curve consists of lag, log (exponential), stationary, and decline phases. Gram-positive bacteria have thick peptidoglycan with teichoic acid; Gram-negative have outer membrane with LPS. Autoclaving operates at 121°C, 15 psi for 15-20 min.",
    topics: [
      {
        title: "Bacterial Structure",
        shortNote: "Prokaryotic anatomy featuring peptidoglycan cell walls, plasma membranes, nucleoid, 70S ribosomes, flagella for motility, and capsule for immune evasion.",
        importantPoints: ["Peptidoglycan made of alternating NAG and NAM cross-linked by peptides", "Flagella driven by proton motive force rotary motor", "Capsule prevents phagocytosis and desiccation", "Plasmids confer non-essential advantageous traits"],
        relatedTechniques: ["Negative staining with India ink", "Flagella staining", "Scanning Electron Microscopy"]
      },
      {
        title: "Bacterial Growth",
        shortNote: "Population increase following binary fission characterized by standard batch growth phases: lag, log/exponential, stationary, and death/decline.",
        importantPoints: ["Generation time (doubling time) calculated during log phase", "Stationary phase triggered by nutrient depletion and toxic accumulation", "Batch culture vs continuous chemostat culture", "Environmental factors: pH, temperature, osmolarity, oxygen tolerance"],
        relatedTechniques: ["Spectrophotometric OD600 monitoring", "Viable plate counting (CFU/mL)", "Direct Petroff-Hausser counting chamber"]
      },
      {
        title: "Culture Media",
        shortNote: "Formulations containing carbon, nitrogen, mineral salts, and buffering agents formulated as defined (synthetic), complex, selective, or differential media.",
        importantPoints: ["Nutrient agar is a general complex growth medium", "MacConkey agar is selective (bile salts/crystal violet) and differential (lactose)", "Blood agar tests alpha, beta, and gamma hemolytic capabilities", "Enrichment broth selectively boosts low-abundance pathogens"],
        relatedTechniques: ["Streak-plate isolation for single colonies", "Spread-plate technique", "Pour-plate enumeration"]
      },
      {
        title: "Sterilization",
        shortNote: "Complete destruction or removal of all viable microorganisms and bacterial endospores using physical (heat, radiation, filtration) or chemical agents.",
        importantPoints: ["Moist heat autoclaving: 121°C at 15 psi for 15-20 minutes", "Dry heat hot air oven: 160-170°C for 2 hours", "Membrane filtration (0.22 um pore size) for heat-labile liquids", "UV radiation (254 nm) induces thymine dimers on work surfaces"],
        relatedTechniques: ["Biological indicators (Bacillus stearothermophilus spores)", "HEPA filtration integrity testing", "Chemical indicator autoclave tape"]
      },
      {
        title: "Staining Techniques",
        shortNote: "Microscopy preparation methods utilizing basic and acidic dyes to enhance contrast, identify cellular morphology, and reveal specialized organelles.",
        importantPoints: ["Simple staining uses single basic dye (crystal violet, methylene blue)", "Differential staining distinguishes groups of organisms", "Specialized staining highlights spores, capsules, and flagella", "Heat fixation adheres organisms and coagulates proteins"],
        relatedTechniques: ["Smear preparation", "Acid-fast Ziehl-Neelsen staining", "Schaeffer-Fulton endospore staining"]
      },
      {
        title: "Gram Staining",
        shortNote: "Premier differential staining method categorizing bacteria into Gram-positive (purple) and Gram-negative (pink) based on cell wall architecture.",
        importantPoints: ["Primary stain: Crystal violet", "Mordant: Gram's Iodine (forms insoluble CV-I complex)", "Decolorizer: 95% Ethyl alcohol / acetone (critical step)", "Counterstain: Safranin"],
        relatedTechniques: ["Brightfield light microscopy with oil immersion (100x lens)", "KOH string test for confirmation", "Peptidoglycan thickness determination"]
      },
      {
        title: "Microbial Genetics",
        shortNote: "Mechanisms of horizontal gene transfer: Transformation (naked DNA uptake), Transduction (bacteriophage-mediated), and Conjugation (F-plasmid pilus contact).",
        importantPoints: ["Griffith's 1928 transformation experiment with Streptococcus pneumoniae", "Lederberg and Tatum's discovery of bacterial conjugation", "General vs specialized transduction via lytic/lysogenic phages", "Transposons ('jumping genes') mobilize antibiotic resistance"],
        relatedTechniques: ["U-tube conjugation experiment", "Competency preparation using CaCl2", "Bacteriophage plaque assay"]
      },
      {
        title: "Antibiotics",
        shortNote: "Antimicrobial substances targeting specific bacterial pathways: cell wall synthesis (penicillins), protein synthesis (tetracyclines), or nucleic acids (quinolones).",
        importantPoints: ["Bactericidal (killing) vs bacteriostatic (growth inhibiting)", "Beta-lactams inhibit transpeptidase cross-linking", "Aminoglycosides bind 30S ribosomal subunit causing mistranslation", "Mechanisms of resistance: efflux pumps, target mutation, beta-lactamase"],
        relatedTechniques: ["Kirby-Bauer disk diffusion method", "Broth microdilution Minimum Inhibitory Concentration (MIC)", "E-test strip assay"]
      },
      {
        title: "Viruses",
        shortNote: "Obligate intracellular parasites consisting of a DNA or RNA genome enveloped in a protein capsid, with some enveloped in host-derived lipid membranes.",
        importantPoints: ["Lytic cycle results in host cell lysis and viral release", "Lysogenic cycle integrates prophage into bacterial chromosome", "Retroviruses reverse transcribe RNA into DNA (reverse transcriptase)", "Bacteriophages, plant viruses, and animal enveloped viruses"],
        relatedTechniques: ["Plaque assay for viral titer (PFU/mL)", "Hemagglutination assay", "RT-qPCR diagnostic viral load detection"]
      },
      {
        title: "Microbial Biotechnology",
        shortNote: "Exploitation of microbial metabolic diversity for recombinant protein expression, amino acid fermentation, bioinsecticides, and biofuel production.",
        importantPoints: ["Escherichia coli as primary prokaryotic protein factory", "Corynebacterium glutamicum for L-glutamate and L-lysine manufacturing", "Bacillus thuringiensis delta-endotoxins for pest control", "Saccharomyces cerevisiae for brewing and bioethanol"],
        relatedTechniques: ["Fed-batch microbial cultivation", "Expression induction via IPTG", "SDS-PAGE analysis of recombinant proteins"]
      }
    ],
    diagrams: [
      { title: "Bacterial Growth Curve", description: "Semilog plot illustrating Lag, Log (Exponential), Stationary, and Death phases with mathematical slope formulas." },
      { title: "Gram-Positive vs Gram-Negative Cell Envelope", description: "Thick peptidoglycan with lipoteichoic acids vs thin peptidoglycan flanked by outer membrane and Lipopolysaccharide (LPS)." },
      { title: "Bacteriophage Lytic vs Lysogenic Pathways", description: "Attachment, entry, lytic replication/lysis contrasted with prophage chromosome integration and induction." }
    ],
    laboratoryTechniques: [
      { title: "Kirby-Bauer Antimicrobial Susceptibility Testing", description: "Measuring zones of inhibition on Mueller-Hinton agar to categorize bacterial sensitivity to antibiotic disks." },
      { title: "Streak Plate Method for Pure Culture", description: "Four-quadrant dilution streaking with flame-sterilized loop to isolate discrete single colony forming units." },
      { title: "Serial Dilution & Spread Plate Counting", description: "Ten-fold dilution series to obtain 30-300 countable colonies on agar plates to calculate viable CFU/mL." }
    ],
    experiments: [
      { title: "Gram Staining of Unknown Bacterial Broth", objective: "Differentiate Staphylococcus aureus (Gram-positive cocci) from Escherichia coli (Gram-negative bacilli).", protocol: "1. Prepare thin smear and heat-fix. 2. Crystal violet for 1 min, rinse. 3. Gram's iodine for 1 min, rinse. 4. Decolorize with 95% ethanol for 15s. 5. Safranin for 45s. 6. Examine under 100x oil immersion." },
      { title: "Determination of Bacterial Growth Kinetics via Turbidimetry", objective: "Measure OD600 every 30 minutes in E. coli culture to plot growth curve and calculate doubling time.", protocol: "1. Inoculate 100 mL nutrient broth with 1 mL overnight culture. 2. Incubate at 37°C on orbital shaker. 3. Sample 2 mL every 30 min. 4. Record absorbance at 600 nm. 5. Plot ln(OD) vs time." }
    ],
    mcqs: [
      {
        question: "What is the primary function of Gram's iodine in the Gram staining procedure?",
        options: ["Primary stain", "Decolorizing solvent", "Mordant", "Counterstain"],
        correct: 2,
        explanation: "Gram's iodine acts as a mordant, forming an insoluble crystal violet-iodine complex that gets trapped in the thick peptidoglycan of Gram-positive cells."
      },
      {
        question: "Standard autoclaving conditions for sterilizing microbiology media are:",
        options: ["100°C for 30 minutes at atmospheric pressure", "121°C at 15 psi for 15-20 minutes", "160°C for 2 hours in dry air", "72°C for 15 seconds"],
        correct: 1,
        explanation: "121°C at 15 psi saturated steam for 15-20 minutes ensures destruction of all vegetative cells and resistant endospores of Bacillus stearothermophilus."
      }
    ],
    vivaQuestions: [
      {
        question: "Why do Gram-negative bacteria appear pink/red after Gram staining?",
        answer: "The alcohol decolorizer dissolves the lipid-rich outer membrane and extracts the crystal violet-iodine complex through thin, porous peptidoglycan. The colorless cells then take up the pink counterstain, safranin."
      },
      {
        question: "What is the difference between a selective medium and a differential medium?",
        answer: "A selective medium contains agents that inhibit unwanted organisms while permitting desired ones to grow (e.g., crystal violet inhibiting Gram-positives). A differential medium contains indicators (e.g., pH indicators, lactose) that distinguish between types of organisms growing on the same plate."
      }
    ],
    researchPapers: [
      { title: "The Differential Staining of Schizomycetes in Tissue Sections and in Dried Preparations", authors: "Gram, H.C.", journal: "Fortschr Med", year: 1884, note: "Original paper describing the Gram stain technique." },
      { title: "On the Antibacterial Action of Cultures of a Penicillium", authors: "Fleming, A.", journal: "Br J Exp Pathol", year: 1929, note: "Landmark discovery of penicillin antibiotic activity." }
    ]
  },

  /* 5. Genetics */
  {
    id: "genetics",
    name: "Genetics",
    category: "Core Molecular & Cellular",
    icon: "📊",
    shortDescription: "Mendelian inheritance, chromosomal theory, linkage, recombination mapping, mutations, population genetics, and epigenetics.",
    topicCount: 10,
    overview: "Genetics studies heredity and variation in living organisms. From classical Mendelian inheritance to modern human genomics and epigenetics, it provides the fundamental rules that govern phenotypic transmission across generations.",
    shortNotes: "Mendel's Laws: Segregation (1:2:1 genotype, 3:1 phenotype) and Independent Assortment (9:3:9:1). Linked genes deviate from independent assortment. Recombination frequency reflects genetic distance in centimorgans (cM). Hardy-Weinberg equilibrium: p^2 + 2pq + q^2 = 1.",
    topics: [
      {
        title: "Mendelian Genetics",
        shortNote: "Principles of inheritance derived by Gregor Mendel: Law of Segregation and Law of Independent Assortment analyzed through monohybrid and dihybrid crosses.",
        importantPoints: ["Monohybrid F2 phenotypic ratio is 3:1 (dominant to recessive)", "Dihybrid F2 phenotypic ratio is 9:3:3:1", "Test crosses determine unknown parental genotypes", "Incomplete dominance and codominance represent non-Mendelian extensions"],
        relatedTechniques: ["Punnett square analysis", "Chi-square goodness-of-fit test", "Drosophila melanogaster genetic crosses"]
      },
      {
        title: "Chromosomal Theory",
        shortNote: "Sutton-Boveri chromosome theory establishing that genes reside at specific loci on chromosomes and that chromosome segregation drives Mendelian alleles.",
        importantPoints: ["Chromosomes occur in homologous pairs", "Homologous chromosomes segregate during meiosis I", "Morgan provided experimental confirmation using white-eyed Drosophila", "Sex chromosomes (XX/XY, ZW) dictate chromosomal sex determination"],
        relatedTechniques: ["Salivary gland polytene chromosome spreads", "Karyotyping", "G-banding cytogenetics"]
      },
      {
        title: "Linkage",
        shortNote: "Tendency of genes situated close together on the same chromosome to be inherited together as a syntenic group, violating independent assortment.",
        importantPoints: ["Complete linkage produces only parental gametes", "Incomplete linkage produces recombinant gametes through crossing over", "Coupling (cis) vs repulsion (trans) phase of linked alleles", "Number of linkage groups equals haploid chromosome number"],
        relatedTechniques: ["Two-point testcross analysis", "Drosophila linkage testing", "LOD score calculation for human pedigrees"]
      },
      {
        title: "Crossing Over",
        shortNote: "Physical exchange of genetic material between non-sister chromatids of homologous chromosomes during pachytene of meiotic prophase I.",
        importantPoints: ["Mediated by recombination nodules on the synaptonemal complex", "Cytological evidence demonstrated by Creighton and McClintock in maize", "Holliday junction molecular model of double-strand break repair", "Creates novel gametic combinations driving evolution"],
        relatedTechniques: ["Tetrad analysis in Neurospora crassa", "Sister Chromatid Exchange (SCE) assay", "Chiasma frequency determination"]
      },
      {
        title: "Mutations",
        shortNote: "Spontaneous or induced alterations in genomic DNA sequence, ranging from single base transitions to large-scale chromosomal aberrations.",
        importantPoints: ["Aneuploidy (e.g., Trisomy 21 Down syndrome, 45,X Turner syndrome)", "Polyploidy (triploid, tetraploid common in agricultural plants)", "Chromosomal structural mutations: deletions, duplications, inversions, translocations", "Chemical mutagens (EMS, ethidium bromide) and physical mutagens (X-rays)"],
        relatedTechniques: ["Spectral Karyotyping (SKY)", "Comparative Genomic Hybridization (aCGH)", "Fluorescence in situ hybridization (FISH)"]
      },
      {
        title: "Genetic Mapping",
        shortNote: "Determination of the relative distances and order of genes on a chromosome based on recombination frequencies (1% recombination = 1 map unit / 1 cM).",
        importantPoints: ["Three-point testcross allows simultaneous mapping and gene ordering", "Double crossover classes represent the rarest recombinant offspring", "Coefficient of coincidence = observed double crossovers / expected", "Interference = 1 - coefficient of coincidence"],
        relatedTechniques: ["Three-point test cross mapping", "RFLP linkage mapping", "SNP genotyping microarrays"]
      },
      {
        title: "Population Genetics",
        shortNote: "Study of allele and genotype frequencies in populations governed by the Hardy-Weinberg equilibrium (p^2 + 2pq + q^2 = 1) and evolutionary forces.",
        importantPoints: ["Hardy-Weinberg assumptions: large population, random mating, no mutation, no migration, no selection", "Genetic drift (bottleneck effect and founder effect)", "Natural selection altering fitness (w)", "Gene flow between geographically separated populations"],
        relatedTechniques: ["Allele frequency calculations from phenotype tallies", "Microsatellite (STR) profiling", "Fixation index (FST) analysis"]
      },
      {
        title: "Epigenetics",
        shortNote: "Heritable changes in gene expression and cellular phenotype that do not involve alterations in the underlying DNA nucleotide sequence.",
        importantPoints: ["DNA methylation at cytosines in CpG islands (gene silencing)", "Histone post-translational modifications (acetylation, methylation, phosphorylation)", "Genomic imprinting (parent-of-origin specific gene expression)", "X-chromosome inactivation mediated by Xist non-coding RNA"],
        relatedTechniques: ["Bisulfite genomic sequencing", "Chromatin Immunoprecipitation (ChIP-Seq)", "Methylation-Specific PCR (MSP)"]
      },
      {
        title: "Genomics",
        shortNote: "Comprehensive mapping, sequencing, and functional annotation of complete organismal genomes utilizing high-throughput next-generation sequencing.",
        importantPoints: ["Human Genome Project (completed in 2003, finished via T2T in 2022)", "Comparative genomics identifying synteny and evolutionary conservation", "Functional genomics: transcriptomics, proteomics, and metabolomics", "Genome-Wide Association Studies (GWAS) identifying disease risk loci"],
        relatedTechniques: ["Illumina sequencing by synthesis", "Oxford Nanopore long-read sequencing", "Bioinformatic genome assembly algorithms"]
      },
      {
        title: "Genetic Disorders",
        shortNote: "Pathological conditions caused by abnormalities in an individual's genome, classified as single-gene Mendelian, chromosomal, or complex multifactorial diseases.",
        importantPoints: ["Autosomal dominant: Huntington's disease, Marfan syndrome", "Autosomal recessive: Cystic fibrosis, Sickle cell anemia, Phenylketonuria", "X-linked recessive: Hemophilia A, Duchenne muscular dystrophy", "Pedigree analysis traces transmission patterns across human generations"],
        relatedTechniques: ["Amniocentesis and chorionic villus sampling (CVS)", "Non-Invasive Prenatal Testing (NIPT) via cell-free fetal DNA", "Multiplex Ligation-dependent Probe Amplification (MLPA)"]
      }
    ],
    diagrams: [
      { title: "Mendelian Dihybrid Cross Punnett Square", description: "Visualizing 9:3:3:1 phenotypic segregation in peas (Yellow/Round vs Green/Wrinkled)." },
      { title: "Meiotic Crossing Over & Holliday Junction", description: "Strand invasion, branch migration, and vertical/horizontal cleavage producing recombinant vs non-recombinant chromatids." },
      { title: "Epigenetic Chromatin Remodeling", description: "Heterochromatin (methylated, compacted, silent) contrasted with Euchromatin (acetylated, open, transcriptionally active)." }
    ],
    laboratoryTechniques: [
      { title: "Drosophila Genetic Cross & Phenotyping", description: "Sexing virgin female flies and scoring eye color/wing morphology mutations under stereo dissecting microscope." },
      { title: "Pedigree Chart Construction & Risk Analysis", description: "Standard genetic symbols and algorithmic determination of dominant, recessive, and sex-linked probabilities." },
      { title: "Polytene Chromosome Staining", description: "Dissection of third-instar Drosophila larval salivary glands and aceto-orcein squashing to reveal chromosome puffs." }
    ],
    experiments: [
      { title: "Chi-Square Test on Monohybrid F2 Corn Ears", objective: "Count purple vs yellow kernels on Zea mays ears to verify conformity to Mendel's 3:1 ratio using Chi-Square analysis.", protocol: "1. Count 200+ kernels on corn cob. 2. Tabulate observed counts. 3. Calculate expected counts (3/4 purple, 1/4 yellow). 4. Compute chi-square statistic and evaluate p-value with 1 degree of freedom." },
      { title: "Extraction of Human Barr Body from Buccal Mucosa", objective: "Detect the inactive, condensed X-chromosome (Barr body) in female epithelial nuclei.", protocol: "1. Gently scrape inner cheek with sterile toothpick. 2. Smear onto glass slide. 3. Fix in 95% ethanol. 4. Stain with carbol fuchsin. 5. Observe nuclear envelope under 100x oil immersion." }
    ],
    mcqs: [
      {
        question: "In a testcross between a heterozygous dihybrid (AaBb) and a homozygous recessive (aabb), what is the expected phenotypic ratio if the genes assort independently?",
        options: ["9:3:3:1", "1:1:1:1", "3:1", "1:2:1"],
        correct: 1,
        explanation: "A dihybrid testcross produces four gamete types in equal frequency (1/4 AB, 1/4 Ab, 1/4 aB, 1/4 ab), resulting in a 1:1:1:1 phenotypic ratio."
      },
      {
        question: "One centimorgan (cM) of genetic distance between two linked loci corresponds to a recombination frequency of:",
        options: ["0.1%", "1.0%", "10.0%", "50.0%"],
        correct: 1,
        explanation: "By definition, 1 map unit or 1 centimorgan corresponds to a 1% frequency of meiotic recombination between two linked gene loci."
      }
    ],
    vivaQuestions: [
      {
        question: "What is the difference between incomplete dominance and codominance?",
        answer: "In incomplete dominance, the heterozygous phenotype is an intermediate blend of both homozygous phenotypes (e.g., pink flowers from red and white parents). In codominance, both alleles are simultaneously and fully expressed in the heterozygote (e.g., AB blood type)."
      },
      {
        question: "State the Hardy-Weinberg law and list its five fundamental conditions.",
        answer: "The law states that allele and genotype frequencies in a population remain constant across generations in the absence of evolutionary influences. Conditions: 1. Infinitely large population; 2. Random mating; 3. No natural selection; 4. No mutation; 5. No gene flow (migration)."
      }
    ],
    researchPapers: [
      { title: "Experiments in Plant Hybridization (Versuche uber Pflanzen-Hybriden)", authors: "Mendel, G.", journal: "Verh Naturforsch Ver Brunn", year: 1866, note: "Foundational paper establishing the laws of inheritance." },
      { title: "Sex Limited Inheritance in Drosophila", authors: "Morgan, T.H.", journal: "Science", year: 1910, note: "First experimental proof linking genes to physical chromosomes." }
    ]
  },

  /* 6. Systems Biology */
  {
    id: "systems-biology",
    name: "Systems Biology",
    category: "Microbial & Systems",
    icon: "🕸️",
    shortDescription: "Biological networks, mathematical modeling, flux balance analysis, synthetic circuits, and omics data integration.",
    topicCount: 6,
    overview: "Systems Biology studies biological systems holistically rather than by reductionist dissection, modeling complex interactions of genes, proteins, and metabolites through network theory and computational mathematics.",
    shortNotes: "Focuses on emergent properties of networks. Employs Flux Balance Analysis (FBA) to predict metabolic states under constraints. Network motifs include feedforward loops, feedback loops, and bistable switches.",
    topics: [
      {
        title: "Biological Networks",
        shortNote: "Representation of molecular interactions as graph networks with nodes (genes/proteins/metabolites) and edges (physical/regulatory interactions).",
        importantPoints: ["Scale-free network architecture", "High clustering coefficient and power-law degree distribution", "Hub nodes and vulnerability to targeted attacks", "Protein-protein interaction (PPI) networks"],
        relatedTechniques: ["Cytoscape visualization", "Yeast two-hybrid network mapping", "Co-immunoprecipitation mass spec"]
      },
      {
        title: "Metabolic Flux Analysis",
        shortNote: "Mathematical modeling of metabolic reaction rates within organisms using genome-scale metabolic reconstructions and stoichiometric matrices.",
        importantPoints: ["Steady-state assumption (dC/dt = 0)", "Flux Balance Analysis (FBA) linear programming", "Objective functions (e.g., biomass maximization)", "Knock-out simulation predicting lethal genes in silico"],
        relatedTechniques: ["13C Metabolic Flux Analysis (13C-MFA)", "COBRA toolbox in MATLAB/Python", "OptKnock strain engineering"]
      },
      {
        title: "Synthetic Gene Circuits",
        shortNote: "Engineered regulatory networks designed from standardized biological parts (promoters, ribosome binding sites, terminators) to perform computational functions.",
        importantPoints: ["The Repressilator (synthetic genetic oscillator)", "Genetic toggle switch (bistable memory loop)", "Feed-forward logic gates (AND, OR, NOT)", "Quorum sensing synchronization across cell populations"],
        relatedTechniques: ["Flow cytometry circuit characterization", "Gibson assembly of circuit plasmids", "Microfluidic single-cell tracking"]
      },
      {
        title: "Omics Integration",
        shortNote: "Multi-omics synthesis combining genomic, transcriptomic, proteomic, and metabolomic datasets to generate predictive whole-cell models.",
        importantPoints: ["Genomic variation to phenotypic consequence mapping", "Correlation matrices between mRNA and protein abundance", "Machine learning clustering on multi-omics data", "Single-cell multi-omics (CITE-seq, scATAC-seq)"],
        relatedTechniques: ["WGCNA (Weighted Gene Co-expression Network Analysis)", "Principal Component Analysis (PCA)", "Pathway enrichment analysis (GSEA)"]
      },
      {
        title: "Mathematical Modeling in Biology",
        shortNote: "Formulating ordinary differential equations (ODEs) to capture reaction kinetics, enzyme saturation, and feedback control over time.",
        importantPoints: ["Michaelis-Menten enzyme rate equations", "Hill equations modeling cooperative binding", "Sensitivity analysis of parameter perturbations", "Stochastic simulations (Gillespie algorithm) for low molecule counts"],
        relatedTechniques: ["SBML (Systems Biology Markup Language)", "COPASI simulation software", "BioModels database querying"]
      },
      {
        title: "Dynamic Feedback & Homeostasis",
        shortNote: "Control engineering mechanisms maintaining cellular equilibrium in changing environments via negative feedback and bistable positive feedback.",
        importantPoints: ["Negative feedback accelerates response times and reduces noise", "Positive feedback generates irreversible all-or-none switches", "Integral feedback achieves perfect adaptation", "Oscillatory circadian rhythms driven by transcription-translation loops"],
        relatedTechniques: ["Bifurcation analysis", "Microfluidic chemical perturbation", "Time-lapse bioluminescence recording"]
      }
    ],
    diagrams: [
      { title: "Metabolic Flux Balance Stoichiometric Matrix (S.v=0)", description: "Matrix representation of stoichiometric coefficients S multiplied by reaction flux vector v." },
      { title: "The Genetic Toggle Switch Architecture", description: "Two repressors (LacI and TetR) mutually repressing each other to produce bistable memory." }
    ],
    laboratoryTechniques: [
      { title: "Cytoscape Network Graphing", description: "Importing tabular interaction data to calculate betweenness centrality, degree distribution, and sub-network clusters." },
      { title: "In Silico Gene Knockout via FBA", description: "Simulating metabolic gene deletions using constraints in Python COBRApy to evaluate mutant growth rate." }
    ],
    experiments: [
      { title: "Reconstruction of a Simplified Glycolytic Network in Python", objective: "Construct a system of differential equations in Python to simulate steady-state fluxes in glycolysis.", protocol: "1. Define rate laws with Michaelis-Menten constants. 2. Implement ODE solver using scipy.integrate. 3. Perturb glucose input. 4. Plot metabolite pools vs time." }
    ],
    mcqs: [
      {
        question: "In biological scale-free networks, the degree distribution of nodes follows a:",
        options: ["Normal Gaussian distribution", "Power-law distribution", "Poisson distribution", "Uniform distribution"],
        correct: 1,
        explanation: "Scale-free networks follow a power-law distribution where a few highly connected hub nodes coexist with many nodes of low degree."
      }
    ],
    vivaQuestions: [
      {
        question: "What is Flux Balance Analysis (FBA) and why is it preferred over kinetic ODE models for whole-cell metabolism?",
        answer: "FBA uses stoichiometry and thermodynamic constraints to calculate metabolic fluxes without requiring thousands of unknown enzyme kinetic parameters (Km, Vmax), making genome-scale predictions feasible."
      }
    ],
    researchPapers: [
      { title: "A Synthetic Oscillatory Network of Transcriptional Regulators", authors: "Elowitz, M.B., Leibler, S.", journal: "Nature", year: 2000, note: "Pioneering paper describing the synthetic Repressilator." }
    ]
  },

  /* 7. Genetic Engineering */
  {
    id: "genetic-engineering",
    name: "Genetic Engineering",
    category: "Applied & Industrial",
    icon: "✂️",
    shortDescription: "Recombinant DNA methods, restriction mapping, expression vectors, CRISPR-Cas9 genome editing, and transgenic production.",
    topicCount: 6,
    overview: "Genetic Engineering focuses on direct molecular modification of an organism's genetic makeup. Utilizing precision tools like restriction enzymes, ligases, and CRISPR-Cas9 systems, scientists can delete, insert, or modify genes with single-nucleotide accuracy.",
    shortNotes: "Type II restriction enzymes cleave DNA at palindromic sequences. Modern genome editing relies on CRISPR-Cas9 (guide RNA + Cas9 endonuclease). Vectors must have an origin of replication, selectable marker, and multiple cloning site (MCS).",
    topics: [
      {
        title: "Cloning Vectors",
        shortNote: "Engineered DNA molecules used to carry foreign genetic material into cells, including plasmids, bacteriophages, cosmids, BACs, and YACs.",
        importantPoints: ["High copy number vs low copy number origins", "Selectable markers (AmpR, KanR) and screenable markers (GFP, LacZ)", "Expression vectors contain promoter, RBS, and terminator", "Bacterial Artificial Chromosomes (BACs) accommodate up to 300 kb"],
        relatedTechniques: ["Vector design via SnapGene", "Restriction digestion verification", "Alkaline phosphatase dephosphorylation"]
      },
      {
        title: "CRISPR-Cas9 Editing",
        shortNote: "RNA-guided endonuclease system adapted from bacterial adaptive immunity to generate double-strand breaks at designated genomic loci.",
        importantPoints: ["Single guide RNA (sgRNA) targets 20-nucleotide complementary sequence", "Protospacer Adjacent Motif (PAM: 5'-NGG-3') requirement", "Non-Homologous End Joining (NHEJ) causes indels and gene knockouts", "Homology-Directed Repair (HDR) allows precise knock-in editing"],
        relatedTechniques: ["In vitro Cas9 cleavage assays", "T7 Endonuclease I (T7E1) mismatch assay", "Base editing and prime editing"]
      },
      {
        title: "Gene Delivery Methods",
        shortNote: "Physical, chemical, and biological vehicles used to introduce exogenous nucleic acids into target prokaryotic and eukaryotic host cells.",
        importantPoints: ["Chemical: Calcium chloride heat shock, lipofection, PEG-mediated uptake", "Physical: Electroporation, gene gun (biolistics), microinjection", "Viral: Lentiviral, adenoviral, and retroviral transduction", "Agrobacterium-mediated delivery in plant systems"],
        relatedTechniques: ["Lipofectamine transfection", "Electroporator voltage calibration", "Lentivirus packaging in HEK293T cells"]
      },
      {
        title: "Site-Directed Mutagenesis",
        shortNote: "Molecular biology method used to create specific, targeted changes in the nucleotide sequence of a cloned gene.",
        importantPoints: ["PCR-based mutagenic primer extension (QuikChange)", "DpnI digestion selects against methylated parental plasmid template", "Used to probe enzyme active site catalytic residues", "Alanine scanning mutagenesis"],
        relatedTechniques: ["DpnI endonuclease treatment", "Sanger sequencing validation", "Enzyme kinetic characterization of mutants"]
      },
      {
        title: "Recombinant Protein Expression",
        shortNote: "Overexpression of heterologous proteins in host cell factories (E. coli, Pichia pastoris, CHO cells) using inducible expression systems.",
        importantPoints: ["T7 promoter induction via IPTG in BL21(DE3) strains", "Affinity purification tags: 6xHis, GST, FLAG, Strep-tag", "Inclusion body formation and refolding strategies", "Codon optimization for heterologous host expression"],
        relatedTechniques: ["IMAC (Immobilized Metal Affinity Chromatography)", "SDS-PAGE and Coomassie staining", "Western blot tag detection"]
      },
      {
        title: "Transgenic Organisms",
        shortNote: "Genetically modified organisms harboring genes from unrelated species stably integrated into their germline chromosomes.",
        importantPoints: ["Bt cotton expressing cry endotoxins", "Knock-out mice created via embryonic stem cell homologous recombination", "AquAdvantage salmon engineered with growth hormone transgenes", "Regulatory frameworks and biosafety oversight"],
        relatedTechniques: ["Pronuclear microinjection in mouse zygotes", "Southern blot transgene copy number analysis", "Multiplex PCR genotyping"]
      }
    ],
    diagrams: [
      { title: "CRISPR-Cas9 Mechanism of Action", description: "sgRNA targeting, Cas9 endonuclease double-strand break, followed by NHEJ knockout or HDR knock-in." },
      { title: "pET Expression Vector Plasmid Map", description: "T7 promoter, lac operator, ribosome binding site, 6xHis-tag, MCS, ampicillin marker, and ColE1 origin." }
    ],
    laboratoryTechniques: [
      { title: "T7 Endonuclease I Mutation Cleavage Assay", description: "PCR amplify target genomic locus, re-anneal to form heteroduplexes, and cleave with T7E1 to measure CRISPR cutting efficiency." },
      { title: "IMAC Nickel-NTA Protein Purification", description: "Binding 6xHis-tagged recombinant proteins to Ni-NTA agarose beads and eluting with an imidazole gradient." }
    ],
    experiments: [
      { title: "Subcloning of GFP Gene into pET-28a Vector", objective: "Digest PCR product and vector with EcoRI and HindIII, ligate with T4 ligase, and screen colonies by UV fluorescence.", protocol: "1. Restriction digest insert and vector. 2. Gel purify fragments. 3. Ligate at 16°C overnight. 4. Transform into E. coli DH5a. 5. Screen glowing colonies on IPTG plates." }
    ],
    mcqs: [
      {
        question: "In CRISPR-Cas9 genome editing, the Streptococcus pyogenes Cas9 recognizes which Protospacer Adjacent Motif (PAM)?",
        options: ["5'-NGG-3'", "5'-NAG-3'", "5'-TTC-3'", "5'-AAT-3'"],
        correct: 0,
        explanation: "SpCas9 specifically recognizes a 5'-NGG-3' PAM sequence immediately 3' of the target protospacer sequence."
      }
    ],
    vivaQuestions: [
      {
        question: "Why is DpnI used in the QuikChange site-directed mutagenesis protocol?",
        answer: "DpnI selectively digests dam-methylated parental DNA template synthesized in vivo in bacteria, leaving behind the newly synthesized, unmethylated in vitro mutant plasmids."
      }
    ],
    researchPapers: [
      { title: "A Programmable Dual-RNA-Guided DNA Endonuclease in Adaptive Bacterial Immunity", authors: "Jinek, M., Chylinski, K., Fonfara, I., Hauer, M., Doudna, J.A., Charpentier, E.", journal: "Science", year: 2012, note: "Pioneering milestone establishing CRISPR-Cas9 as a genome editing tool." }
    ]
  },

  /* 8. Nanobiotechnology */
  {
    id: "nanobiotechnology",
    name: "Nanobiotechnology",
    category: "Applied & Industrial",
    icon: "⚛️",
    shortDescription: "Nanoparticle synthesis, characterization, targeted drug delivery, biosensors, DNA origami, and nanotoxicology.",
    topicCount: 5,
    overview: "Nanobiotechnology interfaces nanoscale materials (1-100 nm) with biological systems. It leverages the unique quantum and surface properties of nanomaterials for precision diagnostics, targeted oncological drug carriers, and bio-inspired nanoscale robotics.",
    shortNotes: "Nanomaterials have immense surface-area-to-volume ratios. Key nanoparticles: Gold NPs, Quantum dots, Carbon nanotubes, Liposomes, and Polymeric NPs. Characterized using DLS, TEM, SEM, and XRD.",
    topics: [
      {
        title: "Nanoparticle Synthesis",
        shortNote: "Top-down (lithography, ball milling) and bottom-up (chemical reduction, green synthesis via plant extracts) methods for producing nanomaterials.",
        importantPoints: ["Turkevich method for spherical gold nanoparticles", "Plant phytochemicals as reducing and capping agents", "Size and shape control through surfactant tuning", "Green biogenic synthesis minimizing toxic reagents"],
        relatedTechniques: ["UV-Vis localized surface plasmon resonance (LSPR)", "Dynamic Light Scattering (DLS)", "Zeta potential surface charge measurement"]
      },
      {
        title: "Targeted Drug Delivery",
        shortNote: "Engineering nanoscale carriers to deliver chemotherapeutics specifically to diseased tissues, reducing systemic toxic side effects.",
        importantPoints: ["Enhanced Permeability and Retention (EPR) effect in tumor vasculature", "Liposomal formulations (e.g., Doxil)", "Active targeting using antibody-conjugated or folate-tagged nanoparticles", "Stimuli-responsive release (pH, temperature, enzymatic trigger)"],
        relatedTechniques: ["Encapsulation efficiency quantification", "In vitro drug dissolution testing", "In vivo bio-distribution imaging"]
      },
      {
        title: "Nanobiosensors",
        shortNote: "Sensors integrating nanoscale transducers with biological recognition elements for ultra-sensitive point-of-care disease diagnostics.",
        importantPoints: ["Gold nanoparticle colorimetric aggregation assays", "Quantum dots as photostable fluorescent barcodes", "Graphene and carbon nanotube field-effect transistors", "Lateral flow immunoassay strips with gold nanoparticles"],
        relatedTechniques: ["Surface Plasmon Resonance (SPR)", "Electrochemical impedance spectroscopy", "Fluorescence resonance energy transfer (FRET)"]
      },
      {
        title: "DNA Origami & Nanostructures",
        shortNote: "Folding long single-stranded viral scaffold DNA into pre-designed 2D and 3D shapes using hundreds of short oligonucleotide staple strands.",
        importantPoints: ["Pioneered by Paul Rothemund in 2006", "Nanoscale boxes with logic-gated lids for drug delivery", "Molecular pegboards for spatial enzyme cascades", "CAD software (caDNAno) design pipeline"],
        relatedTechniques: ["Atomic Force Microscopy (AFM)", "Agarose gel verification of origami folding", "Cryo-EM 3D reconstruction"]
      },
      {
        title: "Nanotoxicology & Biosafety",
        shortNote: "Investigation of adverse biological interactions and safety profiles of engineered nanomaterials in living organisms and ecosystems.",
        importantPoints: ["Reactive Oxygen Species (ROS) generation and oxidative stress", "Formation of the protein corona in biological fluids", "Cellular uptake via clathrin-dependent and caveolin-dependent endocytosis", "Environmental accumulation and clearance pathways"],
        relatedTechniques: ["MTT cell viability assay", "DCFH-DA ROS fluorometric assay", "Hemolysis blood compatibility assay"]
      }
    ],
    diagrams: [
      { title: "Enhanced Permeability and Retention (EPR) Tumor Targeting", description: "Diagram illustrating leaky tumor capillaries allowing nanoparticle extravasation and impaired lymphatic clearance." },
      { title: "Gold Nanoparticle Colorimetric Aggregation", description: "Dispersed red gold nanoparticles aggregating to blue upon target DNA/analyte hybridization." }
    ],
    laboratoryTechniques: [
      { title: "Green Synthesis of Silver Nanoparticles", description: "Reducing AgNO3 with leaf aqueous extract and monitoring Surface Plasmon Resonance peak around 420 nm." },
      { title: "Dynamic Light Scattering (DLS) Sizing", description: "Measuring Brownian motion of particles in suspension to calculate hydrodynamic diameter and polydispersity index." }
    ],
    experiments: [
      { title: "Synthesis and Characterization of Gold Nanoparticles via Turkevich Method", objective: "Synthesize ~15 nm citrate-capped gold nanoparticles and record UV-Vis absorbance spectra.", protocol: "1. Heat 1 mM HAuCl4 solution to boiling. 2. Rapidly add 1% sodium citrate. 3. Observe transition from pale yellow to deep wine red. 4. Record UV-Vis spectrum (peak ~520 nm)." }
    ],
    mcqs: [
      {
        question: "The wine-red color of colloidal gold nanoparticles in suspension is caused by:",
        options: ["Fluorescence emission", "Localized Surface Plasmon Resonance (LSPR)", "Phosphorescence", "Rayleigh scattering"],
        correct: 1,
        explanation: "Conduction electrons on the surface of gold nanoparticles oscillate collectively in resonance with incident light, creating strong Localized Surface Plasmon Resonance at ~520 nm."
      }
    ],
    vivaQuestions: [
      {
        question: "What is the 'Protein Corona' in nanomedicine and why is it significant?",
        answer: "When nanoparticles enter biological fluids like blood, proteins rapidly adsorb to their surface forming a 'protein corona'. This dynamic layer dictates the nanoparticle's biological identity, cellular uptake, and in vivo biodistribution."
      }
    ],
    researchPapers: [
      { title: "Folding DNA to Create Nanoscale Shapes and Patterns", authors: "Rothemund, P.W.K.", journal: "Nature", year: 2006, note: "Seminal paper introducing 2D DNA origami." }
    ]
  },

  /* 9. Medical Biotechnology */
  {
    id: "medical-biotechnology",
    name: "Medical Biotechnology",
    category: "Medical & Healthcare",
    icon: "💊",
    shortDescription: "Recombinant therapeutics, monoclonal antibodies, molecular diagnostics, gene therapy, CAR-T immunotherapy, and regenerative medicine.",
    topicCount: 6,
    overview: "Medical Biotechnology harnesses molecular biology and genetic engineering to pioneer next-generation therapies and diagnostics. From monoclonal antibodies and recombinant hormones to mRNA vaccines and cellular immunotherapies, it revolutionizes modern healthcare.",
    shortNotes: "Therapeutic proteins are manufactured in CHO or E. coli cells. Monoclonal antibodies target specific cell-surface antigens (e.g., Trastuzumab targeting HER2). CAR-T cells are engineered with synthetic chimeric antigen receptors targeting cancer markers like CD19.",
    topics: [
      {
        title: "Recombinant Biopharmaceuticals",
        shortNote: "Production of human therapeutic proteins in cell factories to treat metabolic and genetic deficiencies.",
        importantPoints: ["Humulin: first recombinant insulin expressed in E. coli", "Erythropoietin (EPO) produced in CHO cells for proper glycosylation", "Tissue Plasminogen Activator (tPA) for acute myocardial infarction", "Post-translational modifications dictate efficacy and immunogenicity"],
        relatedTechniques: ["Bioreactor cell culture", "Affinity chromatography", "Peptide mapping mass spectrometry"]
      },
      {
        title: "Monoclonal Antibodies (mAbs)",
        shortNote: "Homogeneous antibodies derived from a single B-cell clone targeting a unique epitope, synthesized via hybridoma technology or recombinant platforms.",
        importantPoints: ["Hybridoma technology: fusion of B cells with myeloma cells", "Humanized and fully human antibodies minimize HAMA response", "Checkpoint inhibitors (anti-PD-1, anti-CTLA-4) in cancer", "Antibody-Drug Conjugates (ADCs) delivering cytotoxic payloads"],
        relatedTechniques: ["ELISA antibody titer assays", "Flow cytometry epitope binding", "SPR affinity measurement (Biacore)"]
      },
      {
        title: "Molecular Diagnostics",
        shortNote: "Clinical assays that detect specific genetic mutations, viral nucleic acids, or proteomic biomarkers for disease diagnosis and prognosis.",
        importantPoints: ["Real-time RT-qPCR for viral detection (HIV, SARS-CoV-2)", "Liquid biopsies detecting circulating tumor DNA (ctDNA)", "Next-generation sequencing gene panels for hereditary cancer", "Companion diagnostics for targeted drug prescription"],
        relatedTechniques: ["TaqMan qPCR assays", "Droplet digital PCR (ddPCR)", "Direct automated Sanger sequencing"]
      },
      {
        title: "Gene & Cell Therapy",
        shortNote: "Treating diseases by delivering corrective genetic sequences or infusing ex vivo modified cells into patient tissues.",
        importantPoints: ["AAV (Adeno-Associated Virus) vectors for in vivo monogenic disease rescue", "Luxturna for inherited retinal dystrophy (RPE65 gene)", "Zolgensma for spinal muscular atrophy (SMN1 gene)", "Ex vivo hematopoietic stem cell gene editing for sickle cell anemia"],
        relatedTechniques: ["Viral vector ultracentrifugation purification", "Transduction titer quantification", "Digital PCR vector copy number assays"]
      },
      {
        title: "CAR-T Cell Immunotherapy",
        shortNote: "Genetic reprogramming of patient T-cells with a synthetic Chimeric Antigen Receptor to recognize and eradicate cancer cells.",
        importantPoints: ["Autologous extraction and retroviral/lentiviral transduction", "CAR combines scFv antibody domain with CD3-zeta and CD28/4-1BB signaling", "Approved therapies target CD19 in B-cell acute lymphoblastic leukemia", "Managing adverse Cytokine Release Syndrome (CRS)"],
        relatedTechniques: ["T-cell magnetic bead isolation", "Flow cytometry CAR expression validation", "In vitro tumor cell killing assays"]
      },
      {
        title: "Vaccine Technologies",
        shortNote: "Biotechnological formulations inducing adaptive immune memory: attenuated, subunit, recombinant viral vector, and lipid-nanoparticle mRNA vaccines.",
        importantPoints: ["mRNA vaccines encode viral spike protein encapsulated in ionizable LNPs", "Subunit vaccines (Hepatitis B recombinant surface antigen)", "Viral vector vaccines (adenoviral ChAdOx1)", "Adjuvants enhance antigen-presenting cell activation"],
        relatedTechniques: ["Microfluidic lipid nanoparticle formulation", "Neutralizing antibody PRNT assay", "ELISpot cytokine profiling"]
      }
    ],
    diagrams: [
      { title: "Chimeric Antigen Receptor (CAR) T-Cell Architecture", description: "Showing extracellular scFv antigen binding domain, hinge, transmembrane region, and intracellular costimulatory (CD28/4-1BB) + CD3zeta domains." },
      { title: "mRNA Lipid Nanoparticle Mechanism", description: "LNP endocytosis, endosomal escape, cytoplasmic mRNA translation on ribosomes, and MHC presentation." }
    ],
    laboratoryTechniques: [
      { title: "Sandwich ELISA for Cytokine Quantification", description: "Capture antibody coated on microplates, sample incubation, biotinylated detection antibody, and streptavidin-HRP chromogenic readout." },
      { title: "Flow Cytometry Immunophenotyping", description: "Multiplex staining of peripheral blood mononuclear cells with fluorophore-conjugated anti-CD3, CD4, CD8, and CD19 antibodies." }
    ],
    experiments: [
      { title: "Detection of Human IgG via Indirect ELISA", objective: "Construct a standard curve and quantify unknown human IgG concentration in serum samples.", protocol: "1. Coat 96-well plate with human IgG standards. 2. Block with 3% BSA. 3. Incubate anti-human IgG-HRP conjugate. 4. Develop with TMB substrate. 5. Measure OD450 on microplate reader." }
    ],
    mcqs: [
      {
        question: "Which cell line is the industrial gold standard host for producing glycosylated therapeutic monoclonal antibodies?",
        options: ["Escherichia coli", "Chinese Hamster Ovary (CHO) cells", "Saccharomyces cerevisiae", "Bacillus subtilis"],
        correct: 1,
        explanation: "CHO cells are preferred because they perform complex human-like post-translational modifications (specifically N-linked glycosylation) crucial for mAb therapeutic efficacy and stability."
      }
    ],
    vivaQuestions: [
      {
        question: "Explain the mechanism and clinical significance of the Human-Anti-Mouse Antibody (HAMA) response.",
        answer: "When early murine monoclonal antibodies were administered to patients, the human immune system recognized them as foreign antigens, generating neutralizing HAMA antibodies that caused allergic clearance. This necessitated antibody humanization and the development of fully human mAbs."
      }
    ],
    researchPapers: [
      { title: "Safety and Efficacy of the BNT162b2 mRNA Covid-19 Vaccine", authors: "Polack, F.P., et al.", journal: "N Engl J Med", year: 2020, note: "Pivotal clinical study establishing mRNA vaccine efficacy." }
    ]
  },

  /* 10. Animal Biotechnology */
  {
    id: "animal-biotechnology",
    name: "Animal Biotechnology",
    category: "Agricultural & Environmental",
    icon: "🐾",
    shortDescription: "Animal cell culture, Somatic Cell Nuclear Transfer (SCNT), transgenics, biopharming, IVF, and stem cell biology.",
    topicCount: 5,
    overview: "Animal Biotechnology utilizes cellular and genetic technologies to enhance livestock productivity, produce valuable biopharmaceuticals in milk or eggs (biopharming), develop physiological disease models, and preserve endangered fauna.",
    shortNotes: "Primary animal cell culture requires rich media (DMEM, RPMI) supplemented with Fetal Bovine Serum (FBS) and humidified 5% CO2 at 37°C. Dolly the sheep proved that differentiated adult somatic nuclei remain totipotent under egg cytoplasm reprogramming.",
    topics: [
      {
        title: "Animal Cell Culture",
        shortNote: "In vitro maintenance and proliferation of animal cells in synthetic media under controlled aseptic conditions.",
        importantPoints: ["Adherent monolayer cells vs suspension cell cultures", "Role of Fetal Bovine Serum (FBS) providing growth factors", "Trypsin-EDTA for cell detachment during subculturing", "Hayflick limit in primary cells vs immortalized continuous cell lines"],
        relatedTechniques: ["Laminar flow biosafety cabinet operation", "Hemocytometer counting and viability staining", "Liquid nitrogen cryopreservation in 10% DMSO"]
      },
      {
        title: "Somatic Cell Nuclear Transfer (SCNT)",
        shortNote: "Technique where the nucleus of an adult somatic cell is transferred into an enucleated unfertilized oocyte to create a cloned embryo.",
        importantPoints: ["Oocyte enucleation using micro-pipette suction", "Electro-fusion of donor nucleus with cytoplast", "Chemical activation imitating sperm fertilization", "Demonstrated by Ian Wilmut in 1996 with Dolly the sheep"],
        relatedTechniques: ["Micromanipulation workstation setups", "Piezo-actuated micro-injection", "Embryo transfer into surrogate mothers"]
      },
      {
        title: "Transgenic Animals & Biopharming",
        shortNote: "Engineering livestock genomes to express human therapeutic proteins in secretions such as milk, blood, or egg whites.",
        importantPoints: ["Tissue-specific promoters (e.g., mammary beta-casein promoter)", "ATryn: recombinant human antithrombin produced in goat milk", "Pronuclear microinjection of fertilized zygotes", "Biosafety and ethical considerations in animal welfare"],
        relatedTechniques: ["Pronuclear DNA microinjection", "Southern blot verification of transgene integration", "Protein purification from milk whey"]
      },
      {
        title: "Assisted Reproductive Technologies (ART)",
        shortNote: "Clinical and veterinary procedures including In Vitro Fertilization (IVF), Artificial Insemination (AI), and Intra-Cytoplasmic Sperm Injection (ICSI).",
        importantPoints: ["Semen cryopreservation in liquid nitrogen (-196°C)", "Superovulation induction with gonadotropins", "Intra-Cytoplasmic Sperm Injection (ICSI) for severe male infertility", "Pre-implantation Genetic Diagnosis (PGD) on blastomeres"],
        relatedTechniques: ["Sperm motility CASA analysis", "In vitro embryo culture systems", "Laser-assisted embryo biopsy"]
      },
      {
        title: "Stem Cells & Regenerative Medicine",
        shortNote: "Undifferentiated cells capable of self-renewal and multilineage differentiation into specialized cell types.",
        importantPoints: ["Embryonic Stem Cells (ESCs) derived from inner cell mass of blastocysts", "Induced Pluripotent Stem Cells (iPSCs) generated via Yamanaka factors (Oct4, Sox2, Klf4, c-Myc)", "Adult mesenchymal stem cells from bone marrow and adipose tissue", "Organoid generation for in vitro disease modeling"],
        relatedTechniques: ["iPSC reprogramming via Sendai viral vectors", "Alkaline phosphatase stemness staining", "Teratoma pluripotency formation assay"]
      }
    ],
    diagrams: [
      { title: "Somatic Cell Nuclear Transfer (SCNT) Workflow", description: "Enucleation of recipient oocyte, somatic cell injection/fusion, electrical activation, blastocyst culture, and surrogate implantation." },
      { title: "Induced Pluripotent Stem Cell (iPSC) Induction", description: "Adult somatic fibroblast reprogrammed by Yamanaka factors into pluripotency, differentiating into endoderm, mesoderm, and ectoderm." }
    ],
    laboratoryTechniques: [
      { title: "Subculturing of Adherent Animal Cells", description: "Washing with PBS, enzymatic detachment with Trypsin-EDTA, neutralization with serum-containing media, and re-seeding at split ratio." },
      { title: "Cryopreservation & Thawing of Cell Lines", description: "Controlled freezing at -1°C/min in freezing containers (Mr. Frosty) with 10% DMSO and rapid thawing at 37°C water bath." }
    ],
    experiments: [
      { title: "In Vitro Culturing and Passaging of Vero Cell Line", objective: "Perform aseptic passaging of African green monkey kidney (Vero) cells and evaluate viability.", protocol: "1. Aspirate spent medium. 2. Wash with sterile PBS. 3. Add 0.25% Trypsin-EDTA and incubate for 3 min at 37°C. 4. Resuspend in DMEM + 10% FBS. 5. Count cells and plate 1x10^5 cells/mL." }
    ],
    mcqs: [
      {
        question: "Which combination of transcription factors represents the classic 'Yamanaka factors' for generating iPSCs?",
        options: ["Oct4, Sox2, Klf4, c-Myc", "Nanog, Lin28, p53, Rb", "GATA4, Mef2c, Tbx5, Hand2", "MyoD, Pax7, Myf5, Mrf4"],
        correct: 0,
        explanation: "Shinya Yamanaka demonstrated in 2006 that the four factors Oct4, Sox2, Klf4, and c-Myc are sufficient to reprogram adult somatic cells into induced pluripotent stem cells."
      }
    ],
    vivaQuestions: [
      {
        question: "Why is Fetal Bovine Serum (FBS) widely used in animal cell culture, and what are its drawbacks?",
        answer: "FBS provides vital growth factors, hormones, attachment proteins (fibronectin), and trace minerals. Drawbacks include high batch-to-batch variability, risk of viral/prion contamination, and high cost."
      }
    ],
    researchPapers: [
      { title: "Viable Offspring Derived from Fetal and Adult Mammalian Cells", authors: "Wilmut, I., et al.", journal: "Nature", year: 1997, note: "Historic cloning of Dolly the sheep." },
      { title: "Induction of Pluripotent Stem Cells from Mouse Embryonic and Adult Fibroblast Cultures", authors: "Takahashi, K., Yamanaka, S.", journal: "Cell", year: 2006, note: "Pioneering discovery of iPSCs." }
    ]
  },

  /* 11. Plant Biotechnology */
  {
    id: "plant-biotechnology",
    name: "Plant Biotechnology",
    category: "Agricultural & Environmental",
    icon: "🌿",
    shortDescription: "Plant tissue culture, Agrobacterium gene transfer, transgenic crops (Bt, Roundup Ready), micropropagation, and marker-assisted breeding.",
    topicCount: 5,
    overview: "Plant Biotechnology applies cellular and molecular genetics to improve agricultural efficiency, crop resilience against biotic and abiotic stressors, and nutritional content. Through micropropagation and genetic transformation, it underpins global food security.",
    shortNotes: "Plant cells exhibit cellular totipotency. Agrobacterium tumefaciens naturally transfers T-DNA from its Ti plasmid into host plant chromosomes. Murashige and Skoog (MS) medium is the standard nutritional formulation for in vitro plant tissue culture.",
    topics: [
      {
        title: "Plant Tissue Culture",
        shortNote: "Aseptic culture of plant explants on synthetic nutrient media utilizing the intrinsic totipotency of plant cells.",
        importantPoints: ["Gottlieb Haberlandt: father of plant tissue culture", "Murashige and Skoog (MS) media components", "Callus induction: dedifferentiation of explant cells", "Organogenesis and somatic embryogenesis pathways"],
        relatedTechniques: ["Explant surface sterilization with bleach/HgCl2", "Subculturing under photoperiod lighting", "Hardening and acclimatization in green houses"]
      },
      {
        title: "Agrobacterium-Mediated Transformation",
        shortNote: "Using the natural genetic engineer Agrobacterium tumefaciens to deliver foreign genes into plant genomes via engineered binary Ti vectors.",
        importantPoints: ["Virulence (vir) genes encode machinery for T-DNA processing and transfer", "T-DNA bounded by 25 bp direct repeats (left and right borders)", "Disarmed Ti plasmids lack crown gall oncogenes", "Acetosyringone induces vir gene expression"],
        relatedTechniques: ["Binary vector cloning in E. coli and Agrobacterium", "Floral dip transformation of Arabidopsis thaliana", "GUS reporter gene histochemical staining"]
      },
      {
        title: "Genetically Modified Crops",
        shortNote: "Commercial crop varieties modified with foreign transgenes conferring agronomic benefits including pest resistance and herbicide tolerance.",
        importantPoints: ["Bt cotton/corn expressing Cry crystalline endotoxins targeting bollworms", "Roundup Ready crops expressing bacterial EPSPS enzyme tolerant to glyphosate", "Golden Rice engineered with phytoene synthase and carotene desaturase", "RNA interference crops (e.g., Arctic Apple resisting browning)"],
        relatedTechniques: ["ELISA detection of Cry protein expression", "PCR verification of transgene integration", "Field trial biosafety monitoring"]
      },
      {
        title: "Micropropagation & Synthetic Seeds",
        shortNote: "Rapid clonal multiplication of true-to-type, pathogen-free elite plant varieties and encapsulation of somatic embryos.",
        importantPoints: ["Shoot tip and meristem culture for producing virus-free stocks", "Multiplication rate exponential compared to traditional cuttings", "Synthetic seeds: encapsulation of somatic embryos in sodium alginate beads", "Conservation of endangered germplasm"],
        relatedTechniques: ["Meristem dome dissection under stereomicroscope", "Bead polymerization in CaCl2", "In vitro slow-growth cryopreservation"]
      },
      {
        title: "Marker-Assisted Selection (MAS)",
        shortNote: "Accelerated plant breeding selecting desirable traits based on molecular DNA markers linked to genes rather than waiting for phenotypic expression.",
        importantPoints: ["Molecular markers: RFLP, RAPD, SSR (microsatellites), and SNPs", "Quantitative Trait Loci (QTL) mapping", "Reduces breeding cycles by decades", "Drought tolerance and disease resistance gene pyramiding"],
        relatedTechniques: ["High-throughput DNA extraction from leaf discs", "Multiplex PCR marker genotyping", "Capillary electrophoresis fragment sizing"]
      }
    ],
    diagrams: [
      { title: "Agrobacterium Ti-Plasmid & T-DNA Transfer Mechanism", description: "Acetosyringone signaling, VirA/VirG two-component activation, VirD2 nicking of T-DNA, and transfer via type IV secretion system." },
      { title: "Plant Micropropagation Cycle", description: "Selection of mother explant, multiplication, rooting on auxin medium, hardening, and greenhouse field transfer." }
    ],
    laboratoryTechniques: [
      { title: "GUS Histochemical Staining Assay", description: "Incubating transformed plant tissues with X-Gluc substrate; beta-glucuronidase enzyme cleaves it to yield an indigo blue precipitate." },
      { title: "Preparation of Murashige and Skoog (MS) Media", description: "Compounding macronutrients, micronutrients, iron-EDTA, vitamins, sucrose, adjusting pH to 5.8, and solidifying with 0.8% agar." }
    ],
    experiments: [
      { title: "Callus Induction from Carrot Root Explants", objective: "Induce dedifferentiated callus mass on MS medium supplemented with 2,4-D auxin.", protocol: "1. Surface sterilize carrot root in 70% ethanol and 1% NaOCl. 2. Slice 5 mm discs. 3. Inoculate onto MS + 1 mg/L 2,4-D. 4. Incubate in dark at 25°C. 5. Observe callus emergence after 3-4 weeks." }
    ],
    mcqs: [
      {
        question: "Which phenolic compound released by wounded plant tissues induces the virulence (vir) genes of Agrobacterium tumefaciens?",
        options: ["Salicylic acid", "Acetosyringone", "Gibberellic acid", "Abscisic acid"],
        correct: 1,
        explanation: "Acetosyringone is a wound-response phenolic compound recognized by the VirA transmembrane receptor, triggering the vir phosphorylation cascade."
      }
    ],
    vivaQuestions: [
      {
        question: "Why is meristem culture uniquely successful in eradicating viruses from infected plant varieties?",
        answer: "Apical meristems have high metabolic activity, rapid cell division outpacing viral replication, high auxin levels that inhibit viral replication, and lack developed vascular connections (phloem) through which viruses travel."
      }
    ],
    researchPapers: [
      { title: "Engineering the Provitamin A (beta-Carotene) Biosynthetic Pathway into (Carotenoid-Free) Rice Endosperm", authors: "Ye, X., et al.", journal: "Science", year: 2000, note: "Landmark paper creating Golden Rice." }
    ]
  },

  /* 12. Biochemistry */
  {
    id: "biochemistry",
    name: "Biochemistry",
    category: "Core Molecular & Cellular",
    icon: "⚗️",
    shortDescription: "Bioenergetics, enzyme kinetics (Michaelis-Menten), carbohydrate/lipid metabolism, protein structures, and metabolic regulation.",
    topicCount: 5,
    overview: "Biochemistry unravels the chemical processes and molecular logic within living organisms. It covers the structures, dynamics, and enzymatic transformations of biomacromolecules—proteins, nucleic acids, carbohydrates, and lipids—that sustain biological systems.",
    shortNotes: "Enzymes lower activation energy without altering equilibrium. Michaelis-Menten kinetics: V0 = (Vmax * [S]) / (Km + [S]). Glycolysis yields 2 ATP and 2 NADH net. TCA cycle oxidizes acetyl-CoA generating NADH/FADH2 for oxidative phosphorylation.",
    topics: [
      {
        title: "Protein Structure & Folding",
        shortNote: "Hierarchical architecture of proteins: primary (amino acid sequence), secondary (alpha-helices, beta-sheets), tertiary (3D fold), and quaternary (multimers).",
        importantPoints: ["Peptide bond is planar and exhibits partial double-bond character", "Ramachandran plot maps allowed phi and psi dihedral angles", "Forces stabilizing tertiary structure: hydrophobic collapse, H-bonds, salt bridges, disulfide bonds", "Chaperone proteins (Hsp70, GroEL/ES) assist proper folding"],
        relatedTechniques: ["Circular Dichroism (CD) spectroscopy", "X-ray crystallography", "SDS-PAGE electrophoresis"]
      },
      {
        title: "Enzyme Kinetics & Catalysis",
        shortNote: "Quantitative study of enzyme-catalyzed reaction rates, active site mechanisms, and inhibition modes.",
        importantPoints: ["Michaelis constant (Km) represents substrate concentration at half-maximal velocity", "Lineweaver-Burk double-reciprocal plot converts kinetics to linear format", "Competitive inhibition increases apparent Km without changing Vmax", "Non-competitive inhibition decreases Vmax with constant Km"],
        relatedTechniques: ["Spectrophotometric enzyme activity assays", "Lineweaver-Burk slope/intercept analysis", "Bi-substrate kinetics analysis"]
      },
      {
        title: "Carbohydrate Metabolism",
        shortNote: "Biochemical pathways processing carbohydrates: Glycolysis, Gluconeogenesis, Pentose Phosphate Pathway, and the Citric Acid (Krebs) Cycle.",
        importantPoints: ["Glycolysis: Embden-Meyerhof-Parnas pathway converting glucose to 2 pyruvate", "Key regulatory enzymes: Hexokinase, Phosphofructokinase-1 (PFK-1), Pyruvate kinase", "Pyruvate dehydrogenase complex links glycolysis to TCA cycle", "TCA cycle produces 3 NADH, 1 FADH2, and 1 GTP per turn"],
        relatedTechniques: ["Enzymatic glucose oxidase assays", "Lactate dehydrogenase coupled spectrophotometry", "13C isotope metabolic flux tracing"]
      },
      {
        title: "Lipid Metabolism & Bioenergetics",
        shortNote: "Synthesis and degradation of fatty acids, beta-oxidation in mitochondria, ketone body generation, and cholesterol biosynthesis.",
        importantPoints: ["Carnitine shuttle transports acyl-CoA into mitochondrial matrix", "Beta-oxidation generates FADH2, NADH, and acetyl-CoA per 2-carbon cycle", "Chemiosmotic hypothesis: proton gradient drives ATP synthase", "Electron transport chain complexes I, II, III, and IV"],
        relatedTechniques: ["Gas chromatography fatty acid methyl ester (FAME) analysis", "Oxygen electrode respirometry", "Thin-Layer Chromatography (TLC) of lipids"]
      },
      {
        title: "Amino Acid & Nucleotide Metabolism",
        shortNote: "Transamination, deamination, the urea cycle for nitrogen excretion, and de novo versus salvage synthesis of purine and pyrimidine nucleotides.",
        importantPoints: ["Transaminases (ALT, AST) use pyridoxal phosphate (PLP) cofactor", "Urea cycle disposes toxic ammonia in liver mitochondria/cytosol", "Inborn errors of metabolism: Phenylketonuria (PKU), Maple syrup urine disease", "Salvage pathway relies on HGPRT enzyme; deficiency causes Lesch-Nyhan syndrome"],
        relatedTechniques: ["Ninhydrin colorimetric amino acid testing", "Blood Urea Nitrogen (BUN) clinical assays", "HPLC nucleotide profiling"]
      }
    ],
    diagrams: [
      { title: "Lineweaver-Burk Plot of Enzyme Inhibition", description: "Double-reciprocal lines contrasting Competitive (intersect on y-axis) vs Non-competitive (intersect on x-axis)." },
      { title: "Mitochondrial Electron Transport Chain", description: "Complexes I through IV, ubiquinone, cytochrome c, proton pumping across inner membrane, and Complex V (ATP synthase)." }
    ],
    laboratoryTechniques: [
      { title: "Bradford Protein Assay", description: "Coomassie Brilliant Blue G-250 dye shifts absorbance from 465 nm to 595 nm upon binding basic amino acids; quantified against BSA standard." },
      { title: "Estimation of Reducing Sugars by DNSA Method", description: "3,5-Dinitrosalicylic acid reduced by free carbonyls to 3-amino-5-nitrosalicylic acid yielding brown-red product measured at 540 nm." }
    ],
    experiments: [
      { title: "Effect of Substrate Concentration on Salivary Amylase Kinetics", objective: "Determine the Km and Vmax of salivary amylase using varying concentrations of starch substrate and DNSA reagent.", protocol: "1. Prepare starch solutions ranging from 0.1% to 2%. 2. Add diluted salivary amylase. 3. Incubate at 37°C for 5 min. 4. Stop reaction with DNSA and boil for 5 min. 5. Measure OD540 and construct Lineweaver-Burk plot." }
    ],
    mcqs: [
      {
        question: "In the Lineweaver-Burk double-reciprocal plot (1/V vs 1/[S]), the y-intercept is equal to:",
        options: ["-1/Km", "1/Vmax", "Km/Vmax", "Vmax/Km"],
        correct: 1,
        explanation: "From the equation 1/V = (Km/Vmax)(1/[S]) + 1/Vmax, setting 1/[S] = 0 gives the y-intercept equal to 1/Vmax."
      }
    ],
    vivaQuestions: [
      {
        question: "What is the biological significance of the Hexose Monophosphate (HMP) shunt / Pentose Phosphate Pathway?",
        answer: "The pathway serves two critical roles without generating ATP: 1. Produces NADPH for reductive biosyntheses (fatty acid, cholesterol) and antioxidant glutathione reduction; 2. Generates Ribose-5-phosphate for nucleotide synthesis."
      }
    ],
    researchPapers: [
      { title: "The Kinetics of Invertin Action", authors: "Michaelis, L., Menten, M.L.", journal: "Biochem Z", year: 1913, note: "Pioneering mathematical model of enzyme kinetics." }
    ]
  },

  /* 13. Bioinformatics */
  {
    id: "bioinformatics",
    name: "Bioinformatics",
    category: "Computational & Bioethics",
    icon: "💻",
    shortDescription: "Sequence alignment (BLAST, FASTA), biological databases, phylogenetics, molecular docking, and structural modeling.",
    topicCount: 5,
    overview: "Bioinformatics integrates computer science, statistics, and molecular biology to acquire, store, analyze, and visualize biological data. It powers everything from genome annotation to structure-guided rational drug design and computational immunology.",
    shortNotes: "NCBI GenBank, EMBL, and DDBJ form the International Nucleotide Sequence Database Collaboration. BLAST finds local regions of similarity between sequences. Scoring matrices: PAM (evolutionary divergence) and BLOSUM (conserved blocks, e.g., BLOSUM62).",
    topics: [
      {
        title: "Biological Databases",
        shortNote: "Primary, secondary, and specialized public repositories cataloging nucleotide sequences, protein structures, and metabolic pathways.",
        importantPoints: ["Primary nucleotide: GenBank, EMBL-EBI, DDBJ", "Protein sequence: UniProtKB (Swiss-Prot curated, TrEMBL unreviewed)", "Protein 3D structure: Protein Data Bank (PDB)", "Metabolic and pathway: KEGG, Reactome"],
        relatedTechniques: ["Entrez programmatic search (E-utilities)", "FASTA sequence formatting", "PDB file coordinate parsing"]
      },
      {
        title: "Sequence Alignment Algorithms",
        shortNote: "Computational comparison of nucleic acid or protein sequences to identify homologous regions indicating evolutionary conservation.",
        importantPoints: ["Needleman-Wunsch algorithm for global alignment (dynamic programming)", "Smith-Waterman algorithm for local alignment", "BLAST (Basic Local Alignment Search Tool) heuristic method", "Scoring matrices: PAM250 vs BLOSUM62"],
        relatedTechniques: ["BLASTn, BLASTp, BLASTx executions", "Multiple Sequence Alignment via Clustal Omega / MUSCLE", "E-value statistical interpretation"]
      },
      {
        title: "Molecular Modeling & AlphaFold",
        shortNote: "Predicting and visualizing 3D tertiary and quaternary structures of proteins from primary amino acid sequences.",
        importantPoints: ["Homology (comparative) modeling based on homologous templates", "Ab initio structure prediction for proteins without templates", "AlphaFold deep learning neural network predicting atomic coordinates", "Model quality assessment using Ramachandran plots"],
        relatedTechniques: ["PyMOL and UCSF Chimera 3D visualization", "PROCHECK structure validation", "AlphaFold Colab prediction"]
      },
      {
        title: "Phylogenetic Analysis",
        shortNote: "Inferring evolutionary relationships and ancestral lineages among biological species or genes through computational tree construction.",
        importantPoints: ["Distance-based methods: UPGMA, Neighbor-Joining (NJ)", "Character-based methods: Maximum Parsimony, Maximum Likelihood", "Bootstrap resampling assessing statistical branch support", "Rooted vs unrooted phylogenetic trees"],
        relatedTechniques: ["MEGA (Molecular Evolutionary Genetics Analysis) software", "PhyML maximum likelihood tree generation", "FigTree cladogram rendering"]
      },
      {
        title: "Molecular Docking & CADD",
        shortNote: "Computer-Aided Drug Design simulating binding orientations and binding free energy of small-molecule ligands into receptor binding pockets.",
        importantPoints: ["Receptor active site grid generation", "Conformational search algorithms (genetic algorithms)", "Scoring functions estimating binding affinity (delta-G, kcal/mol)", "Virtual screening of chemical libraries (ZINC database)"],
        relatedTechniques: ["AutoDock Vina molecular docking", "Open Babel chemical file conversion", "LigPlot 2D protein-ligand interaction mapping"]
      }
    ],
    diagrams: [
      { title: "Dynamic Programming Alignment Matrix", description: "Needleman-Wunsch grid showing initialization, gap penalties, matrix fill, and traceback path." },
      { title: "Protein-Ligand Docking Complex in Active Site", description: "Ribbon representation of receptor pocket with ligand forming hydrogen bonds, salt bridges, and hydrophobic contacts." }
    ],
    laboratoryTechniques: [
      { title: "BLASTp Querying & E-Value Evaluation", description: "Submitting unknown query sequence to search non-redundant database to identify homologs based on lowest Expect (E) value." },
      { title: "Visualizing PDB Structures in PyMOL", description: "Loading PDB ID, rendering cartoon secondary structure, highlighting active site catalytic triad residues, and calculating distances." }
    ],
    experiments: [
      { title: "Phylogenetic Analysis of Vertebrate Hemoglobin Subunit Beta", objective: "Retrieve beta-globin sequences across 10 vertebrate species, perform multiple alignment, and construct a Neighbor-Joining tree.", protocol: "1. Download FASTA sequences from UniProt. 2. Align in MEGA using ClustalW. 3. Construct Neighbor-Joining tree with 1000 bootstrap replicates. 4. Interpret evolutionary divergence." }
    ],
    mcqs: [
      {
        question: "Which matrix is the default substitution scoring matrix used in NCBI BLASTp for protein alignment?",
        options: ["PAM250", "BLOSUM62", "PAM100", "BLOSUM45"],
        correct: 1,
        explanation: "BLOSUM62 is the benchmark default matrix optimized for detecting moderately divergent protein sequence alignments (~62% identity clustering)."
      }
    ],
    vivaQuestions: [
      {
        question: "What does the Expect (E) value in a BLAST search output signify?",
        answer: "The E-value represents the number of distinct alignments with a score equal to or better than S that are expected to occur purely by chance in a database search of given size. An E-value close to zero (e.g., 1e-50) indicates high statistical significance and genuine homology."
      }
    ],
    researchPapers: [
      { title: "Basic Local Alignment Search Tool (BLAST)", authors: "Altschul, S.F., et al.", journal: "J Mol Biol", year: 1990, note: "Foundational paper on the BLAST algorithm." },
      { title: "Highly Accurate Protein Structure Prediction with AlphaFold", authors: "Jumper, J., et al.", journal: "Nature", year: 2021, note: "Breakthrough paper on deep-learning structural biology." }
    ]
  },

  /* 14. Biostatistics */
  {
    id: "biostatistics",
    name: "Biostatistics",
    category: "Computational & Bioethics",
    icon: "📈",
    shortDescription: "Descriptive statistics, hypothesis testing (t-test, ANOVA), chi-square, regression, p-values, and clinical trial design.",
    topicCount: 5,
    overview: "Biostatistics applies mathematical statistics to biological, medical, and agricultural experimental data. It provides the rigorous inferential framework needed to test hypotheses, analyze clinical trials, and derive reliable scientific conclusions.",
    shortNotes: "Null hypothesis (H0): no significant difference. p-value < 0.05 rejects H0. Student's t-test compares means of 2 groups; ANOVA compares means of 3+ groups. Standard error of mean (SEM) = SD / sqrt(n).",
    topics: [
      {
        title: "Descriptive Statistics",
        shortNote: "Summarizing biological datasets through measures of central tendency (mean, median, mode) and dispersion (standard deviation, variance, IQR).",
        importantPoints: ["Normal (Gaussian) distribution: 68-95-99.7 rule", "Parametric data assumes normal distribution; non-parametric does not", "Standard Deviation (SD) describes data spread; SEM describes precision of mean", "Box-and-whisker plots identify distribution skewness and outliers"],
        relatedTechniques: ["Shapiro-Wilk normality testing", "GraphPad Prism statistical charting", "Outlier detection using Grubbs' test"]
      },
      {
        title: "Hypothesis Testing & Student's t-Test",
        shortNote: "Inferential methods evaluating whether observed experimental differences between two sample groups are statistically significant or due to chance.",
        importantPoints: ["Formulating Null (H0) and Alternative (H1) hypotheses", "Type I error (alpha, false positive) and Type II error (beta, false negative)", "Unpaired (independent) t-test vs Paired t-test", "Two-tailed vs one-tailed test considerations"],
        relatedTechniques: ["Student's t-distribution lookup tables", "Power calculation determining required sample size (n)", "Confidence interval (95% CI) calculation"]
      },
      {
        title: "Analysis of Variance (ANOVA)",
        shortNote: "Hypothesis testing comparing the means of three or more experimental groups simultaneously to avoid compounding Type I error.",
        importantPoints: ["Partitioning total variance into Between-group and Within-group variance", "F-statistic = Mean Square Between / Mean Square Within", "Post-hoc multiple comparison tests: Tukey HSD, Bonferroni correction", "Two-way ANOVA evaluating two independent factors and interaction effects"],
        relatedTechniques: ["One-way ANOVA calculations", "Tukey post-hoc pairwise comparison", "Repeated measures ANOVA"]
      },
      {
        title: "Chi-Square & Non-Parametric Tests",
        shortNote: "Statistical evaluation of categorical frequency data and distributions that deviate from normal Gaussian assumptions.",
        importantPoints: ["Chi-square goodness-of-fit test: sum of (O-E)^2 / E", "Contingency table test of independence (degrees of freedom: (r-1)(c-1))", "Mann-Whitney U test (non-parametric equivalent of unpaired t-test)", "Kruskal-Wallis test (non-parametric equivalent of ANOVA)"],
        relatedTechniques: ["Fisher's exact test for small sample sizes", "Chi-square distribution evaluation", "Wilcoxon signed-rank test"]
      },
      {
        title: "Correlation, Regression & Survival Analysis",
        shortNote: "Modeling relationships between biological variables and analyzing time-to-event biomedical clinical data.",
        importantPoints: ["Pearson correlation coefficient (r) measures linear association", "Simple linear regression (y = mx + c) and coefficient of determination (R^2)", "Kaplan-Meier survival curves plotting patient survival over time", "Log-rank test comparing survival between treatment groups"],
        relatedTechniques: ["Standard curve linear regression for protein quantification", "Kaplan-Meier survival analysis in R", "Cox proportional hazards modeling"]
      }
    ],
    diagrams: [
      { title: "Standard Normal Distribution (Gaussian Bell Curve)", description: "Graph showing 68% within +/-1 SD, 95% within +/-2 SD, and 99.7% within +/-3 SD." },
      { title: "Kaplan-Meier Clinical Survival Curve", description: "Stepped plot comparing Control vs Drug-treated cohort probability of survival with vertical tick marks indicating censored subjects." }
    ],
    laboratoryTechniques: [
      { title: "Constructing a Bradford Standard Curve in Excel/R", description: "Plotting OD595 vs BSA concentration, applying linear regression trendline, evaluating R^2 >= 0.99, and calculating unknown concentrations." },
      { title: "Executing a Two-Sample t-Test in R", description: "Running t.test(treatment, control) in R console, evaluating t-statistic, degrees of freedom, and p-value." }
    ],
    experiments: [
      { title: "Statistical Evaluation of Antibiotic Efficacy Data", objective: "Perform a One-Way ANOVA and Tukey post-hoc test on bacterial inhibition zone diameters across 4 antibiotics.", protocol: "1. Measure inhibition zones in 6 replicate plates per antibiotic. 2. Verify normality. 3. Compute ANOVA table (SS, MS, F-ratio). 4. Perform Tukey HSD test to identify which antibiotics differ significantly at p < 0.05." }
    ],
    mcqs: [
      {
        question: "A Type I error (alpha) in statistical hypothesis testing occurs when the researcher:",
        options: ["Rejects a true null hypothesis (false positive)", "Fails to reject a false null hypothesis (false negative)", "Accepts the alternative hypothesis when it is true", "Calculates a negative t-statistic"],
        correct: 0,
        explanation: "A Type I error is a false positive—rejecting the null hypothesis when it is actually true. The probability of this error is set by the significance level alpha (typically 0.05)."
      }
    ],
    vivaQuestions: [
      {
        question: "Why should multiple two-sample t-tests not be used instead of a One-Way ANOVA when comparing 4 experimental groups?",
        answer: "Running multiple individual t-tests causes 'family-wise error rate inflation'. For 4 groups (6 pairwise comparisons), the chance of at least one false positive escalates to 1 - (1 - 0.05)^6 = ~26.5%. ANOVA controls this by testing overall variance first."
      }
    ],
    researchPapers: [
      { title: "The Probable Error of a Mean", authors: "Student (Gosset, W.S.)", journal: "Biometrika", year: 1908, note: "Pioneering paper introducing Student's t-distribution." }
    ]
  },

  /* 15. Bioprocess Engineering */
  {
    id: "bioprocess-engineering",
    name: "Bioprocess Engineering",
    category: "Applied & Industrial",
    icon: "🏭",
    shortDescription: "Bioreactor design, mass transfer (kLa), scale-up criteria, sterilization kinetics, and downstream purification processes.",
    topicCount: 5,
    overview: "Bioprocess Engineering applies chemical engineering principles to industrial biological operations. It bridges laboratory genetic discoveries and large-scale industrial manufacturing of enzymes, vaccines, biofuels, and therapeutic antibodies.",
    shortNotes: "Oxygen transfer is often the rate-limiting step in aerobic cultures; governed by volumetric mass transfer coefficient (kLa). Downstream processing accounts for 60-80% of biomanufacturing costs. Sterilization kinetics follows Del-factor (nabla) thermal death equations.",
    topics: [
      {
        title: "Bioreactor Design & Mixing",
        shortNote: "Engineering agitated vessels for optimal gas-liquid contact, heat removal, and shear distribution for microbial and mammalian cell cultures.",
        importantPoints: ["Impeller types: Rushton turbine (high shear, gas dispersion) vs Marine propeller (low shear)", "Power consumption in gassed and ungassed vessels", "Reynolds number determining laminar vs turbulent flow regimes", "Cooling jacket/coils dissipating metabolic heat of fermentation"],
        relatedTechniques: ["Torque meter power input measurement", "Mixing time calculation using tracer salt injection", "Computational Fluid Dynamics (CFD) simulation"]
      },
      {
        title: "Gas-Liquid Mass Transfer (kLa)",
        shortNote: "Quantifying and optimizing the rate of oxygen dissolution from gas bubbles into liquid fermentation broth.",
        importantPoints: ["Oxygen Transfer Rate (OTR) = kLa * (C* - CL)", "Oxygen Uptake Rate (OUR) = qO2 * X", "kLa influenced by agitation speed, sparging rate, and broth viscosity", "Critical dissolved oxygen concentration (Ccrit)"],
        relatedTechniques: ["Dynamic gassing-out method for kLa measurement", "Sulfite oxidation chemical method", "Exhaust gas analysis (mass spectrometry)"]
      },
      {
        title: "Sterilization Engineering",
        shortNote: "Thermal and filter sterilization kinetics ensuring complete inactivation of contaminating microorganisms in vessels, feeds, and air supplies.",
        importantPoints: ["Thermal death kinetics follows first-order reaction: -dN/dt = kd * N", "Del factor (nabla = ln(N0/N)) quantifies sterilization extent", "Continuous high-temperature short-time (HTST) sterilization preserves nutrients", "Sterile depth filtration of inlet air supplies"],
        relatedTechniques: ["Thermal death time (D-value and z-value) calculations", "Steam-in-place (SIP) thermal mapping", "Air filter aerosol challenge testing"]
      },
      {
        title: "Downstream Processing (DSP)",
        shortNote: "Unit operations to isolate, concentrate, and purify bioproducts from raw fermentation broth.",
        importantPoints: ["Solid-liquid separation: disc-stack centrifugation and microfiltration", "Cell disruption: high-pressure homogenization and bead milling", "Concentration: Ultrafiltration (tangential flow filtration) and precipitation", "High-resolution purification: affinity, ion-exchange, and size-exclusion chromatography"],
        relatedTechniques: ["Tangential Flow Filtration (TFF)", "Fast Protein Liquid Chromatography (FPLC)", "Freeze-drying (lyophilization)"]
      },
      {
        title: "Bioprocess Scale-Up",
        shortNote: "Translating laboratory shake-flask and 5L benchtop bioprocesses into 1,000L - 20,000L industrial production fermenters.",
        importantPoints: ["Scale-up criteria: constant kLa, constant power per unit volume (P/V), or constant tip speed", "Dissolved oxygen and carbon dioxide gradients in large vessels", "Fed-batch feeding strategies avoiding substrate inhibition", "Process Analytical Technology (PAT) and Quality by Design (QbD)"],
        relatedTechniques: ["Pilot plant testing", "Online Raman spectroscopy monitoring", "Scale-down model qualification"]
      }
    ],
    diagrams: [
      { title: "Standard Downstream Processing Flowsheet", description: "Harvest -> Centrifugation -> Cell Lysis -> Ultrafiltration -> Chromatography (Capture, Intermediate, Polishing) -> Formulation." },
      { title: "Dynamic Gassing-Out Method for kLa Determination", description: "Deoxygenation with N2 sparge, re-aeration curve, and graphical plot of ln(C* - CL) vs time to extract kLa slope." }
    ],
    laboratoryTechniques: [
      { title: "Measurement of kLa via Dynamic Gassing-Out", description: "Using polarographic DO probe, de-aerating broth with nitrogen gas, resuming aeration, and calculating slope." },
      { title: "Cell Disruption via French Pressure Cell", description: "Pressurizing bacterial suspension to 20,000 psi and releasing through narrow orifice to lyse cells by shear." }
    ],
    experiments: [
      { title: "Determination of Volumetric Mass Transfer Coefficient (kLa) in a 5L Fermenter", objective: "Calculate kLa at varying impeller speeds (200, 400, 600 rpm) in water using the dynamic gassing-out method.", protocol: "1. Fill bioreactor with 3L water. 2. Calibrate DO probe. 3. Sparge N2 until DO = 0%. 4. Turn on air sparging at 1 vvm and record DO rise every 5s. 5. Plot ln(C* - CL) vs time and determine kLa." }
    ],
    mcqs: [
      {
        question: "In aerobic fermentation, when oxygen uptake rate (OUR) equals oxygen transfer rate (OTR), the dissolved oxygen concentration (CL):",
        options: ["Drops to zero immediately", "Remains at a steady-state constant level", "Reaches 100% saturation", "Exceeds C* equilibrium"],
        correct: 1,
        explanation: "When the rate of oxygen supply (OTR) precisely equals the rate of microbial consumption (OUR), dCL/dt = 0 and the dissolved oxygen remains at steady state."
      }
    ],
    vivaQuestions: [
      {
        question: "Why is Tangential Flow Filtration (TFF) preferred over dead-end filtration for cell harvesting and concentration?",
        answer: "In TFF, the fluid flows tangentially across the membrane surface rather than straight through it. This sweeping action prevents cake formation and membrane fouling, allowing high-throughput concentration of biological slurries."
      }
    ],
    researchPapers: [
      { title: "Oxygen Transfer in Biochemical Processes", authors: "Van't Riet, K.", journal: "Ind Eng Chem Process Des Dev", year: 1979, note: "Classic engineering review on mass transfer and kLa correlations." }
    ]
  },

  /* 16. Genomics & Epigenomics */
  {
    id: "genomics-epigenomics",
    name: "Genomics & Epigenomics",
    category: "Core Molecular & Cellular",
    icon: "🧬",
    shortDescription: "High-throughput Next-Gen Sequencing (NGS), comparative genomics, chromatin conformation (Hi-C), DNA methylation, and single-cell epigenomics.",
    topicCount: 4,
    overview: "Genomics examines complete genomes, their organization, evolutionary divergence, and structural variations. Epigenomics layers upon this by profiling non-sequence chromatin modifications that dictate cell-type-specific gene expression.",
    shortNotes: "Illumina sequencing relies on reversible dye terminators. Long-read technologies (PacBio, Nanopore) resolve repetitive regions. DNA methylation occurs predominantly at cytosines in CpG islands. ATAC-seq maps accessible open chromatin across genomes.",
    topics: [
      {
        title: "Next-Generation Sequencing (NGS)",
        shortNote: "Massively parallel sequencing architectures that sequence millions of DNA fragments simultaneously at low cost.",
        importantPoints: ["Illumina sequencing-by-synthesis with flow-cell bridge amplification", "Pacific Biosciences Single Molecule Real-Time (SMRT) sequencing", "Oxford Nanopore direct electrical current modulation sequencing", "Whole Genome Sequencing (WGS) vs Whole Exome Sequencing (WES)"],
        relatedTechniques: ["NGS library preparation", "Bioanalyzer fragment quality control", "FastQC sequencing data metrics"]
      },
      {
        title: "Epigenomic Profiling (ATAC-Seq & ChIP-Seq)",
        shortNote: "Genome-wide mapping of chromatin accessibility, transcription factor binding sites, and post-translational histone marks.",
        importantPoints: ["ChIP-Seq: crosslinking, sonication, antibody immunoprecipitation, and sequencing", "ATAC-Seq: hyperactive Tn5 transposase inserting sequencing adapters into open chromatin", "Active histone marks (H3K4me3, H3K27ac) vs repressive marks (H3K27me3, H3K9me3)", "Super-enhancers regulating cell lineage identity"],
        relatedTechniques: ["ChIP-qPCR validation", "Tn5 transposase tagmentation", "MACS2 peak calling algorithms"]
      },
      {
        title: "DNA Methylome Mapping",
        shortNote: "Identification of 5-methylcytosine (5mC) and 5-hydroxymethylcytosine across the genome at single-nucleotide resolution.",
        importantPoints: ["Sodium bisulfite converts unmethylated cytosines to uracil while 5mC remains intact", "Whole-Genome Bisulfite Sequencing (WGBS)", "TET enzymes catalyze active DNA demethylation", "Aberrant promoter hypermethylation silencing tumor suppressors"],
        relatedTechniques: ["Bisulfite conversion PCR", "Illumina MethylationEPIC BeadChip array", "Bismark alignment tool"]
      },
      {
        title: "Comparative & Spatial Genomics",
        shortNote: "Synteny mapping between species and profiling spatial gene expression within intact histological tissue architectures.",
        importantPoints: ["Orthologs vs paralogs evolutionary classification", "Syntenic blocks revealing chromosomal rearrangements", "Spatial transcriptomics (10x Genomics Visium)", "In situ sequencing directly on histological glass slides"],
        relatedTechniques: ["Circos plot genome visualization", "10x Genomics Chromium single-cell partitioning", "Seurat R single-cell analysis"]
      }
    ],
    diagrams: [
      { title: "ATAC-Seq Mechanism", description: "Tn5 transposase binding to nucleosome-free open euchromatin, cutting DNA and ligating sequencing adapters." },
      { title: "Bisulfite Conversion Chemistry", description: "Unmethylated cytosine deaminated by sodium bisulfite to uracil, reading as thymine in PCR, while 5-methylcytosine resists." }
    ],
    laboratoryTechniques: [
      { title: "NGS Library Preparation & Quantification", description: "DNA shearing, end repair, A-tailing, adapter ligation, and fluorometric Qubit quantification." }
    ],
    experiments: [
      { title: "Bisulfite Specific PCR of Cancer Cell Line Promoter", objective: "Perform bisulfite conversion on HeLa cell DNA and analyze CDKN2A promoter methylation via methylation-specific PCR.", protocol: "1. Treat DNA with EZ DNA Methylation kit. 2. Amplify using methylated and unmethylated primer pairs. 3. Resolve on 2.5% agarose gel." }
    ],
    mcqs: [
      {
        question: "In sodium bisulfite sequencing, unmethylated cytosine residues are chemically converted into:",
        options: ["Thymine", "Uracil", "Guanine", "5-methylcytosine"],
        correct: 1,
        explanation: "Sodium bisulfite specifically deaminates unmethylated cytosines into uracil, which are subsequently amplified as thymine during PCR."
      }
    ],
    vivaQuestions: [
      {
        question: "What is the key advantage of long-read sequencing (PacBio/Nanopore) over short-read sequencing (Illumina)?",
        answer: "Long reads (10 kb - 100+ kb) can span large repetitive elements, detect complex structural variants (inversions, translocations), and assemble telomere-to-telomere chromosomes that short reads cannot resolve."
      }
    ],
    researchPapers: [
      { title: "Transposition of Native Chromatin for Fast and Sensitive Epigenomic Profiling of Open Chromatin (ATAC-seq)", authors: "Buenrostro, J.D., et al.", journal: "Nat Methods", year: 2013, note: "Original paper describing ATAC-seq." }
    ]
  },

  /* 17. Proteomics & Metabolomics */
  {
    id: "proteomics-metabolomics",
    name: "Proteomics & Metabolomics",
    category: "Core Molecular & Cellular",
    icon: "🔬",
    shortDescription: "Mass spectrometry (LC-MS/MS), MALDI-TOF, peptide mass fingerprinting, untargeted metabolomics, and biomarker discovery.",
    topicCount: 4,
    overview: "Proteomics and Metabolomics capture the dynamic biochemical functional output of genomes. Proteomics profiles protein expression, post-translational modifications, and complexes, while metabolomics quantifies small-molecule metabolic intermediates.",
    shortNotes: "Bottom-up proteomics digests proteins with trypsin prior to LC-MS/MS. MALDI-TOF uses laser desorption with chemical matrix. Metabolomics separates compounds using GC-MS or LC-MS coupled with high-resolution orbitrap analyzers.",
    topics: [
      {
        title: "Mass Spectrometry in Proteomics",
        shortNote: "Ionization, mass analysis, and detection of peptides to identify and quantify cellular proteomes.",
        importantPoints: ["Electrospray Ionization (ESI) and Matrix-Assisted Laser Desorption/Ionization (MALDI)", "Mass analyzers: Orbitrap, Time-of-Flight (TOF), and Quadrupoles", "Tandem mass spectrometry (MS/MS) and collision-induced dissociation", "Peptide Mass Fingerprinting (PMF) database matching"],
        relatedTechniques: ["Trypsin enzymatic digestion", "LC-MS/MS data acquisition", "MaxQuant proteomics search pipeline"]
      },
      {
        title: "Quantitative Proteomics",
        shortNote: "Comparative quantification of protein expression levels across experimental conditions and disease states.",
        importantPoints: ["Label-free quantification (LFQ) based on spectral counting and ion intensity", "Chemical isobaric tagging: TMT (Tandem Mass Tags) and iTRAQ", "Metabolic labeling: SILAC (Stable Isotope Labeling by Amino Acids in Cell Culture)", "Targeted proteomics using Multiple Reaction Monitoring (MRM/SRM)"],
        relatedTechniques: ["SILAC cell culture incorporation", "TMT labeling protocols", "Skyline targeted proteomics software"]
      },
      {
        title: "Metabolomics Profiling",
        shortNote: "High-throughput analytical chemistry measuring small molecules (<1500 Da) reflecting real-time cellular physiology.",
        importantPoints: ["Untargeted metabolomics for novel biomarker discovery", "Targeted metabolomics for precise quantification of predefined panels", "Metabolite quenching and extraction techniques", "Hydrophilic Interaction Liquid Chromatography (HILIC) for polar metabolites"],
        relatedTechniques: ["Methanol-chloroform biphasic extraction", "GC-MS derivatization with MSTFA", "MetaboAnalyst bioinformatic analysis"]
      },
      {
        title: "Post-Translational Modifications (PTMs)",
        shortNote: "Enrichment and mass spectrometric identification of covalent protein modifications including phosphorylation, ubiquitination, and glycosylation.",
        importantPoints: ["Phosphoproteomics: TiO2 and Fe-NTA immobilized metal affinity enrichment", "Ubiquitin remnant profiling using anti-diGly antibodies", "Glycoproteomics characterizing N-linked and O-linked glycans", "Regulatory cross-talk between multiple PTMs on single proteins"],
        relatedTechniques: ["TiO2 phosphopeptide enrichment", "HCD fragmentation in Orbitrap", "PTM localization probability scoring"]
      }
    ],
    diagrams: [
      { title: "Tandem Mass Spectrometry (MS/MS) Peptide Sequencing", description: "Precursor ion selection in Q1, fragmentation in collision cell, and fragment ion m/z spectrum in Q3." },
      { title: "SILAC Quantitative Proteomics Workflow", description: "Light vs Heavy isotope labeling, mixing, digestion, and MS doublet peak intensity ratio comparison." }
    ],
    laboratoryTechniques: [
      { title: "In-Gel Tryptic Digestion for Mass Spectrometry", description: "Destaining Coomassie gel bands, reduction with DTT, alkylation with iodoacetamide, and cleavage with trypsin." }
    ],
    experiments: [
      { title: "MALDI-TOF Identification of Bovine Serum Albumin", objective: "Digest BSA with trypsin, spot on MALDI target plate with CHCA matrix, and query MASCOT database with resulting PMF.", protocol: "1. Digest 1 ug BSA with trypsin. 2. Mix 1 uL sample with 1 uL alpha-cyano-4-hydroxycinnamic acid. 3. Spot and dry on plate. 4. Acquire MALDI-TOF spectrum. 5. Search MASCOT." }
    ],
    mcqs: [
      {
        question: "Which enzyme is the most widely utilized endopeptidase in bottom-up proteomics, specifically cleaving at the C-terminus of Lys and Arg?",
        options: ["Pepsin", "Chymotrypsin", "Trypsin", "Proteinase K"],
        correct: 2,
        explanation: "Trypsin cleaves specifically at the carboxyl side of basic lysine and arginine residues (except when followed by proline), generating ideal 2+ and 3+ charged peptides for MS/MS."
      }
    ],
    vivaQuestions: [
      {
        question: "What is the difference between targeted and untargeted metabolomics?",
        answer: "Untargeted metabolomics profiles all detectable small molecules simultaneously to discover unexpected changes and novel biomarkers without prior hypothesis. Targeted metabolomics measures a predefined, validated set of known metabolites with absolute quantification using internal standards."
      }
    ],
    researchPapers: [
      { title: "Shotgun Proteomics", authors: "McDonald, W.H., Yates, J.R.", journal: "Dis Markers", year: 2002, note: "Review of high-throughput multidimensional LC-MS/MS proteomics." }
    ]
  },

  /* 18. Synthetic Biology */
  {
    id: "synthetic-biology",
    name: "Synthetic Biology",
    category: "Applied & Industrial",
    icon: "🧬",
    shortDescription: "BioBricks, synthetic genomes, minimal cells (JCVI-syn3.0), genetic logic gates, cell-free expression, and biosensors.",
    topicCount: 4,
    overview: "Synthetic Biology treats biological systems as programmable engineering substrates. By creating standardized biological parts (BioBricks) and de novo synthesized genomes, it engineers microorganisms to manufacture materials, pharmaceuticals, and synthetic fuels.",
    shortNotes: "Synthetic biology applies engineering principles of abstraction, modularity, and standardization. Craig Venter created the first synthetic bacterial cell (JCVI-syn1.0) in 2010. Genetic circuits function like electronic breadboards with AND/OR logic gates.",
    topics: [
      {
        title: "Standard Biological Parts & BioBricks",
        shortNote: "Standardized DNA sequences with defined restriction site prefixes and suffixes allowing universal modular assembly.",
        importantPoints: ["iGEM registry of standard biological parts", "Promoters, RBS, coding sequences, and terminators as modular blocks", "Golden Gate modular assembly utilizing Type IIS restriction enzymes (BsaI)", "Gibson isothermal assembly joining overlapping fragments"],
        relatedTechniques: ["Golden Gate assembly protocols", "BioBrick standard assembly (RFC 10)", "Colony PCR screening of multi-part assemblies"]
      },
      {
        title: "Synthetic Genomes & Minimal Cells",
        shortNote: "Complete de novo chemical synthesis of whole bacterial genomes and reduction to minimal essential gene sets.",
        importantPoints: ["Mycoplasma mycoides JCVI-syn1.0: first synthetic living cell", "JCVI-syn3.0: minimal genome of 473 genes sustaining cellular life", "Synthesis of synthetic yeast chromosomes (Sc2.0 project)", "Redefining minimal biological requirements for autonomy"],
        relatedTechniques: ["Oligonucleotide chip synthesis", "Yeast homologous recombination assembly", "Whole-genome transplantation into recipient bacteria"]
      },
      {
        title: "Cell-Free Synthetic Biology",
        shortNote: "In vitro transcription-translation systems operating without living cellular membranes, accelerating circuit prototyping.",
        importantPoints: ["Cell extracts (E. coli, wheat germ, rabbit reticulocyte) containing protein synthesis machinery", "Rapid circuit testing within hours instead of days", "Paper-based freeze-dried diagnostics (e.g., Zika and Ebola point-of-care tests)", "Safe biosensing without risk of environmental GMO release"],
        relatedTechniques: ["Cell-free extract preparation", "Lyophilized reaction reconstitution", "Fluorescent reporter plate reader assays"]
      },
      {
        title: "Xenobiology & Expanded Genetic Codes",
        shortNote: "Synthesizing unnatural nucleic acids (XNAs) and expanding the genetic code to incorporate non-canonical amino acids (ncAAs).",
        importantPoints: ["Unnatural base pairs (e.g., d5SICS and dNaM) replicating in vivo", "Reassigning amber stop codons (TAG) via orthogonal tRNA-synthetase pairs", "Engineered ribosomes incorporating D-amino acids and beta-amino acids", "Biocontainment fail-safes dependent on synthetic unnatural nutrients"],
        relatedTechniques: ["Amber suppression assays", "Orthogonal aminoacyl-tRNA synthetase evolution", "Mass spectrometric validation of ncAA incorporation"]
      }
    ],
    diagrams: [
      { title: "Golden Gate Type IIS Assembly Mechanism", description: "BsaI cutting outside recognition sequence leaving non-palindromic 4-bp overhangs, allowing seamless scarless multi-part assembly." },
      { title: "Genetic Logic Gate (AND Gate)", description: "Two chemical inputs required simultaneously to activate complementary promoter modules that transcribe GFP." }
    ],
    laboratoryTechniques: [
      { title: "Golden Gate Multi-Part Cloning", description: "One-pot restriction-ligation reaction using BsaI and T4 DNA ligase to assemble 4 fragments simultaneously into an expression vector." }
    ],
    experiments: [
      { title: "Assembly and Testing of an IPTG-Inducible RFP Genetic Circuit", objective: "Assemble a promoter-RBS-RFP-terminator BioBrick construct and quantify fluorescence in a microplate reader.", protocol: "1. Perform Gibson assembly of parts. 2. Transform into E. coli. 3. Induce with varying IPTG concentrations (0-1 mM). 4. Measure RFP fluorescence (Ex 584 nm / Em 607 nm)." }
    ],
    mcqs: [
      {
        question: "Type IIS restriction endonucleases (such as BsaI) are unique because they:",
        options: ["Cleave outside their recognition sequence at a defined distance", "Do not require Mg2+ for catalysis", "Cleave RNA-DNA hybrids exclusively", "Require ATP hydrolysis for movement along DNA"],
        correct: 0,
        explanation: "Type IIS enzymes recognize an asymmetric sequence and cut downstream outside that sequence, generating customizable overhangs essential for seamless Golden Gate cloning."
      }
    ],
    vivaQuestions: [
      {
        question: "What is the primary motivation for developing 'Cell-Free' synthetic biology platforms?",
        answer: "Cell-free systems eliminate cellular membrane barriers, prevent cell toxicity issues from high product accumulation, allow direct addition of toxic reagents, and enable rapid circuit prototyping in hours without transformation or culturing."
      }
    ],
    researchPapers: [
      { title: "Creation of a Bacterial Cell Controlled by a Chemically Synthesized Genome", authors: "Gibson, D.G., et al.", journal: "Science", year: 2010, note: "Historic synthesis of JCVI-syn1.0." }
    ]
  },

  /* 19. Downstream Processing */
  {
    id: "downstream-processing",
    name: "Downstream Processing",
    category: "Applied & Industrial",
    icon: "🧪",
    shortDescription: "Centrifugation, cell disruption, ultrafiltration, chromatography (IEX, HIC, SEC), crystallization, and formulation.",
    topicCount: 4,
    overview: "Downstream Processing refers to the recovery, purification, and polishing of biosynthetic products—enzymes, antibiotics, and biologics—from raw bioreactor broths. It constitutes the highest operational cost in biopharmaceutical manufacturing.",
    shortNotes: "DSP steps: 1. Solid-liquid separation; 2. Cell disruption (if intracellular); 3. Concentration/enrichment; 4. High-resolution chromatography; 5. Formulation/lyophilization. Protein A affinity chromatography is the industry capture standard for mAbs.",
    topics: [
      {
        title: "Cell Harvest & Clarification",
        shortNote: "Separating biomass and cell debris from liquid culture broth utilizing centrifugation, flocculation, and filtration.",
        importantPoints: ["Continuous tubular bowl and disc-stack centrifuges", "Flocculation using cationic polymers to aggregate fine debris", "Depth filtration retaining particles through tortuous pores", "Microfiltration crossflow cassettes (0.22 um)"],
        relatedTechniques: ["Centrifugal force (RCF) optimization", "Turbidity measurement in NTU", "Filter fouling flux curve recording"]
      },
      {
        title: "Chromatographic Purification",
        shortNote: "High-resolution preparative chromatography techniques separating target proteins based on surface charge, hydrophobicity, size, and affinity.",
        importantPoints: ["Ion-Exchange Chromatography (IEX): Anion (Q, DEAE) vs Cation (SP, CM) exchangers", "Hydrophobic Interaction Chromatography (HIC): binding at high salt, eluting at low salt", "Size-Exclusion Chromatography (SEC): separation by hydrodynamic radius", "Protein A affinity chromatography for Fc-region binding of IgG antibodies"],
        relatedTechniques: ["AKTA FPLC automated system operation", "Conductivity and UV280 chromatogram monitoring", "Dynamic binding capacity (DBC) determination"]
      },
      {
        title: "Membrane Filtration & Concentration",
        shortNote: "Pressure-driven membrane separation processes including Ultrafiltration (UF) and Diafiltration (DF).",
        importantPoints: ["Molecular Weight Cut-Off (MWCO) selection (typically 3-5x smaller than target protein)", "Tangential Flow Filtration (TFF) prevents concentration polarization", "Diafiltration exchanges buffers and eliminates small-molecule salts", "Concentration factors and volumetric flux decay"],
        relatedTechniques: ["TFF cassette setup", "Transmembrane pressure (TMP) calculation", "Normalized water permeability testing"]
      },
      {
        title: "Final Polishing, Viral Clearance & Formulation",
        shortNote: "Eliminating trace host-cell impurities (HCP, HCD), viral filtration, and stabilising drug product for long-term storage.",
        importantPoints: ["Viral clearance: solvent/detergent inactivation, low pH hold, and viral nanofiltration (20 nm)", "Removal of Host Cell Proteins (HCP) and endotoxins", "Lyophilization (freeze-drying): freezing, primary sublimation, secondary drying", "Formulation excipients: sucrose, polysorbate-20, and histidine buffers"],
        relatedTechniques: ["Limulus Amebocyte Lysate (LAL) endotoxin assay", "HCP ELISA testing", "Karl Fischer moisture titration"]
      }
    ],
    diagrams: [
      { title: "Protein A Affinity Chromatography Cycle", description: "Equilibration, sample loading, wash of host impurities, and low pH (3.0-3.5) elution of monoclonal antibodies." },
      { title: "Tangential Flow Filtration (TFF) Loop", description: "Feed tank, peristaltic pump, membrane cassette with retentate recirculation and permeate collection." }
    ],
    laboratoryTechniques: [
      { title: "Ammonium Sulfate Salt Precipitation", description: "Salting-out proteins by gradually adding ammonium sulfate to specific saturation percentages and harvesting pellets by centrifugation." }
    ],
    experiments: [
      { title: "Purification of Lysozyme from Chicken Egg White via Cation Exchange", objective: "Isolate basic lysozyme (pI ~11) using SP-Sepharose cation exchange chromatography and measure enzymatic activity.", protocol: "1. Dilute egg white in buffer (pH 7.0). 2. Bind to SP-Sepharose resin. 3. Wash unbound proteins. 4. Elute with NaCl gradient (0.1 - 1.0 M). 5. Assay lysozyme activity against Micrococcus luteus." }
    ],
    mcqs: [
      {
        question: "In Hydrophobic Interaction Chromatography (HIC), binding of the target protein to the column matrix is promoted by:",
        options: ["Very low ionic strength (pure water)", "High salt concentration (e.g., 1-2 M ammonium sulfate)", "Elevated pH above 11", "Presence of non-ionic detergents"],
        correct: 1,
        explanation: "High salt concentrations strip the hydration shell around hydrophobic patches on the protein surface, promoting hydrophobic association with the hydrophobic ligands on the HIC resin."
      }
    ],
    vivaQuestions: [
      {
        question: "What is the difference between Ultrafiltration and Diafiltration in Tangential Flow Filtration?",
        answer: "Ultrafiltration concentrates the biomolecule by removing solvent through the membrane while retaining the target protein. Diafiltration washes and exchanges buffers by simultaneously adding new formulation buffer at the same rate permeate is removed, without altering product concentration."
      }
    ],
    researchPapers: [
      { title: "Downstream Processing of Monoclonal Antibodies: Current Status and Future Outlook", authors: "Shukla, A.A., et al.", journal: "Trends Biotechnol", year: 2007, note: "Benchmark review on biopharmaceutical downstream platforms." }
    ]
  },

  /* 20. Industrial Biotechnology */
  {
    id: "industrial-biotechnology",
    name: "Industrial Biotechnology",
    category: "Applied & Industrial",
    icon: "🏭",
    shortDescription: "White biotechnology, biocatalysis, industrial enzymes, biofuels, biopolymers (PHA/PLA), and bio-based commodity chemicals.",
    topicCount: 4,
    overview: "Industrial Biotechnology (White Biotechnology) employs microorganisms and enzymes to synthesize commodity chemicals, biofuels, bioplastics, and textiles. It replaces fossil-fuel chemical synthesis with green biocatalytic operations, reducing industrial carbon footprints.",
    shortNotes: "Industrial enzymes operate under mild pH and temperature compared to chemical catalysts. First-generation biofuels utilize food crops (corn, sugarcane); second-generation uses non-food lignocellulosic biomass. Polyhydroxyalkanoates (PHAs) are microbially synthesized biodegradable polymers.",
    topics: [
      {
        title: "Industrial Biocatalysis & Enzymes",
        shortNote: "Using isolated enzymes or whole microbial cells to perform regio- and stereoselective chemical syntheses in manufacturing.",
        importantPoints: ["Enzymes in detergents: proteases, lipases, and amylases", "Glucose isomerase converting glucose to high-fructose corn syrup", "Immobilized penicillin acylase for semi-synthetic antibiotic production", "Enzyme engineering for tolerance to organic solvents"],
        relatedTechniques: ["Enzyme activity standardization", "Carrier-binding immobilization", "Cross-Linked Enzyme Aggregates (CLEAs)"]
      },
      {
        title: "Biofuels & Bioenergy",
        shortNote: "Biological production of liquid transport fuels: bioethanol, biodiesel, and aviation bio-kerosene from renewable biomass.",
        importantPoints: ["1st generation (starch/sugar) vs 2nd generation (lignocellulose)", "Lignocellulose pretreatment: steam explosion, acid, and alkali hydrolysis", "Cellulase enzyme cocktails breaking down crystalline cellulose", "Biodiesel production via transesterification of algal/waste lipids"],
        relatedTechniques: ["High-performance liquid chromatography of sugars", "Gas chromatography-mass spectrometry of fatty acid methyl esters", "Bomb calorimetry energy content measurement"]
      },
      {
        title: "Bioplastics & Biopolymers",
        shortNote: "Biological synthesis of sustainable, biodegradable alternatives to petroleum-derived plastics.",
        importantPoints: ["Polyhydroxyalkanoates (PHA/PHB) accumulated as intracellular carbon storage granules", "Ralstonia eutropha (Cupriavidus necator) as primary PHA production organism", "Polylactic acid (PLA) derived from fermented lactic acid", "Biodegradation pathways in industrial composting environments"],
        relatedTechniques: ["Nile Red fluorescent staining of PHA granules", "Differential Scanning Calorimetry (DSC) polymer thermal testing", "Gel Permeation Chromatography (GPC) molecular weight sizing"]
      },
      {
        title: "Bio-Based Platform Chemicals",
        shortNote: "Fermentative production of building-block commodity chemicals historically derived from petrochemical cracking.",
        importantPoints: ["Succinic acid, lactic acid, 1,3-propanediol, and itaconic acid", "Engineered Corynebacterium glutamicum and E. coli production strains", "Circular bioeconomy utilizing agricultural crop waste", "Life Cycle Assessment (LCA) verifying carbon footprint reduction"],
        relatedTechniques: ["Continuous gas stripping fermentations", "HPLC organic acid quantification", "Metabolic pathway engineering for high-yield conversion"]
      }
    ],
    diagrams: [
      { title: "Lignocellulosic Biomass Conversion to Bioethanol", description: "Harvest -> Pretreatment -> Cellulase Enzymatic Hydrolysis -> Yeast Fermentation -> Distillation." },
      { title: "PHA Biopolymer Synthesis Pathway", description: "Acetyl-CoA converted by PhaA, PhaB, and PhaC enzymes into poly-3-hydroxybutyrate granules in bacteria." }
    ],
    laboratoryTechniques: [
      { title: "Nile Red Staining of Intracellular PHA Granules", description: "Staining bacterial smears with lipophilic Nile Red dye and observing fluorescent orange-red granules under fluorescence microscopy." }
    ],
    experiments: [
      { title: "Production and Recovery of Polyhydroxybutyrate (PHB)", objective: "Cultivate Cupriavidus necator under nitrogen limitation, extract PHB with chloroform, and weigh dry polymer yield.", protocol: "1. Grow cells in nitrogen-limited mineral medium for 72h. 2. Harvest biomass and dry. 3. Extract PHB with hot chloroform. 4. Precipitate polymer with cold methanol. 5. Weigh and calculate % dry cell weight." }
    ],
    mcqs: [
      {
        question: "Which bacterial genus is widely recognized for accumulating Polyhydroxybutyrate (PHB) up to 80% of its dry cellular biomass under nitrogen limitation?",
        options: ["Cupriavidus (Ralstonia)", "Streptomyces", "Lactobacillus", "Rhizobium"],
        correct: 0,
        explanation: "Cupriavidus necator (formerly Ralstonia eutropha) accumulates massive quantities of intracellular PHB as carbon and energy reserves when nitrogen is limited but carbon is abundant."
      }
    ],
    vivaQuestions: [
      {
        question: "What is the difference between 1st generation and 2nd generation bioethanol?",
        answer: "1st generation bioethanol is fermented directly from food crops (corn starch, sugarcane juice), which raises 'food vs. fuel' ethical debates. 2nd generation bioethanol is derived from non-food lignocellulosic residues (corn stover, wheat straw, wood chips), requiring complex pretreatment and cellulase hydrolysis."
      }
    ],
    researchPapers: [
      { title: "Industrial Biotechnology: Green Chemistry and the Future of the Chemical Industry", authors: "Sheldon, R.A.", journal: "Green Chem", year: 2014, note: "Pivotal paper on biocatalysis in the chemical sector." }
    ]
  },

  /* 21. Immunology & Immunotechnology */
  {
    id: "immunology",
    name: "Immunology & Immunotechnology",
    category: "Medical & Healthcare",
    icon: "🛡️",
    shortDescription: "Innate vs adaptive immunity, antigen-antibody interactions, MHC restriction, B/T cell development, hypersensitivity, and vaccines.",
    topicCount: 4,
    overview: "Immunology explores how biological organisms defend themselves against pathogenic microorganisms and malignant transformations. Immunotechnology applies immunological principles to diagnostic assays, monoclonal therapies, and vaccine engineering.",
    shortNotes: "Innate immunity provides rapid, non-specific defenses via neutrophils, macrophages, and complement. Adaptive immunity provides antigen-specific memory mediated by B cells (humoral) and T cells (cell-mediated). Antibodies consist of 2 heavy and 2 light chains linked by disulfide bonds.",
    topics: [
      {
        title: "Innate & Adaptive Immunity",
        shortNote: "Two complementary arms of the immune system coordinating pathogen clearance and long-term immunological memory.",
        importantPoints: ["Pattern Recognition Receptors (PRRs, e.g., Toll-like receptors) sensing PAMPs", "Phagocytosis by macrophages and dendritic cells", "B cells differentiate into plasma cells secreting antibodies", "CD4+ T helper cells orchestrate responses; CD8+ cytotoxic T cells lyse infected cells"],
        relatedTechniques: ["Phagocytosis fluorometric assay", "Neutrophil extracellular trap (NET) imaging", "Flow cytometry leukocyte immunophenotyping"]
      },
      {
        title: "Antibody Structure & Isotypes",
        shortNote: "Immunoglobulin molecular architecture, antigen-binding Fab fragments, constant Fc regions, and isotype effector functions.",
        importantPoints: ["Five major isotypes: IgG (predominant in serum), IgM (pentamer, primary response), IgA (mucosal dimer), IgE (allergic response), and IgD", "V(D)J somatic recombination generating diverse paratopes", "Somatic hypermutation and affinity maturation in germinal centers", "Opsonization, neutralization, and complement activation"],
        relatedTechniques: ["Pepsin and papain antibody cleavage", "Isoelectric focusing of antibodies", "Isotype-specific ELISA"]
      },
      {
        title: "MHC & Antigen Presentation",
        shortNote: "Major Histocompatibility Complex molecules presenting antigenic peptides to T-cell receptors.",
        importantPoints: ["MHC Class I: expressed on all nucleated cells, presents endogenous peptides to CD8+ T cells", "MHC Class II: expressed on professional APCs (dendritic cells, macrophages, B cells), presents exogenous peptides to CD4+ T cells", "Proteasome degradation and TAP transporter pathway for MHC I", "Endosomal invariant chain processing for MHC II"],
        relatedTechniques: ["MHC tetramer staining for antigen-specific T cells", "Mixed lymphocyte reaction (MLR)", "Antigen presentation assay using ELISpot"]
      },
      {
        title: "Hypersensitivity & Autoimmunity",
        shortNote: "Inappropriate immune reactions resulting in tissue damage, categorized by Coombs and Gell classifications, and breakdown of self-tolerance.",
        importantPoints: ["Type I: IgE-mediated immediate hypersensitivity (anaphylaxis, asthma)", "Type II: Antibody-mediated cytotoxic reactions (hemolytic disease of newborn)", "Type III: Immune complex-mediated tissue deposition (SLE lupus)", "Type IV: Delayed-type cell-mediated hypersensitivity (tuberculin skin test)"],
        relatedTechniques: ["Total and allergen-specific IgE testing", "Antinuclear antibody (ANA) immunofluorescence", "Tuberculin Mantoux skin test"]
      }
    ],
    diagrams: [
      { title: "Immunoglobulin G (IgG) Molecular Architecture", description: "Two heavy and two light chains, variable (VH/VL) and constant (CH/CL) domains, hinge region, and hypervariable CDR loops." },
      { title: "MHC Class I vs Class II Antigen Presentation Pathways", description: "Endogenous cytosolic proteasome TAP pathway for MHC I contrasted with exogenous endosomal degradation for MHC II." }
    ],
    laboratoryTechniques: [
      { title: "Ouchterlony Double Immunodiffusion", description: "Punching wells in agarose, loading antigen and antibody, and observing precipitation lines where optimal antibody-antigen concentrations meet." }
    ],
    experiments: [
      { title: "ABO and Rh Blood Grouping via Hemagglutination", objective: "Determine human erythrocyte blood type by testing agglutination against anti-A, anti-B, and anti-D monoclonal sera.", protocol: "1. Place 3 drops of blood on clean glass slide. 2. Add Anti-A, Anti-B, and Anti-D reagents respectively. 3. Mix with toothpicks. 4. Rock slide and observe clumping within 2 minutes." }
    ],
    mcqs: [
      {
        question: "Which antibody isotype exists predominantly as a secretory dimer providing mucosal immunity in saliva, tears, and colostrum?",
        options: ["IgG", "IgM", "IgA", "IgE"],
        correct: 2,
        explanation: "IgA is the principal immunoglobulin in external mucosal secretions, synthesized as a dimer joined by a J chain and protected from proteolysis by a secretory component."
      }
    ],
    vivaQuestions: [
      {
        question: "What is the anatomical and functional difference between primary and secondary lymphoid organs?",
        answer: "Primary lymphoid organs (bone marrow, thymus) are the sites where lymphocytes originate and mature to achieve immunocompetence. Secondary lymphoid organs (lymph nodes, spleen, MALT) are the sites where mature lymphocytes encounter antigens and initiate adaptive immune responses."
      }
    ],
    researchPapers: [
      { title: "Somatic Generation of Antibody Diversity", authors: "Tonegawa, S.", journal: "Nature", year: 1983, note: "Nobel prize paper elucidating V(D)J recombination." }
    ]
  },

  /* 22. Virology */
  {
    id: "virology",
    name: "Virology",
    category: "Medical & Healthcare",
    icon: "🦠",
    shortDescription: "Viral classification (Baltimore), replication cycles, retroviruses, oncogenic viruses, antiviral therapeutics, and plaque assays.",
    topicCount: 4,
    overview: "Virology studies viruses and virus-like submicroscopic agents. It covers viral genome architectures, infection dynamics, pathogenic mechanisms, antiviral pharmacology, and the engineering of viral vectors for vaccines and gene therapy.",
    shortNotes: "Baltimore system classifies viruses into 7 groups based on mRNA synthesis route. Retroviruses reverse-transcribe (+)ssRNA into dsDNA using reverse transcriptase. Plaque assay quantifies infectious viral titers in Plaque Forming Units (PFU/mL).",
    topics: [
      {
        title: "Baltimore Viral Classification",
        shortNote: "Taxonomic framework grouping viruses into seven distinct classes based on genome type and pathway to synthesize mRNA.",
        importantPoints: ["Group I: dsDNA (Adenovirus, Herpesvirus)", "Group II: ssDNA (Parvovirus)", "Group III: dsRNA (Rotavirus)", "Group IV: (+)ssRNA (Poliovirus, Coronaviruses)", "Group V: (-)ssRNA (Influenza, Rabies)", "Group VI: ssRNA-RT (HIV retroviruses)", "Group VII: dsDNA-RT (Hepatitis B)"],
        relatedTechniques: ["Viral genomic sequencing", "Electron microscopic virion morphology", "RT-PCR classification"]
      },
      {
        title: "Retroviruses & HIV Biology",
        shortNote: "Life cycle of retroviruses, including entry, reverse transcription, integration, provirus latency, and budding.",
        importantPoints: ["gp120/gp41 envelope glycoproteins bind CD4 receptor and CCR5/CXCR4 coreceptor", "Reverse transcriptase possesses RNA-dependent DNA polymerase and RNase H activities", "Integrase inserts viral cDNA into host chromosome", "Viral protease cleaves Gag-Pol polyproteins during virion maturation"],
        relatedTechniques: ["p24 antigen ELISA testing", "Viral load quantification via RT-qPCR", "Western blot confirmatory HIV diagnostics"]
      },
      {
        title: "Oncogenic Viruses",
        shortNote: "Viruses capable of inducing cellular transformation and malignant tumorigenesis in host tissues.",
        importantPoints: ["Human Papillomavirus (HPV) oncoproteins E6 and E7 degrade p53 and Rb tumor suppressors", "Epstein-Barr Virus (EBV) linked to Burkitt lymphoma and nasopharyngeal carcinoma", "Hepatitis B and C viruses driving hepatocellular carcinoma", "Mechanisms: insertional mutagenesis, chronic inflammation, viral oncogenes"],
        relatedTechniques: ["HPV DNA PCR typing", "Immunohistochemical staining for p16INK4a", "Transformation focus-forming assay"]
      },
      {
        title: "Antiviral Drugs & Resistance",
        shortNote: "Pharmacological inhibitors targeting specific phases of the viral lifecycle without excessive toxicity to host cells.",
        importantPoints: ["Nucleoside reverse transcriptase inhibitors (NRTIs, e.g., Acyclovir, AZT)", "Protease inhibitors blocking viral polyprotein cleavage", "Integrase strand transfer inhibitors (INSTIs)", "Direct-acting antivirals (DAAs) curing Hepatitis C"],
        relatedTechniques: ["Antiviral half-maximal inhibitory concentration (IC50) assay", "Genotypic drug resistance sequencing", "Cytopathic effect (CPE) inhibition assay"]
      }
    ],
    diagrams: [
      { title: "Baltimore Classification System Flowchart", description: "Diagram illustrating pathways from dsDNA, ssDNA, dsRNA, (+)ssRNA, and (-)ssRNA leading to mRNA." },
      { title: "HIV-1 Replication Cycle", description: "Attachment (CD4/CCR5), fusion, uncoating, reverse transcription, integration, transcription, translation, assembly, budding, and maturation." }
    ],
    laboratoryTechniques: [
      { title: "Bacteriophage Plaque Assay", description: "Mixing serial dilutions of phage with host bacteria in top agar, pouring on nutrient agar, and counting clear plaques to determine PFU/mL." }
    ],
    experiments: [
      { title: "Plaque Assay for T4 Bacteriophage Titer Determination", objective: "Infect E. coli B cultures with serial dilutions of T4 bacteriophage and calculate phage concentration in PFU/mL.", protocol: "1. Serially dilute phage stock 10^-1 to 10^-7. 2. Mix 100 uL of each dilution with 200 uL overnight E. coli. 3. Add to 3 mL molten soft agar (45°C). 4. Pour onto LB agar plates. 5. Incubate overnight at 37°C and count plaques." }
    ],
    mcqs: [
      {
        question: "In the Baltimore classification of viruses, Coronaviruses and Poliovirus belong to which class?",
        options: ["Group I (dsDNA)", "Group IV ((+)ssRNA)", "Group V ((-)ssRNA)", "Group VI (ssRNA-RT)"],
        correct: 1,
        explanation: "Coronaviruses and Picornaviruses possess positive-sense single-stranded RNA ((+)ssRNA) genomes that can function directly as mRNA in the host cell cytoplasm."
      }
    ],
    vivaQuestions: [
      {
        question: "How does Acyclovir selectively inhibit Herpes Simplex Virus replication without poisoning healthy human host cells?",
        answer: "Acyclovir is a prodrug that requires monophosphorylation by the viral-encoded enzyme Thymidine Kinase (absent in uninfected host cells). Host cellular kinases then convert it to acyclovir triphosphate, which specifically inhibits viral DNA polymerase and causes chain termination."
      }
    ],
    researchPapers: [
      { title: "Expression of Animal Virus Genomes", authors: "Baltimore, D.", journal: "Bacteriol Rev", year: 1971, note: "Original paper proposing the Baltimore classification scheme." }
    ]
  },

  /* 23. Pharmaceutical Biotechnology */
  {
    id: "pharmaceutical-biotechnology",
    name: "Pharmaceutical Biotechnology",
    category: "Medical & Healthcare",
    icon: "💊",
    shortDescription: "Drug discovery pipeline, pharmacokinetics (ADME), clinical trials, formulations, Good Manufacturing Practice (GMP), and biosimilars.",
    topicCount: 4,
    overview: "Pharmaceutical Biotechnology encompasses the scientific and regulatory processes of discovering, evaluating, and manufacturing biopharmaceutical drugs. It governs translational development from target validation through clinical trials to commercialization.",
    shortNotes: "Drug pipeline: Target Identification -> Lead Optimization -> Preclinical (animal) -> Phase I (safety) -> Phase II (efficacy) -> Phase III (large scale) -> FDA Approval. ADME: Absorption, Distribution, Metabolism, Excretion. Biosimilars require proven structural and clinical biosimilarity.",
    topics: [
      {
        title: "Drug Discovery & Development Pipeline",
        shortNote: "Multi-stage process converting a biological hypothesis into an approved commercial therapeutic.",
        importantPoints: ["Target identification and validation using CRISPR knockouts", "High-Throughput Screening (HTS) of chemical/biological libraries", "Lead optimization improving affinity and metabolic stability", "Preclinical toxicology and pharmacokinetic testing in two animal species"],
        relatedTechniques: ["HTS robotic plate reader assays", "Structure-Activity Relationship (SAR) studies", "Maximum Tolerated Dose (MTD) animal studies"]
      },
      {
        title: "Pharmacokinetics & ADME",
        shortNote: "Quantitative study of what the body does to a drug: Absorption, Distribution, Metabolism, and Excretion.",
        importantPoints: ["Bioavailability (F): fraction of administered drug reaching systemic circulation", "Volume of distribution (Vd) and protein binding (serum albumin)", "Phase I (Cytochrome P450 oxidation) and Phase II (glucuronidation conjugation) metabolism", "Clearance (CL) and elimination half-life (t1/2) calculations"],
        relatedTechniques: ["Caco-2 cell monolayer permeability assay", "Microsomal stability assay", "LC-MS/MS plasma concentration curve modeling"]
      },
      {
        title: "Clinical Trials & Regulatory Affairs",
        shortNote: "Staged human trials evaluating drug safety, dosage, and therapeutic efficacy, governed by regulatory agencies (FDA, EMA).",
        importantPoints: ["Phase I: 20-80 healthy volunteers evaluating safety and pharmacokinetics", "Phase II: 100-300 patients assessing efficacy and dose-ranging", "Phase III: 1,000-3,000 randomized controlled multicenter trials", "Phase IV: post-marketing pharmacovigilance surveillance"],
        relatedTechniques: ["Randomized double-blind trial design", "Institutional Review Board (IRB) ethical protocols", "Adverse Event Reporting System (FAERS) tracking"]
      },
      {
        title: "Good Manufacturing Practice (GMP) & Biosimilars",
        shortNote: "Strict manufacturing quality guidelines ensuring product safety, and development criteria for generic biological drugs.",
        importantPoints: ["Cleanroom classifications (ISO 5 / Grade A biosafety areas)", "Standard Operating Procedures (SOPs) and batch records", "Critical Quality Attributes (CQAs) of biologics", "Biosimilars require comprehensive analytical comparability (no clinically meaningful differences)"],
        relatedTechniques: ["Cleanroom air particle counting", "Validation of analytical methods (ICH Q2)", "Biosimilar peptide mapping and glycan fingerprinting"]
      }
    ],
    diagrams: [
      { title: "Standard 4-Phase Clinical Trial Pipeline", description: "Preclinical -> Phase I (Safety) -> Phase II (Efficacy) -> Phase III (Confirmation) -> FDA Review -> Phase IV (Post-marketing)." },
      { title: "Pharmacokinetic Plasma Concentration-Time Curve", description: "Showing Cmax, Tmax, Minimum Effective Concentration (MEC), Maximum Tolerated Concentration (MTC), and Area Under Curve (AUC)." }
    ],
    laboratoryTechniques: [
      { title: "Dissolution Testing of Solid Dosage Forms", description: "Using USP Dissolution Apparatus II (paddle method) to measure rate of active drug release over time via spectrophotometry." }
    ],
    experiments: [
      { title: "In Vitro Evaluation of Drug Permeability across Dialysis Membrane", objective: "Simulate drug release and determine release kinetics (zero-order vs first-order) across a semi-permeable membrane.", protocol: "1. Load drug solution inside dialysis bag (12 kDa MWCO). 2. Submerge in PBS receptor compartment at 37°C. 3. Sample receptor medium at 15 min intervals. 4. Measure absorbance and plot cumulative % drug released vs time." }
    ],
    mcqs: [
      {
        question: "Which phase of human clinical trials is primarily focused on evaluating drug safety, tolerability, and pharmacokinetics in a small cohort of healthy volunteers?",
        options: ["Phase I", "Phase II", "Phase III", "Phase IV"],
        correct: 0,
        explanation: "Phase I clinical trials enroll 20 to 80 healthy human subjects to establish safe dosage ranges, identify primary adverse events, and characterize human pharmacokinetics."
      }
    ],
    vivaQuestions: [
      {
        question: "What is a 'Biosimilar' and why is it not called a 'Generic' drug?",
        answer: "Generics are identical chemical copies of small-molecule drugs. Biologics are complex, large glycoproteins produced in living cells that exhibit natural microheterogeneity. A biosimilar is highly similar to the reference biologic with no clinically meaningful differences in safety or potency, but is not an exact identical clone."
      }
    ],
    researchPapers: [
      { title: "The High Cost of Critical Care: Trends in Drug Development", authors: "DiMasi, J.A., et al.", journal: "J Health Econ", year: 2016, note: "Comprehensive study on pharmaceutical R&D costs and clinical success rates." }
    ]
  },

  /* 24. Stem Cell & Regenerative Medicine */
  {
    id: "stem-cells-regenerative",
    name: "Stem Cell & Regenerative Medicine",
    category: "Medical & Healthcare",
    icon: "🌱",
    shortDescription: "Embryonic stem cells, iPSCs, adult stem cells, organoids, 3D bioprinting, and tissue engineering scaffolds.",
    topicCount: 4,
    overview: "Stem Cell Biology and Regenerative Medicine seeks to repair or replace damaged tissues and organs through cell transplantation, biomaterial scaffolds, and organoid cultures, offering solutions for degenerative conditions.",
    shortNotes: "Stem cells possess dual hallmarks: self-renewal and pluripotency/multipotency. Pluripotent stem cells differentiate into all three germ layers. Organoids are self-organizing 3D in vitro mini-tissues grown from stem cells.",
    topics: [
      {
        title: "Stem Cell Potency & Lineages",
        shortNote: "Hierarchical classification of stem cell developmental potential from totipotency to unipotency.",
        importantPoints: ["Totipotent: zygote and early blastomeres (can form embryo and placenta)", "Pluripotent: ESCs and iPSCs (can form all 3 embryonic germ layers)", "Multipotent: Hematopoietic and Mesenchymal stem cells", "Unipotent: spermatogonial stem cells"],
        relatedTechniques: ["Colony morphology characterization", "In vitro embryoid body differentiation", "Lineage-specific marker immunocytochemistry"]
      },
      {
        title: "Tissue Engineering Scaffolds & Bioprinting",
        shortNote: "Combining biomaterial scaffolds, living cells, and biochemical factors to fabricate functional replacement tissue constructs.",
        importantPoints: ["Scaffold materials: natural (collagen, gelatin, alginate) vs synthetic (PCL, PLGA)", "Extrusion, inkjet, and laser-assisted 3D bioprinting", "Scaffold porosity, mechanical stiffness, and degradation kinetics", "Vascularization challenges in thick engineered tissues"],
        relatedTechniques: ["3D bioprinter calibration with bio-inks", "Tensile mechanical testing of scaffolds", "Scanning electron microscopy of scaffold pore networks"]
      },
      {
        title: "Organoids & Assembled Tissues",
        shortNote: "Self-assembling 3D cellular structures in extracellular matrix that recapitulate native organ architecture and physiological function.",
        importantPoints: ["Intestinal, brain (cerebral), liver, and kidney organoids", "Matrigel / basement membrane matrix providing 3D biochemical cues", "Modeling human congenital disorders and infectious diseases in vitro", "Personalized drug screening platforms for cancer patient biopsies"],
        relatedTechniques: ["Matrigel droplet dome culturing", "Whole-mount organoid confocal immunofluorescence", "Light-sheet fluorescence microscopy"]
      },
      {
        title: "Cell Replacement Therapies & Ethics",
        shortNote: "Translating stem cell biology into clinical transplantation for Parkinson's disease, diabetes, and spinal cord injuries.",
        importantPoints: ["Dopaminergic neuron transplantation for Parkinson's", "Stem cell-derived pancreatic islet beta-cells for Type 1 diabetes", "Risk of teratoma formation from residual undifferentiated pluripotent cells", "Ethical frameworks surrounding human embryonic research"],
        relatedTechniques: ["Pre-transplantation teratoma safety assays", "Cell encapsulation in immunoisolation hydrogels", "Functional behavioral testing in animal models"]
      }
    ],
    diagrams: [
      { title: "Stem Cell Potency Hierarchy", description: "Zygote (Totipotent) -> Blastocyst Inner Cell Mass (Pluripotent) -> Adult Stem Cells (Multipotent) -> Specialized Cells." },
      { title: "Tissue Engineering Triad", description: "Integration of Living Cells + Biomaterial Scaffold + Biochemical Signaling Cues (Growth Factors)." }
    ],
    laboratoryTechniques: [
      { title: "Embryoid Body (EB) Formation Assay", description: "Suspending pluripotent stem cells in non-adherent plates without pluripotency factors to trigger spontaneous differentiation into all three germ layers." }
    ],
    experiments: [
      { title: "Differentiation of Mesenchymal Stem Cells into Osteocytes", objective: "Induce differentiation of bone-marrow derived MSCs using dexamethasone, beta-glycerophosphate, and ascorbic acid, and stain with Alizarin Red S.", protocol: "1. Culture MSCs to 80% confluence. 2. Switch to osteogenic induction media for 21 days. 3. Fix with 4% paraformaldehyde. 4. Stain with 2% Alizarin Red S (pH 4.2). 5. Visualize bright orange-red calcium deposits." }
    ],
    mcqs: [
      {
        question: "Which histological dye specifically binds calcium mineral deposits, serving as the standard confirmation assay for in vitro osteogenic differentiation?",
        options: ["Oil Red O", "Alizarin Red S", "Alcian Blue", "Crystal Violet"],
        correct: 1,
        explanation: "Alizarin Red S selectively forms complexes with extracellular calcium salts precipitated by mature differentiated osteoblasts, staining mineralized matrices bright red."
      }
    ],
    vivaQuestions: [
      {
        question: "Why is teratoma formation considered both an essential pluripotency test and a major clinical safety hazard for stem cell therapies?",
        answer: "In preclinical validation, the ability of cells injected into immunodeficient mice to form benign teratomas containing tissues from all three germ layers proves true pluripotency. However, in clinical transplantation, any surviving undifferentiated pluripotent cells could form dangerous teratomas inside the human patient."
      }
    ],
    researchPapers: [
      { title: "Generation of Cerebral Organoids That Model Human Brain Development and Microcephaly", authors: "Lancaster, M.A., et al.", journal: "Nature", year: 2013, note: "Pioneering paper on cerebral brain organoids." }
    ]
  },

  /* 25. Cancer Biology & Oncology */
  {
    id: "cancer-biology",
    name: "Cancer Biology & Oncology",
    category: "Medical & Healthcare",
    icon: "🔬",
    shortDescription: "Hallmarks of cancer, oncogenes, tumor suppressors (p53, Rb), metastasis, angiogenesis, and targeted immunotherapies.",
    topicCount: 4,
    overview: "Cancer Biology examines the cellular and molecular mechanisms driving malignant transformation, uncontrolled proliferation, invasion, and metastasis. Understanding these alterations enables targeted precision oncological therapeutics.",
    shortNotes: "Hanahan and Weinberg outlined the Hallmarks of Cancer. Oncogenes (e.g., Ras, Myc) arise from gain-of-function mutations; tumor suppressors (e.g., p53, Rb) require two-hit loss-of-function mutations. Metastasis cascade: invasion -> intravasation -> circulation -> extravasation -> colonization.",
    topics: [
      {
        title: "The Hallmarks of Cancer",
        shortNote: "Core biological capabilities acquired by human cells during multi-step development of malignant tumors.",
        importantPoints: ["Sustaining proliferative signaling (constitutive RTK/Ras activation)", "Evading growth suppressors (inactivation of Rb and p53)", "Resisting cell death (overexpression of anti-apoptotic Bcl-2)", "Enabling replicative immortality (reactivation of telomerase)", "Inducing angiogenesis (secretion of VEGF)", "Activating invasion and metastasis (loss of E-cadherin)"],
        relatedTechniques: ["Wound-healing scratch migration assay", "Matrigel Transwell invasion assay", "Clonogenic colony formation assay"]
      },
      {
        title: "Oncogenes vs Tumor Suppressors",
        shortNote: "Genetic drivers of carcinogenesis: dominant proto-oncogene activations contrasted with recessive tumor suppressor inactivations.",
        importantPoints: ["Proto-oncogenes mutate to oncogenes via point mutation, amplification, or translocation (e.g., BCR-ABL in CML)", "Knudson's Two-Hit Hypothesis for tumor suppressor genes", "p53 'guardian of the genome' coordinates cell cycle arrest and apoptosis", "Retinoblastoma (Rb) protein regulates E2F transcription factors"],
        relatedTechniques: ["Loss of Heterozygosity (LOH) microsatellite analysis", "Western blotting for p53 and phospho-Rb", "Fluorescence in situ hybridization (FISH) for gene amplification"]
      },
      {
        title: "Angiogenesis & Metastatic Cascade",
        shortNote: "Tumor recruitment of new blood vessels and dissemination of cancer cells to distant anatomical organs.",
        importantPoints: ["Hypoxia-Inducible Factor 1-alpha (HIF-1a) upregulates VEGF", "Epithelial-to-Mesenchymal Transition (EMT): downregulation of E-cadherin, upregulation of N-cadherin and vimentin", "Intravasation into blood/lymphatic vessels and survival in circulation", "Extravasation and organ-specific pre-metastatic niche colonization"],
        relatedTechniques: ["Endothelial tube formation assay", "Circulating Tumor Cell (CTC) isolation via microfluidics", "In vivo bioluminescence metastasis tracking"]
      },
      {
        title: "Targeted Cancer Therapies",
        shortNote: "Precision oncological therapies that inhibit specific molecular abnormalities driving tumor growth.",
        importantPoints: ["Small molecule kinase inhibitors: Imatinib (Gleevec) targeting BCR-ABL; Erlotinib targeting EGFR", "Monoclonal antibodies: Trastuzumab (Herceptin) targeting HER2", "Immune checkpoint inhibitors: anti-PD-1 (Pembrolizumab) and anti-CTLA-4 (Ipilimumab)", "Synthetic lethality: PARP inhibitors in BRCA1/2 mutant cancers"],
        relatedTechniques: ["Next-Generation Sequencing tumor mutational profiling", "PD-L1 immunohistochemical scoring", "Cell viability IC50 proliferation curves"]
      }
    ],
    diagrams: [
      { title: "Knudson's Two-Hit Hypothesis for Tumor Suppressors", description: "First hit inherited or sporadic, second somatic mutation leads to Loss of Heterozygosity and tumor initiation." },
      { title: "Immune Checkpoint Blockade (PD-1 / PD-L1)", description: "Tumor PD-L1 binding to T-cell PD-1 causing T-cell exhaustion; blocked by therapeutic antibodies to restore cytotoxicity." }
    ],
    laboratoryTechniques: [
      { title: "Transwell Cell Migration and Invasion Assay", description: "Seeding cancer cells into upper porous chamber with or without Matrigel, allowing migration toward serum chemoattractant below, and staining migrated cells." }
    ],
    experiments: [
      { title: "In Vitro Wound-Healing Scratch Assay on Breast Cancer Cells", objective: "Measure migration rate of MDA-MB-231 cells into a sterile scratch wound over 24 hours.", protocol: "1. Grow cell monolayer to 100% confluence in 6-well plate. 2. Scratch straight line with 200 uL pipette tip. 3. Wash detached cells with PBS. 4. Photograph at 0h, 12h, and 24h. 5. Measure scratch gap closure percentage." }
    ],
    mcqs: [
      {
        question: "The Philadelphia chromosome, characterized by a t(9;22) reciprocal translocation that creates the BCR-ABL fusion oncogene, is diagnostic of:",
        options: ["Chronic Myeloid Leukemia (CML)", "Burkitt Lymphoma", "Acute Promyelocytic Leukemia", "Ewing Sarcoma"],
        correct: 0,
        explanation: "The t(9;22) translocation produces the Philadelphia chromosome encoding the constitutive BCR-ABL tyrosine kinase, the defining molecular driver of Chronic Myeloid Leukemia (CML)."
      }
    ],
    vivaQuestions: [
      {
        question: "What is the concept of 'Synthetic Lethality' in targeted cancer therapy, using BRCA and PARP as an example?",
        answer: "Synthetic lethality occurs when a defect in either of two pathways is non-lethal, but the combination of both defects results in cell death. BRCA-deficient cancer cells have defective homologous recombination DNA repair; inhibiting PARP eliminates their backup base excision repair pathway, selectively killing tumor cells while sparing normal BRCA-proficient cells."
      }
    ],
    researchPapers: [
      { title: "The Hallmarks of Cancer", authors: "Hanahan, D., Weinberg, R.A.", journal: "Cell", year: 2000, note: "Pivotal paper organizing cancer biology principles." }
    ]
  },

  /* 26. Environmental Biotechnology */
  {
    id: "environmental-biotechnology",
    name: "Environmental Biotechnology",
    category: "Agricultural & Environmental",
    icon: "🌍",
    shortDescription: "Wastewater treatment, bioremediation of hydrocarbons/heavy metals, phytoremediation, anaerobic digestion, and bioindicators.",
    topicCount: 4,
    overview: "Environmental Biotechnology uses biological agents—bacteria, fungi, and plants—to remediate contaminated soil, water, and air, manage municipal solid wastes, and harvest bio-methane from organic refuse.",
    shortNotes: "Bioremediation exploits microbial catabolic pathways to mineralize pollutants into CO2 and H2O. Phytoremediation utilizes plants to extract or immobilize contaminants. Wastewater treatment progresses through primary (physical), secondary (biological), and tertiary (polishing) stages.",
    topics: [
      {
        title: "Microbial Bioremediation",
        shortNote: "Using indigenous or inoculated microorganisms to degrade hazardous environmental pollutants into non-toxic compounds.",
        importantPoints: ["In situ (bioventing, biosparging, bioaugmentation) vs Ex situ (biopiles, landfarming, bioreactors)", "Hydrocarbon degradation by Pseudomonas putida and Alcanivorax", "Co-metabolism: degradation of a non-growth substrate in presence of primary carbon source", "Bioaugmentation (inoculating specialized degraders) vs biostimulation (adding N and P nutrients)"],
        relatedTechniques: ["Gas Chromatography hydrocarbon fingerprinting", "Soil microbial respiration testing", "Metagenomic profiling of catabolic genes (alkB, nahA)"]
      },
      {
        title: "Phytoremediation",
        shortNote: "Employing green plants and associated rhizospheric microbes to remove, contain, or render harmless environmental contaminants.",
        importantPoints: ["Phytoextraction: hyperaccumulating heavy metals (lead, cadmium, arsenic) into harvestable shoots", "Phytostabilization: immobilizing contaminants in the root zone", "Phytodegradation: plant enzymatic breakdown of organic pollutants", "Hyperaccumulators: Pteris vittata (arsenic), Thlaspi caerulescens (zinc/cadmium)"],
        relatedTechniques: ["Inductively Coupled Plasma Mass Spectrometry (ICP-MS) of plant ash", "Root exudate organic acid profiling", "Bioaccumulation factor (BAF) calculation"]
      },
      {
        title: "Biological Wastewater Treatment",
        shortNote: "Secondary aerobic and anaerobic treatment processes removing organic carbon, nitrogen, and phosphorus from sewage.",
        importantPoints: ["Activated sludge process: aeration tank and secondary clarifier", "Biological Oxygen Demand (BOD) and Chemical Oxygen Demand (COD) reductions", "Nitrification (ammonia -> nitrite -> nitrate by Nitrosomonas/Nitrobacter)", "Denitrification (nitrate -> nitrogen gas under anoxic conditions)"],
        relatedTechniques: ["Sludge Volume Index (SVI) testing", "BOD5 5-day incubator assay", "Microscopic observation of protozoa in activated sludge"]
      },
      {
        title: "Anaerobic Digestion & Bioenergy",
        shortNote: "Multi-stage microbial conversion of organic refuse into methane-rich biogas in the absence of oxygen.",
        importantPoints: ["Four biological stages: Hydrolysis -> Acidogenesis -> Acetogenesis -> Methanogenesis", "Strictly anaerobic methanogens (Methanobrevibacter, Methanosarcina)", "Biogas composition: ~60% CH4, 40% CO2, with trace H2S", "Digestates as pathogen-free organic biofertilizers"],
        relatedTechniques: ["Biochemical Methane Potential (BMP) assay", "Gas chromatography thermal conductivity biogas analysis", "Volatile Fatty Acids to Alkalinity (VFA/TIC) ratio monitoring"]
      }
    ],
    diagrams: [
      { title: "Four Stages of Anaerobic Digestion", description: "Complex organics -> Hydrolysis (monomers) -> Acidogenesis (VFAs) -> Acetogenesis (Acetate/H2) -> Methanogenesis (CH4 + CO2)." },
      { title: "Activated Sludge Wastewater Treatment Flowsheet", description: "Primary settling -> Aeration basin with returned activated sludge -> Secondary clarifier -> Clean effluent." }
    ],
    laboratoryTechniques: [
      { title: "Chemical Oxygen Demand (COD) Potassium Dichromate Reflux", description: "Oxidizing organic matter in wastewater with hot concentrated H2SO4 and K2Cr2O7, followed by FAS titration." }
    ],
    experiments: [
      { title: "Determination of BOD5 in Municipal Wastewater Samples", objective: "Measure initial dissolved oxygen and 5-day post-incubation DO at 20°C to compute BOD5.", protocol: "1. Dilute wastewater sample in nutrient-aerated water. 2. Measure initial DO with probe. 3. Fill airtight BOD bottles. 4. Incubate in dark at 20°C for 5 days. 5. Measure final DO and compute (DO_initial - DO_final) * Dilution." }
    ],
    mcqs: [
      {
        question: "In the biological nitrogen removal cycle in wastewater treatment, the conversion of nitrate (NO3-) to inert nitrogen gas (N2) is termed:",
        options: ["Ammonification", "Nitrification", "Denitrification", "Nitrogen fixation"],
        correct: 2,
        explanation: "Denitrification is an anaerobic/anoxic biological reduction performed by heterotrophic bacteria (e.g., Pseudomonas) that converts nitrate into dinitrogen gas (N2)."
      }
    ],
    vivaQuestions: [
      {
        question: "What is the difference between Bioaugmentation and Biostimulation in soil bioremediation?",
        answer: "Biostimulation involves adding limiting nutrients (nitrogen, phosphorus) or electron acceptors (oxygen) to stimulate existing indigenous microbial populations. Bioaugmentation involves introducing external, specialized, pre-adapted bacterial cultures into the contaminated site to accelerate degradation."
      }
    ],
    researchPapers: [
      { title: "Microbial Degradation of Petroleum Hydrocarbons: An Environmental Perspective", authors: "Atlas, R.M.", journal: "Microbiol Rev", year: 1981, note: "Classic paper on hydrocarbon bioremediation microbiology." }
    ]
  },

  /* 27. Marine Biotechnology */
  {
    id: "marine-biotechnology",
    name: "Marine Biotechnology",
    category: "Agricultural & Environmental",
    icon: "🌊",
    shortDescription: "Blue biotechnology, marine natural products, extremophiles, algal biofuels, biopolymers (agar, carrageenan), and aquaculture genetics.",
    topicCount: 4,
    overview: "Marine Biotechnology (Blue Biotechnology) explores the immense biodiversity of marine organisms—algae, corals, marine sponges, and deep-sea hydrothermal extremophiles—for pharmaceuticals, enzymes, marine polysaccharides, and sustainable aquaculture.",
    shortNotes: "Marine ecosystems represent over 90% of biosphere volume. Marine secondary metabolites exhibit unique halogenated structures. Extremophilic enzymes (piezophiles, psychrophiles, thermophiles) withstand harsh industrial processing conditions.",
    topics: [
      {
        title: "Marine Natural Products",
        shortNote: "Discovery of secondary metabolites from marine sponges, tunicates, and corals with potent anticancer and antimicrobial activities.",
        importantPoints: ["Ziconotide (Prialt): peptide pain therapeutic derived from Conus magus cone snail venom", "Trabectedin (Yondelis): marine alkaloid from Ecteinascidia turbinata treating soft tissue sarcoma", "Cytarabine (Ara-C): synthetic analog of sponge nucleoside treating leukemia", "Symbiotic marine bacteria as true biosynthetic origins of sponge metabolites"],
        relatedTechniques: ["Marine specimen freeze-drying and extraction", "Bioassay-guided fractionation", "High-resolution LC-MS natural product profiling"]
      },
      {
        title: "Extremophiles & Marine Enzymes",
        shortNote: "Microorganisms thriving in extreme marine environments (deep sea trenches, hydrothermal vents, polar ice) possessing robust biocatalysts.",
        importantPoints: ["Psychrophiles producing cold-active enzymes (lipases, proteases active at 4°C)", "Thermophiles and hyperthermophiles from hydrothermal vents (DNA polymerases)", "Piezophiles adapted to extreme hydrostatic pressure", "Halophiles surviving high salt through compatible solutes (ectoine)"],
        relatedTechniques: ["High-pressure microbial culturing reactors", "Cold-adapted enzyme kinetic testing", "Metagenomic screening of deep-sea sediment libraries"]
      },
      {
        title: "Algal Biotechnology & Biofuels",
        shortNote: "Cultivation of microalgae and macroalgae for biodiesel, astaxanthin, omega-3 fatty acids, and biopolymers.",
        importantPoints: ["Open raceway ponds vs closed tubular photobioreactors", "High lipid accumulation in microalgae (Chlorella, Nannochloropsis)", "Marine polysaccharides: Agar, Alginate, and Carrageenan from seaweeds", "Astaxanthin: powerful antioxidant derived from Haematococcus pluvialis"],
        relatedTechniques: ["Photobioreactor light and CO2 control", "Lipid transesterification to biodiesel", "Soxhlet extraction of algal oil"]
      },
      {
        title: "Aquaculture Biotechnology",
        shortNote: "Molecular genetics, pathogen diagnostics, and selective breeding improving fish and shellfish aquaculture production.",
        importantPoints: ["Fast-growing transgenic fish (AquAdvantage salmon with antifreeze promoter-driven GH)", "Specific Pathogen Free (SPF) shrimp breeding stocks", "Molecular diagnostics for viral diseases (White Spot Syndrome Virus in shrimp)", "DNA barcoding of marine species to verify seafood integrity"],
        relatedTechniques: ["PCR diagnostic kits for aquatic viruses", "Microsatellite parentage assignment in fish hatcheries", "Gynogenesis and polyploidy induction (triploid oysters)"]
      }
    ],
    diagrams: [
      { title: "Open Raceway Pond vs Closed Photobioreactor", description: "Paddle-wheel raceway pond design contrasted with glass tubular closed photobioreactor with gas exchange." },
      { title: "Marine Hydrothermal Vent Extremophile Habitats", description: "Deep-sea black smoker emitting mineral-rich fluids, showing thermophilic and piezophilic microbial zones." }
    ],
    laboratoryTechniques: [
      { title: "Extraction of Sodium Alginate from Brown Seaweed", description: "Soaking Sargassum or Laminaria in hot sodium carbonate, filtering cellulose, and precipitating sodium alginate with ethanol." }
    ],
    experiments: [
      { title: "Cultivation and Lipid Extraction from Chlorella vulgaris", objective: "Culture microalgae in BG-11 medium, measure biomass growth, and quantify total lipid content by Bligh and Dyer method.", protocol: "1. Inoculate Chlorella into photobioreactor with aeration. 2. Measure OD680 daily for 10 days. 3. Centrifuge cells and freeze-dry. 4. Extract lipids with 2:1 chloroform:methanol. 5. Evaporate solvent and weigh total lipid." }
    ],
    mcqs: [
      {
        question: "Prialt (Ziconotide), a potent clinical non-opioid pain therapeutic, is a peptide toxin derived from which marine organism?",
        options: ["Cone snail (Conus magus)", "Blue-ringed octopus", "Box jellyfish", "Pufferfish"],
        correct: 0,
        explanation: "Ziconotide is a synthetic peptide identical to omega-conotoxin MVIIA discovered in the venom of the marine cone snail Conus magus; it selectively blocks N-type calcium channels."
      }
    ],
    vivaQuestions: [
      {
        question: "What are the structural adaptations that allow cold-adapted (psychrophilic) marine enzymes to maintain catalytic activity near freezing temperatures?",
        answer: "Psychrophilic enzymes have highly flexible protein structures, fewer hydrophobic interactions in the core, fewer salt bridges, and loop extensions that lower activation energy, allowing conformational flexibility at near-freezing temperatures."
      }
    ],
    researchPapers: [
      { title: "Marine Natural Products", authors: "Blunt, J.W., et al.", journal: "Nat Prod Rep", year: 2018, note: "Authoritative annual review of marine bioactive discoveries." }
    ]
  },

  /* 28. Food Biotechnology */
  {
    id: "food-biotechnology",
    name: "Food Biotechnology",
    category: "Agricultural & Environmental",
    icon: "🧀",
    shortDescription: "Food fermentations, probiotic cultures, starter cultures, food safety diagnostics, and alternative cultured meat proteins.",
    topicCount: 4,
    overview: "Food Biotechnology applies biological sciences to food production, preservation, safety, and nutritional quality. It spans ancient fermentation processes (cheese, bread, wine) and cutting-edge cellular agriculture producing lab-grown cultured meat.",
    shortNotes: "Lactic Acid Bacteria (LAB) ferment lactose into lactic acid, dropping pH and preserving food. Probiotics (Lactobacillus, Bifidobacterium) confer human health benefits. Cultured meat grows animal muscle cells in vitro in bioreactors.",
    topics: [
      {
        title: "Fermented Foods & Starter Cultures",
        shortNote: "Microbial fermentations transforming raw agricultural commodities into stable, nutritious, and palatable foods.",
        importantPoints: ["Dairy fermentations: Yogurt (Lactobacillus bulgaricus, Streptococcus thermophilus) and cheese", "Brewing and baking with Saccharomyces cerevisiae strains", "Non-dairy fermentations: Sauerkraut, kimchi, tempeh, and soy sauce", "Defined single-strain starter cultures preventing phage contamination"],
        relatedTechniques: ["Acidity titration (% lactic acid)", "Microbial counting on MRS agar for LAB", "Bacteriophage plaque screening in dairy vats"]
      },
      {
        title: "Probiotics & Prebiotics",
        shortNote: "Live beneficial microorganisms and non-digestible dietary fibers that improve host gut health and microbiome diversity.",
        importantPoints: ["Survival through stomach acid (pH 2) and bile salts in duodenum", "Competitive exclusion of enteric pathogens", "Production of Short-Chain Fatty Acids (SCFAs: acetate, propionate, butyrate)", "Prebiotics (Inulin, FOS) selectively nourishing beneficial gut flora"],
        relatedTechniques: ["In vitro acid and bile salt tolerance testing", "Agar well diffusion pathogen antagonism assays", "Human gut simulator in vitro models"]
      },
      {
        title: "Food Safety & Pathogen Detection",
        shortNote: "Rapid detection of foodborne pathogens and microbial toxins to prevent food poisoning outbreaks.",
        importantPoints: ["Major foodborne pathogens: Salmonella, Listeria monocytogenes, E. coli O157:H7", "Mycotoxins: Aflatoxins produced by Aspergillus flavus", "Rapid PCR and lateral flow immunoassay detection kits", "Hazard Analysis and Critical Control Points (HACCP) principles"],
        relatedTechniques: ["Selective enrichment broths (Rappaport-Vassiliadis)", "Real-time PCR pathogen detection", "ELISA mycotoxin quantification"]
      },
      {
        title: "Cellular Agriculture & Cultured Meat",
        shortNote: "Producing real animal meat products in bioreactors from animal cell cultures without livestock slaughter.",
        importantPoints: ["Isolation of bovine satellite muscle stem cells", "Proliferation in stirred-tank or wave bioreactors", "Serum-free culture media formulation challenges", "Differentiation on edible texturized plant protein scaffolds"],
        relatedTechniques: ["Myoblast myogenic differentiation staining", "Edible scaffold extrusion", "Sensory and textural rheology analysis"]
      }
    ],
    diagrams: [
      { title: "Lactic Acid Fermentation Biochemical Pathways", description: "Homofermentative (EMP pathway yielding 2 lactate) vs Heterofermentative (Phosphoketolase pathway yielding lactate, ethanol, CO2)." },
      { title: "Cultured Meat Biomanufacturing Process", description: "Bovine biopsy -> Stem cell isolation -> Bioreactor proliferation -> Differentiation on edible scaffold -> Food processing." }
    ],
    laboratoryTechniques: [
      { title: "Isolation of Lactic Acid Bacteria from Yogurt", description: "Serial dilution of fresh yogurt, plating on de Man-Rogosa-Sharpe (MRS) agar, and catalase testing to confirm catalase-negative LAB." }
    ],
    experiments: [
      { title: "Production and Physicochemical Analysis of Yogurt", objective: "Inoculate milk with starter culture, monitor pH drops over 6 hours, and assess titratable acidity.", protocol: "1. Heat milk to 85°C for 15 min, cool to 42°C. 2. Inoculate 2% active starter culture. 3. Incubate at 42°C. 4. Record pH every hour. 5. Titrate final yogurt against 0.1 N NaOH." }
    ],
    mcqs: [
      {
        question: "Which test reliably differentiates Lactic Acid Bacteria (LAB) from Staphylococcus species on agar plates?",
        options: ["Gram staining", "Catalase test (LAB are catalase-negative)", "Motility test", "Oxidase test"],
        correct: 1,
        explanation: "Lactic acid bacteria are aerotolerant anaerobes that lack catalase (catalase-negative; no bubbles with 3% H2O2), readily differentiating them from catalase-positive Staphylococci."
      }
    ],
    vivaQuestions: [
      {
        question: "Explain the difference between homofermentative and heterofermentative lactic acid bacteria.",
        answer: "Homofermentative bacteria (e.g., Lactobacillus acidophilus) utilize the standard Embden-Meyerhof pathway to convert 1 mole of glucose into almost exclusively 2 moles of lactic acid. Heterofermentative bacteria (e.g., Leuconostoc) use the 6-phosphogluconate/phosphoketolase pathway, producing lactic acid, ethanol, and CO2 in equimolar amounts."
      }
    ],
    researchPapers: [
      { title: "Cultured Meat from Stem Cells: Challenges and Innovations", authors: "Post, M.J.", journal: "Meat Sci", year: 2012, note: "Pioneering review on the feasibility of in vitro cultured meat." }
    ]
  },

  /* 29. Structural Biology & Biophysics */
  {
    id: "structural-biology",
    name: "Structural Biology & Biophysics",
    category: "Microbial & Systems",
    icon: "🔬",
    shortDescription: "X-ray crystallography, Cryo-Electron Microscopy (Cryo-EM), NMR spectroscopy, CD, and macromolecular dynamics.",
    topicCount: 4,
    overview: "Structural Biology and Biophysics resolves atomic-level 3D architectures of biological macromolecules. By linking atomic coordinates with thermodynamic and physical principles, it deciphers the mechanisms of enzymes, molecular motors, and receptor complexes.",
    shortNotes: "X-ray crystallography requires well-ordered protein crystals. Cryo-EM vitrifies macromolecules in liquid ethane, bypassing the crystallization bottleneck. Biomolecular NMR reveals conformational dynamics in solution.",
    topics: [
      {
        title: "X-Ray Crystallography",
        shortNote: "Determining 3D electron density maps of macromolecules by scattering X-ray beams through crystalline lattices.",
        importantPoints: ["Protein crystallization: hanging-drop and sitting-drop vapor diffusion", "Bragg's Law: n * lambda = 2d * sin(theta)", "The phase problem and solutions: molecular replacement, MAD, and SAD", "Electron density fitting and atomic refinement (R-factor and R-free)"],
        relatedTechniques: ["Automated crystallization drop screening", "Synchrotron beamline X-ray data collection", "COOT molecular model building"]
      },
      {
        title: "Cryo-Electron Microscopy (Cryo-EM)",
        shortNote: "High-resolution imaging of vitrified biological complexes flash-frozen in amorphous ice without crystallization.",
        importantPoints: ["Rapid plunging into liquid ethane (-183°C) avoiding ice crystals", "Single-particle analysis aligning thousands of 2D projections into 3D density maps", "Direct electron detectors revolutionizing resolution ('resolution revolution')", "Cryo-Electron Tomography (Cryo-ET) imaging cellular complexes in situ"],
        relatedTechniques: ["Cryo-EM grid preparation and glow discharge", "RELION bioinformatic single-particle reconstruction", "Fourier Shell Correlation (FSC) resolution assessment"]
      },
      {
        title: "Nuclear Magnetic Resonance (NMR)",
        shortNote: "Determining structural coordinates and dynamics of proteins in native aqueous solution using atomic nuclear spin resonance.",
        importantPoints: ["Isotopic labeling with 15N and 13C in minimal bacterial media", "Chemical shifts identify individual amino acid residues", "Nuclear Overhauser Effect (NOE) measures inter-proton distances (<5 Angstroms)", "Captures dynamic conformational transitions and ligand binding in solution"],
        relatedTechniques: ["2D 1H-15N HSQC fingerprint spectra", "Triple-resonance NMR experiments", "Chemical shift perturbation mapping"]
      },
      {
        title: "Biophysical Spectroscopy & Thermodynamics",
        shortNote: "Investigating folding, stability, and intermolecular binding affinities using biophysical analytical instrumentation.",
        importantPoints: ["Circular Dichroism (CD) quantifying secondary structure content (alpha-helix, beta-sheet)", "Isothermal Titration Calorimetry (ITC) measuring binding enthalpy (delta-H), entropy (delta-S), and Kd", "Surface Plasmon Resonance (SPR) measuring on/off kinetics (ka, kd)", "Differential Scanning Fluorimetry (DSF) determining melting temperature (Tm)"],
        relatedTechniques: ["CD far-UV secondary structure scans", "ITC microcalorimeter titration injections", "SPR sensorgram kinetic fitting"]
      }
    ],
    diagrams: [
      { title: "Vapor Diffusion Protein Crystallization Setup", description: "Hanging drop with protein and precipitant on coverslip equilibrating over reservoir solution." },
      { title: "Circular Dichroism (CD) Secondary Structure Spectra", description: "Double minimum at 208/222 nm for alpha-helix contrasted with single minimum at 218 nm for beta-sheet." }
    ],
    laboratoryTechniques: [
      { title: "Protein Thermal Shift Assay (DSF)", description: "Mixing protein with SYPRO Orange dye, heating on real-time PCR machine, and recording fluorescence surge during hydrophobic exposure to determine Tm." }
    ],
    experiments: [
      { title: "Circular Dichroism Measurement of Lysozyme Denaturation", objective: "Measure far-UV CD spectra of lysozyme at 20°C and 90°C to demonstrate thermal unfolding of alpha-helices.", protocol: "1. Prepare 0.2 mg/mL lysozyme in phosphate buffer. 2. Load 1 mm quartz cuvette. 3. Record CD spectrum from 190 to 260 nm at 20°C. 4. Heat to 90°C and repeat scan. 5. Compare 222 nm ellipticity loss." }
    ],
    mcqs: [
      {
        question: "Which biophysical technique is uniquely considered the 'gold standard' for measuring the label-free thermodynamics (enthalpy, entropy, and stoichiometry) of biomolecular binding in a single experiment?",
        options: ["Surface Plasmon Resonance (SPR)", "Isothermal Titration Calorimetry (ITC)", "Circular Dichroism (CD)", "Dynamic Light Scattering (DLS)"],
        correct: 1,
        explanation: "ITC directly measures the heat absorbed or released during molecular interaction, providing complete thermodynamic profiles (delta-H, delta-S, delta-G, and stoichiometry n) in a single titration without fluorescent tags or immobilization."
      }
    ],
    vivaQuestions: [
      {
        question: "Why was the invention of Direct Electron Detectors considered a revolution for Cryo-Electron Microscopy?",
        answer: "Direct electron detector cameras count individual electrons directly with extremely high quantum efficiency and fast frame rates. This allowed motion correction of beam-induced sample movement during imaging, propelling Cryo-EM from low-resolution 'blobology' to atomic resolution (<3 Angstroms)."
      }
    ],
    researchPapers: [
      { title: "A Resolution Revolution in Cryo-EM", authors: "Kuhlbrandt, W.", journal: "Science", year: 2014, note: "Pivotal paper detailing the Cryo-EM technological revolution." }
    ]
  },

  /* 30. Bioethics, Biosafety & IPR */
  {
    id: "bioethics-biosafety-ipr",
    name: "Bioethics, Biosafety & IPR",
    category: "Computational & Bioethics",
    icon: "⚖️",
    shortDescription: "Biosafety levels (BSL 1-4), Cartagena Protocol, GMO regulations, patent law, biopiracy, and human genetic ethics.",
    topicCount: 4,
    overview: "Bioethics, Biosafety, and Intellectual Property Rights (IPR) establishes the legal, moral, and hazard-containment boundaries for biotechnology research. It guides the responsible application of gene editing, clinical trials, and commercial intellectual property ownership.",
    shortNotes: "Biosafety Levels: BSL-1 (low risk) to BSL-4 (lethal aerosol pathogens). Cartagena Protocol regulates transboundary movements of Living Modified Organisms (LMOs). Patents grant a 20-year temporary commercial monopoly in exchange for public disclosure.",
    topics: [
      {
        title: "Biosafety Levels & Containment (BSL 1-4)",
        shortNote: "Standards and engineering controls protecting laboratory workers and the environment from biological biohazards.",
        importantPoints: ["BSL-1: well-characterized non-pathogenic agents (e.g., E. coli K-12)", "BSL-2: moderate risk human pathogens (e.g., Salmonella, Hepatitis B)", "BSL-3: indigenous or exotic agents causing serious aerosol illness (e.g., Mycobacterium tuberculosis)", "BSL-4: lethal pathogens with no vaccine or cure (e.g., Ebola, Marburg) in positive-pressure suits"],
        relatedTechniques: ["Biosafety Cabinet Class I, II, and III certifications", "Autoclave biological validation", "Personal Protective Equipment (PPE) donning and doffing"]
      },
      {
        title: "Cartagena Protocol & GMO Regulations",
        shortNote: "International treaties and regulatory frameworks governing environmental release and commercial trade of GMOs.",
        importantPoints: ["Cartagena Protocol on Biosafety under the Convention on Biological Diversity", "Advanced Informed Agreement (AIA) procedure for transboundary movements", "Precautionary Principle in risk assessment", "Substantial equivalence doctrine in GM food safety assessment"],
        relatedTechniques: ["Environmental Risk Assessment (ERA) protocols", "Detection of GMO markers (35S promoter, NOS terminator) by PCR", "Segregation and labeling verification"]
      },
      {
        title: "Intellectual Property Rights (IPR) & Patents",
        shortNote: "Legal mechanisms safeguarding biotechnological inventions, including patents, plant variety protection, and trade secrets.",
        importantPoints: ["Patentability criteria: Novelty, Inventive step (non-obviousness), and Industrial applicability", "Diamond v. Chakrabarty (1980): landmark ruling that living man-made microorganisms are patentable", "20-year patent term from filing date", "Budapest Treaty on the international deposit of microorganisms for patent procedures"],
        relatedTechniques: ["Patent prior art searching (USPTO, WIPO, Espacenet)", "Drafting patent claims and specifications", "Freedom to Operate (FTO) analysis"]
      },
      {
        title: "Bioethics & Dual-Use Research",
        shortNote: "Moral considerations surrounding human germline gene editing, cloning, biopiracy, and biological weapons prevention.",
        importantPoints: ["Human germline editing ethics (He Jiankui CRISPR babies controversy)", "Informed consent and Declaration of Helsinki in clinical research", "Biopiracy and traditional knowledge protection (Nagoya Protocol on Access and Benefit Sharing)", "Dual-Use Research of Concern (DURC) and Biological Weapons Convention (BWC)"],
        relatedTechniques: ["Ethical clearance institutional review board (IRB) filings", "Benefit-sharing agreement drafting", "Biological material transfer agreement (MTA) audits"]
      }
    ],
    diagrams: [
      { title: "Biosafety Levels 1 through 4 Hierarchy", description: "Progressive containment: standard bench (BSL-1) -> biosafety cabinet (BSL-2) -> negative pressure airflow (BSL-3) -> positive pressure spacesuit facility (BSL-4)." },
      { title: "Three Criteria of Patentability", description: "Venn diagram showing intersection of Novelty, Inventive Step (Non-obviousness), and Industrial Utility." }
    ],
    laboratoryTechniques: [
      { title: "PCR Screening for Transgenic Elements in Food", description: "Extracting DNA from processed food products and screening for CaMV 35S promoter and Agrobacterium NOS terminator sequences." }
    ],
    experiments: [
      { title: "Detection of CaMV 35S Promoter in Suspected GM Food Samples", objective: "Perform PCR amplification on DNA extracted from certified non-GMO vs unknown soy products to detect GM markers.", protocol: "1. Extract DNA using CTAB method. 2. Set up PCR with 35S promoter-specific primers. 3. Thermocycle with positive control plasmid. 4. Electrophorese on 2% agarose gel. 5. Score 195 bp band." }
    ],
    mcqs: [
      {
        question: "Which historic U.S. Supreme Court case in 1980 first ruled that a genetically engineered, live, man-made bacterium (Pseudomonas) was patentable subject matter?",
        options: ["Diamond v. Chakrabarty", "Association for Molecular Pathology v. Myriad Genetics", "Roe v. Wade", "Brenner v. Manson"],
        correct: 0,
        explanation: "In Diamond v. Chakrabarty (1980), the U.S. Supreme Court ruled 5-4 that Ananda Chakrabarty's genetically engineered crude-oil-degrading Pseudomonas bacterium was patentable, famously stating that 'anything under the sun that is made by man' is eligible for patent protection."
      }
    ],
    vivaQuestions: [
      {
        question: "What is the key ethical distinction between somatic cell gene editing and germline gene editing in humans?",
        answer: "Somatic gene editing modifies genes only in specific differentiated tissues of the patient (e.g., sickle cell treatment in blood cells), meaning changes are not passed to future generations. Germline editing modifies embryos or gametes, meaning genetic alterations become permanent heritable changes passed down through all subsequent generations without the consent of those unborn descendants."
      }
    ],
    researchPapers: [
      { title: "The Belmont Report: Ethical Principles and Guidelines for the Protection of Human Subjects of Research", authors: "National Commission for the Protection of Human Subjects", journal: "DHEW Publication", year: 1979, note: "Foundational ethical principles: Respect for persons, Beneficence, Justice." }
    ]
  },

  /* 31. AI & Machine Learning in Biotechnology */
  {
    id: "ai-machine-learning-biotech",
    name: "AI & Machine Learning in Biotechnology",
    category: "Computational & Bioethics",
    icon: "🤖",
    shortDesc: "Artificial intelligence and deep learning for biological sequences, protein folding, generative drug design, and multimodal clinical diagnostics.",
    shortDescription: "Python foundations, supervised/unsupervised learning, deep neural networks, CNNs, Transformers, AlphaFold, and generative drug design.",
    topicCount: 17,
    overview: "Artificial Intelligence and Machine Learning in Biotechnology represents the frontier of modern life sciences. From predicting protein 3D structures with AlphaFold and designing de novo therapeutic antibodies, to analyzing single-cell multi-omics and segmenting histological pathology slides with deep neural networks, AI accelerates scientific discovery across medicine, agriculture, and bio-manufacturing.",
    shortNotes: "Supervised learning predicts known labels (classification/regression); unsupervised learning uncovers latent structures (clustering/PCA/UMAP). Deep learning exploits multi-layer neural networks trained via backpropagation. Convolutional Neural Networks (CNNs) process spatial images (cryo-EM, digital histology). Transformer models (ESM-2, AlphaFold) treat biological sequences as language tokens to capture long-range evolutionary constraints.",
    topics: [
      {
        title: "Programming Foundations with Python",
        shortNote: "Core computational skills in Python for life sciences, covering object-oriented programming, Biopython for sequence handling, and vectorized scientific libraries.",
        importantPoints: ["Biopython Seq and SeqIO modules for FASTA parsing", "NumPy arrays for high-performance matrix and vector calculations", "Pandas DataFrames for tabular experimental and clinical cohorts", "Matplotlib and Seaborn for publication-quality scientific visualization"],
        relatedTechniques: ["Automated FASTA batch parsing", "Matrix vectorization", "Reproducible Jupyter notebook pipelines"]
      },
      {
        title: "Data Preparation & Preprocessing",
        shortNote: "Cleaning, normalizing, and transforming raw biological data into robust machine-learning-ready feature matrices.",
        importantPoints: ["Handling missing values via k-NN and iterative imputation", "Z-score standardization and Min-Max scaling of gene expression counts", "One-hot encoding of DNA/RNA nucleotides and categorical metadata", "Addressing class imbalance using SMOTE and stratified cross-validation"],
        relatedTechniques: ["scikit-learn preprocessing pipelines", "RNA-seq log2(TPM + 1) transformation", "Batch-effect correction via ComBat"]
      },
      {
        title: "Probability & Statistics for AI",
        shortNote: "Mathematical foundations of probabilistic machine learning, hypothesis testing, and statistical estimation in biological datasets.",
        importantPoints: ["Bayes' Theorem for diagnostic and genomic posterior probabilities", "Gaussian, Poisson, and Negative Binomial distributions for sequencing reads", "Maximum Likelihood Estimation (MLE) for model parameter fitting", "False Discovery Rate (FDR) Benjamini-Hochberg p-value correction"],
        relatedTechniques: ["Bayesian network modeling", "DESeq2 negative binomial dispersion estimation", "FDR q-value adjustments"]
      },
      {
        title: "Supervised Learning",
        shortNote: "Algorithms trained on labeled training data to predict target outcomes for novel biological specimens.",
        importantPoints: ["Support Vector Machines (SVM) with radial basis kernels for microarrays", "Decision trees and Random Forests for multi-genic feature importance", "Gradient Boosting (XGBoost, LightGBM) for clinical outcome prediction", "Bias-variance tradeoff and regularized objective functions"],
        relatedTechniques: ["Random Forest hyperparameter tuning", "XGBoost classifier training", "Cross-validated grid search"]
      },
      {
        title: "Unsupervised Learning",
        shortNote: "Discovering hidden biological patterns, cell states, and clusters in unlabeled high-dimensional datasets.",
        importantPoints: ["Principal Component Analysis (PCA) for linear variance decomposition", "t-Distributed Stochastic Neighbor Embedding (t-SNE) for local neighborhood visualization", "Uniform Manifold Approximation and Projection (UMAP) preserving global topology", "Autoencoders learning compressed latent biological representations"],
        relatedTechniques: ["PCA scree plot variance analysis", "UMAP single-cell visualization", "Variational Autoencoder (VAE) training"]
      },
      {
        title: "Regression and Classification",
        shortNote: "Predicting continuous quantitative values (binding affinities) versus discrete categorical labels (disease presence).",
        importantPoints: ["Logistic regression for binary tumor vs benign classification", "Ridge (L2) and Lasso (L1) regression predicting IC50 drug potency", "Multi-class classification for tissue origin identification", "Softmax probability distribution output layers"],
        relatedTechniques: ["Logistic regression classification", "Lasso feature shrinkage", "Calibration curve plotting"]
      },
      {
        title: "Clustering & Dimensionality Reduction",
        shortNote: "Partitioning biological entities into distinct cohesive groups based on distance and density metrics.",
        importantPoints: ["K-Means clustering minimizing within-cluster sum of squares", "Hierarchical agglomerative clustering with dendrogram visualization", "DBSCAN density-based spatial clustering for noisy spatial transcriptomics", "Silhouette scores and elbow method determining optimal cluster count k"],
        relatedTechniques: ["Heatmap hierarchical clustering", "Seurat Louvain/Leiden community detection", "Silhouette coefficient evaluation"]
      },
      {
        title: "Model Evaluation & Validation",
        shortNote: "Rigorous quantitative metrics and cross-validation protocols guarding against data leakage and biological overfitting.",
        importantPoints: ["k-Fold and Leave-One-Out Cross-Validation (LOOCV)", "Confusion matrix: Precision, Recall (Sensitivity), Specificity, and F1-Score", "Receiver Operating Characteristic (ROC) and Area Under Curve (AUC)", "Precision-Recall curves (PR-AUC) for highly imbalanced clinical cohorts"],
        relatedTechniques: ["scikit-learn cross_val_score", "ROC-AUC plotting", "Permutation test significance evaluation"]
      },
      {
        title: "Feature Selection & Biomarker Discovery",
        shortNote: "Identifying minimal sets of biologically informative genes, metabolites, or clinical variables that drive predictive accuracy.",
        importantPoints: ["Filter methods: ANOVA F-test and mutual information scoring", "Wrapper methods: Recursive Feature Elimination (RFE)", "Embedded methods: L1 Lasso shrinkage and tree feature importances", "Boruta algorithm identifying all statistically relevant biomarkers"],
        relatedTechniques: ["Recursive Feature Elimination (RFE)", "SHAP (SHapley Additive exPlanations) values", "Differential gene expression ranking"]
      },
      {
        title: "Neural Networks & Perceptrons",
        shortNote: "Architectural foundations of artificial neural networks inspired by biological synaptic networks.",
        importantPoints: ["Artificial neurons with weighted inputs, biases, and activation functions", "Non-linear activations: ReLU, Leaky ReLU, Sigmoid, and Tanh", "Backpropagation computing gradients via the multi-variable chain rule", "Loss functions: Mean Squared Error (MSE) and Categorical Cross-Entropy"],
        relatedTechniques: ["PyTorch / TensorFlow tensor manipulation", "Forward and backward pass implementation", "Gradient descent step updates"]
      },
      {
        title: "Deep Learning Architectures",
        shortNote: "Deep multi-layer networks equipped with modern regularization and optimization techniques preventing vanishing gradients.",
        importantPoints: ["Stochastic Gradient Descent (SGD) with momentum and AdamW optimizers", "Dropout regularization and Batch Normalization stabilizing training", "Residual connections (ResNet) enabling training of hundreds of layers", "Learning rate scheduling (cosine annealing and warmup)"],
        relatedTechniques: ["Learning rate finder algorithms", "TensorBoard loss curve monitoring", "Early stopping callbacks"]
      },
      {
        title: "Convolutional Neural Networks (CNNs)",
        shortNote: "Deep learning models specialized in spatial pattern recognition across biological microscopy and medical images.",
        importantPoints: ["Convolutional kernels extracting localized spatial features", "Pooling layers (max-pooling) providing translational invariance", "U-Net architecture for biomedical cell and tumor segmentation", "Transfer learning using ImageNet pretrained backbones (ResNet, EfficientNet)"],
        relatedTechniques: ["Cryo-EM particle picking with CNNs", "Whole Slide Imaging (WSI) tumor segmentation", "Grad-CAM visual attribution heatmaps"]
      },
      {
        title: "Transformers & Biological Language Models",
        shortNote: "Self-attention architectures treating amino acid and nucleotide sequences as biological text tokens.",
        importantPoints: ["Multi-head self-attention mechanism capturing distant residue interactions", "Positional encoding providing sequence order context", "Evolutionary Scale Modeling (ESM-2) protein language models", "AlphaFold architecture leveraging Evoformer attention modules for 3D prediction"],
        relatedTechniques: ["Hugging Face Transformers fine-tuning", "Extracting ESM-2 sequence embeddings", "Zero-shot variant effect prediction"]
      },
      {
        title: "Bioinformatics Applications",
        shortNote: "Deploying AI models to automate genome annotation, variant pathogenicity prediction, and structural modeling.",
        importantPoints: ["Deep learning variant calling (e.g., Google DeepVariant)", "Transcription factor binding site prediction with convolutional motifs", "AlphaFold and ColabFold single-sequence and complex structure modeling", "Alternative splicing branch point prediction with neural networks"],
        relatedTechniques: ["DeepVariant variant calling pipeline", "AlphaFold Colab execution", "ChIP-seq motif prediction via DeepBind"]
      },
      {
        title: "Medical AI & Clinical Diagnostics",
        shortNote: "Translational AI tools supporting clinical decision-making, digital pathology, and medical imaging diagnostics.",
        importantPoints: ["Automated histopathological cancer grading from biopsy slides", "Radiomics extracting deep quantitative phenotypes from CT and MRI scans", "Predicting patient survival and drug response from clinical EHR records", "FDA regulatory pathways for Software as a Medical Device (SaMD)"],
        relatedTechniques: ["Multi-task clinical survival modeling", "Digital pathology patch extraction", "External validation cohort testing"]
      },
      {
        title: "Drug Discovery & CADD",
        shortNote: "De novo generative molecular design, quantitative structure-activity relationship (QSAR), and virtual screening.",
        importantPoints: ["SMILES string representations and molecular fingerprints (Morgan/ECFP4)", "Graph Neural Networks (GNNs) modeling atoms as nodes and bonds as edges", "Generative adversarial networks (GANs) and diffusion models designing new molecules", "Predicting ADMET properties and blood-brain barrier permeability in silico"],
        relatedTechniques: ["RDKit molecular feature calculation", "Graph Convolutional Network (GCN) training", "Docking affinity correlation prediction"]
      },
      {
        title: "Genomics & Multi-Omics Applications",
        shortNote: "Deep generative and integrative models synthesizing multi-layered transcriptomic, epigenomic, and proteomic data.",
        importantPoints: ["Single-cell RNA-seq cell type automated annotation via transfer learning", "scVI (single-cell Variational Inference) modeling count statistics and batch removal", "Multi-modal integrative models (scArches, MOFA+) linking scRNA-seq and scATAC-seq", "Generative AI designing synthetic tissue-specific regulatory promoters"],
        relatedTechniques: ["scvi-tools Python workflow", "Joint multi-omics manifold alignment", "Generative promoter design optimization"]
      }
    ],
    diagrams: [
      { title: "Transformer Self-Attention & Evoformer Architecture", description: "Query-Key-Value attention mechanism and AlphaFold pair representation updating spatial residue-residue interactions." },
      { title: "Graph Neural Network (GNN) Molecular Processing", description: "Atoms represented as graph nodes, chemical bonds as graph edges, updating atomic representations via message passing." },
      { title: "U-Net Architecture for Biomedical Image Segmentation", description: "Contracting encoder path capturing context, symmetric expanding decoder path enabling precise localization, and skip connections." }
    ],
    laboratoryTechniques: [
      { title: "Training a Random Forest Classifier on RNA-Seq Data", description: "Loading TPM count matrices, splitting train/test cohorts, fitting ensemble decision trees, and generating SHAP feature importance plots." },
      { title: "Predicting Protein Structure with AlphaFold / ColabFold", description: "Submitting FASTA sequence, querying multiple sequence alignments (MMseqs2), running Evoformer passes, and analyzing pLDDT confidence scores." }
    ],
    experiments: [
      { title: "In Silico Drug-Target Affinity Prediction with Graph Convolution", objective: "Train a Graph Neural Network using PyTorch Geometric to predict binding affinity (pIC50) of small molecules against EGFR kinase.", protocol: "1. Download bioactivity datasets from ChEMBL. 2. Convert SMILES to molecular graphs with RDKit. 3. Construct 3-layer GCN. 4. Train with MSE loss and AdamW. 5. Evaluate R^2 and RMSE on held-out test split." }
    ],
    mcqs: [
      {
        question: "In protein language models like ESM-2 and AlphaFold, what biological property is captured by multi-head self-attention across multiple sequence alignments?",
        options: [
          "Co-evolutionary contacts indicating direct 3D spatial residue proximity",
          "Gel electrophoresis mobility rates",
          "PCR primer melting temperatures",
          "Centrifugal sedimentation coefficients"
        ],
        correct: 0,
        explanation: "Residues that physically contact each other in 3D folded space tend to mutate in a coordinated fashion during evolution (co-evolution). Self-attention mechanisms detect these correlated mutational patterns directly from sequence alignments to infer 3D distance matrices."
      },
      {
        question: "Which metric is the most appropriate indicator of classification performance when evaluating rare pathogenic mutations in an extremely imbalanced dataset (e.g., 0.1% positive class)?",
        options: [
          "Accuracy",
          "Precision-Recall Area Under the Curve (PR-AUC)",
          "Apparent Error Rate",
          "Mean Absolute Percentage Error"
        ],
        correct: 1,
        explanation: "Standard accuracy is misleading on severe class imbalances (a model predicting all negative achieves 99.9% accuracy). PR-AUC evaluates precision and recall without being inflated by true negatives, making it the gold standard for rare biological mutations."
      }
    ],
    vivaQuestions: [
      {
        question: "Explain the difference between a Convolutional Neural Network (CNN) and a Graph Neural Network (GNN) in chemical biology.",
        answer: "CNNs operate on regular Euclidean grid structures like 2D pixels (histology slides, cryo-EM images), extracting features via sliding rectangular kernels. GNNs operate on non-Euclidean irregular topologies like molecules, where atoms are graph nodes and covalent bonds are graph edges, updating atom embeddings via message passing along chemical bonds."
      },
      {
        question: "What is data leakage in biological machine learning and how can it lead to catastrophic failures in clinical translation?",
        answer: "Data leakage occurs when information from outside the training dataset (such as test set samples, patient-level duplicates across train/test splits, or batch effects) inadvertently leaks into model training. The model learns spurious non-biological batch artifacts, scoring artificial 99% accuracy in vitro but completely failing when deployed on real patients in a clinic."
      }
    ],
    researchPapers: [
      { title: "Highly Accurate Protein Structure Prediction with AlphaFold", authors: "Jumper, J., et al.", journal: "Nature", year: 2021, note: "Revolutionary milestone demonstrating atomic-accuracy protein prediction." },
      { title: "Evolutionary-scale Prediction of Atomic-level Protein Structure with a Language Model (ESM-2)", authors: "Lin, Z., et al.", journal: "Science", year: 2023, note: "Pioneering transformer protein language model." }
    ]
  }
];
