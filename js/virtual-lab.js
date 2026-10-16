/**
 * ==============================================================================
 * BioBuddy - Virtual Laboratory & Viva Simulator Engine
 * File: js/virtual-lab.js
 * 
 * Features:
 * - Interactive educational virtual biotechnology laboratory experiments.
 * - Step-by-step simulated procedures with chemical, biological & PPE safety SOPs.
 * - Interactive experimental parameters (pipetting, temperature, voltage, dilution).
 * - High-resolution canvas/SVG visualizations clearly labelled as SIMULATIONS.
 * - Laboratory instrument identification checklist integrated with equipment catalog.
 * - Rigorous viva voce oral defense examination with subject-specific questions.
 * - Automated scoring, feedback, incorrect answer review, and cloud/local progress tracking.
 * ==============================================================================
 */

(function (root) {
  'use strict';

  const EXPERIMENTS = [
    {
      id: 'pcr-electrophoresis',
      title: 'PCR Amplification & Agarose Gel Electrophoresis',
      category: 'Molecular Biology & Genetics',
      icon: 'dna',
      badge: 'Core Lab',
      duration: '45 mins',
      difficulty: 'Intermediate',
      biosafetyLevel: 'BSL-1 (Non-pathogenic biological material)',
      safetyEquipment: [
        'Latex / Nitrile Laboratory Gloves (mandatory when handling GelRed/EtBr)',
        'Standard UV-absorbing face shield or acrylic safety screen for transilluminator',
        'Chemical-resistant laboratory coat and safety goggles',
        'Heat-resistant silicone gloves for handling molten microwave agarose flask'
      ],
      hazardNotice: 'Agarose gel casting involves molten liquids at >80°C. UV transilluminators emit shortwave (302-365 nm) ultraviolet radiation that causes photokeratitis and skin erythema without certified UV shielding.',
      objectives: [
        'Design and assemble a standard 25 µL PCR reaction mixture with appropriate reagent stoichiometry.',
        'Configure a 3-step thermal cycling protocol (Denaturation, Primer Annealing, Extension).',
        'Cast a 1.2% (w/v) agarose gel in 1x TAE buffer with fluorescent intercalating nucleic acid stain.',
        'Load DNA molecular weight ladder alongside amplified samples and resolve under constant voltage (100 V).',
        'Visualize and determine the precise base-pair size of the amplified bacterial 16S rRNA gene.'
      ],
      targetAmpliconBp: 1500,
      steps: [
        {
          stepNumber: 1,
          name: 'Master Mix Preparation',
          instruction: 'Calculate and pipette reagents into a thin-walled 0.2 mL PCR tube on ice.',
          choices: [
            { id: 'reagent_correct', text: '12.5 µL 2x Master Mix (Taq + dNTPs + buffer) + 1 µL Forward Primer + 1 µL Reverse Primer + 2 µL Template DNA + 8.5 µL Nuclease-Free Water', correct: true, feedback: 'Correct! Total reaction volume is precisely 25 µL with balanced 1x final concentrations.' },
            { id: 'reagent_wrong_vol', text: '25 µL 2x Master Mix + 5 µL Primers + 10 µL Template + 10 µL Water (50 µL total)', correct: false, feedback: 'Incorrect. This doubles Master Mix concentration and over-dilutes primers, causing non-specific amplification.' },
            { id: 'reagent_no_water', text: '12.5 µL Master Mix + 10 µL Template DNA + 2.5 µL Primers (No water)', correct: false, feedback: 'Incorrect. High template concentration contains PCR inhibitors (salts, EDTA) that inhibit Taq polymerase.' }
          ]
        },
        {
          stepNumber: 2,
          name: 'Thermal Cycler Programming',
          instruction: 'Select the optimal annealing temperature ($T_a$) for primers with melting temperatures ($T_m$) of 58°C and 60°C.',
          choices: [
            { id: 'temp_correct', text: 'Denaturation: 95°C (30s) | Annealing: 54°C (30s) | Extension: 72°C (90s) — 30 cycles', correct: true, feedback: 'Correct! Annealing temperature should typically be set 3–5°C below the lowest primer Tm (58 - 4 = 54°C) for maximum specificity.' },
            { id: 'temp_too_high', text: 'Denaturation: 95°C (30s) | Annealing: 68°C (30s) | Extension: 72°C (90s)', correct: false, feedback: 'Incorrect. 68°C is significantly higher than primer Tm (58°C); primers cannot anneal, resulting in zero amplicon yield.' },
            { id: 'temp_too_low', text: 'Denaturation: 95°C (30s) | Annealing: 37°C (30s) | Extension: 72°C (90s)', correct: false, feedback: 'Incorrect. 37°C allows extensive non-specific mispriming, producing smear and spurious multiple bands.' }
          ]
        },
        {
          stepNumber: 3,
          name: 'Agarose Gel Casting & Staining',
          instruction: 'Prepare a 1.2% (w/v) agarose gel matrix in 50 mL of 1x TAE buffer.',
          choices: [
            { id: 'gel_correct', text: 'Weigh 0.60 g agarose powder, add 50 mL 1x TAE buffer, microwave until fully dissolved, cool to ~55°C, add 5 µL GelRed, pour into tray with comb', correct: true, feedback: 'Correct! 0.60 g in 50 mL = 1.2% (w/v). Cooling to 55°C prevents tray warping and vapor hazard before adding nucleic acid dye.' },
            { id: 'gel_wrong_calc', text: 'Weigh 1.20 g agarose powder in 50 mL water, boil, and pour immediately while boiling hot (>95°C)', correct: false, feedback: 'Incorrect. 1.2 g in 50 mL gives a 2.4% gel (too dense for 1.5 kb fragments), using water instead of buffer causes ion starvation, and boiling heat warps acrylic casting trays.' }
          ]
        },
        {
          stepNumber: 4,
          name: 'Sample Loading & Electrophoresis',
          instruction: 'Load the molecular weight ladder and PCR amplicons into the submerged gel wells.',
          choices: [
            { id: 'run_correct', text: 'Submerge gel in 1x TAE buffer, load 5 µL 1 kb DNA ladder in Lane 1, load PCR samples with 6x glycerol loading dye in Lanes 2-4, run at 100 V (approx. 5 V/cm)', correct: true, feedback: 'Correct! Glycerol ensures samples sink into wells; DNA (negatively charged due to phosphate backbone) migrates toward positive anode (red).' },
            { id: 'run_reverse', text: 'Reverse electrodes (negative pole connected to positive terminal) and run at 250 V to finish quickly', correct: false, feedback: 'Incorrect! Reverse polarity causes DNA to run backward out of the wells into buffer. 250 V generates excessive Joule heating, melting the gel.' }
          ]
        },
        {
          stepNumber: 5,
          name: 'UV Transillumination & Band Sizing',
          instruction: 'Inspect the transilluminator monitor and size the resolved fluorescent amplicon.',
          choices: [
            { id: 'size_correct', text: 'Sharp, distinct fluorescent band aligned exactly with the 1.5 kb (1500 bp) reference band of the DNA ladder', correct: true, feedback: 'Correct! 16S rRNA amplicon corresponds to the anticipated 1.5 kb full-length prokaryotic ribosomal subunit gene.' },
            { id: 'size_wrong', text: 'Faint primer-dimer smear below 100 bp with no target band', correct: false, feedback: 'Incorrect. The simulation displays a bright resolved band at 1.5 kb.' }
          ]
        }
      ],
      instrumentChecklist: [
        { id: 'micropipette', name: 'Micropipette (P20 & P200)', required: true },
        { id: 'thermal-cycler', name: 'PCR Thermal Cycler', required: true },
        { id: 'gel-electrophoresis', name: 'Horizontal Gel Electrophoresis Tank & Power Supply', required: true },
        { id: 'transilluminator', name: 'UV / Blue Light Transilluminator', required: true },
        { id: 'microcentrifuge', name: 'Benchtop Microcentrifuge', required: true }
      ],
      vivaQuestions: [
        {
          id: 'viva_pcr_1',
          question: 'Why does Taq DNA polymerase require magnesium ions ($Mg^{2+}$) in the PCR buffer?',
          options: [
            '$Mg^{2+}$ acts as an essential divalent catalytic cofactor for DNA polymerase and stabilizes pyrophosphate leaving groups.',
            '$Mg^{2+}$ directly alters primer melting temperature to eliminate secondary structures.',
            '$Mg^{2+}$ hydrolyzes bacterial cell walls during the initial denaturation phase.',
            '$Mg^{2+}$ acts as an intercalating fluorescent fluorophore for real-time detection.'
          ],
          correct: 0,
          explanation: 'Divalent magnesium ions ($Mg^{2+}$) coordinate negative charges on dNTP phosphate backbones and activate the catalytic aspartate residues of Taq polymerase. Inadequate $Mg^{2+}$ starves the enzyme; excessive $Mg^{2+}$ lowers fidelity and promotes non-specific mispriming.'
        },
        {
          id: 'viva_pcr_2',
          question: 'What is the biological and physical function of glycerol or Ficoll in DNA gel loading buffer?',
          options: [
            'It provides high density so the aqueous DNA sample sinks to the bottom of the submerged well without dispersing into buffer.',
            'It acts as an optical clarifier that amplifies ethidium bromide fluorescence under UV light.',
            'It neutralizes the negative charge of the DNA phosphate backbone so fragments separate by mass alone.',
            'It denatures secondary hairpin loops in double-stranded DNA during horizontal migration.'
          ],
          correct: 0,
          explanation: 'Glycerol (typically 30–50% in 6x loading dye) increases sample density relative to 1x TAE/TBE running buffer, enabling clean deposition into underwater wells.'
        },
        {
          id: 'viva_pcr_3',
          question: 'Why does DNA migrate toward the positive electrode (anode) during agarose gel electrophoresis?',
          options: [
            'DNA possesses a net negative charge across neutral and basic pH due to ionized phosphate groups in its phosphodiester backbone.',
            'DNA is positively charged due to basic nitrogenous purine and pyrimidine rings.',
            'DNA is intrinsically neutral; migration is propelled solely by electro-osmotic buffer flow.',
            'The fluorescent intercalating dye imparts artificial positive charge to the duplex.'
          ],
          correct: 0,
          explanation: 'Each nucleotide possesses a negatively charged phosphate group ($PO_4^-$) at physiological and electrophoresis pH (~8.0–8.3), creating an invariant charge-to-mass ratio. Consequently, DNA moves toward the positive anode (red terminal).'
        },
        {
          id: 'viva_pcr_4',
          question: 'What is the primary operational hazard of ethidium bromide, and how does GelRed/GelGreen provide a safer alternative?',
          options: [
            'Ethidium bromide is a potent frameshift mutagen that readily crosses intact cell membranes; GelRed is an impenetrable dimer excluded from living cells.',
            'Ethidium bromide emits ionizing gamma rays; GelRed emits visible blue light.',
            'Ethidium bromide hydrolyzes agarose polymers; GelRed preserves matrix integrity.',
            'Ethidium bromide causes irreversible denaturation of Taq polymerase; GelRed is enzymatically inert.'
          ],
          correct: 0,
          explanation: 'Ethidium bromide intercalates between planar base pairs and is an established mutagen/carcinogen. Commercial alternatives like GelRed are designed with bulky fluorophore dimers that cannot penetrate cell membranes, dramatically minimizing mutagenicity.'
        },
        {
          id: 'viva_pcr_5',
          question: 'If you observe primer-dimers at ~50–80 bp with no amplicon band, which reaction parameter should you optimize first?',
          options: [
            'Increase primer annealing temperature ($T_a$) or decrease primer concentration to prevent self/cross-hybridization.',
            'Lower extension temperature to 45°C to allow slower polymerization.',
            'Double the amount of ethidium bromide added to the casting flask.',
            'Increase the agarose gel concentration to 4.0% to trap the primers.'
          ],
          correct: 0,
          explanation: 'Primer-dimers arise from 3′-end complementarity between primers. Increasing annealing temperature ($T_a$) elevates stringency, destabilizing non-specific primer annealing while reducing primer concentrations prevents template-independent hybridization.'
        }
      ]
    },
    {
      id: 'plasmid-transformation',
      title: 'Bacterial Plasmid Transformation & Blue-White Screening',
      category: 'Genetic Engineering & Recombinant DNA',
      icon: 'sparkles',
      badge: 'Core Lab',
      duration: '40 mins',
      difficulty: 'Intermediate',
      biosafetyLevel: 'BSL-1 (E. coli K-12 non-pathogenic derivatives)',
      safetyEquipment: [
        'Nitrile Laboratory Gloves',
        'Flame-retardant Cotton Laboratory Coat',
        'Safety Eyewear / Splash Goggles',
        'Biohazard Autoclave Bags & 70% (v/v) Isopropanol / Ethanol Spray'
      ],
      hazardNotice: 'Alcohol-flamed glass spreaders present a flashback hazard if returned to alcohol reservoirs while ignited. Always allow flamed spreaders to cool before touching agar to prevent aerosol generation and cell heat-killing.',
      objectives: [
        'Prepare chemically competent Escherichia coli DH5α cells using cold calcium chloride ($CaCl_2$).',
        'Perform heat-shock transformation to transiently permeabilize the bacterial outer and inner membranes.',
        'Incubate transformed cells in nutrient-rich SOC broth for phenotypic recovery of β-lactamase.',
        'Plate transformants onto selective LB agar containing Ampicillin, IPTG, and X-gal.',
        'Score recombinant vs non-recombinant clones via $\alpha$-complementation (Blue-White colony screening).'
      ],
      steps: [
        {
          stepNumber: 1,
          name: 'DNA-Cell Incubation on Ice',
          instruction: 'Mix 10 ng of pUC19 plasmid ligation mix with 50 µL of chemically competent E. coli DH5α.',
          choices: [
            { id: 'ice_correct', text: 'Gently flick tube to mix, incubate on wet ice for 30 minutes without vortexing', correct: true, feedback: 'Correct! Competent cells are fragile; vortexing shears membranes. Ice incubation allows $Ca^{2+}$ ions to bridge negative charges on plasmid DNA and bacterial LPS.' },
            { id: 'ice_vortex', text: 'Vortex at high speed for 60 seconds to ensure homogeneous mixing', correct: false, feedback: 'Incorrect! High-speed vortexing lyses competent cells, reducing transformation efficiency by >99%.' }
          ]
        },
        {
          stepNumber: 2,
          name: 'Heat-Shock Induction',
          instruction: 'Execute the heat shock step to induce thermal pore formation in the bacterial envelope.',
          choices: [
            { id: 'heat_correct', text: 'Place tube in 42°C circulating water bath for exactly 45 seconds, then immediately transfer back to wet ice for 2 minutes', correct: true, feedback: 'Correct! The rapid temperature shift creates a transient thermal imbalance across membranes, drawing plasmid DNA inside. Immediate chilling re-seals pores.' },
            { id: 'heat_too_long', text: 'Incubate in 42°C water bath for 15 minutes, then cool at room temperature', correct: false, feedback: 'Incorrect! Prolonged heat shock causes thermal cell death and protein denaturation.' }
          ]
        },
        {
          stepNumber: 3,
          name: 'Phenotypic Outgrowth (Recovery)',
          instruction: 'Add outgrowth medium to allow expression of the antibiotic resistance gene before plating.',
          choices: [
            { id: 'rec_correct', text: 'Add 450 µL SOC or LB broth (pre-warmed to 37°C), shake at 37°C (200 rpm) for 60 minutes', correct: true, feedback: 'Correct! Outgrowth allows cells to synthesize β-lactamase protein (bla gene product) so they can survive ampicillin agar plates.' },
            { id: 'rec_skip', text: 'Immediately spread cells onto Ampicillin agar plates without outgrowth to save time', correct: false, feedback: 'Incorrect! Ampicillin interferes with cell wall cross-linking. Without pre-synthesized β-lactamase, newly transformed cells lyse immediately.' }
          ]
        },
        {
          stepNumber: 4,
          name: 'Selective Plating with Chromogenic Substrate',
          instruction: 'Spread transformed culture across the selective agar surface.',
          choices: [
            { id: 'plate_correct', text: 'Pipette 100 µL culture onto LB agar containing Ampicillin (100 µg/mL), IPTG (0.1 mM), and X-gal (40 µg/mL), spread evenly with sterile spreader', correct: true, feedback: 'Correct! Ampicillin selects for plasmid uptake; IPTG induces the lac promoter; X-gal is hydrolyzed by functional β-galactosidase to produce insoluble 5,5′-dibromo-4,4′-dichloro-indigo (blue).' },
            { id: 'plate_plain', text: 'Spread onto plain nutrient agar without ampicillin', correct: false, feedback: 'Incorrect! Without ampicillin, millions of non-transformed background cells will form an overgrown confluent lawn.' }
          ]
        },
        {
          stepNumber: 5,
          name: 'Colony Scoring & Interpretation',
          instruction: 'Analyze the incubated plate (37°C overnight, 16 hours) and classify recombinant clones.',
          choices: [
            { id: 'score_correct', text: 'White colonies contain recombinant plasmids (foreign DNA disrupted lacZα, preventing α-complementation); Blue colonies contain empty vector', correct: true, feedback: 'Correct! Insertional inactivation of the MCS inside the lacZ gene prevents functional β-galactosidase assembly, leaving recombinant colonies white.' },
            { id: 'score_reversed', text: 'Blue colonies contain recombinant inserts; white colonies contain empty intact vector', correct: false, feedback: 'Incorrect! It is the exact opposite: insertional disruption in the MCS inactivates β-galactosidase, producing white recombinant colonies.' }
          ]
        }
      ],
      instrumentChecklist: [
        { id: 'water-bath', name: 'Precision Circulating Water Bath (42°C)', required: true },
        { id: 'laminar-flow', name: 'Laminar Airflow Clean Bench', required: true },
        { id: 'incubator-shaker', name: 'Orbital Shaking Incubator (37°C, 200 rpm)', required: true },
        { id: 'bacteriological-incubator', name: 'Static Bacteriological Incubator', required: true }
      ],
      vivaQuestions: [
        {
          id: 'viva_trans_1',
          question: 'What is the biochemical principle of $\\alpha$-complementation in blue-white colony screening?',
          options: [
            'The plasmid encodes the N-terminal $\\alpha$-peptide of $\\beta$-galactosidase, which complexes with the host-encoded defective $\\omega$-peptide to reconstitute active enzyme.',
            'The plasmid encodes full-length $\\beta$-galactosidase while the host chromosome encodes the ampicillin resistance receptor.',
            'X-gal acts as an allosteric activator that induces transcription of the chromosomal lac operon.',
            'IPTG directly phosphorylates the antibiotic efflux pump in competent cells.'
          ],
          correct: 0,
          explanation: 'Host strains (e.g., DH5$\\alpha$) carry the lacZ$\\Delta$M15 mutation, producing inactive $\\omega$-fragments. The plasmid carries the lacZ$\\alpha$ coding region. When intact, both peptides assemble into active tetrameric $\\beta$-galactosidase ($\\alpha$-complementation). Insertional cloning disrupts lacZ$\\alpha$, abrogating activity.'
        },
        {
          id: 'viva_trans_2',
          question: 'Why is IPTG used as an inducer rather than lactose in blue-white cloning?',
          options: [
            'IPTG is a non-metabolizable (gratuitous) inducer that binds LacI repressor without being consumed or cleaved by $\\beta$-galactosidase.',
            'IPTG acts as a co-factor that increases ampicillin stability in agar plates.',
            'Lactose is toxic to Escherichia coli at 37°C in minimal medium.',
            'Lactose inhibits bacterial cell division during plasmid replication.'
          ],
          correct: 0,
          explanation: 'Isopropyl $\\beta$-D-1-thiogalactopyranoside (IPTG) contains a sulfur atom that renders it resistant to metabolic degradation by $\\beta$-galactosidase. Its concentration remains constant throughout overnight growth.'
        },
        {
          id: 'viva_trans_3',
          question: 'How do divalent calcium ions ($Ca^{2+}$) render bacterial membranes competent for foreign plasmid DNA uptake?',
          options: [
            'Positively charged $Ca^{2+}$ ions neutralize repulsive electrostatic charges between the negative phosphate backbone of plasmid DNA and the negative lipopolysaccharides (LPS) of the outer membrane.',
            '$Ca^{2+}$ ions digest peptidoglycan polymers, stripping the cell wall to create protoplasts.',
            '$Ca^{2+}$ acts as an ATP analogue driving active transport through TonB receptors.',
            '$Ca^{2+}$ precipitates plasmid DNA into macroscopic crystals that sink onto the bacterial surface.'
          ],
          correct: 0,
          explanation: 'Both bacterial outer membrane lipopolysaccharides and DNA molecules carry strong negative charges. $Ca^{2+}$ shields these charges at low temperatures (0°C), facilitating close membrane-DNA proximity.'
        },
        {
          id: 'viva_trans_4',
          question: 'What causes "satellite colonies" to emerge around large ampicillin-resistant transformants during extended incubation?',
          options: [
            'Secreted $\\beta$-lactamase diffuses into surrounding agar, destroying local ampicillin and permitting non-transformed background cells to proliferate.',
            'The plasmid spreads horizontally across agar by high-frequency bacterial conjugation.',
            'Spontaneous mutations in RNA polymerase occur in aging colonies.',
            'Nutrient depletion triggers sporulation and rapid spore germination.'
          ],
          correct: 0,
          explanation: 'Transformed cells actively secrete periplasmic $\\beta$-lactamase, which hydrolyzes ampicillin in the adjacent microenvironment. Non-transformed ampicillin-sensitive cells can then grow as small satellite colonies.'
        },
        {
          id: 'viva_trans_5',
          question: 'How is Transformation Efficiency ($TE$) mathematically calculated from experimental plating data?',
          options: [
            '$TE = \\frac{\\text{Colonies Counted}}{\\mu\\text{g of Plasmid DNA Plated}} \\times \\text{Dilution Factor}$',
            '$TE = \\text{Total Colonies} \\times \\text{Incubation Time in Hours}$',
            '$TE = \\frac{\\text{Blue Colonies}}{\\text{White Colonies}} \\times 100\\%$',
            '$TE = \\text{Optical Density (OD600)} \\times \\text{Ampicillin Concentration}$'
          ],
          correct: 0,
          explanation: 'Transformation efficiency is defined as transformant colony-forming units (CFU) obtained per microgram of input plasmid DNA (typically $10^6$ to $10^8$ CFU/µg for standard chemical competence).'
        }
      ]
    },
    {
      id: 'bradford-quantification',
      title: 'Spectrophotometric Protein Quantification (Bradford Assay)',
      category: 'Biochemistry & Analytical Methods',
      icon: 'test-tube',
      badge: 'Core Lab',
      duration: '35 mins',
      difficulty: 'Beginner',
      biosafetyLevel: 'BSL-1 (Purified standard proteins & non-hazardous buffers)',
      safetyEquipment: [
        'Nitrile Gloves (Coomassie dye stains skin and fingernails persistently)',
        'Laboratory Coat and Splash-proof Goggles',
        'Fume hood / clean bench for corrosive reagent dispensing'
      ],
      hazardNotice: 'Bradford reagent contains phosphoric acid and ethanol. Avoid skin or ocular contact. Neutralize waste prior to institutional sewer discharge.',
      objectives: [
        'Prepare an accurate standard calibration series of Bovine Serum Albumin (BSA) from 0 to 1.0 mg/mL.',
        'Apply Coomassie Brilliant Blue G-250 dye and observe optical bathochromic shift.',
        'Zero and blank a laboratory UV-Vis spectrophotometer at exactly 595 nm.',
        'Measure standard absorbances ($A_{595}$) and construct a linear regression standard curve ($y = mx + c$).',
        'Interpolate the precise concentration of an unknown cellular protein extract.'
      ],
      steps: [
        {
          stepNumber: 1,
          name: 'BSA Standard Dilution Series Preparation',
          instruction: 'Prepare 6 serial dilutions of BSA standard (Stock: 2.0 mg/mL) in PBS buffer.',
          choices: [
            { id: 'dil_correct', text: 'Prepare standards: 0.0, 0.1, 0.2, 0.4, 0.6, 0.8, and 1.0 mg/mL in duplicate test tubes', correct: true, feedback: 'Correct! This range spans the linear dynamic response region of Coomassie G-250 dye without signal saturation.' },
            { id: 'dil_wrong_range', text: 'Prepare standards: 10, 20, 50, 100, and 200 mg/mL', correct: false, feedback: 'Incorrect! High concentrations far exceed the assay limit (>1.5 mg/mL), causing total dye saturation and precipitation.' }
          ]
        },
        {
          stepNumber: 2,
          name: 'Dye Binding Reaction & Incubation',
          instruction: 'Add Bradford reagent to standards and test sample and incubate for chromogenic complex formation.',
          choices: [
            { id: 'dye_correct', text: 'Add 1.0 mL Bradford reagent to 20 µL sample, mix gently by inversion, and incubate for exactly 5 minutes at room temperature (25°C)', correct: true, feedback: 'Correct! Protein-dye complex forms within 2 minutes and remains stable for ~45–60 minutes in the dark.' },
            { id: 'dye_boil', text: 'Boil samples in Bradford reagent at 100°C for 15 minutes in a dry bath', correct: false, feedback: 'Incorrect! Heating precipitates Coomassie complexes and hydrolyzes proteins, destroying the absorbance signal.' }
          ]
        },
        {
          stepNumber: 3,
          name: 'Spectrophotometer Blanking',
          instruction: 'Configure instrument wavelength and establish zero absorbance reference.',
          choices: [
            { id: 'blank_correct', text: 'Set wavelength to 595 nm, insert cuvette containing 20 µL buffer + 1.0 mL Bradford dye, press ZERO/BLANK', correct: true, feedback: 'Correct! Blanking against buffer + dye subtracts baseline absorbance of unbound dye at 595 nm.' },
            { id: 'blank_water', text: 'Set wavelength to 280 nm and blank with tap water', correct: false, feedback: 'Incorrect! Bradford assay measures Coomassie dye complex at 595 nm, not intrinsic peptide absorption at 280 nm.' }
          ]
        },
        {
          stepNumber: 4,
          name: 'Standard Curve Absorbance Acquisition',
          instruction: 'Read standard absorbances at 595 nm and verify linearity ($R^2 \ge 0.98$).',
          choices: [
            { id: 'read_correct', text: 'Record OD595: 0.0 mg/mL = 0.000 | 0.2 mg/mL = 0.162 | 0.4 mg/mL = 0.318 | 0.6 mg/mL = 0.485 | 0.8 mg/mL = 0.641 | 1.0 mg/mL = 0.804', correct: true, feedback: 'Correct! The readings demonstrate exceptional linear response ($R^2 = 0.999$, slope $m \\approx 0.804$).' },
            { id: 'read_scatter', text: 'Record random values: 0.2 mg/mL = 0.950 | 0.4 mg/mL = 0.120', correct: false, feedback: 'Incorrect! Absorbance must increase monotonically with protein concentration according to Beer-Lambert law.' }
          ]
        },
        {
          stepNumber: 5,
          name: 'Unknown Concentration Interpolation',
          instruction: 'The unknown sample yields $A_{595} = 0.402$. Calculate protein concentration using regression equation $y = 0.804x$.',
          choices: [
            { id: 'calc_correct', text: 'x = 0.402 / 0.804 = 0.50 mg/mL (or 500 µg/mL)', correct: true, feedback: 'Correct! $x = \\frac{y}{m} = \\frac{0.402}{0.804} = 0.50$ mg/mL.' },
            { id: 'calc_wrong', text: 'x = 0.402 * 0.804 = 0.32 mg/mL', correct: false, feedback: 'Incorrect! You multiplied instead of dividing absorbance by the slope.' }
          ]
        }
      ],
      instrumentChecklist: [
        { id: 'uv-vis-spectrophotometer', name: 'UV-Vis Spectrophotometer', required: true },
        { id: 'vortex-mixer', name: 'Mini Vortex Mixer', required: true },
        { id: 'cuvettes', name: 'Optical Polystyrene Cuvettes (1 cm pathlength)', required: true },
        { id: 'micropipette', name: 'Precision Pipettes (P1000 & P20)', required: true }
      ],
      vivaQuestions: [
        {
          id: 'viva_brad_1',
          question: 'What optical spectral shift occurs when Coomassie Brilliant Blue G-250 binds protein in acidic solution?',
          options: [
            'Absorbance maximum shifts from red/brown cationic form (465 nm) to stable anionic unprotonated blue form (595 nm).',
            'Absorbance shifts from ultraviolet (260 nm) to infrared (1200 nm).',
            'Dye emits green luminescence at 520 nm via Stokes shift.',
            'Dye undergoes enzymatic cleavage to produce free aniline at 410 nm.'
          ],
          correct: 0,
          explanation: 'In acidic conditions, free Coomassie dye is doubly protonated (cationic) with an absorbance maximum at 465 nm (reddish-brown). Upon binding basic amino acids (Arg, Lys, His) and aromatic residues, it donates protons and shifts to an unprotonated blue anion with peak absorbance at 595 nm.'
        },
        {
          id: 'viva_brad_2',
          question: 'Which specific amino acid residues in proteins are primarily responsible for Coomassie G-250 dye complexation?',
          options: [
            'Arginine (primary), along with Lysine, Histidine, and hydrophobic aromatic side chains (Phe, Tyr, Trp).',
            'Glycine and Alanine small non-polar side chains.',
            'Cysteine and Methionine disulfide linkages only.',
            'Aspartic acid and Glutamic acid carboxylate ions exclusively.'
          ],
          correct: 0,
          explanation: 'Arginine residues are the primary binding determinants. The guanidino group interacts electrostatically with dye sulfonic acid groups, while van der Waals forces stabilize hydrophobic contacts with aromatic rings.'
        },
        {
          id: 'viva_brad_3',
          question: 'Why are ionic detergents such as Sodium Dodecyl Sulfate (SDS) incompatible with the Bradford assay?',
          options: [
            'Detergents bind competitively to Coomassie dye and cause reagent precipitation or high artificial background absorbance.',
            'SDS hydrolyzes peptide bonds at room temperature.',
            'SDS chelates copper ions required for dye catalysis.',
            'Detergents quench the UV lamp inside the spectrophotometer.'
          ],
          correct: 0,
          explanation: 'Detergents (especially ionic detergents like SDS and high concentrations of Triton X-100) interfere strongly with Bradford dye, binding the dye directly and causing severe precipitation. The BCA (Bicinchoninic Acid) assay is preferred for detergent-rich samples.'
        },
        {
          id: 'viva_brad_4',
          question: 'According to the Beer-Lambert Law ($A = \\epsilon \\cdot b \\cdot c$), what do $\\epsilon$, $b$, and $c$ represent?',
          options: [
            '$\\epsilon$ is molar absorptivity (extinction coefficient), $b$ is optical pathlength (typically 1 cm), and $c$ is analyte concentration.',
            '$\\epsilon$ is dielectric constant, $b$ is buffer pH, and $c$ is speed of light.',
            '$\\epsilon$ is enzyme velocity, $b$ is baseline baseline noise, and $c$ is cuvette volume.',
            '$\\epsilon$ is emission wavelength, $b$ is bandwidth, and $c$ is calibration factor.'
          ],
          correct: 0,
          explanation: 'Beer-Lambert law states that light absorbance ($A = -\\log_{10}(I/I_0)$) is directly proportional to molar extinction coefficient ($\\epsilon$), pathlength of light through the cuvette ($b$), and concentration ($c$).'
        },
        {
          id: 'viva_brad_5',
          question: 'Why must spectrophotometer cuvettes be held exclusively by their frosted or ribbed side faces?',
          options: [
            'Fingerprints, grease, and skin oils on smooth optical faces scatter and absorb light, introducing significant measurement artifacts.',
            'Frosted faces insulate the sample from body heat.',
            'Smooth faces conduct electrical current to the photodiode.',
            'Frosted glass alters the refractive index of the liquid sample.'
          ],
          correct: 0,
          explanation: 'Spectrophotometers pass an optical beam through the two parallel polished transparent windows. Handling polished faces leaves skin lipids that attenuate transmitted light, leading to falsely elevated absorbance readings.'
        }
      ]
    }
  ];

  class BioBuddyVirtualLab {
    constructor() {
      this.experiments = EXPERIMENTS;
      this.activeExperiment = null;
      this.currentStepIndex = 0;
      this.stepDecisions = {};
      this.vivaAnswers = {};
      this.selectedInstruments = new Set();
      this.score = 0;
      this.maxScore = 0;
      this.isCompleted = false;
      this.storageKey = 'biobuddy_virtual_lab_history';
    }

    getExperiments() {
      return this.experiments;
    }

    getExperiment(id) {
      return this.experiments.find(e => e.id === id) || null;
    }

    startExperiment(id) {
      const exp = this.getExperiment(id);
      if (!exp) return false;

      this.activeExperiment = exp;
      this.currentStepIndex = 0;
      this.stepDecisions = {};
      this.vivaAnswers = {};
      this.selectedInstruments = new Set();
      this.isCompleted = false;
      this.score = 0;
      this.maxScore = (exp.steps.length * 10) + (exp.instrumentChecklist.length * 5) + (exp.vivaQuestions.length * 20);

      return true;
    }

    recordStepDecision(stepIndex, choiceId) {
      if (!this.activeExperiment) return null;
      const step = this.activeExperiment.steps[stepIndex];
      if (!step) return null;

      const choice = step.choices.find(c => c.id === choiceId);
      if (!choice) return null;

      this.stepDecisions[stepIndex] = {
        stepIndex,
        stepName: step.name,
        choiceId,
        choiceText: choice.text,
        isCorrect: choice.correct,
        feedback: choice.feedback
      };

      return this.stepDecisions[stepIndex];
    }

    toggleInstrument(instrumentId) {
      if (this.selectedInstruments.has(instrumentId)) {
        this.selectedInstruments.delete(instrumentId);
      } else {
        this.selectedInstruments.add(instrumentId);
      }
      return this.selectedInstruments.has(instrumentId);
    }

    recordVivaAnswer(questionId, selectedOptionIndex) {
      if (!this.activeExperiment) return null;
      const q = this.activeExperiment.vivaQuestions.find(item => item.id === questionId);
      if (!q) return null;

      const isCorrect = selectedOptionIndex === q.correct;
      this.vivaAnswers[questionId] = {
        questionId,
        question: q.question,
        selectedOption: selectedOptionIndex,
        selectedText: q.options[selectedOptionIndex] || '',
        correctOption: q.correct,
        correctText: q.options[q.correct] || '',
        isCorrect,
        explanation: q.explanation
      };

      return this.vivaAnswers[questionId];
    }

    calculateFinalResults() {
      if (!this.activeExperiment) return null;

      let stepScore = 0;
      const stepMax = this.activeExperiment.steps.length * 10;
      Object.values(this.stepDecisions).forEach(d => {
        if (d.isCorrect) stepScore += 10;
      });

      let instrumentScore = 0;
      const instMax = this.activeExperiment.instrumentChecklist.length * 5;
      this.activeExperiment.instrumentChecklist.forEach(inst => {
        if (this.selectedInstruments.has(inst.id)) {
          instrumentScore += 5;
        }
      });

      let vivaScore = 0;
      const vivaMax = this.activeExperiment.vivaQuestions.length * 20;
      Object.values(this.vivaAnswers).forEach(v => {
        if (v.isCorrect) vivaScore += 20;
      });

      const totalScore = stepScore + instrumentScore + vivaScore;
      const totalMax = stepMax + instMax + vivaMax;
      const percentage = Math.round((totalScore / (totalMax || 1)) * 100);

      let grade = 'Needs Practice';
      if (percentage >= 85) grade = 'Distinction (Expert Scholar)';
      else if (percentage >= 70) grade = 'Merit (Competent)';
      else if (percentage >= 50) grade = 'Pass (Satisfactory)';

      const results = {
        experimentId: this.activeExperiment.id,
        experimentTitle: this.activeExperiment.title,
        completedAt: new Date().toISOString(),
        stepScore,
        stepMax,
        instrumentScore,
        instMax,
        vivaScore,
        vivaMax,
        totalScore,
        totalMax,
        percentage,
        grade,
        stepDecisions: this.stepDecisions,
        vivaAnswers: this.vivaAnswers
      };

      this.isCompleted = true;
      this.saveProgress(results);

      return results;
    }

    saveProgress(results) {
      try {
        if (typeof localStorage === 'undefined') return;
        const raw = localStorage.getItem(this.storageKey);
        const history = raw ? JSON.parse(raw) : [];
        history.unshift(results);
        // Keep last 30 attempts
        if (history.length > 30) history.pop();
        localStorage.setItem(this.storageKey, JSON.stringify(history));

        // Sync with Supabase if available and user is authenticated
        if (typeof window !== 'undefined' && window.BioBuddyAuth && window.BioBuddyAuth.client && window.BioBuddyAuth.user) {
          const user = window.BioBuddyAuth.user;
          window.BioBuddyAuth.client
            .from('virtual_lab_progress')
            .upsert({
              user_id: user.id,
              experiment_id: results.experimentId,
              score: results.totalScore,
              max_score: results.totalMax,
              viva_score: results.vivaScore,
              viva_max: results.vivaMax,
              completed_at: results.completedAt,
              updated_at: new Date().toISOString()
            }, { onConflict: 'user_id,experiment_id' })
            .then(() => {})
            .catch(() => {});
        }
      } catch (err) {
        console.warn('[VirtualLab] Could not persist progress:', err.message);
      }
    }

    getHistory() {
      try {
        if (typeof localStorage === 'undefined') return [];
        const raw = localStorage.getItem(this.storageKey);
        return raw ? JSON.parse(raw) : [];
      } catch (_) {
        return [];
      }
    }
  }

  root.BioBuddyVirtualLab = new BioBuddyVirtualLab();

  if (typeof module === 'object' && module.exports) {
    module.exports = {
      BioBuddyVirtualLab,
      instance: root.BioBuddyVirtualLab,
      EXPERIMENTS
    };
  }

})(typeof window !== 'undefined' ? window : globalThis);
