const fs = require('fs');

const katexHead = `  <!-- KaTeX for Scientific Formula and Equation Rendering -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css">
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body, {delimiters: [{left: '$$', right: '$$', display: true}, {left: '\\\\[', right: '\\\\]', display: true}, {left: '\\\\(', right: '\\\\)', display: false}, {left: '$', right: '$', display: false}]});"></script>
  <style>.katex-display { overflow-x: auto; overflow-y: hidden; padding: 4px 0; }</style>
</head>`;

// -------------------------------------------------------------
// 1. library/pcr.html
// -------------------------------------------------------------
console.log('Repairing library/pcr.html...');
let pcr = fs.readFileSync('library/pcr.html', 'utf8');
if (!pcr.includes('katex.min.css')) {
  pcr = pcr.replace('</head>', () => katexHead);
}
// Fix corruptions and replace parenthesized math with clean KaTeX or standard markup
pcr = pcr.replace(/\(T_m\)/g, '$T_m$');
pcr = pcr.replace(/\(Delta G &gt; -3\.5\t+ext\{ kcal\/mol\}\)/g, '$\\Delta G > -3.5\\text{ kcal/mol}$');
pcr = pcr.replace(/\(\t+ext\{Mg\}\^\{2\+\}\)/g, '$\\text{Mg}^{2+}$');
pcr = pcr.replace(/\(\(\t+ext\{Mg\}\^\{2\+\}\)\)/g, '$\\text{Mg}^{2+}$');
pcr = pcr.replace(/\(\(\t+ext\{MgCl\}_2\) or \(\t+ext\{MgSO\}_4\)\)/g, '($\\text{MgCl}_2$ or $\\text{MgSO}_4$)');
pcr = pcr.replace(/\(\(dpH\/dT approx -0\.028\/\^circ\t+ext\{C\}\)\)/g, '($dpH/dT \\approx -0.028/^\\circ\\text{C}$)');
pcr = pcr.replace(/\$\$T_m = 64\.9 \+ 41 \t+imes \x0crac\{yG \+ zC - 16\.4\}\{wA \+ xT \+ yG \+ zC\}\$\$/g,
  '$$T_m = 64.9 + 41 \\times \\frac{yG + zC - 16.4}{wA + xT + yG + zC}$$');
pcr = pcr.replace(/\(T_m = 2\^circ\t+ext\{C\}\s*\t+imes\s*\(A \+ T\) \+ 4\^circ\t+ext\{C\}\s*\t+imes\s*\(G \+ C\)\)/g,
  '$T_m = 2^\\circ\\text{C} \\times (A + T) + 4^\\circ\\text{C} \\times (G + C)$');
