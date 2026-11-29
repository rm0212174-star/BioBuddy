const fs = require('fs');

function inspectCorruptions(filePath) {
  console.log('=== Inspecting:', filePath, '===');
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    if (/\t+ext|\t+imes|\x0crac|\x08eta|1imes|10ext|ext\{|\\frac\{|\$\$/.test(line)) {
      console.log(`Line ${idx + 1}: ${line.trim().substring(0, 140)}`);
    }
  });
}

inspectCorruptions('resources.html');
inspectCorruptions('library/pcr.html');
inspectCorruptions('library/sds-page.html');
inspectCorruptions('library/glycolysis.html');
