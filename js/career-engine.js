/**
 * ==============================================================================
 * BioBuddy - Career & Opportunities Hub Engine
 * File: js/career-engine.js
 * 
 * Interactive logic for:
 *  1. Module A: Career Guidance After MSc (Industrial Roles, PhD India, PhD Abroad,
 *     Comparison Matrix, and Personalized Decision Questionnaire)
 *  2. Module B: Industrial Interview Preparation (HR Pitch, Technical Domain Q&A,
 *     Situational Scenarios, and Interactive Mock Interview Simulator)
 *  3. Module C: Internship & Project Finder (Searchable directory, City filters,
 *     Status badges, Local bookmarking, and Document Readiness Checklist)
 * ==============================================================================
 */

(function () {
  'use strict';

  const STORAGE_KEY_BOOKMARKS = 'biobuddy_career_bookmarks';
  const STORAGE_KEY_CHECKLIST = 'biobuddy_career_checklist';
  const STORAGE_KEY_MOCK_HISTORY = 'biobuddy_career_mock_history';

  class CareerHubEngine {
    constructor() {
      this.data = (typeof window !== 'undefined' && window.BIOBUDDY_CAREER_DATA)
        ? window.BIOBUDDY_CAREER_DATA
        : (typeof require !== 'undefined' ? require('./career-data.js') : null);

      this.activeModule = 'guidance'; // 'guidance' | 'interview' | 'internships'
      this.activeGuidanceTab = 'industry'; // 'industry' | 'phd_india' | 'phd_abroad' | 'comparison' | 'quiz'
      this.activeInterviewTab = 'hr'; // 'hr' | 'technical' | 'situational' | 'mock' | 'formulas'
      this.activeTechCategory = 'All';

      // Directory filters
      this.activeCityFilter = 'All';
      this.activeOrgTypeFilter = 'All';
      this.activeSearchQuery = '';
      this.showBookmarksOnly = false;

      // Mock Interview Session State
      this.mockSession = {
        active: false,
        questions: [],
        currentIndex: 0,
        scoreTotal: 0,
        completed: false,
        results: []
      };

      // Questionnaire State
      this.quizAnswers = {};
    }

    /**
     * Initialize DOM elements and event handlers
     */
    init() {
      if (this._initialized) return;
      if (!this.data) {
        if (typeof window !== 'undefined' && window.BIOBUDDY_CAREER_DATA) {
          this.data = window.BIOBUDDY_CAREER_DATA;
        } else if (typeof require !== 'undefined') {
          try { this.data = require('./career-data.js'); } catch (_) {}
        }
      }
      this.bindTabNavigation();
      this.bindDirectoryControls();
      this.bindQuestionnaire();
      this.bindMockInterviewControls();
      this.bindChecklist();
      this.renderCurrentView();
      this._initialized = true;
    }

    /**
     * Safe HTML escaper
     */
    escapeHtml(str) {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    // --------------------------------------------------------------------------
    // NAVIGATION & TAB SWITCHING
    // --------------------------------------------------------------------------
    bindTabNavigation() {
      // Main 3-module tabs
      const mainTabs = document.querySelectorAll('.career-module-tab');
      mainTabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const mod = tab.getAttribute('data-career-module');
          if (mod) this.switchModule(mod);
        });
      });

      // Guidance sub-tabs
      const guidanceTabs = document.querySelectorAll('.guidance-subtab-btn');
      guidanceTabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const sub = tab.getAttribute('data-guidance-subtab');
          if (sub) this.switchGuidanceTab(sub);
        });
      });

      // Interview sub-tabs
      const interviewTabs = document.querySelectorAll('.interview-subtab-btn');
      interviewTabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const sub = tab.getAttribute('data-interview-subtab');
          if (sub) this.switchInterviewTab(sub);
        });
      });

      // Modal Close Listeners
      const closeRoleBtn = document.getElementById('closeCareerRoleModalBtn');
      if (closeRoleBtn) closeRoleBtn.addEventListener('click', () => this.closeRoleModal());

      const roleModal = document.getElementById('careerRoleModal');
      if (roleModal) {
        roleModal.addEventListener('click', (e) => {
          if (e.target === roleModal) this.closeRoleModal();
        });
      }

      const closeApplyBtn = document.getElementById('closeCareerApplyModalBtn');
      if (closeApplyBtn) closeApplyBtn.addEventListener('click', () => this.closeApplyModal());

      const applyModal = document.getElementById('careerApplyModal');
      if (applyModal) {
        applyModal.addEventListener('click', (e) => {
          if (e.target === applyModal) this.closeApplyModal();
        });
      }

      // Keyboard Accessibility: Escape key dismisses active career modals
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.key === 'Esc') {
          const roleModal = document.getElementById('careerRoleModal');
          if (roleModal && roleModal.style.display === 'flex') {
            this.closeRoleModal();
          }
          const applyModal = document.getElementById('careerApplyModal');
          if (applyModal && applyModal.style.display === 'flex') {
            this.closeApplyModal();
          }
        }
      });
    }

    switchModule(moduleKey) {
      this.activeModule = moduleKey;

      // Update Tab Buttons
      document.querySelectorAll('.career-module-tab').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-career-module') === moduleKey);
      });

      // Toggle Panels
      const panels = {
        guidance: document.getElementById('careerPanelGuidance'),
        interview: document.getElementById('careerPanelInterview'),
        internships: document.getElementById('careerPanelInternships')
      };

      Object.keys(panels).forEach(k => {
        if (panels[k]) {
          panels[k].style.display = (k === moduleKey) ? 'block' : 'none';
        }
      });

      // Render panel content
      if (moduleKey === 'guidance') {
        this.switchGuidanceTab(this.activeGuidanceTab);
      } else if (moduleKey === 'interview') {
        this.switchInterviewTab(this.activeInterviewTab);
      } else if (moduleKey === 'internships') {
        this.renderDirectory();
        this.renderChecklist();
      }
    }

    switchGuidanceTab(tabKey) {
      this.activeGuidanceTab = tabKey;

      document.querySelectorAll('.guidance-subtab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-guidance-subtab') === tabKey);
      });

      const subPanels = {
        industry: document.getElementById('guidanceSubIndustry'),
        phd_india: document.getElementById('guidanceSubPhdIndia'),
        phd_abroad: document.getElementById('guidanceSubPhdAbroad'),
        comparison: document.getElementById('guidanceSubComparison'),
        quiz: document.getElementById('guidanceSubQuiz')
      };

      Object.keys(subPanels).forEach(k => {
        if (subPanels[k]) {
          subPanels[k].style.display = (k === tabKey) ? 'block' : 'none';
        }
      });

      if (tabKey === 'industry') this.renderIndustryRoles();
      if (tabKey === 'comparison') this.renderComparisonMatrix();
    }

    switchInterviewTab(tabKey) {
      this.activeInterviewTab = tabKey;

      document.querySelectorAll('.interview-subtab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-interview-subtab') === tabKey);
      });

      const subPanels = {
        hr: document.getElementById('interviewSubHr'),
        technical: document.getElementById('interviewSubTechnical'),
        situational: document.getElementById('interviewSubSituational'),
        mock: document.getElementById('interviewSubMock'),
        formulas: document.getElementById('interviewSubFormulas')
      };

      Object.keys(subPanels).forEach(k => {
        if (subPanels[k]) {
          subPanels[k].style.display = (k === tabKey) ? 'block' : 'none';
        }
      });

      if (tabKey === 'technical') this.renderTechnicalQuestions();
      if (tabKey === 'situational') this.renderSituationalQuestions();
      if (tabKey === 'mock' && !this.mockSession.active) this.setupMockInterview();
    }

    renderCurrentView() {
      this.switchModule(this.activeModule);
    }

    // --------------------------------------------------------------------------
    // MODULE A: INDUSTRY ROLES & CAREER GUIDANCE
    // --------------------------------------------------------------------------
    renderIndustryRoles() {
      const container = document.getElementById('industryRolesGrid');
      if (!container || !this.data.industryRoles) return;

      container.innerHTML = this.data.industryRoles.map(role => {
        return `
          <div class="career-card" data-role-id="${this.escapeHtml(role.id)}">
            <div class="career-card-header">
              <span class="career-sector-tag">${this.escapeHtml(role.sector)}</span>
              <span class="career-exp-tag">${this.escapeHtml(role.experienceLevel)}</span>
            </div>
            <h3 class="career-card-title">${this.escapeHtml(role.title)}</h3>
            <p class="career-card-desc">${this.escapeHtml(role.overview)}</p>
            <div class="career-card-meta">
              <div class="career-meta-item">
                <span class="career-meta-label">💰 Salary (India):</span>
                <span class="career-meta-val">${this.escapeHtml(role.salaryRangeIndia)}</span>
              </div>
              <div class="career-meta-item">
                <span class="career-meta-label">🎓 Eligibility:</span>
                <span class="career-meta-val">${this.escapeHtml(role.eligibility)}</span>
              </div>
            </div>
            <div class="career-skills-tags">
              ${(role.essentialSkills || []).slice(0, 3).map(s => `<span class="skill-tag">✓ ${this.escapeHtml(s)}</span>`).join('')}
            </div>
            <button type="button" class="btn-role-detail" data-role-id="${this.escapeHtml(role.id)}">
              View Detailed Profile &amp; Preparation SOP &rarr;
            </button>
          </div>
        `;
      }).join('');

      // Wire modal click handlers
      container.querySelectorAll('.btn-role-detail').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const roleId = btn.getAttribute('data-role-id');
          this.openRoleModal(roleId);
        });
      });
    }

    openRoleModal(roleId) {
      if (!this._initialized) this.init();
      const role = (this.data && this.data.industryRoles || []).find(r => r.id === roleId);
      if (!role) return;

      const modal = document.getElementById('careerRoleModal');
      const content = document.getElementById('careerRoleModalContent');
      if (!modal || !content) return;

      content.innerHTML = `
        <div class="role-modal-header">
          <div class="role-modal-badge">${this.escapeHtml(role.sector)} &bull; ${this.escapeHtml(role.experienceLevel)}</div>
          <h2 class="role-modal-title">${this.escapeHtml(role.title)}</h2>
          <div class="role-modal-salary">💵 Typical Starting Benchmark: <strong>${this.escapeHtml(role.salaryRangeIndia)}</strong></div>
        </div>
        <div class="role-modal-body">
          <section class="role-modal-section">
            <h4 class="role-section-heading">📌 What You Actually Do (Day-to-Day Responsibilities)</h4>
            <ul class="role-modal-list">
              ${(role.dailyTasks || []).map(task => `<li>${this.escapeHtml(task)}</li>`).join('')}
            </ul>
          </section>

          <section class="role-modal-section">
            <h4 class="role-section-heading">🛠️ Essential Laboratory &amp; Analytical Skills</h4>
            <ul class="role-modal-list">
              ${(role.essentialSkills || []).map(skill => `<li>${this.escapeHtml(skill)}</li>`).join('')}
            </ul>
          </section>

          <section class="role-modal-section">
            <h4 class="role-section-heading">🎯 High-Value Certifications &amp; Hands-On Training</h4>
            <ul class="role-modal-list">
              ${(role.usefulCertifications || []).map(cert => `<li>${this.escapeHtml(cert)}</li>`).join('')}
            </ul>
          </section>

          <section class="role-modal-section">
            <h4 class="role-section-heading">🔍 Realistic Job Search Keywords</h4>
            <div class="career-skills-tags">
              ${(role.searchKeywords || []).map(kw => `<span class="skill-tag" style="background:#f3f4f6; color:#1f2937;">🔎 ${this.escapeHtml(kw)}</span>`).join('')}
            </div>
          </section>

          <section class="role-modal-section">
            <h4 class="role-section-heading">🏢 Recruitment Rounds &amp; Interview Expectations</h4>
            <ul class="role-modal-list">
              ${(role.recruitmentProcess || []).map(proc => `<li>${this.escapeHtml(proc)}</li>`).join('')}
            </ul>
          </section>
        </div>
      `;

      content.scrollTop = 0;
      const scrollContainer = modal.querySelector('.career-modal-scroll');
      if (scrollContainer) scrollContainer.scrollTop = 0;

      modal.style.display = 'flex';
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    }

    closeRoleModal() {
      const modal = document.getElementById('careerRoleModal');
      if (modal) {
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
      }
      const anyModalOpen = document.querySelector('.career-modal-overlay:not(#careerRoleModal)[style*="display: flex"], .career-modal-overlay:not(#careerRoleModal)[style*="display:flex"]');
      if (!anyModalOpen) {
        document.body.classList.remove('modal-open');
      }
    }

    renderComparisonMatrix() {
      const container = document.getElementById('comparisonMatrixContainer');
      if (!container || !this.data.comparisonMatrix) return;

      container.innerHTML = `
        <div class="matrix-table-wrap">
          <table class="matrix-table">
            <thead>
              <tr>
                <th style="width:22%;">Evaluation Metric</th>
                <th style="width:26%;">🏭 Industry Job (Fresh MSc)</th>
                <th style="width:26%;">🇮🇳 PhD in India (CSIR/DBT JRF)</th>
                <th style="width:26%;">🌍 PhD Abroad (Europe / US / UK)</th>
              </tr>
            </thead>
            <tbody>
              ${this.data.comparisonMatrix.map(row => `
                <tr>
                  <td class="matrix-metric-name"><strong>${this.escapeHtml(row.dimension || row.metric)}</strong></td>
                  <td class="matrix-cell-ind">${this.escapeHtml(row.industry)}</td>
                  <td class="matrix-cell-phd-in">${this.escapeHtml(row.phdIndia)}</td>
                  <td class="matrix-cell-phd-ab">${this.escapeHtml(row.phdAbroad)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    // --------------------------------------------------------------------------
    // QUESTIONNAIRE ENGINE
    // --------------------------------------------------------------------------
    bindQuestionnaire() {
      const quizContainer = document.getElementById('careerQuizContainer');
      if (!quizContainer || !this.data.questionnaireQuestions) return;

      quizContainer.innerHTML = this.data.questionnaireQuestions.map((q, qIdx) => `
        <div class="quiz-q-card" data-qid="${this.escapeHtml(q.id)}">
          <div class="quiz-q-num">Question ${qIdx + 1} of ${this.data.questionnaireQuestions.length}</div>
          <h4 class="quiz-q-title">${this.escapeHtml(q.question || q.text)}</h4>
          <div class="quiz-options-group">
            ${q.options.map((opt, oIdx) => `
              <label class="quiz-option-label">
                <input type="radio" name="${this.escapeHtml(q.id)}" value="${this.escapeHtml(opt.key || String(oIdx))}" class="quiz-radio-input">
                <span class="quiz-option-text">${this.escapeHtml(opt.label)}</span>
              </label>
            `).join('')}
          </div>
        </div>
      `).join('') + `
        <div style="text-align:center; margin-top:1.5rem;">
          <button type="button" class="btn-calculate-quiz" id="btnCalculateQuiz">
            <span>📊</span> Generate My Tailored Career Recommendation
          </button>
        </div>
        <div id="quizResultOutput" style="display:none; margin-top:2rem;"></div>
      `;

      const calcBtn = document.getElementById('btnCalculateQuiz');
      if (calcBtn) {
        calcBtn.addEventListener('click', () => this.evaluateQuestionnaire());
      }
    }

    evaluateQuestionnaire() {
      if (!this.data.questionnaireQuestions) return;
      const scores = { industry: 0, phd_india: 0, phd_abroad: 0 };
      let answeredCount = 0;

      this.data.questionnaireQuestions.forEach(q => {
        const selected = document.querySelector(`input[name="${q.id}"]:checked`);
        if (selected) {
          answeredCount++;
          const val = selected.value;
          const opt = q.options.find((o, idx) => o.key === val || String(idx) === val);
          if (opt) {
            const weights = opt.score || opt.weights || {};
            scores.industry += weights.industry || 0;
            scores.phd_india += weights.phdIndia || weights.phd_india || 0;
            scores.phd_abroad += weights.phdAbroad || weights.phd_abroad || 0;
          }
        }
      });

      const output = document.getElementById('quizResultOutput');
      if (!output) return;

      if (answeredCount < this.data.questionnaireQuestions.length) {
        output.style.display = 'block';
        output.innerHTML = `
          <div class="career-alert-box warning">
            ⚠️ Please answer all 5 questions to receive your tailored guidance assessment (${answeredCount}/5 answered).
          </div>
        `;
        return;
      }

      // Determine recommended path
      let topPath = 'industry';
      let maxScore = scores.industry;
      if (scores.phd_abroad > maxScore) {
        topPath = 'phd_abroad';
        maxScore = scores.phd_abroad;
      }
      if (scores.phd_india > maxScore) {
        topPath = 'phd_india';
        maxScore = scores.phd_india;
      }

      const pathMeta = {
        industry: {
          title: 'Direct Industry Entry (Quality Control, Production, or CRO R&D)',
          badge: 'Industry Focus Recommended',
          color: '#059669',
          advice: 'Your profile values immediate financial independence, practical laboratory outputs, and predictable corporate progression. Pursuing an immediate PhD without industry experience may delay financial growth. We recommend focusing on Trainee QC Chemist, QA Associate, or Bioprocess Chemist openings in Hyderabad, Bangalore, or Pune, while building hands-on instrument experience with HPLC and cGMP compliance.'
        },
        phd_india: {
          title: 'Funded PhD in India (CSIR-NET JRF / DBT-BET Pathway)',
          badge: 'Doctoral Research in India Recommended',
          color: '#2563eb',
          advice: 'Your profile demonstrates strong research curiosity, comfort with a 4–5 year scientific journey, and desire to contribute to Indian academic or national laboratory leadership. You are well positioned to target CSIR-NET JRF (₹37,000/mo) or DBT-BET Category-I fellowships. Prioritize premier research institutes such as NCBS, IISc, CCMB, IGIB, and NII where state-of-the-art infrastructure enables high-impact publications.'
        },
        phd_abroad: {
          title: 'Direct PhD in Europe / USA (International Doctoral Scholar)',
          badge: 'International Research Fellowship Recommended',
          color: '#7c3aed',
          advice: 'Your profile indicates strong motivation for international academic immersion, willingness to prepare early (12–18 months advance timeline), and desire for competitive research funding. For Germany and Europe, you can apply directly with your Master’s degree without tuition fees (earning TV-L E13 employee salaries of ~€1,800–€2,400 net). For the US, begin preparing for TOEFL/IELTS and GRE (if required), and formulate customized research statements.'
        }
      };

      const meta = pathMeta[topPath];

      output.style.display = 'block';
      output.innerHTML = `
        <div class="quiz-result-card" style="border-top: 4px solid ${meta.color};">
          <div class="quiz-result-header">
            <span class="quiz-result-badge" style="background:${meta.color}15; color:${meta.color};">${meta.badge}</span>
            <h3 class="quiz-result-title">${meta.title}</h3>
          </div>
          <p class="quiz-result-advice">${meta.advice}</p>

          <div class="quiz-scores-breakdown">
            <h5 style="margin-bottom:0.5rem; font-size:0.85rem; color:var(--text-secondary);">Fit Score Breakdown:</h5>
            <div class="score-bar-row">
              <span class="score-bar-label">Industrial Career Fit:</span>
              <div class="score-bar-track"><div class="score-bar-fill" style="width:${Math.min(100, scores.industry * 20)}%; background:#059669;"></div></div>
              <span class="score-bar-val">${scores.industry} pts</span>
            </div>
            <div class="score-bar-row">
              <span class="score-bar-label">PhD in India Fit:</span>
              <div class="score-bar-track"><div class="score-bar-fill" style="width:${Math.min(100, scores.phd_india * 20)}%; background:#2563eb;"></div></div>
              <span class="score-bar-val">${scores.phd_india} pts</span>
            </div>
            <div class="score-bar-row">
              <span class="score-bar-label">PhD Abroad Fit:</span>
              <div class="score-bar-track"><div class="score-bar-fill" style="width:${Math.min(100, scores.phd_abroad * 20)}%; background:#7c3aed;"></div></div>
              <span class="score-bar-val">${scores.phd_abroad} pts</span>
            </div>
          </div>
        </div>
      `;

      output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // --------------------------------------------------------------------------
    // MODULE B: INTERVIEW PREPARATION
    // --------------------------------------------------------------------------
    renderTechnicalQuestions() {
      const container = document.getElementById('techQuestionsList');
      if (!container || !this.data.interviewPrep || !this.data.interviewPrep.technicalQuestions) return;

      const questions = this.data.interviewPrep.technicalQuestions;
      const categories = ['All', ...new Set(questions.map(q => q.category))];

      const categoryFilterHtml = `
        <div class="tech-filter-pills" id="techCategoryFilter">
          ${categories.map(cat => `
            <button type="button" class="tech-pill-btn ${cat === this.activeTechCategory ? 'active' : ''}" data-cat="${this.escapeHtml(cat)}">
              ${this.escapeHtml(cat)}
            </button>
          `).join('')}
        </div>
      `;

      const filtered = this.activeTechCategory === 'All'
        ? questions
        : questions.filter(q => q.category === this.activeTechCategory);

      const itemsHtml = filtered.map((item, idx) => `
        <details class="interview-accordion" ${idx === 0 ? 'open' : ''}>
          <summary class="interview-accordion-summary">
            <span class="tech-cat-chip">${this.escapeHtml(item.category)}</span>
            <span class="interview-accordion-q">${this.escapeHtml(item.question)}</span>
          </summary>
          <div class="interview-accordion-body">
            <div class="answer-badge">Model Scientific Answer:</div>
            <p class="answer-text">${this.escapeHtml(item.answer)}</p>
          </div>
        </details>
      `).join('');

      container.innerHTML = categoryFilterHtml + `<div class="interview-accordion-group">${itemsHtml}</div>`;

      // Wire category buttons
      container.querySelectorAll('.tech-pill-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          this.activeTechCategory = btn.getAttribute('data-cat');
          this.renderTechnicalQuestions();
        });
      });
    }

    renderSituationalQuestions() {
      const container = document.getElementById('situationalQuestionsList');
      if (!container || !this.data.interviewPrep || !this.data.interviewPrep.situationalScenarios) return;

      container.innerHTML = this.data.interviewPrep.situationalScenarios.map(sc => `
        <div class="situational-card">
          <div class="situational-scenario-box">
            <span class="situational-tag">⚠️ Industrial Scenario</span>
            <p class="situational-text">${this.escapeHtml(sc.scenario)}</p>
          </div>
          <div class="situational-answer-box">
            <span class="situational-tag-success">✓ cGMP &amp; ALCOA+ Compliant Response</span>
            <p class="situational-approach">${this.escapeHtml(sc.correctApproach)}</p>
          </div>
        </div>
      `).join('');
    }

    // --------------------------------------------------------------------------
    // MOCK INTERVIEW SIMULATOR
    // --------------------------------------------------------------------------
    bindMockInterviewControls() {
      const startBtn = document.getElementById('btnStartMock');
      if (startBtn) {
        startBtn.addEventListener('click', () => this.startMockInterview());
      }
    }

    setupMockInterview() {
      const container = document.getElementById('interviewSubMock');
      if (!container) return;

      container.innerHTML = `
        <div class="mock-welcome-card">
          <div class="mock-welcome-header">
            <span style="font-size:2rem;">🎙️</span>
            <div>
              <h3 style="margin:0; font-size:1.15rem; color:var(--text-main);">Industrial Biotech Mock Interview Simulator</h3>
              <p style="margin:0.25rem 0 0; font-size:0.85rem; color:var(--text-secondary);">
                Test your real-time response to five rigorous technical and quality compliance questions asked by recruiters at Biocon, Syngene, and Serum Institute.
              </p>
            </div>
          </div>
          <div class="mock-welcome-stats">
            <div class="mock-stat-chip">⏱️ 5 Realistic Questions</div>
            <div class="mock-stat-chip">🎯 Automated Rubric Grading (0–100)</div>
            <div class="mock-stat-chip">🔒 100% Client-Side (No Quota Used)</div>
          </div>
          <div style="text-align:center; margin-top:1.25rem;">
            <button type="button" class="btn-start-mock-action" id="btnStartMockSession">
              <span>▶</span> Start 5-Question Mock Interview
            </button>
          </div>
        </div>
        <div id="mockActiveConsole" style="display:none; margin-top:1.5rem;"></div>
      `;

      const btn = document.getElementById('btnStartMockSession');
      if (btn) btn.addEventListener('click', () => this.startMockInterview());
    }

    startMockInterview() {
      const questions = (this.data.interviewPrep && this.data.interviewPrep.mockQuestions) || [];
      if (!questions.length) return;

      this.mockSession = {
        active: true,
        questions: questions,
        currentIndex: 0,
        scoreTotal: 0,
        completed: false,
        results: []
      };

      const welcome = document.querySelector('.mock-welcome-card');
      if (welcome) welcome.style.display = 'none';

      const consoleEl = document.getElementById('mockActiveConsole');
      if (consoleEl) {
        consoleEl.style.display = 'block';
        this.renderMockQuestion();
      }
    }

    renderMockQuestion() {
      const consoleEl = document.getElementById('mockActiveConsole');
      if (!consoleEl) return;

      const q = this.mockSession.questions[this.mockSession.currentIndex];
      const qNum = this.mockSession.currentIndex + 1;
      const total = this.mockSession.questions.length;

      consoleEl.innerHTML = `
        <div class="mock-q-card">
          <div class="mock-q-progress">
            <span>Question ${qNum} of ${total}</span>
            <span class="mock-track-pill">${this.escapeHtml(q.track)}</span>
          </div>
          <h4 class="mock-q-prompt">${this.escapeHtml(q.question)}</h4>

          <div class="mock-input-area">
            <label for="mockAnswerInput" class="mock-input-label">Type your detailed scientific answer below (include mechanisms, parameters, and rationale):</label>
            <textarea id="mockAnswerInput" class="mock-textarea" rows="5" placeholder="Explain your procedure, scientific reasoning, and troubleshooting step-by-step..."></textarea>
          </div>

          <div class="mock-actions-row">
            <button type="button" class="btn-submit-mock" id="btnSubmitMockAnswer">
              <span>✓</span> Submit Answer for Evaluation
            </button>
          </div>

          <div id="mockFeedbackArea" style="display:none; margin-top:1.25rem;"></div>
        </div>
      `;

      const submitBtn = document.getElementById('btnSubmitMockAnswer');
      if (submitBtn) {
        submitBtn.addEventListener('click', () => {
          const input = document.getElementById('mockAnswerInput');
          const answerText = input ? input.value.trim() : '';
          this.gradeMockAnswer(answerText, q);
        });
      }
    }

    gradeMockAnswer(userAnswer, questionObj) {
      if (!userAnswer || userAnswer.length < 15) {
        if (typeof alert === 'function') {
          alert('Please write a substantive response (at least 15 characters) to evaluate your scientific answer.');
        }
        return null;
      }

      const lower = userAnswer.toLowerCase();
      const keywords = questionObj.keywords || [];
      const matched = keywords.filter(kw => lower.includes(kw.toLowerCase()));

      // Score calculation: proportion of keywords matched + word-count bonus (0 to 100)
      const keywordRatio = keywords.length > 0 ? (matched.length / keywords.length) : 0.5;
      const lengthBonus = Math.min(20, Math.floor(userAnswer.split(/\s+/).length / 2));
      let score = Math.round((keywordRatio * 80) + lengthBonus);
      score = Math.max(25, Math.min(100, score));

      this.mockSession.scoreTotal += score;
      const resultObj = {
        question: questionObj.question,
        score: score,
        matched: matched,
        keywords: keywords,
        modelAnswer: questionObj.modelAnswer
      };
      this.mockSession.results.push(resultObj);

      if (typeof document === 'undefined') {
        return resultObj;
      }

      const feedback = document.getElementById('mockFeedbackArea');
      const submitBtn = document.getElementById('btnSubmitMockAnswer');
      const input = document.getElementById('mockAnswerInput');
      if (submitBtn) submitBtn.style.display = 'none';
      if (input) input.disabled = true;

      const isLast = (this.mockSession.currentIndex === this.mockSession.questions.length - 1);

      if (feedback) {
        feedback.style.display = 'block';
        feedback.innerHTML = `
          <div class="mock-result-box ${score >= 70 ? 'pass' : 'review'}">
            <div class="mock-score-header">
              <span class="mock-score-label">Score for this Question:</span>
              <span class="mock-score-num">${score} / 100</span>
            </div>

            <div class="mock-keywords-audit">
              <strong>Key Industry Concepts Detected:</strong>
              <div class="audit-tags">
                ${keywords.map(kw => {
                  const has = matched.includes(kw);
                  return `<span class="audit-tag ${has ? 'hit' : 'miss'}">${has ? '✓' : '✗'} ${this.escapeHtml(kw)}</span>`;
                }).join('')}
              </div>
            </div>

            <div class="mock-model-comparison">
              <strong>Recruiter Benchmark Model Answer:</strong>
              <p class="mock-model-text">${this.escapeHtml(questionObj.modelAnswer)}</p>
            </div>

            <div style="text-align:right; margin-top:1rem;">
              <button type="button" class="btn-next-mock" id="btnNextMockQuestion">
                ${isLast ? '🏁 View Final Interview Performance &rarr;' : 'Next Question &rarr;'}
              </button>
            </div>
          </div>
        `;

        const nextBtn = document.getElementById('btnNextMockQuestion');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            if (isLast) {
              this.renderMockSummary();
            } else {
              this.mockSession.currentIndex++;
              this.renderMockQuestion();
            }
          });
        }
      }
    }

    renderMockSummary() {
      const consoleEl = document.getElementById('mockActiveConsole');
      if (!consoleEl) return;

      const totalQs = this.mockSession.questions.length;
      const avgScore = Math.round(this.mockSession.scoreTotal / totalQs);

      let gradeBadge = '🌟 Outstanding Candidate';
      let gradeColor = '#059669';
      let summaryText = 'Excellent grasp of quality principles, SOP adherence, and analytical precision. You are well prepared for technical rounds at top biopharma recruiters.';

      if (avgScore < 60) {
        gradeBadge = '⚠️ Needs Re-study';
        gradeColor = '#dc2626';
        summaryText = 'Revise fundamental analytical calculations, ALCOA+ data integrity rules, and standard operating procedures before attending corporate interviews.';
      } else if (avgScore < 80) {
        gradeBadge = '👍 Strong Foundation';
        gradeColor = '#2563eb';
        summaryText = 'Good overall scientific comprehension. Focus on incorporating precise industry terminology (e.g. calibration tolerances, validation criteria) into your spoken answers.';
      }

      consoleEl.innerHTML = `
        <div class="mock-summary-card">
          <div class="summary-badge" style="background:${gradeColor}15; color:${gradeColor};">${gradeBadge}</div>
          <h3 class="summary-title">Mock Interview Completed!</h3>
          <div class="summary-avg-score">
            <span>Overall Score:</span> <strong>${avgScore} / 100</strong>
          </div>
          <p class="summary-desc">${summaryText}</p>

          <div class="summary-q-breakdown">
            <h4 style="margin-bottom:0.75rem; font-size:0.9rem; color:var(--text-main);">Question-by-Question Scorecard:</h4>
            ${this.mockSession.results.map((res, i) => `
              <div class="summary-row">
                <span class="summary-row-q">Q${i + 1}: ${this.escapeHtml(res.question.slice(0, 50))}...</span>
                <span class="summary-row-score" style="color:${res.score >= 70 ? '#059669' : '#b45309'}; font-weight:700;">${res.score}%</span>
              </div>
            `).join('')}
          </div>

          <div style="text-align:center; margin-top:1.5rem;">
            <button type="button" class="btn-restart-mock" id="btnRestartMockSession">
              🔄 Retake Mock Interview
            </button>
          </div>
        </div>
      `;

      const restartBtn = document.getElementById('btnRestartMockSession');
      if (restartBtn) {
        restartBtn.addEventListener('click', () => this.setupMockInterview());
      }
    }

    // --------------------------------------------------------------------------
    // MODULE C: INTERNSHIP & PROJECT FINDER DIRECTORY
    // --------------------------------------------------------------------------
    bindDirectoryControls() {
      // Search input
      const searchInput = document.getElementById('careerSearchInput');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          this.activeSearchQuery = e.target.value.toLowerCase().trim();
          this.renderDirectory();
        });
      }

      // City filter tabs
      const cityContainer = document.getElementById('careerCityTabs');
      if (cityContainer && this.data.organizationDirectory) {
        const cities = ['All', 'Bengaluru', 'Delhi / NCR', 'Hyderabad', 'Pune', 'Chennai', 'Goa', 'All India'];
        cityContainer.innerHTML = cities.map(city => `
          <button type="button" class="cat-pill-btn ${city === this.activeCityFilter ? 'active' : ''}" data-city="${this.escapeHtml(city)}">
            ${this.escapeHtml(city)}
          </button>
        `).join('');

        cityContainer.querySelectorAll('.cat-pill-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            cityContainer.querySelectorAll('.cat-pill-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            this.activeCityFilter = btn.getAttribute('data-city');
            this.renderDirectory();
          });
        });
      }

      // Bookmarks toggle
      const bookmarkFilterBtn = document.getElementById('btnToggleBookmarkedOpportunities');
      if (bookmarkFilterBtn) {
        bookmarkFilterBtn.addEventListener('click', () => {
          this.showBookmarksOnly = !this.showBookmarksOnly;
          bookmarkFilterBtn.classList.toggle('active', this.showBookmarksOnly);
          this.renderDirectory();
        });
      }
    }

    getBookmarks() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_BOOKMARKS);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    }

    toggleBookmark(orgId) {
      const bookmarks = this.getBookmarks();
      const idx = bookmarks.indexOf(orgId);
      if (idx > -1) {
        bookmarks.splice(idx, 1);
      } else {
        bookmarks.push(orgId);
      }
      try {
        localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(bookmarks));
      } catch (e) {}

      this.updateBookmarkButtonCount();
      this.renderDirectory();
    }

    updateBookmarkButtonCount() {
      const countEl = document.getElementById('careerBookmarksCount');
      if (countEl) {
        const count = this.getBookmarks().length;
        countEl.textContent = `Bookmarks (${count})`;
      }
    }

    renderDirectory() {
      const container = document.getElementById('opportunitiesGrid');
      if (!container || !this.data.organizationDirectory) return;

      this.updateBookmarkButtonCount();
      const bookmarks = this.getBookmarks();

      let filtered = this.data.organizationDirectory.filter(org => {
        // City filter
        if (this.activeCityFilter !== 'All' && org.city !== this.activeCityFilter) {
          return false;
        }

        // Search text
        if (this.activeSearchQuery) {
          const q = this.activeSearchQuery;
          const matchName = org.name.toLowerCase().includes(q);
          const matchArea = (org.areas || []).some(a => a.toLowerCase().includes(q));
          const matchType = org.type.toLowerCase().includes(q);
          const matchOpp = (org.opportunityTitle || '').toLowerCase().includes(q);
          if (!matchName && !matchArea && !matchType && !matchOpp) {
            return false;
          }
        }

        // Bookmarks only
        if (this.showBookmarksOnly && !bookmarks.includes(org.id)) {
          return false;
        }

        return true;
      });

      // Sort prioritizing location hierarchy (Bengaluru, Delhi, Hyderabad, Pune, Chennai, Goa, All India)
      filtered.sort((a, b) => (a.locationPriority || 99) - (b.locationPriority || 99));

      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="career-empty-state">
            <span style="font-size:2.5rem;">🔍</span>
            <h4 style="margin:0.5rem 0 0.25rem; color:var(--text-main);">No matching opportunities found</h4>
            <p style="margin:0; font-size:0.85rem; color:var(--text-secondary);">
              Try resetting your city filter or searching with broader keywords like "Fermentation", "Microbiology", or "QC".
            </p>
          </div>
        `;
        return;
      }

      container.innerHTML = filtered.map(org => {
        const isBookmarked = bookmarks.includes(org.id);
        const statusBadgeClass = (org.status === 'verified_opening') ? 'status-verified' : 'status-portal';
        const statusIcon = (org.status === 'verified_opening') ? '🟢 Verified' : '🌐 Portal';

        return `
          <div class="opp-card">
            <div class="opp-card-top">
              <div class="opp-location-chip">📍 ${this.escapeHtml(org.city)} &bull; ${this.escapeHtml(org.state)}</div>
              <button type="button" class="opp-bookmark-btn ${isBookmarked ? 'saved' : ''}" data-org-id="${this.escapeHtml(org.id)}" title="${isBookmarked ? 'Remove bookmark' : 'Bookmark opportunity'}">
                ${isBookmarked ? '⭐ Saved' : '☆ Save'}
              </button>
            </div>

            <div class="opp-card-badge-row">
              <span class="opp-status-badge ${statusBadgeClass}">
                ${statusIcon}: ${this.escapeHtml(org.statusLabel)}
              </span>
            </div>

            <h3 class="opp-card-name">${this.escapeHtml(org.name)}</h3>
            <div class="opp-card-org-type">${this.escapeHtml(org.type)}</div>

            <div class="opp-card-opening">
              <span class="opp-opening-label">Opportunities Offered:</span>
              <strong class="opp-opening-title">${this.escapeHtml(org.opportunityTitle)}</strong>
              <div class="opp-stipend-tag">💵 ${this.escapeHtml(org.stipendInfo)}</div>
            </div>

            <p class="opp-card-desc">${this.escapeHtml(org.description)}</p>

            <div class="opp-areas-tags">
              ${(org.areas || []).map(a => `<span class="area-chip">${this.escapeHtml(a)}</span>`).join('')}
            </div>

            <div class="opp-card-actions">
              <button type="button" class="btn-opp-how-to-apply" data-org-id="${this.escapeHtml(org.id)}">
                <span>📋</span> How to Apply
              </button>
              <a href="${this.escapeHtml(org.careersUrl)}" target="_blank" rel="noopener noreferrer" class="btn-opp-careers-link">
                <span>🔗</span> Official Portal &rarr;
              </a>
            </div>
          </div>
        `;
      }).join('');

      // Wire bookmark buttons
      container.querySelectorAll('.opp-bookmark-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const orgId = btn.getAttribute('data-org-id');
          this.toggleBookmark(orgId);
        });
      });

      // Wire How to Apply modal buttons
      container.querySelectorAll('.btn-opp-how-to-apply').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const orgId = btn.getAttribute('data-org-id');
          this.openApplyModal(orgId);
        });
      });
    }

    openApplyModal(orgId) {
      if (!this._initialized) this.init();
      if (!this.data || !this.data.organizationDirectory) {
        if (window.BIOBUDDY_CAREER_DATA && window.BIOBUDDY_CAREER_DATA.organizationDirectory) {
          this.data = window.BIOBUDDY_CAREER_DATA;
        }
      }

      const modal = document.getElementById('careerApplyModal');
      const content = document.getElementById('careerApplyModalContent');
      if (!modal || !content) return;

      const org = (this.data && this.data.organizationDirectory || []).find(o => o.id === orgId);

      if (org) {
        content.innerHTML = `
          <div class="apply-modal-header">
            <span class="apply-modal-city">📍 ${this.escapeHtml(org.city || 'National')}, ${this.escapeHtml(org.state || 'India')}</span>
            <h2 class="apply-modal-title">${this.escapeHtml(org.name || 'Organization')}</h2>
            <div class="apply-modal-opp">${this.escapeHtml(org.opportunityTitle || 'Internship & Research Position')}</div>
          </div>

          <div class="apply-modal-body">
            <div class="apply-step-box">
              <h4>Step 1: Check Minimum Eligibility</h4>
              <p>${this.escapeHtml(org.eligibility || 'Check official career portal for specific eligibility criteria.')}</p>
            </div>

            <div class="apply-step-box">
              <h4>Step 2: Stipend / Compensation Terms</h4>
              <p>${this.escapeHtml(org.stipendInfo || 'Refer to the institution or organization notification.')}</p>
            </div>

            <div class="apply-step-box">
              <h4>Step 3: Application Instructions</h4>
              <p>${this.escapeHtml(org.applicationProcedure || 'Submit via the official application portal or email before deadline.')}</p>
            </div>

            <div class="apply-step-box">
              <h4>Step 4: Required Application Dossier</h4>
              <p>Ensure your ATS-formatted CV, college No Objection Certificate (NOC), first-year Master's transcripts, and statement of research interests are combined into clean PDFs before emailing or uploading.</p>
            </div>
          </div>

          <div class="apply-modal-footer">
            <a href="${this.escapeHtml(org.careersUrl || '#')}" target="_blank" rel="noopener noreferrer" class="btn-modal-visit-portal">
              Go to Official ${this.escapeHtml(org.name || 'Organization')} Portal &rarr;
            </a>
          </div>
        `;
      } else {
        // High-value fallback guidelines if modal opened without specific org
        content.innerHTML = `
          <div class="apply-modal-header">
            <span class="apply-modal-city">🔬 BioBuddy Career Guidance</span>
            <h2 class="apply-modal-title">Biotechnology Internship &amp; Research Protocol</h2>
            <div class="apply-modal-opp">Standard Operating Guidelines for Indian Biotechnology Candidates</div>
          </div>

          <div class="apply-modal-body">
            <div class="apply-step-box">
              <h4>Step 1: Verify Academic &amp; Degree Eligibility</h4>
              <p>Premier research institutes (CSIR, DBT, ICMR, IISc, IITs) and biotechnology enterprises require candidates to be enrolled in or recently graduated from accredited B.Sc, B.Tech, M.Sc, M.Tech, or Integrated Ph.D programs in Life Sciences, Biotechnology, Microbiology, or Bioinformatics.</p>
            </div>

            <div class="apply-step-box">
              <h4>Step 2: Stipend &amp; Project Terms</h4>
              <p>Government training programs may offer DBT-sponsored or project-tied stipends, while several academic summer training slots are self-funded or institutional. Commercial biotech and biopharma corporations (Biocon, Syngene, Dr. Reddy's) provide structured corporate stipends.</p>
            </div>

            <div class="apply-step-box">
              <h4>Step 3: Official Notification &amp; Application Window</h4>
              <p>Review current recruitment cycles in the Organization Directory. Submit applications through official institutional portals or designated HR and principal investigator emails adhering strictly to application deadlines.</p>
            </div>

            <div class="apply-step-box">
              <h4>Step 4: Standard Application Dossier</h4>
              <p>Prepare an ATS-compliant Curriculum Vitae (CV), a formal Recommendation / No Objection Certificate (NOC) from your Head of Department, consolidated grade transcripts, and a focused Statement of Purpose (SOP).</p>
            </div>
          </div>

          <div class="apply-modal-footer">
            <button type="button" class="btn-modal-visit-portal" id="btnModalCloseGeneral" style="border:none; cursor:pointer;">
              Close Guidelines &rarr;
            </button>
          </div>
        `;
        const fallbackCloseBtn = content.querySelector('#btnModalCloseGeneral');
        if (fallbackCloseBtn) {
          fallbackCloseBtn.addEventListener('click', () => this.closeApplyModal());
        }
      }

      content.scrollTop = 0;
      const scrollContainer = modal.querySelector('.career-modal-scroll');
      if (scrollContainer) scrollContainer.scrollTop = 0;

      modal.style.display = 'flex';
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    }

    closeApplyModal() {
      const modal = document.getElementById('careerApplyModal');
      if (modal) {
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
      }
      const anyModalOpen = document.querySelector('.career-modal-overlay:not(#careerApplyModal)[style*="display: flex"], .career-modal-overlay:not(#careerApplyModal)[style*="display:flex"]');
      if (!anyModalOpen) {
        document.body.classList.remove('modal-open');
      }
    }

    // --------------------------------------------------------------------------
    // APPLICATION CHECKLIST ENGINE
    // --------------------------------------------------------------------------
    bindChecklist() {
      // Event delegation for checkboxes
      const container = document.getElementById('checklistItemsContainer');
      if (!container) return;

      container.addEventListener('change', (e) => {
        if (e.target && e.target.classList.contains('chk-box-input')) {
          const chkId = e.target.getAttribute('data-chk-id');
          this.toggleChecklistItem(chkId, e.target.checked);
        }
      });
    }

    getChecklistState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_CHECKLIST);
        return raw ? JSON.parse(raw) : {};
      } catch (e) {
        return {};
      }
    }

    toggleChecklistItem(chkId, isChecked) {
      const state = this.getChecklistState();
      state[chkId] = isChecked;
      try {
        localStorage.setItem(STORAGE_KEY_CHECKLIST, JSON.stringify(state));
      } catch (e) {}

      this.updateChecklistProgress(state);
    }

    renderChecklist() {
      const container = document.getElementById('checklistItemsContainer');
      if (!container || !this.data.applicationChecklist) return;

      const state = this.getChecklistState();

      container.innerHTML = this.data.applicationChecklist.map(item => {
        const checked = Boolean(state[item.id]);
        return `
          <label class="chk-item-card ${checked ? 'completed' : ''}">
            <input type="checkbox" class="chk-box-input" data-chk-id="${this.escapeHtml(item.id)}" ${checked ? 'checked' : ''}>
            <div class="chk-item-content">
              <strong class="chk-item-title">${this.escapeHtml(item.title)}</strong>
              <p class="chk-item-desc">${this.escapeHtml(item.desc)}</p>
            </div>
          </label>
        `;
      }).join('');

      this.updateChecklistProgress(state);
    }

    updateChecklistProgress(state) {
      const items = this.data.applicationChecklist || [];
      if (!items.length) return;

      const completed = items.filter(i => Boolean(state[i.id])).length;
      const pct = Math.round((completed / items.length) * 100);

      const bar = document.getElementById('checklistProgressBar');
      const text = document.getElementById('checklistProgressText');

      if (bar) bar.style.width = `${pct}%`;
      if (text) text.textContent = `${completed} of ${items.length} Documents Ready (${pct}%)`;
    }
  }

  // Dual Export
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CareerHubEngine;
  }
  if (typeof window !== 'undefined') {
    window.BioBuddyCareerEngine = new CareerHubEngine();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        if (!window.BioBuddyCareerEngine._initialized) {
          window.BioBuddyCareerEngine.init();
        }
      });
    } else {
      window.BioBuddyCareerEngine.init();
    }
  }
})();
