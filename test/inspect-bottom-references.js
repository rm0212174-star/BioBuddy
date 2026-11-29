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
  const idx = content.lastIndexOf('id="sec-references"') !== -1 ? content.lastIndexOf('id="sec-references"') : content.lastIndexOf('id="academic-references"');
  if (idx !== -1) {
    console.log(content.slice(idx, idx + 1800));
  } else {
    console.log('Reference section not found');
  }
});
