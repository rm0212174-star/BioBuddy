const fs = require('fs');

let content = fs.readFileSync('resources.html', 'utf8');

// 1. Add KaTeX to head if not present
if (!content.includes('katex.min.css')) {
  const katexHead = `  <!-- KaTeX for Scientific Formula and Equation Rendering -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css">
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body, {delimiters: [{left: '$$', right: '$$', display: true}, {left: '\\\\[', right: '\\\\]', display: true}, {left: '\\\\(', right: '\\\\)', display: false}, {left: '$', right: '$', display: false}]});"></script>
  <style>.katex-display { overflow-x: auto; overflow-y: hidden; padding: 4px 0; }</style>
</head>`;
  content = content.replace('</head>', () => katexHead);
}

// 2. Fix specific corrupted equations in resources.html
// Line 1259: Insert Mass equation
content = content.replace(/\$\$\s*\t+ext\{Insert Mass \(ng\)\}\s*=\s*left\(\x0crac\{\t+ext\{Vector Mass \(ng\)\}\s*\t+imes\s*\t+ext\{Insert Length \(bp\)\}\}\{\t+ext\{Vector Length \(bp\)\}\}ight\)\s*\t+imes\s*\(\t+ext\{Insert : Vector Molar Ratio\}\)\$\$/g, () =>
  '$$\\text{Insert Mass (ng)} = \\left(\\frac{\\text{Vector Mass (ng)} \\times \\text{Insert Length (bp)}}{\\text{Vector Length (bp)}}\\right) \\times (\\text{Insert : Vector Molar Ratio})$$'
);

// Line 1387-1390: OTR / OUR equations
content = content.replace(/\$\$\s*\t+ext\{OTR\}\s*=\s*k_L a \(C\^\* - C_L\)\$\$/g, () => '$$\\text{OTR} = k_L a (C^* - C_L)$$');
content = content.replace(/\$\$\s*\t+ext\{OUR\}\s*=\s*q_\{?O2\}?\s*X\$\$/g, () => '$$\\text{OUR} = q_{\\text{O}_2} X$$');
content = content.replace(/\$\s*\t+ext\{OTR\}\s*=\s*\t+ext\{OUR\}\s*\$/g, () => '$\\text{OTR} = \\text{OUR}$');
content = content.replace(/\$\$k_L a = \x0crac\{q_\{?O2\}?\s*X\}\{C\^\* - C_L\}\$\$/g, () => '$$k_L a = \\frac{q_{\\text{O}_2} X}{C^* - C_L}$$');

// Line 1718: Standard curve calculation
content = content.replace(/\$\$x = \x0crac\{y - c\}\{m\} = \x0crac\{0\.420 - 0\.0018\}\{0\.0322\} = mathbf\{12\.99; mu g\/mL\}\$\$/g, () =>
  '$$x = \\frac{y - c}{m} = \\frac{0.420 - 0.0018}{0.0322} = \\mathbf{12.99\\ \\mu\\text{g/mL}}$$'
);

// Line 1728: Benchtop operations
content = content.replace(/\(m = M \t+imes V \t+imes MW\)/g, () => '(m = M \\times V \\times \\text{MW})');
content = content.replace(/\(A = \s*arepsilon c l\)/g, () => '(A = \\varepsilon \\cdot c \\cdot l)');

// Line 1754-1755: Spectrophotometry table
content = content.replace(/\$\s*arepsilon\s*=\s*6,630;\s*\t+ext\{M\}\^\{-1\}\t+ext\{cm\}\^\{-1\}\$/g, () => '$\\varepsilon = 6{,}630\\ \\text{M}^{-1}\\text{cm}^{-1}$');
content = content.replace(/Path: \$1\.0;\s*\t+ext\{cm\}\$/g, () => 'Path: $1.0\\ \\text{cm}$');
content = content.replace(/\(\$1\.026 \t+imes 10\^\{-4\};\s*\t+ext\{M\}\$\)/g, () => '($1.026 \\times 10^{-4}\\ \\text{M}$)');

// Line 1813: GelRed/EB
content = content.replace(/\(\$10;\s*\t+ext\{mg\/mL\}\$\)/g, () => '(10 mg/mL)');

// Line 1834: R^2
content = content.replace(/\(\$R\^2 ge 0\.99\$\)/g, () => '($R^2 \\ge 0.99$)');

// Line 1844: CaCl2 and 42 deg C
content = content.replace(/\(\$CaCl_2\$\)/g, () => '(CaCl<sub>2</sub>)');
content = content.replace(/\(\$42\^circ\t+ext\{C\}\$\)/g, () => '(42°C)');

// Line 1852: 10 mM $MgCl_2$
content = content.replace(/10 mM \$MgCl_2\$/g, () => '10 mM MgCl<sub>2</sub>');

// Line 1875: Annealing temp
content = content.replace(/\(\$T_m - 5\^circ\t+ext\{C\}\$\)/g, () => '($T_m - 5^\\circ\\text{C}$)');

// Line 1878: Dilution rate
content = content.replace(/\$mu = D\$/g, () => '$\\mu = D$');

// Line 1881: D-value 1 log10
content = content.replace(/\(\$1log_\{10\}\$\)/g, () => '(1 log<sub>10</sub>)');

// Line 1890: Michaelis constant
content = content.replace(/\(\$0\.5 V_\{max\}\$\)/g, () => '($0.5\\ V_{\\max}$)');

// Line 1896: RT-qPCR
content = content.replace(/\(\$2\^\{-DeltaDelta C_t\}\$\)/g, () => '($2^{-\\Delta\\Delta C_t}$)');

// Line 1927: Competitive inhibition
content = content.replace(/\(\$K_m' = alpha K_m\$\)/g, () => '($K_m\' = \\alpha K_m$)');

// Line 1928: Non-competitive inhibition
content = content.replace(/\(\$V_\{max\}' = V_\{max\} \/ alpha\$\)/g, () => '($V_{\\max}\' = V_{\\max} / \\alpha$)');

// Line 1938: delta G
content = content.replace(/\(\$Delta G < -4;\s*\t+ext\{kcal\/mol\}\$\)/g, () => '($\\Delta G < -4\\ \\text{kcal/mol}$)');

// Line 1949, 1950: Mg2+
content = content.replace(/\$Mg\^\{2\+\}\$/g, () => 'Mg<sup>2+</sup>');

// Line 1961: lambda, K
content = content.replace(/\(\$lambda, K\$\)/g, () => '($\\lambda, K$)');

// Line 1962: Expect value
content = content.replace(/\(\$E = m cdot n cdot 2\^\{-S'\}\$\)/g, () => '($E = m \\cdot n \\cdot 2^{-S\'}$)');

// General cleanup of any residual \t+ext in math:
content = content.replace(/\t+ext\{/g, '\\text{');
content = content.replace(/\t+imes/g, '\\times');
content = content.replace(/\x0crac/g, '\\frac');
content = content.replace(/\x08eta/g, '\\beta');

fs.writeFileSync('resources.html', content, 'utf8');
console.log('resources.html repaired successfully!');
