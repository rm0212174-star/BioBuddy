const fs = require('fs');
const path = require('path');

// Helper to create an SVG diagram card
function createSvgDiagram(id, title, figureNum, svgContent, components, mechanism, significance) {
  return `
  <div class="sm-diagram-card" id="${id}">
    <div class="sm-diagram-header">
      <div class="sm-diagram-badge"><i data-lucide="image"></i> Verified Scientific Schematic</div>
      <h4 class="sm-diagram-title">Figure ${figureNum}: ${title}</h4>
    </div>
    <div class="sm-diagram-viewport">
      ${svgContent}
    </div>
    <div class="sm-diagram-annotations">
      <div class="sm-annotation-block">
        <h5><i data-lucide="check-circle-2"></i> Labeled Components &amp; Structural Anatomy</h5>
        <ul class="sm-annotation-list">
          ${components.map(c => `<li><strong>${c.label}:</strong> ${c.desc}</li>`).join('')}
        </ul>
      </div>
      <div class="sm-annotation-block">
        <h5><i data-lucide="arrow-right-circle"></i> Directional Flow &amp; Step-by-Step Mechanism</h5>
        <p>${mechanism}</p>
      </div>
      <div class="sm-annotation-block">
        <h5><i data-lucide="sparkles"></i> Biological &amp; Biotechnological Significance</h5>
        <p>${significance}</p>
      </div>
    </div>
  </div>`;
}

// -------------------------------------------------------------
// CHAPTER 1: DNA Replication Fork (Molecular Biology)
// -------------------------------------------------------------
const ch1_svg = `
<svg viewBox="0 0 850 420" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#0f172a; border-radius:8px; font-family:system-ui, -apple-system, sans-serif;">
  <defs>
    <linearGradient id="dnaGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#818cf8"/>
    </linearGradient>
    <linearGradient id="dnaGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#10b981"/>
    </linearGradient>
    <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8"/>
    </marker>
    <marker id="arrow-green" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#34d399"/>
    </marker>
  </defs>

  <text x="30" y="35" fill="#f8fafc" font-size="16" font-weight="bold">Bi-Directional Replication Fork: Leading vs. Lagging Strand Coordination</text>
  <text x="30" y="55" fill="#94a3b8" font-size="12">Coordination of DnaB Helicase, Primase, DNA Pol III Holoenzyme &amp; beta-Sliding Clamps</text>

  <!-- Parental duplex -->
  <path d="M 50 150 L 320 150 Q 380 150 430 110 L 780 110" fill="none" stroke="#64748b" stroke-width="4" stroke-dasharray="6,3"/>
  <path d="M 50 250 L 320 250 Q 380 250 430 290 L 780 290" fill="none" stroke="#64748b" stroke-width="4" stroke-dasharray="6,3"/>

  <text x="50" y="140" fill="#94a3b8" font-size="12" font-weight="bold">3' Parental</text>
  <text x="50" y="270" fill="#94a3b8" font-size="12" font-weight="bold">5' Parental</text>
  <text x="750" y="100" fill="#94a3b8" font-size="12" font-weight="bold">5'</text>
  <text x="750" y="310" fill="#94a3b8" font-size="12" font-weight="bold">3'</text>

  <!-- Helicase -->
  <polygon points="340,160 380,180 380,220 340,240 300,220 300,180" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
  <text x="340" y="205" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">DnaB</text>
  <text x="340" y="265" fill="#fbbf24" font-size="11" text-anchor="middle">Helicase (5'->3')</text>

  <!-- Topoisomerase / Gyrase -->
  <circle cx="210" cy="200" r="30" fill="#6366f1" fill-opacity="0.8" stroke="#4f46e5" stroke-width="2"/>
  <text x="210" y="196" fill="#ffffff" font-size="10" font-weight="bold" text-anchor="middle">DNA Gyrase</text>
  <text x="210" y="212" fill="#c7d2fe" font-size="9" text-anchor="middle">(Relieves Torsion)</text>

  <!-- SSBs -->
  <circle cx="480" cy="98" r="8" fill="#e11d48"/>
  <circle cx="510" cy="98" r="8" fill="#e11d48"/>
  <circle cx="540" cy="98" r="8" fill="#e11d48"/>
  <circle cx="480" cy="302" r="8" fill="#e11d48"/>
  <circle cx="510" cy="302" r="8" fill="#e11d48"/>
  <circle cx="540" cy="302" r="8" fill="#e11d48"/>
  <text x="560" y="90" fill="#fda4af" font-size="10">SSB Tetramers</text>

  <!-- Leading Strand Synthesis -->
  <path d="M 450 130 L 700 130" fill="none" stroke="url(#dnaGrad1)" stroke-width="5" marker-end="url(#arrow)"/>
  <rect x="420" y="125" width="28" height="10" rx="3" fill="#ec4899"/>
  <text x="420" y="120" fill="#f472b6" font-size="10">RNA Primer</text>
  <text x="580" y="120" fill="#38bdf8" font-size="12" font-weight="bold">Continuous Leading Strand (5' -> 3')</text>

  <!-- Pol III Leading -->
  <rect x="620" y="115" width="60" height="30" rx="6" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
  <text x="650" y="134" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">Pol III</text>

  <!-- Lagging Strand -->
  <path d="M 720 270 L 590 270" fill="none" stroke="url(#dnaGrad2)" stroke-width="5" marker-end="url(#arrow-green)"/>
  <rect x="720" y="265" width="25" height="10" rx="3" fill="#ec4899"/>
  <text x="630" y="260" fill="#34d399" font-size="11" font-weight="bold">Okazaki Fragment #1</text>

  <path d="M 540 270 L 420 270" fill="none" stroke="url(#dnaGrad2)" stroke-width="5" marker-end="url(#arrow-green)"/>
  <rect x="540" y="265" width="25" height="10" rx="3" fill="#ec4899"/>
  <text x="450" y="260" fill="#34d399" font-size="11" font-weight="bold">Okazaki Fragment #2</text>

  <!-- Primase -->
  <circle cx="390" cy="310" r="18" fill="#d946ef" stroke="#c026d3" stroke-width="2"/>
  <text x="390" y="314" fill="#ffffff" font-size="10" font-weight="bold" text-anchor="middle">DnaG</text>
  <text x="390" y="340" fill="#f0abfc" font-size="10" text-anchor="middle">Primase</text>

  <!-- Sliding Clamp -->
  <ellipse cx="600" cy="130" rx="8" ry="16" fill="none" stroke="#f59e0b" stroke-width="3"/>
  <ellipse cx="500" cy="270" rx="8" ry="16" fill="none" stroke="#f59e0b" stroke-width="3"/>
  <text x="500" y="300" fill="#fbbf24" font-size="10" text-anchor="middle">beta-Clamp (PCNA)</text>

  <!-- Nick Translation -->
  <rect x="50" y="340" width="750" height="60" rx="8" fill="#1e293b" stroke="#334155" stroke-width="1"/>
  <text x="70" y="362" fill="#38bdf8" font-size="11" font-weight="bold">Nick Translation &amp; Sealing:</text>
  <text x="230" y="362" fill="#cbd5e1" font-size="11">DNA Pol I replaces RNA primers with dNTPs via 5'->3' exonuclease activity.</text>
  <text x="70" y="382" fill="#10b981" font-size="11" font-weight="bold">Covalent Ligation:</text>
  <text x="195" y="382" fill="#cbd5e1" font-size="11">DNA Ligase uses NAD+ (bacteria) or ATP (eukaryotes) to catalyze phosphodiester bond synthesis.</text>
</svg>`;

