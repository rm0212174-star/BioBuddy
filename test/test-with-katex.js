const path = require('path');
const katex = require('katex');
global.window = { katex };

const BioBuddyScientific = require(path.resolve('./js/scientific-renderer.js'));

const sample1 = `Here is the formula:
$$\\text{Moles} = \\frac{\\text{mass}}{\\text{molar mass}} = \\frac{58.44\\text{ g}}{58.44\\text{ g/mol}} = 1.00\\text{ mol}$$
And the concentration is $0.50\\text{ M}$.`;

const out = BioBuddyScientific.formatMarkdown(sample1);
console.log('Result with KaTeX:\n' + out.substring(0, 300) + '...');
console.log('Has katex class:', out.includes('katex'));