pcr = pcr.replace(/\$\$N_n = N_0 \t+imes \(1 \+ E\)\^n\$\$/g, '$$N_n = N_0 \\times (1 + E)^n$$');
pcr = pcr.replace(/\(E = 1\.00\)/g, '$E = 1.00$');
pcr = pcr.replace(/\(N_n = N_0 \t+imes 2\^n\)/g, '$N_n = N_0 \\times 2^n$');
pcr = pcr.replace(/\(\(\t+ext\{PP\}_i\)\)/g, '$\\text{PP}_i$');
pcr = pcr.replace(/\(\(T_a\)\)/g, '$T_a$');
pcr = pcr.replace(/\(T_a\)/g, '$T_a$');
pcr = pcr.replace(/\(\(\t+ext\{Mg\}\^\{2\+\}\),\s*dNTPs\)/g, '$\\text{Mg}^{2+}$, dNTPs');
pcr = pcr.replace(/\(\t+ext\{MgCl\}_2\)/g, '$\\text{MgCl}_2$');
pcr = pcr.replace(/\(\(Delta G &lt; -3\.5\t+ext\{ kcal\/mol\}\)\)/g, '($\\Delta G < -3.5\\text{ kcal/mol}$)');
// Residual cleanups
pcr = pcr.replace(/\t+ext\{/g, '\\text{');
pcr = pcr.replace(/\t+imes/g, '\\times');
pcr = pcr.replace(/\x0crac/g, '\\frac');
fs.writeFileSync('library/pcr.html', pcr, 'utf8');

// -------------------------------------------------------------
// 2. library/sds-page.html
// -------------------------------------------------------------
console.log('Repairing library/sds-page.html...');
let sds = fs.readFileSync('library/sds-page.html', 'utf8');
if (!sds.includes('katex.min.css')) {
  sds = sds.replace('</head>', () => katexHead);
}
sds = sds.replace(/\(\(\t+ext\{CH\}_3\(\t+ext\{CH\}_2\)_\{11\}\t+ext\{OSO\}_3\^-\t+ext\{Na\}\^\+\)\)/g,
  '$\\text{CH}_3(\\text{CH}_2)_{11}\\text{OSO}_3^-\\text{Na}^+$');
sds = sds.replace(/\(\( eta\)-ME or DTT\)/g, '($\\beta$-ME or DTT)');
sds = sds.replace(/\( eta\)-mercaptoethanol/g, '$\\beta$-mercaptoethanol');
sds = sds.replace(/\(\(-\t+ext\{S\}-\t+ext\{S\}-\) to \(2,-\t+ext\{SH\}\)\)/g,
  '($-\\text{S}-\\text{S}-$ to $2\\ -\\text{SH}$)');
sds = sds.replace(/\(\(\t+ext\{Cl\}\^-\)\)/g, '$\\text{Cl}^-$');
sds = sds.replace(/\(\(E = J \/ sigma\)\)/g, '($E = J / \\sigma$)');
sds = sds.replace(/\(\(\t+ext\{H\}_2\t+ext\{N\}-\t+ext\{CH\}_2-\t+ext\{COO\}\^-\)\)/g,
  '$\\text{H}_2\\text{N}-\\text{CH}_2-\\text{COO}^-$');
sds = sds.replace(/\(\(\t+ext\{CH\}_2=\t+ext\{CH\}-\t+ext\{CO\}-\t+ext\{NH\}_2\)\)/g,
  '$\\text{CH}_2=\\text{CH}-\\text{CO}-\\text{NH}_2$');
sds = sds.replace(/\(\t+ext\{S\}_2\t+ext\{O\}_8\^\{2-\} longrightarrow 2\t+ext\{SO\}_4\^\{cdot -\}\)/g,
  '$\\text{S}_2\\text{O}_8^{2-} \\longrightarrow 2\\ \\text{SO}_4^{\\cdot -}$');
sds = sds.replace(/\(\(\t+ext\{O\}_2\)\)/g, '$\\text{O}_2$');
sds = sds.replace(/\$\$R_f = \x0crac\{\t+ext\{Distance migrated by protein band \(mm\)\}\}\{\t+ext\{Distance migrated by tracking dye front \(mm\)\}\}\$\$/g,
  '$$R_f = \\frac{\\text{Distance migrated by protein band (mm)}}{\\text{Distance migrated by tracking dye front (mm)}}$$');
sds = sds.replace(/\$\$log_\{10\}\(M_r\) = -m cdot R_f \+ c\$\$/g,
  '$$\\log_{10}(M_r) = -m \\cdot R_f + c$$');
sds = sds.replace(/\( eta\)-galactosidase/g, '$\\beta$-galactosidase');
sds = sds.replace(/\(\(\t+ext\{Ag\}\^\+\)\)/g, '$\\text{Ag}^+$');
// Residual cleanups
sds = sds.replace(/\t+ext\{/g, '\\text{');
sds = sds.replace(/\t+imes/g, '\\times');
sds = sds.replace(/\x0crac/g, '\\frac');
sds = sds.replace(/\x08eta/g, '\\beta');
fs.writeFileSync('library/sds-page.html', sds, 'utf8');

// -------------------------------------------------------------
// 3. library/glycolysis.html
// -------------------------------------------------------------
console.log('Repairing library/glycolysis.html...');
let gly = fs.readFileSync('library/glycolysis.html', 'utf8');
if (!gly.includes('katex.min.css')) {
  gly = gly.replace('</head>', () => katexHead);
}
gly = gly.replace(/\$\$\s*\t+ext\{D-Glucose\} \+ 2\t+ext\{NAD\}\^\+ \+ 2\t+ext\{ADP\} \+ 2\t+ext\{P\}_i longrightarrow 2\t+ext\{Pyruvate\} \+ 2\t+ext\{NADH\} \+ 2\t+ext\{H\}\^\+ \+ 2\t+ext\{ATP\} \+ 2\t+ext\{H\}_2\t+ext\{O\}\$\$/g,
  '$$\\text{D-Glucose} + 2\\text{NAD}^+ + 2\\text{ADP} + 2\\text{P}_i \\longrightarrow 2\\text{Pyruvate} + 2\\text{NADH} + 2\\text{H}^+ + 2\\text{ATP} + 2\\text{H}_2\\text{O}$$');
gly = gly.replace(/\(\t+ext\{Glucose\} longrightarrow 2\t+ext\{Pyruvate\} \+ 2\t+ext\{H\}_2\t+ext\{O\}quad \(Delta G\^\{circprime\} = -146,\t+ext\{kJ\/mol\}\)\)/g,
  '$\\text{Glucose} \\longrightarrow 2\\text{Pyruvate} + 2\\text{H}_2\\text{O} \\quad (\\Delta G^{\\circ\\prime} = -146\\ \\text{kJ/mol})$');
gly = gly.replace(/\(2\t+ext\{ADP\} \+ 2\t+ext\{P\}_i longrightarrow 2\t+ext\{ATP\} \+ 2\t+ext\{H\}_2\t+ext\{O\}quad \(Delta G\^\{circprime\} = \+61\.0,\t+ext\{kJ\/mol\}\)\)/g,
  '$2\\text{ADP} + 2\\text{P}_i \\longrightarrow 2\\text{ATP} + 2\\text{H}_2\\text{O} \\quad (\\Delta G^{\\circ\\prime} = +61.0\\ \\text{kJ/mol})$');
gly = gly.replace(/\(Delta G\^\{circprime\} = -85\.0,\t+ext\{kJ\/mol\}\)/g, '$\\Delta G^{\\circ\\prime} = -85.0\\ \\text{kJ/mol}$');
gly = gly.replace(/\(Delta G\^\{circprime\}\)/g, '$\\Delta G^{\\circ\\prime}$');
gly = gly.replace(/\(\(\t+ext\{Mg\}\^\{2\+\}\)\)/g, '$\\text{Mg}^{2+}$');
gly = gly.replace(/\(\t+ext\{NAD\}\^\+ \+ \t+ext\{P\}_i\)/g, '$\\text{NAD}^+ + \\text{P}_i$');
gly = gly.replace(/\(\t+ext\{NADH\} \+ \t+ext\{H\}\^\+\)/g, '$\\text{NADH} + \\text{H}^+$');
gly = gly.replace(/\(\t+ext\{H\}_2\t+ext\{O\}\)/g, '$\\text{H}_2\\text{O}$');
gly = gly.replace(/\(Delta G\^\{circprime\} = -61\.9,\t+ext\{kJ\/mol\}\)/g, '$\\Delta G^{\\circ\\prime} = -61.9\\ \\text{kJ/mol}$');
gly = gly.replace(/\(\(\t+ext\{Mg\}\^\{2\+\}\/\t+ext\{K\}\^\+\)\)/g, '$\\text{Mg}^{2+}/\\text{K}^+$');
gly = gly.replace(/\(\(\t+ext\{H\}\^\+\)\)/g, '$\\text{H}^+$');
gly = gly.replace(/\(K_m approx 0\.1,\t+ext\{mM\}\)/g, '$K_m \\approx 0.1\\ \\text{mM}$');
gly = gly.replace(/\(\t+ext\{NAD\}\^\+\)/g, '$\\text{NAD}^+$');
gly = gly.replace(/\(sim 10\^\{-5\},\t+ext\{M\}\)/g, '$\\sim 10^{-5}\\ \\text{M}$');
gly = gly.replace(/Pyruvate \+ \(\t+ext\{NADH\} \+ \t+ext\{H\}\^\+ ightleftharpoons\) L-Lactate \+ \(\t+ext\{NAD\}\^\+\)\. \(Delta G\^\{circprime\} = -25\.1,\t+ext\{kJ\/mol\}\)\./g,
  'Pyruvate + $\\text{NADH} + \\text{H}^+ \\rightleftharpoons$ L-Lactate + $\\text{NAD}^+$. ($\\Delta G^{\\circ\\prime} = -25.1\\ \\text{kJ/mol}$).');
gly = gly.replace(/\(\t+ext\{CO\}_2\)/g, '$\\text{CO}_2$');
gly = gly.replace(/\(\^\{18\}\t+ext\{F\}\)-FDG/g, '$^{18}\\text{F}$-FDG');
// Residual cleanups
gly = gly.replace(/\t+ext\{/g, '\\text{');
gly = gly.replace(/\t+imes/g, '\\times');
gly = gly.replace(/\x0crac/g, '\\frac');
gly = gly.replace(/\x08eta/g, '\\beta');
fs.writeFileSync('library/glycolysis.html', gly, 'utf8');

// -------------------------------------------------------------
// 4. library/dna-replication.html
// -------------------------------------------------------------
console.log('Repairing library/dna-replication.html...');
let dna = fs.readFileSync('library/dna-replication.html', 'utf8');
if (!dna.includes('katex.min.css')) {
  dna = dna.replace('</head>', () => katexHead);
}
dna = dna.replace(/\(\^\{15\}\t+ext\{N\}\/\^\{15\}\t+ext\{N\}\)/g, '$^{15}\\text{N}/^{15}\\text{N}$');
dna = dna.replace(/\(\^\{15\}\t+ext\{N\}-\^\{14\}\t+ext\{N\}\)/g, '$^{15}\\text{N}-^{14}\\text{N}$');
dna = dna.replace(/\(\^\{14\}\t+ext\{N\}-\^\{14\}\t+ext\{N\}\)/g, '$^{14}\\text{N}-^{14}\\text{N}$');
dna = dna.replace(/\(5'\t+ext\{-GATCTNTTNTTTT-3'\}\)/g, "5′-GATCTNTTNTTTT-3′");
dna = dna.replace(/\(5'\t+ext\{-TTATNCACA-3'\}\)/g, "5′-TTATNCACA-3′");
dna = dna.replace(/\( eta\)-clamp/g, '$\\beta$-clamp');
dna = dna.replace(/\(\(\t+ext\{NAD\}\^\+\)-dependent\)/g, '($\\text{NAD}^+$-dependent)');
dna = dna.replace(/\(10\^\{-4\} \t+ext\{ to \} 10\^\{-5\}\)/g, '$10^{-4}\\text{ to } 10^{-5}$');
dna = dna.replace(/\(10\^\{-2\} \t+ext\{ to \} 10\^\{-3\}\)/g, '$10^{-2}\\text{ to } 10^{-3}$');
dna = dna.replace(/1 mistake per \(10\^9 \t+ext\{ to \} 10\^\{10\}\) bp/g, '1 mistake per $10^9\\text{ to } 10^{10}$ bp');
dna = dna.replace(/\(3'\t+ext\{-CAAUCCCAAUC-5'\}\)/g, "3′-CAAUCCCAAUC-5′");
// Residual cleanups
dna = dna.replace(/\t+ext\{/g, '\\text{');
dna = dna.replace(/\t+imes/g, '\\times');
dna = dna.replace(/\x0crac/g, '\\frac');
dna = dna.replace(/\x08eta/g, '\\beta');
fs.writeFileSync('library/dna-replication.html', dna, 'utf8');

// -------------------------------------------------------------
// 5. library/crispr-cas9.html
// -------------------------------------------------------------
console.log('Repairing library/crispr-cas9.html...');
let cas = fs.readFileSync('library/crispr-cas9.html', 'utf8');
if (!cas.includes('katex.min.css')) {
  cas = cas.replace('</head>', () => katexHead);
}
cas = cas.replace(/\$\$\s*\t+ext\{SpCas9 PAM Consensus: \}\s*5'\t+ext\{-N-G-G-3'\}\s*quad\s*\(\t+ext\{on the non-target strand\}\)\$\$/g,
  '$$\\text{SpCas9 PAM Consensus: } 5\'\\text{-NGG-3\'} \\quad (\\text{on the non-target strand})$$');
