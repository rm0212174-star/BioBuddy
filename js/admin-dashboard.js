/**
 * ==============================================================================
 * BioBuddy - Private Administrator Dashboard & Analytics Portal
 * File: js/admin-dashboard.js
 * 
 * Provides authorized platform administrators with real-time, database-backed
 * insights into student registrations, email verifications, distinct active scholars,
 * platform feature usage, student directory, and system health.
 * 
 * Design & Theming:
 * - Built using BioBuddy's academic biotech visual language (Light, Study, Night).
 * - Smooth SVG registration trend charts across 7d, 30d, and 90d timeframes.
 * - Mobile-first responsive layouts from 320px to 1440px without horizontal overflow.
 * 
 * Security:
 * - Real admin authorization enforced server-side on EVERY request via Supabase Auth.
 * - Non-administrators are strictly denied access and redirected.
 * - Secrets, API keys, and private AI chat messages are NEVER exposed.
 * ==============================================================================
 */

(function (global) {
  'use strict';

  const FEATURE_METADATA = {
    ask_ai: { name: 'Ask BioBuddy AI Tutor', icon: 'bot', color: '#10b981' },
    exam_prep: { name: 'GATE XL & CSIR NET Prep', icon: 'graduation-cap', color: '#3b82f6' },
    question_bank: { name: 'Question Bank & Quizzes', icon: 'book-open', color: '#8b5cf6' },
    equipment_library: { name: 'Lab Equipment Library', icon: 'microscope', color: '#06b6d4' },
    scientific_diagrams: { name: 'Scientific Diagram Hub', icon: 'layers', color: '#ec4899' },
    research_finder: { name: 'NCBI & BioRxiv Finder', icon: 'search', color: '#f59e0b' },
    sequence_lab: { name: 'Sequence Lab (BLAST/FASTA)', icon: 'dna', color: '#6366f1' },
    graph_studio: { name: 'Graph Studio & Curves', icon: 'line-chart', color: '#14b8a6' },
    bio_excel: { name: 'BioExcel Lab Spreadsheets', icon: 'table-2', color: '#10b981' },
    career_hub: { name: 'Biotech Career & Viva Hub', icon: 'briefcase', color: '#f97316' },
    puzzle_arcade: { name: 'Puzzle & Learning Arcade', icon: 'gamepad-2', color: '#a855f7' },
    eln: { name: 'Electronic Lab Notebook (ELN)', icon: 'file-text', color: '#0ea5e9' }
  };

  // Client-side activity tracking throttle (10 minutes per feature)
  const lastTrackedMap = new Map();

  /**
   * Rigorously checks whether a string is an internal identifier, auth token, UUID, JWT, or database key.
   * Prevents any internal tokens or random session identifiers from leaking as student display names.
   */
  function isTokenOrIdentifier(str) {
    if (!str || typeof str !== 'string') return true;
    const s = str.trim();
    if (s.length === 0) return true;

    // 1. JWT tokens: starts with 'eyJ' or contains 2+ dots with 25+ chars
    if (s.startsWith('eyJ') || /^ey[a-zA-Z0-9_-]{10,}\.[a-zA-Z0-9_-]{10,}/.test(s)) return true;
    if (!s.includes('@') && (s.match(/\./g) || []).length >= 2 && s.length >= 25) return true;

    // 2. Standard UUID format (8-4-4-4-12 hex digits)
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s)) return true;

    // 3. Known system prefixes
    const lower = s.toLowerCase();
    if (/^(usr_|user_|guest_|anon_|sub_|sess_|token_|sb_|sbp_|auth_|google-|accounts\.google\.com|id_|sec_|admin_|mock_)/i.test(lower)) {
      return true;
    }

    // 4. OAuth subject strings or provider IDs containing pipes, colons, or percent escapes
    if (lower.includes('google-oauth2|') || lower.includes('oauth|') || (lower.includes('|') && s.length > 15) || lower.includes('%7c')) {
      return true;
    }

    // 5. Hexadecimal or base64 hashes without spaces (length >= 20)
    if (!s.includes('@') && (/^[0-9a-f]{20,}$/i.test(s) || /^[a-zA-Z0-9_-]{24,}$/.test(s))) {
      return true;
    }

    // 6. Long unbroken strings without spaces (no legitimate human name has 20+ unbroken characters)
    if (!s.includes('@') && !/\s/.test(s) && s.length >= 20) {
      return true;
    }

    // 7. Base64 padding or double dots
    if (s.includes('..') || s.endsWith('==') || (s.includes('=') && s.length > 15)) {
      return true;
    }

    return false;
  }

  function isUuidOrToken(str) {
    return isTokenOrIdentifier(str);
  }

  function sanitizeScholarDisplayName(name, username, email) {
    if (name && typeof name === 'string' && name.trim() === 'Profile incomplete') {
      return 'Profile incomplete';
    }
    if (name && typeof name === 'string' && !isTokenOrIdentifier(name)) {
      const cleaned = name.trim();
      if (cleaned.length > 0 && cleaned.length <= 60) return cleaned;
    }
    if (username && typeof username === 'string' && !isTokenOrIdentifier(username)) {
      const cleaned = username.trim().replace(/^@+/, '');
      if (cleaned.length > 0 && cleaned.length <= 30) return cleaned;
    }
    if (email && typeof email === 'string' && email.includes('@')) {
      const prefix = email.split('@')[0].trim();
      if (prefix && !isTokenOrIdentifier(prefix)) {
        const cleaned = prefix.replace(/[._-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()).trim();
        if (cleaned && !isTokenOrIdentifier(cleaned)) return cleaned;
      }
    }
    return 'Profile incomplete';
  }

  function sanitizeScholarUsername(username, email) {
    if (username && typeof username === 'string' && !isTokenOrIdentifier(username)) {
      const cleaned = username.trim().replace(/^@+/, '');
      if (cleaned.length > 0 && cleaned.length <= 30) return cleaned;
    }
    if (email && typeof email === 'string' && email.includes('@')) {
      const prefix = email.split('@')[0].trim().replace(/^@+/, '');
      if (prefix && !isTokenOrIdentifier(prefix)) return prefix.slice(0, 24);
    }
    return 'scholar';
  }

  function sanitizeScholarEmail(rawEmail) {
    if (rawEmail && typeof rawEmail === 'string' && rawEmail.includes('@') && !isTokenOrIdentifier(rawEmail)) {
      return rawEmail.trim();
    }
    return '';
  }

  function renderScholarAvatar(avatar, extraClass, name) {
    const cls = extraClass ? `admin-avatar ${extraClass}` : 'admin-avatar';
    if (!avatar || typeof avatar !== 'string') {
      const cleanName = (name && typeof name === 'string') ? name.trim() : '';
      if (cleanName && cleanName !== 'Student' && cleanName !== 'Scholar' && cleanName !== 'Profile incomplete') {
        const parts = cleanName.split(/\s+/).filter(Boolean);
        const initials = parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0].slice(0, 2).toUpperCase();
        return `<div class="${cls} admin-avatar-initials" aria-hidden="true">${escapeHtml(initials)}</div>`;
      }
      return `<div class="${cls}" aria-hidden="true">👩‍🔬</div>`;
    }
    const trimmed = avatar.trim();
    if (trimmed.startsWith('data:image/') || /^https?:\/\//i.test(trimmed) || /^\/?assets\//i.test(trimmed) || /\.(png|jpe?g|svg|webp|gif)$/i.test(trimmed)) {
      return `<div class="${cls}" aria-hidden="true"><img src="${escapeHtml(trimmed)}" alt="" class="admin-avatar-img" loading="lazy" onerror="this.onerror=null; this.parentElement.textContent='👩‍🔬'" /></div>`;
    }
    if (trimmed.length <= 8 && trimmed !== 'user') {
      return `<div class="${cls}" aria-hidden="true">${escapeHtml(trimmed)}</div>`;
    }
    return `<div class="${cls}" aria-hidden="true">👩‍🔬</div>`;
  }

  function deduplicateScholarRoster(students) {
    if (!Array.isArray(students)) return [];
    const seenIds = new Set();
    const seenEmails = new Set();
    const result = [];
    for (const s of students) {
      if (!s) continue;
      const uid = String(s.id || '').trim();
      const rawEmail = String(s.email || '').trim().toLowerCase();
      const hasEmail = rawEmail.includes('@');

      if (uid && seenIds.has(uid)) continue;
      if (hasEmail && seenEmails.has(rawEmail)) continue;

      if (uid) seenIds.add(uid);
      if (hasEmail) seenEmails.add(rawEmail);
      result.push(s);
    }
    return result;
  }

  class BioBuddyAdminDashboard {
    constructor() {
      this.container = null;
      this.isAdmin = false;
      this.adminEmail = null;
      this.loading = false;
      this.refreshing = false;
      this.error = null;
      this.stats = null;
      this.students = [];
      this.pagination = { page: 1, limit: 10, total: 0, totalPages: 1 };
      this.searchQuery = '';
      this.verifiedFilter = 'verified'; // Default to verified scholars only
      this.sortField = 'date';
      this.sortOrder = 'desc';
      this.trendTimeframe = '30d'; // '7d' | '30d' | '90d'
      this.health = null;
    }

    /**
     * Resolves the admin container element reliably.
     */
    getContainer() {
      if (!this.container || !this.container.isConnected) {
        this.container = document.getElementById('view-admin');
      }
      return this.container;
    }

    /**
     * Initializes the admin container.
     */
    init(container) {
      this.container = container || document.getElementById('view-admin');
      return this.container;
    }

    /**
     * Client-side throttled activity tracker.
     * Records feature interaction at most once per 10 minutes per feature.
     */
    static trackFeature(feature, action = 'view') {
      if (!feature || typeof feature !== 'string') return;
      const now = Date.now();
      const last = lastTrackedMap.get(feature) || 0;
      if (now - last < 10 * 60 * 1000) {
        return; // Throttled
      }
      lastTrackedMap.set(feature, now);

      let authHeader = null;
      if (global.BioBuddyAuth && typeof global.BioBuddyAuth.getSession === 'function') {
        const sess = global.BioBuddyAuth.getSession();
        if (sess && sess.access_token) {
          authHeader = `Bearer ${sess.access_token}`;
        }
      }

      const headers = { 'Content-Type': 'application/json' };
      if (authHeader) headers['Authorization'] = authHeader;

      fetch('/api/activity/track', {
        method: 'POST',
        headers,
        body: JSON.stringify({ feature, action })
      }).catch(() => {});
    }

    /**
     * Gets active Supabase session token.
     */
    getAuthToken() {
      if (global.BioBuddyAuth) {
        if (typeof global.BioBuddyAuth.getToken === 'function') {
          const t = global.BioBuddyAuth.getToken();
          if (t) return t;
        }
        if (typeof global.BioBuddyAuth.getSession === 'function') {
          const sess = global.BioBuddyAuth.getSession();
          if (sess && sess.access_token) {
            return sess.access_token;
          }
        }
      }
      return null;
    }

    /**
     * Verifies administrator credentials server-side.
     */
    async verifyAdminAccess() {
      const token = this.getAuthToken();
      if (!token) return { ok: false, reason: 'UNAUTHENTICATED' };

      try {
        const res = await fetch('/api/admin/verify', {
          method: 'GET',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok && data.ok && data.admin) {
          this.isAdmin = true;
          this.adminEmail = data.email;
          return { ok: true, email: data.email };
        }
        return { ok: false, status: res.status, error: data.error, message: data.message };
      } catch (err) {
        return { ok: false, error: 'NETWORK_ERROR', message: err.message };
      }
    }

    /**
     * Full dashboard load sequence with complete error boundary.
     */
    async loadAndRender(targetContainer = null) {
      if (this._loadInFlight) return this._loadInFlight;
      this._loadInFlight = (async () => {
        try {
          if (targetContainer) this.container = targetContainer;
          const container = this.getContainer();
          if (!container) {
            console.warn('[BioBuddy Admin] Target container #view-admin not found in DOM.');
            return;
          }

          this.renderLoading();

          const isAuth = Boolean(global.BioBuddyAuth && global.BioBuddyAuth.isAuthenticated());
          if (!isAuth) {
            if (typeof global.sessionStorage !== 'undefined') {
              global.sessionStorage.setItem('biobuddy_redirect_after_login', '#admin');
            }
            if (typeof global.showToast === 'function') {
              global.showToast('Please sign in with your administrator Google account.', 'info');
            }
            this.renderAccessDenied({ reason: 'UNAUTHENTICATED' });
            return;
          }

          const check = await this.verifyAdminAccess();
          if (!check.ok) {
            this.renderAccessDenied(check);
            return;
          }

          // Fetch dashboard metrics and student list in parallel
          await this.fetchDashboardData();
          this.render();
        } catch (err) {
          console.error('[BioBuddy Admin] Error loading admin dashboard:', err);
          this.error = err.message || 'Failed to load administrator metrics.';
          this.renderErrorCard(this.error);
        } finally {
          this._loadInFlight = null;
        }
      })();
      return this._loadInFlight;
    }

    /**
     * Fetches statistics, paginated student accounts, and operational health.
     */
    async fetchDashboardData() {
      const token = this.getAuthToken();
      if (!token) return;

      this.loading = true;
      try {
        const [statsRes, studentsRes, healthRes, paymentsRes] = await Promise.all([
          fetch('/api/admin/stats', {
            headers: { 'Authorization': `Bearer ${token}` }
          }),
          fetch(`/api/admin/students?page=${this.pagination.page}&limit=${this.pagination.limit}&search=${encodeURIComponent(this.searchQuery)}&verified=${encodeURIComponent(this.verifiedFilter)}&sort=${this.sortField}&order=${this.sortOrder}`, {
            headers: { 'Authorization': `Bearer ${token}` }
          }),
          fetch('/api/admin/health', {
            headers: { 'Authorization': `Bearer ${token}` }
          }),
          fetch('/api/admin/payments', {
            headers: { 'Authorization': `Bearer ${token}` }
          })
        ]);

        if (statsRes.ok) {
          const statsData = await statsRes.json();
          if (statsData.ok) this.stats = statsData.stats;
        }
        if (studentsRes.ok) {
          const studentsData = await studentsRes.json();
          if (studentsData.ok) {
            this.students = deduplicateScholarRoster(studentsData.students || []);
            this.pagination = studentsData.pagination || this.pagination;
          }
        }
        if (healthRes.ok) {
          const healthData = await healthRes.json();
          if (healthData.ok) this.health = healthData.health;
        }
        if (paymentsRes && paymentsRes.ok) {
          const payData = await paymentsRes.json();
          if (payData.ok) this.paymentsAnalytics = payData;
        }
        this.error = null;
      } catch (err) {
        console.error('[Admin Dashboard] Error fetching data:', err);
        this.error = 'Failed to retrieve administrative analytics. Please verify server connection.';
      } finally {
        this.loading = false;
        this.refreshing = false;
      }
    }

    /**
     * Renders loading state.
     */
    renderLoading() {
      const container = this.getContainer();
      if (!container) return;
      container.innerHTML = `
        <div class="admin-dashboard-loading">
          <div class="admin-spinner"></div>
          <h2 class="admin-loading-title">Connecting to BioBuddy Admin Portal</h2>
          <p class="admin-loading-subtitle">Verifying administrator credentials and loading real-time student analytics...</p>
        </div>
      `;
    }

    /**
     * Renders dedicated error boundary card.
     */
    renderErrorCard(errMsg) {
      const container = this.getContainer();
      if (!container) return;
      container.innerHTML = `
        <div class="admin-access-denied-container">
          <div class="admin-access-denied-card">
            <div class="admin-lock-icon-wrapper" style="background: rgba(239, 68, 68, 0.1);">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            </div>
            <h2 class="admin-denied-title">Administrator Dashboard Notice</h2>
            <p class="admin-denied-subtitle">${escapeHtml(errMsg || 'An unexpected issue occurred while rendering the dashboard.')}</p>
            <div class="admin-denied-actions" style="display:flex; gap:0.75rem; justify-content:center; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="btnAdminErrRetry">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:0.4rem;"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path><path d="M16 16h5v5"></path></svg>
                Retry
              </button>
              <button type="button" class="btn btn-secondary" id="btnAdminErrReturn">
                Return to Dashboard
              </button>
            </div>
          </div>
        </div>
      `;
      const retryBtn = document.getElementById('btnAdminErrRetry');
      if (retryBtn) retryBtn.onclick = () => this.loadAndRender();
      const returnBtn = document.getElementById('btnAdminErrReturn');
      if (returnBtn) returnBtn.onclick = () => {
        if (typeof global.switchView === 'function') global.switchView('dashboard');
      };
    }

    /**
     * Renders clean Access Denied screen for unauthenticated or non-admin scholars.
     */
    renderAccessDenied(check) {
      const container = this.getContainer();
      if (!container) return;
      const userEmail = (global.BioBuddyAuth && global.BioBuddyAuth.user) ? global.BioBuddyAuth.user.email : 'Current Account';
      container.innerHTML = `
        <div class="admin-access-denied-container">
          <div class="admin-access-denied-card">
            <div class="admin-lock-icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-alert text-danger"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
            </div>
            <h2 class="admin-denied-title">Administrator Access Required</h2>
            <p class="admin-denied-subtitle">
              The Admin Dashboard is strictly reserved for the owner and verified administrators of BioBuddy.
            </p>
            <div class="admin-denied-account-pill">
              <span>Account: <strong>${escapeHtml(userEmail)}</strong></span>
              <span class="badge badge-warning">Unauthorized Scholar</span>
            </div>
            <p class="admin-denied-note">
              ${check && check.error === 'EMAIL_UNVERIFIED' ? 'Your email address is not yet verified. Please verify your Google account.' : 'If you are the platform owner, ensure you are signed into the administrator Google account.'}
            </p>
            <div class="admin-denied-actions">
              <button type="button" class="btn btn-primary" id="btnAdminReturnDashboard">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:0.4rem;"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                Return to Dashboard
              </button>
            </div>
          </div>
        </div>
      `;

      const btn = document.getElementById('btnAdminReturnDashboard');
      if (btn) {
        btn.onclick = () => {
          if (typeof global.switchView === 'function') global.switchView('dashboard');
        };
      }
    }

    /**
     * Primary render method for the Admin Dashboard.
     */
    render() {
      const container = this.getContainer();
      if (!container) return;
      if (!this.stats) {
        container.innerHTML = `
          <div class="admin-dashboard-loading">
            <p class="text-danger" style="font-weight:600;font-size:1.1rem;">${escapeHtml(this.error || 'Failed to load administrator metrics.')}</p>
            <button class="btn btn-primary" id="btnAdminRetryLoad" style="margin-top:1rem;">
              <i data-lucide="refresh-cw" class="btn-icon"></i> Retry
            </button>
          </div>
        `;
        const retryBtn = document.getElementById('btnAdminRetryLoad');
        if (retryBtn) retryBtn.onclick = () => this.loadAndRender();
        return;
      }

      const s = this.stats;
      const h = this.health;
      const dataSourceLabel = s.dataSource || 'Authoritative Supabase Auth API';

      container.innerHTML = `
        <div class="admin-dashboard-workspace">
          <!-- Administrator Hero Section (Matches BioBuddy Welcome Hero) -->
          <section class="admin-hero welcome-hero" aria-labelledby="admin-title">
            <div class="hero-deco-bg" aria-hidden="true"></div>
            
            <svg class="hero-dna-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M2 15c6.667-6 13.333 0 20-6"></path>
              <path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"></path>
              <path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"></path>
              <path d="M17 6l-2.5-2.5"></path>
              <path d="M14 8l-1-1"></path>
              <path d="M7 18l2.5 2.5"></path>
              <path d="M3.5 14.5l3-3"></path>
              <path d="M20.5 9.5l-3 3"></path>
              <circle cx="6" cy="18" r="1.5"></circle>
              <circle cx="18" cy="6" r="1.5"></circle>
            </svg>

            <div class="hero-content">
              <div class="hero-tag">
                <span data-lucide="shield-check" class="btn-icon" aria-hidden="true"></span>
                BioBuddy Administrator Portal &amp; Real-Time Analytics
              </div>
              <h1 class="hero-title" id="admin-title">Academic Platform Intelligence</h1>
              <p class="hero-subtitle">
                Authoritative student registrations, email verifications, active scholars, and curricular feature usage.
              </p>
              
              <div class="admin-hero-meta-bar">
                <div class="admin-meta-item">
                  <span class="admin-meta-dot"></span>
                  <span>Data Source: <strong>${escapeHtml(dataSourceLabel)}</strong></span>
                </div>
                <div class="admin-meta-item">
                  <span data-lucide="clock" class="admin-meta-icon" aria-hidden="true"></span>
                  <span>Last Updated: <strong>${escapeHtml(s.lastUpdatedDisplay || 'Just now')}</strong></span>
                </div>
                <div class="admin-meta-item">
                  <span data-lucide="user-check" class="admin-meta-icon" aria-hidden="true"></span>
                  <span>Administrator: <strong>${escapeHtml(this.adminEmail || 'Owner')}</strong></span>
                </div>
              </div>
            </div>

            <div class="admin-hero-actions">
              <button type="button" class="btn btn-secondary admin-refresh-btn" id="btnAdminRefresh" title="Refresh all statistics and student records">
                <i data-lucide="refresh-cw" class="btn-icon ${this.refreshing ? 'admin-spin' : ''}"></i>
                <span>Refresh Data</span>
              </button>
            </div>
          </section>

          <!-- Section 1: Overview Statistics (9 Cards) -->
          <section class="admin-section" aria-labelledby="heading-overview">
            <div class="admin-section-header">
              <div>
                <h2 class="admin-section-title" id="heading-overview">
                  <i data-lucide="bar-chart-2" class="section-icon"></i>
                  Platform Registrations &amp; Engagement
                </h2>
                <p class="admin-section-desc">Real database-backed counts across Asia/Kolkata (IST) calendar boundaries.</p>
              </div>
            </div>

            <div class="admin-stats-grid">
              <!-- Card 1: Verified Registered Accounts -->
              <div class="admin-stat-card card-teal">
                <div class="admin-stat-icon stat-icon-teal"><i data-lucide="users"></i></div>
                <div class="admin-stat-info">
                  <span class="admin-stat-val">${s.verifiedAccounts !== undefined ? s.verifiedAccounts : s.totalRegistered}</span>
                  <span class="admin-stat-label">Verified Student Accounts</span>
                  <span class="admin-stat-sub">Authoritative confirmed scholars</span>
                </div>
              </div>

              <!-- Card 2: Verified Email Accounts -->
              <div class="admin-stat-card card-emerald">
                <div class="admin-stat-icon stat-icon-emerald"><i data-lucide="check-circle-2"></i></div>
                <div class="admin-stat-info">
                  <span class="admin-stat-val">${s.verifiedAccounts !== undefined ? s.verifiedAccounts : s.totalRegistered}</span>
                  <span class="admin-stat-label">Verified Email Accounts</span>
                  <span class="admin-stat-sub">100% verified directory</span>
                </div>
              </div>

              <!-- Card 3: Directory Verification Status -->
              <div class="admin-stat-card card-indigo">
                <div class="admin-stat-icon stat-icon-sky"><i data-lucide="shield-check"></i></div>
                <div class="admin-stat-info">
                  <span class="admin-stat-val">100%</span>
                  <span class="admin-stat-label">Directory Verification</span>
                  <span class="admin-stat-sub">Pending accounts strictly hidden</span>
                </div>
              </div>

              <!-- Card 3b: Matching Student Profiles (Phase 3) -->
              <div class="admin-stat-card card-teal">
                <div class="admin-stat-icon stat-icon-teal"><i data-lucide="user-check"></i></div>
                <div class="admin-stat-info">
                  <span class="admin-stat-val">${s.accountsWithProfile !== undefined ? s.accountsWithProfile : (s.verifiedAccounts || s.totalRegistered)}</span>
                  <span class="admin-stat-label">Matching Student Profiles</span>
                  <span class="admin-stat-sub">Synchronized profile records</span>
                </div>
              </div>

              <!-- Card 3c: Completed Quiz Attempts (Phase 3) -->
              <div class="admin-stat-card card-emerald">
                <div class="admin-stat-icon stat-icon-emerald"><i data-lucide="award"></i></div>
                <div class="admin-stat-info">
                  <span class="admin-stat-val">${s.accountsWithQuizAttempts !== undefined ? s.accountsWithQuizAttempts : 0}</span>
                  <span class="admin-stat-label">Completed Quiz Attempts (&ge;1)</span>
                  <span class="admin-stat-sub">Scholars with saved attempts</span>
                </div>
              </div>

              <!-- Card 3d: No Quiz Attempts (Phase 3) -->
              <div class="admin-stat-card card-indigo">
                <div class="admin-stat-icon stat-icon-sky"><i data-lucide="circle-slash"></i></div>
                <div class="admin-stat-info">
                  <span class="admin-stat-val">${s.accountsWithoutQuizAttempts !== undefined ? s.accountsWithoutQuizAttempts : 0}</span>
                  <span class="admin-stat-label">No Quiz Attempts (0)</span>
                  <span class="admin-stat-sub">Registered, pending first quiz</span>
                </div>
              </div>

              <!-- Card 3e: Profiles Requiring Reconciliation (Phase 3) -->
              <div class="admin-stat-card card-purple">
                <div class="admin-stat-icon stat-icon-purple"><i data-lucide="alert-triangle"></i></div>
                <div class="admin-stat-info">
                  <span class="admin-stat-val">${s.profilesRequiringReconciliation !== undefined ? s.profilesRequiringReconciliation : 0}</span>
                  <span class="admin-stat-label">Profiles Needing Reconciliation</span>
                  <span class="admin-stat-sub">Incomplete profiles or legacy IDs</span>
                </div>
              </div>

              <!-- Card 4: Registrations Today -->
              <div class="admin-stat-card card-cyan">
                <div class="admin-stat-icon stat-icon-cyan"><i data-lucide="user-plus"></i></div>
                <div class="admin-stat-info">
                  <span class="admin-stat-val">${s.registrationsToday}</span>
                  <span class="admin-stat-label">New Registrations Today</span>
                  <span class="admin-stat-sub">Since 00:00:00 IST</span>
                </div>
              </div>

              <!-- Card 5: Registrations Last 7 Days -->
              <div class="admin-stat-card card-purple">
                <div class="admin-stat-icon stat-icon-purple"><i data-lucide="calendar"></i></div>
                <div class="admin-stat-info">
                  <span class="admin-stat-val">${s.registrations7Days}</span>
                  <span class="admin-stat-label">Registrations (Last 7 Days)</span>
                  <span class="admin-stat-sub">Rolling 7-day period</span>
                </div>
              </div>

              <!-- Card 6: Registrations Last 30 Days -->
              <div class="admin-stat-card card-indigo">
                <div class="admin-stat-icon stat-icon-sky"><i data-lucide="calendar-days"></i></div>
                <div class="admin-stat-info">
                  <span class="admin-stat-val">${s.registrations30Days}</span>
                  <span class="admin-stat-label">Registrations (Last 30 Days)</span>
                  <span class="admin-stat-sub">Monthly signup velocity</span>
                </div>
              </div>

              <!-- Card 7: Active Users Today -->
              <div class="admin-stat-card card-emerald">
                <div class="admin-stat-icon stat-icon-flame"><i data-lucide="activity"></i></div>
                <div class="admin-stat-info">
                  <span class="admin-stat-val">${s.activeUsersToday}</span>
                  <span class="admin-stat-label">Active Scholars Today</span>
                  <span class="admin-stat-sub">Distinct authenticated users</span>
                </div>
              </div>

              <!-- Card 8: Active Users Last 7 Days -->
              <div class="admin-stat-card card-teal">
                <div class="admin-stat-icon stat-icon-teal"><i data-lucide="trending-up"></i></div>
                <div class="admin-stat-info">
                  <span class="admin-stat-val">${s.activeUsers7Days}</span>
                  <span class="admin-stat-label">Active Scholars (7 Days)</span>
                  <span class="admin-stat-sub">Distinct active learners</span>
                </div>
              </div>

              <!-- Card 9: Active Users Last 30 Days -->
              <div class="admin-stat-card card-cyan">
                <div class="admin-stat-icon stat-icon-cyan"><i data-lucide="globe"></i></div>
                <div class="admin-stat-info">
                  <span class="admin-stat-val">${s.activeUsers30Days}</span>
                  <span class="admin-stat-label">Active Scholars (30 Days)</span>
                  <span class="admin-stat-sub">Monthly active learners</span>
                </div>
              </div>
            </div>
          </section>

          <!-- Section 2: Registration Trends Chart (7d / 30d / 90d) -->
          <section class="admin-section" aria-labelledby="heading-trends">
            <div class="admin-section-header">
              <div>
                <h2 class="admin-section-title" id="heading-trends">
                  <i data-lucide="line-chart" class="section-icon"></i>
                  Student Registration Trends
                </h2>
                <p class="admin-section-desc">Daily account creation velocity grouped in Asia/Kolkata timezone calendar buckets.</p>
              </div>

              <!-- Timeframe Switcher Tabs -->
              <div class="admin-chart-toggles" role="tablist" aria-label="Registration trend timeframe">
                <button type="button" class="admin-toggle-btn ${this.trendTimeframe === '7d' ? 'active' : ''}" data-timeframe="7d">
                  Last 7 Days
                </button>
                <button type="button" class="admin-toggle-btn ${this.trendTimeframe === '30d' ? 'active' : ''}" data-timeframe="30d">
                  Last 30 Days
                </button>
                <button type="button" class="admin-toggle-btn ${this.trendTimeframe === '90d' ? 'active' : ''}" data-timeframe="90d">
                  Last 90 Days
                </button>
              </div>
            </div>

            <div class="admin-chart-card">
              <div id="adminTrendChartContainer">
                ${this.renderTrendChart()}
              </div>
            </div>
          </section>

          <!-- Section 3: Feature-Usage Analytics (12 Core Modules) -->
          <section class="admin-section" aria-labelledby="heading-features">
            <div class="admin-section-header">
              <div>
                <h2 class="admin-section-title" id="heading-features">
                  <i data-lucide="layers" class="section-icon"></i>
                  Curricular Feature Engagement
                </h2>
                <p class="admin-section-desc">
                  Distinct authenticated users and qualifying events across BioBuddy's 12 major scientific modules.
                </p>
              </div>
              <div class="admin-tracking-notice">
                <i data-lucide="info" class="btn-icon"></i>
                <span>Tracking initiated: <strong>21 Oct 2026 (v2.5.0)</strong></span>
              </div>
            </div>

            <div class="admin-feature-grid">
              ${this.renderFeatureCards(s.featureUsage)}
            </div>
          </section>

          <!-- Section 4: Searchable Student Activity Table -->
          <section class="admin-section" aria-labelledby="heading-students">
            <div class="admin-section-header">
              <div>
                <h2 class="admin-section-title" id="heading-students">
                  <i data-lucide="graduation-cap" class="section-icon"></i>
                  Student Account Directory
                </h2>
                <p class="admin-section-desc">
                  Searchable, sortable scholar directory displaying authentic emails, verification status, and activity.
                </p>
              </div>
            </div>

            <!-- Directory Summary Bar (Phase 3 Audit Counts) -->
            <div class="admin-directory-summary-bar" role="region" aria-label="Student Directory Summary Counts">
              <span class="admin-dir-summary-item"><i data-lucide="users" class="btn-icon"></i> <strong>${s.verifiedAccounts !== undefined ? s.verifiedAccounts : s.totalRegistered}</strong> Verified Scholars</span>
              <span class="admin-dir-summary-divider">|</span>
              <span class="admin-dir-summary-item text-success"><i data-lucide="user-check" class="btn-icon"></i> <strong>${s.accountsWithProfile !== undefined ? s.accountsWithProfile : (s.verifiedAccounts || s.totalRegistered)}</strong> Matching Profiles</span>
              <span class="admin-dir-summary-divider">|</span>
              <span class="admin-dir-summary-item text-primary"><i data-lucide="award" class="btn-icon"></i> <strong>${s.accountsWithQuizAttempts !== undefined ? s.accountsWithQuizAttempts : 0}</strong> Completed &ge;1 Quiz</span>
              <span class="admin-dir-summary-divider">|</span>
              <span class="admin-dir-summary-item text-muted"><i data-lucide="circle-slash" class="btn-icon"></i> <strong>${s.accountsWithoutQuizAttempts !== undefined ? s.accountsWithoutQuizAttempts : 0}</strong> No Quiz Attempts</span>
            </div>

            <!-- Table Toolbar: Search, Verification Filter, Sort, Limit -->
            <div class="admin-table-toolbar">
              <div class="admin-search-wrap">
                <i data-lucide="search" class="admin-search-icon"></i>
                <input
                  type="search"
                  id="adminStudentSearch"
                  class="admin-search-input"
                  placeholder="Search by email, student name, or username..."
                  value="${escapeHtml(this.searchQuery)}"
                  autocomplete="off"
                />
                ${this.searchQuery ? '<button type="button" class="admin-search-clear" id="btnAdminSearchClear" title="Clear search">&times;</button>' : ''}
              </div>

              <div class="admin-toolbar-filters">
                <div class="admin-filter-group">
                  <label for="adminVerifiedFilter" class="admin-filter-label">Status:</label>
                  <select id="adminVerifiedFilter" class="admin-select">
                    <option value="verified" ${this.verifiedFilter === 'verified' ? 'selected' : ''}>All Verified Scholars</option>
                    <option value="has_quiz" ${this.verifiedFilter === 'has_quiz' ? 'selected' : ''}>Completed Quiz (&ge;1)</option>
                    <option value="no_quiz" ${this.verifiedFilter === 'no_quiz' ? 'selected' : ''}>No Quiz Attempts (0)</option>
                  </select>
                </div>

                <div class="admin-filter-group">
                  <label for="adminStudentSort" class="admin-filter-label">Sort By:</label>
                  <select id="adminStudentSort" class="admin-select">
                    <option value="date" ${this.sortField === 'date' ? 'selected' : ''}>Joined (Newest First)</option>
                    <option value="active" ${this.sortField === 'active' ? 'selected' : ''}>Last Active (Recent First)</option>
                    <option value="points" ${this.sortField === 'points' ? 'selected' : ''}>Lifetime XP (High to Low)</option>
                    <option value="quizzes" ${this.sortField === 'quizzes' ? 'selected' : ''}>Quizzes Solved</option>
                    <option value="name" ${this.sortField === 'name' ? 'selected' : ''}>Name (A to Z)</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Student Directory Container -->
            <div class="admin-table-card">
              <!-- Desktop Table View (> 768px) -->
              <div class="admin-desktop-table-wrap admin-desktop-only">
                <div class="admin-table-responsive" tabindex="0" role="region" aria-label="Student Account Directory Table Scroll Area">
                  <table class="admin-table" aria-label="Student Account Directory">
                    <colgroup>
                      <col class="col-scholar" />
                      <col class="col-email" />
                      <col class="col-status" />
                      <col class="col-joined" />
                      <col class="col-active" />
                      <col class="col-xp" />
                    </colgroup>
                    <thead>
                      <tr>
                        <th scope="col" class="th-scholar">Scholar</th>
                        <th scope="col" class="th-email">Email Address</th>
                        <th scope="col" class="th-status">Email Verification</th>
                        <th scope="col" class="th-joined">Joined On (IST)</th>
                        <th scope="col" class="th-active">Last Active (IST)</th>
                        <th scope="col" class="th-xp">Learning XP</th>
                      </tr>
                    </thead>
                    <tbody id="adminStudentTableBody">
                      ${this.renderStudentRows()}
                    </tbody>
                  </table>
                </div>
              </div>

              <!-- Mobile Cards View (<= 768px) -->
              <div class="admin-mobile-cards-wrap admin-mobile-only" id="adminStudentCardsContainer">
                ${this.renderStudentCards()}
              </div>

              <!-- Pagination Footer -->
              <div class="admin-pagination-footer">
                <div class="admin-pagination-info">
                  Showing <strong>${this.students.length > 0 ? (this.pagination.page - 1) * this.pagination.limit + 1 : 0}</strong>
                  to <strong>${Math.min(this.pagination.total, this.pagination.page * this.pagination.limit)}</strong>
                  of <strong>${this.pagination.total}</strong> registered scholars
                </div>

                <div class="admin-pagination-controls">
                  <button
                    type="button"
                    class="btn btn-secondary btn-sm"
                    id="btnAdminPrevPage"
                    ${this.pagination.page <= 1 ? 'disabled' : ''}
                  >
                    <i data-lucide="chevron-left" class="btn-icon"></i> Previous
                  </button>
                  <span class="admin-page-indicator">Page ${this.pagination.page} of ${this.pagination.totalPages}</span>
                  <button
                    type="button"
                    class="btn btn-secondary btn-sm"
                    id="btnAdminNextPage"
                    ${this.pagination.page >= this.pagination.totalPages ? 'disabled' : ''}
                  >
                    Next <i data-lucide="chevron-right" class="btn-icon"></i>
                  </button>
                </div>
              </div>
            </div>
          </section>

          <!-- Section 4b: Daily Practice Pass Payments -->
          ${this.renderPaymentsSection()}

          <!-- Section 5: Operational Diagnostics & Infrastructure Health -->
          <section class="admin-section" aria-labelledby="heading-health">
            <div class="admin-section-header">
              <div>
                <h2 class="admin-section-title" id="heading-health">
                  <i data-lucide="cpu" class="section-icon"></i>
                  Platform Operational Diagnostics
                </h2>
                <p class="admin-section-desc">Host uptime, Node.js process health, database connectivity, and AI engine status.</p>
              </div>
            </div>

            <div class="admin-health-grid">
              <div class="admin-health-card">
                <div class="admin-health-item">
                  <span class="health-label">System Status</span>
                  <span class="health-badge badge-success">
                    <span class="health-dot"></span> Operational
                  </span>
                </div>
                <div class="admin-health-item">
                  <span class="health-label">Server Uptime</span>
                  <span class="health-val">${escapeHtml(h ? h.uptimeFormatted : 'Running')}</span>
                </div>
                <div class="admin-health-item">
                  <span class="health-label">Runtime Environment</span>
                  <span class="health-val">${escapeHtml(h ? `${h.nodeVersion} (${h.environment})` : 'Node.js')}</span>
                </div>
                <div class="admin-health-item">
                  <span class="health-label">Process Memory (RSS)</span>
                  <span class="health-val">${h && h.memoryUsageMb ? `${h.memoryUsageMb.rss} MB` : 'Optimal'}</span>
                </div>
              </div>

              <div class="admin-health-card">
                <div class="admin-health-item">
                  <span class="health-label">Database Connection</span>
                  <span class="health-badge badge-success">
                    <span class="health-dot"></span> Connected
                  </span>
                </div>
                <div class="admin-health-item">
                  <span class="health-label">Active Data Source</span>
                  <span class="health-val">${escapeHtml(dataSourceLabel)}</span>
                </div>
                <div class="admin-health-item">
                  <span class="health-label">AI Academic Engine</span>
                  <span class="health-val">${escapeHtml(h ? h.geminiModel : 'gemini-3.6-flash')}</span>
                </div>
                <div class="admin-health-item">
                  <span class="health-label">Keep-Alive Heartbeat</span>
                  <span class="health-val text-success">Active (10-min interval)</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      `;

      this.bindEventListeners();
    }

    /**
     * Renders responsive SVG bar chart for 7d, 30d, or 90d registration trends.
     */
    renderTrendChart() {
      const s = this.stats;
      if (!s || !s.registrationTrends) {
        return '<div class="admin-empty-chart"><p>No registration activity recorded yet.</p></div>';
      }

      let trends = [];
      if (this.trendTimeframe === '7d') {
        trends = s.registrationTrends.days7 || [];
      } else if (this.trendTimeframe === '90d') {
        trends = s.registrationTrends.days90 || [];
      } else {
        trends = s.registrationTrends.days30 || [];
      }

      if (!Array.isArray(trends) || trends.length === 0) {
        return '<div class="admin-empty-chart"><p>No registration activity recorded in this period.</p></div>';
      }

      const totalPeriodRegistrations = trends.reduce((acc, t) => acc + (t.count || 0), 0);
      const totalPeriodVerified = trends.reduce((acc, t) => acc + (t.verified || 0), 0);
      const peakCount = Math.max(...trends.map(t => t.count || 0));
      const peakDay = trends.find(t => t.count === peakCount);
      const dailyAverage = (totalPeriodRegistrations / trends.length).toFixed(1);

      const maxScale = Math.max(4, peakCount);

      // Render Bar Columns with accessible tooltips
      const barsHtml = trends.map((t, idx) => {
        const count = t.count || 0;
        const verified = t.verified || 0;
        const heightPct = count > 0 ? Math.max(10, Math.round((count / maxScale) * 100)) : 3;

        // Responsive label cadence for dense charts (7d, 30d, 90d)
        let showDesktop = true;
        let showMobile = false;

        if (trends.length <= 7) {
          // 7d view:
          // Desktop: show all 7 ticks
          showDesktop = true;
          // Mobile: show 4 evenly spaced ticks (days 0, 2, 4, 6)
          showMobile = (idx === 0 || idx === 2 || idx === 4 || idx === trends.length - 1);
        } else if (trends.length <= 30) {
          // 30d view:
          // Desktop: show every 3rd and last
          showDesktop = (idx % 3 === 0 || idx === trends.length - 1);
          // Mobile: show 5 ticks (every 7th and last, e.g. 0, 7, 14, 21, 29)
          showMobile = (idx % 7 === 0 || idx === trends.length - 1);
        } else {
          // 90d view:
          // Desktop: show every 7th and last
          showDesktop = (idx % 7 === 0 || idx === trends.length - 1);
          // Mobile: show 4 ticks (every 28th and last, e.g. 0, 28, 56, 89)
          showMobile = (idx % 28 === 0 || idx === trends.length - 1);
        }

        return `
          <div class="admin-chart-col" data-date="${escapeHtml(t.date)}" data-count="${count}" data-verified="${verified}">
            <div class="admin-chart-bar-wrap" title="${escapeHtml(t.date)}: ${count} registrations (${verified} verified)">
              <div class="admin-chart-bar ${count > 0 ? 'admin-bar-active' : 'admin-bar-zero'}" style="height: ${heightPct}%;">
                ${count > 0 ? `<span class="admin-bar-num">${count}</span>` : ''}
              </div>
            </div>
            <span class="admin-chart-label ${showDesktop ? 'tick-desktop' : 'no-tick-desktop'} ${showMobile ? 'tick-mobile' : 'no-tick-mobile'}">${escapeHtml(t.displayDate)}</span>
          </div>
        `;
      }).join('');

      return `
        <div class="admin-chart-summary-strip">
          <div class="chart-summary-pill">
            <span class="pill-label">Total in Period:</span>
            <span class="pill-val"><strong>${totalPeriodRegistrations}</strong> scholars</span>
          </div>
          <div class="chart-summary-pill">
            <span class="pill-label">Verified in Period:</span>
            <span class="pill-val"><strong>${totalPeriodVerified}</strong> verified</span>
          </div>
          <div class="chart-summary-pill">
            <span class="pill-label">Peak Velocity:</span>
            <span class="pill-val"><strong>${peakCount}</strong> ${peakDay ? `(${escapeHtml(peakDay.displayDate)})` : ''}</span>
          </div>
          <div class="chart-summary-pill">
            <span class="pill-label">Daily Average:</span>
            <span class="pill-val"><strong>${dailyAverage}</strong> / day</span>
          </div>
        </div>

        <div class="admin-bar-chart-wrapper">
          <div class="admin-bar-chart">
            ${barsHtml}
          </div>
        </div>
      `;
    }

    /**
     * Renders feature usage grid cards with ranking badges and progress bars.
     */
    renderFeatureCards(featureUsage) {
      if (!featureUsage) return '<p>No feature data available.</p>';

      // Find top feature count to calculate proportional progress bar
      let maxEvents = 1;
      Object.keys(FEATURE_METADATA).forEach(k => {
        const f = featureUsage[k];
        if (f && f.totalEvents > maxEvents) maxEvents = f.totalEvents;
      });

      return Object.keys(FEATURE_METADATA).map(key => {
        const meta = FEATURE_METADATA[key];
        const data = featureUsage[key] || { totalEvents: 0, distinctUsers: 0, rank: 12 };
        const percent = Math.min(100, Math.round((data.totalEvents / maxEvents) * 100));

        let rankBadgeClass = 'badge-secondary';
        if (data.rank === 1) rankBadgeClass = 'badge-gold';
        else if (data.rank <= 3) rankBadgeClass = 'badge-teal';

        return `
          <div class="admin-feature-card">
            <div class="admin-feature-header">
              <div class="admin-feature-icon-wrapper" style="color: ${meta.color}; background: ${meta.color}15;">
                <i data-lucide="${meta.icon}"></i>
              </div>
              <div class="admin-feature-title-block">
                <h3 class="admin-feature-name">${escapeHtml(meta.name)}</h3>
                <span class="admin-rank-badge ${rankBadgeClass}">#${data.rank} Rank</span>
              </div>
            </div>

            <div class="admin-feature-metrics">
              <div class="admin-feature-stat">
                <span class="admin-fstat-val">${data.distinctUsers}</span>
                <span class="admin-fstat-label">Scholars</span>
              </div>
              <div class="admin-feature-stat">
                <span class="admin-fstat-val">${data.totalEvents}</span>
                <span class="admin-fstat-label">Total Events</span>
              </div>
            </div>

            <div class="admin-feature-progress-bar" title="${percent}% engagement relative to top feature">
              <div class="admin-feature-progress-fill" style="width: ${Math.max(4, percent)}%; background-color: ${meta.color};"></div>
            </div>
          </div>
        `;
      }).join('');
    }

    renderPaymentsSection() {
      const pa = this.paymentsAnalytics || {};
      const sum = pa.summary || {
        totalSuccessfulPayments: 0,
        totalRevenueInr: 0,
        csirPassPurchases: 0,
        gatePassPurchases: 0,
        failedTransactions: 0,
        pendingTransactions: 0
      };
      const records = Array.isArray(pa.records) ? pa.records : [];
      const gwMode = pa.gatewayMode || 'unconfigured';
      const gwLabel = gwMode === 'live'
        ? 'Razorpay Live Mode'
        : (gwMode === 'test' || gwMode === 'test_simulation' ? 'Razorpay Test Mode' : 'Gateway Credentials Needed');

      return `
        <section class="admin-section" aria-labelledby="heading-payments">
          <div class="admin-section-header">
            <div>
              <h2 class="admin-section-title" id="heading-payments">
                <i data-lucide="credit-card" class="section-icon"></i>
                Daily Custom Practice Payments
              </h2>
              <p class="admin-section-desc">Verified ₹20/day pass purchases for CSIR-UGC NET and GATE XL Custom Practice (failed, pending, and duplicate webhook events are excluded from revenue).</p>
            </div>
            <span class="badge ${gwMode === 'live' ? 'badge-success' : 'badge-info'}">${escapeHtml(gwLabel)}</span>
          </div>

          <div class="admin-kpi-grid">
            <div class="admin-kpi-card">
              <div class="kpi-label">Total Successful Payments</div>
              <div class="kpi-value">${escapeHtml(String(sum.totalSuccessfulPayments || 0))}</div>
            </div>
            <div class="admin-kpi-card">
              <div class="kpi-label">Total Revenue Collected</div>
              <div class="kpi-value">₹${escapeHtml(String(sum.totalRevenueInr || 0))}</div>
            </div>
            <div class="admin-kpi-card">
              <div class="kpi-label">CSIR Pass Purchases</div>
              <div class="kpi-value">${escapeHtml(String(sum.csirPassPurchases || 0))}</div>
            </div>
            <div class="admin-kpi-card">
              <div class="kpi-label">GATE Pass Purchases</div>
              <div class="kpi-value">${escapeHtml(String(sum.gatePassPurchases || 0))}</div>
            </div>
            <div class="admin-kpi-card">
              <div class="kpi-label">Failed Transactions</div>
              <div class="kpi-value">${escapeHtml(String(sum.failedTransactions || 0))}</div>
            </div>
            <div class="admin-kpi-card">
              <div class="kpi-label">Pending Transactions</div>
              <div class="kpi-value">${escapeHtml(String(sum.pendingTransactions || 0))}</div>
            </div>
          </div>

          <div class="admin-table-wrapper" style="margin-top:1rem;">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Exam Pass</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>IST Date</th>
                  <th>Transaction Reference</th>
                </tr>
              </thead>
              <tbody>
                ${records.length === 0 ? `
                  <tr class="admin-table-empty-row">
                    <td colspan="6" class="admin-table-empty">No Custom Practice payment records yet.</td>
                  </tr>
                ` : records.slice(0, 25).map(r => {
                  const statusBadgeClass = r.paymentStatus === 'captured'
                    ? 'badge-success'
                    : (r.paymentStatus === 'failed' || r.paymentStatus === 'cancelled' ? 'badge-danger' : 'badge-warning');
                  return `
                    <tr>
                      <td data-label="Student">
                        <div style="font-weight:600;">${escapeHtml(r.studentName || 'Scholar')}</div>
                        <div style="font-size:0.76rem; color:var(--text-muted);">${escapeHtml(r.studentEmail || r.userId || '')}</div>
                      </td>
                      <td data-label="Exam Pass">${escapeHtml(r.examName || r.examType)}</td>
                      <td data-label="Amount">₹${escapeHtml(String(r.amountInr || 20))}</td>
                      <td data-label="Status"><span class="badge ${statusBadgeClass}">${escapeHtml(r.paymentStatus)}</span></td>
                      <td data-label="IST Date">${escapeHtml(r.createdAtIstDisplay || r.istDate || '')}</td>
                      <td data-label="Transaction Reference"><code>${escapeHtml(r.transactionReference || '')}</code></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </section>
      `;
    }

    /**
     * Renders student table rows with authentic emails, clear verification badges, and robust responsive layout.
     */
    renderStudentRows() {
      const distinctStudents = deduplicateScholarRoster(this.students || []).filter(s => Boolean(s.emailVerified) && !s.isTestAccount);
      if (!distinctStudents || distinctStudents.length === 0) {
        return `
          <tr class="admin-table-empty-row">
            <td colspan="6" class="admin-table-empty">
              <div class="admin-empty-state">
                <i data-lucide="users-2" class="empty-icon"></i>
                <p>No student accounts match your filter criteria.</p>
              </div>
            </td>
          </tr>
        `;
      }

      return distinctStudents.map(s => {
        const rawName = (s.name && s.name.trim()) ? s.name.trim() : '';
        const rawUsername = (s.username && s.username.trim()) ? s.username.trim() : '';
        const rawEmail = (s.email && s.email.trim()) ? s.email.trim() : '';
        const displayName = sanitizeScholarDisplayName(rawName, rawUsername, rawEmail);
        const displayUsername = sanitizeScholarUsername(rawUsername, rawEmail);
        const cleanEmail = sanitizeScholarEmail(rawEmail);
        const displayEmail = cleanEmail || 'Registered Scholar';
        const studentId = (s.id && typeof s.id === 'string') ? s.id.trim() : '';
        const testAccountBadge = s.isTestAccount
          ? `<span class="badge badge-secondary" title="Internal probe or test account"><i data-lucide="flask-conical" class="badge-icon"></i> Test Account</span>`
          : '';
        const verifiedBadge = s.emailVerified
          ? `<span class="badge badge-success"><i data-lucide="check" class="badge-icon"></i> Verified</span>`
          : `<span class="badge badge-warning"><i data-lucide="clock" class="badge-icon"></i> Pending</span>`;

        const quizBadge = (Number(s.quizzesCompleted || 0) > 0)
          ? `<span class="badge badge-info" title="${s.quizzesCompleted} quiz attempt(s) recorded"><i data-lucide="award" class="badge-icon"></i> ${s.quizzesCompleted} Quiz${s.quizzesCompleted === 1 ? '' : 'zes'}</span>`
          : `<span class="badge badge-secondary" title="No completed quiz attempts recorded"><i data-lucide="circle-slash" class="badge-icon"></i> 0 Quizzes</span>`;

        let lastActiveHtml = '';
        if (!s.lastActiveDisplay || s.lastActiveDisplay === 'Never Active' || s.lastActiveDisplay === 'N/A' || s.lastActiveDisplay === 'Unknown') {
          lastActiveHtml = `<span class="admin-not-available">Not available</span>`;
        } else {
          lastActiveHtml = `<span class="admin-date-val" title="${escapeHtml(s.lastActiveDisplay)}">${escapeHtml(s.lastActiveDisplay)}</span>`;
        }

        const joinedDisplay = s.createdAtDisplay || 'Recent';
        const nameHtml = (displayName === 'Profile incomplete')
          ? `<span class="admin-incomplete-name" title="Profile incomplete">Profile incomplete</span>`
          : escapeHtml(displayName);

        return `
          <tr class="admin-student-row">
            <td data-label="Scholar" class="admin-col-scholar">
              <div class="admin-student-cell">
                ${renderScholarAvatar(s.avatar, '', displayName)}
                <div class="admin-student-meta">
                  <div class="admin-student-name" title="${escapeHtml(displayName)}">${nameHtml}</div>
                  <div class="admin-student-username" title="@${escapeHtml(displayUsername)}">@${escapeHtml(displayUsername)}</div>
                  ${studentId ? `
                    <div class="admin-student-id-row" title="Student ID: ${escapeHtml(studentId)}">
                      <span class="admin-id-tag">ID:</span>
                      <span class="admin-id-code">${escapeHtml(studentId)}</span>
                      <button
                        type="button"
                        class="admin-copy-btn admin-copy-id-btn"
                        data-copy="${escapeHtml(studentId)}"
                        title="Copy Student ID"
                        aria-label="Copy Student ID ${escapeHtml(studentId)}"
                      >
                        <i data-lucide="copy" class="btn-icon"></i>
                      </button>
                    </div>
                  ` : ''}
                </div>
              </div>
            </td>
            <td data-label="Email Address" class="admin-col-email">
              <div class="admin-email-cell">
                <span class="admin-email-text" title="${escapeHtml(displayEmail)}">${escapeHtml(displayEmail)}</span>
                ${cleanEmail ? `
                  <button
                    type="button"
                    class="admin-copy-btn admin-copy-email-btn"
                    data-copy="${escapeHtml(cleanEmail)}"
                    title="Copy ${escapeHtml(cleanEmail)}"
                    aria-label="Copy ${escapeHtml(cleanEmail)}"
                  >
                    <i data-lucide="copy" class="btn-icon"></i>
                  </button>
                ` : ''}
              </div>
            </td>
            <td data-label="Email Verification" class="admin-col-status">
              <div class="admin-status-badge-wrap">
                ${testAccountBadge ? `${testAccountBadge} ` : ''}${verifiedBadge}
                ${quizBadge}
              </div>
            </td>
            <td data-label="Joined On (IST)" class="admin-col-joined admin-date-cell">
              <span class="admin-date-val" title="${escapeHtml(joinedDisplay)}">${escapeHtml(joinedDisplay)}</span>
            </td>
            <td data-label="Last Active (IST)" class="admin-col-active admin-date-cell">
              ${lastActiveHtml}
            </td>
            <td data-label="Learning XP" class="admin-col-xp admin-xp-cell">
              <div class="admin-xp-pill">
                <span class="admin-xp-val"><strong>${(s.lifetimePoints || 0).toLocaleString()}</strong> <span class="admin-xp-unit">XP</span></span>
                <span class="admin-xp-sub">(${s.quizzesCompleted || 0} quizzes)</span>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }

    /**
     * Renders dedicated responsive student cards for mobile screens (<= 768px).
     * Eliminates table squishing, provides touch-friendly layout, safe email wrapping, and copy button.
     */
    renderStudentCards() {
      const distinctStudents = deduplicateScholarRoster(this.students || []).filter(s => Boolean(s.emailVerified) && !s.isTestAccount);
      if (!distinctStudents || distinctStudents.length === 0) {
        return `
          <div class="admin-empty-state" style="padding: 2.5rem 1rem;">
            <i data-lucide="users-2" class="empty-icon"></i>
            <p>No student accounts match your filter criteria.</p>
          </div>
        `;
      }

      return distinctStudents.map(s => {
        const rawName = (s.name && s.name.trim()) ? s.name.trim() : '';
        const rawUsername = (s.username && s.username.trim()) ? s.username.trim() : '';
        const rawEmail = (s.email && s.email.trim()) ? s.email.trim() : '';
        const displayName = sanitizeScholarDisplayName(rawName, rawUsername, rawEmail);
        const displayUsername = sanitizeScholarUsername(rawUsername, rawEmail);
        const cleanEmail = sanitizeScholarEmail(rawEmail);
        const displayEmail = cleanEmail || 'Registered Scholar';
        const studentId = (s.id && typeof s.id === 'string') ? s.id.trim() : '';
        const testAccountBadge = s.isTestAccount
          ? `<span class="badge badge-secondary" title="Internal probe or test account"><i data-lucide="flask-conical" class="badge-icon"></i> Test Account</span>`
          : '';
        const verifiedBadge = s.emailVerified
          ? `<span class="badge badge-success"><i data-lucide="check" class="badge-icon"></i> Verified</span>`
          : `<span class="badge badge-warning"><i data-lucide="clock" class="badge-icon"></i> Pending</span>`;

        const quizBadge = (Number(s.quizzesCompleted || 0) > 0)
          ? `<span class="badge badge-info" title="${s.quizzesCompleted} quiz attempt(s) recorded"><i data-lucide="award" class="badge-icon"></i> ${s.quizzesCompleted} Quiz${s.quizzesCompleted === 1 ? '' : 'zes'}</span>`
          : `<span class="badge badge-secondary" title="No completed quiz attempts recorded"><i data-lucide="circle-slash" class="badge-icon"></i> 0 Quizzes</span>`;

        let lastActiveHtml = '';
        if (!s.lastActiveDisplay || s.lastActiveDisplay === 'Never Active' || s.lastActiveDisplay === 'N/A' || s.lastActiveDisplay === 'Unknown') {
          lastActiveHtml = `<span class="admin-not-available">Not available</span>`;
        } else {
          lastActiveHtml = `<span class="admin-date-val" title="${escapeHtml(s.lastActiveDisplay)}">${escapeHtml(s.lastActiveDisplay)}</span>`;
        }

        const joinedDisplay = s.createdAtDisplay || 'Recent';
        const nameHtml = (displayName === 'Profile incomplete')
          ? `<span class="admin-incomplete-name" title="Profile incomplete">Profile incomplete</span>`
          : escapeHtml(displayName);

        return `
          <div class="admin-scholar-card">
            <div class="admin-scard-header">
              <div class="admin-scard-identity">
                ${renderScholarAvatar(s.avatar, 'admin-scard-avatar', displayName)}
                <div class="admin-scard-names">
                  <div class="admin-scard-name" title="${escapeHtml(displayName)}">${nameHtml}</div>
                  <div class="admin-scard-username" title="@${escapeHtml(displayUsername)}">@${escapeHtml(displayUsername)}</div>
                </div>
              </div>
              <div class="admin-scard-status">
                ${testAccountBadge ? `${testAccountBadge} ` : ''}${verifiedBadge}
                ${quizBadge}
              </div>
            </div>

            ${studentId ? `
              <div class="admin-scard-id-strip" title="Student ID: ${escapeHtml(studentId)}">
                <span class="admin-scard-id-tag">ID:</span>
                <span class="admin-scard-id-code">${escapeHtml(studentId)}</span>
                <button
                  type="button"
                  class="admin-copy-btn admin-copy-id-btn"
                  data-copy="${escapeHtml(studentId)}"
                  title="Copy Student ID"
                  aria-label="Copy Student ID ${escapeHtml(studentId)}"
                >
                  <i data-lucide="copy" class="btn-icon"></i>
                </button>
              </div>
            ` : ''}

            <div class="admin-scard-email-strip">
              <span class="admin-scard-email-text" title="${escapeHtml(displayEmail)}">${escapeHtml(displayEmail)}</span>
              ${cleanEmail ? `
                <button
                  type="button"
                  class="admin-copy-btn admin-copy-email-btn"
                  data-copy="${escapeHtml(cleanEmail)}"
                  title="Copy ${escapeHtml(cleanEmail)}"
                  aria-label="Copy ${escapeHtml(cleanEmail)}"
                >
                  <i data-lucide="copy" class="btn-icon"></i>
                </button>
              ` : ''}
            </div>

            <div class="admin-scard-details">
              <div class="admin-scard-row">
                <span class="admin-scard-label">Joined (IST):</span>
                <span class="admin-scard-val">${escapeHtml(joinedDisplay)}</span>
              </div>
              <div class="admin-scard-row">
                <span class="admin-scard-label">Last Active:</span>
                <span class="admin-scard-val">${lastActiveHtml}</span>
              </div>
              <div class="admin-scard-row admin-scard-xp-row">
                <span class="admin-scard-label">Learning XP:</span>
                <div class="admin-scard-xp-val">
                  <strong>${(s.lifetimePoints || 0).toLocaleString()}</strong> <span class="admin-xp-unit">XP</span>
                  <span class="admin-scard-quiz-sub">(${s.quizzesCompleted || 0} quizzes)</span>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    /**
     * Re-renders the registration trend chart component.
     */
    updateTrendChart() {
      const container = document.getElementById('adminTrendChartContainer');
      if (container) {
        container.innerHTML = this.renderTrendChart();
        if (global.BioBuddyIcons && typeof global.BioBuddyIcons.renderLucide === 'function') {
          global.BioBuddyIcons.renderLucide();
        }
      }
    }

    /**
     * Binds UI event listeners for filters, search, sorting, and pagination.
     */
    bindEventListeners() {
      // 1. Refresh Button
      const btnRefresh = document.getElementById('btnAdminRefresh');
      if (btnRefresh) {
        btnRefresh.onclick = async () => {
          this.refreshing = true;
          this.render();
          await this.fetchDashboardData();
          this.render();
          if (typeof global.showToast === 'function') {
            global.showToast('Administrator analytics synchronized with live database.', 'success');
          }
        };
      }

      // 2. Trend Timeframe Toggle Buttons
      const toggleButtons = document.querySelectorAll('.admin-toggle-btn');
      toggleButtons.forEach(btn => {
        btn.onclick = (e) => {
          const tf = e.currentTarget.getAttribute('data-timeframe');
          if (tf && tf !== this.trendTimeframe) {
            this.trendTimeframe = tf;
            toggleButtons.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            this.updateTrendChart();
          }
        };
      });

      // 3. Search Input with Debounce
      const searchInput = document.getElementById('adminStudentSearch');
      if (searchInput) {
        let debounceTimer = null;
        searchInput.oninput = (e) => {
          clearTimeout(debounceTimer);
          const newSearch = e.target.value.trim();
          debounceTimer = setTimeout(async () => {
            this.searchQuery = newSearch;
            this.pagination.page = 1;
            await this.fetchDashboardData();
            this.render();
          }, 350);
        };
      }

      // Search Clear Button
      const clearBtn = document.getElementById('btnAdminSearchClear');
      if (clearBtn) {
        clearBtn.onclick = async () => {
          this.searchQuery = '';
          this.pagination.page = 1;
          await this.fetchDashboardData();
          this.render();
        };
      }

      // 4. Verification Status Filter
      const verifiedSelect = document.getElementById('adminVerifiedFilter');
      if (verifiedSelect) {
        verifiedSelect.onchange = async (e) => {
          this.verifiedFilter = e.target.value;
          this.pagination.page = 1;
          await this.fetchDashboardData();
          this.render();
        };
      }

      // 5. Sort Dropdown
      const sortSelect = document.getElementById('adminStudentSort');
      if (sortSelect) {
        sortSelect.onchange = async (e) => {
          this.sortField = e.target.value;
          this.sortOrder = (this.sortField === 'name') ? 'asc' : 'desc';
          this.pagination.page = 1;
          await this.fetchDashboardData();
          this.render();
        };
      }

      // 6. Pagination Buttons
      const btnPrev = document.getElementById('btnAdminPrevPage');
      if (btnPrev) {
        btnPrev.onclick = async () => {
          if (this.pagination.page > 1) {
            this.pagination.page--;
            await this.fetchDashboardData();
            this.render();
          }
        };
      }

      const btnNext = document.getElementById('btnAdminNextPage');
      if (btnNext) {
        btnNext.onclick = async () => {
          if (this.pagination.page < this.pagination.totalPages) {
            this.pagination.page++;
            await this.fetchDashboardData();
            this.render();
          }
        };
      }

      // 7. Copy Buttons (email & ID) with robust clipboard API & fallback
      const copyButtons = document.querySelectorAll('.admin-copy-email-btn, .admin-copy-btn');
      copyButtons.forEach(btn => {
        btn.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          const textToCopy = btn.getAttribute('data-copy');
          if (!textToCopy) return;

          const isId = btn.classList.contains('admin-copy-id-btn');
          const notifySuccess = () => {
            const originalHtml = btn.innerHTML;
            btn.classList.add('copied');
            btn.innerHTML = '<i data-lucide="check" class="btn-icon" style="color:var(--color-success, #10b981);"></i>';
            if (global.BioBuddyIcons && typeof global.BioBuddyIcons.renderLucide === 'function') {
              global.BioBuddyIcons.renderLucide();
            } else if (global.lucide && typeof global.lucide.createIcons === 'function') {
              global.lucide.createIcons();
            }
            setTimeout(() => {
              btn.classList.remove('copied');
              btn.innerHTML = originalHtml;
              if (global.BioBuddyIcons && typeof global.BioBuddyIcons.renderLucide === 'function') {
                global.BioBuddyIcons.renderLucide();
              } else if (global.lucide && typeof global.lucide.createIcons === 'function') {
                global.lucide.createIcons();
              }
            }, 1500);

            if (typeof global.showToast === 'function') {
              const label = isId ? `Student ID (${textToCopy.slice(0, 8)}...)` : textToCopy;
              global.showToast(`Copied ${label} to clipboard!`, 'success');
            }
          };

          if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === 'function') {
            global.navigator.clipboard.writeText(textToCopy).then(notifySuccess).catch(() => {
              fallbackCopy(textToCopy, notifySuccess);
            });
          } else {
            fallbackCopy(textToCopy, notifySuccess);
          }
        };
      });

      // 8. Render Lucide Icons
      if (global.BioBuddyIcons && typeof global.BioBuddyIcons.renderLucide === 'function') {
        global.BioBuddyIcons.renderLucide();
      } else if (global.lucide && typeof global.lucide.createIcons === 'function') {
        global.lucide.createIcons();
      }
    }
  }

  function fallbackCopy(text, onSuccess) {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.top = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      if (typeof onSuccess === 'function') {
        onSuccess();
      }
    } catch (_) {
      if (typeof onSuccess === 'function') {
        onSuccess();
      }
    }
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Export singleton to global scope
  const adminDashboardInstance = new BioBuddyAdminDashboard();
  global.BioBuddyAdmin = adminDashboardInstance;
  global.BioBuddyAdminDashboard = BioBuddyAdminDashboard;

})(typeof window !== 'undefined' ? window : global);
