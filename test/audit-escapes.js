const fs = require('fs');

const files = [
  'library/western-blot.html',
  'library/restriction-digestion.html',
  'library/enzyme-kinetics.html',
  'library/sanger-sequencing.html',
  'library/rt-qpcr.html',
  'library/sequence-alignment.html'
];

files.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  console.log('=== ' + f + ' ===');
  console.log('Tabs (\\t):', (content.match(/\t/g) || []).length);
  console.log('Formfeeds (\\f):', (content.match(/\f/g) || []).length);
  console.log('Backspaces (\\b):', (content.match(/\x08/g) || []).length);
  console.log('Vertical tabs (\\v):', (content.match(/\v/g) || []).length);

  const tests = [
    { name: 'raw "1imes"', regex: /1imes/g },
    { name: 'raw "10ext"', regex: /10ext/g },
    { name: 'broken frac (\\f)', regex: /\frac/g },
    { name: 'broken text (\\t)', regex: /\text/g },
    { name: 'broken times (\\t)', regex: /\times/g },
    { name: 'broken beta (\\b)', regex: /\x08eta/g },
    { name: 'bare mu without backslash', regex: /[^a-zA-Z\\]mu/g },
    { name: 'bare cdot without backslash', regex: /[^a-zA-Z\\]cdot/g },
    { name: 'bare approx without backslash', regex: /[^a-zA-Z\\]approx/g },
    { name: 'bare mathbf without backslash', regex: /[^a-zA-Z\\]mathbf/g },
  ];

  tests.forEach(t => {
    const m = content.match(t.regex);
    if (m && m.length > 0) {
      console.log(`  ${t.name}: ${m.length} occurrences`);
    }
  });
});
