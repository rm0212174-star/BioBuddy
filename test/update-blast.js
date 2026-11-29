const fs = require('fs');

let html = fs.readFileSync('library/ncbi-blast.html', 'utf8');

// Extra CSS
const extraCss = `
  /* Enhanced Academic Styling: Learning Objectives, Worked Examples, Knowledge Checks */
  .objectives-card {
    background: linear-gradient(135deg, var(--bg-surface) 0%, var(--color-primary-light) 100%);
    border: 1px solid var(--color-primary-border);
    border-left: 5px solid var(--color-primary);
    border-radius: var(--radius-md);
    padding: 1.5rem 1.75rem;
    margin: 2rem 0;
    box-shadow: var(--shadow-sm);
  }
  .objectives-card h3 {
    margin: 0 0 0.75rem 0;
    font-size: 1.15rem;
    font-weight: 800;
    color: var(--color-primary);
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .objectives-list {
    margin: 0;
    padding-left: 1.4rem;
    line-height: 1.7;
    color: var(--text-secondary);
  }
  .objectives-list li { margin-bottom: 0.4rem; }
  .objectives-list strong { color: var(--text-main); }

  .worked-example-box {
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-left: 5px solid #0284c7;
    border-radius: var(--radius-md);
    padding: 1.75rem;
    margin: 2rem 0;
    box-shadow: var(--shadow-sm);
  }
  .worked-example-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .worked-example-title {
    font-size: 1.15rem;
    font-weight: 800;
    color: #0369a1;
    margin: 0;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .worked-example-tag {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    background: #e0f2fe;
    color: #0369a1;
    padding: 0.25rem 0.65rem;
    border-radius: var(--radius-full);
    border: 1px solid #bae6fd;
  }
  .calculation-step {
    background: var(--bg-subtle);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    padding: 1rem 1.25rem;
    margin: 0.85rem 0;
    font-size: 0.95rem;
    line-height: 1.6;
  }
  .step-num {
    font-weight: 800;
    color: var(--color-primary);
    margin-right: 0.35rem;
  }
  .calculation-step code {
    font-family: var(--font-family-mono);
    font-size: 0.9em;
    background: var(--bg-surface);
    padding: 0.15rem 0.4rem;
    border-radius: 4px;
    border: 1px solid var(--border-color);
  }

  .quiz-section {
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    padding: 2.25rem 2rem;
    margin: 3rem 0;
    box-shadow: var(--shadow-md);
  }
  .quiz-header {
    margin-bottom: 1.75rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 1rem;
  }
  .quiz-card {
    background: var(--bg-subtle);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    padding: 1.5rem;
    margin-bottom: 1.5rem;
  }
  .quiz-question {
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--text-main);
    margin-bottom: 1rem;
    line-height: 1.5;
  }
  .quiz-options {
    list-style: none;
    padding: 0;
    margin: 0 0 1rem 0;
  }
  .quiz-option {
    padding: 0.65rem 1rem;
    margin-bottom: 0.5rem;
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    font-size: 0.92rem;
    color: var(--text-secondary);
    display: flex;
    align-items: flex-start;
    gap: 0.6rem;
  }
  .quiz-option-key {
    font-weight: 800;
    color: var(--text-main);
    min-width: 22px;
  }
  .quiz-explanation {
    background: var(--bg-surface);
    border-left: 4px solid var(--color-primary);
    padding: 1rem 1.25rem;
    border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
    font-size: 0.92rem;
    line-height: 1.6;
    margin-top: 0.75rem;
  }
  .quiz-explanation strong { color: var(--color-primary); }
  .ref-doi {
    display: inline-block;
    font-family: var(--font-family-mono);
    font-size: 0.78rem;
    color: var(--text-muted);
    background: var(--bg-subtle);
    padding: 0.1rem 0.45rem;
    border-radius: 4px;
    margin-left: 0.5rem;
    border: 1px solid var(--border-color);
  }
`;

if (!html.includes('.objectives-card')) {
  html = html.replace('</style>', extraCss + '\n</style>');
}

// Author row
html = html.replace(
  /<div class="author-row">[\s\S]*?<\/div>\s*<\/header>/,
  `<div class="author-row">
        <div>Author: <span class="author-name">BioBuddy Academic Life Sciences Team</span></div>
        <div>Curriculum Alignment: <span>GATE BT/XL, CSIR-NET Life Sciences, University Syllabi</span></div>
        <div>Educational Level: <span>Undergraduate &amp; Postgraduate Bioinformatics</span></div>
      </div>
    </header>`
);