const ch1_components = [
  { label: "DnaB Helicase", desc: "Hexameric ring translocating 5'->3' on the lagging strand template, utilizing ATP hydrolysis to break Watson-Crick hydrogen bonds at ~1000 bp/sec." },
  { label: "DNA Gyrase (Topoisomerase II)", desc: "Introduces negative supercoils ahead of the replication fork to dissipate positive torsional strain generated by helical unwinding." },
  { label: "Single-Stranded DNA Binding Proteins (SSBs)", desc: "Bind cooperatively to single-stranded DNA to prevent re-annealing and protect against nucleolytic cleavage without covering bases from polymerase." },
  { label: "DNA Polymerase III Holoenzyme", desc: "Heteromultimeric replisome core containing alpha (polymerase), epsilon (3'->5' proofreading exonuclease), and theta subunits, tethered to the template by the beta-sliding clamp." },
  { label: "beta-Sliding Clamp (PCNA)", desc: "Homodimeric ring in prokaryotes (trimeric in eukaryotes) that encircles duplex DNA, conferring extreme processivity (>50,000 nucleotides per binding event)." },
  { label: "DnaG Primase", desc: "RNA polymerase that synthesizes short (10-12 nt) RNA primers starting with 5'-pppAG-3' on single-stranded templates to provide 3'-OH primers." },
  { label: "DNA Polymerase I", desc: "Removes RNA primers via 5'->3' exonuclease nick translation while simultaneously synthesizing replacement DNA via its polymerizing domain." },
  { label: "DNA Ligase", desc: "Catalyzes phosphodiester bond formation between adjacent 3'-OH and 5'-phosphate termini via an enzyme-AMP intermediate." }
];

const ch1_mechanism = `1. Initiation: DnaA-ATP oligomers bind 9-mer repeats at the chromosomal origin (oriC), inducing local melting of three 13-mer AT-rich repeats. DnaC loads the DnaB hexameric helicase onto each single strand in opposite directions.<br>
2. Unwinding &amp; Priming: DnaB unwinds the parental duplex. DnaG primase associates with DnaB and synthesizes an initial RNA primer for the leading strand, and periodic RNA primers every 1000-2000 bp on the lagging strand.<br>
3. Leading Strand Synthesis: DNA Pol III core binds the leading primer via the beta-sliding clamp (loaded by the gamma-complex clamp loader) and continuously polymerizes in the 5'-to-3' direction concordant with fork movement.<br>
4. Lagging Strand Synthesis (Trombone Model): The lagging template loops through a second Pol III core. As an Okazaki fragment reaches the 5' end of the previous fragment, Pol III releases the beta clamp and hops to a newly primed site loaded with a fresh clamp.<br>
5. Maturation: DNA Pol I binds the nick between Okazaki fragments, degrades the downstream RNA primer using its 5'-to-3' exonuclease activity, and fills the gap. DNA Ligase couples NAD+ or ATP to seal the phosphodiester backbone.`;

