const fs = require('fs');
const css = fs.readFileSync('css/style.css', 'utf8');
const lines = css.split('\n');
const nightSelectors = [];
lines.forEach((l, i) => {
  if (l.includes('data-theme="night"') || l.includes('data-theme="dark"') || l.includes('.night-theme')) {
    nightSelectors.push((i + 1) + ': ' + l.trim());
  }
});
console.log('Total night rules:', nightSelectors.length);
console.log(nightSelectors.slice(0, 100).join('\n'));
