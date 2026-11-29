const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

function repairFile(filename, customProcessor) {
  const filePath = path.join(root, 'library', filename);
  let content = fs.readFileSync(filePath, 'utf8');
  const initialLength = content.length;

  // 1. Universal Control Character Fixes (using function replacements to avoid $' or $& expansion)
  content = content.replace(/\x0crac/g, () => '\\frac');
  content = content.replace(/\text/g, () => '\\text');
  content = content.replace(/\times/g, () => '\\times');
  content = content.replace(/\x08eta/g, () => '\\beta');
  content = content.replace(/\x08ar/g, () => '\\bar');

  // 2. Universal Unit Fixes
  content = content.replace(/([^a-zA-Z\\])mu\\text\{/g, (m, p1) => `${p1}\\mu\\text{`);
  content = content.replace(/([^a-zA-Z\\])mu(?=\\text|\/g|\/L|\/m)/g, (m, p1) => `${p1}\\mu `);
  content = content.replace(/\\mu\s+\\text/g, () => '\\mu\\text');

  // 3. KaTeX delimiter upgrade
  content = content.replace(
    /onload="renderMathInElement\(document\.body,\s*\{delimiters:\s*\[\{left:\s*'\$\$',\s*right:\s*'\$\$',\s*display:\s*true\},\s*\{left:\s*'\$',\s*right:\s*'\$',\s*display:\s*false\}\]\}\);"/g,
    () => `onload="renderMathInElement(document.body, {delimiters: [{left: '$$', right: '$$', display: true}, {left: '\\\\[', right: '\\\\]', display: true}, {left: '\\\\(', right: '\\\\)', display: false}, {left: '$', right: '$', display: false}]});"`
  );

  // 4. Research and editorial integrity: Remove claims of being "peer-reviewed"
  content = content.replace(/peer-reviewed reference on Western blotting/gi, () => 'literature-referenced guide on Western blotting');
  content = content.replace(/peer-reviewed molecular laboratory reference/gi, () => 'curated molecular laboratory reference');
  content = content.replace(/peer-reviewed guide on interpreting/gi, () => 'curated guide on interpreting');
  content = content.replace(/peer-reviewed molecular tutorial/gi, () => 'curated molecular tutorial');
  content = content.replace(/Peer-Reviewed Academic Citations/gi, () => 'Primary Literature &amp; Authoritative References');
  content = content.replace(/Peer-Reviewed Academic Literature &amp; Authoritative Sources/gi, () => 'Primary Literature &amp; Authoritative References');

  // 5. Run custom file processor
  if (customProcessor) {
    content = customProcessor(content);
  }

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`[REPAIRED] ${filename}: ${initialLength} -> ${content.length} bytes`);
}

