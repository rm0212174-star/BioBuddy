const fs = require('fs');

const guides = [
  'library/pcr.html',
  'library/dna-replication.html',
  'library/glycolysis.html',
  'library/sds-page.html',
  'library/crispr-cas9.html',
  'library/ncbi-blast.html'
];

guides.forEach(g => {
  const html = fs.readFileSync(g, 'utf8');
  console.log('\n========================================');
  console.log('Guide:', g, 'Size:', html.length);
  const h2s = (html.match(/<h2[^>]*>[\s\S]*?<\/h2>/gi) || []).map(h => h.replace(/<[^>]+>/g, '').trim());
  console.log('H2s:', h2s);
  const hasObjectives = html.includes('Learning Objectives') || html.includes('objectives');
  const hasQuiz = html.includes('Knowledge Check') || html.includes('Self-Assessment') || html.includes('Questions');
  const hasTroubleshooting = html.includes('Troubleshooting') || html.includes('Common Mistakes');
  const hasWorkedExample = html.includes('Worked Example') || html.includes('Calculation Example') || html.includes('Practical Example');
  const hasReferences = html.includes('References') || html.includes('Bibliography');
  console.log('Features:', { hasObjectives, hasQuiz, hasTroubleshooting, hasWorkedExample, hasReferences });
});
