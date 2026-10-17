/**
 * ==============================================================================
 * BioBuddy - GATE XL & CSIR-UGC NET Life Sciences Exam Preparation Controller
 * File: js/exam-prep.js
 * 
 * Manages:
 * 1. Exam Preparation Dashboard & Mode Switching (GATE XL vs CSIR NET).
 * 2. Independent Subject Selection (XL-Q, XL-R, XL-S, XL-T, XL-U) & Custom Combinations.
 * 3. Step-by-Step Custom Test Generator Wizard with Real Inventory Availability Previews.
 * 4. Missing-Inventory & Missing-Years Smart Resolution Paths.
 * 5. Full Real-Time Test Arena (Monotonic Timers, MCQ/MSQ/NAT, Question Palette, Mark-for-Review).
 * 6. Scientific Calculator Integration (Permitted in GATE XL, Disabled in CSIR NET).
 * 7. Server-Side Scored Results, Topic Breakdown & Explanatory Answer Key Review.
 * 8. Daily Question of the Day (QOTD) & History Tracking.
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
      this.activeAttempt = null;
      this.currentQuestionIdx = 0;
      this.calculator = null;
      this.timerInterval = null;
      this.qotdData = null;
      this.isSubmitting = false;

      // Wizard temporary state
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

    async fetchQotd() {
      try {
        const res = await fetch(`/api/exams/qotd?exam=${this.activeExam}`);
        if (res.ok) {
          const data = await res.json();
          if (data.ok) {
            this.qotdData = data.question;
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
        this.wizardState.subjectCodes = ['XL-S'];
      } else {
        this.wizardState.units = ['Unit 1'];
      }
      this.currentMode = 'dashboard';
      this.fetchSyllabus();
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

      container.innerHTML = `
        <div class="exam-prep-wrapper">
          <!-- Top Breadcrumb & Switcher Header -->
          <div class="exam-header-strip">
            <div class="exam-badge-tag">
              <span class="badge-icon">🎯</span>
              <span>National Examination Preparation Center</span>
            </div>
            <div class="exam-tab-toggle" role="tablist">
              <button type="button" class="exam-toggle-btn ${isGate ? 'active' : ''}" id="toggleGateBtn" role="tab" aria-selected="${isGate}">
                <i data-lucide="award" class="bio-inline-icon"></i> GATE XL (Life Sciences)
              </button>
              <button type="button" class="exam-toggle-btn ${!isGate ? 'active' : ''}" id="toggleCsirBtn" role="tab" aria-selected="${!isGate}">
                <i data-lucide="book-check" class="bio-inline-icon"></i> CSIR-UGC NET Life Sciences
              </button>
            </div>
          </div>

          <!-- Official Exam Hero Banner -->
          <div class="exam-hero-card ${isGate ? 'exam-theme-gate' : 'exam-theme-csir'}">
            <div class="exam-hero-content">
              <div class="exam-hero-meta">
                <span class="hero-chip-pill">${isGate ? 'IIT / IISc Standard' : 'NTA / CSIR HRDG Standard'}</span>
                <span class="hero-chip-pill">Duration: ${spec.durationMinutes || 180} Mins</span>
                <span class="hero-chip-pill">Total Marks: ${spec.totalMarks || (isGate ? 100 : 200)}</span>
                <span class="hero-chip-pill">${spec.calculatorPermitted ? '🔬 Virtual Calculator Permitted' : '🚫 Calculator Not Allowed'}</span>
              </div>
              <h1 class="exam-hero-title">${spec.name || (isGate ? 'GATE Life Sciences (XL)' : 'CSIR-UGC NET Life Sciences')}</h1>
              <p class="exam-hero-desc">
                ${isGate
                  ? 'Comprehensive preparation for GATE XL with independent optional subject modules (XL-Q Biochemistry, XL-R Botany, XL-S Microbiology, XL-T Zoology, XL-U Food Technology), compulsory Chemistry (XL-P), General Aptitude, and official virtual calculator.'
                  : 'Rigorous preparation for Joint CSIR-UGC NET Life Sciences mapped to all 13 official syllabus units across Part A (General Aptitude), Part B (Core MCQs), and Part C (Higher-Order Problem Solving).'
                }
              </p>
              <div class="exam-hero-links">
                <a href="${spec.syllabusUrl || '#'}" target="_blank" rel="noopener noreferrer" class="exam-official-link">
                  <i data-lucide="external-link" class="btn-icon"></i> Official Syllabus
                </a>
                <a href="${spec.downloadUrl || spec.portalUrl || spec.bulletinUrl || '#'}" target="_blank" rel="noopener noreferrer" class="exam-official-link">
                  <i data-lucide="file-text" class="btn-icon"></i> Official Question Papers & Keys
                </a>
                <button type="button" class="btn btn-primary" id="startCustomTestBtn">
                  <i data-lucide="sliders" class="btn-icon"></i> Launch Custom Test Builder
                </button>
              </div>
            </div>
          </div>

          <!-- Daily Question of the Day (QOTD) Widget -->
          <div class="exam-qotd-container" id="examQotdSection">
            <!-- Populated by renderQotd() -->
          </div>

          ${isGate ? this.renderGateSubjectCards() : this.renderCsirUnitCards()}

          <!-- Modes Selection Row -->
          <div class="exam-modes-section">
            <h2 class="exam-section-heading">Preparation Modes & Simulators</h2>
            <div class="exam-modes-grid">
              <div class="exam-mode-card" id="modeCardCustomPractice">
                <div class="mode-icon-wrapper" style="background:rgba(99,102,241,0.1); color:#4f46e5;">
                  <i data-lucide="layers" class="mode-card-icon"></i>
                </div>
                <div class="mode-card-body">
                  <div class="mode-card-badge">Custom Practice</div>
                  <h3 class="mode-card-title">${isGate ? 'Multi-Subject Combination' : 'Multi-Unit Topic Practice'}</h3>
                  <p class="mode-card-text">
                    ${isGate
                      ? 'Combine any available XL subjects (e.g. Microbiology + Biochemistry or Botany + Zoology) with custom question counts and year ranges.'
                      : 'Select multiple topics across the 13 units with custom question counts, difficulty levels, and verified PYQ filters.'
                    }
                  </p>
                  <button type="button" class="btn btn-secondary btn-block" id="btnLaunchMultiSubject">
                    Configure Custom Combination &rarr;
                  </button>
                </div>
              </div>

              <div class="exam-mode-card" id="modeCardFullMock">
                <div class="mode-icon-wrapper" style="background:rgba(16,185,129,0.1); color:#059669;">
                  <i data-lucide="award" class="mode-card-icon"></i>
                </div>
                <div class="mode-card-body">
                  <div class="mode-card-badge" style="background:rgba(16,185,129,0.1); color:#059669;">Official Pattern</div>
                  <h3 class="mode-card-title">${isGate ? 'Full GATE XL Mock Exam' : 'Full CSIR NET Mock Exam'}</h3>
                  <p class="mode-card-text">
                    ${isGate
                      ? '3-Hour 100-mark mock following official IIT pattern: 15 marks General Aptitude + 25 marks Chemistry (XL-P) + your 2 chosen optional subjects.'
                      : '3-Hour 200-mark mock following NTA pattern: Part A (attempt max 15), Part B (attempt max 35), and Part C (attempt max 25) with 25% negative marking.'
                    }
                  </p>
                  <button type="button" class="btn btn-primary btn-block" id="btnLaunchFullMock">
                    Start Full 3-Hour Mock &rarr;
                  </button>
                </div>
              </div>

              <div class="exam-mode-card" id="modeCardPyq">
                <div class="mode-icon-wrapper" style="background:rgba(245,158,11,0.1); color:#d97706;">
                  <i data-lucide="check-circle" class="mode-card-icon"></i>
                </div>
                <div class="mode-card-body">
                  <div class="mode-card-badge" style="background:rgba(245,158,11,0.1); color:#d97706;">Verified PYQs</div>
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
          </div>
        </div>
      `;

      this.wireDashboardEvents(container);
      this.renderQotd();
      if (typeof root.lucide !== 'undefined' && root.lucide.createIcons) {
        root.lucide.createIcons({ root: container });
      }
    }

    renderGateSubjectCards() {
      const subjects = [
        { code: 'XL-Q', name: 'Biochemistry', icon: 'dna', desc: 'Enzymes, bioenergetics, metabolic pathways, molecular biology, biophysical techniques.', count: '20 Qs · 30 Marks' },
        { code: 'XL-R', name: 'Botany', icon: 'sprout', desc: 'Plant anatomy, physiology, photosynthesis, phytohormones, genetics & transformation.', count: '20 Qs · 30 Marks' },
        { code: 'XL-S', name: 'Microbiology', icon: 'microscope', desc: 'Microbial diversity, genetics, cell wall, bacteriology, virology, immunology.', count: '20 Qs · 30 Marks' },
        { code: 'XL-T', name: 'Zoology', icon: 'activity', desc: 'Animal physiology, nephron kinetics, organ systems, developmental biology, genetics.', count: '20 Qs · 30 Marks' },
        { code: 'XL-U', name: 'Food Technology', icon: 'utensils', desc: 'Thermal preservation, D/z/F values, 12D cook, food microbiology, food engineering.', count: '20 Qs · 30 Marks' }
      ];

      return `
        <div class="exam-subjects-section">
          <div class="section-title-row">
            <div>
              <h2 class="exam-section-heading">GATE XL Optional Sections (Select Any for Independent Practice)</h2>
              <p class="exam-section-sub">Every section has its own verified questions, syllabus mapping, and practice test mode.</p>
            </div>
          </div>
          <div class="gate-subject-cards-grid">
            ${subjects.map(s => `
              <div class="gate-subject-card" data-gate-subject="${s.code}">
                <div class="gate-subject-header">
                  <span class="gate-code-badge">${s.code}</span>
                  <span class="gate-subject-tag">${s.count}</span>
                </div>
                <h3 class="gate-subject-name">${s.name}</h3>
                <p class="gate-subject-desc">${s.desc}</p>
                <div class="gate-subject-footer">
                  <button type="button" class="btn btn-secondary btn-sm btn-gate-practice" data-gate-code="${s.code}">
                    Practice ${s.code} &rarr;
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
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
        <div class="exam-subjects-section">
          <div class="section-title-row">
            <div>
              <h2 class="exam-section-heading">CSIR NET Official Syllabus Units (13 Units)</h2>
              <p class="exam-section-sub">Practice conceptual Part B questions and analytical Part C problems by specific unit.</p>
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
        </div>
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
      container.innerHTML = `
        <div class="qotd-card">
          <div class="qotd-header">
            <div class="qotd-badge-row">
              <span class="qotd-badge">⚡ Question of the Day</span>
              <span class="qotd-subject-pill">${q.subjectCode || q.subjectName || q.part} · ${q.year}</span>
              <span class="qotd-marks-pill">${q.marks} Mark${q.marks > 1 ? 's' : ''}</span>
            </div>
            <span class="qotd-verified-check">✓ Official Verified PYQ</span>
          </div>
          <p class="qotd-question-text">${q.question}</p>
          <div class="qotd-options-list">
            ${q.options ? q.options.map((opt, i) => `
              <div class="qotd-option-item" data-opt-idx="${i}">
                <span class="qotd-opt-letter">${String.fromCharCode(65 + i)}</span>
                <span class="qotd-opt-text">${opt}</span>
              </div>
            `).join('') : '<p class="text-muted">Numerical Answer Type (NAT) Problem</p>'}
          </div>
          <div class="qotd-footer">
            <button type="button" class="btn btn-secondary btn-sm" id="btnRevealQotdAnswer">
              <i data-lucide="eye" class="btn-icon"></i> Reveal Answer & Scientific Explanation
            </button>
            <div class="qotd-explanation" id="qotdExplanationBox" style="display:none;">
              <div class="qotd-correct-banner">
                <strong>Correct Answer:</strong> ${q.options ? String.fromCharCode(65 + q.correct) + ' — ' + q.options[q.correct] : q.correct}
              </div>
              <p class="qotd-explanation-text">${q.explanation}</p>
              <div class="qotd-source-tag"><i data-lucide="bookmark" class="bio-inline-icon"></i> Source: ${q.source}</div>
            </div>
          </div>
        </div>
      `;

      const btnReveal = container.querySelector('#btnRevealQotdAnswer');
      const box = container.querySelector('#qotdExplanationBox');
      if (btnReveal && box) {
        btnReveal.addEventListener('click', () => {
          box.style.display = box.style.display === 'none' ? 'block' : 'none';
          btnReveal.innerText = box.style.display === 'none' ? 'Reveal Answer & Explanation' : 'Hide Explanation';
        });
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
      if (btnCustom) btnCustom.addEventListener('click', () => this.openWizard());

      const btnMulti = container.querySelector('#btnLaunchMultiSubject');
      if (btnMulti) btnMulti.addEventListener('click', () => this.openWizard({ mode: 'multi_subject' }));

      const btnMock = container.querySelector('#btnLaunchFullMock');
      if (btnMock) btnMock.addEventListener('click', () => this.openWizard({ mode: 'full_mock', questionCount: this.activeExam === 'gate-xl' ? 65 : 75 }));

      const btnPyq = container.querySelector('#btnLaunchPyqPractice');
      if (btnPyq) btnPyq.addEventListener('click', () => this.openWizard({ mode: 'official_pyq' }));

      // Individual GATE subject buttons
      container.querySelectorAll('.btn-gate-practice').forEach(btn => {
        btn.addEventListener('click', () => {
          const code = btn.getAttribute('data-gate-code');
          this.openWizard({ mode: 'subject_wise', subjectCodes: [code] });
        });
      });

      // Individual CSIR unit buttons
      container.querySelectorAll('.btn-csir-practice').forEach(btn => {
        btn.addEventListener('click', () => {
          const code = btn.getAttribute('data-unit-code');
          this.openWizard({ mode: 'subject_wise', units: [code] });
        });
      });
    }

    // --------------------------------------------------------------------------
    // VIEW 2: 9-STEP CUSTOM TEST BUILDER WIZARD
    // --------------------------------------------------------------------------
    openWizard(overrides = {}) {
      this.wizardState = {
        ...this.wizardState,
        exam: this.activeExam,
        ...overrides
      };
      this.currentMode = 'wizard';
      this.render();
      this.updateWizardAvailabilityPreview();
    }

    renderWizard(container) {
      const isGate = this.wizardState.exam === 'gate-xl';

      container.innerHTML = `
        <div class="exam-wizard-container">
          <div class="wizard-header">
            <button type="button" class="btn btn-secondary btn-sm" id="btnBackToDashboard">
              &larr; Back to Exam Hub
            </button>
            <h2 class="wizard-main-title">Custom Test Generator Wizard</h2>
            <div class="wizard-stepper-badges">
              <span class="wizard-step-chip active">Configuring Parameters</span>
            </div>
          </div>

          <div class="wizard-grid-layout">
            <!-- Left: Options & Filters Form -->
            <div class="wizard-form-card">
              <!-- Step 1: Target Exam -->
              <div class="wizard-step-section">
                <label class="wizard-label"><span class="step-num">1</span> Target Examination</label>
                <div class="wizard-pill-group">
                  <button type="button" class="wizard-pill-btn ${isGate ? 'active' : ''}" data-wizard-exam="gate-xl">GATE XL (Life Sciences)</button>
                  <button type="button" class="wizard-pill-btn ${!isGate ? 'active' : ''}" data-wizard-exam="csir-net">CSIR-UGC NET (Life Sciences)</button>
                </div>
              </div>

              <!-- Step 2: Practice Mode -->
              <div class="wizard-step-section">
                <label class="wizard-label"><span class="step-num">2</span> Test Mode</label>
                <div class="wizard-pill-group">
                  <button type="button" class="wizard-pill-btn ${this.wizardState.mode === 'subject_wise' ? 'active' : ''}" data-wizard-mode="subject_wise">Subject-Wise Practice</button>
                  <button type="button" class="wizard-pill-btn ${this.wizardState.mode === 'multi_subject' ? 'active' : ''}" data-wizard-mode="multi_subject">Multi-Subject Combination</button>
                  <button type="button" class="wizard-pill-btn ${this.wizardState.mode === 'official_pyq' ? 'active' : ''}" data-wizard-mode="official_pyq">Official PYQ Practice</button>
                  <button type="button" class="wizard-pill-btn ${this.wizardState.mode === 'full_mock' ? 'active' : ''}" data-wizard-mode="full_mock">Full Exam Pattern Mock</button>
                </div>
              </div>

              <!-- Step 3: Subject & Unit Selection -->
              <div class="wizard-step-section">
                <label class="wizard-label">
                  <span class="step-num">3</span> ${isGate ? 'Select GATE XL Subject Sections' : 'Select CSIR NET Syllabus Units'}
                </label>
                ${isGate ? this.renderGateWizardSubjects() : this.renderCsirWizardUnits()}
              </div>

              <!-- Step 4: Question Count -->
              <div class="wizard-step-section">
                <label class="wizard-label"><span class="step-num">4</span> Number of Questions</label>
                <div class="wizard-pill-group">
                  <button type="button" class="wizard-pill-btn ${this.wizardState.questionCount === 10 ? 'active' : ''}" data-wizard-count="10">10 Questions</button>
                  <button type="button" class="wizard-pill-btn ${this.wizardState.questionCount === 20 ? 'active' : ''}" data-wizard-count="20">20 Questions</button>
                  <button type="button" class="wizard-pill-btn ${this.wizardState.questionCount === 30 ? 'active' : ''}" data-wizard-count="30">30 Questions</button>
                  <button type="button" class="wizard-pill-btn ${this.wizardState.questionCount === 50 ? 'active' : ''}" data-wizard-count="50">50 Questions</button>
                </div>
              </div>

              <!-- Step 5: Year Range -->
              <div class="wizard-step-section">
                <label class="wizard-label"><span class="step-num">5</span> Year Range (Inclusive)</label>
                <div class="year-range-inputs">
                  <select class="wizard-select" id="wizardYearStart">
                    <option value="2020" ${this.wizardState.yearStart === 2020 ? 'selected' : ''}>2020 (Premium)</option>
                    <option value="2021" ${this.wizardState.yearStart === 2021 ? 'selected' : ''}>2021 (Premium)</option>
                    <option value="2022" ${this.wizardState.yearStart === 2022 ? 'selected' : ''}>2022 (Premium)</option>
                    <option value="2023" ${this.wizardState.yearStart === 2023 ? 'selected' : ''}>2023</option>
                    <option value="2024" ${this.wizardState.yearStart === 2024 ? 'selected' : ''}>2024</option>
                  </select>
                  <span>to</span>
                  <select class="wizard-select" id="wizardYearEnd">
                    <option value="2024" ${this.wizardState.yearEnd === 2024 ? 'selected' : ''}>2024</option>
                    <option value="2023" ${this.wizardState.yearEnd === 2023 ? 'selected' : ''}>2023</option>
                    <option value="2022" ${this.wizardState.yearEnd === 2022 ? 'selected' : ''}>2022</option>
                    <option value="2021" ${this.wizardState.yearEnd === 2021 ? 'selected' : ''}>2021</option>
                  </select>
                </div>
              </div>

              <!-- Step 6 & 7: Difficulty & Source Mode -->
              <div class="wizard-step-section">
                <div class="form-row-2col">
                  <div>
                    <label class="wizard-label"><span class="step-num">6</span> Difficulty</label>
                    <select class="wizard-select" id="wizardDifficulty">
                      <option value="All">All Verified Levels</option>
                      <option value="Moderate">Moderate / Core</option>
                      <option value="Exam-Level">Exam-Level Standard</option>
                      <option value="Advanced">Advanced Challenge</option>
                    </select>
                  </div>
                  <div>
                    <label class="wizard-label"><span class="step-num">7</span> Question Source</label>
                    <select class="wizard-select" id="wizardSourceMode">
                      <option value="verified_only">Verified Official PYQs Only</option>
                      <option value="practice_only">Original BioBuddy Practice Only</option>
                      <option value="all">Mixed (PYQs + Practice)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: Step 8 Availability Preview & Launch Card -->
            <div class="wizard-preview-card" id="wizardPreviewBox">
              <div class="preview-loading">
                <span class="spinner-border"></span> Auditing real database inventory...
              </div>
            </div>
          </div>
        </div>
      `;

      this.wireWizardEvents(container);
    }

    renderGateWizardSubjects() {
      const current = this.wizardState.subjectCodes || [];
      const opts = [
        { code: 'XL-Q', label: 'XL-Q · Biochemistry' },
        { code: 'XL-R', label: 'XL-R · Botany' },
        { code: 'XL-S', label: 'XL-S · Microbiology' },
        { code: 'XL-T', label: 'XL-T · Zoology' },
        { code: 'XL-U', label: 'XL-U · Food Technology' },
        { code: 'XL-P', label: 'XL-P · Chemistry (Compulsory)' },
        { code: 'GA', label: 'GA · General Aptitude (Compulsory)' }
      ];

      return `
        <div class="wizard-checkbox-grid">
          ${opts.map(o => `
            <label class="wizard-checkbox-label">
              <input type="checkbox" class="wizard-gate-check" value="${o.code}" ${current.includes(o.code) ? 'checked' : ''}>
              <span>${o.label}</span>
            </label>
          `).join('')}
        </div>
      `;
    }

    renderCsirWizardUnits() {
      const current = this.wizardState.units || [];
      const units = [
        { code: 'Part A', label: 'Part A · General Science & Reasoning' },
        { code: 'Unit 1', label: 'Unit 1 · Biochemistry & Biophysics' },
        { code: 'Unit 2', label: 'Unit 2 · Cellular Organization' },
        { code: 'Unit 3', label: 'Unit 3 · Fundamental Processes' },
        { code: 'Unit 4', label: 'Unit 4 · Cell Signaling & Immunology' },
        { code: 'Unit 5', label: 'Unit 5 · Developmental Biology' },
        { code: 'Unit 6', label: 'Unit 6 · Plant Physiology' },
        { code: 'Unit 7', label: 'Unit 7 · Animal Physiology' },
        { code: 'Unit 8', label: 'Unit 8 · Inheritance Biology' },
        { code: 'Unit 10', label: 'Unit 10 · Ecological Principles' },
        { code: 'Unit 13', label: 'Unit 13 · Methods in Biology' }
      ];

      return `
        <div class="wizard-checkbox-grid">
          ${units.map(u => `
            <label class="wizard-checkbox-label">
              <input type="checkbox" class="wizard-csir-check" value="${u.code}" ${current.includes(u.code) ? 'checked' : ''}>
              <span>${u.label}</span>
            </label>
          `).join('')}
        </div>
      `;
    }

    async updateWizardAvailabilityPreview() {
      const box = document.getElementById('wizardPreviewBox');
      if (!box) return;

      box.innerHTML = `<div class="preview-loading"><span class="loading-spinner"></span> Auditing real database inventory...</div>`;

      try {
        const res = await fetch('/api/exams/custom-test/preview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(this.wizardState)
        });

        if (!res.ok) throw new Error('Preview fetch failed');
        const data = await res.json();

        this.renderPreviewCard(box, data);
      } catch (err) {
        box.innerHTML = `<div class="alert alert-danger">Error auditing question availability: ${err.message}</div>`;
      }
    }

    renderPreviewCard(box, data) {
      const canSatisfy = data.canSatisfy;
      const isGate = this.wizardState.exam === 'gate-xl';

      let inventoryNoticeHtml = '';
      if (!canSatisfy && data.inventoryNotice) {
        inventoryNoticeHtml = `
          <div class="inventory-alert-box">
            <div class="alert-title">⚠️ Insufficient Verified Inventory</div>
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
        <div class="preview-content">
          <div class="preview-badge-header">
            <span class="preview-step-tag">Step 8: Inventory Availability Preview</span>
            <span class="preview-status-pill ${canSatisfy ? 'pill-success' : 'pill-warning'}">
              ${canSatisfy ? '✓ Full Inventory Available' : '⚠️ Partial Inventory'}
            </span>
          </div>

          <div class="preview-stat-tiles">
            <div class="preview-stat-item">
              <span class="stat-number">${data.availableCount}</span>
              <span class="stat-caption">Eligible Questions in DB</span>
            </div>
            <div class="preview-stat-item">
              <span class="stat-number">${data.verifiedCount}</span>
              <span class="stat-caption">Verified PYQs</span>
            </div>
            <div class="preview-stat-item">
              <span class="stat-number">${data.practiceCount}</span>
              <span class="stat-caption">Original Practice</span>
            </div>
          </div>

          ${inventoryNoticeHtml}

          <div class="preview-meta-details">
            <div class="meta-row">
              <span class="meta-label">Selected Subjects / Units:</span>
              <span class="meta-val">${isGate ? (this.wizardState.subjectCodes.join(', ') || 'None') : (this.wizardState.units.join(', ') || 'None')}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Year Range:</span>
              <span class="meta-val">${this.wizardState.yearStart} – ${this.wizardState.yearEnd}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Est. Time Limit:</span>
              <span class="meta-val">${this.wizardState.mode === 'full_mock' ? '180 Mins' : Math.max(5, Math.ceil(this.wizardState.questionCount * 2.5)) + ' Mins'}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Virtual Calculator:</span>
              <span class="meta-val">${isGate ? 'Permitted (GATE Scientific)' : 'Disabled (CSIR NTA Rule)'}</span>
            </div>
          </div>

          <div class="preview-launch-action">
            <button type="button" class="btn btn-primary btn-lg btn-block" id="btnGenerateExamTest" ${data.availableCount === 0 ? 'disabled' : ''}>
              <i data-lucide="play" class="btn-icon"></i> Generate & Start Test Snapshot (${Math.min(data.availableCount, this.wizardState.questionCount)} Qs)
            </button>
            <p class="preview-guarantee-note">
              🔒 Immutable test snapshot. Questions & secret answer keys are securely locked on the server during the attempt.
            </p>
          </div>
        </div>
      `;

      // Wire launch button
      const btnLaunch = box.querySelector('#btnGenerateExamTest');
      if (btnLaunch) {
        btnLaunch.addEventListener('click', () => this.generateAndStartTest());
      }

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
            const selStart = document.getElementById('wizardYearStart');
            if (selStart) selStart.value = '2020';
            this.updateWizardAvailabilityPreview();
          } else if (action === 'enable_mixed') {
            this.wizardState.sourceMode = 'all';
            const selSrc = document.getElementById('wizardSourceMode');
            if (selSrc) selSrc.value = 'all';
            this.updateWizardAvailabilityPreview();
          }
        });
      });

      if (typeof root.lucide !== 'undefined' && root.lucide.createIcons) {
        root.lucide.createIcons({ root: box });
      }
    }

    wireWizardEvents(container) {
      const btnBack = container.querySelector('#btnBackToDashboard');
      if (btnBack) btnBack.addEventListener('click', () => {
        this.currentMode = 'dashboard';
        this.render();
      });

      // Exam buttons
      container.querySelectorAll('[data-wizard-exam]').forEach(btn => {
        btn.addEventListener('click', () => {
          const ex = btn.getAttribute('data-wizard-exam');
          this.wizardState.exam = ex;
          if (ex === 'gate-xl') this.wizardState.subjectCodes = ['XL-S'];
          else this.wizardState.units = ['Unit 1'];
          this.render();
          this.updateWizardAvailabilityPreview();
        });
      });

      // Mode buttons
      container.querySelectorAll('[data-wizard-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.wizardState.mode = btn.getAttribute('data-wizard-mode');
          container.querySelectorAll('[data-wizard-mode]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.updateWizardAvailabilityPreview();
        });
      });

      // Question count buttons
      container.querySelectorAll('[data-wizard-count]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.wizardState.questionCount = parseInt(btn.getAttribute('data-wizard-count'), 10);
          container.querySelectorAll('[data-wizard-count]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.updateWizardAvailabilityPreview();
        });
      });

      // Checkboxes
      container.querySelectorAll('.wizard-gate-check').forEach(chk => {
        chk.addEventListener('change', () => {
          const checked = Array.from(container.querySelectorAll('.wizard-gate-check:checked')).map(c => c.value);
          this.wizardState.subjectCodes = checked;
          this.updateWizardAvailabilityPreview();
        });
      });

      container.querySelectorAll('.wizard-csir-check').forEach(chk => {
        chk.addEventListener('change', () => {
          const checked = Array.from(container.querySelectorAll('.wizard-csir-check:checked')).map(c => c.value);
          this.wizardState.units = checked;
          this.updateWizardAvailabilityPreview();
        });
      });

      // Year dropdowns
      const selStart = container.querySelector('#wizardYearStart');
      if (selStart) selStart.addEventListener('change', () => {
        this.wizardState.yearStart = parseInt(selStart.value, 10);
        this.updateWizardAvailabilityPreview();
      });

      const selEnd = container.querySelector('#wizardYearEnd');
      if (selEnd) selEnd.addEventListener('change', () => {
        this.wizardState.yearEnd = parseInt(selEnd.value, 10);
        this.updateWizardAvailabilityPreview();
      });

      // Difficulty & Source
      const selDiff = container.querySelector('#wizardDifficulty');
      if (selDiff) selDiff.addEventListener('change', () => {
        this.wizardState.difficulty = selDiff.value;
        this.updateWizardAvailabilityPreview();
      });

      const selSrc = container.querySelector('#wizardSourceMode');
      if (selSrc) selSrc.addEventListener('change', () => {
        this.wizardState.sourceMode = selSrc.value;
        this.updateWizardAvailabilityPreview();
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
        <div class="exam-arena-wrapper">
          <!-- Arena Header Strip -->
          <div class="arena-header">
            <div class="arena-title-meta">
              <span class="arena-exam-name">${isGate ? 'GATE XL Examination Arena' : 'CSIR-UGC NET Life Sciences Arena'}</span>
              <span class="arena-section-tag">${q.subjectCode || q.subjectName || q.part}</span>
              <span class="arena-qtype-badge">${q.type} · ${q.marks} Mark${q.marks > 1 ? 's' : ''} (Neg: ${q.negativeMarks})</span>
            </div>

            <div class="arena-header-controls">
              <div class="arena-timer" id="arenaTimerDisplay">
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
          </div>

          <!-- Arena Main Split Layout -->
          <div class="arena-split-layout">
            <!-- Left: Question & Input Panel -->
            <div class="arena-question-panel">
              <div class="q-header-row">
                <span class="q-number-title">Question ${this.currentQuestionIdx + 1} of ${att.questions.length}</span>
                <span class="q-source-verified">✓ ${q.verificationStatus === 'verified_official' ? 'Official Verified PYQ' : 'Exam Practice'}</span>
              </div>

              <div class="q-text-body">
                ${q.question}
              </div>

              <!-- Answer Input Controls depending on MCQ/MSQ/NAT -->
              <div class="q-input-area" id="qInputArea">
                ${this.renderQuestionInputControls(q)}
              </div>

              <!-- Question Navigation Buttons -->
              <div class="q-actions-bar">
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
              </div>
            </div>

            <!-- Right: Question Palette Grid -->
            <div class="arena-palette-panel">
              <div class="palette-header">Question Palette</div>
              <div class="palette-legend">
                <span class="legend-item"><span class="legend-dot dot-answered"></span> Answered</span>
                <span class="legend-item"><span class="legend-dot dot-unanswered"></span> Not Answered</span>
                <span class="legend-item"><span class="legend-dot dot-review"></span> Marked Review</span>
              </div>
              <div class="palette-grid">
                ${att.questions.map((item, idx) => {
                  const isAns = att.answers[idx] !== undefined && att.answers[idx] !== null;
                  const isRev = att.markedForReview.has(idx);
                  const isCurr = idx === this.currentQuestionIdx;

                  let cls = 'pal-unanswered';
                  if (isRev && isAns) cls = 'pal-review-answered';
                  else if (isRev) cls = 'pal-review';
                  else if (isAns) cls = 'pal-answered';

                  if (isCurr) cls += ' pal-current';

                  return `
                    <button type="button" class="pal-btn ${cls}" data-jump-idx="${idx}">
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
            </div>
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
          <div class="mcq-options-container">
            ${q.options.map((opt, i) => `
              <label class="mcq-option-label ${savedAns === i ? 'selected' : ''}">
                <input type="radio" name="arenaMcqChoice" value="${i}" ${savedAns === i ? 'checked' : ''}>
                <span class="opt-prefix">${String.fromCharCode(65 + i)}</span>
                <span class="opt-text">${opt}</span>
              </label>
            `).join('')}
          </div>
        `;
      } else if (q.type === 'MSQ') {
        const savedArr = Array.isArray(savedAns) ? savedAns : [];
        return `
          <div class="msq-options-container">
            <div class="msq-instruction">Multiple Select Question (MSQ): One or more options may be correct. No negative marks.</div>
            ${q.options.map((opt, i) => `
              <label class="msq-option-label ${savedArr.includes(i) ? 'selected' : ''}">
                <input type="checkbox" name="arenaMsqChoice" value="${i}" ${savedArr.includes(i) ? 'checked' : ''}>
                <span class="opt-prefix">${String.fromCharCode(65 + i)}</span>
                <span class="opt-text">${opt}</span>
              </label>
            `).join('')}
          </div>
        `;
      } else if (q.type === 'NAT') {
        return `
          <div class="nat-input-container">
            <div class="nat-instruction">Numerical Answer Type (NAT): Enter numerical value with decimals if required. No negative marks.</div>
            <div class="nat-input-wrapper">
              <input type="number" step="any" id="natAnswerInput" class="nat-input" value="${savedAns !== undefined && savedAns !== null ? savedAns : ''}" placeholder="Enter numerical answer...">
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
      container.querySelectorAll('.pal-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          this.saveCurrentAnswer();
          this.currentQuestionIdx = parseInt(btn.getAttribute('data-jump-idx'), 10);
          this.render();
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
            <button type="button" class="btn btn-danger" id="btnConfirmSubmit">Confirm & Submit Test</button>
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
        <div class="exam-results-wrapper">
          <div class="results-header-banner">
            <div>
              <span class="badge-results">Examination Scorecard</span>
              <h1 class="results-title">${s.exam.toUpperCase()} Examination Results</h1>
              <p class="results-meta">Completed on ${new Date(s.completedAt).toLocaleString()} · Duration: ${Math.round(s.durationSeconds / 60)} mins</p>
            </div>
            <button type="button" class="btn btn-primary" id="btnResultsBackDashboard">
              Back to Exam Preparation Hub
            </button>
          </div>

          <!-- Score Card -->
          <div class="results-score-tiles">
            <div class="r-tile">
              <span class="r-num score-highlight">${s.rawScore} / ${s.maxScore}</span>
              <span class="r-label">Net Score</span>
            </div>
            <div class="r-tile">
              <span class="r-num">${s.accuracyPct}%</span>
              <span class="r-label">Accuracy</span>
            </div>
            <div class="r-tile" style="color:#059669;">
              <span class="r-num">+${s.positiveMarks}</span>
              <span class="r-label">Marks Awarded</span>
            </div>
            <div class="r-tile" style="color:#ef4444;">
              <span class="r-num">-${s.negativePenalty}</span>
              <span class="r-label">Negative Marks</span>
            </div>
            <div class="r-tile">
              <span class="r-num">${s.correctCount} / ${s.totalQuestions}</span>
              <span class="r-label">Questions Correct</span>
            </div>
          </div>

          <!-- Question-by-Question Review Section -->
          <div class="results-review-section">
            <div class="review-title-row">
              <h2 class="exam-section-heading">Explanatory Question Review & Answer Keys</h2>
              <div class="review-filters">
                <button type="button" class="btn btn-sm btn-outline active" data-rev-filter="all">All (${rev.length})</button>
                <button type="button" class="btn btn-sm btn-outline" data-rev-filter="correct">Correct (${s.correctCount})</button>
                <button type="button" class="btn btn-sm btn-outline" data-rev-filter="incorrect">Incorrect (${s.incorrectCount})</button>
              </div>
            </div>

            <div class="review-cards-list">
              ${rev.map((q, idx) => `
                <div class="rev-card ${q.isCorrect ? 'rev-correct' : (q.studentAnswerIndex !== null || q.studentAnswer !== null ? 'rev-incorrect' : 'rev-unattempted')}" data-rev-status="${q.isCorrect ? 'correct' : (q.studentAnswerIndex !== null ? 'incorrect' : 'unattempted')}">
                  <div class="rev-card-header">
                    <span class="rev-q-num">Q.${idx + 1} · ${q.subjectCode || q.subjectName}</span>
                    <span class="rev-status-tag ${q.isCorrect ? 'tag-green' : 'tag-red'}">
                      ${q.isCorrect ? `✓ Correct (+${q.marksAwarded})` : (q.marksAwarded < 0 ? `✗ Incorrect (${q.marksAwarded})` : '⚪ Unattempted (0)')}
                    </span>
                  </div>

                  <p class="rev-q-text">${q.question}</p>

                  ${q.type === 'MCQ' ? `
                    <div class="rev-options-list">
                      ${q.options.map((opt, i) => {
                        const isCorrectOpt = i === q.correctAnswerIndex;
                        const isStudentOpt = i === q.studentAnswerIndex;
                        let cls = '';
                        if (isCorrectOpt) cls = 'opt-verified-correct';
                        if (isStudentOpt && !isCorrectOpt) cls = 'opt-student-wrong';

                        return `
                          <div class="rev-opt-row ${cls}">
                            <span class="rev-opt-letter">${String.fromCharCode(65 + i)}</span>
                            <span class="rev-opt-text">${opt}</span>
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

                  <div class="rev-explanation-card">
                    <div class="rev-exp-title">🔬 Scientific Explanation & Provenance:</div>
                    <p class="rev-exp-text">${q.explanation}</p>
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

          container.querySelectorAll('.rev-card').forEach(card => {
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
            <div class="perk-item">✓ Topic-Wise Deep Analytics & Performance Trends</div>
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
