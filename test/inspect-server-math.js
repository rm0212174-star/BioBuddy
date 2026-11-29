const fs = require('fs');

const content = fs.readFileSync('server.js', 'utf8');
const lines = content.split('\n');
lines.forEach((l, idx) => {
  if (/\$\$|\$[a-zA-Z0-9_\^\\\{\}\+\-\= ]{3,}\$|ext\{/.test(l)) {
    console.log(`L${idx+1}: ${l.trim().substring(0, 120)}`);
  }
});
