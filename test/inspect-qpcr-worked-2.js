const fs = require('fs');

const qpcr = fs.readFileSync('library/rt-qpcr.html', 'utf8');
const idx = qpcr.indexOf('worked');
if (idx !== -1) {
  console.log(qpcr.slice(idx, idx + 3500));
} else {
  console.log('worked not found');
}
