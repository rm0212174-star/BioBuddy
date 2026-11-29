const fs = require('fs');

['sanger-sequencing.html', 'rt-qpcr.html', 'sequence-alignment.html'].forEach(f => {
  const content = fs.readFileSync('library/' + f, 'utf8');
  console.log(`\n--- INSPECTING ${f} ---`);

  // Check for bare LaTeX commands inside math mode
  const mathBlocks = [...content.matchAll(/\$([^\$]+)\$/g)].map(m => m[1]);
  console.log('Math blocks found:', mathBlocks.length);

  const suspicious = [];
  mathBlocks.forEach(m => {
    // Look for words that are LaTeX keywords without a backslash
    const tokens = ['frac', 'times', 'text', 'cdot', 'approx', 'mathbf', 'Delta', 'mu', 'sum', 'quad', 'implies', 'left', 'right', 'sqrt', 'le', 'ge'];
    tokens.forEach(tok => {
      // match token not preceded by backslash and not part of another word
      const re = new RegExp(`(?<!\\\\)\\b${tok}\\b`, 'g');
      if (re.test(m)) {
        suspicious.push({ tok, sample: m.slice(0, 50) });
      }
    });
  });

  if (suspicious.length > 0) {
    console.log(`Suspicious tokens in math blocks (${suspicious.length}):`, suspicious.slice(0, 10));
  } else {
    console.log('No suspicious bare LaTeX keywords in math blocks.');
  }
});
