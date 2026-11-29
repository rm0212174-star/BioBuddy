const fs = require('fs');

// Helper to safely replace with function
function safeReplace(filePath, search, replacement) {
  let content = fs.readFileSync(filePath, 'utf8');
  if (typeof search === 'string') {
    content = content.split(search).join(replacement);
  } else {
    content = content.replace(search, () => replacement);
  }
  fs.writeFileSync(filePath, content, 'utf8');
}

// 1. PCR
let pcr = fs.readFileSync('library/pcr.html', 'utf8');
pcr = pcr.replace(/\$T_m = 64\.9 \+ 41 \\times \\frac\{yG \+ zC - 16\.4\}\{wA \+ xT \+ yG \+ zC\}\$/g,
  () => '$$T_m = 64.9 + 41 \\times \\frac{yG + zC - 16.4}{wA + xT + yG + zC}$$');
pcr = pcr.replace(/\$N_n = N_0 \\times \(1 \+ E\)\^n\$/g,
  () => '$$N_n = N_0 \\times (1 + E)^n$$');
fs.writeFileSync('library/pcr.html', pcr, 'utf8');

// 2. SDS-PAGE
let sds = fs.readFileSync('library/sds-page.html', 'utf8');
sds = sds.replace(/\$R_f = \\frac\{\\text\{Distance migrated by protein band \(mm\)\}\}\{\\text\{Distance migrated by tracking dye front \(mm\)\}\}\$/g,
  () => '$$R_f = \\frac{\\text{Distance migrated by protein band (mm)}}{\\text{Distance migrated by tracking dye front (mm)}}$$');
sds = sds.replace(/\$\\log_\{10\}\(M_r\) = -m \\cdot R_f \+ c\$/g,
  () => '$$\\log_{10}(M_r) = -m \\cdot R_f + c$$');
sds = sds.replace(/\(\\text\{S\}_2\\text\{O\}_8\^\{2-\} \\longrightarrow 2\\ \\text\{SO\}_4\^\{\\cdot -\}\)/g,
  () => '$\\text{S}_2\\text{O}_8^{2-} \\longrightarrow 2\\ \\text{SO}_4^{\\cdot -}$');
fs.writeFileSync('library/sds-page.html', sds, 'utf8');

// 3. Glycolysis
let gly = fs.readFileSync('library/glycolysis.html', 'utf8');
gly = gly.replace(/\$D-Glucose \+ 2\\text\{NAD\}\^\+ \+ 2\\text\{ADP\} \+ 2\\text\{P\}_i \\longrightarrow 2\\text\{Pyruvate\} \+ 2\\text\{NADH\} \+ 2\\text\{H\}\^\+ \+ 2\\text\{ATP\} \+ 2\\text\{H\}_2\\text\{O\}\$/g,
  () => '$$\\text{D-Glucose} + 2\\text{NAD}^+ + 2\\text{ADP} + 2\\text{P}_i \\longrightarrow 2\\text{Pyruvate} + 2\\text{NADH} + 2\\text{H}^+ + 2\\text{ATP} + 2\\text{H}_2\\text{O}$$');
gly = gly.replace(/Pyruvate \+ \(\\text\{NADH\} \+ \\text\{H\}\^\+ ightleftharpoons\) L-Lactate \+ \$\\text\{NAD\}\^\+\$\. \(Delta G\^\{circprime\} = -25\.1,\\text\{kJ\/mol\}\)\./g,
  () => 'Pyruvate + $\\text{NADH} + \\text{H}^+ \\rightleftharpoons$ L-Lactate + $\\text{NAD}^+$. ($\\Delta G^{\\circ\\prime} = -25.1\\ \\text{kJ/mol}$).');
fs.writeFileSync('library/glycolysis.html', gly, 'utf8');

// 4. DNA Replication
let dna = fs.readFileSync('library/dna-replication.html', 'utf8');
dna = dna.replace(/\(\(\^\{15\}\\text\{N\}\/\^\{15\}\\text\{N\}\)\)/g, () => '$^{15}\\text{N}/^{15}\\text{N}$');
dna = dna.replace(/\(\(3'\\text\{-CAAUCCCAAUC-5'\}\)\)/g, () => "3′-CAAUCCCAAUC-5′");
fs.writeFileSync('library/dna-replication.html', dna, 'utf8');

// 5. CRISPR
let cas = fs.readFileSync('library/crispr-cas9.html', 'utf8');
cas = cas.replace(/\$\\text\{SpCas9 PAM Consensus: \} 5'\\text\{-NGG-3'\} \\quad \(\\text\{on the non-target strand\}\)\$/g,
  () => '$$\\text{SpCas9 PAM Consensus: } 5\'\\text{-NGG-3\'} \\quad (\\text{on the non-target strand})$$');
fs.writeFileSync('library/crispr-cas9.html', cas, 'utf8');

// 6. NCBI BLAST
let blast = fs.readFileSync('library/ncbi-blast.html', 'utf8');
blast = blast.replace(/\$\$P\(S ge x\) = 1 - expleft\(-K cdot m cdot n cdot e\^\{-lambda x\}ight\)\$\$/g,
  () => '$$P(S \\ge x) = 1 - \\exp\\left(-K \\cdot m \\cdot n \\cdot e^{-\\lambda x}\\right)$$');
blast = blast.replace(/\$S' = \\frac\{\\lambda S - \\ln K\}\{\\ln 2\}\$/g,
  () => '$$S\' = \\frac{\\lambda S - \\ln K}{\\ln 2}$$');
blast = blast.replace(/\$E = K \\cdot m \\cdot n \\cdot e\^\{-\\lambda S\} = m \\cdot n \\cdot 2\^\{-S'\}\$/g,
  () => '$$E = K \\cdot m \\cdot n \\cdot e^{-\\lambda S} = m \\cdot n \\cdot 2^{-S\'}$$');
fs.writeFileSync('library/ncbi-blast.html', blast, 'utf8');

console.log('Fixed display equations in all 6 older guides!');
