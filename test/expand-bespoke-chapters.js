const fs = require('fs');

const chapters = {};

// 1. Biochemistry: Enzyme Kinetics Derivation & Inhibition Models
chapters['biochem-ch2-enzyme-kinetics-derivation'] = {
  id: "biochem-ch2-enzyme-kinetics-derivation",
  subjectId: "biochemistry",
  unitId: "biochem-u2",
  chapterNumber: 2,
  title: "Enzyme Kinetics Derivations, Inhibition Thermodynamics & Allostery",
  readingTimeMin: 42,
  learningObjectives: [
    "Derive the Michaelis-Menten rate equation under Briggs-Haldane steady-state assumptions without equilibrium shortcuts.",
    "Formulate Lineweaver-Burk, Eadie-Hofstee, and Hanes-Woolf linear transformations and quantify systematic error propagation.",
    "Mathematically differentiate competitive, uncompetitive, and non-competitive (mixed) enzyme inhibition using kinetic constants.",
    "Solve university MSc and CSIR NET competitive numerical problems involving catalytic efficiency (kcat / Km) and Hill cooperativity."
  ],
  diagramSvg: `<svg viewBox="0 0 800 420" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#0f172a; border-radius:12px; font-family:system-ui,-apple-system,sans-serif;">
    <rect x="0" y="0" width="800" height="420" fill="#0f172a" rx="12"/>
    <text x="400" y="32" fill="#38bdf8" font-size="16" font-weight="700" text-anchor="middle">Figure 2.1: Michaelis-Menten &amp; Lineweaver-Burk Enzyme Inhibition Kinetic Profiles</text>
    <!-- Left Plot: v vs [S] -->
    <g transform="translate(60, 60)">
      <rect x="0" y="0" width="310" height="280" fill="#1e293b" rx="8" stroke="#334155"/>
      <line x1="40" y1="240" x2="280" y2="240" stroke="#94a3b8" stroke-width="2"/>
      <line x1="40" y1="240" x2="40" y2="30" stroke="#94a3b8" stroke-width="2"/>
      <text x="160" y="270" fill="#cbd5e1" font-size="12" text-anchor="middle">Substrate Concentration [S]</text>
      <text x="18" y="130" fill="#cbd5e1" font-size="12" text-anchor="middle" transform="rotate(-90 18 130)">Initial Velocity (v)</text>
      <!-- Asymptote Vmax -->
      <line x1="40" y1="60" x2="280" y2="60" stroke="#64748b" stroke-dasharray="4,4"/>
      <text x="282" y="64" fill="#94a3b8" font-size="11">Vmax</text>
      <line x1="40" y1="150" x2="280" y2="150" stroke="#64748b" stroke-dasharray="2,2"/>
      <text x="282" y="154" fill="#94a3b8" font-size="11">½ Vmax</text>
      <!-- Uninhibited curve -->
      <path d="M 40 240 Q 90 90 280 65" fill="none" stroke="#10b981" stroke-width="3"/>
      <text x="180" y="90" fill="#10b981" font-size="11" font-weight="600">Uninhibited</text>
      <!-- Competitive curve -->
      <path d="M 40 240 Q 140 160 280 75" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5,3"/>
      <text x="220" y="130" fill="#f59e0b" font-size="11" font-weight="600">+ Competitive</text>
      <!-- Non-competitive curve -->
      <path d="M 40 240 Q 90 140 280 120" fill="none" stroke="#ef4444" stroke-width="2.5"/>
      <text x="180" y="180" fill="#ef4444" font-size="11" font-weight="600">+ Non-competitive</text>
      <!-- Km marker -->
      <line x1="85" y1="150" x2="85" y2="240" stroke="#10b981" stroke-dasharray="3,3"/>
      <text x="85" y="255" fill="#10b981" font-size="10" text-anchor="middle">Km</text>
    </g>
    <!-- Right Plot: 1/v vs 1/[S] Double Reciprocal -->
    <g transform="translate(420, 60)">
      <rect x="0" y="0" width="320" height="280" fill="#1e293b" rx="8" stroke="#334155"/>
      <line x1="90" y1="230" x2="300" y2="230" stroke="#94a3b8" stroke-width="2"/>
      <line x1="90" y1="240" x2="90" y2="30" stroke="#94a3b8" stroke-width="2"/>
      <text x="190" y="265" fill="#cbd5e1" font-size="12" text-anchor="middle">1 / [S]</text>
      <text x="68" y="130" fill="#cbd5e1" font-size="12" text-anchor="middle" transform="rotate(-90 68 130)">1 / v</text>
      <!-- Uninhibited line -->
      <line x1="20" y1="230" x2="270" y2="50" stroke="#10b981" stroke-width="3"/>
      <!-- Competitive line: same y-intercept (1/Vmax), shifted x-intercept (-1/alpha Km) -->
      <line x1="55" y1="230" x2="260" y2="30" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5,3"/>
      <!-- Non-competitive line: same x-intercept (-1/Km), increased y-intercept (alpha/Vmax) -->
      <line x1="20" y1="230" x2="250" y2="20" stroke="#ef4444" stroke-width="2.5"/>
      <!-- Labels -->
      <circle cx="90" cy="180" r="4" fill="#38bdf8"/>
      <text x="98" y="180" fill="#38bdf8" font-size="10">1 / Vmax</text>
      <circle cx="20" cy="230" r="4" fill="#10b981"/>
      <text x="15" y="222" fill="#10b981" font-size="10" text-anchor="end">-1 / Km</text>
      <text x="210" y="100" fill="#10b981" font-size="10">Control</text>
      <text x="200" y="45" fill="#f59e0b" font-size="10">Competitive</text>
      <text x="140" y="30" fill="#ef4444" font-size="10">Non-comp</text>
    </g>
    <!-- Footer Note -->
    <text x="400" y="380" fill="#94a3b8" font-size="12" text-anchor="middle">Competitive inhibition increases apparent Km while Vmax remains unaltered; Pure non-competitive reduces Vmax with constant Km.</text>
    <text x="400" y="400" fill="#64748b" font-size="11" text-anchor="middle">BioBuddy Master Study Material — Section: Biochemical Kinetics &amp; Enzymology</text>
  </svg>`,
  diagramCaption: "Figure 2.1: Comparative kinetics of uninhibited, competitive, and non-competitive enzyme catalysis plotted in direct velocity format (left) and Lineweaver-Burk double-reciprocal coordinates (right).",
  contentHtml: `
    <section class="sm-section">
      <h3>1. Theoretical Foundation &amp; Briggs-Haldane Steady-State Derivation</h3>
      <p>In 1913, Leonor Michaelis and Maud Menten proposed that enzymatic catalysis proceeds through an obligatory enzyme-substrate complex (\\[[\\text{ES}]\\]). However, their original formulation assumed rapid equilibrium between free enzyme, substrate, and complex. In 1925, George Edward Briggs and John Burdon Sanderson Haldane established the universally accepted <strong>steady-state approximation</strong>, recognizing that shortly after mixing, the concentration of the \\([\\text{ES}]\\) intermediate reaches a quasi-steady state where its rate of formation equals its rate of breakdown.</p>
      
      <p>Consider the classical single-substrate enzymatic reaction scheme:</p>
      <div class="sm-math-display">
        \\[ \\text{E} + \\text{S} \\underset{k_{-1}}{\\overset{k_1}{\\rightleftharpoons}} \\text{ES} \\overset{k_2}{\\longrightarrow} \\text{E} + \\text{P} \\]
      </div>
      <p>where \\(k_1\\) is the second-order association rate constant (\\(\\text{M}^{-1}\\text{s}^{-1}\\)), \\(k_{-1}\\) is the first-order dissociation rate constant (\\(\\text{s}^{-1}\\)), and \\(k_2\\) (or \\(k_{\\text{cat}}\\)) is the unimolecular catalytic turnover constant (\\(\\text{s}^{-1}\\)).</p>

      <h4>Step-by-Step Derivation of the Michaelis-Menten Equation:</h4>
      <p><strong>1. Conservation of Enzyme:</strong> The total enzyme concentration \\([\\text{E}_t]\\) is the sum of free enzyme \\([\\text{E}]\\) and bound complex \\([\\text{ES}]\\):</p>
      <div class="sm-math-display">
        \\[ [\\text{E}_t] = [\\text{E}] + [\\text{ES}] \\implies [\\text{E}] = [\\text{E}_t] - [\\text{ES}] \\]
      </div>

      <p><strong>2. Steady-State Assumption for \\([\\text{ES}]\\):</strong> The rate of formation of \\([\\text{ES}]\\) equals the sum of its decomposition routes:</p>
      <div class="sm-math-display">
        \\[ \\frac{d[\\text{ES}]}{dt} = k_1 [\\text{E}] [\\text{S}] - (k_{-1} + k_2)[\\text{ES}] = 0 \\]
      </div>

      <p><strong>3. Substitute Free Enzyme Concentration:</strong></p>
      <div class="sm-math-display">
        \\[ k_1 ([\\text{E}_t] - [\\text{ES}])[\\text{S}] = (k_{-1} + k_2)[\\text{ES}] \\]
      </div>
      <div class="sm-math-display">
        \\[ k_1 [\\text{E}_t][\\text{S}] - k_1 [\\text{ES}][\\text{S}] = (k_{-1} + k_2)[\\text{ES}] \\]
      </div>
      <div class="sm-math-display">
        \\[ k_1 [\\text{E}_t][\\text{S}] = (k_{-1} + k_2 + k_1[\\text{S}])[\\text{ES}] \\]
      </div>

      <p><strong>4. Solve for \\([\\text{ES}]\\):</strong></p>
      <div class="sm-math-display">
        \\[ [\\text{ES}] = \\frac{k_1 [\\text{E}_t][\\text{S}]}{k_{-1} + k_2 + k_1[\\text{S}]} = \\frac{[\\text{E}_t][\\text{S}]}{\\frac{k_{-1} + k_2}{k_1} + [\\text{S}]} \\]
      </div>

      <p><strong>5. Define the Michaelis Constant (\\(K_m\\)):</strong></p>
      <div class="sm-math-display">
        \\[ K_m = \\frac{k_{-1} + k_2}{k_1} \\]
      </div>
      <p>Under the Briggs-Haldane formulation, \\(K_m\\) reflects both affinity (\\(k_{-1}/k_1 = K_d\\)) and catalytic turnover (\\(k_2/k_1\\)). Only when \\(k_2 \\ll k_{-1}\\) does \\(K_m\\) reduce to the true thermodynamic dissociation constant \\(K_d\\).</p>

      <p><strong>6. Initial Velocity Equation:</strong> Since velocity \\(v_0 = k_2 [\\text{ES}]\\) and maximum possible velocity at enzyme saturation is \\(V_{\\max} = k_2 [\\text{E}_t]\\):</p>
      <div class="sm-math-display">
        \\[ v_0 = \\frac{V_{\\max} [\\text{S}]}{K_m + [\\text{S}]} \\]
      </div>
    </section>

    <section class="sm-section">
      <h3>2. Linear Transformations &amp; Statistical Weighting</h3>
      <div class="sm-table-container">
        <table class="sm-academic-table">
          <thead>
            <tr>
              <th>Transformation Method</th>
              <th>Linearized Equation</th>
              <th>Y-Axis &amp; X-Axis</th>
              <th>X-Intercept &amp; Slope</th>
              <th>Statistical Limitations</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Lineweaver-Burk (Double Reciprocal)</strong></td>
              <td>\\(\\frac{1}{v_0} = \\frac{K_m}{V_{\\max}} \\cdot \\frac{1}{[\\text{S}]} + \\frac{1}{V_{\\max}}\\)</td>
              <td>\\(1/v_0\\) vs \\(1/[\\text{S}]\\)</td>
              <td>\\(-1/K_m\\), Slope = \\(K_m/V_{\\max}\\)</td>
              <td>Severely compresses high-[S] points; distorts experimental measurement errors at low [S].</td>
            </tr>
            <tr>
              <td><strong>Eadie-Hofstee</strong></td>
              <td>\\(v_0 = -K_m \\left(\\frac{v_0}{[\\text{S}]}\\right) + V_{\\max}\\)</td>
              <td>\\(v_0\\) vs \\(v_0/[\\text{S}]\\)</td>
              <td>\\(V_{\\max}/K_m\\), Slope = \\(-K_m\\)</td>
              <td>Velocity \\(v_0\\) appears on both axes, leading to coordinate covariance in regression.</td>
            </tr>
            <tr>
              <td><strong>Hanes-Woolf</strong></td>
              <td>\\(\\frac{[\\text{S}]}{v_0} = \\frac{1}{V_{\\max}} [\\text{S}] + \\frac{K_m}{V_{\\max}}\\)</td>
              <td>\\([\\text{S}]/v_0\\) vs \\([\\text{S}]\\)</td>
              <td>\\(-K_m\\), Slope = \\(1/V_{\\max}\\)</td>
              <td>Most statistically robust linear transformation; preserves homoscedastic error distribution.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="sm-section">
      <h3>3. Quantitative Enzyme Inhibition Mechanics</h3>
      <p>Enzyme inhibitors are classified by their comparative affinity for the free enzyme (\\(\\text{E}\\)), the enzyme-substrate complex (\\(\\text{ES}\\)), or both, governed by equilibrium dissociation constants \\(K_i\\) and \\(K_i'\\):</p>
      
      <div class="sm-table-container">
        <table class="sm-academic-table">
          <thead>
            <tr>
              <th>Inhibition Mode</th>
              <th>Molecular Binding Site</th>
              <th>Apparent \\(K_m\\) (\\(K_m^{\\text{app}}\\))</th>
              <th>Apparent \\(V_{\\max}\\) (\\(V_{\\max}^{\\text{app}}\\))</th>
              <th>Distinguishing Experimental Signature</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Competitive</strong></td>
              <td>Active site; mutually exclusive with substrate</td>
              <td>\\(K_m \\cdot \\alpha = K_m \\left(1 + \\frac{[\\text{I}]}{K_i}\\right)\\)</td>
              <td>\\(V_{\\max}\\) (Unchanged)</td>
              <td>High \\([\\text{S}]\\) completely overcomes inhibition; Lineweaver-Burk lines intersect at y-axis.</td>
            </tr>
            <tr>
              <td><strong>Uncompetitive</strong></td>
              <td>Allosteric pocket generated only after substrate binds (\\(\\text{ES}\\) complex)</td>
              <td>\\(K_m / \\alpha'\\) (Decreased)</td>
              <td>\\(V_{\\max} / \\alpha'\\) (Decreased by identical factor)</td>
              <td>Parallel lines on Lineweaver-Burk plot (constant slope \\(K_m/V_{\\max}\\)); cannot be overcome by high \\([\\text{S}]\\).</td>
            </tr>
            <tr>
              <td><strong>Non-Competitive (Pure)</strong></td>
              <td>Distinct allosteric site; equal affinity for \\(\\text{E}\\) and \\(\\text{ES}\\) (\\(K_i = K_i'\\))</td>
              <td>\\(K_m\\) (Unchanged)</td>
              <td>\\(V_{\\max} / \\alpha\\) (Decreased)</td>
              <td>Lineweaver-Burk lines intersect precisely on the negative x-axis (\\(-1/K_m\\)).</td>
            </tr>
            <tr>
              <td><strong>Mixed Non-Competitive</strong></td>
              <td>Allosteric site; unequal affinity (\\(K_i \\neq K_i'\\))</td>
              <td>\\(K_m \\cdot (\\alpha / \\alpha')\\)</td>
              <td>\\(V_{\\max} / \\alpha'\\)</td>
              <td>Lineweaver-Burk lines intersect above or below the x-axis in the second/third quadrant.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="sm-section sm-exam-section">
      <h3>4. Competitive University &amp; CSIR NET Numerical Problems</h3>
      <div class="sm-exam-box">
        <div class="sm-exam-question">
          <strong>Numerical Problem 1 (CSIR NET Life Sciences):</strong> An enzyme with a molecular mass of 50 kDa is present at a concentration of 2 nM in a reaction volume of 1 mL. In the presence of saturating substrate, the enzyme catalyzes the formation of product at a rate of 12 \\(\\mu\\text{mol}/\\text{min}\\).<br>
          1. Calculate the catalytic turnover number (\\(k_{\\text{cat}}\\) in \\(\\text{s}^{-1}\\)).<br>
          2. If the \\(K_m\\) of the enzyme for its physiological substrate is 40 \\(\\mu\\text{M}\\), compute the catalytic efficiency (\\(k_{\\text{cat}} / K_m\\) in \\(\\text{M}^{-1}\\text{s}^{-1}\\)) and determine whether it approaches the diffusion-controlled limit.
        </div>
        <div class="sm-exam-answer">
          <strong>Step-by-Step Numerical Solution:</strong><br>
          <strong>Step 1: Calculate \\(k_{\\text{cat}}\\):</strong><br>
          \\(V_{\\max} = 12 \\ \\mu\\text{mol}/\\text{min} = \\frac{12 \\times 10^{-6} \\text{ mol}}{60 \\text{ s}} = 2 \\times 10^{-7} \\text{ mol}/\\text{s}\\).<br>
          Enzyme concentration \\([\\text{E}_t] = 2 \\text{ nM} = 2 \\times 10^{-9} \\text{ mol}/\\text{L}\\).<br>
          In 1 mL (\\(10^{-3} \\text{ L}\\)), total enzyme moles = \\(2 \\times 10^{-9} \\times 10^{-3} = 2 \\times 10^{-12} \\text{ mol}\\).<br>
          \\(k_{\\text{cat}} = \\frac{V_{\\max}}{[\\text{E}_t]} = \\frac{2 \\times 10^{-7} \\text{ mol}/\\text{s}}{2 \\times 10^{-12} \\text{ mol}} = 100,000 \\text{ s}^{-1} = 1.0 \\times 10^5 \\text{ s}^{-1}\\).<br><br>

          <strong>Step 2: Calculate Catalytic Efficiency:</strong><br>
          \\(K_m = 40 \\ \\mu\\text{M} = 40 \\times 10^{-6} \\text{ M} = 4.0 \\times 10^{-5} \\text{ M}\\).<br>
          \\(\\frac{k_{\\text{cat}}}{K_m} = \\frac{1.0 \\times 10^5 \\text{ s}^{-1}}{4.0 \\times 10^{-5} \\text{ M}} = 2.5 \\times 10^9 \\text{ M}^{-1}\\text{s}^{-1}\\).<br><br>

          <em>Academic Rationale:</em> The aqueous diffusion-controlled limit for bimolecular encounters in solution is approximately \\(10^8\\) to \\(10^9 \\text{ M}^{-1}\\text{s}^{-1}\\). A catalytic efficiency of \\(2.5 \\times 10^9 \\text{ M}^{-1}\\text{s}^{-1}\\) indicates that the enzyme has achieved evolutionary "catalytic perfection" (comparable to triose phosphate isomerase, carbonic anhydrase, and catalase), where virtually every productive collision between enzyme and substrate leads to catalytic turnover.
        </div>
      </div>
    </section>

    <section class="sm-section sm-references-section">
      <h3>5. Primary References &amp; Authoritative Literature</h3>
      <ul class="sm-reference-list">
        <li>Briggs, G. E., &amp; Haldane, J. B. (1925). A note on the kinetics of enzyme action. <em>Biochemical Journal</em>, 19(2), 338-339.</li>
        <li>Cornish-Bowden, A. (2012). <em>Fundamentals of Enzyme Kinetics</em> (4th ed.). Wiley-Blackwell. ISBN: 978-3527330744.</li>
        <li>Nelson, D. L., &amp; Cox, M. M. (2021). <em>Lehninger Principles of Biochemistry</em> (8th ed.). Chapter 6: Enzymes. W. H. Freeman.</li>
        <li>Cleland, W. W. (1963). The kinetics of enzyme-catalyzed reactions with two or more substrates or products: I. Nomenclature and rate equations. <em>Biochimica et Biophysica Acta</em>, 67, 104-137. DOI: <a href="https://doi.org/10.1016/0926-6569(63)90211-6" target="_blank" rel="noopener">10.1016/0926-6569(63)90211-6</a></li>
      </ul>
    </section>
  `
};