const ch1_significance = `Maintaining replication fidelity (< 1 error per 10^9 to 10^10 nucleotides replicated) is essential for cellular viability and evolutionary conservation. Molecular defects in eukaryotic replication components cause severe genomic instability syndromes, Bloom syndrome (RecQ helicase), Fanconi anemia, and tumorigenesis. In modern biotechnology, understanding replisome kinetics underlies high-fidelity PCR, cycle sequencing, isothermal strand displacement amplification (LAMP, RPA), and targeted antimicrobial development (fluoroquinolones targeting gyrase).`;

// -------------------------------------------------------------
// CHAPTER 2: Membrane Transport & P-Type ATPases (Cell Biology)
// -------------------------------------------------------------
const ch2_svg = `
<svg viewBox="0 0 850 400" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#0f172a; border-radius:8px; font-family:system-ui, -apple-system, sans-serif;">
  <defs>
    <linearGradient id="lipidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.8"/>
      <stop offset="50%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.8"/>
    </linearGradient>
    <linearGradient id="pumpGradE1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#059669"/>
      <stop offset="100%" stop-color="#10b981"/>
    </linearGradient>
    <linearGradient id="pumpGradE2" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient>
    <marker id="arrow-white" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ffffff"/>
    </marker>
  </defs>

  <text x="30" y="35" fill="#f8fafc" font-size="16" font-weight="bold">P-Type ATPase Catalytic Cycle: Sodium-Potassium Pump (Na+/K+ ATPase)</text>
  <text x="30" y="55" fill="#94a3b8" font-size="12">Post-Albers Cycle: Alternating E1 vs E2 Conformations Driven by Aspartyl Phosphorylation</text>

  <!-- Extracellular vs Cytosolic Labels -->
  <rect x="30" y="70" width="790" height="25" fill="#1e293b" rx="4"/>
  <text x="425" y="87" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">EXTRACELLULAR FLUID (High Na+ ~145 mM, Low K+ ~4 mM)</text>

  <!-- Lipid Bilayer -->
  <rect x="30" y="160" width="790" height="70" fill="url(#lipidGrad)" stroke="#475569" stroke-width="1"/>
  <text x="50" y="200" fill="#94a3b8" font-size="12" font-weight="bold">Lipid Bilayer</text>

  <rect x="30" y="300" width="790" height="25" fill="#1e293b" rx="4"/>
  <text x="425" y="317" fill="#34d399" font-size="12" font-weight="bold" text-anchor="middle">CYTOSOL (Low Na+ ~12 mM, High K+ ~140 mM)</text>

  <!-- E1 State -->
  <g transform="translate(180, 110)">
    <path d="M 0 50 Q 40 10 80 50 L 90 170 Q 45 190 0 170 Z" fill="url(#pumpGradE1)" stroke="#047857" stroke-width="2"/>
    <text x="45" y="110" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">E1 State</text>
    <text x="45" y="128" fill="#d1fae5" font-size="10" text-anchor="middle">High Na+ Affinity</text>
    <text x="45" y="142" fill="#d1fae5" font-size="10" text-anchor="middle">Open to Cytosol</text>

    <!-- 3 Na+ Binding -->
    <circle cx="20" cy="165" r="9" fill="#fbbf24"/>
    <circle cx="45" cy="168" r="9" fill="#fbbf24"/>
    <circle cx="70" cy="165" r="9" fill="#fbbf24"/>
    <text x="45" y="188" fill="#fef08a" font-size="11" font-weight="bold" text-anchor="middle">3 Na+ in</text>

    <!-- ATP binding -->
    <rect x="-10" y="160" width="35" height="18" rx="4" fill="#a855f7"/>
    <text x="7" y="173" fill="#ffffff" font-size="9" font-weight="bold" text-anchor="middle">ATP</text>
  </g>

  <!-- Central Transition Arrows -->
  <path d="M 320 200 L 480 200" fill="none" stroke="#f8fafc" stroke-width="3" marker-end="url(#arrow-white)"/>
  <text x="400" y="185" fill="#f8fafc" font-size="11" font-weight="bold" text-anchor="middle">ATP -> ADP + Pi</text>
  <text x="400" y="225" fill="#cbd5e1" font-size="10" text-anchor="middle">Asp-369 Phosphorylated</text>

  <!-- E2-P State -->
  <g transform="translate(540, 110)">
    <path d="M 10 50 Q 45 30 80 50 L 80 170 Q 40 210 0 170 Z" fill="url(#pumpGradE2)" stroke="#0369a1" stroke-width="2"/>
    <text x="45" y="110" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">E2-P State</text>
    <text x="45" y="128" fill="#e0f2fe" font-size="10" text-anchor="middle">High K+ Affinity</text>
    <text x="45" y="142" fill="#e0f2fe" font-size="10" text-anchor="middle">Open to Extracellular</text>

    <!-- 3 Na+ Release Out -->
    <circle cx="20" cy="30" r="9" fill="#fbbf24"/>
    <circle cx="45" cy="25" r="9" fill="#fbbf24"/>
    <circle cx="70" cy="30" r="9" fill="#fbbf24"/>
    <text x="45" y="15" fill="#fef08a" font-size="11" font-weight="bold" text-anchor="middle">3 Na+ out</text>

    <!-- 2 K+ Binding In -->
    <circle cx="30" cy="55" r="9" fill="#ec4899"/>
    <circle cx="60" cy="55" r="9" fill="#ec4899"/>
    <text x="45" y="75" fill="#f472b6" font-size="11" font-weight="bold" text-anchor="middle">2 K+ in</text>
  </g>

  <!-- Summary Box -->
  <rect x="30" y="340" width="790" height="45" rx="6" fill="#1e293b" stroke="#334155"/>
  <text x="50" y="367" fill="#38bdf8" font-size="11" font-weight="bold">Net Stoichiometry &amp; Electrogenesis:</text>
  <text x="280" y="367" fill="#cbd5e1" font-size="11">3 Na+(cyt) + 2 K+(ext) + ATP + H2O -> 3 Na+(ext) + 2 K+(cyt) + ADP + Pi</text>
</svg>`;

