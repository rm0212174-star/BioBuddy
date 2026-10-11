/**
 * BioBuddy - Bioinformatics Question Bank (Starter Curriculum Pack)
 * 15 Beginner-Friendly, Clear & Practical MCQs
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["bioinformatics"] = {
  "subjectId": "bioinformatics",
  "subjectName": "Bioinformatics",
  "category": "Computational & Bioethics",
  "total": 15,
  "questions": [
    {
      "id": "BI-001",
      "question": "What is the primary search tool used to compare a biological sequence against comprehensive sequence databases?",
      "options": [
        "BLAST (Basic Local Alignment Search Tool)",
        "PyMOL",
        "AutoDock",
        "SPSS"
      ],
      "correct": 0,
      "explanation": "BLAST finds regions of local similarity between nucleotide or protein sequences and calculates statistical significance (E-value).",
      "topic": "Sequence Alignment",
      "difficulty": "Easy"
    },
    {
      "id": "BI-002",
      "question": "What standard plain-text file format represents biological nucleotide or peptide sequences starting with a '>' header line?",
      "options": [
        "FASTA format",
        "CSV format",
        "HTML format",
        "PDF format"
      ],
      "correct": 0,
      "explanation": "The FASTA format begins with a single-line description indicated by '>' followed by lines of raw single-letter sequence codes.",
      "topic": "File Formats",
      "difficulty": "Easy"
    },
    {
      "id": "BI-003",
      "question": "What public primary database serves as the worldwide repository for 3D atomic coordinates of biological macromolecules?",
      "options": [
        "Protein Data Bank (PDB)",
        "GenBank",
        "PubMed",
        "UniProt"
      ],
      "correct": 0,
      "explanation": "The Protein Data Bank (PDB) archives experimentally determined 3D structures from X-ray crystallography, NMR, and Cryo-EM.",
      "topic": "Structural Databases",
      "difficulty": "Easy"
    },
    {
      "id": "BI-004",
      "question": "In BLAST results, what statistical metric represents the number of expected chance alignments with equivalent or better scores?",
      "options": [
        "E-value (Expect value)",
        "Bit score",
        "Identity percentage",
        "pKa value"
      ],
      "correct": 0,
      "explanation": "The E-value decreases exponentially with alignment quality; values close to zero (e.g. 1e-50) indicate significant biological homology.",
      "topic": "BLAST Statistics",
      "difficulty": "Easy"
    },
    {
      "id": "BI-005",
      "question": "Which BLAST variant compares a nucleotide query sequence directly against a nucleotide database?",
      "options": [
        "blastn",
        "blastp",
        "blastx",
        "tblastn"
      ],
      "correct": 0,
      "explanation": "blastn takes a DNA or RNA sequence query and compares it against a nucleotide database.",
      "topic": "BLAST Programs",
      "difficulty": "Easy"
    },
    {
      "id": "BI-006",
      "question": "Which BLAST variant compares an amino acid protein query sequence against a protein database?",
      "options": [
        "blastp",
        "blastn",
        "tblastx",
        "blastx"
      ],
      "correct": 0,
      "explanation": "blastp takes a protein sequence query and compares it against protein databases such as nr or Swiss-Prot.",
      "topic": "BLAST Programs",
      "difficulty": "Easy"
    },
    {
      "id": "BI-007",
      "question": "Which dynamic programming algorithm produces mathematically guaranteed optimal local sequence alignments?",
      "options": [
        "Smith-Waterman algorithm",
        "Needleman-Wunsch algorithm",
        "Dijkstra algorithm",
        "K-means algorithm"
      ],
      "correct": 0,
      "explanation": "Smith-Waterman is the gold standard dynamic programming algorithm for identifying optimal local sequence alignments.",
      "topic": "Alignment Algorithms",
      "difficulty": "Easy"
    },
    {
      "id": "BI-008",
      "question": "Which dynamic programming algorithm produces mathematically guaranteed optimal global sequence alignments end-to-end?",
      "options": [
        "Needleman-Wunsch algorithm",
        "Smith-Waterman algorithm",
        "BLAST algorithm",
        "FASTA algorithm"
      ],
      "correct": 0,
      "explanation": "Needleman-Wunsch aligns two sequences across their entire lengths using a global score matrix and trace-back mechanism.",
      "topic": "Alignment Algorithms",
      "difficulty": "Easy"
    },
    {
      "id": "BI-009",
      "question": "What comprehensive resource is the world's leading database of annotated, curated protein sequences and functions?",
      "options": [
        "UniProt",
        "GEO",
        "dbSNP",
        "OMIM"
      ],
      "correct": 0,
      "explanation": "UniProt (Universal Protein Resource) combines manually reviewed entries (Swiss-Prot) and automatically translated unreviewed records (TrEMBL).",
      "topic": "Protein Databases",
      "difficulty": "Easy"
    },
    {
      "id": "BI-010",
      "question": "Which substitution scoring matrix is widely used as the default matrix for protein BLAST alignments?",
      "options": [
        "BLOSUM62",
        "PAM250",
        "Identity matrix",
        "BLOSUM30"
      ],
      "correct": 0,
      "explanation": "BLOSUM62 was derived from ungapped blocks of aligned protein sequences sharing at least 62% identity and is the standard BLAST default.",
      "topic": "Scoring Matrices",
      "difficulty": "Easy"
    },
    {
      "id": "BI-011",
      "question": "What branching diagram represents the inferred evolutionary relationships and ancestral history among biological species?",
      "options": [
        "Phylogenetic tree",
        "Scatter plot",
        "Hydropathy plot",
        "Ramachandran plot"
      ],
      "correct": 0,
      "explanation": "A phylogenetic tree displays inferred evolutionary divergence based on genomic or proteomic sequence homologies.",
      "topic": "Phylogenetics",
      "difficulty": "Easy"
    },
    {
      "id": "BI-012",
      "question": "What are genes in different species that evolved from a common ancestral gene via speciation called?",
      "options": [
        "Orthologs",
        "Paralogs",
        "Xenologs",
        "Pseudogenes"
      ],
      "correct": 0,
      "explanation": "Orthologs diverge following a speciation event and typically retain equivalent biological functions in different organisms.",
      "topic": "Homology",
      "difficulty": "Easy"
    },
    {
      "id": "BI-013",
      "question": "What are genes within the same genome that originated through gene duplication called?",
      "options": [
        "Paralogs",
        "Orthologs",
        "Heterologs",
        "Synonyms"
      ],
      "correct": 0,
      "explanation": "Paralogs arise via gene duplication within an organism and often evolve new, specialized, or divergent functions.",
      "topic": "Homology",
      "difficulty": "Easy"
    },
    {
      "id": "BI-014",
      "question": "What DeepMind AI system revolutionized structural biology by accurately predicting 3D protein structures directly from primary amino acid sequences?",
      "options": [
        "AlphaFold",
        "ChatGPT",
        "RosettaStone",
        "DeepVariant"
      ],
      "correct": 0,
      "explanation": "AlphaFold (developed by DeepMind) predicts atomic coordinates of proteins with near-experimental accuracy.",
      "topic": "Protein Structure Prediction",
      "difficulty": "Easy"
    },
    {
      "id": "BI-015",
      "question": "What computational technique predicts the preferred binding orientation of a small drug candidate molecule within a receptor's active site?",
      "options": [
        "Molecular docking",
        "Southern blotting",
        "Microarray",
        "Affinity chromatography"
      ],
      "correct": 0,
      "explanation": "Molecular docking simulates ligand binding poses and calculates binding free energies to accelerate virtual drug screening.",
      "topic": "Computational Drug Design",
      "difficulty": "Easy"
    }
  ]
};