// Objectives
const objectivesHtml = `
      <!-- Learning Objectives -->
      <section class="objectives-card" aria-label="Learning Objectives">
        <h3>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          Learning Objectives
        </h3>
        <ul class="objectives-list">
          <li><strong>Alignment Theory &amp; Algorithms:</strong> Distinguish global dynamic programming (Needleman-Wunsch) from local dynamic programming (Smith-Waterman), and explain why heuristic word-based algorithms (BLAST) are computationally required for database queries.</li>
          <li><strong>Program Architecture Selection:</strong> Choose the appropriate BLAST program variant (blastn, blastp, blastx, tblastn, tblastx) based on nucleotide vs peptide queries, reading frames, and target database formats.</li>
          <li><strong>The 5-Step Heuristic Pipeline:</strong> Trace seed word generation (W=11 for blastn, W=3 for blastp), neighborhood scoring threshold (T), hash-table word indexing, two-hit ungapped extension, and gapped dynamic programming band alignment (X<sub>g</sub>).</li>
          <li><strong>Karlin-Altschul Alignment Statistics:</strong> Calculate raw score (S), bit score (S'), effective search space (m × n), and statistical Expectation Value (E-value) using scale parameters λ and K.</li>
          <li><strong>Output Interpretation &amp; Practical Execution:</strong> Differentiate percentage identity, query coverage, positive similarity, and gap penalties, and run practical bioinformatics searches through BioBuddy's integrated remote NCBI BLAST tool.</li>
        </ul>
      </section>
`;

if (!html.includes('Learning Objectives')) {
  html = html.replace('<article class="article-content">', '<article class="article-content">\n' + objectivesHtml);
}

// Comparison Table
const compTableHtml = `
        <h3 class="subsection-heading">Alignment Algorithms &amp; Computational Complexity Comparison</h3>
        <div class="table-responsive">
          <table class="scientific-table">
            <thead>
              <tr>
                <th>Algorithm / Tool</th>
                <th>Alignment Scope</th>
                <th>Algorithmic Mechanism</th>
                <th>Mathematical Optimality</th>
                <th>Time Complexity</th>
                <th>Primary Bioinformatic Role</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Needleman-Wunsch</strong></td>
                <td>Global (end-to-end)</td>
                <td>Rigorous Dynamic Programming</td>
                <td>Guaranteed optimal global alignment</td>
                <td>O(m × n)</td>
                <td>Comparing homologous genes of equal length, synthetic constructs, promoter alignments.</td>
              </tr>
              <tr>
                <td><strong>Smith-Waterman</strong></td>
                <td>Local (highest scoring region)</td>
                <td>Dynamic Programming with zero-reset rule</td>
                <td>Guaranteed optimal local alignment</td>
                <td>O(m × n)</td>
                <td>Gold standard for finding conserved domains, modular protein motifs, and regulatory boxes.</td>
              </tr>
              <tr>
                <td><strong>NCBI BLAST</strong></td>
                <td>Local (High-Scoring Segment Pairs)</td>
                <td>Heuristic seed-and-extend with hash indexing</td>
                <td>Approximate (near-optimal, may miss very divergent hits)</td>
                <td>O(W + m + n / 4<sup>W</sup>) ~ 100x faster than Smith-Waterman</td>
                <td>Rapidly querying massive international genomic databases (GenBank, RefSeq, UniProt).</td>
              </tr>
              <tr>
                <td><strong>DIAMOND</strong></td>
                <td>Local (translated &amp; protein)</td>
                <td>Double indexed seed-and-extend with 128-bit SIMD parallelism</td>
                <td>Approximate (&gt;90% sensitivity of BLASTP)</td>
                <td>~500x to 20,000x faster than BLASTP</td>
                <td>High-throughput metagenomics, environmental microbiome whole-genome shotgun sequencing.</td>
              </tr>
            </tbody>
          </table>
        </div>
`;

if (!html.includes('Alignment Algorithms &amp; Computational Complexity Comparison')) {
  html = html.replace('</section>\n\n      <!-- Section 2 -->', compTableHtml + '\n      </section>\n\n      <!-- Section 2 -->');
}