cas = cas.replace(/\(\(\t+ext\{C\} \to \t+ext\{U\}\)\)/g, '($\\text{C} \\to \\text{U}$)');
cas = cas.replace(/\(\(\t+ext\{A\} \to \t+ext\{I\}\)\)/g, '($\\text{A} \\to \\text{I}$)');
cas = cas.replace(/\(\(\t+ext\{C\}\s*\to\s*\t+ext\{U\}\)\)/g, '($\\text{C} \\to \\text{U}$)');
cas = cas.replace(/\(\(\t+ext\{A\}\s*\to\s*\t+ext\{I\}\)\)/g, '($\\text{A} \\to \\text{I}$)');
// Residual cleanups
cas = cas.replace(/\t+ext\{/g, '\\text{');
cas = cas.replace(/\t+imes/g, '\\times');
cas = cas.replace(/\x0crac/g, '\\frac');
cas = cas.replace(/\x08eta/g, '\\beta');
fs.writeFileSync('library/crispr-cas9.html', cas, 'utf8');

// -------------------------------------------------------------
// 6. library/ncbi-blast.html
// -------------------------------------------------------------
console.log('Repairing library/ncbi-blast.html...');
let blast = fs.readFileSync('library/ncbi-blast.html', 'utf8');
if (!blast.includes('katex.min.css')) {
  blast = blast.replace('</head>', () => katexHead);
}
blast = blast.replace(/\$\$P\(S ge x\) = 1 - expleft\(-K cdot m cdot n cdot e\^\{-lambda x\}ight\)\$\$/g,
  '$$P(S \\ge x) = 1 - \\exp\\left(-K \\cdot m \\cdot n \\cdot e^{-\\lambda x}\\right)$$');
blast = blast.replace(/\$\$S' = \x0crac\{lambda S - ln K\}\{ln 2\}\$\$/g,
  '$$S\' = \\frac{\\lambda S - \\ln K}{\\ln 2}$$');
blast = blast.replace(/\$\$E = K cdot m cdot n cdot e\^\{-lambda S\} = m cdot n cdot 2\^\{-S'\}\$\$/g,
  '$$E = K \\cdot m \\cdot n \\cdot e^{-\\lambda S} = m \\cdot n \\cdot 2^{-S\'}$$');
// Residual cleanups
blast = blast.replace(/\t+ext\{/g, '\\text{');
blast = blast.replace(/\t+imes/g, '\\times');
blast = blast.replace(/\x0crac/g, '\\frac');
blast = blast.replace(/\x08eta/g, '\\beta');
fs.writeFileSync('library/ncbi-blast.html', blast, 'utf8');

console.log('All 6 older library guides repaired successfully!');