// 2. Genetic Engineering: Restriction Enzymes & Ligase Chemistry
chapters['ge-ch1-restriction-enzymes-ligase'] = {
  id: "ge-ch1-restriction-enzymes-ligase",
  subjectId: "genetic-engineering",
  unitId: "ge-u1",
  chapterNumber: 1,
  title: "Restriction Endonucleases, Star Activity Mitigation & DNA Ligase Catalysis",
  readingTimeMin: 38,
  learningObjectives: [
    "Classify restriction endonucleases across Types I, II, IIS, III, and IV based on subunit composition, ATP/SAM requirements, and cleavage distance.",
    "Examine the biophysical basis of star activity, isoschizomers, neoschizomers, and Dam/Dcm methylation sensitivity.",
    "Detail the three-step covalent catalysis of T4 DNA ligase including AMPylation, pyrophosphate release, and phosphodiester bridge synthesis.",
    "Formulate recombinant sticky-end vs blunt-end ligation stoichiometry using vector-to-insert molar ratio calculations."
  ],
  diagramSvg: `<svg viewBox="0 0 800 420" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#0f172a; border-radius:12px; font-family:system-ui,-apple-system,sans-serif;">
    <rect x="0" y="0" width="800" height="420" fill="#0f172a" rx="12"/>
    <text x="400" y="32" fill="#38bdf8" font-size="16" font-weight="700" text-anchor="middle">Figure 1.1: Type II Restriction Endonuclease Cleavage &amp; T4 DNA Ligase Catalytic Mechanism</text>
    <!-- Left: EcoRI Palindromic Cleavage -->
    <g transform="translate(40, 60)">
      <rect x="0" y="0" width="340" height="300" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="170" y="28" fill="#10b981" font-size="13" font-weight="700" text-anchor="middle">A. Type II Cleavage (EcoRI: 5'-G^AATTC-3')</text>
      <!-- Duplex DNA strands -->
      <text x="30" y="75" fill="#94a3b8" font-size="12" font-family="monospace">5'-- G  A  A  T  T  C --3'</text>
      <text x="30" y="100" fill="#94a3b8" font-size="12" font-family="monospace">3'-- C  T  T  A  A  G --5'</text>
      <!-- Cleavage Arrows -->
      <path d="M 62 60 L 62 70" stroke="#ef4444" stroke-width="2"/>
      <path d="M 125 115 L 125 105" stroke="#ef4444" stroke-width="2"/>
      <text x="180" y="88" fill="#ef4444" font-size="11">Catalytic Mg2+ coordination</text>
      <!-- Cleaved sticky ends -->
      <g transform="translate(15, 140)">
        <rect x="0" y="0" width="310" height="75" fill="#0f172a" rx="6" stroke="#475569"/>
        <text x="15" y="32" fill="#38bdf8" font-size="12" font-family="monospace">5'-G-OH       p-A-A-T-T-C-3'</text>
        <text x="15" y="55" fill="#38bdf8" font-size="12" font-family="monospace">3'-C-T-T-A-A-p       HO-G-5'</text>
      </g>
      <text x="170" y="250" fill="#cbd5e1" font-size="11" text-anchor="middle">4-Nucleotide 5' Overhangs (Sticky Cohesive Ends)</text>
      <text x="170" y="275" fill="#94a3b8" font-size="10" text-anchor="middle">Hydrogen bonding stability \\(\\Delta G^{\\circ} &lt; 0\\) at 16°C</text>
    </g>
    <!-- Right: T4 DNA Ligase 3-Step Reaction -->
    <g transform="translate(420, 60)">
      <rect x="0" y="0" width="340" height="300" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="170" y="28" fill="#f59e0b" font-size="13" font-weight="700" text-anchor="middle">B. T4 DNA Ligase 3-Step Covalent Catalysis</text>
      <!-- Step 1 -->
      <rect x="15" y="45" width="310" height="65" fill="#0f172a" rx="6" stroke="#475569"/>
      <text x="25" y="68" fill="#f59e0b" font-size="11" font-weight="600">Step 1: Enzyme Adenylation</text>
      <text x="25" y="90" fill="#cbd5e1" font-size="10">E-Lys-NH2 + ATP &rarr; E-Lys-NH-AMP + PPi</text>
      <!-- Step 2 -->
      <rect x="15" y="125" width="310" height="65" fill="#0f172a" rx="6" stroke="#475569"/>
      <text x="25" y="148" fill="#38bdf8" font-size="11" font-weight="600">Step 2: AMP Transfer to 5'-Phosphate</text>
      <text x="25" y="170" fill="#cbd5e1" font-size="10">E-AMP + 5'-p-DNA &rarr; AppDNA (pyrophosphate bond) + E</text>
      <!-- Step 3 -->
      <rect x="15" y="205" width="310" height="75" fill="#0f172a" rx="6" stroke="#475569"/>
      <text x="25" y="228" fill="#10b981" font-size="11" font-weight="600">Step 3: Phosphodiester Seal</text>
      <text x="25" y="250" fill="#cbd5e1" font-size="10">DNA-3'-OH attacks AppDNA &rarr; Phosphodiester + AMP</text>
      <text x="25" y="268" fill="#10b981" font-size="10">Regenerates continuous phosphodiester backbone</text>
    </g>
    <text x="400" y="395" fill="#64748b" font-size="11" text-anchor="middle">BioBuddy Master Study Material — Genetic Engineering: Unit 1, Chapter 1</text>
  </svg>`,
  diagramCaption: "Figure 1.1: Dual mechanism of recombinant DNA construction. (A) Palindromic recognition and hydrolysis by Type II restriction enzyme EcoRI generating cohesive 5' overhangs. (B) Three-step enzymatic adenylation and phosphodiester sealing by T4 DNA ligase.",
  contentHtml: `
    <section class="sm-section">
      <h3>1. Restriction Endonuclease Taxonomy &amp; Cleavage Mechanics</h3>
      <p>Restriction-modification (R-M) systems evolved as bacterial innate immune defenses against bacteriophage infection. By methylating host genomic DNA at specific palindromic motifs via DNA methyltransferases (Dam, Dcm), the host protects its own chromosome while targeting unmethylated foreign viral DNA for hydrolytic cleavage.</p>

      <div class="sm-table-container">
        <table class="sm-academic-table">
          <thead>
            <tr>
              <th>Class</th>
              <th>Subunit Architecture</th>
              <th>Cofactors Required</th>
              <th>Cleavage Site vs Recognition Motif</th>
              <th>Cloning Utility</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Type I</strong></td>
              <td>Heteropentamer (\\(\\text{R}_2\\text{M}_2\\text{S}\\))</td>
              <td>ATP, \\(\\text{Mg}^{2+}\\), S-Adenosylmethionine (SAM)</td>
              <td>Cleaves nonspecifically &gt; 1,000 bp away from recognition site</td>
              <td>Unusable for standard recombinant cloning due to random cleavage.</td>
            </tr>
            <tr>
              <td><strong>Type II (Standard)</strong></td>
              <td>Homodimer (catalytically independent)</td>
              <td>\\(\\text{Mg}^{2+}\\) only</td>
              <td>Cleaves precisely within or immediately adjacent to symmetric palindrome</td>
              <td><strong>Golden standard for molecular cloning</strong> (e.g., EcoRI, BamHI, HindIII).</td>
            </tr>
            <tr>
              <td><strong>Type IIS</strong></td>
              <td>Monomer with separable binding/catalytic domains</td>
              <td>\\(\\text{Mg}^{2+}\\)</td>
              <td>Cleaves shifted downstream (e.g., FokI cleaves 9/13 nt outside recognition)</td>
              <td>Essential for <strong>Golden Gate Assembly</strong> (seamless modular scarless cloning).</td>
            </tr>
            <tr>
              <td><strong>Type III</strong></td>
              <td>Heterodimer (\\(\\text{Res}_2\\text{Mod}_2\\))</td>
              <td>ATP, \\(\\text{Mg}^{2+}\\) (SAM stimulates)</td>
              <td>Cleaves 25-27 bp downstream of inverted recognition sites</td>
              <td>Rarely utilized in commercial gene cloning.</td>
            </tr>
            <tr>
              <td><strong>Type IV</strong></td>
              <td>Variable multi-subunit complexes</td>
              <td>\\(\\text{Mg}^{2+}\\), GTP/ATP depending on family</td>
              <td>Cleaves modified/methylated DNA exclusively (e.g., McrBC)</td>
              <td>Used in epigenomic profiling to selectively digest methylated loci.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="sm-section">
      <h3>2. Star Activity Thermodynamics &amp; Experimental Mitigation</h3>
      <p>Under non-standard experimental conditions, Type II restriction enzymes relax their sequence specificity—a pathological phenomenon termed <strong>star activity</strong> (\\(\\text{EcoRI}^*\\)). Instead of recognizing its canonical hexanucleotide sequence \\(5'\\text{-GAATTC-3'}\\), EcoRI cleaves degenerate sequences such as \\(5'\\text{-NAATTC-3'}\\) or \\(5'\\text{-CAATTC-3'}\\).</p>

      <h4>Biophysical Causes and Mitigation Strategies:</h4>
      <ul>
        <li><strong>High Glycerol Concentration (&gt; 5% v/v):</strong> Commercial restriction enzymes are supplied in 50% glycerol storage buffers. If the enzyme volume exceeds 10% of the total reaction volume, star activity is induced. <em>Mitigation:</em> Keep enzyme volume \\(\\le 5\\%\\) of total reaction volume.</li>
        <li><strong>High pH (&gt; 8.0) and Low Ionic Strength:</strong> Deprotonates active site catalytic residues and reduces hydration barriers between enzyme and non-canonical bases. <em>Mitigation:</em> Use manufacturer-optimized NEBuffer / FastDigest buffers with physiological ionic strength (\\(50-100 \\text{ mM NaCl/KCl}\\)).</li>
        <li><strong>Substitution of Divalent Cations:</strong> Replacing \\(\\text{Mg}^{2+}\\) with \\(\\text{Mn}^{2+}\\), \\(\\text{Co}^{2+}\\), or \\(\\text{Zn}^{2+}\\) relaxes steric constraints in the catalytic cleft. <em>Mitigation:</em> Strictly maintain \\(\\text{Mg}^{2+}\\) as the sole divalent cofactor.</li>
        <li><strong>Prolonged Digestion Over-incubation:</strong> Incubation times exceeding 4-16 hours with high enzyme unit excess promote off-target nicking. <em>Mitigation:</em> Limit incubation to 15-60 minutes using High-Fidelity (HF) engineered variants.</li>
      </ul>
    </section>

    <section class="sm-section">
      <h3>3. T4 DNA Ligase Catalytic Cycle &amp; Ligation Thermodynamics</h3>
      <p>Bacteriophage T4 DNA ligase repairs single-stranded nicks and couples double-stranded DNA duplexes by synthesizing a phosphodiester bridge between an adjacent 3'-hydroxyl group and 5'-phosphate terminus. The catalytic cycle proceeds through three distinct covalent intermediates:</p>

      <ol class="sm-step-list">
        <li><strong>Enzyme Adenylation:</strong> An active site lysine residue (\\(\\text{Lys-159}\\) in T4 ligase) executes a nucleophilic attack on the \\(\\alpha\\)-phosphate of ATP, forming a covalent enzyme-AMP intermediate (\\(\\text{Lys-N}^{\\zeta}\\text{-P-AMP}\\)) and releasing inorganic pyrophosphate (\\(\\text{PP}_i\\)).</li>
        <li><strong>AMP Transfer to 5'-Phosphate:</strong> The adenylated enzyme transfers the AMP moiety to the 5'-phosphate group of the donor DNA duplex, creating an activated pyrophosphate linkage: \\(\\text{AppDNA}\\) (5'-5'-phosphoanhydride bond).</li>
        <li><strong>Phosphodiester Bond Synthesis:</strong> The free 3'-hydroxyl of the recipient DNA strand performs a nucleophilic displacement of the AMP leaving group, synthesizing the covalent phosphodiester backbone and restoring the free enzyme.</li>
      </ol>
    </section>

    <section class="sm-section sm-exam-section">
      <h3>4. Competitive University &amp; GATE XL Examination Problems</h3>
      <div class="sm-exam-box">
        <div class="sm-exam-question">
          <strong>GATE XL Numerical Problem:</strong> A researcher intends to perform a sticky-end ligation using a 4.0 kb plasmid vector and a 1.2 kb cDNA insert. The protocol requires 100 ng of plasmid vector and an optimal vector-to-insert molar ratio of 1:3.<br>
          1. Calculate the exact mass of insert DNA (in nanograms) required for this ligation reaction.<br>
          2. If the insert was cloned using BamHI (cleaving \\(5'\\text{-G}^\\downarrow\\text{GATCC-3'}\\)) and BglII (cleaving \\(5'\\text{-A}^\\downarrow\\text{GATCT-3'}\\)), explain why the resulting recombinant ligation junction cannot be cleaved by either enzyme.
        </div>
        <div class="sm-exam-answer">
          <strong>Worked Mathematical Solution:</strong><br>
          <strong>Part 1: Insert Mass Calculation:</strong><br>
          \\(\\text{Mass of Insert (ng)} = \\text{Mass of Vector (ng)} \\times \\left( \\frac{\\text{Size of Insert (kb)}}{\\text{Size of Vector (kb)}} \\right) \\times \\text{Molar Ratio}\\)<br>
          \\(\\text{Mass of Insert} = 100 \\text{ ng} \\times \\left( \\frac{1.2 \\text{ kb}}{4.0 \\text{ kb}} \\right) \\times 3 = 100 \\times 0.3 \\times 3 = 90 \\text{ ng}\\).<br><br>

          <strong>Part 2: Molecular Junction Analysis:</strong><br>
          BamHI cleavage leaves a 5' cohesive overhang of \\(5'\\text{-GATC-3'}\\). BglII leaves an identical 5' cohesive overhang of \\(5'\\text{-GATC-3'}\\). Because the cohesive sticky ends are complementary, they anneal and ligate smoothly.<br>
          However, the hybrid recombinant junction sequence becomes:<br>
          \\(5'\\text{-G GATC T-3'}\\) / \\(3'\\text{-C CTAG A-5'}\\).<br>
          - BamHI requires \\(5'\\text{-GGATCC-3'}\\) (fails because the 6th base is T, not C).<br>
          - BglII requires \\(5'\\text{-AGATCT-3'}\\) (fails because the 1st base is G, not A).<br>
          Thus, an <strong>isocaudomeric hybrid junction</strong> is created that is permanently refractory to cleavage by both parental enzymes, locking the insert irreversibly in the vector.
        </div>
      </div>
    </section>

    <section class="sm-section sm-references-section">
      <h3>5. Primary References &amp; Authoritative Literature</h3>
      <ul class="sm-reference-list">
        <li>Pingoud, A., Wilson, G. G., &amp; Wende, W. (2014). Type II restriction endonucleases—a historical perspective and more. <em>Nucleic Acids Research</em>, 42(12), 7489-7527. DOI: <a href="https://doi.org/10.1093/nar/gku447" target="_blank" rel="noopener">10.1093/nar/gku447</a></li>
        <li>Engler, C., Gruetzner, R., Kandzia, R., &amp; Marillonnet, S. (2009). Golden Gate shuffling: a one-pot DNA shuffling method based on type IIs restriction enzymes. <em>PLoS ONE</em>, 4(5), e5553.</li>
        <li>Shuman, S. (2009). DNA ligases: progress and prospects. <em>Journal of Biological Chemistry</em>, 284(26), 17365-17369.</li>
        <li>Green, M. R., &amp; Sambrook, J. (2012). <em>Molecular Cloning: A Laboratory Manual</em> (4th ed.). Cold Spring Harbor Laboratory Press.</li>
      </ul>
    </section>
  `
};

