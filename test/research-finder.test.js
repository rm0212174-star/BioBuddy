/**
 * ==============================================================================
 * BioBuddy - Research Finder Comprehensive Test Suite
 * File: test/research-finder.test.js
 * 
 * Verifies scholarly search logic, Crossref & Europe PMC integrations,
 * DOI extraction, citation generators, pagination, and DOM integration.
 * ==============================================================================
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const BioBuddyResearchService = require('../js/research-service.js');

let passCount = 0;
let failCount = 0;

function it(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

console.log('🧪 Starting BioBuddy Research Finder Test Suite...\n');

const service = new BioBuddyResearchService();

// 1. DOI Extraction
it('extractDoi extracts clean DOI from plain string', () => {
  const doi = service.extractDoi('10.1038/nature12373');
  assert.strictEqual(doi, '10.1038/nature12373');
});

it('extractDoi extracts clean DOI from https://doi.org/ URL', () => {
  const doi = service.extractDoi('https://doi.org/10.1016/j.cell.2020.08.001');
  assert.strictEqual(doi, '10.1016/j.cell.2020.08.001');
});

it('extractDoi returns null for non-DOI query', () => {
  const doi = service.extractDoi('CRISPR-Cas9 gene editing in rice');
  assert.strictEqual(doi, null);
});

// 2. Text sanitization
it('cleanText removes HTML and JATS XML tags', () => {
  const dirty = '<jats:p>The <b>CRISPR</b> mechanism &amp; <i>Cas9</i> nuclease.</jats:p>';
  const clean = service.cleanText(dirty);
  assert.strictEqual(clean, 'The CRISPR mechanism & Cas9 nuclease.');
});

// 3. External links builder
it('buildExternalLinks generates valid scholarly search URLs', () => {
  const links = service.buildExternalLinks('AlphaFold protein');
  assert.ok(links.pubmed.includes('pubmed.ncbi.nlm.nih.gov'));
  assert.ok(links.scholar.includes('scholar.google.com'));
  assert.ok(links.europepmc.includes('europepmc.org'));
  assert.ok(links.crossref.includes('search.crossref.org'));
});

// 4. Citation formatting
it('formatAPA generates standard APA citation string', () => {
  const paper = {
    authors: 'Doudna JA, Charpentier E',
    year: '2014',
    title: 'The new frontier of genome engineering with CRISPR-Cas9',
    journal: 'Science',
    doi: '10.1126/science.1258096'
  };
  const apa = service.formatAPA(paper);
  assert.ok(apa.includes('Doudna JA, Charpentier E (2014)'));
  assert.ok(apa.includes('Science.'));
  assert.ok(apa.includes('https://doi.org/10.1126/science.1258096'));
});

it('formatBibTeX generates valid BibTeX article entry', () => {
  const paper = {
    authors: 'Doudna JA',
    year: '2014',
    title: 'Genome engineering with CRISPR-Cas9',
    journal: 'Science',
    doi: '10.1126/science.1258096'
  };
  const bib = service.formatBibTeX(paper);
  assert.ok(bib.startsWith('@article{'));
  assert.ok(bib.includes('author = {Doudna JA}'));
  assert.ok(bib.includes('year = {2014}'));
  assert.ok(bib.includes('doi = {10.1126/science.1258096}'));
});

// 5. Normalization: Europe PMC item
it('normalizeEuropePmcItem converts raw API item to standard schema', () => {
  const rawEpmc = {
    id: '30012345',
    title: 'Recombinant <i>protein</i> expression in yeast.',
    authorString: 'Smith A, Jones B',
    journalTitle: 'Applied Microbiology',
    pubYear: '2023',
    doi: '10.1000/182',
    pmcid: 'PMC1234567',
    pmid: '30012345',
    abstractText: '<p>A novel expression vector was constructed.</p>',
    isOpenAccess: 'Y',
    citedByCount: 15
  };
  const norm = service.normalizeEuropePmcItem(rawEpmc);
  assert.strictEqual(norm.title, 'Recombinant protein expression in yeast.');
  assert.strictEqual(norm.authors, 'Smith A, Jones B');
  assert.strictEqual(norm.year, '2023');
  assert.strictEqual(norm.doi, '10.1000/182');
  assert.strictEqual(norm.isOpenAccess, true);
  assert.strictEqual(norm.source, 'Europe PMC / PubMed Central');
  assert.strictEqual(norm.citationCount, 15);
  assert.strictEqual(norm.pmcUrl, 'https://europepmc.org/articles/PMC1234567');
});

// 6. Normalization: Crossref item
it('normalizeCrossrefItem converts raw API item to standard schema', () => {
  const rawCr = {
    DOI: '10.1038/s41587-021-00912-3',
    title: ['Cultivating CRISPR enzymes'],
    author: [
      { family: 'Zhang', given: 'Feng' },
      { family: 'Church', given: 'George' }
    ],
    'container-title': ['Nature Biotechnology'],
    issued: { 'date-parts': [[2021, 6, 15]] },
    URL: 'http://dx.doi.org/10.1038/s41587-021-00912-3',
    'is-referenced-by-count': 85,
    license: [{ URL: 'http://creativecommons.org/licenses/by/4.0/' }]
  };
  const norm = service.normalizeCrossrefItem(rawCr);
  assert.strictEqual(norm.title, 'Cultivating CRISPR enzymes');
  assert.strictEqual(norm.authors, 'Zhang F., Church G.');
  assert.strictEqual(norm.journal, 'Nature Biotechnology');
  assert.strictEqual(norm.year, '2021');
  assert.strictEqual(norm.doi, '10.1038/s41587-021-00912-3');
  assert.strictEqual(norm.isOpenAccess, true);
  assert.strictEqual(norm.source, 'Crossref');
  assert.strictEqual(norm.citationCount, 85);
});

// 7. Multi-source deduplication logic
it('search method deduplicates papers by DOI across unified queries', async () => {
  // Mock searchEuropePmc and searchCrossref
  const origEpmc = service.searchEuropePmc;
  const origCr = service.searchCrossref;

  service.searchEuropePmc = async () => ({
    papers: [
      { id: '1', title: 'Shared Paper Title', doi: '10.1000/shared', authors: 'Smith', source: 'Europe PMC' },
      { id: '2', title: 'Unique EPMC Paper', doi: '10.1000/epmc1', authors: 'Doe', source: 'Europe PMC' }
    ],
    totalFound: 2
  });

  service.searchCrossref = async () => ({
    papers: [
      { id: '3', title: 'Shared Paper Title', doi: '10.1000/shared', authors: 'Smith', source: 'Crossref' },
      { id: '4', title: 'Unique Crossref Paper', doi: '10.1000/cr1', authors: 'Lee', source: 'Crossref' }
    ],
    totalFound: 2
  });

  const result = await service.search('biotech', { source: 'both', pageSize: 10 });
  assert.strictEqual(result.papers.length, 3, 'Should deduplicate the shared paper');
  assert.ok(result.source.includes('Europe PMC'));
  assert.ok(result.source.includes('Crossref'));

  service.searchEuropePmc = origEpmc;
  service.searchCrossref = origCr;
});

// 8. HTML UI elements check
it('index.html contains required Research Finder DOM elements', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  assert.ok(html.includes('id="view-research-finder"'), 'view-research-finder must exist');
  assert.ok(html.includes('id="rfSearchMode"'), 'rfSearchMode selector must exist');
  assert.ok(html.includes('id="rfFilterSource"'), 'rfFilterSource selector must exist');
  assert.ok(html.includes('id="rfFilterYear"'), 'rfFilterYear selector must exist');
  assert.ok(html.includes('id="rfFilterType"'), 'rfFilterType selector must exist');
  assert.ok(html.includes('id="rfFilterOpenAccess"'), 'rfFilterOpenAccess checkbox must exist');
  assert.ok(html.includes('id="rfPaginationControls"'), 'rfPaginationControls container must exist');
  assert.ok(html.includes('id="rfResultsList"'), 'rfResultsList container must exist');
});

// 9. Server route check
it('server.js contains /api/research/search endpoint handler', () => {
  const srv = fs.readFileSync(path.join(__dirname, '../server.js'), 'utf8');
  assert.ok(srv.includes('/api/research/search'), 'Route /api/research/search must be defined');
  assert.ok(srv.includes('handleResearchSearch'), 'handleResearchSearch function must be defined');
});

console.log('\n======================================================');
console.log(`Research Finder Tests Finished: ${passCount} Passed, ${failCount} Failed.`);
console.log('======================================================\n');

if (failCount > 0) process.exit(1);
