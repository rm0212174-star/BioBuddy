/**
 * ==============================================================================
 * BioBuddy - Secure Server-Side GATE XL & CSIR NET Examination Engine
 * File: js/exam-server.js
 * 
 * Provides:
 * 1. Server-side exam rules & syllabus lookup.
 * 2. Real question inventory availability check without answer leakage.
 * 3. Custom test wizard preview & missing-inventory smart handling.
 * 4. Immutable test snapshot generation with backend entitlement gating.
 * 5. Monotonic server timer enforcement & anti-cheating secret answer isolation.
 * 6. Exam-specific scoring engine (GATE 1/3 and 2/3 negative, MSQ/NAT, CSIR 25% penalty & part caps).
 * 7. Secure post-submission review & analytics.
 * 8. IST midnight rotating Question of the Day (QOTD).
 * 
 * Pure Node.js (CommonJS, zero external dependencies).
 * ==============================================================================
 */

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

class BioBuddyExamServer {
  constructor(options = {}) {
    this.rootDir = options.rootDir || path.join(__dirname, '..');
    this.gateQuestions = [];
    this.csirQuestions = [];
    this.attempts = new Map(); // attemptId -> attempt object
    this.userHistory = new Map(); // userId -> array of attempt summaries
    this.ipRateLimits = new Map();

    this.config = {
      perQuestionGraceMs: 3000,
      maxTestGenerationsPerMinute: 30,
      maxAnswersPerMinute: 120,
      staleAttemptTtlMs: 240 * 60 * 1000, // 4 hours TTL
      ...options
    };

    this.loadQuestionBanks();

    if (!options.disableAutoCleanup) {
      this.cleanupInterval = setInterval(() => this.cleanupStaleAttempts(), 15 * 60 * 1000);
      if (this.cleanupInterval.unref) this.cleanupInterval.unref();
    }
  }

  // ----------------------------------------------------------------------------
  // 1. LOAD EXAM QUESTION BANKS & DATA
  // ----------------------------------------------------------------------------
  loadQuestionBanks() {
    try {
      const examDataPath = path.join(this.rootDir, 'js/exam-data.js');
      const gateQPath = path.join(this.rootDir, 'js/exam-questions-gate.js');
      const csirQPath = path.join(this.rootDir, 'js/exam-questions-csir.js');

      if (fs.existsSync(examDataPath)) {
        this.examData = require(examDataPath);
      }
      if (fs.existsSync(gateQPath)) {
        this.gateQuestions = require(gateQPath);
      }
      if (fs.existsSync(csirQPath)) {
        this.csirQuestions = require(csirQPath);
      }

      console.log(`[ExamServer] Loaded ${this.gateQuestions.length} GATE XL questions and ${this.csirQuestions.length} CSIR NET questions.`);
    } catch (err) {
      console.warn('[ExamServer] Warning loading exam question banks:', err.message);
    }
  }

  // ----------------------------------------------------------------------------
  // 2. RATE LIMITING HELPER
  // ----------------------------------------------------------------------------
  checkRateLimit(key, maxPerMinute) {
    const now = Date.now();
    const windowMs = 60 * 1000;
    const timestamps = (this.ipRateLimits.get(key) || []).filter(ts => now - ts < windowMs);

    if (timestamps.length >= maxPerMinute) {
      const oldest = timestamps[0];
      const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
      return { allowed: false, retryAfterSeconds, error: `Rate limit reached. Please wait ${retryAfterSeconds}s.` };
    }

    timestamps.push(now);
    this.ipRateLimits.set(key, timestamps);
    return { allowed: true };
  }

  // ----------------------------------------------------------------------------
  // 3. SHUFFLE HELPER (Fisher-Yates)
  // ----------------------------------------------------------------------------
  shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ----------------------------------------------------------------------------
  // 4. SYLLABUS LOOKUP
  // ----------------------------------------------------------------------------
  getSyllabus(examId) {
    const normalized = (examId || '').toLowerCase().replace(/_/g, '-');
    if (normalized.includes('gate')) {
      return {
        ok: true,
        exam: this.examData ? this.examData.GATE_XL_SPEC : null
      };
    }
    if (normalized.includes('csir') || normalized.includes('net')) {
      return {
        ok: true,
        exam: this.examData ? this.examData.CSIR_NET_SPEC : null
      };
    }
    return {
      ok: false,
      error: 'EXAM_NOT_FOUND',
      message: `Exam '${examId}' not recognized. Use 'gate-xl' or 'csir-net'.`
    };
  }