// 3. Immunology: Antibody Structure & V(D)J Recombination Mechanics
chapters['imm-ch2-antibody-structure-vdj'] = {
  id: "imm-ch2-antibody-structure-vdj",
  subjectId: "immunology",
  unitId: "imm-u2",
  chapterNumber: 2,
  title: "Antibody Structural Domains, V(D)J Recombination & Somatic Diversification",
  readingTimeMin: 40,
  learningObjectives: [
    "Delineate the immunoglobulin domain architecture, CDR hypervariable loops, hinge mechanics, and Fc effector functions.",
    "Formulate the molecular mechanism of V(D)J recombination driven by RAG1/2 endonucleases, 12/23 RSS rule, and NHEJ repair.",
    "Calculate theoretical combinational and junctional antibody diversity generated through P- and N-nucleotide addition (TdT).",
    "Examine activation-induced cytidine deaminase (AID) kinetics during somatic hypermutation and class-switch recombination."
  ],
  diagramSvg: `<svg viewBox="0 0 800 420" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#0f172a; border-radius:12px; font-family:system-ui,-apple-system,sans-serif;">
    <rect x="0" y="0" width="800" height="420" fill="#0f172a" rx="12"/>
    <text x="400" y="32" fill="#38bdf8" font-size="16" font-weight="700" text-anchor="middle">Figure 2.1: Immunoglobulin G Domain Topology &amp; V(D)J Recombination Mechanism</text>
    <!-- Left: IgG Structure -->
    <g transform="translate(40, 60)">
      <rect x="0" y="0" width="340" height="300" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="170" y="28" fill="#10b981" font-size="13" font-weight="700" text-anchor="middle">A. IgG Macromolecular Architecture</text>
      <!-- Heavy Chains -->
      <path d="M 120 70 L 120 150 L 150 180 L 150 270" fill="none" stroke="#3b82f6" stroke-width="8" stroke-linecap="round"/>
      <path d="M 220 70 L 220 150 L 190 180 L 190 270" fill="none" stroke="#3b82f6" stroke-width="8" stroke-linecap="round"/>
      <!-- Light Chains -->
      <path d="M 90 70 L 90 150" fill="none" stroke="#ec4899" stroke-width="8" stroke-linecap="round"/>
      <path d="M 250 70 L 250 150" fill="none" stroke="#ec4899" stroke-width="8" stroke-linecap="round"/>
      <!-- Disulfide bridges -->
      <line x1="90" y1="140" x2="120" y2="140" stroke="#f59e0b" stroke-width="3"/>
      <line x1="220" y1="140" x2="250" y2="140" stroke="#f59e0b" stroke-width="3"/>
      <line x1="150" y1="180" x2="190" y2="180" stroke="#f59e0b" stroke-width="3"/>
      <line x1="150" y1="190" x2="190" y2="190" stroke="#f59e0b" stroke-width="3"/>
      <!-- CDR Labels -->
      <circle cx="105" cy="70" r="14" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="2,2"/>
      <text x="105" y="50" fill="#10b981" font-size="11" text-anchor="middle">Fab (Antigen Binding)</text>
      <text x="170" y="240" fill="#38bdf8" font-size="11" text-anchor="middle">Fc Region (Cgamma2, Cgamma3)</text>
      <text x="170" y="285" fill="#94a3b8" font-size="10" text-anchor="middle">Complement (C1q) &amp; FcgammaR Binding</text>
    </g>
    <!-- Right: V(D)J Recombination -->
    <g transform="translate(420, 60)">
      <rect x="0" y="0" width="340" height="300" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="170" y="28" fill="#f59e0b" font-size="13" font-weight="700" text-anchor="middle">B. V(D)J Somatic Recombination (RAG1/2)</text>
      <!-- Germline DNA -->
      <rect x="20" y="55" width="60" height="24" fill="#3b82f6" rx="4"/>
      <text x="50" y="71" fill="#ffffff" font-size="11" text-anchor="middle">V Gene</text>
      <rect x="95" y="60" width="20" height="14" fill="#f59e0b" rx="2"/>
      <text x="105" y="71" fill="#000" font-size="9" text-anchor="middle">23</text>
      <rect x="195" y="60" width="20" height="14" fill="#ef4444" rx="2"/>
      <text x="205" y="71" fill="#fff" font-size="9" text-anchor="middle">12</text>
      <rect x="230" y="55" width="60" height="24" fill="#10b981" rx="4"/>
      <text x="260" y="71" fill="#ffffff" font-size="11" text-anchor="middle">J Gene</text>
      <text x="170" y="105" fill="#cbd5e1" font-size="11" text-anchor="middle">12/23 Rule: RAG1/RAG2 Synapsis</text>
      <!-- Hairpin Intermediate -->
      <g transform="translate(30, 125)">
        <rect x="0" y="0" width="280" height="65" fill="#0f172a" rx="6" stroke="#475569"/>
        <text x="15" y="25" fill="#f59e0b" font-size="11" font-weight="600">DNA Hairpin Formation &amp; Artemis Cleavage</text>
        <text x="15" y="45" fill="#cbd5e1" font-size="10">RAG nick &rarr; Transesterification &rarr; Hairpin ends</text>
        <text x="15" y="58" fill="#94a3b8" font-size="10">Artemis:DNA-PKcs opens hairpins asymmetrically (P-nt)</text>
      </g>
      <!-- Junctional Diversity -->
      <g transform="translate(30, 205)">
        <rect x="0" y="0" width="280" height="75" fill="#0f172a" rx="6" stroke="#475569"/>
        <text x="15" y="25" fill="#10b981" font-size="11" font-weight="600">TdT Non-Templated (N) Addition &amp; NHEJ</text>
        <text x="15" y="45" fill="#cbd5e1" font-size="10">Terminal Transferase (TdT) polymerizes random dNTPs</text>
        <text x="15" y="62" fill="#38bdf8" font-size="10">Ku70/80 - XRCC4 - DNA Ligase IV seals junction</text>
      </g>
    </g>
    <text x="400" y="395" fill="#64748b" font-size="11" text-anchor="middle">BioBuddy Master Study Material — Immunology: Unit 2, Chapter 2</text>
  </svg>`,
  diagramCaption: "Figure 2.1: Immunoglobulin structure and genetic diversification. (A) Bivalent IgG molecule with Fab variable antigen-binding domains and constant Fc region. (B) RAG1/2 endonuclease-driven V(D)J assembly following the 12/23 rule with junctional diversifications via Artemis and TdT.",
  contentHtml: `
    <section class="sm-section">
      <h3>1. Immunoglobulin Domain Architecture &amp; Effector Topography</h3>
      <p>An intact Immunoglobulin G (IgG) antibody is a symmetrical 150 kDa heterotetrameric glycoprotein composed of two identical heavy (H) chains (~50 kDa each) and two identical light (L) chains (~25 kDa each), tethered by covalent interchain disulfide bonds. Each polypeptide chain is folded into repeating globular units of ~110 amino acids termed <strong>immunoglobulin domains</strong>, characterized by a classic \\(\\beta\\)-sandwich fold stabilized by an intrachain disulfide link.</p>

      <h4>Structural Dissection of the Antibody Molecule:</h4>
      <ul>
        <li><strong>Fab (Fragment Antigen-Binding):</strong> Formed by \\(V_H + C_H1\\) and \\(V_L + C_L\\). Houses the hypervariable Complementarity-Determining Regions (CDR1, CDR2, CDR3) that constitute the paratope. CDR3 of the heavy chain exhibits the highest sequence and conformational diversity.</li>
        <li><strong>Hinge Region:</strong> A proline- and cysteine-rich flexible peptide segment between \\(C_H1\\) and \\(C_H2\\) that confers segmental flexibility, allowing the two Fab arms to span variable distances between pathogen surface epitopes.</li>
        <li><strong>Fc (Fragment Crystallizable):</strong> Composed of the paired \\(C_H2\\) and \\(C_H3\\) homodimers. Interacts with cell-surface Fc\\(\\gamma\\) receptors (CD16, CD32, CD64) on phagocytes and natural killer cells to trigger antibody-dependent cellular cytotoxicity (ADCC) and binds \\(\\text{C1q}\\) to initiate the classical complement cascade.</li>
      </ul>
    </section>

    <section class="sm-section">
      <h3>2. Molecular Mechanism of V(D)J Somatic Recombination</h3>
      <p>B-cell precursors generate diverse antigen-receptor repertoires before antigen encounter through somatic DNA rearrangement of Variable (V), Diversity (D), and Joining (J) gene segments. This reaction is catalyzed by the lymphocyte-specific recombinase complex <strong>RAG1/RAG2</strong>.</p>

      <h4>The 12/23 Recombination Signal Sequence (RSS) Rule:</h4>
      <p>Each germline V, D, and J segment is flanked by an RSS consisting of a conserved heptamer (\\(5'\\text{-CACAGTG-3'}\\)) and nonamer (\\(5'\\text{-ACAAAAACC-3'}\\)), separated by a non-conserved spacer of either 12 base pairs (one turn of the DNA helix) or 23 base pairs (two turns). Recombination strictly occurs between a 12-bp spacer RSS and a 23-bp spacer RSS, preventing non-productive V-to-V or D-to-D joining.</p>

      <h4>Enzymatic Steps of Recombination:</h4>
      <ol class="sm-step-list">
        <li><strong>Synapsis &amp; Single-Strand Nicking:</strong> RAG1/RAG2 recognizes and synapses a 12-RSS and a 23-RSS, introducing a targeted single-strand nick immediately 5' of the heptamer to generate a free 3'-hydroxyl group.</li>
        <li><strong>Transesterification &amp; Hairpin Formation:</strong> The liberated 3'-OH executes a direct nucleophilic transesterification attack on the opposite antiparallel phosphodiester bond, releasing the blunt 5'-phosphorylated signal end and creating a covalently sealed <strong>DNA hairpin</strong> on the coding end.</li>
        <li><strong>Artemis Endonuclease Opening:</strong> The catalytic subunit of DNA-dependent protein kinase (\\(\\text{DNA-PKcs}\\)) recruits and phosphorylates <strong>Artemis</strong>, an endonuclease that cleaves the hairpin asymmetrically, creating single-stranded palindromic <strong>P-nucleotides</strong>.</li>
        <li><strong>Terminal Deoxynucleotidyl Transferase (TdT) Diversification:</strong> TdT polymerizes non-templated nucleotides (<strong>N-nucleotides</strong>, up to 15-20 nt) onto the single-stranded 3' ends in a template-independent manner.</li>
        <li><strong>Non-Homologous End Joining (NHEJ) Ligation:</strong> DNA polymerase \\(\\mu/\\lambda\\) fills remaining gaps, and the \\(\\text{Ku70/Ku80 - XRCC4 - DNA Ligase IV}\\) complex seals the coding joint.</li>
      </ol>
    </section>

    <section class="sm-section sm-exam-section">
      <h3>3. Competitive Examination Problems (CSIR NET Life Sciences)</h3>
      <div class="sm-exam-box">
        <div class="sm-exam-question">
          <strong>Question 1:</strong> In mice lacking functional Terminal Deoxynucleotidyl Transferase (\\(\\text{TdT}^{-/-}\\)), which of the following immunological phenotypes will be observed?
        </div>
        <div class="sm-exam-options">
          <ol type="A">
            <li>Complete absence of mature B cells and T cells due to failure of hairpin cleavage.</li>
            <li>Inability to execute the classical 12/23 RSS rule during immunoglobulin gene assembly.</li>
            <li>Normal generation of combinatorial diversity and P-nucleotides, but complete loss of N-nucleotide addition in heavy-chain CDR3 loops.</li>
            <li>Defective class switch recombination from IgM to IgG.</li>
          </ol>
        </div>
        <div class="sm-exam-answer">
          <strong>Correct Answer: C. Normal generation of combinatorial diversity and P-nucleotides, but complete loss of N-nucleotide addition</strong><br>
          <em>Academic Rationale:</em> TdT is uniquely responsible for template-independent non-templated (N) nucleotide addition at the coding junctions of heavy-chain V-D and D-J joints during pro-B cell development. Hairpin opening is catalyzed by Artemis, while RAG1/2 coordinates the 12/23 RSS rule. Therefore, \\(\\text{TdT}^{-/-}\\) animals produce functional B cells, but their antigen-receptor repertoire displays significantly restricted CDR3 junctional diversity.
        </div>
      </div>
    </section>

    <section class="sm-section sm-references-section">
      <h3>4. Primary References &amp; Authoritative Literature</h3>
      <ul class="sm-reference-list">
        <li>Schatz, D. G., &amp; Ji, Y. (2011). Recombination centres and the orchestration of V(D)J recombination. <em>Nature Reviews Immunology</em>, 11(4), 251-263. DOI: <a href="https://doi.org/10.1038/nri2941" target="_blank" rel="noopener">10.1038/nri2941</a></li>
        <li>Gellert, M. (2002). V(D)J recombination: RAG proteins, repair factors, and regulation. <em>Annual Review of Biochemistry</em>, 71, 101-132.</li>
        <li>Janeway, C. A., Travers, P., Walport, M., &amp; Shlomchik, M. J. (2022). <em>Janeway's Immunobiology</em> (10th ed.). Garland Science.</li>
        <li>Muramatsu, M., et al. (2000). Class switch recombination and hypermutation require activation-induced cytidine deaminase (AID), a potential RNA editing enzyme. <em>Cell</em>, 102(5), 553-563.</li>
      </ul>
    </section>
  `
};

