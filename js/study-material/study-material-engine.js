/**
 * ==============================================================================
 * BioBuddy - Master MSc Biotechnology Study Material Engine
 * File: js/study-material/study-material-engine.js
 *
 * Manages Hub view, Syllabus navigation, Subject reader, Bookmark state,
 * Chapter completion tracking, and cross-feature integrations.
 * Strict compliance: Zero dollar signs in mathematical formatting.
 * ==============================================================================
 */

(function () {
  'use strict';

  // State
  let currentSubjectId = null;
  let currentChapterId = null;
  let activeCategory = 'All';
  let searchQuery = '';

  // LocalStorage keys
  const KEY_PROGRESS = 'biobuddy_sm_progress_v1';
  const KEY_BOOKMARKS = 'biobuddy_sm_bookmarks_v1';
  const KEY_RECENT = 'biobuddy_sm_recent_v1';

  function getProgress() {
    try {
      return JSON.parse(localStorage.getItem(KEY_PROGRESS) || '{}');
    } catch (_) {
      return {};
    }
  }

  function saveProgress(map) {
    try {
      localStorage.setItem(KEY_PROGRESS, JSON.stringify(map));
    } catch (_) {}
  }

  function getBookmarks() {
    try {
      return JSON.parse(localStorage.getItem(KEY_BOOKMARKS) || '[]');
    } catch (_) {
      return [];
    }
  }

  function saveBookmarks(list) {
    try {
      localStorage.setItem(KEY_BOOKMARKS, JSON.stringify(list));
    } catch (_) {}
  }

  function getRecent() {
    try {
      return JSON.parse(localStorage.getItem(KEY_RECENT) || '[]');
    } catch (_) {
      return [];
    }
  }

  function addRecent(subjectId, chapterId, title) {
    try {
      let list = getRecent().filter(r => r.chapterId !== chapterId);
      list.unshift({ subjectId, chapterId, title, timestamp: Date.now() });
      if (list.length > 5) list = list.slice(0, 5);
      localStorage.setItem(KEY_RECENT, JSON.stringify(list));
    } catch (_) {}
  }

  // Helper to find subject by ID
  function getSubject(id) {
    const catalog = window.BIOBUDDY_STUDY_MATERIAL_CATALOG || [];
    return catalog.find(s => s.id === id) || catalog[0];
  }

  // Helper to find chapter
  function getChapterInfo(subjectId, chapterId) {
    const subject = getSubject(subjectId);
    if (!subject || !subject.units) return null;
    for (const unit of subject.units) {
      const ch = (unit.chapters || []).find(c => c.id === chapterId);
      if (ch) return { subject, unit, chapter: ch };
    }
    // Fallback: first chapter of first unit
    if (subject.units[0] && subject.units[0].chapters && subject.units[0].chapters[0]) {
      return { subject, unit: subject.units[0], chapter: subject.units[0].chapters[0] };
    }
    return null;
  }

  // Calculate subject progress percentage
  function getSubjectProgressPct(subject) {
    if (!subject || !subject.units) return 0;
    const progress = getProgress();
    let total = 0;
    let done = 0;
    subject.units.forEach(u => {
      (u.chapters || []).forEach(c => {
        total++;
        if (progress[c.id]) done++;
      });
    });
    return total > 0 ? Math.round((done / total) * 100) : 0;
  }

  // Render Hub
  function renderHub() {
    const container = document.getElementById('view-study-material');
    if (!container) return;

    currentSubjectId = null;
    currentChapterId = null;

    const catalog = window.BIOBUDDY_STUDY_MATERIAL_CATALOG || [];
    const progress = getProgress();
    const recent = getRecent();
    const bookmarks = getBookmarks();

    // Stats
    let totalChapters = 0;
    let completedChapters = 0;
    let totalUnits = 0;
    catalog.forEach(s => {
      totalUnits += (s.units || []).length;
      (s.units || []).forEach(u => {
        (u.chapters || []).forEach(c => {
          totalChapters++;
          if (progress[c.id]) completedChapters++;
        });
      });
    });
    const overallPct = totalChapters > 0 ? Math.round((completedChapters / totalChapters) * 100) : 0;

    // Filter subjects
    const filtered = catalog.filter(s => {
      const matchCat = activeCategory === 'All' || s.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch = !q ||
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    // Categories
    const categories = [
      'All',
      'Core Molecular & Cellular',
      'Applied & Industrial',
      'Medical & Healthcare',
      'Agricultural & Environmental',
      'Microbial & Systems',
      'Computational & Bioethics'
    ];

    container.innerHTML = `
      <div class="sm-container">
        <!-- Header Banner -->
        <header class="sm-hub-header">
          <div class="sm-header-badge">
            <i data-lucide="graduation-cap"></i> Post-Graduate Biotechnology Academic Curriculum
          </div>
          <h1 class="sm-hub-title">Master MSc Biotechnology Study Material Library</h1>
          <p class="sm-hub-subtitle">
            Comprehensive university postgraduate syllabus across all 24 biotechnology domains. Rigorous scientific mechanisms, mathematical derivations, high-resolution vector diagrams, laboratory protocols, and examination preparation for MSc, GATE Life Sciences (XL), and CSIR NET JRF.
          </p>
        </header>

        <!-- Metric Cards -->
        <div class="sm-metrics-row">
          <div class="sm-metric-card">
            <div class="sm-metric-icon"><i data-lucide="book-open"></i></div>
            <div>
              <div class="sm-metric-label">Curriculum Scope</div>
              <div class="sm-metric-value">${catalog.length} Subjects</div>
            </div>
          </div>
          <div class="sm-metric-card">
            <div class="sm-metric-icon"><i data-lucide="layers"></i></div>
            <div>
              <div class="sm-metric-label">Academic Units</div>
              <div class="sm-metric-value">${totalUnits} Units</div>
            </div>
          </div>
          <div class="sm-metric-card">
            <div class="sm-metric-icon"><i data-lucide="file-text"></i></div>
            <div>
              <div class="sm-metric-label">Total Chapters</div>
              <div class="sm-metric-value">${totalChapters} Chapters</div>
            </div>
          </div>
          <div class="sm-metric-card">
            <div class="sm-metric-icon"><i data-lucide="check-circle-2"></i></div>
            <div>
              <div class="sm-metric-label">Reading Progress</div>
              <div class="sm-metric-value">${completedChapters} / ${totalChapters} (${overallPct}%)</div>
            </div>
          </div>
        </div>

        <!-- Continue Learning (if recent exists) -->
        ${recent.length > 0 ? `
          <div class="sm-continue-card">
            <div class="sm-continue-left">
              <div class="sm-continue-icon"><i data-lucide="bookmark-check"></i></div>
              <div>
                <span style="font-size:0.75rem; font-weight:700; text-transform:uppercase; color:var(--color-primary);">Continue Learning</span>
                <h3 style="font-size:1.1rem; font-weight:750; color:var(--text-main); margin:0.15rem 0;">${recent[0].title}</h3>
                <span style="font-size:0.8rem; color:var(--text-muted);">Subject: ${getSubject(recent[0].subjectId)?.name || 'Biotechnology'}</span>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-primary sm-resume-btn" data-subject="${recent[0].subjectId}" data-chapter="${recent[0].chapterId}">
              Resume Reading &rarr;
            </button>
          </div>
        ` : ''}

        <!-- Search & Filter Toolbar -->
        <div class="sm-toolbar">
          <div class="sm-search-wrapper">
            <i data-lucide="search" class="sm-search-icon"></i>
            <input type="text" id="smSearchInput" class="sm-search-input" placeholder="Search across all 24 subjects, units, chapters, or scientific keywords..." value="${searchQuery}">
          </div>
          <div class="sm-category-pills">
            ${categories.map(cat => `
              <button type="button" class="sm-category-pill ${cat === activeCategory ? 'active' : ''}" data-cat="${cat}">
                ${cat}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Subjects Grid -->
        <div class="sm-subjects-grid">
          ${filtered.map(s => {
            const pct = getSubjectProgressPct(s);
            let subChapters = 0;
            (s.units || []).forEach(u => subChapters += (u.chapters || []).length);
            return `
              <div class="sm-subject-card">
                <div>
                  <div class="sm-subject-top">
                    <div class="sm-subject-icon">${s.icon || '🧬'}</div>
                    <div style="flex:1;">
                      <span class="sm-subject-cat-tag">${s.category}</span>
                      <h3 class="sm-subject-name">${s.name}</h3>
                    </div>
                  </div>
                  <p class="sm-subject-desc">${s.shortDescription}</p>
                </div>
                <div>
                  <div class="sm-subject-stats">
                    <span><i data-lucide="layers" style="width:14px; height:14px; vertical-align:-2px;"></i> ${(s.units || []).length} Units</span>
                    <span><i data-lucide="book" style="width:14px; height:14px; vertical-align:-2px;"></i> ${subChapters} Chapters</span>
                    <span><i data-lucide="check" style="width:14px; height:14px; vertical-align:-2px;"></i> ${pct}% Read</span>
                  </div>
                  <div class="sm-progress-bar-bg">
                    <div class="sm-progress-bar-fill" style="width:${pct}%;"></div>
                  </div>
                  <div class="sm-subject-actions">
                    <button type="button" class="sm-btn-open sm-open-subject-btn" data-subject="${s.id}">
                      <i data-lucide="book-open"></i> Open Subject
                    </button>
                    <button type="button" class="sm-btn-secondary sm-practice-btn" data-qb="${s.linkedQuestionBankId || s.id}" title="Practice Exam MCQs">
                      <i data-lucide="pen-tool"></i> MCQs
                    </button>
                    <button type="button" class="sm-btn-secondary sm-ai-btn" data-subject-name="${s.name}" title="Ask BioBuddy AI Tutor">
                      <i data-lucide="bot"></i> AI
                    </button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    // Re-attach listeners
    attachHubListeners();

    // Trigger icon rendering
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // Attach Hub Event Listeners
  function attachHubListeners() {
    const searchInput = document.getElementById('smSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderHub();
        const freshInput = document.getElementById('smSearchInput');
        if (freshInput) {
          freshInput.focus();
          freshInput.setSelectionRange(freshInput.value.length, freshInput.value.length);
        }
      });
    }

    document.querySelectorAll('.sm-category-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-cat');
        renderHub();
      });
    });

    document.querySelectorAll('.sm-open-subject-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const subId = btn.getAttribute('data-subject');
        openSubject(subId);
      });
    });

    document.querySelectorAll('.sm-resume-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const subId = btn.getAttribute('data-subject');
        const chId = btn.getAttribute('data-chapter');
        openChapter(subId, chId);
      });
    });

    document.querySelectorAll('.sm-practice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const qbId = btn.getAttribute('data-qb');
        if (window.switchView) {
          window.switchView('questionBank', qbId);
        }
      });
    });

    document.querySelectorAll('.sm-ai-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const subName = btn.getAttribute('data-subject-name');
        if (window.switchView) {
          window.switchView('askAi');
          setTimeout(() => {
            const aiInput = document.getElementById('aiChatInput') || document.querySelector('.ai-chat-input');
            if (aiInput) {
              aiInput.value = `Can you provide a detailed postgraduate explanation of core mechanisms in ${subName}?`;
              aiInput.focus();
            }
          }, 300);
        }
      });
    });
  }

  // Open Subject Dedicated Page
  function openSubject(subjectId) {
    renderSubjectPage(subjectId);
  }

  // Render Dedicated Subject Page
  function renderSubjectPage(subjectId) {
    const container = document.getElementById('view-study-material');
    if (!container) return;

    const subject = getSubject(subjectId);
    if (!subject) {
      renderHub();
      return;
    }

    currentSubjectId = subject.id;

    // Update URL hash
    if (window.history && typeof window.history.pushState === 'function') {
      try {
        const targetHash = `#study-material/${subject.id}`;
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', targetHash);
        }
      } catch (_) {}
    }

    const progress = getProgress();
    const subjectPct = getSubjectProgressPct(subject);

    let totalChapters = 0;
    let completedCount = 0;
    let firstChapterId = null;

    (subject.units || []).forEach(unit => {
      (unit.chapters || []).forEach(ch => {
        totalChapters++;
        if (progress[ch.id]) completedCount++;
        if (!firstChapterId) firstChapterId = ch.id;
      });
    });

    container.innerHTML = `
      <div class="sm-container sm-subject-page">
        <!-- Breadcrumb & Back Row -->
        <nav class="sm-subject-nav" aria-label="Breadcrumb">
          <button type="button" class="btn btn-sm btn-secondary sm-back-hub-btn" id="smSubjectBackHubBtn">
            <i data-lucide="arrow-left"></i> All 24 Subjects
          </button>
          <div class="sm-breadcrumbs">
            <a href="javascript:void(0)" class="sm-crumb-link sm-back-hub-link">Study Material</a>
            <span class="sm-crumb-sep">&rsaquo;</span>
            <span class="sm-crumb-cat">${subject.category}</span>
            <span class="sm-crumb-sep">&rsaquo;</span>
            <span class="sm-crumb-current">${subject.name}</span>
          </div>
        </nav>

        <!-- Subject Hero Banner -->
        <header class="sm-subject-hero" style="border-left: 5px solid ${subject.color || 'var(--color-primary)'};">
          <div class="sm-subject-hero-top">
            <div class="sm-subject-hero-icon" style="background:${(subject.color || '#0d9488')}15; color:${subject.color || '#0d9488'};">${subject.icon || '🧬'}</div>
            <div class="sm-subject-hero-meta">
              <span class="sm-subject-cat-tag">${subject.category}</span>
              <h1 class="sm-subject-hero-title">${subject.name}</h1>
              <p class="sm-subject-hero-desc">${subject.overview || subject.shortDescription}</p>
            </div>
          </div>

          <!-- Metrics & Actions Bar -->
          <div class="sm-subject-stats-bar">
            <div class="sm-subject-stat-item">
              <i data-lucide="layers"></i>
              <div>
                <span class="sm-stat-num">${(subject.units || []).length} Units</span>
                <span class="sm-stat-sub">Syllabus Scope</span>
              </div>
            </div>
            <div class="sm-subject-stat-item">
              <i data-lucide="book-open"></i>
              <div>
                <span class="sm-stat-num">${totalChapters} Chapters</span>
                <span class="sm-stat-sub">Postgraduate Level</span>
              </div>
            </div>
            <div class="sm-subject-stat-item">
              <i data-lucide="check-circle-2"></i>
              <div>
                <span class="sm-stat-num">${completedCount} / ${totalChapters} (${subjectPct}%)</span>
                <span class="sm-stat-sub">Read Completion</span>
              </div>
            </div>
            <div class="sm-subject-hero-actions">
              <button type="button" class="btn btn-primary sm-start-reading-btn" data-subject="${subject.id}" data-chapter="${firstChapterId}">
                <i data-lucide="book-open"></i> ${subjectPct > 0 ? 'Resume Reading' : 'Start Chapter 1'}
              </button>
              <button type="button" class="btn btn-secondary sm-practice-btn" data-qb="${subject.linkedQuestionBankId || subject.id}">
                <i data-lucide="pen-tool"></i> Practice MCQs
              </button>
              <button type="button" class="btn btn-secondary sm-ai-btn" data-subject-name="${subject.name}">
                <i data-lucide="bot"></i> Ask AI Tutor
              </button>
            </div>
          </div>
        </header>

        <!-- Recommended Textbooks (if any) -->
        ${subject.recommendedTextbooks && subject.recommendedTextbooks.length > 0 ? `
          <section class="sm-textbooks-card">
            <h3 class="sm-section-heading">
              <i data-lucide="book-marked"></i> Recommended Standard Textbooks & Reference Works
            </h3>
            <ul class="sm-textbook-list">
              ${subject.recommendedTextbooks.map(tb => `
                <li class="sm-textbook-item">
                  <i data-lucide="bookmark"></i>
                  <span>${tb}</span>
                </li>
              `).join('')}
            </ul>
          </section>
        ` : ''}

        <!-- Syllabus Units & Chapters -->
        <section class="sm-syllabus-section">
          <div class="sm-syllabus-section-header">
            <h2 class="sm-section-heading-lg">
              <i data-lucide="list-tree"></i> Units & Chapters Curriculum Breakdown
            </h2>
            <span class="sm-syllabus-subtitle">Select any chapter below to begin comprehensive study</span>
          </div>

          <div class="sm-units-stack">
            ${(subject.units || []).map(unit => {
              return `
                <div class="sm-unit-box" id="unit-${unit.id}">
                  <div class="sm-unit-box-header">
                    <div class="sm-unit-badge">Unit ${unit.unitNumber}</div>
                    <h3 class="sm-unit-box-title">${unit.title}</h3>
                  </div>
                  ${unit.overview ? `<p class="sm-unit-box-overview">${unit.overview}</p>` : ''}

                  <div class="sm-chapters-grid">
                    ${(unit.chapters || []).map(ch => {
                      const isChDone = Boolean(progress[ch.id]);
                      return `
                        <div class="sm-chapter-card ${isChDone ? 'completed' : ''}">
                          <div class="sm-chapter-card-top">
                            <div class="sm-chapter-num-badge">Chapter ${ch.chapterNumber}</div>
                            ${isChDone ? '<span class="sm-ch-status done"><i data-lucide="check"></i> Completed</span>' : '<span class="sm-ch-status pending"><i data-lucide="clock"></i> ' + (ch.readingTimeMin || 30) + ' min</span>'}
                          </div>
                          <h4 class="sm-chapter-card-title">${ch.title}</h4>
                          <p class="sm-chapter-card-summary">${ch.shortSummary || ''}</p>
                          ${ch.keyTerms && ch.keyTerms.length ? `
                            <div class="sm-chapter-tags">
                              ${ch.keyTerms.slice(0, 4).map(term => `<span class="sm-tag">${term}</span>`).join('')}
                            </div>
                          ` : ''}
                          <div class="sm-chapter-card-footer">
                            <button type="button" class="btn btn-sm btn-primary sm-read-chapter-btn" data-subject="${subject.id}" data-chapter="${ch.id}">
                              Read Chapter <i data-lucide="arrow-right"></i>
                            </button>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;

    attachSubjectPageListeners(subject);

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (_) {}
  }

  // Attach Subject Page Event Listeners
  function attachSubjectPageListeners(subject) {
    document.querySelectorAll('.sm-back-hub-btn, .sm-back-hub-link').forEach(btn => {
      btn.addEventListener('click', () => {
        renderHub();
        if (window.history && typeof window.history.pushState === 'function') {
          try {
            window.history.pushState(null, '', '#study-material');
          } catch (_) {}
        }
      });
    });

    document.querySelectorAll('.sm-start-reading-btn, .sm-read-chapter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const subId = btn.getAttribute('data-subject');
        const chId = btn.getAttribute('data-chapter');
        openChapter(subId, chId);
      });
    });

    document.querySelectorAll('.sm-practice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const qbId = btn.getAttribute('data-qb');
        if (window.switchView) {
          window.switchView('questionBank', qbId);
        }
      });
    });

    document.querySelectorAll('.sm-ai-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const subName = btn.getAttribute('data-subject-name');
        if (window.switchView) {
          window.switchView('askAi');
          setTimeout(() => {
            const aiInput = document.getElementById('aiChatInput') || document.querySelector('.ai-chat-input');
            if (aiInput) {
              aiInput.value = `Can you provide a detailed postgraduate explanation of core mechanisms in ${subName}?`;
              aiInput.focus();
            }
          }, 300);
        }
      });
    });
  }

  // Open Chapter in Reader Mode
  function openChapter(subjectId, chapterId) {
    const container = document.getElementById('view-study-material');
    if (!container) return;

    const info = getChapterInfo(subjectId, chapterId);
    if (!info) {
      renderHub();
      return;
    }

    currentSubjectId = info.subject.id;
    currentChapterId = info.chapter.id;

    // Track in recents
    addRecent(info.subject.id, info.chapter.id, info.chapter.title);

    // Update URL hash
    if (window.history && typeof window.history.pushState === 'function') {
      try {
        const targetHash = `#study-material/${info.subject.id}/${info.chapter.id}`;
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', targetHash);
        }
      } catch (_) {}
    }

    const progress = getProgress();
    const isCompleted = Boolean(progress[info.chapter.id]);
    const bookmarks = getBookmarks();
    const isBookmarked = bookmarks.some(b => b.chapterId === info.chapter.id);
    const subjectPct = getSubjectProgressPct(info.subject);

    // Find Previous and Next chapters
    let allChapters = [];
    info.subject.units.forEach(u => {
      (u.chapters || []).forEach(c => {
        allChapters.push({ chapter: c, unit: u });
      });
    });
    const currentIndex = allChapters.findIndex(item => item.chapter.id === info.chapter.id);
    const prevItem = currentIndex > 0 ? allChapters[currentIndex - 1] : null;
    const nextItem = currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1] : null;

    // Retrieve or synthesize rich chapter content
    let chapterData = (window.BIOBUDDY_STUDY_MATERIAL_CHAPTERS || {})[info.chapter.id];
    if (!chapterData) {
      chapterData = synthesizePostgraduateChapter(info.subject, info.unit, info.chapter);
    }

    container.innerHTML = `
      <div class="sm-container">
        <div class="sm-reader-layout">
          <!-- Left Sidebar Syllabus Accordion -->
          <aside class="sm-reader-sidebar">
            <div style="display:flex; gap:0.5rem; margin-bottom:1rem;">
              <button type="button" class="btn btn-sm btn-secondary sm-back-subject-btn" data-subject="${info.subject.id}" style="flex:1;">
                &larr; Subject
              </button>
              <button type="button" class="btn btn-sm btn-secondary sm-back-hub-btn" style="flex:1;">
                All 24
              </button>
            </div>
            <div style="margin-bottom:1rem;">
              <span class="sm-subject-cat-tag">${info.subject.category}</span>
              <h2 class="sm-sidebar-subject-title">${info.subject.name}</h2>
              <div class="sm-subject-stats" style="margin-bottom:0.35rem;">
                <span>${subjectPct}% Completed</span>
                <span>${allChapters.length} Chapters</span>
              </div>
              <div class="sm-progress-bar-bg" style="margin-bottom:0;">
                <div class="sm-progress-bar-fill" style="width:${subjectPct}%;"></div>
              </div>
            </div>

            <!-- Units & Chapters Tree -->
            <div class="sm-syllabus-tree">
              ${info.subject.units.map(unit => `
                <div class="sm-unit-group">
                  <div class="sm-unit-header">
                    <span>Unit ${unit.unitNumber}: ${unit.title}</span>
                  </div>
                  <div class="sm-unit-chapters">
                    ${(unit.chapters || []).map(ch => {
                      const active = ch.id === info.chapter.id ? 'active' : '';
                      const checked = progress[ch.id] ? 'checked' : '';
                      return `
                        <a href="javascript:void(0)" class="sm-chapter-link ${active}" data-subject="${info.subject.id}" data-chapter="${ch.id}">
                          <span class="sm-chapter-check ${checked}"><i data-lucide="check"></i></span>
                          <span style="flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ch.chapterNumber}. ${ch.title}</span>
                        </a>
                      `;
                    }).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </aside>

          <!-- Main Reading Workspace -->
          <main class="sm-reader-main">
            <!-- Reader Action Toolbar -->
            <div class="sm-reader-toolbar">
              <div style="display:flex; align-items:center; gap:0.5rem; font-size:0.85rem; color:var(--text-muted); flex-wrap:wrap;">
                <a href="javascript:void(0)" class="sm-back-hub-link" style="color:var(--color-primary); text-decoration:none; font-weight:700;">Study Material</a>
                <span>&rsaquo;</span>
                <a href="javascript:void(0)" class="sm-back-subject-link" data-subject="${info.subject.id}" style="color:var(--color-primary); text-decoration:none; font-weight:700;">${info.subject.name}</a>
                <span>&rsaquo;</span>
                <span>Unit ${info.unit.unitNumber}</span>
              </div>

              <div class="sm-reader-actions">
                <button type="button" class="sm-btn-tool ${isBookmarked ? 'bookmarked' : ''}" id="smBookmarkBtn">
                  <i data-lucide="bookmark"></i>
                  <span>${isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
                </button>
                <button type="button" class="sm-btn-tool ${isCompleted ? 'completed' : ''}" id="smCompleteBtn">
                  <i data-lucide="check-circle-2"></i>
                  <span>${isCompleted ? 'Completed' : 'Mark Complete'}</span>
                </button>
                <button type="button" class="sm-btn-tool" id="smPrintBtn" title="Print Academic Notes">
                  <i data-lucide="printer"></i>
                  <span>Print</span>
                </button>
                <button type="button" class="sm-btn-tool" id="smPracticeChapterBtn" title="Practice Subject MCQs">
                  <i data-lucide="pen-tool"></i>
                  <span>MCQs</span>
                </button>
                <button type="button" class="sm-btn-tool" id="smAskAiChapterBtn" title="Ask AI about this Chapter">
                  <i data-lucide="bot"></i>
                  <span>Ask AI</span>
                </button>
              </div>
            </div>

            <!-- Chapter Header -->
            <div class="sm-chapter-meta">
              <span>Unit ${info.unit.unitNumber} &bull; Chapter ${info.chapter.chapterNumber}</span>
              <span>&bull;</span>
              <span>${info.chapter.readingTimeMin || 30} Min Read</span>
            </div>
            <h1 class="sm-chapter-title">${info.chapter.title}</h1>

            <!-- Learning Objectives Box -->
            <div class="sm-learning-objectives-box">
              <h4 class="sm-objectives-title"><i data-lucide="target"></i> Postgraduate Learning Objectives</h4>
              <ul>
                ${(chapterData.learningObjectives || [
                  `Analyze the fundamental molecular and physiological principles of ${info.chapter.title}.`,
                  `Evaluate key catalytic enzymes, regulatory genes, and thermodynamic parameters governing this mechanism.`,
                  `Examine standard experimental methodologies and laboratory protocols applied in biotechnology research.`,
                  `Solve higher-order analytical and competitive examination problems (GATE Life Sciences, CSIR NET).`
                ]).map(obj => `<li>${obj}</li>`).join('')}
              </ul>
            </div>

            <!-- Chapter Body Content -->
            <div class="sm-chapter-body" id="smChapterBody">
              ${chapterData.contentHtml}
            </div>

            <!-- Bottom Chapter Paging -->
            <nav class="sm-chapter-pager" aria-label="Chapter Pagination">
              ${prevItem ? `
                <a href="javascript:void(0)" class="sm-pager-btn sm-prev-chapter-btn" data-subject="${info.subject.id}" data-chapter="${prevItem.chapter.id}">
                  &larr; Previous: ${prevItem.chapter.chapterNumber}. ${prevItem.chapter.title}
                </a>
              ` : `<div></div>`}
              ${nextItem ? `
                <a href="javascript:void(0)" class="sm-pager-btn sm-next-chapter-btn" data-subject="${info.subject.id}" data-chapter="${nextItem.chapter.id}">
                  Next: ${nextItem.chapter.chapterNumber}. ${nextItem.chapter.title} &rarr;
                </a>
              ` : `<div></div>`}
            </nav>
          </main>
        </div>
      </div>
    `;

    // Attach Reader Event Listeners
    attachReaderListeners(info);

    // Render Math via KaTeX / Scientific Renderer
    const chapterBodyEl = document.getElementById('smChapterBody');
    if (chapterBodyEl && window.BioBuddyScientific && typeof window.BioBuddyScientific.renderElement === 'function') {
      try {
        window.BioBuddyScientific.renderElement(chapterBodyEl);
      } catch (_) {}
    }

    // Trigger icon rendering
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    // Scroll reader to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Synthesizes a structured postgraduate chapter if not in the custom long-form registry
  function synthesizePostgraduateChapter(subject, unit, chapter) {
    const keyTerms = chapter.keyTerms || ['Molecular thermodynamics', 'Catalytic kinetics', 'Allosteric regulation', 'Experimental validation'];
    return {
      id: chapter.id,
      subjectId: subject.id,
      unitId: unit.id,
      chapterNumber: chapter.chapterNumber,
      title: chapter.title,
      readingTimeMin: chapter.readingTimeMin || 30,
      learningObjectives: [
        `Understand the fundamental postgraduate principles of ${chapter.title} in ${subject.name}.`,
        `Examine the molecular kinetics, regulatory cascades, and enzyme cofactors involved.`,
        `Evaluate standard laboratory protocols, experimental instrumentation, and practical troubleshooting matrices.`,
        `Master university MSc examination questions and competitive GATE/CSIR NET numerical problems.`
      ],
      contentHtml: `
        <section class="sm-section">
          <h3>1. Scientific Background &amp; Theoretical Overview</h3>
          <p>${chapter.shortSummary || `Detailed academic investigation into the molecular and physical mechanisms of ${chapter.title}. This module forms a fundamental pillar of the ${subject.name} postgraduate curriculum.`}</p>
          <p>In modern biotechnology and translational life sciences, rigorous comprehension of ${chapter.title} is required to manipulate biological systems at the macromolecular level, optimize bioprocess yields, and troubleshoot unexpected experimental anomalies in academic and industrial laboratories.</p>
        </section>

        <section class="sm-section">
          <h3>2. Key Terminology &amp; Molecular Nomenclature</h3>
          <div class="sm-table-container">
            <table class="sm-academic-table">
              <thead>
                <tr>
                  <th>Academic Term</th>
                  <th>Biochemical / Biophysical Definition</th>
                  <th>Physiological Significance</th>
                </tr>
              </thead>
              <tbody>
                ${keyTerms.map(term => `
                  <tr>
                    <td><strong>${term}</strong></td>
                    <td>Specific macromolecular factor or thermodynamic property governing ${chapter.title}.</td>
                    <td>Essential for catalytic rate enhancement, substrate fidelity, or signal integration.</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="sm-section">
          <h3>3. Biochemical Mechanisms &amp; Regulatory Logic</h3>
          <p>The catalytic and regulatory pathways in ${chapter.title} operate through coordinated multi-protein assemblies and energetic state transitions. Molecular interactions are stabilized by non-covalent hydrogen bonding, hydrophobic interactions, salt bridges, and coordinated divalent metal cations (such as \\(\\text{Mg}^{2+}\\), \\(\\text{Zn}^{2+}\\), or \\(\\text{Ca}^{2+}\\)).</p>
          <div class="sm-math-display">
            \\[ \\Delta G = \\Delta G^{\\circ\\prime} + RT \\ln \\left( \\frac{[\\text{Products}]}{[\\text{Reactants}]} \\right) \\]
          </div>
          <p>Allosteric modulators and reversible post-translational modifications (phosphorylation, ubiquitination, acetylation) fine-tune enzymatic flux to maintain cellular homeostasis without futile energetic dissipation.</p>
        </section>

        <section class="sm-section">
          <h3>4. Step-by-Step Experimental Principles &amp; Laboratory Protocol</h3>
          <p>When investigating ${chapter.title} in the wet laboratory, researchers adhere to rigorous quality control standards and reproducible analytical protocols:</p>
          <ol class="sm-step-list">
            <li><strong>Sample Preparation &amp; Extraction:</strong> Lyse cellular biomass in isotonic, protease-inhibited lysis buffer at 4°C to prevent artifactual enzymatic degradation.</li>
            <li><strong>Fractionation &amp; Purification:</strong> Resolve target macromolecules via differential centrifugation, chromatographic separation (affinity, size-exclusion, or ion-exchange), and quantify via spectrophotometry (Beer-Lambert law).</li>
            <li><strong>Assay Execution:</strong> Monitor reaction kinetics under continuous temperature control (37°C / 25°C), measuring absorbance, fluorescence polarization, or chemiluminescence.</li>
            <li><strong>Quantitative Error Analysis:</strong> Calculate mean rates, standard error of the mean (SEM), and perform Student's t-test or One-Way ANOVA across biological triplicates.</li>
          </ol>
        </section>

        <section class="sm-section">
          <h3>5. Applications in Biotechnology &amp; Industry</h3>
          <ul>
            <li><strong>Biopharmaceutical Manufacturing:</strong> Strain engineering, recombinant expression yield optimization, and critical quality attribute (CQA) control.</li>
            <li><strong>Clinical Diagnostics:</strong> High-sensitivity molecular biomarkers, fluorogenic probes, and rapid point-of-care analytical biosensors.</li>
            <li><strong>Industrial Bioprocessing:</strong> Continuous enzymatic bioreactors, immobilization matrices, and high-efficiency downstream purification trains.</li>
          </ul>
        </section>

        <section class="sm-section sm-exam-section">
          <h3>6. Competitive Examination Practice (GATE XL &amp; CSIR NET)</h3>
          <div class="sm-exam-box">
            <div class="sm-exam-question">
              <strong>Question 1:</strong> Which of the following statements regarding the molecular regulation of ${chapter.title} is scientifically accurate?
            </div>
            <div class="sm-exam-options">
              <ol type="A">
                <li>Rate-limiting steps are characterized by highly reversible reactions operating near thermodynamic equilibrium (\\(\\Delta G \\approx 0\\)).</li>
                <li>Allosteric feedback inhibition generally occurs at the committed step of the biosynthetic pathway to prevent metabolite accumulation.</li>
                <li>Divalent metal cations act solely as passive counter-ions without participating in transition state stabilization.</li>
                <li>Post-translational phosphorylation always causes conformational inactivation of the target enzyme.</li>
              </ol>
            </div>
            <div class="sm-exam-answer">
              <strong>Correct Answer: B. Allosteric feedback inhibition generally occurs at the committed step of the biosynthetic pathway</strong><br>
              <em>Academic Rationale:</em> Committed regulatory steps in metabolic and signaling pathways are catalyzed by allosteric enzymes operating with large negative free energy changes (\\(\\Delta G \\ll 0\\)). End-product feedback inhibition at these committed steps ensures that energetic intermediates are conserved and toxic accumulation is prevented.
            </div>
          </div>
        </section>

        <section class="sm-section sm-references-section">
          <h3>7. Authoritative Academic References</h3>
          <ul class="sm-reference-list">
            ${(subject.recommendedTextbooks || [
              "Molecular Biology of the Cell (Alberts et al., 7th Ed.)",
              "Lehninger Principles of Biochemistry (Nelson & Cox, 8th Ed.)",
              "Principles of Gene Manipulation and Genomics (Primrose & Twyman)"
            ]).map(ref => `<li>${ref}</li>`).join('')}
            <li>National Center for Biotechnology Information (NCBI) Bookshelf &amp; PubMed Central Academic Compendium.</li>
          </ul>
        </section>
      `
    };
  }

  // Attach Reader Listeners
  function attachReaderListeners(info) {
    // Back to hub buttons
    document.querySelectorAll('.sm-back-hub-btn, .sm-back-hub-link').forEach(btn => {
      btn.addEventListener('click', () => {
        renderHub();
        if (window.history && typeof window.history.pushState === 'function') {
          try {
            window.history.pushState(null, '', '#study-material');
          } catch (_) {}
        }
      });
    });

    // Back to subject buttons
    document.querySelectorAll('.sm-back-subject-btn, .sm-back-subject-link').forEach(btn => {
      btn.addEventListener('click', () => {
        const subId = btn.getAttribute('data-subject') || info.subject.id;
        openSubject(subId);
      });
    });

    // Sidebar chapter links
    document.querySelectorAll('.sm-chapter-link').forEach(link => {
      link.addEventListener('click', () => {
        const subId = link.getAttribute('data-subject');
        const chId = link.getAttribute('data-chapter');
        openChapter(subId, chId);
      });
    });

    // Prev / Next chapter buttons
    const prevBtn = document.querySelector('.sm-prev-chapter-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const subId = prevBtn.getAttribute('data-subject');
        const chId = prevBtn.getAttribute('data-chapter');
        openChapter(subId, chId);
      });
    }

    const nextBtn = document.querySelector('.sm-next-chapter-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const subId = nextBtn.getAttribute('data-subject');
        const chId = nextBtn.getAttribute('data-chapter');
        openChapter(subId, chId);
      });
    }

    // Bookmark button
    const bookmarkBtn = document.getElementById('smBookmarkBtn');
    if (bookmarkBtn) {
      bookmarkBtn.addEventListener('click', () => {
        let bookmarks = getBookmarks();
        const exists = bookmarks.some(b => b.chapterId === info.chapter.id);
        if (exists) {
          bookmarks = bookmarks.filter(b => b.chapterId !== info.chapter.id);
          bookmarkBtn.classList.remove('bookmarked');
          bookmarkBtn.querySelector('span').textContent = 'Bookmark';
          if (window.showToast) window.showToast('Bookmark removed', 'info');
        } else {
          bookmarks.push({
            subjectId: info.subject.id,
            chapterId: info.chapter.id,
            title: info.chapter.title,
            timestamp: Date.now()
          });
          bookmarkBtn.classList.add('bookmarked');
          bookmarkBtn.querySelector('span').textContent = 'Bookmarked';
          if (window.showToast) window.showToast('Chapter saved to bookmarks', 'success');
        }
        saveBookmarks(bookmarks);
      });
    }

    // Mark Complete button
    const completeBtn = document.getElementById('smCompleteBtn');
    if (completeBtn) {
      completeBtn.addEventListener('click', () => {
        let progress = getProgress();
        const isDone = Boolean(progress[info.chapter.id]);
        if (isDone) {
          delete progress[info.chapter.id];
          completeBtn.classList.remove('completed');
          completeBtn.querySelector('span').textContent = 'Mark Complete';
          if (window.showToast) window.showToast('Marked as unread', 'info');
        } else {
          progress[info.chapter.id] = true;
          completeBtn.classList.add('completed');
          completeBtn.querySelector('span').textContent = 'Completed';
          if (window.showToast) window.showToast('Chapter marked as completed! (+25 XP)', 'success');
          if (window.BioBuddyGamification && typeof window.BioBuddyGamification.awardXP === 'function') {
            window.BioBuddyGamification.awardXP(25, 'Completed Study Material Chapter');
          }
        }
        saveProgress(progress);
      });
    }

    // Print button
    const printBtn = document.getElementById('smPrintBtn');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        window.print();
      });
    }

    // Practice Chapter MCQs button
    const practiceBtn = document.getElementById('smPracticeChapterBtn');
    if (practiceBtn) {
      practiceBtn.addEventListener('click', () => {
        if (window.switchView) {
          window.switchView('questionBank', info.subject.linkedQuestionBankId || info.subject.id);
        }
      });
    }

    // Ask AI Tutor button
    const askAiBtn = document.getElementById('smAskAiChapterBtn');
    if (askAiBtn) {
      askAiBtn.addEventListener('click', () => {
        if (window.switchView) {
          window.switchView('askAi');
          setTimeout(() => {
            const aiInput = document.getElementById('aiChatInput') || document.querySelector('.ai-chat-input');
            if (aiInput) {
              aiInput.value = `Can you explain the key mechanisms and postgraduate exam concepts for "${info.chapter.title}" in ${info.subject.name}?`;
              aiInput.focus();
            }
          }, 300);
        }
      });
    }
  }

  // Public Interface
  window.BioBuddyStudyMaterial = {
    renderHub,
    renderSubjectPage,
    openSubject,
    openChapter,
    init: function () {
      // Check if hash points to study material
      const hash = window.location.hash || '';
      if (hash.startsWith('#study-material')) {
        const parts = hash.replace('#study-material', '').split('/').filter(Boolean);
        if (parts.length >= 2) {
          openChapter(parts[0], parts[1]);
        } else if (parts.length === 1) {
          openSubject(parts[0]);
        } else {
          renderHub();
        }
      }
    }
  };

})();
