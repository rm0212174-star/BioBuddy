const fs = require('fs');

const qpcr = fs.readFileSync('library/rt-qpcr.html', 'utf8');
const lines = qpcr.split('\n');
lines.forEach((l, i) => {
  if (l.includes('Calculation') || l.includes('Worked') || l.includes('BAX') || l.includes('GAPDH') || l.includes('Delta Delta')) {
    console.log((i+1) + ': ' + l.trim());
  }
});
