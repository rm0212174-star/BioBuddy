/**
 * BioBuddy - Subject-wise Question Bank Index & Registry
 * Houses metadata for all 24 core biotechnology curriculum domains.
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_SUBJECTS_CATALOG = [
  {
    id: "molecular-biology",
    name: "Molecular Biology",
    category: "Core Molecular & Cellular",
    icon: "🧬",
    description: "Central dogma, DNA replication, transcription, translation, operon regulation, chromatin remodeling, and repair mechanisms.",
    file: "molecular-biology.js"
  },
  {
    id: "cell-biology",
    name: "Cell Biology",
    category: "Core Molecular & Cellular",
    icon: "🔬",
    description: "Cellular architecture, fluid mosaic membranes, organellar sorting, cell cycle checkpoints, apoptosis, and signaling pathways.",
    file: "cell-biology.js"
  },
  {
    id: "microbiology",
    name: "Microbiology",
    category: "Microbial & Systems",
    icon: "🧫",
    description: "Bacterial anatomy, Gram staining, growth kinetics, viral replication, fungal physiology, antibiotics, and microbial genetics.",
    file: "microbiology.js"
  },
  {
    id: "biochemistry",
    name: "Biochemistry",
    category: "Core Molecular & Cellular",
    icon: "🧪",
    description: "Enzyme kinetics (Michaelis-Menten), glycolysis, TCA cycle, oxidative phosphorylation, lipid pathways, and protein structures.",
    file: "biochemistry.js"
  },
  {
    id: "genetics",
    name: "Genetics",
    category: "Core Molecular & Cellular",
    icon: "🧬",
    description: "Mendelian inheritance, linkage mapping, non-Mendelian traits, population genetics (Hardy-Weinberg), and chromosomal aberrations.",
    file: "genetics.js"
  },
  {
    id: "genetic-engineering",
    name: "Genetic Engineering and Recombinant DNA Technology",
    category: "Applied & Industrial",
    icon: "✂️",
    description: "Cloning vectors, restriction endonucleases, PCR methodologies, DNA libraries, CRISPR-Cas9, and recombinant screening.",
    file: "genetic-engineering.js"
  },
  {
    id: "immunology",
    name: "Immunology",
    category: "Medical & Healthcare",
    icon: "🛡️",
    description: "Innate and adaptive immunity, antibody structure, MHC presentation, complement activation, ELISA, and hybridoma technology.",
    file: "immunology.js"
  },
  {
    id: "biotechnology-fundamentals",
    name: "Biotechnology Fundamentals",
    category: "Core Molecular & Cellular",
    icon: "🌱",
    description: "History of biotech, biosafety levels, lab calculations, GLP regulations, buffer chemistry, and standard wet-lab protocols.",
    file: "biotechnology-fundamentals.js"
  },
  {
    id: "plant-biotechnology",
    name: "Plant Biotechnology",
    category: "Agricultural & Environmental",
    icon: "🌿",
    description: "Plant tissue culture, somaclonal variation, Agrobacterium tumefaciens Ti-plasmid transformation, and transgenic crop traits (Bt, herbicide).",
    file: "plant-biotechnology.js"
  },
  {
    id: "animal-biotechnology",
    name: "Animal Biotechnology",
    category: "Medical & Healthcare",
    icon: "🐾",
    description: "Mammalian cell culture, embryo transfer, transgenic livestock, somatic cell nuclear transfer (cloning), and stem cell therapy.",
    file: "animal-biotechnology.js"
  },
  {
    id: "medical-biotechnology",
    name: "Medical Biotechnology",
    category: "Medical & Healthcare",
    icon: "💊",
    description: "Molecular diagnostics, gene therapy vectors, monoclonal antibody therapeutics, biosimilars, and personalized medicine.",
    file: "medical-biotechnology.js"
  },
  {
    id: "industrial-biotechnology",
    name: "Industrial Biotechnology",
    category: "Applied & Industrial",
    icon: "🏭",
    description: "Industrial microbial strains, enzyme immobilization, bulk chemical fermentations (citric acid, ethanol), and bioproduct recovery.",
    file: "industrial-biotechnology.js"
  },
  {
    id: "environmental-biotechnology",
    name: "Environmental Biotechnology",
    category: "Agricultural & Environmental",
    icon: "🌍",
    description: "Bioremediation of heavy metals and hydrocarbons, activated sludge wastewater treatment, bioleaching, and biosensors.",
    file: "environmental-biotechnology.js"
  },
  {
    id: "pharmaceutical-biotechnology",
    name: "Pharmaceutical Biotechnology",
    category: "Medical & Healthcare",
    icon: "💉",
    description: "Pharmacokinetics, pharmacodynamics, drug formulations, vaccine development platforms, and cGMP quality control standards.",
    file: "pharmaceutical-biotechnology.js"
  },
  {
    id: "bioinformatics",
    name: "Bioinformatics",
    category: "Computational & Bioethics",
    icon: "💻",
    description: "Sequence alignment algorithms (BLAST, Smith-Waterman), phylogenetic analysis, FASTA/PDB parsing, and protein modeling.",
    file: "bioinformatics.js"
  },
  {
    id: "biostatistics",
    name: "Biostatistics",
    category: "Computational & Bioethics",
    icon: "📊",
    description: "Probability distributions, hypothesis testing (t-test, ANOVA, chi-square), p-values, confidence intervals, and regression analysis.",
    file: "biostatistics.js"
  },
  {
    id: "bioprocess-engineering",
    name: "Bioprocess Engineering",
    category: "Applied & Industrial",
    icon: "⚙️",
    description: "Bioreactor dynamics, Kla oxygen transfer, Monod growth kinetics, media stoichiometry, scale-up criteria, and downstream processing.",
    file: "bioprocess-engineering.js"
  },
  {
    id: "systems-biology",
    name: "Systems Biology",
    category: "Microbial & Systems",
    icon: "🕸️",
    description: "Metabolic flux analysis (MFA), biological networks, mathematical modeling of biochemical pathways, and synthetic biology circuits.",
    file: "systems-biology.js"
  },
  {
    id: "genomics",
    name: "Genomics",
    category: "Computational & Bioethics",
    icon: "🗺️",
    description: "Whole genome shotgun sequencing, Next-Generation Sequencing (NGS) chemistry, comparative genomics, and SNP mapping.",
    file: "genomics.js"
  },
  {
    id: "proteomics",
    name: "Proteomics",
    category: "Core Molecular & Cellular",
    icon: "🥩",
    description: "2D gel electrophoresis, MALDI-TOF / ESI-MS mass spectrometry, peptide mass fingerprinting, and post-translational modification analysis.",
    file: "proteomics.js"
  },
  {
    id: "metabolomics",
    name: "Metabolomics",
    category: "Microbial & Systems",
    icon: "🧪",
    description: "Metabolite profiling via LC-MS and NMR, secondary metabolome pathways, metabolic fingerprinting, and biomarker identification.",
    file: "metabolomics.js"
  },
  {
    id: "structural-biology",
    name: "Structural Biology",
    category: "Core Molecular & Cellular",
    icon: "📐",
    description: "X-ray crystallography, cryo-electron microscopy (Cryo-EM), multidimensional NMR, Ramachandran plots, and molecular dynamics.",
    file: "structural-biology.js"
  },
  {
    id: "nanobiotechnology",
    name: "Nanobiotechnology",
    category: "Applied & Industrial",
    icon: "⚛️",
    description: "Gold/silver nanoparticles, lipid nanoparticles (LNPs) for mRNA delivery, quantum dots, carbon nanotubes, and nano-biosensors.",
    file: "nanobiotechnology.js"
  },
  {
    id: "advanced-molecular-biology",
    name: "Advanced Molecular Biology and Techniques",
    category: "Core Molecular & Cellular",
    icon: "🔬",
    description: "ChIP-Seq, ATAC-Seq, CRISPR prime editing, ribozyme kinetics, riboswitches, long non-coding RNAs, and single-cell sequencing.",
    file: "advanced-molecular-biology.js"
  }
];

window.BioBuddyQuestionBank = {
  getSubjects: function() {
    return window.BIOBUDDY_SUBJECTS_CATALOG;
  },

  getSubject: function(subjectId) {
    return window.BIOBUDDY_SUBJECTS_CATALOG.find(function(s) { return s.id === subjectId; });
  },

  getQuestions: function(subjectId) {
    var data = window.BIOBUDDY_QUESTION_BANK[subjectId];
    return (data && data.questions) ? data.questions : [];
  },

  getQuestionCount: function(subjectId) {
    var qs = this.getQuestions(subjectId);
    return qs.length;
  },

  getTotalQuestionCount: function() {
    var total = 0;
    var self = this;
    window.BIOBUDDY_SUBJECTS_CATALOG.forEach(function(s) {
      total += self.getQuestionCount(s.id);
    });
    return total;
  },

  getTracker: function() {
    var self = this;
    return window.BIOBUDDY_SUBJECTS_CATALOG.map(function(s) {
      var count = self.getQuestionCount(s.id);
      return {
        id: s.id,
        name: s.name,
        category: s.category,
        count: count,
        target: 100,
        isComplete: count >= 100,
        percentage: Math.min(100, Math.round((count / 100) * 100))
      };
    });
  }
};