// Worked Calculations Section
const workedExamplesHtml = `
      <!-- Worked Laboratory Calculations & BLAST Statistical Analysis -->
      <section id="worked-examples" class="content-section">
        <h2 class="section-heading"><span class="num">5B</span> Karlin-Altschul Statistical Calculations &amp; Worked Examples</h2>
        <p>Correct interpretation of biological sequence alignment requires mathematical fluency in bit score conversions and statistical Expectation values:</p>

        <!-- Worked Example 1 -->
        <div class="worked-example-box">
          <div class="worked-example-header">
            <h4 class="worked-example-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              Worked Example 1: Calculating Bit Score (S') and Statistical Expectation Value (E)
            </h4>
            <span class="worked-example-tag">Karlin-Altschul Formulation</span>
          </div>
          <p><strong>Scenario:</strong> You run a BLASTP search for a 250-amino acid protein against the Swiss-Prot database (comprising 570,000 protein sequences totaling 2.1 × 10<sup>8</sup> amino acids). The top alignment with a homolog yields a raw alignment score <code>S = 185</code>. Using standard BLOSUM62 parameters (<code>λ = 0.267</code>, <code>K = 0.041</code>), calculate the normalized bit score and statistical E-value:</p>
          
          <div class="calculation-step">
            <span class="step-num">Step 1:</span> Calculate the normalized Bit Score (S'):
            <br>The bit score normalizes raw scores across different scoring matrices and gap penalties:
            <br><code>S' = (λ × S - ln(K)) / ln(2)</code>
            <br>Substitute given parameters:
            <br>• <code>λ × S = 0.267 × 185 = 49.395</code>
            <br>• <code>ln(K) = ln(0.041) = -3.194</code>
            <br>• <code>λ × S - ln(K) = 49.395 - (-3.194) = 49.395 + 3.194 = 52.589</code>
            <br>• <code>S' = 52.589 / ln(2) = 52.589 / 0.69315 ≈ <strong>75.87 bits</strong></code>.
          </div>

          <div class="calculation-step">
            <span class="step-num">Step 2:</span> Calculate the effective search space (m × n):
            <br>• Query length (m) = 250 residues.
            <br>• Database length (n) = 2.1 × 10<sup>8</sup> residues.
            <br>• Search space = <code>m × n = 250 × 2.1 × 10<sup>8</sup> = 5.25 × 10<sup>10</sup> residues</code>.
          </div>

          <div class="calculation-step">
            <span class="step-num">Step 3:</span> Calculate the Expectation Value (E):
            <br><code>E = m × n × 2<sup>-S'</sup></code>
            <br>• <code>2<sup>-75.87</sup> = 1.48 × 10<sup>-23</sup></code>
            <br>• <code>E = (5.25 × 10<sup>10</sup>) × (1.48 × 10<sup>-23</sup>) ≈ <strong>7.77 × 10<sup>-13</sup></strong></code>.
            <br><em>Biological Interpretation:</em> An E-value of 7.77 × 10<sup>-13</sup> indicates that one would expect to observe an alignment of this quality purely by random chance in only <strong>7.8 out of every 10 trillion database searches</strong> of this size. Because E &lt;&lt; 10<sup>-5</sup>, this alignment represents incontrovertible proof of biological homology.
          </div>
        </div>

        <!-- Worked Example 2 -->
        <div class="worked-example-box">
          <div class="worked-example-header">
            <h4 class="worked-example-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              Worked Example 2: Comparing blastp vs tblastn for Distant Homolog Discovery
            </h4>
            <span class="worked-example-tag">Algorithm Selection Strategy</span>
          </div>
          <p><strong>Scenario:</strong> You have isolated a novel DNA repair protein in zebrafish (<em>Danio rerio</em>) and wish to identify unannotated orthologs in newly sequenced coral genomic contigs that lack gene prediction models:</p>

          <div class="calculation-step">
            <span class="step-num">Why BLASTN Fails:</span>
            <br>DNA sequences between vertebrates and cnidarians diverged &gt;600 million years ago. Synonymous third-codon wobble positions dilute nucleotide identity to near-random levels (~40–50%), preventing 11-nt exact word seeds from matching.
          </div>

          <div class="calculation-step">
            <span class="step-num">Why TBLASTN Succeeds:</span>
            <br><strong>TBLASTN</strong> takes the zebrafish protein sequence as query and dynamically translates the unannotated coral genomic nucleotide database in all <strong>6 reading frames</strong> on the fly.
            <br>Because protein sequences conserve functional catalytic residues and physicochemical profiles (scored by BLOSUM62) far longer than nucleotide sequences, TBLASTN detects deeply conserved repair motifs with statistically robust E-values (&lt;10<sup>-8</sup>).
          </div>
        </div>
      </section>
`;

