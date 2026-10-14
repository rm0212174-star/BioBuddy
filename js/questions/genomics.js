/**
 * BioBuddy - Genomics Question Bank (Educational Practice Pack)
 * 100 MSc Biotechnology Level MCQs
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
        "question": "In Illumina Sequencing-by-Synthesis (SBS) chemistry, what chemical property ensures that exactly one nucleotide is incorporated per cycle?",
        "options": [
            "A reversible terminator moiety on the 3'-OH group alongside a cleavable fluorescent fluorophore",
            "An irreversible 2',3'-dideoxynucleotide triphosphate (ddNTP) analog lacking a 3'-OH",
            "A phosphorothioate backbone resisting 3'-to-5' exonucleolytic cleavage",
            "A photo-cleavable biotin group blocking the catalytic triad of DNA polymerase"
        ],
        "correct": 0,
        "explanation": "Illumina SBS uses reversible terminators with a chemically removable blocking group on the 3'-OH of dNTPs and a cleavable fluorophore. After optical imaging, enzymatic or chemical cleavage restores the 3'-OH for the subsequent cycle.",
        "topic": "Next-Generation Sequencing",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-002",
        "question": "What is the physical detection vessel utilized in Pacific Biosciences (PacBio) Single Molecule Real-Time (SMRT) sequencing to restrict optical observation to a single polymerase?",
        "options": [
            "Zero-Mode Waveguide (ZMW)",
            "Flow cell etched with patterned nanowells",
            "Microfluidic polydimethylsiloxane (PDMS) droplet chamber",
            "Surface acoustic wave quartz transducer"
        ],
        "correct": 0,
        "explanation": "PacBio SMRT technology relies on Zero-Mode Waveguides (ZMWs)\u2014nanometer-scale metallic wells whose diameter is smaller than the wavelength of excitation light, illuminating only zeptoliter volumes at the well bottom where a single polymerase operates.",
        "topic": "Third-Generation Sequencing",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-003",
        "question": "In Oxford Nanopore sequencing, how are individual nucleotide bases identified as a single-stranded nucleic acid molecule translocates through the pore?",
        "options": [
            "By measuring characteristic disruptions in the ionic electrical current through the aperture",
            "By detecting localized pH decreases due to released hydrogen pyrophosphate ions",
            "By laser excitation of fluorophores covalently conjugated to the translocating bases",
            "By recording mass spectrometry fragmentation spectra as bases exit the pore"
        ],
        "correct": 0,
        "explanation": "In Oxford Nanopore sequencing, an applied voltage drives single-stranded DNA/RNA through a biological protein nanopore. As distinct k-mers occlude the pore aperture, they cause characteristic shifts in ionic current that are basecalled into sequences.",
        "topic": "Nanopore Sequencing",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-004",
        "question": "In de novo genome assembly, de Bruijn graph algorithms break reads into k-mers and assemble contigs by discovering which mathematical path?",
        "options": [
            "Eulerian path that visits every directed edge (k-mer) exactly once",
            "Hamiltonian path that visits every vertex (read) exactly once",
            "Dijkstra's shortest path between arbitrary terminal telomeres",
            "Kruskal's minimum spanning tree connecting highest-depth nodes"
        ],
        "correct": 0,
        "explanation": "De Bruijn graphs represent (k-1)-mers as vertices and k-mers as directed edges. Finding the assembled sequence corresponds to finding an Eulerian path (visiting each edge once), which is computationally efficient (polynomial time) compared to the NP-complete Hamiltonian path.",
        "topic": "Genome Assembly",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-005",
        "question": "If a de novo genome assembly has an N50 of 4.5 Megabases (Mb), what does this statistical metric specifically signify?",
        "options": [
            "At least 50% of the total assembled genome length is contained in contigs/scaffolds of length 4.5 Mb or longer",
            "The average (mean) length of all contigs in the assembly equals exactly 4.5 Mb",
            "Exactly 50 contigs in the entire assembly exceed 4.5 Mb in length",
            "The largest contig in the assembly measures 4.5 Mb"
        ],
        "correct": 0,
        "explanation": "N50 is a weighted median statistic: when contigs are sorted in descending order of length, N50 is the length of the shortest contig in the minimal set whose cumulative length represents at least 50% of the total assembly size.",
        "topic": "Assembly Metrics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-006",
        "question": "In Whole-Genome Bisulfite Sequencing (WGBS) for DNA methylation mapping, sodium bisulfite treatment chemically converts:",
        "options": [
            "Unmethylated cytosines to uracils, while 5-methylcytosines remain intact",
            "5-methylcytosines to thymines, while unmethylated cytosines remain intact",
            "Adenines to hypoxanthines, preserving all pyrimidine bases unaltered",
            "Guanines to 8-oxoguanines to highlight CpG island boundaries"
        ],
        "correct": 0,
        "explanation": "Sodium bisulfite selectively deaminates unmethylated cytosines into uracil (which read as thymine during PCR and sequencing), while methylated cytosines (5-mC) are protected from deamination and remain as cytosine, enabling single-base resolution epigenomic profiling.",
        "topic": "Epigenomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-007",
        "question": "A Phred quality score of Q30 assigned to a base call corresponds to which error probability and accuracy percentage?",
        "options": [
            "1 in 1,000 error probability (99.9% accuracy)",
            "1 in 100 error probability (99.0% accuracy)",
            "1 in 10,000 error probability (99.99% accuracy)",
            "1 in 10 error probability (90.0% accuracy)"
        ],
        "correct": 0,
        "explanation": "Phred score Q is defined as Q = -10 * log10(P). For Q30, -10 * log10(P) = 30, so log10(P) = -3 and P = 10^(-3) = 0.001 (1 in 1,000 chance of an incorrect base call, or 99.9% accuracy).",
        "topic": "Sequencing Quality",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-008",
        "question": "In comparative genomics, what term describes the conserved order and spatial arrangement of homologous genes along chromosomal blocks across distinct species?",
        "options": [
            "Synteny (or collinearity)",
            "Homoplasy",
            "Orthology",
            "Paralogy"
        ],
        "correct": 0,
        "explanation": "Synteny describes gene loci occurring on the same chromosome in different species; when the relative linear ordering of these orthologous genes is strictly conserved, it is termed collinearity or conserved syntenic blocks.",
        "topic": "Comparative Genomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-009",
        "question": "In the standard 9-column Generic Feature Format version 3 (GFF3) used to annotate genomic coordinates, column 4 and column 5 specify:",
        "options": [
            "1-based inclusive start and end coordinates of the genomic feature",
            "0-based half-open start and end coordinates of the genomic feature",
            "The Phred quality score and sequencing coverage depth",
            "The transcript orientation strand (+ / -) and codon reading frame phase"
        ],
        "correct": 0,
        "explanation": "GFF3 uses 1-based, fully closed (inclusive) integer coordinates for both start (column 4) and end (column 5) positions, unlike the 0-based, half-open coordinate system employed by the BED format.",
        "topic": "Genomic File Formats",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-010",
        "question": "In human Genome-Wide Association Studies (GWAS), what standard genome-wide significance p-value threshold is conventionally enforced to correct for multiple testing across ~1 million SNPs?",
        "options": [
            "p < 5 x 10^(-8)",
            "p < 0.05",
            "p < 1 x 10^(-3)",
            "p < 0.001"
        ],
        "correct": 0,
        "explanation": "To account for approximately 1 million independent linkage disequilibrium blocks across the human genome, the Bonferroni multiple testing correction yields \u03b1 = 0.05 / 1,000,000 = 5 x 10^(-8), the established threshold depicted in Manhattan plots.",
        "topic": "GWAS",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-011",
        "question": "In pan-genome analysis of bacterial species, what is the 'core genome'?",
        "options": [
            "The set of genes shared by 100% (or nearly all) sequenced strains of that species",
            "The collection of strain-specific genes acquired via horizontal gene transfer",
            "Only the non-coding regulatory sequences and tRNA genes",
            "The smallest functional synthetic bacterial genome (such as JCVI-syn3.0)"
        ],
        "correct": 0,
        "explanation": "A pan-genome consists of the 'core genome' (genes present in all isolates, typically responsible for essential household functions) and the 'accessory/dispensable genome' (genes present in some or single strains, conveying niche adaptations).",
        "topic": "Pan-Genomics",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-012",
        "question": "What is the primary technical advantage of Circular Consensus Sequencing (PacBio HiFi reads) over standard continuous long reads (CLR)?",
        "options": [
            "By repeatedly sequencing a circularized hairpin-ligated template, random indel errors are corrected, yielding >99.9% (Q30) accuracy on 15-20 kb reads",
            "It eliminates the need for fluorescent nucleotide analogs entirely",
            "It allows sequencing without using any DNA polymerase enzymes",
            "It doubles the sequencing read length to over 2 Megabases"
        ],
        "correct": 0,
        "explanation": "HiFi sequencing ligates hairpin adapters (SMRTbells) to double-stranded DNA fragments (15-25 kb). The polymerase traverses the circular template multiple times; because SMRT errors are stochastic, consensus alignment of passes achieves >Q30 accuracy.",
        "topic": "Third-Generation Sequencing",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-013",
        "question": "In metagenomic shotgun sequencing, what computational method clusters assembled contigs into Metagenome-Assembled Genomes (MAGs) of individual bacterial species?",
        "options": [
            "Binning based on tetranucleotide frequency signatures and differential coverage across samples",
            "BLAST alignment strictly against the Escherichia coli K-12 reference strain",
            "Sodium dodecyl sulfate extraction and isoelectric focusing",
            "Capillary electrophoresis based on total contig base pair length"
        ],
        "correct": 0,
        "explanation": "Metagenomic binning tools (MetaBAT2, MaxBin2) group contigs into candidate microbial genomes (MAGs) utilizing intrinsic sequence composition (tetranucleotide frequency signatures) paired with differential coverage depth across multiple biological samples.",
        "topic": "Metagenomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-014",
        "question": "Which molecular technique couples formaldehyde crosslinking, restriction digestion, proximity ligation with biotinylated nucleotides, and high-throughput sequencing to map genome-wide 3D chromatin architecture?",
        "options": [
            "Hi-C (High-throughput Chromosome Conformation Capture)",
            "ATAC-Seq (Assay for Transposase-Accessible Chromatin)",
            "ChIP-Seq (Chromatin Immunoprecipitation Sequencing)",
            "RNA-Seq (Whole Transcriptome Shotgun Sequencing)"
        ],
        "correct": 0,
        "explanation": "Hi-C captures genome-wide three-dimensional spatial proximity by fixing interacting chromatin regions in situ with formaldehyde, digesting with restriction enzymes, marking ends with biotin, ligating adjacent fragments, and sequencing ligation junctions.",
        "topic": "3D Genomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-015",
        "question": "What genomic variant category is defined as genomic alterations involving regions of 50 base pairs or larger, including deletions, duplications, inversions, and translocations?",
        "options": [
            "Structural Variants (SVs)",
            "Single Nucleotide Polymorphisms (SNPs)",
            "Microsatellite short tandem repeats (STRs)",
            "Single-base transitions and transversions"
        ],
        "correct": 0,
        "explanation": "Structural variants (SVs) are formally defined by the genomics community as alterations affecting segments of DNA \u226550 base pairs in size, comprising copy number variations (CNVs), balanced inversions, and inter-chromosomal translocations.",
        "topic": "Structural Variation",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-016",
        "question": "In the standardized FASTQ format for storing high-throughput sequencing data, which ASCII character offset is utilized in modern Sanger/Illumina 1.8+ standards to encode Phred quality scores?",
        "options": [
            "Phred+64 using ASCII characters from '@' through 'h'",
            "Phred+0 using raw decimal integer strings separated by spaces",
            "Phred+128 using extended ASCII graphical symbols",
            "Phred+33 using ASCII characters from '!' through '~'"
        ],
        "correct": 3,
        "explanation": "Modern Illumina (v1.8+) and Sanger FASTQ formats use Phred+33 encoding, where the ASCII value of the character minus 33 equals the Phred quality score Q (ranging from 0 to 93, represented by characters '!' [ASCII 33] to '~' [ASCII 126]). Early Illumina (v1.3-1.7) utilized Phred+64.",
        "topic": "Next-Generation Sequencing",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-017",
        "question": "In Illumina Nextera library preparation, what dual catalytic activity is executed simultaneously by the engineered hyperactive Tn5 transposase (tagmentation)?",
        "options": [
            "Restriction endonuclease cleavage and blunt-end dephosphorylation",
            "3'-to-5' exonucleolytic chewing and single-strand overhang fill-in",
            "DNA topoisomerase unwinding and RNA primer synthesis",
            "Fragmentation of double-stranded DNA and covalent ligation of synthetic adapter oligonucleotides"
        ],
        "correct": 3,
        "explanation": "Tagmentation utilizes a hyperactive derivative of the Tn5 transposase pre-loaded with synthetic sequencing adapters. In a single enzymatic step, Tn5 fragments double-stranded target DNA while simultaneously attaching the adapter oligonucleotides to the 5' ends of the cleavage fragments.",
        "topic": "Library Preparation",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-018",
        "question": "Why are Unique Molecular Identifiers (UMIs) ligated to individual DNA molecules prior to PCR amplification in ultra-sensitive deep sequencing (such as cell-free ctDNA assays)?",
        "options": [
            "To distinguish authentic biological low-frequency mutations from PCR amplification errors and collapse duplicate reads",
            "To enable reversible fluorescent termination during enzymatic cyclic synthesis",
            "To selectively degrade abundant mitochondrial DNA fragments via Cas9 digestion",
            "To circularize double-stranded templates for continuous rolling-circle amplification"
        ],
        "correct": 0,
        "explanation": "Unique Molecular Identifiers (UMIs) are short random degenerate oligonucleotide tags attached to unique original DNA fragments prior to PCR. Bioinformatic grouping of reads sharing the same UMI allows consensus generation, filtering out stochastic PCR errors and accurately quantifying true low-frequency somatic variants without amplification bias.",
        "topic": "Next-Generation Sequencing",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-019",
        "question": "In strand-specific (directional) RNA-Seq using the dUTP second-strand marking method (Parkhomchuk method), how is orientation information preserved before PCR?",
        "options": [
            "Reverse transcriptase incorporates phosphorothioate dNTPs only into the first strand",
            "5'-cap specific chemical biotinylation prevents second strand adapter ligation",
            "Terminal transferase appends a poly-C tail exclusively to antisense transcripts",
            "Uracil-DNA Glycosylase (UDG) selectively hydrolyzes the dUTP-containing second cDNA strand prior to amplification"
        ],
        "correct": 3,
        "explanation": "In the dUTP method, second-strand cDNA synthesis replaces dTTP with dUTP. Prior to PCR amplification, Uracil-DNA Glycosylase (UDG) degrades the dUTP-marked second strand. Consequently, only the first cDNA strand (which reflects the original RNA polarity) serves as a template for PCR, preserving strand orientation.",
        "topic": "Transcriptomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-020",
        "question": "In the SAM/BAM alignment bitwise FLAG field, what alignment status does the hexadecimal bit flag 0x4 (decimal 4) represent?",
        "options": [
            "The read is paired in sequencing",
            "The read is a PCR or optical duplicate",
            "The read itself is unmapped",
            "The read is mapped to the reverse strand"
        ],
        "correct": 2,
        "explanation": "In the standard SAM/BAM specification, bitwise FLAG 0x4 (binary 000000000100) indicates that the query read itself is unmapped. In contrast, 0x1 indicates read paired, 0x2 mapped in proper pair, 0x10 reverse strand, and 0x400 PCR/optical duplicate.",
        "topic": "Genomic File Formats",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-021",
        "question": "In the Browser Extensible Data (BED) coordinate system, how are the chromStart and chromEnd positions indexed relative to the chromosome sequence?",
        "options": [
            "1-based, fully closed coordinate system [chromStart, chromEnd] where length equals chromEnd minus chromStart plus 1",
            "0-based, fully closed coordinate system where chromEnd is inclusive",
            "1-based, half-open coordinate system where chromStart is 0-indexed and chromEnd is 1-indexed",
            "0-based, half-open coordinate system [chromStart, chromEnd) where the feature length equals chromEnd minus chromStart"
        ],
        "correct": 3,
        "explanation": "BED files utilize a 0-based, half-open indexing convention [start, end), where chromStart is 0-based and inclusive, whereas chromEnd is exclusive. Consequently, the feature length in base pairs is simply chromEnd - chromStart.",
        "topic": "Genomic File Formats",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-022",
        "question": "In a standard Variant Call Format (VCF) file, what is the primary distinction between the INFO column and the FORMAT column?",
        "options": [
            "INFO stores variant quality scores, while FORMAT stores the genomic reference build coordinates",
            "INFO provides variant-level annotations across all samples, while FORMAT defines sample-specific genotype fields",
            "INFO is mandatory only for structural variants, while FORMAT is restricted to single-nucleotide variants",
            "INFO records sequencing instrument error rates, while FORMAT contains gene ontology pathway mappings"
        ],
        "correct": 1,
        "explanation": "The INFO field in a VCF provides site-level characteristics shared across the entire variant (e.g., total read depth DP, ancestral allele AA, allele frequency AF). The FORMAT field specifies the schema (e.g., GT, AD, DP, GQ) for the subsequent columns containing individual sample-specific genotype data.",
        "topic": "Genomic File Formats",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-023",
        "question": "What technological mechanism allows the CRAM file format to achieve substantial compression efficiency over standard BAM files?",
        "options": [
            "Reference-based compression storing only nucleotide differences relative to an external reference genome",
            "Lossless run-length encoding of raw pixel intensity coordinates from camera sensors",
            "Complete elimination of all Phred quality scores and alignment CIGAR strings",
            "Dynamic 4-bit Fourier transformation of nucleotide sequences into frequency harmonics"
        ],
        "correct": 0,
        "explanation": "CRAM utilizes reference-based compression: rather than storing the full sequence of every aligned read, it stores only the positions and base substitutions that differ from an identical external reference genome sequence, dramatically shrinking file size by 50-70% compared to BAM.",
        "topic": "Genomic File Formats",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-024",
        "question": "Why do high-throughput short-read aligners like BWA-MEM and Bowtie employ the Burrows-Wheeler Transform (BWT) alongside the FM-index?",
        "options": [
            "They compute local sequence alignments using exhaustive Smith-Waterman dynamic programming matrices",
            "They enable exact string matching in linear time proportional to read length, independent of the reference genome size",
            "They translate genomic DNA into 6-frame conceptual translations prior to alignment",
            "They convert short reads into de Bruijn graphs to bypass seed matching"
        ],
        "correct": 1,
        "explanation": "The Burrows-Wheeler Transform, when combined with suffix arrays and auxiliary tables (the FM-index), compresses the reference genome into memory and allows exact string searches in time proportional to the length of the query read O(m), regardless of the multibillion-base size of the reference genome.",
        "topic": "Read Alignment",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-025",
        "question": "What physical signal is measured by the ion-sensitive field-effect transistor (ISFET) sensor array during Ion Torrent semiconductor sequencing?",
        "options": [
            "Fluorescence resonance energy transfer between fluorophores and zinc fingers",
            "Pyrophosphate chemiluminescence catalyzed by firefly luciferase",
            "Deflection of a cantilever beam caused by mechanical nucleotide incorporation",
            "Transient release of hydrogen ions (H+ protons) causing a localized pH change during phosphodiester bond formation"
        ],
        "correct": 3,
        "explanation": "Ion Torrent sequencing detects DNA synthesis directly using semiconductor chips. When a DNA polymerase incorporates a complementary dNTP, a single hydrogen ion (H+ proton) is released as a natural byproduct, inducing a micro-pH shift that is detected as an electrical voltage change by the underlying ISFET sensor.",
        "topic": "Next-Generation Sequencing",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-026",
        "question": "In 454 pyrosequencing, what is the role of the enzyme apyrase in the multi-enzyme reaction mixture?",
        "options": [
            "To convert pyrophosphate (PPi) into adenosine triphosphate (ATP) in the presence of APS",
            "To oxidize luciferin and emit detectable photons of green-blue light",
            "To degrade unincorporated nucleotides and remaining ATP between sequential nucleotide flow cycles",
            "To cleave blocking moieties from the 3'-hydroxyl group of nascent DNA strands"
        ],
        "correct": 2,
        "explanation": "In pyrosequencing, apyrase is a nucleotide-degrading enzyme continuously present in the reaction. It hydrolyzes unincorporated dNTPs and any residual ATP after each cycle, ensuring that signal generation from the current nucleotide flow ceases completely before the next dNTP is introduced.",
        "topic": "Next-Generation Sequencing",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-027",
        "question": "How does Bionano Optical Mapping generate physical genome maps for scaffolding and structural variant detection?",
        "options": [
            "By fluorescently labeling specific sequence motifs on ultra-high-molecular-weight single DNA molecules linearized in nanochannel arrays",
            "By electrophoretic mobility shift assays of radio-labeled oligomers in agarose plugs",
            "By sequencing short 50-bp paired tags linked across 100-kb genomic fosmid clones",
            "By measuring tunneling current across graphene nanopores without fluorescent dyes"
        ],
        "correct": 0,
        "explanation": "Bionano Genomics optical mapping linearizes ultra-high-molecular-weight (UHMW) DNA molecules (hundreds of kilobases long) in nanochannels and images them using fluorescence microscopy after sequence-specific enzymatic tagging (Direct Label and Stain / DLS). The resulting spatial pattern of labels provides physical genomic barcodes for scaffolding and structural variant resolution.",
        "topic": "Genome Mapping",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-028",
        "question": "Why is the Overlap-Layout-Consensus (OLC) assembly paradigm traditionally favored over de Bruijn graph assemblers for long, error-prone third-generation sequencing reads?",
        "options": [
            "OLC constructs an Eulerian path that executes in polynomial time regardless of sequence depth",
            "OLC avoids breaking long reads into short k-mers, directly exploiting long read spans to resolve complex genomic repeats",
            "OLC requires no pairwise sequence alignment between individual reads",
            "OLC relies exclusively on short 31-mer hash tables to eliminate memory bottlenecks"
        ],
        "correct": 1,
        "explanation": "De Bruijn graphs shred reads into short k-mers, discarding the long-range connectivity that gives long reads their power to span repeats. The OLC paradigm compares entire reads to identify pairwise overlaps, constructs an overlap layout graph, and derives consensus sequences, preserving full contiguity across repetitive regions.",
        "topic": "Genome Assembly",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-029",
        "question": "In pre-assembly k-mer frequency analysis (such as GenomeScope), what does the appearance of a secondary peak at half the coverage depth of the main homozygous peak indicate?",
        "options": [
            "Extensive ribosomal RNA gene amplification",
            "High sample heterozygosity with diploid heterozygous k-mers appearing at 0.5x coverage",
            "Severe contamination by bacteriophage phiX174 DNA",
            "Under-representation of high-GC content promoter regions"
        ],
        "correct": 1,
        "explanation": "In a diploid genome k-mer spectrum, heterozygous loci differ between homologous chromosomes, meaning each allele is present at half the frequency of homozygous regions. Consequently, heterozygous k-mers form a distinct peak at half the coverage depth (0.5x) of the primary homozygous k-mer peak.",
        "topic": "Genome Assembly",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-030",
        "question": "What biological feature forms the basis of the BUSCO (Benchmarking Universal Single-Copy Orthologs) metric for assessing genome assembly quality?",
        "options": [
            "The presence, duplication, and fragmentation of evolutionarily conserved single-copy genes within a specific lineage",
            "The percentage of reads that align back to the assembled contigs with zero mismatches",
            "The total number of non-coding telomeric and centromeric tandem repeat arrays assembled",
            "The total count of identified open reading frames greater than 1,000 amino acids"
        ],
        "correct": 0,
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
            "N50 is calculated relative to the total length of the assembled contigs, whereas NG50 is calculated relative to the estimated total genome size",
            "N50 requires an aligned reference genome, while NG50 is strictly a de novo metric"
        ],
        "correct": 2,
        "explanation": "N50 uses the cumulative sum of assembled contig lengths as the denominator (50% of the assembly size). In contrast, NG50 uses the independently estimated biological genome size as the denominator, preventing artificially inflated metrics caused by missing genome fractions or collapsed assemblies.",
        "topic": "Assembly Metrics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-032",
        "question": "In eukaryotic nuclear pre-mRNA splicing, what are the canonical consensus dinucleotides at the 5' splice donor and 3' splice acceptor sites, respectively?",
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
            "Generalized Hidden Markov Models (GHMMs)",
            "Unsupervised k-means clustering",
            "Linear support vector regressors",
            "Recurrent Hopfield attractor networks"
        ],
        "correct": 0,
        "explanation": "Ab initio gene prediction programs like AUGUSTUS and GENSCAN model genomic sequences as Generalized Hidden Markov Models (GHMMs), where hidden states correspond to biological features (exons, introns, promoters, UTRs) and transition/emission probabilities capture splice site motifs, codon usage, and hexamer frequencies.",
        "topic": "Genome Annotation",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-034",
        "question": "Which bioinformatics database uses covariance models (CMs) based on RNA secondary structure alignments to annotate non-coding RNA families?",
        "options": [
            "Pfam",
            "Rfam",
            "InterPro",
            "OMIM"
        ],
        "correct": 1,
        "explanation": "Rfam is a curated database of non-coding RNA families and structured RNA elements. It represents RNA families using covariance models (implemented via the Infernal software suite), which score both primary sequence conservation and secondary structure base-pairing covariation.",
        "topic": "Genome Annotation",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-035",
        "question": "In a standard ChIP-Seq experiment analyzing transcription factor binding, why is an 'input DNA' or 'mock IgG' control library sequenced alongside the immunoprecipitated sample?",
        "options": [
            "To provide negative-strand reads to balance positive-strand sequencing depth",
            "To control for sonication bias, chromatin accessibility, sequencing mappability, and copy number variations",
            "To calibrate fluorescent laser intensity during flow cell imaging",
            "To amplify low-abundance antibody heavy and light chain variable regions"
        ],
        "correct": 1,
        "explanation": "Input DNA (cross-linked and sonicated DNA without antibody enrichment) or mock IgG controls account for uneven chromatin shearing, open chromatin hypersensitivity, local genomic copy number variations, and PCR/sequencing mappability biases, preventing false-positive peak calls in peak-calling algorithms like MACS2.",
        "topic": "Epigenomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-036",
        "question": "Which histone post-translational modification is canonically enriched at active promoters near the transcription start sites (TSS) of protein-coding genes?",
        "options": [
            "H3K4me3",
            "H3K27me3",
            "H3K9me3",
            "H4K20me3"
        ],
        "correct": 0,
        "explanation": "Trimethylation of histone H3 lysine 4 (H3K4me3) is the classical hallmark of active or poised eukaryotic transcription start sites and promoters. In contrast, H3K27me3 is associated with Polycomb-mediated repression, H3K9me3 with constitutive heterochromatin, and H3K27ac marks active enhancers.",
        "topic": "Epigenomics",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-037",
        "question": "What is the molecular mechanism underlying the Assay for Transposase-Accessible Chromatin using sequencing (ATAC-Seq)?",
        "options": [
            "Micrococcal nuclease selectively digests all nucleosome-free DNA, leaving only core histones for sequencing",
            "Hyperactive mutant Tn5 transposase simultaneously fragments DNA and inserts sequencing adapters specifically into open, accessible chromatin regions",
            "DNase I endonuclease cleaves methylated CpG islands to release chromatin loops",
            "Formaldehyde crosslinks RNA polymerase II to transcription termination signals"
        ],
        "correct": 1,
        "explanation": "ATAC-Seq utilizes a hyperactive Tn5 transposase loaded with sequencing adapters. Because bulky Tn5 is sterically excluded from dense heterochromatin and nucleosomes, it preferentially integrates its adapters into accessible, nucleosome-free chromatin regions, creating an amplified library of open chromatin in a single step.",
        "topic": "Epigenomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-038",
        "question": "Why does Reduced Representation Bisulfite Sequencing (RRBS) utilize the restriction enzyme MspI (cleavage motif: C^CGG) during library preparation?",
        "options": [
            "MspI cleaves only methylated cytosines, enriching for methylated heterochromatin",
            "MspI deaminates unmethylated cytosines into thymines prior to PCR",
            "MspI cuts regardless of CpG methylation status and enriches for CpG-dense promoter and island regions while reducing sequencing cost",
            "MspI specifically fragments long repetitive retrotransposons to suppress their amplification"
        ],
        "correct": 2,
        "explanation": "MspI recognizes the palindromic sequence 5'-CCGG-3' and cleaves between the cytosines regardless of CpG methylation. Because its recognition site contains a central CpG, digestion enriches for CpG-rich islands and gene promoters, allowing high-depth methylation profiling of ~85% of CpG islands using only a fraction of whole-genome sequencing costs.",
        "topic": "Epigenomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-039",
        "question": "What major technical benefit does Enzymatic Methyl-seq (EM-seq) provide over conventional sodium bisulfite conversion for DNA methylation mapping?",
        "options": [
            "It utilizes radioactive phosphorus-32 to bypass optical detection instruments",
            "It directly converts all adenine bases into guanines without modifying pyrimidines",
            "It allows simultaneous sequencing of 20 proteins on the same flow cell",
            "It eliminates DNA degradation and fragmentation caused by harsh chemical bisulfite treatment, preserving long DNA templates with higher library complexity"
        ],
        "correct": 3,
        "explanation": "Sodium bisulfite treatment involves extreme acidic pH and high temperatures, which damages and degrades >90% of input DNA through depurination and backbone breakage. EM-seq uses two sequential enzymatic steps (TET2/oxidation and APOBEC3A deamination) under physiological conditions, preserving DNA integrity and yielding higher mapping rates and uniform GC coverage.",
        "topic": "Epigenomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-040",
        "question": "In the loop extrusion model of mammalian genome organization, what two molecular complexes establish and delineate Topologically Associating Domain (TAD) boundaries?",
        "options": [
            "DNA topoisomerase II and histone deacetylase HDAC1",
            "Cohesin ring complexes that extrude chromatin loops and CTCF zinc-finger proteins bound at convergent motif orientations",
            "Polycomb Repressive Complex 2 (PRC2) and TATA-binding protein",
            "PCNA sliding clamps and the Origin Recognition Complex (ORC)"
        ],
        "correct": 1,
        "explanation": "Topologically Associating Domains (TADs) are formed by cohesin ring complexes that extrude chromatin loops until they encounter CTCF proteins bound to DNA motifs in a convergent (facing each other) orientation. CTCF acts as a molecular boundary that stalls cohesin translocation, insulating interactions within the domain.",
        "topic": "3D Genomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-041",
        "question": "Why is Transcripts Per Kilobase Million (TPM) preferred over Reads Per Kilobase Million (RPKM) or FPKM when comparing gene expression across multiple biological RNA-Seq samples?",
        "options": [
            "TPM normalizes for gene length first and sequencing depth second, ensuring the sum of normalized reads is identical across all samples",
            "TPM divides reads by total mapped reads first, resulting in varying sample sums",
            "TPM relies strictly on non-parametric Wilcoxon rank-sum statistics rather than raw counts",
            "TPM corrects for 3'-to-5' sequence degradation using synthetic spike-in oligos"
        ],
        "correct": 0,
        "explanation": "In TPM, read counts are divided by gene length (in kilobases) first, and then normalized by the sum of all length-normalized values divided by 10^6. This guarantees that the sum of all TPMs in every sample equals exactly 1,000,000, enabling valid direct proportional comparisons between different sequencing libraries.",
        "topic": "Transcriptomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-042",
        "question": "Why do RNA-Seq differential expression tools such as DESeq2 and edgeR model count data using a Negative Binomial distribution rather than a standard Poisson distribution?",
        "options": [
            "Gene counts follow continuous normal bell-shaped distributions with infinite tails",
            "Poisson models cannot evaluate datasets with more than two experimental conditions",
            "Biological replicates exhibit overdispersion where variance exceeds the mean, violating the Poisson assumption of equal mean and variance",
            "The negative binomial distribution eliminates the need to normalize for sequencing depth"
        ],
        "correct": 2,
        "explanation": "A Poisson distribution assumes that variance equals the mean (Var = \u00b5). In biological RNA-Seq replicates, biological variability introduces overdispersion (Var = \u00b5 + \u03b1*\u00b5^2, where \u03b1 is the dispersion parameter). The Negative Binomial (Gamma-Poisson mixture) model captures this extra-Poisson variance, preventing inflated false-discovery rates.",
        "topic": "Transcriptomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-043",
        "question": "In droplet-based single-cell RNA sequencing (e.g., 10x Genomics Chromium), what three critical functional elements are covalently attached to the hydrogel bead oligonucleotides?",
        "options": [
            "T7 RNA polymerase promoter, SP6 terminator, and an m6A affinity aptamer",
            "Cell barcode (identifying the cell), Unique Molecular Identifier (UMI, identifying the transcript), and an oligo(dT) capture sequence",
            "Restriction endonuclease EcoRI cleavage site, 6xHis affinity tag, and an internal ribosomal entry site",
            "Streptavidin biotin-binding pocket, Phred quality tag, and a 16S rRNA primer"
        ],
        "correct": 1,
        "explanation": "Each microfluidic bead in droplet scRNA-seq delivers oligonucleotides containing: (1) an Illumina sequencing adapter, (2) a bead-specific Cell Barcode (CB) that labels all transcripts from that droplet, (3) a random Unique Molecular Identifier (UMI) to quantify original mRNA molecules, and (4) an oligo(dT) tract to hybridize polyadenylated mRNA.",
        "topic": "Single-Cell Genomics",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-044",
        "question": "What computational approach is used by doublet detection algorithms (such as Scrublet and DoubletFinder) in single-cell transcriptomics?",
        "options": [
            "Measuring the total physical volume of the cell using forward light scatter during flow cytometry",
            "Counting the number of methylated histones per chromosome in the nuclear matrix",
            "Synthetically simulating artificial doublets by merging observed single-cell expression profiles and scoring cells with high similarity to simulated doublets",
            "Filtering out all cells that express housekeeping genes like GAPDH and ACTB"
        ],
        "correct": 2,
        "explanation": "Algorithms like Scrublet generate in silico artificial doublets by randomly combining the transcriptomic count vectors of observed single cells. They construct a k-nearest-neighbor graph combining real cells and synthetic doublets, scoring real cells based on the local fraction of synthetic doublets surrounding them.",
        "topic": "Single-Cell Genomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-045",
        "question": "In array-based spatial transcriptomics (such as 10x Genomics Visium), how is spatial location information mapped back to histology tissue images?",
        "options": [
            "By utilizing capture oligonucleotides on the slide that contain unique spatial coordinate barcodes printed at known physical grid coordinates",
            "By laser-dissecting each single cell onto an individual MALDI target plate",
            "By measuring fluorescence lifetimes of endogenous NADH and FAD coenzymes",
            "By micro-injecting radioactive isotope tracers into tissue sections before cryosectioning"
        ],
        "correct": 0,
        "explanation": "Visium spatial transcriptomics slides contain thousands of barcoded capture spots (55 \u00b5m diameter) arranged in a defined geometric grid. Each spot contains millions of capture oligonucleotides sharing a unique spatial barcode. After permeabilization, tissue mRNAs bind to the adjacent spot, encoding coordinate origin into the sequenced cDNA.",
        "topic": "Spatial Genomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-046",
        "question": "What optical barcoding strategy allows Multiplexed Error-Robust Fluorescence In Situ Hybridization (MERFISH) to accurately identify hundreds of RNA species in intact cells?",
        "options": [
            "Single-fluorophore intensity dilution curves measured with confocal lasers",
            "Sequential rounds of hybridization, imaging, and chemical cleavage using error-detecting binary Hamming barcodes",
            "Enzymatic sequencing-by-ligation of fluorescent octamers on fixed tissue slices",
            "Radiolabeled phosphorimaging of hybridizing Northern blot probes"
        ],
        "correct": 1,
        "explanation": "MERFISH assigns each target RNA species a unique binary barcode (e.g. 16-bit code with a Modified Hamming Distance of 4, MHD4). Successive rounds of fluorescent readout probe hybridization and imaging register '1's and '0's. The Hamming distance allows single-bit error detection and correction, enabling robust multiplexing of thousands of transcripts in single cells.",
        "topic": "Spatial Genomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-047",
        "question": "What Protospacer Adjacent Motif (PAM) sequence is recognized by Streptococcus pyogenes Cas9 (SpCas9), and where is it situated relative to the target protospacer?",
        "options": [
            "5'-NGG-3' situated immediately 3' of the non-target protospacer strand",
            "5'-TTTV-3' situated immediately 5' of the target strand",
            "5'-NNNNGATT-3' situated within the internal loop of the sgRNA",
            "5'-AAAN-3' situated at the cleavage breakpoint of the target strand"
        ],
        "correct": 0,
        "explanation": "SpCas9 recognizes the canonical 5'-NGG-3' PAM motif located immediately adjacent to the 3' end of the 20-nucleotide protospacer target sequence on the non-target DNA strand. Cas9 cleaves both strands 3 base pairs upstream of this PAM.",
        "topic": "Genome Editing",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-048",
        "question": "Which unique biochemical property distinguishes Cas12a (formerly Cpf1) endonuclease from standard SpCas9?",
        "options": [
            "It requires both a crRNA and a tracrRNA to form a catalytically active ribonucleoprotein",
            "It cleaves only single-stranded RNA molecules without interacting with DNA",
            "It operates exclusively at elevated temperatures above 75 \u00b0C in thermophilic Archaea",
            "It recognizes a 5' T-rich PAM (5'-TTTV-3'), generates staggered 5' overhang cuts, and possesses collateral non-specific ssDNA cleavage activity upon target activation"
        ],
        "correct": 3,
        "explanation": "Cas12a utilizes a single crRNA without a tracrRNA, recognizes a 5'-TTTV-3' PAM on the 5' side of the protospacer, and introduces a staggered double-strand break with 4-5 nt 5' cohesive overhangs. Importantly, binding its complementary target triggers promiscuous, non-specific single-stranded DNA collateral trans-cleavage activity (used in DETECTR diagnostics).",
        "topic": "Genome Editing",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-049",
        "question": "In CRISPR interference (CRISPRi) technology, how is gene transcription suppressed without inducing DNA double-strand breaks?",
        "options": [
            "Exonuclease III is targeted to the promoter to degrade the 3' UTR",
            "Single-guide RNAs direct ribonuclease H to cleave nascent pre-mRNA in the nucleus",
            "A catalytically inactive 'dead' Cas9 (dCas9) fused to a transcriptional repressor domain (e.g., KRAB) sterically blocks RNA polymerase elongation and recruits repressive chromatin modifiers",
            "dCas9 permanently methylates all adenine residues within the core promoter"
        ],
        "correct": 2,
        "explanation": "CRISPRi utilizes catalytically dead Cas9 (dCas9; carrying D10A and H840A mutations), which binds target DNA with high specificity without cleaving it. Fused to a repressive domain like the Kr\u00fcppel-associated box (KRAB), it sterically blocks transcription factor/RNA polymerase binding and recruits histone methyltransferases (e.g. SETDB1) to epigenetically silence transcription.",
        "topic": "Functional Genomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-050",
        "question": "What chemical conversion is catalyzed by first- and second-generation Cytosine Base Editors (CBEs) to create targeted single-base conversions?",
        "options": [
            "Hydrolysis of adenine to inosine via adenosine deaminase",
            "Alkylation of guanine to O6-methylguanine triggering transversion to C\u2022G",
            "Oxidation of 5-methylcytosine to 5-formylcytosine",
            "Hydrolytic deamination of cytosine to uracil, ultimately resulting in a C\u2022G to T\u2022A transition"
        ],
        "correct": 3,
        "explanation": "CBEs consist of a Cas9 nickase fused to a cytidine deaminase (e.g., rAPOBEC1) and a Uracil Glycosylase Inhibitor (UGI). Cytidine deaminase deaminates targeted cytosine (C) to uracil (U). During subsequent DNA replication or repair, DNA polymerase interprets U as thymine (T), resulting in a precise C\u2022G to T\u2022A transition without double-strand breaks.",
        "topic": "Genome Editing",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-051",
        "question": "Which engineered catalytic enzyme was evolved in the laboratory to develop Adenine Base Editors (ABEs) capable of directing A\u2022T to G\u2022C transitions?",
        "options": [
            "Bacterial tRNA adenosine deaminase (TadA) evolved to accept single-stranded DNA as a substrate",
            "Mammalian terminal deoxynucleotidyl transferase (TdT)",
            "Human activation-induced cytidine deaminase (AID)",
            "Bacteriophage T4 polynucleotide kinase (PNK)"
        ],
        "correct": 0,
        "explanation": "Naturally occurring adenosine deaminases act exclusively on RNA. David Liu's group engineered an Escherichia coli tRNA-specific adenosine deaminase (TadA) via directed evolution to accept single-stranded DNA. Fused to Cas9 nickase, TadA deaminates adenine to inosine (I), which is read as guanine (G) by polymerases, achieving A\u2022T to G\u2022C base editing.",
        "topic": "Genome Editing",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-052",
        "question": "What are the two functional sequence components located on the extended 3' extension of a prime editing guide RNA (pegRNA) used in Prime Editing?",
        "options": [
            "A Poly-A tail and a 7-methylguanosine cap structure",
            "A TATA box motif and an RNA polymerase III terminator",
            "A nuclear localization signal (NLS) and a self-cleaving hepatitis delta virus ribozyme",
            "A Primer Binding Site (PBS) and a Reverse Transcription (RT) template encoding the desired edit"
        ],
        "correct": 3,
        "explanation": "In Prime Editing, the pegRNA features an engineered 3' extension containing: (1) a Primer Binding Site (PBS) that hybridizes to the nicked non-target DNA strand, and (2) a Reverse Transcription (RT) template that encodes the edit. An engineered reverse transcriptase fused to Cas9 nickase copies the template directly into the genomic locus.",
        "topic": "Genome Editing",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-053",
        "question": "In genome-wide pooled CRISPR knockout screening, what is the primary statistical function of the MAGeCK (Model-based Analysis of Genome-wide CRISPR-Cas9 Knockout) algorithm?",
        "options": [
            "To assemble de novo transcriptome contigs from non-overlapping short reads",
            "To identify significantly positively or negatively selected genes by evaluating sgRNA abundance shifts between treatment and control conditions",
            "To predict tertiary crystal structures of Cas9-sgRNA ribonucleoprotein complexes",
            "To compute phylogenetic trees based on mitochondrial cytochrome c oxidase divergence"
        ],
        "correct": 1,
        "explanation": "MAGeCK uses a negative binomial model to test sgRNA read count changes between treatment and control conditions, and utilizes a robust ranking algorithm (modified alpha-RRA) to integrate information from multiple independent sgRNAs targeting the same gene, determining gene-level negative (depletion/essentiality) or positive (resistance) selection.",
        "topic": "Functional Genomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-054",
        "question": "In molecular evolutionary genetics, what does a non-synonymous to synonymous substitution rate ratio (dN/dS, or omega) significantly greater than 1.0 (dN/dS > 1) indicate?",
        "options": [
            "Strict purifying (negative) purifying selection preserving protein sequence",
            "Complete neutral genetic drift operating in non-functional pseudogenes",
            "Lethal accumulation of deleterious frameshift mutations",
            "Positive (diversifying) Darwinian selection driving evolutionary amino acid divergence"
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
            "GC content across all chromosomal arms is maintained at precisely 50%",
            "The ratio of non-synonymous to synonymous fixed differences between species equals the ratio of non-synonymous to synonymous polymorphisms within a species",
            "All single nucleotide variants adhere strictly to Hardy-Weinberg equilibrium",
            "The rate of transitions equals the rate of transversions across all codon positions"
        ],
        "correct": 1,
        "explanation": "The McDonald-Kreitman test compares non-synonymous and synonymous variation within a species (polymorphism, Pn and Ps) with variation fixed between species (divergence, Dn and Ds). Under the neutral theory null hypothesis, the ratio Dn/Ds should equal Pn/Ps; an excess of non-synonymous divergence (Dn/Ds > Pn/Ps) indicates adaptive protein evolution.",
        "topic": "Molecular Evolution",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-056",
        "question": "What distinction defines orthologous genes versus paralogous genes?",
        "options": [
            "Orthologs originate from horizontal gene transfer, whereas paralogs originate from endosymbiosis",
            "Orthologs are found exclusively in prokaryotes, while paralogs are unique to eukaryotes",
            "Orthologs lack introns, whereas paralogs contain multiple untranslated exons",
            "Orthologs arise via speciation events and typically retain ancestral functions; paralogs arise via gene duplication events within a lineage"
        ],
        "correct": 3,
        "explanation": "Orthologs are genes in different species that diverged due to a speciation event; they typically perform equivalent biological functions in both species. Paralogs are genes that arose by gene duplication within a genome; duplication frees one copy from selective constraints, often leading to subfunctionalization or neofunctionalization.",
        "topic": "Comparative Genomics",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-057",
        "question": "What evolutionary event is formalized by Susumu Ohno's '2R Hypothesis' regarding vertebrate genome architecture?",
        "options": [
            "Two distinct waves of viral retrotransposition generated modern mammalian chromosomes",
            "Two independent endosymbiotic acquisitions gave rise to the chloroplast and mitochondrion",
            "Two rounds of chromosome fission cleaved single circular chromosomes into linear pairs",
            "Two ancestral whole-genome duplication (WGD) rounds occurred during early vertebrate evolution"
        ],
        "correct": 3,
        "explanation": "Susumu Ohno's 2R hypothesis states that the vertebrate lineage underwent two rounds of whole-genome duplication (WGD) during early chordate evolution. This genomic expansion accounts for the presence of four paralogous Hox gene clusters (HoxA, HoxB, HoxC, HoxD) in vertebrates compared to the single cluster in invertebrates like amphioxus.",
        "topic": "Comparative Genomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-058",
        "question": "What catastrophic chromosomal phenomenon is characterized by the localized shattering of one or a few chromosomes followed by haphazard, error-prone reassembly via non-homologous end joining?",
        "options": [
            "Robertsonian translocation",
            "Telomere crisis senescence",
            "Homologous recombination crossover",
            "Chromothripsis"
        ],
        "correct": 3,
        "explanation": "Chromothripsis is a single catastrophic event in which one or a few chromosome segments shatter into dozens to hundreds of pieces (often inside aberrant micronuclei) and are randomly reassembled by non-homologous end joining (NHEJ). This creates complex derivative chromosomes with alternating copy-number states, frequently seen in cancer.",
        "topic": "Structural Variation",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-059",
        "question": "In paired-end Illumina sequencing, what signature indicates the presence of a genomic deletion in the sequenced sample relative to the reference genome?",
        "options": [
            "Read pairs where both forward and reverse reads map exclusively to the positive strand",
            "Zero mapping quality scores across every read in the region",
            "A sudden ten-fold increase in local sequencing depth",
            "Discordant read pairs whose mapped distance (insert size) on the reference is significantly larger than the library physical fragment size"
        ],
        "correct": 3,
        "explanation": "When a genomic deletion is present in the sample relative to the reference genome, the DNA fragments span across the deleted region. When these reads are aligned back to the reference genome, the apparent distance between the read pair appears significantly larger than the actual physical insert size of the sequencing library.",
        "topic": "Structural Variation",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-060",
        "question": "In cytogenomic diagnostics, what is the principle of Array Comparative Genomic Hybridization (aCGH)?",
        "options": [
            "Single-molecule optical sequencing of linearized metaphase chromosomes in nanochannels",
            "Competitive hybridization of differentially fluorophore-labeled test and normal reference genomic DNA to mapped oligonucleotide probes on a glass microarray",
            "Fluorescence polarization microscopy measuring chromosome migration through agarose gels",
            "Chromatin precipitation using antibodies directed against histone acetyltransferases"
        ],
        "correct": 1,
        "explanation": "In array CGH, test genomic DNA (e.g. Cy5/red) and normal reference DNA (e.g. Cy3/green) are differentially labeled and competitively hybridized to a microarray containing locus-specific oligonucleotide probes. The resulting red-to-green fluorescence ratio at each probe measures copy number gains (duplications) or losses (deletions).",
        "topic": "Structural Variation",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-061",
        "question": "In population genetics, how does the squared correlation coefficient (r^2) metric of Linkage Disequilibrium (LD) relate to statistical power in Genome-Wide Association Studies (GWAS)?",
        "options": [
            "r^2 equals 1.0 only between markers situated on different non-homologous chromosomes",
            "r^2 is independent of minor allele frequency and population history",
            "Sample size must be increased by a factor of 1/r^2 to detect an ungenotyped causal variant using an indirect proxy marker",
            "A high r^2 indicates that two loci undergo independent Mendelian assortment"
        ],
        "correct": 2,
        "explanation": "In GWAS, r^2 quantifies the correlation between alleles at two loci. If an ungenotyped causal variant is tagged by a genotyped marker with linkage disequilibrium r^2, the effective sample size to detect the association is reduced proportionally to N * r^2. Thus, detecting the association requires increasing sample size by 1/r^2.",
        "topic": "Population Genomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-062",
        "question": "In statistical genetics, what biological property is inferred when Tajima's D statistic yields a significantly negative value (D < -2)?",
        "options": [
            "Balancing selection maintaining multiple alleles at intermediate frequencies",
            "Severe recent population bottlenecks driving genetic homogenization",
            "Absence of any de novo single nucleotide mutations across evolutionary time",
            "Excess of rare low-frequency alleles, indicative of recent population expansion or a selective sweep (positive selection)"
        ],
        "correct": 3,
        "explanation": "Tajima's D compares the average number of pairwise nucleotide differences (pi) with the number of segregating sites (S). A significantly negative D indicates an excess of rare alleles compared to neutral expectations, which typically results from a recent population expansion or recovery from a selective sweep (purifying or positive selection).",
        "topic": "Population Genomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-063",
        "question": "What biological interpretation corresponds to Wright's Fixation Index Fst approaching 0 (Fst \u2248 0) between two geographic sub-populations?",
        "options": [
            "Complete reproductive isolation with fixed allelic differences at all loci",
            "Extensive gene flow with negligible genetic differentiation between the populations (panmixia)",
            "High inbreeding depression within both subpopulations",
            "Complete loss of heterozygosity in both populations"
        ],
        "correct": 1,
        "explanation": "Wright's Fixation Index (Fst) measures population differentiation based on genetic polymorphism. Fst ranges from 0 to 1; an Fst value close to 0 indicates no genetic differentiation between subpopulations (frequent gene flow and shared allele frequencies), whereas Fst = 1 indicates complete fixation of different alleles.",
        "topic": "Population Genomics",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-064",
        "question": "In a Genome-Wide Association Study (GWAS) Quantile-Quantile (Q-Q) plot, what does a genomic inflation factor (lambda_GC) significantly greater than 1.10 typically signify?",
        "options": [
            "Systematic inflation of test statistics caused by uncorrected population stratification or cryptic sample relatedness",
            "Insufficient sequencing coverage depth across all chromosomal loci",
            "Absolute absence of any false discovery rate in the association study",
            "Complete absence of linkage disequilibrium across the entire genome"
        ],
        "correct": 0,
        "explanation": "The genomic inflation factor (lambda_GC) compares the median observed chi-square test statistic against the theoretical null median. A lambda_GC > 1.05-1.10 indicates systematic inflation across the entire genome, commonly caused by population stratification (ancestral differences between cases and controls) or cryptic familial relatedness, requiring principal component adjustment.",
        "topic": "GWAS",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-065",
        "question": "How is an individual's Polygenic Risk Score (PRS) computationally calculated from GWAS summary statistics?",
        "options": [
            "By averaging the Phred quality scores of all heterozygous single nucleotide variants",
            "By dividing the total count of non-synonymous mutations by the mitochondrial genome copy number",
            "By summing the number of risk alleles carried by the individual, each weighted by its estimated per-allele effect size (log odds ratio or beta coefficient)",
            "By multiplying the individual's chromosomal karyotype number by their age in years"
        ],
        "correct": 2,
        "explanation": "A Polygenic Risk Score (PRS) provides an individual estimate of genetic liability for a complex trait. It is calculated as the sum across multiple risk-associated SNPs of the number of risk alleles carried by the individual (0, 1, or 2) multiplied by the corresponding effect size (beta or log odds ratio) estimated from independent GWAS.",
        "topic": "Medical Genomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-066",
        "question": "Under the ACMG/AMP variant interpretation guidelines, what does the evidence criterion 'PVS1' designate?",
        "options": [
            "A de novo mutation with confirmed parental identity",
            "A synonymous variant showing 100% conservation across all vertebrates",
            "Pathogenic Very Strong evidence assigned to null variants (frameshift, nonsense, canonical splice site) in genes where loss-of-function is an established disease mechanism",
            "A common variant with allele frequency > 5% in population databases"
        ],
        "correct": 2,
        "explanation": "In the ACMG/AMP clinical variant interpretation framework, PVS1 is the highest level of pathogenic evidence ('Pathogenic Very Strong'). It is applied to predicted null variants\u2014nonsense, frameshift, initiation codon disruption, or canonical +/-1,2 splice-site alterations\u2014in genes where loss-of-function is known to cause the disease.",
        "topic": "Medical Genomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-067",
        "question": "In bacterial 16S rRNA gene profiling, what is the primary advantage of Amplicon Sequence Variants (ASVs, generated by DADA2) over traditional 97% Operational Taxonomic Units (OTUs)?",
        "options": [
            "ASVs sequence the entire 5-Mb bacterial chromosome in a single run",
            "ASVs eliminate the requirement for PCR primers during library amplification",
            "ASVs resolve exact sequence variants down to single-nucleotide biological differences without arbitrary clustering thresholds and can be compared across independent studies",
            "ASVs completely eradicate the need for reference taxonomic databases like SILVA or Greengenes"
        ],
        "correct": 2,
        "explanation": "Traditional OTUs cluster sequences at an arbitrary similarity threshold (typically 97%), obscuring fine-scale biological variation. In contrast, ASV algorithms (e.g. DADA2, Deblur) use statistical error models to distinguish true biological sequences from PCR/sequencing errors, resolving variants down to single-nucleotide differences that act as persistent biological labels.",
        "topic": "Metagenomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-068",
        "question": "Which ecological diversity index incorporates both species richness (number of distinct taxa) and species evenness (equitability of relative abundances)?",
        "options": [
            "Chao1 index",
            "Jaccard similarity coefficient",
            "Shannon diversity index (H')",
            "S\u00f8rensen-Dice dissimilarity index"
        ],
        "correct": 2,
        "explanation": "The Shannon diversity index (H' = -sum(p_i * ln(p_i))) integrates both species richness (how many species are present) and evenness (how equally individuals are distributed among species). In contrast, Chao1 is primarily a non-parametric richness estimator estimating the number of rare, unobserved taxa.",
        "topic": "Metagenomics",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-069",
        "question": "What distinguishes the Weighted UniFrac distance metric from the Unweighted UniFrac metric in microbial ecology?",
        "options": [
            "Weighted UniFrac evaluates eukaryotic fungi, whereas Unweighted UniFrac evaluates bacteria",
            "Weighted UniFrac requires shotgun metagenomic sequencing, whereas Unweighted UniFrac uses qPCR",
            "Weighted UniFrac ignores phylogenetic tree topologies completely",
            "Weighted UniFrac considers both the phylogenetic branch lengths and the relative abundance of taxa, whereas Unweighted UniFrac considers only presence/absence"
        ],
        "correct": 3,
        "explanation": "UniFrac measures phylogenetic beta-diversity between microbial communities. Unweighted UniFrac measures the fraction of unique phylogenetic branch length between samples, capturing presence/absence (community membership). Weighted UniFrac weights branch lengths by the relative abundance of taxa, capturing community structure shifts.",
        "topic": "Metagenomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-070",
        "question": "Why is clinical screening for TPMT (Thiopurine S-methyltransferase) polymorphisms critical before initiating therapy with 6-mercaptopurine or azathioprine?",
        "options": [
            "TPMT hyperactivates thiopurines, causing lethal hypercalcemia",
            "Patients with inherited TPMT deficiency cannot metabolize thiopurines to inactive metabolites, accumulating toxic thioguanine nucleotides that cause life-threatening myelosuppression",
            "TPMT mutations induce immediate anaphylactic immunoglobulin E crosslinking",
            "TPMT gene duplication prevents thiopurines from crossing the blood-brain barrier"
        ],
        "correct": 1,
        "explanation": "TPMT inactivates thiopurine antimetabolites (azathioprine, 6-mercaptopurine). Individuals carrying homozygous loss-of-function alleles (e.g. TPMT*2, *3A, *3C) lack enzyme activity, shunting thiopurine metabolism into cytotoxic thioguanine nucleotides (TGNs) that incorporate into DNA, causing severe, fatal bone marrow suppression.",
        "topic": "Pharmacogenomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-071",
        "question": "Why are individuals classified as CYP2D6 'ultra-rapid metabolizers' at high risk of toxicity when prescribed the analgesic prodrug codeine?",
        "options": [
            "They fail to convert codeine into its active form, experiencing severe hyperalgesia",
            "CYP2D6 converts codeine into irreversible hepatotoxic quinone-imine intermediates",
            "Codeine accumulates unchanged in renal glomeruli, precipitating acute kidney tubular necrosis",
            "They convert codeine into morphine at an abnormally accelerated rate, risking potentially fatal respiratory depression"
        ],
        "correct": 3,
        "explanation": "Codeine is a prodrug with negligible analgesic activity; it requires bioactivation to morphine by hepatic CYP2D6. Individuals carrying multiple functional copies of CYP2D6 (ultra-rapid metabolizers) convert codeine to morphine rapidly and extensively, resulting in toxic morphine blood concentrations and life-threatening respiratory depression.",
        "topic": "Pharmacogenomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-072",
        "question": "Genetic screening for which human leukocyte antigen (HLA) allele is clinically mandated to prevent severe, potentially fatal drug-induced hypersensitivity to the antiretroviral agent abacavir?",
        "options": [
            "HLA-A*02:01",
            "HLA-B*57:01",
            "HLA-B*27:05",
            "HLA-DRB1*15:01"
        ],
        "correct": 1,
        "explanation": "Carriage of the HLA-B*57:01 allele is strongly associated with severe, potentially fatal abacavir hypersensitivity syndrome (AHS). Abacavir binds within the antigen-recognition cleft of HLA-B*57:01, altering the peptide-binding repertoire and triggering a massive autoimmune CD8+ T-cell response. Screening is mandatory prior to treatment.",
        "topic": "Pharmacogenomics",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-073",
        "question": "Which two genes are primarily responsible for the genetic variation in therapeutic dose requirements of the oral anticoagulant warfarin?",
        "options": [
            "CYP3A4 and MDR1",
            "CYP2C9 (pharmacokinetics) and VKORC1 (pharmacodynamics)",
            "TPMT and DPYD",
            "EGFR and KRAS"
        ],
        "correct": 1,
        "explanation": "Warfarin dosing is guided by variants in CYP2C9 and VKORC1. CYP2C9 metabolizes the more potent S-enantiomer of warfarin; loss-of-function variants (*2, *3) reduce clearance, requiring lower doses. VKORC1 encodes vitamin K epoxide reductase (warfarin's drug target); promoter variant -1639G>A reduces expression, markedly increasing warfarin sensitivity.",
        "topic": "Pharmacogenomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-074",
        "question": "What structural hallmark characterizes Pathogenicity Islands (PAIs) integrated into bacterial chromosomal genomes?",
        "options": [
            "Complete absence of any promoter or ribosomal binding sequences",
            "Atypical GC-content relative to the host chromosome, flanking direct repeats or tRNA gene insertion sites, and presence of mobility genes (integrases/transposases)",
            "Ubiquitous presence of eukaryotic intron-exon splice boundary sequences",
            "Enrichment in non-coding telomeric hexanucleotide TTAGGG tandem repeats"
        ],
        "correct": 1,
        "explanation": "Pathogenicity Islands (PAIs) are large genomic regions acquired via horizontal gene transfer. They are characterized by: (1) atypical G+C content differing from the core genome, (2) frequent integration into tRNA genes, (3) flanking direct repeat sequences, and (4) functional mobility genes (integrases, IS elements) alongside virulence factor cassettes.",
        "topic": "Microbial Genomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-075",
        "question": "How do bacterial integrons capture, integrate, and express exogenous antibiotic resistance gene cassettes?",
        "options": [
            "An integron-encoded integrase (IntI) catalyzes site-specific recombination between a circular cassette attC site and the integron attI site, placing cassettes under a common promoter (Pc)",
            "Through non-specific homologous end-joining catalyzed by RecA across open reading frames",
            "By rolling-circle transposon hopping mediated by IS6110 insertion elements",
            "Through Cas13-mediated RNA cleavage followed by reverse transcriptase integration"
        ],
        "correct": 0,
        "explanation": "Bacterial integrons possess an integrase gene (intI), a recombination site (attI), and a promoter (Pc). Free circular gene cassettes possessing an attC recombination site are captured via site-specific recombination catalyzed by IntI into the attI site, aligning cassette open reading frames with the Pc promoter for transcription.",
        "topic": "Microbial Genomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-076",
        "question": "What cellular protein interacts with HIV-1 integrase to direct proviral integration preferentially into actively transcribed gene bodies?",
        "options": [
            "LEDGF/p75 (Lens epithelium-derived growth factor)",
            "CD4 surface glycoprotein receptor",
            "CCR5 chemokine coreceptor",
            "APOBEC3G cytidine deaminase"
        ],
        "correct": 0,
        "explanation": "HIV-1 integrates preferentially into transcriptionally active genes in chromatin. This targeting is mediated by the host chromatin reader protein LEDGF/p75 (encoded by PSIP1), which binds both the HIV-1 integrase enzyme and trimethylated histone H3 lysine 36 (H3K36me3), a hallmark of active transcription elongation.",
        "topic": "Viral Genomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-077",
        "question": "What synthetic redesign strategy is implemented in the Synthetic Yeast Genome Project (Sc2.0) to facilitate inducible, genome-wide structural diversity?",
        "options": [
            "Total replacement of the four natural ribonucleotides with synthetic unnatural xenonucleic acids",
            "Complete deletion of all histone genes to eliminate nucleosome assembly",
            "Substitution of all circular mitochondrial genomes with linear viral plasmids",
            "Insertion of symmetrical loxP sites (loxPsym) downstream of non-essential genes to enable inducible genomic rearranging via SCRaMbLE upon Cre expression"
        ],
        "correct": 3,
        "explanation": "In the Sc2.0 synthetic yeast project, loxPsym (symmetrical loxP) sites are inserted downstream of all non-essential genes. When Cre recombinase is induced (SCRaMbLE system: Synthetic Chromosome Rearrangement and Modification by LoxP-mediated Evolution), random inversions, deletions, duplications, and translocations generate massive phenotypic diversity.",
        "topic": "Synthetic Genomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-078",
        "question": "What unexpected biological finding emerged from the design and synthesis of the minimal bacterial genome JCVI-syn3.0 (473 genes, 531 kb)?",
        "options": [
            "The bacterium grew at an accelerated doubling rate of 5 minutes without any ribosomes",
            "The organism could survive and replicate completely devoid of a lipid bilayer cell membrane",
            "149 genes (nearly one-third of the minimal genome) were of completely unknown biological function yet essential for cellular viability",
            "All metabolic enzymes were completely replaced by synthetic catalytic ribozymes"
        ],
        "correct": 2,
        "explanation": "In creating the minimal synthetic bacterial genome JCVI-syn3.0, the Venter Institute identified 473 essential genes required for autonomous cellular life. Strikingly, 149 of these essential genes (~31%) had completely uncharacterized biological functions, highlighting profound gaps in fundamental cellular biology.",
        "topic": "Synthetic Genomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-079",
        "question": "In genome recoding of Escherichia coli strain C321.\u0394A, what genetic modification enabled the dedicated assignment of the UAG codon to non-canonical amino acids?",
        "options": [
            "Complete deletion of DNA polymerase I, II, and III",
            "Introduction of an amber suppressor tRNA that degrades elongation factor Tu",
            "Replacement of all 321 genomic TAG stop codons with TAA, followed by deletion of Release Factor 1 (prfA)",
            "Conversion of all UGA codons into UAA across the ribosomal protein operons"
        ],
        "correct": 2,
        "explanation": "Church and colleagues engineered the C321.\u0394A strain by replacing all 321 known genomic TAG (amber) stop codons with TAA (ochre) codons using multiplex automated genome engineering (MAGE). This allowed the safe knockout of Release Factor 1 (RF1, prfA), freeing the UAG codon for dedicated, reassigned incorporation of non-canonical amino acids.",
        "topic": "Synthetic Genomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-080",
        "question": "Which technological breakthrough enabled the Telomere-to-Telomere (T2T) Consortium to complete the first truly gapless human genome assembly (T2T-CHM13) in 2022?",
        "options": [
            "Combination of ultra-long Oxford Nanopore reads (>100 kb) and highly accurate PacBio HiFi reads (>20 kb, >Q30)",
            "Sanger capillary sequencing coupled with bacterial artificial chromosome (BAC) fingerprinting",
            "Single-molecule mass spectrometry of intact 247-Mb chromosomes",
            "High-density illumina 36-bp paired-end whole-genome shotgun sequencing"
        ],
        "correct": 0,
        "explanation": "The T2T Consortium successfully assembled the remaining 8% of the human genome (centromeres, rDNA arrays, complex segmental duplications) by combining ultra-long Oxford Nanopore reads (spanning hundreds of kilobases across repetitive regions) with ultra-accurate PacBio HiFi reads (providing >Q30 base accuracy for local assembly resolution).",
        "topic": "Genomic Assemblies",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-081",
        "question": "What is the primary objective of Transposon Sequencing (Tn-Seq / INSeq) in bacterial functional genomics?",
        "options": [
            "To map antibody paratope binding kinetics on bacterial outer membrane porins",
            "To induce complete horizontal gene transfer across unrelated phylogenetic phyla",
            "To simultaneously determine the fitness contribution and essentiality of nearly every gene in the genome under diverse experimental conditions",
            "To measure single-cell translational burst kinetics in real-time"
        ],
        "correct": 2,
        "explanation": "Tn-Seq couples high-density transposon mutagenesis (e.g. using Himar1 mariner transposons) with high-throughput sequencing of transposon-chromosome junctions. By comparing transposon insertion frequencies before and after biological selection, researchers determine gene essentiality and quantify fitness contributions genome-wide.",
        "topic": "Functional Genomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-082",
        "question": "What biological process is mapped at single-nucleotide and single-codon resolution using Ribosome Profiling (Ribo-Seq)?",
        "options": [
            "Transcriptional initiation rates of RNA Polymerase I in the nucleolus",
            "Intranuclear trafficking of ribosomal large and small subunit precursors",
            "Genome-wide positions of actively translating ribosomes by deep sequencing of RNase-resistant mRNA fragments",
            "Chemical acetylation kinetics of ribosomal protein lysine residues"
        ],
        "correct": 2,
        "explanation": "Ribo-Seq (ribosome profiling) treats cell lysates with non-specific RNases to digest all unprotected cellular RNA, leaving only ~30-nucleotide fragments physically shielded within the catalytic core of translating ribosomes. Deep sequencing of these ribosome-protected fragments (RPFs) maps global protein translation at codon resolution.",
        "topic": "Functional Genomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-083",
        "question": "What does Native Elongating Transcript Sequencing (NET-Seq) directly measure in eukaryotic cells?",
        "options": [
            "The secondary structure stability of mature ribosomal RNA precursors",
            "The precise 3'-end positions of nascent transcripts associated with RNA Polymerase II, revealing transcription pausing and backtracking at single-nucleotide resolution",
            "The rate of polyadenylation cleavage by CPSF-73",
            "The translational fidelity of aminoacyl-tRNA synthetases"
        ],
        "correct": 1,
        "explanation": "NET-Seq captures nascent transcripts by immunoprecipitating RNA Polymerase II under native conditions, followed by sequencing the exact 3' ribonucleotide buried within the catalytic active center of the enzyme. This reveals the precise landscape of transcriptional pausing, arrest, and backtracking genome-wide.",
        "topic": "Functional Genomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-084",
        "question": "Among Chromosome Conformation Capture (3C) derivatives, what spatial interaction scope is profiled by Circular Chromosome Conformation Capture (4C)?",
        "options": [
            "One-vs-One interactions between two predefined genomic restriction fragments",
            "One-vs-All interactions capturing all genomic loci that physically interact with a single predefined viewpoint locus",
            "Many-vs-Many interactions within a predefined megabase-scale domain",
            "All-vs-All genome-wide interaction matrix across the entire chromosome set"
        ],
        "correct": 1,
        "explanation": "The 3C family methods differ by throughput: 3C evaluates 'one-vs-one' (candidate promoter and enhancer); 4C evaluates 'one-vs-all' (genome-wide search for all loci contacting a single bait viewpoint); 5C evaluates 'many-vs-many' (targeted regions); and Hi-C captures 'all-vs-all' genome-wide.",
        "topic": "3D Genomics",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-085",
        "question": "What core procedural distinction differentiates CUT&RUN (Cleavage Under Targets and Release Using Nuclease) from conventional ChIP-Seq?",
        "options": [
            "CUT&RUN requires 100 million cells and 5 days of ultrasonic sonication",
            "CUT&RUN sequences only mitochondrial ribosomal RNA molecules",
            "CUT&RUN utilizes a Protein A-Micrococcal Nuclease (pA-MNase) fusion protein to specifically cleave antibody-targeted chromatin in situ without formaldehyde cross-linking",
            "CUT&RUN requires radioactive sulfur-35 metabolic pulse labeling"
        ],
        "correct": 2,
        "explanation": "Unlike ChIP-Seq (which requires cross-linking, total chromatin shearing by sonication, and pull-down of bulky insoluble fragments), CUT&RUN targets unfixed, permeabilized cells with antibodies and a Protein A-micrococcal nuclease (pA-MNase) fusion. Calcium activation triggers localized cleavage of targeted chromatin, releasing soluble fragments into the supernatant with ultra-low background from as few as 100 cells.",
        "topic": "Epigenomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-086",
        "question": "What enzyme is targeted to chromatin-bound antibodies in the CUT&Tag (Cleavage Under Targets and Tagmentation) protocol?",
        "options": [
            "Protein A-Tn5 transposase fusion pre-loaded with sequencing adapter oligonucleotides",
            "Protein G-T4 DNA ligase fusion",
            "Streptavidin-conjugated horseradish peroxidase",
            "Calf intestinal alkaline phosphatase"
        ],
        "correct": 0,
        "explanation": "CUT&Tag utilizes a Protein A-Tn5 transposase fusion loaded with sequencing adapters. When guided to specific histone modifications or transcription factors via primary/secondary antibodies in intact permeabilized cells, addition of Mg2+ activates Tn5, which simultaneously fragments and tagments adjacent DNA with sequencing adapters for high-throughput single-cell profiling.",
        "topic": "Epigenomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-087",
        "question": "How does Micro-C achieve nucleosome-resolution 3D chromatin conformation maps compared to traditional Hi-C?",
        "options": [
            "It uses Micrococcal Nuclease (MNase) to digest chromatin down to mononucleosomes instead of using restriction endonucleases",
            "It replaces Illumina sequencing with field-emission scanning electron microscopy",
            "It isolates chromosomes on density gradients before cross-linking",
            "It uses synthetic zinc-finger nucleases to cleave telomeric repeats"
        ],
        "correct": 0,
        "explanation": "Traditional Hi-C digests cross-linked chromatin with restriction enzymes (e.g., HindIII or DpnII), limiting spatial contact resolution to the restriction fragment size (~1-4 kb). Micro-C replaces restriction enzymes with micrococcal nuclease (MNase) to digest chromatin down to individual mono- and di-nucleosomes, elevating contact resolution down to ~100-200 bp.",
        "topic": "3D Genomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-088",
        "question": "What biological capability makes Strand-seq (Single-cell Strand Sequencing) exceptionally powerful for human cytogenomics and genome assembly?",
        "options": [
            "It sequences both strands simultaneously using four fluorescent lasers",
            "It allows amplification of RNA transcripts without converting them to cDNA",
            "It exclusively maps non-coding transfer RNA secondary cloverleaf folds",
            "It selectively sequences only the template strands inherited during DNA replication in dividing single cells, enabling discovery of inversions and haplotype phasing independent of read length"
        ],
        "correct": 3,
        "explanation": "Strand-seq incorporates BrdU during a single round of cell replication and uses UV-photolysis to eliminate newly synthesized DNA strands, sequencing only parental template strands. Because directionality is preserved, balanced chromosomal inversions (which flip strand orientation) and sister chromatid exchanges are mapped directly at single-cell resolution.",
        "topic": "Cytogenomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-089",
        "question": "What is the working mechanism of Oxford Nanopore 'Adaptive Sampling' (ReadUntil)?",
        "options": [
            "Chemical reagents are injected into the flow cell to lyse contaminated microbial species",
            "The sequencing software analyzes ionic current in real time as a DNA molecule enters the nanopore and reverses voltage to actively eject unwanted non-target molecules",
            "The flow cell temperature is modulated between 4 \u00b0C and 95 \u00b0C to melt specific DNA duplexes",
            "A micro-robotic needle physically retrieves non-target DNA fragments from the flow cell surface"
        ],
        "correct": 1,
        "explanation": "Adaptive sampling (ReadUntil) leverages the real-time nature of nanopore sequencing. As a DNA strand translocates through the pore, the first few hundred bases are basecalled in real time. If the sequence does not match target genomic regions, the software momentarily reverses the electrical potential across that individual pore, ejecting the molecule to accept a new one.",
        "topic": "Nanopore Sequencing",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-090",
        "question": "In Illumina's 2-channel SBS chemistry (utilized in NextSeq and NovaSeq systems), how are the four DNA bases optically distinguished using only two fluorophores (green and red)?",
        "options": [
            "A is green only, T is red only, G is yellow, and C is dark",
            "G is green only, A is red only, C is yellow, and T is dark",
            "C is green only, G is red only, T is yellow, and A is dark",
            "T is green only, C is red only, A is green + red (yellow), and G is dark (unlabeled)"
        ],
        "correct": 3,
        "explanation": "Illumina 2-channel chemistry utilizes two dyes (green and red): Thymine is labeled with green dye only; Cytosine is labeled with red dye only; Adenine is labeled with both green and red dyes (appearing yellow); and Guanine lacks a fluorescent label (dark). Imaging in both channels unambiguously resolves all four nucleotides.",
        "topic": "Next-Generation Sequencing",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-091",
        "question": "In total RNA sequencing analysis, what computational signature confirms the biological presence of a circular RNA (circRNA)?",
        "options": [
            "Detection of non-colinear 'back-splice' junction reads where a downstream splice donor site is joined to an upstream splice acceptor site, and resistance to RNase R exonuclease digestion",
            "Presence of a poly-A tail longer than 500 nucleotides",
            "Uniform 100% sequence identity to mitochondrial ribosomal RNA",
            "High enrichment on oligo-dT magnetic capture beads"
        ],
        "correct": 0,
        "explanation": "Circular RNAs (circRNAs) are covalently closed loops formed by non-canonical back-splicing. In RNA-Seq, they are identified by discordant split reads mapping to a downstream donor site joined backwards to an upstream acceptor site ('head-to-tail' back-splice junction). Their circularity is confirmed biochemically by resistance to 3'-to-5' exonucleolytic digestion by RNase R.",
        "topic": "Transcriptomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-092",
        "question": "In cell-free DNA (cfDNA) analysis for liquid biopsy, what characteristic fragment size distribution peak reflects its biological origin from apoptotic mononucleosomal cleavage?",
        "options": [
            "A broad continuous smear extending from 10 to 50 kilobases",
            "A sharp single peak at 21-25 nucleotides",
            "A prominent modal peak at ~166 base pairs",
            "A distinct triplet pattern at 1,000, 2,000, and 3,000 base pairs"
        ],
        "correct": 2,
        "explanation": "Circulating cell-free DNA (cfDNA) originates predominantly from apoptotic cells where endonucleases cleave accessible linker DNA between nucleosomes. The nucleosome core wraps ~147 bp of DNA, and with the linker histone H1, yields a characteristic modal fragment size of ~166 base pairs (mononucleosome).",
        "topic": "Liquid Biopsy",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-093",
        "question": "What structural feature characterizes Long Interspersed Nuclear Elements (LINE-1 / L1) retrotransposons in the human genome?",
        "options": [
            "They possess identical 5' and 3' inverted terminal repeats (ITRs) and encode a mariner transposase",
            "They are short non-autonomous elements derived exclusively from 7SL RNA",
            "They lack long terminal repeats (LTRs), terminate in a poly(A) tail, and encode two open reading frames (ORF1p RNA-binding protein and ORF2p endonuclease/reverse transcriptase)",
            "They encode a single coat protein and integrate into host genomes via circular episomes"
        ],
        "correct": 2,
        "explanation": "LINE-1 (L1) elements are non-LTR retrotransposons (~6 kb in full length) comprising ~17% of the human genome. They encode ORF1p (an RNA-binding chaperone) and ORF2p (a bifunctional protein with endonuclease and reverse transcriptase activities) and replicate via target-primed reverse transcription (TPRT), ending in a poly(A) tract.",
        "topic": "Transposable Elements",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-094",
        "question": "How does GATK's HaplotypeCaller detect germline variants in active genomic regions compared to legacy pileup callers?",
        "options": [
            "It simply tallies non-reference bases at each single nucleotide position independently",
            "It requires aligning short reads against a database of millions of known EST sequences",
            "It performs local de novo graph assembly of reads in active regions using a de Bruijn-like graph to reconstruct candidate haplotypes, evaluating them via a pair-HMM",
            "It uses deep reinforcement learning to adjust Phred quality scores in the sequencer"
        ],
        "correct": 2,
        "explanation": "Rather than evaluating each column in an alignment independently (pileup calling), GATK HaplotypeCaller identifies 'active regions' showing evidence of variation, builds a local de Bruijn-like graph from the reads to assemble candidate haplotypes de novo, and uses a Pair-HMM to calculate likelihoods of each read given each haplotype, yielding high accuracy for indels.",
        "topic": "Variant Calling",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-095",
        "question": "Why are graph-based pan-genome representations (such as minigraph and the Human Pangenome Reference Consortium graph) replacing single linear reference genomes like GRCh38?",
        "options": [
            "To convert nucleotide sequences into binary ASCII strings to save disk space",
            "To eliminate reference allele bias and comprehensively incorporate structural variants, complex inversions, and novel sequence insertions across diverse human populations",
            "To allow Sanger sequencing traces to be aligned without quality scores",
            "To completely prevent the need for sequence alignment algorithms"
        ],
        "correct": 1,
        "explanation": "Linear reference genomes suffer from 'reference allele bias': reads carrying alternative alleles or large structural insertions fail to align or align poorly. Pangenome graphs represent sequences from multiple individuals as nodes connected by edges, enabling unbiased mapping, accurate structural variant discovery, and inclusive genomic medicine.",
        "topic": "Pan-Genomics",
        "difficulty": "Medium"
    },
    {
        "id": "GNM-096",
        "question": "What does the presence of an Ka/Ks ratio equal to 1.0 (Ka/Ks \u2248 1) across a protein-coding sequence indicate?",
        "options": [
            "Neutral evolution where mutations accumulate at rates governed by genetic drift without selective advantage or constraint",
            "Extreme purifying selection preserving the primary catalytic active site",
            "Accelerated positive selection driving speciation",
            "High-level chromosomal transversion bias"
        ],
        "correct": 0,
        "explanation": "Ka/Ks (or dN/dS) compares the rate of non-synonymous substitutions per non-synonymous site (Ka) to synonymous substitutions per synonymous site (Ks). When Ka/Ks \u2248 1.0, amino acid changes accumulate at the same rate as silent mutations, indicating neutral evolution (absence of both positive and purifying selection).",
        "topic": "Comparative Genomics",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-097",
        "question": "What distinguishes U12-dependent (minor spliceosome) introns from canonical U2-dependent (major spliceosome) introns?",
        "options": [
            "Minor introns frequently possess AT-AC terminal dinucleotides, have a highly conserved 5' splice site (AUAUCCUU) and branchpoint sequence, and are spliced by U11, U12, U4atac, and U6atac snRNAs",
            "Minor introns are found exclusively in mitochondrial and chloroplast genomes",
            "Minor introns are excised by self-splicing ribozymes without requiring protein factors",
            "Minor introns are restricted to single-cell prokaryotes"
        ],
        "correct": 0,
        "explanation": "The minor (U12-dependent) spliceosome processes <0.5% of human introns. These introns often feature terminal AT-AC (or GT-AG) boundaries with a highly conserved 5' consensus (5'-[U/A]AUCCUUU-3') and a strict branchpoint sequence, excised by snRNPs containing U11, U12, U4atac, and U6atac snRNAs.",
        "topic": "Genome Annotation",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-098",
        "question": "In Multiplex Automated Genome Engineering (MAGE), what viral recombination protein is expressed in E. coli to facilitate high-efficiency single-stranded DNA oligo incorporation?",
        "options": [
            "Bacteriophage lambda Red beta (Beta) single-stranded DNA annealing protein",
            "Bacteriophage T7 RNA polymerase",
            "SV40 large T antigen",
            "Retroviral reverse transcriptase"
        ],
        "correct": 0,
        "explanation": "MAGE relies on the lambda-Red recombineering system, specifically the Lambda Beta protein (a single-stranded DNA-annealing protein / SSAP). Beta binds synthetic 90-mer ssDNA oligonucleotides and incorporates them into the lagging strand during DNA replication at the replication fork with high efficiency.",
        "topic": "Synthetic Genomics",
        "difficulty": "Hard"
    },
    {
        "id": "GNM-099",
        "question": "In the SAM/BAM alignment format, what does the CIGAR string '100M20I30M5D10S' indicate regarding the read's alignment to the reference?",
        "options": [
            "100 methylated cytosines, 20 inverted bases, 30 mutated bases, 5 duplicated bases, and 10 spliced bases",
            "100 mapped pairs, 20 interchromosomal translocations, 30 microdeletions, 5 direct repeats, and 10 stop codons",
            "100 base pairs aligned to mitochondria, 20 aligned to introns, 30 to exons, 5 to telomeres, and 10 to scaffolds",
            "100 matches/mismatches, 20 insertions into the read, 30 matches/mismatches, 5 deletions from the reference, and 10 soft-clipped bases"
        ],
        "correct": 3,
        "explanation": "In SAM CIGAR strings: 'M' represents alignment match or mismatch; 'I' represents an insertion into the read relative to the reference; 'D' represents a deletion from the reference; and 'S' represents soft clipping (bases present in the read but ignored during alignment scoring).",
        "topic": "Genomic File Formats",
        "difficulty": "Easy"
    },
    {
        "id": "GNM-100",
        "question": "In single-cell multiome protocols that profile both gene expression and chromatin accessibility from the same single nucleus (e.g., 10x Multiome ATAC + Gene Expression), what strategy is used?",
        "options": [
            "Nuclei are mechanically sliced in half with an optical laser into chromatin and RNA portions",
            "RNA is completely converted into genomic DNA via reverse transcriptase before sequencing",
            "Intact single nuclei undergo in-nucleus Tn5 tagmentation of accessible chromatin, followed by droplet encapsulation to capture both tagmented DNA fragments and nuclear mRNA poly(A) transcripts simultaneously",
            "Mass spectrometry is used to measure histones while Illumina measures RNA"
        ],
        "correct": 2,
        "explanation": "In the 10x Chromium Single Cell Multiome ATAC + Gene Expression assay, permeabilized nuclei are first tagmented with hyperactive Tn5 transposase to mark open chromatin. The intact nuclei are then partitioned into droplets containing dual-functional beads that capture both tagmented genomic DNA and nuclear pre-mRNA/mRNA transcripts simultaneously, linking epigenome and transcriptome in each single cell.",
        "topic": "Single-Cell Genomics",
        "difficulty": "Medium"
    }
]
};
