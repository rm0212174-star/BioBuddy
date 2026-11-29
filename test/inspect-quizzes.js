const fs = require('fs');

function checkFile(f) {
  const c = fs.readFileSync(f, 'utf8');
  const lines = c.split('\n');
  const hits = [];
  lines.forEach((l, idx) => {
    if (/\$|\\frac|\\times|\\approx|ext\{|1imes|10ext/.test(l)) {
      if (!l.includes('template literal') && !l.includes('`') && !l.includes('${')) {
        hits.push(`L${idx+1}: ${l.trim().substring(0, 100)}`);
      }
    }
  });
  console.log(`\n=== ${f}: ${hits.length} non-template hits ===`);
  hits.slice(0, 20).forEach(h => console.log(h));
}

checkFile('js/exam-prep.js');
checkFile('server.js');
checkFile('js/ai-assistant.js');
