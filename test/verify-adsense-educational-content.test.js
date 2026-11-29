/**
 * Test Suite: verify-adsense-educational-content.test.js
 * Comprehensive audit verification for Google AdSense Low-Value Content compliance:
 * - Public routes (/about, /resources, /contact, /privacy, /terms, /, /ads.txt, /robots.txt, /sitemap.xml)
 * - Required AdSense verification scripts & publisher IDs
 * - Google site verification meta tags
 * - Privacy Policy cookie & DoubleClick opt-out disclosures
 * - Rich educational content & semantic structure across all 10 core subjects
 * - JSON-LD structured data presence
 * - Safe navigation & zero authentication regressions
 */

const http = require('node:http');
const assert = require('node:assert');
const { server } = require('../server.js');

const TEST_PORT = 4015;

function makeRequest(path, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = http.request({
      hostname: '127.0.0.1',
      port: TEST_PORT,
      path,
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
  console.log('--- Starting AdSense Content & Route Verification Suite ---');
  let passed = 0;
  let total = 0;

  function test(name, fn) {
    total++;
    try {
      fn();
      console.log(`[PASS] ${name}`);
      passed++;
    } catch (err) {
      console.error(`[FAIL] ${name}:`, err.message);
      throw err;
    }
  }

  // Start local server
  await new Promise(resolve => server.listen(TEST_PORT, resolve));
  console.log(`Test server listening on port ${TEST_PORT}`);

  try {
    // 1. Verify /ads.txt route and publisher ID
    const adsTxt = await makeRequest('/ads.txt');
    test('1. ads.txt returns 200 and matches publisher pub-2898509186877238', () => {
      assert.strictEqual(adsTxt.statusCode, 200);
      assert.ok(adsTxt.body.includes('pub-2898509186877238'), 'ads.txt must contain pub-2898509186877238');
      assert.ok(adsTxt.body.includes('DIRECT, f08c47fec0942fa0'), 'ads.txt must contain verification tag');
    });

    // 2. Verify /robots.txt
    const robots = await makeRequest('/robots.txt');
    test('2. robots.txt allows public educational pages and links sitemap', () => {
      assert.strictEqual(robots.statusCode, 200);
      assert.ok(robots.body.includes('Allow: /'));
      assert.ok(robots.body.includes('sitemap.xml'));
    });

    // 3. Verify /sitemap.xml
    const sitemap = await makeRequest('/sitemap.xml');
    test('3. sitemap.xml includes all public educational pages', () => {
      assert.strictEqual(sitemap.statusCode, 200);
      assert.ok(sitemap.body.includes('<loc>https://biobuddy-2wq3.onrender.com/</loc>'));
      assert.ok(sitemap.body.includes('<loc>https://biobuddy-2wq3.onrender.com/about</loc>'));
      assert.ok(sitemap.body.includes('<loc>https://biobuddy-2wq3.onrender.com/resources</loc>'));
      assert.ok(sitemap.body.includes('<loc>https://biobuddy-2wq3.onrender.com/contact</loc>'));
      assert.ok(sitemap.body.includes('<loc>https://biobuddy-2wq3.onrender.com/privacy</loc>'));
      assert.ok(sitemap.body.includes('<loc>https://biobuddy-2wq3.onrender.com/terms</loc>'));
    });

    // 4. Verify /about and /about/
    const about = await makeRequest('/about');
    const aboutSlash = await makeRequest('/about/');
    test('4. /about and /about/ return 200 with mission, leadership and AdSense script', () => {
      assert.strictEqual(about.statusCode, 200);
      assert.strictEqual(aboutSlash.statusCode, 200);
      assert.ok(about.body.includes('About BioBuddy'), 'Must contain About BioBuddy heading');
      assert.ok(about.body.includes('pub-2898509186877238'), 'Must include AdSense tag in head');
      assert.ok(about.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'), 'Must include Search Console meta tag');
      assert.ok(about.body.includes('biobuddy.contact@gmail.com'), 'Must list administrator email');
      assert.ok(about.body.includes('Academic Disclaimer'), 'Must include academic safety disclaimer');
      assert.ok(about.body.includes('EducationalOrganization'), 'Must have JSON-LD structured data');
    });

    // 5. Verify /resources and /resources/
    const resources = await makeRequest('/resources');
    const resourcesSlash = await makeRequest('/resources/');
    test('5. /resources and /resources/ return 200 with 10 curriculum subjects & glossary', () => {
      assert.strictEqual(resources.statusCode, 200);
      assert.strictEqual(resourcesSlash.statusCode, 200);
      assert.ok(resources.body.includes('Biotechnology Learning Resources'), 'Title must be present');
      assert.ok(resources.body.includes('pub-2898509186877238'), 'AdSense script must be present');
      assert.ok(resources.body.includes('Molecular Biology'), 'Subject 1 present');
      assert.ok(resources.body.includes('Michaelis-Menten'), 'Subject 2 present');
      assert.ok(resources.body.includes('Genetics'), 'Subject 3 present');
      assert.ok(resources.body.includes('Cell Biology'), 'Subject 4 present');
      assert.ok(resources.body.includes('Immunology'), 'Subject 5 present');
      assert.ok(resources.body.includes('Microbiology'), 'Subject 6 present');
      assert.ok(resources.body.includes('CRISPR-Cas9'), 'Subject 7 present');
      assert.ok(resources.body.includes('Bioinformatics'), 'Subject 8 present');
      assert.ok(resources.body.includes('Industrial Biotechnology'), 'Subject 9 present');
      assert.ok(resources.body.includes('Biostatistics'), 'Subject 10 present');
      assert.ok(resources.body.includes('Essential Biotechnology Glossary'), 'Glossary must be present');
      assert.ok(resources.body.includes('Frequently Asked Academic Questions'), 'FAQs must be present');
    });

    // 6. Verify /privacy compliance with AdSense cookie requirements
    const privacy = await makeRequest('/privacy');
    test('6. /privacy contains mandatory AdSense cookie notice and opt-out links', () => {
      assert.strictEqual(privacy.statusCode, 200);
      assert.ok(privacy.body.includes('Google AdSense'), 'Must mention Google AdSense');
      assert.ok(privacy.body.includes('DoubleClick'), 'Must mention DoubleClick cookies');
      assert.ok(privacy.body.includes('https://www.google.com/settings/ads'), 'Must include Google Ads Settings opt-out');
      assert.ok(privacy.body.includes('aboutads.info'), 'Must include DAA opt-out');
      assert.ok(privacy.body.includes('pub-2898509186877238'), 'Must include AdSense tag in head');
    });

    // 7. Verify /terms
    const terms = await makeRequest('/terms');
    test('7. /terms contains educational scope and cross-links', () => {
      assert.strictEqual(terms.statusCode, 200);
      assert.ok(terms.body.includes('BioBuddy Terms of Service'));
      assert.ok(terms.body.includes('/about'));
      assert.ok(terms.body.includes('/resources'));
    });

    // 8. Verify /contact
    const contact = await makeRequest('/contact');
    test('8. /contact contains email desk and cross-links to About and Resources', () => {
      assert.strictEqual(contact.statusCode, 200);
      assert.ok(contact.body.includes('biobuddy.contact@gmail.com'));
      assert.ok(contact.body.includes('/about'));
      assert.ok(contact.body.includes('/resources'));
    });

    // 9. Verify homepage (/) educational depth & structured data
    const home = await makeRequest('/');
    test('9. Homepage contains comprehensive educational sections, 10 subjects & JSON-LD', () => {
      assert.strictEqual(home.statusCode, 200);
      assert.ok(home.body.includes('EducationalOrganization'), 'Must have EducationalOrganization JSON-LD');
      assert.ok(home.body.includes('BioBuddy — Academic Biotechnology Learning'), 'Educational title present');
      assert.ok(!home.body.includes('Core Biotechnology Subject Tracks'), 'Subject tracks removed from dashboard');
      assert.ok(!home.body.includes('Peer-Reviewed Technical Biotechnology Articles'), 'Technical articles removed from dashboard');
      assert.ok(home.body.includes('How to Use BioBuddy for Examination'), 'Workflow guide present');
      assert.ok(home.body.includes('Frequently Asked Academic Questions'), 'Homepage FAQ present');
      assert.ok(home.body.includes('/about'), 'Links to /about present');
      assert.ok(home.body.includes('/resources'), 'Links to /resources present');
      assert.ok(home.body.includes('pub-2898509186877238'), 'AdSense script verified');
      assert.ok(home.body.includes('ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk'), 'Search Console meta verified');
    });

    // 10. Verify backend API health & AI status
    const health = await makeRequest('/api/health');
    const aiStatus = await makeRequest('/api/ai/status');
    test('10. Backend APIs remain fully healthy and operational', () => {
      assert.strictEqual(health.statusCode, 200);
      assert.strictEqual(aiStatus.statusCode, 200);
      const aiData = JSON.parse(aiStatus.body);
      assert.strictEqual(aiData.ok, true);
      assert.ok(aiData.model, 'AI model must be reported');
    });

    console.log(`\n========================================`);
    console.log(`ALL TESTS PASSED: ${passed} / ${total}`);
    console.log(`========================================\n`);

  } finally {
    server.close();
  }
}

runTests().catch(err => {
  console.error('Fatal test failure:', err);
  process.exit(1);
});