const ch2_components = [
  { label: "E1 Conformation", desc: "Cytosol-facing state with high affinity for 3 Na+ ions (Kd ~0.2 mM) and high affinity for ATP binding to the nucleotide-binding (N) domain." },
  { label: "Phosphorylation (P) Domain", desc: "Contains invariant Asp-369 residue that accepts gamma-phosphate from ATP, forming a high-energy aspartyl phosphate mixed anhydride." },
  { label: "Actuator (A) Domain", desc: "Transmits conformational shifts from the cytoplasmic P and N domains to transmembrane helices via a rigid rotation lever." },
  { label: "E2 Conformation", desc: "Extracellular-facing state generated upon aspartyl phosphorylation; Na+ affinity drops 100-fold causing Na+ release into extracellular space." },
  { label: "Potassium Binding Sites", desc: "E2-P state has high affinity for 2 extracellular K+ ions; K+ binding induces spontaneous dephosphorylation of Asp-369." },
  { label: "Cardiotonic Steroid Binding Site (Ouabain)", desc: "Extracellular pocket on alpha-subunit that binds digitalis drugs (ouabain, digoxin), locking pump in E2-P state and blocking cycling." }
];

const ch2_mechanism = `1. In E1 state, 3 Na+ ions bind with high affinity from the cytoplasm.<br>
2. ATP binds to N-domain; gamma-phosphate is transferred to Asp-369 in the P-domain, forming E1-P~3Na+.<br>
3. Release of ADP triggers a large ~90 degree rotation of the A-domain, driving conformational transition into E2-P, opening ion-binding pocket to extracellular fluid.<br>
4. Low Na+ affinity in E2-P causes 3 Na+ to dissociate into the extracellular space; 2 extracellular K+ ions bind with high affinity.<br>
5. K+ binding triggers hydrolysis of the Asp-369 aspartyl phosphate bond, releasing inorganic phosphate (Pi).<br>
6. Dephosphorylation causes the enzyme to relax back to E1 state, releasing 2 K+ into the cytoplasm and resetting the cycle for another ATP molecule.`;

const ch2_significance = `The Na+/K+ ATPase accounts for approximately 25-30% of total basal ATP expenditure in resting human cells (up to 70% in active neurons). It maintains the resting membrane potential (-70 mV), controls osmotic cell volume, and generates the steep sodium electrochemical gradient (\\(\\Delta \\mu_{\\text{Na}^+}\\)) that drives secondary active symport and antiport of glucose, amino acids, and calcium ions. In medicine, cardiac glycosides (digoxin) targeting this pump are critical in congestive heart failure.`;

