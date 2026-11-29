const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const files = [
  'resources.html',
  'library.html',
  ...fs.readdirSync(path.join(rootDir, 'library')).filter(f => f.endsWith('.html')).map(f => 'library/' + f)
];

files.forEach(file => {
  const p = path.join(rootDir, file);
  if (fs.existsSync(p)) {
    let content = fs.readFileSync(p, 'utf8');
    if (content.includes("window.location.replace('/#login')")) {
      content = content.replace(/window\.location\.replace\('\/#login'\)/g, "window.location.replace('/login')");
      fs.writeFileSync(p, content, 'utf8');
      console.log('Updated to /login:', file);
    }
  }
});
