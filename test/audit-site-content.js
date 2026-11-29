const fs = require('fs');

const pages = [
  { name: 'Home (index.html)', path: 'index.html' },
  { name: 'About (about.html)', path: 'about.html' },
  { name: 'Library Hub (library/index.html)', path: 'library/index.html' },
  { name: 'Resources (resources.html)', path: 'resources.html' },
  { name: 'Contact (contact.html)', path: 'contact.html' },
  { name: 'Privacy (privacy.html)', path: 'privacy.html' },
  { name: 'Terms (terms.html)', path: 'terms.html' },
  { name: 'Library PCR (library/pcr.html)', path: 'library/pcr.html' },
  { name: 'Library DNA Replication (library/dna-replication.html)', path: 'library/dna-replication.html' },
  { name: 'Library Glycolysis (library/glycolysis.html)', path: 'library/glycolysis.html' },
  { name: 'Library SDS-PAGE (library/sds-page.html)', path: 'library/sds-page.html' },
  { name: 'Library CRISPR-Cas9 (library/crispr-cas9.html)', path: 'library/crispr-cas9.html' },
  { name: 'Library NCBI BLAST (library/ncbi-blast.html)', path: 'library/ncbi-blast.html' }
];

console.log('--- Page Size & Word Count Audit ---');
pages.forEach(p => {
  const text = fs.readFileSync(p.path, 'utf8');
  // Strip HTML tags for approximate word count
  const clean = text.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
                    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
                    .replace(/<[^>]+>/g, ' ')
                    .replace(/\s+/g, ' ')
                    .trim();
  const words = clean.split(/\s+/).length;
  const headings = (text.match(/<h[1-4][^>]*>/gi) || []).length;
  const svgCount = (text.match(/<svg/gi) || []).length;
  const tableCount = (text.match(/<table/gi) || []).length;
  const refCount = (text.match(/PMID|doi\.org|ISBN|References|Bibliography/gi) || []).length;
  console.log(p.name.padEnd(45), 'Words:', String(words).padStart(5), 'Headings:', String(headings).padStart(3), 'SVGs:', String(svgCount).padStart(2), 'Tables:', String(tableCount).padStart(2), 'Ref mentions:', String(refCount).padStart(3));
});
