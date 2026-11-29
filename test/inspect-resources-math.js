const fs = require('fs');

const content = fs.readFileSync('resources.html', 'utf8');
const lines = content.split('\n');

console.log('Total lines in resources.html:', lines.length);

lines.forEach((line, idx) => {
  if (/\$|\\frac|\\times|\\approx|\\cdot|\\mu\b|\x09ext|\x0crac|\x08eta|\x09imes|ext\{|1imes|10ext/.test(line)) {
    console.log(`L${idx + 1}: ${line.trim()}`);
  }
});