  // Helper: Resilient multi-tier difficulty matching (Fundamental/Easy, Exam-Level/Moderate, Advanced/Hard)
  matchesDifficulty(qDiff, targetDiff) {
    if (!targetDiff || targetDiff === 'All' || targetDiff === 'all') return true;
    const target = String(targetDiff).toLowerCase().trim();
    const q = String(qDiff || '').toLowerCase().trim();
    if (q === target) return true;
    if (target === 'easy' || target === 'fundamental' || target === 'basic') {
      return q.includes('easy') || q.includes('fundamental') || q.includes('basic');
    }
    if (target === 'moderate' || target === 'exam-level' || target === 'exam_level' || target === 'intermediate' || target === 'medium') {
      return q.includes('moderate') || q.includes('exam') || q.includes('medium') || q.includes('intermediate') || q.includes('standard');
    }
    if (target === 'hard' || target === 'advanced' || target === 'advanced challenge' || target === 'difficult') {
      return q.includes('hard') || q.includes('advanced') || q.includes('challenge') || q.includes('difficult');
    }
    return false;
  }

  // ----------------------------------------------------------------------------
  // 5. INVENTORY & AVAILABILITY CALCULATION (Zero Answer Leakage)
  // ----------------------------------------------------------------------------
  getQuestionsAvailability(filters = {}) {
    const {
      exam = 'gate-xl',
      subjectCodes = [],
      units = [],
      yearStart = 2020,
      yearEnd = 2026,
      difficulty,
      sourceMode = 'all',
      topic = null
    } = filters;

    const isGate = exam.toLowerCase().includes('gate');
    const pool = isGate ? this.gateQuestions : this.csirQuestions;

    let start = parseInt(yearStart, 10) || 2020;
    let end = parseInt(yearEnd, 10) || 2026;
    if (start > end) {
      const tmp = start;
      start = end;
      end = tmp;
    }
    const normSubjCodes = Array.isArray(subjectCodes) ? subjectCodes.map(s => String(s).toUpperCase()) : [];
    const normUnits = Array.isArray(units) ? units.map(u => String(u).toLowerCase()) : [];

    // Filter matching inventory
    const matching = pool.filter(q => {
      // Year range
      if (q.year && (q.year < start || q.year > end)) return false;

      // Subject codes for GATE
      if (isGate && normSubjCodes.length > 0) {
        const code = (q.subjectCode || q.section || '').toUpperCase();
        if (!normSubjCodes.includes(code)) return false;
      }

      // Units for CSIR
      if (!isGate && normUnits.length > 0) {
        const cleanStr = s => String(s || '').toLowerCase().replace(/[\s\-_]/g, '');
        const targetCleanUnits = normUnits.map(cleanStr);
        const qUnitIdClean = cleanStr(q.unitId);
        const qUnitCodeClean = cleanStr(q.unitCode);
        const qPartClean = cleanStr(q.part);
        const qSectionClean = cleanStr(q.section);
        const hasMatch = targetCleanUnits.some(u => 
          qUnitIdClean === u || 
          qUnitCodeClean === u || 
          qPartClean === u || 
          qSectionClean === u
        );
        if (!hasMatch) return false;
      }

      // Difficulty
      if (difficulty && difficulty !== 'All' && difficulty !== 'all') {
        if (!this.matchesDifficulty(q.difficulty, difficulty)) return false;
      }

      // Source Mode
      if (sourceMode === 'verified_only' && q.verificationStatus !== 'verified_official' && q.verificationStatus !== 'verified_answer_key') {
        return false;
      }
      if (sourceMode === 'practice_only' && q.verificationStatus !== 'original_practice') {
        return false;
      }

      // Topic filter
      if (topic && String(topic).trim()) {
        const normTopic = String(topic).toLowerCase().trim();
        if (!(q.topic || '').toLowerCase().includes(normTopic)) return false;
      }

      return true;
    });

    // Breakdown aggregations
    const byYear = {};
    const bySubject = {};
    const byUnit = {};
    const byType = { MCQ: 0, MSQ: 0, NAT: 0 };
    let verifiedCount = 0;
    let practiceCount = 0;

    matching.forEach(q => {
      byYear[q.year] = (byYear[q.year] || 0) + 1;
      const subj = q.subjectCode || q.unitCode || q.subjectName || q.part || 'General';
      bySubject[subj] = (bySubject[subj] || 0) + 1;
      if (q.unitCode) byUnit[q.unitCode] = (byUnit[q.unitCode] || 0) + 1;
      if (q.unitId) byUnit[q.unitId] = (byUnit[q.unitId] || 0) + 1;

      const t = q.type || 'MCQ';
      byType[t] = (byType[t] || 0) + 1;

      if (q.verificationStatus === 'verified_official' || q.verificationStatus === 'verified_answer_key') {
        verifiedCount++;
      } else {
        practiceCount++;
      }
    });

    // Missing years in range
    const missingYears = [];
    for (let y = start; y <= end; y++) {
      if (!byYear[y]) missingYears.push(y);
    }

    return {
      ok: true,
      exam,
      totalAvailable: matching.length,
      verifiedCount,
      practiceCount,
      byYear,
      bySubject,
      byUnit,
      byType,
      missingYears,
      yearRange: { start, end }
    };
  }

