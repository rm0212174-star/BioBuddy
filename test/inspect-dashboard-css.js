const fs = require('fs');
const css = fs.readFileSync('css/style.css', 'utf8');
const lines = css.split('\n');

const targets = [
  'welcome-hero',
  'hero-title',
  'hero-deco-bg',
  'stat-metric-card',
  'stat-metric-icon',
  'stat-icon-gold',
  'stat-icon-teal',
  'stat-icon-emerald',
  'stat-icon-cyan',
  'stat-icon-flame',
  'quick-hub-btn',
  'quick-access-grid',
  'dashboard-widgets-row',
  'daily-challenge-card'
];

targets.forEach(t => {
  console.log(`=== ${t} ===`);
  lines.forEach((l, idx) => {
    if (l.includes('.' + t) || l.includes('#' + t)) {
      console.log(`Line ${idx+1}: ${l}`);
      console.log(lines.slice(idx, idx + 20).join('\n'));
      console.log('---');
    }
  });
});
