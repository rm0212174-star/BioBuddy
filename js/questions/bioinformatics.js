/**
 * BioBuddy - Bioinformatics Question Bank
 * Exactly 100 MSc Biotechnology Level Practice Questions
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["bioinformatics"] = {
  "subjectId": "bioinformatics",
  "subjectName": "Bioinformatics",
  "category": "Computational & Bioethics",
  "total": 100,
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
    },
    {
      "id": "BI-016",
      "question": "In the Needleman-Wunsch global sequence alignment algorithm, what mathematical technique is utilized to compute the optimal alignment score matrix?",
      "options": [
        "Greedy heuristic search",
        "Dynamic programming",
        "Branch-and-bound optimization",
        "Markov Chain Monte Carlo"
      ],
      "correct": 1,
      "explanation": "Needleman-Wunsch is an exact dynamic programming algorithm that systematically constructs an (m+1) x (n+1) scoring matrix and traces back from the bottom-right corner to determine the optimal global alignment.",
      "topic": "Alignment Algorithms",
      "difficulty": "Medium"
    },
    {
      "id": "BI-017",
      "question": "In affine gap penalty models (w = d + e * k), what do parameters 'd' and 'e' represent in biological sequence alignment?",
      "options": [
        "d is the deletion score and e is the insertion score",
        "d is the gap extension penalty and e is the gap opening penalty",
        "d is the gap opening penalty and e is the gap extension penalty",
        "d is the diagonal shift and e is the terminal gap penalty"
      ],
      "correct": 2,
      "explanation": "In biological sequences, a single mutational event often inserts or deletes multiple contiguous residues. An affine gap penalty penalizes gap opening heavily (d) while penalizing subsequent gap extension increments more lightly (e).",
      "topic": "Alignment Algorithms",
      "difficulty": "Hard"
    },
    {
      "id": "BI-018",
      "question": "What key modification differentiates the Smith-Waterman local alignment algorithm recurrence relation from that of Needleman-Wunsch?",
      "options": [
        "Alignment scores are allowed to be negative in all matrix cells",
        "The traceback must always terminate at cell (0,0)",
        "It relies on Hamming distance rather than substitution matrices",
        "Matrix cell scores are constrained by a lower bound of zero (max(0, ...)), allowing alignments to restart anywhere"
      ],
      "correct": 3,
      "explanation": "Smith-Waterman introduces a zero in the recurrence relation: max(0, diagonal, up, left). This discards negative-scoring partial paths and allows optimal local alignments to initiate anywhere in the matrix and terminate when traceback reaches zero.",
      "topic": "Alignment Algorithms",
      "difficulty": "Medium"
    },
    {
      "id": "BI-019",
      "question": "According to Karlin-Altschul statistics, the distribution of local alignment scores between random, independent biological sequences follows which extreme value distribution?",
      "options": [
        "Gumbel distribution (Type I Extreme Value)",
        "Student's t-distribution",
        "Gaussian normal distribution",
        "Cauchy distribution"
      ],
      "correct": 0,
      "explanation": "Karlin and Altschul demonstrated that the maximum scores of local alignments between random sequences follow a Gumbel extreme value distribution (EVD), allowing analytical calculation of p-values and E-values.",
      "topic": "BLAST Statistics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-020",
      "question": "What is the primary conceptual advantage of the BLAST bit score over the raw alignment score?",
      "options": [
        "Bit score is an unscaled integer count of identical residues",
        "Bit score eliminates the need for substitution matrices",
        "Bit score is normalized using statistical parameters lambda and K, making it independent of database size and scoring system",
        "Bit score directly indicates the physical binding affinity in kcal/mol"
      ],
      "correct": 2,
      "explanation": "The bit score S' = (lambda * S - ln K) / ln 2 normalizes the raw alignment score S using Karlin-Altschul parameters lambda and K. Bit scores can be compared across different searches, database sizes, and substitution matrices.",
      "topic": "BLAST Statistics",
      "difficulty": "Medium"
    },
    {
      "id": "BI-021",
      "question": "Which BLAST program is specifically designed to identify distant protein homologues by iteratively constructing a Position-Specific Scoring Matrix (PSSM)?",
      "options": [
        "Megablast",
        "PHI-BLAST",
        "tblastn",
        "PSI-BLAST"
      ],
      "correct": 3,
      "explanation": "PSI-BLAST (Position-Specific Iterative BLAST) builds a profile or PSSM from high-scoring hits in initial rounds and uses this profile to detect subtle, highly divergent evolutionary relationships with higher sensitivity in subsequent iterations.",
      "topic": "BLAST Programs",
      "difficulty": "Medium"
    },
    {
      "id": "BI-022",
      "question": "Which BLAST variant translates a nucleotide query in all six reading frames to search against a six-frame translated nucleotide database?",
      "options": [
        "blastx",
        "tblastx",
        "tblastn",
        "blastn"
      ],
      "correct": 1,
      "explanation": "tblastx translates both the nucleotide query sequence (3 forward + 3 reverse frames = 6 frames) and the nucleotide target database in all six reading frames, making it powerful for identifying homologous coding regions between unannotated genomes.",
      "topic": "BLAST Programs",
      "difficulty": "Hard"
    },
    {
      "id": "BI-023",
      "question": "For identifying near-identical nucleotide sequences (e.g., matching a sequencing read against a reference genome with >95% identity), which BLAST algorithm is optimized for speed?",
      "options": [
        "Megablast",
        "PSI-BLAST",
        "blastp",
        "Discontiguous megablast"
      ],
      "correct": 0,
      "explanation": "Megablast utilizes a large default word size (W=28) and greedy alignment heuristic, running up to 10 times faster than standard blastn for finding highly similar nucleotide sequences.",
      "topic": "BLAST Programs",
      "difficulty": "Medium"
    },
    {
      "id": "BI-024",
      "question": "How does the numerical index in the BLOSUM matrix family (e.g., BLOSUM45 vs BLOSUM62 vs BLOSUM80) correlate with sequence divergence?",
      "options": [
        "Higher numbers are optimized for detecting more distantly related sequences",
        "The number denotes the exact evolutionary time elapsed in millions of years",
        "Lower numbers correspond to matrices derived with no sequence clustering",
        "Higher numbers correspond to higher clustering thresholds and are tailored for closely related sequences"
      ],
      "correct": 3,
      "explanation": "BLOSUM matrices cluster sequences sharing at least X% identity into single representative sequences. BLOSUM80 clusters sequences at 80% identity and is best for closely related proteins, whereas BLOSUM45 clusters at 45% and is tuned for detecting distant homologs (the reverse of the PAM numbering logic).",
      "topic": "Scoring Matrices",
      "difficulty": "Hard"
    },
    {
      "id": "BI-025",
      "question": "In Margaret Dayhoff's PAM (Point Accepted Mutation) scoring matrices, 1 PAM corresponds to an evolutionary divergence where:",
      "options": [
        "Exactly 1% of amino acid positions have undergone accepted substitutions",
        "Exactly 1 mutation has occurred in the entire proteome",
        "100 accepted mutations have accumulated per 10 amino acid residues",
        "99% of amino acids remain unchanged after 1 million generations"
      ],
      "correct": 0,
      "explanation": "One PAM unit of evolutionary change represents the amount of evolutionary divergence in which 1% of the amino acid positions in a protein have experienced accepted mutations (1 mutation per 100 residues). PAM250 represents an extrapolation corresponding to higher divergence.",
      "topic": "Scoring Matrices",
      "difficulty": "Hard"
    },
    {
      "id": "BI-026",
      "question": "In progressive multiple sequence alignment algorithms like ClustalW, what initial step determines the order of pairwise sequence additions?",
      "options": [
        "Global alignment of all sequences simultaneously using dynamic programming",
        "Construction of a guide tree derived from a pairwise distance matrix",
        "Identification of invariant tryptophan residues",
        "Random permutation of sequence indices"
      ],
      "correct": 1,
      "explanation": "Progressive alignment computes all pairwise alignment scores to generate a distance matrix, builds a guide tree (via UPGMA or Neighbor-Joining), and aligns sequences hierarchically starting with the most closely related pair.",
      "topic": "Multiple Sequence Alignment",
      "difficulty": "Medium"
    },
    {
      "id": "BI-027",
      "question": "What is a major known drawback of heuristic progressive multiple sequence alignment methods such as standard ClustalW?",
      "options": [
        "They cannot align sequences longer than 100 residues",
        "They require solved 3D crystal structures as input",
        "'Once a gap, always a gap' — alignment errors made early cannot be corrected during later stages",
        "They cannot handle gap penalties"
      ],
      "correct": 2,
      "explanation": "Progressive alignment is greedy; errors introduced in early pairwise alignments are frozen and propagated throughout all subsequent profile alignments ('once a gap, always a gap'). Iterative methods like MUSCLE and MAFFT overcome this limitation.",
      "topic": "Multiple Sequence Alignment",
      "difficulty": "Hard"
    },
    {
      "id": "BI-028",
      "question": "Which multiple sequence alignment tool utilizes Fast Fourier Transform (FFT) algorithms to rapidly identify homologous segments based on physical amino acid properties?",
      "options": [
        "MAFFT",
        "ClustalV",
        "T-Coffee",
        "EMBOSS Needle"
      ],
      "correct": 0,
      "explanation": "MAFFT (Multiple Alignment using Fast Fourier Transform) converts amino acid sequences into numeric sequences representing physicochemical properties (polarity and volume) and uses FFT to rapidly identify homologous segments.",
      "topic": "Multiple Sequence Alignment",
      "difficulty": "Medium"
    },
    {
      "id": "BI-029",
      "question": "Profile Hidden Markov Models (pHMMs) used in the Pfam database represent sequence families using three distinct states per consensus position. What are these three states?",
      "options": [
        "Alpha, Beta, Coil",
        "Match (M), Insert (I), and Delete (D) states",
        "Transition, Transversion, and Inversion states",
        "Exon, Intron, and Promoter states"
      ],
      "correct": 1,
      "explanation": "Standard Krogh profile HMM architectures model each consensus alignment position with a Match state (emits consensus residues), an Insert state (emits non-consensus insertions), and a Delete state (silent state emitting no symbol, representing gaps).",
      "topic": "Multiple Sequence Alignment",
      "difficulty": "Hard"
    },
    {
      "id": "BI-030",
      "question": "In HMMER and profile HMM analysis, which algorithm is used to find the single most probable state path that generated an observed query sequence?",
      "options": [
        "Forward algorithm",
        "Backward algorithm",
        "Viterbi algorithm",
        "Baum-Welch expectation maximization"
      ],
      "correct": 2,
      "explanation": "The Viterbi dynamic programming algorithm identifies the highest-probability path (Viterbi path) through the hidden states of an HMM for a given sequence observation.",
      "topic": "Multiple Sequence Alignment",
      "difficulty": "Hard"
    },
    {
      "id": "BI-031",
      "question": "Which phylogenetic tree construction method is distance-based and assumes a strict constant molecular clock (ultrametric tree)?",
      "options": [
        "Maximum Parsimony",
        "Neighbor-Joining (NJ)",
        "Maximum Likelihood",
        "UPGMA (Unweighted Pair Group Method with Arithmetic Mean)"
      ],
      "correct": 3,
      "explanation": "UPGMA assumes a constant rate of evolution across all lineages (ultrametricity/strict molecular clock), which often produces erroneous tree topologies when lineages have unequal evolutionary rates.",
      "topic": "Phylogenetics",
      "difficulty": "Medium"
    },
    {
      "id": "BI-032",
      "question": "The Neighbor-Joining (NJ) method constructs a phylogenetic tree by:",
      "options": [
        "Searching for the tree with the fewest total evolutionary changes",
        "Iteratively decomposing a star-like tree by pairing neighbors that minimize total branch length",
        "Evaluating the joint probability of site substitution matrices under Bayes theorem",
        "Enumerating all possible topological combinations exhaustively"
      ],
      "correct": 1,
      "explanation": "Neighbor-Joining begins with an unresolved star tree and iteratively joins the pair of operational taxonomic units (OTUs) that minimizes the total sum of branch lengths (S), without assuming an evolutionary clock.",
      "topic": "Phylogenetics",
      "difficulty": "Medium"
    },
    {
      "id": "BI-033",
      "question": "What phylogenetic artifact occurs in Maximum Parsimony when rapidly evolving lineages are incorrectly grouped together regardless of their true evolutionary relationship?",
      "options": [
        "Homoplasy excess syndrome",
        "Polytomy collapse",
        "Bootstrapping distortion",
        "Long-branch attraction (LBA)"
      ],
      "correct": 3,
      "explanation": "Long-branch attraction (LBA) is a systematic error where two or more lineages with elevated substitution rates accumulate chance convergent mutations that Maximum Parsimony incorrectly interprets as shared derived synapomorphies.",
      "topic": "Phylogenetics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-034",
      "question": "In phylogenetic analysis, what does a bootstrap value of 85 at an internal node indicate?",
      "options": [
        "The clade was recovered in 85% of pseudo-replicate datasets resampled with replacement from the original alignment",
        "The node has an 85% probability of being caused by horizontal gene transfer",
        "85% of amino acid positions in that clade are identical",
        "The divergence event occurred 85 million years ago"
      ],
      "correct": 0,
      "explanation": "Non-parametric bootstrapping resamples columns from the original multiple sequence alignment with replacement to generate pseudo-replicate datasets. A value of 85 means the clade was present in 85% of the reconstructed replicate trees.",
      "topic": "Phylogenetics",
      "difficulty": "Medium"
    },
    {
      "id": "BI-035",
      "question": "Which nucleotide substitution model assumes equal base frequencies and a single substitution rate across all transitions and transversions?",
      "options": [
        "Kimura 2-Parameter (K2P) model",
        "Hasegawa-Kishino-Yano (HKY85) model",
        "Jukes-Cantor (JC69) model",
        "General Time Reversible (GTR) model"
      ],
      "correct": 2,
      "explanation": "The Jukes-Cantor (1969) model is the simplest substitution model, assuming equal equilibrium base frequencies (A = C = G = T = 0.25) and equal rates for all 12 possible single-nucleotide substitutions (transitions equal transversions).",
      "topic": "Phylogenetics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-036",
      "question": "What nucleotide substitution model explicitly distinguishes between transition and transversion rates while assuming equal base frequencies?",
      "options": [
        "Jukes-Cantor (JC69)",
        "Kimura 2-Parameter (K2P)",
        "Felsenstein 1981 (F81)",
        "Tamura-Nei (TrN)"
      ],
      "correct": 1,
      "explanation": "The Kimura 2-parameter model (1980) introduces two distinct rate parameters: alpha (rate of transitions: A <-> G, C <-> T) and beta (rate of transversions: A/G <-> C/T), while still assuming equal base frequencies.",
      "topic": "Phylogenetics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-037",
      "question": "In a standard FASTQ file, each sequencing read is represented by exactly how many lines?",
      "options": [
        "1 line",
        "2 lines",
        "4 lines",
        "6 lines"
      ],
      "correct": 2,
      "explanation": "FASTQ format consists of 4 lines per read: Line 1: Header starting with '@'; Line 2: Raw nucleotide sequence; Line 3: Separator line starting with '+'; Line 4: Phred quality scores encoded in ASCII characters.",
      "topic": "File Formats",
      "difficulty": "Medium"
    },
    {
      "id": "BI-038",
      "question": "If a base in a Sanger or Illumina FASTQ file has a Phred quality score of Q = 30, what is the estimated probability of base-calling error?",
      "options": [
        "1 in 10 (10%)",
        "1 in 100 (1%)",
        "1 in 10,000 (0.01%)",
        "1 in 1,000 (0.1%)"
      ],
      "correct": 3,
      "explanation": "The Phred quality score is defined as Q = -10 * log10(P). A Q score of 30 corresponds to P = 10^(-30/10) = 10^-3 = 0.001, or a 1 in 1,000 error probability (99.9% base call accuracy).",
      "topic": "File Formats",
      "difficulty": "Hard"
    },
    {
      "id": "BI-039",
      "question": "In a SAM (Sequence Alignment/Map) file, which field describes alignment operations such as matches, insertions, deletions, and soft clips?",
      "options": [
        "CIGAR string",
        "POS field",
        "MAPQ score",
        "RNEXT pointer"
      ],
      "correct": 0,
      "explanation": "The CIGAR (Compact Idiosyncratic Gapped Alignment Report) string (e.g., '75M2I23M') succinctly records how sequence bases align to the reference genome, including matches/mismatches (M), insertions (I), deletions (D), and soft masking/clipping (S).",
      "topic": "File Formats",
      "difficulty": "Medium"
    },
    {
      "id": "BI-040",
      "question": "In a Variant Call Format (VCF) file, which standard INFO flag specifies the total read depth across all samples at that variant locus?",
      "options": [
        "AF",
        "MQ",
        "DP",
        "AN"
      ],
      "correct": 2,
      "explanation": "In VCF specifications, 'DP' represents the raw or filtered read depth (total count of reads covering the variant site), while 'AF' denotes allele frequency and 'MQ' denotes RMS mapping quality.",
      "topic": "File Formats",
      "difficulty": "Hard"
    },
    {
      "id": "BI-041",
      "question": "In the PDB file format, what record type specifies the coordinate positions of standard amino acid and nucleic acid residues?",
      "options": [
        "HETATM",
        "SEQRES",
        "CONECT",
        "ATOM"
      ],
      "correct": 3,
      "explanation": "In standard PDB format, the 'ATOM' record provides atomic coordinates for standard residues belonging to proteins and nucleic acids, whereas 'HETATM' (heteroatom) records non-standard residues, water molecules, ligands, and prosthetic groups.",
      "topic": "File Formats",
      "difficulty": "Medium"
    },
    {
      "id": "BI-042",
      "question": "What modern data format has been established by the Worldwide Protein Data Bank (wwPDB) as the primary standard to replace legacy PDB files for large macromolecular complexes?",
      "options": [
        "XML-UniProt",
        "mmCIF (macromolecular Crystallographic Information File)",
        "FASTA-PDB",
        "BCL format"
      ],
      "correct": 1,
      "explanation": "mmCIF (PDBx/mmCIF) overcomes the legacy PDB format's limitations (such as the 99,999 atom count cap and 62 chain ID ceiling), making it the mandatory standard for archiving large macromolecular structures like the ribosome.",
      "topic": "File Formats",
      "difficulty": "Hard"
    },
    {
      "id": "BI-043",
      "question": "Which curated database serves as the definitive resource for metabolic pathways, biochemical reactions, and functional genomic annotations?",
      "options": [
        "KEGG (Kyoto Encyclopedia of Genes and Genomes)",
        "dbSNP",
        "PubMed Central",
        "SRA (Sequence Read Archive)"
      ],
      "correct": 0,
      "explanation": "KEGG integrates genomic, chemical, and systemic functional information, providing comprehensive wiring diagrams of molecular interaction networks, metabolic pathways, and disease mechanisms.",
      "topic": "Biological Databases",
      "difficulty": "Medium"
    },
    {
      "id": "BI-044",
      "question": "Gene Ontology (GO) provides structured controlled vocabularies organized into three distinct operational domains. What are they?",
      "options": [
        "DNA, RNA, and Protein",
        "Upstream regulation, Downstream signaling, and Feedback loop",
        "Genotype, Phenotype, and Endophenotype",
        "Biological Process, Molecular Function, and Cellular Component"
      ],
      "correct": 3,
      "explanation": "The Gene Ontology Consortium organizes annotations into three independent ontologies: Biological Process (BP), Molecular Function (MF), and Cellular Component (CC).",
      "topic": "Biological Databases",
      "difficulty": "Medium"
    },
    {
      "id": "BI-045",
      "question": "What is the key distinction between the Swiss-Prot and TrEMBL sections of the UniProt Knowledgebase (UniProtKB)?",
      "options": [
        "Swiss-Prot entries are manually reviewed and expert-curated, whereas TrEMBL entries are computationally translated and uncurated",
        "Swiss-Prot contains only viral sequences, while TrEMBL contains eukaryotic sequences",
        "Swiss-Prot contains structural coordinates, while TrEMBL contains nucleotide sequences",
        "Swiss-Prot is updated annually, whereas TrEMBL is updated once every decade"
      ],
      "correct": 0,
      "explanation": "UniProtKB/Swiss-Prot consists of manually curated, peer-reviewed protein records with high-quality functional annotations. UniProtKB/TrEMBL consists of automated, computer-annotated translations of EMBL-Bank/GenBank coding sequences awaiting manual review.",
      "topic": "Biological Databases",
      "difficulty": "Hard"
    },
    {
      "id": "BI-046",
      "question": "Which NCBI database archives raw sequencing reads generated by high-throughput next-generation sequencing platforms?",
      "options": [
        "Gene Expression Omnibus (GEO)",
        "SRA (Sequence Read Archive)",
        "GenBank",
        "dbVar"
      ],
      "correct": 1,
      "explanation": "The Sequence Read Archive (SRA) is the public repository for raw sequencing data and alignment records from high-throughput NGS platforms (Illumina, PacBio, Oxford Nanopore, etc.).",
      "topic": "Biological Databases",
      "difficulty": "Medium"
    },
    {
      "id": "BI-047",
      "question": "Many high-throughput short-read aligners (e.g., Bowtie, BWA) achieve memory-efficient substring searches by indexing reference genomes using which combination of algorithms?",
      "options": [
        "Suffix trees with Smith-Waterman matrix caching",
        "K-means clustering with hash tables",
        "Burrows-Wheeler Transform (BWT) coupled with the FM-index",
        "Dijkstra shortest path with Bloom filters"
      ],
      "correct": 2,
      "explanation": "BWA and Bowtie compress reference genomes using the Burrows-Wheeler Transform (BWT) combined with the Ferragina-Manzini (FM) index based on suffix arrays, allowing exact and gapped read alignments in seconds with very small RAM footprints (<4 GB for the human genome).",
      "topic": "Next-Generation Sequencing",
      "difficulty": "Hard"
    },
    {
      "id": "BI-048",
      "question": "Why must RNA-Seq aligners like STAR or HISAT2 be 'splice-aware,' unlike genomic DNA aligners like BWA?",
      "options": [
        "Reads originating from mature eukaryotic mRNAs can span exon-exon junctions with large intervening genomic introns",
        "RNA-Seq reads contain uracil instead of thymine",
        "RNA-Seq reads are always single-stranded and shorter than 20 nucleotides",
        "Reverse transcription introduces continuous random insertions at every codon"
      ],
      "correct": 0,
      "explanation": "Spliced RNA reads derived from mature mRNA transcripts cross intron-exon boundaries. A standard DNA aligner would fail to align these reads or treat introns as huge deletions; splice-aware aligners accommodate canonical and non-canonical splice junctions spanning kilobases.",
      "topic": "Next-Generation Sequencing",
      "difficulty": "Hard"
    },
    {
      "id": "BI-049",
      "question": "In RNA-Seq transcript quantification, why is TPM (Transcripts Per Kilobase Million) preferred over RPKM/FPKM for comparing expression across samples?",
      "options": [
        "TPM eliminates the need for sequencing depth normalization",
        "The sum of all TPM values in every sample is constant (1,000,000), making cross-sample proportions directly comparable",
        "TPM does not normalize for gene length",
        "TPM requires paired-end sequencing exclusively"
      ],
      "correct": 1,
      "explanation": "In TPM, transcript length normalization is applied first, followed by sequencing depth scaling. Because the sum of normalized TPM values is identical across all samples (1 million), relative transcript abundances can be compared cleanly between independent sequencing libraries.",
      "topic": "Next-Generation Sequencing",
      "difficulty": "Medium"
    },
    {
      "id": "BI-050",
      "question": "In statistical packages for differential gene expression analysis like DESeq2 and edgeR, what probability distribution is used to model RNA-Seq read counts?",
      "options": [
        "Continuous Gaussian normal distribution",
        "Poisson distribution",
        "Negative Binomial distribution (Gamma-Poisson mixture)",
        "Exponential distribution"
      ],
      "correct": 2,
      "explanation": "RNA-Seq count data exhibit biological overdispersion where variance significantly exceeds the mean across biological replicates. The Negative Binomial distribution accommodates this extra-Poisson variance via an empirical dispersion parameter.",
      "topic": "Next-Generation Sequencing",
      "difficulty": "Hard"
    },
    {
      "id": "BI-051",
      "question": "Modern de novo short-read genome assemblers (such as SPAdes, Velvet, and SOAPdenovo) construct which graph structure to assemble overlapping k-mers?",
      "options": [
        "String graph",
        "Directed acyclic bipartite tree",
        "Minimum spanning tree",
        "de Bruijn graph"
      ],
      "correct": 3,
      "explanation": "Short-read assemblers decompose reads into overlapping subsequences of length k (k-mers) and build a de Bruijn graph where (k-1)-mers form nodes and k-mers form directed edges. Contigs correspond to Eulerian paths traversing the graph.",
      "topic": "Genome Assembly",
      "difficulty": "Medium"
    },
    {
      "id": "BI-052",
      "question": "In genome assembly quality assessment, what does the N50 metric specifically measure?",
      "options": [
        "The percentage of sequenced bases that are G or C",
        "The contig length such that contigs of that length or longer contain at least 50% of the total assembled genome length",
        "The length of the shortest contig in the assembly",
        "The number of contigs required to cover 50 megabases"
      ],
      "correct": 1,
      "explanation": "N50 is a standard contiguity metric: when all contigs are sorted in descending order of length, N50 is the length of the shortest contig in the set whose cumulative sum reaches 50% of the total assembly length.",
      "topic": "Genome Assembly",
      "difficulty": "Medium"
    },
    {
      "id": "BI-053",
      "question": "Which historical empirical secondary structure prediction method assigns conformational propensity parameters (P-alpha, P-beta, P-turn) to individual amino acids?",
      "options": [
        "AlphaFold",
        "Modeller",
        "Ramachandran algorithm",
        "Chou-Fasman method"
      ],
      "correct": 3,
      "explanation": "Chou and Fasman (1974) analyzed known X-ray structures to calculate empirical propensity values for each amino acid to form an alpha-helix, beta-sheet, or beta-turn, establishing an early rule-based prediction method.",
      "topic": "Protein Structure Prediction",
      "difficulty": "Medium"
    },
    {
      "id": "BI-054",
      "question": "In AlphaFold2, what neural network architecture iteratively updates pairwise amino acid distance representations and Multiple Sequence Alignment (MSA) representations simultaneously?",
      "options": [
        "Evoformer",
        "Recurrent Convolutional Gated Unit",
        "Random Forest Regressor",
        "Support Vector Machine (SVM)"
      ],
      "correct": 0,
      "explanation": "The Evoformer block is the core architectural innovation of AlphaFold2. It performs continuous spatial and evolutionary reasoning by exchanging information between an MSA representation and a pair representation using attention mechanisms.",
      "topic": "Protein Structure Prediction",
      "difficulty": "Hard"
    },
    {
      "id": "BI-055",
      "question": "In AlphaFold predicted structures, what metric quantifies the per-residue local confidence score on a 0 to 100 scale?",
      "options": [
        "RMSD",
        "TM-score",
        "pLDDT (predicted Local Distance Difference Test)",
        "Q-score"
      ],
      "correct": 2,
      "explanation": "AlphaFold outputs pLDDT (predicted Local Distance Difference Test) scores between 0 and 100 for each residue: >90 indicates very high confidence (accurate side-chains), 70-90 is good backbone accuracy, and <50 frequently indicates intrinsically disordered regions.",
      "topic": "Protein Structure Prediction",
      "difficulty": "Medium"
    },
    {
      "id": "BI-056",
      "question": "What metric in AlphaFold2 assesses confidence in the relative orientation and distance between two domains of a multidimensional protein or complex?",
      "options": [
        "B-factor",
        "PAE (Predicted Aligned Error)",
        "Hydrophobicity index",
        "Hydropathy index"
      ],
      "correct": 1,
      "explanation": "Predicted Aligned Error (PAE) measures the expected positional error (in Angstroms) at residue x if the predicted and true structures were aligned on residue y. Low inter-domain PAE indicates confident relative domain positions.",
      "topic": "Protein Structure Prediction",
      "difficulty": "Hard"
    },
    {
      "id": "BI-057",
      "question": "In template-based homology modeling of proteins, what sequence identity threshold between query and template is widely regarded as the 'twilight zone,' below which model reliability drops sharply?",
      "options": [
        "50-60%",
        "80-90%",
        "20-35%",
        "5-10%"
      ],
      "correct": 2,
      "explanation": "The sequence twilight zone lies between ~20% and 35% sequence identity. Below this threshold, sequence alignments become unreliable, standard homology modeling frequently fails, and threading or deep learning methods are required.",
      "topic": "Homology Modeling",
      "difficulty": "Medium"
    },
    {
      "id": "BI-058",
      "question": "The Root Mean Square Deviation (RMSD) between the alpha-carbon backbones of two aligned protein structures is calculated by:",
      "options": [
        "Summing the solvent-accessible surface areas of all aromatic residues",
        "Dividing the number of identical residues by total chain length",
        "Calculating the difference between their molecular weights",
        "Taking the square root of the average squared Euclidean distance between corresponding paired C-alpha atoms"
      ],
      "correct": 3,
      "explanation": "RMSD = sqrt( (1/N) * sum( ||v_i - w_i||^2 ) ) calculates the average Euclidean distance between aligned atoms (typically C-alpha backbone atoms) after optimal rigid-body superposition.",
      "topic": "Structural Bioinformatics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-059",
      "question": "In molecular docking scoring functions, what does the scoring function primarily attempt to approximate?",
      "options": [
        "The Gibbs free energy of binding (delta G_bind) between the receptor and ligand",
        "The rate of enzyme-substrate catalysis (kcat)",
        "The solubility of the ligand in pure water",
        "The thermal melting temperature (Tm) of the receptor"
      ],
      "correct": 0,
      "explanation": "Docking scoring functions (physics-based, empirical, or knowledge-based) estimate the binding free energy (delta G_bind = delta H - T * delta S) to rank ligand poses and identify compounds with high binding affinity (low dissociation constant Kd).",
      "topic": "Computational Drug Design",
      "difficulty": "Hard"
    },
    {
      "id": "BI-060",
      "question": "In classical molecular dynamics (MD) simulations, how are atomic trajectories calculated over time?",
      "options": [
        "By calculating electronic wavefunctions via ab initio quantum electrodynamics at every femtosecond",
        "By randomly rearranging atom coordinates using a Poisson process",
        "By iteratively solving Newton's second law of motion (F = m * a) using numerical integration algorithms (such as the Verlet algorithm)",
        "By projecting electron density maps onto crystallographic lattices"
      ],
      "correct": 2,
      "explanation": "Molecular dynamics evaluates forces on each atom from the negative gradient of empirical potential energy functions (F_i = -grad_i V) and integrates Newton's equations of motion numerically in small discrete time steps (typically 1-2 femtoseconds).",
      "topic": "Molecular Dynamics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-061",
      "question": "Which of the following is a widely used empirical molecular mechanics force field for biological macromolecules?",
      "options": [
        "BLAST2",
        "Bowtie",
        "Pfam",
        "AMBER"
      ],
      "correct": 3,
      "explanation": "AMBER (Assisted Model Building with Energy Refinement), CHARMM, GROMOS, and OPLS are standard molecular mechanics force fields that parametrize bonded and non-bonded interactions in biomolecular simulations.",
      "topic": "Molecular Dynamics",
      "difficulty": "Medium"
    },
    {
      "id": "BI-062",
      "question": "In molecular dynamics simulations, why is the typical integration time step restricted to 1 or 2 femtoseconds (fs)?",
      "options": [
        "Because computers cannot represent numbers smaller than a femtosecond",
        "To accurately resolve the fastest molecular motions, specifically covalent bond vibrations involving hydrogen atoms (C-H, O-H, N-H)",
        "Because larger time steps violate the Pauli exclusion principle",
        "To prevent the solvent water molecules from boiling immediately"
      ],
      "correct": 1,
      "explanation": "High-frequency stretching vibrations of covalent bonds involving light hydrogen atoms occur on a timescale of ~10 femtoseconds. To maintain numerical stability in integration algorithms, the time step must be significantly shorter than the fastest periodic motion (typically 1-2 fs).",
      "topic": "Molecular Dynamics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-063",
      "question": "In biological network analysis, what does the 'degree' of a node represent?",
      "options": [
        "The number of direct edges (connections) incident to that node",
        "The 3D rotational angle of the protein backbone",
        "The shortest path length from that node to the root",
        "The expression level of the corresponding mRNA"
      ],
      "correct": 0,
      "explanation": "In graph theory and network biology, node degree (k) is the total number of connections (edges) linking that node to other nodes in the network. Nodes with exceptionally high degree are termed 'hubs.'",
      "topic": "Systems Biology",
      "difficulty": "Medium"
    },
    {
      "id": "BI-064",
      "question": "Biological molecular networks (e.g., protein-protein interaction networks) typically exhibit 'scale-free' topology, meaning their degree distribution follows:",
      "options": [
        "A uniform flat distribution",
        "A Gaussian bell curve",
        "A Poisson distribution",
        "A power-law distribution (P(k) ~ k^(-gamma))"
      ],
      "correct": 3,
      "explanation": "Scale-free networks follow a power-law degree distribution P(k) ~ k^(-gamma), where the vast majority of nodes have few connections while a tiny fraction of nodes ('hubs') possess an extraordinarily large number of links, conferring robustness against random perturbations.",
      "topic": "Systems Biology",
      "difficulty": "Hard"
    },
    {
      "id": "BI-065",
      "question": "In genome-scale metabolic modeling, Flux Balance Analysis (FBA) calculates metabolic flux distributions by assuming:",
      "options": [
        "A pseudo-steady state where internal metabolite concentrations do not change over time (S * v = 0)",
        "Chaotic non-linear oscillations across all intermediates",
        "Complete absence of all inhibitory enzyme kinetics",
        "Infinite supply of all metabolic precursors"
      ],
      "correct": 0,
      "explanation": "FBA constructs a stoichiometric matrix S (metabolites x reactions) and assumes a pseudo-steady state (dC/dt = S * v = 0), allowing linear programming optimization of a defined biological objective function (e.g., maximizing biomass production).",
      "topic": "Systems Biology",
      "difficulty": "Hard"
    },
    {
      "id": "BI-066",
      "question": "Which unsupervised clustering algorithm partitions biological expression profiles into a pre-specified number of clusters (k) by minimizing within-cluster sum of squares?",
      "options": [
        "Support Vector Machine (SVM)",
        "K-means clustering",
        "Random Forest",
        "Linear Discriminant Analysis"
      ],
      "correct": 1,
      "explanation": "K-means is an iterative partitioning algorithm that randomly seeds k centroids, assigns each observation to its nearest centroid, and recalculates centroids until convergence, minimizing within-cluster variance.",
      "topic": "Gene Expression Analysis",
      "difficulty": "Medium"
    },
    {
      "id": "BI-067",
      "question": "In microarray and RNA-Seq data analysis, what dimensionality reduction technique transforms correlated gene expression variables into orthogonal, uncorrelated linear combinations?",
      "options": [
        "Markov Clustering Algorithm (MCL)",
        "Needleman-Wunsch algorithm",
        "Principal Component Analysis (PCA)",
        "BLAST clustering"
      ],
      "correct": 2,
      "explanation": "PCA computes eigenvectors and eigenvalues of the data covariance matrix, projecting high-dimensional gene expression spaces onto orthogonal principal components that capture maximal variance along the first few axes.",
      "topic": "Gene Expression Analysis",
      "difficulty": "Medium"
    },
    {
      "id": "BI-068",
      "question": "Which widely used computational tool discovers novel, unaligned sequence motifs in unaligned DNA or protein sequences using Expectation Maximization?",
      "options": [
        "MEME (Multiple EM for Motif Elicitation)",
        "Bowtie2",
        "FastQC",
        "PyMOL"
      ],
      "correct": 0,
      "explanation": "MEME applies an expectation maximization (EM) algorithm to identify recurring ungapped sequence patterns (motifs) shared across a set of unaligned sequences without requiring prior knowledge of the motif pattern.",
      "topic": "Motif Discovery",
      "difficulty": "Hard"
    },
    {
      "id": "BI-069",
      "question": "In computational drug discovery, what does Lipinski's 'Rule of Five' predict regarding a small chemical compound?",
      "options": [
        "Its covalent binding efficiency to catalytic cysteines",
        "Its likelihood of having good oral bioavailability and drug-likeness",
        "Its exact 3D docking free energy",
        "Its rate of metabolic excretion in human bile"
      ],
      "correct": 1,
      "explanation": "Lipinski's Rule of Five states that poor oral absorption is likely when: MW > 500 Da, LogP > 5, H-bond donors > 5, and H-bond acceptors > 10.",
      "topic": "Chemoinformatics",
      "difficulty": "Medium"
    },
    {
      "id": "BI-070",
      "question": "In chemical informatics, what linear alphanumeric notation system encodes 2D molecular chemical structures as human-readable ASCII strings?",
      "options": [
        "FASTA",
        "GenBank",
        "SMILES (Simplified Molecular Input Line Entry System)",
        "SAM"
      ],
      "correct": 2,
      "explanation": "SMILES (e.g., 'CCO' for ethanol, 'c1ccccc1' for benzene) represents molecular graphs including atoms, bonds, branching, aromaticity, and stereochemistry using compact ASCII strings.",
      "topic": "Chemoinformatics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-071",
      "question": "In a Ramachandran plot, in which quadrant do canonical right-handed alpha-helices predominantly cluster?",
      "options": [
        "Top-left quadrant (negative phi, positive psi)",
        "Top-right quadrant (positive phi, positive psi)",
        "Bottom-right quadrant (positive phi, negative psi)",
        "Bottom-left quadrant (negative phi, negative psi)"
      ],
      "correct": 3,
      "explanation": "Right-handed alpha-helices typically exhibit backbone dihedral angles around phi = -57 degrees and psi = -47 degrees, locating them in the lower-left quadrant of the Ramachandran plot. Beta-sheets cluster in the upper-left quadrant (negative phi, positive psi).",
      "topic": "Structural Bioinformatics",
      "difficulty": "Medium"
    },
    {
      "id": "BI-072",
      "question": "Why can the amino acid Glycine adopt conformational angles in Ramachandran plot regions that are strictly disallowed for all other 19 standard amino acids?",
      "options": [
        "Its side chain forms covalent disulfide bridges with adjacent residues",
        "Its side chain is a single hydrogen atom, minimizing steric clashes with neighboring backbone atoms",
        "Its peptide bond exists exclusively in the cis configuration",
        "It has an exceptionally bulky imidazole ring"
      ],
      "correct": 1,
      "explanation": "Because Glycine has only a hydrogen atom as its side chain (R = H), it lacks a beta-carbon atom. This absence of steric clash allows Glycine to sample broad conformational regions across all quadrants of the Ramachandran map.",
      "topic": "Structural Bioinformatics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-073",
      "question": "What term describes the conserved order and spatial arrangement of genes along chromosome segments between divergent biological species?",
      "options": [
        "Polyploidy",
        "Heteroplasmy",
        "Pseudogenization",
        "Synteny"
      ],
      "correct": 3,
      "explanation": "Synteny refers to the preservation of co-localized genes on corresponding chromosomes across different species, reflecting shared evolutionary descent from a common ancestral chromosomal block.",
      "topic": "Comparative Genomics",
      "difficulty": "Medium"
    },
    {
      "id": "BI-074",
      "question": "In evolutionary genomics, what does a non-synonymous to synonymous substitution rate ratio (Ka/Ks or dN/dS) greater than 1.0 (dN/dS > 1) indicate?",
      "options": [
        "Positive (diversifying/Darwinian) selection driving amino acid diversification",
        "Purifying (negative) selection preserving the ancestral sequence",
        "Neutral evolution with no selection pressure",
        "Pseudogene decay due to nonsense mutations"
      ],
      "correct": 0,
      "explanation": "When dN/dS = 1, substitutions accumulate neutrally. When dN/dS < 1, purifying selection eliminates deleterious amino acid changes. When dN/dS > 1, positive selection actively favors amino acid alterations that confer adaptive advantages.",
      "topic": "Comparative Genomics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-075",
      "question": "In eukaryotic genome annotation, which software tool is a standard ab initio gene predictor utilizing Generalized Hidden Markov Models (GHMMs)?",
      "options": [
        "BLASTp",
        "Trimmomatic",
        "GENSCAN",
        "Clustal Omega"
      ],
      "correct": 2,
      "explanation": "GENSCAN (Burge & Karlin) uses explicit state-duration Hidden Markov Models to predict eukaryotic gene structures, including promoters, exon-intron boundaries, splice sites, and polyadenylation signals.",
      "topic": "Gene Annotation",
      "difficulty": "Medium"
    },
    {
      "id": "BI-076",
      "question": "What algorithm serves as the heuristic basis of the FASTA sequence comparison program to rapidly find regions of similarity?",
      "options": [
        "Global dynamic programming with zero gap penalty",
        "Lookup table hashing of short word tuples (ktup) to identify diagonal matches",
        "Neural network classification of hydropathy plots",
        "Monte Carlo simulation of simulated annealing"
      ],
      "correct": 1,
      "explanation": "FASTA uses a lookup table (hashing) technique based on small word lengths (ktup = 1-2 for proteins, 4-6 for DNA) to find shared exact word matches that lie on the same diagonal in a dot-plot matrix, followed by joining and local alignment.",
      "topic": "Sequence Search",
      "difficulty": "Medium"
    },
    {
      "id": "BI-077",
      "question": "Which resource is the primary database for experimentally determined transcription factor binding profiles represented as Position Weight Matrices (PWMs)?",
      "options": [
        "PDB",
        "RefSeq",
        "JASPAR",
        "OMIM"
      ],
      "correct": 2,
      "explanation": "JASPAR is the premier open-access database of curated, non-redundant transcription factor binding profiles derived from SELEX and ChIP-seq experiments, represented as Position Frequency and Weight Matrices.",
      "topic": "Biological Databases",
      "difficulty": "Medium"
    },
    {
      "id": "BI-078",
      "question": "Which computational tool predicts whether a non-synonymous single nucleotide variant (missense mutation) affects protein function based on sequence conservation and BLOSUM scores?",
      "options": [
        "BWA-MEM",
        "STAR",
        "FastQC",
        "SIFT (Sorting Intolerant From Tolerant)"
      ],
      "correct": 3,
      "explanation": "SIFT predicts whether an amino acid substitution affects protein function based on sequence homology and the physical properties of amino acids, classifying variants as 'tolerated' or 'damaging.' PolyPhen-2 also uses structural features.",
      "topic": "Variant Analysis",
      "difficulty": "Hard"
    },
    {
      "id": "BI-079",
      "question": "What type of alignment scoring matrix is specifically customized for comparing transmembrane protein sequences that reside in hydrophobic lipid bilayers?",
      "options": [
        "PHAT (Predicting Hydrophobic and Transmembrane) matrix",
        "PAM250",
        "BLOSUM62",
        "Identity matrix"
      ],
      "correct": 0,
      "explanation": "Standard matrices (BLOSUM, PAM) were derived from soluble globular proteins. Specialized matrices like PHAT and JTT-TM are optimized for the unique substitution frequencies observed in hydrophobic transmembrane segments.",
      "topic": "Sequence Alignment",
      "difficulty": "Medium"
    },
    {
      "id": "BI-080",
      "question": "Which high-throughput bioinformatics pipeline tool is widely used for peak calling in ChIP-Seq (Chromatin Immunoprecipitation Sequencing) data?",
      "options": [
        "Velvet",
        "BLASTx",
        "MACS (Model-based Analysis of ChIP-Seq)",
        "ClustalW"
      ],
      "correct": 2,
      "explanation": "MACS models the shift size of sequencing tags, dynamically models local Poisson background noise across the genome, and accurately identifies statistically significant enriched binding regions (peaks).",
      "topic": "Epigenomics & Functional Genomics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-081",
      "question": "In 16S rRNA amplicon sequencing bioinformatics, what is the term for grouping sequencing reads sharing >=97% sequence identity into taxonomic proxy units?",
      "options": [
        "Open Reading Frames (ORFs)",
        "Single Nucleotide Polymorphisms (SNPs)",
        "Contigs",
        "Operational Taxonomic Units (OTUs)"
      ],
      "correct": 3,
      "explanation": "Operational Taxonomic Units (OTUs) cluster 16S rRNA amplicon sequences at a defined identity threshold (conventionally 97% for bacterial species proxy), though newer pipelines increasingly adopt exact Amplicon Sequence Variants (ASVs).",
      "topic": "Metagenomics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-082",
      "question": "Which metagenomic taxonomic profiling tool classifies reads rapidly by matching k-mers against a database using an exact match lowest common ancestor (LCA) approach?",
      "options": [
        "Modeller",
        "Kraken",
        "AutoDock",
        "EMBOSS Water"
      ],
      "correct": 1,
      "explanation": "Kraken and Kraken 2 achieve ultra-fast taxonomic classification by querying short k-mers against a pre-computed database and mapping them to the lowest common ancestor (LCA) in the NCBI taxonomic tree.",
      "topic": "Metagenomics",
      "difficulty": "Medium"
    },
    {
      "id": "BI-083",
      "question": "In the GATK Best Practices workflow for germline short variant discovery, what step is performed immediately after read alignment to eliminate optical and PCR amplification artifacts?",
      "options": [
        "Duplicate marking (e.g., MarkDuplicates)",
        "Variant filtering",
        "Local sequence alignment",
        "Base quality clipping"
      ],
      "correct": 0,
      "explanation": "MarkDuplicates identifies reads that originate from the identical original DNA molecule during library PCR amplification or optical flow cell duplication, flagging them so they do not artificially inflate variant allele counts.",
      "topic": "Next-Generation Sequencing",
      "difficulty": "Hard"
    },
    {
      "id": "BI-084",
      "question": "Which database categorizes proteins into orthologous groups across major evolutionary lineages to facilitate functional annotation and phylogenetic profiling?",
      "options": [
        "miRBase",
        "dbSNP",
        "ArrayExpress",
        "COG (Clusters of Orthologous Groups)"
      ],
      "correct": 3,
      "explanation": "The COG (and eggNOG) database classifies proteins into orthologous clusters across prokaryotic and eukaryotic genomes, delineating functional categories (e.g., energy production, translation, cell wall biogenesis).",
      "topic": "Functional Annotation",
      "difficulty": "Medium"
    },
    {
      "id": "BI-085",
      "question": "In pairwise sequence alignment, dynamic programming exhibits what computational time complexity for two sequences of lengths m and n?",
      "options": [
        "O(m * n)",
        "O(m + n)",
        "O(log(m * n))",
        "O(2^(m + n))"
      ],
      "correct": 0,
      "explanation": "Standard dynamic programming algorithms (Needleman-Wunsch and Smith-Waterman) compute a matrix of dimensions (m + 1) x (n + 1), requiring O(m * n) computational operations and O(m * n) memory space (or O(min(m, n)) space via Hirschberg's algorithm).",
      "topic": "Bioinformatics Algorithms",
      "difficulty": "Hard"
    },
    {
      "id": "BI-086",
      "question": "What program is the standard molecular graphics software used for interactive 3D visualization and publication-quality rendering of macromolecular structures?",
      "options": [
        "BLAST",
        "PyMOL",
        "Bowtie",
        "Salmon"
      ],
      "correct": 1,
      "explanation": "PyMOL is a leading open-source molecular visualization system widely used in structural biology to inspect, analyze, and produce high-resolution renderings of 3D macromolecular coordinate sets.",
      "topic": "Structural Bioinformatics",
      "difficulty": "Medium"
    },
    {
      "id": "BI-087",
      "question": "Which dynamic programming algorithm is used to predict optimal secondary structures of single-stranded RNA molecules by minimizing free energy (MFE)?",
      "options": [
        "Viterbi algorithm",
        "Dijkstra algorithm",
        "Zuker algorithm",
        "Boyer-Moore algorithm"
      ],
      "correct": 2,
      "explanation": "The Zuker algorithm (implemented in mfold and ViennaRNA) uses dynamic programming to calculate the minimum free energy (MFE) secondary structure of an RNA molecule based on nearest-neighbor thermodynamic parameters.",
      "topic": "RNA Bioinformatics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-088",
      "question": "Which non-canonical base pair is the most common thermodynamic 'wobble' base pair observed in biological RNA secondary structures?",
      "options": [
        "G-U pair",
        "A-C pair",
        "C-T pair",
        "G-A pair"
      ],
      "correct": 0,
      "explanation": "The G-U wobble base pair is a stable non-Watson-Crick base pair found abundantly in tRNAs, rRNAs, and ribozymes, stabilized by two hydrogen bonds without major distortion to the A-form RNA helix.",
      "topic": "RNA Bioinformatics",
      "difficulty": "Medium"
    },
    {
      "id": "BI-089",
      "question": "Which specialized repository serves as the primary microRNA database, cataloging hairpin precursor and mature miRNA sequences?",
      "options": [
        "Pfam",
        "miRBase",
        "CATH",
        "GEO"
      ],
      "correct": 1,
      "explanation": "miRBase is the definitive central online repository for microRNA nomenclature, sequence data, annotation, and target gene predictions.",
      "topic": "Biological Databases",
      "difficulty": "Medium"
    },
    {
      "id": "BI-090",
      "question": "In the CATH protein structural classification database, what hierarchical level sits immediately below 'Class' and defines secondary structure shape and connectivity?",
      "options": [
        "Topology (Fold)",
        "Homologous Superfamily",
        "Architecture",
        "Sequence Family"
      ],
      "correct": 2,
      "explanation": "The CATH hierarchy organizes domains into: Class (C, secondary structure content), Architecture (A, spatial arrangement), Topology (T, fold and connectivity), and Homologous Superfamily (H, shared evolutionary origin).",
      "topic": "Structural Classification",
      "difficulty": "Hard"
    },
    {
      "id": "BI-091",
      "question": "In the SCOP (Structural Classification of Proteins) database, proteins sharing significant sequence similarity and clear common evolutionary ancestry are grouped together at which level?",
      "options": [
        "Superfamily",
        "Fold",
        "Class",
        "Family"
      ],
      "correct": 3,
      "explanation": "In SCOP, the 'Family' level groups proteins with >=30% sequence identity or unequivocal structural/functional conservation indicating clear evolutionary descent. 'Superfamilies' group families with lower sequence identity but shared structural/functional motifs.",
      "topic": "Structural Classification",
      "difficulty": "Medium"
    },
    {
      "id": "BI-092",
      "question": "In single-cell RNA sequencing (scRNA-Seq) bioinformatics, what non-linear dimensionality reduction technique is widely used to visualize cell cluster heterogeneity in 2D space?",
      "options": [
        "Smith-Waterman alignment",
        "UMAP (Uniform Manifold Approximation and Projection)",
        "Clustal Omega",
        "BLASTn"
      ],
      "correct": 1,
      "explanation": "UMAP and t-SNE are standard non-linear manifold learning algorithms used in scRNA-Seq to project high-dimensional gene expression matrices into 2D or 3D embeddings while preserving local and global cluster structures.",
      "topic": "Single-Cell Bioinformatics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-093",
      "question": "In scRNA-Seq libraries, what molecular barcodes are incorporated to count original individual mRNA molecules and eliminate PCR amplification bias?",
      "options": [
        "Restriction site tags",
        "Kozak sequences",
        "Poly-A tracts",
        "Unique Molecular Identifiers (UMIs)"
      ],
      "correct": 3,
      "explanation": "UMIs are short, random oligonucleotide barcodes appended to individual cDNA molecules prior to PCR. Counting distinct UMIs per gene per cell provides an absolute count of original transcripts, unaffected by PCR duplication.",
      "topic": "Single-Cell Bioinformatics",
      "difficulty": "Medium"
    },
    {
      "id": "BI-094",
      "question": "What statistical criterion is commonly used to select the best-fitting nucleotide or amino acid substitution model for a given alignment dataset?",
      "options": [
        "Akaike Information Criterion (AIC)",
        "E-value",
        "Bit score",
        "Q-score"
      ],
      "correct": 0,
      "explanation": "Software like jModelTest and ModelTest-NG use the Akaike Information Criterion (AIC) or Bayesian Information Criterion (BIC) to balance model likelihood against parameter complexity, penalizing over-parameterized substitution models.",
      "topic": "Phylogenetics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-095",
      "question": "In shotgun tandem mass spectrometry (MS/MS) proteomics, which search engine matches experimental fragment ion spectra against theoretical peptide spectra in silico?",
      "options": [
        "Bowtie2",
        "FastQC",
        "SEQUEST",
        "GATK"
      ],
      "correct": 2,
      "explanation": "SEQUEST (developed by Jimmy Eng and John Yates) cross-correlates experimental tandem mass spectra (MS/MS) with theoretical fragmentation spectra predicted from protein sequence databases, calculating a cross-correlation score (Xcorr).",
      "topic": "Proteomics Bioinformatics",
      "difficulty": "Hard"
    },
    {
      "id": "BI-096",
      "question": "In mass spectrometry-based peptide identification, what cleavage enzyme is most commonly used due to its high specificity for cleaving at the C-terminus of Lysine and Arginine?",
      "options": [
        "Pepsin",
        "Chymotrypsin",
        "Proteinase K",
        "Trypsin"
      ],
      "correct": 3,
      "explanation": "Trypsin cleaves specifically at the C-terminus of basic residues (Lysine and Arginine, except when followed by Proline), producing peptides of ideal length (8-25 residues) with a basic C-terminus favorable for positive-mode ESI-MS ionization.",
      "topic": "Proteomics Bioinformatics",
      "difficulty": "Medium"
    },
    {
      "id": "BI-097",
      "question": "Which algorithmic approach allows the exact Needleman-Wunsch global alignment of two sequences to be computed in linear space O(min(m, n)) rather than quadratic space?",
      "options": [
        "Hirschberg's divide-and-conquer algorithm",
        "Kruskal's algorithm",
        "Prim's algorithm",
        "Floyd-Warshall algorithm"
      ],
      "correct": 0,
      "explanation": "Hirschberg's algorithm combines dynamic programming with divide-and-conquer, computing optimal global alignments in O(m * n) time while reducing memory consumption from O(m * n) to O(min(m, n)), making large alignments computationally tractable.",
      "topic": "Bioinformatics Algorithms",
      "difficulty": "Hard"
    },
    {
      "id": "BI-098",
      "question": "What web-based visual interactive tool developed by UC Santa Cruz enables researchers to browse genomic coordinates, annotations, ENCODE tracks, and evolutionary conservation?",
      "options": [
        "PubMed",
        "UCSC Genome Browser",
        "PDB",
        "Swiss-Model"
      ],
      "correct": 1,
      "explanation": "The UCSC Genome Browser provides a graphical interface for visualizing genomic assemblies alongside comprehensive annotation tracks (genes, ESTs, epigenetics, conservation, SNPs).",
      "topic": "Genome Browsers",
      "difficulty": "Medium"
    },
    {
      "id": "BI-099",
      "question": "What standard XML-based format was developed by the computational systems biology community to exchange and represent mathematical models of biochemical networks?",
      "options": [
        "FASTA",
        "GenBank",
        "SBML (Systems Biology Markup Language)",
        "SAM"
      ],
      "correct": 2,
      "explanation": "SBML (Systems Biology Markup Language) is an open, software-independent XML-based format for exchanging, simulating, and storing biochemical networks, enzyme kinetic models, and signaling pathways.",
      "topic": "Systems Biology",
      "difficulty": "Hard"
    },
    {
      "id": "BI-100",
      "question": "What type of genomic variation involves differences in the number of copies of a particular genomic DNA region (typically >1 kb in size) between individual genomes?",
      "options": [
        "Single Nucleotide Polymorphism (SNP)",
        "Microsatellite stutter",
        "Okazaki fragment",
        "Copy Number Variation (CNV)"
      ],
      "correct": 3,
      "explanation": "Copy Number Variations (CNVs) are structural genomic alterations where sections of the genome (ranging from 1 kilobase to several megabases) are duplicated or deleted, playing key roles in phenotypic diversity and genetic disease susceptibility.",
      "topic": "Genomic Variation",
      "difficulty": "Medium"
    }
  ]
};
