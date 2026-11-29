const fs = require('fs');

const wb = fs.readFileSync('library/western-blot.html', 'utf8');

console.log('--- ALL TABS IN western-blot.html ---');
let matches = [];
for (let i = 0; i < wb.length; i++) {
  if (wb[i] === '\t') {
    matches.push(wb.slice(Math.max(0, i - 10), Math.min(wb.length, i + 15)));
  }
}
console.log(`Found ${matches.length} tabs. Sample snippets:`);
matches.slice(0, 30).forEach((s, idx) => console.log(`${idx+1}: ${JSON.stringify(s)}`));

console.log('--- ALL FORMFEEDS IN western-blot.html ---');
let ffMatches = [];
for (let i = 0; i < wb.length; i++) {
  if (wb[i] === '\f') {
    ffMatches.push(wb.slice(Math.max(0, i - 10), Math.min(wb.length, i + 15)));
  }
}
console.log(`Found ${ffMatches.length} formfeeds:`);
ffMatches.forEach((s, idx) => console.log(`${idx+1}: ${JSON.stringify(s)}`));

console.log('--- ALL BACKSPACES IN western-blot.html ---');
let bsMatches = [];
for (let i = 0; i < wb.length; i++) {
  if (wb[i] === '\x08') {
    bsMatches.push(wb.slice(Math.max(0, i - 10), Math.min(wb.length, i + 15)));
  }
}
console.log(`Found ${bsMatches.length} backspaces:`);
bsMatches.forEach((s, idx) => console.log(`${idx+1}: ${JSON.stringify(s)}`));
