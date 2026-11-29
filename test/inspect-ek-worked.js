const fs = require('fs');

const ek = fs.readFileSync('library/enzyme-kinetics.html', 'utf8');
const idx = ek.indexOf('<div class="worked-box">');
if (idx !== -1) {
  console.log(ek.slice(idx, idx + 2500));
} else {
  console.log('worked-box not found');
}
