const fs = require('fs');

const files = [
  'js/study-material/curriculum-data.js',
  'js/study-material/chapters-content.js',
  'js/study-material/study-material-engine.js',
  'css/study-material.css',
  'index.html',
  'about.html',
  'resources.html'
];

let totalViolations = 0;

files.forEach(f => {
  if (!fs.existsSync(f)) return;
  const content = fs.readFileSync(f, 'utf8');
  const lines = content.split('\n');
  lines.forEach((l, i) => {
    // Check if line contains $ that is NOT JS template literal ${
    const matches = l.match(/\$(?!\{)/g);
    if (matches) {
      console.log(`[VIOLATION] ${f}:${i+1}: ${l.trim()}`);
      totalViolations += matches.length;
    }
  });
});

console.log(`\nAudit completed: ${totalViolations} raw non-template dollar signs found.`);
process.exit(totalViolations === 0 ? 0 : 1);
