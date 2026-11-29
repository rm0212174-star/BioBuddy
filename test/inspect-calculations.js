const fs = require('fs');

function inspectSection(file, startPattern, length = 1500) {
  const content = fs.readFileSync('library/' + file, 'utf8');
  const idx = content.indexOf(startPattern);
  if (idx === -1) {
    console.log(`[${file}] Pattern not found: ${startPattern}`);
    return;
  }
  console.log(`=== [${file}] Section at "${startPattern}" ===`);
  console.log(content.slice(idx, idx + length));
  console.log('----------------------------------------------------');
}

// 1. Restriction Digestion Calculations
inspectSection('restriction-digestion.html', 'Calculation 1:', 1400);
inspectSection('restriction-digestion.html', 'Calculation 2:', 1400);

// 2. Enzyme Kinetics Calculations
inspectSection('enzyme-kinetics.html', 'Step-by-Step Worked Numerical Calculation', 2000);

// 3. Sanger Sequencing Calculations
inspectSection('sanger-sequencing.html', 'Calculation 1:', 1200);
inspectSection('sanger-sequencing.html', 'Calculation 2:', 1200);

// 4. RT-qPCR Calculations
inspectSection('rt-qpcr.html', 'Step-by-Step Worked Relative Quantification', 2000);
