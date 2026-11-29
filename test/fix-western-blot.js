const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../library/western-blot.html');
let content = fs.readFileSync(filePath, 'utf8');

console.log('Original length:', content.length);

// 1. Fix control character corruptions
// Replace formfeed + rac with \frac
content = content.replace(/\x0crac/g, '\\frac');
// Replace tab + ext with \text
content = content.replace(/\text/g, '\\text');
// Replace tab + imes with \times
content = content.replace(/\times/g, '\\times');
// Replace backspace + eta with \beta
content = content.replace(/\x08eta/g, '\\beta');

// 2. Fix bare LaTeX commands in math blocks
// Replace bare mu with \mu when preceding text or units
content = content.replace(/([^a-zA-Z\\])mu(?=\\text|\/|[A-Za-z])/g, '$1\\mu ');
content = content.replace(/\\mu\s+\\text/g, '\\mu\\text');
content = content.replace(/\$approx\s*/g, '$\\approx ');
content = content.replace(/([^a-zA-Z\\])approx\s*/g, '$1\\approx ');
content = content.replace(/([^a-zA-Z\\])cdot\s*/g, '$1\\cdot ');
content = content.replace(/([^a-zA-Z\\])mathbf\{/g, '$1\\mathbf{');
content = content.replace(/\$alpha\b/g, '$\\alpha');
content = content.replace(/\$eta\b/g, '$\\beta');
content = content.replace(/\$beta\b/g, '$\\beta');

// 3. Fix specific broken strings observed in audit
content = content.replace(/10% - 20%\\text\{ v\/v\}/g, '10\\% - 20\\%\\text{ v/v}');
content = content.replace(/\$10%\$/g, '$10\\%$');
content = content.replace(/\$0\.025% - 0\.05%\$/g, '$0.025\\% - 0.05\\%$');
content = content.replace(/\$22 - 25\^circ\\text\{C\}\$/g, '$22 - 25^\\circ\\text{C}$');
content = content.replace(/\$0\.02%\$/g, '$0.02\\%$');
content = content.replace(/\\text\{Glycerol \} %/g, '\\text{Glycerol } \\%');
content = content.replace(/\\text\{Glycerol \} \\%/g, '\\text{Glycerol \\%}');

// 4. Fix KaTeX auto-render options to support display and inline delimiters
content = content.replace(
  `onload="renderMathInElement(document.body, {delimiters: [{left: '$$', right: '$$', display: true}, {left: '$', right: '$', display: false}]});"`,
  `onload="renderMathInElement(document.body, {delimiters: [{left: '$$', right: '$$', display: true}, {left: '\\\\[', right: '\\\\]', display: true}, {left: '\\\\(', right: '\\\\)', display: false}, {left: '$', right: '$', display: false}]});"`
);

// 5. Editorial integrity: Remove unverified "peer-reviewed" claims
content = content.replace(/peer-reviewed reference on Western blotting/g, 'literature-referenced guide on Western blotting');
content = content.replace(/peer-reviewed molecular laboratory reference/g, 'comprehensive molecular laboratory reference');
content = content.replace(/Peer-Reviewed Academic Citations/g, 'Primary Literature &amp; Authoritative References');
content = content.replace(/Peer-Reviewed Academic Literature &amp; Authoritative Sources/g, 'Primary Literature &amp; Authoritative References');

// 6. Fix PMIDs in reference list
content = content.replace(
  '<li><strong>Taylor, S. C., &amp; Posch, A. (2014).</strong> The design of a valid, reproducible Western blot for publication: an overview. <em>Methods in Molecular Biology</em>, 1249, 1–13. PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/25482654/" target="_blank" rel="noopener noreferrer">25482654</a>. DOI: 10.1007/978-1-4939-2020-4_1.</li>',
  '<li><strong>Taylor, S. C., &amp; Posch, A. (2014).</strong> The design of a valid, reproducible Western blot for publication: an overview. <em>Methods in Molecular Biology</em>, 1249, 1–13. PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/25134796/" target="_blank" rel="noopener noreferrer">25134796</a>. DOI: 10.1007/978-1-4939-2020-4_1.</li>'
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Saved repaired western-blot.html, new length:', content.length);
