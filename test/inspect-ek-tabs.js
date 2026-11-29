const fs = require('fs');

const content = fs.readFileSync('library/enzyme-kinetics.html', 'utf8');

// Find all matches of tab in enzyme-kinetics.html
let tabMatches = [];
for (let i = 0; i < content.length; i++) {
  if (content[i] === '\t') {
    tabMatches.push(content.slice(Math.max(0, i - 15), Math.min(content.length, i + 25)));
  }
}
console.log('Tabs in enzyme-kinetics:', tabMatches);

// Check for bare infty, rightleftharpoons, xrightarrow, etc.
const arrows = [
  'to', 'infty', 'rightleftharpoons', 'xrightarrow', 'approx', 'cdot', 'pm', 'le', 'ge'
];
arrows.forEach(tok => {
  const matches = [...content.matchAll(new RegExp(`(?<!\\\\)\\b${tok}\\b`, 'g'))];
  // Filter out normal English words: 'to' in text is common, but inside $...$ it's math
});
