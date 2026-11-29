const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

html = html.replace(/class="nav-badge nav-badge-[^"]+"/g, 'class="nav-badge"');
html = html.replace(/<span class="nav-badge" id="sidebarInstallBadge">App<\/span>/g, '<span class="nav-badge nav-badge-pwa" id="sidebarInstallBadge">App</span>');

fs.writeFileSync('index.html', html);
console.log('Sidebar badges standardized to nav-badge.');
