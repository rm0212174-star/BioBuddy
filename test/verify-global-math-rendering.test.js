const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('=== GLOBAL MATHEMATICAL FORMATTING & SCIENTIFIC CONTENT AUDIT ===\n');

let totalTests = 0;
let passedTests = 0;

function check(testName, fn) {
  totalTests++;
  try {
    fn();
    console.log(`[PASS] ${testName}`);
    passedTests++;
  } catch (err) {
    console.error(`[FAIL] ${testName}: ${err.message}`);
  }
}

const all12Guides = [
  'library/western-blot.html',
  'library/restriction-digestion.html',
  'library/enzyme-kinetics.html',
  'library/sanger-sequencing.html',
  'library/rt-qpcr.html',
  'library/sequence-alignment.html',
  'library/pcr.html',
  'library/sds-page.html',
  'library/glycolysis.html',
  'library/dna-replication.html',
  'library/crispr-cas9.html',
  'library/ncbi-blast.html'
];

// Test 1: KaTeX integration in all 12 guides
all12Guides.forEach(guide => {
  check(`KaTeX integration in ${guide}`, () => {
    const c = fs.readFileSync(guide, 'utf8');
    assert(c.includes('katex.min.css'), `${guide} missing katex.min.css`);
    assert(c.includes('katex.min.js'), `${guide} missing katex.min.js`);
    assert(c.includes('auto-render.min.js'), `${guide} missing auto-render.min.js`);
  });
});

// Test 2: Zero corrupt characters across all 12 guides
const corruptPatterns = [
  { name: '1imes', regex: /1imes/ },
  { name: '10ext', regex: /10ext/ },
  { name: 'tab+ext', regex: /\t+ext/ },
  { name: 'tab+imes', regex: /\t+imes/ },
  { name: 'formfeed+rac', regex: /\x0crac/ },
  { name: 'backspace+eta', regex: /\x08eta/ }
];

all12Guides.forEach(guide => {
  check(`Zero corrupt characters in ${guide}`, () => {
    const c = fs.readFileSync(guide, 'utf8');
    for (const pat of corruptPatterns) {
      assert(!pat.regex.test(c), `${guide} contains corrupt token: ${pat.name}`);
    }
  });
});

// Test 3: resources.html KaTeX and zero corruptions
check('KaTeX integration and zero corruptions in resources.html', () => {
  const c = fs.readFileSync('resources.html', 'utf8');
  assert(c.includes('katex.min.css'), 'resources.html missing katex.min.css');
  assert(c.includes('katex.min.js'), 'resources.html missing katex.min.js');
  assert(c.includes('auto-render.min.js'), 'resources.html missing auto-render.min.js');
  for (const pat of corruptPatterns) {
    assert(!pat.regex.test(c), `resources.html contains corrupt token: ${pat.name}`);
  }
  assert(!/(?<!\\)left\(/.test(c), 'resources.html contains unescaped left(');
  assert(!/(?<![a-zA-Z\\])right\)/.test(c), 'resources.html contains unescaped right)');
});

// Test 4: about.html has zero raw dollar math
check('Zero raw dollar math in about.html', () => {
  const c = fs.readFileSync('about.html', 'utf8');
  const mathMatches = c.match(/\$[a-zA-Z0-9_\^\\\{\}\+\-\= ]{3,}\$/g);
  assert(!mathMatches, `about.html has raw dollar math: ${JSON.stringify(mathMatches)}`);
});

// Test 5: index.html has zero raw dollar math and has KaTeX scripts
check('Zero raw dollar math and KaTeX in index.html', () => {
  const c = fs.readFileSync('index.html', 'utf8');
  const mathMatches = c.match(/\$[a-zA-Z0-9_\^\\\{\}\+\-\= ]{3,}\$/g);
  assert(!mathMatches, `index.html has raw dollar math: ${JSON.stringify(mathMatches)}`);
  assert(c.includes('katex.min.css'), 'index.html missing katex.min.css');
  assert(c.includes('auto-render.min.js'), 'index.html missing auto-render.min.js');
});

// Test 6: BioBuddyScientific rendering engine unit test
check('BioBuddyScientific formatting engine fallback and API', () => {
  const BioBuddyScientific = require(path.resolve('./js/scientific-renderer.js'));
  assert(typeof BioBuddyScientific.renderElement === 'function', 'renderElement method missing');
  assert(typeof BioBuddyScientific.formatMarkdown === 'function', 'formatMarkdown method missing');

  const testInput = `Solve: $$\\text{Moles} = \\frac{\\text{mass}}{\\text{molar mass}} = \\frac{58.44\\text{ g}}{58.44\\text{ g/mol}} = 1.00\\text{ mol}$$
Dilution: $C_1 V_1 = C_2 V_2$. Price: $25 USD.`;
  const rendered = BioBuddyScientific.formatMarkdown(testInput);

  assert(!rendered.includes('$$'), 'Rendered markdown contains raw $$');
  assert(!rendered.includes('\\frac'), 'Rendered markdown contains raw \\frac');
  assert(!rendered.includes('\\text'), 'Rendered markdown contains raw \\text');
  assert(rendered.includes('25'), 'Rendered markdown lost currency price');
});

console.log(`\nAudit completed: ${passedTests}/${totalTests} tests passed.\n`);
if (passedTests !== totalTests) {
  process.exit(1);
}
