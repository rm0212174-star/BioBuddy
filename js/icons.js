/**
 * BioBuddy - Modern Icon System (Lucide SVG Integration)
 * File: js/icons.js
 * 
 * Provides unified, accessible, and high-performance SVG outline icons
 * based on the official Lucide icon library. Supports declarative markup
 * (<i data-lucide="icon-name"></i>) and dynamic programmatic SVG generation.
 */

(function (global) {
  'use strict';

  // Helper to convert kebab-case to PascalCase for Lucide icons lookup
  function toPascalCase(str) {
    if (!str) return '';
    return str
      .split(/[-_ ]+/)
      .map(part => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join('');
  }

  // Helper to convert PascalCase/camelCase to kebab-case
  function toKebabCase(str) {
    if (!str) return '';
    return str
      .replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2')
      .toLowerCase()
      .replace(/^-/, '');
  }

  // Comprehensive alias & emoji mapping for unified iconography
  const ICON_ALIASES = {
    // Emojis to Lucide canonical keys
    '🏠': 'Home',
    '🔬': 'Microscope',
    '🧬': 'Dna',
    '📝': 'BookOpen',
    '🔎': 'Search',
    '🔍': 'Search',
    '🎮': 'Gamepad2',
    '🎯': 'Target',
    '🤖': 'Bot',
    '📈': 'LineChart',
    '📑': 'Table2',
    '📊': 'BarChart2',
    '🏆': 'Trophy',
    '👤': 'User',
    '👩‍🔬': 'User',
    '👨‍🔬': 'User',
    '☀️': 'Sun',
    '☀': 'Sun',
    '📖': 'BookOpen',
    '🌙': 'Moon',
    '🔥': 'Flame',
    '🚪': 'LogOut',
    '🎓': 'GraduationCap',
    '🔒': 'Lock',
    '☁️': 'Cloud',
    '☁': 'Cloud',
    '⚡': 'Zap',
    '🌟': 'Star',
    '⭐': 'Star',
    '☆': 'Star',
    '🧠': 'Brain',
    '📋': 'ClipboardCheck',
    '⚠️': 'AlertTriangle',
    '⚠': 'AlertTriangle',
    '🛡️': 'ShieldCheck',
    '🛡': 'ShieldCheck',
    '✓': 'Check',
    '✅': 'CheckCircle2',
    '❌': 'XCircle',
    '✕': 'X',
    '🔄': 'RefreshCw',
    '🔁': 'Repeat',
    '📚': 'Library',
    '📄': 'FileText',
    '🔗': 'Link',
    '🏷️': 'Tag',
    '🏷': 'Tag',
    '🌐': 'Globe',
    '🔊': 'Volume2',
    '🔇': 'VolumeX',
    '🕵️': 'Search',
    '🕵': 'Search',
    '🧩': 'Puzzle',
    '🚨': 'ShieldAlert',
    '🎙️': 'Mic',
    '🎙': 'Mic',
    '🏭': 'Building2',
    '🌍': 'Globe2',
    '⚖️': 'Scale',
    '⚖': 'Scale',
    '🧭': 'Compass',
    '🏛️': 'Landmark',
    '🏛': 'Landmark',
    '🤝': 'Handshake',
    '📐': 'Calculator',
    '📥': 'Download',
    '📁': 'FolderOpen',
    '🧪': 'FlaskConical',
    '⚙️': 'Settings',
    '⚙': 'Settings',
    '🎨': 'Palette',
    '🖼️': 'Image',
    '🖼': 'Image',
    '🌈': 'Sparkles',
    '✨': 'Sparkles',
    '🗑️': 'Trash2',
    '🗑': 'Trash2',
    '🧫': 'Disc',
    '💡': 'Lightbulb',
    '🚀': 'Rocket',
    '🛠️': 'Wrench',
    '🛠': 'Wrench',
    '👁️': 'Eye',
    '👁': 'Eye',
    '🙈': 'EyeOff',
    '🎉': 'Trophy',
    '👋': 'Smile',
    '🔔': 'Bell',
    'ℹ️': 'Info',
    'ℹ': 'Info',
    '⏹️': 'Square',
    '⏹': 'Square',
    '➕': 'Plus',
    '➖': 'Minus',
    '❓': 'HelpCircle',
    '💎': 'Diamond',
    '🥇': 'Award',
    '🥈': 'Award',
    '🥉': 'Award',
    '👑': 'Crown',
    '🔤': 'Type',
    '🔠': 'Type',
    '🔀': 'Shuffle',
    '⛔': 'ShieldAlert',
    '⏱️': 'Clock',
    '⏱': 'Clock',

    // Text aliases to Lucide keys
    home: 'Home',
    dashboard: 'LayoutDashboard',
    equipment: 'FlaskConical',
    diagrams: 'Network',
    'question-bank': 'BookOpen',
    'research-finder': 'Search',
    arcade: 'Gamepad2',
    career: 'Briefcase',
    ai: 'Bot',
    'sequence-lab': 'Dna',
    bioinformatics: 'GitBranch',
    'bioinformatics-hub': 'GitBranch',
    phylogeny: 'GitBranch',
    'tree-viewer': 'GitBranch',
    'graph-studio': 'LineChart',
    'bio-excel': 'Table2',
    leaderboard: 'Trophy',
    profile: 'User',
    settings: 'Settings',

    // Scientific tools
    dna: 'Dna',
    microscope: 'Microscope',
    beaker: 'FlaskRound',
    flask: 'FlaskConical',
    testtube: 'TestTube2',
    pipette: 'Pipette',
    calculator: 'Calculator',
    spreadsheet: 'Table2',
    formula: 'Sigma',
    chart: 'LineChart',
    scatter: 'ScatterChart',
    barchart: 'BarChart3',
    regression: 'TrendingUp',
    download: 'Download',
    upload: 'Upload',
    copy: 'Copy',
    trash: 'Trash2',
    refresh: 'RefreshCw',
    repeat: 'Repeat',
    target: 'Target',
    history: 'History',
    message: 'MessageSquare',
    zap: 'Zap',
    star: 'Star',
    flame: 'Flame',
    clock: 'Clock',
    lock: 'Lock',
    unlock: 'Unlock',
    cloud: 'Cloud',
    shield: 'ShieldCheck',
    alert: 'AlertTriangle',
    check: 'Check',
    close: 'X',
    external: 'ExternalLink',
    globe: 'Globe',
    book: 'BookOpen',
    graduation: 'GraduationCap',
    award: 'Award',
    sun: 'Sun',
    moon: 'Moon',
    volume: 'Volume2',
    mute: 'VolumeX',
    puzzle: 'Puzzle',
    detective: 'Search',
    sparkles: 'Sparkles',
    mic: 'Mic',
    scale: 'Scale',
    compass: 'Compass',
    building: 'Building2',
    handshake: 'Handshake',
    grid: 'LayoutGrid',
    logout: 'LogOut',
    login: 'LogIn',
    palette: 'Palette',
    info: 'Info',
    success: 'CheckCircle2',
    warning: 'AlertTriangle',
    error: 'AlertCircle',
    x: 'X'
  };

  const BioBuddyIcons = {
    /**
     * Resolves an icon name/emoji to canonical PascalCase Lucide icon key
     */
    resolveKey(name) {
      if (!name) return 'HelpCircle';
      const clean = String(name).trim();
      if (ICON_ALIASES[clean]) return ICON_ALIASES[clean];
      const lower = clean.toLowerCase();
      if (ICON_ALIASES[lower]) return ICON_ALIASES[lower];
      return toPascalCase(clean);
    },

    /**
     * Generates clean SVG markup synchronously from Lucide definitions.
     * Safe for both static rendering and innerHTML template strings.
     */
    get(name, options = {}) {
      const lucideLib = global.lucide || (typeof require === 'function' ? require('lucide') : null);
      const iconKey = this.resolveKey(name);
      const iconData = lucideLib && lucideLib.icons ? lucideLib.icons[iconKey] : null;

      const size = options.size || 20;
      const strokeWidth = options.strokeWidth || 2;
      const kebabName = toKebabCase(iconKey);
      const extraClass = options.className || options.class || '';
      const className = `lucide lucide-${kebabName} bio-icon ${extraClass}`.trim();
      const style = options.style ? ` style="${options.style}"` : '';

      const aria = options.ariaLabel
        ? `role="img" aria-label="${options.ariaLabel}"`
        : 'aria-hidden="true"';

      if (!iconData) {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" class="${className}" ${aria}${style}><circle cx="12" cy="12" r="9"></circle></svg>`;
      }

      const children = iconData
        .map(([tag, attrs]) => {
          const attrStr = Object.entries(attrs)
            .map(([k, v]) => `${k}="${v}"`)
            .join(' ');
          return `<${tag} ${attrStr}></${tag}>`;
        })
        .join('');

      return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" class="${className}" ${aria}${style}>${children}</svg>`;
    },

    /**
     * Scans and renders all elements with data-lucide in rootContainer.
     * Uses Lucide's createIcons() with BioBuddy theme presets.
     */
    render(rootContainer) {
      if (!global.lucide || typeof global.lucide.createIcons !== 'function') return;

      const root = rootContainer || (typeof document !== 'undefined' ? document : null);
      if (!root) return;

      try {
        global.lucide.createIcons({
          root: root === document ? document.body : root,
          nameAttr: 'data-lucide',
          attrs: {
            'stroke-width': 2,
            'aria-hidden': 'true',
            class: 'bio-icon'
          }
        });
      } catch (e) {
        console.warn('[BioBuddyIcons] Render warning:', e);
      }
    },

    /**
     * Initializes global automatic icon hydration.
     */
    init() {
      if (typeof document === 'undefined') return;

      const run = () => {
        this.render();
      };

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
      } else {
        run();
      }

      // Automatically re-hydrate icons when dynamic views change
      window.addEventListener('hashchange', () => {
        setTimeout(run, 60);
      });
    }
  };

  // Auto-init on script evaluation if running in browser
  if (typeof window !== 'undefined') {
    global.BioBuddyIcons = BioBuddyIcons;
    BioBuddyIcons.init();
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = BioBuddyIcons;
  }
})(typeof window !== 'undefined' ? window : global);
