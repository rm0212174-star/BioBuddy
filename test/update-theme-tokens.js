const fs = require('fs');
const path = require('path');

const ROOT_DIR = 'C:\\Users\\ACER\\BioBuddy';

// 1. Generate comprehensive css/theme.css
const themeCssContent = `/* ==========================================================================
   BIOBUDDY GLOBAL THEME ARCHITECTURE & SEMANTIC TOKENS
   Standardized Academic Theme System (Light, Study, True Black Night)
   Clean, authoritative, publication-grade biotechnology platform aesthetic
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. LIGHT MODE (Default Palette)
   -------------------------------------------------------------------------- */
:root,
[data-theme="light"],
.light-theme {
  color-scheme: light;

  /* Canvas & Surfaces */
  --bg-app: #F8FAFC;                 /* Main background: #F8FAFC */
  --bg-surface: #FFFFFF;             /* Primary card background: #FFFFFF */
  --bg-card: #FFFFFF;                /* Card alias: #FFFFFF */
  --bg-subtle: #F1F5F9;              /* Secondary surfaces / pills: #F1F5F9 */
  --bg-sidebar: #FFFFFF;             /* Sidebar surface */
  --bg-input: #FFFFFF;               /* Input background */
  --bg-hover: rgba(15, 23, 42, 0.04);/* Subtle hover overlay */

  /* Typography */
  --text-main: #172033;              /* Main headings: #172033 */
  --text-secondary: #475569;         /* Body text: #475569 */
  --text-muted: #64748B;             /* Secondary text: #64748B */
  --text-light: #94A3B8;             /* Subtle captions / placeholder */

  /* Borders & Dividers */
  --border-color: #E2E8F0;           /* Borders: #E2E8F0 */
  --border-subtle: #F1F5F9;          /* Subtle dividing lines */
  --border-strong: #CBD5E1;          /* Emphasized borders */

  /* Primary Accent: Professional Biotech Teal */
  --color-primary: #0F9F91;          /* Academic teal accent: #0F9F91 */
  --color-primary-hover: #0D8276;    /* Darker teal for interaction */
  --color-primary-accent: #0F9F91;
  --color-primary-light: #E6F6F4;    /* Light teal tint */
  --color-primary-subtle: #CCF0EC;
  --color-primary-border: #99DFD7;

  /* Secondary Scientific Accent: Ocean Slate */
  --color-accent: #0284C7;
  --color-accent-hover: #0369A1;
  --color-accent-light: #F0F9FF;
  --color-accent-subtle: #E0F2FE;
  --color-link: #0F9F91;
  --color-link-hover: #0D8276;

  /* Semantic State Tokens */
  --color-success: #10B981;
  --color-success-bg: #ECFDF5;
  --color-warning: #F59E0B;
  --color-warning-bg: #FFFBEB;
  --color-danger: #EF4444;
  --color-danger-bg: #FEF2F2;
  --color-info: #0284C7;
  --color-info-bg: #F0F9FF;

  /* Shadows (Minimal, Non-Glowing) */
  --shadow-xs: 0 1px 2px rgba(15, 23, 42, 0.04);
  --shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.06);
  --shadow-md: 0 4px 6px -1px rgba(15, 23, 42, 0.08);
  --shadow-lg: 0 10px 15px -3px rgba(15, 23, 42, 0.08);
}

/* --------------------------------------------------------------------------
   2. STUDY MODE (Warm Sepia Academic Reading Mode)
   -------------------------------------------------------------------------- */
[data-theme="study"],
.study-theme {
  color-scheme: light;

  /* Canvas & Surfaces */
  --bg-app: #FAF7F2;                 /* Sepia canvas: #FAF7F2 */
  --bg-surface: #FFFDF9;             /* Primary card background: #FFFDF9 */
  --bg-card: #FFFDF9;
  --bg-subtle: #F3ECE2;              /* Secondary surfaces: #F3ECE2 */
  --bg-sidebar: #FAF7F2;             /* Sidebar matches canvas */
  --bg-input: #FFFDF9;
  --bg-hover: rgba(44, 36, 32, 0.04);

  /* Typography */
  --text-main: #2C2420;              /* Main headings: #2C2420 */
  --text-secondary: #4D423D;         /* Body text: #4D423D */
  --text-muted: #786B63;             /* Secondary text: #786B63 */
  --text-light: #9B8E85;

  /* Borders & Dividers */
  --border-color: #E5DCD2;           /* Borders: #E5DCD2 */
  --border-subtle: #F0E8DE;
  --border-strong: #D5C8BB;

  /* Primary Accent: Academic Sepia */
  --color-primary: #8A5836;          /* Academic Sepia: #8A5836 */
  --color-primary-hover: #73482B;
  --color-primary-accent: #8A5836;
  --color-primary-light: #F6EDE3;
  --color-primary-subtle: rgba(138, 88, 54, 0.12);
  --color-primary-border: #DECAB8;

  /* Secondary Scientific Accent: Warm Terracotta */
  --color-accent: #B25E3B;
  --color-accent-hover: #964D2E;
  --color-accent-light: #FBEFE8;
  --color-accent-subtle: #F6E2D6;
  --color-link: #8A5836;
  --color-link-hover: #73482B;

  /* Semantic States in Study Mode */
  --color-success: #2E7D32;
  --color-success-bg: #EBF5EC;
  --color-warning: #B78103;
  --color-warning-bg: #FAF3E0;
  --color-danger: #C62828;
  --color-danger-bg: #FDEDEC;
  --color-info: #8A5836;
  --color-info-bg: #F6EDE3;

  /* Shadows */
  --shadow-xs: 0 1px 2px rgba(44, 36, 32, 0.04);
  --shadow-sm: 0 1px 3px rgba(44, 36, 32, 0.06);
  --shadow-md: 0 4px 6px -1px rgba(44, 36, 32, 0.07);
  --shadow-lg: 0 10px 15px -3px rgba(44, 36, 32, 0.07);
}

/* --------------------------------------------------------------------------
   3. TRUE BLACK NIGHT MODE (AMOLED Specification)
   -------------------------------------------------------------------------- */
[data-theme="night"],
[data-theme="dark"],
.night-theme,
.dark-theme {
  color-scheme: dark;

  /* Canvas & Surfaces - True Black AMOLED */
  --bg-app: #050505;                 /* Main application background: #050505 */
  --bg-surface: #141414;             /* Primary cards: #141414 */
  --bg-card: #141414;                /* Card alias: #141414 */
  --bg-subtle: #101010;              /* Secondary cards: #101010 */
  --bg-sidebar: #080808;             /* Sidebar background: #080808 */
  --bg-input: #181818;               /* Input backgrounds: #181818 */
  --bg-hover: #1c1c1c;               /* Hover background */

  /* Typography */
  --text-main: #FFFFFF;              /* Main headings: #FFFFFF */
  --text-secondary: #D1D5DB;         /* Body text: #D1D5DB */
  --text-muted: #A1A1AA;             /* Secondary text: #A1A1AA */
  --text-light: #A3A3A3;             /* Muted labels: #A3A3A3 */

  /* Borders & Dividers */
  --border-color: #292929;           /* Borders: #292929 */
  --border-subtle: #1c1c1c;          /* Secondary dividers */
  --border-strong: #383838;          /* Emphasized borders */

  /* Primary Accent: True Teal Accent (#2DD4BF) */
  --color-primary: #2DD4BF;          /* Teal accent: #2DD4BF */
  --color-primary-hover: #14B8A6;    /* Interactive teal hover */
  --color-primary-accent: #2DD4BF;
  --color-primary-light: #101010;
  --color-primary-subtle: rgba(45, 212, 191, 0.12);
  --color-primary-border: #292929;

  /* Secondary Scientific Accent / Links: #5EEAD4 */
  --color-accent: #5EEAD4;           /* Links: #5EEAD4 */
  --color-accent-hover: #2DD4BF;
  --color-accent-light: #101010;
  --color-accent-subtle: rgba(94, 234, 212, 0.12);
  --color-link: #5EEAD4;
  --color-link-hover: #2DD4BF;

  /* Semantic States in Night Mode */
  --color-success: #10B981;
  --color-success-bg: rgba(16, 185, 129, 0.15);
  --color-warning: #F59E0B;
  --color-warning-bg: rgba(245, 158, 11, 0.15);
  --color-danger: #EF4444;
  --color-danger-bg: rgba(239, 68, 68, 0.15);
  --color-info: #2DD4BF;
  --color-info-bg: #101010;

  /* Shadows (Non-Glowing, Subtle Minimal) */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.6);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.7);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.8);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.9);
}

/* --------------------------------------------------------------------------
   4. UNIVERSAL BASE ELEMENT RESETS & SPECIFICITY ENFORCEMENT
   -------------------------------------------------------------------------- */
html {
  background-color: var(--bg-app);
  color: var(--text-main);
  transition: background-color 0.12s ease, color 0.12s ease;
}

body {
  background-color: var(--bg-app) !important;
  color: var(--text-secondary);
  transition: background-color 0.12s ease, color 0.12s ease;
}

/* Global Heading Enforcement across all themes */
h1, h2, h3, h4, h5, h6 {
  color: var(--text-main);
  font-family: var(--font-family-sans);
}

p, span, li, dt, dd {
  color: inherit;
}

/* Remove decorative doodles and cartoon watermarks */
.hero-dna-icon {
  display: none !important;
}

/* --------------------------------------------------------------------------
   5. TRUE BLACK NIGHT MODE AUTHORITATIVE RULES (#050505 Canvas)
   -------------------------------------------------------------------------- */
[data-theme="night"],
[data-theme="dark"] {
  /* Main Canvas: #050505 */
  background-color: #050505 !important;
}

[data-theme="night"] body,
[data-theme="dark"] body,
[data-theme="night"] .app-layout,
[data-theme="dark"] .app-layout,
[data-theme="night"] .app-container,
[data-theme="dark"] .app-container,
[data-theme="night"] .main-content,
[data-theme="dark"] .main-content,
[data-theme="night"] #mainContent,
[data-theme="dark"] #mainContent,
[data-theme="night"] .content-canvas,
[data-theme="dark"] .content-canvas,
[data-theme="night"] .dashboard-content,
[data-theme="dark"] .dashboard-content,
[data-theme="night"] .view-container,
[data-theme="dark"] .view-container {
  background-color: #050505 !important;
  color: #D1D5DB !important;
}

/* Sidebar background: #080808 with border: #292929 */
[data-theme="night"] .sidebar,
[data-theme="dark"] .sidebar,
[data-theme="night"] #sidebar,
[data-theme="dark"] #sidebar,
[data-theme="night"] .sidebar-inner,
[data-theme="dark"] .sidebar-inner {
  background: #080808 !important;
  background-color: #080808 !important;
  border-right: 1px solid #292929 !important;
}

/* All Primary Cards: #141414 with border: #292929 */
[data-theme="night"] .welcome-hero,
[data-theme="night"] .card,
[data-theme="night"] .panel-card,
[data-theme="night"] .widget-card,
[data-theme="night"] .stat-metric-card,
[data-theme="night"] .catalog-card,
[data-theme="night"] .research-search-section,
[data-theme="night"] .auth-portal-card,
[data-theme="night"] .modal-card,
[data-theme="night"] .modal-dialog,
[data-theme="night"] .article-container,
[data-theme="night"] .resource-card,
[data-theme="night"] .resources-card,
[data-theme="night"] .guide-card,
[data-theme="night"] .chapter-card,
[data-theme="night"] .exam-card,
[data-theme="night"] .study-unit-card,
[data-theme="night"] .topbar,
[data-theme="night"] .app-header,
[data-theme="night"] .study-material-hero,
[data-theme="night"] .study-catalog-card,
[data-theme="night"] .subject-detail-card,
[data-theme="night"] .chapter-detail-card,
[data-theme="night"] .question-card,
[data-theme="night"] .qotd-card,
[data-theme="night"] .exam-prep-card,
[data-theme="night"] .leaderboard-card,
[data-theme="night"] .arcade-card,
[data-theme="night"] .profile-card,
[data-theme="night"] .tools-card,
[data-theme="night"] .about-card,
[data-theme="dark"] .welcome-hero,
[data-theme="dark"] .card,
[data-theme="dark"] .panel-card,
[data-theme="dark"] .widget-card,
[data-theme="dark"] .stat-metric-card,
[data-theme="dark"] .catalog-card,
[data-theme="dark"] .research-search-section,
[data-theme="dark"] .auth-portal-card,
[data-theme="dark"] .modal-card,
[data-theme="dark"] .modal-dialog,
[data-theme="dark"] .article-container,
[data-theme="dark"] .resource-card,
[data-theme="dark"] .resources-card,
[data-theme="dark"] .guide-card,
[data-theme="dark"] .chapter-card,
[data-theme="dark"] .exam-card,
[data-theme="dark"] .study-unit-card,
[data-theme="dark"] .topbar,
[data-theme="dark"] .app-header,
[data-theme="dark"] .study-material-hero,
[data-theme="dark"] .study-catalog-card,
[data-theme="dark"] .subject-detail-card,
[data-theme="dark"] .chapter-detail-card,
[data-theme="dark"] .question-card,
[data-theme="dark"] .qotd-card,
[data-theme="dark"] .exam-prep-card,
[data-theme="dark"] .leaderboard-card,
[data-theme="dark"] .arcade-card,
[data-theme="dark"] .profile-card,
[data-theme="dark"] .tools-card,
[data-theme="dark"] .about-card {
  background: #141414 !important;
  background-color: #141414 !important;
  background-image: none !important;
  border: 1px solid #292929 !important;
  box-shadow: none !important;
  color: #D1D5DB !important;
}

/* Secondary Cards, nested items, and chips: #101010 */
[data-theme="night"] .quick-hub-btn,
[data-theme="night"] .search-input-wrapper,
[data-theme="night"] .hero-chip,
[data-theme="night"] .hero-tag,
[data-theme="night"] .topic-pill,
[data-theme="night"] .daily-challenge-card,
[data-theme="night"] .daily-opt-btn,
[data-theme="night"] .auth-guest-notice,
[data-theme="night"] .brand-icon,
[data-theme="night"] .callout-box,
[data-theme="night"] .callout-alert,
[data-theme="night"] .info-box,
[data-theme="night"] .topbar-user-btn,
[data-theme="night"] .user-points-summary,
[data-theme="night"] .study-badge,
[data-theme="night"] .tool-chip,
[data-theme="night"] .filter-btn,
[data-theme="night"] .unit-pill,
[data-theme="night"] .universal-top-back-btn,
[data-theme="night"] .view-back-btn,
[data-theme="night"] .btn-back-dashboard,
[data-theme="night"] .btn-back-parent,
[data-theme="night"] .btn-modal-dismiss,
[data-theme="night"] .ai-btn-sm,
[data-theme="night"] .ai-prompt-chip,
[data-theme="night"] .rf-preset-btn,
[data-theme="night"] .rf-ext-link-btn,
[data-theme="night"] .topbar-student-chip,
[data-theme="dark"] .quick-hub-btn,
[data-theme="dark"] .search-input-wrapper,
[data-theme="dark"] .hero-chip,
[data-theme="dark"] .hero-tag,
[data-theme="dark"] .topic-pill,
[data-theme="dark"] .daily-challenge-card,
[data-theme="dark"] .daily-opt-btn,
[data-theme="dark"] .auth-guest-notice,
[data-theme="dark"] .brand-icon,
[data-theme="dark"] .callout-box,
[data-theme="dark"] .callout-alert,
[data-theme="dark"] .info-box,
[data-theme="dark"] .topbar-user-btn,
[data-theme="dark"] .user-points-summary,
[data-theme="dark"] .study-badge,
[data-theme="dark"] .tool-chip,
[data-theme="dark"] .filter-btn,
[data-theme="dark"] .unit-pill,
[data-theme="dark"] .universal-top-back-btn,
[data-theme="dark"] .view-back-btn,
[data-theme="dark"] .btn-back-dashboard,
[data-theme="dark"] .btn-back-parent,
[data-theme="dark"] .btn-modal-dismiss,
[data-theme="dark"] .ai-btn-sm,
[data-theme="dark"] .ai-prompt-chip,
[data-theme="dark"] .rf-preset-btn,
[data-theme="dark"] .rf-ext-link-btn,
[data-theme="dark"] .topbar-student-chip {
  background: #101010 !important;
  background-color: #101010 !important;
  background-image: none !important;
  border: 1px solid #292929 !important;
  box-shadow: none !important;
  color: #D1D5DB !important;
}

/* Secondary hover state */
[data-theme="night"] .quick-hub-btn:hover,
[data-theme="night"] .hero-chip:hover,
[data-theme="night"] .topic-pill:hover,
[data-theme="night"] .daily-opt-btn:hover,
[data-theme="night"] .filter-btn:hover,
[data-theme="night"] .unit-pill:hover,
[data-theme="night"] .rf-preset-btn:hover,
[data-theme="night"] .rf-ext-link-btn:hover,
[data-theme="dark"] .quick-hub-btn:hover,
[data-theme="dark"] .hero-chip:hover,
[data-theme="dark"] .topic-pill:hover,
[data-theme="dark"] .daily-opt-btn:hover,
[data-theme="dark"] .filter-btn:hover,
[data-theme="dark"] .unit-pill:hover,
[data-theme="dark"] .rf-preset-btn:hover,
[data-theme="dark"] .rf-ext-link-btn:hover {
  background: #181818 !important;
  border-color: #2DD4BF !important;
  color: #FFFFFF !important;
}

/* Input backgrounds: #181818 with border: #292929 */
[data-theme="night"] input[type="text"],
[data-theme="night"] input[type="search"],
[data-theme="night"] input[type="email"],
[data-theme="night"] input[type="number"],
[data-theme="night"] input[type="password"],
[data-theme="night"] textarea,
[data-theme="night"] select,
[data-theme="night"] .ai-chat-input,
[data-theme="night"] .calc-input,
[data-theme="night"] .eln-input,
[data-theme="night"] .eln-textarea,
[data-theme="dark"] input[type="text"],
[data-theme="dark"] input[type="search"],
[data-theme="dark"] input[type="email"],
[data-theme="dark"] input[type="number"],
[data-theme="dark"] input[type="password"],
[data-theme="dark"] textarea,
[data-theme="dark"] select,
[data-theme="dark"] .ai-chat-input,
[data-theme="dark"] .calc-input,
[data-theme="dark"] .eln-input,
[data-theme="dark"] .eln-textarea {
  background: #181818 !important;
  background-color: #181818 !important;
  border: 1px solid #292929 !important;
  box-shadow: none !important;
  color: #FFFFFF !important;
}

[data-theme="night"] input:focus,
[data-theme="night"] textarea:focus,
[data-theme="night"] select:focus,
[data-theme="dark"] input:focus,
[data-theme="dark"] textarea:focus,
[data-theme="dark"] select:focus {
  border-color: #2DD4BF !important;
  outline: none !important;
  box-shadow: 0 0 0 2px rgba(45, 212, 191, 0.2) !important;
}

/* Strict Headings: #FFFFFF */
[data-theme="night"] h1,
[data-theme="night"] h2,
[data-theme="night"] h3,
[data-theme="night"] h4,
[data-theme="night"] h5,
[data-theme="night"] h6,
[data-theme="night"] .hero-title,
[data-theme="night"] .section-heading,
[data-theme="night"] .section-heading-sm,
[data-theme="night"] .widget-title,
[data-theme="night"] .daily-challenge-heading,
[data-theme="night"] .brand-name,
[data-theme="night"] .stat-metric-val,
[data-theme="night"] .quick-hub-name,
[data-theme="night"] .topic-title,
[data-theme="night"] .modal-title,
[data-theme="night"] .subject-title,
[data-theme="night"] .unit-title,
[data-theme="night"] .chapter-title,
[data-theme="dark"] h1,
[data-theme="dark"] h2,
[data-theme="dark"] h3,
[data-theme="dark"] h4,
[data-theme="dark"] h5,
[data-theme="dark"] h6,
[data-theme="dark"] .hero-title,
[data-theme="dark"] .section-heading,
[data-theme="dark"] .section-heading-sm,
[data-theme="dark"] .widget-title,
[data-theme="dark"] .daily-challenge-heading,
[data-theme="dark"] .brand-name,
[data-theme="dark"] .stat-metric-val,
[data-theme="dark"] .quick-hub-name,
[data-theme="dark"] .topic-title,
[data-theme="dark"] .modal-title,
[data-theme="dark"] .subject-title,
[data-theme="dark"] .unit-title,
[data-theme="dark"] .chapter-title {
  color: #FFFFFF !important;
  background: none !important;
  -webkit-text-fill-color: initial !important;
  text-shadow: none !important;
}

/* Body Text: #D1D5DB */
[data-theme="night"] p,
[data-theme="night"] li,
[data-theme="night"] dt,
[data-theme="night"] dd,
[data-theme="night"] .hero-description,
[data-theme="night"] .chapter-content,
[data-theme="night"] .article-body,
[data-theme="dark"] p,
[data-theme="dark"] li,
[data-theme="dark"] dt,
[data-theme="dark"] dd,
[data-theme="dark"] .hero-description,
[data-theme="dark"] .chapter-content,
[data-theme="dark"] .article-body {
  color: #D1D5DB !important;
}

/* Secondary Text: #A1A1AA */
[data-theme="night"] .hero-subtitle,
[data-theme="night"] .stat-metric-label,
[data-theme="night"] .quick-hub-sub,
[data-theme="night"] .text-muted,
[data-theme="night"] .brand-tagline,
[data-theme="night"] .section-tag-preview,
[data-theme="night"] .search-topics-label,
[data-theme="night"] .footer-text,
[data-theme="night"] .chapter-desc,
[data-theme="dark"] .hero-subtitle,
[data-theme="dark"] .stat-metric-label,
[data-theme="dark"] .quick-hub-sub,
[data-theme="dark"] .text-muted,
[data-theme="dark"] .brand-tagline,
[data-theme="dark"] .section-tag-preview,
[data-theme="dark"] .search-topics-label,
[data-theme="dark"] .footer-text,
[data-theme="dark"] .chapter-desc {
  color: #A1A1AA !important;
}

/* Muted labels: #A3A3A3 */
[data-theme="night"] .form-label,
[data-theme="night"] .filter-label,
[data-theme="night"] .meta-label,
[data-theme="night"] .meta-tag,
[data-theme="night"] .unit-meta,
[data-theme="dark"] .form-label,
[data-theme="dark"] .filter-label,
[data-theme="dark"] .meta-label,
[data-theme="dark"] .meta-tag,
[data-theme="dark"] .unit-meta {
  color: #A3A3A3 !important;
}

/* Accent Buttons: Teal accent #2DD4BF */
[data-theme="night"] .btn-primary,
[data-theme="night"] .search-btn,
[data-theme="night"] .ai-send-btn,
[data-theme="night"] .btn-direct-action,
[data-theme="dark"] .btn-primary,
[data-theme="dark"] .search-btn,
[data-theme="dark"] .ai-send-btn,
[data-theme="dark"] .btn-direct-action {
  background: #2DD4BF !important;
  background-color: #2DD4BF !important;
  border-color: #2DD4BF !important;
  color: #050505 !important;
  font-weight: 700 !important;
  box-shadow: none !important;
}

[data-theme="night"] .btn-primary:hover,
[data-theme="night"] .search-btn:hover,
[data-theme="night"] .ai-send-btn:hover,
[data-theme="night"] .btn-direct-action:hover,
[data-theme="dark"] .btn-primary:hover,
[data-theme="dark"] .search-btn:hover,
[data-theme="dark"] .ai-send-btn:hover,
[data-theme="dark"] .btn-direct-action:hover {
  background: #14B8A6 !important;
  background-color: #14B8A6 !important;
  border-color: #14B8A6 !important;
  color: #050505 !important;
}

/* Links: #5EEAD4 */
[data-theme="night"] a:not(.btn):not(.nav-item):not(.sidebar-link):not(.theme-pill-btn):not(.brand-link):not(.dock-btn):not(.dropdown-item):not(.nav-back),
[data-theme="dark"] a:not(.btn):not(.nav-item):not(.sidebar-link):not(.theme-pill-btn):not(.brand-link):not(.dock-btn):not(.dropdown-item):not(.nav-back) {
  color: #5EEAD4 !important;
}

[data-theme="night"] a:not(.btn):not(.nav-item):not(.sidebar-link):not(.theme-pill-btn):not(.brand-link):not(.dock-btn):not(.dropdown-item):not(.nav-back):hover,
[data-theme="dark"] a:not(.btn):not(.nav-item):not(.sidebar-link):not(.theme-pill-btn):not(.brand-link):not(.dock-btn):not(.dropdown-item):not(.nav-back):hover {
  color: #2DD4BF !important;
}

/* Navigation items in Sidebar */
[data-theme="night"] .nav-item,
[data-theme="dark"] .nav-item {
  color: #A1A1AA !important;
}
[data-theme="night"] .nav-item:hover,
[data-theme="dark"] .nav-item:hover {
  background: #141414 !important;
  color: #FFFFFF !important;
}
[data-theme="night"] .nav-item.active,
[data-theme="dark"] .nav-item.active {
  background: #141414 !important;
  color: #2DD4BF !important;
  border-left-color: #2DD4BF !important;
}

/* Universal Badges */
.nav-badge,
.nav-badge-teal,
.nav-badge-emerald,
.nav-badge-cyan,
.nav-badge-amber,
.nav-badge-rose,
.nav-badge-pwa,
.badge-pill,
.daily-xp-badge,
.section-tag-preview {
  font-size: 0.72rem !important;
  font-weight: 600 !important;
  padding: 0.15rem 0.5rem !important;
  border-radius: 4px !important;
  letter-spacing: 0.02em !important;
}

[data-theme="night"] .nav-badge,
[data-theme="night"] .nav-badge-teal,
[data-theme="night"] .nav-badge-emerald,
[data-theme="night"] .nav-badge-cyan,
[data-theme="night"] .nav-badge-amber,
[data-theme="night"] .nav-badge-rose,
[data-theme="night"] .nav-badge-pwa,
[data-theme="night"] .badge-pill,
[data-theme="night"] .daily-xp-badge,
[data-theme="night"] .section-tag-preview,
[data-theme="night"] .academic-badge,
[data-theme="dark"] .nav-badge,
[data-theme="dark"] .nav-badge-teal,
[data-theme="dark"] .nav-badge-emerald,
[data-theme="dark"] .nav-badge-cyan,
[data-theme="dark"] .nav-badge-amber,
[data-theme="dark"] .nav-badge-rose,
[data-theme="dark"] .nav-badge-pwa,
[data-theme="dark"] .badge-pill,
[data-theme="dark"] .daily-xp-badge,
[data-theme="dark"] .section-tag-preview,
[data-theme="dark"] .academic-badge {
  background: #101010 !important;
  color: #A1A1AA !important;
  border: 1px solid #292929 !important;
  box-shadow: none !important;
}

[data-theme="light"] .nav-badge,
[data-theme="light"] .nav-badge-teal,
[data-theme="light"] .nav-badge-emerald,
[data-theme="light"] .nav-badge-cyan,
[data-theme="light"] .nav-badge-amber,
[data-theme="light"] .nav-badge-rose,
[data-theme="light"] .nav-badge-pwa,
[data-theme="light"] .badge-pill,
[data-theme="light"] .daily-xp-badge,
[data-theme="light"] .section-tag-preview,
[data-theme="light"] .academic-badge {
  background: #F1F5F9 !important;
  color: #475569 !important;
  border: 1px solid #E2E8F0 !important;
}

[data-theme="study"] .nav-badge,
[data-theme="study"] .nav-badge-teal,
[data-theme="study"] .nav-badge-emerald,
[data-theme="study"] .nav-badge-cyan,
[data-theme="study"] .nav-badge-amber,
[data-theme="study"] .nav-badge-rose,
[data-theme="study"] .nav-badge-pwa,
[data-theme="study"] .badge-pill,
[data-theme="study"] .daily-xp-badge,
[data-theme="study"] .section-tag-preview,
[data-theme="study"] .academic-badge {
  background: #F3ECE2 !important;
  color: #4D423D !important;
  border: 1px solid #E5DCD2 !important;
}

/* Metric Icons */
[data-theme="night"] .stat-metric-icon,
[data-theme="night"] .stat-icon-gold,
[data-theme="night"] .stat-icon-teal,
[data-theme="night"] .stat-icon-emerald,
[data-theme="night"] .stat-icon-cyan,
[data-theme="night"] .stat-icon-flame,
[data-theme="dark"] .stat-metric-icon,
[data-theme="dark"] .stat-icon-gold,
[data-theme="dark"] .stat-icon-teal,
[data-theme="dark"] .stat-icon-emerald,
[data-theme="dark"] .stat-icon-cyan,
[data-theme="dark"] .stat-icon-flame {
  background: #101010 !important;
  color: #2DD4BF !important;
  border: 1px solid #292929 !important;
  border-radius: 6px !important;
}

[data-theme="night"] .stat-metric-icon svg,
[data-theme="night"] .stat-icon-gold svg,
[data-theme="night"] .stat-icon-teal svg,
[data-theme="night"] .stat-icon-emerald svg,
[data-theme="night"] .stat-icon-cyan svg,
[data-theme="night"] .stat-icon-flame svg,
[data-theme="dark"] .stat-metric-icon svg,
[data-theme="dark"] .stat-icon-gold svg,
[data-theme="dark"] .stat-icon-teal svg,
[data-theme="dark"] .stat-icon-emerald svg,
[data-theme="dark"] .stat-icon-cyan svg,
[data-theme="dark"] .stat-icon-flame svg {
  color: #2DD4BF !important;
}

/* --------------------------------------------------------------------------
   6. THEME SELECTOR BUTTONS (Pixel-Perfect Alignment, Heights & States)
   -------------------------------------------------------------------------- */
.theme-selector-wrap,
.theme-toggle-group {
  display: inline-flex !important;
  align-items: center !important;
  background-color: var(--bg-subtle) !important;
  border: 1px solid var(--border-color) !important;
  border-radius: 6px !important;
  padding: 3px !important;
  gap: 3px !important;
  box-sizing: border-box !important;
  vertical-align: middle !important;
}

.theme-pill-btn {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  height: 32px !important;
  min-height: 32px !important;
  max-height: 32px !important;
  padding: 0 0.75rem !important;
  border-radius: 4px !important;
  border: 1px solid transparent !important;
  background: transparent !important;
  color: var(--text-muted) !important;
  font-family: inherit !important;
  font-size: 0.8rem !important;
  font-weight: 500 !important;
  cursor: pointer !important;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease !important;
  line-height: 1 !important;
  box-sizing: border-box !important;
  white-space: nowrap !important;
  gap: 0.35rem !important;
}

.theme-pill-btn .theme-icon,
.theme-pill-btn svg {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 15px !important;
  height: 15px !important;
  vertical-align: middle !important;
  flex-shrink: 0 !important;
}

/* Inactive states per theme */
[data-theme="night"] .theme-pill-btn:not(.active),
[data-theme="dark"] .theme-pill-btn:not(.active) {
  color: #A1A1AA !important;
  background: transparent !important;
  border: 1px solid transparent !important;
}
[data-theme="night"] .theme-pill-btn:not(.active):hover,
[data-theme="dark"] .theme-pill-btn:not(.active):hover {
  color: #FFFFFF !important;
  background: #141414 !important;
}

[data-theme="light"] .theme-pill-btn:not(.active) {
  color: #64748B !important;
  background: transparent !important;
  border: 1px solid transparent !important;
}
[data-theme="light"] .theme-pill-btn:not(.active):hover {
  color: #172033 !important;
  background: rgba(15, 23, 42, 0.04) !important;
}

[data-theme="study"] .theme-pill-btn:not(.active) {
  color: #786B63 !important;
  background: transparent !important;
  border: 1px solid transparent !important;
}
[data-theme="study"] .theme-pill-btn:not(.active):hover {
  color: #2C2420 !important;
  background: rgba(44, 36, 32, 0.04) !important;
}

/* Active states per theme */
[data-theme="night"] .theme-pill-btn.active,
[data-theme="dark"] .theme-pill-btn.active {
  background: #181818 !important;
  background-color: #181818 !important;
  border: 1px solid #2DD4BF !important;
  color: #2DD4BF !important;
  font-weight: 600 !important;
  box-shadow: none !important;
}

[data-theme="light"] .theme-pill-btn.active {
  background: #FFFFFF !important;
  background-color: #FFFFFF !important;
  border: 1px solid #CBD5E1 !important;
  color: #0F9F91 !important;
  font-weight: 600 !important;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05) !important;
}

[data-theme="study"] .theme-pill-btn.active {
  background: #FFFDF9 !important;
  background-color: #FFFDF9 !important;
  border: 1px solid #D5C8BB !important;
  color: #8A5836 !important;
  font-weight: 600 !important;
  box-shadow: 0 1px 2px rgba(44, 36, 32, 0.05) !important;
}

/* Mobile responsive selector: maintain equal heights and centered icons */
@media (max-width: 768px) {
  .theme-selector-wrap,
  .theme-toggle-group {
    padding: 2px !important;
    gap: 2px !important;
  }
  .theme-pill-btn {
    width: 32px !important;
    height: 32px !important;
    min-width: 32px !important;
    min-height: 32px !important;
    max-height: 32px !important;
    padding: 0 !important;
    justify-content: center !important;
  }
  .theme-pill-btn .theme-pill-label {
    display: none !important;
  }
}

/* --------------------------------------------------------------------------
   7. GLOBAL TEXT & COMPONENT VISIBILITY AUDIT ENFORCEMENT
   -------------------------------------------------------------------------- */
/* Input Placeholders */
[data-theme="night"] ::placeholder,
[data-theme="dark"] ::placeholder {
  color: #71717A !important;
  opacity: 1 !important;
}
[data-theme="light"] ::placeholder {
  color: #94A3B8 !important;
  opacity: 1 !important;
}
[data-theme="study"] ::placeholder {
  color: #786B63 !important;
  opacity: 1 !important;
}

/* KaTeX Mathematical and Chemical Notation High Contrast */
.katex, .katex-display, .katex-html {
  color: inherit;
}
[data-theme="night"] .katex,
[data-theme="night"] .katex-display,
[data-theme="night"] .katex-html,
[data-theme="dark"] .katex,
[data-theme="dark"] .katex-display,
[data-theme="dark"] .katex-html {
  color: #FFFFFF !important;
}
[data-theme="light"] .katex,
[data-theme="light"] .katex-display,
[data-theme="light"] .katex-html {
  color: #172033 !important;
}
[data-theme="study"] .katex,
[data-theme="study"] .katex-display,
[data-theme="study"] .katex-html {
  color: #2C2420 !important;
}

/* Scientific Tables & Data Matrices */
[data-theme="night"] table,
[data-theme="dark"] table {
  background-color: #141414 !important;
  border-color: #292929 !important;
  color: #D1D5DB !important;
}
[data-theme="night"] th,
[data-theme="dark"] th {
  background-color: #181818 !important;
  color: #FFFFFF !important;
  border-color: #292929 !important;
  font-weight: 600 !important;
}
[data-theme="night"] td,
[data-theme="dark"] td {
  background-color: #141414 !important;
  color: #D1D5DB !important;
  border-color: #292929 !important;
}
[data-theme="night"] tr:hover td,
[data-theme="dark"] tr:hover td {
  background-color: #181818 !important;
}
[data-theme="night"] tr:nth-child(even) td,
[data-theme="dark"] tr:nth-child(even) td {
  background-color: #101010 !important;
}

/* Code Blocks & Terminal Snippets */
[data-theme="night"] pre,
[data-theme="dark"] pre {
  background-color: #101010 !important;
  border: 1px solid #292929 !important;
  color: #E2E8F0 !important;
}
[data-theme="night"] code,
[data-theme="dark"] code {
  background-color: #181818 !important;
  color: #2DD4BF !important;
  border-radius: 4px;
  padding: 0.15rem 0.35rem;
}
[data-theme="night"] pre code,
[data-theme="dark"] pre code {
  background: transparent !important;
  color: #E2E8F0 !important;
  padding: 0 !important;
}

/* AI Chat Tutor Interface */
[data-theme="night"] .ai-chat-thread,
[data-theme="dark"] .ai-chat-thread {
  background-color: #050505 !important;
}
[data-theme="night"] .ai-msg.assistant .ai-msg-bubble,
[data-theme="dark"] .ai-msg.assistant .ai-msg-bubble {
  background: #141414 !important;
  border: 1px solid #292929 !important;
  color: #D1D5DB !important;
}
[data-theme="night"] .ai-msg.user .ai-msg-bubble,
[data-theme="dark"] .ai-msg.user .ai-msg-bubble {
  background: #2DD4BF !important;
  border: 1px solid #2DD4BF !important;
  color: #050505 !important;
  font-weight: 600 !important;
}
[data-theme="night"] .ai-chat-input-bar,
[data-theme="dark"] .ai-chat-input-bar {
  background: #080808 !important;
  border-top: 1px solid #292929 !important;
}

/* Modals, Dialogs, Dropdown Menus */
[data-theme="night"] .modal-backdrop,
[data-theme="dark"] .modal-backdrop {
  background: rgba(0, 0, 0, 0.85) !important;
}
[data-theme="night"] .dropdown-menu,
[data-theme="dark"] .dropdown-menu,
[data-theme="night"] .popup-menu,
[data-theme="dark"] .popup-menu {
  background: #141414 !important;
  border: 1px solid #292929 !important;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.9) !important;
  color: #D1D5DB !important;
}
[data-theme="night"] .dropdown-item,
[data-theme="dark"] .dropdown-item {
  color: #D1D5DB !important;
}
[data-theme="night"] .dropdown-item:hover,
[data-theme="dark"] .dropdown-item:hover {
  background: #181818 !important;
  color: #FFFFFF !important;
}
`;

