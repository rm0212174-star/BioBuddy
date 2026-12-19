/**
 * ==============================================================================
 * BioBuddy - Main Application Controller
 * File: js/app.js
 * 
 * Manages:
 *  1. Navigation & Views Routing (Dashboard, Equipment, Question Bank, Quiz,
 *     Research Finder, Ask BioBuddy AI, Leaderboard, Profile)
 *  2. Universal Back Navigation & Breadcrumbs
 *  3. Visual Themes (Light Biotech, Study Warm Sepia, Night Dark Navy)
 *  4. Daily Scientific Challenge & Dashboard Widgets
 *  5. Laboratory Equipment Library (Exactly 22 verified instruments with diagrams)
 *  6. Subject-Wise Question Bank & Exam Simulator (24 curricula, rationales, missed retry)
 *  7. Universal Research Finder (Live Europe PMC REST API & Scholarly Hub)
 *  8. Ask BioBuddy AI Scientific Tutor (Google Gemini API & Local Key Storage)
 *  9. Student Progression, Badges Shelf & Profile Customization
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ----------------------------------------------------------------------------
  // 1. SERVICES & DATA REFERENCES
  // ----------------------------------------------------------------------------
  const gamification = window.BioBuddyGamification;
  const equipmentData = window.BIOBUDDY_EQUIPMENT || [];
  const equipmentCategories = window.BIOBUDDY_EQUIPMENT_CATEGORIES || ['All'];
  const diagramsData = window.BIOBUDDY_DIAGRAMS || [];
  const diagramCategories = window.BIOBUDDY_DIAGRAM_CATEGORIES || ['All'];
  const diagramMap = window.BIOBUDDY_DIAGRAM_MAP || {};
  const questionBankService = window.BioBuddyQuestionBank;
  const researchService = window.BioBuddyResearchService;
  const aiAssistant = window.BioBuddyAIAssistant;

  // ----------------------------------------------------------------------------
  // 2. DOM ELEMENT REFERENCES
  // ----------------------------------------------------------------------------
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileCloseBtn = document.getElementById('mobileCloseBtn');
  const navLinks = document.querySelectorAll('.nav-link');
  const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
  const notificationBtn = document.getElementById('notificationBtn');
  const toastContainer = document.getElementById('toastContainer');
  const universalTopBackBtn = document.getElementById('universalTopBackBtn');

  // Topbar Elements
  const themeSelector = document.getElementById('themeSelector');
  const topbarStudentChip = document.getElementById('topbarStudentChip');
  const topbarAvatar = document.getElementById('topbarAvatar');
  const topbarPoints = document.getElementById('topbarPoints');
  const topbarStreak = document.getElementById('topbarStreak');

  // View Containers
  const views = {
    login: document.getElementById('view-login'),
    dashboard: document.getElementById('view-dashboard'),
    equipment: document.getElementById('view-equipment'),
    equipmentDetail: document.getElementById('view-equipment-detail'),
    diagrams: document.getElementById('view-diagrams'),
    diagramDetail: document.getElementById('view-diagram-detail'),
    questionBank: document.getElementById('view-question-bank'),
    quiz: document.getElementById('view-quiz'),
    researchFinder: document.getElementById('view-research-finder'),
    arcade: document.getElementById('view-arcade'),
    career: document.getElementById('view-career'),
    sequenceLab: document.getElementById('view-sequence-lab'),
    graphStudio: document.getElementById('view-graph-studio'),
    bioExcel: document.getElementById('view-bio-excel'),
    askAi: document.getElementById('view-ask-ai'),
    leaderboard: document.getElementById('view-leaderboard'),
    profile: document.getElementById('view-profile'),
    multiomics: document.getElementById('view-multiomics'),
    eln: document.getElementById('view-eln'),
    examPrep: document.getElementById('view-exam-prep'),
    bioinformatics: document.getElementById('view-bioinformatics'),
    alphafold: document.getElementById('view-alphafold'),
    studyMaterial: document.getElementById('view-study-material'),
    admin: document.getElementById('view-admin')
  };
  views['studyMaterial'] = views.studyMaterial;
  views['study-material'] = views.studyMaterial;
  views['study-notes'] = views.studyMaterial;
  views['msc-notes'] = views.studyMaterial;
  views['login'] = views.login;
  views['signin'] = views.login;
  views['sign-in'] = views.login;
  views['auth'] = views.login;
  views['career'] = views.career;
  views['career-opportunities'] = views.career;
  views['careerOpportunities'] = views.career;
  views['careerHub'] = views.career;
  views['arcade'] = views.arcade;
  views['puzzle-arcade'] = views.arcade;
  views['puzzleArcade'] = views.arcade;
  views['diagram-library'] = views.diagrams;
  views['diagramLibrary'] = views.diagrams;
  views['scientific-diagrams'] = views.diagrams;
  views['scientificDiagrams'] = views.diagrams;
  views['diagram-detail'] = views.diagramDetail;
  views['equipment-detail'] = views.equipmentDetail;
  views['sequence-lab'] = views.sequenceLab;
  views['sequencelab'] = views.sequenceLab;
  views['sequences'] = views.sequenceLab;
  views['fasta'] = views.sequenceLab;
  views['blast'] = views.sequenceLab;
  views['bioinformatics'] = views.bioinformatics;
  views['bioinformatics-hub'] = views.bioinformatics;
  views['bioinformaticsHub'] = views.bioinformatics;
  views['phylogeny'] = views.bioinformatics;
  views['phylogenetic-tree'] = views.bioinformatics;
  views['tree-viewer'] = views.bioinformatics;
  views['alphafold'] = views.alphafold;
  views['alphafold-studio'] = views.alphafold;
  views['alphafoldStudio'] = views.alphafold;
  views['graph-studio'] = views.graphStudio;
  views['graphstudio'] = views.graphStudio;
  views['graphs'] = views.graphStudio;
  views['graph'] = views.graphStudio;
  views['charts'] = views.graphStudio;
  views['bio-excel'] = views.bioExcel;
  views['bioexcel'] = views.bioExcel;
  views['excel'] = views.bioExcel;
  views['spreadsheet'] = views.bioExcel;
  views['multiomics'] = views.multiomics;
  views['multiomics-studio'] = views.multiomics;
  views['systems-biology'] = views.multiomics;
  views['eln'] = views.eln;
  views['lab-notebook'] = views.eln;
  views['notebook'] = views.eln;
  views['exam-prep'] = views.examPrep;
  views['examprep'] = views.examPrep;
  views['exam-preparation'] = views.examPrep;
  views['gate-xl'] = views.examPrep;
  views['csir-net'] = views.examPrep;
  views['admin'] = views.admin;
  views['admin-dashboard'] = views.admin;
  views['analytics'] = views.admin;

  // Initialize Administrator Dashboard singleton with views.admin mount point
  if (window.BioBuddyAdmin && typeof window.BioBuddyAdmin.init === 'function') {
    window.BioBuddyAdmin.init(views.admin);
  }

  // Global Scholar Google Authentication Gate (All Features Strictly Require Scholar Account)
  const PROTECTED_VIEWS = new Set([
    'dashboard',
    'studyMaterial',
    'studyMaterialDetail',
    'equipment',
    'equipmentDetail',
    'diagrams',
    'diagramDetail',
    'questionBank',
    'quiz',
    'researchFinder',
    'arcade',
    'career',
    'bioinformatics',
    'alphafold',
    'sequenceLab',
    'graphStudio',
    'bioExcel',
    'askAi',
    'leaderboard',
    'profile',
    'multiomics',
    'eln',
    'examPrep',
    'admin'
  ]);

  const PROTECTED_FEATURE_NAMES = {
    dashboard: 'Scholar Dashboard & Academic Portal',
    studyMaterial: 'MSc Biotechnology Study Material Library',
    studyMaterialDetail: 'Biotechnology Curriculum Chapters',
    equipment: 'Biotechnology Lab Equipment Library',
    equipmentDetail: 'Lab Equipment Protocols & SOP',
    diagrams: 'Scientific Diagrams & Visual Atlas',
    diagramDetail: 'Scientific Diagram High-Resolution Viewer',
    sequenceLab: 'Sequence Lab & NCBI BLAST Homology Suite',
    graphStudio: 'Graph Studio Scientific Plotter & Regression Suite',
    bioExcel: 'BioExcel Laboratory Spreadsheet & Formulations',
    askAi: 'Ask BioBuddy AI Tutor',
    researchFinder: 'Universal Research Finder',
    questionBank: 'Curriculum Question Bank & Practice',
    quiz: 'Interactive Quiz & Viva Mode',
    arcade: 'Scientific Puzzle Arcade',
    career: 'Biotechnology Career & Opportunities Hub',
    bioinformatics: 'Bioinformatics & Molecular Hub',
    alphafold: 'AlphaFold Studio – Protein Structure Analysis',
    leaderboard: 'Live Scholar Leaderboard',
    profile: 'Student Profile & Cloud Progress',
    multiomics: 'Multiomics & Systems Biology Studio',
    eln: 'Electronic Lab Notebook (ELN)',
    examPrep: 'GATE XL & CSIR-UGC NET Life Sciences Preparation Center',
    admin: 'Administrator Control Portal'
  };

  function getAppAuthHeaders(extraHeaders = {}) {
    const headers = { ...extraHeaders };
    const token = (window.BioBuddyAuth && typeof window.BioBuddyAuth.getToken === 'function')
      ? window.BioBuddyAuth.getToken()
      : ((window.BioBuddyAuth && window.BioBuddyAuth.session && window.BioBuddyAuth.session.access_token) || '');
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return headers;
  }

  let pendingProtectedNavigation = null;

  // Navigation History State
  let currentViewName = 'dashboard';
  let previousViewName = 'dashboard';
  let currentPayload = null;
  const viewHistory = [];

  // Equipment Filter State
  let activeEquipmentCategory = 'All';
  let activeEquipmentSearch = '';
  let activeEquipment = null;

  // Question Bank State
  let activeQbankCategory = 'All';
  let activeQbankSearch = '';

  // Active Quiz Session State
  let quizSession = {
    subjectId: null,
    subjectName: '',
    questions: [],
    currentIndex: 0,
    score: 0,
    answered: false,
    missedQuestions: [], // [{ questionObj, selectedOptionIdx, correctOptionIdx }]
    isRetryMode: false
  };

  // ----------------------------------------------------------------------------
  // 3. UTILITY HELPERS & TOAST NOTIFICATIONS
  // ----------------------------------------------------------------------------
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, icon = 'info', duration = 3000, type = null) {
    if (!toastContainer) return;

    // Dismiss existing toasts of the same type if specified (e.g. rapid theme switching)
    if (type) {
      const existing = toastContainer.querySelectorAll(`.toast[data-toast-type="${type}"]`);
      existing.forEach((t) => t.remove());
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    if (type) {
      toast.setAttribute('data-toast-type', type);
    }

    // Determine current theme and bind directly to toast for failsafe CSS specificity
    const currentTheme = document.documentElement.getAttribute('data-theme')
      || document.body.getAttribute('data-theme')
      || ((document.body.classList.contains('night-theme') || document.body.classList.contains('dark-theme')) ? 'night'
        : (document.body.classList.contains('study-theme') ? 'study' : 'light'));
    toast.setAttribute('data-theme', currentTheme);

    // If icon or type represents a status state, set data-toast-status for accessible styling
    const statusMap = {
      'check': 'success',
      'check-circle': 'success',
      'checkcircle2': 'success',
      'success': 'success',
      'alert': 'warning',
      'alert-triangle': 'warning',
      'alerttriangle': 'warning',
      'warning': 'warning',
      'error': 'error',
      'alert-circle': 'error',
      'alertcircle': 'error',
      'info': 'info'
    };
    const resolvedStatus = statusMap[String(icon).toLowerCase()] || (type && statusMap[String(type).toLowerCase()]);
    if (resolvedStatus) {
      toast.setAttribute('data-toast-status', resolvedStatus);
    }

    const iconMarkup = (window.BioBuddyIcons && typeof window.BioBuddyIcons.get === 'function')
      ? window.BioBuddyIcons.get(icon, { size: 18, className: 'toast-svg-icon' })
      : icon;

    const closeIconMarkup = (window.BioBuddyIcons && typeof window.BioBuddyIcons.get === 'function')
      ? window.BioBuddyIcons.get('x', { size: 14, className: 'toast-close-icon' })
      : '&times;';

    toast.innerHTML = `
      <span class="toast-icon" aria-hidden="true">${iconMarkup}</span>
      <span class="toast-text">${message}</span>
      <button type="button" class="toast-close-btn" aria-label="Close notification">${closeIconMarkup}</button>
    `;

    let removeTimeout = null;
    let isRemoved = false;
    const dismiss = () => {
      if (isRemoved) return;
      isRemoved = true;
      if (removeTimeout) clearTimeout(removeTimeout);
      toast.classList.remove('show');
      setTimeout(() => {
        if (toast.parentNode) toast.remove();
      }, 250);
    };

    const closeBtn = toast.querySelector('.toast-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dismiss();
      });
    }

    toastContainer.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    removeTimeout = setTimeout(dismiss, duration);
  }

  // ----------------------------------------------------------------------------
  // 4. THEME SWITCHING & PERSISTENCE (Light, Study, Night)
  // ----------------------------------------------------------------------------
  function initTheme() {
    const savedTheme = localStorage.getItem('biobuddy_theme') || localStorage.getItem('biobuddy_academic_theme') || 'light';
    applyTheme(savedTheme);

    if (themeSelector) {
      themeSelector.querySelectorAll('.theme-pill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const selected = btn.getAttribute('data-set-theme');
          applyTheme(selected);
          const themeLabel = selected === 'study' ? 'Study Mode (Warm Sepia)' : selected === 'night' ? 'Night Mode (Dark Navy)' : 'Light Biotech Mode';
          const themeIcon = selected === 'study' ? 'book-open' : selected === 'night' ? 'moon' : 'sun';
          showToast(`Theme changed to ${themeLabel}.`, themeIcon, 2500, 'theme');
        });
      });
    }
  }

  function applyTheme(theme) {
    let normalized = String(theme || '').toLowerCase().trim();
    if (normalized === 'dark') normalized = 'night';
    const valid = ['light', 'study', 'night'].includes(normalized) ? normalized : 'light';
    
    if (window.BioBuddyTheme && typeof window.BioBuddyTheme.setTheme === 'function') {
      window.BioBuddyTheme.setTheme(valid);
    } else {
      document.documentElement.setAttribute('data-theme', valid);
      document.body.setAttribute('data-theme', valid);
      document.body.className = valid + '-theme';
      localStorage.setItem('biobuddy_theme', valid);
      localStorage.setItem('biobuddy_academic_theme', valid);
    }

    // Reactively update toast container and all currently visible toast notifications
    if (toastContainer) {
      toastContainer.setAttribute('data-theme', valid);
      toastContainer.querySelectorAll('.toast').forEach((t) => {
        t.setAttribute('data-theme', valid);
      });
    }

    if (gamification && gamification.profile) {
      gamification.profile.theme = valid;
    }

    if (themeSelector) {
      themeSelector.querySelectorAll('.theme-pill-btn').forEach((btn) => {
        if (btn.getAttribute('data-set-theme') === valid) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
    }
  }

  // ----------------------------------------------------------------------------
  // 5. NAVIGATION & VIEW SWITCHING
  // ----------------------------------------------------------------------------
  function getParentView(viewName) {
    switch (viewName) {
      case 'equipmentDetail': return { viewName: 'equipment', payload: null };
      case 'diagramDetail': return { viewName: 'diagrams', payload: null };
      case 'quiz': return { viewName: 'questionBank', payload: null };
      case 'arcade': return { viewName: 'dashboard', payload: null };
      case 'multiomics': return { viewName: 'dashboard', payload: null };
      case 'eln': return { viewName: 'dashboard', payload: null };
      default: return { viewName: 'dashboard', payload: null };
    }
  }

  function goBack() {
    // If inside arcade game arena, return to arcade lobby first
    if (currentViewName === 'arcade') {
      const arena = document.getElementById('arcadeGameArena');
      if (arena && arena.style.display !== 'none' && window.BioBuddyArcade && typeof window.BioBuddyArcade.showLobby === 'function') {
        window.BioBuddyArcade.showLobby();
        return;
      }
    }

    // Context-aware stack return: pop until we find a different view
    while (viewHistory.length > 0) {
      const prev = viewHistory.pop();
      if (prev.viewName !== currentViewName || (prev.payload && prev.payload !== currentPayload)) {
        switchView(prev.viewName, prev.payload, true);
        return;
      }
    }

    // Natural hierarchical fallback
    const parent = getParentView(currentViewName);
    switchView(parent.viewName, parent.payload, true);
  }

  // Canonical 1-click Back to Dashboard action across entire application
  function navigateToDashboard() {
    closeMobileSidebar();
    // Dismiss any active modals / overlays
    const openModals = document.querySelectorAll(
      '.modal-overlay.active, .modal.show, #aiConfigModal, #careerRoleModal, #careerApplyModal, #quizInterruptionShield, #imageZoomModal'
    );
    openModals.forEach((m) => {
      m.style.display = 'none';
      if (m.classList) {
        m.classList.remove('active', 'show');
      }
    });

    // Reset viewHistory to prevent back loops
    viewHistory.length = 0;

    switchView('dashboard');
  }
  window.navigateToDashboard = navigateToDashboard;

  async function switchView(viewName, payload = null, isBackAction = false) {
    // Normalize view aliases
    if (viewName === 'diagram-library' || viewName === 'scientific-diagrams' || viewName === 'diagramLibrary') {
      viewName = 'diagrams';
    } else if (viewName === 'diagram-detail') {
      viewName = 'diagramDetail';
    } else if (viewName === 'equipment-detail') {
      viewName = 'equipmentDetail';
    } else if (viewName === 'question-bank' || viewName === 'questions' || viewName === 'questionbank' || viewName === 'qbank') {
      viewName = 'questionBank';
    } else if (viewName === 'research-finder' || viewName === 'researchfinder' || viewName === 'research') {
      viewName = 'researchFinder';
    } else if (viewName === 'ask-ai' || viewName === 'askai' || viewName === 'ai') {
      viewName = 'askAi';
    } else if (viewName === 'puzzle-arcade' || viewName === 'puzzleArcade' || viewName === 'games' || viewName === 'arcade-games') {
      viewName = 'arcade';
    } else if (viewName === 'career-opportunities' || viewName === 'careerOpportunities' || viewName === 'careerHub' || viewName === 'career-hub' || viewName === 'careerhub') {
      viewName = 'career';
    } else if (viewName === 'ranks') {
      viewName = 'leaderboard';
    } else if (viewName === 'multiomics-studio' || viewName === 'systems-biology' || viewName === 'omics') {
      viewName = 'multiomics';
    } else if (viewName === 'lab-notebook' || viewName === 'notebook' || viewName === 'electronic-lab-notebook') {
      viewName = 'eln';
    } else if (viewName === 'exam-prep' || viewName === 'examprep' || viewName === 'exam-preparation' || viewName === 'gate-xl' || viewName === 'csir-net') {
      viewName = 'examPrep';
    } else if (
      viewName === 'bioinformatics' ||
      viewName === 'bioinformatics-hub' ||
      viewName === 'bioinformaticsHub' ||
      viewName === 'phylogeny' ||
      viewName === 'phylogenetic-tree' ||
      viewName === 'tree-viewer'
    ) {
      viewName = 'bioinformatics';
    } else if (viewName === 'alphafold' || viewName === 'alphafold-studio' || viewName === 'alphafoldStudio') {
      viewName = 'alphafold';
    } else if (viewName === 'study-material' || viewName === 'studyMaterial' || viewName === 'study-notes' || viewName === 'msc-notes') {
      viewName = 'studyMaterial';
    } else if (viewName === 'admin-dashboard' || viewName === 'adminDashboard' || viewName === 'analytics') {
      viewName = 'admin';
    }

    if (!views[viewName]) {
      console.warn(`View "${viewName}" not found. Defaulting to dashboard.`);
      viewName = 'dashboard';
    }

    // Dismiss loading overlay if present
    const authGateOverlay = document.getElementById('authGateLoadingOverlay');
    if (authGateOverlay) {
      authGateOverlay.classList.add('hidden');
      setTimeout(() => { authGateOverlay.style.display = 'none'; }, 260);
    }

    // --------------------------------------------------------------------------
    // GLOBAL SCHOLAR GOOGLE AUTHENTICATION GATE (All Features Require Account)
    // --------------------------------------------------------------------------
    if (PROTECTED_VIEWS.has(viewName) || viewName !== 'login') {
      if (window.BioBuddyAuth && typeof window.BioBuddyAuth.ensureInitialized === 'function' && !window.BioBuddyAuth.isInitialized) {
        try {
          await window.BioBuddyAuth.ensureInitialized();
        } catch (_) {}
      }
    }

    const isAuth = Boolean(window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated());
    if ((PROTECTED_VIEWS.has(viewName) || viewName !== 'login') && !isAuth) {
      promptProtectedFeatureVerification(viewName, payload);
      return;
    }

    if (!isBackAction && currentViewName && (currentViewName !== viewName || (payload && payload !== currentPayload))) {
      viewHistory.push({ viewName: currentViewName, payload: currentPayload });
    }

    // Automatic privacy-conscious feature engagement tracking
    const _trackMap = {
      askAi: 'ask_ai',
      examPrep: 'exam_prep',
      questionBank: 'question_bank',
      quiz: 'question_bank',
      equipment: 'equipment_library',
      equipmentDetail: 'equipment_library',
      diagrams: 'scientific_diagrams',
      diagramDetail: 'scientific_diagrams',
      researchFinder: 'research_finder',
      sequenceLab: 'sequence_lab',
      graphStudio: 'graph_studio',
      bioExcel: 'bio_excel',
      career: 'career_hub',
      arcade: 'puzzle_arcade',
      eln: 'eln'
    };
    if (_trackMap[viewName] && window.BioBuddyAdmin && typeof window.BioBuddyAdmin.constructor.trackFeature === 'function') {
      window.BioBuddyAdmin.constructor.trackFeature(_trackMap[viewName], 'view');
    }

    previousViewName = currentViewName;
    currentViewName = viewName;
    currentPayload = payload;

    // Synchronize browser URL hash if navigating forward
    if (!isBackAction && window.history && typeof window.history.pushState === 'function') {
      try {
        if (viewName === 'dashboard') {
          const isOAuthHash = window.location.hash && (window.location.hash.includes('access_token=') || window.location.hash.includes('error='));
          if (window.location.hash && window.location.hash !== '#dashboard' && !isOAuthHash) {
            window.history.replaceState(null, '', '#dashboard');
          }
        } else if (viewName === 'askAi') {
          if (window.location.hash !== '#ask-ai' && window.location.hash !== '#askai') {
            window.history.pushState(null, '', '#ask-ai');
          }
        } else if (viewName === 'arcade') {
          const targetHash = payload ? `#arcade/${payload}` : '#arcade';
          if (window.location.hash !== targetHash) {
            window.history.pushState(null, '', targetHash);
          }
        } else if (viewName === 'sequenceLab') {
          if (window.location.hash !== '#sequence-lab') {
            window.history.pushState(null, '', '#sequence-lab');
          }
        } else if (viewName === 'graphStudio') {
          if (window.location.hash !== '#graph-studio') {
            window.history.pushState(null, '', '#graph-studio');
          }
        } else if (viewName === 'bioExcel') {
          if (window.location.hash !== '#bio-excel') {
            window.history.pushState(null, '', '#bio-excel');
          }
        } else if (viewName === 'researchFinder') {
          if (window.location.hash !== '#research-finder') {
            window.history.pushState(null, '', '#research-finder');
          }
        } else if (viewName === 'questionBank') {
          if (window.location.hash !== '#question-bank') {
            window.history.pushState(null, '', '#question-bank');
          }
        } else if (viewName === 'leaderboard') {
          if (window.location.hash !== '#leaderboard') {
            window.history.pushState(null, '', '#leaderboard');
          }
        } else if (viewName === 'profile') {
          if (window.location.hash !== '#profile') {
            window.history.pushState(null, '', '#profile');
          }
        } else if (viewName === 'diagrams') {
          if (window.location.hash !== '#diagrams' && window.location.hash !== '#diagram-library') {
            window.history.pushState(null, '', '#diagrams');
          }
        } else if (viewName === 'diagramDetail' && payload && payload.id) {
          const targetHash = `#diagrams/${payload.id}`;
          if (window.location.hash !== targetHash) {
            window.history.pushState(null, '', targetHash);
          }
        } else if (viewName === 'career' || viewName === 'career-opportunities') {
          const targetHash = payload ? `#career/${payload}` : '#career';
          if (window.location.hash !== targetHash) {
            window.history.pushState(null, '', targetHash);
          }
        } else if (viewName === 'equipment') {
          if (window.location.hash !== '#equipment') {
            window.history.pushState(null, '', '#equipment');
          }
        } else if (viewName === 'equipmentDetail' && payload && payload.id) {
          const targetHash = `#equipment/${payload.id}`;
          if (window.location.hash !== targetHash) {
            window.history.pushState(null, '', targetHash);
          }
        } else if (viewName === 'multiomics' || viewName === 'multiomics-studio') {
          if (window.location.hash !== '#multiomics') {
            window.history.pushState(null, '', '#multiomics');
          }
        } else if (viewName === 'eln' || viewName === 'lab-notebook') {
          if (window.location.hash !== '#eln') {
            window.history.pushState(null, '', '#eln');
          }
        } else if (viewName === 'examPrep') {
          const targetHash = payload ? `#exam-prep/${payload}` : '#exam-prep';
          if (window.location.hash !== targetHash) {
            window.history.pushState(null, '', targetHash);
          }
        } else if (viewName === 'bioinformatics') {
          const targetHash = payload ? `#bioinformatics/${payload}` : '#bioinformatics';
          if (window.location.hash !== targetHash) {
            window.history.pushState(null, '', targetHash);
          }
        } else if (viewName === 'studyMaterial') {
          let targetHash = '#study-material';
          if (payload) {
            if (typeof payload === 'string') {
              targetHash = `#study-material/${payload}`;
            } else if (payload.subjectId && payload.chapterId) {
              targetHash = `#study-material/${payload.subjectId}/${payload.chapterId}`;
            } else if (payload.subjectId) {
              targetHash = `#study-material/${payload.subjectId}`;
            }
          }
          if (window.location.hash !== targetHash) {
            window.history.pushState(null, '', targetHash);
          }
        } else if (viewName === 'login') {
          if (window.location.hash !== '#login') {
            window.history.replaceState(null, '', '#login');
          }
        }
      } catch (e) {}
    } else if (isBackAction && viewName === 'dashboard' && window.location.hash && window.location.hash !== '#dashboard') {
      try {
        window.history.replaceState(null, '', '#dashboard');
      } catch (e) {}
    }

    // Toggle universal topbar back button
    if (universalTopBackBtn) {
      universalTopBackBtn.style.display = (viewName === 'dashboard' || viewName === 'login') ? 'none' : 'inline-flex';
    }

    // Hide all view containers
    Object.values(views).forEach((v) => {
      if (v) v.style.display = 'none';
    });

    // Toggle dedicated full-screen AI tutor state
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.toggle('ai-tutor-active', viewName === 'askAi');
    }

    // Update Sidebar active link highlight
    navLinks.forEach((link) => {
      const navTarget = link.getAttribute('data-nav');
      if (
        (viewName === 'dashboard' && navTarget === 'dashboard') ||
        ((viewName === 'studyMaterial') && (navTarget === 'study-material' || navTarget === 'studyMaterial')) ||
        ((viewName === 'equipment' || viewName === 'equipmentDetail') && (navTarget === 'equipment' || navTarget === 'lab-equipment')) ||
        ((viewName === 'diagrams' || viewName === 'diagramDetail') && (navTarget === 'diagrams' || navTarget === 'diagram-library' || navTarget === 'scientific-diagrams')) ||
        ((viewName === 'questionBank' || viewName === 'quiz') && navTarget === 'question-bank') ||
        ((viewName === 'examPrep') && (navTarget === 'exam-prep' || navTarget === 'exam-preparation' || navTarget === 'gate-xl' || navTarget === 'csir-net')) ||
        (viewName === 'researchFinder' && navTarget === 'research-finder') ||
        ((viewName === 'arcade' || viewName === 'puzzle-arcade') && (navTarget === 'arcade' || navTarget === 'puzzle-arcade')) ||
        ((viewName === 'career' || viewName === 'career-opportunities') && (navTarget === 'career' || navTarget === 'career-opportunities')) ||
        ((viewName === 'bioinformatics') && (navTarget === 'bioinformatics' || navTarget === 'bioinformatics-hub')) ||
        ((viewName === 'sequenceLab') && (navTarget === 'sequence-lab' || navTarget === 'sequences' || navTarget === 'fasta' || navTarget === 'blast')) ||
        ((viewName === 'graphStudio') && (navTarget === 'graph-studio' || navTarget === 'graphs' || navTarget === 'charts')) ||
        ((viewName === 'bioExcel') && (navTarget === 'bio-excel' || navTarget === 'excel' || navTarget === 'spreadsheet')) ||
        (viewName === 'askAi' && navTarget === 'ask-ai') ||
        (viewName === 'leaderboard' && navTarget === 'leaderboard') ||
        (viewName === 'profile' && navTarget === 'profile')
      ) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update Mobile Bottom Nav active highlights
    const bottomNavItems = document.querySelectorAll('.mobile-bottom-item');
    bottomNavItems.forEach((btn) => {
      const bTarget = btn.getAttribute('data-nav');
      if (
        (viewName === 'dashboard' && bTarget === 'dashboard') ||
        ((viewName === 'equipment' || viewName === 'equipmentDetail') && bTarget === 'equipment') ||
        ((viewName === 'diagrams' || viewName === 'diagramDetail') && bTarget === 'diagrams') ||
        ((viewName === 'questionBank' || viewName === 'quiz') && bTarget === 'question-bank') ||
        (viewName === 'askAi' && bTarget === 'ask-ai')
      ) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Close mobile drawer on navigation
    closeMobileSidebar();

    if (viewName === 'contact' || viewName === 'contact-us') {
      window.location.assign('/contact');
      return;
    }
    if (viewName === 'about' || viewName === 'about-us') {
      window.location.assign('/about');
      return;
    }
    if (viewName === 'library' || viewName === 'learning-library') {
      window.location.assign('/library');
      return;
    }
    if (viewName === 'resources' || viewName === 'learning-resources') {
      window.location.assign('/resources');
      return;
    }

    // Render targeted view
    switch (viewName) {
      case 'login':
      case 'signin':
      case 'sign-in':
      case 'auth':
        if (views.login) views.login.style.display = 'flex';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Scholar Sign In';
        updateAuthScreenState();
        break;

      case 'dashboard':
        if (views.dashboard) views.dashboard.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Dashboard';
        refreshDashboardWidgets();
        break;

      case 'studyMaterial':
      case 'study-material':
        if (views.studyMaterial) views.studyMaterial.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'MSc Study Material';
        if (window.BioBuddyStudyMaterial) {
          if (payload) {
            if (typeof payload === 'string') {
              const parts = payload.split('/').filter(Boolean);
              if (parts.length >= 2) {
                window.BioBuddyStudyMaterial.openChapter(parts[0], parts[1]);
              } else if (parts.length === 1) {
                window.BioBuddyStudyMaterial.openSubject(parts[0]);
              } else {
                window.BioBuddyStudyMaterial.renderHub();
              }
            } else if (payload.subjectId && payload.chapterId) {
              window.BioBuddyStudyMaterial.openChapter(payload.subjectId, payload.chapterId);
            } else if (payload.subjectId) {
              window.BioBuddyStudyMaterial.openSubject(payload.subjectId);
            } else {
              window.BioBuddyStudyMaterial.renderHub();
            }
          } else {
            window.BioBuddyStudyMaterial.renderHub();
          }
        }
        break;

      case 'equipment':
        if (views.equipment) views.equipment.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Laboratory Equipment';
        renderEquipmentCategoryTabs();
        renderEquipmentGrid();
        break;

      case 'equipmentDetail':
        if (views.equipmentDetail) views.equipmentDetail.style.display = 'block';
        if (payload) renderEquipmentDetail(payload);
        break;

      case 'diagrams':
      case 'diagram-library':
      case 'scientific-diagrams':
      case 'diagramLibrary':
        if (views.diagrams) views.diagrams.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Scientific Diagram Library';
        renderDiagramCategoryTabs();
        renderDiagramsGrid();
        break;

      case 'diagramDetail':
        if (views.diagramDetail) views.diagramDetail.style.display = 'block';
        if (payload) renderDiagramDetail(payload);
        break;

      case 'questionBank':
        if (views.questionBank) views.questionBank.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Question Bank';
        renderQuestionBank();
        break;

      case 'quiz':
        if (views.quiz) views.quiz.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = `Quiz / ${quizSession.subjectName}`;
        break;

      case 'researchFinder':
        if (views.researchFinder) views.researchFinder.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Research Finder';
        break;

      case 'arcade':
      case 'puzzle-arcade':
      case 'puzzleArcade':
        if (views.arcade) views.arcade.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Puzzle Arcade';
        if (window.BioBuddyArcade) {
          if (window.BioBuddyArcade.manager && typeof window.BioBuddyArcade.manager.syncCloudProgress === 'function') {
            window.BioBuddyArcade.manager.syncCloudProgress().catch(() => {});
          }
          window.BioBuddyArcade.initOrResume(payload);
        }
        break;

      case 'career':
      case 'career-opportunities':
      case 'careerOpportunities':
      case 'careerHub':
        if (views.career) views.career.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Career & Opportunities';
        if (window.BioBuddyCareerEngine) {
          if (!window.BioBuddyCareerEngine._initialized) {
            window.BioBuddyCareerEngine.init();
            window.BioBuddyCareerEngine._initialized = true;
          }
          if (payload) {
            window.BioBuddyCareerEngine.switchModule(payload);
          }
        }
        break;

      case 'bioinformatics':
      case 'bioinformaticsHub':
      case 'bioinformatics-hub':
      case 'phylogeny':
      case 'phylogenetic-tree':
      case 'tree-viewer':
        if (views.bioinformatics) views.bioinformatics.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Bioinformatics Hub';
        if (window.BioBuddyPhylogeny) {
          window.BioBuddyPhylogeny.initOrResume();
        }
        break;

      case 'alphafold':
      case 'alphafold-studio':
      case 'alphafoldStudio':
        if (views.alphafold) views.alphafold.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'AlphaFold Studio';
        if (window.BioBuddyAlphaFold) {
          window.BioBuddyAlphaFold.init();
          if (typeof payload === 'string' && payload.trim()) {
            window.BioBuddyAlphaFold.receiveFromSequenceLab(payload);
          }
        }
        break;

      case 'sequenceLab':
      case 'sequences':
      case 'fasta':
      case 'blast':
      case 'sequence-lab':
        if (views.sequenceLab) views.sequenceLab.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Sequence Lab';
        initSequenceLab();
        if (payload === 'blast' || viewName === 'blast') {
          const card = document.getElementById('seqBlastCard');
          if (card) {
            card.style.display = 'block';
            setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
          }
        }
        break;

      case 'graphStudio':
      case 'graphs':
      case 'graph-studio':
      case 'plot':
        if (views.graphStudio) views.graphStudio.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Graph Studio';
        initGraphStudio();
        break;

      case 'bioExcel':
      case 'excel':
      case 'bio-excel':
      case 'spreadsheet':
        if (views.bioExcel) views.bioExcel.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'BioExcel';
        initBioExcel();
        break;

      case 'askAi':
        if (views.askAi) views.askAi.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Ask BioBuddy AI';
        updateAiStatus();
        if (aiAssistant && typeof aiAssistant.checkAllowance === 'function') {
          aiAssistant.checkAllowance().then(updateAiAllowanceUI).catch(() => {});
        }
        if (window.BioBuddyAiHistory && aiChatThread) {
          const activeId = window.BioBuddyAiHistory.getActiveConversationId();
          if (activeId && (!aiAssistant || !aiAssistant.history || aiAssistant.history.length === 0)) {
            loadAndResumeConversation(activeId).catch(() => {});
          }
        }
        break;

      case 'leaderboard':
        if (views.leaderboard) views.leaderboard.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Leaderboard';
        renderLeaderboard();
        break;

      case 'profile':
        if (views.profile) views.profile.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Student Profile';
        renderProfile();
        break;

      case 'multiomics':
      case 'multiomics-studio':
      case 'systems-biology':
        if (views.multiomics) views.multiomics.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Multiomics Studio';
        initMultiomicsUI();
        break;

      case 'eln':
      case 'lab-notebook':
      case 'notebook':
        if (views.eln) views.eln.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Lab Notebook (ELN)';
        initElnUI();
        break;

      case 'examPrep':
      case 'exam-prep':
      case 'gate-xl':
      case 'csir-net':
        if (views.examPrep) views.examPrep.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Exam Preparation (GATE XL & CSIR NET)';
        if (window.BioBuddyExamPrepInstance) {
          window.BioBuddyExamPrepInstance.mount(views.examPrep, payload);
        }
        break;

      case 'admin':
      case 'admin-dashboard':
      case 'analytics':
        if (views.admin) views.admin.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Scholar Administration';
        if (window.BioBuddyAdmin && typeof window.BioBuddyAdmin.loadAndRender === 'function') {
          try {
            window.BioBuddyAdmin.loadAndRender();
          } catch (adminErr) {
            console.error('[BioBuddy Navigation] Admin render error:', adminErr);
          }
        }
        break;

      default:
        console.warn(`[BioBuddy Navigation] Unrecognized view "${viewName}". Defaulting to dashboard.`);
        if (views.dashboard) views.dashboard.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Dashboard';
        try { refreshDashboardWidgets(); } catch (_) {}
        break;
    }

    // Safety Fallback Boundary: Ensure at least one view container is visibly displayed
    const hasVisibleView = Object.values(views).some(v => v && v.style.display !== 'none');
    if (!hasVisibleView && views.dashboard) {
      console.warn(`[BioBuddy Navigation] No view was visible after navigating to "${viewName}". Activating dashboard fallback.`);
      views.dashboard.style.display = 'block';
      if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Dashboard';
      try { refreshDashboardWidgets(); } catch (_) {}
    }

    // Scroll main canvas back to top
    const canvas = document.getElementById('contentCanvas');
    if (canvas) canvas.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Close mobile drawer on navigation
    closeMobileSidebar();

    // Re-hydrate Lucide icons for active view
    if (window.BioBuddyIcons && typeof window.BioBuddyIcons.render === 'function') {
      window.BioBuddyIcons.render();
    }
  }

  // ----------------------------------------------------------------------------
  // 6. DASHBOARD WIDGETS & DAILY CHALLENGE
  // ----------------------------------------------------------------------------
  // 6. DASHBOARD WIDGETS & DAILY CHALLENGE
  // ----------------------------------------------------------------------------
  function getSafeStudent() {
    if (!gamification) {
      return { lifetimePoints: 0, weeklyPoints: 0, streakDays: 1, avatar: '👩‍🔬', rank: '--', accuracy: 0 };
    }
    if (typeof gamification.getStudent === 'function') {
      try { return gamification.getStudent(); } catch (e) {}
    }
    if (gamification.profile) {
      const acc = typeof gamification.getAccuracy === 'function' ? gamification.getAccuracy() : 0;
      return Object.assign({ rank: '--', accuracy: acc }, gamification.profile);
    }
    return { lifetimePoints: 0, weeklyPoints: 0, streakDays: 1, avatar: '👩‍🔬', rank: '--', accuracy: 0 };
  }

  function refreshTopbarProfile() {
    const student = getSafeStudent();
    if (topbarPoints) topbarPoints.textContent = `${student.lifetimePoints || 0} pts`;
    if (topbarStreak) {
      const flameSvg = (window.BioBuddyIcons && typeof window.BioBuddyIcons.get === 'function')
        ? window.BioBuddyIcons.get('flame', { size: 14, className: 'streak-icon' })
        : '';
      topbarStreak.innerHTML = `${flameSvg} ${student.streakDays || 1}d`;
    }
    if (topbarAvatar) {
      if (student.avatar && (student.avatar.startsWith('data:image/') || student.avatar.startsWith('http') || student.avatar.startsWith('/assets/') || student.avatar.startsWith('assets/'))) {
        topbarAvatar.innerHTML = `<img src="${student.avatar}" alt="Avatar" style="width:100%; height:100%; border-radius:50%; object-fit:cover;" onerror="this.onerror=null; this.parentElement.textContent='👩‍🔬';" />`;
      } else if (window.BioBuddyIcons && typeof window.BioBuddyIcons.get === 'function') {
        topbarAvatar.innerHTML = window.BioBuddyIcons.get(student.avatar || 'user', { size: 16 });
      } else {
        topbarAvatar.textContent = student.avatar || '👤';
      }
    }
  }

  function refreshDashboardWidgets() {
    refreshTopbarProfile();

    const student = getSafeStudent();
    const rankEl = document.getElementById('dbStudentRank');
    const ptsEl = document.getElementById('dbStudentPoints');
    const weeklyEl = document.getElementById('dbStudentWeekly');
    const accEl = document.getElementById('dbStudentAccuracy');
    const streakEl = document.getElementById('dbStudentStreak');

    if (rankEl) rankEl.textContent = (student.rank && student.rank !== '--') ? `#${student.rank}` : '#--';
    if (ptsEl) ptsEl.textContent = student.lifetimePoints || 0;
    if (weeklyEl) weeklyEl.textContent = student.weeklyPoints || 0;
    if (accEl) accEl.textContent = `${student.accuracy !== undefined ? student.accuracy : 0}%`;
    if (streakEl) streakEl.textContent = `${student.streakDays || 1} Day${(student.streakDays || 1) === 1 ? '' : 's'}`;

    // Render Daily Scientific Challenge immediately
    renderDailyChallenge();

    // Render Mini Podium & Recent Activity Feed
    renderDashboardPodium();
    renderDashboardActivity();
  }

  function renderDailyChallenge() {
    const container = document.getElementById('dailyChallengeContainer');
    if (!container) return;

    let challenge = null;
    if (gamification && typeof gamification.getDailyChallenge === 'function') {
      challenge = gamification.getDailyChallenge();
    }

    if (!challenge) {
      challenge = {
        topic: 'Molecular Biology & Genetics',
        question: "Why does standard Thermus aquaticus (Taq) DNA polymerase leave a single 3'-adenine (A) nucleotide overhang on PCR products?",
        options: [
          "It possesses intrinsic terminal transferase activity in the absence of a template strand.",
          "It cleaves 5'-thymine residues on the reverse primer.",
          "It contains a proofreading 3' to 5' exonuclease domain that prefers adenine.",
          "It requires ATP rather than dNTPs for synthesis."
        ],
        correct: 0,
        explanation: "Taq polymerase possesses a template-independent terminal transferase activity that naturally adds an extra adenosine residue to the 3' end of double-stranded PCR amplicons, enabling convenient TA cloning into linearized vectors with 3'-T overhangs.",
        points: 40
      };
    }

    const metaEl = document.getElementById('dailyChallengeMeta');
    const qText = document.getElementById('dailyChallengeQuestion');
    const qOptions = document.getElementById('dailyChallengeOptions');
    const qExplanation = document.getElementById('dailyChallengeExplanation');

    if (metaEl) metaEl.textContent = challenge.topic;
    if (qText) qText.innerHTML = window.BioBuddyScientific ? window.BioBuddyScientific.formatText(challenge.question, { escapeHtml: true }) : escapeHtml(challenge.question);

    if (qExplanation) {
      qExplanation.style.display = 'none';
      qExplanation.innerHTML = '';
    }

    if (qOptions) {
      qOptions.innerHTML = '';
      challenge.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'daily-opt-btn';
        btn.setAttribute('type', 'button');
        btn.setAttribute('data-idx', idx);
        const formattedOpt = window.BioBuddyScientific ? window.BioBuddyScientific.formatText(opt, { escapeHtml: true }) : escapeHtml(opt);
        btn.innerHTML = `<strong>${String.fromCharCode(65 + idx)}.</strong> ${formattedOpt}`;

        btn.addEventListener('click', () => {
          qOptions.querySelectorAll('.daily-opt-btn').forEach((b) => (b.disabled = true));
          const isCorrect = idx === challenge.correct;

          if (isCorrect) {
            btn.classList.add('correct');
            if (gamification && typeof gamification.awardDailyChallenge === 'function') {
              gamification.awardDailyChallenge(challenge.points || 40);
            } else if (gamification) {
              gamification.addPoints(challenge.points || 40, 'Daily Scientific Challenge');
            }
            showToast(`Daily Challenge Completed! +${challenge.points || 40} XP Awarded 🎉`, '🏆');
            refreshTopbarProfile();
          } else {
            btn.classList.add('wrong');
            const correctBtn = qOptions.querySelector(`[data-idx="${challenge.correct}"]`);
            if (correctBtn) correctBtn.classList.add('correct');
          }

          if (qExplanation) {
            qExplanation.style.display = 'block';
            qExplanation.className = `daily-explanation-alert ${isCorrect ? 'correct' : 'wrong'}`;
            const formattedExpl = window.BioBuddyScientific ? window.BioBuddyScientific.formatText(challenge.explanation, { escapeHtml: true }) : escapeHtml(challenge.explanation);
            qExplanation.innerHTML = `
              <strong><i data-lucide="${isCorrect ? 'check-circle-2' : 'x-circle'}" class="btn-icon"></i> ${isCorrect ? 'Correct Answer!' : 'Incorrect!'}</strong>
              <p style="margin-top:0.35rem; font-size:0.86rem; line-height:1.5;">${formattedExpl}</p>
            `;
          }
        });

        qOptions.appendChild(btn);
      });
    }
  }

  let _cachedPodiumData = null;
  let _cachedPodiumTime = 0;
  let _inFlightPodiumPromise = null;

  async function getMemoizedPodiumList() {
    const now = Date.now();
    if (_cachedPodiumData && (now - _cachedPodiumTime < 45000)) {
      return _cachedPodiumData;
    }
    if (_inFlightPodiumPromise) {
      return _inFlightPodiumPromise;
    }

    _inFlightPodiumPromise = (async () => {
      try {
        if (window.BioBuddyAuth && window.BioBuddyAuth.isConfigured()) {
          const res = await window.BioBuddyAuth.fetchPointsLeaderboard({ limit: 3, sort: 'weekly' });
          if (res && res.ok && Array.isArray(res.leaderboard)) {
            _cachedPodiumData = res.leaderboard;
            _cachedPodiumTime = Date.now();
            return _cachedPodiumData;
          }
        }
        const sRes = await fetch('/api/leaderboard?limit=3&sort=weekly', { headers: getAppAuthHeaders() });
        if (sRes.ok) {
          const sData = await sRes.json();
          if (sData && Array.isArray(sData.leaderboard)) {
            _cachedPodiumData = sData.leaderboard;
            _cachedPodiumTime = Date.now();
            return _cachedPodiumData;
          }
        }
      } catch (_) {}
      return _cachedPodiumData || [];
    })().finally(() => {
      _inFlightPodiumPromise = null;
    });

    return _inFlightPodiumPromise;
  }

  function renderDashboardPodium() {
    const container = document.getElementById('dashboardPodiumList');
    if (!container) return;
    
    // Helper to render genuine scholars list into podium
    const renderPodiumRows = (list) => {
      // Filter out any zero-point entries from the podium preview
      const positiveList = (list || []).filter(s => {
        const pts = (s.weeklyPoints !== undefined && s.weeklyPoints !== null)
          ? Number(s.weeklyPoints)
          : (s.lifetimePoints !== undefined ? Number(s.lifetimePoints) : Number(s.score || 0));
        return pts > 0;
      });

      if (!positiveList || positiveList.length === 0) {
        container.innerHTML = `
          <div style="text-align:center; padding:1.25rem 0.5rem; color:var(--text-muted); font-size:0.82rem;">
            <span style="display:flex; justify-content:center; margin-bottom:0.25rem;"><i data-lucide="trophy" style="width:24px; height:24px; color:var(--color-amber);"></i></span>
            No leaderboard entries yet.<br>Complete a quiz or arcade challenge to earn your podium spot!
          </div>
        `;
        if (window.BioBuddyIcons) window.BioBuddyIcons.render(container);
        return;
      }

      container.innerHTML = positiveList.slice(0, 3)
        .map((s, idx) => `
          <div class="podium-mini-row">
            <div class="podium-rank-badge rank-${s.rank || (idx + 1)}">#${s.rank || (idx + 1)}</div>
            <div class="podium-mini-avatar">${(s.avatar && (s.avatar.startsWith('data:image/') || s.avatar.startsWith('http'))) ? `<img src="${escapeHtml(s.avatar)}" alt="" style="width:16px; height:16px; border-radius:50%; object-fit:cover;" onerror="this.outerHTML='👤'" />` : ((window.BioBuddyIcons) ? window.BioBuddyIcons.get(s.avatar || 'user', { size: 16 }) : (s.avatar || '👤'))}</div>
            <div class="podium-mini-meta">
              <span class="podium-mini-name">${escapeHtml(s.displayName || s.name || s.username || 'Scholar')}</span>
              <span class="podium-mini-pts">${(s.weeklyPoints !== undefined && s.weeklyPoints !== null) ? s.weeklyPoints : (s.lifetimePoints !== undefined ? s.lifetimePoints : (s.score || 0))} pts</span>
            </div>
          </div>
        `)
        .join('');
      if (window.BioBuddyIcons) window.BioBuddyIcons.render(container);
    };

    // Shared global source of truth: fetch top scholars from cloud or server API with memoization
    getMemoizedPodiumList()
      .then(list => renderPodiumRows(list))
      .catch(() => renderPodiumRows([]));
  }

  function renderDashboardActivity() {
    const container = document.getElementById('dashboardActivityList');
    if (!container) return;
    const activities = (gamification && typeof gamification.getRecentActivity === 'function')
      ? gamification.getRecentActivity()
      : (gamification && gamification.profile && Array.isArray(gamification.profile.recentActivity))
        ? gamification.profile.recentActivity
        : [];
    if (!activities || activities.length === 0) {
      container.innerHTML = `<p style="font-size:0.82rem; color:var(--text-muted); padding:0.5rem 0;">No learning activity recorded yet. Start practicing quizzes!</p>`;
      return;
    }
    container.innerHTML = activities
      .slice(0, 4)
      .map(
        (a) => `
        <div class="activity-mini-row">
          <div class="activity-mini-icon"><i data-lucide="zap" style="width:14px; height:14px;"></i></div>
          <div class="activity-mini-meta">
            <span class="activity-mini-title">${escapeHtml(a.title)}</span>
            <span class="activity-mini-sub">${escapeHtml(a.timestamp)} &bull; ${escapeHtml(a.detail || a.score || '')}</span>
          </div>
          <span class="activity-mini-xp">+${a.pointsEarned} XP</span>
        </div>
      `
      )
      .join('');
  }

  // ----------------------------------------------------------------------------
  // 7. UNIVERSAL RESEARCH FINDER CONTROLLER
  // ----------------------------------------------------------------------------
  const researchSearchForm = document.getElementById('researchSearchForm');
  const researchInput = document.getElementById('researchInput');
  const universalSearchForm = document.getElementById('universalSearchForm');
  const universalSearchInput = document.getElementById('universalSearchInput');
  const rfResultsStatus = document.getElementById('rfResultsStatus');
  const rfResultsList = document.getElementById('rfResultsList');

  // Dashboard Quick Search Form
  if (researchSearchForm) {
    researchSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (researchInput ? researchInput.value : '').trim();
      if (!q) {
        showToast('Please enter a research topic, disease, gene, or technique to search.', 'ℹ️');
        return;
      }
      switchView('researchFinder');
      if (universalSearchInput) universalSearchInput.value = q;
      executeResearchSearch(q);
    });
  }

  // Dashboard Suggested Topic Pills
  document.querySelectorAll('.topic-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const q = pill.getAttribute('data-query');
      if (q) {
        switchView('researchFinder');
        if (universalSearchInput) universalSearchInput.value = q;
        executeResearchSearch(q);
      }
    });
  });

  // Dedicated Research Finder Form
  if (universalSearchForm) {
    universalSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (universalSearchInput ? universalSearchInput.value : '').trim();
      if (!q) {
        showToast('Please enter a research query.', 'ℹ️');
        return;
      }
      executeResearchSearch(q);
    });
  }

  // Preset Chips in Research Finder
  document.querySelectorAll('.rf-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = btn.getAttribute('data-q');
      if (q) {
        if (universalSearchInput) universalSearchInput.value = q;
        executeResearchSearch(q);
      }
    });
  });

  // Filters and Mode change listeners
  let currentResearchQuery = '';
  let currentResearchPage = 1;
  let currentResearchTotalPages = 1;

  ['rfFilterSource', 'rfSearchMode', 'rfFilterYear', 'rfFilterType', 'rfFilterOpenAccess'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('change', () => {
        const q = (universalSearchInput ? universalSearchInput.value : '').trim();
        if (q) {
          currentResearchPage = 1;
          executeResearchSearch(q, 1);
        }
      });
    }
  });

  async function executeResearchSearch(query, page = 1) {
    if (!window.BioBuddyAuth || !window.BioBuddyAuth.isAuthenticated()) {
      promptProtectedFeatureVerification('researchFinder');
      return;
    }
    if (!researchService) return;
    const q = (query || '').trim();
    if (!q) return;

    currentResearchQuery = q;
    currentResearchPage = page;

    const source = document.getElementById('rfFilterSource')?.value || 'both';
    const mode = document.getElementById('rfSearchMode')?.value || 'all';
    const year = document.getElementById('rfFilterYear')?.value || 'all';
    const type = document.getElementById('rfFilterType')?.value || 'all';
    const openAccess = document.getElementById('rfFilterOpenAccess')?.checked || false;

    // Update external links hub
    const extLinks = researchService.buildExternalLinks(q);
    const linkPubMed = document.getElementById('rfLinkPubMed');
    const linkEuropePMC = document.getElementById('rfLinkEuropePMC');
    const linkScholar = document.getElementById('rfLinkScholar');
    const linkCrossref = document.getElementById('rfLinkCrossref');

    if (linkPubMed) linkPubMed.href = extLinks.pubmed;
    if (linkEuropePMC) linkEuropePMC.href = extLinks.europepmc;
    if (linkScholar) linkScholar.href = extLinks.scholar;
    if (linkCrossref) linkCrossref.href = extLinks.crossref;

    const rfPaginationControls = document.getElementById('rfPaginationControls');
    if (rfPaginationControls) rfPaginationControls.style.display = 'none';

    if (rfResultsStatus) {
      rfResultsStatus.innerHTML = `<span style="color:var(--color-primary);">⏳ Searching peer-reviewed literature across ${source === 'both' ? 'Europe PMC & Crossref' : (source === 'crossref' ? 'Crossref' : 'Europe PMC')} for "<strong>${escapeHtml(q)}</strong>" (Page ${page})...</span>`;
    }
    if (rfResultsList) {
      rfResultsList.innerHTML = `
        <div style="text-align:center; padding:2.5rem; color:var(--text-muted);">
          <div class="ai-typing-indicator" style="justify-content:center; margin-bottom:0.75rem;">
            <span class="ai-typing-dot"></span>
            <span class="ai-typing-dot"></span>
            <span class="ai-typing-dot"></span>
          </div>
          Searching legitimate peer-reviewed scientific literature repositories...
        </div>
      `;
    }

    try {
      const result = await researchService.search(q, {
        source,
        mode,
        year,
        type,
        openAccess,
        page,
        pageSize: 10
      });

      currentResearchTotalPages = result.totalPages || 1;

      // Notify authoritative achievements backend of distinct research query
      try {
        const token = window.BioBuddyAuth?.session?.access_token || '';
        fetch('/api/achievements/event', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
          },
          body: JSON.stringify({
            eventType: 'research_searched',
            query: q
          })
        }).catch(() => {});
      } catch (_) {}

      if (rfResultsStatus) {
        if (result.papers && result.papers.length > 0) {
          const totalStr = result.totalFound > 0 ? ` (~${result.totalFound.toLocaleString()} total indexed)` : '';
          rfResultsStatus.innerHTML = `Verified scholarly articles from <strong>${escapeHtml(result.source)}</strong> for "<strong>${escapeHtml(q)}</strong>"${totalStr} — Showing Page ${result.page} of ${result.totalPages}:`;
        } else {
          rfResultsStatus.innerHTML = `No direct literature matches found for "<strong>${escapeHtml(q)}</strong>". Launch direct queries below:`;
        }
      }

      if (rfResultsList) {
        if (result.papers && result.papers.length > 0) {
          rfResultsList.innerHTML = result.papers.map((p, pIdx) => {
            const apaCitation = researchService.formatAPA(p);
            const bibtexCitation = researchService.formatBibTeX(p);
            return `
              <article class="rf-paper-card" id="paper_card_${pIdx}">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem; flex-wrap:wrap;">
                  <div style="flex:1;">
                    <div style="display:flex; align-items:center; gap:0.5rem; margin-bottom:0.4rem; flex-wrap:wrap;">
                      <span class="catalog-cat-badge">${escapeHtml(p.journal)}</span>
                      <span style="font-size:0.75rem; font-weight:700; color:var(--text-muted);">${escapeHtml(p.year)}</span>
                      <span style="font-size:0.72rem; font-weight:600; background:var(--bg-app); border:1px solid var(--border-color); color:var(--text-secondary); padding:0.15rem 0.5rem; border-radius:9999px;">Source: ${escapeHtml(p.source)}</span>
                      ${p.isOpenAccess ? '<span class="rf-badge-oa" style="font-size:0.7rem; font-weight:700; background:rgba(16,185,129,0.15); color:#059669; padding:0.15rem 0.5rem; border-radius:9999px;"><i data-lucide="check-circle-2" class="btn-icon"></i> Open Access</span>' : ''}
                      ${p.isPreprint ? '<span class="rf-badge-preprint" style="font-size:0.7rem; font-weight:700; background:rgba(245,158,11,0.15); color:#d97706; padding:0.15rem 0.5rem; border-radius:9999px;">Preprint</span>' : ''}
                      ${p.citationCount !== null ? `<span style="font-size:0.72rem; font-weight:700; color:var(--color-accent);"><i data-lucide="bar-chart-2" class="btn-icon"></i> ${p.citationCount} Citations</span>` : ''}
                    </div>
                    <h3 style="font-size:1.1rem; font-weight:800; color:var(--text-main); line-height:1.4; margin-bottom:0.4rem;">
                      ${window.BioBuddyScientific ? window.BioBuddyScientific.formatText(p.title, { escapeHtml: true }) : escapeHtml(p.title)}
                    </h3>
                    <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:0.75rem;">
                      <strong>Authors:</strong> ${escapeHtml(p.authors)}
                    </p>
                    <p style="font-size:0.88rem; color:var(--text-secondary); line-height:1.55; margin-bottom:1rem;">
                      ${window.BioBuddyScientific ? window.BioBuddyScientific.formatText(p.abstract, { escapeHtml: true }) : escapeHtml(p.abstract)}
                    </p>
                  </div>
                </div>
                <div style="display:flex; gap:0.6rem; flex-wrap:wrap; border-top:1px solid var(--border-color); padding-top:0.75rem; align-items:center;">
                  ${p.doiUrl ? `<a href="${p.doiUrl}" target="_blank" rel="noopener noreferrer" class="rf-preset-btn" style="color:var(--color-primary); font-weight:700;"><i data-lucide="link" class="btn-icon"></i> DOI: ${escapeHtml(p.doi)} &nearr;</a>` : ''}
                  ${p.pubmedUrl ? `<a href="${p.pubmedUrl}" target="_blank" rel="noopener noreferrer" class="rf-preset-btn"><i data-lucide="book-open" class="btn-icon"></i> PubMed &nearr;</a>` : ''}
                  ${p.pmcUrl ? `<a href="${p.pmcUrl}" target="_blank" rel="noopener noreferrer" class="rf-preset-btn" style="color:#059669; font-weight:700;"><i data-lucide="file-text" class="btn-icon"></i> Europe PMC Full Text &nearr;</a>` : ''}
                  ${p.publisherUrl && p.publisherUrl !== p.doiUrl ? `<a href="${p.publisherUrl}" target="_blank" rel="noopener noreferrer" class="rf-preset-btn"><i data-lucide="globe" class="btn-icon"></i> Publisher &nearr;</a>` : ''}
                  <a href="https://scholar.google.com/scholar?q=${encodeURIComponent(p.title)}" target="_blank" rel="noopener noreferrer" class="rf-preset-btn"><i data-lucide="graduation-cap" class="btn-icon"></i> Google Scholar &nearr;</a>
                  <button type="button" class="rf-preset-btn copy-apa-btn" data-apa="${escapeHtml(apaCitation)}" style="padding:0.4rem 0.8rem; font-size:0.78rem;">
                    <i data-lucide="copy" class="btn-icon"></i> Copy APA
                  </button>
                  <button type="button" class="rf-preset-btn copy-bibtex-btn" data-bibtex="${escapeHtml(bibtexCitation)}" style="padding:0.4rem 0.8rem; font-size:0.78rem;">
                    <i data-lucide="copy" class="btn-icon"></i> Copy BibTeX
                  </button>
                </div>
              </article>
            `;
          }).join('');

          // Wire citation copy buttons
          document.querySelectorAll('.copy-apa-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              const text = btn.getAttribute('data-apa');
              if (text && navigator.clipboard) {
                navigator.clipboard.writeText(text).then(() => {
                  showToast('APA citation copied to clipboard!', '📋');
                }).catch(() => {
                  showToast(text, '📋');
                });
              }
            });
          });

          document.querySelectorAll('.copy-bibtex-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              const text = btn.getAttribute('data-bibtex');
              if (text && navigator.clipboard) {
                navigator.clipboard.writeText(text).then(() => {
                  showToast('BibTeX citation copied to clipboard!', '📋');
                }).catch(() => {
                  showToast(text, '📋');
                });
              }
            });
          });

          // Render Pagination Controls
          if (rfPaginationControls && result.totalPages > 1) {
            rfPaginationControls.style.display = 'flex';
            rfPaginationControls.innerHTML = `
              <button type="button" class="rf-page-btn" id="rfPrevPageBtn" ${page <= 1 ? 'disabled' : ''}>
                &larr; Previous Page
              </button>
              <span class="rf-page-info">
                Page ${page} of ${result.totalPages}
              </span>
              <button type="button" class="rf-page-btn" id="rfNextPageBtn" ${page >= result.totalPages ? 'disabled' : ''}>
                Next Page &rarr;
              </button>
            `;

            const prevBtn = document.getElementById('rfPrevPageBtn');
            const nextBtn = document.getElementById('rfNextPageBtn');
            if (prevBtn) {
              prevBtn.addEventListener('click', () => {
                if (page > 1) executeResearchSearch(q, page - 1);
              });
            }
            if (nextBtn) {
              nextBtn.addEventListener('click', () => {
                if (page < result.totalPages) executeResearchSearch(q, page + 1);
              });
            }
          }
        } else {
          rfResultsList.innerHTML = `
            <div style="background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:2rem; text-align:center;">
              <span style="display:flex; justify-content:center; margin-bottom:0.5rem;"><i data-lucide="search" style="width:36px; height:36px; color:var(--text-muted);"></i></span>
              <h4 style="font-size:1.05rem; font-weight:700; color:var(--text-main); margin-bottom:0.35rem;">No direct matches found</h4>
              <p style="font-size:0.85rem; color:var(--text-muted); max-width:500px; margin:0 auto 1.25rem;">
                Try searching by a broader technical keyword, checking spelling, or immediately launch this query across PubMed and Google Scholar using the links above.
              </p>
              <div style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap;">
                <a href="${extLinks.pubmed}" target="_blank" rel="noopener noreferrer" class="continue-resume-btn" style="padding:0.6rem 1.2rem;">Search on PubMed &nearr;</a>
                <a href="${extLinks.scholar}" target="_blank" rel="noopener noreferrer" class="rf-preset-btn">Search Google Scholar &nearr;</a>
              </div>
            </div>
          `;
        }
      }
    } catch (err) {
      console.error('Research search error:', err);
      if (rfResultsStatus) {
        rfResultsStatus.innerHTML = `<span style="color:#ef4444;">Academic repository notice: ${escapeHtml(err.message)}. Direct scholarly links are ready below:</span>`;
      }
      if (rfResultsList) {
        rfResultsList.innerHTML = `
          <div style="background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:1.75rem; text-align:center;">
            <p style="font-size:0.88rem; color:var(--text-secondary); margin-bottom:1rem;">
              Direct external scholarly links are ready for <strong>"${escapeHtml(q)}"</strong>:
            </p>
            <div style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap;">
              <a href="${extLinks.pubmed}" target="_blank" rel="noopener noreferrer" class="continue-resume-btn" style="padding:0.6rem 1.2rem;">PubMed Search &nearr;</a>
              <a href="${extLinks.europepmc}" target="_blank" rel="noopener noreferrer" class="rf-preset-btn">Europe PMC &nearr;</a>
              <a href="${extLinks.scholar}" target="_blank" rel="noopener noreferrer" class="rf-preset-btn">Google Scholar &nearr;</a>
              <a href="${extLinks.crossref}" target="_blank" rel="noopener noreferrer" class="rf-preset-btn">Crossref &nearr;</a>
            </div>
          </div>
        `;
      }
    }
  }

  // ----------------------------------------------------------------------------
  // 8. ASK BIOBUDDY AI TUTOR CONTROLLER
  // ----------------------------------------------------------------------------
  const aiChatForm = document.getElementById('aiChatForm');
  const aiInputText = document.getElementById('aiInputText');
  const aiChatThread = document.getElementById('aiChatThread');
  const aiTypingIndicator = document.getElementById('aiTypingIndicator');
  const aiStatusPill = document.getElementById('aiStatusPill');
  const aiStatusText = document.getElementById('aiStatusText');
  const btnOpenAiConfig = document.getElementById('btnOpenAiConfig');
  const btnNewAiChat = document.getElementById('btnNewAiChat');
  const btnClearAiChat = document.getElementById('btnClearAiChat');
  const aiStopBtn = document.getElementById('aiStopBtn');
  const aiSendBtn = document.getElementById('aiSendBtn');
  const aiAttachBtn = document.getElementById('aiAttachBtn');
  const aiFileInput = document.getElementById('aiFileInput');
  const aiAttachmentPreviewBar = document.getElementById('aiAttachmentPreviewBar');
  const viewAskAi = document.getElementById('view-ask-ai');
  let pendingAiAttachments = [];
  const aiConfigModal = document.getElementById('aiConfigModal');
  const closeAiConfigBtn = document.getElementById('closeAiConfigBtn');
  const cfgModelSelect = document.getElementById('cfgModelSelect');
  const cfgSavePrefsBtn = document.getElementById('cfgSavePrefsBtn');
  const btnTestServerConnection = document.getElementById('btnTestServerConnection');
  const cfgTestResult = document.getElementById('cfgTestResult');
  const aiModalStatusBadge = document.getElementById('aiModalStatusBadge');
  const aiModalStatusDetail = document.getElementById('aiModalStatusDetail');
  const cfgRateLimitVal = document.getElementById('cfgRateLimitVal');
  const btnOpenAiHistory = document.getElementById('btnOpenAiHistory');
  const btnCloseAiHistory = document.getElementById('btnCloseAiHistory');
  const aiHistoryBackdrop = document.getElementById('aiHistoryBackdrop');
  const aiHistoryDrawer = document.getElementById('aiHistoryDrawer');
  const aiHistoryList = document.getElementById('aiHistoryList');
  const btnDrawerNewChat = document.getElementById('btnDrawerNewChat');
  const btnClearAllAiHistory = document.getElementById('btnClearAllAiHistory');
  const aiHistoryStorageStatus = document.getElementById('aiHistoryStorageStatus');

  let isAiGenerating = false;

  function updateAiStatus() {
    if (!aiAssistant) return;
    const isConfigured = aiAssistant.isConfigured();
    const isOnline = aiAssistant.isOnline();
    const isDailyExhausted = typeof aiAssistant.isDailyQuotaExhausted === 'function' && aiAssistant.isDailyQuotaExhausted();
    const status = aiAssistant.getServerStatus();

    const connStatus = status.connectivityStatus || (isConfigured ? 'connected' : (isOnline ? 'unconfigured' : 'offline'));

    // Update status pill in chat header
    if (aiStatusPill && aiStatusText) {
      if (isDailyExhausted) {
        aiStatusPill.className = 'ai-status-pill disconnected';
        aiStatusText.textContent = 'Daily AI Quota Reached (Offline Mode)';
      } else if (connStatus === 'auth_error') {
        aiStatusPill.className = 'ai-status-pill disconnected';
        aiStatusText.textContent = 'Server AI Key Invalid';
      } else if (connStatus === 'temporary_high_demand') {
        aiStatusPill.className = 'ai-status-pill disconnected';
        aiStatusText.textContent = 'AI High Demand (Temporary)';
      } else if (isConfigured && status.modelVerified !== false) {
        aiStatusPill.className = 'ai-status-pill connected';
        aiStatusText.textContent = `Live AI Active (${aiAssistant.getModel()})`;
      } else if (isConfigured && status.modelVerified === false) {
        aiStatusPill.className = 'ai-status-pill disconnected';
        aiStatusText.textContent = 'AI Model Connecting...';
      } else if (isOnline) {
        aiStatusPill.className = 'ai-status-pill disconnected';
        aiStatusText.textContent = 'Server Setup Required';
      } else {
        aiStatusPill.className = 'ai-status-pill disconnected';
        aiStatusText.textContent = 'Server Offline';
      }
    }

    // Update modal elements if present
    if (aiModalStatusBadge && aiModalStatusDetail) {
      if (isDailyExhausted) {
        aiModalStatusBadge.className = 'ai-status-badge badge-disconnected';
        aiModalStatusBadge.textContent = '⏳ Daily Quota Reached';
        aiModalStatusDetail.textContent = 'Google Gemini daily free query quota reached for today (20/20 requests). BioBuddy offline curriculum and Equipment Library remain active until quota resets at midnight UTC.';
      } else if (isConfigured) {
        aiModalStatusBadge.className = 'ai-status-badge badge-connected';
        aiModalStatusBadge.textContent = '🟢 Operational';
        aiModalStatusDetail.textContent = `Connected to Google Gemini API via server-side GEMINI_API_KEY (${aiAssistant.getModel()}).`;
      } else if (isOnline) {
        aiModalStatusBadge.className = 'ai-status-badge badge-disconnected';
        aiModalStatusBadge.textContent = '🟡 Setup Required';
        aiModalStatusDetail.textContent = 'Backend server is running on port 3000, but GEMINI_API_KEY is not configured in .env. Preset inquiries remain active.';
      } else {
        aiModalStatusBadge.className = 'ai-status-badge badge-checking';
        aiModalStatusBadge.textContent = 'Server Offline';
        aiModalStatusDetail.textContent = 'Backend server unreachable. Start with "npm start" (port 3000) to activate live AI features.';
      }
    }

    if (cfgRateLimitVal && status.rateLimit) {
      cfgRateLimitVal.textContent = `${status.rateLimit.maxPerMinute || 15} req / min`;
    }

    if (cfgModelSelect) {
      cfgModelSelect.value = aiAssistant.getModel() || 'gemini-1.5-flash';
    }
  }

  updateAiStatus();
  window.addEventListener('biobuddy:aiStatusChanged', updateAiStatus);

  const aiAllowancePill = document.getElementById('aiAllowancePill');
  const aiAllowanceText = document.getElementById('aiAllowanceText');
  const aiAllowanceLockedBanner = document.getElementById('aiAllowanceLockedBanner');
  const aiAllowanceLockedMessage = document.getElementById('aiAllowanceLockedMessage');

  function updateAiAllowanceUI(allowance) {
    if (!allowance) return;
    const remaining = typeof allowance.remaining === 'number' ? allowance.remaining : 10;
    const total = allowance.total || 10;
    const isExhausted = remaining <= 0 || allowance.allowed === false;

    if (aiAllowanceText) {
      aiAllowanceText.innerHTML = `<span class="ai-allowance-full">${remaining} of ${total} questions remaining today</span><span class="ai-allowance-compact">${remaining}/${total} remaining</span>`;
    }

    if (aiAllowancePill) {
      if (isExhausted) {
        aiAllowancePill.classList.add('exhausted');
        aiAllowancePill.style.background = 'rgba(239, 68, 68, 0.15)';
        aiAllowancePill.style.borderColor = 'rgba(239, 68, 68, 0.4)';
        aiAllowancePill.style.color = '#ef4444';
      } else if (remaining <= 3) {
        aiAllowancePill.classList.remove('exhausted');
        aiAllowancePill.style.background = 'rgba(245, 158, 11, 0.15)';
        aiAllowancePill.style.borderColor = 'rgba(245, 158, 11, 0.4)';
        aiAllowancePill.style.color = '#f59e0b';
      } else {
        aiAllowancePill.classList.remove('exhausted');
        aiAllowancePill.style.background = '';
        aiAllowancePill.style.borderColor = '';
        aiAllowancePill.style.color = '';
      }
    }

    if (aiAllowanceLockedBanner) {
      if (isExhausted) {
        aiAllowanceLockedBanner.style.display = 'flex';
        if (aiAllowanceLockedMessage) {
          aiAllowanceLockedMessage.textContent = "You've used all 10 AI questions for today. Your allowance will renew tomorrow.";
        }
      } else {
        aiAllowanceLockedBanner.style.display = 'none';
      }
    }

    if (aiInputText) {
      if (isExhausted) {
        aiInputText.disabled = true;
        aiInputText.placeholder = "You've used all 10 AI questions for today. Your allowance will renew tomorrow.";
      } else if (!isAiGenerating) {
        aiInputText.disabled = false;
        aiInputText.placeholder = "";
      }
    }

    if (aiSendBtn) {
      if (isExhausted) {
        aiSendBtn.disabled = true;
        aiSendBtn.title = "Daily question allowance reached (10/10)";
      } else if (!isAiGenerating) {
        aiSendBtn.disabled = false;
        aiSendBtn.title = "Send question";
      }
    }

    document.querySelectorAll('.ai-prompt-chip').forEach((chip) => {
      chip.style.opacity = isExhausted ? '0.5' : '1';
      chip.style.cursor = isExhausted ? 'not-allowed' : 'pointer';
    });
  }

  window.addEventListener('biobuddy:aiAllowanceChanged', (e) => updateAiAllowanceUI(e.detail));
  if (aiAssistant && typeof aiAssistant.checkAllowance === 'function') {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(() => {
        aiAssistant.checkAllowance().then(updateAiAllowanceUI).catch(() => {});
      });
    } else {
      setTimeout(() => {
        aiAssistant.checkAllowance().then(updateAiAllowanceUI).catch(() => {});
      }, 2500);
    }
  }

  if (btnOpenAiConfig && aiConfigModal) {
    btnOpenAiConfig.addEventListener('click', () => {
      aiConfigModal.classList.add('open');
      if (aiAssistant) {
        aiAssistant.checkServerStatus().then(updateAiStatus);
      }
      if (cfgTestResult) cfgTestResult.style.display = 'none';
    });
  }

  if (closeAiConfigBtn && aiConfigModal) {
    closeAiConfigBtn.addEventListener('click', () => aiConfigModal.classList.remove('open'));
  }

  if (cfgSavePrefsBtn) {
    cfgSavePrefsBtn.addEventListener('click', () => {
      if (!aiAssistant) return;
      const model = (cfgModelSelect ? cfgModelSelect.value : 'gemini-1.5-flash');
      aiAssistant.setModel(model);
      updateAiStatus();
      if (aiConfigModal) aiConfigModal.classList.remove('open');
      showToast(`Model preference updated: ${model}`, '⚙️');
    });
  }

  if (btnTestServerConnection) {
    btnTestServerConnection.addEventListener('click', async () => {
      if (!aiAssistant || !cfgTestResult) return;
      cfgTestResult.style.display = 'block';
      cfgTestResult.style.background = 'rgba(148, 163, 184, 0.15)';
      cfgTestResult.style.color = 'var(--text-main)';
      cfgTestResult.innerHTML = '⏳ Probing server AI endpoint and Google Gemini connectivity...';

      try {
        const testRes = await aiAssistant.testConnection();
        updateAiStatus();

        if (testRes.live) {
          cfgTestResult.style.background = 'rgba(16, 185, 129, 0.12)';
          cfgTestResult.style.color = '#059669';
          cfgTestResult.innerHTML = `<i data-lucide="check-circle-2" class="btn-icon text-success"></i> <strong>Live AI Operational:</strong> Server successfully communicated with Google Gemini API! Latency: ${testRes.latencyMs || '<500'}ms (${aiAssistant.getModel()}).`;
        } else if (testRes.configured) {
          cfgTestResult.style.background = 'rgba(239, 68, 68, 0.12)';
          cfgTestResult.style.color = '#dc2626';
          cfgTestResult.innerHTML = `<i data-lucide="alert-triangle" class="btn-icon text-amber"></i> <strong>Connection Issue:</strong> Server has a key set, but Gemini responded with error: ${escapeHtml(testRes.message || 'Unknown error')}`;
        } else if (aiAssistant.isOnline()) {
          cfgTestResult.style.background = 'rgba(245, 158, 11, 0.12)';
          cfgTestResult.style.color = '#d97706';
          cfgTestResult.innerHTML = `🟡 <strong>Setup Required:</strong> Backend server is online on port 3000, but <code>GEMINI_API_KEY</code> is not set in <code>.env</code>.`;
        } else {
          cfgTestResult.style.background = 'rgba(239, 68, 68, 0.12)';
          cfgTestResult.style.color = '#dc2626';
          cfgTestResult.innerHTML = `<i data-lucide="x-circle" class="btn-icon text-danger"></i> <strong>Server Offline:</strong> Could not connect to BioBuddy backend on port 3000. Start it via <code>npm start</code>.`;
        }
      } catch (err) {
        cfgTestResult.style.background = 'rgba(239, 68, 68, 0.12)';
        cfgTestResult.style.color = '#dc2626';
        cfgTestResult.innerHTML = `<i data-lucide="x-circle" class="btn-icon text-danger"></i> <strong>Test Failed:</strong> ${escapeHtml(err.message || 'Network request failed')}`;
      }
    });
  }

  function resetChatThread() {
    if (aiAssistant) aiAssistant.clearHistory();
    if (aiChatThread) {
      aiChatThread.innerHTML = `
        <div class="ai-msg assistant">
          <div class="ai-msg-avatar"><i data-lucide="bot"></i></div>
          <div class="ai-msg-bubble">
            <p><strong>Hello! I am BioBuddy AI, your academic science and research tutor.</strong></p>
            <p>You can ask me questions across biotechnology, molecular biology, biochemistry, genetics, immunology, bioprocess engineering, chemistry, physics, lab protocols, calculations, or research methods.</p>
            <p style="font-size:0.84rem; color:var(--text-muted); margin-top:0.5rem;">
              <i data-lucide="lightbulb" class="btn-icon" style="color:var(--color-primary);"></i> <em>Ask any scientific question for real-time generative tutoring, or select a suggested topic chip above!</em>
            </p>
          </div>
        </div>
      `;
      if (window.BioBuddyIcons) window.BioBuddyIcons.render(aiChatThread);
    }
  }

  function startNewAiConversation() {
    if (window.BioBuddyAiHistory) {
      window.BioBuddyAiHistory.setActiveConversationId(null);
    }
    resetChatThread();
    showToast('New scientific conversation started.', '✨');
    if (aiInputText) aiInputText.focus();
  }

  async function loadAndResumeConversation(convId) {
    if (!window.BioBuddyAiHistory || !convId) return;
    const msgs = await window.BioBuddyAiHistory.loadMessages(convId);
    window.BioBuddyAiHistory.setActiveConversationId(convId);

    if (aiAssistant) {
      aiAssistant.clearHistory();
      msgs.forEach((m) => {
        aiAssistant.history.push({
          role: m.role,
          parts: [{ text: m.content }]
        });
      });
    }

    if (aiChatThread) {
      aiChatThread.innerHTML = '';
      if (msgs.length === 0) {
        resetChatThread();
      } else {
        msgs.forEach((m) => {
          if (m.role === 'user') {
            appendAiMessage('user', m.content);
          } else {
            const formatted = aiAssistant ? aiAssistant.formatMarkdown(m.content) : escapeHtml(m.content);
            appendAiMessage('assistant', formatted, true);
          }
        });
      }
    }

    closeAiHistoryDrawer();
    showToast('Resumed conversation thread.', '💬');
    if (aiChatThread) aiChatThread.scrollTop = aiChatThread.scrollHeight;
  }

  async function openAiHistoryDrawer() {
    if (!aiHistoryDrawer) return;
    aiHistoryDrawer.style.display = 'flex';
    aiHistoryDrawer.setAttribute('aria-hidden', 'false');

    await renderAiHistoryList();

    if (aiHistoryStorageStatus && window.BioBuddyAiHistory) {
      if (typeof window.BioBuddyAiHistory.getStorageStatusDescription === 'function') {
        aiHistoryStorageStatus.textContent = window.BioBuddyAiHistory.getStorageStatusDescription();
      } else {
        const isCloud = window.BioBuddyAiHistory.isCloudSyncAvailable();
        aiHistoryStorageStatus.textContent = isCloud
          ? 'Cloud Synced with Scholar Account'
          : 'Saved Locally in Guest Mode';
      }
    }
  }

  function closeAiHistoryDrawer() {
    if (!aiHistoryDrawer) return;
    aiHistoryDrawer.style.display = 'none';
    aiHistoryDrawer.setAttribute('aria-hidden', 'true');
  }

  async function renderAiHistoryList() {
    if (!aiHistoryList || !window.BioBuddyAiHistory) return;
    const convs = await window.BioBuddyAiHistory.loadConversations();
    const activeId = window.BioBuddyAiHistory.getActiveConversationId();

    if (!convs || convs.length === 0) {
      aiHistoryList.innerHTML = `
        <div class="ai-history-empty" id="aiHistoryEmpty">
          <i data-lucide="message-square" class="ai-history-empty-icon"></i>
          <h4>No Past Conversations Yet</h4>
          <p>Ask a scientific question to start your first research dialogue with BioBuddy AI.</p>
        </div>
      `;
      if (window.BioBuddyIcons) window.BioBuddyIcons.render(aiHistoryList);
      return;
    }

    aiHistoryList.innerHTML = '';
    convs.forEach((conv) => {
      const item = document.createElement('div');
      item.className = `ai-history-item ${conv.id === activeId ? 'active' : ''}`;

      const contentWrap = document.createElement('div');
      contentWrap.className = 'ai-history-item-content';

      const titleEl = document.createElement('div');
      titleEl.className = 'ai-history-item-title';
      titleEl.textContent = conv.title || 'Conversation';

      const metaEl = document.createElement('div');
      metaEl.className = 'ai-history-item-meta';
      const timeStr = conv.updated_at ? new Date(conv.updated_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
      metaEl.innerHTML = `<i data-lucide="clock" class="btn-icon"></i> <span>${timeStr}</span>`;

      contentWrap.appendChild(titleEl);
      contentWrap.appendChild(metaEl);

      contentWrap.addEventListener('click', () => {
        loadAndResumeConversation(conv.id);
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'ai-history-item-del-btn';
      delBtn.title = 'Delete conversation';
      delBtn.setAttribute('aria-label', `Delete conversation ${conv.title}`);
      delBtn.innerHTML = '<i data-lucide="trash-2" class="btn-icon"></i>';
      delBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        if (confirm(`Delete conversation "${conv.title}"?`)) {
          await window.BioBuddyAiHistory.deleteConversation(conv.id);
          if (activeId === conv.id) {
            startNewAiConversation();
          }
          await renderAiHistoryList();
          showToast('Conversation deleted.', '🗑️');
        }
      });

      item.appendChild(contentWrap);
      item.appendChild(delBtn);
      aiHistoryList.appendChild(item);
    });

    if (window.BioBuddyIcons) window.BioBuddyIcons.render(aiHistoryList);
  }

  if (btnOpenAiHistory) btnOpenAiHistory.addEventListener('click', openAiHistoryDrawer);
  if (btnCloseAiHistory) btnCloseAiHistory.addEventListener('click', closeAiHistoryDrawer);
  if (aiHistoryBackdrop) aiHistoryBackdrop.addEventListener('click', closeAiHistoryDrawer);
  if (btnDrawerNewChat) btnDrawerNewChat.addEventListener('click', () => {
    closeAiHistoryDrawer();
    startNewAiConversation();
  });
  if (btnClearAllAiHistory) {
    btnClearAllAiHistory.addEventListener('click', async () => {
      if (confirm('Are you sure you want to delete all past conversation history? This cannot be undone.')) {
        if (window.BioBuddyAiHistory) {
          await window.BioBuddyAiHistory.clearAll();
        }
        startNewAiConversation();
        await renderAiHistoryList();
        showToast('All chat history cleared.', '🗑️');
      }
    });
  }

  if (btnNewAiChat) {
    btnNewAiChat.addEventListener('click', () => {
      startNewAiConversation();
      showToast('New conversation started.', '✨');
    });
  }

  if (btnClearAiChat) {
    btnClearAiChat.addEventListener('click', () => {
      if (confirm('Clear the current conversation thread?')) {
        startNewAiConversation();
        showToast('Conversation cleared.', '🗑️');
      }
    });
  }

  if (aiStopBtn) {
    aiStopBtn.addEventListener('click', () => {
      if (aiAssistant && aiAssistant.stopGeneration()) {
        if (aiTypingIndicator) aiTypingIndicator.style.display = 'none';
        if (aiSendBtn) {
          aiSendBtn.disabled = false;
          aiSendBtn.classList.remove('loading');
        }
        if (aiInputText) aiInputText.disabled = false;
        aiStopBtn.style.display = 'none';
        isAiGenerating = false;
        appendAiMessage('assistant', '<p style="color:var(--text-muted); font-style:italic;">⏹️ <em>Response generation cancelled by user.</em></p>', true);
        showToast('Generation cancelled.', '⏹️');
      }
    });
  }

  document.querySelectorAll('.ai-prompt-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const prompt = chip.getAttribute('data-prompt');
      if (prompt) {
        if (aiInputText) aiInputText.value = prompt;
        submitAiQuestion(prompt);
      }
    });
  });

  function renderAiAttachmentPreviews() {
    if (!aiAttachmentPreviewBar) return;
    if (!pendingAiAttachments.length) {
      aiAttachmentPreviewBar.innerHTML = '';
      aiAttachmentPreviewBar.style.display = 'none';
      return;
    }
    aiAttachmentPreviewBar.style.display = 'flex';
    aiAttachmentPreviewBar.innerHTML = '';
    pendingAiAttachments.forEach((att, idx) => {
      const chip = document.createElement('div');
      chip.className = 'ai-attach-chip';
      if (att.previewUrl) {
        const img = document.createElement('img');
        img.src = att.previewUrl;
        img.alt = att.name;
        chip.appendChild(img);
      } else {
        const badge = document.createElement('span');
        badge.textContent = att.mimeType === 'application/pdf' ? '📄' : '📎';
        chip.appendChild(badge);
      }
      const nameSpan = document.createElement('span');
      nameSpan.className = 'ai-attach-chip-name';
      nameSpan.textContent = att.name;
      nameSpan.title = att.name;
      chip.appendChild(nameSpan);

      const rmBtn = document.createElement('button');
      rmBtn.type = 'button';
      rmBtn.className = 'ai-attach-chip-remove';
      rmBtn.setAttribute('aria-label', `Remove ${att.name}`);
      rmBtn.innerHTML = '&times;';
      rmBtn.addEventListener('click', () => {
        pendingAiAttachments.splice(idx, 1);
        renderAiAttachmentPreviews();
      });
      chip.appendChild(rmBtn);
      aiAttachmentPreviewBar.appendChild(chip);
    });
  }

  function compressImageFileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error(`Could not read ${file.name}`));
      reader.onload = () => {
        const dataUrl = String(reader.result || '');
        const isGif = file.type === 'image/gif';
        if (isGif || file.size <= 1.2 * 1024 * 1024) {
          const base64 = dataUrl.split(',')[1] || '';
          return resolve({ mimeType: file.type || 'image/png', data: base64, previewUrl: dataUrl });
        }
        const img = new Image();
        img.onload = () => {
          const maxDim = 1600;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const outMime = 'image/jpeg';
          const compressedUrl = canvas.toDataURL(outMime, 0.85);
          resolve({ mimeType: outMime, data: compressedUrl.split(',')[1] || '', previewUrl: compressedUrl });
        };
        img.onerror = () => {
          const base64 = dataUrl.split(',')[1] || '';
          resolve({ mimeType: file.type || 'image/png', data: base64, previewUrl: dataUrl });
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  async function processAiFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;

    const textExts = ['.txt', '.md', '.csv', '.tsv', '.json', '.fasta', '.fa', '.fna', '.faa', '.gb', '.gbk', '.nwk', '.tree', '.py', '.r', '.xml'];

    for (const file of files) {
      if (pendingAiAttachments.length >= 3) {
        showToast('You can attach up to 3 files per message.', 'ℹ️');
        break;
      }
      const lowerName = (file.name || '').toLowerCase();
      const isImage = file.type.startsWith('image/');
      const isPdf = file.type === 'application/pdf' || lowerName.endsWith('.pdf');
      const isText = file.type.startsWith('text/') || textExts.some(ext => lowerName.endsWith(ext));

      if (!isImage && !isPdf && !isText) {
        showToast(`Unsupported file "${file.name}". Use images, PDF, FASTA, CSV, TXT, or JSON.`, '⚠️');
        continue;
      }

      if (isPdf && file.size > 4 * 1024 * 1024) {
        showToast(`PDF "${file.name}" is larger than 4 MB. Please use a smaller PDF.`, '⚠️');
        continue;
      }
      if (isImage && file.size > 15 * 1024 * 1024) {
        showToast(`Image "${file.name}" is larger than 15 MB.`, '⚠️');
        continue;
      }

      try {
        if (isImage) {
          const processed = await compressImageFileToBase64(file);
          pendingAiAttachments.push({
            name: file.name || 'image.png',
            mimeType: processed.mimeType,
            data: processed.data,
            previewUrl: processed.previewUrl
          });
        } else if (isPdf) {
          const base64 = await new Promise((resolve, reject) => {
            const r = new FileReader();
            r.onerror = () => reject(new Error(`Failed to read ${file.name}`));
            r.onload = () => resolve(String(r.result || '').split(',')[1] || '');
            r.readAsDataURL(file);
          });
          pendingAiAttachments.push({
            name: file.name,
            mimeType: 'application/pdf',
            data: base64
          });
        } else {
          const textContent = await new Promise((resolve, reject) => {
            const r = new FileReader();
            r.onerror = () => reject(new Error(`Failed to read ${file.name}`));
            r.onload = () => resolve(String(r.result || '').slice(0, 25000));
            r.readAsText(file);
          });
          if (!textContent.trim()) {
            showToast(`File "${file.name}" is empty.`, 'ℹ️');
            continue;
          }
          pendingAiAttachments.push({
            name: file.name,
            mimeType: file.type || 'text/plain',
            textContent
          });
        }
      } catch (err) {
        showToast(err.message || `Could not attach ${file.name}`, '⚠️');
      }
    }
    renderAiAttachmentPreviews();
  }

  if (aiAttachBtn && aiFileInput) {
    aiAttachBtn.addEventListener('click', () => {
      if (isAiGenerating) return;
      aiFileInput.click();
    });
    aiFileInput.addEventListener('change', async (e) => {
      await processAiFiles(e.target.files);
      aiFileInput.value = '';
    });
  }

  if (viewAskAi) {
    viewAskAi.addEventListener('dragover', (e) => {
      e.preventDefault();
      viewAskAi.classList.add('ai-drag-over');
    });
    viewAskAi.addEventListener('dragleave', (e) => {
      if (!viewAskAi.contains(e.relatedTarget)) {
        viewAskAi.classList.remove('ai-drag-over');
      }
    });
    viewAskAi.addEventListener('drop', async (e) => {
      e.preventDefault();
      viewAskAi.classList.remove('ai-drag-over');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        await processAiFiles(e.dataTransfer.files);
      }
    });
  }

  if (aiChatForm) {
    aiChatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const prompt = (aiInputText ? aiInputText.value : '').trim();
      if (prompt || pendingAiAttachments.length > 0) {
        submitAiQuestion(prompt);
      } else {
        if (aiInputText) aiInputText.focus();
        showToast('Please type a scientific question or attach a file.', 'ℹ️');
      }
    });
  }

  if (aiInputText) {
    aiInputText.addEventListener('focus', () => {
      if (window.innerWidth <= 768 && aiChatThread) {
        setTimeout(() => {
          aiChatThread.scrollTop = aiChatThread.scrollHeight;
        }, 250);
      }
    });

    // Auto-expand textarea height as user types
    aiInputText.addEventListener('input', () => {
      aiInputText.style.height = 'auto';
      aiInputText.style.height = Math.min(aiInputText.scrollHeight, 140) + 'px';
    });

    aiInputText.addEventListener('paste', async (e) => {
      const items = e.clipboardData && e.clipboardData.items ? Array.from(e.clipboardData.items) : [];
      const pastedFiles = items
        .filter(item => item.kind === 'file')
        .map(item => item.getAsFile())
        .filter(Boolean);
      if (pastedFiles.length > 0) {
        e.preventDefault();
        await processAiFiles(pastedFiles);
      }
    });

    aiInputText.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        const prompt = aiInputText.value.trim();
        if (prompt || pendingAiAttachments.length > 0) {
          submitAiQuestion(prompt);
        } else {
          showToast('Please type a scientific question or attach a file.', 'ℹ️');
        }
      }
    });
  }

  window.addEventListener('biobuddy:aiQuotaExhausted', () => {
    updateAiStatus();
    showToast('Daily Gemini quota reached for today. BioBuddy offline curriculum and Equipment Library remain active!', '⏳', 6000);
  });

  async function submitAiQuestion(prompt, options = {}) {
    const isRetry = Boolean(options.isRetry);
    const errorBubbleEl = options.errorBubbleEl || null;
    const attachmentsToSend = Array.isArray(options.attachments)
      ? options.attachments
      : (!isRetry ? pendingAiAttachments.slice() : []);
    const trimmedPrompt = typeof prompt === 'string' ? prompt.trim() : '';
    const displayPrompt = trimmedPrompt || (attachmentsToSend.length > 0 ? `Analyze attached file${attachmentsToSend.length > 1 ? 's' : ''}` : '');

    if (!window.BioBuddyAuth || !window.BioBuddyAuth.isAuthenticated()) {
      promptProtectedFeatureVerification('askAi');
      return;
    }
    if (isAiGenerating) {
      const elapsed = Date.now() - (window._isAiGeneratingSince || 0);
      if (elapsed > 30000) {
        console.warn('[App] Stale isAiGenerating state detected. Auto-recovering.');
        isAiGenerating = false;
      }
    }
    if (!aiAssistant || (!trimmedPrompt && attachmentsToSend.length === 0) || isAiGenerating || aiAssistant.isRequestInProgress) return;
    window._isAiGeneratingSince = Date.now();

    const curAllowance = (typeof aiAssistant.getAllowance === 'function') ? aiAssistant.getAllowance() : null;
    if (curAllowance && curAllowance.checked && (curAllowance.remaining <= 0 || curAllowance.allowed === false)) {
      updateAiAllowanceUI(curAllowance);
      showToast("You've used all 10 AI questions for today. Your allowance will renew tomorrow.", '⏳', 4000);
      return;
    }
    
    isAiGenerating = true;
    if (!isRetry) {
      pendingAiAttachments = [];
      renderAiAttachmentPreviews();
    }
    if (aiInputText) {
      if (!isRetry) {
        aiInputText.value = '';
        aiInputText.style.height = 'auto';
      }
      aiInputText.disabled = true;
    }
    if (aiAttachBtn) aiAttachBtn.disabled = true;

    // Immediately disable submit controls to prevent duplicate parallel clicks
    if (aiSendBtn) {
      aiSendBtn.disabled = true;
      aiSendBtn.classList.add('loading');
    }
    document.querySelectorAll('.ai-prompt-chip').forEach(c => c.style.pointerEvents = 'none');

    // Remove previous error bubble on retry to avoid duplicating messages in the thread
    if (isRetry && errorBubbleEl && errorBubbleEl.parentElement) {
      errorBubbleEl.parentElement.remove();
    }

    // Only append user bubble and save to history on new inquiries, never on retries
    let convId = null;
    if (!isRetry) {
      const userBubbleEl = appendAiMessage('user', displayPrompt);
      if (userBubbleEl && attachmentsToSend.length > 0) {
        const attachWrap = document.createElement('div');
        attachWrap.className = 'ai-msg-attachments';
        attachmentsToSend.forEach(att => {
          if (att.previewUrl) {
            const img = document.createElement('img');
            img.src = att.previewUrl;
            img.alt = att.name;
            img.className = 'ai-msg-attach-img';
            attachWrap.appendChild(img);
          } else {
            const fileBadge = document.createElement('span');
            fileBadge.className = 'ai-msg-attach-file';
            fileBadge.textContent = `${att.mimeType === 'application/pdf' ? '📄' : '📎'} ${att.name}`;
            attachWrap.appendChild(fileBadge);
          }
        });
        userBubbleEl.prepend(attachWrap);
      }

      convId = window.BioBuddyAiHistory ? window.BioBuddyAiHistory.getActiveConversationId() : null;
      if (!convId && window.BioBuddyAiHistory) {
        try {
          const newConv = await window.BioBuddyAiHistory.createConversation(displayPrompt);
          if (newConv) convId = newConv.id;
        } catch (_) {}
      }

      if (window.BioBuddyAiHistory && convId) {
        const historyLabel = attachmentsToSend.length > 0
          ? `${displayPrompt} [${attachmentsToSend.map(a => a.name).join(', ')}]`
          : displayPrompt;
        window.BioBuddyAiHistory.saveMessage(convId, 'user', historyLabel).catch(() => {});
      }
    } else {
      convId = window.BioBuddyAiHistory ? window.BioBuddyAiHistory.getActiveConversationId() : null;
    }

    let elapsedSec = 0;
    let timerSpan = aiTypingIndicator ? aiTypingIndicator.querySelector('.ai-thinking-timer') : null;
    if (aiTypingIndicator && !timerSpan) {
      timerSpan = document.createElement('span');
      timerSpan.className = 'ai-thinking-timer';
      timerSpan.style.fontSize = '0.8rem';
      timerSpan.style.color = 'var(--text-muted, #94a3b8)';
      timerSpan.style.marginLeft = '0.35rem';
      aiTypingIndicator.appendChild(timerSpan);
    }
    if (timerSpan) timerSpan.textContent = '';
    const timerInterval = setInterval(() => {
      elapsedSec++;
      if (timerSpan) timerSpan.textContent = `(${elapsedSec}s)`;
    }, 1000);

    if (aiTypingIndicator) aiTypingIndicator.style.display = 'flex';
    if (aiStopBtn) aiStopBtn.style.display = 'inline-flex';
    if (aiChatThread) aiChatThread.scrollTop = aiChatThread.scrollHeight;

    let assistantBubble = null;
    let rawStreamedText = '';

    try {
      const res = await aiAssistant.ask(trimmedPrompt, {
        attachments: attachmentsToSend,
        onChunk: (chunk, accumulated) => {
          if (aiTypingIndicator) aiTypingIndicator.style.display = 'none';
          if (!assistantBubble) {
            assistantBubble = appendAiMessage('assistant', '', false);
          }
          if (assistantBubble) {
            rawStreamedText = accumulated;
            assistantBubble.textContent = accumulated;
            if (aiChatThread) aiChatThread.scrollTop = aiChatThread.scrollHeight;
          }
        }
      });

      if (aiTypingIndicator) aiTypingIndicator.style.display = 'none';

      const formattedHtml = aiAssistant.formatMarkdown(res.text);
      let bubbleEl = assistantBubble;
      if (!bubbleEl) {
        bubbleEl = appendAiMessage('assistant', formattedHtml, true);
      } else {
        bubbleEl.innerHTML = formattedHtml;
      }

      if (window.BioBuddyAiHistory && convId && res && res.text) {
        window.BioBuddyAiHistory.saveMessage(convId, 'model', res.text).catch(() => {});
      }

      if (res.isDailyQuota && bubbleEl) {
        updateAiStatus();
        const actionWrap = document.createElement('div');
        actionWrap.style.cssText = 'margin-top:0.85rem; display:flex; gap:0.5rem; flex-wrap:wrap;';
        
        const equipBtn = document.createElement('button');
        equipBtn.type = 'button';
        equipBtn.className = 'continue-resume-btn';
        equipBtn.style.cssText = 'padding:0.45rem 0.9rem; font-size:0.82rem;';
        equipBtn.innerHTML = '<i data-lucide="microscope" class="btn-icon"></i> Open Equipment Library';
        equipBtn.addEventListener('click', () => {
          const navEquip = document.querySelector('[data-view="equipment"]');
          if (navEquip) navEquip.click();
        });
        actionWrap.appendChild(equipBtn);

        const crisprBtn = document.createElement('button');
        crisprBtn.type = 'button';
        crisprBtn.className = 'continue-resume-btn';
        crisprBtn.style.cssText = 'padding:0.45rem 0.9rem; font-size:0.82rem; background:rgba(37,99,235,0.12); color:#2563eb; border-color:rgba(37,99,235,0.3);';
        crisprBtn.innerHTML = '<i data-lucide="book-open" class="btn-icon"></i> CRISPR-Cas9 Study Guide';
        crisprBtn.addEventListener('click', () => {
          submitAiQuestion('Can you explain CRISPR-Cas9 steps?');
        });
        actionWrap.appendChild(crisprBtn);

        bubbleEl.appendChild(actionWrap);
      } else if (res.requiresSetup && bubbleEl) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'continue-resume-btn';
        btn.style.cssText = 'margin-top:0.75rem; padding:0.55rem 1.1rem; font-size:0.84rem;';
        btn.innerHTML = '<i data-lucide="settings" class="btn-icon"></i> View Server AI Status';
        btn.addEventListener('click', () => {
          if (btnOpenAiConfig) btnOpenAiConfig.click();
        });
        bubbleEl.appendChild(btn);
      }
    } catch (err) {
      if (aiTypingIndicator) aiTypingIndicator.style.display = 'none';

      if (assistantBubble && !rawStreamedText && assistantBubble.parentElement) {
        assistantBubble.parentElement.remove();
      }

      if (!err.isAborted) {
        let iconName = 'alert-triangle';
        let noticeColor = '#ef4444';
        let title = 'Notice';

        if (err.isTimeout) {
          iconName = 'clock';
          noticeColor = '#f59e0b';
          title = 'Response Timeout';
        } else if (err.isHighDemand) {
          iconName = 'activity';
          noticeColor = '#f59e0b';
          title = 'High Upstream Demand';
        } else if (err.isConfigError) {
          iconName = 'settings';
          noticeColor = '#ef4444';
          title = 'Setup Notice';
        } else if (err.isDuplicate) {
          iconName = 'clock';
          noticeColor = '#f59e0b';
          title = 'Inquiry In Progress';
        }

        const bubbleEl = appendAiMessage(
          'assistant',
          `<p style="color:${noticeColor};"><i data-lucide="${iconName}" class="btn-icon"></i> <strong>${title}:</strong> ${escapeHtml(err.message || 'Failed to generate response')}</p>`,
          true
        );

        if (bubbleEl) {
          if (err.isRateLimit && err.retryAfter) {
            let remaining = err.retryAfter;
            const retryBtn = document.createElement('button');
            retryBtn.type = 'button';
            retryBtn.className = 'ai-retry-btn';
            retryBtn.disabled = true;
            retryBtn.innerHTML = `⏳ Retry in ${remaining}s`;
            bubbleEl.appendChild(retryBtn);

            const intervalId = setInterval(() => {
              remaining--;
              if (remaining <= 0) {
                clearInterval(intervalId);
                retryBtn.disabled = false;
                retryBtn.innerHTML = '<i data-lucide="refresh-cw" class="btn-icon"></i> Retry Question';
              } else {
                retryBtn.innerHTML = `⏳ Retry in ${remaining}s`;
              }
            }, 1000);

            retryBtn.addEventListener('click', () => {
              retryBtn.disabled = true;
              submitAiQuestion(prompt, { isRetry: true, errorBubbleEl: bubbleEl });
            });
          } else if (err.isDuplicate) {
            const retryBtn = document.createElement('button');
            retryBtn.type = 'button';
            retryBtn.className = 'ai-retry-btn';
            retryBtn.innerHTML = '<i data-lucide="refresh-cw" class="btn-icon"></i> Retry Question';
            retryBtn.addEventListener('click', () => {
              retryBtn.disabled = true;
              submitAiQuestion(prompt, { isRetry: true, errorBubbleEl: bubbleEl });
            });
            bubbleEl.appendChild(retryBtn);
          } else if (!err.isDailyQuota && !err.isDailyAllowanceLocked) {
            const retryBtn = document.createElement('button');
            retryBtn.type = 'button';
            retryBtn.className = 'ai-retry-btn';
            retryBtn.innerHTML = '<i data-lucide="refresh-cw" class="btn-icon"></i> Retry Question';
            retryBtn.addEventListener('click', () => {
              retryBtn.disabled = true;
              submitAiQuestion(prompt, { isRetry: true, errorBubbleEl: bubbleEl });
            });
            bubbleEl.appendChild(retryBtn);
          }
        }
      }
    } finally {
      clearInterval(timerInterval);
      if (timerSpan) timerSpan.textContent = '';
      isAiGenerating = false;
      window._isAiGeneratingSince = 0;
      if (aiTypingIndicator) aiTypingIndicator.style.display = 'none';
      if (aiStopBtn) aiStopBtn.style.display = 'none';
      if (aiSendBtn) {
        aiSendBtn.classList.remove('loading');
        aiSendBtn.disabled = false;
      }
      if (aiInputText) {
        const curAllowance = aiAssistant && typeof aiAssistant.getAllowance === 'function' ? aiAssistant.getAllowance() : null;
        if (!curAllowance || curAllowance.remaining > 0 || curAllowance.allowed !== false) {
          aiInputText.disabled = false;
          if (aiAttachBtn) aiAttachBtn.disabled = false;
        }
      } else if (aiAttachBtn) {
        aiAttachBtn.disabled = false;
      }
      if (aiAssistant && typeof aiAssistant.getAllowance === 'function') {
        updateAiAllowanceUI(aiAssistant.getAllowance());
      } else {
        if (aiSendBtn) aiSendBtn.disabled = false;
      }
      document.querySelectorAll('.ai-prompt-chip').forEach(c => c.style.pointerEvents = '');
      if (aiChatThread) aiChatThread.scrollTop = aiChatThread.scrollHeight;
    }
  }

  function appendAiMessage(role, htmlOrText, isHtml = false) {
    if (!aiChatThread) return null;
    const msgDiv = document.createElement('div');
    msgDiv.className = `ai-msg ${role}`;

    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'ai-msg-avatar';
    if (window.BioBuddyIcons) { avatarDiv.innerHTML = role === 'user' ? window.BioBuddyIcons.get('user', { size: 16 }) : window.BioBuddyIcons.get('bot', { size: 16 }); } else { avatarDiv.textContent = role === 'user' ? '👤' : '🤖'; }

    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'ai-msg-bubble';
    if (isHtml) {
      bubbleDiv.innerHTML = htmlOrText;
      if (window.BioBuddyScientific && typeof window.BioBuddyScientific.renderElement === 'function') {
        window.BioBuddyScientific.renderElement(bubbleDiv);
      }
    } else {
      bubbleDiv.textContent = htmlOrText;
    }

    msgDiv.appendChild(avatarDiv);
    msgDiv.appendChild(bubbleDiv);
    aiChatThread.appendChild(msgDiv);
    aiChatThread.scrollTop = aiChatThread.scrollHeight;
    return bubbleDiv;
  }

  // ----------------------------------------------------------------------------
  // 9. LABORATORY EQUIPMENT LIBRARY (Exact 22 Instruments)
  // ----------------------------------------------------------------------------
  function renderEquipmentCategoryTabs() {
    const tabsContainer = document.getElementById('equipmentCategoryTabs');
    if (!tabsContainer || tabsContainer.children.length > 0) return;

    equipmentCategories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `category-tab-btn ${cat === activeEquipmentCategory ? 'active' : ''}`;
      const count = cat === 'All'
        ? equipmentData.length
        : equipmentData.filter((i) => i.category === cat).length;
      btn.textContent = `${cat} (${count})`;
      btn.addEventListener('click', () => {
        activeEquipmentCategory = cat;
        tabsContainer.querySelectorAll('.category-tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderEquipmentGrid();
      });
      tabsContainer.appendChild(btn);
    });
  }

  function renderEquipmentGrid() {
    const gridContainer = document.getElementById('equipmentGrid');
    if (!gridContainer) return;
    gridContainer.innerHTML = '';

    const query = (activeEquipmentSearch || '').toLowerCase().trim();

    const filtered = equipmentData.filter((item) => {
      const matchCat = activeEquipmentCategory === 'All' || item.category === activeEquipmentCategory;
      if (!matchCat) return false;
      if (!query) return true;

      const nameMatch = (item.name || '').toLowerCase().includes(query);
      const catMatch = (item.category || '').toLowerCase().includes(query);
      const descMatch = (item.shortDesc || item.description || '').toLowerCase().includes(query);
      const principleMatch = (item.principle || '').toLowerCase().includes(query);
      const appsMatch = Array.isArray(item.applications) && item.applications.some(a => (a || '').toLowerCase().includes(query));
      const partsMatch = Array.isArray(item.labeledParts) && item.labeledParts.some(p => 
        (p.part || p.name || '').toLowerCase().includes(query) ||
        (p.function || p.desc || '').toLowerCase().includes(query)
      );

      return nameMatch || catMatch || descMatch || principleMatch || appsMatch || partsMatch;
    });

    // Results Bar
    const resultsBar = document.createElement('div');
    resultsBar.className = 'catalog-results-bar';
    const isFiltered = activeEquipmentCategory !== 'All' || query !== '';
    const categoryLabel = activeEquipmentCategory === 'All' ? 'all categories' : `“${activeEquipmentCategory}”`;
    const searchLabel = query ? ` matching “${activeEquipmentSearch}”` : '';
    resultsBar.innerHTML = `
      <span class="catalog-results-count">Showing <strong>${filtered.length}</strong> of <strong>${equipmentData.length}</strong> instruments in ${categoryLabel}${searchLabel}</span>
      ${isFiltered ? `<button type="button" class="btn-clear-search" id="btnClearEqFilters"><i data-lucide="x" class="btn-icon"></i> Clear Filters</button>` : ''}
    `;
    gridContainer.appendChild(resultsBar);

    if (isFiltered) {
      const clearBtn = resultsBar.querySelector('#btnClearEqFilters');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          activeEquipmentCategory = 'All';
          activeEquipmentSearch = '';
          const searchInput = document.getElementById('equipmentSearchInput');
          if (searchInput) searchInput.value = '';
          const tabsContainer = document.getElementById('equipmentCategoryTabs');
          if (tabsContainer) {
            tabsContainer.querySelectorAll('.category-tab-btn').forEach((b, idx) => {
              if (idx === 0) b.classList.add('active');
              else b.classList.remove('active');
            });
          }
          renderEquipmentGrid();
        });
      }
    }

    if (filtered.length === 0) {
      const emptyCard = document.createElement('div');
      emptyCard.style.cssText = 'grid-column: 1/-1; padding: 3rem 1.5rem; text-align: center; color: var(--text-muted); background: var(--bg-surface); border: 1px dashed var(--border-color); border-radius: var(--radius-lg);';
      emptyCard.innerHTML = `
        <span style="display:flex; justify-content:center; margin-bottom:0.75rem;"><i data-lucide="microscope" style="width:36px; height:36px; color:var(--text-muted);"></i></span>
        <p style="font-size:1.15rem; font-weight:700; color:var(--text-main);">No equipment matched your criteria</p>
        <p style="font-size:0.88rem; margin:0.35rem 0 1.25rem; color:var(--text-secondary);">Try a different search keyword (e.g. “Peltier”, “SYBR”, “HEPA”, “RCF”) or clear category filters.</p>
        <button type="button" class="btn-full-grid-view" id="emptyResetFiltersBtn">Reset Search &amp; Show All ${equipmentData.length} Items</button>
      `;
      gridContainer.appendChild(emptyCard);
      const resetBtn = emptyCard.querySelector('#emptyResetFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeEquipmentCategory = 'All';
          activeEquipmentSearch = '';
          const searchInput = document.getElementById('equipmentSearchInput');
          if (searchInput) searchInput.value = '';
          const tabsContainer = document.getElementById('equipmentCategoryTabs');
          if (tabsContainer) {
            tabsContainer.querySelectorAll('.category-tab-btn').forEach((b, idx) => {
              if (idx === 0) b.classList.add('active');
              else b.classList.remove('active');
            });
          }
          renderEquipmentGrid();
        });
      }
      return;
    }

    filtered.forEach((item, idx) => {
      const card = document.createElement('article');
      card.className = 'equipment-card';
      const partsCount = (item.labeledParts || item.parts || []).length;
      const primaryApp = (item.applications && item.applications[0]) || item.technique || item.category;

      card.innerHTML = `
        <div class="equipment-card-img-wrap">
          <img src="${item.image}" alt="${item.name} diagram" class="equipment-card-img" loading="lazy" onerror="this.onerror=null; this.src='assets/equipment/laboratory_instruments_full_grid.png';">
          <span class="equipment-badge-verified"><i data-lucide="check-circle-2" class="btn-icon"></i> Verified Diagram</span>
        </div>
        <div class="equipment-card-meta">
          <span class="catalog-cat-badge">${item.category}</span>
          <span class="equipment-item-num">Item ${item.number || (idx + 1)} of ${equipmentData.length}</span>
        </div>
        <h3 class="equipment-card-title">${item.name}</h3>
        <p class="equipment-card-desc">${item.shortDesc || item.description}</p>
        <div class="equipment-card-footer">
          <span class="equipment-technique-tag" title="${primaryApp}"><i data-lucide="flask-conical" class="btn-icon"></i> ${primaryApp}</span>
          <span class="equipment-explore-link">Inspect Manual &rarr;</span>
        </div>
      `;

      card.addEventListener('click', () => {
        switchView('equipmentDetail', item);
      });

      gridContainer.appendChild(card);
    });
  }

  const equipmentSearchInput = document.getElementById('equipmentSearchInput');
  if (equipmentSearchInput) {
    equipmentSearchInput.addEventListener('input', (e) => {
      activeEquipmentSearch = e.target.value.trim();
      renderEquipmentGrid();
    });
  }

  function renderEquipmentDetail(item) {
    activeEquipment = item;
    const container = document.getElementById('equipmentDetailContainer');
    if (!container) return;

    if (breadcrumbCurrent) breadcrumbCurrent.textContent = item.name;

    // Deep link hash update
    if (window.location.hash !== `#equipment/${item.id}`) {
      window.history.replaceState(null, '', `#equipment/${item.id}`);
    }

    const currentIndex = equipmentData.findIndex((e) => e.id === item.id);
    const prevItem = currentIndex > 0 ? equipmentData[currentIndex - 1] : null;
    const nextItem = currentIndex < equipmentData.length - 1 ? equipmentData[currentIndex + 1] : null;

    const partsList = item.labeledParts || item.parts || [];
    const appsList = item.applications || [];
    const sopList = item.sop || [];
    const safetyList = item.precautions || item.safety || [];
    const maintList = Array.isArray(item.maintenance) ? item.maintenance : (item.maintenance ? [item.maintenance] : []);
    const vivaList = item.vivaQuestions || [];

    container.innerHTML = `
      <!-- Equipment Navigation & Quick Actions Bar -->
      <div class="eq-detail-nav-bar">
        <div class="eq-nav-btn-group">
          <button type="button" class="eq-nav-btn" id="btnEqNavBackCatalog">
            &larr; All Instruments Catalog
          </button>
          ${prevItem ? `<button type="button" class="eq-nav-btn" id="btnEqNavPrev" title="${prevItem.name}">&larr; Prev: ${prevItem.name}</button>` : ''}
          ${nextItem ? `<button type="button" class="eq-nav-btn" id="btnEqNavNext" title="${nextItem.name}">Next: ${nextItem.name} &rarr;</button>` : ''}
        </div>
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn-ask-ai-eq" id="btnAskAiAboutEquipment">
            <i data-lucide="bot" class="btn-icon"></i> Ask BioBuddy AI Tutor
          </button>
          <button type="button" class="btn-full-grid-view" id="detailFullGridBtn">
            <i data-lucide="layout-grid" class="btn-icon"></i> Full 22 Master Board
          </button>
        </div>
      </div>

      <!-- Equipment Detail Header Card -->
      <div class="equipment-detail-header-card">
        <div style="display:flex; align-items:center; gap:0.5rem; margin-bottom:0.4rem; flex-wrap:wrap;">
          <span class="catalog-cat-badge">${item.category}</span>
          <span class="badge-verified"><i data-lucide="check-circle-2" class="btn-icon"></i> Verified Master Schematic</span>
          <span style="font-size:0.75rem; color:var(--text-muted); font-weight:700;">Instrument ${item.number || (currentIndex + 1)} of ${equipmentData.length}</span>
        </div>
        <h1 class="eq-detail-title">${item.name}</h1>
        <p class="eq-detail-subtitle">${item.shortDesc || item.description}</p>

        <!-- Quick Meta Stats Row -->
        <div class="eq-quick-stats-row">
          <span class="eq-stat-pill"><i data-lucide="microscope" class="btn-icon"></i> <strong>${partsList.length}</strong> Labeled Parts</span>
          <span class="eq-stat-pill"><i data-lucide="flask-conical" class="btn-icon"></i> <strong>${appsList.length}</strong> Core Applications</span>
          <span class="eq-stat-pill"><i data-lucide="clipboard-check" class="btn-icon"></i> <strong>${sopList.length}</strong> SOP Steps</span>
          <span class="eq-stat-pill"><i data-lucide="alert-triangle" class="btn-icon"></i> <strong>${safetyList.length}</strong> Safety Precautions</span>
          <span class="eq-stat-pill"><i data-lucide="mic" class="btn-icon"></i> <strong>${vivaList.length}</strong> Viva Questions</span>
        </div>
      </div>

      <!-- Schematic Diagram Showcase -->
      <div class="equipment-diagram-showcase-box">
        <div class="diagram-showcase-header">
          <div>
            <h3 style="font-size:1.05rem; font-weight:700; color:var(--text-main); margin:0;">Labeled Technical Schematic</h3>
            <span style="font-size:0.75rem; color:var(--text-muted);">High-resolution crop preserved from the verified laboratory instruments curriculum board. Click image to enlarge.</span>
          </div>
          <button type="button" class="diagram-zoom-trigger-btn" id="btnZoomIndividualDiagram">
            <i data-lucide="zoom-in" class="btn-icon"></i> Click to Zoom
          </button>
        </div>
        <div class="equipment-diagram-frame" id="eqDiagramFrame" title="Click to view full resolution diagram">
          <img src="${item.image}" alt="${item.name} anatomical schematic" class="eq-diagram-img" id="detailSchematicImg" onerror="this.onerror=null; this.src='assets/equipment/laboratory_instruments_full_grid.png';">
        </div>
        <div class="diagram-caption-hint">Schematic illustrates primary anatomical parts, fluid/optical pathways, and mechanical controls.</div>
      </div>

      <!-- 6 Tab Buttons -->
      <div class="eq-tabs-bar" role="tablist">
        <button type="button" class="eq-tab-btn active" data-tab="parts"><i data-lucide="microscope" class="btn-icon"></i> Labeled Parts &amp; Anatomy (${partsList.length})</button>
        <button type="button" class="eq-tab-btn" data-tab="principle"><i data-lucide="lightbulb" class="btn-icon"></i> Scientific Principle</button>
        <button type="button" class="eq-tab-btn" data-tab="apps"><i data-lucide="flask-conical" class="btn-icon"></i> Applications (${appsList.length})</button>
        <button type="button" class="eq-tab-btn" data-tab="sop"><i data-lucide="clipboard-check" class="btn-icon"></i> Operating SOP (${sopList.length})</button>
        <button type="button" class="eq-tab-btn" data-tab="safety"><i data-lucide="alert-triangle" class="btn-icon"></i> Safety &amp; Maintenance</button>
        <button type="button" class="eq-tab-btn" data-tab="viva"><i data-lucide="mic" class="btn-icon"></i> Viva Voce Q&amp;A (${vivaList.length})</button>
      </div>

      <!-- 6 Panels Container -->
      <div class="eq-panels-container">
        <!-- 1. Labeled Parts -->
        <div class="eq-panel active" id="eqPanel-parts">
          <div class="panel-card">
            <h3 class="panel-heading">Key Anatomical Components &amp; Operational Functions</h3>
            <p style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:1.25rem;">Each component corresponds to the labeled annotations in the master technical schematic above.</p>
            <div class="eq-parts-grid" id="eqPartsGrid">
              ${partsList.map((p, idx) => `
                <div class="eq-part-card">
                  <span class="eq-part-badge">Part ${idx + 1}</span>
                  <span class="eq-part-name">${p.part || p.name}</span>
                  <span class="eq-part-function">${p.function || p.desc}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- 2. Scientific Principle -->
        <div class="eq-panel" id="eqPanel-principle" style="display:none;">
          <div class="panel-card">
            <h3 class="panel-heading">Fundamental Scientific Working Principle</h3>
            <p style="font-size:0.95rem; line-height:1.75; color:var(--text-secondary); margin-bottom:1.5rem;">${item.principle}</p>
            <div style="background:var(--bg-app); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1rem 1.25rem;">
              <span style="font-size:0.75rem; font-weight:700; color:var(--color-primary); text-transform:uppercase;">Primary Scientific Domain &amp; Classification</span>
              <p style="font-size:0.92rem; font-weight:600; color:var(--text-main); margin-top:0.25rem;">Category: ${item.category} &bull; Item #${item.number || (currentIndex + 1)}</p>
            </div>
          </div>
        </div>

        <!-- 3. Applications -->
        <div class="eq-panel" id="eqPanel-apps" style="display:none;">
          <div class="panel-card">
            <h3 class="panel-heading">Applications in Biotechnology &amp; Life Sciences</h3>
            <p style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:1.25rem;">Standard laboratory and industrial use cases relevant to MSc curricula, research investigations, and diagnostics.</p>
            <div class="eq-apps-grid" id="eqAppsGrid">
              ${appsList.map((app, idx) => `
                <div class="eq-app-card">
                  <span class="eq-app-num">${idx + 1}</span>
                  <span class="eq-app-text">${app}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- 4. Operating SOP -->
        <div class="eq-panel" id="eqPanel-sop" style="display:none;">
          <div class="panel-card">
            <h3 class="panel-heading">Standard Operating Procedure (SOP)</h3>
            <p style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:1.25rem;">Step-by-step benchmark protocol for routine laboratory operation and experimental reproducibility.</p>
            <ol class="eq-sop-steps" id="eqSopList">
              ${sopList.map((s, idx) => {
                const cleanedText = (s || '').replace(/^\d+[\.\)]\s*/, '');
                return `
                  <li class="eq-sop-step-card">
                    <span class="eq-sop-num">${idx + 1}</span>
                    <span class="eq-sop-text">${cleanedText}</span>
                  </li>
                `;
              }).join('')}
            </ol>
          </div>
        </div>

        <!-- 5. Safety & Maintenance -->
        <div class="eq-panel" id="eqPanel-safety" style="display:none;">
          <div class="panel-card panel-card-safety">
            <h3 class="panel-heading" style="color:#b91c1c;"><i data-lucide="alert-triangle" class="title-icon"></i> Safety Precautions &amp; Critical Hazards</h3>
            <ul class="safety-points-list" id="eqSafetyList" style="margin:0; padding-left:1.25rem; display:flex; flex-direction:column; gap:0.65rem;">
              ${safetyList.map((sf) => `
                <li style="font-size:0.9rem; line-height:1.6; color:var(--text-main);">${sf}</li>
              `).join('')}
            </ul>
          </div>

          <div class="panel-card" style="margin-top:1.5rem;">
            <h3 class="panel-heading">Routine Maintenance, Cleaning &amp; Calibration</h3>
            <p style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:1.25rem;">Mandatory operational maintenance schedules to preserve calibration accuracy and instrument lifespan.</p>
            <div class="eq-maint-grid" id="eqMaintList">
              ${maintList.map((m) => {
                let tag = "Protocol";
                let text = m;
                if (typeof m === 'string' && m.includes(':')) {
                  const parts = m.split(':');
                  tag = parts[0].trim();
                  text = parts.slice(1).join(':').trim();
                }
                return `
                  <div class="eq-maint-card">
                    <span class="eq-maint-tag">${tag}</span>
                    <span class="eq-maint-text">${text}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <!-- 6. Viva Voce Examination -->
        <div class="eq-panel" id="eqPanel-viva" style="display:none;">
          <div class="panel-card">
            <div class="eq-viva-header-bar">
              <div>
                <h3 class="panel-heading" style="margin-bottom:0.25rem;">University Viva Voce Exam Questions &amp; Model Answers</h3>
                <p style="font-size:0.86rem; color:var(--text-secondary); margin:0;">Targeted scientific questions frequently asked during laboratory practical examinations and thesis defenses.</p>
              </div>
              <button type="button" class="eq-viva-toggle-btn" id="btnToggleAllVivaAnswers">
                <i data-lucide="eye" class="btn-icon"></i> Show / Hide All Answers
              </button>
            </div>
            <div class="eq-viva-list" id="eqVivaList">
              ${vivaList.map((v, i) => `
                <div class="eq-viva-item" data-viva-index="${i}">
                  <div class="eq-viva-q">
                    <span class="eq-viva-q-badge">Q${i + 1}</span>
                    <span style="flex:1;">${v.question || v.q}</span>
                    <button type="button" class="eq-viva-toggle-btn single-viva-toggle" style="padding:0.15rem 0.5rem; font-size:0.72rem;">Toggle Answer</button>
                  </div>
                  <div class="eq-viva-a-wrapper">
                    <div class="eq-viva-a">
                      <strong>Model Answer:</strong> ${v.answer || v.a}
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    // Tab switcher
    container.querySelectorAll('.eq-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        container.querySelectorAll('.eq-tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        container.querySelectorAll('.eq-panel').forEach((p) => {
          p.style.display = 'none';
          p.classList.remove('active');
        });
        const activePanel = document.getElementById(`eqPanel-${tab}`);
        if (activePanel) {
          activePanel.style.display = 'block';
          activePanel.classList.add('active');
        }
      });
    });

    // Navigation buttons
    if (window.BioBuddyIcons && typeof window.BioBuddyIcons.render === 'function') window.BioBuddyIcons.render(container);
    const btnBackCatalog = document.getElementById('btnEqNavBackCatalog');
    if (btnBackCatalog) btnBackCatalog.addEventListener('click', () => switchView('equipment'));

    const btnPrev = document.getElementById('btnEqNavPrev');
    if (btnPrev && prevItem) btnPrev.addEventListener('click', () => switchView('equipmentDetail', prevItem));

    const btnNext = document.getElementById('btnEqNavNext');
    if (btnNext && nextItem) btnNext.addEventListener('click', () => switchView('equipmentDetail', nextItem));

    // Ask AI Button
    const btnAskAi = document.getElementById('btnAskAiAboutEquipment');
    if (btnAskAi) {
      btnAskAi.addEventListener('click', () => {
        switchView('askAi');
        const aiInput = document.getElementById('aiChatInput');
        if (aiInput) {
          aiInput.value = `Explain the operating principle, component functions, standard operating procedure, and troubleshooting for the ${item.name} in detail.`;
          aiInput.focus();
        }
      });
    }

    // Viva Answers Toggle All
    let allVivaVisible = true;
    const btnToggleAll = document.getElementById('btnToggleAllVivaAnswers');
    if (btnToggleAll) {
      btnToggleAll.addEventListener('click', () => {
        allVivaVisible = !allVivaVisible;
        container.querySelectorAll('.eq-viva-a-wrapper').forEach((w) => {
          if (allVivaVisible) w.classList.remove('hidden');
          else w.classList.add('hidden');
        });
        btnToggleAll.innerHTML = allVivaVisible ? '<i data-lucide="eye-off" class="btn-icon"></i> Hide All Answers' : '<i data-lucide="eye" class="btn-icon"></i> Show All Answers'; if (window.BioBuddyIcons) window.BioBuddyIcons.render(btnToggleAll);
      });
    }

    // Individual Viva toggles
    container.querySelectorAll('.single-viva-toggle').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const itemCard = btn.closest('.eq-viva-item');
        if (itemCard) {
          const wrapper = itemCard.querySelector('.eq-viva-a-wrapper');
          if (wrapper) wrapper.classList.toggle('hidden');
        }
      });
    });

    // Attach zoom and full grid handlers
    const zoomBtn = document.getElementById('btnZoomIndividualDiagram');
    const dSchematic = document.getElementById('eqDiagramFrame');
    const dFullGridBtn = document.getElementById('detailFullGridBtn');

    if (zoomBtn) zoomBtn.addEventListener('click', openZoomModal);
    if (dSchematic) dSchematic.addEventListener('click', openZoomModal);
    if (dFullGridBtn) dFullGridBtn.addEventListener('click', openFullGridModal);
  }


  // Modals for Equipment Diagrams
  const fullGridModal = document.getElementById('fullGridModal');
  const diagramZoomModal = document.getElementById('diagramZoomModal');
  const btnOpenFullGrid = document.getElementById('btnOpenFullGridModal');

  function openFullGridModal() {
    if (!fullGridModal) return;
    const body = fullGridModal.querySelector('.image-modal-body');
    if (body && Array.isArray(equipmentData) && equipmentData.length > 0) {
      body.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:0.85rem; width:100%; padding:0.25rem;">
          ${equipmentData.map((item, i) => `
            <div class="full-board-card" data-eq-id="${escapeHtml(item.id)}" style="background:var(--bg-surface, #fff); border:1px solid var(--border-color, #e2e8f0); border-radius:10px; overflow:hidden; cursor:pointer;">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" style="width:100%; aspect-ratio:4/3; object-fit:contain; background:#fff; display:block;">
              <div style="padding:0.45rem 0.65rem; font-size:0.8rem; font-weight:600; color:var(--text-main, #0f172a); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                ${item.number || (i + 1)}. ${escapeHtml(item.name)}
              </div>
            </div>
          `).join('')}
        </div>
      `;
      body.querySelectorAll('.full-board-card').forEach(card => {
        card.addEventListener('click', () => {
          const eqId = card.getAttribute('data-eq-id');
          closeFullGridModal();
          if (eqId && typeof showEquipmentDetail === 'function') {
            showEquipmentDetail(eqId);
          }
        });
      });
    }
    fullGridModal.classList.add('open');
  }

  function closeFullGridModal() {
    if (fullGridModal) fullGridModal.classList.remove('open');
  }

  function openZoomModal() {
    if (!diagramZoomModal || !activeEquipment) return;
    const zoomImg = document.getElementById('zoomModalImg');
    const zoomTitle = document.getElementById('zoomModalTitle');
    if (zoomImg) {
      zoomImg.src = activeEquipment.image;
      zoomImg.alt = `${activeEquipment.name} Diagram Full Size`;
    }
    if (zoomTitle) zoomTitle.textContent = `${activeEquipment.name} - Diagram Schematic`;
    diagramZoomModal.classList.add('open');
  }

  function closeZoomModal() {
    if (diagramZoomModal) diagramZoomModal.classList.remove('open');
  }

  if (btnOpenFullGrid) btnOpenFullGrid.addEventListener('click', openFullGridModal);
  const closeFullGridBtn = document.getElementById('closeFullGridModalBtn');
  const dismissFullGridBtn = document.getElementById('dismissFullGridModalBtn');
  if (closeFullGridBtn) closeFullGridBtn.addEventListener('click', closeFullGridModal);
  if (dismissFullGridBtn) dismissFullGridBtn.addEventListener('click', closeFullGridModal);

  const closeZoomModalBtn = document.getElementById('closeZoomModalBtn');
  const dismissZoomModalBtn = document.getElementById('dismissZoomModalBtn');
  if (closeZoomModalBtn) closeZoomModalBtn.addEventListener('click', closeZoomModal);
  if (dismissZoomModalBtn) dismissZoomModalBtn.addEventListener('click', closeZoomModal);

  if (fullGridModal) {
    fullGridModal.addEventListener('click', (e) => {
      if (e.target === fullGridModal) closeFullGridModal();
    });
  }
  if (diagramZoomModal) {
    diagramZoomModal.addEventListener('click', (e) => {
      if (e.target === diagramZoomModal) closeZoomModal();
    });
  }

    // ----------------------------------------------------------------------------
  // 9B. SCIENTIFIC DIAGRAM LIBRARY (30 MSc Biotechnology Diagrams)
  // ----------------------------------------------------------------------------
  let activeDiagramCategory = 'All';
  let activeDiagramSearch = '';
  let showOnlyBookmarkedDiagrams = false;
  let activeDiagram = null;
  let currentDiagramZoom = 1.0;

  function getBookmarkedDiagramIds() {
    try {
      const stored = localStorage.getItem('biobuddy_bookmarked_diagrams');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  function isDiagramBookmarked(id) {
    return getBookmarkedDiagramIds().includes(id);
  }

  function toggleDiagramBookmark(id) {
    let list = getBookmarkedDiagramIds();
    const isBookmarked = list.includes(id);
    if (isBookmarked) {
      list = list.filter((item) => item !== id);
      showToast('Removed diagram from bookmarks', '🗑️');
    } else {
      list.push(id);
      showToast('Saved diagram to bookmarks! ⭐', '⭐');
    }
    try {
      localStorage.setItem('biobuddy_bookmarked_diagrams', JSON.stringify(list));
    } catch (e) {}
    updateBookmarkFilterButton();
    return !isBookmarked;
  }

  function updateBookmarkFilterButton() {
    const count = getBookmarkedDiagramIds().length;
    const label = document.getElementById('bookmarkFilterLabel');
    if (label) {
      label.textContent = `Bookmarks (${count})`;
    }
    const icon = document.getElementById('bookmarkFilterIcon');
    if (icon) {
      icon.innerHTML = (window.BioBuddyIcons) ? window.BioBuddyIcons.get('star', { size: 14, className: count > 0 ? 'text-amber' : '' }) : (count > 0 ? '★' : '☆');
    }
    const btn = document.getElementById('btnToggleBookmarkedDiagrams');
    if (btn) {
      if (showOnlyBookmarkedDiagrams) {
        btn.classList.add('active');
        btn.style.borderColor = 'var(--color-primary)';
        btn.style.color = 'var(--color-primary)';
      } else {
        btn.classList.remove('active');
        btn.style.borderColor = '';
        btn.style.color = '';
      }
    }
  }

  const btnToggleBookmarked = document.getElementById('btnToggleBookmarkedDiagrams');
  if (btnToggleBookmarked) {
    btnToggleBookmarked.addEventListener('click', () => {
      showOnlyBookmarkedDiagrams = !showOnlyBookmarkedDiagrams;
      updateBookmarkFilterButton();
      renderDiagramsGrid();
    });
  }

  function renderDiagramCategoryTabs() {
    const tabsContainer = document.getElementById('diagramCategoryTabs');
    if (!tabsContainer || tabsContainer.children.length > 0) {
      updateBookmarkFilterButton();
      return;
    }

    updateBookmarkFilterButton();

    diagramCategories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `category-tab-btn ${cat === activeDiagramCategory ? 'active' : ''}`;
      const count = cat === 'All'
        ? diagramsData.length
        : diagramsData.filter((d) => d.category === cat).length;
      btn.textContent = `${cat} (${count})`;
      btn.addEventListener('click', () => {
        activeDiagramCategory = cat;
        showOnlyBookmarkedDiagrams = false;
        updateBookmarkFilterButton();
        tabsContainer.querySelectorAll('.category-tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderDiagramsGrid();
      });
      tabsContainer.appendChild(btn);
    });
  }

  function renderDiagramsGrid() {
    const gridContainer = document.getElementById('diagramsGrid');
    if (!gridContainer) return;
    gridContainer.innerHTML = '';

    const query = (activeDiagramSearch || '').toLowerCase().trim();
    const bookmarkedIds = getBookmarkedDiagramIds();

    const filtered = diagramsData.filter((item) => {
      if (showOnlyBookmarkedDiagrams && !bookmarkedIds.includes(item.id)) {
        return false;
      }
      const matchCat = activeDiagramCategory === 'All' || item.category === activeDiagramCategory;
      if (!matchCat) return false;
      if (!query) return true;

      const titleMatch = (item.title || '').toLowerCase().includes(query);
      const catMatch = (item.category || '').toLowerCase().includes(query);
      const overviewMatch = (item.overview || item.description || '').toLowerCase().includes(query);
      const keywordsMatch = Array.isArray(item.keywords) && item.keywords.some((k) => (k || '').toLowerCase().includes(query));
      const componentsMatch = Array.isArray(item.components) && item.components.some((c) =>
        (c.name || '').toLowerCase().includes(query) || (c.function || '').toLowerCase().includes(query)
      );

      return titleMatch || catMatch || overviewMatch || keywordsMatch || componentsMatch;
    });

    // Results Bar
    const resultsBar = document.createElement('div');
    resultsBar.className = 'catalog-results-bar';
    const isFiltered = activeDiagramCategory !== 'All' || query !== '' || showOnlyBookmarkedDiagrams;
    const catLabel = showOnlyBookmarkedDiagrams
      ? 'Bookmarked Diagrams'
      : (activeDiagramCategory === 'All' ? 'all categories' : `“${activeDiagramCategory}”`);
    const searchLabel = query ? ` matching “${activeDiagramSearch}”` : '';
    resultsBar.innerHTML = `
      <span class="catalog-results-count">Showing <strong>${filtered.length}</strong> of <strong>${diagramsData.length}</strong> scientific diagrams in ${catLabel}${searchLabel}</span>
      ${isFiltered ? '<button type="button" class="btn-clear-search" id="btnClearDiagramFilters"><i data-lucide="x" class="btn-icon"></i> Clear Filters</button>' : ''}
    `;
    gridContainer.appendChild(resultsBar);

    if (isFiltered) {
      const clearBtn = resultsBar.querySelector('#btnClearDiagramFilters');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          activeDiagramCategory = 'All';
          activeDiagramSearch = '';
          showOnlyBookmarkedDiagrams = false;
          updateBookmarkFilterButton();
          const searchInput = document.getElementById('diagramsSearchInput');
          if (searchInput) searchInput.value = '';
          const tabsContainer = document.getElementById('diagramCategoryTabs');
          if (tabsContainer) {
            tabsContainer.querySelectorAll('.category-tab-btn').forEach((b, idx) => {
              if (idx === 0) b.classList.add('active');
              else b.classList.remove('active');
            });
          }
          renderDiagramsGrid();
        });
      }
    }

    if (filtered.length === 0) {
      const emptyCard = document.createElement('div');
      emptyCard.style.cssText = 'grid-column: 1/-1; padding: 3rem 1.5rem; text-align: center; color: var(--text-muted); background: var(--bg-surface); border: 1px dashed var(--border-color); border-radius: var(--radius-lg);';
      emptyCard.innerHTML = `
        <span style="display:flex; justify-content:center; margin-bottom:0.75rem;"><i data-lucide="layers" style="width:36px; height:36px; color:var(--text-muted);"></i></span>
        <p style="font-size:1.15rem; font-weight:700; color:var(--text-main);">No scientific diagrams matched your search</p>
        <p style="font-size:0.88rem; margin:0.35rem 0 1.25rem; color:var(--text-secondary);">Try a broader scientific keyword (e.g. “CRISPR”, “Polymerase”, “Glycolysis”, “T-cell”, “Chemostat”) or clear active category filters.</p>
        <button type="button" class="btn-full-grid-view" id="emptyResetDiagramFiltersBtn">Reset Filters &amp; Show All ${window.BIOBUDDY_DIAGRAMS ? window.BIOBUDDY_DIAGRAMS.length : 56} Diagrams</button>
      `;
      gridContainer.appendChild(emptyCard);
      const resetBtn = emptyCard.querySelector('#emptyResetDiagramFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeDiagramCategory = 'All';
          activeDiagramSearch = '';
          showOnlyBookmarkedDiagrams = false;
          updateBookmarkFilterButton();
          const searchInput = document.getElementById('diagramsSearchInput');
          if (searchInput) searchInput.value = '';
          const tabsContainer = document.getElementById('diagramCategoryTabs');
          if (tabsContainer) {
            tabsContainer.querySelectorAll('.category-tab-btn').forEach((b, idx) => {
              if (idx === 0) b.classList.add('active');
              else b.classList.remove('active');
            });
          }
          renderDiagramsGrid();
        });
      }
      return;
    }

    filtered.forEach((item, idx) => {
      const card = document.createElement('article');
      card.className = 'diagram-card';
      const isBookmarked = isDiagramBookmarked(item.id);
      const componentsCount = (item.components || []).length;
      const keywordsSlice = (item.keywords || []).slice(0, 3);

      card.innerHTML = `
        <div class="diagram-card-preview" title="Click to inspect diagram">
          ${item.image ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" style="width:100%; height:100%; object-fit:contain; background:#ffffff; border-radius:8px;">` : (item.svg || '<div style="color:var(--text-muted);">Preview</div>')}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.4rem; gap:0.5rem;">
          <div style="display:flex; align-items:center; gap:0.4rem;">
            <span class="catalog-cat-badge"><i data-lucide="layers" class="btn-icon"></i> ${escapeHtml(item.category)}</span>
            <span class="equipment-item-num">#${item.number || (idx + 1)}</span>
          </div>
          <button type="button" class="card-bookmark-btn" data-diagram-id="${item.id}" title="${isBookmarked ? 'Remove bookmark' : 'Add to bookmarks'}" style="background:none; border:none; cursor:pointer; padding:0.2rem; display:flex; align-items:center;">
            ${window.BioBuddyIcons ? window.BioBuddyIcons.get('star', { size: 16, className: isBookmarked ? 'text-amber' : 'text-muted' }) : (isBookmarked ? '★' : '☆')}
          </button>
        </div>
        <h3 class="diagram-card-title">${escapeHtml(item.title)}</h3>
        <p class="diagram-card-desc" style="display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden;">
          ${escapeHtml(item.overview || item.description || '')}
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:0.35rem; margin:0.75rem 0;">
          ${keywordsSlice.map((k) => `<span class="equipment-technique-tag" style="font-size:0.7rem;"><i data-lucide="tag" class="btn-icon"></i> ${escapeHtml(k)}</span>`).join('')}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-color); padding-top:0.75rem; margin-top:auto;">
          <span style="font-size:0.75rem; font-weight:700; color:var(--text-muted); display:inline-flex; align-items:center; gap:0.3rem;"><i data-lucide="layers" class="btn-icon"></i> ${componentsCount} Components • 5 MCQs</span>
          <span class="equipment-explore-link" style="color:var(--color-primary); font-weight:700; font-size:0.82rem;">Inspect Diagram &rarr;</span>
        </div>
      `;

      const bookmarkBtn = card.querySelector('.card-bookmark-btn');
      if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const newState = toggleDiagramBookmark(item.id);
          bookmarkBtn.innerHTML = (window.BioBuddyIcons) ? window.BioBuddyIcons.get('star', { size: 16, className: newState ? 'text-amber' : 'text-muted' }) : (newState ? '★' : '☆');
          bookmarkBtn.title = newState ? 'Remove bookmark' : 'Add to bookmarks';
          if (showOnlyBookmarkedDiagrams) {
            renderDiagramsGrid();
          }
        });
      }

      card.addEventListener('click', () => {
        switchView('diagramDetail', item);
      });

      gridContainer.appendChild(card);
    });
  }

  const diagramsSearchInput = document.getElementById('diagramsSearchInput');
  if (diagramsSearchInput) {
    diagramsSearchInput.addEventListener('input', (e) => {
      activeDiagramSearch = e.target.value.trim();
      renderDiagramsGrid();
    });
  }

  function renderDiagramDetail(item) {
    activeDiagram = item;
    const container = document.getElementById('diagramDetailContainer');
    if (!container) return;

    if (breadcrumbCurrent) breadcrumbCurrent.textContent = item.title;

    // Deep link hash update
    if (window.location.hash !== `#diagrams/${item.id}`) {
      window.history.pushState(null, '', `#diagrams/${item.id}`);
    }

    currentDiagramZoom = 1.0;

    // Top action bar bookmark button
    const topActions = document.getElementById('diagramDetailTopActions');
    if (topActions) {
      const isBookmarked = isDiagramBookmarked(item.id);
      topActions.innerHTML = `
        <button type="button" class="studio-tool-btn" id="btnDetailBookmarkToggle" style="cursor:pointer;">
          <span id="detailBookmarkIcon">${window.BioBuddyIcons ? window.BioBuddyIcons.get('star', { size: 14, className: isBookmarked ? 'text-amber' : '' }) : (isBookmarked ? '★' : '☆')}</span>
          <span id="detailBookmarkText">${isBookmarked ? 'Bookmarked' : 'Bookmark Diagram'}</span>
        </button>
        <button type="button" class="studio-tool-btn" id="btnDetailAskAi" style="cursor:pointer; color:var(--color-primary);">
          <i data-lucide="bot" class="btn-icon"></i> Ask AI Tutor
        </button>
      `;

      const detailBookmarkBtn = topActions.querySelector('#btnDetailBookmarkToggle');
      if (detailBookmarkBtn) {
        detailBookmarkBtn.addEventListener('click', () => {
          const nowBookmarked = toggleDiagramBookmark(item.id);
          const icon = document.getElementById('detailBookmarkIcon');
          const text = document.getElementById('detailBookmarkText');
          if (icon) icon.innerHTML = window.BioBuddyIcons ? window.BioBuddyIcons.get('star', { size: 14, className: nowBookmarked ? 'text-amber' : '' }) : (nowBookmarked ? '★' : '☆');
          if (text) text.textContent = nowBookmarked ? 'Bookmarked' : 'Bookmark Diagram';
        });
      }

      const detailAskAiBtn = topActions.querySelector('#btnDetailAskAi');
      if (detailAskAiBtn) {
        detailAskAiBtn.addEventListener('click', () => {
          switchView('askAi');
          const aiInput = document.getElementById('aiChatInput') || document.getElementById('aiInputText');
          if (aiInput) {
            aiInput.value = `Explain the molecular mechanism, component functions, exam facts, and typical viva questions for "${item.title}" in detail.`;
            aiInput.focus();
          }
        });
      }
    }

    const components = item.components || [];
    const mechanism = item.mechanism || [];
    const keyFacts = item.keyFacts || item.educationalNotes || [];
    const mistakes = item.commonMistakes || [];
    const mcqs = item.mcqs || [];
    const viva = item.vivaQuestions || [];

    const currentIndex = diagramsData.findIndex((d) => d.id === item.id);
    const prevDiagram = currentIndex > 0 ? diagramsData[currentIndex - 1] : null;
    const nextDiagram = currentIndex < diagramsData.length - 1 ? diagramsData[currentIndex + 1] : null;

    container.innerHTML = `
      <!-- Header Banner -->
      <div class="equipment-detail-header-card" style="margin-bottom:1.25rem;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <div style="display:flex; align-items:center; gap:0.5rem; margin-bottom:0.5rem; flex-wrap:wrap;">
              <span class="catalog-cat-badge"><i data-lucide="layers" class="btn-icon"></i> ${escapeHtml(item.category)}</span>
              <span class="equipment-item-num">Item ${item.number || (currentIndex + 1)} of ${(window.BIOBUDDY_DIAGRAMS ? window.BIOBUDDY_DIAGRAMS.length : 56)}</span>
              <span class="equipment-badge-verified"><i data-lucide="check-circle-2" class="btn-icon"></i> MSc Peer-Reviewed Curriculum</span>
            </div>
            <h1 style="font-size:1.65rem; font-weight:800; color:var(--text-main); line-height:1.3; margin:0 0 0.5rem;">
              ${escapeHtml(item.title)}
            </h1>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            ${prevDiagram ? `<button type="button" class="btn-sm" id="btnPrevDiagram" style="padding:0.45rem 0.85rem; font-size:0.8rem;">&larr; Prev: ${escapeHtml(prevDiagram.title.slice(0, 18))}...</button>` : ''}
            ${nextDiagram ? `<button type="button" class="btn-sm" id="btnNextDiagram" style="padding:0.45rem 0.85rem; font-size:0.8rem;">Next: ${escapeHtml(nextDiagram.title.slice(0, 18))}... &rarr;</button>` : ''}
          </div>
        </div>

        <!-- Quick Jump Navigation -->
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:1rem; padding-top:0.75rem; border-top:1px solid var(--border-color);">
          <a href="#section-vector-stage" class="rf-preset-btn" style="font-size:0.78rem;"><i data-lucide="zoom-in" class="btn-icon"></i> Vector Diagram</a>
          <a href="#section-components" class="rf-preset-btn" style="font-size:0.78rem;"><i data-lucide="layers" class="btn-icon"></i> Components (${components.length})</a>
          <a href="#section-mechanism" class="rf-preset-btn" style="font-size:0.78rem;"><i data-lucide="cog" class="btn-icon"></i> Mechanism (${mechanism.length} Steps)</a>
          <a href="#section-exam-facts" class="rf-preset-btn" style="font-size:0.78rem;"><i data-lucide="clipboard-check" class="btn-icon"></i> Exam Facts (${keyFacts.length})</a>
          <a href="#section-mistakes" class="rf-preset-btn" style="font-size:0.78rem;"><i data-lucide="alert-triangle" class="btn-icon"></i> Common Mistakes (${mistakes.length})</a>
          <a href="#section-mcqs" class="rf-preset-btn" style="font-size:0.78rem; color:var(--color-primary); font-weight:700;"><i data-lucide="help-circle" class="btn-icon"></i> 5 MCQs</a>
          <a href="#section-viva" class="rf-preset-btn" style="font-size:0.78rem; color:#10b981; font-weight:700;"><i data-lucide="mic" class="btn-icon"></i> Viva Voce (2 Q&amp;A)</a>
        </div>
      </div>

      <!-- 1. Interactive SVG Vector Stage -->
      <section id="section-vector-stage" class="diagram-studio-card">
        <div class="diagram-studio-toolbar">
          <div class="toolbar-left">
            <span class="studio-status-badge">
              <i data-lucide="activity" class="btn-icon"></i> Inline Vector SVG • Infinite Scalability
            </span>
          </div>
          <div class="toolbar-right">
            <button type="button" class="studio-tool-btn" id="btnDiagZoomOut" title="Zoom Out">
              <i data-lucide="zoom-out" class="btn-icon"></i> Zoom Out
            </button>
            <span class="studio-zoom-display" id="diagZoomDisplay">100%</span>
            <button type="button" class="studio-tool-btn" id="btnDiagZoomIn" title="Zoom In">
              <i data-lucide="zoom-in" class="btn-icon"></i> Zoom In
            </button>
            <button type="button" class="studio-tool-btn" id="btnDiagZoomReset" title="Reset to 100%">
              <i data-lucide="rotate-ccw" class="btn-icon"></i> Reset
            </button>
          </div>
        </div>
        <div class="diagram-viewport" id="diagViewport">
          <div class="diagram-svg-stage" id="diagSvgStage">
            ${item.image ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" style="max-width:100%; max-height:100%; object-fit:contain; background:#ffffff; border-radius:10px; padding:0.5rem;">` : item.svg}
          </div>
        </div>
        <div class="diagram-caption-hint" style="padding:0.75rem 1.25rem; font-size:0.8rem; color:var(--text-muted); background:var(--bg-subtle); border-top:1px solid var(--border-color);">
          <i data-lucide="lightbulb" class="btn-icon"></i> Tip: Use the zoom controls above or scroll within the viewport to inspect fine molecular labels, reaction arrows, and chemical groups.${item.attribution ? ` <span style="display:block; margin-top:0.35rem; font-weight:600;">${escapeHtml(item.attribution)}</span>` : ''}
        </div>
      </section>

      <!-- 2. Academic Overview -->
      <section style="margin-top:1.5rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:1.5rem;">
        <h2 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin:0 0 0.6rem; display:flex; align-items:center; gap:0.5rem;">
          <i data-lucide="book-open" class="title-icon"></i> Academic Overview &amp; Curriculum Significance
        </h2>
        <p style="font-size:0.92rem; color:var(--text-secondary); line-height:1.65; margin:0;">
          ${escapeHtml(item.overview || item.description || '')}
        </p>
      </section>

      <!-- 3. Key Components Breakdown -->
      <section id="section-components" style="margin-top:1.5rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:1.5rem;">
        <h2 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin:0 0 1rem; display:flex; align-items:center; gap:0.5rem;">
          <i data-lucide="layers" class="title-icon"></i> Major Anatomical &amp; Molecular Components (${components.length})
        </h2>
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:1rem;">
          ${components.map((c) => `
            <div style="background:var(--bg-app); border:1px solid var(--border-color); border-left:3px solid var(--color-primary); border-radius:var(--radius-md); padding:0.9rem;">
              <h4 style="font-size:0.95rem; font-weight:700; color:var(--text-main); margin:0 0 0.35rem;">
                ${escapeHtml(c.name)}
              </h4>
              <p style="font-size:0.84rem; color:var(--text-secondary); line-height:1.5; margin:0;">
                ${escapeHtml(c.function)}
              </p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 4. Step-by-Step Mechanism / Process Flow -->
      <section id="section-mechanism" style="margin-top:1.5rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:1.5rem;">
        <h2 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin:0 0 1rem; display:flex; align-items:center; gap:0.5rem;">
          <i data-lucide="cog" class="title-icon"></i> Step-by-Step Biochemical Mechanism &amp; Process Sequence
        </h2>
        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          ${mechanism.map((stepText, sIdx) => `
            <div style="display:flex; align-items:flex-start; gap:0.85rem; background:var(--bg-app); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:0.85rem 1rem;">
              <span style="display:inline-flex; align-items:center; justify-content:center; width:26px; height:26px; border-radius:50%; background:var(--color-primary); color:#ffffff; font-size:0.8rem; font-weight:800; flex-shrink:0;">
                ${sIdx + 1}
              </span>
              <p style="font-size:0.88rem; color:var(--text-secondary); line-height:1.55; margin:0;">
                ${escapeHtml(stepText)}
              </p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 5. Key Facts for Examinations -->
      <section id="section-exam-facts" style="margin-top:1.5rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:1.5rem;">
        <h2 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin:0 0 1rem; display:flex; align-items:center; gap:0.5rem;">
          <i data-lucide="clipboard-check" class="title-icon"></i> High-Yield Examination Facts &amp; Quantitative Parameters
        </h2>
        <div style="display:flex; flex-direction:column; gap:0.6rem;">
          ${keyFacts.map((fact) => `
            <div style="display:flex; align-items:flex-start; gap:0.75rem; background:rgba(14,165,233,0.08); border:1px solid rgba(14,165,233,0.25); border-radius:var(--radius-md); padding:0.8rem 1rem;">
              <i data-lucide="lightbulb" class="btn-icon" style="color:var(--color-primary);"></i>
              <p style="font-size:0.86rem; color:var(--text-main); line-height:1.5; margin:0;">
                ${window.BioBuddyScientific ? window.BioBuddyScientific.formatText(fact, { escapeHtml: true }) : escapeHtml(fact)}
              </p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 6. Common Student Mistakes & Traps -->
      <section id="section-mistakes" style="margin-top:1.5rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:1.5rem;">
        <h2 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin:0 0 1rem; display:flex; align-items:center; gap:0.5rem;">
          <i data-lucide="alert-triangle" class="title-icon"></i> Common Student Misconceptions &amp; Exam Traps
        </h2>
        <div style="display:flex; flex-direction:column; gap:0.6rem;">
          ${mistakes.map((mistake) => `
            <div style="display:flex; align-items:flex-start; gap:0.75rem; background:rgba(239,68,68,0.08); border:1px solid rgba(239,68,68,0.25); border-radius:var(--radius-md); padding:0.8rem 1rem;">
              <i data-lucide="shield-alert" class="btn-icon" style="color:#ef4444;"></i>
              <p style="font-size:0.86rem; color:var(--text-main); line-height:1.5; margin:0;">
                ${window.BioBuddyScientific ? window.BioBuddyScientific.formatText(mistake, { escapeHtml: true }) : escapeHtml(mistake)}
              </p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 7. Interactive 5 Multiple-Choice Questions (MCQs) -->
      <section id="section-mcqs" style="margin-top:1.5rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:1.5rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
          <div>
            <h2 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin:0 0 0.25rem; display:flex; align-items:center; gap:0.5rem;">
              <i data-lucide="help-circle" class="title-icon"></i> Knowledge Verification MCQs (5 Questions)
            </h2>
            <p style="font-size:0.82rem; color:var(--text-muted); margin:0;">Test your understanding. Earn +15 points for every correct answer!</p>
          </div>
          <span style="font-size:0.82rem; font-weight:700; color:var(--color-primary); background:var(--color-primary-light); padding:0.3rem 0.65rem; border-radius:var(--radius-full);">
            Instant Academic Explanations
          </span>
        </div>

        <div style="display:flex; flex-direction:column; gap:1.25rem;">
          ${mcqs.map((mcq, qIdx) => `
            <div class="mcq-card" data-mcq-index="${qIdx}">
              <div class="mcq-question">
                <strong>Q${qIdx + 1}:</strong> ${window.BioBuddyScientific ? window.BioBuddyScientific.formatText(mcq.question, { escapeHtml: true }) : escapeHtml(mcq.question)}
              </div>
              <div class="mcq-options">
                ${mcq.options.map((opt, oIdx) => `
                  <button type="button" class="mcq-option-btn" data-q-idx="${qIdx}" data-opt-idx="${oIdx}">
                    <span style="font-weight:700; margin-right:0.35rem;">${['A', 'B', 'C', 'D'][oIdx]}.</span> ${window.BioBuddyScientific ? window.BioBuddyScientific.formatText(opt, { escapeHtml: true }) : escapeHtml(opt)}
                  </button>
                `).join('')}
              </div>
              <div class="mcq-explanation" id="mcqExpl-${qIdx}">
                <strong>Explanation:</strong> ${window.BioBuddyScientific ? window.BioBuddyScientific.formatText(mcq.explanation, { escapeHtml: true }) : escapeHtml(mcq.explanation)}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 8. University Viva Voce Examination Questions (2 Q&A) -->
      <section id="section-viva" style="margin-top:1.5rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:1.5rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
          <div>
            <h2 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin:0 0 0.25rem; display:flex; align-items:center; gap:0.5rem;">
              <i data-lucide="mic" class="title-icon"></i> University Viva Voce Defense Questions (2 Questions)
            </h2>
            <p style="font-size:0.82rem; color:var(--text-muted); margin:0;">In-depth practical examination and oral defense model responses.</p>
          </div>
        </div>

        <div class="viva-list">
          ${viva.map((v, vIdx) => `
            <div class="viva-card">
              <div class="viva-question-row" data-viva-toggle="${vIdx}">
                <div style="flex:1;">
                  <span class="catalog-cat-badge" style="font-size:0.7rem; margin-bottom:0.3rem;">Viva Question ${vIdx + 1}</span>
                  <div class="viva-q-title">${window.BioBuddyScientific ? window.BioBuddyScientific.formatText(v.question, { escapeHtml: true }) : escapeHtml(v.question)}</div>
                </div>
                <button type="button" class="eq-viva-toggle-btn" style="padding:0.3rem 0.65rem; font-size:0.75rem; flex-shrink:0;">
                  Reveal Answer <i data-lucide="eye" class="btn-icon-right"></i>
                </button>
              </div>
              <div class="eq-viva-a-wrapper hidden" id="diagVivaAns-${vIdx}" style="margin-top:0.75rem;">
                <div class="eq-viva-a" style="font-size:0.88rem; line-height:1.65; color:var(--text-secondary); background:var(--bg-app); padding:1rem; border-radius:var(--radius-md); border-left:3px solid #10b981;">
                  <strong style="color:var(--text-main);">Model Academic Answer:</strong><br>${window.BioBuddyScientific ? window.BioBuddyScientific.formatText(v.answer, { escapeHtml: true }) : escapeHtml(v.answer)}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;

    // Hook Zoom Controls
    const zoomStage = document.getElementById('diagSvgStage');
    const zoomDisplay = document.getElementById('diagZoomDisplay');
    const btnZoomIn = document.getElementById('btnDiagZoomIn');
    const btnZoomOut = document.getElementById('btnDiagZoomOut');
    const btnZoomReset = document.getElementById('btnDiagZoomReset');

    function applyZoom(newZoom) {
      currentDiagramZoom = Math.max(0.6, Math.min(2.5, newZoom));
      if (zoomStage) {
        zoomStage.style.transform = `scale(${currentDiagramZoom})`;
      }
      if (zoomDisplay) {
        zoomDisplay.textContent = `${Math.round(currentDiagramZoom * 100)}%`;
      }
    }

    if (btnZoomIn) btnZoomIn.addEventListener('click', () => applyZoom(currentDiagramZoom + 0.25));
    if (btnZoomOut) btnZoomOut.addEventListener('click', () => applyZoom(currentDiagramZoom - 0.25));
    if (btnZoomReset) btnZoomReset.addEventListener('click', () => applyZoom(1.0));

    // Hook MCQ clicks
    container.querySelectorAll('.mcq-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = parseInt(btn.getAttribute('data-q-idx'), 10);
        const optIdx = parseInt(btn.getAttribute('data-opt-idx'), 10);
        const questionObj = mcqs[qIdx];
        if (!questionObj) return;

        const parentCard = btn.closest('.mcq-card');
        if (!parentCard || parentCard.classList.contains('answered')) return;

        parentCard.classList.add('answered');

        const allOptionBtns = parentCard.querySelectorAll('.mcq-option-btn');
        allOptionBtns.forEach((b) => b.disabled = true);

        const isCorrect = optIdx === questionObj.answerIndex;
        if (isCorrect) {
          btn.classList.add('selected-correct');
          showToast('Correct! +15 Points awarded 🎉', '🏆');
          if (gamification && typeof gamification.awardPoints === 'function') {
            gamification.awardPoints(15, 'Diagram Quiz');
            refreshTopbarProfile();
          }
        } else {
          btn.classList.add('selected-wrong');
          const correctBtn = allOptionBtns[questionObj.answerIndex];
          if (correctBtn) correctBtn.classList.add('selected-correct');
          showToast('Incorrect. Study the explanation below.', 'ℹ️');
        }

        const expl = document.getElementById(`mcqExpl-${qIdx}`);
        if (expl) expl.classList.add('show');
      });
    });

    // Hook Viva Reveal Toggles
    container.querySelectorAll('.viva-question-row').forEach((row) => {
      row.addEventListener('click', () => {
        const vIdx = row.getAttribute('data-viva-toggle');
        const ansWrapper = document.getElementById(`diagVivaAns-${vIdx}`);
        const btn = row.querySelector('.eq-viva-toggle-btn');
        if (ansWrapper) {
          const isHidden = ansWrapper.classList.toggle('hidden');
          if (btn) { btn.innerHTML = isHidden ? 'Reveal Answer <i data-lucide="eye" class="btn-icon-right"></i>' : 'Hide Answer <i data-lucide="eye-off" class="btn-icon-right"></i>'; if (window.BioBuddyIcons) window.BioBuddyIcons.render(btn); }
        }
      });
    });

    // Prev/Next buttons
    const btnPrev = document.getElementById('btnPrevDiagram');
    if (btnPrev && prevDiagram) {
      btnPrev.addEventListener('click', () => switchView('diagramDetail', prevDiagram));
    }
    const btnNext = document.getElementById('btnNextDiagram');
    if (btnNext && nextDiagram) {
      btnNext.addEventListener('click', () => switchView('diagramDetail', nextDiagram));
    }
  }

  // ----------------------------------------------------------------------------
  // 10. SUBJECT-WISE QUESTION BANK & EXAM SIMULATOR
  // ----------------------------------------------------------------------------
  function renderQuestionBank() {
    const container = document.getElementById('qbankGrid') || document.getElementById('qbankGridContainer');
    const categoryTabsContainer = document.getElementById('qbankCategoryTabs') || document.getElementById('qbankCategoryTabsContainer');
    if (!container || !questionBankService) return;

    if (categoryTabsContainer && categoryTabsContainer.children.length === 0) {
      const cats = ['All', 'Core Molecular & Cellular', 'Applied & Industrial', 'Microbial & Systems', 'Medical & Healthcare', 'Computational & Bioethics'];
      categoryTabsContainer.innerHTML = '';
      cats.forEach((cat) => {
        const btn = document.createElement('button');
        btn.className = `category-tab-btn ${cat === activeQbankCategory ? 'active' : ''}`;
        btn.textContent = cat;
        btn.setAttribute('type', 'button');
        btn.addEventListener('click', () => {
          activeQbankCategory = cat;
          categoryTabsContainer.querySelectorAll('.category-tab-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderQuestionBankCards();
        });
        categoryTabsContainer.appendChild(btn);
      });
    }

    renderQuestionBankCards();
  }

  function renderQuestionBankCards() {
    const container = document.getElementById('qbankGrid') || document.getElementById('qbankGridContainer');
    if (!container || !questionBankService) return;
    container.innerHTML = '';

    const subjects = questionBankService.getSubjects();

    const filtered = subjects.filter((subj) => {
      const matchCat = activeQbankCategory === 'All' || subj.category === activeQbankCategory;
      const matchSearch =
        activeQbankSearch === '' ||
        subj.name.toLowerCase().includes(activeQbankSearch.toLowerCase()) ||
        subj.description.toLowerCase().includes(activeQbankSearch.toLowerCase());
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column:1/-1; padding:3rem; text-align:center; color:var(--text-muted); background:var(--bg-surface); border:1px dashed var(--border-color); border-radius:var(--radius-lg);">
          <p style="font-size:1.15rem; font-weight:700;">No subjects match your search</p>
          <p style="font-size:0.85rem; margin-top:0.35rem;">Try adjusting category filters or searching for a different keyword.</p>
        </div>
      `;
      return;
    }

    filtered.forEach((subj) => {
      const count = questionBankService.getQuestionCount(subj.id);
      const isReady = count >= 100;

      const card = document.createElement('article');
      card.className = 'qbank-card';
      card.innerHTML = `
        <div class="qbank-card-header">
          <div class="qbank-card-icon">${(window.BioBuddyIcons && typeof window.BioBuddyIcons.get === 'function') ? window.BioBuddyIcons.get(subj.icon || 'dna', { size: 24 }) : subj.icon}</div>
          <span class="${count > 0 ? 'qbank-badge-ready' : 'qbank-badge-pending'}">
            ${isReady ? '<i data-lucide="check-circle-2" class="btn-icon"></i> 100 MCQs Ready' : (count > 0 ? `<i data-lucide="sparkles" class="btn-icon"></i> ${count} MCQs Pack` : 'In Development')}
          </span>
        </div>
        <h3 class="qbank-card-title">${subj.name}</h3>
        <p class="qbank-card-desc">${subj.description}</p>
        <div class="qbank-card-footer">
          <span class="qbank-count-indicator">
            <i data-lucide="book-open" class="btn-icon"></i> ${count > 0 ? `${count} Questions` : 'Curriculum Draft'}
          </span>
          <button type="button" class="qbank-start-btn" ${count === 0 ? 'disabled' : ''}>
            ${count > 0 ? 'Start Practice &rarr;' : 'Coming Soon'}
          </button>
        </div>
      `;

      const startBtn = card.querySelector('.qbank-start-btn');
      if (startBtn && count > 0) {
        startBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          startQuiz(subj.id);
        });
      }

      container.appendChild(card);
    });

    if (window.BioBuddyIcons && typeof window.BioBuddyIcons.render === 'function') {
      window.BioBuddyIcons.render(container);
    }
  }

  const qbankSearchInput = document.getElementById('qbankSearchInput');
  if (qbankSearchInput) {
    qbankSearchInput.addEventListener('input', (e) => {
      activeQbankSearch = e.target.value.trim();
      renderQuestionBankCards();
    });
  }

  let quizTimerInterval = null;
  let activeLeaderboardTab = 'verified';

  async function startQuiz(subjectId, customQuestionsList = null, isRetry = false) {
    if (!window.BioBuddyAuth || !window.BioBuddyAuth.isAuthenticated()) {
      promptProtectedFeatureVerification('quiz');
      return;
    }
    const subj = questionBankService.getSubject(subjectId);
    if (!subj) return;

    if (quizTimerInterval) {
      clearInterval(quizTimerInterval);
      quizTimerInterval = null;
    }

    // Try initiating server-controlled attempt if not a retry
    let serverAttemptData = null;
    if (!customQuestionsList || customQuestionsList.length === 0) {
      try {
        const student = gamification ? gamification.getStudent() : { displayName: 'Student', username: 'student', avatar: '👩‍🔬' };
        const headers = { 'Content-Type': 'application/json' };
        if (window.BioBuddyAuth && typeof window.BioBuddyAuth.getToken === 'function') {
          const t = window.BioBuddyAuth.getToken();
          if (t) headers['Authorization'] = `Bearer ${t}`;
        }
        const res = await fetch('/api/quiz/start', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            mode: 'subject_quiz',
            subjectId: subjectId,
            displayName: student.displayName || 'Alex Chen',
            username: student.username || 'alex_biotech',
            avatar: student.avatar || '👩‍🔬',
            questionCount: 10,
            timeLimitSeconds: 300
          })
        });

        if (res.ok) {
          serverAttemptData = await res.json();
        }
      } catch (err) {
        console.warn('[Quiz] Backend start failed, falling back to local practice:', err.message);
      }
    }

    let questions = [];
    let isServerMode = false;
    let attemptId = null;
    let sessionToken = null;
    let expiresAt = null;

    if (serverAttemptData && serverAttemptData.ok && Array.isArray(serverAttemptData.questions)) {
      isServerMode = true;
      attemptId = serverAttemptData.attemptId;
      sessionToken = serverAttemptData.sessionToken;
      expiresAt = serverAttemptData.expiresAt;
      questions = serverAttemptData.questions;

      try {
        sessionStorage.setItem('biobuddy_active_attempt', JSON.stringify({
          attemptId,
          sessionToken,
          subjectId,
          expiresAt
        }));
      } catch (e) {}
    } else {
      let qs = customQuestionsList && customQuestionsList.length > 0
        ? customQuestionsList
        : questionBankService.getQuestions(subjectId);

      if (qs.length === 0) {
        showToast('No questions currently available for this subject.', '⚠️');
        return;
      }

      if (isRetry) {
        questions = [...qs];
      } else {
        const shuffled = [...qs].sort(() => 0.5 - Math.random());
        questions = shuffled.slice(0, Math.min(10, shuffled.length));
      }
      expiresAt = Date.now() + (300 * 1000);
    }

    quizSession = {
      subjectId: subjectId,
      subjectName: subj.name,
      questions: questions,
      currentIndex: 0,
      score: 0,
      answered: false,
      missedQuestions: [],
      isRetryMode: isRetry,
      isServerMode: isServerMode,
      attemptId: attemptId,
      sessionToken: sessionToken,
      expiresAt: expiresAt,
      startedAt: Date.now(),
      interruptions: 0,
      finished: false,
      claimed: false
    };

    switchView('quiz');

    const badgeEl = document.getElementById('quizSubjectBadge');
    if (badgeEl) badgeEl.textContent = `${subj.name} ${isRetry ? '(Retry Mode)' : ''}`;

    const diffBadge = document.getElementById('quizDifficultyBadge');
    if (diffBadge) diffBadge.textContent = isServerMode ? 'Server Timed & Verified' : 'Practice Mode';

    const verBadge = document.getElementById('quizVerifiedBadge');
    if (verBadge) {
      verBadge.innerHTML = isServerMode ? '<i data-lucide="shield-check" class="btn-icon"></i> Server Timed' : '<i data-lucide="book-open" class="btn-icon"></i> Practice Mode';
      verBadge.style.display = 'inline-flex';
    }

    const interPill = document.getElementById('quizInterruptionPill');
    if (interPill) interPill.style.display = 'none';

    const sumCard = document.getElementById('quizSummaryCard');
    const runnerBody = document.querySelector('.quiz-workspace-card');
    if (sumCard) sumCard.style.display = 'none';
    if (runnerBody) runnerBody.style.display = 'block';

    startQuizTimer();
    loadQuizQuestion(0);
  }

  function startQuizTimer() {
    if (quizTimerInterval) clearInterval(quizTimerInterval);

    const timerEl = document.getElementById('quizServerTimer');
    const timerPill = document.getElementById('quizTimerPill');

    function update() {
      if (!quizSession || quizSession.finished) {
        if (quizTimerInterval) clearInterval(quizTimerInterval);
        return;
      }

      const now = Date.now();
      const remainingMs = Math.max(0, quizSession.expiresAt - now);
      const totalSec = Math.floor(remainingMs / 1000);
      const min = Math.floor(totalSec / 60);
      const sec = totalSec % 60;
      const formatted = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;

      if (timerEl) timerEl.textContent = formatted;

      if (timerPill) {
        if (totalSec <= 30) {
          timerPill.style.borderColor = '#ef4444';
          timerPill.style.color = '#ef4444';
        } else {
          timerPill.style.borderColor = 'rgba(239,68,68,0.25)';
          timerPill.style.color = '#dc2626';
        }
      }

      if (remainingMs <= 0) {
        clearInterval(quizTimerInterval);
        quizTimerInterval = null;
        handleTimeExpired();
      }
    }

    update();
    quizTimerInterval = setInterval(update, 1000);
  }

  function handleTimeExpired() {
    if (!quizSession || quizSession.finished) return;
    showToast('⏱️ Time limit expired for this quiz attempt!', '⏳');
    const optionsContainer = document.getElementById('quizOptionsList');
    if (optionsContainer) {
      optionsContainer.querySelectorAll('.mcq-option-btn').forEach(b => b.disabled = true);
    }
    finishQuiz();
  }

  function loadQuizQuestion(index) {
    if (index >= quizSession.questions.length) {
      finishQuiz();
      return;
    }

    quizSession.currentIndex = index;
    quizSession.answered = false;

    const qObj = quizSession.questions[index];
    const total = quizSession.questions.length;

    // Update Scores & Progress
    const liveScoreEl = document.getElementById('quizLiveScore');
    const curNumEl = document.getElementById('quizCurrentNum');
    const totalNumEl = document.getElementById('quizTotalNum');
    const progressFillEl = document.getElementById('quizProgressFill');

    if (liveScoreEl) liveScoreEl.textContent = quizSession.score;
    if (curNumEl) curNumEl.textContent = index + 1;
    if (totalNumEl) totalNumEl.textContent = total;
    if (progressFillEl) {
      const pct = Math.round(((index + 1) / total) * 100);
      progressFillEl.style.width = `${pct}%`;
    }

    // Topic & Question Text
    const topicEl = document.getElementById('quizTopicTag');
    const qTextEl = document.getElementById('quizQuestionText');
    if (topicEl) topicEl.textContent = qObj.topic || 'Biotechnology Curriculum';
    if (qTextEl) qTextEl.innerHTML = window.BioBuddyScientific ? window.BioBuddyScientific.formatText(qObj.question, { escapeHtml: true }) : escapeHtml(qObj.question);

    // Hide Feedback Banner
    const feedbackBanner = document.getElementById('quizFeedbackBanner');
    if (feedbackBanner) feedbackBanner.style.display = 'none';

    // Hide Next Button
    const nextBtn = document.getElementById('quizNextBtn');
    if (nextBtn) nextBtn.style.display = 'none';

    // Helper text
    const helperNote = document.getElementById('quizHelperNote');
    if (helperNote) helperNote.textContent = 'Select an answer choice to see the instant verified scientific explanation.';

    // Populate Options
    const optionsContainer = document.getElementById('quizOptionsList');
    if (!optionsContainer) return;
    optionsContainer.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];
    qObj.options.forEach((optText, optIdx) => {
      const optBtn = document.createElement('button');
      optBtn.className = 'mcq-option-btn';
      optBtn.setAttribute('type', 'button');
      optBtn.setAttribute('data-idx', optIdx);

      const formattedOpt = window.BioBuddyScientific ? window.BioBuddyScientific.formatText(optText, { escapeHtml: true }) : escapeHtml(optText);
      optBtn.innerHTML = `
        <span class="mcq-option-letter">${letters[optIdx] || optIdx + 1}</span>
        <span class="mcq-option-text">${formattedOpt}</span>
        <span class="mcq-option-status-icon" aria-hidden="true"></span>
      `;

      optBtn.addEventListener('click', () => handleOptionSelection(optIdx));
      optionsContainer.appendChild(optBtn);
    });
  }

  async function handleOptionSelection(selectedIdx) {
    if (quizSession.answered || quizSession.finished) return;
    quizSession.answered = true;

    const optionsContainer = document.getElementById('quizOptionsList');
    const allButtons = optionsContainer.querySelectorAll('.mcq-option-btn');
    allButtons.forEach((btn) => (btn.disabled = true));

    const selectedBtn = allButtons[selectedIdx];
    const qObj = quizSession.questions[quizSession.currentIndex];

    let isCorrect = false;
    let correctOptionIdx = 0;
    let explanationText = '';

    if (quizSession.isServerMode) {
      // Validate on server
      try {
        const headers = { 'Content-Type': 'application/json' };
        if (window.BioBuddyAuth && typeof window.BioBuddyAuth.getToken === 'function') {
          const t = window.BioBuddyAuth.getToken();
          if (t) headers['Authorization'] = `Bearer ${t}`;
        }
        const res = await fetch('/api/quiz/answer', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            attemptId: quizSession.attemptId,
            sessionToken: quizSession.sessionToken,
            questionIndex: quizSession.currentIndex,
            selectedOptionIndex: selectedIdx,
            interruptions: quizSession.interruptions || 0
          })
        });

        const data = await res.json();
        if (data.ok) {
          isCorrect = data.isCorrect;
          correctOptionIdx = data.correctOptionIndex;
          explanationText = data.explanation;
          quizSession.score = data.score;
        } else if (data.error === 'TIME_EXPIRED') {
          handleTimeExpired();
          return;
        } else {
          showToast(data.message || 'Error recording answer.', '⚠️');
          return;
        }
      } catch (err) {
        console.warn('[Quiz] Server answer submission error:', err);
      }
    } else {
      isCorrect = selectedIdx === qObj.correct;
      correctOptionIdx = qObj.correct;
      explanationText = qObj.explanation;
      if (isCorrect) quizSession.score += 1;
    }

    const liveScoreEl = document.getElementById('quizLiveScore');
    if (liveScoreEl) liveScoreEl.textContent = quizSession.score;

    const correctBtn = allButtons[correctOptionIdx];

    if (isCorrect) {
      if (selectedBtn) {
        selectedBtn.classList.add('selected-correct');
        const icon = selectedBtn.querySelector('.mcq-option-status-icon');
        if (icon) { if (window.BioBuddyIcons) icon.innerHTML = window.BioBuddyIcons.get('check', { size: 14 }); else icon.textContent = '✓'; }
      }
    } else {
      if (selectedBtn) {
        selectedBtn.classList.add('selected-wrong');
        const icon = selectedBtn.querySelector('.mcq-option-status-icon');
        if (icon) { if (window.BioBuddyIcons) icon.innerHTML = window.BioBuddyIcons.get('x', { size: 14 }); else icon.textContent = '✕'; }
      }
      if (correctBtn) {
        correctBtn.classList.add('selected-correct');
        const icon = correctBtn.querySelector('.mcq-option-status-icon');
        if (icon) { if (window.BioBuddyIcons) icon.innerHTML = window.BioBuddyIcons.get('check', { size: 14 }); else icon.textContent = '✓'; }
      }

      quizSession.missedQuestions.push({
        questionObj: qObj,
        selectedOptionIdx: selectedIdx,
        correctOptionIdx: correctOptionIdx,
        explanation: explanationText
      });
    }

    // Display Explanation Banner
    const feedbackBanner = document.getElementById('quizFeedbackBanner');
    const feedbackIcon = document.getElementById('feedbackIcon');
    const feedbackTitle = document.getElementById('feedbackTitle');
    const feedbackExplanation = document.getElementById('feedbackExplanation');

    if (feedbackBanner && feedbackExplanation) {
      feedbackBanner.style.display = 'block';
      feedbackBanner.className = `quiz-feedback-banner ${isCorrect ? 'correct' : 'wrong'}`;

      if (feedbackIcon) { if (window.BioBuddyIcons) feedbackIcon.innerHTML = window.BioBuddyIcons.get(isCorrect ? 'check' : 'x', { size: 18 }); else feedbackIcon.textContent = isCorrect ? '✓' : '✕'; }
      if (feedbackTitle) feedbackTitle.textContent = isCorrect ? 'Correct Answer!' : 'Incorrect Answer';

      const letters = ['A', 'B', 'C', 'D'];
      const optText = qObj.options[correctOptionIdx] || '';
      const formattedOpt = window.BioBuddyScientific ? window.BioBuddyScientific.formatText(optText, { escapeHtml: true }) : escapeHtml(optText);
      const formattedExp = window.BioBuddyScientific ? window.BioBuddyScientific.formatText(explanationText || 'Verified scientific curriculum concept.', { escapeHtml: true }) : escapeHtml(explanationText || 'Verified scientific curriculum concept.');
      feedbackExplanation.innerHTML = `
        <p><strong>Correct: (${letters[correctOptionIdx] || correctOptionIdx + 1}) ${formattedOpt}</strong></p>
        <p style="margin-top:0.4rem;">${formattedExp}</p>
      `;
    }

    // Show Next Button
    const nextBtn = document.getElementById('quizNextBtn');
    if (nextBtn) {
      nextBtn.style.display = 'inline-flex';
      nextBtn.onclick = () => loadQuizQuestion(quizSession.currentIndex + 1);
    }
  }

  async function finishQuiz() {
    if (!quizSession || quizSession.finished) return;
    quizSession.finished = true;

    if (quizTimerInterval) {
      clearInterval(quizTimerInterval);
      quizTimerInterval = null;
    }

    const runnerBody = document.querySelector('.quiz-workspace-card');
    const resultsCard = document.getElementById('quizSummaryCard');
    if (runnerBody) runnerBody.style.display = 'none';
    if (!resultsCard) return;

    resultsCard.style.display = 'block';

    const total = quizSession.questions.length;
    const score = quizSession.score;
    const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;
    const ptsEarned = score * 10;
    const durationSeconds = Math.max(1, Math.round((Date.now() - (quizSession.startedAt || Date.now())) / 1000));
    quizSession.durationSeconds = durationSeconds;

    // Update Results Stats
    const sumScore = document.getElementById('sumFinalScore');
    const sumAcc = document.getElementById('sumAccuracyVal');
    const sumPts = document.getElementById('sumPointsEarned');

    if (sumScore) sumScore.textContent = `${score} / ${total}`;
    if (sumAcc) sumAcc.textContent = `${accuracy}%`;
    if (sumPts) sumPts.textContent = `+${ptsEarned}`;

    function updateQuizSyncStatus(status, message) {
      const box = document.getElementById('quizSyncStatusBox');
      if (!box) return;
      if (status === 'loading') {
        box.innerHTML = `
          <div style="display:inline-flex; align-items:center; gap:0.45rem; padding:0.5rem 1rem; border-radius:6px; background:rgba(59,130,246,0.1); color:var(--color-primary); font-size:0.85rem; font-weight:600;">
            <i data-lucide="loader" class="btn-icon spin" style="width:16px; height:16px;"></i>
            <span>${message}</span>
          </div>
        `;
      } else if (status === 'success') {
        box.innerHTML = `
          <div style="display:inline-flex; align-items:center; gap:0.45rem; padding:0.5rem 1rem; border-radius:6px; background:rgba(16,185,129,0.12); color:#059669; font-size:0.85rem; font-weight:600; border:1px solid rgba(16,185,129,0.25);">
            <i data-lucide="shield-check" class="btn-icon" style="width:16px; height:16px;"></i>
            <span>${message}</span>
          </div>
        `;
      } else if (status === 'error') {
        box.innerHTML = `
          <div style="display:inline-flex; align-items:center; gap:0.45rem; padding:0.5rem 1rem; border-radius:6px; background:rgba(239,68,68,0.12); color:#dc2626; font-size:0.85rem; font-weight:600; border:1px solid rgba(239,68,68,0.25);">
            <i data-lucide="alert-circle" class="btn-icon" style="width:16px; height:16px;"></i>
            <span>${message}</span>
          </div>
        `;
      }
      if (window.BioBuddyIcons && typeof window.BioBuddyIcons.render === 'function') {
        window.BioBuddyIcons.render(box);
      }
    }

    // Persist scores and update gamification state
    if (quizSession.isServerMode) {
      updateQuizSyncStatus('loading', 'Saving score and updating standings...');
      const headers = { 'Content-Type': 'application/json' };
      if (window.BioBuddyAuth && typeof window.BioBuddyAuth.getToken === 'function') {
        const t = window.BioBuddyAuth.getToken();
        if (t) headers['Authorization'] = `Bearer ${t}`;
      }

      try {
        const res = await fetch('/api/quiz/finish', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            attemptId: quizSession.attemptId,
            sessionToken: quizSession.sessionToken,
            clientScore: score,
            subjectId: quizSession.subjectId,
            mode: quizSession.mode || 'subject_quiz',
            durationSeconds: quizSession.durationSeconds
          })
        });

        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
          if (data.newLifetimePoints !== undefined && gamification && gamification.profile) {
            gamification.profile.lifetimePoints = data.newLifetimePoints;
            if (data.newWeeklyPoints !== undefined) gamification.profile.weeklyPoints = data.newWeeklyPoints;
            if (data.newQuizzesCompleted !== undefined) gamification.profile.quizzesCompleted = data.newQuizzesCompleted;
            if (typeof gamification.setLastStudied === 'function') {
              gamification.setLastStudied(quizSession.subjectId, quizSession.subjectName);
            }
            if (Array.isArray(data.unlockedBadges) && data.unlockedBadges.length > 0) {
              const currentEarned = new Set(gamification.profile.earnedBadgeIds || []);
              data.unlockedBadges.forEach(bId => currentEarned.add(bId));
              gamification.profile.earnedBadgeIds = Array.from(currentEarned);
            }
            gamification.checkBadgeUnlocks();
            gamification.saveProfile();
            window.dispatchEvent(new CustomEvent('biobuddy:pointsUpdated', {
              detail: { pointsAdded: data.pointsAwarded || 0, newTotal: data.newLifetimePoints, reason: `Quiz: ${quizSession.subjectName}` }
            }));
          } else if (gamification) {
            gamification.recordQuizResult(score, total, `${quizSession.subjectName} Practice`);
            if (typeof gamification.setLastStudied === 'function') {
              gamification.setLastStudied(quizSession.subjectId, quizSession.subjectName);
            }
            refreshTopbarProfile();
          }

          const successMsg = data.alreadyCompleted
            ? 'Quiz attempt already recorded (no duplicate rewards).'
            : '✓ Score saved & standings updated on Leaderboard!';
          updateQuizSyncStatus('success', successMsg);
        } else {
          updateQuizSyncStatus('error', (data && data.message) || 'Server error while saving score.');
        }
      } catch (err) {
        console.warn('[Quiz] Finish notification error:', err);
        updateQuizSyncStatus('error', 'Network error while saving score.');
      }

      try {
        sessionStorage.removeItem('biobuddy_active_attempt');
      } catch (e) {}
    } else {
      // Local practice mode
      if (gamification) {
        gamification.recordQuizResult(score, total, `${quizSession.subjectName} Practice`);
        if (typeof gamification.setLastStudied === 'function') {
          gamification.setLastStudied(quizSession.subjectId, quizSession.subjectName);
        }
        refreshTopbarProfile();
      }

      if (window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated()) {
        updateQuizSyncStatus('loading', 'Saving score to cloud...');
        try {
          const scoreRes = await window.BioBuddyAuth.recordQuizScoreToCloud({
            attemptId: quizSession.attemptId || `quiz_${Date.now()}`,
            subjectId: quizSession.subjectId || 'general',
            mode: quizSession.mode || 'subject_quiz',
            score,
            totalQuestions: total,
            durationSeconds: quizSession.durationSeconds,
            accuracyPct: accuracy
          });

          if (scoreRes && scoreRes.ok) {
            if (gamification) {
              await window.BioBuddyAuth.syncProfileToCloud(gamification.getProfile());
            }
            updateQuizSyncStatus('success', '✓ Score saved & standings updated on Leaderboard!');
          } else {
            updateQuizSyncStatus('error', (scoreRes && scoreRes.error) || 'Failed to save score to cloud.');
          }
        } catch (err) {
          updateQuizSyncStatus('error', err.message || 'Error saving score to cloud.');
        }
      }
    }

    // View Leaderboard button
    const lbBtn = document.getElementById('btnQuizViewLeaderboard');
    if (lbBtn) {
      lbBtn.onclick = () => switchView('leaderboard');
    }

    // Retry Missed Button & Review List
    const retryMissedBtn = document.getElementById('btnRetryMissed');
    const reviewSection = document.getElementById('missedReviewSection');
    const missedItemsList = document.getElementById('missedItemsList');
    const letters = ['A', 'B', 'C', 'D'];

    if (quizSession.missedQuestions.length > 0) {
      if (retryMissedBtn) retryMissedBtn.style.display = 'inline-flex';
      if (reviewSection) reviewSection.style.display = 'block';

      if (missedItemsList) {
        missedItemsList.innerHTML = quizSession.missedQuestions
          .map((m, idx) => {
            const qObj = m.questionObj;
            const qText = window.BioBuddyScientific ? window.BioBuddyScientific.formatText(qObj.question, { escapeHtml: true }) : escapeHtml(qObj.question);
            const userAns = window.BioBuddyScientific ? window.BioBuddyScientific.formatText(qObj.options[m.selectedOptionIdx], { escapeHtml: true }) : escapeHtml(qObj.options[m.selectedOptionIdx]);
            const corrAns = window.BioBuddyScientific ? window.BioBuddyScientific.formatText(qObj.options[m.correctOptionIdx], { escapeHtml: true }) : escapeHtml(qObj.options[m.correctOptionIdx]);
            const rationale = window.BioBuddyScientific ? window.BioBuddyScientific.formatText(m.explanation || qObj.explanation, { escapeHtml: true }) : escapeHtml(m.explanation || qObj.explanation);
            return `
            <div class="missed-item-card">
              <p class="missed-q-text"><strong>Q${idx + 1}.</strong> ${qText}</p>
              <div class="missed-answers-compare">
                <span class="missed-your-answer"><i data-lucide="x-circle" class="btn-icon text-danger"></i> Your Answer: (${letters[m.selectedOptionIdx] || m.selectedOptionIdx + 1}) ${userAns}</span>
                <span class="missed-correct-answer"><i data-lucide="check-circle-2" class="btn-icon text-success"></i> Correct Answer: (${letters[m.correctOptionIdx] || m.correctOptionIdx + 1}) ${corrAns}</span>
              </div>
              <div class="missed-explanation">
                <strong>Scientific Rationale:</strong> ${rationale}
              </div>
            </div>
          `;
          })
          .join('');
      }
    } else {
      if (retryMissedBtn) retryMissedBtn.style.display = 'none';
      if (reviewSection) reviewSection.style.display = 'none';
    }

    if (retryMissedBtn) {
      retryMissedBtn.onclick = () => {
        const missedList = quizSession.missedQuestions.map((m) => m.questionObj);
        startQuiz(quizSession.subjectId, missedList, true);
      };
    }

    const restartBtn = document.getElementById('btnRestartQuiz');
    if (restartBtn) {
      restartBtn.onclick = () => startQuiz(quizSession.subjectId);
    }

    const backToQbankBtn = document.getElementById('btnBackToQbank');
    if (backToQbankBtn) {
      backToQbankBtn.onclick = () => switchView('questionBank');
    }
  }

  // Screen and Tab Interruption Tracking (Page Visibility API)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      if (quizSession && !quizSession.finished && quizSession.isServerMode) {
        quizSession.interruptions = (quizSession.interruptions || 0) + 1;

        const interPill = document.getElementById('quizInterruptionPill');
        const interCount = document.getElementById('quizInterruptionCount');
        if (interPill && interCount) {
          interPill.style.display = 'inline-flex';
          interCount.textContent = quizSession.interruptions;
        }

        const shield = document.getElementById('quizInterruptionShield');
        const shieldVal = document.getElementById('interruptionCounterVal');
        if (shield && shieldVal) {
          shieldVal.textContent = quizSession.interruptions;
          shield.style.display = 'flex';
        }
      }
    }
  });

  const resumeBtn = document.getElementById('btnResumeQuiz');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', () => {
      const shield = document.getElementById('quizInterruptionShield');
      if (shield) shield.style.display = 'none';
    });
  }

  // ----------------------------------------------------------------------------
  // 11. LEADERBOARD & SCHOLAR RANKINGS (DUAL TABS: VERIFIED & PREVIEW)
  // ----------------------------------------------------------------------------
  function renderAppAvatar(avatar, size = 18) {
    if (!avatar) return '👤';
    const str = String(avatar).trim();
    if (str.startsWith('data:image/') || /^https?:\/\//i.test(str) || /^\/?assets\//i.test(str)) {
      return `<img src="${escapeHtml(str)}" alt="" style="width:${size}px; height:${size}px; border-radius:50%; object-fit:cover; display:inline-block; vertical-align:middle;" onerror="this.outerHTML='👤'" />`;
    }
    if (window.BioBuddyIcons && typeof window.BioBuddyIcons.get === 'function') {
      return window.BioBuddyIcons.get(str || 'user', { size });
    }
    return escapeHtml(str);
  }

  async function renderLeaderboard() {
    if (!gamification) return;
    const student = gamification.getStudent();

    const myRankAvatar = document.getElementById('myRankAvatar');
    const myRankName = document.getElementById('myRankName');
    const myRankTier = document.getElementById('myRankTier');
    const myRankPos = document.getElementById('myRankPos');
    const myRankPoints = document.getElementById('myRankPoints');

    const myDisplayName = student.displayName || student.name || 'Scholar';
    const totalPoints = student.lifetimePoints || 0;
    const hasActivity = totalPoints > 0 || (student.quizzesCompleted || 0) > 0;

    if (myRankAvatar) {
      const isImg = student.avatar && (student.avatar.startsWith('data:image/') || student.avatar.startsWith('http'));
      if (isImg) {
        myRankAvatar.innerHTML = `<img src="${escapeHtml(student.avatar)}" alt="" style="width:100%; height:100%; border-radius:50%; object-fit:cover;" onerror="this.outerHTML='👤'" />`;
      } else if (window.BioBuddyIcons) {
        myRankAvatar.innerHTML = window.BioBuddyIcons.get(student.avatar || 'user', { size: 24 });
      } else {
        myRankAvatar.textContent = student.avatar || '👤';
      }
    }
    if (myRankName) myRankName.textContent = myDisplayName;
    if (myRankTier) {
      myRankTier.textContent = totalPoints >= 1000
        ? 'Tier: Platinum Scholar'
        : (totalPoints >= 400 ? 'Tier: Gold Scholar' : 'Tier: Novice Scholar');
    }
    if (myRankPos) myRankPos.textContent = hasActivity && student.rank ? `#${student.rank}` : '#--';
    if (myRankPoints) myRankPoints.textContent = totalPoints;

    const btnVerified = document.getElementById('lbTabVerified');
    const btnPreview = document.getElementById('lbTabPreview');
    const noticeBanner = document.getElementById('leaderboardNoticeBanner');
    const tableHead = document.getElementById('leaderboardTableHead');
    const tableBody = document.getElementById('leaderboardTableBody');

    if (btnVerified) {
      btnVerified.onclick = () => {
        activeLeaderboardTab = 'verified';
        btnVerified.classList.add('active');
        btnVerified.style.background = 'var(--color-primary)';
        btnVerified.style.color = '#ffffff';
        if (btnPreview) {
          btnPreview.classList.remove('active');
          btnPreview.style.background = 'var(--bg-surface)';
          btnPreview.style.color = 'var(--text-muted)';
        }
        renderLeaderboardData();
      };
    }

    if (btnPreview) {
      btnPreview.onclick = () => {
        activeLeaderboardTab = 'preview';
        btnPreview.classList.add('active');
        btnPreview.style.background = 'var(--color-primary)';
        btnPreview.style.color = '#ffffff';
        if (btnVerified) {
          btnVerified.classList.remove('active');
          btnVerified.style.background = 'var(--bg-surface)';
          btnVerified.style.color = 'var(--text-muted)';
        }
        renderLeaderboardData();
      };
    }

    renderLeaderboardData();

    async function renderLeaderboardData() {
      if (activeLeaderboardTab === 'verified') {
        if (tableHead) {
          tableHead.innerHTML = `
            <tr>
              <th style="text-align:center;">Rank</th>
              <th>Scholar</th>
              <th>Mode / Subject</th>
              <th style="text-align:right;">Score</th>
              <th style="text-align:right;">Duration <i data-lucide="clock" class="bio-inline-icon"></i></th>
              <th style="text-align:center;">Integrity</th>
            </tr>
          `;
        }

        if (noticeBanner) {
          noticeBanner.innerHTML = `
            <div style="display:flex; align-items:flex-start; gap:0.6rem;">
              <i data-lucide="shield-check" class="btn-icon"></i>
              <div>
                <strong>Genuine Quiz Standings:</strong> Standings in this view are calculated strictly from registered scholars and real completed examination attempts in Supabase. Ties are broken consistently by fastest verified completion time.
                <div style="margin-top:0.35rem; font-size:0.76rem; color:var(--text-muted);">
                  <em>Zero Fabricated Accounts:</em> All entries correspond to authentic student attempts. Email addresses are never exposed.
                </div>
              </div>
            </div>
          `;
        }

        let genuineEntries = [];

        // 1. Fetch authoritative global quiz high score standings
        try {
          if (window.BioBuddyAuth && typeof window.BioBuddyAuth.fetchLeaderboard === 'function') {
            const cloudLb = await window.BioBuddyAuth.fetchLeaderboard({ limit: 25 });
            if (cloudLb && cloudLb.ok && Array.isArray(cloudLb.leaderboard)) {
              genuineEntries = cloudLb.leaderboard;
            }
          }
        } catch (err) {
          console.warn('[Leaderboard] Auth fetch notice:', err.message);
        }

        // 2. Authoritative server merge: ensures all eligible qualifying scholars are present
        try {
          const res = await fetch('/api/quiz/leaderboard?limit=25', { headers: getAppAuthHeaders() });
          if (res.ok) {
            const data = await res.json();
            if (data && Array.isArray(data.leaderboard)) {
              const byId = new Map();
              for (const e of data.leaderboard) {
                const uid = e.userId || (e.username ? e.username.toLowerCase() : null) || e.id;
                if (uid) byId.set(uid, e);
              }
              for (const e of genuineEntries) {
                const uid = e.userId || (e.username ? e.username.toLowerCase() : null) || e.id;
                if (uid) {
                  const existing = byId.get(uid);
                  if (!existing) {
                    byId.set(uid, e);
                  } else {
                    const newScore = Number(e.score || 0);
                    const oldScore = Number(existing.score || 0);
                    if (newScore > oldScore || (newScore === oldScore && Number(e.durationSeconds || 0) < Number(existing.durationSeconds || 0))) {
                      byId.set(uid, { ...existing, ...e });
                    }
                  }
                }
              }
              genuineEntries = Array.from(byId.values());
            }
          }
        } catch (err) {
          console.warn('[Leaderboard] API fetch notice:', err.message);
        }

        // Defensive aggregation by stable student user ID: guarantee unique students per leaderboard
        const uniqueEntriesMap = new Map();
        for (const entry of genuineEntries) {
          const uid = entry.userId || (entry.username ? entry.username.toLowerCase() : null) || entry.id;
          if (!uid || uid.startsWith('guest_') || uid === 'anonymous') continue;
          if (!uniqueEntriesMap.has(uid)) {
            uniqueEntriesMap.set(uid, entry);
          } else {
            const existing = uniqueEntriesMap.get(uid);
            const newScore = Number(entry.score || 0);
            const oldScore = Number(existing.score || 0);
            let isBetter = false;
            if (newScore > oldScore) {
              isBetter = true;
            } else if (newScore === oldScore) {
              const newDur = Number(entry.durationSeconds || 0);
              const oldDur = Number(existing.durationSeconds || 0);
              if (newDur > 0 && (oldDur <= 0 || newDur < oldDur)) {
                isBetter = true;
              } else if (newDur === oldDur) {
                if (new Date(entry.completedAt || 0) < new Date(existing.completedAt || 0)) {
                  isBetter = true;
                }
              }
            }
            if (isBetter) {
              uniqueEntriesMap.set(uid, entry);
            }
          }
        }
        genuineEntries = Array.from(uniqueEntriesMap.values()).filter(e => Number(e.score || 0) > 0);
        genuineEntries.sort((a, b) => {
          const bScore = Number(b.score || 0);
          const aScore = Number(a.score || 0);
          if (bScore !== aScore) return bScore - aScore;

          const aDur = Number(a.durationSeconds || 0);
          const bDur = Number(b.durationSeconds || 0);
          if (aDur > 0 && bDur > 0 && aDur !== bDur) return aDur - bDur;
          if (aDur > 0 && bDur <= 0) return -1;
          if (bDur > 0 && aDur <= 0) return 1;

          return new Date(a.completedAt || 0) - new Date(b.completedAt || 0);
        });
        genuineEntries.forEach((s, idx) => { s.rank = idx + 1; });

        if (tableBody) {
          if (!genuineEntries || genuineEntries.length === 0) {
            if (tableHead) tableHead.style.display = 'none';
            tableBody.innerHTML = `
              <tr>
                <td colspan="6" class="leaderboard-empty-cell">
                  <div class="leaderboard-empty-box">
                    <div class="leaderboard-empty-icon"><i data-lucide="trophy"></i></div>
                    <h3 class="leaderboard-empty-title">No leaderboard entries yet</h3>
                    <p class="leaderboard-empty-desc">Be the first scholar to complete a quiz while signed in and claim the #1 spot on the leaderboard!</p>
                    <button type="button" class="continue-resume-btn" id="emptyLbStartQuizBtn">Start a Quiz <i data-lucide="rocket" class="btn-icon-right"></i></button>
                  </div>
                </td>
              </tr>
            `;
            const emptyBtn = document.getElementById('emptyLbStartQuizBtn');
            if (emptyBtn) emptyBtn.onclick = () => switchView('questionBank');
            if (window.BioBuddyIcons) {
              window.BioBuddyIcons.render(tableBody);
            } else if (typeof lucide !== 'undefined' && lucide.createIcons) {
              lucide.createIcons();
            }
            return;
          }

          if (tableHead) tableHead.style.display = '';

          const currentUserId = (window.BioBuddyAuth && window.BioBuddyAuth.user && window.BioBuddyAuth.user.id) || (student && (student.userId || student.id));
          const currentUsername = (student && student.username ? student.username.toLowerCase() : '');

          tableBody.innerHTML = genuineEntries
            .map((s) => {
              const isUser = Boolean(
                s.isCurrentUser ||
                (currentUserId && s.userId && String(s.userId).toLowerCase() === String(currentUserId).toLowerCase()) ||
                (currentUsername && s.username && String(s.username).toLowerCase() === currentUsername)
              );
              const durationSec = Number(s.durationSeconds);
              let durationStr = '--';
              if (Number.isFinite(durationSec) && durationSec > 0) {
                const min = Math.floor(durationSec / 60);
                const sec = durationSec % 60;
                durationStr = min > 0 ? `${min}m ${sec}s` : `${sec}s`;
              }

              const integrityBadge = s.flagged
                ? '<span class="lb-status-badge review" title="Flagged for review"><i data-lucide="search" class="btn-icon"></i> Review</span>'
                : '<span class="lb-status-badge verified" title="Server verified attempt"><i data-lucide="shield-check" class="btn-icon"></i> Verified</span>';

              if (isUser && myRankPos) {
                myRankPos.textContent = `#${s.rank}`;
              }

              const scoreNum = Number(s.score || 0);
              const totalQNum = Number(s.totalQuestions || 10);
              // Mathematically consistent accuracy calculation:
              // If score is 0, accuracy is 0%! Never fall back to 100%!
              const accuracyPct = (s.accuracy !== undefined && s.accuracy !== null && !isNaN(Number(s.accuracy)))
                ? Math.round(Number(s.accuracy))
                : (totalQNum > 0 ? Math.round((scoreNum / totalQNum) * 100) : 0);

              return `
                <tr class="${isUser ? 'current-student-row' : ''}">
                  <td style="font-weight:800; color:var(--text-main); text-align:center;">#${s.rank}</td>
                  <td>
                    <div class="scholar-info-cell">
                      <span class="table-avatar">${renderAppAvatar(s.avatar, 20)}</span>
                      <div class="scholar-meta">
                        <div class="scholar-meta-name">
                          <span>${escapeHtml(s.displayName || s.name || 'Scholar')}</span>
                          ${isUser ? '<span class="you-badge" style="background:var(--color-primary-light); color:var(--color-primary); font-size:0.7rem; font-weight:800; padding:0.1rem 0.4rem; border-radius:4px; flex-shrink:0;">YOU</span>' : ''}
                        </div>
                        <span class="scholar-meta-handle">@${escapeHtml(s.username || 'scholar')}</span>
                      </div>
                    </div>
                  </td>
                  <td><span class="podium-tier-pill">${escapeHtml(s.subjectName || s.subjectId || 'Biotechnology')}</span></td>
                  <td style="text-align:right; font-weight:700; color:var(--color-primary); white-space:nowrap;">${scoreNum}/${totalQNum} (${accuracyPct}%)</td>
                  <td style="text-align:right; font-family:monospace; font-size:0.85rem; white-space:nowrap;">${durationStr}</td>
                  <td style="text-align:center; white-space:nowrap;">${integrityBadge}</td>
                </tr>
              `;
            })
            .join('');
          if (window.BioBuddyIcons) {
            window.BioBuddyIcons.render(tableBody);
          } else if (typeof lucide !== 'undefined' && lucide.createIcons) {
            lucide.createIcons();
          }
        }
        return;
      }

      // 2. Scholar XP Standings Tab
      if (tableHead) {
        tableHead.innerHTML = `
          <tr>
            <th style="text-align:center;">Rank</th>
            <th>Scholar</th>
            <th>Tier &amp; Badge</th>
            <th style="text-align:right;">Accuracy</th>
            <th style="text-align:right;">Weekly XP</th>
            <th style="text-align:right;">Lifetime XP</th>
          </tr>
        `;
      }

      if (noticeBanner) {
        noticeBanner.innerHTML = `
          <div style="display:flex; align-items:flex-start; gap:0.6rem;">
            <i data-lucide="star" class="btn-icon"></i>
            <div>
              <strong>Scholar XP Standings:</strong> Rankings reflect real lifetime and weekly points earned by registered biotechnology scholars in Supabase.
            </div>
          </div>
        `;
      }

      let xpEntries = [];

      // 1. Fetch points leaderboard from client auth
      try {
        if (window.BioBuddyAuth && typeof window.BioBuddyAuth.fetchPointsLeaderboard === 'function') {
          const cloudXp = await window.BioBuddyAuth.fetchPointsLeaderboard({ limit: 25, sort: 'weekly' });
          if (cloudXp && cloudXp.ok && Array.isArray(cloudXp.leaderboard)) {
            xpEntries = cloudXp.leaderboard;
          }
        }
      } catch (e) {
        console.warn('[Leaderboard] Auth points notice:', e.message);
      }

      // 2. Authoritative server merge: ensures all eligible qualifying scholars are present globally
      try {
        const res = await fetch('/api/leaderboard?limit=25&sort=weekly', { headers: getAppAuthHeaders() });
        if (res.ok) {
          const data = await res.json();
          if (data && Array.isArray(data.leaderboard)) {
            const byId = new Map();
            for (const e of data.leaderboard) {
              const uid = e.userId || e.id;
              if (uid) byId.set(uid, e);
            }
            for (const xe of xpEntries) {
              const uid = xe.userId || xe.id;
              if (!uid) continue;
              if (!byId.has(uid)) {
                byId.set(uid, xe);
              } else {
                const srv = byId.get(uid);
                const hasAuthenticName = xe.displayName && xe.displayName !== 'Scholar' && xe.displayName !== 'Student';
                byId.set(uid, {
                  ...srv,
                  displayName: hasAuthenticName ? xe.displayName : (srv.displayName || xe.displayName || 'Scholar'),
                  username: (xe.username && xe.username !== 'scholar') ? xe.username : (srv.username || xe.username || 'scholar'),
                  avatar: (xe.avatar && xe.avatar !== '👩‍🔬') ? xe.avatar : (srv.avatar || xe.avatar || '👩‍🔬'),
                  weeklyPoints: Math.max(Number(srv.weeklyPoints || 0), Number(xe.weeklyPoints || 0)),
                  lifetimePoints: Math.max(Number(srv.lifetimePoints || 0), Number(xe.lifetimePoints || 0)),
                  challengesCompleted: Math.max(Number(srv.challengesCompleted || 0), Number(xe.challengesCompleted || 0)),
                  isCurrentUser: Boolean(srv.isCurrentUser || xe.isCurrentUser)
                });
              }
            }
            xpEntries = Array.from(byId.values());
          }
        }
      } catch (e) {
        console.warn('[Leaderboard] Server points notice:', e.message);
      }

      // Filter to genuine positive points strictly
      xpEntries = xpEntries.filter(e => Number(e.weeklyPoints || 0) > 0 || Number(e.lifetimePoints || 0) > 0);

      // Sort and rank consistently
      xpEntries.sort((a, b) => {
        const bW = Number(b.weeklyPoints || 0);
        const aW = Number(a.weeklyPoints || 0);
        if (bW !== aW) return bW - aW;
        const bL = Number(b.lifetimePoints || 0);
        const aL = Number(a.lifetimePoints || 0);
        if (bL !== aL) return bL - aL;
        const bC = Number(b.challengesCompleted || 0);
        const aC = Number(a.challengesCompleted || 0);
        if (bC !== aC) return bC - aC;
        return String(a.userId || '').localeCompare(String(b.userId || ''));
      });
      xpEntries.forEach((e, idx) => { e.rank = idx + 1; });

      if (tableBody) {
        if (!xpEntries || xpEntries.length === 0) {
          if (tableHead) tableHead.style.display = 'none';
          tableBody.innerHTML = `
            <tr>
              <td colspan="6" class="leaderboard-empty-cell">
                <div class="leaderboard-empty-box">
                  <div class="leaderboard-empty-icon"><i data-lucide="star"></i></div>
                  <h3 class="leaderboard-empty-title">No leaderboard entries yet</h3>
                  <p class="leaderboard-empty-desc">Complete daily scientific challenges and quizzes to earn XP and rank up!</p>
                  <button type="button" class="continue-resume-btn" id="emptyLbStartQuizBtn2">Start a Quiz <i data-lucide="rocket" class="btn-icon-right"></i></button>
                </div>
              </td>
            </tr>
          `;
          const emptyBtn = document.getElementById('emptyLbStartQuizBtn2');
          if (emptyBtn) emptyBtn.onclick = () => switchView('questionBank');
          if (window.BioBuddyIcons) {
            window.BioBuddyIcons.render(tableBody);
          } else if (typeof lucide !== 'undefined' && lucide.createIcons) {
            lucide.createIcons();
          }
          return;
        }

        if (tableHead) tableHead.style.display = '';

        const currentUserId = (window.BioBuddyAuth && window.BioBuddyAuth.user && window.BioBuddyAuth.user.id) || (student && (student.userId || student.id));
        const currentUsername = (student && student.username ? student.username.toLowerCase() : '');

        tableBody.innerHTML = xpEntries
          .map(
            (s) => {
              const isUser = Boolean(
                s.isCurrentUser ||
                (currentUserId && s.userId && String(s.userId).toLowerCase() === String(currentUserId).toLowerCase()) ||
                (currentUsername && s.username && String(s.username).toLowerCase() === currentUsername)
              );
              if (isUser && myRankPos) {
                myRankPos.textContent = `#${s.rank}`;
              }
              return `
            <tr class="${isUser ? 'current-student-row' : ''}">
              <td style="font-weight:800; color:var(--text-main); text-align:center;">#${s.rank}</td>
              <td>
                <div class="scholar-info-cell">
                  <span class="table-avatar">${renderAppAvatar(s.avatar, 20)}</span>
                  <div class="scholar-meta">
                    <div class="scholar-meta-name">
                      <span>${escapeHtml(s.displayName || s.name || 'Scholar')}</span>
                      ${isUser ? '<span class="you-badge" style="background:var(--color-primary-light); color:var(--color-primary); font-size:0.7rem; font-weight:800; padding:0.1rem 0.4rem; border-radius:4px; flex-shrink:0;">YOU</span>' : ''}
                    </div>
                    <span class="scholar-meta-handle">@${escapeHtml(s.username || 'scholar')}</span>
                  </div>
                </div>
              </td>
              <td><span class="podium-tier-pill">${s.tier || 'Scholar'}</span></td>
              <td style="text-align:right; font-weight:600; white-space:nowrap;">${s.accuracy || '100%'}</td>
              <td style="text-align:right; font-weight:700; color:var(--color-primary); white-space:nowrap;">${s.weeklyPoints || 0}</td>
              <td style="text-align:right; font-weight:700; color:var(--text-main); white-space:nowrap;">${s.lifetimePoints || 0}</td>
            </tr>
          `;
            }
          )
          .join('');
        if (window.BioBuddyIcons) {
          window.BioBuddyIcons.render(tableBody);
        } else if (typeof lucide !== 'undefined' && lucide.createIcons) {
          lucide.createIcons();
        }
      }
    }
  }

  // ----------------------------------------------------------------------------
  // 12. STUDENT PROFILE & ACHIEVEMENTS (Restored Rich Layout)
  // ----------------------------------------------------------------------------
  function renderProfile() {
    if (!gamification) return;
    const prof = gamification.profile;

    const avBig = document.getElementById('profileAvatarBig');
    const nameDisp = document.getElementById('profileNameDisplay');
    const userDisp = document.getElementById('profileUsernameDisplay');
    const emailDisp = document.getElementById('profileEmailDisplay');
    const ltPts = document.getElementById('profLifetimePoints');
    const wkPts = document.getElementById('profWeeklyPoints');
    const strk = document.getElementById('profStreak');
    const acc = document.getElementById('profAccuracy');
    const quizzesComp = document.getElementById('profQuizzesCompleted');
    const questionsAns = document.getElementById('profQuestionsAnswered');
    const btnRemovePhoto = document.getElementById('btnRemovePhoto');

    const hasCustomPhoto = prof.avatar && (
      prof.avatar.startsWith('data:image/') ||
      prof.avatar.startsWith('http') ||
      prof.avatar.startsWith('/assets/') ||
      prof.avatar.startsWith('assets/')
    );
    if (avBig) {
      if (hasCustomPhoto) {
        avBig.innerHTML = `<img src="${prof.avatar}" alt="Profile Photo" id="profileAvatarImg" style="width:100%; height:100%; border-radius:50%; object-fit:cover;" onerror="this.onerror=null; this.parentElement.innerHTML = (window.BioBuddyIcons ? window.BioBuddyIcons.get('user', { size: 48 }) : '👩‍🔬');" />`;
      } else if (window.BioBuddyIcons && typeof window.BioBuddyIcons.get === 'function') {
        avBig.innerHTML = window.BioBuddyIcons.get(prof.avatar || 'user', { size: 48 });
      } else {
        avBig.textContent = prof.avatar || '👤';
      }
    }

    if (btnRemovePhoto) {
      btnRemovePhoto.style.display = hasCustomPhoto ? 'inline-flex' : 'none';
    }

    const authUser = (window.BioBuddyAuth && typeof window.BioBuddyAuth.getUser === 'function') ? window.BioBuddyAuth.getUser() : null;
    const isAuth = Boolean(window.BioBuddyAuth && typeof window.BioBuddyAuth.isAuthenticated === 'function' && window.BioBuddyAuth.isAuthenticated());
    const userEmail = (authUser && authUser.email) ? authUser.email : '';

    if (nameDisp) nameDisp.textContent = prof.displayName || 'Scholar';
    if (userDisp) userDisp.textContent = `@${prof.username || 'scholar'}`;
    if (emailDisp) {
      if (isAuth && userEmail) {
        emailDisp.innerHTML = `<i data-lucide="check-circle-2" class="btn-icon" style="color:#10b981;"></i> ${escapeHtml(userEmail)}`;
      } else {
        emailDisp.innerHTML = `<i data-lucide="mail" class="btn-icon"></i> Guest Mode (Unlinked)`;
      }
    }

    if (ltPts) ltPts.textContent = prof.lifetimePoints || 0;
    if (wkPts) wkPts.textContent = prof.weeklyPoints || 0;
    if (strk) { if (window.BioBuddyIcons) strk.innerHTML = `${window.BioBuddyIcons.get('flame', { size: 14, className: 'btn-icon' })} ${prof.streakDays || 1} Day${(prof.streakDays || 1) === 1 ? '' : 's'}`; else strk.textContent = `🔥 ${prof.streakDays || 1} Day`; }
    if (acc) acc.textContent = `${gamification.getAccuracy()}%`;
    if (quizzesComp) quizzesComp.textContent = prof.quizzesCompleted || 0;
    if (questionsAns) questionsAns.textContent = prof.quizzesTotalQuestions || ((prof.quizzesCompleted || 0) * 5) || 0;

    // Populate Form Inputs
    const inName = document.getElementById('profInputDisplayName');
    const inUser = document.getElementById('profInputUsername');
    const inEmail = document.getElementById('profInputEmail');
    const inCourse = document.getElementById('profInputCourse');
    const inInst = document.getElementById('profInputInstitution');
    const inBio = document.getElementById('profInputBio');

    if (inName) inName.value = prof.displayName || '';
    if (inUser) inUser.value = prof.username || '';
    if (inEmail) inEmail.value = isAuth && userEmail ? userEmail : 'Guest Scholar (Sign in with Google to sync)';
    if (inCourse) inCourse.value = prof.course || '';
    if (inInst) inInst.value = prof.institution || '';
    if (inBio) inBio.value = prof.bio || '';

    // Badges Shelf
    const shelf = document.getElementById('profileBadgesShelf');
    const badgesCount = document.getElementById('profileBadgesCount');

    function renderBadgesShelf(badgeList) {
      if (!shelf) return;
      const earnedCount = badgeList.filter((b) => b.earned).length;
      if (badgesCount) badgesCount.textContent = `${earnedCount} / ${badgeList.length} Unlocked`;
      shelf.innerHTML = badgeList.map((b) => {
        const progressLabel = (b.progress && b.progress.display)
          ? `<div style="font-size:0.72rem; font-weight:700; color:var(--color-primary); margin-top:0.35rem; display:flex; align-items:center; gap:0.3rem;"><span style="display:inline-block; width:6px; height:6px; border-radius:50%; background:var(--color-primary);"></span> Progress: ${escapeHtml(b.progress.display)}</div>`
          : '';
        return `
          <div class="badge-card ${b.earned ? 'unlocked' : ''}">
            <div class="badge-medal-icon" style="margin-bottom:0.4rem; display:flex; align-items:center; justify-content:center;">
              ${(window.BioBuddyIcons && typeof window.BioBuddyIcons.get === 'function') ? window.BioBuddyIcons.get(b.icon, { size: 36, className: b.earned ? 'text-primary' : 'text-muted' }) : b.icon}
            </div>
            <div class="badge-info" style="min-width:0; width:100%;">
              <span class="badge-tier-tag" style="font-size:0.72rem; font-weight:700; color:var(--color-primary);">${b.tier} Tier</span>
              <h4 class="badge-title" style="font-size:0.95rem; font-weight:700; margin:0.2rem 0; color:var(--text-main);">${b.name}</h4>
              <p class="badge-desc" style="font-size:0.8rem; color:var(--text-muted); line-height:1.4;">${b.description}</p>
              <span style="font-size:0.72rem; color:var(--text-light); margin-top:0.35rem; display:flex; align-items:center; gap:0.3rem;">
                ${b.earned ? ((window.BioBuddyIcons && typeof window.BioBuddyIcons.get === 'function') ? window.BioBuddyIcons.get('check-circle-2', { size: 14, className: 'text-success' }) + ' Unlocked' : '✅ Unlocked') : ((window.BioBuddyIcons && typeof window.BioBuddyIcons.get === 'function') ? window.BioBuddyIcons.get('lock', { size: 14, className: 'text-muted' }) + ` Req: ${b.criteria}` : `🔒 Req: ${b.criteria}`)}
              </span>
              ${!b.earned ? progressLabel : ''}
            </div>
          </div>
        `;
      }).join('');
    }

    const currentLocalBadges = gamification.getBadges();
    renderBadgesShelf(currentLocalBadges);

    // Asynchronously fetch authoritative badges and milestone progress from backend
    const authHeaders = {};
    let achUrl = '/api/achievements';
    const activeUid = (isAuth && window.BioBuddyAuth?.user?.id) ? window.BioBuddyAuth.user.id : (prof?.id || '');
    if (activeUid && !activeUid.startsWith('guest_') && activeUid !== 'anonymous') {
      achUrl += `?userId=${encodeURIComponent(activeUid)}`;
    }
    if (isAuth && window.BioBuddyAuth?.session?.access_token) {
      authHeaders['Authorization'] = `Bearer ${window.BioBuddyAuth.session.access_token}`;
    }
    fetch(achUrl, { headers: authHeaders })
      .then((r) => r.json())
      .then((data) => {
        if (data && data.ok && Array.isArray(data.badges)) {
          const serverEarnedIds = data.badges.filter((b) => b.earned).map((b) => b.id);
          gamification.profile.earnedBadgeIds = serverEarnedIds;
          gamification.saveProfile();
          renderBadgesShelf(data.badges);
        }
      })
      .catch(() => {});

    if (typeof window.refreshMyPracticePasses === 'function') {
      window.refreshMyPracticePasses();
    }
  }

  async function refreshMyPracticePasses() {
    const container = document.getElementById('myPracticePassesContent');
    const summaryBadge = document.getElementById('myPracticePassesSummaryBadge');
    if (!container) return;

    const isAuth = Boolean(window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated());
    const token = window.BioBuddyAuth && window.BioBuddyAuth.session && window.BioBuddyAuth.session.access_token;
    if (!isAuth || !token) {
      if (summaryBadge) summaryBadge.textContent = 'Sign in required';
      container.innerHTML = '<p style="font-size:0.85rem; color:var(--text-muted); margin:0;">Sign in to view your CSIR-UGC NET and GATE XL Custom Practice passes.</p>';
      return;
    }

    try {
      const res = await fetch('/api/payments/history', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) {
        container.innerHTML = '<p style="font-size:0.85rem; color:var(--text-muted); margin:0;">Unable to load practice passes right now.</p>';
        return;
      }
      const data = await res.json();
      if (!data || !data.ok) return;

      const active = Array.isArray(data.activePasses) ? data.activePasses : [];
      const expired = Array.isArray(data.expiredPasses) ? data.expiredPasses : [];
      const recent = Array.isArray(data.recentPayments) ? data.recentPayments : [];

      if (summaryBadge) {
        summaryBadge.textContent = active.length > 0 ? `${active.length} Active Today` : 'No Active Pass';
      }

      const renderPassCard = (p, isExpired) => `
        <div class="practice-pass-item ${isExpired ? 'is-expired' : 'is-active'}">
          <div class="practice-pass-top">
            <strong class="practice-pass-title">${escapeHtml(p.examName)}</strong>
            <span class="practice-pass-status ${isExpired ? 'status-expired' : 'status-active'}">${isExpired ? 'Expired' : 'Active Today'}</span>
          </div>
          <div class="practice-pass-meta">
            <span>Amount: <strong>₹${escapeHtml(String(p.amountInr || 20))}</strong></span>
            <span>Status: <strong>${escapeHtml(p.paymentStatus || 'captured')}</strong></span>
            <span>Paid: ${escapeHtml(p.paidAtIstDisplay || p.istDate || '')}</span>
            <span>Expires: ${escapeHtml(p.expiresAtIstDisplay || '')}</span>
            <span class="practice-pass-ref">Ref: <code>${escapeHtml(p.transactionReference || '')}</code></span>
          </div>
        </div>
      `;

      let html = '';
      html += '<div class="practice-passes-group"><h4 class="practice-passes-subheading">Active Passes</h4>';
      if (active.length === 0) {
        html += '<p class="practice-passes-empty">No active Custom Practice pass for today. Regular practice modes remain free.</p>';
      } else {
        html += `<div class="practice-passes-list">${active.map(p => renderPassCard(p, false)).join('')}</div>`;
      }
      html += '</div>';

      html += '<div class="practice-passes-group"><h4 class="practice-passes-subheading">Expired Passes</h4>';
      if (expired.length === 0) {
        html += '<p class="practice-passes-empty">No expired passes yet.</p>';
      } else {
        html += `<div class="practice-passes-list">${expired.map(p => renderPassCard(p, true)).join('')}</div>`;
      }
      html += '</div>';

      const nonCaptured = recent.filter(r => r.paymentStatus !== 'captured');
      if (nonCaptured.length > 0) {
        html += '<div class="practice-passes-group"><h4 class="practice-passes-subheading">Recent Pending / Failed Attempts</h4>';
        html += `<div class="practice-passes-list">${nonCaptured.slice(0, 5).map(r => `
          <div class="practice-pass-item is-expired">
            <div class="practice-pass-top">
              <strong class="practice-pass-title">${escapeHtml(r.examName)}</strong>
              <span class="practice-pass-status status-expired">${escapeHtml(r.paymentStatus)}</span>
            </div>
            <div class="practice-pass-meta">
              <span>Amount: ₹${escapeHtml(String(r.amountInr || 20))}</span>
              <span>Date: ${escapeHtml(r.createdAtIstDisplay || r.istDate || '')}</span>
              <span class="practice-pass-ref">Ref: <code>${escapeHtml(r.transactionReference || '')}</code></span>
            </div>
          </div>
        `).join('')}</div></div>`;
      }

      container.innerHTML = html;
    } catch (_) {
      container.innerHTML = '<p style="font-size:0.85rem; color:var(--text-muted); margin:0;">Could not load practice passes.</p>';
    }
  }
  window.refreshMyPracticePasses = refreshMyPracticePasses;

  // Avatar Presets Click
  document.querySelectorAll('.avatar-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const av = btn.getAttribute('data-avatar');
      if (gamification && av) {
        gamification.profile.avatar = av;
        gamification.saveProfile();
        renderProfile();
        refreshTopbarProfile();
        showToast(`Avatar updated to ${av}`, '👤', 2000);
      }
    });
  });

  // Photo Upload & Remove Handlers
  const btnUploadPhoto = document.getElementById('btnUploadPhoto');
  const profilePhotoInput = document.getElementById('profilePhotoInput');
  const btnRemovePhoto = document.getElementById('btnRemovePhoto');
  const btnCancelProfile = document.getElementById('btnCancelProfile');

  let isUploadingAvatar = false;

  if (btnUploadPhoto && profilePhotoInput) {
    profilePhotoInput.addEventListener('click', (e) => {
      if (isUploadingAvatar) {
        e.preventDefault();
        return;
      }
      profilePhotoInput.value = '';
    });

    btnUploadPhoto.addEventListener('click', (e) => {
      // If click hit the button itself (e.g. keyboard/programmatic .click()) rather than the overlay input, forward directly
      if (e.target === profilePhotoInput) return;
      if (isUploadingAvatar) {
        e.preventDefault();
        return;
      }
      profilePhotoInput.value = '';
      profilePhotoInput.click();
    });

    btnUploadPhoto.addEventListener('keydown', (e) => {
      if (isUploadingAvatar) {
        e.preventDefault();
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        profilePhotoInput.click();
      }
    });

    profilePhotoInput.addEventListener('change', (e) => {
      if (isUploadingAvatar) {
        profilePhotoInput.value = '';
        return;
      }
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        showToast('Image file too large (max 5MB). Please choose a smaller photo.', '⚠️', 3500);
        profilePhotoInput.value = '';
        return;
      }

      const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        showToast('Please select a valid image file (JPG, PNG, or WebP).', '⚠️', 3500);
        profilePhotoInput.value = '';
        return;
      }

      isUploadingAvatar = true;
      btnUploadPhoto.style.pointerEvents = 'none';
      btnUploadPhoto.style.opacity = '0.6';
      if (btnRemovePhoto) btnRemovePhoto.disabled = true;

      const finishUploadState = () => {
        isUploadingAvatar = false;
        btnUploadPhoto.style.pointerEvents = '';
        btnUploadPhoto.style.opacity = '';
        if (btnRemovePhoto) btnRemovePhoto.disabled = false;
      };

      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        const img = new Image();
        img.onload = async () => {
          try {
            const canvas = document.createElement('canvas');
            canvas.width = 200;
            canvas.height = 200;
            const ctx = canvas.getContext('2d');
            const minDim = Math.min(img.width, img.height);
            const sx = (img.width - minDim) / 2;
            const sy = (img.height - minDim) / 2;
            ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, 200, 200);
            const compressed = canvas.toDataURL('image/jpeg', 0.85);

            let persistedAvatar = compressed;
            if (window.BioBuddyAuth && typeof window.BioBuddyAuth.uploadAvatar === 'function' && window.BioBuddyAuth.isAuthenticated()) {
              try {
                showToast('Uploading & saving profile photo...', '⏳', 2000);
                const uploadRes = await window.BioBuddyAuth.uploadAvatar(compressed);
                if (uploadRes && uploadRes.avatarUrl) {
                  persistedAvatar = uploadRes.avatarUrl;
                } else {
                  throw new Error('Storage upload did not return a persistent URL.');
                }
              } catch (upErr) {
                console.error('[Profile] Upload error:', upErr);
                showToast(upErr.message || 'Failed to upload photo to storage.', '⚠️', 4500);
                finishUploadState();
                return;
              }
            }

            if (gamification) {
              gamification.profile.avatar = persistedAvatar;
              gamification.saveProfile();
              renderProfile();
              refreshTopbarProfile();
              showToast('Profile photo saved permanently!', '📷', 2500);
            }
          } catch (err) {
            showToast('Failed to process image. Please try another file.', '⚠️', 3000);
          } finally {
            finishUploadState();
          }
        };
        img.onerror = () => {
          showToast('Failed to load image file.', '⚠️', 3000);
          finishUploadState();
        };
        img.src = loadEvt.target.result;
      };
      reader.onerror = () => {
        showToast('Failed to read image file.', '⚠️', 3000);
        finishUploadState();
      };
      reader.readAsDataURL(file);
      profilePhotoInput.value = '';
    });
  }

  if (btnRemovePhoto) {
    btnRemovePhoto.addEventListener('click', async () => {
      if (!gamification || isUploadingAvatar) return;
      isUploadingAvatar = true;
      btnRemovePhoto.disabled = true;
      try {
        if (window.BioBuddyAuth && typeof window.BioBuddyAuth.removeAvatar === 'function' && window.BioBuddyAuth.isAuthenticated()) {
          await window.BioBuddyAuth.removeAvatar();
        }
        gamification.profile.avatar = '👩‍🔬';
        gamification.saveProfile();
        renderProfile();
        refreshTopbarProfile();
        showToast('Profile photo removed. Reverted to default avatar.', '👤', 2000);
      } catch (rmErr) {
        console.warn('[Profile] Remove avatar error:', rmErr);
        showToast(rmErr?.message || 'Failed to remove profile photo from storage.', '⚠️', 3500);
      } finally {
        isUploadingAvatar = false;
        btnRemovePhoto.disabled = false;
      }
    });
  }

  if (btnCancelProfile) {
    btnCancelProfile.addEventListener('click', () => {
      renderProfile();
      showToast('Profile changes discarded.', 'ℹ️', 2000);
    });
  }

  // Profile Form Submit
  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!gamification) return;
      gamification.profile.displayName = document.getElementById('profInputDisplayName')?.value.trim() || 'Scholar';
      gamification.profile.username = document.getElementById('profInputUsername')?.value.trim() || 'scholar';
      gamification.profile.course = document.getElementById('profInputCourse')?.value.trim() || '';
      gamification.profile.institution = document.getElementById('profInputInstitution')?.value.trim() || '';
      gamification.profile.bio = document.getElementById('profInputBio')?.value.trim() || '';
      gamification.saveProfile();
      if (window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated()) {
        window.BioBuddyAuth.syncProfileToCloud(gamification.profile);
      }
      renderProfile();
      refreshTopbarProfile();
      showToast('Profile information successfully saved.', '✅', 2500);
    });
  }

  // ----------------------------------------------------------------------------
  // 12b. SUPABASE GOOGLE AUTH & CLOUD SYNC UI CONTROLLER
  // ----------------------------------------------------------------------------
  const topbarAuthBtn = document.getElementById('topbarAuthBtn');
  const topbarAuthLabel = document.getElementById('topbarAuthLabel');
  const profileAuthActionBtn = document.getElementById('profileAuthActionBtn');
  const profileAuthBadge = document.getElementById('profileAuthBadge');
  const profileAuthTitle = document.getElementById('profileAuthTitle');
  const profileAuthSubtitle = document.getElementById('profileAuthSubtitle');

  const authGoogleBtn = document.getElementById('authGoogleBtn');
  const authGoogleLoading = document.getElementById('authGoogleLoading');
  const authGoogleLoadingText = document.getElementById('authGoogleLoadingText');
  const authGoogleError = document.getElementById('authGoogleError');
  const authSyncNowBtn = document.getElementById('authSyncNowBtn');
  const authSignOutBtn = document.getElementById('authSignOutBtn');

  async function promptProtectedFeatureVerification(targetView, payload = null) {
    if (window.BioBuddyAuth && typeof window.BioBuddyAuth.ensureInitialized === 'function' && !window.BioBuddyAuth.isInitialized) {
      try {
        await window.BioBuddyAuth.ensureInitialized();
      } catch (_) {}
    }
    if (window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated()) {
      switchView(targetView, payload);
      return;
    }
    const featureName = PROTECTED_FEATURE_NAMES[targetView] || 'Academic Feature';
    pendingProtectedNavigation = { viewName: targetView, payload: payload };
    try {
      sessionStorage.setItem('biobuddy_pending_protected_nav', JSON.stringify(pendingProtectedNavigation));
      sessionStorage.setItem('biobuddy_pending_nav', '#' + targetView);
    } catch (_) {}
    if (typeof showToast === 'function' && targetView !== 'dashboard') {
      showToast(`Sign in required: Please sign in to access ${featureName}.`, '🔒', 3500);
    }
    window.location.replace('/login');
  }

  function updateAuthScreenState() {
    const authFeatureGateNotice = document.getElementById('authFeatureGateNotice');
    const authGateFeatureName = document.getElementById('authGateFeatureName');
    const authGateMessage = document.getElementById('authGateMessage');

    if (pendingProtectedNavigation && pendingProtectedNavigation.viewName) {
      const featName = PROTECTED_FEATURE_NAMES[pendingProtectedNavigation.viewName] || 'Scholar Platform';
      if (authFeatureGateNotice) authFeatureGateNotice.style.display = 'flex';
      if (authGateFeatureName) authGateFeatureName.textContent = featName;
      if (authGateMessage) authGateMessage.textContent = `Sign in with your Google account to access ${featName}. Your learning progress will be saved automatically.`;
    } else {
      if (authFeatureGateNotice) authFeatureGateNotice.style.display = 'none';
    }

    // Check for any OAuth return error (e.g. user cancelled Google sign-in)
    if (window.BioBuddyAuth && typeof window.BioBuddyAuth.getOAuthError === 'function') {
      const oErr = window.BioBuddyAuth.getOAuthError();
      if (oErr && authGoogleError) {
        authGoogleError.textContent = oErr;
        authGoogleError.style.display = 'block';
      } else if (authGoogleError) {
        authGoogleError.style.display = 'none';
      }
    } else if (authGoogleError) {
      authGoogleError.style.display = 'none';
    }

    if (authGoogleBtn) {
      authGoogleBtn.disabled = false;
      authGoogleBtn.style.display = 'inline-flex';
    }
    if (authGoogleLoading) authGoogleLoading.style.display = 'none';
  }

  function updateAuthButtonsAndBadges() {
    const isAuth = Boolean(window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated());
    const user = window.BioBuddyAuth ? window.BioBuddyAuth.getUser() : null;
    const student = (window.BioBuddyGamification && typeof window.BioBuddyGamification.getProfile === 'function')
      ? window.BioBuddyGamification.getProfile()
      : (window.BioBuddyGamification ? window.BioBuddyGamification.profile : null);

    const topbarAuthBtn = document.getElementById('topbarAuthBtn');
    const topbarUserControl = document.getElementById('topbarUserControl');
    const topbarUserName = document.getElementById('topbarUserName');

    if (topbarAuthBtn && topbarUserControl) {
      if (isAuth) {
        topbarAuthBtn.style.setProperty('display', 'none', 'important');
        topbarUserControl.style.setProperty('display', 'inline-flex', 'important');
        const displayName = (student && student.displayName && student.displayName !== 'Scholar')
          ? student.displayName
          : ((student && student.username && student.username !== 'scholar')
            ? student.username
            : (user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Scholar'));
        if (topbarUserName) {
          topbarUserName.textContent = displayName;
        }
      } else {
        topbarAuthBtn.style.setProperty('display', 'inline-flex', 'important');
        topbarUserControl.style.setProperty('display', 'none', 'important');
      }
    } else if (topbarAuthBtn) {
      if (isAuth) {
        topbarAuthBtn.classList.add('authenticated');
        if (topbarAuthLabel) topbarAuthLabel.textContent = user?.email?.split('@')[0] || 'Active';
        topbarAuthBtn.title = `Signed in as ${user?.email || 'Scholar'}. Click to manage account.`;
      } else {
        topbarAuthBtn.classList.remove('authenticated');
        if (topbarAuthLabel) topbarAuthLabel.textContent = 'Sign In';
        topbarAuthBtn.title = 'Sign in with Google to sync progress across devices.';
      }
    }

    if (profileAuthBadge) {
      if (isAuth) {
        profileAuthBadge.className = 'auth-status-badge authenticated';
        profileAuthBadge.innerHTML = '<i data-lucide="cloud" class="btn-icon"></i> Cloud Synced';
      } else {
        profileAuthBadge.className = 'auth-status-badge';
        profileAuthBadge.textContent = 'Guest Mode';
      }
    }

    if (profileAuthActionBtn) {
      profileAuthActionBtn.innerHTML = isAuth ? '<i data-lucide="cloud" class="btn-icon"></i> Manage Account' : '<i data-lucide="log-in" class="btn-icon"></i> Sign In';
    }

    const profileSignOutBtn = document.getElementById('profileSignOutBtn');
    if (profileSignOutBtn) {
      profileSignOutBtn.style.display = isAuth ? 'inline-flex' : 'none';
    }
    const profileAdminPortalBtn = document.getElementById('profileAdminPortalBtn');
    if (profileAdminPortalBtn) {
      if (isAuth && window.BioBuddyAdmin && typeof window.BioBuddyAdmin.verifyAdminAccess === 'function') {
        window.BioBuddyAdmin.verifyAdminAccess().then(res => {
          if (res && res.ok) profileAdminPortalBtn.style.display = 'inline-flex';
          else profileAdminPortalBtn.style.display = 'none';
        }).catch(() => { profileAdminPortalBtn.style.display = 'none'; });
      } else {
        profileAdminPortalBtn.style.display = 'none';
      }
    }

    if (profileAuthTitle && isAuth) {
      const studentName = (student?.displayName && student.displayName !== 'Scholar')
        ? student.displayName
        : (user?.user_metadata?.full_name || user?.email || 'Cloud Scholar Account');
      profileAuthTitle.textContent = studentName;
    } else if (profileAuthTitle) {
      profileAuthTitle.textContent = 'Cloud Scholar Account';
    }

    if (profileAuthSubtitle && isAuth) {
      profileAuthSubtitle.textContent = 'Student profile, quiz scores, and achievements are saved to your account.';
    } else if (profileAuthSubtitle) {
      profileAuthSubtitle.textContent = 'Sign in with your Google account to save progress across devices.';
    }
  }

  function checkAndResumePendingNavigation() {
    if (!window.BioBuddyAuth || !window.BioBuddyAuth.isAuthenticated()) return false;

    let target = null;
    try {
      const stored = sessionStorage.getItem('biobuddy_pending_protected_nav');
      if (stored) {
        sessionStorage.removeItem('biobuddy_pending_protected_nav');
        target = JSON.parse(stored);
      }
    } catch (_) {}

    if (!target) {
      try {
        const pendingNav = sessionStorage.getItem('biobuddy_pending_nav');
        if (pendingNav) {
          sessionStorage.removeItem('biobuddy_pending_nav');
          if (pendingNav.startsWith('#')) {
            const rawHash = pendingNav.slice(1);
            if (rawHash && rawHash !== 'login') {
              window.location.hash = pendingNav;
              return true;
            }
          } else if (pendingNav.startsWith('/')) {
            window.location.href = pendingNav;
            return true;
          }
        }
      } catch (_) {}
    }

    if (!target && pendingProtectedNavigation) {
      target = pendingProtectedNavigation;
      pendingProtectedNavigation = null;
    }

    if (target && target.viewName && PROTECTED_VIEWS.has(target.viewName)) {
      const featName = PROTECTED_FEATURE_NAMES[target.viewName] || 'feature';
      showToast(`Welcome! Access granted to ${featName}.`, '🎉', 4000);
      switchView(target.viewName, target.payload);
      return true;
    }
    return false;
  }

  // Event Listeners for Auth
  if (topbarAuthBtn) topbarAuthBtn.addEventListener('click', () => {
    closeMobileSidebar();
    switchView('login');
  });
  if (profileAuthActionBtn) {
    profileAuthActionBtn.addEventListener('click', () => {
      const isAuth = Boolean(window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated());
      if (isAuth) {
        switchView('profile');
      } else {
        switchView('login');
      }
    });
  }

  // Google Sign-In Button Handler (Direct OAuth initiation, no popup modal)
  if (authGoogleBtn) {
    authGoogleBtn.addEventListener('click', async () => {
      if (authGoogleError) authGoogleError.style.display = 'none';
      authGoogleBtn.disabled = true;
      if (authGoogleLoading) {
        authGoogleLoading.style.display = 'flex';
        if (authGoogleLoadingText) authGoogleLoadingText.textContent = 'Redirecting to Google Sign-In...';
      }

      if (pendingProtectedNavigation) {
        try {
          sessionStorage.setItem('biobuddy_pending_protected_nav', JSON.stringify(pendingProtectedNavigation));
        } catch (_) {}
      }

      const res = await window.BioBuddyAuth.signInWithGoogle();
      if (!res.ok) {
        authGoogleBtn.disabled = false;
        if (authGoogleLoading) authGoogleLoading.style.display = 'none';
        if (authGoogleError) {
          authGoogleError.textContent = res.message || 'Unable to connect to Google sign-in. Please try again.';
          authGoogleError.style.display = 'block';
        }
        showToast(res.message || 'Google sign-in could not be initiated.', '⚠️', 4000);
      }
    });
  }

  // Manual Sync Now
  if (authSyncNowBtn) {
    authSyncNowBtn.addEventListener('click', async () => {
      authSyncNowBtn.disabled = true;
      authSyncNowBtn.textContent = 'Syncing... ⏳';
      if (gamification) {
        await window.BioBuddyAuth.syncProfileToCloud(gamification.getProfile());
      }
      authSyncNowBtn.disabled = false;
      authSyncNowBtn.innerHTML = '<i data-lucide="refresh-cw" class="btn-icon"></i> Sync Progress';
      showToast('Cloud sync complete! All progress saved to your account.', '☁️', 3000);
    });
  }

  // Sign Out Handler (Clears session and redirects student to Sign In screen)
  async function handleSignOut() {
    closeMobileSidebar();
    pendingProtectedNavigation = null;
    try {
      sessionStorage.removeItem('biobuddy_pending_protected_nav');
      sessionStorage.removeItem('biobuddy_pending_nav');
    } catch (_) {}

    if (window.BioBuddyAuth) {
      await window.BioBuddyAuth.signOut();
    }
    updateAuthButtonsAndBadges();
    refreshDashboardWidgets();
    renderProfile();
    switchView('login');
    showToast('Signed out. Returned to Sign In screen.', '👋', 3000);
    if (typeof window !== 'undefined' && window.location && typeof window.location.replace === 'function') {
      window.location.replace('/login');
    }
  }

  if (authSignOutBtn) {
    authSignOutBtn.addEventListener('click', handleSignOut);
  }

  const profileAdminPortalBtn = document.getElementById('profileAdminPortalBtn');
  if (profileAdminPortalBtn) {
    profileAdminPortalBtn.addEventListener('click', () => {
      switchView('admin');
      window.location.hash = '#admin';
    });
  }

  const profileSignOutBtn = document.getElementById('profileSignOutBtn');
  if (profileSignOutBtn) {
    profileSignOutBtn.addEventListener('click', handleSignOut);
  }

  const topbarUserBtn = document.getElementById('topbarUserBtn');
  if (topbarUserBtn) {
    topbarUserBtn.addEventListener('click', () => switchView('profile'));
  }

  const topbarSignOutBtn = document.getElementById('topbarSignOutBtn');
  if (topbarSignOutBtn) {
    topbarSignOutBtn.addEventListener('click', handleSignOut);
  }

  // Listen to biobuddy:auth-changed event
  window.addEventListener('biobuddy:auth-changed', (e) => {
    updateAuthButtonsAndBadges();
    refreshDashboardWidgets();
    if (currentViewName === 'profile') {
      renderProfile();
    }
    if (e && e.detail && e.detail.authenticated) {
      const resumed = checkAndResumePendingNavigation();
      if (!resumed && currentViewName === 'login') {
        switchView('dashboard');
      }
    } else if (e && e.detail && e.detail.event === 'SIGNED_OUT') {
      const isStillAuth = Boolean(window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated());
      if (!isStillAuth && PROTECTED_VIEWS.has(currentViewName)) {
        switchView('login');
      }
    }
  });

  // Cross-tab logout sync & bfcache (browser Back button) protection
  window.addEventListener('storage', (e) => {
    if (e && e.key && ((e.key.startsWith('sb-') && e.key.endsWith('-auth-token')) || e.key === 'supabase.auth.token') && !e.newValue) {
      if (window.BioBuddyAuth) {
        window.BioBuddyAuth.session = null;
        window.BioBuddyAuth.user = null;
      }
      if (typeof window !== 'undefined' && window.location) {
        window.location.replace('/login');
      }
    }
  });

  window.addEventListener('pageshow', (e) => {
    if (e && e.persisted) {
      const isStillAuth = Boolean(window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated());
      if (!isStillAuth && typeof window !== 'undefined' && window.location) {
        window.location.replace('/login');
      }
    }
  });

  // Listen to biobuddy:profileSynced event so desktop & mobile UI refresh immediately after cloud sync
  window.addEventListener('biobuddy:profileSynced', () => {
    refreshTopbarProfile();
    refreshDashboardWidgets();
    renderProfile();
  });

  // Listen to biobuddy:pointsUpdated event for real-time header and widget sync
  window.addEventListener('biobuddy:pointsUpdated', (e) => {
    refreshTopbarProfile();
    const dbPts = document.getElementById('dbStudentPoints');
    const dbWeekly = document.getElementById('dbStudentWeekly');
    const student = getSafeStudent();
    if (dbPts) dbPts.textContent = student.lifetimePoints || 0;
    if (dbWeekly) dbWeekly.textContent = student.weeklyPoints || 0;
    renderDashboardPodium();
  });

  // Initial UI sync
  updateAuthButtonsAndBadges();

  // ----------------------------------------------------------------------------
  // 13. SIDEBAR & MOBILE CONTROLS
  // ----------------------------------------------------------------------------
  function openMobileSidebar() {
    if (sidebar) sidebar.classList.add('mobile-open');
    if (sidebarOverlay) sidebarOverlay.classList.add('show');
  }

  function closeMobileSidebar() {
    if (sidebar) sidebar.classList.remove('mobile-open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('show');
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileSidebar);
  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeMobileSidebar);

  // ----------------------------------------------------------------------------
  // 13.5 WORKSPACE MODULE CONTROLLERS: SEQUENCE LAB, GRAPH STUDIO & BIOEXCEL
  // ----------------------------------------------------------------------------
  let sequenceLabInitialized = false;
  let currentSeqEngine = null;

  function getSequenceLabEngine() {
    if (currentSeqEngine) return currentSeqEngine;
    const EngineClass = (typeof window !== 'undefined' && (window.BioBuddySequenceLab || window.SequenceLabEngine)) || null;
    if (typeof EngineClass === 'function') {
      currentSeqEngine = new EngineClass();
      if (typeof window !== 'undefined') {
        window.sequenceLabEngine = currentSeqEngine;
      }
      return currentSeqEngine;
    }
    return null;
  }

  function initSequenceLab() {
    if (sequenceLabInitialized) return;
    sequenceLabInitialized = true;

    // Eagerly instantiate engine if already loaded
    getSequenceLabEngine();

    const seqInputText = document.getElementById('seqInputText');
    const seqTypeBadge = document.getElementById('seqTypeBadge');
    const seqLenBadge = document.getElementById('seqLenBadge');
    const seqOriginBadge = document.getElementById('seqOriginBadge');
    const seqMetricsCard = document.getElementById('seqMetricsCard');
    const seqMetricLength = document.getElementById('seqMetricLength');
    const seqMetricGc = document.getElementById('seqMetricGc');
    const seqMetricAt = document.getElementById('seqMetricAt');
    const seqMetricMw = document.getElementById('seqMetricMw');
    const seqCompBar = document.getElementById('seqCompBar');
    const compA = document.getElementById('compA');
    const compT = document.getElementById('compT');
    const compC = document.getElementById('compC');
    const compG = document.getElementById('compG');
    const seqOutputCard = document.getElementById('seqOutputCard');
    const seqOutputTitle = document.getElementById('seqOutputTitle');
    const seqOutputDisplay = document.getElementById('seqOutputDisplay');
    const seqOrfCard = document.getElementById('seqOrfCard');
    const seqOrfTableBody = document.getElementById('seqOrfTableBody');
    const seqAlignCard = document.getElementById('seqAlignCard');
    const seqAlignSubjectText = document.getElementById('seqAlignSubjectText');
    const seqAlignStats = document.getElementById('seqAlignStats');
    const seqAlignTracebackDisplay = document.getElementById('seqAlignTracebackDisplay');
    const seqAlignResultBox = document.getElementById('seqAlignResultBox');
    const seqBlastCard = document.getElementById('seqBlastCard');
    const blastProgramSelect = document.getElementById('blastProgramSelect');
    const blastSubmitBtn = document.getElementById('blastSubmitBtn');
    const blastStatusIndicator = document.getElementById('blastStatusIndicator');
    const blastStatusText = document.getElementById('blastStatusText');
    const blastRidBadge = document.getElementById('blastRidBadge');
    const blastHitsContainer = document.getElementById('blastHitsContainer');
    const blastHitsTableBody = document.getElementById('blastHitsTableBody');

    function analyzeSequence() {
      const engine = getSequenceLabEngine();
      if (!engine) {
        showToast('Sequence Lab engine is loading, please try again in a moment.', 'info');
        return;
      }
      const raw = (seqInputText ? seqInputText.value : '').trim();
      if (!raw) {
        showToast('Please enter or paste a FASTA sequence first.', 'info');
        return;
      }
      const parsed = engine.parseFasta(raw);
      if (!parsed.isValid) {
        showToast(parsed.error || 'Invalid sequence format.', 'warning');
        return;
      }

      const stats = engine.calculateStats(parsed.sequence, parsed.type);

      if (seqTypeBadge) {
        seqTypeBadge.textContent = parsed.type;
        seqTypeBadge.className = `seq-badge seq-badge-${parsed.type.toLowerCase()}`;
      }
      if (seqLenBadge) {
        seqLenBadge.textContent = `${stats.length} ${parsed.type === 'PROTEIN' ? 'aa' : 'bp'}`;
      }

      if (seqMetricLength) {
        seqMetricLength.textContent = `${stats.length} ${parsed.type === 'PROTEIN' ? 'aa' : 'bp'}`;
      }

      if (parsed.type === 'PROTEIN') {
        if (seqMetricGc) seqMetricGc.textContent = 'N/A (Protein)';
        if (seqMetricAt) seqMetricAt.textContent = 'N/A (Protein)';
        if (seqMetricMw) {
          seqMetricMw.textContent = `${stats.molecularWeightKDa} kDa (${stats.molecularWeightDa} Da)`;
        }

        // Display Biochemical Amino Acid Grouping for Protein
        if (seqCompBar && stats.proteinComposition) {
          const p = stats.proteinComposition;
          if (compA) compA.textContent = `Hydrophobic: ${p.hydrophobic.count} (${p.hydrophobic.percent}%)`;
          if (compT) compT.textContent = `Polar: ${p.polar.count} (${p.polar.percent}%)`;
          if (compC) compC.textContent = `Basic (+): ${p.basic.count} (${p.basic.percent}%)`;
          if (compG) compG.textContent = `Acidic (-): ${p.acidic.count} (${p.acidic.percent}%)`;

          seqCompBar.innerHTML = `
            <div class="comp-seg" style="width: ${p.hydrophobic.percent}%; background: #10b981;" title="Hydrophobic ${p.hydrophobic.percent}% (A, V, I, L, M, F, Y, W, P)"></div>
            <div class="comp-seg" style="width: ${p.polar.percent}%; background: #3b82f6;" title="Polar Uncharged ${p.polar.percent}% (S, T, N, Q, C, G)"></div>
            <div class="comp-seg" style="width: ${p.basic.percent}%; background: #8b5cf6;" title="Basic Positively Charged ${p.basic.percent}% (K, R, H)"></div>
            <div class="comp-seg" style="width: ${p.acidic.percent}%; background: #ef4444;" title="Acidic Negatively Charged ${p.acidic.percent}% (D, E)"></div>
          `;
        }
      } else {
        // DNA or RNA Sequence
        if (seqMetricGc) seqMetricGc.textContent = stats.gcPercent !== undefined ? `${stats.gcPercent}%` : '0.0%';
        if (seqMetricAt) seqMetricAt.textContent = stats.atPercent !== undefined ? `${stats.atPercent}%` : '0.0%';
        if (seqMetricMw) seqMetricMw.textContent = `${stats.molecularWeight} Da`;

        if (stats.counts && seqCompBar) {
          const total = stats.length || 1;
          const pA = ((stats.counts.A / total) * 100).toFixed(1);
          const pT = ((stats.counts.T / total) * 100).toFixed(1);
          const pC = ((stats.counts.C / total) * 100).toFixed(1);
          const pG = ((stats.counts.G / total) * 100).toFixed(1);
          const tLabel = parsed.type === 'RNA' ? 'U' : 'T';

          if (compA) compA.textContent = `A: ${stats.counts.A} (${pA}%)`;
          if (compT) compT.textContent = `${tLabel}: ${stats.counts.T} (${pT}%)`;
          if (compC) compC.textContent = `C: ${stats.counts.C} (${pC}%)`;
          if (compG) compG.textContent = `G: ${stats.counts.G} (${pG}%)`;

          seqCompBar.innerHTML = `
            <div class="comp-seg" style="width: ${pA}%; background: #10b981;" title="Adenine ${pA}%"></div>
            <div class="comp-seg" style="width: ${pT}%; background: #ef4444;" title="${tLabel === 'U' ? 'Uracil' : 'Thymine'} ${pT}%"></div>
            <div class="comp-seg" style="width: ${pC}%; background: #3b82f6;" title="Cytosine ${pC}%"></div>
            <div class="comp-seg" style="width: ${pG}%; background: #f59e0b;" title="Guanine ${pG}%"></div>
          `;
        }
      }

      if (seqMetricsCard) seqMetricsCard.style.display = 'block';
    }

    const seqAnalyzeBtn = document.getElementById('seqAnalyzeBtn');
    if (seqAnalyzeBtn) seqAnalyzeBtn.addEventListener('click', analyzeSequence);

    const seqRevCompBtn = document.getElementById('seqRevCompBtn');
    if (seqRevCompBtn) {
      seqRevCompBtn.addEventListener('click', () => {
        const engine = getSequenceLabEngine();
        if (!engine) return showToast('Sequence Lab engine is loading. Please try again.', 'info');
        const raw = (seqInputText ? seqInputText.value : '').trim();
        if (!raw) return showToast('Please enter a sequence first.', 'info');
        const parsed = engine.parseFasta(raw);
        if (parsed.type === 'PROTEIN') {
          return showToast('Reverse complement applies to nucleotide sequences (DNA/RNA).', 'warning');
        }
        const revComp = engine.reverseComplement(parsed.sequence);
        if (seqOutputTitle) seqOutputTitle.textContent = "Reverse Complement (5' → 3')";
        if (seqOutputDisplay) seqOutputDisplay.textContent = revComp;
        if (seqOutputCard) seqOutputCard.style.display = 'block';
      });
    }

    const seqTranscribeBtn = document.getElementById('seqTranscribeBtn');
    if (seqTranscribeBtn) {
      seqTranscribeBtn.addEventListener('click', () => {
        const engine = getSequenceLabEngine();
        if (!engine) return showToast('Sequence Lab engine is loading. Please try again.', 'info');
        const raw = (seqInputText ? seqInputText.value : '').trim();
        if (!raw) return showToast('Please enter a sequence first.', 'info');
        const parsed = engine.parseFasta(raw);
        if (parsed.type === 'PROTEIN') {
          return showToast('Transcription applies to DNA sequences.', 'warning');
        }
        const rna = engine.transcribe(parsed.sequence);
        if (seqOutputTitle) seqOutputTitle.textContent = "Transcribed RNA Sequence (5' → 3')";
        if (seqOutputDisplay) seqOutputDisplay.textContent = rna;
        if (seqOutputCard) seqOutputCard.style.display = 'block';
      });
    }

    const seqTranslateBtn = document.getElementById('seqTranslateBtn');
    if (seqTranslateBtn) {
      seqTranslateBtn.addEventListener('click', () => {
        const engine = getSequenceLabEngine();
        if (!engine) return showToast('Sequence Lab engine is loading. Please try again.', 'info');
        const raw = (seqInputText ? seqInputText.value : '').trim();
        if (!raw) return showToast('Please enter a sequence first.', 'info');
        const parsed = engine.parseFasta(raw);
        if (parsed.type === 'PROTEIN') {
          return showToast('Translation applies to nucleotide sequences.', 'warning');
        }
        const frames = engine.translate6Frames(parsed.sequence);
        let out = `--- 6-FRAME PEPTIDE TRANSLATION ---\n`;
        out += `Frame +1: ${frames.framePlus1}\n\n`;
        out += `Frame +2: ${frames.framePlus2}\n\n`;
        out += `Frame +3: ${frames.framePlus3}\n\n`;
        out += `Frame -1: ${frames.frameMinus1}\n\n`;
        out += `Frame -2: ${frames.frameMinus2}\n\n`;
        out += `Frame -3: ${frames.frameMinus3}\n`;
        if (seqOutputTitle) seqOutputTitle.textContent = '6-Frame Peptide Translation';
        if (seqOutputDisplay) seqOutputDisplay.textContent = out;
        if (seqOutputCard) seqOutputCard.style.display = 'block';
      });
    }

    const seqOrfBtn = document.getElementById('seqOrfBtn');
    if (seqOrfBtn) {
      seqOrfBtn.addEventListener('click', () => {
        const engine = getSequenceLabEngine();
        if (!engine) return showToast('Sequence Lab engine is loading. Please try again.', 'info');
        const raw = (seqInputText ? seqInputText.value : '').trim();
        if (!raw) return showToast('Please enter a sequence first.', 'info');
        const parsed = engine.parseFasta(raw);
        if (parsed.type === 'PROTEIN') {
          return showToast('ORF search applies to nucleotide sequences.', 'warning');
        }
        const orfs = engine.findORFs(parsed.sequence, 10);
        if (seqOrfTableBody) {
          if (orfs.length === 0) {
            seqOrfTableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted);">No open reading frames found with length >= 10 aa.</td></tr>`;
          } else {
            seqOrfTableBody.innerHTML = orfs.map(o => `
              <tr>
                <td><strong>${o.frame > 0 ? '+' + o.frame : o.frame}</strong></td>
                <td>${o.strand}</td>
                <td>${o.startNt}</td>
                <td>${o.stopNt}</td>
                <td>${o.lengthAa} aa (${o.lengthNt} nt)</td>
                <td style="font-family:monospace; font-size:0.82rem; word-break:break-all;">${o.proteinSeq}</td>
              </tr>
            `).join('');
          }
        }
        if (seqOrfCard) seqOrfCard.style.display = 'block';
      });
    }

    const seqAlignToggleBtn = document.getElementById('seqAlignToggleBtn');
    if (seqAlignToggleBtn) {
      seqAlignToggleBtn.addEventListener('click', () => {
        if (!seqAlignCard) return;
        seqAlignCard.style.display = seqAlignCard.style.display === 'none' ? 'block' : 'none';
      });
    }

    const seqRunAlignBtn = document.getElementById('seqRunAlignBtn');
    if (seqRunAlignBtn) {
      seqRunAlignBtn.addEventListener('click', () => {
        const engine = getSequenceLabEngine();
        if (!engine) return showToast('Sequence Lab engine is loading. Please try again.', 'info');
        const rawQuery = (seqInputText ? seqInputText.value : '').trim();
        const rawSubj = (seqAlignSubjectText ? seqAlignSubjectText.value : '').trim();
        if (!rawQuery || !rawSubj) {
          return showToast('Please enter both Query and Subject sequences to align.', 'info');
        }
        const queryParsed = engine.parseFasta(rawQuery);
        const subjParsed = engine.parseFasta(rawSubj);
        const alignResult = engine.alignSmithWaterman(queryParsed.sequence, subjParsed.sequence);

        if (seqAlignStats) {
          seqAlignStats.innerHTML = `
            <span>Alignment Score: <strong>${alignResult.score}</strong></span> &bull;
            <span>Identity: <strong>${alignResult.identityPct}%</strong> (${alignResult.identities}/${alignResult.alignmentLength})</span>
          `;
        }
        if (seqAlignTracebackDisplay) {
          seqAlignTracebackDisplay.textContent =
            `Query:   ${alignResult.alignedA}\n` +
            `         ${alignResult.matchVisual}\n` +
            `Subject: ${alignResult.alignedB}`;
        }
        if (seqAlignResultBox) seqAlignResultBox.style.display = 'block';
      });
    }

    const seqBlastBtn = document.getElementById('seqBlastBtn');
    if (seqBlastBtn) {
      seqBlastBtn.addEventListener('click', () => {
        if (!seqBlastCard) return;
        seqBlastCard.style.display = seqBlastCard.style.display === 'none' ? 'block' : 'none';
      });
    }

    const seqAlphaFoldBtn = document.getElementById('seqAlphaFoldBtn');
    if (seqAlphaFoldBtn) {
      seqAlphaFoldBtn.addEventListener('click', () => {
        const raw = (seqInputText ? seqInputText.value : '').trim();
        if (!raw) {
          return showToast('Please enter or load a protein amino acid sequence first.', 'info');
        }
        const engine = getSequenceLabEngine();
        if (engine) {
          const parsed = engine.parseFasta(raw);
          if (parsed && (parsed.type === 'DNA' || parsed.type === 'RNA')) {
            return showToast('DNA/RNA detected. AlphaFold models protein amino acid sequences — use Translate first!', 'warning', 4500);
          }
        }
        switchView('alphafold', raw);
      });
    }

    if (blastSubmitBtn) {
      blastSubmitBtn.addEventListener('click', async () => {
        const engine = getSequenceLabEngine();
        if (!engine) {
          return showToast('NCBI BLAST engine is loading. Please try again in a moment.', 'warning');
        }

        const raw = (seqInputText ? seqInputText.value : '').trim();
        if (!raw) return showToast('Please enter a query sequence for BLAST search.', 'info');
        const parsed = engine.parseFasta(raw);
        if (!parsed.isValid) {
          return showToast(parsed.error || 'Invalid sequence format.', 'warning');
        }

        if (parsed.sequence.length < 15) {
          return showToast('NCBI BLAST requires a query sequence of at least 15 characters.', 'warning');
        }

        let program = blastProgramSelect ? blastProgramSelect.value : (parsed.type === 'PROTEIN' ? 'blastp' : 'blastn');
        if (parsed.type === 'PROTEIN' && program === 'blastn') {
          program = 'blastp';
          if (blastProgramSelect) blastProgramSelect.value = 'blastp';
          showToast('Protein sequence detected. Automatically switched BLAST program to blastp.', 'info');
        } else if ((parsed.type === 'DNA' || parsed.type === 'RNA') && program === 'blastp') {
          program = 'blastn';
          if (blastProgramSelect) blastProgramSelect.value = 'blastn';
          showToast('Nucleotide sequence detected. Automatically switched BLAST program to blastn.', 'info');
        }

        // Lock button to prevent duplicate submissions
        blastSubmitBtn.disabled = true;
        const originalBtnHtml = blastSubmitBtn.innerHTML;
        blastSubmitBtn.innerHTML = '<span class="auth-spinner" aria-hidden="true">⏳</span> Submitting...';

        if (blastStatusIndicator) blastStatusIndicator.style.display = 'flex';
        if (blastStatusText) blastStatusText.textContent = `Submitting ${program} query to NCBI BLAST...`;
        if (blastHitsContainer) blastHitsContainer.style.display = 'none';

        try {
          const submitFn = typeof engine.submitBlast === 'function' ? engine.submitBlast : engine.submitBlastQuery;
          if (typeof submitFn !== 'function') {
            throw new Error('NCBI BLAST submit method is not available on SequenceLabEngine.');
          }

          const submitRes = await submitFn.call(engine, parsed.sequence, program);
          if (!submitRes || !submitRes.ok) {
            throw new Error((submitRes && submitRes.error) || 'Failed to submit BLAST job to NCBI.');
          }

          const rid = submitRes.rid;
          if (blastRidBadge) {
            blastRidBadge.textContent = `RID: ${rid}`;
            blastRidBadge.style.display = 'inline-block';
          }
          if (blastStatusText) blastStatusText.textContent = `NCBI RID ${rid} queued. Polling status...`;

          let isReady = false;
          let attempts = 0;
          const maxAttempts = 45;
          const pollFn = typeof engine.pollBlastStatus === 'function' ? engine.pollBlastStatus : engine.checkBlastStatus;
          if (typeof pollFn !== 'function') {
            throw new Error('NCBI BLAST status polling method is not available on SequenceLabEngine.');
          }

          while (!isReady && attempts < maxAttempts) {
            attempts++;
            await new Promise(r => setTimeout(r, 4500));
            if (blastStatusText) blastStatusText.textContent = `Checking NCBI RID ${rid} status (attempt ${attempts}/${maxAttempts})...`;
            const pollRes = await pollFn.call(engine, rid);
            if (pollRes.status === 'READY') {
              isReady = true;
            } else if (pollRes.status === 'FAILED') {
              throw new Error('NCBI BLAST search returned status FAILED or expired.');
            }
          }

          if (isReady) {
            if (blastStatusText) blastStatusText.textContent = 'Results ready! Downloading alignments...';
            const fetchFn = typeof engine.fetchBlastResults === 'function' ? engine.fetchBlastResults : engine.getBlastResults;
            if (typeof fetchFn !== 'function') {
              throw new Error('NCBI BLAST results fetching method is not available on SequenceLabEngine.');
            }
            const hits = await fetchFn.call(engine, rid, program);

            if (blastHitsTableBody) {
              if (!hits || hits.length === 0) {
                blastHitsTableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:1.5rem; color:var(--text-muted);">No significant sequence similarities found in NCBI database for this query.</td></tr>`;
              } else {
                blastHitsTableBody.innerHTML = hits.map((h, idx) => `
                  <tr>
                    <td><strong>${h.accession}</strong></td>
                    <td style="max-width:320px; word-break:break-word;">${h.title}</td>
                    <td><span class="seq-badge" style="background:#e0f2fe; color:#0369a1;">${h.evalue}</span></td>
                    <td>${h.bitScore}</td>
                    <td><span class="seq-badge" style="background:#f0fdf4; color:#15803d;">${h.identityPct || 'N/A'}</span></td>
                    <td>
                      <div style="display:flex; gap:0.5rem; align-items:center;">
                        <a href="${h.genBankUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--color-primary); font-weight:600; font-size:0.85rem;">GenBank ↗</a>
                        ${h.querySeq ? `<button type="button" class="btn-sm btn-view-align" data-hit-index="${idx}" style="padding:2px 8px; font-size:0.75rem; border:1px solid #cbd5e1; border-radius:4px; cursor:pointer;">View</button>` : ''}
                      </div>
                    </td>
                  </tr>
                  ${h.querySeq ? `
                  <tr id="align-row-${idx}" style="display:none; background:rgba(241,245,249,0.5);">
                    <td colspan="6" style="padding:0.75rem 1rem;">
                      <div style="font-size:0.8rem; margin-bottom:0.4rem; color:var(--text-muted);">
                        <strong>Alignment:</strong> Identities: ${h.identities || h.identityPct} | Gaps: ${h.gaps || '0%'} ${h.strand ? `| Strand: ${h.strand}` : ''}
                      </div>
                      <pre style="font-family:monospace; font-size:0.75rem; background:#0f172a; color:#38bdf8; padding:0.6rem; border-radius:4px; overflow-x:auto; margin:0;">
Query  ${String(h.queryStart || 1).padEnd(4)}  ${h.querySeq}  ${h.queryEnd || ''}
Sbjct  ${String(h.sbjctStart || 1).padEnd(4)}  ${h.sbjctSeq}  ${h.sbjctEnd || ''}</pre>
                    </td>
                  </tr>` : ''}
                `).join('');

                // Attach alignment toggle button listeners
                const alignBtns = blastHitsTableBody.querySelectorAll('.btn-view-align');
                alignBtns.forEach(btn => {
                  btn.addEventListener('click', (e) => {
                    const idx = e.currentTarget.getAttribute('data-hit-index');
                    const row = document.getElementById(`align-row-${idx}`);
                    if (row) {
                      const isHidden = row.style.display === 'none';
                      row.style.display = isHidden ? 'table-row' : 'none';
                      btn.textContent = isHidden ? 'Hide' : 'View';
                    }
                  });
                });
              }
            }
            if (blastHitsContainer) blastHitsContainer.style.display = 'block';
            if (blastStatusText) blastStatusText.textContent = `BLAST completed successfully. Top ${hits ? hits.length : 0} NCBI GenBank matches shown.`;
          } else {
            if (blastStatusText) {
              const safeRid = String(rid).replace(/[^A-Za-z0-9_-]/g, '');
              blastStatusText.innerHTML = `Search is still queued on NCBI servers. Your RID is <strong>${safeRid}</strong> — <a href="https://blast.ncbi.nlm.nih.gov/Blast.cgi?CMD=Get&RID=${encodeURIComponent(safeRid)}" target="_blank" rel="noopener noreferrer" style="color:var(--color-primary); text-decoration:underline;">View results on NCBI ↗</a>`;
            }
          }
        } catch (err) {
          if (blastStatusText) blastStatusText.textContent = `NCBI Error: ${err.message}`;
          showToast(`BLAST error: ${err.message}`, 'error');
        } finally {
          // Re-enable submit button
          blastSubmitBtn.disabled = false;
          blastSubmitBtn.innerHTML = originalBtnHtml;
        }
      });
    }

    const seqLoadDnaSampleBtn = document.getElementById('seqLoadDnaSampleBtn');
    if (seqLoadDnaSampleBtn) {
      seqLoadDnaSampleBtn.addEventListener('click', () => {
        if (seqInputText) {
          seqInputText.value = `>Aequorea_victoria_GFP_Gene (717 bp)
ATGAGCAAAGGAGAAGAACTTTTCACTGGAGTTGTCCCAATTCTTGTTGAATTAGATGGTGATGTTAATGGGCACAAATTTTCTGTCAGTGGAGAGGGTGAAGGTGATGCAACATACGGAAAACTTACCCTTAAATTTATTTGCACTACTGGAAAACTACCTGTTCCATGGCCAACACTTGTCACTACTTTCTCTTATGGTGTTCAATGCTTTTCAAGATACCCAGATCATATGAAACAGCATGACTTTTTCAAGAGTGCCATGCCCGAAGGTTATGTACAGGAAAGAACTATATTTTTCAAAGATGACGGGAACTACAAGACACGTGCTGAAGTCAAGTTTGAAGGTGATACCCTTGTTAATAGAATCGAGTTAAAAGGTATTGATTTTAAAGAAGATGGAAACATTCTTGGACACAAATTGGAATACAACTATAACTCACACAATGTATACATCATGGCAGACAAACAAAAGAATGGAATCAAAGTTAACTTCAAAATTAGACACAACATTGAAGATGGAAGCGTTCAACTAGCAGACCATTATCAACAAAATACTCCAATTGGCGATGGCCCTGTCCTTTTACCAGACAACCATTACCTGTCCACACAATCTGCCCTTTCGAAAGATCCCAACGAAAAGAGAGACCACATGGTCCTTCTTGAGTTTGTAACAGCTGCTGGGATTACACATGGCATGGATGAACTATACAAATAA`;
          if (seqOriginBadge) {
            seqOriginBadge.textContent = 'Database Preset (A. victoria GFP)';
            seqOriginBadge.style.color = '#059669';
            seqOriginBadge.style.background = 'rgba(16,185,129,0.12)';
          }
          analyzeSequence();
        }
      });
    }

    const seqLoadProteinSampleBtn = document.getElementById('seqLoadProteinSampleBtn');
    if (seqLoadProteinSampleBtn) {
      seqLoadProteinSampleBtn.addEventListener('click', () => {
        if (seqInputText) {
          seqInputText.value = `>Homo_sapiens_Insulin_Precursor (110 aa)
MALWMRLLPLLALLALWGPDPAAAFVNQHLCGSHLVEALYLVCGERGFFYTPKTRREAEDLQVGQVELGGGPGAGSLQPLALEGSLQKRGIVEQCCTSICSLYQLENYCN`;
          if (seqOriginBadge) {
            seqOriginBadge.textContent = 'Database Preset (H. sapiens Insulin)';
            seqOriginBadge.style.color = '#7c3aed';
            seqOriginBadge.style.background = 'rgba(124,58,237,0.12)';
          }
          analyzeSequence();
        }
      });
    }

    const seqClearBtn = document.getElementById('seqClearBtn');
    if (seqClearBtn) {
      seqClearBtn.addEventListener('click', () => {
        if (seqInputText) seqInputText.value = '';
        if (seqOriginBadge) {
          seqOriginBadge.textContent = 'No Sequence';
          seqOriginBadge.style.color = 'var(--text-muted)';
          seqOriginBadge.style.background = 'var(--bg-hover)';
        }
        if (seqMetricsCard) seqMetricsCard.style.display = 'none';
        if (seqOutputCard) seqOutputCard.style.display = 'none';
        if (seqOrfCard) seqOrfCard.style.display = 'none';
        if (seqAlignCard) seqAlignCard.style.display = 'none';
        if (seqBlastCard) seqBlastCard.style.display = 'none';
      });
    }

    if (seqInputText) {
      seqInputText.addEventListener('input', () => {
        if (seqOriginBadge && seqInputText.value.trim()) {
          if (!seqOriginBadge.textContent.startsWith('Database Preset') && !seqOriginBadge.textContent.startsWith('Imported')) {
            seqOriginBadge.textContent = 'User Provided';
            seqOriginBadge.style.color = '#2563eb';
            seqOriginBadge.style.background = 'rgba(37,99,235,0.12)';
          }
        }
      });
    }

    const seqFileInput = document.getElementById('seqFileInput');
    if (seqFileInput) {
      seqFileInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          if (seqInputText) {
            seqInputText.value = ev.target.result;
            if (seqOriginBadge) {
              seqOriginBadge.textContent = `Imported File (${file.name})`;
              seqOriginBadge.style.color = '#d97706';
              seqOriginBadge.style.background = 'rgba(217,119,6,0.12)';
            }
            analyzeSequence();
          }
        };
        reader.readAsText(file);
      });
    }

    const seqCopyBtn = document.getElementById('seqCopyBtn');
    if (seqCopyBtn) {
      seqCopyBtn.addEventListener('click', () => {
        const text = seqOutputDisplay ? seqOutputDisplay.textContent : '';
        if (text) {
          navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard!', 'success'));
        }
      });
    }

    const seqDownloadFastaBtn = document.getElementById('seqDownloadFastaBtn');
    if (seqDownloadFastaBtn) {
      seqDownloadFastaBtn.addEventListener('click', () => {
        const text = seqOutputDisplay ? seqOutputDisplay.textContent : '';
        if (!text) return;
        const blob = new Blob([`>BioBuddy_Export\n${text}`], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'biobuddy_sequence.fasta';
        a.click();
        URL.revokeObjectURL(url);
      });
    }
  }

  // Graph Studio Controller
  let graphStudioInitialized = false;
  let currentGraphEngine = null;

  function initGraphStudio() {
    if (graphStudioInitialized) {
      if (currentGraphEngine) currentGraphEngine.render();
      return;
    }
    graphStudioInitialized = true;

    if (!window.BioBuddyGraphStudio) return;
    currentGraphEngine = new window.BioBuddyGraphStudio('gsPlotCanvas');
    window.graphStudioEngine = currentGraphEngine;

    const gsTitleInput = document.getElementById('gsTitleInput');
    const gsXLabelInput = document.getElementById('gsXLabelInput');
    const gsYLabelInput = document.getElementById('gsYLabelInput');
    const gsTypeSelect = document.getElementById('gsTypeSelect');
    const gsColorSelect = document.getElementById('gsColorSelect');
    const gsDataTableBody = document.getElementById('gsDataTableBody');
    const statN = document.getElementById('statN');
    const statMean = document.getElementById('statMean');
    const statMedian = document.getElementById('statMedian');
    const statSd = document.getElementById('statSd');
    const statSem = document.getElementById('statSem');
    const statR2 = document.getElementById('statR2');
    const statRegressionEquationBox = document.getElementById('statRegressionEquationBox');

    function syncTableFromEngine() {
      if (!gsDataTableBody) return;
      gsDataTableBody.innerHTML = '';
      currentGraphEngine.dataPoints.forEach((p) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><input type="text" class="gs-input gs-cell-x" value="${p.x}"></td>
          <td><input type="number" step="any" class="gs-input gs-cell-y" value="${p.y}"></td>
          <td><input type="text" class="gs-input gs-cell-label" value="${p.label || ''}"></td>
          <td><button type="button" class="btn-sm btn-delete-row" style="color:#ef4444;" title="Delete Row">&times;</button></td>
        `;
        tr.querySelector('.btn-delete-row').addEventListener('click', () => {
          tr.remove();
        });
        gsDataTableBody.appendChild(tr);
      });
    }

    function readTableToEngine() {
      if (!gsDataTableBody) return;
      const rows = gsDataTableBody.querySelectorAll('tr');
      const points = [];
      rows.forEach(r => {
        const xIn = r.querySelector('.gs-cell-x');
        const yIn = r.querySelector('.gs-cell-y');
        const labelIn = r.querySelector('.gs-cell-label');
        if (xIn && yIn) {
          const rawX = xIn.value.trim();
          const rawY = parseFloat(yIn.value);
          if (!isNaN(rawY)) {
            const numX = parseFloat(rawX);
            points.push({
              x: isNaN(numX) ? rawX : numX,
              y: rawY,
              label: labelIn ? labelIn.value.trim() : rawX
            });
          }
        }
      });
      currentGraphEngine.dataPoints = points;
      if (gsTitleInput) currentGraphEngine.title = gsTitleInput.value.trim();
      if (gsXLabelInput) currentGraphEngine.currentXLabel = gsXLabelInput.value.trim();
      if (gsYLabelInput) currentGraphEngine.currentYLabel = gsYLabelInput.value.trim();
    }

    function updateStatsAndRender() {
      const type = gsTypeSelect ? gsTypeSelect.value : 'scatter';
      const color = gsColorSelect ? gsColorSelect.value : '#10b981';
      currentGraphEngine.render(type, color);

      const stats = currentGraphEngine.calculateStatistics();
      if (statN) statN.textContent = stats.count;
      if (stats.count > 0) {
        if (statMean) statMean.textContent = stats.mean.toFixed(2);
        if (statMedian) statMedian.textContent = stats.median.toFixed(2);
        if (statSd) statSd.textContent = stats.sd.toFixed(2);
        if (statSem) statSem.textContent = stats.sem.toFixed(2);
      } else {
        if (statMean) statMean.textContent = '--';
        if (statMedian) statMedian.textContent = '--';
        if (statSd) statSd.textContent = '--';
        if (statSem) statSem.textContent = '--';
      }

      if (stats.regression && statR2) {
        statR2.textContent = stats.regression.r2.toFixed(3);
        if (statRegressionEquationBox) {
          statRegressionEquationBox.textContent = `Linear Regression Fit: ${stats.regression.equation} (R² = ${stats.regression.r2})`;
          statRegressionEquationBox.style.display = 'block';
        }
      } else {
        if (statR2) statR2.textContent = '--';
        if (statRegressionEquationBox) statRegressionEquationBox.style.display = 'none';
      }
    }

    // Data Integrity: Start with clean empty workspace (no fabricated default curve auto-plotted)
    currentGraphEngine.dataPoints = [];
    currentGraphEngine.title = 'Experimental Data Plot';
    currentGraphEngine.currentXLabel = 'X-Axis';
    currentGraphEngine.currentYLabel = 'Y-Axis';
    if (gsTitleInput) gsTitleInput.value = currentGraphEngine.title;
    if (gsXLabelInput) gsXLabelInput.value = currentGraphEngine.currentXLabel;
    if (gsYLabelInput) gsYLabelInput.value = currentGraphEngine.currentYLabel;
    if (gsTypeSelect) gsTypeSelect.value = 'scatter';
    syncTableFromEngine();
    updateStatsAndRender();

    const gsPresetSelect = document.getElementById('gsPresetSelect');
    if (gsPresetSelect) {
      gsPresetSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        if (!val) return;
        currentGraphEngine.loadPreset(val);
        if (gsTitleInput) gsTitleInput.value = currentGraphEngine.title;
        if (gsXLabelInput) gsXLabelInput.value = currentGraphEngine.currentXLabel;
        if (gsYLabelInput) gsYLabelInput.value = currentGraphEngine.currentYLabel;
        if (gsTypeSelect && currentGraphEngine.currentChartType) {
          gsTypeSelect.value = currentGraphEngine.currentChartType;
        }
        syncTableFromEngine();
        updateStatsAndRender();
        showToast(`Loaded simulated example dataset: "${val}". Clearly labelled as simulated data.`, 'info');
      });
    }

    if (gsTypeSelect) gsTypeSelect.addEventListener('change', updateStatsAndRender);
    if (gsColorSelect) gsColorSelect.addEventListener('change', updateStatsAndRender);

    const gsPlotBtn = document.getElementById('gsPlotBtn');
    if (gsPlotBtn) {
      gsPlotBtn.addEventListener('click', () => {
        readTableToEngine();
        updateStatsAndRender();
        showToast('Chart and statistical metrics updated!', 'success');
      });
    }

    const gsAddRowBtn = document.getElementById('gsAddRowBtn');
    if (gsAddRowBtn) {
      gsAddRowBtn.addEventListener('click', () => {
        if (!gsDataTableBody) return;
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><input type="text" class="gs-input gs-cell-x" value=""></td>
          <td><input type="number" step="any" class="gs-input gs-cell-y" value=""></td>
          <td><input type="text" class="gs-input gs-cell-label" value=""></td>
          <td><button type="button" class="btn-sm btn-delete-row" style="color:#ef4444;" title="Delete Row">&times;</button></td>
        `;
        tr.querySelector('.btn-delete-row').addEventListener('click', () => tr.remove());
        gsDataTableBody.appendChild(tr);
      });
    }

    const gsClearDataBtn = document.getElementById('gsClearDataBtn');
    if (gsClearDataBtn) {
      gsClearDataBtn.addEventListener('click', () => {
        if (gsDataTableBody) gsDataTableBody.innerHTML = '';
        currentGraphEngine.dataPoints = [];
        updateStatsAndRender();
      });
    }

    const gsCsvFileInput = document.getElementById('gsCsvFileInput');
    if (gsCsvFileInput) {
      gsCsvFileInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          currentGraphEngine.parseCsv(ev.target.result);
          if (gsXLabelInput) gsXLabelInput.value = currentGraphEngine.currentXLabel;
          if (gsYLabelInput) gsYLabelInput.value = currentGraphEngine.currentYLabel;
          syncTableFromEngine();
          updateStatsAndRender();
          showToast('Imported CSV dataset successfully!', 'success');
        };
        reader.readAsText(file);
      });
    }

    const gsDownloadCsvBtn = document.getElementById('gsDownloadCsvBtn');
    if (gsDownloadCsvBtn) {
      gsDownloadCsvBtn.addEventListener('click', () => {
        readTableToEngine();
        const csvStr = currentGraphEngine.toCsv();
        const blob = new Blob([csvStr], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${(currentGraphEngine.title || 'dataset').replace(/\s+/g, '_').toLowerCase()}.csv`;
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    const gsDownloadPngBtn = document.getElementById('gsDownloadPngBtn');
    if (gsDownloadPngBtn) {
      gsDownloadPngBtn.addEventListener('click', () => {
        const canvas = document.getElementById('gsPlotCanvas');
        if (!canvas) return;
        const link = document.createElement('a');
        link.download = `${(currentGraphEngine.title || 'scientific_plot').replace(/\s+/g, '_').toLowerCase()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    }

    const gsAskAiBtn = document.getElementById('gsAskAiBtn');
    const gsAiCard = document.getElementById('gsAiExplanationCard');
    const gsAiLoading = document.getElementById('gsAiLoading');
    const gsAiContent = document.getElementById('gsAiContent');
    const gsAiError = document.getElementById('gsAiError');
    const gsAiFooter = document.getElementById('gsAiFooter');
    const gsCloseAiCardBtn = document.getElementById('gsCloseAiCardBtn');
    const gsContinueInTutorBtn = document.getElementById('gsContinueInTutorBtn');

    if (gsCloseAiCardBtn && gsAiCard) {
      gsCloseAiCardBtn.addEventListener('click', () => {
        gsAiCard.style.display = 'none';
      });
    }

    if (gsAskAiBtn) {
      gsAskAiBtn.addEventListener('click', async () => {
        readTableToEngine();
        if (!currentGraphEngine.dataPoints || currentGraphEngine.dataPoints.length === 0) {
          showToast('Please enter or import experimental data points before requesting an AI interpretation.', 'warning');
          return;
        }

        const stats = currentGraphEngine.calculateStatistics();
        const summaryPrompt = `I am analyzing experimental scientific data in BioBuddy Graph Studio:
Chart Title: "${currentGraphEngine.title}"
X-Axis: "${currentGraphEngine.currentXLabel}" vs Y-Axis: "${currentGraphEngine.currentYLabel}"
Sample Size (N): ${stats.count}
Mean: ${stats.mean}, Median: ${stats.median}, Std Dev: ${stats.sd}, SEM: ${stats.sem}
${stats.regression ? `Linear Regression Fit: ${stats.regression.equation} (R² = ${stats.regression.r2})` : ''}
Data Points Sample: ${JSON.stringify(currentGraphEngine.dataPoints.slice(0, 10))}

Please provide a rigorous biological interpretation of this experimental dataset:
1. Explain the scientific meaning of this curve/trend and whether it indicates enzyme kinetics, microbial growth phases, standard calibration, or dose-response.
2. Discuss the statistical confidence based on the regression and variance.
3. Suggest 3 concrete next laboratory experimental steps or validation assays.`;

        if (gsAiCard) {
          gsAiCard.style.display = 'block';
          gsAiCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        if (gsAiLoading) gsAiLoading.style.display = 'block';
        if (gsAiContent) gsAiContent.textContent = '';
        if (gsAiError) gsAiError.style.display = 'none';
        if (gsAiFooter) gsAiFooter.style.display = 'none';

        try {
          const headers = { 'Content-Type': 'application/json' };
          if (window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated()) {
            const session = window.BioBuddyAuth.getSession();
            if (session && session.access_token) {
              headers['Authorization'] = `Bearer ${session.access_token}`;
            }
          }

          const res = await fetch('/api/ai/chat', {
            method: 'POST',
            headers,
            body: JSON.stringify({ prompt: summaryPrompt, message: summaryPrompt })
          });

          const data = await res.json();
          if (!res.ok) {
            throw new Error(data.message || data.error || `Server responded with ${res.status}`);
          }

          const aiAnswer = data.text || data.reply || data.answer || data.message || 'No interpretation generated.';
          if (gsAiContent) {
            if (aiAssistant && typeof aiAssistant.formatMarkdown === 'function') {
              gsAiContent.innerHTML = aiAssistant.formatMarkdown(aiAnswer);
            } else {
              gsAiContent.textContent = aiAnswer;
            }
            if (window.BioBuddyScientific && typeof window.BioBuddyScientific.renderElement === 'function') {
              window.BioBuddyScientific.renderElement(gsAiContent);
            }
          }
          if (gsAiFooter) gsAiFooter.style.display = 'flex';

          if (gsContinueInTutorBtn) {
            gsContinueInTutorBtn.onclick = () => {
              switchView('askAi');
              const threadTitle = `Graph: ${currentGraphEngine.title || 'Experimental Analysis'}`;
              if (window.BioBuddyAiHistory && typeof window.BioBuddyAiHistory.createConversation === 'function') {
                try {
                  const conv = window.BioBuddyAiHistory.createConversation(threadTitle);
                  window.BioBuddyAiHistory.saveMessage(conv.id, 'user', summaryPrompt);
                  window.BioBuddyAiHistory.saveMessage(conv.id, 'assistant', aiAnswer);
                } catch (e) {}
              }
              if (aiAssistant) {
                aiAssistant.clearHistory();
                aiAssistant.history.push({ role: 'user', parts: [{ text: summaryPrompt }] });
                aiAssistant.history.push({ role: 'model', parts: [{ text: aiAnswer }] });
              }
              if (aiChatThread) {
                aiChatThread.innerHTML = '';
                appendAiMessage('user', summaryPrompt);
                const formatted = aiAssistant ? aiAssistant.formatMarkdown(aiAnswer) : escapeHtml(aiAnswer);
                appendAiMessage('assistant', formatted, true);
                aiChatThread.scrollTop = aiChatThread.scrollHeight;
              }
            };
          }
        } catch (err) {
          console.error('[GraphStudio] AI interpretation error:', err);
          if (gsAiError) {
            gsAiError.textContent = `Unable to generate AI interpretation: ${err.message}. Check connection and try again.`;
            gsAiError.style.display = 'block';
          }
        } finally {
          if (gsAiLoading) gsAiLoading.style.display = 'none';
        }
      });
    }
  }

  // BioExcel Controller
  let bioExcelInitialized = false;
  let currentExcelEngine = null;

  function initBioExcel() {
    if (bioExcelInitialized) return;
    bioExcelInitialized = true;

    if (!window.BioBuddyBioExcel) return;
    const { BioExcelEngine, REAGENT_PRESETS } = window.BioBuddyBioExcel;
    currentExcelEngine = new BioExcelEngine(6, 100);
    window.bioExcelEngine = currentExcelEngine;

    const excelGridHead = document.getElementById('excelGridHead');
    const excelGridBody = document.getElementById('excelGridBody');

    const tabBtns = document.querySelectorAll('.excel-tab-btn');
    const tabContents = document.querySelectorAll('.excel-tab-content');

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        tabContents.forEach(tc => {
          if (tc.id === `tab${targetTab.charAt(0).toUpperCase() + targetTab.slice(1)}`) {
            tc.classList.add('active');
          } else {
            tc.classList.remove('active');
          }
        });
      });
    });

    function getCellInput(r, c) {
      if (!excelGridBody) return null;
      return excelGridBody.querySelector(`input[data-row="${r}"][data-col="${c}"]`);
    }

    function focusCell(r, c, startEditing = false) {
      if (!currentExcelEngine || !currentExcelEngine.rows) return false;
      const numRows = currentExcelEngine.rows.length;
      const numCols = currentExcelEngine.columns.length;
      if (r < 0 || r >= numRows || c < 0 || c >= numCols) return false;

      const targetInp = getCellInput(r, c);
      if (!targetInp) return false;

      targetInp.focus();
      if (startEditing) {
        targetInp._isEditing = true;
      } else {
        targetInp._isEditing = false;
        try {
          targetInp.select();
        } catch (_) {}
      }

      try {
        targetInp.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      } catch (_) {}

      return true;
    }

    function commitCell(r, c, inp) {
      if (!currentExcelEngine || !currentExcelEngine.rows[r]) return;
      const val = inp.value;
      currentExcelEngine.setCellValue(r, c, val);
      inp._originalValue = val;
      inp._isEditing = false;

      if (val.startsWith('=')) {
        const evalResult = currentExcelEngine.evaluateFormula(val);
        inp.value = evalResult;
        inp.title = `Formula: ${val}`;
        inp.style.fontWeight = '600';
        inp.style.color = 'var(--color-primary)';
      } else {
        inp.title = '';
        inp.style.fontWeight = '';
        inp.style.color = '';
      }

      refreshGridFormulas(r, c);
    }

    function refreshGridFormulas(sourceR, sourceC) {
      if (!currentExcelEngine || !currentExcelEngine.rows) return;
      currentExcelEngine.rows.forEach((row, r) => {
        row.forEach((cellVal, c) => {
          if (r === sourceR && c === sourceC) return;
          const raw = String(cellVal || '');
          if (raw.startsWith('=')) {
            const cellInp = getCellInput(r, c);
            if (cellInp && document.activeElement !== cellInp) {
              const evalResult = currentExcelEngine.evaluateFormula(raw);
              cellInp.value = evalResult;
              cellInp.title = `Formula: ${raw}`;
              cellInp.style.fontWeight = '600';
              cellInp.style.color = 'var(--color-primary)';
            }
          }
        });
      });
    }

    function renderExcelGrid() {
      if (!excelGridHead || !excelGridBody) return;
      excelGridHead.innerHTML = '';
      const headTr = document.createElement('tr');
      currentExcelEngine.columns.forEach((colName, idx) => {
        const colLetter = String.fromCharCode(65 + idx);
        const th = document.createElement('th');
        th.className = 'excel-col-header-cell';

        const letterSpan = document.createElement('span');
        letterSpan.className = 'excel-col-letter';
        letterSpan.textContent = colLetter;

        const hdrInput = document.createElement('input');
        hdrInput.type = 'text';
        hdrInput.className = 'excel-col-header-input';
        hdrInput.value = colName || '';
        hdrInput.placeholder = `Heading ${colLetter}`;
        hdrInput.setAttribute('aria-label', `Column ${colLetter} heading`);
        hdrInput.addEventListener('input', () => {
          currentExcelEngine.columns[idx] = hdrInput.value;
        });
        hdrInput.addEventListener('blur', () => {
          currentExcelEngine.columns[idx] = hdrInput.value.trim();
          hdrInput.value = currentExcelEngine.columns[idx];
        });
        hdrInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            currentExcelEngine.columns[idx] = hdrInput.value.trim();
            focusCell(0, idx, false);
          }
        });

        th.appendChild(letterSpan);
        th.appendChild(hdrInput);
        headTr.appendChild(th);
      });
      excelGridHead.appendChild(headTr);
      excelGridBody.innerHTML = '';

      currentExcelEngine.rows.forEach((row, rIdx) => {
        const tr = document.createElement('tr');
        row.forEach((cellVal, cIdx) => {
          const td = document.createElement('td');
          const inp = document.createElement('input');
          inp.type = 'text';
          inp.dataset.row = String(rIdx);
          inp.dataset.col = String(cIdx);
          inp.setAttribute('aria-label', `Cell ${String.fromCharCode(65 + cIdx)}${rIdx + 1}`);

          const raw = cellVal || '';
          if (raw.startsWith('=')) {
            const evalResult = currentExcelEngine.evaluateFormula(raw);
            inp.value = evalResult;
            inp.title = `Formula: ${raw}`;
            inp.style.fontWeight = '600';
            inp.style.color = 'var(--color-primary)';
          } else {
            inp.value = raw;
          }

          inp.addEventListener('focus', () => {
            const currentVal = currentExcelEngine.getCellValue(rIdx, cIdx);
            inp.value = currentVal;
            inp._originalValue = currentVal;
            inp._isEditing = false;
            try {
              inp.select();
            } catch (_) {}
          });

          inp.addEventListener('click', () => {
            if (inp._wasFocused) {
              inp._isEditing = true;
            }
            inp._wasFocused = true;
          });

          inp.addEventListener('dblclick', () => {
            inp._isEditing = true;
          });

          inp.addEventListener('input', () => {
            inp._isEditing = true;
          });

          inp.addEventListener('blur', () => {
            inp._wasFocused = false;
            commitCell(rIdx, cIdx, inp);
          });

          inp.addEventListener('keydown', (e) => {
            const numRows = currentExcelEngine.rows.length;
            const numCols = currentExcelEngine.columns.length;

            // 1. Enter / Shift+Enter
            if (e.key === 'Enter') {
              e.preventDefault();
              commitCell(rIdx, cIdx, inp);

              if (e.shiftKey) {
                if (rIdx > 0) {
                  focusCell(rIdx - 1, cIdx);
                }
              } else {
                if (rIdx < numRows - 1) {
                  focusCell(rIdx + 1, cIdx);
                } else {
                  const hasContent = currentExcelEngine.rows[rIdx].some(v => v && String(v).trim() !== '');
                  if (hasContent) {
                    const emptyRow = new Array(numCols).fill('');
                    currentExcelEngine.rows.push(emptyRow);
                    renderExcelGrid();
                    focusCell(rIdx + 1, cIdx);
                  }
                }
              }
              return;
            }

            // 2. Tab / Shift+Tab
            if (e.key === 'Tab') {
              e.preventDefault();
              commitCell(rIdx, cIdx, inp);

              if (e.shiftKey) {
                if (cIdx > 0) {
                  focusCell(rIdx, cIdx - 1);
                } else if (rIdx > 0) {
                  focusCell(rIdx - 1, numCols - 1);
                }
              } else {
                if (cIdx < numCols - 1) {
                  focusCell(rIdx, cIdx + 1);
                } else if (rIdx < numRows - 1) {
                  focusCell(rIdx + 1, 0);
                }
              }
              return;
            }

            // 3. Escape
            if (e.key === 'Escape') {
              e.preventDefault();
              inp.value = inp._originalValue !== undefined ? inp._originalValue : currentExcelEngine.getCellValue(rIdx, cIdx);
              inp._isEditing = false;
              try {
                inp.select();
              } catch (_) {}
              return;
            }

            // 4. F2
            if (e.key === 'F2') {
              e.preventDefault();
              inp._isEditing = true;
              const len = inp.value.length;
              try {
                inp.setSelectionRange(len, len);
              } catch (_) {}
              return;
            }

            // 5. Arrow Keys
            if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
              if (inp._isEditing) {
                return;
              }

              e.preventDefault();
              commitCell(rIdx, cIdx, inp);

              if (e.key === 'ArrowUp') {
                if (rIdx > 0) focusCell(rIdx - 1, cIdx);
              } else if (e.key === 'ArrowDown') {
                if (rIdx < numRows - 1) focusCell(rIdx + 1, cIdx);
              } else if (e.key === 'ArrowLeft') {
                if (cIdx > 0) focusCell(rIdx, cIdx - 1);
              } else if (e.key === 'ArrowRight') {
                if (cIdx < numCols - 1) focusCell(rIdx, cIdx + 1);
              }
              return;
            }
          });

          td.appendChild(inp);
          tr.appendChild(td);
        });
        excelGridBody.appendChild(tr);
      });
    }

    const sampleRows = [
      ['Control (0 uM)', '0.042', '0.045', '0.041', '0.043', 'Negative control baseline'],
      ['Treatment 10 uM', '0.185', '0.192', '0.179', '0.185', 'Low dose response'],
      ['Treatment 25 uM', '0.412', '0.408', '0.425', '0.415', 'Sub-maximal induction'],
      ['Treatment 50 uM', '0.785', '0.792', '0.774', '0.784', 'Half-maximal EC50'],
      ['Treatment 100 uM', '1.240', '1.232', '1.258', '1.243', 'Plateau peak response']
    ];

    // Data Integrity: Start with clean empty rows (no fabricated prefilled values)
    renderExcelGrid();

    const excelLoadDemoBtn = document.getElementById('excelLoadDemoBtn');
    if (excelLoadDemoBtn) {
      excelLoadDemoBtn.addEventListener('click', () => {
        sampleRows.forEach((r, idx) => {
          r.forEach((val, cIdx) => {
            currentExcelEngine.setCellValue(idx, cIdx, val);
          });
        });
        renderExcelGrid();
        const badge = document.getElementById('excelDataStatusBadge');
        if (badge) {
          badge.textContent = '(Example/Demo Data Loaded)';
          badge.style.background = '#fef3c7';
          badge.style.color = '#92400e';
        }
        showToast('Simulated laboratory assay example data loaded. Clearly labelled as Example/Demo Data.', 'info');
      });
    }

    const excelAddRowBtn = document.getElementById('excelAddRowBtn');
    if (excelAddRowBtn) {
      excelAddRowBtn.addEventListener('click', () => {
        const emptyRow = new Array(currentExcelEngine.columns.length).fill('');
        currentExcelEngine.rows.push(emptyRow);
        renderExcelGrid();
      });
    }

    const excelClearBtn = document.getElementById('excelClearBtn');
    if (excelClearBtn) {
      excelClearBtn.addEventListener('click', () => {
        if (confirm('Clear spreadsheet data and headings, and reset to 100 blank rows?')) {
          currentExcelEngine.columns = Array.from({ length: currentExcelEngine.columns.length }, () => '');
          currentExcelEngine.initGrid(currentExcelEngine.columns.length, 100);
          renderExcelGrid();
          const badge = document.getElementById('excelDataStatusBadge');
          if (badge) {
            badge.textContent = '(Clean Empty Sheet — 100+ editable rows)';
            badge.style.background = 'rgba(16,185,129,0.12)';
            badge.style.color = 'var(--color-primary)';
          }
          showToast('Spreadsheet reset to 100 clean blank rows.', 'info');
        }
      });
    }

    const excelAddColBtn = document.getElementById('excelAddColBtn');
    if (excelAddColBtn) {
      excelAddColBtn.addEventListener('click', () => {
        const colName = prompt('Enter new column title:', `Col ${currentExcelEngine.columns.length + 1}`);
        if (colName) {
          currentExcelEngine.columns.push(colName);
          currentExcelEngine.rows.forEach(r => r.push(''));
          renderExcelGrid();
        }
      });
    }

    const excelExportCsvBtn = document.getElementById('excelExportCsvBtn');
    if (excelExportCsvBtn) {
      excelExportCsvBtn.addEventListener('click', () => {
        const csv = currentExcelEngine.toCsv();
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'biobuddy_lab_sheet.csv';
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    const excelExportXlsBtn = document.getElementById('excelExportXlsBtn');
    if (excelExportXlsBtn) {
      excelExportXlsBtn.addEventListener('click', () => {
        const html = currentExcelEngine.toExcelHtml('BioBuddy Lab Experiment');
        const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'biobuddy_lab_sheet.xls';
        a.click();
        URL.revokeObjectURL(url);
        showToast('Exported formatted Excel (.xls) spreadsheet!', 'success');
      });
    }

    const excelGenReportBtn = document.getElementById('excelGenReportBtn');
    if (excelGenReportBtn) {
      excelGenReportBtn.addEventListener('click', () => {
        const dilBox = document.getElementById('dilutionResultCard');
        const molBox = document.getElementById('molarityResultCard');
        const specBox = document.getElementById('specResultCard');
        const normBox = document.getElementById('normResultCard');

        const reportHtml = currentExcelEngine.generateReport({
          title: 'Comprehensive Biotechnology Investigation Report',
          author: (window.BioBuddyAuth && window.BioBuddyAuth.user && window.BioBuddyAuth.user.email) || 'BioBuddy Scholar',
          dilutionRecipe: dilBox && dilBox.style.display !== 'none' ? dilBox.innerText : null,
          molarityMass: molBox && molBox.style.display !== 'none' ? molBox.innerText : null,
          spectroscopy: specBox && specBox.style.display !== 'none' ? specBox.innerText : null,
          normalization: normBox && normBox.style.display !== 'none' ? {
            mean: normBox.querySelector('.res-highlight') ? normBox.querySelector('.res-highlight').textContent : ''
          } : null
        });

        const reportWin = window.open('', '_blank');
        if (reportWin) {
          reportWin.document.write(reportHtml);
          reportWin.document.close();
        } else {
          const blob = new Blob([reportHtml], { type: 'text/html;charset=utf-8;' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'biobuddy_lab_report.html';
          a.click();
          URL.revokeObjectURL(url);
          showToast('Downloaded laboratory report HTML!', 'success');
        }
      });
    }

    const excelCsvInput = document.getElementById('excelCsvInput');
    if (excelCsvInput) {
      excelCsvInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          currentExcelEngine.loadCsv(ev.target.result);
          renderExcelGrid();
          showToast('Imported lab spreadsheet CSV!', 'success');
        };
        reader.readAsText(file);
      });
    }

    const excelSendGraphBtn = document.getElementById('excelSendGraphBtn');
    if (excelSendGraphBtn) {
      excelSendGraphBtn.addEventListener('click', () => {
        const points = [];
        currentExcelEngine.rows.forEach(r => {
          if (r[0] && r[4]) {
            const rawY = parseFloat(r[4]);
            if (!isNaN(rawY)) {
              const numX = parseFloat(r[0]);
              points.push({
                x: isNaN(numX) ? r[0] : numX,
                y: rawY,
                label: r[0]
              });
            }
          }
        });

        if (points.length === 0) {
          showToast('No numeric data found in Sample & Mean columns to plot.', 'info');
          return;
        }

        switchView('graphStudio');
        if (currentGraphEngine) {
          currentGraphEngine.title = 'Plotted from BioExcel Lab Sheet';
          currentGraphEngine.currentXLabel = currentExcelEngine.columns[0] || 'X';
          currentGraphEngine.currentYLabel = currentExcelEngine.columns[4] || 'Y';
          currentGraphEngine.dataPoints = points;
          const gsTitleInput = document.getElementById('gsTitleInput');
          const gsXLabelInput = document.getElementById('gsXLabelInput');
          const gsYLabelInput = document.getElementById('gsYLabelInput');
          if (gsTitleInput) gsTitleInput.value = currentGraphEngine.title;
          if (gsXLabelInput) gsXLabelInput.value = currentGraphEngine.currentXLabel;
          if (gsYLabelInput) gsYLabelInput.value = currentGraphEngine.currentYLabel;
          currentGraphEngine.render('scatter', '#10b981');
        }
      });
    }

    const diluteCalcBtn = document.getElementById('diluteCalcBtn');
    if (diluteCalcBtn) {
      diluteCalcBtn.addEventListener('click', () => {
        const c1Val = document.getElementById('dilC1Val').value;
        const c1Unit = document.getElementById('dilC1Unit').value;
        const c2Val = document.getElementById('dilC2Val').value;
        const c2Unit = document.getElementById('dilC2Unit').value;
        const v2Val = document.getElementById('dilV2Val').value;
        const v2Unit = document.getElementById('dilV2Unit').value;
        const resBox = document.getElementById('dilutionResultCard');

        try {
          const res = currentExcelEngine.calculateDilution(c1Val, c1Unit, c2Val, c2Unit, v2Val, v2Unit);
          if (resBox) {
            resBox.innerHTML = `
              <div style="font-size:0.85rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Required Stock Volume (V₁)</div>
              <div class="res-highlight">${res.stockVolumeFormatted}</div>
              <div style="font-size:0.9rem; color:var(--text-main);">Diluent Volume to Add: <strong>${res.diluentVolumeFormatted}</strong> (${res.dilutionFactor} dilution)</div>
              <div class="res-recipe"><i data-lucide="lightbulb" class="btn-icon"></i> <strong>Laboratory Protocol:</strong> ${res.recipe}</div>
            `;
            resBox.style.display = 'block';
          }
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    }

    const molPresetSelect = document.getElementById('molPresetSelect');
    if (molPresetSelect && REAGENT_PRESETS) {
      molPresetSelect.addEventListener('change', (e) => {
        const rKey = e.target.value;
        if (REAGENT_PRESETS[rKey]) {
          const mwInput = document.getElementById('molMwVal');
          if (mwInput) mwInput.value = REAGENT_PRESETS[rKey].mw;
        }
      });
    }

    const molarityCalcBtn = document.getElementById('molarityCalcBtn');
    if (molarityCalcBtn) {
      molarityCalcBtn.addEventListener('click', () => {
        const mVal = document.getElementById('molMVal').value;
        const mUnit = document.getElementById('molMUnit').value;
        const vVal = document.getElementById('molVVal').value;
        const vUnit = document.getElementById('molVUnit').value;
        const mwVal = document.getElementById('molMwVal').value;
        const resBox = document.getElementById('molarityResultCard');

        try {
          const res = currentExcelEngine.calculateMolarityMass(mVal, mUnit, vVal, vUnit, mwVal);
          if (resBox) {
            resBox.innerHTML = `
              <div style="font-size:0.85rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Required Chemical Mass</div>
              <div class="res-highlight">${res.display}</div>
              <div style="font-size:0.9rem; color:var(--text-main);">Equivalent: <strong>${res.massGrams} g</strong> (${res.massMg} mg)</div>
              <div class="res-recipe"><i data-lucide="lightbulb" class="btn-icon"></i> <strong>Preparation Instructions:</strong> ${res.recipe}</div>
            `;
            resBox.style.display = 'block';
          }
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    }

    const specCalcBtn = document.getElementById('specCalcBtn');
    if (specCalcBtn) {
      specCalcBtn.addEventListener('click', () => {
        const aVal = document.getElementById('specAVal').value;
        const eVal = document.getElementById('specEVal').value;
        const lVal = document.getElementById('specLVal').value;
        const resBox = document.getElementById('specResultCard');

        try {
          const res = currentExcelEngine.calculateBeerLambert(aVal, eVal, lVal);
          if (resBox) {
            resBox.innerHTML = `
              <div style="font-size:0.85rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Sample Concentration (c = A / εl)</div>
              <div class="res-highlight">${res.display}</div>
              <div style="font-size:0.9rem; color:var(--text-main);">Exact Molarity: <strong>${res.concentrationMolar.toExponential(4)} M</strong> (${res.concentrationUMolar} µM)</div>
              <div class="res-recipe"><i data-lucide="lightbulb" class="btn-icon"></i> <strong>Biochemical Principle:</strong> Calculated by Beer-Lambert spectrophotometry law where absorbance A=${res.absorbance} is directly proportional to path length l and sample concentration.</div>
            `;
            resBox.style.display = 'block';
          }
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    }

    const normCalcBtn = document.getElementById('normCalcBtn');
    if (normCalcBtn) {
      normCalcBtn.addEventListener('click', () => {
        const blank = document.getElementById('normBlankVal').value;
        const rawStr = document.getElementById('normReplicatesVal').value;
        const resBox = document.getElementById('normResultCard');

        const parts = rawStr.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
        if (parts.length === 0) {
          showToast('Please enter at least one numeric replicate value.', 'info');
          return;
        }

        const res = currentExcelEngine.normalizeReplicates(parts, blank);
        if (resBox) {
          resBox.innerHTML = `
            <div style="font-size:0.85rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Blank-Corrected Replicate Mean</div>
            <div class="res-highlight">${res.mean} ± ${res.sem}</div>
            <div style="font-size:0.9rem; color:var(--text-main);">
              Standard Deviation (SD): <strong>${res.sd}</strong> &bull;
              Coefficient of Variation (CV%): <strong>${res.cvPercent}%</strong>
            </div>
            <div class="res-recipe">
              Corrected replicates: [${res.correctedValues.join(', ')}] (Baseline blank ${res.blankUsed} subtracted).
            </div>
          `;
          resBox.style.display = 'block';
        }
      });
    }
  }
  // ----------------------------------------------------------------------------
  // 13B. MULTIOMICS & SYSTEMS BIOLOGY STUDIO CONTROLLER
  // ----------------------------------------------------------------------------
  let moInitialized = false;
  function initMultiomicsUI() {
    if (moInitialized) return;
    moInitialized = true;

    if (!window.BioBuddyMultiomics) return;
    const mo = window.BioBuddyMultiomics;

    const exampleSelect = document.getElementById('moExampleDatasetSelect');
    const uploadBtn = document.getElementById('moUploadBtn');
    const fileInput = document.getElementById('moFileInput');
    const pasteToggleBtn = document.getElementById('moPasteToggleBtn');
    const pasteBox = document.getElementById('moPasteBox');
    const parsePastedBtn = document.getElementById('moParsePastedBtn');
    const pasteTextarea = document.getElementById('moPasteTextarea');
    const log2Slider = document.getElementById('moLog2Slider');
    const log2Label = document.getElementById('moLog2Label');
    const pValSlider = document.getElementById('moPValSlider');
    const pValLabel = document.getElementById('moPValLabel');
    const volcanoCanvas = document.getElementById('moVolcanoCanvas');
    const ppiCanvas = document.getElementById('moPpiCanvas');
    const tooltip = document.getElementById('moVolcanoTooltip');

    function processData(rawText, name, isExample, metadata = null) {
      try {
        const dataset = mo.parseAndValidate(rawText, name, isExample, metadata);
        renderAuditCard(dataset);
        renderAnalysis();
        showToast(`Parsed ${dataset.totalGenes} genes across ${dataset.controlCols.length} control & ${dataset.treatedCols.length} treated replicates.`, 'success');
      } catch (err) {
        showToast(err.message, 'error');
      }
    }

    function renderAuditCard(ds) {
      const card = document.getElementById('moAuditCard');
      if (!card) return;
      document.getElementById('moDatasetNameTag').textContent = ds.name;
      document.getElementById('moAuditGeneCount').textContent = ds.totalGenes;
      document.getElementById('moAuditControlCount').textContent = ds.controlCols.length;
      document.getElementById('moAuditTreatedCount').textContent = ds.treatedCols.length;
      document.getElementById('moAuditZeroCount').textContent = ds.zeroCount;

      const provBox = document.getElementById('moAuditProvenance');
      const accEl = document.getElementById('moProvAccession');
      const orgEl = document.getElementById('moProvOrganism');
      const platEl = document.getElementById('moProvPlatform');
      const statEl = document.getElementById('moProvStatus');
      const citEl = document.getElementById('moProvCitation');

      if (provBox && ds.metadata) {
        provBox.style.display = 'block';
        if (accEl) accEl.textContent = ds.metadata.accession || 'N/A';
        if (orgEl) orgEl.textContent = ds.metadata.organism || 'N/A';
        if (platEl) platEl.textContent = ds.metadata.platform || 'N/A';
        if (statEl) {
          if (ds.metadata.type === 'verified_geo') {
            statEl.innerHTML = '<span style="color:#10b981; font-weight:700;">✅ Verified NCBI GEO Benchmark (Real Experimental Data)</span>';
          } else if (ds.metadata.type === 'simulated') {
            statEl.innerHTML = '<span style="color:#f59e0b; font-weight:700;">⚠️ [SIMULATED] Synthetic Teaching Benchmark</span>';
          } else {
            statEl.textContent = ds.metadata.status || 'Audited';
          }
        }
        if (citEl) citEl.textContent = ds.metadata.citation || 'N/A';
      } else if (provBox) {
        provBox.style.display = 'block';
        if (accEl) accEl.textContent = 'Custom Ingestion';
        if (orgEl) orgEl.textContent = 'User Matrix';
        if (platEl) platEl.textContent = 'CSV/TSV Upload';
        if (statEl) statEl.innerHTML = '<span style="color:#3b82f6; font-weight:700;">User Uploaded Expression Matrix</span>';
        if (citEl) citEl.textContent = 'User supplied research data.';
      }

      card.style.display = 'block';
    }

    function renderAnalysis() {
      const log2Cutoff = parseFloat(log2Slider ? log2Slider.value : 1.0);
      const pCutoff = parseFloat(pValSlider ? pValSlider.value : 0.05);

      const res = mo.runDifferentialExpression(log2Cutoff, pCutoff);

      // Show cards
      const volcanoCard = document.getElementById('moVolcanoCard');
      const ppiCard = document.getElementById('moPpiCard');
      const pathwaysCard = document.getElementById('moPathwaysCard');
      if (volcanoCard) volcanoCard.style.display = 'block';
      if (ppiCard) ppiCard.style.display = 'block';
      if (pathwaysCard) pathwaysCard.style.display = 'block';

      // Update summary counts
      document.getElementById('moUpCount').textContent = res.upCount;
      document.getElementById('moDownCount').textContent = res.downCount;
      document.getElementById('moNonSigCount').textContent = res.nonSigCount;

      drawVolcanoPlot(res);
      drawPpiNetwork(res.network);
      renderDegsTable(res.genes.slice(0, 15));
      renderPathwaysTable(res.enrichedPathways);
    }

    function drawVolcanoPlot(res) {
      if (!volcanoCanvas) return;
      const ctx = volcanoCanvas.getContext('2d');
      const w = volcanoCanvas.width;
      const h = volcanoCanvas.height;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);

      const padX = 60;
      const padY = 40;
      const plotW = w - padX * 2;
      const plotH = h - padY * 2;

      // Coordinate transforms
      // X: log2FC from -4.5 to +4.5
      // Y: -log10(p) from 0 to 8
      const minX = -4.5, maxX = 4.5;
      const minY = 0, maxY = 8.0;

      function toScreenX(x) {
        return padX + ((x - minX) / (maxX - minX)) * plotW;
      }
      function toScreenY(y) {
        return h - padY - ((y - minY) / (maxY - minY)) * plotH;
      }

      // Draw Grid & Axes
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let x = -4; x <= 4; x += 2) {
        const sx = toScreenX(x);
        ctx.beginPath();
        ctx.moveTo(sx, padY);
        ctx.lineTo(sx, h - padY);
        ctx.stroke();

        ctx.fillStyle = '#64748b';
        ctx.font = '10px monospace';
        ctx.fillText(x.toString(), sx - 6, h - padY + 16);
      }

      for (let y = 0; y <= 8; y += 2) {
        const sy = toScreenY(y);
        ctx.beginPath();
        ctx.moveTo(padX, sy);
        ctx.lineTo(w - padX, sy);
        ctx.stroke();

        ctx.fillStyle = '#64748b';
        ctx.font = '10px monospace';
        ctx.fillText(y.toString(), padX - 22, sy + 4);
      }

      // Cutoff dashed lines
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(toScreenX(res.log2Cutoff), padY);
      ctx.lineTo(toScreenX(res.log2Cutoff), h - padY);
      ctx.moveTo(toScreenX(-res.log2Cutoff), padY);
      ctx.lineTo(toScreenX(-res.log2Cutoff), h - padY);
      ctx.stroke();

      const threshY = -Math.log10(res.pCutoff);
      ctx.beginPath();
      ctx.moveTo(padX, toScreenY(threshY));
      ctx.lineTo(w - padX, toScreenY(threshY));
      ctx.stroke();
      ctx.setLineDash([]);

      // Axis labels
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('Log2 Fold Change (Treatment / Control)', w / 2 - 110, h - 8);

      ctx.save();
      ctx.translate(16, h / 2 + 50);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('-Log10 (P-Value)', 0, 0);
      ctx.restore();

      // Plot gene points
      volcanoPoints = [];
      res.genes.forEach(g => {
        const sx = toScreenX(Math.max(minX, Math.min(maxX, g.log2FoldChange)));
        const sy = toScreenY(Math.max(minY, Math.min(maxY, g.negLog10P)));

        volcanoPoints.push({ x: sx, y: sy, gene: g });

        ctx.beginPath();
        ctx.arc(sx, sy, g.status === 'non_significant' ? 3.5 : 5.5, 0, Math.PI * 2);
        if (g.status === 'upregulated') {
          ctx.fillStyle = '#ef4444';
          ctx.shadowColor = '#dc2626';
          ctx.shadowBlur = 6;
        } else if (g.status === 'downregulated') {
          ctx.fillStyle = '#3b82f6';
          ctx.shadowColor = '#2563eb';
          ctx.shadowBlur = 6;
        } else {
          ctx.fillStyle = '#94a3b8';
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0;

        // Label top significant genes
        if (g.status !== 'non_significant' && g.negLog10P > 2.5) {
          ctx.fillStyle = '#f8fafc';
          ctx.font = 'bold 9px monospace';
          ctx.fillText(g.geneSymbol, sx + 7, sy + 3);
        }
      });
    }

    let volcanoPoints = [];
    if (volcanoCanvas && tooltip) {
      volcanoCanvas.addEventListener('mousemove', (e) => {
        const rect = volcanoCanvas.getBoundingClientRect();
        const scaleX = volcanoCanvas.width / rect.width;
        const scaleY = volcanoCanvas.height / rect.height;
        const mx = (e.clientX - rect.left) * scaleX;
        const my = (e.clientY - rect.top) * scaleY;

        let closest = null;
        let minDist = 12;

        volcanoPoints.forEach(p => {
          const d = Math.hypot(p.x - mx, p.y - my);
          if (d < minDist) {
            minDist = d;
            closest = p;
          }
        });

        if (closest) {
          const g = closest.gene;
          tooltip.style.display = 'block';
          tooltip.style.left = `${(closest.x / scaleX) + 12}px`;
          tooltip.style.top = `${(closest.y / scaleY) - 20}px`;
          tooltip.innerHTML = `
            <strong>${g.geneSymbol}</strong><br>
            Log2FC: <strong>${g.log2FoldChange}</strong><br>
            P-Value: <strong>${g.pValue}</strong> (-Log10: ${g.negLog10P})<br>
            Ctrl Mean: ${g.controlMean} | Trt Mean: ${g.treatedMean}<br>
            Status: <span style="color:${g.status === 'upregulated' ? '#ef4444' : g.status === 'downregulated' ? '#3b82f6' : '#94a3b8'}">${g.status.toUpperCase()}</span>
          `;
        } else {
          tooltip.style.display = 'none';
        }
      });

      volcanoCanvas.addEventListener('mouseleave', () => {
        tooltip.style.display = 'none';
      });
    }

    function drawPpiNetwork(net) {
      if (!ppiCanvas) return;
      const ctx = ppiCanvas.getContext('2d');
      const w = ppiCanvas.width;
      const h = ppiCanvas.height;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);

      if (!net || net.nodes.length === 0) {
        ctx.fillStyle = '#64748b';
        ctx.font = '12px sans-serif';
        ctx.fillText('No curated PPI interactions detected for current significant genes.', w / 2 - 150, h / 2);
        return;
      }

      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.38;
      const nodePos = new Map();

      // Circular layout
      net.nodes.forEach((n, idx) => {
        const angle = (idx / net.nodes.length) * Math.PI * 2 - Math.PI / 2;
        const nx = cx + Math.cos(angle) * radius;
        const ny = cy + Math.sin(angle) * radius;
        nodePos.set(n.id, { x: nx, y: ny, degree: n.degree });
      });

      // Draw edges
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
      ctx.lineWidth = 1.5;
      net.edges.forEach(e => {
        const p1 = nodePos.get(e.source);
        const p2 = nodePos.get(e.target);
        if (p1 && p2) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      });

      // Draw nodes
      net.nodes.forEach(n => {
        const p = nodePos.get(n.id);
        if (!p) return;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 8 + Math.min(p.degree * 2, 10), 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.shadowColor = '#0284c7';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 10px monospace';
        ctx.fillText(n.id, p.x + 12, p.y + 4);
      });
    }

    function renderDegsTable(degs) {
      const tbody = document.getElementById('moDegsTableBody');
      if (!tbody) return;
      tbody.innerHTML = '';

      degs.forEach(g => {
        const tr = document.createElement('tr');
        const badgeClass = g.status === 'upregulated' ? 'up' : g.status === 'downregulated' ? 'down' : 'nonsig';
        const badgeLabel = g.status === 'upregulated' ? 'Upregulated' : g.status === 'downregulated' ? 'Downregulated' : 'Non-Sig';

        tr.innerHTML = `
          <td><strong>${g.geneSymbol}</strong></td>
          <td>${g.controlMean}</td>
          <td>${g.treatedMean}</td>
          <td><strong>${g.log2FoldChange > 0 ? '+' : ''}${g.log2FoldChange}</strong></td>
          <td>${g.pValue}</td>
          <td>${g.negLog10P}</td>
          <td><span class="mo-deg-tag ${badgeClass}">${badgeLabel}</span></td>
        `;
        tbody.appendChild(tr);
      });
    }

    function renderPathwaysTable(pathways) {
      const tbody = document.getElementById('moPathwaysTableBody');
      if (!tbody) return;
      tbody.innerHTML = '';

      if (pathways.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted); padding:1rem;">No reference pathway overlap detected for current DEGs.</td></tr>`;
        return;
      }

      pathways.forEach(p => {
        const tr = document.createElement('tr');
        const pName = window.BioBuddyScientific ? window.BioBuddyScientific.formatText(p.name, { escapeHtml: true }) : escapeHtml(p.name);
        tr.innerHTML = `
          <td><strong>${pName}</strong></td>
          <td><span class="bio-chip bio-chip-bsl">${p.database}</span></td>
          <td><code>${p.code}</code></td>
          <td><strong>${p.overlapCount}</strong> / ${p.totalPathwayGenes}</td>
          <td style="font-size:0.78rem;">${p.overlappingGenes.slice(0, 5).join(', ')}${p.overlappingGenes.length > 5 ? '...' : ''}</td>
          <td><strong>${p.foldEnrichment}x</strong></td>
          <td>
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="mo-link-btn">
              <span>Inspect ${p.database}</span> &nearr;
            </a>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    // Wires Example Selector
    if (exampleSelect) {
      exampleSelect.addEventListener('change', (e) => {
        const key = e.target.value;
        if (!key || !mo.exampleDatasets[key]) return;
        const ds = mo.exampleDatasets[key];
        processData(ds.rawCsv, ds.name, true, ds.metadata);
      });
    }

    // Wires Upload
    if (uploadBtn && fileInput) {
      uploadBtn.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (evt) => {
          processData(evt.target.result, file.name, false);
        };
        reader.readAsText(file);
      });
    }

    // Wires Paste
    if (pasteToggleBtn && pasteBox) {
      pasteToggleBtn.addEventListener('click', () => {
        pasteBox.style.display = pasteBox.style.display === 'none' ? 'block' : 'none';
      });
    }
    if (parsePastedBtn && pasteTextarea) {
      parsePastedBtn.addEventListener('click', () => {
        const text = pasteTextarea.value.trim();
        if (!text) {
          showToast('Please paste a CSV or TSV expression matrix.', 'warning');
          return;
        }
        processData(text, 'Pasted_Expression_Dataset.csv', false);
      });
    }

    // Wires Sliders
    if (log2Slider && log2Label) {
      log2Slider.addEventListener('input', (e) => {
        log2Label.textContent = e.target.value;
        renderAnalysis();
      });
    }
    if (pValSlider && pValLabel) {
      pValSlider.addEventListener('input', (e) => {
        pValLabel.textContent = e.target.value;
        renderAnalysis();
      });
    }
  }

  // ----------------------------------------------------------------------------
  // 13C. ELECTRONIC LAB NOTEBOOK (ELN) CONTROLLER
  // ----------------------------------------------------------------------------
  let elnInitialized = false;
  function initElnUI() {
    if (elnInitialized) return;
    elnInitialized = true;

    if (!window.BioBuddyELN) return;
    const eln = window.BioBuddyELN;

    eln.init().then(renderEntries).catch(() => renderEntries());

    const grid = document.getElementById('elnEntriesGrid');
    const emptyState = document.getElementById('elnEmptyState');
    const syncBadge = document.getElementById('elnSyncStatusBadge');
    const newEntryBtn = document.getElementById('elnNewEntryBtn');
    const emptyNewBtn = document.getElementById('elnEmptyNewBtn');
    const searchInput = document.getElementById('elnSearchInput');
    const catFilter = document.getElementById('elnCategoryFilter');
    const exportCsvBtn = document.getElementById('elnExportCsvBtn');

    // Modals
    const editorModal = document.getElementById('elnEditorModal');
    const closeEditorBtn = document.getElementById('closeElnEditorModalBtn');
    const cancelEditorBtn = document.getElementById('cancelElnEditorBtn');
    const saveEntryBtn = document.getElementById('saveElnEntryBtn');

    const viewModal = document.getElementById('elnViewModal');
    const closeViewBtn = document.getElementById('closeElnViewModalBtn');
    const dismissViewBtn = document.getElementById('dismissElnViewBtn');
    const printBtn = document.getElementById('printElnEntryBtn');

    function updateSyncBadge() {
      if (!syncBadge) return;
      const status = eln.syncStatus;
      if (status === 'synced') {
        syncBadge.innerHTML = `<span class="eln-sync-dot" style="background:#10b981;"></span> Cloud Synced`;
      } else if (status === 'saving') {
        syncBadge.innerHTML = `<span class="eln-sync-dot" style="background:#38bdf8;"></span> Saving...`;
      } else {
        syncBadge.innerHTML = `<span class="eln-sync-dot" style="background:#f59e0b;"></span> Local Storage (Guest)`;
      }
    }

    function renderEntries() {
      updateSyncBadge();
      if (!grid) return;

      const q = searchInput ? searchInput.value : '';
      const cat = catFilter ? catFilter.value : 'All';
      const items = eln.search(q, cat);

      if (items.length === 0) {
        grid.innerHTML = '';
        if (emptyState) emptyState.style.display = 'block';
        return;
      }

      if (emptyState) emptyState.style.display = 'none';
      grid.innerHTML = '';

      items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'eln-card';
        const dateStr = new Date(item.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

        card.innerHTML = `
          <div>
            <div class="eln-card-header">
              <span class="eln-card-cat-badge">${item.category}</span>
              <h4 class="eln-card-title">${item.title}</h4>
              <span class="eln-card-meta">Recorded: ${dateStr}</span>
            </div>
            <p class="eln-card-preview">
              ${item.objectives || item.procedure || 'No objectives recorded.'}
            </p>
          </div>
          <div class="eln-card-actions">
            <div>
              <button type="button" class="eln-btn-link" data-view-eln="${item.id}">View Dossier</button>
              <button type="button" class="eln-btn-link" data-edit-eln="${item.id}">Edit</button>
            </div>
            <div>
              <button type="button" class="eln-btn-link" data-md-eln="${item.id}" title="Download Markdown">&darr; MD</button>
              <button type="button" class="eln-btn-link eln-btn-delete" data-del-eln="${item.id}" title="Delete record">&times;</button>
            </div>
          </div>
        `;
        grid.appendChild(card);
      });
    }

    function openEditor(entry = null) {
      if (!editorModal) return;
      const modalTitle = document.getElementById('elnModalTitle');
      const idInput = document.getElementById('elnEntryId');
      const titleInput = document.getElementById('elnTitleInput');
      const catInput = document.getElementById('elnCategoryInput');
      const dateInput = document.getElementById('elnDateInput');
      const objInput = document.getElementById('elnObjectivesInput');
      const matInput = document.getElementById('elnMaterialsInput');
      const procInput = document.getElementById('elnProcedureInput');
      const obsInput = document.getElementById('elnObservationsInput');
      const concInput = document.getElementById('elnConclusionsInput');
      const attachBioExcel = document.getElementById('elnAttachBioExcel');
      const attachGraphStudio = document.getElementById('elnAttachGraphStudio');

      if (entry) {
        modalTitle.textContent = 'Edit Laboratory Experiment Record';
        idInput.value = entry.id;
        titleInput.value = entry.title;
        catInput.value = entry.category;
        dateInput.value = entry.createdAt ? entry.createdAt.slice(0, 10) : new Date().toISOString().slice(0, 10);
        objInput.value = entry.objectives || '';
        matInput.value = entry.materials || '';
        procInput.value = entry.procedure || '';
        obsInput.value = entry.observations || '';
        concInput.value = entry.conclusions || '';
        if (attachBioExcel) attachBioExcel.checked = Boolean(entry.attachedTools && entry.attachedTools.bioExcel);
        if (attachGraphStudio) attachGraphStudio.checked = Boolean(entry.attachedTools && entry.attachedTools.graphStudio);
      } else {
        modalTitle.textContent = 'New Laboratory Experiment Record';
        idInput.value = '';
        titleInput.value = '';
        catInput.value = eln.categories[0];
        dateInput.value = new Date().toISOString().slice(0, 10);
        objInput.value = '';
        matInput.value = '';
        procInput.value = '';
        obsInput.value = '';
        concInput.value = '';
        if (attachBioExcel) attachBioExcel.checked = false;
        if (attachGraphStudio) attachGraphStudio.checked = false;
      }

      editorModal.style.display = 'flex';
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.add('modal-open');
      }
    }

    function closeEditor() {
      if (editorModal) editorModal.style.display = 'none';
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.remove('modal-open');
      }
    }

    function closeViewDossier() {
      if (viewModal) viewModal.style.display = 'none';
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.remove('modal-open');
      }
    }

    function openViewDossier(entry) {
      if (!viewModal || !entry) return;
      const content = document.getElementById('elnViewContent');
      if (!content) return;

      const dateStr = new Date(entry.createdAt).toLocaleDateString(undefined, {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
      });

      let toolTags = '';
      if (entry.attachedTools && entry.attachedTools.bioExcel) {
        toolTags += `<span class="bio-chip bio-chip-time" style="margin-right:0.4rem;">BioExcel Formulations Linked</span>`;
      }
      if (entry.attachedTools && entry.attachedTools.graphStudio) {
        toolTags += `<span class="bio-chip bio-chip-bsl">Graph Studio Plots Linked</span>`;
      }

      content.innerHTML = `
        <div class="eln-dossier-header">
          <span class="eln-card-cat-badge">${entry.category}</span>
          <h2 class="eln-dossier-title">${entry.title}</h2>
          <div class="eln-dossier-meta">
            <span><strong>Date Recorded:</strong> ${dateStr}</span>
            <span><strong>Record ID:</strong> <code>${entry.id}</code></span>
            ${toolTags ? `<div>${toolTags}</div>` : ''}
          </div>
        </div>

        <div class="eln-dossier-section">
          <h3 class="eln-dossier-h3">1. Objectives &amp; Scientific Hypothesis</h3>
          <div class="eln-dossier-body">${entry.objectives || 'None documented.'}</div>
        </div>

        <div class="eln-dossier-section">
          <h3 class="eln-dossier-h3">2. Materials, Reagents &amp; Batches</h3>
          <div class="eln-dossier-body">${entry.materials || 'None documented.'}</div>
        </div>

        <div class="eln-dossier-section">
          <h3 class="eln-dossier-h3">3. Standard Operating Procedure (SOP)</h3>
          <div class="eln-dossier-body">${entry.procedure || 'None documented.'}</div>
        </div>

        <div class="eln-dossier-section">
          <h3 class="eln-dossier-h3">4. Observations &amp; Raw Measurements</h3>
          <div class="eln-dossier-body">${entry.observations || 'None documented.'}</div>
        </div>

        <div class="eln-dossier-section">
          <h3 class="eln-dossier-h3">5. Scientific Conclusions &amp; Discussion</h3>
          <div class="eln-dossier-body">${entry.conclusions || 'None documented.'}</div>
        </div>

        <div class="eln-dossier-signature-block">
          <div><strong>Investigator Signature:</strong> ______________________</div>
          <div><strong>Date:</strong> ______________________</div>
        </div>
      `;

      viewModal.style.display = 'flex';
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.add('modal-open');
      }
    }

    if (newEntryBtn) newEntryBtn.addEventListener('click', () => openEditor());
    if (emptyNewBtn) emptyNewBtn.addEventListener('click', () => openEditor());
    if (closeEditorBtn) closeEditorBtn.addEventListener('click', closeEditor);
    if (cancelEditorBtn) cancelEditorBtn.addEventListener('click', closeEditor);

    if (closeViewBtn) closeViewBtn.addEventListener('click', closeViewDossier);
    if (dismissViewBtn) dismissViewBtn.addEventListener('click', closeViewDossier);
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    if (editorModal) {
      editorModal.addEventListener('click', (e) => {
        if (e.target === editorModal) closeEditor();
      });
    }
    if (viewModal) {
      viewModal.addEventListener('click', (e) => {
        if (e.target === viewModal) closeViewDossier();
      });
    }

    if (saveEntryBtn) {
      saveEntryBtn.addEventListener('click', () => {
        const id = document.getElementById('elnEntryId').value;
        const title = document.getElementById('elnTitleInput').value.trim();
        if (!title) {
          showToast('Please enter an experiment title.', 'warning');
          return;
        }

        const data = {
          title,
          category: document.getElementById('elnCategoryInput').value,
          objectives: document.getElementById('elnObjectivesInput').value,
          materials: document.getElementById('elnMaterialsInput').value,
          procedure: document.getElementById('elnProcedureInput').value,
          observations: document.getElementById('elnObservationsInput').value,
          conclusions: document.getElementById('elnConclusionsInput').value,
          attachedTools: {
            bioExcel: Boolean(document.getElementById('elnAttachBioExcel')?.checked),
            graphStudio: Boolean(document.getElementById('elnAttachGraphStudio')?.checked)
          }
        };

        if (id) {
          eln.updateEntry(id, data);
          showToast('Lab notebook entry updated successfully.', 'success');
        } else {
          eln.createEntry(data);
          showToast('New lab notebook entry saved.', 'success');
        }

        closeEditor();
        renderEntries();
      });
    }

    // Grid delegated click
    if (grid) {
      grid.addEventListener('click', (e) => {
        const viewBtn = e.target.closest('[data-view-eln]');
        if (viewBtn) {
          const entry = eln.getEntry(viewBtn.getAttribute('data-view-eln'));
          if (entry) openViewDossier(entry);
          return;
        }

        const editBtn = e.target.closest('[data-edit-eln]');
        if (editBtn) {
          const entry = eln.getEntry(editBtn.getAttribute('data-edit-eln'));
          if (entry) openEditor(entry);
          return;
        }

        const delBtn = e.target.closest('[data-del-eln]');
        if (delBtn) {
          const id = delBtn.getAttribute('data-del-eln');
          if (confirm('Are you sure you want to delete this laboratory record?')) {
            eln.deleteEntry(id);
            renderEntries();
            showToast('Record deleted.', 'info');
          }
          return;
        }

        const mdBtn = e.target.closest('[data-md-eln]');
        if (mdBtn) {
          const entry = eln.getEntry(mdBtn.getAttribute('data-md-eln'));
          if (!entry) return;
          const mdText = eln.exportMarkdown(entry);
          const blob = new Blob([mdText], { type: 'text/markdown;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${entry.title.replace(/\s+/g, '_')}.md`;
          a.click();
          URL.revokeObjectURL(url);
          showToast('Exported Markdown dossier.', 'success');
        }
      });
    }

    // Search & Filter
    if (searchInput) searchInput.addEventListener('input', renderEntries);
    if (catFilter) catFilter.addEventListener('change', renderEntries);

    // Export CSV
    if (exportCsvBtn) {
      exportCsvBtn.addEventListener('click', () => {
        const csv = eln.exportCsv();
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `BioBuddy_ELN_Ledger_${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Exported ELN ledger to CSV.', 'success');
      });
    }
  }

  // ----------------------------------------------------------------------------
  // 14. GLOBAL EVENT LISTENERS & ROUTING
  // ----------------------------------------------------------------------------
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('data-nav');
      const href = link.getAttribute('href') || '';

      // Standalone Multi-Page HTML Routes
      if (
        target === 'about' || target === 'about-us' || href === '/about' || href.endsWith('/about') ||
        target === 'library' || target === 'learning-library' || href === '/library' || href.endsWith('/library') || href.startsWith('/library/') ||
        target === 'resources' || target === 'learning-resources' || href === '/resources' || href.endsWith('/resources') ||
        target === 'contact' || target === 'contact-us' || href === '/contact' || href.endsWith('/contact')
      ) {
        e.preventDefault();
        e.stopPropagation();
        closeMobileSidebar();
        const dest = (
          (target === 'about' || href.includes('/about')) ? '/about' :
          (target === 'library' || href.includes('/library')) ? '/library' :
          (target === 'resources' || href.includes('/resources')) ? '/resources' :
          (target === 'contact' || href.includes('/contact')) ? '/contact' : href || '/'
        );
        window.location.assign(dest);
        return;
      }

      if (!href.startsWith('#') && !target) {
        closeMobileSidebar();
        return;
      }

      e.preventDefault();
      if (target === 'dashboard') switchView('dashboard');
      else if (target === 'study-material' || target === 'studyMaterial') switchView('studyMaterial');
      else if (target === 'equipment' || target === 'lab-equipment') switchView('equipment');
      else if (target === 'diagrams' || target === 'diagram-library' || target === 'scientific-diagrams') switchView('diagrams');
      else if (target === 'question-bank') switchView('questionBank');
      else if (target === 'exam-prep' || target === 'exam-preparation' || target === 'gate-xl' || target === 'csir-net') switchView('examPrep');
      else if (target === 'research-finder') switchView('researchFinder');
      else if (target === 'arcade' || target === 'puzzle-arcade') switchView('arcade');
      else if (target === 'career' || target === 'career-opportunities' || target === 'career-hub') switchView('career');
      else if (target === 'bioinformatics' || target === 'bioinformatics-hub') switchView('bioinformatics');
      else if (target === 'sequence-lab' || target === 'sequences' || target === 'fasta' || target === 'blast') switchView('sequenceLab');
      else if (target === 'graph-studio' || target === 'graphs' || target === 'charts' || target === 'plot') switchView('graphStudio');
      else if (target === 'bio-excel' || target === 'excel' || target === 'spreadsheet') switchView('bioExcel');
      else if (target === 'multiomics' || target === 'multiomics-studio') switchView('multiomics');
      else if (target === 'eln' || target === 'lab-notebook') switchView('eln');
      else if (target === 'ask-ai') switchView('askAi');
      else if (target === 'leaderboard') switchView('leaderboard');
      else if (target === 'profile') switchView('profile');
    });
  });

  // Delegated click handler for any data-nav or data-view links anywhere in DOM
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-nav], [data-view], [data-go-to]');
    if (!trigger) return;
    if (trigger.classList.contains('nav-link')) return; // Already handled cleanly by navLinks listener!
    const dest = trigger.getAttribute('data-nav') || trigger.getAttribute('data-view') || trigger.getAttribute('data-go-to');
    if (!dest) return;

    if (
      dest === 'about' || dest === 'about-us' ||
      dest === 'library' || dest === 'learning-library' ||
      dest === 'resources' || dest === 'learning-resources' ||
      dest === 'contact' || dest === 'contact-us' || dest === 'contactus'
    ) {
      e.preventDefault();
      e.stopPropagation();
      closeMobileSidebar();
      const url = (
        (dest === 'about' || dest === 'about-us') ? '/about' :
        (dest === 'library' || dest === 'learning-library') ? '/library' :
        (dest === 'resources' || dest === 'learning-resources') ? '/resources' : '/contact'
      );
      window.location.assign(url);
      return;
    }

    if (dest === 'diagrams' || dest === 'diagram-library' || dest === 'scientific-diagrams') {
      e.preventDefault();
      switchView('diagrams');
    } else if (dest === 'study-material' || dest === 'studyMaterial' || dest === 'study-notes' || dest === 'msc-notes') {
      e.preventDefault();
      switchView('studyMaterial');
    } else if (dest === 'equipment' || dest === 'lab-equipment') {
      e.preventDefault();
      switchView('equipment');
    } else if (dest === 'dashboard') {
      e.preventDefault();
      switchView('dashboard');
    } else if (dest === 'question-bank') {
      e.preventDefault();
      switchView('questionBank');
    } else if (dest === 'exam-prep' || dest === 'exam-preparation' || dest === 'gate-xl' || dest === 'csir-net') {
      e.preventDefault();
      switchView('examPrep');
    } else if (dest === 'research-finder') {
      e.preventDefault();
      switchView('researchFinder');
    } else if (dest === 'arcade' || dest === 'puzzle-arcade') {
      e.preventDefault();
      switchView('arcade');
    } else if (dest === 'career' || dest === 'career-opportunities' || dest === 'career-hub') {
      e.preventDefault();
      switchView('career');
    } else if (dest === 'bioinformatics' || dest === 'bioinformatics-hub' || dest === 'phylogeny' || dest === 'phylogenetic-tree') {
      e.preventDefault();
      switchView('bioinformatics');
    } else if (dest === 'sequence-lab' || dest === 'sequences' || dest === 'fasta' || dest === 'blast') {
      e.preventDefault();
      switchView('sequenceLab');
    } else if (dest === 'graph-studio' || dest === 'graphs' || dest === 'charts' || dest === 'plot') {
      e.preventDefault();
      switchView('graphStudio');
    } else if (dest === 'bio-excel' || dest === 'excel' || dest === 'spreadsheet') {
      e.preventDefault();
      switchView('bioExcel');
    } else if (dest === 'multiomics' || dest === 'multiomics-studio') {
      e.preventDefault();
      switchView('multiomics');
    } else if (dest === 'eln' || dest === 'lab-notebook') {
      e.preventDefault();
      switchView('eln');
    } else if (dest === 'ask-ai') {
      e.preventDefault();
      switchView('askAi');
    } else if (dest === 'leaderboard') {
      e.preventDefault();
      switchView('leaderboard');
    } else if (dest === 'profile') {
      e.preventDefault();
      switchView('profile');
    }
  });

  // Bioinformatics Hub Action Buttons
  const btnHubOpenBlast = document.getElementById('btnHubOpenBlast');
  if (btnHubOpenBlast) {
    btnHubOpenBlast.addEventListener('click', () => {
      switchView('sequenceLab', 'blast');
    });
  }

  const btnHubOpenNcbi = document.getElementById('btnHubOpenNcbi');
  if (btnHubOpenNcbi) {
    btnHubOpenNcbi.addEventListener('click', () => {
      switchView('researchFinder');
    });
  }

  const btnHubOpenPhylo = document.getElementById('btnHubOpenPhylo');
  if (btnHubOpenPhylo) {
    btnHubOpenPhylo.addEventListener('click', () => {
      const phyloSec = document.getElementById('phyloViewerSection');
      if (phyloSec) {
        phyloSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (window.BioBuddyPhylogeny) {
        window.BioBuddyPhylogeny.initOrResume();
      }
    });
  }

  const btnHubOpenAlphaFold = document.getElementById('btnHubOpenAlphaFold');
  if (btnHubOpenAlphaFold) {
    btnHubOpenAlphaFold.addEventListener('click', () => {
      switchView('alphafold');
    });
  }

  // Universal topbar back button
  if (universalTopBackBtn) {
    universalTopBackBtn.addEventListener('click', goBack);
  }

  // Brand click -> dashboard
  const brandWrapper = document.getElementById('brandWrapper');
  if (brandWrapper) {
    brandWrapper.addEventListener('click', () => navigateToDashboard());
  }

  // Breadcrumb root click -> dashboard
  const breadcrumbRoot = document.getElementById('breadcrumbRoot');
  if (breadcrumbRoot) {
    breadcrumbRoot.addEventListener('click', () => navigateToDashboard());
    breadcrumbRoot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navigateToDashboard();
      }
    });
  }

  // Dashboard Dock Buttons
  const dockEquipmentBtn = document.getElementById('dockEquipmentBtn');
  const dockDiagramsBtn = document.getElementById('dockDiagramsBtn') || document.getElementById('dockDiagramBtn');
  const dockQuestionBankBtn = document.getElementById('dockQuestionBankBtn');
  const dockResearchBtn = document.getElementById('dockResearchBtn');
  const dockArcadeBtn = document.getElementById('dockArcadeBtn');
  const dockCareerBtn = document.getElementById('dockCareerBtn');
  const dockSequenceLabBtn = document.getElementById('dockSequenceLabBtn');
  const dockGraphStudioBtn = document.getElementById('dockGraphStudioBtn');
  const dockBioExcelBtn = document.getElementById('dockBioExcelBtn');
  const dockAiBtn = document.getElementById('dockAiBtn');
  const dockLeaderboardBtn = document.getElementById('dockLeaderboardBtn');

  const dockExamPrepBtn = document.getElementById('dockExamPrepBtn');
  if (dockEquipmentBtn) dockEquipmentBtn.addEventListener('click', () => switchView('equipment'));
  if (dockDiagramsBtn) dockDiagramsBtn.addEventListener('click', () => switchView('diagrams'));
  if (dockQuestionBankBtn) dockQuestionBankBtn.addEventListener('click', () => switchView('questionBank'));
  if (dockExamPrepBtn) dockExamPrepBtn.addEventListener('click', () => switchView('examPrep'));
  if (dockResearchBtn) dockResearchBtn.addEventListener('click', () => switchView('researchFinder'));
  if (dockArcadeBtn) dockArcadeBtn.addEventListener('click', () => switchView('arcade'));
  if (dockCareerBtn) dockCareerBtn.addEventListener('click', () => switchView('career'));
  if (dockSequenceLabBtn) dockSequenceLabBtn.addEventListener('click', () => switchView('sequenceLab'));
  if (dockGraphStudioBtn) dockGraphStudioBtn.addEventListener('click', () => switchView('graphStudio'));
  if (dockBioExcelBtn) dockBioExcelBtn.addEventListener('click', () => switchView('bioExcel'));
  if (dockAiBtn) dockAiBtn.addEventListener('click', () => switchView('askAi'));
  if (dockLeaderboardBtn) dockLeaderboardBtn.addEventListener('click', () => switchView('leaderboard'));

  // View back buttons with delegated click support
  document.addEventListener('click', (e) => {
    // Exclude buttons inside arcade game arena or specific utility buttons
    if (e.target.closest('#arcadeGameArena, .arcade-lobby-back-btn, .rf-preset-btn, .copy-apa-btn, .copy-bibtex-btn')) {
      return;
    }

    // Action A: Dedicated Back to Dashboard (1-click direct to main dashboard)
    const dashBtn = e.target.closest(
      '.btn-back-dashboard, [data-action="back-dashboard"], #btnQuizSummaryBackDashboard, #btnResultsBackMainDashboard, #breadcrumbRoot'
    );
    if (dashBtn) {
      e.preventDefault();
      e.stopPropagation();
      navigateToDashboard();
      return;
    }

    // Action B: Contextual Back to parent view / screen
    const btn = e.target.closest(
      '.btn-back-parent, [data-action="back-parent"], .view-back-btn, .ai-header-back-btn, [data-back-to], #diagramDetailBackBtn, #equipmentBackBtn, #quizExitBtn, #btnBackToQbank'
    );
    if (!btn) return;

    e.preventDefault();
    e.stopPropagation();

    const backTo = btn.getAttribute('data-back-to');
    if (backTo === 'dashboard') {
      navigateToDashboard();
      return;
    }

    if (backTo === 'diagrams' || backTo === 'diagram-library') {
      switchView('diagrams', null, true);
    } else if (backTo === 'equipment') {
      switchView('equipment', null, true);
    } else if (backTo === 'arcade') {
      if (window.BioBuddyArcade && typeof window.BioBuddyArcade.showLobby === 'function') {
        window.BioBuddyArcade.showLobby();
      } else {
        switchView('arcade', null, true);
      }
    } else if (backTo === 'questionBank' || backTo === 'question-bank') {
      switchView('questionBank', null, true);
    } else if (backTo === 'examPrep' || backTo === 'exam-prep') {
      switchView('examPrep', null, true);
    } else {
      goBack();
    }
  });

  const equipmentBackBtn = document.getElementById('equipmentBackBtn');
  if (equipmentBackBtn) equipmentBackBtn.addEventListener('click', () => switchView('equipment', null, true));

  const diagramDetailBackBtn = document.getElementById('diagramDetailBackBtn');
  if (diagramDetailBackBtn) diagramDetailBackBtn.addEventListener('click', () => switchView('diagrams', null, true));

  const quizExitBtn = document.getElementById('quizExitBtn');
  if (quizExitBtn) quizExitBtn.addEventListener('click', () => switchView('questionBank', null, true));

  // Topbar student chip & avatar -> Profile
  if (topbarAvatar) {
    topbarAvatar.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMobileSidebar();
      switchView('profile');
    });
    topbarAvatar.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        closeMobileSidebar();
        switchView('profile');
      }
    });
  }
  if (topbarStudentChip) {
    topbarStudentChip.addEventListener('click', () => {
      closeMobileSidebar();
      switchView('profile');
    });
  }

  // View full leaderboard button from dashboard
  const viewFullLeaderboardBtn = document.getElementById('viewFullLeaderboardBtn');
  if (viewFullLeaderboardBtn) {
    viewFullLeaderboardBtn.addEventListener('click', () => switchView('leaderboard'));
  }

  // Notification Button
  if (notificationBtn) {
    notificationBtn.addEventListener('click', () => {
      showToast('No unread alerts. You are fully up to date with your academic coursework!', '🔔');
    });
  }

  // ----------------------------------------------------------------------------
  // 15. URL & HASH ROUTING & INITIALIZATION
  // ----------------------------------------------------------------------------
  async function handleRoute() {
    let raw = (window.location.hash || '').replace(/^#\/?/, '').trim();
    // Ignore OAuth callback hash tokens / query params so they don't break routing
    if (raw.startsWith('access_token=') || raw.startsWith('error=') || raw.includes('access_token=')) {
      raw = '';
    }
    if (window.location.search && (window.location.search.includes('code=') || window.location.search.includes('error='))) {
      raw = '';
    }
    if (!raw) {
      const p = (window.location.pathname || '').replace(/^\//, '').replace(/\/$/, '').trim();
      if (p && p !== 'index.html' && !p.endsWith('.html') && !p.startsWith('api/')) {
        raw = p;
      }
    }

    const lower = raw.toLowerCase();

    const isOAuthCallback = (window.location.hash && (window.location.hash.includes('access_token=') || window.location.hash.includes('refresh_token='))) ||
                            (window.location.search && (window.location.search.includes('code=') || window.location.search.includes('error=')));

    if (isOAuthCallback) {
      if (window.BioBuddyAuth && typeof window.BioBuddyAuth._restoreSessionSynchronously === 'function') {
        try { window.BioBuddyAuth._restoreSessionSynchronously(); } catch (_) {}
      }
      if (typeof updateAuthButtonsAndBadges === 'function') updateAuthButtonsAndBadges();
      if (typeof refreshTopbarProfile === 'function') refreshTopbarProfile();
    }

    // Await auth initialization when returning from OAuth callback or when navigating directly to a protected route
    const isProtected = PROTECTED_VIEWS.has(raw) || PROTECTED_VIEWS.has(lower) || lower === 'admin' || lower === 'profile' || (!raw && lower !== 'login');
    if (isOAuthCallback || isProtected) {
      if (window.BioBuddyAuth && typeof window.BioBuddyAuth.ensureInitialized === 'function') {
        try {
          await window.BioBuddyAuth.ensureInitialized();
        } catch (_) {}
      }
    } else {
      if (window.BioBuddyAuth && typeof window.BioBuddyAuth.ensureInitialized === 'function') {
        window.BioBuddyAuth.ensureInitialized().catch(() => {});
      }
    }

    const isAuth = Boolean(window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated());

    const authGateOverlay = document.getElementById('authGateLoadingOverlay');
    if (authGateOverlay) {
      authGateOverlay.classList.add('hidden');
      setTimeout(() => { authGateOverlay.style.display = 'none'; }, 260);
    }

    if (!isAuth) {
      if (raw && raw !== 'login' && raw !== 'signin' && raw !== 'sign-in' && raw !== 'auth') {
        try {
          sessionStorage.setItem('biobuddy_pending_nav', '#' + raw);
          pendingProtectedNavigation = { viewName: raw, payload: null };
        } catch (_) {}
      }
      window.location.replace('/login');
      return;
    }

    if (!raw) {
      const resumed = checkAndResumePendingNavigation();
      if (resumed) return;
      switchView('dashboard');
      return;
    }

    if (lower === 'contact' || lower === 'contact-us' || lower === 'contactus') {
      window.location.assign('/contact');
      return;
    }

    if (lower === 'about' || lower === 'about-us') {
      window.location.assign('/about');
      return;
    }

    if (lower === 'library' || lower === 'learning-library') {
      window.location.assign('/library');
      return;
    }

    if (lower === 'resources' || lower === 'learning-resources') {
      window.location.assign('/resources');
      return;
    }

    if (lower === 'login' || lower === 'signin' || lower === 'sign-in' || lower === 'auth') {
      if (isAuth) {
        switchView('dashboard');
        return;
      }
      switchView('login');
      return;
    }

    // Private Admin Dashboard route: #admin
    if (lower === 'admin' || lower === 'admin-dashboard' || lower === 'analytics') {
      if (!isAuth) {
        if (typeof sessionStorage !== 'undefined') {
          sessionStorage.setItem('biobuddy_pending_nav', '#admin');
        }
        if (typeof showToast === 'function') {
          showToast('Administrator Sign-In Required', 'Please sign in with your administrator Google account.', 'info');
        }
        switchView('login');
        return;
      }
      switchView('admin');
      return;
    }

    // Arcade route: #arcade, #arcade/wordSearch, #puzzle-arcade
    if (lower.startsWith('arcade/')) {
      const gId = raw.slice(raw.indexOf('/') + 1).trim();
      switchView('arcade', gId);
      return;
    }
    if (lower === 'arcade' || lower === 'puzzle-arcade' || lower === 'games' || lower === 'arcade-games') {
      switchView('arcade');
      return;
    }

    // Diagram detail route: e.g. diagrams/glycolysis or diagram-library/crispr-cas9
    if (
      lower.startsWith('diagrams/') ||
      lower.startsWith('diagram-library/') ||
      lower.startsWith('scientific-diagrams/') ||
      lower.startsWith('diagram/')
    ) {
      const slashIdx = raw.indexOf('/');
      const dId = raw.slice(slashIdx + 1).trim();
      const foundD = diagramsData.find((d) => d.id === dId || d.id.toLowerCase() === dId.toLowerCase());
      if (foundD) {
        switchView('diagramDetail', foundD);
      } else {
        switchView('diagrams');
      }
      return;
    }

    // Diagram catalog route
    if (
      lower === 'diagrams' ||
      lower === 'diagram-library' ||
      lower === 'scientific-diagrams' ||
      lower === 'diagram' ||
      lower === 'diagrams-library'
    ) {
      switchView('diagrams');
      return;
    }

    // Equipment detail route
    if (
      lower.startsWith('equipment/') ||
      lower.startsWith('equipment-library/') ||
      lower.startsWith('lab-equipment/')
    ) {
      const slashIdx = raw.indexOf('/');
      const eqId = raw.slice(slashIdx + 1).trim();
      const found = equipmentData.find((e) => e.id === eqId || e.id.toLowerCase() === eqId.toLowerCase());
      if (found) {
        switchView('equipmentDetail', found);
      } else {
        switchView('equipment');
      }
      return;
    }

    // Equipment catalog route
    if (lower === 'equipment' || lower === 'equipment-library' || lower === 'lab-equipment') {
      switchView('equipment');
      return;
    }

    if (lower === 'dashboard' || lower === 'home') {
      switchView('dashboard');
      return;
    }

    if (lower === 'question-bank' || lower === 'questionbank' || lower === 'questions' || lower === 'qbank') {
      switchView('questionBank');
      return;
    }

    // Career Hub route: #career, #career/guidance, #career/interview, #career/internships
    if (lower.startsWith('career/')) {
      const subModule = raw.slice(raw.indexOf('/') + 1).trim();
      switchView('career', subModule);
      return;
    }
    if (
      lower === 'career' ||
      lower === 'career-opportunities' ||
      lower === 'career-hub' ||
      lower === 'careerhub' ||
      lower === 'career-guidance' ||
      lower === 'interview-prep' ||
      lower === 'internships'
    ) {
      let sub = null;
      if (lower === 'internships') sub = 'internships';
      else if (lower === 'interview-prep') sub = 'interview';
      else if (lower === 'career-guidance') sub = 'guidance';
      switchView('career', sub);
      return;
    }

    if (lower === 'research-finder' || lower === 'researchfinder' || lower === 'research') {
      switchView('researchFinder');
      return;
    }

    if (lower === 'ask-ai' || lower === 'askai' || lower === 'ai') {
      switchView('askAi');
      return;
    }

    if (lower === 'leaderboard' || lower === 'ranks') {
      switchView('leaderboard');
      return;
    }

    if (lower === 'profile') {
      switchView('profile');
      return;
    }

    if (
      lower === 'bioinformatics' ||
      lower === 'bioinformatics-hub' ||
      lower === 'bioinformatics-tools' ||
      lower === 'phylogenetic-tree' ||
      lower === 'phylogeny' ||
      lower === 'tree-viewer'
    ) {
      switchView('bioinformatics');
      return;
    }

    if (lower === 'blast') {
      switchView('sequenceLab', 'blast');
      return;
    }

    if (lower === 'sequence-lab' || lower === 'sequencelab' || lower === 'sequences' || lower === 'fasta') {
      switchView('sequenceLab');
      return;
    }

    if (lower === 'graph-studio' || lower === 'graphstudio' || lower === 'graphs' || lower === 'plot' || lower === 'charts') {
      switchView('graphStudio');
      return;
    }

    if (lower === 'bio-excel' || lower === 'bioexcel' || lower === 'excel' || lower === 'spreadsheet' || lower === 'dilution' || lower === 'molarity') {
      switchView('bioExcel');
      return;
    }

    if (lower === 'multiomics' || lower === 'multiomics-studio' || lower === 'systems-biology' || lower === 'omics') {
      switchView('multiomics');
      return;
    }

    if (lower === 'eln' || lower === 'lab-notebook' || lower === 'notebook' || lower === 'electronic-lab-notebook') {
      switchView('eln');
      return;
    }

    if (lower === 'exam-prep' || lower === 'examprep' || lower === 'exam-preparation' || lower === 'gate-xl' || lower === 'csir-net' || lower.startsWith('exam-prep/') || lower.startsWith('gate-xl/') || lower.startsWith('csir-net/')) {
      let sub = null;
      if (raw.includes('/')) {
        sub = raw.split('/')[1];
      } else if (lower === 'gate-xl') {
        sub = 'gate-xl';
      } else if (lower === 'csir-net') {
        sub = 'csir-net';
      }
      switchView('examPrep', sub);
      return;
    }

    if (lower === 'study-material' || lower === 'studymaterial' || lower === 'study-notes' || lower === 'msc-notes' || lower.startsWith('study-material/')) {
      let subPayload = null;
      if (raw.includes('/')) {
        const parts = raw.split('/').slice(1);
        if (parts.length >= 2) {
          subPayload = { subjectId: parts[0], chapterId: parts[1] };
        } else if (parts.length === 1) {
          subPayload = parts[0];
        }
      }
      switchView('studyMaterial', subPayload);
      return;
    }

    switchView('dashboard');
  }

  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('popstate', handleRoute);

  window.handleRoute = handleRoute;
  window.handleNavigation = handleRoute;
  window.switchView = switchView;
  window.getCurrentViewName = () => currentViewName;
  // ----------------------------------------------------------------------------
  // 14B. PROGRESSIVE WEB APP (PWA) INSTALL & OFFLINE CONTROLLER
  // ----------------------------------------------------------------------------
  function initPwaManager() {
    // Pick up early prompt if captured in <head>
    let deferredInstallPrompt = (window.__biobuddy_deferred_prompt && typeof window.__biobuddy_deferred_prompt.prompt === 'function')
      ? window.__biobuddy_deferred_prompt
      : null;

    const sidebarInstallItem = document.getElementById('sidebarInstallItem');
    const sidebarInstallBtn = document.getElementById('sidebarInstallBtn');
    const topbarInstallBtn = document.getElementById('topbarInstallBtn');
    const iosInstallModal = document.getElementById('iosInstallModal');
    const iosInstallCloseBtn = document.getElementById('iosInstallCloseBtn');
    const iosInstallDoneBtn = document.getElementById('iosInstallDoneBtn');
    const androidInstallModal = document.getElementById('androidInstallModal');
    const androidInstallCloseBtn = document.getElementById('androidInstallCloseBtn');
    const androidInstallDoneBtn = document.getElementById('androidInstallDoneBtn');
    const offlineIndicator = document.getElementById('offlineIndicator');

    const isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      (window.navigator && window.navigator.standalone === true);

    const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent || '') ||
      (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);

    const isAndroid = /android/i.test(window.navigator.userAgent || '');
    const isMobile = isAndroid || isIos || (window.innerWidth <= 768);

    function showInstallUi() {
      if (isStandalone) return;
      if (sidebarInstallItem) sidebarInstallItem.style.display = '';
      if (topbarInstallBtn) topbarInstallBtn.style.display = 'inline-flex';
    }

    function hideInstallUi() {
      if (sidebarInstallItem) sidebarInstallItem.style.display = 'none';
      if (topbarInstallBtn) topbarInstallBtn.style.display = 'none';
    }

    // Modal controllers
    function openIosModal() {
      if (iosInstallModal) {
        iosInstallModal.style.display = 'flex';
        iosInstallModal.setAttribute('aria-hidden', 'false');
      }
    }

    function closeIosModal() {
      if (iosInstallModal) {
        iosInstallModal.style.display = 'none';
        iosInstallModal.setAttribute('aria-hidden', 'true');
      }
    }

    function openAndroidModal() {
      if (androidInstallModal) {
        androidInstallModal.style.display = 'flex';
        androidInstallModal.setAttribute('aria-hidden', 'false');
      }
    }

    function closeAndroidModal() {
      if (androidInstallModal) {
        androidInstallModal.style.display = 'none';
        androidInstallModal.setAttribute('aria-hidden', 'true');
      }
    }

    // 1. Android & Desktop Chrome native prompt capture
    function handleBeforeInstallPrompt(e) {
      e.preventDefault();
      deferredInstallPrompt = e;
      window.__biobuddy_deferred_prompt = e;
      showInstallUi();
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // 2. Prompt completion / App installed confirmation
    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      window.__biobuddy_deferred_prompt = null;
      hideInstallUi();
      closeIosModal();
      closeAndroidModal();
      showToast('BioBuddy installed successfully! Launch it anytime from your home screen or apps.', '🎉', 5000);
    });

    // 3. User clicks Install button (either topbar or sidebar)
    async function handleInstallClick() {
      if (deferredInstallPrompt) {
        try {
          deferredInstallPrompt.prompt();
          const choiceResult = await deferredInstallPrompt.userChoice;
          if (choiceResult && choiceResult.outcome === 'accepted') {
            showToast('Installing BioBuddy...', '🚀', 3000);
            hideInstallUi();
          } else {
            showToast('Installation cancelled. You can install anytime from the menu.', 'ℹ️', 3000);
          }
        } catch (err) {
          console.warn('[PWA] Prompt error:', err);
          if (isAndroid) {
            openAndroidModal();
          } else if (isIos) {
            openIosModal();
          }
        }
        deferredInstallPrompt = null;
        window.__biobuddy_deferred_prompt = null;
      } else if (isAndroid) {
        // Fallback instructions for Android browsers when beforeinstallprompt has not fired
        openAndroidModal();
      } else if (isIos) {
        // iOS Safari manual instructions
        openIosModal();
      } else if (isStandalone) {
        showToast('BioBuddy is already installed.', '✅', 3000);
      } else {
        // Desktop browser fallback
        showToast('To install BioBuddy on desktop: click the install icon (🖥️ or ⊕) in your browser address bar.', 'ℹ️', 5000);
      }
    }

    if (sidebarInstallBtn) {
      sidebarInstallBtn.addEventListener('click', handleInstallClick);
    }
    if (topbarInstallBtn) {
      topbarInstallBtn.addEventListener('click', handleInstallClick);
    }

    // 4. Modal Dismissal Events
    if (iosInstallCloseBtn) iosInstallCloseBtn.addEventListener('click', closeIosModal);
    if (iosInstallDoneBtn) iosInstallDoneBtn.addEventListener('click', closeIosModal);
    if (iosInstallModal) {
      iosInstallModal.addEventListener('click', (e) => {
        if (e.target === iosInstallModal) closeIosModal();
      });
    }

    if (androidInstallCloseBtn) androidInstallCloseBtn.addEventListener('click', closeAndroidModal);
    if (androidInstallDoneBtn) androidInstallDoneBtn.addEventListener('click', closeAndroidModal);
    if (androidInstallModal) {
      androidInstallModal.addEventListener('click', (e) => {
        if (e.target === androidInstallModal) closeAndroidModal();
      });
    }

    // 5. Initial Visibility Check:
    // If not running in standalone mode, guarantee that the Install option is available
    if (!isStandalone) {
      // In sidebar navigation, always show the install link for easy discovery
      if (sidebarInstallItem) sidebarInstallItem.style.display = '';

      // On mobile viewports or when deferred prompt is already available, show topbar button
      if (isMobile || deferredInstallPrompt) {
        if (topbarInstallBtn) topbarInstallBtn.style.display = 'inline-flex';
      }
    }

    // 6. Online / Offline network status listener
    function updateNetworkStatus() {
      const isOnline = navigator.onLine;
      if (offlineIndicator) {
        offlineIndicator.style.display = isOnline ? 'none' : 'block';
      }
    }

    window.addEventListener('online', () => {
      updateNetworkStatus();
      showToast('Internet connection restored. AI Tutor and Cloud Sync are available.', '🟢', 3000);
    });

    window.addEventListener('offline', () => {
      updateNetworkStatus();
      showToast('You are offline. Cached curriculum, diagrams, and equipment remain active.', '📡', 4000);
    });

    updateNetworkStatus();

    // Export test & controller hooks
    window.BioBuddyPwa = {
      isStandalone: () => isStandalone,
      isIos: () => isIos,
      isAndroid: () => isAndroid,
      showInstallUi,
      hideInstallUi,
      handleInstallClick,
      openIosModal,
      closeIosModal,
      openAndroidModal,
      closeAndroidModal,
      updateNetworkStatus,
      onBeforeInstallPrompt: handleBeforeInstallPrompt,
      getDeferredPrompt: () => deferredInstallPrompt,
      setDeferredPrompt: (p) => { deferredInstallPrompt = p; }
    };
  }

  initPwaManager();

  // Export core UI methods for real-time auth/gamification sync across desktop and mobile
  window.BioBuddyApp = {
    switchView,
    refreshTopbarProfile,
    renderProfile,
    refreshDashboardWidgets,
    getSafeStudent
  };

  // ----------------------------------------------------------------------------
  // 14B. iOS SAFARI & MOBILE VIRTUAL KEYBOARD VIEWPORT SYNCHRONIZATION
  // ----------------------------------------------------------------------------
  function initVisualViewportManager() {
    if (typeof window === 'undefined' || !window.visualViewport) return;

    let resizeRaf = null;
    const updateViewportGeometry = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        const vv = window.visualViewport;
        if (!vv) return;

        const viewportHeight = vv.height;
        const offsetTop = vv.offsetTop;
        const windowHeight = window.innerHeight;
        const keyboardHeight = Math.max(0, windowHeight - viewportHeight - offsetTop);
        const isKeyboardOpen = keyboardHeight > 60;

        document.documentElement.style.setProperty('--keyboard-inset-bottom', `${Math.round(keyboardHeight)}px`);
        document.documentElement.style.setProperty('--visual-viewport-height', `${Math.round(viewportHeight)}px`);
        document.body.classList.toggle('keyboard-open', isKeyboardOpen);

        // Keep latest AI chat messages scrolled into view when keyboard opens
        if (isKeyboardOpen && currentViewName === 'askAi') {
          const thread = document.getElementById('aiChatThread');
          if (thread) {
            thread.scrollTop = thread.scrollHeight;
          }
        }
      });
    };

    window.visualViewport.addEventListener('resize', updateViewportGeometry, { passive: true });
    window.visualViewport.addEventListener('scroll', updateViewportGeometry, { passive: true });
    window.addEventListener('orientationchange', () => {
      setTimeout(updateViewportGeometry, 150);
      setTimeout(updateViewportGeometry, 450);
    });

    document.addEventListener('focusin', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) {
        setTimeout(updateViewportGeometry, 300);
      }
    });
    document.addEventListener('focusout', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) {
        setTimeout(() => {
          document.documentElement.style.setProperty('--keyboard-inset-bottom', '0px');
          document.body.classList.remove('keyboard-open');
          updateViewportGeometry();
        }, 150);
      }
    });

    updateViewportGeometry();
  }

  initVisualViewportManager();

  initTheme();
  handleRoute();

  // ----------------------------------------------------------------------------
  // 15. OPENING / SPLASH SCREEN DISMISSAL
  // Subtle, non-blocking fade-out transition once initialization completes
  // ----------------------------------------------------------------------------
  const appOpeningScreen = document.getElementById('appOpeningScreen');
  if (appOpeningScreen) {
    setTimeout(() => {
      appOpeningScreen.classList.add('fade-out');
      setTimeout(() => {
        if (appOpeningScreen.parentNode) {
          appOpeningScreen.parentNode.removeChild(appOpeningScreen);
        }
      }, 400);
    }, 280);
  }
});
