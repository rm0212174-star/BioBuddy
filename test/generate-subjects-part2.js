const fs = require('fs');

let part2 = `
      <!-- SUBJECT 6: MICROBIOLOGY & FERMENTATION -->
      <article id="sec-microbio" class="topic-section">
        <span class="topic-badge">MODULE 06 &bull; MICROBIAL DYNAMICS</span>
        <h2 class="topic-title">6. Microbiology: Bacterial Growth Kinetics &amp; Thermal Sterilization</h2>
        <p>Microbial biotechnology applies quantitative mathematical models of cellular proliferation, substrate consumption, and thermal death kinetics to design industrial bioprocesses and clinical sterilization protocols.</p>

        <h3 class="sub-title">6.1 Microbial Growth Kinetics &amp; The Monod Model</h3>
        <p>In closed batch culture, unicellular microbes progress through four discrete physiological growth phases: Lag phase (metabolic adaptation), Exponential (Log) phase (balanced binary fission), Stationary phase (nutrient exhaustion and secondary metabolite production), and Death phase. During balanced exponential growth, biomass accumulation obeys first-order autocatalytic kinetics:</p>

        <div class="formula-callout">
          <div class="formula-title">Exponential Growth Equations &amp; Monod Substrate Relationship</div>
          $$\\frac{dX}{dt} = \\mu X \\quad \\implies \\quad X_t = X_0 e^{\\mu t} \\quad \\implies \\quad \\ln\\left(\\frac{X_t}{X_0}\\right) = \\mu t$$
          $$t_d = \\frac{\\ln 2}{\\mu} = \\frac{0.693}{\\mu}$$
          $$\\mu = \\frac{\\mu_{max} S}{K_s + S} \\quad \\text{(The Monod Equation)}$$
          where:
          <br>• <strong>X</strong> is biomass concentration (g/L or cells/mL).
          <br>• <strong>µ</strong> is the specific growth rate (h<sup>-1</sup>).
          <br>• <strong>t<sub>d</sub></strong> is the generation / doubling time (h).
          <br>• <strong>S</strong> is growth-limiting substrate concentration (g/L).
          <br>• <strong>K<sub>s</sub></strong> is the substrate saturation constant (value of S at which µ = 0.5 µ<sub>max</sub>).
        </div>

        <h3 class="sub-title">6.2 Thermal Sterilization Kinetics: D-Value, Z-Value &amp; 12-D Process</h3>
        <p>Thermal destruction of bacterial vegetative cells and endospores follows logarithmic first-order decay:</p>
        <div class="table-responsive">
          <table class="scientific-table">
            <thead>
              <tr>
                <th>Sterilization Parameter</th>
                <th>Physical Definition &amp; Formula</th>
                <th>Units</th>
                <th>Biotechnological Significance</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Decimal Reduction Time (D-Value)</strong></td>
                <td>Time required at a specific constant temperature to reduce a microbial population by 90% (one log<sub>10</sub> reduction):<br><code>D = t / [log<sub>10</sub>(N<sub>0</sub>) - log<sub>10</sub>(N<sub>t</sub>)]</code></td>
                <td>Minutes (min)</td>
                <td>Quantifies heat resistance. For <em>Geobacillus stearothermophilus</em> spores (autoclave biological indicator), D<sub>121°C</sub> ≈ 1.5–2.0 minutes.</td>
              </tr>
              <tr>
                <td><strong>Temperature Coefficient (Z-Value)</strong></td>
                <td>Temperature change required to alter the D-value by a factor of 10 (one log cycle):<br><code>Z = (T<sub>2</sub> - T<sub>1</sub>) / [log<sub>10</sub>(D<sub>1</sub>) - log<sub>10</sub>(D<sub>2</sub>)]</code></td>
                <td>Degrees Celsius (°C)</td>
                <td>Reflects thermal sensitivity. For typical bacterial spores, Z ≈ 10°C. Enables calculation of equivalent sterilization at different temperatures.</td>
              </tr>
              <tr>
                <td><strong>12-D Botulinum Cook Concept</strong></td>
                <td>Sterilization process designed to achieve a 12-log<sub>10</sub> reduction in <em>Clostridium botulinum</em> endospores (N<sub>t</sub> = 10<sup>-12</sup> N<sub>0</sub>).</td>
                <td>Dimensionless (12 cycles)</td>
                <td>Universal commercial sterility standard in thermal food canning and clinical culture media preparation.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Examination Problem Box -->
        <div class="exam-box">
          <div class="exam-header">
            <h4 class="exam-title">Examination Challenge: Fermentation &amp; Thermal Sterilization</h4>
            <span class="exam-tag">Bioprocess Engineering</span>
          </div>
          <div class="exam-question">
            <strong>Question:</strong> A 1,000-liter bioreactor containing 10<sup>9</sup> spores/mL of heat-resistant contaminant with D<sub>121°C</sub> = 1.2 minutes is to be batch-sterilized by steam at 121°C. What sterilization hold time is required to achieve a contamination risk probability of no more than 1 in 1,000 batches (N<sub>t</sub> = 10<sup>-3</sup> viable spores in the entire fermenter)?
          </div>
          <div class="exam-solution">
            <strong>Solution &amp; Rationale:</strong>
            <br>1. Calculate total initial spore population in the 1,000 L vessel:
            <br><code>N<sub>0</sub> = (1,000 L) × (1,000 mL/L) × (10<sup>9</sup> spores/mL) = 1.0 × 10<sup>15</sup> spores</code>.
            <br>2. Identify desired final acceptable spore population:
            <br><code>N<sub>t</sub> = 10<sup>-3</sup> (0.001 surviving spores in 1,000 L)</code>.
            <br>3. Calculate total logarithmic reductions required (Del factor / log reduction):
            <br><code>Log Reductions = log<sub>10</sub>(N<sub>0</sub>) - log<sub>10</sub>(N<sub>t</sub>) = log<sub>10</sub>(10<sup>15</sup>) - log<sub>10</sub>(10<sup>-3</sup>) = 15 - (-3) = <strong>18 log cycles</strong></code>.
            <br>4. Calculate required autoclave hold time (t):
            <br><code>t = D<sub>121°C</sub> × (Log Reductions) = 1.2 minutes × 18 = <strong>21.6 minutes</strong></code>.
            <br><em>Operational Conclusion:</em> Holding the bioreactor at 121°C for 21.6 minutes guarantees that fewer than 1 in 1,000 batches will experience contaminant outgrowth.
          </div>
        </div>

        <h4 style="margin:1rem 0 0.5rem 0; font-size:0.95rem; color:var(--text-main);">Foundational Literature &amp; Authoritative Textbooks:</h4>
        <ul class="ref-list">
          <li>Doran, P. M. (2013). <em>Bioprocess Engineering Principles</em> (2nd ed.). Academic Press / Elsevier. ISBN: 978-0122208515.</li>
          <li>Prescott, L. M., Harley, J. P., &amp; Klein, D. A. (2019). <em>Prescott's Microbiology</em> (11th ed.). McGraw-Hill Education. ISBN: 978-1260211887.</li>
          <li>Stanbury, P. F., Whitaker, A., &amp; Hall, S. J. (2016). <em>Principles of Fermentation Technology</em> (3rd ed.). Butterworth-Heinemann. ISBN: 978-0080999531.</li>
        </ul>
      </article>

      <!-- SUBJECT 7: RECOMBINANT DNA TECHNOLOGY -->
      <article id="sec-techniques" class="topic-section">
        <span class="topic-badge">MODULE 07 &bull; GENETIC ENGINEERING</span>
        <h2 class="topic-title">7. Recombinant DNA, PCR &amp; CRISPR-Cas9 Technology</h2>
        <p>Recombinant DNA technology encompasses the precise isolation, manipulation, subcloning, and expression of genetic material in heterologous host organisms using molecular enzymes and engineered plasmid vectors.</p>

        <h3 class="sub-title">7.1 Type II Restriction Endonucleases &amp; Vector Engineering</h3>
        <p>Type II restriction endonucleases recognize specific palindromic sequences (typically 4–8 bp) and cleave within or adjacent to the recognition site in a Mg<sup>2+</sup>-dependent manner without requiring ATP. Cleavage generates either 5'-overhangs (e.g. <em>EcoRI</em>: <code>5'-G↓AATTC-3'</code>), 3'-overhangs (e.g. <em>PstI</em>: <code>5'-CTGCA↓G-3'</code>), or blunt ends (e.g. <em>SmaI</em>: <code>5'-CCC↓GGG-3'</code>).</p>
        
        <p>Engineered cloning vectors (such as pUC19) combine three essential elements:</p>
        <ul>
          <li><strong>Origin of Replication (ori):</strong> Dictates plasmid copy number (pUC origin derived from pMB1 with mutated RNA I/RNA II regulatory control confers high copy numbers of 500–700 copies/cell).</li>
          <li><strong>Selectable Marker:</strong> Typically an antibiotic resistance gene (e.g. <em>bla</em> encoding β-lactamase conferring ampicillin resistance by hydrolyzing the β-lactam ring).</li>
          <li><strong>Multiple Cloning Site (MCS) &amp; Blue-White Screening:</strong> The MCS resides within the coding sequence of the <em>lacZ'</em> peptide. In an <em>E. coli</em> host harboring the mutant <em>lacZΔM15</em> allele:
            <br>• Empty self-ligated vector produces functional β-galactosidase via <strong>α-complementation</strong>, cleaving chromogenic X-gal to form 5,5'-dibromo-4,4'-dichloro-indigo (intense <strong>blue colonies</strong>).
            <br>• Recombinant vector containing an inserted DNA fragment disrupts the <em>lacZ'</em> open reading frame; zero α-complementation occurs, producing <strong>white colonies</strong>.
          </li>
        </ul>

        <h3 class="sub-title">7.2 Ligation Stoichiometry &amp; Molecular Tools</h3>
        <p>Efficient directional cloning requires optimizing the molar ratio between insert DNA and linearized vector DNA (typically a 3:1 to 5:1 insert-to-vector molar ratio). Alkaline phosphatases (CIP or Antarctic Phosphatase) remove 5'-phosphate groups from linearized vector ends to eliminate self-ligation background, requiring incoming insert fragments to donate the essential 5'-phosphates.</p>

        <div class="formula-callout">
          <div class="formula-title">Ligation Molar Mass Calculation Formula</div>
          $$\text{Insert Mass (ng)} = \left(\frac{\text{Vector Mass (ng)} \times \text{Insert Length (bp)}}{\text{Vector Length (bp)}}\right) \times (\text{Insert : Vector Molar Ratio})$$
        </div>

        <!-- Examination Problem Box -->
        <div class="exam-box">
          <div class="exam-header">
            <h4 class="exam-title">Examination Challenge: Molecular Cloning Stoichiometry</h4>
            <span class="exam-tag">Recombinant DNA Problem</span>
          </div>
          <div class="exam-question">
            <strong>Question:</strong> You are setting up a 20 µL ligation reaction using 50 ng of a linearized 4.0 kb expression vector (pET-28a) and a 1.2 kb PCR-amplified human cDNA insert. Calculate the exact mass of insert DNA required for an optimal 3:1 insert-to-vector molar ratio.
          </div>
          <div class="exam-solution">
            <strong>Solution &amp; Rationale:</strong>
            <br>1. Identify the parameters:
            <br>• Vector Mass = 50 ng; Vector Length = 4.0 kb (4,000 bp).
            <br>• Insert Length = 1.2 kb (1,200 bp).
            <br>• Desired Molar Ratio = 3 : 1.
            <br>2. Apply the stoichiometric formula:
            <br><code>Insert Mass (ng) = [ (50 ng × 1,200 bp) / 4,000 bp ] × (3 / 1)</code>
            <br><code>Insert Mass = [ 60,000 / 4,000 ] × 3 = 15 ng × 3 = <strong>45.0 ng</strong></code>.
            <br><em>Protocol Instruction:</em> Mix 50.0 ng of vector DNA with 45.0 ng of insert DNA, add 2.0 µL of 10X T4 DNA Ligase buffer (with fresh ATP), 1.0 µL of T4 DNA Ligase (400 U), adjust volume to 20 µL with ddH<sub>2</sub>O, and incubate overnight at 16°C.
          </div>
        </div>

        <h4 style="margin:1rem 0 0.5rem 0; font-size:0.95rem; color:var(--text-main);">Foundational Literature &amp; Authoritative Textbooks:</h4>
        <ul class="ref-list">
          <li>Sambrook, J., &amp; Russell, D. W. (2001). <em>Molecular Cloning: A Laboratory Manual</em> (3rd ed.). Cold Spring Harbor Laboratory Press. ISBN: 978-087969577-4.</li>
          <li>Cohen, S. N., Chang, A. C., Boyer, H. W., &amp; Helling, R. B. (1973). Construction of biologically functional bacterial plasmids in vitro. <em>Proc Natl Acad Sci USA</em>, 70(11), 3240–3244. PMID: 4584050.</li>
          <li>Primrose, S. B., &amp; Twyman, R. (2006). <em>Principles of Gene Manipulation and Genomics</em> (7th ed.). Blackwell Publishing. ISBN: 978-1405135443.</li>
        </ul>
      </article>

      <!-- SUBJECT 8: BIOINFORMATICS -->
      <article id="sec-bioinfo" class="topic-section">
        <span class="topic-badge">MODULE 08 &bull; COMPUTATIONAL GENOMICS</span>
        <h2 class="topic-title">8. Bioinformatics: Sequence Alignment &amp; BLAST Algorithms</h2>
        <p>Computational sequence alignment forms the algorithmic bedrock of comparative genomics, evolutionary phylogenetics, and protein structural prediction.</p>

        <h3 class="sub-title">8.1 Dynamic Programming: Needleman-Wunsch vs Smith-Waterman</h3>
        <p>Pairwise sequence alignment determines whether biological similarity between two sequences is statistically significant or the product of chance:</p>
        <div class="table-responsive">
          <table class="scientific-table">
            <thead>
              <tr>
                <th>Algorithm Feature</th>
                <th>Needleman-Wunsch (Global Alignment)</th>
                <th>Smith-Waterman (Local Alignment)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Alignment Goal</strong></td>
                <td>Aligns both sequences along their entire length (from 5' to 3' or N- to C-terminus).</td>
                <td>Finds the highest-scoring local sub-segment without penalizing divergent flanking regions.</td>
              </tr>
              <tr>
                <td><strong>Matrix Initialization</strong></td>
                <td>First row and column penalized by gap costs: <code>F(i, 0) = -i × d</code> and <code>F(0, j) = -j × d</code>.</td>
                <td>First row and column initialized strictly to <strong>0</strong>: <code>H(i, 0) = 0</code> and <code>H(0, j) = 0</code>.</td>
              </tr>
              <tr>
                <td><strong>Recurrence Relation</strong></td>
                <td><code>F(i,j) = max[ F(i-1,j-1) + s(x<sub>i</sub>, y<sub>j</sub>), F(i-1,j) - d, F(i,j-1) - d ]</code></td>
                <td><code>H(i,j) = max[ 0, H(i-1,j-1) + s(x<sub>i</sub>, y<sub>j</sub>), H(i-1,j) - d, H(i,j-1) - d ]</code> (Zero reset).</td>
              </tr>
              <tr>
                <td><strong>Traceback Origin &amp; Stop</strong></td>
                <td>Starts strictly at the bottom-right corner <code>F(m, n)</code> and traces back to top-left <code>F(0, 0)</code>.</td>
                <td>Starts at the <strong>maximum cell score anywhere in the matrix</strong> and stops as soon as a cell with score <strong>0</strong> is reached.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 class="sub-title">8.2 Scoring Matrices: PAM vs BLOSUM</h3>
        <p>Amino acid substitution matrices assign quantitative scores to substitutions based on observed evolutionary mutation rates:</p>
        <ul>
          <li><strong>PAM (Point Accepted Mutation) Matrices (Dayhoff et al.):</strong> Based on an explicit Markovian evolutionary model from closely related proteins (1 PAM = 1 mutation per 100 amino acids). Higher numbers (PAM250) extrapolate to greater evolutionary divergence.</li>
          <li><strong>BLOSUM (Blocks Substitution Matrix) Matrices (Henikoff &amp; Henikoff):</strong> Directly derived from observed local alignments in the BLOCKS database without evolutionary extrapolation. Lower numbers (BLOSUM45) correspond to divergent sequences, while higher numbers (BLOSUM80) correspond to closely related sequences. <strong>BLOSUM62</strong> is the worldwide default standard for general protein database searching.</li>
        </ul>

        <!-- Examination Problem Box -->
        <div class="exam-box">
          <div class="exam-header">
            <h4 class="exam-title">Examination Challenge: Dynamic Programming Score Computation</h4>
            <span class="exam-tag">Bioinformatics Algorithm</span>
          </div>
          <div class="exam-question">
            <strong>Question:</strong> Using the Smith-Waterman local alignment algorithm with match = +2, mismatch = -1, and linear gap penalty = -2, compute the optimal alignment score between the short sequences <code>X = "GA"</code> and <code>Y = "GC"</code>.
          </div>
          <div class="exam-solution">
            <strong>Solution &amp; Rationale:</strong>
            <br>1. Matrix dimensions: 3 × 3 (rows: ε, G, A; columns: ε, G, C).
            <br>2. Initialization: Row 0 and Col 0 are all 0:
            <br><code>H(0,0)=0, H(0,1)=0, H(0,2)=0, H(1,0)=0, H(2,0)=0</code>.
            <br>3. Compute H(1,1) for G vs G:
            <br><code>H(1,1) = max(0, H(0,0) + 2, H(0,1) - 2, H(1,0) - 2) = max(0, 0 + 2, -2, -2) = <strong>+2</strong></code>.
            <br>4. Compute H(1,2) for G vs C:
            <br><code>H(1,2) = max(0, H(0,1) - 1, H(0,2) - 2, H(1,1) - 2) = max(0, -1, -2, 2 - 2) = <strong>0</strong></code>.
            <br>5. Compute H(2,1) for A vs G:
            <br><code>H(2,1) = max(0, H(1,0) - 1, H(1,1) - 2, H(2,0) - 2) = max(0, -1, 2 - 2, -2) = <strong>0</strong></code>.
            <br>6. Compute H(2,2) for A vs C:
            <br><code>H(2,2) = max(0, H(1,1) - 1, H(1,2) - 2, H(2,1) - 2) = max(0, 2 - 1, 0 - 2, 0 - 2) = <strong>+1</strong></code>.
            <br>7. Identify maximal score: Highest cell in matrix is <strong>H(1,1) = 2</strong>.
            <br><em>Optimal Local Alignment:</em> <code>"G" aligned with "G" (Score = +2, 100% identity)</code>.
          </div>
        </div>

        <h4 style="margin:1rem 0 0.5rem 0; font-size:0.95rem; color:var(--text-main);">Foundational Literature &amp; Authoritative Textbooks:</h4>
        <ul class="ref-list">
          <li>Mount, D. W. (2004). <em>Bioinformatics: Sequence and Genome Analysis</em> (2nd ed.). Cold Spring Harbor Laboratory Press. ISBN: 978-0879697129.</li>
          <li>Needleman, S. B., &amp; Wunsch, C. D. (1970). A general method applicable to the search for similarities in the amino acid sequence of two proteins. <em>J Mol Biol</em>, 48(3), 443–453. PMID: 5420325.</li>
          <li>Smith, T. F., &amp; Waterman, M. S. (1981). Identification of common molecular subsequences. <em>J Mol Biol</em>, 147(1), 195–197. PMID: 7265238.</li>
        </ul>
      </article>

      <!-- SUBJECT 9: INDUSTRIAL BIOTECHNOLOGY -->
      <article id="sec-industrial" class="topic-section">
        <span class="topic-badge">MODULE 09 &bull; BIOPROCESS ENGINEERING</span>
        <h2 class="topic-title">9. Industrial Biotechnology: Bioreactor Aeration &amp; Mass Transfer</h2>
        <p>Industrial bioprocessing translates molecular biology constructs into large-scale commercial manufacturing of biopharmaceuticals, recombinant enzymes, and biofuels within monitored bioreactor systems.</p>

        <h3 class="sub-title">9.1 Gas-Liquid Mass Transfer &amp; The k<sub>L</sub>a Coefficient</h3>
        <p>Because oxygen exhibits low solubility in aqueous fermentation broths (~0.25 mM or ~8.0 mg/L at 25°C), oxygen transfer from sparged air bubbles to suspended cells is frequently the rate-limiting step in high-density aerobic fermentations:</p>

        <div class="formula-callout">
          <div class="formula-title">Oxygen Transfer Rate (OTR) &amp; Volumetric Mass Transfer Coefficient</div>
          $$\text{OTR} = k_L a (C^* - C_L)$$
          $$\text{OUR} = q_{O2} X$$
          At steady state without oxygen limitation: $\text{OTR} = \text{OUR}$, therefore:
          $$k_L a = \frac{q_{O2} X}{C^* - C_L}$$
          where:
          <br>• <strong>k<sub>L</sub></strong> is the liquid-film mass transfer coefficient (m/h).
          <br>• <strong>a</strong> is the specific gas-liquid interfacial area per unit broth volume (m<sup>2</sup>/m<sup>3</sup>).
          <br>• <strong>k<sub>L</sub>a</strong> is the combined volumetric oxygen transfer coefficient (h<sup>-1</sup>).
          <br>• <strong>C<sup>*</sup></strong> is the saturation dissolved oxygen concentration at the bubble interface (mg/L).
          <br>• <strong>C<sub>L</sub></strong> is the dissolved oxygen concentration in bulk liquid (mg/L).
          <br>• <strong>q<sub>O2</sub></strong> is the specific oxygen consumption rate of the organism (mg O<sub>2</sub> / g cells · h).
        </div>

        <h3 class="sub-title">9.2 Bioreactor Configurations &amp; Impeller Hydrodynamics</h3>
        <div class="table-responsive">
          <table class="scientific-table">
            <thead>
              <tr>
                <th>Bioreactor Type</th>
                <th>Agitation &amp; Mixing Mechanism</th>
                <th>Hydrodynamic Shear Level</th>
                <th>k<sub>L</sub>a Range (h<sup>-1</sup>)</th>
                <th>Primary Industrial Application</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Stirred-Tank Reactor (STR)</strong></td>
                <td>Mechanical motor driving Rushton disc turbines (radial flow) or marine impellers (axial flow).</td>
                <td>High (high shear stress near impeller blade tips).</td>
                <td>50 – 500 h<sup>-1</sup></td>
                <td>Robust bacterial and fungal fermentations (<em>E. coli</em>, <em>Pichia pastoris</em>, <em>Aspergillus niger</em>).</td>
              </tr>
              <tr>
                <td><strong>Airlift Loop Bioreactor</strong></td>
                <td>Pneumatic fluid circulation driven by density differences between sparged riser and unsparged downcomer.</td>
                <td>Low (zero mechanical moving parts in contact with fluid).</td>
                <td>20 – 120 h<sup>-1</sup></td>
                <td>Shear-sensitive mammalian CHO cell culture (monoclonal antibodies) and filamentous plant cell suspensions.</td>
              </tr>
              <tr>
                <td><strong>Packed-Bed Reactor</strong></td>
                <td>Continuous nutrient percolation through immobilized biocatalyst beads or hollow fibers.</td>
                <td>Very Low</td>
                <td>10 – 50 h<sup>-1</sup></td>
                <td>Continuous biotransformation with immobilized enzymes (e.g. glucose isomerase for high-fructose corn syrup).</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Examination Problem Box -->
        <div class="exam-box">
          <div class="exam-header">
            <h4 class="exam-title">Examination Challenge: Bioreactor Aeration &amp; Oxygen Demand</h4>
            <span class="exam-tag">Bioprocess Mass Transfer</span>
          </div>
          <div class="exam-question">
            <strong>Question:</strong> An aerobic culture of <em>E. coli</em> grows to a high cell density of X = 25 g dry weight/L. The specific oxygen consumption rate is q<sub>O2</sub> = 240 mg O<sub>2</sub> / (g cells · h). The oxygen saturation concentration is C<sup>*</sup> = 7.5 mg/L, and dissolved oxygen must not fall below a critical threshold of C<sub>L</sub> = 1.5 mg/L. Calculate the minimum volumetric mass transfer coefficient (k<sub>L</sub>a) required of the fermenter to prevent oxygen limitation.
          </div>
          <div class="exam-solution">
            <strong>Solution &amp; Rationale:</strong>
            <br>1. Calculate total Oxygen Uptake Rate (OUR) at this biomass density:
            <br><code>OUR = q<sub>O2</sub> × X = 240 mg/(g·h) × 25 g/L = <strong>6,000 mg O<sub>2</sub> / (L · h)</strong></code>.
            <br>2. Calculate the concentration driving force:
            <br><code>Driving Force = (C<sup>*</sup> - C<sub>L</sub>) = 7.5 mg/L - 1.5 mg/L = <strong>6.0 mg/L</strong></code>.
            <br>3. At steady state where OTR = OUR:
            <br><code>k<sub>L</sub>a × (C<sup>*</sup> - C<sub>L</sub>) = OUR</code>
            <br><code>k<sub>L</sub>a = OUR / (C<sup>*</sup> - C<sub>L</sub>) = 6,000 mg/(L·h) / 6.0 mg/L = <strong>1,000 h<sup>-1</sup></strong></code> (or 0.278 s<sup>-1</sup>).
            <br><em>Engineering Assessment:</em> Achieving a k<sub>L</sub>a of 1,000 h<sup>-1</sup> in pure air sparging requires extreme agitator power (P/V &gt; 10 kW/m<sup>3</sup>); in practice, bioprocess engineers enrich the sparge gas with pure oxygen (O<sub>2</sub> supplementation) to elevate C<sup>*</sup> and reduce required agitation power.
          </div>
        </div>

        <h4 style="margin:1rem 0 0.5rem 0; font-size:0.95rem; color:var(--text-main);">Foundational Literature &amp; Authoritative Textbooks:</h4>
        <ul class="ref-list">
          <li>Bailey, J. E., &amp; Ollis, D. F. (1986). <em>Biochemical Engineering Fundamentals</em> (2nd ed.). McGraw-Hill. ISBN: 978-0070032125.</li>
          <li>Doran, P. M. (2013). <em>Bioprocess Engineering Principles</em> (2nd ed.). Academic Press. ISBN: 978-0122208515.</li>
          <li>Shuler, M. L., Kargi, F., &amp; DeLisa, M. (2017). <em>Bioprocess Engineering: Basic Concepts</em> (3rd ed.). Prentice Hall. ISBN: 978-0137062706.</li>
        </ul>
      </article>

      <!-- SUBJECT 10: BIOSTATISTICS -->
      <article id="sec-biostats" class="topic-section">
        <span class="topic-badge">MODULE 10 &bull; EXPERIMENTAL DESIGN</span>
        <h2 class="topic-title">10. Biostatistics: Hypothesis Testing, T-Tests &amp; ANOVA</h2>
        <p>Biostatistics provides the mathematical rigor to separate authentic biological effects from random stochastic experimental noise, validating experimental hypotheses and ensuring scientific reproducibility.</p>

        <h3 class="sub-title">10.1 Statistical Hypothesis Testing &amp; Parametric Criteria</h3>
        <p>Scientific investigations evaluate competing statistical hypotheses: The <strong>Null Hypothesis (H<sub>0</sub>)</strong> posits that no real biological difference exists between experimental groups (any observed disparity arises from random sampling error). The <strong>Alternative Hypothesis (H<sub>1</sub>)</strong> posits a genuine treatment effect.</p>
        
        <div class="formula-callout">
          <div class="formula-title">Decision Matrix: Significance Level &amp; Statistical Errors</div>
          • <strong>Type I Error (α, False Positive):</strong> Rejecting H<sub>0</sub> when H<sub>0</sub> is true. Controlled by setting the significance threshold (typically α = 0.05).
          <br>• <strong>Type II Error (β, False Negative):</strong> Failing to reject H<sub>0</sub> when H<sub>0</sub> is false (missing a true biological effect).
          <br>• <strong>Statistical Power (1 - β):</strong> Probability of correctly rejecting a false null hypothesis (target ≥ 80%).
        </div>

        <h3 class="sub-title">10.2 Selection Guide: Student's t-Test vs Analysis of Variance (ANOVA)</h3>
        <p>Choosing the correct statistical test depends on the number of treatment groups, experimental design, and distribution normality:</p>
        <div class="table-responsive">
          <table class="scientific-table">
            <thead>
              <tr>
                <th>Statistical Test</th>
                <th>Experimental Design</th>
                <th>Mathematical Test Statistic</th>
                <th>Degrees of Freedom (df)</th>
                <th>Laboratory Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>One-Sample t-Test</strong></td>
                <td>Compares a single sample mean (x̄) against a known theoretical or reference value (µ<sub>0</sub>).</td>
                <td><code>t = (x̄ - µ<sub>0</sub>) / (s / √n)</code></td>
                <td><code>df = n - 1</code></td>
                <td>Verifying that an analytical micropipette dispenses exactly 100.0 µL of distilled water across 10 calibrations.</td>
              </tr>
              <tr>
                <td><strong>Two-Sample Independent t-Test</strong></td>
                <td>Compares means of two completely independent biological groups.</td>
                <td><code>t = (x̄<sub>1</sub> - x̄<sub>2</sub>) / √[ s<sub>p</sub><sup>2</sup>(1/n<sub>1</sub> + 1/n<sub>2</sub>) ]</code></td>
                <td><code>df = n<sub>1</sub> + n<sub>2</sub> - 2</code></td>
                <td>Comparing tumor volume between untreated control mice and kinase inhibitor-treated mice.</td>
              </tr>
              <tr>
                <td><strong>Paired Student's t-Test</strong></td>
                <td>Compares matched pairs (before and after treatment in the same biological subject).</td>
                <td><code>t = (d̄ - 0) / (s<sub>d</sub> / √n)</code></td>
                <td><code>df = n - 1</code></td>
                <td>Measuring patient blood glucose concentration immediately before and 2 hours after administering a novel insulin formulation.</td>
              </tr>
              <tr>
                <td><strong>One-Way ANOVA</strong></td>
                <td>Compares means across <strong>three or more</strong> independent groups without inflating Type I family-wise error.</td>
                <td><code>F = MS<sub>between</sub> / MS<sub>within</sub> = (SS<sub>between</sub>/df<sub>b</sub>) / (SS<sub>within</sub>/df<sub>w</sub>)</code></td>
                <td><code>df<sub>b</sub> = k - 1</code><br><code>df<sub>w</sub> = N - k</code></td>
                <td>Evaluating plant growth hormone response across 4 distinct concentration cohorts (Control, 10 nM, 50 nM, 250 nM IAA).</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Examination Problem Box -->
        <div class="exam-box">
          <div class="exam-header">
            <h4 class="exam-title">Examination Challenge: One-Way ANOVA F-Ratio Calculation</h4>
            <span class="exam-tag">Biostatistics Problem</span>
          </div>
          <div class="exam-question">
            <strong>Question:</strong> An investigator evaluates recombinant antibody yield across three different cell culture media (k = 3 groups; n = 5 replicates each; total N = 15). The analysis yields Between-Groups Sum of Squares SS<sub>between</sub> = 80.0, and Within-Groups (Error) Sum of Squares SS<sub>within</sub> = 96.0. Calculate the F-statistic and determine whether the media have a statistically significant effect at critical threshold F<sub>crit(2, 12, α=0.05)</sub> = 3.89.
          </div>
          <div class="exam-solution">
            <strong>Solution &amp; Rationale:</strong>
            <br>1. Calculate degrees of freedom:
            <br>• Between-groups df: <code>df<sub>b</sub> = k - 1 = 3 - 1 = <strong>2</strong></code>.
            <br>• Within-groups (error) df: <code>df<sub>w</sub> = N - k = 15 - 3 = <strong>12</strong></code>.
            <br>2. Calculate Mean Squares (MS = SS / df):
            <br>• <code>MS<sub>between</sub> = SS<sub>between</sub> / df<sub>b</sub> = 80.0 / 2 = <strong>40.0</strong></code>.
            <br>• <code>MS<sub>within</sub> = SS<sub>within</sub> / df<sub>w</sub> = 96.0 / 12 = <strong>8.0</strong></code>.
            <br>3. Compute the F-ratio:
            <br><code>F = MS<sub>between</sub> / MS<sub>within</sub> = 40.0 / 8.0 = <strong>5.00</strong></code>.
            <br>4. Statistical Conclusion:
            <br>Because <code>F<sub>calculated</sub> (5.00) &gt; F<sub>critical</sub> (3.89)</code> with <em>p</em> &lt; 0.05, we reject the null hypothesis (H<sub>0</sub>). Culture media choice exerts a statistically significant effect on antibody yield. Post-hoc Tukey HSD testing is performed to determine which pairwise media formulations differ.
          </div>
        </div>

        <h4 style="margin:1rem 0 0.5rem 0; font-size:0.95rem; color:var(--text-main);">Foundational Literature &amp; Authoritative Textbooks:</h4>
        <ul class="ref-list">
          <li>Zar, J. H. (2010). <em>Biostatistical Analysis</em> (5th ed.). Prentice Hall / Pearson. ISBN: 978-0131008465.</li>
          <li>Sokal, R. R., &amp; Rohlf, F. J. (2012). <em>Biometry: The Principles and Practice of Statistics in Biological Research</em> (4th ed.). W. H. Freeman. ISBN: 978-0716786047.</li>
          <li>Altman, D. G. (1990). <em>Practical Statistics for Medical Research</em>. Chapman and Hall/CRC. ISBN: 978-0412276309.</li>
        </ul>
      </article>
`;

fs.writeFileSync('test/temp_part2.html', part2, 'utf8');
console.log('temp_part2.html written.');
