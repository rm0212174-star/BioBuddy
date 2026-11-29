const fs = require('fs');
fs.readdirSync('js').forEach(f => {
  if (f.endsWith('.js')) {
    const c = fs.readFileSync('js/' + f, 'utf8');
    const matches = c.match(/fetch\(['"`][^'"`]*api[^'"`]*['"`]/g);
    if (matches) console.log(f + ': ' + matches.join(', '));
  }
});
