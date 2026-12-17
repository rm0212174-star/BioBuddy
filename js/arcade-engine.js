/**
 * ==============================================================================
 * BioBuddy - Puzzle Arcade Logic Engine & Interactive Games Suite
 * File: js/arcade-engine.js
 * 
 * Production-Ready Daily Question Rotation across ALL 5 Core Casual Scientific Games:
 * 1. Name Detective (10 Daily Progressive Mystery Deductions)
 * 2. Unscramble the Word (10 Daily Scientific Anagram Challenges)
 * 3. Match & Connect (10 Daily Pair Alignments across Biotechnology Curricula)
 * 4. Escape the Lab (5-Stage Scientific Airlock Escape Sequence - Daily Rotating Room)
 * 5. Daily Puzzle Challenge (10 Sequential Rapid-Fire Scientific Riddles & Anagrams)
 * 
 * Key Architectural Highlights:
 * - Timezone-aware midnight reset strictly at 12:00 AM Indian Standard Time (Asia/Kolkata).
 * - Deterministic, fair question selection for each (periodKey, gameId, studentId) combination.
 * - Same student opening same game gets exact same questions on repeat visits during the IST day.
 * - Rotating day windows guarantee zero repeat questions on consecutive days.
 * - Prevents duplicate XP / score exploitation across refreshes or repeated submissions.
 * - Full support for both Authenticated Scholars and Guest Learners.
 * - Client-side + Server-side integration with honest offline fallbacks.
 * - Zero Gemini API quota consumed.
 * ==============================================================================
 */

