const fs = require('fs');

let part1 = `
      <!-- SUBJECT 1: MOLECULAR BIOLOGY -->
      <article id="sec-molbio" class="topic-section">
        <span class="topic-badge">MODULE 01 &bull; CORE CURRICULUM</span>
        <h2 class="topic-title">1. Molecular Biology: Central Dogma &amp; Genomic Mechanics</h2>
        <p>The molecular biology curriculum investigates the mechanistic fidelity of genetic information storage, replication, transcriptional expression, and translational synthesis across prokaryotic and eukaryotic systems.</p>
        
        <h3 class="sub-title">1.1 Replisome Architecture &amp; Replication Dynamics</h3>
        <p>In prokaryotes (<em>Escherichia coli</em>), bidirectional replication initiates at the 245 bp <strong>oriC</strong> locus. Initial melting is catalyzed by DnaA oligomers binding five 9-mer consensus repeats, bending DNA and opening three AT-rich 13-mer tandem repeats. <strong>DnaB helicase</strong> (a homohexameric 5'→3' unwinding motor) is loaded by DnaC. Positive superhelical tension generated ahead of the fork is relieved by <strong>DNA Gyrase</strong> (Type II topoisomerase). <strong>DnaG primase</strong> synthesizes short 10–12 nucleotide RNA primers. <strong>DNA Polymerase III holoenzyme</strong>—tethered to the template by the dimeric β-sliding clamp and loaded by the γ-complex clamp loader—catalyzes processive 5'→3' phosphodiester bond synthesis at an elongation speed exceeding 1,000 nucleotides/second/fork.</p>
        
        <p>Because template strands are antiparallel (5'→3' and 3'→5'), the leading strand is synthesized continuously towards the fork, while the lagging strand is synthesized discontinuously away from the fork as a series of <strong>Okazaki fragments</strong> (1,000–2,000 nt in bacteria; 100–200 nt in eukaryotes). The classic <em>Trombone Model</em> demonstrates how lagging strand looping physically coordinates both core polymerases within a single dimeric or trimeric replisome machine. Okazaki fragment maturation in bacteria is executed by <strong>DNA Polymerase I</strong>, which uses its unique 5'→3' exonuclease domain to remove RNA primers while synthesizing replacement DNA (nick translation), followed by <strong>DNA Ligase</strong> sealing the remaining phosphodiester nick via NAD<sup>+</sup> hydrolysis.</p>

        <div class="formula-callout">
          <div class="formula-title">Replication Polymerase Fidelity Cascade</div>
          Overall Error Frequency = (Active Site Base Selection ~10<sup>-5</sup>) × (3'→5' Exonucleolytic Proofreading ~10<sup>-2</sup>) × (Post-Replicative Mismatch Repair ~10<sup>-3</sup>) ≈ <strong>10<sup>-10</sup> errors per synthesized base pair</strong>.
        </div>

        <h3 class="sub-title">1.2 Eukaryotic Transcription &amp; Pre-mRNA Processing</h3>
        <p>Eukaryotes compartmentalize transcription within the nucleus using three distinct RNA Polymerases:</p>
        <div class="table-responsive">
          <table class="scientific-table">
            <thead>
              <tr>
                <th>Enzyme</th>
                <th>Subcellular Location</th>
                <th>Primary RNA Transcripts</th>
                <th>Inhibitor Sensitivity (α-Amanitin)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>RNA Polymerase I</strong></td>
                <td>Nucleolus</td>
                <td>28S, 18S, and 5.8S pre-ribosomal RNA (pre-rRNA)</td>
                <td>Completely insensitive</td>
              </tr>
              <tr>
                <td><strong>RNA Polymerase II</strong></td>
                <td>Nucleoplasm</td>
                <td>Pre-mRNA, long non-coding RNAs (lncRNAs), snRNAs (U1, U2, U4, U5), microRNAs</td>
                <td>Extremely sensitive (inhibited at &lt;1 µg/mL)</td>
              </tr>
              <tr>
                <td><strong>RNA Polymerase III</strong></td>
                <td>Nucleoplasm</td>
                <td>Transfer RNAs (tRNAs), 5S rRNA, U6 snRNA, 7SL RNA</td>
                <td>Moderately sensitive (inhibited at high concentrations ~10–100 µg/mL)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>Pre-mRNA synthesized by RNA Pol II undergoes three cotranscriptional modifications essential for stability, nuclear export, and translation initiation:</p>
        <ol>
          <li><strong>5' 7-Methylguanosine (m<sup>7</sup>G) Capping:</strong> A 5'-to-5' triphosphate bridge linked by dimeric capping enzymes (RNA triphosphatase, guanylyltransferase, and (guanine-N7)-methyltransferase) protects nascent transcripts from 5' exonucleolytic decay and serves as the binding platform for the eukaryotic translation initiation factor eIF4E.</li>
          <li><strong>Splicing via the Major Spliceosome:</strong> Five small nuclear ribonucleoprotein particles (snRNPs U1, U2, U4, U5, U6) plus auxiliary proteins recognize invariant splice motifs: the 5' splice donor (GU), the branch point adenosine (located 20–50 nt upstream of the 3' end), the polypyrimidine tract, and the 3' splice acceptor (AG). Two consecutive transesterification reactions excise the intron as a branched lariat and covalently join the flanking exons.</li>
          <li><strong>3' Cleavage &amp; Polyadenylation:</strong> The cleavage and polyadenylation specificity factor (CPSF) and cleavage stimulation factor (CstF) recognize the consensus hexanucleotide <code>5'-AAUAAA-3'</code>. Endonucleolytic cleavage occurs 10–30 nt downstream, followed by template-independent addition of a 200–250 adenine tail by Poly(A) Polymerase (PAP).</li>
        </ol>

        <!-- Examination Problem Box -->
        <div class="exam-box">
          <div class="exam-header">
            <h4 class="exam-title">Examination Challenge: CSIR-NET &amp; GATE XL Problem</h4>
            <span class="exam-tag">Molecular Genetics Problem</span>
          </div>
          <div class="exam-question">
            <strong>Question:</strong> An antibiotic inhibitor binds to the β-subunit of prokaryotic RNA polymerase, blocking the formation of the first phosphodiester bond. It has zero effect on eukaryotic RNA polymerases I, II, or III. Identify this drug and calculate how many molecules of ATP are hydrolyzed when a 300-amino acid protein is synthesized in <em>E. coli</em> assuming 2 ATP-equivalents consumed per tRNA charging, 1 GTP per EF-Tu delivery, and 1 GTP per EF-G translocation.
          </div>
          <div class="exam-solution">
            <strong>Solution &amp; Rationale:</strong>
            <br>1. The antibiotic is <strong>Rifampicin</strong> (or Rifampin). It physically obstructs the path of the nascent elongating RNA transcript when it reaches 2–3 nucleotides in length without inhibiting eukaryotic RNA polymerases.
            <br>2. For a 300-amino acid polypeptide:
            <br>• tRNA charging (Aminoacyl-tRNA synthetase): 300 aa × 2 high-energy phosphate bonds (ATP → AMP + PP<sub>i</sub> → 2 P<sub>i</sub>) = <strong>600 ATP equivalents</strong>.
            <br>• Initiation complex formation (IF-2): <strong>1 GTP</strong>.
            <br>• Elongation: 299 peptide bonds. Each round consumes 1 GTP for EF-Tu codon verification and 1 GTP for EF-G ribosome translocation = 299 × 2 = <strong>598 GTP</strong>.
            <br>• Termination (RF-3): <strong>1 GTP</strong>.
            <br>• Total High-Energy Phosphate Bonds Consumed = 600 + 1 + 598 + 1 = <strong>1,200 high-energy equivalents (~4 ATP/GTP per peptide bond)</strong>.
          </div>
        </div>

        <h4 style="margin:1rem 0 0.5rem 0; font-size:0.95rem; color:var(--text-main);">Foundational Literature &amp; Authoritative Textbooks:</h4>
        <ul class="ref-list">
          <li>Watson, J. D., Baker, T. A., Bell, S. P., Gann, A., Levine, M., &amp; Losick, R. (2013). <em>Molecular Biology of the Gene</em> (7th ed.). Cold Spring Harbor Laboratory Press / Pearson. ISBN: 978-0321762436.</li>
          <li>Alberts, B., Heald, R., Johnson, A., Morgan, D., Raff, M., Roberts, K., &amp; Walter, P. (2022). <em>Molecular Biology of the Cell</em> (7th ed.). W. W. Norton &amp; Company. ISBN: 978-0393884821.</li>
          <li>Meselson, M., &amp; Stahl, F. W. (1958). The replication of DNA in Escherichia coli. <em>Proc Natl Acad Sci USA</em>, 44(7), 671–682. PMID: 16590258.</li>
        </ul>
      </article>

      <!-- SUBJECT 2: BIOCHEMISTRY & ENZYMOLOGY -->
      <article id="sec-biochem" class="topic-section">
        <span class="topic-badge">MODULE 02 &bull; ENZYMATIC KINETICS</span>
        <h2 class="topic-title">2. Biochemistry &amp; Michaelis-Menten Enzyme Kinetics</h2>
        <p>Enzymes accelerate chemical transformation rates by factors of 10<sup>6</sup> to 10<sup>17</sup> by selectively stabilizing the transition state (&Dagger;) of the reaction, reducing the Gibbs free energy of activation (&Delta;G<sup>&Dagger;</sup>) without altering the equilibrium constant (K<sub>eq</sub>) or overall standard free energy (&Delta;G&deg;).</p>

        <h3 class="sub-title">2.1 The Steady-State Derivation &amp; Kinetic Constants</h3>
        <p>For a single-substrate enzymatic reaction: <code>E + S ⇌ ES → E + P</code> with forward and reverse rate constants k<sub>1</sub>, k<sub>-1</sub>, and catalytic turnover k<sub>2</sub> (k<sub>cat</sub>), the Briggs-Haldane steady-state approximation assumes that the concentration of the enzyme-substrate complex [ES] remains essentially constant over the initial measurement window (d[ES]/dt = 0):</p>

        <div class="formula-callout">
          <div class="formula-title">Michaelis-Menten Equation &amp; Fundamental Parameters</div>
          $$v_0 = \\frac{V_{max} [S]}{K_m + [S]}$$
          where:
          <br>• <strong>V<sub>max</sub> = k<sub>cat</sub> [E]<sub>total</sub></strong> (Maximal theoretical catalytic velocity at saturating substrate concentration).
          <br>• <strong>K<sub>m</sub> = (k<sub>-1</sub> + k<sub>cat</sub>) / k<sub>1</sub></strong> (Substrate concentration at which initial velocity v<sub>0</sub> = 0.5 V<sub>max</sub>). It reflects the apparent affinity of the enzyme for its substrate (lower K<sub>m</sub> indicates higher affinity).
          <br>• <strong>Catalytic Efficiency = k<sub>cat</sub> / K<sub>m</sub></strong> (Second-order rate constant with an upper diffusion-controlled ceiling of 10<sup>8</sup> to 10<sup>9</sup> M<sup>-1</sup> s<sup>-1</sup>, achieved by "catalytically perfect" enzymes such as catalase, carbonic anhydrase, and triosephosphate isomerase).
        </div>

        <h3 class="sub-title">2.2 Linearization Models &amp; Quantitative Reversible Inhibition</h3>
        <p>Because non-linear hyperbolic plots make manual determination of V<sub>max</sub> and K<sub>m</sub> imprecise, linearization transformations are employed:</p>
        <ul>
          <li><strong>Lineweaver-Burk (Double Reciprocal):</strong> <code>1/v<sub>0</sub> = (K<sub>m</sub> / V<sub>max</sub>) × (1/[S]) + 1/V<sub>max</sub></code>. Plotting 1/v<sub>0</sub> versus 1/[S] yields a straight line with slope = K<sub>m</sub>/V<sub>max</sub>, y-intercept = 1/V<sub>max</sub>, and x-intercept = -1/K<sub>m</sub>.</li>
          <li><strong>Eadie-Hofstee:</strong> <code>v<sub>0</sub> = -K<sub>m</sub> × (v<sub>0</sub> / [S]) + V<sub>max</sub></code>. Less sensitive to distortion from low substrate concentration errors.</li>
        </ul>

        <div class="table-responsive">
          <table class="scientific-table">
            <thead>
              <tr>
                <th>Inhibition Type</th>
                <th>Inhibitor Binding Site</th>
                <th>Effect on Apparent K<sub>m</sub></th>
                <th>Effect on Apparent V<sub>max</sub></th>
                <th>Lineweaver-Burk Intersection</th>
                <th>Biochemical Counter-Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Competitive</strong></td>
                <td>Free enzyme (E) active site directly (competes with substrate S)</td>
                <td>Increases (K<sub>m,app</sub> = α K<sub>m</sub>)</td>
                <td>Unchanged (V<sub>max,app</sub> = V<sub>max</sub>)</td>
                <td>Intersect exactly on the y-axis (1/V<sub>max</sub> is constant)</td>
                <td>Overcome by vastly increasing substrate concentration [S]. (Example: Statins inhibiting HMG-CoA reductase).</td>
              </tr>
              <tr>
                <td><strong>Non-Competitive (Pure)</strong></td>
                <td>Allosteric site on both free enzyme (E) and ES complex with equal affinity (K<sub>I</sub> = K'<sub>I</sub>)</td>
                <td>Unchanged (K<sub>m,app</sub> = K<sub>m</sub>)</td>
                <td>Decreases (V<sub>max,app</sub> = V<sub>max</sub> / α)</td>
                <td>Intersect exactly on the negative x-axis (-1/K<sub>m</sub> is constant)</td>
                <td>Cannot be overcome by increasing [S]. (Example: Cyanide inhibiting cytochrome c oxidase).</td>
              </tr>
              <tr>
                <td><strong>Uncompetitive</strong></td>
                <td>Binds exclusively to the enzyme-substrate complex (ES)</td>
                <td>Decreases by factor α'</td>
                <td>Decreases by factor α'</td>
                <td>Parallel lines (equal slope K<sub>m</sub>/V<sub>max</sub>; no intersection on axes)</td>
                <td>Inhibitor binds tighter as [S] increases. (Example: Glyphosate inhibiting EPSP synthase in plants).</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Examination Problem Box -->
        <div class="exam-box">
          <div class="exam-header">
            <h4 class="exam-title">Examination Challenge: Enzymology Quantitative Analysis</h4>
            <span class="exam-tag">Kinetic Mathematics</span>
          </div>
          <div class="exam-question">
            <strong>Question:</strong> An enzyme with K<sub>m</sub> = 2.0 mM and V<sub>max</sub> = 100 µmol/(min·mg protein) is assayed at a substrate concentration of [S] = 6.0 mM. A competitive inhibitor with K<sub>I</sub> = 1.0 mM is added at a concentration of [I] = 3.0 mM. Calculate the initial reaction velocity (v<sub>0</sub>) in the presence of this inhibitor.
          </div>
          <div class="exam-solution">
            <strong>Solution &amp; Rationale:</strong>
            <br>1. Calculate the competitive inhibition expansion factor α:
            <br><code>α = 1 + ([I] / K<sub>I</sub>) = 1 + (3.0 mM / 1.0 mM) = 1 + 3 = <strong>4.0</strong></code>.
            <br>2. Calculate the apparent Michaelis constant (K<sub>m,app</sub>):
            <br><code>K<sub>m,app</sub> = α × K<sub>m</sub> = 4.0 × 2.0 mM = <strong>8.0 mM</strong></code>.
            <br>3. Because competitive inhibitors do not change maximal velocity: <code>V<sub>max,app</sub> = V<sub>max</sub> = 100 µmol/(min·mg)</code>.
            <br>4. Substitute into the Michaelis-Menten equation:
            <br><code>v<sub>0</sub> = (V<sub>max</sub> × [S]) / (K<sub>m,app</sub> + [S]) = (100 × 6.0) / (8.0 + 6.0) = 600 / 14.0 ≈ <strong>42.86 µmol/(min·mg protein)</strong></code>.
            <br>(In the absence of inhibitor, v<sub>0</sub> was (100 × 6) / (2 + 6) = 75 µmol/(min·mg), confirming significant competitive inhibition).
          </div>
        </div>

        <h4 style="margin:1rem 0 0.5rem 0; font-size:0.95rem; color:var(--text-main);">Foundational Literature &amp; Authoritative Textbooks:</h4>
        <ul class="ref-list">
          <li>Nelson, D. L., &amp; Cox, M. M. (2021). <em>Lehninger Principles of Biochemistry</em> (8th ed.). W. H. Freeman / Macmillan Learning. ISBN: 978-1319228002.</li>
          <li>Michaelis, L., &amp; Menten, M. L. (1913). Die Kinetik der Invertinwirkung. <em>Biochemische Zeitschrift</em>, 49, 333–369.</li>
          <li>Cornish-Bowden, A. (2012). <em>Fundamentals of Enzyme Kinetics</em> (4th ed.). Wiley-Blackwell. ISBN: 978-3527330744.</li>
        </ul>
      </article>

      <!-- SUBJECT 3: GENETICS & EPIGENETICS -->
      <article id="sec-genetics" class="topic-section">
        <span class="topic-badge">MODULE 03 &bull; INHERITANCE PATTERNS</span>
        <h2 class="topic-title">3. Genetics: Mendelian Laws, Recombination &amp; Epigenetics</h2>
        <p>Classical genetics investigates chromosomal segregation, genetic linkage mapping, and recombination frequencies, while modern epigenetics explores heritable alterations in gene expression occurring independently of alterations in the underlying nucleotide sequence.</p>

        <h3 class="sub-title">3.1 Chromosome Mapping &amp; Three-Point Testcross Mechanics</h3>
        <p>Genes located on the same chromosome do not assort independently unless separated by 50 or more centimorgans (cM). In a trihybrid three-point testcross (e.g. crossing a heterozygous trihybrid <code>AaBbCc</code> with a homozygous recessive tester <code>aabbcc</code>), eight phenotypic progeny classes are produced in reciprocal pairs:</p>
        <ul>
          <li><strong>Parental (Non-Crossover) Classes (2 classes):</strong> Always the two most frequent phenotypic categories in the offspring. They reveal the original chromosomal coupling phase (cis vs trans arrangement) of the trihybrid parent.</li>
          <li><strong>Double Crossover (DCO) Classes (2 classes):</strong> Always the two rarest phenotypic categories resulting from simultaneous crossovers in both adjacent genetic intervals. Comparing DCO phenotypes to parental phenotypes immediately identifies the <strong>gene in the middle</strong> (the middle gene allele is swapped relative to the parental configuration).</li>
          <li><strong>Single Crossover (SCO) Classes (4 classes):</strong> Intermediate frequencies representing single recombination events across Interval I or Interval II.</li>
        </ul>

        <div class="formula-callout">
          <div class="formula-title">Linkage Map Distance, Coincidence &amp; Interference Formulations</div>
          • <strong>Map Distance (cM)</strong> = [ (Total Recombinants in interval + All DCO progeny) / Total Progeny ] × 100%
          <br>• <strong>Coefficient of Coincidence (C)</strong> = (Observed Number of DCO Progeny) / (Expected Number of DCO Progeny)
          <br>• <strong>Positive Chromosomal Interference (I)</strong> = 1 - C (Measures the degree to which a crossover in one interval physically suppresses the occurrence of a second crossover nearby).
        </div>

        <h3 class="sub-title">3.2 Epigenetic Mechanisms: Methylation &amp; Histone Tail Modifications</h3>
        <p>Epigenetic regulation controls chromatin compaction and transcriptional competence without changing DNA sequence:</p>
        <div class="table-responsive">
          <table class="scientific-table">
            <thead>
              <tr>
                <th>Epigenetic Mark</th>
                <th>Catalytic Enzyme Group</th>
                <th>Chromatin Conformation</th>
                <th>Transcriptional Effect</th>
                <th>Biological Paradigm</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>DNA Cytosine Methylation (5mC)</strong></td>
                <td>DNA Methyltransferases (DNMT1 maintenance; DNMT3A/3B de novo)</td>
                <td>Condensed Heterochromatin (recruits MeCP2, HDACs, and HP1)</td>
                <td>Transcriptional Silencing</td>
                <td>Genomic imprinting (e.g. <em>IGF2/H19</em> locus), X-chromosome inactivation (Barr body formation via <em>Xist</em> lncRNA).</td>
              </tr>
              <tr>
                <td><strong>Histone Lysine Acetylation</strong></td>
                <td>Histone Acetyltransferases (HATs, e.g. p300/CBP)</td>
                <td>Open, accessible Euchromatin (neutralizes positive charge on lysine ε-amino group)</td>
                <td>Transcriptional Activation</td>
                <td>Promoter unwinding allowing TFIID and RNA Pol II access to TATA box. Reversed by Histone Deacetylases (HDACs).</td>
              </tr>
              <tr>
                <td><strong>H3K4 Trimethylation (H3K4me3)</strong></td>
                <td>Trithorax group (TrxG) methyltransferases</td>
                <td>Open Euchromatin</td>
                <td>Active Gene Promoters</td>
                <td>Hallmark of active transcription initiation sites across mammalian development.</td>
              </tr>
              <tr>
                <td><strong>H3K27 Trimethylation (H3K27me3)</strong></td>
                <td>Polycomb Repressive Complex 2 (PRC2 / EZH2)</td>
                <td>Facultative Heterochromatin</td>
                <td>Developmental Silencing</td>
                <td>Hox gene repression preventing homeotic body segment transformation during embryogenesis.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Examination Problem Box -->
        <div class="exam-box">
          <div class="exam-header">
            <h4 class="exam-title">Examination Challenge: Three-Point Testcross Mapping</h4>
            <span class="exam-tag">Genetic Linkage Calculation</span>
          </div>
          <div class="exam-question">
            <strong>Question:</strong> In <em>Drosophila melanogaster</em>, a testcross involving female flies heterozygous for three linked recessive mutations (<em>sc</em>, scute; <em>ec</em>, echinus; <em>vg</em>, vestigial) produces 1,000 progeny with the following phenotypic counts:
            <br>• Wild type (+++): 410 &bull; <em>sc ec vg</em>: 410
            <br>• <em>sc</em> ++: 65 &bull; + <em>ec vg</em>: 65
            <br>• <em>sc ec</em> +: 22 &bull; ++ <em>vg</em>: 22
            <br>• <em>sc</em> + <em>vg</em>: 3 &bull; + <em>ec</em> +: 3
            <br>Determine the correct gene order, map distances between the loci, and chromosomal interference.
          </div>
          <div class="exam-solution">
            <strong>Solution &amp; Rationale:</strong>
            <br>1. <strong>Identify Parental vs DCO Classes:</strong>
            <br>• Parental (most frequent): <code>+++</code> (410) and <code>sc ec vg</code> (410). Total = 820.
            <br>• Double Crossover (DCO, rarest): <code>sc + vg</code> (3) and <code>+ ec +</code> (3). Total = 6.
            <br>2. <strong>Determine Gene Order:</strong> Compare parental (+++) with DCO (sc + vg). Note that alleles <em>sc</em> and <em>vg</em> changed together relative to <em>ec</em>. Therefore, <strong>ec is in the middle</strong>! Correct chromosomal order is <code>sc — ec — vg</code>.
            <br>3. <strong>Calculate Map Distances:</strong>
            <br>• Interval 1 (<em>sc — ec</em> recombinants): Classes showing single recombination between <em>sc</em> and <em>ec</em> are <code>sc ++</code> (65) and <code>+ ec vg</code> (65) plus DCO (6).
            <br><code>Distance(sc — ec) = [(65 + 65 + 6) / 1,000] × 100% = 136 / 1,000 = <strong>13.6 cM</strong></code>.
            <br>• Interval 2 (<em>ec — vg</em> recombinants): Classes showing single recombination between <em>ec</em> and <em>vg</em> are <code>sc ec +</code> (22) and <code>++ vg</code> (22) plus DCO (6).
            <br><code>Distance(ec — vg) = [(22 + 22 + 6) / 1,000] × 100% = 50 / 1,000 = <strong>5.0 cM</strong></code>.
            <br>• Total Map Distance (<em>sc — vg</em>) = 13.6 + 5.0 = <strong>18.6 cM</strong>.
            <br>4. <strong>Calculate Coefficient of Coincidence (C) &amp; Interference (I):</strong>
            <br>• Expected DCO frequency = <code>0.136 × 0.050 × 1,000 = 6.8 progeny</code>.
            <br>• <code>C = Observed DCO / Expected DCO = 6 / 6.8 ≈ <strong>0.882</strong></code>.
            <br>• <code>Interference (I) = 1 - C = 1 - 0.882 = <strong>0.118 (11.8% interference)</strong></code>.
          </div>
        </div>

        <h4 style="margin:1rem 0 0.5rem 0; font-size:0.95rem; color:var(--text-main);">Foundational Literature &amp; Authoritative Textbooks:</h4>
        <ul class="ref-list">
          <li>Griffiths, A. J. F., Doebley, J., Peichel, C., &amp; Wassarman, D. A. (2020). <em>Introduction to Genetic Analysis</em> (12th ed.). W. H. Freeman. ISBN: 978-1319114787.</li>
          <li>Sturtevant, A. H. (1913). The linear arrangement of six sex-linked factors in Drosophila, as shown by their mode of association. <em>Journal of Experimental Zoology</em>, 14(1), 43–59.</li>
          <li>Allis, C. D., &amp; Jenuwein, T. (2016). The molecular hallmarks of epigenetic control. <em>Nature Reviews Genetics</em>, 17(8), 487–500. PMID: 27346142.</li>
        </ul>
      </article>

      <!-- SUBJECT 4: CELL BIOLOGY -->
      <article id="sec-cellbio" class="topic-section">
        <span class="topic-badge">MODULE 04 &bull; CELLULAR REGULATION</span>
        <h2 class="topic-title">4. Cell Biology: Checkpoints &amp; Apoptosis Pathways</h2>
        <p>Cellular integrity relies on coordinated signal transduction cascades that arrest cell division upon DNA damage, coordinate organelle transport, and execute programmed cell death when structural lesions exceed repair capacity.</p>

        <h3 class="sub-title">4.1 Eukaryotic Cell Cycle Engine &amp; Molecular Checkpoints</h3>
        <p>Cell cycle progression is driven by heterodimeric serine/threonine kinases consisting of a catalytic <strong>Cyclin-Dependent Kinase (CDK)</strong> and an activating regulatory <strong>Cyclin</strong> subunit whose cellular concentrations oscillate through ubiquitin-mediated proteasomal degradation (via APC/C and SCF E3 ligases):</p>
        <ul>
          <li><strong>G<sub>1</sub> Progression (Cyclin D – CDK4/6):</strong> Extracellular mitogens activate Ras-MAPK signaling, upregulating Cyclin D. Cyclin D-CDK4/6 partially phosphorylates the tumor suppressor <strong>Retinoblastoma protein (pRb)</strong>.</li>
          <li><strong>G<sub>1</sub>/S Transition (Restriction Point, Cyclin E – CDK2):</strong> Hyperphosphorylation of pRb releases the <strong>E2F transcription factor</strong>, which enters the nucleus and activates genes required for DNA synthesis (including DNA Pol α, ribonucleotide reductase, and Cyclin E).</li>
          <li><strong>S-Phase Replication (Cyclin A – CDK2):</strong> Phosphorylates Cdc6 and origin recognition factors, triggering replication initiation and preventing origin re-licensing in the same cycle.</li>
          <li><strong>G<sub>2</sub>/M Transition (Cyclin B – CDK1 / MPF):</strong> Inactive Wee1 kinase phosphorylates CDK1 (inhibitory Tyr15), while CAK kinase phosphorylates Thr161 (activating). At the G<sub>2</sub>/M boundary, <strong>Cdc25 phosphatase</strong> dephosphorylates Tyr15, abruptly activating MPF (Mitosis Promoting Factor) to drive nuclear envelope breakdown, chromosome condensation, and spindle assembly.</li>
        </ul>

        <div class="formula-callout">
          <div class="formula-title">The p53 DNA Damage Checkpoint Circuit</div>
          DNA Double-Strand Breaks → <strong>ATM Kinase</strong> activation → Phosphorylates <strong>Chk2</strong> and <strong>p53</strong> at Ser15 → Disrupts MDM2 E3-ubiquitin ligase binding → Stabilized p53 tetramers activate transcription of <strong>p21<sup>CIP1/WAF1</sup></strong> (CDK inhibitor) → Binds and arrests Cyclin E-CDK2 and Cyclin D-CDK4/6 → G<sub>1</sub> arrest for repair. If unrepairable → p53 upregulates pro-apoptotic <strong>BAX</strong> and <strong>PUMA</strong>.
        </div>

        <h3 class="sub-title">4.2 Apoptosis: Intrinsic Mitochondrial vs Extrinsic Death Receptor Pathways</h3>
        <p>Programmed cell death (apoptosis) dismantles the cell cleanly without cell membrane rupture or inflammation, in sharp contrast to traumatic necrosis:</p>
        <div class="table-responsive">
          <table class="scientific-table">
            <thead>
              <tr>
                <th>Apoptotic Feature</th>
                <th>Intrinsic (Mitochondrial) Pathway</th>
                <th>Extrinsic (Death Receptor) Pathway</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Primary Initiating Stimuli</strong></td>
                <td>DNA damage, oxidative stress, oncogene activation, withdrawal of survival growth factors, ER stress.</td>
                <td>Extracellular death ligands binding cell surface receptors (FasL → FasR/CD95; TNF-α → TNFR1; TRAIL → DR4/DR5).</td>
              </tr>
              <tr>
                <td><strong>Key Regulatory Proteins</strong></td>
                <td>Bcl-2 family: Pro-apoptotic (Bax, Bak, Bad, Bid, Bim, Puma) vs Anti-apoptotic (Bcl-2, Bcl-xL, Mcl-1).</td>
                <td>Death Domain (DD), Death Effector Domain (DED), FADD adaptor protein, c-FLIP inhibitor.</td>
              </tr>
              <tr>
                <td><strong>Initiator Caspase</strong></td>
                <td><strong>Procaspase-9</strong> (recruited to the 7-spoke wheel Apaf-1/Cytochrome c apoptosome complex).</td>
                <td><strong>Procaspase-8</strong> (or procaspase-10) recruited to the DISC (Death-Inducing Signaling Complex).</td>
              </tr>
              <tr>
                <td><strong>Mitochondrial Membrane Permeabilization (MOMP)</strong></td>
                <td>Obligate: Bax/Bak oligomerize in outer mitochondrial membrane, releasing Cytochrome c and Smac/DIABLO into cytosol.</td>
                <td>Optional cross-talk: Caspase-8 cleaves cytosolic Bid into truncated tBid, which translocates to mitochondria to activate Bax/Bak.</td>
              </tr>
              <tr>
                <td><strong>Executioner Caspases &amp; Targets</strong></td>
                <td colspan="2">Both pathways converge on <strong>Caspase-3, Caspase-6, and Caspase-7</strong> cleavage. Executioner caspases cleave ICAD (releasing CAD endonuclease for internucleosomal 180-bp DNA laddering), degrade nuclear lamins, and cleave cytoskeletal actin/spectrin.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Examination Problem Box -->
        <div class="exam-box">
          <div class="exam-header">
            <h4 class="exam-title">Examination Challenge: Cell Cycle &amp; Cancer Genetics</h4>
            <span class="exam-tag">Molecular Oncology</span>
          </div>
          <div class="exam-question">
            <strong>Question:</strong> In cervical carcinoma cells transformed by Human Papillomavirus Type 16 (HPV-16), two viral oncoproteins, E6 and E7, deregulate normal cell cycle checkpoints. What are the specific cellular targets of E6 and E7, and why does co-expression lead to genomic instability and unconstrained cell cycle entry?
          </div>
          <div class="exam-solution">
            <strong>Solution &amp; Rationale:</strong>
            <br>1. <strong>HPV E7 targets pRb (Retinoblastoma Protein):</strong> E7 binds to hypophosphorylated pRb with high affinity, disrupting the pRb-E2F complex. This prematurely releases free active E2F transcription factor, driving continuous, mitogen-independent transcription of S-phase genes (Cyclin E, DNA Pol α) and abolishing the G<sub>1</sub> restriction checkpoint.
            <br>2. <strong>HPV E6 targets p53:</strong> Normally, abnormal E2F activation triggers p14<sup>ARF</sup>, stabilizing p53 and driving cell cycle arrest or apoptosis. However, viral E6 recruits the host ubiquitin ligase <strong>E6AP</strong>, which ubiquitinates p53 and targets it for rapid 26S proteasomal degradation.
            <br>3. <strong>Synergistic Outcome:</strong> E7 forces unconstrained cell cycle entry while E6 completely neutralizes the guardian of the genome (p53), preventing DNA damage checkpoints and apoptosis, causing catastrophic genomic instability and malignant transformation.
          </div>
        </div>

        <h4 style="margin:1rem 0 0.5rem 0; font-size:0.95rem; color:var(--text-main);">Foundational Literature &amp; Authoritative Textbooks:</h4>
        <ul class="ref-list">
          <li>Lodish, H., Berk, A., Kaiser, C. A., Krieger, M., Bretscher, A., Ploegh, H., Martin, K. C., Yaffe, M. B., &amp; Amon, A. (2021). <em>Molecular Cell Biology</em> (9th ed.). W. H. Freeman. ISBN: 978-1319208523.</li>
          <li>Kerr, J. F., Wyllie, A. H., &amp; Currie, A. R. (1972). Apoptosis: a basic biological phenomenon with wide-ranging implications in tissue kinetics. <em>British Journal of Cancer</em>, 26(4), 239–257. PMID: 4561027.</li>
          <li>Hanahan, D. (2022). Hallmarks of cancer: new dimensions. <em>Cancer Discovery</em>, 12(1), 31–46. PMID: 35022204.</li>
        </ul>
      </article>

      <!-- SUBJECT 5: IMMUNOLOGY & ANTIBODIES -->
      <article id="sec-immunology" class="topic-section">
        <span class="topic-badge">MODULE 05 &bull; IMMUNE MECHANISMS</span>
        <h2 class="topic-title">5. Immunology: MHC Antigen Presentation &amp; Monoclonal Antibodies</h2>
        <p>The immune system balances innate antigen sensing with antigen-specific adaptive recognition mediated by Major Histocompatibility Complex (MHC) presentation and clonal immunoglobulin diversification.</p>

        <h3 class="sub-title">5.1 MHC Class I vs Class II Antigen Processing Pathways</h3>
        <p>T lymphocytes do not recognize native intact pathogens; they strictly recognize degraded peptide fragments displayed in the cleft of cell surface MHC molecules:</p>
        <div class="table-responsive">
          <table class="scientific-table">
            <thead>
              <tr>
                <th>Characteristic</th>
                <th>MHC Class I Pathway</th>
                <th>MHC Class II Pathway</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Cellular Expression</strong></td>
                <td>All nucleated somatic cells and platelets (absent on mature anucleate red blood cells).</td>
                <td>Professional Antigen Presenting Cells (APCs) only: Dendritic cells, Macrophages, and B lymphocytes.</td>
              </tr>
              <tr>
                <td><strong>Molecular Structure</strong></td>
                <td>Polymorphic α-heavy chain (domains α1, α2, α3) non-covalently paired with invariant non-polymorphic <strong>β<sub>2</sub>-microglobulin</strong>.</td>
                <td>Heterodimer of two polymorphic transmembrane glycoproteins: α-chain (α1, α2) and β-chain (β1, β2).</td>
              </tr>
              <tr>
                <td><strong>Peptide Binding Cleft</strong></td>
                <td>Formed by α1 and α2 domains. Closed at both ends; accommodates short 8–10 amino acid peptides.</td>
                <td>Formed by α1 and β1 domains. Open at both ends; accommodates longer 13–25 amino acid peptides.</td>
              </tr>
              <tr>
                <td><strong>Antigen Origin &amp; Processing</strong></td>
                <td><strong>Endogenous / Cytosolic Antigens:</strong> Viral proteins or mutated tumor antigens ubiquitinated and degraded by the 20S/26S <strong>immunoproteasome</strong> into peptide fragments.</td>
                <td><strong>Exogenous Antigens:</strong> Extracellular bacteria, toxins, or viral particles internalized by endocytosis or phagocytosis into endolysosomes and degraded by acid proteases (cathepsins).</td>
              </tr>
              <tr>
                <td><strong>Peptide Loading Mechanics</strong></td>
                <td>Peptides transported across ER membrane via ATP-binding cassette transporter <strong>TAP1/TAP2</strong> into the endoplasmic reticulum lumen, loading onto empty MHC I stabilized by tapasin, calreticulin, and ERp57.</td>
                <td>In ER, MHC II peptide groove is blocked by the <strong>Invariant Chain (Ii / CD74)</strong>. In late endosome, Ii is digested leaving <strong>CLIP</strong> (Class II-associated invariant chain peptide). Chaperone <strong>HLA-DM</strong> catalyzes CLIP displacement and antigenic peptide exchange.</td>
              </tr>
              <tr>
                <td><strong>T-Cell Coreceptor &amp; Target</strong></td>
                <td>Presented to <strong>CD8<sup>+</sup> Cytotoxic T Lymphocytes (CTLs)</strong>. Coreceptor CD8 binds the invariant α3 domain.</td>
                <td>Presented to <strong>CD4<sup>+</sup> T Helper Lymphocytes (T<sub>h</sub>)</strong>. Coreceptor CD4 binds the invariant β2 domain.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 class="sub-title">5.2 Monoclonal Antibody Engineering (Kohler-Milstein Hybridoma Technology)</h3>
        <p>In 1975, Georges Köhler and César Milstein developed the hybridoma technology, enabling immortal in vitro production of monospecific antibodies directed against a single antigen epitope:</p>
        <ol>
          <li><strong>Immunization &amp; Splenocyte Isolation:</strong> A mouse is immunized repeatedly with target antigen. Plasma B-lymphocytes secreting specific antibodies are harvested from the spleen. These cells produce desired antibodies but possess a limited in vitro lifespan (die after a few divisions).</li>
          <li><strong>Myeloma Fusion Partner:</strong> HGPRT-deficient (Hypoxanthine-Guanine Phosphoribosyltransferase negative) immortal mouse myeloma cells (e.g. Sp2/0-Ag14) are chosen. They are resistant to azaguanine but cannot synthesize purine nucleotides via the salvage pathway.</li>
          <li><strong>Cell Fusion:</strong> Splenocytes and myeloma cells are fused using <strong>Polyethylene Glycol (PEG)</strong> or electrofusion to generate hybridoma cells.</li>
          <li><strong>HAT Medium Selective Chemistry:</strong> The fusion mixture is plated in HAT medium containing:
            <br>• <strong>Hypoxanthine:</strong> Purine salvage precursor.
            <br>• <strong>Aminopterin:</strong> Potent folic acid analog that irreversibly blocks dihydrofolate reductase (DHFR), shutting down de novo purine and thymidylate synthesis entirely.
            <br>• <strong>Thymidine:</strong> Pyrimidine salvage precursor (utilized by thymidine kinase).
          </li>
          <li><strong>Survival Fate in HAT:</strong>
            <br>• Unfused spleen cells die naturally within 5–7 days due to mortal senescence.
            <br>• Unfused myeloma cells die because de novo synthesis is blocked by aminopterin and they lack HGPRT to use hypoxanthine.
            <br>• <strong>Hybridomas survive:</strong> They inherit immortality from the myeloma parent and functional HGPRT from the spleen cell parent, utilizing the salvage pathway to divide indefinitely.
          </li>
        </ol>

        <!-- Examination Problem Box -->
        <div class="exam-box">
          <div class="exam-header">
            <h4 class="exam-title">Examination Challenge: Hybridoma Metabolic Selection</h4>
            <span class="exam-tag">Biotechnology Exam Problem</span>
          </div>
          <div class="exam-question">
            <strong>Question:</strong> What would occur if an investigator mistakenly omitted aminopterin from the HAT selection medium after fusing splenocytes with HGPRT-deficient myeloma cells?
          </div>
          <div class="exam-solution">
            <strong>Solution &amp; Rationale:</strong>
            <br>Aminopterin is the indispensable selective agent that inhibits dihydrofolate reductase, blocking de novo synthesis of dTMP and purine nucleotides. Without aminopterin:
            <br>1. Unfused myeloma cells would simply continue to proliferate exponentially using the unblocked <strong>de novo nucleotide synthesis pathway</strong>, despite lacking HGPRT!
            <br>2. Because myeloma cells replicate far faster than fragile newly formed hybridomas, the unfused myeloma cells would rapidly overgrow the entire culture vessel within 48–72 hours, completely starving out and extinguishing the desired antibody-secreting hybridomas. Zero monoclonal antibody clones would be recovered.
          </div>
        </div>

        <h4 style="margin:1rem 0 0.5rem 0; font-size:0.95rem; color:var(--text-main);">Foundational Literature &amp; Authoritative Textbooks:</h4>
        <ul class="ref-list">
          <li>Punt, J., Stranford, S. A., Jones, P. P., &amp; Owen, J. A. (2018). <em>Kuby Immunology</em> (8th ed.). W. H. Freeman. ISBN: 978-1319114701.</li>
          <li>Köhler, G., &amp; Milstein, C. (1975). Continuous cultures of fused cells secreting antibody of predefined specificity. <em>Nature</em>, 256(5517), 495–497. PMID: 1172191.</li>
          <li>Murphy, K., &amp; Weaver, C. (2016). <em>Janeway's Immunobiology</em> (9th ed.). Garland Science. ISBN: 978-0815345053.</li>
        </ul>
      </article>
`;

fs.writeFileSync('test/temp_part1.html', part1, 'utf8');
console.log('temp_part1.html written.');
