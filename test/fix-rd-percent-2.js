const fs = require('fs');

const rdPath = 'library/restriction-digestion.html';
let content = fs.readFileSync(rdPath, 'utf8');

const target = '            $$\\text{Glycerol } \\% = \\frac{0.75 \\mu\\text{L} \\times 50%}{50 \\mu\\text{L}} = \\mathbf{0.75%} \\ll 5\\% quad \\text{(Safe from star activity)}$$';
const replacement = '            $$\\text{Glycerol } \\% = \\frac{0.75\\ \\mu\\text{L} \\times 50\\%}{50\\ \\mu\\text{L}} = \\mathbf{0.75\\%} \\ll 5\\% \\quad \\text{(Safe from star activity)}$$';

if (!content.includes(target)) {
  console.error('Target not found in restriction-digestion.html!');
  process.exit(1);
}

content = content.replace(target, () => replacement);
fs.writeFileSync(rdPath, content, 'utf8');
console.log('Successfully replaced line in restriction-digestion.html!');
