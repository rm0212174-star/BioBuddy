const fs = require('fs');

const files = [
  'western-blot.html',
  'restriction-digestion.html',
  'enzyme-kinetics.html',
  'sanger-sequencing.html',
  'rt-qpcr.html',
  'sequence-alignment.html'
];

files.forEach(f => {
  const content = fs.readFileSync('library/' + f, 'utf8');
  console.log('=== ' + f + ' ===');
  const lines = content.split('\n');
  lines.forEach((l, idx) => {
    if (l.includes('katex') || l.includes('renderMathInElement')) {
      console.log((idx + 1) + ': ' + l.trim());
    }
  });
});