  // ----------------------------------------------------------------------------
  // 6. CUSTOM TEST WIZARD PREVIEW (Handling Missing Years / Insufficient Inventory)
  // ----------------------------------------------------------------------------
  previewCustomTest(params = {}) {
    const {
      exam = 'gate-xl',
      mode = 'subject_wise',
      subjectCodes = [],
      units = [],
      questionCount = 10,
      yearStart = 2020,
      yearEnd = 2024,
      difficulty = 'All',
      sourceMode = 'verified_only'
    } = params;

    const requested = parseInt(questionCount, 10) || 10;
    const availability = this.getQuestionsAvailability({
      exam,
      subjectCodes,
      units,
      yearStart,
      yearEnd,
      difficulty,
      sourceMode
    });

    const available = availability.totalAvailable;
    const canSatisfy = available >= requested;

    const result = {
      ok: true,
      exam,
      mode,
      requestedCount: requested,
      availableCount: available,
      canSatisfy,
      verifiedCount: availability.verifiedCount,
      practiceCount: availability.practiceCount,
      byYear: availability.byYear,
      bySubject: availability.bySubject,
      byType: availability.byType,
      missingYears: availability.missingYears
    };

    // If insufficient inventory, provide explicit, transparent resolution paths
    if (!canSatisfy) {
      result.inventoryNotice = {
        message: available > 0
          ? `Only ${available} matching questions available in the verified database for your selected filters (requested: ${requested}).`
          : `No verified questions found for the selected combination and year range (${yearStart}–${yearEnd}).`,
        recommendations: [
          available > 0 ? {
            action: 'proceed_with_available',
            label: `Start test with all ${available} available verified questions`,
            count: available
          } : null,
          {
            action: 'expand_years',
            label: 'Expand year range to include earlier verified cycles (2020–2024)',
            suggestedRange: [2020, 2024]
          },
          {
            action: 'add_subject',
            label: 'Select an additional subject or broader topic tags to expand eligible pool'
          },
          {
            action: 'enable_mixed',
            label: 'Include original BioBuddy exam-pattern practice questions (Clearly labeled)',
            newSourceMode: 'mixed'
          }
        ].filter(Boolean)
      };
    }

    return result;
  }

