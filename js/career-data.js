/**
 * ==============================================================================
 * BioBuddy - Career & Opportunities Hub Master Dataset
 * File: js/career-data.js
 * 
 * Comprehensive, verified, and evidence-based curriculum and directory for:
 * 1. Career Guidance After MSc (Industrial Jobs, PhD India, PhD Abroad)
 * 2. Industrial Interview Preparation (HR, Technical, Situational, Mock Simulator)
 * 3. Genuine Internship & Project Finder Directory (Bangalore, Delhi NCR, Hyderabad, Pune, Chennai, Goa, All India)
 * ==============================================================================
 */

(function () {
  'use strict';

  const CAREER_DATA = {
    // --------------------------------------------------------------------------
    // 1. INDUSTRIAL ROLES (14 Realistic, Detailed Career Profiles)
    // --------------------------------------------------------------------------
    industryRoles: [
      {
        id: 'qc_analyst',
        title: 'Quality Control (QC) Analyst / Chemist',
        sector: 'Pharmaceuticals & Biologics Manufacturing',
        experienceLevel: 'Entry-Level / Fresher Eligible',
        eligibility: 'MSc Biotechnology, Biochemistry, Microbiology, or Chemistry. BSc graduates may enter as Trainee Analysts.',
        overview: 'Performs routine physicochemical and microbiological testing of raw materials, in-process samples, and finished pharmaceutical/biotech products to ensure compliance with pharmacopoeial standards (IP, BP, USP) and company specifications.',
        dailyTasks: [
          'Perform physical and chemical testing including pH, assay, dissolution, disintegration, and Karl Fischer water titration.',
          'Execute instrumental analysis using HPLC, UV-Vis Spectrophotometer, and FTIR following approved SOPs.',
          'Conduct microbial limit testing (MLT), sterility checks, and bacterial endotoxin testing (LAL test) for injectable biologics.',
          'Maintain contemporaneous calibration and analytical logbooks in strict accordance with Good Laboratory Practice (GLP).',
          'Document Out of Specification (OOS) and Out of Trend (OOT) observations and report to the QC Section Head.'
        ],
        essentialSkills: [
          'High Performance Liquid Chromatography (HPLC) & UV-Vis Spectrophotometry operation',
          'Analytical balance handling, micropipetting precision, and volumetric solution preparation',
          'Understanding of Pharmacopoeial monographs (USP, Ph. Eur., IP)',
          'Knowledge of Good Laboratory Practice (GLP) and Data Integrity (ALCOA+)'
        ],
        usefulCertifications: [
          'Certified training in HPLC Method Operation & Troubleshooting',
          'Certificate in GLP & cGMP Quality Compliance',
          'NABL ISO/IEC 17025 standard awareness training'
        ],
        searchKeywords: [
          'Trainee QC Chemist', 'QC Executive Fresher', 'Junior Quality Control Analyst', 'Biotech QC Trainee'
        ],
        recruitmentProcess: [
          'Written Test: Analytical calculations (normality, molarity, ppm, dilutions), basic chromatography principles, and GLP fundamentals.',
          'Technical Interview: Questions on Beer-Lambert law, HPLC column chemistry (C18 reverse phase), mobile phase buffering, pH meter calibration, and error documentation.',
          'HR Interview: Shift flexibility (rotational day/night shifts), attention to detail, and willingness to work in regulated manufacturing hubs.'
        ],
        salaryRangeIndia: '₹2.4 LPA – ₹3.8 LPA (Starting fresher range across major Indian pharma hubs like Hyderabad, Ahmedabad, Bangalore, and Baddi; varies with company tier).'
      },
      {
        id: 'qa_associate',
        title: 'Quality Assurance (QA) Associate / Executive',
        sector: 'Pharmaceuticals & Biomanufacturing',
        experienceLevel: 'Entry-Level Trainee or 1 Year Experience',
        eligibility: 'MSc Biotechnology, Biochemistry, or Pharmacy. MSc freshers are hired as Graduate QA Trainees.',
        overview: 'Oversees documentation, manufacturing batch compliance, and system quality. Rather than bench testing, QA focuses on regulatory compliance, review of Batch Manufacturing Records (BMR), deviation management, and ensuring GMP adherence across production lines.',
        dailyTasks: [
          'Review executed Batch Manufacturing Records (BMR) and Batch Packaging Records (BPR) prior to commercial batch release.',
          'Monitor in-process manufacturing checkpoints in cleanrooms and formulation suites.',
          'Draft, revise, and archive Standard Operating Procedures (SOPs) and site validation protocols.',
          'Log and investigate manufacturing deviations, incident reports, and Customer Complaints.',
          'Coordinate Corrective and Preventive Actions (CAPA) and change control proposals.'
        ],
        essentialSkills: [
          'Deep understanding of Current Good Manufacturing Practice (cGMP, Schedule M, USFDA 21 CFR Part 211)',
          'Strong documentation audit skills and analytical reading of Batch Records',
          'Root Cause Analysis (RCA) methodologies (Fishbone diagram, 5-Whys)',
          'Cleanroom hygiene protocols and air classification knowledge (ISO 5/Class A to ISO 8/Class D)'
        ],
        usefulCertifications: [
          'ISO 9001:2015 Quality Management Systems Foundation',
          'Certified cGMP Professional (CCGMP)',
          'Six Sigma Yellow Belt / Green Belt'
        ],
        searchKeywords: [
          'QA Trainee', 'Junior QA Officer', 'Quality Assurance Executive Fresher', 'Documentation QA Associate'
        ],
        recruitmentProcess: [
          'Written Assessment: GMP principles, difference between QA and QC, ALCOA+ data integrity rules.',
          'Technical Round: Scenarios on handling unauthorized corrections on a batch record, difference between deviation and change control, and CAPA formulation.',
          'HR Round: Communication skills, process mindset, adherence to ethics, and compliance mindset.'
        ],
        salaryRangeIndia: '₹2.5 LPA – ₹4.0 LPA (Starting package for freshers; rapid growth potential after 2–3 years of audit experience).'
      },
      {
        id: 'bioprocess_production',
        title: 'Bioprocess / Fermentation Production Chemist',
        sector: 'Biopharmaceuticals, Industrial Enzymes & Brewing',
        experienceLevel: 'Entry-Level / Fresher Eligible',
        eligibility: 'MSc Biotechnology, Bioprocess Engineering, or Industrial Microbiology.',
        overview: 'Operates pilot-scale and commercial industrial bioreactors and fermenters. Responsible for media preparation, seed train propagation, batch sterilization, online parameter monitoring, and harvesting recombinant therapeutics, vaccines, or industrial enzymes.',
        dailyTasks: [
          'Prepare growth media, trace element supplements, and buffers according to master formulas.',
          'Sterilize bioreactors using Clean-in-Place (CIP) and Steam-in-Place (SIP) automated cycles.',
          'Inoculate and monitor microbial cultures (E. coli, Pichia pastoris) or mammalian CHO cell cultures.',
          'Monitor and adjust online parameters: dissolved oxygen (DO), pH, agitation speed, temperature, and nutrient feed rates.',
          'Operate continuous disc-stack centrifuges, microfiltration, and cell disruption homogenizers during cell harvest.'
        ],
        essentialSkills: [
          'Bioreactor operation (mechanics of impellers, spargers, baffles, aeration)',
          'Aseptic sampling technique and contamination diagnosis under pressure',
          'Mass transfer kinetics understanding (kLa, oxygen uptake rate)',
          'Scale-up calculations and stoichiometry of nutrient feeds'
        ],
        usefulCertifications: [
          'Hands-on industrial bioprocessing / fermenter pilot plant training',
          'Clean-in-Place / Steam-in-Place (CIP/SIP) validation module',
          'Industrial Safety & Biosafety training'
        ],
        searchKeywords: [
          'Production Executive Biotech', 'Fermentation Chemist', 'Upstream Processing Trainee', 'Bioprocess Executive'
        ],
        recruitmentProcess: [
          'Technical Round: Monod growth kinetics, stages of bacterial growth, batch vs fed-batch vs continuous fermentation, dissolved oxygen control methods, and foam control.',
          'Plant Tour / Scenario Round: Handling contamination alarms, power failure response, and aseptic transfer procedures.',
          'HR Round: Readiness for 24/7 rotating plant operations and teamwork under manufacturing schedules.'
        ],
        salaryRangeIndia: '₹2.6 LPA – ₹4.2 LPA (Often includes shift allowances and plant accommodation or transport in major industrial parks).'
      },
      {
        id: 'research_assistant_rnd',
        title: 'Research Assistant / Trainee Scientist (R&D / Biologics)',
        sector: 'Biotech R&D Labs, CROs & Biosimilar Developers',
        experienceLevel: 'Entry-Level / Fresher Eligible (Strong MSc Project Preferred)',
        eligibility: 'MSc Biotechnology, Molecular Biology, Biochemistry, or Genetics with hands-on bench dissertation.',
        overview: 'Supports senior scientists in discovery, molecular cloning, antibody engineering, assay development, and biosimilar characterization. Executes bench experiments, optimizes experimental protocols, and records scientific observations.',
        dailyTasks: [
          'Design primers, perform PCR amplification, restriction digestion, ligation, and transformation into competent host cells.',
          'Screen recombinant colonies via colony PCR, restriction mapping, and Sanger sequencing alignment.',
          'Express target proteins in bacterial or mammalian systems and optimize induction parameters (IPTG concentration, induction temperature).',
          'Perform SDS-PAGE, Western blotting, and ELISA assays to evaluate expression yield and binding affinity.',
          'Maintain laboratory electronic notebooks (ELN) and present experimental findings at weekly team meetings.'
        ],
        essentialSkills: [
          'Proficiency in recombinant DNA techniques (plasmid isolation, restriction cloning, transformation)',
          'Aseptic cell culture handling and cryopreservation',
          'Protein quantification (Bradford, BCA) and Western blotting optimization',
          'Experimental rigor and ability to troubleshoot failed reactions'
        ],
        usefulCertifications: [
          'Advanced Molecular Biology Techniques Workshop',
          'Bioinformatics Tools (SnapGene, BLAST, Primer3, PyMOL)',
          'Institutional Project Assistant certificate from CSIR/DBT lab'
        ],
        searchKeywords: [
          'Junior Research Associate', 'R&D Trainee Biotech', 'Project Assistant Molecular Biology', 'Discovery Scientist Fresher'
        ],
        recruitmentProcess: [
          'MSc Project Presentation: Candidate presents their 6-month dissertation methodology, experimental controls, problems faced, and interpretations.',
          'Technical Interview: Questions on cloning vectors, selection markers, Western blot transfer buffers, blocking agents, and enzyme kinetics.',
          'HR Round: Scientific curiosity, long-term research commitment, and adaptability to industry deadlines.'
        ],
        salaryRangeIndia: '₹2.8 LPA – ₹4.5 LPA (Higher in premier biologics companies like Biocon, Syngene, Dr. Reddy’s, or Reliance Life Sciences).'
      },
      {
        id: 'molecular_diagnostics',
        title: 'Molecular Diagnostics Analyst / Technologist',
        sector: 'Clinical Genomics & Hospital Diagnostic Labs',
        experienceLevel: 'Entry-Level / Fresher Eligible',
        eligibility: 'MSc Biotechnology, Genetics, Biochemistry, or Medical Microbiology.',
        overview: 'Conducts diagnostic genetic and infectious disease assays on patient clinical specimens (blood, tissue, swabs) using RT-qPCR, Sanger sequencing, and Next-Generation Sequencing (NGS) libraries under strict accreditation standards (NABL, CAP).',
        dailyTasks: [
          'Receive and catalog clinical specimens, ensuring patient barcode chain of custody.',
          'Perform automated and manual high-throughput DNA and RNA extraction.',
          'Set up real-time PCR (RT-qPCR) master mixes for infectious disease pathogen panels (viral loads, TB, oncogene mutations).',
          'Analyze amplification curves, threshold cycle (Ct) values, and internal quality controls (IQC).',
          'Prepare libraries for targeted Next-Generation Sequencing (NGS) panels following strict sample separation to avoid amplicon contamination.'
        ],
        essentialSkills: [
          'Quantitative Real-Time PCR (qPCR) assay setup and curve interpretation',
          'Clinical DNA/RNA extraction and Nanodrop/Qubit fluorometric quantification',
          'Aseptic unidirectional laboratory workflow (pre-PCR, template addition, post-PCR amplification rooms)',
          'NABL / CAP accreditation and biomedical waste disposal compliance'
        ],
        usefulCertifications: [
          'NABL ISO 15189 Medical Laboratories Quality Training',
          'Clinical Molecular Diagnostics Hands-On Course',
          'Good Clinical Laboratory Practice (GCLP)'
        ],
        searchKeywords: [
          'Molecular Diagnostics Executive', 'PCR Analyst', 'Genomics Laboratory Technologist', 'Clinical Diagnostic Analyst'
        ],
        recruitmentProcess: [
          'Technical Test: RT-PCR principles, fluorescent dyes (FAM, VIC, Cy5), Ct interpretation, and causes of false-positive results.',
          'Practical Assessment: Pipetting accuracy test (pipetting 5 µL across a 96-well plate without bubbles) and decontamination protocol scenarios.',
          'HR Interview: Commitment to patient confidentiality, shift readiness, and high diagnostic accuracy under emergency turnaround times.'
        ],
        salaryRangeIndia: '₹2.4 LPA – ₹3.8 LPA (Competitive salaries in specialized genomics diagnostics firms like MedGenome, Strand Life Sciences, Lal PathLabs, SRL).'
      },
      {
        id: 'clinical_research',
        title: 'Clinical Research Associate (CRA) / Coordinator (CRC)',
        sector: 'Clinical Research Organizations (CROs) & Hospitals',
        experienceLevel: 'Entry-Level / Fresher Eligible (CRC) to 1-2 Yrs (CRA)',
        eligibility: 'MSc Biotechnology, Pharmacology, Microbiology, or Life Sciences. Entry-level graduates typically start as Clinical Research Coordinators (CRC) or Clinical Data Coordinators (CDC).',
        overview: 'Coordinates clinical drug trials at hospital investigator sites or monitors clinical trial documentation for Contract Research Organizations (CROs). Ensures clinical trials adhere to trial protocols, ethics guidelines, and ICH-GCP regulatory standards.',
        dailyTasks: [
          'Assist site investigators in patient recruitment, informed consent documentation, and trial scheduling.',
          'Collect, transcribe, and verify trial data into electronic Case Report Forms (eCRF).',
          'Monitor serious adverse event (SAE) reporting timelines to ethics committees and regulatory authorities.',
          'Manage investigational medicinal product (IMP) accountability and temperature logging.',
          'Facilitate audits and monitoring visits conducted by pharmaceutical sponsors and regulatory auditors.'
        ],
        essentialSkills: [
          'In-depth knowledge of ICH-GCP (E6 R2) guidelines and Indian New Drugs and Clinical Trials Rules (NDCTR)',
          'Understanding of Clinical Trial Phases (Phase I to Phase IV)',
          'Familiarity with Electronic Data Capture (EDC) systems (e.g., Medidata Rave, Oracle Clinical)',
          'Medical terminology and communication with physician investigators'
        ],
        usefulCertifications: [
          'Post Graduate Diploma in Clinical Research (PGDCR)',
          'ICH-GCP Certification (NIDA / TransCelerate recognized)',
          'Clinical Data Management (CDM) Training'
        ],
        searchKeywords: [
          'Clinical Research Coordinator', 'Trainee CRC', 'Clinical Trial Assistant', 'Clinical Data Analyst Fresher'
        ],
        recruitmentProcess: [
          'Technical Interview: Questions on informed consent process, handling adverse events vs serious adverse events, phases of drug trials, and blind study designs (single vs double blind).',
          'Scenario Evaluation: Handling an audit discrepancy or non-compliant patient visit.',
          'HR Interview: Strong professional English communication, empathy, and organizational skills.'
        ],
        salaryRangeIndia: '₹2.5 LPA – ₹4.2 LPA (Rapid career progression to Senior CRA / Project Manager within 4–6 years with significant salary increments).'
      },
      {
        id: 'scientific_writing',
        title: 'Scientific / Medical Writer',
        sector: 'Pharmaceutical KPOs, CROs & Medical Communications',
        experienceLevel: 'Entry-Level / Fresher Eligible (Strong Writing Samples Required)',
        eligibility: 'MSc Biotechnology, Biochemistry, Pharmacology, or Life Sciences with exceptional English writing and literature review abilities.',
        overview: 'Authoring scientific, clinical, and regulatory documents for pharmaceutical companies and academic publications. Synthesizes complex clinical trial data into clear, compliant Clinical Study Reports (CSR), investigator brochures, review articles, and educational materials.',
        dailyTasks: [
          'Conduct structured PubMed/MEDLINE scientific literature searches and meta-analyses.',
          'Draft clinical trial summaries, regulatory submission documents, and patient narratives.',
          'Prepare scientific abstracts, posters, and peer-reviewed journal manuscripts in collaboration with medical doctors and statisticians.',
          'Review documents for accuracy against statistical analysis plans and raw data tables.',
          'Format documents according to journal guidelines or ICH regulatory templates (ICH E3 for CSRs).'
        ],
        essentialSkills: [
          'Exceptional scientific English writing and structured communication',
          'Ability to read and critically interpret biostatistics (p-values, hazard ratios, confidence intervals)',
          'Proficiency with reference managers (EndNote, Zotero) and Microsoft Word advanced styling',
          'Knowledge of ICMJE guidelines and publication ethics'
        ],
        usefulCertifications: [
          'Medical Writing Certification (AMWA / EMWA introductory modules)',
          'Biostatistics for Life Sciences course',
          'Good Publication Practice (GPP3) training'
        ],
        searchKeywords: [
          'Trainee Medical Writer', 'Junior Scientific Writer', 'Medical Communications Associate', 'Life Sciences Content Specialist'
        ],
        recruitmentProcess: [
          'Written Writing Assessment (Critical Elimination Round): Candidates are provided a sample clinical trial data table or 2 scientific papers and asked to write a 500-word structured executive summary within 2 hours.',
          'Technical Interview: Discussion on study designs (randomized controlled trials, cohort studies), statistical interpretation, and publication ethics.',
          'HR Interview: Time management, handling multi-author feedback revisions, and meeting strict editorial deadlines.'
        ],
        salaryRangeIndia: '₹3.2 LPA – ₹5.5 LPA (One of the higher starting pay bands for freshers among non-wet-lab biotech careers in firms like Novartis, Parexel, Indegene, Cactus Communications, Syneos Health).'
      },
      {
        id: 'bioinformatics_analyst',
        title: 'Bioinformatics Analyst / Computational Biologist',
        sector: 'Genomics Companies, Agri-Biotech & TechBio',
        experienceLevel: 'Entry-Level / Fresher Eligible (Requires Coding Proficiency)',
        eligibility: 'MSc Bioinformatics or MSc Biotechnology with demonstrated computational projects and scripting abilities.',
        overview: 'Analyzes high-throughput biological data including Next-Generation Sequencing (NGS) data, single-cell RNA-seq, and mass spectrometry proteomics. Develops data analysis pipelines and interprets biological variants for clinical or agricultural applications.',
        dailyTasks: [
          'Process raw FASTQ sequencing files through quality control checks (FastQC, Trimmomatic).',
          'Align reads against reference genomes using BWA, Bowtie2, or STAR.',
          'Perform variant calling (GATK pipeline) for Single Nucleotide Polymorphisms (SNPs) and Indels.',
          'Execute differential gene expression analysis using DESeq2 or edgeR in R.',
          'Interpret gene ontology (GO) and KEGG pathway enrichment networks for biological insights.'
        ],
        essentialSkills: [
          'Linux / Unix command-line proficiency and Bash shell scripting',
          'Programming in Python (Biopython, pandas, NumPy) and/or R (Bioconductor packages)',
          'Understanding of NGS workflows (WGS, WES, RNA-seq, ChIP-seq)',
          'Biological database querying (NCBI, Ensembl, UCSC Genome Browser, UniProt)'
        ],
        usefulCertifications: [
          'Bioinformatics Specialization (Coursera / edX / NPTEL)',
          'NGS Data Analysis Hands-On Certificate',
          'Cloud Computing for Genomics (AWS / Google Cloud basic credits)'
        ],
        searchKeywords: [
          'Junior Bioinformatician', 'Bioinformatics Trainee', 'Computational Biology Analyst', 'NGS Data Analyst'
        ],
        recruitmentProcess: [
          'Coding Challenge: Practical programming test (parsing a FASTA/FASTQ file in Python, calculating GC content, translating codons to peptides, or filtering a VCF file).',
          'Technical Interview: Alignment algorithms (Smith-Waterman, Needleman-Wunsch, Burrows-Wheeler Transform), statistical significance in RNA-seq, and biological interpretation.',
          'HR Interview: Interdisciplinary collaboration with wet-lab scientists and product managers.'
        ],
        salaryRangeIndia: '₹3.5 LPA – ₹6.0 LPA (Commanding higher initial compensation when computational skills are robust, in companies like MedGenome, Strand, Eurofins, Thermo Fisher, Syngene).'
      },
      {
        id: 'regulatory_affairs',
        title: 'Regulatory Affairs (RA) Executive',
        sector: 'Pharmaceuticals, Medical Devices & Biologics',
        experienceLevel: 'Entry-Level Trainee or 1-2 Yrs Experience',
        eligibility: 'MSc Biotechnology, Pharmacy, or Life Sciences.',
        overview: 'Acts as the bridge between pharmaceutical companies and government health authorities (CDSCO in India, USFDA in the USA, EMA in Europe). Prepares and submits dossiers ensuring that therapeutic products are developed, manufactured, and marketed in accordance with statutory regulations.',
        dailyTasks: [
          'Compile regulatory dossiers in Common Technical Document (CTD) and electronic CTD (eCTD) formats.',
          'Review product labeling, packaging inserts, and promotional claims against legal guidelines.',
          'Prepare response submissions for queries raised by regulatory health authorities.',
          'Monitor legislative updates and guidelines issued by CDSCO, USFDA, and WHO.',
          'Coordinate clinical trial approval applications and manufacturing license renewals.'
        ],
        essentialSkills: [
          'Thorough grasp of CTD Dossier modules (Module 1 Administrative, Module 2 Summaries, Module 3 Quality/CMC, Module 4 Non-clinical, Module 5 Clinical)',
          'Knowledge of Drug and Cosmetics Act (India) and global regulatory frameworks',
          'High precision in cross-referencing technical specifications',
          'Legal and regulatory text interpretation'
        ],
        usefulCertifications: [
          'Post Graduate Diploma in Regulatory Affairs (PGDRA)',
          'eCTD Submission Software Training',
          'CDSCO Medical Device & Drug Rules Certificate'
        ],
        searchKeywords: [
          'RA Trainee', 'Regulatory Affairs Executive Fresher', 'Dossier Compilation Associate', 'Regulatory Compliance Officer'
        ],
        recruitmentProcess: [
          'Technical Round: Structure of CTD format, difference between ANDA and NDA, Stability testing requirements (ICH Q1A guidelines), and role of pharmacovigilance.',
          'Document Review Test: Spotting inconsistencies between raw specification sheets and draft label leaflets.',
          'HR Round: Negotiation ability, meticulousness, and long-term career focus.'
        ],
        salaryRangeIndia: '₹2.8 LPA – ₹4.5 LPA (High demand career path with strong international transferability).'
      },
      {
        id: 'downstream_processing',
        title: 'Downstream Processing (DSP) Specialist',
        sector: 'Biopharmaceutical & Recombinant Protein Manufacturing',
        experienceLevel: 'Entry-Level / Fresher Eligible',
        eligibility: 'MSc Biotechnology, Biochemistry, or Biochemical Engineering.',
        overview: 'Focuses on the purification, isolation, and recovery of therapeutic proteins and monoclonal antibodies from complex harvest broth. Operates preparatory chromatography columns, ultrafiltration, and viral filtration systems under strict GMP conditions.',
        dailyTasks: [
          'Pack, qualify, and operate preparative chromatography columns (Protein A affinity, ion exchange, hydrophobic interaction).',
          'Execute Tangential Flow Filtration (TFF) and ultrafiltration/diafiltration (UF/DF) for protein concentration and buffer exchange.',
          'Perform viral clearance filtration (nanofiltration) and low-pH viral inactivation steps.',
          'Collect fractions and submit samples for purity and potency assays (HPLC-SEC, endotoxin).',
          'Sanitize, clean, and regenerate expensive chromatography resins following strict protocols.'
        ],
        essentialSkills: [
          'Principles of protein chromatography (AKTA system familiarity is a huge asset)',
          'Buffer preparation stoichiometry and pH/conductivity adjustments',
          'Understanding of protein stability, precipitation, and aggregation kinetics',
          'TFF flux rate and transmembrane pressure (TMP) monitoring'
        ],
        usefulCertifications: [
          'AKTA Chromatography & UNICORN Software Training',
          'Bioprocess Downstream Purification Workshop',
          'GMP Aseptic Processing Training'
        ],
        searchKeywords: [
          'DSP Trainee', 'Downstream Processing Executive', 'Purification Chemist', 'Biologics Purification Officer'
        ],
        recruitmentProcess: [
          'Technical Interview: How Protein A affinity works, resin regeneration, calculating recovery yield, difference between normal flow and tangential flow filtration, and causes of protein precipitation.',
          'Practical/Calculations Round: Buffer ionic strength calculations, dilution factors, and column bed volume calculations.',
          'HR Round: Precision, stamina for cleanroom manufacturing shifts, and team communication.'
        ],
        salaryRangeIndia: '₹2.6 LPA – ₹4.2 LPA (Highly valued specialized skill in biologics clusters in Bangalore, Hyderabad, and Pune).'
      },
      {
        id: 'microbiologist_industrial',
        title: 'Industrial & Quality Control Microbiologist',
        sector: 'Biopharmaceuticals, Food Biotech & Industrial Fermentation',
        experienceLevel: 'Entry-Level / Fresher Eligible',
        eligibility: 'MSc Microbiology, Applied Microbiology, Biotechnology, or Industrial Microbiology.',
        overview: 'Monitors microbial flora, conducts environmental monitoring of cleanrooms, performs sterility testing of injectable biological products, and tests water for injection (WFI) and bioburden to protect public health and maintain regulatory compliance.',
        dailyTasks: [
          'Perform environmental monitoring (viable settle plates, air samplers, surface contact plates, and non-viable particle counts) in Grade A/B/C/D cleanrooms.',
          'Execute sterility testing of biological batches using membrane filtration in laminar airflow hoods or isolators.',
          'Conduct Bacterial Endotoxin Testing (BET / LAL assay) using gel-clot or kinetic turbidimetric methods.',
          'Perform Microbial Limit Tests (MLT) to detect specified pathogens (E. coli, Salmonella, Pseudomonas, S. aureus).',
          'Maintain and subculture reference cultures (ATCC strains) according to standard microbiological protocols.'
        ],
        essentialSkills: [
          'Aseptic transfer technique and sterile workstation discipline',
          'Identification of gram-positive and gram-negative bacteria, molds, and yeasts',
          'Understanding of Pharmacopoeial microbiological test methods (USP <71>, <85>, <61>, <62>)',
          'Cleanroom hygiene protocols, gowning procedures, and disinfectants qualification'
        ],
        usefulCertifications: [
          'Certificate in Cleanroom Gowning & Environmental Monitoring',
          'Endotoxin & Sterility Assurance in Aseptic Processing (PDA / ISPE modules)',
          'Food Safety & HACCP / ISO 22000 Auditor Training'
        ],
        searchKeywords: [
          'Trainee Microbiologist', 'QC Microbiologist', 'Environmental Monitoring Analyst', 'Microbiology Executive'
        ],
        recruitmentProcess: [
          'Technical Round: Serial dilutions, autoclave sterilization validation (F0 value, biological indicators like Geobacillus stearothermophilus), Gram staining mechanisms, and LAL reaction biochemistry.',
          'Practical Assessment: Streak plate demonstration, pipetting precision, or colony counting.',
          'HR Round: Night shift rotation willingness, personal hygiene, and safety compliance mindset.'
        ],
        salaryRangeIndia: '₹2.2 LPA – ₹3.6 LPA (Starting fresher package in industrial pharma/biotech zones).'
      },
      {
        id: 'ai_ml_lifesciences',
        title: 'AI / ML Life Sciences Specialist & Computational Drug Discovery Associate',
        sector: 'Pharma R&D, TechBio & Computational Biology',
        experienceLevel: 'Fresher with strong programming portfolio or MSc with thesis project',
        eligibility: 'MSc Bioinformatics, Computational Biology, Biotechnology with Python/ML certification, or MTech Bioinformatics.',
        overview: 'Applies machine learning, deep learning, and molecular modeling to accelerate target identification, protein structure prediction, virtual screening of small molecules, and multi-omics data integration.',
        dailyTasks: [
          'Develop and run Python/PyTorch pipelines for genomics data processing, variant calling, and gene expression analysis.',
          'Perform molecular docking, molecular dynamics (MD) simulations (GROMACS, Amber), and structure-based drug design.',
          'Utilize AlphaFold / ESMFold models to predict protein conformations and protein-protein interactions.',
          'Curate and preprocess biological datasets from ChEMBL, PDB, UniProt, and TCGA for supervised/unsupervised ML training.',
          'Collaborate with wet-lab biologists to validate computational predictions and optimize screening assays.'
        ],
        essentialSkills: [
          'Python programming (NumPy, Pandas, Scikit-learn, Biopython, PyTorch/TensorFlow)',
          'Molecular docking tools (AutoDock Vina, Schrödinger Glide) and MD simulation',
          'Linux shell scripting, Git version control, and cloud computing (AWS/GCP/Google Colab)',
          'Basic understanding of molecular biology, biochemistry, and ligand-receptor interactions'
        ],
        usefulCertifications: [
          'Deep Learning for Life Sciences (Coursera / DeepLearning.AI)',
          'Structural Bioinformatics & Molecular Modeling Certification',
          'Bioinformatics Specialization (UC San Diego / Coursera)'
        ],
        searchKeywords: [
          'Junior AI Biologist', 'Bioinformatics Engineer', 'Computational Chemist Fresher', 'Cheminformatics Trainee'
        ],
        recruitmentProcess: [
          'Coding Test / Portfolio Review: Python coding test on biological sequences, Pandas data wrangling, or GitHub repo evaluation.',
          'Technical Interview: Scoring functions in docking, root-mean-square deviation (RMSD), overfitting prevention in biological ML, and AlphaFold principles.',
          'Managerial Interview: Translating biological questions into algorithmic solutions and cross-disciplinary communication.'
        ],
        salaryRangeIndia: '₹4.5 LPA – ₹8.5 LPA (Significantly higher entry remuneration in TechBio startups and major pharma computational divisions in Bangalore and Hyderabad).'
      },
      {
        id: 'technical_sales_fas',
        title: 'Field Application Specialist (FAS) & Technical Sales Executive',
        sector: 'Life Science Instrumentation & Reagent Distribution',
        experienceLevel: 'Fresher to 1 Year with strong communication and lab experience',
        eligibility: 'MSc Biotechnology, Biochemistry, Microbiology, or Molecular Biology.',
        overview: 'Acts as the scientific and technical bridge between instrument/reagent manufacturers (Thermo Fisher, Bio-Rad, Qiagen, Illumina, Eppendorf, BD Biosciences) and research/diagnostic laboratories. Delivers product demonstrations, troubleshoots customer assay issues, and guides equipment selection.',
        dailyTasks: [
          'Conduct on-site customer instrument installations and hands-on training for PCR, qPCR, flow cytometry, or NGS systems.',
          'Troubleshoot technical issues with customer protocols, reagent batches, and machine calibrations.',
          'Deliver scientific presentations and seminars at university departments and CRO research centers.',
          'Collaborate with sales account managers to configure technical quotes and respond to government lab tenders (GeM portal).',
          'Collect customer feedback on instrument performance and communicate feature requests to product development teams.'
        ],
        essentialSkills: [
          'Hands-on experimental mastery of key biotech techniques (qPCR, Western blot, ELISA, or flow cytometry)',
          'Exceptional verbal and written scientific communication in English and regional languages',
          'Problem-solving under pressure and empathetic customer handling',
          'Commercial awareness, negotiation fundamentals, and willingness to travel within assigned territory'
        ],
        usefulCertifications: [
          'Certified Hands-on Training in Flow Cytometry / qPCR / NGS',
          'Executive Certificate in Scientific Sales & Business Development',
          'Product Application Specialist Accreditations'
        ],
        searchKeywords: [
          'Field Application Specialist', 'Technical Sales Executive Biotech', 'Application Support Specialist', 'Product Specialist Life Sciences'
        ],
        recruitmentProcess: [
          'Presentation Round: 15-minute presentation explaining a complex technique (e.g. qPCR amplification curves or flow cytometry gating) to non-technical and technical audiences.',
          'Technical Troubleshooting Test: Diagnosing why a customer PCR gave non-specific bands or high background fluorescence.',
          'HR & Commercial Round: Energy, travel readiness (40-60% domestic travel), active listening, and relationship-building skills.'
        ],
        salaryRangeIndia: '₹3.5 LPA – ₹5.5 LPA + Performance Incentives / Travel Allowances (Lucrative career path with fast progression into Product Management).'
      },
      {
        id: 'patent_analyst_ip',
        title: 'Patent Analyst / Technology Transfer Associate (Life Sciences IP)',
        sector: 'Patent Law Firms, KPOs, Corporate IP Cells & Research Foundations',
        experienceLevel: 'Entry-Level / Fresher Eligible',
        eligibility: 'MSc Biotechnology, Biochemistry, Microbiology, or Genetics. Degree in Law (LLB) or Patent Agent certification is a major plus but not mandatory initially.',
        overview: 'Analyzes global patent databases (USPTO, EPO, WIPO, Indian Patent Office) to determine patentability of novel biotechnological inventions, evaluate Freedom to Operate (FTO), and prepare patent landscape reports for biotech innovators and pharma enterprises.',
        dailyTasks: [
          'Conduct prior-art searches for gene sequences, recombinant proteins, formulation patents, and diagnostic assays.',
          'Analyze patent claims and technical specifications against competitor filings.',
          'Prepare Freedom-to-Operate (FTO) reports and patent invalidity search studies.',
          'Draft patent applications and reply to First Examination Reports (FER) issued by patent offices.',
          'Track technology trends in emerging areas such as mRNA therapies, CRISPR patents, and biosimilar portfolios.'
        ],
        essentialSkills: [
          'Deep understanding of molecular biology and pharmaceutical formulation sciences',
          'Patent search database navigation (Google Patents, Espacenet, Lens.org, STN)',
          'Meticulous analytical reading and precision technical writing',
          'Understanding of Patent Law fundamentals (Section 3(d), 3(j) of Indian Patents Act regarding biological matter)'
        ],
        usefulCertifications: [
          'Indian Patent Agent Examination qualification (Govt of India - CGPDTM)',
          'WIPO Academy Distance Learning Courses (DL-101 General Course on IP)',
          'Diploma in Intellectual Property Rights & Patent Law'
        ],
        searchKeywords: [
          'Trainee Patent Analyst', 'Patent Research Associate Biotech', 'IPR Executive Life Sciences', 'Patent Drafter Fresher'
        ],
        recruitmentProcess: [
          'Written Prior-Art Test: Searching prior art for a hypothetical biotech invention and drafting a brief novelty evaluation.',
          'Technical & Legal Round: Interpretation of patent claims, patentability criteria (novelty, inventive step, industrial applicability), and patent barriers in biotechnology.',
          'HR Round: Long-term career commitment, analytical discipline, and attention to detail.'
        ],
        salaryRangeIndia: '₹3.0 LPA – ₹5.0 LPA (Stable corporate desk role with strong progression in Gurgaon, Noida, Bangalore, Hyderabad, and Pune).'
      }
    ],

    // --------------------------------------------------------------------------
    // 2. PHD IN INDIA (Examinations, Fellowships, Institutes, Selection)
    // --------------------------------------------------------------------------
    phdIndia: {
      overview: 'Pursuing a PhD in India is a funded research path where students earn a national competitive fellowship to conduct original doctoral research for 4 to 5.5 years at premier research institutes, IITs, or central universities.',
      stipendStructure: {
        jrfMonthly: '₹37,000 / month (Junior Research Fellow - Year 1 & 2)',
        srfMonthly: '₹42,000 / month (Senior Research Fellow - Year 3, 4 & 5 upon assessment)',
        hraAllowance: '8% to 27% of stipend (based on city classification: Tier 1 cities like Delhi/Bangalore receive 27% HRA = ₹9,990/mo)',
        contingency: '₹20,000 to ₹30,000 / year for research books, reagents, and conference travel'
      },
      keyExaminations: [
        {
          code: 'csir_net',
          name: 'Joint CSIR-UGC NET (Life Sciences)',
          conductingBody: 'National Testing Agency (NTA) on behalf of CSIR & UGC',
          frequency: 'Twice a year (June and December cycles)',
          eligibility: 'MSc in Life Sciences/Biotechnology with at least 55% marks (50% for SC/ST/PwD). Age limit: 28 years for JRF (relaxable by 5 years for SC/ST/PwD/women, 3 years for OBC). No age limit for Lectureship (LS/Assistant Professor).',
          examPattern: 'Computer Based Test (CBT): Part A (20 general aptitude questions, attempt 15 = 30 marks); Part B (50 subject fundamental MCQs, attempt 35 = 70 marks); Part C (75 advanced analytical/experimental questions, attempt 25 = 100 marks). Total: 200 marks, negative marking applied.',
          officialUrl: 'https://csirnet.nta.ac.in/',
          significance: 'The premier national benchmark. JRF rank opens doors to CSIR labs, IISc, IITs, and universities across India with guaranteed Central Government funding.'
        },
        {
          code: 'dbt_bet',
          name: 'DBT-BET (Biotechnology Eligibility Test / GAT-B)',
          conductingBody: 'National Testing Agency on behalf of Department of Biotechnology (DBT)',
          frequency: 'Once a year (typically April/May)',
          eligibility: 'MSc / MTech Biotechnology or allied areas with minimum 60% marks (55% for reserved categories). Age limit: 28 years (relaxations apply).',
          examPattern: 'Section A (General Aptitude & General Biotechnology, 50 questions, all compulsory); Section B (Specialized Biotechnology domains, 150 questions, choose any 50). Total: 100 questions = 300 marks.',
          officialUrl: 'https://dbt.nta.ac.in/',
          significance: 'Category-I qualifiers receive DBT-JRF fellowship to pursue PhD in any recognized university/institute in India. Category-II qualifiers are eligible for appointment in DBT-funded research projects.'
        },
        {
          code: 'gate_bt',
          name: 'GATE (Biotechnology - BT / Life Sciences - XL)',
          conductingBody: 'Administered jointly by IISc and 7 IITs',
          frequency: 'Once a year (February)',
          eligibility: 'Bachelor’s or Master’s degree in Biotechnology or allied sciences. No upper age limit.',
          examPattern: 'General Aptitude (15 marks) + Engineering Mathematics / Chemistry + Core Biotech/Life Science (85 marks). Total: 100 marks. Valid for 3 years.',
          officialUrl: 'https://gate2025.iitr.ac.in/',
          significance: 'Primary gateway for PhD admissions in IISc Bangalore, IITs, and CSIR laboratories under Institute Fellowship quota.'
        },
        {
          code: 'icmr_jrf',
          name: 'ICMR Junior Research Fellowship',
          conductingBody: 'Indian Council of Medical Research (ICMR) & PGI Chandigarh',
          frequency: 'Once a year (typically July)',
          eligibility: 'Postgraduate degree in Life Sciences / Biotechnology with minimum 55% marks. Age limit: 28 years.',
          examPattern: 'Section A (Scientific Knowledge, Aptitude, Statistics, 50 questions, compulsory); Section B (Life Sciences, 100 questions, attempt 75).',
          officialUrl: 'https://www.icmr.gov.in/',
          significance: 'Ideal for candidates focusing on biomedical biotechnology, infectious disease diagnostics, immunology, and oncology research.'
        },
        {
          code: 'jgeebils',
          name: 'JGEEBILS (Joint Graduate Entrance Examination for Biology & Interdisciplinary Life Sciences)',
          conductingBody: 'Tata Institute of Fundamental Research (TIFR)',
          frequency: 'Once a year (December)',
          eligibility: 'Graduates/Postgraduates in basic, applied, or agricultural sciences, medicine, or engineering.',
          examPattern: 'Tests basic understanding of biology, chemistry, physics, and mathematics rather than rote recall.',
          officialUrl: 'https://www.tifr.res.in/~academics/phd_programs.php',
          significance: 'Single entrance test score accepted by TIFR Mumbai, NCBS Bangalore, inStem Bangalore, IISERs, NBRC, ACTREC, and other premier research institutes.'
        }
      ],
      topInstitutes: [
        { name: 'Indian Institute of Science (IISc)', location: 'Bengaluru', specialty: 'Fundamental biochemistry, structural biology, microbiology, molecular biophysics' },
        { name: 'National Centre for Biological Sciences (NCBS / TIFR)', location: 'Bengaluru', specialty: 'Neurobiology, developmental genetics, single-molecule biophysics, ecology' },
        { name: 'CSIR - Centre for Cellular and Molecular Biology (CCMB)', location: 'Hyderabad', specialty: 'Cell biology, genomics, conservation genetics, infectious diseases' },
        { name: 'CSIR - Institute of Genomics and Integrative Biology (IGIB)', location: 'New Delhi', specialty: 'Human genomics, CRISPR-Cas diagnostics, rare genetic diseases' },
        { name: 'National Institute of Immunology (NII)', location: 'New Delhi', specialty: 'Immune signaling, vaccine development, structural biology, cancer immunology' },
        { name: 'Regional Centre for Biotechnology (RCB)', location: 'Faridabad (Delhi NCR)', specialty: 'Infectious diseases, structural biology, agricultural biotechnology' },
        { name: 'CSIR - National Chemical Laboratory (NCL)', location: 'Pune', specialty: 'Biochemical engineering, enzyme technology, industrial biocatalysis' },
        { name: 'Indian Institutes of Technology (IITs: Delhi, Bombay, Madras, Kharagpur, Roorkee)', location: 'Pan-India', specialty: 'Bioprocess engineering, bioinformatics, biomaterials, synthetic biology' }
      ],
      howToEvaluateSupervisor: [
        'Research Productivity: Inspect their PubMed and Google Scholar profile over the last 3–5 years. Are they publishing consistently as corresponding author in peer-reviewed journals?',
        'Student Career Trajectory: Check where their previous 3–5 PhD graduates are now. Did they transition to top postdocs, industry scientist roles, or faculty positions?',
        'Average Completion Duration: Inquire gently with current lab scholars whether students complete their thesis in 4.5–5.5 years or if the lab routinely stretches past 6+ years.',
        'Active Research Funding: Does the lab have active major grants (DBT, CSIR, ICMR, Wellcome Trust/DBT India Alliance)? Wet-lab research requires steady reagent budgets.',
        'Mentorship Culture: Is the Principal Investigator (PI) supportive and accessible, or micro-managing and absent? Speaking informally with existing lab members is critical.'
      ]
    },

    // --------------------------------------------------------------------------
    // 3. PHD ABROAD (Country-wise, Funding, Scholarships, Requirements)
    // --------------------------------------------------------------------------
    phdAbroad: {
      overview: 'Pursuing a doctorate internationally offers exposure to global scientific research ecosystems. Crucially, in life sciences, you should almost NEVER self-fund a PhD abroad: reputable institutions provide fully funded positions covering full tuition plus a living stipend.',
      countryProfiles: [
        {
          country: 'Germany & Continental Europe',
          system: 'Structured PhD Programs / Research Assistant (Wissenschaftlicher Mitarbeiter TV-L E13 scale)',
          duration: '3 to 4 years',
          fundingModel: 'Fully Funded Employment Contract: Doctoral candidates are employed on university or institute payroll, earning ~€1,600 to €2,200 per month net after taxes and healthcare. Zero tuition fees across public universities.',
          keyPrograms: [
            'International Max Planck Research Schools (IMPRS) — e.g., IMPRS Munich, Dresden, Göttingen',
            'Helmholtz Association Graduate Schools (DKFZ Heidelberg, HZI Braunschweig)',
            'EMBL International PhD Programme (Heidelberg)',
            'DAAD Research Grants / Government Fellowships'
          ],
          admissionRoute: 'Two parallel paths: (1) Apply directly to centralized graduate school openings (typically deadlines in Nov–Jan and April–May); (2) Email professors directly with a tailored research statement if you match their grant opening.',
          requirements: 'MSc degree required. IELTS/TOEFL required. No GRE needed. Strong Master’s thesis project and clear understanding of experimental design.'
        },
        {
          country: 'United States of America',
          system: 'Graduate School PhD Programs (Rotations in Year 1, direct PhD after BS or MS)',
          duration: '5 to 6 years',
          fundingModel: 'Fully Funded Institutional Fellowship / RA / TA: 100% tuition fee waiver plus monthly living stipend ($30,000 to $42,000 per year, depending on cost of living). Includes health insurance.',
          keyPrograms: [
            'Top Umbrella Biomedical Programs: BBS (Harvard), Tetrad (UCSF), BBS (Yale), Rockefeller, Scripps, Stanford Biosciences',
            'Major State Universities with top biotech funding: UW Madison, UC Berkeley, Purdue, UNC Chapel Hill, UT Austin'
          ],
          admissionRoute: 'Centralized application to University Graduate Admissions. Students spend Year 1 doing 3 lab rotations before choosing a permanent PI/supervisor.',
          requirements: 'Bachelor’s (4-yr) or Master’s degree. TOEFL (100+) or IELTS (7.5+). GRE General is now optional/eliminated at most top programs. Strong research experience, Statement of Purpose (SOP), and 3 strong Letters of Recommendation (LORs) are paramount.'
        },
        {
          country: 'United Kingdom',
          system: 'Doctoral Training Partnerships (DTP) & Institutional Studentships',
          duration: '3 to 4 years',
          fundingModel: 'Competitive International Studentships: UKRI/BBSRC/Wellcome Trust fund tuition + stipend (~£18,000 to £21,000/year tax-free). Note: International fee coverage is limited, so specifically verify "Open to International Students" status.',
          keyPrograms: [
            'Wellcome Trust 4-Year PhD Programmes',
            'BBSRC / MRC Doctoral Training Partnerships (Oxford, Cambridge, Imperial, UCL, Edinburgh, Manchester)',
            'Commonwealth PhD Scholarships (for citizens of Commonwealth developing nations including India)',
            'Gates Cambridge Scholarship'
          ],
          admissionRoute: 'Centralized application to DTP consortium or direct application to advertised studentships on FindAPhD.com.',
          requirements: 'Strong MSc or high-first-class BSc. IELTS (7.0+ overall with 6.5 in all bands). Tailored research proposal often required.'
        },
        {
          country: 'Canada',
          system: 'Departmental Graduate Programs (MSc-to-PhD transfer or direct PhD entry)',
          duration: '4 to 5 years',
          fundingModel: 'Guaranteed Minimum Funding Package: Combination of research assistantships (RA), teaching assistantships (TA), and scholarships (~$23,000 to $32,000 CAD per year).',
          keyPrograms: [
            'University of Toronto (Molecular Genetics / Biochemistry)',
            'University of British Columbia (UBC Microbiology & Immunology)',
            'McGill University (Biomedical Sciences)',
            'Vanier Canada Graduate Scholarships (prestigious national award)'
          ],
          admissionRoute: 'Many Canadian programs require securing agreement from a prospective supervisor before formal department application.',
          requirements: 'MSc degree preferred. Minimum GPA equivalent to 80%+. IELTS (7.0+) or TOEFL (95+). 3 LORs.'
        },
        {
          country: 'Australia',
          system: 'Supervised Research Doctorate',
          duration: '3 to 3.5 years',
          fundingModel: 'Research Training Program (RTP) International Stipend Scholarship: Covers full tuition fees, overseas student health cover (OSHC), and a tax-free stipend (~$32,000 to $36,000 AUD/year).',
          keyPrograms: [
            'Group of Eight (Go8) Universities: University of Melbourne, Australian National University (ANU), University of Queensland (UQ), Monash University, UNSW Sydney'
          ],
          admissionRoute: 'Must first approach an academic supervisor with a 2–3 page research proposal and secure an Expression of Interest (EOI). Then apply for admission and university-wide scholarship round.',
          requirements: 'Master’s degree with significant research thesis component (graded H1 / First Class). Evidence of research publications significantly increases RTP scholarship chances.'
        }
      ],
      applicationChecklistAbroad: [
        { item: 'Statement of Purpose (SOP)', desc: '2-page narrative explaining scientific background, specific research questions of interest, why this specific university/PI, and long-term career aspirations. Avoid childhood clichés; focus on methodology.' },
        { item: 'Academic Curriculum Vitae (CV)', desc: 'Concise 2-page CV detailing education, laboratory techniques mastered, MSc thesis title, conference presentations, publications, and referee details.' },
        { item: 'Three Academic Letters of Recommendation (LORs)', desc: 'Detailed reference letters from MSc dissertation supervisor and senior professors who can attest to your bench skills, critical thinking, and resilience.' },
        { item: 'English Language Proficiency Exam', desc: 'IELTS Academic (target 7.5 overall, no band < 6.5) or TOEFL iBT (target 100+). Prepare 2 months in advance.' },
        { item: 'Official Academic Transcripts', desc: 'Attested semester-wise marks cards and degree certificates with official grading conversion scale from your university registrar.' },
        { item: 'Financial Documentation & Visa Proof', desc: 'Official scholarship offer letter (fully covers visa maintenance requirements) or university financial guarantee form.' }
      ]
    },

    // --------------------------------------------------------------------------
    // 4. PATHWAY COMPARISON MATRIX (Industry vs PhD India vs PhD Abroad)
    // --------------------------------------------------------------------------
    comparisonMatrix: [
      {
        dimension: 'Minimum Eligibility',
        industry: 'BSc or MSc Biotechnology/Life Sciences. Freshers eligible for QC, QA, Production, Clinical Research.',
        phdIndia: 'MSc with ≥ 55% marks + National Fellowship qualification (CSIR-NET JRF, DBT-BET, GATE, ICMR).',
        phdAbroad: 'MSc (Europe, UK, Canada, Australia) or 4-yr BS/MSc (USA) + strong research dissertation + IELTS/TOEFL.'
      },
      {
        dimension: 'Preparation Time to Enter',
        industry: '1 to 4 months of resume building, technical revision, and interview targeting.',
        phdIndia: '6 to 12 months dedicated preparation for national JRF/GATE exams + interview rounds.',
        phdAbroad: '12 to 18 months planning: lab shortlisting, emailing PIs, IELTS/GRE tests, drafting SOPs, visa processing.'
      },
      {
        dimension: 'Financial Compensation',
        industry: 'Immediate earning: Starting ₹2.4 LPA – ₹4.5 LPA in India. Increases to ₹6–10 LPA after 4–5 years.',
        phdIndia: 'Monthly stipend: ₹37,000/mo (JRF) + HRA, increasing to ₹42,000/mo (SRF) + HRA. Completely tax-free.',
        phdAbroad: 'Fully funded: ~$2,500–$3,500/mo in US, €1,600–€2,200/mo net in Germany, $32,000 AUD/yr in Australia.'
      },
      {
        dimension: 'Financial & Opportunity Risk',
        industry: 'Low risk. Stable monthly salary, provident fund, corporate health insurance, immediate independence.',
        phdIndia: 'Moderate risk. Stipend provides independence, but project delays can extend timeline past 5 years.',
        phdAbroad: 'Moderate to High. Fully funded positions cover living costs, but relocation and visa hurdles apply.'
      },
      {
        dimension: 'Typical Daily Work Style',
        industry: 'Structured, deadline-oriented, shift-based, compliance-focused (GMP/GLP SOPs), collaborative team output.',
        phdIndia: 'Autonomous, self-driven wet-lab investigation, extensive reading, troubleshooting failed assays, thesis writing.',
        phdAbroad: 'High independence, advanced core instrumentation access, multidisciplinary seminar series, international lab culture.'
      },
      {
        dimension: 'Year 5 Career Position',
        industry: 'Senior Executive / Assistant Manager (QC/QA/RA/Production) with proven corporate operational track record.',
        phdIndia: 'Doctoral degree recipient. Eligible for Scientist-B/C roles, Postdoctoral fellowships, or Industry Senior Scientist.',
        phdAbroad: 'Doctoral degree recipient. Highly positioned for global industrial R&D roles (US/EU) or premier international postdocs.'
      },
      {
        dimension: 'Best Suited For',
        industry: 'Students needing immediate financial independence, preferring structured protocols and industrial corporate growth.',
        phdIndia: 'Students passionate about basic/applied biology research who want fully funded doctoral education in India.',
        phdAbroad: 'Students determined to pursue cutting-edge global science, comfortable relocating internationally for 4–6 years.'
      }
    ],

    // --------------------------------------------------------------------------
    // 5. PERSONALIZED GUIDANCE QUESTIONNAIRE (Decision Engine)
    // --------------------------------------------------------------------------
    questionnaireQuestions: [
      {
        id: 'q_degree',
        question: 'What is your current or highest academic qualification?',
        options: [
          { label: 'Enrolled in BSc Biotechnology / Life Sciences', score: { industry: 2, phdIndia: 1, phdAbroad: 1 } },
          { label: 'Final Year MSc Biotechnology / Allied Life Sciences', score: { industry: 2, phdIndia: 2, phdAbroad: 2 } },
          { label: 'Completed MSc Biotechnology / Life Sciences', score: { industry: 3, phdIndia: 2, phdAbroad: 2 } },
          { label: 'BTech Biotechnology (4-Year Engineering Degree)', score: { industry: 2, phdIndia: 2, phdAbroad: 3 } }
        ]
      },
      {
        id: 'q_financial',
        question: 'What is your primary financial situation and family requirement right now?',
        options: [
          { label: 'I urgently need a steady salary to support myself and my family (Low risk tolerance)', score: { industry: 4, phdIndia: 0, phdAbroad: 0 } },
          { label: 'I can manage with a competitive research fellowship stipend (₹37,000–₹45,000/mo)', score: { industry: 1, phdIndia: 3, phdAbroad: 2 } },
          { label: 'I am comfortable relocating abroad on a fully funded position with living stipend', score: { industry: 0, phdIndia: 1, phdAbroad: 4 } },
          { label: 'I want to gain 1–2 years of industry experience before deciding on higher studies', score: { industry: 4, phdIndia: 1, phdAbroad: 2 } }
        ]
      },
      {
        id: 'q_workstyle',
        question: 'Which daily work style appeals to you most?',
        options: [
          { label: 'Structured protocols, quality compliance, clear job responsibilities, and defined working hours', score: { industry: 4, phdIndia: 0, phdAbroad: 0 } },
          { label: 'Open-ended scientific curiosity, experimental troubleshooting, formulating hypotheses, and reading literature', score: { industry: 0, phdIndia: 3, phdAbroad: 4 } },
          { label: 'Computational data analysis, programming, genomics pipelines, and dry-lab work', score: { industry: 2, phdIndia: 2, phdAbroad: 3 } },
          { label: 'Scientific writing, documentation, regulatory policies, and medical communication', score: { industry: 3, phdIndia: 1, phdAbroad: 1 } }
        ]
      },
      {
        id: 'q_research_exp',
        question: 'How extensive is your practical research and wet-lab dissertation experience?',
        options: [
          { label: '6-month full-time wet-lab dissertation with hands-on cloning, PCR, or cell culture', score: { industry: 2, phdIndia: 3, phdAbroad: 4 } },
          { label: 'Standard college curriculum practicals with a review / dry-lab theoretical project', score: { industry: 3, phdIndia: 1, phdAbroad: 0 } },
          { label: 'Multiple internships at premier institutes (CSIR/IIT/IISc) or co-authored publication', score: { industry: 1, phdIndia: 4, phdAbroad: 4 } },
          { label: 'Primarily computational / bioinformatics dissertation project', score: { industry: 2, phdIndia: 2, phdAbroad: 3 } }
        ]
      },
      {
        id: 'q_exams',
        question: 'What is your current status regarding competitive national eligibility exams?',
        options: [
          { label: 'Already cleared or actively scoring well in CSIR-NET JRF / GATE / DBT-BET mock tests', score: { industry: 0, phdIndia: 4, phdAbroad: 1 } },
          { label: 'Interested in research, but prefer direct admissions or institutional fellowship tests', score: { industry: 1, phdIndia: 2, phdAbroad: 3 } },
          { label: 'Preparing for IELTS / TOEFL and prioritizing overseas applications', score: { industry: 0, phdIndia: 0, phdAbroad: 4 } },
          { label: 'I do NOT wish to write another competitive entrance exam; I want direct employment', score: { industry: 4, phdIndia: 0, phdAbroad: 0 } }
        ]
      }
    ],

    // --------------------------------------------------------------------------
    // 6. INDUSTRIAL INTERVIEW PREPARATION (HR, Technical, Scenarios, Mock Bank)
    // --------------------------------------------------------------------------
    interviewPrep: {
      hrQuestions: [
        {
          id: 'hr_self_intro',
          question: 'Give a professional self-introduction for an MSc Biotechnology fresher ("Tell me about yourself").',
          fresherAdvice: 'Do not recite your high school marks or family history. Structure your answer in 3 parts: (1) Academic foundation and specialization, (2) Hands-on MSc dissertation work and technical competencies, and (3) Why you are targeting this specific role.',
          sampleAnswer: '“Good morning/afternoon. My name is [Name], and I recently completed my Master’s in Biotechnology from [University] with an aggregate of [X]%. During my post-graduation, I developed a strong foundational grasp of molecular biology, microbial fermentation, and analytical biochemistry. For my 6-month Master’s dissertation, I worked on [Topic], where I independently performed recombinant DNA cloning, PCR amplification, agarose gel electrophoresis, and protein expression in E. coli BL21. Through this project, I gained meticulous laboratory habits, strict documentation discipline, and practical experience handling analytical instruments like UV-Vis spectrophotometers and centrifuges. I am passionate about applying my hands-on laboratory rigor to an industrial environment, which is why I am eager to start my career as a Trainee [QC/QA/Production Chemist] with [Company Name].”'
        },
        {
          id: 'hr_why_not_phd',
          question: 'Why do you want to join an industrial company instead of pursuing a PhD or academic research?',
          fresherAdvice: 'Interviewers ask this to ensure you will not quit within 3 months once CSIR-NET results are declared. Emphasize that your long-term vision is industrial biomanufacturing and commercial translation.',
          sampleAnswer: '“While I have immense respect for fundamental academic research, my personal career goal has always been industrial biotechnology and commercial therapeutic production. I find it deeply rewarding to work on products that directly impact patient health and market manufacturing standards. Working in an industrial cGMP setup allows me to master regulatory compliance, quality systems, and scalable operations, which are the skills I want to build my long-term career around. I am seeking a full-time professional commitment where I can grow within the organization.”'
        },
        {
          id: 'hr_strengths_weakness',
          question: 'What are your key technical strengths, and what is one area of development (weakness)?',
          fresherAdvice: 'Choose an authentic technical weakness that is not a fatal flaw for the role, and explain how you actively mitigate it.',
          sampleAnswer: '“My greatest strength is my rigorous attention to documentation and experimental reproducibility. During my MSc project, I maintained a detailed laboratory notebook with contemporaneous logs of buffer calculations and protocol revisions, which helped our team identify a critical annealing temperature deviation. An area I am actively working on is that I sometimes tend to spend too much time double-checking minor details when learning a new instrument. To address this, I have started timing my protocol execution against benchmark SOP checklists so that I balance rigorous accuracy with production efficiency.”'
        },
        {
          id: 'hr_no_internship',
          question: 'How do you answer honestly when you have no industrial internship experience?',
          fresherAdvice: 'Never invent fake company internships. Instead, position your MSc thesis project as genuine hands-on laboratory experience.',
          sampleAnswer: '“While my academic curriculum did not include a commercial factory internship, my 6-month full-time Master’s dissertation was conducted as an intensive experimental project. Over those six months, I worked 40+ hours a week in our departmental laboratory performing [PCR/HPLC/Microbial culture/Protein purification]. I was personally responsible for reagent inventory, buffer preparation, instrument calibration, and documenting raw data. I understand that industrial manufacturing requires strict adherence to cGMP and SOPs, and my academic training has built the pipetting precision, scientific troubleshooting, and documentation integrity needed to transition rapidly into your team.”'
        }
      ],

      technicalQuestions: [
        {
          id: 'tech_pcr',
          category: 'Molecular Biology',
          question: 'What are the three cardinal steps of a standard PCR cycle, and what are the essential reaction components?',
          answer: 'The three cardinal steps are: (1) Denaturation at 94°C–95°C (melts double-stranded DNA by breaking hydrogen bonds), (2) Primer Annealing at 55°C–65°C (~3°C–5°C below primer Tm, allowing forward and reverse oligonucleotides to hybridize), and (3) Extension/Elongation at 72°C (optimal temperature for Taq DNA polymerase to synthesize complementary strands 5\' to 3\'). Essential components: Template DNA, Forward & Reverse Primers, dNTPs mix (dATP, dCTP, dGTP, dTTP), thermostable Taq DNA polymerase, 10X reaction buffer containing Tris-HCl (pH 8.3), and MgCl2 (typically 1.5–2.5 mM, critical cofactor coordinating phosphate groups).'
        },
        {
          id: 'tech_qpcr',
          category: 'Molecular Biology',
          question: 'What is a Ct/Cq value in Real-Time qPCR, and how do SYBR Green and TaqMan probe chemistries differ?',
          answer: 'The Ct (Cycle threshold) or Cq (Quantification cycle) is the PCR cycle number at which the fluorescence signal crosses the statistically significant baseline threshold. Because amplification is exponential (2^n), lower Ct values correspond to higher starting target template concentrations (e.g., Ct of 18 indicates significantly higher viral load than Ct of 32). Chemistry difference: SYBR Green is an intercalating cyanine dye that binds non-specifically to ANY double-stranded DNA; it is cost-effective but requires melting curve analysis to verify absence of primer dimers. TaqMan uses a sequence-specific dual-labeled oligonucleotide probe with a 5\' reporter fluorophore and 3\' quencher; the 5\'->3\' exonuclease activity of Taq cleaves the probe during extension, providing superior specificity and multiplexing capability.'
        },
        {
          id: 'tech_sds_page',
          category: 'Biochemistry',
          question: 'Explain the principle of SDS-PAGE and the specific roles of SDS, beta-mercaptoethanol, stacking gel, and resolving gel.',
          answer: 'SDS-PAGE separates proteins strictly according to their molecular mass. Sodium Dodecyl Sulfate (SDS) is an anionic detergent that denatures tertiary structure and binds uniformly to polypeptides (~1.4 g SDS per g protein), conferring a constant negative charge-to-mass ratio so migration depends purely on molecular sieving. Beta-mercaptoethanol (or DTT) is a reducing agent that cleaves covalent disulfide bonds (-S-S- to -SH HS-). The Stacking Gel (typically 4% polyacrylamide, pH 6.8) uses a discontinuous voltage gradient between chloride ions (leading) and glycine zwitterions (trailing) to concentrate protein samples into an ultra-thin band before they enter the Resolving Gel (typically 8%–15% polyacrylamide, pH 8.8), where pore size sieves proteins by size toward the anode.'
        },
        {
          id: 'tech_autoclave',
          category: 'Microbiology & Sterilization',
          question: 'What are the standard operating parameters of an autoclave, and how is moist heat sterilization verified biologically?',
          answer: 'The benchmark autoclave cycle is 121°C (250°F) at 15 psi (1.05 kg/cm² or 103 kPa) steam pressure for 15 to 20 minutes (holding time). Pressurized saturated steam is far more lethal than dry heat because latent heat transfer rapidly denatures and coagulates microbial proteins and enzymes. Biological validation: Spore ampoules of Geobacillus stearothermophilus (ATCC 7953) are placed in the coolest/densest parts of the chamber. Following autoclaving, the vial is incubated at 55°C–60°C; absence of microbial growth (media remains purple, no pH shift to yellow) confirms validated sterilization cycle.'
        },
        {
          id: 'tech_alcoa',
          category: 'Quality Assurance & Regulatory',
          question: 'What is Data Integrity, and what does the ALCOA+ framework stand for in a cGMP environment?',
          answer: 'Data Integrity refers to the completeness, consistency, and accuracy of data throughout its lifecycle. In cGMP manufacturing, ALCOA+ is the gold standard framework: (A) Attributable: records identify who performed the action and date/time; (L) Legible: readable, permanent, with corrections made by single strike-through, reason, and initials (never white-out or overwriting); (C) Contemporaneous: recorded at the exact moment the activity was executed; (O) Original: the first recording or certified true copy; (A) Accurate: truthful, unedited raw values. The "+" adds: Complete (all data included, no omitted runs), Consistent (chronological sequence), Enduring (archived securely), and Available (readily retrievable for audits).'
        },
        {
          id: 'tech_elisa',
          category: 'Immunology',
          question: 'Describe the principle of a Sandwich ELISA and why it offers higher specificity than a Direct ELISA.',
          answer: 'Sandwich ELISA quantifies antigen in a sample using two antibodies specific to distinct, non-overlapping epitopes on the target molecule. (1) Capture antibody is immobilized onto microtiter well polystyrene surfaces. (2) Wells are blocked with bovine serum albumin (BSA) to eliminate non-specific binding. (3) Test sample containing antigen is added and captured. (4) Detection antibody labeled with an enzyme (e.g., Horseradish Peroxidase, HRP) binds to a second epitope on the antigen. (5) Chromogenic substrate (TMB) is added, producing a blue color that turns yellow upon stop solution (H2SO4) addition. Absorbance at 450 nm is measured. Specificity: It is significantly more specific because two distinct antibodies must independently recognize the antigen, virtually eliminating false-positive background signal.'
        },
        {
          id: 'tech_beer_lambert',
          category: 'Biochemistry & Analytical',
          question: 'State the Beer-Lambert law, define its mathematical terms, and list common causes for deviation from linearity.',
          answer: 'Beer-Lambert law states that absorbance is directly proportional to concentration and path length: A = ε * c * l, where A is absorbance (unitless, log10(I0/I)), ε is molar absorptivity (L·mol⁻¹·cm⁻¹), c is molar concentration (mol/L), and l is optical path length (typically 1 cm). Causes of deviation: (1) High solute concentrations (> 0.01 M) where electrostatic interactions between neighboring molecules perturb charge distribution; (2) Chemical equilibria shifts such as association, dissociation, or tautomerism (e.g., pH shifts changing protonation state); (3) Polychromatic radiation (stray light leaking through monochromator); (4) Particulate scattering / turbidity in the sample solution.'
        },
        {
          id: 'tech_growth_curve',
          category: 'Microbiology & Fermentation',
          question: 'Describe the four phases of a closed bacterial growth curve and explain diauxic growth.',
          answer: 'The four phases in batch culture are: (1) Lag phase (physiological adaptation, enzyme synthesis, no cell division); (2) Log / Exponential phase (constant maximum specific growth rate µmax, binary fission doubling according to Nt = N0 * 2^n); (3) Stationary phase (growth rate equals death rate due to nutrient depletion and toxic byproduct accumulation, secondary metabolites like antibiotics are synthesized); (4) Death / Decline phase (exponential decrease in viable cell count). Diauxic growth occurs when bacteria are grown on a mixture of two sugars (e.g., glucose and lactose); cells preferentially consume glucose first, then undergo a brief second lag phase as they synthesize lac operon enzymes, followed by a second log phase.'
        }
      ],

      situationalScenarios: [
        {
          id: 'sit_pipetting_error',
          scenario: 'During a documented release assay in the QC lab, you accidentally pipette 10 µL instead of 20 µL into one well, or drop a sample tube. What is your exact response?',
          correctApproach: 'Never conceal, discard, or falsify the sample. Immediately stop the test, notify the QC Section In-charge, record the incident in the laboratory incident logbook, initiate an incident deviation form, and document the root cause. Transparency and data integrity are non-negotiable in cGMP. The test may be repeated under an approved supervisor authorization.'
        },
        {
          id: 'sit_data_fabrication',
          scenario: 'You observe a colleague writing down balance weights or plate counts into an official logbook without actually weighing the sample or counting colonies (dry-labbing). What is your response?',
          correctApproach: 'Data fabrication violates cGMP and patient safety regulations. Do not confront aggressively. Remind the colleague firmly of the ALCOA+ data integrity policy. If the practice continues or affects commercial batch release, escalate confidentially to the Quality Assurance Lead or through the company whistleblower/ethics hotline. In pharma, unrecorded testing is far better than fabricated testing.'
        },
        {
          id: 'sit_oos_result',
          scenario: 'A batch sample yields an Out of Specification (OOS) purity result on the HPLC. What is the standard protocol?',
          correctApproach: 'Do not automatically re-inject or test until you get a passing result. Follow formal OOS SOP: (1) Preserve all solutions and instrument logs; (2) Check for laboratory error (correct column, valid mobile phase, proper instrument calibration, calculation errors); (3) If no lab error is identified, escalate to Phase II manufacturing investigation to examine raw materials and production process.'
        },
        {
          id: 'sit_contamination',
          scenario: 'You notice cloudy media and a pH drop in a mammalian CHO cell culture flask in an incubator shared with other colleagues. What do you do?',
          correctApproach: 'Immediately remove the contaminated flask from the incubator to prevent aerosol spore or mycoplasma spread to adjacent flasks. Inspect under an inverted microscope to identify bacterial/fungal contamination. Dispose of the flask via proper autoclaving / biohazard containment. Disinfect the incubator shelf with 70% isopropanol / validated sporicide, notify lab colleagues, and review aseptic technique during sterile cabinet operations.'
        }
      ],

      mockQuestions: [
        {
          id: 'mock_1',
          track: 'Quality Control (QC)',
          question: 'How do you calibrate a pH meter before starting analytical testing, and why are three buffer standards used?',
          keywords: ['calibration', 'buffers', 'slope', '4.01', '7.00', '10.01', 'temperature', 'nernst'],
          modelAnswer: 'A pH meter is calibrated using freshly prepared reference buffer standards (pH 7.00, pH 4.01, and pH 10.01). First, rinse the glass electrode with deionized water and blot dry with lint-free paper. Immerse in the neutral pH 7.00 zero-point buffer with temperature compensation set to 25°C. Once stabilized, calibrate the acid range (pH 4.01) and alkaline range (pH 10.01). A three-point calibration ensures the meter responds linearly across the entire pH scale according to the Nernst equation. The calibration slope must fall between 95% and 102% to be legally acceptable for QC analysis.'
        },
        {
          id: 'mock_2',
          track: 'Molecular Biology / R&D',
          question: 'You run an agarose gel for an 800 bp PCR amplicon and observe intense primer dimers and smeared non-specific bands. How do you troubleshoot the reaction?',
          keywords: ['annealing temperature', 'gradient', 'primer dimer', 'template concentration', 'mgcl2', 'hot-start', 'non-specific'],
          modelAnswer: 'To troubleshoot primer dimers and non-specific smearing: (1) Increase annealing temperature: Run a temperature gradient (+2°C to +5°C) to increase hybridization stringency. (2) Reduce primer concentration: High primer concentrations promote 3\'-end self-annealing primer dimers. (3) Titrate MgCl2: Excess magnesium stabilizes non-specific primer binding; lower MgCl2 from 2.5 mM to 1.5 mM. (4) Decrease template concentration: High DNA concentrations cause smearing. (5) Use Hot-Start Taq polymerase: Prevents room-temperature extension before cycling begins.'
        },
        {
          id: 'mock_3',
          track: 'Bioprocess / Fermentation',
          question: 'Why is Dissolved Oxygen (DO) critical during aerobic fermentation, and what engineering parameters can you adjust to increase oxygen transfer rate (OTR)?',
          keywords: ['dissolved oxygen', 'aeration', 'agitation', 'kla', 'sparger', 'rpm', 'vvm', 'enrichment', 'headspace'],
          modelAnswer: 'Dissolved Oxygen (DO) is critical because oxygen has low solubility in aqueous broth (~7–8 mg/L at 30°C), while rapidly dividing aerobic microbial biomass consumes oxygen at high rates. If DO drops below critical levels (~20%–30%), cells switch to anaerobic metabolism, producing unwanted organic acids and lowering recombinant protein yield. To increase OTR (Oxygen Transfer Rate = kLa * (C* - C)): (1) Increase agitation speed (RPM) to break air bubbles into micro-droplets and increase gas-liquid interfacial area; (2) Increase airflow rate (vvm); (3) Increase backpressure inside the fermenter vessel; (4) Enrich the inlet air stream with pure oxygen.'
        },
        {
          id: 'mock_4',
          track: 'Quality Assurance (QA)',
          question: 'Explain the difference between a Deviation, a Change Control, and a CAPA in pharmaceutical quality management.',
          keywords: ['deviation', 'unplanned', 'change control', 'planned', 'capa', 'root cause', 'preventive', 'corrective'],
          modelAnswer: 'A Deviation is an UNPLANNED departure from an approved procedure, specification, or established standard (e.g., autoclave temperature drops during a cycle). A Change Control is a PLANNED, documented proposal to modify equipment, utility, process, or SOP, requiring risk assessment and impact review prior to implementation. A CAPA (Corrective and Preventive Action) is an organized problem-solving framework: Corrective action eliminates the root cause of an existing non-conformity to prevent recurrence, while Preventive action anticipates potential failure modes to prevent occurrence.'
        },
        {
          id: 'mock_5',
          track: 'Diagnostics / Clinical Lab',
          question: 'What are the essential components of a unidirectional workflow in a molecular diagnostic PCR laboratory, and why is it mandatory?',
          keywords: ['unidirectional', 'pre-pcr', 'post-pcr', 'amplicon', 'contamination', 'reagent prep', 'template addition', 'negative pressure'],
          modelAnswer: 'A unidirectional workflow physically separates molecular testing into three distinct rooms with independent air handling: (1) Reagent Preparation Room (Clean room, positive pressure, zero DNA template allowed); (2) Sample Preparation / Extraction Room (Negative pressure, where patient DNA/RNA is extracted and added to PCR master mix); (3) Amplification and Analysis Room (Post-PCR room where thermal cyclers and gel/sequence analysis take place). It is mandatory because PCR produces trillions of DNA copies (amplicons); even nanoscale aerosol carryover from post-PCR into pre-PCR will cause devastating false-positive diagnostic reports for patients.'
        }
      ]
    },

    // --------------------------------------------------------------------------
    // 7. GENUINE INTERNSHIPS & OPPORTUNITIES DIRECTORY (Location Hierarchy)
    // --------------------------------------------------------------------------
    organizationDirectory: [
      // BENGALURU
      {
        id: 'org_biocon',
        name: 'Biocon & Biocon Biologics',
        type: 'Biopharmaceutical Company',
        city: 'Bengaluru',
        state: 'Karnataka',
        locationPriority: 1,
        areas: ['Biopharmaceuticals', 'Biosimilars', 'Fermentation', 'QC/QA', 'Regulatory Affairs'],
        officialWebsite: 'https://www.biocon.com/',
        careersUrl: 'https://www.biocon.com/careers/',
        status: 'official_careers_portal',
        statusLabel: 'Official Careers Portal — Check Current Openings',
        opportunityTitle: 'Biocon Academy Programs & Graduate Industrial Trainees',
        opportunityType: 'Industrial Training / Fresher Roles',
        eligibility: 'MSc Biotechnology, Biochemistry, Microbiology, or BTech Biotech',
        stipendInfo: 'Subsidized certificate training programs + placement assistance; entry-level trainee stipends for direct hires',
        description: 'India\'s pioneer biopharmaceutical company. Runs specialized applied learning initiatives (Biocon Academy with Keck Graduate Institute) and recruits fresh postgraduates into biologics production, analytical development, and quality control.',
        sourceVerifiedDate: '2026-03-15',
        applicationProcedure: 'Explore current job requisitions on the Biocon Careers portal. For academy training programs, apply via bioconacademy.com.'
      },
      {
        id: 'org_syngene',
        name: 'Syngene International',
        type: 'Contract Research & Manufacturing (CRO/CRMO)',
        city: 'Bengaluru',
        state: 'Karnataka',
        locationPriority: 1,
        areas: ['Discovery Chemistry', 'Biologics Discovery', 'Bioinformatics', 'QC/QA', 'Cell Culture'],
        officialWebsite: 'https://www.syngeneintl.com/',
        careersUrl: 'https://www.syngeneintl.com/careers/',
        status: 'official_careers_portal',
        statusLabel: 'Official Careers Portal — Check Current Openings',
        opportunityTitle: 'Discovery Biology Trainee & Analytical Scientist',
        opportunityType: 'Fresher Job / Trainee Roles',
        eligibility: 'MSc Biotechnology, Biochemistry, Molecular Biology with strong lab skills',
        stipendInfo: 'Competitive entry-level industry salary (typically ₹3.0 LPA – ₹4.5 LPA)',
        description: 'One of Asia\'s largest integrated scientific research services organizations. Consistently hires postgraduates for discovery biology, bioassays, cell line maintenance, and analytical development.',
        sourceVerifiedDate: '2026-03-20',
        applicationProcedure: 'Register profile on Syngene Careers and filter for "Early Careers" / "Trainee" openings in Bangalore or Hyderabad campuses.'
      },
      {
        id: 'org_ncbs',
        name: 'National Centre for Biological Sciences (NCBS - TIFR)',
        type: 'Premier Research Institute',
        city: 'Bengaluru',
        state: 'Karnataka',
        locationPriority: 1,
        areas: ['Cell Biology', 'Neurobiology', 'Genetics', 'Structural Biology', 'Ecology'],
        officialWebsite: 'https://www.ncbs.res.in/',
        careersUrl: 'https://www.ncbs.res.in/academic/fellowships-internships',
        status: 'annual_academic_program',
        statusLabel: 'Annual Academic Program & Project Positions',
        opportunityTitle: 'MSc Dissertation Project Training & Project Assistantships',
        opportunityType: 'MSc Dissertation / Project Assistant',
        eligibility: 'MSc Biotechnology / Life Sciences students requiring 6-month degree project',
        stipendInfo: 'Project Assistants receive ₹25,000–₹31,000/mo + HRA (grant-funded). Academic dissertation internships are unpaid or subject to lab funding.',
        description: 'Elite biology research institution under TIFR. Individual faculty laboratories host Master\'s dissertation trainees (Jan–June & July–Dec) and advertise funded Project Assistant / JRF positions on grant projects.',
        sourceVerifiedDate: '2026-02-28',
        applicationProcedure: 'Review faculty research profiles on ncbs.res.in, email prospective PIs with CV, research interest letter, and college NOC 3 months prior to dissertation start date.'
      },
      {
        id: 'org_iisc',
        name: 'Indian Institute of Science (IISc)',
        type: 'Central University / Institute of Eminence',
        city: 'Bengaluru',
        state: 'Karnataka',
        locationPriority: 1,
        areas: ['Molecular Reproduction', 'Biochemistry', 'Microbiology', 'Bioinformatics'],
        officialWebsite: 'https://iisc.ac.in/',
        careersUrl: 'https://iisc.ac.in/opportunities/',
        status: 'annual_academic_program',
        statusLabel: 'Summer Fellowships & Project Trainees',
        opportunityTitle: 'IISc Summer Fellowship & Departmental Dissertation Training',
        opportunityType: 'Research Internship / Dissertation',
        eligibility: 'Top ranking MSc Life Sciences / Biotechnology students',
        stipendInfo: 'Selected Summer Fellowship scholars receive monthly stipend + travel support; departmental project trainees vary by PI',
        description: 'India\'s top-ranked higher education institution. Departments in the Division of Biological Sciences (Biochemistry, MRDG, MCBL, CNS) host project trainees and advertise project associates.',
        sourceVerifiedDate: '2026-02-15',
        applicationProcedure: 'Apply for the centralized IISc Summer Fellowship in Feb/March, or contact faculty directly for Master’s dissertation training with formal college recommendation.'
      },
      {
        id: 'org_medgenome',
        name: 'MedGenome Labs',
        type: 'Genomics & Clinical Diagnostics Company',
        city: 'Bengaluru',
        state: 'Karnataka',
        locationPriority: 1,
        areas: ['Clinical Genomics', 'Next-Generation Sequencing', 'Bioinformatics', 'Molecular Diagnostics'],
        officialWebsite: 'https://www.medgenome.com/',
        careersUrl: 'https://www.medgenome.com/careers/',
        status: 'official_careers_portal',
        statusLabel: 'Official Careers Portal — Check Current Openings',
        opportunityTitle: 'Genomics Lab Trainee & Bioinformatics Associate',
        opportunityType: 'Fresher Job / Industrial Training',
        eligibility: 'MSc Biotechnology, Genetics, Molecular Biology, or Bioinformatics',
        stipendInfo: 'Fresher industry packages (₹2.8 LPA – ₹4.5 LPA)',
        description: 'Market leader in Next-Generation Sequencing (NGS) and molecular diagnostics in India. Recruits life science postgraduates for library preparation, QC, clinical exome sequencing, and bioinformatic pipelines.',
        sourceVerifiedDate: '2026-03-10',
        applicationProcedure: 'Submit resume via MedGenome Careers portal or email HR with area of specialization (Wet Lab NGS vs Bioinformatics).'
      },

      // DELHI / NCR
      {
        id: 'org_igib',
        name: 'CSIR - Institute of Genomics and Integrative Biology (IGIB)',
        type: 'CSIR Research Institute',
        city: 'Delhi / NCR',
        state: 'Delhi',
        locationPriority: 2,
        areas: ['Genomics', 'CRISPR Technology', 'Cardiovascular Biology', 'Respiratory Biology'],
        officialWebsite: 'https://www.igib.res.in/',
        careersUrl: 'https://www.igib.res.in/career',
        status: 'annual_academic_program',
        statusLabel: 'Annual Academic Program & Project Positions',
        opportunityTitle: 'CSIR-IGIB Dissertation Training & Project Associate Openings',
        opportunityType: 'MSc Dissertation / Project Assistant',
        eligibility: 'Students pursuing MSc / MTech in Life Sciences, Biotechnology, or Bioinformatics',
        stipendInfo: 'Project Associates receive DST/CSIR mandated ₹25,000–₹31,000/mo + HRA; student dissertation training is academic.',
        description: 'World-renowned genomics institute. Operates structured six-month Master\'s dissertation programs (July-Dec and Jan-June cycles) and frequently recruits Project Associates for national genomics projects.',
        sourceVerifiedDate: '2026-03-01',
        applicationProcedure: 'Applications for Master’s dissertation training must be submitted through the official portal when announced (April for July cycle, October for January cycle).'
      },
      {
        id: 'org_nii',
        name: 'National Institute of Immunology (NII)',
        type: 'Autonomous Research Institute (DBT)',
        city: 'Delhi / NCR',
        state: 'Delhi',
        locationPriority: 2,
        areas: ['Immunology', 'Vaccine Development', 'Infectious Diseases', 'Reproductive Biology'],
        officialWebsite: 'https://www.nii.res.in/',
        careersUrl: 'https://www.nii.res.in/project-appointments',
        status: 'annual_academic_program',
        statusLabel: 'Academic Dissertation & Project Appointments',
        opportunityTitle: '6-Month Master’s Dissertation Project Training',
        opportunityType: 'MSc Dissertation / Project Assistant',
        eligibility: 'MSc Biotechnology, Biochemistry, Microbiology students requiring 6 months thesis',
        stipendInfo: 'Project Assistants receive DBT scale; degree dissertation training does not include stipend.',
        description: 'Premier immunology research center in India. Regularly hosts Master\'s research students for 6-month thesis work and publishes walk-in/online interviews for project JRFs and assistants.',
        sourceVerifiedDate: '2026-02-20',
        applicationProcedure: 'Submit formal application with HOD forwarding letter to the Academic Coordinator, NII, as per the deadlines published onii.res.in.'
      },
      {
        id: 'org_rcb',
        name: 'Regional Centre for Biotechnology (RCB)',
        type: 'Autonomous Institution (DBT / UNESCO Category II)',
        city: 'Delhi / NCR',
        state: 'Haryana (Faridabad)',
        locationPriority: 2,
        areas: ['Structural Biology', 'Plant Biotechnology', 'Infectious Diseases', 'Biomanufacturing'],
        officialWebsite: 'https://www.rcb.res.in/',
        careersUrl: 'https://www.rcb.res.in/index.php?param=emp/job_vacancy',
        status: 'annual_academic_program',
        statusLabel: 'Annual Academic Program & Project Positions',
        opportunityTitle: 'RCB Dissertation Training Program & Project Scientists',
        opportunityType: 'MSc Dissertation / Project Assistant',
        eligibility: 'MSc Biotechnology / Life Sciences postgraduates',
        stipendInfo: 'Project JRF/SRF on DBT scales; academic dissertation requires institutional bench fee / academic registration.',
        description: 'Leading international research center under DBT and UNESCO situated at NCR Biotech Science Cluster, Faridabad. Provides world-class advanced biomanufacturing and cryo-EM facilities.',
        sourceVerifiedDate: '2026-03-05',
        applicationProcedure: 'Check RCB "Job Vacancies" for funded Project Associate walk-ins and "Academics" section for bi-annual dissertation calls.'
      },
      {
        id: 'org_panacea',
        name: 'Panacea Biotec',
        type: 'Pharmaceutical & Vaccine Manufacturer',
        city: 'Delhi / NCR',
        state: 'New Delhi / Mohali',
        locationPriority: 2,
        areas: ['Vaccine Production', 'Formulations', 'QC/QA', 'Regulatory Affairs'],
        officialWebsite: 'https://www.panaceabiotec.com/',
        careersUrl: 'https://www.panaceabiotec.com/careers',
        status: 'official_careers_portal',
        statusLabel: 'Official Careers Portal — Check Current Openings',
        opportunityTitle: 'Trainee Officer Quality Control & Vaccine Manufacturing',
        opportunityType: 'Fresher Job / Industrial Training',
        eligibility: 'MSc Biotechnology, Microbiology, or BTech Biotech',
        stipendInfo: 'Entry-level industrial trainee salary',
        description: 'Major Indian vaccine manufacturer developing hexavalent vaccines and oncology formulations with production plants in Delhi NCR and Punjab.',
        sourceVerifiedDate: '2026-01-25',
        applicationProcedure: 'Submit application via Panacea Biotec careers form or send CV directly to HR email listed on the official portal.'
      },

      // HYDERABAD
      {
        id: 'org_ccmb',
        name: 'CSIR - Centre for Cellular and Molecular Biology (CCMB)',
        type: 'CSIR Research Institute',
        city: 'Hyderabad',
        state: 'Telangana',
        locationPriority: 3,
        areas: ['Cell Biology', 'Genomics', 'Conservation Genetics', 'Nanobiology'],
        officialWebsite: 'https://www.ccmb.res.in/',
        careersUrl: 'https://www.ccmb.res.in/Careers/Project-Positions',
        status: 'annual_academic_program',
        statusLabel: 'Centralized Dissertation Program & Project Positions',
        opportunityTitle: 'Centralized Master’s Dissertation Training (Jan & July Batches)',
        opportunityType: 'MSc Dissertation / Project Assistant',
        eligibility: 'MSc Biotechnology / Life Sciences students in final semester',
        stipendInfo: 'Academic dissertation training does not provide stipend; Project Associate posts pay ₹25,000–₹31,000/mo + HRA.',
        description: 'One of the crown jewels of Indian biological science. Runs highly organized 6-month Master’s dissertation training with a national entrance/selection process twice a year.',
        sourceVerifiedDate: '2026-03-01',
        applicationProcedure: 'Centralized portal opens on ccmb.res.in twice annually (October for Jan session, May for July session). Requires official college recommendation.'
      },
      {
        id: 'org_drreddys',
        name: 'Dr. Reddy’s Laboratories (Biologics Division)',
        type: 'Global Pharmaceutical Company',
        city: 'Hyderabad',
        state: 'Telangana',
        locationPriority: 3,
        areas: ['Biosimilars', 'Upstream Fermentation', 'Downstream Chromatography', 'QC/QA', 'Analytical Development'],
        officialWebsite: 'https://www.drreddys.com/',
        careersUrl: 'https://careers.drreddys.com/',
        status: 'official_careers_portal',
        statusLabel: 'Official Careers Portal — Check Current Openings',
        opportunityTitle: 'Biologics Graduate Trainee & Quality Executive',
        opportunityType: 'Fresher Job / Industrial Training',
        eligibility: 'MSc Biotechnology, Biochemistry, Microbiology, or BTech Biotech',
        stipendInfo: 'Attractive fresher compensation (₹3.2 LPA – ₹4.8 LPA)',
        description: 'Major innovator in biosimilars (filgrastim, rituximab, darbepoetin alfa). Runs dedicated biologics development and manufacturing centers in Genome Valley, Hyderabad.',
        sourceVerifiedDate: '2026-03-12',
        applicationProcedure: 'Create profile on Dr. Reddy’s Careers portal and set job alert for "Biologics" and "Entry Level" in Hyderabad.'
      },
      {
        id: 'org_bharat_biotech',
        name: 'Bharat Biotech International',
        type: 'Vaccine & Biotherapeutics Manufacturer',
        city: 'Hyderabad',
        state: 'Telangana',
        locationPriority: 3,
        areas: ['Vaccines', 'Aseptic Manufacturing', 'Microbiology', 'Bio-Analytics', 'QC/QA'],
        officialWebsite: 'https://www.bharatbiotech.com/',
        careersUrl: 'https://www.bharatbiotech.com/careers.html',
        status: 'official_careers_portal',
        statusLabel: 'Official Careers Portal — Check Current Openings',
        opportunityTitle: 'Trainee Officer Quality Control & Production (Genome Valley)',
        opportunityType: 'Fresher Job / Industrial Training',
        eligibility: 'MSc Biotechnology, Microbiology, or Biochemistry',
        stipendInfo: 'Standard pharmaceutical trainee compensation',
        description: 'Global pioneer in vaccine research and biotherapeutics located in Genome Valley, Hyderabad. Manufactures Covaxin, Rotavac, Typbar TCV, and rabies vaccines.',
        sourceVerifiedDate: '2026-02-25',
        applicationProcedure: 'Upload resume directly to Bharat Biotech Careers portal with preferred domain (Quality Control, Upstream, Downstream).'
      },
      {
        id: 'org_cdfd',
        name: 'Centre for DNA Fingerprinting and Diagnostics (CDFD)',
        type: 'Autonomous Research Institute (DBT)',
        city: 'Hyderabad',
        state: 'Telangana',
        locationPriority: 3,
        areas: ['DNA Profiling', 'Bacterial Genetics', 'Computational Biology', 'Molecular Oncology'],
        officialWebsite: 'https://www.cdfd.org.in/',
        careersUrl: 'https://www.cdfd.org.in/index.php/careers',
        status: 'annual_academic_program',
        statusLabel: 'Dissertation Training & Project Openings',
        opportunityTitle: 'Research Project Training & Project Associate Roles',
        opportunityType: 'MSc Dissertation / Project Assistant',
        eligibility: 'MSc students in Life Sciences / Biotechnology',
        stipendInfo: 'Project JRFs on DBT scale; dissertation project is academic',
        description: 'Premier national facility for DNA profiling, forensic genetics, and disease genomics located in Hyderabad.',
        sourceVerifiedDate: '2026-02-18',
        applicationProcedure: 'Check cdfd.org.in "Careers" for Project Associate notifications and Academic Training portal for dissertation enrollment.'
      },

      // PUNE
      {
        id: 'org_serum',
        name: 'Serum Institute of India (Cyrus Poonawalla Group)',
        type: 'World\'s Largest Vaccine Manufacturer by Volume',
        city: 'Pune',
        state: 'Maharashtra',
        locationPriority: 4,
        areas: ['Vaccines', 'Fermentation Scale-Up', 'QC Microbiology', 'Sterility Assurance', 'Regulatory'],
        officialWebsite: 'https://www.seruminstitute.com/',
        careersUrl: 'https://www.seruminstitute.com/career.php',
        status: 'official_careers_portal',
        statusLabel: 'Official Careers Portal — Check Current Openings',
        opportunityTitle: 'Trainee Executive (Quality Control / Production / Quality Assurance)',
        opportunityType: 'Fresher Job / Industrial Training',
        eligibility: 'MSc Biotechnology, Microbiology, or Biochemistry with First Class',
        stipendInfo: 'Competitive industrial fresher compensation with health benefits',
        description: 'World-renowned vaccine manufacturer produces doses for measles, polio, MMR, BCG, and COVID-19. Runs expansive production hubs in Hadapsar and Manjri, Pune.',
        sourceVerifiedDate: '2026-03-01',
        applicationProcedure: 'Submit resume through Serum Institute official Career Form specifying department preference.'
      },
      {
        id: 'org_nccs',
        name: 'National Centre for Cell Science (NCCS)',
        type: 'Autonomous Research Institute (DBT)',
        city: 'Pune',
        state: 'Maharashtra',
        locationPriority: 4,
        areas: ['Cell Biology', 'Cancer Biology', 'Stem Cells', 'Microbial Ecology', 'Immunology'],
        officialWebsite: 'https://www.nccs.res.in/',
        careersUrl: 'https://www.nccs.res.in/Career/Project-Staff',
        status: 'annual_academic_program',
        statusLabel: 'Annual Academic Program & Project Positions',
        opportunityTitle: 'NCCS 6-Month Project Training & Project Associate Fellowships',
        opportunityType: 'MSc Dissertation / Project Assistant',
        eligibility: 'MSc Biotechnology, Biochemistry, Microbiology, Zoology students',
        stipendInfo: 'Project staff receive DBT/DST scale (₹25,000–₹31,000/mo + HRA). Academic project training requires nominal institutional fee.',
        description: 'Home of the National Cell Repository in India. Operates specialized research in cell signaling, cancer biology, and microbial culture preservation inside SPPU campus, Pune.',
        sourceVerifiedDate: '2026-03-08',
        applicationProcedure: 'Follow NCCS Project Training advertisements published in April/May (for July session) and Oct/Nov (for Jan session).'
      },
      {
        id: 'org_icmr_niv',
        name: 'ICMR - National Institute of Virology (NIV)',
        type: 'ICMR Apex Research Institute',
        city: 'Pune',
        state: 'Maharashtra',
        locationPriority: 4,
        areas: ['Virology', 'Diagnostic Surveillance', 'Arboviruses', 'Immunology', 'BSL-4 Operations'],
        officialWebsite: 'https://www.niv.icmr.org.in/',
        careersUrl: 'https://www.niv.icmr.org.in/careers',
        status: 'annual_academic_program',
        statusLabel: 'Academic Training & Project Staff Calls',
        opportunityTitle: 'MSc Dissertation in Virology & Contract Research Positions',
        opportunityType: 'MSc Dissertation / Project Assistant',
        eligibility: 'Postgraduates in Biotechnology, Microbiology, or Virology',
        stipendInfo: 'Project Associates on ICMR scale',
        description: 'India\'s apex research institution for viral diseases, possessing maximum containment BSL-3 and BSL-4 facilities.',
        sourceVerifiedDate: '2026-02-10',
        applicationProcedure: 'Check NIV website periodically for walk-in interview advertisements for project staff and contact training coordinator for thesis positions.'
      },

      // CHENNAI
      {
        id: 'org_iit_madras',
        name: 'IIT Madras - Department of Biotechnology',
        type: 'Institute of National Importance',
        city: 'Chennai',
        state: 'Tamil Nadu',
        locationPriority: 5,
        areas: ['Computational Biology', 'Protein Engineering', 'Biofuels', 'Cancer Biology'],
        officialWebsite: 'https://biotech.iitm.ac.in/',
        careersUrl: 'https://icandsr.iitm.ac.in/recruitment/',
        status: 'annual_academic_program',
        statusLabel: 'Project Associate Recruitment & Summer Fellowships',
        opportunityTitle: 'Project Associate / Project Assistant (IC&SR Sponsored Projects)',
        opportunityType: 'Project Assistant / Dissertation',
        eligibility: 'MSc in Life Sciences, Biotechnology, or Bioinformatics',
        stipendInfo: '₹25,000–₹31,000/mo + HRA as per MoE/DST guidelines',
        description: 'Top engineering and technological institution. The Department of Biotechnology hosts advanced research in synthetic biology, bioinformatics, and bioprocess engineering.',
        sourceVerifiedDate: '2026-03-02',
        applicationProcedure: 'Apply through the IIT Madras Centre for Industrial Consultancy and Sponsored Research (IC&SR) recruitment portal.'
      },
      {
        id: 'org_lifecell',
        name: 'LifeCell International',
        type: 'Stem Cell & Genomics Diagnostics Company',
        city: 'Chennai',
        state: 'Tamil Nadu (Keelakottaiyur)',
        locationPriority: 5,
        areas: ['Stem Cell Banking', 'Molecular Diagnostics', 'Genomics', 'Quality Control', 'Cell Culture'],
        officialWebsite: 'https://www.lifecell.in/',
        careersUrl: 'https://www.lifecell.in/careers',
        status: 'official_careers_portal',
        statusLabel: 'Official Careers Portal — Check Current Openings',
        opportunityTitle: 'Trainee Laboratory Technologist & QC Analyst (Cell Biology / NGS)',
        opportunityType: 'Entry-Level Jobs & Project Trainees',
        eligibility: 'MSc Biotechnology, Genetics, Biochemistry, or Microbiology',
        stipendInfo: 'Competitive industry trainee compensation with health insurance',
        description: 'India’s premier stem cell bank and comprehensive diagnostic genetics laboratory. Operates cleanroom processing facilities, cryogenic preservation vaults, and high-throughput NGS genetic testing platforms.',
        sourceVerifiedDate: '2026-03-10',
        applicationProcedure: 'Explore open positions on LifeCell careers portal or email CV with cover letter to careers@lifecell.in with subject line stating your MSc specialization.'
      },

      // GOA
      {
        id: 'org_csir_nio',
        name: 'CSIR - National Institute of Oceanography (NIO)',
        type: 'CSIR Research Institute',
        city: 'Goa',
        state: 'Goa (Dona Paula)',
        locationPriority: 6,
        areas: ['Marine Biotechnology', 'Marine Microbiology', 'Natural Products', 'Biogeochemistry'],
        officialWebsite: 'https://www.nio.res.in/',
        careersUrl: 'https://www.nio.res.in/careers/project-vacancies',
        status: 'annual_academic_program',
        statusLabel: 'Academic Dissertation & Project Vacancies',
        opportunityTitle: 'MSc Dissertation Training & Project Assistantships (Marine Bio)',
        opportunityType: 'MSc Dissertation / Project Assistant',
        eligibility: 'MSc Biotechnology, Microbiology, Marine Biology, or Biochemistry',
        stipendInfo: 'Project Assistants receive CSIR scales (₹20,000–₹31,000/mo + HRA)',
        description: 'Premier oceanographic research institute situated in picturesque Dona Paula, Goa. Explores marine bioactive molecules, extremophile enzymes, and coastal microbial biodiversity.',
        sourceVerifiedDate: '2026-03-14',
        applicationProcedure: 'Check "Project Vacancies" on nio.res.in for regular walk-in interviews and submit dissertation training requests through academic coordinator.'
      },
      {
        id: 'org_bits_goa',
        name: 'BITS Pilani - K.K. Birla Goa Campus',
        type: 'Premier Institute of Higher Education',
        city: 'Goa',
        state: 'Goa (Zuarinagar)',
        locationPriority: 6,
        areas: ['Microbial Biotechnology', 'Environmental Remediation', 'Cancer Biology', 'Biomaterials'],
        officialWebsite: 'https://www.bits-pilani.ac.in/goa/',
        careersUrl: 'https://www.bits-pilani.ac.in/goa/recruitment/',
        status: 'annual_academic_program',
        statusLabel: 'Project JRF & Sponsored Research Trainees',
        opportunityTitle: 'Junior Research Fellow (JRF) in DBT / SERB Sponsored Projects',
        opportunityType: 'Project Assistant / Fellowship',
        eligibility: 'MSc Biotechnology / Life Sciences with NET/GATE preference',
        stipendInfo: 'DST/SERB standard fellowship (₹31,000–₹37,000/mo + HRA)',
        description: 'Elite multidisciplinary campus with well-equipped biological science research laboratories actively funded by SERB, DBT, and CSIR.',
        sourceVerifiedDate: '2026-02-22',
        applicationProcedure: 'Check official BITS Goa vacancies and email principal investigator directly with CV.'
      },

      // ALL INDIA SCHEMES
      {
        id: 'org_bcil_bitp',
        name: 'Biotech Consortium India Limited (BCIL - DBT BITP)',
        type: 'Government Public-Private Industrial Training Scheme',
        city: 'All India',
        state: 'Pan-India Biotech Hubs',
        locationPriority: 7,
        areas: ['Industrial Training', 'Bioprocess', 'Quality Control', 'Clinical Research', 'Agri-Biotech'],
        officialWebsite: 'https://biotech.co.in/',
        careersUrl: 'https://biotech.co.in/en/bitp',
        status: 'verified_opening',
        statusLabel: 'Verified National Government Industrial Training Scheme',
        opportunityTitle: 'Biotechnology Industrial Training Programme (BITP - 6 Months)',
        opportunityType: 'Paid Industrial Training',
        eligibility: 'B.E./B.Tech./M.Sc./M.Tech. Biotechnology, Bioinformatics with minimum 55% marks',
        stipendInfo: 'Monthly stipend of ₹10,000/month paid directly by DBT Govt of India to student, with company co-contribution.',
        description: 'Flagship human resource development program of the Department of Biotechnology (DBT), Govt. of India, implemented by BCIL. Places students in top biotech companies (Biocon, Serum Institute, Bharat Biotech, Panacea, Dr. Reddy’s) for 6 months of paid hands-on industrial training.',
        sourceVerifiedDate: '2026-03-01',
        applicationProcedure: 'Nationwide online test conducted annually (typically applications open in July/August on biotech.co.in). Selection based on online computer-based test.'
      },
      {
        id: 'org_iasc_srfp',
        name: 'Indian Academy of Sciences (IASc-INSA-NASI SRFP)',
        type: 'Apex Science Academies Summer Fellowship',
        city: 'All India',
        state: 'Institutes Across India',
        locationPriority: 7,
        areas: ['Biological Sciences', 'Biotechnology', 'Molecular Genetics', 'Biochemistry'],
        officialWebsite: 'https://www.ias.ac.in/',
        careersUrl: 'https://web-japps.ias.ac.in/fellowship2024/',
        status: 'verified_opening',
        statusLabel: 'Verified National Academy Summer Fellowship (Annual)',
        opportunityTitle: 'Summer Research Fellowship Programme (SRFP - 2 Months)',
        opportunityType: 'Funded Summer Fellowship',
        eligibility: 'First-year MSc Biotechnology / Life Sciences students with high academic standing',
        stipendInfo: 'Monthly stipend of ₹12,500/month + round-trip train travel allowance',
        description: 'Joint initiative by Indian Academy of Sciences (Bengaluru), Indian National Science Academy (New Delhi), and National Academy of Sciences India (Prayagraj). Pairs students with Academy Fellows for 8-10 weeks of summer research.',
        sourceVerifiedDate: '2026-03-01',
        applicationProcedure: 'Annual online application through ias.ac.in portal (portal typically opens in October/November with selections announced by February/March).'
      }
    ],

    // --------------------------------------------------------------------------
    // 8. APPLICATION ESSENTIALS CHECKLIST
    // --------------------------------------------------------------------------
    applicationChecklist: [
      { id: 'chk_cv', title: 'ATS-Friendly Master CV / Resume', desc: 'Single or two-page format emphasizing Master’s dissertation, laboratory techniques, instruments handled, and academic aggregates without graphics or columns that confuse applicant tracking systems.' },
      { id: 'chk_cover', title: 'Professional Tailored Cover Email', desc: 'Short 3-paragraph email clearly stating the position applied for, your specific dissertation alignment, and immediate availability.' },
      { id: 'chk_noc', title: 'College Bonafide Certificate & No Objection Certificate (NOC)', desc: 'Official signed letter from your College Principal / University HOD permitting you to undertake full-time 6-month external project training.' },
      { id: 'chk_transcripts', title: 'Attested Semester Marksheets & Degree Certificates', desc: 'Consolidated PDF containing Bachelor’s degree certificate, all semester marks cards, and Master’s first-year transcripts.' },
      { id: 'chk_id', title: 'Government Photo ID Proof', desc: 'Aadhaar Card, Passport, or PAN card in clean digital scan format for industrial security gate pass and HR background verification.' },
      { id: 'chk_proposal', title: 'Brief Statement of Research Interest (for Research Labs)', desc: 'One-page synopsis summarizing your research interests, techniques you want to learn, and how your skills align with the prospective supervisor’s ongoing grants.' }
    ]
  };

  // Export to browser window and Node.js testing module
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CAREER_DATA;
  }
  if (typeof window !== 'undefined') {
    window.BIOBUDDY_CAREER_DATA = CAREER_DATA;
  }
})();