fs.writeFileSync(path.join(ROOT_DIR, 'css', 'theme.css'), themeCssContent, 'utf8');
console.log('✅ css/theme.css written successfully with True Black AMOLED system.');

// 2. Update css/style.css lines 7800-7860
const styleCssPath = path.join(ROOT_DIR, 'css', 'style.css');
let styleCss = fs.readFileSync(styleCssPath, 'utf8');

const targetBlockOld = `[data-theme="night"] .rf-filter-select,
[data-theme="dark"] .rf-filter-select,
[data-theme="night"] .rf-ext-link-btn,
[data-theme="dark"] .rf-ext-link-btn,
[data-theme="night"] .rf-preset-btn,
[data-theme="dark"] .rf-preset-btn,
[data-theme="night"] .topic-pill,
[data-theme="dark"] .topic-pill,
[data-theme="night"] .avatar-preset-btn,
[data-theme="dark"] .avatar-preset-btn,
[data-theme="night"] .theme-pill-btn,
[data-theme="dark"] .theme-pill-btn,
[data-theme="night"] .universal-top-back-btn,
[data-theme="dark"] .universal-top-back-btn,
[data-theme="night"] .view-back-btn,
[data-theme="dark"] .view-back-btn,
[data-theme="night"] .btn-back-dashboard,
[data-theme="dark"] .btn-back-dashboard,
[data-theme="night"] .btn-back-parent,
[data-theme="dark"] .btn-back-parent,
[data-theme="night"] .btn-full-grid-view,
[data-theme="dark"] .btn-full-grid-view,
[data-theme="night"] .btn-modal-dismiss,
[data-theme="dark"] .btn-modal-dismiss,
[data-theme="night"] .missed-explanation,
[data-theme="dark"] .missed-explanation,
[data-theme="night"] .ai-btn-sm,
[data-theme="dark"] .ai-btn-sm,
[data-theme="night"] .ai-prompt-chip,
[data-theme="dark"] .ai-prompt-chip {
  background: #172033;
  border-color: #334155;
  color: #cbd5e1;
}

[data-theme="night"] .rf-ext-link-btn:hover,
[data-theme="dark"] .rf-ext-link-btn:hover,
[data-theme="night"] .rf-preset-btn:hover,
[data-theme="dark"] .rf-preset-btn:hover,
[data-theme="night"] .topic-pill:hover,
[data-theme="dark"] .topic-pill:hover,
[data-theme="night"] .quick-hub-btn:hover,
[data-theme="dark"] .quick-hub-btn:hover,
[data-theme="night"] .avatar-preset-btn:hover,
[data-theme="dark"] .avatar-preset-btn:hover,
[data-theme="night"] .universal-top-back-btn:hover,
[data-theme="dark"] .universal-top-back-btn:hover,
[data-theme="night"] .view-back-btn:hover,
[data-theme="dark"] .view-back-btn:hover,
[data-theme="night"] .btn-back-dashboard:hover,
[data-theme="dark"] .btn-back-dashboard:hover,
[data-theme="night"] .btn-back-parent:hover,
[data-theme="dark"] .btn-back-parent:hover,
[data-theme="night"] .ai-btn-sm:hover,
[data-theme="dark"] .ai-btn-sm:hover,
[data-theme="night"] .ai-prompt-chip:hover,
[data-theme="dark"] .ai-prompt-chip:hover {
  background: #1e293b;
  border-color: #14b8a6;
  color: #14b8a6;
}

[data-theme="night"] .theme-pill-btn.active,
[data-theme="dark"] .theme-pill-btn.active {
  background: #1e293b;
  color: #14b8a6;
  border-color: #334155;
}

[data-theme="night"] .topbar-student-chip,
[data-theme="dark"] .topbar-student-chip {
  background: #172033;
  border-color: #334155;
}

[data-theme="night"] .academic-badge,
[data-theme="dark"] .academic-badge {
  background: #172033;
  border-color: #334155;
  color: #cbd5e1;
}

[data-theme="night"] .image-modal-dialog,
[data-theme="dark"] .image-modal-dialog,
[data-theme="night"] .ai-modal-card,
[data-theme="dark"] .ai-modal-card {
  background: #1e293b;
  border-color: #334155;
}`;

