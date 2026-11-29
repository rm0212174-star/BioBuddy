const fs = require('fs');

['western-blot.html', 'restriction-digestion.html', 'enzyme-kinetics.html', 'sanger-sequencing.html', 'rt-qpcr.html', 'sequence-alignment.html'].forEach(f => {
  const content = fs.readFileSync('library/' + f, 'utf8');
  const matches = [...content.matchAll(/[^a-zA-Z\\]approx/g)].map(m => {
    const idx = m.index;
    return content.slice(Math.max(0, idx - 10), Math.min(content.length, idx + 25));
  });
  if (matches.length > 0) {
    console.log(`\n=== APPROX IN ${f} (${matches.length}) ===`);
    matches.forEach((m, idx) => console.log(`${idx+1}: ${JSON.stringify(m)}`));
  }
});
