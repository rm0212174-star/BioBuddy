const path = require('path');
const BioBuddyScientific = require(path.resolve('./js/scientific-renderer.js'));

const sample1 = 'Here is the formula:\n$$\\text{Moles} = \\frac{\\text{mass}}{\\text{molar mass}} = \\frac{58.44\\text{ g}}{58.44\\text{ g/mol}} = 1.00\\text{ mol}$$\nAnd the concentration is $0.50\\text{ M}$.';

let s = sample1;

console.log('Original:', s);

// Step 1:
s = s.replace(/(\*{1,2})?\b(Adenine|Thymine|Cytosine|Guanine|Uracil)\b(\*{1,2})?\s*\(\s*(?:\$?\\*(?:text|mathrm|textnormal)?\{?\s*|ext\s*)?([ATCGU])\}?\$?\s*\)(\*{1,2})?/gi, (m, b1, name, b2, letter, b3) => {
  const capName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  const l = letter.toUpperCase();
  if (b1 && b3 && b1 === b3) return `${b1}${capName} (${l})${b1}`;
  if (b1 && b2 && b1 === b2) return `${b1}${capName}${b1} (${l})`;
  if (b1) return `${b1}${capName} (${l})${b1}`;
  return `${capName} (${l})`;
});
console.log('After 1:', s);

s = s.replace(/\b(Adenine|Thymine|Cytosine|Guanine|Uracil)\s*[:=]\s*(?:\$?\\*(?:text|mathrm|textnormal)?\{?\s*|ext\s*)?([ATCGU])\}?\$?/gi, (m, name, letter) => {
  const capName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  return `${capName}: ${letter.toUpperCase()}`;
});
console.log('After 2:', s);

s = s.replace(/\$(?:\\*(?:text|mathrm|textnormal)\{)?(Adenine|Thymine|Cytosine|Guanine|Uracil)\}?\$/gi, '$1');
console.log('After 3:', s);

s = s.replace(/\\(?:text|mathrm|textnormal)\{(Adenine|Thymine|Cytosine|Guanine|Uracil)\}/gi, '$1');
console.log('After 4:', s);

s = s.replace(/\\(?:text|mathrm|textnormal)\{d([ATCGU])\}/gi, 'd$1');
console.log('After 5:', s);

s = s.replace(/\bext\s*d([ATCGU])\b/gi, 'd$1');
console.log('After 6:', s);

s = s.replace(/\\(?:text|mathrm|textnormal)\{([ATCGU])\s*([–\-=—\:\≡]+)\s*([ATCGU])\}/g, '$1$2$3');
console.log('After 7:', s);

s = s.replace(/\\(?:text|mathrm|textnormal)\{([ATCGU])\}/g, '$1');
console.log('After 8:', s);

s = s.replace(/\\(?:text|mathrm|textnormal)\s+([ATCGU])\b/g, '$1');
console.log('After 9:', s);

s = s.replace(/\bext([ATCGU])\b/g, '$1');
console.log('After 10:', s);

s = s.replace(/\bext\(([ATCGU])\)/g, '($1)');
console.log('After 11:', s);

s = s.replace(/(^|[\s\(\[\{])\$?\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*(?:\\rightarrow|\\to|->|→)\s*3(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$15′ → 3′');
console.log('After 12:', s);

s = s.replace(/(^|[\s\(\[\{])\$?\s*3(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*(?:\\rightarrow|\\to|->|→)\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$13′ → 5′');
console.log('After 13:', s);

s = s.replace(/(^|[\s\(\[\{])\$?\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s+to\s+\$?\s*3(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$15′ to 3′');
console.log('After 14:', s);

s = s.replace(/(^|[\s\(\[\{])\$?\s*3(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s+to\s+\$?\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$13′ to 5′');
console.log('After 15:', s);

s = s.replace(/(^|[\s\(\[\{])\$?\s*1(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s+to\s+\$?\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$11′ to 5′');
console.log('After 16:', s);

s = s.replace(/(^|[\s\(\[\{])\$?\s*([1-5])(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s*-\s*OH\b/gi, '$1$2′-OH');
console.log('After 17:', s);

s = s.replace(/(^|[\s\(\[\{])\$?\s*([1-5])(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s*-\s*phosphate\b/gi, '$1$2′-phosphate');
console.log('After 18:', s);

s = s.replace(/(^|[\s\(\[\{])\$?\s*([1-5])(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s+(phosphate|hydroxyl|end|carbon|position|terminus|cap|overhang|nucleotide|poly\(A\))\b/gi, '$1$2′ $3');
console.log('After 19:', s);

s = s.replace(/\$([1-5])(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\$/g, '$1′');
console.log('After 20:', s);

s = s.replace(/(^|[\s\(\[\{])\$([1-5])[\'′](?!\$)/g, '$1$2′');
console.log('After 21:', s);

s = s.replace(/(?<![A-Za-z]{2,}\-)\b([1-5])\'(?=\s*(?:end|phosphate|hydroxyl|carbon|position|terminus|cap|overhang|nucleotide|poly|to|→|->|–|\)|,|;|\.|\?|$))(?!\-[A-Za-z]{3,})/gi, '$1′');
console.log('After 22:', s);

s = s.replace(/\$?\\*(?:text|mathrm)?\{?H\}?\$?\s+group\s+instead\s+of\s+(?:an?\s+)?\$?\\*(?:text|mathrm)?\{?OH\}?\$?/gi, 'H group instead of OH');
console.log('After 23:', s);

s = s.replace(/\b(?:an?\s+)?\$?\\*(?:text|mathrm)?\{?H\}?\$?\s+instead\s+of\s+(?:an?\s+)?\$?\\*(?:text|mathrm)?\{?OH\}?\$?/gi, 'H instead of OH');
console.log('After 24:', s);
