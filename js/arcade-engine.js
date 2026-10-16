/**
 * ==============================================================================
 * BioBuddy - Puzzle Arcade Logic Engine & Interactive Games Suite
 * File: js/arcade-engine.js
 * 
 * 6 Playable Casual Scientific Games:
 * 1. Name Detective (Progressive Clues & Deductive Mystery)
 * 2. Word Search (Interactive Letter Grid with Multi-Theme Packs)
 * 3. Unscramble the Word (Scientific Anagrams with Definition Hints)
 * 4. Match & Connect (2-Column Pair Matching with Visual Connectors)
 * 5. Escape the Lab (5-Stage Scientific Airlock Escape Room Sequence)
 * 6. Daily Puzzle Challenge (Calendar-Seeded Rotating Puzzle with Streak Tracker)
 * 
 * Domains covered:
 * - Fungi, Microbes, Instruments, Chemicals, Elements, Biology, Plants, Animals,
 *   Everyday Vocabulary, and General Knowledge.
 * 
 * Persistence:
 * - Local progress, high scores, XP, and daily streaks saved in localStorage ('biobuddy_arcade_progress').
 * - Zero Gemini API calls required.
 * ==============================================================================
 */

(function () {
  'use strict';

  // --- 1. Sound Synthesizer (Pure Web Audio API, Zero External Assets) ---
  class ArcadeAudio {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    init() {
      if (!this.ctx && typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
    }

    playTone(freq, type = 'sine', duration = 0.12, gainVal = 0.1) {
      if (!this.enabled) return;
      try {
        this.init();
        if (!this.ctx) return;
        if (this.ctx.state === 'suspended') this.ctx.resume();

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
      } catch (e) {
        // Audio policy or headless environment
      }
    }

    click() { this.playTone(600, 'triangle', 0.04, 0.05); }
    success() {
      this.playTone(523.25, 'sine', 0.1, 0.1); // C5
      setTimeout(() => this.playTone(659.25, 'sine', 0.12, 0.1), 80); // E5
      setTimeout(() => this.playTone(783.99, 'sine', 0.25, 0.12), 160); // G5
    }
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, i) => {
        setTimeout(() => this.playTone(freq, 'sine', 0.25, 0.12), i * 110);
      });
    }
    error() {
      this.playTone(220, 'sawtooth', 0.12, 0.08);
      setTimeout(() => this.playTone(180, 'sawtooth', 0.15, 0.08), 100);
    }
    hint() { this.playTone(880, 'sine', 0.15, 0.08); }
  }

  // --- 2. Master Curated Game Datasets ---
  const ARCADE_DATA = {
    // --------------------------------------------------------------------------
    // 1. NAME DETECTIVE (25+ Detailed Entities Across All 9 Domains)
    // --------------------------------------------------------------------------
    nameDetective: [
      {
        id: 'nd_fungi_1',
        name: 'Penicillium chrysogenum',
        aliases: ['penicillium', 'penicillium chrysogenum', 'penicillium notatum'],
        category: 'Fungi',
        difficulty: 'Medium',
        clues: [
          'I am a common mold fungus found in soil, air, and decaying fruit.',
          'Under the microscope, my spore-bearing stalks look like tiny paint brushes.',
          'Alexander Fleming famously noticed that a zone of bacteria was destroyed around me.',
          'I am the famous fungus used to produce the life-saving antibiotic Penicillin.'
        ],
        didYouKnow: 'Penicillium chrysogenum was famously isolated from a moldy cantaloupe in Peoria, Illinois in 1943, yielding 200 times more penicillin than Fleming\'s original strain!'
      },
      {
        id: 'nd_fungi_2',
        name: 'Saccharomyces cerevisiae',
        aliases: ['saccharomyces cerevisiae', 'baker\'s yeast', 'brewers yeast', 'yeast', 'saccharomyces'],
        category: 'Fungi',
        difficulty: 'Easy',
        clues: [
          'I am a single-celled fungus that reproduces by growing small buds.',
          'I ferment sugars anaerobically to produce bubbles of carbon dioxide and alcohol.',
          'Bakers and brewers have used me for thousands of years to bake bread and brew beer.',
          'I am commonly known as Baker\'s Yeast and am a major eukaryotic model organism.'
        ],
        didYouKnow: 'Saccharomyces cerevisiae was the very first eukaryotic organism to have its complete genome sequence determined, in 1996.'
      },
      {
        id: 'nd_fungi_3',
        name: 'Aspergillus niger',
        aliases: ['aspergillus niger', 'aspergillus', 'black mold'],
        category: 'Fungi',
        difficulty: 'Hard',
        clues: [
          'I am a filamentous fungus known as black mold that grows in soil and on damp surfaces.',
          'I have dark brown to black spore heads that look like dandelion puffs.',
          'Industrial factories use large bioreactors of me to make megatons of citric acid for foods and sodas.',
          'I am also widely grown to produce industrial enzymes like pectinase and amylase.'
        ],
        didYouKnow: 'Over 99% of global industrial citric acid used in foods, soft drinks, and pharmaceuticals is fermented using Aspergillus niger.'
      },
      {
        id: 'nd_microbe_1',
        name: 'Escherichia coli',
        aliases: ['escherichia coli', 'e. coli', 'e coli'],
        category: 'Microbes',
        difficulty: 'Easy',
        clues: [
          'I am a common rod-shaped bacterium living naturally in the intestines of humans and animals.',
          'In warm nutrient broth in the lab, my cells can divide and double every 20 minutes.',
          'Scientists used my lac operon to discover the fundamental principles of how genes are turned on and off.',
          'I am the most popular laboratory host used for cloning genes and producing recombinant proteins.'
        ],
        didYouKnow: 'Standard biotechnology laboratory workhorses like DH5-alpha and BL21(DE3) are heavily disabled, non-pathogenic descendants of E. coli strain K-12.'
      },
      {
        id: 'nd_microbe_2',
        name: 'Thermus aquaticus',
        aliases: ['thermus aquaticus', 't. aquaticus', 'thermus'],
        category: 'Microbes',
        difficulty: 'Medium',
        clues: [
          'I am a heat-loving (thermophilic) bacterium discovered in the boiling hot springs of Yellowstone.',
          'I thrive at temperatures between 70°C and 75°C without my proteins breaking down.',
          'My heat-stable DNA polymerase does not get destroyed when water boils at 95°C.',
          'My enzyme (Taq polymerase) made automated PCR amplification of DNA possible.'
        ],
        didYouKnow: 'Taq polymerase retains 50% of its enzymatic activity even after being boiled at 95°C for more than 40 minutes.'
      },
      {
        id: 'nd_microbe_3',
        name: 'Helicobacter pylori',
        aliases: ['helicobacter pylori', 'h. pylori', 'helicobacter'],
        category: 'Microbes',
        difficulty: 'Hard',
        clues: [
          'I am a spiral-shaped bacterium adapted to live inside the extreme acid of the human stomach.',
          'I burrow beneath the protective stomach mucus layer to attach safely to stomach cells.',
          'I make large amounts of the enzyme urease to break down urea into ammonia, neutralizing local stomach acid.',
          'Doctors Barry Marshall and Robin Warren proved that I cause stomach ulcers and gastritis.'
        ],
        didYouKnow: 'Dr. Barry Marshall proved H. pylori caused gastritis by famously drinking a beaker of cultured broth, developing acute gastritis, and curing it with antibiotics!'
      },
      {
        id: 'nd_instrument_1',
        name: 'Autoclave',
        aliases: ['autoclave', 'steam sterilizer'],
        category: 'Instruments',
        difficulty: 'Easy',
        clues: [
          'I am a heavy, pressure-sealed steel chamber used in every biology and hospital lab.',
          'I work like a giant scientific pressure cooker using high-pressure saturated steam.',
          'My standard sterilization setting is 121°C at 15 pounds of pressure (psi) for 15 to 20 minutes.',
          'I completely destroy all living bacteria, fungi, viruses, and tough bacterial spores.'
        ],
        didYouKnow: 'Pressurized steam kills endospores rapidly because moist heat causes irreversible denaturation and coagulation of vital structural proteins.'
      },
      {
        id: 'nd_instrument_2',
        name: 'Spectrophotometer',
        aliases: ['spectrophotometer', 'uv-vis spectrophotometer', 'spectro'],
        category: 'Instruments',
        difficulty: 'Easy',
        clues: [
          'I am an optical instrument that shines beams of light through liquid samples to measure absorption.',
          'I can shine both invisible ultraviolet (UV) light and visible rainbow light through a cuvette.',
          'I calculate sample concentration using the famous Beer-Lambert Law.',
          'Students use me at 260 nm to measure DNA concentration and at 280 nm to measure protein.'
        ],
        didYouKnow: 'Biochemists routinely quantify nucleic acids at 260 nm and aromatic proteins at 280 nm using a spectrophotometer to gauge purity.'
      },
      {
        id: 'nd_instrument_3',
        name: 'Flow Cytometer',
        aliases: ['flow cytometer', 'facs', 'flow cytometry'],
        category: 'Instruments',
        difficulty: 'Medium',
        clues: [
          'I am a laser-based instrument that analyzes thousands of individual suspended cells every second.',
          'I line cells up in a narrow stream of sheath fluid so they pass one-by-one through a laser beam.',
          'I detect how cells scatter light to tell their size (forward scatter) and internal complexity (side scatter).',
          'I can measure fluorescent antibody tags and sort living cells into tubes (FACS).'
        ],
        didYouKnow: 'Modern clinical flow cytometers can simultaneously analyze up to 30 distinct fluorescent parameters on single cells in a fraction of a second.'
      },
      {
        id: 'nd_chemical_1',
        name: 'Ethidium Bromide',
        aliases: ['ethidium bromide', 'etbr'],
        category: 'Chemicals',
        difficulty: 'Easy',
        clues: [
          'I am a fluorescent chemical dye commonly used to see DNA bands in agarose gels.',
          'My flat molecule slips directly between the stacked base pairs of double-stranded DNA.',
          'When an ultraviolet (UV) transilluminator light is turned on, I glow with a bright orange color.',
          'Because I distort DNA and can cause mutations, laboratory students always wear gloves when handling me.'
        ],
        didYouKnow: 'Ethidium bromide fluoresces bright orange at 590 nm when UV transilluminators excite its intercalated rings.'
      },
      {
        id: 'nd_chemical_2',
        name: 'Sodium Dodecyl Sulfate',
        aliases: ['sodium dodecyl sulfate', 'sds', 'sodium lauryl sulfate'],
        category: 'Chemicals',
        difficulty: 'Medium',
        clues: [
          'I am a strong anionic detergent used in protein gel electrophoresis (SDS-PAGE).',
          'When heated with proteins, I unfold their complex 3D shapes into straight, linear chains.',
          'I coat the entire protein chain with a uniform layer of negative charges.',
          'Because all proteins gain equal charge, they travel through the polyacrylamide gel based purely on molecular weight.'
        ],
        didYouKnow: 'In SDS-PAGE, because all proteins are coated in uniform negative charges, their electrophoretic velocity depends solely on molecular sieving.'
      },
      {
        id: 'nd_chemical_3',
        name: 'EDTA',
        aliases: ['edta', 'ethylenediaminetetraacetic acid'],
        category: 'Chemicals',
        difficulty: 'Medium',
        clues: [
          'I am a chelating chemical agent commonly added to DNA storage buffers like TE buffer.',
          'My molecule acts like a chemical claw that firmly binds divalent metal ions like Mg2+ and Ca2+.',
          'By capturing and locking up free magnesium ions, I prevent DNase enzymes from destroying purified DNA.',
          'I protect DNA samples from being broken down by environmental enzymes.'
        ],
        didYouKnow: 'Without EDTA in buffer solutions, trace Mg2+ ions would allow contaminating environmental DNases to rapidly degrade purified plasmid DNA.'
      },
      {
        id: 'nd_element_1',
        name: 'Phosphorus',
        aliases: ['phosphorus', 'p', 'phosphate'],
        category: 'Elements',
        difficulty: 'Easy',
        clues: [
          'I am a chemical element with atomic number 15, essential for all living cells on Earth.',
          'I form the sturdy backbone of DNA and RNA through phosphodiester bonds.',
          'My high-energy bonds in ATP molecules power almost every chemical reaction inside living cells.',
          'Hershey and Chase labeled me with radioactive P-32 to prove that DNA is the true genetic material.'
        ],
        didYouKnow: 'Every human cell contains about one billion molecules of ATP, each carrying three phosphorus atoms that turn over constantly.'
      },
      {
        id: 'nd_element_2',
        name: 'Magnesium',
        aliases: ['magnesium', 'mg'],
        category: 'Elements',
        difficulty: 'Medium',
        clues: [
          'I am an essential metallic element with atomic number 12 and a +2 positive charge (Mg2+).',
          'I sit right at the center of the green chlorophyll molecule that plants use for photosynthesis.',
          'I am the vital cofactor required by DNA polymerase enzymes to synthesize new DNA strands.',
          'In PCR reaction buffers, adding my chloride salt (MgCl2) is necessary for Taq polymerase to function.'
        ],
        didYouKnow: 'DNA polymerase catalytic active sites coordinate two Mg2+ ions to stabilize pentacoordinate transition state intermediates during nucleotide addition.'
      },
      {
        id: 'nd_element_3',
        name: 'Nitrogen',
        aliases: ['nitrogen', 'n'],
        category: 'Elements',
        difficulty: 'Easy',
        clues: [
          'I am a gas that makes up about 78% of the Earth\'s atmosphere as diatomic N2.',
          'I am a vital building block found in all amino acids, peptide bonds, and proteins.',
          'My ring atoms make up the core of nitrogen bases: adenine, thymine, guanine, cytosine, and uracil.',
          'Meselson and Stahl used my heavy isotope (N-15) to prove that DNA copies itself semi-conservatively.'
        ],
        didYouKnow: 'Nitrogenase enzymes in nitrogen-fixing Rhizobia break the stubborn triple bond of N2 using a complex iron-molybdenum cofactor.'
      },
      {
        id: 'nd_plant_1',
        name: 'Arabidopsis thaliana',
        aliases: ['arabidopsis thaliana', 'arabidopsis', 'thale cress'],
        category: 'Plants',
        difficulty: 'Medium',
        clues: [
          'I am a small flowering roadside plant belonging to the mustard (cabbage) family.',
          'I have a tiny, compact genome of only 5 pairs of chromosomes and grow from seed to seed in 6 weeks.',
          'In the year 2000, I became the very first plant species to have my entire genome sequenced.',
          'Plant scientists use me worldwide as the premier model organism for plant genetics and biotechnology.'
        ],
        didYouKnow: 'Arabidopsis is easily transformed with foreign genes using the "floral dip" method: simply dipping developing flower buds into an Agrobacterium suspension!'
      },
      {
        id: 'nd_plant_2',
        name: 'Oryza sativa',
        aliases: ['oryza sativa', 'rice', 'asian rice'],
        category: 'Plants',
        difficulty: 'Easy',
        clues: [
          'I am an essential cereal grass crop that feeds over half of the human population worldwide.',
          'My scientific genus and species name is Oryza sativa.',
          'Biotechnologists engineered "Golden Rice" by adding beta-carotene genes into my edible grains to fight Vitamin A deficiency.',
          'Scientists also engineered flood-tolerant varieties of me that can survive submerged under monsoon floods.'
        ],
        didYouKnow: 'Golden Rice incorporates phytoene synthase from daffodil/maize and crtI carotene desaturase from Pantoea bacterium to combat Vitamin A deficiency.'
      },
      {
        id: 'nd_animal_1',
        name: 'Drosophila melanogaster',
        aliases: ['drosophila melanogaster', 'drosophila', 'fruit fly', 'common fruit fly'],
        category: 'Animals',
        difficulty: 'Easy',
        clues: [
          'I am a tiny 3-millimeter fruit fly with bright red compound eyes, found near ripe fruit.',
          'I have only 4 pairs of chromosomes and reproduce hundreds of offspring in glass vials in two weeks.',
          'Thomas Hunt Morgan used my white-eyed fly mutants to prove that genes reside on chromosomes.',
          'I am the classic animal model organism for genetics, developmental biology, and heredity.'
        ],
        didYouKnow: 'Over 75% of known human disease-causing genes have functional homologues in the humble Drosophila melanogaster genome.'
      },
      {
        id: 'nd_animal_2',
        name: 'Caenorhabditis elegans',
        aliases: ['caenorhabditis elegans', 'c. elegans', 'c elegans', 'nematode'],
        category: 'Animals',
        difficulty: 'Medium',
        clues: [
          'I am a microscopic, transparent soil roundworm (nematode) about 1 millimeter long.',
          'Every adult hermaphrodite worm has an exact, predictable count of exactly 959 body cells.',
          'Scientists traced the complete developmental fate of every single cell from fertilized egg to adult in my body.',
          'Researchers discovered RNA interference (RNAi) using me, leading to a Nobel Prize in Medicine.'
        ],
        didYouKnow: 'In C. elegans development, exactly 131 cells undergo programmed cell death (apoptosis) at precise, invariant timepoints.'
      },
      {
        id: 'nd_vocab_1',
        name: 'Photosynthesis',
        aliases: ['photosynthesis'],
        category: 'Everyday Science',
        difficulty: 'Easy',
        clues: [
          'I am the foundational biological process powering primary productivity in the biosphere.',
          'I convert electromagnetic solar photons, water, and atmospheric carbon dioxide into chemical energy.',
          'My light reactions occur on thylakoid membranes, generating ATP and NADPH while releasing oxygen as a byproduct.',
          'My Calvin cycle utilizes RuBisCO to fix CO2 into 3-phosphoglycerate inside chloroplast stroma.'
        ],
        didYouKnow: 'RuBisCO is believed to be the most abundant single protein on planet Earth, comprising up to 50% of soluble leaf protein!'
      },
      {
        id: 'nd_vocab_2',
        name: 'Osmosis',
        aliases: ['osmosis'],
        category: 'Everyday Science',
        difficulty: 'Easy',
        clues: [
          'I am the passive net diffusion of water molecules across a selectively permeable membrane.',
          'Water moves down its chemical potential gradient, from an area of lower solute concentration to higher solute concentration.',
          'Plant cells rely on my inward pressure against rigid cell walls to maintain mechanical turgor pressure.',
          'In reverse osmosis water purifiers, external mechanical pressure exceeds my threshold to force pure water through a synthetic polymer film.'
        ],
        didYouKnow: 'Peter Agre won the 2003 Nobel Prize in Chemistry for discovering aquaporins—the specialized membrane protein water channels that accelerate osmosis.'
      },
      {
        id: 'nd_vocab_3',
        name: 'Fermentation',
        aliases: ['fermentation', 'anaerobic fermentation'],
        category: 'Everyday Science',
        difficulty: 'Easy',
        clues: [
          'I am an ancient biological pathway that extracts metabolic energy from carbohydrates in the absence of oxygen.',
          'My primary physiological role is to re-oxidize NADH back into NAD+, allowing glycolysis to continue producing ATP.',
          'In human skeletal muscle during strenuous exercise, I convert pyruvate into lactate.',
          'Louis Pasteur famously characterized me as "la vie sans l\'air" (life without air).'
        ],
        didYouKnow: 'Without fermentation to replenish NAD+, glycolysis would stall completely within seconds once cellular NAD+ pools are exhausted.'
      }
    ],

    // --------------------------------------------------------------------------
    // 2. WORD SEARCH PACKS (Curated Grids & Themed Word Lists)
    // --------------------------------------------------------------------------
    wordSearchPacks: [
      {
        id: 'ws_pack_1',
        title: 'Microbial Hunters',
        category: 'Microbes & Fungi',
        difficulty: 'Easy',
        gridSize: 9,
        words: ['BACTERIA', 'FUNGI', 'VIRUS', 'PLASMID', 'SPORE', 'YEAST'],
        // Precomputed balanced grid to ensure 100% solvable layout
        grid: [
          ['B','A','C','T','E','R','I','A','P'],
          ['O','S','P','O','R','E','X','Q','L'],
          ['Y','V','I','R','U','S','Y','M','A'],
          ['E','F','U','N','G','I','Z','W','S'],
          ['A','K','L','M','N','O','P','Q','M'],
          ['S','T','U','V','W','X','Y','Z','I'],
          ['T','A','B','C','D','E','F','G','D'],
          ['H','I','J','K','L','M','N','O','P'],
          ['Q','R','S','T','U','V','W','X','Y']
        ],
        wordPlacements: [
          { word: 'BACTERIA', start: [0,0], end: [0,7], dir: 'H' },
          { word: 'SPORE', start: [1,1], end: [1,5], dir: 'H' },
          { word: 'VIRUS', start: [2,1], end: [2,5], dir: 'H' },
          { word: 'FUNGI', start: [3,1], end: [3,5], dir: 'H' },
          { word: 'YEAST', start: [2,0], end: [6,0], dir: 'V' },
          { word: 'PLASMID', start: [0,8], end: [6,8], dir: 'V' }
        ]
      },
      {
        id: 'ws_pack_2',
        title: 'Laboratory Arsenal',
        category: 'Instruments',
        difficulty: 'Medium',
        gridSize: 10,
        words: ['AUTOCLAVE', 'PIPETTE', 'VORTEX', 'ROTOR', 'SENSOR', 'CUVETTE', 'BALANCE'],
        grid: [
          ['A','U','T','O','C','L','A','V','E','B'],
          ['C','U','V','E','T','T','E','X','Q','A'],
          ['P','I','P','E','T','T','E','Y','M','L'],
          ['V','O','R','T','E','X','Z','W','A','A'],
          ['S','E','N','S','O','R','K','L','M','N'],
          ['R','O','T','O','R','B','C','D','E','C'],
          ['F','G','H','I','J','K','L','M','N','E'],
          ['O','P','Q','R','S','T','U','V','W','X'],
          ['Y','Z','A','B','C','D','E','F','G','H'],
          ['I','J','K','L','M','N','O','P','Q','R']
        ],
        wordPlacements: [
          { word: 'AUTOCLAVE', start: [0,0], end: [0,8], dir: 'H' },
          { word: 'CUVETTE', start: [1,0], end: [1,6], dir: 'H' },
          { word: 'PIPETTE', start: [2,0], end: [2,6], dir: 'H' },
          { word: 'VORTEX', start: [3,0], end: [3,5], dir: 'H' },
          { word: 'SENSOR', start: [4,0], end: [4,5], dir: 'H' },
          { word: 'ROTOR', start: [5,0], end: [5,4], dir: 'H' },
          { word: 'BALANCE', start: [0,9], end: [6,9], dir: 'V' }
        ]
      },
      {
        id: 'ws_pack_3',
        title: 'Chemical Reagents',
        category: 'Chemicals & Elements',
        difficulty: 'Medium',
        gridSize: 10,
        words: ['BUFFER', 'ETHANOL', 'AGAROSE', 'PHOSPHORUS', 'NITROGEN', 'GLUCOSE'],
        grid: [
          ['P','H','O','S','P','H','O','R','U','S'],
          ['N','I','T','R','O','G','E','N','A','B'],
          ['B','U','F','F','E','R','X','Y','Z','C'],
          ['E','T','H','A','N','O','L','K','L','M'],
          ['A','G','A','R','O','S','E','P','Q','R'],
          ['G','L','U','C','O','S','E','U','V','W'],
          ['D','E','F','G','H','I','J','K','L','M'],
          ['N','O','P','Q','R','S','T','U','V','W'],
          ['X','Y','Z','A','B','C','D','E','F','G'],
          ['H','I','J','K','L','M','N','O','P','Q']
        ],
        wordPlacements: [
          { word: 'PHOSPHORUS', start: [0,0], end: [0,9], dir: 'H' },
          { word: 'NITROGEN', start: [1,0], end: [1,7], dir: 'H' },
          { word: 'BUFFER', start: [2,0], end: [2,5], dir: 'H' },
          { word: 'ETHANOL', start: [3,0], end: [3,6], dir: 'H' },
          { word: 'AGAROSE', start: [4,0], end: [4,6], dir: 'H' },
          { word: 'GLUCOSE', start: [5,0], end: [5,6], dir: 'H' }
        ]
      },
      {
        id: 'ws_pack_4',
        title: 'Molecular Blueprint',
        category: 'Biology & Genetics',
        difficulty: 'Hard',
        gridSize: 11,
        words: ['GENOME', 'PROTEIN', 'CODON', 'LIGASE', 'PRIMER', 'EXON', 'INTRON', 'MUTATION'],
        grid: [
          ['M','U','T','A','T','I','O','N','A','B','C'],
          ['P','R','O','T','E','I','N','X','Y','Z','D'],
          ['G','E','N','O','M','E','K','L','M','N','O'],
          ['L','I','G','A','S','E','P','Q','R','S','T'],
          ['P','R','I','M','E','R','U','V','W','X','Y'],
          ['C','O','D','O','N','A','B','C','D','E','F'],
          ['I','N','T','R','O','N','G','H','I','J','K'],
          ['E','X','O','N','L','M','N','O','P','Q','R'],
          ['S','T','U','V','W','X','Y','Z','A','B','C'],
          ['D','E','F','G','H','I','J','K','L','M','N'],
          ['O','P','Q','R','S','T','U','V','W','X','Y']
        ],
        wordPlacements: [
          { word: 'MUTATION', start: [0,0], end: [0,7], dir: 'H' },
          { word: 'PROTEIN', start: [1,0], end: [1,6], dir: 'H' },
          { word: 'GENOME', start: [2,0], end: [2,5], dir: 'H' },
          { word: 'LIGASE', start: [3,0], end: [3,5], dir: 'H' },
          { word: 'PRIMER', start: [4,0], end: [4,5], dir: 'H' },
          { word: 'CODON', start: [5,0], end: [5,4], dir: 'H' },
          { word: 'INTRON', start: [6,0], end: [6,5], dir: 'H' },
          { word: 'EXON', start: [7,0], end: [7,3], dir: 'H' }
        ]
      }
    ],

    // --------------------------------------------------------------------------
    // 3. UNSCRAMBLE THE WORD (25+ Words with Scientific Definitions)
    // --------------------------------------------------------------------------
    unscrambleWords: [
      {
        id: 'uns_1',
        word: 'YEAST',
        category: 'Fungi',
        difficulty: 'Easy',
        definition: 'Unicellular fungus that ferments sugar into alcohol and carbon dioxide.'
      },
      {
        id: 'uns_2',
        word: 'SPORE',
        category: 'Fungi & Microbes',
        difficulty: 'Easy',
        definition: 'Dormant reproductive cell capable of surviving extreme heat and desiccation.'
      },
      {
        id: 'uns_3',
        word: 'ENZYME',
        category: 'Biology',
        difficulty: 'Easy',
        definition: 'Biological catalyst that lowers activation energy without being consumed.'
      },
      {
        id: 'uns_4',
        word: 'PRIMER',
        category: 'Biotechnology',
        difficulty: 'Easy',
        definition: 'Short single-stranded oligonucleotide necessary to initiate DNA synthesis.'
      },
      {
        id: 'uns_5',
        word: 'PLASMID',
        category: 'Microbes & Genetics',
        difficulty: 'Medium',
        definition: 'Extrachromosomal, circular double-stranded DNA molecule used as a cloning vector.'
      },
      {
        id: 'uns_6',
        word: 'AUTOCLAVE',
        category: 'Instruments',
        difficulty: 'Medium',
        definition: 'Chamber utilizing high-pressure saturated steam at 121°C for complete sterilization.'
      },
      {
        id: 'uns_7',
        word: 'AGAROSE',
        category: 'Chemicals',
        difficulty: 'Medium',
        definition: 'Polysaccharide derived from seaweed used to cast electrophoretic gel matrices.'
      },
      {
        id: 'uns_8',
        word: 'NITROGEN',
        category: 'Elements',
        difficulty: 'Medium',
        definition: 'Essential element present in all amino acids and nucleobases.'
      },
      {
        id: 'uns_9',
        word: 'RIBOSOME',
        category: 'Cell Biology',
        difficulty: 'Medium',
        definition: 'Ribonucleoprotein complex that translates mRNA into polypeptide sequences.'
      },
      {
        id: 'uns_10',
        word: 'OSMOSIS',
        category: 'Everyday Science',
        difficulty: 'Medium',
        definition: 'Net movement of water across a semipermeable membrane down its water potential.'
      },
      {
        id: 'uns_11',
        word: 'BACTERIA',
        category: 'Microbes',
        difficulty: 'Medium',
        definition: 'Single-celled prokaryotic microorganisms lacking a membrane-bound nucleus.'
      },
      {
        id: 'uns_12',
        word: 'SPECTROPHOTOMETER',
        category: 'Instruments',
        difficulty: 'Hard',
        definition: 'Optical instrument that measures light absorbance across monochromatic wavelengths.'
      },
      {
        id: 'uns_13',
        word: 'CENTRIFUGATION',
        category: 'Instruments',
        difficulty: 'Hard',
        definition: 'Process of separating particles from solution according to size and density via centrifugal field.'
      },
      {
        id: 'uns_14',
        word: 'ELECTROPHORESIS',
        category: 'Biotechnology',
        difficulty: 'Hard',
        definition: 'Migration of charged macromolecules through a molecular sieve matrix under an electric field.'
      },
      {
        id: 'uns_15',
        word: 'PHOTOSYNTHESIS',
        category: 'Plants & General Knowledge',
        difficulty: 'Hard',
        definition: 'Biochemical pathway converting light energy into chemical energy stored in glucose.'
      },
      {
        id: 'uns_16',
        word: 'IMMUNOGLOBULIN',
        category: 'Immunology',
        difficulty: 'Hard',
        definition: 'Y-shaped glycoprotein antibody secreted by plasma B-cells to neutralize antigens.'
      },
      {
        id: 'uns_17',
        word: 'CHROMATOGRAPHY',
        category: 'Biotechnology',
        difficulty: 'Hard',
        definition: 'Technique for separating mixture components based on differential distribution between mobile and stationary phases.'
      },
      {
        id: 'uns_18',
        word: 'FERMENTATION',
        category: 'Microbiology',
        difficulty: 'Hard',
        definition: 'Anaerobic metabolic pathway regenerating NAD+ from NADH by converting pyruvate to alcohol or acid.'
      }
    ],

    // --------------------------------------------------------------------------
    // 4. MATCH & CONNECT (8 Rich Pairs Across Categories)
    // --------------------------------------------------------------------------
    matchSets: [
      {
        id: 'ms_instruments',
        title: 'Laboratory Instruments & Operational Principles',
        category: 'Instruments',
        pairs: [
          {
            term: 'Spectrophotometer',
            principle: 'Measures optical absorbance according to Beer-Lambert Law (A = ε·c·l)'
          },
          {
            term: 'Autoclave',
            principle: 'Saturated steam sterilization under pressure at 121°C and 15 psi'
          },
          {
            term: 'Flow Cytometer',
            principle: 'Hydrodynamic cell alignment with multi-angle laser scatter & fluorescence'
          },
          {
            term: 'Agarose Gel Unit',
            principle: 'Size-based molecular sieving of negative nucleic acids toward positive anode'
          },
          {
            term: 'Centrifuge',
            principle: 'Radial sedimentation driven by high relative centrifugal force (RCF)'
          },
          {
            term: 'CO2 Incubator',
            principle: 'Maintains 37°C and 5% CO2 to equilibrate carbonic acid-bicarbonate buffer'
          }
        ]
      },
      {
        id: 'ms_microbes',
        title: 'Microorganisms & Industrial Applications',
        category: 'Microbes & Fungi',
        pairs: [
          {
            term: 'Saccharomyces cerevisiae',
            principle: 'Bioethanol production, brewing fermentation, and recombinant insulin'
          },
          {
            term: 'Penicillium chrysogenum',
            principle: 'Industrial fermentation of beta-lactam Penicillin antibiotics'
          },
          {
            term: 'Thermus aquaticus',
            principle: 'Source of thermostable Taq DNA polymerase for automated PCR'
          },
          {
            term: 'Aspergillus niger',
            principle: 'Global industrial synthesis of citric acid and glucoamylase'
          },
          {
            term: 'Escherichia coli',
            principle: 'Standard bacterial cloning host for recombinant protein expression'
          },
          {
            term: 'Bacillus thuringiensis',
            principle: 'Production of insecticidal Cry delta-endotoxin crystal proteins'
          }
        ]
      },
      {
        id: 'ms_chemicals',
        title: 'Biochemical Reagents & Laboratory Functions',
        category: 'Chemicals',
        pairs: [
          {
            term: 'Ethidium Bromide',
            principle: 'Intercalates between DNA base pairs and fluoresces under UV illumination'
          },
          {
            term: 'Sodium Dodecyl Sulfate (SDS)',
            principle: 'Denatures proteins and confers uniform negative charge-to-mass ratio'
          },
          {
            term: 'EDTA',
            principle: 'Hexadentate chelator that sequesters divalent Mg2+ ions to inactivate DNases'
          },
          {
            term: 'Coomassie Brilliant Blue',
            principle: 'Stains total proteins by binding basic amino acids, shifting absorbance to 595 nm'
          },
          {
            term: 'Tris Buffer',
            principle: 'Maintains stable physiological pH 7.5 to 8.5 during nucleic acid handling'
          },
          {
            term: 'Formaldehyde',
            principle: 'Covalently cross-links proteins and nucleic acids for tissue fixation'
          }
        ]
      },
      {
        id: 'ms_elements',
        title: 'Chemical Elements & Biochemical Roles',
        category: 'Elements',
        pairs: [
          {
            term: 'Phosphorus',
            principle: 'Forms phosphodiester nucleic acid backbone and high-energy ATP bonds'
          },
          {
            term: 'Nitrogen',
            principle: 'Core atom in peptide amine groups and heterocyclic purine/pyrimidine rings'
          },
          {
            term: 'Magnesium',
            principle: 'Essential catalytic cofactor coordinating phosphates in DNA polymerases'
          },
          {
            term: 'Iron',
            principle: 'Central coordination metal in hemoglobin heme and electron transport cytochromes'
          },
          {
            term: 'Calcium',
            principle: 'Intracellular secondary messenger and structural stabilizer of cell walls'
          },
          {
            term: 'Zinc',
            principle: 'Structural coordination atom in DNA-binding zinc finger transcription factors'
          }
        ]
      },
      {
        id: 'ms_models',
        title: 'Model Organisms & Cardinal Discoveries',
        category: 'Plants & Animals',
        pairs: [
          {
            term: 'Arabidopsis thaliana',
            principle: 'ABC model of floral organ development and first plant genome sequence'
          },
          {
            term: 'Drosophila melanogaster',
            principle: 'Chromosomal sex linkage, genetic mapping, and Hox embryonic development'
          },
          {
            term: 'Caenorhabditis elegans',
            principle: 'Programmed cell death (apoptosis) cell lineages and RNA interference (RNAi)'
          },
          {
            term: 'Danio rerio (Zebrafish)',
            principle: 'Optical tracking of vertebrate embryogenesis in transparent living embryos'
          },
          {
            term: 'Mus musculus (Mouse)',
            principle: 'Mammalian transgenics, knockout gene models, and monoclonal antibodies'
          },
          {
            term: 'Oryza sativa (Rice)',
            principle: 'Monocot cereal genetics and biofortification through Golden Rice'
          }
        ]
      },
      {
        id: 'ms_everyday',
        title: 'Everyday Phenomena & Scientific Explanations',
        category: 'Everyday Science',
        pairs: [
          {
            term: 'Curdling of Milk',
            principle: 'Acidic lactic acid precipitation of casein proteins at isoelectric point pH 4.6'
          },
          {
            term: 'Rising of Bread Dough',
            principle: 'Anaerobic CO2 gas production by baker\'s yeast trapped in gluten matrix'
          },
          {
            term: 'Browning of Sliced Apples',
            principle: 'Enzymatic oxidation of polyphenols by polyphenol oxidase (PPO) in air'
          },
          {
            term: 'Tears when Slicing Onions',
            principle: 'Release of volatile syn-propanethial-S-oxide stimulating corneal lacrimal glands'
          },
          {
            term: 'Muscle Fatigue after Sprinting',
            principle: 'Rapid anaerobic glycolysis leading to H+ accumulation and intracellular acidosis'
          },
          {
            term: 'Wilt of Plant Leaves in Drought',
            principle: 'Loss of cellular water potential and osmotic turgor pressure against cell walls'
          }
        ]
      }
    ],

    // --------------------------------------------------------------------------
    // 5. ESCAPE THE LAB (5 Sequential Scientific Station Puzzles)
    // --------------------------------------------------------------------------
    escapeRooms: [
      {
        id: 'lab_escape_alpha',
        title: 'Bio-Containment Level 2 Emergency Lockout',
        briefing: 'Warning: A biosafety pressure imbalance has sealed the laboratory doors! To override the emergency containment seals and unlock the exit airlock, you must calibrate and bypass 5 scientific security stations.',
        stations: [
          {
            stationNumber: 1,
            title: 'Station 1: Ultra-Cold Chemical Vault Padlock',
            location: '-80°C Cryogenic Freezer Console',
            scenario: 'The digital vault contains the containment override keycard. The security lock requires the 6-letter acronym representing the six cardinal biological macroelements that constitute over 96% of living matter: Carbon (C), Hydrogen (H), Oxygen (O), Nitrogen (N), Phosphorus (P), Sulfur (S).',
            prompt: 'Enter the universally recognized 6-letter macroelement formula code:',
            answer: 'CHNOPS',
            acceptableAnswers: ['CHNOPS', 'CHONPS'],
            hint: 'Think of the standard six-letter mnemonic for Carbon, Hydrogen, Nitrogen, Oxygen, Phosphorus, Sulfur (CHNOPS).',
            explanation: 'CHNOPS represents Carbon, Hydrogen, Nitrogen, Oxygen, Phosphorus, and Sulfur—the primary chemical building blocks of all biological life.'
          },
          {
            stationNumber: 2,
            title: 'Station 2: Thermophilic Incubator Calibration',
            location: 'Geothermal Shaker Unit',
            scenario: 'The incubator cooling cycle is locked. To stabilize the chamber and prevent thermal trip, enter the optimum reaction elongation temperature (in degrees Celsius, integer only) for Thermus aquaticus DNA polymerase (Taq Polymerase) during standard PCR cycles.',
            prompt: 'Enter the standard PCR extension/elongation temperature in °C:',
            answer: '72',
            acceptableAnswers: ['72', '72°C', '72C'],
            hint: 'PCR cycles denature at 94°C–95°C, anneal at 55°C–65°C, and extend at this specific temperature between 70°C and 74°C.',
            explanation: '72°C is the optimal enzymatic operating temperature for Taq DNA polymerase during standard thermal cycling extension.'
          },
          {
            stationNumber: 3,
            title: 'Station 3: Microcentrifuge Dynamic Counterbalance',
            location: 'High-Speed Microfuge Rotor',
            scenario: 'The centrifuge rotor was stopped mid-spin, triggering vibration safety locks. A tube is currently loaded at Hole #3 in a standard 12-hole circular rotor (wells numbered 1 to 12 consecutively clockwise). To achieve dynamic rotational balance, in which opposing well number must the balance tube be placed?',
            prompt: 'Enter the opposite rotor well number to balance Well #3:',
            answer: '9',
            acceptableAnswers: ['9', 'WELL 9', 'HOLE 9', '#9'],
            hint: 'In a 12-hole rotor, opposing tubes must be 180 degrees opposite (Add 6 to well #3: 3 + 6 = ?).',
            explanation: 'In a 12-hole rotor, tubes are balanced diametrically opposite (180°), so Hole 3 is balanced exactly by Hole 9 (3 + 6 = 9).'
          },
          {
            stationNumber: 4,
            title: 'Station 4: Genetic Terminal Base-Pair Decoder',
            location: 'Central DNA Sequencer Terminal',
            scenario: 'The laboratory airlock keypad presents a single-stranded restriction endonuclease sticky end: 5\'-A-A-T-T-3\'. Enter the antiparallel complementary DNA sequence, read from 5\' to 3\':',
            prompt: 'Enter the complementary sequence in the 5\' to 3\' direction:',
            answer: 'AATT',
            acceptableAnswers: ['AATT', '5\'-AATT-3\'', '5-AATT-3'],
            hint: 'The complement to 5\'-AATT-3\' read 3\' to 5\' is 3\'-TTAA-5\'. When written 5\' to 3\', it is self-complementary (palindromic EcoRI recognition sequence!).',
            explanation: 'Because the sequence 5\'-AATT-3\' is palindromic, its Watson-Crick antiparallel complement (5\'-A-A-T-T-3\') is identical!'
          },
          {
            stationNumber: 5,
            title: 'Station 5: Master Decontamination Neutralizer',
            location: 'Airlock Neutralization Shower Control',
            scenario: 'The airlock requires chemical neutralization of an acetic acid buffer (pKa = 4.76). According to the Henderson-Hasselbalch equation [pH = pKa + log([A-]/[HA])], when the concentration of conjugate base [A-] equals the weak acid [HA], what is the exact pH of the solution?',
            prompt: 'Enter the buffer pH when [Conjugate Base] = [Weak Acid]:',
            answer: '4.76',
            acceptableAnswers: ['4.76', 'PH 4.76', '4.8', 'PKA'],
            hint: 'When [A-] / [HA] = 1, log(1) equals zero, meaning pH equals pKa (4.76).',
            explanation: 'According to Henderson-Hasselbalch, when [A-] = [HA], log(1) = 0, so pH = pKa = 4.76.'
          }
        ]
      }
    ]
  };

  // --- 3. Arcade State & Local Persistence Manager ---
  class BioBuddyArcadeManager {
    constructor() {
      this.storageKey = 'biobuddy_arcade_progress';
      this.audio = new ArcadeAudio();
      this.state = this.loadState();
      this.activeGame = null;
      this.gameState = {};
    }

    loadState() {
      const defaultState = {
        totalXp: 0,
        dailyStreak: 0,
        lastDailyDate: null,
        soundEnabled: true,
        gamesPlayed: {
          nameDetective: 0,
          wordSearch: 0,
          unscramble: 0,
          matchConnect: 0,
          escapeLab: 0,
          dailyChallenge: 0
        },
        highScores: {
          nameDetective: 0,
          wordSearch: 0,
          unscramble: 0,
          matchConnect: 0,
          escapeLab: 0,
          dailyChallenge: 0
        },
        completedEscapes: 0,
        unlockedAchievements: []
      };

      if (typeof window === 'undefined' || !window.localStorage) {
        return defaultState;
      }

      try {
        const raw = window.localStorage.getItem(this.storageKey);
        if (!raw) return defaultState;
        const parsed = JSON.parse(raw);
        return { ...defaultState, ...parsed };
      } catch (e) {
        console.warn('[Arcade] Could not read local progress:', e);
        return defaultState;
      }
    }

    saveState() {
      if (typeof window === 'undefined' || !window.localStorage) return;
      try {
        window.localStorage.setItem(this.storageKey, JSON.stringify(this.state));
        this.syncWithProfileGamification();
      } catch (e) {
        console.warn('[Arcade] Could not save progress:', e);
      }
    }

    syncWithProfileGamification() {
      if (typeof window !== 'undefined' && window.BioBuddyGamification && typeof window.BioBuddyGamification.addXp === 'function') {
        // Gamification bridge
      }
    }

    addXp(amount, gameKey) {
      this.state.totalXp += amount;
      if (gameKey && this.state.gamesPlayed[gameKey] !== undefined) {
        this.state.gamesPlayed[gameKey] += 1;
      }
      this.saveState();
      this.updateHubStats();
    }

    toggleSound() {
      this.state.soundEnabled = !this.state.soundEnabled;
      this.audio.enabled = this.state.soundEnabled;
      this.saveState();
      return this.state.soundEnabled;
    }

    getDailyDateString() {
      return new Date().toISOString().slice(0, 10);
    }

    checkDailyStatus() {
      const today = this.getDailyDateString();
      const isCompletedToday = this.state.lastDailyDate === today;

      // Check yesterday for streak continuity
      const todayDate = new Date(today + 'T00:00:00Z');
      const yesterday = new Date(todayDate.getTime() - 86400000).toISOString().slice(0, 10);
      const isStreakActive = this.state.lastDailyDate === today || this.state.lastDailyDate === yesterday;

      return {
        today,
        isCompletedToday,
        streak: isStreakActive ? (this.state.dailyStreak || 0) : 0
      };
    }

    recordDailyCompletion(xpReward = 200) {
      const today = this.getDailyDateString();
      if (this.state.lastDailyDate === today) {
        return { alreadyCompleted: true, streak: this.state.dailyStreak };
      }

      const todayDate = new Date(today + 'T00:00:00Z');
      const yesterday = new Date(todayDate.getTime() - 86400000).toISOString().slice(0, 10);
      if (this.state.lastDailyDate === yesterday) {
        this.state.dailyStreak = (this.state.dailyStreak || 0) + 1;
      } else {
        this.state.dailyStreak = 1;
      }

      this.state.lastDailyDate = today;
      this.addXp(xpReward, 'dailyChallenge');
      return { alreadyCompleted: false, streak: this.state.dailyStreak, xpReward };
    }

    updateHubStats() {
      if (typeof document === 'undefined') return;
      const xpEl = document.getElementById('arcadeTotalXp');
      const streakEl = document.getElementById('arcadeDailyStreak');
      const playedEl = document.getElementById('arcadeTotalPlayed');

      if (xpEl) xpEl.textContent = `${this.state.totalXp} XP`;
      if (streakEl) streakEl.textContent = `${this.state.dailyStreak || 0} Days`;
      if (playedEl) {
        const total = Object.values(this.state.gamesPlayed || {}).reduce((a, b) => a + b, 0);
        playedEl.textContent = total;
      }
    }
  }

  // --- 4. Game Engine Implementation ---
  class BioBuddyArcade {
    constructor() {
      this.data = ARCADE_DATA;
      this.manager = new BioBuddyArcadeManager();
      this.activeGameId = null;
      this.gameSession = null;
    }

    init() {
      this.manager.updateHubStats();
      this.setupDOMEventHandlers();
    }

    initOrResume(gameId) {
      this.init();
      if (gameId && gameId !== 'lobby') {
        this.launchGame(gameId);
      } else {
        this.showLobby();
      }
    }

    showLobby() {
      this.activeGameId = null;
      const lobby = document.getElementById('arcadeLobbyView');
      const arena = document.getElementById('arcadeGameArena');
      if (lobby) lobby.style.display = 'block';
      if (arena) {
        arena.style.display = 'none';
        arena.innerHTML = '';
      }
      this.manager.updateHubStats();
      try {
        if (window.history && typeof window.history.replaceState === 'function') {
          if (window.location.hash !== '#arcade' && window.location.hash !== '#puzzle-arcade') {
            window.history.replaceState(null, '', '#arcade');
          }
        }
      } catch (e) {}
    }

    launchGame(gameId) {
      this.activeGameId = gameId;
      const lobby = document.getElementById('arcadeLobbyView');
      const arena = document.getElementById('arcadeGameArena');
      if (lobby) lobby.style.display = 'none';
      if (arena) {
        arena.style.display = 'block';
        arena.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      switch (gameId) {
        case 'nameDetective':
          this.initNameDetective();
          break;
        case 'unscramble':
          this.initUnscramble();
          break;
        case 'matchConnect':
          this.initMatchConnect();
          break;
        case 'escapeLab':
          this.initEscapeLab();
          break;
        case 'dailyChallenge':
          this.initDailyChallenge();
          break;
        default:
          this.showLobby();
      }
    }

    // --------------------------------------------------------------------------
    // GAME 1: NAME DETECTIVE LOGIC
    // --------------------------------------------------------------------------
    initNameDetective(presetIndex = null) {
      const items = this.data.nameDetective;
      const idx = presetIndex !== null ? presetIndex : Math.floor(Math.random() * items.length);
      const item = items[idx];

      this.gameSession = {
        item,
        revealedClues: 1,
        revealedLetters: new Set(),
        maxPoints: 500,
        solved: false,
        givenUp: false
      };

      this.renderNameDetectiveUI();
    }

    renderNameDetectiveUI() {
      const arena = document.getElementById('arcadeGameArena');
      if (!arena) return;

      const session = this.gameSession;
      const item = session.item;

      // Calculate displayed mystery masked name (e.g. "_ _ _ _ _ _ _")
      const maskedLetters = item.name.split('').map((char, i) => {
        if (char === ' ' || char === '.' || char === '-' || char === '\'') return char;
        if (session.solved || session.givenUp || session.revealedLetters.has(i)) {
          return char;
        }
        return '_';
      }).join(' ');

      arena.innerHTML = `
        <div class="arcade-game-container">
          <div class="arcade-header-bar">
            <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
              &larr; Back to Arcade Lobby
            </button>
            <div class="arcade-title-group">
              <span class="arcade-badge-mode"><i data-lucide="search" class="btn-icon"></i> Name Detective</span>
              <span class="arcade-tag-cat">${item.category} • ${item.difficulty}</span>
            </div>
            <div class="arcade-score-badge">
              Max XP: <span id="ndCurrentPoints">${Math.max(100, session.maxPoints - (session.revealedClues - 1) * 100 - session.revealedLetters.size * 50)}</span>
            </div>
          </div>

          <div class="nd-mystery-box">
            <div class="nd-mystery-avatar"><i data-lucide="search" style="width:36px; height:36px;"></i></div>
            <h2 class="nd-mystery-mask">${maskedLetters}</h2>
            <p class="nd-category-hint">Category: <strong>${item.category}</strong></p>
          </div>

          <div class="nd-clues-wrapper">
            <h3 style="font-size:1.05rem; font-weight:700; color:var(--text-main); margin-bottom:0.75rem;">
              Deductive Clues Revealed (${session.revealedClues} of ${item.clues.length}):
            </h3>
            <div class="nd-clues-list">
              ${item.clues.slice(0, session.revealedClues).map((clue, idx) => `
                <div class="nd-clue-card">
                  <span class="nd-clue-number">Clue #${idx + 1}</span>
                  <p class="nd-clue-text">${clue}</p>
                </div>
              `).join('')}
            </div>

            ${session.revealedClues < item.clues.length && !session.solved && !session.givenUp ? `
              <div style="margin-top:0.75rem;">
                <button type="button" class="rf-preset-btn" id="ndNextClueBtn">
                  <i data-lucide="lightbulb" class="btn-icon"></i> Request Next Clue (-100 Max Pts)
                </button>
                <button type="button" class="rf-preset-btn" id="ndRevealLetterBtn">
                  <i data-lucide="type" class="btn-icon"></i> Reveal a Letter (-50 Max Pts)
                </button>
              </div>
            ` : ''}
          </div>

          ${!session.solved && !session.givenUp ? `
            <form class="nd-guess-form" id="ndGuessForm">
              <input 
                type="text" 
                id="ndGuessInput" 
                placeholder="Type your guess here (e.g. ${item.name.slice(0, 3)}...)" 
                autocomplete="off" 
                required 
              />
              <button type="submit" class="rf-search-btn">
                <span>Submit Deduction</span>
                <span>&rarr;</span>
              </button>
              <button type="button" class="rf-preset-btn" id="ndGiveUpBtn" style="padding:0.75rem 1rem;">
                Reveal Answer
              </button>
            </form>
            <div id="ndFeedbackMessage" style="margin-top:0.5rem; font-weight:700;"></div>
          ` : ''}

          ${session.solved ? `
            <div class="arcade-victory-banner">
              <div style="display:flex; justify-content:center; margin-bottom:0.5rem;"><i data-lucide="trophy" style="width:48px; height:48px; color:var(--color-amber);"></i></div>
              <h3 style="font-size:1.4rem; font-weight:800; color:var(--color-primary); margin-bottom:0.25rem;">
                Brilliant Deduction! Correct: ${item.name}
              </h3>
              <p style="font-size:0.92rem; color:var(--text-secondary); margin-bottom:1rem;">
                ${item.didYouKnow}
              </p>
              <div style="display:flex; justify-content:center; gap:0.75rem;">
                <button type="button" class="rf-search-btn" id="ndNextMysteryBtn">
                  Play Next Mystery &rarr;
                </button>
                <button type="button" class="back-btn arcade-lobby-back-btn" id="ndLobbyReturnBtn">
                  Return to Lobby
                </button>
              </div>
            </div>
          ` : ''}

          ${session.givenUp ? `
            <div class="arcade-victory-banner" style="border-color:#f59e0b; background:#fffbeb;">
              <h3 style="font-size:1.25rem; font-weight:800; color:#b45309; margin-bottom:0.25rem;">
                The Mystery Entity was: ${item.name}
              </h3>
              <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:1rem;">
                ${item.didYouKnow}
              </p>
              <div style="display:flex; justify-content:center; gap:0.75rem;">
                <button type="button" class="rf-search-btn" id="ndNextMysteryBtn">
                  Try Another Mystery &rarr;
                </button>
                <button type="button" class="back-btn arcade-lobby-back-btn" id="ndLobbyReturnBtn">
                  Return to Lobby
                </button>
              </div>
            </div>
          ` : ''}
        </div>
      `;

      if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);
      this.wireNameDetectiveEvents();
    }

    wireNameDetectiveEvents() {
      const backBtn = document.getElementById('arcadeBackToLobbyBtn');
      const lobbyBtn = document.getElementById('ndLobbyReturnBtn');
      if (backBtn) backBtn.addEventListener('click', () => this.showLobby());
      if (lobbyBtn) lobbyBtn.addEventListener('click', () => this.showLobby());

      const nextClueBtn = document.getElementById('ndNextClueBtn');
      if (nextClueBtn) {
        nextClueBtn.addEventListener('click', () => {
          this.manager.audio.hint();
          this.gameSession.revealedClues = Math.min(this.gameSession.item.clues.length, this.gameSession.revealedClues + 1);
          this.renderNameDetectiveUI();
        });
      }

      const revealLetterBtn = document.getElementById('ndRevealLetterBtn');
      if (revealLetterBtn) {
        revealLetterBtn.addEventListener('click', () => {
          const item = this.gameSession.item;
          const unrevealedIndices = [];
          for (let i = 0; i < item.name.length; i++) {
            const char = item.name[i];
            if (char !== ' ' && char !== '.' && char !== '-' && !this.gameSession.revealedLetters.has(i)) {
              unrevealedIndices.push(i);
            }
          }
          if (unrevealedIndices.length > 0) {
            this.manager.audio.hint();
            const pick = unrevealedIndices[Math.floor(Math.random() * unrevealedIndices.length)];
            this.gameSession.revealedLetters.add(pick);
            this.renderNameDetectiveUI();
          }
        });
      }

      const giveUpBtn = document.getElementById('ndGiveUpBtn');
      if (giveUpBtn) {
        giveUpBtn.addEventListener('click', () => {
          this.gameSession.givenUp = true;
          this.renderNameDetectiveUI();
        });
      }

      const nextMysteryBtn = document.getElementById('ndNextMysteryBtn');
      if (nextMysteryBtn) {
        nextMysteryBtn.addEventListener('click', () => this.initNameDetective());
      }

      const form = document.getElementById('ndGuessForm');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const input = document.getElementById('ndGuessInput');
          const guess = (input ? input.value : '').trim().toLowerCase();
          const item = this.gameSession.item;

          // Normalize strings (strip dots, dashes, spaces)
          const normGuess = guess.replace(/[^a-z0-9]/g, '');
          const normName = item.name.toLowerCase().replace(/[^a-z0-9]/g, '');
          const aliasMatches = (item.aliases || []).some((a) => a.toLowerCase().replace(/[^a-z0-9]/g, '') === normGuess);

          const isCorrect = normGuess === normName || aliasMatches;

          if (isCorrect) {
            this.manager.audio.fanfare();
            this.gameSession.solved = true;
            const pts = Math.max(100, this.gameSession.maxPoints - (this.gameSession.revealedClues - 1) * 100 - this.gameSession.revealedLetters.size * 50);
            this.manager.addXp(pts, 'nameDetective');
            this.renderNameDetectiveUI();
          } else {
            this.manager.audio.error();
            const msg = document.getElementById('ndFeedbackMessage');
            if (msg) {
              msg.innerHTML = `<span style="color:#ef4444; display:flex; align-items:center; gap:0.4rem;"><i data-lucide="x-circle" class="btn-icon"></i> Not quite. Review the clues or request another hint!</span>`;
            }
          }
        });
      }
    }

    // --------------------------------------------------------------------------
    // GAME 2: WORD SEARCH LOGIC
    // --------------------------------------------------------------------------
    initWordSearch(packIndex = 0) {
      const packs = this.data.wordSearchPacks;
      const pack = packs[packIndex % packs.length];

      this.gameSession = {
        pack,
        packIndex,
        foundWords: new Set(),
        selectedCells: [],
        wordColors: {
          0: '#10b981', 1: '#06b6d4', 2: '#8b5cf6', 3: '#f59e0b',
          4: '#ec4899', 5: '#3b82f6', 6: '#14b8a6', 7: '#f97316'
        }
      };

      this.renderWordSearchUI();
    }

    renderWordSearchUI() {
      const arena = document.getElementById('arcadeGameArena');
      if (!arena) return;

      const session = this.gameSession;
      const pack = session.pack;

      arena.innerHTML = `
        <div class="arcade-game-container">
          <div class="arcade-header-bar">
            <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
              &larr; Back to Arcade Lobby
            </button>
            <div class="arcade-title-group">
              <span class="arcade-badge-mode"><i data-lucide="type" class="btn-icon"></i> Word Search</span>
              <span class="arcade-tag-cat">${pack.title} • ${pack.difficulty}</span>
            </div>
            <div class="arcade-score-badge">
              Found: <span id="wsFoundCount">${session.foundWords.size} / ${pack.words.length}</span>
            </div>
          </div>

          <div class="ws-game-layout">
            <!-- Word Bank Column -->
            <div class="ws-word-bank">
              <h3 style="font-size:1.05rem; font-weight:700; color:var(--text-main); margin-bottom:0.75rem;">
                Target Word Bank:
              </h3>
              <div class="ws-words-list">
                ${pack.words.map((w, idx) => {
                  const isFound = session.foundWords.has(w);
                  return `
                    <div class="ws-word-chip ${isFound ? 'found' : ''}" data-word="${w}">
                      <span class="ws-word-dot" style="background:${session.wordColors[idx % 8]};"></span>
                      <span class="ws-word-label">${w}</span>
                      ${isFound ? '<span class="ws-word-check"><i data-lucide="check" style="width:12px; height:12px;"></i></span>' : ''}
                    </div>
                  `;
                }).join('')}
              </div>

              <div style="margin-top:1.25rem;">
                <button type="button" class="rf-preset-btn" id="wsHintBtn">
                  <i data-lucide="lightbulb" class="btn-icon"></i> Hint (Highlight 1st Letter)
                </button>
                <button type="button" class="rf-preset-btn" id="wsNextPackBtn" style="margin-top:0.5rem; width:100%; justify-content:center;">
                  Next Puzzle Pack &rarr;
                </button>
              </div>
            </div>

            <!-- Letter Grid Area -->
            <div class="ws-grid-wrapper">
              <div class="ws-letter-grid" id="wsGrid" style="grid-template-columns: repeat(${pack.gridSize}, minmax(32px, 44px));">
                ${pack.grid.map((row, rIdx) => row.map((char, cIdx) => `
                  <button 
                    type="button" 
                    class="ws-grid-cell" 
                    data-r="${rIdx}" 
                    data-c="${cIdx}" 
                    id="cell_${rIdx}_${cIdx}"
                  >
                    ${char}
                  </button>
                `).join('')).join('')}
              </div>
            </div>
          </div>

          ${session.foundWords.size === pack.words.length ? `
            <div class="arcade-victory-banner" style="margin-top:2rem;">
              <div style="display:flex; justify-content:center; margin-bottom:0.5rem;"><i data-lucide="trophy" style="width:48px; height:48px; color:var(--color-amber);"></i></div>
              <h3 style="font-size:1.4rem; font-weight:800; color:var(--color-primary); margin-bottom:0.25rem;">
                Word Search Complete! All ${pack.words.length} terms discovered.
              </h3>
              <p style="font-size:0.92rem; color:var(--text-secondary); margin-bottom:1rem;">
                You earned <strong>+${pack.words.length * 100} XP</strong> for mastering ${pack.title}.
              </p>
              <div style="display:flex; justify-content:center; gap:0.75rem;">
                <button type="button" class="rf-search-btn" id="wsNextPackBtnVictory">
                  Next Puzzle Pack &rarr;
                </button>
                <button type="button" class="back-btn arcade-lobby-back-btn" id="wsLobbyReturnBtn">
                  Return to Lobby
                </button>
              </div>
            </div>
          ` : ''}
        </div>
      `;

      if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);
      this.wireWordSearchEvents();
      this.reapplyFoundHighlights();
    }

    reapplyFoundHighlights() {
      const session = this.gameSession;
      const pack = session.pack;
      pack.wordPlacements.forEach((placement, idx) => {
        if (session.foundWords.has(placement.word)) {
          const cells = this.getCellsInLine(placement.start, placement.end);
          const color = session.wordColors[idx % 8];
          cells.forEach(([r, c]) => {
            const cell = document.getElementById(`cell_${r}_${c}`);
            if (cell) {
              cell.style.backgroundColor = `${color}33`;
              cell.style.borderColor = color;
              cell.style.color = 'var(--text-main)';
              cell.style.fontWeight = '800';
            }
          });
        }
      });
    }

    getCellsInLine(start, end) {
      const [r1, c1] = start;
      const [r2, c2] = end;
      const cells = [];
      const dr = Math.sign(r2 - r1);
      const dc = Math.sign(c2 - c1);
      const steps = Math.max(Math.abs(r2 - r1), Math.abs(c2 - c1));

      for (let i = 0; i <= steps; i++) {
        cells.push([r1 + i * dr, c1 + i * dc]);
      }
      return cells;
    }

    wireWordSearchEvents() {
      const backBtn = document.getElementById('arcadeBackToLobbyBtn');
      const lobbyBtn = document.getElementById('wsLobbyReturnBtn');
      if (backBtn) backBtn.addEventListener('click', () => this.showLobby());
      if (lobbyBtn) lobbyBtn.addEventListener('click', () => this.showLobby());

      const nextPackHandler = () => {
        this.initWordSearch((this.gameSession.packIndex + 1) % this.data.wordSearchPacks.length);
      };
      const nextPackBtn = document.getElementById('wsNextPackBtn');
      const nextPackVicBtn = document.getElementById('wsNextPackBtnVictory');
      if (nextPackBtn) nextPackBtn.addEventListener('click', nextPackHandler);
      if (nextPackVicBtn) nextPackVicBtn.addEventListener('click', nextPackHandler);

      const hintBtn = document.getElementById('wsHintBtn');
      if (hintBtn) {
        hintBtn.addEventListener('click', () => {
          const pack = this.gameSession.pack;
          const unfound = pack.wordPlacements.find((p) => !this.gameSession.foundWords.has(p.word));
          if (unfound) {
            this.manager.audio.hint();
            const [r, c] = unfound.start;
            const cell = document.getElementById(`cell_${r}_${c}`);
            if (cell) {
              cell.classList.add('pulse-hint');
              setTimeout(() => cell.classList.remove('pulse-hint'), 2500);
            }
          }
        });
      }

      // Interactive letter selection: Click start, Click end
      const cells = document.querySelectorAll('.ws-grid-cell');
      cells.forEach((cell) => {
        cell.addEventListener('click', () => {
          this.manager.audio.click();
          const r = parseInt(cell.getAttribute('data-r'), 10);
          const c = parseInt(cell.getAttribute('data-c'), 10);

          if (this.gameSession.selectedCells.length === 0) {
            // First cell clicked
            this.gameSession.selectedCells = [[r, c]];
            cell.classList.add('selected');
          } else {
            // Second cell clicked -> validate selection
            const [firstR, firstC] = this.gameSession.selectedCells[0];
            const lineCells = this.getCellsInLine([firstR, firstC], [r, c]);

            // Construct selected word
            const letters = lineCells.map(([cr, cc]) => this.gameSession.pack.grid[cr][cc]).join('');
            const lettersRev = letters.split('').reverse().join('');

            const matchWord = this.gameSession.pack.words.find((w) => w === letters || w === lettersRev);

            if (matchWord && !this.gameSession.foundWords.has(matchWord)) {
              this.manager.audio.success();
              this.gameSession.foundWords.add(matchWord);
              this.manager.addXp(100, 'wordSearch');
              this.gameSession.selectedCells = [];
              this.renderWordSearchUI();
            } else {
              // Reset selection
              cells.forEach((el) => el.classList.remove('selected'));
              this.gameSession.selectedCells = [];
            }
          }
        });
      });
    }

    // --------------------------------------------------------------------------
    // GAME 3: UNSCRAMBLE THE WORD LOGIC
    // --------------------------------------------------------------------------
    initUnscramble(presetIndex = null) {
      const items = this.data.unscrambleWords;
      const idx = presetIndex !== null ? presetIndex : Math.floor(Math.random() * items.length);
      const item = items[idx];

      // Scramble letters
      const letters = item.word.split('');
      let scrambled = letters.slice();
      while (scrambled.join('') === item.word && letters.length > 2) {
        scrambled.sort(() => Math.random() - 0.5);
      }

      this.gameSession = {
        item,
        scrambled,
        placedLetters: [],
        remainingPool: scrambled.slice(),
        solved: false
      };

      this.renderUnscrambleUI();
    }

    renderUnscrambleUI() {
      const arena = document.getElementById('arcadeGameArena');
      if (!arena) return;

      const session = this.gameSession;
      const item = session.item;

      arena.innerHTML = `
        <div class="arcade-game-container">
          <div class="arcade-header-bar">
            <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
              &larr; Back to Arcade Lobby
            </button>
            <div class="arcade-title-group">
              <span class="arcade-badge-mode"><i data-lucide="puzzle" class="btn-icon"></i> Unscramble the Word</span>
              <span class="arcade-tag-cat">${item.category} • ${item.difficulty}</span>
            </div>
            <div class="arcade-score-badge">
              Length: ${item.word.length} Letters
            </div>
          </div>

          <div class="uns-card">
            <div class="uns-definition-box">
              <span class="uns-clue-label">Scientific Definition &amp; Clue:</span>
              <p class="uns-definition-text">${item.definition}</p>
            </div>

            <!-- Answer Slots -->
            <div class="uns-slots-row" id="unsSlotsRow">
              ${Array.from({ length: item.word.length }).map((_, i) => {
                const placedChar = session.placedLetters[i] || '';
                return `
                  <div class="uns-slot ${placedChar ? 'filled' : ''}" data-slot-idx="${i}">
                    ${placedChar}
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Scrambled Tile Pool -->
            <div class="uns-tiles-row" id="unsTilesRow">
              ${session.remainingPool.map((char, idx) => `
                <button type="button" class="uns-tile-btn" data-char="${char}" data-pool-idx="${idx}">
                  ${char}
                </button>
              `).join('')}
            </div>

            <!-- Controls -->
            <div class="uns-controls-bar">
              <button type="button" class="rf-preset-btn" id="unsClearBtn">
                <i data-lucide="rotate-ccw" class="btn-icon"></i> Clear All
              </button>
              <button type="button" class="rf-preset-btn" id="unsShuffleBtn">
                <i data-lucide="shuffle" class="btn-icon"></i> Shuffle
              </button>
              <button type="button" class="rf-preset-btn" id="unsHintBtn">
                <i data-lucide="lightbulb" class="btn-icon"></i> Reveal Next Letter
              </button>
            </div>
          </div>

          ${session.solved ? `
            <div class="arcade-victory-banner" style="margin-top:2rem;">
              <div style="display:flex; justify-content:center; margin-bottom:0.5rem;"><i data-lucide="trophy" style="width:48px; height:48px; color:var(--color-amber);"></i></div>
              <h3 style="font-size:1.4rem; font-weight:800; color:var(--color-primary); margin-bottom:0.25rem;">
                Excellent! You unscrambled: ${item.word}
              </h3>
              <p style="font-size:0.92rem; color:var(--text-secondary); margin-bottom:1rem;">
                +${item.word.length * 20} XP added to your scientific profile.
              </p>
              <div style="display:flex; justify-content:center; gap:0.75rem;">
                <button type="button" class="rf-search-btn" id="unsNextWordBtn">
                  Next Word &rarr;
                </button>
                <button type="button" class="back-btn arcade-lobby-back-btn" id="unsLobbyReturnBtn">
                  Return to Lobby
                </button>
              </div>
            </div>
          ` : ''}
        </div>
      `;

      if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);
      this.wireUnscrambleEvents();
    }

    wireUnscrambleEvents() {
      const backBtn = document.getElementById('arcadeBackToLobbyBtn');
      const lobbyBtn = document.getElementById('unsLobbyReturnBtn');
      if (backBtn) backBtn.addEventListener('click', () => this.showLobby());
      if (lobbyBtn) lobbyBtn.addEventListener('click', () => this.showLobby());

      const nextWordBtn = document.getElementById('unsNextWordBtn');
      if (nextWordBtn) nextWordBtn.addEventListener('click', () => this.initUnscramble());

      // Click pool tile -> place into answer
      document.querySelectorAll('.uns-tile-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.manager.audio.click();
          const char = btn.getAttribute('data-char');
          const pIdx = parseInt(btn.getAttribute('data-pool-idx'), 10);
          this.gameSession.placedLetters.push(char);
          this.gameSession.remainingPool.splice(pIdx, 1);
          this.checkUnscrambleSolved();
          this.renderUnscrambleUI();
        });
      });

      // Click filled slot -> remove back to pool
      document.querySelectorAll('.uns-slot.filled').forEach((slot) => {
        slot.addEventListener('click', () => {
          const sIdx = parseInt(slot.getAttribute('data-slot-idx'), 10);
          const char = this.gameSession.placedLetters[sIdx];
          if (char) {
            this.manager.audio.click();
            this.gameSession.placedLetters.splice(sIdx, 1);
            this.gameSession.remainingPool.push(char);
            this.renderUnscrambleUI();
          }
        });
      });

      const clearBtn = document.getElementById('unsClearBtn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          this.gameSession.placedLetters = [];
          this.gameSession.remainingPool = this.gameSession.scrambled.slice();
          this.renderUnscrambleUI();
        });
      }

      const shuffleBtn = document.getElementById('unsShuffleBtn');
      if (shuffleBtn) {
        shuffleBtn.addEventListener('click', () => {
          this.gameSession.remainingPool.sort(() => Math.random() - 0.5);
          this.renderUnscrambleUI();
        });
      }

      const hintBtn = document.getElementById('unsHintBtn');
      if (hintBtn) {
        hintBtn.addEventListener('click', () => {
          const target = this.gameSession.item.word;
          const currLen = this.gameSession.placedLetters.length;
          if (currLen < target.length) {
            const nextCorrectChar = target[currLen];
            const poolIdx = this.gameSession.remainingPool.indexOf(nextCorrectChar);
            if (poolIdx !== -1) {
              this.manager.audio.hint();
              this.gameSession.placedLetters.push(nextCorrectChar);
              this.gameSession.remainingPool.splice(poolIdx, 1);
              this.checkUnscrambleSolved();
              this.renderUnscrambleUI();
            }
          }
        });
      }
    }

    checkUnscrambleSolved() {
      const target = this.gameSession.item.word;
      const current = this.gameSession.placedLetters.join('');
      if (current === target) {
        this.manager.audio.fanfare();
        this.gameSession.solved = true;
        this.manager.addXp(target.length * 20, 'unscramble');
      }
    }

    // --------------------------------------------------------------------------
    // GAME 4: MATCH & CONNECT LOGIC
    // --------------------------------------------------------------------------
    initMatchConnect(setIndex = 0) {
      const sets = this.data.matchSets;
      const set = sets[setIndex % sets.length];

      // Shuffle right column
      const shuffledPrinciples = set.pairs.map((p) => p.principle).sort(() => Math.random() - 0.5);

      this.gameSession = {
        set,
        setIndex,
        shuffledPrinciples,
        matchedPairs: new Set(),
        selectedTerm: null,
        selectedPrinciple: null
      };

      this.renderMatchConnectUI();
    }

    renderMatchConnectUI() {
      const arena = document.getElementById('arcadeGameArena');
      if (!arena) return;

      const session = this.gameSession;
      const set = session.set;

      arena.innerHTML = `
        <div class="arcade-game-container">
          <div class="arcade-header-bar">
            <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
              &larr; Back to Arcade Lobby
            </button>
            <div class="arcade-title-group">
              <span class="arcade-badge-mode"><i data-lucide="link" class="btn-icon"></i> Match &amp; Connect</span>
              <span class="arcade-tag-cat">${set.title}</span>
            </div>
            <div class="arcade-score-badge">
              Matched: ${session.matchedPairs.size} / ${set.pairs.length}
            </div>
          </div>

          <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:1.25rem;">
            Click an entity in the Left column, then connect it to its corresponding principle or function in the Right column.
          </p>

          <div class="mc-columns-layout">
            <!-- Left Column: Terms -->
            <div class="mc-column">
              <h4 class="mc-column-heading"><i data-lucide="microscope" class="btn-icon"></i> Scientific Entity / Term</h4>
              <div class="mc-cards-stack">
                ${set.pairs.map((pair) => {
                  const isMatched = session.matchedPairs.has(pair.term);
                  const isSelected = session.selectedTerm === pair.term;
                  return `
                    <button 
                      type="button" 
                      class="mc-card mc-term ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''}" 
                      data-term="${pair.term}"
                      ${isMatched ? 'disabled' : ''}
                    >
                      <span class="mc-card-title">${pair.term}</span>
                      ${isMatched ? '<span class="mc-status-icon"><i data-lucide="check" style="width:12px; height:12px;"></i></span>' : ''}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Right Column: Principles / Functions -->
            <div class="mc-column">
              <h4 class="mc-column-heading"><i data-lucide="cog" class="btn-icon"></i> Operational Principle / Application</h4>
              <div class="mc-cards-stack">
                ${session.shuffledPrinciples.map((principle) => {
                  // Find if principle belongs to any matched term
                  const isMatched = Array.from(session.matchedPairs).some((t) => {
                    const foundPair = set.pairs.find((p) => p.term === t);
                    return foundPair && foundPair.principle === principle;
                  });
                  const isSelected = session.selectedPrinciple === principle;
                  return `
                    <button 
                      type="button" 
                      class="mc-card mc-principle ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''}" 
                      data-principle="${principle}"
                      ${isMatched ? 'disabled' : ''}
                    >
                      <span class="mc-card-desc">${principle}</span>
                      ${isMatched ? '<span class="mc-status-icon"><i data-lucide="check" style="width:12px; height:12px;"></i></span>' : ''}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          ${session.matchedPairs.size === set.pairs.length ? `
            <div class="arcade-victory-banner" style="margin-top:2rem;">
              <div style="display:flex; justify-content:center; margin-bottom:0.5rem;"><i data-lucide="trophy" style="width:48px; height:48px; color:var(--color-amber);"></i></div>
              <h3 style="font-size:1.4rem; font-weight:800; color:var(--color-primary); margin-bottom:0.25rem;">
                All Pairs Matched Successfully!
              </h3>
              <p style="font-size:0.92rem; color:var(--text-secondary); margin-bottom:1rem;">
                You earned <strong>+${set.pairs.length * 50} XP</strong> for mastering ${set.title}.
              </p>
              <div style="display:flex; justify-content:center; gap:0.75rem;">
                <button type="button" class="rf-search-btn" id="mcNextSetBtn">
                  Next Matching Challenge &rarr;
                </button>
                <button type="button" class="back-btn arcade-lobby-back-btn" id="mcLobbyReturnBtn">
                  Return to Lobby
                </button>
              </div>
            </div>
          ` : ''}
        </div>
      `;

      if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);
      this.wireMatchConnectEvents();
    }

    wireMatchConnectEvents() {
      const backBtn = document.getElementById('arcadeBackToLobbyBtn');
      const lobbyBtn = document.getElementById('mcLobbyReturnBtn');
      if (backBtn) backBtn.addEventListener('click', () => this.showLobby());
      if (lobbyBtn) lobbyBtn.addEventListener('click', () => this.showLobby());

      const nextSetBtn = document.getElementById('mcNextSetBtn');
      if (nextSetBtn) {
        nextSetBtn.addEventListener('click', () => {
          this.initMatchConnect((this.gameSession.setIndex + 1) % this.data.matchSets.length);
        });
      }

      // Term click
      document.querySelectorAll('.mc-term:not(.matched)').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.manager.audio.click();
          this.gameSession.selectedTerm = btn.getAttribute('data-term');
          this.attemptMatchValidation();
          this.renderMatchConnectUI();
        });
      });

      // Principle click
      document.querySelectorAll('.mc-principle:not(.matched)').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.manager.audio.click();
          this.gameSession.selectedPrinciple = btn.getAttribute('data-principle');
          this.attemptMatchValidation();
          this.renderMatchConnectUI();
        });
      });
    }

    attemptMatchValidation() {
      const session = this.gameSession;
      if (session.selectedTerm && session.selectedPrinciple) {
        const correctPair = session.set.pairs.find((p) => p.term === session.selectedTerm);
        if (correctPair && correctPair.principle === session.selectedPrinciple) {
          this.manager.audio.success();
          session.matchedPairs.add(session.selectedTerm);
          this.manager.addXp(50, 'matchConnect');
        } else {
          this.manager.audio.error();
        }
        session.selectedTerm = null;
        session.selectedPrinciple = null;
      }
    }

    // --------------------------------------------------------------------------
    // GAME 5: ESCAPE THE LAB LOGIC
    // --------------------------------------------------------------------------
    initEscapeLab() {
      const room = this.data.escapeRooms[0];
      this.gameSession = {
        room,
        currentStationIdx: 0,
        hintsUsed: 0,
        escaped: false,
        timerSeconds: 900 // 15 mins
      };

      this.renderEscapeLabUI();
    }

    renderEscapeLabUI() {
      const arena = document.getElementById('arcadeGameArena');
      if (!arena) return;

      const session = this.gameSession;
      const room = session.room;
      const station = room.stations[session.currentStationIdx];

      arena.innerHTML = `
        <div class="arcade-game-container">
          <div class="arcade-header-bar">
            <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
              &larr; Back to Arcade Lobby
            </button>
            <div class="arcade-title-group">
              <span class="arcade-badge-mode" style="background:rgba(239,68,68,0.15); color:#ef4444;"><i data-lucide="shield-alert" class="btn-icon"></i> Escape the Lab</span>
              <span class="arcade-tag-cat">${room.title}</span>
            </div>
            <div class="arcade-score-badge">
              Station ${session.currentStationIdx + 1} of ${room.stations.length}
            </div>
          </div>

          <!-- Progress Stepper Bar -->
          <div class="escape-stepper">
            ${room.stations.map((s, idx) => `
              <div class="escape-step ${idx === session.currentStationIdx ? 'active' : ''} ${idx < session.currentStationIdx ? 'completed' : ''}">
                <span class="escape-step-num">${idx < session.currentStationIdx ? '<i data-lucide="check" style="width:12px; height:12px;"></i>' : idx + 1}</span>
                <span class="escape-step-label">Station ${idx + 1}</span>
              </div>
            `).join('')}
          </div>

          <div class="escape-station-card">
            <div class="escape-alert-banner">
              <i data-lucide="alert-triangle" class="btn-icon"></i> ${station.location} — ${station.title}
            </div>

            <p class="escape-scenario-text">${station.scenario}</p>

            <form class="escape-terminal-form" id="escapeForm">
              <label style="font-size:0.88rem; font-weight:700; color:var(--text-main); display:block; margin-bottom:0.4rem;">
                ${station.prompt}
              </label>
              <div class="escape-input-row" style="display:flex; gap:0.6rem; flex-wrap:wrap;">
                <input 
                  type="text" 
                  id="escapeAnswerInput" 
                  class="escape-terminal-input" 
                  placeholder="Enter access code or formula..." 
                  autocomplete="off" 
                  required 
                />
                <button type="submit" class="rf-search-btn" style="white-space:nowrap;">
                  <span>Execute Override</span>
                  <span>&rarr;</span>
                </button>
              </div>
            </form>

            <div id="escapeFeedback" style="margin-top:0.75rem; font-weight:700;"></div>

            <div style="margin-top:1.25rem; display:flex; gap:0.6rem; align-items:center;">
              <button type="button" class="rf-preset-btn" id="escapeHintBtn">
                <i data-lucide="book-open" class="btn-icon"></i> Review Scientific Clue Notebook
              </button>
              <span id="escapeHintDisplay" style="font-size:0.85rem; color:var(--text-muted); display:none;">
                ${station.hint}
              </span>
            </div>
          </div>

          ${session.escaped ? `
            <div class="arcade-victory-banner" style="margin-top:2rem;">
              <div style="display:flex; justify-content:center; margin-bottom:0.5rem;"><i data-lucide="trophy" style="width:48px; height:48px; color:var(--color-amber);"></i></div>
              <h3 style="font-size:1.4rem; font-weight:800; color:var(--color-primary); margin-bottom:0.25rem;">
                Containment Airlock Unlocked! Lab Evacuated Safely.
              </h3>
              <p style="font-size:0.92rem; color:var(--text-secondary); margin-bottom:1rem;">
                You solved all 5 stations and earned the <strong>Certified Lab Safety Escaper</strong> badge (+350 XP)!
              </p>
              <div style="display:flex; justify-content:center; gap:0.75rem;">
                <button type="button" class="back-btn arcade-lobby-back-btn" id="escapeLobbyReturnBtn">
                  Return to Arcade Lobby
                </button>
              </div>
            </div>
          ` : ''}
        </div>
      `;

      this.wireEscapeLabEvents();
    }

    wireEscapeLabEvents() {
      const backBtn = document.getElementById('arcadeBackToLobbyBtn');
      const lobbyBtn = document.getElementById('escapeLobbyReturnBtn');
      if (backBtn) backBtn.addEventListener('click', () => this.showLobby());
      if (lobbyBtn) lobbyBtn.addEventListener('click', () => this.showLobby());

      const hintBtn = document.getElementById('escapeHintBtn');
      const hintDisplay = document.getElementById('escapeHintDisplay');
      if (hintBtn && hintDisplay) {
        hintBtn.addEventListener('click', () => {
          this.manager.audio.hint();
          hintDisplay.style.display = 'inline-block';
        });
      }

      const form = document.getElementById('escapeForm');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const input = document.getElementById('escapeAnswerInput');
          const val = (input ? input.value : '').trim().toUpperCase();
          const session = this.gameSession;
          const station = session.room.stations[session.currentStationIdx];

          const isMatch = station.acceptableAnswers.some((ans) => ans.toUpperCase() === val);

          if (isMatch) {
            this.manager.audio.success();
            this.manager.addXp(70, 'escapeLab');
            if (session.currentStationIdx + 1 < session.room.stations.length) {
              session.currentStationIdx += 1;
              this.renderEscapeLabUI();
            } else {
              this.manager.audio.fanfare();
              session.escaped = true;
              this.manager.state.completedEscapes += 1;
              this.manager.addXp(150, 'escapeLab');
              this.renderEscapeLabUI();
            }
          } else {
            this.manager.audio.error();
            const fb = document.getElementById('escapeFeedback');
            if (fb) {
              fb.innerHTML = `<span style="color:#ef4444; display:flex; align-items:center; gap:0.4rem;"><i data-lucide="x-circle" class="btn-icon"></i> Access code rejected. Check your stoichiometry, unit, or biochemical facts!</span>`;
            }
          }
        });
      }
    }

    // --------------------------------------------------------------------------
    // GAME 6: DAILY PUZZLE CHALLENGE LOGIC
    // --------------------------------------------------------------------------
    initDailyChallenge() {
      const dailyStatus = this.manager.checkDailyStatus();
      const today = dailyStatus.today;

      // Seed deterministic daily puzzle based on date
      let seed = 0;
      for (let i = 0; i < today.length; i++) seed += today.charCodeAt(i);

      const dailyMystery = this.data.nameDetective[seed % this.data.nameDetective.length];
      const dailyScramble = this.data.unscrambleWords[(seed + 3) % this.data.unscrambleWords.length];

      // Deterministic anagram scramble based on seed so it stays consistent throughout session
      const origWord = dailyScramble.word.toUpperCase();
      let letters = origWord.split('');
      for (let i = letters.length - 1; i > 0; i--) {
        const j = Math.floor(((seed * (i + 1) * 31) % 1000) / 1000 * (i + 1));
        const temp = letters[i];
        letters[i] = letters[j];
        letters[j] = temp;
      }
      if (letters.join('') === origWord) {
        letters.reverse();
      }
      const scrambledLetters = letters.join(' ');

      this.gameSession = {
        today,
        dailyStatus,
        dailyMystery,
        dailyScramble,
        scrambledLetters,
        mysterySolved: false,
        scrambleSolved: false
      };

      this.renderDailyChallengeUI();
    }

    renderDailyChallengeUI() {
      const arena = document.getElementById('arcadeGameArena');
      if (!arena) return;

      const session = this.gameSession;
      const status = session.dailyStatus;

      arena.innerHTML = `
        <div class="arcade-game-container">
          <div class="arcade-header-bar">
            <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
              &larr; Back to Arcade Lobby
            </button>
            <div class="arcade-title-group">
              <span class="arcade-badge-mode" style="background:rgba(245,158,11,0.15); color:#d97706;"><i data-lucide="flame" class="btn-icon"></i> Daily Puzzle Challenge</span>
              <span class="arcade-tag-cat">${session.today} • Streak: ${status.streak} Days</span>
            </div>
            <div class="arcade-score-badge">
              Reward: +200 XP
            </div>
          </div>

          ${status.isCompletedToday ? `
            <div class="arcade-victory-banner" style="margin-top:1.5rem;">
              <div style="display:flex; justify-content:center; margin-bottom:0.5rem;"><i data-lucide="star" style="width:48px; height:48px; color:var(--color-amber);"></i></div>
              <h3 style="font-size:1.4rem; font-weight:800; color:var(--color-primary); margin-bottom:0.25rem;">
                Today's Daily Challenge Complete!
              </h3>
              <p style="font-size:0.92rem; color:var(--text-secondary); margin-bottom:1rem;">
                Your streak is currently at <strong>${status.streak} Days</strong>. Come back tomorrow for a fresh daily mystery!
              </p>
              <div style="display:flex; justify-content:center; gap:0.75rem;">
                <button type="button" class="back-btn arcade-lobby-back-btn" id="dailyLobbyReturnBtn">
                  Return to Arcade Lobby
                </button>
              </div>
            </div>
          ` : `
            <div class="daily-challenges-wrapper">
              <!-- Challenge 1: Daily Mystery -->
              <div class="daily-challenge-card">
                <span class="arcade-badge-mode"><i data-lucide="help-circle" class="btn-icon"></i> Part 1: Daily Mystery Entity</span>
                <h3 class="daily-challenge-heading">
                  Category: <span>${session.dailyMystery.category}</span>
                </h3>
                <p class="daily-challenge-clue">
                  Clue: <em>${session.dailyMystery.clues[0]}</em>
                </p>
                <form id="dailyMysteryForm" class="arcade-inline-form daily-challenge-form">
                  <input
                    type="text"
                    id="dailyMysteryInput"
                    class="escape-terminal-input daily-challenge-input"
                    placeholder="Enter entity name..."
                    autocomplete="off"
                    ${session.mysterySolved ? 'disabled value="Solved"' : 'required'}
                  />
                  <button type="submit" class="rf-search-btn daily-challenge-btn" ${session.mysterySolved ? 'disabled' : ''}>
                    ${session.mysterySolved ? 'Completed' : 'Submit'}
                  </button>
                </form>
              </div>

              <!-- Challenge 2: Daily Anagram -->
              <div class="daily-challenge-card">
                <span class="arcade-badge-mode"><i data-lucide="shuffle" class="btn-icon"></i> Part 2: Daily Word Anagram</span>
                <div class="daily-challenge-scramble-wrap">
                  <span class="daily-scramble-label">Scrambled Letters:</span>
                  <div class="daily-scrambled-letters">${session.scrambledLetters}</div>
                </div>
                <p class="daily-challenge-clue">
                  Definition: <em>${session.dailyScramble.definition}</em>
                </p>
                <form id="dailyScrambleForm" class="arcade-inline-form daily-challenge-form">
                  <input
                    type="text"
                    id="dailyScrambleInput"
                    class="escape-terminal-input daily-challenge-input"
                    placeholder="Unscramble the word..."
                    autocomplete="off"
                    ${session.scrambleSolved ? 'disabled value="Solved"' : 'required'}
                  />
                  <button type="submit" class="rf-search-btn daily-challenge-btn" ${session.scrambleSolved ? 'disabled' : ''}>
                    ${session.scrambleSolved ? 'Completed' : 'Submit'}
                  </button>
                </form>
              </div>
            </div>
          `}
        </div>
      `;

      if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);
      this.wireDailyChallengeEvents();
    }

    wireDailyChallengeEvents() {
      const backBtn = document.getElementById('arcadeBackToLobbyBtn');
      const lobbyBtn = document.getElementById('dailyLobbyReturnBtn');
      if (backBtn) backBtn.addEventListener('click', () => this.showLobby());
      if (lobbyBtn) lobbyBtn.addEventListener('click', () => this.showLobby());

      const mForm = document.getElementById('dailyMysteryForm');
      if (mForm) {
        mForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const input = document.getElementById('dailyMysteryInput');
          const val = (input ? input.value : '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
          const item = this.gameSession.dailyMystery;
          const normName = item.name.toLowerCase().replace(/[^a-z0-9]/g, '');
          const match = val === normName || (item.aliases || []).some((a) => a.toLowerCase().replace(/[^a-z0-9]/g, '') === val);

          if (match) {
            this.manager.audio.success();
            this.gameSession.mysterySolved = true;
            this.checkDailyFullySolved();
            this.renderDailyChallengeUI();
          } else {
            this.manager.audio.error();
            alert('Incorrect mystery guess. Review the clue and try again!');
          }
        });
      }

      const sForm = document.getElementById('dailyScrambleForm');
      if (sForm) {
        sForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const input = document.getElementById('dailyScrambleInput');
          const val = (input ? input.value : '').trim().toUpperCase();
          const target = this.gameSession.dailyScramble.word.toUpperCase();

          if (val === target) {
            this.manager.audio.success();
            this.gameSession.scrambleSolved = true;
            this.checkDailyFullySolved();
            this.renderDailyChallengeUI();
          } else {
            this.manager.audio.error();
            alert('Incorrect anagram unscramble. Keep trying!');
          }
        });
      }
    }

    checkDailyFullySolved() {
      if (this.gameSession.mysterySolved && this.gameSession.scrambleSolved) {
        this.manager.audio.fanfare();
        this.manager.recordDailyCompletion(200);
      }
    }

    setupDOMEventHandlers() {
      // Connect game launch cards in lobby
      document.querySelectorAll('[data-arcade-launch]').forEach((card) => {
        card.addEventListener('click', () => {
          const gameId = card.getAttribute('data-arcade-launch');
          if (gameId) this.launchGame(gameId);
        });
      });

      // Sound toggle button in lobby
      const soundBtn = document.getElementById('arcadeSoundToggleBtn');
      if (soundBtn) {
        soundBtn.addEventListener('click', () => {
          const enabled = this.manager.toggleSound();
          soundBtn.innerHTML = enabled ? '<i data-lucide="volume-2" class="btn-icon"></i> Sound: On' : '<i data-lucide="volume-x" class="btn-icon"></i> Sound: Muted'; if (window.BioBuddyIcons) window.BioBuddyIcons.render(soundBtn);
        });
      }
    }
  }

  // Export for browser and node testing
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BioBuddyArcade, BioBuddyArcadeManager, ARCADE_DATA };
  }
  if (typeof window !== 'undefined') {
    window.BioBuddyArcade = new BioBuddyArcade();
  }
})();
