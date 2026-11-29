const fs = require('fs');

const files = [
  'resources.html',
  'library/pcr.html',
  'library/sds-page.html',
  'library/glycolysis.html',
  'library/dna-replication.html',
  'library/crispr-cas9.html',
  'library/ncbi-blast.html'
];

files.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  console.log(f, 'has </head>:', content.includes('</head>'));
});
