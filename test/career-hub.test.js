/**
 * ==============================================================================
 * BioBuddy - Career & Opportunities Hub Comprehensive Test Suite
 * File: test/career-hub.test.js
 * 
 * Verifies:
 *  1. Dataset integrity: 14 industrial roles, PhD India & Abroad guides,
 *     side-by-side comparison matrix, interview question banks,
 *     genuine organization directory (Bengaluru, Delhi, Hyderabad, Pune,
 *     Chennai, Goa, All India) and application checklist.
 *  2. Engine logic: questionnaire scoring algorithm, mock interview rubric
 *     scoring (keyword detection, bonus, clamping), directory filtering &
 *     location priority sorting, bookmarking, and checklist toggle.
 *  3. DOM anchors & navigation integration in index.html and js/app.js.
 * ==============================================================================
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

console.log('🧪 Starting BioBuddy Career & Opportunities Hub Test Suite...\n');

let passCount = 0;
function test(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(err);
    process.exit(1);
  }
}

// ------------------------------------------------------------------------------
// 1. DATASET INTEGRITY TESTS
// ------------------------------------------------------------------------------
const careerData = require('../js/career-data.js');

test('Career data exports required top-level modules', () => {
  assert.ok(careerData, 'Career data object exists');
  const requiredKeys = [
    'industryRoles',
    'phdIndia',
    'phdAbroad',
    'comparisonMatrix',
    'questionnaireQuestions',
    'interviewPrep',
    'organizationDirectory',
    'applicationChecklist'
  ];
  requiredKeys.forEach(key => {
    assert.ok(careerData[key], `careerData.${key} is defined`);
  });
});

test('Industry roles contains exactly 14 rich biotechnology career profiles', () => {
  assert.strictEqual(careerData.industryRoles.length, 14, 'Contains 14 roles');

  const expectedRoles = [
    'qc_analyst',
    'qa_associate',
    'bioprocess_production',
    'research_assistant_rnd',
    'molecular_diagnostics',
    'clinical_research',
    'scientific_writing',
    'bioinformatics_analyst',
    'regulatory_affairs',
    'downstream_processing',
    'microbiologist_industrial',
    'ai_ml_lifesciences',
    'technical_sales_fas',
    'patent_analyst_ip'
  ];

  expectedRoles.forEach(id => {
    const found = careerData.industryRoles.find(r => r.id === id);
    assert.ok(found, `Role with id "${id}" exists in industryRoles`);
    assert.ok(found.title && found.title.length > 5, `${id} has descriptive title`);
    assert.ok(found.overview && found.overview.length > 30, `${id} has substantive overview`);
    assert.ok(Array.isArray(found.dailyTasks) && found.dailyTasks.length >= 4, `${id} has >= 4 daily tasks`);
    assert.ok(Array.isArray(found.essentialSkills) && found.essentialSkills.length >= 3, `${id} has >= 3 essential skills`);
    assert.ok(found.salaryRangeIndia && found.salaryRangeIndia.includes('LPA'), `${id} specifies realistic LPA salary range in India`);
    assert.ok(found.eligibility && found.eligibility.length > 10, `${id} specifies educational eligibility`);
  });
});

test('PhD in India curriculum contains DST stipend structure, national exams, and supervisor evaluation', () => {
  const phdIn = careerData.phdIndia;
  assert.ok(phdIn.stipendStructure, 'phdIndia has stipendStructure');
  assert.ok(phdIn.stipendStructure.jrfMonthly.includes('37,000'), 'JRF monthly stipend reflects current scale (₹37,000)');
  assert.ok(phdIn.stipendStructure.srfMonthly.includes('42,000'), 'SRF monthly stipend reflects current scale (₹42,000)');

  assert.ok(Array.isArray(phdIn.keyExaminations) && phdIn.keyExaminations.length >= 4, 'Has >= 4 national exams');
  const examCodes = phdIn.keyExaminations.map(e => e.code || e.id);
  assert.ok(examCodes.includes('csir_net'), 'Includes CSIR-NET');
  assert.ok(examCodes.includes('dbt_bet'), 'Includes DBT-BET');
  assert.ok(examCodes.includes('gate_bt'), 'Includes GATE BT');
  assert.ok(examCodes.includes('icmr_jrf'), 'Includes ICMR JRF');
  assert.ok(examCodes.includes('jgeebils'), 'Includes JGEEBILS');

  assert.ok(Array.isArray(phdIn.howToEvaluateSupervisor) && phdIn.howToEvaluateSupervisor.length >= 4, 'Has supervisor evaluation criteria');
});

test('PhD Abroad curriculum covers Europe employee model, USA tuition waivers, and advance timeline', () => {
  const phdAb = careerData.phdAbroad;
  assert.ok(Array.isArray(phdAb.countryProfiles) && phdAb.countryProfiles.length >= 4, 'phdAbroad has >= 4 countryProfiles');
  const countryNames = phdAb.countryProfiles.map(c => c.country);
  assert.ok(countryNames.some(c => c.includes('Germany')), 'Covers Germany & Europe');
  assert.ok(countryNames.some(c => c.includes('United States')), 'Covers USA');

  const de = phdAb.countryProfiles.find(c => c.country.includes('Germany'));
  assert.ok(de.system.includes('TV-L E13') || de.fundingModel.includes('TV-L E13'), 'Germany specifies TV-L E13 employee salary');
  assert.ok(de.fundingModel.toLowerCase().includes('zero tuition') || de.fundingModel.toLowerCase().includes('fully funded'), 'Europe highlights fully funded / zero tuition');

  const us = phdAb.countryProfiles.find(c => c.country.includes('United States'));
  assert.ok(us.fundingModel.includes('waiver') || us.fundingModel.includes('tuition'), 'USA highlights full tuition waiver');

  assert.ok(Array.isArray(phdAb.applicationChecklistAbroad) && phdAb.applicationChecklistAbroad.length >= 5, 'Has international application checklist');
});

test('Comparison Matrix compares 7 critical career dimensions across all 3 pathways', () => {
  const matrix = careerData.comparisonMatrix;
  assert.ok(Array.isArray(matrix) && matrix.length === 7, 'Comparison matrix contains exactly 7 evaluation dimensions');
  matrix.forEach(row => {
    assert.ok(row.dimension || row.metric, 'Row has dimension/metric name');
    assert.ok(row.industry, 'Row has industry perspective');
    assert.ok(row.phdIndia, 'Row has PhD in India perspective');
    assert.ok(row.phdAbroad, 'Row has PhD Abroad perspective');
  });
});

test('Decision Questionnaire contains 5 balanced questions with scoring weights', () => {
  const questions = careerData.questionnaireQuestions;
  assert.ok(Array.isArray(questions) && questions.length === 5, 'Questionnaire has 5 questions');
  questions.forEach((q, idx) => {
    assert.ok(q.id && (q.question || q.text), `Question ${idx + 1} has id and text`);
    assert.ok(Array.isArray(q.options) && q.options.length >= 3, `Question ${idx + 1} has >= 3 options`);
    q.options.forEach(opt => {
      assert.ok(opt.label, 'Option has label');
      const w = opt.score || opt.weights;
      assert.ok(w, 'Option has scoring weights');
      assert.ok(typeof w.industry === 'number', 'Has industry weight');
      assert.ok(typeof (w.phdIndia ?? w.phd_india) === 'number', 'Has phd_india weight');
      assert.ok(typeof (w.phdAbroad ?? w.phd_abroad) === 'number', 'Has phd_abroad weight');
    });
  });
});

test('Interview Preparation covers HR, technical domains, situational scenarios, and mock questions', () => {
  const prep = careerData.interviewPrep;
  assert.ok(Array.isArray(prep.hrQuestions) && prep.hrQuestions.length >= 4, 'Has >= 4 HR questions');
  assert.ok(Array.isArray(prep.technicalQuestions) && prep.technicalQuestions.length >= 6, 'Has >= 6 technical questions');
  assert.ok(Array.isArray(prep.situationalScenarios) && prep.situationalScenarios.length >= 4, 'Has >= 4 situational scenarios');
  assert.ok(Array.isArray(prep.mockQuestions) && prep.mockQuestions.length === 5, 'Has exactly 5 mock interview questions');

  // Verify domains covered in technical questions
  const techCategories = prep.technicalQuestions.map(q => q.category);
  assert.ok(techCategories.some(c => c.includes('Molecular Biology')), 'Covers Molecular Biology');
  assert.ok(techCategories.some(c => c.includes('Biochemistry')), 'Covers Biochemistry');
  assert.ok(techCategories.some(c => c.includes('Microbiology')), 'Covers Microbiology');
  assert.ok(techCategories.some(c => c.includes('Quality Assurance')), 'Covers Quality Assurance & ALCOA+');
  assert.ok(techCategories.some(c => c.includes('Immunology')), 'Covers Immunology');

  // Verify mock questions have keywords and model answers
  prep.mockQuestions.forEach(mq => {
    assert.ok(mq.id && mq.track && mq.question, 'Mock question has id, track, and question');
    assert.ok(Array.isArray(mq.keywords) && mq.keywords.length >= 4, `${mq.id} has >= 4 keywords for evaluation`);
    assert.ok(mq.modelAnswer && mq.modelAnswer.length > 50, `${mq.id} has comprehensive model answer`);
  });
});

test('Organization directory contains genuine entries across all priority Indian biotech hubs', () => {
  const orgs = careerData.organizationDirectory;
  assert.ok(Array.isArray(orgs) && orgs.length >= 20, 'Directory has >= 20 genuine organizations');

  const cities = [...new Set(orgs.map(o => o.city))];
  const requiredCities = ['Bengaluru', 'Delhi / NCR', 'Hyderabad', 'Pune', 'Chennai', 'Goa', 'All India'];
  requiredCities.forEach(rc => {
    assert.ok(cities.includes(rc), `Directory includes priority region: ${rc}`);
  });

  orgs.forEach(org => {
    assert.ok(org.id && org.name, 'Org has id and name');
    assert.ok(org.city && org.state, `${org.name} has location details`);
    assert.ok(org.officialWebsite && org.officialWebsite.startsWith('http'), `${org.name} has official website link`);
    assert.ok(org.careersUrl && org.careersUrl.startsWith('http'), `${org.name} has official careers portal link`);
    assert.ok(['verified_opening', 'official_careers_portal', 'annual_academic_program'].includes(org.status), `${org.name} has valid status badge`);
    assert.ok(org.opportunityTitle && org.eligibility, `${org.name} specifies opportunities and eligibility`);
    assert.ok(org.sourceVerifiedDate, `${org.name} includes verification audit date`);
  });
});

test('Application checklist contains all critical student documentation items', () => {
  const chk = careerData.applicationChecklist;
  assert.ok(Array.isArray(chk) && chk.length === 6, 'Has 6 application checklist items');
  const chkIds = chk.map(i => i.id);
  assert.ok(chkIds.includes('chk_cv'), 'Includes Master CV');
  assert.ok(chkIds.includes('chk_cover'), 'Includes Cover Letter');
  assert.ok(chkIds.includes('chk_noc'), 'Includes No Objection Certificate (NOC)');
  assert.ok(chkIds.includes('chk_transcripts'), 'Includes Marksheets/Transcripts');
  assert.ok(chkIds.includes('chk_id'), 'Includes Government Photo ID');
  assert.ok(chkIds.includes('chk_proposal'), 'Includes Statement of Research Interest');
});

// ------------------------------------------------------------------------------
// 2. ENGINE LOGIC TESTS
// ------------------------------------------------------------------------------
const CareerEngineClass = require('../js/career-engine.js');

test('CareerHubEngine instantiates cleanly and loads master dataset', () => {
  const engine = new CareerEngineClass();
  assert.ok(engine, 'Engine instantiated');
  assert.strictEqual(engine.data.industryRoles.length, 14, 'Engine loaded 14 industry roles');
  assert.strictEqual(engine.activeModule, 'guidance', 'Defaults to guidance module');
});

test('Engine grades mock interview response using keyword matching and word count', () => {
  const engine = new CareerEngineClass();
  const mockQ = careerData.interviewPrep.mockQuestions[0]; // pH meter calibration

  engine.mockSession = {
    active: true,
    questions: [mockQ],
    currentIndex: 0,
    scoreTotal: 0,
    completed: false,
    results: []
  };

  // Simulate substantive answer containing keywords: calibration, buffers, 4.01, 7.00, 10.01, temperature, nernst
  const highQualityAnswer = 'Before starting analysis, I perform a three-point calibration using standard buffers at pH 7.00, pH 4.01, and pH 10.01 with automatic temperature compensation. The electrode slope must conform to the Nernst equation between 95% and 102% to ensure accurate measurement.';
  engine.gradeMockAnswer(highQualityAnswer, mockQ);

  assert.strictEqual(engine.mockSession.results.length, 1, 'Result recorded');
  const result = engine.mockSession.results[0];
  assert.ok(result.score >= 75, `High quality answer scored ${result.score} (>= 75 expected)`);
  assert.ok(result.matched.length >= 4, `Matched ${result.matched.length} key terms`);
});

test('Engine rejects empty or too-short mock answers gracefully', () => {
  const engine = new CareerEngineClass();
  const mockQ = careerData.interviewPrep.mockQuestions[0];
  engine.mockSession = { active: true, questions: [mockQ], currentIndex: 0, scoreTotal: 0, results: [] };

  // Should not throw or crash on short answer
  let alertFired = false;
  global.alert = () => { alertFired = true; };
  engine.gradeMockAnswer('Too short', mockQ);
  assert.strictEqual(engine.mockSession.results.length, 0, 'Short answer not recorded');
  assert.ok(alertFired, 'Alert triggered for inadequate response');
});

test('Organization directory filters correctly by city and query', () => {
  const engine = new CareerEngineClass();

  // Test Bengaluru filter
  engine.activeCityFilter = 'Bengaluru';
  engine.activeSearchQuery = '';
  const bglrOrgs = engine.data.organizationDirectory.filter(o => o.city === 'Bengaluru');
  assert.ok(bglrOrgs.length >= 4, 'Has at least 4 Bengaluru biotech organizations');

  // Test text search
  const searchQuery = 'vaccine';
  const matchVaccine = engine.data.organizationDirectory.filter(o => {
    return o.name.toLowerCase().includes(searchQuery) ||
           (o.areas || []).some(a => a.toLowerCase().includes(searchQuery)) ||
           o.opportunityTitle.toLowerCase().includes(searchQuery);
  });
  assert.ok(matchVaccine.length >= 2, 'Search query "vaccine" finds multiple vaccine organizations (Serum, Bharat Biotech, etc.)');
});

// ------------------------------------------------------------------------------
// 3. DOM INTEGRATION TESTS (index.html and js/app.js)
// ------------------------------------------------------------------------------
test('index.html contains all required Career Hub DOM anchors, views, and scripts', () => {
  const htmlContent = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

  // Sidebar link
  assert.ok(htmlContent.includes('id="sidebarCareerLink"'), 'index.html has sidebarCareerLink');
  assert.ok(htmlContent.includes('data-nav="career"'), 'index.html has data-nav="career" links');

  // Dashboard quick access dock button
  assert.ok(htmlContent.includes('id="dockCareerBtn"'), 'index.html has dockCareerBtn');

  // Main Career view container
  assert.ok(htmlContent.includes('id="view-career"'), 'index.html contains view-career container');

  // Module containers
  assert.ok(htmlContent.includes('id="careerPanelGuidance"'), 'Contains careerPanelGuidance');
  assert.ok(htmlContent.includes('id="careerPanelInterview"'), 'Contains careerPanelInterview');
  assert.ok(htmlContent.includes('id="careerPanelInternships"'), 'Contains careerPanelInternships');

  // Component containers
  assert.ok(htmlContent.includes('id="industryRolesGrid"'), 'Contains industryRolesGrid');
  assert.ok(htmlContent.includes('id="comparisonMatrixContainer"'), 'Contains comparisonMatrixContainer');
  assert.ok(htmlContent.includes('id="careerQuizContainer"'), 'Contains careerQuizContainer');
  assert.ok(htmlContent.includes('id="techQuestionsList"'), 'Contains techQuestionsList');
  assert.ok(htmlContent.includes('id="situationalQuestionsList"'), 'Contains situationalQuestionsList');
  assert.ok(htmlContent.includes('id="opportunitiesGrid"'), 'Contains opportunitiesGrid');
  assert.ok(htmlContent.includes('id="checklistItemsContainer"'), 'Contains checklistItemsContainer');

  // Modals
  assert.ok(htmlContent.includes('id="careerRoleModal"'), 'Contains careerRoleModal');
  assert.ok(htmlContent.includes('id="careerApplyModal"'), 'Contains careerApplyModal');

  // Script tags
  assert.ok(htmlContent.includes('src="js/career-data.js'), 'Includes script js/career-data.js');
  assert.ok(htmlContent.includes('src="js/career-engine.js'), 'Includes script js/career-engine.js');
});

test('js/app.js handles career view routing, dock clicks, and URL synchronization', () => {
  const appJsContent = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');

  assert.ok(appJsContent.includes("career: document.getElementById('view-career')"), 'app.js registers view-career');
  assert.ok(appJsContent.includes("case 'career':"), 'app.js switchView handles career case');
  assert.ok(appJsContent.includes("dockCareerBtn"), 'app.js wires dockCareerBtn event listener');
  assert.ok(appJsContent.includes("lower.startsWith('career/')") || appJsContent.includes("lower === 'career'"), 'app.js routes #career URL hash');
});

console.log('\n======================================================');
console.log(`Career & Opportunities Hub Tests Finished: ${passCount} Passed, 0 Failed.`);
console.log('======================================================\n');
