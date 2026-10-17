/**
 * ==============================================================================
 * BioBuddy - GATE XL & CSIR-UGC NET Life Sciences Exam Data & Syllabi
 * File: js/exam-data.js
 * 
 * Contains:
 * 1. Verified GATE XL Syllabus, Sections & Subject Codes (XL-P, XL-Q, XL-R, XL-S, XL-T, XL-U, GA)
 * 2. Verified CSIR-UGC NET Life Sciences 13-Unit Syllabus & Part A/B/C Structure
 * 3. Official Marking Schemes, Negative Marking Rules & Pattern Configurations
 * 4. Official Documentation, Information Bulletins & Source References
 * 
 * Compatible with Node.js CommonJS and browser window global.
 * ==============================================================================
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BioBuddyExamData = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // ============================================================================
  // 1. GATE XL (LIFE SCIENCES) SPECIFICATION
  // ============================================================================
  const GATE_XL_SPEC = {
    examId: 'gate-xl',
    code: 'XL',
    name: 'GATE Life Sciences (XL)',
    conductingBody: 'Indian Institutes of Technology (IITs) & IISc Bangalore',
    officialPortal: 'https://gate2026.iitg.ac.in/',
    syllabusUrl: 'https://gate2026.iitg.ac.in/exam-papers-and-syllabus.html',
    patternUrl: 'https://gate2026.iitg.ac.in/question-paper-pattern.html',
    downloadUrl: 'https://gate2026.iitg.ac.in/download.html',
    syllabusPdf: '/assets/syllabus/gate-xl-2026-combined.pdf',
    syllabusSectionPdfs: {
      'GA': '/assets/syllabus/gate-general-aptitude.pdf',
      'XL-P': '/assets/syllabus/gate-xl-p-chemistry.pdf',
      'XL-Q': '/assets/syllabus/gate-xl-q-biochemistry.pdf',
      'XL-R': '/assets/syllabus/gate-xl-r-botany.pdf',
      'XL-S': '/assets/syllabus/gate-xl-s-microbiology.pdf',
      'XL-T': '/assets/syllabus/gate-xl-t-zoology.pdf',
      'XL-U': '/assets/syllabus/gate-xl-u-food-tech.pdf'
    },
    durationMinutes: 180,
    totalMarks: 100,
    totalQuestions: 65,
    calculatorPermitted: true,
    calculatorType: 'Scientific Virtual Calculator (GATE Standard)',

    // Structure & Sections
    structure: {
      compulsory: [
        {
          code: 'GA',
          name: 'General Aptitude',
          label: 'General Aptitude (Compulsory)',
          questionsCount: 10,
          marks: 15,
          breakdown: '5 Qs × 1 mark + 5 Qs × 2 marks',
          description: 'Verbal, Quantitative, Analytical and Spatial Aptitude.'
        },
        {
          code: 'XL-P',
          name: 'Chemistry',
          label: 'Section P: Chemistry (Compulsory)',
          questionsCount: 15,
          marks: 25,
          breakdown: '5 Qs × 1 mark + 10 Qs × 2 marks',
          description: 'Physical, Inorganic, and Organic Chemistry relevant to biological sciences.'
        }
      ],
      optionalSectionsRequired: 2,
      optionalSectionsAvailable: [
        {
          code: 'XL-Q',
          name: 'Biochemistry',
          label: 'XL-Q · Biochemistry',
          questionsCount: 20,
          marks: 30,
          breakdown: '10 Qs × 1 mark + 10 Qs × 2 marks',
          description: 'Biomolecules, Enzyme kinetics, Bioenergetics, Metabolism, Membranes, Signal transduction, Molecular biology.'
        },
        {
          code: 'XL-R',
          name: 'Botany',
          label: 'XL-R · Botany',
          questionsCount: 20,
          marks: 30,
          breakdown: '10 Qs × 1 mark + 10 Qs × 2 marks',
          description: 'Plant systematics, Anatomy & development, Physiology, Genetics, Breeding & biotechnology, Plant pathology, Ecology.'
        },
        {
          code: 'XL-S',
          name: 'Microbiology',
          label: 'XL-S · Microbiology',
          questionsCount: 20,
          marks: 30,
          breakdown: '10 Qs × 1 mark + 10 Qs × 2 marks',
          description: 'Microbial diversity, Physiology, Genetics, Immunology, Virology, Host-pathogen interactions, Applied microbiology.'
        },
        {
          code: 'XL-T',
          name: 'Zoology',
          label: 'XL-T · Zoology',
          questionsCount: 20,
          marks: 30,
          breakdown: '10 Qs × 1 mark + 10 Qs × 2 marks',
          description: 'Animal diversity, Anatomy, Physiology, Cell biology, Developmental biology, Genetics, Evolution, Parasitology.'
        },
        {
          code: 'XL-U',
          name: 'Food Technology',
          label: 'XL-U · Food Technology',
          questionsCount: 20,
          marks: 30,
          breakdown: '10 Qs × 1 mark + 10 Qs × 2 marks',
          description: 'Food chemistry, Microbiology of food, Food preservation & processing, Fermentation technology, Food packaging & safety.'
        }
      ]
    },

    // Marking Rules
    markingScheme: {
      mcq: {
        oneMark: { correct: 1, incorrect: -0.33, unattempted: 0 },
        twoMark: { correct: 2, incorrect: -0.66, unattempted: 0 }
      },
      msq: {
        oneMark: { correct: 1, incorrect: 0, unattempted: 0, partialMarks: false },
        twoMark: { correct: 2, incorrect: 0, unattempted: 0, partialMarks: false }
      },
      nat: {
        oneMark: { correct: 1, incorrect: 0, unattempted: 0 },
        twoMark: { correct: 2, incorrect: 0, unattempted: 0 }
      }
    },

    // Verified Syllabus Topics Mapping
    syllabus: {
      'GA': [
        'Verbal Ability & Grammar',
        'Numerical Computation & Data Interpretation',
        'Analytical Reasoning & Deductive Logic',
        'Spatial Aptitude & Pattern Assembly'
      ],
      'XL-P': [
        'Atomic Structure & Periodicity',
        'Chemical Bonding & Molecular Structure',
        'Chemical Equilibria & Acid-Base Buffer Systems',
        'Electrochemistry & Nernst Equation',
        'Reaction Kinetics & Rate Laws',
        'Chemical Thermodynamics & Gibbs Energy',
        'Structure-Reactivity Correlations & Reaction Mechanisms',
        'Organic Synthesis & Bio-Organic Compounds'
      ],
      'XL-Q': [
        'Biomolecules & Protein Architecture',
        'Enzyme Kinetics, Mechanisms & Inhibition (Michaelis-Menten, Lineweaver-Burk)',
        'Bioenergetics, Glycolysis, TCA Cycle & Oxidative Phosphorylation',
        'Lipid, Amino Acid & Nucleotide Metabolism',
        'Biological Membranes, Transport & Ion Channels',
        'Signal Transduction Pathways (GPCR, RTK, Second Messengers)',
        'Molecular Biology (Replication, Transcription, Translation, Repair)',
        'Biochemical & Biophysical Analytical Techniques (Chromatography, PAGE, Spectroscopy)'
      ],
      'XL-R': [
        'Plant Systematics, Taxonomy & Phylogeny',
        'Plant Anatomy, Morphogenesis & Embryology',
        'Plant Physiology, Photosynthesis (C3/C4/CAM) & Nitrogen Metabolism',
        'Phytohormones & Photoperiodic Flowering Mechanisms',
        'Plant Genetics, Molecular Breeding & QTL Mapping',
        'Plant Biotechnology & Genetic Transformation (Agrobacterium T-DNA)',
        'Plant Pathology & Host Defense Mechanisms',
        'Plant Ecology & Environmental Adaptations'
      ],
      'XL-S': [
        'Microbial Taxonomy, Phylogeny & 16S rRNA Diversity',
        'Microbial Nutrition, Growth Kinetics & Chemostat Dynamics',
        'Control of Microorganisms (Sterilization, Disinfection, Antibiotics)',
        'Microbial Genetics, Plasmids, Conjugation, Transformation & Transduction',
        'Bacterial & Viral Pathogenesis, Toxins & Virulence Factors',
        'Host-Pathogen Interactions & Innate/Adaptive Immunology',
        'Bacteriophages & Viral Replication Cycles (Lytic vs Lysogenic)',
        'Applied & Industrial Microbiology (Fermentation, Bioremediation)'
      ],
      'XL-T': [
        'Animal Diversity, Invertebrate & Vertebrate Systematics',
        'Comparative Animal Anatomy & Organ System Physiology',
        'Circulatory, Respiratory, Excretory & Nervous Systems',
        'Cell Biology & Developmental Embryology (Gastrulation, Organogenesis)',
        'Endocrinology, Hormone Action & Homeostasis',
        'Genetics, Cytogenetics & Evolutionary Mechanisms',
        'Parasitology, Vector Biology & Medical Zoology',
        'Animal Behavior, Ecology & Wildlife Conservation'
      ],
      'XL-U': [
        'Food Chemistry & Macronutrient Functional Properties',
        'Food Microbiology, Spoilage Organisms & Pathogens',
        'Thermal Processing, Pasteurization & Canning (D, z, F values)',
        'Refrigeration, Freezing, Dehydration & Non-Thermal Processing',
        'Fermented Foods & Food Biotechnology',
        'Food Engineering, Rheology, Heat & Mass Transfer',
        'Food Packaging Materials & Shelf-Life Assessment',
        'Food Safety Standards, HACCP, FSSAI & Quality Assurance'
      ]
    }
  };

  // ============================================================================
  // 2. CSIR-UGC NET (LIFE SCIENCES) SPECIFICATION
  // ============================================================================
  const CSIR_NET_SPEC = {
    examId: 'csir-net',
    code: 'CSIR_LS',
    name: 'CSIR-UGC NET (Life Sciences)',
    conductingBody: 'National Testing Agency (NTA) on behalf of CSIR & UGC',
    officialPortal: 'https://csirnet.nta.nic.in/',
    csirHrdgPortal: 'https://www.csirhrdg.res.in/',
    bulletinUrl: 'https://csirnet.nta.nic.in/information-bulletin/',
    syllabusUrl: 'https://www.csirhrdg.res.in/Home/Index/1/Default/3485/78',
    operativeSyllabusPdf: '/assets/syllabus/csir-net-life-sciences-operative.pdf',
    proposedRevisedSyllabusPdf: '/assets/syllabus/csir-net-life-sciences-proposed-revised.pdf',
    mergedRevisedPdf: '/assets/syllabus/csir-dbt-merged-revised.pdf',
    durationMinutes: 180,
    totalMarks: 200,
    totalQuestionsInPaper: 145,
    maxQuestionsToAttempt: 75,
    calculatorPermitted: false, // Strictly not permitted under official NTA/CSIR rules

    // Three-Part Examination Architecture
    parts: [
      {
        partId: 'Part A',
        name: 'Part A — General Science, Quantitative Reasoning & Analysis',
        totalQuestions: 20,
        maxAttempt: 15,
        marksPerQuestion: 2,
        negativeMarkPerQuestion: 0.5,
        maxMarks: 30,
        negativeRatio: '25% (0.5 mark deduction per wrong answer)',
        description: 'General Science, quantitative reasoning, mathematical analysis, and research aptitude common to all subjects.'
      },
      {
        partId: 'Part B',
        name: 'Part B — Core Life Sciences Conceptual Questions',
        totalQuestions: 50,
        maxAttempt: 35,
        marksPerQuestion: 2,
        negativeMarkPerQuestion: 0.5,
        maxMarks: 70,
        negativeRatio: '25% (0.5 mark deduction per wrong answer)',
        description: 'Conventional multiple-choice questions covering core syllabus concepts and factual scientific understanding across all 13 units.'
      },
      {
        partId: 'Part C',
        name: 'Part C — Higher-Order Scientific Analysis & Problem Solving',
        totalQuestions: 75,
        maxAttempt: 25,
        marksPerQuestion: 4,
        negativeMarkPerQuestion: 1.0,
        maxMarks: 100,
        negativeRatio: '25% (1.0 mark deduction per wrong answer)',
        description: 'Analytical, multi-concept problems, experimental design, data interpretation, genetic pedigree analysis, and scientific deduction.'
      }
    ],

    // 13 Official Life Sciences Units
    units: [
      {
        id: 'unit-1',
        number: 1,
        code: 'Unit 1',
        title: 'Molecules and their Interaction Relevant to Biology',
        shortTitle: 'Biochemistry & Biophysics',
        topics: [
          'Structure of atoms, molecules and chemical bonds',
          'Composition, structure and function of biomolecules (proteins, carbohydrates, lipids, nucleic acids)',
          'Stabilizing interactions (van der Waals, electrostatic, hydrogen bonding, hydrophobic interactions)',
          'Principles of biophysical chemistry (pH, buffer, reaction kinetics, thermodynamics, colligative properties)',
          'Bioenergetics, glycolysis, oxidative phosphorylation, coupled reactions',
          'Enzyme kinetics, mechanisms of enzyme catalysis, Michaelis-Menten dynamics, inhibition',
          'Conformation of proteins (Ramachandran plot, secondary, tertiary and quaternary structure)',
          'Conformation of nucleic acids (A-, B-, Z-DNA, t-RNA, micro-RNA)'
        ]
      },
      {
        id: 'unit-2',
        number: 2,
        code: 'Unit 2',
        title: 'Cellular Organization',
        shortTitle: 'Cell Biology',
        topics: [
          'Membrane structure and function (lipid bilayer, lipid rafts, membrane pumps, channels and transporters)',
          'Structural organization and function of intracellular organelles (nucleus, mitochondria, ER, Golgi, lysosomes, peroxisomes)',
          'Organization of genes and chromosomes (operon, interrupted genes, chromatin, transposons)',
          'Cell division and cell cycle (mitosis, meiosis, cell cycle regulation, cyclins, CDKs, checkpoints)',
          'Microbial physiology (growth kinetics, bacterial cell wall, sporulation, stress response)'
        ]
      },
      {
        id: 'unit-3',
        number: 3,
        code: 'Unit 3',
        title: 'Fundamental Processes',
        shortTitle: 'Molecular Biology',
        topics: [
          'DNA replication, repair and recombination (origins, replication forks, proofreading, excision repair, HR and NHEJ)',
          'RNA synthesis and processing (promoters, transcription factors, RNA polymerases, splicing, polyadenylation, RNA editing)',
          'Protein synthesis and processing (ribosome assembly, genetic code, translation initiation, elongation, termination, chaperones)',
          'Control of gene expression at transcription and translation levels (phage lambda, lac and trp operons, chromatin remodeling)'
        ]
      },
      {
        id: 'unit-4',
        number: 4,
        code: 'Unit 4',
        title: 'Cell Communication and Cell Signaling',
        shortTitle: 'Cell Signaling & Immunology',
        topics: [
          'Host-parasite interaction (bacterial, viral and protozoan pathogen entry and virulence)',
          'Cell signaling (GPCR, receptor tyrosine kinases, MAP kinase cascade, JAK-STAT, Hedgehog, Wnt, Notch)',
          'Cellular communication (extracellular matrix, integrins, cadherins, gap junctions, tight junctions)',
          'Innate and adaptive immunity (antigen processing and presentation, MHC I and II, B and T cell maturation, antibodies, complement system, hypersensitivity)'
        ]
      },
      {
        id: 'unit-5',
        number: 5,
        code: 'Unit 5',
        title: 'Developmental Biology',
        shortTitle: 'Development & Morphogenesis',
        topics: [
          'Basic concepts of development (potency, commitment, specification, induction, competence, morphogen gradients)',
          'Gametogenesis, fertilization and early development (cleavage patterns, blastula, gastrulation, embryonic axis formation in Drosophila, Amphibians, Mammals)',
          'Morphogenesis and organogenesis (limb development in vertebrates, vulval induction in C. elegans)',
          'Programmed cell death (apoptosis pathways, caspases, autophagy)'
        ]
      },
      {
        id: 'unit-6',
        number: 6,
        code: 'Unit 6',
        title: 'System Physiology – Plant',
        shortTitle: 'Plant Physiology',
        topics: [
          'Photosynthesis (light harvesting complexes, Z-scheme, Calvin cycle, C4 and CAM pathways, photorespiration)',
          'Respiration and photorespiration (glycolysis, TCA, pentose phosphate pathway, alternative oxidase)',
          'Nitrogen metabolism (nitrate reduction, nitrogenase, ammonia assimilation)',
          'Plant hormones (auxin, cytokinin, gibberellin, ABA, ethylene, brassinosteroids biosynthesis and signaling)',
          'Sensory photobiology (phytochromes, cryptochromes, phototropins, photoperiodism, vernalization)',
          'Solute transport and photoassimilate translocation (xylem and phloem transport, stomatal movements)'
        ]
      },
      {
        id: 'unit-7',
        number: 7,
        code: 'Unit 7',
        title: 'System Physiology – Animal',
        shortTitle: 'Animal Physiology',
        topics: [
          'Blood and circulation (blood groups, hemostasis, cardiac cycle, ECG, blood pressure regulation)',
          'Cardiovascular and respiratory system (gas exchange, hemoglobin-oxygen dissociation, transport of CO2, regulation of respiration)',
          'Excretory system (nephron architecture, urine formation, glomerular filtration, countercurrent multiplier, acid-base balance)',
          'Nervous system (action potential, synaptic transmission, neurotransmitters, sensory and motor pathways)',
          'Endocrinology and reproduction (pituitary hormones, thyroid, adrenal, pancreatic islets, male and female reproductive cycles)'
        ]
      },
      {
        id: 'unit-8',
        number: 8,
        code: 'Unit 8',
        title: 'Inheritance Biology',
        shortTitle: 'Genetics & Genomics',
        topics: [
          'Mendelian principles (dominance, segregation, independent assortment, codominance, incomplete dominance)',
          'Concept of gene (allele, multiple alleles, pseudoallele, complementation tests)',
          'Extensions of Mendelian principles (epistasis, pleiotropy, penetrance, expressivity, phenocopy)',
          'Gene mapping (linkage maps, three-point test cross, tetrad analysis, LOD score)',
          'Extra-chromosomal inheritance (maternal inheritance, chloroplast and mitochondrial genome inheritance)',
          'Structural and numerical chromosomal alterations (deletion, duplication, inversion, translocation, aneuploidy, polyploidy)',
          'Pedigree analysis and genetic disorders'
        ]
      },
      {
        id: 'unit-9',
        number: 9,
        code: 'Unit 9',
        title: 'Diversity of Life Forms',
        shortTitle: 'Taxonomy & Biodiversity',
        topics: [
          'Principles and methods of taxonomy (Linnaean hierarchy, binomial nomenclature, phylogenetic trees, cladistics)',
          'Levels of structural organization (unicellular, colonial and multicellular organisms)',
          'Outline classification of plants, animals and microorganisms',
          'Natural history of Indian subcontinent and major biome types',
          'Organisms of health and agricultural importance'
        ]
      },
      {
        id: 'unit-10',
        number: 10,
        code: 'Unit 10',
        title: 'Ecological Principles',
        shortTitle: 'Ecology & Environment',
        topics: [
          'The environment (physical environment, biotic and abiotic interactions, concept of habitat and niche)',
          'Population ecology (characteristics of a population, population growth curves, r and K selection, metapopulations)',
          'Species interactions (competition, predation, herbivory, parasitism, mutualism, Lotka-Volterra models)',
          'Community ecology (nature of communities, species diversity indices, ecotone and edge effect, ecological succession)',
          'Ecosystem ecology (ecosystem structure, primary and secondary production, energy flow, food webs, biogeochemical cycles)',
          'Applied ecology and conservation biology (biodiversity hotspots, extinction, in-situ and ex-situ conservation, IUCN categories)'
        ]
      },
      {
        id: 'unit-11',
        number: 11,
        code: 'Unit 11',
        title: 'Evolution and Behavior',
        shortTitle: 'Evolutionary Biology',
        topics: [
          'Emergence of evolutionary thoughts (Lamarckism, Darwinism, synthetic theory of evolution)',
          'Origin of cells and unicellular evolution (prebiotic synthesis, RNA world hypothesis, Miller-Urey experiment)',
          'Evolutionary history (geological time scale, major events in evolutionary history, mass extinctions)',
          'Mechanisms of evolution (Hardy-Weinberg equilibrium, mutation, genetic drift, gene flow, natural selection, speciation models)',
          'Molecular evolution (molecular clocks, neutral theory of molecular evolution, gene duplication)',
          'Brain, behavior and evolution (altruism, kin selection, Hamilton rule, evolutionary game theory)'
        ]
      },
      {
        id: 'unit-12',
        number: 12,
        code: 'Unit 12',
        title: 'Applied Biology',
        shortTitle: 'Biotechnology & Applications',
        topics: [
          'Microbial fermentation and production of secondary metabolites',
          'Transgenic animals and plants (molecular farming, gene targeting, knockouts, CRISPR-Cas technology)',
          'Genomics and its application to health and agriculture',
          'Bioremediation and phytoremediation',
          'Biosensors and biochips'
        ]
      },
      {
        id: 'unit-13',
        number: 13,
        code: 'Unit 13',
        title: 'Methods in Biology',
        shortTitle: 'Research Methodologies & Techniques',
        topics: [
          'Molecular biology and recombinant DNA methods (cloning, PCR, RT-qPCR, Sanger & Next-Gen Sequencing, CRISPR editing, microarrays)',
          'Histochemical and immunotechniques (ELISA, RIA, Western blot, flow cytometry/FACS, confocal microscopy, FISH)',
          'Biophysical methods (UV/Vis, circular dichroism, fluorescence, NMR, X-ray crystallography, mass spectrometry, cryo-EM)',
          'Statistical methods (measures of central tendency, t-test, ANOVA, chi-square test, regression analysis, probability distributions)',
          'Electrophysiological methods (patch clamp, single unit recording, voltage clamp)'
        ]
      }
    ]
  };

  return {
    GATE_XL_SPEC,
    CSIR_NET_SPEC,
    GATE_XL: GATE_XL_SPEC,
    CSIR_NET_LIFESCIENCES: CSIR_NET_SPEC
  };
});