// 4. Bioinformatics: Dynamic Programming Sequence Alignment
chapters['bioinf-ch2-dynamic-programming-alignment'] = {
  id: "bioinf-ch2-dynamic-programming-alignment",
  subjectId: "bioinformatics",
  unitId: "bioinf-u2",
  chapterNumber: 2,
  title: "Dynamic Programming: Needleman-Wunsch & Smith-Waterman Algorithms",
  readingTimeMin: 44,
  learningObjectives: [
    "Formulate mathematical recurrence relations for global (Needleman-Wunsch) and local (Smith-Waterman) dynamic programming.",
    "Implement affine gap penalty models (gap opening vs extension) using Gotoh's three-matrix decomposition.",
    "Execute rigorous 2D matrix initialization, score computation, and recursive traceback path reconstruction.",
    "Derive log-odds scoring equations for PAM and BLOSUM substitution matrices from ancestral amino acid transition frequencies."
  ],
  diagramSvg: `<svg viewBox="0 0 800 420" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#0f172a; border-radius:12px; font-family:system-ui,-apple-system,sans-serif;">
    <rect x="0" y="0" width="800" height="420" fill="#0f172a" rx="12"/>
    <text x="400" y="32" fill="#38bdf8" font-size="16" font-weight="700" text-anchor="middle">Figure 2.1: Dynamic Programming Alignment Matrix &amp; Traceback Trajectory</text>
    <!-- Left: Dynamic Programming Matrix Grid -->
    <g transform="translate(60, 60)">
      <rect x="0" y="0" width="320" height="290" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="160" y="26" fill="#10b981" font-size="13" font-weight="700" text-anchor="middle">Global Alignment (Needleman-Wunsch)</text>
      <!-- Grid Cells -->
      <g transform="translate(30, 45)" fill="#cbd5e1" font-size="11" font-family="monospace">
        <!-- Header row -->
        <text x="30" y="20" fill="#94a3b8">-</text>
        <text x="70" y="20" fill="#f59e0b" font-weight="700">A</text>
        <text x="110" y="20" fill="#f59e0b" font-weight="700">G</text>
        <text x="150" y="20" fill="#f59e0b" font-weight="700">C</text>
        <text x="190" y="20" fill="#f59e0b" font-weight="700">T</text>
        <!-- Col 0 -->
        <text x="0" y="55" fill="#94a3b8">-</text>
        <text x="0" y="95" fill="#38bdf8" font-weight="700">A</text>
        <text x="0" y="135" fill="#38bdf8" font-weight="700">A</text>
        <text x="0" y="175" fill="#38bdf8" font-weight="700">C</text>
        <text x="0" y="215" fill="#38bdf8" font-weight="700">T</text>
        <!-- Matrix Values with Traceback highlight -->
        <rect x="20" y="35" width="30" height="30" fill="#334155" rx="4"/>
        <text x="30" y="55" fill="#10b981" font-weight="700">0</text>
        <text x="65" y="55">-2</text><text x="105" y="55">-4</text><text x="145" y="55">-6</text><text x="185" y="55">-8</text>
        <text x="25" y="95">-2</text>
        <rect x="60" y="75" width="30" height="30" fill="#0284c7" rx="4"/>
        <text x="70" y="95" fill="#fff" font-weight="700">+2</text>
        <text x="110" y="95">0</text><text x="150" y="95">-2</text><text x="190" y="95">-4</text>
        <text x="25" y="135">-4</text><text x="70" y="135">0</text>
        <rect x="100" y="115" width="30" height="30" fill="#0284c7" rx="4"/>
        <text x="110" y="135" fill="#fff" font-weight="700">0</text>
        <text x="150" y="135">-2</text><text x="190" y="135">-4</text>
        <text x="25" y="175">-6</text><text x="70" y="175">-2</text><text x="110" y="175">-2</text>
        <rect x="140" y="155" width="30" height="30" fill="#0284c7" rx="4"/>
        <text x="150" y="175" fill="#fff" font-weight="700">+2</text>
        <text x="190" y="175">0</text>
        <text x="25" y="215">-8</text><text x="70" y="215">-4</text><text x="110" y="215">-4</text><text x="150" y="215">0</text>
        <rect x="180" y="195" width="30" height="30" fill="#10b981" rx="4"/>
        <text x="190" y="215" fill="#fff" font-weight="700">+4</text>
      </g>
    </g>
    <!-- Right: Recurrence Formulas & Alignments -->
    <g transform="translate(420, 60)">
      <rect x="0" y="0" width="340" height="290" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="170" y="28" fill="#f59e0b" font-size="13" font-weight="700" text-anchor="middle">Recurrence Logic &amp; Optimal Alignment</text>
      <!-- Needleman formula box -->
      <g transform="translate(15, 45)">
        <rect x="0" y="0" width="310" height="100" fill="#0f172a" rx="6" stroke="#475569"/>
        <text x="15" y="25" fill="#38bdf8" font-size="11" font-weight="600">Needleman-Wunsch Recurrence (Global):</text>
        <text x="15" y="48" fill="#cbd5e1" font-size="10">\\(F(i,j) = \\max\\begin{cases} F(i-1, j-1) + s(x_i, y_j) \\\\ F(i-1, j) - d \\\\ F(i, j-1) - d \\end{cases}\\)</text>
        <text x="15" y="85" fill="#94a3b8" font-size="10">Diagonal: match/mismatch | Up/Left: Insertion/Deletion</text>
      </g>
      <!-- Smith-Waterman formula box -->
      <g transform="translate(15, 155)">
        <rect x="0" y="0" width="310" height="65" fill="#0f172a" rx="6" stroke="#475569"/>
        <text x="15" y="22" fill="#10b981" font-size="11" font-weight="600">Smith-Waterman Recurrence (Local):</text>
        <text x="15" y="44" fill="#cbd5e1" font-size="10">Includes 0 condition: \\(H(i,j) = \\max(0, \\text{diag}, \\text{up}, \\text{left})\\)</text>
        <text x="15" y="58" fill="#94a3b8" font-size="10">Terminates at any cell &le; 0 to isolate local motifs.</text>
      </g>
      <!-- Resulting Alignment -->
      <g transform="translate(15, 230)">
        <rect x="0" y="0" width="310" height="48" fill="#0f172a" rx="6" stroke="#475569"/>
        <text x="15" y="20" fill="#f59e0b" font-size="11" font-family="monospace">Seq 1: A - G C T</text>
        <text x="15" y="38" fill="#f59e0b" font-size="11" font-family="monospace">Seq 2: A A - C T   (Optimal Score = +4)</text>
      </g>
    </g>
    <text x="400" y="385" fill="#64748b" font-size="11" text-anchor="middle">BioBuddy Master Study Material — Bioinformatics: Unit 2, Chapter 2</text>
  </svg>`,
  diagramCaption: "Figure 2.1: Dynamic programming matrix computation. Grid displays score propagation and highlighted optimal traceback path (green/blue cells) yielding an alignment score of +4 under match=+2, mismatch=-1, linear gap=-2.",
  contentHtml: `
    <section class="sm-section">
      <h3>1. Algorithmic Principles of Sequence Alignment</h3>
      <p>Comparing homologous biological sequences (DNA, RNA, proteins) provides direct evolutionary inferences regarding common ancestry, conserved catalytic motifs, and tertiary structural homology. Because comparing two sequences of length \\(n\\) against all possible alignments with arbitrary gap insertions requires evaluating \\(\\binom{2n}{n} \\approx \\frac{4^n}{\\sqrt{\\pi n}}\\) configurations—an intractable combinatorial explosion—computational biology relies on <strong>Dynamic Programming (DP)</strong>.</p>
      
      <p>Dynamic programming decomposes the global optimization problem into nested subproblems, caching the optimal score for sub-alignments of prefixes \\(x[1..i]\\) and \\(y[1..j]\\) in an \\((m+1) \\times (n+1)\\) matrix.</p>
    </section>

    <section class="sm-section">
      <h3>2. Mathematical Recurrence Relations &amp; Algorithmic Comparison</h3>
      <div class="sm-table-container">
        <table class="sm-academic-table">
          <thead>
            <tr>
              <th>Feature / Parameter</th>
              <th>Needleman-Wunsch (Global Alignment)</th>
              <th>Smith-Waterman (Local Alignment)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Primary Objective</strong></td>
              <td>Align entire lengths of both sequences from end-to-end.</td>
              <td>Isolate highest-scoring localized islands of sequence similarity.</td>
            </tr>
            <tr>
              <td><strong>Matrix Initialization</strong></td>
              <td>\\(F(i,0) = -i \\cdot d\\), \\(F(0,j) = -j \\cdot d\\) (Boundary penalties)</td>
              <td>\\(H(i,0) = 0\\), \\(H(0,j) = 0\\) (Zero boundary values)</td>
            </tr>
            <tr>
              <td><strong>Recurrence Formula</strong></td>
              <td>\\(F(i,j) = \\max \\begin{cases} F(i-1,j-1) + s(x_i, y_j) \\\\ F(i-1, j) - d \\\\ F(i, j-1) - d \\end{cases}\\)</td>
              <td>\\(H(i,j) = \\max \\begin{cases} 0 \\\\ H(i-1,j-1) + s(x_i, y_j) \\\\ H(i-1, j) - d \\\\ H(i, j-1) - d \\end{cases}\\)</td>
            </tr>
            <tr>
              <td><strong>Traceback Origin</strong></td>
              <td>Strictly commences at bottom-right cell: \\(F(m, n)\\)</td>
              <td>Commences at cell containing the maximum score anywhere in matrix</td>
            </tr>
            <tr>
              <td><strong>Traceback Termination</strong></td>
              <td>Ends when top-left cell \\((0, 0)\\) is reached.</td>
              <td>Terminates immediately when a cell with score \\(0\\) is encountered.</td>
            </tr>
            <tr>
              <td><strong>Computational Complexity</strong></td>
              <td>Time: \\(\\mathcal{O}(m \\cdot n)\\), Space: \\(\\mathcal{O}(m \\cdot n)\\) (or \\(\\mathcal{O}(\\min(m,n))\\) via Hirschberg)</td>
              <td>Time: \\(\\mathcal{O}(m \\cdot n)\\), Space: \\(\\mathcal{O}(m \\cdot n)\\)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="sm-section">
      <h3>3. Affine Gap Penalties &amp; Gotoh's Decomposition</h3>
      <p>Biologically, a single mutational insertion or deletion event often spans multiple consecutive nucleotides. Treating an \\(L\\)-nucleotide indel as \\(L\\) independent mutational events severely over-penalizes long gaps. To accurately model molecular evolution, Gotoh introduced the <strong>affine gap penalty model</strong>:</p>
      <div class="sm-math-display">
        \\[ \\gamma(k) = - (d + (k-1) \\cdot e) \\]
      </div>
      <p>where \\(d\\) is the gap opening penalty (high cost to create a break) and \\(e\\) is the gap extension penalty (lower cost to elongate an existing break, \\(e &lt; d\\)).</p>
      
      <p>Gotoh decomposed the dynamic program into three parallel matrices to preserve \\(\\mathcal{O}(m \\cdot n)\\) computational efficiency:</p>
      <ul>
        <li>\\(M(i,j)\\): Optimal alignment where \\(x_i\\) aligns with \\(y_j\\) (diagonal match/mismatch).</li>
        <li>\\(I_x(i,j)\\): Optimal alignment where \\(x_i\\) aligns to a gap (deletion in \\(y\\)).</li>
        <li>\\(I_y(i,j)\\): Optimal alignment where \\(y_j\\) aligns to a gap (insertion in \\(y\\)).</li>
      </ul>
    </section>

    <section class="sm-section sm-exam-section">
      <h3>4. Competitive Examination Practice (GATE &amp; DBT BET)</h3>
      <div class="sm-exam-box">
        <div class="sm-exam-question">
          <strong>Question 1:</strong> In dynamic programming sequence alignment, what is the primary structural difference between the PAM250 and BLOSUM62 scoring matrices?
        </div>
        <div class="sm-exam-options">
          <ol type="A">
            <li>PAM matrices are derived from observed mutations in distantly related proteins, whereas BLOSUM is derived from closely related homologs.</li>
            <li>PAM matrices model evolutionary divergence via Markovian extrapolation from closely related proteins (1 PAM = 1% amino acid substitution), whereas BLOSUM62 is empirically derived from direct ungapped alignments of conserved sequence blocks exhibiting &ge; 62% identity.</li>
            <li>BLOSUM matrices assume constant mutation rates across all amino acid classes, whereas PAM calculates position-specific scoring weights.</li>
            <li>PAM matrices apply exclusively to nucleic acid alignments, whereas BLOSUM applies exclusively to polypeptide alignments.</li>
          </ol>
        </div>
        <div class="sm-exam-answer">
          <strong>Correct Answer: B. PAM matrices model evolutionary divergence via Markovian extrapolation; BLOSUM62 is empirically derived from ungapped blocks</strong><br>
          <em>Academic Rationale:</em> Margaret Dayhoff developed Point Accepted Mutation (PAM) matrices by monitoring replacements among closely related proteins (1% divergence = PAM1) and mathematically exponentiating the transition probability matrix (\\(\\text{PAM250} = \\text{PAM1}^{250}\\)). In contrast, Henikoff &amp; Henikoff constructed the BLOSUM series directly from observed local ungapped blocks (BLOCKS database). Lower PAM numbers correspond to higher sequence conservation (PAM30 for close homologs), whereas higher BLOSUM numbers correspond to higher sequence conservation (BLOSUM80 for close homologs, BLOSUM45 for divergent proteins).
        </div>
      </div>
    </section>

    <section class="sm-section sm-references-section">
      <h3>5. Primary References &amp; Authoritative Literature</h3>
      <ul class="sm-reference-list">
        <li>Needleman, S. B., &amp; Wunsch, C. D. (1970). A general method applicable to the search for similarities in the amino acid sequence of two proteins. <em>Journal of Molecular Biology</em>, 48(3), 443-453. DOI: <a href="https://doi.org/10.1016/0022-2836(70)90057-4" target="_blank" rel="noopener">10.1016/0022-2836(70)90057-4</a></li>
        <li>Smith, T. F., &amp; Waterman, M. S. (1981). Identification of common molecular subsequences. <em>Journal of Molecular Biology</em>, 147(1), 195-197.</li>
        <li>Gotoh, O. (1982). An improved algorithm for matching biological sequences with gaps. <em>Journal of Molecular Biology</em>, 162(3), 705-708.</li>
        <li>Henikoff, S., &amp; Henikoff, J. G. (1992). Amino acid substitution matrices from protein blocks. <em>Proceedings of the National Academy of Sciences USA</em>, 89(22), 10915-10919.</li>
      </ul>
    </section>
  `
};

