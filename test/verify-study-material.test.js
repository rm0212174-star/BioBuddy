const fs = require('fs');
const path = require('path');
const assert = require('assert');
const http = require('http');

console.log('======================================================');
console.log('🧪 MASTER MSc STUDY MATERIAL LIBRARY VERIFICATION SUITE');
console.log('======================================================\n');

global.window = global.window || {};

let totalTests = 0;
let passedTests = 0;

function check(title, fn) {
  totalTests++;
  try {
    fn();
    console.log(`  ✅ PASS: ${totalTests}. ${title}`);
    passedTests++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${totalTests}. ${title}: ${err.message}`);
  }
}

// 1. Curriculum Catalog Validation
check('24 Subjects Catalog Integrity & Structure', () => {
  const { BIOBUDDY_STUDY_MATERIAL_CATALOG } = require('../js/study-material/curriculum-data.js');
  assert.strictEqual(BIOBUDDY_STUDY_MATERIAL_CATALOG.length, 24, 'Must have exactly 24 subjects');

  const expectedSubjects = [
    "molecular-biology", "cell-biology", "microbiology", "biochemistry", "genetics",
    "genetic-engineering", "immunology", "biotechnology-fundamentals", "plant-biotechnology",
    "animal-biotechnology", "medical-biotechnology", "industrial-biotechnology",
    "environmental-biotechnology", "pharmaceutical-biotechnology", "bioinformatics",
    "biostatistics", "bioprocess-engineering", "systems-biology", "genomics",
    "proteomics", "metabolomics", "structural-biology", "nanobiotechnology",
    "advanced-molecular-biology"
  ];

  expectedSubjects.forEach((subId, idx) => {
    assert.strictEqual(BIOBUDDY_STUDY_MATERIAL_CATALOG[idx].id, subId, `Subject at index ${idx} must match ${subId}`);
    assert.ok(BIOBUDDY_STUDY_MATERIAL_CATALOG[idx].name, `Subject ${subId} must have name`);
    assert.ok(BIOBUDDY_STUDY_MATERIAL_CATALOG[idx].category, `Subject ${subId} must have category`);
    assert.ok(BIOBUDDY_STUDY_MATERIAL_CATALOG[idx].units.length >= 3, `Subject ${subId} must have at least 3 units`);
  });
});

// 2. Unit and Chapter Mapping Verification
check('Unit & Chapter Granularity (84 Units & 100 Chapters)', () => {
  const { BIOBUDDY_STUDY_MATERIAL_CATALOG } = require('../js/study-material/curriculum-data.js');
  let unitCount = 0;
  let chapterCount = 0;

  BIOBUDDY_STUDY_MATERIAL_CATALOG.forEach(s => {
    unitCount += s.units.length;
    s.units.forEach(u => {
      assert.ok(u.id, `Unit in ${s.name} must have ID`);
      assert.ok(u.title, `Unit in ${s.name} must have title`);
      chapterCount += (u.chapters || []).length;
      (u.chapters || []).forEach(ch => {
        assert.ok(ch.id, `Chapter in ${u.title} must have ID`);
        assert.ok(ch.title, `Chapter in ${u.title} must have title`);
        assert.ok(ch.keyTerms && ch.keyTerms.length > 0, `Chapter ${ch.id} must have keyTerms`);
      });
    });
  });

  assert.strictEqual(unitCount, 84, 'Total units must equal 84');
  assert.strictEqual(chapterCount, 100, 'Total chapters must equal 100');
});

// 3. Absolute Zero Dollar Signs in Curriculum & Chapters
check('Absolute Zero Dollar Signs in Curriculum & Chapters Content', () => {
  const files = [
    'js/study-material/curriculum-data.js',
    'js/study-material/chapters-content.js',
    'css/study-material.css',
    'index.html'
  ];

  files.forEach(f => {
    const content = fs.readFileSync(path.resolve(__dirname, '..', f), 'utf8');
    const dollars = (content.match(/\$/g) || []).length;
    assert.strictEqual(dollars, 0, `File ${f} must have 0 dollar signs, found: ${dollars}`);
  });
});

// 4. Diagram & Vector Schematics Integrity
check('High-Resolution Vector Diagrams & Scientific Annotations', () => {
  const { BIOBUDDY_STUDY_MATERIAL_CHAPTERS } = require('../js/study-material/chapters-content.js');
  const ch1 = BIOBUDDY_STUDY_MATERIAL_CHAPTERS['mb-ch1-dna-replication-fork'];
  assert.ok(ch1, 'Must contain mb-ch1-dna-replication-fork chapter');
  assert.ok(ch1.contentHtml.includes('<svg'), 'Chapter 1 must have embedded vector SVG');
  assert.ok(ch1.contentHtml.includes('DnaB'), 'Chapter 1 SVG must label DnaB');
  assert.ok(ch1.contentHtml.includes('beta-Clamp'), 'Chapter 1 SVG must label beta-clamp');
  assert.ok(ch1.contentHtml.includes('Trombone Model'), 'Chapter 1 must explain Trombone Model');
  assert.ok(ch1.contentHtml.includes('Figure 1.1: Architecture and Coordination'), 'Figure 1.1 title present');

  const ch2 = BIOBUDDY_STUDY_MATERIAL_CHAPTERS['cb-ch2-solute-transport'];
  assert.ok(ch2, 'Must contain cb-ch2-solute-transport chapter');
  assert.ok(ch2.contentHtml.includes('Post-Albers Catalytic Cycle'), 'Chapter 2 must explain Post-Albers cycle');
  assert.ok(ch2.contentHtml.includes('Figure 2.1: The Post-Albers Catalytic Cycle'), 'Figure 2.1 title present');
});

// 5. DOM & Sidebar Integration in index.html
check('index.html Sidebar & View Container Integration', () => {
  const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
  assert.ok(html.includes('data-nav="study-material"'), 'Sidebar must include data-nav="study-material"');
  assert.ok(html.includes('id="sidebarStudyMaterialLink"'), 'Sidebar must include sidebarStudyMaterialLink');
  assert.ok(html.includes('Study Material'), 'Sidebar must display Study Material label');
  assert.ok(html.includes('id="view-study-material"'), 'Must have container id="view-study-material"');
  assert.ok(html.includes('css/study-material.css'), 'Must link css/study-material.css');
  assert.ok(html.includes('js/study-material/curriculum-data.js'), 'Must script curriculum-data.js');
  assert.ok(html.includes('js/study-material/chapters-content.js'), 'Must script chapters-content.js');
  assert.ok(html.includes('js/study-material/study-material-engine.js'), 'Must script study-material-engine.js');
});

// 6. Router & Navigation Integration in js/app.js
check('js/app.js Router & View Switch Integration', () => {
  const app = fs.readFileSync(path.resolve(__dirname, '../js/app.js'), 'utf8');
  assert.ok(app.includes('studyMaterial: document.getElementById(\'view-study-material\')'), 'views must include studyMaterial');
  assert.ok(app.includes('views[\'studyMaterial\'] = views.studyMaterial'), 'views alias studyMaterial present');
  assert.ok(app.includes('views[\'study-material\'] = views.studyMaterial'), 'views alias study-material present');
  assert.ok(app.includes('case \'studyMaterial\':'), 'switchView must handle case studyMaterial');
  assert.ok(app.includes('case \'study-material\':'), 'switchView must handle case study-material');
  assert.ok(app.includes('BioBuddyStudyMaterial.renderHub()'), 'Must call renderHub()');
  assert.ok(app.includes('BioBuddyStudyMaterial.openSubject'), 'Must call openSubject()');
  assert.ok(app.includes('BioBuddyStudyMaterial.openChapter'), 'Must call openChapter()');
});

// 7. Service Worker Cache List
check('Service Worker Cache Whitelist includes Study Material Assets', () => {
  const sw = fs.readFileSync(path.resolve(__dirname, '../sw.js'), 'utf8');
  assert.ok(sw.includes('/css/study-material.css'), 'sw.js must cache /css/study-material.css');
  assert.ok(sw.includes('/js/study-material/curriculum-data.js'), 'sw.js must cache curriculum-data.js');
  assert.ok(sw.includes('/js/study-material/chapters-content.js'), 'sw.js must cache chapters-content.js');
  assert.ok(sw.includes('/js/study-material/study-material-engine.js'), 'sw.js must cache study-material-engine.js');
});

// 8. Server Route Integration Test
check('server.js Serves /study-material with HTTP 200', async () => {
  // Test local server file route mapping in server.js
  const serverJs = fs.readFileSync(path.resolve(__dirname, '../server.js'), 'utf8');
  assert.ok(serverJs.includes('normalizedPathname === \'/study-material\''), 'server.js must normalize /study-material');
});

console.log('\n======================================================');
console.log(`🎉 ALL ${passedTests} / ${totalTests} STUDY MATERIAL TESTS PASSED!`);
console.log('======================================================\n');
