const fs = require('fs');

const files = [
  'western-blot.html',
  'restriction-digestion.html',
  'enzyme-kinetics.html',
  'sanger-sequencing.html',
  'rt-qpcr.html',
  'sequence-alignment.html'
];

console.log('========================================================');
console.log('🔍 DEEP AUDIT: MATH, SCIENTIFIC ACCURACY & CITATIONS');
console.log('========================================================\n');

files.forEach(filename => {
  const filePath = 'library/' + filename;
  const content = fs.readFileSync(filePath, 'utf8');

  console.log(`\n--------------------------------------------------------`);
  console.log(`FILE: ${filename} (${content.length} bytes)`);
  console.log(`--------------------------------------------------------`);

  // 1. Check for broken escape characters
  const tabs = (content.match(/\t/g) || []).length;
  const formfeeds = (content.match(/\f/g) || []).length;
  const backspaces = (content.match(/\x08/g) || []).length;
  console.log(`[Escapes] Tabs: ${tabs}, Formfeeds: ${formfeeds}, Backspaces: ${backspaces}`);

  // 2. Check for "peer-reviewed" claims
  const peerClaims = [...content.matchAll(/peer-reviewed[^\n<."]*/gi)].map(m => m[0]);
  console.log(`[Peer-Reviewed Claims] (${peerClaims.length} found):`, peerClaims);

  // 3. Extract all PMIDs and DOIs
  const pmids = [...content.matchAll(/PMID:\s*(\d+)/gi)].map(m => m[1]);
  const dois = [...content.matchAll(/10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+/g)].map(m => m[0]);
  console.log(`[Citations] PMIDs (${pmids.length}):`, pmids);
  console.log(`[Citations] DOIs (${dois.length}):`, dois);

  // 4. Sample math expressions
  const inlineMath = [...content.matchAll(/\$([^\$]+)\$/g)].map(m => m[1]);
  const displayMath = [...content.matchAll(/\$\$([^\$]+)\$\$/g)].map(m => m[1]);
  console.log(`[Math] Inline math count: ${inlineMath.length}, Display math count: ${displayMath.length}`);

  // Look for corrupted math patterns
  const corruptedMath = [];
  inlineMath.concat(displayMath).forEach(m => {
    if (m.includes('\t') || m.includes('\f') || m.includes('\x08')) {
      corruptedMath.push(m.slice(0, 40));
    } else if (/\b(imes|ext|rac|eta|cdot|mu|approx|mathbf)\b/.test(m) && !m.includes('\\')) {
      corruptedMath.push(m.slice(0, 40));
    }
  });
  console.log(`[Math] Corrupted math samples (${corruptedMath.length} found):`, corruptedMath.slice(0, 5));
});