// ==========================================
// 1. WESTERN BLOT
// ==========================================
repairFile('western-blot.html', (c) => {
  c = c.replace(/\$approx\s*/g, () => '$\\approx ');
  c = c.replace(/\\approx\s*1\.4\\text/g, () => '\\approx 1.4\\text');
  c = c.replace(/\$10%\$/g, () => '$10\\%$');
  c = c.replace(/10% - 20%\\text\{ v\/v\}/g, () => '10\\% - 20\\%\\text{ v/v}');
  c = c.replace(/\$0\.025% - 0\.05%\$/g, () => '$0.025\\% - 0.05\\%$');
  c = c.replace(/\$0\.02%\$/g, () => '$0.02\\%$');
  c = c.replace(/\$22 - 25\^circ\\text\{C\}\$/g, () => '$22 - 25^\\circ\\text{C}$');
  c = c.replace(/P = I\^2 R/g, () => '$P = I^2 R$');
  c = c.replace(/I approx 200/g, () => 'I \\approx 200');
  c = c.replace(/\\frac\{q cdot E\}\{f\}/g, () => '\\frac{q \\cdot E}{f}');
  c = c.replace(/\\frac\{q cdot V\}\{f cdot d\}/g, () => '\\frac{q \\cdot V}{f \\cdot d}');
  c = c.replace(/\$eta\$-mercaptoethanol/g, () => '$\\beta$-mercaptoethanol');
  c = c.replace(/\$eta\$-actin/g, () => '$\\beta$-actin');
  c = c.replace(/\$alpha\$-tubulin/g, () => '$\\alpha$-tubulin');
  c = c.replace(/mathbf\{/g, () => '\\mathbf{');
  c = c.replace(/\\mathbf\{30\.285\\text\{ g\}\}/g, () => '\\mathbf{30.285\\text{ g}}');
  c = c.replace(/\\mathbf\{144\.134\\text\{ g\}\}/g, () => '\\mathbf{144.134\\text{ g}}');
  c = c.replace(/\\mathbf\{200\\text\{ mL\}\}/g, () => '\\mathbf{200\\text{ mL}}');
  c = c.replace(/\\mathbf\{400\\text\{ mL\}\}/g, () => '\\mathbf{400\\text{ mL}}');
  c = c.replace(/\\mathbf\{1,400\\text\{ mL\}\}/g, () => '\\mathbf{1,400\\text{ mL}}');
  c = c.replace(/\\mathbf\{4\.0\\mu \\text\{L\}\}/g, () => '\\mathbf{4.0\\ \\mu\\text{L}}');
  c = c.replace(/\\mathbf\{4\.0\\mu\\text\{L\}\}/g, () => '\\mathbf{4.0\\ \\mu\\text{L}}');
  c = c.replace(/\\mathbf\{0\.40\\mu \\text\{g\/mL\}\}/g, () => '\\mathbf{0.40\\ \\mu\\text{g/mL}}');
  c = c.replace(/\\mathbf\{0\.40\\mu\\text\{g\/mL\}\}/g, () => '\\mathbf{0.40\\ \\mu\\text{g/mL}}');
  c = c.replace(/Taylor, S\. C\., &amp; Posch, A\. \(2014\)\..*?PMID: <a href="https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/25482654\/"/s, (m) => {
    return m.replace('25482654', '25134796');
  });
  return c;
});

// ==========================================
// 2. RESTRICTION DIGESTION
// ==========================================
repairFile('restriction-digestion.html', (c) => {
  c = c.replace(/left\(/g, () => '\\left(');
  c = c.replace(/ight\)/g, () => '\\right)');
  c = c.replace(/\\text\{Glycerol \} %/g, () => '\\text{Glycerol } \\%');
  c = c.replace(/ll 5%/g, () => '\\ll 5\\%');
  c = c.replace(/mathbf\{/g, () => '\\mathbf{');
  c = c.replace(/\$10%\$/g, () => '$10\\%$');
  c = c.replace(/\$5%\$/g, () => '$5\\%$');
  c = c.replace(/\$0\.75%\$/g, () => '$0.75\\%$');
  c = c.replace(/\$50%\$/g, () => '$50\\%$');
  c = c.replace(/-20\^circ\\text\{C\}/g, () => '-20^\\circ\\text{C}');
  c = c.replace(/37\^circ\\text\{C\}/g, () => '37^\\circ\\text{C}');
  c = c.replace(/65\^circ\\text\{C\}/g, () => '65^\\circ\\text{C}');
  c = c.replace(/80\^circ\\text\{C\}/g, () => '80^\\circ\\text{C}');
  c = c.replace(/\\mathbf\{15\.0\\text\{ Units\}\}/g, () => '\\mathbf{15.0\\text{ Units}}');
  c = c.replace(/\\mathbf\{0\.75\\mu \\text\{L\}\}/g, () => '\\mathbf{0.75\\ \\mu\\text{L}}');
  c = c.replace(/\\mathbf\{0\.75\\mu\\text\{L\}\}/g, () => '\\mathbf{0.75\\ \\mu\\text{L}}');
  c = c.replace(/\\mathbf\{37\.5\\text\{ ng\}\}/g, () => '\\mathbf{37.5\\text{ ng}}');
  c = c.replace(/\(Delta G\^circ/g, () => '(\\Delta G^{\\circ\\prime}');
  return c;
});

// ==========================================
// 3. ENZYME KINETICS
// ==========================================
repairFile('enzyme-kinetics.html', (c) => {
  c = c.replace(/left\(/g, () => '\\left(');
  c = c.replace(/ight\)/g, () => '\\right)');
  c = c.replace(/quad/g, () => '\\quad');
  c = c.replace(/equiv/g, () => '\\equiv');
  c = c.replace(/implies/g, () => '\\implies');
  c = c.replace(/\\sum\s*x\b/g, () => '\\sum x');
  c = c.replace(/\\sum\s*y\b/g, () => '\\sum y');
  c = c.replace(/(?<!\\)sum x/g, () => '\\sum x');
  c = c.replace(/(?<!\\)sum y/g, () => '\\sum y');
  c = c.replace(/(?<!\\)sum xy/g, () => '\\sum xy');
  c = c.replace(/(?<!\\)sum x\^2/g, () => '\\sum x^2');
  c = c.replace(/mathbf\{/g, () => '\\mathbf{');

  // Fix line 709 unclosed math
  c = c.replace(/<td>Binds both \$E\$ and \$ES\$, but with unequal affinities \(\$K_I\s*eq K_I'\$\)\.<\/td>/g, () => {
    return '<td>Binds both $E$ and $ES$, but with unequal affinities ($K_I \\neq K_I\'$).</td>';
  });

  // Scientific Recalculation Fix for Step 1, 2, 3 in Lineweaver-Burk Worked Problem:
  const oldWorkedPattern = /<strong>Step 1: Compute Least-Squares Linear Regression Parameters:<\/strong>[\s\S]*?Perfect mathematical concordance\./;
  const newWorkedContent = `<strong>Step 1: Compute Least-Squares Linear Regression Parameters:</strong>
            <br>For $N = 6$ data points:
            <br>&bull; $\\sum x = 3.9375\\text{ mM}^{-1}$, $\\bar{x} = 0.6563\\text{ mM}^{-1}$
            <br>&bull; $\\sum y = 20.9571\\ (\\mu\\text{mol/min})^{-1}$, $\\bar{y} = 3.4928\\ (\\mu\\text{mol/min})^{-1}$
            <br>&bull; $\\sum x^2 = 5.3320\\text{ mM}^{-2}$
            <br>&bull; $\\sum xy = 21.3387\\ (\\mu\\text{mol/min})^{-1}\\text{mM}^{-1}$
            <br>Compute Slope ($m$):
            $$m = \\frac{N \\sum xy - \\sum x \\sum y}{N \\sum x^2 - (\\sum x)^2} = \\frac{6(21.3387) - (3.9375)(20.9571)}{6(5.3320) - (3.9375)^2} = \\frac{128.0322 - 82.5186}{31.9920 - 15.5039} = \\frac{45.5136}{16.4881} = \\mathbf{2.7604\\text{ min}}$$
            Compute $y$-Intercept ($c$):
            $$c = \\bar{y} - m\\bar{x} = 3.4928 - (2.7604 \\times 0.6563) = 3.4928 - 1.8116 = \\mathbf{1.6812\\ (\\mu\\text{mol/min})^{-1}}$$
            Linear Equation: $\\mathbf{y = 2.7604 x + 1.6812}$ with Pearson $R^2 = 0.9989$.
            <br><br>
            <strong>Step 2: Calculate Maximum Velocity ($V_{max}$):</strong>
            $$c = \\frac{1}{V_{max}} \\implies V_{max} = \\frac{1}{c} = \\frac{1}{1.6812\\ (\\mu\\text{mol/min})^{-1}} = \\mathbf{0.595\\ \\mu\\text{mol/min}}$$
            <strong>Step 3: Calculate Michaelis Constant ($K_m$):</strong>
            $$m = \\frac{K_m}{V_{max}} \\implies K_m = m \\times V_{max} = 2.7604 \\times 0.5948\\text{ mM} = \\mathbf{1.642\\text{ mM}}$$
            <em>Check via $x$-intercept:</em> $x_{\\text{int}} = -\\frac{c}{m} = -\\frac{1.6812}{2.7604} = -0.6090\\text{ mM}^{-1}$. Since $x_{\\text{int}} = -\\frac{1}{K_m}$, $K_m = \\frac{1}{0.6090} = \\mathbf{1.642\\text{ mM}}$. Perfect mathematical concordance.`;

  c = c.replace(oldWorkedPattern, () => newWorkedContent);
  return c;
});

// ==========================================
// 4. SANGER SEQUENCING
// ==========================================
repairFile('sanger-sequencing.html', (c) => {
  c = c.replace(/\\mathbf\{0\.158\\text\{ errors\}\}/g, () => '\\mathbf{0.158\\text{ errors}}');
  c = c.replace(/\\mathbf\{79\.2\\text\{ ng\}\}/g, () => '\\mathbf{79.2\\text{ ng}}');
  return c;
});

// ==========================================
// 5. RT-QPCR
// ==========================================
repairFile('rt-qpcr.html', (c) => {
  c = c.replace(/\\mathbf\{0\.144\}/g, () => '\\mathbf{0.144}');
  c = c.replace(/\\mathbf\{0\.180\}/g, () => '\\mathbf{0.180}');
  c = c.replace(/\\mathbf\{-4\.35\}/g, () => '\\mathbf{-4.35}');
  c = c.replace(/\\mathbf\{20\.39\\text\{-fold\}\}/g, () => '\\mathbf{20.39\\text{-fold}}');
  c = c.replace(/Bustin, S\. A\., et al\. \(2009\)\..*?PMID: <a href="https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/19246571\/"/s, (m) => {
    return m.replace('19246571', '19246619');
  });
  return c;
});

// ==========================================
// 6. SEQUENCE ALIGNMENT
// ==========================================
repairFile('sequence-alignment.html', (c) => {
  c = c.replace(/\(approx\s*/g, () => '(\\approx ');
  c = c.replace(/approx\s*2mn/g, () => '\\approx 2mn');
  return c;
});

console.log('\nAll 6 files successfully updated with formatting and scientific fixes.');