if (!html.includes('Karlin-Altschul Statistical Calculations &amp; Worked Examples')) {
  html = html.replace('<!-- Section 6: Step-by-Step Hands-On Query Tutorial -->', workedExamplesHtml + '\n\n      <!-- Section 6: Step-by-Step Hands-On Query Tutorial -->');
}

// Self-Assessment Knowledge Check
const quizHtml = `
      <!-- Section 8B: Knowledge-Check Questions & Pedagogical Explanations -->
      <section id="knowledge-check" class="quiz-section">
        <div class="quiz-header">
          <h2 class="section-heading" style="margin:0;"><span class="num">8B</span> Self-Assessment Knowledge Check</h2>
          <p style="margin:0.5rem 0 0 0; color:var(--text-secondary);">Test your comprehension of BLAST algorithms, Karlin-Altschul statistics, and substitution matrices with these examination questions:</p>
        </div>

        <!-- Question 1 -->
        <div class="quiz-card">
          <div class="quiz-question">1. In NCBI BLAST, what does the Expectation Value (E-value) of an alignment report?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> The percentage probability that the two aligned sequences are true evolutionary homologs.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> The statistical number of distinct alignments with a score equal to or greater than S that would be expected to occur purely by chance in a database of the given size.</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> The percentage of identical amino acid residues along the query length.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> The fraction of unaligned gaps remaining in the pairwise alignment.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: B.</strong> The E-value is a statistical parameter describing the number of hits one can "expect" to see by chance when searching a database of a particular size. It decreases exponentially as the Score (S) of the alignment increases. An E-value of 1 indicates that in a database of the current size, one might expect to see 1 match with a similar score simply by chance. Values below 10<sup>-5</sup> are widely accepted as strong evidence of homology. (A is incorrect as E-value is an expected count, not a percentage probability; C describes percent identity).
          </div>
        </div>

        <!-- Question 2 -->
        <div class="quiz-card">
          <div class="quiz-question">2. When searching for deeply divergent, distant evolutionary protein homologs that separated over 500 million years ago, which substitution matrix is most appropriate?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> BLOSUM80</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> BLOSUM62</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> BLOSUM45</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> PAM30</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: C.</strong> In the BLOSUM (Blocks Substitution Matrix) series, the number represents the identity threshold used to cluster sequences. <strong>BLOSUM45</strong> is derived from sequence alignments clustered at 45% identity, making it tailored specifically for detecting <em>distantly related, divergent proteins</em>. In contrast, higher numbers (BLOSUM80, BLOSUM90) are tailored for closely related proteins. (Note that in the PAM series, the logic is reversed: higher PAM numbers like PAM250 correspond to greater evolutionary distance, while low PAM numbers like PAM30 are for highly similar sequences).
          </div>
        </div>

        <!-- Question 3 -->
        <div class="quiz-card">
          <div class="quiz-question">3. A student searches a 20-amino acid peptide against the NCBI non-redundant (nr) database and obtains an alignment with 100% identity (20/20 matches), but the E-value is relatively high (E = 0.04). Why is the E-value not extremely low despite 100% identity?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> Because the effective search space size (m × n) is multiplied by the query length; for a very short query (m = 20), even a perfect alignment yields a modest bit score relative to the vast multi-billion-residue database.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> The nr database automatically penalizes synthetic peptides.</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> The student forgot to turn off the DUST low-complexity filter.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> Short peptides cannot form hydrogen bonds in the BLAST matrix.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: A.</strong> The Expectation value formula is <code>E = m × n × 2<sup>-S'</sup></code>. Even with 100% identity, a 20-aa alignment has an upper bound on raw score (approx. 20 × 5 = 100 bits under BLOSUM62). When searching a massive database containing hundreds of millions of sequences (n &gt; 10<sup>11</sup>), a short 20-aa sequence has a non-negligible mathematical likelihood of appearing by random chance (E = 0.04), illustrating that statistical significance is intrinsically tied to query length and database size.
          </div>
        </div>

        <!-- Question 4 -->
        <div class="quiz-card">
          <div class="quiz-question">4. Why does the BLAST algorithm utilize an affine gap penalty (where opening a gap costs more than extending an existing gap, e.g. -11 open, -1 extend)?</div>
          <ul class="quiz-options">
            <li class="quiz-option"><span class="quiz-option-key">A.</span> In natural biological evolution, a single mutational insertion or deletion event frequently adds or deletes multiple contiguous amino acids simultaneously.</li>
            <li class="quiz-option"><span class="quiz-option-key">B.</span> Linear gap penalties require too much computer memory.</li>
            <li class="quiz-option"><span class="quiz-option-key">C.</span> Affine gap penalties force the alignment to ignore all introns.</li>
            <li class="quiz-option"><span class="quiz-option-key">D.</span> It allows DNA polymerases to bypass STOP codons during translation.</li>
          </ul>
          <div class="quiz-explanation">
            <strong>Correct Answer: A.</strong> Natural evolutionary insertions and deletions (indels) typically occur as single biological events that introduce or delete contiguous blocks of nucleotides/amino acids (e.g. via unequal crossing over or replication slippage). Biologically, opening a gap represents an initial mutational event and incurs a heavy penalty (e.g. -11), whereas extending the gap by additional residues reflects the length of that same single mutational event and is penalized much more leniently (e.g. -1 per residue). This affine model (<em>Gap Cost = Open + Extend × Length</em>) produces far more biologically realistic alignments than linear models.
          </div>
        </div>
      </section>
`;

