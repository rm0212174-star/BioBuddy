const fs = require('fs');

const ekPath = 'library/enzyme-kinetics.html';
let content = fs.readFileSync(ekPath, 'utf8');

content = content.replace(/ubstrate \(\$\[S\]\s*\\?to\s*infty\$\) completely/g, 'ubstrate ($[S] \\to \\infty$) completely');
content = content.replace(/ubstrate \(\$\[S\]\s*\to\s*infty\$\) completely/g, 'ubstrate ($[S] \\to \\infty$) completely');
// Also handle tab
content = content.replace(/ubstrate \(\$\[S\] \to infty\$\) completely/g, 'ubstrate ($[S] \\to \\infty$) completely');
content = content.replace(/\$\[S\]\s*\to\s*infty\$/g, '$[S] \\to \\infty$');
content = content.replace(/\$\[S\]\s*\\to\s*infty\$/g, '$[S] \\to \\infty$');

content = content.replace(/K_m \+ \[S\]\}\s*approx\s*\\left/g, 'K_m + [S]} \\approx \\left');
content = content.replace(/\$K_m approx K_d/g, '$K_m \\approx K_d');

fs.writeFileSync(ekPath, content, 'utf8');
console.log('Fixed specific bare tokens in enzyme-kinetics.html');
