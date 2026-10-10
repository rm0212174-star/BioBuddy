/**
 * BioBuddy - Genetic Engineering & r-DNA Question Bank
 * Exactly 100 Genuinely Distinct, University-Grade MCQs
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["genetic-engineering"] = {
  "subjectId": "genetic-engineering",
  "subjectName": "Genetic Engineering and Recombinant DNA Technology",
  "category": "Applied & Industrial",
  "total": 100,
  "questions": [
    {
      "id": "GE-001",
      "question": "Type II restriction endonucleases are preferred in recombinant DNA technology over Type I and Type III enzymes because they:",
      "options": [
        "Cleave DNA at specific palindromic sequences without requiring ATP",
        "Require ATP and cleave DNA randomly far from recognition sites",
        "Cleave RNA molecules exclusively",
        "Function only as methyltransferases"
      ],
      "explanation": "Type II restriction endonucleases cleave within or directly adjacent to specific symmetrical palindromic recognition sequences and require only Mg2+ as a cofactor without consuming ATP.",
      "topic": "Restriction Enzymes",
      "difficulty": "Beginner",
      "correct": 0
    },
    {
      "id": "GE-002",
      "question": "What is the characteristic recognition sequence and cleavage mode of the canonical Type II restriction enzyme EcoRI?",
      "options": [
        "5'-GG^CC-3', generating blunt ends",
        "5'-CTGCA^G-3', generating 3' overhangs",
        "5'-G^AATTC-3', generating 5' cohesive overhangs",
        "5'-A^AGCTT-3', generating blunt ends"
      ],
      "explanation": "EcoRI isolated from Escherichia coli RY13 recognizes the hexanucleotide palindrome 5'-GAATTC-3' and cleaves between G and A, producing 4-nucleotide 5' single-stranded cohesive (sticky) overhangs.",
      "topic": "Restriction Enzymes",
      "difficulty": "Beginner",
      "correct": 2
    },
    {
      "id": "GE-003",
      "question": "Enzymes that recognize identical target DNA sequences but cleave at different phosphodiester positions within that sequence are called:",
      "options": [
        "Isocaudomers",
        "Isoschizomers",
        "Neoschizomers",
        "Epimers"
      ],
      "explanation": "Neoschizomers are restriction enzymes that recognize the exact same sequence but cut at different cleavage sites (e.g., SmaI cuts CCC^GGG leaving blunt ends, while XmaI cuts C^CCGGG leaving cohesive ends). Isoschizomers recognize and cut identically.",
      "topic": "Restriction Enzymes",
      "difficulty": "Intermediate",
      "correct": 2
    },
    {
      "id": "GE-004",
      "question": "'Star activity' of a restriction endonuclease refers to:",
      "options": [
        "Preferential digestion of single-stranded RNA",
        "Relaxation of cleavage specificity under non-optimal buffer conditions, cutting non-canonical sites",
        "Irreversible enzyme denaturation at 65\u00b0C",
        "Accelerated cleavage rate in high salt concentrations"
      ],
      "explanation": "Star activity occurs when suboptimal conditions (elevated glycerol concentration >5%, high pH, low ionic strength, or prolonged incubation) cause a restriction enzyme to cleave sequences similar but not identical to its canonical site.",
      "topic": "Restriction Enzymes",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-005",
      "question": "T4 DNA Ligase joins double-stranded DNA fragments by catalyzing the formation of a phosphodiester bond between:",
      "options": [
        "Adjacent 5'-hydroxyl and 3'-phosphate termini consuming GTP",
        "Methylated adenine bases and dNTPs",
        "Adjacent 5'-phosphate and 3'-hydroxyl termini in the presence of ATP",
        "Deoxynucleotide triphosphates and RNA primers"
      ],
      "explanation": "Bacteriophage T4 DNA ligase catalyzes phosphodiester bond formation between adjacent 3'-OH and 5'-PO4 termini in duplex DNA (both sticky and blunt ends) using ATP as a cofactor.",
      "topic": "Enzymes in r-DNA",
      "difficulty": "Beginner",
      "correct": 2
    },
    {
      "id": "GE-006",
      "question": "Calf Intestinal Alkaline Phosphatase (CIAP) or Shrimp Alkaline Phosphatase (SAP) is routinely used during molecular cloning to:",
      "options": [
        "Phosphorylate synthetic oligonucleotide primers",
        "Remove 5'-phosphate groups from linearized plasmid vectors to prevent self-ligation",
        "Degrade contaminating host RNA",
        "Synthesize poly-A tails on cDNA"
      ],
      "explanation": "Dephosphorylation of linearized vector ends by alkaline phosphatase prevents self-circularization because DNA ligase requires a 5'-phosphate. Vectors can only ligate when an insert carrying 5'-phosphates is provided.",
      "topic": "Enzymes in r-DNA",
      "difficulty": "Beginner",
      "correct": 1
    },
    {
      "id": "GE-007",
      "question": "T4 Polynucleotide Kinase (PNK) is employed in recombinant DNA experiments to:",
      "options": [
        "Transfer the \u03b3-phosphate from ATP to the 5'-hydroxyl terminus of dephosphorylated DNA or synthetic primers",
        "Remove mismatched 3' nucleotides during proofreading",
        "Add dNTPs to the 3'-OH end without a template",
        "Excise AP sites in damaged DNA"
      ],
      "explanation": "T4 PNK transfers the terminal \u03b3-phosphate of ATP to free 5'-OH groups of single- or double-stranded DNA/RNA, enabling radio-labeling ([\u03b3-32P]ATP) or preparing synthetic primers for enzymatic ligation.",
      "topic": "Enzymes in r-DNA",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-008",
      "question": "The Klenow fragment of E. coli DNA Polymerase I retains which enzymatic activities while lacking 5'->3' exonuclease activity?",
      "options": [
        "5'->3' polymerase and 3'->5' proofreading exonuclease activities",
        "Endonuclease and helicase activities",
        "RNA-dependent DNA polymerase activity",
        "5'->3' exonuclease activity only"
      ],
      "explanation": "Proteolytic cleavage of DNA Polymerase I with subtilisin removes the small N-terminal domain possessing 5'->3' exonuclease activity, leaving the large Klenow fragment with 5'->3' polymerase and 3'->5' exonuclease activities.",
      "topic": "Enzymes in r-DNA",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-009",
      "question": "Terminal Deoxynucleotidyl Transferase (TdT) is structurally distinct from standard DNA polymerases because it:",
      "options": [
        "Requires an RNA primer to initiate synthesis",
        "Transcribes RNA directly into cDNA",
        "Exhibits robust 3'->5' proofreading exonuclease activity",
        "Adds deoxynucleotides randomly to 3'-OH ends of single- or double-stranded DNA in a completely template-independent manner"
      ],
      "explanation": "TdT is a template-independent DNA polymerase that adds dNTPs to the 3' terminus of DNA molecules, widely used for homopolymer tailing (poly-dG or poly-dC) and TUNEL apoptosis assays.",
      "topic": "Enzymes in r-DNA",
      "difficulty": "Intermediate",
      "correct": 3
    },
    {
      "id": "GE-010",
      "question": "Which enzyme is used in cDNA synthesis to convert polyadenylated mRNA templates into first-strand cDNA?",
      "options": [
        "Reverse Transcriptase (RNA-dependent DNA polymerase)",
        "Taq DNA Polymerase",
        "DNA Polymerase III holoenzyme",
        "RNA Polymerase II"
      ],
      "explanation": "Reverse transcriptase (derived from retroviruses like M-MuLV or AMV) synthesizes single-stranded complementary DNA (cDNA) from an RNA template using an oligo(dT) primer complementary to the mRNA poly-A tail.",
      "topic": "Enzymes in r-DNA",
      "difficulty": "Beginner",
      "correct": 0
    },
    {
      "id": "GE-011",
      "question": "RNase H plays what critical role during second-strand cDNA synthesis via the Gubler-Hoffman method?",
      "options": [
        "Protects mRNA from cytoplasmic exonucleases",
        "Specifically nicks and degrades the RNA strand of an RNA:DNA hybrid to generate primers for DNA Polymerase I",
        "Degrades genomic double-stranded DNA",
        "Removes the poly-A tail"
      ],
      "explanation": "RNase H specifically degrades the RNA moiety of RNA:DNA heteroduplexes, producing short RNA fragments that act as primers for DNA Polymerase I nick-translation to synthesize the second cDNA strand.",
      "topic": "Enzymes in r-DNA",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-012",
      "question": "Isocaudomers are restriction endonucleases that recognize:",
      "options": [
        "Methylated cytosine bases exclusively",
        "Different nucleotide sequences but generate identical, compatible cohesive overhangs upon cleavage",
        "Identical sequences but cleave at different positions",
        "Identical sequences and cleave at identical positions"
      ],
      "explanation": "Isocaudomers recognize distinct target motifs but produce identical sticky ends (e.g., BamHI 5'-G^GATCC-3' and BglII 5'-A^GATCT-3' both yield 5'-GATC overhangs); ligation destroys both original recognition sites.",
      "topic": "Restriction Enzymes",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-013",
      "question": "What is the primary function of DNA methyltransferases in bacterial restriction-modification (R-M) systems?",
      "options": [
        "To repair cyclobutane pyrimidine dimers",
        "To target unmethylated plasmids for transposition",
        "To accelerate foreign bacteriophage DNA replication",
        "To methylate specific host genomic sequences, protecting them from cleavage by endogenous restriction enzymes"
      ],
      "explanation": "Host bacterial genomes express cognate methyltransferases that add methyl groups to adenine or cytosine within the recognition motif, shielding host DNA from digestion by its own restriction endonuclease.",
      "topic": "Restriction Enzymes",
      "difficulty": "Beginner",
      "correct": 3
    },
    {
      "id": "GE-014",
      "question": "S1 nuclease is commonly employed in molecular biology to selectively degrade:",
      "options": [
        "Double-stranded DNA plasmids",
        "Ribosomal RNA exclusively",
        "Protein contaminants in DNA preparations",
        "Single-stranded DNA and RNA, leaving intact double-stranded duplexes"
      ],
      "explanation": "S1 nuclease is an endonuclease from Aspergillus oryzae that hydrolyzes single-stranded nucleic acids (ssDNA and RNA) 5-fold faster than dsDNA, used for mapping RNA termini and removing hairpin loops in cDNA.",
      "topic": "Enzymes in r-DNA",
      "difficulty": "Intermediate",
      "correct": 3
    },
    {
      "id": "GE-015",
      "question": "In recombinant DNA workflows, linkers are defined as:",
      "options": [
        "Poly-dT tails synthesized by TdT",
        "Bacterial transfer plasmids",
        "Short, chemically synthesized double-stranded palindromic oligonucleotides containing one or more restriction sites",
        "Single-stranded primers for Sanger sequencing"
      ],
      "explanation": "Linkers are synthetic blunt-ended double-stranded decamers or dodecamers harboring an internal restriction site (e.g., EcoRI). Ligating linkers to blunt cDNA enables sticky-end generation upon restriction digestion.",
      "topic": "Enzymes in r-DNA",
      "difficulty": "Intermediate",
      "correct": 2
    },
    {
      "id": "GE-016",
      "question": "Which of the following is a mandatory structural feature of all plasmid cloning vectors?",
      "options": [
        "Cos sites and attB sites",
        "A bacteriophage coat protein gene",
        "An autonomous origin of replication (ori), a selectable marker, and a multiple cloning site (MCS)",
        "A centromere sequence and telomeres"
      ],
      "explanation": "Every functional plasmid cloning vector requires an origin of replication (ori) for autonomous host replication, a selectable marker gene (e.g., ampicillin resistance), and a multiple cloning site (MCS) containing unique restriction sites.",
      "topic": "Cloning Vectors",
      "difficulty": "Beginner",
      "correct": 2
    },
    {
      "id": "GE-017",
      "question": "In the pUC19 cloning vector, recombinant transformants are identified using blue-white screening based on \u03b1-complementation of which enzyme?",
      "options": [
        "Chloramphenicol acetyltransferase",
        "Alkaline phosphatase",
        "\u03b2-galactosidase (encoded by lacZ)",
        "Luciferase"
      ],
      "explanation": "pUC19 encodes the lacZ\u03b1 peptide. Insertion of a foreign DNA fragment into the MCS disrupts the lacZ\u03b1 reading frame. Host cells (harboring lacZ\u0394M15) fail to achieve \u03b1-complementation, remaining white on X-gal/IPTG plates.",
      "topic": "Cloning Vectors",
      "difficulty": "Beginner",
      "correct": 2
    },
    {
      "id": "GE-018",
      "question": "What is the typical insert DNA size capacity of a cosmid cloning vector?",
      "options": [
        "1 to 2 megabases (Mb)",
        "1 to 5 kb",
        "35 to 45 kilobases (kb)",
        "100 to 300 kb"
      ],
      "explanation": "Cosmids are hybrid plasmid vectors carrying bacteriophage lambda cos (cohesive end) sites. Because cos sites permit packaging into lambda phage heads (48 kb limit), cosmids can accommodate 35-45 kb DNA inserts.",
      "topic": "Cloning Vectors",
      "difficulty": "Intermediate",
      "correct": 2
    },
    {
      "id": "GE-019",
      "question": "Bacterial Artificial Chromosomes (BACs) are based on the replication origin and partition control genes of which natural bacterial element?",
      "options": [
        "The E. coli F plasmid (Fertility factor)",
        "Bacteriophage M13",
        "ColE1 plasmid",
        "Bacteriophage P1"
      ],
      "explanation": "BAC vectors utilize the F-factor replication machinery (oriS, repE) and partition systems (parA, parB) that maintain strict low copy number (1-2 copies per cell), preventing recombination and stably accommodating 100-300 kb inserts.",
      "topic": "Cloning Vectors",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-020",
      "question": "Yeast Artificial Chromosomes (YACs) must incorporate which three functional eukaryotic chromosomal elements to replicate faithfully in Saccharomyces cerevisiae?",
      "options": [
        "LTRs, gag, and pol genes",
        "ARS (autonomously replicating sequence), CEN (centromere), and TEL (telomeres)",
        "MACS, oriC, and parA",
        "TATA box, enhancer, and poly-A signal"
      ],
      "explanation": "A YAC vector behaves as a linear yeast chromosome by integrating an ARS (yeast replication origin), a CEN (centromere for meiotic/mitotic segregation), and two TEL sequences (telomeres protecting linear chromosome ends).",
      "topic": "Cloning Vectors",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-021",
      "question": "What is the key functional distinction between a basic cloning vector and an expression vector?",
      "options": [
        "An expression vector contains transcription promoters, ribosome binding sites (Shine-Dalgarno), and terminator signals for target protein production",
        "A cloning vector cannot carry antibiotic resistance markers",
        "An expression vector cannot propagate in E. coli",
        "An expression vector lacks an origin of replication"
      ],
      "explanation": "While cloning vectors are designed merely to replicate foreign DNA, expression vectors provide regulatory elements (strong inducible promoters like T7 or tac, Shine-Dalgarno sequences, translation initiation codons, and transcription terminators) to synthesize foreign proteins.",
      "topic": "Expression Vectors",
      "difficulty": "Beginner",
      "correct": 0
    },
    {
      "id": "GE-022",
      "question": "In the widely utilized pET expression system, high-level recombinant gene transcription is driven by:",
      "options": [
        "Bacteriophage T7 RNA polymerase under the control of an IPTG-inducible lacUV5 promoter",
        "Thermostable Taq polymerase",
        "Endogenous E. coli RNA polymerase alone",
        "The human CMV viral promoter"
      ],
      "explanation": "In pET vectors, the gene is cloned downstream of a T7 promoter. In host strains such as BL21(DE3), T7 RNA polymerase is encoded in the chromosome under the lacUV5 promoter, induced specifically upon IPTG addition.",
      "topic": "Expression Vectors",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-023",
      "question": "Bacteriophage M13 vectors are historically valuable in recombinant DNA technology because they:",
      "options": [
        "Lyticly destroy all host cells within 10 minutes",
        "Contain telomeric repeats",
        "Produce single-stranded circular recombinant DNA ideal for Sanger sequencing and site-directed mutagenesis",
        "Accommodate up to 100 kb DNA inserts"
      ],
      "explanation": "M13 is a filamentous bacteriophage with a circular ssDNA (+) genome. Infected E. coli continuously extrude infectious progeny phages containing single-stranded recombinant DNA without lysing the host.",
      "topic": "Cloning Vectors",
      "difficulty": "Intermediate",
      "correct": 2
    },
    {
      "id": "GE-024",
      "question": "Shuttle vectors are engineered with multiple replication origins and selection markers to permit:",
      "options": [
        "Simultaneous bidirectional transcription of two genes",
        "Replication in both aerobic and anaerobic conditions",
        "Propagation and selection in two completely different host species (e.g., E. coli and yeast/mammalian cells)",
        "High-frequency viral integration into human chromosomes"
      ],
      "explanation": "Shuttle vectors contain dual origins (e.g., ColE1 for E. coli and 2-micron ori for yeast) and dual selection markers (e.g., ampicillin resistance for E. coli and URA3 for yeast), facilitating manipulation in bacteria and testing in eukaryotes.",
      "topic": "Cloning Vectors",
      "difficulty": "Beginner",
      "correct": 2
    },
    {
      "id": "GE-025",
      "question": "In Gateway cloning technology, directional cloning without restriction enzymes is mediated by site-specific recombination between:",
      "options": [
        "Cre recombinase and loxP sites",
        "Cas9 and guide RNAs",
        "att sites catalyzed by bacteriophage lambda Integrase and excisionase complexes (BP and LR Clonase)",
        "FLP recombinase and FRT sites"
      ],
      "explanation": "Gateway cloning utilizes bacteriophage lambda site-specific recombination: BP clonase recombines attB-flanked PCR products with attP donor vectors, and LR clonase transfers inserts into attR destination vectors via attL sites.",
      "topic": "Cloning Vectors",
      "difficulty": "Intermediate",
      "correct": 2
    },
    {
      "id": "GE-026",
      "question": "Which selectable marker gene confers resistance to the antibiotic G418 (Geneticin) in transfected mammalian cells?",
      "options": [
        "Neo (Neomycin phosphotransferase II / NPT II)",
        "Hygromycin B phosphotransferase",
        "Puromycin N-acetyltransferase",
        "Dihydrofolate reductase (DHFR)"
      ],
      "explanation": "The bacterial neo gene codes for aminoglycoside 3'-phosphotransferase II, which phosphorylates and inactivates neomycin, kanamycin, and G418 (Geneticin), enabling positive selection of stably transfected mammalian cell clones.",
      "topic": "Expression Vectors",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-027",
      "question": "What is the role of an IRES (Internal Ribosome Entry Site) sequence in bicistronic mammalian expression vectors?",
      "options": [
        "Prevents premature polyadenylation",
        "Targets the synthesized protein to mitochondria",
        "Acts as an alternative RNA splicing enhancer",
        "Permits translation of a second downstream open reading frame from a single polycistronic mRNA transcript"
      ],
      "explanation": "An IRES (derived from picornaviruses like EMCV) allows internal 40S ribosomal subunit recruitment to initiate cap-independent translation of a second gene (e.g., GFP or puromycin resistance) from a single promoter transcript.",
      "topic": "Expression Vectors",
      "difficulty": "Intermediate",
      "correct": 3
    },
    {
      "id": "GE-028",
      "question": "In Agrobacterium tumefaciens-mediated plant genetic engineering, the Ti plasmid is disarmed by removing:",
      "options": [
        "The oncogenic genes for auxin, cytokinin, and opine synthesis within the T-DNA while retaining the 25-bp border repeats",
        "The vir (virulence) gene operon",
        "The opine catabolism genes",
        "The bacterial origin of replication"
      ],
      "explanation": "Disarmed Ti plasmids have the tumor-inducing iaaM, iaaH, and ipt genes deleted from the T-DNA region, replacing them with multiple cloning sites and selectable plant markers between the essential 25-bp left and right border repeats.",
      "topic": "Cloning Vectors",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-029",
      "question": "What mechanism enables the stringent copy-number control in low-copy plasmid vectors carrying the pSC101 origin?",
      "options": [
        "RNA I and RNA II antisense interaction",
        "RepA initiator protein autoregulation via iteron binding and steric 'handcuffing' of plasmid dimers",
        "Continuous cleavage by host Cas9",
        "Colicin production"
      ],
      "explanation": "pSC101 replication depends on the plasmid-encoded RepA protein. At elevated concentrations, RepA dimers bind iterons on two plasmid molecules simultaneously, 'handcuffing' them sterically to inhibit further replication initiation.",
      "topic": "Cloning Vectors",
      "difficulty": "Advanced",
      "correct": 1
    },
    {
      "id": "GE-030",
      "question": "Phagemid vectors (such as pBluescript) combine features of plasmids and filamentous phages because they possess:",
      "options": [
        "A standard plasmid origin (e.g., ColE1) plus an f1 filamentous phage origin of replication",
        "Two multiple cloning sites in opposite orientations",
        "An SV40 origin and a bacterial chromosome",
        "A retroviral LTR plus a cos site"
      ],
      "explanation": "Phagemids replicate as dsDNA plasmids normally, but upon superinfection with a helper phage (like M13K07), the f1 origin initiates single-stranded rolling circle replication and packages ssDNA into secreted phage coats.",
      "topic": "Cloning Vectors",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-031",
      "question": "What are the three core cyclic temperature phases comprising standard PCR amplification?",
      "options": [
        "Ligation (16\u00b0C), Cleavage (37\u00b0C), and Boiling (100\u00b0C)",
        "Denaturation (~94-95\u00b0C), Primer Annealing (~50-65\u00b0C), and Extension (~72\u00b0C)",
        "Polymerization (60\u00b0C), Splicing (42\u00b0C), and Termination (4\u00b0C)",
        "Annealing (95\u00b0C), Denaturation (72\u00b0C), and Extension (50\u00b0C)"
      ],
      "explanation": "Standard PCR cycles through: (1) Thermal denaturation at 94-95\u00b0C to melt dsDNA; (2) Annealing at 50-65\u00b0C allowing primers to bind specific complementary single strands; (3) Primer extension at 72\u00b0C by thermostable DNA polymerase.",
      "topic": "PCR Methodologies",
      "difficulty": "Beginner",
      "correct": 1
    },
    {
      "id": "GE-032",
      "question": "Taq DNA polymerase isolated from Thermus aquaticus lacks which enzymatic activity, leading to an error rate of ~10^-4 per base pair?",
      "options": [
        "5'->3' exonuclease activity",
        "5'->3' polymerase activity",
        "Thermal stability at 95\u00b0C",
        "3'->5' exonuclease proofreading activity"
      ],
      "explanation": "Taq polymerase lacks 3'->5' proofreading exonuclease activity, making it prone to misincorporation errors. High-fidelity polymerases like Pfu or Phusion retain 3'->5' exonuclease activity.",
      "topic": "PCR Methodologies",
      "difficulty": "Beginner",
      "correct": 3
    },
    {
      "id": "GE-033",
      "question": "Why do PCR products amplified by wild-type Taq polymerase efficiently ligate into TOPO-TA or pGEM-T vectors without restriction digestion?",
      "options": [
        "Taq creates 4-bp sticky ends identical to EcoRI",
        "Taq adds a single non-templated deoxyadenosine (A) to the 3' ends of amplified products",
        "Taq generates phosphorylated blunt ends",
        "Taq removes terminal primers automatically"
      ],
      "explanation": "Taq polymerase exhibits terminal transferase activity, preferentially appending a single non-templated adenine residue to the 3' terminus of PCR amplicons, enabling direct ligation into linear vectors with complementary 3'-T overhangs.",
      "topic": "PCR Methodologies",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-034",
      "question": "In quantitative real-time PCR (qPCR), the Ct (Threshold Cycle) or Cq value is defined as:",
      "options": [
        "The temperature at which 50% of the amplicon is denatured",
        "The cycle where dNTP reagents are completely exhausted",
        "The total number of cycles required to complete the reaction",
        "The cycle number at which the fluorescent reporter signal crosses a statistically defined baseline threshold above background"
      ],
      "explanation": "The Ct/Cq value is the cycle number at which fluorescence signal rises significantly above background fluorescence, directly inversely proportional to the logarithm of initial target template concentration.",
      "topic": "PCR Methodologies",
      "difficulty": "Beginner",
      "correct": 3
    },
    {
      "id": "GE-035",
      "question": "How does a fluorogenic TaqMan hydrolysis probe detect specific PCR amplification?",
      "options": [
        "The probe phosphorylates SYBR Green",
        "The 5'->3' exonuclease activity of Taq cleaves the probe annealed between primers, separating the 5' reporter fluorophore from the 3' quencher",
        "The probe alters light polarization upon heat denaturation",
        "The probe intercalates into the minor groove of double-stranded DNA"
      ],
      "explanation": "A TaqMan probe has a 5' fluorophore and 3' quencher. During extension, Taq's 5'->3' exonuclease activity degrades the hybridized probe, releasing the reporter from FRET quenching to generate fluorescent signal.",
      "topic": "PCR Methodologies",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-036",
      "question": "In qPCR melt curve analysis using SYBR Green I dye, how is a single specific amplicon distinguished from non-specific primer-dimers?",
      "options": [
        "Primer-dimers do not bind SYBR Green I",
        "Specific amplicons do not denature at temperatures up to 95\u00b0C",
        "Primer-dimers quench fluorescence completely",
        "Primer-dimers melt at substantially lower temperatures (Tm) than the larger specific amplicon, producing a distinct early peak"
      ],
      "explanation": "Because primer-dimers are very short (30-50 bp), they undergo thermal melting at a significantly lower Tm (e.g., 70-75\u00b0C) than longer target amplicons (e.g., 82-88\u00b0C), appearing as a separate lower-temperature peak on a derivative (-dF/dT) dissociation plot.",
      "topic": "PCR Methodologies",
      "difficulty": "Intermediate",
      "correct": 3
    },
    {
      "id": "GE-037",
      "question": "Hot-start PCR protocols prevent non-specific amplification and primer-dimer formation at ambient assembly temperatures by:",
      "options": [
        "Omitting MgCl2 during the entire run",
        "Inactivating DNA polymerase with antibodies, aptamers, or chemical modifications until initial denaturation at 95\u00b0C",
        "Adding ice to the thermal cycler reaction wells",
        "Pre-heating primers to 100\u00b0C before adding dNTPs"
      ],
      "explanation": "Hot-start PCR employs Taq blocked by thermolabile antibodies or chemical adducts that prevent premature extension at low temperatures. Heating to 94-95\u00b0C permanently denatures the inhibitor, activating the polymerase only after stringent temperatures are reached.",
      "topic": "PCR Methodologies",
      "difficulty": "Beginner",
      "correct": 1
    },
    {
      "id": "GE-038",
      "question": "Inverse PCR is specifically utilized to amplify:",
      "options": [
        "Circular RNA molecules exclusively",
        "Telomeric hexanucleotide repeats",
        "Unknown flanking genomic sequences adjacent to a known internal DNA region",
        "Mitochondrial D-loops"
      ],
      "explanation": "In inverse PCR, genomic DNA is digested with a restriction enzyme and self-ligated into circles at low concentration. Primers oriented outwards from the known sequence extend in opposite directions to amplify the unknown flanking region.",
      "topic": "PCR Methodologies",
      "difficulty": "Intermediate",
      "correct": 2
    },
    {
      "id": "GE-039",
      "question": "Nested PCR enhances both sensitivity and specificity in diagnostic assays by:",
      "options": [
        "Running two sequential PCR reactions where the second round uses a second set of primers binding inside the first amplicon",
        "Increasing cycling duration to 80 cycles",
        "Incorporating fluorescent dUTP analogues",
        "Using 4 different thermostable polymerases simultaneously"
      ],
      "explanation": "Nested PCR uses external primers in round 1, followed by a second PCR using internal primers that anneal specifically inside the initial amplicon, eliminating any non-specific products generated in the first reaction.",
      "topic": "PCR Methodologies",
      "difficulty": "Beginner",
      "correct": 0
    },
    {
      "id": "GE-040",
      "question": "In digital droplet PCR (ddPCR), absolute quantification without a standard curve is achieved by:",
      "options": [
        "Measuring electrical impedance across a nanopore",
        "Measuring optical density at 260 nm in micro-capillaries",
        "Sequencing each amplicon with fluorescent chain terminators",
        "Partitioning the reaction mixture into ~20,000 microscopic water-in-oil droplets and applying Poisson statistics to positive/negative droplets"
      ],
      "explanation": "ddPCR emulsifies DNA templates into ~20,000 discrete nanoliter droplets where PCR occurs independently. Counting fluorescent positive versus dark negative droplets permits direct absolute quantification via Poisson distribution modeling.",
      "topic": "PCR Methodologies",
      "difficulty": "Intermediate",
      "correct": 3
    },
    {
      "id": "GE-041",
      "question": "Reverse Transcription PCR (RT-PCR) couples which two enzymatic steps to analyze gene expression?",
      "options": [
        "Restriction endonuclease digestion followed by ligation",
        "First-strand cDNA synthesis from RNA by reverse transcriptase followed by DNA amplification by a thermostable polymerase",
        "In vitro transcription by T7 RNA polymerase followed by translation",
        "RNA splicing followed by Northern blotting"
      ],
      "explanation": "RT-PCR converts RNA molecules into complementary DNA (cDNA) using reverse transcriptase, and then amplifies the resulting cDNA template via conventional PCR using DNA polymerase.",
      "topic": "PCR Methodologies",
      "difficulty": "Beginner",
      "correct": 1
    },
    {
      "id": "GE-042",
      "question": "What is the primary role of dimethyl sulfoxide (DMSO) or betaine when added as PCR reaction additives?",
      "options": [
        "To facilitate denaturation of GC-rich templates and resolve secondary hairpins by lowering melting temperature",
        "To covalently crosslink primers to DNA",
        "To inhibit bacterial exonucleases",
        "To act as an alternative divalent cation to magnesium"
      ],
      "explanation": "DMSO and betaine are cosolvents that disrupt base-pairing hydrogen bonds and secondary structures (hairpins), reducing thermal melting requirements and facilitating amplification of challenging GC-rich sequences.",
      "topic": "PCR Methodologies",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-043",
      "question": "Multiplex PCR refers to a PCR strategy where:",
      "options": [
        "The extension step is repeated across multiple days",
        "PCR is performed in an electric field",
        "Multiple primer pairs are included in a single reaction tube to simultaneously amplify several distinct target loci",
        "A single primer pair amplifies thousands of random loci"
      ],
      "explanation": "Multiplex PCR amplifies two or more target loci within one reaction vessel using multiple primer sets, widely employed for pathogen panels, forensic STR profiling, and genetic disease screening.",
      "topic": "PCR Methodologies",
      "difficulty": "Beginner",
      "correct": 2
    },
    {
      "id": "GE-044",
      "question": "Touchdown PCR overcomes non-specific primer binding by:",
      "options": [
        "Lowering denaturation temperature to 80\u00b0C",
        "Starting with an initial annealing temperature above the expected Tm and gradually decreasing the annealing temperature in successive cycles",
        "Decreasing the extension time by 1 second each cycle",
        "Adding fresh primers at cycle 20"
      ],
      "explanation": "Touchdown PCR starts with annealing temperatures above predicted Tm to ensure only perfectly complementary primer-template hybrids form. Successive cycles gradually lower the temperature to amplify the enriched specific target.",
      "topic": "PCR Methodologies",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-045",
      "question": "RACE (Rapid Amplification of cDNA Ends) is specifically designed to isolate:",
      "options": [
        "Circular plasmid origins",
        "Spliceosomal U snRNAs",
        "Genomic telomeric repeats",
        "The full-length 5' or 3' untranslated and coding termini of an mRNA transcript"
      ],
      "explanation": "5' and 3' RACE are specialized RT-PCR procedures that capture the complete 5' end (including cap site) or 3' end (poly-A junction) of an mRNA when only partial internal transcript sequence is known.",
      "topic": "PCR Methodologies",
      "difficulty": "Intermediate",
      "correct": 3
    },
    {
      "id": "GE-046",
      "question": "How does a cDNA library fundamentally differ from a genomic DNA library?",
      "options": [
        "A cDNA library is cloned strictly into bacteriophage T4",
        "A cDNA library contains all non-coding genomic DNA and introns",
        "A cDNA library is synthesized from ribosomal proteins",
        "A cDNA library contains only transcribed coding sequences lacking introns and promoter regions, reflecting expressed genes"
      ],
      "explanation": "cDNA libraries are derived from reverse-transcribed mRNA, containing only spliced exons without introns or intergenic sequences, representing the transcriptome of a specific tissue at a specific developmental time.",
      "topic": "Gene Libraries",
      "difficulty": "Beginner",
      "correct": 3
    },
    {
      "id": "GE-047",
      "question": "To construct a representative eukaryotic cDNA library, mature eukaryotic mRNAs are specifically isolated from total cellular RNA using affinity chromatography with:",
      "options": [
        "Nickel-NTA agarose",
        "DEAE-cellulose ion exchangers",
        "Protein A Sepharose",
        "Oligo(dT)-cellulose or magnetic beads that hybridize to poly(A) tails"
      ],
      "explanation": "Mature eukaryotic mRNAs feature a 3' polyadenylated [poly(A)] tail. Passing total RNA through an oligo(dT) column allows poly(A) tails to anneal specifically at high ionic strength, washing away rRNA and tRNA.",
      "topic": "Gene Libraries",
      "difficulty": "Beginner",
      "correct": 3
    },
    {
      "id": "GE-048",
      "question": "Clarke and Carbon derived a mathematical formula (N = ln(1-P) / ln(1 - f)) to calculate the number of recombinant clones (N) required to ensure with probability P that a specific genomic sequence is represented. What does 'f' represent?",
      "options": [
        "The fractional size of the average cloned insert relative to total genome size",
        "The percentage of non-recombinant background plasmids",
        "The mutation frequency per base pair",
        "The plating density on selective agar"
      ],
      "explanation": "In the Clarke-Carbon equation, f represents the ratio of the average insert size to the total haploid genome size (f = insert size / genome size).",
      "topic": "Gene Libraries",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-049",
      "question": "In colony hybridization screening of DNA libraries, master agar plates are replica-plated onto nitrocellulose membranes and treated with alkali (NaOH) to:",
      "options": [
        "Fix proteins to the plastic petri dish",
        "Lyse bacterial colonies and denature double-stranded DNA into single strands for probe hybridization",
        "Stain the cell wall lipids",
        "Digest vector antibiotic genes"
      ],
      "explanation": "Alkaline treatment with NaOH lyses bacterial host cells on the filter membrane, hydrolyzes contaminating RNA, and denatures double-stranded plasmid DNA into single-stranded targets accessible to labeled hybridization probes.",
      "topic": "Gene Libraries",
      "difficulty": "Beginner",
      "correct": 1
    },
    {
      "id": "GE-050",
      "question": "In expression library screening using bacteriophage lambda gt11, recombinant protein expression is verified using:",
      "options": [
        "Sanger chain terminators",
        "Ethidium bromide UV illumination",
        "Specific antibodies against the target protein followed by enzyme-conjugated secondary antibodies",
        "Oligo(dT) probes"
      ],
      "explanation": "Lambda gt11 vectors clone cDNAs in-frame with E. coli \u03b2-galactosidase. Phage plaques express fusion proteins on filter lifts that are detected immunologically using target-specific primary antibodies and alkaline phosphatase-conjugated secondary antibodies.",
      "topic": "Gene Libraries",
      "difficulty": "Intermediate",
      "correct": 2
    },
    {
      "id": "GE-051",
      "question": "Chromosome walking is a positional cloning technique used to locate a disease gene by:",
      "options": [
        "Sequentially isolating overlapping genomic clones from a library using the end of one clone as a hybridization probe for the next",
        "Separating chromosomes by pulsed-field gel electrophoresis",
        "Sequencing chromosomes from centromere to telomere in one reaction",
        "Micro-dissecting metaphase chromosomes with glass needles"
      ],
      "explanation": "Chromosome walking steps along a chromosome from a known linked genetic marker towards a target gene by using sub-cloned ends of identified genomic clones as probes to isolate overlapping partner clones from a library.",
      "topic": "Gene Libraries",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-052",
      "question": "Chromosome jumping was developed to overcome which major limitation of chromosome walking?",
      "options": [
        "Absence of restriction sites",
        "Instability of YAC telomeres",
        "Inability to clone into plasmid vectors",
        "Getting blocked by large, unclonable repetitive DNA regions or excessive genomic distances"
      ],
      "explanation": "Chromosome jumping generates 'jumping libraries' containing only the two ends of very large (100-200 kb) genomic fragments brought together by circularization, allowing researchers to leap across long repetitive regions.",
      "topic": "Gene Libraries",
      "difficulty": "Advanced",
      "correct": 3
    },
    {
      "id": "GE-053",
      "question": "The yeast two-hybrid (Y2H) system screens for physical in vivo protein-protein interactions by exploiting the modular domains of which transcription factor?",
      "options": [
        "GAL4 (DNA-Binding Domain fused to Bait, and Activation Domain fused to Prey)",
        "Lac repressor",
        "Sp1",
        "CREB"
      ],
      "explanation": "Y2H relies on the fact that yeast GAL4 has separable DNA-binding (BD) and activation (AD) domains. When a bait protein (fused to BD) binds a prey protein (fused to AD), the functional transcription factor reconstitutes to activate reporter genes (e.g., HIS3, lacZ).",
      "topic": "Gene Libraries",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-054",
      "question": "Subtractive hybridization cDNA library construction is designed to:",
      "options": [
        "Eliminate antibiotic resistance plasmids",
        "Subtract all intron sequences from genomic DNA",
        "Remove rRNA without using oligo-dT",
        "Enrich for and clone differentially expressed cDNAs present in a tester cell population but absent in a driver cell population"
      ],
      "explanation": "Subtractive hybridization hybridizes cDNA from a tester cell type with an excess of driver mRNA/cDNA. Common transcripts form hybrids and are removed, leaving uniquely expressed tester-specific cDNAs for cloning.",
      "topic": "Gene Libraries",
      "difficulty": "Intermediate",
      "correct": 3
    },
    {
      "id": "GE-055",
      "question": "Phage display libraries (invented by George Smith) present millions of peptide or antibody variants on the surface of filamentous bacteriophages fused to which coat protein?",
      "options": [
        "pIII (minor coat protein) or pVIII (major coat protein)",
        "Lambda tail fiber protein",
        "Capsid protein gp23",
        "gp41 envelope protein"
      ],
      "explanation": "Foreign peptides or scFv antibody fragments are cloned in-frame with coat protein genes (typically pIII at the tip or pVIII on the shaft) of M13 or fd phages, displaying the protein on the viral exterior while encapsulating its encoding DNA inside.",
      "topic": "Gene Libraries",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-056",
      "question": "In chemical transformation of E. coli, treatment with cold calcium chloride (CaCl2) followed by a 42\u00b0C heat shock facilitates plasmid uptake by:",
      "options": [
        "Degrading the peptidoglycan cell wall completely",
        "Activating the host sex pilus machinery",
        "Neutralizing electrostatic repulsion between negative DNA and membrane phosphate groups, opening transient membrane pores",
        "Inactivating host restriction-modification systems"
      ],
      "explanation": "Divalent Ca2+ cations shield negative charges on DNA and lipopolysaccharide phosphates at 0\u00b0C. A rapid thermal pulse at 42\u00b0C creates a temperature gradient that drives DNA through transient membrane zone adhesions.",
      "topic": "Gene Delivery",
      "difficulty": "Beginner",
      "correct": 2
    },
    {
      "id": "GE-057",
      "question": "Electroporation introduces foreign DNA into bacterial or eukaryotic cells by applying:",
      "options": [
        "High-voltage electric pulses that induce temporary, reversible dielectric breakdown and aqueous pores in the lipid bilayer",
        "Radiofrequency microwave radiation",
        "Ultrasound waves that shear membranes",
        "Continuous low-voltage direct current that ionizes DNA"
      ],
      "explanation": "Electroporation exposes cells to brief millisecond pulses of intense electrical fields (e.g., 10-15 kV/cm for bacteria), creating transient nanoscale aqueous pores across the plasma membrane through which polar DNA molecules enter.",
      "topic": "Gene Delivery",
      "difficulty": "Beginner",
      "correct": 0
    },
    {
      "id": "GE-058",
      "question": "The biolistic particle delivery system ('gene gun') accelerates heavy metal microprojectiles coated with plasmid DNA into plant tissues. Which metals are used?",
      "options": [
        "Iron or Copper",
        "Silver or Zinc",
        "Gold or Tungsten",
        "Aluminum or Lead"
      ],
      "explanation": "High-density, chemically inert microparticles of gold (0.6-1.6 \u03bcm) or tungsten coated with DNA are accelerated by pressurized helium gas pulses through tough plant cell walls into nuclear or chloroplast targets.",
      "topic": "Gene Delivery",
      "difficulty": "Beginner",
      "correct": 2
    },
    {
      "id": "GE-059",
      "question": "In calcium phosphate co-precipitation transfection of mammalian cells, DNA enters via:",
      "options": [
        "Viral capsid membrane fusion",
        "Passage through gap junctions",
        "Endocytosis of insoluble calcium phosphate-DNA micro-precipitates",
        "Direct injection through nuclear envelopes"
      ],
      "explanation": "Mixing CaCl2 and HEPES-buffered saline containing phosphate forms a fine calcium phosphate-DNA co-precipitate that binds cell surfaces and is internalized by receptor-independent endocytosis.",
      "topic": "Gene Delivery",
      "difficulty": "Intermediate",
      "correct": 2
    },
    {
      "id": "GE-060",
      "question": "Lipofection utilizes cationic lipids (such as Lipofectamine) to deliver DNA into cells because:",
      "options": [
        "Lipids covalently ligate plasmids to chromosomal DNA",
        "Positively charged lipid headgroups electrostatically condense negatively charged DNA, and the lipoplex fuses with or enters the cell via endocytosis",
        "Lipids act as nuclear localization signals",
        "Lipids destroy endosomes with detergent action"
      ],
      "explanation": "Cationic liposomes have positively charged amine heads that complex with negatively charged DNA phosphate backbones to form lipoplexes, facilitating cell membrane binding and endocytic uptake with subsequent endosomal escape.",
      "topic": "Gene Delivery",
      "difficulty": "Beginner",
      "correct": 1
    },
    {
      "id": "GE-061",
      "question": "Microinjection is considered the most efficient physical method for delivering DNA into mammalian oocytes because:",
      "options": [
        "It does not require sterile equipment",
        "DNA is directly deposited into the male pronucleus under high-magnification micromanipulation using a glass micropipette",
        "It completely eliminates insertional mutagenesis",
        "It introduces millions of copies across an entire cell monolayer"
      ],
      "explanation": "Pronuclear microinjection utilizes a micro-forged glass needle (~0.5 \u03bcm tip) controlled by a micromanipulator to inject linear DNA directly into the prominent male pronucleus of a fertilized zygote for transgenic animal production.",
      "topic": "Gene Delivery",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-062",
      "question": "In Agrobacterium tumefaciens-mediated gene transfer, which phenolic compound released from wounded plant tissue induces the expression of vir operon genes?",
      "options": [
        "Gibberellic acid",
        "Acetosyringone",
        "Coumarin",
        "Salicylic acid"
      ],
      "explanation": "Wounded plant cells secrete phenolic signal molecules, predominantly acetosyringone. The membrane-bound VirA kinase binds acetosyringone, autophosphorylates, and phosphorylates VirG, triggering transcription of the vir operon.",
      "topic": "Gene Delivery",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-063",
      "question": "Which Vir protein functions as a site-specific endonuclease that nicks the 25-bp direct repeats at the left and right T-DNA borders?",
      "options": [
        "VirA",
        "VirB2",
        "VirE2",
        "VirD2 (assisted by VirD1)"
      ],
      "explanation": "The VirD1/VirD2 endonuclease complex nicks the bottom strand at the 25-bp border repeats. VirD2 remains covalently attached to the 5' end of the resulting single-stranded T-strand (T-DNA) to pilot it into the plant nucleus.",
      "topic": "Gene Delivery",
      "difficulty": "Advanced",
      "correct": 3
    },
    {
      "id": "GE-064",
      "question": "Lentiviral vectors derived from HIV-1 are widely favored in human gene therapy over gamma-retroviral vectors because lentiviruses:",
      "options": [
        "Can accommodate up to 50 kb inserts",
        "Can efficiently transduce both dividing and non-dividing (quiescent) cells",
        "Do not integrate into host chromosomes",
        "Produce zero immune response in vivo"
      ],
      "explanation": "Gamma-retroviruses (like MMLV) require nuclear envelope breakdown during mitosis to access chromatin, transducing only dividing cells. Lentiviruses possess pre-integration complexes with nuclear localization signals that cross intact nuclear pores in non-dividing cells.",
      "topic": "Gene Delivery",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-065",
      "question": "Adeno-Associated Virus (AAV) vectors have emerged as premier in vivo gene therapy vehicles primarily because they:",
      "options": [
        "Package inserts up to 30 kb",
        "Replicate autonomously without helper viruses",
        "Are non-pathogenic, show low immunogenicity, and mediate long-term episomal transgene expression in post-mitotic tissues",
        "Integrate randomly into oncogene promoters"
      ],
      "explanation": "Recombinant AAVs are non-pathogenic parvoviruses with minimal immunogenicity that persist predominantly as stable circular episomes in post-mitotic cells (e.g., neurons, hepatocytes, photoreceptors), providing durable expression with minimal insertional risk.",
      "topic": "Gene Delivery",
      "difficulty": "Intermediate",
      "correct": 2
    },
    {
      "id": "GE-066",
      "question": "In the engineered Class 2 Type II CRISPR-Cas9 system, targeted DNA cleavage requires Cas9, a single guide RNA (sgRNA), and what mandatory target-adjacent DNA motif?",
      "options": [
        "TATA box",
        "Kozak sequence",
        "Inverted terminal repeat (ITR)",
        "Protospacer Adjacent Motif (PAM, 5'-NGG-3' for SpCas9)"
      ],
      "explanation": "Streptococcus pyogenes Cas9 requires a 5'-NGG-3' Protospacer Adjacent Motif (PAM) located immediately downstream of the 20-nucleotide target sequence on the non-target DNA strand to license target unwinding and cleavage.",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Beginner",
      "correct": 3
    },
    {
      "id": "GE-067",
      "question": "Which two catalytic endonuclease domains of Streptococcus pyogenes Cas9 cleave the complementary and non-complementary DNA strands, respectively?",
      "options": [
        "HNH domain (cleaves complementary strand) and RuvC domain (cleaves non-complementary strand)",
        "Zinc finger domain and TAL effector domain",
        "RNase H domain and Kinase domain",
        "EcoRI domain and FokI domain"
      ],
      "explanation": "SpCas9 utilizes two distinct catalytic nuclease domains: the HNH endonuclease domain cleaves the target DNA strand base-paired with the sgRNA, while the RuvC-like domain cleaves the displaced non-target strand, generating a blunt DSB 3 bp upstream of PAM.",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-068",
      "question": "A single guide RNA (sgRNA) is a synthetic chimeric molecule engineered by fusing which two natural bacterial RNA components discovered by Emmanuelle Charpentier and Jennifer Doudna?",
      "options": [
        "mRNA and tRNA",
        "Ribosomal RNA and snRNA",
        "CRISPR RNA (crRNA) and trans-activating crRNA (tracrRNA)",
        "siRNA and miRNA"
      ],
      "explanation": "Doudna and Charpentier engineered a single guide RNA (sgRNA) by fusing the crRNA (conferring 20-nt target specificity) with the structural tracrRNA (which forms hairpins recruiting Cas9) via a tetraloop linker.",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Beginner",
      "correct": 2
    },
    {
      "id": "GE-069",
      "question": "Targeted double-strand breaks (DSBs) repaired by Non-Homologous End Joining (NHEJ) in the absence of a donor template predominantly lead to gene knockout via:",
      "options": [
        "Inversion of entire chromosomes",
        "Precise homologous sequence replacement",
        "Small insertion or deletion (indel) mutations that cause frameshifts and premature stop codons",
        "Amplification of tandem trinucleotide repeats"
      ],
      "explanation": "NHEJ is an error-prone DNA repair mechanism active throughout the cell cycle that ligates broken DNA ends without a template, frequently introducing 1-10 bp insertions or deletions (indels) that disrupt the reading frame.",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Beginner",
      "correct": 2
    },
    {
      "id": "GE-070",
      "question": "Precise sequence knock-in or point mutation correction using CRISPR-Cas9 requires cell repair through which pathway using an exogenous donor DNA template?",
      "options": [
        "Non-Homologous End Joining (NHEJ)",
        "Homology-Directed Repair (HDR)",
        "Mismatch Repair (MMR)",
        "Base Excision Repair (BER)"
      ],
      "explanation": "HDR is a high-fidelity repair pathway active during S and G2 phases that copies sequence information from an exogenous single- or double-stranded homologous donor template into the DSB site, enabling precise gene editing.",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Beginner",
      "correct": 1
    },
    {
      "id": "GE-071",
      "question": "A 'Cas9 nickase' (Cas9n) is generated by inactivating one of Cas9's two nuclease domains (e.g., D10A mutation in RuvC). How is Cas9n used to dramatically reduce off-target cleavage?",
      "options": [
        "Using paired Cas9 nickases targeting opposite strands on adjacent offset sites to create a double-strand break only when both bind correctly",
        "Restricting cleavage to RNA molecules",
        "Preventing Cas9 from interacting with sgRNA",
        "Cleaving only circular plasmids"
      ],
      "explanation": "A nickase creates only a single-stranded break (nick), which is rapidly repaired faithfully by base excision machinery. By employing two offset sgRNAs, a DSB occurs only when both nickases bind adjacent sites, reducing off-target mutagenesis up to 1,500-fold.",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-072",
      "question": "Catalytically dead Cas9 (dCas9, carrying D10A and H840A mutations) is employed in CRISPR interference (CRISPRi) and CRISPR activation (CRISPRa) because it:",
      "options": [
        "Cleaves DNA only at 4\u00b0C",
        "Functions as an active reverse transcriptase",
        "Binds specific DNA targets guided by sgRNA without cleaving phosphodiester bonds, acting as a modular sequence-specific recruiting platform",
        "Destroys host RNA transcripts directly"
      ],
      "explanation": "dCas9 retains high-affinity, sequence-specific DNA binding via sgRNA but has zero endonuclease activity. Fused to repressors (KRAB in CRISPRi) or activators (VP64/VPR in CRISPRa), it sterically regulates gene transcription without altering the DNA sequence.",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Intermediate",
      "correct": 2
    },
    {
      "id": "GE-073",
      "question": "Base editing technology (developed by David Liu) performs precise C->T or A->G single-nucleotide conversions without creating double-strand breaks by fusing dCas9 or Cas9 nickase to:",
      "options": [
        "A DNA ligase",
        "A cytidine deaminase (e.g., APOBEC) or adenosine deaminase (e.g., TadA)",
        "A restriction enzyme",
        "A reverse transcriptase"
      ],
      "explanation": "Cytosine base editors (CBEs) fuse deaminase to Cas9n to deaminate cytidine to uridine, which replicates as thymine (C->T). Adenine base editors (ABEs) use engineered TadA to deaminate adenine to inosine, which replicates as guanine (A->G).",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Advanced",
      "correct": 1
    },
    {
      "id": "GE-074",
      "question": "Prime editing (developed by David Liu) writes new genetic information directly into a specified genomic locus without requiring double-strand breaks or donor templates by utilizing:",
      "options": [
        "A Cas9 nickase fused to an engineered reverse transcriptase guided by a prime editing guide RNA (pegRNA)",
        "A transposase fused to T4 ligase",
        "A Cre recombinase fused to dCas9",
        "An RNA-dependent RNA polymerase"
      ],
      "explanation": "Prime editors consist of Cas9 nickase (H840A) fused to M-MuLV reverse transcriptase, guided by a pegRNA specifying target binding and containing an extension template that RT directly copies into the nicked target DNA strand.",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Advanced",
      "correct": 0
    },
    {
      "id": "GE-075",
      "question": "Zinc Finger Nucleases (ZFNs) and TALENs cleave targeted genomic DNA by utilizing which non-specific catalytic cleavage domain?",
      "options": [
        "EcoRI catalytic domain",
        "The cleavage domain of the Type IIS restriction endonuclease FokI",
        "HNH catalytic domain",
        "Cas9 RuvC domain"
      ],
      "explanation": "Both ZFNs and TALENs fuse engineered sequence-specific DNA-binding modules (zinc fingers or TALE repeats) to the non-specific cleavage domain of FokI. FokI must obligatorily dimerize to cleave DNA, requiring two opposite-strand binding monomers.",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-076",
      "question": "In TALEN design, each TALE repeat module specifies one target nucleotide using two hypervariable amino acids at positions 12 and 13 known as:",
      "options": [
        "Zinc finger motifs",
        "Leucine zippers",
        "Repeat Variable Diresidues (RVDs)",
        "Homeodomains"
      ],
      "explanation": "TALE proteins from Xanthomonas feature 34-amino-acid tandem repeats where residues 12 and 13 (the RVD) dictate single-base recognition: HD recognizes C, NG recognizes T, NI recognizes A, and NN recognizes G/A.",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Advanced",
      "correct": 2
    },
    {
      "id": "GE-077",
      "question": "Cas12a (formerly Cpf1) differs from Cas9 in that Cas12a:",
      "options": [
        "Recognizes G-rich PAMs exclusively",
        "Recognizes a T-rich PAM (5'-TTTV-3'), requires only a crRNA (no tracrRNA), and generates 5-nt cohesive staggered sticky ends",
        "Generates blunt ends like Cas9",
        "Cleaves only single-stranded RNA"
      ],
      "explanation": "Cas12a is a Class 2 Type V CRISPR nuclease that utilizes a short crRNA alone without tracrRNA, recognizes a 5'-TTTV-3' PAM motif, and introduces staggered double-strand cuts leaving 5' overhangs 18-23 bp away from PAM.",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-078",
      "question": "CRISPR-Cas13 systems (used in the SHERLOCK nucleic acid diagnostic platform) target which molecule and display what unique catalytic activity upon target activation?",
      "options": [
        "Acts as an ATP-dependent helicase",
        "Targets single-stranded RNA and displays non-specific collateral (trans-cleavage) RNase activity",
        "Synthesizes cDNA from viral RNA",
        "Targets double-stranded DNA exclusively"
      ],
      "explanation": "Cas13 is an RNA-guided, RNA-targeting CRISPR nuclease. Upon binding its complementary target ssRNA, its HEPN domains trigger non-specific 'collateral' degradation of bystander fluorescent reporter RNAs, generating amplified diagnostic signals.",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Advanced",
      "correct": 1
    },
    {
      "id": "GE-079",
      "question": "A gene drive engineered using CRISPR-Cas9 violates standard Mendelian inheritance by:",
      "options": [
        "Silencing all paternal alleles",
        "Copying itself onto the homologous wild-type chromosome in heterozygotes via HDR, converting up to 100% of progeny into drive carriers",
        "Inactivating meiosis completely",
        "Inducing polyploidy in all somatic tissues"
      ],
      "explanation": "CRISPR gene drives cut the wild-type partner chromosome in the germline; the cell repairs the DSB via HDR using the gene drive cassette as a template, converting heterozygotes into homozygotes to drive rapid population-wide inheritance.",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-080",
      "question": "Which repair pathway competing with HDR is responsible for microhomology-mediated end joining (MMEJ) that generates reproducible deletions?",
      "options": [
        "Nucleotide Excision Repair (NER)",
        "Direct reversal repair",
        "Mismatch Repair (MMR)",
        "Alternative End Joining (Alt-EJ / MMEJ)"
      ],
      "explanation": "MMEJ (Alt-EJ) is an error-prone DSB repair pathway utilizing the polymerase Pol theta (POLQ) that aligns microhomologies (2-20 bp) exposed by 5'->3' end resection, resulting in predictable microhomology-flanked deletions.",
      "topic": "CRISPR Genome Editing",
      "difficulty": "Advanced",
      "correct": 3
    },
    {
      "id": "GE-081",
      "question": "Polyhistidine tags (typically His6) genetically fused to recombinant proteins facilitate affinity purification on which immobilized chromatography resin?",
      "options": [
        "Streptavidin agarose",
        "Nickel-NTA (Ni2+-nitrilotriacetic acid) or cobalt agarose resins",
        "Glutathione Sepharose",
        "Amylose resin"
      ],
      "explanation": "His-tags chelate immobilized transition metal ions (Ni2+ or Co2+) via coordination bonds between electron pairs on imidazole nitrogens and vacant metal d-orbitals. Bound proteins are eluted with free imidazole.",
      "topic": "Protein Purification",
      "difficulty": "Beginner",
      "correct": 1
    },
    {
      "id": "GE-082",
      "question": "Glutathione S-Transferase (GST) fusion proteins are purified using immobilized glutathione matrices and are specifically eluted under mild, non-denaturing conditions by adding:",
      "options": [
        "Reduced L-glutathione (GSH)",
        "1 M Imidazole",
        "8 M Urea",
        "0.1 M Glycine-HCl (pH 2.5)"
      ],
      "explanation": "GST fusion proteins bind specifically to reduced glutathione immobilized on Sepharose beads and are competitively eluted by adding 10-20 mM excess reduced L-glutathione (GSH) at physiological pH.",
      "topic": "Protein Purification",
      "difficulty": "Beginner",
      "correct": 0
    },
    {
      "id": "GE-083",
      "question": "Maltose-Binding Protein (MBP) tags promote recombinant protein solubility and permit affinity purification on matrices containing:",
      "options": [
        "Amylose",
        "Heparin",
        "Protein G",
        "Chitin"
      ],
      "explanation": "MBP (encoded by malE) acts as a chaperone promoting correct folding of insoluble partners. The fusion protein binds immobilized amylose resin and is gently eluted with 10 mM maltose.",
      "topic": "Protein Purification",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-084",
      "question": "Tobacco Etch Virus (TEV) protease is extensively used to remove affinity tags from purified fusion proteins because it:",
      "options": [
        "Exhibits stringent sequence specificity for the canonical 7-amino-acid recognition site ENLYFQ^G/S",
        "Functions only in 6 M Guanidine-HCl",
        "Cleaves non-specifically at any basic residue",
        "Requires harsh 60\u00b0C conditions"
      ],
      "explanation": "TEV protease is a highly specific 27-kDa cysteine protease that recognizes Glu-Asn-Leu-Tyr-Phe-Gln^Gly/Ser (ENLYFQ^G/S) with minimal off-target proteolysis, active across broad pH (6.0-9.0) and temperature ranges.",
      "topic": "Protein Purification",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-085",
      "question": "Recombinant proteins overexpressed in E. coli frequently aggregate into dense, insoluble intracellular aggregates termed:",
      "options": [
        "Peroxisomes",
        "Inclusion bodies",
        "Polyribosomes",
        "Proteasomes"
      ],
      "explanation": "High-level bacterial protein overexpression often exceeds folding chaperone capacity, causing partially folded intermediates to aggregate into refractile, insoluble inclusion bodies that require chaotropic denaturant solubilization.",
      "topic": "Protein Purification",
      "difficulty": "Beginner",
      "correct": 1
    },
    {
      "id": "GE-086",
      "question": "Which chaotropic agents are standardly used to solubilize recombinant inclusion bodies before in vitro refolding?",
      "options": [
        "0.9% Sodium chloride",
        "10 mM Tris-HCl",
        "5% Glucose",
        "6 M Guanidine Hydrochloride or 8 M Urea"
      ],
      "explanation": "High concentrations of strong chaotropes (6 M Guanidine-HCl or 8 M Urea) disrupt water hydrogen bonding networks and denature hydrophobic aggregates, solubilizing aggregated polypeptides into random-coil monomers for refolding.",
      "topic": "Protein Purification",
      "difficulty": "Intermediate",
      "correct": 3
    },
    {
      "id": "GE-087",
      "question": "What is the primary function of a disulfide isomerase or thioredoxin in bacterial expression host strains like Origami?",
      "options": [
        "Phosphorylating foreign kinases",
        "Degrading outer-membrane endotoxins",
        "Facilitating proper disulfide bond formation in the cytoplasm by maintaining an oxidizing environment",
        "Removing signal peptides"
      ],
      "explanation": "Origami E. coli strains carry mutations in thioredoxin reductase (trxB) and glutathione reductase (gor), rendering the cytoplasm oxidizing to permit disulfide bond formation in complex mammalian proteins.",
      "topic": "Protein Purification",
      "difficulty": "Advanced",
      "correct": 2
    },
    {
      "id": "GE-088",
      "question": "The FLAG tag (DYKDDDDK) contains which specific protease cleavage site within its own sequence?",
      "options": [
        "Pepsin",
        "Enterokinase",
        "Thrombin",
        "Factor Xa"
      ],
      "explanation": "The hydrophilic octapeptide FLAG-tag (Asp-Tyr-Lys-Asp-Asp-Asp-Asp-Lys) incorporates the recognition sequence DDDDK for enterokinase, which cleaves immediately after the terminal lysine residue.",
      "topic": "Protein Purification",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-089",
      "question": "In recombinant antibody production, a Single-Chain Variable Fragment (scFv) is engineered by:",
      "options": [
        "Linking the antibody variable heavy (VH) and variable light (VL) domains with a flexible 15-amino-acid peptide linker like (Gly4Ser)3",
        "Expressing the constant Fc domain alone",
        "Fusing IgG with serum albumin",
        "Deleting the antigen binding paratope"
      ],
      "explanation": "An scFv joins the antigen-binding variable domains (VH and VL) into a single ~28-kDa polypeptide chain using a flexible hydrophilic peptide linker (commonly (GGGGS)3), maintaining full antigen binding specificity.",
      "topic": "Protein Purification",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-090",
      "question": "Codon optimization of eukaryotic cDNA for high-level expression in microbial hosts involves:",
      "options": [
        "Mutating codons to alter the protein's primary sequence",
        "Removing all stop codons",
        "Replacing synonymous codons with synonymous host-preferred codons to match host tRNA abundance without altering the amino acid sequence",
        "Translating in the reverse direction"
      ],
      "explanation": "Codon optimization substitutes synonymous codons with those corresponding to abundant host isoacceptor tRNAs, eliminating rare codons (e.g., AGG/AGA for arginine in E. coli) that cause ribosome stalling, while preserving exact protein primary sequence.",
      "topic": "Expression Vectors",
      "difficulty": "Beginner",
      "correct": 2
    },
    {
      "id": "GE-091",
      "question": "In Sanger dideoxy sequencing, 2',3'-dideoxynucleoside triphosphates (ddNTPs) terminate chain elongation because they lack:",
      "options": [
        "A purine or pyrimidine nitrogenous base",
        "A 5'-triphosphate group",
        "An aromatic ring",
        "A 3'-hydroxyl (-OH) group necessary for phosphodiester bond formation with the next incoming dNTP"
      ],
      "explanation": "ddNTPs lack the 3'-OH group on the ribose ring (having 3'-H instead). DNA polymerase cannot form a phosphodiester bond between a 3'-H and the 5'-phosphate of the subsequent nucleotide, causing immediate chain termination.",
      "topic": "DNA Sequencing",
      "difficulty": "Beginner",
      "correct": 3
    },
    {
      "id": "GE-092",
      "question": "In Illumina Next-Generation Sequencing (NGS), clonal cluster generation on the flow cell surface occurs via:",
      "options": [
        "Emulsion PCR in oil droplets",
        "Rolling circle replication",
        "Manual colony picking",
        "Bridge amplification (isothermal bridge PCR)"
      ],
      "explanation": "Illumina sequencing utilizes bridge amplification on flow cells: adapter-ligated ssDNA binds surface oligos, arches over to anneal to adjacent complementary oligos to form 'bridges', and is amplified into dense clonal clusters of ~1,000 identical molecules.",
      "topic": "DNA Sequencing",
      "difficulty": "Intermediate",
      "correct": 3
    },
    {
      "id": "GE-093",
      "question": "What reversible technology allows Illumina sequencing-by-synthesis (SBS) to read one base per cycle with high fidelity?",
      "options": [
        "Fluorescently labeled reversible terminators carrying a cleavable 3'-O-azidomethyl blocking group and fluorophore",
        "pH changes recorded by ISFET sensors",
        "Pyrosequencing luciferase releases",
        "Fluorescent resonance energy transfer"
      ],
      "explanation": "Illumina SBS uses four distinct fluorescent dNTPs containing reversible 3' terminators. Incorporation stops synthesis; laser imaging identifies the added base; chemical cleavage removes both fluorophore and 3' block, enabling incorporation of the next base.",
      "topic": "DNA Sequencing",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-094",
      "question": "Pacific Biosciences (PacBio) SMRT sequencing observes single DNA polymerase molecules in real-time within nanoscale cylindrical apertures called:",
      "options": [
        "Flow cells",
        "Zero-Mode Waveguides (ZMWs)",
        "Microcapillary arrays",
        "Nanopores"
      ],
      "explanation": "PacBio Single Molecule Real-Time (SMRT) sequencing immobilizes an active polymerase at the bottom of a Zero-Mode Waveguide (ZMW), a nanoscale well whose small volume restricts laser illumination to zettaliter volumes, capturing fluorescent phospholinked dNTP incorporation in real time.",
      "topic": "DNA Sequencing",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-095",
      "question": "Oxford Nanopore sequencing decodes nucleotide sequences by measuring:",
      "options": [
        "Fluorescence emission wavelengths",
        "Characteristic fluctuations in ionic current as single-stranded DNA translocates through a biological protein pore (e.g., CsgG)",
        "Radioactive decay counts",
        "Pyrophosphate release light emission"
      ],
      "explanation": "A motor protein feeds an intact single DNA strand through a membrane-embedded protein nanopore. As distinct k-mers occupy the pore constriction, they differentially block ionic current, allowing direct sequence decoding without optical synthesis.",
      "topic": "DNA Sequencing",
      "difficulty": "Intermediate",
      "correct": 1
    },
    {
      "id": "GE-096",
      "question": "Error-prone PCR (epPCR) is a foundation of directed protein evolution that diversifies genes by intentionally increasing error rates using:",
      "options": [
        "Low thermal cycling temperatures",
        "High-fidelity Pfu polymerase and equal dNTPs",
        "Pre-treating templates with reverse transcriptase",
        "Manganese ions (Mn2+), unbalanced dNTP ratios, and non-proofreading Taq polymerase"
      ],
      "explanation": "epPCR alters polymerase fidelity by substituting Mn2+ for Mg2+, skewing dNTP concentrations (e.g., higher dCTP/dTTP), and increasing cycle numbers with Taq polymerase to generate 1-4 random nucleotide mutations per kilobase.",
      "topic": "Directed Evolution",
      "difficulty": "Intermediate",
      "correct": 3
    },
    {
      "id": "GE-097",
      "question": "DNA shuffling (invented by Willem Stemmer) recombines homologous genes in vitro to evolve improved enzyme properties by:",
      "options": [
        "Digesting vectors with EcoRI and ligating linkers",
        "Fragmenting homologous parental genes with DNase I and reassembling them by primer-free PCR homology extension",
        "Irradiating bacterial cultures with gamma rays",
        "Synthesizing degenerate primers"
      ],
      "explanation": "Stemmer DNA shuffling digests a pool of related gene variants with DNase I into 50-300 bp fragments. Annealing and repeated primer-less PCR cycles allow overlapping homologous fragments to self-prime, generating chimera libraries.",
      "topic": "Directed Evolution",
      "difficulty": "Advanced",
      "correct": 1
    },
    {
      "id": "GE-098",
      "question": "QuikChange site-directed mutagenesis generates targeted point mutations in plasmid DNA by utilizing:",
      "options": [
        "DNase I digestion and T4 ligase",
        "Homopolymer tailing by TdT",
        "Complementary mutagenic primers, Pfu DNA polymerase cycling, and DpnI restriction digestion of methylated parental template plasmid",
        "Reverse transcriptase and S1 nuclease"
      ],
      "explanation": "QuikChange extends two mutagenic primers with high-fidelity Pfu around the entire plasmid. Following thermocycling, DpnI is added, which specifically digests only dam-methylated non-mutated parental template DNA, leaving intact unmethylated mutated plasmids.",
      "topic": "Directed Evolution",
      "difficulty": "Intermediate",
      "correct": 2
    },
    {
      "id": "GE-099",
      "question": "Alanine scanning mutagenesis is an analytical protein engineering strategy used to:",
      "options": [
        "Systematically identify functional residues contributing to protein activity or binding by mutating each position individually to alanine",
        "Increase protein thermal stability by packing hydrophobic cores",
        "Add protease cleavage resistance tags",
        "Introduce beta-turn breakers into alpha-helices"
      ],
      "explanation": "Alanine removes side-chain functional groups beyond the \u03b2-carbon without altering main-chain conformation or imposing extreme electrostatic changes. Mutating residues individually to alanine maps which specific functional side chains drive binding or catalysis.",
      "topic": "Directed Evolution",
      "difficulty": "Intermediate",
      "correct": 0
    },
    {
      "id": "GE-100",
      "question": "Which biosafety level (BSL) containment facility requires positive-pressure protective suits, airlock entry, HEPA-filtered air exhaust, and chemical decontamination showers for handling life-threatening aerosol-transmitted pathogens?",
      "options": [
        "Biosafety Level 3 (BSL-3)",
        "Biosafety Level 1 (BSL-1)",
        "Biosafety Level 2 (BSL-2)",
        "Biosafety Level 4 (BSL-4)"
      ],
      "explanation": "BSL-4 is maximum containment for dangerous agents posing high individual risk of aerosol-transmitted lethal infections without treatment (e.g., Ebola, Marburg). Personnel wear positive-pressure suits supplied with breathing air within dedicated negative-pressure airlock suites.",
      "topic": "Biosafety and Guidelines",
      "difficulty": "Beginner",
      "correct": 3
    }
  ]
};
