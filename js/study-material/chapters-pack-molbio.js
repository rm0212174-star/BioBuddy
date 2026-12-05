/**
 * BioBuddy - MSc Biotechnology Study Material Pack: Molecular Biology (Chapters 2-12)
 * Strict compliance: Zero dollar signs in mathematical formatting.
 */
(function() {
  const root = typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this);
  root.BIOBUDDY_STUDY_MATERIAL_CHAPTERS = Object.assign(root.BIOBUDDY_STUDY_MATERIAL_CHAPTERS || {}, {
  "mb-ch2-chromatin-telomeres": {
    "id": "mb-ch2-chromatin-telomeres",
    "subjectId": "molecular-biology",
    "unitId": "mb-u1",
    "chapterNumber": 2,
    "title": "Chromatin Architecture, Nucleosome Dynamics & Telomere Maintenance",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Describe the electrostatic and structural organization of the 147 bp nucleosome core particle and linker histone H1.",
      "Compare ATP-dependent chromatin remodeling families (SWI/SNF, ISWI, CHD, INO80) and their sliding vs eviction activities.",
      "Explain the end-replication problem and how telomerase reverse transcriptase (TERT/TERC) extends 3' G-rich overhangs.",
      "Analyze the six-subunit shelterin complex (TRF1, TRF2, POT1, TIN2, TPP1, RAP1) and T-loop sequestration against DDR."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Introduction &amp; Scientific Background</h3>
        <p>The human diploid genome comprises approximately \\(6.4 \\times 10^9\\) base pairs, corresponding to nearly 2 meters of linear B-DNA that must be compacted into a nucleus of 5–10 \\(\\mu\\text{m}\\) diameter while remaining dynamically accessible to RNA polymerases, replisomes, and DNA repair complexes. This paradox is resolved through hierarchical packaging into <strong>chromatin</strong>—a nucleoprotein complex whose fundamental repeating unit is the <strong>nucleosome</strong>.</p>
        <p>At the physical termini of linear eukaryotic chromosomes, a second structural challenge arises: conventional DNA polymerases cannot complete synthesis of the extreme 5' end of the lagging strand after terminal RNA primer removal (the <strong>end-replication problem</strong>), and exposed chromosome ends resemble double-strand breaks (DSBs) that would trigger catastrophic non-homologous end joining (NHEJ). Specialized ribonucleoprotein reverse transcriptases (<strong>telomerase</strong>) and the <strong>shelterin</strong> complex solve both problems.</p>
      </section>

      <section class="sm-section">
        <h3>2. Nucleosome Core Particle &amp; Higher-Order Folding</h3>
        <p>High-resolution X-ray crystallography (Luger et al., 1997) established that <strong>147 bp</strong> of duplex DNA wraps 1.65 left-handed superhelical turns around a wedge-shaped <strong>histone octamer</strong> composed of two copies each of core histones <strong>H2A, H2B, H3, and H4</strong> (assembled as a central \\((H3\\text{-}H4)_2\\) tetramer flanked by two H2A-H2B dimers). Core histones share the conserved <em>histone-fold motif</em> (three \\(\\alpha\\)-helices connected by two loops) and possess basic N-terminal tails rich in lysine and arginine residues.</p>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Remodeler / Complex</th>
                <th>Diagnostic Domain</th>
                <th>Primary Mechanistic Outcome</th>
                <th>Biological Significance</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>SWI/SNF (BAF/PBAF)</strong></td>
                <td>Bromodomain (acetyl-Lys reader)</td>
                <td>Nucleosome sliding &amp; octamer eviction</td>
                <td>Opens enhancers/promoters for transcriptional activation</td>
              </tr>
              <tr>
                <td><strong>ISWI (ACF/CHRAC)</strong></td>
                <td>SANT-SLIDE DNA-binding domain</td>
                <td>Regular nucleosome spacing (10–60 bp linkers)</td>
                <td>Establishes repressive chromatin arrays post-replication</td>
              </tr>
              <tr>
                <td><strong>CHD (NuRD)</strong></td>
                <td>Tandem chromodomains (methyl-Lys reader)</td>
                <td>Sliding coupled to HDAC1/2 deacetylation</td>
                <td>Transcriptional silencing and lineage commitment</td>
              </tr>
              <tr>
                <td><strong>INO80 / SWR1</strong></td>
                <td>Split ATPase insertion domain</td>
                <td>Histone variant exchange (H2A &harr; H2A.Z)</td>
                <td>Poises promoters and facilitates DSB repair</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>Linker histone <strong>H1</strong> binds the dyad axis where DNA enters and exits the core particle, stabilizing a ~166 bp chromatosome and promoting 30 nm fiber condensation and topologically associating domains (TADs) organized by cohesin-CTCF loop extrusion.</p>
      </section>

      <section class="sm-section">
        <h3>3. The End-Replication Problem, Telomerase &amp; Shelterin</h3>
        <p>Human telomeres consist of tandem <strong>5'-TTAGGG-3'</strong> repeats spanning 5–15 kb, terminating in a 50–300 nt single-stranded 3' G-rich overhang. Without active maintenance, somatic cells lose 50–200 bp per division until reaching the <em>Hayflick limit</em> (replicative senescence).</p>
        <ol class="sm-step-list">
          <li><strong>Telomerase Recruitment:</strong> The ribonucleoprotein complex—catalytic reverse transcriptase <strong>TERT</strong> and integral RNA template <strong>TERC</strong> (3'-CAAUCCCAAUC-5')—is recruited to 3' overhangs via the TEL patch of shelterin subunit <strong>TPP1</strong> during late S phase.</li>
          <li><strong>Template-Directed Elongation:</strong> TERT extends the 3' overhang by adding hexameric TTAGGG repeats using TERC as an internal RNA template, followed by translocation (processive repeat addition).</li>
          <li><strong>C-Strand Fill-In:</strong> The CST complex (CTC1-STN1-TEN1) recruits DNA Pol \\(\\alpha\\)-primase to synthesize the complementary C-rich strand.</li>
          <li><strong>T-Loop Sequestration:</strong> Shelterin subunits <strong>TRF1</strong> and <strong>TRF2</strong> bind duplex telomeric DNA, while <strong>POT1</strong> binds ssDNA overhangs. TRF2 catalyzes strand invasion of the 3' overhang into the duplex telomeric tract, forming a protective <strong>T-loop</strong> that hides chromosome ends from ATM/ATR checkpoint kinases.</li>
        </ol>
      </section>

      <section class="sm-section">
        <h3>4. Applications, Limitations &amp; Key Takeaways</h3>
        <p><strong>Clinical &amp; Biotechnological Significance:</strong> Over 85–90% of human malignancies reactivate <em>TERT</em> transcription (often via promoter mutations -124C&gt;T or -146C&gt;T), while 10–15% utilize Alternative Lengthening of Telomeres (ALT) via homologous recombination. Telomerase inhibitors (e.g., imetelstat) and SWI/SNF synthetic lethality (e.g., SMARCA2 targeting in SMARCA4-mutant tumors) are active oncology strategies. <strong>Key Takeaways:</strong> Histone-DNA affinity is dominated by ~140 hydrogen bonds and electrostatic interactions with the sugar-phosphate backbone; ATP-dependent remodelers break and re-form contacts via DNA translocation; shelterin prevents chromosome end-to-end fusions.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>5. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Mechanism &amp; Conceptual - CSIR NET):</strong> Experimental depletion of TRF2 in mammalian fibroblasts triggers massive chromosome end-to-end fusions and p53-dependent apoptosis, whereas depletion of POT1 primarily activates ATR signaling without immediate NHEJ fusions. Explain the distinct molecular roles of TRF2 and POT1 in suppressing DNA damage response pathways.
          </div>
          <div class="sm-exam-answer">
            <strong>Model Answer:</strong> TRF2 binds duplex telomeric repeats and is essential for forming and stabilizing the T-loop structure, which physically sequesters the 3' terminus and represses the <strong>ATM kinase</strong> and classical <strong>NHEJ</strong> (Ku70/80-Ligase IV) pathway. In contrast, POT1 binds the single-stranded 3' G-overhang and outcompetes <strong>RPA</strong> (Replication Protein A); without POT1, RPA coats the telomeric ssDNA and recruits ATRIP-ATR to trigger the replication stress/ssDNA checkpoint.
          </div>
        </div>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q2 (Numerical - GATE XL):</strong> A somatic cell begins with 10 kb telomeres and loses 100 bp per cell division due to the end-replication problem. If senescence is triggered when telomere length drops to 4 kb, how many population doublings can the cell undergo before entering replicative senescence?
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong> Total allowable telomere attrition \\(= 10{,}000\\text{ bp} - 4{,}000\\text{ bp} = 6{,}000\\text{ bp}\\). Number of divisions \\(= 6{,}000 / 100 = 60\\) population doublings.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>6. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Alberts, B., et al. (2022). <em>Molecular Biology of the Cell</em> (7th ed.). Chapter 4: DNA, Chromosomes, and Genomes.</li>
          <li>Luger, K., et al. (1997). Crystal structure of the nucleosome core particle at 2.8 &Aring; resolution. <em>Nature</em>, 389, 251–260.</li>
          <li>de Lange, T. (2018). Shelterin-Mediated Telomere Protection. <em>Annual Review of Genetics</em>, 52, 223–247.</li>
        </ul>
      </section>
    `
  },

  "mb-ch3-dna-topoisomerases": {
    "id": "mb-ch3-dna-topoisomerases",
    "subjectId": "molecular-biology",
    "unitId": "mb-u1",
    "chapterNumber": 3,
    "title": "DNA Topoisomerases: Mechanism, Supercoiling & Chemotherapy Targets",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Apply White's topological conservation theorem (Lk = Tw + Wr) to DNA supercoiling and catenation.",
      "Differentiate Type IA, Type IB, and Type II topoisomerase catalytic mechanisms and cofactor requirements.",
      "Explain how topoisomerase poisons (camptothecin, etoposide, fluoroquinolones) convert enzymes into DNA-damaging agents."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Introduction &amp; Topological Mathematics</h3>
        <p>Closed circular DNA and topologically constrained chromosomal loops obey White's equation:</p>
        <div class="sm-math-display">\\[ L_k = T_w + W_r, \\qquad \\sigma = \\frac{L_k - L_{k0}}{L_{k0}} \\]</div>
        <p>Most bacterial and eukaryotic chromosomes are maintained under slight negative supercoiling (\\(\\sigma \\approx -0.05\\) to \\(-0.07\\)), which lowers the activation energy for strand separation during replication initiation and transcription. During transcription, the <strong>twin-supercoiled-domain model</strong> (Liu &amp; Wang, 1987) predicts positive supercoiling ahead of RNA polymerase and negative supercoiling behind it.</p>
      </section>

      <section class="sm-section">
        <h3>2. Classification &amp; Catalytic Mechanisms</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Class</th>
                <th>Cleavage &amp; Covalent Intermediate</th>
                <th>ATP Required?</th>
                <th>\\(\\Delta L_k\\) per Cycle</th>
                <th>Examples &amp; Inhibitors</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Type IA</strong></td>
                <td>Single-strand break; 5'-phosphotyrosyl</td>
                <td>No (Mg<sup>2+</sup> dependent)</td>
                <td>\\(+1\\) (relaxes negative supercoils)</td>
                <td><em>E. coli</em> Topo I, Topo III</td>
              </tr>
              <tr>
                <td><strong>Type IB</strong></td>
                <td>Single-strand break; 3'-phosphotyrosyl</td>
                <td>No (swivel rotation)</td>
                <td>\\(\\pm n\\) (relaxes both + and -)</td>
                <td>Human Topo I (Camptothecin, Irinotecan)</td>
              </tr>
              <tr>
                <td><strong>Type IIA</strong></td>
                <td>Staggered 4 bp DSB; 5'-phosphotyrosyl</td>
                <td>Yes (2 ATP per cycle)</td>
                <td>\\(\\pm 2\\) (decatenation &amp; supercoiling)</td>
                <td>DNA Gyrase (Ciprofloxacin), Human Topo II\\(\\alpha\\) (Etoposide, Doxorubicin)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Why Topoisomerase Catalysis Is Reversible Without External Energy (Type I):</strong> The active-site tyrosine attacks a DNA phosphodiester bond, forming a covalent phosphotyrosyl ester that preserves the bond energy. After strand passage (Type IA) or controlled swiveling (Type IB), the free DNA hydroxyl performs nucleophilic attack on the phosphotyrosyl bond to reseal the nick.</p>
      </section>

      <section class="sm-section">
        <h3>3. Clinical Pharmacology: Topoisomerase Poisons vs Catalytic Inhibitors</h3>
        <p><strong>Topoisomerase Poisons</strong> (e.g., camptothecin for Topo IB; etoposide and fluoroquinolones for Type IIA) intercalate at the enzyme-DNA cleavage interface and stabilize the <strong>covalent cleavage complex</strong>, preventing religation. When an advancing replication fork collides with a trapped cleavage complex, single- or double-strand breaks become irreversible, triggering apoptosis in rapidly dividing cancer cells or bacteria.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>4. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> Why are fluoroquinolones (such as ciprofloxacin) selectively toxic to bacteria without inhibiting human Topoisomerase II\\(\\alpha\\) at therapeutic doses?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Bacterial DNA gyrase (GyrA<sub>2</sub>GyrB<sub>2</sub>) and Topoisomerase IV possess distinct amino acid residues in their quinolone-resistance determining regions (QRDR) within the cleavage-ligation active site that coordinate a water-magnesium bridge with the keto-acid moiety of fluoroquinolones. Human Topo II\\(\\alpha\\) lacks this specific binding pocket geometry, yielding &gt;1000-fold selectivity.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>5. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Pommier, Y., et al. (2016). Roles of eukaryotic topoisomerases in transcription, replication and genomic stability. <em>Nature Reviews Molecular Cell Biology</em>, 17, 703–721.</li>
          <li>Wang, J. C. (2002). Cellular roles of DNA topoisomerases: a molecular perspective. <em>Nature Reviews Molecular Cell Biology</em>, 3, 430–440.</li>
        </ul>
      </section>
    `
  },

  "mb-ch4-prokaryotic-transcription": {
    "id": "mb-ch4-prokaryotic-transcription",
    "subjectId": "molecular-biology",
    "unitId": "mb-u2",
    "chapterNumber": 4,
    "title": "Prokaryotic Transcription: Sigma Factor Switching & Termination Cascades",
    "readingTimeMin": 32,
    "learningObjectives": [
      "Describe the subunit composition of E. coli RNA polymerase core (alpha2-beta-beta'-omega) and holoenzyme.",
      "Explain promoter recognition (-35 and -10 consensus, UP element) and closed-to-open complex isomerization.",
      "Compare Rho-independent (intrinsic) and Rho-dependent transcription termination mechanisms."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. RNA Polymerase Holoenzyme &amp; Promoter Recognition</h3>
        <p>Bacteria utilize a single multi-subunit DNA-dependent RNA polymerase. The <strong>core enzyme</strong> (\\(\\alpha_2\\beta\\beta'\\omega\\)) is catalytically competent for phosphodiester bond synthesis but cannot recognize promoters specifically. Binding of a <strong>\\(\\sigma\\) (sigma) factor</strong> forms the <strong>holoenzyme</strong> (\\(\\alpha_2\\beta\\beta'\\omega\\sigma\\)).</p>
        <p>Housekeeping \\(\\sigma^{70}\\) recognizes two conserved hexamers upstream of the transcription start site (+1): the <strong>-35 element</strong> (5'-TTGACA-3', bound by \\(\\sigma\\) region 4.2) and the <strong>-10 Pribnow box</strong> (5'-TATAAT-3', bound and melted by \\(\\sigma\\) region 2.3/2.4). An AT-rich <strong>UP element</strong> (-40 to -60) interacts with the C-terminal domain of the \\(\\alpha\\) subunits (\\(\\alpha\\)-CTD) to boost transcription of rRNA operons.</p>
      </section>

      <section class="sm-section">
        <h3>2. Transcription Cycle &amp; Sigma Switching</h3>
        <ol class="sm-step-list">
          <li><strong>Closed Complex (\\(RP_c\\)) to Open Complex (\\(RP_o\\)):</strong> Holoenzyme binds duplex DNA, then isomerizes (without ATP hydrolysis for \\(\\sigma^{70}\\)) to melt ~13 bp (-11 to +2), forming the transcription bubble. (Note: \\(\\sigma^{54}\\) requires AAA+ ATPase activators such as NtrC for melting.)</li>
          <li><strong>Abortive Initiation &amp; Promoter Clearance:</strong> Through DNA <em>scrunching</em>, RNAP synthesizes short 2–9 nt transcripts until \\(\\sigma\\) region 3.2 is displaced from the RNA exit channel, triggering promoter escape.</li>
          <li><strong>Sigma Factor Switching:</strong> Environmental stress replaces \\(\\sigma^{70}\\) with alternative sigma factors—\\(\\sigma^{32}\\) (heat shock), \\(\\sigma^{S}\\) (stationary phase), \\(\\sigma^{28}\\) (flagellar chemotaxis), or \\(\\sigma^{E}\\) (envelope stress)—globally reprogramming the transcriptome.</li>
        </ol>
      </section>

      <section class="sm-section">
        <h3>3. Intrinsic vs Rho-Dependent Termination</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Rho-Independent (Intrinsic)</th>
                <th>Rho-Dependent</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Cis-Acting Signal</strong></td>
                <td>GC-rich inverted repeat followed by 6–8 U residues</td>
                <td>Cytosine-rich, unstructured <em>rut</em> (Rho utilization) site + downstream pause site</td>
              </tr>
              <tr>
                <td><strong>Trans Factor / ATP</strong></td>
                <td>None; no ATP required</td>
                <td>Hexameric Rho helicase (5'&rarr;3' RNA translocase); requires ATP hydrolysis</td>
              </tr>
              <tr>
                <td><strong>Mechanism</strong></td>
                <td>RNA hairpin forms in exit channel, shearing weak rU:dA hybrid</td>
                <td>Rho catches paused RNAP and unwinds RNA:DNA hybrid</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Antibiotic Targets:</strong> <em>Rifampicin</em> binds the \\(\\beta\\)-subunit near the RNA exit channel, blocking promoter clearance after 2–3 nt; <em>Fidaxomicin</em> locks the switch region to prevent open complex formation.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>4. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> A mutation changes the 3'-poly-U tract of an intrinsic terminator from 8 U residues to 8 G residues while preserving the GC-rich stem-loop. Predict the transcriptional outcome.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Transcription termination will fail (read-through occurs). Although the GC-rich RNA hairpin still forms and pauses RNAP, the rG:dC RNA-DNA hybrid in the active site is thermodynamically much more stable than an rU:dA hybrid, preventing dissociation of the transcript.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>5. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Krebs, J. E., Goldstein, E. S., &amp; Kilpatrick, S. T. (2018). <em>Lewin's GENES XII</em>. Chapter 18: Prokaryotic Transcription.</li>
          <li>Browning, D. F., &amp; Busby, S. J. W. (2016). Local and global regulation of transcription initiation in bacteria. <em>Nature Reviews Microbiology</em>, 14, 638–650.</li>
        </ul>
      </section>
    `
  },

  "mb-ch5-eukaryotic-rna-pol-ii": {
    "id": "mb-ch5-eukaryotic-rna-pol-ii",
    "subjectId": "molecular-biology",
    "unitId": "mb-u2",
    "chapterNumber": 5,
    "title": "Eukaryotic RNA Polymerase II Transcription & Mediator Architecture",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Differentiate the three eukaryotic nuclear RNA polymerases (Pol I, II, III) by products and alpha-amanitin sensitivity.",
      "Trace pre-initiation complex (PIC) assembly from TFIID/TBP to TFIIH helicase/kinase activation.",
      "Explain the Pol II C-terminal domain (CTD) heptapeptide phosphorylation code (Ser5 vs Ser2) and Mediator bridging."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Division of Labor Among Nuclear RNA Polymerases</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Enzyme</th>
                <th>Major Transcripts</th>
                <th>\\(\\alpha\\)-Amanitin Sensitivity</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>RNA Pol I</strong></td>
                <td>45S pre-rRNA (28S, 18S, 5.8S rRNA) in nucleolus</td>
                <td>Insensitive (resistant even at &gt;100 \\(\\mu\\text{g/mL}\\))</td>
              </tr>
              <tr>
                <td><strong>RNA Pol II</strong></td>
                <td>pre-mRNA, snRNAs (U1–U5), snoRNAs, miRNAs, lncRNAs</td>
                <td>Highly sensitive (inhibited at ~0.01–0.05 \\(\\mu\\text{g/mL}\\))</td>
              </tr>
              <tr>
                <td><strong>RNA Pol III</strong></td>
                <td>tRNAs, 5S rRNA, U6 snRNA, 7SL SRP RNA</td>
                <td>Moderately sensitive (inhibited at ~10–100 \\(\\mu\\text{g/mL}\\))</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section">
        <h3>2. Pre-Initiation Complex (PIC), Mediator &amp; CTD Code</h3>
        <p>Pol II core promoters contain combinations of the <strong>TATA box</strong> (-30), <strong>Initiator (Inr)</strong>, <strong>BRE</strong>, and <strong>DPE</strong>. Assembly proceeds sequentially:</p>
        <ol class="sm-step-list">
          <li><strong>TFIID Binding:</strong> TBP (TATA-binding protein) inserts into the minor groove, bending DNA by ~80&deg;; TAFs recognize Inr/DPE.</li>
          <li><strong>TFIIA &amp; TFIIB:</strong> Stabilize TBP-DNA and bridge to Pol II/TFIIF.</li>
          <li><strong>TFIIE &amp; TFIIH Recruitment:</strong> TFIIH provides XPB/XPD <strong>ATP-dependent DNA translocase/helicase</strong> activity to melt the promoter and <strong>CDK7 kinase</strong> activity to phosphorylate <strong>Ser5</strong> of the Pol II Rpb1 <strong>CTD</strong> (52 repeats of <code>YSPTSPS</code> in humans).</li>
          <li><strong>Promoter-Proximal Pausing &amp; Release:</strong> Pol II pauses ~30–60 nt downstream due to NELF and DSIF. Enhancer-bound activators signal through the 26-subunit <strong>Mediator complex</strong> and recruit <strong>P-TEFb (CDK9/Cyclin T)</strong>, which phosphorylates NELF, DSIF, and <strong>Ser2</strong> of the CTD to drive productive elongation.</li>
        </ol>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Inhibition of CDK9 (P-TEFb) in mammalian cells causes accumulation of short 40-nt promoter-proximal transcripts and loss of full-length mRNAs, whereas Ser5 phosphorylation at the 5' end remains detectable. Explain why.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Initiation and promoter clearance depend on TFIIH (CDK7) phosphorylating CTD Ser5, which remains intact. However, transition into productive elongation requires P-TEFb (CDK9) to phosphorylate CTD Ser2, DSIF, and NELF, releasing paused Pol II. Without CDK9, Pol II remains stalled at the promoter-proximal pause site.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Lodish, H., et al. (2021). <em>Molecular Cell Biology</em> (9th ed.). Chapter 9: Transcriptional Control of Gene Expression.</li>
          <li>Cramer, P. (2019). Organization and regulation of gene transcription. <em>Nature</em>, 573, 45–54.</li>
        </ul>
      </section>
    `
  },

  "mb-ch6-rna-processing-splicing": {
    "id": "mb-ch6-rna-processing-splicing",
    "subjectId": "molecular-biology",
    "unitId": "mb-u2",
    "chapterNumber": 6,
    "title": "Post-Transcriptional RNA Processing: 5'-Capping, Cleavage & Spliceosome Catalysis",
    "readingTimeMin": 35,
    "learningObjectives": [
      "Detail the three enzymatic reactions of 5' 7-methylguanosine (m7G) cap synthesis and its CTD-Ser5 coupling.",
      "Trace the two transesterification reactions of pre-mRNA splicing and snRNA-mediated spliceosome remodeling.",
      "Explain polyadenylation (CPSF/CstF/PAP) and alternative splicing regulation via SR proteins and hnRNPs."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Co-Transcriptional 5'-Capping &amp; 3'-Polyadenylation</h3>
        <p><strong>5'-Capping:</strong> When nascent pre-mRNA reaches ~25–30 nt, Ser5-phosphorylated Pol II CTD recruits capping enzymes: (1) RNA triphosphatase removes the \\(\\gamma\\)-phosphate; (2) guanylyltransferase transfers GMP from GTP forming an inverted <strong>5'-5' triphosphate linkage</strong>; (3) guanine-N7-methyltransferase uses SAM to form the <strong>m<sup>7</sup>GpppN</strong> cap, which recruits CBC (nuclear export) and eIF4E (translation).</p>
        <p><strong>3'-Cleavage &amp; Polyadenylation:</strong> CPSF recognizes <strong>5'-AAUAAA-3'</strong> upstream of the cleavage site, while CstF binds the downstream GU/U-rich element. Cleavage occurs ~10–30 nt downstream of AAUAAA, and Poly(A) Polymerase (PAP) adds ~200–250 adenosine residues stabilized by nuclear PABPN1.</p>
      </section>

      <section class="sm-section">
        <h3>2. Spliceosome Catalysis: Two-Step Transesterification</h3>
        <p>Introns are defined by the 5' splice site (<strong>GU</strong>), 3' splice site (<strong>AG</strong>), polypyrimidine tract, and branch-point adenosine (<strong>A</strong>).</p>
        <ol class="sm-step-list">
          <li><strong>Spliceosome Assembly (E &rarr; A &rarr; B &rarr; B<sup>act</sup>):</strong> U1 snRNP base-pairs with the 5' splice site; U2AF binds the polypyrimidine tract/3' AG and recruits U2 snRNP to the branch point (bulging out the branch-point A). The U4/U6&middot;U5 tri-snRNP joins; Prp28/Brr2 helicases displace U1 and U4 so <strong>U6 pairs with U2</strong> to form the RNA-catalyzed active site.</li>
          <li><strong>Step 1 Transesterification:</strong> The 2'-OH of the branch-point adenosine attacks the 5' splice site phosphate, generating a free 5' exon (3'-OH) and an intron-3' exon <strong>lariat intermediate</strong> (2'-5' phosphodiester bond).</li>
          <li><strong>Step 2 Transesterification:</strong> The 3'-OH of exon 1 attacks the 3' splice site phosphate, ligating exons 1 and 2 and releasing the excised intron lariat (subsequently debranched by Dbr1).</li>
        </ol>
        <p><strong>Alternative Splicing &amp; Disease:</strong> SR proteins bind exonic splicing enhancers (ESEs) to promote exon inclusion, whereas hnRNPs bind silencers (ESS/ISS) to cause exon skipping. Therapeutic antisense oligonucleotides (e.g., <em>Nusinersen</em> for SMA) block an ISS in <em>SMN2</em> pre-mRNA to restore exon 7 inclusion.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Why does pre-mRNA splicing require ATP hydrolysis by DEAD-box RNA helicases (such as Prp28, Brr2, Prp22) even though the two transesterification reactions are isoenergetic (no net change in phosphodiester bond count)?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> The chemical bond rearrangements themselves are energy-neutral, but ATP hydrolysis is required by RNA helicases/ATPases to drive irreversible conformational rearrangements of snRNA-snRNA and snRNA-pre-mRNA base pairing, ensure kinetic proofreading (discarding suboptimal splice sites), and release spliced mRNA and snRNPs for recycling.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Wilkinson, M. E., Charenton, C., &amp; Nagai, K. (2020). RNA splicing by the spliceosome. <em>Annual Review of Biochemistry</em>, 89, 359–388.</li>
          <li>Alberts, B., et al. (2022). <em>Molecular Biology of the Cell</em> (7th ed.). Chapter 6: How Cells Read the Genome.</li>
        </ul>
      </section>
    `
  },

  "mb-ch7-ribosome-translation": {
    "id": "mb-ch7-ribosome-translation",
    "subjectId": "molecular-biology",
    "unitId": "mb-u3",
    "chapterNumber": 7,
    "title": "Ribosomal Decoding, Translation Elongation & Peptidyl Transfer",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Compare prokaryotic 70S (30S+50S) and eukaryotic 80S (40S+60S) ribosome architecture and initiation mechanisms.",
      "Explain aminoacyl-tRNA synthetase fidelity (double-sieve editing) and wobble decoding at the 30S A-site.",
      "Trace the elongation cycle (EF-Tu/eEF1A, peptidyl transferase ribozyme, EF-G/eEF2) and GTP-driven translocation."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Aminoacyl-tRNA Charging &amp; Ribosome Architecture</h3>
        <p>Translation fidelity begins with <strong>aminoacyl-tRNA synthetases (aaRS)</strong>, which couple each amino acid to its cognate tRNA via an aminoacyl-AMP intermediate (consuming ATP &rarr; AMP + PP<sub>i</sub>). Class I and Class II aaRS enzymes prevent mischarging using a <em>double-sieve</em> mechanism (a coarse synthetic active site and a fine hydrolytic editing site).</p>
        <p>Prokaryotic <strong>70S</strong> ribosomes consist of 30S (16S rRNA + 21 proteins) and 50S (23S, 5S rRNAs + 34 proteins); eukaryotic <strong>80S</strong> ribosomes consist of 40S (18S rRNA) and 60S (28S, 5.8S, 5S rRNAs). Both possess three tRNA-binding pockets: <strong>A</strong> (aminoacyl), <strong>P</strong> (peptidyl), and <strong>E</strong> (exit).</p>
      </section>

      <section class="sm-section">
        <h3>2. Initiation, Elongation &amp; Ribozyme Catalysis</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Stage</th>
                <th>Prokaryotes</th>
                <th>Eukaryotes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Start Site Selection</strong></td>
                <td>16S rRNA anti-SD pairs with <strong>Shine-Dalgarno</strong> (AGGAGG) ~8 nt upstream of AUG; fMet-tRNA<sup>fMet</sup></td>
                <td><strong>5'-cap (eIF4F)</strong> + 43S PIC scans 5'&rarr;3' to Kozak sequence (GCCRCCAUGG); Met-tRNA<sub>i</sub><sup>Met</sup></td>
              </tr>
              <tr>
                <td><strong>Elongation Delivery</strong></td>
                <td>EF-Tu&middot;GTP delivers aa-tRNA; EF-Ts is GEF</td>
                <td>eEF1A&middot;GTP delivers aa-tRNA; eEF1B is GEF</td>
              </tr>
              <tr>
                <td><strong>Translocation</strong></td>
                <td>EF-G&middot;GTP drives 30S head swiveling &amp; mRNA advance by 3 nt</td>
                <td>eEF2&middot;GTP (inhibited by Diphtheria toxin via diphthamide ADP-ribosylation)</td>
              </tr>
              <tr>
                <td><strong>Termination</strong></td>
                <td>RF1 (UAA/UAG), RF2 (UAA/UGA), RF3&middot;GTP, RRF</td>
                <td>eRF1 (all 3 stop codons) + eRF3&middot;GTP</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Peptidyl Transferase Center (PTC):</strong> High-resolution 50S crystal structures (Steitz &amp; Moore) proved that the ribosome is a <strong>ribozyme</strong>: no protein side chains lie within 18 &Aring; of the active site; 23S rRNA (28S in eukaryotes) positions the P-site peptidyl-tRNA and A-site aminoacyl-tRNA for nucleophilic attack by the \\(\\alpha\\)-amino group, assisted by a proton-shuttle mechanism involving the P-site tRNA A76 2'-OH.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Numerical - GATE XL):</strong> How many high-energy phosphoanhydride bond equivalents are consumed to synthesize a 100-amino-acid polypeptide in <em>E. coli</em> (counting amino acid activation, initiation, elongation, and termination, excluding mRNA synthesis)?
          </div>
          <div class="sm-exam-answer">
            <strong>Worked Solution:</strong><br>
            1. Aminoacylation of 100 tRNAs: \\(100 \\times 2 = 200\\) ATP equivalents (ATP &rarr; AMP + PP<sub>i</sub>).<br>
            2. Initiation (IF2&middot;GTP): 1 GTP.<br>
            3. Elongation (99 peptide bonds &times; [1 EF-Tu&middot;GTP + 1 EF-G&middot;GTP]): \\(99 \\times 2 = 198\\) GTP.<br>
            4. Termination (RF3&middot;GTP): 1 GTP.<br>
            <strong>Total:</strong> \\(200 + 1 + 198 + 1 = 400\\) high-energy phosphate equivalents (approx. 4 per residue).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Schmeing, T. M., &amp; Ramakrishnan, V. (2009). What recent ribosome structures have revealed about the mechanism of translation. <em>Nature</em>, 461, 1234–1242.</li>
          <li>Nelson, D. L., &amp; Cox, M. M. (2021). <em>Lehninger Principles of Biochemistry</em> (8th ed.). Chapter 27: Protein Metabolism.</li>
        </ul>
      </section>
    `
  },

  "mb-ch8-translational-control": {
    "id": "mb-ch8-translational-control",
    "subjectId": "molecular-biology",
    "unitId": "mb-u3",
    "chapterNumber": 8,
    "title": "Translational Quality Control, Ribosome Stalling & Degradation",
    "readingTimeMin": 30,
    "learningObjectives": [
      "Differentiate mRNA surveillance pathways: Nonsense-Mediated Decay (NMD), Non-Stop Decay (NSD), and No-Go Decay (NGD).",
      "Explain Integrated Stress Response (ISR) via eIF2alpha Ser51 phosphorylation and mTORC1 regulation of 4E-BP1.",
      "Describe bacterial trans-translation (tmRNA-SmpB) and eukaryotic Ribosome-Associated Quality Control (RQC)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Global &amp; Transcript-Specific Translational Control</h3>
        <p>Translation initiation is the primary rate-limiting step. Two major regulatory hubs govern global translation rates in eukaryotes:</p>
        <ul class="sm-step-list">
          <li><strong>eIF2\\(\\alpha\\) Phosphorylation (Integrated Stress Response):</strong> Four kinases—<strong>GCN2</strong> (amino acid starvation), <strong>PERK</strong> (ER unfolded protein response), <strong>PKR</strong> (dsRNA viral infection), and <strong>HRI</strong> (heme deficiency)—phosphorylate eIF2\\(\\alpha\\) at Ser51. Phosphorylated eIF2\\(\\alpha\\) acts as a competitive inhibitor of its own GEF (<strong>eIF2B</strong>), depleting ternary complex (eIF2&middot;GTP&middot;Met-tRNA<sub>i</sub>), suppressing bulk translation while selectively translating stress-response uORF transcripts such as <em>ATF4</em>.</li>
          <li><strong>mTORC1–4E-BP1 Axis:</strong> Active mTORC1 phosphorylates 4E-BP1, releasing <strong>eIF4E</strong> to assemble the eIF4F cap-binding complex and promote cap-dependent translation.</li>
        </ul>
      </section>

      <section class="sm-section">
        <h3>2. mRNA Surveillance &amp; Ribosome Rescue Pathways</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Pathway</th>
                <th>Trigger Signal</th>
                <th>Key Molecular Machinery</th>
                <th>Outcome</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Nonsense-Mediated Decay (NMD)</strong></td>
                <td>Premature termination codon (PTC) &gt;50–55 nt upstream of an Exon Junction Complex (EJC)</td>
                <td>UPF1, UPF2, UPF3B, SMG1 kinase, SMG6 endonuclease</td>
                <td>Endonucleolytic cleavage / decapping and XRN1 5'&rarr;3' degradation</td>
              </tr>
              <tr>
                <td><strong>No-Go Decay (NGD)</strong></td>
                <td>Ribosome collision on strong secondary structures or damaged bases</td>
                <td>ZNF598 (ubiquitinates uS10), Pelota-Hbs1, RQC (Ltn1 E3 ligase)</td>
                <td>60S splitting, CAT-tailing by NEMF, Ltn1 ubiquitination &amp; proteasomal degradation</td>
              </tr>
              <tr>
                <td><strong>Non-Stop Decay (NSD)</strong></td>
                <td>mRNA lacking a stop codon; ribosome translates into poly(A) tail</td>
                <td>Ski complex + cytoplasmic exosome; Pelota-Hbs1</td>
                <td>3'&rarr;5' exosome degradation of aberrant mRNA</td>
              </tr>
              <tr>
                <td><strong>Bacterial trans-Translation</strong></td>
                <td>Stalled 70S ribosome at 3' end of truncated mRNA</td>
                <td><strong>tmRNA (SsrA)</strong> + SmpB</td>
                <td>Adds C-terminal degradation tag (ANDENYALAA) recognized by ClpXP protease</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (Conceptual):</strong> A nonsense mutation in the <em>last</em> exon of a human gene often escapes Nonsense-Mediated Decay (NMD) and produces a truncated protein, whereas a nonsense mutation in exon 2 triggers rapid mRNA degradation. Explain the molecular basis of this positional rule.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> During splicing, Exon Junction Complexes (EJCs) are deposited ~20–24 nt upstream of each exon-exon junction. During the pioneer round of translation, the ribosome displaces EJCs as it moves along the ORF. If translation terminates at a normal stop codon (or a PTC in the last exon), all EJCs have already been stripped. However, if a PTC lies &ge;50–55 nt upstream of the final exon-exon junction, at least one EJC remains bound downstream, recruiting UPF1-SMG1 to trigger NMD.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Joazeiro, C. A. P. (2019). Mechanisms and functions of ribosome-associated protein quality control. <em>Nature Reviews Molecular Cell Biology</em>, 20, 368–383.</li>
          <li>Kurosaki, T., Popp, M. W., &amp; Maquat, L. E. (2019). Quality and quantity control of gene expression by nonsense-mediated mRNA decay. <em>Nature Reviews Molecular Cell Biology</em>, 20, 406–420.</li>
        </ul>
      </section>
    `
  },

  "mb-ch9-operon-regulation": {
    "id": "mb-ch9-operon-regulation",
    "subjectId": "molecular-biology",
    "unitId": "mb-u4",
    "chapterNumber": 9,
    "title": "Bacterial Operon Networks: Lac, Trp Attenuation & Arabinose Dual Switching",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Analyze positive (CAP-cAMP) and negative (LacI) combinatorial control of the E. coli lac operon and interpret merozygote genotypes.",
      "Explain transcriptional attenuation of the trp operon via coupled transcription-translation of the trpL leader.",
      "Describe DNA looping and dual activator/repressor switching in the araBAD operon (AraC)."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. The <em>lac</em> Operon: Combinatorial Logic &amp; Diauxic Growth</h3>
        <p>The <em>lacZYA</em> operon encodes \\(\\beta\\)-galactosidase (LacZ, which cleaves lactose and isomerizes it into the true inducer <strong>allolactose</strong>), lactose permease (LacY), and galactoside transacetylase (LacA). Maximal expression requires two simultaneous inputs (an AND gate):</p>
        <ul class="sm-step-list">
          <li><strong>Relief of Negative Control:</strong> Allolactose (or non-hydrolyzable IPTG) binds the homotetrameric <strong>LacI repressor</strong>, inducing a conformational shift that lowers its affinity for operators <em>O<sub>1</sub></em>, <em>O<sub>2</sub></em>, and <em>O<sub>3</sub></em>.</li>
          <li><strong>Positive Activation (Catabolite Repression):</strong> When glucose is absent, phosphorylated EIIA<sup>Glc</sup> activates adenylyl cyclase, raising intracellular <strong>cAMP</strong>. The <strong>CAP-cAMP</strong> dimer binds at -61.5 and recruits RNAP via \\(\\alpha\\)-CTD contact.</li>
        </ul>
      </section>

      <section class="sm-section">
        <h3>2. The <em>trp</em> Operon: Repression &amp; Ribosome-Mediated Attenuation</h3>
        <p>Tryptophan acts as a <strong>corepressor</strong>: binding to the TrpR aporepressor enables operator binding (~70-fold repression). A second, fine-tuning layer—<strong>attenuation</strong> (~10-fold)—exploits the coupling of bacterial transcription and translation across the 162-nt <em>trpL</em> leader containing four complementary RNA segments (1, 2, 3, 4) and two tandem UGG Trp codons in segment 1:</p>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Intracellular Trp</th>
                <th>Ribosome Behavior at <em>trpL</em></th>
                <th>RNA Hairpin Formed</th>
                <th>Transcriptional Outcome</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>High Trp</strong></td>
                <td>Translates rapidly through tandem Trp codons and covers segment 2</td>
                <td><strong>3:4 Terminator Hairpin</strong> + poly-U</td>
                <td>Premature intrinsic termination before <em>trpE</em></td>
              </tr>
              <tr>
                <td><strong>Low Trp</strong></td>
                <td>Stalls at tandem Trp codons in segment 1</td>
                <td><strong>2:3 Antiterminator Hairpin</strong></td>
                <td>RNAP reads through into <em>trpEDCBA</em> structural genes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section">
        <h3>3. The <em>araBAD</em> Operon: DNA Looping by AraC</h3>
        <p><strong>AraC</strong> is a dual-function regulator. In the absence of arabinose, an AraC dimer bridges distant operators <em>araO<sub>2</sub></em> and <em>araI<sub>1</sub></em>, forming a repressive <strong>210-bp DNA loop</strong> that blocks RNAP access. Binding of L-arabinose flips AraC's N-terminal arm, breaking the loop and repositioning the dimer onto adjacent <em>araI<sub>1</sub></em> and <em>araI<sub>2</sub></em> sites, where it acts with CAP-cAMP to activate <em>P<sub>BAD</sub></em>.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>4. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET Merozygote Genetics):</strong> Predict whether \\(\\beta\\)-galactosidase (LacZ) is inducible, constitutive, or uninducible in the partial diploid <em>E. coli</em> strain: <code>I<sup>+</sup> O<sup>c</sup> Z<sup>-</sup> Y<sup>+</sup> / F' I<sup>s</sup> O<sup>+</sup> Z<sup>+</sup> Y<sup>-</sup></code>.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Notice <em>O<sup>c</sup></em> (constitutive) is <em>cis</em>-acting on the chromosome where <em>Z<sup>-</sup></em> is defective (only <em>Y<sup>+</sup></em> is expressed constitutively). On the F' plasmid, <em>Z<sup>+</sup></em> is under the control of wild-type <em>O<sup>+</sup></em>. However, <em>I<sup>s</sup></em> encodes a <strong>trans-dominant super-repressor</strong> that binds <em>O<sup>+</sup></em> but cannot bind allolactose/IPTG. Therefore, <em>Z<sup>+</sup></em> on the F' plasmid is <strong>uninducible</strong> (always OFF).
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>5. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Jacob, F., &amp; Monod, J. (1961). Genetic regulatory mechanisms in the synthesis of proteins. <em>Journal of Molecular Biology</em>, 3, 318–356.</li>
          <li>Yanofsky, C. (1981). Attenuation in the control of expression of bacterial operons. <em>Nature</em>, 289, 751–758.</li>
        </ul>
      </section>
    `
  },

  "mb-ch10-epigenetics-chromatin": {
    "id": "mb-ch10-epigenetics-chromatin",
    "subjectId": "molecular-biology",
    "unitId": "mb-u4",
    "chapterNumber": 10,
    "title": "Epigenetic Regulation: DNA Methylation, Histone Code & Chromatin Remodeling",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Distinguish maintenance (DNMT1/UHRF1) from de novo (DNMT3A/3B) DNA methylation and TET-mediated active demethylation.",
      "Interpret the Histone Code hypothesis using writer, reader, and eraser complexes (HATs, HDACs, PRC2, BET bromodomains).",
      "Explain genomic imprinting and X-chromosome inactivation (XIST lncRNA) as heritable epigenetic phenomena."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. DNA Methylation &amp; Active Demethylation</h3>
        <p>In mammalian genomes, 70–80% of CpG dinucleotides are methylated at carbon-5 of cytosine (<strong>5mC</strong>), whereas promoter-associated <strong>CpG islands</strong> remain unmethylated in active genes. <strong>DNMT3A</strong> and <strong>DNMT3B</strong> establish <em>de novo</em> methylation patterns during embryogenesis, while <strong>DNMT1</strong> (recruited by <strong>UHRF1</strong> to hemimethylated DNA at replication forks) maintains methylation across cell divisions.</p>
        <p>Active demethylation is initiated by <strong>TET1/2/3 dioxygenases</strong> (Fe<sup>2+</sup> and \\(\\alpha\\)-ketoglutarate-dependent), which oxidize 5mC &rarr; 5hmC &rarr; 5fC &rarr; 5caC, followed by thymine DNA glycosylase (TDG) base-excision repair back to unmodified cytosine.</p>
      </section>

      <section class="sm-section">
        <h3>2. The Histone Code: Writers, Readers &amp; Erasers</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Modification</th>
                <th>Writers</th>
                <th>Readers</th>
                <th>Erasers</th>
                <th>Transcriptional State</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>H3K4me3 / H3K36me3</strong></td>
                <td>SET1/MLL (COMPASS), SETD2</td>
                <td>PHD fingers (NURF, TAF3)</td>
                <td>KDM5 (JARID1)</td>
                <td>Active promoters (H3K4me3) &amp; gene bodies (H3K36me3)</td>
              </tr>
              <tr>
                <td><strong>H3K27ac / H3K9ac</strong></td>
                <td>p300/CBP, GCN5/PCAF (HATs)</td>
                <td>Bromodomains (BRD4, BAF)</td>
                <td>HDAC1–11, Sirtuins (NAD<sup>+</sup>)</td>
                <td>Active enhancers &amp; open euchromatin (neutralizes Lys + charge)</td>
              </tr>
              <tr>
                <td><strong>H3K27me3</strong></td>
                <td>PRC2 (EZH2 subunit)</td>
                <td>PRC1 (CBX chromodomain)</td>
                <td>UTX (KDM6A), JMJD3</td>
                <td>Facultative heterochromatin (developmental silencing)</td>
              </tr>
              <tr>
                <td><strong>H3K9me3</strong></td>
                <td>SUV39H1/2, SETDB1</td>
                <td>HP1 chromodomain</td>
                <td>KDM4 (JMJD2)</td>
                <td>Constitutive heterochromatin (centromeres, retrotransposons)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Bivalent Chromatin:</strong> Embryonic stem cell developmental promoters carry both activating H3K4me3 and repressive H3K27me3, keeping lineage genes poised for rapid activation or permanent silencing.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Treatment of dividing cells with 5-azacytidine (or decitabine) reactivates silenced tumor suppressor genes. Explain the biochemical mechanism of 5-azacytidine action.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> 5-Azacytidine is a cytidine analog containing a nitrogen atom at position 5 of the pyrimidine ring. After incorporation into DNA during S phase, DNMT1 attempts methyl transfer via a covalent Cys-C6 intermediate, but the N5 atom prevents \\(\\beta\\)-elimination and release of the enzyme. DNMT1 becomes irreversibly trapped and degraded, leading to passive global DNA demethylation across subsequent replication cycles.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Allis, C. D., &amp; Jenuwein, T. (2016). The molecular hallmarks of epigenetic control. <em>Nature Reviews Genetics</em>, 17, 487–500.</li>
          <li>Wu, X., &amp; Zhang, Y. (2017). TET-mediated active DNA demethylation: mechanism, function and beyond. <em>Nature Reviews Genetics</em>, 18, 517–534.</li>
        </ul>
      </section>
    `
  },

  "mb-ch11-dna-repair-pathways": {
    "id": "mb-ch11-dna-repair-pathways",
    "subjectId": "molecular-biology",
    "unitId": "mb-u5",
    "chapterNumber": 11,
    "title": "Excision Repair & Mismatch Proofreading Cascades (BER, NER, MMR)",
    "readingTimeMin": 34,
    "learningObjectives": [
      "Compare the lesion spectrum and enzymatic cascades of Direct Reversal, BER, GG-NER, TC-NER, and MMR.",
      "Explain strand discrimination in prokaryotic (Dam methylase/MutH) vs eukaryotic (PCNA nick-directed) mismatch repair.",
      "Connect human hereditary syndromes (Xeroderma pigmentosum, Cockayne syndrome, Lynch syndrome) to specific repair defects."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Base Excision Repair (BER) vs Nucleotide Excision Repair (NER)</h3>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Pathway</th>
                <th>Target Lesions</th>
                <th>Key Sensors &amp; Nucleases</th>
                <th>Clinical Syndrome</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Direct Reversal</strong></td>
                <td>O<sup>6</sup>-methylguanine; UV pyrimidine dimers (bacteria/plants)</td>
                <td>MGMT (suicide methyltransferase); Photolyase (FAD/MTHF)</td>
                <td>MGMT promoter methylation predicts temozolomide response in glioma</td>
              </tr>
              <tr>
                <td><strong>BER (Short/Long Patch)</strong></td>
                <td>Non-bulky base lesions: 8-oxoG, uracil (deamination), alkylated bases</td>
                <td>DNA glycosylases (OGG1, UNG) &rarr; AP endonuclease (APE1) &rarr; Pol \\(\\beta\\) + Ligase III</td>
                <td>MUTYH-associated polyposis</td>
              </tr>
              <tr>
                <td><strong>GG-NER</strong></td>
                <td>Helix-distorting bulky lesions: CPDs, 6-4 photoproducts, cisplatin adducts</td>
                <td>XPC-RAD23B &rarr; TFIIH (XPB/XPD) &rarr; XPG (3') &amp; ERCC1-XPF (5') (~24–32 nt excision)</td>
                <td>Xeroderma pigmentosum (XP-A through XP-G)</td>
              </tr>
              <tr>
                <td><strong>TC-NER</strong></td>
                <td>Bulky lesions stalling RNA Pol II on transcribed strand</td>
                <td>CSA, CSB (ERCC6), UVSSA &rarr; TFIIH &rarr; XPG/XPF</td>
                <td>Cockayne syndrome (no elevated skin cancer, severe neurodevelopmental defects)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section">
        <h3>2. Mismatch Repair (MMR) &amp; Strand Discrimination</h3>
        <p>MMR corrects replication errors (base-base mismatches and small insertion-deletion loops) that escape Pol \\(\\delta\\)/\\(\\epsilon\\) proofreading, boosting fidelity 100–1,000-fold. In <em>E. coli</em>, <strong>MutS</strong> recognizes the mismatch, recruits <strong>MutL</strong>, and activates the latent endonuclease <strong>MutH</strong>, which nicks the <strong>unmethylated daughter strand</strong> at hemimethylated <code>5'-GATC-3'</code> sites (Dam methylase lags behind the fork). UvrD helicase and exonucleases remove the error-containing strand.</p>
        <p>In humans, <strong>MutS\\(\\alpha\\) (MSH2-MSH6)</strong> or MutS\\(\\beta\\) (MSH2-MSH3) recruits <strong>MutL\\(\\alpha\\) (MLH1-PMS2)</strong>. Because eukaryotes lack Dam methylation, strand discrimination relies on pre-existing nicks (Okazaki fragment termini) and asymmetric orientation of <strong>PCNA</strong>, directing PMS2 endonuclease to nick the newly synthesized strand, followed by EXO1 excision. Germline mutations in <em>MSH2, MLH1, MSH6,</em> or <em>PMS2</em> cause <strong>Lynch syndrome (HNPCC)</strong> characterized by microsatellite instability (MSI-H).</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> In a <em>dam<sup>-</sup></em> mutant strain of <em>E. coli</em>, explain why the spontaneous mutation rate increases dramatically even though MutS, MutL, and MutH are fully functional.
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> Without Dam methylase, neither parental nor daughter strand is methylated at GATC sites. MutH can nick either strand randomly (50% probability of nicking and "repairing" the correct parental strand instead of the mutated daughter strand), or cause lethal double-strand breaks when both strands are nicked simultaneously.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Friedberg, E. C., et al. (2006). <em>DNA Repair and Mutagenesis</em> (2nd ed.). ASM Press.</li>
          <li>Jiricny, J. (2013). Postreplicative mismatch repair. <em>Cold Spring Harbor Perspectives in Biology</em>, 5(4), a012633.</li>
        </ul>
      </section>
    `
  },

  "mb-ch12-homologous-recombination": {
    "id": "mb-ch12-homologous-recombination",
    "subjectId": "molecular-biology",
    "unitId": "mb-u5",
    "chapterNumber": 12,
    "title": "Double-Strand Break Repair: Homologous Recombination (HR) & NHEJ",
    "readingTimeMin": 36,
    "learningObjectives": [
      "Compare Homologous Recombination (HR) and Non-Homologous End Joining (NHEJ) across cell cycle phases.",
      "Trace the biochemical steps of HR: end resection (MRN-CtIP / RecBCD), RAD51/RecA nucleoprotein filament, strand invasion, and Holliday junction resolution.",
      "Explain synthetic lethality of PARP inhibitors in BRCA1/BRCA2-deficient tumors."
    ],
    "contentHtml": `
      <section class="sm-section">
        <h3>1. Pathway Choice: HR vs NHEJ</h3>
        <p>DNA double-strand breaks (DSBs) are the most cytotoxic genomic lesions. Cells choose between two primary repair pathways governed by cell-cycle CDK activity and 5'&rarr;3' end resection:</p>
        <div class="sm-table-container">
          <table class="sm-academic-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Homologous Recombination (HR)</th>
                <th>Classical NHEJ</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Cell Cycle Phase</strong></td>
                <td>S and G2 phases (requires sister chromatid template)</td>
                <td>All phases, predominant in G0/G1</td>
              </tr>
              <tr>
                <td><strong>Fidelity</strong></td>
                <td>High-fidelity (error-free template-guided)</td>
                <td>Error-prone (micro-deletions/insertions at processed ends)</td>
              </tr>
              <tr>
                <td><strong>Core Factors</strong></td>
                <td>MRN (Mre11-Rad50-Nbs1), CtIP, EXO1, RPA, BRCA1/2, RAD51, GEN1/SLX-MUS</td>
                <td>Ku70/Ku80 heterodimer, DNA-PKcs, Artemis, XRCC4-XLF-DNA Ligase IV</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sm-section">
        <h3>2. Molecular Steps of Homologous Recombination</h3>
        <ol class="sm-step-list">
          <li><strong>5'&rarr;3' End Resection:</strong> In eukaryotes, CDK-phosphorylated CtIP activates the MRN complex, followed by EXO1/BLM-DNA2 to generate long 3' ssDNA overhangs coated by RPA. (In <em>E. coli</em>, RecBCD helicase-nuclease resects until encountering a <code>5'-GCTGGTGG-3'</code> <em>Chi</em> site.)</li>
          <li><strong>RAD51 Filament &amp; Strand Invasion:</strong> BRCA2 loads <strong>RAD51</strong> recombinase (RecA in bacteria) onto ssDNA, displacing RPA to form a right-handed helical nucleoprotein filament that searches for homology and invades the sister chromatid duplex, forming a <strong>D-loop</strong>.</li>
          <li><strong>Synthesis &amp; Resolution:</strong> DNA Pol \\(\\delta\\) extends the invading 3' end. In Synthesis-Dependent Strand Annealing (SDSA), the extended strand is displaced and annealed (yielding non-crossovers). In Double Holliday Junction (dHJ) repair, BLM-TOP3A-RMI1/2 dissolves dHJs into non-crossovers, or structure-selective resolvases (MUS81-EME1, GEN1) cleave junctions into crossover or non-crossover products.</li>
        </ol>
        <p><strong>Clinical Application — PARP Synthetic Lethality:</strong> PARP1 repairs single-strand breaks (SSBs). PARP inhibitors (olaparib) trap PARP1 on DNA, converting SSBs into collapsed replication forks (DSBs) during S phase. Normal cells repair these via BRCA1/2-dependent HR; <em>BRCA1/2</em>-mutant breast/ovarian tumor cells rely on error-prone NHEJ and undergo mitotic catastrophe.</p>
      </section>

      <section class="sm-section sm-exam-section">
        <h3>3. MSc &amp; Competitive Examination Questions</h3>
        <div class="sm-exam-box">
          <div class="sm-exam-question">
            <strong>Q1 (CSIR NET):</strong> Why does loss of 53BP1 in <em>BRCA1</em>-deficient cells paradoxically restore HR proficiency and confer resistance to PARP inhibitors?
          </div>
          <div class="sm-exam-answer">
            <strong>Answer:</strong> 53BP1 (with RIF1/Shieldin) protects DSB ends from 5'&rarr;3' resection in G1 and normally opposes BRCA1. In <em>BRCA1</em>-mutant cells, 53BP1 blocks end resection and forces toxic NHEJ. Co-deletion of 53BP1 removes the block to CtIP/EXO1 end resection, allowing BRCA2-RAD51 loading and restoring HR.
          </div>
        </div>
      </section>

      <section class="sm-section sm-references-section">
        <h3>4. Academic References</h3>
        <ul class="sm-reference-list">
          <li>Wright, W. D., Shah, S. S., &amp; Heyer, W.-D. (2018). Homologous recombination and the repair of DNA double-strand breaks. <em>Journal of Biological Chemistry</em>, 293, 10524–10535.</li>
          <li>Lord, C. J., &amp; Ashworth, A. (2017). PARP inhibitors: Synthetic lethality in the clinic. <em>Science</em>, 355(6330), 1152–1158.</li>
        </ul>
      </section>
    `
  }
  });
})();
