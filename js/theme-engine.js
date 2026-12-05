/**
 * BioBuddy Global Theme Engine
 * Unified state management, instant switching, and cross-page persistence
 * Supports: 'light', 'study', 'night' (with 'dark' as alias for 'night')
 */
(function() {
  'use strict';

  function normalize(t) {
    var s = String(t || '').toLowerCase().trim();
    if (s === 'dark') s = 'night';
    return (s === 'light' || s === 'study' || s === 'night') ? s : 'light';
  }

  function getSavedTheme() {
    try {
      var s = localStorage.getItem('biobuddy_theme') ||
              localStorage.getItem('biobuddy_academic_theme') ||
              localStorage.getItem('biobuddy_theme_v2');
      return normalize(s);
    } catch (_) {
      return 'light';
    }
  }

  function applyToDom(t) {
    var valid = normalize(t);
    if (document.documentElement) {
      document.documentElement.setAttribute('data-theme', valid);
    }
    if (document.body) {
      document.body.setAttribute('data-theme', valid);
      // Retain existing non-theme classes on body
      var existing = (document.body.className || '')
        .replace(/\b(light|study|night|dark)-theme\b/g, '')
        .trim();
      document.body.className = (existing ? existing + ' ' : '') + valid + '-theme';
    }
    syncButtons(valid);
  }

  function syncButtons(current) {
    var valid = normalize(current);
    var btns = document.querySelectorAll('.theme-pill-btn, [data-set-theme], [data-theme]');
    btns.forEach(function(btn) {
      var target = normalize(btn.getAttribute('data-set-theme') || btn.getAttribute('data-theme'));
      if (target === valid) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    // Also update any standalone toggle buttons that show current theme label/icon
    var labelEl = document.getElementById('themeLabel');
    if (labelEl) {
      labelEl.textContent = valid === 'night' ? 'Dark' : (valid === 'study' ? 'Study' : 'Light');
    }
  }

  function setTheme(newTheme) {
    var valid = normalize(newTheme);
    try {
      localStorage.setItem('biobuddy_theme', valid);
      localStorage.setItem('biobuddy_academic_theme', valid);
      localStorage.setItem('biobuddy_theme_v2', valid);
    } catch (_) {}

    applyToDom(valid);

    // Notify listeners (e.g. charts, canvases, interactive tools)
    try {
      window.dispatchEvent(new CustomEvent('biobuddy-theme-changed', { detail: { theme: valid } }));
      window.dispatchEvent(new CustomEvent('biobuddy:themeChanged', { detail: { theme: valid } }));
    } catch (_) {}

    return valid;
  }

  function toggleTheme() {
    var current = getSavedTheme();
    var next = current === 'light' ? 'study' : (current === 'study' ? 'night' : 'light');
    return setTheme(next);
  }

  function bindEvents() {
    // Intercept clicks on any element with data-set-theme, data-theme or .theme-pill-btn
    document.addEventListener('click', function(e) {
      var btn = e.target.closest('.theme-pill-btn, [data-set-theme], [data-theme], .theme-toggle-btn');
      if (!btn || btn === document.documentElement || btn === document.body) return;

      var target = btn.getAttribute('data-set-theme') || btn.getAttribute('data-theme');
      if (target) {
        e.preventDefault();
        setTheme(target);
      } else if (btn.classList.contains('theme-toggle-btn') || btn.onclick) {
        // Fallback toggle for 2-way/3-way toggle buttons
        e.preventDefault();
        toggleTheme();
      }
    });

    // Initial button sync
    syncButtons(getSavedTheme());
  }

  // Early execution to prevent flash of unstyled theme (FOUC)
  var initialTheme = getSavedTheme();
  applyToDom(initialTheme);

  // Bind DOM ready and window events
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      applyToDom(getSavedTheme());
      bindEvents();
    });
  } else {
    bindEvents();
  }

  // Cross-tab synchronization
  window.addEventListener('storage', function(e) {
    if (e.key === 'biobuddy_theme' || e.key === 'biobuddy_academic_theme' || e.key === 'biobuddy_theme_v2') {
      applyToDom(normalize(e.newValue));
    }
  });

  // Expose to global window
  window.BioBuddyTheme = {
    getTheme: function() {
      return document.documentElement.getAttribute('data-theme') || getSavedTheme();
    },
    setTheme: setTheme,
    toggleTheme: toggleTheme,
    init: function() {
      applyToDom(getSavedTheme());
      syncButtons(getSavedTheme());
    }
  };

  // Backwards compatibility alias for inline scripts calling toggleTheme()
  window.toggleTheme = toggleTheme;

})();