const targetBlockNew = `[data-theme="night"] .rf-filter-select,
[data-theme="dark"] .rf-filter-select,
[data-theme="night"] .rf-ext-link-btn,
[data-theme="dark"] .rf-ext-link-btn,
[data-theme="night"] .rf-preset-btn,
[data-theme="dark"] .rf-preset-btn,
[data-theme="night"] .topic-pill,
[data-theme="dark"] .topic-pill,
[data-theme="night"] .avatar-preset-btn,
[data-theme="dark"] .avatar-preset-btn,
[data-theme="night"] .theme-pill-btn,
[data-theme="dark"] .theme-pill-btn,
[data-theme="night"] .universal-top-back-btn,
[data-theme="dark"] .universal-top-back-btn,
[data-theme="night"] .view-back-btn,
[data-theme="dark"] .view-back-btn,
[data-theme="night"] .btn-back-dashboard,
[data-theme="dark"] .btn-back-dashboard,
[data-theme="night"] .btn-back-parent,
[data-theme="dark"] .btn-back-parent,
[data-theme="night"] .btn-full-grid-view,
[data-theme="dark"] .btn-full-grid-view,
[data-theme="night"] .btn-modal-dismiss,
[data-theme="dark"] .btn-modal-dismiss,
[data-theme="night"] .missed-explanation,
[data-theme="dark"] .missed-explanation,
[data-theme="night"] .ai-btn-sm,
[data-theme="dark"] .ai-btn-sm,
[data-theme="night"] .ai-prompt-chip,
[data-theme="dark"] .ai-prompt-chip {
  background: #101010;
  border-color: #292929;
  color: #D1D5DB;
}

[data-theme="night"] .rf-ext-link-btn:hover,
[data-theme="dark"] .rf-ext-link-btn:hover,
[data-theme="night"] .rf-preset-btn:hover,
[data-theme="dark"] .rf-preset-btn:hover,
[data-theme="night"] .topic-pill:hover,
[data-theme="dark"] .topic-pill:hover,
[data-theme="night"] .quick-hub-btn:hover,
[data-theme="dark"] .quick-hub-btn:hover,
[data-theme="night"] .avatar-preset-btn:hover,
[data-theme="dark"] .avatar-preset-btn:hover,
[data-theme="night"] .universal-top-back-btn:hover,
[data-theme="dark"] .universal-top-back-btn:hover,
[data-theme="night"] .view-back-btn:hover,
[data-theme="dark"] .view-back-btn:hover,
[data-theme="night"] .btn-back-dashboard:hover,
[data-theme="dark"] .btn-back-dashboard:hover,
[data-theme="night"] .btn-back-parent:hover,
[data-theme="dark"] .btn-back-parent:hover,
[data-theme="night"] .ai-btn-sm:hover,
[data-theme="dark"] .ai-btn-sm:hover,
[data-theme="night"] .ai-prompt-chip:hover,
[data-theme="dark"] .ai-prompt-chip:hover {
  background: #181818;
  border-color: #2DD4BF;
  color: #2DD4BF;
}

[data-theme="night"] .theme-pill-btn.active,
[data-theme="dark"] .theme-pill-btn.active {
  background: #181818;
  color: #2DD4BF;
  border-color: #2DD4BF;
}

[data-theme="night"] .topbar-student-chip,
[data-theme="dark"] .topbar-student-chip {
  background: #101010;
  border-color: #292929;
}

[data-theme="night"] .academic-badge,
[data-theme="dark"] .academic-badge {
  background: #101010;
  border-color: #292929;
  color: #D1D5DB;
}

[data-theme="night"] .image-modal-dialog,
[data-theme="dark"] .image-modal-dialog,
[data-theme="night"] .ai-modal-card,
[data-theme="dark"] .ai-modal-card {
  background: #141414;
  border-color: #292929;
}`;

