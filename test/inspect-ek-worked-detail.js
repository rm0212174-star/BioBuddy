const fs = require('fs');

const ek = fs.readFileSync('library/enzyme-kinetics.html', 'utf8');
const idx = ek.indexOf('Complete Worked Problem: Determination of Km and Vmax');
console.log(ek.slice(idx, idx + 4000));
