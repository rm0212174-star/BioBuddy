const fs = require('fs');

const headPart = fs.readFileSync('test/temp_head.html', 'utf8');

// Build the body in high-density, authoritative academic prose
let body = `<main class="resources-card" role="main">
      
      <div class="resources-header">
        <div class="badge-row">
          <span class="resource-badge">Biotechnology Academic Library</span>
          <span class="resource-badge" style="background:var(--color-accent-subtle); color:var(--color-accent); border-color:var(--color-accent);">Curriculum Guides</span>
          <span class="resource-badge" style="background:#fef3c7; color:#b45309; border-color:#fde68a;">GATE XL &amp; CSIR NET</span>
        </div>
        
        <h1 class="page-title">Biotechnology Learning Resources &amp; Curriculum Guides</h1>
        <p class="page-lead">Rigorous, peer-reviewed study notes, laboratory protocols, biochemical mechanisms, computational bioinformatics tutorials, and competitive examination problem sets structured for undergraduate, postgraduate, and life sciences researchers.</p>
      </div>

      <!-- Featured Learning Library Banner -->
      <div style="background:linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-accent-light) 100%); border:1px solid var(--color-primary-border); border-radius:var(--radius-md); padding:1.5rem; margin:1.5rem 0 2rem 0;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
          <div>
            <div style="display:inline-flex; align-items:center; gap:0.4rem; font-size:0.78rem; font-weight:700; text-transform:uppercase; color:var(--color-primary); margin-bottom:0.35rem;">
              <span>&#128218;</span> BioBuddy Technical Learning Library
            </div>
            <h3 style="font-size:1.25rem; font-weight:800; color:var(--text-main); margin-bottom:0.4rem;">In-Depth Peer-Reviewed Educational Treatises</h3>
            <p style="font-size:0.92rem; color:var(--text-secondary); margin:0; max-width:640px;">
              Explore 6 comprehensive technical guides featuring original vector diagrams, reaction kinetics, and laboratory troubleshooting matrices.
            </p>
          </div>
          <a href="/library" style="background:var(--color-primary); color:#ffffff; font-weight:700; font-size:0.88rem; padding:0.6rem 1.25rem; border-radius:var(--radius-full); text-decoration:none; display:inline-flex; align-items:center; gap:0.4rem;">
            Explore Library Hub &rarr;
          </a>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:1rem;">
          <a href="/library/pcr" style="font-size:0.8rem; font-weight:600; background:var(--bg-surface); border:1px solid var(--border-color); padding:0.25rem 0.65rem; border-radius:var(--radius-full); color:var(--text-main); text-decoration:none;">PCR Kinetics &rarr;</a>
          <a href="/library/dna-replication" style="font-size:0.8rem; font-weight:600; background:var(--bg-surface); border:1px solid var(--border-color); padding:0.25rem 0.65rem; border-radius:var(--radius-full); color:var(--text-main); text-decoration:none;">DNA Replication &rarr;</a>
          <a href="/library/glycolysis" style="font-size:0.8rem; font-weight:600; background:var(--bg-surface); border:1px solid var(--border-color); padding:0.25rem 0.65rem; border-radius:var(--radius-full); color:var(--text-main); text-decoration:none;">Glycolysis (EMP) &rarr;</a>
          <a href="/library/sds-page" style="font-size:0.8rem; font-weight:600; background:var(--bg-surface); border:1px solid var(--border-color); padding:0.25rem 0.65rem; border-radius:var(--radius-full); color:var(--text-main); text-decoration:none;">SDS-PAGE Protocol &rarr;</a>
          <a href="/library/crispr-cas9" style="font-size:0.8rem; font-weight:600; background:var(--bg-surface); border:1px solid var(--border-color); padding:0.25rem 0.65rem; border-radius:var(--radius-full); color:var(--text-main); text-decoration:none;">CRISPR-Cas9 Editing &rarr;</a>
          <a href="/library/ncbi-blast" style="font-size:0.8rem; font-weight:600; background:var(--bg-surface); border:1px solid var(--border-color); padding:0.25rem 0.65rem; border-radius:var(--radius-full); color:var(--text-main); text-decoration:none;">NCBI BLAST Tutorial &rarr;</a>
        </div>
      </div>
  
      <!-- Table of Contents -->
      <nav class="toc-box" aria-label="Table of Contents">
        <div class="toc-title">
          <span>&#128218;</span> <strong>Curriculum Subjects &amp; Practical Guides</strong>
        </div>
        <ul class="toc-list">
          <li><a href="#sec-molbio">1. Molecular Biology &amp; Central Dogma</a></li>
          <li><a href="#sec-biochem">2. Biochemistry &amp; Michaelis-Menten Kinetics</a></li>
          <li><a href="#sec-genetics">3. Genetics, Linkage &amp; Epigenetics</a></li>
          <li><a href="#sec-cellbio">4. Cell Biology, Checkpoints &amp; Apoptosis</a></li>
          <li><a href="#sec-immunology">5. Immunology &amp; Monoclonal Antibodies</a></li>
          <li><a href="#sec-microbio">6. Microbiology &amp; Fermentation Kinetics</a></li>
          <li><a href="#sec-techniques">7. Recombinant DNA &amp; Genetic Engineering</a></li>
          <li><a href="#sec-bioinfo">8. Bioinformatics &amp; Sequence Algorithms</a></li>
          <li><a href="#sec-industrial">9. Industrial Biotechnology &amp; Bioreactor Aeration</a></li>
          <li><a href="#sec-biostats">10. Biostatistics &amp; Experimental Design</a></li>
          <li><a href="#sec-tools">11. BioBuddy Original Tools: Manual &amp; Worked Examples</a></li>
          <li><a href="#sec-protocols">12. Verified Laboratory Protocols &amp; SOPs</a></li>
          <li><a href="#sec-glossary">13. Essential Biotechnology Glossary (25 Terms)</a></li>
          <li><a href="#sec-faq">14. Frequently Asked Academic Questions</a></li>
        </ul>
      </nav>
`;

fs.writeFileSync('test/temp_body_start.html', body, 'utf8');
console.log('temp_body_start.html written.');
