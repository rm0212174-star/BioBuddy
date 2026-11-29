const fs = require('fs');
const path = require('path');

const targetFiles = [
  'index.html',
  'css/style.css',
  ...fs.readdirSync('js')
    .filter(f => f.endsWith('.js') && !f.endsWith('.min.js') && !f.includes('backup') && !f.includes('before_refine'))
    .map(f => path.join('js', f))
];

for (const file of targetFiles) {
  if (!fs.existsSync(file)) continue;
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  lines.forEach((l, idx) => {
    if (/font-family|fontFamily/i.test(l)) {
      console.log(`${file}:${idx+1}: ${l.trim().substring(0, 120)}`);
    }
  });
}
