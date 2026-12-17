/**
 * BioBuddy - Genomics Question Bank
 * Exactly 100 Beginner-Friendly, Clear & Practical MCQs
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["genomics"] = {
  "subjectId": "genomics",
  "subjectName": "Genomics",
  "category": "Computational & Bioethics",
  "total": 100,
  "questions": [
    {
      "id": "GNM-001",
      "question": "In Illumina Sequencing-by-Synthesis (SBS), what ensures only one nucleotide is added per cycle?",
      "options": [
        "Irreversible 2',3'-dideoxynucleotide (ddNTP)",
        "Reversible 3'-OH blocker with a cleavable fluorophore",
        "Phosphorothioate DNA backbone",
        "Photo-cleavable biotin on DNA polymerase"
      ],
      "correct": 1,
      "explanation": "Illumina SBS uses reversible terminators with a chemically removable blocking group on the 3'-OH of dNTPs and a cleavable fluorophore. After optical imaging, enzymatic or chemical cleavage restores the 3'-OH for the subsequent cycle.",
      "topic": "Next-Generation Sequencing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-002",
      "question": "What nanoscale chamber in PacBio SMRT sequencing restricts optical observation to a single polymerase?",
      "options": [
        "Microfluidic polydimethylsiloxane (PDMS) droplet chamber",
        "Flow cell etched with patterned nanowells",
        "Zero-Mode Waveguide (ZMW)",
        "Surface acoustic wave quartz transducer"
      ],
      "correct": 2,
      "explanation": "PacBio SMRT technology relies on Zero-Mode Waveguides (ZMWs)—nanometer-scale metallic wells whose diameter is smaller than the wavelength of excitation light, illuminating only zeptoliter volumes at the well bottom where a single polymerase operates.",
      "topic": "Third-Generation Sequencing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-003",
      "question": "How does Oxford Nanopore sequencing identify DNA bases as a single strand passes through a pore?",
      "options": [
        "Measuring characteristic changes in ionic electrical current",
        "Detecting pH drops from released hydrogen ions",
        "Laser excitation of base-conjugated fluorophores",
        "Recording mass spectrometry spectra at the pore exit"
      ],
      "correct": 0,
      "explanation": "In Oxford Nanopore sequencing, an applied voltage drives single-stranded DNA/RNA through a biological protein nanopore. As distinct k-mers occlude the pore aperture, they cause characteristic shifts in ionic current that are basecalled into sequences.",
      "topic": "Nanopore Sequencing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-004",
      "question": "In de novo genome assembly, de Bruijn graph assemblers construct contigs by finding which path?",
      "options": [
        "Kruskal's minimum spanning tree",
        "Hamiltonian path visiting every vertex once",
        "Dijkstra's shortest path between telomeres",
        "Eulerian path visiting every k-mer edge once"
      ],
      "correct": 3,
      "explanation": "De Bruijn graphs represent (k-1)-mers as vertices and k-mers as directed edges. Finding the assembled sequence corresponds to finding an Eulerian path (visiting each edge once), which is computationally efficient (polynomial time) compared to the NP-complete Hamiltonian path.",
      "topic": "Genome Assembly",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-005",
      "question": "If a de novo genome assembly has an N50 of 4.5 Megabases (Mb), what does this statistical metric specifically signify?",
      "options": [
        "50% of the assembled genome is in contigs >= 4.5 Mb",
        "The mean length of all contigs is 4.5 Mb",
        "Exactly 50 contigs are longer than 4.5 Mb",
        "The single largest contig is 4.5 Mb"
      ],
      "correct": 0,
      "explanation": "N50 is a weighted median statistic: when contigs are sorted in descending order of length, N50 is the length of the shortest contig in the minimal set whose cumulative length represents at least 50% of the total assembly size.",
      "topic": "Assembly Metrics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-006",
      "question": "In Whole-Genome Bisulfite Sequencing (WGBS) for DNA methylation mapping, sodium bisulfite treatment chemically converts:",
      "options": [
        "Guanines to 8-oxoguanines to highlight CpG island boundaries",
        "5-methylcytosines to thymines, while unmethylated cytosines remain intact",
        "Adenines to hypoxanthines, preserving all pyrimidine bases unaltered",
        "Unmethylated cytosines to uracils, while 5-methylcytosines remain intact"
      ],
      "correct": 3,
      "explanation": "Sodium bisulfite selectively deaminates unmethylated cytosines into uracil (which read as thymine during PCR and sequencing), while methylated cytosines (5-mC) are protected from deamination and remain as cytosine, enabling single-base resolution epigenomic profiling.",
      "topic": "Epigenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-007",
      "question": "A Phred quality score of Q30 assigned to a base call corresponds to which error probability and accuracy percentage?",
      "options": [
        "1 in 100 error probability (99.0% accuracy)",
        "1 in 1,000 error probability (99.9% accuracy)",
        "1 in 10,000 error probability (99.99% accuracy)",
        "1 in 10 error probability (90.0% accuracy)"
      ],
      "correct": 1,
      "explanation": "Phred score Q is defined as Q = -10 * log10(P). For Q30, -10 * log10(P) = 30, so log10(P) = -3 and P = 10^(-3) = 0.001 (1 in 1,000 chance of an incorrect base call, or 99.9% accuracy).",
      "topic": "Sequencing Quality",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-008",
      "question": "In comparative genomics, what term describes the conserved order of homologous genes along chromosomes?",
      "options": [
        "Orthology",
        "Homoplasy",
        "Synteny",
        "Paralogy"
      ],
      "correct": 2,
      "explanation": "Synteny describes gene loci occurring on the same chromosome in different species; when the relative linear ordering of these orthologous genes is strictly conserved, it is termed collinearity or conserved syntenic blocks.",
      "topic": "Comparative Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-009",
      "question": "In the standard 9-column Generic Feature Format version 3 (GFF3) used to annotate genomic coordinates, column 4 and column 5 specify:",
      "options": [
        "The Phred quality score and sequencing coverage depth",
        "0-based half-open start and end coordinates of the genomic feature",
        "1-based inclusive start and end coordinates of the genomic feature",
        "The transcript orientation strand (+ / -) and codon reading frame phase"
      ],
      "correct": 2,
      "explanation": "GFF3 uses 1-based, fully closed (inclusive) integer coordinates for both start (column 4) and end (column 5) positions, unlike the 0-based, half-open coordinate system employed by the BED format.",
      "topic": "Genomic File Formats",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-010",
      "question": "What standard genome-wide significance p-value threshold is used in human GWAS to correct for multiple testing?",
      "options": [
        "p < 5 x 10^(-8)",
        "p < 0.05",
        "p < 1 x 10^(-3)",
        "p < 0.001"
      ],
      "correct": 0,
      "explanation": "To account for approximately 1 million independent linkage disequilibrium blocks across the human genome, the Bonferroni multiple testing correction yields α = 0.05 / 1,000,000 = 5 x 10^(-8), the established threshold depicted in Manhattan plots.",
      "topic": "GWAS",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-011",
      "question": "In pan-genome analysis of bacterial species, what is the 'core genome'?",
      "options": [
        "The smallest synthetic bacterial genome",
        "Strain-specific genes acquired by horizontal transfer",
        "Non-coding regulatory and tRNA genes only",
        "Genes shared by all (or nearly all) strains of a species"
      ],
      "correct": 3,
      "explanation": "A pan-genome consists of the 'core genome' (genes present in all isolates, typically responsible for essential household functions) and the 'accessory/dispensable genome' (genes present in some or single strains, conveying niche adaptations).",
      "topic": "Pan-Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-012",
      "question": "What is the primary technical advantage of Circular Consensus Sequencing (PacBio HiFi reads) over standard continuous long reads (CLR)?",
      "options": [
        "It eliminates the need for fluorescent nucleotide analogs entirely",
        "By repeatedly sequencing a circularized hairpin-ligated template",
        "It allows sequencing without using any DNA polymerase enzymes",
        "It doubles the sequencing read length to over 2 Megabases"
      ],
      "correct": 1,
      "explanation": "HiFi sequencing ligates hairpin adapters (SMRTbells) to double-stranded DNA fragments (15-25 kb). The polymerase traverses the circular template multiple times; because SMRT errors are stochastic, consensus alignment of passes achieves >Q30 accuracy.",
      "topic": "Third-Generation Sequencing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-013",
      "question": "How does metagenomic binning group assembled contigs into Metagenome-Assembled Genomes (MAGs)?",
      "options": [
        "Capillary electrophoresis by contig length",
        "BLAST alignment strictly against E. coli K-12",
        "SDS extraction and isoelectric focusing",
        "Tetranucleotide composition and differential coverage across samples"
      ],
      "correct": 3,
      "explanation": "Metagenomic binning tools (MetaBAT2, MaxBin2) group contigs into candidate microbial genomes (MAGs) utilizing intrinsic sequence composition (tetranucleotide frequency signatures) paired with differential coverage depth across multiple biological samples.",
      "topic": "Metagenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-014",
      "question": "Which technique uses crosslinking, proximity ligation, and sequencing to map 3D chromatin interactions?",
      "options": [
        "ATAC-Seq",
        "Hi-C",
        "ChIP-Seq",
        "RNA-Seq"
      ],
      "correct": 1,
      "explanation": "Hi-C captures genome-wide three-dimensional spatial proximity by fixing interacting chromatin regions in situ with formaldehyde, digesting with restriction enzymes, marking ends with biotin, ligating adjacent fragments, and sequencing ligation junctions.",
      "topic": "3D Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-015",
      "question": "Which genomic variant class includes deletions, duplications, and inversions of 50 bp or larger?",
      "options": [
        "Microsatellite short tandem repeats (STRs)",
        "Single Nucleotide Polymorphisms (SNPs)",
        "Structural Variants (SVs)",
        "Single-base transitions and transversions"
      ],
      "correct": 2,
      "explanation": "Structural variants (SVs) are formally defined by the genomics community as alterations affecting segments of DNA ≥50 base pairs in size, comprising copy number variations (CNVs), balanced inversions, and inter-chromosomal translocations.",
      "topic": "Structural Variation",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-016",
      "question": "In modern Illumina 1.8+ FASTQ files, which ASCII offset encodes Phred quality scores?",
      "options": [
        "Phred+33 using ASCII characters from '!' through '~'",
        "Phred+0 using raw decimal integer strings separated by spaces",
        "Phred+128 using extended ASCII graphical symbols",
        "Phred+64 using ASCII characters from '@' through 'h'"
      ],
      "correct": 0,
      "explanation": "Modern Illumina (v1.8+) and Sanger FASTQ formats use Phred+33 encoding, where the ASCII value of the character minus 33 equals the Phred quality score Q (ranging from 0 to 93, represented by characters '!' [ASCII 33] to '~' [ASCII 126]). Early Illumina (v1.3-1.7) utilized Phred+64.",
      "topic": "Next-Generation Sequencing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-017",
      "question": "In Illumina Nextera library prep, what two reactions does hyperactive Tn5 transposase perform simultaneously?",
      "options": [
        "Restriction digestion and dephosphorylation",
        "DNA fragmentation and adapter ligation (tagmentation)",
        "DNA unwinding and RNA primer synthesis",
        "3'->5' exonuclease chewing and overhang fill-in"
      ],
      "correct": 1,
      "explanation": "Tagmentation utilizes a hyperactive derivative of the Tn5 transposase pre-loaded with synthetic sequencing adapters. In a single enzymatic step, Tn5 fragments double-stranded target DNA while simultaneously attaching the adapter oligonucleotides to the 5' ends of the cleavage fragments.",
      "topic": "Library Preparation",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-018",
      "question": "Why are Unique Molecular Identifiers (UMIs) attached to DNA fragments before PCR in deep sequencing?",
      "options": [
        "To degrade mitochondrial DNA with Cas9",
        "To act as reversible fluorescent terminators",
        "To distinguish true low-frequency variants from PCR duplicates/errors",
        "To circularize templates for rolling-circle amplification"
      ],
      "correct": 2,
      "explanation": "Unique Molecular Identifiers (UMIs) are short random degenerate oligonucleotide tags attached to unique original DNA fragments prior to PCR. Bioinformatic grouping of reads sharing the same UMI allows consensus generation, filtering out stochastic PCR errors and accurately quantifying true low-frequency somatic variants without amplification bias.",
      "topic": "Next-Generation Sequencing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-019",
      "question": "In dUTP strand-specific RNA-Seq, how is the second cDNA strand selectively removed before PCR?",
      "options": [
        "Uracil-DNA glycosylase degrades the dUTP-labeled second strand",
        "5'-cap biotinylation blocks second-strand ligation",
        "Terminal transferase adds a poly-C tail to antisense RNA",
        "Reverse transcriptase uses phosphorothioate dNTPs"
      ],
      "correct": 0,
      "explanation": "In the dUTP method, second-strand cDNA synthesis replaces dTTP with dUTP. Prior to PCR amplification, Uracil-DNA Glycosylase (UDG) degrades the dUTP-marked second strand. Consequently, only the first cDNA strand (which reflects the original RNA polarity) serves as a template for PCR, preserving strand orientation.",
      "topic": "Transcriptomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-020",
      "question": "In the SAM/BAM alignment bitwise FLAG field, what alignment status does the hexadecimal bit flag 0x4 (decimal 4) represent?",
      "options": [
        "The read is paired in sequencing",
        "The read is a PCR or optical duplicate",
        "The read is mapped to the reverse strand",
        "The read itself is unmapped"
      ],
      "correct": 3,
      "explanation": "In the standard SAM/BAM specification, bitwise FLAG 0x4 (binary 000000000100) indicates that the query read itself is unmapped. In contrast, 0x1 indicates read paired, 0x2 mapped in proper pair, 0x10 reverse strand, and 0x400 PCR/optical duplicate.",
      "topic": "Genomic File Formats",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-021",
      "question": "In the BED genomic file format, how are chromStart and chromEnd coordinates indexed?",
      "options": [
        "0-based, half-open [chromStart, chromEnd)",
        "0-based, fully closed [chromStart, chromEnd]",
        "1-based, half-open [chromStart, chromEnd)",
        "1-based, fully closed [chromStart, chromEnd]"
      ],
      "correct": 0,
      "explanation": "BED files utilize a 0-based, half-open indexing convention [start, end), where chromStart is 0-based and inclusive, whereas chromEnd is exclusive. Consequently, the feature length in base pairs is simply chromEnd - chromStart.",
      "topic": "Genomic File Formats",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-022",
      "question": "In a standard Variant Call Format (VCF) file, what is the primary distinction between the INFO column and the FORMAT column?",
      "options": [
        "INFO stores quality scores; FORMAT stores reference build",
        "INFO stores error rates; FORMAT stores pathway names",
        "INFO is for structural variants; FORMAT is for SNPs",
        "INFO stores variant-level annotations; FORMAT defines sample-level genotype fields"
      ],
      "correct": 3,
      "explanation": "The INFO field in a VCF provides site-level characteristics shared across the entire variant (e.g., total read depth DP, ancestral allele AA, allele frequency AF). The FORMAT field specifies the schema (e.g., GT, AD, DP, GQ) for the subsequent columns containing individual sample-specific genotype data.",
      "topic": "Genomic File Formats",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-023",
      "question": "What technological mechanism allows the CRAM file format to achieve substantial compression efficiency over standard BAM files?",
      "options": [
        "Run-length encoding of camera pixel coordinates",
        "Reference-based compression storing only differences from a reference genome",
        "Removing all Phred quality scores and CIGAR strings",
        "Fourier transformation of DNA sequences"
      ],
      "correct": 1,
      "explanation": "CRAM utilizes reference-based compression: rather than storing the full sequence of every aligned read, it stores only the positions and base substitutions that differ from an identical external reference genome sequence, dramatically shrinking file size by 50-70% compared to BAM.",
      "topic": "Genomic File Formats",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-024",
      "question": "Why do high-throughput short-read aligners like BWA-MEM and Bowtie employ the Burrows-Wheeler Transform (BWT) alongside the FM-index?",
      "options": [
        "Exhaustive Smith-Waterman dynamic programming",
        "6-frame translation of DNA before alignment",
        "Fast exact string matching in time proportional to read length",
        "Converting reads into de Bruijn graphs"
      ],
      "correct": 2,
      "explanation": "The Burrows-Wheeler Transform, when combined with suffix arrays and auxiliary tables (the FM-index), compresses the reference genome into memory and allows exact string searches in time proportional to the length of the query read O(m), regardless of the multibillion-base size of the reference genome.",
      "topic": "Read Alignment",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-025",
      "question": "What physical signal does the ISFET sensor detect during Ion Torrent semiconductor sequencing?",
      "options": [
        "Fluorescence resonance energy transfer",
        "Pyrophosphate chemiluminescence via luciferase",
        "Release of H+ ions (pH change) during nucleotide incorporation",
        "Mechanical deflection of a cantilever"
      ],
      "correct": 2,
      "explanation": "Ion Torrent sequencing detects DNA synthesis directly using semiconductor chips. When a DNA polymerase incorporates a complementary dNTP, a single hydrogen ion (H+ proton) is released as a natural byproduct, inducing a micro-pH shift that is detected as an electrical voltage change by the underlying ISFET sensor.",
      "topic": "Next-Generation Sequencing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-026",
      "question": "In 454 pyrosequencing, what is the role of the enzyme apyrase in the multi-enzyme reaction mixture?",
      "options": [
        "Degrades unincorporated dNTPs and ATP between flow cycles",
        "Oxidizes luciferin to emit light",
        "Converts pyrophosphate (PPi) into ATP",
        "Cleaves 3'-OH blocking groups"
      ],
      "correct": 0,
      "explanation": "In pyrosequencing, apyrase is a nucleotide-degrading enzyme continuously present in the reaction. It hydrolyzes unincorporated dNTPs and any residual ATP after each cycle, ensuring that signal generation from the current nucleotide flow ceases completely before the next dNTP is introduced.",
      "topic": "Next-Generation Sequencing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-027",
      "question": "How does Bionano Optical Mapping generate physical genome maps for scaffolding and structural variant detection?",
      "options": [
        "Measuring tunneling current across graphene nanopores",
        "Electrophoretic mobility shift assays in agarose",
        "Sequencing 50-bp paired tags from fosmid clones",
        "Fluorescently labeling motifs on linearized ultra-long DNA in nanochannels"
      ],
      "correct": 3,
      "explanation": "Bionano Genomics optical mapping linearizes ultra-high-molecular-weight (UHMW) DNA molecules (hundreds of kilobases long) in nanochannels and images them using fluorescence microscopy after sequence-specific enzymatic tagging (Direct Label and Stain / DLS). The resulting spatial pattern of labels provides physical genomic barcodes for scaffolding and structural variant resolution.",
      "topic": "Genome Mapping",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-028",
      "question": "Why is Overlap-Layout-Consensus (OLC) favored over de Bruijn graphs for long, noisy sequencing reads?",
      "options": [
        "OLC constructs an Eulerian path that executes in polynomial time regardless of sequence depth",
        "OLC avoids breaking long reads into short k-mers",
        "OLC requires no pairwise sequence alignment between individual reads",
        "OLC relies exclusively on short 31-mer hash tables to eliminate memory bottlenecks"
      ],
      "correct": 1,
      "explanation": "De Bruijn graphs shred reads into short k-mers, discarding the long-range connectivity that gives long reads their power to span repeats. The OLC paradigm compares entire reads to identify pairwise overlaps, constructs an overlap layout graph, and derives consensus sequences, preserving full contiguity across repetitive regions.",
      "topic": "Genome Assembly",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-029",
      "question": "In k-mer frequency plots (GenomeScope), what does a secondary peak at half the homozygous coverage indicate?",
      "options": [
        "Ribosomal RNA gene amplification",
        "Under-representation of GC-rich promoters",
        "Bacteriophage phiX174 contamination",
        "High heterozygosity in a diploid genome"
      ],
      "correct": 3,
      "explanation": "In a diploid genome k-mer spectrum, heterozygous loci differ between homologous chromosomes, meaning each allele is present at half the frequency of homozygous regions. Consequently, heterozygous k-mers form a distinct peak at half the coverage depth (0.5x) of the primary homozygous k-mer peak.",
      "topic": "Genome Assembly",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-030",
      "question": "What does the BUSCO metric evaluate to assess genome assembly completeness?",
      "options": [
        "Percentage of reads mapping with zero mismatches",
        "Presence of conserved single-copy orthologs in a lineage",
        "Number of telomeric and centromeric repeats",
        "Total count of ORFs over 1,000 amino acids"
      ],
      "correct": 1,
      "explanation": "BUSCO measures assembly completeness by searching for a curated set of near-universal, evolutionarily conserved single-copy orthologous genes expected to be present in any organism of a given phylogenetic clade. Assemblies are scored based on the proportion of complete, duplicated, fragmented, and missing BUSCO genes.",
      "topic": "Assembly Metrics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-031",
      "question": "In genome assembly assessment using QUAST, what is the key difference between N50 and NG50 metrics?",
      "options": [
        "N50 reflects scaffold length, while NG50 is restricted strictly to un-scaffolded contigs",
        "N50 evaluates gene coverage, whereas NG50 evaluates non-coding intergenic coverage",
        "N50 is calculated relative to the total length of the assembled contigs",
        "N50 requires an aligned reference genome, while NG50 is strictly a de novo metric"
      ],
      "correct": 2,
      "explanation": "N50 uses the cumulative sum of assembled contig lengths as the denominator (50% of the assembly size). In contrast, NG50 uses the independently estimated biological genome size as the denominator, preventing artificially inflated metrics caused by missing genome fractions or collapsed assemblies.",
      "topic": "Assembly Metrics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-032",
      "question": "What are the canonical consensus dinucleotides at the 5' donor and 3' acceptor splice sites of eukaryotic introns?",
      "options": [
        "5'-GU ... AG-3'",
        "5'-AC ... CA-3'",
        "5'-AU ... GC-3'",
        "5'-UG ... GA-3'"
      ],
      "correct": 0,
      "explanation": "Over 99% of eukaryotic nuclear introns follow the canonical Chambon's rule: beginning with a 5' splice donor dinucleotide GU (or GT in DNA) and ending with a 3' splice acceptor dinucleotide AG, preceded by a polypyrimidine tract and an upstream branch point adenosine.",
      "topic": "Genome Annotation",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-033",
      "question": "What machine learning architecture is predominantly used in ab initio eukaryotic gene finders such as AUGUSTUS and GENSCAN?",
      "options": [
        "Unsupervised k-means clustering",
        "Generalized Hidden Markov Models (GHMMs)",
        "Linear support vector regression",
        "Recurrent Hopfield networks"
      ],
      "correct": 1,
      "explanation": "Ab initio gene prediction programs like AUGUSTUS and GENSCAN model genomic sequences as Generalized Hidden Markov Models (GHMMs), where hidden states correspond to biological features (exons, introns, promoters, UTRs) and transition/emission probabilities capture splice site motifs, codon usage, and hexamer frequencies.",
      "topic": "Genome Annotation",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-034",
      "question": "Which database uses RNA secondary-structure covariance models to annotate non-coding RNA families?",
      "options": [
        "Pfam",
        "InterPro",
        "Rfam",
        "OMIM"
      ],
      "correct": 2,
      "explanation": "Rfam is a curated database of non-coding RNA families and structured RNA elements. It represents RNA families using covariance models (implemented via the Infernal software suite), which score both primary sequence conservation and secondary structure base-pairing covariation.",
      "topic": "Genome Annotation",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-035",
      "question": "In ChIP-Seq, why is an 'input DNA' or 'mock IgG' control library sequenced alongside the ChIP sample?",
      "options": [
        "To control for sonication bias",
        "To provide negative-strand reads to balance positive-strand sequencing depth",
        "To calibrate fluorescent laser intensity during flow cell imaging",
        "To amplify low-abundance antibody heavy and light chain variable regions"
      ],
      "correct": 0,
      "explanation": "Input DNA (cross-linked and sonicated DNA without antibody enrichment) or mock IgG controls account for uneven chromatin shearing, open chromatin hypersensitivity, local genomic copy number variations, and PCR/sequencing mappability biases, preventing false-positive peak calls in peak-calling algorithms like MACS2.",
      "topic": "Epigenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-036",
      "question": "Which histone modification is strongly enriched at active gene promoters near transcription start sites?",
      "options": [
        "H4K20me3",
        "H3K27me3",
        "H3K9me3",
        "H3K4me3"
      ],
      "correct": 3,
      "explanation": "Trimethylation of histone H3 lysine 4 (H3K4me3) is the classical hallmark of active or poised eukaryotic transcription start sites and promoters. In contrast, H3K27me3 is associated with Polycomb-mediated repression, H3K9me3 with constitutive heterochromatin, and H3K27ac marks active enhancers.",
      "topic": "Epigenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-037",
      "question": "What is the molecular mechanism underlying the Assay for Transposase-Accessible Chromatin using sequencing (ATAC-Seq)?",
      "options": [
        "Hyperactive Tn5 transposase fragments and tags open chromatin regions",
        "Micrococcal nuclease digests all nucleosome-free DNA",
        "DNase I cleaves methylated CpG islands",
        "Formaldehyde crosslinks RNA polymerase II to terminators"
      ],
      "correct": 0,
      "explanation": "ATAC-Seq utilizes a hyperactive Tn5 transposase loaded with sequencing adapters. Because bulky Tn5 is sterically excluded from dense heterochromatin and nucleosomes, it preferentially integrates its adapters into accessible, nucleosome-free chromatin regions, creating an amplified library of open chromatin in a single step.",
      "topic": "Epigenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-038",
      "question": "Why does Reduced Representation Bisulfite Sequencing (RRBS) digest DNA with MspI (C^CGG)?",
      "options": [
        "MspI cleaves only methylated cytosines",
        "MspI deaminates unmethylated cytosines to thymines",
        "MspI fragments repetitive retrotransposons",
        "MspI cuts regardless of methylation to enrich CpG-rich regions"
      ],
      "correct": 3,
      "explanation": "MspI recognizes the palindromic sequence 5'-CCGG-3' and cleaves between the cytosines regardless of CpG methylation. Because its recognition site contains a central CpG, digestion enriches for CpG-rich islands and gene promoters, allowing high-depth methylation profiling of ~85% of CpG islands using only a fraction of whole-genome sequencing costs.",
      "topic": "Epigenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-039",
      "question": "What key advantage does Enzymatic Methyl-seq (EM-seq) offer over sodium bisulfite sequencing?",
      "options": [
        "Uses radioactive 32P to skip optical detection",
        "Avoids harsh chemical DNA degradation and fragmentation",
        "Sequences 20 proteins simultaneously on the flow cell",
        "Converts adenines to guanines directly"
      ],
      "correct": 1,
      "explanation": "Sodium bisulfite treatment involves extreme acidic pH and high temperatures, which damages and degrades >90% of input DNA through depurination and backbone breakage. EM-seq uses two sequential enzymatic steps (TET2/oxidation and APOBEC3A deamination) under physiological conditions, preserving DNA integrity and yielding higher mapping rates and uniform GC coverage.",
      "topic": "Epigenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-040",
      "question": "In the loop extrusion model of 3D genome folding, which two proteins establish TAD boundaries?",
      "options": [
        "DNA topoisomerase II and HDAC1",
        "PRC2 and TATA-binding protein",
        "Cohesin rings and convergently oriented CTCF proteins",
        "PCNA sliding clamps and ORC"
      ],
      "correct": 2,
      "explanation": "Topologically Associating Domains (TADs) are formed by cohesin ring complexes that extrude chromatin loops until they encounter CTCF proteins bound to DNA motifs in a convergent (facing each other) orientation. CTCF acts as a molecular boundary that stalls cohesin translocation, insulating interactions within the domain.",
      "topic": "3D Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-041",
      "question": "Why is TPM preferred over RPKM/FPKM when comparing gene expression across different RNA-Seq samples?",
      "options": [
        "TPM relies strictly on non-parametric Wilcoxon rank-sum statistics rather than raw counts",
        "TPM divides reads by total mapped reads first, resulting in varying sample sums",
        "TPM normalizes for gene length first and sequencing depth second",
        "TPM corrects for 3'-to-5' sequence degradation using synthetic spike-in oligos"
      ],
      "correct": 2,
      "explanation": "In TPM, read counts are divided by gene length (in kilobases) first, and then normalized by the sum of all length-normalized values divided by 10^6. This guarantees that the sum of all TPMs in every sample equals exactly 1,000,000, enabling valid direct proportional comparisons between different sequencing libraries.",
      "topic": "Transcriptomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-042",
      "question": "Why do RNA-Seq tools like DESeq2 and edgeR use a Negative Binomial model instead of a Poisson distribution?",
      "options": [
        "Biological replicates exhibit overdispersion where variance exceeds the mean",
        "Poisson models cannot evaluate datasets with more than two experimental conditions",
        "Gene counts follow continuous normal bell-shaped distributions with infinite tails",
        "The negative binomial distribution eliminates the need to normalize for sequencing depth"
      ],
      "correct": 0,
      "explanation": "A Poisson distribution assumes that variance equals the mean (Var = µ). In biological RNA-Seq replicates, biological variability introduces overdispersion (Var = µ + α*µ^2, where α is the dispersion parameter). The Negative Binomial (Gamma-Poisson mixture) model captures this extra-Poisson variance, preventing inflated false-discovery rates.",
      "topic": "Transcriptomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-043",
      "question": "In 10x Genomics single-cell RNA-Seq, what three elements are on the hydrogel bead capture oligonucleotides?",
      "options": [
        "T7 promoter, SP6 terminator, and m6A aptamer",
        "Streptavidin pocket, Phred tag, and 16S primer",
        "EcoRI site, 6xHis tag, and IRES",
        "Cell barcode, Unique Molecular Identifier (UMI), and oligo(dT)"
      ],
      "correct": 3,
      "explanation": "Each microfluidic bead in droplet scRNA-seq delivers oligonucleotides containing: (1) an Illumina sequencing adapter, (2) a bead-specific Cell Barcode (CB) that labels all transcripts from that droplet, (3) a random Unique Molecular Identifier (UMI) to quantify original mRNA molecules, and (4) an oligo(dT) tract to hybridize polyadenylated mRNA.",
      "topic": "Single-Cell Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-044",
      "question": "How do doublet-detection tools like Scrublet and DoubletFinder identify cell doublets in scRNA-Seq?",
      "options": [
        "Measuring cell volume by forward light scatter",
        "Simulating artificial doublets by merging profiles and scoring similarity",
        "Counting methylated histones per chromosome",
        "Removing cells expressing GAPDH and ACTB"
      ],
      "correct": 1,
      "explanation": "Algorithms like Scrublet generate in silico artificial doublets by randomly combining the transcriptomic count vectors of observed single cells. They construct a k-nearest-neighbor graph combining real cells and synthetic doublets, scoring real cells based on the local fraction of synthetic doublets surrounding them.",
      "topic": "Single-Cell Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-045",
      "question": "In array-based spatial transcriptomics (e.g., Visium), how is gene expression mapped to tissue coordinates?",
      "options": [
        "Micro-injecting radioactive tracers before sectioning",
        "Laser-dissecting each cell onto a MALDI plate",
        "Measuring NADH and FAD fluorescence lifetimes",
        "Capture oligos carry spatial barcodes printed at known slide grid positions"
      ],
      "correct": 3,
      "explanation": "Visium spatial transcriptomics slides contain thousands of barcoded capture spots (55 µm diameter) arranged in a defined geometric grid. Each spot contains millions of capture oligonucleotides sharing a unique spatial barcode. After permeabilization, tissue mRNAs bind to the adjacent spot, encoding coordinate origin into the sequenced cDNA.",
      "topic": "Spatial Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-046",
      "question": "How does MERFISH identify hundreds of RNA species in intact cells with high accuracy?",
      "options": [
        "Single-fluorophore intensity dilution curves",
        "Sequential hybridization and imaging using error-detecting binary barcodes",
        "Sequencing-by-ligation of fluorescent octamers",
        "Radiolabeled phosphorimaging of Northern blots"
      ],
      "correct": 1,
      "explanation": "MERFISH assigns each target RNA species a unique binary barcode (e.g. 16-bit code with a Modified Hamming Distance of 4, MHD4). Successive rounds of fluorescent readout probe hybridization and imaging register '1's and '0's. The Hamming distance allows single-bit error detection and correction, enabling robust multiplexing of thousands of transcripts in single cells.",
      "topic": "Spatial Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-047",
      "question": "What PAM sequence does Streptococcus pyogenes Cas9 (SpCas9) recognize, and where is it located?",
      "options": [
        "5'-NNNNGATT-3' inside the sgRNA loop",
        "5'-TTTV-3' immediately 5' of the target",
        "5'-NGG-3' immediately 3' of the non-target protospacer strand",
        "5'-AAAN-3' at the cleavage breakpoint"
      ],
      "correct": 2,
      "explanation": "SpCas9 recognizes the canonical 5'-NGG-3' PAM motif located immediately adjacent to the 3' end of the 20-nucleotide protospacer target sequence on the non-target DNA strand. Cas9 cleaves both strands 3 base pairs upstream of this PAM.",
      "topic": "Genome Editing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-048",
      "question": "Which unique biochemical property distinguishes Cas12a (formerly Cpf1) endonuclease from standard SpCas9?",
      "options": [
        "Recognizes a 5' T-rich PAM, makes staggered cuts, and has collateral ssDNAse activity",
        "Cleaves only single-stranded RNA",
        "Operates only above 75°C in thermophilic archaea",
        "Requires both crRNA and tracrRNA"
      ],
      "correct": 0,
      "explanation": "Cas12a utilizes a single crRNA without a tracrRNA, recognizes a 5'-TTTV-3' PAM on the 5' side of the protospacer, and introduces a staggered double-strand break with 4-5 nt 5' cohesive overhangs. Importantly, binding its complementary target triggers promiscuous, non-specific single-stranded DNA collateral trans-cleavage activity (used in DETECTR diagnostics).",
      "topic": "Genome Editing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-049",
      "question": "In CRISPR interference (CRISPRi) technology, how is gene transcription suppressed without inducing DNA double-strand breaks?",
      "options": [
        "Exonuclease III degrades the 3' UTR",
        "Dead Cas9 (dCas9) fused to a repressor blocks RNA polymerase elongation",
        "sgRNAs direct RNase H to cleave pre-mRNA",
        "dCas9 methylates all adenines in the promoter"
      ],
      "correct": 1,
      "explanation": "CRISPRi utilizes catalytically dead Cas9 (dCas9; carrying D10A and H840A mutations), which binds target DNA with high specificity without cleaving it. Fused to a repressive domain like the Krüppel-associated box (KRAB), it sterically blocks transcription factor/RNA polymerase binding and recruits histone methyltransferases (e.g. SETDB1) to epigenetically silence transcription.",
      "topic": "Functional Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-050",
      "question": "What base conversion is catalyzed by Cytosine Base Editors (CBEs) without making double-strand breaks?",
      "options": [
        "Hydrolysis of adenine to inosine via adenosine deaminase",
        "Alkylation of guanine to O6-methylguanine triggering transversion to C•G",
        "Hydrolytic deamination of cytosine to uracil",
        "Oxidation of 5-methylcytosine to 5-formylcytosine"
      ],
      "correct": 2,
      "explanation": "CBEs consist of a Cas9 nickase fused to a cytidine deaminase (e.g., rAPOBEC1) and a Uracil Glycosylase Inhibitor (UGI). Cytidine deaminase deaminates targeted cytosine (C) to uracil (U). During subsequent DNA replication or repair, DNA polymerase interprets U as thymine (T), resulting in a precise C•G to T•A transition without double-strand breaks.",
      "topic": "Genome Editing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-051",
      "question": "Which enzyme was evolved in the lab to create Adenine Base Editors (ABEs) for A•T to G•C edits?",
      "options": [
        "Bacterial tRNA adenosine deaminase (TadA) evolved to act on ssDNA",
        "Mammalian terminal deoxynucleotidyl transferase (TdT)",
        "Human activation-induced cytidine deaminase (AID)",
        "Bacteriophage T4 polynucleotide kinase (PNK)"
      ],
      "correct": 0,
      "explanation": "Naturally occurring adenosine deaminases act exclusively on RNA. David Liu's group engineered an Escherichia coli tRNA-specific adenosine deaminase (TadA) via directed evolution to accept single-stranded DNA. Fused to Cas9 nickase, TadA deaminates adenine to inosine (I), which is read as guanine (G) by polymerases, achieving A•T to G•C base editing.",
      "topic": "Genome Editing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-052",
      "question": "What two sequence elements are included in the 3' extension of a prime editing guide RNA (pegRNA)?",
      "options": [
        "Poly-A tail and 7-methylguanosine cap",
        "TATA box and RNA Pol III terminator",
        "Nuclear localization signal and HDV ribozyme",
        "Primer binding site (PBS) and RT template encoding the edit"
      ],
      "correct": 3,
      "explanation": "In Prime Editing, the pegRNA features an engineered 3' extension containing: (1) a Primer Binding Site (PBS) that hybridizes to the nicked non-target DNA strand, and (2) a Reverse Transcription (RT) template that encodes the edit. An engineered reverse transcriptase fused to Cas9 nickase copies the template directly into the genomic locus.",
      "topic": "Genome Editing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-053",
      "question": "What is the primary purpose of the MAGeCK algorithm in genome-wide pooled CRISPR knockout screens?",
      "options": [
        "Identify positively or negatively selected genes from sgRNA count shifts",
        "Assemble de novo transcriptomes from short reads",
        "Predict 3D crystal structures of Cas9 complexes",
        "Build phylogenetic trees from mitochondrial genes"
      ],
      "correct": 0,
      "explanation": "MAGeCK uses a negative binomial model to test sgRNA read count changes between treatment and control conditions, and utilizes a robust ranking algorithm (modified alpha-RRA) to integrate information from multiple independent sgRNAs targeting the same gene, determining gene-level negative (depletion/essentiality) or positive (resistance) selection.",
      "topic": "Functional Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-054",
      "question": "In molecular evolution, what does a non-synonymous to synonymous substitution ratio (dN/dS) > 1 indicate?",
      "options": [
        "Strict purifying (negative) purifying selection preserving protein sequence",
        "Complete neutral genetic drift operating in non-functional pseudogenes",
        "Lethal accumulation of deleterious frameshift mutations",
        "Positive Darwinian selection driving evolutionary amino acid divergence"
      ],
      "correct": 3,
      "explanation": "Synonymous mutations (dS) are largely neutral because they do not alter the amino acid sequence. Non-synonymous mutations (dN) change the encoded protein. When dN/dS > 1, nonsynonymous substitutions are fixed at a higher rate than neutral mutations, indicating positive Darwinian selection favoring protein diversification (e.g., host-pathogen arms races).",
      "topic": "Molecular Evolution",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-055",
      "question": "What null hypothesis is tested by the McDonald-Kreitman (MK) test of natural selection?",
      "options": [
        "GC content is maintained at 50% across all chromosomes",
        "The ratio of non-synonymous to synonymous fixed differences equals that of polymorphisms",
        "All SNVs follow Hardy-Weinberg equilibrium",
        "Transitions equal transversions at all codons"
      ],
      "correct": 1,
      "explanation": "The McDonald-Kreitman test compares non-synonymous and synonymous variation within a species (polymorphism, Pn and Ps) with variation fixed between species (divergence, Dn and Ds). Under the neutral theory null hypothesis, the ratio Dn/Ds should equal Pn/Ps; an excess of non-synonymous divergence (Dn/Ds > Pn/Ps) indicates adaptive protein evolution.",
      "topic": "Molecular Evolution",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-056",
      "question": "What distinction defines orthologous genes versus paralogous genes?",
      "options": [
        "Orthologs originate from horizontal gene transfer, whereas paralogs originate from endosymbiosis",
        "Orthologs are found exclusively in prokaryotes, while paralogs are unique to eukaryotes",
        "Orthologs arise via speciation events and typically retain ancestral functions",
        "Orthologs lack introns, whereas paralogs contain multiple untranslated exons"
      ],
      "correct": 2,
      "explanation": "Orthologs are genes in different species that diverged due to a speciation event; they typically perform equivalent biological functions in both species. Paralogs are genes that arose by gene duplication within a genome; duplication frees one copy from selective constraints, often leading to subfunctionalization or neofunctionalization.",
      "topic": "Comparative Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-057",
      "question": "What evolutionary event is formalized by Susumu Ohno's '2R Hypothesis' regarding vertebrate genome architecture?",
      "options": [
        "Two waves of viral retrotransposition",
        "Two endosymbiotic events forming chloroplasts and mitochondria",
        "Two ancestral whole-genome duplication rounds in early vertebrates",
        "Two rounds of chromosome fission"
      ],
      "correct": 2,
      "explanation": "Susumu Ohno's 2R hypothesis states that the vertebrate lineage underwent two rounds of whole-genome duplication (WGD) during early chordate evolution. This genomic expansion accounts for the presence of four paralogous Hox gene clusters (HoxA, HoxB, HoxC, HoxD) in vertebrates compared to the single cluster in invertebrates like amphioxus.",
      "topic": "Comparative Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-058",
      "question": "What phenomenon involves shattering of one or a few chromosomes followed by haphazard NHEJ reassembly?",
      "options": [
        "Chromothripsis",
        "Telomere crisis senescence",
        "Homologous recombination crossover",
        "Robertsonian translocation"
      ],
      "correct": 0,
      "explanation": "Chromothripsis is a single catastrophic event in which one or a few chromosome segments shatter into dozens to hundreds of pieces (often inside aberrant micronuclei) and are randomly reassembled by non-homologous end joining (NHEJ). This creates complex derivative chromosomes with alternating copy-number states, frequently seen in cancer.",
      "topic": "Structural Variation",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-059",
      "question": "In paired-end Illumina sequencing, what read-pair signature indicates a genomic deletion relative to the reference?",
      "options": [
        "Read pairs where both reads map to the positive strand",
        "Zero mapping quality across every read in the region",
        "A sudden ten-fold increase in local sequencing depth",
        "Discordant read pairs mapping farther apart than expected fragment size"
      ],
      "correct": 3,
      "explanation": "When a genomic deletion is present in the sample relative to the reference genome, the DNA fragments span across the deleted region. When these reads are aligned back to the reference genome, the apparent distance between the read pair appears significantly larger than the actual physical insert size of the sequencing library.",
      "topic": "Structural Variation",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-060",
      "question": "In cytogenomic diagnostics, what is the principle of Array Comparative Genomic Hybridization (aCGH)?",
      "options": [
        "Optical sequencing of chromosomes in nanochannels",
        "Competitive hybridization of labeled test and reference DNA to microarray probes",
        "Fluorescence polarization in agarose gels",
        "Chromatin immunoprecipitation with anti-histone antibodies"
      ],
      "correct": 1,
      "explanation": "In array CGH, test genomic DNA (e.g. Cy5/red) and normal reference DNA (e.g. Cy3/green) are differentially labeled and competitively hybridized to a microarray containing locus-specific oligonucleotide probes. The resulting red-to-green fluorescence ratio at each probe measures copy number gains (duplications) or losses (deletions).",
      "topic": "Structural Variation",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-061",
      "question": "In GWAS, how does linkage disequilibrium (r^2) between a tag SNP and a causal variant affect required sample size?",
      "options": [
        "r^2 = 1.0 only on non-homologous chromosomes",
        "r^2 is independent of allele frequency and history",
        "High r^2 indicates independent Mendelian assortment",
        "Sample size must increase by 1/r^2 to detect the causal variant"
      ],
      "correct": 3,
      "explanation": "In GWAS, r^2 quantifies the correlation between alleles at two loci. If an ungenotyped causal variant is tagged by a genotyped marker with linkage disequilibrium r^2, the effective sample size to detect the association is reduced proportionally to N * r^2. Thus, detecting the association requires increasing sample size by 1/r^2.",
      "topic": "Population Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-062",
      "question": "In statistical genetics, what biological property is inferred when Tajima's D statistic yields a significantly negative value (D < -2)?",
      "options": [
        "Balancing selection maintaining multiple alleles at intermediate frequencies",
        "Excess of rare low-frequency alleles",
        "Absence of any de novo single nucleotide mutations across evolutionary time",
        "Severe recent population bottlenecks driving genetic homogenization"
      ],
      "correct": 1,
      "explanation": "Tajima's D compares the average number of pairwise nucleotide differences (pi) with the number of segregating sites (S). A significantly negative D indicates an excess of rare alleles compared to neutral expectations, which typically results from a recent population expansion or recovery from a selective sweep (purifying or positive selection).",
      "topic": "Population Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-063",
      "question": "What does Wright's Fixation Index Fst approaching 0 between two subpopulations indicate?",
      "options": [
        "Complete reproductive isolation",
        "High inbreeding depression in both groups",
        "Extensive gene flow with minimal genetic differentiation",
        "Complete loss of heterozygosity"
      ],
      "correct": 2,
      "explanation": "Wright's Fixation Index (Fst) measures population differentiation based on genetic polymorphism. Fst ranges from 0 to 1; an Fst value close to 0 indicates no genetic differentiation between subpopulations (frequent gene flow and shared allele frequencies), whereas Fst = 1 indicates complete fixation of different alleles.",
      "topic": "Population Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-064",
      "question": "In a GWAS Q-Q plot, what does a genomic inflation factor (lambda_GC) > 1.10 usually indicate?",
      "options": [
        "Uncorrected population stratification or cryptic relatedness",
        "Insufficient sequencing coverage depth",
        "Zero false discoveries in the study",
        "Complete absence of linkage disequilibrium"
      ],
      "correct": 0,
      "explanation": "The genomic inflation factor (lambda_GC) compares the median observed chi-square test statistic against the theoretical null median. A lambda_GC > 1.05-1.10 indicates systematic inflation across the entire genome, commonly caused by population stratification (ancestral differences between cases and controls) or cryptic familial relatedness, requiring principal component adjustment.",
      "topic": "GWAS",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-065",
      "question": "How is an individual's Polygenic Risk Score (PRS) computationally calculated from GWAS summary statistics?",
      "options": [
        "By averaging the Phred quality scores of all heterozygous single nucleotide variants",
        "By summing the number of risk alleles carried by the individual",
        "By dividing the total count of non-synonymous mutations by the mitochondrial genome copy number",
        "By multiplying the individual's chromosomal karyotype number by their age in years"
      ],
      "correct": 1,
      "explanation": "A Polygenic Risk Score (PRS) provides an individual estimate of genetic liability for a complex trait. It is calculated as the sum across multiple risk-associated SNPs of the number of risk alleles carried by the individual (0, 1, or 2) multiplied by the corresponding effect size (beta or log odds ratio) estimated from independent GWAS.",
      "topic": "Medical Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-066",
      "question": "Under the ACMG/AMP variant interpretation guidelines, what does the evidence criterion 'PVS1' designate?",
      "options": [
        "A de novo mutation with confirmed paternity",
        "A synonymous variant conserved across vertebrates",
        "Pathogenic Very Strong evidence for null variants in loss-of-function disease genes",
        "A common polymorphism with allele frequency > 5%"
      ],
      "correct": 2,
      "explanation": "In the ACMG/AMP clinical variant interpretation framework, PVS1 is the highest level of pathogenic evidence ('Pathogenic Very Strong'). It is applied to predicted null variants—nonsense, frameshift, initiation codon disruption, or canonical +/-1,2 splice-site alterations—in genes where loss-of-function is known to cause the disease.",
      "topic": "Medical Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-067",
      "question": "In 16S rRNA profiling, what is the main advantage of Amplicon Sequence Variants (ASVs) over 97% OTUs?",
      "options": [
        "ASVs resolve single-nucleotide differences and are comparable across studies",
        "ASVs eliminate the need for PCR primers",
        "ASVs sequence the entire 5-Mb bacterial chromosome",
        "ASVs remove the need for taxonomic reference databases"
      ],
      "correct": 0,
      "explanation": "Traditional OTUs cluster sequences at an arbitrary similarity threshold (typically 97%), obscuring fine-scale biological variation. In contrast, ASV algorithms (e.g. DADA2, Deblur) use statistical error models to distinguish true biological sequences from PCR/sequencing errors, resolving variants down to single-nucleotide differences that act as persistent biological labels.",
      "topic": "Metagenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-068",
      "question": "Which biodiversity index accounts for both species richness and species evenness?",
      "options": [
        "Chao1 index",
        "Jaccard similarity coefficient",
        "Sørensen-Dice dissimilarity index",
        "Shannon diversity index (H')"
      ],
      "correct": 3,
      "explanation": "The Shannon diversity index (H' = -sum(p_i * ln(p_i))) integrates both species richness (how many species are present) and evenness (how equally individuals are distributed among species). In contrast, Chao1 is primarily a non-parametric richness estimator estimating the number of rare, unobserved taxa.",
      "topic": "Metagenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-069",
      "question": "What distinguishes the Weighted UniFrac distance metric from the Unweighted UniFrac metric in microbial ecology?",
      "options": [
        "Weighted UniFrac accounts for both branch lengths and relative taxon abundance",
        "Weighted UniFrac uses shotgun sequencing; Unweighted uses qPCR",
        "Weighted UniFrac ignores phylogenetic tree topology",
        "Weighted UniFrac evaluates fungi; Unweighted evaluates bacteria"
      ],
      "correct": 0,
      "explanation": "UniFrac measures phylogenetic beta-diversity between microbial communities. Unweighted UniFrac measures the fraction of unique phylogenetic branch length between samples, capturing presence/absence (community membership). Weighted UniFrac weights branch lengths by the relative abundance of taxa, capturing community structure shifts.",
      "topic": "Metagenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-070",
      "question": "Why is TPMT genotyping important before prescribing thiopurine drugs like 6-mercaptopurine or azathioprine?",
      "options": [
        "TPMT hyperactivates thiopurines, causing lethal hypercalcemia",
        "TPMT gene duplication prevents thiopurines from crossing the blood-brain barrier",
        "TPMT mutations induce immediate anaphylactic immunoglobulin E crosslinking",
        "Patients with inherited TPMT deficiency cannot metabolize thiopurines to inactive metabolites"
      ],
      "correct": 3,
      "explanation": "TPMT inactivates thiopurine antimetabolites (azathioprine, 6-mercaptopurine). Individuals carrying homozygous loss-of-function alleles (e.g. TPMT*2, *3A, *3C) lack enzyme activity, shunting thiopurine metabolism into cytotoxic thioguanine nucleotides (TGNs) that incorporate into DNA, causing severe, fatal bone marrow suppression.",
      "topic": "Pharmacogenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-071",
      "question": "Why are CYP2D6 ultra-rapid metabolizers at risk of toxicity when given the prodrug codeine?",
      "options": [
        "They fail to convert codeine into its active form, experiencing severe hyperalgesia",
        "They convert codeine into morphine at an abnormally accelerated rate",
        "Codeine accumulates unchanged in renal glomeruli, precipitating acute kidney tubular necrosis",
        "CYP2D6 converts codeine into irreversible hepatotoxic quinone-imine intermediates"
      ],
      "correct": 1,
      "explanation": "Codeine is a prodrug with negligible analgesic activity; it requires bioactivation to morphine by hepatic CYP2D6. Individuals carrying multiple functional copies of CYP2D6 (ultra-rapid metabolizers) convert codeine to morphine rapidly and extensively, resulting in toxic morphine blood concentrations and life-threatening respiratory depression.",
      "topic": "Pharmacogenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-072",
      "question": "Screening for which HLA allele is required before prescribing abacavir to prevent fatal hypersensitivity?",
      "options": [
        "HLA-A*02:01",
        "HLA-B*27:05",
        "HLA-B*57:01",
        "HLA-DRB1*15:01"
      ],
      "correct": 2,
      "explanation": "Carriage of the HLA-B*57:01 allele is strongly associated with severe, potentially fatal abacavir hypersensitivity syndrome (AHS). Abacavir binds within the antigen-recognition cleft of HLA-B*57:01, altering the peptide-binding repertoire and triggering a massive autoimmune CD8+ T-cell response. Screening is mandatory prior to treatment.",
      "topic": "Pharmacogenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-073",
      "question": "Which two genes explain most of the genetic variation in warfarin dosing requirements?",
      "options": [
        "CYP3A4 and MDR1",
        "TPMT and DPYD",
        "CYP2C9 and VKORC1",
        "EGFR and KRAS"
      ],
      "correct": 2,
      "explanation": "Warfarin dosing is guided by variants in CYP2C9 and VKORC1. CYP2C9 metabolizes the more potent S-enantiomer of warfarin; loss-of-function variants (*2, *3) reduce clearance, requiring lower doses. VKORC1 encodes vitamin K epoxide reductase (warfarin's drug target); promoter variant -1639G>A reduces expression, markedly increasing warfarin sensitivity.",
      "topic": "Pharmacogenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-074",
      "question": "What structural hallmark characterizes Pathogenicity Islands (PAIs) integrated into bacterial chromosomal genomes?",
      "options": [
        "Atypical GC-content relative to the host chromosome",
        "Complete absence of any promoter or ribosomal binding sequences",
        "Ubiquitous presence of eukaryotic intron-exon splice boundary sequences",
        "Enrichment in non-coding telomeric hexanucleotide TTAGGG tandem repeats"
      ],
      "correct": 0,
      "explanation": "Pathogenicity Islands (PAIs) are large genomic regions acquired via horizontal gene transfer. They are characterized by: (1) atypical G+C content differing from the core genome, (2) frequent integration into tRNA genes, (3) flanking direct repeat sequences, and (4) functional mobility genes (integrases, IS elements) alongside virulence factor cassettes.",
      "topic": "Microbial Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-075",
      "question": "How do bacterial integrons capture, integrate, and express exogenous antibiotic resistance gene cassettes?",
      "options": [
        "Cas13-mediated RNA cleavage and reverse transcription",
        "Non-specific RecA recombination across ORFs",
        "Rolling-circle transposition by IS6110",
        "Integrase-mediated recombination between cassette attC and integron attI sites"
      ],
      "correct": 3,
      "explanation": "Bacterial integrons possess an integrase gene (intI), a recombination site (attI), and a promoter (Pc). Free circular gene cassettes possessing an attC recombination site are captured via site-specific recombination catalyzed by IntI into the attI site, aligning cassette open reading frames with the Pc promoter for transcription.",
      "topic": "Microbial Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-076",
      "question": "Which host protein binds HIV-1 integrase to target proviral integration into actively transcribed genes?",
      "options": [
        "CD4 surface glycoprotein receptor",
        "LEDGF/p75",
        "CCR5 chemokine coreceptor",
        "APOBEC3G cytidine deaminase"
      ],
      "correct": 1,
      "explanation": "HIV-1 integrates preferentially into transcriptionally active genes in chromatin. This targeting is mediated by the host chromatin reader protein LEDGF/p75 (encoded by PSIP1), which binds both the HIV-1 integrase enzyme and trimethylated histone H3 lysine 36 (H3K36me3), a hallmark of active transcription elongation.",
      "topic": "Viral Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-077",
      "question": "How does the Synthetic Yeast Genome (Sc2.0) enable inducible genome-wide structural diversity (SCRaMbLE)?",
      "options": [
        "Replacing all nucleotides with xenonucleic acids",
        "Deleting all histone genes",
        "Replacing mitochondrial genomes with viral plasmids",
        "Inserting symmetrical loxP sites downstream of non-essential genes for Cre recombination"
      ],
      "correct": 3,
      "explanation": "In the Sc2.0 synthetic yeast project, loxPsym (symmetrical loxP) sites are inserted downstream of all non-essential genes. When Cre recombinase is induced (SCRaMbLE system: Synthetic Chromosome Rearrangement and Modification by LoxP-mediated Evolution), random inversions, deletions, duplications, and translocations generate massive phenotypic diversity.",
      "topic": "Synthetic Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-078",
      "question": "What surprising finding came from building the minimal synthetic bacterial genome JCVI-syn3.0 (473 genes)?",
      "options": [
        "It doubled every 5 minutes without ribosomes",
        "149 essential genes had completely unknown biological functions",
        "It survived without a lipid bilayer membrane",
        "All metabolic enzymes were replaced by ribozymes"
      ],
      "correct": 1,
      "explanation": "In creating the minimal synthetic bacterial genome JCVI-syn3.0, the Venter Institute identified 473 essential genes required for autonomous cellular life. Strikingly, 149 of these essential genes (~31%) had completely uncharacterized biological functions, highlighting profound gaps in fundamental cellular biology.",
      "topic": "Synthetic Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-079",
      "question": "In recoded E. coli C321.deltaA, what change allowed the UAG stop codon to be reassigned to non-canonical amino acids?",
      "options": [
        "Complete deletion of DNA polymerase I, II, and III",
        "Introduction of an amber suppressor tRNA that degrades elongation factor Tu",
        "Replacement of all 321 genomic TAG stop codons with TAA",
        "Conversion of all UGA codons into UAA across the ribosomal protein operons"
      ],
      "correct": 2,
      "explanation": "Church and colleagues engineered the C321.ΔA strain by replacing all 321 known genomic TAG (amber) stop codons with TAA (ochre) codons using multiplex automated genome engineering (MAGE). This allowed the safe knockout of Release Factor 1 (RF1, prfA), freeing the UAG codon for dedicated, reassigned incorporation of non-canonical amino acids.",
      "topic": "Synthetic Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-080",
      "question": "Which sequencing combination enabled the Telomere-to-Telomere (T2T) Consortium's gapless human genome assembly?",
      "options": [
        "Ultra-long Oxford Nanopore reads and accurate PacBio HiFi reads",
        "Sanger sequencing with BAC fingerprinting",
        "Single-molecule mass spectrometry of chromosomes",
        "Short 36-bp paired-end Illumina reads"
      ],
      "correct": 0,
      "explanation": "The T2T Consortium successfully assembled the remaining 8% of the human genome (centromeres, rDNA arrays, complex segmental duplications) by combining ultra-long Oxford Nanopore reads (spanning hundreds of kilobases across repetitive regions) with ultra-accurate PacBio HiFi reads (providing >Q30 base accuracy for local assembly resolution).",
      "topic": "Genomic Assemblies",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-081",
      "question": "What is the primary objective of Transposon Sequencing (Tn-Seq / INSeq) in bacterial functional genomics?",
      "options": [
        "Map antibody binding on outer membrane porins",
        "Measure gene essentiality and fitness genome-wide across conditions",
        "Induce horizontal gene transfer across phyla",
        "Measure single-cell translation bursts in real time"
      ],
      "correct": 1,
      "explanation": "Tn-Seq couples high-density transposon mutagenesis (e.g. using Himar1 mariner transposons) with high-throughput sequencing of transposon-chromosome junctions. By comparing transposon insertion frequencies before and after biological selection, researchers determine gene essentiality and quantify fitness contributions genome-wide.",
      "topic": "Functional Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-082",
      "question": "What biological process is mapped at single-nucleotide and single-codon resolution using Ribosome Profiling (Ribo-Seq)?",
      "options": [
        "RNA Polymerase I initiation rates in the nucleolus",
        "Nuclear export of ribosomal subunits",
        "Genome-wide positions of actively translating ribosomes via ribosome-protected mRNA",
        "Acetylation kinetics of ribosomal proteins"
      ],
      "correct": 2,
      "explanation": "Ribo-Seq (ribosome profiling) treats cell lysates with non-specific RNases to digest all unprotected cellular RNA, leaving only ~30-nucleotide fragments physically shielded within the catalytic core of translating ribosomes. Deep sequencing of these ribosome-protected fragments (RPFs) maps global protein translation at codon resolution.",
      "topic": "Functional Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-083",
      "question": "What does Native Elongating Transcript Sequencing (NET-Seq) directly measure in eukaryotic cells?",
      "options": [
        "3'-end positions of nascent transcripts bound to RNA Polymerase II",
        "Secondary structure of mature rRNA",
        "Polyadenylation cleavage rate by CPSF-73",
        "Fidelity of aminoacyl-tRNA synthetases"
      ],
      "correct": 0,
      "explanation": "NET-Seq captures nascent transcripts by immunoprecipitating RNA Polymerase II under native conditions, followed by sequencing the exact 3' ribonucleotide buried within the catalytic active center of the enzyme. This reveals the precise landscape of transcriptional pausing, arrest, and backtracking genome-wide.",
      "topic": "Functional Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-084",
      "question": "Among 3C-based methods, what chromatin interaction scope is profiled by Circular Chromosome Conformation Capture (4C)?",
      "options": [
        "One-vs-One between two predefined fragments",
        "All-vs-All across the entire genome",
        "Many-vs-Many within a megabase domain",
        "One-vs-All contacts with a single predefined viewpoint locus"
      ],
      "correct": 3,
      "explanation": "The 3C family methods differ by throughput: 3C evaluates 'one-vs-one' (candidate promoter and enhancer); 4C evaluates 'one-vs-all' (genome-wide search for all loci contacting a single bait viewpoint); 5C evaluates 'many-vs-many' (targeted regions); and Hi-C captures 'all-vs-all' genome-wide.",
      "topic": "3D Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-085",
      "question": "What core procedural distinction differentiates CUT&RUN (Cleavage Under Targets and Release Using Nuclease) from conventional ChIP-Seq?",
      "options": [
        "Uses Protein A-MNase to cleave antibody-bound chromatin in situ without crosslinking",
        "Sequences only mitochondrial ribosomal RNA",
        "Requires 100 million cells and 5 days of sonication",
        "Requires radioactive sulfur-35 pulse labeling"
      ],
      "correct": 0,
      "explanation": "Unlike ChIP-Seq (which requires cross-linking, total chromatin shearing by sonication, and pull-down of bulky insoluble fragments), CUT&RUN targets unfixed, permeabilized cells with antibodies and a Protein A-micrococcal nuclease (pA-MNase) fusion. Calcium activation triggers localized cleavage of targeted chromatin, releasing soluble fragments into the supernatant with ultra-low background from as few as 100 cells.",
      "topic": "Epigenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-086",
      "question": "What enzyme is targeted to chromatin-bound antibodies in the CUT&Tag (Cleavage Under Targets and Tagmentation) protocol?",
      "options": [
        "Calf intestinal alkaline phosphatase",
        "Protein G-T4 DNA ligase fusion",
        "Streptavidin-horseradish peroxidase",
        "Protein A-Tn5 transposase pre-loaded with sequencing adapters"
      ],
      "correct": 3,
      "explanation": "CUT&Tag utilizes a Protein A-Tn5 transposase fusion loaded with sequencing adapters. When guided to specific histone modifications or transcription factors via primary/secondary antibodies in intact permeabilized cells, addition of Mg2+ activates Tn5, which simultaneously fragments and tagments adjacent DNA with sequencing adapters for high-throughput single-cell profiling.",
      "topic": "Epigenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-087",
      "question": "How does Micro-C achieve nucleosome-resolution 3D chromatin conformation maps compared to traditional Hi-C?",
      "options": [
        "Replaces sequencing with electron microscopy",
        "Uses Micrococcal Nuclease (MNase) instead of restriction enzymes for nucleosome resolution",
        "Isolates chromosomes on density gradients before crosslinking",
        "Uses zinc-finger nucleases to cleave telomeres"
      ],
      "correct": 1,
      "explanation": "Traditional Hi-C digests cross-linked chromatin with restriction enzymes (e.g., HindIII or DpnII), limiting spatial contact resolution to the restriction fragment size (~1-4 kb). Micro-C replaces restriction enzymes with micrococcal nuclease (MNase) to digest chromatin down to individual mono- and di-nucleosomes, elevating contact resolution down to ~100-200 bp.",
      "topic": "3D Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-088",
      "question": "What unique capability makes Strand-seq powerful for haplotype phasing and inversion detection?",
      "options": [
        "Sequences both DNA strands using four lasers",
        "Amplifies RNA without converting to cDNA",
        "Sequences only the original template strands inherited during DNA replication",
        "Maps only tRNA cloverleaf structures"
      ],
      "correct": 2,
      "explanation": "Strand-seq incorporates BrdU during a single round of cell replication and uses UV-photolysis to eliminate newly synthesized DNA strands, sequencing only parental template strands. Because directionality is preserved, balanced chromosomal inversions (which flip strand orientation) and sister chromatid exchanges are mapped directly at single-cell resolution.",
      "topic": "Cytogenomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-089",
      "question": "What is the working mechanism of Oxford Nanopore 'Adaptive Sampling' (ReadUntil)?",
      "options": [
        "Injects chemicals to lyse contaminating microbes",
        "Modulates flow cell temperature between 4°C and 95°C",
        "Analyzes ionic current in real time and reverses voltage to eject unwanted DNA",
        "Uses a micro-robotic needle to remove unwanted DNA"
      ],
      "correct": 2,
      "explanation": "Adaptive sampling (ReadUntil) leverages the real-time nature of nanopore sequencing. As a DNA strand translocates through the pore, the first few hundred bases are basecalled in real time. If the sequence does not match target genomic regions, the software momentarily reverses the electrical potential across that individual pore, ejecting the molecule to accept a new one.",
      "topic": "Nanopore Sequencing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-090",
      "question": "In Illumina's 2-channel SBS chemistry (NextSeq/NovaSeq), how are the four bases distinguished using green and red dyes?",
      "options": [
        "T is green, C is red, A is green+red, and G is dark",
        "G is green, A is red, C is yellow, and T is dark",
        "C is green, G is red, T is yellow, and A is dark",
        "A is green, T is red, G is yellow, and C is dark"
      ],
      "correct": 0,
      "explanation": "Illumina 2-channel chemistry utilizes two dyes (green and red): Thymine is labeled with green dye only; Cytosine is labeled with red dye only; Adenine is labeled with both green and red dyes (appearing yellow); and Guanine lacks a fluorescent label (dark). Imaging in both channels unambiguously resolves all four nucleotides.",
      "topic": "Next-Generation Sequencing",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-091",
      "question": "In total RNA sequencing analysis, what computational signature confirms the biological presence of a circular RNA (circRNA)?",
      "options": [
        "Enrichment on oligo-dT magnetic beads",
        "Poly-A tail longer than 500 nucleotides",
        "100% identity to mitochondrial rRNA",
        "Non-colinear 'back-splice' junction reads joining a downstream donor to an upstream acceptor"
      ],
      "correct": 3,
      "explanation": "Circular RNAs (circRNAs) are covalently closed loops formed by non-canonical back-splicing. In RNA-Seq, they are identified by discordant split reads mapping to a downstream donor site joined backwards to an upstream acceptor site ('head-to-tail' back-splice junction). Their circularity is confirmed biochemically by resistance to 3'-to-5' exonucleolytic digestion by RNase R.",
      "topic": "Transcriptomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-092",
      "question": "In cell-free DNA (cfDNA) liquid biopsies, what modal fragment size reflects apoptotic mononucleosomal cleavage?",
      "options": [
        "A broad continuous smear extending from 10 to 50 kilobases",
        "A prominent modal peak at ~166 base pairs",
        "A sharp single peak at 21-25 nucleotides",
        "A distinct triplet pattern at 1,000, 2,000, and 3,000 base pairs"
      ],
      "correct": 1,
      "explanation": "Circulating cell-free DNA (cfDNA) originates predominantly from apoptotic cells where endonucleases cleave accessible linker DNA between nucleosomes. The nucleosome core wraps ~147 bp of DNA, and with the linker histone H1, yields a characteristic modal fragment size of ~166 base pairs (mononucleosome).",
      "topic": "Liquid Biopsy",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-093",
      "question": "What structural feature characterizes Long Interspersed Nuclear Elements (LINE-1 / L1) retrotransposons in the human genome?",
      "options": [
        "Identical 5' and 3' ITRs encoding a mariner transposase",
        "Short non-autonomous elements derived from 7SL RNA",
        "Single coat protein integrating via circular episomes",
        "Lack LTRs, end in a poly(A) tail, and encode two ORFs"
      ],
      "correct": 3,
      "explanation": "LINE-1 (L1) elements are non-LTR retrotransposons (~6 kb in full length) comprising ~17% of the human genome. They encode ORF1p (an RNA-binding chaperone) and ORF2p (a bifunctional protein with endonuclease and reverse transcriptase activities) and replicate via target-primed reverse transcription (TPRT), ending in a poly(A) tract.",
      "topic": "Transposable Elements",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-094",
      "question": "How does GATK's HaplotypeCaller detect germline variants in active genomic regions compared to legacy pileup callers?",
      "options": [
        "Tallies non-reference bases at each position independently",
        "Performs local de novo graph assembly in active regions to call haplotypes",
        "Aligns short reads against EST databases",
        "Uses reinforcement learning to adjust Phred scores"
      ],
      "correct": 1,
      "explanation": "Rather than evaluating each column in an alignment independently (pileup calling), GATK HaplotypeCaller identifies 'active regions' showing evidence of variation, builds a local de Bruijn-like graph from the reads to assemble candidate haplotypes de novo, and uses a Pair-HMM to calculate likelihoods of each read given each haplotype, yielding high accuracy for indels.",
      "topic": "Variant Calling",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-095",
      "question": "Why are graph-based pan-genomes replacing single linear reference genomes like GRCh38?",
      "options": [
        "To convert DNA sequences into binary ASCII strings",
        "To align Sanger traces without quality scores",
        "To reduce reference bias and represent structural variants",
        "To eliminate sequence alignment algorithms completely"
      ],
      "correct": 2,
      "explanation": "Linear reference genomes suffer from 'reference allele bias': reads carrying alternative alleles or large structural insertions fail to align or align poorly. Pangenome graphs represent sequences from multiple individuals as nodes connected by edges, enabling unbiased mapping, accurate structural variant discovery, and inclusive genomic medicine.",
      "topic": "Pan-Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-096",
      "question": "What does the presence of an Ka/Ks ratio equal to 1.0 (Ka/Ks ≈ 1) across a protein-coding sequence indicate?",
      "options": [
        "Neutral evolution driven by genetic drift without strong selection",
        "Extreme purifying selection preserving the active site",
        "Accelerated positive selection driving speciation",
        "High-level chromosomal transversion bias"
      ],
      "correct": 0,
      "explanation": "Ka/Ks (or dN/dS) compares the rate of non-synonymous substitutions per non-synonymous site (Ka) to synonymous substitutions per synonymous site (Ks). When Ka/Ks ≈ 1.0, amino acid changes accumulate at the same rate as silent mutations, indicating neutral evolution (absence of both positive and purifying selection).",
      "topic": "Comparative Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-097",
      "question": "What distinguishes U12-dependent (minor spliceosome) introns from canonical U2-dependent (major spliceosome) introns?",
      "options": [
        "Minor introns are found exclusively in mitochondrial and chloroplast genomes",
        "Minor introns frequently possess AT-AC terminal dinucleotides",
        "Minor introns are excised by self-splicing ribozymes without requiring protein factors",
        "Minor introns are restricted to single-cell prokaryotes"
      ],
      "correct": 1,
      "explanation": "The minor (U12-dependent) spliceosome processes <0.5% of human introns. These introns often feature terminal AT-AC (or GT-AG) boundaries with a highly conserved 5' consensus (5'-[U/A]AUCCUUU-3') and a strict branchpoint sequence, excised by snRNPs containing U11, U12, U4atac, and U6atac snRNAs.",
      "topic": "Genome Annotation",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-098",
      "question": "In MAGE genome engineering, which viral protein is expressed in E. coli to promote ssDNA oligo recombineering?",
      "options": [
        "SV40 large T antigen",
        "T7 RNA polymerase",
        "Bacteriophage lambda Red Beta protein",
        "Retroviral reverse transcriptase"
      ],
      "correct": 2,
      "explanation": "MAGE relies on the lambda-Red recombineering system, specifically the Lambda Beta protein (a single-stranded DNA-annealing protein / SSAP). Beta binds synthetic 90-mer ssDNA oligonucleotides and incorporates them into the lagging strand during DNA replication at the replication fork with high efficiency.",
      "topic": "Synthetic Genomics",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-099",
      "question": "In the SAM/BAM alignment format, what does the CIGAR string '100M20I30M5D10S' indicate regarding the read's alignment to the reference?",
      "options": [
        "100 matches, 20 insertions, 30 matches, 5 deletions, 10 soft-clipped bases",
        "100 mapped pairs, 20 translocations, 30 deletions, 5 repeats, 10 stop codons",
        "100 mitochondrial bases, 20 introns, 30 exons, 5 telomeres, 10 scaffolds",
        "100 methylated cytosines, 20 inversions, 30 mutations, 5 duplications, 10 splices"
      ],
      "correct": 0,
      "explanation": "In SAM CIGAR strings: 'M' represents alignment match or mismatch; 'I' represents an insertion into the read relative to the reference; 'D' represents a deletion from the reference; and 'S' represents soft clipping (bases present in the read but ignored during alignment scoring).",
      "topic": "Genomic File Formats",
      "difficulty": "Easy"
    },
    {
      "id": "GNM-100",
      "question": "How do single-cell multiome protocols profile both chromatin accessibility and gene expression from the same nucleus?",
      "options": [
        "Nuclei are mechanically sliced in half with an optical laser into chromatin and RNA portions",
        "RNA is completely converted into genomic DNA via reverse transcriptase before sequencing",
        "Mass spectrometry is used to measure histones while Illumina measures RNA",
        "Intact single nuclei undergo in-nucleus Tn5 tagmentation of accessible chromatin"
      ],
      "correct": 3,
      "explanation": "In the 10x Chromium Single Cell Multiome ATAC + Gene Expression assay, permeabilized nuclei are first tagmented with hyperactive Tn5 transposase to mark open chromatin. The intact nuclei are then partitioned into droplets containing dual-functional beads that capture both tagmented genomic DNA and nuclear pre-mRNA/mRNA transcripts simultaneously, linking epigenome and transcriptome in each single cell.",
      "topic": "Single-Cell Genomics",
      "difficulty": "Easy"
    }
  ]
};
