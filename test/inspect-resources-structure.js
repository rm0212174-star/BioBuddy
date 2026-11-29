const fs = require('fs');
const html = fs.readFileSync('resources.html', 'utf8');

// find how subjects are structured
const lines = html.split('\n');
lines.forEach((l, i) => {
  if (l.match(/<h[23]/i) || l.includes('subject-') || l.includes('resource-') || l.includes('1. Molecular') || l.includes('2. Biochem')) {
    console.log((i+1) + ': ' + l.trim());
  }
});
