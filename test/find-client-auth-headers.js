const fs = require('fs');
['js/admin-dashboard.js', 'js/ai-assistant.js', 'js/app.js', 'js/arcade-engine.js', 'js/auth-supabase.js', 'js/exam-prep.js', 'js/sequence-lab.js'].forEach(file => {
  const c = fs.readFileSync(file, 'utf8');
  console.log('=== ' + file + ' ===');
  const lines = c.split('\n');
  lines.forEach((l, i) => {
    if (l.includes('Authorization') || l.includes('getToken') || l.includes('Bearer')) {
      console.log(`  ${i+1}: ${l.trim()}`);
    }
  });
});
