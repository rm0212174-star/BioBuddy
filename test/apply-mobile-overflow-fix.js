const fs = require('fs');

// 1. Fix library/pcr.html
let pcr = fs.readFileSync('library/pcr.html', 'utf8');
pcr = pcr.replace(/\(2\^\{30\}\s*approx\s*1\.07\s*\\times\s*10\^9\)/g, '$2^{30} \\approx 1.07 \\times 10^9$');
pcr = pcr.replace(/\(2\^n\)/g, '$2^n$');
pcr = pcr.replace(/\(\(C_q\)\s*or\s*\(C_t\)\)/g, '($C_q$ or $C_t$)');
pcr = pcr.replace(/\(2\^\{-DeltaDelta C_t\}\)/g, '$2^{-\\Delta\\Delta C_t}$');
fs.writeFileSync('library/pcr.html', pcr, 'utf8');

// 2. Fix library/ncbi-blast.html
let blast = fs.readFileSync('library/ncbi-blast.html', 'utf8');
blast = blast.replace(/\(\\beta\)-chain/g, '$\\beta$-chain');
blast = blast.replace(/\(O\(M \\times N\)\)/g, '$O(M \\times N)$');
blast = blast.replace(/where \(M\) is query length and \(N\) is/g, 'where $M$ is query length and $N$ is');
fs.writeFileSync('library/ncbi-blast.html', blast, 'utf8');

// 3. Fix mobile overflow CSS in all 12 guides
const guides = [
  'library/western-blot.html',
  'library/restriction-digestion.html',
  'library/enzyme-kinetics.html',
  'library/sanger-sequencing.html',
  'library/rt-qpcr.html',
  'library/sequence-alignment.html',
  'library/pcr.html',
  'library/sds-page.html',
  'library/glycolysis.html',
  'library/dna-replication.html',
  'library/crispr-cas9.html',
  'library/ncbi-blast.html'
];

const mobileFixCss = `
  /* Responsive Mobile Viewport Safeguards */
  html, body {
    overflow-x: hidden;
    max-width: 100vw;
  }
  .article-container, .guide-container, .content-section, .article-hero, .worked-box, .formula-card, .callout {
    max-width: 100%;
    overflow: hidden;
  }
  .table-responsive, .table-wrapper {
    width: 100%;
    max-width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  .katex-display {
    overflow-x: auto;
    overflow-y: hidden;
    max-width: 100%;
    padding: 4px 0;
  }
</style>`;

guides.forEach(g => {
  let c = fs.readFileSync(g, 'utf8');
  if (!c.includes('/* Responsive Mobile Viewport Safeguards */')) {
    c = c.replace('</style>', () => mobileFixCss);
    fs.writeFileSync(g, c, 'utf8');
  }
});

console.log('Mobile overflow and formula fixes applied successfully!');