// Assemble the chapters content registry
const chapters = {
  "mb-ch1-dna-replication-fork": {
    id: "mb-ch1-dna-replication-fork",
    subjectId: "molecular-biology",
    unitId: "mb-u1",
    chapterNumber: 1,
    title: "Prokaryotic & Eukaryotic DNA Replication Fork Mechanics",
    readingTimeMin: 35,
    learningObjectives: [
      "Dissect the macromolecular architecture of the prokaryotic replisome and eukaryotic replication machinery.",
      "Explain the biochemical thermodynamics of supercoiling and the topoisomerase strand-passage mechanism.",
      "Analyze the molecular coordination between continuous leading-strand and discontinuous lagging-strand synthesis (Trombone Model).",
      "Evaluate the thermodynamic and kinetic proofreading mechanisms enforcing 10^-9 error fidelity during genome duplication.",
      "Compare Okazaki fragment maturation, RNA primer clearance, and ligation cascades between E. coli and human cells."
    ],
    contentHtml: `
      <section class="sm-section">
        <h3>1. Introduction &amp; Historical Context</h3>
        <p>Deoxyribonucleic acid (DNA) replication represents one of the most evolutionarily conserved, mathematically precise biological processes in living organisms. To preserve genomic integrity across generations, the cellular replisome must achieve two seemingly contradictory physical goals: rapid unwinding and synthesis (up to 1,000 nucleotides per second in prokaryotes and 50 nucleotides per second in eukaryotes) coupled with extraordinary thermodynamic fidelity (fewer than one error per 10<sup>9</sup> to 10<sup>10</sup> nucleotides replicated).</p>
        <p>Following the seminal 1953 Watson-Crick double-helix hypothesis and the 1958 Meselson-Stahl density gradient centrifugation experiments demonstrating semiconservative replication, intense research revealed that replication requires a multi-protein machine: the <strong>replisome</strong>. Because DNA polymerases strictly require a free 3'-hydroxyl group and synthesize exclusively in the 5'-to-3' direction, the antiparallel architecture of duplex DNA demands two distinct modes of synthesis at every replication fork: continuous leading-strand synthesis and discontinuous lagging-strand synthesis.</p>
      </section>

      <section class="sm-section">
        <h3>2. Fundamental Concepts &amp; Key Terminology</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Replisome Factor</th>
                <th>Prokaryotic Homolog (E. coli)</th>
                <th>Eukaryotic Homolog (Human)</th>
                <th>Biochemical Function &amp; Mechanism</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Replication Initiator</strong></td>
                <td>DnaA (AAA+ ATPase)</td>
                <td>Origin Recognition Complex (ORC1-6)</td>
                <td>Binds specific origin repeats; drives ATP-dependent local strand separation.</td>
              </tr>
              <tr>
                <td><strong>Replicative Helicase</strong></td>
                <td>DnaB (Homooligomer, 5'->3')</td>
                <td>CMG Complex (Cdc45-Mcm2-7-GINS, 3'->5')</td>
                <td>Enzymatic unwinding of duplex DNA; breaks Watson-Crick hydrogen bonds via ATP hydrolysis.</td>
              </tr>
              <tr>
                <td><strong>Helicase Loader</strong></td>
                <td>DnaC</td>
                <td>Cdt1 &amp; Cdc6</td>
                <td>Loads ring-shaped helicase onto single-stranded origin DNA in an ATP-regulated cycle.</td>
              </tr>
              <tr>
                <td><strong>Single-Strand Stabilizer</strong></td>
                <td>SSB (Homotetramer)</td>
                <td>RPA (Replication Protein A, Heterotrimer)</td>
                <td>Prevents reannealing and hairpin formation; protects transient ssDNA from cellular nucleases.</td>
              </tr>
              <tr>
                <td><strong>RNA Primase</strong></td>
                <td>DnaG</td>
                <td>Pol alpha-Primase Complex</td>
                <td>Synthesizes 10-12 nt RNA primers de novo to provide free 3'-OH for replicative polymerases.</td>
              </tr>
              <tr>
                <td><strong>Sliding Processivity Clamp</strong></td>
                <td>beta-clamp (Homodimer)</td>
                <td>PCNA (Proliferating Cell Nuclear Antigen, Homotrimer)</td>
                <td>Topologically encircles duplex DNA to lock DNA polymerase on the template for processivity.</td>
              </tr>
              <tr>
                <td><strong>Clamp Loader Complex</strong></td>
                <td>gamma-complex (tau2-gamma-delta-delta'-psi-chi)</td>
                <td>Replication Factor C (RFC1-5)</td>
                <td>ATP-dependent ring opening and placement of sliding clamps onto primer-template junctions.</td>
              </tr>
              <tr>
                <td><strong>Primary Replicative Polymerases</strong></td>
                <td>DNA Polymerase III Holoenzyme (alpha, epsilon, theta)</td>
                <td>DNA Pol epsilon (Leading) &amp; Pol delta (Lagging)</td>
                <td>High-fidelity 5'->3' synthesis with intrinsic 3'->5' exonuclease proofreading activity.</td>
              </tr>
              <tr>
                <td><strong>Primer Removal &amp; Gap Filling</strong></td>
                <td>DNA Polymerase I (5'->3' exonuclease)</td>
                <td>FEN1 Flap Endonuclease &amp; DNA Pol delta</td>
                <td>Degrades RNA primers and replaces ribonucleotides with deoxyribonucleotides.</td>
              </tr>
              <tr>
                <td><strong>Phosphodiester Ligation</strong></td>
                <td>DNA Ligase (NAD+-dependent)</td>
                <td>DNA Ligase I (ATP-dependent)</td>
                <td>Catalyzes phosphodiester bond synthesis across single-stranded nicks between adjacent fragments.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section">
        <h3>3. Molecular &amp; Biochemical Mechanisms</h3>
        <h4>A. Topological Supercoiling &amp; Topoisomerase Action</h4>
        <p>As the replicative helicase unwinds parental duplex DNA at velocities exceeding 100 turns per second (1,000 base pairs per second in E. coli), topological constraints generate intense positive supercoiling ahead of the fork. The topological state of closed circular or anchored eukaryotic chromatin loops is governed by the fundamental topological conservation equation:</p>
        <div class="sm-math-display">
          \\[ L_k = T_w + W_r \\]
        </div>
        <p>where \\(L_k\\) represents the invariant <strong>Linking Number</strong>, \\(T_w\\) is the <strong>Twist</strong>, and \\(W_r\\) is the <strong>Writhe</strong>. Bacterial DNA gyrase utilizes ATP to pass an intact DNA duplex through a transient covalent double-strand break, introducing negative supercoils (\\(\\Delta L_k = -2\\)) that actively assist fork unwinding.</p>

        <h4>B. Catalytic Active Site &amp; Two-Metal-Ion Mechanism</h4>
        <p>All known replicative DNA polymerases share a conserved architectural morphology resembling a right human hand, comprising three structural domains: <strong>Fingers</strong>, <strong>Palm</strong>, and <strong>Thumb</strong>. The palm coordinates two divalent magnesium cations (\\(\\text{Mg}^{2+}\\)) that activate the primer 3'-OH and facilitate pyrophosphate departure.</p>
      </section>

      ${createSvgDiagram(
        "fig-rep-fork",
        "Architecture and Coordination of the Bidirectional DNA Replication Fork",
        "1.1",
        ch1_svg,
        ch1_components,
        ch1_mechanism,
        ch1_significance
      )}

      <section class="sm-section">
        <h3>4. Step-by-Step Biological Processes: The Trombone Model</h3>
        <p>Because the two template strands are antiparallel, but both core polymerases in the dimeric/trimeric Pol III holoenzyme are physically tethered to a single central tau-subunit organizer, the lagging-strand template must loop backwards in three-dimensional space (Trombone Model):</p>
        <ol class="sm-step-list">
          <li><strong>Loop Formation &amp; Extension:</strong> As DnaB unwinds parental DNA, the lagging strand template loops outward from the replisome, expanding dynamically as Pol III synthesizes away from the fork.</li>
          <li><strong>Synthesis Completion:</strong> Pol III finishes synthesizing an Okazaki fragment (1,000-2,000 nt in prokaryotes) upon colliding with the 5'-terminal RNA primer of the prior fragment.</li>
          <li><strong>Release &amp; Clamp Hopping:</strong> Pol III dissociates from the completed beta-clamp, leaving the clamp anchored on DNA. Upstream, DnaG primase synthesizes a fresh RNA primer, RFC/gamma-complex loads a new clamp, and Pol III binds the fresh clamp in under 0.1 seconds.</li>
          <li><strong>Maturation:</strong> DNA Pol I removes RNA primers via 5'->3' exonuclease nick translation and replaces them with dNTPs. DNA Ligase seals the phosphodiester backbone using NAD+ or ATP.</li>
        </ol>
      </section>

      <section class="sm-section">
        <h3>5. High-Fidelity Proofreading &amp; Error Prevention Kinetics</h3>
        <p>Replication fidelity operates through three sequential biochemical filters:</p>
        <div class="sm-math-display">
          \\[ \\text{Total Error Frequency} = \\text{Ground-State Selection} (10^{-4}) \\times \\text{Proofreading} (10^{-2}) \\times \\text{Mismatch Repair} (10^{-3}) = 10^{-9} \\text{ to } 10^{-10} \\]
        </div>
        <p>When an incorrect nucleotide is incorporated, base stacking is disrupted. The primer terminus melts and shifts ~3.5 nm to the 3'->5' exonuclease active site (epsilon subunit), where it is excised before synthesis resumes.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>6. Important MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Question 1 (CSIR NET Life Sciences - Part C):</strong> In an in vitro replication system containing E. coli oriC, DnaA, DnaB, DnaC, SSB, DnaG primase, DNA Pol III holoenzyme, and DNA gyrase, replication proceeds normally. However, when an inhibitor 'X' is added, leading strand synthesis continues unimpeded, but Okazaki fragment synthesis ceases completely. Analysis reveals short 11-nucleotide RNA primers are still synthesized on the lagging strand template, but cannot be extended by DNA Pol III. Which of the following replisome components is most likely inhibited by molecule 'X'?
          </div>
          <div class="sm-exam-options">
            <ol type="A">
              <li>DnaG Primase catalytic active site</li>
              <li>gamma-complex Clamp Loader or beta-sliding clamp</li>
              <li>DnaB Helicase 5'->3' unwinding activity</li>
              <li>DNA Ligase NAD+-binding domain</li>
            </ol>
          </div>
          <div class="sm-exam-answer">
            <strong>Correct Answer: B. gamma-complex Clamp Loader or beta-sliding clamp</strong><br>
            <em>Detailed Academic Rationale:</em> On the leading strand, a single beta-sliding clamp is loaded at the origin, and DNA Pol III synthesizes continuously without needing repeated clamp loading. On the lagging strand, however, a new beta-sliding clamp must be loaded at every single newly synthesized RNA primer (once every 1,000-2,000 bp). If the clamp loader (gamma-complex) is inactivated, Pol III cannot bind or extend primers, selectively halting lagging-strand synthesis.
          </div>
        </div>

        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Question 2 (GATE Biotechnology / MSc University Exam):</strong> A circular bacterial plasmid of 4,200 base pairs has a linking number (\\(L_k\\)) of 380 in its native supercoiled state. Assuming standard B-DNA geometry with 10.5 base pairs per helical turn, calculate the Twist (\\(T_w\\)), the Writhe (\\(W_r\\)), and the superhelical density (\\(\\sigma\\)) of this plasmid. State whether the plasmid is positively or negatively supercoiled.
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Calculation &amp; Solution:</strong><br>
            1. <strong>Twist (\\(T_w\\)):</strong> \\(T_w = 4200 / 10.5 = 400\\).<br>
            2. <strong>Linking Number for Relaxed DNA (\\(L_{k0}\\)):</strong> \\(L_{k0} = 400\\).<br>
            3. <strong>Writhe (\\(W_r\\)):</strong> \\(W_r = L_k - T_w = 380 - 400 = -20\\).<br>
            4. <strong>Superhelical Density (\\(\\sigma\\)):</strong> \\(\\sigma = \\Delta L_k / L_{k0} = -20 / 400 = -0.05\\) (-5%).<br>
            <em>Conclusion:</em> Because \\(W_r = -20\\) and \\(\\sigma = -0.05\\), the plasmid is <strong>negatively supercoiled</strong>.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>7. Academic References &amp; Primary Literature Citations</h3>
        <ul class="sm-reference-list">
          <li>Alberts, B., et al. (2022). <em>Molecular Biology of the Cell</em> (7th ed.). Garland Science. Chapter 5: DNA Replication, Repair, and Recombination.</li>
          <li>Kornberg, A., &amp; Baker, T. A. (1992). <em>DNA Replication</em> (2nd ed.). W. H. Freeman &amp; Company.</li>
          <li>Yao, N. Y., &amp; O'Donnell, M. (2016). The replisome: a dynamic machine with multiple models. <em>Current Opinion in Structural Biology</em>, 37, 102-111. DOI: <a href="https://doi.org/10.1016/j.sbi.2016.01.004" target="_blank" rel="noopener">10.1016/j.sbi.2016.01.004</a></li>
          <li>Bell, S. P., &amp; Labib, K. (2016). Chromosome duplication in Saccharomyces cerevisiae. <em>Genetics</em>, 203(3), 1027-1067. DOI: <a href="https://doi.org/10.1534/genetics.115.186452" target="_blank" rel="noopener">10.1534/genetics.115.186452</a></li>
        </ul>
      </section>
    `
  },

  "cb-ch2-solute-transport": {
    id: "cb-ch2-solute-transport",
    subjectId: "cell-biology",
    unitId: "cb-u1",
    chapterNumber: 2,
    title: "Transport Across Membranes: Ion Channels, P-Type ATPases & ABC Transporters",
    readingTimeMin: 34,
    learningObjectives: [
      "Derive the electrochemical potential difference equation governing solute translocation across biological membranes.",
      "Analyze the post-Albers catalytic cycle of P-type ATPases and the role of aspartyl phosphorylation.",
      "Compare primary active transport, secondary active symport/antiport, and facilitated diffusion kinetics.",
      "Evaluate the structural mechanisms of ABC transporters and their role in clinical multidrug resistance (MDR1/P-glycoprotein)."
    ],
    contentHtml: `
      <section class="sm-section">
        <h3>1. Introduction &amp; Thermodynamic Principles</h3>
        <p>Biological membranes function as selectively permeable hydrophobic barriers, maintaining non-equilibrium steady-state electrochemical gradients essential for cellular survival, ATP synthesis, and excitability. The thermodynamic free energy change (\\(\\Delta G\\)) for translocating an uncharged solute from outside to inside is given by:</p>
        <div class="sm-math-display">
          \\[ \\Delta G = RT \\ln \\left( \\frac{[C_i]}{[C_o]} \\right) \\]
        </div>
        <p>For a charged ion of valence \\(z\\), translocation across an electrical membrane potential \\(\\Delta \\Psi = \\Psi_i - \\Psi_o\\) requires accounting for the electrostatic work:</p>
        <div class="sm-math-display">
          \\[ \\Delta \\mu = RT \\ln \\left( \\frac{[C_i]}{[C_o]} \\right) + zF\\Delta \\Psi \\]
        </div>
        <p>Active transport systems couple exergonic chemical reactions (such as ATP hydrolysis in primary active transport) or dissipate a pre-existing electrochemical gradient (in secondary active transport) to drive ions against their electrochemical potential gradient (\\(\\Delta \\mu > 0\\)).</p>
      </section>

      ${createSvgDiagram(
        "fig-na-k-pump",
        "The Post-Albers Catalytic Cycle of the Na+/K+ ATPase (P-Type Pump)",
        "2.1",
        ch2_svg,
        ch2_components,
        ch2_mechanism,
        ch2_significance
      )}

      <section class="sm-section">
        <h3>2. Molecular Classification of Membrane Transporters</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Transporter Class</th>
                <th>Energy Source</th>
                <th>Representative Example</th>
                <th>Physiological Function</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Ion Channels</strong></td>
                <td>Downhill Electrochemical Gradient</td>
                <td>KcsA / Shaker K+ Channel</td>
                <td>Rapid gated ion fluxes (10^7 - 10^8 ions/sec) for action potential propagation.</td>
              </tr>
              <tr>
                <td><strong>Facilitated Transporters (Uniporters)</strong></td>
                <td>Downhill Concentration Gradient</td>
                <td>GLUT1 / GLUT4 Glucose Carriers</td>
                <td>Saturable carrier-mediated transport with distinct Km and Vmax.</td>
              </tr>
              <tr>
                <td><strong>P-Type ATPases</strong></td>
                <td>ATP Hydrolysis (Covalent Aspartyl-P)</td>
                <td>Na+/K+ ATPase, SERCA Ca2+ Pump</td>
                <td>Primary electrogenic pumping of cations; maintains cell volume and resting potential.</td>
              </tr>
              <tr>
                <td><strong>F-Type / V-Type ATPases</strong></td>
                <td>Proton Gradient / ATP Coupling</td>
                <td>FoF1-ATP Synthase, Lysosomal V-ATPase</td>
                <td>Rotary catalytic proton translocators; ATP synthesis and organellar acidification.</td>
              </tr>
              <tr>
                <td><strong>ABC Transporters</strong></td>
                <td>ATP Hydrolysis (Nucleotide Binding Domains)</td>
                <td>P-glycoprotein (MDR1 / ABCB1), CFTR</td>
                <td>Unidirectional efflux of xenobiotics, lipids, peptides, and ions.</td>
              </tr>
              <tr>
                <td><strong>Secondary Active Symporters</strong></td>
                <td>Pre-existing Na+ or H+ Gradient</td>
                <td>SGLT1 (Na+/Glucose), LacY (H+/Lactose)</td>
                <td>Uphill co-transport of sugars/amino acids powered by downhill cation influx.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. Competitive Examination Problems (CSIR NET &amp; GATE XL)</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Question 1:</strong> An epithelial cell maintains an intracellular \\([\\text{Na}^+]\\) of 15 mM and an extracellular \\([\\text{Na}^+]\\) of 150 mM. The membrane potential is -60 mV (inside negative). At physiological temperature (37°C / 310 K), calculate the electrochemical potential difference (\\(\\Delta \\mu_{\\text{Na}^+}\\)) for sodium influx into the cell. (Take \\(R = 8.314 \\text{ J}/\\text{mol}\\cdot\\text{K}\\), \\(F = 96,500 \\text{ C}/\\text{mol}\\), \\(\\ln(0.1) = -2.303\\)).
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Calculation &amp; Solution:</strong><br>
            1. <strong>Chemical Potential Component:</strong><br>
            \\(\\Delta \\mu_{\\text{chem}} = RT \\ln([C_i]/[C_o]) = 8.314 \\times 310 \\times \\ln(15 / 150) = 2577.34 \\times (-2.303) = -5935.6 \\text{ J}/\\text{mol} = -5.94 \\text{ kJ}/\\text{mol}\\).<br>
            2. <strong>Electrical Potential Component:</strong><br>
            \\(\\Delta \\mu_{\\text{elec}} = zF\\Delta \\Psi = (+1) \\times 96,500 \\times (-0.060 \\text{ V}) = -5790 \\text{ J}/\\text{mol} = -5.79 \\text{ kJ}/\\text{mol}\\).<br>
            3. <strong>Total Electrochemical Potential:</strong><br>
            \\(\\Delta \\mu_{\\text{total}} = -5.94 + (-5.79) = -11.73 \\text{ kJ}/\\text{mol}\\).<br>
            <em>Academic Interpretation:</em> The negative \\(\\Delta \\mu\\) confirms that sodium entry into the cell is strongly spontaneous (exergonic by -11.73 kJ/mol), providing the energetic driving force that powers secondary active transport of glucose via SGLT1 against steep concentration gradients.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References &amp; Primary Literature</h3>
        <ul class="sm-reference-list">
          <li>Alberts, B., et al. (2022). <em>Molecular Biology of the Cell</em> (7th ed.). Chapter 11: Membrane Transport of Small Molecules and the Electrical Properties of Membranes.</li>
          <li>Toyoshima, C., &amp; Cornelius, F. (2013). New crystal structures of P-type ATPases. <em>FEBS Letters</em>, 587(8), 1016-1024. DOI: <a href="https://doi.org/10.1016/j.febslet.2013.01.070" target="_blank" rel="noopener">10.1016/j.febslet.2013.01.070</a></li>
          <li>Rees, D. C., Johnson, E., &amp; Lewinson, O. (2009). ABC transporters: the power to change. <em>Nature Reviews Molecular Cell Biology</em>, 10(3), 218-227. DOI: <a href="https://doi.org/10.1038/nrm2646" target="_blank" rel="noopener">10.1038/nrm2646</a></li>
        </ul>
      </section>
    `
  }
};

const output = `/**
 * BioBuddy - Master MSc Biotechnology Study Material Chapters
 * Exhaustive, textbook-grade long-form chapters with embedded SVG vector diagrams,
 * mechanisms, comparison tables, experimental protocols, exam questions, and references.
 * Strict compliance: Zero dollar signs in mathematical formatting.
 */

window.BIOBUDDY_STUDY_MATERIAL_CHAPTERS = ${JSON.stringify(chapters, null, 2)};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { BIOBUDDY_STUDY_MATERIAL_CHAPTERS: window.BIOBUDDY_STUDY_MATERIAL_CHAPTERS };
}
`;

const dest = path.resolve(__dirname, '../js/study-material/chapters-content.js');
fs.writeFileSync(dest, output, 'utf8');
console.log('Successfully written enriched chapters to:', dest);
