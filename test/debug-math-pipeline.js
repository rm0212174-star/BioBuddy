const BioBuddyScientific = require('./js/scientific-renderer.js');

const sample1 = `Here is the formula:
$$\\text{Moles} = \\frac{\\text{mass}}{\\text{molar mass}} = \\frac{58.44\\text{ g}}{58.44\\text{ g/mol}} = 1.00\\text{ mol}$$
And the concentration is $0.50\\text{ M}$.`;

console.log('--- 1. normalizeDnaBaseNotation ---');
let t1 = BioBuddyScientific.normalizeDnaBaseNotation(sample1);
console.log(t1);

console.log('--- 2. shieldTokens ---');
let s2 = BioBuddyScientific.shieldTokens(t1);
console.log('Shielded text:', s2.text);
console.log('Tokens:', s2.tokens);

console.log('--- 3. extractMathTokens ---');
let m3 = BioBuddyScientific.extractMathTokens(s2.text);
console.log('Extracted text:', m3.text);
console.log('Math tokens:', m3.mathTokens);
