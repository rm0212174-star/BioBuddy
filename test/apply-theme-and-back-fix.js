const fs = require('fs');
const path = require('path');

const ROOT_DIR = 'C:\\Users\\ACER\\BioBuddy';

console.log('🚀 Starting Theme Token & Back Button Fix...');

// 1. REWRITE css/theme.css WITH AUTHORITATIVE TRUE BLACK & TEXT SPECIFICATION
const themeCssPath = path.join(ROOT_DIR, 'css', 'theme.css');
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
  --bg-header: #FFFFFF;              /* Header surface */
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
  --bg-header: #FAF7F2;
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
  --bg-app: #050505;                 /* Main background: #050505 */
  --bg-surface: #141414;             /* Primary cards: #141414 */
  --bg-card: #141414;                /* Card alias: #141414 */
  --bg-subtle: #101010;              /* Secondary cards: #101010 */
  --bg-sidebar: #080808;             /* Sidebar: #080808 */
  --bg-header: #080808;              /* Header: #080808 */
  --bg-input: #181818;               /* Input backgrounds: #181818 */
  --bg-hover: #1c1c1c;               /* Hover background */

  /* Typography */
  --text-main: #FFFFFF;              /* All main headings & section headings: #FFFFFF */
  --text-secondary: #F5F5F5;         /* All paragraph text & table text: #F5F5F5 */
  --text-muted: #D4D4D4;             /* Secondary descriptions: #D4D4D4 */
  --text-light: #A3A3A3;             /* Muted metadata: #A3A3A3 */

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
[data-theme="dark"] .view-container,
[data-theme="night"] .resources-container,
[data-theme="dark"] .resources-container {
  background-color: #050505 !important;
  color: #F5F5F5 !important;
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

/* Header background: #080808 with border-bottom: #292929 */
[data-theme="night"] .topbar,
[data-theme="night"] .app-header,
[data-theme="night"] .resources-topbar,
[data-theme="night"] header,
[data-theme="dark"] .topbar,
[data-theme="dark"] .app-header,
[data-theme="dark"] .resources-topbar,
[data-theme="dark"] header {
  background: #080808 !important;
  background-color: #080808 !important;
  border-bottom: 1px solid #292929 !important;
  box-shadow: none !important;
}

/* All Primary Cards: #141414 with border: #292929 (No gradients, no blue-grey) */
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
[data-theme="night"] .tool-card,
[data-theme="night"] .faq-item,
[data-theme="night"] .exam-box,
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
[data-theme="dark"] .about-card,
[data-theme="dark"] .tool-card,
[data-theme="dark"] .faq-item,
[data-theme="dark"] .exam-box {
  background: #141414 !important;
  background-color: #141414 !important;
  background-image: none !important;
  border: 1px solid #292929 !important;
  box-shadow: none !important;
  color: #F5F5F5 !important;
}

/* Eliminate top gradient bars on cards in dark mode */
[data-theme="night"] .resources-card::before,
[data-theme="dark"] .resources-card::before {
  display: none !important;
}

/* Secondary Cards, nested items, and chips: #101010 with border: #292929 */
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
[data-theme="night"] .toc-box,
[data-theme="night"] .protocol-card,
[data-theme="night"] .formula-callout,
[data-theme="night"] .exam-solution,
[data-theme="night"] .tool-io-block,
[data-theme="night"] .faq-question,
[data-theme="night"] .library-featured-banner,
[data-theme="night"] .featured-guide-pill,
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
[data-theme="dark"] .topbar-student-chip,
[data-theme="dark"] .toc-box,
[data-theme="dark"] .protocol-card,
[data-theme="dark"] .formula-callout,
[data-theme="dark"] .exam-solution,
[data-theme="dark"] .tool-io-block,
[data-theme="dark"] .faq-question,
[data-theme="dark"] .library-featured-banner,
[data-theme="dark"] .featured-guide-pill {
  background: #101010 !important;
  background-color: #101010 !important;
  background-image: none !important;
  border: 1px solid #292929 !important;
  box-shadow: none !important;
  color: #F5F5F5 !important;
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
[data-theme="night"] .featured-guide-pill:hover,
[data-theme="dark"] .quick-hub-btn:hover,
[data-theme="dark"] .hero-chip:hover,
[data-theme="dark"] .topic-pill:hover,
[data-theme="dark"] .daily-opt-btn:hover,
[data-theme="dark"] .filter-btn:hover,
[data-theme="dark"] .unit-pill:hover,
[data-theme="dark"] .rf-preset-btn:hover,
[data-theme="dark"] .rf-ext-link-btn:hover,
[data-theme="dark"] .featured-guide-pill:hover {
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

/* All Main Headings, Section Headings, Card Titles: #FFFFFF */
[data-theme="night"] h1,
[data-theme="night"] h2,
[data-theme="night"] h3,
[data-theme="night"] h4,
[data-theme="night"] h5,
[data-theme="night"] h6,
[data-theme="night"] .page-title,
[data-theme="night"] .topic-title,
[data-theme="night"] .sub-title,
[data-theme="night"] .exam-title,
[data-theme="night"] .protocol-title,
[data-theme="night"] .toc-title,
[data-theme="night"] .formula-title,
[data-theme="night"] .hero-title,
[data-theme="night"] .section-heading,
[data-theme="night"] .section-heading-sm,
[data-theme="night"] .widget-title,
[data-theme="night"] .daily-challenge-heading,
[data-theme="night"] .brand-name,
[data-theme="night"] .stat-metric-val,
[data-theme="night"] .quick-hub-name,
[data-theme="night"] .subject-title,
[data-theme="night"] .unit-title,
[data-theme="night"] .chapter-title,
[data-theme="night"] .modal-title,
[data-theme="night"] .card-title,
[data-theme="dark"] h1,
[data-theme="dark"] h2,
[data-theme="dark"] h3,
[data-theme="dark"] h4,
[data-theme="dark"] h5,
[data-theme="dark"] h6,
[data-theme="dark"] .page-title,
[data-theme="dark"] .topic-title,
[data-theme="dark"] .sub-title,
[data-theme="dark"] .exam-title,
[data-theme="dark"] .protocol-title,
[data-theme="dark"] .toc-title,
[data-theme="dark"] .formula-title,
[data-theme="dark"] .hero-title,
[data-theme="dark"] .section-heading,
[data-theme="dark"] .section-heading-sm,
[data-theme="dark"] .widget-title,
[data-theme="dark"] .daily-challenge-heading,
[data-theme="dark"] .brand-name,
[data-theme="dark"] .stat-metric-val,
[data-theme="dark"] .quick-hub-name,
[data-theme="dark"] .subject-title,
[data-theme="dark"] .unit-title,
[data-theme="dark"] .chapter-title,
[data-theme="dark"] .modal-title,
[data-theme="dark"] .card-title {
  color: #FFFFFF !important;
  background: none !important;
  -webkit-text-fill-color: initial !important;
  text-shadow: none !important;
}

/* Paragraph text & Table text: #F5F5F5 */
[data-theme="night"] p,
[data-theme="night"] li,
[data-theme="night"] dt,
[data-theme="night"] dd,
[data-theme="night"] .page-lead,
[data-theme="night"] .faq-answer,
[data-theme="night"] .exam-question,
[data-theme="night"] .hero-description,
[data-theme="night"] .chapter-content,
[data-theme="night"] .article-body,
[data-theme="night"] table td,
[data-theme="night"] table th,
[data-theme="night"] .academic-table td,
[data-theme="night"] .academic-table th,
[data-theme="dark"] p,
[data-theme="dark"] li,
[data-theme="dark"] dt,
[data-theme="dark"] dd,
[data-theme="dark"] .page-lead,
[data-theme="dark"] .faq-answer,
[data-theme="dark"] .exam-question,
[data-theme="dark"] .hero-description,
[data-theme="dark"] .chapter-content,
[data-theme="dark"] .article-body,
[data-theme="dark"] table td,
[data-theme="dark"] table th,
[data-theme="dark"] .academic-table td,
[data-theme="dark"] .academic-table th {
  color: #F5F5F5 !important;
}

/* Navigation labels: #F5F5F5 */
[data-theme="night"] .nav-link,
[data-theme="night"] .nav-label,
[data-theme="night"] .nav-back,
[data-theme="dark"] .nav-link,
[data-theme="dark"] .nav-label,
[data-theme="dark"] .nav-back {
  color: #F5F5F5 !important;
}

/* Button labels: #FFFFFF (and black #050505 on teal primary button) */
[data-theme="night"] button:not(.btn-primary):not(.search-btn):not(.ai-send-btn):not(.theme-pill-btn.active),
[data-theme="dark"] button:not(.btn-primary):not(.search-btn):not(.ai-send-btn):not(.theme-pill-btn.active) {
  color: #FFFFFF !important;
}

/* Secondary descriptions: #D4D4D4 */
[data-theme="night"] .text-muted,
[data-theme="night"] .hero-subtitle,
[data-theme="night"] .stat-metric-label,
[data-theme="night"] .quick-hub-sub,
[data-theme="night"] .brand-tagline,
[data-theme="night"] .section-tag-preview,
[data-theme="night"] .search-topics-label,
[data-theme="night"] .footer-text,
[data-theme="night"] .chapter-desc,
[data-theme="night"] .ref-list,
[data-theme="night"] .exam-solution,
[data-theme="dark"] .text-muted,
[data-theme="dark"] .hero-subtitle,
[data-theme="dark"] .stat-metric-label,
[data-theme="dark"] .quick-hub-sub,
[data-theme="dark"] .brand-tagline,
[data-theme="dark"] .section-tag-preview,
[data-theme="dark"] .search-topics-label,
[data-theme="dark"] .footer-text,
[data-theme="dark"] .chapter-desc,
[data-theme="dark"] .ref-list,
[data-theme="dark"] .exam-solution {
  color: #D4D4D4 !important;
}

/* Muted metadata & Badges: #A3A3A3 with #101010 background and #292929 border */
[data-theme="night"] .form-label,
[data-theme="night"] .filter-label,
[data-theme="night"] .meta-label,
[data-theme="night"] .meta-tag,
[data-theme="night"] .unit-meta,
[data-theme="night"] .resource-badge,
[data-theme="night"] .topic-badge,
[data-theme="night"] .exam-tag,
[data-theme="night"] .protocol-tag,
[data-theme="night"] .tool-meta-badge,
[data-theme="night"] .nav-badge,
[data-theme="night"] .badge-pill,
[data-theme="night"] .academic-badge,
[data-theme="dark"] .form-label,
[data-theme="dark"] .filter-label,
[data-theme="dark"] .meta-label,
[data-theme="dark"] .meta-tag,
[data-theme="dark"] .unit-meta,
[data-theme="dark"] .resource-badge,
[data-theme="dark"] .topic-badge,
[data-theme="dark"] .exam-tag,
[data-theme="dark"] .protocol-tag,
[data-theme="dark"] .tool-meta-badge,
[data-theme="dark"] .nav-badge,
[data-theme="dark"] .badge-pill,
[data-theme="dark"] .academic-badge {
  color: #A3A3A3 !important;
  background: #101010 !important;
  border: 1px solid #292929 !important;
  box-shadow: none !important;
}

/* Links: #5EEAD4 with #2DD4BF hover */
[data-theme="night"] a:not(.btn):not(.nav-item):not(.sidebar-link):not(.theme-pill-btn):not(.brand-link):not(.dock-btn):not(.dropdown-item):not(.nav-back):not(.featured-guide-pill),
[data-theme="dark"] a:not(.btn):not(.nav-item):not(.sidebar-link):not(.theme-pill-btn):not(.brand-link):not(.dock-btn):not(.dropdown-item):not(.nav-back):not(.featured-guide-pill) {
  color: #5EEAD4 !important;
}

[data-theme="night"] a:not(.btn):not(.nav-item):not(.sidebar-link):not(.theme-pill-btn):not(.brand-link):not(.dock-btn):not(.dropdown-item):not(.nav-back):not(.featured-guide-pill):hover,
[data-theme="dark"] a:not(.btn):not(.nav-item):not(.sidebar-link):not(.theme-pill-btn):not(.brand-link):not(.dock-btn):not(.dropdown-item):not(.nav-back):not(.featured-guide-pill):hover {
  color: #2DD4BF !important;
  text-decoration: underline !important;
}

/* Back to BioBuddy button in Dark Mode */
[data-theme="night"] .nav-back,
[data-theme="dark"] .nav-back {
  background: #101010 !important;
  border: 1px solid #292929 !important;
  color: #F5F5F5 !important;
}
[data-theme="night"] .nav-back svg,
[data-theme="dark"] .nav-back svg {
  color: #2DD4BF !important;
}
[data-theme="night"] .nav-back:hover,
[data-theme="dark"] .nav-back:hover {
  background: #181818 !important;
  border-color: #2DD4BF !important;
  color: #FFFFFF !important;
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
[data-theme="dark"] .stat-metric-icon svg {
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

/* Mobile responsive selector */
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
  color: #F5F5F5 !important;
}
[data-theme="night"] th,
[data-theme="dark"] th {
  background-color: #181818 !important;
  color: #FFFFFF !important;
  border-color: #292929 !important;
  font-weight: 700 !important;
}
[data-theme="night"] td,
[data-theme="dark"] td {
  background-color: #141414 !important;
  color: #F5F5F5 !important;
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
  color: #F5F5F5 !important;
}
[data-theme="night"] .ai-msg.user .ai-msg-bubble,
[data-theme="dark"] .ai-msg.user .ai-msg-bubble {
  background: #2DD4BF !important;
  border: 1px solid #2DD4BF !important;
  color: #050505 !important;
  font-weight: 700 !important;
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
  color: #F5F5F5 !important;
}
[data-theme="night"] .dropdown-item,
[data-theme="dark"] .dropdown-item {
  color: #F5F5F5 !important;
}
[data-theme="night"] .dropdown-item:hover,
[data-theme="dark"] .dropdown-item:hover {
  background: #181818 !important;
  color: #FFFFFF !important;
}
`;

fs.writeFileSync(themeCssPath, themeCssContent, 'utf8');
console.log('✅ css/theme.css rewritten with refined true black tokens and text hierarchy.');

// 2. UPDATE resources.html SPECIFICALLY
const resourcesHtmlPath = path.join(ROOT_DIR, 'resources.html');
let resHtml = fs.readFileSync(resourcesHtmlPath, 'utf8');

// A. Fix the Back to BioBuddy button link and id
resHtml = resHtml.replace(
  /<a href="\/" class="nav-back">\s*<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2\.5" stroke-linecap="round" stroke-linejoin="round">\s*<line x1="19" y1="12" x2="5" y2="12"><\/line>\s*<polyline points="12 19 5 12 12 5"><\/polyline>\s*<\/svg>\s*<span>Back to BioBuddy<\/span>\s*<\/a>/,
  `<a href="/dashboard" id="btnBackToBioBuddy" class="nav-back" role="button" aria-label="Back to BioBuddy Dashboard">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
        <span>Back to BioBuddy</span>
      </a>`
);

// B. Remove hardcoded badges colors
resHtml = resHtml.replace(
  '<span class="resource-badge" style="background:var(--color-accent-subtle); color:var(--color-accent); border-color:var(--color-accent);">Curriculum Guides</span>',
  '<span class="resource-badge">Curriculum Guides</span>'
);
resHtml = resHtml.replace(
  '<span class="resource-badge" style="background:#fef3c7; color:#b45309; border-color:#fde68a;">GATE XL &amp; CSIR NET</span>',
  '<span class="resource-badge">GATE XL &amp; CSIR NET</span>'
);

// C. Fix featured library banner to eliminate gradient and cream colors
const oldBannerRegex = /<div style="background:linear-gradient\(135deg,\s*var\(--color-primary-light\)\s*0%,\s*var\(--color-accent-light\)\s*100%\);\s*border:1px solid var\(--color-primary-border\);[^"]*">([\s\S]*?)Explore Library Hub &rarr;\s*<\/a>\s*<\/div>\s*<div style="display:flex;\s*flex-wrap:wrap;\s*gap:0\.5rem;\s*margin-top:1rem;">([\s\S]*?)<\/div>\s*<\/div>/;

const newBannerMarkup = `<div class="library-featured-banner" style="background:var(--bg-subtle); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.5rem; margin:1.5rem 0 2rem 0;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
          <div>
            <div style="display:inline-flex; align-items:center; gap:0.4rem; font-size:0.78rem; font-weight:700; text-transform:uppercase; color:var(--color-primary); margin-bottom:0.35rem;">
              <span>&#128218;</span> BioBuddy Technical Learning Library
            </div>
            <h3 style="font-size:1.25rem; font-weight:800; color:var(--text-main); margin-bottom:0.4rem;">In-Depth Peer-Reviewed Educational Treatises</h3>
            <p style="font-size:0.92rem; color:var(--text-secondary); margin:0; max-width:640px;">
              Explore 6 comprehensive technical guides featuring original vector diagrams, reaction kinetics, and laboratory troubleshooting matrices.
            </p>
          </div>
          <a href="/library" style="background:var(--color-primary); color:#050505; font-weight:700; font-size:0.88rem; padding:0.6rem 1.25rem; border-radius:var(--radius-full); text-decoration:none; display:inline-flex; align-items:center; gap:0.4rem;">
            Explore Library Hub &rarr;
          </a>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:1rem;">
          <a href="/library/pcr" class="featured-guide-pill">PCR Kinetics &rarr;</a>
          <a href="/library/dna-replication" class="featured-guide-pill">DNA Replication &rarr;</a>
          <a href="/library/enzyme-kinetics" class="featured-guide-pill">Enzyme Kinetics Guide &rarr;</a>
          <a href="/library/glycolysis" class="featured-guide-pill">Glycolysis (EMP) &rarr;</a>
          <a href="/library/western-blot" class="featured-guide-pill">Western Blotting Guide &rarr;</a>
          <a href="/library/sds-page" class="featured-guide-pill">SDS-PAGE Protocol &rarr;</a>
          <a href="/library/crispr-cas9" class="featured-guide-pill">CRISPR-Cas9 Editing &rarr;</a>
          <a href="/library/sequence-alignment" class="featured-guide-pill">Dynamic Programming Alignment &rarr;</a>
          <a href="/library/ncbi-blast" class="featured-guide-pill">NCBI BLAST Tutorial &rarr;</a>
        </div>
      </div>`;

if (oldBannerRegex.test(resHtml)) {
  resHtml = resHtml.replace(oldBannerRegex, newBannerMarkup);
  console.log('✅ resources.html featured banner updated to clean tokenized card.');
}

// D. Add navigation handler script before </body>
const navScript = `
  <!-- Reliable Back to BioBuddy Navigation Controller -->
  <script>
    (function() {
      var backBtn = document.getElementById('btnBackToBioBuddy') || document.querySelector('.nav-back');
      if (backBtn) {
        var isNavigating = false;
        function navigateToDashboard(e) {
          if (e) {
            e.preventDefault();
            e.stopPropagation();
          }
          if (isNavigating) return;
          isNavigating = true;

          // Directly navigate to dashboard; preserves user authentication session
          window.location.assign('/dashboard');
        }
        backBtn.addEventListener('click', navigateToDashboard);
        backBtn.addEventListener('keydown', function(e) {
          if (e.key === 'Enter' || e.key === ' ') {
            navigateToDashboard(e);
          }
        });
      }
    })();
  </script>
</body>`;

if (!resHtml.includes('btnBackToBioBuddy') || !resHtml.includes('Reliable Back to BioBuddy Navigation Controller')) {
  resHtml = resHtml.replace('</body>', navScript);
}

// E. Move theme.css link to right before </head> to have absolute priority over internal <style>
resHtml = resHtml.replace(/<link rel="stylesheet" href="\/css\/theme\.css\?v=[^"]*">\s*/, '');
resHtml = resHtml.replace('</head>', '  <link rel="stylesheet" href="/css/theme.css?v=4.2.0">\n</head>');

fs.writeFileSync(resourcesHtmlPath, resHtml, 'utf8');
console.log('✅ resources.html updated with functional Back to BioBuddy button and theme priority.');

// 3. UPDATE about.html, contact.html, privacy.html, terms.html
['about.html', 'contact.html', 'privacy.html', 'terms.html'].forEach(fn => {
  const p = path.join(ROOT_DIR, fn);
  if (fs.existsSync(p)) {
    let c = fs.readFileSync(p, 'utf8');
    // Replace <a href="/" ... Back to BioBuddy
    c = c.replace(/href="\/"([^>]*class="[^"]*nav-back[^"]*")/g, 'href="/dashboard"$1');
    c = c.replace(/class="nav-back"([^>]*)href="\/"/g, 'class="nav-back"$1href="/dashboard"');
    // Bump theme.css link to v=4.2.0 and move to right before </head>
    if (c.includes('/css/theme.css')) {
      c = c.replace(/<link rel="stylesheet" href="\/css\/theme\.css\?v=[^"]*">\s*/, '');
      c = c.replace('</head>', '  <link rel="stylesheet" href="/css/theme.css?v=4.2.0">\n</head>');
    }
    fs.writeFileSync(p, c, 'utf8');
    console.log(`✅ ${fn} back link and theme link updated.`);
  }
});

// 4. UPDATE library.html & library/*.html
const libHtmlPath = path.join(ROOT_DIR, 'library.html');
if (fs.existsSync(libHtmlPath)) {
  let c = fs.readFileSync(libHtmlPath, 'utf8');
  if (!c.includes('/css/theme.css')) {
    c = c.replace('</head>', '  <link rel="stylesheet" href="/css/theme.css?v=4.2.0">\n</head>');
  } else {
    c = c.replace(/<link rel="stylesheet" href="\/css\/theme\.css\?v=[^"]*">\s*/, '');
    c = c.replace('</head>', '  <link rel="stylesheet" href="/css/theme.css?v=4.2.0">\n</head>');
  }
  fs.writeFileSync(libHtmlPath, c, 'utf8');
  console.log('✅ library.html updated with theme.css precedence.');
}

const libDir = path.join(ROOT_DIR, 'library');
fs.readdirSync(libDir).filter(f => f.endsWith('.html')).forEach(f => {
  const p = path.join(libDir, f);
  let c = fs.readFileSync(p, 'utf8');
  if (c.includes('/css/theme.css')) {
    c = c.replace(/<link rel="stylesheet" href="\/css\/theme\.css\?v=[^"]*">\s*/, '');
    c = c.replace('</head>', '  <link rel="stylesheet" href="/css/theme.css?v=4.2.0">\n</head>');
    fs.writeFileSync(p, c, 'utf8');
  }
});
console.log('✅ library/*.html updated with theme.css precedence.');

// 5. UPDATE index.html theme version to 4.2.0
const indexPath = path.join(ROOT_DIR, 'index.html');
let indexHtml = fs.readFileSync(indexPath, 'utf8');
indexHtml = indexHtml.replace(/css\/theme\.css\?v=[^"]*/g, 'css/theme.css?v=4.2.0');
indexHtml = indexHtml.replace(/js\/theme-engine\.js\?v=[^"]*/g, 'js/theme-engine.js?v=4.2.0');
fs.writeFileSync(indexPath, indexHtml, 'utf8');
console.log('✅ index.html updated to v=4.2.0.');

console.log('🎉 Theme and Back Button updates completed successfully.');
