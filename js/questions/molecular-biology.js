/**
 * BioBuddy - Molecular Biology Question Bank
 * Exactly 100 Beginner-Friendly, Clear & Practical MCQs
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["molecular-biology"] = {
  "subjectId": "molecular-biology",
  "subjectName": "Molecular Biology",
  "category": "Core Molecular & Cellular",
  "total": 100,
  "questions": [
  {
    "id": "MB-001",
    "question": "Which force provides the greatest contribution to the stability of the DNA double helix?",
    "options": [
      "Inter-strand hydrogen bonding",
      "Hydrophobic base-stacking interactions",
      "Covalent phosphodiester backbone bonds",
      "Electrostatic repulsion of phosphates"
    ],
    "correct": 1,
    "explanation": "While hydrogen bonds confer base-pairing specificity, hydrophobic base-stacking interactions between adjacent parallel aromatic purine and pyrimidine rings contribute the majority of the free energy that stabilizes the double helix.",
    "topic": "DNA Structure",
    "difficulty": "Easy"
  },
  {
    "id": "MB-002",
    "question": "If a double-stranded DNA sample has 28% cytosine, what is the expected percentage of adenine according to Chargaff's rules?",
    "options": [
      "56%",
      "44%",
      "22%",
      "28%"
    ],
    "correct": 2,
    "explanation": "In dsDNA, %G = %C. Since C = 28%, G = 28%, totaling 56% G+C. The remaining 44% consists of A+T. Since %A = %T, adenine is 44% / 2 = 22%.",
    "topic": "DNA Structure",
    "difficulty": "Easy"
  },
  {
    "id": "MB-003",
    "question": "How does B-form DNA differ structurally from Z-form DNA?",
    "options": [
      "B-DNA is right-handed; Z-DNA is left-handed",
      "B-DNA is left-handed; Z-DNA is right-handed",
      "B-DNA is single-stranded; Z-DNA is double-stranded",
      "B-DNA has ribose; Z-DNA has deoxyribose"
    ],
    "correct": 0,
    "explanation": "B-DNA is the standard physiological right-handed double helix (~10.5 bp/turn). Z-DNA is a left-handed helix with 12 bp/turn and alternating anti-syn glycosidic bond conformations that produce a zigzagging phosphodiester backbone.",
    "topic": "DNA Structure",
    "difficulty": "Easy"
  },
  {
    "id": "MB-004",
    "question": "The hyperchromic shift during DNA heat denaturation refers to an increase in:",
    "options": [
      "Refractive index of the solvent",
      "Fluorescence emission at 520 nm",
      "Circular dichroism at 220 nm",
      "Optical absorbance at 260 nm"
    ],
    "correct": 3,
    "explanation": "In duplex DNA, electronic resonance of aromatic rings is shielded by base stacking. heat melting (denaturation) into disordered single strands disrupts stacking, increasing UV absorbance at 260 nm by 30-40%.",
    "topic": "DNA Structure",
    "difficulty": "Easy"
  },
  {
    "id": "MB-005",
    "question": "How many hydrogen bonds stabilize an A-T base pair versus a G-C base pair in Watson-Crick DNA?",
    "options": [
      "2 in A-T; 3 in G-C",
      "2 in A-T; 2 in G-C functional complex",
      "1 in A-T; 3 in G-C",
      "3 in A-T; 2 in G-C"
    ],
    "correct": 0,
    "explanation": "Adenine and thymine form 2 hydrogen bonds, while guanine and cytosine form 3 hydrogen bonds. Consequently, GC-rich DNA requires higher thermal melting temperatures (Tm).",
    "topic": "DNA Structure",
    "difficulty": "Easy"
  },
  {
    "id": "MB-006",
    "question": "Why is RNA chemically less stable than DNA under alkaline conditions?",
    "options": [
      "Absence of protective histone proteins",
      "Presence of uracil instead of thymine",
      "Single-stranded structure lacks base pairing",
      "2'-OH group facilitates backbone hydrolysis"
    ],
    "correct": 3,
    "explanation": "Under basic conditions, OH- deprotonates the ribose 2'-hydroxyl group. The resulting 2'-alkoxide launches an internal chemical attack on the adjacent 3',5'-phosphodiester bond, cleaving the backbone.",
    "topic": "DNA Structure",
    "difficulty": "Easy"
  },
  {
    "id": "MB-007",
    "question": "What sugar pucker and glycosidic bond conformation are predominant in physiological B-DNA?",
    "options": [
      "C3'-endo sugar pucker and anti glycosidic conformation",
      "C2'-endo sugar pucker and anti glycosidic conformation",
      "C3'-endo sugar pucker and syn glycosidic conformation",
      "C2'-exo sugar pucker and syn glycosidic conformation"
    ],
    "correct": 1,
    "explanation": "B-DNA features C2'-endo sugar puckering and anti glycosidic bond conformations. A-DNA (and dsRNA) adopts C3'-endo sugar puckering.",
    "topic": "DNA Structure",
    "difficulty": "Easy"
  },
  {
    "id": "MB-008",
    "question": "What is the pitch and axial rise per base pair of canonical B-DNA?",
    "options": [
      "Pitch: 2.8 nm (28 Å); Rise: 0.26 nm (2.6 Å)",
      "Pitch: 1.0 nm (10 Å); Rise: 0.10 nm (1.0 Å) functional complex",
      "Pitch: 3.4 nm (34 Å); Rise: 0.34 nm (3.4 Å)",
      "Pitch: 4.5 nm (45 Å); Rise: 0.45 nm (4.5 Å)"
    ],
    "correct": 2,
    "explanation": "One complete turn of B-DNA covers 3.4 nm (34 Å) and contains ~10.5 base pairs, corresponding to an axial distance (rise) of 0.34 nm (3.4 Å) per base pair.",
    "topic": "DNA Structure",
    "difficulty": "Easy"
  },
  {
    "id": "MB-009",
    "question": "Which enzyme alters DNA topology by cleaving a single strand and changing linking number (Lk) in steps of 1 without requiring ATP?",
    "options": [
      "Type II DNA Topoisomerase",
      "DNA Gyrase",
      "Type I DNA Topoisomerase",
      "DnaB Helicase"
    ],
    "correct": 2,
    "explanation": "Type I topoisomerases nick a single strand, allow rotation of the intact strand through the nick, and religate the backbone without ATP, altering linking number (Lk) by increments of 1.",
    "topic": "DNA Structure",
    "difficulty": "Easy"
  },
  {
    "id": "MB-010",
    "question": "What unique enzymatic activity does bacterial DNA gyrase possess?",
    "options": [
      "Introduces negative supercoils using ATP",
      "Relaxes negative supercoils without ATP",
      "Cleaves RNA primers from Okazaki fragments",
      "Laminates single-stranded binding proteins"
    ],
    "correct": 0,
    "explanation": "Bacterial DNA gyrase (a Type II topoisomerase) is the only topoisomerase capable of actively introducing negative supercoils into relaxed DNA at the expense of ATP, relieving positive supercoils ahead of replication forks.",
    "topic": "DNA Structure",
    "difficulty": "Easy"
  },
  {
    "id": "MB-011",
    "question": "What secondary structure forms in guanine-rich telomeric sequences stabilized by Hoogsteen base pairing and potassium ions?",
    "options": [
      "Holliday junction",
      "H-DNA triplex functional complex",
      "Stem-loop hairpin",
      "G-quadruplex (G4)"
    ],
    "correct": 3,
    "explanation": "G-quadruplexes comprise square planar arrangements of four guanine bases (G-tetrads) linked by Hoogsteen hydrogen bonding and stabilized by central monovalent cations (specifically K+).",
    "topic": "DNA Structure",
    "difficulty": "Easy"
  },
  {
    "id": "MB-012",
    "question": "chemical modifications represents the primary epigenetic mark associated with transcriptional gene silencing in eukaryotic promoters?",
    "options": [
      "5-hydroxymethyluracil",
      "5-methylcytosine in CpG islands",
      "N6-methyladenine (6mA)",
      "7-methylguanosine (m7G) functional complex"
    ],
    "correct": 1,
    "explanation": "DNA methyltransferases transfer a methyl group from SAM to the 5-position of cytosine within CpG dinucleotides. Hypermethylation of promoter CpG islands recruits methyl-CpG-binding domain proteins and histone deacetylases, inducing transcriptional silencing.",
    "topic": "DNA Structure",
    "difficulty": "Easy"
  },
  {
    "id": "MB-013",
    "question": "The Meselson-Stahl experiment using 15N and 14N isotopes in E. coli conclusively demonstrated that DNA replication is:",
    "options": [
      "Random non-enzymatic",
      "Conservative",
      "Dispersive",
      "Semiconservative"
    ],
    "correct": 3,
    "explanation": "Centrifugation in CsCl density gradients revealed hybrid-density (15N-14N) DNA after Generation 1 and equal amounts of hybrid and light (14N-14N) DNA after Generation 2, confirming semi-conservative copying (one old strand, one new strand).",
    "topic": "DNA Replication",
    "difficulty": "Easy"
  },
  {
    "id": "MB-014",
    "question": "Which enzyme synthesizes short RNA primers required to initiate DNA synthesis on leading and lagging strands in E. coli?",
    "options": [
      "DnaB (Helicase)",
      "DnaG (Primase)",
      "DnaA",
      "DNA Polymerase I"
    ],
    "correct": 1,
    "explanation": "DnaG is an RNA polymerase that interacts with DnaB helicase to synthesize ~10-12 nucleotide RNA primers providing the free 3'-OH groups required by DNA Polymerase III.",
    "topic": "DNA Replication",
    "difficulty": "Easy"
  },
  {
    "id": "MB-015",
    "question": "Which unique enzymatic activity enables E. coli DNA Polymerase I to perform nick translation and remove RNA primers?",
    "options": [
      "RNA-dependent DNA polymerase activity",
      "3' to 5' exonuclease activity",
      "5' to 3' exonuclease activity",
      "Endonuclease activity"
    ],
    "correct": 2,
    "explanation": "DNA Polymerase I possesses 5' to 3' exonuclease activity in its small domain, allowing it to hydrolyze RNA primers downstream while simultaneously polymerizing DNA from the upstream 3'-OH.",
    "topic": "DNA Replication",
    "difficulty": "Easy"
  },
  {
    "id": "MB-016",
    "question": "Single-Stranded DNA-Binding (SSB) proteins function at replication forks by:",
    "options": [
      "Preventing single strands from re-annealing",
      "Synthesizing complementary RNA primers",
      "Unwinding the double helix ahead of forks",
      "Ligating adjacent Okazaki fragments"
    ],
    "correct": 0,
    "explanation": "SSBs bind cooperatively to single-stranded template DNA exposed behind the helicase, preventing secondary hairpin loops, re-annealing, and nuclease attack.",
    "topic": "DNA Replication",
    "difficulty": "Easy"
  },
  {
    "id": "MB-017",
    "question": "The 3' to 5' exonuclease activity of DNA polymerases provides:",
    "options": [
      "Removal of downstream RNA primers",
      "Proofreading to excise mismatched bases",
      "Relaxation of positive supercoils",
      "Synthesis of terminal telomere repeats"
    ],
    "correct": 1,
    "explanation": "When a mismatched nucleotide is incorporated, the polymerase stalls due to geometric distortion. The nascent 3' end shifts into the 3'->5' exonuclease site, which hydrolyzes the incorrect nucleotide before synthesis resumes.",
    "topic": "DNA Replication",
    "difficulty": "Easy"
  },
  {
    "id": "MB-018",
    "question": "Which subunit of E. coli DNA Polymerase III holoenzyme acts as the sliding clamp conferring high processivity?",
    "options": [
      "Α (alpha) catalytic subunit",
      "Τ (tau) dimerization subunit",
      "Β (beta) subunit",
      "Ε (epsilon) proofreading subunit"
    ],
    "correct": 2,
    "explanation": "The β subunit forms a dimeric toroid ring that encircles duplex DNA, sliding along the molecule and tethering the catalytic core so it can synthesize thousands of nucleotides without dissociating.",
    "topic": "DNA Replication",
    "difficulty": "Easy"
  },
  {
    "id": "MB-019",
    "question": "DNA Ligase seals single-strand nicks by catalyzing the formation of a:",
    "options": [
      "Phosphodiester bond between 3'-OH and 5'-phosphate",
      "Hydrogen bond between purine and pyrimidine",
      "Glycosidic bond between ribose and base",
      "Peptide bond between adjacent protein subunits"
    ],
    "correct": 0,
    "explanation": "DNA ligase uses ATP (or NAD+ in bacteria) to activate a 5'-phosphate group via an enzyme-AMP intermediate, followed by nucleophilic attack from the adjacent 3'-hydroxyl group to seal the phosphodiester nick.",
    "topic": "DNA Replication",
    "difficulty": "Easy"
  },
  {
    "id": "MB-020",
    "question": "In eukaryotic nuclear replication, which polymerases synthesize the leading and lagging strands, respectively?",
    "options": [
      "Pol I (leading) and Pol III (lagging)",
      "Pol α (leading) and Pol β (lagging)",
      "Pol γ (leading) and Pol ε (lagging)",
      "Pol ε (leading) and Pol δ (lagging)"
    ],
    "correct": 3,
    "explanation": "DNA Polymerase ε conducts continuous leading-strand synthesis, while DNA Polymerase δ conducts discontinuous lagging-strand synthesis (Pol α-primase provides initial ~30 nt RNA/DNA primers).",
    "topic": "DNA Replication",
    "difficulty": "Easy"
  },
  {
    "id": "MB-021",
    "question": "Telomerase is structurally and functionally classified as a:",
    "options": [
      "Ribonucleoprotein reverse transcriptase",
      "DNA-dependent RNA polymerase complex",
      "Topoisomerase with ligase activity",
      "Site-specific tyrosine recombinase"
    ],
    "correct": 0,
    "explanation": "Telomerase contains a protein catalytic subunit (TERT) with reverse transcriptase activity and an RNA molecule (TERC) containing a complementary sequence used as a template to extend 3' telomeric overhangs.",
    "topic": "DNA Replication",
    "difficulty": "Easy"
  },
  {
    "id": "MB-022",
    "question": "Which protein initiates chromosomal replication at E. coli oriC by binding 9-mer consensus repeats?",
    "options": [
      "DnaB",
      "DnaG",
      "DnaC",
      "DnaA"
    ],
    "correct": 3,
    "explanation": "DnaA-ATP complexes bind cooperatively to 9-mer DnaA boxes at oriC, wrapping the DNA and inducing torsional stress that melts adjacent 13-mer AT-rich repeats to form an open complex.",
    "topic": "DNA Replication",
    "difficulty": "Easy"
  },
  {
    "id": "MB-023",
    "question": "In eukaryotes, assembly of the Pre-Replicative Complex (pre-RC) is strictly restricted to which cell cycle phase?",
    "options": [
      "S phase",
      "G1 phase",
      "G2 phase",
      "M phase functional complex"
    ],
    "correct": 1,
    "explanation": "Licensing occurs exclusively in G1 when CDK activity is low, enabling loading of the Mcm2-7 replicative helicase by ORC, Cdc6, and Cdt1. High CDK activity during S/G2/M prevents relicensing, ensuring genomes replicate once per cycle.",
    "topic": "DNA Replication",
    "difficulty": "Easy"
  },
  {
    "id": "MB-024",
    "question": "During eukaryotic Okazaki fragment maturation, RNA primers are removed by:",
    "options": [
      "Topoisomerase I nicking activity",
      "DNA ligase IV exonuclease action",
      "FEN1 flap endonuclease cleavage",
      "Telomerase reverse transcription"
    ],
    "correct": 2,
    "explanation": "Pol δ displaces the 5' end of the downstream Okazaki fragment, generating a single-stranded RNA/DNA flap that is cleaved by Flap Endonuclease 1 (FEN1) prior to ligation by DNA Ligase I.",
    "topic": "DNA Replication",
    "difficulty": "Easy"
  },
  {
    "id": "MB-025",
    "question": "In E. coli DNA replication, Tus protein arrests replication forks by:",
    "options": [
      "Phosphorylating DNA polymerase III core",
      "Degrading the beta clamp sliding ring",
      "Binding Ter sites to block DnaB helicase",
      "Cleaving RNA primers at replication nicks"
    ],
    "correct": 2,
    "explanation": "Tus binds Ter termination sites asymmetrically, creating a directional molecular clamp that allows replication forks approaching from one direction to proceed while arresting forks approaching from the opposite direction.",
    "topic": "DNA Replication",
    "difficulty": "Easy"
  },
  {
    "id": "MB-026",
    "question": "Which enzyme separates interlocked (catenated) circular daughter chromosomes following E. coli replication?",
    "options": [
      "Topoisomerase IV",
      "RecA recombinase",
      "Topoisomerase I",
      "DNA Polymerase II"
    ],
    "correct": 0,
    "explanation": "Topoisomerase IV (a Type II topoisomerase) decatenates the replicated circular daughter chromosomes by making a transient double-strand break in one duplex, passing the other duplex through, and religating.",
    "topic": "DNA Replication",
    "difficulty": "Easy"
  },
  {
    "id": "MB-027",
    "question": "Which subunit of the bacterial RNA Polymerase holoenzyme confers sequence-specific recognition of promoter elements?",
    "options": [
      "Beta prime (β') subunit",
      "Beta (β) subunit",
      "Alpha (α) subunit",
      "Sigma (σ) factor"
    ],
    "correct": 3,
    "explanation": "The core RNA polymerase (α2ββ'ω) possesses non-specific catalytic activity. Association with a sigma (σ) factor forms the holoenzyme, directing specific binding to -10 (Pribnow box) and -35 promoter elements.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "MB-028",
    "question": "What are the consensus sequences of the bacterial -10 and -35 promoter elements recognized by σ70?",
    "options": [
      "-10: GGCC; -35: TATA",
      "-10: TATAAT; -35: TTGACA",
      "-10: AUG; -35: UAA",
      "-10: CAAT; -35: AGCT"
    ],
    "correct": 1,
    "explanation": "Standard E. coli housekeeping sigma-70 promoters contain the -35 consensus hexamer TTGACA and the -10 Pribnow box consensus hexamer TATAAT separated by a 17 ± 1 base pair spacer.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "MB-029",
    "question": "A primary difference between RNA polymerase and DNA polymerase is that RNA polymerase can:",
    "options": [
      "Proofread mismatches via 3' exonuclease",
      "Extend DNA strands in the 3' to 5' direction",
      "Synthesize strands without using a template",
      "Initiate polynucleotide synthesis de novo"
    ],
    "correct": 3,
    "explanation": "RNA polymerases can initiate synthesis de novo by binding two nucleoside triphosphates at the +1 transcription start site and forming the initial phosphodiester bond without requiring a pre-existing 3'-OH primer.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "MB-030",
    "question": "In eukaryotic cells, which RNA polymerase is responsible for synthesizing protein-coding messenger RNAs (mRNAs)?",
    "options": [
      "RNA Polymerase I",
      "RNA Polymerase II",
      "RNA Polymerase III",
      "RNA Polymerase IV"
    ],
    "correct": 1,
    "explanation": "RNA Polymerase II transcribes all protein-coding genes (pre-mRNAs) and most snRNAs/miRNAs. Pol I transcribes 28S, 18S, and 5.8S rRNAs; Pol III transcribes tRNAs and 5S rRNA.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "MB-031",
    "question": "Alpha-amanitin from the death cap mushroom primarily inhibits eukaryotic:",
    "options": [
      "Mitochondrial RNA polymerase",
      "DNA Polymerase alpha elongation",
      "RNA Polymerase II transcription",
      "Bacterial core RNA polymerase"
    ],
    "correct": 2,
    "explanation": "Α-Amanitin binds to the bridge helix of RNA Polymerase II with extreme affinity (Kd ~10 nM), blocking the translocation step during mRNA elongation. Pol III is inhibited only at high concentrations, and Pol I is insensitive.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "MB-032",
    "question": "Which general transcription factor contains the TATA-Binding Protein (TBP) that recognizes the TATA box in Pol II promoters?",
    "options": [
      "TFIID",
      "TFIIH",
      "TFIIB functional complex",
      "TFIIA"
    ],
    "correct": 0,
    "explanation": "TFIID is a multi-protein complex composed of TBP (TATA-binding protein) and 13-14 TAFs (TBP-associated factors). TBP binds the minor groove of the TATA box, bending the DNA by ~80 degrees.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "MB-033",
    "question": "Which general transcription factor possesses both DNA helicase activity and kinase activity that phosphorylates the RNA Pol II C-Terminal Domain (CTD)?",
    "options": [
      "TFIIE",
      "TFIIH",
      "TFIIB",
      "TFIIS functional complex"
    ],
    "correct": 1,
    "explanation": "TFIIH contains XPB/XPD helicase subunits that unwind DNA around the start site to form the open complex, and a CDK7 kinase subunit that phosphorylates Ser5 of the Pol II CTD heptapeptide repeat to initiate promoter clearance.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "MB-034",
    "question": "In prokaryotes, intrinsic (Rho-independent) transcription termination signals feature:",
    "options": [
      "A rut utilization site recognized by ATPases",
      "An AT-rich promoter with a Pribnow box",
      "A GC-rich hairpin followed by a poly-U tract",
      "A Shine-Dalgarno consensus ribosome site"
    ],
    "correct": 2,
    "explanation": "Rho-independent termination relies on a nascent GC-rich stem-loop structure that stalls the polymerase, immediately followed by an oligo(U) run. Weak rU-dA base pairing causes the transcript to dissociate spontaneously.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "MB-035",
    "question": "Rho-dependent transcription termination requires the Rho factor to bind to:",
    "options": [
      "Cytosine-rich rut sites on nascent RNA",
      "Pribnow boxes on the DNA promoter",
      "Poly-A signals on mature transcripts",
      "Major grooves of the open DNA complex"
    ],
    "correct": 0,
    "explanation": "Rho binds to exposed, ribosome-free rut sites (C-rich, unstructured regions of nascent RNA) and translocates 5'->3' toward the stalled RNA polymerase, unwinding the RNA-DNA hybrid in the transcription bubble.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "MB-036",
    "question": "What is the consensus heptapeptide repeat sequence found in the C-Terminal Domain (CTD) of eukaryotic RNA Polymerase II?",
    "options": [
      "Met-Ala-Gly-Lys-Leu-Pro-Arg",
      "His-Asp-Glu-Leu-Lys-Arg-Trp",
      "Val-Ile-Phe-Trp-Cys-Tyr-Met functional complex",
      "Tyr-Ser-Pro-Thr-Ser-Pro-Ser (YSPTSPS)"
    ],
    "correct": 3,
    "explanation": "The Pol II CTD contains up to 52 tandem repeats of the consensus sequence Tyr1-Ser2-Pro3-Thr4-Ser5-Pro6-Ser7. Dynamic phosphorylation of Ser5 and Ser2 coordinates capping, splicing, and polyadenylation factor recruitment.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "MB-037",
    "question": "Rifampicin inhibits bacterial gene expression primarily by:",
    "options": [
      "Blocking RNA polymerase beta subunit elongation",
      "Inhibiting topoisomerase II strand passage",
      "Preventing aminoacyl-tRNA delivery to ribosomes",
      "Cleaving bacterial 16S ribosomal RNA"
    ],
    "correct": 0,
    "explanation": "Rifampicin binds specifically to a pocket of the bacterial RNA polymerase β subunit near the catalytic center, sterically blocking extension of the nascent RNA chain beyond 2-3 nucleotides.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "MB-038",
    "question": "Transcriptional enhancers in eukaryotes are characterized by their ability to:",
    "options": [
      "Act strictly downstream of termination sites",
      "Bind ribosomes to initiate translation",
      "Form covalent bonds with RNA polymerases",
      "Stimulate transcription over large distances"
    ],
    "correct": 3,
    "explanation": "Enhancers are cis-acting regulatory DNA sequences that can function across tens of kilobases, upstream or downstream of the transcription start site, and in either orientation by looping DNA to interact with promoters via transcription factors and Mediator.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "MB-039",
    "question": "The eukaryotic Mediator complex functions primarily as a:",
    "options": [
      "Histone methyltransferase silencing enzyme",
      "Molecular bridge between activators and Pol II",
      "Ribonucleoprotein splicing cofactor",
      "DNA helicase unwinding the replication fork"
    ],
    "correct": 1,
    "explanation": "Mediator is a massive multi-protein coactivator complex that physically bridges upstream transcriptional activator (and repressor) proteins to RNA Polymerase II and the general transcription machinery.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "MB-040",
    "question": "Which eukaryotic RNA polymerase transcribes the 5S ribosomal RNA and transfer RNAs (tRNAs)?",
    "options": [
      "RNA Polymerase IV",
      "RNA Polymerase I",
      "RNA Polymerase III",
      "RNA Polymerase II"
    ],
    "correct": 2,
    "explanation": "RNA Polymerase III specializes in transcribing small, non-coding RNAs including all tRNAs, 5S ribosomal RNA, and U6 spliceosomal snRNA.",
    "topic": "Transcription",
    "difficulty": "Easy"
  },
  {
    "id": "MB-041",
    "question": "The 5' cap of eukaryotic mRNA consists chemically of a:",
    "options": [
      "Unmethylated uridine monophosphate residue",
      "6-methyladenosine via 3'-to-5' phosphodiester bond",
      "7-methylguanosine via 5'-to-5' triphosphate bridge",
      "Polyadenylated ribonucleotide repeating tract"
    ],
    "correct": 2,
    "explanation": "The 5' cap is a 7-methylguanosine connected to the first transcribed nucleotide via a unique 5'-5' triphosphate linkage (m7Gppp), protecting mRNA from 5' exonucleolytic degradation and recruiting ribosome initiation complexes.",
    "topic": "RNA Processing",
    "difficulty": "Easy"
  },
  {
    "id": "MB-042",
    "question": "What invariant dinucleotides mark the 5' splice donor and 3' splice acceptor sites in major class (U2-type) introns?",
    "options": [
      "5' GU and 3' AG",
      "5' AU and 3' UA",
      "5' CA and 3' TG",
      "5' GC and 3' GC functional complex"
    ],
    "correct": 0,
    "explanation": "Almost all eukaryotic pre-mRNA introns follow the GU-AG consensus rule: an invariant GU dinucleotide at the 5' splice site and an invariant AG at the 3' splice site.",
    "topic": "RNA Processing",
    "difficulty": "Easy"
  },
  {
    "id": "MB-043",
    "question": "The branch point nucleophile in nuclear pre-mRNA splicing is the:",
    "options": [
      "2'-OH of the 5' guanosine cap structure",
      "3'-OH of the upstream exon terminus",
      "5'-phosphate of the downstream intron",
      "2'-OH of an invariant adenosine residue"
    ],
    "correct": 3,
    "explanation": "The 2'-OH group of the branch-point adenosine launches a nucleophilic attack on the phosphodiester bond at the 5' splice site, forming a 2'-5' phosphodiester bond and releasing the upstream exon with a free 3'-OH.",
    "topic": "RNA Processing",
    "difficulty": "Easy"
  },
  {
    "id": "MB-044",
    "question": "What branched intermediate structure is released during pre-mRNA splicing before exon ligation?",
    "options": [
      "Holliday intermediate",
      "Lariat intron structure",
      "Cloverleaf intermediate functional complex",
      "Cruciform loop"
    ],
    "correct": 1,
    "explanation": "The excised intron is released in the form of a 'lariat' (lasso-like) structure held by a unique 2'-5' phosphodiester bond between the branch point adenine and the 5' intron terminal G, which is subsequently linearized by debranching enzyme.",
    "topic": "RNA Processing",
    "difficulty": "Easy"
  },
  {
    "id": "MB-045",
    "question": "Which small nuclear ribonucleoprotein (snRNP) base-pairs with the 5' splice donor site at the start of spliceosome assembly?",
    "options": [
      "U2 snRNP",
      "U4 snRNP functional complex",
      "U5 snRNP",
      "U1 snRNP"
    ],
    "correct": 3,
    "explanation": "U1 snRNP recognizes and base-pairs with the complementary 5' splice site pre-mRNA consensus sequence, initiating assembly of the spliceosome Commitment (E) complex.",
    "topic": "RNA Processing",
    "difficulty": "Easy"
  },
  {
    "id": "MB-046",
    "question": "Which snRNPs form the catalytic core of the activated spliceosome after U1 and U4 dissociate?",
    "options": [
      "U3 and U4 only",
      "U2, U5, and U6 snRNPs",
      "U7 and U11 snRNPs",
      "U1 and U2 only"
    ],
    "correct": 1,
    "explanation": "Activation of the spliceosome involves unwinding of the U4/U6 duplex, ejection of U1 and U4, and formation of a catalytic ribozyme center coordinated by U2, U5, and U6 snRNAs.",
    "topic": "RNA Processing",
    "difficulty": "Easy"
  },
  {
    "id": "MB-047",
    "question": "Polyadenylation of eukaryotic pre-mRNA requires endonucleolytic cleavage downstream of which consensus polyadenylation signal?",
    "options": [
      "CCUCCC",
      "UAAUAA functional complex",
      "AAUAAA",
      "AUGGGG"
    ],
    "correct": 2,
    "explanation": "Cleavage and Polyadenylation Specificity Factor (CPSF) recognizes the conserved AAUAAA hexamer located 10-30 nucleotides upstream of the cleavage site, followed by endonucleolytic cleavage and poly-A addition by Poly(A) Polymerase (PAP).",
    "topic": "RNA Processing",
    "difficulty": "Easy"
  },
  {
    "id": "MB-048",
    "question": "What is the primary biological consequence of alternative splicing in eukaryotes?",
    "options": [
      "Increases proteomic diversity from a single gene",
      "Decreases transcriptional initiation efficiency",
      "Permanently mutates genomic DNA codons",
      "Prevents mature mRNA transport to cytoplasm"
    ],
    "correct": 0,
    "explanation": "By selectively including or excluding exons and splice sites, alternative splicing allows one pre-mRNA transcript to generate diverse protein isoforms with altered affinities, localizations, or activities (e.g. over 95% of human multi-exon genes undergo alternative splicing).",
    "topic": "RNA Processing",
    "difficulty": "Easy"
  },
  {
    "id": "MB-049",
    "question": "Apolipoprotein B mRNA editing in the human intestine involves:",
    "options": [
      "A-to-I deamination altering an amino acid",
      "C-to-U deamination generating a stop codon",
      "Polyadenylation of an internal exon",
      "Exon skipping mediated by microRNAs"
    ],
    "correct": 1,
    "explanation": "In human intestines, the APOBEC-1 deaminase converts a single cytidine at position 6666 to uridine (CAA -> UAA) in the ApoB mRNA, creating a premature stop codon that truncates the protein into ApoB-48.",
    "topic": "RNA Processing",
    "difficulty": "Easy"
  },
  {
    "id": "MB-050",
    "question": "ADAR (Adenosine Deaminase Acting on RNA) enzymes convert adenosine into inosine (A-to-I editing), which is interpreted by the translational ribosome as:",
    "options": [
      "Uridine (U)",
      "Cytidine (C) functional complex",
      "Guanosine (G)",
      "Thymidine (T)"
    ],
    "correct": 2,
    "explanation": "Inosine base-pairs preferentially with cytidine just as guanosine does; ribosomes and reverse transcriptases therefore read inosine as guanosine (G), potentially altering codons and protein sequence.",
    "topic": "RNA Processing",
    "difficulty": "Easy"
  },
  {
    "id": "MB-051",
    "question": "The Exon Junction Complex (EJC) deposited after splicing functions in:",
    "options": [
      "mRNA quality control and nonsense-mediated decay",
      "Histone acetylation and chromatin remodeling",
      "Initiating DNA replication at chromosomal origins",
      "Translating codons during ribosomal elongation"
    ],
    "correct": 0,
    "explanation": "The EJC serves as a molecular memory of splicing. As ribosomes translate the mRNA, they strip EJCs.",
    "topic": "RNA Processing",
    "difficulty": "Easy"
  },
  {
    "id": "MB-052",
    "question": "Group I and Group II self-splicing introns are unique because they:",
    "options": [
      "Splice exclusively inside the cytoplasm",
      "Require ATP hydrolysis by the spliceosome",
      "Transcribe their own reverse transcriptases",
      "Catalyze self-excision without protein snRNPs"
    ],
    "correct": 3,
    "explanation": "Group I and Group II introns fold into complex tertiary RNA ribozyme architectures that catalyze two-step transesterifications independently of spliceosomal snRNPs (Group I uses exogenous guanosine; Group II uses an internal branch-point adenine).",
    "topic": "RNA Processing",
    "difficulty": "Easy"
  },
  {
    "id": "MB-053",
    "question": "Which three codons function as universal stop (termination) codons in standard nuclear genetic codes?",
    "options": [
      "UAA, UAG, UGA",
      "AAA, UUU, CCC",
      "UAA, UGG, UGC functional complex",
      "AUG, GUG, UUG"
    ],
    "correct": 0,
    "explanation": "UAA (ochre), UAG (amber), and UGA (opal) do not encode amino acids in the standard genetic code; instead, they are recognized by protein release factors to terminate translation.",
    "topic": "Translation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-054",
    "question": "Which amino acid is designated as the universal start codon (AUG) in standard eukaryotic translation?",
    "options": [
      "N-formylmethionine (fMet)",
      "Alanine",
      "Leucine",
      "Methionine"
    ],
    "correct": 3,
    "explanation": "AUG encodes Methionine (Met) in eukaryotes. In bacteria, mitochondria, and chloroplasts, the initiator tRNA is charged with N-formylmethionine (fMet).",
    "topic": "Translation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-055",
    "question": "The high fidelity of aminoacyl-tRNA synthetases is maintained by a:",
    "options": [
      "Polymerase proofreading 3' exonuclease",
      "Double-sieve editing and hydrolytic mechanism",
      "Ribosomal 50S subunit scanning domain",
      "Methyltransferase chromatin surveillance"
    ],
    "correct": 1,
    "explanation": "Many aaRS enzymes utilize a double-sieve mechanism: the activation active site excludes amino acids larger than the authentic substrate, while a separate editing site hydrolyzes amino acids smaller than the correct substrate.",
    "topic": "Translation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-056",
    "question": "According to Crick's Wobble Hypothesis, non-canonical base pairing occurs primarily between:",
    "options": [
      "5' base of the codon and the 3' base of the anticodon functional complex",
      "CCA 3' terminus and the ribosome",
      "3' base of the codon and the 5' base of the anticodon",
      "Middle second position of codon and anticodon"
    ],
    "correct": 2,
    "explanation": "Wobble pairing allows conformational flexibility at the 3' position of the mRNA codon and the 5' (wobble) position of the tRNA anticodon, allowing a single tRNA (especially containing inosine) to recognize multiple synonymous codons.",
    "topic": "Translation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-057",
    "question": "What conserved sequence upstream of the start codon aligns bacterial mRNA onto the 30S ribosomal subunit by base-pairing with 16S rRNA?",
    "options": [
      "Pribnow box",
      "Kozak consensus sequence (ACCAUGG)",
      "Shine-Dalgarno sequence",
      "TATA box"
    ],
    "correct": 2,
    "explanation": "The Shine-Dalgarno sequence (consensus AGGAGGU) is located ~8 nt upstream of the AUG start codon in prokaryotes and base-pairs with the complementary anti-Shine-Dalgarno sequence at the 3' end of 16S rRNA.",
    "topic": "Translation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-058",
    "question": "In eukaryotic translation, the small ribosomal subunit locates the start codon by:",
    "options": [
      "Binding the 5' cap and scanning 5' to 3' for AUG",
      "Directly binding internal Shine-Dalgarno motifs",
      "Initiating randomly at any internal methionine",
      "Recognizing poly-A binding proteins at the 3' end"
    ],
    "correct": 0,
    "explanation": "Eukaryotic initiation involves cap-dependent scanning: the 43S pre-initiation complex binds the eIF4F cap-binding complex and scans 5'->3' along the 5' UTR until encountering an AUG codon embedded in a Kozak context (gccRccAUGG).",
    "topic": "Translation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-059",
    "question": "Which elongation factor delivers aminoacyl-tRNA to the ribosomal A site in a GTP-dependent manner in E. coli?",
    "options": [
      "EF-G",
      "IF-2 functional complex",
      "EF-Ts",
      "EF-Tu"
    ],
    "correct": 3,
    "explanation": "EF-Tu (Elongation Factor Thermo-unstable) binds aminoacyl-tRNA in its GTP-bound state and delivers it to the ribosomal A-site. Correct codon-anticodon pairing triggers GTP hydrolysis, releasing EF-Tu-GDP.",
    "topic": "Translation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-060",
    "question": "Peptidyl transferase activity during protein translation is catalyzed by:",
    "options": [
      "Ribosomal protein L2 in the large subunit",
      "23S/28S ribosomal RNA functioning as a ribozyme",
      "Elongation factor EF-Tu via GTP hydrolysis",
      "Release factor RF1 recognizing stop codons"
    ],
    "correct": 1,
    "explanation": "The ribosome is a ribozyme; peptidyl transferase activity resides entirely in the 23S rRNA of the 50S large subunit (28S in eukaryotes) within domain V. No ribosomal protein catalytic side chains are within 18 Å of the reaction center.",
    "topic": "Translation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-061",
    "question": "In bacterial protein translation, Elongation Factor G (EF-G) catalyzes:",
    "options": [
      "Peptide bond formation in the peptidyl center",
      "Aminoacyl-tRNA delivery to the A site",
      "Recognition of the AUG start codon",
      "GTP-dependent translocation of mRNA and tRNAs"
    ],
    "correct": 3,
    "explanation": "EF-G-GTP binds the ribosome and hydrolyzes GTP to drive translocation of the peptidyl-tRNA from the A-site to the P-site, deacylated tRNA from the P-site to the E-site, and movement of mRNA by precisely three nucleotides.",
    "topic": "Translation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-062",
    "question": "Puromycin antibiotic terminates translation prematurely because it structurally mimics:",
    "options": [
      "5' cap structure associated biological component",
      "3' tyrosyl-adenosine terminus of an aminoacyl-tRNA",
      "Stop codon molecular component functional complex in macromolecular assemblies",
      "Methionine associated biological component"
    ],
    "correct": 1,
    "explanation": "Puromycin is a structural analog of aminoacyl-tRNA (tyrosyl-tRNA). It enters the ribosomal A site, accepts the nascent polypeptide chain forming a peptidyl-puromycin adduct, and dissociates, causing premature termination.",
    "topic": "Translation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-063",
    "question": "Which release factors recognize stop codons in E. coli during translation termination?",
    "options": [
      "RF1 recognizes AUG; RF2 recognizes UAA",
      "ERF1 recognizes all codons",
      "RF1 recognizes UAA/UAG",
      "RF3 recognizes all three stop codons"
    ],
    "correct": 2,
    "explanation": "In bacteria, RF1 recognizes UAA and UAG; RF2 recognizes UAA and UGA. RF3 is a GTPase that stimulates dissociation of RF1/RF2 after peptide release.",
    "topic": "Translation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-064",
    "question": "What is the 21st genetically encoded amino acid, incorporated at specific UGA codons via a specialized insertion sequence (SECIS)?",
    "options": [
      "Selenocysteine",
      "Pyrrolysine",
      "Phosphoserine",
      "Hydroxyproline"
    ],
    "correct": 0,
    "explanation": "Selenocysteine (Sec, U) is inserted at specific UGA codons directed by a downstream SECIS (selenocysteine insertion sequence) hairpin element and specialized translation elongation factor SelB.",
    "topic": "Translation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-065",
    "question": "Streptomycin antibiotic inhibits bacterial protein synthesis by:",
    "options": [
      "Blocking peptidyl transferase on the 50S subunit",
      "Binding 30S subunit to cause codon misreading",
      "Inhibiting DNA gyrase supercoiling activity",
      "Preventing aminoacyl-tRNA synthetase charging"
    ],
    "correct": 1,
    "explanation": "Streptomycin (an aminoglycoside) binds the 16S rRNA within the 30S ribosomal subunit decoding region, locking it in a conformation that causes codon misreading and blocks the transition from initiation to elongation.",
    "topic": "Translation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-066",
    "question": "Chloramphenicol antibiotic blocks bacterial translation by:",
    "options": [
      "Preventing EF-Tu GTP hydrolysis and delivery",
      "Binding the decoding center of the 30S subunit",
      "Inhibiting peptidyl transferase on the 50S subunit",
      "Mimicking aminoacyl-tRNA to cause chain termination"
    ],
    "correct": 2,
    "explanation": "Chloramphenicol binds the peptidyl transferase center of the bacterial 50S ribosomal subunit, preventing peptide bond formation by blocking orientation of the aminoacyl moiety in the A site.",
    "topic": "Translation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-067",
    "question": "In the E. coli Lac operon, which molecule acts as the physiological inducer that binds the LacI repressor to relieve repression?",
    "options": [
      "Allolactose",
      "Glucose",
      "Lactose",
      "CAMP"
    ],
    "correct": 0,
    "explanation": "Β-galactosidase (encoded by lacZ) converts a small fraction of lactose into allolactose via transglycosylation. Allolactose binds the LacI repressor protein, inducing a conformational change that releases it from the operator.",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-068",
    "question": "Under what conditions is the E. coli lac operon expressed at maximal levels?",
    "options": [
      "Both glucose and lactose absent",
      "Glucose present and lactose absent",
      "Both glucose and lactose abundant",
      "Lactose present and glucose absent"
    ],
    "correct": 3,
    "explanation": "High transcription requires both inactivation of the repressor (lactose present -> allolactose) and positive activation by CAP-cAMP. When glucose is absent, adenylate cyclase is active, producing high cAMP to form the active CAP-cAMP activator complex.",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-069",
    "question": "Catabolite repression of the lac operon during glucose growth occurs because:",
    "options": [
      "Intracellular cAMP levels remain low",
      "LacI repressor synthesis is stimulated",
      "Glucose directly binds the lac operator",
      "Beta-galactosidase enzyme is degraded"
    ],
    "correct": 0,
    "explanation": "Glucose uptake through the phosphoenolpyruvate-dependent phosphotransferase system (PTS) leaves the unphosphorylated EIIA^Glc protein, which inhibits adenylate cyclase. Low cAMP prevents CAP from binding the lac promoter.",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-070",
    "question": "A lacI^(-d) mutation in E. coli produces a dominant-negative phenotype because:",
    "options": [
      "It overproduces wild-type repressor",
      "It mutates the lac promoter into a super-promoter",
      "It binds irreversibly to lactose",
      "LacI functions as a homotetramer"
    ],
    "correct": 3,
    "explanation": "The active LacI repressor is a homotetramer. A single mutant subunit with a damaged DNA-binding domain can poison the entire tetramer, preventing tetramers from binding the operator (dominant-negative).",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-071",
    "question": "In the E. coli tryptophan (trp) operon, tryptophan functions as a:",
    "options": [
      "Positive activator recruiting polymerase",
      "Corepressor activating the aporepressor",
      "Competitive inducer removing repressor",
      "Direct riboswitch cleavage metabolite"
    ],
    "correct": 1,
    "explanation": "TrpR is an aporepressor synthesized in an inactive conformation. Tryptophan acts as a corepressor; when intracellular Trp levels are high, Trp binds TrpR to form the active holorepressor that binds the trp operator.",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-072",
    "question": "Attenuation in the E. coli trp operon functions through:",
    "options": [
      "Antisense RNA degradation of trp mRNA",
      "Phosphorylation of RNA polymerase core enzyme",
      "Coupled transcription-translation of leader peptide",
      "CpG methylation at the trp promoter region"
    ],
    "correct": 2,
    "explanation": "The leader transcript contains two adjacent Trp codons. Under low Trp, the translating ribosome stalls at these codons, allowing regions 2 and 3 of the mRNA to form an anti-terminator hairpin.",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-073",
    "question": "In the E. coli arabinose operon, the AraC regulatory protein acts as:",
    "options": [
      "A protease that degrades RNA polymerase holoenzyme",
      "Strictly a negative repressor under all conditions",
      "Both a repressor and an activator depending on arabinose",
      "A kinase that phosphorylates catabolite activator protein"
    ],
    "correct": 2,
    "explanation": "In the absence of arabinose, AraC binds araO2 and araI1, creating a DNA repression loop. When arabinose binds AraC, its conformation alters so it binds araI1 and araI2 as an activator, recruiting RNA polymerase.",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-074",
    "question": "Histone Acetyltransferases (HATs) typically stimulate transcription by:",
    "options": [
      "Neutralizing lysine charges to relax chromatin",
      "Restoring positive charges to condense chromatin",
      "Adding methyl groups to condense chromatin",
      "Removing phosphate groups from serine tails"
    ],
    "correct": 0,
    "explanation": "HATs transfer acetyl groups from acetyl-CoA to the ε-amino group of basic lysine residues on core histone tails. Neutralizing positive charge weakens electrostatic interaction with negatively charged DNA, relaxing chromatin into an accessible state.",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-075",
    "question": "Histone Deacetylases (HDACs) generally result in:",
    "options": [
      "Telomere elongation during chromosomal replication",
      "Transcriptional activation via euchromatin opening",
      "Excision of introns during pre-mRNA splicing",
      "Transcriptional repression via chromatin compaction"
    ],
    "correct": 3,
    "explanation": "HDACs remove acetyl groups from lysine residues, restoring their positive charges and strengthening ionic interactions with the DNA backbone, causing chromatin compaction into inaccessible heterochromatin and transcriptional repression.",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-076",
    "question": "Which histone protein modification after synthesis is a classic hallmark of transcriptionally silent constitutive heterochromatin?",
    "options": [
      "Histone H3 Lysine 9 acetylation (H3K9ac)",
      "Histone H3 Lysine 9 trimethylation (H3K9me3)",
      "Histone H3 Lysine 4 trimethylation (H3K4me3)",
      "Histone H3 Lysine 27 acetylation (H3K27ac)"
    ],
    "correct": 1,
    "explanation": "H3K9me3 is catalyzed by SUV39H methyltransferases and serves as a high-affinity binding platform for Heterochromatin Protein 1 (HP1), promoting heterochromatin spread and gene silencing (unlike H3K4me3, which marks active promoters).",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-077",
    "question": "What is a riboswitch in bacterial gene regulation?",
    "options": [
      "Enzyme that methylates transfer RNA bases",
      "Ribosomal protein that phosphorylates factors",
      "Synthetic guide RNA for Cas9 endonucleases",
      "mRNA element that binds metabolites directly"
    ],
    "correct": 3,
    "explanation": "Riboswitches are structured mRNA domains consisting of a metabolite-sensing aptamer and an expression platform. Ligand binding directly triggers conformational changes that form terminator hairpins or sequester the Shine-Dalgarno sequence without regulatory proteins.",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-078",
    "question": "MicroRNAs (miRNAs) regulate eukaryotic gene expression primarily by:",
    "options": [
      "Directly cleaving genomic DNA promoter sequences",
      "Guiding RISC to target mRNAs for repression",
      "Accelerating pre-mRNA 5' capping and splicing",
      "Serving as initiation factors for translation"
    ],
    "correct": 1,
    "explanation": "Mature miRNAs are loaded into the RNA-Induced Silencing Complex (RISC) containing Argonaute (Ago). The seed sequence base-pairs with target mRNA 3' UTRs, causing translational repression, deadenylation, and mRNA decay.",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-079",
    "question": "In the lambda phage lysis-lysogeny genetic switch, high levels of which repressor protein maintain lysogeny by binding operator sites OL and OR?",
    "options": [
      "Cro protein",
      "CII activator",
      "CI repressor",
      "N anti-terminator"
    ],
    "correct": 2,
    "explanation": "The cI repressor binds operators OR1, OR2, and OR3. At OR1 and OR2, it blocks the PR promoter (preventing lytic gene expression including Cro) while stimulating its own expression from PRM, stably maintaining the lysogenic prophage state.",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-080",
    "question": "During the bacterial SOS response, activated RecA stimulates:",
    "options": [
      "Autocatalytic self-cleavage of LexA repressor",
      "Direct phosphorylation of RNA polymerase",
      "Degradation of the uvrABC repair complex",
      "Adenylation of the SOS promoter operators"
    ],
    "correct": 0,
    "explanation": "DNA damage generates single-stranded DNA, activating RecA into RecA*. RecA* acts as a coprotease that stimulates LexA repressor (and lambda cI) to undergo autocatalytic self-cleavage, releasing LexA from operators and inducing SOS genes.",
    "topic": "Gene Regulation",
    "difficulty": "Easy"
  },
  {
    "id": "MB-081",
    "question": "A base substitution that changes a purine to another purine (e.g., A to G) is termed a:",
    "options": [
      "Frameshift mutation",
      "Transition mutation",
      "Nonsense mutation",
      "Transversion mutation"
    ],
    "correct": 1,
    "explanation": "A transition mutation substitutes a purine for a purine (A <-> G) or a pyrimidine for a pyrimidine (C <-> T). Transversion substitutes a purine for a pyrimidine or vice versa.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "MB-082",
    "question": "What type of mutation results when a point mutation changes a codon specifying an amino acid into a premature translation termination codon?",
    "options": [
      "Missense mutation",
      "Silent mutation",
      "Nonsense mutation",
      "Neutral mutation"
    ],
    "correct": 2,
    "explanation": "A nonsense mutation converts a sense codon to a stop codon (UAA, UAG, UGA), leading to premature polypeptide truncation and often triggering Nonsense-Mediated Decay (NMD).",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "MB-083",
    "question": "Ultraviolet (UV) radiation damages DNA primarily by producing:",
    "options": [
      "Cyclobutane pyrimidine dimers between thymines",
      "Deamination of adenine to hypoxanthine",
      "Double-strand breaks via hydroxyl radicals",
      "Hydrolytic depurination of guanine bases"
    ],
    "correct": 0,
    "explanation": "UV light (254-260 nm) excites electrons in adjacent pyrimidines on the same strand, causing photochemical cycloaddition into cyclobutane pyrimidine dimers (CPDs, predominantly T-T) and 6-4 photoproducts that distort the helix.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "MB-084",
    "question": "Spontaneous deamination of cytosine in DNA converts it into which base, which is recognized and removed by uracil-DNA glycosylase?",
    "options": [
      "Hypoxanthine",
      "Xanthine",
      "Thymine",
      "Uracil"
    ],
    "correct": 3,
    "explanation": "Spontaneous hydrolytic deamination of cytosine generates uracil, which forms a mutagenic U-G mismatch. Uracil-DNA glycosylase (UDG) cleaves the glycosidic bond, initiating Base Excision Repair.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "MB-085",
    "question": "Base Excision Repair (BER) is initiated by which class of enzymes that cleaves the N-glycosidic bond of damaged bases to generate an AP site?",
    "options": [
      "DNA Glycosylases",
      "DNA Ligases",
      "Helicases",
      "AP Endonucleases"
    ],
    "correct": 0,
    "explanation": "BER begins when a lesion-specific DNA glycosylase flips out the damaged or non-canonical base and hydrolyzes its N-glycosidic bond, leaving an apurinic/apyrimidinic (AP or abasic) site.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "MB-086",
    "question": "Which repair pathway recognizes and excises bulky, helix-distorting DNA lesions such as UV-induced thymine dimers in humans?",
    "options": [
      "Base Excision Repair (BER)",
      "Photoreactivation alone functional complex",
      "Mismatch Repair (MMR)",
      "Nucleotide Excision Repair (NER)"
    ],
    "correct": 3,
    "explanation": "NER recognizes bulky lesions that distort the DNA duplex. Dual incisions are made flanking the lesion (removing an ~24-32 nucleotide oligomer in humans), followed by gap filling by DNA polymerase and ligation.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "MB-087",
    "question": "Inherited defects in human Nucleotide Excision Repair (NER) genes (e.g., XPA through XPG) cause which severe genetic disease characterized by extreme UV sensitivity and skin cancer?",
    "options": [
      "Lynch syndrome (HNPCC)",
      "Xeroderma Pigmentosum",
      "Huntington's disease",
      "Ataxia Telangiectasia"
    ],
    "correct": 1,
    "explanation": "Xeroderma Pigmentosum is caused by autosomal recessive mutations in NER genes (XPA-XPG). Patients cannot repair UV-induced pyrimidine dimers, resulting in extreme photosensitivity and a >1,000-fold increased risk of cutaneous skin cancer.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "MB-088",
    "question": "In E. coli mismatch repair (MMR), the parental template strand is recognized by:",
    "options": [
      "Single-stranded conformation of parental DNA",
      "Histone post-translational methylation marks",
      "Transient Dam methylation at GATC motifs",
      "Presence of ribonucleotide replication primers"
    ],
    "correct": 2,
    "explanation": "E. coli Dam methylase methylates adenines in GATC motifs.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "MB-089",
    "question": "Defects in human mismatch repair (MMR) genes cause which hereditary cancer?",
    "options": [
      "Bloom syndrome (RecQ DNA helicase deficiency disorder)",
      "Xeroderma pigmentosum (nucleotide excision repair defect)",
      "Lynch syndrome (hereditary nonpolyposis colorectal cancer)",
      "Fanconi anemia (interstrand crosslink repair defect)"
    ],
    "correct": 2,
    "explanation": "Defective MMR allows replication slippage errors at repetitive simple sequence repeats to go uncorrected, causing microsatellite instability (MSI) and predisposing to colorectal and endometrial cancers in Lynch syndrome.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "MB-090",
    "question": "Which DNA double-strand break repair pathway is error-prone, operates throughout all cell cycle phases, and directly religates blunt or micro-homology ends without an intact sister chromatid?",
    "options": [
      "Non-Homologous End Joining (NHEJ)",
      "Base Excision Repair (BER)",
      "Nucleotide Excision Repair (NER)",
      "Homologous Recombination (HR) functional complex"
    ],
    "correct": 0,
    "explanation": "NHEJ uses the Ku70/80 heterodimer and DNA-PKcs to capture broken DNA ends, followed by minimal processing by Artemis and ligation by DNA Ligase IV/XRCC4. It does not require a template and frequently introduces small insertions or deletions (indels).",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "MB-091",
    "question": "Homologous recombination (HR) repair of double-strand breaks occurs primarily in:",
    "options": [
      "M phase during mitotic chromosome condensation",
      "G0 quiescent phase in non-dividing tissue cells",
      "G1 phase prior to chromosomal replication initiation",
      "Late S and G2 phases with sister chromatid templates"
    ],
    "correct": 3,
    "explanation": "HR requires an undamaged homologous sister chromatid as a physical repair template; it operates exclusively in late S and G2 phases when sister chromatids are closely paired, mediated by BRCA1, BRCA2, and RAD51.",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "MB-092",
    "question": "During homologous recombination in E. coli, which protein forms a helical nucleoprotein filament on single-stranded DNA and catalyzes strand invasion and D-loop formation?",
    "options": [
      "RuvC",
      "RecA",
      "RecBCD",
      "RuvA"
    ],
    "correct": 1,
    "explanation": "RecA binds single-stranded 3' DNA overhangs to form a right-handed presynaptic filament, searches for homology within duplex DNA, and catalyzes strand invasion to generate a displacement loop (D-loop).",
    "topic": "DNA Repair",
    "difficulty": "Easy"
  },
  {
    "id": "MB-093",
    "question": "Dideoxynucleoside triphosphates (ddNTPs) terminate Sanger sequencing reactions because they lack:",
    "options": [
      "A 2'-hydroxyl group found in normal RNA",
      "A 5'-triphosphate group required for energy",
      "A purine or pyrimidine nitrogenous base",
      "A 3'-hydroxyl group on the deoxyribose ring"
    ],
    "correct": 3,
    "explanation": "DdNTPs lack both the 2' and 3' hydroxyl groups (having 2',3'-dideoxyribose). When incorporated by DNA polymerase, no 3'-OH is available to attack incoming dNTPs, terminating the growing polynucleotide chain immediately.",
    "topic": "Molecular Techniques",
    "difficulty": "Easy"
  },
  {
    "id": "MB-094",
    "question": "Type II restriction endonucleases are standard cloning tools because they:",
    "options": [
      "Require ATP hydrolysis for DNA strand cleavage",
      "Cleave at specific palindromic recognition sequences",
      "Cleave randomly hundreds of base pairs from sites",
      "Degrade only single-stranded circular plasmids"
    ],
    "correct": 1,
    "explanation": "Type II restriction enzymes (e.g. EcoRI, BamHI, HindIII) recognize specific palindromic sequences (typically 4-8 bp) and cleave phosphodiester bonds at defined positions within or immediately adjacent to the site without ATP, generating sticky or blunt ends.",
    "topic": "Molecular Techniques",
    "difficulty": "Easy"
  },
  {
    "id": "MB-095",
    "question": "In blue-white colony screening, recombinant bacterial colonies appear white because:",
    "options": [
      "The cloning vector lacks an ampicillin resistance gene",
      "The host bacterium has undergone a lethal mutation",
      "Insert DNA disrupts the lacZ' beta-galactosidase gene",
      "Beta-galactosidase enzyme is hyper-expressed"
    ],
    "correct": 2,
    "explanation": "Cloning vectors carry the lacZ' gene encoding the α-peptide of β-galactosidase. Insertion of foreign DNA into the MCS disrupts lacZ', abolishing α-complementation.",
    "topic": "Molecular Techniques",
    "difficulty": "Easy"
  },
  {
    "id": "MB-096",
    "question": "Which blotting technique transfers electrophoretically separated RNA molecules from an agarose gel to a nylon membrane for hybridization probing?",
    "options": [
      "Northern Blot",
      "Western Blot",
      "Southern Blot",
      "Eastern Blot functional complex"
    ],
    "correct": 0,
    "explanation": "Northern blotting separates RNA molecules to evaluate gene transcript size and expression abundance. Southern blot analyzes DNA; Western blot detects proteins with antibodies.",
    "topic": "Molecular Techniques",
    "difficulty": "Easy"
  },
  {
    "id": "MB-097",
    "question": "The Electrophoretic Mobility Shift Assay (EMSA) is used to analyze:",
    "options": [
      "Plasmid supercoiling density variations",
      "Protein-nucleic acid binding interactions",
      "DNA melting temperatures and kinetics",
      "Protein molecular weights under SDS-PAGE"
    ],
    "correct": 1,
    "explanation": "EMSA relies on the principle that protein-DNA complexes migrate through a non-denaturing polyacrylamide gel more slowly than free unbound DNA fragments, resulting in a retarded or 'shifted' band.",
    "topic": "Molecular Techniques",
    "difficulty": "Easy"
  },
  {
    "id": "MB-098",
    "question": "Chromatin Immunoprecipitation sequencing (ChIP-Seq) is used to identify:",
    "options": [
      "Ribosome footprint densities along open reading frames",
      "Total cytoplasmic messenger RNA expression levels",
      "Genome-wide binding sites of transcription factors",
      "Origin locations of bacterial circular replication"
    ],
    "correct": 2,
    "explanation": "ChIP-Seq crosslinks DNA-protein complexes in vivo with formaldehyde, shears chromatin, immunoprecipitates target proteins using specific antibodies, reverses crosslinks, and sequences the co-precipitated DNA to map binding loci across the genome.",
    "topic": "Molecular Techniques",
    "difficulty": "Easy"
  },
  {
    "id": "MB-099",
    "question": "In the CRISPR-Cas9 genome editing system, Cas9 nuclease is guided to target DNA by:",
    "options": [
      "Single-guide RNA (sgRNA) complementary pairing",
      "Zinc-finger DNA-binding protein domains",
      "Transcription activator-like effector repeats",
      "Type II restriction endonuclease sequences"
    ],
    "correct": 0,
    "explanation": "The sgRNA (a chimeric fusion of crRNA and tracrRNA) contains a 20-nt guide sequence that base-pairs with the complementary genomic DNA target adjacent to a Protospacer Adjacent Motif (PAM, 5'-NGG-3'), activating Cas9 HNH and RuvC nuclease domains to induce a double-strand break.",
    "topic": "Molecular Techniques",
    "difficulty": "Easy"
  },
  {
    "id": "MB-100",
    "question": "Reverse Transcriptase-Quantitative PCR (RT-qPCR) measures gene expression by:",
    "options": [
      "Measuring enzymatic cleavage of ribosomal subunits",
      "Labeling RNA with radioactive phosphorus for autoradiography",
      "Sequencing total RNA directly without cDNA synthesis",
      "Synthesizing cDNA and monitoring fluorescent amplification"
    ],
    "correct": 3,
    "explanation": "RT-qPCR synthesizes complementary DNA (cDNA) from RNA templates using reverse transcriptase, then uses intercalating dyes (SYBR Green) or TaqMan probes to monitor fluorescence cycle-by-cycle in real time, calculating quantification cycles (Cq) during the exponential phase for accurate quantification.",
    "topic": "Molecular Techniques",
    "difficulty": "Easy"
  }
]
};