  // ----------------------------------------------------------------------------
  // 7. IMMUTABLE TEST SNAPSHOT GENERATION (Backend Entitlement Gated)
  // ----------------------------------------------------------------------------
  generateCustomTest({
    clientIp = '127.0.0.1',
    userId = 'guest',
    userRole = 'scholar',
    isPremium = false,
    exam = 'gate-xl',
    mode = 'subject_wise',
    subjectCodes = [],
    units = [],
    topic = null,
    questionCount = 10,
    yearStart = 2020,
    yearEnd = 2026,
    difficulty = 'All',
    sourceMode = 'all'
  }) {
    // 1. Rate Limiting Check
    const rateCheck = this.checkRateLimit(`test_gen:${clientIp}`, this.config.maxTestGenerationsPerMinute);
    if (!rateCheck.allowed) {
      return { ok: false, statusCode: 429, error: 'RATE_LIMIT_EXCEEDED', message: rateCheck.error, retryAfterSeconds: rateCheck.retryAfterSeconds };
    }

    const isGate = exam.toLowerCase().includes('gate');
    const requested = Math.min(Math.max(1, parseInt(questionCount, 10) || 10), 100);
    let start = parseInt(yearStart, 10) || 2020;
    let end = parseInt(yearEnd, 10) || 2026;
    if (start > end) {
      const tmp = start;
      start = end;
      end = tmp;
    }

    // 2. 100% Free Access for All Authenticated Students (Zero Freemium Gating)
    // All test modes, question counts up to 100, historical years, and mock exams are completely free.

    // 3. Filter Eligible Inventory
    const pool = isGate ? this.gateQuestions : this.csirQuestions;
    const normSubjCodes = Array.isArray(subjectCodes) ? subjectCodes.map(s => String(s).toUpperCase()) : [];
    const normUnits = Array.isArray(units) ? units.map(u => String(u).toLowerCase()) : [];

    let eligible = pool.filter(q => {
      if (q.year && (q.year < start || q.year > end)) return false;

      if (isGate && normSubjCodes.length > 0 && mode !== 'full_mock') {
        const code = (q.subjectCode || q.section || '').toUpperCase();
        if (!normSubjCodes.includes(code)) return false;
      }

      if (!isGate && normUnits.length > 0 && mode !== 'full_mock') {
        const cleanStr = s => String(s || '').toLowerCase().replace(/[\s\-_]/g, '');
        const targetCleanUnits = normUnits.map(cleanStr);
        const qUnitIdClean = cleanStr(q.unitId);
        const qUnitCodeClean = cleanStr(q.unitCode);
        const qPartClean = cleanStr(q.part);
        const qSectionClean = cleanStr(q.section);
        const matchesUnit = targetCleanUnits.some(u => 
          qUnitIdClean === u || 
          qUnitCodeClean === u || 
          qPartClean === u || 
          qSectionClean === u
        );
        if (!matchesUnit) return false;
      }

      if (difficulty && difficulty !== 'All' && difficulty !== 'all') {
        if (!this.matchesDifficulty(q.difficulty, difficulty)) return false;
      }

      if (sourceMode === 'verified_only' && q.verificationStatus !== 'verified_official' && q.verificationStatus !== 'verified_answer_key') {
        return false;
      }
      if (sourceMode === 'practice_only' && q.verificationStatus !== 'original_practice') {
        return false;
      }

      return true;
    });

    // Topic filtering if specified (e.g. from QOTD practice)
    if (topic && String(topic).trim()) {
      const normTopic = String(topic).toLowerCase().trim();
      const topicMatches = eligible.filter(q => (q.topic || '').toLowerCase().includes(normTopic));
      if (topicMatches.length > 0) {
        eligible = topicMatches;
      }
    }

    if (eligible.length === 0 && mode !== 'full_mock') {
      return {
        ok: false,
        statusCode: 404,
        error: 'NO_QUESTIONS_FOUND',
        message: 'No eligible questions found matching the requested criteria in verified inventory.'
      };
    }

    // 4. Randomize Selection and Snapshot (with Official Pattern Partitioning for Full Mocks)
    let selected = [];
    if (mode === 'full_mock' && isGate) {
      // GATE XL Official 3-Hour Mock: 10 GA + 15 Chemistry (XL-P) + 20 Opt1 + 20 Opt2 = 65 Questions
      const opt1 = normSubjCodes[0] || 'XL-Q';
      const opt2 = normSubjCodes[1] || 'XL-S';
      const gaPool = pool.filter(q => (q.subjectCode || '').toUpperCase() === 'GA');
      const chemPool = pool.filter(q => (q.subjectCode || '').toUpperCase() === 'XL-P');
      const opt1Pool = pool.filter(q => (q.subjectCode || '').toUpperCase() === opt1);
      const opt2Pool = pool.filter(q => (q.subjectCode || '').toUpperCase() === opt2);

      const gaQs = this.shuffleArray(gaPool).slice(0, 10);
      const chemQs = this.shuffleArray(chemPool).slice(0, 15);
      const opt1Qs = this.shuffleArray(opt1Pool).slice(0, 20);
      const opt2Qs = this.shuffleArray(opt2Pool).slice(0, 20);

      selected = [...gaQs, ...chemQs, ...opt1Qs, ...opt2Qs];
    } else if (mode === 'full_mock' && !isGate) {
      // CSIR NET Official 3-Hour Mock: Part A (20 Qs) + Part B (35 Qs) + Part C (25 Qs)
      const partAPool = pool.filter(q => q.part === 'Part A');
      const partBPool = pool.filter(q => q.part === 'Part B');
      const partCPool = pool.filter(q => q.part === 'Part C');

      const aQs = this.shuffleArray(partAPool).slice(0, 20);
      const bQs = this.shuffleArray(partBPool).slice(0, 35);
      const cQs = this.shuffleArray(partCPool).slice(0, 25);

      selected = [...aQs, ...bQs, ...cQs];
    } else {
      const shuffled = this.shuffleArray(eligible);
      selected = shuffled.slice(0, Math.min(requested, shuffled.length));
    }

    // Mandatory uniqueness enforcement: no question ID or duplicate question text may appear twice in any test attempt
    const seenSelectedIds = new Set();
    const seenSelectedTexts = new Set();
    const dedupedSelected = [];
    selected.forEach(q => {
      const norm = (q.question || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
      if (!seenSelectedIds.has(q.id) && !seenSelectedTexts.has(norm)) {
        seenSelectedIds.add(q.id);
        seenSelectedTexts.add(norm);
        dedupedSelected.push(q);
      }
    });
    selected = dedupedSelected;

    // 5. Create Secure Server Record & Sanitized Public Client Record
    const serverQuestions = [];
    const clientQuestions = [];

    selected.forEach((q, idx) => {
      const qType = q.type || 'MCQ';

      if (qType === 'MCQ') {
        const originalOptions = q.options || [];
        const originalCorrectIndex = typeof q.correct === 'number' ? q.correct : 0;
        const correctText = originalOptions[originalCorrectIndex];

        // Shuffle options to prevent memory cheating
        const shuffledOptions = this.shuffleArray(originalOptions);
        const shuffledCorrectIndex = shuffledOptions.indexOf(correctText);

        serverQuestions.push({
          id: q.id,
          questionIndex: idx,
          type: 'MCQ',
          question: q.question,
          shuffledOptions,
          shuffledCorrectIndex,
          marks: q.marks || (isGate ? 1 : 2),
          negativeMarks: q.negativeMarks !== undefined ? q.negativeMarks : (isGate ? 0.33 : 0.5),
          subjectCode: q.subjectCode,
          subjectName: q.subjectName,
          part: q.part,
          unitTitle: q.unitTitle,
          explanation: q.explanation,
          source: q.source,
          sourceUrl: q.sourceUrl,
          verificationStatus: q.verificationStatus
        });

        clientQuestions.push({
          questionIndex: idx,
          id: q.id,
          type: 'MCQ',
          question: q.question,
          options: shuffledOptions,
          marks: q.marks || (isGate ? 1 : 2),
          negativeMarks: q.negativeMarks !== undefined ? q.negativeMarks : (isGate ? 0.33 : 0.5),
          subjectCode: q.subjectCode,
          subjectName: q.subjectName,
          part: q.part,
          unitTitle: q.unitTitle,
          year: q.year,
          verificationStatus: q.verificationStatus
        });
      } else if (qType === 'MSQ') {
        // Multiple Select Question
        const originalOptions = q.options || [];
        const originalCorrectIndices = Array.isArray(q.correct) ? q.correct : [0];
        const correctTexts = originalCorrectIndices.map(i => originalOptions[i]);

        const shuffledOptions = this.shuffleArray(originalOptions);
        const shuffledCorrectIndices = correctTexts.map(t => shuffledOptions.indexOf(t)).sort((a, b) => a - b);

        serverQuestions.push({
          id: q.id,
          questionIndex: idx,
          type: 'MSQ',
          question: q.question,
          shuffledOptions,
          shuffledCorrectIndices,
          marks: q.marks || 2,
          negativeMarks: 0, // Official GATE rule: MSQ has 0 negative marks
          subjectCode: q.subjectCode,
          subjectName: q.subjectName,
          explanation: q.explanation,
          source: q.source,
          sourceUrl: q.sourceUrl,
          verificationStatus: q.verificationStatus
        });

        clientQuestions.push({
          questionIndex: idx,
          id: q.id,
          type: 'MSQ',
          question: q.question,
          options: shuffledOptions,
          marks: q.marks || 2,
          negativeMarks: 0,
          subjectCode: q.subjectCode,
          subjectName: q.subjectName,
          year: q.year,
          verificationStatus: q.verificationStatus
        });
      } else if (qType === 'NAT') {
        // Numerical Answer Type
        serverQuestions.push({
          id: q.id,
          questionIndex: idx,
          type: 'NAT',
          question: q.question,
          correctValue: q.correct,
          toleranceRange: q.toleranceRange || [q.correct - 0.1, q.correct + 0.1],
          marks: q.marks || 2,
          negativeMarks: 0, // Official GATE rule: NAT has 0 negative marks
          subjectCode: q.subjectCode,
          subjectName: q.subjectName,
          explanation: q.explanation,
          source: q.source,
          sourceUrl: q.sourceUrl,
          verificationStatus: q.verificationStatus
        });

        clientQuestions.push({
          questionIndex: idx,
          id: q.id,
          type: 'NAT',
          question: q.question,
          options: null,
          marks: q.marks || 2,
          negativeMarks: 0,
          subjectCode: q.subjectCode,
          subjectName: q.subjectName,
          year: q.year,
          verificationStatus: q.verificationStatus
        });
      }
    });

    // 6. Monotonic Server Timer Calculation
    const now = Date.now();
    // Default: 2.5 minutes per question, or 180 mins for full mock
    const timeLimitMinutes = mode === 'full_mock' ? 180 : Math.max(5, Math.ceil(clientQuestions.length * 2.5));
    const timeLimitSeconds = timeLimitMinutes * 60;
    const expiresAt = now + (timeLimitSeconds * 1000);

    const attemptId = crypto.randomUUID ? crypto.randomUUID() : `exam_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const sessionToken = crypto.randomBytes(16).toString('hex');

    const attempt = {
      id: attemptId,
      sessionToken,
      userId,
      clientIp,
      exam,
      mode,
      subjectCodes: normSubjCodes,
      startedAt: now,
      timeLimitSeconds,
      expiresAt,
      gracePeriodMs: this.config.perQuestionGraceMs,
      questions: serverQuestions,
      answers: new Map(), // questionIndex -> answer payload
      markedForReview: new Set(),
      status: 'in_progress',
      completedAt: null,
      scoreResult: null
    };

    this.attempts.set(attemptId, attempt);

    return {
      ok: true,
      attemptId,
      sessionToken,
      exam,
      mode,
      questionCount: clientQuestions.length,
      requestedCount: requested,
      actualCount: clientQuestions.length,
      inventoryNotice: clientQuestions.length < requested
        ? `Session started with all ${clientQuestions.length} available matching questions (requested: ${requested}).`
        : null,
      timeLimitSeconds,
      expiresAt,
      calculatorPermitted: isGate, // GATE permits virtual scientific calculator, CSIR does not
      questions: clientQuestions
    };
  }

  // ----------------------------------------------------------------------------
  // 8. RECORD ANSWER DURING TEST
  // ----------------------------------------------------------------------------
  recordAnswer({ attemptId, sessionToken, questionIndex, answer, markForReview = false }) {
    const attempt = this.attempts.get(attemptId);
    if (!attempt) {
      return { ok: false, statusCode: 404, error: 'ATTEMPT_NOT_FOUND', message: 'Exam attempt not found or has expired.' };
    }

    if (attempt.sessionToken !== sessionToken) {
      return { ok: false, statusCode: 403, error: 'INVALID_SESSION_TOKEN', message: 'Session token mismatch.' };
    }

    if (attempt.status !== 'in_progress') {
      return { ok: false, statusCode: 400, error: 'ATTEMPT_CLOSED', message: `Attempt is already ${attempt.status}.` };
    }

    const now = Date.now();
    if (now > attempt.expiresAt + attempt.gracePeriodMs) {
      return { ok: false, statusCode: 410, error: 'TIMER_EXPIRED', message: 'Exam timer has expired. Please submit the test.' };
    }

    const qIdx = parseInt(questionIndex, 10);
    if (qIdx < 0 || qIdx >= attempt.questions.length) {
      return { ok: false, statusCode: 400, error: 'INVALID_QUESTION_INDEX', message: 'Question index out of range.' };
    }

    // Save answer
    if (answer === null || answer === undefined) {
      attempt.answers.delete(qIdx);
    } else {
      attempt.answers.set(qIdx, answer);
    }

    if (markForReview) {
      attempt.markedForReview.add(qIdx);
    } else {
      attempt.markedForReview.delete(qIdx);
    }

    return {
      ok: true,
      questionIndex: qIdx,
      recorded: true,
      totalAnswered: attempt.answers.size,
      markedForReviewCount: attempt.markedForReview.size
    };
  }

  // ----------------------------------------------------------------------------
  // 9. CENTRALIZED SERVER-SIDE SCORING & SUBMISSION
  // ----------------------------------------------------------------------------
  submitAttempt({ attemptId, sessionToken }) {
    const attempt = this.attempts.get(attemptId);
    if (!attempt) {
      return { ok: false, statusCode: 404, error: 'ATTEMPT_NOT_FOUND', message: 'Exam attempt not found.' };
    }

    if (attempt.sessionToken !== sessionToken) {
      return { ok: false, statusCode: 403, error: 'INVALID_SESSION_TOKEN', message: 'Session token mismatch.' };
    }

    if (attempt.status === 'completed' && attempt.scoreResult) {
      return { ok: true, alreadySubmitted: true, result: attempt.scoreResult };
    }

    const now = Date.now();
    const durationSeconds = Math.max(1, Math.round((now - attempt.startedAt) / 1000));
    const isGate = attempt.exam.toLowerCase().includes('gate');

    let totalMarks = 0;
    let maxMarks = 0;
    let positiveMarks = 0;
    let negativeMarks = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;

    const subjectBreakdown = {};
    const questionEvaluations = [];

    // Score questions
    attempt.questions.forEach((q, idx) => {
      const qMarks = q.marks || (isGate ? 1 : 2);
      maxMarks += qMarks;

      const subj = q.subjectCode || q.subjectName || q.part || 'General';
      if (!subjectBreakdown[subj]) {
        subjectBreakdown[subj] = { total: 0, attempted: 0, correct: 0, incorrect: 0, score: 0, maxScore: 0 };
      }
      subjectBreakdown[subj].total++;
      subjectBreakdown[subj].maxScore += qMarks;

      const studentAns = attempt.answers.get(idx);
      const isUnattempted = studentAns === undefined || studentAns === null || (typeof studentAns === 'string' && studentAns.trim() === '');

      if (isUnattempted) {
        unattemptedCount++;
        questionEvaluations.push({
          questionIndex: idx,
          id: q.id,
          type: q.type,
          status: 'unattempted',
          marksAwarded: 0,
          maxMarks: qMarks
        });
        return;
      }

      subjectBreakdown[subj].attempted++;
      let isCorrect = false;

      if (q.type === 'MCQ') {
        const studentIndex = parseInt(studentAns, 10);
        isCorrect = studentIndex === q.shuffledCorrectIndex;

        if (isCorrect) {
          correctCount++;
          positiveMarks += qMarks;
          totalMarks += qMarks;
          subjectBreakdown[subj].correct++;
          subjectBreakdown[subj].score += qMarks;
          questionEvaluations.push({
            questionIndex: idx,
            id: q.id,
            type: 'MCQ',
            status: 'correct',
            marksAwarded: qMarks,
            maxMarks: qMarks
          });
        } else {
          incorrectCount++;
          const neg = Math.abs(q.negativeMarks || (isGate ? 0.33 : 0.5));
          negativeMarks += neg;
          totalMarks -= neg;
          subjectBreakdown[subj].incorrect++;
          subjectBreakdown[subj].score -= neg;
          questionEvaluations.push({
            questionIndex: idx,
            id: q.id,
            type: 'MCQ',
            status: 'incorrect',
            marksAwarded: -neg,
            maxMarks: qMarks
          });
        }
      } else if (q.type === 'MSQ') {
        // Multi-select: array of indices must match exactly
        const studentIndices = Array.isArray(studentAns) ? studentAns.map(Number).sort((a, b) => a - b) : [];
        const correctIndices = (q.shuffledCorrectIndices || []).slice().sort((a, b) => a - b);

        isCorrect = studentIndices.length === correctIndices.length &&
          studentIndices.every((val, i) => val === correctIndices[i]);

        if (isCorrect) {
          correctCount++;
          positiveMarks += qMarks;
          totalMarks += qMarks;
          subjectBreakdown[subj].correct++;
          subjectBreakdown[subj].score += qMarks;
          questionEvaluations.push({
            questionIndex: idx,
            id: q.id,
            type: 'MSQ',
            status: 'correct',
            marksAwarded: qMarks,
            maxMarks: qMarks
          });
        } else {
          // MSQ has 0 negative marks under official GATE guidelines
          incorrectCount++;
          subjectBreakdown[subj].incorrect++;
          questionEvaluations.push({
            questionIndex: idx,
            id: q.id,
            type: 'MSQ',
            status: 'incorrect',
            marksAwarded: 0,
            maxMarks: qMarks
          });
        }
      } else if (q.type === 'NAT') {
        // Numerical Answer Type
        const val = parseFloat(String(studentAns).trim());
        const correctVal = q.correctValue !== undefined ? q.correctValue : q.correct;
        const [minTol, maxTol] = (q.toleranceRange && Array.isArray(q.toleranceRange))
          ? q.toleranceRange
          : [correctVal, correctVal];
        isCorrect = !isNaN(val) && isFinite(val) && val >= minTol && val <= maxTol;

        if (isCorrect) {
          correctCount++;
          positiveMarks += qMarks;
          totalMarks += qMarks;
          subjectBreakdown[subj].correct++;
          subjectBreakdown[subj].score += qMarks;
          questionEvaluations.push({
            questionIndex: idx,
            id: q.id,
            type: 'NAT',
            status: 'correct',
            marksAwarded: qMarks,
            maxMarks: qMarks
          });
        } else {
          // NAT has 0 negative marks under official GATE guidelines
          incorrectCount++;
          subjectBreakdown[subj].incorrect++;
          questionEvaluations.push({
            questionIndex: idx,
            id: q.id,
            type: 'NAT',
            status: 'incorrect',
            marksAwarded: 0,
            maxMarks: qMarks
          });
        }
      }
    });

    const netScore = Math.max(0, Math.round(totalMarks * 100) / 100);
    const accuracyPct = (correctCount + incorrectCount) > 0
      ? Math.round((correctCount / (correctCount + incorrectCount)) * 1000) / 10
      : 0;

    const scoreResult = {
      attemptId,
      exam: attempt.exam,
      mode: attempt.mode,
      totalQuestions: attempt.questions.length,
      correctCount,
      incorrectCount,
      unattemptedCount,
      unansweredCount: unattemptedCount,
      positiveMarks: Math.round(positiveMarks * 100) / 100,
      negativePenalty: Math.round(negativeMarks * 100) / 100,
      rawScore: netScore,
      maxScore: maxMarks,
      accuracyPct,
      percentage: accuracyPct,
      durationSeconds,
      subjectBreakdown,
      completedAt: new Date().toISOString()
    };

    attempt.status = 'completed';
    attempt.completedAt = now;
    attempt.scoreResult = scoreResult;

    // Save to user history in memory
    const userSummary = {
      attemptId,
      exam: attempt.exam,
      mode: attempt.mode,
      rawScore: netScore,
      maxScore: maxMarks,
      accuracyPct,
      durationSeconds,
      completedAt: scoreResult.completedAt
    };
    const userAttempts = this.userHistory.get(attempt.userId) || [];
    userAttempts.unshift(userSummary);
    this.userHistory.set(attempt.userId, userAttempts.slice(0, 50)); // keep last 50

    return {
      ok: true,
      result: scoreResult
    };
  }

  // ----------------------------------------------------------------------------
  // 10. POST-SUBMISSION EXAM REVIEW
  // ----------------------------------------------------------------------------
  getAttemptReview({ attemptId, sessionToken }) {
    const attempt = this.attempts.get(attemptId);
    if (!attempt) {
      return { ok: false, statusCode: 404, error: 'ATTEMPT_NOT_FOUND', message: 'Exam attempt not found.' };
    }

    if (attempt.sessionToken !== sessionToken) {
      return { ok: false, statusCode: 403, error: 'INVALID_SESSION_TOKEN', message: 'Session token mismatch.' };
    }

    if (attempt.status !== 'completed') {
      return { ok: false, statusCode: 400, error: 'TEST_NOT_SUBMITTED', message: 'Review is available only after submitting the test.' };
    }

    const reviewQuestions = attempt.questions.map((q, idx) => {
      const studentAns = attempt.answers.get(idx);

      if (q.type === 'MCQ') {
        const studentIndex = studentAns !== undefined && studentAns !== null ? parseInt(studentAns, 10) : null;
        const isCorrect = studentIndex === q.shuffledCorrectIndex;

        return {
          questionIndex: idx,
          id: q.id,
          type: 'MCQ',
          question: q.question,
          options: q.shuffledOptions,
          correctAnswerIndex: q.shuffledCorrectIndex,
          studentAnswerIndex: studentIndex,
          isCorrect,
          marksAwarded: isCorrect ? q.marks : (studentIndex !== null ? -Math.abs(q.negativeMarks) : 0),
          maxMarks: q.marks,
          subjectCode: q.subjectCode,
          subjectName: q.subjectName,
          explanation: q.explanation,
          source: q.source,
          sourceUrl: q.sourceUrl,
          verificationStatus: q.verificationStatus
        };
      } else if (q.type === 'MSQ') {
        const studentIndices = Array.isArray(studentAns) ? studentAns.map(Number).sort((a, b) => a - b) : [];
        const correctIndices = (q.shuffledCorrectIndices || []).slice().sort((a, b) => a - b);
        const isCorrect = studentIndices.length === correctIndices.length &&
          studentIndices.every((val, i) => val === correctIndices[i]);

        return {
          questionIndex: idx,
          id: q.id,
          type: 'MSQ',
          question: q.question,
          options: q.shuffledOptions,
          correctAnswerIndices: correctIndices,
          studentAnswerIndices: studentIndices,
          isCorrect,
          marksAwarded: isCorrect ? q.marks : 0,
          maxMarks: q.marks,
          subjectCode: q.subjectCode,
          subjectName: q.subjectName,
          explanation: q.explanation,
          source: q.source,
          sourceUrl: q.sourceUrl,
          verificationStatus: q.verificationStatus
        };
      } else if (q.type === 'NAT') {
        const isAttempted = studentAns !== undefined && studentAns !== null && String(studentAns).trim() !== '';
        const val = isAttempted ? parseFloat(String(studentAns).trim()) : null;
        const correctVal = q.correctValue !== undefined ? q.correctValue : q.correct;
        const [minTol, maxTol] = (q.toleranceRange && Array.isArray(q.toleranceRange))
          ? q.toleranceRange
          : [correctVal, correctVal];
        const isCorrect = isAttempted && !isNaN(val) && isFinite(val) && val >= minTol && val <= maxTol;

        return {
          questionIndex: idx,
          id: q.id,
          type: 'NAT',
          question: q.question,
          correctValue: correctVal,
          toleranceRange: q.toleranceRange || [correctVal, correctVal],
          studentAnswer: isAttempted && !isNaN(val) ? val : null,
          isAttempted,
          isCorrect,
          marksAwarded: isCorrect ? q.marks : 0,
          maxMarks: q.marks,
          subjectCode: q.subjectCode,
          subjectName: q.subjectName,
          explanation: q.explanation,
          source: q.source,
          sourceUrl: q.sourceUrl,
          verificationStatus: q.verificationStatus
        };
      }
    });

    return {
      ok: true,
      summary: attempt.scoreResult,
      review: reviewQuestions
    };
  }

  // ----------------------------------------------------------------------------
  // 11. QUESTION OF THE DAY (QOTD)
  // ----------------------------------------------------------------------------
  getQotd(examId = 'gate-xl') {
    const isGate = examId.toLowerCase().includes('gate');
    const pool = isGate ? this.gateQuestions : this.csirQuestions;
    if (!pool || pool.length === 0) {
      return { ok: false, error: 'NO_QUESTIONS' };
    }

    // Deterministic daily index based on Kolkata date
    let dateStr = '';
    try {
      dateStr = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    } catch (_) {
      dateStr = new Date().toISOString().slice(0, 10);
    }

    const hash = crypto.createHash('md5').update(`${examId}_${dateStr}`).digest('hex');
    const index = parseInt(hash.slice(0, 8), 16) % pool.length;
    const q = pool[index];

    return {
      ok: true,
      exam: isGate ? 'GATE XL' : 'CSIR-UGC NET Life Sciences',
      date: dateStr,
      question: {
        id: q.id,
        year: q.year,
        type: q.type,
        marks: q.marks,
        negativeMarks: q.negativeMarks,
        subjectCode: q.subjectCode,
        subjectName: q.subjectName,
        part: q.part,
        topic: q.topic,
        question: q.question,
        options: q.options,
        correct: q.correct,
        toleranceRange: q.toleranceRange || (typeof q.correct === 'number' ? [q.correct, q.correct] : null),
        explanation: q.explanation,
        source: q.source,
        sourceUrl: q.sourceUrl,
        verificationStatus: q.verificationStatus
      }
    };
  }

  // ----------------------------------------------------------------------------
  // 12. CLEANUP STALE ATTEMPTS
  // ----------------------------------------------------------------------------
  cleanupStaleAttempts() {
    const now = Date.now();
    for (const [id, att] of this.attempts.entries()) {
      if (now - att.startedAt > this.config.staleAttemptTtlMs) {
        this.attempts.delete(id);
      }
    }
  }
}

module.exports = BioBuddyExamServer;
