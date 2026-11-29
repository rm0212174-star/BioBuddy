const fs = require('fs');

['restriction-digestion.html', 'enzyme-kinetics.html'].forEach(f => {
  const content = fs.readFileSync('library/' + f, 'utf8');
  console.log(`\n--- ALL TABS IN ${f} ---`);
  let matches = [];
  for (let i = 0; i < content.length; i++) {
    if (content[i] === '\t') {
      matches.push(content.slice(Math.max(0, i - 10), Math.min(content.length, i + 15)));
    }
  }
  console.log(`Found ${matches.length} tabs. Sample snippets:`);
  matches.slice(0, 15).forEach((s, idx) => console.log(`${idx+1}: ${JSON.stringify(s)}`));

  let ffMatches = [];
  for (let i = 0; i < content.length; i++) {
    if (content[i] === '\f') {
      ffMatches.push(content.slice(Math.max(0, i - 10), Math.min(content.length, i + 15)));
    }
  }
  console.log(`Found ${ffMatches.length} formfeeds:`);
  ffMatches.slice(0, 10).forEach((s, idx) => console.log(`${idx+1}: ${JSON.stringify(s)}`));

  let bsMatches = [];
  for (let i = 0; i < content.length; i++) {
    if (content[i] === '\x08') {
      bsMatches.push(content.slice(Math.max(0, i - 10), Math.min(content.length, i + 15)));
    }
  }
  console.log(`Found ${bsMatches.length} backspaces:`);
  bsMatches.forEach((s, idx) => console.log(`${idx+1}: ${JSON.stringify(s)}`));
});
