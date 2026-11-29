const fs = require('fs');

const files = [
  'resources.html',
  'library/pcr.html',
  'library/dna-replication.html',
  'library/glycolysis.html',
  'library/sds-page.html',
  'library/crispr-cas9.html',
  'library/ncbi-blast.html'
];

files.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  const hasKatexCss = content.includes('katex.min.css');
  const hasKatexJs = content.includes('katex.min.js');
  const hasAutoRender = content.includes('auto-render.min.js');
  console.log(`${f}: katexCss=${hasKatexCss}, katexJs=${hasKatexJs}, autoRender=${hasAutoRender}`);
});
