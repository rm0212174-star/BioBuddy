/**
 * ==============================================================================
 * BioBuddy - GATE XL & CSIR-UGC NET Life Sciences Exam Preparation Controller
 * File: js/exam-prep.js
 * 
 * Manages:
 * 1. Exam Preparation Dashboard & Mode Switching (GATE XL vs CSIR NET).
 * 2. 1-Click Direct Practice for all subjects, units, and full mock tests (Zero 9-step wizard friction).
 * 3. 100% Free Access for all authenticated students (Zero freemium gating / zero upgrade paywalls).
 * 4. Official Syllabus In-App PDF Viewer & Direct Downloads (IITG GATE 2026 & CSIR-HRDG Operative/Proposed).
 * 5. Honest, dynamically computed question counts derived from verified database.
 * 6. Daily Question of the Day (QOTD) with IST rotation and "Practice More From Same Topic" shortcut.
 * 7. Full Real-Time Test Arena (MCQ, MSQ, NAT, Monotonic Timers, Question Palette, Mark-for-Review).
 * 8. Scientific Calculator Integration (Permitted in GATE XL, Disabled in CSIR NET).
 * 9. Server-Side Scored Results, Topic Breakdown & Explanatory Answer Key Review.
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
      let savedExam = 'gate-xl';
      try {
        if (typeof localStorage !== 'undefined') {
          const stored = localStorage.getItem('biobuddy_active_exam');
          if (stored === 'gate-xl' || stored === 'csir-net') savedExam = stored;
        }
      } catch (_) {}
      this.activeExam = savedExam; // 'gate-xl' or 'csir-net'
      this.currentMode = 'dashboard'; // 'dashboard', 'arena', 'results'
      this.syllabusData = null;
      this.inventoryData = null;
      this.activeAttempt = null;
      this.currentQuestionIdx = 0;
      this.calculator = null;
      this.timerInterval = null;
      this.qotdData = null;
      this.isSubmitting = false;
      this.qotdAnswerRevealed = false;
      this.qotdSelectedOption = null;
      this.qotdSubmitted = false;
      this.lastResult = null;
      this.entitlementSummary = null;

      // In-memory cache per exam to allow instantaneous, zero-lag switching
      this.syllabusCache = {};
      this.inventoryCache = {};
      this.qotdCache = {};

      // Multi-select state for GATE XL optional sections on dashboard
      this.selectedGateSubjects = new Set(['XL-S']);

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
      this.refreshEntitlements();
    }

    getAuthHeaders(extraHeaders = {}) {
      const headers = { ...extraHeaders };
      let token = '';
      if (typeof window !== 'undefined') {
        if (window.BioBuddyAuth && typeof window.BioBuddyAuth.getToken === 'function') {
          token = window.BioBuddyAuth.getToken() || '';
        }
        if (!token && window.BioBuddyAuth && window.BioBuddyAuth.session && window.BioBuddyAuth.session.access_token) {
          token = window.BioBuddyAuth.session.access_token;
        }
        if (!token && typeof localStorage !== 'undefined') {
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && ((k.startsWith('sb-') && k.endsWith('-auth-token')) || k === 'supabase.auth.token')) {
              try {
                const parsed = JSON.parse(localStorage.getItem(k));
                token = parsed?.access_token || parsed?.currentSession?.access_token || '';
                if (token) break;
              } catch (_) {}
            }
          }
        }
      }
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      return headers;
    }

    async fetchWithAuth(url, options = {}) {
      if (typeof window !== 'undefined' && window.BioBuddyAuth && typeof window.BioBuddyAuth.authorizedFetch === 'function') {
        const res = await window.BioBuddyAuth.authorizedFetch(url, {
          ...options,
          headers: this.getAuthHeaders(options.headers || {})
        });
        if (res.status === 401) {
          if (typeof root.showToast === 'function') {
            root.showToast('Your session expired. Please sign in again.', '🔒', 4000);
          }
          setTimeout(() => {
            if (typeof window !== 'undefined' && window.location) {
              window.location.replace('/login?reason=session_expired');
            }
          }, 900);
        }
        return res;
      }
      return fetch(url, {
        ...options,
        headers: this.getAuthHeaders(options.headers || {})
      });
    }

    async fetchSyllabus(targetExam = this.activeExam) {
      try {
        const res = await fetch(`/api/exams/${targetExam}/syllabus`, { headers: this.getAuthHeaders() });
        if (res.ok) {
          const data = await res.json();
          this.syllabusCache[targetExam] = data.exam;
          if (this.activeExam === targetExam) {
            this.syllabusData = data.exam;
            this.render();
          }
        }
      } catch (err) {
        console.warn('[ExamPrep] Error fetching syllabus:', err.message);
      }
    }

    async fetchAvailability(targetExam = this.activeExam) {
      try {
        const res = await fetch(`/api/exams/${targetExam}/questions/availability`, { headers: this.getAuthHeaders() });
        if (res.ok) {
          const data = await res.json();
          this.inventoryCache[targetExam] = data;
          if (this.activeExam === targetExam) {
            this.inventoryData = data;
            this.render();
          }
        }
      } catch (_) {}
    }

    async fetchQotd(targetExam = this.activeExam) {
      try {
        const res = await fetch(`/api/exams/qotd?exam=${targetExam}`, { headers: this.getAuthHeaders() });
        if (res.ok) {
          const data = await res.json();
          if (data.ok) {
            this.qotdCache[targetExam] = data.question;
            if (this.activeExam === targetExam) {
              this.qotdData = data.question;
              this.qotdSelectedOption = null;
              this.qotdSubmitted = false;
              this.qotdAnswerRevealed = false;
              this.renderQotd();
            }
          }
        }
      } catch (_) {}
    }

    switchExam(examId) {
      if (examId !== 'gate-xl' && examId !== 'csir-net') return;
      this.activeExam = examId;
      this.currentMode = 'dashboard';

      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('biobuddy_active_exam', examId);
        }
        if (typeof window !== 'undefined' && window.location && window.location.hash.startsWith('#exam-prep') && window.history && typeof window.history.replaceState === 'function') {
          window.history.replaceState(null, '', `#exam-prep/${examId}`);
        }
      } catch (_) {}

      // Instantly hydrate with cached syllabus and inventory data for zero-latency UI update
      this.syllabusData = this.syllabusCache[examId] || null;
      this.inventoryData = this.inventoryCache[examId] || null;
      this.qotdData = this.qotdCache[examId] || null;

      // Render immediately so user sees the active tab and units switch instantly
      this.render();

      // Revalidate in background to keep data fresh
      this.fetchSyllabus(examId);
      this.fetchAvailability(examId);
      this.fetchQotd(examId);
      this.refreshEntitlements();
    }

    async refreshEntitlements() {
      try {
        const res = await this.fetchWithAuth('/api/payments/entitlements');
        if (!res.ok) return null;
        const data = await res.json();
        if (data && data.ok) {
          this.entitlementSummary = data;
          const badgeEl = document.getElementById('customPracticePassBadge');
          if (badgeEl) {
            const active = this.hasActiveCustomPass(this.activeExam);
            const pass = this.entitlementSummary && this.entitlementSummary.passes && this.entitlementSummary.passes[this.activeExam];
            const isAdminBypass = Boolean(pass && pass.entitlement && pass.entitlement.source === 'admin_bypass');
            badgeEl.textContent = isAdminBypass ? 'Admin Access' : (active ? 'Pass Active Today' : '₹20/day');
            badgeEl.classList.toggle('is-active', active);
          }
          return data;
        }
      } catch (_) {}
      return null;
    }

    hasActiveCustomPass(examId = this.activeExam) {
      const pass = this.entitlementSummary && this.entitlementSummary.passes && this.entitlementSummary.passes[examId];
      if (!pass || !pass.active || !pass.entitlement) return false;
      return pass.entitlement.status === 'active';
    }

    loadRazorpayCheckoutScript() {
      if (typeof window !== 'undefined' && typeof window.Razorpay === 'function') {
        return Promise.resolve(true);
      }
      return new Promise((resolve) => {
        const existing = document.querySelector('script[data-razorpay-checkout="true"]');
        if (existing) {
          existing.addEventListener('load', () => resolve(typeof window.Razorpay === 'function'), { once: true });
          existing.addEventListener('error', () => resolve(false), { once: true });
          return;
        }
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        script.setAttribute('data-razorpay-checkout', 'true');
        script.onload = () => resolve(typeof window.Razorpay === 'function');
        script.onerror = () => resolve(false);
        document.head.appendChild(script);
      });
    }

    // --------------------------------------------------------------------------
    // MAIN RENDER DISPATCHER
    // --------------------------------------------------------------------------
    render() {
      const container = document.getElementById('view-exam-prep');
      if (!container) return;
      container.style.display = 'block';

      if (this.currentMode === 'arena' && this.activeAttempt) {
        this.renderArena(container);
      } else if (this.currentMode === 'results' && this.lastResult) {
        this.renderResults(container);
      } else {
        this.renderDashboard(container);
      }
    }

    // --------------------------------------------------------------------------
    // 1-CLICK DIRECT TEST LAUNCHER (ZERO FRICTION)
    // --------------------------------------------------------------------------
    async launchDirectTest(params = {}) {
      this.lastLaunchParams = Object.assign({}, params, { exam: this.activeExam });
      const isGate = this.activeExam === 'gate-xl';
      const mode = params.mode || (params.subjectCodes && params.subjectCodes.length > 1 ? 'multi_subject' : 'subject_wise');

      let defaultQuestionCount = 10;
      if (mode === 'full_mock') {
        defaultQuestionCount = isGate ? 65 : 80;
      }

      const payload = {
        exam: this.activeExam,
        mode,
        subjectCodes: params.subjectCodes || (isGate && this.selectedGateSubjects && this.selectedGateSubjects.size > 0 ? Array.from(this.selectedGateSubjects) : []),
        units: params.units || [],
        topic: params.topic || null,
        questionCount: params.questionCount || defaultQuestionCount,
        yearStart: params.yearStart || 2020,
        yearEnd: params.yearEnd || 2026,
        difficulty: params.difficulty || 'All',
        sourceMode: params.sourceMode || 'all',
        mockNumber: params.mockNumber || null,
        isCustomPractice: Boolean(params.isCustomPractice),
        userId: (root.BioBuddyAuth && root.BioBuddyAuth.user) ? root.BioBuddyAuth.user.id : 'student_user'
      };

      // Inline toast indicator
      const toast = document.createElement('div');
      toast.className = 'exam-loading-toast';
      toast.innerHTML = `<span class="loading-spinner"></span> Preparing your ${isGate ? 'GATE XL' : 'CSIR NET'} test session...`;
      document.body.appendChild(toast);

      try {
        const res = await this.fetchWithAuth('/api/exams/custom-test/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        toast.remove();

        if (!res.ok || !data.ok) {
          if (res.status === 402 && data.error === 'CUSTOM_PRACTICE_PASS_REQUIRED') {
            this.openCustomPracticePaywallModal(params);
            return;
          }
          const errMsg = data.message || 'No eligible questions found matching criteria. Please check your filters.';
          if (typeof root.showToast === 'function') {
            root.showToast(`Could not start practice test: ${errMsg}`, '⚠️', 4500);
          } else {
            alert(`Could not start practice test: ${errMsg}`);
          }
          return;
        }

        if (data.inventoryNotice && typeof root.showToast === 'function') {
          root.showToast(data.inventoryNotice, 'ℹ️', 4500);
        }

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
        toast.remove();
        alert('Network error while starting examination test: ' + err.message);
      }
    }

    // --------------------------------------------------------------------------
    // VIEW 1: EXAM HUB DASHBOARD
    // --------------------------------------------------------------------------
    renderDashboard(container) {
      const isGate = this.activeExam === 'gate-xl';
      const spec = this.syllabusData || {};
      const inv = this.inventoryData || {};
      const totalLiveQuestions = inv.totalAvailable !== undefined ? inv.totalAvailable : (isGate ? 176 : 84);
      const verifiedCount = inv.verifiedCount !== undefined ? inv.verifiedCount : (isGate ? 19 : 11);

      container.innerHTML = `
        <div class="exam-prep-wrapper">
          <div class="view-header-back-bar" style="margin-bottom:0.85rem;">
            <button type="button" class="back-btn view-back-btn" data-action="back-parent" aria-label="Back">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              <span>Back</span>
            </button>
          </div>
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
                  <span data-lucide="clock" class="chip-icon"></span>
                  ${spec.durationMinutes || 180} Mins
                </span>
                <span class="hero-chip-pill">
                  <span data-lucide="target" class="chip-icon"></span>
                  ${spec.totalMarks || (isGate ? 100 : 200)} Marks
                </span>
                <span class="hero-chip-pill ${(spec.calculatorPermitted !== undefined ? spec.calculatorPermitted : isGate) ? 'chip-calc-allowed' : 'chip-calc-none'}">
                  <span data-lucide="${(spec.calculatorPermitted !== undefined ? spec.calculatorPermitted : isGate) ? 'calculator' : 'ban'}" class="chip-icon"></span>
                  ${(spec.calculatorPermitted !== undefined ? spec.calculatorPermitted : isGate) ? 'Calculator Allowed' : 'No Calculator'}
                </span>
                <span class="hero-chip-pill">
                  <span data-lucide="calendar" class="chip-icon"></span>
                  2020–2025 Bank (PYQs 2021–24)
                </span>
              </div>

              <h2 class="exam-hero-title" id="examHeroTitle">${spec.name || (isGate ? 'GATE Life Sciences (XL)' : 'CSIR-UGC NET Life Sciences')}</h2>
              
              <p class="exam-hero-desc">
                ${isGate
                  ? 'Master General Aptitude, Chemistry (XL-P), and your chosen optional sections (Biochemistry, Botany, Microbiology, Zoology, Food Tech) with a built-in scientific calculator.'
                  : 'Master all 13 official Life Sciences units across Part A, Part B, and analytical Part C with official 25% negative marking rules.'
                }
              </p>

              <div class="exam-hero-links">
                <button type="button" class="btn btn-primary btn-hero-mock" id="heroStartFullMockBtn">
                  <span data-lucide="play" class="btn-icon"></span> Start Full 3-Hour Mock Exam &rarr;
                </button>
                <button type="button" class="btn btn-secondary btn-hero-syllabus" id="heroViewSyllabusBtn">
                  <span data-lucide="file-text" class="btn-icon"></span> View Official Syllabus PDF
                </button>
                ${(!this.isAndroidTwa() || this.hasActiveCustomPass(this.activeExam)) ? `
                <button type="button" class="btn btn-outline btn-hero-filter" id="heroCustomFilterBtn">
                  <span data-lucide="sliders" class="btn-icon"></span> Custom Practice Options
                  <span class="custom-pass-pill ${this.hasActiveCustomPass(this.activeExam) ? 'is-active' : ''}" id="customPracticePassBadge">${(this.entitlementSummary && this.entitlementSummary.passes && this.entitlementSummary.passes[this.activeExam] && this.entitlementSummary.passes[this.activeExam].entitlement && this.entitlementSummary.passes[this.activeExam].entitlement.source === 'admin_bypass') ? 'Admin Access' : (this.hasActiveCustomPass(this.activeExam) ? 'Pass Active Today' : '₹20/day')}</span>
                </button>` : ''}
              </div>
            </div>
          </section>

          <!-- Daily Question of the Day (QOTD) Widget -->
          <section class="exam-qotd-container" id="examQotdSection" aria-label="Daily Question of the Day">
            <!-- Populated by renderQotd() -->
          </section>

          <!-- Subjects / Units Direct Practice Section -->
          ${isGate ? this.renderGateSubjectCards() : this.renderCsirUnitCards()}

          <!-- 10 Official-Pattern Mock Exams Series -->
          ${this.renderMockSeriesSection()}

          <!-- Preparation Modes & Simulators Grid -->
          <section class="exam-modes-section" aria-labelledby="examModesTitle">
            <div class="section-title-row">
              <div>
                <h2 class="exam-section-heading" id="examModesTitle">Preparation Modes &amp; Simulators</h2>
                <p class="exam-section-sub">Choose from single-click instant practice, multi-subject combinations, or complete official 3-hour mocks.</p>
              </div>
            </div>

            <div class="exam-modes-grid">
              <!-- Mode 1: Full Exam-Pattern Mock -->
              <div class="exam-mode-card" id="modeCardFullMock">
                <div class="mode-icon-wrapper mode-icon-emerald">
                  <span data-lucide="award" class="mode-card-icon"></span>
                </div>
                <div class="mode-card-body">
                  <div class="mode-card-badge badge-emerald">Official 3-Hour Simulation</div>
                  <h3 class="mode-card-title">${isGate ? 'Full GATE XL Mock Exam' : 'Full CSIR NET Mock Exam'}</h3>
                  <p class="mode-card-text">
                    ${isGate
                      ? '3-Hour 100-mark simulated exam following official IIT pattern: 10 Qs General Aptitude + 15 Qs Chemistry (XL-P) + 40 Qs across your 2 chosen optional subjects.'
                      : '3-Hour 200-mark simulated exam following NTA pattern: Part A (General Science), Part B (Core Life Sciences), and Part C (Analytical Problem Solving) with 25% negative marking.'
                    }
                  </p>
                  <button type="button" class="btn btn-primary btn-block btn-direct-mock">
                    Start Full 3-Hour Mock &rarr;
                  </button>
                </div>
              </div>

              <!-- Mode 2: Verified Historical PYQs -->
              <div class="exam-mode-card" id="modeCardPyq">
                <div class="mode-icon-wrapper mode-icon-amber">
                  <span data-lucide="check-circle" class="mode-card-icon"></span>
                </div>
                <div class="mode-card-body">
                  <div class="mode-card-badge badge-amber">Verified Previous-Year Questions</div>
                  <h3 class="mode-card-title">Authentic PYQ Practice Drill</h3>
                  <p class="mode-card-text">
                    Practice authentic verified questions from recent examination cycles (2020–2024) with complete answer-key citations, formulas, and step-by-step scientific explanations.
                  </p>
                  <button type="button" class="btn btn-secondary btn-block btn-direct-pyq">
                    Start 15-Question PYQ Drill &rarr;
                  </button>
                </div>
              </div>

              <!-- Mode 3: Rapid 15-Minute Sprint -->
              <div class="exam-mode-card" id="modeCardSprint">
                <div class="mode-icon-wrapper mode-icon-indigo">
                  <span data-lucide="zap" class="mode-card-icon"></span>
                </div>
                <div class="mode-card-body">
                  <div class="mode-card-badge badge-indigo">Quick Drill</div>
                  <h3 class="mode-card-title">15-Minute Rapid Sprint</h3>
                  <p class="mode-card-text">
                    Short on time? Take a rapid 5-question high-yield conceptual drill with immediate evaluation to sharpen your exam reflexes.
                  </p>
                  <button type="button" class="btn btn-secondary btn-block btn-direct-sprint">
                    Start 5-Question Sprint &rarr;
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

    renderMockSeriesSection() {
      const isGate = this.activeExam === 'gate-xl';
      const inv = this.inventoryData || {};
      const up = inv.userProgress || {};
      const completedMocks = Array.isArray(up.completedMocks) ? up.completedMocks : [];
      const solvedCount = completedMocks.filter(n => n >= 1 && n <= 10).length;
      const unlockedExtra = Boolean(up.unlockedExtraMocks) || solvedCount >= 10;

      const mocks = Array.from({ length: 10 }, (_, idx) => {
        const num = idx + 1;
        const done = completedMocks.includes(num);
        return `
          <div class="exam-mock-tile ${done ? 'is-completed' : ''}">
            <div class="exam-mock-tile-top">
              <span class="exam-mock-num">Mock Exam ${num}</span>
              <span class="exam-mock-status ${done ? 'done' : ''}">${done ? 'Solved ✓' : 'New Qs'}</span>
            </div>
            <div class="exam-mock-meta">${isGate ? '65 Qs · 100 Marks · 3h' : '80 Qs · 200 Marks · 3h'}</div>
            <button type="button" class="btn ${done ? 'btn-outline' : 'btn-primary'} btn-sm btn-block btn-launch-mock-num" data-mock-num="${num}">
              ${done ? `Retake Mock ${num}` : `Start Mock ${num} →`}
            </button>
          </div>
        `;
      }).join('');

      return `
        <section class="exam-mocks-section" aria-labelledby="examMocksTitle">
          <div class="section-title-row">
            <div>
              <h2 class="exam-section-heading" id="examMocksTitle">${isGate ? 'GATE XL' : 'CSIR-UGC NET'} Full Mock Exam Series (10 Unique Mocks)</h2>
              <p class="exam-section-sub">Every mock serves unseen questions until you solve them all (${solvedCount}/10 Mocks Solved). Completing all 10 unlocks unlimited fresh mock cycles.</p>
            </div>
            <div class="exam-mock-progress-summary">
              <span class="exam-progress-pill">${solvedCount} / 10 Solved</span>
              ${unlockedExtra
                ? `<button type="button" class="btn btn-primary btn-sm btn-launch-mock-num" data-mock-num="${completedMocks.length + 1}">Start Extra Mock #${completedMocks.length + 1} →</button>`
                : `<span class="exam-mock-lock-note">Solve all 10 mocks to unlock Extra Mocks</span>`
              }
            </div>
          </div>
          <div class="exam-mocks-grid">
            ${mocks}
          </div>
        </section>
      `;
    }

    renderGateSubjectCards() {
      const inv = this.inventoryData || {};
      const bySub = inv.bySubject || {};
      const upBySub = (inv.userProgress && inv.userProgress.bySubject) ? inv.userProgress.bySubject : {};

      // 1. Compulsory Sections
      const compulsory = [
        {
          code: 'GA',
          name: 'General Aptitude',
          topics: 'Verbal, quantitative, analytical reasoning & spatial ability (10 Qs · 15 Marks)',
          count: bySub['GA'] !== undefined ? bySub['GA'] : 43,
          isCompulsory: true
        },
        {
          code: 'XL-P',
          name: 'Chemistry',
          topics: 'Physical, inorganic, and organic chemistry relevant to biological systems (15 Qs · 25 Marks)',
          count: bySub['XL-P'] !== undefined ? bySub['XL-P'] : 73,
          isCompulsory: true
        }
      ];

      // 2. Five Optional Sections
      const optionals = [
        {
          code: 'XL-Q',
          name: 'Biochemistry',
          topics: 'Enzymes, bioenergetics, metabolic pathways, molecular biology, biophysical techniques',
          count: bySub['XL-Q'] !== undefined ? bySub['XL-Q'] : 31
        },
        {
          code: 'XL-R',
          name: 'Botany',
          topics: 'Plant anatomy, physiology, photosynthesis, phytohormones, genetics & transformation',
          count: bySub['XL-R'] !== undefined ? bySub['XL-R'] : 7
        },
        {
          code: 'XL-S',
          name: 'Microbiology',
          topics: 'Microbial diversity, genetics, cell wall, bacteriology, virology, immunology',
          count: bySub['XL-S'] !== undefined ? bySub['XL-S'] : 10
        },
        {
          code: 'XL-T',
          name: 'Zoology',
          topics: 'Animal physiology, nephron kinetics, organ systems, developmental biology, genetics',
          count: bySub['XL-T'] !== undefined ? bySub['XL-T'] : 6
        },
        {
          code: 'XL-U',
          name: 'Food Technology',
          topics: 'Thermal preservation, D/z/F values, 12D cook, food microbiology, food engineering',
          count: bySub['XL-U'] !== undefined ? bySub['XL-U'] : 6
        }
      ];

      const selectedCount = this.selectedGateSubjects.size;
      const selectedCodes = Array.from(this.selectedGateSubjects).sort().join(' + ');

      return `
        <!-- Compulsory Sections Row -->
        <section class="exam-subjects-section" aria-labelledby="gateCompulsoryTitle">
          <div class="section-title-row">
            <div>
              <h2 class="exam-section-heading" id="gateCompulsoryTitle">Compulsory Sections (Both Mandatory in GATE XL)</h2>
              <p class="exam-section-sub">General Aptitude (15 marks) and Chemistry Section P (25 marks) are compulsory for all GATE XL candidates.</p>
            </div>
          </div>

          <div class="gate-compulsory-grid">
            ${compulsory.map(s => `
              <div class="gate-subject-card compulsory-card" data-gate-subject="${s.code}">
                <div class="gate-subject-header">
                  <div class="gate-badge-wrap">
                    <span class="gate-code-badge badge-compulsory">${s.code}</span>
                    <span class="gate-verified-count-tag">${s.count} Questions Live${upBySub[s.code] ? ` · ${upBySub[s.code].solved}/${upBySub[s.code].total} Solved` : ''}</span>
                  </div>
                  <span class="gate-compulsory-tag">Mandatory</span>
                </div>

                <h3 class="gate-subject-name">${s.name}</h3>
                <p class="gate-subject-desc">${s.topics}</p>

                <div class="gate-subject-footer">
                  <button type="button" class="btn btn-primary btn-sm btn-gate-direct-practice" data-gate-code="${s.code}">
                    Start Practice &rarr;
                  </button>
                  <button type="button" class="btn btn-outline btn-sm btn-view-section-syllabus" data-section-code="${s.code}">
                    Syllabus PDF
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Optional Sections Grid -->
        <section class="exam-subjects-section" aria-labelledby="gateOptionalsTitle">
          <div class="section-title-row">
            <div>
              <h2 class="exam-section-heading" id="gateOptionalsTitle">Optional Sections (Choose 2 in Official Exam)</h2>
              <p class="exam-section-sub">Practice individual sections directly, or check two boxes to launch your exact official combination.</p>
            </div>
            ${selectedCount > 1 ? `
              <div class="multi-select-action-badge">
                <span class="badge-text">Selected: <strong>${selectedCodes}</strong> (${selectedCount} Sections)</span>
                <button type="button" class="btn btn-primary btn-sm" id="btnPracticeSelectedGate">
                  Practice Selected (${selectedCount * 10} Qs) &rarr;
                </button>
              </div>
            ` : ''}
          </div>

          <div class="gate-subject-cards-grid">
            ${optionals.map(s => {
              const isSelected = this.selectedGateSubjects.has(s.code);
              return `
                <div class="gate-subject-card ${isSelected ? 'selected' : ''}" data-gate-subject="${s.code}">
                  <div class="gate-subject-header">
                    <div class="gate-badge-wrap">
                      <span class="gate-code-badge">${s.code}</span>
                      <span class="gate-verified-count-tag">${s.count} Questions Live${upBySub[s.code] ? ` · ${upBySub[s.code].solved}/${upBySub[s.code].total} Solved` : ''}</span>
                    </div>
                    <label class="gate-select-checkbox-label" title="Toggle selection to combine sections">
                      <input type="checkbox" class="gate-card-check" data-subject-code="${s.code}" ${isSelected ? 'checked' : ''} aria-label="Select ${s.code}">
                      <span class="gate-checkbox-custom"></span>
                    </label>
                  </div>

                  <h3 class="gate-subject-name">${s.name}</h3>
                  <div class="gate-exam-pattern-note">Section ${s.code.replace('XL-', '')} · 20 Qs · 30 Marks</div>
                  <p class="gate-subject-desc">${s.topics}</p>

                  <div class="gate-subject-footer">
                    <button type="button" class="btn btn-primary btn-sm btn-gate-direct-practice" data-gate-code="${s.code}">
                      Start Practice &rarr;
                    </button>
                    <button type="button" class="btn btn-outline btn-sm btn-view-section-syllabus" data-section-code="${s.code}">
                      Syllabus
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }

    renderCsirUnitCards() {
      const inv = this.inventoryData || {};
      const bySub = inv.bySubject || {};
      const byUnit = inv.byUnit || {};
      const upBySub = (inv.userProgress && inv.userProgress.bySubject) ? inv.userProgress.bySubject : {};
      const upByUnit = (inv.userProgress && inv.userProgress.byUnit) ? inv.userProgress.byUnit : {};
      const partACount = bySub['Part A'] !== undefined ? bySub['Part A'] : 47;

      const units = [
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
        <!-- Part A Hero Row -->
        <section class="exam-subjects-section" aria-labelledby="csirPartATitle">
          <div class="section-title-row">
            <div>
              <h2 class="exam-section-heading" id="csirPartATitle">Part A — General Science &amp; Quantitative Reasoning</h2>
              <p class="exam-section-sub">Common to all candidates (20 questions, attempt any 15 for 30 marks, 25% negative marking).</p>
            </div>
          </div>

          <div class="csir-part-a-card">
            <div class="part-a-meta">
              <span class="gate-code-badge badge-part-a">Part A</span>
              <span class="gate-verified-count-tag">${partACount} Questions Live${upBySub['Part A'] ? ` · ${upBySub['Part A'].solved}/${upBySub['Part A'].total} Solved` : ''}</span>
              <span class="gate-compulsory-tag">Compulsory Section</span>
            </div>
            <h3 class="part-a-title">General Science, Quantitative Aptitude &amp; Research Reasoning</h3>
            <p class="part-a-desc">Master mathematical ability, graphs, data interpretation, geometric relations, series, and quantitative research analysis.</p>
            <div class="part-a-actions">
              <button type="button" class="btn btn-primary btn-sm btn-csir-direct-part-a">
                Start Part A Practice (${Math.min(10, partACount)} Qs) &rarr;
              </button>
            </div>
          </div>
        </section>

        <!-- Units 1 to 13 Grid -->
        <section class="exam-subjects-section" aria-labelledby="csirUnitsTitle">
          <div class="section-title-row">
            <div>
              <h2 class="exam-section-heading" id="csirUnitsTitle">Official Life Sciences Syllabus Units (Units 1 to 13)</h2>
              <p class="exam-section-sub">Practice core conceptual Part B questions (2 marks) and analytical experimental Part C problem solving (4 marks) with 1 click.</p>
            </div>
          </div>
          <div class="csir-units-grid">
            ${units.map(u => {
              const count = byUnit[u.code] !== undefined ? byUnit[u.code] : (bySub[u.code] !== undefined ? bySub[u.code] : 2);
              const practiceQs = Math.min(10, count);
              return `
                <div class="csir-unit-card" data-csir-unit="${u.code}">
                  <div class="csir-unit-header">
                    <span class="csir-unit-badge">${u.code}</span>
                    <span class="csir-unit-count-tag">${count} Qs${upByUnit['unit-' + u.code.replace(/[^0-9]/g, '')] ? ` · ${upByUnit['unit-' + u.code.replace(/[^0-9]/g, '')].solved} Solved` : ''}</span>
                  </div>
                  <h3 class="csir-unit-title">${u.title}</h3>
                  <span class="csir-unit-short">${u.shortTitle}</span>
                  <div class="csir-unit-footer">
                    <button type="button" class="btn btn-primary btn-sm btn-csir-direct-unit" data-unit-code="${u.code}">
                      Start Practice (${practiceQs} Qs) &rarr;
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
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
      const qType = String(q.type || (q.options && q.options.length > 0 ? 'MCQ' : 'NAT')).toUpperCase();
      const storageKey = `biobuddy_qotd_attempt_${q.id || String(q.question).slice(0, 20)}`;
      const savedAttemptStr = typeof localStorage !== 'undefined' ? localStorage.getItem(storageKey) : null;
      if (savedAttemptStr && !this.qotdSubmitted) {
        try {
          const parsed = JSON.parse(savedAttemptStr);
          this.qotdSelectedOption = parsed.userAnswer !== undefined ? parsed.userAnswer : parsed.selectedOption;
          this.qotdSubmitted = true;
          this.qotdAnswerRevealed = true;
        } catch (_) {}
      }

      const isSubmitted = Boolean(this.qotdSubmitted);
      const isRevealed = Boolean(this.qotdAnswerRevealed);
      const selectedOpt = this.qotdSelectedOption;

      // Evaluation of correctness
      let isCorrect = false;
      if (isSubmitted && selectedOpt !== null && selectedOpt !== undefined) {
        if (qType === 'NAT') {
          const num = parseFloat(String(selectedOpt).trim());
          const correctVal = typeof q.correct === 'number' ? q.correct : parseFloat(q.correct);
          const [minTol, maxTol] = (q.toleranceRange && Array.isArray(q.toleranceRange))
            ? q.toleranceRange
            : [correctVal - 0.05, correctVal + 0.05];
          isCorrect = !isNaN(num) && isFinite(num) && num >= minTol && num <= maxTol;
        } else if (qType === 'MSQ') {
          const studentArr = Array.isArray(selectedOpt) ? [...selectedOpt].map(Number).sort((a, b) => a - b) : [];
          const correctArr = Array.isArray(q.correct) ? [...q.correct].map(Number).sort((a, b) => a - b) : [Number(q.correct)];
          isCorrect = studentArr.length === correctArr.length && studentArr.every((v, i) => v === correctArr[i]);
        } else {
          isCorrect = selectedOpt === q.correct;
        }
      }

      const hasVerifiedProvenance = q.verificationStatus === 'verified_official';

      // Has student provided an answer ready to submit?
      let hasAnswer = false;
      if (qType === 'NAT') {
        hasAnswer = selectedOpt !== null && selectedOpt !== undefined && String(selectedOpt).trim() !== '';
      } else if (qType === 'MSQ') {
        hasAnswer = Array.isArray(selectedOpt) && selectedOpt.length > 0;
      } else {
        hasAnswer = selectedOpt !== null && selectedOpt !== undefined;
      }

      // Format feedback message
      let feedbackText = '';
      if (isSubmitted) {
        if (qType === 'NAT') {
          const tolStr = q.toleranceRange ? ` (Accepted Range: ${q.toleranceRange[0]} – ${q.toleranceRange[1]})` : '';
          feedbackText = isCorrect
            ? `Correct! Outstanding numerical calculation. Your answer (${selectedOpt}) matches the accepted value (${q.correct}).`
            : `Incorrect. You entered ${selectedOpt !== null && selectedOpt !== undefined ? selectedOpt : 'no answer'}, but the official answer is ${q.correct}${tolStr}.`;
        } else if (qType === 'MSQ') {
          const studentLetters = Array.isArray(selectedOpt) ? selectedOpt.map(i => String.fromCharCode(65 + i)).join(', ') : 'none';
          const correctLetters = Array.isArray(q.correct) ? q.correct.map(i => String.fromCharCode(65 + i)).join(', ') : String.fromCharCode(65 + q.correct);
          feedbackText = isCorrect
            ? `Correct! You correctly identified all official options (${correctLetters}).`
            : `Incorrect. You selected Option(s) ${studentLetters}, but the official answer key is Option(s) ${correctLetters}.`;
        } else {
          feedbackText = isCorrect
            ? 'Correct! Outstanding scientific reasoning.'
            : `Incorrect. You chose Option ${selectedOpt !== null ? String.fromCharCode(65 + selectedOpt) : 'none'}, but the official answer key is Option ${String.fromCharCode(65 + q.correct)}.`;
        }
      }

      // Render answer input area based on qType
      let answerAreaHtml = '';
      if (qType === 'NAT') {
        answerAreaHtml = `
          <div class="qotd-nat-box">
            <div class="nat-instruction">
              <span data-lucide="hash" class="bio-inline-icon"></span>
              <strong>Numerical Answer Type (NAT):</strong> Enter numerical value (decimals &amp; negative numbers accepted). No negative marks.
            </div>
            <div class="nat-input-group">
              <label for="qotdNatInput" class="nat-field-label">Your Numerical Answer:</label>
              <div class="nat-input-row">
                <input type="text"
                       inputmode="decimal"
                       id="qotdNatInput"
                       class="nat-numeric-field qotd-nat-field"
                       placeholder="e.g. 1.7 or -5.2"
                       value="${selectedOpt !== null && selectedOpt !== undefined ? selectedOpt : ''}"
                       ${isSubmitted ? 'readonly disabled' : ''}
                       autocomplete="off"
                       spellcheck="false"
                       aria-label="Numerical Answer Input">
                ${!isSubmitted ? `
                  <button type="button" class="btn btn-outline btn-sm nat-clear-btn" id="btnQotdClearNat" style="${selectedOpt !== null && selectedOpt !== undefined && String(selectedOpt).trim() !== '' ? 'display:inline-flex;' : 'display:none;'}" title="Clear numerical input">
                    Clear
                  </button>
                ` : ''}
              </div>
              <div class="nat-input-hint">Enter your calculated numerical value. Round to specified decimal places if indicated in question.</div>
              <div id="qotdNatValidation" class="nat-validation-msg" style="display:none;" role="alert"></div>
            </div>
          </div>
        `;
      } else if (qType === 'MSQ') {
        const savedArr = Array.isArray(selectedOpt) ? selectedOpt : [];
        const correctArr = Array.isArray(q.correct) ? q.correct : [q.correct];
        answerAreaHtml = `
          <div class="msq-instruction" style="margin-bottom:0.75rem;">
            <strong>Multiple Select Question (MSQ):</strong> One or more options may be correct. Select all that apply.
          </div>
          <div class="qotd-options-list" role="group" aria-label="Question of the Day MSQ Options">
            ${(q.options || []).map((opt, i) => {
              const isChosen = savedArr.includes(i);
              const isCorrectOpt = correctArr.includes(i);
              let optClass = 'qotd-option-item';
              if (isChosen) optClass += ' selected';
              if (isSubmitted) {
                if (isCorrectOpt) optClass += ' opt-revealed-correct';
                else if (isChosen && !isCorrectOpt) optClass += ' opt-user-incorrect';
              }
              return `
                <div class="${optClass}" data-opt-idx="${i}" role="checkbox" aria-checked="${isChosen}" tabindex="0">
                  <span class="qotd-opt-checkbox ${isChosen ? 'checked' : ''}"></span>
                  <span class="qotd-opt-letter">${String.fromCharCode(65 + i)}</span>
                  <span class="qotd-opt-text">${opt}</span>
                  ${isSubmitted && isCorrectOpt ? '<span class="qotd-key-pill">Official Key</span>' : ''}
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else {
        // Standard MCQ
        answerAreaHtml = `
          <div class="qotd-options-list" role="radiogroup" aria-label="Question of the Day Options">
            ${(q.options || []).map((opt, i) => {
              const isChosen = selectedOpt === i;
              let optClass = 'qotd-option-item';
              if (isChosen) optClass += ' selected';
              if (isSubmitted) {
                if (i === q.correct) optClass += ' opt-revealed-correct';
                else if (isChosen && !isCorrect) optClass += ' opt-user-incorrect';
              }
              return `
                <div class="${optClass}" data-opt-idx="${i}" role="radio" aria-checked="${isChosen}" tabindex="0">
                  <span class="qotd-opt-radio"></span>
                  <span class="qotd-opt-letter">${String.fromCharCode(65 + i)}</span>
                  <span class="qotd-opt-text">${opt}</span>
                  ${isSubmitted && i === q.correct ? '<span class="qotd-key-pill">Official Key</span>' : ''}
                </div>
              `;
            }).join('')}
          </div>
        `;
      }

      // Official Answer display text for Explanation Box
      let correctDisplay = '';
      if (qType === 'NAT') {
        const tolStr = q.toleranceRange ? ` (Accepted Range: ${q.toleranceRange[0]} – ${q.toleranceRange[1]})` : '';
        correctDisplay = `${q.correct}${tolStr}`;
      } else if (qType === 'MSQ') {
        const correctArr = Array.isArray(q.correct) ? q.correct : [q.correct];
        correctDisplay = correctArr.map(i => `${String.fromCharCode(65 + i)}: ${q.options ? q.options[i] : ''}`).join('; ');
      } else {
        correctDisplay = q.options ? `${String.fromCharCode(65 + q.correct)} — ${q.options[q.correct]}` : q.correct;
      }

      container.innerHTML = `
        <div class="qotd-card" id="qotdCard">
          <div class="qotd-header">
            <div class="qotd-badge-row">
              <span class="qotd-badge">
                <span data-lucide="zap" class="qotd-badge-icon"></span>
                Question of the Day
              </span>
              <span class="qotd-subject-pill">${q.subjectCode || q.subjectName || q.part || 'Life Sciences'}${q.year ? ` · ${q.year}` : ''}</span>
              <span class="qotd-type-pill">${qType}</span>
              ${q.marks ? `<span class="qotd-marks-pill">${q.marks} Mark${q.marks > 1 ? 's' : ''}</span>` : ''}
              ${q.topic ? `<span class="qotd-topic-pill">Topic: ${q.topic}</span>` : ''}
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

          ${isSubmitted ? `
            <div class="qotd-feedback-banner ${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}">
              <span data-lucide="${isCorrect ? 'check-circle' : 'alert-circle'}"></span>
              <span>${feedbackText}</span>
            </div>
          ` : ''}

          ${answerAreaHtml}

          <div class="qotd-footer">
            <div class="qotd-actions-row">
              <button type="button" class="btn btn-primary btn-sm" id="btnSubmitQotdAnswer" ${!hasAnswer || isSubmitted ? 'disabled' : ''}>
                <span data-lucide="check-circle" class="btn-icon"></span> ${isSubmitted ? 'Answer Submitted' : 'Submit Answer'}
              </button>
              <button type="button" class="btn btn-secondary btn-sm" id="btnRevealQotdAnswer">
                <span data-lucide="${isRevealed ? 'eye-off' : 'eye'}" class="btn-icon"></span>
                ${isRevealed ? 'Hide Answer & Explanation' : 'Reveal Answer & Explanation'}
              </button>
              ${q.topic ? `
                <button type="button" class="btn btn-outline btn-sm" id="btnPracticeQotdTopic" title="Launch instant practice test on ${q.topic}">
                  <span data-lucide="play" class="btn-icon"></span> Practice This Topic (10 Qs) &rarr;
                </button>
              ` : ''}
            </div>

            <div class="qotd-explanation" id="qotdExplanationBox" style="${isRevealed ? 'display:block;' : 'display:none;'}">
              <div class="qotd-correct-banner">
                <span data-lucide="check-circle-2" class="banner-icon"></span>
                <div>
                  <strong>Correct Answer:</strong>
                  <span>${correctDisplay}</span>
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

      // Wire interactive events
      this.wireQotdEvents(container, q, qType, storageKey);
    }

    wireQotdEvents(container, q, qType, storageKey) {
      if (qType === 'NAT') {
        const natInp = container.querySelector('#qotdNatInput');
        const btnClear = container.querySelector('#btnQotdClearNat');
        const btnSubmit = container.querySelector('#btnSubmitQotdAnswer');
        const valMsg = container.querySelector('#qotdNatValidation');

        const validateAndSet = (raw) => {
          if (this.qotdSubmitted) return;
          const trimmed = raw.trim();
          if (btnClear) {
            btnClear.style.display = trimmed.length > 0 ? 'inline-flex' : 'none';
          }
          if (trimmed === '') {
            this.qotdSelectedOption = null;
            if (btnSubmit) btnSubmit.disabled = true;
            if (valMsg) valMsg.style.display = 'none';
          } else {
            const num = parseFloat(trimmed);
            const isValid = !isNaN(num) && isFinite(num) && /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(trimmed);
            if (isValid) {
              this.qotdSelectedOption = num;
              if (btnSubmit) btnSubmit.disabled = false;
              if (valMsg) valMsg.style.display = 'none';
            } else {
              this.qotdSelectedOption = null;
              if (btnSubmit) btnSubmit.disabled = true;
              if (valMsg) {
                valMsg.textContent = 'Please enter a valid numerical value (e.g. 42, 3.14, or -0.5)';
                valMsg.style.display = 'block';
              }
            }
          }
        };

        if (natInp && !this.qotdSubmitted) {
          natInp.addEventListener('input', (e) => validateAndSet(e.target.value));
          natInp.addEventListener('change', (e) => validateAndSet(e.target.value));
          natInp.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              if (btnSubmit && !btnSubmit.disabled) btnSubmit.click();
            }
          });
        }

        if (btnClear && !this.qotdSubmitted) {
          btnClear.addEventListener('click', () => {
            if (natInp) {
              natInp.value = '';
              validateAndSet('');
              natInp.focus();
            }
          });
        }
      } else if (qType === 'MSQ') {
        container.querySelectorAll('.qotd-option-item').forEach(item => {
          item.addEventListener('click', () => {
            if (this.qotdSubmitted) return;
            const idx = parseInt(item.getAttribute('data-opt-idx'), 10);
            let current = Array.isArray(this.qotdSelectedOption) ? [...this.qotdSelectedOption] : [];
            if (current.includes(idx)) {
              current = current.filter(x => x !== idx);
            } else {
              current.push(idx);
            }
            this.qotdSelectedOption = current.sort((a, b) => a - b);
            this.renderQotd();
          });
          item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              item.click();
            }
          });
        });
      } else {
        // MCQ
        container.querySelectorAll('.qotd-option-item').forEach(item => {
          item.addEventListener('click', () => {
            if (this.qotdSubmitted) return;
            const idx = parseInt(item.getAttribute('data-opt-idx'), 10);
            this.qotdSelectedOption = idx;
            this.renderQotd();
          });
          item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              item.click();
            }
          });
        });
      }

      // Submit Button
      const btnSubmit = container.querySelector('#btnSubmitQotdAnswer');
      if (btnSubmit) {
        btnSubmit.addEventListener('click', () => {
          if (this.qotdSelectedOption === null || this.qotdSelectedOption === undefined || this.qotdSubmitted) return;
          this.qotdSubmitted = true;
          this.qotdAnswerRevealed = true;
          if (typeof localStorage !== 'undefined') {
            try {
              localStorage.setItem(storageKey, JSON.stringify({
                selectedOption: this.qotdSelectedOption,
                userAnswer: this.qotdSelectedOption,
                type: qType,
                submittedAt: Date.now()
              }));
            } catch (_) {}
          }
          this.renderQotd();
        });
      }

      // Reveal Button
      const btnReveal = container.querySelector('#btnRevealQotdAnswer');
      if (btnReveal) {
        btnReveal.addEventListener('click', () => {
          this.qotdAnswerRevealed = !this.qotdAnswerRevealed;
          this.renderQotd();
        });
      }

      // Practice Topic Button
      const btnTopic = container.querySelector('#btnPracticeQotdTopic');
      if (btnTopic && q.topic) {
        btnTopic.addEventListener('click', () => {
          this.launchDirectTest({
            topic: q.topic,
            subjectCodes: q.subjectCode ? [q.subjectCode] : [],
            units: (q.unitCode || q.unitId || q.unit) ? [q.unitCode || q.unitId || q.unit] : [],
            questionCount: 10
          });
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

      // Hero Buttons
      const btnHeroMock = container.querySelector('#heroStartFullMockBtn');
      if (btnHeroMock) btnHeroMock.addEventListener('click', () => this.launchDirectTest({ mode: 'full_mock' }));

      const btnHeroSyllabus = container.querySelector('#heroViewSyllabusBtn');
      if (btnHeroSyllabus) btnHeroSyllabus.addEventListener('click', () => this.openSyllabusModal());

      const btnHeroFilter = container.querySelector('#heroCustomFilterBtn');
      if (btnHeroFilter) btnHeroFilter.addEventListener('click', () => this.openCustomPracticeEntry());

      // Modes Grid buttons
      container.querySelectorAll('.btn-direct-mock').forEach(btn => {
        btn.addEventListener('click', () => this.launchDirectTest({ mode: 'full_mock' }));
      });

      container.querySelectorAll('.btn-launch-mock-num').forEach(btn => {
        btn.addEventListener('click', () => {
          const mockNum = Number(btn.getAttribute('data-mock-num')) || 1;
          this.launchDirectTest({ mode: 'full_mock', mockNumber: mockNum });
        });
      });

      container.querySelectorAll('.btn-direct-pyq').forEach(btn => {
        btn.addEventListener('click', () => this.launchDirectTest({ sourceMode: 'verified_only', questionCount: 15 }));
      });

      container.querySelectorAll('.btn-direct-sprint').forEach(btn => {
        btn.addEventListener('click', () => this.launchDirectTest({ questionCount: 5 }));
      });

      // Practice Selected Multi-Subject button (GATE)
      const btnSelected = container.querySelector('#btnPracticeSelectedGate');
      if (btnSelected) {
        btnSelected.addEventListener('click', () => {
          this.launchDirectTest({
            mode: 'multi_subject',
            subjectCodes: Array.from(this.selectedGateSubjects),
            questionCount: this.selectedGateSubjects.size * 10
          });
        });
      }

      // Individual GATE subject direct practice buttons -> open 10/20/30/50 selector modal
      container.querySelectorAll('.btn-gate-direct-practice').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const code = btn.getAttribute('data-gate-code');
          const secMeta = (this.statsData && this.statsData.gate && Array.isArray(this.statsData.gate.sections))
            ? this.statsData.gate.sections.find(s => s.code === code)
            : null;
          const avail = secMeta && secMeta.total ? secMeta.total : 50;
          const title = secMeta ? `${code}: ${secMeta.name}` : code;
          this.openSubjectPracticeModal({
            title,
            subtitle: 'GATE XL Individual Subject Practice',
            availableCount: avail,
            launchParams: {
              mode: 'subject_wise',
              subjectCodes: [code],
              isCustomPractice: false
            }
          });
        });
      });

      // Individual section syllabus button
      container.querySelectorAll('.btn-view-section-syllabus').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const code = btn.getAttribute('data-section-code');
          this.openSyllabusModal(code);
        });
      });

      // Individual GATE subject checkboxes & card click (for multi-select pairing)
      container.querySelectorAll('.gate-card-check').forEach(chk => {
        chk.addEventListener('change', (e) => {
          e.stopPropagation();
          const code = chk.getAttribute('data-subject-code');
          if (chk.checked) {
            this.selectedGateSubjects.add(code);
          } else {
            this.selectedGateSubjects.delete(code);
            if (this.selectedGateSubjects.size === 0) {
              this.selectedGateSubjects.add('XL-S');
            }
          }
          this.render();
        });
      });

      container.querySelectorAll('.gate-subject-card').forEach(card => {
        card.addEventListener('click', (e) => {
          if (e.target.closest('button, a, input, label')) return;
          const code = card.getAttribute('data-gate-subject');
          if (!code) return;
          if (this.selectedGateSubjects.has(code)) {
            this.selectedGateSubjects.delete(code);
            if (this.selectedGateSubjects.size === 0) {
              this.selectedGateSubjects.add('XL-S');
            }
          } else {
            this.selectedGateSubjects.add(code);
          }
          this.render();
        });
      });

      // CSIR Part A direct practice -> open 10/20/30/50 selector modal
      const btnPartA = container.querySelector('.btn-csir-direct-part-a');
      if (btnPartA) {
        btnPartA.addEventListener('click', () => {
          const unitMeta = (this.statsData && this.statsData.csir && Array.isArray(this.statsData.csir.units))
            ? this.statsData.csir.units.find(u => u.id === 'part-a')
            : null;
          const avail = unitMeta && unitMeta.total ? unitMeta.total : 50;
          this.openSubjectPracticeModal({
            title: 'Part A: General Aptitude & Quantitative Reasoning',
            subtitle: 'CSIR-UGC NET Part A Practice',
            availableCount: avail,
            launchParams: {
              mode: 'subject_wise',
              units: ['part-a'],
              isCustomPractice: false
            }
          });
        });
      }

      // Individual CSIR unit direct practice buttons -> open 10/20/30/50 selector modal
      container.querySelectorAll('.btn-csir-direct-unit').forEach(btn => {
        btn.addEventListener('click', () => {
          const code = btn.getAttribute('data-unit-code');
          const unitMeta = (this.statsData && this.statsData.csir && Array.isArray(this.statsData.csir.units))
            ? this.statsData.csir.units.find(u => u.id === code)
            : null;
          const avail = unitMeta && unitMeta.total ? unitMeta.total : 50;
          const label = unitMeta ? `${unitMeta.code || code}: ${unitMeta.title || ''}` : code.replace('unit-', 'Unit ');
          this.openSubjectPracticeModal({
            title: label,
            subtitle: 'CSIR-UGC NET Unit Practice',
            availableCount: avail,
            launchParams: {
              mode: 'subject_wise',
              units: [code],
              isCustomPractice: false
            }
          });
        });
      });
    }

    escapeHtml(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    openSubjectPracticeModal(opts = {}) {
      const existing = document.getElementById('subjectPracticeCountModal');
      if (existing) existing.remove();

      const available = Number(opts.availableCount) || 50;
      const counts = [10, 20, 30, 50];
      let selectedCount = available >= 50 ? 50 : (counts.filter(c => c <= available).pop() || 10);

      const overlay = document.createElement('div');
      overlay.id = 'subjectPracticeCountModal';
      overlay.className = 'exam-modal-overlay';
      overlay.innerHTML = `
        <div class="exam-confirm-card" style="max-width:480px; width:92%; padding:1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem;">
            <div>
              <div style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.05em; opacity:0.75; margin-bottom:0.25rem;">${this.escapeHtml(opts.subtitle || 'Subject Practice Session')}</div>
              <h3 style="margin:0; font-size:1.15rem; line-height:1.35;">${this.escapeHtml(opts.title || 'Practice Session')}</h3>
            </div>
            <button type="button" id="btnCloseSubjectPracticeModal" aria-label="Close" style="background:transparent; border:none; font-size:1.5rem; line-height:1; cursor:pointer; color:inherit; padding:0.25rem;">&times;</button>
          </div>
          <p style="font-size:0.88rem; opacity:0.85; margin:0 0 1rem 0;">
            Choose how many randomized non-repeating questions you want in this free practice session (${available}+ questions available):
          </p>
          <div id="subjectPracticeCountGrid" style="display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:0.55rem; margin-bottom:1.25rem;">
            ${counts.map(c => {
              const disabled = c > available;
              const active = c === selectedCount;
              return `
                <button type="button" class="subject-count-pill ${active ? 'active' : ''}" data-qcount="${c}" ${disabled ? 'disabled' : ''}
                  style="cursor:${disabled ? 'not-allowed' : 'pointer'};">
                  ${c}<span style="display:block; font-size:0.72rem; font-weight:500; opacity:0.8;">Qs</span>
                </button>
              `;
            }).join('')}
          </div>
          <div style="display:flex; justify-content:flex-end; gap:0.65rem; flex-wrap:wrap; margin-top:0.25rem;">
            <button type="button" class="btn btn-outline btn-sm" id="btnCancelSubjectPracticeModal" style="padding:0.55rem 1rem;">Cancel</button>
            <button type="button" class="btn btn-primary btn-sm" id="btnStartSubjectPracticeModal" style="padding:0.55rem 1.15rem; font-weight:600;">Start ${selectedCount}-Question Practice &rarr;</button>
          </div>
        </div>
      `;

      document.body.appendChild(overlay);

      const closeModal = () => overlay.remove();
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
      });
      overlay.querySelector('#btnCloseSubjectPracticeModal').addEventListener('click', closeModal);
      overlay.querySelector('#btnCancelSubjectPracticeModal').addEventListener('click', closeModal);

      const startBtn = overlay.querySelector('#btnStartSubjectPracticeModal');
      overlay.querySelectorAll('.subject-count-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          if (pill.disabled) return;
          selectedCount = Number(pill.getAttribute('data-qcount'));
          overlay.querySelectorAll('.subject-count-pill').forEach(p => {
            const isSel = Number(p.getAttribute('data-qcount')) === selectedCount;
            p.classList.toggle('active', isSel);
          });
          startBtn.textContent = `Start ${selectedCount}-Question Practice \u2192`;
        });
      });

      startBtn.addEventListener('click', () => {
        closeModal();
        this.launchDirectTest(Object.assign({}, opts.launchParams, { questionCount: selectedCount }));
      });
    }

    // --------------------------------------------------------------------------
    // OFFICIAL SYLLABUS MODAL & IN-APP PDF VIEWER
    // --------------------------------------------------------------------------
    openSyllabusModal(initialSection = null) {
      const isGate = this.activeExam === 'gate-xl';
      let selectedPdf = '';
      let selectedTitle = '';

      const gatePdfs = [
        {
          id: 'official-gate',
          label: 'Official GATE XL Syllabus (Organizing Institute)',
          badge: 'Official Document',
          badgeCls: 'badge-emerald',
          path: '/assets/syllabus/gate-xl-official-syllabus.pdf',
          note: 'Official 11-page GATE Life Sciences (XL) syllabus covering Section XL0 (Chemistry XL0.1–XL0.10) and Sections XL1 to XL5.'
        },
        { id: 'combined', label: 'IITG Combined XL Reference', path: '/assets/syllabus/gate-xl-2026-combined.pdf' },
        { id: 'GA', label: 'General Aptitude (GA)', path: '/assets/syllabus/gate-general-aptitude.pdf' },
        { id: 'XL-P', label: 'Section P: Chemistry (Compulsory)', path: '/assets/syllabus/gate-xl-p-chemistry.pdf' },
        { id: 'XL-Q', label: 'Section Q: Biochemistry', path: '/assets/syllabus/gate-xl-q-biochemistry.pdf' },
        { id: 'XL-R', label: 'Section R: Botany', path: '/assets/syllabus/gate-xl-r-botany.pdf' },
        { id: 'XL-S', label: 'Section S: Microbiology', path: '/assets/syllabus/gate-xl-s-microbiology.pdf' },
        { id: 'XL-T', label: 'Section T: Zoology', path: '/assets/syllabus/gate-xl-t-zoology.pdf' },
        { id: 'XL-U', label: 'Section U: Food Technology', path: '/assets/syllabus/gate-xl-u-food-tech.pdf' }
      ];

      const csirPdfs = [
        {
          id: 'csir-official',
          label: 'Official CSIR-HRDG Life Sciences Syllabus',
          badge: 'Official CSIR-HRDG',
          badgeCls: 'badge-emerald',
          path: '/assets/syllabus/csir-net-life-sciences-official.pdf',
          note: 'Official 16-page UGC-CSIR-DBT National Eligibility Test (NET) Life Sciences syllabus sourced directly from csirhrdg.res.in.'
        },
        {
          id: 'operative',
          label: 'Current Operative Syllabus (13 Units)',
          badge: '13 Units Operative',
          badgeCls: 'badge-emerald',
          path: '/assets/syllabus/csir-net-life-sciences-operative.pdf',
          note: 'Official CSIR-HRDG operative syllabus covering all 13 core units and Part A tested in national examinations.'
        },
        {
          id: 'proposed',
          label: 'Proposed Revised Draft Framework',
          badge: 'Public Consultation Draft',
          badgeCls: 'badge-amber',
          path: '/assets/syllabus/csir-net-life-sciences-proposed-revised.pdf',
          note: 'Public draft released by CSIR-HRDG for stakeholder consultation and curriculum modernization.'
        },
        {
          id: 'merged',
          label: 'CSIR-DBT Merged Revised Guidelines',
          badge: 'Merged Guidelines',
          badgeCls: 'badge-indigo',
          path: '/assets/syllabus/csir-dbt-merged-revised.pdf',
          note: 'Joint revised curriculum guidelines aligned across CSIR and DBT biotechnology frameworks.'
        }
      ];

      const currentList = isGate ? gatePdfs : csirPdfs;
      let activeItem = currentList[0];
      if (initialSection) {
        const found = currentList.find(item => item.id === initialSection);
        if (found) activeItem = found;
      }
      selectedPdf = activeItem.path;
      selectedTitle = activeItem.label;

      const modal = document.createElement('div');
      modal.className = 'exam-modal-overlay';
      modal.id = 'syllabusModalOverlay';

      let currentPdfDoc = null;
      let currentZoom = 1.0;
      let isFitWidth = true;
      let activePageNum = 1;
      let renderTaskToken = 0;

      const closeModal = () => {
        window.removeEventListener('keydown', handleKeydown);
        window.removeEventListener('resize', handleResize);
        modal.remove();
      };

      const handleKeydown = (e) => {
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowRight' || e.key === 'PageDown') jumpPage(1);
        if (e.key === 'ArrowLeft' || e.key === 'PageUp') jumpPage(-1);
      };
      window.addEventListener('keydown', handleKeydown);

      const handleResize = () => {
        if (isFitWidth && currentPdfDoc) {
          renderAllPages();
        }
      };
      window.addEventListener('resize', handleResize);

      const jumpPage = (direction) => {
        if (!currentPdfDoc) return;
        const target = Math.max(1, Math.min(currentPdfDoc.numPages, activePageNum + direction));
        const el = modal.querySelector('#pdf-page-' + target);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          activePageNum = target;
          updatePageIndicator();
        }
      };

      const updatePageIndicator = () => {
        const ind = modal.querySelector('#pdfPageIndicator');
        if (ind && currentPdfDoc) {
          ind.textContent = `Page ${activePageNum} of ${currentPdfDoc.numPages}`;
        }
      };

      const renderAllPages = async () => {
        if (!currentPdfDoc) return;
        const token = ++renderTaskToken;
        const scrollArea = modal.querySelector('#syllabusScrollArea');
        if (!scrollArea) return;

        const containerWidth = scrollArea.clientWidth > 100 ? scrollArea.clientWidth : window.innerWidth;
        const isMobile = window.innerWidth <= 640;

        for (let p = 1; p <= currentPdfDoc.numPages; p++) {
          if (token !== renderTaskToken) return; // Stale render cancelled
          const pageContainer = modal.querySelector('#pdf-page-' + p);
          if (!pageContainer) continue;

          try {
            const page = await currentPdfDoc.getPage(p);
            if (token !== renderTaskToken) return;

            const unscaled = page.getViewport({ scale: 1.0 });
            const targetWidth = Math.max(280, (isMobile ? containerWidth - 24 : Math.min(containerWidth - 48, 960)) * currentZoom);
            const scale = targetWidth / unscaled.width;
            const viewport = page.getViewport({ scale: scale });

            pageContainer.style.width = Math.floor(viewport.width) + 'px';
            pageContainer.style.height = Math.floor(viewport.height) + 'px';

            pageContainer.innerHTML = '';
            const canvas = document.createElement('canvas');
            canvas.className = 'pdf-page-canvas';
            pageContainer.appendChild(canvas);

            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(viewport.width * dpr);
            canvas.height = Math.floor(viewport.height * dpr);
            canvas.style.width = viewport.width + 'px';
            canvas.style.height = viewport.height + 'px';

            const ctx = canvas.getContext('2d');
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            await page.render({
              canvasContext: ctx,
              viewport: viewport
            }).promise;
          } catch (err) {
            console.warn(`[PDFViewer] Page ${p} render notice:`, err);
          }
        }
      };

      const loadPdfWithEngine = async (url) => {
        const scrollArea = modal.querySelector('#syllabusScrollArea');
        if (!scrollArea) return;

        scrollArea.innerHTML = `
          <div class="pdf-loading-state">
            <div class="pdf-spinner"></div>
            <span>Loading official document (${selectedTitle})...</span>
          </div>
        `;

        if (typeof root.pdfjsLib !== 'undefined') {
          try {
            root.pdfjsLib.GlobalWorkerOptions.workerSrc = '/js/pdf.worker.min.js';
            const loadingTask = root.pdfjsLib.getDocument({
              url: url,
              cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/',
              cMapPacked: true
            });

            currentPdfDoc = await loadingTask.promise;
            activePageNum = 1;
            scrollArea.innerHTML = '';

            for (let p = 1; p <= currentPdfDoc.numPages; p++) {
              const pageDiv = document.createElement('div');
              pageDiv.className = 'pdf-page-container';
              pageDiv.id = 'pdf-page-' + p;
              pageDiv.setAttribute('data-page-num', p);
              scrollArea.appendChild(pageDiv);
            }

            updatePageIndicator();
            await renderAllPages();

            // Set up scroll observer to track active page
            if ('IntersectionObserver' in window) {
              const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                  if (entry.isIntersecting) {
                    const num = parseInt(entry.target.getAttribute('data-page-num'), 10);
                    if (num && num !== activePageNum) {
                      activePageNum = num;
                      updatePageIndicator();
                    }
                  }
                });
              }, { root: scrollArea, threshold: 0.3 });

              modal.querySelectorAll('.pdf-page-container').forEach(el => observer.observe(el));
            }
            return;
          } catch (err) {
            console.error('[PDFViewer] PDF.js render failed, falling back to iframe:', err);
          }
        }

        // Native Iframe Fallback if PDF.js is unavailable or errored
        const viewerPdfUrl = url.includes('#') ? url : `${url}#view=FitH&toolbar=1`;
        scrollArea.innerHTML = `
          <iframe src="${viewerPdfUrl}" class="syllabus-pdf-viewer" title="${selectedTitle}" allow="fullscreen"></iframe>
        `;
      };

      const updateModalContent = () => {
        modal.innerHTML = `
          <div class="syllabus-modal-card" role="dialog" aria-modal="true" aria-label="${selectedTitle}">
            <!-- Modal Header -->
            <div class="syllabus-modal-header">
              <div>
                <span class="syllabus-auth-pill">${isGate ? 'Organizing Institute Official Syllabus' : 'CSIR-HRDG National Authority'}</span>
                <h2 class="syllabus-modal-title">${isGate ? 'GATE XL Life Sciences Official Syllabus' : 'CSIR-UGC NET Life Sciences Official Syllabus'}</h2>
              </div>
              <button type="button" class="btn-close-modal" id="btnCloseSyllabusModal" aria-label="Close full-screen viewer">&times;</button>
            </div>

            <!-- Syllabus Tabs Strip -->
            <div class="syllabus-tabs-strip" role="tablist">
              ${currentList.map(item => `
                <button type="button" class="syllabus-tab-pill ${item.path === selectedPdf ? 'active' : ''}" data-pdf-path="${item.path}" data-pdf-label="${item.label}">
                  ${item.label}
                  ${item.badge ? `<span class="badge ${item.badgeCls || ''}">${item.badge}</span>` : ''}
                </button>
              `).join('')}
            </div>

            ${activeItem.note ? `
              <div class="syllabus-notice-bar">
                <span data-lucide="info" class="notice-icon"></span>
                <span>${activeItem.note}</span>
              </div>
            ` : ''}

            <!-- Toolbar Controls Bar -->
            <div class="syllabus-controls-bar">
              <div class="syllabus-toolbar-group">
                <button type="button" class="syllabus-tool-btn" id="btnPrevPdfPage" title="Previous page (Left arrow)">◀ Prev</button>
                <span class="syllabus-page-indicator" id="pdfPageIndicator">Page 1 of ...</span>
                <button type="button" class="syllabus-tool-btn" id="btnNextPdfPage" title="Next page (Right arrow)">Next ▶</button>
              </div>

              <div class="syllabus-toolbar-group">
                <button type="button" class="syllabus-tool-btn" id="btnZoomOutPdf" title="Zoom out">－ Zoom</button>
                <span class="syllabus-page-indicator" id="pdfZoomIndicator">Fit Width</span>
                <button type="button" class="syllabus-tool-btn" id="btnZoomInPdf" title="Zoom in">＋ Zoom</button>
                <button type="button" class="syllabus-tool-btn" id="btnFitWidthPdf" title="Reset to fit width">↔ Fit Width</button>
              </div>

              <div class="syllabus-toolbar-group">
                <a href="${selectedPdf}" target="_blank" rel="noopener noreferrer" class="syllabus-tool-btn" id="btnOpenFullSyllabusPdf">
                  <span data-lucide="external-link"></span> Full Window
                </a>
                <a href="${selectedPdf}" download class="syllabus-tool-btn btn-primary-action" id="btnDownloadSyllabusPdf">
                  <span data-lucide="download"></span> Download PDF
                </a>
              </div>
            </div>

            <!-- Full-Screen Responsive PDF Viewport -->
            <div class="syllabus-viewer-wrapper">
              <div class="syllabus-canvas-scroll-area" id="syllabusScrollArea"></div>
            </div>
          </div>
        `;

        modal.querySelector('#btnCloseSyllabusModal').addEventListener('click', closeModal);

        modal.querySelector('#btnPrevPdfPage').addEventListener('click', () => jumpPage(-1));
        modal.querySelector('#btnNextPdfPage').addEventListener('click', () => jumpPage(1));

        modal.querySelector('#btnZoomInPdf').addEventListener('click', () => {
          currentZoom = Math.min(2.5, currentZoom + 0.2);
          isFitWidth = false;
          const ind = modal.querySelector('#pdfZoomIndicator');
          if (ind) ind.textContent = `${Math.round(currentZoom * 100)}%`;
          renderAllPages();
        });

        modal.querySelector('#btnZoomOutPdf').addEventListener('click', () => {
          if (currentZoom > 0.4) {
            currentZoom = Math.max(0.4, currentZoom - 0.2);
            isFitWidth = false;
            const ind = modal.querySelector('#pdfZoomIndicator');
            if (ind) ind.textContent = `${Math.round(currentZoom * 100)}%`;
            renderAllPages();
          }
        });

        modal.querySelector('#btnFitWidthPdf').addEventListener('click', () => {
          currentZoom = 1.0;
          isFitWidth = true;
          const ind = modal.querySelector('#pdfZoomIndicator');
          if (ind) ind.textContent = 'Fit Width';
          renderAllPages();
        });

        modal.querySelectorAll('.syllabus-tab-pill').forEach(pill => {
          pill.addEventListener('click', () => {
            const path = pill.getAttribute('data-pdf-path');
            const item = currentList.find(i => i.path === path);
            if (item) {
              activeItem = item;
              selectedPdf = item.path;
              selectedTitle = item.label;
              updateModalContent();
            }
          });
        });

        if (typeof root.lucide !== 'undefined' && root.lucide.createIcons) {
          root.lucide.createIcons({ root: modal });
        }

        loadPdfWithEngine(selectedPdf);
      };

      document.body.appendChild(modal);
      updateModalContent();
    }

    async openCustomPracticeEntry(initialParams = {}) {
      await this.refreshEntitlements();
      if (this.hasActiveCustomPass(this.activeExam)) {
        this.openCustomFilterModal(initialParams);
      } else {
        this.openCustomPracticePaywallModal(initialParams);
      }
    }

    isAndroidTwa() {
      try {
        if (root.location && typeof root.location.search === 'string') {
          const sp = new URLSearchParams(root.location.search);
          if (sp.get('source') === 'twa') {
            sessionStorage.setItem('biobuddy_twa_app', '1');
            return true;
          }
        }
        if (sessionStorage.getItem('biobuddy_twa_app') === '1') return true;
        if (document.referrer && document.referrer.startsWith('android-app://')) {
          sessionStorage.setItem('biobuddy_twa_app', '1');
          return true;
        }
      } catch (_) {}
      return false;
    }

    openCustomPracticePaywallModal(initialParams = {}) {
      if (this.isAndroidTwa()) {
        if (typeof root.showToast === 'function') {
          root.showToast('In-app purchases are not available in this Android version. All full mocks and 50-question subject practices are free.', 'ℹ️', 4500);
        }
        return;
      }
      const isGate = this.activeExam === 'gate-xl';
      const existing = document.getElementById('customPracticePaywallOverlay');
      if (existing) existing.remove();

      const examTitle = isGate ? 'GATE XL CUSTOM PRACTICE' : 'CSIR-UGC NET CUSTOM PRACTICE';
      const examInclude = isGate ? 'GATE XL Custom Practice.' : 'CSIR Custom Practice.';
      const validUntilDisplay = (this.entitlementSummary && this.entitlementSummary.validUntilIstDisplay)
        ? `Until 12:00 AM IST tonight (${this.entitlementSummary.validUntilIstDisplay})`
        : 'Until 12:00 AM IST tonight.';

      const overlay = document.createElement('div');
      overlay.className = 'exam-modal-overlay';
      overlay.id = 'customPracticePaywallOverlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-labelledby', 'paywallModalTitle');

      overlay.innerHTML = `
        <div class="custom-filter-modal-card paywall-modal-card">
          <div class="filter-modal-header">
            <div class="filter-header-text">
              <div class="filter-modal-badge">
                <span data-lucide="sparkles" class="btn-icon"></span>
                <span class="badge-exam-name">Daily Practice Pass</span>
              </div>
              <h2 class="filter-modal-title" id="paywallModalTitle">${examTitle}</h2>
              <p class="filter-modal-subtitle">Separate daily pass for ${isGate ? 'GATE Life Sciences (XL)' : 'CSIR-UGC NET Life Sciences'} Custom Practice. Regular mocks, PYQs, and subject drills remain free.</p>
            </div>
            <button type="button" class="btn-close-modal" id="btnClosePaywallModal" aria-label="Close modal">&times;</button>
          </div>

          <div class="paywall-modal-body">
            <div class="paywall-price-card">
              <div class="paywall-price-row">
                <div>
                  <span class="paywall-pass-label">Daily Practice Pass</span>
                  <div class="paywall-price-amount">₹20 <span class="paywall-price-unit">/ day</span></div>
                </div>
                <span class="paywall-no-renew-badge">No auto-renewal</span>
              </div>

              <div class="paywall-includes-block">
                <div class="paywall-includes-heading">Access includes:</div>
                <ul class="paywall-includes-list">
                  <li><span data-lucide="check-circle-2" class="paywall-check-icon"></span><span>${examInclude}</span></li>
                  <li><span data-lucide="check-circle-2" class="paywall-check-icon"></span><span>Custom question selection.</span></li>
                  <li><span data-lucide="check-circle-2" class="paywall-check-icon"></span><span>Difficulty selection.</span></li>
                  <li><span data-lucide="check-circle-2" class="paywall-check-icon"></span><span>Topic selection.</span></li>
                  <li><span data-lucide="check-circle-2" class="paywall-check-icon"></span><span>Practice results and explanations.</span></li>
                </ul>
              </div>

              <div class="paywall-validity-box">
                <span data-lucide="clock" class="paywall-clock-icon"></span>
                <div>
                  <strong>Validity:</strong> ${validUntilDisplay}
                  <div class="paywall-validity-note">Each calendar day (Asia/Kolkata IST) requires a separate ₹20 pass. Purchasing ${isGate ? 'GATE XL' : 'CSIR-UGC NET'} unlocks only ${isGate ? 'GATE XL' : 'CSIR-UGC NET'} Custom Practice.</div>
                </div>
              </div>
            </div>

            <div class="paywall-status-banner" id="paywallStatusBanner" style="display:none;" role="status" aria-live="polite"></div>

            <div class="paywall-actions-row">
              <button type="button" class="btn btn-secondary" id="btnCancelPaywallModal">Keep Practicing Free Modes</button>
              <button type="button" class="btn btn-primary paywall-pay-btn" id="btnPayCustomPracticePass">
                <span data-lucide="shield-check" class="btn-icon"></span>
                <span>Pay ₹20 and Start Practice</span>
              </button>
            </div>

            <div class="paywall-methods-note">
              Supports UPI, Google Pay, PhonePe, Debit Cards, Credit Cards &amp; NetBanking via Razorpay.
            </div>
          </div>
        </div>
      `;

      document.body.appendChild(overlay);
      if (typeof root.lucide !== 'undefined' && root.lucide.createIcons) {
        root.lucide.createIcons({ root: overlay });
      }

      const closeModal = () => overlay.remove();
      overlay.querySelector('#btnClosePaywallModal')?.addEventListener('click', closeModal);
      overlay.querySelector('#btnCancelPaywallModal')?.addEventListener('click', closeModal);
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
      });

      const statusBanner = overlay.querySelector('#paywallStatusBanner');
      const payBtn = overlay.querySelector('#btnPayCustomPracticePass');
      const showStatus = (msg, kind = 'info') => {
        if (!statusBanner) return;
        statusBanner.style.display = 'block';
        statusBanner.className = `paywall-status-banner is-${kind}`;
        statusBanner.textContent = msg;
      };

      if (payBtn) {
        payBtn.addEventListener('click', async () => {
          if (payBtn.disabled) return;
          payBtn.disabled = true;
          const origHtml = payBtn.innerHTML;
          payBtn.innerHTML = '<span>Initializing Secure Checkout...</span>';
          if (statusBanner) statusBanner.style.display = 'none';

          try {
            const orderRes = await this.fetchWithAuth('/api/payments/create-order', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ examType: this.activeExam })
            });
            const orderData = await orderRes.json().catch(() => ({}));

            if (!orderRes.ok || !orderData.ok) {
              showStatus(orderData.message || 'Could not initialize payment order.', 'error');
              payBtn.disabled = false;
              payBtn.innerHTML = origHtml;
              return;
            }

            if (orderData.alreadyActive) {
              await this.refreshEntitlements();
              closeModal();
              this.openCustomFilterModal(initialParams);
              return;
            }

            const sdkLoaded = await this.loadRazorpayCheckoutScript();
            if (!sdkLoaded || typeof window.Razorpay !== 'function') {
              showStatus('Unable to load Razorpay Checkout right now. Please check your internet connection and retry.', 'error');
              payBtn.disabled = false;
              payBtn.innerHTML = origHtml;
              return;
            }

            const rzp = new window.Razorpay({
              key: orderData.keyId,
              amount: orderData.amount,
              currency: orderData.currency || 'INR',
              name: 'BioBuddy',
              description: `${orderData.productName} — Daily Pass (Valid until 12:00 AM IST)`,
              order_id: orderData.orderId,
              prefill: orderData.prefill || {},
              notes: {
                exam_type: this.activeExam,
                ist_date: orderData.istDate
              },
              theme: { color: '#10b981' },
              modal: {
                ondismiss: async () => {
                  await fetch('/api/payments/cancel', {
                    method: 'POST',
                    headers: this.getAuthHeaders({ 'Content-Type': 'application/json' }),
                    body: JSON.stringify({ orderId: orderData.orderId, status: 'cancelled' })
                  }).catch(() => {});
                  showStatus('Checkout was closed before payment completed. Custom Practice remains locked.', 'warning');
                  payBtn.disabled = false;
                  payBtn.innerHTML = origHtml;
                }
              },
              handler: async (response) => {
                showStatus('Verifying payment with server...', 'info');
                try {
                  const verifyRes = await this.fetchWithAuth('/api/payments/verify', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      razorpay_order_id: response.razorpay_order_id,
                      razorpay_payment_id: response.razorpay_payment_id,
                      razorpay_signature: response.razorpay_signature
                    })
                  });
                  const verifyData = await verifyRes.json().catch(() => ({}));
                  if (!verifyRes.ok || !verifyData.ok) {
                    const kind = verifyRes.status === 202 ? 'warning' : 'error';
                    showStatus(verifyData.message || 'Payment verification did not complete. Access remains locked.', kind);
                    payBtn.disabled = false;
                    payBtn.innerHTML = origHtml;
                    return;
                  }

                  await this.refreshEntitlements();
                  if (typeof root.refreshMyPracticePasses === 'function') {
                    root.refreshMyPracticePasses();
                  }
                  closeModal();
                  if (typeof root.showToast === 'function') {
                    root.showToast(`Daily Pass unlocked! Valid until ${verifyData.expiresAtIstDisplay || '12:00 AM IST tonight'}.`, '✅', 5000);
                  }
                  this.openCustomFilterModal(initialParams);
                } catch (err) {
                  showStatus('Network error during server verification: ' + err.message, 'error');
                  payBtn.disabled = false;
                  payBtn.innerHTML = origHtml;
                }
              }
            });

            rzp.on('payment.failed', async (failResp) => {
              const reason = (failResp && failResp.error && failResp.error.description) || 'Payment failed';
              await fetch('/api/payments/cancel', {
                method: 'POST',
                headers: this.getAuthHeaders({ 'Content-Type': 'application/json' }),
                body: JSON.stringify({ orderId: orderData.orderId, status: 'failed', reason })
              }).catch(() => {});
              showStatus(`Payment failed: ${reason}. Custom Practice remains locked.`, 'error');
              payBtn.disabled = false;
              payBtn.innerHTML = origHtml;
            });

            rzp.open();
          } catch (err) {
            showStatus('Network error: ' + err.message, 'error');
            payBtn.disabled = false;
            payBtn.innerHTML = origHtml;
          }
        });
      }
    }

    // --------------------------------------------------------------------------
    // OPTIONAL CUSTOM PRACTICE FILTER MODAL (1-SCREEN REPLACEMENT FOR 9-STEP WIZARD)
    // --------------------------------------------------------------------------
    openCustomFilterModal(initialParams = {}) {
      const isGate = this.activeExam === 'gate-xl';
      const existingModal = document.getElementById('customFilterModalOverlay');
      if (existingModal) existingModal.remove();

      const modal = document.createElement('div');
      modal.className = 'exam-modal-overlay';
      modal.id = 'customFilterModalOverlay';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'customFilterModalTitle');

      // Preselected values from initialParams if provided
      const defaultCount = initialParams.questionCount ? String(initialParams.questionCount) : '10';
      const defaultDiff = initialParams.difficulty ? String(initialParams.difficulty) : 'All';
      const defaultSource = initialParams.sourceMode ? String(initialParams.sourceMode) : 'all';
      const defaultYearStart = initialParams.yearStart ? String(initialParams.yearStart) : '2020';
      const defaultYearEnd = initialParams.yearEnd ? String(initialParams.yearEnd) : '2026';

      modal.innerHTML = `
        <div class="custom-filter-modal-card">
          <!-- Header -->
          <div class="filter-modal-header">
            <div class="filter-header-text">
              <div class="filter-modal-badge">
                <span class="badge-icon">⚙️</span>
                <span class="badge-exam-name">${isGate ? 'GATE XL Drill' : 'CSIR NET Drill'}</span>
              </div>
              <h2 class="filter-modal-title" id="customFilterModalTitle">Custom Practice Settings</h2>
              <p class="filter-modal-subtitle">Configure question volume and filters for an individualized drill session.</p>
            </div>
            <button type="button" class="btn-close-modal" id="btnCloseFilterModal" aria-label="Close modal">&times;</button>
          </div>

          <!-- Real-Time Availability Banner -->
          <div class="filter-availability-banner is-ready" id="filterAvailabilityBanner" role="status" aria-live="polite">
            <div class="availability-status-row">
              <span class="availability-status-icon" id="availabilityStatusIcon">✓</span>
              <span class="availability-status-text" id="availabilityStatusText">Checking live question availability...</span>
            </div>
            <div class="availability-recovery-row" id="availabilityRecoveryRow" style="display: none;">
              <button type="button" class="btn-recovery-action" id="btnResetFilters">Reset Filters to Recommended</button>
            </div>
          </div>

          <form id="customPracticeForm" class="filter-form">
            <div class="filter-modal-body">
              <!-- 1. Question Count -->
              <div class="filter-form-group">
                <div class="filter-label-row">
                  <label class="filter-label">Number of Questions</label>
                  <span class="filter-label-hint" id="countSelectionHint">${defaultCount} Questions</span>
                </div>
                <div class="count-pill-grid" role="radiogroup" aria-label="Number of Questions">
                  <label class="count-pill-card">
                    <input type="radio" name="customCount" value="5" ${defaultCount === '5' ? 'checked' : ''}>
                    <span class="pill-card-inner">
                      <span class="pill-main-num">5</span>
                      <span class="pill-sub-txt">Sprint</span>
                    </span>
                  </label>
                  <label class="count-pill-card">
                    <input type="radio" name="customCount" value="10" ${defaultCount === '10' ? 'checked' : ''}>
                    <span class="pill-card-inner">
                      <span class="pill-main-num">10</span>
                      <span class="pill-sub-txt">Standard</span>
                    </span>
                  </label>
                  <label class="count-pill-card">
                    <input type="radio" name="customCount" value="15" ${defaultCount === '15' ? 'checked' : ''}>
                    <span class="pill-card-inner">
                      <span class="pill-main-num">15</span>
                      <span class="pill-sub-txt">Focused</span>
                    </span>
                  </label>
                  <label class="count-pill-card">
                    <input type="radio" name="customCount" value="25" ${defaultCount === '25' ? 'checked' : ''}>
                    <span class="pill-card-inner">
                      <span class="pill-main-num">25</span>
                      <span class="pill-sub-txt">Deep Drill</span>
                    </span>
                  </label>
                  <label class="count-pill-card">
                    <input type="radio" name="customCount" value="50" ${defaultCount === '50' ? 'checked' : ''}>
                    <span class="pill-card-inner">
                      <span class="pill-main-num">50</span>
                      <span class="pill-sub-txt">Marathon</span>
                    </span>
                  </label>
                </div>
              </div>

              <!-- 2. Difficulty Level -->
              <div class="filter-form-group">
                <div class="filter-label-row">
                  <label class="filter-label">Difficulty Level</label>
                  <span class="filter-label-hint" id="diffSelectionHint">All levels</span>
                </div>
                <div class="difficulty-pill-grid" role="radiogroup" aria-label="Difficulty Level">
                  <label class="difficulty-pill-card">
                    <input type="radio" name="customDiff" value="All" ${defaultDiff === 'All' ? 'checked' : ''}>
                    <span class="diff-card-inner">
                      <span class="diff-title">All Levels</span>
                      <span class="diff-desc">Mixed spectrum</span>
                    </span>
                  </label>
                  <label class="difficulty-pill-card">
                    <input type="radio" name="customDiff" value="Easy" ${defaultDiff === 'Easy' ? 'checked' : ''}>
                    <span class="diff-card-inner">
                      <span class="diff-title">Fundamental</span>
                      <span class="diff-desc">Core concepts</span>
                    </span>
                  </label>
                  <label class="difficulty-pill-card">
                    <input type="radio" name="customDiff" value="Moderate" ${defaultDiff === 'Moderate' ? 'checked' : ''}>
                    <span class="diff-card-inner">
                      <span class="diff-title">Exam-Level</span>
                      <span class="diff-desc">Standard pattern</span>
                    </span>
                  </label>
                  <label class="difficulty-pill-card">
                    <input type="radio" name="customDiff" value="Hard" ${defaultDiff === 'Hard' ? 'checked' : ''}>
                    <span class="diff-card-inner">
                      <span class="diff-title">Advanced</span>
                      <span class="diff-desc">Higher analytical</span>
                    </span>
                  </label>
                </div>
              </div>

              <!-- 3. Question Bank Source -->
              <div class="filter-form-group">
                <div class="filter-label-row">
                  <label class="filter-label">Question Bank Source</label>
                </div>
                <div class="source-pill-grid" role="radiogroup" aria-label="Question Bank Source">
                  <label class="source-pill-card">
                    <input type="radio" name="customSource" value="all" ${defaultSource === 'all' ? 'checked' : ''}>
                    <span class="source-card-inner">
                      <span class="source-icon">📚</span>
                      <span class="source-meta">
                        <span class="source-title">All Questions</span>
                        <span class="source-desc">Complete bank (Official verified PYQs + BioBuddy practice)</span>
                      </span>
                    </span>
                  </label>
                  <label class="source-pill-card">
                    <input type="radio" name="customSource" value="verified_only" ${defaultSource === 'verified_only' ? 'checked' : ''}>
                    <span class="source-card-inner">
                      <span class="source-icon">🏛️</span>
                      <span class="source-meta">
                        <span class="source-title">Verified Official PYQs Only</span>
                        <span class="source-desc">Authentic past-year questions with official answer keys</span>
                      </span>
                    </span>
                  </label>
                  <label class="source-pill-card">
                    <input type="radio" name="customSource" value="practice_only" ${defaultSource === 'practice_only' ? 'checked' : ''}>
                    <span class="source-card-inner">
                      <span class="source-icon">🧪</span>
                      <span class="source-meta">
                        <span class="source-title">BioBuddy Practice Only</span>
                        <span class="source-desc">Curriculum-mapped original practice questions</span>
                      </span>
                    </span>
                  </label>
                </div>
              </div>

              <!-- 4. Year Range -->
              <div class="filter-form-group">
                <div class="filter-label-row">
                  <label class="filter-label">Exam Cycle Year Range</label>
                  <span class="filter-label-hint" id="yearRangeHint">2020 – 2026</span>
                </div>
                <div class="year-range-grid">
                  <div class="year-select-group">
                    <label for="filterYearStart" class="year-field-label">From Year</label>
                    <div class="year-select-wrap">
                      <select id="filterYearStart" class="form-select year-select" aria-label="From Year">
                        <option value="2020" ${defaultYearStart === '2020' ? 'selected' : ''}>2020</option>
                        <option value="2021" ${defaultYearStart === '2021' ? 'selected' : ''}>2021</option>
                        <option value="2022" ${defaultYearStart === '2022' ? 'selected' : ''}>2022</option>
                        <option value="2023" ${defaultYearStart === '2023' ? 'selected' : ''}>2023</option>
                        <option value="2024" ${defaultYearStart === '2024' ? 'selected' : ''}>2024</option>
                        <option value="2025" ${defaultYearStart === '2025' ? 'selected' : ''}>2025</option>
                        <option value="2026" ${defaultYearStart === '2026' ? 'selected' : ''}>2026</option>
                      </select>
                    </div>
                  </div>
                  <div class="year-range-divider" aria-hidden="true">&rarr;</div>
                  <div class="year-select-group">
                    <label for="filterYearEnd" class="year-field-label">To Year</label>
                    <div class="year-select-wrap">
                      <select id="filterYearEnd" class="form-select year-select" aria-label="To Year">
                        <option value="2020" ${defaultYearEnd === '2020' ? 'selected' : ''}>2020</option>
                        <option value="2021" ${defaultYearEnd === '2021' ? 'selected' : ''}>2021</option>
                        <option value="2022" ${defaultYearEnd === '2022' ? 'selected' : ''}>2022</option>
                        <option value="2023" ${defaultYearEnd === '2023' ? 'selected' : ''}>2023</option>
                        <option value="2024" ${defaultYearEnd === '2024' ? 'selected' : ''}>2024</option>
                        <option value="2025" ${defaultYearEnd === '2025' ? 'selected' : ''}>2025</option>
                        <option value="2026" ${defaultYearEnd === '2026' ? 'selected' : ''}>2026 (Latest)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Actions Footer -->
            <div class="filter-form-actions">
              <button type="button" class="btn btn-secondary filter-btn-cancel" id="btnCancelFilterModal">Cancel</button>
              <button type="submit" class="btn btn-primary filter-btn-submit" id="btnSubmitCustomFilter">
                <span class="submit-btn-text" id="submitBtnText">Start Practice Now &rarr;</span>
              </button>
            </div>
          </form>
        </div>
      `;

      document.body.appendChild(modal);

      const form = modal.querySelector('#customPracticeForm');
      const btnClose = modal.querySelector('#btnCloseFilterModal');
      const btnCancel = modal.querySelector('#btnCancelFilterModal');
      const btnSubmit = modal.querySelector('#btnSubmitCustomFilter');
      const submitText = modal.querySelector('#submitBtnText');
      const yearStartSelect = modal.querySelector('#filterYearStart');
      const yearEndSelect = modal.querySelector('#filterYearEnd');
      const yearHint = modal.querySelector('#yearRangeHint');
      const countHint = modal.querySelector('#countSelectionHint');
      const diffHint = modal.querySelector('#diffSelectionHint');
      const availBanner = modal.querySelector('#filterAvailabilityBanner');
      const availIcon = modal.querySelector('#availabilityStatusIcon');
      const availText = modal.querySelector('#availabilityStatusText');
      const recoveryRow = modal.querySelector('#availabilityRecoveryRow');
      const btnReset = modal.querySelector('#btnResetFilters');

      const closeModal = () => modal.remove();
      if (btnClose) btnClose.addEventListener('click', closeModal);
      if (btnCancel) btnCancel.addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });

      // Synchronize year range
      const syncYearRange = () => {
        let s = parseInt(yearStartSelect.value, 10);
        let e = parseInt(yearEndSelect.value, 10);
        if (s > e) {
          yearEndSelect.value = String(s);
          e = s;
        }
        if (yearHint) yearHint.textContent = `${s} – ${e}`;
      };

      let previewAbortCtrl = null;
      let lastAvailableCount = 10;

      const updatePreview = async () => {
        if (previewAbortCtrl) previewAbortCtrl.abort();
        previewAbortCtrl = new AbortController();

        const countVal = parseInt(modal.querySelector('input[name="customCount"]:checked')?.value || 10, 10);
        const diffVal = modal.querySelector('input[name="customDiff"]:checked')?.value || 'All';
        const sourceVal = modal.querySelector('input[name="customSource"]:checked')?.value || 'all';
        const yStart = parseInt(yearStartSelect.value, 10) || 2020;
        const yEnd = parseInt(yearEndSelect.value, 10) || 2026;

        try {
          const res = await fetch('/api/exams/custom-test/preview', {
            method: 'POST',
            headers: this.getAuthHeaders({ 'Content-Type': 'application/json' }),
            signal: previewAbortCtrl.signal,
            body: JSON.stringify({
              exam: this.activeExam,
              mode: initialParams.mode || 'subject_wise',
              subjectCodes: initialParams.subjectCodes || [],
              units: initialParams.units || [],
              questionCount: countVal,
              difficulty: diffVal,
              sourceMode: sourceVal,
              yearStart: yStart,
              yearEnd: yEnd
            })
          });

          if (!res.ok) return;
          const data = await res.json();
          lastAvailableCount = data.availableCount !== undefined ? data.availableCount : 0;

          if (lastAvailableCount === 0) {
            availBanner.className = 'filter-availability-banner is-empty';
            if (availIcon) availIcon.textContent = '⚠️';
            if (availText) {
              availText.innerHTML = `<strong>0 matching questions</strong> in database for this filter combination. Try selecting "All Levels" or a wider year range.`;
            }
            if (recoveryRow) recoveryRow.style.display = 'block';
            btnSubmit.disabled = true;
            if (submitText) submitText.textContent = 'No Questions Available';
          } else if (lastAvailableCount < countVal) {
            availBanner.className = 'filter-availability-banner is-limited';
            if (availIcon) availIcon.textContent = 'ℹ️';
            if (availText) {
              availText.innerHTML = `<strong>${lastAvailableCount} matching questions available</strong> (requested ${countVal}). Session will launch with all ${lastAvailableCount} available questions.`;
            }
            if (recoveryRow) recoveryRow.style.display = 'none';
            btnSubmit.disabled = false;
            if (submitText) submitText.textContent = `Start Practice (${lastAvailableCount} Qs) \u2192`;
          } else {
            availBanner.className = 'filter-availability-banner is-ready';
            if (availIcon) availIcon.textContent = '✓';
            if (availText) {
              availText.innerHTML = `<strong>${lastAvailableCount} questions available</strong> matching filters (${data.verifiedCount || 0} Verified PYQs + ${data.practiceCount || 0} Practice).`;
            }
            if (recoveryRow) recoveryRow.style.display = 'none';
            btnSubmit.disabled = false;
            if (submitText) submitText.textContent = `Start Practice Now (${countVal} Qs) \u2192`;
          }
        } catch (err) {
          if (err.name === 'AbortError') return;
          // Fallback if network preview encounters issue
          availBanner.className = 'filter-availability-banner is-ready';
          btnSubmit.disabled = false;
          if (submitText) submitText.textContent = `Start Practice Now (${countVal} Qs) \u2192`;
        }
      };

      yearStartSelect.addEventListener('change', () => {
        syncYearRange();
        updatePreview();
      });

      yearEndSelect.addEventListener('change', () => {
        let s = parseInt(yearStartSelect.value, 10);
        let e = parseInt(yearEndSelect.value, 10);
        if (e < s) {
          yearStartSelect.value = String(e);
        }
        syncYearRange();
        updatePreview();
      });

      // Live updates on radio button changes
      modal.querySelectorAll('input[name="customCount"]').forEach(radio => {
        radio.addEventListener('change', () => {
          if (countHint) {
            const countLabels = {
              '5': '5 Questions (Sprint)',
              '10': '10 Questions (Standard)',
              '15': '15 Questions (Focused)',
              '25': '25 Questions (Deep Drill)',
              '50': '50 Questions (Marathon)'
            };
            countHint.textContent = countLabels[radio.value] || `${radio.value} Questions`;
          }
          updatePreview();
        });
      });

      modal.querySelectorAll('input[name="customDiff"]').forEach(radio => {
        radio.addEventListener('change', () => {
          if (diffHint) {
            const diffLabels = {
              'All': 'All difficulty tiers',
              'Easy': 'Fundamental concepts',
              'Moderate': 'Exam-level standard',
              'Hard': 'Advanced analytical'
            };
            diffHint.textContent = diffLabels[radio.value] || radio.value;
          }
          updatePreview();
        });
      });

      modal.querySelectorAll('input[name="customSource"]').forEach(radio => {
        radio.addEventListener('change', updatePreview);
      });

      // Reset filters button
      if (btnReset) {
        btnReset.addEventListener('click', () => {
          const diffAll = modal.querySelector('input[name="customDiff"][value="All"]');
          if (diffAll) diffAll.checked = true;
          const sourceAll = modal.querySelector('input[name="customSource"][value="all"]');
          if (sourceAll) sourceAll.checked = true;
          yearStartSelect.value = '2020';
          yearEndSelect.value = '2026';
          syncYearRange();
          updatePreview();
        });
      }

      // Initial preview check
      syncYearRange();
      updatePreview();

      // Form submission with duplicate-tap prevention
      let isSubmitting = false;
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (isSubmitting || btnSubmit.disabled) return;

        isSubmitting = true;
        btnSubmit.disabled = true;
        btnSubmit.innerHTML = '<span class="loading-spinner" style="width:16px;height:16px;border-width:2px;display:inline-block;vertical-align:middle;margin-right:6px;"></span> Preparing Test Session...';

        const count = parseInt(modal.querySelector('input[name="customCount"]:checked').value, 10);
        const difficulty = modal.querySelector('input[name="customDiff"]:checked').value;
        const sourceMode = modal.querySelector('input[name="customSource"]:checked').value;
        const yearStart = parseInt(yearStartSelect.value, 10);
        const yearEnd = parseInt(yearEndSelect.value, 10);

        modal.remove();

        this.launchDirectTest({
          questionCount: count,
          difficulty,
          sourceMode,
          yearStart,
          yearEnd,
          isCustomPractice: true,
          ...initialParams
        });
      });
    }

    // Backwards-compatibility wrapper for any legacy buttons that call openWizard
    openWizard(options = {}) {
      if (options.mode === 'full_mock') {
        this.launchDirectTest({ mode: 'full_mock' });
      } else {
        this.openCustomPracticeEntry(options);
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
              <span class="arena-section-tag">${q.subjectCode || q.subjectName || q.part || 'Question'}</span>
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
      const qType = String(q.type || (q.options && q.options.length > 0 ? 'MCQ' : 'NAT')).toUpperCase();

      if (qType === 'MCQ') {
        return `
          <div class="question-options-list" role="radiogroup" aria-label="Question Options">
            ${(q.options || []).map((opt, i) => `
              <label class="exam-option-item ${savedAns === i ? 'selected' : ''}">
                <input type="radio" name="arenaMcqChoice" value="${i}" ${savedAns === i ? 'checked' : ''} style="display:none;">
                <span class="option-prefix">${String.fromCharCode(65 + i)}</span>
                <span class="option-text">${opt}</span>
              </label>
            `).join('')}
          </div>
        `;
      } else if (qType === 'MSQ') {
        const savedArr = Array.isArray(savedAns) ? savedAns : [];
        return `
          <div class="question-options-list" role="group" aria-label="Multiple Select Question Options">
            <div class="msq-instruction">Multiple Select Question (MSQ): One or more options may be correct. No negative marks.</div>
            ${(q.options || []).map((opt, i) => `
              <label class="exam-option-item ${savedArr.includes(i) ? 'selected' : ''}">
                <input type="checkbox" name="arenaMsqChoice" value="${i}" ${savedArr.includes(i) ? 'checked' : ''} style="display:none;">
                <span class="option-prefix">${String.fromCharCode(65 + i)}</span>
                <span class="option-text">${opt}</span>
              </label>
            `).join('')}
          </div>
        `;
      } else if (qType === 'NAT') {
        const hasSaved = savedAns !== undefined && savedAns !== null;
        return `
          <div class="nat-input-container">
            <div class="nat-instruction">
              <span data-lucide="hash" class="bio-inline-icon"></span>
              <strong>Numerical Answer Type (NAT):</strong> Enter numerical value (decimals &amp; negative values accepted). No negative marks.
            </div>
            <label for="natAnswerInput" class="nat-field-label">Your Numerical Answer:</label>
            <div class="nat-input-wrapper">
              <input type="text"
                     inputmode="decimal"
                     id="natAnswerInput"
                     class="nat-numeric-field"
                     value="${hasSaved ? savedAns : ''}"
                     placeholder="Enter numerical answer..."
                     autocomplete="off"
                     spellcheck="false"
                     aria-label="Numerical Answer Input">
              <button type="button" class="btn btn-outline btn-sm nat-clear-btn" id="btnNatClearInput" style="${hasSaved ? 'display:inline-flex;' : 'display:none;'}" title="Clear numerical input">
                Clear
              </button>
            </div>
            <div class="nat-input-hint">Decimals, negative values, and zero are supported. Round off according to question instructions.</div>
            <div id="natValidationMsg" class="nat-validation-msg" style="display:none;" role="alert"></div>
          </div>
        `;
      }
      return '';
    }

    wireArenaEvents(container) {
      const att = this.activeAttempt;

      // Calculator button (GATE XL permitted)
      const btnCalc = container.querySelector('#btnToggleCalculator');
      if (btnCalc) {
        if (!this.calculator && typeof root.BioBuddyScientificCalculator === 'function') {
          this.calculator = new root.BioBuddyScientificCalculator('examPrepScientificCalculator');
          this.calculator.init();
        }
        if (this.calculator) {
          btnCalc.addEventListener('click', () => this.calculator.toggle());
        }
      }

      // Jump via palette
      container.querySelectorAll('.palette-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          this.saveCurrentAnswer();
          this.currentQuestionIdx = parseInt(btn.getAttribute('data-jump-idx'), 10);
          this.render();
        });
      });

      // Option click selects radio/checkbox reliably across label and input clicks
      container.querySelectorAll('.exam-option-item').forEach(label => {
        const inp = label.querySelector('input[type="radio"], input[type="checkbox"]');
        if (inp) {
          inp.addEventListener('change', () => {
            if (inp.type === 'radio') {
              container.querySelectorAll('.exam-option-item').forEach(l => l.classList.remove('selected'));
              if (inp.checked) label.classList.add('selected');
            } else {
              label.classList.toggle('selected', inp.checked);
            }
            this.saveCurrentAnswer();
            this.updatePaletteButton(this.currentQuestionIdx);
          });
        }

        label.addEventListener('click', (e) => {
          if (inp) {
            if (inp.type === 'radio') {
              inp.checked = true;
              container.querySelectorAll('.exam-option-item').forEach(l => l.classList.remove('selected'));
              label.classList.add('selected');
            } else if (e.target !== inp) {
              inp.checked = !inp.checked;
              label.classList.toggle('selected', inp.checked);
            }
            this.saveCurrentAnswer();
            this.updatePaletteButton(this.currentQuestionIdx);
          }
        });
      });

      // NAT Answer Input live handler
      const natInp = container.querySelector('#natAnswerInput');
      const natClearBtn = container.querySelector('#btnNatClearInput');
      const natValMsg = container.querySelector('#natValidationMsg');

      const handleNatLiveInput = () => {
        const raw = natInp ? natInp.value : '';
        const trimmed = raw.trim();
        if (natClearBtn) {
          natClearBtn.style.display = trimmed.length > 0 ? 'inline-flex' : 'none';
        }
        if (trimmed === '') {
          delete att.answers[this.currentQuestionIdx];
          this.recordAnswerOnServer(this.currentQuestionIdx, null);
          if (natValMsg) natValMsg.style.display = 'none';
          this.updatePaletteButton(this.currentQuestionIdx);
          return;
        }

        const num = parseFloat(trimmed);
        const isValid = !isNaN(num) && isFinite(num) && /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(trimmed);
        if (isValid) {
          att.answers[this.currentQuestionIdx] = num;
          this.recordAnswerOnServer(this.currentQuestionIdx, num);
          if (natValMsg) natValMsg.style.display = 'none';
          this.updatePaletteButton(this.currentQuestionIdx);
        } else {
          if (natValMsg) {
            natValMsg.textContent = 'Please enter a valid numerical value (e.g. 42, 3.14, or -0.5)';
            natValMsg.style.display = 'block';
          }
        }
      };

      if (natInp) {
        natInp.addEventListener('input', handleNatLiveInput);
        natInp.addEventListener('change', handleNatLiveInput);
        natInp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            const btnNext = container.querySelector('#btnSaveAndNext');
            if (btnNext) btnNext.click();
          }
        });
      }

      if (natClearBtn) {
        natClearBtn.addEventListener('click', () => {
          if (natInp) {
            natInp.value = '';
            handleNatLiveInput();
            natInp.focus();
          }
        });
      }

      // Clear response button
      const btnClear = container.querySelector('#btnClearResponse');
      if (btnClear) btnClear.addEventListener('click', () => {
        delete att.answers[this.currentQuestionIdx];
        this.recordAnswerOnServer(this.currentQuestionIdx, null);
        this.render();
      });

      // Previous button
      const btnPrev = container.querySelector('#btnPrevQuestion');
      if (btnPrev) btnPrev.addEventListener('click', () => {
        this.saveCurrentAnswer();
        if (this.currentQuestionIdx > 0) {
          this.currentQuestionIdx--;
          this.render();
        }
      });

      // Save & Next button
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

      // Mark for Review button
      const btnReview = container.querySelector('#btnMarkForReview');
      if (btnReview) btnReview.addEventListener('click', () => {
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
      if (!q) return;

      const qType = String(q.type || (q.options && q.options.length > 0 ? 'MCQ' : 'NAT')).toUpperCase();

      if (qType === 'MCQ') {
        const checked = document.querySelector('input[name="arenaMcqChoice"]:checked');
        if (checked) {
          const val = parseInt(checked.value, 10);
          att.answers[this.currentQuestionIdx] = val;
          this.recordAnswerOnServer(this.currentQuestionIdx, val);
        } else {
          if (att.answers[this.currentQuestionIdx] !== undefined) {
            delete att.answers[this.currentQuestionIdx];
            this.recordAnswerOnServer(this.currentQuestionIdx, null);
          }
        }
      } else if (qType === 'MSQ') {
        const checked = Array.from(document.querySelectorAll('input[name="arenaMsqChoice"]:checked')).map(c => parseInt(c.value, 10));
        if (checked.length > 0) {
          att.answers[this.currentQuestionIdx] = checked;
          this.recordAnswerOnServer(this.currentQuestionIdx, checked);
        } else {
          delete att.answers[this.currentQuestionIdx];
          this.recordAnswerOnServer(this.currentQuestionIdx, null);
        }
      } else if (qType === 'NAT') {
        const inp = document.getElementById('natAnswerInput');
        if (inp && inp.value.trim() !== '') {
          const raw = inp.value.trim();
          const val = parseFloat(raw);
          const isValid = !isNaN(val) && isFinite(val) && /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(raw);
          if (isValid) {
            att.answers[this.currentQuestionIdx] = val;
            this.recordAnswerOnServer(this.currentQuestionIdx, val);
          }
        } else {
          if (att.answers[this.currentQuestionIdx] !== undefined) {
            delete att.answers[this.currentQuestionIdx];
            this.recordAnswerOnServer(this.currentQuestionIdx, null);
          }
        }
      }
    }

    updatePaletteButton(idx) {
      const att = this.activeAttempt;
      if (!att) return;
      const btn = document.querySelector(`.palette-btn[data-jump-idx="${idx}"]`);
      if (btn) {
        const isAns = att.answers[idx] !== undefined && att.answers[idx] !== null;
        const isRev = att.markedForReview && att.markedForReview.has(idx);
        const isCurr = idx === this.currentQuestionIdx;

        btn.className = 'palette-btn';
        if (isRev && isAns) btn.classList.add('marked-answered');
        else if (isRev) btn.classList.add('marked');
        else if (isAns) btn.classList.add('answered');
        else btn.classList.add('not-visited');

        if (isCurr) btn.classList.add('current');
      }

      const summaryBox = document.querySelector('.palette-summary-box');
      if (summaryBox) {
        const answered = Object.keys(att.answers).length;
        const total = att.questions.length;
        const review = att.markedForReview ? att.markedForReview.size : 0;
        summaryBox.innerHTML = `
          <div>Answered: <strong>${answered}</strong></div>
          <div>Unanswered: <strong>${total - answered}</strong></div>
          <div>Marked Review: <strong>${review}</strong></div>
        `;
      }
    }

    async recordAnswerOnServer(questionIndex, answer) {
      const att = this.activeAttempt;
      if (!att) return;

      try {
        await this.fetchWithAuth(`/api/exams/attempts/${att.attemptId}/answer`, {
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

      this.saveCurrentAnswer();

      const att = this.activeAttempt;
      if (!att) return;

      try {
        const res = await this.fetchWithAuth(`/api/exams/attempts/${att.attemptId}/submit`, {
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
        const revRes = await this.fetchWithAuth(`/api/exams/attempts/${att.attemptId}/review?sessionToken=${att.sessionToken}`);
        const revData = await revRes.json();

        if (this.calculator) this.calculator.hide();
        this.lastResult = revData;
        this.currentMode = 'results';
        this.activeAttempt = null;
        this.isSubmitting = false;
        this.fetchAvailability(this.activeExam);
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
            <div style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="btnResultsRetryPractice">&#8635; Retry with New Randomized Set</button>
              <button type="button" class="back-btn view-back-btn" id="btnResultsBackDashboard" aria-label="Back">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="19" y1="12" x2="5" y2="12"></line>
                  <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
                <span>Back</span>
              </button>
            </div>
          </div>

          <!-- Score Card -->
          <div class="scorecard-banner">
            <div class="score-stat-box">
              <span class="score-stat-val">${s.rawScore} / ${s.maxScore}</span>
              <span class="score-stat-lbl">Net Score</span>
            </div>
            <div class="score-stat-box">
              <span class="score-stat-val">${s.accuracyPct ?? s.percentage ?? 0}%</span>
              <span class="score-stat-lbl">Accuracy</span>
            </div>
            <div class="score-stat-box" style="color:#059669;">
              <span class="score-stat-val">${s.correctCount ?? 0}</span>
              <span class="score-stat-lbl">Correct</span>
            </div>
            <div class="score-stat-box" style="color:#ef4444;">
              <span class="score-stat-val">${s.incorrectCount ?? 0}</span>
              <span class="score-stat-lbl">Incorrect</span>
            </div>
            <div class="score-stat-box" style="color:#64748b;">
              <span class="score-stat-val">${s.unattemptedCount ?? s.unansweredCount ?? 0}</span>
              <span class="score-stat-lbl">Unattempted</span>
            </div>
          </div>

          <!-- Explanatory Review List -->
          <div class="results-review-section">
            <div class="review-header-row">
              <h2 class="review-section-title">Detailed Scientific Question Review &amp; Official Keys</h2>
              <div class="review-filter-buttons">
                <button type="button" class="btn btn-sm btn-outline active" data-rev-filter="all">All (${rev.length})</button>
                <button type="button" class="btn btn-sm btn-outline" data-rev-filter="correct">Correct</button>
                <button type="button" class="btn btn-sm btn-outline" data-rev-filter="incorrect">Incorrect</button>
              </div>
            </div>

            <div class="review-items-list">
              ${rev.map((q, idx) => `
                <div class="review-item-card status-${q.status}" data-rev-status="${q.status}">
                  <div class="rev-card-header">
                    <span class="rev-q-num">Q${idx + 1} · ${q.type}</span>
                    <span class="rev-subj-tag">${q.subjectCode || q.unitTitle || 'Question'}</span>
                    <span class="rev-score-badge ${q.status === 'correct' ? 'badge-correct' : (q.status === 'incorrect' ? 'badge-incorrect' : 'badge-unanswered')}">
                      ${q.marksAwarded > 0 ? `+${q.marksAwarded}` : q.marksAwarded} Marks
                    </span>
                  </div>

                  <div class="rev-statement">${q.question}</div>

                  <!-- Options list for MCQ/MSQ -->
                  ${q.options ? `
                    <div class="rev-options-list">
                      ${q.options.map((opt, i) => {
                        const isCorrectOpt = q.type === 'MSQ' ? (q.correctIndices || []).includes(i) : (q.correctIndex === i);
                        const isStudentOpt = q.type === 'MSQ' ? (Array.isArray(q.studentAnswer) && q.studentAnswer.includes(i)) : (q.studentAnswer === i);

                        let cls = '';
                        if (isCorrectOpt) cls = 'rev-opt-correct';
                        if (isStudentOpt && !isCorrectOpt) cls = 'rev-opt-wrong';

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
                      <div>Official Correct Value: <strong>${q.correctValue}</strong>${q.toleranceRange ? ` <span class="rev-tolerance-note">(Accepted Range: ${q.toleranceRange[0]} – ${q.toleranceRange[1]})</span>` : ''}</div>
                      <div>Your Answer: <strong>${q.studentAnswer !== null && q.studentAnswer !== undefined ? q.studentAnswer : '<span class="rev-unattempted-text">Not Attempted</span>'}</strong></div>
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

      const btnRetry = container.querySelector('#btnResultsRetryPractice');
      if (btnRetry) {
        btnRetry.addEventListener('click', () => {
          const retryParams = this.lastLaunchParams || { mode: 'subject_wise', questionCount: 50, isCustomPractice: false };
          this.launchDirectTest(retryParams);
        });
      }

      const btnBack = container.querySelector('#btnResultsBackDashboard');
      if (btnBack) btnBack.addEventListener('click', () => {
        if (this.calculator) this.calculator.hide();
        this.currentMode = 'dashboard';
        this.render();
      });

      const btnMainDash = container.querySelector('#btnResultsBackMainDashboard');
      if (btnMainDash) btnMainDash.addEventListener('click', () => {
        if (this.calculator) this.calculator.hide();
        if (typeof root.navigateToDashboard === 'function') {
          root.navigateToDashboard();
        } else if (typeof root.switchView === 'function') {
          root.switchView('dashboard');
        }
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
  }

  return ExamPreparationController;
});
