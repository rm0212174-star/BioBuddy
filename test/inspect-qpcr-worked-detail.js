const fs = require('fs');

const qpcr = fs.readFileSync('library/rt-qpcr.html', 'utf8');
const lines = qpcr.split('\n');
console.log(lines.slice(810, 875).join('\n'));
