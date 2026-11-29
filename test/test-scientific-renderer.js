const fs = require('fs');

const BioBuddyScientific = require('./js/scientific-renderer.js');

const sample1 = `Here is the formula:
$$\\text{Moles} = \\frac{\\text{mass}}{\\text{molar mass}} = \\frac{58.44\\text{ g}}{58.44\\text{ g/mol}} = 1.00\\text{ mol}$$
And the concentration is $0.50\\text{ M}$.`;

const formatted = BioBuddyScientific.formatMarkdown(sample1);
console.log('Formatted output:\n', formatted);

const containsRawSlash = /\\frac|\\text|\\times|\$\$/.test(formatted);
console.log('Contains raw LaTeX or $$:', containsRawSlash);
