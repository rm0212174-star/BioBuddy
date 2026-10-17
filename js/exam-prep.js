/**
 * ==============================================================================
 * BioBuddy - GATE XL & CSIR-UGC NET Life Sciences Exam Preparation Controller
 * File: js/exam-prep.js
 * 
 * Manages:
 * 1. Exam Preparation Dashboard & Mode Switching (GATE XL vs CSIR NET).
 * 2. Independent Subject Selection (XL-Q, XL-R, XL-S, XL-T, XL-U) & Custom Combinations.
 * 3. Modern 9-Step Guided Custom Test Generator Wizard with Real Inventory Audit.
 * 4. Missing-Inventory & Missing-Years Smart Resolution Paths & Actionable Alerts.
 * 5. Full Real-Time Test Arena (Monotonic Timers, MCQ/MSQ/NAT, Question Palette, Mark-for-Review).
 * 6. Scientific Calculator Integration (Permitted in GATE XL, Disabled in CSIR NET).
 * 7. Server-Side Scored Results, Topic Breakdown & Explanatory Answer Key Review.
 * 8. Daily Question of the Day (QOTD) with Reveal Answer & Scientific Explanation.
 * 9. Freemium Gating & Transparent Upgrade Modals.
 * ==============================================================================
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(root);
  } else {
    root.BioBuddyExamPrep = factory(root);
    if (!root.BioBuddyExamPrepInstance) {
      root.BioBuddyExamPrepInstance = new root.BioBuddyExamPrep();
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  class ExamPreparationController {
    constructor() {
      this.activeExam = 'gate-xl'; // 'gate-xl' or 'csir-net'
      this.currentMode = 'dashboard'; // 'dashboard', 'wizard', 'arena', 'results'
      this.syllabusData = null;
      this.inventoryData = null;
      this.activeAttempt = null;
      this.currentQuestionIdx = 0;
      this.calculator = null;
      this.timerInterval = null;
      this.qotdData = null;
      this.isSubmitting = false;
      this.qotdAnswerRevealed = false;

      // Multi-select state for GATE XL subjects on dashboard
      this.selectedGateSubjects = new Set(['XL-S']);

      // 9-Step Wizard State
      this.wizardCurrentStep = 1; // 1 to 9
      this.wizardState = {
        exam: 'gate-xl',
        mode: 'subject_wise',
        subjectCodes: ['XL-S'],
        units: ['Unit 1'],
        questionCount: 10,
        yearStart: 2023,
        yearEnd: 2024,
        difficulty: 'All',
        sourceMode: 'verified_only'
      };
      this.wizardPreviewData = null;
      this.isLoadingPreview = false;
      this._initialized = false;
    }

    mount(container, payload) {
      if (!this._initialized) {
        this.init();
        this._initialized = true;
      }
      if (payload) {
        if (typeof payload === 'string' && payload.includes('csir')) {
          this.switchExam('csir-net');
        } else if (typeof payload === 'string' && payload.includes('gate')) {
          this.switchExam('gate-xl');
        }
      }
      this.render();
    }

    init() {
      if (typeof document === 'undefined') return;

      // Initialize Scientific Calculator
      if (typeof root.BioBuddyScientificCalculator === 'function') {
        this.calculator = new root.BioBuddyScientificCalculator('examPrepScientificCalculator');
        this.calculator.init();
      }

      this.fetchSyllabus();
      this.fetchAvailability();
      this.fetchQotd();
    }

    async fetchSyllabus() {
      try {
        const res = await fetch(`/api/exams/${this.activeExam}/syllabus`);
        if (res.ok) {
          const data = await res.json();
          this.syllabusData = data.exam;
          this.render();
        }
      } catch (err) {
        console.warn('[ExamPrep] Error fetching syllabus:', err.message);
      }
    }

    async fetchAvailability() {
      try {
        const res = await fetch(`/api/exams/${this.activeExam}/questions/availability`);
        if (res.ok) {
          this.inventoryData = await res.json();
          this.render();
        }
      } catch (_) {}
    }

    async fetchQotd() {
      try {
        const res = await fetch(`/api/exams/qotd?exam=${this.activeExam}`);
        if (res.ok) {
          const data = await res.json();
          if (data.ok) {
            this.qotdData = data.question;
            this.qotdAnswerRevealed = false;
            this.renderQotd();
          }
        }
      } catch (_) {}
    }

    switchExam(examId) {
      if (examId !== 'gate-xl' && examId !== 'csir-net') return;
      this.activeExam = examId;
      this.wizardState.exam = examId;
      if (examId === 'gate-xl') {
        this.wizardState.subjectCodes = Array.from(this.selectedGateSubjects);
        if (this.wizardState.subjectCodes.length === 0) this.wizardState.subjectCodes = ['XL-S'];
      } else {
        this.wizardState.units = ['Unit 1'];
      }
      this.currentMode = 'dashboard';
      this.fetchSyllabus();
      this.fetchAvailability();
      this.fetchQotd();
    }

    // --------------------------------------------------------------------------
    // MAIN RENDER DISPATCHER
    // --------------------------------------------------------------------------
    render() {
      const container = document.getElementById('view-exam-prep');
      if (!container) return;

      if (this.currentMode === 'arena' && this.activeAttempt) {
        this.renderArena(container);
      } else if (this.currentMode === 'results' && this.lastResult) {
        this.renderResults(container);
      } else if (this.currentMode === 'wizard') {
        this.renderWizard(container);
      } else {
        this.renderDashboard(container);
      }
    }

    // --------------------------------------------------------------------------
    // VIEW 1: EXAM HUB DASHBOARD
    // --------------------------------------------------------------------------
    renderDashboard(container) {
      const isGate = this.activeExam === 'gate-xl';
      const spec = this.syllabusData || {};
      const inv = this.inventoryData || {};
      const verifiedCount = inv.verifiedCount || (isGate ? 19 : 11);

      container.innerHTML = `
        <div class="exam-prep-wrapper">
          <!-- Top Header Strip & Breadcrumb -->
          <header class="exam-header-strip">
            <div class="exam-title-block">
              <div class="exam-badge-tag">
                <span class="badge-icon" data-lucide="graduation-cap"></span>
                <span>National Examination Preparation Center</span>
              </div>
              <h1 class="exam-page-title">Exam Preparation Center</h1>
              <p class="exam-page-subtitle">Prepare smarter for GATE XL and CSIR-UGC NET Life Sciences with verified PYQs, custom tests &amp; mock exams</p>
            </div>

            <!-- Sleek Exam Switcher Tabs -->
            <div class="exam-tab-toggle" role="tablist" aria-label="Select Target Examination">
              <button type="button" class="exam-toggle-btn ${isGate ? 'active' : ''}" id="toggleGateBtn" role="tab" aria-selected="${isGate}">
                <span data-lucide="award" class="tab-btn-icon"></span>
                <span class="tab-btn-label">GATE XL (Life Sciences)</span>
                ${isGate ? '<span class="tab-active-indicator"></span>' : ''}
              </button>
              <button type="button" class="exam-toggle-btn ${!isGate ? 'active' : ''}" id="toggleCsirBtn" role="tab" aria-selected="${!isGate}">
                <span data-lucide="book-check" class="tab-btn-icon"></span>
                <span class="tab-btn-label">CSIR-UGC NET Life Sciences</span>
                ${!isGate ? '<span class="tab-active-indicator"></span>' : ''}
              </button>
            </div>
          </header>

          <!-- Compact Official Exam Hero Banner -->
          <section class="exam-hero-card ${isGate ? 'exam-theme-gate' : 'exam-theme-csir'}" aria-labelledby="examHeroTitle">
            <div class="exam-hero-content">
              <div class="exam-hero-meta">
                <span class="hero-chip-pill">
                  <span data-lucide="shield-check" class="chip-icon"></span>
                  ${isGate ? 'IIT / IISc Benchmark Standard' : 'NTA / CSIR HRDG Benchmark Standard'}
                </span>
                <span class="hero-chip-pill">
                  <span data-lucide="clock" class="chip-icon"></span>
                  Duration: ${spec.durationMinutes || 180} Mins
                </span>
                <span class="hero-chip-pill">
                  <span data-lucide="target" class="chip-icon"></span>
                  Total Marks: ${spec.totalMarks || (isGate ? 100 : 200)}
                </span>
                <span class="hero-chip-pill ${spec.calculatorPermitted ? 'chip-calc-allowed' : 'chip-calc-none'}">
                  <span data-lucide="${spec.calculatorPermitted ? 'calculator' : 'ban'}" class="chip-icon"></span>
                  ${spec.calculatorPermitted ? 'Virtual Calculator Permitted' : 'Calculator Not Allowed'}
                </span>
                <span class="hero-chip-pill chip-verified-count">
                  <span data-lucide="database" class="chip-icon"></span>
                  ${verifiedCount} Verified PYQs Live in Library
                </span>
              </div>

              <h2 class="exam-hero-title" id="examHeroTitle">${spec.name || (isGate ? 'GATE Life Sciences (XL)' : 'CSIR-UGC NET Life Sciences')}</h2>
              
              <p class="exam-hero-desc">
                ${isGate
                  ? 'Comprehensive preparation for Graduate Aptitude Test in Engineering (GATE XL). Practice compulsory General Aptitude (15 marks), Chemistry XL-P (25 marks), and 5 optional sections (XL-Q Biochemistry, XL-R Botany, XL-S Microbiology, XL-T Zoology, XL-U Food Technology) with GATE scientific calculator.'
                  : 'Rigorous preparation for Joint CSIR-UGC NET Life Sciences mapped to all 13 official syllabus units across Part A (General Science & Aptitude), Part B (Core Subject MCQs), and Part C (Higher-Order Analytical Problem Solving) with official 25% negative marking rules.'
                }
              </p>

              <div class="exam-hero-links">
                <a href="${spec.syllabusUrl || 'https://gate2025.iitr.ac.in/'}" target="_blank" rel="noopener noreferrer" class="exam-official-link" title="Open Official Exam Syllabus">
                  <span data-lucide="external-link" class="btn-icon"></span> Official Syllabus
                </a>
                <a href="${spec.downloadUrl || spec.portalUrl || spec.bulletinUrl || 'https://gate2025.iitr.ac.in/'}" target="_blank" rel="noopener noreferrer" class="exam-official-link" title="Official Question Papers and Answer Keys">
                  <span data-lucide="file-text" class="btn-icon"></span> Official Question Papers &amp; Keys
                </a>
                <button type="button" class="btn btn-primary btn-hero-builder" id="startCustomTestBtn">
                  <span data-lucide="sliders" class="btn-icon"></span> Launch Custom Test Builder &rarr;
                </button>
              </div>
            </div>
          </section>

          <!-- Daily Question of the Day (QOTD) Widget -->
          <section class="exam-qotd-container" id="examQotdSection" aria-label="Daily Question of the Day">
            <!-- Populated by renderQotd() -->
          </section>

          <!-- Subjects / Units Section -->
          ${isGate ? this.renderGateSubjectCards() : this.renderCsirUnitCards()}

          <!-- Preparation Modes & Simulators Grid -->
          <section class="exam-modes-section" aria-labelledby="examModesTitle">
            <div class="section-title-row">
              <div>
                <h2 class="exam-section-heading" id="examModesTitle">Preparation Modes &amp; Simulators</h2>
                <p class="exam-section-sub">Choose from focused single-subject practice, multi-subject custom combinations, or full official 3-hour mocks.</p>
              </div>
            </div>

            <div class="exam-modes-grid">
              <!-- Mode 1: Custom Multi-Subject Practice -->
              <div class="exam-mode-card" id="modeCardCustomPractice">
                <div class="mode-icon-wrapper mode-icon-indigo">
                  <span data-lucide="layers" class="mode-card-icon"></span>
                </div>
                <div class="mode-card-body">
                  <div class="mode-card-badge badge-indigo">Custom Practice</div>
                  <h3 class="mode-card-title">${isGate ? 'Multi-Subject Combination' : 'Multi-Unit Topic Practice'}</h3>
                  <p class="mode-card-text">
                    ${isGate
                      ? 'Combine any available XL subjects (e.g. Microbiology + Biochemistry or Botany + Zoology) with custom question counts and inclusive year ranges.'
                      : 'Select multiple syllabus units across Part A, B, and C with custom question counts, difficulty levels, and verified PYQ filters.'
                    }
                  </p>
                  <button type="button" class="btn btn-secondary btn-block" id="btnLaunchMultiSubject">
                    Configure Custom Combination &rarr;
                  </button>
                </div>
              </div>

              <!-- Mode 2: Full Exam-Pattern Mock -->
              <div class="exam-mode-card" id="modeCardFullMock">
                <div class="mode-icon-wrapper mode-icon-emerald">
                  <span data-lucide="award" class="mode-card-icon"></span>
                </div>
                <div class="mode-card-body">
                  <div class="mode-card-badge badge-emerald">Official Pattern Mock</div>
                  <h3 class="mode-card-title">${isGate ? 'Full GATE XL Mock Exam' : 'Full CSIR NET Mock Exam'}</h3>
                  <p class="mode-card-text">
                    ${isGate
                      ? '3-Hour 100-mark simulated exam following official IIT pattern: 15 marks General Aptitude + 25 marks Chemistry (XL-P) + 2 chosen optional subjects.'
                      : '3-Hour 200-mark simulated exam following NTA pattern: Part A (attempt max 15), Part B (attempt max 35), and Part C (attempt max 25) with 25% negative marking.'
                    }
                  </p>
                  <button type="button" class="btn btn-primary btn-block" id="btnLaunchFullMock">
                    Start Full 3-Hour Mock &rarr;
                  </button>
                </div>
              </div>

              <!-- Mode 3: Verified Official PYQ Practice -->
              <div class="exam-mode-card" id="modeCardPyq">
                <div class="mode-icon-wrapper mode-icon-amber">
                  <span data-lucide="check-circle" class="mode-card-icon"></span>
                </div>
                <div class="mode-card-body">
                  <div class="mode-card-badge badge-amber">Verified Historical Papers</div>
                  <h3 class="mode-card-title">Previous Year Question Bank</h3>
                  <p class="mode-card-text">
                    Practice authentic verified questions from recent cycles (2020–2024) with complete answer-key provenance, formulas, and scientific explanations.
                  </p>
                  <button type="button" class="btn btn-secondary btn-block" id="btnLaunchPyqPractice">
                    Explore Verified PYQs &rarr;
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      `;

      this.wireDashboardEvents(container);
      this.renderQotd();
      if (typeof root.lucide !== 'undefined' && root.lucide.createIcons) {
        root.lucide.createIcons({ root: container });
      }
    }

    renderGateSubjectCards() {
      const inv = this.inventoryData || {};
      const bySub = inv.bySubject || {};

      // Verified 5 optional sections for GATE XL
      const subjects = [
        {
          code: 'XL-Q',
          name: 'Biochemistry',
          icon: 'dna',
          topics: 'Enzymes, bioenergetics, metabolic pathways, molecular biology, biophysical techniques',
          verifiedCount: bySub['XL-Q'] || 4,
          examPattern: 'Section Q: 20 Qs · 30 Marks'
        },
        {
          code: 'XL-R',
          name: 'Botany',
          icon: 'sprout',
          topics: 'Plant anatomy, physiology, photosynthesis, phytohormones, genetics & transformation',
          verifiedCount: bySub['XL-R'] || 3,
          examPattern: 'Section R: 20 Qs · 30 Marks'
        },
        {
          code: 'XL-S',
          name: 'Microbiology',
          icon: 'microscope',
          topics: 'Microbial diversity, genetics, cell wall, bacteriology, virology, immunology',
          verifiedCount: bySub['XL-S'] || 6,
          examPattern: 'Section S: 20 Qs · 30 Marks'
        },
        {
          code: 'XL-T',
          name: 'Zoology',
          icon: 'activity',
          topics: 'Animal physiology, nephron kinetics, organ systems, developmental biology, genetics',
          verifiedCount: bySub['XL-T'] || 2,
          examPattern: 'Section T: 20 Qs · 30 Marks'
        },
        {
          code: 'XL-U',
          name: 'Food Technology',
          icon: 'utensils',
          topics: 'Thermal preservation, D/z/F values, 12D cook, food microbiology, food engineering',
          verifiedCount: bySub['XL-U'] || 2,
          examPattern: 'Section U: 20 Qs · 30 Marks'
        }
      ];

      const selectedCount = this.selectedGateSubjects.size;
      const selectedCodes = Array.from(this.selectedGateSubjects).sort().join(', ');

      return `
        <section class="exam-subjects-section" aria-labelledby="gateSubjectsTitle">
          <div class="section-title-row">
            <div>
              <h2 class="exam-section-heading" id="gateSubjectsTitle">GATE XL Optional Sections (Select for Custom Combination)</h2>
              <p class="exam-section-sub">Choose any section for single-subject drills or select multiple sections to practice your official GATE combination.</p>
            </div>
            ${selectedCount > 1 ? `
              <div class="multi-select-action-badge">
                <span class="badge-text">Selected: <strong>${selectedCodes}</strong> (${selectedCount} Sections)</span>
                <button type="button" class="btn btn-primary btn-sm" id="btnPracticeSelectedGate">
                  Practice Selected (${selectedCount}) &rarr;
                </button>
              </div>
            ` : ''}
          </div>

          <div class="gate-subject-cards-grid">
            ${subjects.map(s => {
              const isSelected = this.selectedGateSubjects.has(s.code);
              return `
                <div class="gate-subject-card ${isSelected ? 'selected' : ''}" data-gate-subject="${s.code}">
                  <div class="gate-subject-header">
                    <div class="gate-badge-wrap">
                      <span class="gate-code-badge">${s.code}</span>
                      <span class="gate-verified-count-tag">${s.verifiedCount} Verified PYQ${s.verifiedCount === 1 ? '' : 's'}</span>
                    </div>
                    <label class="gate-select-checkbox-label" title="Toggle selection for custom test">
                      <input type="checkbox" class="gate-card-check" data-subject-code="${s.code}" ${isSelected ? 'checked' : ''} aria-label="Select ${s.code} ${s.name}">
                      <span class="gate-checkbox-custom"></span>
                    </label>
                  </div>

                  <h3 class="gate-subject-name">${s.name}</h3>
                  <div class="gate-exam-pattern-note">${s.examPattern}</div>
                  <p class="gate-subject-desc">${s.topics}</p>

                  <div class="gate-subject-footer">
                    <button type="button" class="btn btn-secondary btn-sm btn-gate-practice" data-gate-code="${s.code}">
                      Practice ${s.code} &rarr;
                    </button>
                    <span class="gate-select-hint">${isSelected ? '✓ Selected for Custom Test' : 'Click checkbox to combine'}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }

    renderCsirUnitCards() {
      const units = (this.syllabusData && this.syllabusData.units) || [
        { code: 'Unit 1', title: 'Molecules and their Interaction Relevant to Biology', shortTitle: 'Biochemistry & Biophysics' },
        { code: 'Unit 2', title: 'Cellular Organization', shortTitle: 'Cell Biology' },
        { code: 'Unit 3', title: 'Fundamental Processes', shortTitle: 'Molecular Biology' },
        { code: 'Unit 4', title: 'Cell Communication and Cell Signaling', shortTitle: 'Immunology & Signaling' },
        { code: 'Unit 5', title: 'Developmental Biology', shortTitle: 'Development & Morphogenesis' },
        { code: 'Unit 6', title: 'System Physiology – Plant', shortTitle: 'Plant Physiology' },
        { code: 'Unit 7', title: 'System Physiology – Animal', shortTitle: 'Animal Physiology' },
        { code: 'Unit 8', title: 'Inheritance Biology', shortTitle: 'Genetics & Genomics' },
        { code: 'Unit 9', title: 'Diversity of Life Forms', shortTitle: 'Taxonomy & Biodiversity' },
        { code: 'Unit 10', title: 'Ecological Principles', shortTitle: 'Ecology & Environment' },
        { code: 'Unit 11', title: 'Evolution and Behavior', shortTitle: 'Evolutionary Biology' },
        { code: 'Unit 12', title: 'Applied Biology', shortTitle: 'Biotechnology & Applications' },
        { code: 'Unit 13', title: 'Methods in Biology', shortTitle: 'Research Methodologies' }
      ];

      return `
        <section class="exam-subjects-section" aria-labelledby="csirUnitsTitle">
          <div class="section-title-row">
            <div>
              <h2 class="exam-section-heading" id="csirUnitsTitle">CSIR NET Official Syllabus Units (13 Units)</h2>
              <p class="exam-section-sub">Practice conceptual Part B questions and analytical Part C problem-solving across all 13 official syllabus units.</p>
            </div>
          </div>
          <div class="csir-units-grid">
            ${units.map(u => `
              <div class="csir-unit-card" data-csir-unit="${u.code}">
                <div class="csir-unit-badge">${u.code}</div>
                <h3 class="csir-unit-title">${u.title}</h3>
                <span class="csir-unit-short">${u.shortTitle || ''}</span>
                <button type="button" class="btn btn-secondary btn-sm btn-csir-practice" data-unit-code="${u.code}">
                  Practice Unit &rarr;
                </button>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    renderQotd() {
      const container = document.getElementById('examQotdSection');
      if (!container) return;

      if (!this.qotdData) {
        container.innerHTML = '';
        return;
      }

      const q = this.qotdData;
      const isRevealed = this.qotdAnswerRevealed;
      const hasVerifiedProvenance = q.verificationStatus === 'verified_official';

      container.innerHTML = `
        <div class="qotd-card">
          <div class="qotd-header">
            <div class="qotd-badge-row">
              <span class="qotd-badge">
                <span data-lucide="zap" class="qotd-badge-icon"></span>
                Question of the Day
              </span>
              <span class="qotd-subject-pill">${q.subjectCode || q.subjectName || q.part || 'Life Sciences'}${q.year ? ` · ${q.year}` : ''}</span>
              ${q.marks ? `<span class="qotd-marks-pill">${q.marks} Mark${q.marks > 1 ? 's' : ''}</span>` : ''}
            </div>
            ${hasVerifiedProvenance ? `
              <span class="qotd-verified-check">
                <span data-lucide="check-check" class="check-icon"></span> Official Verified PYQ
              </span>
            ` : `
              <span class="qotd-practice-tag">Curriculum Practice</span>
            `}
          </div>

          <div class="qotd-question-statement">
            ${q.question}
          </div>

          <div class="qotd-options-list">
            ${q.options && q.options.length > 0 ? q.options.map((opt, i) => `
              <div class="qotd-option-item ${isRevealed && i === q.correct ? 'opt-revealed-correct' : ''}" data-opt-idx="${i}">
                <span class="qotd-opt-letter">${String.fromCharCode(65 + i)}</span>
                <span class="qotd-opt-text">${opt}</span>
                ${isRevealed && i === q.correct ? '<span class="qotd-key-pill">Official Key</span>' : ''}
              </div>
            `).join('') : '<p class="text-muted">Numerical Answer Type (NAT) Problem</p>'}
          </div>

          <div class="qotd-footer">
            <button type="button" class="btn btn-secondary btn-sm" id="btnRevealQotdAnswer">
              <span data-lucide="${isRevealed ? 'eye-off' : 'eye'}" class="btn-icon"></span>
              ${isRevealed ? 'Hide Answer & Explanation' : 'Reveal Answer & Explanation'}
            </button>

            <div class="qotd-explanation" id="qotdExplanationBox" style="${isRevealed ? 'display:block;' : 'display:none;'}">
              <div class="qotd-correct-banner">
                <span data-lucide="check-circle-2" class="banner-icon"></span>
                <div>
                  <strong>Correct Answer:</strong>
                  <span>${q.options ? `${String.fromCharCode(65 + q.correct)} — ${q.options[q.correct]}` : q.correct}</span>
                </div>
              </div>
              <div class="qotd-explanation-text">
                <strong>Scientific Rationale:</strong>
                <div>${window.BioBuddyScientific ? window.BioBuddyScientific.formatMarkdown(q.explanation) : `<p>${q.explanation}</p>`}</div>
              </div>
              ${q.source ? `
                <div class="qotd-source-tag">
                  <span data-lucide="bookmark" class="bio-inline-icon"></span>
                  <strong>Provenance:</strong> ${q.source}
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      `;

      const btnReveal = container.querySelector('#btnRevealQotdAnswer');
      if (btnReveal) {
        btnReveal.addEventListener('click', () => {
          this.qotdAnswerRevealed = !this.qotdAnswerRevealed;
          this.renderQotd();
        });
      }

      if (typeof root.lucide !== 'undefined' && root.lucide.createIcons) {
        root.lucide.createIcons({ root: container });
      }
    }

    wireDashboardEvents(container) {
      // Switch Exam Toggles
      const toggleGate = container.querySelector('#toggleGateBtn');
      const toggleCsir = container.querySelector('#toggleCsirBtn');
      if (toggleGate) toggleGate.addEventListener('click', () => this.switchExam('gate-xl'));
      if (toggleCsir) toggleCsir.addEventListener('click', () => this.switchExam('csir-net'));

      // Launch Custom Test Builder
      const btnCustom = container.querySelector('#startCustomTestBtn');
      if (btnCustom) btnCustom.addEventListener('click', () => this.openWizard({ step: 1 }));

      const btnMulti = container.querySelector('#btnLaunchMultiSubject');
      if (btnMulti) btnMulti.addEventListener('click', () => {
        const codes = Array.from(this.selectedGateSubjects);
        this.openWizard({
          step: 2,
          mode: 'multi_subject',
          subjectCodes: codes.length > 0 ? codes : ['XL-S', 'XL-Q']
        });
      });

      const btnMock = container.querySelector('#btnLaunchFullMock');
      if (btnMock) btnMock.addEventListener('click', () => {
        this.openWizard({
          step: 2,
          mode: 'full_mock',
          questionCount: this.activeExam === 'gate-xl' ? 65 : 75
        });
      });

      const btnPyq = container.querySelector('#btnLaunchPyqPractice');
      if (btnPyq) btnPyq.addEventListener('click', () => {
        this.openWizard({
          step: 2,
          mode: 'official_pyq',
          sourceMode: 'verified_only'
        });
      });

      // Practice Selected Multi-Subject button
      const btnSelected = container.querySelector('#btnPracticeSelectedGate');
      if (btnSelected) {
        btnSelected.addEventListener('click', () => {
          this.openWizard({
            step: 3,
            mode: 'multi_subject',
            subjectCodes: Array.from(this.selectedGateSubjects)
          });
        });
      }

      // Individual GATE subject cards practice buttons
      container.querySelectorAll('.btn-gate-practice').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const code = btn.getAttribute('data-gate-code');
          this.openWizard({ step: 3, mode: 'subject_wise', subjectCodes: [code] });
        });
      });

      // Individual GATE subject cards checkboxes (for multi-select)
      container.querySelectorAll('.gate-card-check').forEach(chk => {
        chk.addEventListener('change', (e) => {
          e.stopPropagation();
          const code = chk.getAttribute('data-subject-code');
          if (chk.checked) {
            this.selectedGateSubjects.add(code);
          } else {
            this.selectedGateSubjects.delete(code);
            // Ensure at least one subject remains
            if (this.selectedGateSubjects.size === 0) {
              this.selectedGateSubjects.add('XL-S');
            }
          }
          this.wizardState.subjectCodes = Array.from(this.selectedGateSubjects);
          this.render();
        });
      });

      // Click card itself to toggle selection
      container.querySelectorAll('.gate-subject-card').forEach(card => {
        card.addEventListener('click', (e) => {
          if (e.target.closest('button') || e.target.closest('input')) return;
          const code = card.getAttribute('data-gate-subject');
          if (this.selectedGateSubjects.has(code)) {
            this.selectedGateSubjects.delete(code);
            if (this.selectedGateSubjects.size === 0) this.selectedGateSubjects.add('XL-S');
          } else {
            this.selectedGateSubjects.add(code);
          }
          this.wizardState.subjectCodes = Array.from(this.selectedGateSubjects);
          this.render();
        });
      });

      // Individual CSIR unit buttons
      container.querySelectorAll('.btn-csir-practice').forEach(btn => {
        btn.addEventListener('click', () => {
          const code = btn.getAttribute('data-unit-code');
          this.openWizard({ step: 3, mode: 'subject_wise', units: [code] });
        });
      });
    }

    // --------------------------------------------------------------------------
    // VIEW 2: 9-STEP CUSTOM TEST BUILDER WIZARD
    // --------------------------------------------------------------------------
    openWizard(options = {}) {
      const startStep = options.step || 1;
      this.wizardCurrentStep = startStep;
      this.wizardState = {
        ...this.wizardState,
        exam: this.activeExam,
        ...options
      };
      delete this.wizardState.step;
      this.currentMode = 'wizard';
      this.render();

      if (this.wizardCurrentStep === 8 || this.wizardCurrentStep === 9) {
        this.updateWizardAvailabilityPreview();
      }
    }

    renderWizard(container) {
      const step = this.wizardCurrentStep;
      const isGate = this.wizardState.exam === 'gate-xl';

      const stepTitles = [
        'Select Exam',
        'Test Mode',
        'Subjects & Topics',
        'Question Count',
        'Year Range',
        'Difficulty',
        'Question Source',
        'Check Availability',
        'Review & Generate'
      ];

      container.innerHTML = `
        <div class="exam-wizard-wrapper">
          <!-- Wizard Top Bar -->
          <div class="wizard-top-bar">
            <button type="button" class="btn btn-secondary btn-sm" id="btnBackToDashboard">
              <span data-lucide="arrow-left" class="btn-icon"></span> Back to Exam Hub
            </button>
            <div class="wizard-title-block">
              <h2 class="wizard-main-title">Custom Test Generator Wizard</h2>
              <span class="wizard-step-counter">Step ${step} of 9 · <strong>${stepTitles[step - 1]}</strong></span>
            </div>
          </div>

          <!-- 9-Step Progress Stepper -->
          <nav class="wizard-stepper-nav" aria-label="Wizard Steps">
            <ol class="wizard-stepper-list">
              ${stepTitles.map((label, idx) => {
                const stepNum = idx + 1;
                let stateCls = '';
                if (stepNum === step) stateCls = 'active';
                else if (stepNum < step) stateCls = 'completed';

                return `
                  <li class="wizard-step-node ${stateCls}" data-step-jump="${stepNum}">
                    <button type="button" class="wizard-step-btn" ${stepNum > step ? 'disabled' : ''} aria-current="${stepNum === step ? 'step' : 'false'}">
                      <span class="step-circle">${stepNum < step ? '✓' : stepNum}</span>
                      <span class="step-label">${label}</span>
                    </button>
                  </li>
                `;
              }).join('')}
            </ol>
          </nav>

          <!-- Active Step Card Body -->
          <main class="wizard-step-card" id="wizardActiveStepContainer">
            ${this.renderActiveWizardStepContent(step, isGate)}
          </main>

          <!-- Wizard Navigation Footer -->
          <footer class="wizard-nav-footer">
            <button type="button" class="btn btn-secondary btn-wizard-back" id="btnWizardPrev" ${step === 1 ? 'disabled style="visibility:hidden;"' : ''}>
              <span data-lucide="arrow-left" class="btn-icon"></span> Previous Step
            </button>

            <div class="wizard-footer-step-indicator">
              <span>Step ${step} of 9</span>
            </div>

            ${step < 9 ? `
              <button type="button" class="btn btn-primary btn-wizard-next" id="btnWizardNext">
                Next: ${stepTitles[step]} <span data-lucide="arrow-right" class="btn-icon"></span>
              </button>
            ` : `
              <button type="button" class="btn btn-primary btn-lg btn-wizard-generate" id="btnWizardGenerateTest">
                <span data-lucide="play" class="btn-icon"></span> Generate Test &amp; Launch Arena
              </button>
            `}
          </footer>
        </div>
      `;

      this.wireWizardEvents(container);
      if (typeof root.lucide !== 'undefined' && root.lucide.createIcons) {
        root.lucide.createIcons({ root: container });
      }
    }

    renderActiveWizardStepContent(step, isGate) {
      switch (step) {
        case 1:
          return this.renderWizardStep1Exam();
        case 2:
          return this.renderWizardStep2Mode();
        case 3:
          return this.renderWizardStep3Subjects(isGate);
        case 4:
          return this.renderWizardStep4Count();
        case 5:
          return this.renderWizardStep5Years();
        case 6:
          return this.renderWizardStep6Difficulty();
        case 7:
          return this.renderWizardStep7Source();
        case 8:
          return this.renderWizardStep8Availability(isGate);
        case 9:
          return this.renderWizardStep9Review(isGate);
        default:
          return '<p>Invalid step</p>';
      }
    }

    // --- STEP 1: SELECT EXAM ---
    renderWizardStep1Exam() {
      const isGate = this.wizardState.exam === 'gate-xl';
      return `
        <div class="step-content-pane">
          <div class="step-pane-header">
            <span class="step-number-badge">Step 1</span>
            <h3 class="step-heading">Select Target National Examination</h3>
            <p class="step-subtext">Choose the competitive examination benchmark for your practice test.</p>
          </div>

          <div class="wizard-cards-grid wizard-2col-grid">
            <div class="wizard-selectable-card ${isGate ? 'selected' : ''}" data-wizard-select-exam="gate-xl">
              <div class="card-radio-indicator"></div>
              <div class="card-badge">IIT / IISc Benchmark</div>
              <h4 class="card-title">GATE Life Sciences (XL)</h4>
              <p class="card-desc">Compulsory General Aptitude (GA) + Chemistry (XL-P) + 5 Optional Sections (Biochemistry, Botany, Microbiology, Zoology, Food Tech). Scientific calculator permitted.</p>
              <div class="card-meta-chips">
                <span class="meta-chip">100 Total Marks</span>
                <span class="meta-chip">Virtual Calculator Allowed</span>
              </div>
            </div>

            <div class="wizard-selectable-card ${!isGate ? 'selected' : ''}" data-wizard-select-exam="csir-net">
              <div class="card-radio-indicator"></div>
              <div class="card-badge">NTA / CSIR HRDG</div>
              <h4 class="card-title">CSIR-UGC NET Life Sciences</h4>
              <p class="card-desc">13 Official Syllabus Units across Part A (General Science), Part B (Core MCQs), and Part C (Analytical Research Questions). Strict 25% negative marking.</p>
              <div class="card-meta-chips">
                <span class="meta-chip">200 Total Marks</span>
                <span class="meta-chip">Calculator Not Allowed</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // --- STEP 2: SELECT TEST MODE ---
    renderWizardStep2Mode() {
      const mode = this.wizardState.mode || 'subject_wise';
      const modes = [
        {
          id: 'subject_wise',
          title: 'Subject-Wise Practice',
          desc: 'Focus deeply on one specific subject section or syllabus unit.',
          badge: 'Focused Drill'
        },
        {
          id: 'multi_subject',
          title: 'Multi-Subject Custom Practice',
          desc: 'Select two or more optional sections (e.g. Microbiology + Biochemistry) to simulate combined papers.',
          badge: 'Custom Combination'
        },
        {
          id: 'official_pyq',
          title: 'Verified Official PYQs',
          desc: 'Only questions with strict provenance from official IIT / NTA examination answer keys.',
          badge: 'Authentic Past Papers'
        },
        {
          id: 'full_mock',
          title: 'Full Exam-Pattern Mock',
          desc: 'Timed 3-hour simulator matching complete official mark distributions and question caps.',
          badge: 'Full Simulator'
        },
        {
          id: 'practice_only',
          title: 'Original BioBuddy Practice',
          desc: 'Targeted conceptual problems formulated by biotechnology educators.',
          badge: 'Conceptual Practice'
        }
      ];

      return `
        <div class="step-content-pane">
          <div class="step-pane-header">
            <span class="step-number-badge">Step 2</span>
            <h3 class="step-heading">Select Test Mode</h3>
            <p class="step-subtext">Choose your training methodology and test structure.</p>
          </div>

          <div class="wizard-cards-grid wizard-modes-grid">
            ${modes.map(m => `
              <div class="wizard-selectable-card ${mode === m.id ? 'selected' : ''}" data-wizard-select-mode="${m.id}">
                <div class="card-radio-indicator"></div>
                <div class="card-badge">${m.badge}</div>
                <h4 class="card-title">${m.title}</h4>
                <p class="card-desc">${m.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // --- STEP 3: SELECT SUBJECTS & TOPICS ---
    renderWizardStep3Subjects(isGate) {
      if (isGate) {
        const current = this.wizardState.subjectCodes || [];
        const gateSubjects = [
          { code: 'XL-Q', name: 'Biochemistry', desc: 'Enzymes, bioenergetics, metabolic pathways, molecular biology' },
          { code: 'XL-R', name: 'Botany', desc: 'Plant anatomy, physiology, photosynthesis, phytohormones, transformation' },
          { code: 'XL-S', name: 'Microbiology', desc: 'Microbial diversity, genetics, cell wall, bacteriology, virology' },
          { code: 'XL-T', name: 'Zoology', desc: 'Animal physiology, nephron kinetics, organ systems, developmental biology' },
          { code: 'XL-U', name: 'Food Technology', desc: 'Thermal preservation, D/z/F values, 12D cook, food microbiology' },
          { code: 'XL-P', name: 'Chemistry (Compulsory Section P)', desc: 'Organic chemistry, reaction mechanisms, coordination compounds' },
          { code: 'GA', name: 'General Aptitude (Compulsory GA)', desc: 'Verbal reasoning, numerical abilities, spatial comprehension' }
        ];

        return `
          <div class="step-content-pane">
            <div class="step-pane-header">
              <span class="step-number-badge">Step 3</span>
              <h3 class="step-heading">Select GATE XL Subject Sections</h3>
              <p class="step-subtext">Select the optional sections and compulsory topics to include in your test. You can select multiple sections.</p>
            </div>

            <div class="wizard-checkbox-grid">
              ${gateSubjects.map(s => {
                const isChecked = current.includes(s.code);
                return `
                  <label class="wizard-check-card ${isChecked ? 'selected' : ''}">
                    <input type="checkbox" class="wizard-gate-check" value="${s.code}" ${isChecked ? 'checked' : ''}>
                    <div class="check-card-body">
                      <div class="check-card-header">
                        <span class="gate-code-badge">${s.code}</span>
                        <span class="check-indicator">${isChecked ? '✓ Selected' : '+ Add'}</span>
                      </div>
                      <h4 class="check-card-title">${s.name}</h4>
                      <p class="check-card-desc">${s.desc}</p>
                    </div>
                  </label>
                `;
              }).join('')}
            </div>
          </div>
        `;
      } else {
        const currentUnits = this.wizardState.units || [];
        const csirOptions = [
          { code: 'Part A', label: 'Part A · General Science, Quantitative Reasoning & Analysis', badge: 'Part A' },
          { code: 'Unit 1', label: 'Unit 1 · Molecules and their Interaction Relevant to Biology (Biochemistry)', badge: 'Core Unit' },
          { code: 'Unit 2', label: 'Unit 2 · Cellular Organization (Cell Biology & Organelles)', badge: 'Core Unit' },
          { code: 'Unit 3', label: 'Unit 3 · Fundamental Processes (Replication, Transcription, Translation)', badge: 'Core Unit' },
          { code: 'Unit 4', label: 'Unit 4 · Cell Communication and Cell Signaling (Immunology & Pathways)', badge: 'Core Unit' },
          { code: 'Unit 5', label: 'Unit 5 · Developmental Biology (Embryology & Morphogenesis)', badge: 'Core Unit' },
          { code: 'Unit 6', label: 'Unit 6 · System Physiology – Plant', badge: 'Core Unit' },
          { code: 'Unit 7', label: 'Unit 7 · System Physiology – Animal', badge: 'Core Unit' },
          { code: 'Unit 8', label: 'Unit 8 · Inheritance Biology (Genetics, Recombination & Pedigrees)', badge: 'Core Unit' },
          { code: 'Unit 10', label: 'Unit 10 · Ecological Principles', badge: 'Core Unit' },
          { code: 'Unit 13', label: 'Unit 13 · Methods in Biology (Molecular Tools & Biophysical Techniques)', badge: 'Core Unit' }
        ];

        return `
          <div class="step-content-pane">
            <div class="step-pane-header">
              <span class="step-number-badge">Step 3</span>
              <h3 class="step-heading">Select CSIR NET Syllabus Units &amp; Parts</h3>
              <p class="step-subtext">Select the official syllabus units to include in your practice test.</p>
            </div>

            <div class="wizard-checkbox-grid">
              ${csirOptions.map(u => {
                const isChecked = currentUnits.includes(u.code);
                return `
                  <label class="wizard-check-card ${isChecked ? 'selected' : ''}">
                    <input type="checkbox" class="wizard-csir-check" value="${u.code}" ${isChecked ? 'checked' : ''}>
                    <div class="check-card-body">
                      <div class="check-card-header">
                        <span class="csir-unit-badge">${u.badge}</span>
                        <span class="check-indicator">${isChecked ? '✓ Selected' : '+ Add'}</span>
                      </div>
                      <h4 class="check-card-title">${u.label}</h4>
                    </div>
                  </label>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }
    }

    // --- STEP 4: CHOOSE QUESTION COUNT ---
    renderWizardStep4Count() {
      const count = this.wizardState.questionCount || 10;
      const presets = [
        { val: 10, title: '10 Questions', sub: 'Quick Drill (~25 Mins)' },
        { val: 20, title: '20 Questions', sub: 'Standard Practice (~50 Mins)' },
        { val: 30, title: '30 Questions', sub: 'In-Depth Exam (~75 Mins)' },
        { val: 50, title: '50 Questions', sub: 'Comprehensive Workout (~2 Hours)' }
      ];
      const isPreset = [10, 20, 30, 50].includes(count);

      return `
        <div class="step-content-pane">
          <div class="step-pane-header">
            <span class="step-number-badge">Step 4</span>
            <h3 class="step-heading">Choose Question Count</h3>
            <p class="step-subtext">Select a preset question volume or specify a custom test length.</p>
          </div>

          <div class="wizard-cards-grid wizard-count-grid">
            ${presets.map(p => `
              <div class="wizard-selectable-card ${count === p.val ? 'selected' : ''}" data-wizard-select-count="${p.val}">
                <div class="card-radio-indicator"></div>
                <h4 class="card-title">${p.title}</h4>
                <p class="card-desc">${p.sub}</p>
              </div>
            `).join('')}

            <!-- Custom Count Card -->
            <div class="wizard-selectable-card ${!isPreset ? 'selected' : ''}" id="cardCustomCount">
              <div class="card-radio-indicator"></div>
              <h4 class="card-title">Custom Count</h4>
              <p class="card-desc">Enter any number (1–100)</p>
              <div class="custom-count-input-wrap">
                <input type="number" min="1" max="100" class="wizard-input-number" id="wizardCustomCountInput" value="${!isPreset ? count : 15}" placeholder="e.g. 15">
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // --- STEP 5: CHOOSE YEAR RANGE ---
    renderWizardStep5Years() {
      const yStart = this.wizardState.yearStart || 2023;
      const yEnd = this.wizardState.yearEnd || 2024;
      const years = [2020, 2021, 2022, 2023, 2024];

      return `
        <div class="step-content-pane">
          <div class="step-pane-header">
            <span class="step-number-badge">Step 5</span>
            <h3 class="step-heading">Choose Examination Year Range</h3>
            <p class="step-subtext">Filter questions by paper publication cycle. Both start and end years are inclusive.</p>
          </div>

          <div class="wizard-year-card">
            <div class="year-selectors-row">
              <div class="year-field-col">
                <label for="wizardYearStart" class="wizard-form-label">From Year (Inclusive):</label>
                <select class="wizard-select" id="wizardYearStart">
                  ${years.map(y => `
                    <option value="${y}" ${y === yStart ? 'selected' : ''}>${y}${y < 2023 ? ' (Archive)' : ' (Recent)'}</option>
                  `).join('')}
                </select>
              </div>

              <div class="year-divider">to</div>

              <div class="year-field-col">
                <label for="wizardYearEnd" class="wizard-form-label">To Year (Inclusive):</label>
                <select class="wizard-select" id="wizardYearEnd">
                  ${years.map(y => `
                    <option value="${y}" ${y === yEnd ? 'selected' : ''}>${y}</option>
                  `).join('')}
                </select>
              </div>
            </div>

            <div class="year-inclusive-explainer">
              <span data-lucide="info" class="info-icon"></span>
              <span><strong>Note:</strong> Selecting <strong>${yStart}</strong> to <strong>${yEnd}</strong> is fully inclusive and will include verified questions from all examination papers published within those cycles.</span>
            </div>
          </div>
        </div>
      `;
    }

    // --- STEP 6: CHOOSE DIFFICULTY ---
    renderWizardStep6Difficulty() {
      const diff = this.wizardState.difficulty || 'All';
      const options = [
        { id: 'All', title: 'All Verified Levels', desc: 'Balanced distribution representing official examination papers.', badge: 'Recommended' },
        { id: 'Foundational', title: 'Foundational', desc: 'Direct definitions, core enzyme kinetics, and standard terminology.', badge: 'Introductory' },
        { id: 'Moderate', title: 'Moderate', desc: 'Standard university-level concepts, pathway interactions, and single-step problems.', badge: 'Core Standard' },
        { id: 'Exam-Level', title: 'Exam-Level', desc: 'Official competitive difficulty with strict mark distributions and distractors.', badge: 'Real Test' },
        { id: 'Advanced', title: 'Advanced Challenge', desc: 'Multi-step experimental analysis, quantitative genetics, and higher-order reasoning.', badge: 'High Percentile' }
      ];

      return `
        <div class="step-content-pane">
          <div class="step-pane-header">
            <span class="step-number-badge">Step 6</span>
            <h3 class="step-heading">Choose Question Difficulty</h3>
            <p class="step-subtext">Tailor the difficulty curve to your current preparation stage.</p>
          </div>

          <div class="wizard-cards-grid wizard-diff-grid">
            ${options.map(o => `
              <div class="wizard-selectable-card ${diff === o.id ? 'selected' : ''}" data-wizard-select-diff="${o.id}">
                <div class="card-radio-indicator"></div>
                <div class="card-badge">${o.badge}</div>
                <h4 class="card-title">${o.title}</h4>
                <p class="card-desc">${o.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // --- STEP 7: CHOOSE QUESTION SOURCE ---
    renderWizardStep7Source() {
      const src = this.wizardState.sourceMode || 'verified_only';
      const sources = [
        {
          id: 'verified_only',
          title: 'Verified Official PYQs Only',
          desc: '100% authentic past questions from official IIT / NTA papers with strict provenance, formulas, and published answer keys.',
          badge: 'Official Archive'
        },
        {
          id: 'practice_only',
          title: 'Original BioBuddy Practice Only',
          desc: 'High-yield conceptual biotechnology problems created by academic subject experts aligned with the latest syllabus.',
          badge: 'Original Curricula'
        },
        {
          id: 'all',
          title: 'Mixed Test (PYQs + Practice)',
          desc: 'A robust blend of verified historical examination questions and original conceptual practice.',
          badge: 'Maximum Inventory'
        }
      ];

      return `
        <div class="step-content-pane">
          <div class="step-pane-header">
            <span class="step-number-badge">Step 7</span>
            <h3 class="step-heading">Choose Question Source</h3>
            <p class="step-subtext">Distinguish between authentic historical examination papers and original practice problems.</p>
          </div>

          <div class="wizard-cards-grid wizard-source-grid">
            ${sources.map(s => `
              <div class="wizard-selectable-card ${src === s.id ? 'selected' : ''}" data-wizard-select-source="${s.id}">
                <div class="card-radio-indicator"></div>
                <div class="card-badge">${s.badge}</div>
                <h4 class="card-title">${s.title}</h4>
                <p class="card-desc">${s.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // --- STEP 8: CHECK AVAILABILITY ---
    renderWizardStep8Availability(isGate) {
      return `
        <div class="step-content-pane">
          <div class="step-pane-header">
            <span class="step-number-badge">Step 8</span>
            <h3 class="step-heading">Inventory Availability Audit</h3>
            <p class="step-subtext">Real-time database audit of eligible verified questions matching your exact filters.</p>
          </div>

          <div class="wizard-inventory-card" id="wizardInventoryAuditBox">
            <div class="preview-loading">
              <span class="spinner-border"></span> Auditing question bank database inventory...
            </div>
          </div>
        </div>
      `;
    }

    // --- STEP 9: FINAL REVIEW & GENERATE ---
    renderWizardStep9Review(isGate) {
      const w = this.wizardState;
      const subjectsStr = isGate
        ? (w.subjectCodes && w.subjectCodes.length > 0 ? w.subjectCodes.join(', ') : 'None')
        : (w.units && w.units.length > 0 ? w.units.join(', ') : 'None');

      const estMins = w.mode === 'full_mock' ? 180 : Math.max(10, Math.ceil(w.questionCount * 2.5));

      return `
        <div class="step-content-pane">
          <div class="step-pane-header">
            <span class="step-number-badge">Step 9</span>
            <h3 class="step-heading">Confirm Configuration &amp; Generate Test</h3>
            <p class="step-subtext">Review your customized test parameters before starting your timed attempt.</p>
          </div>

          <div class="wizard-review-summary-card">
            <div class="review-grid">
              <div class="review-item">
                <span class="review-label">Target Examination:</span>
                <span class="review-val"><strong>${isGate ? 'GATE Life Sciences (XL)' : 'CSIR-UGC NET Life Sciences'}</strong></span>
              </div>
              <div class="review-item">
                <span class="review-label">Selected Mode:</span>
                <span class="review-val">${w.mode.replace('_', ' ').toUpperCase()}</span>
              </div>
              <div class="review-item">
                <span class="review-label">Subjects / Units:</span>
                <span class="review-val"><strong>${subjectsStr}</strong></span>
              </div>
              <div class="review-item">
                <span class="review-label">Requested Questions:</span>
                <span class="review-val"><strong>${w.questionCount} Questions</strong></span>
              </div>
              <div class="review-item">
                <span class="review-label">Year Range:</span>
                <span class="review-val">${w.yearStart} – ${w.yearEnd} (Inclusive)</span>
              </div>
              <div class="review-item">
                <span class="review-label">Difficulty:</span>
                <span class="review-val">${w.difficulty}</span>
              </div>
              <div class="review-item">
                <span class="review-label">Question Source:</span>
                <span class="review-val">${w.sourceMode === 'verified_only' ? 'Verified Official PYQs Only' : (w.sourceMode === 'practice_only' ? 'Original Practice Only' : 'Mixed (PYQs + Practice)')}</span>
              </div>
              <div class="review-item">
                <span class="review-label">Allocated Duration:</span>
                <span class="review-val">${estMins} Minutes</span>
              </div>
              <div class="review-item">
                <span class="review-label">Virtual Calculator:</span>
                <span class="review-val">${isGate ? '🔬 Permitted (GATE Standard)' : '🚫 Disabled (CSIR Rule)'}</span>
              </div>
            </div>

            <div class="review-security-notice">
              <span data-lucide="shield-check" class="shield-icon"></span>
              <div>
                <strong>Secure Attempt Guarantee:</strong>
                <span>Once launched, this test attempt is locked to an immutable session. Correct answers and scientific explanations remain strictly hidden on the server until final submission.</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    async updateWizardAvailabilityPreview() {
      const box = document.getElementById('wizardInventoryAuditBox');
      if (!box) return;

      box.innerHTML = `<div class="preview-loading"><span class="loading-spinner"></span> Auditing real database inventory...</div>`;

      try {
        const res = await fetch('/api/exams/custom-test/preview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(this.wizardState)
        });

        if (!res.ok) throw new Error('Preview audit failed');
        const data = await res.json();
        this.wizardPreviewData = data;
        this.renderInventoryAuditContent(box, data);
      } catch (err) {
        box.innerHTML = `<div class="alert alert-danger">Error auditing question availability: ${err.message}</div>`;
      }
    }

    renderInventoryAuditContent(box, data) {
      const canSatisfy = data.canSatisfy;
      const isGate = this.wizardState.exam === 'gate-xl';

      let inventoryNoticeHtml = '';
      if (!canSatisfy && data.inventoryNotice) {
        inventoryNoticeHtml = `
          <div class="inventory-alert-box">
            <div class="alert-title">
              <span data-lucide="alert-triangle" class="alert-icon"></span>
              <span>Inventory Shortage Notice</span>
            </div>
            <p class="alert-desc">${data.inventoryNotice.message}</p>
            <div class="alert-options-list">
              ${data.inventoryNotice.recommendations.map(r => `
                <button type="button" class="btn btn-outline btn-sm btn-rec-action" data-rec-action="${r.action}" data-rec-count="${r.count || ''}">
                  ${r.label}
                </button>
              `).join('')}
            </div>
          </div>
        `;
      }

      box.innerHTML = `
        <div class="inventory-audit-body">
          <div class="inventory-status-bar ${canSatisfy ? 'status-sufficient' : 'status-shortage'}">
            <span data-lucide="${canSatisfy ? 'check-circle' : 'alert-circle'}" class="status-icon"></span>
            <div class="status-text">
              <strong>${canSatisfy ? 'Full Inventory Available' : 'Partial Inventory Available'}</strong>
              <p>${canSatisfy ? `All ${this.wizardState.questionCount} requested questions are fully satisfied by verified database inventory.` : `Found ${data.availableCount} matching questions for your current filters.`}</p>
            </div>
          </div>

          <div class="inventory-stat-tiles">
            <div class="inv-stat-card">
              <span class="inv-stat-num">${data.availableCount}</span>
              <span class="inv-stat-label">Eligible Questions in DB</span>
            </div>
            <div class="inv-stat-card">
              <span class="inv-stat-num">${data.verifiedCount}</span>
              <span class="inv-stat-label">Verified Official PYQs</span>
            </div>
            <div class="inv-stat-card">
              <span class="inv-stat-num">${data.practiceCount}</span>
              <span class="inv-stat-label">Original Practice Questions</span>
            </div>
            <div class="inv-stat-card">
              <span class="inv-stat-num">${this.wizardState.questionCount}</span>
              <span class="inv-stat-label">Requested Questions</span>
            </div>
          </div>

          ${inventoryNoticeHtml}

          <div class="inv-meta-summary">
            <div class="inv-meta-row">
              <span class="meta-title">Selected Subjects / Topics:</span>
              <span class="meta-val">${isGate ? (this.wizardState.subjectCodes.join(', ') || 'None') : (this.wizardState.units.join(', ') || 'None')}</span>
            </div>
            <div class="inv-meta-row">
              <span class="meta-title">Selected Year Range:</span>
              <span class="meta-val">${this.wizardState.yearStart} to ${this.wizardState.yearEnd} (Inclusive)</span>
            </div>
            ${data.byYear ? `
              <div class="inv-meta-row">
                <span class="meta-title">Distribution by Year:</span>
                <span class="meta-val">${Object.entries(data.byYear).map(([y, c]) => `${y}: ${c} Qs`).join(' · ') || 'None'}</span>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      // Wire recommendations buttons
      box.querySelectorAll('.btn-rec-action').forEach(btn => {
        btn.addEventListener('click', () => {
          const action = btn.getAttribute('data-rec-action');
          if (action === 'proceed_with_available') {
            const count = parseInt(btn.getAttribute('data-rec-count'), 10) || data.availableCount;
            this.wizardState.questionCount = count;
            this.updateWizardAvailabilityPreview();
          } else if (action === 'expand_years') {
            this.wizardState.yearStart = 2020;
            this.wizardState.yearEnd = 2024;
            this.updateWizardAvailabilityPreview();
          } else if (action === 'enable_mixed') {
            this.wizardState.sourceMode = 'all';
            this.updateWizardAvailabilityPreview();
          }
        });
      });

      if (typeof root.lucide !== 'undefined' && root.lucide.createIcons) {
        root.lucide.createIcons({ root: box });
      }
    }

    wireWizardEvents(container) {
      // Back to Dashboard
      const btnBack = container.querySelector('#btnBackToDashboard');
      if (btnBack) btnBack.addEventListener('click', () => {
        this.currentMode = 'dashboard';
        this.render();
      });

      // Stepper Jump buttons
      container.querySelectorAll('[data-step-jump]').forEach(node => {
        node.addEventListener('click', () => {
          const targetStep = parseInt(node.getAttribute('data-step-jump'), 10);
          if (targetStep <= this.wizardCurrentStep) {
            this.wizardCurrentStep = targetStep;
            this.render();
            if (targetStep === 8 || targetStep === 9) this.updateWizardAvailabilityPreview();
          }
        });
      });

      // Previous Step Button
      const btnPrev = container.querySelector('#btnWizardPrev');
      if (btnPrev) {
        btnPrev.addEventListener('click', () => {
          if (this.wizardCurrentStep > 1) {
            this.wizardCurrentStep--;
            this.render();
            if (this.wizardCurrentStep === 8 || this.wizardCurrentStep === 9) {
              this.updateWizardAvailabilityPreview();
            }
          }
        });
      }

      // Next Step Button
      const btnNext = container.querySelector('#btnWizardNext');
      if (btnNext) {
        btnNext.addEventListener('click', () => {
          if (this.wizardCurrentStep < 9) {
            this.wizardCurrentStep++;
            this.render();
            if (this.wizardCurrentStep === 8 || this.wizardCurrentStep === 9) {
              this.updateWizardAvailabilityPreview();
            }
          }
        });
      }

      // Generate Test Button on Step 9
      const btnGen = container.querySelector('#btnWizardGenerateTest');
      if (btnGen) {
        btnGen.addEventListener('click', () => this.generateAndStartTest());
      }

      // Step 1: Exam Selection
      container.querySelectorAll('[data-wizard-select-exam]').forEach(card => {
        card.addEventListener('click', () => {
          const ex = card.getAttribute('data-wizard-select-exam');
          this.wizardState.exam = ex;
          if (ex === 'gate-xl') {
            this.wizardState.subjectCodes = Array.from(this.selectedGateSubjects);
            if (this.wizardState.subjectCodes.length === 0) this.wizardState.subjectCodes = ['XL-S'];
          } else {
            this.wizardState.units = ['Unit 1'];
          }
          this.render();
        });
      });

      // Step 2: Mode Selection
      container.querySelectorAll('[data-wizard-select-mode]').forEach(card => {
        card.addEventListener('click', () => {
          this.wizardState.mode = card.getAttribute('data-wizard-select-mode');
          if (this.wizardState.mode === 'full_mock') {
            this.wizardState.questionCount = this.wizardState.exam === 'gate-xl' ? 65 : 75;
          }
          this.render();
        });
      });

      // Step 3: GATE Subject checkboxes
      container.querySelectorAll('.wizard-gate-check').forEach(chk => {
        chk.addEventListener('change', () => {
          const checked = Array.from(container.querySelectorAll('.wizard-gate-check:checked')).map(c => c.value);
          this.wizardState.subjectCodes = checked.length > 0 ? checked : ['XL-S'];
          this.render();
        });
      });

      // Step 3: CSIR Unit checkboxes
      container.querySelectorAll('.wizard-csir-check').forEach(chk => {
        chk.addEventListener('change', () => {
          const checked = Array.from(container.querySelectorAll('.wizard-csir-check:checked')).map(c => c.value);
          this.wizardState.units = checked.length > 0 ? checked : ['Unit 1'];
          this.render();
        });
      });

      // Step 4: Count Presets
      container.querySelectorAll('[data-wizard-select-count]').forEach(card => {
        card.addEventListener('click', () => {
          this.wizardState.questionCount = parseInt(card.getAttribute('data-wizard-select-count'), 10);
          this.render();
        });
      });

      // Step 4: Custom Count Input
      const inpCustom = container.querySelector('#wizardCustomCountInput');
      if (inpCustom) {
        inpCustom.addEventListener('input', () => {
          const val = parseInt(inpCustom.value, 10);
          if (!isNaN(val) && val > 0 && val <= 100) {
            this.wizardState.questionCount = val;
          }
        });
      }

      // Step 5: Year Dropdowns
      const selStart = container.querySelector('#wizardYearStart');
      if (selStart) {
        selStart.addEventListener('change', () => {
          let start = parseInt(selStart.value, 10);
          let end = this.wizardState.yearEnd;
          if (start > end) {
            end = start;
            this.wizardState.yearEnd = end;
          }
          this.wizardState.yearStart = start;
          this.render();
        });
      }

      const selEnd = container.querySelector('#wizardYearEnd');
      if (selEnd) {
        selEnd.addEventListener('change', () => {
          let end = parseInt(selEnd.value, 10);
          let start = this.wizardState.yearStart;
          if (end < start) {
            start = end;
            this.wizardState.yearStart = start;
          }
          this.wizardState.yearEnd = end;
          this.render();
        });
      }

      // Step 6: Difficulty Selection
      container.querySelectorAll('[data-wizard-select-diff]').forEach(card => {
        card.addEventListener('click', () => {
          this.wizardState.difficulty = card.getAttribute('data-wizard-select-diff');
          this.render();
        });
      });

      // Step 7: Source Selection
      container.querySelectorAll('[data-wizard-select-source]').forEach(card => {
        card.addEventListener('click', () => {
          this.wizardState.sourceMode = card.getAttribute('data-wizard-select-source');
          this.render();
        });
      });
    }

    // --------------------------------------------------------------------------
    // GENERATE TEST & LAUNCH ARENA
    // --------------------------------------------------------------------------
    async generateAndStartTest() {
      try {
        const payload = {
          ...this.wizardState,
          userId: (root.BioBuddyAuth && root.BioBuddyAuth.user) ? root.BioBuddyAuth.user.id : 'guest'
        };

        const res = await fetch('/api/exams/custom-test/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const data = await res.json();

        if (res.status === 403 && data.error === 'PREMIUM_ENTITLEMENT_REQUIRED') {
          this.showUpgradeModal(data.message, data.upgradeReason);
          return;
        }

        if (!res.ok || !data.ok) {
          alert(`Test generation failed: ${data.message || 'Please adjust parameters.'}`);
          return;
        }

        // Active test initialized
        this.activeAttempt = {
          attemptId: data.attemptId,
          sessionToken: data.sessionToken,
          exam: data.exam,
          mode: data.mode,
          timeLimitSeconds: data.timeLimitSeconds,
          expiresAt: data.expiresAt,
          calculatorPermitted: data.calculatorPermitted,
          questions: data.questions,
          answers: {},
          markedForReview: new Set()
        };

        this.currentQuestionIdx = 0;
        this.currentMode = 'arena';
        this.render();
        this.startTimer();
      } catch (err) {
        alert('Network error while launching examination test: ' + err.message);
      }
    }

    // --------------------------------------------------------------------------
    // VIEW 3: LIVE TEST ARENA
    // --------------------------------------------------------------------------
    renderArena(container) {
      const att = this.activeAttempt;
      const q = att.questions[this.currentQuestionIdx];
      const isGate = att.exam.toLowerCase().includes('gate');

      container.innerHTML = `
        <div class="arena-wrapper">
          <!-- Arena Header Strip -->
          <header class="arena-topbar">
            <div class="arena-title-meta">
              <span class="arena-exam-name">${isGate ? 'GATE XL Examination Arena' : 'CSIR-UGC NET Life Sciences Arena'}</span>
              <span class="arena-section-tag">${q.subjectCode || q.subjectName || q.part}</span>
              <span class="arena-qtype-badge">${q.type} · ${q.marks} Mark${q.marks > 1 ? 's' : ''} (Neg: ${q.negativeMarks})</span>
            </div>

            <div class="arena-header-controls">
              <div class="arena-timer" id="arenaTimerDisplay" role="timer" aria-label="Remaining time">
                <span class="timer-icon">⏳</span>
                <span class="timer-digits" id="timerDigits">--:--</span>
              </div>
              ${att.calculatorPermitted ? `
                <button type="button" class="btn btn-secondary btn-sm" id="btnToggleCalculator">
                  <span class="calc-icon">🔬</span> Scientific Calculator
                </button>
              ` : ''}
              <button type="button" class="btn btn-danger btn-sm" id="btnSubmitTestModal">
                Submit Test
              </button>
            </div>
          </header>

          <!-- Arena Main Split Layout -->
          <div class="arena-layout">
            <!-- Left: Question & Input Panel -->
            <main class="arena-main">
              <div class="question-meta-bar">
                <span class="q-number-title">Question ${this.currentQuestionIdx + 1} of ${att.questions.length}</span>
                <span class="question-provenance-tag">✓ ${q.verificationStatus === 'verified_official' ? 'Official Verified PYQ' : 'Exam Practice'}</span>
              </div>

              <div class="question-statement">
                ${q.question}
              </div>

              <!-- Answer Input Controls depending on MCQ/MSQ/NAT -->
              <div class="q-input-area" id="qInputArea">
                ${this.renderQuestionInputControls(q)}
              </div>

              <!-- Question Navigation Buttons -->
              <footer class="q-actions-bar">
                <div class="q-actions-left">
                  <button type="button" class="btn btn-outline btn-sm" id="btnClearResponse">Clear Response</button>
                  <button type="button" class="btn btn-warning btn-sm" id="btnMarkForReview">
                    ${att.markedForReview.has(this.currentQuestionIdx) ? 'Unmark Review' : 'Mark for Review & Next'}
                  </button>
                </div>
                <div class="q-actions-right">
                  <button type="button" class="btn btn-secondary btn-sm" id="btnPrevQuestion" ${this.currentQuestionIdx === 0 ? 'disabled' : ''}>
                    &larr; Previous
                  </button>
                  <button type="button" class="btn btn-primary btn-sm" id="btnSaveAndNext">
                    ${this.currentQuestionIdx === att.questions.length - 1 ? 'Save & Review' : 'Save & Next &rarr;'}
                  </button>
                </div>
              </footer>
            </main>

            <!-- Right: Question Palette Sidebar -->
            <aside class="arena-sidebar" aria-label="Question Palette">
              <h3 class="palette-header">Question Palette</h3>
              <div class="palette-legend">
                <span class="legend-badge"><span class="legend-dot" style="background:#10b981;"></span> Answered</span>
                <span class="legend-badge"><span class="legend-dot" style="background:#cbd5e1;"></span> Unanswered</span>
                <span class="legend-badge"><span class="legend-dot" style="background:#8b5cf6;"></span> Review</span>
              </div>
              <div class="palette-grid">
                ${att.questions.map((item, idx) => {
                  const isAns = att.answers[idx] !== undefined && att.answers[idx] !== null;
                  const isRev = att.markedForReview.has(idx);
                  const isCurr = idx === this.currentQuestionIdx;

                  let cls = 'not-visited';
                  if (isRev && isAns) cls = 'marked-answered';
                  else if (isRev) cls = 'marked';
                  else if (isAns) cls = 'answered';

                  if (isCurr) cls += ' current';

                  return `
                    <button type="button" class="palette-btn ${cls}" data-jump-idx="${idx}">
                      ${idx + 1}
                    </button>
                  `;
                }).join('')}
              </div>

              <div class="palette-summary-box">
                <div>Answered: <strong>${Object.keys(att.answers).length}</strong></div>
                <div>Unanswered: <strong>${att.questions.length - Object.keys(att.answers).length}</strong></div>
                <div>Marked Review: <strong>${att.markedForReview.size}</strong></div>
              </div>
            </aside>
          </div>
        </div>
      `;

      this.wireArenaEvents(container);
    }

    renderQuestionInputControls(q) {
      const att = this.activeAttempt;
      const savedAns = att.answers[this.currentQuestionIdx];

      if (q.type === 'MCQ') {
        return `
          <div class="question-options-list">
            ${q.options.map((opt, i) => `
              <label class="exam-option-item ${savedAns === i ? 'selected' : ''}">
                <input type="radio" name="arenaMcqChoice" value="${i}" ${savedAns === i ? 'checked' : ''} style="display:none;">
                <span class="option-prefix">${String.fromCharCode(65 + i)}</span>
                <span class="option-text">${opt}</span>
              </label>
            `).join('')}
          </div>
        `;
      } else if (q.type === 'MSQ') {
        const savedArr = Array.isArray(savedAns) ? savedAns : [];
        return `
          <div class="question-options-list">
            <div class="msq-instruction">Multiple Select Question (MSQ): One or more options may be correct. No negative marks.</div>
            ${q.options.map((opt, i) => `
              <label class="exam-option-item ${savedArr.includes(i) ? 'selected' : ''}">
                <input type="checkbox" name="arenaMsqChoice" value="${i}" ${savedArr.includes(i) ? 'checked' : ''} style="display:none;">
                <span class="option-prefix">${String.fromCharCode(65 + i)}</span>
                <span class="option-text">${opt}</span>
              </label>
            `).join('')}
          </div>
        `;
      } else if (q.type === 'NAT') {
        return `
          <div class="nat-input-container">
            <div class="nat-instruction">Numerical Answer Type (NAT): Enter numerical value with decimals if required. No negative marks.</div>
            <div class="nat-input-wrapper">
              <input type="number" step="any" id="natAnswerInput" class="nat-numeric-field" value="${savedAns !== undefined && savedAns !== null ? savedAns : ''}" placeholder="Enter numerical answer...">
            </div>
          </div>
        `;
      }
      return '';
    }

    wireArenaEvents(container) {
      const att = this.activeAttempt;

      // Calculator button
      const btnCalc = container.querySelector('#btnToggleCalculator');
      if (btnCalc && this.calculator) {
        btnCalc.addEventListener('click', () => this.calculator.toggle());
      }

      // Jump via palette
      container.querySelectorAll('.palette-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          this.saveCurrentAnswer();
          this.currentQuestionIdx = parseInt(btn.getAttribute('data-jump-idx'), 10);
          this.render();
        });
      });

      // Option click selects radio/checkbox
      container.querySelectorAll('.exam-option-item').forEach(lbl => {
        lbl.addEventListener('click', () => {
          const inp = lbl.querySelector('input');
          if (inp && inp.type === 'radio') {
            inp.checked = true;
            this.saveCurrentAnswer();
            this.render();
          } else if (inp && inp.type === 'checkbox') {
            inp.checked = !inp.checked;
            this.saveCurrentAnswer();
            this.render();
          }
        });
      });

      // Previous
      const btnPrev = container.querySelector('#btnPrevQuestion');
      if (btnPrev) btnPrev.addEventListener('click', () => {
        this.saveCurrentAnswer();
        if (this.currentQuestionIdx > 0) {
          this.currentQuestionIdx--;
          this.render();
        }
      });

      // Save & Next
      const btnNext = container.querySelector('#btnSaveAndNext');
      if (btnNext) btnNext.addEventListener('click', () => {
        this.saveCurrentAnswer();
        if (this.currentQuestionIdx < att.questions.length - 1) {
          this.currentQuestionIdx++;
          this.render();
        } else {
          this.showSubmitConfirmationModal();
        }
      });

      // Clear Response
      const btnClear = container.querySelector('#btnClearResponse');
      if (btnClear) btnClear.addEventListener('click', () => {
        delete att.answers[this.currentQuestionIdx];
        this.recordAnswerOnServer(this.currentQuestionIdx, null);
        this.render();
      });

      // Mark for Review
      const btnRev = container.querySelector('#btnMarkForReview');
      if (btnRev) btnRev.addEventListener('click', () => {
        this.saveCurrentAnswer();
        if (att.markedForReview.has(this.currentQuestionIdx)) {
          att.markedForReview.delete(this.currentQuestionIdx);
        } else {
          att.markedForReview.add(this.currentQuestionIdx);
        }
        if (this.currentQuestionIdx < att.questions.length - 1) {
          this.currentQuestionIdx++;
        }
        this.render();
      });

      // Submit test button
      const btnSubmit = container.querySelector('#btnSubmitTestModal');
      if (btnSubmit) btnSubmit.addEventListener('click', () => {
        this.saveCurrentAnswer();
        this.showSubmitConfirmationModal();
      });
    }

    saveCurrentAnswer() {
      const att = this.activeAttempt;
      if (!att) return;
      const q = att.questions[this.currentQuestionIdx];

      if (q.type === 'MCQ') {
        const checked = document.querySelector('input[name="arenaMcqChoice"]:checked');
        if (checked) {
          const val = parseInt(checked.value, 10);
          att.answers[this.currentQuestionIdx] = val;
          this.recordAnswerOnServer(this.currentQuestionIdx, val);
        }
      } else if (q.type === 'MSQ') {
        const checked = Array.from(document.querySelectorAll('input[name="arenaMsqChoice"]:checked')).map(c => parseInt(c.value, 10));
        if (checked.length > 0) {
          att.answers[this.currentQuestionIdx] = checked;
          this.recordAnswerOnServer(this.currentQuestionIdx, checked);
        } else {
          delete att.answers[this.currentQuestionIdx];
          this.recordAnswerOnServer(this.currentQuestionIdx, null);
        }
      } else if (q.type === 'NAT') {
        const inp = document.getElementById('natAnswerInput');
        if (inp && inp.value.trim() !== '') {
          const val = parseFloat(inp.value.trim());
          if (!isNaN(val)) {
            att.answers[this.currentQuestionIdx] = val;
            this.recordAnswerOnServer(this.currentQuestionIdx, val);
          }
        }
      }
    }

    async recordAnswerOnServer(questionIndex, answer) {
      const att = this.activeAttempt;
      if (!att) return;

      try {
        await fetch(`/api/exams/attempts/${att.attemptId}/answer`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionToken: att.sessionToken,
            questionIndex,
            answer,
            markForReview: att.markedForReview.has(questionIndex)
          })
        });
      } catch (_) {}
    }

    startTimer() {
      clearInterval(this.timerInterval);
      const updateDigits = () => {
        const att = this.activeAttempt;
        if (!att) return;

        const remainingMs = att.expiresAt - Date.now();
        if (remainingMs <= 0) {
          clearInterval(this.timerInterval);
          this.submitTest(true);
          return;
        }

        const totalSec = Math.floor(remainingMs / 1000);
        const mins = Math.floor(totalSec / 60);
        const secs = totalSec % 60;
        const disp = document.getElementById('timerDigits');
        if (disp) {
          disp.innerText = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
          if (mins < 5) disp.style.color = '#ef4444';
        }
      };

      updateDigits();
      this.timerInterval = setInterval(updateDigits, 1000);
    }

    showSubmitConfirmationModal() {
      const att = this.activeAttempt;
      if (!att) return;

      const answered = Object.keys(att.answers).length;
      const total = att.questions.length;
      const unanswered = total - answered;
      const review = att.markedForReview.size;

      const modal = document.createElement('div');
      modal.className = 'exam-modal-overlay';
      modal.innerHTML = `
        <div class="exam-confirm-card">
          <h3 class="confirm-title">Submit Examination Test?</h3>
          <p class="confirm-desc">Are you sure you wish to submit your test? Answers cannot be modified once evaluated.</p>
          
          <div class="confirm-stats-grid">
            <div class="c-stat"><span class="c-num">${total}</span><span>Total</span></div>
            <div class="c-stat" style="color:#059669;"><span class="c-num">${answered}</span><span>Answered</span></div>
            <div class="c-stat" style="color:#ef4444;"><span class="c-num">${unanswered}</span><span>Unanswered</span></div>
            <div class="c-stat" style="color:#8b5cf6;"><span class="c-num">${review}</span><span>Review</span></div>
          </div>

          <div class="confirm-actions">
            <button type="button" class="btn btn-secondary" id="btnCancelSubmitModal">Return to Test</button>
            <button type="button" class="btn btn-danger" id="btnConfirmSubmit">Confirm &amp; Submit Test</button>
          </div>
        </div>
      `;

      document.body.appendChild(modal);

      modal.querySelector('#btnCancelSubmitModal').addEventListener('click', () => modal.remove());
      modal.querySelector('#btnConfirmSubmit').addEventListener('click', () => {
        modal.remove();
        this.submitTest(false);
      });
    }

    async submitTest(isAuto = false) {
      if (this.isSubmitting) return;
      this.isSubmitting = true;
      clearInterval(this.timerInterval);

      const att = this.activeAttempt;
      if (!att) return;

      try {
        const res = await fetch(`/api/exams/attempts/${att.attemptId}/submit`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionToken: att.sessionToken })
        });

        const data = await res.json();
        if (!res.ok || !data.ok) {
          alert('Submission error: ' + (data.message || 'Please retry.'));
          this.isSubmitting = false;
          return;
        }

        // Fetch post-submission review
        const revRes = await fetch(`/api/exams/attempts/${att.attemptId}/review?sessionToken=${att.sessionToken}`);
        const revData = await revRes.json();

        this.lastResult = revData;
        this.currentMode = 'results';
        this.activeAttempt = null;
        this.isSubmitting = false;
        this.render();
      } catch (err) {
        alert('Network failure submitting exam: ' + err.message);
        this.isSubmitting = false;
      }
    }

    // --------------------------------------------------------------------------
    // VIEW 4: RESULTS & EXPLANATORY ANSWER KEY REVIEW
    // --------------------------------------------------------------------------
    renderResults(container) {
      const data = this.lastResult;
      const s = data.summary;
      const rev = data.review || [];

      container.innerHTML = `
        <div class="exam-review-container">
          <div class="results-header-banner">
            <div>
              <span class="badge-results">Official Evaluation Scorecard</span>
              <h1 class="results-title">${s.exam.toUpperCase()} Examination Results</h1>
              <p class="results-meta">Completed on ${new Date(s.completedAt).toLocaleString()} · Duration: ${Math.round(s.durationSeconds / 60)} mins</p>
            </div>
            <button type="button" class="btn btn-primary" id="btnResultsBackDashboard">
              Back to Exam Preparation Hub
            </button>
          </div>

          <!-- Score Card -->
          <div class="scorecard-banner">
            <div class="score-stat-box">
              <span class="score-stat-val">${s.rawScore} / ${s.maxScore}</span>
              <span class="score-stat-lbl">Net Score</span>
            </div>
            <div class="score-stat-box">
              <span class="score-stat-val">${s.accuracyPct}%</span>
              <span class="score-stat-lbl">Accuracy</span>
            </div>
            <div class="score-stat-box" style="color:#059669;">
              <span class="score-stat-val">+${s.positiveMarks}</span>
              <span class="score-stat-lbl">Marks Awarded</span>
            </div>
            <div class="score-stat-box" style="color:#ef4444;">
              <span class="score-stat-val">-${s.negativePenalty}</span>
              <span class="score-stat-lbl">Negative Penalty</span>
            </div>
            <div class="score-stat-box">
              <span class="score-stat-val">${s.correctCount} / ${s.totalQuestions}</span>
              <span class="score-stat-lbl">Questions Correct</span>
            </div>
          </div>

          <!-- Question-by-Question Review Section -->
          <div class="results-review-section">
            <div class="review-title-row">
              <h2 class="exam-section-heading">Explanatory Question Review &amp; Answer Keys</h2>
              <div class="review-filters">
                <button type="button" class="btn btn-sm btn-outline active" data-rev-filter="all">All (${rev.length})</button>
                <button type="button" class="btn btn-sm btn-outline" data-rev-filter="correct">Correct (${s.correctCount})</button>
                <button type="button" class="btn btn-sm btn-outline" data-rev-filter="incorrect">Incorrect (${s.incorrectCount})</button>
              </div>
            </div>

            <div class="review-cards-list">
              ${rev.map((q, idx) => `
                <div class="review-item-card ${q.isCorrect ? 'correct' : (q.studentAnswerIndex !== null || q.studentAnswer !== null ? 'incorrect' : 'unanswered')}" data-rev-status="${q.isCorrect ? 'correct' : (q.studentAnswerIndex !== null ? 'incorrect' : 'unanswered')}">
                  <div class="rev-card-header">
                    <span class="rev-q-num">Q.${idx + 1} · ${q.subjectCode || q.subjectName}</span>
                    <span class="rev-status-tag ${q.isCorrect ? 'tag-green' : 'tag-red'}">
                      ${q.isCorrect ? `✓ Correct (+${q.marksAwarded})` : (q.marksAwarded < 0 ? `✗ Incorrect (${q.marksAwarded})` : '⚪ Unattempted (0)')}
                    </span>
                  </div>

                  <p class="question-statement">${q.question}</p>

                  ${q.type === 'MCQ' ? `
                    <div class="question-options-list">
                      ${q.options.map((opt, i) => {
                        const isCorrectOpt = i === q.correctAnswerIndex;
                        const isStudentOpt = i === q.studentAnswerIndex;
                        let cls = '';
                        if (isCorrectOpt) cls = 'opt-verified-correct';
                        if (isStudentOpt && !isCorrectOpt) cls = 'opt-student-wrong';

                        return `
                          <div class="exam-option-item ${cls}">
                            <span class="option-prefix">${String.fromCharCode(65 + i)}</span>
                            <span class="option-text">${opt}</span>
                            ${isCorrectOpt ? '<span class="rev-badge-tag-correct">Official Key</span>' : ''}
                            ${isStudentOpt && !isCorrectOpt ? '<span class="rev-badge-tag-wrong">Your Answer</span>' : ''}
                          </div>
                        `;
                      }).join('')}
                    </div>
                  ` : (q.type === 'NAT' ? `
                    <div class="rev-nat-info">
                      <div>Official Correct Value: <strong>${q.correctValue}</strong></div>
                      <div>Your Answer: <strong>${q.studentAnswer !== null ? q.studentAnswer : 'None'}</strong></div>
                    </div>
                  ` : '')}

                  <div class="explanation-box">
                    <div class="rev-exp-title">🔬 Scientific Explanation &amp; Provenance:</div>
                    <div class="rev-exp-text">${window.BioBuddyScientific ? window.BioBuddyScientific.formatMarkdown(q.explanation) : `<p>${q.explanation}</p>`}</div>
                    <div class="rev-source-line">
                      <span>Source: ${q.source}</span>
                      ${q.sourceUrl ? `<a href="${q.sourceUrl}" target="_blank" rel="noopener noreferrer">View Official Paper &rarr;</a>` : ''}
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      const btnBack = container.querySelector('#btnResultsBackDashboard');
      if (btnBack) btnBack.addEventListener('click', () => {
        this.currentMode = 'dashboard';
        this.render();
      });

      // Filter review cards
      container.querySelectorAll('[data-rev-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          const f = btn.getAttribute('data-rev-filter');
          container.querySelectorAll('[data-rev-filter]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');

          container.querySelectorAll('.review-item-card').forEach(card => {
            const st = card.getAttribute('data-rev-status');
            if (f === 'all' || st === f) card.style.display = 'block';
            else card.style.display = 'none';
          });
        });
      });
    }

    // --------------------------------------------------------------------------
    // UPGRADE / ENTITLEMENT MODAL
    // --------------------------------------------------------------------------
    showUpgradeModal(message, reason = {}) {
      const modal = document.createElement('div');
      modal.className = 'exam-modal-overlay';
      modal.innerHTML = `
        <div class="exam-upgrade-card">
          <div class="upgrade-icon">👑</div>
          <h2 class="upgrade-title">BioBuddy Scholar Premium Feature</h2>
          <p class="upgrade-desc">${message || 'Access to full historical PYQ databases, advanced multi-subject combinations, and complete 3-hour mocks is part of BioBuddy Scholar Premium.'}</p>
          
          <div class="upgrade-perks">
            <div class="perk-item">✓ Complete 2020–2024 Verified Question Bank Archive</div>
            <div class="perk-item">✓ Multi-Subject Combinations (e.g. Microbiology + Biochemistry)</div>
            <div class="perk-item">✓ Full 3-Hour Exam Pattern Mocks with GATE Scientific Calculator</div>
            <div class="perk-item">✓ Topic-Wise Deep Analytics &amp; Performance Trends</div>
          </div>

          <div class="upgrade-actions">
            <button type="button" class="btn btn-secondary" id="btnCloseUpgradeModal">Close</button>
            <button type="button" class="btn btn-primary" id="btnAcknowledgeUpgrade">Explore Premium Options</button>
          </div>
        </div>
      `;

      document.body.appendChild(modal);

      modal.querySelector('#btnCloseUpgradeModal').addEventListener('click', () => modal.remove());
      modal.querySelector('#btnAcknowledgeUpgrade').addEventListener('click', () => {
        modal.remove();
        alert('BioBuddy Scholar Premium entitlement is managed through your institution or university account.');
      });
    }
  }

  return ExamPreparationController;
});
