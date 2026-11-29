const fs = require('fs');
const path = require('path');

function walk(dir) {
  let files = [];
  try {
    for (const item of fs.readdirSync(dir)) {
      if (item === 'node_modules' || item === '.git' || item === '.gemini' || item === 'dist' || item === 'build') continue;
      const full = path.join(dir, item);
      const stat = fs.statSync(full);
      if (stat.isDirectory()) {
        files = files.concat(walk(full));
      } else if (full.endsWith('.html') || full.endsWith('.js')) {
        files.push(full);
      }
    }
  } catch (e) {}
  return files;
}

const files = walk('.');
console.log('Total files scanned:', files.length);

const patterns = {
  '1imes': /1imes/g,
  '10ext': /10ext/g,
  'corrupt_text': /\t+ext/g,
  'corrupt_times': /\t+imes/g,
  'corrupt_frac': /\x0crac/g,
  'corrupt_beta': /\x08eta/g,
  'raw_frac': /\\frac\{/g,
  'raw_times': /\\times/g,
  'raw_approx': /\\approx/g,
  'raw_cdot': /\\cdot/g,
  'raw_sqrt': /\\sqrt/g,
  'double_dollar': /\$\$/g,
  'single_dollar_math': /\$[a-zA-Z0-9_\^\\\{\}\+\-\= ]{3,}\$/g,
  'ext_bracket': /ext\{/g,
  'mathbb': /mathbb/g,
  'raw_mathrm': /\\mathrm/g,
  'raw_mu': /\\mu\b/g
};

const results = {};

for (const file of files) {
  if (file.includes('test') && !file.includes('library')) continue;
  const content = fs.readFileSync(file, 'utf8');
  for (const [key, pat] of Object.entries(patterns)) {
    const matches = content.match(pat);
    if (matches && matches.length > 0) {
      if (!results[file]) results[file] = {};
      results[file][key] = matches.length;
    }
  }
}

console.log(JSON.stringify(results, null, 2));
