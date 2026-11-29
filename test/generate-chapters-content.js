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
        <h5><i data-lucide="check-circle-2"></i> Labeled Components & Structural Anatomy</h5>
        <ul class="sm-annotation-list">
          ${components.map(c => `<li><strong>${c.label}:</strong> ${c.desc}</li>`).join('')}
        </ul>
      </div>
      <div class="sm-annotation-block">
        <h5><i data-lucide="arrow-right-circle"></i> Directional Flow & Step-by-Step Mechanism</h5>
        <p>${mechanism}</p>
      </div>
      <div class="sm-annotation-block">
        <h5><i data-lucide="sparkles"></i> Biological & Biotechnological Significance</h5>
        <p>${significance}</p>
      </div>
    </div>
  </div>`;
}

// Chapter 1: DNA Replication Fork Mechanics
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

  <!-- Title & Axis -->
  <text x="30" y="35" fill="#f8fafc" font-size="16" font-weight="bold">Bi-Directional Replication Fork: Leading vs. Lagging Strand Coordination</text>
  <text x="30" y="55" fill="#94a3b8" font-size="12">Coordination of DnaB Helicase, Primase, DNA Pol III Holoenzyme &amp; beta-Sliding Clamps</text>

  <!-- Unwound parental duplex -->
  <path d="M 50 150 L 320 150 Q 380 150 430 110 L 780 110" fill="none" stroke="#64748b" stroke-width="4" stroke-dasharray="6,3"/>
  <path d="M 50 250 L 320 250 Q 380 250 430 290 L 780 290" fill="none" stroke="#64748b" stroke-width="4" stroke-dasharray="6,3"/>

  <!-- Unwound parental duplex labels -->
  <text x="50" y="140" fill="#94a3b8" font-size="12" font-weight="bold">3' Parental</text>
  <text x="50" y="270" fill="#94a3b8" font-size="12" font-weight="bold">5' Parental</text>
  <text x="750" y="100" fill="#94a3b8" font-size="12" font-weight="bold">5'</text>
  <text x="750" y="310" fill="#94a3b8" font-size="12" font-weight="bold">3'</text>

  <!-- Helicase (Hexamer ring) -->
  <polygon points="340,160 380,180 380,220 340,240 300,220 300,180" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
  <text x="340" y="205" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">DnaB</text>
  <text x="340" y="265" fill="#fbbf24" font-size="11" text-anchor="middle">Helicase (5'->3')</text>

  <!-- Topoisomerase / Gyrase -->
  <circle cx="210" cy="200" r="30" fill="#6366f1" fill-opacity="0.8" stroke="#4f46e5" stroke-width="2"/>
  <text x="210" y="196" fill="#ffffff" font-size="10" font-weight="bold" text-anchor="middle">DNA Gyrase</text>
  <text x="210" y="212" fill="#c7d2fe" font-size="9" text-anchor="middle">(Relieves Torsion)</text>

  <!-- SSBs on single strands -->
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

  <!-- Lagging Strand Trombone Loop & Okazaki Fragments -->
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

  <!-- Sliding Clamp (beta / PCNA) -->
  <ellipse cx="600" cy="130" rx="8" ry="16" fill="none" stroke="#f59e0b" stroke-width="3"/>
  <ellipse cx="500" cy="270" rx="8" ry="16" fill="none" stroke="#f59e0b" stroke-width="3"/>
  <text x="500" y="300" fill="#fbbf24" font-size="10" text-anchor="middle">beta-Clamp (PCNA)</text>

  <!-- DNA Pol I & Ligase notes -->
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

const ch1_mechanism = `1. <strong>Initiation:</strong> DnaA-ATP oligomers bind 9-mer repeats at the chromosomal origin (oriC), inducing local melting of three 13-mer AT-rich repeats. DnaC loads the DnaB hexameric helicase onto each single strand in opposite directions.<br>
2. <strong>Unwinding &amp; Priming:</strong> DnaB unwinds the parental duplex. DnaG primase associates with DnaB and synthesizes an initial RNA primer for the leading strand, and periodic RNA primers every 1000-2000 bp on the lagging strand.<br>
3. <strong>Leading Strand Synthesis:</strong> DNA Pol III core binds the leading primer via the beta-sliding clamp (loaded by the gamma-complex clamp loader) and continuously polymerizes in the 5'-to-3' direction concordant with fork movement.<br>
4. <strong>Lagging Strand Synthesis (Trombone Model):</strong> The lagging template loops through a second Pol III core. As an Okazaki fragment reaches the 5' end of the previous fragment, Pol III releases the beta clamp and hops to a newly primed site loaded with a fresh clamp.<br>
5. <strong>Maturation:</strong> DNA Pol I binds the nick between Okazaki fragments, degrades the downstream RNA primer using its 5'-to-3' exonuclease activity, and fills the gap. DNA Ligase couples NAD+ or ATP to seal the phosphodiester backbone.`;

const ch1_significance = `Maintaining replication fidelity (< 1 error per 10^9 to 10^10 nucleotides replicated) is essential for cellular viability and evolutionary conservation. Molecular defects in eukaryotic replication components cause severe genomic instability syndromes, Bloom syndrome (RecQ helicase), Fanconi anemia, and tumorigenesis. In modern biotechnology, understanding replisome kinetics underlies high-fidelity PCR, cycle sequencing, isothermal strand displacement amplification (LAMP, RPA), and targeted antimicrobial development (fluoroquinolones targeting gyrase).`;

// Create the complete sample long-form chapter
const CHAPTER_CONTENT_REGISTRY = {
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
        <p>where \\(L_k\\) represents the invariant <strong>Linking Number</strong> (the number of times one strand winds around the other in a planar projection), \\(T_w\\) is the <strong>Twist</strong> (the total number of helical duplex turns, approximately \\(\\text{bp}/10.5\\) for standard B-DNA), and \\(W_r\\) is the <strong>Writhe</strong> (the superhelical coiling of the duplex axis in three-dimensional space).</p>
        <p>When helicase separates strands, local \\(T_w\\) decreases drastically. Because \\(L_k\\) remains topologically invariant in an intact closed molecule, positive supercoiling (\\(+W_r\\)) rapidly accumulates ahead of the fork, generating torsional resistance that stalls the replisome within milliseconds if unresolved.</p>
        <p>To alleviate this constraint, <strong>Type II Topoisomerases</strong> (such as bacterial DNA gyrase and eukaryotic Topoisomerase IIalpha) catalyze transient double-strand breaks. Bacterial DNA gyrase utilizes ATP to pass an intact DNA duplex through a transient covalent double-strand break, altering the linking number in discrete steps of \\(\\Delta L_k = -2\\), introducing negative supercoils that actively assist helicase progression.</p>

        <h4>B. Catalytic Active Site &amp; Two-Metal-Ion Mechanism</h4>
        <p>All known replicative DNA polymerases share a conserved architectural morphology resembling a right human hand, comprising three structural domains: <strong>Fingers</strong>, <strong>Palm</strong>, and <strong>Thumb</strong>.</p>
        <ul>
          <li><strong>Palm Domain:</strong> Houses two universally conserved aspartate carboxylate residues that coordinate two divalent magnesium cations (\\(\\text{Mg}^{2+}\\)) in the catalytic core. Metal ion A activates the 3'-OH of the incoming primer terminus by deprotonation, generating a potent nucleophilic alkoxide ion (\\(\\text{O}^-\\)). Metal ion B stabilizes the pentavalent transition state and coordinates the negative charges on the alpha-, beta-, and gamma-phosphates of the incoming dNTP, facilitating pyrophosphate (\\(\\text{PP}_i\\)) departure.</li>
          <li><strong>Fingers Domain:</strong> Selectively encloses the incoming dNTP upon Watson-Crick base pairing with the template base. If a correct complementary nucleotide enters, the fingers rotate ~40 degrees into an 'active closed conformation', positioning the alpha-phosphate in ideal geometry for nucleophilic attack.</li>
          <li><strong>Thumb Domain:</strong> Maintains electrostatic interactions with the negatively charged phosphodiester backbone of the newly synthesized duplex, preventing premature dissociation and guiding the exiting DNA.</li>
        </ul>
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
        <p>Because the two template strands are antiparallel (one 3'->5' and one 5'->3'), but both core polymerases in the dimeric/trimeric Pol III holoenzyme are physically tethered to a single central tau-subunit organizer, the lagging-strand template must loop backwards in three-dimensional space. This kinematic phenomenon is termed the <strong>Trombone Model</strong>, originally formulated by Bruce Alberts:</p>
        <ol class="sm-step-list">
          <li><strong>Loop Formation &amp; Extension:</strong> As DnaB unwinds parental DNA, the lagging strand template loops outward from the replisome. Pol III synthesizes the Okazaki fragment away from the replication fork, causing the template loop to expand dynamically like the slide of a trombone.</li>
          <li><strong>Synthesis Completion:</strong> When Pol III finishes synthesizing an Okazaki fragment (approximately 1,000-2,000 nucleotides in prokaryotes; 100-200 nucleotides in eukaryotes), it collides with the 5'-terminal RNA primer of the previously synthesized Okazaki fragment.</li>
          <li><strong>Release &amp; Recycling:</strong> Upon collision, the affinity between the catalytic alpha subunit of Pol III and the beta-sliding clamp drops sharply. Pol III dissociates from the completed clamp, leaving the clamp anchored on DNA to mark the junction for downstream processing enzymes.</li>
          <li><strong>Clamp Loading at New Primer:</strong> Upstream, DnaG primase synthesizes a fresh 10-12 nt RNA primer. The gamma-clamp loader complex binds ATP, opens a new beta-clamp ring, docks it onto the newly primed template junction, and hydrolyzes ATP to close the clamp.</li>
          <li><strong>Loop Re-establishment:</strong> The free catalytic Pol III core rapidly binds the newly loaded clamp, re-establishing a nascent template loop and initiating synthesis of the next Okazaki fragment in under 0.1 seconds.</li>
        </ol>
      </section>

      <section class="sm-section">
        <h3>5. High-Fidelity Proofreading &amp; Error Prevention Kinetics</h3>
        <p>Replication fidelity operates through three sequential biochemical filters:</p>
        <div class="sm-math-display">
          \\[ \\text{Total Error Frequency} = \\text{Ground-State Selection} (10^{-4}) \\times \\text{Proofreading} (10^{-2}) \\times \\text{Mismatch Repair} (10^{-3}) = 10^{-9} \\text{ to } 10^{-10} \\]
        </div>
        <ul>
          <li><strong>Geometric Ground-State Selection:</strong> The polymerase active site pocket precisely accommodates the exact dimensions of standard Watson-Crick base pairs (A:T = 1.085 nm, G:C = 1.085 nm). Mismatched pairs (such as G:T or A:C) alter the spatial coordinates of the alpha-phosphate, reducing the forward chemical rate constant \\(k_{\\text{pol}}\\) by a factor of \\(10^4\\).</li>
          <li><strong>3'->5' Exonucleolytic Proofreading:</strong> When an incorrect nucleotide is incorporated, the mismatched 3' terminus cannot stack stably, disrupting binding in the polymerase active site. The primer terminus melts and undergoes conformational migration ~3.5 nm to the separate 3'->5' exonuclease active site (epsilon subunit). A water molecule activated by zinc/magnesium ions hydrolyzes the terminal phosphodiester bond, releasing dNMP. The repaired primer then shifts back to the polymerase site.</li>
          <li><strong>Post-Replicative Mismatch Repair (MMR):</strong> Mismatches that evade proofreading are recognized by the MutS-MutL-MutH surveillance complex (MSH/MLH in eukaryotes), which identifies the newly synthesized strand by transient unmethylated GATC sites (dam methylase in E. coli) or preexisting replication nicks (eukaryotes).</li>
        </ul>
      </section>

      <section class="sm-section">
        <h3>6. Experimental Principles &amp; Laboratory Methodologies</h3>
        <h4>Assaying Replication Kinetics &amp; Fork Progression in the Laboratory</h4>
        <ul>
          <li><strong>DNA Fiber Autoradiography / Combing:</strong> Pulse-chase labeling of asynchronously dividing mammalian cells with thymidine analogs 5-chloro-2'-deoxyuridine (CldU) followed by 5-iodo-2'-deoxyuridine (IdU). Cells are lysed on silanized glass slides, stretched linearly by a receding liquid meniscus (DNA combing), and visualized via dual-color immunofluorescence (red anti-CldU vs green anti-IdU). This directly calculates individual replication fork velocity (\\(\\text{kb}/\\text{min}\\)) and inter-origin distance (IOD).</li>
          <li><strong>Two-Dimensional (2D) Neutral-Neutral Agarose Gel Electrophoresis:</strong> Distinguishes bubble intermediates (origin firing) from Y-shaped intermediates (fork migration) and double-Y intermediates (termination) based on mass in the first dimension and shape/branching in the second dimension.</li>
        </ul>
      </section>

      <section class="sm-section">
        <h3>7. Applications in Biotechnology, Medicine &amp; Therapeutics</h3>
        <ul>
          <li><strong>Antimicrobial Chemotherapy:</strong> Bacterial topoisomerases represent primary antibiotic targets. Fluoroquinolones (ciprofloxacin, levofloxacin) stabilize the covalent enzyme-DNA cleavable complex in DNA gyrase and Topoisomerase IV, generating permanent double-strand breaks that trigger bacterial apoptosis.</li>
          <li><strong>Oncological Chemotherapy:</strong> Human Topoisomerase I inhibitors (camptothecin, topotecan, irinotecan) trap topoisomerase I cleavage complexes on DNA, resulting in catastrophic collision with advancing replication forks and selective death of rapidly dividing malignant cells. Etoposide and doxorubicin similarly target human Topoisomerase IIalpha.</li>
          <li><strong>High-Fidelity Polymerase Engineering:</strong> Modern molecular cloning and next-generation sequencing rely heavily on engineered archaebacterial family-B DNA polymerases (e.g. Pyrococcus furiosus <em>Pfu</em>, Thermococcus kodakarensis <em>KOD</em>) fused to non-specific double-stranded DNA-binding domains (Sso7d), achieving 50-fold higher fidelity and 10-fold higher processivity than native Taq.</li>
        </ul>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>8. Important MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Question 1 (CSIR NET Life Sciences - Part C):</strong> In an in vitro replication system containing E. coli oriC, DnaA, DnaB, DnaC, SSB, DnaG primase, DNA Pol III holoenzyme, and DNA gyrase, replication proceeds normally. However, when an uncharacterized inhibitor 'X' is added, leading strand synthesis continues unimpeded, but Okazaki fragment synthesis ceases completely. Analysis reveals short 11-nucleotide RNA primers are still synthesized on the lagging strand template, but cannot be extended by DNA Pol III. Which of the following replisome components is most likely inhibited by molecule 'X'?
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
            <em>Detailed Academic Rationale:</em> On the leading strand, a single beta-sliding clamp is loaded at the origin, and DNA Pol III synthesizes continuously without needing repeated clamp loading. On the lagging strand, however, a new beta-sliding clamp must be loaded at every single newly synthesized RNA primer (once every 1,000-2,000 bp). If the clamp loader (gamma-complex) is inactivated or beta clamps cannot be encircled onto primed DNA, DnaG primase can still synthesize RNA primers, but Pol III cannot bind or extend them, selectively halting lagging-strand synthesis while leaving the already processive leading strand intact.
          </div>
        </div>

        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Question 2 (GATE Biotechnology / MSc University Exam):</strong> A circular bacterial plasmid of 4,200 base pairs has a linking number (\\(L_k\\)) of 380 in its native supercoiled state. Assuming standard B-DNA geometry with 10.5 base pairs per helical turn, calculate the Twist (\\(T_w\\)), the Writhe (\\(W_r\\)), and the superhelical density (\\(\\sigma\\)) of this plasmid. State whether the plasmid is positively or negatively supercoiled.
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Calculation &amp; Solution:</strong><br>
            1. <strong>Twist (\\(T_w\\)):</strong> \\(T_w = \\text{Total base pairs} / 10.5 = 4200 / 10.5 = 400\\).<br>
            2. <strong>Linking Number for Relaxed DNA (\\(L_{k0}\\)):</strong> \\(L_{k0} = T_w = 400\\).<br>
            3. <strong>Writhe (\\(W_r\\)):</strong> From \\(L_k = T_w + W_r\\), we have \\(W_r = L_k - T_w = 380 - 400 = -20\\).<br>
            4. <strong>Linking Difference (\\(\\Delta L_k\\)):</strong> \\(\\Delta L_k = L_k - L_{k0} = 380 - 400 = -20\\).<br>
            5. <strong>Superhelical Density (\\(\\sigma\\)):</strong> \\(\\sigma = \\Delta L_k / L_{k0} = -20 / 400 = -0.05\\) (or -5%).<br>
            <em>Conclusion:</em> Because \\(W_r = -20\\) and \\(\\sigma = -0.05\\), the plasmid is <strong>negatively supercoiled</strong>, representing the physiological topological state of native bacterial plasmids maintained by DNA gyrase.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>9. Academic References &amp; Further Reading</h3>
        <ul class="sm-reference-list">
          <li>Alberts, B., Johnson, A., Lewis, J., Morgan, D., Raff, M., Roberts, K., &amp; Walter, P. (2022). <em>Molecular Biology of the Cell</em> (7th ed.). Garland Science / W. W. Norton &amp; Company. Chapter 5: DNA Replication, Repair, and Recombination.</li>
          <li>Kornberg, A., &amp; Baker, T. A. (1992). <em>DNA Replication</em> (2nd ed.). W. H. Freeman &amp; Company.</li>
          <li>Yao, N. Y., &amp; O'Donnell, M. (2016). The replisome: a dynamic machine with multiple models. <em>Current Opinion in Structural Biology</em>, 37, 102-111. DOI: <a href="https://doi.org/10.1016/j.sbi.2016.01.004" target="_blank" rel="noopener">10.1016/j.sbi.2016.01.004</a></li>
          <li>Bell, S. P., &amp; Labib, K. (2016). Chromosome duplication in Saccharomyces cerevisiae. <em>Genetics</em>, 203(3), 1027-1067. DOI: <a href="https://doi.org/10.1534/genetics.115.186452" target="_blank" rel="noopener">10.1534/genetics.115.186452</a></li>
          <li>Pomerantz, R. T., &amp; O'Donnell, M. (2007). Replisome mechanics: insights into a twin engine machine. <em>Cell</em>, 131(5), 856-859. DOI: <a href="https://doi.org/10.1016/j.cell.2007.11.017" target="_blank" rel="noopener">10.1016/j.cell.2007.11.017</a></li>
        </ul>
      </section>
    `
  }
};

const fileContent = `/**
 * BioBuddy - Master MSc Biotechnology Study Material Chapters
 * Exhaustive, textbook-grade long-form chapters with embedded SVG vector diagrams,
 * mechanisms, comparison tables, experimental protocols, exam questions, and references.
 * Strict compliance: Zero dollar signs in mathematical formatting.
 */

window.BIOBUDDY_STUDY_MATERIAL_CHAPTERS = ${JSON.stringify(CHAPTER_CONTENT_REGISTRY, null, 2)};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { BIOBUDDY_STUDY_MATERIAL_CHAPTERS: window.BIOBUDDY_STUDY_MATERIAL_CHAPTERS };
}
`;

const outputPath = path.resolve(__dirname, '../js/study-material/chapters-content.js');
fs.writeFileSync(outputPath, fileContent, 'utf8');
console.log('Successfully written chapters-content.js to:', outputPath);
