const fs = require('fs');
let content = fs.readFileSync('resources.html', 'utf8');

// Replace KaTeX auto-render delimiter if it lists $
content = content.replace(/\{left: '\$\$', right: '\$\$', display: true\}, /g, '');
content = content.replace(/, \{left: '\$', right: '\$', display: false\}/g, '');

// Convert display math $$...$$ to \[...\]
content = content.replace(/\$\$([\s\S]*?)\$\$/g, (match, p1) => {
  return '\\[' + p1.trim() + '\\]';
});

// Convert inline math $...$ to \(...\)
content = content.replace(/\$([^\$\n]+?)\$/g, (match, p1) => {
  return '\\(' + p1.trim() + '\\)';
});

fs.writeFileSync('resources.html', content, 'utf8');
console.log('Sanitized resources.html');
