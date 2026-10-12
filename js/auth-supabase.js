/**
 * ==============================================================================
 * BioBuddy - Supabase Authentication & Cloud Synchronization Client
 * File: js/auth-supabase.js
 * 
 * Features:
 * - Passwordless Email OTP authentication using Supabase Auth.
 * - Secure client initialization using public publishable key from /api/auth/config.
 * - Resilient dual-mode: Operates seamlessly in Guest / Local Scholar Mode if
 *   Supabase is not configured or offline, never breaking learning features.
 * - Cloud synchronization for student profiles, learning progress, quiz scores,
 *   and earned achievement badges with Row Level Security (RLS).
 * ==============================================================================
 */

(function (root) {
  'use strict';

  class BioBuddyAuthManager {
    constructor() {
      this.client = null;
      this.configured = false;
      this.config = { url: '', anonKey: '', authMode: 'guest_local' };
      this.user = null;
      this.session = null;
      this.initPromise = null;
      this.isSyncing = false;
    }

    /**
     * Initializes Supabase Auth by discovering public credentials from backend.
     */
    async init() {
      if (this.initPromise) return this.initPromise;

      this.initPromise = (async () => {
        try {
          const res = await fetch('/api/auth/config', { credentials: 'same-origin' });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();

          if (data && data.configured && data.url && data.anonKey) {
            this.config = data;
            this.configured = true;

            // Initialize official Supabase client if loaded via CDN
            if (typeof root.supabase !== 'undefined' && typeof root.supabase.createClient === 'function') {
              this.client = root.supabase.createClient(data.url, data.anonKey, {
                auth: {
                  persistSession: true,
                  autoRefreshToken: true,
                  detectSessionInUrl: true
                }
              });

              // Check existing session
              const { data: sessionData, error: sessionErr } = await this.client.auth.getSession();
              if (!sessionErr && sessionData && sessionData.session) {
                this.session = sessionData.session;
                this.user = sessionData.session.user;
              }

              // Listen for real-time auth changes
              this.client.auth.onAuthStateChange((event, session) => {
                this.session = session || null;
                this.user = session ? session.user : null;
                this._dispatchAuthChange(event);
              });
            } else {
              console.info('[BioBuddy Auth] Supabase CDN client not loaded; running in guest mode.');
            }
          } else {
            this.configured = false;
          }
        } catch (err) {
          console.warn('[BioBuddy Auth] Could not initialize cloud auth:', err.message);
          this.configured = false;
        }

        this._dispatchAuthChange('INITIALIZED');
        return { configured: this.configured, user: this.user };
      })();

      return this.initPromise;
    }

    isConfigured() {
      return this.configured && Boolean(this.client);
    }

    isAuthenticated() {
      return Boolean(this.user && this.session);
    }

    getUser() {
      return this.user;
    }

    getSession() {
      return this.session;
    }

    /**
     * Initiates passwordless email OTP request.
     */
    async sendOtp(email) {
      await this.init();

      if (!this.isConfigured()) {
        return {
          ok: false,
          error: 'CONFIG_MISSING',
          message: 'Supabase is not configured on this server. Running in Guest Scholar Mode.'
        };
      }

      const trimmedEmail = (email || '').trim().toLowerCase();
      if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
        return {
          ok: false,
          error: 'INVALID_EMAIL',
          message: 'Please enter a valid student email address.'
        };
      }

      try {
        const { error } = await this.client.auth.signInWithOtp({
          email: trimmedEmail,
          options: {
            shouldCreateUser: true
          }
        });

        if (error) {
          return { ok: false, error: error.code || 'OTP_ERROR', message: error.message };
        }

        return {
          ok: true,
          email: trimmedEmail,
          message: `A 6-digit verification code has been sent to ${trimmedEmail}.`
        };
      } catch (err) {
        return { ok: false, error: 'NETWORK_ERROR', message: err.message };
      }
    }

    /**
     * Verifies 6-digit OTP passcode entered by student.
     */
    async verifyOtp(email, token) {
      await this.init();

      if (!this.isConfigured()) {
        return {
          ok: false,
          error: 'CONFIG_MISSING',
          message: 'Supabase is not configured on this server.'
        };
      }

      const cleanToken = (token || '').trim();
      const cleanEmail = (email || '').trim().toLowerCase();

      if (!cleanToken || cleanToken.length < 4) {
        return {
          ok: false,
          error: 'INVALID_CODE',
          message: 'Please enter the verification code sent to your email.'
        };
      }

      try {
        const { data, error } = await this.client.auth.verifyOtp({
          email: cleanEmail,
          token: cleanToken,
          type: 'email'
        });

        if (error) {
          return { ok: false, error: error.code || 'VERIFY_ERROR', message: error.message };
        }

        if (data && data.session) {
          this.session = data.session;
          this.user = data.session.user;
          this._dispatchAuthChange('SIGNED_IN');

          // Trigger initial cloud sync
          this.syncOnLogin();
          return { ok: true, user: this.user, session: this.session };
        }

        return { ok: false, error: 'NO_SESSION', message: 'Verification completed, but no session returned.' };
      } catch (err) {
        return { ok: false, error: 'NETWORK_ERROR', message: err.message };
      }
    }

    /**
     * Signs out current scholar and switches to Guest Scholar Mode.
     */
    async signOut() {
      if (this.isConfigured() && this.client) {
        try {
          await this.client.auth.signOut();
        } catch (e) {
          console.warn('[BioBuddy Auth] Error signing out from Supabase:', e);
        }
      }

      this.session = null;
      this.user = null;

      // Reset gamification to clean Guest Scholar state
      if (root.BioBuddyGamification && typeof root.BioBuddyGamification.resetGuestProfile === 'function') {
        root.BioBuddyGamification.resetGuestProfile();
      }

      this._dispatchAuthChange('SIGNED_OUT');
      return { ok: true };
    }

    /**
     * Synchronizes local and cloud profile state on login.
     * Uses genuine Supabase user data as the sole source of truth.
     */
    async syncOnLogin() {
      if (!this.isAuthenticated()) return;
      try {
        const cloudData = await this.loadProfileFromCloud();
        const gamificationInstance = root.BioBuddyGamification || root.gamification;
        if (gamificationInstance) {
          if (cloudData && cloudData.profile) {
            const cloudProf = cloudData.profile;
            const cloudProg = cloudData.progress || {};

            const authenticProfile = {
              displayName: cloudProf.display_name || 'Scholar',
              username: cloudProf.username || 'scholar',
              avatar: cloudProf.avatar || '👩‍🔬',
              bio: cloudProf.bio || '',
              course: cloudProf.course || '',
              institution: cloudProf.institution || '',
              interests: cloudProf.interests || '',
              lifetimePoints: Number(cloudProg.lifetime_points || 0),
              weeklyPoints: Number(cloudProg.weekly_points || 0),
              streakDays: Number(cloudProg.streak_days || 1),
              quizzesCompleted: Number(cloudProg.quizzes_completed || 0),
              quizzesCorrect: Number(cloudProg.quizzes_correct || 0),
              quizzesTotalQuestions: Number(cloudProg.quizzes_total_questions || 0),
              lastStudiedSubjectId: cloudProg.last_studied_subject_id || 'molecular-biology',
              lastStudiedSubjectName: cloudProg.last_studied_subject_name || 'Molecular Biology',
              lastStudiedTopicName: cloudProg.last_studied_topic_name || '',
              earnedBadgeIds: Array.isArray(cloudData.badges) ? cloudData.badges : [],
              recentActivity: []
            };

            gamificationInstance.profile = authenticProfile;
            gamificationInstance.saveProfile();
            if (typeof gamificationInstance.renderProfileView === 'function') {
              gamificationInstance.renderProfileView();
            }
            if (typeof gamificationInstance.renderTopbarChip === 'function') {
              gamificationInstance.renderTopbarChip();
            }
          } else {
            // Genuine initialization for new accounts (0 fabricated points)
            const userEmail = (this.user && this.user.email) ? this.user.email : '';
            const emailPrefix = userEmail ? userEmail.split('@')[0] : 'Scholar';
            const cleanUsername = emailPrefix.toLowerCase().replace(/[^a-z0-9_]/g, '_') || 'scholar';

            const newProfile = {
              displayName: emailPrefix,
              username: cleanUsername,
              avatar: '👩‍🔬',
              bio: 'Biotechnology & Life Sciences scholar.',
              course: 'B.Sc. Biotechnology',
              institution: '',
              interests: 'Molecular Biology, Genetics',
              lifetimePoints: 0,
              weeklyPoints: 0,
              streakDays: 1,
              quizzesCompleted: 0,
              quizzesCorrect: 0,
              quizzesTotalQuestions: 0,
              earnedBadgeIds: [],
              recentActivity: []
            };

            gamificationInstance.profile = newProfile;
            gamificationInstance.saveProfile();
            await this.syncProfileToCloud(newProfile);
          }
        }
      } catch (err) {
        console.warn('[BioBuddy Auth] Sync on login error:', err.message);
      }
    }

    /**
     * Loads student profile, learning progress, and badges from Supabase.
     */
    async loadProfileFromCloud() {
      if (!this.isAuthenticated() || !this.client) return null;
      const userId = this.user.id;

      try {
        const [profRes, progRes, badgeRes] = await Promise.all([
          this.client.from('profiles').select('*').eq('id', userId).maybeSingle(),
          this.client.from('learning_progress').select('*').eq('user_id', userId).maybeSingle(),
          this.client.from('user_badges').select('badge_id').eq('user_id', userId)
        ]);

        return {
          profile: profRes.data || null,
          progress: progRes.data || null,
          badges: badgeRes.data ? badgeRes.data.map(b => b.badge_id) : []
        };
      } catch (err) {
        console.warn('[BioBuddy Auth] Error loading cloud profile:', err.message);
        return null;
      }
    }

    /**
     * Saves student profile and progress to Supabase with Row Level Security.
     * Strictly requires authenticated scholar.
     */
    async syncProfileToCloud(profile) {
      if (!this.isAuthenticated() || !this.client || !profile) {
        return { ok: false, error: 'NOT_AUTHENTICATED', message: 'User must be authenticated to sync profile.' };
      }
      const userId = this.user.id;

      try {
        // 1. Update profiles table
        const profilePayload = {
          id: userId,
          display_name: profile.displayName || 'Scholar',
          username: profile.username || 'scholar',
          avatar: profile.avatar || '👩‍🔬',
          bio: profile.bio || '',
          course: profile.course || '',
          institution: profile.institution || '',
          interests: profile.interests || '',
          updated_at: new Date().toISOString()
        };

        // 2. Update learning_progress table
        const progressPayload = {
          user_id: userId,
          lifetime_points: profile.lifetimePoints || 0,
          weekly_points: profile.weeklyPoints || 0,
          streak_days: profile.streakDays || 1,
          last_active_date: profile.lastActiveDate || new Date().toISOString().split('T')[0],
          quizzes_completed: profile.quizzesCompleted || 0,
          quizzes_correct: profile.quizzesCorrect || 0,
          quizzes_total_questions: profile.quizzesTotalQuestions || 0,
          last_studied_subject_id: profile.lastStudiedSubjectId || 'molecular-biology',
          last_studied_subject_name: profile.lastStudiedSubjectName || 'Molecular Biology',
          last_studied_topic_name: profile.lastStudiedTopicName || '',
          updated_at: new Date().toISOString()
        };

        await Promise.all([
          this.client.from('profiles').upsert(profilePayload),
          this.client.from('learning_progress').upsert(progressPayload)
        ]);

        // 3. Sync earned badges
        if (Array.isArray(profile.earnedBadgeIds) && profile.earnedBadgeIds.length > 0) {
          const badgeRows = profile.earnedBadgeIds.map(badgeId => ({
            user_id: userId,
            badge_id: badgeId
          }));
          await this.client.from('user_badges').upsert(badgeRows, { onConflict: 'user_id,badge_id' });
        }

        return { ok: true };
      } catch (err) {
        console.warn('[BioBuddy Auth] Error syncing profile to cloud:', err.message);
        return { ok: false, error: err.message };
      }
    }

    /**
     * Records a validated quiz attempt score into Supabase quiz_scores table.
     * Strictly requires authenticated scholar.
     */
    async recordQuizScoreToCloud(scoreRecord) {
      if (!this.isAuthenticated() || !this.client || !scoreRecord) {
        return { ok: false, error: 'NOT_AUTHENTICATED', message: 'User must be authenticated to record scores.' };
      }

      try {
        const payload = {
          user_id: this.user.id,
          attempt_id: scoreRecord.attemptId || `att_${Date.now()}`,
          subject_id: scoreRecord.subjectId || 'general',
          mode: scoreRecord.mode || 'subject_quiz',
          score: scoreRecord.score || 0,
          total_questions: scoreRecord.totalQuestions || 0,
          duration_seconds: scoreRecord.durationSeconds || 0,
          accuracy_pct: scoreRecord.accuracyPct || 0,
          integrity_flags: Array.isArray(scoreRecord.integrityFlags) ? scoreRecord.integrityFlags.join(',') : '',
          completed_at: new Date().toISOString()
        };

        const { error } = await this.client.from('quiz_scores').insert(payload);
        if (error) throw error;
        return { ok: true };
      } catch (err) {
        console.warn('[BioBuddy Auth] Error saving quiz score to Supabase:', err.message);
        return { ok: false, error: err.message };
      }
    }

    /**
     * Fetches genuine leaderboard standings from Supabase database.
     * Uses real registered users' quiz scores and public profiles.
     * Never exposes student email addresses.
     */
    async fetchLeaderboard({ limit = 25, mode = null, subjectId = null } = {}) {
      await this.init();
      if (!this.isConfigured() || !this.client) {
        return { ok: false, error: 'NOT_CONFIGURED', leaderboard: [] };
      }

      try {
        let query = this.client
          .from('quiz_scores')
          .select('id, user_id, mode, subject_id, score, total_questions, duration_seconds, accuracy_pct, integrity_flags, completed_at')
          .order('score', { ascending: false })
          .order('duration_seconds', { ascending: true })
          .order('completed_at', { ascending: true })
          .limit(limit);

        if (mode) query = query.eq('mode', mode);
        if (subjectId) query = query.eq('subject_id', subjectId);

        const { data: scores, error: scoresErr } = await query;
        if (scoresErr) throw scoresErr;

        if (!scores || scores.length === 0) {
          return { ok: true, total: 0, leaderboard: [] };
        }

        // Fetch corresponding profile display names & avatars (without email)
        const userIds = Array.from(new Set(scores.map(s => s.user_id)));
        const profileMap = new Map();

        if (userIds.length > 0) {
          const { data: profiles, error: profErr } = await this.client
            .from('profiles')
            .select('id, display_name, username, avatar')
            .in('id', userIds);

          if (!profErr && Array.isArray(profiles)) {
            profiles.forEach(p => profileMap.set(p.id, p));
          }
        }

        // Assemble ranked genuine entries
        const ranked = scores.map((s, idx) => {
          const prof = profileMap.get(s.user_id) || {};
          const isCurrentUser = Boolean(this.user && this.user.id === s.user_id);
          return {
            rank: idx + 1,
            id: s.id,
            userId: s.user_id,
            displayName: prof.display_name || 'Scholar',
            username: prof.username || 'scholar',
            avatar: prof.avatar || '👩‍🔬',
            score: s.score || 0,
            totalQuestions: s.total_questions || 0,
            durationSeconds: Number(s.duration_seconds || 0),
            accuracy: Math.round(Number(s.accuracy_pct || 0)),
            mode: s.mode || 'subject_quiz',
            subjectId: s.subject_id || 'general',
            completedAt: s.completed_at,
            verified: true,
            isCurrentUser
          };
        });

        return { ok: true, total: ranked.length, leaderboard: ranked };
      } catch (err) {
        console.warn('[BioBuddy Auth] Error fetching cloud leaderboard:', err.message);
        return { ok: false, error: err.message, leaderboard: [] };
      }
    }

    /**
     * Fetches genuine XP standings from Supabase learning_progress table.
     * Uses real registered users' lifetime and weekly points.
     * Never exposes student email addresses.
     */
    async fetchPointsLeaderboard({ limit = 25 } = {}) {
      await this.init();
      if (!this.isConfigured() || !this.client) {
        return { ok: false, error: 'NOT_CONFIGURED', leaderboard: [] };
      }

      try {
        const { data: progressRows, error: progErr } = await this.client
          .from('learning_progress')
          .select('user_id, lifetime_points, weekly_points, streak_days, quizzes_completed, quizzes_correct')
          .order('lifetime_points', { ascending: false })
          .order('quizzes_completed', { ascending: false })
          .limit(limit);

        if (progErr) throw progErr;
        if (!progressRows || progressRows.length === 0) {
          return { ok: true, total: 0, leaderboard: [] };
        }

        // Filter out zero-activity accounts so empty state shows if no genuine learning has occurred
        const activeRows = progressRows.filter(r => (r.lifetime_points || 0) > 0 || (r.quizzes_completed || 0) > 0);
        if (activeRows.length === 0) {
          return { ok: true, total: 0, leaderboard: [] };
        }

        const userIds = Array.from(new Set(activeRows.map(r => r.user_id)));
        const profileMap = new Map();

        if (userIds.length > 0) {
          const { data: profiles, error: profErr } = await this.client
            .from('profiles')
            .select('id, display_name, username, avatar')
            .in('id', userIds);

          if (!profErr && Array.isArray(profiles)) {
            profiles.forEach(p => profileMap.set(p.id, p));
          }
        }

        const ranked = activeRows.map((r, idx) => {
          const prof = profileMap.get(r.user_id) || {};
          const isCurrentUser = Boolean(this.user && this.user.id === r.user_id);
          const totalQ = (r.quizzes_completed || 0) * 5;
          const accuracy = totalQ > 0 ? Math.round(((r.quizzes_correct || 0) / totalQ) * 100) : 100;
          return {
            rank: idx + 1,
            userId: r.user_id,
            displayName: prof.display_name || 'Scholar',
            username: prof.username || 'scholar',
            avatar: prof.avatar || '👩‍🔬',
            weeklyPoints: r.weekly_points || 0,
            lifetimePoints: r.lifetime_points || 0,
            streakDays: r.streak_days || 1,
            challengesCompleted: r.quizzes_completed || 0,
            accuracy: `${accuracy}%`,
            tier: (r.lifetime_points || 0) >= 1000 ? 'Platinum 💎' : ((r.lifetime_points || 0) >= 400 ? 'Gold 🥇' : 'Bronze 🥉'),
            isCurrentUser
          };
        });

        return { ok: true, total: ranked.length, leaderboard: ranked };
      } catch (err) {
        console.warn('[BioBuddy Auth] Error fetching cloud points leaderboard:', err.message);
        return { ok: false, error: err.message, leaderboard: [] };
      }
    }

    _dispatchAuthChange(eventName) {
      const eventDetail = {
        event: eventName,
        authenticated: this.isAuthenticated(),
        user: this.user,
        email: this.user ? this.user.email : null,
        configured: this.configured
      };

      if (typeof root.dispatchEvent === 'function') {
        root.dispatchEvent(new CustomEvent('biobuddy:auth-changed', { detail: eventDetail }));
      }
    }
  }

  // Export singleton instance on window
  root.BioBuddyAuth = new BioBuddyAuthManager();

  // Auto-initialize on DOM ready
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => root.BioBuddyAuth.init());
    } else {
      root.BioBuddyAuth.init();
    }
  }

})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : (typeof global !== 'undefined' ? global : this)));
