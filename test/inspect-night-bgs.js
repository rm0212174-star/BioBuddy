const fs = require('fs');
const css = fs.readFileSync('css/style.css', 'utf8');

const regex = /\[data-theme=["']night["']\][^{]+{([^}]+)}/g;
let m;
const bgColors = {};
while ((m = regex.exec(css)) !== null) {
  const block = m[1];
  const lines = block.split(';');
  lines.forEach(l => {
    if (l.includes('background') || l.includes('border') || l.includes('color')) {
      const trimmed = l.trim();
      bgColors[trimmed] = (bgColors[trimmed] || 0) + 1;
    }
  });
}

console.log('Background and color properties in [data-theme="night"] rules:');
const sorted = Object.entries(bgColors).sort((a,b) => b[1] - a[1]);
console.log(sorted.slice(0, 50).map(([k, v]) => `${v}x: ${k}`).join('\n'));
