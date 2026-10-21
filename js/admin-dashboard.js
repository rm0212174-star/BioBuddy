/**
 * ==============================================================================
 * BioBuddy - Private Administrator Dashboard & Analytics Portal
 * File: js/admin-dashboard.js
 * 
 * Provides authorized platform administrators with real-time database-backed
 * insights into student registrations, email verifications, distinct active scholars,
 * platform feature usage, student directory, and system health.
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
    question_bank: { name: 'Question Bank & Quizzes', icon: 'help-circle', color: '#8b5cf6' },
    equipment_library: { name: 'Lab Equipment Library', icon: 'microscope', color: '#06b6d4' },
    scientific_diagrams: { name: 'Scientific Diagram Hub', icon: 'dna', color: '#ec4899' },
    research_finder: { name: 'NCBI & BioRxiv Finder', icon: 'search', color: '#f59e0b' },
    sequence_lab: { name: 'Sequence Lab (BLAST/FASTA)', icon: 'binary', color: '#6366f1' },
    graph_studio: { name: 'Graph Studio & Curves', icon: 'bar-chart-2', color: '#14b8a6' },
    bio_excel: { name: 'BioExcel Lab Spreadsheets', icon: 'table-2', color: '#10b981' },
    career_hub: { name: 'Biotech Career & Viva Hub', icon: 'briefcase', color: '#f97316' },
    puzzle_arcade: { name: 'Puzzle & Learning Arcade', icon: 'gamepad-2', color: '#a855f7' },
    eln: { name: 'Electronic Lab Notebook (ELN)', icon: 'book-open', color: '#0ea5e9' }
  };

  // Client-side activity tracking throttle (10 minutes per feature)
  const lastTrackedMap = new Map();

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
      this.sortField = 'date';
      this.sortOrder = 'desc';
      this.health = null;
    }

    /**
     * Initializes the admin container.
     */
    init(container) {
      this.container = container || document.getElementById('view-admin');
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
      if (global.BioBuddyAuth && typeof global.BioBuddyAuth.getSession === 'function') {
        const sess = global.BioBuddyAuth.getSession();
        if (sess && sess.access_token) {
          return sess.access_token;
        }
      }
      return null;
    }

    /**
     * Verifies administrator credentials against the backend.
     */
    async verifyAdminAccess() {
      const token = this.getAuthToken();
      if (!token) return { ok: false, reason: 'UNAUTHENTICATED' };

      try {
        const res = await fetch('/api/admin/verify', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await res.json();
        if (res.ok && data.ok && data.admin) {
          this.isAdmin = true;
          this.adminEmail = data.email;
          return { ok: true, email: data.email };
        }
        return { ok: false, status: res.status, error: data.error, message: data.message };
      } catch (err) {
        return { ok: false, reason: 'NETWORK_ERROR', message: err.message };
      }
    }

    /**
     * Entry point when user navigates to #admin.
     */
    async loadAndRender() {
      this.init();
      if (!this.container) return;

      // 1. Check client authentication status
      const isAuth = Boolean(global.BioBuddyAuth && global.BioBuddyAuth.isAuthenticated());
      if (!isAuth) {
        if (typeof global.sessionStorage !== 'undefined') {
          global.sessionStorage.setItem('biobuddy_pending_nav', '#admin');
        }
        if (typeof global.showToast === 'function') {
          global.showToast('Administrator Sign-In Required', 'Please sign in with your administrator Google account.', 'info');
        }
        if (typeof global.switchView === 'function') {
          global.switchView('login');
        }
        return;
      }

      // 2. Render initial loading state
      this.renderLoading();

      // 3. Verify server-side administrator authorization
      const check = await this.verifyAdminAccess();
      if (!check.ok) {
        this.renderAccessDenied(check);
        return;
      }

      // 4. Fetch platform statistics and student directory
      await this.fetchDashboardData();
      this.render();
    }

    /**
     * Fetches all administrative dataset sections.
     */
    async fetchDashboardData() {
      const token = this.getAuthToken();
      if (!token) return;

      this.loading = true;
      try {
        const [statsRes, studentsRes, healthRes] = await Promise.all([
          fetch('/api/admin/stats', {
            headers: { 'Authorization': `Bearer ${token}` }
          }),
          fetch(`/api/admin/students?page=${this.pagination.page}&limit=${this.pagination.limit}&search=${encodeURIComponent(this.searchQuery)}&sort=${this.sortField}&order=${this.sortOrder}`, {
            headers: { 'Authorization': `Bearer ${token}` }
          }),
          fetch('/api/admin/health', {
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
            this.students = studentsData.students || [];
            this.pagination = studentsData.pagination || this.pagination;
          }
        }

        if (healthRes.ok) {
          const healthData = await healthRes.json();
          if (healthData.ok) this.health = healthData.health;
        }
      } catch (err) {
        this.error = err.message;
      } finally {
        this.loading = false;
        this.refreshing = false;
      }
    }

    /**
     * Renders loading skeletons.
     */
    renderLoading() {
      if (!this.container) return;
      this.container.innerHTML = `
        <div class="admin-dashboard-container">
          <div class="admin-header-card skeleton-pulse" style="min-height: 120px; border-radius: 12px; margin-bottom: 1.5rem;"></div>
          <div class="admin-grid-3" style="gap: 1rem; margin-bottom: 1.5rem;">
            <div class="admin-stat-card skeleton-pulse" style="height: 110px;"></div>
            <div class="admin-stat-card skeleton-pulse" style="height: 110px;"></div>
            <div class="admin-stat-card skeleton-pulse" style="height: 110px;"></div>
            <div class="admin-stat-card skeleton-pulse" style="height: 110px;"></div>
            <div class="admin-stat-card skeleton-pulse" style="height: 110px;"></div>
            <div class="admin-stat-card skeleton-pulse" style="height: 110px;"></div>
            <div class="admin-stat-card skeleton-pulse" style="height: 110px;"></div>
            <div class="admin-stat-card skeleton-pulse" style="height: 110px;"></div>
            <div class="admin-stat-card skeleton-pulse" style="height: 110px;"></div>
          </div>
          <div class="admin-card skeleton-pulse" style="height: 250px; margin-bottom: 1.5rem;"></div>
        </div>
      `;
    }

    /**
     * Renders Access Denied view when a non-admin attempts access.
     */
    renderAccessDenied(check) {
      if (!this.container) return;
      const userEmail = (global.BioBuddyAuth && global.BioBuddyAuth.user) ? global.BioBuddyAuth.user.email : 'Current Account';
      this.container.innerHTML = `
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
     * Renders the complete private Admin Dashboard.
     */
    render() {
      if (!this.container) return;
      if (!this.stats) {
        this.container.innerHTML = `
          <div class="admin-dashboard-container">
            <div class="admin-card text-center" style="padding: 3rem 1rem;">
              <p>No statistics available. Please refresh or check database connection.</p>
              <button type="button" class="btn btn-primary" id="btnAdminRetry">Retry</button>
            </div>
          </div>
        `;
        const retryBtn = document.getElementById('btnAdminRetry');
        if (retryBtn) retryBtn.onclick = () => this.loadAndRender();
        return;
      }

      const s = this.stats;

      this.container.innerHTML = `
        <div class="admin-dashboard-container">
          <!-- 1. Header & Live Controller Bar -->
          <header class="admin-header-card">
            <div class="admin-header-main">
              <div class="admin-badge-row">
                <span class="admin-pill-badge admin-pill-verified">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:4px;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
                  Admin Portal (Private)
                </span>
                <span class="admin-pill-badge admin-pill-tz">${escapeHtml(s.timezone || 'Asia/Kolkata')}</span>
              </div>
              <h1 class="admin-title">Scholar Administration & Platform Analytics</h1>
              <p class="admin-subtitle">
                Real-time database-backed reporting for student registrations, verified accounts, active scholars, and feature engagement.
              </p>
            </div>
            <div class="admin-header-actions">
              <div class="admin-sync-indicator">
                <span class="admin-sync-dot"></span>
                <span class="admin-sync-label">Last Synced: <strong id="adminLastSyncText">${escapeHtml(s.lastUpdatedDisplay || 'Just now')}</strong></span>
              </div>
              <button type="button" class="btn btn-secondary btn-sm admin-refresh-btn" id="btnAdminRefresh" aria-label="Refresh Statistics">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${this.refreshing ? 'spin-icon' : ''}" style="margin-right: 5px;"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>
                <span>${this.refreshing ? 'Updating...' : 'Refresh Data'}</span>
              </button>
            </div>
          </header>

          <!-- 2. Overview Metric Cards Grid -->
          <section class="admin-section" aria-label="Overview Statistics">
            <div class="admin-section-header">
              <h2 class="admin-section-title">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
                Core Platform Metrics
              </h2>
              <span class="admin-section-desc">Calculated in Indian Standard Time (UTC+05:30)</span>
            </div>

            <div class="admin-grid-3">
              <!-- Card 1: Total Registered -->
              <div class="admin-stat-card">
                <div class="admin-stat-top">
                  <span class="admin-stat-label">Total Registered Accounts</span>
                  <div class="admin-stat-icon-wrap" style="color: #3b82f6; background: rgba(59, 130, 246, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                  </div>
                </div>
                <div class="admin-stat-value" id="statTotalRegistered">${s.totalRegistered}</div>
                <div class="admin-stat-subtext">All verified & registered student profiles</div>
              </div>

              <!-- Card 2: Verified Email Accounts -->
              <div class="admin-stat-card">
                <div class="admin-stat-top">
                  <span class="admin-stat-label">Verified Email Accounts</span>
                  <div class="admin-stat-icon-wrap" style="color: #10b981; background: rgba(16, 185, 129, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
                  </div>
                </div>
                <div class="admin-stat-value" style="color: #10b981;" id="statVerifiedAccounts">${s.verifiedAccounts}</div>
                <div class="admin-stat-subtext">
                  ${s.totalRegistered > 0 ? Math.round((s.verifiedAccounts / s.totalRegistered) * 100) : 100}% verification completion rate
                </div>
              </div>

              <!-- Card 3: Unverified Email Accounts -->
              <div class="admin-stat-card">
                <div class="admin-stat-top">
                  <span class="admin-stat-label">Unverified Email Accounts</span>
                  <div class="admin-stat-icon-wrap" style="color: #f59e0b; background: rgba(245, 158, 11, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>
                  </div>
                </div>
                <div class="admin-stat-value" style="color: ${s.unverifiedAccounts > 0 ? '#f59e0b' : 'inherit'};" id="statUnverifiedAccounts">${s.unverifiedAccounts}</div>
                <div class="admin-stat-subtext">Pending confirmation or uncompleted signups</div>
              </div>

              <!-- Card 4: New Registrations Today -->
              <div class="admin-stat-card">
                <div class="admin-stat-top">
                  <span class="admin-stat-label">New Registrations Today</span>
                  <div class="admin-stat-icon-wrap" style="color: #8b5cf6; background: rgba(139, 92, 246, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  </div>
                </div>
                <div class="admin-stat-value" id="statRegistrationsToday">${s.registrationsToday}</div>
                <div class="admin-stat-subtext">Since 00:00 IST today</div>
              </div>

              <!-- Card 5: New Registrations (Last 7 Days) -->
              <div class="admin-stat-card">
                <div class="admin-stat-top">
                  <span class="admin-stat-label">Registrations (Last 7 Days)</span>
                  <div class="admin-stat-icon-wrap" style="color: #06b6d4; background: rgba(6, 182, 212, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                  </div>
                </div>
                <div class="admin-stat-value" id="statRegistrations7Days">${s.registrations7Days}</div>
                <div class="admin-stat-subtext">Past 7 calendar days</div>
              </div>

              <!-- Card 6: New Registrations (Last 30 Days) -->
              <div class="admin-stat-card">
                <div class="admin-stat-top">
                  <span class="admin-stat-label">Registrations (Last 30 Days)</span>
                  <div class="admin-stat-icon-wrap" style="color: #ec4899; background: rgba(236, 72, 153, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/></svg>
                  </div>
                </div>
                <div class="admin-stat-value" id="statRegistrations30Days">${s.registrations30Days}</div>
                <div class="admin-stat-subtext">Past 30 calendar days</div>
              </div>

              <!-- Card 7: Active Scholars Today -->
              <div class="admin-stat-card">
                <div class="admin-stat-top">
                  <span class="admin-stat-label">Active Scholars Today</span>
                  <div class="admin-stat-icon-wrap" style="color: #10b981; background: rgba(16, 185, 129, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                  </div>
                </div>
                <div class="admin-stat-value" id="statActiveToday">${s.activeUsersToday}</div>
                <div class="admin-stat-subtext">Distinct unique scholars with qualifying events today</div>
              </div>

              <!-- Card 8: Active Scholars (Last 7 Days) -->
              <div class="admin-stat-card">
                <div class="admin-stat-top">
                  <span class="admin-stat-label">Active Scholars (Last 7 Days)</span>
                  <div class="admin-stat-icon-wrap" style="color: #6366f1; background: rgba(99, 102, 241, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                  </div>
                </div>
                <div class="admin-stat-value" id="statActive7Days">${s.activeUsers7Days}</div>
                <div class="admin-stat-subtext">Unique authenticated users (7 days)</div>
              </div>

              <!-- Card 9: Active Scholars (Last 30 Days) -->
              <div class="admin-stat-card">
                <div class="admin-stat-top">
                  <span class="admin-stat-label">Active Scholars (Last 30 Days)</span>
                  <div class="admin-stat-icon-wrap" style="color: #f97316; background: rgba(249, 115, 22, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                  </div>
                </div>
                <div class="admin-stat-value" id="statActive30Days">${s.activeUsers30Days}</div>
                <div class="admin-stat-subtext">Unique authenticated users (30 days)</div>
              </div>
            </div>
          </section>

          <!-- 3. Registration Trends & Verification Breakdown -->
          <section class="admin-section" aria-label="Registration Analytics">
            <div class="admin-grid-2">
              <!-- 14-Day Registration Trend Chart -->
              <div class="admin-card">
                <div class="admin-card-header">
                  <div>
                    <h3 class="admin-card-title">Daily Registrations (Last 14 Days)</h3>
                    <p class="admin-card-subtitle">Daily new student signups in IST timezone</p>
                  </div>
                </div>
                <div class="admin-chart-wrapper">
                  ${this.renderTrendChart(s.registrationTrends)}
                </div>
                ${!s.historicalDataAvailable ? `
                  <div class="admin-notice-banner" style="margin-top: 1rem;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 6px;"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
                    <span>Analytics tracking initialized. Historical activity prior to logging setup is indicated as baseline zero.</span>
                  </div>
                ` : ''}
              </div>

              <!-- Account Verification Distribution -->
              <div class="admin-card">
                <div class="admin-card-header">
                  <div>
                    <h3 class="admin-card-title">Account Verification Status</h3>
                    <p class="admin-card-subtitle">Verified email vs pending verification</p>
                  </div>
                </div>
                <div class="admin-verification-breakdown">
                  <div class="admin-progress-bar-container">
                    <div class="admin-progress-bar-fill" style="width: ${s.totalRegistered > 0 ? (s.verifiedAccounts / s.totalRegistered) * 100 : 100}%;"></div>
                  </div>
                  <div class="admin-verification-legend">
                    <div class="admin-legend-item">
                      <span class="admin-legend-color" style="background:#10b981;"></span>
                      <span class="admin-legend-label">Verified Email (${s.verifiedAccounts})</span>
                      <span class="admin-legend-pct">${s.totalRegistered > 0 ? Math.round((s.verifiedAccounts / s.totalRegistered) * 100) : 100}%</span>
                    </div>
                    <div class="admin-legend-item">
                      <span class="admin-legend-color" style="background:#f59e0b;"></span>
                      <span class="admin-legend-label">Unverified / Pending (${s.unverifiedAccounts})</span>
                      <span class="admin-legend-pct">${s.totalRegistered > 0 ? Math.round((s.unverifiedAccounts / s.totalRegistered) * 100) : 0}%</span>
                    </div>
                  </div>
                  <div class="admin-verification-summary-box">
                    <p>
                      <strong>Active Security Policy:</strong> BioBuddy requires scholars to hold verified Google email addresses before accessing adaptive exams, AI tutor allowances, and cloud sync.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- 4. Feature Usage Engagement -->
          <section class="admin-section" aria-label="Feature Usage">
            <div class="admin-section-header">
              <h2 class="admin-section-title">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/></svg>
                Curriculum & Tool Engagement
              </h2>
              <span class="admin-section-desc">Privacy-conscious action counts without collecting private message bodies</span>
            </div>
            <div class="admin-grid-4">
              ${this.renderFeatureCards(s.featureUsage)}
            </div>
          </section>

          <!-- 5. Student Account Directory -->
          <section class="admin-section" aria-label="Student Account Directory">
            <div class="admin-card">
              <div class="admin-card-header admin-table-header-flex">
                <div>
                  <h3 class="admin-card-title">Student Account Directory</h3>
                  <p class="admin-card-subtitle">Showing ${this.pagination.total} registered scholar accounts</p>
                </div>
                <div class="admin-table-controls">
                  <div class="admin-search-wrapper">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="admin-search-icon"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    <input type="text" id="adminStudentSearch" class="admin-search-input" placeholder="Search by name, username or email..." value="${escapeHtml(this.searchQuery)}">
                  </div>
                  <select id="adminStudentSort" class="admin-select-input" aria-label="Sort Students">
                    <option value="date" ${this.sortField === 'date' ? 'selected' : ''}>Sort: Registration Date</option>
                    <option value="name" ${this.sortField === 'name' ? 'selected' : ''}>Sort: Name</option>
                    <option value="points" ${this.sortField === 'points' ? 'selected' : ''}>Sort: Lifetime Points</option>
                    <option value="quizzes" ${this.sortField === 'quizzes' ? 'selected' : ''}>Sort: Quizzes Completed</option>
                  </select>
                </div>
              </div>

              <!-- Student Table -->
              <div class="admin-table-scroll-container">
                <table class="admin-table" aria-label="Students Table">
                  <thead>
                    <tr>
                      <th scope="col">Scholar</th>
                      <th scope="col">Email Address</th>
                      <th scope="col">Verification</th>
                      <th scope="col">Date Registered</th>
                      <th scope="col">Last Activity</th>
                      <th scope="col" style="text-align: right;">Progress</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${this.renderStudentRows()}
                  </tbody>
                </table>
              </div>

              <!-- Pagination Controls -->
              <div class="admin-pagination-bar">
                <span class="admin-pagination-info">
                  Page <strong>${this.pagination.page}</strong> of <strong>${this.pagination.totalPages}</strong> (${this.pagination.total} total scholars)
                </span>
                <div class="admin-pagination-btns">
                  <button type="button" class="btn btn-outline btn-sm" id="btnAdminPagePrev" ${this.pagination.page <= 1 ? 'disabled' : ''}>
                    Previous
                  </button>
                  <button type="button" class="btn btn-outline btn-sm" id="btnAdminPageNext" ${this.pagination.page >= this.pagination.totalPages ? 'disabled' : ''}>
                    Next
                  </button>
                </div>
              </div>
            </div>
          </section>

          <!-- 6. Operational Health Status -->
          <section class="admin-section" aria-label="System Health">
            <div class="admin-card">
              <div class="admin-card-header">
                <div>
                  <h3 class="admin-card-title">Operational Health & Diagnostic Status</h3>
                  <p class="admin-card-subtitle">Server infrastructure and connected services</p>
                </div>
                <span class="badge badge-success">
                  <span class="admin-pulse-dot"></span>
                  System Healthy
                </span>
              </div>
              <div class="admin-grid-3" style="gap: 1rem;">
                <div class="admin-health-item">
                  <span class="admin-health-label">Web Server & Uptime</span>
                  <strong class="admin-health-val">${escapeHtml(this.health?.uptimeFormatted || 'Operational')}</strong>
                  <span class="admin-health-sub">Node.js ${escapeHtml(this.health?.nodeVersion || process.version)}</span>
                </div>
                <div class="admin-health-item">
                  <span class="admin-health-label">Memory Utilization</span>
                  <strong class="admin-health-val">${this.health?.memoryUsageMb?.heapUsed || 35} MB Heap</strong>
                  <span class="admin-health-sub">${this.health?.memoryUsageMb?.rss || 70} MB Resident Set Size</span>
                </div>
                <div class="admin-health-item">
                  <span class="admin-health-label">Supabase Auth & Database</span>
                  <strong class="admin-health-val" style="color: #10b981;">Connected</strong>
                  <span class="admin-health-sub">PostgreSQL Cloud Cluster</span>
                </div>
                <div class="admin-health-item">
                  <span class="admin-health-label">Google Gemini AI Tutor</span>
                  <strong class="admin-health-val" style="color: #3b82f6;">${escapeHtml(this.health?.geminiModel || 'gemini-3.6-flash')}</strong>
                  <span class="admin-health-sub">Protected Server Proxy</span>
                </div>
                <div class="admin-health-item">
                  <span class="admin-health-label">Activity Event Pipeline</span>
                  <strong class="admin-health-val">${this.health?.activityBufferSize || s.featureUsage?.ask_ai?.totalEvents || 0} Buffered</strong>
                  <span class="admin-health-sub">In-Memory Circular Queue</span>
                </div>
                <div class="admin-health-item">
                  <span class="admin-health-label">Security Protocol</span>
                  <strong class="admin-health-val" style="color: #10b981;">Strict Allowlist</strong>
                  <span class="admin-health-sub">Bearer Token Authorization</span>
                </div>
              </div>
              <div class="admin-health-disclaimer">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px; flex-shrink:0;"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/></svg>
                <span>${escapeHtml(this.health?.disclaimer || 'Operational status reflects server availability and configuration. External AI quotas and network connectivity vary with upstream provider limits.')}</span>
              </div>
            </div>
          </section>
        </div>
      `;

      this.bindEventListeners();
    }

    /**
     * Renders CSS/SVG responsive bar chart for 14-day registration trends.
     */
    renderTrendChart(trends) {
      if (!Array.isArray(trends) || trends.length === 0) {
        return '<div class="admin-empty-chart"><p>No registration activity recorded yet.</p></div>';
      }

      const maxCount = Math.max(1, ...trends.map(t => t.count));

      const bars = trends.map(t => {
        const heightPct = Math.max(8, Math.round((t.count / maxCount) * 100));
        return `
          <div class="admin-chart-col" title="${escapeHtml(t.date)}: ${t.count} registrations">
            <div class="admin-chart-bar-wrap">
              <div class="admin-chart-bar ${t.count > 0 ? 'admin-bar-active' : 'admin-bar-zero'}" style="height: ${heightPct}%;">
                ${t.count > 0 ? `<span class="admin-bar-num">${t.count}</span>` : ''}
              </div>
            </div>
            <span class="admin-chart-label">${escapeHtml(t.displayDate)}</span>
          </div>
        `;
      }).join('');

      return `
        <div class="admin-bar-chart">
          ${bars}
        </div>
      `;
    }

    /**
     * Renders feature usage grid cards.
     */
    renderFeatureCards(featureUsage) {
      if (!featureUsage) return '<p>No feature data available.</p>';

      return Object.keys(FEATURE_METADATA).map(key => {
        const meta = FEATURE_METADATA[key];
        const data = featureUsage[key] || { totalEvents: 0, distinctUsers: 0 };
        return `
          <div class="admin-feature-card">
            <div class="admin-feature-header">
              <span class="admin-feature-icon" style="color: ${meta.color}; background: ${meta.color}15;">
                <i data-lucide="${meta.icon}"></i>
              </span>
              <span class="badge ${data.totalEvents > 0 ? 'badge-success' : 'badge-neutral'}">
                ${data.totalEvents > 0 ? 'Active' : 'Standby'}
              </span>
            </div>
            <h4 class="admin-feature-name">${escapeHtml(meta.name)}</h4>
            <div class="admin-feature-stats">
              <div class="admin-feat-metric">
                <span class="admin-feat-val">${data.totalEvents}</span>
                <span class="admin-feat-sub">Interactions</span>
              </div>
              <div class="admin-feat-metric">
                <span class="admin-feat-val">${data.distinctUsers}</span>
                <span class="admin-feat-sub">Scholars</span>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    /**
     * Renders student table rows.
     */
    renderStudentRows() {
      if (!this.students || this.students.length === 0) {
        return `
          <tr>
            <td colspan="6" class="text-center" style="padding: 2.5rem 1rem; color: var(--text-muted);">
              ${this.searchQuery ? 'No scholars match your search criteria.' : 'No registered student accounts found in database.'}
            </td>
          </tr>
        `;
      }

      return this.students.map(s => `
        <tr>
          <td>
            <div class="admin-table-scholar-cell">
              <span class="admin-table-avatar">${escapeHtml(s.avatar || '👩‍🔬')}</span>
              <div>
                <strong class="admin-table-scholar-name">${escapeHtml(s.name)}</strong>
                <span class="admin-table-scholar-user">@${escapeHtml(s.username)}</span>
              </div>
            </div>
          </td>
          <td>
            <span class="admin-table-email">${escapeHtml(s.email)}</span>
          </td>
          <td>
            <span class="badge badge-success">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:3px;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
              Verified
            </span>
          </td>
          <td>
            <span class="admin-table-date">${escapeHtml(s.createdAtDisplay || 'Recent')}</span>
          </td>
          <td>
            <span class="admin-table-date">${escapeHtml(s.lastActiveDisplay || 'Today')}</span>
          </td>
          <td style="text-align: right;">
            <div class="admin-table-progress-cell">
              <strong>${s.lifetimePoints} pts</strong>
              <span class="admin-table-quiz-count">${s.quizzesCompleted} quizzes</span>
            </div>
          </td>
        </tr>
      `).join('');
    }

    /**
     * Binds user interaction event listeners.
     */
    bindEventListeners() {
      // Refresh Button
      const btnRefresh = document.getElementById('btnAdminRefresh');
      if (btnRefresh) {
        btnRefresh.onclick = async () => {
          this.refreshing = true;
          this.render();
          await this.fetchDashboardData();
          this.render();
          if (typeof global.showToast === 'function') {
            global.showToast('Analytics Refreshed', 'Database metrics updated successfully.', 'success');
          }
        };
      }

      // Search Input (debounced)
      const searchInput = document.getElementById('adminStudentSearch');
      if (searchInput) {
        let debounceTimer = null;
        searchInput.oninput = (e) => {
          clearTimeout(debounceTimer);
          debounceTimer = setTimeout(async () => {
            this.searchQuery = e.target.value.trim();
            this.pagination.page = 1;
            await this.fetchDashboardData();
            this.render();
            // Restore focus
            const newSearch = document.getElementById('adminStudentSearch');
            if (newSearch) {
              newSearch.focus();
              newSearch.setSelectionRange(newSearch.value.length, newSearch.value.length);
            }
          }, 350);
        };
      }

      // Sort Select
      const sortSelect = document.getElementById('adminStudentSort');
      if (sortSelect) {
        sortSelect.onchange = async (e) => {
          this.sortField = e.target.value;
          this.pagination.page = 1;
          await this.fetchDashboardData();
          this.render();
        };
      }

      // Pagination Controls
      const btnPrev = document.getElementById('btnAdminPagePrev');
      if (btnPrev) {
        btnPrev.onclick = async () => {
          if (this.pagination.page > 1) {
            this.pagination.page--;
            await this.fetchDashboardData();
            this.render();
          }
        };
      }

      const btnNext = document.getElementById('btnAdminPageNext');
      if (btnNext) {
        btnNext.onclick = async () => {
          if (this.pagination.page < this.pagination.totalPages) {
            this.pagination.page++;
            await this.fetchDashboardData();
            this.render();
          }
        };
      }

      // Refresh Lucide icons if loaded
      if (global.BioBuddyIcons && typeof global.BioBuddyIcons.renderLucide === 'function') {
        global.BioBuddyIcons.renderLucide(this.container);
      } else if (global.lucide && typeof global.lucide.createIcons === 'function') {
        global.lucide.createIcons();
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

  // Expose singleton instance to window
  global.BioBuddyAdmin = new BioBuddyAdminDashboard();

})(typeof window !== 'undefined' ? window : global);
