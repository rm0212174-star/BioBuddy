const fs = require('fs');
const content = fs.readFileSync('library/western-blot.html', 'utf8');

const lines = content.split('\n');
lines.forEach((l, i) => {
  if (l.includes('katex') || l.includes('renderMathInElement')) {
    console.log(`L${i+1}: ${l.trim()}`);
  }
});
