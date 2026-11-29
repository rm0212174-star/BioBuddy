const fs = require('fs');

const rdPath = 'library/restriction-digestion.html';
let content = fs.readFileSync(rdPath, 'utf8');

// Replace unescaped % inside math formulas in restriction-digestion.html
content = content.replace(
  '$$\\text{Glycerol } \\% = \\frac{0.75 \\mu\\text{L} \\times 50%}{50 \\mu\\text{L}} = \\mathbf{0.75%} \\ll 5\\%$$',
  '$$\\text{Glycerol } \\% = \\frac{0.75\\ \\mu\\text{L} \\times 50\\%}{50\\ \\mu\\text{L}} = \\mathbf{0.75\\%} \\ll 5\\%$$'
);

fs.writeFileSync(rdPath, content, 'utf8');
console.log('Fixed unescaped percent in restriction-digestion.html');
