const fs = require('fs');

const bioExcelCode = fs.readFileSync('js/bio-excel.js', 'utf8');
console.log('--- BioExcel Exports / Methods ---');
const beMatches = bioExcelCode.match(/function\s+([a-zA-Z0-9_]+)|([a-zA-Z0-9_]+)\s*:\s*function/g) || [];
console.log(beMatches.slice(0, 30));

const graphStudioCode = fs.readFileSync('js/graph-studio.js', 'utf8');
console.log('--- GraphStudio Exports / Methods ---');
const gsMatches = graphStudioCode.match(/function\s+([a-zA-Z0-9_]+)|([a-zA-Z0-9_]+)\s*:\s*function/g) || [];
console.log(gsMatches.slice(0, 30));
