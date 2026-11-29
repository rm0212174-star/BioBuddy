const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const btnRegex = /<button[^>]*class=["']([^"']+)["'][^>]*>/gi;
let m;
const classes = new Set();
const buttonInstances = [];
while ((m = btnRegex.exec(html)) !== null) {
  const classStr = m[1];
  buttonInstances.push(classStr);
  classStr.split(/\s+/).forEach(c => classes.add(c));
}
console.log('Unique button classes count:', classes.size);
console.log('Button classes:', Array.from(classes).sort());

// Also find buttons without class
const noClassRegex = /<button(?![^>]*class=)[^>]*>/gi;
let noClassCount = 0;
while (noClassRegex.exec(html) !== null) {
  noClassCount++;
}
console.log('Buttons with no class attribute:', noClassCount);
