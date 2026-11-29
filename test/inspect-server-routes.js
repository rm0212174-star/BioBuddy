const fs = require('fs');
const content = fs.readFileSync('C:/Users/ACER/BioBuddy/server.js', 'utf8');

// Find all url checks or routes
const lines = content.split('\n');
const matching = [];
lines.forEach((line, idx) => {
  if (line.includes('req.url') || line.includes('pathname ===') || line.includes('pathname.startsWith') || line.includes('/api/')) {
    matching.push(`${idx + 1}: ${line.trim()}`);
  }
});
console.log('Matches:', matching.length);
console.log(matching.slice(0, 50).join('\n'));
