const fs = require('fs');

['western-blot.html', 'restriction-digestion.html', 'enzyme-kinetics.html'].forEach(f => {
  const content = fs.readFileSync('library/' + f, 'utf8');
  console.log(`\n=== BARE MU SNIPPETS IN ${f} ===`);
  const matches = [...content.matchAll(/[^a-zA-Z\\]mu([a-zA-Z]*)/g)].map(m => {
    const idx = m.index;
    return content.slice(Math.max(0, idx - 10), Math.min(content.length, idx + 25));
  });
  matches.forEach((m, idx) => console.log(`${idx+1}: ${JSON.stringify(m)}`));
});
