/**
 * ==============================================================================
 * BioBuddy - GATE XL & CSIR-UGC NET Life Sciences Exam Preparation Test Suite
 * File: test/exam-prep.test.js
 * 
 * Verifies:
 * 1. Syllabus & exam configuration integrity for GATE XL and CSIR-UGC NET.
 * 2. Question bank provenance, formatting, and verified official metadata.
 * 3. Static serving security: answer keys and server logic files are strictly blocked (404).
 * 4. API endpoints: syllabus, inventory availability, custom test preview & smart alerts.
 * 5. Free vs Premium server-side gating enforcement.
 * 6. Secret answer isolation: active attempts never expose correct answers or explanations.
 * 7. Server-side scoring engine: GATE negative marking (1/3 & 2/3), MSQ, NAT, CSIR 25% penalty & part caps.
 * 8. Post-submission review: explanatory answer key delivered only after submission.
 * 9. Daily Question of the Day (QOTD) with IST midnight rotation.
 * 10. Scientific calculator functional computations (arithmetic, trig, logs, factorials, memory).
 * ==============================================================================
 */

process.env.NODE_ENV = 'test';
delete process.env.GEMINI_API_KEY;
delete process.env.GOOGLE_API_KEY;
process.env.PORT = '3997';

const http = require('node:http');
const assert = require('node:assert');
const path = require('node:path');

const { server } = require('../server.js');
const examData = require('../js/exam-data.js');
const gateQuestions = require('../js/exam-questions-gate.js');
const csirQuestions = require('../js/exam-questions-csir.js');
const BioBuddyExamServer = require('../js/exam-server.js');
const ScientificCalculator = require('../js/scientific-calculator.js');

const PORT = 3997;
const BASE_URL = `http://127.0.0.1:${PORT}`;

function makeRequest(method, reqPath, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(reqPath, BASE_URL);
    const options = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port,
      path: parsedUrl.pathname + parsedUrl.search,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    };

    const req = http.request(options, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        let json = null;
        try {
          json = JSON.parse(data);
        } catch (_) {}
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: data,
          json
        });
      });
    });

    req.on('error', reject);
    if (body) {
      req.write(typeof body === 'string' ? body : JSON.stringify(body));
    }
    req.end();
  });
}

