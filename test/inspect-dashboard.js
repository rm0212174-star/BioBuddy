const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');
lines.forEach((l, idx) => {
  if (l.includes('viewDashboard') || l.includes('dashboard-view') || l.includes('dashboardView')) {
    console.log(`Line ${idx+1}: ${l}`);
    console.log(lines.slice(idx, idx + 100).join('\n'));
    console.log('----------------------------------------------------');
  }
});
