const fs = require('fs');

const olderGuides = [
  'library/pcr.html',
  'library/sds-page.html',
  'library/glycolysis.html',
  'library/dna-replication.html',
  'library/crispr-cas9.html',
  'library/ncbi-blast.html'
];

olderGuides.forEach(file => {
  console.log(`\n================= ${file} =================`);
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  lines.forEach((l, idx) => {
    if (/\$|\\frac|\\times|\\approx|\\cdot|\\mu\b|\x09ext|\x0crac|\x08eta|\x09imes|ext\{|1imes|10ext|\(T_m\)|\(Delta|\(	ext/.test(l)) {
      console.log(`L${idx+1}: ${l.trim().substring(0, 130)}`);
    }
  });
});
