/**
 * BioBuddy - Advanced Molecular Biology and Techniques Question Bank
 * Exactly 100 Beginner-Friendly, Clear & Practical MCQs
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["advanced-molecular-biology"] = {
  "subjectId": "advanced-molecular-biology",
  "subjectName": "Advanced Molecular Biology and Techniques",
  "category": "Core Molecular & Cellular",
  "total": 100,
  "questions": [
  {
    "id": "AMB-001",
    "question": "How do CRISPR Base Editors (such as CBEs and ABEs) install targeted single-nucleotide conversions without causing double-strand DNA breaks (DSBs)?",
    "options": [
      "Wild-type Cas9 endonuclease coupled to a chemical alkylating agent",
      "Catalytically impaired Cas9 nickase fused to a deaminase enzyme",
      "Engineered zinc finger nuclease linked to terminal transferase",
      "Dead Cas9 (dCas9) fused to a double-strand break repair endonuclease"
    ],
    "correct": 1,
    "explanation": "Base editors fuse a Cas9 nickase (D10A) with a cytidine deaminase (e.g., APOBEC1 for C->T) or engineered adenine deaminase (TadA for A->G). The nickase unwinds target DNA, presenting single-stranded DNA to the deaminase for base deamination without double-strand breaks or donor templates.",
    "topic": "Base Editing",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-002",
    "question": "In CRISPR Prime Editing (Anzalone et al., 2019), what engineered fusion protein and guide RNA architecture achieve targeted search-and-replace genomic modifications?",
    "options": [
      "Wild-type Cas9 fused to DNA ligase IV guided by crRNA:tracrRNA",
      "Dead Cas9 fused to micrococcal nuclease guided by standard sgRNA",
      "Cas9 nickase fused to reverse transcriptase guided by a pegRNA",
      "Zinc finger nuclease fused to terminal transferase with RNA primers"
    ],
    "correct": 2,
    "explanation": "Prime editing pairs an engineered reverse transcriptase fused to Cas9 H840A nickase with an extended prime editing guide RNA (pegRNA). The pegRNA specifies target locus binding and contains a primer binding site (PBS) and a reverse transcription template encoding the desired edit.",
    "topic": "Prime Editing",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-003",
    "question": "What is the primary technical advantage of CUT&Tag (Cleavage Under Targets and Tagmentation) over traditional ChIP-Seq for chromatin profiling?",
    "options": [
      "It uses a protein A-Tn5 transposase fusion to simultaneously cleave and ligate sequencing adapters at antibody-bound chromatin loci in intact nuclei",
      "It eliminates the need for any primary antibodies against histone modifications associated biological component",
      "It permits sequencing of chromatin without requiring PCR amplification or DNA sequencing analytical method associated biological component",
      "It selectively visualizes mitochondrial DNA while completely destroying nuclear chromatin molecular component functional complex associated biological component"
    ],
    "correct": 0,
    "explanation": "In CUT&Tag, target-specific antibodies tether a Protein A-Tn5 transposase directly to genomic target sites in permeabilized nuclei. Activating Tn5 with Mg2+ cleaves adjacent DNA and inserts Illumina adapters in situ ('tagmentation'), requiring as few as 1-1,000 cells with minimal background noise.",
    "topic": "Epigenomic Profiling",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-004",
    "question": "In the Assay for Transposase-Accessible Chromatin with high-throughput sequencing (ATAC-Seq), what enzyme probes accessible regulatory regions of open chromatin?",
    "options": [
      "Bacterial restriction endonuclease EcoRI catalytic enzyme catalytic macromolecular complex",
      "Micrococcal nuclease (MNase) catalytic enzyme catalytic macromolecular complex",
      "DNase I endonuclease catalytic enzyme catalytic macromolecular complex",
      "Hyperactive prokaryotic Tn5 transposase loaded with sequencing adapters"
    ],
    "correct": 3,
    "explanation": "ATAC-Seq exploits a hyperactive mutant Tn5 transposase pre-loaded with sequencing adapters. Tn5 preferentially integrates adapters into sterically accessible, nucleosome-depleted regions of chromatin ('open chromatin'), identifying active promoters and enhancers genome-wide.",
    "topic": "Chromatin Accessibility",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-005",
    "question": "In single-cell RNA sequencing (e.g., 10x Genomics Chromium), what is the function of Unique Molecular Identifiers (UMIs)?",
    "options": [
      "Short random degenerate oligonucleotides that barcode individual cDNA molecules prior to PCR",
      "Specific sequence tags that identify the anatomical organ of sample origin",
      "Chemical fluorophores that illuminate droplet capture chambers under fluorescence microscopy functional complex",
      "Promoter sequences that direct in vitro T7 transcription of cellular genomic DNA"
    ],
    "correct": 0,
    "explanation": "A UMI (Unique Molecular Identifier) is an 8-12 nt random barcode tagged onto each individual mRNA transcript during reverse transcription. Counting unique UMI sequences per gene rather than total read counts eliminates PCR amplification bias, providing true absolute transcript counting.",
    "topic": "Single-Cell Transcriptomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-006",
    "question": "During canonical microRNA (miRNA) biogenesis in animal cells, which RNase III enzyme executes the primary cleavage of pri-miRNA transcripts in the nucleus?",
    "options": [
      "Ribonuclease H (RNase H)",
      "Dicer (in complex with TRBP)",
      "Argonaute-2 (Ago2)",
      "Drosha"
    ],
    "correct": 3,
    "explanation": "In the nucleus, primary miRNA (pri-miRNA) hairpin transcripts are recognized and cleaved at the stem-loop base by the microprocessor complex (comprising the RNase III enzyme Drosha and cofactor DGCR8), releasing an ~70-nt pre-miRNA precursor for export by Exportin-5.",
    "topic": "RNA Interference",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-007",
    "question": "What is the structural composition of a riboswitch found in bacterial mRNA transcripts?",
    "options": [
      "A protein kinase domain fused to a double-stranded RNA helicase",
      "An upstream aptamer domain that selectively binds a specific small metabolite",
      "A circular non-coding RNA bound covalently to transfer RNA molecules",
      "A lipid bilayer nanodisc embedded within the bacterial nuclear envelope"
    ],
    "correct": 1,
    "explanation": "Bacterial riboswitches are cis-acting mRNA elements comprising a highly conserved aptamer domain that binds a specific ligand (amino acids, nucleotides, vitamins, ions) and an expression platform whose alternative secondary folding modulates transcription attenuation or Shine-Dalgarno masking.",
    "topic": "RNA Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-008",
    "question": "In epitranscriptomics, N6-methyladenosine (m6A) is the most abundant internal mRNA modification. Which catalytic protein complex functions as the primary enzymatic 'writer' of m6A?",
    "options": [
      "ALKBH5 (AlkB Homolog 5) dioxygenase",
      "FTO (Fat Mass and Obesity-Associated Protein) demethylase",
      "METTL3 / METTL14 methyltransferase complex",
      "YTHDF2 reader protein"
    ],
    "correct": 2,
    "explanation": "m6A methylation is installed co-transcriptionally by a multicomponent 'writer' complex where METTL3 serves as the catalytic S-adenosylmethionine (SAM)-binding methyltransferase, while METTL14 acts as an essential allosteric RNA-binding platform.",
    "topic": "Epitranscriptomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-009",
    "question": "What is an R-loop in molecular genetics?",
    "options": [
      "A hairpin loop in transfer RNA containing the modified pseudouridine residue associated biological component",
      "A circularized ribosomal RNA intermediate formed during 28S maturation associated biological component",
      "A three-stranded nucleic acid structure consisting of a stable RNA:DNA hybrid and a displaced single strand of non-template DNA",
      "A closed circular DNA molecule generated by homologous recombination between telomeres molecular component functional complex in macromolecular assemblies"
    ],
    "correct": 2,
    "explanation": "R-loops form during transcription when nascent mRNA invades and base-pairs with the template DNA strand behind RNA polymerase, creating a thermodynamically stable RNA:DNA hybrid while displacing the non-template DNA strand as single-stranded DNA, which can provoke genomic instability if not cleared by RNase H.",
    "topic": "DNA Architecture",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-010",
    "question": "According to the Loop Extrusion Model of 3D genome organization, what two molecular complexes establish Topologically Associating Domain (TAD) boundaries in mammalian nuclei?",
    "options": [
      "Cohesin ring complexes and CTCF boundary architectural zinc-finger proteins",
      "DNA methyltransferase 1 (DNMT1) and histone deacetylase 1 (HDAC1)",
      "RNA Polymerase II and the TATA-binding protein (TBP) within cellular metabolic pathways",
      "Telomerase reverse transcriptase (TERT) and shelterin associated biological component"
    ],
    "correct": 0,
    "explanation": "The cohesin ring complex acts as an active molecular motor that extrudes chromatin loops until it encounters convergent oriented insulator motifs bound by the 11-zinc-finger protein CTCF, arresting extrusion and demarcating the physical boundary of Topologically Associating Domains (TADs).",
    "topic": "Genome Architecture",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-011",
    "question": "Förster Resonance Energy Transfer (FRET) efficiency is inversely proportional to which power of the distance (r) between donor and acceptor fluorophores?",
    "options": [
      "The first power of distance (r^1)",
      "The second power of distance (r^2)",
      "The third power of distance (r^3)",
      "The sixth power of distance (r^6)"
    ],
    "correct": 3,
    "explanation": "FRET efficiency E depends on non-radiative dipole-dipole coupling and scales as E = R0^6 / (R0^6 + r^6), where R0 is the Förster distance. This 1/r^6 sensitivity renders FRET a spectroscopic 'molecular ruler' for distances typically between 1 and 10 nm.",
    "topic": "Biophysical Techniques",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-012",
    "question": "Which long non-coding RNA (lncRNA) is master regulator of dosage compensation in mammalian females by coating the inactive X chromosome in cis and recruiting silencing complexes?",
    "options": [
      "HOTAIR (HOX transcript antisense RNA)",
      "Xist (X-inactive specific transcript)",
      "MALAT1 (Metastasis associated lung adenocarcinoma transcript 1)",
      "NEAT1 (Nuclear paraspeckle assembly transcript 1)"
    ],
    "correct": 1,
    "explanation": "Xist is an ~17-kb long non-coding RNA transcribed exclusively from the inactive X chromosome (Xi). It coats the chromosome territory in cis, recruiting repressive complexes (Polycomb Repressive Complex 2 / PRC2 and SPEN) to deposit H3K27me3 marks and permanently silence gene transcription.",
    "topic": "lncRNA Biology",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-013",
    "question": "In Bio-Layer Interferometry (BLI, e.g., Octet platform), how are molecular binding kinetics (kon, koff, KD) measured in real time?",
    "options": [
      "By recording the current drop across a lipid bilayer containing alpha-hemolysin associated biological component",
      "By counting scintillation emissions from tritium-labeled ligand molecules associated biological component",
      "By measuring the flight time of laser-desorbed surface proteins in an electric field catalytic macromolecular complex",
      "By measuring the optical wavelength shift in interference patterns created by white light reflected from a biocompatible biosensor surface layer"
    ],
    "correct": 3,
    "explanation": "BLI directs white light onto a biosensor tip coated with immobilized target molecules. Binding of an analyte from solution thickens the biomolecular layer, altering the optical path length and shifting the interference wave pattern in real time, yielding label-free kon, koff, and KD measurements.",
    "topic": "Binding Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-014",
    "question": "What is the biochemical catalytic mechanism executed by small self-cleaving ribozymes (such as the Hammerhead and Hepatitis Delta Virus ribozymes)?",
    "options": [
      "Hydrolysis of peptide bonds between aspartate and glycine residues associated biological component",
      "Acid-base and metal-assisted transphosphorylation where the 2'-OH nucleophilically attacks the adjacent 3'",
      "ATP-dependent phosphorylation of 5'-hydroxyl groups on uncapped messenger RNAs associated biological component",
      "Oxidative cleavage of the deoxyribose C4'-carbon mediated by iron-bleomycin radicals associated biological component"
    ],
    "correct": 1,
    "explanation": "Self-cleaving ribozymes utilize specific nucleobase active-site general acid-base catalysis to activate the 2'-hydroxyl oxygen of a ribose ring, which performs an SN2 in-line nucleophilic attack on the neighboring phosphorus atom, cleaving the backbone into 2',3'-cyclic phosphate and 5'-hydroxyl products.",
    "topic": "Ribozyme Catalysis",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-015",
    "question": "What is the primary operational mechanism of Spatial Transcriptomics (such as 10x Genomics Visium)?",
    "options": [
      "Fluorescently labeled viruses are injected into live tissue to record neuron firing rates",
      "Whole organs are ground into homogenized powders and subjected to capillary electrophoresis",
      "Tissue histology sections are placed on arrays containing spatially barcoded reverse-transcription oligo capture probes",
      "X-ray tomography is used to directly image atomic covalent bonds of mRNAs in mummified tissue molecular component functional complex"
    ],
    "correct": 2,
    "explanation": "Spatial transcriptomics arrays place permeabilized tissue cryosections directly onto glass slides printed with thousands of spatial spots. Each spot contains distinct spatial DNA barcodes attached to oligo(dT) capture probes, allowing subsequent RNA sequencing to map gene expression back to exact histological coordinates.",
    "topic": "Spatial Omics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-016",
    "question": "How does the CRISPR-Cas12a (formerly Cpf1) endonuclease differ structurally and catalytically from canonical Cas9 in genome editing applications?",
    "options": [
      "Cas12a recognizes a thymidine-rich PAM",
      "Cas12a requires two separate tracrRNAs and produces blunt double-strand breaks",
      "Cas12a cleaves RNA exclusively and cannot interact with double-stranded DNA",
      "Cas12a functions only as an epigenetic cytosine methyltransferase"
    ],
    "correct": 0,
    "explanation": "Cas12a (Cpf1) differs from Cas9 by recognizing a 5'-TTTV PAM rather than 5'-NGG, relying on a single ~42-nt crRNA without tracrRNA, generating 5' cohesive overhangs (5-nt staggered cut distal to PAM), and processing its own primary crRNA transcript via intrinsic RNase activity, greatly simplifying multiplexed genome engineering.",
    "topic": "Genome Editing",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-017",
    "question": "What unique enzymatic feature of the RNA-guided, RNA-targeting endonuclease Cas13 is harnessed in the SHERLOCK nucleic acid detection diagnostic platform?",
    "options": [
      "Reverse transcriptase activity that synthesizes complementary DNA from ribosomal RNA associated biological component",
      "Collateral trans-cleavage activity that rapidly degrades neighboring bystander single-stranded RNA reporter probes upon target RNA recognition",
      "Topoisomerase activity that relaxes hyper-coiled bacterial plasmids regulatory genetic element functional complex in macromolecular assemblies",
      "Exonuclease activity that digests double-stranded genomic DNA from 3' to 5' catalytic macromolecular complex"
    ],
    "correct": 1,
    "explanation": "Upon binding its complementary single-stranded RNA target via crRNA, Cas13 undergoes an allosteric conformational activation of its twin HEPN nuclease domains. In addition to cis-cleavage of the target, activated Cas13 indiscriminately cleaves surrounding non-target ssRNA in trans. In SHERLOCK, this collateral trans-cleavage shreds quenched fluorescent ssRNA reporters, producing rapid signal amplification.",
    "topic": "Molecular Diagnostics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-018",
    "question": "How does Twin Prime Editing (TwinPE, Anzalone et al., 2021) overcome the size limitation of original prime editing to enable targeted multi-kilobase gene insertions?",
    "options": [
      "By fusing Cas9 to bacterial transposase Tn5 to inject random phage DNA associated biological component associated biological component",
      "By delivering purified linear lambda phage genomic DNA into embryonic stem cells associated biological component associated biological component",
      "By utilizing two prime editing guide RNAs that direct Cas9 nickase and reverse transcriptase to synthesize two complementary single-stranded DNA flaps at the target locus",
      "By deploying high-dose ultraviolet irradiation to induce microhomology-mediated end joining molecular component functional complex associated biological component in macromolecular assemblies"
    ],
    "correct": 2,
    "explanation": "TwinPE utilizes a prime editor protein paired with two complementary pegRNAs targeting opposing DNA strands. Each pegRNA templates the reverse transcription of a complementary single-stranded flap. The two flaps anneal together to create a duplex intermediate, allowing precise installation of sequence replacements or site-specific recombinase landing pads (such as Bxb1 attB/attP sites) for targeted integration of gene-sized payloads without double-strand breaks.",
    "topic": "Genome Editing",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-019",
    "question": "What is the primary technical advantage of Oxford Nanopore direct RNA sequencing over conventional short-read RNA-Seq methodologies?",
    "options": [
      "It sequences native full-length single-stranded RNA molecules directly without reverse transcription or PCR amplification",
      "It achieves atomic-resolution 3D crystal structures of ribosomes associated biological component",
      "It completely destroys all ribosomal RNA without requiring any enzymatic depletion associated biological component",
      "It converts RNA into crystalline quartz fibers for optical storage associated biological component"
    ],
    "correct": 0,
    "explanation": "Conventional RNA-seq requires converting RNA to cDNA via reverse transcription and PCR amplification, which erases chemical epitranscriptomic modifications and introduces length and amplification biases. Direct RNA sequencing with Oxford Nanopore feeds native RNA molecules directly through protein nanopores, detecting ionic current deviations caused by modified nucleotides like m6A, inosine, and pseudouridine alongside native base calling.",
    "topic": "Sequencing Technologies",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-020",
    "question": "In Pacific Biosciences (PacBio) Single-Molecule Real-Time (SMRT) sequencing, how does Circular Consensus Sequencing (CCS) generate highly accurate 'HiFi' reads (>99.9% accuracy)?",
    "options": [
      "By using radioactive phosphorus-32 labeled nucleotide terminators regulatory element",
      "By chemically degrading 90% of the read to eliminate error-prone sequence motifs functional complex in macromolecular assemblies",
      "By passing DNA through an array of electron microscopes operating in parallel",
      "By ligating hairpin adapters to both ends of double-stranded DNA to form a closed circular template"
    ],
    "correct": 3,
    "explanation": "In PacBio SMRT sequencing, hairpin adapters are ligated to double-stranded DNA inserts to create circular SMRTBell templates. Phi29-like DNA polymerase performs continuous rolling-circle strand-displacement synthesis. By repeatedly reading the forward and reverse strands of a single insert across multiple passes, random stochastic errors are computationally eliminated, yielding high-fidelity (HiFi) consensus reads with >Q30 (>99.9%) base accuracy and lengths of 15-25 kb.",
    "topic": "Sequencing Technologies",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-021",
    "question": "What is the key molecular biology workflow in comprehensive Chromosome Conformation Capture (Hi-C) mapping of three-dimensional genome architecture?",
    "options": [
      "Formaldehyde crosslinking of chromatin in intact nuclei",
      "Sonicating naked genomic DNA followed by continuous agarose gel electrophoresis",
      "Injecting live nuclei into mass spectrometers to vaporize nuclear membranes",
      "Treating cells with high concentrations of ethidium bromide to unwind heterochromatin"
    ],
    "correct": 0,
    "explanation": "Hi-C captures 3D spatial proximity across the whole genome: chromatin is crosslinked in situ with formaldehyde; digested with a restriction enzyme (e.g. DpnII or HindIII); overhanging ends are filled with biotin-14-dCTP; blunt ends of crosslinked fragments in physical contact are ligated together; crosslinks are reversed; DNA is sheared; biotinylated junction fragments are captured via streptavidin beads; and paired-end sequencing maps contact matrices.",
    "topic": "3D Genomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-022",
    "question": "How does Micro-C enhance the spatial resolution of chromatin conformation capture compared to traditional restriction-enzyme-based Hi-C?",
    "options": [
      "Micro-C relies on electron beam lithography to physically slice chromosomes into 1-nm disks associated biological component",
      "Micro-C uses high concentrations of hydrochloric acid to dissolve nuclear lamina associated biological component",
      "Micro-C uses CRISPR Cas9 to cleave exclusively at telomeric repeats associated biological component",
      "Micro-C replaces restriction endonucleases with Micrococcal Nuclease to digest crosslinked chromatin down to individual mono-nucleosomes"
    ],
    "correct": 3,
    "explanation": "Traditional Hi-C uses restriction enzymes whose cleavage sites occur sparsely (~every 256 to 4,096 bp), limiting resolution to kilobase-scale bins. Micro-C overcomes this by utilizing Micrococcal Nuclease (MNase), which chews linker DNA down to single nucleosomes. Proximity ligation between neighboring crosslinked nucleosomes maps chromatin interactions at single-nucleosome (~147-200 bp) resolution.",
    "topic": "3D Genomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-023",
    "question": "What primary technical benefit does Enzymatic Methyl-seq (EM-seq) offer over traditional Sodium Bisulfite Sequencing for genome-wide 5mC and 5hmC profiling?",
    "options": [
      "It completely bypasses the need for high-throughput sequencing instruments analytical method",
      "It uses a two-step enzymatic reaction that converts unmethylated cytosines to uracils",
      "It selectively sequences mitochondrial circular DNA while degrading nuclear chromosomes molecular component functional complex",
      "It permanently incorporates fluorescent dyes into methylated histone tails"
    ],
    "correct": 1,
    "explanation": "Sodium bisulfite treatment requires harsh chemical conditions (high temperature, low pH) that destroy up to 90% of input DNA through depurination and backbone breakage, causing severe GC-depletion and library dropouts. EM-seq utilizes TET2 and an oxidation enhancer to convert 5mC and 5hmC into protected forms, followed by APOBEC3A deamination of unmodified cytosines to uracil under physiological enzymatic conditions, preserving intact DNA and high library complexity.",
    "topic": "Epigenomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-024",
    "question": "In the liquid-liquid phase separation (LLPS) model of eukaryotic transcriptional control, what role do Intrinsically Disordered Regions (IDRs) of transcriptional coactivators like MED1 and BRD4 play at super-enhancers?",
    "options": [
      "Catalyze direct endonucleolytic cleavage of genomic double-stranded DNA backbones",
      "Assemble rigid crystalline macromolecular lattices that arrest polymerase elongation",
      "Mediate low-affinity multivalent interactions that form phase-separated condensates",
      "Act as ATP-dependent phospholipid flippases transporting nuclear membrane liposomes"
    ],
    "correct": 2,
    "explanation": "Transcription factors and coactivators (such as the MED1 subunit of Mediator and BRD4) contain extensive intrinsically disordered regions (IDRs). At super-enhancer clusters, multivalent interactions among IDRs drive liquid-liquid phase separation (LLPS), forming dynamic nuclear condensates that concentrate the transcriptional machinery and RNA Polymerase II to sustain exceptionally high transcription rates.",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-025",
    "question": "In plants, what is the central biochemical cascade of the canonical RNA-directed DNA Methylation (RdDM) pathway responsible for transcriptional gene silencing of transposons?",
    "options": [
      "Dicer-1 cleaves viral genomic RNA into 70-nt hairpins that directly alkylate guanine bases",
      "RNA Polymerase II directly phosphorylates histone H1 tails to recruit DNA ligase III",
      "RNA Polymerase IV transcribes aberrant non-coding RNA transcripts",
      "Ribosomes translate siRNA fragments into short hydrophobic membrane peptides"
    ],
    "correct": 2,
    "explanation": "In canonical RdDM: plant-specific RNA Polymerase IV generates short transcripts which RNA-DEPENDENT RNA POLYMERASE 2 (RDR2) converts to dsRNA. DICER-LIKE 3 (DCL3) dices this into 24-nt siRNAs. AGO4 binds a 24-nt siRNA and guides it to nascent non-coding transcripts generated by RNA Polymerase V, recruiting DOMAINS REARRANGED METHYLTRANSFERASE 2 (DRM2) for de novo cytosine methylation across all sequence contexts (CG, CHG, CHH).",
    "topic": "Epigenetics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-026",
    "question": "In single-molecule FRET (smFRET) using Total Internal Reflection Fluorescence (TIRF) microscopy, what key biophysical advantage is gained over ensemble bulk FRET measurements?",
    "options": [
      "smFRET tracks real-time conformational fluctuations",
      "Bulk FRET provides absolute atomic coordinates whereas smFRET does not",
      "smFRET works only with non-fluorescent radioactive isotopes",
      "smFRET completely eliminates the need for donor and acceptor fluorophores"
    ],
    "correct": 0,
    "explanation": "Ensemble FRET averages the signals of trillions of molecules simultaneously, blurring unsynchronized conformational kinetics and masking rare, transient functional states. By immobilizing individual biomolecules on a passivated quartz surface and illuminating them via evanescent field TIRF, smFRET records trajectory time-traces of single-pair distance changes, directly revealing folding pathways and conformational dynamics.",
    "topic": "Biophysical Techniques",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-027",
    "question": "Using dual-beam optical tweezers force spectroscopy to study single molecules of RNA Polymerase II, what is the approximate characteristic stalling force at which transcription elongation is arrested by an opposing physical load?",
    "options": [
      "Approximately 0.01 piconewtons (pN)",
      "Approximately 500 nanonewtons (nN)",
      "Approximately 10 microdynes functional complex",
      "Approximately 25 to 30 piconewtons (pN)"
    ],
    "correct": 3,
    "explanation": "Single-molecule optical trapping experiments (e.g. pioneering work by Steven Block and Carlos Bustamante) tether an RNA polymerase and downstream DNA template to polystyrene beads held in optical traps. Applying an opposing force against the translocating enzyme reveals that RNA Polymerase II can generate substantial mechanical force, stalling at approximately 25-30 piconewtons (pN).",
    "topic": "Biophysical Techniques",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-028",
    "question": "In the Ribosome Profiling (Ribo-seq) technique developed by Ingolia and Weissman, how are actively translated mRNA regions quantitatively mapped across the transcriptome?",
    "options": [
      "Purified ribosomes are crystallized and imaged using X-ray diffraction",
      "Cell lysates are treated with non-specific endoribonucleases to digest unprotected mRNA",
      "Whole intact polysomes are measured by mass spectrometry without RNA isolation",
      "Total cellular mRNA is hybridized to complementary genomic DNA microarrays"
    ],
    "correct": 1,
    "explanation": "Ribo-seq captures a snapshot of global translation in vivo: translating ribosomes are flash-frozen with elongation inhibitors (e.g., cycloheximide); non-specific ribonuclease (RNase I) digests all mRNA unprotected by ribosomes; ribosome-protected fragments (RPFs, ~28-30 nt) are purified via sucrose gradients, converted to cDNA, and sequenced at single-codon resolution, revealing active translatome boundaries and non-canonical initiation sites.",
    "topic": "Translational Control",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-029",
    "question": "How are eukaryotic Circular RNAs (circRNAs) biogenetically formed during pre-mRNA splicing?",
    "options": [
      "By terminal addition of poly-A tails by poly(A) polymerase catalytic enzyme",
      "Through endonucleolytic cleavage of 28S ribosomal RNA by RNase H molecular component molecular component functional complex in macromolecular assemblies",
      "By direct rolling-circle transcription of circular mitochondrial DNA plasmids molecular component functional complex",
      "Through non-canonical 'back-splicing' where a downstream 5' splice donor site covalently attacks an upstream 3' splice acceptor site"
    ],
    "correct": 3,
    "explanation": "CircRNAs are produced by non-canonical pre-mRNA back-splicing: inverted flanking intronic complementary repeats (e.g. Alu elements) bring distant splice sites into physical proximity. The spliceosome facilitates nucleophilic attack of a downstream 5' splice donor onto an upstream 3' splice acceptor, yielding a covalently closed continuous circRNA ring that is naturally resistant to exoribonucleases (such as RNase R).",
    "topic": "RNA Biology",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-030",
    "question": "In the animal germline, what is the primary role and biogenesis mechanism of PIWI-interacting RNAs (piRNAs)?",
    "options": [
      "Directing systemic antiviral RNA interference in somatic muscle tissues",
      "Silencing transposons in germline via PIWI proteins and ping-pong cycle",
      "Transcribing ribosomal RNA precursors inside the nucleolar compartment",
      "Stimulating mitochondrial oxidative phosphorylation and respiration"
    ],
    "correct": 1,
    "explanation": "piRNAs (24-31 nt) defend genome integrity in animal germlines. Derived from long single-stranded cluster transcripts independently of Dicer, piRNAs bind PIWI proteins. Through the 'ping-pong' amplification loop (involving Aubergine and Argonaute 3), sense and antisense piRNAs cleave active retrotransposon mRNAs and generate secondary piRNAs, while nuclear PIWI complexes recruit epigenetic silencers to deposit repressive H3K9me3 marks.",
    "topic": "RNA Interference",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-031",
    "question": "What is the specialized function of nuclear Cajal bodies in eukaryotic cell biology?",
    "options": [
      "They serve as membrane-enclosed organelles that generate cellular ATP via glycolysis cellular biochemical pathway",
      "They are the exclusive site of DNA replication fork assembly associated biological component",
      "They are dense membraneless subnuclear compartments enriched in the protein Coilin and small Cajal body-specific RNAs",
      "They act as digestive lysosomes that destroy damaged nuclear lamin proteins catalytic macromolecular complex"
    ],
    "correct": 2,
    "explanation": "Cajal bodies are prominent dynamic membraneless subnuclear condensates defined by the architectural marker protein coilin. They function as specialized microreactors for ribonucleoprotein (RNP) biogenesis: small Cajal body-specific RNAs (scaRNAs) guide 2'-O-methylation and pseudouridylation of spliceosomal U snRNAs, followed by the assembly and tri-snRNP maturation required for pre-mRNA splicing.",
    "topic": "Nuclear Architecture",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-032",
    "question": "During the transcription cycle in mammalian cells, what are the distinct functional roles of Serine 5 and Serine 2 phosphorylation on the C-terminal domain (CTD) heptapeptide repeats (YSPTSPS) of RNA Polymerase II?",
    "options": [
      "Serine 5 phosphorylation by TFIIH/CDK7 occurs at promoter initiation and recruits the 5'-capping enzyme complex",
      "Serine 5 phosphorylation causes instantaneous termination; Serine 2 phosphorylation prevents translation",
      "Serine 5 phosphorylation degrades the polymerase; Serine 2 phosphorylation synthesizes rRNA catalytic enzyme in macromolecular assemblies",
      "Both Serine 5 and Serine 2 phosphorylation are purely decorative and perform no regulatory role"
    ],
    "correct": 0,
    "explanation": "The RNA Pol II CTD contains up to 52 tandem repeats of Tyr1-Ser2-Pro3-Thr4-Ser5-Pro6-Ser7. Near the promoter, CDK7 (part of general TFIIH) phosphorylates Ser5, releasing Pol II from the PIC and recruiting the 5'-capping enzyme. Downstream during elongation, CDK9 (in P-TEFb) phosphorylates Ser2, which stimulates productive transcription elongation and recruits pre-mRNA splicing factors and cleavage/polyadenylation factors.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-033",
    "question": "What multi-protein factors establish promoter-proximal pausing of RNA Polymerase II downstream of the transcription start site (TSS), and what kinase triggers pause release?",
    "options": [
      "Topoisomerase II pauses Pol II, and kinase Akt triggers pause release",
      "NELF and DSIF arrest Pol II 20-60 bp downstream of the TSS",
      "Ribosomes establish pausing, and protein kinase A (PKA) releases it",
      "Cohesin rings establish pausing, and Cas9 endonuclease releases it"
    ],
    "correct": 1,
    "explanation": "Shortly after initiating transcription (20-60 bp downstream of TSS), Pol II is captured in a paused state by DSIF (Spt4/Spt5) and NELF complexes. Release into productive elongation requires positive transcription elongation factor b (P-TEFb, consisting of CDK9 and Cyclin T1), which phosphorylates DSIF (converting it to a positive elongation factor), NELF (causing its dissociation), and Ser2 of the Pol II CTD.",
    "topic": "Transcription Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-034",
    "question": "In the recognition of epigenetic post-translational histone modifications, what is the fundamental functional distinction between 'Bromodomains' and 'Chromodomains'?",
    "options": [
      "Bromodomains cleave DNA, whereas chromodomains synthesize RNA primers",
      "Bromodomains occur only in prokaryotes, whereas chromodomains occur only in viruses",
      "Bromodomains specifically recognize and bind acetylated lysine residues on histone tails",
      "Bromodomains deaminate cytosines, whereas chromodomains oxidise guanines"
    ],
    "correct": 2,
    "explanation": "Epigenetic 'readers' interpret histone marks. Bromodomains (a conserved four-helix bundle fold) selectively bind acetylated lysine residues (e.g. H3K9ac, H3K27ac), commonly recruiting transcriptional activators and chromatin remodelers. Chromodomains ('chromatin organization modifier') specifically bind methylated lysines (e.g. HP1 binding H3K9me3 to promote heterochromatin, or Polycomb binding H3K27me3).",
    "topic": "Epigenetics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-035",
    "question": "What is the structural architecture and molecular mechanism of action of a Proteolysis Targeting Chimera (PROTAC)?",
    "options": [
      "A heterobifunctional small molecule consisting of a target-binding ligand connected via a flexible chemical linker to an E3 ubiquitin ligase-recruiting ligand",
      "A catalytic ribozyme that cleaves ribosomal protein mRNAs inside the nucleolus catalytic macromolecular complex",
      "A monoclonal antibody fused to bacterial diphtheria toxin that kills cells via ADP-ribosylation associated biological component functional complex in macromolecular assemblies",
      "A synthetic polymer that encapsulates target proteins into insoluble amyloid fibrils catalytic macromolecular complex"
    ],
    "correct": 0,
    "explanation": "PROTACs are bifunctional degrader molecules: one headgroup binds a target protein of interest (POI), while the other recruits an E3 ubiquitin ligase (commonly VHL or Cereblon/CRBN). By forcing stable ternary complex formation (POI-PROTAC-E3), the E3 ligase transfers ubiquitin molecules onto the target protein, directing it to the 26S proteasome for degradation in a catalytic, sub-stoichiometric manner.",
    "topic": "Targeted Protein Degradation",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-036",
    "question": "How do 'Molecular Glue' degraders (such as immunomodulatory thalidomide derivatives lenalidomide and pomalidomide) differ mechanically from classical bivalent PROTACs?",
    "options": [
      "Covalent irreversible inhibitors that permanently arrest DNA polymerase enzymes",
      "Bivalent chemical polymers requiring long synthetic flexible polyethylene linkers",
      "Extracellular crosslinkers that adhere whole living cells into tissue spheroids",
      "Monovalent molecules that remodel E3 ligase surface topology to bind neo-substrates"
    ],
    "correct": 3,
    "explanation": "Unlike bivalent PROTACs that use a distinct linker to connect two independent binding moieties, molecular glues are low-molecular-weight monovalent compounds. Binding of thalidomide analogues (e.g., lenalidomide) in the tri-tryptophan hydrophobic pocket of the E3 ligase Cereblon (CRBN) structurally alters its surface contour, inducing de novo high-affinity recruitment and destruction of non-native substrates ('neo-substrates') like IKZF1/3.",
    "topic": "Chemical Biology",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-037",
    "question": "What physical principle allows Mass Photometry (interferometric scattering microscopy, iSCAT) to measure the molecular mass of single label-free macromolecules in solution?",
    "options": [
      "The interference between light scattered by a single biomolecule landing on a glass-water interface and the light reflected from the interface",
      "Radioactive decay scintillation counting of tritium atoms associated biological component associated biological component",
      "Nuclear magnetic resonance spin-lattice relaxation time measurements associated biological component associated biological component",
      "The time of flight of laser-ionized proteins traveling through an electric vacuum field catalytic macromolecular complex catalytic macromolecular complex"
    ],
    "correct": 0,
    "explanation": "Mass photometry measures single unlabeled biomolecules in native solution. When a protein lands on a glass coverslip, the scattered light field interferes with the reflected reference beam. The interferometric scattering contrast scales directly with the optical polarizability of the macromolecule, which for biomolecules (proteins, nucleic acids) is strictly linearly proportional to molecular weight over a range from 40 kDa to >5 MDa.",
    "topic": "Biophysical Techniques",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-038",
    "question": "In Phage-Assisted Continuous Evolution (PACE, Liu et al., 2011), how is the directed evolution of a protein executed autonomously without manual intervention?",
    "options": [
      "Performing ten thousand manual PCR cycles daily using robotic pipettors",
      "Simulating evolutionary protein mutations in computational silicon chips",
      "Irradiating static bacterial cultures continuously with gamma radiation",
      "Coupling desired protein activity to Gene III expression in host lagoons"
    ],
    "correct": 3,
    "explanation": "In PACE, an evolving gene is cloned into an M13 phage genome where essential coat protein gene III (pIII) has been deleted. Host E. coli cells continuously flowing through the 'lagoon' carry an Accessory Plasmid where pIII expression is driven exclusively by the evolving biomolecule's biochemical activity (e.g., polymerase activity, protein-protein binding). Only functional phages produce pIII, complete their lifecycle, and survive lagoon dilution, achieving dozens of evolutionary generations per day.",
    "topic": "Directed Evolution",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-039",
    "question": "How does Droplet Digital PCR (ddPCR) achieve absolute nucleic acid quantification without the need for a standard calibration curve?",
    "options": [
      "By measuring the physical weight of DNA precipitates on a microbalance",
      "By partitioning the PCR reaction mix into ~20",
      "By recording the current resistance across an agarose gel during electrophoresis",
      "By sequencing all droplet contents using Sanger chain-termination sequencing"
    ],
    "correct": 1,
    "explanation": "ddPCR dilutes and emulsifies the PCR master mix into ~20,000 micro-droplets. Following endpoint PCR amplification, each droplet is scored as positive (containing target template, high fluorescence) or negative (no target, low fluorescence). Because molecules distribute randomly into partitions according to Poisson statistics, the target concentration (copies/μL) is calculated directly as: λ = -ln(1 - P/N), where P is positive droplets and N is total droplets, without standard curves.",
    "topic": "Molecular Diagnostics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-040",
    "question": "In Multiplexed Error-Robust Fluorescence In Situ Hybridization (MERFISH), how are hundreds to thousands of distinct mRNA species identified and spatially localized simultaneously in single cells?",
    "options": [
      "By sequencing genomic DNA with radioactive phosphorus-32 labeled primers analytical method regulatory genetic element",
      "By slicing cells into physical cubes with an automated diamond knife associated biological component",
      "By assigning each gene a unique binary barcode from an error-detecting and error-correcting Hamming code",
      "By injecting live antibodies that convert distinct mRNAs into visible crystals associated biological component"
    ],
    "correct": 2,
    "explanation": "MERFISH encodes RNA species using unique N-bit binary barcodes. In each successive imaging round, a specific fluorophore-labeled readout oligo binds encoding probes, yielding a 1 (fluorescence) or 0 (no fluorescence) for each transcript. By utilizing error-correcting Hamming codes (such as Hamming distance 4, which can detect double errors and correct single bit-flip errors), thousands of distinct RNA species are mapped with subcellular precision and high fidelity.",
    "topic": "Spatial Biology",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-041",
    "question": "In Slide-seq spatial transcriptomics (Rodriques et al., 2019), what physical substrate captures mRNA from permeabilized tissue sections at near-cellular (10-μm) spatial resolution?",
    "options": [
      "A nitrocellulose filter paper soaked in heavy metal salts",
      "A silicon chip coated with living macrophage cells that engulf mRNA",
      "A monolayer of spatially indexed",
      "A microfluidic chamber filled with oil-suspended bacterial colonies"
    ],
    "correct": 2,
    "explanation": "Slide-seq packs millions of uniquely barcoded 10-μm polystyrene beads (similar to Drop-seq beads) into a planar monolayer ('puck'). The spatial position of each barcode is pre-mapped via sequencing-by-ligation (SOLiD/SEDAL). Fresh-frozen tissue is cryosectioned onto the puck; cellular mRNA transfers to the beads' oligo(dT) capture primers upon permeabilization, enabling spatially resolved transcriptomics at 10-μm resolution.",
    "topic": "Spatial Biology",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-042",
    "question": "What is the structural and biological mechanism of the naturally occurring Anti-CRISPR protein AcrIIA4 against Streptococcus pyogenes Cas9 (SpyCas9)?",
    "options": [
      "It mimics the shape and charge of double-stranded DNA",
      "It acts as a protease that hydrolyzes Cas9 into free amino acids",
      "It phosphorylates the single guide RNA, causing its rapid exosome-mediated decay",
      "It mutates host bacterial DNA to eliminate all 5'-NGG-3' PAM motifs"
    ],
    "correct": 0,
    "explanation": "AcrIIA4 is an anti-CRISPR protein encoded by virulent bacteriophages to escape bacterial Cas9 defense. Structurally, AcrIIA4 acts as a DNA mimic: it binds the sgRNA-loaded SpyCas9 precisely at the PAM-interacting cleft, sterically and electrostatically blocking target DNA recognition and locking the catalytic RuvC and HNH nuclease domains in an inactive conformation.",
    "topic": "Genome Editing",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-043",
    "question": "What is the primary operational distinction between CUT&RUN and CUT&Tag in chromatin profiling?",
    "options": [
      "CUT&RUN uses radioisotopes, while CUT&Tag uses fluorescent antibodies associated biological component",
      "CUT&RUN operates only in live animals, while CUT&Tag requires plant cells associated biological component",
      "CUT&RUN requires sonication, while CUT&Tag requires chemical crosslinking with glutaraldehyde associated biological component",
      "CUT&RUN utilizes Protein A-Micrococcal Nuclease to cleave chromatin fragments that diffuse out of the nucleus for library preparation"
    ],
    "correct": 3,
    "explanation": "In CUT&RUN, target-bound antibody tethers a Protein A-MNase fusion; activating MNase with Ca2+ cleaves DNA flanking the factor, releasing cleaved chromatin fragments to diffuse out of intact nuclei for extraction and standard library ligation. In CUT&Tag, Protein A is fused to hyperactive Tn5 transposase loaded with adapters; activating with Mg2+ catalyzes in situ tagmentation (cleavage + adapter ligation), eliminating DNA extraction and ligation steps.",
    "topic": "Epigenomic Profiling",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-044",
    "question": "In the GUIDE-seq (Genome-wide Unbiased Identification of DSBs Enabled by Sequencing) method, how are CRISPR-Cas off-target cleavage events mapped across the genome?",
    "options": [
      "By measuring whole-cell fluorescence after staining with DAPI associated biological component associated biological component",
      "By transfecting a blunt, end-protected double-stranded oligodeoxynucleotide that is captured and integrated by cellular NHEJ repair into Cas-induced double-strand breaks, followed by targeted amplification and sequencing of break junctions",
      "By treating purified DNA with radioactive sulfur and tracking radioactive decay molecular component functional complex associated biological component associated biological component in macromolecular assemblies",
      "By observing nuclear chromosomal condensation under brightfield microscopy analytical method analytical instrumentation technique analytical instrumentation technique"
    ],
    "correct": 1,
    "explanation": "GUIDE-seq introduces an engineered, blunt-ended double-stranded oligodeoxynucleotide (dsODN) tag into cells alongside Cas9 and sgRNA. When Cas9 cleaves on- and off-target sites, the cellular non-homologous end joining (NHEJ) machinery ligates the dsODN tag into the break sites. Tag integration sites are amplified using tag-specific primers and mapped genome-wide via next-generation sequencing.",
    "topic": "Genome Editing",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-045",
    "question": "What is the biochemical catalytic reaction catalyzed by ADAR (Adenosine Deaminase Acting on RNA) enzymes, and how is the modified nucleotide read during translation and reverse transcription?",
    "options": [
      "Covalent ligation of adenosine to ubiquitin peptides",
      "Methylation of adenosine at the N6 position, which is read as thymidine",
      "Removal of the ribose sugar ring, producing an abasic site that arrests translation",
      "Hydrolytic deamination of adenosine to inosine within double-stranded RNA"
    ],
    "correct": 3,
    "explanation": "ADAR1 and ADAR2 catalyze the C6 hydrolytic deamination of adenosine to inosine within double-stranded RNA substrates. Structurally and chemically, inosine forms two hydrogen bonds with cytidine (mimicking guanosine). Consequently, viral, mRNA, and tRNA decoding machineries (as well as reverse transcriptase and sequencing polymerases) interpret inosine as guanosine (G), resulting in A-to-G transition signatures.",
    "topic": "Epitranscriptomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-046",
    "question": "What structural and functional impacts are conferred by pseudouridine (Ψ), the 'fifth nucleotide', when incorporated into synthetic therapeutic mRNA (e.g., N1-methylpseudouridine)?",
    "options": [
      "It causes instant mRNA degradation by stimulating exoribonucleases catalytic macromolecular complex",
      "It introduces an extra imino proton that provides an additional hydrogen-bond donor",
      "It permanently arrests ribosomes at every codon associated biological component",
      "It prevents mRNA from entering mammalian cell cytoplasm associated biological component"
    ],
    "correct": 1,
    "explanation": "Pseudouridine (Ψ) is an isomer of uridine where the uracil base is attached via a C5-C1' carbon-carbon bond rather than an N1-C1' glycosidic bond. This creates an extra hydrogen-bond donor (N1-H) and enhances base-stacking. Replacing uridine with N1-methylpseudouridine (m1Ψ) prevents activation of endosomal TLR7/8 and cytoplasmic RIG-I sensors, eliminating unwanted innate immune responses while dramatically boosting mRNA translation.",
    "topic": "Epitranscriptomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-047",
    "question": "In CITE-seq (Cellular Indexing of Transcriptomes and Epitopes by Sequencing), how are single-cell surface proteomic measurements integrated with single-cell transcriptomics?",
    "options": [
      "By staining cells with radioactive iodine isotopes before mass spectrometry analytical method",
      "By lysing cells with strong detergents and measuring overall refractive index functional complex",
      "By utilizing monoclonal antibodies conjugated to distinct DNA barcodes containing poly-A tails",
      "By observing cell surface protein colors under an ultraviolet lamp"
    ],
    "correct": 2,
    "explanation": "CITE-seq pairs single-cell RNA-seq with cell-surface phenotyping: cells are incubated with a panel of antibodies, each covalently conjugated to an Antibody-Derived Tag (ADT, a short DNA barcode with a PCR handle and poly-A tail). In microfluidic droplets (e.g., 10x Chromium), both cellular mRNAs and ADTs hybridize to barcoded oligo(dT) capture primers, yielding paired single-cell transcriptomic and surface proteomic profiles.",
    "topic": "Single-Cell Multi-omics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-048",
    "question": "In high-resolution Cryo-EM single-particle image reconstruction, why is it essential to computationally model and correct for the Contrast Transfer Function (CTF)?",
    "options": [
      "Due to spherical aberration of the objective lens and defocusing needed to generate phase contrast",
      "CTF is a radioactive measurement used to quantify heavy metal grids",
      "CTF corrects for laboratory room acoustic vibrations",
      "CTF dissolves contamination ice crystals from the surface of the specimen molecular component functional complex"
    ],
    "correct": 0,
    "explanation": "Because biological specimens are weak phase objects, Cryo-EM micrographs are acquired slightly underfocus to generate phase contrast. This introduces an oscillatory Contrast Transfer Function (CTF) that modulates image amplitudes, causing periodic phase reversals (contrast flips) as a function of spatial frequency. Estimating CTF parameters (defocus, astigmatism) and phase-flipping is critical to reconstruct authentic atomic density maps.",
    "topic": "Structural Biology",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-049",
    "question": "In Micrococcal Nuclease sequencing (MNase-seq), what is the molecular basis for determining genome-wide nucleosome positioning at single-base-pair resolution?",
    "options": [
      "MNase specifically cuts methylated CpG islands inside gene promoters",
      "MNase preferentially digests unprotected linker DNA between nucleosomes",
      "MNase exhibits both endo- and exo-ribonuclease activity that degrades mRNA",
      "MNase ligates synthetic Illumina sequencing adapters directly to intact telomeres"
    ],
    "correct": 1,
    "explanation": "Micrococcal nuclease (MNase) possesses potent endo- and exo-nuclease activity that degrades accessible, non-protein-bound DNA. In chromatin, linker DNA between nucleosomes is rapidly degraded, while DNA wrapped around histone octamers is sterically protected. Paired-end sequencing of the resulting mononucleosome-sized (~147 bp) fragments maps nucleosome occupancy and rotational positioning across the genome.",
    "topic": "Chromatin Biology",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-050",
    "question": "In Polycomb-mediated epigenetic gene silencing, what are the primary catalytic activities of Polycomb Repressive Complex 2 (PRC2) and Polycomb Repressive Complex 1 (PRC1)?",
    "options": [
      "PRC2 phosphorylates RNA Polymerase II, and PRC1 synthesizes transfer RNAs",
      "PRC2 acetylates histone H4, and PRC1 removes DNA methyl groups",
      "PRC2 catalyzes trimethylation of histone H3 at lysine 27",
      "PRC2 cleaves double-stranded DNA, and PRC1 seals the breaks using ATP"
    ],
    "correct": 2,
    "explanation": "PRC2 contains the SET-domain methyltransferase EZH2 (or EZH1), which deposits repressive H3K27me1/2/3 marks. In the classical hierarchical model, H3K27me3 is recognized by the chromodomain of CBX proteins in canonical PRC1, targeting PRC1 to chromatin where its E3 ubiquitin ligase core (RING1A/RING1B) monoubiquitinates H2AK119, establishing chromatin compaction and transcriptional silencing.",
    "topic": "Epigenetics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-051",
    "question": "In the epigenetic antagonism between Polycomb and Trithorax group (TrxG) complexes, what is the principal enzymatic role of TrxG complexes (e.g., MLL1-4 / COMPASS)?",
    "options": [
      "They catalyze trimethylation of histone H3 at lysine 4 at gene promoters and enhancers",
      "They remove phosphate groups from ribonucleic acid terminators regulatory element",
      "They digest non-coding RNAs within the nucleolus",
      "They phosphorylate lipid bilayers to induce cellular endocytosis molecular component functional complex"
    ],
    "correct": 0,
    "explanation": "Trithorax group (TrxG) complexes (such as MLL1-4/COMPASS) act as epigenetic activators that oppose Polycomb-mediated repression. Their SET domain catalyzes the deposition of activating H3K4me1/2/3 marks at promoters and enhancers, which recruits chromatin remodeling machinery (e.g. SWI/SNF) and basal transcription factors to maintain active transcriptional memory.",
    "topic": "Epigenetics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-052",
    "question": "How do CRISPR activation (CRISPRa) and CRISPR interference (CRISPRi) systems modulate gene expression without modifying genomic sequence?",
    "options": [
      "By delivering restriction endonucleases that fragment promoter DNA catalytic enzyme regulatory genetic element",
      "By inserting synthetic transfer RNAs into the mitochondrial matrix associated biological component",
      "By chemically degrading nuclear mRNA using ribozyme fusions within cellular metabolic pathways",
      "By fusing a catalytically dead Cas9 to transcriptional activators to drive targeted gene transcription"
    ],
    "correct": 3,
    "explanation": "CRISPRa and CRISPRi utilize catalytically deactivated Cas9 (dCas9: D10A, H840A mutations), which binds target DNA guided by sgRNA without cleaving it. Fusing dCas9 to transcription factors allows targeted regulation: CRISPRa recruits RNA Pol II via VP64/VPR/SunTag activators to boost transcription, while CRISPRi (dCas9-KRAB) recruits KAP1/SETDB1 to deposit repressive H3K9me3 marks and repress transcription.",
    "topic": "Functional Genomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-053",
    "question": "In the eukaryotic DNA damage response (DDR) signaling network, what distinct DNA lesion structures primarily activate the apical sensor kinases ATM and ATR, respectively?",
    "options": [
      "ATM is recruited and activated by the MRN complex at DNA double-strand breaks",
      "ATM senses intact B-DNA helices; ATR senses Z-DNA left-handed twists",
      "ATM senses ribonucleotide misincorporation; ATR senses RNA secondary structures",
      "ATM is activated by mitochondrial membrane depolarization; ATR is activated by lysosomal rupture"
    ],
    "correct": 0,
    "explanation": "ATM and ATR are master PI3K-like protein kinases in the DDR. ATM is recruited to double-strand breaks by the Mre11-Rad50-Nbs1 (MRN) complex, phosphorylating downstream targets like Chk2 and H2AX (γ-H2AX). In contrast, ATR is recruited via ATRIP to RPA-coated single-stranded DNA tracts generated during replication fork stalling or DNA end resection, activating Chk1 to stabilize forks and halt cell cycle progression.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-054",
    "question": "What are the primary mechanistic and cell cycle differences between Non-Homologous End Joining (NHEJ) and Homologous Recombination (HR) in double-strand break repair?",
    "options": [
      "NHEJ uses sister chromatids exclusively during M phase; HR operates without any proteins catalytic macromolecular complex",
      "NHEJ requires DNA Polymerase gamma in mitochondria; HR operates only in bacteria catalytic enzyme catalytic macromolecular complex",
      "NHEJ produces intact unmutated DNA 100% of the time, whereas HR is completely random molecular component functional complex associated biological component",
      "NHEJ is an error-prone pathway initiated by Ku70/Ku80 and DNA-PKcs that ligates broken DNA ends directly throughout all cell cycle phases"
    ],
    "correct": 3,
    "explanation": "Canonical NHEJ binds broken ends via the Ku70/Ku80 heterodimer, recruits DNA-PKcs, and utilizes Artemis and DNA Ligase IV/XRCC4 to religate ends without a template, often introducing small indels. HR requires extensive 5' to 3' resection, Rad51 nucleoprotein filament formation, and strand invasion into an undamaged sister chromatid, ensuring error-free repair strictly during S/G2 phases when CDK activity is high.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-055",
    "question": "In the combinatorial regulation of alternative pre-mRNA splicing, what canonical roles are performed by SR (Serine/Arginine-rich) proteins and hnRNPs (heterogeneous nuclear ribonucleoproteins)?",
    "options": [
      "SR proteins degrade cytoplasmic mRNA; hnRNPs transcribe ribosomal precursors",
      "SR proteins promote exon inclusion via ESEs; hnRNPs promote exon skipping",
      "SR proteins ligate poly-A tails; hnRNPs perform enzymatic 5-prime capping",
      "SR proteins convert introns into exons via cellular reverse transcription"
    ],
    "correct": 1,
    "explanation": "Pre-mRNA alternative splicing is governed by cis-regulatory elements and trans-acting factors. SR proteins possess RNA recognition motifs (RRMs) that bind exonic splicing enhancers (ESEs), using their arginine/serine-rich (RS) domains to recruit U1 snRNP and U2AF, promoting exon inclusion. Conversely, hnRNPs (e.g. hnRNP A1, PTB) bind silencer motifs (ESSs/ISSs), looping out or sterically masking splice sites to enforce exon exclusion.",
    "topic": "RNA Splicing",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-056",
    "question": "What is the biochemical principle of Split-Intein mediated Protein Trans-Splicing (PTS) in protein engineering and synthetic biology?",
    "options": [
      "Proteins are digested into tripeptides by bacterial trypsin",
      "Inteins act as RNA-dependent polymerases that replicate polypeptides catalytic enzyme in macromolecular assemblies",
      "A full intein is split into two inactive fragments fused to flanking target polypeptides",
      "Inteins are synthetic lipid nanoparticles that fuse cell membranes"
    ],
    "correct": 2,
    "explanation": "Inteins are self-splicing protein elements. In protein trans-splicing (PTS), the intein is split into complementary N- and C-terminal fragments (e.g., from Nostoc punctiforme DnaE split intein). When co-expressed, the two fragments spontaneously reassemble with high affinity, catalyze their own excision, and ligate the adjacent N- and C-extein proteins via a canonical peptide bond without requiring cofactors or ATP.",
    "topic": "Protein Engineering",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-057",
    "question": "In the production of clinical-grade therapeutic mRNA vaccines (such as BNT162b2 and mRNA-1273), what dual modifications are incorporated to maximize translation efficiency while eliminating innate immune recognition?",
    "options": [
      "Incorporation of radioactive sulfur and deletion of the 5' untranslated region associated biological component",
      "Replacement of all purines with pyrimidines and removal of the poly-A tail associated biological component",
      "Co-transcriptional or enzymatic installation of a Cap 1 structure at the 5' terminus and complete substitution of uridine with N1-methylpseudouridine",
      "Crosslinking the mRNA with formaldehyde to prevent ribosomal degradation molecular component functional complex associated biological component in macromolecular assemblies"
    ],
    "correct": 2,
    "explanation": "Therapeutic mRNA incorporates two vital modifications: (1) N1-methylpseudouridine (m1Ψ) completely replacing uridine, which abolishes recognition by endosomal toll-like receptors (TLR7, TLR8) and cytoplasmic sensors (RIG-I, MDA5, PKR), preventing type I interferon shutdown and maximizing translation; and (2) a Cap 1 structure (featuring 2'-O-methylation of the first transcribed nucleotide), which mimics host eukaryotic mRNA and escapes IFIT1-mediated translational repression.",
    "topic": "Therapeutic mRNA",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-058",
    "question": "In functional proteomics, what is the mechanism of the Auxin-Inducible Degron (AID) technology for rapid conditional protein depletion in mammalian cells?",
    "options": [
      "Auxin recruits AID-tagged proteins to SCF-Tir1 for rapid degradation",
      "Auxin functions as a monoclonal antibody immunoprecipitating proteins",
      "Auxin inhibits ribosomes from translating degron-tagged messenger RNAs",
      "Auxin ruptures nuclear membranes exposing proteins to cytosolic proteases"
    ],
    "correct": 0,
    "explanation": "The AID system transplants plant auxin-dependent proteolysis into non-plant eukaryotes. Cells express Arabidopsis Tir1, an F-box protein that incorporates into endogenous SCF E3 ubiquitin ligase complexes. Addition of indole-3-acetic acid (auxin) binds Tir1 and creates a composite surface that recruits the AID degron peptide fused to the target protein, driving rapid polyubiquitination and complete proteasomal clearance within 15-30 minutes.",
    "topic": "Functional Proteomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-059",
    "question": "What is the primary advantage of Chromatin Interaction Analysis by Paired-End Tag Sequencing (ChIA-PET) over conventional Hi-C?",
    "options": [
      "ChIA-PET permanently seals chromatin loops into covalent diamond crystals",
      "ChIA-PET does not require high-throughput sequencing analytical method",
      "ChIA-PET operates strictly on purified naked DNA without histones",
      "ChIA-PET couples proximity ligation with chromatin immunoprecipitation"
    ],
    "correct": 3,
    "explanation": "While Hi-C captures all pairwise spatial chromatin contacts across the entire genome (requiring billions of sequencing reads for high resolution), ChIA-PET integrates ChIP with proximity ligation. It specifically enriches chromatin loops bridged by a chosen protein (such as CTCF-mediated insulator loops or Pol II-mediated enhancer-promoter loops), yielding high-resolution contact maps of functionally defined interaction networks with much lower sequencing depth.",
    "topic": "3D Genomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-060",
    "question": "How does the DamID (DNA Adenine Methyltransferase Identification) technique map protein-DNA interactions in eukaryotic organisms without requiring antibodies or crosslinking?",
    "options": [
      "By treating chromosomes with radioactive iodine and measuring nuclear decay",
      "By fusing a protein of interest to bacterial Dam",
      "By injecting live bacteriophages that lyse target chromatin domains",
      "By sequencing mRNA molecules that physically collide with genomic DNA"
    ],
    "correct": 1,
    "explanation": "DamID avoids the biases and antibody requirements of ChIP. Because adenine methylation (G6mATC) is virtually absent in most eukaryotic genomes, expressing a protein of interest fused to bacterial Dam methylates adenines in the immediate neighborhood (~few kb) of binding sites. Genomic DNA is extracted, digested with DpnI (which cleaves only methylated GATC sites), ligated to adapters, amplified, and sequenced.",
    "topic": "Chromatin Profiling",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-061",
    "question": "What structural reorganization enables metabolite-sensing bacterial riboswitches to regulate downstream transcription elongation or translation initiation?",
    "options": [
      "Direct covalent phosphorylation of the ribose 2'-OH by the metabolite associated biological component",
      "Enzymatic splicing of the aptamer domain by an exogenous protein spliceosome catalytic macromolecular complex",
      "Instantaneous cleavage of the entire bacterial genomic chromosome by the metabolite associated biological component",
      "Ligand binding to the aptamer domain induces mutually exclusive conformational switching in the downstream expression platform"
    ],
    "correct": 3,
    "explanation": "Riboswitches consist of an aptamer domain and an expression platform. Ligand binding stabilizes a specific aptamer conformation, forcing the downstream expression platform to fold into one of two mutually exclusive secondary structures: either an intrinsic terminator hairpin (terminating transcription) vs an anti-terminator, or a stem-loop that sequesters the Shine-Dalgarno sequence (blocking translation initiation) vs an anti-sequestration fold.",
    "topic": "RNA Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-062",
    "question": "In single-molecule RNA Fluorescence In Situ Hybridization (smFISH), how is single-transcript detection sensitivity achieved in individual fixed cells?",
    "options": [
      "Exponentially amplifying whole transcriptomes using in situ isothermal PCR enzymes",
      "Tiling dozens of labeled oligonucleotide probes along each individual transcript",
      "Employing single ultra-high specific activity radioactive cobalt-60 tracer probes",
      "Synthesizing fluorescent metallic gold nanoparticles inside living cellular nuclei"
    ],
    "correct": 1,
    "explanation": "Introduced by Femke de Visser and Arjun Raj, modern smFISH achieves absolute single-molecule sensitivity without enzymatic amplification. By hybridizing a library of 20 to 48 short (~20 nt) fluorescently labeled synthetic DNA probes across a target mRNA transcript, multiple fluorophores (up to 48) co-localize on each individual mRNA molecule, creating a diffraction-limited optical spot that can be digitally counted.",
    "topic": "Molecular Imaging",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-063",
    "question": "In nucleocytoplasmic transport through the Nuclear Pore Complex (NPC), how does the Ran-GTP/Ran-GDP gradient drive the directional translocation and release of nuclear localization signal (NLS)-bearing cargo?",
    "options": [
      "Ran proteins act as mechanical pistons that physically push cargo through the central channel",
      "Cargo proteins are covalently phosphorylated in the cytoplasm and dephosphorylated in the nucleus",
      "Importin-α/β binds NLS cargo in the cytoplasm where Ran-GTP is low",
      "Ran proteins dissolve the nuclear envelope at designated pore gates"
    ],
    "correct": 2,
    "explanation": "The Ran gradient is maintained by chromatin-bound RanGEF (RCC1) in the nucleus (generating Ran-GTP) and cytoplasmic RanGAP (promoting GTP hydrolysis to Ran-GDP). Importin-β binds NLS-cargo in the cytoplasm (where Ran-GDP predominates). In the nucleus, high Ran-GTP binds directly to Importin-β, triggering a steric clash that releases the NLS-cargo into the nucleoplasm.",
    "topic": "Nuclear Transport",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-064",
    "question": "According to the canonical model of Nonsense-Mediated mRNA Decay (NMD) in mammalian cells, what spatial arrangement triggers premature termination codon (PTC) recognition during translation?",
    "options": [
      "A terminating ribosome halts at a stop codon located more than 50-55 nucleotides upstream of the 3'-most Exon Junction Complex",
      "A stop codon located within 5 nucleotides of the poly-A tail associated biological component associated biological component",
      "Absence of any introns in the genomic DNA sequence regulatory genetic element regulatory genetic element",
      "A stop codon located in the 5' untranslated region (5' UTR) associated biological component associated biological component"
    ],
    "correct": 0,
    "explanation": "During pre-mRNA splicing, Exon Junction Complexes (EJCs) are deposited ~20-24 nt upstream of exon-exon junctions. In the pioneer round of translation, translating ribosomes displace EJCs. If a premature termination codon (PTC) occurs >50-55 nt upstream of the final exon junction, downstream EJCs remain bound when the ribosome terminates. The stalled termination complex interacts with EJC-bound UPF factors, activating UPF1 kinase SMG1 and triggering rapid mRNA decay.",
    "topic": "RNA Surveillance",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-065",
    "question": "How do the mRNA surveillance pathways Non-stop Decay (NSD) and No-go Decay (NGD) resolve aberrant ribosome stalling during eukaryotic translation?",
    "options": [
      "They permanently freeze ribosomes onto mRNA to prevent all cellular translation",
      "NSD targets mRNAs lacking an in-frame stop codon where the ribosome stalls in the poly tail",
      "They translate aberrant mRNAs into antibiotic molecules that kill adjacent cells functional complex",
      "They convert stalled ribosomes into circular retrotransposon plasmids"
    ],
    "correct": 1,
    "explanation": "NSD and NGD rescue stalled ribosomes and destroy defective transcripts: In Non-stop Decay (NSD), ribosomes translate through the 3' UTR into the poly(A) tail (poly-lysine synthesis causes stalling); Pelota-Hbs1 and the Ski complex recruit the exosome to degrade the mRNA. In No-go Decay (NGD), ribosomes stall at RNA hairpins or lesions; endoribonuclease Cue2 cleaves near the stall, followed by ribosome splitting (Dom34/Hbs1/ABCE1) and 5' and 3' exoribonucleolytic clearance.",
    "topic": "RNA Quality Control",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-066",
    "question": "In precision genome engineering with CRISPR Base Editors, how was the engineered adenine base editor TadA-8e developed to overcome the kinetic limitations of earlier base editor generations?",
    "options": [
      "By fusing Cas9 to bacterial DNA polymerase I to replicate whole plasmids",
      "By replacing the Cas9 protein with synthetic peptide nucleic acids",
      "By directed evolution using Phage-Assisted Continuous Evolution",
      "By exposing deaminase enzymes to high-intensity microwave radiation"
    ],
    "correct": 2,
    "explanation": "Pioneered by David Liu's group, TadA-8e was evolved from bacterial tRNA adenosine deaminase via Phage-Assisted Continuous Evolution (PACE). TadA-8e harbors eight key amino acid mutations that stabilize the transition-state intermediate, increasing catalytic deamination rate on single-stranded DNA by over 1,000-fold compared to wild-type TadA and enabling rapid, high-efficiency A-to-G editing with broadened Cas compatibility.",
    "topic": "Genome Editing",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-067",
    "question": "What is the remarkable operational capability of CRISPR-Associated Transposases (CAST systems, such as Tn7-like elements paired with Cas12k or Cascade)?",
    "options": [
      "RNA-guided site-specific insertion of large DNA payloads without double-strand breaks",
      "Reversing chromosomal DNA replication fork direction during mammalian cell mitosis",
      "De novo translation of synthetic transfer RNAs from ribosomal protein matrix cores",
      "Instantaneous complete hydrolytic cleavage of intact bacteriophage capsid bodies"
    ],
    "correct": 0,
    "explanation": "CAST systems (found in cyanobacteria and Scytonema) couple CRISPR target recognition with Tn7-like transposase machinery (TnsA, TnsB, TnsC, TniQ). Cas12k or Cascade uses crRNA to bind a target genomic site; the complex recruits the transposase to catalyze cut-and-paste transposition of large genetic donor payloads (10-20+ kb) at a fixed distance from the target site without creating DSBs or requiring host repair factors.",
    "topic": "Genome Editing",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-068",
    "question": "What is the structural composition and protective mechanism of the Shelterin multi-protein complex at human chromosome ends?",
    "options": [
      "An RNA polymerase complex that continuously transcribes telomeric DNA into ribosomal RNA",
      "A lipid bilayer envelope that encloses the ends of chromosomes inside vacuoles functional complex in macromolecular assemblies",
      "A multi-enzyme complex that methylates histone H3 at lysine 27 across the entire chromosome",
      "A six-subunit complex that specifically binds double-stranded and single-stranded telomeric TTAGGG repeats"
    ],
    "correct": 3,
    "explanation": "Shelterin consists of six core proteins: TRF1 and TRF2 bind double-stranded telomeric 5'-TTAGGG-3' tracts; POT1 binds the single-stranded 3' G-overhang; and TIN2, TPP1, and RAP1 tether the components. Shelterin facilitates telomeric loop (t-loop) invasion, preventing telomeres from being recognized as double-strand breaks by blocking ATM (via TRF2) and ATR (via POT1) activation.",
    "topic": "Chromosome Biology",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-069",
    "question": "How do mammalian SWI/SNF (BAF / PBAF) ATP-dependent chromatin remodeling complexes regulate transcription factor accessibility across the genome?",
    "options": [
      "By utilizing energy from ATP hydrolysis via catalytic ATPase subunits to mechanically slide nucleosomes along DNA or completely eject histone octamers",
      "By chemically acetylating DNA phosphate backbones to loosen hydrogen bonds associated biological component associated biological component",
      "By cutting double-stranded DNA into 200-bp fragments to release histones associated biological component associated biological component",
      "By synthesizing poly-ubiquitin chains on nuclear envelope pore complexes associated biological component associated biological component in macromolecular assemblies"
    ],
    "correct": 0,
    "explanation": "The mammalian SWI/SNF (BAF/PBAF/ncBAF) complexes are multi-protein machines powered by the core ATPases SMARCA4 (BRG1) or SMARCA2 (BRM). Coupling ATP hydrolysis to directional DNA translocase activity, SWI/SNF pulls and loops DNA around the histone octamer, inducing nucleosome sliding, remodeling, or complete displacement, thereby exposing cis-regulatory elements to lineage-specific transcription factors.",
    "topic": "Chromatin Remodeling",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-070",
    "question": "In mammalian Base Excision Repair (BER) of single-strand DNA breaks, what is the enzymatic role of Poly(ADP-ribose) Polymerase 1 (PARP1)?",
    "options": [
      "It acts as a DNA endonuclease that cleaves the opposing intact DNA strand catalytic enzyme catalytic macromolecular complex",
      "It synthesizes long messenger RNA transcripts from broken DNA fragments associated biological component",
      "It methylates cytosine residues to permanently repress the damaged gene associated biological component",
      "It rapidly detects single-strand breaks via its zinc-finger domains and hydrolyzes NAD+ to synthesize extensive negative"
    ],
    "correct": 3,
    "explanation": "PARP1 is a premier sensor of DNA single-strand breaks (SSBs). Upon binding an SSB, PARP1's catalytic domain is allosterically activated, consuming NAD+ to synthesize negatively charged, branched poly(ADP-ribose) polymers (PARylation) on itself and nearby histones. This creates a dense electrostatic beacon that recruits the scaffold protein XRCC1, which coordinates DNA Polymerase β and DNA Ligase III to execute repair.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-071",
    "question": "What is the fundamental mechanistic difference between DNA Topoisomerase I and DNA Topoisomerase II in managing topological torsional strain during DNA replication and transcription?",
    "options": [
      "Topoisomerase I requires ATP and cleaves both strands; Topoisomerase II does not require ATP",
      "Topoisomerase I generates a transient single-strand break without requiring ATP",
      "Topoisomerase I synthesizes RNA primers; Topoisomerase II removes RNA primers",
      "Topoisomerase I operates only in mitochondria; Topoisomerase II operates only in chloroplasts"
    ],
    "correct": 1,
    "explanation": "Type I topoisomerases (e.g. human Topo I) form a covalent 3'-phosphotyrosyl bond to nick one DNA strand, allowing controlled rotation of the cleaved strand around the phosphodiester bond of the opposite intact strand without ATP, followed by religation. Type II topoisomerases (e.g. human Topo IIα/β) hydrolyze ATP to introduce a staggered 4-bp double-strand break (forming covalent 5'-phosphotyrosine linkages with both strands), pass a second intact DNA duplex through the gate, and religate.",
    "topic": "DNA Topology",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-072",
    "question": "How does Stimulated Emission Depletion (STED) microscopy bypass the classical diffraction barrier of optical microscopy to achieve sub-20 nm super-resolution imaging?",
    "options": [
      "By cooling the specimen to absolute zero using liquid helium",
      "By using high-energy gamma rays rather than visible optical photons",
      "By superimposing a doughnut-shaped red-shifted depletion laser beam over a focused excitation spot",
      "By physically stretching biological specimens with piezoelectric clamps molecular component functional complex"
    ],
    "correct": 2,
    "explanation": "Invented by Stefan Hell, STED overcomes the ~200 nm diffraction limit of light. A circular laser pulses to excite fluorophores at a diffraction-limited spot. Simultaneously, a doughnut-shaped STED beam (with zero intensity at the exact center) stimulates excited fluorophores at the periphery to emit non-destructively at the STED wavelength, forcing them to the ground state. Only fluorophores located in the sub-diffraction doughnut hole emit detectable spontaneous fluorescence, yielding resolution down to ~20 nm.",
    "topic": "Biophysical Techniques",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-073",
    "question": "Why is the Split-Ubiquitin Membrane Two-Hybrid System (MYTH) used to investigate protein-protein interactions of integral membrane proteins where traditional Yeast Two-Hybrid (Y2H) fails?",
    "options": [
      "Traditional Y2H requires radioactive labeling of hydrophobic proteins catalytic macromolecular complex catalytic macromolecular complex",
      "MYTH uses electron microscopy rather than yeast genetics analytical method analytical instrumentation technique analytical instrumentation technique",
      "Classical Y2H requires both interacting proteins to translocate into the yeast nucleus to activate transcription factor reporter cassettes",
      "Membrane proteins lack primary amine groups needed for classical Y2H catalytic macromolecular complex catalytic macromolecular complex"
    ],
    "correct": 2,
    "explanation": "Classical Gal4/LexA-based Y2H requires bait and prey fusions to translocate to the nucleus. Integral membrane proteins contain hydrophobic transmembrane domains that prevent nuclear import and cause misfolding/aggregation. The split-ubiquitin system (MYTH) detects interactions directly within the natural lipid bilayer membrane: interaction of membrane-bound bait and prey reconstitutes functional ubiquitin, releasing a chimeric transcription factor (e.g. PLV) via cytosolic deubiquitinating enzymes.",
    "topic": "Interactomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-074",
    "question": "What is the biochemical principle of proximity-dependent biotin identification (BioID) for mapping protein interactomes in living cells?",
    "options": [
      "A bait protein is fused to a mutant bacterial biotin ligase",
      "Purified bait proteins are crystallized with biotinylated detergent micelles",
      "Biotin is injected into the nucleus to chemically hydrolyze protein peptide bonds",
      "Cells are fixed with glutaraldehyde and incubated with radioactive biotin isotopes"
    ],
    "correct": 0,
    "explanation": "BioID utilizes an engineered mutant of E. coli biotin ligase (BirA* R118G) that has lost its affinity for its reactive intermediate, biotinoyl-5'-AMP (biotin-adenylate). Upon addition of exogenous biotin to live cells, BirA* continuously synthesizes and prematurely sheds biotinoyl-AMP. This short-lived reactive ester diffuses locally and covalently tags accessible lysine residues of proteins within ~10 nm, labeling transient and weak interaction partners in native physiological context.",
    "topic": "Interactomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-075",
    "question": "How does APEX2 proximity labeling achieve higher temporal resolution (1-minute labeling) compared to first-generation BioID (which requires 18-24 hours)?",
    "options": [
      "APEX2 uses ultraviolet lasers to photolyse proteins instantly",
      "APEX2 relies on radioactive iodine that decays within nanoseconds",
      "APEX2 is a bacterial restriction enzyme that digests protein backbones in seconds",
      "APEX2 is an engineered monomeric soybean ascorbate peroxidase that"
    ],
    "correct": 3,
    "explanation": "Unlike BioID, which depends on slow enzymatic turnover and slow release of biotin-AMP over 18-24 hours, APEX2 is an engineered ascorbate peroxidase. Adding biotin-phenol followed by a 1-minute exposure to 1 mM H2O2 triggers rapid enzymatic oxidation of biotin-phenol into short-lived biotin-phenoxyl radicals (half-life <1 millisecond). These radicals covalently attack electron-rich amino acid side chains (especially tyrosine) within ~20 nm before being quenched, capturing dynamic interactomes with 1-minute temporal precision.",
    "topic": "Interactomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-076",
    "question": "What molecular driving forces primarily promote Liquid-Liquid Phase Separation (LLPS) of RNA-binding proteins into membraneless nuclear and cytoplasmic condensates (e.g., stress granules and paraspeckles)?",
    "options": [
      "High-energy covalent ester linkages catalyzed by cytoplasmic acylases",
      "Weak multivalent interactions mediated by intrinsically disordered domains",
      "Strong centrifugal force generated by rapid cytoplasmic microfilaments",
      "Irreversible cross-beta amyloid polymerization forming rigid fibrils"
    ],
    "correct": 1,
    "explanation": "Biomolecular condensation via LLPS is driven by multivalency. Proteins enriched in low-complexity prion-like domains (such as FUS, TDP-43, hnRNPA1) utilize distributed, weak non-covalent interactions (pi-pi stacking, cation-pi interactions between Arg and Tyr/Phe, electrostatic charge patterning, and transient dipole contacts) to demix into dynamic, liquid-like droplet condensates.",
    "topic": "Cellular Biophysics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-077",
    "question": "What is the three-step enzymatic mechanism responsible for the co-transcriptional installation of the 5' 7-methylguanosine (m7G) cap on nascent eukaryotic pre-mRNAs?",
    "options": [
      "Reverse transcriptase synthesizes a complementary DNA cap on the RNA end",
      "Poly(A) polymerase attaches 200 guanosine residues to the 5' end functional complex",
      "DNA ligase IV seals an RNA hairpin loop onto the 5' terminus",
      "RNA 5'-triphosphatase removes the gamma-phosphate from the 5' triphosphate end"
    ],
    "correct": 3,
    "explanation": "Co-transcriptional capping occurs when the nascent transcript is 20-30 nucleotides long: (1) RNA triphosphatase cleaves the terminal gamma-phosphate of the 5'-triphosphate; (2) Guanylyltransferase transfers GMP from GTP, forming an unusual 5'-to-5' triphosphate bridge (GpppN); and (3) RNA (guanine-N7)-methyltransferase transfers a methyl group from S-adenosylmethionine (SAM) to the N7 position of the cap guanine (m7GpppN).",
    "topic": "RNA Processing",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-078",
    "question": "In eukaryotic pre-mRNA 3'-end processing, what conserved sequence motifs are recognized by the cleavage and polyadenylation machinery?",
    "options": [
      "A Shine-Dalgarno sequence upstream and an amber stop codon downstream",
      "A highly conserved upstream polyadenylation signal recognized by CPSF",
      "A TATA box upstream and an initiator Inr motif downstream",
      "A 24-nt siRNA binding site recognized by Argonaute 2 functional complex"
    ],
    "correct": 1,
    "explanation": "Pre-mRNA 3'-end formation requires recognition of a hexameric polyadenylation signal (AAUAAA) ~10-30 nt upstream of the cleavage site by Cleavage and Polyadenylation Specificity Factor (CPSF), and a downstream G/U-rich element by Cleavage Stimulation Factor (CstF). Endonucleases (e.g. CPSF-73) cleave the pre-mRNA at a CA dinucleotide, followed by template-independent addition of ~200-250 adenines by Poly(A) Polymerase (PAP).",
    "topic": "RNA Processing",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-079",
    "question": "How are specific microRNAs, lncRNAs, and circular RNAs selectively sorted into extracellular vesicles (exosomes) for intercellular communication?",
    "options": [
      "All cellular RNAs are packaged randomly in proportion to their total abundance",
      "Exosomes only contain DNA and completely exclude all RNA species",
      "Specific sequence motifs on target RNAs are recognized by specialized RNA-binding proteins",
      "RNA molecules are forced into exosomes by osmotic shock during cell division"
    ],
    "correct": 2,
    "explanation": "Exosomal RNA loading is not passive. Specific RNA-binding proteins recognize short sequence motifs on target RNAs (e.g. GGAG motifs recognized by sumoylated hnRNPA2B1; G-quadruplexes recognized by YBX1). Through interactions with the ESCRT machinery or lipid raft components (ceramide/sphingomyelinase pathways), these RBPs selectively partition target non-coding RNAs into intraluminal vesicles of MVBs that are released as exosomes.",
    "topic": "Intercellular Signaling",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-080",
    "question": "What defines the genomic phenomenon of 'Chromothripsis' discovered in cancer cytogenetics?",
    "options": [
      "Single-event catastrophic chromosome fragmentation and haphazard reassembly",
      "Gradual telomeric DNA erosion occurring over forty sequential cell divisions",
      "Reciprocal balanced translocation between two distinct human chromosomes",
      "Complete whole-genome autosome duplication generating stable tetraploid cells"
    ],
    "correct": 0,
    "explanation": "Discovered by Peter Campbell in 2011, chromothripsis is a massive, single-hit chromosomal catastrophe where a single chromosome (or chromosome arm) is pulverized into dozens or hundreds of segments—often occurring inside an isolated micronucleus. Aberrant error-prone DNA repair (NHEJ or replication-based MMBIR) stitches pieces together in random order and orientation, generating complex copy-number alterations and extrachromosomal DNA (ecDNA).",
    "topic": "Cancer Genomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-081",
    "question": "According to the asynchronous strand-displacement model of mammalian mitochondrial DNA (mtDNA) replication, how is the circular 16.6-kb genome replicated?",
    "options": [
      "Replication begins simultaneously at 50 different bidirectional origins",
      "Synthesis initiates at the heavy-strand origin by DNA Polymerase γ and Twinkle helicase",
      "Mitochondrial DNA is replicated exclusively via rolling-circle synthesis by RNA Polymerase II",
      "mtDNA does not replicate; new copies are imported from the nuclear genome"
    ],
    "correct": 1,
    "explanation": "In the classical strand-displacement model: Leading-strand replication initiates at OH in the displacement-loop (D-loop) by DNA Polymerase γ, Twinkle helicase, and mtSSB. As DNA Pol γ translocates, the parental heavy strand is displaced as single-stranded DNA. Only when leading synthesis traverses ~67% of the genome is the light-strand origin OL exposed as a stem-loop, priming lagging light-strand synthesis in the reverse direction.",
    "topic": "Organellar Genetics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-082",
    "question": "What is the specialized function of Translesion DNA Synthesis (TLS) polymerases (such as Pol η, Pol ι, Pol κ, and Rev1) during replication stress?",
    "options": [
      "They degrade damaged genomic DNA to eliminate corrupted cells associated biological component associated biological component",
      "They possess ultra-high-fidelity 3'-5' proofreading activity that repairs mismatch errors associated biological component associated biological component",
      "They possess open, flexible catalytic pockets that accommodate bulky, distorting DNA lesions that stall high-fidelity replicative polymerases",
      "They synthesize ribosomal RNA when the nucleolus is damaged associated biological component associated biological component"
    ],
    "correct": 2,
    "explanation": "Replicative DNA polymerases (Pol δ and Pol ε) stall at bulky DNA lesions because their tight, rigid active sites cannot accommodate distorted bases. TLS polymerases (Y-family: Pol η, Pol ι, Pol κ, Rev1) have spacious active sites devoid of 3'-to-5' proofreading exonuclease activity. Recruited by monoubiquitinated PCNA, they bypass lesions (e.g. Pol η accurately inserts two adenines opposite a thymine-thymine CPD), preventing replication fork collapse.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-083",
    "question": "In the repair of DNA Interstrand Crosslinks (ICLs) via the Fanconi Anemia (FA) pathway, what critical post-translational modification coordinates crosslink unhooking and homologous recombination?",
    "options": [
      "Site-specific monoubiquitination of the FANCD2-FANCI heterodimer by the multi-subunit FA core complex E3 ligase",
      "Proteolytic cleavage of telomerase reverse transcriptase molecular component functional complex associated biological component",
      "Phosphorylation of histone H1 by CDK1 associated biological component",
      "Acetylation of RNA Polymerase II CTD repeats catalytic enzyme catalytic macromolecular complex"
    ],
    "correct": 0,
    "explanation": "DNA interstrand crosslinks covalently lock both DNA strands, blocking replication and transcription. When converging replication forks stall at an ICL, the FA core E3 ubiquitin ligase complex monoubiquitinates the FANCD2 and FANCI proteins. Ubiquitinated FANCD2-FANCI clamps onto DNA and orchestrates downstream repair: recruiting SLX4/XPF-ERCC1 nucleases to perform dual incisions ('unhooking'), followed by translesion synthesis and homologous recombination.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-084",
    "question": "In genome-wide pooled CRISPR-Cas9 knockout screening, why are lentiviral sgRNA libraries transduced at a low Multiplicity of Infection (MOI ~0.3)?",
    "options": [
      "To reduce the financial cost of purchasing lentiviral envelope proteins catalytic macromolecular complex catalytic macromolecular complex",
      "To ensure that all target cells undergo complete viral lysis within 24 hours associated biological component associated biological component",
      "To prevent any Cas9 expression until the cells reach full confluence associated biological component functional complex associated biological component in macromolecular assemblies",
      "To ensure according to Poisson distribution that the vast majority of infected cells receive exactly one single functional sgRNA integration event per cell"
    ],
    "correct": 3,
    "explanation": "In pooled screening, phenotypic deconvolution relies on connecting a single gene disruption to a specific cellular phenotype (e.g. survival or lethality). Transducing cells at a low MOI (~0.3) ensures (via Poisson distribution) that ~70% of cells remain uninfected, ~22% receive exactly one viral integration, and <5% receive multiple guides, ensuring unambiguous one-to-one genotype-phenotype assignment.",
    "topic": "Functional Genomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-085",
    "question": "In ATAC-seq data analysis, what does a 'transcription factor footprint' represent within an open chromatin peak?",
    "options": [
      "Depletion of Tn5 transposon insertions caused by bound transcription factor",
      "Intense radioactive emission zone generated by modified histone octamers",
      "Chromatin clearing zone where DNA is completely digested to nucleotides",
      "Genomic locus where CpG dinucleotide cytosine methylation reaches saturation"
    ],
    "correct": 0,
    "explanation": "Hyperactive Tn5 transposase integrates sequencing adapters into sterically accessible open chromatin. However, when a transcription factor (e.g. CTCF, NF-κB, or SOX2) is bound tightly to its specific recognition motif, it sterically blocks Tn5 access. This leaves an unprotected footprint—a narrow cleft of reduced transposition frequency surrounded by high transposition rates—mapping TF binding in vivo at base-pair resolution.",
    "topic": "Functional Genomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-086",
    "question": "What is the biological foundation of the 'Epigenetic Clock' (e.g., Horvath and Hannum clocks) used to calculate biological age and mortality risk?",
    "options": [
      "The overall length of mitochondrial circular DNA associated biological component",
      "The total concentration of cellular adenosine triphosphate (ATP) molecular component functional complex in macromolecular assemblies",
      "The number of somatic chromosomal translocations in blood cells associated biological component",
      "Penalized regression machine learning models calibrated on the fractional DNA methylation levels of specific"
    ],
    "correct": 3,
    "explanation": "Developed by Steve Horvath, Gregory Hannum, and colleagues, epigenetic clocks measure biological aging via DNA methylation profiles. Across human life, hundreds of specific CpG sites undergo predictable, stereotypic drift in methylation levels (e.g., hypermethylation of Polycomb-targeted developmental promoters and hypomethylation of heterochromatic repeats). Elastic-net algorithms correlate these fractional 5mC values with chronological and biological age.",
    "topic": "Epigenetics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-087",
    "question": "In human female cells, approximately 15-20% of X-linked genes escape X-Chromosome Inactivation (XCI). What molecular features characterize these 'escapee' genes on the inactive X chromosome (Xi)?",
    "options": [
      "They are completely deleted from the inactive X chromosome during gastrulation",
      "Their promoters lack hypermethylation",
      "They are transcribed exclusively by bacterial RNA polymerases",
      "They are permanently translated inside the nucleolus rather than the cytoplasm"
    ],
    "correct": 1,
    "explanation": "While most genes on the inactive X chromosome (Xi) are silenced by Xist coating, repressive histone marks (H3K27me3, H2AK119ub1), and promoter CpG methylation, ~15% of human X-linked genes (many clustered in pseudoautosomal regions PAR1/2) escape silencing. Escape genes loop out of the compacted Xi heterochromatin territory, retain unmethylated promoters, and display active marks (H3K4me3, CTCF, Pol II).",
    "topic": "Epigenetics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-088",
    "question": "What is the principal technical challenge in single-cell whole-genome DNA sequencing (scDNA-seq) when attempting to detect somatic single-nucleotide variants (SNVs)?",
    "options": [
      "Genomic DNA spontaneously precipitates into insoluble glass crystals",
      "DNA molecules are physically too large for droplet microfluidic nozzles",
      "Whole-genome amplification causes allelic dropout and copy errors",
      "Fluorescent dideoxy terminators cannot penetrate single-cell membranes"
    ],
    "correct": 2,
    "explanation": "A single diploid mammalian cell contains only ~6.6 pg of genomic DNA (two copies per locus). High-throughput sequencing requires nanogram-to-microgram inputs. Whole-genome amplification methods (MDA with phi29, MALBAC, or DOP-PCR) inevitably introduce stochastic amplification bias: one allele may fail to amplify (allelic dropout, ADO), regions with extreme GC content may drop out, and early polymerase fidelity errors produce false-positive SNV calls.",
    "topic": "Single-Cell Genomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-089",
    "question": "What distinct functional roles do the cytoplasmic N6-methyladenosine (m6A) 'reader' proteins YTHDF1 and YTHDF2 perform upon binding m6A-modified mRNAs?",
    "options": [
      "YTHDF1 splices nuclear introns; YTHDF2 exports tRNAs to cytoplasm",
      "YTHDF1 synthesizes poly-A tails; YTHDF2 cleaves the 5' guanosine cap",
      "YTHDF1 promotes translation; YTHDF2 triggers mRNA degradation",
      "YTHDF1 binds ribosomal RNA; YTHDF2 phosphorylates initiation factors"
    ],
    "correct": 2,
    "explanation": "The YTH-domain family of proteins specifically recognizes N6-methyladenosine. In the classic model: YTHDF1 promotes translation by directly interacting with translation initiation factors (eIF3) to facilitate ribosome loading onto m6A-methylated transcripts; conversely, YTHDF2 directly recruits the CCR4-NOT deadenylase complex and HRSP12/RNase P/MRP, accelerating transcript degradation.",
    "topic": "Epitranscriptomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-090",
    "question": "What are Enhancer RNAs (eRNAs), and what role do they play in transcriptional activation?",
    "options": [
      "Short non-coding RNAs at enhancers that facilitate promoter looping",
      "Circular RNAs in mitochondria translated into metabolic enzymes",
      "Small interfering RNAs that degrade histone acetyltransferases",
      "Ribosomal RNA precursor fragments processed inside the nucleolus"
    ],
    "correct": 0,
    "explanation": "Discovered by Michael Rosenfeld and colleagues, active enhancers are bound by RNA Pol II and co-transcriptionally generate bidirectional, uncapped, non-polyadenylated non-coding RNAs called enhancer RNAs (eRNAs). Rather than merely being transcriptional noise, functional eRNAs physically interact with cohesin, Mediator, and NELF, facilitating and stabilizing three-dimensional enhancer-promoter chromatin loops to drive target gene transcription.",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-091",
    "question": "How do histone variants H3.3 and CENP-A (Centromeric Protein A) differ functionally from canonical replication-dependent histone H3.1/H3.2?",
    "options": [
      "H3.3 is localized in the cytoplasm; CENP-A is found in mitochondria",
      "H3.3 is expressed only in bacteria; CENP-A is found only in plasmids",
      "H3.3 lacks basic amino acids; CENP-A is composed of acidic residues",
      "H3.3 is deposited replication-independently; CENP-A marks centromeres"
    ],
    "correct": 3,
    "explanation": "Canonical H3.1 and H3.2 are expressed during S-phase and deposited into newly replicated chromatin by the histone chaperone CAF-1. In contrast, histone variant H3.3 differs by 4-5 amino acids and is deposited throughout the cell cycle by HIRA (at transcribed gene bodies/promoters) and ATRX/DAXX (at telomeres and pericentric heterochromatin). CENP-A replaces H3 specifically at centromeric alpha-satellite arrays, serving as the epigenetic foundation for inner kinetochore assembly.",
    "topic": "Chromatin Biology",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-092",
    "question": "In eukaryotic Nucleotide Excision Repair (NER), how do the two damage recognition sub-pathways—Global Genome NER (GG-NER) and Transcription-Coupled NER (TC-NER)—initiate repair of bulky helix-distorting DNA lesions?",
    "options": [
      "GG-NER repairs mitochondrial DNA; TC-NER repairs nuclear plasmids",
      "GG-NER scans the whole genome; TC-NER senses stalled RNA Polymerase II",
      "GG-NER uses DNA glycosylases; TC-NER uses reverse transcriptases",
      "GG-NER operates only in mitosis; TC-NER operates only in interphase"
    ],
    "correct": 1,
    "explanation": "NER repairs bulky adducts (e.g., UV-induced 6-4 photoproducts, benzo[a]pyrene-DNA adducts). GG-NER surveys the entire genome via XPC-RAD23B and DDB1-DDB2; TC-NER rapidly targets lesions in actively transcribed genes where stalled RNA Pol II acts as a high-affinity sensor, recruiting CSB and CSA. Both branches converge on recruitment of core repair factor TFIIH (whose XPB and XPD helicases unwind DNA), followed by dual incisions: XPF-ERCC1 cutting 5' and XPG cutting 3' to excise a ~24-32 nt damage-containing oligo.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-093",
    "question": "What is the primary enzymatic mechanism by which DNA glycosylases initiate Base Excision Repair (BER) of chemically damaged or oxidized bases?",
    "options": [
      "Hydrolyzes the ester bond of the 5' terminal phosphate group",
      "Cleaves the 3'-5' phosphodiester bond of the DNA backbone",
      "Disrupts hydrogen bonds between complementary base pairs",
      "Cleaves the N-glycosidic bond linking base to deoxyribose"
    ],
    "correct": 3,
    "explanation": "Base excision repair begins with lesion-specific DNA glycosylases (such as Uracil-DNA Glycosylase / UNG, 8-oxoguanine glycosylase / OGG1). The enzyme scans the minor groove, flips the damaged nucleotide out of the base stack into its catalytic pocket, and hydrolyzes the N-glycosidic bond connecting the aberrant base to the C1' of the 2'-deoxyribose sugar. This generates an AP site, which is subsequently processed by AP endonuclease 1 (APE1).",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-094",
    "question": "During Okazaki fragment processing and long-patch base excision repair, what structure-specific role is executed by Flap Endonuclease 1 (FEN1)?",
    "options": [
      "Synthesizes new ribonucleotide primers along the lagging strand",
      "Cleaves displaced single-stranded 5' flaps during Okazaki processing",
      "Ligates adjacent phosphodiester nicks using NAD+ in eukaryotes",
      "Unwinds parental double-stranded DNA ahead of lagging forks"
    ],
    "correct": 1,
    "explanation": "During lagging-strand replication, Pol δ extends an Okazaki fragment and invades the downstream fragment, displacing the RNA primer and initial DNA as a 5' single-stranded flap. FEN1 recognizes the branched structure and tracks along the single-stranded flap to the junction, endonucleolytically cleaving the flap precisely at the phosphodiester backbone to leave a sealed nick ready for DNA Ligase I.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-095",
    "question": "What is the molecular catalytic mechanism of human Telomerase Reverse Transcriptase (TERT) in maintaining telomere length?",
    "options": [
      "Cleaves chromosomal ends to generate single-stranded 3' sticky tails",
      "Ligates cytoplasmic circular plasmids onto terminal chromosome ends",
      "Iteratively reverse-transcribes repeats using an integral RNA template",
      "Synthesizes RNA primers for lagging-strand Okazaki fragment synthesis"
    ],
    "correct": 2,
    "explanation": "Human telomerase is a specialized ribonucleoprotein reverse transcriptase. Its catalytic protein subunit (hTERT) utilizes a short 11-nt sequence within its internal non-coding RNA component (hTR/TERC) as a template. By aligning and reverse-transcribing its template, telomerase iteratively extends the single-stranded 3' G-rich overhang of telomeres with 5'-TTAGGG-3' repeats, solving the end-replication problem.",
    "topic": "Chromosome Biology",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-096",
    "question": "What are the precise two consecutive transesterification reactions that catalyze pre-mRNA splicing inside the activated spliceosome?",
    "options": [
      "2'-OH of branch adenosine attacks 5' splice site; 5' exon attacks 3' site",
      "3'-OH of 5' exon attacks branch site; 2'-OH of 3' exon attacks 5' site",
      "ATP hydrolysis opens the splice site; DNA ligase seals the two exons",
      "5'-phosphate attacks the branch site; 3'-phosphate ligates the exons"
    ],
    "correct": 0,
    "explanation": "Pre-mRNA splicing is catalyzed by two sequential SN2 in-line transesterification steps within the spliceosome catalytic core: (1) Branch point 2'-OH nucleophilic attack on the 5' splice junction phosphate, forming a 2'-5' phosphodiester bond that circularizes the intron into a lariat structure while liberating the 5' exon; (2) The newly freed 5' exon 3'-OH attacks the 3' splice junction phosphate, ligating the exons and releasing the intron lariat.",
    "topic": "RNA Splicing",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-097",
    "question": "What defines the U12-dependent (minor) spliceosome, and how does it differ from the major U2-dependent spliceosome?",
    "options": [
      "Operates exclusively within mitochondria using bacterial core enzymes",
      "Processes rare introns with distinct non-canonical terminal dinucleotides",
      "Degrades transfer RNAs during amino acid and nutrient starvation",
      "Functions without utilizing any small nuclear ribonucleoprotein particles"
    ],
    "correct": 1,
    "explanation": "The minor (U12-dependent) spliceosome excises a rare class of non-canonical introns (<0.5% of human genes, often in critical signaling/DNA repair genes). Instead of U1, U2, U4, and U6, the minor spliceosome employs U11 (analogous to U1), U12 (analogous to U2), U4atac, and U6atac, along with the shared U5 snRNA. U12 introns are defined by strict 5' splice site (AUAUCCUU) and branch point (UCCUUAACUUGAC) consensus motifs.",
    "topic": "RNA Splicing",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-098",
    "question": "How is targeted epigenome editing performed to achieve stable, inheritable silencing of a target promoter without altering the primary DNA sequence?",
    "options": [
      "Naked radioactive isotopes induce targeted point mutations in DNA",
      "Bacterial restriction enzymes degrade promoter chromatin regions",
      "dCas9 fused to DNMT3A/DNMT3L installs targeted de novo CpG methylation",
      "Cre recombinase replaces target promoters with synthetic retroviral DNA"
    ],
    "correct": 2,
    "explanation": "Targeted epigenetic silencing (e.g. CRISPRoff) fuses dCas9 to chromatin-modifying enzymes: DNMT3A/DNMT3L (catalyzing de novo cytosine methylation at CpG islands) alongside the KRAB repressor domain (recruiting KAP1/SETDB1 for H3K9me3). This establishes a dense, stable repressive heterochromatin state that represses transcription and is faithfully maintained through DNA replication by endogenous maintenance methyltransferase DNMT1.",
    "topic": "Epigenome Editing",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-099",
    "question": "In strand-specific RNA sequencing using the dUTP second-strand synthesis method (Levin et al., 2010), how is the original transcriptional strandedness of the RNA molecule preserved?",
    "options": [
      "dUTP incorporation allows selective enzymatic degradation of second strand",
      "Strand-specific primers label first-strand cDNA with radioactive tags",
      "Physical laser microdissection separates sense from antisense strands",
      "Biotinylated dNTPs precipitate double-stranded cDNAs on magnetic beads"
    ],
    "correct": 0,
    "explanation": "Standard RNA-seq loses information regarding which genomic DNA strand gave rise to the RNA transcript, obscuring antisense transcription. In the dUTP method: first-strand cDNA is synthesized normally with dNTPs; second-strand synthesis replaces dTTP with dUTP. Following adapter ligation, treatment with Uracil-DNA Glycosylase (UDG) and apurinic endonuclease degrades the dUTP-marked second strand, allowing only the original first strand to template PCR, preserving 100% strandedness.",
    "topic": "Transcriptomics",
    "difficulty": "Easy"
  },
  {
    "id": "AMB-100",
    "question": "What is the primary operational methodology and analytical power of Native Elongating Transcript Sequencing (NET-seq)?",
    "options": [
      "Measures total cellular polyadenylated messenger RNA expression",
      "Visualizes RNA Polymerase II movements using fluorescence microscopy",
      "Synthesizes double-stranded cDNA libraries on glass microarrays",
      "Sequences nascent RNA 3' ends to map transcribing Pol II at base resolution"
    ],
    "correct": 3,
    "explanation": "Developed by L.S. Churchman and Jonathan Weissman, NET-seq captures nascent transcription in vivo without in vitro nuclear run-on incubation. Flag- or antibody-tagged RNA Pol II is rapidly immunoprecipitated under high-salt conditions to preserve the nascent RNA:DNA hybrid within the active site. Sequencing the 3' terminus of nascent RNA reveals the exact genomic position of the polymerase catalytic center at single-base-pair resolution, capturing transcription pausing and backtracking in native chromatin.",
    "topic": "Transcriptomics",
    "difficulty": "Easy"
  }
]
};
