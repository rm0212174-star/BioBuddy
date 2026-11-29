/**
 * BioBuddy - Test Custom Practice API & Functionality
 * File: test/test-custom-practice-logic.js
 */

const BioBuddyExamServer = require('../js/exam-server.js');
const serverExamService = new BioBuddyExamServer({ rootDir: require('path').join(__dirname, '..') });

function testLogic() {
  console.log('🧪 Testing Custom Practice Logic on Server...\n');

  // 1. Test Available question pool counts
  const gatePool = serverExamService.gateQuestions;
  const csirPool = serverExamService.csirQuestions;
  console.log(`Gate pool size: ${gatePool.length}`);
  console.log(`CSIR pool size: ${csirPool.length}`);

  // Inspect verificationStatus distribution
  const gateStatuses = {};
  gatePool.forEach(q => {
    gateStatuses[q.verificationStatus] = (gateStatuses[q.verificationStatus] || 0) + 1;
  });
  console.log('GATE verification statuses:', gateStatuses);

  const csirStatuses = {};
  csirPool.forEach(q => {
    csirStatuses[q.verificationStatus] = (csirStatuses[q.verificationStatus] || 0) + 1;
  });
  console.log('CSIR verification statuses:', csirStatuses);

  // Inspect Years distribution
  const gateYears = {};
  gatePool.forEach(q => {
    gateYears[q.year] = (gateYears[q.year] || 0) + 1;
  });
  console.log('GATE years:', gateYears);

  const csirYears = {};
  csirPool.forEach(q => {
    csirYears[q.year] = (csirYears[q.year] || 0) + 1;
  });
  console.log('CSIR years:', csirYears);

  // Inspect Difficulties distribution
  const gateDiffs = {};
  gatePool.forEach(q => {
    gateDiffs[q.difficulty] = (gateDiffs[q.difficulty] || 0) + 1;
  });
  console.log('GATE difficulties:', gateDiffs);

  // 2. Test Various Custom Test Generations
  console.log('\n--- Testing Combinations ---');

  // A: All combinations of sourceMode
  ['all', 'verified_only', 'practice_only'].forEach(sourceMode => {
    const res = serverExamService.generateCustomTest({
      exam: 'gate-xl',
      questionCount: 10,
      sourceMode,
      yearStart: 2020,
      yearEnd: 2026,
      difficulty: 'All'
    });
    console.log(`GATE sourceMode=${sourceMode}: ok=${res.ok}, count=${res.questions ? res.questions.length : 0}, error=${res.error}`);
  });

  // B: What happens if yearStart > yearEnd? (e.g. 2024 to 2022)
  const invertedYearRes = serverExamService.generateCustomTest({
    exam: 'gate-xl',
    questionCount: 10,
    sourceMode: 'all',
    yearStart: 2024,
    yearEnd: 2022
  });
  console.log(`Inverted year range (2024 -> 2022): ok=${invertedYearRes.ok}, count=${invertedYearRes.questions ? invertedYearRes.questions.length : 0}, error=${invertedYearRes.error}`);

  // C: What if requested count is 50, but only 19 verified questions exist?
  const highCountRes = serverExamService.generateCustomTest({
    exam: 'gate-xl',
    questionCount: 50,
    sourceMode: 'verified_only',
    yearStart: 2020,
    yearEnd: 2026
  });
  console.log(`High count requested (50 verified): ok=${highCountRes.ok}, count=${highCountRes.questions ? highCountRes.questions.length : 0}`);

  // D: CSIR-NET custom practice
  ['all', 'verified_only', 'practice_only'].forEach(sourceMode => {
    const res = serverExamService.generateCustomTest({
      exam: 'csir-net',
      questionCount: 10,
      sourceMode,
      yearStart: 2020,
      yearEnd: 2026,
      difficulty: 'All'
    });
    console.log(`CSIR sourceMode=${sourceMode}: ok=${res.ok}, count=${res.questions ? res.questions.length : 0}, error=${res.error}`);
  });
}

testLogic();
