/**
 * test/verify-learning-library.test.js
 * Comprehensive automated verification for BioBuddy Biotechnology Learning Library:
 * - Public routes: 12 comprehensive articles + Hub
 * - Trailing slash normalization (/library/, /library/pcr/, etc.)
 * - AdSense verification script & publisher ID: pub-2898509186877238
 * - Google site verification meta tag: ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk
 * - Canonical URLs and Schema.org JSON-LD structured data
 * - Responsive high-resolution SVG scientific diagrams
 * - Curriculum depth, reaction kinetics, troubleshooting tables, and literature citations
 */

const http = require('node:http');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { server } = require('../server.js');

const TEST_PORT = 4016;

function makeRequest(reqPath, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = http.request({
      hostname: '127.0.0.1',
      port: TEST_PORT,
      path: reqPath,
      method,
      headers: { 'Accept': 'text/html,application/xhtml+xml,application/xml,text/plain,*/*' }
    }, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: data
        });
      });
    });
    req.on('error', reject);
    req.end();
  });
}

async function runTests() {
  console.log('\n======================================================');
  console.log('🧪 RUNNING BIOBUDDY LEARNING LIBRARY VERIFICATION SUITE');
  console.log('======================================================\n');

  let passed = 0;
  let total = 0;

  function test(name, fn) {
    total++;
    try {
      fn();
      console.log(`  ✅ PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ FAIL: ${name}:`, err.message);
      throw err;
    }
  }

  // Start local server
  await new Promise(resolve => server.listen(TEST_PORT, resolve));
  console.log(`Test server listening on port ${TEST_PORT}\n`);

  try {
    // 1. Verify Library Hub (/library & /library/)
    console.log('--- 1. Library Hub Verification ---');
    const hubRes = await makeRequest('/library');
    const hubSlashRes = await makeRequest('/library/');

    test('1. /library and /library/ return HTTP 200 with text/html', () => {
      assert.strictEqual(hubRes.statusCode, 200);
      assert.strictEqual(hubSlashRes.statusCode, 200);
      assert.ok(hubRes.headers['content-type'].includes('text/html'));
      assert.ok(hubRes.body.includes('BioBuddy Biotechnology Learning Library'));
      assert.ok(hubRes.body.includes('ca-pub-2898509186877238'), 'Hub must contain AdSense script');
      assert.ok(hubRes.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'), 'Hub must contain site verification');
      assert.ok(hubRes.body.includes('https://biobuddy-2wq3.onrender.com/library'), 'Hub must have canonical URL');
      assert.ok(hubRes.body.includes('"@type": "CollectionPage"'), 'Hub must have CollectionPage Schema');
    });

    test('2. Library Hub displays all 12 articles with search and filter controls', () => {
      const articles = [
        '/library/pcr',
        '/library/dna-replication',
        '/library/glycolysis',
        '/library/sds-page',
        '/library/crispr-cas9',
        '/library/ncbi-blast',
        '/library/western-blot',
        '/library/restriction-digestion',
        '/library/enzyme-kinetics',
        '/library/sanger-sequencing',
        '/library/rt-qpcr',
        '/library/sequence-alignment'
      ];
      articles.forEach(slug => {
        assert.ok(hubRes.body.includes(`href="${slug}"`), `Hub must link to ${slug}`);
      });
      assert.ok(hubRes.body.includes('id="library-search-input"'));
      assert.ok(hubRes.body.includes('filter-btn'));
    });

    // 2. Verify PCR Article (/library/pcr)
    console.log('\n--- 2. PCR Article Verification ---');
    const pcrRes = await makeRequest('/library/pcr');
    const pcrSlashRes = await makeRequest('/library/pcr/');

    test('3. /library/pcr returns HTTP 200 with complete academic content', () => {
      assert.strictEqual(pcrRes.statusCode, 200);
      assert.strictEqual(pcrSlashRes.statusCode, 200);
      assert.ok(pcrRes.body.includes('Polymerase Chain Reaction'));
      assert.ok(pcrRes.body.includes('ca-pub-2898509186877238'));
      assert.ok(pcrRes.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'));
      assert.ok(pcrRes.body.includes('https://biobuddy-2wq3.onrender.com/library/pcr'));
      assert.ok(pcrRes.body.includes('"@type": "TechArticle"'));
      assert.ok(pcrRes.body.includes('<svg viewBox="0 0 800 500"'), 'Must contain inline vector SVG diagram');
      assert.ok(pcrRes.body.includes('Taq'), 'Must discuss Taq polymerase');
      assert.ok(pcrRes.body.includes('Pfu'), 'Must discuss Pfu proofreading polymerase');
      assert.ok(pcrRes.body.includes('N_n = N_0'), 'Must contain mathematical amplification kinetics');
      assert.ok(pcrRes.body.includes('Primer-dimer'), 'Must contain troubleshooting matrix');
      assert.ok(pcrRes.body.includes('Mullis, K.'), 'Must cite peer-reviewed literature');
    });

    // 3. Verify DNA Replication Article (/library/dna-replication)
    console.log('\n--- 3. DNA Replication Article Verification ---');
    const repRes = await makeRequest('/library/dna-replication');

    test('4. /library/dna-replication returns HTTP 200 with replisome mechanics', () => {
      assert.strictEqual(repRes.statusCode, 200);
      assert.ok(repRes.body.includes('DNA Replication'));
      assert.ok(repRes.body.includes('ca-pub-2898509186877238'));
      assert.ok(repRes.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'));
      assert.ok(repRes.body.includes('https://biobuddy-2wq3.onrender.com/library/dna-replication'));
      assert.ok(repRes.body.includes('<svg viewBox="0 0 800 500"'), 'Must contain replication fork SVG');
      assert.ok(repRes.body.includes('Meselson') && repRes.body.includes('Stahl'), 'Must cite Meselson-Stahl experiment');
      assert.ok(repRes.body.includes('oriC'), 'Must discuss bacterial origin of replication');
      assert.ok(repRes.body.includes('Okazaki'), 'Must discuss Okazaki fragments');
      assert.ok(repRes.body.includes('Trombone Model'), 'Must explain trombone replisome model');
      assert.ok(repRes.body.includes('Telomerase'), 'Must cover end-replication and telomerase');
    });

    // 4. Verify Glycolysis Article (/library/glycolysis)
    console.log('\n--- 4. Glycolysis Article Verification ---');
    const glycoRes = await makeRequest('/library/glycolysis');

    test('5. /library/glycolysis returns HTTP 200 with 10 enzymatic reactions', () => {
      assert.strictEqual(glycoRes.statusCode, 200);
      assert.ok(glycoRes.body.includes('Glycolysis'));
      assert.ok(glycoRes.body.includes('ca-pub-2898509186877238'));
      assert.ok(glycoRes.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'));
      assert.ok(glycoRes.body.includes('https://biobuddy-2wq3.onrender.com/library/glycolysis'));
      assert.ok(glycoRes.body.includes('<svg viewBox="0 0 800 500"'), 'Must contain glycolysis SVG pathway');
      assert.ok(glycoRes.body.includes('Hexokinase'), 'Must detail Hexokinase');
      assert.ok(glycoRes.body.includes('PFK-1'), 'Must detail Phosphofructokinase-1');
      assert.ok(glycoRes.body.includes('Pyruvate Kinase'), 'Must detail Pyruvate Kinase');
      assert.ok(glycoRes.body.includes('substrate-level phosphorylation'), 'Must explain substrate-level phosphorylation');
      assert.ok(glycoRes.body.includes('Warburg Effect'), 'Must discuss the Warburg effect');
    });

    // 5. Verify SDS-PAGE Article (/library/sds-page)
    console.log('\n--- 5. SDS-PAGE Article Verification ---');
    const sdsRes = await makeRequest('/library/sds-page');

    test('6. /library/sds-page returns HTTP 200 with Laemmli buffer chemistry', () => {
      assert.strictEqual(sdsRes.statusCode, 200);
      assert.ok(sdsRes.body.includes('SDS-PAGE'));
      assert.ok(sdsRes.body.includes('ca-pub-2898509186877238'));
      assert.ok(sdsRes.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'));
      assert.ok(sdsRes.body.includes('https://biobuddy-2wq3.onrender.com/library/sds-page'));
      assert.ok(sdsRes.body.includes('<svg viewBox="0 0 900 560"'), 'Must contain SDS-PAGE gel cassette SVG');
      assert.ok(sdsRes.body.includes('1.4 grams of SDS per 1.0 gram of protein'), 'Must state exact SDS binding ratio');
      assert.ok(sdsRes.body.includes('isotachophoresis'), 'Must detail stacking gel isotachophoresis');
      assert.ok(sdsRes.body.includes('Laemmli, U. K.'), 'Must cite Ulrich Laemmli foundational 1970 paper');
      assert.ok(sdsRes.body.includes('R_f'), 'Must explain molecular weight estimation');
    });

    // 6. Verify CRISPR-Cas9 Article (/library/crispr-cas9)
    console.log('\n--- 6. CRISPR-Cas9 Article Verification ---');
    const crisprRes = await makeRequest('/library/crispr-cas9');

    test('7. /library/crispr-cas9 returns HTTP 200 with SpCas9 architecture', () => {
      assert.strictEqual(crisprRes.statusCode, 200);
      assert.ok(crisprRes.body.includes('CRISPR-Cas9'));
      assert.ok(crisprRes.body.includes('ca-pub-2898509186877238'));
      assert.ok(crisprRes.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'));
      assert.ok(crisprRes.body.includes('https://biobuddy-2wq3.onrender.com/library/crispr-cas9'));
      assert.ok(crisprRes.body.includes('<svg viewBox="0 0 800 500"'), 'Must contain CRISPR-Cas9 mechanism SVG');
      assert.ok(crisprRes.body.includes('HNH'), 'Must detail HNH catalytic domain');
      assert.ok(crisprRes.body.includes('RuvC'), 'Must detail RuvC catalytic domain');
      assert.ok(crisprRes.body.includes('5\'-NGG-3\''), 'Must detail PAM consensus');
      assert.ok(crisprRes.body.includes('NHEJ'), 'Must explain Non-Homologous End Joining');
      assert.ok(crisprRes.body.includes('HDR'), 'Must explain Homology-Directed Repair');
      assert.ok(crisprRes.body.includes('Casgevy'), 'Must detail FDA approved Casgevy medicine');
    });

    // 7. Verify NCBI BLAST Article (/library/ncbi-blast)
    console.log('\n--- 7. NCBI BLAST Article Verification ---');
    const blastRes = await makeRequest('/library/ncbi-blast');

    test('8. /library/ncbi-blast returns HTTP 200 with heuristic algorithm & E-values', () => {
      assert.strictEqual(blastRes.statusCode, 200);
      assert.ok(blastRes.body.includes('NCBI BLAST'));
      assert.ok(blastRes.body.includes('ca-pub-2898509186877238'));
      assert.ok(blastRes.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'));
      assert.ok(blastRes.body.includes('https://biobuddy-2wq3.onrender.com/library/ncbi-blast'));
      assert.ok(blastRes.body.includes('<svg viewBox="0 0 840 540"'), 'Must contain BLAST workflow SVG');
      assert.ok(blastRes.body.includes('Karlin-Altschul'), 'Must detail Karlin-Altschul statistics');
      assert.ok(blastRes.body.includes('E = K'), 'Must include E-value formula');
      assert.ok(blastRes.body.includes('BLOSUM62'), 'Must discuss substitution matrices');
      assert.ok(blastRes.body.includes('Altschul, S. F.'), 'Must cite Altschul et al. 1990');
    });

    // 8. Verify Western Blot Article (/library/western-blot)
    console.log('\n--- 8. Western Blot Article Verification ---');
    const wbRes = await makeRequest('/library/western-blot');
    test('9. /library/western-blot returns HTTP 200 with Towbin chemistry and sandwich vector SVG', () => {
      assert.strictEqual(wbRes.statusCode, 200);
      assert.ok(wbRes.body.includes('Western Blotting'));
      assert.ok(wbRes.body.includes('ca-pub-2898509186877238'));
      assert.ok(wbRes.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'));
      assert.ok(wbRes.body.includes('https://biobuddy-2wq3.onrender.com/library/western-blot'));
      assert.ok(wbRes.body.includes('<svg viewBox="0 0 760 340"'), 'Must contain transfer sandwich vector SVG');
      assert.ok(wbRes.body.includes('Towbin'), 'Must cite Towbin buffer formulation');
      assert.ok(wbRes.body.includes('PVDF'), 'Must compare PVDF vs Nitrocellulose');
      assert.ok(wbRes.body.includes('Chemiluminescence'), 'Must detail ECL detection');
    });

    // 9. Verify Restriction Digestion Article (/library/restriction-digestion)
    console.log('\n--- 9. Restriction Digestion Article Verification ---');
    const rdRes = await makeRequest('/library/restriction-digestion');
    test('10. /library/restriction-digestion returns HTTP 200 with unit calculations and star activity mitigation', () => {
      assert.strictEqual(rdRes.statusCode, 200);
      assert.ok(rdRes.body.includes('Restriction Enzyme Digestion'));
      assert.ok(rdRes.body.includes('ca-pub-2898509186877238'));
      assert.ok(rdRes.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'));
      assert.ok(rdRes.body.includes('https://biobuddy-2wq3.onrender.com/library/restriction-digestion'));
      assert.ok(rdRes.body.includes('Type II Restriction Enzymes'), 'Must detail Type II restriction mechanisms');
      assert.ok(rdRes.body.includes('Star Activity'), 'Must discuss star activity and glycerol limits');
      assert.ok(rdRes.body.includes('3:1') && rdRes.body.includes('molar ratio'), 'Must provide ligation molar ratio formulas');
    });

    // 10. Verify Enzyme Kinetics Article (/library/enzyme-kinetics)
    console.log('\n--- 10. Enzyme Kinetics Article Verification ---');
    const ekRes = await makeRequest('/library/enzyme-kinetics');
    test('11. /library/enzyme-kinetics returns HTTP 200 with Briggs-Haldane derivation and worked regression', () => {
      assert.strictEqual(ekRes.statusCode, 200);
      assert.ok(ekRes.body.includes('Lineweaver-Burk'));
      assert.ok(ekRes.body.includes('ca-pub-2898509186877238'));
      assert.ok(ekRes.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'));
      assert.ok(ekRes.body.includes('https://biobuddy-2wq3.onrender.com/library/enzyme-kinetics'));
      assert.ok(ekRes.body.includes('Briggs-Haldane'), 'Must explain pseudo-steady-state hypothesis');
      assert.ok(ekRes.body.includes('Competitive Inhibition'), 'Must contrast inhibition mechanisms');
      assert.ok(ekRes.body.includes('Complete Worked Problem'), 'Must provide complete regression derivation');
    });

    // 11. Verify Sanger Sequencing Article (/library/sanger-sequencing)
    console.log('\n--- 11. Sanger Sequencing Article Verification ---');
    const seqRes = await makeRequest('/library/sanger-sequencing');
    test('12. /library/sanger-sequencing returns HTTP 200 with Phred scoring and trace artifact deconvolution', () => {
      assert.strictEqual(seqRes.statusCode, 200);
      assert.ok(seqRes.body.includes('Sanger Sequencing'));
      assert.ok(seqRes.body.includes('ca-pub-2898509186877238'));
      assert.ok(seqRes.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'));
      assert.ok(seqRes.body.includes('https://biobuddy-2wq3.onrender.com/library/sanger-sequencing'));
      assert.ok(seqRes.body.includes('Phred Quality Scoring'), 'Must detail Phred quality score formula');
      assert.ok(seqRes.body.includes('Heterozygous Mutation'), 'Must explain diploid variant peaks');
    });

    // 12. Verify RT-qPCR Article (/library/rt-qpcr)
    console.log('\n--- 12. RT-qPCR Article Verification ---');
    const qpcrRes = await makeRequest('/library/rt-qpcr');
    test('13. /library/rt-qpcr returns HTTP 200 with 2^-ΔΔCt mathematical derivation and MIQE compliance', () => {
      assert.strictEqual(qpcrRes.statusCode, 200);
      assert.ok(qpcrRes.body.includes('RT-qPCR'));
      assert.ok(qpcrRes.body.includes('ca-pub-2898509186877238'));
      assert.ok(qpcrRes.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'));
      assert.ok(qpcrRes.body.includes('https://biobuddy-2wq3.onrender.com/library/rt-qpcr'));
      assert.ok(qpcrRes.body.includes('The International MIQE Guidelines'), 'Must detail MIQE reporting standards');
      assert.ok(qpcrRes.body.includes('Livak') && qpcrRes.body.includes('Schmittgen'), 'Must detail 2^-ΔΔCt worked problem');
    });

    // 13. Verify Sequence Alignment Article (/library/sequence-alignment)
    console.log('\n--- 13. Sequence Alignment Article Verification ---');
    const alignRes = await makeRequest('/library/sequence-alignment');
    test('14. /library/sequence-alignment returns HTTP 200 with Needleman-Wunsch & Smith-Waterman matrices', () => {
      assert.strictEqual(alignRes.statusCode, 200);
      assert.ok(alignRes.body.includes('Pairwise Sequence Alignment'));
      assert.ok(alignRes.body.includes('ca-pub-2898509186877238'));
      assert.ok(alignRes.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'));
      assert.ok(alignRes.body.includes('https://biobuddy-2wq3.onrender.com/library/sequence-alignment'));
      assert.ok(alignRes.body.includes('Needleman-Wunsch'), 'Must detail global alignment recurrence');
      assert.ok(alignRes.body.includes('Smith-Waterman'), 'Must detail local alignment recurrence');
      assert.ok(alignRes.body.includes('Optimal Global Alignment'), 'Must show worked traceback');
    });

    // 14. Cross-site Integration Checks
    console.log('\n--- 14. Cross-site Integration & Navigation Checks ---');
    const indexHtml = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    const resourcesHtml = fs.readFileSync(path.join(__dirname, '..', 'resources.html'), 'utf8');
    const aboutHtml = fs.readFileSync(path.join(__dirname, '..', 'about.html'), 'utf8');
    const swJs = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');

    test('15. Homepage, Resources, and About pages cross-link to Learning Library', () => {
      assert.ok(indexHtml.includes('/library'), 'index.html must cross-link to /library');
      assert.ok(resourcesHtml.includes('/library'), 'resources.html must cross-link to /library');
      assert.ok(aboutHtml.includes('/library'), 'about.html must cross-link to /library');
      assert.ok(swJs.includes('/library'), 'sw.js must cache /library');
      assert.ok(swJs.includes('biobuddy-cache-v18'), 'sw.js must preserve cache version biobuddy-cache-v18');
    });

    console.log('\n======================================================');
    console.log(`🎉 ALL ${passed} LEARNING LIBRARY TESTS PASSED (0 FAILED)`);
    console.log('======================================================\n');
  } finally {
    server.close();
  }
}

runTests().catch(err => {
  console.error('\n❌ Unhandled error in Learning Library test suite:', err);
  process.exit(1);
});
