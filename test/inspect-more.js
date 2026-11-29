const fs = require('fs');

function inspectMatches(file) {
  console.log(`\n=== Matches in ${file} ===`);
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    if (/\$|\\frac|\\times|\\approx|ext\{/.test(line)) {
      if (line.trim().length > 0 && !line.includes('//') && !line.includes('/*')) {
        console.log(`Line ${idx + 1}: ${line.trim().substring(0, 120)}`);
      }
    }
  });
}

inspectMatches('server.js');
inspectMatches('index.html');
inspectMatches('js/app.js');
inspectMatches('js/scientific-renderer.js');
