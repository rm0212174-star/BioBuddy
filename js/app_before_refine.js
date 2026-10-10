/**
 * ==============================================================================
 * BioBuddy - Main Application Controller
 * File: js/app.js
 * Manages: Views, Sidebar & Mobile Drawer, Theme Switching, Student Dashboard,
 *          Universal Research Finder, Lab Equipment Library & Schematics,
 *          Scientific Games (8 modes), Leaderboard, Student Profile & Badges,
 *          and Quiz Result Animations.
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ----------------------------------------------------------------------------
  // 1. SERVICES & DATA REFERENCES
  // ----------------------------------------------------------------------------
  const gamification = window.BioBuddyGamification;
  const researchService = window.BioBuddyResearchService;
  const subjectsData = window.BIOBUDDY_SUBJECTS || [];
  const subjectCategories = window.BIOBUDDY_CATEGORIES || ['All'];
  const equipmentData = window.BIOBUDDY_EQUIPMENT || [];
  const equipmentCategories = window.BIOBUDDY_EQUIPMENT_CATEGORIES || ['All'];
  const gamesData = window.BIOBUDDY_GAMES_DATA || {};
  const diagramData = window.BIOBUDDY_DIAGRAMS || [];
  const diagramCategories = window.BIOBUDDY_DIAGRAM_CATEGORIES || [{ id: 'all', name: 'All Diagrams', icon: '🧬' }];

  // ----------------------------------------------------------------------------
  // 2. DOM ELEMENT REFERENCES
  // ----------------------------------------------------------------------------
  // Navigation & Shell
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileCloseBtn = document.getElementById('mobileCloseBtn');
  const navLinks = document.querySelectorAll('.nav-link');
  const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
  const notificationBtn = document.getElementById('notificationBtn');
  const toastContainer = document.getElementById('toastContainer');

  // Topbar Elements
  const themeSelector = document.getElementById('themeSelector');
  const topbarStudentChip = document.getElementById('topbarStudentChip');
  const topbarAvatar = document.getElementById('topbarAvatar');
  const topbarPoints = document.getElementById('topbarPoints');
  const topbarStreak = document.getElementById('topbarStreak');

  // View Containers
  const views = {
    dashboard: document.getElementById('view-dashboard'),
    subjects: document.getElementById('view-subjects'),
    subjectDetail: document.getElementById('view-subject-detail'),
    researchFinder: document.getElementById('view-research-finder'),
    equipment: document.getElementById('view-equipment'),
    equipmentDetail: document.getElementById('view-equipment-detail'),
    diagrams: document.getElementById('view-diagrams'),
    diagramDetail: document.getElementById('view-diagram-detail'),
    games: document.getElementById('view-games'),
    leaderboard: document.getElementById('view-leaderboard'),
    profile: document.getElementById('view-profile')
  };

  // State
  let currentViewName = 'dashboard';
  let previousViewName = 'dashboard';
  let activeSubject = null;
  let activeEquipment = null;
  let activeDiagramCategory = 'all';
  let activeDiagramSearch = '';
  let activeDiagram = null;
  let diagramZoomLevel = 1.0;

  // ----------------------------------------------------------------------------
  // 3. TOAST NOTIFICATION SYSTEM
  // ----------------------------------------------------------------------------
  function showToast(message, icon = 'ℹ️', duration = 3500) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
      <span class="toast-icon" aria-hidden="true">${icon}</span>
      <span class="toast-text">${message}</span>
    `;
    toastContainer.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      toast.addEventListener('transitionend', () => toast.remove());
    }, duration);
  }

  // ----------------------------------------------------------------------------
  // 4. VIEW SWITCHER
  // ----------------------------------------------------------------------------
  function switchView(viewName, payload = null) {
    previousViewName = currentViewName;
    currentViewName = viewName;

    // Hide all view containers
    Object.values(views).forEach((v) => {
      if (v) v.style.display = 'none';
    });

    // Update Sidebar active state
    navLinks.forEach((link) => {
      const navTarget = link.getAttribute('data-nav');
      if (
        (viewName === 'dashboard' && navTarget === 'dashboard') ||
        (viewName === 'subjects' && navTarget === 'subjects') ||
        (viewName === 'subjectDetail' && navTarget === 'subjects') ||
        (viewName === 'researchFinder' && navTarget === 'research-finder') ||
        (viewName === 'equipment' && navTarget === 'equipment') ||
        (viewName === 'equipmentDetail' && navTarget === 'equipment') ||
        (viewName === 'diagrams' && navTarget === 'diagrams') ||
        (viewName === 'diagramDetail' && navTarget === 'diagrams') ||
        (viewName === 'games' && navTarget === 'games') ||
        (viewName === 'leaderboard' && navTarget === 'leaderboard') ||
        (viewName === 'profile' && navTarget === 'profile')
      ) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Render targeted view
    switch (viewName) {
      case 'dashboard':
        if (views.dashboard) views.dashboard.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Dashboard';
        refreshDashboardWidgets();
        break;

      case 'subjects':
        if (views.subjects) views.subjects.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Subjects Library';
        renderCatalogGrid();
        break;

      case 'subjectDetail':
        if (views.subjectDetail) views.subjectDetail.style.display = 'block';
        if (payload) renderSubjectDetail(payload);
        break;

      case 'researchFinder':
        if (views.researchFinder) views.researchFinder.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Universal Research Finder';
        if (payload && typeof payload === 'string') {
          const rfInput = document.getElementById('universalSearchInput');
          if (rfInput) {
            rfInput.value = payload;
            triggerResearchSearch(payload);
          }
        }
        break;

      case 'equipment':
        if (views.equipment) views.equipment.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Lab Equipment Library';
        renderEquipmentGrid();
        break;

      case 'equipmentDetail':
        if (views.equipmentDetail) views.equipmentDetail.style.display = 'block';
        if (payload) renderEquipmentDetail(payload);
        break;

      case 'diagrams':
        if (views.diagrams) views.diagrams.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Scientific Diagrams Library';
        renderDiagramsGrid();
        break;

      case 'diagramDetail':
        if (views.diagramDetail) views.diagramDetail.style.display = 'block';
        if (payload) renderDiagramDetail(payload);
        break;

      case 'games':
        if (views.games) views.games.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Scientific Games';
        // Reset to game hub
        const arena = document.getElementById('gameArenaContainer');
        const hub = document.getElementById('gamesHubGrid');
        if (arena) arena.style.display = 'none';
        if (hub) hub.style.display = 'grid';
        break;

      case 'leaderboard':
        if (views.leaderboard) views.leaderboard.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Leaderboard & Tournaments';
        renderFullLeaderboard();
        break;

      case 'profile':
        if (views.profile) views.profile.style.display = 'block';
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Student Profile & Badges';
        renderStudentProfile();
        break;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ----------------------------------------------------------------------------
  // 5. THEME MANAGER & TOPBAR INITIALIZATION (Feature 8)
  // ----------------------------------------------------------------------------
  function updateThemeUI(themeName) {
    if (!themeSelector) return;
    const buttons = themeSelector.querySelectorAll('.theme-pill-btn');
    buttons.forEach((btn) => {
      if (btn.getAttribute('data-set-theme') === themeName) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  if (themeSelector) {
    themeSelector.querySelectorAll('.theme-pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-set-theme');
        gamification.setTheme(selected);
        updateThemeUI(selected);
        showToast(
          `Theme changed to ${selected === 'study' ? 'Study Mode (Warm Sepia)' : selected === 'night' ? 'Night Mode (Dark Navy)' : 'Light Biotech Mode'}.`,
          '🎨',
          2000
        );
      });
    });
  }

  function refreshTopbarProfile() {
    if (topbarAvatar) topbarAvatar.textContent = gamification.profile.avatar || '👩‍🔬';
    if (topbarPoints) topbarPoints.textContent = `${gamification.profile.lifetimePoints} pts`;
    if (topbarStreak) topbarStreak.textContent = `🔥 ${gamification.profile.streakDays}d`;
  }

  if (topbarStudentChip) {
    topbarStudentChip.addEventListener('click', () => switchView('profile'));
  }

  const brandWrapper = document.getElementById('brandWrapper');
  const breadcrumbRoot = document.getElementById('breadcrumbRoot');

  if (brandWrapper) {
    brandWrapper.addEventListener('click', () => {
      if (window.innerWidth <= 860) closeMobileSidebar();
      switchView('dashboard');
    });
  }

  if (breadcrumbRoot) {
    breadcrumbRoot.addEventListener('click', () => switchView('dashboard'));
  }

  window.addEventListener('biobuddy:pointsUpdated', refreshTopbarProfile);
  window.addEventListener('biobuddy:badgeUnlocked', (e) => {
    const badge = e.detail?.badge;
    if (badge) {
      showToast(`🏆 Badge Unlocked: ${badge.name} (${badge.tier})!`, '🌟', 4500);
    }
  });

  // ----------------------------------------------------------------------------
  // 6. MOBILE SIDEBAR DRAWER
  // ----------------------------------------------------------------------------
  function openMobileSidebar() {
    if (!sidebar || !sidebarOverlay) return;
    sidebar.classList.add('mobile-open');
    sidebarOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileSidebar() {
    if (!sidebar || !sidebarOverlay) return;
    sidebar.classList.remove('mobile-open');
    sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileSidebar);
  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeMobileSidebar);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (sidebar && sidebar.classList.contains('mobile-open')) closeMobileSidebar();
      const topicModal = document.getElementById('topicModalOverlay');
      if (topicModal && topicModal.classList.contains('active')) topicModal.classList.remove('active');
      const quizModal = document.getElementById('quizResultModalOverlay');
      if (quizModal && quizModal.classList.contains('active')) quizModal.classList.remove('active');
    }
  });

  // ----------------------------------------------------------------------------
  // 7. SIDEBAR NAVIGATION CLICKS
  // ----------------------------------------------------------------------------
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('data-nav');
      if (window.innerWidth <= 860) closeMobileSidebar();

      e.preventDefault();
      switch (target) {
        case 'dashboard':
          switchView('dashboard');
          break;
        case 'subjects':
          switchView('subjects');
          break;
        case 'research-finder':
          switchView('researchFinder');
          break;
        case 'equipment':
          switchView('equipment');
          break;
        case 'games':
          switchView('games');
          break;
        case 'leaderboard':
          switchView('leaderboard');
          break;
        case 'profile':
          switchView('profile');
          break;
        case 'ask-biobuddy':
          showToast('Ask BioBuddy AI tutor interface initialized. Ready for query routing.', '🤖');
          break;
        case 'lab-assistant':
          switchView('equipment');
          showToast('Lab Assistant: Explore virtual equipment calibration and wet-lab SOPs.', '🧪');
          break;
        case 'diagrams':
          switchView('diagrams');
          break;
        case 'mcq-generator':
          switchView('games');
          launchGame('mcq-challenge');
          break;
        case 'viva-practice':
          switchView('subjects');
          showToast('Select a subject and click "Viva Questions" for oral defense drills.', '🎤');
          break;
        case 'pdf-notes':
          showToast('PDF -> Notes: Lecture slide extraction engine in development.', '📄');
          break;
        default:
          switchView('dashboard');
      }
    });
  });

  // ----------------------------------------------------------------------------
  // 8. STUDENT DASHBOARD REFRESH (Feature 1)
  // ----------------------------------------------------------------------------
  function refreshDashboardWidgets() {
    // 1. Metric Cards
    const dbRank = document.getElementById('dbStudentRank');
    const dbPoints = document.getElementById('dbStudentPoints');
    const dbWeekly = document.getElementById('dbStudentWeekly');
    const dbAccuracy = document.getElementById('dbStudentAccuracy');
    const dbStreak = document.getElementById('dbStudentStreak');

    if (dbRank) dbRank.textContent = `#${gamification.getCurrentUserRank()}`;
    if (dbPoints) dbPoints.textContent = gamification.profile.lifetimePoints;
    if (dbWeekly) dbWeekly.textContent = gamification.profile.weeklyPoints;
    if (dbAccuracy) dbAccuracy.textContent = `${gamification.getAccuracy()}%`;
    if (dbStreak) dbStreak.textContent = `${gamification.profile.streakDays} Days`;

    // 2. Continue Learning
    const contSubject = document.getElementById('contSubjectTitle');
    const contTopic = document.getElementById('contTopicTitle');
    if (contSubject) contSubject.textContent = gamification.profile.lastStudiedSubjectName || 'Molecular Biology';
    if (contTopic) contTopic.textContent = `Topic: ${gamification.profile.lastStudiedTopicName || 'PCR (Polymerase Chain Reaction)'}`;

    // 3. Daily Challenge Widget
    const daily = gamification.getDailyChallenge();
    const dcMeta = document.getElementById('dailyChallengeMeta');
    const dcQ = document.getElementById('dailyChallengeQuestion');
    const dcOpts = document.getElementById('dailyChallengeOptions');
    const dcExp = document.getElementById('dailyChallengeExplanation');

    if (dcMeta) dcMeta.textContent = daily.topic;
    if (dcQ) dcQ.textContent = daily.question;
    if (dcOpts) {
      dcOpts.innerHTML = daily.options
        .map(
          (opt, idx) => `
          <button class="daily-opt-btn" type="button" data-idx="${idx}">
            <strong>${String.fromCharCode(65 + idx)}.</strong> ${opt}
          </button>
        `
        )
        .join('');

      dcOpts.querySelectorAll('.daily-opt-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const selected = parseInt(btn.getAttribute('data-idx'), 10);
          dcOpts.querySelectorAll('.daily-opt-btn').forEach((b) => (b.disabled = true));

          if (selected === daily.correct) {
            btn.classList.add('correct');
            gamification.addPoints(daily.points, 'Completed Daily Scientific Challenge');
            showToast(`Correct! +${daily.points} points awarded.`, '🎉');
          } else {
            btn.classList.add('wrong');
            dcOpts.querySelectorAll('.daily-opt-btn')[daily.correct].classList.add('correct');
            showToast('Nice try! Read the rationale below.', 'ℹ️');
          }

          if (dcExp) {
            dcExp.innerHTML = `<strong>Explanation:</strong> ${daily.explanation}`;
            dcExp.classList.add('show');
          }
        });
      });
    }

    // 4. Top 3 Leaderboard Podium Snippet
    const podiumList = document.getElementById('dashboardPodiumList');
    if (podiumList) {
      const top3 = gamification.getLeaderboard().slice(0, 3);
      podiumList.innerHTML = top3
        .map(
          (p) => `
          <div class="podium-player-row ${p.isCurrentUser ? 'current-user' : ''}">
            <div class="podium-player-left">
              <span class="podium-rank-badge rank-${p.rank}">${p.rank}</span>
              <span class="podium-avatar-mini">${p.avatar}</span>
              <span class="podium-player-name">${p.name}</span>
            </div>
            <span class="podium-player-pts">${p.weeklyPoints} pts</span>
          </div>
        `
        )
        .join('');
    }

    // 5. Recent Activity Stream
    const actList = document.getElementById('dashboardActivityList');
    if (actList) {
      const activities = gamification.profile.recentActivity || [];
      if (activities.length === 0) {
        actList.innerHTML = `<p style="font-size:0.82rem; color:var(--text-muted);">No activity logged yet today.</p>`;
      } else {
        actList.innerHTML = activities
          .slice(0, 4)
          .map(
            (act) => `
            <div class="activity-item-row">
              <div class="activity-title-wrap">
                <span>${act.type === 'quiz' ? '📝' : act.type === 'research' ? '🔎' : '🔬'}</span>
                <div>
                  <strong>${act.title}</strong>
                  ${act.score ? `<span style="color:var(--color-primary); margin-left:0.35rem;">(${act.score})</span>` : ''}
                </div>
              </div>
              <span class="activity-time-text">${act.timestamp}</span>
            </div>
          `
          )
          .join('');
      }
    }
  }

  // Dashboard Dock Button Bindings
  const dockSubjectsBtn = document.getElementById('dockSubjectsBtn');
  const dockResearchBtn = document.getElementById('dockResearchBtn');
  const dockEquipmentBtn = document.getElementById('dockEquipmentBtn');
  const dockGamesBtn = document.getElementById('dockGamesBtn');
  const dockAiBtn = document.getElementById('dockAiBtn');
  const viewFullLeaderboardBtn = document.getElementById('viewFullLeaderboardBtn');
  const continueResumeBtn = document.getElementById('continueResumeBtn');

  if (dockSubjectsBtn) dockSubjectsBtn.addEventListener('click', () => switchView('subjects'));
  if (dockResearchBtn) dockResearchBtn.addEventListener('click', () => switchView('researchFinder'));
  if (dockEquipmentBtn) dockEquipmentBtn.addEventListener('click', () => switchView('equipment'));
  if (dockGamesBtn) dockGamesBtn.addEventListener('click', () => switchView('games'));
  if (dockAiBtn)
    dockAiBtn.addEventListener('click', () =>
      showToast('Ask BioBuddy Assistant: Enter your biotechnology query in the chat.', '🤖')
    );
  if (viewFullLeaderboardBtn)
    viewFullLeaderboardBtn.addEventListener('click', () => switchView('leaderboard'));
  if (continueResumeBtn) {
    continueResumeBtn.addEventListener('click', () => {
      const targetId = gamification.profile.lastStudiedSubjectId || 'molecular-biology';
      switchView('subjectDetail', targetId);
    });
  }

  // Dashboard Research Search Form now routes directly to Research Finder!
  const researchSearchForm = document.getElementById('researchSearchForm');
  const researchInput = document.getElementById('researchInput');
  if (researchSearchForm) {
    researchSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = researchInput ? researchInput.value.trim() : '';
      if (!query) {
        showToast('Please enter a research topic to search scientific literature.', '⚠️');
        return;
      }
      switchView('researchFinder', query);
    });
  }

  // Suggested topic pills on dashboard
  document.querySelectorAll('.topic-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const q = pill.getAttribute('data-query') || pill.textContent.trim();
      switchView('researchFinder', q);
    });
  });

  // ----------------------------------------------------------------------------
  // 9. UNIVERSAL RESEARCH FINDER (Feature 2)
  // ----------------------------------------------------------------------------
  const universalSearchForm = document.getElementById('universalSearchForm');
  const universalSearchInput = document.getElementById('universalSearchInput');
  const rfResultsList = document.getElementById('rfResultsList');
  const rfResultsStatus = document.getElementById('rfResultsStatus');
  const rfFilterYear = document.getElementById('rfFilterYear');
  const rfFilterType = document.getElementById('rfFilterType');
  const rfFilterOpenAccess = document.getElementById('rfFilterOpenAccess');

  async function triggerResearchSearch(query) {
    if (!query || !query.trim()) return;
    const q = query.trim();

    if (rfResultsStatus) {
      rfResultsStatus.innerHTML = `<span>⏳ Searching Europe PMC and scientific literature for <strong>"${q}"</strong>...</span>`;
    }
    if (rfResultsList) {
      rfResultsList.innerHTML = `
        <div style="padding:2.5rem; text-align:center; color:var(--text-muted); background:var(--bg-surface); border:1px dashed var(--border-color); border-radius:var(--radius-xl);">
          <div style="font-size:2rem; margin-bottom:0.5rem; animation: pulse-dot 1.5s infinite;">🔬</div>
          <p>Querying verified peer-reviewed publications from public databases...</p>
        </div>
      `;
    }

    // Update Direct Links
    const links = researchService.buildExternalLinks(q);
    const linkPubMed = document.getElementById('rfLinkPubMed');
    const linkEuropePMC = document.getElementById('rfLinkEuropePMC');
    const linkScholar = document.getElementById('rfLinkScholar');
    const linkCrossref = document.getElementById('rfLinkCrossref');

    if (linkPubMed) linkPubMed.href = links.pubmed;
    if (linkEuropePMC) linkEuropePMC.href = links.europepmc;
    if (linkScholar) linkScholar.href = links.scholar;
    if (linkCrossref) linkCrossref.href = links.crossref;

    // Filters
    const filters = {
      year: rfFilterYear ? rfFilterYear.value : 'all',
      type: rfFilterType ? rfFilterType.value : 'all',
      openAccess: rfFilterOpenAccess ? rfFilterOpenAccess.checked : true
    };

    const res = await researchService.search(q, filters);

    if (rfResultsStatus) {
      if (res.totalFound > 0) {
        rfResultsStatus.innerHTML = `<span>✅ Found <strong>${res.totalFound.toLocaleString()}</strong> indexed publications via Europe PMC (showing top ${res.papers.length}):</span>`;
      } else {
        rfResultsStatus.innerHTML = `<span>Displaying verified academic query portals for <strong>"${q}"</strong>:</span>`;
      }
    }

    if (!rfResultsList) return;

    if (res.papers && res.papers.length > 0) {
      rfResultsList.innerHTML = res.papers
        .map(
          (paper) => `
          <article class="rf-paper-card">
            <div class="rf-paper-top">
              <h3 class="rf-paper-title">${paper.title}</h3>
              <div class="rf-badge-row">
                ${paper.isOpenAccess ? '<span class="rf-badge-oa">Open Access</span>' : ''}
                ${paper.isPreprint ? '<span class="rf-badge-preprint">Preprint</span>' : ''}
              </div>
            </div>
            <div class="rf-paper-meta">
              <strong>Authors:</strong> ${paper.authors} &bull; 
              <strong>Journal:</strong> <em>${paper.journal}</em> (${paper.year})
            </div>
            <div class="rf-paper-abstract">
              <strong>Abstract:</strong> ${paper.abstract}
            </div>
            <div class="rf-paper-actions">
              ${
                paper.doiUrl
                  ? `<a href="${paper.doiUrl}" target="_blank" rel="noopener noreferrer" class="rf-paper-link"><span>🔗 DOI: ${paper.doi}</span> <span>&nearr;</span></a>`
                  : ''
              }
              ${
                paper.pmcUrl
                  ? `<a href="${paper.pmcUrl}" target="_blank" rel="noopener noreferrer" class="rf-paper-link"><span>📄 Full Text (Europe PMC)</span> <span>&nearr;</span></a>`
                  : ''
              }
              ${
                paper.pubmedUrl
                  ? `<a href="${paper.pubmedUrl}" target="_blank" rel="noopener noreferrer" class="rf-paper-link"><span>📚 PubMed Entry</span> <span>&nearr;</span></a>`
                  : ''
              }
              <a href="https://scholar.google.com/scholar?q=${encodeURIComponent(paper.title)}" target="_blank" rel="noopener noreferrer" class="rf-paper-link">
                <span>🎓 Google Scholar Citations</span> <span>&nearr;</span>
              </a>
            </div>
          </article>
        `
        )
        .join('');

      gamification.recordActivity('research', `Researched: ${q}`, 'Reviewed Europe PMC verified papers', 15);
    } else {
      rfResultsList.innerHTML = `
        <div style="background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-xl); padding:2rem; text-align:center;">
          <h4 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin-bottom:0.4rem;">Direct Literature Search Ready</h4>
          <p style="font-size:0.88rem; color:var(--text-secondary); max-width:620px; margin:0 auto 1.5rem auto;">
            Launch your query directly in PubMed, Europe PMC, or Google Scholar using the verified buttons above to inspect full text articles and citations.
          </p>
          <a href="${links.pubmed}" target="_blank" rel="noopener noreferrer" class="rf-search-btn" style="text-decoration:none; display:inline-flex;">
            <span>Open in PubMed Central</span>
            <span>&nearr;</span>
          </a>
        </div>
      `;
    }
  }

  if (universalSearchForm) {
    universalSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = universalSearchInput ? universalSearchInput.value : '';
      triggerResearchSearch(q);
    });
  }

  document.querySelectorAll('.rf-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = btn.getAttribute('data-q');
      if (universalSearchInput) universalSearchInput.value = q;
      triggerResearchSearch(q);
    });
  });

  // ----------------------------------------------------------------------------
  // 10. LAB EQUIPMENT LIBRARY (Feature 3)
  // ----------------------------------------------------------------------------
  let activeEquipmentCategory = 'All';
  let activeEquipmentSearch = '';

  function renderEquipmentCategoryTabs() {
    const container = document.getElementById('equipmentCategoryTabsContainer');
    if (!container) return;
    container.innerHTML = '';

    equipmentCategories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.className = `category-tab-btn ${cat === activeEquipmentCategory ? 'active' : ''}`;
      btn.textContent = cat;
      btn.setAttribute('type', 'button');
      btn.addEventListener('click', () => {
        activeEquipmentCategory = cat;
        container.querySelectorAll('.category-tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderEquipmentGrid();
      });
      container.appendChild(btn);
    });
  }

  function renderEquipmentGrid() {
    const container = document.getElementById('equipmentGridContainer');
    if (!container) return;
    container.innerHTML = '';

    const filtered = equipmentData.filter((item) => {
      const matchCat = activeEquipmentCategory === 'All' || item.category === activeEquipmentCategory;
      const matchSearch =
        activeEquipmentSearch === '' ||
        item.name.toLowerCase().includes(activeEquipmentSearch.toLowerCase()) ||
        item.shortDesc.toLowerCase().includes(activeEquipmentSearch.toLowerCase());
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column:1/-1; padding:2.5rem; text-align:center; color:var(--text-muted); background:var(--bg-surface); border:1px dashed var(--border-color); border-radius:var(--radius-lg);">
          <p style="font-size:1.1rem; font-weight:700;">No equipment found</p>
          <p style="font-size:0.85rem;">Try selecting a different category or clearing search terms.</p>
        </div>
      `;
      return;
    }

    filtered.forEach((eq) => {
      const card = document.createElement('article');
      card.className = 'equipment-card';
      card.innerHTML = `
        <div class="equipment-card-header">
          <div class="equipment-card-icon">${eq.icon || '🔬'}</div>
          <span class="catalog-cat-badge">${eq.category}</span>
        </div>
        <h3 class="equipment-card-title">${eq.name}</h3>
        <p class="equipment-card-desc">${eq.shortDesc}</p>
        <div class="catalog-card-footer">
          <span class="catalog-topic-count"><span>⚙️</span> Operational SOPs</span>
          <button type="button" class="catalog-explore-btn">Inspect &rarr;</button>
        </div>
      `;
      card.addEventListener('click', () => switchView('equipmentDetail', eq.id));
      container.appendChild(card);
    });
  }

  const equipmentSearchInput = document.getElementById('equipmentSearchInput');
  if (equipmentSearchInput) {
    equipmentSearchInput.addEventListener('input', (e) => {
      activeEquipmentSearch = e.target.value.trim();
      renderEquipmentGrid();
    });
  }

  function renderEquipmentDetail(eqId) {
    const eq = equipmentData.find((e) => e.id === eqId);
    if (!eq) return;
    activeEquipment = eq;

    if (breadcrumbCurrent) breadcrumbCurrent.textContent = `Equipment / ${eq.name}`;

    const catBadge = document.getElementById('eqDetailCatBadge');
    if (catBadge) catBadge.textContent = eq.category;

    const header = document.getElementById('equipmentDetailHeader');
    if (header) {
      header.innerHTML = `
        <div class="detail-header-icon">${eq.icon || '🔬'}</div>
        <div class="detail-header-text">
          <div class="detail-badges-row">
            <span class="detail-cat-badge">${eq.category}</span>
            <span class="detail-count-badge">Laboratory Instrumentation</span>
          </div>
          <h1 class="detail-title">${eq.name}</h1>
          <p class="detail-desc">${eq.shortDesc}</p>
        </div>
      `;
    }

    // Generate Educational SVG Schematic Diagram
    const svgBox = document.getElementById('equipmentSchematicSvgContainer');
    if (svgBox) {
      svgBox.innerHTML = eq.svg || `
        <svg viewBox="0 0 500 240" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto;">
          <rect x="20" y="20" width="460" height="200" rx="16" fill="var(--bg-surface)" stroke="var(--color-primary-border)" stroke-width="2"/>
          <text x="250" y="125" fill="var(--text-main)" font-size="14" font-weight="700" text-anchor="middle">${eq.name}</text>
        </svg>
      `;
    }

    const princEl = document.getElementById('eqDetailPrinciple');
    if (princEl) princEl.textContent = eq.principle;

    const compEl = document.getElementById('eqDetailComponentsList');
    if (compEl) {
      compEl.innerHTML = (eq.mainComponents || [])
        .map((c) => {
          if (typeof c === 'string') {
            return `
              <div style="background:var(--bg-app); border-left:3px solid var(--color-primary); padding:0.85rem 1rem; border-radius:var(--radius-sm);">
                <p style="color:var(--text-main); font-size:0.9rem; font-weight:600;">${c}</p>
              </div>
            `;
          }
          return `
            <div style="background:var(--bg-app); border-left:3px solid var(--color-primary); padding:0.85rem 1rem; border-radius:var(--radius-sm);">
              <strong style="color:var(--text-main); font-size:0.92rem;">${c.name}:</strong>
              <p style="color:var(--text-secondary); font-size:0.85rem; margin-top:0.2rem;">${c.role}</p>
            </div>
          `;
        })
        .join('');
    }

    const mechEl = document.getElementById('eqDetailMechanism');
    if (mechEl) mechEl.textContent = eq.workingMechanism;

    const appEl = document.getElementById('eqDetailApplicationsList');
    if (appEl) appEl.innerHTML = eq.applications.map((a) => `<li>${a}</li>`).join('');

    const precEl = document.getElementById('eqDetailPrecautionsList');
    if (precEl) precEl.innerHTML = eq.precautions.map((p) => `<li>${p}</li>`).join('');

    const maintEl = document.getElementById('eqDetailMaintenanceList');
    if (maintEl) maintEl.innerHTML = eq.maintenanceBasics.map((m) => `<li>${m}</li>`).join('');

    const techEl = document.getElementById('eqDetailTechniquesPills');
    if (techEl)
      techEl.innerHTML = eq.relatedTechniques
        .map((t) => `<span class="tech-tag-pill" style="font-size:0.82rem; padding:0.35rem 0.75rem;">🧪 ${t}</span>`)
        .join('');

    // Cross-Link to Process Diagram
    const relDiagCard = document.getElementById('eqDetailRelatedDiagramCard');
    const relDiagBody = document.getElementById('eqDetailRelatedDiagramBody');
    if (relDiagCard && relDiagBody) {
      if (eq.relatedDiagramId && window.BIOBUDDY_DIAGRAMS) {
        const relDiag = window.BIOBUDDY_DIAGRAMS.find((d) => d.id === eq.relatedDiagramId);
        if (relDiag) {
          relDiagCard.style.display = 'block';
          relDiagBody.innerHTML = `
            <div style="background:var(--bg-app); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1rem; display:flex; gap:1rem; align-items:center;">
              <div style="font-size:2.2rem;">🧬</div>
              <div style="flex:1;">
                <h4 style="font-size:1rem; font-weight:800; color:var(--text-main); margin-bottom:0.25rem;">${relDiag.title}</h4>
                <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:0.6rem; line-height:1.5;">${relDiag.description}</p>
                <button type="button" class="catalog-explore-btn" id="openEqRelatedDiagBtn" style="padding:0.45rem 1rem; font-size:0.82rem;">Inspect Process in Diagram Studio &rarr;</button>
              </div>
            </div>
          `;
          const btn = document.getElementById('openEqRelatedDiagBtn');
          if (btn) btn.addEventListener('click', () => switchView('diagramDetail', relDiag.id));
        } else {
          relDiagCard.style.display = 'none';
        }
      } else {
        relDiagCard.style.display = 'none';
      }
    }
  }

  const equipmentBackBtn = document.getElementById('equipmentBackBtn');
  if (equipmentBackBtn) equipmentBackBtn.addEventListener('click', () => switchView('equipment'));

  // ----------------------------------------------------------------------------
  // 10B. SCIENTIFIC DIAGRAMS LIBRARY & STUDIO
  // ----------------------------------------------------------------------------
  function renderDiagramCategoryTabs() {
    const container = document.getElementById('diagramCategoryTabsContainer');
    if (!container) return;
    container.innerHTML = '';

    diagramCategories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.className = `category-tab-btn ${cat.id === activeDiagramCategory ? 'active' : ''}`;
      btn.innerHTML = `${cat.icon || '🧬'} ${cat.name}`;
      btn.setAttribute('type', 'button');
      btn.addEventListener('click', () => {
        activeDiagramCategory = cat.id;
        container.querySelectorAll('.category-tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderDiagramsGrid();
      });
      container.appendChild(btn);
    });
  }

  function renderDiagramsGrid() {
    const container = document.getElementById('diagramsGridContainer');
    if (!container) return;
    container.innerHTML = '';

    const filtered = diagramData.filter((d) => {
      const matchCat =
        activeDiagramCategory === 'all' ||
        d.category === activeDiagramCategory ||
        d.category.toLowerCase().includes(activeDiagramCategory.toLowerCase());
      const query = activeDiagramSearch.toLowerCase();
      const matchSearch =
        activeDiagramSearch === '' ||
        d.title.toLowerCase().includes(query) ||
        d.description.toLowerCase().includes(query) ||
        (d.keyLabels || []).some((l) => l.toLowerCase().includes(query));
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column:1/-1; padding:2.5rem; text-align:center; color:var(--text-muted); background:var(--bg-surface); border:1px dashed var(--border-color); border-radius:var(--radius-lg);">
          <p style="font-size:1.1rem; font-weight:700;">No scientific diagrams found</p>
          <p style="font-size:0.85rem;">Try choosing a different discipline or adjusting search terms.</p>
        </div>
      `;
      return;
    }

    filtered.forEach((d) => {
      const card = document.createElement('article');
      card.className = 'diagram-card';
      card.innerHTML = `
        <div class="diagram-card-preview">
          ${d.svg}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.4rem;">
          <span class="catalog-cat-badge">${d.category}</span>
          <span style="font-size:0.8rem; font-weight:700; color:var(--color-primary);">${d.keyLabels ? d.keyLabels.length : 0} Annotations</span>
        </div>
        <h3 class="catalog-card-title" style="margin-bottom:0.4rem;">${d.title}</h3>
        <p class="catalog-card-desc" style="flex:1; margin-bottom:1rem;">${d.description}</p>
        <div class="catalog-card-footer">
          <span class="catalog-topic-count"><span>🔍</span> Interactive SVG</span>
          <button type="button" class="catalog-explore-btn">Inspect in Studio &rarr;</button>
        </div>
      `;
      card.addEventListener('click', () => switchView('diagramDetail', d.id));
      container.appendChild(card);
    });
  }

  const diagramSearchInput = document.getElementById('diagramSearchInput');
  if (diagramSearchInput) {
    diagramSearchInput.addEventListener('input', (e) => {
      activeDiagramSearch = e.target.value.trim();
      renderDiagramsGrid();
    });
  }

  function renderDiagramDetail(diagramId) {
    const d = diagramData.find((item) => item.id === diagramId);
    if (!d) return;
    activeDiagram = d;
    diagramZoomLevel = 1.0;

    if (breadcrumbCurrent) breadcrumbCurrent.textContent = `Diagrams / ${d.title}`;

    const catBadge = document.getElementById('diagramDetailCatBadge');
    if (catBadge) catBadge.textContent = d.category;

    const header = document.getElementById('diagramDetailHeader');
    if (header) {
      header.innerHTML = `
        <div class="detail-header-icon">${d.categoryIcon || '🧬'}</div>
        <div class="detail-header-text">
          <div class="detail-badges-row">
            <span class="detail-cat-badge">${d.category}</span>
            <span class="detail-count-badge">${d.keyLabels ? d.keyLabels.length : 0} Anatomical Labels</span>
            <span class="detail-count-badge" style="background:#f0fdf4; color:#166534; border-color:#86efac;">Verified Vector Graphics</span>
          </div>
          <h1 class="detail-title">${d.title}</h1>
          <p class="detail-desc">${d.description}</p>
        </div>
      `;
    }

    // Render SVG into Studio Stage
    const stage = document.getElementById('diagramSvgStage');
    if (stage) {
      stage.innerHTML = d.svg;
      stage.style.transform = `scale(1.0)`;
    }
    const zoomDisp = document.getElementById('diagramZoomDisplay');
    if (zoomDisp) zoomDisp.textContent = '100%';

    // Key Labels List
    const labelsEl = document.getElementById('diagramKeyLabelsContainer');
    if (labelsEl) {
      labelsEl.innerHTML = (d.keyLabels || [])
        .map(
          (label, idx) => `
        <div class="diagram-key-label-item">
          <span style="display:inline-flex; align-items:center; justify-content:center; width:22px; height:22px; border-radius:50%; background:var(--color-primary); color:#ffffff; font-size:0.75rem; font-weight:800;">${idx + 1}</span>
          <span>${label}</span>
        </div>
      `
        )
        .join('');
    }

    // Educational Notes
    const notesEl = document.getElementById('diagramEducationalNotesContainer');
    if (notesEl) {
      notesEl.innerHTML = (d.educationalNotes || [])
        .map(
          (note) => `
        <div class="educational-note-card">
          <p>${note}</p>
        </div>
      `
        )
        .join('');
    }

    // Cross-Disciplinary Connections
    const crossEl = document.getElementById('diagramCrossLinksContainer');
    if (crossEl) {
      let crossHtml = '';
      if (d.relatedSubjectId) {
        crossHtml += `
          <button type="button" class="catalog-explore-btn" id="diagramToSubjectBtn" style="padding:0.4rem 0.85rem; font-size:0.8rem;">
            📚 Study Subject: ${d.relatedSubjectId.replace('-', ' ').toUpperCase()} &rarr;
          </button>
        `;
      }
      if (d.relatedEquipmentId) {
        crossHtml += `
          <button type="button" class="catalog-explore-btn" id="diagramToEquipmentBtn" style="padding:0.4rem 0.85rem; font-size:0.8rem; background:var(--color-emerald); border-color:var(--color-emerald);">
            🔬 Related Equipment: ${d.relatedEquipmentId.replace('-', ' ').toUpperCase()} &rarr;
          </button>
        `;
      }
      crossEl.innerHTML = crossHtml || `<span style="font-size:0.85rem; color:var(--text-muted);">Self-contained foundational architecture.</span>`;

      const subBtn = document.getElementById('diagramToSubjectBtn');
      if (subBtn && d.relatedSubjectId) {
        subBtn.addEventListener('click', () => switchView('subjectDetail', d.relatedSubjectId));
      }
      const eqBtn = document.getElementById('diagramToEquipmentBtn');
      if (eqBtn && d.relatedEquipmentId) {
        eqBtn.addEventListener('click', () => switchView('equipmentDetail', d.relatedEquipmentId));
      }
    }
  }

  // Diagram Studio Zoom & Download Handlers
  function updateDiagramZoom() {
    const stage = document.getElementById('diagramSvgStage');
    const zoomDisp = document.getElementById('diagramZoomDisplay');
    if (stage) stage.style.transform = `scale(${diagramZoomLevel})`;
    if (zoomDisp) zoomDisp.textContent = `${Math.round(diagramZoomLevel * 100)}%`;
  }

  const diagramZoomInBtn = document.getElementById('diagramZoomInBtn');
  if (diagramZoomInBtn) {
    diagramZoomInBtn.addEventListener('click', () => {
      diagramZoomLevel = Math.min(diagramZoomLevel + 0.25, 2.5);
      updateDiagramZoom();
    });
  }

  const diagramZoomOutBtn = document.getElementById('diagramZoomOutBtn');
  if (diagramZoomOutBtn) {
    diagramZoomOutBtn.addEventListener('click', () => {
      diagramZoomLevel = Math.max(diagramZoomLevel - 0.25, 0.5);
      updateDiagramZoom();
    });
  }

  const diagramZoomResetBtn = document.getElementById('diagramZoomResetBtn');
  if (diagramZoomResetBtn) {
    diagramZoomResetBtn.addEventListener('click', () => {
      diagramZoomLevel = 1.0;
      updateDiagramZoom();
    });
  }

  const diagramDownloadSvgBtn = document.getElementById('diagramDownloadSvgBtn');
  if (diagramDownloadSvgBtn) {
    diagramDownloadSvgBtn.addEventListener('click', () => {
      if (!activeDiagram || !activeDiagram.svg) return;
      const blob = new Blob([activeDiagram.svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${activeDiagram.id}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast(`Exported ${activeDiagram.title} as vector SVG!`, '⬇');
    });
  }

  const diagramDetailBackBtn = document.getElementById('diagramDetailBackBtn');
  if (diagramDetailBackBtn) {
    diagramDetailBackBtn.addEventListener('click', () => switchView('diagrams'));
  }

  // ----------------------------------------------------------------------------
  // 11. SCIENTIFIC GAMES & PUZZLE ENGINES (Feature 4)
  // ----------------------------------------------------------------------------
  document.querySelectorAll('.game-play-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-game');
      launchGame(mode);
    });
  });

  const gameArenaExitBtn = document.getElementById('gameArenaExitBtn');
  if (gameArenaExitBtn) {
    gameArenaExitBtn.addEventListener('click', () => {
      const arena = document.getElementById('gameArenaContainer');
      const hub = document.getElementById('gamesHubGrid');
      if (arena) arena.style.display = 'none';
      if (hub) hub.style.display = 'grid';
    });
  }

  function launchGame(gameMode) {
    const hub = document.getElementById('gamesHubGrid');
    const arena = document.getElementById('gameArenaContainer');
    const title = document.getElementById('gameArenaTitle');
    const subtitle = document.getElementById('gameArenaSubtitle');
    const body = document.getElementById('gameArenaBody');
    const timer = document.getElementById('gameArenaTimer');

    if (hub) hub.style.display = 'none';
    if (arena) arena.style.display = 'block';
    if (timer) timer.style.display = 'none';

    switch (gameMode) {
      case 'mcq-challenge':
        if (title) title.textContent = 'Scientific MCQ Challenge 📝';
        if (subtitle) subtitle.textContent = 'Demonstrate multi-domain mastery. Earn +10 XP per verified answer.';
        runMcqChallengeGame(body);
        break;

      case 'daily-challenge':
        if (title) title.textContent = 'Daily Scientific Challenge 🧠';
        if (subtitle) subtitle.textContent = "Solve today's featured riddle to extend your study streak.";
        runDailyChallengeGame(body);
        break;

      case 'terminology-matching':
        if (title) title.textContent = 'Scientific Terminology Matching 🧩';
        if (subtitle) subtitle.textContent = 'Click a term on the left, then click its corresponding definition on the right.';
        runTerminologyMatchingGame(body);
        break;

      case 'pathway-ordering':
        if (title) title.textContent = 'Biological Pathway Ordering ⚡';
        if (subtitle) subtitle.textContent = 'Use the arrows to arrange steps in strict biological chronological sequence.';
        runPathwayOrderingGame(body);
        break;

      case 'equipment-id':
        if (title) title.textContent = 'Laboratory Equipment Clue Solver 🔬';
        if (subtitle) subtitle.textContent = 'Analyze the specifications and operating principles to identify the instrument.';
        runEquipmentIdGame(body);
        break;

      case 'diagram-id':
        if (title) title.textContent = 'Diagram Anatomist 🧬';
        if (subtitle) subtitle.textContent = 'Inspect biological diagrams and determine critical regulatory elements.';
        runDiagramIdGame(body);
        break;

      case 'genetics-solver':
        if (title) title.textContent = 'Genetics Problem Solver 📊';
        if (subtitle) subtitle.textContent = 'Calculate phenotypic ratios, recombination distances, and pedigree inheritance.';
        runGeneticsSolverGame(body);
        break;

      case 'speed-tournament':
        if (title) title.textContent = 'Weekly Speed Tournament ⏱️';
        if (subtitle) subtitle.textContent = '60-second high-speed blitz round! Climb the weekly tournament leaderboard.';
        if (timer) timer.style.display = 'inline-block';
        runSpeedTournamentGame(body, timer);
        break;

      default:
        runMcqChallengeGame(body);
    }
  }

  // --- Game Engine 1: MCQ Challenge ---
  function runMcqChallengeGame(container) {
    const questions = gamesData.mcqChallenge || [];
    let currentIdx = 0;
    let score = 0;

    function renderQuestion() {
      if (currentIdx >= questions.length) {
        showQuizResultModal(score, questions.length, score * 10);
        return;
      }
      const q = questions[currentIdx];
      container.innerHTML = `
        <div style="margin-bottom:1rem; display:flex; justify-content:space-between; align-items:center;">
          <span class="catalog-cat-badge">${q.domain} &bull; ${q.difficulty}</span>
          <span style="font-size:0.85rem; font-weight:700; color:var(--text-muted);">Question ${currentIdx + 1} of ${questions.length}</span>
        </div>
        <h3 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin-bottom:1.25rem; line-height:1.5;">${q.question}</h3>
        <div class="daily-options-grid" id="mcqGameOpts">
          ${q.options
            .map(
              (opt, i) => `
            <button type="button" class="daily-opt-btn" data-i="${i}">
              <strong>${String.fromCharCode(65 + i)}.</strong> ${opt}
            </button>
          `
            )
            .join('')}
        </div>
        <div id="mcqGameExp" class="daily-explanation-alert"></div>
        <div style="margin-top:1.25rem; display:flex; justify-content:flex-end;">
          <button type="button" id="mcqNextBtn" class="continue-resume-btn" style="display:none;">Next Question &rarr;</button>
        </div>
      `;

      const opts = container.querySelectorAll('.daily-opt-btn');
      const exp = container.getElementById('mcqGameExp');
      const nextBtn = container.getElementById('mcqNextBtn');

      opts.forEach((btn) => {
        btn.addEventListener('click', () => {
          opts.forEach((b) => (b.disabled = true));
          const chosen = parseInt(btn.getAttribute('data-i'), 10);
          if (chosen === q.correct) {
            btn.classList.add('correct');
            score++;
          } else {
            btn.classList.add('wrong');
            opts[q.correct].classList.add('correct');
          }
          if (exp) {
            exp.innerHTML = `<strong>Explanation:</strong> ${q.explanation}`;
            exp.classList.add('show');
          }
          if (nextBtn) nextBtn.style.display = 'inline-block';
        });
      });

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          currentIdx++;
          renderQuestion();
        });
      }
    }

    renderQuestion();
  }

  // --- Game Engine 2: Daily Challenge ---
  function runDailyChallengeGame(container) {
    const daily = gamification.getDailyChallenge();
    container.innerHTML = `
      <div style="margin-bottom:1rem;">
        <span class="catalog-cat-badge">${daily.topic}</span>
      </div>
      <h3 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin-bottom:1.25rem;">${daily.question}</h3>
      <div class="daily-options-grid" id="arenaDailyOpts">
        ${daily.options
          .map(
            (opt, i) => `
          <button type="button" class="daily-opt-btn" data-i="${i}">
            <strong>${String.fromCharCode(65 + i)}.</strong> ${opt}
          </button>
        `
          )
          .join('')}
      </div>
      <div id="arenaDailyExp" class="daily-explanation-alert"></div>
    `;

    const opts = container.querySelectorAll('.daily-opt-btn');
    const exp = container.getElementById('arenaDailyExp');

    opts.forEach((btn) => {
      btn.addEventListener('click', () => {
        opts.forEach((b) => (b.disabled = true));
        const chosen = parseInt(btn.getAttribute('data-i'), 10);
        if (chosen === daily.correct) {
          btn.classList.add('correct');
          gamification.addPoints(daily.points, 'Completed Daily Scientific Challenge');
          showToast(`Correct! +${daily.points} XP added to your profile!`, '🎉');
        } else {
          btn.classList.add('wrong');
          opts[daily.correct].classList.add('correct');
        }
        if (exp) {
          exp.innerHTML = `<strong>Explanation:</strong> ${daily.explanation}`;
          exp.classList.add('show');
        }
      });
    });
  }

  // --- Game Engine 3: Terminology Matching ---
  function runTerminologyMatchingGame(container) {
    const set = gamesData.terminologyMatching?.[0] || { pairs: [] };
    const pairs = set.pairs;
    let selectedTerm = null;
    let selectedDef = null;
    let matchedCount = 0;

    // Shuffle definitions
    const shuffledDefs = [...pairs].sort(() => Math.random() - 0.5);

    container.innerHTML = `
      <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:1.5rem;">
        Select a scientific term on the left, then select its matching definition on the right:
      </p>
      <div class="matching-board-grid">
        <div>
          <div class="matching-col-title">Scientific Terms</div>
          ${pairs
            .map(
              (p, i) => `
            <div class="matching-item-tile" data-type="term" data-term="${p.term}">
              ${p.term}
            </div>
          `
            )
            .join('')}
        </div>
        <div>
          <div class="matching-col-title">Definitions</div>
          ${shuffledDefs
            .map(
              (p, i) => `
            <div class="matching-item-tile" data-type="def" data-term="${p.term}">
              ${p.definition}
            </div>
          `
            )
            .join('')}
        </div>
      </div>
      <div id="matchingStatusMsg" style="font-weight:700; color:var(--color-primary); font-size:0.95rem;"></div>
    `;

    const termTiles = container.querySelectorAll('[data-type="term"]');
    const defTiles = container.querySelectorAll('[data-type="def"]');
    const statusMsg = container.getElementById('matchingStatusMsg');

    function checkPair() {
      if (selectedTerm && selectedDef) {
        if (selectedTerm.getAttribute('data-term') === selectedDef.getAttribute('data-term')) {
          selectedTerm.classList.remove('selected');
          selectedDef.classList.remove('selected');
          selectedTerm.classList.add('matched');
          selectedDef.classList.add('matched');
          selectedTerm = null;
          selectedDef = null;
          matchedCount++;
          showToast('Correct match!', '✅', 1500);

          if (matchedCount === pairs.length) {
            gamification.addPoints(50, 'Completed Terminology Matching Challenge');
            if (statusMsg)
              statusMsg.textContent = '🎉 Brilliant! All terms matched correctly! +50 XP Awarded.';
            setTimeout(() => {
              showQuizResultModal(pairs.length, pairs.length, 50);
            }, 1000);
          }
        } else {
          showToast('Incorrect match. Try again!', '❌', 1800);
          selectedTerm.classList.remove('selected');
          selectedDef.classList.remove('selected');
          selectedTerm = null;
          selectedDef = null;
        }
      }
    }

    termTiles.forEach((tile) => {
      tile.addEventListener('click', () => {
        if (tile.classList.contains('matched')) return;
        termTiles.forEach((t) => t.classList.remove('selected'));
        tile.classList.add('selected');
        selectedTerm = tile;
        checkPair();
      });
    });

    defTiles.forEach((tile) => {
      tile.addEventListener('click', () => {
        if (tile.classList.contains('matched')) return;
        defTiles.forEach((t) => t.classList.remove('selected'));
        tile.classList.add('selected');
        selectedDef = tile;
        checkPair();
      });
    });
  }

  // --- Game Engine 4: Biological Pathway Ordering ---
  function runPathwayOrderingGame(container) {
    const puzzle = gamesData.pathwayOrdering?.[0] || { steps: [] };
    let currentSteps = [...puzzle.steps].sort(() => Math.random() - 0.5);

    function renderList() {
      container.innerHTML = `
        <h3 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin-bottom:0.5rem;">${puzzle.title}</h3>
        <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:1.5rem;">${puzzle.description}</p>
        <div id="pathwayList" style="margin-bottom:1.5rem;">
          ${currentSteps
            .map(
              (step, idx) => `
            <div class="pathway-step-card" data-idx="${idx}">
              <span><strong>Step ${idx + 1}:</strong> ${step.text}</span>
              <div class="pathway-step-actions">
                <button type="button" class="pathway-shift-btn shift-up" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''}>&uarr;</button>
                <button type="button" class="pathway-shift-btn shift-down" data-idx="${idx}" ${idx === currentSteps.length - 1 ? 'disabled' : ''}>&darr;</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <button type="button" id="checkPathwayBtn" class="continue-resume-btn">Verify Sequence &rarr;</button>
          <span id="pathwayResultMsg" style="font-weight:700; font-size:0.9rem;"></span>
        </div>
      `;

      container.querySelectorAll('.shift-up').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-idx'), 10);
          if (idx > 0) {
            const temp = currentSteps[idx];
            currentSteps[idx] = currentSteps[idx - 1];
            currentSteps[idx - 1] = temp;
            renderList();
          }
        });
      });

      container.querySelectorAll('.shift-down').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-idx'), 10);
          if (idx < currentSteps.length - 1) {
            const temp = currentSteps[idx];
            currentSteps[idx] = currentSteps[idx + 1];
            currentSteps[idx + 1] = temp;
            renderList();
          }
        });
      });

      const checkBtn = container.getElementById('checkPathwayBtn');
      const msg = container.getElementById('pathwayResultMsg');

      if (checkBtn) {
        checkBtn.addEventListener('click', () => {
          let correct = true;
          currentSteps.forEach((s, i) => {
            if (s.correctOrder !== i + 1) correct = false;
          });

          if (correct) {
            if (msg) {
              msg.style.color = '#059669';
              msg.textContent = '🎉 Perfect chronological sequence! +40 XP Awarded.';
            }
            gamification.addPoints(40, 'Solved Pathway Ordering Challenge');
            setTimeout(() => {
              showQuizResultModal(puzzle.steps.length, puzzle.steps.length, 40);
            }, 1000);
          } else {
            if (msg) {
              msg.style.color = '#dc2626';
              msg.textContent = 'Not quite right yet. Re-evaluate the molecular sequence.';
            }
          }
        });
      }
    }

    renderList();
  }

  // --- Game Engine 5: Equipment Clue Solver ---
  function runEquipmentIdGame(container) {
    const item = gamesData.equipmentIdentification?.[0];
    if (!item) return;

    container.innerHTML = `
      <h3 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin-bottom:1rem;">${item.title}</h3>
      <div style="background:var(--bg-app); border-left:3px solid var(--color-primary); padding:1rem 1.25rem; border-radius:var(--radius-sm); margin-bottom:1.5rem;">
        <ul style="padding-left:1.2rem; font-size:0.92rem; color:var(--text-secondary); line-height:1.7;">
          ${item.clues.map((c) => `<li>${c}</li>`).join('')}
        </ul>
      </div>
      <p style="font-size:0.95rem; font-weight:700; color:var(--text-main); margin-bottom:0.75rem;">Which laboratory instrument is described?</p>
      <div class="daily-options-grid" id="eqIdOpts">
        ${item.options
          .map(
            (opt, i) => `
          <button type="button" class="daily-opt-btn" data-i="${i}">
            <strong>${String.fromCharCode(65 + i)}.</strong> ${opt}
          </button>
        `
          )
          .join('')}
      </div>
      <div id="eqIdExp" class="daily-explanation-alert"></div>
    `;

    const opts = container.querySelectorAll('.daily-opt-btn');
    const exp = container.getElementById('eqIdExp');

    opts.forEach((btn) => {
      btn.addEventListener('click', () => {
        opts.forEach((b) => (b.disabled = true));
        const chosen = parseInt(btn.getAttribute('data-i'), 10);
        if (chosen === item.correct) {
          btn.classList.add('correct');
          gamification.addPoints(30, 'Solved Equipment Clue Riddle');
          showToast('Spot on! +30 XP added.', '🎉');
        } else {
          btn.classList.add('wrong');
          opts[item.correct].classList.add('correct');
        }
        if (exp) {
          exp.innerHTML = `<strong>Explanation:</strong> ${item.explanation}`;
          exp.classList.add('show');
        }
      });
    });
  }

  // --- Game Engine 6: Diagram Anatomist ---
  function runDiagramIdGame(container) {
    const item = gamesData.diagramIdentification?.[0];
    if (!item) return;

    container.innerHTML = `
      <h3 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin-bottom:0.5rem;">${item.title}</h3>
      <p style="font-size:0.95rem; font-weight:600; color:var(--text-secondary); margin-bottom:1.25rem;">${item.prompt}</p>
      <div class="daily-options-grid" id="diagIdOpts">
        ${item.options
          .map(
            (opt, i) => `
          <button type="button" class="daily-opt-btn" data-i="${i}">
            <strong>${String.fromCharCode(65 + i)}.</strong> ${opt}
          </button>
        `
          )
          .join('')}
      </div>
      <div id="diagIdExp" class="daily-explanation-alert"></div>
    `;

    const opts = container.querySelectorAll('.daily-opt-btn');
    const exp = container.getElementById('diagIdExp');

    opts.forEach((btn) => {
      btn.addEventListener('click', () => {
        opts.forEach((b) => (b.disabled = true));
        const chosen = parseInt(btn.getAttribute('data-i'), 10);
        if (chosen === item.correct) {
          btn.classList.add('correct');
          gamification.addPoints(30, 'Identified Biological Diagram');
          showToast('Correct identification! +30 XP.', '🎉');
        } else {
          btn.classList.add('wrong');
          opts[item.correct].classList.add('correct');
        }
        if (exp) {
          exp.innerHTML = `<strong>Explanation:</strong> ${item.explanation}`;
          exp.classList.add('show');
        }
      });
    });
  }

  // --- Game Engine 7: Genetics Problem Solver ---
  function runGeneticsSolverGame(container) {
    const item = gamesData.geneticsProblems?.[0];
    if (!item) return;

    container.innerHTML = `
      <h3 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin-bottom:0.75rem;">${item.title}</h3>
      <div style="background:var(--bg-app); border-left:3px solid var(--color-primary); padding:1rem 1.25rem; border-radius:var(--radius-sm); margin-bottom:1.25rem;">
        <p style="font-size:0.92rem; color:var(--text-main); line-height:1.6;">${item.scenario}</p>
      </div>
      <div class="daily-options-grid" id="genOpts">
        ${item.options
          .map(
            (opt, i) => `
          <button type="button" class="daily-opt-btn" data-i="${i}">
            <strong>${String.fromCharCode(65 + i)}.</strong> ${opt}
          </button>
        `
          )
          .join('')}
      </div>
      <div id="genExp" class="daily-explanation-alert"></div>
    `;

    const opts = container.querySelectorAll('.daily-opt-btn');
    const exp = container.getElementById('genExp');

    opts.forEach((btn) => {
      btn.addEventListener('click', () => {
        opts.forEach((b) => (b.disabled = true));
        const chosen = parseInt(btn.getAttribute('data-i'), 10);
        if (chosen === item.correct) {
          btn.classList.add('correct');
          gamification.addPoints(35, 'Solved Genetics Probability Problem');
          showToast('Mendelian deduction verified! +35 XP.', '🎉');
        } else {
          btn.classList.add('wrong');
          opts[item.correct].classList.add('correct');
        }
        if (exp) {
          exp.innerHTML = `<strong>Explanation:</strong> ${item.explanation}`;
          exp.classList.add('show');
        }
      });
    });
  }

  // --- Game Engine 8: Speed Tournament ---
  function runSpeedTournamentGame(container, timerEl) {
    const round = gamesData.tournamentRounds?.[0];
    if (!round) return;

    let timeLeft = round.timeLimitSeconds || 60;
    let currentQ = 0;
    let score = 0;
    let timerInterval = null;

    if (timerEl) timerEl.textContent = `⏱️ ${timeLeft}s`;

    timerInterval = setInterval(() => {
      timeLeft--;
      if (timerEl) timerEl.textContent = `⏱️ ${timeLeft}s`;
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        endTournament();
      }
    }, 1000);

    function endTournament() {
      clearInterval(timerInterval);
      const points = score * 20;
      gamification.addPoints(points, 'Weekly Speed Tournament Completion');
      showQuizResultModal(score, round.questions.length, points);
    }

    function renderNext() {
      if (currentQ >= round.questions.length) {
        endTournament();
        return;
      }
      const q = round.questions[currentQ];
      container.innerHTML = `
        <div style="margin-bottom:1rem; display:flex; justify-content:space-between;">
          <span style="font-weight:700; color:var(--color-primary);">Speed Question ${currentQ + 1} of ${round.questions.length}</span>
          <span style="font-weight:700; color:var(--color-amber);">Score: ${score}</span>
        </div>
        <h3 style="font-size:1.15rem; font-weight:700; color:var(--text-main); margin-bottom:1.25rem;">${q.q}</h3>
        <div class="daily-options-grid">
          ${q.options
            .map(
              (opt, i) => `
            <button type="button" class="daily-opt-btn" data-i="${i}">
              <strong>${String.fromCharCode(65 + i)}.</strong> ${opt}
            </button>
          `
            )
            .join('')}
        </div>
      `;

      container.querySelectorAll('.daily-opt-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const chosen = parseInt(btn.getAttribute('data-i'), 10);
          if (chosen === q.correct) score++;
          currentQ++;
          renderNext();
        });
      });
    }

    renderNext();
  }

  // ----------------------------------------------------------------------------
  // 12. LEADERBOARD & TOURNAMENTS (Feature 5)
  // ----------------------------------------------------------------------------
  function renderFullLeaderboard() {
    const players = gamification.getLeaderboard();

    // Podium Top 3
    const podiumContainer = document.getElementById('lbPodiumContainer');
    if (podiumContainer && players.length >= 3) {
      const p1 = players[0];
      const p2 = players[1];
      const p3 = players[2];

      podiumContainer.innerHTML = `
        <!-- Rank 2 -->
        <div class="podium-pillar-card">
          <span style="font-size:1.8rem; margin-bottom:0.5rem;">🥈</span>
          <div class="podium-large-avatar">${p2.avatar}</div>
          <h3 style="font-size:1.05rem; font-weight:800; color:var(--text-main); margin-bottom:0.2rem;">${p2.name}</h3>
          <span style="font-size:0.78rem; color:var(--text-muted); margin-bottom:0.5rem;">@${p2.username}</span>
          <span style="font-size:1.1rem; font-weight:800; color:var(--color-primary);">${p2.weeklyPoints} pts</span>
        </div>

        <!-- Rank 1 -->
        <div class="podium-pillar-card rank-1-pillar">
          <span style="font-size:2.2rem; margin-bottom:0.5rem;">👑</span>
          <div class="podium-large-avatar" style="border-color:#f59e0b; width:72px; height:72px; font-size:2.3rem;">${p1.avatar}</div>
          <h3 style="font-size:1.2rem; font-weight:800; color:var(--text-main); margin-bottom:0.2rem;">${p1.name}</h3>
          <span style="font-size:0.78rem; color:var(--text-muted); margin-bottom:0.5rem;">@${p1.username}</span>
          <span style="font-size:1.25rem; font-weight:800; color:#d97706;">${p1.weeklyPoints} pts</span>
        </div>

        <!-- Rank 3 -->
        <div class="podium-pillar-card">
          <span style="font-size:1.8rem; margin-bottom:0.5rem;">🥉</span>
          <div class="podium-large-avatar">${p3.avatar}</div>
          <h3 style="font-size:1.05rem; font-weight:800; color:var(--text-main); margin-bottom:0.2rem;">${p3.name}</h3>
          <span style="font-size:0.78rem; color:var(--text-muted); margin-bottom:0.5rem;">@${p3.username}</span>
          <span style="font-size:1.1rem; font-weight:800; color:var(--color-primary);">${p3.weeklyPoints} pts</span>
        </div>
      `;
    }

    // Full Table
    const tbody = document.getElementById('lbTableBody');
    if (tbody) {
      tbody.innerHTML = players
        .map(
          (p) => `
          <tr class="${p.isCurrentUser ? 'current-student-row' : ''}">
            <td style="font-weight:800;">${p.rank === 1 ? '🥇 1' : p.rank === 2 ? '🥈 2' : p.rank === 3 ? '🥉 3' : `#${p.rank}`}</td>
            <td>
              <div style="display:flex; align-items:center; gap:0.5rem;">
                <span style="font-size:1.2rem;">${p.avatar}</span>
                <div>
                  <strong>${p.name}</strong>
                  <div style="font-size:0.72rem; color:var(--text-muted);">@${p.username}</div>
                </div>
              </div>
            </td>
            <td style="font-weight:700; color:var(--color-primary);">${p.weeklyPoints}</td>
            <td>${p.lifetimePoints}</td>
            <td>${p.accuracy}</td>
            <td>${p.challengesCompleted}</td>
            <td><span class="catalog-cat-badge">${p.tier}</span></td>
          </tr>
        `
        )
        .join('');
    }
  }

  // ----------------------------------------------------------------------------
  // 13. STUDENT PROFILE & BADGE SYSTEM (Feature 6 & 7)
  // ----------------------------------------------------------------------------
  function renderStudentProfile() {
    const prof = gamification.profile;

    const avBig = document.getElementById('profileAvatarBig');
    const nameDisp = document.getElementById('profileNameDisplay');
    const userDisp = document.getElementById('profileUsernameDisplay');
    const ltPts = document.getElementById('profLifetimePoints');
    const wkPts = document.getElementById('profWeeklyPoints');
    const strk = document.getElementById('profStreak');
    const acc = document.getElementById('profAccuracy');

    if (avBig) avBig.textContent = prof.avatar;
    if (nameDisp) nameDisp.textContent = prof.displayName;
    if (userDisp) userDisp.textContent = `@${prof.username}`;
    if (ltPts) ltPts.textContent = prof.lifetimePoints;
    if (wkPts) wkPts.textContent = prof.weeklyPoints;
    if (strk) strk.textContent = `🔥 ${prof.streakDays} Days`;
    if (acc) acc.textContent = `${gamification.getAccuracy()}%`;

    // Populate Form Inputs
    const inName = document.getElementById('profInputDisplayName');
    const inUser = document.getElementById('profInputUsername');
    const inCourse = document.getElementById('profInputCourse');
    const inInst = document.getElementById('profInputInstitution');
    const inBio = document.getElementById('profInputBio');
    const inInt = document.getElementById('profInputInterests');

    if (inName) inName.value = prof.displayName;
    if (inUser) inUser.value = prof.username;
    if (inCourse) inCourse.value = prof.course;
    if (inInst) inInst.value = prof.institution;
    if (inBio) inBio.value = prof.bio;
    if (inInt) inInt.value = prof.interests;

    // Badges Shelf
    const shelf = document.getElementById('profileBadgesShelf');
    const badgesCount = document.getElementById('profileBadgesCount');
    const badges = gamification.getBadges();
    const earnedCount = badges.filter((b) => b.earned).length;

    if (badgesCount) badgesCount.textContent = `${earnedCount} / ${badges.length} Unlocked`;
    if (shelf) {
      shelf.innerHTML = badges
        .map(
          (b) => `
          <div class="badge-card ${b.earned ? 'unlocked' : ''}">
            <div class="badge-medal-icon">${b.icon}</div>
            <div class="badge-info">
              <span class="badge-tier-tag">${b.tier} Tier</span>
              <h4 class="badge-title">${b.name}</h4>
              <p class="badge-desc">${b.description}</p>
              <span style="font-size:0.7rem; color:var(--text-light); margin-top:0.35rem;">
                ${b.earned ? '✅ Unlocked' : `🔒 Req: ${b.criteria}`}
              </span>
            </div>
          </div>
        `
        )
        .join('');
    }
  }

  // Avatar Presets Click
  document.querySelectorAll('.avatar-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const av = btn.getAttribute('data-avatar');
      gamification.profile.avatar = av;
      gamification.saveProfile();
      renderStudentProfile();
      refreshTopbarProfile();
      showToast(`Avatar updated to ${av}`, '👤', 2000);
    });
  });

  // Profile Form Submit
  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      gamification.profile.displayName = document.getElementById('profInputDisplayName')?.value.trim() || 'Student';
      gamification.profile.username = document.getElementById('profInputUsername')?.value.trim() || 'scholar';
      gamification.profile.course = document.getElementById('profInputCourse')?.value.trim() || '';
      gamification.profile.institution = document.getElementById('profInputInstitution')?.value.trim() || '';
      gamification.profile.bio = document.getElementById('profInputBio')?.value.trim() || '';
      gamification.profile.interests = document.getElementById('profInputInterests')?.value.trim() || '';
      gamification.saveProfile();
      renderStudentProfile();
      showToast('Profile information successfully saved to local storage.', '💾', 2500);
    });
  }

  // ----------------------------------------------------------------------------
  // 14. QUIZ RESULT CELEBRATION MODAL (Feature 9)
  // ----------------------------------------------------------------------------
  function showQuizResultModal(score, total, ptsEarned) {
    const modal = document.getElementById('quizResultModalOverlay');
    if (!modal) return;

    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const graphic = document.getElementById('quizResultGraphic');
    const scoreNum = document.getElementById('quizResultScoreNum');
    const fraction = document.getElementById('quizResultScoreFraction');
    const title = document.getElementById('quizResultFeedbackTitle');
    const desc = document.getElementById('quizResultFeedbackDesc');
    const ptsTag = document.getElementById('quizResultPtsTag');
    const confettiBox = document.getElementById('confettiContainer');

    if (scoreNum) scoreNum.textContent = `${pct}%`;
    if (fraction) fraction.textContent = `${score} / ${total} Correct`;
    if (ptsTag) ptsTag.textContent = `+${ptsEarned} Lifetime Points Awarded!`;

    if (confettiBox) confettiBox.innerHTML = '';

    if (pct < 60) {
      if (graphic) graphic.textContent = '🌱';
      if (title) title.textContent = 'Keep Going! Learning is a Process';
      if (desc)
        desc.textContent =
          'You encountered some challenging concepts. Review the subject short notes and try the quiz again to master the material.';
    } else if (pct < 90) {
      if (graphic) graphic.textContent = '⭐';
      if (title) title.textContent = "Keep Going! You're Improving!";
      if (desc)
        desc.textContent =
          'Solid work! You demonstrated a strong grasp of core mechanisms with only minor review needed.';
    } else {
      if (graphic) graphic.textContent = '🎉';
      if (title) title.textContent = 'Brilliant! Outstanding Work!';
      if (desc)
        desc.textContent =
          'Exceptional performance! You have achieved high academic mastery of these concepts.';

      // Generate confetti particles
      if (confettiBox) {
        for (let i = 0; i < 28; i++) {
          const piece = document.createElement('div');
          piece.className = 'confetti-piece';
          piece.style.left = `${Math.random() * 100}%`;
          piece.style.background = ['#10b981', '#0ea5e9', '#f59e0b', '#ec4899', '#8b5cf6'][i % 5];
          piece.style.animationDelay = `${Math.random() * 1.5}s`;
          piece.style.animationDuration = `${1.8 + Math.random()}s`;
          confettiBox.appendChild(piece);
        }
      }
    }

    modal.classList.add('active');
  }

  const quizResultDismissBtn = document.getElementById('quizResultDismissBtn');
  if (quizResultDismissBtn) {
    quizResultDismissBtn.addEventListener('click', () => {
      const modal = document.getElementById('quizResultModalOverlay');
      if (modal) modal.classList.remove('active');
    });
  }

  // ----------------------------------------------------------------------------
  // 15. SUBJECTS CATALOG & DETAIL VIEW (Features 10 & 11)
  // ----------------------------------------------------------------------------
  let activeSubjectCategory = 'All';
  let activeSubjectSearch = '';

  function renderCategoryTabs() {
    const container = document.getElementById('categoryTabsContainer');
    if (!container) return;
    container.innerHTML = '';

    subjectCategories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.className = `category-tab-btn ${cat === activeSubjectCategory ? 'active' : ''}`;
      btn.textContent = cat;
      btn.setAttribute('type', 'button');
      btn.addEventListener('click', () => {
        activeSubjectCategory = cat;
        container.querySelectorAll('.category-tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderCatalogGrid();
      });
      container.appendChild(btn);
    });
  }

  function renderCatalogGrid() {
    const container = document.getElementById('subjectsCatalogGrid');
    if (!container) return;
    container.innerHTML = '';

    const filtered = subjectsData.filter((sub) => {
      const matchCat = activeSubjectCategory === 'All' || sub.category === activeSubjectCategory;
      const matchSearch =
        activeSubjectSearch === '' ||
        sub.name.toLowerCase().includes(activeSubjectSearch.toLowerCase()) ||
        sub.shortDescription.toLowerCase().includes(activeSubjectSearch.toLowerCase());
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column:1/-1; padding:2.5rem; text-align:center; color:var(--text-muted); background:var(--bg-surface); border:1px dashed var(--border-color); border-radius:var(--radius-lg);">
          <p style="font-size:1.1rem; font-weight:700;">No subjects found</p>
          <p style="font-size:0.85rem;">Try adjusting search terms or choosing another category.</p>
        </div>
      `;
      return;
    }

    filtered.forEach((subject) => {
      const card = document.createElement('article');
      card.className = 'catalog-card';
      card.innerHTML = `
        <div class="catalog-card-header">
          <div class="catalog-icon">${subject.icon || '🧬'}</div>
          <span class="catalog-cat-badge">${subject.category}</span>
        </div>
        <h3 class="catalog-card-title">${subject.name}</h3>
        <p class="catalog-card-desc">${subject.shortDescription}</p>
        <div class="catalog-card-footer">
          <span class="catalog-topic-count"><span>📚</span> ${subject.topicCount || subject.topics.length} Topics</span>
          <button type="button" class="catalog-explore-btn">Explore Subject &rarr;</button>
        </div>
      `;
      card.addEventListener('click', () => switchView('subjectDetail', subject.id));
      container.appendChild(card);
    });
  }

  const catalogSearchInput = document.getElementById('catalogSearchInput');
  if (catalogSearchInput) {
    catalogSearchInput.addEventListener('input', (e) => {
      activeSubjectSearch = e.target.value.trim();
      renderCatalogGrid();
    });
  }

  function renderSubjectDetail(subjectId) {
    const subject = subjectsData.find((s) => s.id === subjectId);
    if (!subject) return;
    activeSubject = subject;

    gamification.setLastStudied(subject.id, subject.name, subject.topics?.[0]?.title || '');

    if (breadcrumbCurrent) breadcrumbCurrent.textContent = `Subjects / ${subject.name}`;

    const badgeWrap = document.getElementById('detailNavBadge');
    if (badgeWrap) {
      badgeWrap.innerHTML = `
        <span class="detail-cat-badge">${subject.category}</span>
        <span class="detail-count-badge">📚 ${subject.topicCount || subject.topics.length} Topics</span>
      `;
    }

    const header = document.getElementById('detailHeaderCard');
    if (header) {
      header.innerHTML = `
        <div class="detail-header-icon">${subject.icon || '🧬'}</div>
        <div class="detail-header-text">
          <div class="detail-badges-row">
            <span class="detail-cat-badge">${subject.category}</span>
            <span class="detail-count-badge">University Curriculum</span>
          </div>
          <h1 class="detail-title">${subject.name}</h1>
          <p class="detail-desc">${subject.shortDescription}</p>
        </div>
      `;
    }

    // Tab 1: Overview
    const ovText = document.getElementById('overviewText');
    if (ovText) ovText.textContent = subject.overview || subject.shortDescription;

    // Tab 2: Short Notes
    const snText = document.getElementById('shortNotesText');
    if (snText) snText.textContent = subject.shortNotes;

    // Tab 3: Topics
    const topGrid = document.getElementById('topicsGrid');
    if (topGrid) {
      topGrid.innerHTML = subject.topics
        .map(
          (t, i) => `
          <article class="topic-item-card" data-idx="${i}">
            <div class="topic-item-header">
              <h4 class="topic-item-title">${i + 1}. ${t.title}</h4>
              <span class="catalog-cat-badge">Topic</span>
            </div>
            <p class="topic-item-note">${t.shortNote}</p>
            <ul class="topic-points-list">
              ${t.importantPoints.map((pt) => `<li>${pt}</li>`).join('')}
            </ul>
            <div class="topic-tech-tags">
              ${t.relatedTechniques.map((tech) => `<span class="tech-tag-pill">🧪 ${tech}</span>`).join('')}
            </div>
          </article>
        `
        )
        .join('');

      topGrid.querySelectorAll('.topic-item-card').forEach((card) => {
        card.addEventListener('click', () => {
          const idx = parseInt(card.getAttribute('data-idx'), 10);
          openTopicModal(subject.topics[idx]);
        });
      });
    }

    // Tab 4: Diagrams
    const diagGrid = document.getElementById('diagramsGrid');
    if (diagGrid) {
      const allDiags = window.BIOBUDDY_DIAGRAMS || [];
      const matchedVecDiagrams = allDiags.filter((d) => {
        return (
          d.relatedSubjectId === subject.id ||
          d.category.toLowerCase().includes(subject.name.toLowerCase()) ||
          subject.name.toLowerCase().includes(d.category.toLowerCase()) ||
          (subject.topics || []).some((t) => (d.relatedTopicTitle || '').toLowerCase() === t.title.toLowerCase())
        );
      });

      const diagramsToShow = matchedVecDiagrams.length > 0 ? matchedVecDiagrams : allDiags.slice(0, 4);

      diagGrid.innerHTML = diagramsToShow
        .map(
          (d) => `
        <article class="diagram-card" data-diagram-id="${d.id}">
          <div class="diagram-card-preview">
            ${d.svg}
          </div>
          <span class="catalog-cat-badge" style="margin-bottom:0.5rem; display:inline-block;">${d.category}</span>
          <h4 class="diagram-card-title" style="font-size:1.05rem; font-weight:800; color:var(--text-main); margin-bottom:0.4rem;">${d.title}</h4>
          <p class="diagram-card-desc" style="font-size:0.85rem; color:var(--text-secondary); line-height:1.5; margin-bottom:1rem; flex:1;">${d.description}</p>
          <div class="catalog-card-footer">
            <span class="catalog-topic-count"><span>🧬</span> ${d.keyLabels ? d.keyLabels.length : 0} Key Labels</span>
            <button type="button" class="catalog-explore-btn">Inspect in Studio &rarr;</button>
          </div>
        </article>
      `
        )
        .join('');

      diagGrid.querySelectorAll('.diagram-card').forEach((card) => {
        card.addEventListener('click', () => {
          const dId = card.getAttribute('data-diagram-id');
          switchView('diagramDetail', dId);
        });
      });
    }

    // Tab 5: Lab Techniques
    const techGrid = document.getElementById('techniquesGrid');
    if (techGrid) {
      techGrid.innerHTML = (subject.laboratoryTechniques || [])
        .map(
          (lt) => `
          <div class="technique-card">
            <h4 class="technique-title"><span>🧪</span> ${lt.title}</h4>
            <p class="technique-desc">${lt.description}</p>
          </div>
        `
        )
        .join('');
    }

    // Tab 6: Experiments
    const expList = document.getElementById('experimentsList');
    if (expList) {
      expList.innerHTML = (subject.experiments || [])
        .map(
          (exp, i) => `
          <div class="experiment-card">
            <h4 class="exp-title">Experiment ${i + 1}: ${exp.title}</h4>
            <p class="exp-objective"><strong>Objective:</strong> ${exp.objective}</p>
            <div class="exp-protocol-box">
              <strong>Protocol Outline:</strong><br>${exp.protocol}
            </div>
          </div>
        `
        )
        .join('');
    }

    // Tab 7: MCQs
    const mcqList = document.getElementById('mcqsList');
    if (mcqList) {
      mcqList.innerHTML = (subject.mcqs || [])
        .map(
          (m, mIdx) => `
          <div class="mcq-card" data-midx="${mIdx}">
            <h4 class="mcq-question">Q${mIdx + 1}. ${m.question}</h4>
            <div class="mcq-options">
              ${m.options
                .map(
                  (opt, oIdx) => `
                <button type="button" class="mcq-option-btn" data-oidx="${oIdx}">
                  <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${opt}
                </button>
              `
                )
                .join('')}
            </div>
            <div class="mcq-explanation"><strong>Explanation:</strong> ${m.explanation}</div>
          </div>
        `
        )
        .join('');

      mcqList.querySelectorAll('.mcq-card').forEach((card) => {
        const mIdx = parseInt(card.getAttribute('data-midx'), 10);
        const mcq = subject.mcqs[mIdx];
        const btns = card.querySelectorAll('.mcq-option-btn');
        const exp = card.querySelector('.mcq-explanation');

        btns.forEach((btn) => {
          btn.addEventListener('click', () => {
            btns.forEach((b) => (b.disabled = true));
            const chosen = parseInt(btn.getAttribute('data-oidx'), 10);
            if (chosen === mcq.correct) {
              btn.classList.add('selected-correct');
              gamification.addPoints(10, `MCQ solved in ${subject.name}`);
              showToast('Correct! +10 points awarded.', '✅');
            } else {
              btn.classList.add('selected-wrong');
              btns[mcq.correct].classList.add('selected-correct');
            }
            if (exp) exp.classList.add('show');
          });
        });
      });
    }

    // Tab 8: Viva Questions
    const vivaList = document.getElementById('vivaList');
    if (vivaList) {
      vivaList.innerHTML = (subject.vivaQuestions || [])
        .map(
          (v, vIdx) => `
          <div class="viva-card">
            <div class="viva-question-row">
              <div class="viva-q-title">Q${vIdx + 1}. ${v.question}</div>
              <button type="button" class="viva-toggle-btn">Show Answer</button>
            </div>
            <div class="viva-answer-box">
              <strong>Model Oral Response:</strong><br>${v.answer}
            </div>
          </div>
        `
        )
        .join('');

      vivaList.querySelectorAll('.viva-card').forEach((vCard) => {
        const toggle = vCard.querySelector('.viva-toggle-btn');
        const ans = vCard.querySelector('.viva-answer-box');
        const row = vCard.querySelector('.viva-question-row');

        function toggleAns() {
          const isShow = ans.classList.contains('show');
          if (isShow) {
            ans.classList.remove('show');
            toggle.textContent = 'Show Answer';
          } else {
            ans.classList.add('show');
            toggle.textContent = 'Hide Answer';
          }
        }
        toggle.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleAns();
        });
        row.addEventListener('click', toggleAns);
      });
    }

    // Tab 9: Research Papers -> Links directly to Universal Research Finder!
    const papersList = document.getElementById('papersList');
    if (papersList) {
      const papersHtml = (subject.researchPapers || [])
        .map(
          (p) => `
          <div class="paper-card">
            <h4 class="paper-title">📄 ${p.title}</h4>
            <div class="paper-meta">
              <span><strong>Authors:</strong> ${p.authors}</span> &bull; 
              <span><strong>Journal:</strong> <em>${p.journal}</em> (${p.year})</span>
            </div>
            <p class="paper-note">${p.note}</p>
          </div>
        `
        )
        .join('');

      papersList.innerHTML = `
        <div style="background:var(--color-accent-light); border:1px solid var(--color-accent-subtle); border-radius:var(--radius-lg); padding:1.25rem 1.5rem; margin-bottom:1.5rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:1rem;">
          <div>
            <h4 style="font-size:1.05rem; font-weight:700; color:var(--text-main); margin-bottom:0.2rem;">Live Scientific Literature for ${subject.name}</h4>
            <p style="font-size:0.82rem; color:var(--text-secondary);">Query Europe PMC, PubMed, and Google Scholar in real-time for current papers.</p>
          </div>
          <button type="button" class="rf-search-btn" id="subToResearchFinderBtn">
            <span>Search in Universal Research Finder</span>
            <span>&rarr;</span>
          </button>
        </div>
        <h4 style="font-size:1.05rem; font-weight:700; color:var(--text-main); margin-bottom:1rem;">Landmark Historical Publications:</h4>
        ${papersHtml}
      `;

      const toRfBtn = document.getElementById('subToResearchFinderBtn');
      if (toRfBtn) {
        toRfBtn.addEventListener('click', () => {
          switchView('researchFinder', subject.name);
        });
      }
    }

    activateDetailTab('overview');
  }

  function activateDetailTab(tabId) {
    document.querySelectorAll('.detail-tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });
    document.querySelectorAll('.detail-tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${tabId}`);
    });
  }

  document.querySelectorAll('.detail-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => activateDetailTab(btn.getAttribute('data-tab')));
  });

  const subjectBackBtn = document.getElementById('subjectBackBtn');
  if (subjectBackBtn) {
    subjectBackBtn.addEventListener('click', () => {
      switchView(previousViewName === 'dashboard' ? 'dashboard' : 'subjects');
    });
  }

  // Topic Modal
  function openTopicModal(topic) {
    const modal = document.getElementById('topicModalOverlay');
    const body = document.getElementById('topicModalBody');
    if (!modal || !body) return;

    // Connect Visuals: Find matching diagram in 55-diagram library
    const allDiags = window.BIOBUDDY_DIAGRAMS || [];
    const tTitle = topic.title.toLowerCase();
    const matchingDiagram = allDiags.find((d) => {
      const relTop = (d.relatedTopicTitle || '').toLowerCase();
      const dTit = d.title.toLowerCase();
      return (
        relTop === tTitle ||
        tTitle.includes(relTop) ||
        relTop.includes(tTitle) ||
        dTit.includes(tTitle) ||
        tTitle.includes(dTit) ||
        (d.keyLabels || []).some((l) => l.toLowerCase().includes(tTitle))
      );
    });

    let diagramCardHtml = '';
    if (matchingDiagram) {
      diagramCardHtml = `
        <div class="topic-modal-diagram-card">
          <div class="topic-modal-diagram-header">
            <span style="font-size:0.82rem; font-weight:800; color:var(--color-primary);">🧬 Interactive Scientific Diagram</span>
            <button type="button" class="inspect-in-studio-btn" id="openTopicDiagBtn" data-diag-id="${matchingDiagram.id}">Inspect in Studio &rarr;</button>
          </div>
          <div style="background:var(--bg-app); padding:0.75rem; max-height:240px; overflow:hidden; display:flex; justify-content:center; align-items:center;">
            ${matchingDiagram.svg}
          </div>
        </div>
      `;
    }

    body.innerHTML = `
      <span class="catalog-cat-badge" style="margin-bottom:0.75rem; display:inline-block;">Topic Deep Dive</span>
      <h2 style="font-size:1.5rem; font-weight:800; color:var(--text-main); margin-bottom:0.75rem;">${topic.title}</h2>
      <div style="background:var(--bg-app); border-left:3px solid var(--color-primary); padding:1rem 1.25rem; border-radius:var(--radius-sm); margin-bottom:1.25rem;">
        <p style="font-size:0.92rem; color:var(--text-main); line-height:1.6;">${topic.shortNote}</p>
      </div>
      ${diagramCardHtml}
      <div style="margin-top:1.25rem; margin-bottom:1.25rem;">
        <h4 style="font-size:0.95rem; font-weight:700; color:var(--text-main); margin-bottom:0.5rem;">Important Points to Remember:</h4>
        <ul style="padding-left:1.2rem; font-size:0.88rem; color:var(--text-secondary); line-height:1.6;">
          ${topic.importantPoints.map((pt) => `<li>${pt}</li>`).join('')}
        </ul>
      </div>
      <div>
        <h4 style="font-size:0.95rem; font-weight:700; color:var(--text-main); margin-bottom:0.5rem;">Related Laboratory Techniques:</h4>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
          ${topic.relatedTechniques.map((t) => `<span class="tech-tag-pill" style="font-size:0.8rem; padding:0.3rem 0.65rem;">🧪 ${t}</span>`).join('')}
        </div>
      </div>
    `;

    if (matchingDiagram) {
      const btn = document.getElementById('openTopicDiagBtn');
      if (btn) {
        btn.addEventListener('click', () => {
          modal.classList.remove('active');
          switchView('diagramDetail', matchingDiagram.id);
        });
      }
    }

    modal.classList.add('active');
  }

  const topicModalCloseBtn = document.getElementById('topicModalCloseBtn');
  if (topicModalCloseBtn) {
    topicModalCloseBtn.addEventListener('click', () => {
      const modal = document.getElementById('topicModalOverlay');
      if (modal) modal.classList.remove('active');
    });
  }

  // Dashboard Popular Subject Cards
  document.querySelectorAll('.subject-card').forEach((card) => {
    card.addEventListener('click', () => {
      const subjectName = card.getAttribute('data-subject');
      const found = subjectsData.find((s) => s.name.toLowerCase() === subjectName.toLowerCase());
      if (found) {
        switchView('subjectDetail', found.id);
      } else {
        switchView('subjects');
      }
    });
  });

  // Feature Cards on Dashboard
  document.querySelectorAll('.feature-card').forEach((card) => {
    card.addEventListener('click', () => {
      const feature = card.getAttribute('data-feature');
      switch (feature) {
        case 'Ask BioBuddy':
          showToast('Ask BioBuddy AI tutor interface active.', '🤖');
          break;
        case 'Explore Subjects':
          switchView('subjects');
          break;
        case 'Research Papers':
          switchView('researchFinder');
          break;
        case 'Lab Assistant':
          switchView('equipment');
          break;
        case 'Equipment':
          switchView('equipment');
          break;
        case 'Interactive Diagrams':
          switchView('diagrams');
          break;
        case 'MCQ Practice':
          switchView('games');
          launchGame('mcq-challenge');
          break;
        case 'Viva Practice':
          switchView('subjects');
          break;
        default:
          switchView('subjects');
      }
    });
  });

  // Notification Button
  if (notificationBtn) {
    notificationBtn.addEventListener('click', () => {
      showToast('BioBuddy v2.0: 31 Curriculum Domains, Lab Equipment Library, and Scientific Games Active!', '🔔');
    });
  }

  // ----------------------------------------------------------------------------
  // 16. APP BOOTSTRAP
  // ----------------------------------------------------------------------------
  updateThemeUI(gamification.getTheme());
  refreshTopbarProfile();
  renderCategoryTabs();
  renderCatalogGrid();
  renderEquipmentCategoryTabs();
  renderEquipmentGrid();
  renderDiagramCategoryTabs();
  renderDiagramsGrid();
  refreshDashboardWidgets();
});
