/**
 * BioBuddy - Scientific Diagram Library
 * Category 4: Cell Biology and Immunology (6 Diagrams)
 */

const CELL_BIOLOGY_IMMUNOLOGY_DIAGRAMS = [
  {
    "id": "cell-structure-comparison",
    "title": "Prokaryotic and eukaryotic cell structure",
    "category": "Cell Biology and Immunology",
    "categoryIcon": "🛡️",
    "keywords": [
      "prokaryote",
      "eukaryote",
      "organelles",
      "peptidoglycan",
      "70S ribosomes",
      "80S ribosomes",
      "endosymbiosis",
      "nucleus",
      "nucleoid"
    ],
    "overview": "The fundamental architectural divide in cellular biology separates prokaryotes (Bacteria and Archaea) from eukaryotes (Eukarya). Prokaryotic cells are structurally streamlined (1–5 μm), lacking membrane-bound organelles or a nuclear envelope; their genetic material is organized as a naked circular DNA chromosome in the nucleoid. Eukaryotic cells (10–100 μm) possess extensive compartmentalization via the endomembrane system (Endoplasmic Reticulum, Golgi apparatus, lysosomes), a membrane-enclosed nucleus containing linear chromatin compacted by histones, energy-transducing endosymbiotic organelles (mitochondria and chloroplasts), a dynamic cytoskeleton, and 80S ribosomes.",
    "components": [
      {
        "name": "Nucleus versus Nucleoid",
        "function": "Eukaryotic nucleus has a double membrane with nuclear pore complexes enclosing linear chromosomes; prokaryotic nucleoid is an unmembrane-bound cytoplasmic region with circular DNA."
      },
      {
        "name": "Peptidoglycan Cell Wall",
        "function": "Rigid meshwork of repeating beta-(1,4)-linked NAG-NAM glycan chains cross-linked by transpeptidase peptides; present in bacteria, absent in animal cells."
      },
      {
        "name": "Endomembrane System (ER & Golgi)",
        "function": "Eukaryotic network for protein synthesis, N-glycosylation, folding, and vesicular trafficking; completely absent in prokaryotes."
      },
      {
        "name": "Mitochondria & Chloroplasts",
        "function": "Double-membrane semiautonomous eukaryotic organelles evolved via primary endosymbiosis from alphaproteobacteria and cyanobacteria, respectively."
      },
      {
        "name": "Ribosomes (70S vs 80S)",
        "function": "Prokaryotes possess 70S ribosomes (30S + 50S subunits; 16S rRNA); eukaryotic cytoplasm possesses 80S ribosomes (40S + 60S subunits; 18S rRNA)."
      },
      {
        "name": "Cytoskeleton & Motility",
        "function": "Eukaryotes feature actin, tubulin microtubules, and motor proteins (kinesin/dynein; 9+2 axoneme flagella); prokaryotes have bacterial homologs (FtsZ, MreB) and rotary flagellin motors."
      },
      {
        "name": "Membrane Sterols",
        "function": "Eukaryotic plasma membranes incorporate cholesterol (or ergosterol in fungi) as a fluidity buffer; bacterial membranes lack sterols, utilizing pentacyclic hopanoids instead."
      }
    ],
    "mechanism": [
      "Compartmentalization Energetics: Eukaryotic internal membrane compartmentalization solves the surface-area-to-volume scaling crisis, creating specialized biochemical microenvironments (e.g. acidic lysosomes at pH 4.8).",
      "Endosymbiotic Integration: Ancestral anaerobic archaeon host engulfed an aerobic alphaproteobacterium ~1.8 billion years ago; gene transfer to the host nucleus established the semiautonomous mitochondrion.",
      "Coupled versus Uncoupled Gene Expression: In prokaryotes, lack of a nuclear envelope permits simultaneous, coupled transcription-translation; in eukaryotes, the nuclear envelope spatially separates nuclear pre-mRNA transcription/splicing from cytoplasmic translation.",
      "Cell Division Mechanisms: Prokaryotes divide by binary fission orchestrated by the tubulin-homolog FtsZ ring; eukaryotes execute mitosis and meiosis utilizing a tubulin spindle apparatus.",
      "Membrane Transport Modalities: Eukaryotes utilize vesicular endocytosis and exocytosis; prokaryotes lack vesicular transport, utilizing Sec and Tat translocation pathways across the plasma membrane."
    ],
    "keyFacts": [
      "Endosymbiotic Proof: Mitochondria and chloroplasts contain circular DNA, divide by binary fission, possess 70S ribosomes, and are inhibited by bacterial antibiotics (chloramphenicol, streptomycin).",
      "Archaeal Cell Envelopes: Archaea lack peptidoglycan (possess pseudomurein or S-layers) and feature ether-linked branched isoprenoid glycerol lipids instead of ester-linked fatty acids.",
      "Ribosomal Sedimentation: 70S (prokaryotic) consists of 50S (23S and 5S rRNAs) and 30S (16S rRNA); 80S (eukaryotic) consists of 60S (28S, 5.8S, and 5S rRNAs) and 40S (18S rRNA).",
      "Flagellar Mechanics: Bacterial flagella are rigid helical corkscrews rotated by a basal motor driven by the proton-motive force; eukaryotic flagella bend via dynein-mediated sliding of 9+2 microtubule doublets driven by ATP hydrolysis.",
      "Gram-Positive versus Gram-Negative: Gram-positive bacteria feature thick peptidoglycan (~20–80 nm) with teichoic acids; Gram-negative bacteria feature thin peptidoglycan (~2–7 nm) and an asymmetric outer membrane containing lipopolysaccharide (endotoxin)."
    ],
    "commonMistakes": [
      "Believing prokaryotes lack ribosomes; prokaryotes contain thousands of 70S ribosomes essential for rapid protein synthesis.",
      "Assuming all prokaryotic flagella utilize ATP like eukaryotic flagella; bacterial flagella rotate via the transmembrane proton-motive force (or Na+ gradient), not ATP hydrolysis.",
      "Thinking plant cells have chloroplasts instead of mitochondria; plant cells possess BOTH mitochondria (for respiration) and chloroplasts (for photosynthesis).",
      "Confusing the nuclear envelope (double lipid bilayer) with a single plasma membrane."
    ],
    "mcqs": [
      {
        "question": "Which of the following cellular features is unique to EUKARYOTIC cells and strictly absent in prokaryotes?",
        "options": [
          "Endoplasmic reticulum and Golgi apparatus",
          "70S ribosomes",
          "Plasma membrane lipid bilayer",
          "Double-stranded DNA chromosome"
        ],
        "answerIndex": 0,
        "explanation": "Membrane-bound endomembrane organelles—including the endoplasmic reticulum, Golgi apparatus, lysosomes, and peroxisomes—are exclusive hallmarks of eukaryotic compartmentalization."
      },
      {
        "question": "What is the primary physical energy source driving the high-speed rotary motor of the bacterial flagellum?",
        "options": [
          "Transmembrane proton-motive force (H+ or Na+ electrochemical gradient)",
          "Direct enzymatic hydrolysis of ATP by dynein arms",
          "GTP hydrolysis by elongation factor EF-G",
          "Phosphorylation of flagellin monomers by protein kinase C"
        ],
        "answerIndex": 0,
        "explanation": "The bacterial flagellar basal body is a molecular rotary turbine powered by the inward flow of protons (or sodium ions) down the transmembrane electrochemical gradient across the MotA/MotB stator complexes."
      },
      {
        "question": "According to the Endosymbiotic Theory, from which evolutionary bacterial group did mitochondria arise?",
        "options": [
          "Alphaproteobacteria",
          "Cyanobacteria",
          "Spirochetes",
          "Actinobacteria"
        ],
        "answerIndex": 0,
        "explanation": "Phylogenetic sequence analysis of mitochondrial 16S rRNA and respiratory enzymes demonstrates that mitochondria descended from an endosymbiotic aerobic alphaproteobacterium."
      },
      {
        "question": "What ribosomal RNA (rRNA) species is present in the small subunit of the prokaryotic 70S ribosome and widely used for phylogenetic taxonomy?",
        "options": [
          "16S rRNA",
          "18S rRNA",
          "28S rRNA",
          "23S rRNA"
        ],
        "answerIndex": 0,
        "explanation": "The small 30S ribosomal subunit of prokaryotes contains 16S rRNA (~1,540 nt), whose highly conserved and variable regions serve as the universal standard for bacterial phylogenetic identification (Carl Woese)."
      },
      {
        "question": "How does the lipid chemical structure of Archaeal plasma membranes differ fundamentally from that of both Bacteria and Eukarya?",
        "options": [
          "Archaeal lipids contain ether linkages connecting branched phytanyl (isoprenoid) chains to glycerol-1-phosphate",
          "Archaeal lipids lack phosphate head groups entirely",
          "Archaeal lipids contain ester linkages with polyunsaturated fatty acids",
          "Archaeal lipids are composed exclusively of cholesterol esters"
        ],
        "answerIndex": 0,
        "explanation": "Archaea utilize ether bonds (more chemically resistant to oxidation and extreme heat/pH) to link branched branched isoprenoid phytanyl chains to glycerol, frequently forming monolayer macrocyclic diets, whereas bacteria and eukaryotes use ester-linked unbranched fatty acids."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Provide five distinct lines of biochemical and structural evidence supporting the endosymbiotic evolutionary origin of mitochondria and chloroplasts.",
        "answer": "The endosymbiotic hypothesis (championed by Lynn Margulis) is substantiated by: (1) Semiautonomous Genetic Material: Both possess their own circular, double-stranded DNA genomes lacking histones, with replication mechanisms independent of host nuclear mitosis; (2) Prokaryotic Ribosomes: Both contain internal 70S ribosomes sensitive to bacterial translation inhibitors (chloramphenicol, streptomycin), but resistant to eukaryotic cycloheximide; (3) Double-Membrane Envelope: The inner membrane reflects the original ancestral bacterial plasma membrane (containing cardiolipin, with bacterial-type respiratory/photosynthetic transport complexes), while the outer membrane derived from host phagosomal membrane; (4) Binary Fission: Both divide autonomously by binary fission using homologs of the bacterial division protein FtsZ; (5) Molecular Phylogeny: 16S rRNA gene sequences cluster unequivocally with Alphaproteobacteria (for mitochondria) and Cyanobacteria (for chloroplasts)."
      },
      {
        "question": "Explain why the absence of a nuclear membrane in prokaryotes enables coupled transcription-translation, and describe its regulatory consequences in the trp operon.",
        "answer": "In prokaryotes, because the circular chromosome lies directly in the cytoplasm without a separating nuclear membrane, 70S ribosomes bind the Shine-Dalgarno sequence of nascent mRNA molecules and initiate translation immediately as the transcript emerges from RNA polymerase (coupled transcription-translation). This physical linkage enables transcriptional attenuation, exemplified by the E. coli tryptophan (trp) operon: when tryptophan is abundant, the ribosome translates the leader peptide rapidly across two adjacent Trp codons without pausing, allowing leader RNA regions 3 and 4 to base-pair into an intrinsic transcription termination hairpin (Rho-independent attenuator loop), which knocks RNA polymerase off the template before transcribing structural genes (trpEDCBA). When tryptophan is scarce, the ribosome stalls at the Trp codons, allowing regions 2 and 3 to pair into an antiterminator hairpin, which prevents formation of the 3–4 terminator loop and permits full transcription of the biosynthetic operon."
      }
    ],
    "svg": "<svg viewBox=\"0 0 900 560\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Prokaryotic versus Eukaryotic Cell Ultrastructure Comparison\">\n  <defs>\n    <linearGradient id=\"prokGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#065f46\"/>\n      <stop offset=\"100%\" stop-color=\"#047857\"/>\n    </linearGradient>\n    <linearGradient id=\"eukGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#1e1b4b\"/>\n      <stop offset=\"100%\" stop-color=\"#312e81\"/>\n    </linearGradient>\n    <linearGradient id=\"nuclGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#818cf8\"/>\n      <stop offset=\"100%\" stop-color=\"#4f46e5\"/>\n    </linearGradient>\n  </defs>\n\n  <rect x=\"0\" y=\"0\" width=\"900\" height=\"560\" rx=\"16\" fill=\"#090d16\"/>\n\n  <!-- Left Panel: Prokaryotic Cell (Bacterium) -->\n  <rect x=\"30\" y=\"25\" width=\"405\" height=\"510\" rx=\"10\" fill=\"#064e3b\" fill-opacity=\"0.25\" stroke=\"#059669\" stroke-width=\"1.5\"/>\n  <text x=\"232\" y=\"55\" fill=\"#34d399\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\">Prokaryotic Cell (Bacterium)</text>\n  <text x=\"232\" y=\"75\" fill=\"#a7f3d0\" font-size=\"11\" text-anchor=\"middle\">Size: 1–5 μm • No membrane-bound organelles • 70S Ribosomes</text>\n\n  <!-- Bacterium Capsule & Cell Wall Envelope -->\n  <rect x=\"75\" y=\"110\" width=\"315\" height=\"200\" rx=\"90\" fill=\"#065f46\" stroke=\"#10b981\" stroke-width=\"4\"/>\n  <rect x=\"85\" y=\"120\" width=\"295\" height=\"180\" rx=\"80\" fill=\"#047857\" stroke=\"#34d399\" stroke-width=\"2\"/> <!-- Peptidoglycan -->\n  <rect x=\"95\" y=\"130\" width=\"275\" height=\"160\" rx=\"70\" fill=\"#064e3b\" stroke=\"#6ee7b7\" stroke-width=\"1.5\"/> <!-- Plasma Membrane -->\n\n  <!-- Flagellum -->\n  <path d=\"M 75 210 C 30 190, 20 250, -5 220\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"4\"/>\n  <text x=\"35\" y=\"180\" fill=\"#34d399\" font-size=\"10\" font-weight=\"bold\">Flagellum (Flagellin)</text>\n\n  <!-- Pili / Fimbriae -->\n  <line x1=\"120\" y1=\"110\" x2=\"110\" y2=\"85\" stroke=\"#6ee7b7\" stroke-width=\"1.5\"/>\n  <line x1=\"200\" y1=\"110\" x2=\"200\" y2=\"85\" stroke=\"#6ee7b7\" stroke-width=\"1.5\"/>\n  <line x1=\"280\" y1=\"110\" x2=\"290\" y2=\"85\" stroke=\"#6ee7b7\" stroke-width=\"1.5\"/>\n  <text x=\"200\" y=\"80\" fill=\"#6ee7b7\" font-size=\"9\" text-anchor=\"middle\">Pili / Fimbriae</text>\n\n  <!-- Nucleoid (Circular DNA) -->\n  <path d=\"M 160 190 Q 210 150, 260 190 T 310 220 T 240 250 T 170 210 Z\" fill=\"none\" stroke=\"#facc15\" stroke-width=\"3\" stroke-dasharray=\"6,2\"/>\n  <text x=\"232\" y=\"215\" fill=\"#facc15\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Nucleoid Region (Circular dsDNA)</text>\n\n  <!-- Plasmid Mini Circle -->\n  <circle cx=\"320\" cy=\"165\" r=\"14\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/>\n  <text x=\"320\" y=\"195\" fill=\"#f59e0b\" font-size=\"9\" text-anchor=\"middle\">Plasmid</text>\n\n  <!-- 70S Ribosomes Dots -->\n  <g fill=\"#a7f3d0\">\n    <circle cx=\"140\" cy=\"160\" r=\"3\"/>\n    <circle cx=\"160\" cy=\"240\" r=\"3\"/>\n    <circle cx=\"280\" cy=\"150\" r=\"3\"/>\n    <circle cx=\"330\" cy=\"240\" r=\"3\"/>\n    <circle cx=\"210\" cy=\"260\" r=\"3\"/>\n    <circle cx=\"130\" cy=\"210\" r=\"3\"/>\n  </g>\n  <text x=\"140\" y=\"265\" fill=\"#a7f3d0\" font-size=\"9\">70S Ribosomes (30S+50S)</text>\n\n  <!-- Prokaryote Features List -->\n  <rect x=\"50\" y=\"330\" width=\"365\" height=\"185\" rx=\"6\" fill=\"#0f172a\" stroke=\"#059669\" stroke-width=\"1\"/>\n  <text x=\"65\" y=\"355\" fill=\"#34d399\" font-size=\"11\" font-weight=\"bold\">Key Prokaryotic Attributes:</text>\n  <text x=\"65\" y=\"375\" fill=\"#cbd5e1\" font-size=\"10\">• Genetic Material: Single naked circular chromosome (no histones)</text>\n  <text x=\"65\" y=\"393\" fill=\"#cbd5e1\" font-size=\"10\">• Cell Wall: Peptidoglycan (murein) with NAM-NAG crosslinks</text>\n  <text x=\"65\" y=\"411\" fill=\"#cbd5e1\" font-size=\"10\">• Compartmentalization: None; transcription &amp; translation coupled</text>\n  <text x=\"65\" y=\"429\" fill=\"#cbd5e1\" font-size=\"10\">• Respiration: Plasma membrane invaginations (mesosomes/ETC)</text>\n  <text x=\"65\" y=\"447\" fill=\"#cbd5e1\" font-size=\"10\">• Ribosomes: 70S (50S large + 30S small subunit; 16S rRNA)</text>\n  <text x=\"65\" y=\"465\" fill=\"#cbd5e1\" font-size=\"10\">• Division: Binary fission (FtsZ ring, no mitotic spindle)</text>\n  <text x=\"65\" y=\"483\" fill=\"#cbd5e1\" font-size=\"10\">• Sterols: Lacks cholesterol; contains hopanoids</text>\n\n  <!-- Right Panel: Eukaryotic Cell (Animal / Plant) -->\n  <rect x=\"465\" y=\"25\" width=\"405\" height=\"510\" rx=\"10\" fill=\"#1e1b4b\" fill-opacity=\"0.3\" stroke=\"#6366f1\" stroke-width=\"1.5\"/>\n  <text x=\"667\" y=\"55\" fill=\"#818cf8\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\">Eukaryotic Cell (Animal/Plant)</text>\n  <text x=\"667\" y=\"75\" fill=\"#c7d2fe\" font-size=\"11\" text-anchor=\"middle\">Size: 10–100 μm • True nucleus + Endomembrane • 80S Ribosomes</text>\n\n  <!-- Eukaryotic Plasma Membrane -->\n  <ellipse cx=\"667\" cy=\"210\" rx=\"165\" ry=\"105\" fill=\"#1e293b\" stroke=\"#6366f1\" stroke-width=\"3\"/>\n\n  <!-- Nucleus with Double Envelope -->\n  <circle cx=\"630\" cy=\"210\" r=\"48\" fill=\"url(#nuclGrad)\" stroke=\"#a5b4fc\" stroke-width=\"2.5\"/>\n  <circle cx=\"630\" cy=\"210\" r=\"18\" fill=\"#312e81\" stroke=\"#c7d2fe\" stroke-width=\"1.5\"/>\n  <text x=\"630\" y=\"214\" fill=\"#ffffff\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">Nucleolus</text>\n  <text x=\"630\" y=\"270\" fill=\"#a5b4fc\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">Nuclear Envelope + Pores</text>\n\n  <!-- Endoplasmic Reticulum (Rough ER) -->\n  <path d=\"M 580 190 Q 560 210, 570 230 T 565 260\" fill=\"none\" stroke=\"#ec4899\" stroke-width=\"3\"/>\n  <text x=\"545\" y=\"185\" fill=\"#ec4899\" font-size=\"9\">Rough ER</text>\n\n  <!-- Mitochondrion with Cristae -->\n  <ellipse cx=\"760\" cy=\"180\" rx=\"30\" ry=\"18\" fill=\"#b91c1c\" stroke=\"#f87171\" stroke-width=\"2\"/>\n  <path d=\"M 740 180 Q 750 170, 760 180 T 780 180\" fill=\"none\" stroke=\"#fca5a5\" stroke-width=\"1.5\"/>\n  <text x=\"760\" y=\"210\" fill=\"#f87171\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">Mitochondrion</text>\n\n  <!-- Golgi Apparatus -->\n  <path d=\"M 720 245 C 735 240, 745 255, 755 245\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/>\n  <path d=\"M 720 255 C 735 250, 745 265, 755 255\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/>\n  <text x=\"755\" y=\"275\" fill=\"#f59e0b\" font-size=\"9\">Golgi</text>\n\n  <!-- Lysosome / Peroxisome -->\n  <circle cx=\"580\" cy=\"150\" r=\"12\" fill=\"#0284c7\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <text x=\"580\" y=\"132\" fill=\"#38bdf8\" font-size=\"9\" text-anchor=\"middle\">Lysosome</text>\n\n  <!-- Eukaryote Features List -->\n  <rect x=\"485\" y=\"330\" width=\"365\" height=\"185\" rx=\"6\" fill=\"#0f172a\" stroke=\"#6366f1\" stroke-width=\"1\"/>\n  <text x=\"500\" y=\"355\" fill=\"#818cf8\" font-size=\"11\" font-weight=\"bold\">Key Eukaryotic Attributes:</text>\n  <text x=\"500\" y=\"375\" fill=\"#cbd5e1\" font-size=\"10\">• Genetic Material: Linear chromosomes compacted by histones (nucleosomes)</text>\n  <text x=\"500\" y=\"393\" fill=\"#cbd5e1\" font-size=\"10\">• Compartmentalization: Organelles (ER, Golgi, Lysosomes, Peroxisomes)</text>\n  <text x=\"500\" y=\"411\" fill=\"#cbd5e1\" font-size=\"10\">• Energy Organelles: Mitochondria &amp; Chloroplasts (Endosymbiotic origin)</text>\n  <text x=\"500\" y=\"429\" fill=\"#cbd5e1\" font-size=\"10\">• Cytoskeleton: Actin microfilaments, tubulin microtubules, intermediate fil.</text>\n  <text x=\"500\" y=\"447\" fill=\"#cbd5e1\" font-size=\"10\">• Ribosomes: 80S in cytoplasm (60S+40S; 18S rRNA); 70S in mitochondria</text>\n  <text x=\"500\" y=\"465\" fill=\"#cbd5e1\" font-size=\"10\">• Division: Mitosis &amp; Meiosis with microtubule mitotic spindle</text>\n  <text x=\"500\" y=\"483\" fill=\"#cbd5e1\" font-size=\"10\">• Membrane: Contains cholesterol / ergosterol for fluidity control</text>\n</svg>"
  },
  {
    "id": "cell-membrane-transport",
    "title": "Cell membrane and transport",
    "category": "Cell Biology and Immunology",
    "categoryIcon": "🛡️",
    "keywords": [
      "plasma membrane",
      "fluid mosaic model",
      "simple diffusion",
      "facilitated diffusion",
      "active transport",
      "Na+/K+ ATPase",
      "symport",
      "antiport"
    ],
    "overview": "The plasma membrane is a selectively permeable lipid bilayer described by the Fluid Mosaic Model of S.J. Singer and G.L. Nicolson (1972). Amphipathic phosphoglycerides, sphingolipids, and cholesterol assemble into a dynamic fluid matrix studded with integral transmembrane proteins and peripheral proteins. Membrane transport operates across four fundamental thermodynamic mechanisms: Simple Diffusion (unassisted passage of small, nonpolar gases and steroids down concentration gradients), Facilitated Diffusion (channel- or carrier-mediated passage of ions and polar molecules without ATP), Primary Active Transport (direct ATP hydrolysis pumping solutes against electrochemical gradients, e.g., Na+/K+ ATPase), and Secondary Active Transport (coupling solute uphill transport to the downhill flow of a co-transported ion gradient, e.g., Na+/glucose symport).",
    "components": [
      {
        "name": "Phospholipid Bilayer",
        "function": "Amphipathic matrix with hydrophilic phosphate heads exposed to aqueous solvent and hydrophobic fatty acid tails forming an impermeable dielectric core."
      },
      {
        "name": "Cholesterol Fluidity Buffer",
        "function": "Sterol intercalated between phospholipids; restrains hydrocarbon movement at warm temperatures (prevents excess fluidity) and disrupts close packing at cool temperatures (prevents gel freezing)."
      },
      {
        "name": "Integral Membrane Proteins",
        "function": "Spanning transmembrane alpha-helices or beta-barrels providing ion channels, solute transporters, signal receptors, and structural anchors."
      },
      {
        "name": "Na+/K+ ATPase (P-type Pump)",
        "function": "Primary electrogenic active transporter that hydrolyzes 1 ATP to export 3 Na+ and import 2 K+ against their electrochemical gradients; inhibited by Ouabain and Digoxin."
      },
      {
        "name": "Aquaporins (Water Channels)",
        "function": "Tetrameric water channels containing an NPA (asparagine-proline-alanine) selectivity filter allowing rapid transcellular water diffusion while excluding hydronium (H3O+) protons."
      },
      {
        "name": "SGLT1 Na+/Glucose Symporter",
        "function": "Secondary active transporter in intestinal epithelial cells; harnesses inward Na+ gradient to drive glucose uptake against steep concentration gradients."
      },
      {
        "name": "GLUT Uniporters (Facilitated Diffusion)",
        "function": "Carrier proteins (e.g. GLUT1, insulin-sensitive GLUT4) facilitating passive bidirectional diffusion of hexoses down concentration gradients via alternating conformation."
      }
    ],
    "mechanism": [
      "Simple Diffusion: Small, uncharged nonpolar molecules (O2, CO2, N2, steroid hormones) partition directly across the hydrophobic core according to Fick's first law without protein assistance.",
      "Facilitated Channel Diffusion: Voltage- or ligand-gated ion channels open aqueous pores, permitting selective, rapid passive ion flow (up to 10^7–10^8 ions/s) down electrochemical gradients.",
      "Carrier-Mediated Facilitated Diffusion: Transporters (e.g., GLUT1) bind solute on one side, undergo an alternating-access conformational shift, and release the solute on the opposite side down its gradient without ATP.",
      "Primary Active Transport (P-Type ATPase): Na+/K+ ATPase operates via the Post-Albers cycle: (1) 3 Na+ bind high-affinity intracellular sites in the E1 state; (2) ATP phosphorylates an invariant aspartate residue (forming phosphoenzyme E1-P); (3) Phosphorylation induces an E1-P to E2-P conformational transition, opening to the extracellular side and releasing 3 Na+; (4) 2 extracellular K+ bind high-affinity sites, triggering dephosphorylation; (5) Dephosphorylated E2 reverts to E1, releasing 2 K+ into the cytosol.",
      "Secondary Active Transport (Cotransport): The steep extracellular Na+ gradient generated by Na+/K+ ATPase provides thermodynamic potential energy: SGLT symporters bind 2 Na+ and 1 glucose simultaneously, co-transporting glucose into enterocytes against its chemical gradient."
    ],
    "keyFacts": [
      "Na+/K+ ATPase Stoichiometry: Consumes ~30% of total basal ATP in human cells (up to 70% in brain tissue), exporting 3 Na+ and importing 2 K+ per ATP hydrolyzed, contributing ~5–10 mV to resting membrane potential.",
      "Electrogenic Nature: Net export of 1 positive charge per cycle establishes a resting electrical membrane potential (typically -60 to -90 mV, interior negative).",
      "Peter Agre Nobel Prize: Peter Agre received the 2003 Nobel Prize in Chemistry for discovering aquaporins.",
      "Cardiac Glycosides Pharmacology: Digoxin and Ouabain inhibit the extracellular K+-binding pocket of the Na+/K+ ATPase E2-P state, raising intracellular Na+, which halts the Na+/Ca2+ exchanger (NCX), elevating intracellular Ca2+ to increase cardiac muscle contractility (inotropic effect).",
      "Overton's Rule: The permeability coefficient of a solute across a pure lipid bilayer is directly proportional to its olive oil/water partition coefficient (hydrophobicity)."
    ],
    "commonMistakes": [
      "Confusing primary and secondary active transport; secondary active transport does NOT directly hydrolyze ATP—it utilizes an ion gradient established by a primary pump.",
      "Believing water cannot cross the lipid bilayer without aquaporins; water can cross slowly via simple diffusion, but aquaporins increase transport velocity by orders of magnitude.",
      "Assuming the Na+/K+ pump is electroneutral; it pumps 3 Na+ out for every 2 K+ in, making it inherently electrogenic (net -1 charge inside per cycle).",
      "Confusing symporters (transporting two solutes in the same direction) with antiporters (transporting solutes in opposite directions)."
    ],
    "mcqs": [
      {
        "question": "What is the precise ionic stoichiometry and directionality of the mammalian Na+/K+ ATPase pump per single ATP molecule hydrolyzed?",
        "options": [
          "3 Na+ pumped OUT of the cell, 2 K+ pumped INTO the cell",
          "2 Na+ pumped OUT of the cell, 3 K+ pumped INTO the cell",
          "3 Na+ pumped INTO the cell, 2 K+ pumped OUT of the cell",
          "1 Na+ pumped OUT of the cell, 1 K+ pumped INTO the cell"
        ],
        "answerIndex": 0,
        "explanation": "The P-type Na+/K+ ATPase pump exports 3 sodium ions (Na+) and imports 2 potassium ions (K+) per molecule of ATP hydrolyzed, generating both concentration gradients and an electrogenic charge difference."
      },
      {
        "question": "Which of the following transport mechanisms exemplifies SECONDARY active transport?",
        "options": [
          "Na+/Glucose symporter (SGLT1) in intestinal brush-border epithelial cells",
          "Calcium transport by the sarcoplasmic reticulum SERCA pump",
          "Glucose uptake into erythrocytes by the GLUT1 uniporter",
          "Proton pumping by Complex I of the respiratory chain"
        ],
        "answerIndex": 0,
        "explanation": "SGLT1 is a secondary active transporter: it couples the thermodynamically uphill transport of glucose into enterocytes to the downhill electrochemical influx of Na+, which is maintained by the primary Na+/K+ ATPase."
      },
      {
        "question": "How do cardiac glycosides (such as Digoxin and Ouabain) exert a positive inotropic effect on heart muscle contractility?",
        "options": [
          "Inhibiting the Na+/K+ ATPase elevates intracellular Na+, which slows the Na+/Ca2+ antiporter and increases intracellular Ca2+ available for contraction",
          "Directly opening L-type calcium channels on the plasma membrane",
          "Hydrolyzing ATP in the sarcomere to accelerate myosin cross-bridge cycling",
          "Blocking beta-adrenergic receptors on cardiac myocytes"
        ],
        "answerIndex": 0,
        "explanation": "Digoxin inhibits Na+/K+ ATPase, raising intracellular [Na+]. This reduces the Na+ concentration gradient that drives the Na+/Ca2+ exchanger (NCX), elevating intracellular [Ca2+] and strengthening myocardial contraction."
      },
      {
        "question": "What structural feature of Aquaporin channels prevents protons (hydronium ions, H3O+) from leaking across the membrane through the water pore?",
        "options": [
          "Two conserved NPA (Asparagine-Proline-Alanine) motifs reorient water dipoles, breaking the hydrogen-bonded water wire",
          "A hydrophobic leucine plug that closes whenever protons approach",
          "A dense layer of negatively charged glutamate residues in the pore",
          "A lipid raft surrounding the outer channel mouth"
        ],
        "answerIndex": 0,
        "explanation": "Aquaporin contains two conserved NPA motifs whose positive electrostatic dipoles force passing water molecules to flip orientation, breaking the continuous hydrogen-bonded \"Grotthuss water wire\" and preventing proton hopping."
      },
      {
        "question": "Which molecule crosses a synthetic pure phospholipid bilayer by SIMPLE diffusion at the HIGHEST permeation rate?",
        "options": [
          "Nitric Oxide (NO) and Oxygen (O2)",
          "D-Glucose",
          "Sodium ion (Na+)",
          "Adenosine Triphosphate (ATP)"
        ],
        "answerIndex": 0,
        "explanation": "Small nonpolar uncharged gases (such as O2, N2, CO2, and NO) dissolve readily in the hydrophobic hydrocarbon core of the lipid bilayer, crossing via simple diffusion without protein channels."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Explain the Post-Albers catalytic cycle of P-type ATPases, using the Na+/K+ ATPase as the archetype.",
        "answer": "The Post-Albers cycle describes the alternating-access conformational cycle between two major functional states, E1 and E2: (1) In the E1 state, the pump faces the cytoplasm with high affinity for 3 Na+ and low affinity for K+. 3 Na+ and ATP bind; (2) The terminal gamma-phosphate of ATP is transferred to an invariant aspartate residue (Asp369 in human alpha1), forming a high-energy covalent phosphoenzyme intermediate (E1-P) and releasing ADP; (3) Phosphorylation triggers a conformational transition from E1-P to E2-P. This closes the intracellular gate, opens the extracellular cavity, and reduces Na+ binding affinity, releasing 3 Na+ into the extracellular space; (4) In the E2-P state, high-affinity extracellular K+ binding sites are exposed; 2 K+ bind from the extracellular fluid; (5) K+ binding stimulates rapid hydrolytic dephosphorylation of the aspartyl-phosphate residue, yielding unphosphorylated E2(2K+); (6) Dephosphorylated E2 reverts to the E1 conformation upon binding a new ATP molecule, opening to the cytoplasm and releasing 2 K+ to complete the cycle."
      },
      {
        "question": "How do cholesterol and fatty acid acyl chain saturation cooperatively regulate the physical fluidity and phase transitions of biological membranes?",
        "answer": "Membrane fluidity is governed by lipid packing in the bilayer: (1) Fatty Acid Saturation: Saturated fatty acid acyl chains are linear and pack tightly via van der Waals forces, forming an ordered, rigid gel state with a high phase transition temperature (Tm). Cis-unsaturated fatty acids possess permanent rigid 30° kinks at double bonds, preventing close hydrocarbon packing, increasing free volume and lateral lipid diffusion, and drastically lowering Tm; (2) Cholesterol as a Fluidity Buffer: Cholesterol intercalates perpendicularly between phospholipids with its tiny 3-OH group hydrogen-bonding to carbonyls and its steroid ring interacting with hydrocarbon chains. At temperatures above Tm (physiological ~37°C), the rigid steroid ring immobilizes the flexible hydrocarbon chains, reducing excessive membrane fluidity and lowering permeability to small polar molecules. At temperatures below Tm, cholesterol sterically prevents phospholipids from clustering into an ordered crystalline gel, preventing cold-induced phase crystallization."
      }
    ],
    "svg": "<svg viewBox=\"0 0 800 500\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Plasma Membrane Fluid Mosaic\">\n  <rect width=\"100%\" height=\"100%\" fill=\"var(--bg-surface, #ffffff)\" rx=\"12\"/>\n  <text x=\"30\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"800\" fill=\"#0f172a\">FLUID MOSAIC MODEL OF THE PLASMA MEMBRANE</text>\n  <text x=\"30\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0d9488\">Phospholipid Bilayer, Transmembrane Channels, Cholesterol &amp; Glycocalyx</text>\n\n  <!-- Extracellular Label -->\n  <text x=\"40\" y=\"100\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"800\" fill=\"#0284c7\">EXTRACELLULAR FLUID (OUTSIDE)</text>\n  <text x=\"40\" y=\"440\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"800\" fill=\"#059669\">CYTOPLASM / CYTOSOL (INSIDE)</text>\n\n  <!-- Phospholipid Bilayer Generation via Group -->\n  <!-- Top Leaflet (Heads at y=180, tails point down) -->\n  <g id=\"topLeaflet\">\n    <!-- Row of heads -->\n    <circle cx=\"60\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"85\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"110\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"135\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"160\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"185\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"340\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"365\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"390\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"415\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"560\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"585\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"610\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"635\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"660\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"685\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"710\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"735\" cy=\"180\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n  </g>\n\n  <!-- Bottom Leaflet (Heads at y=320, tails point up) -->\n  <g id=\"bottomLeaflet\">\n    <circle cx=\"60\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"85\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"110\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"135\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"160\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"185\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"340\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"365\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"390\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"415\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"560\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"585\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"610\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"635\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"660\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"685\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"710\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <circle cx=\"735\" cy=\"320\" r=\"12\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n  </g>\n\n  <!-- Hydrophobic Tails Region (Between y=192 and y=308) -->\n  <line x1=\"50\" y1=\"250\" x2=\"750\" y2=\"250\" stroke=\"#f1f5f9\" stroke-width=\"100\"/>\n  <text x=\"120\" y=\"255\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#94a3b8\">Hydrophobic Fatty Acid Core</text>\n\n  <!-- Integral Channel Protein (Large purple barrel in gap 210-310) -->\n  <rect x=\"220\" y=\"150\" width=\"95\" height=\"200\" rx=\"18\" fill=\"#a855f7\" stroke=\"#7e22ce\" stroke-width=\"3\"/>\n  <!-- Central pore line -->\n  <line x1=\"267\" y1=\"150\" x2=\"267\" y2=\"350\" stroke=\"#f3e8ff\" stroke-width=\"6\" stroke-dasharray=\"8 4\"/>\n  <text x=\"267\" y=\"245\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">INTEGRAL</text>\n  <text x=\"267\" y=\"260\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#ffffff\" text-anchor=\"middle\">CHANNEL</text>\n\n  <!-- Cholesterol molecules (Yellow multi-ring steroid in membrane) -->\n  <rect x=\"145\" y=\"220\" width=\"14\" height=\"45\" rx=\"3\" fill=\"#eab308\" stroke=\"#ca8a04\"/>\n  <rect x=\"375\" y=\"235\" width=\"14\" height=\"45\" rx=\"3\" fill=\"#eab308\" stroke=\"#ca8a04\"/>\n  <text x=\"152\" y=\"212\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#a16207\" text-anchor=\"middle\">Cholesterol</text>\n\n  <!-- Peripheral Membrane Protein (Green oval attached to inside) -->\n  <ellipse cx=\"610\" cy=\"355\" rx=\"45\" ry=\"24\" fill=\"#34d399\" stroke=\"#059669\" stroke-width=\"2\"/>\n  <text x=\"610\" y=\"359\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#065f46\" text-anchor=\"middle\">Peripheral Protein</text>\n\n  <!-- Glycoprotein with branched carbohydrate antenna (Hexagons) -->\n  <rect x=\"460\" y=\"160\" width=\"70\" height=\"180\" rx=\"16\" fill=\"#3b82f6\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n  <text x=\"495\" y=\"255\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">Transmembrane</text>\n  <!-- Sugar chain on top -->\n  <path d=\"M 495,160 L 495,120 L 460,95 M 495,120 L 530,95\" stroke=\"#ec4899\" stroke-width=\"3\" fill=\"none\"/>\n  <circle cx=\"460\" cy=\"95\" r=\"7\" fill=\"#f472b6\"/>\n  <circle cx=\"530\" cy=\"95\" r=\"7\" fill=\"#f472b6\"/>\n  <text x=\"495\" y=\"80\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#db2777\" text-anchor=\"middle\">Glycan Chain</text>\n</svg>"
  },
  {
    "id": "mitosis-meiosis",
    "title": "Mitosis and meiosis",
    "category": "Cell Biology and Immunology",
    "categoryIcon": "🛡️",
    "keywords": [
      "mitosis",
      "meiosis",
      "crossing over",
      "homologous chromosomes",
      "synaptonemal complex",
      "chiasmata",
      "reductional division",
      "independent assortment"
    ],
    "overview": "Mitosis and meiosis represent the two distinct eukaryotic nuclear division programs coordinating chromosome segregation. Mitosis is an equational division in somatic cells where a single round of DNA replication in S-phase is followed by one division cycle, segregating sister chromatids to produce two genetically identical diploid (2n) daughter cells for growth and tissue renewal. Meiosis is a specialized two-step reductional division in germ cells where a single round of DNA replication is followed by two successive division cycles (Meiosis I and Meiosis II). Meiosis I reduces ploidy from diploid (2n) to haploid (1n) by segregating homologous chromosome pairs following crossing over, while Meiosis II segregates sister chromatids, yielding four genetically distinct haploid gametes.",
    "components": [
      {
        "name": "Homologous Chromosomes",
        "function": "Maternal and paternal chromosome copies with identical gene loci; pair during Meiosis I synapsis, but align independently in mitotic metaphase."
      },
      {
        "name": "Sister Chromatids",
        "function": "Identical duplicated DNA copies held together by cohesin protein rings from S-phase until anaphase cleavage by separase."
      },
      {
        "name": "Kinetochore & Centromere",
        "function": "Multiprotein disk assembled on centromeric heterochromatin that captures spindle microtubules and coordinates chromosome checkpoint signaling."
      },
      {
        "name": "Synaptonemal Complex",
        "function": "Tripartite protein zipper (lateral elements and central transverse filaments) assembling in Zygotene to align homologous chromosomes for recombination."
      },
      {
        "name": "Chiasmata",
        "function": "X-shaped cytological junctions visible in Diplotene marking the physical sites where non-sister chromatids crossed over and exchanged genetic material."
      },
      {
        "name": "Shugoshin (Sgo1)",
        "function": "Protective protein that shields centromeric cohesin from cleavage during Meiosis I Anaphase, ensuring sister chromatids remain linked until Anaphase II."
      },
      {
        "name": "Separase & Securin",
        "function": "Separase is a protease that cleaves cohesin rings; kept inactive by securin until the Spindle Assembly Checkpoint (SAC) is satisfied and APC/C triggers securin destruction."
      }
    ],
    "mechanism": [
      "Mitotic Program (Equational): DNA replicates in S-phase. In Prophase/Prometaphase, chromosomes condense and kinetochores attach to opposite spindle poles (amphitelic attachment). At Metaphase, chromosomes align single-file at the metaphase plate. In Anaphase, separase cleaves cohesin, and sister chromatids separate into two identical 2n nuclei.",
      "Meiosis I Prophase Stages: Divided into 5 substages: (1) Leptotene (condensation begins); (2) Zygotene (synaptonemal complex zips homologs); (3) Pachytene (crossing over catalyzed by Spo11 and Rad51/Dmc1); (4) Diplotene (synaptonemal complex dissolves, chiasmata visible); (5) Diakinesis (terminalization of chiasmata).",
      "Meiosis I Reductional Division: In Metaphase I, homologous chromosome pairs align as bivalents. In Anaphase I, homologous chromosomes separate toward opposite poles, but centromeric cohesin is protected by Shugoshin, keeping sister chromatids attached (reducing ploidy 2n -> 1n).",
      "Interkinesis: Brief interphase without DNA replication between Meiosis I and II.",
      "Meiosis II Equational Division: Operates similarly to mitosis without replication: sister chromatids align on Metaphase II plates. Shugoshin is degraded, allowing separase to cleave centromeric cohesin in Anaphase II, segregating chromatids into four genetically diverse 1n gametes."
    ],
    "keyFacts": [
      "Ploidy and Division Summary: Mitosis: 1 division, 2n -> 2n (2 daughter cells, identical); Meiosis: 2 divisions, 2n -> 4 × 1n (4 gametes, unique).",
      "Sources of Genetic Diversity in Meiosis: (1) Homologous crossing over in Pachytene; (2) Random independent assortment of bivalents at Metaphase I (2^23 ≈ 8.4 million maternal/paternal chromosome combinations in humans, excluding crossing over).",
      "Five Stages of Prophase I Mnemonic: \"Lazy Zebras Pack Delicious Drinks\": Leptotene, Zygotene, Pachytene, Diplotene, Diakinesis.",
      "Nondisjunction Pathology: Failure of homologs to separate in Anaphase I or sister chromatids in Anaphase II causes aneuploidy, including Trisomy 21 (Down syndrome), Trisomy 18 (Edwards), and Monosomy X (Turner syndrome).",
      "Centromeric Cohesin Protection: Cleavage of arm cohesin allows homolog separation in Meiosis I; cleavage of centromeric cohesin allows sister chromatid separation in Meiosis II."
    ],
    "commonMistakes": [
      "Stating that sister chromatids separate during Anaphase I of meiosis; homologous chromosomes separate in Anaphase I; sister chromatids separate in Anaphase II.",
      "Believing crossing over occurs during mitotic prophase; crossing over is strictly restricted to Meiosis I Prophase (Pachytene).",
      "Confusing homologous chromosomes (maternal and paternal chromosome copies) with sister chromatids (identical duplicated copies of a single chromosome).",
      "Assuming DNA replicates between Meiosis I and Meiosis II; Interkinesis lacks an S-phase; replicating DNA would defeat the purpose of reductional division."
    ],
    "mcqs": [
      {
        "question": "During which specific substage of Meiotic Prophase I does genetic crossing over (homologous recombination) physically take place?",
        "options": [
          "Pachytene",
          "Zygotene",
          "Leptotene",
          "Diakinesis"
        ],
        "answerIndex": 0,
        "explanation": "Homologous recombination and crossing over take place during the Pachytene stage of Prophase I, once the synaptonemal complex has fully assembled between homologous chromosomes."
      },
      {
        "question": "What is the primary function of the protein Shugoshin (Sgo1) during Meiosis I anaphase?",
        "options": [
          "It protects centromeric cohesin from cleavage by separase, preventing premature sister chromatid separation",
          "It induces double-strand DNA breaks to initiate crossing over",
          "It polymerizes spindle microtubules at the centrosome",
          "It decondenses chromatin during interkinesis"
        ],
        "answerIndex": 0,
        "explanation": "Shugoshin recruits protein phosphatase 2A (PP2A) to the centromere, keeping centromeric cohesin dephosphorylated and resistant to separase cleavage in Anaphase I, ensuring sister chromatids stay together until Anaphase II."
      },
      {
        "question": "How many genetically distinct chromosome combinations can be generated in human gametes solely through the independent assortment of chromosomes at Metaphase I (ignoring crossing over)?",
        "options": [
          "2^23 (approximately 8.4 × 10^6 combinations)",
          "23^2 (529 combinations)",
          "46^2 (2,116 combinations)",
          "2^46 (approximately 7.0 × 10^13 combinations)"
        ],
        "answerIndex": 0,
        "explanation": "Because humans have n = 23 homologous pairs, independent assortment of bivalents at the metaphase I plate yields 2^n = 2^23 ≈ 8,388,608 unique possible chromosome combinations in gametes."
      },
      {
        "question": "What cytological structure marks the points of previous genetic crossing over during the Diplotene stage of Meiosis I?",
        "options": [
          "Chiasmata",
          "Centrosomes",
          "Kinetochores",
          "Synaptonemal central elements"
        ],
        "answerIndex": 0,
        "explanation": "During Diplotene, the synaptonemal complex dissolves, allowing homologous chromosomes to pull slightly apart; they remain held together only at chiasmata, the physical crossover points."
      },
      {
        "question": "What cellular consequence arises if homologous chromosomes fail to separate properly during Anaphase I of meiosis (nondisjunction)?",
        "options": [
          "50% of the resulting gametes will have n+1 chromosomes and 50% will have n-1 chromosomes (100% abnormal)",
          "All gametes will be completely normal",
          "Only 25% of gametes will be aneuploid",
          "Gametes will spontaneously duplicate to tetraploid (4n)"
        ],
        "answerIndex": 0,
        "explanation": "Nondisjunction during Meiosis I causes both homologs of a chromosome to segregate into one daughter cell, leaving the other with none. Subsequent Meiosis II division yields two gametes with n+1 and two gametes with n-1 (100% of gametes are aneuploid)."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Explain the molecular mechanism of the Spindle Assembly Checkpoint (SAC) and how the Anaphase-Promoting Complex/Cyclosome (APC/C) triggers anaphase onset.",
        "answer": "The Spindle Assembly Checkpoint (SAC) monitors unattached or incorrectly tensioned kinetochores to prevent aneuploidy. When a kinetochore is unattached, checkpoint proteins (Mad1, Mad2, Bub1, BubR1, Bub3) assemble the Mitotic Checkpoint Complex (MCC). Mad2 undergoes a conformational change (O-Mad2 to C-Mad2) that binds and sequesters Cdc20, the required activator of the Anaphase-Promoting Complex/Cyclosome (APC/C). Once all kinetochores achieve correct bipolar amphitelic tension from spindle microtubules, the MCC dissociates, freeing Cdc20 to activate APC/C. Active APC/C^Cdc20 is an E3 ubiquitin ligase that polyubiquitinates two key target proteins for proteasomal destruction: (1) Cyclin B: destroying Cyclin B inactivates Cdk1, permitting mitotic exit; (2) Securin: destroying securin liberates the active protease Separase. Active Separase hydrolyzes the Scc1/Rad21 kleisin subunit of cohesin complexes, triggering simultaneous separation of sister chromatids into anaphase."
      },
      {
        "question": "Contrast the molecular mechanisms and cytological outcomes of homologous recombination in Meiotic Pachytene versus Homologous Recombination Repair (HRR) in mitotic S/G2 phase.",
        "answer": "Both processes utilize conserved homologous recombination machinery (Rad51, RPA) but differ fundamentally in their initiation, partner choice, and biological objectives: (1) Initiation: Meiotic recombination is intentionally programmed and initiated by the transesterase Spo11, which introduces hundreds of targeted double-strand breaks (DSBs) across the genome. Mitotic HRR is unprogrammed, triggered by spontaneous DNA damage (e.g. ionizing radiation, stalled replication forks); (2) Partner Choice (Homolog vs Sister): In meiosis, meiosis-specific recombinase Dmc1 and meiosis-specific factors bias repair toward the non-sister chromatid of the homologous chromosome to ensure bivalent cross-linking and genetic diversity. In mitotic cells, repair is strongly biased toward the genetically identical sister chromatid (which is held in close proximity by cohesin), preventing loss of heterozygosity (LOH); (3) Outcome: Meiotic recombination is resolved primarily as crossovers via double Holliday junction resolution (yielding chiasmata). Mitotic HRR is resolved primarily via non-crossover pathways (synthesis-dependent strand annealing / SDSA or dissolvase action by BLM-Topoisomerase IIIalpha) to prevent genomic rearrangements."
      }
    ],
    "svg": "<svg viewBox=\"0 0 900 560\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Comparison of Mitosis and Meiosis Division Pathways\">\n  <defs>\n    <linearGradient id=\"mitGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#0284c7\"/>\n      <stop offset=\"100%\" stop-color=\"#0369a1\"/>\n    </linearGradient>\n    <linearGradient id=\"meiGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#9333ea\"/>\n      <stop offset=\"100%\" stop-color=\"#7e22ce\"/>\n    </linearGradient>\n  </defs>\n\n  <rect x=\"0\" y=\"0\" width=\"900\" height=\"560\" rx=\"16\" fill=\"#0b1120\"/>\n\n  <!-- Left Column: Mitosis (Equational 2n -> 2n) -->\n  <rect x=\"30\" y=\"25\" width=\"405\" height=\"510\" rx=\"10\" fill=\"#111827\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n  <text x=\"232\" y=\"55\" fill=\"#38bdf8\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\">MITOSIS (Somatic Division)</text>\n  <text x=\"232\" y=\"75\" fill=\"#94a3b8\" font-size=\"11\" text-anchor=\"middle\">One Division Cycle • 2n → 2n Diploid Clones • No Crossing Over</text>\n\n  <!-- Mitosis Stage Flow -->\n  <!-- Parent Cell 2n -->\n  <circle cx=\"232\" cy=\"120\" r=\"30\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <text x=\"232\" y=\"125\" fill=\"#f8fafc\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\">Parent (2n)</text>\n\n  <!-- Metaphase Plate -->\n  <circle cx=\"232\" cy=\"220\" r=\"35\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <line x1=\"232\" y1=\"190\" x2=\"232\" y2=\"250\" stroke=\"#f43f5e\" stroke-width=\"3\"/>\n  <line x1=\"232\" y1=\"190\" x2=\"232\" y2=\"250\" stroke=\"#3b82f6\" stroke-width=\"3\" stroke-dasharray=\"6,6\"/>\n  <text x=\"145\" y=\"224\" fill=\"#38bdf8\" font-size=\"10\" font-weight=\"bold\">Metaphase:</text>\n  <text x=\"145\" y=\"238\" fill=\"#94a3b8\" font-size=\"9\">Individual chromosomes</text>\n  <text x=\"145\" y=\"250\" fill=\"#94a3b8\" font-size=\"9\">align single file</text>\n\n  <!-- Anaphase separation -->\n  <text x=\"232\" y=\"295\" fill=\"#cbd5e1\" font-size=\"10\" font-style=\"italic\" text-anchor=\"middle\">Sister chromatids separate</text>\n\n  <!-- Two Diploid Daughter Cells -->\n  <circle cx=\"160\" cy=\"350\" r=\"28\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"2\"/>\n  <circle cx=\"304\" cy=\"350\" r=\"28\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"2\"/>\n  <text x=\"160\" y=\"355\" fill=\"#10b981\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">2n Diploid</text>\n  <text x=\"304\" y=\"355\" fill=\"#10b981\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">2n Diploid</text>\n  <text x=\"232\" y=\"395\" fill=\"#10b981\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">2 Genetically Identical Daughter Cells</text>\n\n  <!-- Mitosis Summary Box -->\n  <rect x=\"50\" y=\"415\" width=\"365\" height=\"100\" rx=\"6\" fill=\"#0f172a\" stroke=\"#334155\"/>\n  <text x=\"65\" y=\"435\" fill=\"#38bdf8\" font-size=\"10\" font-weight=\"bold\">• Purpose: Growth, tissue repair, asexual cloning</text>\n  <text x=\"65\" y=\"453\" fill=\"#cbd5e1\" font-size=\"10\">• Preceded by: S-phase DNA replication</text>\n  <text x=\"65\" y=\"471\" fill=\"#cbd5e1\" font-size=\"10\">• Chiasmata / Recombination: ABSENT</text>\n  <text x=\"65\" y=\"489\" fill=\"#cbd5e1\" font-size=\"10\">• Centromere division: Occurs in Anaphase</text>\n  <text x=\"65\" y=\"507\" fill=\"#cbd5e1\" font-size=\"10\">• Chromosome Number: Preserved exactly (Equational)</text>\n\n  <!-- Right Column: Meiosis (Reductional 2n -> 4 x 1n) -->\n  <rect x=\"465\" y=\"25\" width=\"405\" height=\"510\" rx=\"10\" fill=\"#111827\" stroke=\"#a855f7\" stroke-width=\"1.5\"/>\n  <text x=\"667\" y=\"55\" fill=\"#c084fc\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\">MEIOSIS (Gametogenesis)</text>\n  <text x=\"667\" y=\"75\" fill=\"#94a3b8\" font-size=\"11\" text-anchor=\"middle\">Two Divisions • 2n → 4 × 1n Haploids • Prophase I Crossing Over</text>\n\n  <!-- Meiosis I (Reductional) -->\n  <circle cx=\"667\" cy=\"115\" r=\"28\" fill=\"#1e293b\" stroke=\"#a855f7\" stroke-width=\"2\"/>\n  <text x=\"667\" y=\"120\" fill=\"#f8fafc\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Parent (2n)</text>\n\n  <!-- Prophase I Crossing Over / Bivalent -->\n  <rect x=\"590\" y=\"155\" width=\"155\" height=\"40\" rx=\"4\" fill=\"#2e1065\" stroke=\"#c084fc\" stroke-width=\"1\"/>\n  <text x=\"667\" y=\"172\" fill=\"#c084fc\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">Prophase I: Synapsis &amp; Crossing Over</text>\n  <text x=\"667\" y=\"186\" fill=\"#e9d5ff\" font-size=\"9\" text-anchor=\"middle\">(Pachytene: Homolog Recombination)</text>\n\n  <!-- Meiosis I Metaphase I & Anaphase I -->\n  <circle cx=\"600\" cy=\"245\" r=\"25\" fill=\"#1e293b\" stroke=\"#a855f7\" stroke-width=\"1.5\"/>\n  <circle cx=\"734\" cy=\"245\" r=\"25\" fill=\"#1e293b\" stroke=\"#a855f7\" stroke-width=\"1.5\"/>\n  <text x=\"600\" y=\"250\" fill=\"#c084fc\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">1n (Duplicated)</text>\n  <text x=\"734\" y=\"250\" fill=\"#c084fc\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">1n (Duplicated)</text>\n  <text x=\"667\" y=\"285\" fill=\"#94a3b8\" font-size=\"9\" text-anchor=\"middle\">Meiosis I: Homologs separate (Reductional)</text>\n\n  <!-- Meiosis II (Equational) 4 Haploid Gametes -->\n  <g fill=\"#1e293b\" stroke=\"#ec4899\" stroke-width=\"1.5\">\n    <circle cx=\"515\" cy=\"350\" r=\"20\"/>\n    <circle cx=\"585\" cy=\"350\" r=\"20\"/>\n    <circle cx=\"745\" cy=\"350\" r=\"20\"/>\n    <circle cx=\"815\" cy=\"350\" r=\"20\"/>\n  </g>\n  <g fill=\"#ec4899\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">\n    <text x=\"515\" y=\"354\">1n</text>\n    <text x=\"585\" y=\"354\">1n</text>\n    <text x=\"745\" y=\"354\">1n</text>\n    <text x=\"815\" y=\"354\">1n</text>\n  </g>\n  <text x=\"667\" y=\"395\" fill=\"#ec4899\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">4 Genetically Diverse Haploid Gametes</text>\n\n  <!-- Meiosis Summary Box -->\n  <rect x=\"485\" y=\"415\" width=\"365\" height=\"100\" rx=\"6\" fill=\"#0f172a\" stroke=\"#334155\"/>\n  <text x=\"500\" y=\"435\" fill=\"#c084fc\" font-size=\"10\" font-weight=\"bold\">• Purpose: Production of haploid gametes (sperm/egg/spores)</text>\n  <text x=\"500\" y=\"453\" fill=\"#cbd5e1\" font-size=\"10\">• Synaptonemal Complex: Forms in Zygotene; breaks in Diplotene</text>\n  <text x=\"500\" y=\"471\" fill=\"#cbd5e1\" font-size=\"10\">• Chiasmata / Recombination: PRESENT (Pachytene stage)</text>\n  <text x=\"500\" y=\"489\" fill=\"#cbd5e1\" font-size=\"10\">• Centromere division: ONLY in Anaphase II (NOT in Anaphase I)</text>\n  <text x=\"500\" y=\"507\" fill=\"#cbd5e1\" font-size=\"10\">• Genetic Variation: Independent assortment + Crossing over</text>\n</svg>"
  },
  {
    "id": "b-cell-activation",
    "title": "B-cell activation and antibody production",
    "category": "Cell Biology and Immunology",
    "categoryIcon": "🛡️",
    "keywords": [
      "B-cell activation",
      "antibody production",
      "immunoglobulin",
      "CD40",
      "CD40L",
      "plasma cell",
      "somatic hypermutation",
      "class switching",
      "affinity maturation"
    ],
    "overview": "B-cell activation and antibody production form the humoral arm of adaptive immunity. Naive mature B lymphocytes expressing membrane-bound IgM and IgD (the B-cell receptor, BCR) undergo activation through two primary pathways: T-dependent (TD) activation for protein antigens and T-independent (TI) activation for multivalent polymers. In T-dependent activation, antigen binding to the BCR provides Signal 1. The B cell internalizes, processes, and displays antigenic peptides on MHC Class II molecules to CD4+ T follicular helper (Tfh) cells. Engagement of CD40 on the B cell by CD40L on the T cell provides Signal 2. This triggers germinal center formation, clonal proliferation, somatic hypermutation (affinity maturation via AID enzyme), class-switch recombination, and differentiation into long-lived antibody-secreting plasma cells and memory B cells.",
    "components": [
      {
        "name": "B-Cell Receptor (BCR: mIgM/mIgD + Igα/Igβ)",
        "function": "Membrane-bound immunoglobulin recognizing native, unprocessed antigen conformational epitopes; coupled to signaling heterodimer CD79a/CD79b (Igα/Igβ) possessing ITAMs."
      },
      {
        "name": "MHC Class II Molecule",
        "function": "Heterodimeric surface complex displaying endocytosed, processed peptide antigens (~13–18 amino acids) to CD4+ helper T cells."
      },
      {
        "name": "CD40 & CD40 Ligand (CD154)",
        "function": "Critical costimulatory receptor-ligand pair; CD40 on B cells binds CD40L on activated Tfh cells to provide Signal 2, essential for germinal center formation and isotype switching."
      },
      {
        "name": "Activation-Induced Cytidine Deaminase (AID)",
        "function": "Germinal center enzyme that deaminates cytidine to uracil in immunoglobulin variable and switch regions, driving somatic hypermutation and class-switch recombination."
      },
      {
        "name": "Germinal Center (Dark & Light Zones)",
        "function": "Specialized lymphoid microarchitecture where centroblasts undergo rapid proliferation and somatic mutation (dark zone), followed by affinity selection by follicular dendritic cells (light zone)."
      },
      {
        "name": "Plasma Cells",
        "function": "Terminally differentiated antibody factories with expanded endoplasmic reticulum, secreting thousands of antibody molecules per second."
      },
      {
        "name": "Immunoglobulin G (IgG) Monomer",
        "function": "Y-shaped 150 kDa glycoprotein composed of 2 identical heavy (H) and 2 identical light (L) chains linked by disulfide bonds, featuring Fab (antigen binding) and Fc (effector function) regions."
      }
    ],
    "mechanism": [
      "Signal 1 (Antigen Cross-Linking): Native antigen binds multiple BCRs, inducing receptor clustering. Lyn and Fyn kinases phosphorylate ITAMs on Igα/Igβ, recruiting and activating Syk kinase to trigger downstream PLCγ2, NF-κB, and MAP kinase cascades.",
      "Antigen Processing & Presentation: The BCR-antigen complex is internalized via clathrin-coated pits, degraded in endolysosomes, and loaded onto MHC Class II molecules, which are trafficked to the cell surface.",
      "Signal 2 (T-Cell Costimulation): The B cell migrates to the T-B border in secondary lymphoid tissue. A CD4+ Tfh cell recognizes the peptide-MHC II complex via its TCR, upregulates CD40L, and engages CD40 on the B cell, releasing survival cytokines (IL-4, IL-21).",
      "Germinal Center Reaction: Activated B cells seed germinal centers. AID introduces point mutations in V(D)J regions (somatic hypermutation). Centrocytes with higher-affinity BCRs capture scarce antigen on Follicular Dendritic Cells (FDCs) and receive survival signals from Tfh cells (affinity maturation); low-affinity cells undergo apoptosis.",
      "Class Switching & Differentiation: Cytokine cues instruct AID-mediated DNA deletion between switch regions, switching antibody isotypes from IgM to IgG, IgA, or IgE without changing antigen specificity. Selected clones differentiate into high-affinity memory B cells and long-lived plasma cells residing in bone marrow."
    ],
    "keyFacts": [
      "Two-Signal Activation Paradigm: Signal 1 (BCR-antigen) alone without Signal 2 (CD40L-CD40) renders the B cell anergic or triggers apoptosis, maintaining peripheral self-tolerance.",
      "Antibody Structural Anatomy: Digestion of IgG with Papain yields 2 Fab fragments (antigen-binding, monovalent) and 1 Fc fragment (crystallizable, constant); Pepsin digestion yields one bivalent F(ab')2 and fragmented Fc.",
      "AID Gene Lesions: Genetic mutations in the AID gene or CD40L cause Hyper-IgM Syndrome (HIGM), characterized by normal or high IgM levels but complete absence of IgG, IgA, and IgE.",
      "Isotype Effector Roles: IgM (pentamer, first responder, complement activator); IgG (monomer, crosses placenta, opsonin); IgA (dimer, mucosal secretions); IgE (monomer, mast cell degranulation in allergy/helminths).",
      "T-Independent Antigens: TI-1 (e.g. bacterial LPS, polyclonal mitogen) and TI-2 (e.g. bacterial capsular polysaccharides) activate B cells without T-cell help, producing low-affinity IgM without memory."
    ],
    "commonMistakes": [
      "Assuming B cells recognize processed peptides in MHC like T cells; the B-cell receptor binds native, intact, conformational 3D antigens directly.",
      "Believing class-switch recombination changes antibody antigen specificity; class switching changes the HEAVY CHAIN CONSTANT REGION (isotype/effector function), NOT the variable antigen-binding site.",
      "Confusing Fab (Fragment antigen-binding) with Fc (Fragment crystallizable); Fab binds the antigen epitope; Fc binds Fc receptors (macrophages/NK cells) and complement C1q.",
      "Assuming memory B cells secrete large quantities of antibodies; terminally differentiated PLASMA CELLS secrete antibodies; memory B cells express membrane BCRs ready for secondary recall."
    ],
    "mcqs": [
      {
        "question": "Which critical receptor-ligand costimulatory interaction provides \"Signal 2\" to B cells during T-dependent activation, permitting germinal center formation and class switching?",
        "options": [
          "CD40 on the B cell binding to CD40 Ligand (CD154) on the activated CD4+ T helper cell",
          "CD28 on the B cell binding to B7 on the T cell",
          "MHC Class I on the B cell binding to CD8 on the T cell",
          "CTLA-4 on the B cell binding to PD-1 on the T cell"
        ],
        "answerIndex": 0,
        "explanation": "Engagement of CD40 on the B-cell surface by CD40L (CD154) on the activated CD4+ T helper cell delivers essential survival and proliferation signals (Signal 2), enabling germinal center entry and isotype switching."
      },
      {
        "question": "What is the role of Activation-Induced Cytidine Deaminase (AID) during B-cell affinity maturation and class-switch recombination?",
        "options": [
          "It deaminates cytidine (C) to uracil (U) in single-stranded DNA of immunoglobulin variable and switch regions",
          "It phosphorylates ITAM motifs on the CD79a/b receptor complex",
          "It adds adenine residues to the 3' end of antibody mRNA transcripts",
          "It cleaves the hinge region of secreted antibodies"
        ],
        "answerIndex": 0,
        "explanation": "AID deaminates deoxycytidine to deoxyuracil in single-stranded DNA exposed during transcription of immunoglobulin loci, creating U:G mismatches processed by error-prone repair into somatic hypermutations and double-strand breaks for class switching."
      },
      {
        "question": "Digestion of a monomeric Immunoglobulin G (IgG) antibody molecule with the proteolytic enzyme PAPAIN yields which fragments?",
        "options": [
          "Two individual Fab fragments and one intact Fc fragment",
          "One bivalent F(ab')2 fragment and several small Fc peptides",
          "Four separate polypeptide chains (2 heavy, 2 light)",
          "Two intact heavy chains and no light chains"
        ],
        "answerIndex": 0,
        "explanation": "Papain cleaves the heavy chain above the inter-heavy chain disulfide bonds in the hinge region, generating two monovalent antigen-binding fragments (Fab) and one crystallizable constant fragment (Fc)."
      },
      {
        "question": "Which immunoglobulin isotype is actively transported across the human placenta to provide passive systemic humoral immunity to the developing fetus?",
        "options": [
          "Immunoglobulin G (IgG)",
          "Immunoglobulin M (IgM)",
          "Immunoglobulin A (IgA)",
          "Immunoglobulin E (IgE)"
        ],
        "answerIndex": 0,
        "explanation": "IgG is the only antibody class capable of crossing the human placenta, mediated by active transcytosis via the neonatal Fc receptor (FcRn) expressed on syncytiotrophoblast cells."
      },
      {
        "question": "What is the primary phenotypic characteristic of patients suffering from X-linked Hyper-IgM Syndrome resulting from mutations in the CD40L gene?",
        "options": [
          "Normal or elevated serum IgM levels, but profound deficiency or total absence of IgG, IgA, and IgE",
          "Complete absence of all B cells and immunoglobulins in peripheral blood",
          "Excessive production of high-affinity IgE antibodies causing severe anaphylaxis",
          "Inability of B cells to express membrane-bound IgM receptors"
        ],
        "answerIndex": 0,
        "explanation": "Mutations in the CD40L (CD154) gene impair T-cell help: B cells cannot receive Signal 2 to undergo class-switch recombination. Consequently, patients produce IgM normally (or in excess) but cannot produce IgG, IgA, or IgE."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Explain the cellular and molecular mechanisms of somatic hypermutation and affinity maturation occurring in the Germinal Center.",
        "answer": "The germinal center is partitioned into two distinct functional zones: (1) Dark Zone: Activated B cells (centroblasts) undergo rapid clonal proliferation and somatic hypermutation. The enzyme Activation-Induced Cytidine Deaminase (AID) targets hot-spot motifs (WRCY/RGYW) in the complementary determining regions (CDRs) of immunoglobulin variable genes, deaminating cytidine to uracil. DNA repair pathways (mismatch repair via MSH2/6 and base-excision repair via UNG) introduce random nucleotide transitions and transversions, generating a diverse pool of mutant BCRs; (2) Light Zone: Centroblasts exit the cell cycle and migrate as non-dividing centrocytes into the light zone, which is packed with Follicular Dendritic Cells (FDCs) displaying native antigen-antibody complexes. Centrocytes compete for binding to limiting amounts of antigen. Those with higher-affinity BCR mutations capture antigen, internalize it, and present peptides to Tfh cells. Tfh cells deliver survival signals (via CD40L and IL-21) and induce anti-apoptotic Bcl-2 expression. Centrocytes with low-affinity or self-reactive mutations fail to compete and undergo apoptosis. Iterative cycling between dark and light zones results in a progressive, multi-fold increase in average antibody affinity over the immune response (affinity maturation)."
      },
      {
        "question": "Contrast the properties and activation mechanisms of T-Dependent (TD) versus T-Independent (TI-1 and TI-2) antigens.",
        "answer": "Antigens differ in how they stimulate B cells: (1) T-Dependent (TD) Antigens: Soluble protein antigens. Require two signals: Signal 1 from BCR cross-linking and Signal 2 from CD40-CD40L interaction and cytokines from CD4+ helper T cells. Induces germinal centers, somatic hypermutation, affinity maturation, robust class switching to all isotypes (IgG, IgA, IgE), and generation of long-lived memory B cells and bone marrow plasma cells; (2) T-Independent Type 1 (TI-1) Antigens: Microbial cell-wall components (e.g. LPS). At high concentrations, they act as polyclonal mitogens by binding pattern recognition receptors (e.g. TLR4) in addition to BCR, activating mature and immature B cells regardless of BCR specificity. Produce low-affinity IgM without memory; (3) T-Independent Type 2 (TI-2) Antigens: Highly repetitive polymeric molecules with repeating identical epitopes (e.g. bacterial capsular polysaccharides, dextran, flagellin). They extensively cross-link hundreds of BCRs simultaneously, generating a signal strong enough to activate mature B cells without T-cell help. Produce primarily IgM and some IgG2, with little to no affinity maturation and minimal long-lived memory, leaving infants (<2 years old) vulnerable until marginal zone B cells mature."
      }
    ],
    "svg": "<svg viewBox=\"0 0 800 500\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"IgG Antibody Anatomy\">\n  <rect width=\"100%\" height=\"100%\" fill=\"var(--bg-surface, #ffffff)\" rx=\"12\"/>\n  <text x=\"30\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"800\" fill=\"#0f172a\">IMMUNOGLOBULIN G (IgG) MOLECULAR ANATOMY</text>\n  <text x=\"30\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0d9488\">Bivalent Y-Shaped Monomer: Heavy &amp; Light Chains, Fab Paratopes, &amp; Fc Effector Domain</text>\n\n  <!-- Y-shape Antibody Model -->\n  <!-- Left Arm -->\n  <g transform=\"translate(180, 100)\">\n    <!-- Light Chain (Outer, Light Blue) -->\n    <rect x=\"0\" y=\"30\" width=\"30\" height=\"70\" rx=\"6\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n    <text x=\"15\" y=\"70\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">VL</text>\n\n    <rect x=\"0\" y=\"105\" width=\"30\" height=\"70\" rx=\"6\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n    <text x=\"15\" y=\"145\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#0369a1\" text-anchor=\"middle\">CL</text>\n\n    <!-- Heavy Chain Left (Inner, Dark Blue) -->\n    <rect x=\"35\" y=\"30\" width=\"35\" height=\"70\" rx=\"6\" fill=\"#1d4ed8\" stroke=\"#1e3a8a\" stroke-width=\"2\"/>\n    <text x=\"52\" y=\"70\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">VH</text>\n\n    <rect x=\"35\" y=\"105\" width=\"35\" height=\"70\" rx=\"6\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"2\"/>\n    <text x=\"52\" y=\"145\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">CH1</text>\n\n    <!-- Disulfide link between L and H -->\n    <line x1=\"30\" y1=\"130\" x2=\"35\" y2=\"130\" stroke=\"#f59e0b\" stroke-width=\"4\"/>\n    <text x=\"15\" y=\"15\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#be123c\" text-anchor=\"middle\">Antigen Binding Site</text>\n  </g>\n\n  <!-- Right Arm -->\n  <g transform=\"translate(420, 100)\">\n    <!-- Heavy Chain Right (Inner, Dark Blue) -->\n    <rect x=\"30\" y=\"30\" width=\"35\" height=\"70\" rx=\"6\" fill=\"#1d4ed8\" stroke=\"#1e3a8a\" stroke-width=\"2\"/>\n    <text x=\"47\" y=\"70\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">VH</text>\n\n    <rect x=\"30\" y=\"105\" width=\"35\" height=\"70\" rx=\"6\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"2\"/>\n    <text x=\"47\" y=\"145\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">CH1</text>\n\n    <!-- Light Chain Right (Outer, Light Blue) -->\n    <rect x=\"70\" y=\"30\" width=\"30\" height=\"70\" rx=\"6\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n    <text x=\"85\" y=\"70\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">VL</text>\n\n    <rect x=\"70\" y=\"105\" width=\"30\" height=\"70\" rx=\"6\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n    <text x=\"85\" y=\"145\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#0369a1\" text-anchor=\"middle\">CL</text>\n\n    <line x1=\"65\" y1=\"130\" x2=\"70\" y2=\"130\" stroke=\"#f59e0b\" stroke-width=\"4\"/>\n    <text x=\"85\" y=\"15\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#be123c\" text-anchor=\"middle\">Antigen Binding Site</text>\n  </g>\n\n  <!-- Stem / Fc Domain (Center Bottom) -->\n  <g transform=\"translate(325, 250)\">\n    <!-- Hinge Region -->\n    <path d=\"M -70,25 Q -10,40 10,40\" stroke=\"#1e3a8a\" stroke-width=\"8\" fill=\"none\"/>\n    <path d=\"M 140,25 Q 80,40 60,40\" stroke=\"#1e3a8a\" stroke-width=\"8\" fill=\"none\"/>\n    <!-- Interchain Disulfide S-S in Hinge -->\n    <line x1=\"20\" y1=\"40\" x2=\"50\" y2=\"40\" stroke=\"#f59e0b\" stroke-width=\"5\"/>\n    <text x=\"35\" y=\"32\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#b45309\" text-anchor=\"middle\">-S-S-</text>\n\n    <!-- CH2 Domains -->\n    <rect x=\"0\" y=\"55\" width=\"32\" height=\"70\" rx=\"6\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n    <text x=\"16\" y=\"95\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">CH2</text>\n\n    <rect x=\"38\" y=\"55\" width=\"32\" height=\"70\" rx=\"6\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n    <text x=\"54\" y=\"95\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">CH2</text>\n\n    <!-- CH3 Domains -->\n    <rect x=\"0\" y=\"130\" width=\"32\" height=\"70\" rx=\"6\" fill=\"#93c5fd\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n    <text x=\"16\" y=\"170\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"900\" fill=\"#1e3a8a\" text-anchor=\"middle\">CH3</text>\n\n    <rect x=\"38\" y=\"130\" width=\"32\" height=\"70\" rx=\"6\" fill=\"#93c5fd\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n    <text x=\"54\" y=\"170\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"900\" fill=\"#1e3a8a\" text-anchor=\"middle\">CH3</text>\n  </g>\n\n  <!-- Big Annotation Brackets: Fab vs Fc -->\n  <!-- Left Fab Bracket -->\n  <line x1=\"120\" y1=\"130\" x2=\"120\" y2=\"250\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"100\" y=\"195\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"900\" fill=\"#0284c7\" text-anchor=\"middle\">Fab</text>\n\n  <!-- Fc Bracket -->\n  <line x1=\"280\" y1=\"310\" x2=\"280\" y2=\"450\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n  <text x=\"260\" y=\"380\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"900\" fill=\"#1d4ed8\" text-anchor=\"middle\">Fc</text>\n\n  <!-- Side Legend -->\n  <g transform=\"translate(560, 280)\">\n    <rect width=\"210\" height=\"150\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n    <text x=\"15\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">PROTEOLYTIC FRAGMENTS</text>\n    <text x=\"15\" y=\"48\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#0284c7\">• Papain Digestion:</text>\n    <text x=\"25\" y=\"64\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"500\" fill=\"#475569\">Cleaves above hinge → 2 Fab + 1 Fc</text>\n    <text x=\"15\" y=\"88\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#7c3aed\">• Pepsin Digestion:</text>\n    <text x=\"25\" y=\"104\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"500\" fill=\"#475569\">Cleaves below hinge → 1 F(ab')2</text>\n    <text x=\"15\" y=\"128\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#e11d48\">• Molecular Weight:</text>\n    <text x=\"25\" y=\"142\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"600\" fill=\"#334155\">~150 kDa (2x 50kDa H + 2x 25kDa L)</text>\n  </g>\n</svg>"
  },
  {
    "id": "t-cell-activation",
    "title": "T-cell activation",
    "category": "Cell Biology and Immunology",
    "categoryIcon": "🛡️",
    "keywords": [
      "T-cell activation",
      "TCR",
      "CD3",
      "immunological synapse",
      "CD28",
      "B7",
      "costimulation",
      "anergy",
      "checkpoint inhibitors",
      "IL-2"
    ],
    "overview": "T-cell activation is the central coordinating event in cell-mediated adaptive immunity, orchestrating the transition of quiescent, naive T lymphocytes into cytotoxic or helper effector cells. Occurring at an organized macromolecular contact surface termed the immunological synapse, productive activation requires a rigorous Three-Signal Paradigm: Signal 1 (Antigenic Specificity) delivered via T-cell Receptor (TCR) complex recognition of peptide presented on self-MHC; Signal 2 (Costimulation) mediated by CD28 on T cells binding B7-1 (CD80) or B7-2 (CD86) on professional Antigen-Presenting Cells (APCs); and Signal 3 (Cytokine Polarization) driving lineage differentiation. Engagement of Signal 1 without Signal 2 leads to permanent functional unresponsiveness (clonal anergy).",
    "components": [
      {
        "name": "T-Cell Receptor (TCR αβ heterodimer)",
        "function": "Variable clonotypic receptor that recognizes foreign peptide fragments (8–10 aa for MHC I; 13–25 aa for MHC II) bound in the groove of self-MHC molecules."
      },
      {
        "name": "CD3 Complex & Zeta Chains (γδεζ)",
        "function": "Invariant transmembrane signaling apparatus containing 10 cytoplasmic Immunoreceptor Tyrosine-based Activation Motifs (ITAMs) that transduce intracellular signals."
      },
      {
        "name": "CD4 / CD8 Coreceptors",
        "function": "Invariant coreceptors: CD4 binds the non-polymorphic beta-2 domain of MHC Class II; CD8 binds the alpha-3 domain of MHC Class I; both position Lck kinase at the synapse."
      },
      {
        "name": "CD28 Costimulatory Receptor",
        "function": "Primary costimulatory receptor providing Signal 2 upon binding CD80/CD86 on APCs; activates PI3K/Akt to promote survival, proliferation, and IL-2 production."
      },
      {
        "name": "Coinhibitory Checkpoint Receptors (CTLA-4 & PD-1)",
        "function": "Inhibitory feedback receptors: CTLA-4 outcompetes CD28 for B7 binding; PD-1 recruits SHP-2 phosphatase to dephosphorylate TCR signaling intermediates."
      },
      {
        "name": "Immunological Synapse (cSMAC & pSMAC)",
        "function": "Bullseye supramolecular structure: central SMAC concentrates TCR-CD3-CD28; peripheral SMAC concentrates adhesion integrins (LFA-1 binding ICAM-1)."
      },
      {
        "name": "Interleukin-2 (IL-2) & High-Affinity IL-2R",
        "function": "Autocrine growth cytokine: binds trimeric high-affinity receptor (IL-2Rαβγ / CD25) to drive robust clonal expansion of activated T cells."
      }
    ],
    "mechanism": [
      "Synapse Assembly & Adhesion: Chemokines activate integrin LFA-1 on naive T cells, binding ICAM-1 on dendritic cells to form a stable contact zone (pSMAC).",
      "Signal 1 Transduction: The TCR binds peptide-MHC. CD4 or CD8 coreceptor recruits Lck kinase, which phosphorylates ITAM tyrosines on CD3 and zeta chains. ZAP-70 kinase binds phosphorylated ITAMs, activating LAT and SLP-76 adapter scaffolds.",
      "Downstream Second Messenger Cascades: LAT recruits PLCγ1, which hydrolyzes PIP2 into IP3 (releasing ER Ca2+ to activate Calcineurin, which dephosphorylates NFAT) and DAG (which activates PKCθ to mobilize NF-κB and Ras-MAPK to activate AP-1).",
      "Signal 2 Costimulation: CD28 engages CD80/CD86 on the APC, activating PI3K/Akt and stabilizing IL-2 mRNA. Together, transcription factors NFAT, NF-κB, and AP-1 transcribe the IL-2 gene and high-affinity IL-2Rα (CD25).",
      "Autocrine Expansion & Checkpoint Termination: Secreted IL-2 binds IL-2R in an autocrine loop, driving rapid clonal division. After several days, inhibitory receptors CTLA-4 and PD-1 are upregulated to terminate activation and prevent immunopathology."
    ],
    "keyFacts": [
      "Three-Signal Activation Rule: Signal 1 (Specificity: TCR-pMHC) + Signal 2 (Costimulation: CD28-B7) + Signal 3 (Differentiation: Cytokines such as IL-12, IL-4, TGF-β, IL-6).",
      "Clonal Anergy: Recognition of Signal 1 alone without Signal 2 causes permanent functional inactivation (anergy), a primary mechanism of peripheral self-tolerance.",
      "Nobel Prize in Physiology or Medicine 2018: Awarded to James P. Allison and Tasuku Honjo for discovering cancer immunotherapy through checkpoint inhibition of CTLA-4 and PD-1.",
      "Immunosuppressive Drug Targets: Cyclosporine A and Tacrolimus (FK506) inhibit Calcineurin, preventing NFAT dephosphorylation and blocking IL-2 transcription (preventing organ transplant rejection).",
      "MHC Class Restriction: CD8+ T cells recognize endogenous peptides on MHC Class I (expressed on all nucleated cells); CD4+ T cells recognize exogenous peptides on MHC Class II (expressed on professional APCs)."
    ],
    "commonMistakes": [
      "Believing T-cell receptors recognize free, soluble native antigens; TCRs recognize strictly processed peptide fragments bound to self-MHC molecules.",
      "Confusing CD28 (positive costimulation) with CTLA-4 (negative coinhibition); both bind CD80/CD86, but CTLA-4 binds with much higher affinity and delivers an inhibitory signal.",
      "Assuming all cells present antigen to CD4+ T cells; only professional APCs (Dendritic cells, Macrophages, B cells) express MHC Class II to activate CD4+ T cells.",
      "Confusing the role of CD3 (signal transduction) with the TCR αβ heterodimer (peptide-MHC binding specificity)."
    ],
    "mcqs": [
      {
        "question": "What is the immunological consequence when a naive T lymphocyte receives Signal 1 (TCR engagement by peptide-MHC) in the complete ABSENCE of Signal 2 (CD28 costimulation)?",
        "options": [
          "The T cell enters a permanent state of functional unresponsiveness termed clonal anergy",
          "The T cell differentiates into a memory stem cell",
          "The T cell undergoes rapid, uncontrolled clonal expansion",
          "The T cell switches to natural killer cell phenotype"
        ],
        "answerIndex": 0,
        "explanation": "Signal 1 in the absence of costimulatory Signal 2 triggers clonal anergy, an active biochemical state where the T cell becomes permanently incapable of producing IL-2 or responding to future antigen encounters."
      },
      {
        "question": "Which intracellular calcium-dependent phosphatase is the direct pharmacological target of the immunosuppressive drugs Cyclosporine A and Tacrolimus (FK506)?",
        "options": [
          "Calcineurin",
          "ZAP-70 kinase",
          "Protein Kinase C theta (PKCθ)",
          "Phospholipase C gamma 1 (PLCγ1)"
        ],
        "answerIndex": 0,
        "explanation": "Cyclosporine (bound to cyclophilin) and Tacrolimus (bound to FKBP12) inhibit Calcineurin phosphatase, preventing it from dephosphorylating transcription factor NFAT. NFAT cannot enter the nucleus, halting IL-2 transcription."
      },
      {
        "question": "Which coinhibitory checkpoint receptor outcompetes CD28 for binding to B7-1 (CD80) and B7-2 (CD86) with ~20-fold higher affinity, shutting down T-cell activation?",
        "options": [
          "CTLA-4 (Cytotoxic T-Lymphocyte-Associated Protein 4)",
          "PD-1 (Programmed Cell Death Protein 1)",
          "LAG-3",
          "TIM-3"
        ],
        "answerIndex": 0,
        "explanation": "CTLA-4 is an inhibitory homolog of CD28 that binds B7-1 and B7-2 with roughly 20- to 100-fold higher avidity than CD28, sterically displacing CD28 and removing B7 molecules from APCs via trans-endocytosis."
      },
      {
        "question": "Which invariant signaling complex physically associates with the TCR αβ heterodimer and supplies the cytoplasmic ITAM motifs needed for signal transduction?",
        "options": [
          "CD3 complex (comprising gamma, delta, epsilon, and zeta chains)",
          "CD4 coreceptor",
          "CD28 receptor",
          "Integrin LFA-1"
        ],
        "answerIndex": 0,
        "explanation": "The TCR α and β chains have short, 3-amino-acid cytoplasmic tails incapable of signaling. Signal transduction is carried out by the invariant CD3 complex (γε, δε, and ζζ dimers), which contains 10 cytoplasmic ITAM motifs."
      },
      {
        "question": "What is the molecular function of the high-affinity Interleukin-2 receptor alpha chain (CD25)?",
        "options": [
          "It combines with beta and gamma chains (CD122/CD132) to form the trimeric high-affinity IL-2 receptor on activated T cells",
          "It degrades extracellular IL-2 to prevent cytokine storm",
          "It transports IL-2 into the mitochondrial matrix",
          "It acts as an ion channel for calcium influx"
        ],
        "answerIndex": 0,
        "explanation": "Naive T cells express only the moderate-affinity dimeric IL-2R (beta and gamma chains). Upon activation, T cells synthesize the alpha chain (CD25), forming the trimeric high-affinity IL-2 receptor (Kd ≈ 10^-11 M) to drive autocrine proliferation."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Detail the supramolecular organization and functional zones of the mature Immunological Synapse (SMAC).",
        "answer": "The Immunological Synapse (Supramolecular Activation Cluster / SMAC) forms at the interface between a T cell and an APC, organized into concentric bullseye zones: (1) Central SMAC (cSMAC): Contains the TCR-CD3 complexes engaged with peptide-MHC, CD4 or CD8 coreceptors, and the CD28-B7 costimulatory pairs, alongside signaling kinases (Lck, ZAP-70, Fyn). The cSMAC is the site of initial signal triggering and subsequent endocytic internalization and degradation of exhausted TCRs; (2) Peripheral SMAC (pSMAC): Surrounds the cSMAC and is enriched in adhesion molecules, principally the integrin LFA-1 (alpha-L/beta-2) bound to ICAM-1 on the APC, coupled to cytoskeletal talin and actin. The pSMAC acts as a physical gasket sealing the central signaling pocket and maintaining close cell-cell adhesion; (3) Distal SMAC (dSMAC): Outermost ring containing bulky, heavily glycosylated transmembrane proteins with large ectodomains (e.g. CD43, CD45 phosphatase). CD45 is sterically excluded from the cSMAC and pushed into the dSMAC, which prevents it from dephosphorylating active-site kinases in the cSMAC, sustaining downstream signaling."
      },
      {
        "question": "Explain the mechanism of action of checkpoint inhibitor immunotherapies targeting CTLA-4 (Ipilimumab) and PD-1/PD-L1 (Nivolumab/Pembrolizumab) in cancer treatment.",
        "answer": "Tumors exploit physiological coinhibitory immune checkpoints to escape cytotoxic T-cell destruction: (1) Anti-CTLA-4 (e.g. Ipilimumab): CTLA-4 functions early during the priming phase inside secondary lymphoid organs, outcompeting CD28 for B7 costimulatory molecules on APCs. Monoclonal antibodies blocking CTLA-4 prevent this competitive inhibition, allowing CD28 to engage B7 and delivering unconstrained Signal 2, thereby lowering the threshold for naive tumor-specific CD8+ and CD4+ T-cell priming and depleting intratumoral regulatory T cells (Tregs); (2) Anti-PD-1 / Anti-PD-L1 (e.g. Nivolumab, Pembrolizumab, Atezolizumab): PD-1 is expressed on chronically stimulated effector T cells in peripheral tissues and tumor microenvironments. When it binds PD-L1 (frequently upregulated on cancer cells), PD-1 recruits the tyrosine phosphatase SHP-2, which dephosphorylates TCR and CD28 proximal signaling mediators (such as ZAP-70 and PI3K), inducing T-cell exhaustion. Anti-PD-1 and anti-PD-L1 antibodies block this inhibitory interaction, reinvigorating exhausted tumor-infiltrating cytotoxic T lymphocytes (TILs) to kill cancer cells."
      }
    ],
    "svg": "<svg viewBox=\"0 0 800 500\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Lymphocyte Activation Two Signal Model\">\n  <rect width=\"100%\" height=\"100%\" fill=\"var(--bg-surface, #ffffff)\" rx=\"12\"/>\n  <text x=\"30\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"800\" fill=\"#0f172a\">IMMUNOLOGICAL SYNAPSE &amp; T-CELL ACTIVATION</text>\n  <text x=\"30\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0d9488\">Three-Signal Paradigm: TCR-MHC (Signal 1), CD28-B7 (Signal 2), &amp; IL-2 (Signal 3)</text>\n\n  <!-- APC Membrane (Top) -->\n  <g transform=\"translate(100, 100)\">\n    <rect width=\"600\" height=\"60\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n    <text x=\"300\" y=\"35\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"900\" fill=\"#b45309\" text-anchor=\"middle\">ANTIGEN PRESENTING CELL (APC / DENDRITIC CELL)</text>\n\n    <!-- Signal 1 on APC: MHC-II + Peptide -->\n    <rect x=\"180\" y=\"50\" width=\"40\" height=\"35\" rx=\"4\" fill=\"#f59e0b\"/>\n    <text x=\"200\" y=\"70\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">MHC-II</text>\n    <circle cx=\"200\" cy=\"90\" r=\"6\" fill=\"#dc2626\"/>\n    <text x=\"200\" y=\"105\" font-family=\"system-ui, sans-serif\" font-size=\"7\" font-weight=\"900\" fill=\"#dc2626\" text-anchor=\"middle\">Peptide</text>\n\n    <!-- Signal 2 on APC: B7 / CD80 -->\n    <rect x=\"380\" y=\"50\" width=\"40\" height=\"35\" rx=\"4\" fill=\"#f59e0b\"/>\n    <text x=\"400\" y=\"70\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">B7 / CD80</text>\n  </g>\n\n  <!-- Center Synapse Gap (100 to 220) with interaction markers -->\n  <!-- Signal 1 Label -->\n  <rect x=\"250\" y=\"210\" width=\"80\" height=\"24\" rx=\"4\" fill=\"#fee2e2\" stroke=\"#ef4444\"/>\n  <text x=\"290\" y=\"226\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"900\" fill=\"#b91c1c\" text-anchor=\"middle\">SIGNAL 1</text>\n  <text x=\"290\" y=\"248\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"700\" fill=\"#dc2626\" text-anchor=\"middle\">Specificity</text>\n\n  <!-- Signal 2 Label -->\n  <rect x=\"460\" y=\"210\" width=\"80\" height=\"24\" rx=\"4\" fill=\"#ecfdf5\" stroke=\"#10b981\"/>\n  <text x=\"500\" y=\"226\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"900\" fill=\"#047857\" text-anchor=\"middle\">SIGNAL 2</text>\n  <text x=\"500\" y=\"248\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"700\" fill=\"#059669\" text-anchor=\"middle\">Costimulation</text>\n\n  <!-- T-Cell Membrane (Bottom) -->\n  <g transform=\"translate(100, 270)\">\n    <!-- Signal 1 on T-Cell: TCR + CD4 -->\n    <rect x=\"180\" y=\"-25\" width=\"40\" height=\"35\" rx=\"4\" fill=\"#3b82f6\"/>\n    <text x=\"200\" y=\"-5\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">TCR</text>\n\n    <!-- Signal 2 on T-Cell: CD28 -->\n    <rect x=\"380\" y=\"-25\" width=\"40\" height=\"35\" rx=\"4\" fill=\"#10b981\"/>\n    <text x=\"400\" y=\"-5\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">CD28</text>\n\n    <!-- T-Cell Body -->\n    <rect width=\"600\" height=\"150\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"2\"/>\n    <text x=\"300\" y=\"35\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"900\" fill=\"#1d4ed8\" text-anchor=\"middle\">NAIVE CD4+ HELPER T LYMPHOCYTE</text>\n\n    <!-- Intracellular Cascades -->\n    <text x=\"200\" y=\"70\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#1e40af\">CD3 complex → ZAP-70 → NFAT</text>\n    <text x=\"380\" y=\"70\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#047857\">PI3K / Akt pathway → Survival</text>\n\n    <!-- Signal 3 Cytokine Box inside T cell -->\n    <rect x=\"180\" y=\"95\" width=\"240\" height=\"38\" rx=\"6\" fill=\"#fdf2f8\" stroke=\"#ec4899\"/>\n    <text x=\"300\" y=\"112\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"900\" fill=\"#be185d\" text-anchor=\"middle\">SIGNAL 3: IL-2 &amp; IL-2R AUTOCRINE LOOP</text>\n    <text x=\"300\" y=\"125\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"600\" fill=\"#9d174d\" text-anchor=\"middle\">Powers clonal expansion &amp; helper differentiation</text>\n  </g>\n</svg>"
  },
  {
    "id": "innate-vs-adaptive-immunity",
    "title": "Innate versus adaptive immunity",
    "category": "Cell Biology and Immunology",
    "categoryIcon": "🛡️",
    "keywords": [
      "innate immunity",
      "adaptive immunity",
      "PAMPs",
      "PRRs",
      "Toll-like receptors",
      "phagocytosis",
      "complement",
      "V(D)J recombination",
      "immunological memory"
    ],
    "overview": "The vertebrate immune system comprises two integrated, complementary defensive arms: Innate Immunity and Adaptive Immunity. Innate immunity is phylogenetically ancient, immediate (acting within minutes to hours), non-specific or broadly patterned, lacks somatic gene rearrangement, and exhibits no classical immunological memory. It relies on germline-encoded Pattern Recognition Receptors (PRRs, such as Toll-like receptors) that recognize invariant Pathogen-Associated Molecular Patterns (PAMPs). Adaptive immunity evolved in jawed vertebrates, is delayed upon primary challenge (taking 4–7 days), exhibits exquisite antigenic specificity, generates vast receptor diversity (>10^11 variants) via somatic V(D)J gene rearrangement, and establishes lifelong immunological memory.",
    "components": [
      {
        "name": "Pathogen-Associated Molecular Patterns (PAMPs)",
        "function": "Evolutionarily conserved microbial structures essential for pathogen survival (e.g., LPS, peptidoglycan, flagellin, unmethylated CpG DNA, viral dsRNA)."
      },
      {
        "name": "Pattern Recognition Receptors (PRRs / TLRs)",
        "function": "Germline-encoded sensors (TLRs, NLRs, RLRs, CLRs) on innate cells that detect PAMPs and damage-associated molecular patterns (DAMPs) to trigger inflammation."
      },
      {
        "name": "Innate Phagocytes & Effectors",
        "function": "Neutrophils (rapid bactericidal granulocytes), Macrophages (tissue phagocytes), and Natural Killer (NK) cells (kill targets with down-regulated MHC Class I via missing-self recognition)."
      },
      {
        "name": "Complement Cascade (Classical, Lectin, Alternative)",
        "function": "Serum zymogen cascade resulting in opsonization (C3b), leukocyte chemotaxis (C3a, C5a anaphylatoxins), and target lysis via the Membrane Attack Complex (MAC, C5b-9)."
      },
      {
        "name": "Dendritic Cells (The Bridge)",
        "function": "Professional APCs that capture antigens in peripheral tissues, mature via PRR signaling, and migrate to lymph nodes to present peptides to naive T cells, bridging innate to adaptive."
      },
      {
        "name": "Adaptive Lymphocytes (B & T Cells)",
        "function": "B cells (mediating humoral antibody responses) and T cells (CD4+ helper and CD8+ cytotoxic effectors) possessing clonally distributed antigen receptors."
      },
      {
        "name": "RAG1 / RAG2 Recombinase",
        "function": "Lymphoid-specific endonucleases catalyzing V(D)J somatic gene rearrangement, creating diverse B-cell and T-cell receptor repertoires."
      }
    ],
    "mechanism": [
      "Innate Immediate Barrier Defense (0–4 Hours): Anatomical barriers (skin, mucosal ciliary escalators) and antimicrobial secretions (lysozyme, defensins) block microbial entry.",
      "Innate Induced Response (4–96 Hours): Pathogens breaching barriers encounter tissue macrophages. PRRs (e.g., TLR4 detecting LPS) trigger NF-κB activation, secreting inflammatory cytokines (TNF-α, IL-1β, IL-6, CXCL8). Neutrophils extravasate, complement activates (generating C3b opsonins), and NK cells destroy infected cells.",
      "Antigen Processing & Migration: Tissue dendritic cells phagocytose pathogens, process proteins into peptides, upregulate CCR7 chemokine receptors and costimulatory molecules (CD80/CD86), and migrate via lymphatics to draining lymph nodes.",
      "Adaptive Clonal Selection (Days 4–7): Dendritic cells present peptide-MHC complexes to naive T cells. Rare antigen-specific T- and B-cell clones undergo activation, proliferation (clonal expansion), and differentiation into effector T cells and plasma cells.",
      "Effector Phase & Memory Pool Formation (Day 7 Onward): Antibodies and cytotoxic T lymphocytes clear the infection. Most effector cells undergo apoptosis (contraction phase), leaving a persistent pool of memory B and T cells that mount an immediate, high-affinity secondary response upon re-exposure."
    ],
    "keyFacts": [
      "Nobel Prize in Physiology or Medicine 2011: Jules Hoffmann and Bruce Beutler (discovery of Toll and Toll-like receptors) and Ralph Steinman (discovery of Dendritic cells as the bridge to adaptive immunity).",
      "Receptor Diversity Generation: Innate PRRs are germline-encoded (~hundreds of types); adaptive BCR and TCR repertoires are generated somatically via V(D)J combinatorial recombination (>10^11 possible specificities).",
      "The \"Missing-Self\" Hypothesis: NK cells express inhibitory receptors (KIRs) that bind self-MHC Class I; when viral infection or malignancy down-regulates MHC Class I, inhibitory signaling ceases, and activating receptors trigger perforin/granzyme release.",
      "Primary versus Secondary Antibody Dynamics: Primary response: lag phase of 5–7 days, dominated by low-affinity IgM; Secondary response: rapid lag phase (1–2 days), dominated by high-affinity IgG/IgA with titers 100- to 1,000-fold higher.",
      "Trained Innate Immunity: While innate immunity lacks gene-rearrangement memory, epigenetic reprogramming (histone methylation/acetylation) in monocytes/macrophages can provide heightened broad responsiveness upon secondary challenge."
    ],
    "commonMistakes": [
      "Believing innate immunity has zero receptors; innate cells express hundreds of diverse germline-encoded PRRs (TLRs, NOD-like receptors, RIG-I-like receptors).",
      "Assuming NK cells belong to adaptive immunity; Natural Killer cells are INNATE lymphoid cells (ILCs) lacking clonally rearranged TCRs.",
      "Thinking adaptive immunity acts instantaneously upon first infection; the primary adaptive response takes 4–7 days to undergo clonal expansion and differentiation.",
      "Viewing innate and adaptive immunity as separate, isolated systems; dendritic cells, complement opsonization, and cytokine networks intimately couple both arms."
    ],
    "mcqs": [
      {
        "question": "Which of the following characteristics is an exclusive property of ADAPTIVE immunity and NOT shared by innate immunity?",
        "options": [
          "Somatic gene rearrangement of antigen receptor loci (V(D)J recombination) generating vast diversity",
          "Production of antimicrobial peptides and defensins",
          "Phagocytosis of opsonized bacterial pathogens",
          "Recognition of microbial components via germline-encoded receptors"
        ],
        "answerIndex": 0,
        "explanation": "Adaptive immunity is uniquely defined by somatic V(D)J gene rearrangement mediated by RAG1/2 recombinases in B and T lymphocytes, creating an individualized, clonally distributed receptor repertoire exceeding 10^11 specificities."
      },
      {
        "question": "What is the primary Pathogen-Associated Molecular Pattern (PAMP) recognized by Toll-Like Receptor 4 (TLR4) in association with MD-2 and CD14?",
        "options": [
          "Lipopolysaccharide (LPS / Endotoxin) from Gram-negative bacterial outer membranes",
          "Double-stranded RNA (dsRNA) from replicating viruses",
          "Bacterial flagellin monomers",
          "Unmethylated CpG dinucleotide DNA motifs"
        ],
        "answerIndex": 0,
        "explanation": "TLR4 complexed with MD-2 and coreceptor CD14 specifically recognizes the Lipid A moiety of Lipopolysaccharide (LPS), the major structural endotoxin of Gram-negative bacterial outer membranes."
      },
      {
        "question": "According to the \"Missing-Self\" hypothesis, what molecular alteration triggers Natural Killer (NK) cells to kill a target cell?",
        "options": [
          "Down-regulation or absence of cell-surface MHC Class I molecules on the target cell",
          "Overexpression of MHC Class II molecules on the target cell",
          "Secretion of Interleukin-10 by the target cell",
          "Binding of unmethylated CpG DNA to cell-surface receptors"
        ],
        "answerIndex": 0,
        "explanation": "Healthy cells express self-MHC Class I molecules that engage inhibitory killer cell immunoglobulin-like receptors (KIRs) on NK cells. When viruses or tumors down-regulate MHC Class I to evade cytotoxic T cells, this inhibitory signal is lost, activating NK cell lysis."
      },
      {
        "question": "Which cell type functions as the primary cellular bridge transferring processed antigen from peripheral innate barriers to initiate adaptive T-cell responses in lymph nodes?",
        "options": [
          "Dendritic Cells",
          "Neutrophils",
          "Basophils",
          "Erythrocytes"
        ],
        "answerIndex": 0,
        "explanation": "Dendritic cells capture antigens in peripheral tissues, mature via PRR stimulation, upregulate CCR7, and migrate to draining lymph nodes where they present peptide-MHC complexes to naive T cells, bridging innate to adaptive immunity."
      },
      {
        "question": "In a secondary adaptive immune response compared to a primary response, what antibody dynamics are observed?",
        "options": [
          "Shorter lag phase (1–2 days), significantly higher antibody titers, and predominance of high-affinity IgG antibodies",
          "Longer lag phase (>14 days) and exclusive production of IgM",
          "Lower overall antibody affinity and rapid complement clearance",
          "Decreased plasma cell survival and absence of somatic mutations"
        ],
        "answerIndex": 0,
        "explanation": "Due to expanded pools of antigen-specific memory B and T cells that have already undergone class switching and affinity maturation, secondary responses display a much shorter lag phase and produce high titers of high-affinity IgG/IgA."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Explain the activation cascade and terminal cytolytic assembly of the Complement System via the Alternative, Lectin, and Classical pathways.",
        "answer": "The complement cascade is a biochemical network of >30 plasma zymogens converging on a common lytic endpoint: (1) Pathway Initiation: Classical pathway is initiated by C1q binding to antigen-bound IgM or IgG immune complexes; Lectin pathway is initiated by Mannose-Binding Lectin (MBL) or ficolins binding microbial surface carbohydrates; Alternative pathway is initiated spontaneously via continuous low-level tick-over hydrolysis of C3 into C3(H2O), binding Factor B on foreign surfaces; (2) C3 Convertase Assembly: Classical and lectin pathways form the C4b2a convertase; the alternative pathway forms the C3bBb convertase. Both cleave abundant C3 into C3a (anaphylatoxin) and C3b (potent opsonin); (3) C5 Convertase Assembly: Binding of additional C3b generates C5 convertases (C4b2a3b and C3bBbC3b), which cleave C5 into C5a (potent chemotactic factor) and C5b; (4) Membrane Attack Complex (MAC): C5b sequentially recruits C6, C7 (which inserts into the lipid bilayer), and C8. This complex polymerizes 10 to 16 molecules of C9 into a 10 nm hydrophilic transmembrane pore (C5b-9 MAC), disrupting the osmotic barrier and lysing target bacteria."
      },
      {
        "question": "Explain how Toll-Like Receptors (TLRs) signal through the MyD88-dependent versus TRIF-dependent pathways to induce pro-inflammatory cytokines versus Type I interferons.",
        "answer": "TLRs contain leucine-rich repeat (LRR) ectodomains and an intracellular Toll/IL-1 Receptor (TIR) signaling domain: (1) MyD88-Dependent Pathway: Utilized by all TLRs except TLR3. Ligand engagement recruits the adaptor MyD88 via TIR-TIR interactions, which recruits IRAK4 and IRAK1/2 kinases to assemble the \"myddosome\" complex. IRAKs activate the E3 ubiquitin ligase TRAF6, which recruits and activates the TAK1 kinase complex. TAK1 phosphorylates the IKK complex (IKKα/IKKβ/NEMO), leading to phosphorylation and proteasomal degradation of IκB. This liberates NF-κB (p50/p65) to translocate into the nucleus and transcribe pro-inflammatory cytokines (TNF-α, IL-1β, IL-6). Simultaneously, TAK1 activates the MAPK cascade (p38 and JNK) to activate AP-1; (2) TRIF-Dependent (MyD88-Independent) Pathway: Utilized exclusively by TLR3 (sensing dsRNA in endosomes) and TLR4 (after endocytic internalization). Engagement recruits the adaptor TRIF (TIR-domain-containing adapter-inducing interferon-beta). TRIF recruits TRAF3, which activates the non-canonical IKK-related kinases TBK1 and IKKε. These phosphorylate transcription factor IRF3 (and IRF7). Phosphorylated IRF3 dimerizes and enters the nucleus to drive the transcription of Type I Interferons (IFN-α and IFN-β), establishing a potent antiviral state in host cells."
      }
    ],
    "svg": "<svg viewBox=\"0 0 800 500\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Innate vs Adaptive Immunity\">\n  <rect width=\"100%\" height=\"100%\" fill=\"var(--bg-surface, #ffffff)\" rx=\"12\"/>\n  <text x=\"30\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"800\" fill=\"#0f172a\">INNATE VS ADAPTIVE IMMUNE RESPONSES</text>\n  <text x=\"30\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0d9488\">0–12 Hour Rapid Defenses vs 1–7+ Day Specific Clonal Expansion &amp; Memory</text>\n\n  <!-- Left: Innate Immunity (0-12 hr) -->\n  <g transform=\"translate(40, 90)\">\n    <rect width=\"330\" height=\"375\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#f97316\" stroke-width=\"2\"/>\n    <rect x=\"0\" y=\"0\" width=\"330\" height=\"32\" rx=\"8\" fill=\"#ea580c\"/>\n    <text x=\"165\" y=\"21\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">INNATE IMMUNITY (0–12 HOURS)</text>\n\n    <!-- Barrier -->\n    <rect x=\"25\" y=\"45\" width=\"280\" height=\"36\" rx=\"6\" fill=\"#ffffff\" stroke=\"#fed7aa\"/>\n    <text x=\"35\" y=\"62\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#9a3412\">1. Epithelial Barriers:</text>\n    <text x=\"35\" y=\"74\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"500\" fill=\"#7c2d12\">Skin, mucous membranes, lysozyme</text>\n\n    <!-- Phagocytes -->\n    <rect x=\"25\" y=\"95\" width=\"280\" height=\"48\" rx=\"6\" fill=\"#ffffff\" stroke=\"#fed7aa\"/>\n    <text x=\"35\" y=\"114\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#9a3412\">2. Phagocytic Leukocytes:</text>\n    <text x=\"35\" y=\"128\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"500\" fill=\"#7c2d12\">Neutrophils (rapid) &amp; Macrophages (PRRs/TLRs)</text>\n\n    <!-- NK cells -->\n    <rect x=\"25\" y=\"155\" width=\"280\" height=\"48\" rx=\"6\" fill=\"#ffffff\" stroke=\"#fed7aa\"/>\n    <text x=\"35\" y=\"174\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#9a3412\">3. Natural Killer (NK) Cells:</text>\n    <text x=\"35\" y=\"188\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"500\" fill=\"#7c2d12\">Perforin/Granzyme lysis of MHC-I low cells</text>\n\n    <!-- Complement -->\n    <rect x=\"25\" y=\"215\" width=\"280\" height=\"48\" rx=\"6\" fill=\"#ffffff\" stroke=\"#fed7aa\"/>\n    <text x=\"35\" y=\"234\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#9a3412\">4. Complement Cascade:</text>\n    <text x=\"35\" y=\"248\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"500\" fill=\"#7c2d12\">Opsonization (C3b) &amp; MAC lysis (C5b-C9)</text>\n\n    <text x=\"165\" y=\"300\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#ea580c\" text-anchor=\"middle\">• Immediate &amp; Non-specific</text>\n    <text x=\"165\" y=\"320\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#ea580c\" text-anchor=\"middle\">• No Immunological Memory</text>\n  </g>\n\n  <!-- Dendritic Bridge in Center -->\n  <g transform=\"translate(365, 230)\">\n    <circle cx=\"35\" cy=\"35\" r=\"28\" fill=\"#e0e7ff\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n    <text x=\"35\" y=\"33\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"900\" fill=\"#3730a3\" text-anchor=\"middle\">DENDRITIC</text>\n    <text x=\"35\" y=\"44\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"700\" fill=\"#3730a3\" text-anchor=\"middle\">CELL</text>\n    <path d=\"M 0,35 L -35,35\" stroke=\"#f97316\" stroke-width=\"2\"/>\n    <path d=\"M 70,35 L 105,35\" stroke=\"#3b82f6\" stroke-width=\"2\" marker-end=\"url(#rfArrow)\"/>\n    <text x=\"35\" y=\"75\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#4338ca\" text-anchor=\"middle\">Antigen Bridge</text>\n  </g>\n\n  <!-- Right: Adaptive Immunity (1-7+ days) -->\n  <g transform=\"translate(430, 90)\">\n    <rect width=\"330\" height=\"375\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"2\"/>\n    <rect x=\"0\" y=\"0\" width=\"330\" height=\"32\" rx=\"8\" fill=\"#2563eb\"/>\n    <text x=\"165\" y=\"21\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">ADAPTIVE IMMUNITY (1–7+ DAYS)</text>\n\n    <!-- B cells -->\n    <rect x=\"25\" y=\"45\" width=\"280\" height=\"65\" rx=\"6\" fill=\"#ffffff\" stroke=\"#bfdbfe\"/>\n    <text x=\"35\" y=\"64\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#1e40af\">1. B Lymphocytes (Humoral):</text>\n    <text x=\"35\" y=\"80\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"500\" fill=\"#1e3a8a\">Differentiate into Plasma cells</text>\n    <text x=\"35\" y=\"95\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#2563eb\">Secretes Antibodies (IgM, IgG, IgA, IgE)</text>\n\n    <!-- T cells -->\n    <rect x=\"25\" y=\"125\" width=\"280\" height=\"85\" rx=\"6\" fill=\"#ffffff\" stroke=\"#bfdbfe\"/>\n    <text x=\"35\" y=\"144\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#1e40af\">2. T Lymphocytes (Cell-Mediated):</text>\n    <text x=\"35\" y=\"160\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#2563eb\">• CD4+ Helper T Cells (Th1/Th2/Th17)</text>\n    <text x=\"35\" y=\"176\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"500\" fill=\"#1e3a8a\">Secretes activating cytokines</text>\n    <text x=\"35\" y=\"194\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#dc2626\">• CD8+ Cytotoxic T Cells (CTL)</text>\n    <text x=\"35\" y=\"206\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"500\" fill=\"#1e3a8a\">Kills virus-infected &amp; tumor cells</text>\n\n    <!-- Memory -->\n    <rect x=\"25\" y=\"225\" width=\"280\" height=\"48\" rx=\"6\" fill=\"#ffffff\" stroke=\"#bfdbfe\"/>\n    <text x=\"35\" y=\"244\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#1e40af\">3. Immunological Memory:</text>\n    <text x=\"35\" y=\"258\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"500\" fill=\"#1e3a8a\">Memory B and T cells mediate recall</text>\n\n    <text x=\"165\" y=\"300\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#2563eb\" text-anchor=\"middle\">• Highly Specific Clonal Selection</text>\n    <text x=\"165\" y=\"320\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#2563eb\" text-anchor=\"middle\">• Lifelong Protective Memory</text>\n  </g>\n</svg>"
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CELL_BIOLOGY_IMMUNOLOGY_DIAGRAMS;
}
if (typeof window !== 'undefined') {
  window.BIOBUDDY_DIAGRAMS_CELL_IMMUNO = CELL_BIOLOGY_IMMUNOLOGY_DIAGRAMS;
}