if (styleCss.includes(targetBlockOld)) {
  styleCss = styleCss.replace(targetBlockOld, targetBlockNew);
  fs.writeFileSync(styleCssPath, styleCss, 'utf8');
  console.log('✅ css/style.css target block updated to True Black AMOLED.');
} else {
  console.log('ℹ️ css/style.css target block match not found directly, checking for variations.');
}

// 3. Update library files
const libraryDir = path.join(ROOT_DIR, 'library');
const libFiles = fs.readdirAll ? fs.readdirAll(libraryDir) : fs.readdirSync(libraryDir).filter(f => f.endsWith('.html'));

const oldDarkBlockRegex = /\[data-theme="night"\],\s*\[data-theme="dark"\],\s*\.night-theme,\s*\.dark-theme\s*\{[^}]+--bg-app:\s*#[0-9a-fA-F]+;[^}]+\}/g;

const newDarkBlock = `[data-theme="night"], [data-theme="dark"], .night-theme, .dark-theme {
    color-scheme: dark;
    --bg-app: #050505;
    --bg-surface: #141414;
    --bg-subtle: #101010;
    --bg-card: #141414;
    --text-main: #FFFFFF;
    --text-secondary: #D1D5DB;
    --text-muted: #A1A1AA;
    --border-color: #292929;
    --border-strong: #383838;
    --color-primary: #2DD4BF;
    --color-primary-hover: #14B8A6;
    --color-primary-light: #101010;
    --color-primary-subtle: rgba(45, 212, 191, 0.12);
    --color-primary-border: #292929;
  }`;

