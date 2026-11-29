const fs = require('fs');

let c = fs.readFileSync('resources.html', 'utf8');

// Fix accidental replacements in CSS variables
c = c.replace(/var\(--color-primary-l\\+right\)/g, 'var(--color-primary-light)');
c = c.replace(/var\(--color-accent-l\\+right\)/g, 'var(--color-accent-light)');

// Fix L1163
c = c.replace(/\\ln\\*\\left\(\\frac\{X_t\}\{X_0\}\\*r\\*right\)/g, '\\ln\\left(\\frac{X_t}{X_0}\\right)');

// Fix double backslashes in math if any
c = c.replace(/\\\\left\(/g, '\\left(');
c = c.replace(/\\\\right\)/g, '\\right)');

fs.writeFileSync('resources.html', c, 'utf8');
console.log('Fixed CSS variables and math brackets in resources.html!');
