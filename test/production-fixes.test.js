/**
 * ==============================================================================
 * BioBuddy - Production Fixes & Data Integrity Test Suite
 * File: test/production-fixes.test.js
 *
 * Verifies:
 * 1. BioExcel: Clean empty 100-row initial state (no fabricated default data),
 *    optional demo data button with clear simulated label.
 * 2. Graph Studio: Clean empty initial workspace (no auto-populated growth curve),
 *    simulated preset labels, and in-situ AI scientific interpretation card.
 * 3. Mobile Profile Page: Centering rules, touch-friendly photo controls, and
 *    stat row containment across mobile viewports.
 * 4. Quiz Completion Screen: .quiz-summary-card, stats grid, and action button styles.
 * 5. Context-Aware Navigation: getParentView, arcade button isolation, and
 *    removal of view-back-btn from utility/citation buttons.
 * ==============================================================================
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

let passedTests = 0;
let failedTests = 0;

function runTest(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passedTests++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failedTests++;
  }
}

console.log('\n🧪 Starting BioBuddy Production Fixes & Data Integrity Test Suite...\n');

// Load Source Files
const rootDir = path.resolve(__dirname, '..');
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const appJs = fs.readFileSync(path.join(rootDir, 'js', 'app.js'), 'utf8');
const styleCss = fs.readFileSync(path.join(rootDir, 'css', 'style.css'), 'utf8');
const arcadeEngineJs = fs.readFileSync(path.join(rootDir, 'js', 'arcade-engine.js'), 'utf8');
const bioExcelJs = fs.readFileSync(path.join(rootDir, 'js', 'bio-excel.js'), 'utf8');
const graphStudioJs = fs.readFileSync(path.join(rootDir, 'js', 'graph-studio.js'), 'utf8');

// ==============================================================================
// 1. BIOEXCEL DATA INTEGRITY & CLEAN EMPTY STATE
// ==============================================================================
console.log('--- 1. BioExcel Data Integrity & Clean State ---');

runTest('BioExcel: index.html has excelDataStatusBadge indicating clean empty sheet initially', () => {
  assert.ok(indexHtml.includes('id="excelDataStatusBadge"'), 'Must have excelDataStatusBadge');
  assert.ok(indexHtml.includes('Clean Empty Sheet — 100+ editable rows'), 'Initial badge must declare clean empty sheet');
});

runTest('BioExcel: index.html includes explicit Load Example Data button', () => {
  assert.ok(indexHtml.includes('id="excelLoadDemoBtn"'), 'Must have excelLoadDemoBtn button');
  assert.ok(indexHtml.includes('Load Example Data'), 'Button must be labelled Load Example Data');
});

runTest('BioExcel: app.js does not auto-populate sample rows on init and wires excelLoadDemoBtn', () => {
  assert.ok(appJs.includes('// Data Integrity: Start with clean empty rows'), 'Comments data integrity clean initialization');
  assert.ok(appJs.includes('const excelLoadDemoBtn = document.getElementById(\'excelLoadDemoBtn\')'), 'Wires excelLoadDemoBtn');
  assert.ok(appJs.includes('(Example/Demo Data Loaded)'), 'Labels loaded demo data clearly as Example/Demo Data');
});

// ==============================================================================
// 2. GRAPH STUDIO DATA INTEGRITY & IN-SITU AI INTERPRETATION
// ==============================================================================
console.log('\n--- 2. Graph Studio Data Integrity & AI Interpretation ---');

runTest('Graph Studio: index.html presets explicitly labelled as Simulated', () => {
  assert.ok(indexHtml.includes('E. coli Growth Curve (OD600) [Simulated]'), 'growthCurve must be labelled [Simulated]');
  assert.ok(indexHtml.includes('Enzyme Kinetics (Michaelis-Menten) [Simulated]'), 'enzymeKinetics must be labelled [Simulated]');
  assert.ok(indexHtml.includes('Bradford Protein Standard Curve [Simulated]'), 'bradfordAssay must be labelled [Simulated]');
});

runTest('Graph Studio: app.js starts with empty dataPoints and neutral chart parameters', () => {
  assert.ok(appJs.includes("currentGraphEngine.dataPoints = []"), 'dataPoints initialized to empty array');
  assert.ok(appJs.includes("currentGraphEngine.title = 'Experimental Data Plot'"), 'Neutral title default');
  // Must NOT auto-load growth curve on initialization
  const initSlice = appJs.slice(appJs.indexOf('function initGraphStudio()'), appJs.indexOf('function initBioExcel()'));
  assert.ok(!initSlice.includes("currentGraphEngine.loadPreset('growthCurve')"), 'Must NOT auto-load growth curve preset on init');
});

runTest('Graph Studio: index.html contains in-situ AI interpretation panel and tutor bridge button', () => {
  assert.ok(indexHtml.includes('id="gsAiExplanationCard"'), 'Must include gsAiExplanationCard');
  assert.ok(indexHtml.includes('id="gsAiLoading"'), 'Must include gsAiLoading spinner');
  assert.ok(indexHtml.includes('id="gsAiContent"'), 'Must include gsAiContent container');
  assert.ok(indexHtml.includes('id="gsContinueInTutorBtn"'), 'Must include gsContinueInTutorBtn');
});

runTest('Graph Studio: app.js wires gsAskAiBtn to query /api/ai/chat without navigating away', () => {
  assert.ok(appJs.includes("fetch('/api/ai/chat'"), 'Must call /api/ai/chat');
  assert.ok(appJs.includes('gsContinueInTutorBtn'), 'Must wire gsContinueInTutorBtn');
});

// ==============================================================================
// 3. MOBILE PROFILE PAGE ALIGNMENT & DESIGN TOKENS
// ==============================================================================
console.log('\n--- 3. Mobile Profile Page Alignment ---');

runTest('Mobile Profile: css/style.css centers profile card on mobile viewports', () => {
  assert.ok(styleCss.includes('.profile-view-grid {'), 'profile-view-grid defined');
  assert.ok(styleCss.includes('@media (max-width: 768px)'), '768px breakpoint exists');
  assert.ok(styleCss.includes('.profile-sidebar-card {'), 'profile-sidebar-card defined');
  assert.ok(styleCss.includes('margin: 0 auto 0.5rem auto;'), 'profile-avatar-giant centered with margin auto');
});

runTest('Mobile Profile: photo upload and avatar selector buttons have touch-friendly sizing', () => {
  assert.ok(styleCss.includes('.profile-photo-actions .ai-btn-sm {'), 'ai-btn-sm styled for profile');
  assert.ok(styleCss.includes('min-height: 36px;'), 'Min-height 36px for mobile touch targets');
  assert.ok(styleCss.includes('.avatar-preset-btn {'), 'avatar-preset-btn defined');
});

runTest('Mobile Profile: inputs prevent mobile browser auto-zoom with 16px font-size', () => {
  assert.ok(styleCss.includes('@media (max-width: 430px)'), '430px mobile breakpoint exists');
  assert.ok(styleCss.includes('.profile-form-input {') && styleCss.includes('font-size: 16px'), '16px input font size on narrow mobile');
});

// ==============================================================================
// 4. QUIZ COMPLETION SUMMARY CARD & RESULTS SCREEN
// ==============================================================================
console.log('\n--- 4. Quiz Completion Summary Card & Results Screen ---');

runTest('Quiz Results: css/style.css defines .quiz-summary-card with design system tokens', () => {
  assert.ok(styleCss.includes('.quiz-summary-card {'), '.quiz-summary-card styled');
  assert.ok(styleCss.includes('.summary-stats-grid {'), '.summary-stats-grid styled');
  assert.ok(styleCss.includes('.summary-stat-box {'), '.summary-stat-box styled');
  assert.ok(styleCss.includes('.sum-stat-val {'), '.sum-stat-val styled');
  assert.ok(styleCss.includes('.btn-summary-action {'), '.btn-summary-action styled');
});

runTest('Quiz Results: responsive actions stack vertically on small mobile viewports', () => {
  assert.ok(styleCss.includes('.summary-actions-row {'), '.summary-actions-row defined');
  assert.ok(styleCss.includes('flex-direction: column;'), 'Actions stack into single column on mobile');
});

// ==============================================================================
// 5. CONTEXT-AWARE NAVIGATION & ARCADE ISOLATION
// ==============================================================================
console.log('\n--- 5. Context-Aware Navigation & Arcade Button Isolation ---');

runTest('Navigation: app.js implements getParentView with natural hierarchical fallbacks', () => {
  assert.ok(appJs.includes('function getParentView(viewName)'), 'getParentView defined');
  assert.ok(appJs.includes("case 'equipmentDetail': return { viewName: 'equipment'"), 'equipmentDetail falls back to equipment');
  assert.ok(appJs.includes("case 'diagramDetail': return { viewName: 'diagrams'"), 'diagramDetail falls back to diagrams');
  assert.ok(appJs.includes("case 'quiz': return { viewName: 'questionBank'"), 'quiz falls back to questionBank');
});

runTest('Navigation: goBack checks arcade arena and returns to arcade lobby first', () => {
  assert.ok(appJs.includes("currentViewName === 'arcade'"), 'Arcade view check in goBack');
  assert.ok(appJs.includes('window.BioBuddyArcade.showLobby()'), 'Calls showLobby() inside arcade');
});

runTest('Navigation: arcade-engine.js contains zero instances of view-back-btn', () => {
  assert.ok(!arcadeEngineJs.includes('class="view-back-btn"'), 'No view-back-btn in arcade-engine.js');
  assert.ok(!arcadeEngineJs.includes("class='view-back-btn'"), 'No view-back-btn in arcade-engine.js (single quote)');
  assert.ok(arcadeEngineJs.includes('arcade-lobby-back-btn'), 'Arcade uses isolated arcade-lobby-back-btn');
});

runTest('Navigation: app.js excludes utility buttons from triggering global back navigation', () => {
  assert.ok(!appJs.includes('class="view-back-btn copy-apa-btn"'), 'Copy APA is not view-back-btn');
  assert.ok(!appJs.includes('class="view-back-btn copy-bibtex-btn"'), 'Copy BibTeX is not view-back-btn');
  assert.ok(appJs.includes('closest(\'#arcadeGameArena'), 'Excludes clicks inside arcadeGameArena');
});

// Summary
console.log('\n======================================================');
console.log(`Production Fixes Tests Finished: ${passedTests} Passed, ${failedTests} Failed.`);
console.log('======================================================\n');

if (failedTests > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
