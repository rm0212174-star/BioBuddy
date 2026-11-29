const fs = require('fs');

const files = [
  'western-blot.html',
  'restriction-digestion.html',
  'enzyme-kinetics.html',
  'sanger-sequencing.html',
  'rt-qpcr.html',
  'sequence-alignment.html'
];

files.forEach(f => {
  const content = fs.readFileSync('library/' + f, 'utf8');
  console.log(`\n================== CHECKING UNBALANCED $ IN ${f} ==================`);
  const lines = content.split('\n');
  let openMath = false;
  let openLine = -1;

  lines.forEach((line, idx) => {
    // ignore the KaTeX script config line
    if (line.includes('renderMathInElement')) return;

    // Remove escaped dollars \$
    const clean = line.replace(/\\\$/g, '');
    const dollars = (clean.match(/\$/g) || []).length;

    if (dollars % 2 !== 0) {
      if (!openMath) {
        openMath = true;
        openLine = idx + 1;
        console.log(`[OPEN] Line ${openLine}: ${line.trim().slice(0, 100)}`);
      } else {
        openMath = false;
        console.log(`[CLOSE] Line ${idx + 1}: ${line.trim().slice(0, 100)} (was opened at ${openLine})`);
      }
    }
  });

  if (openMath) {
    console.log(`[ERROR] File ${f} ends with unclosed math from line ${openLine}!`);
  } else {
    console.log(`[OK] All multi-line math blocks in ${f} are balanced.`);
  }
});
