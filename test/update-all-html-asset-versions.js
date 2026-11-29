const fs = require('fs');
const glob = ['about.html', 'resources.html', 'library/index.html'];
const libFiles = fs.readdirSync('library').filter(f => f.endsWith('.html')).map(f => 'library/' + f);
const allFiles = Array.from(new Set([...glob, ...libFiles]));

allFiles.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(/\/js\/theme-engine\.js\?v=[0-9.]+/g, '/js/theme-engine.js?v=4.0.0');
    content = content.replace(/\/css\/theme\.css\?v=[0-9.]+/g, '/css/theme.css?v=4.0.0');
    fs.writeFileSync(file, content);
    console.log(`Updated theme asset versions in ${file}`);
  }
});