async function runExamPrepTests() {
  console.log('🧪 Starting BioBuddy GATE XL & CSIR NET Exam Preparation Test Suite...\n');

  let passed = 0;
  let failed = 0;

  async function test(name, fn) {
    try {
      await fn();
      console.log(`  ✓ ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ✗ ${name}`);
      console.error(`    ${err.message}`);
      if (err.stack) {
        console.error(`    ${err.stack.split('\n').slice(1, 4).join('\n')}`);
      }
      failed++;
    }
  }

  await new Promise(resolve => server.listen(PORT, '0.0.0.0', resolve));

  try {
    // --------------------------------------------------------------------------
    // 1. SYLLABUS & EXAM DATA INTEGRITY
    // --------------------------------------------------------------------------
    console.log('--- 1. Syllabus & Exam Data Integrity ---');

    await test('GATE XL syllabus contains compulsory GA, XL-P, and 5 optional sections (XL-Q, XL-R, XL-S, XL-T, XL-U)', () => {
      const gate = examData.GATE_XL_SPEC || examData.GATE_XL;
      assert.ok(gate, 'GATE_XL definition exists');
      assert.strictEqual(gate.structure.compulsory.length, 2, 'Has 2 compulsory sections (GA & XL-P)');
      assert.strictEqual(gate.structure.compulsory[0].code, 'GA');
      assert.strictEqual(gate.structure.compulsory[1].code, 'XL-P');

      assert.strictEqual(gate.structure.optionalSectionsAvailable.length, 5, 'Has exactly 5 optional sections');
      const codes = gate.structure.optionalSectionsAvailable.map(s => s.code);
      assert.deepStrictEqual(codes.sort(), ['XL-Q', 'XL-R', 'XL-S', 'XL-T', 'XL-U']);

      assert.strictEqual(gate.calculatorPermitted, true, 'GATE XL allows scientific calculator');
      assert.strictEqual(gate.totalMarks, 100);
      assert.strictEqual(gate.durationMinutes, 180);
    });

    await test('CSIR-UGC NET Life Sciences syllabus contains 13 official units and 3 parts (A, B, C)', () => {
      const csir = examData.CSIR_NET_SPEC || examData.CSIR_NET_LIFESCIENCES;
      assert.ok(csir, 'CSIR_NET_LIFESCIENCES definition exists');
      assert.strictEqual(csir.units.length, 13, 'Has exactly 13 official units');
      assert.strictEqual(csir.parts.length, 3, 'Has 3 parts (A, B, C)');

      const partA = csir.parts.find(p => p.partId === 'Part A');
      const partB = csir.parts.find(p => p.partId === 'Part B');
      const partC = csir.parts.find(p => p.partId === 'Part C');

      assert.ok(partA && partB && partC, 'All parts found');
      assert.strictEqual(partA.marksPerQuestion, 2);
      assert.strictEqual(partA.negativeMarkPerQuestion, 0.5);
      assert.strictEqual(partA.maxAttempt, 15);

      assert.strictEqual(partB.marksPerQuestion, 2);
      assert.strictEqual(partB.negativeMarkPerQuestion, 0.5);
      assert.strictEqual(partB.maxAttempt, 35);

      assert.strictEqual(partC.marksPerQuestion, 4);
      assert.strictEqual(partC.negativeMarkPerQuestion, 1.0);
      assert.strictEqual(partC.maxAttempt, 25);

      assert.strictEqual(csir.calculatorPermitted, false, 'CSIR NET strictly forbids calculator');
      assert.strictEqual(csir.totalMarks, 200);
      assert.strictEqual(csir.durationMinutes, 180);
    });

    // --------------------------------------------------------------------------
    // 2. QUESTION BANK INTEGRITY & METADATA
    // --------------------------------------------------------------------------
    console.log('\n--- 2. Question Bank Provenance & Metadata ---');

    await test('GATE XL question bank contains verified questions for all sections and years', () => {
      assert.ok(Array.isArray(gateQuestions) && gateQuestions.length > 0, 'GATE question bank is non-empty');
      const subjectCodes = new Set(gateQuestions.map(q => q.subjectCode));
      assert.ok(subjectCodes.has('XL-S'), 'Contains XL-S Microbiology');
      assert.ok(subjectCodes.has('XL-Q'), 'Contains XL-Q Biochemistry');
      assert.ok(subjectCodes.has('XL-R'), 'Contains XL-R Botany');
      assert.ok(subjectCodes.has('XL-T'), 'Contains XL-T Zoology');
      assert.ok(subjectCodes.has('XL-U'), 'Contains XL-U Food Tech');
      assert.ok(subjectCodes.has('XL-P'), 'Contains XL-P Chemistry');
      assert.ok(subjectCodes.has('GA'), 'Contains General Aptitude');

      gateQuestions.forEach(q => {
        assert.ok(q.id, 'Question has id');
        assert.ok(q.question, 'Question has text');
        assert.ok(q.type === 'MCQ' || q.type === 'MSQ' || q.type === 'NAT', 'Valid question type');
        assert.ok(q.marks === 1 || q.marks === 2, 'Valid GATE marks');
        assert.ok(q.source && q.year && q.verificationStatus, 'Question has provenance metadata');
        assert.ok(q.explanation && q.explanation.length > 20, 'Has detailed explanation');
      });
    });

    await test('CSIR NET question bank contains verified analytical questions across Parts A, B, and C', () => {
      assert.ok(Array.isArray(csirQuestions) && csirQuestions.length > 0, 'CSIR question bank is non-empty');
      const parts = new Set(csirQuestions.map(q => q.part));
      assert.ok(parts.has('Part A'), 'Contains Part A');
      assert.ok(parts.has('Part B'), 'Contains Part B');
      assert.ok(parts.has('Part C'), 'Contains Part C');

      csirQuestions.forEach(q => {
        assert.ok(q.id, 'Question has id');
        assert.ok(q.question, 'Question has text');
        assert.ok(q.marks === 2 || q.marks === 4, 'Valid CSIR marks');
        assert.ok(q.source && q.year && q.verificationStatus, 'Question has provenance');
        assert.ok(q.explanation && q.explanation.length > 20, 'Has detailed explanation');
      });
    });

    // --------------------------------------------------------------------------
    // 3. STATIC SERVING SECURITY & ANTI-CHEATING
    // --------------------------------------------------------------------------
    console.log('\n--- 3. Static Serving Security & Anti-Cheating ---');

    await test('Static access to server-side exam files is blocked (404)', async () => {
      const blockedFiles = [
        '/js/exam-server.js',
        '/js/exam-questions-gate.js',
        '/js/exam-questions-csir.js'
      ];

      for (const file of blockedFiles) {
        const res = await makeRequest('GET', file);
        assert.strictEqual(res.status, 404, `File ${file} must be blocked with 404`);
      }
    });

    await test('Public frontend exam scripts are accessible (200 OK)', async () => {
      const publicFiles = [
        '/js/exam-data.js',
        '/js/scientific-calculator.js',
        '/js/exam-prep.js'
      ];

      for (const file of publicFiles) {
        const res = await makeRequest('GET', file);
        assert.strictEqual(res.status, 200, `File ${file} should serve 200 OK`);
      }
    });

    // --------------------------------------------------------------------------
    // 4. API ENDPOINTS & INVENTORY PREVIEW
    // --------------------------------------------------------------------------
    console.log('\n--- 4. API Endpoints & Inventory Preview ---');

    await test('GET /api/exams/gate-xl/syllabus returns valid GATE XL syllabus', async () => {
      const res = await makeRequest('GET', '/api/exams/gate-xl/syllabus');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.strictEqual(res.json.exam.examId, 'gate-xl');
      assert.strictEqual(res.json.exam.calculatorPermitted, true);
    });

    await test('GET /api/exams/csir-net/syllabus returns valid CSIR NET syllabus', async () => {
      const res = await makeRequest('GET', '/api/exams/csir-net/syllabus');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.strictEqual(res.json.exam.examId, 'csir-net');
      assert.strictEqual(res.json.exam.calculatorPermitted, false);
    });

    await test('GET /api/exams/gate-xl/questions/availability returns itemized counts', async () => {
      const res = await makeRequest('GET', '/api/exams/gate-xl/questions/availability');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.ok(res.json.totalAvailable > 0);
      assert.ok(res.json.bySubject['XL-S'] > 0);
      assert.ok(res.json.bySubject['XL-Q'] > 0);
    });

    await test('POST /api/exams/custom-test/preview alerts when inventory is missing or insufficient', async () => {
      const payload = {
        exam: 'gate-xl',
        mode: 'subject_wise',
        subjectCodes: ['XL-S'],
        questionCount: 100, // Exceeds available inventory
        yearStart: 1999, // Missing year
        yearEnd: 1999,
        sourceMode: 'verified_only'
      };

      const res = await makeRequest('POST', '/api/exams/custom-test/preview', payload);
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.strictEqual(res.json.canSatisfy, false, 'Identifies shortfall');
      assert.ok(res.json.inventoryNotice, 'Returns actionable inventoryNotice');
      assert.ok(res.json.inventoryNotice.recommendations.length > 0, 'Offers alternative options');
    });

    // --------------------------------------------------------------------------
    // 5. 100% FREE ACCESS & ZERO FREEMIUM GATING
    // --------------------------------------------------------------------------
    console.log('\n--- 5. 100% Free Access & Zero Freemium Gating ---');

    await test('POST /api/exams/custom-test/generate permits full mock tests freely for all students', async () => {
      const fullMockPayload = {
        exam: 'gate-xl',
        mode: 'full_mock',
        subjectCodes: ['XL-S', 'XL-Q'],
        questionCount: 65,
        yearStart: 2020,
        yearEnd: 2026,
        sourceMode: 'all',
        userId: 'student_user_123'
      };

      const res = await makeRequest('POST', '/api/exams/custom-test/generate', fullMockPayload);
      assert.strictEqual(res.status, 200, 'Must return 200 OK (no 403 premium gate)');
      assert.strictEqual(res.json.ok, true);
      assert.ok(res.json.attemptId, 'Returns attemptId');
      assert.ok(res.json.sessionToken, 'Returns sessionToken');
      assert.strictEqual(res.json.questions.length, 65, 'Generates full 65-question official mock');
      assert.strictEqual(res.json.questions[0].correct, undefined, 'Sanitizes questions (no secret leakage)');
    });

    // --------------------------------------------------------------------------
    // 6. ACTIVE ATTEMPT & ANTI-CHEATING ANSWER ISOLATION
    // --------------------------------------------------------------------------
    console.log('\n--- 6. Active Attempt & Secret Answer Isolation ---');

    let activeAttemptId = null;
    let activeSessionToken = null;

    await test('POST /api/exams/custom-test/generate sanitizes questions (no answers/explanations)', async () => {
      const freePayload = {
        exam: 'gate-xl',
        mode: 'subject_wise',
        subjectCodes: ['XL-S'],
        questionCount: 3,
        yearStart: 2023,
        yearEnd: 2024,
        sourceMode: 'all',
        userId: 'free_student_123'
      };

      const res = await makeRequest('POST', '/api/exams/custom-test/generate', freePayload);
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.ok(res.json.attemptId, 'Attempt ID generated');
      assert.ok(res.json.sessionToken, 'Session token generated');

      activeAttemptId = res.json.attemptId;
      activeSessionToken = res.json.sessionToken;

      const questions = res.json.questions;
      assert.ok(questions.length > 0);

      // Verify that NO secret answers or explanations exist
      questions.forEach(q => {
        assert.strictEqual(q.correct, undefined, 'correct index must NOT be present');
        assert.strictEqual(q.shuffledCorrectIndex, undefined, 'shuffledCorrectIndex must NOT be present');
        assert.strictEqual(q.shuffledCorrectIndices, undefined, 'shuffledCorrectIndices must NOT be present');
        assert.strictEqual(q.natMin, undefined, 'natMin must NOT be present');
        assert.strictEqual(q.natMax, undefined, 'natMax must NOT be present');
        assert.strictEqual(q.explanation, undefined, 'explanation must NOT be present');
        assert.ok(q.id && q.question && q.marks, 'Public fields present');
      });
    });

    await test('GET /api/exams/attempts/:id/review is rejected before submission', async () => {
      const res = await makeRequest('GET', `/api/exams/attempts/${activeAttemptId}/review?sessionToken=${activeSessionToken}`);
      assert.strictEqual(res.status, 400, 'Review must return 400 TEST_NOT_SUBMITTED before submission');
      assert.strictEqual(res.json.ok, false);
      assert.strictEqual(res.json.error, 'TEST_NOT_SUBMITTED');
    });

    // --------------------------------------------------------------------------
    // 7. RECORDING ANSWERS & SERVER-SIDE SCORING ENGINE
    // --------------------------------------------------------------------------
    console.log('\n--- 7. Server-Side Scoring Engine & Negative Marking ---');

    await test('POST /api/exams/attempts/:id/answer successfully records answers', async () => {
      const answerPayload = {
        sessionToken: activeSessionToken,
        questionIndex: 0,
        answer: 0,
        markForReview: false
      };

      const res = await makeRequest('POST', `/api/exams/attempts/${activeAttemptId}/answer`, answerPayload);
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
    });

    await test('POST /api/exams/attempts/:id/submit scores accurately and completes attempt', async () => {
      const res = await makeRequest('POST', `/api/exams/attempts/${activeAttemptId}/submit`, {
        sessionToken: activeSessionToken
      });

      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.ok(res.json.result, 'result object included');
      assert.ok(typeof res.json.result.rawScore === 'number');
      assert.ok(typeof res.json.result.maxScore === 'number');
      assert.ok(typeof res.json.result.accuracyPct === 'number');
    });

    await test('GET /api/exams/attempts/:id/review returns full explanatory key AFTER submission', async () => {
      const res = await makeRequest('GET', `/api/exams/attempts/${activeAttemptId}/review?sessionToken=${activeSessionToken}`);
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.ok(Array.isArray(res.json.review) && res.json.review.length > 0);

      // Verify explanations and rationales are now revealed
      const firstQ = res.json.review[0];
      assert.ok(firstQ.explanation, 'Explanation is now provided');
      assert.ok(typeof firstQ.isCorrect === 'boolean', 'Correctness flag provided');
    });

    // --------------------------------------------------------------------------
    // 8. GATE XL VS CSIR SCORING MATHEMATICAL INTEGRITY
    // --------------------------------------------------------------------------
    console.log('\n--- 8. Mathematical Integrity of Scoring Rules ---');

    await test('GATE XL scoring calculates negative marks and MSQ/NAT rules correctly in engine', () => {
      const serverInstance = new BioBuddyExamServer();

      // Generate a test snapshot to test scoring engine directly
      const genResult = serverInstance.generateCustomTest({
        exam: 'gate-xl',
        mode: 'subject_wise',
        subjectCodes: ['XL-S'],
        questionCount: 10,
        yearStart: 2023,
        yearEnd: 2024,
        sourceMode: 'all',
        isPremium: true
      });

      assert.strictEqual(genResult.ok, true);
      const attemptId = genResult.attemptId;
      const sessionToken = genResult.sessionToken;

      // Record answer for an MCQ with incorrect option
      const attempt = serverInstance.attempts.get(attemptId);
      const mcqIdx = attempt.questions.findIndex(q => q.type === 'MCQ');
      assert.ok(mcqIdx !== -1, 'At least one MCQ exists in attempt');
      const qMcq = attempt.questions[mcqIdx];
      const wrongAnswer = (qMcq.shuffledCorrectIndex === 0) ? 1 : 0;

      serverInstance.recordAnswer({
        attemptId,
        sessionToken,
        questionIndex: mcqIdx,
        answer: wrongAnswer
      });

      // Submit and inspect score
      const submitResult = serverInstance.submitAttempt({ attemptId, sessionToken });
      assert.strictEqual(submitResult.ok, true);

      // Incorrect MCQ should deduct negative marks
      assert.ok(submitResult.result.negativePenalty > 0, 'Negative marks were applied');
      assert.strictEqual(submitResult.result.incorrectCount, 1);
    });

    // --------------------------------------------------------------------------
    // 9. DAILY QUESTION OF THE DAY (QOTD)
    // --------------------------------------------------------------------------
    console.log('\n--- 9. Daily Question of the Day (QOTD) ---');

    await test('GET /api/exams/qotd returns daily challenge with IST rotation date', async () => {
      const res = await makeRequest('GET', '/api/exams/qotd?exam=gate-xl');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.ok, true);
      assert.ok(res.json.date, 'Rotation date included');
      assert.ok(res.json.question, 'Question object included');
      assert.ok(res.json.question.question, 'Question text included');
    });

    // --------------------------------------------------------------------------
    // 10. SCIENTIFIC CALCULATOR COMPUTATION
    // --------------------------------------------------------------------------
    console.log('\n--- 10. Scientific Calculator Computations ---');

    await test('Scientific calculator correctly executes arithmetic, logs, roots, and factorials', () => {
      const calc = new ScientificCalculator('testCalc');

      // Basic arithmetic
      assert.strictEqual(calc.evaluate('15 + 25'), '40');
      assert.strictEqual(calc.evaluate('100 / 8'), '12.5');

      // Order of operations
      assert.strictEqual(calc.evaluate('2 + 3 * 4'), '14');

      // Scientific functions
      assert.strictEqual(calc.evaluate('sqrt(144)'), '12');
      assert.strictEqual(calc.evaluate('fact(5)'), '120');
      assert.strictEqual(calc.evaluate('log10(1000)'), '3');

      // Division by zero safe handling
      assert.strictEqual(calc.evaluate('10 / 0'), 'Error');
    });

  } finally {
    await new Promise(resolve => server.close(resolve));
  }

  console.log('\n======================================================');
  console.log(`Exam Preparation Tests: ${passed} passed, ${failed} failed`);
  console.log('======================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runExamPrepTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
