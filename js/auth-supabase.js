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
      this.missingFields = [];
      this.diagnostics = '';
      this.user = null;
      this.session = null;
      this.initPromise = null;
      this.isInitialized = false;
      this.isSyncing = false;
      this.oauthError = null;
      this.currentRawNonce = null;
      this.gisInitialized = false;
      this.gisPrompted = false;
      this.gisInitPromise = null;
      this._refreshPromise = null;

      // Synchronously restore existing session from localStorage to eliminate async startup race conditions
      this._restoreSessionSynchronously();
    }

    _restoreSessionSynchronously() {
      // 1. Check localStorage for existing valid Supabase session
      if (typeof root !== 'undefined' && root.localStorage) {
        try {
          for (let i = 0; i < root.localStorage.length; i++) {
            const key = root.localStorage.key(i);
            if (key && ((key.startsWith('sb-') && key.endsWith('-auth-token')) || key === 'supabase.auth.token')) {
              const raw = root.localStorage.getItem(key);
              if (!raw) continue;
              let parsed = null;
              try { parsed = JSON.parse(raw); } catch (_) {}
              if (parsed) {
                const sessionCandidate = parsed.currentSession || parsed;
                const candidateUser = sessionCandidate?.user || parsed?.user;
                if (candidateUser && this.isEmailVerified(candidateUser)) {
                  this.session = sessionCandidate;
                  this.user = candidateUser;
                  return;
                }
              }
            }
          }
        } catch (_) {}
      }

      // 2. Check window.location.hash for incoming OAuth callback tokens
      if (typeof window !== 'undefined' && window.location && window.location.hash) {
        try {
          const rawHash = window.location.hash.startsWith('#') ? window.location.hash.slice(1) : window.location.hash;
          if (rawHash.includes('access_token=')) {
            let accessToken = null;
            let refreshToken = null;
            let expiresIn = 3600;
            let tokenType = 'bearer';

            if (typeof root.URLSearchParams !== 'undefined') {
              const p = new root.URLSearchParams(rawHash);
              accessToken = p.get('access_token');
              refreshToken = p.get('refresh_token');
              expiresIn = parseInt(p.get('expires_in') || '3600', 10);
              tokenType = p.get('token_type') || 'bearer';
            } else {
              const mAcc = rawHash.match(/access_token=([^&]+)/);
              const mRef = rawHash.match(/refresh_token=([^&]+)/);
              const mExp = rawHash.match(/expires_in=([^&]+)/);
              const mType = rawHash.match(/token_type=([^&]+)/);
              if (mAcc) accessToken = decodeURIComponent(mAcc[1]);
              if (mRef) refreshToken = decodeURIComponent(mRef[1]);
              if (mExp) expiresIn = parseInt(decodeURIComponent(mExp[1]), 10) || 3600;
              if (mType) tokenType = decodeURIComponent(mType[1]);
            }

            if (accessToken && accessToken.includes('.')) {
              const payload = this.decodeJwtPayload(accessToken);
              if (payload && (payload.sub || payload.email)) {
                const nowSec = Math.floor(Date.now() / 1000);
                const userObj = {
                  id: payload.sub || ('user-' + Date.now()),
                  aud: payload.aud || 'authenticated',
                  role: payload.role || 'authenticated',
                  email: payload.email || '',
                  email_confirmed_at: payload.email_confirmed_at || new Date().toISOString(),
                  app_metadata: payload.app_metadata || { provider: 'google', providers: ['google'] },
                  user_metadata: payload.user_metadata || {},
                  identities: payload.identities || []
                };

                const sessionObj = {
                  access_token: accessToken,
                  refresh_token: refreshToken || '',
                  expires_in: expiresIn,
                  expires_at: nowSec + expiresIn,
                  token_type: tokenType,
                  user: userObj
                };

                if (this.isEmailVerified(userObj)) {
                  this.session = sessionObj;
                  this.user = userObj;
                  try {
                    const serialized = JSON.stringify(sessionObj);
                    if (root.localStorage) {
                      root.localStorage.setItem('sb-ydcksomyjcgpkytgafzn-auth-token', serialized);
                      root.localStorage.setItem('supabase.auth.token', serialized);
                    }
                  } catch (_) {}
                }
              }
            }
          }
        } catch (_) {}
      }
    }

    /**
     * Initializes Supabase Auth by discovering public credentials from backend.
     */
    async init() {
      if (this.initPromise) return this.initPromise;

      this.initPromise = (async () => {
        // Detect any OAuth return errors in URL (e.g. user cancelled Google sign-in)
        if (typeof window !== 'undefined' && window.location) {
          try {
            let errCode = null;
            let errDesc = null;
            const searchStr = window.location.search || '';
            const hashStr = window.location.hash || '';

            if (typeof root.URLSearchParams !== 'undefined') {
              const urlParams = new root.URLSearchParams(searchStr);
              const hashParams = new root.URLSearchParams(hashStr.startsWith('#') ? hashStr.slice(1) : hashStr);
              errCode = urlParams.get('error') || hashParams.get('error');
              errDesc = urlParams.get('error_description') || hashParams.get('error_description');
            } else {
              const fullUrl = `${searchStr}&${hashStr}`;
              const mCode = fullUrl.match(/[?&#]error=([^&]+)/);
              const mDesc = fullUrl.match(/[?&#]error_description=([^&]+)/);
              if (mCode) errCode = decodeURIComponent(mCode[1]);
              if (mDesc) errDesc = decodeURIComponent(mDesc[1]);
            }

            if (errCode) {
              if (errCode === 'access_denied') {
                this.oauthError = 'Google sign-in was cancelled or declined. You can sign in whenever you are ready.';
              } else {
                this.oauthError = errDesc
                  ? decodeURIComponent(errDesc.replace(/\+/g, ' '))
                  : 'Google sign-in could not be completed. Please try again.';
              }
              // Clean URL without losing route path
              if (window.history && typeof window.history.replaceState === 'function') {
                window.history.replaceState(null, '', window.location.pathname || '/');
              }
            }
          } catch (_) {}
        }

        try {
          const res = await fetch('/api/auth/config', { credentials: 'same-origin' });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();

          if (data && data.configured && data.url && data.anonKey) {
            this.config = data;
            this.configured = true;
            this.missingFields = [];
            this.diagnostics = data.diagnostics || 'Supabase public credentials operational.';

            // Initialize official Supabase client if loaded via CDN
            if (typeof root.supabase !== 'undefined' && typeof root.supabase.createClient === 'function') {
              this.client = root.supabase.createClient(data.url, data.anonKey, {
                auth: {
                  persistSession: true,
                  autoRefreshToken: true,
                  detectSessionInUrl: true
                }
              });

              // Check existing session on page load / refresh
              const { data: sessionData, error: sessionErr } = await this.client.auth.getSession();
              if (!sessionErr && sessionData && sessionData.session) {
                const candidateUser = sessionData.session.user;
                if (this.isEmailVerified(candidateUser)) {
                  this.session = sessionData.session;
                  this.user = candidateUser;
                  await this.syncOnLogin();
                  if (typeof window !== 'undefined' && window.history && typeof window.history.replaceState === 'function') {
                    const hasToken = window.location.hash && window.location.hash.includes('access_token=');
                    const hasCode = window.location.search && (window.location.search.includes('code=') || window.location.search.includes('error='));
                    if (hasToken || hasCode) {
                      window.history.replaceState(null, '', window.location.pathname || '/');
                    }
                  }
                } else {
                  console.warn('[BioBuddy Auth] Unverified Google email on session check; signing out safely.');
                  try { await this.client.auth.signOut(); } catch (_) {}
                  this._clearAuthStorage();
                  this.session = null;
                  this.user = null;
                  this.oauthError = 'Access Denied: Your Google account email is not verified. Please verify your email with Google or sign in with a verified account.';
                }
              } else if (!sessionErr && sessionData && !sessionData.session) {
                // Supabase explicitly reports no active session (e.g., revoked or expired refresh token)
                this._clearAuthStorage();
                this.session = null;
                this.user = null;
              }

              // Listen for real-time auth changes
              this.client.auth.onAuthStateChange(async (event, session) => {
                if (session && session.user) {
                  if (this.isEmailVerified(session.user)) {
                    this.session = session;
                    this.user = session.user;
                    if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') {
                      await this.syncOnLogin();
                      if (event === 'SIGNED_IN' && typeof window !== 'undefined' && window.history && typeof window.history.replaceState === 'function') {
                        if (window.location.hash && window.location.hash.includes('access_token=')) {
                          window.history.replaceState(null, '', window.location.pathname || '/');
                        }
                      }
                    }
                    this._dispatchAuthChange(event);
                  } else {
                    console.warn('[BioBuddy Auth] Unverified Google email in auth change event; access denied.');
                    this.session = null;
                    this.user = null;
                    this.oauthError = 'Access Denied: Your Google account email is not verified. Please verify your email with Google or sign in with a verified account.';
                    try {
                      await this.client.auth.signOut();
                    } catch (_) {}
                    this._dispatchAuthChange('SIGNED_OUT');
                  }
                } else if (event === 'SIGNED_OUT') {
                  this.session = null;
                  this.user = null;
                  this._dispatchAuthChange('SIGNED_OUT');
                } else {
                  this._dispatchAuthChange(event);
                }
              });
            } else {
              console.info('[BioBuddy Auth] Supabase CDN client not loaded; running in guest mode.');
            }
          } else {
            this.configured = false;
            this.config = data || { url: '', anonKey: '', authMode: 'guest_local' };
            this.missingFields = Array.isArray(data?.missingFields) ? data.missingFields : [];
            this.diagnostics = data?.diagnostics || 'Supabase environment variables not configured on server.';
          }
        } catch (err) {
          console.warn('[BioBuddy Auth] Could not initialize cloud auth:', err.message);
          this.configured = false;
        }

        this.isInitialized = true;
        this._dispatchAuthChange('INITIALIZED');
        return { configured: this.configured, user: this.user };
      })();

      return this.initPromise;
    }

    async ensureInitialized() {
      if (!this.session || !this.user) {
        this._restoreSessionSynchronously();
      }
      if (this.isInitialized) {
        return { configured: this.configured, user: this.user };
      }
      if (this.initPromise) {
        return this.initPromise;
      }
      return this.init();
    }

    /**
     * Detects iOS (iPhone, iPad, iPod), WebKit/Safari, or mobile touch platforms
     * where third-party iframe popups are blocked or fail to deliver cross-window postMessage credentials.
     */
    isMobileOrWebKit() {
      const nav = (typeof root !== 'undefined' && root.navigator) || (typeof navigator !== 'undefined' ? navigator : null);
      if (!nav) return false;
      const ua = nav.userAgent || '';
      const isIOS = /iPad|iPhone|iPod/i.test(ua) || (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1);
      const isWebKit = /Safari/i.test(ua) && !/Chrome|Chromium|Edg/i.test(ua);
      const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(ua);
      return Boolean(isIOS || isWebKit || isMobile);
    }

    isConfigured() {
      return this.configured && Boolean(this.client);
    }

    /**
     * Checks if the Google-authenticated user's email is verified.
     * Evaluates Supabase email_confirmed_at, confirmed_at, or Google OAuth email_verified metadata.
     */
    isEmailVerified(user) {
      if (!user || typeof user !== 'object') return false;
      if (!user.email || typeof user.email !== 'string' || !user.email.trim()) return false;

      // Explicit unverified flag takes precedence
      const meta = user.user_metadata || user.raw_user_meta_data;
      if (meta && (meta.email_verified === false || meta.email_verified === 'false')) {
        return false;
      }

      // 1. Supabase confirmed timestamp
      if (user.email_confirmed_at && typeof user.email_confirmed_at === 'string' && user.email_confirmed_at.trim().length > 0) {
        return true;
      }
      if (user.confirmed_at && typeof user.confirmed_at === 'string' && user.confirmed_at.trim().length > 0) {
        return true;
      }

      // 2. Google OAuth provider verification (Google accounts authenticated through Google OAuth or GIS are email-verified)
      if (user.app_metadata && (user.app_metadata.provider === 'google' || (Array.isArray(user.app_metadata.providers) && user.app_metadata.providers.includes('google')))) {
        return true;
      }

      // 3. Google OAuth provider metadata
      if (meta && (meta.email_verified === true || meta.email_verified === 'true')) {
        return true;
      }
      if (meta && typeof meta.iss === 'string' && meta.iss.includes('accounts.google.com')) {
        return true;
      }

      // 4. User identities data
      if (Array.isArray(user.identities)) {
        const googleIdentity = user.identities.find(id => id && (id.provider === 'google' || id.provider === 'oauth'));
        if (googleIdentity) {
          if (googleIdentity.identity_data && (googleIdentity.identity_data.email_verified === true || googleIdentity.identity_data.email_verified === 'true')) {
            return true;
          }
          if (googleIdentity.provider === 'google') {
            return true;
          }
        }
      }

      return false;
    }

    isAuthenticated() {
      if (!this.session || !this.user) {
        this._restoreSessionSynchronously();
      }
      return Boolean(this.user && this.session && this.isEmailVerified(this.user));
    }

    getUser() {
      if (!this.user) {
        this._restoreSessionSynchronously();
      }
      return this.user;
    }

    getSession() {
      if (!this.session) {
        this._restoreSessionSynchronously();
      }
      return this.session;
    }

    getToken() {
      if (!this.session) {
        this._restoreSessionSynchronously();
      }
      return (this.session && this.session.access_token) ? this.session.access_token : null;
    }

    _decodeJwtExpMs(token) {
      if (!token || typeof token !== 'string') return null;
      try {
        const parts = token.split('.');
        if (parts.length < 2) return null;
        let b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
        while (b64.length % 4) b64 += '=';
        const json = (typeof atob === 'function')
          ? atob(b64)
          : Buffer.from(b64, 'base64').toString('utf8');
        const payload = JSON.parse(json);
        return typeof payload.exp === 'number' ? payload.exp * 1000 : null;
      } catch (_) {
        return null;
      }
    }

    isTokenExpiringSoon(token, bufferSeconds = 60) {
      if (!token) return true;
      const expMs = this._decodeJwtExpMs(token);
      if (!expMs) return false; // Non-JWT mock tokens in tests
      return expMs <= (Date.now() + bufferSeconds * 1000);
    }

    _persistSessionToStorage(session) {
      if (!session || typeof root === 'undefined' || !root.localStorage) return;
      try {
        let targetKey = null;
        for (let i = 0; i < root.localStorage.length; i++) {
          const k = root.localStorage.key(i);
          if (k && k.startsWith('sb-') && k.endsWith('-auth-token')) {
            targetKey = k;
            break;
          }
        }
        if (!targetKey && this.config && this.config.url) {
          const m = this.config.url.match(/^https?:\/\/([a-z0-9-]+)\.supabase\.co/i);
          if (m) targetKey = `sb-${m[1]}-auth-token`;
        }
        if (targetKey) {
          root.localStorage.setItem(targetKey, JSON.stringify(session));
        }
      } catch (_) {}
    }

    _clearAuthStorage() {
      try {
        if (typeof root !== 'undefined' && root.localStorage) {
          const toRemove = [];
          for (let i = 0; i < root.localStorage.length; i++) {
            const k = root.localStorage.key(i);
            if (!k) continue;
            if (
              (k.startsWith('sb-') && (k.endsWith('-auth-token') || k.includes('code-verifier'))) ||
              k === 'supabase.auth.token' ||
              k === 'biobuddy_scholar_profile' ||
              k === 'biobuddy_last_sync'
            ) {
              toRemove.push(k);
            }
          }
          toRemove.forEach((k) => root.localStorage.removeItem(k));
        }
      } catch (_) {}
      try {
        if (typeof root !== 'undefined' && root.sessionStorage) {
          root.sessionStorage.removeItem('biobuddy_pending_nav');
          root.sessionStorage.removeItem('biobuddy_pending_protected_nav');
          root.sessionStorage.removeItem('biobuddy_google_nonce');
        }
      } catch (_) {}
    }

    async getValidAccessToken(forceRefresh = false) {
      const currentToken = this.getToken();
      if (currentToken && !forceRefresh && !this.isTokenExpiringSoon(currentToken, 60)) {
        return currentToken;
      }

      if (this._refreshPromise) {
        return this._refreshPromise;
      }

      this._refreshPromise = (async () => {
        try {
          await this.ensureInitialized();

          // Re-check after init (getSession inside init may already have refreshed)
          const postInitToken = this.getToken();
          if (postInitToken && !forceRefresh && !this.isTokenExpiringSoon(postInitToken, 60)) {
            return postInitToken;
          }

          if (this.client && this.client.auth) {
            const { data, error } = await this.client.auth.refreshSession();
            if (!error && data && data.session && data.session.access_token) {
              this.session = data.session;
              this.user = data.session.user || this.user;
              this._persistSessionToStorage(data.session);
              this._dispatchAuthChange('TOKEN_REFRESHED');
              return data.session.access_token;
            }
          } else if (this.config && this.config.url && this.config.anonKey && this.session && this.session.refresh_token) {
            const res = await fetch(`${this.config.url}/auth/v1/token?grant_type=refresh_token`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'apikey': this.config.anonKey
              },
              body: JSON.stringify({ refresh_token: this.session.refresh_token })
            });
            if (res.ok) {
              const refreshed = await res.json();
              if (refreshed && refreshed.access_token) {
                this.session = refreshed;
                this.user = refreshed.user || this.user;
                this._persistSessionToStorage(refreshed);
                this._dispatchAuthChange('TOKEN_REFRESHED');
                return refreshed.access_token;
              }
            }
          }

          // Refresh failed or refresh token expired/revoked
          if (currentToken && !this.isTokenExpiringSoon(currentToken, 0) && !forceRefresh) {
            return currentToken;
          }

          await this.signOut();
          return null;
        } catch (err) {
          console.warn('[BioBuddy Auth] Token refresh failed:', err.message);
          if (currentToken && !this.isTokenExpiringSoon(currentToken, 0) && !forceRefresh) {
            return currentToken;
          }
          await this.signOut();
          return null;
        } finally {
          this._refreshPromise = null;
        }
      })();

      return this._refreshPromise;
    }

    async authorizedFetch(url, options = {}) {
      const token = await this.getValidAccessToken(false);
      const buildHeaders = (tok) => {
        const h = { ...(options.headers || {}) };
        if (tok) h['Authorization'] = `Bearer ${tok}`;
        return h;
      };

      let res = await fetch(url, { ...options, headers: buildHeaders(token) });
      if (res.status === 401) {
        const freshToken = await this.getValidAccessToken(true);
        if (freshToken && freshToken !== token) {
          res = await fetch(url, { ...options, headers: buildHeaders(freshToken) });
        }
      }
      return res;
    }

    getOAuthError() {
      const err = this.oauthError;
      this.oauthError = null;
      return err;
    }

    /**
     * Initiates Google OAuth Sign-In via Supabase Auth.
     * Redirects user to Google account selector and returns to BioBuddy.
     */
    async signInWithGoogle(options = {}) {
      await this.ensureInitialized();

      if (!this.isConfigured()) {
        const detailSuffix = this.missingFields && this.missingFields.length > 0
          ? ` (${this.missingFields.join(' and ')} not configured in server environment)`
          : '';
        return {
          ok: false,
          error: 'CONFIG_MISSING',
          missingFields: this.missingFields || [],
          message: `Authentication is currently running in Guest Scholar Mode${detailSuffix}.`
        };
      }

      try {
        const prodOrigin = 'https://biobuddy-2wq3.onrender.com';
        const isLocal = typeof window !== 'undefined' && window.location && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
        const redirectUrl = (isLocal && window.location?.origin)
          ? `${window.location.origin}/`
          : `${prodOrigin}/`;

        const { data, error } = await this.client.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo: redirectUrl,
            queryParams: {
              access_type: 'offline',
              prompt: 'select_account'
            },
            ...options
          }
        });

        if (error) {
          let friendlyMessage = 'Unable to connect to Google sign-in. Please try again.';
          if (error.message && error.message.toLowerCase().includes('provider is not enabled')) {
            friendlyMessage = 'Google Sign-In is not enabled in cloud provider settings. Please check your Supabase dashboard configuration.';
          } else if (error.message) {
            friendlyMessage = error.message;
          }
          return { ok: false, error: error.code || 'OAUTH_ERROR', message: friendlyMessage };
        }

        // Guarantee immediate full-page navigation across all mobile and desktop browsers
        const navTarget = (typeof window !== 'undefined' && window.location && typeof window.location.assign === 'function')
          ? window.location
          : ((typeof root !== 'undefined' && root.location && typeof root.location.assign === 'function')
            ? root.location
            : ((typeof root !== 'undefined' && root.window && root.window.location && typeof root.window.location.assign === 'function')
              ? root.window.location
              : null));
        if (data && data.url && navTarget && typeof navTarget.assign === 'function') {
          navTarget.assign(data.url);
        }

        return { ok: true, data };
      } catch (err) {
        return { ok: false, error: 'NETWORK_ERROR', message: 'Connection error during sign-in. Please check your internet.' };
      }
    }

    /**
     * Safely decodes a JWT payload without external dependencies.
     * Complies with base64url and standard base64 decoding standards.
     */
    decodeJwtPayload(jwtToken) {
      if (!jwtToken || typeof jwtToken !== 'string') return null;
      try {
        const parts = jwtToken.split('.');
        if (parts.length < 2) return null;
        const base64Url = parts[1];
        let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        while (base64.length % 4) {
          base64 += '=';
        }
        const atobFn = (typeof root !== 'undefined' && typeof root.atob === 'function')
          ? root.atob
          : (typeof atob === 'function' ? atob : null);
        let rawStr = '';
        if (atobFn) {
          try {
            rawStr = atobFn(base64);
          } catch (_) {}
        }
        if (!rawStr) {
          try {
            const bufMod = typeof require === 'function' ? require('node:buffer') : null;
            if (bufMod && bufMod.Buffer) {
              return JSON.parse(bufMod.Buffer.from(base64, 'base64').toString('utf8'));
            }
          } catch (_) {}
          if (typeof Buffer !== 'undefined') {
            return JSON.parse(Buffer.from(base64, 'base64').toString('utf8'));
          }
          // Self-contained base64 decode fallback
          const b64chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
          let out = '';
          const clean = String(base64).replace(/=+$/, '');
          for (let bc = 0, bs, buffer, idx = 0; (buffer = clean.charAt(idx++)); ~buffer && ((bs = bc % 4 ? bs * 64 + buffer : buffer), bc++ % 4) ? (out += String.fromCharCode(255 & (bs >> ((-2 * bc) & 6)))) : 0) {
            buffer = b64chars.indexOf(buffer);
          }
          rawStr = out;
        }
        if (rawStr) {
          try {
            const jsonPayload = decodeURIComponent(
              rawStr
                .split('')
                .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
            );
            return JSON.parse(jsonPayload);
          } catch (_) {
            return JSON.parse(rawStr);
          }
        }
        return null;
      } catch (_) {
        return null;
      }
    }

    /**
     * Computes the SHA-256 lowercase hexadecimal hash of a given string.
     * Uses browser SubtleCrypto or Node.js crypto in test environments.
     */
    async computeSha256Hex(str) {
      if (!str || typeof str !== 'string') return '';
      const cryptoObj = (typeof root !== 'undefined' && root.crypto) || (typeof crypto !== 'undefined' ? crypto : null);
      if (cryptoObj && cryptoObj.subtle && typeof cryptoObj.subtle.digest === 'function') {
        const TextEncoderClass = (typeof root !== 'undefined' && root.TextEncoder) || (typeof TextEncoder !== 'undefined' ? TextEncoder : null);
        if (TextEncoderClass) {
          const utf8 = new TextEncoderClass().encode(str);
          const hashBuffer = await cryptoObj.subtle.digest('SHA-256', utf8);
          return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
        }
      }
      try {
        const nodeCrypto = typeof require === 'function' ? require('node:crypto') : null;
        if (nodeCrypto && typeof nodeCrypto.createHash === 'function') {
          return nodeCrypto.createHash('sha256').update(str).digest('hex');
        }
      } catch (_) {}
      return '';
    }

    /**
     * Persists active raw and hashed nonce pair to sessionStorage and memory with timestamps.
     * Protects iOS Safari against tab backgrounding, memory eviction, and page re-evaluations.
     */
    persistAuthNonce(rawNonce, hashedNonce) {
      this.currentRawNonce = rawNonce;
      const entry = { rawNonce, hashedNonce, createdAt: Date.now() };

      // Persist to sessionStorage
      if (typeof root !== 'undefined' && root.sessionStorage) {
        try {
          root.sessionStorage.setItem('biobuddy_auth_nonce', JSON.stringify(entry));
          let history = [];
          try {
            const rawHist = root.sessionStorage.getItem('biobuddy_auth_nonce_history');
            if (rawHist) history = JSON.parse(rawHist);
          } catch (_) {}
          if (!Array.isArray(history)) history = [];
          const tenMinsAgo = Date.now() - 10 * 60 * 1000;
          history = history.filter(h => h && h.createdAt > tenMinsAgo);
          history.push(entry);
          if (history.length > 10) history = history.slice(-10);
          root.sessionStorage.setItem('biobuddy_auth_nonce_history', JSON.stringify(history));
        } catch (_) {}
      }

      // Also persist to localStorage (survives tab switches, popups, and memory pressure across iOS Safari tabs)
      if (typeof root !== 'undefined' && root.localStorage) {
        try {
          root.localStorage.setItem('biobuddy_auth_nonce', JSON.stringify(entry));
          let history = [];
          try {
            const rawHist = root.localStorage.getItem('biobuddy_auth_nonce_history');
            if (rawHist) history = JSON.parse(rawHist);
          } catch (_) {}
          if (!Array.isArray(history)) history = [];
          const tenMinsAgo = Date.now() - 10 * 60 * 1000;
          history = history.filter(h => h && h.createdAt > tenMinsAgo);
          history.push(entry);
          if (history.length > 10) history = history.slice(-10);
          root.localStorage.setItem('biobuddy_auth_nonce_history', JSON.stringify(history));
        } catch (_) {}
      }
    }

    /**
     * Clears authentication nonces from memory, sessionStorage, and localStorage.
     */
    clearAuthNonce() {
      this.currentRawNonce = null;
      if (typeof root !== 'undefined' && root.sessionStorage) {
        try {
          root.sessionStorage.removeItem('biobuddy_auth_nonce');
          root.sessionStorage.removeItem('biobuddy_auth_nonce_history');
        } catch (_) {}
      }
      if (typeof root !== 'undefined' && root.localStorage) {
        try {
          root.localStorage.removeItem('biobuddy_auth_nonce');
          root.localStorage.removeItem('biobuddy_auth_nonce_history');
        } catch (_) {}
      }
    }

    /**
     * Resolves the matching raw nonce for a returned ID token's nonce claim.
     * Checks in-memory raw nonce, active sessionStorage nonce, and recent nonce history.
     */
    async resolveMatchingRawNonce(tokenNonce) {
      if (!tokenNonce || typeof tokenNonce !== 'string') {
        return null;
      }

      const target = tokenNonce.trim().toLowerCase();

      // 1. Check in-memory raw nonce
      if (this.currentRawNonce) {
        const hash = await this.computeSha256Hex(this.currentRawNonce);
        if (hash.toLowerCase() === target || this.currentRawNonce.toLowerCase() === target) {
          return this.currentRawNonce;
        }
      }

      // Helper to test an entry
      const testEntry = async (entry) => {
        if (!entry || !entry.rawNonce) return null;
        const hash = entry.hashedNonce || (await this.computeSha256Hex(entry.rawNonce));
        if (hash.toLowerCase() === target || entry.rawNonce.toLowerCase() === target) {
          this.currentRawNonce = entry.rawNonce;
          return entry.rawNonce;
        }
        return null;
      };

      // 2. Check active sessionStorage nonce
      if (typeof root !== 'undefined' && root.sessionStorage) {
        try {
          const rawActive = root.sessionStorage.getItem('biobuddy_auth_nonce');
          if (rawActive) {
            const matched = await testEntry(JSON.parse(rawActive));
            if (matched) return matched;
          }
        } catch (_) {}

        // Check sessionStorage history
        try {
          const rawHist = root.sessionStorage.getItem('biobuddy_auth_nonce_history');
          if (rawHist) {
            const hist = JSON.parse(rawHist);
            if (Array.isArray(hist)) {
              for (const item of hist.slice().reverse()) {
                const matched = await testEntry(item);
                if (matched) return matched;
              }
            }
          }
        } catch (_) {}
      }

      // 3. Check active localStorage nonce (cross-tab / popup survivor)
      if (typeof root !== 'undefined' && root.localStorage) {
        try {
          const rawActive = root.localStorage.getItem('biobuddy_auth_nonce');
          if (rawActive) {
            const matched = await testEntry(JSON.parse(rawActive));
            if (matched) return matched;
          }
        } catch (_) {}

        // Check localStorage history
        try {
          const rawHist = root.localStorage.getItem('biobuddy_auth_nonce_history');
          if (rawHist) {
            const hist = JSON.parse(rawHist);
            if (Array.isArray(hist)) {
              for (const item of hist.slice().reverse()) {
                const matched = await testEntry(item);
                if (matched) return matched;
              }
            }
          }
        } catch (_) {}
      }

      // DO NOT return tokenNonce: returning the SHA-256 hash causes GoTrue to hash it again,
      // resulting in an unavoidable "Nonces mismatch" error. Return null so the manager handles it cleanly.
      return null;
    }

    /**
     * Cryptographically generates a fresh raw nonce (Supabase recommended 32-byte CSPRNG)
     * and computes its SHA-256 hash formatted as a hex string.
     * Complies strictly with OIDC / Google Identity Services & Supabase Auth standards.
     */
    async generateAuthNonce() {
      const cryptoObj = (typeof root !== 'undefined' && root.crypto) || (typeof crypto !== 'undefined' ? crypto : null);
      let rawNonce = '';
      if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
        const bytes = new Uint8Array(32);
        cryptoObj.getRandomValues(bytes);
        const btoaFn = (typeof root !== 'undefined' && typeof root.btoa === 'function')
          ? root.btoa
          : (typeof btoa === 'function' ? btoa : null);
        if (btoaFn) {
          rawNonce = btoaFn(String.fromCharCode(...bytes));
        } else {
          try {
            const bufMod = typeof require === 'function' ? require('node:buffer') : null;
            if (bufMod && bufMod.Buffer) {
              rawNonce = bufMod.Buffer.from(bytes).toString('base64');
            }
          } catch (_) {}
          if (!rawNonce && typeof Buffer !== 'undefined') {
            rawNonce = Buffer.from(bytes).toString('base64');
          }
          if (!rawNonce) {
            rawNonce = Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
          }
        }
      } else if (cryptoObj && typeof cryptoObj.randomUUID === 'function') {
        rawNonce = cryptoObj.randomUUID();
      } else {
        rawNonce = 'bb_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
      }

      let hashedNonce = await this.computeSha256Hex(rawNonce);
      if (!hashedNonce) {
        hashedNonce = rawNonce;
      }

      this.persistAuthNonce(rawNonce, hashedNonce);
      return { rawNonce, hashedNonce };
    }

    /**
     * Authenticates user with Supabase using a verified Google Identity Services ID Token.
     * GoTrue cryptographically checks:
     * 1. SHA-256(rawNonce) === jwt.claims.nonce OR rawNonce === jwt.claims.nonce
     * 2. RS256 signature from Google JWKS
     * 3. jwt.aud matches the configured Google Client ID
     */
    async signInWithGoogleIdToken(idToken, rawNonce) {
      await this.ensureInitialized();

      if (!this.isConfigured() || !this.client) {
        return {
          ok: false,
          error: 'NOT_CONFIGURED',
          message: 'Authentication is currently running in Guest Scholar Mode.'
        };
      }

      // Introspect ID token claims to see if a nonce claim is embedded
      const payload = this.decodeJwtPayload(idToken);
      const tokenNonce = payload?.nonce;

      // Determine nonce to verify: prioritize explicit rawNonce, fallback to memory or storage resolution
      let nonceToUse = rawNonce || this.currentRawNonce;
      if (!nonceToUse && tokenNonce) {
        nonceToUse = await this.resolveMatchingRawNonce(tokenNonce);
      }

      if (rawNonce === null && !nonceToUse) {
        return {
          ok: false,
          error: 'NONCE_MISSING',
          message: 'Security validation failed: missing authentication nonce.'
        };
      }

      // If token contains a nonce claim, but neither parameter nor storage provided any matching raw nonce
      if (tokenNonce && !nonceToUse) {
        return {
          ok: false,
          error: 'NONCE_EXPIRED',
          message: 'Authentication session expired. Please sign in via the button below.'
        };
      }

      // When token has NO nonce claim, do not pass a nonce (GoTrue requires: both exist or neither exists)
      const authPayload = {
        provider: 'google',
        token: idToken
      };
      if (nonceToUse) {
        authPayload.nonce = nonceToUse;
      }

      try {
        const { data, error } = await this.client.auth.signInWithIdToken(authPayload);

        if (error) {
          let friendlyMessage = error.message || 'Google identity verification failed.';
          if (friendlyMessage.toLowerCase().includes('nonces mismatch') || friendlyMessage.toLowerCase().includes('nonce')) {
            friendlyMessage = 'Authentication security challenge expired or mismatched. Please try again or sign in via browser redirect.';
          } else if (friendlyMessage.toLowerCase().includes('provider is not enabled')) {
            friendlyMessage = 'Google Sign-In is not enabled in cloud provider settings. Please check your Supabase dashboard configuration.';
          }
          return { ok: false, error: error.code || 'ID_TOKEN_ERROR', message: friendlyMessage };
        }

        // Authentication succeeded: clear one-time nonce to maintain replay protection
        this.clearAuthNonce();

        const candidateUser = data?.user || (await this.client.auth.getUser()).data?.user;
        if (!this.isEmailVerified(candidateUser)) {
          console.warn('[BioBuddy Auth] Unverified Google email in GIS sign-in; signing out safely.');
          try { await this.client.auth.signOut(); } catch (_) {}
          this.session = null;
          this.user = null;
          this.oauthError = 'Access Denied: Your Google account email is not verified. Please verify your email with Google or sign in with a verified account.';
          this._dispatchAuthChange('SIGNED_OUT');
          return { ok: false, error: 'EMAIL_UNVERIFIED', message: this.oauthError };
        }

        this.session = data.session;
        this.user = candidateUser;
        await this.syncOnLogin();
        this._dispatchAuthChange('SIGNED_IN');
        return { ok: true, data };
      } catch (err) {
        return { ok: false, error: 'AUTH_EXCEPTION', message: err.message || 'Authentication error.' };
      }
    }

    /**
     * Initializes Google Identity Services (GIS) on demand:
     * - Renders branded Google button in mount container (#gisButtonMount)
     * - Prompts One Tap card if student is unauthenticated
     * - Gracefully falls back to browser redirect button if GIS is blocked or unavailable
     * - Enforces idempotency and eliminates concurrent execution race conditions
     */
    async initGoogleIdentityServices(options = {}) {
      const mountId = typeof options === 'string' ? options : (options?.mountId || 'gisButtonMount');
      await this.ensureInitialized();

      if (!this.isConfigured() || !this.client) {
        return { ok: false, reason: 'NOT_CONFIGURED' };
      }

      const googleClientId = this.config.googleClientId;
      if (!googleClientId) {
        return { ok: false, reason: 'CLIENT_ID_MISSING' };
      }

      // If GIS initialization is already in flight, await it to prevent duplicate execution
      if (this.gisInitPromise) {
        await this.gisInitPromise;
      }

      // If GIS SDK is still downloading in a browser environment, wait for it
      let googleObj = (typeof root !== 'undefined' && root.google) || (typeof google !== 'undefined' ? google : null);
      const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';
      const waitTimeout = typeof options.waitTimeoutMs === 'number' ? options.waitTimeoutMs : (isBrowser ? 3000 : 0);

      if ((!googleObj || !googleObj.accounts || !googleObj.accounts.id) && waitTimeout > 0) {
        await new Promise(resolve => {
          let elapsed = 0;
          const interval = setInterval(() => {
            elapsed += 50;
            const g = (typeof root !== 'undefined' && root.google) || (typeof google !== 'undefined' ? google : null);
            if ((g && g.accounts && g.accounts.id) || elapsed >= waitTimeout) {
              clearInterval(interval);
              resolve();
            }
          }, 50);
        });
        googleObj = (typeof root !== 'undefined' && root.google) || (typeof google !== 'undefined' ? google : null);
      }

      if (!googleObj || !googleObj.accounts || !googleObj.accounts.id) {
        return { ok: false, reason: 'GIS_SDK_NOT_LOADED' };
      }

      try {
        if (!this.gisInitialized) {
          this.gisInitPromise = (async () => {
            const { rawNonce, hashedNonce } = await this.generateAuthNonce();

            // Detect WebKit / Safari
            const isWebKit = typeof root.navigator !== 'undefined' && (
              /iPad|iPhone|iPod/.test(root.navigator.userAgent) ||
              (/Safari/.test(root.navigator.userAgent) && !/Chrome|Chromium|Edg/.test(root.navigator.userAgent))
            );

            googleObj.accounts.id.initialize({
              client_id: googleClientId,
              callback: async (response) => {
                if (!response || !response.credential) {
                  return;
                }
                if (typeof root.dispatchEvent === 'function') {
                  root.dispatchEvent(new root.CustomEvent('biobuddy:gis-submitting'));
                }

                // Introspect token payload to extract token nonce and resolve matching raw nonce
                const payload = this.decodeJwtPayload(response.credential);
                const tokenNonce = payload?.nonce;
                const nonceToVerify = tokenNonce
                  ? (await this.resolveMatchingRawNonce(tokenNonce))
                  : this.currentRawNonce;

                const res = await this.signInWithGoogleIdToken(response.credential, nonceToVerify);
                if (!res.ok) {
                  this.oauthError = res.message;
                  if (typeof root.dispatchEvent === 'function') {
                    root.dispatchEvent(new root.CustomEvent('biobuddy:gis-error', { detail: res }));
                  }
                }
              },
              nonce: hashedNonce,
              auto_select: false,
              cancel_on_tap_outside: true,
              itp_support: true,
              use_fedcm_for_prompt: !isWebKit
            });

            this.gisInitialized = true;
          })();

          await this.gisInitPromise;
          this.gisInitPromise = null;
        }

        const docObj = (typeof document !== 'undefined' ? document : null) || (typeof root !== 'undefined' ? root.document : null);
        const mountElem = docObj ? docObj.getElementById(mountId) : null;
        if (mountElem) {
          if (!mountElem.firstElementChild || mountElem.children.length === 0) {
            mountElem.innerHTML = '';
            const isNight = docObj && docObj.documentElement && typeof docObj.documentElement.getAttribute === 'function' && docObj.documentElement.getAttribute('data-theme') === 'night';
            googleObj.accounts.id.renderButton(mountElem, {
              type: 'standard',
              theme: isNight ? 'filled_black' : 'outline',
              size: 'large',
              text: 'signin_with',
              shape: 'rectangular',
              logo_alignment: 'left',
              width: 280
            });
          }
          mountElem.style.display = 'flex';
        }

        if (!this.isAuthenticated() && !this.gisPrompted && !options.skipPrompt) {
          this.gisPrompted = true;
          try {
            googleObj.accounts.id.prompt((notification) => {
              if (notification && typeof notification.isNotDisplayed === 'function' && notification.isNotDisplayed()) {
                // One Tap suppressed (e.g. cooldown or 3rd-party cookie restriction)
                // The rendered button remains fully active and clickable
              }
            });
          } catch (_) {}
        }

        return { ok: true };
      } catch (err) {
        this.gisInitPromise = null;
        console.warn('[BioBuddy Auth] Google Identity Services initialization warning:', err.message);
        return { ok: false, error: err.message };
      }
    }

    /**
     * Deprecated: Email OTP has been removed in favor of Supabase Google OAuth.
     */
    async sendOtp() {
      return {
        ok: false,
        error: 'OTP_DISABLED',
        message: 'Email OTP login has been removed. Please sign in using "Continue with Google".'
      };
    }

    /**
     * Deprecated: Email OTP has been removed in favor of Supabase Google OAuth.
     */
    async verifyOtp() {
      return {
        ok: false,
        error: 'OTP_DISABLED',
        message: 'Email OTP login has been removed. Please sign in using "Continue with Google".'
      };
    }

    /**
     * Signs out current scholar and switches to Guest Scholar Mode.
     */
    async signOut() {
      if (this.isConfigured() && this.client) {
        try {
          await this.client.auth.signOut({ scope: 'global' });
        } catch (e) {
          try {
            await this.client.auth.signOut();
          } catch (_) {}
          console.warn('[BioBuddy Auth] Error signing out from Supabase:', e);
        }
      }

      this.session = null;
      this.user = null;
      this.gisPrompted = false;
      this._refreshPromise = null;
      this.clearAuthNonce();
      this._clearAuthStorage();

      // Disable GIS auto-select on sign-out to prevent immediate re-authentication
      const googleObj = (typeof root !== 'undefined' && root.google) || (typeof google !== 'undefined' ? google : null);
      if (googleObj && googleObj.accounts && googleObj.accounts.id && typeof googleObj.accounts.id.disableAutoSelect === 'function') {
        try {
          googleObj.accounts.id.disableAutoSelect();
        } catch (_) {}
      }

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
          const isCustomAvatar = (a) => a && typeof a === 'string' && (
            a.startsWith('data:image/') ||
            a.startsWith('http://') ||
            a.startsWith('https://') ||
            a.startsWith('/assets/') ||
            a.startsWith('assets/') ||
            (a.length <= 8 && a !== 'user' && a !== '👩‍🔬')
          );
          let localAvatar = gamificationInstance.profile?.avatar;
          let hasLocalCustom = isCustomAvatar(localAvatar);

          // Auto-migrate legacy base64 avatar from local device storage to persistent cloud Supabase Storage
          if (localAvatar && typeof localAvatar === 'string' && localAvatar.startsWith('data:image/')) {
            try {
              const uploadRes = await this.uploadAvatar(localAvatar);
              if (uploadRes && uploadRes.avatarUrl) {
                localAvatar = uploadRes.avatarUrl;
                gamificationInstance.profile.avatar = uploadRes.avatarUrl;
                gamificationInstance.saveProfile();
                hasLocalCustom = true;
              }
            } catch (migErr) {
              console.warn('[BioBuddy Auth] Auto-migration of local avatar failed:', migErr.message);
            }
          }

          if (cloudData && cloudData.profile) {
            const cloudProf = cloudData.profile;
            const cloudProg = cloudData.progress || {};
            const userMeta = this.user?.user_metadata || {};
            const googleName = (userMeta.full_name || userMeta.name || '').trim();
            const googlePic = userMeta.picture || userMeta.avatar_url;

            const candidateDisplayName = (cloudProf.display_name && cloudProf.display_name !== 'Scholar')
              ? cloudProf.display_name
              : (googleName || cloudProf.display_name || 'Scholar');

            const cloudAvatar = cloudProf.avatar;
            const hasCloudCustom = isCustomAvatar(cloudAvatar);

            let chosenAvatar = '👩‍🔬';
            if (hasCloudCustom) {
              chosenAvatar = cloudAvatar;
            } else if (hasLocalCustom) {
              chosenAvatar = localAvatar;
            } else if (isCustomAvatar(googlePic)) {
              chosenAvatar = googlePic;
            } else if (cloudAvatar && cloudAvatar !== '👩‍🔬' && cloudAvatar !== 'user') {
              chosenAvatar = cloudAvatar;
            } else if (localAvatar && localAvatar !== '👩‍🔬' && localAvatar !== 'user') {
              chosenAvatar = localAvatar;
            }

            const authenticProfile = {
              displayName: candidateDisplayName,
              username: cloudProf.username || 'scholar',
              avatar: chosenAvatar,
              bio: cloudProf.bio || '',
              course: cloudProf.course || '',
              institution: cloudProf.institution || '',
              interests: cloudProf.interests || '',
              lifetimePoints: Math.max(Number(cloudProg.lifetime_points || 0), Number(gamificationInstance.profile?.lifetimePoints || 0)),
              weeklyPoints: Math.max(Number(cloudProg.weekly_points || 0), Number(gamificationInstance.profile?.weeklyPoints || 0)),
              streakDays: Math.max(Number(cloudProg.streak_days || 1), Number(gamificationInstance.profile?.streakDays || 1)),
              quizzesCompleted: Math.max(Number(cloudProg.quizzes_completed || 0), Number(gamificationInstance.profile?.quizzesCompleted || 0)),
              quizzesCorrect: Math.max(Number(cloudProg.quizzes_correct || 0), Number(gamificationInstance.profile?.quizzesCorrect || 0)),
              quizzesTotalQuestions: Math.max(Number(cloudProg.quizzes_total_questions || 0), Number(gamificationInstance.profile?.quizzesTotalQuestions || 0)),
              lastStudiedSubjectId: cloudProg.last_studied_subject_id || gamificationInstance.profile?.lastStudiedSubjectId || 'molecular-biology',
              lastStudiedSubjectName: cloudProg.last_studied_subject_name || gamificationInstance.profile?.lastStudiedSubjectName || 'Molecular Biology',
              lastStudiedTopicName: cloudProg.last_studied_topic_name || gamificationInstance.profile?.lastStudiedTopicName || '',
              earnedBadgeIds: Array.isArray(cloudData.badges) ? cloudData.badges : [],
              recentActivity: (Array.isArray(cloudData.scores) && cloudData.scores.length > 0)
                ? cloudData.scores.map(s => {
                    const acc = s.total_questions > 0 ? Math.round((s.score / s.total_questions) * 100) : 0;
                    return {
                      type: 'quiz',
                      title: `${s.subject_id || 'Question Bank'} Quiz`,
                      score: `${s.score}/${s.total_questions} (${acc}%)`,
                      pointsEarned: (s.score || 0) * 10,
                      timestamp: s.completed_at ? new Date(s.completed_at).toLocaleDateString() : 'Recent'
                    };
                  })
                : (gamificationInstance.profile && Array.isArray(gamificationInstance.profile.recentActivity)
                    ? gamificationInstance.profile.recentActivity
                    : [])
            };

            gamificationInstance.profile = authenticProfile;
            gamificationInstance.saveProfile();
            if (hasLocalCustom && !hasCloudCustom) {
              this.syncProfileToCloud(authenticProfile).catch(() => {});
            }
            if (typeof root.BioBuddyApp !== 'undefined') {
              if (typeof root.BioBuddyApp.refreshTopbarProfile === 'function') {
                root.BioBuddyApp.refreshTopbarProfile();
              }
              if (typeof root.BioBuddyApp.renderProfile === 'function') {
                root.BioBuddyApp.renderProfile();
              }
            }
            if (typeof gamificationInstance.renderProfileView === 'function') {
              gamificationInstance.renderProfileView();
            }
            if (typeof gamificationInstance.renderTopbarChip === 'function') {
              gamificationInstance.renderTopbarChip();
            }
            if (typeof root.dispatchEvent === 'function' && typeof CustomEvent !== 'undefined') {
              root.dispatchEvent(new CustomEvent('biobuddy:profileSynced', {
                detail: { profile: authenticProfile }
              }));
              root.dispatchEvent(new CustomEvent('biobuddy:pointsUpdated', {
                detail: { pointsAdded: 0, newTotal: authenticProfile.lifetimePoints, reason: 'Cloud Sync on Login' }
              }));
            }
            if (root.BioBuddyArcade && root.BioBuddyArcade.manager && typeof root.BioBuddyArcade.manager.syncCloudProgress === 'function') {
              root.BioBuddyArcade.manager.syncCloudProgress().catch(() => {});
            }
            if (root.BioBuddyArcade && root.BioBuddyArcade.manager && typeof root.BioBuddyArcade.manager.reconcileLocalProgress === 'function') {
              root.BioBuddyArcade.manager.reconcileLocalProgress().catch(() => {});
            }
          } else {
            // Genuine initialization for new accounts (0 fabricated points)
            const userMeta = this.user?.user_metadata || {};
            const googleName = (userMeta.full_name || userMeta.name || '').trim();
            const userEmail = (this.user && this.user.email) ? this.user.email : '';
            const emailPrefix = userEmail ? userEmail.split('@')[0] : 'Scholar';
            const candidateName = googleName || emailPrefix;
            const cleanUsername = candidateName.toLowerCase().replace(/[^a-z0-9_]/g, '_').slice(0, 24) || 'scholar';

            const chosenAvatar = hasLocalCustom ? localAvatar : (localAvatar && localAvatar !== '👩‍🔬' ? localAvatar : '👩‍🔬');

            const newProfile = {
              displayName: candidateName,
              username: cleanUsername,
              avatar: chosenAvatar,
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
      if (!this.isAuthenticated()) return null;
      const userId = this.user ? this.user.id : null;
      if (!userId) return null;

      try {
        const token = this.getToken();
        const serverProfilePromise = token
          ? fetch('/api/profile', {
              headers: { 'Authorization': `Bearer ${token}` }
            }).then(r => r.ok ? r.json() : null).catch(() => null)
          : Promise.resolve(null);

        const supabasePromises = (this.client && typeof this.client.from === 'function')
          ? [
              Promise.resolve(this.client.from('profiles').select('*').eq('id', userId).maybeSingle()).catch(() => ({ data: null })),
              Promise.resolve(this.client.from('learning_progress').select('*').eq('user_id', userId).maybeSingle()).catch(() => ({ data: null })),
              Promise.resolve(this.client.from('user_badges').select('badge_id').eq('user_id', userId)).catch(() => ({ data: null })),
              Promise.resolve(this.client.from('quiz_scores').select('id, subject_id, score, total_questions, completed_at').eq('user_id', userId).order('completed_at', { ascending: false }).limit(6)).catch(() => ({ data: null }))
            ]
          : [Promise.resolve({ data: null }), Promise.resolve({ data: null }), Promise.resolve({ data: null }), Promise.resolve({ data: null })];

        const [profRes, progRes, badgeRes, scoresRes, srvRes] = await Promise.all([
          ...supabasePromises,
          serverProfilePromise
        ]);

        let mergedProfile = profRes && profRes.data ? profRes.data : null;
        if (mergedProfile && !mergedProfile.avatar && mergedProfile.avatar_url) {
          mergedProfile.avatar = mergedProfile.avatar_url;
        }
        const srvProfile = srvRes && srvRes.ok ? srvRes.profile : null;

        if (srvProfile) {
          if (!mergedProfile) {
            mergedProfile = {
              display_name: srvProfile.displayName,
              username: srvProfile.username,
              avatar: srvProfile.avatar,
              bio: srvProfile.bio || '',
              course: srvProfile.course || '',
              institution: srvProfile.institution || '',
              interests: srvProfile.interests || ''
            };
          } else {
            const dbAvatar = mergedProfile.avatar;
            const dbHasCustom = dbAvatar && (
              dbAvatar.startsWith('data:image/') ||
              dbAvatar.startsWith('http') ||
              dbAvatar.startsWith('/assets/') ||
              dbAvatar.startsWith('assets/')
            );
            const srvIsCustom = srvProfile.avatar && (
              srvProfile.avatar.startsWith('data:image/') ||
              srvProfile.avatar.startsWith('http') ||
              srvProfile.avatar.startsWith('/assets/') ||
              srvProfile.avatar.startsWith('assets/')
            );
            if (!dbHasCustom && srvIsCustom && dbAvatar !== '👩‍🔬') {
              mergedProfile.avatar = srvProfile.avatar;
            }
          }
        }

        return {
          profile: mergedProfile,
          progress: progRes && progRes.data ? progRes.data : null,
          badges: badgeRes && badgeRes.data ? badgeRes.data.map(b => b.badge_id) : [],
          scores: (scoresRes && scoresRes.data) ? scoresRes.data : []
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
          email: (this.user && this.user.email) ? this.user.email : '',
          display_name: profile.displayName || 'Scholar',
          username: profile.username || 'scholar',
          avatar: (profile.avatar && profile.avatar !== 'user') ? profile.avatar : '👩‍🔬',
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

        const [profRes, progRes] = await Promise.all([
          this.client.from('profiles').upsert(profilePayload),
          this.client.from('learning_progress').upsert(progressPayload)
        ]);

        if (profRes && profRes.error) {
          console.warn('[BioBuddy Auth] Profile upsert error, retrying with minimal fields:', profRes.error.message);
          const minimalProfile = Object.assign({}, profilePayload);
          delete minimalProfile.email;
          try {
            await Promise.resolve(this.client.from('profiles').upsert(minimalProfile));
          } catch (_) {}
        }

        // 3. Sync earned badges
        if (Array.isArray(profile.earnedBadgeIds) && profile.earnedBadgeIds.length > 0) {
          const badgeRows = profile.earnedBadgeIds.map(badgeId => ({
            user_id: userId,
            badge_id: badgeId
          }));
          try {
            await Promise.resolve(this.client.from('user_badges').upsert(badgeRows, { onConflict: 'user_id,badge_id' }));
          } catch (_) {}
        }

        // 4. Synchronize profile with BioBuddy authoritative backend directory
        const token = this.getToken();
        if (token) {
          fetch('/api/profile/sync', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              displayName: profile.displayName || profilePayload.display_name,
              username: profile.username || profilePayload.username,
              avatar: profile.avatar || profilePayload.avatar,
              email: profilePayload.email,
              lifetimePoints: profile.lifetimePoints || 0,
              weeklyPoints: profile.weeklyPoints || 0,
              quizzesCompleted: profile.quizzesCompleted || 0,
              bio: profile.bio || '',
              course: profile.course || '',
              institution: profile.institution || '',
              interests: profile.interests || ''
            })
          }).catch(() => {});
        }

        return { ok: true };
      } catch (err) {
        console.warn('[BioBuddy Auth] Error syncing profile to cloud:', err.message);
        return { ok: false, error: err.message };
      }
    }

    /**
     * Uploads student profile picture to Supabase Storage and updates matching profile record.
     * Strictly requires authenticated scholar.
     */
    async uploadAvatar(dataUrl) {
      if (!this.isAuthenticated()) {
        return { ok: false, error: 'NOT_AUTHENTICATED', message: 'You must be signed in to upload a profile picture.' };
      }
      const token = this.getToken();
      const res = await fetch('/api/profile/avatar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ avatar: dataUrl })
      });
      if (!res.ok) {
        let errMessage = 'Failed to upload photo';
        try {
          const errData = await res.json();
          if (errData && errData.message) {
            errMessage = errData.message;
            if (errData.databaseError && errData.databaseError.message) {
              errMessage += ` (${errData.databaseError.code || errData.databaseError.httpStatus}: ${errData.databaseError.message})`;
            } else if (errData.storageError && errData.storageError.code && !errMessage.includes(errData.storageError.code)) {
              errMessage += ` (${errData.storageError.code})`;
            }
          }
        } catch (_) {}
        throw new Error(errMessage);
      }
      const data = await res.json();
      if (!data || !data.ok || !data.avatarUrl) {
        throw new Error(data?.message || 'Failed to upload photo to storage');
      }

      // Also update in client Supabase profiles table if client is authenticated
      if (this.client && this.user && this.user.id) {
        try {
          const updateQuery = this.client.from('profiles').update({
            avatar: data.avatarUrl,
            updated_at: new Date().toISOString()
          }).eq('id', this.user.id);
          if (updateQuery) {
            await Promise.resolve(updateQuery);
          }
        } catch (dbErr) {
          console.warn('[BioBuddy Auth] Client DB profile avatar update notice:', dbErr ? dbErr.message : dbErr);
        }
      }

      return data;
    }

    /**
     * Removes student profile picture, reverting to default avatar.
     * Strictly requires authenticated scholar.
     */
    async removeAvatar() {
      if (!this.isAuthenticated()) {
        return { ok: true, avatar: '👩‍🔬', avatarUrl: '👩‍🔬' };
      }
      const token = this.getToken();
      const res = await fetch('/api/profile/avatar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ action: 'remove' })
      });
      if (!res.ok) {
        let errMessage = 'Failed to remove photo';
        try {
          const errData = await res.json();
          if (errData && errData.message) errMessage = errData.message;
        } catch (_) {}
        throw new Error(errMessage);
      }
      const data = await res.json();
      if (this.client && this.user && this.user.id) {
        try {
          const removeQuery = this.client.from('profiles').update({
            avatar: '👩‍🔬',
            updated_at: new Date().toISOString()
          }).eq('id', this.user.id);
          if (removeQuery) {
            await Promise.resolve(removeQuery);
          }
        } catch (dbErr) {
          console.warn('[BioBuddy Auth] Client DB profile avatar removal notice:', dbErr ? dbErr.message : dbErr);
        }
      }
      return data;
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
     * Fetches genuine leaderboard standings from Supabase database or authoritative server.
     * Uses real registered users' quiz scores and public profiles.
     * Never exposes student email addresses.
     */
    async fetchLeaderboard({ limit = 25, mode = null, subjectId = null } = {}) {
      await this.init();
      if (!this.isConfigured() || !this.client) {
        try {
          const sRes = await fetch(`/api/quiz/leaderboard?limit=${limit}${mode ? `&mode=${encodeURIComponent(mode)}` : ''}${subjectId ? `&subjectId=${encodeURIComponent(subjectId)}` : ''}`);
          if (sRes.ok) {
            const sData = await sRes.json();
            if (sData && Array.isArray(sData.leaderboard) && sData.leaderboard.length > 0) {
              return { ok: true, total: sData.leaderboard.length, leaderboard: sData.leaderboard };
            }
          }
        } catch (_) {}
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

        const fetchServerLeaderboard = async () => {
          try {
            const sRes = await fetch(`/api/quiz/leaderboard?limit=${limit}${mode ? `&mode=${encodeURIComponent(mode)}` : ''}${subjectId ? `&subjectId=${encodeURIComponent(subjectId)}` : ''}`).catch(() => null);
            if (sRes && sRes.ok) {
              const sData = await sRes.json().catch(() => null);
              if (sData && Array.isArray(sData.leaderboard) && sData.leaderboard.length > 0) {
                return sData.leaderboard;
              }
            }
          } catch (_) {}
          return [];
        };

        // Fetch client-side cloud scores and server leaderboard in parallel
        const [scoresResult, serverEntries] = await Promise.all([
          Promise.resolve(query).catch(err => ({ data: null, error: err })),
          fetchServerLeaderboard()
        ]);

        const scores = scoresResult && Array.isArray(scoresResult.data) ? scoresResult.data : [];

        // Deduplicate attempts by stable user ID: keep each student's best attempt according to ranking rules
        const bestAttemptByUser = new Map();
        for (const s of scores) {
          const uid = s.user_id;
          if (!uid || uid.startsWith('guest_') || uid === 'anonymous') continue;

          const existing = bestAttemptByUser.get(uid);
          if (!existing) {
            bestAttemptByUser.set(uid, s);
          } else {
            const newScore = Number(s.score || 0);
            const oldScore = Number(existing.score || 0);
            if (newScore > oldScore) {
              bestAttemptByUser.set(uid, s);
            } else if (newScore === oldScore) {
              const newDur = Number(s.duration_seconds || 0);
              const oldDur = Number(existing.duration_seconds || 0);
              if (newDur > 0 && (oldDur <= 0 || newDur < oldDur)) {
                bestAttemptByUser.set(uid, s);
              } else if (newDur === oldDur) {
                if (new Date(s.completed_at) < new Date(existing.completed_at)) {
                  bestAttemptByUser.set(uid, s);
                }
              }
            }
          }
        }

        const uniqueScores = Array.from(bestAttemptByUser.values());

        // Fetch corresponding profile display names & avatars (without email)
        const userIds = uniqueScores.map(s => s.user_id);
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

        // Assemble client entries
        const clientEntries = uniqueScores.map(s => {
          const prof = profileMap.get(s.user_id) || {};
          const isCurrentUser = Boolean(this.user && this.user.id === s.user_id);
          const totalQ = Number(s.total_questions || 10);
          const scoreVal = Number(s.score || 0);
          const accuracyVal = (s.accuracy_pct !== undefined && s.accuracy_pct !== null && !isNaN(Number(s.accuracy_pct)))
            ? Math.round(Number(s.accuracy_pct))
            : (totalQ > 0 ? Math.round((scoreVal / totalQ) * 100) : 0);

          return {
            id: s.id,
            userId: s.user_id,
            displayName: prof.display_name || 'Scholar',
            username: prof.username || 'scholar',
            avatar: prof.avatar || '👩‍🔬',
            score: scoreVal,
            totalQuestions: totalQ,
            durationSeconds: Number(s.duration_seconds || 0),
            accuracy: accuracyVal,
            mode: s.mode || 'subject_quiz',
            subjectId: s.subject_id || 'general',
            completedAt: s.completed_at,
            verified: true,
            isCurrentUser
          };
        });

        // Merge client entries and authoritative server entries seamlessly into a unified map
        const combinedMap = new Map();
        for (const entry of (serverEntries || [])) {
          const uid = entry.userId || (entry.username ? entry.username.toLowerCase() : null) || entry.id;
          if (uid) combinedMap.set(uid, { ...entry });
        }

        for (const entry of clientEntries) {
          const uid = entry.userId || (entry.username ? entry.username.toLowerCase() : null) || entry.id;
          if (!uid) continue;
          if (!combinedMap.has(uid)) {
            combinedMap.set(uid, entry);
          } else {
            const existing = combinedMap.get(uid);
            const resolvedDisplayName = (existing.displayName && existing.displayName !== 'Scholar' && existing.displayName !== 'Student')
              ? existing.displayName
              : ((entry.displayName && entry.displayName !== 'Scholar' && entry.displayName !== 'Student') ? entry.displayName : (existing.displayName || entry.displayName || 'Scholar'));
            const resolvedUsername = (existing.username && existing.username !== 'scholar')
              ? existing.username
              : ((entry.username && entry.username !== 'scholar') ? entry.username : (existing.username || entry.username || 'scholar'));
            const resolvedAvatar = (existing.avatar && existing.avatar !== '👩‍🔬')
              ? existing.avatar
              : (entry.avatar || existing.avatar || '👩‍🔬');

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
              combinedMap.set(uid, { ...existing, ...entry, displayName: resolvedDisplayName, username: resolvedUsername, avatar: resolvedAvatar });
            } else {
              combinedMap.set(uid, { ...existing, displayName: resolvedDisplayName, username: resolvedUsername, avatar: resolvedAvatar });
            }
          }
        }

        const mergedList = Array.from(combinedMap.values());
        mergedList.sort((a, b) => {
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

        const ranked = mergedList.slice(0, limit).map((s, idx) => ({
          ...s,
          rank: idx + 1,
          isCurrentUser: Boolean(this.user && (this.user.id === s.userId || (this.user.email && s.email === this.user.email)))
        }));

        return { ok: true, total: ranked.length, leaderboard: ranked };
      } catch (err) {
        console.warn('[BioBuddy Auth] Error fetching cloud leaderboard:', err.message);
        const sLeaderboard = await fetchServerLeaderboard();
        if (sLeaderboard.length > 0) {
          return { ok: true, total: sLeaderboard.length, leaderboard: sLeaderboard };
        }
        return { ok: true, total: 0, leaderboard: [] };
      }
    }

    /**
     * Fetches genuine XP standings from Supabase learning_progress table or authoritative server.
     * Uses real registered users' lifetime and weekly points.
     * Features in-flight promise sharing and 30-second TTL memoization.
     * Never exposes student email addresses.
     */
    async fetchPointsLeaderboard({ limit = 25, sort = 'weekly' } = {}) {
      const cacheKey = `${limit}_${sort}`;
      const now = Date.now();
      if (!this._leaderboardCache) this._leaderboardCache = new Map();
      if (!this._leaderboardInFlight) this._leaderboardInFlight = new Map();

      const cached = this._leaderboardCache.get(cacheKey);
      if (cached && (now - cached.time < 30000)) {
        return cached.data;
      }

      if (this._leaderboardInFlight.has(cacheKey)) {
        return this._leaderboardInFlight.get(cacheKey);
      }

      const p = (async () => {
        await this.init();

        const fetchServerLeaderboard = async () => {
          try {
            const sRes = await fetch(`/api/leaderboard?limit=${limit}&sort=${encodeURIComponent(sort)}`).catch(() => null);
            if (sRes && sRes.ok) {
              const sData = await sRes.json().catch(() => null);
              if (sData && Array.isArray(sData.leaderboard) && sData.leaderboard.length > 0) {
                return sData.leaderboard;
              }
            }
          } catch (_) {}
          return [];
        };

        if (!this.isConfigured() || !this.client) {
          const serverEntries = await fetchServerLeaderboard();
          if (serverEntries.length > 0) {
            const resData = { ok: true, total: serverEntries.length, leaderboard: serverEntries };
            this._leaderboardCache.set(cacheKey, { time: Date.now(), data: resData });
            return resData;
          }
          return { ok: false, error: 'NOT_CONFIGURED', leaderboard: [] };
        }

        try {
          const [progResult, serverEntries] = await Promise.all([
            Promise.resolve(
              this.client
                .from('learning_progress')
                .select('user_id, lifetime_points, weekly_points, streak_days, quizzes_completed, quizzes_correct')
                .order('weekly_points', { ascending: false })
                .order('lifetime_points', { ascending: false })
                .order('quizzes_completed', { ascending: false })
                .order('user_id', { ascending: true })
                .limit(limit)
            ).catch(err => ({ data: null, error: err })),
            fetchServerLeaderboard()
          ]);

          const progressRows = (progResult && Array.isArray(progResult.data)) ? progResult.data : [];

          // Filter to accounts with genuine positive points
          const activeRows = progressRows.filter(r => (sort === 'weekly' ? Number(r.weekly_points || 0) > 0 : Number(r.lifetime_points || 0) > 0));

          const userIds = Array.from(new Set(activeRows.map(r => r.user_id)));
          const profileMap = new Map();

          if (userIds.length > 0) {
            try {
              const query = this.client
                .from('profiles')
                .select('id, display_name, username, avatar')
                .in('id', userIds);
              const { data: profiles, error: profErr } = await Promise.resolve(query);
              if (!profErr && Array.isArray(profiles)) {
                profiles.forEach(p => profileMap.set(p.id, p));
              }
            } catch (_) {}
          }

          const cloudRankedMap = new Map();
          for (const r of activeRows) {
            const prof = profileMap.get(r.user_id) || {};
            const isCurrentUser = Boolean(this.user && this.user.id === r.user_id);
            const totalQ = (r.quizzes_completed || 0) * 5;
            const accuracy = totalQ > 0 ? Math.round(((r.quizzes_correct || 0) / totalQ) * 100) : 100;
            cloudRankedMap.set(r.user_id, {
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
              verified: true,
              isCurrentUser
            });
          }

          // Authoritative parallel merge with server leaderboard: ensures all active scholars are visible globally
          const mergedMap = new Map();
          for (const se of serverEntries) {
            const uid = se.userId || se.id;
            if (uid) mergedMap.set(uid, se);
          }

          for (const [uid, ce] of cloudRankedMap.entries()) {
            if (!mergedMap.has(uid)) {
              mergedMap.set(uid, ce);
            } else {
              const srv = mergedMap.get(uid);
              const hasAuthName = ce.displayName && ce.displayName !== 'Scholar' && ce.displayName !== 'Student';
              mergedMap.set(uid, {
                ...srv,
                displayName: hasAuthName ? ce.displayName : (srv.displayName || ce.displayName || 'Scholar'),
                username: (ce.username && ce.username !== 'scholar') ? ce.username : (srv.username || ce.username || 'scholar'),
                avatar: (ce.avatar && ce.avatar !== '👩‍🔬') ? ce.avatar : (srv.avatar || ce.avatar || '👩‍🔬'),
                weeklyPoints: Math.max(Number(srv.weeklyPoints || 0), Number(ce.weeklyPoints || 0)),
                lifetimePoints: Math.max(Number(srv.lifetimePoints || 0), Number(ce.lifetimePoints || 0)),
                challengesCompleted: Math.max(Number(srv.challengesCompleted || 0), Number(ce.challengesCompleted || 0)),
                isCurrentUser: Boolean(srv.isCurrentUser || ce.isCurrentUser)
              });
            }
          }

          const mergedList = Array.from(mergedMap.values()).filter(e => {
            const pts = sort === 'weekly' ? Number(e.weeklyPoints || 0) : Number(e.lifetimePoints || 0);
            if (pts <= 0) return false;
            const uid = String(e.userId || e.id || '');
            const un = String(e.username || '').toLowerCase();
            const em = String(e.email || '').toLowerCase();
            if (uid === 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8') return false;
            if (un === 'lucifer') return false;
            if (em === 'rm0212174@gmail.com') return false;
            return true;
          });
          mergedList.sort((a, b) => {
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

          mergedList.forEach((e, idx) => { e.rank = idx + 1; });
          const resData = { ok: true, total: mergedList.length, leaderboard: mergedList };
          this._leaderboardCache.set(cacheKey, { time: Date.now(), data: resData });
          return resData;
        } catch (err) {
          console.warn('[BioBuddy Auth] Error fetching cloud points leaderboard:', err.message);
          const serverEntries = await fetchServerLeaderboard();
          const resData = { ok: true, total: serverEntries.length, leaderboard: serverEntries };
          this._leaderboardCache.set(cacheKey, { time: Date.now(), data: resData });
          return resData;
        }
      })().finally(() => {
        this._leaderboardInFlight.delete(cacheKey);
      });

      this._leaderboardInFlight.set(cacheKey, p);
      return p;
    }

    /**
     * Fetches authenticated user's quiz history across devices.
     */
    async fetchUserQuizHistory() {
      if (!this.isAuthenticated()) return { ok: true, history: [] };
      const token = this.getToken();
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      try {
        const res = await fetch(`/api/quiz/history?userId=${encodeURIComponent(this.user.id)}`, { headers });
        if (res.ok) {
          const data = await res.json();
          return data;
        }
      } catch (_) {}
      return { ok: false, history: [] };
    }

    /**
     * Fetches authenticated user's exam prep history across devices.
     */
    async fetchUserExamHistory() {
      if (!this.isAuthenticated()) return { ok: true, history: [] };
      const token = this.getToken();
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      try {
        const res = await fetch('/api/exams/history', { headers });
        if (res.ok) {
          const data = await res.json();
          return data;
        }
      } catch (_) {}
      return { ok: false, history: [] };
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
