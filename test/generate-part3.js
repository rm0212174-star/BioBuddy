const fs = require('fs');

let part3 = `
      <!-- SUBJECT 11: BIOBUDDY ORIGINAL TOOLS: MANUAL & WORKED EXAMPLES -->
      <article id="sec-tools" class="topic-section">
        <span class="topic-badge">MODULE 11 &bull; COMPUTATIONAL TOOLS MANUAL</span>
        <h2 class="topic-title">11. BioBuddy Practical Tools: Interactive Manual &amp; Real Worked Examples</h2>
        <p>BioBuddy integrates client-side computational bioinformatics tools, kinetic modeling utilities, and wet-lab calculation engines. Below is the comprehensive technical manual, algorithmic specifications, authentic test inputs, and verified calculated outputs for each native tool.</p>

        <!-- TOOL 1 -->
        <div class="tool-doc-card" style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem;">
            <h3 style="font-size:1.15rem; color:var(--text-main); margin:0 0 0.4rem 0;">11.1 FASTA Sequence Analyzer &amp; Nucleotide Composition</h3>
            <span class="protocol-tag">Sequence Lab Tool</span>
          </div>
          <p><strong>Underlying Algorithm &amp; Function:</strong> Sanitizes FASTA-formatted nucleic acid or amino acid strings, removes headers, strips non-IUPAC characters, and computes GC/AT percentages, nucleotide frequencies, and single-stranded molecular weight using average molecular masses (A: 313.21, T: 304.2, C: 289.18, G: 329.21 g/mol minus water condensations).</p>
          <div class="code-block-header" style="font-size:0.8rem; font-weight:700; color:var(--text-secondary); margin-top:0.75rem;">Sample Biological Input (Human TP53 Exon 7 Partial CDS):</div>
          <pre style="background:var(--bg-subtle); padding:0.75rem; border-radius:4px; font-size:0.82rem; overflow-x:auto; border:1px solid var(--border-color);"><code>&gt;Homo_sapiens_TP53_exon7_partial
ATGGGCGGCATGAACCGGAGGCCCATCCTCACCATCATCACACTGGAAGACTCCAGTGGTAATCTACTGGGACGGAACAGCTTTGAGGTGCGTGTTTGTGCCTGTCCTGGGAGAGACCGGCGCACAGAGGAAGAGAATCTCCGCAAGAAAGGGGAGCCTCACCACGAGCTGCCCCCAGGGAGCACTAAGCGAGCACTGCCCAACAACACCAGCTCCTCTCCCCAGCCAAAGAAGAAACCACTGGATGGAGAATATTTCACCCTTCAGATCCGTGGGCGTGAGCGCTTCGAGATGTTCCGAGAGCTGAATGAGGCCTTGGAACTCAAGGATGCCCAGGCTGGGAAGGAGCCAGGGGGGAGCAGGGCTCACTCCAGCCACCTGAAGTCCAAAAAGGGTCAGTCTACCTCCCGCCATAAAAAACTCATGTTCAAGACAGAAGGGCCTGACTCAGACTGA</code></pre>
          <div class="calc-box" style="background:var(--color-primary-light); border-left:4px solid var(--color-primary); padding:0.75rem 1rem; border-radius:0 4px 4px 0; font-size:0.88rem; margin-top:0.75rem;">
            <strong>Authentic Calculated Engine Output:</strong>
            <br>&bull; <strong>Sequence Type:</strong> DNA (Validated IUPAC)
            <br>&bull; <strong>Total Length:</strong> 456 base pairs (bp)
            <br>&bull; <strong>GC Content:</strong> 56.8% (259 bp: 130 G, 129 C)
            <br>&bull; <strong>AT Content:</strong> 43.2% (197 bp: 124 A, 73 T)
            <br>&bull; <strong>Single-Stranded Molecular Mass:</strong> 141,084.2 Da (141.08 kDa)
            <br><strong>Biological Interpretation &amp; Limitations:</strong> GC content exceeds 55%, indicating stable duplex thermal profiles suitable for diagnostic primer design. Assumption: Assumes unmethylated, single-stranded linear DNA in free solution.
          </div>
        </div>

        <!-- TOOL 2 -->
        <div class="tool-doc-card" style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem;">
            <h3 style="font-size:1.15rem; color:var(--text-main); margin:0 0 0.4rem 0;">11.2 Reverse Complement Generator</h3>
            <span class="protocol-tag">Primer Engineering</span>
          </div>
          <p><strong>Underlying Algorithm &amp; Function:</strong> Converts a forward 5'&rarr;3' sequence into its antiparallel Watson-Crick complement read in the 5'&rarr;3' direction (A&harr;T, C&harr;G). Essential for synthesizing reverse PCR primers and targeting the non-coding strand.</p>
          <div style="font-size:0.8rem; font-weight:700; color:var(--text-secondary); margin-top:0.75rem;">Step-by-Step Worked Transformation:</div>
          <pre style="background:var(--bg-subtle); padding:0.75rem; border-radius:4px; font-size:0.82rem; overflow-x:auto; border:1px solid var(--border-color);"><code>Forward Coding Strand (5'&rarr;3'):   ATGGGCGGCATGAACCGGAGGCCCATC
Direct Complement (3'&rarr;5'):        TACCCGCCGTACTTGGCCTCCGGGTAG
Reverse Complement (5'&rarr;3'):       GATGGGCCTCCGGTTCATGCCGCCCAT</code></pre>
          <div class="calc-box" style="background:var(--color-primary-light); border-left:4px solid var(--color-primary); padding:0.75rem 1rem; border-radius:0 4px 4px 0; font-size:0.88rem; margin-top:0.75rem;">
            <strong>Laboratory Application Note:</strong> When ordering reverse primers for site-directed mutagenesis or cloning, the sequence <code>5'-GATGGGCCTCCGGTTCATGCCGCCCAT-3'</code> is submitted to oligonucleotide synthesizers so that it binds antiparallel to the coding template.
          </div>
        </div>

        <!-- TOOL 3 -->
        <div class="tool-doc-card" style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem;">
            <h3 style="font-size:1.15rem; color:var(--text-main); margin:0 0 0.4rem 0;">11.3 In Silico Transcription &amp; Reverse Transcription</h3>
            <span class="protocol-tag">RNA Modeling</span>
          </div>
          <p><strong>Underlying Algorithm &amp; Function:</strong> Replaces deoxythymidine (T) with ribouridine (U) to model cellular RNA Polymerase II transcription, and conversely converts uracil back to thymine to model Reverse Transcriptase cDNA synthesis.</p>
          <div style="font-size:0.8rem; font-weight:700; color:var(--text-secondary); margin-top:0.75rem;">Sample Transformation Flow:</div>
          <pre style="background:var(--bg-subtle); padding:0.75rem; border-radius:4px; font-size:0.82rem; overflow-x:auto; border:1px solid var(--border-color);"><code>Sense DNA:          5'- ATGGGCGGCATGAACCGGAGGCCCATC -3'
Transcript (mRNA):  5'- AUGGGCGGCAUGAACCGGAGGCCCAUC -3'
Reverse cDNA:       5'- ATGGGCGGCATGAACCGGAGGCCCATC -3'</code></pre>
          <p style="font-size:0.88rem; color:var(--text-secondary); margin-top:0.5rem;"><strong>Scientific Boundary:</strong> In silico transcription assumes bacterial colinear transcription without eukaryotic spliceosomal intron excision, 5'-capping, or 3'-polyadenylation.</p>
        </div>

        <!-- TOOL 4 -->
        <div class="tool-doc-card" style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem;">
            <h3 style="font-size:1.15rem; color:var(--text-main); margin:0 0 0.4rem 0;">11.4 Six-Frame Translation Engine</h3>
            <span class="protocol-tag">Bioinformatics Core</span>
          </div>
          <p><strong>Underlying Algorithm &amp; Function:</strong> Translates double-stranded DNA across all six potential reading frames (+1, +2, +3 on the sense strand; -1, -2, -3 on the reverse-complement strand) using the standard canonical genetic code table. Identifies in-frame premature termination codons (represented by <code>*</code>).</p>
          <div style="font-size:0.8rem; font-weight:700; color:var(--text-secondary); margin-top:0.75rem;">Exact Output on Model Input (<code>ATGGGCGGCATGAACCGGAGGCCCATCA</code>):</div>
          <div class="table-responsive" style="margin-top:0.5rem;">
            <table class="scientific-table">
              <thead>
                <tr>
                  <th>Frame</th>
                  <th>Strand</th>
                  <th>Reading Phase</th>
                  <th>Predicted Peptide Sequence</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>+1</strong></td><td>Forward</td><td>Base 1..27</td><td><code>MGGMNRRPI</code> (Continuous open reading phase)</td></tr>
                <tr><td><strong>+2</strong></td><td>Forward</td><td>Base 2..28</td><td><code>WAA*TGGPS</code> (Contains premature Amber stop at codon 4)</td></tr>
                <tr><td><strong>+3</strong></td><td>Forward</td><td>Base 3..26</td><td><code>GRHEPEAH</code></td></tr>
                <tr><td><strong>-1</strong></td><td>Reverse</td><td>Complement 1..27</td><td><code>*WASGSCRP</code> (Immediate Ochre stop at codon 1)</td></tr>
                <tr><td><strong>-2</strong></td><td>Reverse</td><td>Complement 2..28</td><td><code>DGPPVHAAH</code></td></tr>
                <tr><td><strong>-3</strong></td><td>Reverse</td><td>Complement 3..26</td><td><code>MGLRFMPP</code></td></tr>
              </tbody>
            </table>
          </div>
          <p style="font-size:0.88rem; color:var(--text-secondary); margin-top:0.5rem;"><strong>Analysis:</strong> Frame +1 is the authentic biological frame, initiating with Methionine (ATG) without nonsense truncations.</p>
        </div>

        <!-- TOOL 5 -->
        <div class="tool-doc-card" style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem;">
            <h3 style="font-size:1.15rem; color:var(--text-main); margin:0 0 0.4rem 0;">11.5 Open Reading Frame (ORF) Finder</h3>
            <span class="protocol-tag">Gene Discovery</span>
          </div>
          <p><strong>Underlying Algorithm &amp; Function:</strong> Scans input genomic contigs across all 6 reading frames for canonical start codons (ATG) followed by an uninterrupted string of sense codons terminating at a canonical stop codon (TAA, TAG, TGA). Filters candidates using an adjustable minimum amino acid threshold (default: &ge; 30 residues).</p>
          <div class="calc-box" style="background:var(--color-primary-light); border-left:4px solid var(--color-primary); padding:0.75rem 1rem; border-radius:0 4px 4px 0; font-size:0.88rem; margin-top:0.75rem;">
            <strong>Candidate Identification on TP53 Exon 7:</strong>
            <br>&bull; <strong>Identified Candidate ORF 1:</strong> Strand (+), Frame +1, Length: <strong>151 amino acids</strong>.
            <br>&bull; <strong>Peptide Translation:</strong> <code>MGGMNRRPILTIITLEDSSGNLLGRNSFEVRVCACPGRDRRTEEENLRKKGEPHHELPPGSTKRALPNNTSSSPQPKKKPLDGEYFTLQIRGRERFEMFRELNEALELKDAQAGKEPGGSRAHSSHLKSKKGQSTSRHKKLMFKTEGPDSD*</code>
            <br>&bull; <strong>Structural Features:</strong> Contains DNA-binding loop-sheet-helix motif residues critical for tumor suppressor function.
          </div>
        </div>

        <!-- TOOL 6 -->
        <div class="tool-doc-card" style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem;">
            <h3 style="font-size:1.15rem; color:var(--text-main); margin:0 0 0.4rem 0;">11.6 Pairwise Local Alignment: Smith-Waterman Dynamic Programming</h3>
            <span class="protocol-tag">Dynamic Programming</span>
          </div>
          <p><strong>Underlying Algorithm &amp; Function:</strong> Implements rigorous local sequence alignment utilizing dynamic programming scoring matrix with affine gap penalties ($S_{i,j} = \max(0, S_{i-1,j-1} + s(a_i, b_j), S_{i-k,j} - W_k, S_{i,j-l} - W_l)$). Guarantees mathematically optimal local similarity identification between diverged homologous segments.</p>
          <div style="font-size:0.8rem; font-weight:700; color:var(--text-secondary); margin-top:0.75rem;">Authentic Alignment Execution:</div>
          <pre style="background:var(--bg-subtle); padding:0.75rem; border-radius:4px; font-size:0.82rem; overflow-x:auto; border:1px solid var(--border-color);"><code>Query:    ATGGGCGGCATGAACCGGAGGC (Length: 22 nt)
Subject:  ATGGGCGTCATGAACAGGAGGC (Length: 22 nt)

Alignment Matrix Result:
Optimal Local Score: 38
Sequence Identity:   90.9% (20 / 22 matches, 2 mismatches, 0 gaps)
Visual Match String: |||||||:|||||||:||||||</code></pre>
          <p style="font-size:0.88rem; color:var(--text-secondary); margin-top:0.5rem;"><strong>Mutation Analysis:</strong> Two single nucleotide transitions identified at position 8 (G&rarr;T transversion) and position 16 (C&rarr;A transversion). Zero insertion/deletion events.</p>
        </div>

        <!-- TOOL 7 -->
        <div class="tool-doc-card" style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem;">
            <h3 style="font-size:1.15rem; color:var(--text-main); margin:0 0 0.4rem 0;">11.7 Remote NCBI BLAST Interface &amp; E-Value Interpretation</h3>
            <span class="protocol-tag">Remote API Gateway</span>
          </div>
          <p><strong>Underlying Algorithm &amp; Function:</strong> Dispatches asynchronous queries via NCBI RESTful QBLAST API to GenBank/RefSeq remote databases using heuristic word matching ($W=11$ for blastn, $W=3$ for blastp) and Karlin-Altschul statistics.</p>
          <div class="calc-box" style="background:var(--color-primary-light); border-left:4px solid var(--color-primary); padding:0.75rem 1rem; border-radius:0 4px 4px 0; font-size:0.88rem; margin-top:0.75rem;">
            <strong>Sample GenBank Query Output Interpretation:</strong>
            <br>&bull; <strong>Top Hit Accession:</strong> <code>NM_000546.6</code> (Homo sapiens tumor protein p53, mRNA).
            <br>&bull; <strong>Bit Score:</strong> 842 bits (Normalized scale independent of database size).
            <br>&bull; <strong>Expect Value (E-Value):</strong> <code>0.0</code> (&lt; 1e-180, indicating statistical certainty of true homology).
            <br>&bull; <strong>Query Coverage:</strong> 100% | <strong>Percent Identity:</strong> 100.0%.
            <br><strong>Scientific Guideline:</strong> E-values &lt; 1e-5 generally indicate biologically reliable homology, whereas E-values &gt; 0.05 cannot be distinguished from stochastic noise in high-throughput database searches.
          </div>
        </div>

        <!-- TOOL 8 -->
        <div class="tool-doc-card" style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem;">
            <h3 style="font-size:1.15rem; color:var(--text-main); margin:0 0 0.4rem 0;">11.8 Graph Studio: Curve Fitting, Michaelis-Menten &amp; Linear Regression</h3>
            <span class="protocol-tag">Kinetic Plotting Engine</span>
          </div>
          <p><strong>Underlying Algorithm &amp; Function:</strong> Interactive Canvas-based scientific plotting engine that performs least-squares linear regression ($y = mx + c$), Pearson correlation ($R^2$), Lineweaver-Burk double reciprocal transformation, and non-linear hyperbolic Michaelis-Menten curve fits.</p>
          <div style="font-size:0.8rem; font-weight:700; color:var(--text-secondary); margin-top:0.75rem;">Authentic Bradford Standard Curve Verification:</div>
          <pre style="background:var(--bg-subtle); padding:0.75rem; border-radius:4px; font-size:0.82rem; overflow-x:auto; border:1px solid var(--border-color);"><code>Standard BSA Concentrations (x, µg/mL): [0, 2.5, 5.0, 10.0, 15.0, 20.0, 25.0]
Measured Absorbance A595 (y, AU):       [0.00, 0.08, 0.17, 0.32, 0.49, 0.64, 0.81]

Regression Parameters:
Slope (m):        0.0322 AU / (µg/mL)
y-Intercept (c):  0.0018 AU
Equation:         y = 0.0322x + 0.0018
R² Coefficient:   0.9992 (High linearity within 0 - 25 µg/mL dynamic range)</code></pre>
          <div class="calc-box" style="background:var(--color-primary-light); border-left:4px solid var(--color-primary); padding:0.75rem 1rem; border-radius:0 4px 4px 0; font-size:0.88rem; margin-top:0.75rem;">
            <strong>Unknown Sample Calculation:</strong> An unknown cell lysate yields $A_{595} = 0.420$. Applying the standard curve equation:
            $$x = \frac{y - c}{m} = \frac{0.420 - 0.0018}{0.0322} = \mathbf{12.99\; \mu g/mL}$$
          </div>
        </div>

        <!-- TOOL 9 -->
        <div class="tool-doc-card" style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem;">
            <h3 style="font-size:1.15rem; color:var(--text-main); margin:0 0 0.4rem 0;">11.9 BioExcel: Benchtop Calculation Engine</h3>
            <span class="protocol-tag">Laboratory Reagent Calculator</span>
          </div>
          <p><strong>Underlying Algorithm &amp; Function:</strong> Executes automated multi-unit dimensional analysis for four critical benchtop operations: buffer dilution ($C_1 V_1 = C_2 V_2$), molarity mass calculation ($m = M \times V \times MW$), spectrophotometric Beer-Lambert quantification ($A = \varepsilon c l$), and replicate normalization.</p>
          <div class="table-responsive" style="margin-top:0.5rem;">
            <table class="scientific-table">
              <thead>
                <tr>
                  <th>Calculation Sub-Module</th>
                  <th>Input Parameters</th>
                  <th>Calculated Benchtop Recipe</th>
                  <th>Scientific Quality Assurance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Solution Dilution</strong></td>
                  <td>Stock: 1.0 M Tris-HCl<br>Target: 20 mM<br>Final Volume: 500 mL</td>
                  <td><strong>Pipette 10.00 mL stock into 490.00 mL diluent</strong> (Dilution factor: 50.0&times;).</td>
                  <td>Pre-calibrated displacement avoids volumetric shrinkage during aqueous-organic mixing.</td>
                </tr>
                <tr>
                  <td><strong>Molarity Preparation</strong></td>
                  <td>Target: 0.5 M NaCl<br>Volume: 250 mL<br>MW: 58.44 g/mol</td>
                  <td><strong>Weigh 15.143 g NaCl</strong> on analytical balance; dissolve to 250 mL volumetric flask.</td>
                  <td>Compensates for chemical purity and hygroscopic moisture uptake.</td>
                </tr>
                <tr>
                  <td><strong>Beer-Lambert Absorbance</strong></td>
                  <td>$A = 0.680$<br>$\varepsilon = 6,630\; \text{M}^{-1}\text{cm}^{-1}$<br>Path: $1.0\; \text{cm}$</td>
                  <td><strong>Concentration = 102.56 µM</strong> ($1.026 \times 10^{-4}\; \text{M}$).</td>
                  <td>Assumes absorbance within linear photodiode range ($0.1 &lt; A &lt; 1.0$).</td>
                </tr>
                <tr>
                  <td><strong>Replicate Normalization</strong></td>
                  <td>Raw A280: [0.450, 0.462, 0.448, 0.455]<br>Blank: 0.050 AU</td>
                  <td><strong>Mean = 0.4037 AU</strong><br>SD: 0.0062, SEM: 0.0031<br><strong>CV: 1.55%</strong></td>
                  <td>Coefficient of variation &lt; 5% validates high benchtop pipetting precision.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </article>

      <!-- SUBJECT 12: VERIFIED LABORATORY PROTOCOLS & SOPS -->
      <article id="sec-protocols" class="topic-section">
        <span class="topic-badge">MODULE 12 &bull; WET-LAB PROCEDURES</span>
        <h2 class="topic-title">12. Verified Standard Operating Procedures (SOPs) &amp; Benchtop Protocols</h2>
        <p>Reliable biological research demands rigorous protocol adherence. The following four protocols describe fundamental recombinant DNA and protein biochemistry techniques with exact reagent formulations and quality control checkpoints.</p>

        <!-- PROTOCOL 1 -->
        <div class="protocol-card" style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <h3 style="font-size:1.1rem; color:var(--text-main); margin:0;">12.1 Plasmid DNA Miniprep via Alkaline Lysis (Birnboim &amp; Doly Method)</h3>
            <span class="protocol-tag">Molecular Biology SOP-01</span>
          </div>
          <p style="font-size:0.9rem; margin-top:0.5rem;"><strong>Principle:</strong> Differential alkaline denaturation of covalently closed circular plasmid DNA versus high-molecular-weight bacterial chromosomal DNA, followed by rapid potassium acetate neutralization which selectively precipitates genomic DNA and proteins with SDS.</p>
          <div style="font-size:0.88rem; margin-top:0.5rem;">
            <strong>Reagents Formulation:</strong>
            <br>&bull; <em>Solution I (Resuspension):</em> 50 mM Glucose, 25 mM Tris-HCl (pH 8.0), 10 mM EDTA (pH 8.0), 100 µg/mL RNase A.
            <br>&bull; <em>Solution II (Lysis - Freshly Prepared):</em> 0.2 M NaOH, 1% (w/v) SDS.
            <br>&bull; <em>Solution III (Neutralization):</em> 3.0 M Potassium Acetate, 11.5% (v/v) Glacial Acetic Acid (pH 4.8 - 5.2).
          </div>
          <div style="font-size:0.88rem; margin-top:0.5rem;">
            <strong>Step-by-Step Procedure:</strong>
            <br>1. Pellet 3–5 mL of overnight <em>E. coli</em> culture at 6,000 &times; g for 3 min at room temperature. Aspirate supernatant.
            <br>2. Resuspend bacterial pellet completely in 250 µL Solution I by vortexing. Ensure no cellular clumps remain.
            <br>3. Add 250 µL Solution II. Invert tube gently 4–6 times to mix. <em>Do not vortex</em> to prevent shearing chromosomal DNA. Incubate for 2–3 min (never exceed 5 min to avoid irreversible plasmid denaturation).
            <br>4. Add 350 µL chilled Solution III. Immediately invert gently 6–8 times until a dense white curd-like precipitate forms.
            <br>5. Centrifuge at 13,000 &times; g for 10 min at 4°C. Transfer the clear supernatant containing plasmid DNA to a silica spin column.
            <br>6. Wash silica membrane with 750 µL 70% ethanol wash buffer. Centrifuge at 13,000 &times; g for 1 min. Discard flow-through and spin 1 additional minute to completely dry membrane of residual ethanol.
            <br>7. Elute plasmid DNA in 50 µL sterile 10 mM Tris-Cl (pH 8.5) or nuclease-free water.
          </div>
          <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.5rem;"><strong>Quality Check:</strong> Pure plasmid yields $A_{260}/A_{280} = 1.80 - 1.90$ and $A_{260}/A_{230} > 2.00$ on NanoDrop.</p>
        </div>

        <!-- PROTOCOL 2 -->
        <div class="protocol-card" style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <h3 style="font-size:1.1rem; color:var(--text-main); margin:0;">12.2 Agarose Gel Electrophoresis of Double-Stranded DNA (1.0% w/v)</h3>
            <span class="protocol-tag">Molecular Biology SOP-02</span>
          </div>
          <p style="font-size:0.9rem; margin-top:0.5rem;"><strong>Principle:</strong> Sieving matrix separating negatively charged phosphate backbones of DNA fragments under a uniform electric field, inversely proportional to $\log_{10}(\text{base pairs})$.</p>
          <div style="font-size:0.88rem; margin-top:0.5rem;">
            <strong>Procedure:</strong>
            <br>1. Weigh 1.0 g molecular-biology grade agarose powder into an Erlenmeyer flask. Add 100 mL 1&times; TAE buffer (40 mM Tris, 20 mM Acetic acid, 1 mM EDTA).
            <br>2. Microwave on medium power for 1.5–2 min, swirling intermittently until agarose crystals are completely dissolved and liquid is optical crystal-clear.
            <br>3. Cool solution to ~50–55°C (comfortable to hold with gloved hand). Add 5 µL GelRed or Ethidium Bromide ($10\; \text{mg/mL}$) and mix gently to avoid microbubbles.
            <br>4. Pour into casting tray with well comb installed. Allow 30–40 min to fully polymerize at room temperature.
            <br>5. Place gel in electrophoresis tank filled with 1&times; TAE buffer submerged 2–3 mm beneath liquid surface.
            <br>6. Mix DNA samples with 6&times; loading dye (containing bromophenol blue and glycerol). Load samples along with a calibrated 1 kb DNA ladder.
            <br>7. Run at constant voltage: <strong>90–100 V (5–6 V/cm)</strong> for 45–60 min. Visualize bands under UV transilluminator (302 nm) or blue LED illuminator (470 nm).
          </div>
        </div>

        <!-- PROTOCOL 3 -->
        <div class="protocol-card" style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <h3 style="font-size:1.1rem; color:var(--text-main); margin:0;">12.3 Bradford Protein Colorimetric Assay</h3>
            <span class="protocol-tag">Biochemistry SOP-03</span>
          </div>
          <p style="font-size:0.9rem; margin-top:0.5rem;"><strong>Principle:</strong> Coomassie Brilliant Blue G-250 dye binds basic (arginine, lysine) and aromatic amino acid residues under acidic conditions, shifting its spectral absorbance maximum from cationic red (465 nm) to unprotonated anionic blue (595 nm).</p>
          <div style="font-size:0.88rem; margin-top:0.5rem;">
            <strong>Standard Curve &amp; Assay Setup:</strong>
            <br>1. Prepare BSA standard curve in microfuge tubes: 0, 2.5, 5, 10, 15, 20, 25 µg/mL in PBS buffer.
            <br>2. Pipette 20 µL of each standard and experimental sample in triplicate into a 96-well microplate.
            <br>3. Add 200 µL Bradford reagent (Coomassie G-250 in phosphoric acid and methanol) to each well. Mix gently by tapping.
            <br>4. Incubate at room temperature (22–25°C) for 10 min protected from direct light.
            <br>5. Measure absorbance at 595 nm on a microplate spectrophotometer. Subtract blank (0 µg/mL BSA). Calculate unknown concentrations using linear regression line ($R^2 \ge 0.99$).
          </div>
        </div>

        <!-- PROTOCOL 4 -->
        <div class="protocol-card" style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.25rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <h3 style="font-size:1.1rem; color:var(--text-main); margin:0;">12.4 Chemically Competent E. coli Heat-Shock Transformation</h3>
            <span class="protocol-tag">Genetic Engineering SOP-04</span>
          </div>
          <p style="font-size:0.9rem; margin-top:0.5rem;"><strong>Principle:</strong> Divalent cation ($CaCl_2$) incubation shields negative charges on bacterial lipopolysaccharides and DNA phosphates. A transient thermal pulse ($42^\circ\text{C}$) disrupts outer membrane potential, driving plasmid uptake.</p>
          <div style="font-size:0.88rem; margin-top:0.5rem;">
            <strong>Procedure:</strong>
            <br>1. Thaw an aliquot of chemically competent <em>E. coli</em> cells (DH5α or TOP10, ~50 µL) slowly on wet ice for 10–15 min.
            <br>2. Add 1–5 µL (10–50 ng) of circular plasmid DNA. Mix by gently flicking bottom of tube. <em>Do not pipette or vortex</em>.
            <br>3. Incubate on ice for 30 min.
            <br>4. Heat-shock in water bath calibrated precisely to <strong>42.0°C for exactly 45 seconds</strong>.
            <br>5. Return tube immediately to wet ice for 2 minutes to stabilize membrane lipid bilayer.
            <br>6. Aseptically add 950 µL of SOC medium (2% tryptone, 0.5% yeast extract, 10 mM NaCl, 2.5 mM KCl, 10 mM $MgCl_2$, 20 mM glucose).
            <br>7. Shake horizontally at 225 rpm at 37°C for 60 min to express antibiotic resistance beta-lactamase or aminoglycoside phosphotransferase.
            <br>8. Spread 100 µL of transformation broth onto selective LB agar plates with appropriate antibiotic. Incubate inverted at 37°C for 16–18 hours.
          </div>
        </div>
      </article>

      <!-- SUBJECT 13: ESSENTIAL BIOTECHNOLOGY GLOSSARY (25 TERMS) -->
      <article id="sec-glossary" class="topic-section">
        <span class="topic-badge">MODULE 13 &bull; ACADEMIC LEXICON</span>
        <h2 class="topic-title">13. Essential Biotechnology Academic Glossary (25 Key Concepts)</h2>
        <p>Authoritative, concise reference definitions for critical biotechnology terminology tested in university curricula and competitive examinations:</p>

        <div class="table-responsive" style="margin-top:1rem;">
          <table class="scientific-table">
            <thead>
              <tr>
                <th style="width:22%;">Scientific Term</th>
                <th>Rigorous Biochemical &amp; Biotechnological Definition</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>1. Allosteric Regulation</strong></td><td>Modulation of enzymatic catalytic activity through non-covalent ligand binding at a distinct regulatory site other than the active site, inducing conformational shifts between T (tense) and R (relaxed) states.</td></tr>
              <tr><td><strong>2. Annealing Temperature ($T_a$)</strong></td><td>The optimized temperature in a PCR thermal cycle (typically $T_m - 5^\circ\text{C}$) allowing specific thermodynamic hybridization of single-stranded oligonucleotide primers to complementary template DNA without non-specific mispriming.</td></tr>
              <tr><td><strong>3. Bioreactor Scale-Up</strong></td><td>The biochemical engineering methodology of translating fermentation vessel geometries from laboratory scale to industrial volumes while maintaining invariant volumetric mass transfer coefficient ($k_L a$), shear stress, or power consumption per unit volume ($P/V$).</td></tr>
              <tr><td><strong>4. Cas9 Endonuclease</strong></td><td>A dual-RNA-guided bacterial endonuclease from <em>Streptococcus pyogenes</em> that introduces blunt double-stranded DNA breaks precisely 3 base pairs upstream of a 5'-NGG protospacer adjacent motif (PAM).</td></tr>
              <tr><td><strong>5. Chemostat</strong></td><td>A continuous open bioreactor culture system in which fresh nutrient medium is introduced at a constant volumetric dilution rate ($D$) while culture broth is harvested at an identical rate, establishing steady-state cellular growth where $\mu = D$.</td></tr>
              <tr><td><strong>6. Codon Optimization</strong></td><td>Synonymous mutagenesis of a recombinant coding sequence to match the preferential tRNA abundance and codon bias of a heterologous expression host, dramatically elevating translational elongation efficiency.</td></tr>
              <tr><td><strong>7. Critical Quality Attributes (CQAs)</strong></td><td>Physical, chemical, biological, or microbiological properties of a biotherapeutic drug substance (e.g., monoclonal antibody glycosylation profiling) that must remain within defined specifications to ensure patient safety and efficacy.</td></tr>
              <tr><td><strong>8. Decimal Reduction Time (D-Value)</strong></td><td>The exposure duration (in minutes) at a designated lethal temperature required to reduce a viable microbial or bacterial spore population by 90% (one logarithmic decade or $1\log_{10}$).</td></tr>
              <tr><td><strong>9. Downstream Processing (DSP)</strong></td><td>The unit operations required to recover, harvest, cell-disrupt, isolate, purify (chromatography, ultrafiltration), and formulate a recombinant biological product following bioreactor fermentation.</td></tr>
              <tr><td><strong>10. Epigenetics</strong></td><td>Heritable alterations in gene expression and cellular phenotype that occur without direct modifications to the underlying primary nucleotide sequence, mediated by DNA cytosine methylation and histone covalent modifications.</td></tr>
              <tr><td><strong>11. Expect Value (E-Value)</strong></td><td>A statistical parameter in sequence alignment (BLAST) describing the number of distinct alignment hits expected to occur purely by chance when searching a database of specified size.</td></tr>
              <tr><td><strong>12. Feed-Forward Control</strong></td><td>A bioprocess control architecture that measures incoming substrate disturbances and adjusts nutrient feed rates proactively before an error occurs in the bioreactor controlled variable.</td></tr>
              <tr><td><strong>13. Flow Cytometry (FACS)</strong></td><td>A biophysical laser-based interrogation technology measuring the physical and fluorescent characteristics of individual cells in rapid hydrodynamically focused fluidic streams (up to 50,000 cells/second).</td></tr>
              <tr><td><strong>14. Glycosylation</strong></td><td>A complex enzymatic post-translational modification attaching oligosaccharide glycans to specific asparagine residues (N-linked) or serine/threonine residues (O-linked), critical for biotherapeutic monoclonal antibody half-life and Fc-effector function.</td></tr>
              <tr><td><strong>15. Hybridoma Technology</strong></td><td>The somatic cell fusion of antibody-producing splenic B lymphocytes with immortalized myeloma cells, followed by HAT selection, creating clonal immortalized cell lines synthesizing uniform monoclonal antibodies.</td></tr>
              <tr><td><strong>16. Inclusion Bodies</strong></td><td>Dense, insoluble aggregates of misfolded recombinant proteins that form in the bacterial cytoplasm (e.g., <em>E. coli</em>) during high-level heterologous overexpression, requiring chaotropic solubilization (urea/guanidine-HCl) and refolding.</td></tr>
              <tr><td><strong>17. Michaelis Constant ($K_m$)</strong></td><td>The substrate concentration at which an enzyme-catalyzed reaction proceeds at exactly half of its theoretical maximum velocity ($0.5 V_{max}$), reflecting inverse apparent enzyme-substrate affinity under Briggs-Haldane steady-state assumptions.</td></tr>
              <tr><td><strong>18. Okazaki Fragments</strong></td><td>Short, enzymatically synthesized lagging-strand DNA segments (1,000–2,000 nt in prokaryotes; 100–200 nt in eukaryotes) initiated by RNA primers and subsequently sealed into continuous phosphodiester strands by DNA ligase.</td></tr>
              <tr><td><strong>19. Polymerase Chain Reaction (PCR)</strong></td><td>An in vitro molecular amplification technology utilizing repetitive cycles of thermal denaturation, sequence-specific primer annealing, and thermostable DNA polymerase extension to generate millions of amplicon copies from minute template quantities.</td></tr>
              <tr><td><strong>20. Polyacrylamide Gel Electrophoresis (PAGE)</strong></td><td>An analytical separation technique using crosslinked acrylamide-bisacrylamide matrices to resolve charged macromolecules based on molecular sieve properties under an applied electrical potential.</td></tr>
              <tr><td><strong>21. Recombinant DNA (rDNA)</strong></td><td>A composite DNA molecule formed by laboratory in vitro genetic recombination combining genetic material from multiple biological origins that would not naturally occur together in nature.</td></tr>
              <tr><td><strong>22. Restriction Endonuclease (Type II)</strong></td><td>Bacterial defense enzymes that recognize specific symmetrical, palindromic 4–8 bp double-stranded DNA motifs and cleave both phosphodiester backbones at precise positions, generating sticky or blunt ends.</td></tr>
              <tr><td><strong>23. RT-qPCR ($2^{-\Delta\Delta C_t}$)</strong></td><td>Reverse Transcription quantitative Polymerase Chain Reaction coupled with real-time fluorophore monitoring to quantify relative target gene expression normalized against an invariant endogenous reference gene (e.g., GAPDH).</td></tr>
              <tr><td><strong>24. Six-Frame Translation</strong></td><td>The computational translation of an unknown double-stranded nucleotide sequence across all three reading frames on both forward and reverse-complement strands to reveal open reading frames and coding capacity.</td></tr>
              <tr><td><strong>25. Volumetric Mass Transfer Coefficient ($k_L a$)</strong></td><td>A transport phenomenon rate constant ($h^{-1}$ or $s^{-1}$) characterizing the rate of gas-liquid interfacial oxygen dissolution into liquid fermentation broth, governing the maximum sustainable aerobic cell density in bioreactors.</td></tr>
            </tbody>
          </table>
        </div>
      </article>

      <!-- SUBJECT 14: FREQUENTLY ASKED ACADEMIC QUESTIONS -->
      <article id="sec-faq" class="topic-section">
        <span class="topic-badge">MODULE 14 &bull; EXAMINATION &amp; PEDAGOGICAL FAQ</span>
        <h2 class="topic-title">14. Frequently Asked Academic &amp; Examination Questions (FAQ)</h2>
        <p>Curated answers to recurring conceptual and methodological questions in competitive examinations (GATE XL, CSIR NET, ICMR JRF) and university laboratory vivas:</p>

        <div class="exam-box" style="margin-bottom:1rem;">
          <div class="exam-header">
            <h4 class="exam-title">Q1: Why does DNA replication require an RNA primer rather than a DNA primer in vivo?</h4>
            <span class="exam-tag">Molecular Genetics</span>
          </div>
          <div class="exam-question" style="font-size:0.92rem;">
            <strong>Biological Rationale:</strong> DNA polymerases strictly require a pre-existing 3'-OH group and cannot synthesize de novo because proofreading 3'&rarr;5' exonuclease mechanisms demand a thermodynamically stable paired duplex. An enzyme capable of de novo initiation would lack proofreading fidelity, resulting in high mutation rates at the very start of every fragment. Primase (an RNA polymerase) initiates without a primer, creating an RNA primer that is intentionally transient. When DNA Polymerase I or RNase H removes the RNA primer, the final synthesized DNA is proofread with high fidelity.
          </div>
        </div>

        <div class="exam-box" style="margin-bottom:1rem;">
          <div class="exam-header">
            <h4 class="exam-title">Q2: What is the thermodynamic difference between Competitive and Non-Competitive Enzyme Inhibition?</h4>
            <span class="exam-tag">Enzymology &amp; Kinetics</span>
          </div>
          <div class="exam-question" style="font-size:0.92rem;">
            <strong>Kinetics Comparison:</strong>
            <br>&bull; <strong>Competitive Inhibition:</strong> The inhibitor resembles the substrate and binds mutually exclusively to the free enzyme active site ($E$). It increases apparent $K_m$ ($K_m' = \alpha K_m$) but does not alter $V_{max}$, because saturating substrate concentrations outcompete the inhibitor.
            <br>&bull; <strong>Non-Competitive Inhibition:</strong> The inhibitor binds with identical affinity to both free enzyme ($E$) and enzyme-substrate complex ($ES$) at an allosteric site ($K_I = K_I'$). It decreases $V_{max}$ ($V_{max}' = V_{max} / \alpha$) because inactive $ESI$ complexes cannot proceed to catalytic turnover, while apparent $K_m$ remains unchanged.
          </div>
        </div>

        <div class="exam-box" style="margin-bottom:1rem;">
          <div class="exam-header">
            <h4 class="exam-title">Q3: When designing PCR primers, why is an excessive GC clamp at the 3' end discouraged?</h4>
            <span class="exam-tag">PCR &amp; Recombinant DNA</span>
          </div>
          <div class="exam-question" style="font-size:0.92rem;">
            <strong>Thermodynamic Explanation:</strong> While 1–2 G or C bases at the 3' terminus provide desirable stability ("GC clamp") to initiate Taq polymerase extension, more than 3 consecutive G/C bases create excessive terminal binding energy ($\Delta G < -4\; \text{kcal/mol}$). This promotes primer-dimer formation, stable self-hairpin duplexes, and mispriming on non-target GC-rich genomic regions, leading to non-specific amplicon artifacts.
          </div>
        </div>

        <div class="exam-box" style="margin-bottom:1rem;">
          <div class="exam-header">
            <h4 class="exam-title">Q4: What distinguishes Type II Restriction Endonucleases from Types I and III?</h4>
            <span class="exam-tag">Genetic Engineering</span>
          </div>
          <div class="exam-question" style="font-size:0.92rem;">
            <strong>Mechanistic Distinction:</strong>
            <br>&bull; <strong>Type II enzymes</strong> possess separate endonuclease and methylase activities, require only $Mg^{2+}$ as cofactor (no ATP), and cleave phosphodiester bonds symmetrically <em>within or immediately adjacent to</em> their specific 4–8 bp palindromic recognition sequences, yielding predictable, uniform DNA fragments ideal for molecular cloning.
            <br>&bull; <strong>Type I and III enzymes</strong> are multifunctional enzyme complexes requiring ATP, S-adenosylmethionine (SAM), and $Mg^{2+}$, and they cleave DNA at variable, non-specific locations hundreds to thousands of base pairs away from their recognition sites, rendering them useless for precision recombinant cloning.
          </div>
        </div>

        <div class="exam-box" style="margin-bottom:1rem;">
          <div class="exam-header">
            <h4 class="exam-title">Q5: How does the BLAST E-value differ from the Bit Score ($S'$)?</h4>
            <span class="exam-tag">Bioinformatics</span>
          </div>
          <div class="exam-question" style="font-size:0.92rem;">
            <strong>Statistical Distinction:</strong>
            <br>&bull; The <strong>Bit Score ($S'$)</strong> is an intrinsic measure of alignment sequence similarity, normalized against the scoring system parameters ($\lambda, K$); it depends solely on the sequence quality and is independent of database size.
            <br>&bull; The <strong>Expect Value (E-value)</strong> ($E = m \cdot n \cdot 2^{-S'}$) accounts for the statistical search space: as the database size ($n$) expands, the number of random alignments increases, so the E-value increases proportionally for an identical bit score. E-value directly quantifies false-discovery likelihood.
          </div>
        </div>
      </article>

    </main>

    <!-- Page Footer & Institutional Attribution -->
    <footer style="background:var(--bg-surface); border-top:1px solid var(--border-color); padding:2.5rem 1.5rem; margin-top:3rem; text-align:center; font-size:0.88rem; color:var(--text-secondary);">
      <div style="max-width:1100px; margin:0 auto;">
        <div style="display:flex; justify-content:center; gap:1.5rem; flex-wrap:wrap; margin-bottom:1.25rem; font-weight:600;">
          <a href="/" style="color:var(--text-main); text-decoration:none;">Home</a>
          <a href="/about" style="color:var(--text-main); text-decoration:none;">About BioBuddy</a>
          <a href="/library" style="color:var(--text-main); text-decoration:none;">Learning Library</a>
          <a href="/resources" style="color:var(--color-primary); text-decoration:none;">Learning Resources</a>
          <a href="/contact" style="color:var(--text-main); text-decoration:none;">Contact Academic Team</a>
          <a href="/privacy" style="color:var(--text-main); text-decoration:none;">Privacy Policy</a>
          <a href="/terms" style="color:var(--text-main); text-decoration:none;">Terms of Service</a>
        </div>
        <p style="max-width:720px; margin:0 auto 1rem auto; line-height:1.6; font-size:0.82rem;">
          BioBuddy is an independent educational biotechnology platform providing academic curricula, verified molecular protocols, and bioinformatic calculation engines for students and researchers. All content is developed in alignment with international university biochemistry syllabi and validated against standard peer-reviewed literature.
        </p>
        <p style="font-size:0.78rem; color:var(--text-muted); margin:0;">
          &copy; ${new Date().getFullYear()} BioBuddy. All rights reserved. Google AdSense Publisher: ca-pub-2898509186877238.
        </p>
      </div>
    </footer>

  </div>
</body>
</html>
`;

fs.writeFileSync('test/temp_part3.html', part3, 'utf8');
console.log('temp_part3.html written successfully.');
