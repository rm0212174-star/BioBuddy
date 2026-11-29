const fs = require('fs');

const qpcr = fs.readFileSync('library/rt-qpcr.html', 'utf8');
const idx = qpcr.indexOf('Worked Problem');
if (idx !== -1) {
  console.log(qpcr.slice(idx, idx + 3500));
} else {
  // search for 2^-
  const idx2 = qpcr.indexOf('Livak');
  console.log(qpcr.slice(idx2, idx2 + 2500));
}
