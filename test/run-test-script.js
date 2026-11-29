const path = require('path');
const BioBuddyScientific = require(path.resolve('./js/scientific-renderer.js'));

const sample1 = `Here is the formula:
$$\\text{Moles} = \\frac{\\text{mass}}{\\text{molar mass}} = \\frac{58.44\\text{ g}}{58.44\\text{ g/mol}} = 1.00\\text{ mol}$$
And the concentration is $0.50\\text{ M}$.`;

const out = BioBuddyScientific.formatMarkdown(sample1);
console.log('Result:\n' + out);
