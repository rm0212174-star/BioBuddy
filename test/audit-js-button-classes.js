const fs = require('fs');
const path = require('path');

const jsFiles = fs.readdirSync('js').filter(f => f.endsWith('.js'));
const btnClasses = new Set();

for (const file of jsFiles) {
  const content = fs.readFileSync(path.join('js', file), 'utf8');
  const btnRegex = /<button[^>]*class=["']([^"']+)["'][^>]*>/gi;
  let m;
  while ((m = btnRegex.exec(content)) !== null) {
    m[1].split(/\s+/).forEach(c => {
      // Exclude template string placeholders
      if (!c.includes('$') && !c.includes('{') && !c.includes('}')) {
        btnClasses.add(c);
      }
    });
  }
}
console.log('Unique JS button classes:', Array.from(btnClasses).sort());