(function () {
  'use strict';

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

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

  // --- 2. Master Curated Game Datasets (40+ Mysteries, 40+ Terms, 60 Pairs, 3 Escape Rooms) ---
  const ARCADE_DATA = {
    // --------------------------------------------------------------------------
    // 1. NAME DETECTIVE (40 Detailed Verified Entities Across All Categories)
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
          'I am a hyperthermophilic bacterium first isolated from the boiling hot springs of Yellowstone National Park.',
          'I thrive in temperatures between 70°C and 80°C where ordinary proteins coagulate.',
          'My heat-resistant enzyme was isolated by Thomas Brock and patented for biotechnology.',
          'My heat-stable DNA polymerase (Taq Polymerase) enabled automated PCR amplification worldwide.'
        ],
        didYouKnow: 'Taq polymerase withstands repeated 95°C denaturation heating cycles, allowing Kary Mullis to automate PCR in thermocyclers without manual enzyme addition.'
      },
      {
        id: 'nd_microbe_3',
        name: 'Bacillus subtilis',
        aliases: ['bacillus subtilis', 'b. subtilis', 'hay bacillus'],
        category: 'Microbes',
        difficulty: 'Medium',
        clues: [
          'I am a rod-shaped, Gram-positive soil bacterium renowned for forming tough protective endospores.',
          'I can survive extreme boiling, starvation, and UV irradiation in spore form for decades.',
          'I naturally take up exogenous DNA through cellular competence without needing artificial electroporation.',
          'I am the premier industrial model for producing secreted enzymes like subtilisin and amylases.'
        ],
        didYouKnow: 'Bacillus subtilis naturally secretes recombinant proteins directly across its single cytoplasmic membrane into the fermentation broth, making downstream purification easy.'
      },
      {
        id: 'nd_microbe_4',
        name: 'Agrobacterium tumefaciens',
        aliases: ['agrobacterium tumefaciens', 'agrobacterium', 'a. tumefaciens'],
        category: 'Microbes',
        difficulty: 'Hard',
        clues: [
          'I am a rod-shaped soil alphaproteobacterium that causes crown gall tumors on flowering plants.',
          'I contain a giant plasmid called the Tumor-Inducing (Ti) plasmid.',
          'I naturally inject a section of my plasmid (T-DNA) directly into plant nuclear genomes.',
          'Biotechnologists modified me into Nature\'s genetic engineer to create genetically modified crops.'
        ],
        didYouKnow: 'Agrobacterium is the only known organism capable of natural inter-kingdom horizontal gene transfer between bacteria and eukaryotes!'
      },
      {
        id: 'nd_microbe_5',
        name: 'Streptomyces coelicolor',
        aliases: ['streptomyces coelicolor', 'streptomyces', 's. coelicolor'],
        category: 'Microbes',
        difficulty: 'Hard',
        clues: [
          'I am a filamentous, spore-forming soil actinobacterium that gives rich earth its distinctive fresh rain scent.',
          'I synthesize geosmin and complex secondary metabolites during aerial hyphae formation.',
          'I produce blue actinorhodin and red undecylprodigiosin depending on environmental pH.',
          'My microbial genus produces over two-thirds of all clinically utilized natural antibiotics.'
        ],
        didYouKnow: 'Streptomyces species produce streptomycin, tetracycline, chloramphenicol, and erythromycin, revolutionizing 20th-century medicine.'
      },
      {
        id: 'nd_microbe_6',
        name: 'Bacteriophage T4',
        aliases: ['bacteriophage t4', 'phage t4', 't4 phage', 't4'],
        category: 'Microbes',
        difficulty: 'Medium',
        clues: [
          'I am an obligate bacterial parasite with a lunar-lander morphology.',
          'I possess an icosahedral head, a contractile tail sheath, and six flexible tail fibers.',
          'I inject double-stranded DNA into E. coli to hijack host transcription within minutes.',
          'My T4 DNA Ligase is the ubiquitous molecular glue used in every recombinant DNA laboratory.'
        ],
        didYouKnow: 'T4 DNA ligase can ligate both cohesive cohesive sticky ends and blunt-ended DNA fragments in the presence of ATP cofactor.'
      },
      {
        id: 'nd_microbe_7',
        name: 'Deinococcus radiodurans',
        aliases: ['deinococcus radiodurans', 'd. radiodurans', 'conan the bacterium'],
        category: 'Microbes',
        difficulty: 'Hard',
        clues: [
          'I am a red-pigmented spherical polyextremophile bacterium often dubbed Conan the Bacterium.',
          'I can survive 5,000 Gray (Gy) of ionizing radiation with zero loss of viability.',
          'My genome is shattered into hundreds of double-strand fragments when irradiated.',
          'My extraordinary homologous recombination repair machinery stitches my chromosome back together within hours.'
        ],
        didYouKnow: 'Deinococcus radiodurans can survive in the cold vacuum of outer space and withstand 1,000 times the lethal radiation dose of a human.'
      },
      {
        id: 'nd_microbe_8',
        name: 'Corynebacterium glutamicum',
        aliases: ['corynebacterium glutamicum', 'c. glutamicum'],
        category: 'Microbes',
        difficulty: 'Hard',
        clues: [
          'I am a non-pathogenic, soil-dwelling Gram-positive rod bacterium discovered in Japan in 1957.',
          'I possess an unusually thick, waxy outer cell wall rich in mycolic acids.',
          'Industrial bioreactors culture millions of tons of me annually using cheap sugar molasses.',
          'I am the world\'s premier producer of monosodium glutamate (MSG) and essential amino acids like L-lysine.'
        ],
        didYouKnow: 'Global fermentation of amino acids by Corynebacterium glutamicum exceeds 6 million metric tons per year for food and animal nutrition.'
      },
      {
        id: 'nd_microbe_9',
        name: 'Lactobacillus acidophilus',
        aliases: ['lactobacillus acidophilus', 'l. acidophilus', 'lactobacillus'],
        category: 'Microbes',
        difficulty: 'Easy',
        clues: [
          'I am a microaerophilic, Gram-positive rod bacterium that loves acidic environments down to pH 4.0.',
          'I ferment lactose into lactic acid, creating an acidic barrier against pathogenic bacteria.',
          'I am consumed worldwide in live active probiotic yogurt, kefir, and fermented milk.',
          'I colonize the human digestive tract and female reproductive tract as a vital mutualistic symbiont.'
        ],
        didYouKnow: 'Lactobacillus acidophilus produces bacteriocins and hydrogen peroxide that suppress opportunistic pathogens like Candida albicans.'
      },
      {
        id: 'nd_inst_1',
        name: 'Thermocycler',
        aliases: ['thermocycler', 'pcr machine', 'thermal cycler'],
        category: 'Instruments',
        difficulty: 'Easy',
        clues: [
          'I am an automated laboratory instrument with a Peltier thermoelectric heating and cooling block.',
          'I rapidly cycle temperatures between 95°C, 55°C, and 72°C dozens of times consecutively.',
          'Molecular biologists load thin-walled plastic microtubes into my heated lid chamber.',
          'I perform Polymerase Chain Reaction (PCR) to amplify tiny DNA fragments a billion-fold.'
        ],
        didYouKnow: 'Modern Peltier-driven thermocyclers ramp temperature at up to 8°C per second, completing 30-cycle PCR runs in under 45 minutes.'
      },
      {
        id: 'nd_inst_2',
        name: 'Biosafety Cabinet',
        aliases: ['biosafety cabinet', 'laminar flow hood', 'bsc', 'tissue culture hood'],
        category: 'Instruments',
        difficulty: 'Medium',
        clues: [
          'I am an enclosed, ventilated laboratory workstation featuring a transparent sliding sash.',
          'I pull air through high-efficiency HEPA filters to maintain an ultra-clean ISO Class 5 workspace.',
          'I protect both the scientist and the cell cultures from airborne microbial contamination.',
          'Cell biologists use my Class II Type A2 enclosure to passage human cell lines and viral vectors.'
        ],
        didYouKnow: 'A laminar flow hood only protects the sample, whereas a true Biosafety Cabinet (BSC) uses an air curtain to protect the operator, environment, and sample.'
      },
      {
        id: 'nd_inst_3',
        name: 'Micropipette',
        aliases: ['micropipette', 'pipette', 'pipetman', 'pipettor'],
        category: 'Instruments',
        difficulty: 'Easy',
        clues: [
          'I am a hand-held precision liquid handling instrument found on every single laboratory bench.',
          'I use disposable plastic polypropylene tips and an internal air displacement piston.',
          'Scientists turn my numbered dial to adjust liquid volume from 0.1 microliters to 1000 microliters.',
          'I am essential for setting up PCR reactions, restriction digests, and serial dilutions.'
        ],
        didYouKnow: 'Heinrich Schnitger patented the first piston-based micropipette in 1957, liberating biochemists from hazardous mouth pipetting!'
      },
      {
        id: 'nd_inst_4',
        name: 'Autoclave',
        aliases: ['autoclave', 'steam sterilizer'],
        category: 'Instruments',
        difficulty: 'Easy',
        clues: [
          'I am a heavy, pressure-locking steel vessel designed to eliminate all microbial life.',
          'I generate saturated steam under 15 pounds per square inch (103 kPa) of gauge pressure.',
          'My interior reaches 121°C (250°F) for 15 to 20 minutes to denature heat-resistant bacterial endospores.',
          'Lab technicians place glassware, agar growth media, and biohazardous waste in my chamber.'
        ],
        didYouKnow: 'Standard boiling water at 100°C cannot kill bacterial endospores; pressurizing steam in an autoclave raises steam temperature to 121°C, guaranteeing sterility.'
      },
      {
        id: 'nd_inst_5',
        name: 'UV-Vis Spectrophotometer',
        aliases: ['uv-vis spectrophotometer', 'spectrophotometer', 'nanodrop', 'spec'],
        category: 'Instruments',
        difficulty: 'Medium',
        clues: [
          'I shine monochromatic light beams through liquid samples inside quartz or plastic cuvettes.',
          'I use a diffraction grating and photodetector to measure transmitted light across 200 nm to 800 nm.',
          'Biochemists use my 260 nm reading to measure DNA concentration and 280 nm for protein purity.',
          'I apply the Beer-Lambert law (A = epsilon * c * l) to compute molar concentrations directly.'
        ],
        didYouKnow: 'An A260/A280 absorbance ratio of ~1.8 indicates highly pure double-stranded DNA, while ~2.0 indicates pure RNA.'
      },
      {
        id: 'nd_inst_6',
        name: 'Microcentrifuge',
        aliases: ['microcentrifuge', 'microfuge', 'centrifuge'],
        category: 'Instruments',
        difficulty: 'Easy',
        clues: [
          'I am a high-speed compact benchtop rotor instrument holding 1.5 mL to 2.0 mL conical tubes.',
          'My electric motor spins samples up to 15,000 revolutions per minute.',
          'I generate centrifugal forces up to 21,000 times gravity (x g) to separate liquid and solid phases.',
          'I pellet bacterial cells, precipitate genomic DNA, and spin spin-columns in nucleic acid purification.'
        ],
        didYouKnow: 'Always remember to load balancing tubes with equal liquid volume directly opposite each other to prevent damaging the rotor bearings!'
      },
      {
        id: 'nd_inst_7',
        name: 'PAGE Electrophoresis Cell',
        aliases: ['page electrophoresis cell', 'vertical electrophoresis cell', 'sds page tank', 'gel tank'],
        category: 'Instruments',
        difficulty: 'Hard',
        clues: [
          'I am a vertical glass-cassette chamber filled with upper and lower Tris-glycine running buffer reservoirs.',
          'I apply hundreds of volts across a polyacrylamide gel matrix with crosslinked bis-acrylamide pores.',
          'My electric field pulls negatively charged, SDS-coated protein molecules toward the positive anode.',
          'I separate protein mixtures with molecular weight resolution from 10 kDa to 250 kDa.'
        ],
        didYouKnow: 'Ulrich Laemmli developed the widely used discontinuous SDS-PAGE buffer system in 1970 to study bacteriophage T4 capsid assembly.'
      },
      {
        id: 'nd_inst_8',
        name: 'Lyophilizer',
        aliases: ['lyophilizer', 'freeze dryer', 'freeze-dryer'],
        category: 'Instruments',
        difficulty: 'Hard',
        clues: [
          'I am a bioprocessing instrument that removes moisture from delicate biological products.',
          'I first deep-freeze liquid vials down to -50°C, then lower chamber pressure under a high vacuum.',
          'I sublimate frozen ice crystals directly into water vapor without passing through a liquid water phase.',
          'I produce stable, dry powder cakes of enzymes, vaccines, and diagnostic controls that store at room temperature.'
        ],
        didYouKnow: 'Lyophilization operates below water\'s triple point (0.01°C at 611 Pa), preventing protein denaturation caused by liquid capillary shear forces.'
      },
      {
        id: 'nd_inst_9',
        name: 'Flow Cytometer',
        aliases: ['flow cytometer', 'facs', 'cytometer'],
        category: 'Instruments',
        difficulty: 'Hard',
        clues: [
          'I focus heterogeneous cell suspensions into a single-file laminar hydrodynamic stream.',
          'I illuminate each passing cell with multiple lasers (blue, red, violet) at a rate of 10,000 cells per second.',
          'I measure forward light scatter (FSC) for cell size and side scatter (SSC) for internal granularity.',
          'Immunologists use my multi-color fluorescence detectors to immunophenotype T-cell subsets like CD4 and CD8.'
        ],
        didYouKnow: 'Fluorescence-Activated Cell Sorting (FACS) charges droplets containing individual cells, deflecting target cells into collection tubes with 99% purity.'
      },
      {
        id: 'nd_inst_10',
        name: 'Sonicator',
        aliases: ['sonicator', 'ultrasonic homogenizer', 'probe sonicator'],
        category: 'Instruments',
        difficulty: 'Medium',
        clues: [
          'I am a laboratory instrument with a titanium probe tip submerged into chilled biological samples.',
          'I convert electrical energy into intense high-frequency acoustic sound waves at 20 kHz.',
          'I generate microscopic vapor bubbles that violently collapse in a phenomenon called acoustic cavitation.',
          'I am used to shear viscous high-molecular-weight genomic DNA for NGS libraries and lyse stubborn cell walls.'
        ],
        didYouKnow: 'Acoustic cavitation generates localized micro-hotspots reaching 5,000 K and high shear pressure waves that mechanically shatter cell envelopes.'
      },
      {
        id: 'nd_chem_1',
        name: 'Ethidium Bromide',
        aliases: ['ethidium bromide', 'etbr'],
        category: 'Chemicals',
        difficulty: 'Medium',
        clues: [
          'I am a planar aromatic cation that intercalates between stacked base pairs of double-stranded DNA.',
          'When bound to DNA and excited with ultraviolet light (302 nm), I emit bright orange fluorescence (590 nm).',
          'I increase the fluorescence quantum yield of DNA nearly 20-fold, revealing microscopic gel bands.',
          'Because I distort DNA base stacking, I am a potent mutagen requiring nitrile gloves and charcoal filtration.'
        ],
        didYouKnow: 'Safer alternative DNA gel stains like GelRed and SYBR Safe use bulky multi-ring structures that cannot readily penetrate living cell membranes.'
      },
      {
        id: 'nd_chem_2',
        name: 'Agarose',
        aliases: ['agarose', 'agarose powder'],
        category: 'Chemicals',
        difficulty: 'Easy',
        clues: [
          'I am a linear polysaccharide polymer purified from red marine seaweed (Rhodophyta).',
          'When boiled in electrophoresis buffer (TAE/TBE) and cooled below 40°C, I form a porous 3D hydrogel.',
          'My uncharged neutral matrix allows negatively charged DNA fragments to migrate toward the anode.',
          'I am the standard matrix used to resolve, size, and purify DNA fragments from 100 bp to 20 kb.'
        ],
        didYouKnow: 'Agarose gels resolve DNA based on logarithmic inverse sieving: smaller fragments navigate the porous meshwork much faster than large ones.'
      },
      {
        id: 'nd_chem_3',
        name: 'Tris-EDTA Buffer',
        aliases: ['tris-edta buffer', 'te buffer', 'tris edta', 'te'],
        category: 'Chemicals',
        difficulty: 'Medium',
        clues: [
          'I am the premier preservative buffer solution used worldwide to dissolve and store DNA and RNA.',
          'My first component is a pH buffer maintaining a neutral to slightly alkaline pH around 8.0.',
          'My second component is a divalent cation chelating agent that sequesters magnesium ions (Mg2+).',
          'By depriving DNase nucleases of their essential catalytic magnesium cofactors, I protect DNA from degradation.'
        ],
        didYouKnow: 'EDTA binds Mg2+ with an affinity constant exceeding 10^8 M^-1, rendering cellular trace nucleases completely inactive.'
      },
      {
        id: 'nd_chem_4',
        name: 'Dimethyl Sulfoxide',
        aliases: ['dimethyl sulfoxide', 'dmso'],
        category: 'Chemicals',
        difficulty: 'Medium',
        clues: [
          'I am a polar aprotic organosulfur liquid solvent with chemical formula (CH3)2SO.',
          'I penetrate cell membranes and disrupt water crystal lattice formation at subzero temperatures.',
          'I am added at 5% to 10% concentration to cryopreservation media for mammalian cells stored in liquid nitrogen.',
          'In PCR reactions, I disrupt secondary structures in GC-rich templates to facilitate primer annealing.'
        ],
        didYouKnow: 'DMSO prevents lethal intracellular ice crystallization when freezing valuable mammalian hybridomas and stem cell lines.'
      },
      {
        id: 'nd_chem_5',
        name: 'Coomassie Brilliant Blue',
        aliases: ['coomassie brilliant blue', 'coomassie blue', 'coomassie', 'bradford dye'],
        category: 'Chemicals',
        difficulty: 'Medium',
        clues: [
          'I am a triphenylmethane dye commonly prepared in an acidic phosphoric acid and ethanol formulation.',
          'In acidic solution, I exist in a red-brown cationic state with maximum absorbance at 465 nm.',
          'When I bind basic (arginine, lysine) and aromatic amino acids, I shift into a brilliant unprotonated blue form.',
          'My absorbance shift to 595 nm forms the quantitative biochemical basis of the famous Bradford Protein Assay.'
        ],
        didYouKnow: 'Marion Bradford published the Coomassie-based Bradford assay in 1976; it remains one of the top 50 most-cited scientific papers of all time!'
      },
      {
        id: 'nd_chem_6',
        name: 'IPTG',
        aliases: ['iptg', 'isopropyl beta-d-1-thiogalactopyranoside', 'isopropyl thiogalactoside'],
        category: 'Chemicals',
        difficulty: 'Hard',
        clues: [
          'I am a synthetic molecular mimic of allolactose containing a non-hydrolyzable sulfur ether linkage.',
          'I bind the LacI repressor protein with high affinity, inducing a conformational change that releases the operator.',
          'Because E. coli beta-galactosidase cannot metabolize or degrade my thioglycoside bond, my concentration remains constant.',
          'I am added to recombinant cultures to trigger high-level T7 promoter expression of target proteins in BL21(DE3).'
        ],
        didYouKnow: 'Unlike lactose, IPTG cannot be cleaved by beta-galactosidase, providing permanent, unattenuated induction of recombinant expression vectors.'
      },
      {
        id: 'nd_chem_7',
        name: 'Dithiothreitol',
        aliases: ['dithiothreitol', 'dtt', 'cleland\'s reagent', 'clelands reagent'],
        category: 'Chemicals',
        difficulty: 'Hard',
        clues: [
          'I am a small redox-active organic molecule discovered by W. Wallace Cleland in 1964.',
          'I contain two terminal thiol (-SH) groups in the threo conformation.',
          'I quantitatively reduce covalent disulfide crosslinks (-S-S-) between cysteine residues into free sulfhydryls.',
          'I form a thermodynamically stable six-membered cyclic disulfide ring upon oxidation.'
        ],
        didYouKnow: 'DTT is added to protein loading dye to fully reduce disulfide bonds, ensuring polypeptides unfold into uniform linear shapes for SDS-PAGE.'
      },
      {
        id: 'nd_chem_8',
        name: 'Sodium Dodecyl Sulfate',
        aliases: ['sodium dodecyl sulfate', 'sds', 'sodium lauryl sulfate', 'sls'],
        category: 'Chemicals',
        difficulty: 'Medium',
        clues: [
          'I am an amphipathic anionic organosulfate surfactant with a 12-carbon aliphatic tail.',
          'I disrupt non-covalent hydrophobic and hydrogen bonds, denaturing native protein conformations.',
          'I bind proteins at a remarkably uniform stoichiometry of approximately 1.4 grams of detergent per gram of protein.',
          'I impart a uniform net negative charge-to-mass ratio, allowing proteins to be separated solely by molecular weight.'
        ],
        didYouKnow: 'Because SDS provides a constant negative charge density, protein migration through polyacrylamide gels is directly proportional to log(molecular weight).'
      },
      {
        id: 'nd_elem_1',
        name: 'Phosphorus-32',
        aliases: ['phosphorus-32', 'p-32', 'p32', 'phosphorus 32'],
        category: 'Elements',
        difficulty: 'Medium',
        clues: [
          'I am a radioactive beta-emitting isotope with a half-life of 14.3 days.',
          'I emit high-energy beta particles that require thick plexiglass acrylic shielding rather than lead.',
          'Hershey and Chase grew bacteriophage in my radiolabeled culture to selectively tag viral nucleic acid backbones.',
          'My incorporation into alpha-labeled dNTPs allowed Sanger to visualize radioactive DNA sequencing bands on X-ray films.'
        ],
        didYouKnow: 'Phosphorus-32 was crucial for proving that DNA—not protein—carries genetic heredity, because phosphorus is present in DNA but absent in protein.'
      },
      {
        id: 'nd_elem_2',
        name: 'Carbon',
        aliases: ['carbon', 'c'],
        category: 'Elements',
        difficulty: 'Easy',
        clues: [
          'I am the central chemical element of all terrestrial organic chemistry and life.',
          'My atomic number is 6 and I possess 4 valence electrons in my outer shell.',
          'I can form stable covalent single, double, and triple bonds with myself and other nonmetals.',
          'I form the tetrahedrally branching molecular backbone of DNA, proteins, carbohydrates, and lipids.'
        ],
        didYouKnow: 'Carbon\'s unique ability to form catenated chains of unlimited length and complex chiral rings is why an entire discipline (Organic Chemistry) is dedicated to it.'
      },
      {
        id: 'nd_elem_3',
        name: 'Sulfur',
        aliases: ['sulfur', 's', 'sulphur'],
        category: 'Elements',
        difficulty: 'Medium',
        clues: [
          'I am a nonmetallic chemical element with atomic number 16 sitting directly beneath oxygen on the periodic table.',
          'I am present in the amino acids methionine and cysteine, but absent in normal nucleic acids.',
          'Hershey and Chase used my radioactive isotope Sulfur-35 (S-35) to tag viral protein coats in their blender experiment.',
          'My covalent disulfide bonds crosslink antibody chains and stabilize tertiary enzyme structures.'
        ],
        didYouKnow: 'Insulin requires three precise disulfide bonds formed between sulfur atoms in cysteine residues to achieve its active hormone structure.'
      },
      {
        id: 'nd_elem_4',
        name: 'Nitrogen',
        aliases: ['nitrogen', 'n'],
        category: 'Elements',
        difficulty: 'Easy',
        clues: [
          'I make up approximately 78% of Earth\'s atmosphere in the form of an inert diatomic gas (N2).',
          'My atomic number is 7, and I form the basic amine (-NH2) group of all 20 standard amino acids.',
          'Meselson and Stahl grew bacteria in my heavy isotope Nitrogen-15 to prove semiconservative DNA replication.',
          'I form the heterocyclic purine (A, G) and pyrimidine (C, T, U) bases that encode the genetic language.'
        ],
        didYouKnow: 'Because molecular N2 has a triple covalent bond with 945 kJ/mol bond energy, biological nitrogen fixation by nitrogenase requires 16 ATP per N2 molecule!'
      },
      {
        id: 'nd_elem_5',
        name: 'Magnesium',
        aliases: ['magnesium', 'mg', 'mg2+'],
        category: 'Elements',
        difficulty: 'Medium',
        clues: [
          'I am an alkaline earth metal with atomic number 12 that exists in biological systems as a divalent cation (Mg2+).',
          'I sit at the exact coordination center of the porphyrin-like chlorin ring in chlorophyll molecules.',
          'I electrostatically neutralize the repulsive negative charges of the polyphosphate backbone of ATP.',
          'DNA polymerases and restriction endonucleases coordinate two of my ions to activate nucleophilic attack during catalysis.'
        ],
        didYouKnow: 'Almost all cellular ATP is actually complexed as Mg-ATP2-, meaning enzymes using ATP are chemically recognizing the magnesium chelate complex!'
      },
      {
        id: 'nd_plant_1',
        name: 'Arabidopsis thaliana',
        aliases: ['arabidopsis thaliana', 'arabidopsis', 'thale cress', 'mouse-ear cress'],
        category: 'Plants',
        difficulty: 'Medium',
        clues: [
          'I am a small flowering weed belonging to the mustard (Brassicaceae) family.',
          'I have a rapid six-week life cycle from seed to seed and can produce thousands of seeds per plant.',
          'My compact nuclear genome was the very first plant genome to be completely sequenced in 2000.',
          'I am the universal model organism for plant genetics, flower development (ABC model), and hormone signaling.'
        ],
        didYouKnow: 'Arabidopsis thaliana has a tiny diploid genome of ~135 megabase pairs with minimal junk repetitive DNA, making it ideal for genetic mapping.'
      },
      {
        id: 'nd_anim_1',
        name: 'Drosophila melanogaster',
        aliases: ['drosophila melanogaster', 'drosophila', 'fruit fly', 'common fruit fly'],
        category: 'Animals',
        difficulty: 'Easy',
        clues: [
          'I am a small two-winged insect with brick-red compound eyes that hovers over ripe bananas.',
          'Thomas Hunt Morgan used my white-eyed mutants in the famous Columbia University Fly Room.',
          'My giant polytene salivary chromosomes exhibit visible banded puffs where active transcription occurs.',
          'I am the preeminent animal genetic model used to discover sex linkage, crossing over, and Hox body patterning.'
        ],
        didYouKnow: 'Over 75% of human disease-causing genes have functional homologues in Drosophila melanogaster, making it invaluable for cancer and neurological research.'
      },
      {
        id: 'nd_anim_2',
        name: 'Caenorhabditis elegans',
        aliases: ['caenorhabditis elegans', 'c. elegans', 'nematode', 'roundworm'],
        category: 'Animals',
        difficulty: 'Hard',
        clues: [
          'I am a free-living, transparent microscopic soil nematode measuring approximately 1 millimeter in length.',
          'An adult hermaphrodite of my species has an invariant cell lineage of exactly 959 somatic cells.',
          'Sydney Brenner introduced me to study nervous system development and programmed cell death (apoptosis).',
          'Fire and Mello discovered RNA interference (RNAi) by injecting double-stranded RNA into my gonads.'
        ],
        didYouKnow: 'Every single one of the 959 somatic cells in an adult C. elegans hermaphrodite has been mapped with an invariant fate from zygote to adult.'
      },
      {
        id: 'nd_anim_3',
        name: 'Danio rerio',
        aliases: ['danio rerio', 'zebrafish', 'd. rerio'],
        category: 'Animals',
        difficulty: 'Medium',
        clues: [
          'I am a small tropical freshwater minnow native to the rivers of South Asia, featuring 5 horizontal blue stripes.',
          'My females lay hundreds of eggs weekly that are fertilized externally and develop outside the mother.',
          'My embryos and larvae are completely optically transparent, allowing scientists to watch organs form in live microscopes.',
          'I possess remarkable regenerative powers: I can completely regenerate my heart muscle, fins, and retinas after injury.'
        ],
        didYouKnow: 'Zebrafish embryos are so transparent that fluorescently tagged immune cells or metastatic cancer cells can be filmed moving through live blood vessels.'
      },
      {
        id: 'nd_everyday_1',
        name: 'Photosynthesis',
        aliases: ['photosynthesis', 'oxygenic photosynthesis'],
        category: 'Everyday Science',
        difficulty: 'Easy',
        clues: [
          'I am the biochemical process powering virtually all trophic life and oxygen on planet Earth.',
          'I occur inside double-membraned chloroplasts within eukaryotic plant and algae cells.',
          'My light reactions photolyze water molecules, releasing molecular oxygen (O2) and protons.',
          'My Calvin-Benson-Bassham cycle uses the enzyme RuBisCO to fix gaseous CO2 into three-carbon sugars.'
        ],
        didYouKnow: 'RuBisCO (Ribulose-1,5-bisphosphate carboxylase-oxygenase) is the most abundant protein on Earth, making up over 40% of leaf soluble protein!'
      }
    ],

    // --------------------------------------------------------------------------
    // 2. WORD SEARCH PACKS (Preserved for backward-compatibility)
    // --------------------------------------------------------------------------
    wordSearchPacks: [
      {
        name: 'Molecular Cloning & PCR',
        words: ['PLASMID', 'PRIMER', 'LIGASE', 'VECTOR', 'ENZYME', 'TAQ']
      },
      {
        name: 'Microbial Superstars',
        words: ['BACILLUS', 'YEAST', 'ECOLI', 'THERMUS', 'AGRO', 'MOLD']
      }
    ],

    // --------------------------------------------------------------------------
    // 3. UNSCRAMBLE THE WORD (40 Curated Terms Across Easy, Medium, Hard)
    // --------------------------------------------------------------------------
    unscrambleWords: [
      { word: 'PLASMID', category: 'Genetic Engineering', difficulty: 'Easy', definition: 'A small, circular, double-stranded DNA molecule distinct from chromosomal DNA, widely used as a gene cloning vector.' },
      { word: 'ENZYME', category: 'Biochemistry', difficulty: 'Easy', definition: 'A biological macromolecule that acts as a catalyst, significantly accelerating specific chemical reactions without being consumed.' },
      { word: 'PCR', category: 'Biotechnology', difficulty: 'Easy', definition: 'A Nobel Prize-winning molecular technique that amplifies a specific segment of DNA into millions of copies via thermal cycling.' },
      { word: 'AGAROSE', category: 'Laboratory Reagents', difficulty: 'Easy', definition: 'A linear polysaccharide extracted from red seaweed used to prepare porous horizontal gel matrices for electrophoresis.' },
      { word: 'CODON', category: 'Genetics', difficulty: 'Easy', definition: 'A sequence of three consecutive DNA or RNA nucleotides that corresponds to a specific amino acid or stop signal during protein synthesis.' },
      { word: 'LIGASE', category: 'Molecular Biology', difficulty: 'Easy', definition: 'A molecular glue enzyme that catalyzes the formation of covalent phosphodiester bonds to join adjacent DNA fragments.' },
      { word: 'CLONING', category: 'Genetic Engineering', difficulty: 'Easy', definition: 'The process of generating genetically identical copies of a biological entity, cell, or recombinant DNA sequence.' },
      { word: 'CENTRIFUGE', category: 'Instruments', difficulty: 'Easy', definition: 'A high-speed rotational laboratory machine that applies centrifugal force to separate fluids and precipitates of different densities.' },
      { word: 'OPERON', category: 'Microbiology', difficulty: 'Medium', definition: 'A functioning unit of genomic DNA containing a cluster of genes under the control of a single promoter and operator in prokaryotes.' },
      { word: 'ELECTROPHORESIS', category: 'Techniques', difficulty: 'Hard', definition: 'A laboratory method that separates charged biomolecules like DNA, RNA, or proteins across a gel matrix using an applied electric field.' },
      { word: 'LYSOZYME', category: 'Biochemistry', difficulty: 'Medium', definition: 'An antimicrobial enzyme naturally found in tears and egg white that cleaves the beta-1,4-glycosidic bonds in bacterial peptidoglycan cell walls.' },
      { word: 'NUCLEOTIDE', category: 'Molecular Biology', difficulty: 'Medium', definition: 'The fundamental monomeric building block of nucleic acids, consisting of a nitrogenous base, a pentose sugar, and one or more phosphate groups.' },
      { word: 'CRISPR', category: 'Genome Editing', difficulty: 'Medium', definition: 'Clustered Regularly Interspaced Short Palindromic Repeats, an adaptive bacterial immune system adapted for targeted RNA-guided genome engineering.' },
      { word: 'TELOMERASE', category: 'Cell Biology', difficulty: 'Hard', definition: 'A specialized ribonucleoprotein reverse transcriptase enzyme that elongates the repetitive terminal caps of eukaryotic chromosomes.' },
      { word: 'BIOREACTOR', category: 'Bioprocess Engineering', difficulty: 'Medium', definition: 'An engineered vessel that maintains controlled environmental parameters (temperature, pH, dissolved oxygen) for industrial microbial or cell culture.' },
      { word: 'HYBRIDOMA', category: 'Immunology', difficulty: 'Hard', definition: 'A hybrid cell produced by fusing an immortal myeloma tumor cell with a specific antibody-producing B lymphocyte, used to produce monoclonal antibodies.' },
      { word: 'TRANSCRIPTION', category: 'Molecular Biology', difficulty: 'Medium', definition: 'The enzymatic process by which the genetic code in a DNA template strand is copied into a complementary messenger RNA molecule by RNA polymerase.' },
      { word: 'AUTOCLAVE', category: 'Instruments', difficulty: 'Easy', definition: 'A pressurized steam sterilization chamber operating at 121°C and 15 psi to eliminate all living microorganisms, viruses, and bacterial endospores.' },
      { word: 'TRANSLATION', category: 'Molecular Biology', difficulty: 'Medium', definition: 'The cellular process wherein ribosomes decode the nucleotide sequence of messenger RNA to synthesize polypeptide chains with specific amino acid sequences.' },
      { word: 'RIBOSOME', category: 'Cell Biology', difficulty: 'Easy', definition: 'A complex macromolecular machine composed of ribosomal RNA and proteins that coordinates peptide bond synthesis during protein translation.' },
      { word: 'EPIGENETICS', category: 'Genetics', difficulty: 'Hard', definition: 'Heritable chemical modifications of genomic DNA or chromatin (such as methylation and histone acetylation) that alter gene expression without changing the DNA sequence.' },
      { word: 'PRIMER', category: 'Biotechnology', difficulty: 'Easy', definition: 'A short single-stranded oligonucleotide sequence complementary to a target template strand, providing a 3\'-hydroxyl group for DNA polymerase extension.' },
      { word: 'MUTATION', category: 'Genetics', difficulty: 'Easy', definition: 'A permanent heritable change in the nucleotide sequence of an organism\'s genome, including single-nucleotide variants, insertions, deletions, and inversions.' },
      { word: 'CHROMATIN', category: 'Cell Biology', difficulty: 'Medium', definition: 'The eukaryotic structural complex composed of genomic double-stranded DNA wrapped tightly around octamers of basic histone proteins to form nucleosomes.' },
      { word: 'POLYPEPTIDE', category: 'Biochemistry', difficulty: 'Medium', definition: 'A continuous, unbranched polymer chain consisting of multiple amino acid residues joined covalently via amide peptide bonds.' },
      { word: 'RESTRICTION', category: 'Molecular Biology', difficulty: 'Medium', definition: 'An enzymatic bacterial defense mechanism employing endonucleases that recognize and cleave specific palindromic foreign viral DNA sequences.' },
      { word: 'SOUTHERN', category: 'Techniques', difficulty: 'Medium', definition: 'A classic molecular blotting technique developed by Edwin Southern that detects specific DNA restriction fragments immobilized on a membrane via hybridization.' },
      { word: 'NORTHERN', category: 'Techniques', difficulty: 'Medium', definition: 'An RNA gel electrophoresis blotting and hybridization technique designed to identify and quantify specific intact messenger RNA transcripts.' },
      { word: 'WESTERN', category: 'Techniques', difficulty: 'Medium', definition: 'An analytical immunoblotting method used to detect specific target proteins transferred from an SDS-PAGE gel onto a membrane using labeled antibodies.' },
      { word: 'RECOMBINANT', category: 'Genetic Engineering', difficulty: 'Medium', definition: 'Novel synthetic DNA molecules formed by laboratory genetic engineering techniques that combine genetic sequences derived from disparate biological organisms.' },
      { word: 'METABOLISM', category: 'Biochemistry', difficulty: 'Easy', definition: 'The complete collective network of enzyme-catalyzed biochemical reactions within an organism that catabolizes nutrients for energy and anabolizes cellular components.' },
      { word: 'KINASE', category: 'Biochemistry', difficulty: 'Easy', definition: 'A regulatory enzyme that catalyzes the transfer of high-energy phosphate groups from ATP to specific substrate proteins or small molecules.' },
      { word: 'CASSETTE', category: 'Genetic Engineering', difficulty: 'Hard', definition: 'A modular, self-contained recombinant DNA fragment containing a promoter, coding sequence, and terminator that can be readily transplanted between vectors.' },
      { word: 'ANNEALING', category: 'Biotechnology', difficulty: 'Medium', definition: 'The thermal cycling stage of PCR where cooling allows single-stranded oligonucleotide primers to hybridize specifically with complementary target template sequences.' },
      { word: 'DENATURATION', category: 'Biochemistry', difficulty: 'Medium', definition: 'The process of disrupting native secondary, tertiary, or quaternary non-covalent structures of proteins or double-stranded nucleic acids using heat or chemical chaotropes.' },
      { word: 'ELUTION', category: 'Techniques', difficulty: 'Hard', definition: 'The chromatographic process of extracting and washing an adsorbed chemical or biological molecule off an affinity or ion-exchange resin using an adjusted mobile phase.' },
      { word: 'SUPERNATANT', category: 'Laboratory Methods', difficulty: 'Hard', definition: 'The clear liquid phase remaining directly above a compacted solid pellet after high-speed centrifugation of a cellular or chemical suspension.' },
      { word: 'BIOINFORMATICS', category: 'Computational Biology', difficulty: 'Hard', definition: 'The interdisciplinary scientific discipline developing algorithms, computational tools, and databases to analyze, annotate, and interpret high-throughput biological omics data.' },
      { word: 'APTAMER', category: 'Biotechnology', difficulty: 'Hard', definition: 'A short synthetic single-stranded oligonucleotide (DNA or RNA) or peptide engineered via SELEX to fold into defined 3D shapes that bind specific targets with antibody-like affinity.' },
      { word: 'TRANSFECTION', category: 'Cell Biology', difficulty: 'Hard', definition: 'The deliberate laboratory introduction of exogenous naked or encapsulated nucleic acids into cultured eukaryotic cells using chemical, lipid, or physical methods.' }
    ],

    // --------------------------------------------------------------------------
    // 4. MATCH & CONNECT (10 Curricula Sets, 60 Authentic Pairs)
    // --------------------------------------------------------------------------
    matchSets: [
      {
        title: 'Laboratory Instruments & Operational Principles',
        pairs: [
          { term: 'Thermocycler', principle: 'Peltier heating and cooling block that automates DNA amplification thermal cycles' },
          { term: 'Biosafety Cabinet', principle: 'Laminar HEPA air curtain workstation that protects operator, sample, and room environment' },
          { term: 'Microcentrifuge', principle: 'High-speed radial acceleration separating precipitates and cells based on density' },
          { term: 'Spectrophotometer', principle: 'Diffraction grating and photodiode calculating concentration using the Beer-Lambert law' },
          { term: 'Autoclave', principle: 'Saturated steam under 15 psi pressure raising chamber temperature to 121°C' },
          { term: 'Sonicator', principle: 'High-frequency acoustic sound waves generating violent micro-cavitation shear' }
        ]
      },
      {
        title: 'Microorganisms & Industrial Applications',
        pairs: [
          { term: 'Saccharomyces cerevisiae', principle: 'Anaerobic ethanol fermentation of sugars for commercial brewing and baking' },
          { term: 'Aspergillus niger', principle: 'Industrial mold fermenting high-tonnage citric acid and pectinase enzymes' },
          { term: 'Thermus aquaticus', principle: 'Thermophilic bacterium supplying thermostable Taq DNA polymerase for automated PCR' },
          { term: 'Agrobacterium tumefaciens', principle: 'Soil plant pathogen engineered to deliver recombinant T-DNA into crop plants' },
          { term: 'Penicillium chrysogenum', principle: 'Filamentous fungal mold producing the beta-lactam antibiotic penicillin' },
          { term: 'Bacillus subtilis', principle: 'Spore-forming soil bacterium secreting high titers of industrial proteases' }
        ]
      },
      {
        title: 'Biochemical Reagents & Laboratory Functions',
        pairs: [
          { term: 'Agarose', principle: 'Red seaweed polysaccharide forming horizontal gels for resolving DNA fragments' },
          { term: 'Ethidium Bromide', principle: 'Fluorescent planar polycyclic intercalating dye for visualizing DNA under UV light' },
          { term: 'Tris-EDTA Buffer', principle: 'Chelates divalent magnesium cofactors (Mg2+) to inhibit nuclease degradation' },
          { term: 'DMSO', principle: 'Polar aprotic cryoprotectant preventing intracellular ice crystal formation' },
          { term: 'IPTG', principle: 'Non-hydrolyzable synthetic lactose mimic permanently derepressing the lac operon' },
          { term: 'DTT (Cleland\'s Reagent)', principle: 'Reduces covalent disulfide crosslinks into free cysteine sulfhydryl groups' }
        ]
      },
      {
        title: 'Chemical Elements & Biochemical Roles',
        pairs: [
          { term: 'Phosphorus', principle: 'Forms phosphodiester backbones of nucleic acids and high-energy bonds of ATP' },
          { term: 'Carbon', principle: 'Tetravalent structural backbone forming chiral chains and rings of organic macromolecules' },
          { term: 'Sulfur', principle: 'Constituent of methionine and cysteine forming covalent tertiary disulfide bonds' },
          { term: 'Nitrogen', principle: 'Constituent of amine backbones and purine/pyrimidine genetic alphabet bases' },
          { term: 'Magnesium', principle: 'Essential divalent catalytic cofactor (Mg2+) for polymerases, kinases, and chlorophyll' },
          { term: 'Iron', principle: 'Heme group coordination center binding molecular oxygen in hemoglobin and cytochromes' }
        ]
      },
      {
        title: 'Model Organisms & Cardinal Discoveries',
        pairs: [
          { term: 'Drosophila melanogaster', principle: 'Thomas Hunt Morgan\'s fly model proving chromosomal sex linkage and gene mapping' },
          { term: 'Arabidopsis thaliana', principle: 'First sequenced plant model defining ABC genetic flower organogenesis' },
          { term: 'Escherichia coli', principle: 'Jacob and Monod\'s bacterial workhorse defining operon gene transcription' },
          { term: 'Caenorhabditis elegans', principle: 'Sydney Brenner\'s nematode model mapping invariant apoptosis cell lineage' },
          { term: 'Danio rerio', principle: 'Optically transparent vertebrate embryos allowing in vivo vascular tracking' },
          { term: 'Bacteriophage T4', principle: 'Hershey-Chase blender experiment proving DNA is the physical molecule of heredity' }
        ]
      },
      {
        title: 'Everyday Phenomena & Scientific Explanations',
        pairs: [
          { term: 'Bread Dough Rising', principle: 'Carbon dioxide gas produced anaerobically during yeast carbohydrate fermentation' },
          { term: 'Milk Curdling into Yogurt', principle: 'Lactic acid from Lactobacillus lowering pH until milk caseins precipitate' },
          { term: 'Green Plant Pigmentation', principle: 'Chlorophyll absorbing red and blue photon wavelengths while reflecting green' },
          { term: 'Enzymatic Fruit Browning', principle: 'Polyphenol oxidase oxidizing phenolic compounds into brown melanins upon air exposure' },
          { term: 'Cut Apple Preserved by Lemon', principle: 'Citric acid lowering pH and ascorbic acid acting as an antioxidant against polyphenol oxidase' },
          { term: 'DNA Extraction Soap & Salt', principle: 'Detergent lyses lipid membranes while sodium ions neutralize negative DNA charges' }
        ]
      },
      {
        title: 'Restriction Enzymes & Cleavage Specificities',
        pairs: [
          { term: 'EcoRI', principle: 'Recognizes palindromic 5\'-G^AATTC-3\' leaving sticky single-stranded 5\' overhangs' },
          { term: 'BamHI', principle: 'Cleaves palindromic sequence 5\'-G^GATCC-3\' isolated from Bacillus amyloliquefaciens' },
          { term: 'HindIII', principle: 'Recognizes 5\'-A^AGCTT-3\' first isolated from Haemophilus influenzae strain Rd' },
          { term: 'SmaI', principle: 'Cleaves palindromic 5\'-CCC^GGG-3\' directly in the center to produce flush blunt ends' },
          { term: 'NotI', principle: 'Rare 8-base-pair restriction enzyme cleaving 5\'-GC^GGCCGC-3\' for large genomic mapping' },
          { term: 'TaqI', principle: 'Thermophilic endonuclease from Thermus aquaticus cleaving 5\'-T^CGA-3\' at 65°C' }
        ]
      },
      {
        title: 'Omics Technologies & Research Horizons',
        pairs: [
          { term: 'Genomics', principle: 'Comprehensive sequencing, mapping, and functional annotation of complete organismal DNA genomes' },
          { term: 'Transcriptomics', principle: 'Global profiling and quantification of all expressed RNA transcripts using RNA-seq' },
          { term: 'Proteomics', principle: 'Large-scale analysis of total protein expression, complexes, and post-translational modifications' },
          { term: 'Metabolomics', principle: 'Systematic profiling of cellular small-molecule chemical metabolites and biochemical intermediates' },
          { term: 'Epigenomics', principle: 'High-throughput mapping of DNA methylation and chromatin histone chemical modifications' },
          { term: 'Metagenomics', principle: 'Direct sequencing of uncultured mixed microbial community genomes from environmental samples' }
        ]
      },
      {
        title: 'Downstream Bioprocessing & Separation Units',
        pairs: [
          { term: 'Affinity Chromatography', principle: 'High-specificity separation exploiting biospecific ligand binding (e.g. Ni-NTA for His6-tags)' },
          { term: 'Tangential Flow Filtration', principle: 'Cross-flow membrane filtration where liquid sweeps across the filter to prevent fouling' },
          { term: 'Lyophilization', principle: 'Low-temperature vacuum freeze-drying sublimating ice to stabilize labile biologics' },
          { term: 'Analytical Ultracentrifugation', principle: 'Measures sedimentation velocity to determine macromolecular molecular weight and oligomerization' },
          { term: 'Ammonium Sulfate Precipitation', principle: 'Salting-out hydrophobic proteins by competing for water of hydration molecules' },
          { term: 'Microfluidic Droplet Sorting', principle: 'Picoliter-scale oil droplet emulsion encapsulating and screening single cells at kilohertz rates' }
        ]
      },
      {
        title: 'Immunological Assays & Molecular Diagnostics',
        pairs: [
          { term: 'Sandwich ELISA', principle: 'Quantifies target antigens immobilized between matched capture and detection antibodies' },
          { term: 'Flow Cytometry', principle: 'Multiparametric single-cell optical analysis measuring size, granularity, and fluorescent markers' },
          { term: 'Surface Plasmon Resonance', principle: 'Label-free optical biosensor measuring real-time association (ka) and dissociation (kd) binding kinetics' },
          { term: 'Western Blotting', principle: 'Immunodetection of specific SDS-PAGE separated proteins transferred to nitrocellulose membranes' },
          { term: 'Lateral Flow Strip', principle: 'Capillary point-of-care strip utilizing gold nanoparticle conjugated antibodies (pregnancy / rapid antigen)' },
          { term: 'Quantitative Real-Time PCR', principle: 'Fluorescent dye or probe monitoring of DNA synthesis cycles to quantify initial template copy number' }
        ]
      }
    ],

    // --------------------------------------------------------------------------
    // 5. ESCAPE THE LAB (3 Sequential 5-Station Containment Escape Rooms)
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
      },
      {
        id: 'lab_escape_beta',
        title: 'Cryogenic Pilot Plant Bioreactor Overpressure',
        briefing: 'Warning: Pilot fermentation vessel #4 has experienced sudden pneumatic overpressure! Recalibrate the sterilization sensors, chemostat dilution rate, and sterile air filters to vent the airlock.',
        stations: [
          {
            stationNumber: 1,
            title: 'Station 1: Steam Sterilization Temperature',
            location: 'Autoclave Jacket Pressure Transducer',
            scenario: 'To safely vent the vessel, enter the standard international moist-heat sterilization temperature in degrees Celsius (integer only) used for heat-tolerant microbial culture media at 15 psi gauge pressure:',
            prompt: 'Enter the standard autoclave sterilization temperature in °C:',
            answer: '121',
            acceptableAnswers: ['121', '121°C', '121C'],
            hint: 'Water boils at 100°C at 1 atm, but under 15 psi (1.03 bar) gauge pressure, steam reaches this exact temperature.',
            explanation: '121°C (250°F) saturated steam kills vegetative cells and endospores within 15–20 minutes.'
          },
          {
            stationNumber: 2,
            title: 'Station 2: Sterile Air Filter Pore Rating',
            location: 'Sterile Air Inlet Manifold',
            scenario: 'The inlet vent requires entering the standard absolute pore size in micrometers (microns) of membrane filters used for sterile filtration of heat-sensitive biological fluids:',
            prompt: 'Enter the standard sterile membrane filter pore size (e.g. 0.22):',
            answer: '0.22',
            acceptableAnswers: ['0.22', '0.22 MICRON', '0.22 UM', '0.2'],
            hint: 'Standard biological sterile filtration uses 0.22 micron (or 0.2 micron) PES/PVDF membranes to retain Brevundimonas diminuta.',
            explanation: '0.22 micrometer pore-size membrane filters retain all standard bacteria and fungi, sterilizing heat-labile reagents.'
          },
          {
            stationNumber: 3,
            title: 'Station 3: Monod Growth Kinetics at Half-Velocity',
            location: 'Nutrient Feed Flow Controller',
            scenario: 'In Monod fermentation kinetics [mu = mu_max * S / (Ks + S)], when the limiting substrate concentration [S] exactly equals the affinity constant Ks, the specific growth rate (mu) equals what fraction of mu_max? (Enter as a fraction like 1/2 or percentage like 50%):',
            prompt: 'Enter the fraction of mu_max achieved when [S] = Ks (e.g. 1/2 or 0.5):',
            answer: '0.5',
            acceptableAnswers: ['0.5', '1/2', '50%', 'HALF'],
            hint: 'When S = Ks, mu = mu_max * Ks / (2Ks) = 0.5 mu_max.',
            explanation: 'By definition, the substrate constant Ks is the substrate concentration at which the specific growth rate reaches half its maximum value.'
          },
          {
            stationNumber: 4,
            title: 'Station 4: Oxygen Transfer Volumetric Coefficient',
            location: 'Dissolved Oxygen Polarographic Probe',
            scenario: 'Enter the 3-letter scientific abbreviation representing the Volumetric Mass Transfer Coefficient for oxygen transfer from sparged gas bubbles to the liquid fermentation broth:',
            prompt: 'Enter the standard 3-letter oxygen transfer coefficient parameter (e.g. kLa):',
            answer: 'KLA',
            acceptableAnswers: ['KLA', 'K_LA', 'K_L A'],
            hint: 'It combines the liquid-film mass transfer coefficient (kL) and the gas-liquid specific interfacial surface area (a).',
            explanation: 'kLa (volumetric mass transfer coefficient) characterizes the oxygenation capacity and aeration efficiency of an aerobic bioreactor.'
          },
          {
            stationNumber: 5,
            title: 'Station 5: Chemostat Steady-State Balance',
            location: 'Master Effluent Harvest Valve',
            scenario: 'In a continuous chemostat bioreactor operating at steady state without cell death, the dilution rate (D = Flow / Volume) is mathematically identical to which biological parameter? (Enter the Greek letter name or abbreviation for specific growth rate):',
            prompt: 'Enter the parameter name or symbol that equals dilution rate D (e.g. mu or growth rate):',
            answer: 'MU',
            acceptableAnswers: ['MU', 'GROWTH RATE', 'SPECIFIC GROWTH RATE'],
            hint: 'At steady state, dX/dt = (mu - D)X = 0, so D = mu.',
            explanation: 'In steady-state continuous culture, dilution rate D strictly governs the specific microbial growth rate mu (D = mu).'
          }
        ]
      },
      {
        id: 'lab_escape_gamma',
        title: 'Automated High-Throughput Genomics Core Lockdown',
        briefing: 'Warning: The next-generation sequencing core robotic liquid handlers have triggered an automated data lock! Solve the molecular sequencing puzzles to reboot the security server.',
        stations: [
          {
            stationNumber: 1,
            title: 'Station 1: Sanger Chain Terminator Nucleotide',
            location: 'Capillary Electrophoresis Sequencer Array',
            scenario: 'Sanger sequencing relies on synthetic nucleotides that lack both the 2\' and 3\' hydroxyl groups on the deoxyribose ring, preventing further phosphodiester chain elongation. Enter the 5-letter abbreviation for dideoxynucleotide triphosphates:',
            prompt: 'Enter the 5-letter abbreviation for dideoxy chain terminators (e.g. ddNTP):',
            answer: 'DDNTP',
            acceptableAnswers: ['DDNTP', 'DDNTPS'],
            hint: 'Normal DNA synthesis uses dNTPs (deoxynucleotides); Sanger uses dideoxynucleotides (ddNTPs).',
            explanation: 'ddNTPs (dideoxynucleotide triphosphates) lack the 3\'-OH necessary for DNA polymerase to add the next incoming base.'
          },
          {
            stationNumber: 2,
            title: 'Station 2: Phred Base Quality Score Accuracy',
            location: 'Primary Demultiplexing Server Console',
            scenario: 'A sequencing read base call has a Phred Quality Score of Q30 (error probability P = 10^(-Q/10) = 1 in 1,000). What is the base-call accuracy percentage corresponding to Q30? (Enter as a percentage like 99.9%):',
            prompt: 'Enter the statistical accuracy percentage for a Q30 base call (e.g. 99.9%):',
            answer: '99.9%',
            acceptableAnswers: ['99.9%', '99.9', '0.999'],
            hint: '1 error in 1,000 calls means 999 correct calls out of 1,000 (99.9%).',
            explanation: 'A Phred score of Q30 indicates a 99.9% base call accuracy (1 in 1,000 probability of an incorrect base call).'
          },
          {
            stationNumber: 3,
            title: 'Station 3: Messenger RNA Affinity Capture Ligand',
            location: 'Poly-A Magnetic Bead Separation Rack',
            scenario: 'To isolate mature eukaryotic mRNA from total cellular RNA, magnetic beads are coated with synthetic oligonucleotides of repeating thymine bases that hybridize to the mRNA 3\' poly-A tail. What is this oligonucleotide called? (e.g. Oligo-dT):',
            prompt: 'Enter the standard term for thymidine oligonucleotide capture probes:',
            answer: 'OLIGO-DT',
            acceptableAnswers: ['OLIGO-DT', 'OLIGODT', 'OLIGO DT', 'POLY-T', 'POLYT'],
            hint: 'It is a polymer of deoxythymidine (dT) that base-pairs with adenine (A).',
            explanation: 'Oligo(dT) magnetic beads hybridize specifically to the 3\' polyadenylated tails of eukaryotic mRNAs, washing away 95% of background ribosomal RNA.'
          },
          {
            stationNumber: 4,
            title: 'Station 4: DNA Nanodrop Purity Ratio',
            location: 'Microvolume Spectrophotometric Reader',
            scenario: 'Enter the standard optical absorbance ratio A260 / A280 (to one decimal place, e.g. 1.8) that signifies pure, contaminant-free double-stranded DNA in TE buffer:',
            prompt: 'Enter the ideal A260/A280 purity ratio for pure DNA (e.g. 1.8):',
            answer: '1.8',
            acceptableAnswers: ['1.8', '~1.8'],
            hint: 'Pure DNA has an A260/A280 of 1.8; pure RNA is 2.0; lower values indicate protein or phenol contamination.',
            explanation: 'An A260/A280 ratio of ~1.8 reflects high-purity double-stranded DNA with minimal aromatic protein contamination.'
          },
          {
            stationNumber: 5,
            title: 'Station 5: CRISPR PAM Sequence for SpCas9',
            location: 'Master Genome Engineering Workstation',
            scenario: 'Streptococcus pyogenes Cas9 (SpCas9) requires a specific 3-nucleotide Protospacer Adjacent Motif (PAM) directly 3\' of the target DNA protospacer where N is any nucleotide. Enter this 3-letter PAM sequence:',
            prompt: 'Enter the 3-letter canonical PAM motif for SpCas9 (e.g. NGG):',
            answer: 'NGG',
            acceptableAnswers: ['NGG', '5-NGG-3', '5\'-NGG-3\''],
            hint: 'It consists of any base (N) followed by two guanines (G).',
            explanation: 'SpCas9 recognizes the 5\'-NGG-3\' PAM motif to initiate local DNA duplex melting and R-loop formation with the guide RNA.'
          }
        ]
      }
    ],
    pathwayOrdering: [
      {
        id: 'pathway_1',
        title: 'PCR Thermal Cycling Steps',
        description: 'Arrange the three cardinal steps of a single standard PCR cycle in correct sequential order:',
        steps: [
          { id: 's1', text: 'Denaturation of double-stranded template DNA at 94°C–95°C', correctOrder: 1 },
          { id: 's2', text: 'Annealing of oligonucleotide forward and reverse primers at 55°C–65°C', correctOrder: 2 },
          { id: 's3', text: 'Enzymatic elongation/extension catalyzed by Taq polymerase at 72°C', correctOrder: 3 }
        ]
      },
      {
        id: 'pathway_2',
        title: 'Eukaryotic Pre-mRNA Processing to Translation',
        description: 'Order the developmental journey of an mRNA molecule from transcription to peptide translation:',
        steps: [
          { id: 'm1', text: 'RNA Polymerase II initiates transcription at core promoter TATA box', correctOrder: 1 },
          { id: 'm2', text: 'Addition of 7-methylguanosine cap to 5\' end of nascent transcript', correctOrder: 2 },
          { id: 'm3', text: 'Spliceosome excises introns and ligates mature coding exons', correctOrder: 3 },
          { id: 'm4', text: 'Cleavage and polyadenylation of 3\' terminus forming poly-A tail', correctOrder: 4 },
          { id: 'm5', text: 'Nuclear export through nuclear pore complex into cytoplasm', correctOrder: 5 },
          { id: 'm6', text: 'Small ribosomal subunit scans for Kozak sequence to start translation', correctOrder: 6 }
        ]
      },
      {
        id: 'pathway_3',
        title: 'CRISPR-Cas9 Gene Knockout Mechanism',
        description: 'Order the molecular sequence of events during targeted CRISPR-Cas9 genome editing:',
        steps: [
          { id: 'c1', text: 'sgRNA forms ribonucleoprotein (RNP) complex with Cas9 endonuclease', correctOrder: 1 },
          { id: 'c2', text: 'Cas9 interrogates genomic DNA and binds 5\'-NGG-3\' PAM motif', correctOrder: 2 },
          { id: 'c3', text: 'R-loop formation with 20-nt guide RNA complementary to target protospacer', correctOrder: 3 },
          { id: 'c4', text: 'RuvC and HNH catalytic domains induce double-strand break 3 bp upstream of PAM', correctOrder: 4 },
          { id: 'c5', text: 'Error-prone NHEJ repair introduces frameshift indels (gene knockout)', correctOrder: 5 }
        ]
      },
      {
        id: 'pathway_4',
        title: 'Glycolysis (Embden-Meyerhof-Parnas Pathway)',
        description: 'Arrange the key enzymatic stages converting glucose to pyruvate in the cytosol:',
        steps: [
          { id: 'g1', text: 'Hexokinase phosphorylates glucose to glucose-6-phosphate (consumes 1 ATP)', correctOrder: 1 },
          { id: 'g2', text: 'Phosphoglucose isomerase converts G6P to fructose-6-phosphate', correctOrder: 2 },
          { id: 'g3', text: 'PFK-1 catalyzes committed phosphorylation to fructose-1,6-bisphosphate', correctOrder: 3 },
          { id: 'g4', text: 'Aldolase cleaves F1,6BP into DHAP and glyceraldehyde-3-phosphate', correctOrder: 4 },
          { id: 'g5', text: 'GAPDH & PGK oxidize G3P, generating NADH and substrate-level ATP', correctOrder: 5 },
          { id: 'g6', text: 'Pyruvate kinase transfers phosphate from PEP to ADP, yielding pyruvate + ATP', correctOrder: 6 }
        ]
      },
      {
        id: 'pathway_5',
        title: 'Citric Acid (Krebs / TCA) Cycle',
        description: 'Order the mitochondrial matrix reactions of the tricarboxylic acid cycle:',
        steps: [
          { id: 't1', text: 'Citrate synthase condenses acetyl-CoA with oxaloacetate to form citrate', correctOrder: 1 },
          { id: 't2', text: 'Aconitase isomerizes citrate to isocitrate via cis-aconitate', correctOrder: 2 },
          { id: 't3', text: 'Isocitrate dehydrogenase oxidatively decarboxylates isocitrate to alpha-ketoglutarate', correctOrder: 3 },
          { id: 't4', text: 'Alpha-ketoglutarate dehydrogenase forms succinyl-CoA, NADH, and CO2', correctOrder: 4 },
          { id: 't5', text: 'Succinyl-CoA synthetase generates GTP/ATP via substrate-level phosphorylation', correctOrder: 5 },
          { id: 't6', text: 'Succinate dehydrogenase, fumarase, and malate dehydrogenase regenerate oxaloacetate', correctOrder: 6 }
        ]
      },
      {
        id: 'pathway_6',
        title: 'Mitochondrial Electron Transport & Oxidative Phosphorylation',
        description: 'Order the flow of electrons and protons across the inner mitochondrial membrane:',
        steps: [
          { id: 'e1', text: 'Complexes I & II oxidize NADH and FADH2, transferring electrons to ubiquinone (CoQ)', correctOrder: 1 },
          { id: 'e2', text: 'Ubiquinol (CoQH2) shuttles electrons to Complex III (cytochrome bc1)', correctOrder: 2 },
          { id: 'e3', text: 'Cytochrome c carries single electrons from Complex III to Complex IV', correctOrder: 3 },
          { id: 'e4', text: 'Complex IV reduces molecular O2 to H2O while pumping protons into intermembrane space', correctOrder: 4 },
          { id: 'e5', text: 'Proton-motive force drives F0F1-ATP synthase rotation to phosphorylate ADP', correctOrder: 5 }
        ]
      },
      {
        id: 'pathway_7',
        title: 'Urea Cycle (Ornithine Cycle)',
        description: 'Arrange the hepatic nitrogen-detoxification steps converting toxic ammonia into urea:',
        steps: [
          { id: 'u1', text: 'Carbamoyl phosphate synthetase I combines NH4+ and HCO3- in mitochondria', correctOrder: 1 },
          { id: 'u2', text: 'Ornithine transcarbamylase condenses carbamoyl phosphate with ornithine to citrulline', correctOrder: 2 },
          { id: 'u3', text: 'Argininosuccinate synthetase ligates citrulline with aspartate using ATP', correctOrder: 3 },
          { id: 'u4', text: 'Argininosuccinate lyase cleaves argininosuccinate into arginine and fumarate', correctOrder: 4 },
          { id: 'u5', text: 'Arginase hydrolyzes arginine to excrete urea and regenerate ornithine', correctOrder: 5 }
        ]
      },
      {
        id: 'pathway_8',
        title: 'Calvin-Benson Cycle (C3 Carbon Fixation)',
        description: 'Order the chloroplast stroma reactions fixing atmospheric CO2 into triose phosphates:',
        steps: [
          { id: 'cb1', text: 'RuBisCO carboxylates ribulose-1,5-bisphosphate (RuBP) yielding two 3-PGA molecules', correctOrder: 1 },
          { id: 'cb2', text: 'Phosphoglycerate kinase phosphorylates 3-PGA to 1,3-bisphosphoglycerate using ATP', correctOrder: 2 },
          { id: 'cb3', text: 'GAPDH reduces 1,3-BPG to glyceraldehyde-3-phosphate (G3P) using NADPH', correctOrder: 3 },
          { id: 'cb4', text: 'One net G3P exits the cycle for sucrose or starch biosynthesis', correctOrder: 4 },
          { id: 'cb5', text: 'Transketolase and phosphoribulokinase regenerate RuBP from remaining trioses', correctOrder: 5 }
        ]
      },
      {
        id: 'pathway_9',
        title: 'Fatty Acid Beta-Oxidation (Mitochondrial Matrix)',
        description: 'Arrange the steps breaking down long-chain fatty acids into acetyl-CoA:',
        steps: [
          { id: 'fa1', text: 'Acyl-CoA synthetase activates cytosolic fatty acid to fatty acyl-CoA', correctOrder: 1 },
          { id: 'fa2', text: 'Carnitine shuttle (CPT-I & CPT-II) transports acyl group into mitochondrial matrix', correctOrder: 2 },
          { id: 'fa3', text: 'Acyl-CoA dehydrogenase introduces a trans-double bond, generating FADH2', correctOrder: 3 },
          { id: 'fa4', text: 'Enoyl-CoA hydratase & L-3-hydroxyacyl-CoA dehydrogenase produce NADH', correctOrder: 4 },
          { id: 'fa5', text: 'Beta-ketothiolase cleaves 3-ketoacyl-CoA, releasing acetyl-CoA + shortened acyl-CoA', correctOrder: 5 }
        ]
      },
      {
        id: 'pathway_10',
        title: 'Pentose Phosphate Pathway (PPP)',
        description: 'Order the cytosolic reactions generating NADPH and ribose-5-phosphate:',
        steps: [
          { id: 'pp1', text: 'Glucose-6-phosphate dehydrogenase (G6PD) oxidizes G6P, generating the first NADPH', correctOrder: 1 },
          { id: 'pp2', text: '6-Phosphogluconolactonase hydrolyzes the lactone ring to 6-phosphogluconate', correctOrder: 2 },
          { id: 'pp3', text: '6-Phosphogluconate dehydrogenase releases CO2 and second NADPH, forming ribulose-5-P', correctOrder: 3 },
          { id: 'pp4', text: 'Ribose-5-phosphate isomerase converts ribulose-5-P into ribose-5-P for nucleotides', correctOrder: 4 },
          { id: 'pp5', text: 'Transketolase and transaldolase convert excess pentoses back to F6P and G3P', correctOrder: 5 }
        ]
      },
      {
        id: 'pathway_11',
        title: 'Prokaryotic DNA Replication Fork Progression',
        description: 'Arrange the enzymatic events at a bacterial chromosomal replication fork:',
        steps: [
          { id: 'dr1', text: 'DnaA initiator proteins bind oriC AT-rich 9-mer/13-mer repeats to melt duplex', correctOrder: 1 },
          { id: 'dr2', text: 'DnaB helicase unwinds parental dsDNA while SSB stabilizes single strands', correctOrder: 2 },
          { id: 'dr3', text: 'DnaG primase synthesizes short RNA primers with free 3\'-OH ends', correctOrder: 3 },
          { id: 'dr4', text: 'DNA Polymerase III holoenzyme extends leading strand and Okazaki fragments', correctOrder: 4 },
          { id: 'dr5', text: 'DNA Polymerase I removes RNA primers via 5\'->3\' exonuclease and fills gaps', correctOrder: 5 },
          { id: 'dr6', text: 'DNA Ligase seals phosphodiester nicks between adjacent Okazaki fragments', correctOrder: 6 }
        ]
      },
      {
        id: 'pathway_12',
        title: 'Lac Operon Induction in E. coli',
        description: 'Order the dual positive and negative regulatory events activating lac transcription:',
        steps: [
          { id: 'lo1', text: 'Glucose depletion activates adenylate cyclase, elevating intracellular cAMP', correctOrder: 1 },
          { id: 'lo2', text: 'cAMP binds catabolite activator protein (CAP/CRP), inducing conformational change', correctOrder: 2 },
          { id: 'lo3', text: 'Intracellular allolactose binds the LacI tetrameric repressor protein', correctOrder: 3 },
          { id: 'lo4', text: 'LacI repressor dissociates from the operator (lacO) site', correctOrder: 4 },
          { id: 'lo5', text: 'CAP-cAMP recruits RNA Polymerase to transcribe polycistronic lacZYA mRNA', correctOrder: 5 }
        ]
      },
      {
        id: 'pathway_13',
        title: 'Western Blot (Immunoblotting) Workflow',
        description: 'Arrange the laboratory steps for specific protein detection by immunoblotting:',
        steps: [
          { id: 'wb1', text: 'Lyse cells in RIPA buffer with protease inhibitors and quantify protein (BCA)', correctOrder: 1 },
          { id: 'wb2', text: 'Separate denatured proteins by molecular weight using SDS-PAGE', correctOrder: 2 },
          { id: 'wb3', text: 'Electrotransfer resolved protein bands onto PVDF or nitrocellulose membrane', correctOrder: 3 },
          { id: 'wb4', text: 'Block non-specific binding sites on membrane using 5% BSA or non-fat milk', correctOrder: 4 },
          { id: 'wb5', text: 'Probe with target-specific primary antibody followed by HRP-secondary antibody', correctOrder: 5 },
          { id: 'wb6', text: 'Add ECL substrate and image chemiluminescent protein bands', correctOrder: 6 }
        ]
      },
      {
        id: 'pathway_14',
        title: 'Sanger (Dideoxy) DNA Sequencing',
        description: 'Order the chain-termination sequencing workflow from template to chromatogram:',
        steps: [
          { id: 'ss1', text: 'Denature dsDNA template and anneal a single sequence-specific primer', correctOrder: 1 },
          { id: 'ss2', text: 'DNA polymerase extends primer using dNTPs mixed with fluorescent ddNTPs', correctOrder: 2 },
          { id: 'ss3', text: 'Random ddNTP incorporation (lacking 3\'-OH) terminates strand elongation', correctOrder: 3 },
          { id: 'ss4', text: 'Capillary electrophoresis resolves fluorescent fragments at 1-nt resolution', correctOrder: 4 },
          { id: 'ss5', text: 'Laser detector reads dye peaks in order to call the 5\'->3\' base sequence', correctOrder: 5 }
        ]
      },
      {
        id: 'pathway_15',
        title: 'Gluconeogenesis Bypass Reactions',
        description: 'Order the irreversible bypass steps synthesizing glucose from pyruvate:',
        steps: [
          { id: 'gn1', text: 'Pyruvate carboxylase converts mitochondrial pyruvate into oxaloacetate (OAA)', correctOrder: 1 },
          { id: 'gn2', text: 'PEPCK decarboxylates and phosphorylates oxaloacetate into PEP using GTP', correctOrder: 2 },
          { id: 'gn3', text: 'Fructose-1,6-bisphosphatase hydrolyzes F1,6BP to F6P (bypassing PFK-1)', correctOrder: 3 },
          { id: 'gn4', text: 'Glucose-6-phosphatase in the ER lumen cleaves G6P into free glucose', correctOrder: 4 },
          { id: 'gn5', text: 'Free glucose is exported from hepatocytes into bloodstream via GLUT2', correctOrder: 5 }
        ]
      }
    ]
  };

  // --- 3. Canonical Timezone & Deterministic Selection Engine (Asia/Kolkata IST) ---

  /**
   * Calculates the canonical daily period key in Asia/Kolkata (IST).
   * Format: "YYYY-MM-DD" (e.g., "2026-10-17").
   */
  function getIstDateKey(date = new Date()) {
    try {
      return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(date);
    } catch (_) {
      const istOffset = 5.5 * 60 * 60 * 1000;
      return new Date(date.getTime() + istOffset).toISOString().slice(0, 10);
    }
  }

  /**
   * Calculates canonical time metrics until the next 12:00 AM IST reset.
   */
  function getIstMidnightInfo(now = new Date(), serverOffsetMs = 0) {
    const adjustedNow = new Date(now.getTime() + serverOffsetMs);
    const istDateStr = getIstDateKey(adjustedNow);
    const [year, month, day] = istDateStr.split('-').map(Number);

    // In IST (UTC+05:30), midnight at the start of IST day D is at 18:30:00 UTC of day D-1.
    // Therefore the upcoming midnight for current istDateStr is year-month-day at 18:30:00 UTC.
    const nextMidnightUtc = new Date(Date.UTC(year, month - 1, day, 18, 30, 0, 0));
    let msUntilMidnight = nextMidnightUtc.getTime() - adjustedNow.getTime();
    if (msUntilMidnight <= 0) {
      nextMidnightUtc.setUTCDate(nextMidnightUtc.getUTCDate() + 1);
      msUntilMidnight = nextMidnightUtc.getTime() - adjustedNow.getTime();
    }

    const secondsUntilMidnight = Math.max(0, Math.floor(msUntilMidnight / 1000));
    const hours = Math.floor(secondsUntilMidnight / 3600);
    const minutes = Math.floor((secondsUntilMidnight % 3600) / 60);
    const seconds = secondsUntilMidnight % 60;

    return {
      istDateStr,
      nextResetIso: nextMidnightUtc.toISOString(),
      msUntilMidnight,
      secondsUntilMidnight,
      formattedCountdown: `${hours}h ${minutes}m ${seconds}s`
    };
  }

  /**
   * 32-bit FNV-1a Hash function for deterministic seed generation.
   */
  function hashString(str) {
    let hash = 2166136261;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  /**
   * Mulberry32 High-Entropy Pseudo-Random Number Generator.
   */
  function createPrng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /**
   * Deterministically selects unique questions for a given (periodKey, gameId, studentId).
   * - Partitions pool into non-overlapping daily windows when pool >= 2 * count.
   * - Shuffles within the daily window based on student ID to provide unique order per student.
   * - Guarantees zero duplicate questions within a single day's challenge.
   * - Never invents or fabricates questions.
   */
  function deterministicSelect(pool, count, periodKey, gameId, studentId = 'guest') {
    if (!pool || pool.length === 0) return { items: [], insufficient: true };

    // If pool is smaller than requested count, use all available items without duplicating
    if (pool.length <= count) {
      return { items: pool.slice(), insufficient: pool.length < count };
    }

    const [y, m, d] = periodKey.split('-').map(Number);
    const dayNumber = Math.floor(Date.UTC(y, m - 1, d) / 86400000);

    let windowItems = [];
    const numWindows = Math.floor(pool.length / count);

    if (numWindows >= 2) {
      // Clean non-overlapping window rotation: Day 0 -> window 0, Day 1 -> window 1, etc.
      const currentWindow = dayNumber % numWindows;
      const startIdx = currentWindow * count;
      windowItems = pool.slice(startIdx, startIdx + count);
    } else {
      // Sliding window offset
      const startIdx = (dayNumber * count) % pool.length;
      const wrapped = pool.slice(startIdx).concat(pool.slice(0, startIdx));
      windowItems = wrapped.slice(0, count);
    }

    // Deterministic student-specific shuffle
    const seed = hashString(`${periodKey}:${gameId}:${studentId}`);
    const prng = createPrng(seed);

    const shuffled = windowItems.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(prng() * (i + 1));
      const temp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = temp;
    }

    return { items: shuffled, insufficient: false };
  }

  // --- 4. Arcade State & Local Persistence Manager ---
  class BioBuddyArcadeManager {
    constructor() {
      this.storageKey = 'biobuddy_arcade_progress';
      this.audio = new ArcadeAudio();
      this.serverOffsetMs = 0;
      this.lastSyncDate = null;
      this.state = this.loadState();
      this.activeGame = null;
      this.gameState = {};
      // Defer background server time fetch until idle to keep initial startup fast
      if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(() => {
          this.fetchServerTime();
        });
      } else {
        setTimeout(() => {
          this.fetchServerTime();
        }, 3500);
      }
    }

    getStorage() {
      if (typeof window !== 'undefined' && window.localStorage) return window.localStorage;
      if (typeof global !== 'undefined' && global.localStorage) return global.localStorage;
      return null;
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
        unlockedAchievements: [],
        students: {} // Isolated student progress: { [studentId]: { dailyChallenges: { [date]: { ... } } } }
      };

      const storage = this.getStorage();
      if (!storage) {
        return defaultState;
      }

      try {
        const raw = storage.getItem(this.storageKey);
        if (!raw) return defaultState;
        const parsed = JSON.parse(raw);
        return {
          ...defaultState,
          ...parsed,
          students: parsed.students || {}
        };
      } catch (e) {
        console.warn('[Arcade] Could not read local progress:', e);
        return defaultState;
      }
    }

    saveState() {
      const storage = this.getStorage();
      if (!storage) return;
      try {
        storage.setItem(this.storageKey, JSON.stringify(this.state));
        this.syncWithProfileGamification();
      } catch (e) {
        console.warn('[Arcade] Could not save progress:', e);
      }
    }

    getStudentId() {
      if (typeof window !== 'undefined' && window.BioBuddyAuth && typeof window.BioBuddyAuth.getUser === 'function') {
        const u = window.BioBuddyAuth.getUser();
        if (u && u.id) return String(u.id);
      }
      return 'guest';
    }

    isAuthenticatedStudent() {
      const id = this.getStudentId();
      return Boolean(id && id !== 'guest' && !id.startsWith('guest_') && id !== 'anonymous');
    }

    getCanonicalDate() {
      return getIstDateKey(new Date(Date.now() + this.serverOffsetMs));
    }

    getResetInfo() {
      return getIstMidnightInfo(new Date(), this.serverOffsetMs);
    }

    async fetchServerTime() {
      if (typeof window === 'undefined' || typeof fetch === 'undefined') return;
      try {
        const headers = {};
        if (window.BioBuddyAuth && typeof window.BioBuddyAuth.getToken === 'function') {
          const t = window.BioBuddyAuth.getToken();
          if (t) headers['Authorization'] = `Bearer ${t}`;
        }
        const res = await fetch('/api/arcade/daily', { headers, cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data && data.serverTime) {
            this.serverOffsetMs = data.serverTime - Date.now();
            this.lastSyncDate = data.periodKey;
            if (Array.isArray(data.dailyQuestions) && data.dailyQuestions.length > 0) {
              this.serverDailyQuestions = { periodKey: data.periodKey, questions: data.dailyQuestions };
            }
            this.updateHubStats();
          }
        }
      } catch (_) {
        // Fallback to local clock in Asia/Kolkata
      }
      if (this.isAuthenticatedStudent()) {
        this.syncCloudProgress().catch(() => {});
      }
    }

    async syncCloudProgress() {
      if (typeof window === 'undefined' || typeof fetch === 'undefined') return;
      const studentId = this.getStudentId();
      if (!this.isAuthenticatedStudent()) return;

      let authToken = null;
      if (window.BioBuddyAuth) {
        if (typeof window.BioBuddyAuth.getToken === 'function') {
          authToken = window.BioBuddyAuth.getToken();
        } else if (typeof window.BioBuddyAuth.getSession === 'function') {
          const sess = window.BioBuddyAuth.getSession();
          if (sess && sess.access_token) authToken = sess.access_token;
        }
      }

      try {
        const headers = {};
        if (authToken) headers['Authorization'] = `Bearer ${authToken}`;
        const res = await fetch(`/api/arcade/user-progress?userId=${encodeURIComponent(studentId)}`, {
          headers,
          cache: 'no-store'
        });
        if (!res.ok) return;
        const data = await res.json();
        if (!data || !data.ok) return;

        const periodKey = data.periodKey || this.getCanonicalDate();
        if (data.completedGames && typeof data.completedGames === 'object') {
          for (const [gameId, isCompleted] of Object.entries(data.completedGames)) {
            if (isCompleted) {
              const prog = this.getDailyChallengeProgress(gameId, periodKey, studentId);
              prog.isCompleted = true;
              prog.completedCount = prog.totalLimit;
              prog.syncedToCloud = true;
              this.saveDailyChallengeProgress(gameId, prog, periodKey, studentId);
            }
          }
        }

        if (data.lifetimePoints !== undefined && data.lifetimePoints !== null) {
          if (window.BioBuddyGamification && window.BioBuddyGamification.profile) {
            if (data.lifetimePoints > (window.BioBuddyGamification.profile.lifetimePoints || 0)) {
              window.BioBuddyGamification.profile.lifetimePoints = data.lifetimePoints;
              window.BioBuddyGamification.saveProfile();
              if (typeof window.dispatchEvent === 'function' && typeof CustomEvent !== 'undefined') {
                window.dispatchEvent(new CustomEvent('biobuddy:pointsUpdated', {
                  detail: { pointsAdded: 0, newTotal: data.lifetimePoints, reason: 'Arcade Cloud Sync' }
                }));
              }
            }
          }
        }

        if (typeof this.updateHubStats === 'function') {
          this.updateHubStats();
        }
      } catch (_) {
        // Graceful offline fallback
      }
    }

    // Isolated Daily Challenge Progress Retrieval
    getDailyChallengeProgress(gameId, periodKey = this.getCanonicalDate(), studentId = this.getStudentId()) {
      if (!this.state.students) this.state.students = {};
      if (!this.state.students[studentId]) this.state.students[studentId] = { dailyChallenges: {} };
      if (!this.state.students[studentId].dailyChallenges) this.state.students[studentId].dailyChallenges = {};
      if (!this.state.students[studentId].dailyChallenges[periodKey]) {
        this.state.students[studentId].dailyChallenges[periodKey] = {};
      }

      const challenges = this.state.students[studentId].dailyChallenges[periodKey];
      if (!challenges[gameId]) {
        const limits = {
          nameDetective: 10,
          unscramble: 10,
          matchConnect: 10,
          escapeLab: 5, // Established intentional limit
          dailyChallenge: 20
        };

        challenges[gameId] = {
          periodKey,
          gameId,
          studentId,
          currentIndex: 0,
          completedCount: 0,
          totalLimit: limits[gameId] || 10,
          score: 0,
          answers: {},
          isCompleted: false,
          completedAt: null,
          xpAwarded: 0
        };
      }

      return challenges[gameId];
    }

    saveDailyChallengeProgress(gameId, progress, periodKey = this.getCanonicalDate(), studentId = this.getStudentId()) {
      if (!this.state.students) this.state.students = {};
      if (!this.state.students[studentId]) this.state.students[studentId] = { dailyChallenges: {} };
      if (!this.state.students[studentId].dailyChallenges) this.state.students[studentId].dailyChallenges = {};
      if (!this.state.students[studentId].dailyChallenges[periodKey]) {
        this.state.students[studentId].dailyChallenges[periodKey] = {};
      }

      this.state.students[studentId].dailyChallenges[periodKey][gameId] = progress;
      this.saveState();

      // Background sync to server if challenge completed
      if (progress.isCompleted) {
        this.syncProgressToServer(gameId, progress);
      }
    }

    async syncProgressToServer(gameId, progress) {
      if (typeof window === 'undefined' || typeof fetch === 'undefined') return { ok: false, error: 'NO_WINDOW' };

      const headers = { 'Content-Type': 'application/json' };
      let authToken = null;
      if (window.BioBuddyAuth) {
        if (typeof window.BioBuddyAuth.getToken === 'function') {
          authToken = window.BioBuddyAuth.getToken();
        } else if (typeof window.BioBuddyAuth.getSession === 'function') {
          const sess = window.BioBuddyAuth.getSession();
          if (sess && sess.access_token) authToken = sess.access_token;
        }
      }
      if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
      }

      this.updateVictorySyncStatus('loading', 'Saving score and updating leaderboard...');

      try {
        const res = await fetch('/api/arcade/progress', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            gameId,
            periodKey: progress.periodKey,
            score: progress.score,
            questionsCompleted: progress.completedCount,
            totalQuestions: progress.totalLimit,
            isCompleted: progress.isCompleted,
            userId: this.getStudentId()
          })
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          const errMsg = errData.message || 'Server error while saving score.';
          this.updateVictorySyncStatus('error', errMsg);
          return { ok: false, error: errData.error || 'SERVER_ERROR', message: errMsg };
        }

        const data = await res.json();
        if (data && data.success) {
          // If server returned new authoritative lifetime points, ensure client profile matches
          if (typeof window !== 'undefined' && window.BioBuddyGamification && window.BioBuddyGamification.profile) {
            if (data.newLifetimePoints !== undefined && data.newLifetimePoints !== null) {
              window.BioBuddyGamification.profile.lifetimePoints = data.newLifetimePoints;
              window.BioBuddyGamification.saveProfile();
              window.dispatchEvent(new CustomEvent('biobuddy:pointsUpdated', {
                detail: { pointsAdded: data.pointsAwarded || 0, newTotal: data.newLifetimePoints, reason: `Arcade: ${gameId}` }
              }));
            }
          }

          // Immediate cloud profile sync
          if (window.BioBuddyAuth && typeof window.BioBuddyAuth.syncProfileToCloud === 'function' && window.BioBuddyAuth.isAuthenticated()) {
            try {
              await window.BioBuddyAuth.syncProfileToCloud(window.BioBuddyGamification.getProfile());
            } catch (_) {}
          }

          progress.syncedToCloud = true;
          this.saveState();

          const statusMsg = data.alreadyCompleted
            ? 'Daily challenge already recorded for today (no duplicate rewards).'
            : '✓ Score saved & standings updated on Leaderboard!';
          this.updateVictorySyncStatus('success', statusMsg);
          return { ok: true, data };
        } else {
          this.updateVictorySyncStatus('error', 'Score saved locally; could not sync to leaderboard.');
          return { ok: false, error: 'SAVE_FAILED' };
        }
      } catch (err) {
        this.updateVictorySyncStatus('error', 'Network error. Score saved locally.');
        return { ok: false, error: err.message };
      }
    }

    updateVictorySyncStatus(status, message) {
      if (typeof document === 'undefined') return;
      const statusBox = document.getElementById('arcadeSyncStatusBox');
      if (!statusBox) return;

      if (status === 'loading') {
        statusBox.innerHTML = `
          <div style="display:inline-flex; align-items:center; gap:0.4rem; padding:0.45rem 0.9rem; border-radius:6px; background:rgba(59,130,246,0.1); color:var(--color-primary); font-size:0.85rem; font-weight:600;">
            <i data-lucide="loader" class="btn-icon spin" style="width:16px; height:16px;"></i>
            <span>${message}</span>
          </div>
        `;
      } else if (status === 'success') {
        statusBox.innerHTML = `
          <div style="display:inline-flex; align-items:center; gap:0.4rem; padding:0.45rem 0.9rem; border-radius:6px; background:rgba(16,185,129,0.12); color:#059669; font-size:0.85rem; font-weight:600; border:1px solid rgba(16,185,129,0.25);">
            <i data-lucide="shield-check" class="btn-icon" style="width:16px; height:16px;"></i>
            <span>${message}</span>
          </div>
        `;
      } else {
        statusBox.innerHTML = `
          <div style="display:inline-flex; align-items:center; gap:0.4rem; padding:0.45rem 0.9rem; border-radius:6px; background:rgba(239,68,68,0.1); color:#dc2626; font-size:0.85rem; font-weight:600; border:1px solid rgba(239,68,68,0.25);">
            <i data-lucide="alert-circle" class="btn-icon" style="width:16px; height:16px;"></i>
            <span>${message}</span>
          </div>
        `;
      }
      if (typeof window !== 'undefined' && window.BioBuddyIcons && typeof window.BioBuddyIcons.render === 'function') {
        window.BioBuddyIcons.render(statusBox);
      }
    }

    async reconcileLocalProgress() {
      if (typeof window === 'undefined' || !window.BioBuddyAuth || !window.BioBuddyAuth.isAuthenticated()) return;
      const studentId = this.getStudentId();
      if (!studentId || studentId.startsWith('guest_')) return;

      const studentData = this.state.students && this.state.students[studentId];
      if (!studentData || !studentData.dailyChallenges) return;

      for (const periodKey of Object.keys(studentData.dailyChallenges)) {
        const periodChallenges = studentData.dailyChallenges[periodKey];
        for (const gameId of Object.keys(periodChallenges)) {
          const challenge = periodChallenges[gameId];
          if (challenge && challenge.isCompleted && !challenge.syncedToCloud && (challenge.score || challenge.xpAwarded) > 0) {
            try {
              await this.syncProgressToServer(gameId, challenge);
            } catch (_) {}
          }
        }
      }
    }

    recordDailyQuestionAnswer(gameId, questionId, isCorrect, points = 100, periodKey = this.getCanonicalDate(), studentId = this.getStudentId()) {
      const progress = this.getDailyChallengeProgress(gameId, periodKey, studentId);

      // Prevent duplicate scoring for already answered question
      if (progress.answers[questionId]) {
        return { alreadyAnswered: true, progress, awardedPoints: 0 };
      }

      const awardedPoints = isCorrect ? Math.max(0, points) : 0;
      progress.answers[questionId] = {
        solved: Boolean(isCorrect),
        score: awardedPoints,
        answeredAt: Date.now()
      };

      if (isCorrect) {
        progress.score += awardedPoints;
        progress.completedCount += 1;
        this.addXp(awardedPoints, gameId);
      }

      // Check if all questions in today's challenge are finished
      const answeredKeys = Object.keys(progress.answers || {});
      const totalAnswered = Math.max(progress.completedCount, answeredKeys.length);
      if (totalAnswered >= progress.totalLimit && !progress.isCompleted) {
        progress.completedCount = progress.totalLimit;
        progress.isCompleted = true;
        progress.completedAt = Date.now();
        progress.xpAwarded = progress.score;

        // Manage daily streak
        this.recordConsecutiveStreak(periodKey);
      }

      this.saveDailyChallengeProgress(gameId, progress, periodKey, studentId);
      this.updateHubStats();

      return { alreadyAnswered: false, progress, awardedPoints };
    }

    recordConsecutiveStreak(today = this.getCanonicalDate()) {
      const todayDate = new Date(today + 'T00:00:00Z');
      const yesterday = new Date(todayDate.getTime() - 86400000).toISOString().slice(0, 10);

      if (this.state.lastDailyDate === yesterday) {
        this.state.dailyStreak = (this.state.dailyStreak || 0) + 1;
      } else if (this.state.lastDailyDate !== today) {
        this.state.dailyStreak = 1;
      }

      this.state.lastDailyDate = today;
      this.saveState();
    }

    syncWithProfileGamification(amount = 0, gameKey = '') {
      if (amount > 0 && typeof window !== 'undefined' && window.BioBuddyGamification && typeof window.BioBuddyGamification.awardPoints === 'function') {
        window.BioBuddyGamification.awardPoints(amount, `Arcade: ${gameKey || 'Challenge'}`);
      }
    }

    addXp(amount, gameKey) {
      this.state.totalXp += amount;
      if (gameKey && this.state.gamesPlayed[gameKey] !== undefined) {
        this.state.gamesPlayed[gameKey] += 1;
      }
      this.syncWithProfileGamification(amount, gameKey);
      this.saveState();
      this.updateHubStats();
    }

    toggleSound() {
      this.state.soundEnabled = !this.state.soundEnabled;
      this.audio.enabled = this.state.soundEnabled;
      this.saveState();
      return this.state.soundEnabled;
    }

    // Backward-compatible method for existing tests
    getDailyDateString() {
      return this.getCanonicalDate();
    }

    // Backward-compatible method for existing tests
    checkDailyStatus() {
      const today = this.getDailyDateString();
      const isCompletedToday = this.state.lastDailyDate === today;

      const todayDate = new Date(today + 'T00:00:00Z');
      const yesterday = new Date(todayDate.getTime() - 86400000).toISOString().slice(0, 10);
      const isStreakActive = this.state.lastDailyDate === today || this.state.lastDailyDate === yesterday;

      return {
        today,
        isCompletedToday,
        streak: isStreakActive ? (this.state.dailyStreak || 0) : 0
      };
    }

    // Backward-compatible method for existing tests
    recordDailyCompletion(xpReward = 200) {
      const today = this.getDailyDateString();
      if (this.state.lastDailyDate === today) {
        return { alreadyCompleted: true, streak: this.state.dailyStreak };
      }

      this.recordConsecutiveStreak(today);
      this.addXp(xpReward, 'dailyChallenge');
      return { alreadyCompleted: false, streak: this.state.dailyStreak, xpReward };
    }

    updateHubStats() {
      if (typeof document === 'undefined') return;
      const xpEl = document.getElementById('arcadeTotalXp');
      const streakEl = document.getElementById('arcadeDailyStreak');
      const playedEl = document.getElementById('arcadeTotalPlayed');

      if (xpEl) xpEl.textContent = `${this.state.totalXp} XP`;
      if (streakEl) streakEl.innerHTML = `<i data-lucide="flame" class="btn-icon"></i> ${this.state.dailyStreak || 0} Days`;
      if (playedEl) {
        const total = Object.values(this.state.gamesPlayed || {}).reduce((a, b) => a + b, 0);
        playedEl.textContent = total;
      }

      // Update lobby cards with daily status pills
      const games = ['nameDetective', 'unscramble', 'matchConnect', 'escapeLab', 'dailyChallenge'];
      games.forEach((gameId) => {
        const card = document.querySelector(`[data-arcade-launch="${gameId}"]`);
        if (!card) return;
        const progress = this.getDailyChallengeProgress(gameId);
        let badge = card.querySelector('.arcade-daily-lobby-badge');
        if (!badge) {
          badge = document.createElement('span');
          badge.className = 'arcade-daily-lobby-badge';
          const top = card.querySelector('.arcade-card-top');
          if (top) top.appendChild(badge);
        }

        if (progress.isCompleted) {
          badge.className = 'arcade-daily-lobby-badge completed';
          badge.innerHTML = `<i data-lucide="check-circle" class="btn-icon"></i> Daily Solved (${progress.totalLimit}/${progress.totalLimit})`;
        } else if (progress.completedCount > 0) {
          badge.className = 'arcade-daily-lobby-badge in-progress';
          badge.innerHTML = `<i data-lucide="clock" class="btn-icon"></i> Daily: ${progress.completedCount}/${progress.totalLimit}`;
        } else {
          badge.className = 'arcade-daily-lobby-badge ready';
          badge.innerHTML = `<i data-lucide="sparkles" class="btn-icon"></i> Daily: 0/${progress.totalLimit}`;
        }
      });

      if (window.BioBuddyIcons) window.BioBuddyIcons.render(document.getElementById('arcadeLobbyView'));
    }
  }

  // --- 5. Game Engine Implementation with Full Daily Rotation ---
  class BioBuddyArcade {
    constructor() {
      this.data = ARCADE_DATA;
      this.manager = new BioBuddyArcadeManager();
      this.activeGameId = null;
      this.gameSession = null;
      this.rolloverCheckTimer = null;
    }

    init() {
      this.manager.updateHubStats();
      if (this.manager && typeof this.manager.syncCloudProgress === 'function' && this.manager.isAuthenticatedStudent()) {
        this.manager.syncCloudProgress().catch(() => {});
      }
      this.setupDOMEventHandlers();
      this.startMidnightRolloverWatcher();
    }

    initOrResume(gameId) {
      this.init();
      if (this.manager && typeof this.manager.syncCloudProgress === 'function' && this.manager.isAuthenticatedStudent()) {
        this.manager.syncCloudProgress().catch(() => {});
      }
      if (gameId && gameId !== 'lobby') {
        this.launchGame(gameId);
      } else {
        this.showLobby();
      }
    }

    startMidnightRolloverWatcher() {
      if (this.rolloverCheckTimer) return;
      let lastKnownPeriod = this.manager.getCanonicalDate();

      this.rolloverCheckTimer = setInterval(() => {
        const currentPeriod = this.manager.getCanonicalDate();
        if (currentPeriod !== lastKnownPeriod) {
          lastKnownPeriod = currentPeriod;
          this.handleMidnightRollover(currentPeriod);
        }
      }, 20000); // Check every 20s
    }

    handleMidnightRollover(newPeriod) {
      console.log(`[Arcade] Midnight IST rollover detected: ${newPeriod}`);
      this.manager.updateHubStats();
      if (this.manager && typeof this.manager.syncCloudProgress === 'function' && this.manager.isAuthenticatedStudent()) {
        this.manager.syncCloudProgress().catch(() => {});
      }

      // If on lobby view, refresh stats
      if (!this.activeGameId) {
        this.showLobby();
        if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
          window.showToast('12:00 AM IST: Fresh daily challenges are now available across all Arcade games!', '✨', 5000);
        }
      }
    }

    showLobby() {
      this.activeGameId = null;
      this.gameSession = null;
      const lobby = document.getElementById('arcadeLobbyView');
      const arena = document.getElementById('arcadeGameArena');
      if (lobby) lobby.style.display = 'block';
      if (arena) {
        arena.style.display = 'none';
        arena.innerHTML = '';
      }
      this.manager.updateHubStats();
      if (this.manager && typeof this.manager.syncCloudProgress === 'function' && this.manager.isAuthenticatedStudent()) {
        this.manager.syncCloudProgress().catch(() => {});
      }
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
        case 'pathwayOrdering':
          this.initPathwayOrdering();
          break;
        default:
          this.showLobby();
      }
    }

    /**
     * Standardized Daily Status Header Bar rendered across all 5 games
     */
    renderDailyStatusBar(gameId, progress) {
      const resetInfo = this.manager.getResetInfo();
      const pct = Math.min(100, Math.round((progress.completedCount / progress.totalLimit) * 100));
      const remaining = Math.max(0, progress.totalLimit - progress.completedCount);

      return `
        <div class="arcade-daily-status-bar">
          <div class="arcade-daily-info">
            <span class="arcade-daily-chip">
              <i data-lucide="calendar" class="btn-icon"></i>
              <span>Today\'s Challenge: <strong>${resetInfo.istDateStr} (IST)</strong></span>
            </span>
            <span class="arcade-daily-chip">
              <i data-lucide="check-circle-2" class="btn-icon"></i>
              <span>Completed: <strong>${progress.completedCount}/${progress.totalLimit}</strong></span>
            </span>
            <span class="arcade-daily-chip">
              <i data-lucide="help-circle" class="btn-icon"></i>
              <span>Remaining: <strong>${remaining}</strong></span>
            </span>
            <span class="arcade-daily-chip">
              <i data-lucide="award" class="btn-icon"></i>
              <span>Current Score: <strong>${progress.score} XP</strong></span>
            </span>
            <span class="arcade-daily-chip arcade-daily-reset-chip">
              <i data-lucide="clock" class="btn-icon"></i>
              <span>Next Reset: <strong>${resetInfo.formattedCountdown}</strong> (12:00 AM IST)</span>
            </span>
          </div>
          <div class="arcade-daily-progress-track">
            <div class="arcade-daily-progress-fill" style="width: ${pct}%;"></div>
          </div>
        </div>
      `;
    }

    /**
     * Standardized Completion Victory Screen when daily challenge is completed
     */
    renderDailyVictory(gameTitle, progress) {
      const resetInfo = this.manager.getResetInfo();
      const streak = this.manager.state.dailyStreak || 1;

      return `
        <div class="arcade-victory-banner">
          <div style="display:flex; justify-content:center; margin-bottom:0.75rem;">
            <i data-lucide="trophy" style="width:54px; height:54px; color:var(--color-amber);"></i>
          </div>
          <h3 style="font-size:1.5rem; font-weight:800; color:var(--color-primary); margin-bottom:0.4rem;">
            Today\'s ${gameTitle} Completed!
          </h3>
          <p style="font-size:0.95rem; color:var(--text-secondary); margin-bottom:1.5rem; max-width:580px; margin-left:auto; margin-right:auto;">
            Outstanding work! You solved all <strong>${progress.totalLimit} of ${progress.totalLimit}</strong> daily questions for <strong>${progress.periodKey} (IST)</strong>.
          </p>

          <div style="display:flex; justify-content:center; gap:1.5rem; flex-wrap:wrap; margin-bottom:1.5rem;">
            <div class="arcade-stat-item" style="border:1px solid var(--border-color); border-radius:var(--radius-md); padding:0.75rem 1.25rem;">
              <span class="arcade-stat-label">Total XP Earned</span>
              <span class="arcade-stat-value" style="color:var(--color-primary);">+${progress.score} XP</span>
            </div>
            <div class="arcade-stat-item" style="border:1px solid var(--border-color); border-radius:var(--radius-md); padding:0.75rem 1.25rem;">
              <span class="arcade-stat-label">Daily Streak</span>
              <span class="arcade-stat-value" style="color:#d97706;">${streak} Days</span>
            </div>
          </div>

          <div style="background:var(--bg-app); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:0.9rem 1.25rem; max-width:520px; margin:0 auto 1.5rem auto; font-size:0.88rem; color:var(--text-muted); display:flex; align-items:center; justify-content:center; gap:0.5rem;">
            <i data-lucide="sparkles" class="btn-icon" style="color:var(--color-primary);"></i>
            <span>Tomorrow\'s fresh challenge unlocks at <strong>12:00 AM IST</strong> (${resetInfo.formattedCountdown} remaining).</span>
          </div>

          <div id="arcadeSyncStatusBox" class="arcade-sync-status-box" style="margin-bottom:1.25rem; display:flex; justify-content:center;">
            ${progress.syncedToCloud ? `
              <div style="display:inline-flex; align-items:center; gap:0.4rem; padding:0.45rem 0.9rem; border-radius:6px; background:rgba(16,185,129,0.12); color:#059669; font-size:0.85rem; font-weight:600; border:1px solid rgba(16,185,129,0.25);">
                <i data-lucide="shield-check" class="btn-icon" style="width:16px; height:16px;"></i>
                <span>✓ Score Verified &amp; Saved to Global Leaderboard</span>
              </div>
            ` : `
              <div style="display:inline-flex; align-items:center; gap:0.4rem; padding:0.45rem 0.9rem; border-radius:6px; background:rgba(59,130,246,0.1); color:var(--color-primary); font-size:0.85rem; font-weight:600;">
                <i data-lucide="loader" class="btn-icon spin" style="width:16px; height:16px;"></i>
                <span>Saving score and updating leaderboard...</span>
              </div>
            `}
          </div>

          <div style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap;">
            <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeVictoryLobbyBtn">
              &larr; Return to Arcade Lobby
            </button>
            <button type="button" class="continue-resume-btn" id="arcadeVictoryLeaderboardBtn" style="padding:0.6rem 1.25rem; font-size:0.88rem; display:inline-flex; align-items:center; gap:0.4rem;">
              <i data-lucide="trophy" class="btn-icon"></i> View Leaderboard
            </button>
          </div>
        </div>
      `;
    }

    wireVictoryButtons(arena = document.getElementById('arcadeGameArena')) {
      if (!arena) return;
      const victoryBtn = arena.querySelector('#arcadeVictoryLobbyBtn') || document.getElementById('arcadeVictoryLobbyBtn');
      const backBtn = arena.querySelector('#arcadeBackToLobbyBtn') || document.getElementById('arcadeBackToLobbyBtn');
      const lbBtn = arena.querySelector('#arcadeVictoryLeaderboardBtn') || document.getElementById('arcadeVictoryLeaderboardBtn');

      let lobbyHandled = false;
      const handleLobby = (e) => {
        if (lobbyHandled) return;
        lobbyHandled = true;
        if (e) { e.preventDefault(); e.stopPropagation(); }
        this.showLobby();
      };

      let lbHandled = false;
      const handleLb = (e) => {
        if (lbHandled) return;
        lbHandled = true;
        if (e) { e.preventDefault(); e.stopPropagation(); }
        if (typeof window !== 'undefined' && typeof window.switchView === 'function') {
          window.switchView('leaderboard');
        } else if (window.BioBuddyApp && typeof window.BioBuddyApp.switchView === 'function') {
          window.BioBuddyApp.switchView('leaderboard');
        }
      };

      if (victoryBtn) {
        victoryBtn.addEventListener('click', handleLobby);
        victoryBtn.addEventListener('touchend', handleLobby, { passive: false });
      }
      if (backBtn) {
        backBtn.addEventListener('click', handleLobby);
        backBtn.addEventListener('touchend', handleLobby, { passive: false });
      }
      if (lbBtn) {
        lbBtn.addEventListener('click', handleLb);
        lbBtn.addEventListener('touchend', handleLb, { passive: false });
      }
    }

    // --------------------------------------------------------------------------
    // GAME 1: NAME DETECTIVE (10 Daily Mysteries)
    // --------------------------------------------------------------------------
    initNameDetective(presetIndex = null) {
      const periodKey = this.manager.getCanonicalDate();
      const studentId = this.manager.getStudentId();
      const progress = this.manager.getDailyChallengeProgress('nameDetective', periodKey, studentId);

      // Deterministic selection of 10 items for today
      const { items } = deterministicSelect(this.data.nameDetective, 10, periodKey, 'nameDetective', studentId);

      let activeIdx = presetIndex;
      if (activeIdx === null) {
        const firstUnanswered = items.findIndex((it) => !progress.answers[it.id]);
        activeIdx = firstUnanswered !== -1 ? firstUnanswered : Math.min(progress.completedCount, items.length - 1);
      }
      const item = items[activeIdx];

      this.gameSession = {
        items,
        currentIndex: activeIdx,
        item,
        revealedClues: 1,
        revealedLetters: new Set(),
        maxPoints: 500,
        solved: Boolean(progress.answers[item.id]?.solved),
        givenUp: false,
        progress
      };

      this.renderNameDetectiveUI();
    }

    renderNameDetectiveUI() {
      const arena = document.getElementById('arcadeGameArena');
      if (!arena) return;

      const session = this.gameSession;
      const progress = session.progress;

      // If all 10 questions already completed today, show victory
      if (progress.isCompleted) {
        arena.innerHTML = `
          <div class="arcade-game-container">
            <div class="arcade-header-bar">
              <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
                &larr; Back
              </button>
              <div class="arcade-title-group">
                <span class="arcade-badge-mode"><i data-lucide="search" class="btn-icon"></i> Name Detective</span>
              </div>
            </div>
            ${this.renderDailyVictory('Name Detective Challenge', progress)}
          </div>
        `;
        if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);
        this.wireVictoryButtons(arena);
        return;
      }

      const item = session.item;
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
              &larr; Back
            </button>
            <div class="arcade-title-group">
              <span class="arcade-badge-mode"><i data-lucide="search" class="btn-icon"></i> Name Detective</span>
              <span class="arcade-tag-cat">Mystery ${session.currentIndex + 1} of ${progress.totalLimit} • ${item.category} • ${item.difficulty}</span>
            </div>
            <div class="arcade-score-badge">
              Current Mystery Max: <span id="ndCurrentPoints">${Math.max(100, session.maxPoints - (session.revealedClues - 1) * 100 - session.revealedLetters.size * 50)}</span> XP
            </div>
          </div>

          ${this.renderDailyStatusBar('nameDetective', progress)}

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
              <div style="margin-top:0.75rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
                <button type="button" class="rf-preset-btn" id="ndNextClueBtn">
                  <i data-lucide="lightbulb" class="btn-icon"></i> Request Next Clue (-100 Max Pts)
                </button>
                <button type="button" class="rf-preset-btn" id="ndRevealLetterBtn">
                  <i data-lucide="type" class="btn-icon"></i> Reveal a Letter (-50 Max Pts)
                </button>
                <button type="button" class="rf-preset-btn" id="ndGiveUpBtn" style="color:var(--text-muted);">
                  Give Up &amp; Reveal
                </button>
              </div>
            ` : ''}
          </div>

          ${!session.solved && !session.givenUp ? `
            <form id="ndGuessForm" class="arcade-inline-form" style="margin-top:1.5rem;">
              <input 
                type="text" 
                id="ndGuessInput" 
                class="escape-terminal-input" 
                placeholder="Type the scientific name or common alias..." 
                autocomplete="off" 
                required 
              />
              <button type="submit" class="rf-search-btn">
                <i data-lucide="check" class="btn-icon"></i> Submit Guess
              </button>
            </form>
            <div id="ndFeedbackMessage" style="margin-top:0.75rem; font-size:0.9rem;"></div>
          ` : ''}

          ${session.solved || session.givenUp ? `
            <div class="arcade-victory-banner" style="margin-top:1.5rem;">
              <h3 style="font-size:1.3rem; font-weight:800; color:var(--color-primary); margin-bottom:0.25rem;">
                ${session.solved ? '🎉 Correct Deduction!' : 'Identity Revealed'}
              </h3>
              <p style="font-size:1.1rem; font-weight:700; color:var(--text-main); margin-bottom:0.5rem;">
                ${item.name}
              </p>
              <p style="font-size:0.9rem; color:var(--text-secondary); max-width:600px; margin:0 auto 1.25rem auto;">
                ${item.didYouKnow}
              </p>
              <div style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap;">
                ${session.currentIndex + 1 < progress.totalLimit ? `
                  <button type="button" class="rf-search-btn" id="ndNextMysteryBtn">
                    Continue to Next Mystery (${session.currentIndex + 2}/${progress.totalLimit}) &rarr;
                  </button>
                ` : `
                  <button type="button" class="rf-search-btn" id="ndFinishChallengeBtn">
                    Complete Daily Challenge &rarr;
                  </button>
                `}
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
      const goToLobby = (e) => {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        this.showLobby();
      };
      if (backBtn) {
        backBtn.addEventListener('click', goToLobby);
        backBtn.addEventListener('touchend', goToLobby, { passive: false });
      }
      if (lobbyBtn) {
        lobbyBtn.addEventListener('click', goToLobby);
        lobbyBtn.addEventListener('touchend', goToLobby, { passive: false });
      }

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
          this.manager.recordDailyQuestionAnswer('nameDetective', this.gameSession.item.id, false, 0);
          this.renderNameDetectiveUI();
        });
      }

      const nextMysteryBtn = document.getElementById('ndNextMysteryBtn');
      if (nextMysteryBtn) {
        nextMysteryBtn.addEventListener('click', () => {
          this.initNameDetective(this.gameSession.currentIndex + 1);
        });
      }

      const finishBtn = document.getElementById('ndFinishChallengeBtn');
      if (finishBtn) {
        let finishTriggered = false;
        const handleFinish = (e) => {
          if (finishTriggered) return;
          finishTriggered = true;
          if (e) {
            e.preventDefault();
            e.stopPropagation();
          }
          const periodKey = this.manager.getCanonicalDate();
          const studentId = this.manager.getStudentId();
          const progress = this.manager.getDailyChallengeProgress('nameDetective', periodKey, studentId);
          progress.isCompleted = true;
          progress.completedAt = progress.completedAt || Date.now();
          progress.completedCount = progress.totalLimit;
          progress.xpAwarded = progress.score;

          this.manager.recordConsecutiveStreak(periodKey);
          this.manager.saveDailyChallengeProgress('nameDetective', progress, periodKey, studentId);
          this.manager.updateHubStats();
          this.manager.syncWithProfileGamification(progress.score, 'Name Detective Challenge');
          this.manager.syncProgressToServer('nameDetective', progress);

          if (this.gameSession) {
            this.gameSession.progress = progress;
          }
          this.renderNameDetectiveUI();
        };

        finishBtn.addEventListener('click', handleFinish);
        finishBtn.addEventListener('touchend', handleFinish, { passive: false });
      }

      const form = document.getElementById('ndGuessForm');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const input = document.getElementById('ndGuessInput');
          const guess = (input ? input.value : '').trim().toLowerCase();
          const item = this.gameSession.item;

          const normGuess = guess.replace(/[^a-z0-9]/g, '');
          const normName = item.name.toLowerCase().replace(/[^a-z0-9]/g, '');
          const aliasMatches = (item.aliases || []).some((a) => a.toLowerCase().replace(/[^a-z0-9]/g, '') === normGuess);

          const isCorrect = normGuess === normName || aliasMatches;

          if (isCorrect) {
            this.manager.audio.fanfare();
            this.gameSession.solved = true;
            const pts = Math.max(100, this.gameSession.maxPoints - (this.gameSession.revealedClues - 1) * 100 - this.gameSession.revealedLetters.size * 50);
            this.manager.recordDailyQuestionAnswer('nameDetective', item.id, true, pts);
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
    // GAME 2: UNSCRAMBLE THE WORD (10 Daily Anagram Challenges)
    // --------------------------------------------------------------------------
    initUnscramble(presetIndex = null) {
      const periodKey = this.manager.getCanonicalDate();
      const studentId = this.manager.getStudentId();
      const progress = this.manager.getDailyChallengeProgress('unscramble', periodKey, studentId);

      // Deterministic selection of 10 terms for today
      const { items } = deterministicSelect(this.data.unscrambleWords, 10, periodKey, 'unscramble', studentId);

      let activeIdx = presetIndex;
      if (activeIdx === null) {
        const firstUnanswered = items.findIndex((it) => !progress.answers[it.word]);
        activeIdx = firstUnanswered !== -1 ? firstUnanswered : Math.min(progress.completedCount, items.length - 1);
      }
      const item = items[activeIdx];

      // Deterministic scramble seeded by term + periodKey
      const letters = item.word.split('');
      let scrambled = letters.slice();
      let scrambleSeed = hashString(`${periodKey}:unscramble:${item.word}`);
      for (let i = scrambled.length - 1; i > 0; i--) {
        const j = Math.floor(((scrambleSeed * (i + 1) * 31) % 1000) / 1000 * (i + 1));
        const temp = scrambled[i];
        scrambled[i] = scrambled[j];
        scrambled[j] = temp;
      }
      if (scrambled.join('') === item.word && letters.length > 2) {
        scrambled.reverse();
      }

      this.gameSession = {
        items,
        currentIndex: activeIdx,
        item,
        scrambled,
        placedLetters: [],
        remainingPool: scrambled.slice(),
        solved: Boolean(progress.answers[item.word]?.solved),
        progress
      };

      this.renderUnscrambleUI();
    }

    renderUnscrambleUI() {
      const arena = document.getElementById('arcadeGameArena');
      if (!arena) return;

      const session = this.gameSession;
      const progress = session.progress;

      // If all 10 questions already completed today, show victory
      if (progress.isCompleted) {
        arena.innerHTML = `
          <div class="arcade-game-container">
            <div class="arcade-header-bar">
              <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
                &larr; Back
              </button>
              <div class="arcade-title-group">
                <span class="arcade-badge-mode"><i data-lucide="puzzle" class="btn-icon"></i> Unscramble the Word</span>
              </div>
            </div>
            ${this.renderDailyVictory('Unscramble the Word Challenge', progress)}
          </div>
        `;
        if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);
        this.wireVictoryButtons(arena);
        return;
      }

      const item = session.item;

      arena.innerHTML = `
        <div class="arcade-game-container">
          <div class="arcade-header-bar">
            <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
              &larr; Back
            </button>
            <div class="arcade-title-group">
              <span class="arcade-badge-mode"><i data-lucide="puzzle" class="btn-icon"></i> Unscramble the Word</span>
              <span class="arcade-tag-cat">Word ${session.currentIndex + 1} of ${progress.totalLimit} • ${item.category} • ${item.difficulty}</span>
            </div>
            <div class="arcade-score-badge">
              Length: ${item.word.length} Letters
            </div>
          </div>

          ${this.renderDailyStatusBar('unscramble', progress)}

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
                <i data-lucide="shuffle" class="btn-icon"></i> Shuffle Tiles
              </button>
              <button type="button" class="rf-preset-btn" id="unsHintBtn">
                <i data-lucide="help-circle" class="btn-icon"></i> Hint (Place Next)
              </button>
            </div>
          </div>

          ${session.solved ? `
            <div class="arcade-victory-banner" style="margin-top:1.5rem;">
              <h3 style="font-size:1.3rem; font-weight:800; color:var(--color-primary); margin-bottom:0.25rem;">
                🎉 Word Unscrambled: ${item.word}!
              </h3>
              <p style="font-size:0.92rem; color:var(--text-secondary); max-width:600px; margin:0 auto 1.25rem auto;">
                ${item.definition}
              </p>
              <div style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap;">
                ${session.currentIndex + 1 < progress.totalLimit ? `
                  <button type="button" class="rf-search-btn" id="unsNextWordBtn">
                    Continue to Next Word (${session.currentIndex + 2}/${progress.totalLimit}) &rarr;
                  </button>
                ` : `
                  <button type="button" class="rf-search-btn" id="unsFinishChallengeBtn">
                    Complete Daily Challenge &rarr;
                  </button>
                `}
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
      const goToLobby = (e) => {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        this.showLobby();
      };
      if (backBtn) {
        backBtn.addEventListener('click', goToLobby);
        backBtn.addEventListener('touchend', goToLobby, { passive: false });
      }
      if (lobbyBtn) {
        lobbyBtn.addEventListener('click', goToLobby);
        lobbyBtn.addEventListener('touchend', goToLobby, { passive: false });
      }

      const nextWordBtn = document.getElementById('unsNextWordBtn');
      if (nextWordBtn) {
        nextWordBtn.addEventListener('click', () => {
          this.initUnscramble(this.gameSession.currentIndex + 1);
        });
      }

      const finishBtn = document.getElementById('unsFinishChallengeBtn');
      if (finishBtn) {
        let finishTriggered = false;
        const handleFinish = (e) => {
          if (finishTriggered) return;
          finishTriggered = true;
          if (e) {
            e.preventDefault();
            e.stopPropagation();
          }
          const periodKey = this.manager.getCanonicalDate();
          const studentId = this.manager.getStudentId();
          const progress = this.manager.getDailyChallengeProgress('unscramble', periodKey, studentId);
          progress.isCompleted = true;
          progress.completedAt = progress.completedAt || Date.now();
          progress.completedCount = progress.totalLimit;
          progress.xpAwarded = progress.score;

          this.manager.recordConsecutiveStreak(periodKey);
          this.manager.saveDailyChallengeProgress('unscramble', progress, periodKey, studentId);
          this.manager.updateHubStats();
          this.manager.syncWithProfileGamification(progress.score, 'Unscramble the Word Challenge');
          this.manager.syncProgressToServer('unscramble', progress);

          if (this.gameSession) {
            this.gameSession.progress = progress;
          }
          this.renderUnscrambleUI();
        };

        finishBtn.addEventListener('click', handleFinish);
        finishBtn.addEventListener('touchend', handleFinish, { passive: false });
      }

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
      if (current === target && !this.gameSession.solved) {
        this.manager.audio.fanfare();
        this.gameSession.solved = true;
        const pts = target.length * 20;
        this.manager.recordDailyQuestionAnswer('unscramble', target, true, pts);
      }
    }

    // --------------------------------------------------------------------------
    // GAME 3: MATCH & CONNECT (10 Daily Concept Pairs)
    // --------------------------------------------------------------------------
    initMatchConnect() {
      const periodKey = this.manager.getCanonicalDate();
      const studentId = this.manager.getStudentId();
      const progress = this.manager.getDailyChallengeProgress('matchConnect', periodKey, studentId);

      // Collect all 60 pairs across all sets
      const allPairs = [];
      this.data.matchSets.forEach((set) => {
        set.pairs.forEach((pair) => {
          allPairs.push({ ...pair, setTitle: set.title });
        });
      });

      // Deterministically select 10 unique pairs for today
      const { items: dailyPairs } = deterministicSelect(allPairs, 10, periodKey, 'matchConnect', studentId);

      // Shuffle right column deterministically
      const seed = hashString(`${periodKey}:matchConnectPrinciples:${studentId}`);
      const prng = createPrng(seed);
      const shuffledPrinciples = dailyPairs.map((p) => p.principle);
      for (let i = shuffledPrinciples.length - 1; i > 0; i--) {
        const j = Math.floor(prng() * (i + 1));
        const temp = shuffledPrinciples[i];
        shuffledPrinciples[i] = shuffledPrinciples[j];
        shuffledPrinciples[j] = temp;
      }

      const matchedPairs = new Set();
      Object.keys(progress.answers).forEach((k) => {
        if (progress.answers[k].solved) matchedPairs.add(k);
      });

      this.gameSession = {
        pairs: dailyPairs,
        shuffledPrinciples,
        matchedPairs,
        selectedTerm: null,
        selectedPrinciple: null,
        progress
      };

      this.renderMatchConnectUI();
    }

    renderMatchConnectUI() {
      const arena = document.getElementById('arcadeGameArena');
      if (!arena) return;

      const session = this.gameSession;
      const progress = session.progress;

      if (progress.isCompleted) {
        arena.innerHTML = `
          <div class="arcade-game-container">
            <div class="arcade-header-bar">
              <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
                &larr; Back
              </button>
              <div class="arcade-title-group">
                <span class="arcade-badge-mode"><i data-lucide="link" class="btn-icon"></i> Match &amp; Connect</span>
              </div>
            </div>
            ${this.renderDailyVictory('Match & Connect Challenge', progress)}
          </div>
        `;
        if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);
        this.wireVictoryButtons(arena);
        return;
      }

      arena.innerHTML = `
        <div class="arcade-game-container">
          <div class="arcade-header-bar">
            <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
              &larr; Back
            </button>
            <div class="arcade-title-group">
              <span class="arcade-badge-mode"><i data-lucide="link" class="btn-icon"></i> Match &amp; Connect</span>
              <span class="arcade-tag-cat">10 Daily Curricula Pairs</span>
            </div>
            <div class="arcade-score-badge">
              Matched: ${session.matchedPairs.size} / ${progress.totalLimit}
            </div>
          </div>

          ${this.renderDailyStatusBar('matchConnect', progress)}

          <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:1.25rem;">
            Click an entity in the Left column, then connect it to its corresponding operating principle or function in the Right column.
          </p>

          <div class="mc-columns-layout">
            <!-- Left Column: Terms -->
            <div class="mc-column">
              <h4 class="mc-column-heading"><i data-lucide="microscope" class="btn-icon"></i> Scientific Entity / Term</h4>
              <div class="mc-cards-stack">
                ${session.pairs.map((pair) => {
                  const isMatched = session.matchedPairs.has(pair.term);
                  const isSelected = session.selectedTerm === pair.term;
                  return `
                    <button 
                      type="button" 
                      class="mc-card mc-term ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''}" 
                      data-term="${pair.term}"
                      ${isMatched ? 'disabled' : ''}
                    >
                      <span>${pair.term}</span>
                      ${isMatched ? '<i data-lucide="check" class="mc-check-icon"></i>' : ''}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Right Column: Principles -->
            <div class="mc-column">
              <h4 class="mc-column-heading"><i data-lucide="file-text" class="btn-icon"></i> Principle / Application</h4>
              <div class="mc-cards-stack">
                ${session.shuffledPrinciples.map((principle) => {
                  const isMatched = session.pairs.some((p) => p.principle === principle && session.matchedPairs.has(p.term));
                  const isSelected = session.selectedPrinciple === principle;
                  return `
                    <button 
                      type="button" 
                      class="mc-card mc-principle ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''}" 
                      data-principle="${principle}"
                      ${isMatched ? 'disabled' : ''}
                    >
                      <span>${principle}</span>
                      ${isMatched ? '<i data-lucide="check" class="mc-check-icon"></i>' : ''}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      `;

      if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);
      this.wireMatchConnectEvents();
    }

    wireMatchConnectEvents() {
      const backBtn = document.getElementById('arcadeBackToLobbyBtn');
      if (backBtn) backBtn.addEventListener('click', () => this.showLobby());

      document.querySelectorAll('.mc-term:not(.matched)').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.manager.audio.click();
          this.gameSession.selectedTerm = btn.getAttribute('data-term');
          this.attemptMatchValidation();
          this.renderMatchConnectUI();
        });
      });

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
        const correctPair = session.pairs.find((p) => p.term === session.selectedTerm);
        if (correctPair && correctPair.principle === session.selectedPrinciple) {
          this.manager.audio.success();
          session.matchedPairs.add(session.selectedTerm);
          this.manager.recordDailyQuestionAnswer('matchConnect', session.selectedTerm, true, 50);
        } else {
          this.manager.audio.error();
        }
        session.selectedTerm = null;
        session.selectedPrinciple = null;
      }
    }

    // --------------------------------------------------------------------------
    // GAME 4: ESCAPE THE LAB (Daily Rotating 5-Station Containment Sequence)
    // --------------------------------------------------------------------------
    initEscapeLab(roomIndex = null) {
      const periodKey = this.manager.getCanonicalDate();
      const studentId = this.manager.getStudentId();
      const progress = this.manager.getDailyChallengeProgress('escapeLab', periodKey, studentId);

      // Select rotating escape room based on day number
      const [y, m, d] = periodKey.split('-').map(Number);
      const dayNumber = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
      const activeRoomIdx = roomIndex !== null ? roomIndex : (dayNumber % this.data.escapeRooms.length);
      const room = this.data.escapeRooms[activeRoomIdx];

      this.gameSession = {
        room,
        currentStationIdx: Math.min(progress.completedCount, room.stations.length - 1),
        hintsUsed: 0,
        escaped: progress.isCompleted,
        timerSeconds: 900,
        progress
      };

      this.renderEscapeLabUI();
    }

    renderEscapeLabUI() {
      const arena = document.getElementById('arcadeGameArena');
      if (!arena) return;

      const session = this.gameSession;
      const progress = session.progress;

      if (progress.isCompleted) {
        arena.innerHTML = `
          <div class="arcade-game-container">
            <div class="arcade-header-bar">
              <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
                &larr; Back
              </button>
              <div class="arcade-title-group">
                <span class="arcade-badge-mode" style="background:rgba(239,68,68,0.15); color:#ef4444;"><i data-lucide="shield-alert" class="btn-icon"></i> Escape the Lab</span>
              </div>
            </div>
            ${this.renderDailyVictory('Escape the Lab Lockdown', progress)}
          </div>
        `;
        if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);
        this.wireVictoryButtons(arena);
        return;
      }

      const room = session.room;
      const station = room.stations[session.currentStationIdx];

      arena.innerHTML = `
        <div class="arcade-game-container">
          <div class="arcade-header-bar">
            <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
              &larr; Back
            </button>
            <div class="arcade-title-group">
              <span class="arcade-badge-mode" style="background:rgba(239,68,68,0.15); color:#ef4444;"><i data-lucide="shield-alert" class="btn-icon"></i> Escape the Lab</span>
              <span class="arcade-tag-cat">${room.title}</span>
            </div>
            <div class="arcade-score-badge">
              Station ${session.currentStationIdx + 1} of ${room.stations.length}
            </div>
          </div>

          ${this.renderDailyStatusBar('escapeLab', progress)}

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
              <label for="escapeAnswerInput" class="escape-terminal-label">${station.prompt}</label>
              <div class="escape-input-row">
                <input
                  type="text"
                  id="escapeAnswerInput"
                  class="escape-terminal-input"
                  placeholder="Enter scientific override code..."
                  autocomplete="off"
                  required
                />
                <button type="submit" class="rf-search-btn">
                  <i data-lucide="unlock" class="btn-icon"></i> Override Station
                </button>
              </div>
            </form>

            <div id="escapeFeedback" style="margin-top:0.75rem; font-size:0.9rem;"></div>

            <div class="escape-hint-row">
              <button type="button" class="rf-preset-btn" id="escapeHintBtn">
                <i data-lucide="help-circle" class="btn-icon"></i> Emergency Hint
              </button>
              <span id="escapeHintDisplay" style="display:none; font-size:0.85rem; color:var(--text-muted); margin-left:0.5rem;">
                💡 <em>${station.hint}</em>
              </span>
            </div>
          </div>
        </div>
      `;

      if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);
      this.wireEscapeLabEvents();
    }

    wireEscapeLabEvents() {
      const backBtn = document.getElementById('arcadeBackToLobbyBtn');
      if (backBtn) backBtn.addEventListener('click', () => this.showLobby());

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
            this.manager.recordDailyQuestionAnswer('escapeLab', `station_${session.currentStationIdx + 1}`, true, 100);

            if (session.currentStationIdx + 1 < session.room.stations.length) {
              session.currentStationIdx += 1;
              this.renderEscapeLabUI();
            } else {
              this.manager.audio.fanfare();
              session.escaped = true;
              this.manager.state.completedEscapes += 1;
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
    // GAME 5: DAILY SCIENCE CHALLENGE (20 Multidisciplinary Questions, IST Reset)
    // --------------------------------------------------------------------------
    getDailyScienceQuestionsForPeriod(periodKey) {
      if (this.manager.serverDailyQuestions &&
          this.manager.serverDailyQuestions.periodKey === periodKey &&
          Array.isArray(this.manager.serverDailyQuestions.questions) &&
          this.manager.serverDailyQuestions.questions.length > 0) {
        return this.manager.serverDailyQuestions.questions;
      }
      if (typeof window !== 'undefined' && window.BioBuddyArcadeDailyRotation &&
          typeof window.BioBuddyArcadeDailyRotation.getDailyScienceSet === 'function') {
        return window.BioBuddyArcadeDailyRotation.getDailyScienceSet(periodKey);
      }
      if (typeof require === 'function') {
        try {
          const rot = require('./arcade-daily/daily-rotation.js');
          if (rot && typeof rot.getDailyScienceSet === 'function') {
            return rot.getDailyScienceSet(periodKey);
          }
        } catch (_) {}
      }
      // Fallback to existing mystery/anagram pool if daily-rotation module is absent
      const { items: mysteries } = deterministicSelect(this.data.nameDetective, 5, periodKey, 'dailyMystery', 'shared');
      return mysteries.map((m, idx) => ({
        id: `dm_${m.id}`,
        category: 'Biotechnology & Life Sciences',
        topic: m.category || 'Science',
        difficulty: 'Medium',
        question: `Identify this entity (${m.category}): ${m.clues[0]}`,
        options: [m.name, 'ATP Synthase', 'DNA Ligase', 'Ribosome'],
        correct: 0,
        explanation: m.clues[1] || m.clues[0],
        reference: 'BioBuddy Arcade Core Bank'
      }));
    }

    initDailyChallenge() {
      const periodKey = this.manager.getCanonicalDate();
      const studentId = this.manager.getStudentId();
      const progress = this.manager.getDailyChallengeProgress('dailyChallenge', periodKey, studentId);
      const questions = this.getDailyScienceQuestionsForPeriod(periodKey);
      if (questions.length > 0 && progress.totalLimit !== questions.length) {
        progress.totalLimit = questions.length;
      }

      const answeredCount = Object.keys(progress.answers || {}).length;
      const activeIdx = Math.min(Math.max(answeredCount, progress.completedCount || 0), Math.max(0, questions.length - 1));
      const currentChallenge = questions[activeIdx];

      this.gameSession = {
        challenges: questions,
        currentIndex: activeIdx,
        currentChallenge,
        progress,
        awaitingNext: false,
        lastSelectedIdx: null
      };

      this.renderDailyChallengeUI();
    }

    renderDailyChallengeUI() {
      const arena = document.getElementById('arcadeGameArena');
      if (!arena) return;

      const session = this.gameSession;
      const progress = session.progress;
      const questions = session.challenges || [];
      const answeredMap = progress.answers || {};
      const answeredTotal = Object.keys(answeredMap).length;
      const correctTotal = Object.values(answeredMap).filter(a => a && a.solved).length;

      if (progress.isCompleted) {
        const reviewHtml = questions.map((q, idx) => {
          const rec = answeredMap[q.id];
          const isOk = rec && rec.solved;
          return `
            <div style="padding:0.9rem 1rem; border:1px solid var(--border-color); border-radius:10px; background:var(--bg-surface); text-align:left;">
              <div style="display:flex; justify-content:space-between; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.35rem; font-size:0.78rem;">
                <span style="font-weight:700; color:var(--color-primary);">Q${idx + 1} • ${q.category} (${q.difficulty})</span>
                <span style="font-weight:700; color:${isOk ? '#16a34a' : '#ef4444'};">${isOk ? 'Correct (+20 XP)' : 'Incorrect (0 XP)'}</span>
              </div>
              <div style="font-weight:600; color:var(--text-main); margin-bottom:0.35rem; font-size:0.92rem;">${q.question}</div>
              <div style="font-size:0.84rem; color:#059669; font-weight:600; margin-bottom:0.25rem;">Answer: ${q.options[q.correct]}</div>
              <div style="font-size:0.82rem; color:var(--text-secondary); line-height:1.5;">${q.explanation}</div>
              <div style="font-size:0.76rem; color:var(--text-muted); margin-top:0.25rem;">Source: ${q.reference || 'Verified Science Reference'}</div>
            </div>
          `;
        }).join('');

        arena.innerHTML = `
          <div class="arcade-game-container">
            <div class="arcade-header-bar">
              <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
                &larr; Back
              </button>
              <div class="arcade-title-group">
                <span class="arcade-badge-mode" style="background:rgba(245,158,11,0.15); color:#d97706;"><i data-lucide="flame" class="btn-icon"></i> Daily Science Challenge</span>
              </div>
            </div>
            ${this.renderDailyVictory('Daily 20-Question Science Challenge', progress)}
            <div style="max-width:780px; margin:1.5rem auto 0; display:flex; flex-direction:column; gap:0.75rem;">
              <h4 style="font-size:1.05rem; font-weight:800; color:var(--text-main); margin:0;">
                Review Today's ${questions.length} Questions (${correctTotal}/${questions.length} Correct)
              </h4>
              ${reviewHtml}
            </div>
          </div>
        `;
        if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);
        this.wireVictoryButtons(arena);
        return;
      }

      const c = session.currentChallenge;
      const diffColors = {
        Easy: 'background:rgba(16,185,129,0.14); color:#059669;',
        Medium: 'background:rgba(245,158,11,0.15); color:#d97706;',
        Hard: 'background:rgba(239,68,68,0.14); color:#dc2626;'
      };
      const letters = ['A', 'B', 'C', 'D'];
      const alreadyAnsweredThis = Boolean(answeredMap[c.id]) || session.awaitingNext;

      arena.innerHTML = `
        <div class="arcade-game-container">
          <div class="arcade-header-bar">
            <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
              &larr; Back
            </button>
            <div class="arcade-title-group">
              <span class="arcade-badge-mode" style="background:rgba(245,158,11,0.15); color:#d97706;"><i data-lucide="flame" class="btn-icon"></i> Daily Science Challenge</span>
              <span class="arcade-tag-cat">${progress.periodKey} (IST) • Question ${session.currentIndex + 1} of ${questions.length}</span>
            </div>
            <div class="arcade-score-badge">
              Score: ${progress.score} XP • ${correctTotal}/${answeredTotal} Correct
            </div>
          </div>

          ${this.renderDailyStatusBar('dailyChallenge', { ...progress, completedCount: answeredTotal, totalLimit: questions.length })}

          <div class="daily-challenges-wrapper" style="grid-template-columns: 1fr; max-width:740px; margin:1.25rem auto;">
            <div class="daily-challenge-card" style="width:100%; box-sizing:border-box;">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.75rem;">
                <span class="arcade-badge-mode">${c.category} • ${c.topic || 'Science'}</span>
                <span style="font-size:0.76rem; font-weight:800; padding:0.2rem 0.6rem; border-radius:9999px; ${diffColors[c.difficulty] || diffColors.Medium}">${c.difficulty}</span>
              </div>
              <h3 style="font-size:1.08rem; font-weight:700; color:var(--text-main); line-height:1.5; margin:0 0 1rem 0;">
                ${session.currentIndex + 1}. ${c.question}
              </h3>
              <div id="dailyChallengeOptionsGrid" style="display:flex; flex-direction:column; gap:0.6rem;">
                ${(c.options || []).map((opt, i) => {
                  let styleExtra = 'background:var(--bg-subtle); border:1px solid var(--border-color); color:var(--text-main);';
                  if (alreadyAnsweredThis) {
                    if (i === c.correct) {
                      styleExtra = 'background:rgba(16,185,129,0.15); border:1.5px solid #10b981; color:var(--text-main); font-weight:700;';
                    } else if (i === session.lastSelectedIdx && i !== c.correct) {
                      styleExtra = 'background:rgba(239,68,68,0.14); border:1.5px solid #ef4444; color:var(--text-main);';
                    }
                  }
                  return `
                    <button
                      type="button"
                      class="daily-mcq-option-btn"
                      data-opt-idx="${i}"
                      ${alreadyAnsweredThis ? 'disabled' : ''}
                      style="width:100%; text-align:left; padding:0.8rem 1rem; border-radius:10px; cursor:${alreadyAnsweredThis ? 'default' : 'pointer'}; font-size:0.92rem; line-height:1.45; display:flex; align-items:flex-start; gap:0.65rem; box-sizing:border-box; ${styleExtra}"
                    >
                      <span style="font-weight:800; color:var(--color-primary); flex-shrink:0;">${letters[i]}.</span>
                      <span style="flex:1; overflow-wrap:break-word;">${opt}</span>
                    </button>
                  `;
                }).join('')}
              </div>
              <div id="dailyChallengeFeedback" style="margin-top:1rem;">
                ${alreadyAnsweredThis ? `
                  <div style="padding:0.9rem 1rem; border-radius:10px; border:1px solid var(--border-color); background:var(--bg-app);">
                    <div style="font-weight:800; margin-bottom:0.35rem; color:${session.lastSelectedIdx === c.correct ? '#16a34a' : '#ef4444'};">
                      ${session.lastSelectedIdx === c.correct ? '✓ Correct! (+20 XP)' : `✗ Incorrect — Correct Answer: ${letters[c.correct]}. ${c.options[c.correct]}`}
                    </div>
                    <p style="margin:0 0 0.4rem 0; font-size:0.88rem; color:var(--text-secondary); line-height:1.55;">${c.explanation}</p>
                    <div style="font-size:0.78rem; color:var(--text-muted); margin-bottom:0.75rem;">Reference: ${c.reference || 'Verified Science Source'}</div>
                    <button type="button" class="rf-search-btn" id="btnDailyNextQuestion" style="width:100%; justify-content:center;">
                      ${session.currentIndex + 1 < questions.length ? 'Next Question &rarr;' : 'Finish &amp; View Results &rarr;'}
                    </button>
                  </div>
                ` : ''}
              </div>
            </div>
          </div>
        </div>
      `;

      if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);
      this.wireDailyChallengeEvents();
    }

    wireDailyChallengeEvents() {
      const backBtn = document.getElementById('arcadeBackToLobbyBtn');
      if (backBtn) backBtn.addEventListener('click', () => this.showLobby());

      const optBtns = document.querySelectorAll('.daily-mcq-option-btn');
      optBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          if (this.gameSession.awaitingNext) return;
          const idx = Number(btn.getAttribute('data-opt-idx'));
          const c = this.gameSession.currentChallenge;
          const isMatch = idx === c.correct;

          if (isMatch) {
            this.manager.audio.success();
          } else {
            this.manager.audio.error();
          }

          this.manager.recordDailyQuestionAnswer('dailyChallenge', c.id, isMatch, 20);
          this.gameSession.awaitingNext = true;
          this.gameSession.lastSelectedIdx = idx;
          this.renderDailyChallengeUI();
        });
      });

      const nextBtn = document.getElementById('btnDailyNextQuestion');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          const questions = this.gameSession.challenges || [];
          const nextIdx = this.gameSession.currentIndex + 1;
          if (nextIdx < questions.length && !this.gameSession.progress.isCompleted) {
            this.gameSession.currentIndex = nextIdx;
            this.gameSession.currentChallenge = questions[nextIdx];
            this.gameSession.awaitingNext = false;
            this.gameSession.lastSelectedIdx = null;
            this.renderDailyChallengeUI();
          } else {
            this.manager.audio.fanfare();
            this.gameSession.progress.isCompleted = true;
            this.manager.saveDailyChallengeProgress('dailyChallenge', this.gameSession.progress);
            this.renderDailyChallengeUI();
          }
        });
      }
    }

    // --------------------------------------------------------------------------
    // GAME: METABOLIC PATHWAY ORDERING (Genuine Milestone Challenge)
    // --------------------------------------------------------------------------
    initPathwayOrdering(puzzleIndex = 0) {
      const pathways = this.data.pathwayOrdering || [];
      const puzzle = pathways[puzzleIndex % pathways.length] || pathways[0];

      // Shuffle steps initially so student must solve the order
      const shuffled = puzzle.steps.slice().sort(() => Math.random() - 0.5);

      this.gameSession = {
        puzzle,
        puzzleIndex,
        currentSteps: shuffled,
        isCompleted: false,
        errorMsg: ''
      };

      this.renderPathwayOrderingUI();
    }

    renderPathwayOrderingUI() {
      const arena = document.getElementById('arcadeGameArena');
      if (!arena) return;

      const session = this.gameSession;
      const puzzle = session.puzzle;

      arena.innerHTML = `
        <div class="arcade-game-container">
          <div class="arcade-header-bar">
            <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
              &larr; Back
            </button>
            <div class="arcade-title-group">
              <span class="arcade-badge-mode" style="background:#ecfdf5; color:#059669;"><i data-lucide="git-commit" class="btn-icon"></i> Metabolic Navigator Challenge</span>
            </div>
          </div>

          <div class="arcade-question-card" style="margin-top:1.25rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
              <span class="arcade-card-badge" style="background:#ecfdf5; color:#059669;">Pathway ${session.puzzleIndex + 1} of ${this.data.pathwayOrdering.length}</span>
              <span style="font-size:0.75rem; font-weight:700; color:var(--text-muted);">Sequential Ordering</span>
            </div>
            <h3 style="font-size:1.25rem; font-weight:800; color:var(--text-main); margin-bottom:0.5rem;">${escapeHtml(puzzle.title)}</h3>
            <p style="font-size:0.9rem; color:var(--text-secondary); line-height:1.5; margin-bottom:1.5rem;">${escapeHtml(puzzle.description)}</p>

            <div id="pathwayStepList" style="display:flex; flex-direction:column; gap:0.75rem; margin-bottom:1.5rem;">
              ${session.currentSteps.map((step, idx) => `
                <div class="pathway-step-card" data-step-id="${step.id}" style="display:flex; align-items:center; gap:0.75rem; background:var(--bg-card); border:1px solid var(--border-color); border-radius:10px; padding:0.85rem 1rem; box-shadow:var(--shadow-sm);">
                  <span style="display:flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:50%; background:var(--color-primary-light); color:var(--color-primary); font-weight:800; font-size:0.85rem; flex-shrink:0;">
                    ${idx + 1}
                  </span>
                  <div style="flex:1; font-size:0.9rem; font-weight:600; color:var(--text-main); line-height:1.4;">
                    ${escapeHtml(step.text)}
                  </div>
                  <div style="display:flex; flex-direction:column; gap:0.25rem; flex-shrink:0;">
                    <button type="button" class="btn btn-sm btn-subtle pathway-move-up" data-idx="${idx}" ${idx === 0 ? 'disabled style="opacity:0.3; cursor:not-allowed;"' : ''} title="Move Up" style="padding:0.2rem 0.5rem; font-size:0.75rem;">▲</button>
                    <button type="button" class="btn btn-sm btn-subtle pathway-move-down" data-idx="${idx}" ${idx === session.currentSteps.length - 1 ? 'disabled style="opacity:0.3; cursor:not-allowed;"' : ''} title="Move Down" style="padding:0.2rem 0.5rem; font-size:0.75rem;">▼</button>
                  </div>
                </div>
              `).join('')}
            </div>

            ${session.errorMsg ? `<div style="background:rgba(239,68,68,0.1); border:1px solid #ef4444; color:#ef4444; border-radius:8px; padding:0.75rem 1rem; margin-bottom:1.25rem; font-size:0.85rem; font-weight:600;">${escapeHtml(session.errorMsg)}</div>` : ''}

            <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary" id="btnNextPathway" style="font-size:0.85rem;">Try Different Cascade &rarr;</button>
              <button type="button" class="btn btn-primary" id="btnVerifyPathway" style="font-weight:700;">
                <i data-lucide="check-circle" class="btn-icon"></i> Verify Pathway Order
              </button>
            </div>
          </div>
        </div>
      `;

      if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);

      const backBtn = document.getElementById('arcadeBackToLobbyBtn');
      if (backBtn) backBtn.addEventListener('click', () => this.showLobby());

      arena.querySelectorAll('.pathway-move-up').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-idx'), 10);
          if (idx > 0) {
            const temp = session.currentSteps[idx];
            session.currentSteps[idx] = session.currentSteps[idx - 1];
            session.currentSteps[idx - 1] = temp;
            session.errorMsg = '';
            this.renderPathwayOrderingUI();
          }
        });
      });

      arena.querySelectorAll('.pathway-move-down').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-idx'), 10);
          if (idx < session.currentSteps.length - 1) {
            const temp = session.currentSteps[idx];
            session.currentSteps[idx] = session.currentSteps[idx + 1];
            session.currentSteps[idx + 1] = temp;
            session.errorMsg = '';
            this.renderPathwayOrderingUI();
          }
        });
      });

      const nextBtn = document.getElementById('btnNextPathway');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          this.initPathwayOrdering(session.puzzleIndex + 1);
        });
      }

      const verifyBtn = document.getElementById('btnVerifyPathway');
      if (verifyBtn) {
        verifyBtn.addEventListener('click', async () => {
          verifyBtn.disabled = true;
          verifyBtn.innerHTML = 'Verifying...';

          const token = window.BioBuddyAuth?.session?.access_token || '';
          const res = await fetch('/api/achievements/event', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(token ? { 'Authorization': `Bearer ${token}` } : {})
            },
            body: JSON.stringify({
              eventType: 'pathway_completed',
              puzzleId: puzzle.id,
              stepOrder: session.currentSteps.map((s) => s.id)
            })
          }).catch(() => null);

          const data = res ? await res.json().catch(() => null) : null;

          if (data && data.ok) {
            this.manager.audio.fanfare();
            if (window.BioBuddyGamification) {
              const current = new Set(window.BioBuddyGamification.profile.earnedBadgeIds || []);
              current.add('pathway_champ_silver');
              window.BioBuddyGamification.profile.earnedBadgeIds = Array.from(current);
              window.BioBuddyGamification.saveProfile();
            }
            arena.innerHTML = `
              <div class="arcade-game-container">
                <div class="arcade-header-bar">
                  <button type="button" class="back-btn arcade-lobby-back-btn" id="arcadeBackToLobbyBtn">
                    &larr; Back
                  </button>
                  <div class="arcade-title-group">
                    <span class="arcade-badge-mode" style="background:#ecfdf5; color:#059669;"><i data-lucide="git-commit" class="btn-icon"></i> Metabolic Navigator Unlocked</span>
                  </div>
                </div>
                <div class="arcade-victory-card" style="text-align:center; padding:3rem 2rem; background:var(--bg-card); border-radius:16px; border:1px solid var(--border-color); box-shadow:var(--shadow-md); margin-top:1.5rem;">
                  <div style="font-size:3.5rem; margin-bottom:1rem;">⚡</div>
                  <h2 style="font-size:1.75rem; font-weight:800; color:var(--text-main); margin-bottom:0.5rem;">Pathway Mastered!</h2>
                  <p style="font-size:1rem; color:var(--text-secondary); max-width:500px; margin:0 auto 1.5rem auto; line-height:1.5;">
                    Outstanding scientific deduction! You arranged all molecular steps in exact chronological order.
                  </p>
                  <div style="display:inline-flex; align-items:center; gap:0.5rem; background:rgba(16,185,129,0.15); color:#059669; font-weight:700; padding:0.5rem 1.25rem; border-radius:9999px; margin-bottom:2rem;">
                    🏆 Achievement Unlocked: Metabolic Navigator (Silver Tier)
                  </div>
                  <div>
                    <button type="button" class="btn btn-primary" id="victoryBackBtn">Return to Arcade Lobby</button>
                  </div>
                </div>
              </div>
            `;
            if (window.BioBuddyIcons) window.BioBuddyIcons.render(arena);
            const vBack = document.getElementById('victoryBackBtn');
            if (vBack) vBack.addEventListener('click', () => this.showLobby());
            const aBack = document.getElementById('arcadeBackToLobbyBtn');
            if (aBack) aBack.addEventListener('click', () => this.showLobby());
          } else {
            this.manager.audio.error();
            session.errorMsg = (data && data.message) || 'Sequence incorrect. Check biochemical reaction orders and reorder.';
            this.renderPathwayOrderingUI();
          }
        });
      }
    }

    setupDOMEventHandlers() {
      if (this._domWired) return;
      this._domWired = true;

      // Event delegation on Arcade view for robust card launch & back buttons
      const arcadeRoot = document.getElementById('view-arcade') || document.body;
      if (arcadeRoot) {
        arcadeRoot.addEventListener('click', (e) => {
          // If clicked on Back to Lobby inside arena
          const backToLobby = e.target.closest('#arcadeBackToLobbyBtn, .arcade-lobby-back-btn, #victoryBackBtn');
          if (backToLobby) {
            e.preventDefault();
            e.stopPropagation();
            this.showLobby();
            return;
          }

          // If clicked on game launch card or any child inside it (Play button, title, icon)
          const card = e.target.closest('[data-arcade-launch]');
          if (card) {
            const lobby = document.getElementById('arcadeLobbyView');
            if (!this.activeGameId || (lobby && lobby.style.display !== 'none')) {
              const gameId = card.getAttribute('data-arcade-launch');
              if (gameId) {
                e.preventDefault();
                this.launchGame(gameId);
              }
            }
          }
        });
      }

      // Ensure cards display pointer cursor
      document.querySelectorAll('[data-arcade-launch]').forEach((card) => {
        card.style.cursor = 'pointer';
      });

      // Sound toggle
      const soundBtn = document.getElementById('arcadeSoundToggleBtn');
      if (soundBtn) {
        soundBtn.addEventListener('click', () => {
          const enabled = this.manager.toggleSound();
          soundBtn.innerHTML = `<i data-lucide="${enabled ? 'volume-2' : 'volume-x'}" class="btn-icon"></i> Sound: ${enabled ? 'On' : 'Off'}`;
          if (window.BioBuddyIcons) window.BioBuddyIcons.render(soundBtn);
        });
      }
    }
  }

  // Export for CommonJS test environments and browser globals
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      BioBuddyArcade,
      BioBuddyArcadeManager,
      ARCADE_DATA,
      getIstDateKey,
      getIstMidnightInfo,
      deterministicSelect,
      hashString,
      createPrng
    };
  }

  if (typeof window !== 'undefined') {
    window.BioBuddyArcade = new BioBuddyArcade();
  }
})();