if (!html.includes('Self-Assessment Knowledge Check')) {
  html = html.replace('<!-- Section 9: References -->', quizHtml + '\n\n      <!-- Section 9: References -->');
}

// Update references
const updatedRefs = `
        <h2 class="section-heading"><span class="num">9</span> Academic References &amp; Authoritative Literature</h2>
        <ol style="margin-left: 1.5rem; line-height: 1.9;">
          <li><strong>Altschul, S. F., Gish, W., Miller, W., Myers, E. W., &amp; Lipman, D. J.</strong> (1990). Basic local alignment search tool. <em>Journal of Molecular Biology</em>, 215(3), 403–410. <span class="ref-doi">doi:10.1016/S0022-2836(05)80360-2</span> <span class="ref-doi">PMID: 2231712</span></li>
          <li><strong>Altschul, S. F., Madden, T. L., Schäffer, A. A., Zhang, J., Zhang, Z., Miller, W., &amp; Lipman, D. J.</strong> (1997). Gapped BLAST and PSI-BLAST: a new generation of protein database search programs. <em>Nucleic Acids Research</em>, 25(17), 3389–3402. <span class="ref-doi">doi:10.1093/nar/25.17.3389</span> <span class="ref-doi">PMID: 9254694</span></li>
          <li><strong>Karlin, S., &amp; Altschul, S. F.</strong> (1990). Methods for assessing the statistical significance of molecular sequence features by using general scoring schemes. <em>Proceedings of the National Academy of Sciences USA</em>, 87(6), 2264–2268. <span class="ref-doi">doi:10.1073/pnas.87.6.2264</span> <span class="ref-doi">PMID: 2315319</span></li>
          <li><strong>Needleman, S. B., &amp; Wunsch, C. D.</strong> (1970). A general method applicable to the search for similarities in the amino acid sequence of two proteins. <em>Journal of Molecular Biology</em>, 48(3), 443–453. <span class="ref-doi">doi:10.1016/0022-2836(70)90057-4</span> <span class="ref-doi">PMID: 5420325</span></li>
          <li><strong>Smith, T. F., &amp; Waterman, M. S.</strong> (1981). Identification of common molecular subsequences. <em>Journal of Molecular Biology</em>, 147(1), 195–197. <span class="ref-doi">doi:10.1016/0022-2836(81)90087-5</span> <span class="ref-doi">PMID: 7265238</span></li>
          <li><strong>Henikoff, S., &amp; Henikoff, J. G.</strong> (1992). Amino acid substitution matrices from protein blocks. <em>Proceedings of the National Academy of Sciences USA</em>, 89(22), 10915–10919. <span class="ref-doi">doi:10.1073/pnas.89.22.10915</span> <span class="ref-doi">PMID: 1438297</span></li>
        </ol>
`;

html = html.replace(/<h2 class="section-heading"><span class="num">9<\/span> Academic References &amp; Authoritative Literature<\/h2>[\s\S]*?<\/ol>/, updatedRefs.trim());

fs.writeFileSync('library/ncbi-blast.html', html, 'utf8');
console.log('library/ncbi-blast.html upgraded successfully!');
