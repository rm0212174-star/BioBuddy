const fs = require('fs');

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

guides.forEach(g => {
  let c = fs.readFileSync(g, 'utf8');
  c = c.replace(/overflow-x:\s*hidden;\s*max-width:\s*100vw;/g, 'overflow-x: clip;\n    max-width: 100%;');
  fs.writeFileSync(g, c, 'utf8');
});

console.log('Applied overflow-x: clip across all 12 guides!');