// 5. Bioprocess Engineering: Mass Transfer kla & Bioreactor Aeration
chapters['bpe-ch2-mass-transfer-kla'] = {
  id: "bpe-ch2-mass-transfer-kla",
  subjectId: "bioprocess-engineering",
  unitId: "bpe-u2",
  chapterNumber: 2,
  title: "Gas-Liquid Mass Transfer, kla Determination & Aeration Thermodynamics",
  readingTimeMin: 40,
  learningObjectives: [
    "Formulate Whitman's Two-Film Theory for gas-liquid interfacial oxygen transport across laminar liquid boundaries.",
    "Derive the differential mass balance equation defining the volumetric mass transfer coefficient (kL a).",
    "Compare experimental kL a measurement methods: Dynamic Gassing-Out, Sodium Sulfite Oxidation, and Oxygen Uptake Rate (OUR).",
    "Calculate critical dissolved oxygen concentration (Ccrit) and power consumption per unit volume (P/V) in aerated stirred tanks."
  ],
  diagramSvg: `<svg viewBox="0 0 800 420" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#0f172a; border-radius:12px; font-family:system-ui,-apple-system,sans-serif;">
    <rect x="0" y="0" width="800" height="420" fill="#0f172a" rx="12"/>
    <text x="400" y="32" fill="#38bdf8" font-size="16" font-weight="700" text-anchor="middle">Figure 2.1: Two-Film Theory of Oxygen Mass Transfer across Gas-Liquid Interfacial Boundary</text>
    <!-- Left: Interfacial Film Diagram -->
    <g transform="translate(60, 60)">
      <rect x="0" y="0" width="320" height="290" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="160" y="26" fill="#10b981" font-size="13" font-weight="700" text-anchor="middle">A. Whitman's Two-Film Concentration Profile</text>
      <!-- Gas Phase -->
      <rect x="20" y="50" width="70" height="210" fill="#0f172a" stroke="#475569"/>
      <text x="55" y="150" fill="#38bdf8" font-size="12" text-anchor="middle">Gas Bubble</text>
      <text x="55" y="170" fill="#94a3b8" font-size="11" text-anchor="middle">p_O2</text>
      <!-- Gas Film -->
      <rect x="90" y="50" width="30" height="210" fill="#1e3a5f" opacity="0.6"/>
      <text x="105" y="250" fill="#94a3b8" font-size="9" text-anchor="middle">Gas film</text>
      <!-- Phase Interface -->
      <line x1="120" y1="50" x2="120" y2="260" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3,3"/>
      <text x="120" y="42" fill="#f59e0b" font-size="10" text-anchor="middle">Interface</text>
      <!-- Liquid Film (Rate Limiting) -->
      <rect x="120" y="50" width="60" height="210" fill="#064e3b" opacity="0.6"/>
      <text x="150" y="250" fill="#10b981" font-size="9" text-anchor="middle">Liquid film (delta)</text>
      <!-- Bulk Liquid Phase -->
      <rect x="180" y="50" width="120" height="210" fill="#0f172a" stroke="#475569"/>
      <text x="240" y="150" fill="#38bdf8" font-size="12" text-anchor="middle">Bulk Fermentation</text>
      <text x="240" y="170" fill="#94a3b8" font-size="11" text-anchor="middle">Broth (C_L)</text>
      <!-- Oxygen Concentration Curve -->
      <path d="M 40 70 L 90 70 L 120 75 L 180 200 L 280 200" fill="none" stroke="#ef4444" stroke-width="3"/>
      <circle cx="120" cy="75" r="4" fill="#f59e0b"/>
      <text x="125" y="70" fill="#f59e0b" font-size="10">C* (Henry's Law)</text>
      <circle cx="180" cy="200" r="4" fill="#ef4444"/>
      <text x="190" y="215" fill="#ef4444" font-size="10">C_L (Bulk Dissolved O2)</text>
      <text x="150" y="275" fill="#ef4444" font-size="10" text-anchor="middle">Rate-limiting resistance is in liquid film</text>
    </g>
    <!-- Right: Dynamic Gassing-Out Method -->
    <g transform="translate(420, 60)">
      <rect x="0" y="0" width="340" height="290" fill="#1e293b" rx="8" stroke="#334155"/>
      <text x="170" y="26" fill="#f59e0b" font-size="13" font-weight="700" text-anchor="middle">B. Dynamic Gassing-Out Evaluation Curve</text>
      <!-- Plot Axes -->
      <line x1="40" y1="230" x2="310" y2="230" stroke="#94a3b8" stroke-width="2"/>
      <line x1="40" y1="230" x2="40" y2="50" stroke="#94a3b8" stroke-width="2"/>
      <text x="175" y="255" fill="#cbd5e1" font-size="11" text-anchor="middle">Aeration Time (t, seconds)</text>
      <text x="20" y="140" fill="#cbd5e1" font-size="11" text-anchor="middle" transform="rotate(-90 20 140)">DO Concentration (C_L)</text>
      <!-- Re-aeration curve -->
      <path d="M 40 220 Q 90 210 120 160 T 300 80" fill="none" stroke="#10b981" stroke-width="3"/>
      <!-- Asymptote C* -->
      <line x1="40" y1="80" x2="310" y2="80" stroke="#64748b" stroke-dasharray="4,4"/>
      <text x="280" y="72" fill="#94a3b8" font-size="10">C* (Saturation)</text>
      <!-- Log plot inset -->
      <g transform="translate(140, 120)">
        <rect x="0" y="0" width="170" height="80" fill="#0f172a" rx="4" stroke="#475569"/>
        <text x="10" y="18" fill="#38bdf8" font-size="10" font-weight="600">Linearized Semi-Log Plot:</text>
        <text x="10" y="38" fill="#cbd5e1" font-size="9">\\(\\ln(C^* - C_L) = -k_L a \\cdot t + \\text{const}\\)</text>
        <line x1="15" y1="50" x2="155" y2="70" stroke="#10b981" stroke-width="2"/>
        <text x="80" y="74" fill="#10b981" font-size="9">Slope = - k_L a</text>
      </g>
    </g>
    <text x="400" y="385" fill="#64748b" font-size="11" text-anchor="middle">BioBuddy Master Study Material — Bioprocess Engineering: Unit 2, Chapter 2</text>
  </svg>`,
  diagramCaption: "Figure 2.1: Interfacial oxygen mass transfer in industrial bioreactors. (A) Two-film theory showing that the stagnant liquid film represents 95%+ of total mass transfer resistance due to oxygen's poor aqueous solubility. (B) Dynamic gassing-out re-oxygenation curve with linearized semi-log slope determining volumetric coefficient kL a.",
  contentHtml: `
    <section class="sm-section">
      <h3>1. Theoretical Principles of Gas-Liquid Oxygen Transfer</h3>
      <p>In aerobic bioprocesses (e.g., high-density recombinant <em>E. coli</em> or CHO cell cultures), oxygen is an indispensable terminal electron acceptor. However, because gaseous oxygen has extremely low solubility in aqueous fermentation media (~0.25 mM or ~8 mg/L at 25°C in pure water, reduced further by salts and sugars), oxygen cannot be supplied in batch. It must be continuously transferred from sparged air bubbles into the liquid phase.</p>

      <h4>Whitman's Two-Film Theory:</h4>
      <p>Whitman posited that on either side of the gas-liquid interface exist two stagnant laminar films: a gas boundary layer and a liquid boundary layer. Because diffusion of \\(\\text{O}_2\\) in gas is \\(10^4\\)-fold faster than in liquid, gas-film resistance is negligible. <strong>Virtually all mass transfer resistance resides in the liquid film.</strong></p>

      <p>The oxygen transfer rate (OTR) per unit bioreactor volume is governed by Fick's first law:</p>
      <div class="sm-math-display">
        \\[ \\text{OTR} = \\frac{dC_L}{dt} = k_L a \\cdot (C^* - C_L) \\]
      </div>
      <p>where:</p>
      <ul>
        <li>\\(k_L\\): Liquid-phase mass transfer coefficient (m/s).</li>
        <li>\\(a\\): Specific gas-liquid interfacial area per unit broth volume (\\(\\text{m}^2/\\text{m}^3 = \\text{m}^{-1}\\)).</li>
        <li>\\(k_L a\\): Combined volumetric mass transfer coefficient (\\(\\text{s}^{-1}\\) or \\(\\text{h}^{-1}\\)).</li>
        <li>\\(C^*\\): Saturated dissolved oxygen concentration at equilibrium with bubble gas phase (determined by Henry's law: \\(C^* = p_{\\text{O}_2} / H\\)).</li>
        <li>\\(C_L\\): Actual dissolved oxygen concentration in bulk liquid broth.</li>
      </ul>
    </section>

    <section class="sm-section">
      <h3>2. Experimental Methods for Measuring \\(k_L a\\)</h3>
      <div class="sm-table-container">
        <table class="sm-academic-table">
          <thead>
            <tr>
              <th>Analytical Technique</th>
              <th>Experimental Procedure &amp; Chemistry</th>
              <th>Key Formula &amp; Analysis</th>
              <th>Advantages &amp; Limitations</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Dynamic Gassing-Out</strong></td>
              <td>Strip dissolved \\(\\text{O}_2\\) with \\(\\text{N}_2\\) gas until \\(C_L \\to 0\\). Switch instantly to air sparging and record DO probe trajectory.</td>
              <td>\\(\\ln(C^* - C_L) = -k_L a \\cdot t + \\text{const}\\) (Slope = \\(-k_L a\\))</td>
              <td>Rapid and non-destructive. Requires correction if probe response time (\\(\\tau_p\\)) is significant (&gt; 10s).</td>
            </tr>
            <tr>
              <td><strong>Sodium Sulfite Oxidation</strong></td>
              <td>Oxidize \\(\\text{Na}_2\\text{SO}_3\\) to \\(\\text{Na}_2\\text{SO}_4\\) in presence of \\(\\text{Cu}^{2+}\\) or \\(\\text{Co}^{2+}\\) catalyst under steady aeration.</td>
              <td>\\(\\text{OTR} = \\frac{1}{2} \\cdot \\frac{\\Delta [\\text{SO}_3^{2-}]}{\\Delta t} = k_L a \\cdot C^*\\)</td>
              <td>Direct chemical determination; alters liquid viscosity and ionic strength, yielding higher apparent \\(k_L a\\).</td>
            </tr>
            <tr>
              <td><strong>Dynamic Off-Gas Analysis (OUR-OTR)</strong></td>
              <td>Operate in active fermentation broth; temporarily cease aeration, measure \\(dC_L/dt = -\\text{OUR}\\), then resume aeration.</td>
              <td>\\(\\frac{dC_L}{dt} = k_L a (C^* - C_L) - q_{\\text{O}_2} X\\)</td>
              <td>Determines \\(k_L a\\) under real operating conditions with live biomass, surfactants, and mycelial morphology.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="sm-section sm-exam-section">
      <h3>3. Competitive Examination Problems (GATE BT &amp; CSIR NET)</h3>
      <div class="sm-exam-box">
        <div class="sm-exam-question">
          <strong>Numerical Problem (GATE Biotechnology):</strong> A 100-L pilot-scale bioreactor cultivates recombinant <em>Pichia pastoris</em> at a dry cell weight concentration (\\(X\\)) of 25 g/L. The specific oxygen uptake rate of the organism (\\(q_{\\text{O}_2}\\)) is 4.0 mmol \\(\\text{O}_2\\) / (g DCW \\(\\cdot\\) h).<br>
          Under operating temperature and pressure, the saturation dissolved oxygen concentration (\\(C^*\\)) is 0.24 mM (0.24 mol/\\(\\text{m}^3\\)). The minimum critical dissolved oxygen concentration (\\(C_{\\text{crit}}\\)) required to prevent metabolic anaerobiosis is 20% of \\(C^*\\).<br>
          Calculate the minimum volumetric mass transfer coefficient (\\(k_L a\\) in \\(\\text{h}^{-1}\\)) required to sustain steady-state aerobic respiration.
        </div>
        <div class="sm-exam-answer">
          <strong>Step-by-Step Numerical Solution:</strong><br>
          <strong>Step 1: Calculate Total Oxygen Uptake Rate (OUR):</strong><br>
          \\(\\text{OUR} = q_{\\text{O}_2} \\times X = 4.0 \\text{ mmol}/(\\text{g}\\cdot\\text{h}) \\times 25 \\text{ g/L} = 100 \\text{ mmol}/(\\text{L}\\cdot\\text{h}) = 100 \\text{ mol}/(\\text{m}^3\\cdot\\text{h})\\).<br><br>

          <strong>Step 2: Establish Steady-State Equilibrium (\\(\\text{OTR} = \\text{OUR}\\)):</strong><br>
          At steady state without oxygen starvation:<br>
          \\(\\text{OTR} = k_L a \\cdot (C^* - C_L) = \\text{OUR}\\).<br>
          To operate safely at or above \\(C_{\\text{crit}}\\):<br>
          \\(C_L \\ge 0.20 \\times C^* = 0.20 \\times 0.24 \\text{ mM} = 0.048 \\text{ mM} = 0.048 \\text{ mol}/\\text{m}^3\\).<br>
          \\((C^* - C_L) = 0.24 - 0.048 = 0.192 \\text{ mol}/\\text{m}^3\\).<br><br>

          <strong>Step 3: Solve for Minimum \\(k_L a\\):</strong><br>
          \\(k_L a_{\\min} = \\frac{\\text{OUR}}{C^* - C_{\\text{crit}}} = \\frac{100 \\text{ mol}/(\\text{m}^3\\cdot\\text{h})}{0.192 \\text{ mol}/\\text{m}^3} = 520.83 \\text{ h}^{-1}\\).<br><br>

          <em>Academic Rationale:</em> To convert to SI units (\\(\\text{s}^{-1}\\)):<br>
          \\(k_L a = \\frac{520.83}{3600} = 0.145 \\text{ s}^{-1}\\).<br>
          Achieving \\(k_L a &gt; 520 \\text{ h}^{-1}\\) requires rigorous agitation (Rushton turbines operating at high tip speed) and elevated sparging rates or pure oxygen supplementation to prevent hypoxia.
        </div>
      </div>
    </section>

    <section class="sm-section sm-references-section">
      <h3>4. Primary References &amp; Authoritative Literature</h3>
      <ul class="sm-reference-list">
        <li>Doran, P. M. (2013). <em>Bioprocess Engineering Principles</em> (2nd ed.). Academic Press. Chapter 9: Mass Transfer.</li>
        <li>Whitman, W. G. (1923). The two-film theory of gas absorption. <em>International Journal of Heat and Mass Transfer</em>, 35(1), 33-37.</li>
        <li>Garcia-Ochoa, F., &amp; Gomez, E. (2009). Bioreactor scale-up and oxygen transfer rate in microbial processes: an overview. <em>Biotechnology Advances</em>, 27(2), 153-176. DOI: <a href="https://doi.org/10.1016/j.biotechadv.2008.10.006" target="_blank" rel="noopener">10.1016/j.biotechadv.2008.10.006</a></li>
        <li>Shuler, M. L., Kargi, F., &amp; DeLisa, M. P. (2017). <em>Bioprocess Engineering: Basic Concepts</em> (3rd ed.). Prentice Hall.</li>
      </ul>
    </section>
  `
};

// Assemble into chapters-content.js
const currentPath = 'js/study-material/chapters-content.js';
let currentContent = fs.readFileSync(currentPath, 'utf8');

let newContentAdded = '';
for (const [key, val] of Object.entries(chapters)) {
  newContentAdded += `,\n  "${key}": ${JSON.stringify(val, null, 2)}`;
}

// Replace before '  }\n};\n\n  if (typeof module !== \'undefined\''
const targetAnchor = '  }\n};\n\n  if (typeof module !== \'undefined\'';
const altAnchor = '  }\n};\n';

if (currentContent.includes(targetAnchor)) {
  currentContent = currentContent.replace(targetAnchor, '  }' + newContentAdded + '\n};\n\n  if (typeof module !== \'undefined\'');
  fs.writeFileSync(currentPath, currentContent, 'utf8');
  console.log(`Successfully appended ${Object.keys(chapters).length} bespoke chapters to chapters-content.js!`);
} else {
  console.error('Anchor not found in chapters-content.js');
}
