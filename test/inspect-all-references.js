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
  console.log(`\n================== REFERENCES IN ${f} ==================`);
  const idx = content.indexOf('Academic Citations') !== -1 ? content.indexOf('Academic Citations') : content.indexOf('References');
  if (idx !== -1) {
    console.log(content.slice(idx, idx + 2500));
  } else {
    console.log('References heading not found');
  }
});