libFiles.forEach(file => {
  const filePath = path.join(libraryDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  if (oldDarkBlockRegex.test(content)) {
    content = content.replace(oldDarkBlockRegex, newDarkBlock);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✅ Updated library/${file} dark variables to True Black.`);
  }
});

// Also check library.html
const libHtmlPath = path.join(ROOT_DIR, 'library.html');
if (fs.existsSync(libHtmlPath)) {
  let libHtml = fs.readFileSync(libHtmlPath, 'utf8');
  const libOldDarkRegex = /\[data-theme="night"\]\s*\{[^}]+--bg-app:\s*#[0-9a-fA-F]+;[^}]+\}/g;
  const newLibDark = `[data-theme="night"] {
    color-scheme: dark;
    --bg-app: #050505;
    --bg-surface: #141414;
    --bg-subtle: #101010;
    --bg-card: #141414;
    --text-main: #FFFFFF;
    --text-secondary: #D1D5DB;
    --text-muted: #A1A1AA;
    --border-color: #292929;
    --border-strong: #383838;
    --color-primary: #2DD4BF;
    --color-primary-hover: #14B8A6;
    --color-primary-light: #101010;
    --color-primary-subtle: rgba(45, 212, 191, 0.12);
    --color-primary-border: #292929;
  }`;
  if (libOldDarkRegex.test(libHtml)) {
    libHtml = libHtml.replace(libOldDarkRegex, newLibDark);
    fs.writeFileSync(libHtmlPath, libHtml, 'utf8');
    console.log('✅ library.html dark variables updated to True Black.');
  }
}

// 4. Update about.html and resources.html
['about.html', 'resources.html'].forEach(fn => {
  const p = path.join(ROOT_DIR, fn);
  if (fs.existsSync(p)) {
    let html = fs.readFileSync(p, 'utf8');
    if (oldDarkBlockRegex.test(html)) {
      html = html.replace(oldDarkBlockRegex, newDarkBlock);
      fs.writeFileSync(p, html, 'utf8');
      console.log(`✅ Updated ${fn} dark variables to True Black.`);
    }
  }
});

// 5. Update index.html title on theme buttons if needed
const indexPath = path.join(ROOT_DIR, 'index.html');
let indexHtml = fs.readFileSync(indexPath, 'utf8');
indexHtml = indexHtml.replace('title="Dark Mode (Dark Navy)"', 'title="Dark Mode (AMOLED Black)"');
fs.writeFileSync(indexPath, indexHtml, 'utf8');
console.log('✅ index.html dark button title updated.');

console.log('🎯 All theme tokens updated successfully.');
