const fs = require('fs');

const restrictionHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, viewport-fit=cover">
  <title>Restriction Enzyme Digestion &amp; Molecular Cloning: Reaction Setup, Unit Calculations &amp; Troubleshooting — BioBuddy Library</title>
  <meta name="description" content="Master restriction endonuclease digestion: Type II cleavage mechanics, unit definition calculations, double digest buffer compatibility, star activity avoidance, and cloning ligation stoichiometry.">
  <link rel="canonical" href="https://biobuddy-2wq3.onrender.com/library/restriction-digestion">
  <meta name="google-site-verification" content="ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk">
  
  <!-- Open Graph -->
  <meta property="og:title" content="Restriction Enzyme Digestion &amp; Molecular Cloning: Setup, Calculations &amp; Troubleshooting — BioBuddy">
  <meta property="og:description" content="In-depth laboratory reference for restriction endonuclease digestion: reaction stoichiometry, star activity mitigation, double digests, and cloning calculations.">
  <meta property="og:url" content="https://biobuddy-2wq3.onrender.com/library/restriction-digestion">
  <meta property="og:type" content="article">
  <meta property="og:image" content="https://biobuddy-2wq3.onrender.com/assets/icons/biobuddy-logo.png">

  <!-- Icons -->
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png">
  <link rel="icon" href="/favicon.ico">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png">

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700&display=swap" rel="stylesheet">

  <!-- Google AdSense Verification & Script -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2898509186877238" crossorigin="anonymous"></script>

  <script>
    (function() {
      try {
        var t = localStorage.getItem('biobuddy_theme') || localStorage.getItem('biobuddy_academic_theme');
        if (t === 'dark') t = 'night';
        if (t && ['light', 'study', 'night'].indexOf(t) !== -1) {
          document.documentElement.setAttribute('data-theme', t);
        }
      } catch (e) {}
    })();
  </script>

  <!-- JSON-LD Structured Data: TechArticle & BreadcrumbList -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "headline": "Restriction Enzyme Digestion and Molecular Cloning: Reaction Setup, Unit Calculations, and Troubleshooting Guide",
        "description": "Comprehensive academic treatise on restriction endonucleases covering palindromic cleavage chemistry, unit definition calculations, double digest optimization, star activity mitigation, and vector ligation molar ratios.",
        "url": "https://biobuddy-2wq3.onrender.com/library/restriction-digestion",
        "inLanguage": "en",
        "datePublished": "2026-11-23",
        "dateModified": "2026-11-23",
        "author": {
          "@type": "Organization",
          "name": "BioBuddy Academic Editorial Board"
        },
        "publisher": {
          "@type": "EducationalOrganization",
          "name": "BioBuddy",
          "url": "https://biobuddy-2wq3.onrender.com",
          "logo": "https://biobuddy-2wq3.onrender.com/assets/icons/biobuddy-logo.png"
        },
        "educationalLevel": "University undergraduate, postgraduate, and recombinant DNA researchers",
        "about": [
          { "@type": "Thing", "name": "Restriction Enzyme" },
          { "@type": "Thing", "name": "Molecular Cloning" },
          { "@type": "Thing", "name": "Recombinant DNA" },
          { "@type": "Thing", "name": "DNA Cleavage" }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://biobuddy-2wq3.onrender.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Learning Library",
            "item": "https://biobuddy-2wq3.onrender.com/library"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Restriction Digestion & Cloning Guide",
            "item": "https://biobuddy-2wq3.onrender.com/library/restriction-digestion"
          }
        ]
      }
    ]
  }
  </script>

  <!-- KaTeX for Mathematical Formula Rendering -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css">
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body, {delimiters: [{left: '$$', right: '$$', display: true}, {left: '$', right: '$', display: false}]});"></script>

  <style>
  :root {
    color-scheme: light;
    --color-primary: #0d9488;
    --color-primary-hover: #0f766e;
    --color-primary-light: #f0fdfa;
    --color-primary-subtle: #ccfbf1;
    --color-primary-border: #99f6e4;
    --color-accent: #0284c7;
    --color-accent-light: #f0f9ff;
    --color-accent-subtle: #e0f2fe;
    --bg-app: #f8fafc;
    --bg-surface: #ffffff;
    --bg-subtle: #f1f5f9;
    --bg-card: #ffffff;
    --text-main: #0f172a;
    --text-secondary: #334155;
    --text-muted: #64748b;
    --border-color: #e2e8f0;
    --border-strong: #cbd5e1;
    --shadow-sm: 0 1px 3px 0 rgba(15, 23, 42, 0.06);
    --shadow-md: 0 4px 6px -1px rgba(15, 23, 42, 0.07);
    --radius-sm: 8px;
    --radius-md: 12px;
    --radius-lg: 16px;
    --radius-full: 9999px;
    --font-family-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    --font-family-mono: 'JetBrains Mono', monospace;
  }
  [data-theme="night"] {
    color-scheme: dark;
    --color-primary: #14b8a6;
    --color-primary-hover: #2dd4bf;
    --color-primary-light: rgba(20, 184, 166, 0.12);
    --color-primary-subtle: rgba(20, 184, 166, 0.2);
    --color-primary-border: rgba(20, 184, 166, 0.35);
    --color-accent: #38bdf8;
    --color-accent-light: rgba(56, 189, 248, 0.12);
    --color-accent-subtle: rgba(56, 189, 248, 0.2);
    --bg-app: #0b1120;
    --bg-surface: #111a2e;
    --bg-subtle: #19253d;
    --bg-card: #152238;
    --text-main: #f8fafc;
    --text-secondary: #cbd5e1;
    --text-muted: #94a3b8;
    --border-color: #1e293b;
    --border-strong: #334155;
  }
  [data-theme="study"] {
    --bg-app: #fcf9f2;
    --bg-surface: #fffdf9;
    --bg-subtle: #f4ecdf;
    --bg-card: #fffdf9;
    --text-main: #382e29;
    --text-secondary: #5c4f46;
    --text-muted: #857468;
    --border-color: #e5dac7;
    --border-strong: #d4c5af;
    --color-primary: #8a5836;
    --color-primary-hover: #734526;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: var(--font-family-sans);
    background-color: var(--bg-app);
    color: var(--text-main);
    line-height: 1.7;
    padding-bottom: 4rem;
  }
  .app-header {
    background: var(--bg-surface);
    border-bottom: 1px solid var(--border-color);
    padding: 0.85rem 1.5rem;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .header-inner {
    max-width: 1180px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .brand-logo {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    text-decoration: none;
    color: var(--text-main);
    font-weight: 800;
    font-size: 1.25rem;
  }
  .nav-actions {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  .nav-link {
    color: var(--text-secondary);
    text-decoration: none;
    font-weight: 600;
    font-size: 0.9rem;
    transition: color 0.15s;
  }
  .nav-link:hover { color: var(--color-primary); }

  .theme-toggle-btn {
    background: var(--bg-subtle);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-full);
    padding: 0.4rem 0.85rem;
    cursor: pointer;
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--text-main);
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }

  .content-container {
    max-width: 980px;
    margin: 2rem auto;
    padding: 0 1.25rem;
  }
  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.85rem;
    color: var(--text-muted);
    margin-bottom: 1.25rem;
    flex-wrap: wrap;
  }
  .breadcrumbs a {
    color: var(--color-primary);
    text-decoration: none;
    font-weight: 600;
  }

  .article-card {
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    padding: 2.5rem;
    box-shadow: var(--shadow-sm);
  }
  @media (max-width: 640px) {
    .article-card { padding: 1.5rem 1rem; }
  }

  .meta-badge-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-bottom: 1rem;
  }
  .meta-badge {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    padding: 0.25rem 0.65rem;
    border-radius: var(--radius-full);
    background: var(--color-primary-light);
    color: var(--color-primary);
    border: 1px solid var(--color-primary-border);
  }

  h1.article-title {
    font-size: 2.1rem;
    font-weight: 800;
    line-height: 1.25;
    margin-bottom: 1rem;
    color: var(--text-main);
  }
  @media (max-width: 640px) { h1.article-title { font-size: 1.65rem; } }

  .lead-summary {
    font-size: 1.05rem;
    color: var(--text-secondary);
    line-height: 1.65;
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid var(--border-color);
  }

  .featured-snippet-box {
    background: linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-accent-light) 100%);
    border: 1px solid var(--color-primary-border);
    border-left: 5px solid var(--color-primary);
    border-radius: var(--radius-md);
    padding: 1.25rem 1.5rem;
    margin-bottom: 2rem;
  }
  .snippet-title {
    font-size: 0.95rem;
    font-weight: 800;
    text-transform: uppercase;
    color: var(--color-primary);
    margin-bottom: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }
  .snippet-content {
    font-size: 0.95rem;
    color: var(--text-main);
    line-height: 1.6;
  }

  .toc-box {
    background: var(--bg-subtle);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    padding: 1.25rem 1.5rem;
    margin-bottom: 2.5rem;
  }
  .toc-title {
    font-size: 1rem;
    font-weight: 700;
    margin-bottom: 0.75rem;
    color: var(--text-main);
  }
  .toc-list {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 0.5rem 1rem;
    font-size: 0.88rem;
  }
  .toc-list a {
    color: var(--color-primary);
    text-decoration: none;
    font-weight: 600;
  }

  .content-section {
    margin-bottom: 2.75rem;
  }
  .content-section h2 {
    font-size: 1.45rem;
    font-weight: 800;
    color: var(--text-main);
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding-bottom: 0.4rem;
    border-bottom: 1px solid var(--border-color);
  }
  .content-section h3 {
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--text-main);
    margin: 1.5rem 0 0.65rem 0;
  }
  .content-section p {
    margin-bottom: 1rem;
    color: var(--text-secondary);
  }

  .objectives-card {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-left: 4px solid var(--color-accent);
    border-radius: var(--radius-sm);
    padding: 1.25rem;
    margin: 1rem 0 1.5rem 0;
  }
  .objectives-card ul {
    margin-left: 1.25rem;
    margin-top: 0.5rem;
    color: var(--text-secondary);
    font-size: 0.92rem;
  }

  .table-responsive {
    width: 100%;
    overflow-x: auto;
    margin: 1.25rem 0;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
  }
  .academic-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.88rem;
    text-align: left;
  }
  .academic-table th {
    background: var(--bg-subtle);
    padding: 0.75rem 1rem;
    font-weight: 700;
    color: var(--text-main);
    border-bottom: 1px solid var(--border-color);
    white-space: nowrap;
  }
  .academic-table td {
    padding: 0.75rem 1rem;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-secondary);
    vertical-align: top;
  }
  .academic-table tr:last-child td { border-bottom: none; }

  .formula-card {
    background: var(--bg-subtle);
    border: 1px solid var(--border-color);
    border-left: 4px solid var(--color-primary);
    border-radius: var(--radius-sm);
    padding: 1.25rem;
    margin: 1.25rem 0;
  }
  .formula-card-title {
    font-size: 0.88rem;
    font-weight: 700;
    color: var(--color-primary);
    text-transform: uppercase;
    margin-bottom: 0.5rem;
  }

  .worked-box {
    background: var(--bg-surface);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-md);
    padding: 1.35rem;
    margin: 1.5rem 0;
    box-shadow: var(--shadow-sm);
  }
  .worked-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .worked-title {
    font-size: 1.05rem;
    font-weight: 800;
    color: var(--color-primary);
  }
  .worked-tag {
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    padding: 0.15rem 0.5rem;
    border-radius: var(--radius-full);
    background: var(--color-primary-light);
    color: var(--color-primary);
    border: 1px solid var(--color-primary-border);
  }

  .tool-banner {
    background: linear-gradient(135deg, rgba(13, 148, 136, 0.08) 0%, rgba(2, 132, 199, 0.08) 100%);
    border: 1px solid var(--color-primary-border);
    border-radius: var(--radius-md);
    padding: 1.25rem 1.5rem;
    margin: 1.75rem 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
  }
  .tool-btn {
    background: var(--color-primary);
    color: #ffffff;
    font-weight: 700;
    font-size: 0.85rem;
    padding: 0.55rem 1.15rem;
    border-radius: var(--radius-full);
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }

  .faq-item {
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    padding: 1.15rem;
    margin-bottom: 0.85rem;
    background: var(--bg-surface);
  }
  .faq-q {
    font-size: 1rem;
    font-weight: 700;
    color: var(--text-main);
    margin-bottom: 0.4rem;
  }
  .faq-a {
    font-size: 0.92rem;
    color: var(--text-secondary);
    line-height: 1.6;
  }

  .ref-list {
    margin-left: 1.5rem;
    color: var(--text-secondary);
    font-size: 0.88rem;
    line-height: 1.8;
  }
  .ref-list li { margin-bottom: 0.5rem; }

  footer.page-footer {
    border-top: 1px solid var(--border-color);
    padding: 2.5rem 1.5rem;
    margin-top: 4rem;
    text-align: center;
    font-size: 0.88rem;
    color: var(--text-muted);
  }
  .footer-links {
    display: flex;
    justify-content: center;
    gap: 1.25rem;
    flex-wrap: wrap;
    margin-bottom: 1rem;
    font-weight: 600;
  }
  .footer-links a { color: var(--text-secondary); text-decoration: none; }
  .footer-links a:hover { color: var(--color-primary); }
  </style>
</head>
<body>

  <!-- Top Navigation Bar -->
  <header class="app-header">
    <div class="header-inner">
      <a href="/" class="brand-logo" aria-label="BioBuddy Home">
        <span style="font-size:1.4rem;">🧬</span>
        <span>BioBuddy</span>
      </a>
      <div class="nav-actions">
        <a href="/library" class="nav-link">Learning Library</a>
        <a href="/resources" class="nav-link">Resources</a>
        <a href="/about" class="nav-link">About</a>
        <button type="button" class="theme-toggle-btn" onclick="toggleTheme()" aria-label="Toggle Theme">
          <span>🌓</span> <span id="themeLabel">Theme</span>
        </button>
      </div>
    </div>
  </header>

  <div class="content-container">
    
    <!-- Breadcrumbs -->
    <nav class="breadcrumbs" aria-label="Breadcrumbs">
      <a href="/">Home</a>
      <span>&rsaquo;</span>
      <a href="/library">Learning Library</a>
      <span>&rsaquo;</span>
      <span style="color:var(--text-main); font-weight:600;">Restriction Digestion &amp; Cloning</span>
    </nav>

    <article class="article-card" role="main">

      <div class="meta-badge-row">
        <span class="meta-badge">Recombinant DNA Technology</span>
        <span class="meta-badge" style="background:var(--color-accent-light); color:var(--color-accent); border-color:var(--color-accent-subtle);">Molecular Cloning</span>
        <span class="meta-badge" style="background:#fef3c7; color:#b45309; border-color:#fde68a;">Enzyme Catalysis</span>
      </div>

      <h1 class="article-title">Restriction Enzyme Digestion &amp; Molecular Cloning: Reaction Setup, Unit Calculations &amp; Troubleshooting</h1>
      
      <p class="lead-summary">
        An authoritative pedagogical guide to Type II restriction endonucleases, reaction stoichiometry, buffer compatibility, star activity suppression, and quantitative vector-to-insert ligation calculations for molecular biology scholars.
      </p>

      <!-- Featured Snippet Direct Answer Box -->
      <div class="featured-snippet-box">
        <div class="snippet-title">
          <span>⚡</span> Quick Reference: What is a Restriction Enzyme Digestion?
        </div>
        <div class="snippet-content">
          <strong>Restriction Enzyme Digestion</strong> is an enzymatic reaction where bacterial Type II restriction endonucleases recognize specific palindromic 4-to-8 base-pair double-stranded DNA sequences and hydrolyze both phosphodiester backbones in the presence of $\text{Mg}^{2+}$ cofactors. <strong>1 Unit (U) of restriction enzyme</strong> is defined as the catalytic activity required to completely cleave $1.0\ \mu\text{g}$ of substrate DNA in 60 minutes in a $50\ \mu\text{L}$ reaction at 37°C. To prevent non-specific off-target cleavage (<strong>star activity</strong>), the enzyme volume must never exceed 10% (v/v) of the total reaction, keeping glycerol concentration strictly below 5%.
        </div>
      </div>

      <!-- Table of Contents -->
      <nav class="toc-box" aria-label="Table of Contents">
        <div class="toc-title">Table of Contents</div>
        <ul class="toc-list">
          <li><a href="#sec-objectives">1. Learning Objectives</a></li>
          <li><a href="#sec-mechanism">2. Enzymatic Cleavage Mechanism &amp; Overhangs</a></li>
          <li><a href="#sec-reaction">3. Standard Reaction Setup &amp; Pipetting Order</a></li>
          <li><a href="#sec-diagram">4. Restriction Cleavage Vector Diagram</a></li>
          <li><a href="#sec-star">5. Star Activity: Causes &amp; Mitigation</a></li>
          <li><a href="#sec-calculations">6. Worked Stoichiometric Calculations</a></li>
          <li><a href="#sec-troubleshooting">7. Diagnostic Troubleshooting Matrix</a></li>
          <li><a href="#sec-faq">8. Frequently Asked Academic Questions</a></li>
          <li><a href="#sec-references">9. Peer-Reviewed Academic Citations</a></li>
        </ul>
      </nav>

      <!-- SECTION 1: OBJECTIVES -->
      <section id="sec-objectives" class="content-section">
        <h2><span style="color:var(--color-primary);">1.</span> Core Learning Objectives</h2>
        <div class="objectives-card">
          <p>By studying this technical treatise, students and biotechnology researchers will master:</p>
          <ul>
            <li><strong>Cleavage Chemistry:</strong> Characterize the hydrolytic mechanism of Type II restriction endonucleases producing 5'-protruding, 3'-protruding, or blunt termini.</li>
            <li><strong>Stoichiometric Unit Calculations:</strong> Calculate required enzyme units ($U$) and volumes ($\mu\text{L}$) for both analytical diagnostic digests and preparative vector cloning digestions.</li>
            <li><strong>Double-Digest Optimization:</strong> Select compatible buffer systems (salt concentrations, pH, and BSA requirements) to maximize concurrent cleavage of two enzymes.</li>
            <li><strong>Star Activity Prevention:</strong> Control glycerol concentration, incubation time, ionic strength, and divalent cation ratios to prevent off-target cutting.</li>
            <li><strong>Ligation Vector Stoichiometry:</strong> Calculate optimal molar ratios ($1:3$ to $1:5$) of plasmid vector to DNA insert using base-pair dimensional analysis.</li>
          </ul>
        </div>
      </section>

      <!-- SECTION 2: MECHANISM & OVERHANGS -->
      <section id="sec-mechanism" class="content-section">
        <h2><span style="color:var(--color-primary);">2.</span> Catalytic Mechanism of Type II Restriction Enzymes</h2>
        <p>
          Bacterial restriction-modification (R-M) systems evolved as primitive adaptive immune systems protecting host prokaryotes from bacteriophage invasion. Type II restriction endonucleases (such as <em>EcoRI</em>, <em>BamHI</em>, and <em>HindIII</em>) are homodimeric enzymes that recognize symmetrical, two-fold dyad palindromic double-stranded DNA motifs.
        </p>
        <p>
          Unlike Type I and Type III enzymes, Type II endonucleases do not require ATP hydrolysis or S-adenosylmethionine (SAM); they depend strictly on divalent cations ($\text{Mg}^{2+}$ or $\text{Mn}^{2+}$) to position and activate a nucleophilic water molecule. The activated water attacks the phosphorus atom in the target phosphodiester bond via an $\text{S}_\text{N}2$ associative in-line displacement mechanism, hydrolyzing the bond to generate a <strong>3'-hydroxyl ($\text{-OH}$)</strong> and a <strong>5'-phosphate ($\text{-PO}_4^{2-}$)</strong>.
        </p>

        <div class="table-responsive">
          <table class="academic-table">
            <thead>
              <tr>
                <th>Enzyme</th>
                <th>Source Organism</th>
                <th>Recognition Sequence &amp; Cut Site</th>
                <th>Overhang Geometry</th>
                <th>Ligation Property</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>EcoRI</strong></td>
                <td><em>Escherichia coli</em> RY13</td>
                <td><code>5'-G &darr; A A T T C-3'</code><br><code>3'-C T T A A &uarr; G-5'</code></td>
                <td>4-base 5' overhang (Sticky/Cohesive)</td>
                <td>High ligation efficiency; directionally clonable when paired with non-compatible overhangs.</td>
              </tr>
              <tr>
                <td><strong>PstI</strong></td>
                <td><em>Providencia stuartii</em></td>
                <td><code>5'-C T G C A &darr; G-3'</code><br><code>3'-G &uarr; A C G T C-5'</code></td>
                <td>4-base 3' overhang (Sticky/Cohesive)</td>
                <td>Requires T4 DNA Ligase; resistant to certain 3'&rarr;5' exonuclease nibbling.</td>
              </tr>
              <tr>
                <td><strong>EcoRV</strong></td>
                <td><em>Escherichia coli</em> J62</td>
                <td><code>5'-G A T &darr; A T C-3'</code><br><code>3'-C T A &uarr; T A G-5'</code></td>
                <td>Blunt (Flush) ends; zero overhang</td>
                <td>Universal compatibility; can ligate to any other blunt fragment; lower ligation kinetics ($10\times$ more ligase required).</td>
              </tr>
              <tr>
                <td><strong>NotI</strong></td>
                <td><em>Nocardia otitidis</em></td>
                <td><code>5'-G C &darr; G G C C G C-3'</code><br><code>3'-C G C C G G &uarr; C G-5'</code></td>
                <td>8-base rare-cutter (4-base 5' overhang)</td>
                <td>Cuts statistically once every $4^8 = 65,536\text{ bp}$; used for mega-base genomic mapping and BAC libraries.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- SECTION 3: REACTION SETUP -->
      <section id="sec-reaction" class="content-section">
        <h2><span style="color:var(--color-primary);">3.</span> Standard Reaction Setup &amp; Golden Rules of Pipetting</h2>
        <p>
          Restriction endonucleases are formulated in storage buffers containing 50% (v/v) glycerol to prevent ice crystal formation during storage at $-20^\circ\text{C}$. Because glycerol is viscous and inhibitory above 5%, accurate micro-pipetting and careful ordering of components is critical.
        </p>

        <div class="table-responsive">
          <table class="academic-table">
            <thead>
              <tr>
                <th>Component</th>
                <th>Analytical Digest ($20\ \mu\text{L}$)</th>
                <th>Preparative Digest ($50\ \mu\text{L}$)</th>
                <th>Addition Order &amp; Function</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Nuclease-Free Water</strong></td>
                <td>to $20.0\ \mu\text{L}$</td>
                <td>to $50.0\ \mu\text{L}$</td>
                <td><strong>Step 1:</strong> Primary solvent; provides bulk volume.</td>
              </tr>
              <tr>
                <td><strong>10× Reaction Buffer</strong></td>
                <td>$2.0\ \mu\text{L}$ ($1\times$ final)</td>
                <td>$5.0\ \mu\text{L}$ ($1\times$ final)</td>
                <td><strong>Step 2:</strong> Establishes optimal ionic strength (NaCl/KCl), pH ($7.5 - 8.0$), and $10\text{ mM Mg}^{2+}$.</td>
              </tr>
              <tr>
                <td><strong>Substrate DNA</strong></td>
                <td>$0.5 - 1.0\ \mu\text{g}$</td>
                <td>$2.0 - 5.0\ \mu\text{g}$</td>
                <td><strong>Step 3:</strong> Plasmid or PCR amplicon template.</td>
              </tr>
              <tr>
                <td><strong>Restriction Enzyme</strong></td>
                <td>$0.5 - 1.0\ \mu\text{L}$ ($5 - 10\text{ U}$)</td>
                <td>$1.0 - 2.5\ \mu\text{L}$ ($10 - 25\text{ U}$)</td>
                <td><strong>Step 4 (LAST):</strong> Added directly from $-20^\circ\text{C}$ cold block. Mix by gentle finger flicking; spin down. <em>Do not vortex.</em></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="formula-card">
          <div class="formula-card-title">The 5% Glycerol Safety Rule</div>
          <p>The total volume of restriction enzyme(s) added to any reaction must never exceed 10% of the total reaction volume:</p>
          $$\text{Total Enzyme Volume } (\mu\text{L}) \le 0.10 \times V_{\text{total}}$$
          <p style="font-size:0.85rem; color:var(--text-muted); margin-top:0.4rem;">
            Since commercial enzyme stocks are 50% glycerol, keeping enzyme volume $\le 10\%$ ensures the final glycerol concentration in the reaction remains $\le 5\%$, preventing star activity.
          </p>
        </div>
      </section>

      <!-- SECTION 4: DIAGRAM -->
      <section id="sec-diagram" class="content-section">
        <h2><span style="color:var(--color-primary);">4.</span> Structural Vector Diagram: Cleavage Architecture</h2>
        <p>The diagram below visualizes the difference between staggered cohesive cleavage (EcoRI) and flush blunt-ended cleavage (EcoRV):</p>

        <div style="background:var(--bg-subtle); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.5rem; text-align:center; margin:1.5rem 0;">
          <svg viewBox="0 0 760 300" style="max-width:100%; height:auto;" aria-label="Restriction endonuclease cleavage mechanism diagram" role="img">
            <title>Restriction Endonuclease Cleavage Mechanics</title>
            <desc>Vector graphic showing EcoRI cohesive overhang cleavage versus EcoRV blunt flush cleavage.</desc>

            <!-- Box 1: EcoRI Staggered -->
            <rect x="20" y="20" width="345" height="260" rx="6" fill="var(--bg-surface)" stroke="var(--border-color)" stroke-width="1.5" />
            <text x="192" y="45" fill="var(--color-primary)" font-family="var(--font-family-sans)" font-weight="800" font-size="14" text-anchor="middle">EcoRI: 5' COHESIVE (STICKY) OVERHANG</text>
            
            <!-- Intact duplex -->
            <text x="50" y="80" fill="var(--text-muted)" font-family="var(--font-family-mono)" font-size="11">Intact Palindrome:</text>
            <text x="50" y="105" fill="var(--text-main)" font-family="var(--font-family-mono)" font-weight="700" font-size="14">5'- C A <tspan fill="#ef4444">G</tspan> | <tspan fill="#0d9488">A A T T</tspan> <tspan fill="#0284c7">C</tspan> G T -3'</text>
            <text x="50" y="125" fill="var(--text-main)" font-family="var(--font-family-mono)" font-weight="700" font-size="14">3'- G T <tspan fill="#0284c7">C</tspan> <tspan fill="#0d9488">T T A A</tspan> | <tspan fill="#ef4444">G</tspan> C A -5'</text>

            <!-- Arrow -->
            <text x="192" y="155" fill="var(--color-primary)" font-family="var(--font-family-mono)" font-weight="700" font-size="12" text-anchor="middle">&darr; EcoRI Phosphodiester Hydrolysis &darr;</text>

            <!-- Cleaved ends -->
            <text x="50" y="190" fill="var(--text-muted)" font-family="var(--font-family-mono)" font-size="11">Cleaved Fragments (4-nt 5' Overhang):</text>
            <text x="50" y="215" fill="var(--text-main)" font-family="var(--font-family-mono)" font-weight="700" font-size="13">5'- C A <tspan fill="#ef4444">G</tspan>-3'</text>
            <text x="50" y="235" fill="var(--text-main)" font-family="var(--font-family-mono)" font-weight="700" font-size="13">3'- G T <tspan fill="#0284c7">C</tspan> <tspan fill="#0d9488">T T A A</tspan>-5'</text>

            <text x="210" y="215" fill="var(--text-main)" font-family="var(--font-family-mono)" font-weight="700" font-size="13">5'-<tspan fill="#0d9488">A A T T</tspan> <tspan fill="#0284c7">C</tspan> G T -3'</text>
            <text x="268" y="235" fill="var(--text-main)" font-family="var(--font-family-mono)" font-weight="700" font-size="13">3'-<tspan fill="#ef4444">G</tspan> C A -5'</text>
            <rect x="210" y="248" width="130" height="20" rx="3" fill="#ccfbf1" />
            <text x="275" y="262" fill="#0f766e" font-family="var(--font-family-sans)" font-weight="700" font-size="10" text-anchor="middle">5' Sticky Overhangs</text>

            <!-- Box 2: EcoRV Blunt -->
            <rect x="395" y="20" width="345" height="260" rx="6" fill="var(--bg-surface)" stroke="var(--border-color)" stroke-width="1.5" />
            <text x="567" y="45" fill="var(--color-accent)" font-family="var(--font-family-sans)" font-weight="800" font-size="14" text-anchor="middle">EcoRV: FLUSH BLUNT END CLEAVAGE</text>
            
            <text x="425" y="80" fill="var(--text-muted)" font-family="var(--font-family-mono)" font-size="11">Intact Palindrome:</text>
            <text x="425" y="105" fill="var(--text-main)" font-family="var(--font-family-mono)" font-weight="700" font-size="14">5'- C A <tspan fill="#f59e0b">G A T</tspan> | <tspan fill="#8b5cf6">A T C</tspan> G T -3'</text>
            <text x="425" y="125" fill="var(--text-main)" font-family="var(--font-family-mono)" font-weight="700" font-size="14">3'- G T <tspan fill="#8b5cf6">C T A</tspan> | <tspan fill="#f59e0b">T A G</tspan> C A -5'</text>

            <text x="567" y="155" fill="var(--color-accent)" font-family="var(--font-family-mono)" font-weight="700" font-size="12" text-anchor="middle">&darr; EcoRV Phosphodiester Hydrolysis &darr;</text>

            <text x="425" y="190" fill="var(--text-muted)" font-family="var(--font-family-mono)" font-size="11">Cleaved Fragments (Zero Overhang):</text>
            <text x="425" y="215" fill="var(--text-main)" font-family="var(--font-family-mono)" font-weight="700" font-size="13">5'- C A <tspan fill="#f59e0b">G A T</tspan>-3'</text>
            <text x="425" y="235" fill="var(--text-main)" font-family="var(--font-family-mono)" font-weight="700" font-size="13">3'- G T <tspan fill="#8b5cf6">C T A</tspan>-5'</text>

            <text x="585" y="215" fill="var(--text-main)" font-family="var(--font-family-mono)" font-weight="700" font-size="13">5'-<tspan fill="#8b5cf6">A T C</tspan> G T -3'</text>
            <text x="585" y="235" fill="var(--text-main)" font-family="var(--font-family-mono)" font-weight="700" font-size="13">3'-<tspan fill="#f59e0b">T A G</tspan> C A -5'</text>
            <rect x="585" y="248" width="130" height="20" rx="3" fill="#e0f2fe" />
            <text x="650" y="262" fill="#0369a1" font-family="var(--font-family-sans)" font-weight="700" font-size="10" text-anchor="middle">Flush Blunt Termini</text>
          </svg>
          <p style="font-size:0.85rem; color:var(--text-muted); margin-top:0.75rem;">
            <em>Figure 1:</em> Cleavage geometry of EcoRI vs EcoRV. Sticky ends anneal via complementary Watson-Crick hydrogen bonding before DNA ligase seals the phosphodiester backbone.
          </p>
        </div>
      </section>

      <!-- SECTION 5: STAR ACTIVITY -->
      <section id="sec-star" class="content-section">
        <h2><span style="color:var(--color-primary);">5.</span> Star Activity: Biochemical Causes &amp; Prevention</h2>
        <p>
          <strong>Star activity ($\text{EcoRI}^*$)</strong> refers to the relaxation or alteration of sequence specificity under non-optimal physical or chemical conditions, causing an enzyme to cleave sequences that differ by one or two nucleotides from its canonical recognition site (e.g., EcoRI cutting <code>5'-NAATTN-3'</code> or <code>5'-AATTC-3'</code> instead of <code>5'-GAATTC-3'</code>). This generates unexpected sub-band smear artifacts on <a href="/resources" style="color:var(--color-primary); font-weight:700;">agarose gel electrophoresis</a>.
        </p>

        <div class="table-responsive">
          <table class="academic-table">
            <thead>
              <tr>
                <th>Environmental Trigger</th>
                <th>Biochemical Mechanism of Specificity Loss</th>
                <th>Preventative Laboratory Parameter</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>High Glycerol Concentration ($>5\%$)</strong></td>
                <td>Glycerol reduces solvent dielectric constant, disrupting water-mediated hydrogen bonds between enzyme amino acid side chains and DNA bases.</td>
                <td>Keep total enzyme stock volume $\le 10\%$ of reaction volume (e.g., $\le 5\ \mu\text{L}$ in a $50\ \mu\text{L}$ digest).</td>
              </tr>
              <tr>
                <td><strong>Excessive Enzyme Units (Overdigestion)</strong></td>
                <td>High enzyme-to-DNA ratios ($>50\text{ U}/\mu\text{g}$) force binding to low-affinity degenerate secondary motifs once canonical sites are exhausted.</td>
                <td>Limit enzyme loading to $5 - 10\text{ U}$ per $\mu\text{g}$ of DNA for 1-hour incubations.</td>
              </tr>
              <tr>
                <td><strong>Prolonged Incubation Time</strong></td>
                <td>Extended reaction times ($>4 - 16\text{ hours}$) allow slow off-target cleavage kinetics to accumulate to visible levels.</td>
                <td>Use engineered High-Fidelity (HF) enzyme variants if overnight digestions are required.</td>
              </tr>
              <tr>
                <td><strong>Low Ionic Strength ($<25\text{ mM NaCl/KCl}$)</strong></td>
                <td>Low ionic shielding strengthens non-specific electrostatic interactions between enzyme basic residues and DNA phosphate backbones.</td>
                <td>Always use the manufacturer's recommended $1\times$ reaction buffer.</td>
              </tr>
              <tr>
                <td><strong>Alkaline pH ($>8.5$)</strong></td>
                <td>Deprotonates catalytic amino acid residues, altering the active site pocket geometry.</td>
                <td>Ensure buffer pH is strictly buffered between $7.5$ and $8.0$.</td>
              </tr>
              <tr>
                <td><strong>Presence of Organic Solvents</strong></td>
                <td>Ethanol, DMSO, or ethylene glycol left over from plasmid minipreps destabilizes the enzyme hydration shell.</td>
                <td>Completely dry silica spin columns before plasmid elution to avoid residual ethanol carryover.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- SECTION 6: WORKED CALCULATIONS -->
      <section id="sec-calculations" class="content-section">
        <h2><span style="color:var(--color-primary);">6.</span> Worked Stoichiometric Calculations</h2>

        <!-- Calculation 1 -->
        <div class="worked-box">
          <div class="worked-header">
            <h3 class="worked-title">Calculation 1: Preparative Plasmid Digestion Unit Formulation</h3>
            <span class="worked-tag">Enzyme Stoichiometry</span>
          </div>
          <p><strong>Scenario:</strong> You need to completely linearize $3.0\ \mu\text{g}$ of a recombinant cloning vector ($pUC19$, $2,686\text{ bp}$) using <em>BamHI</em> ($20\ \text{U/}\mu\text{L}$ stock) for downstream cohesive ligation. Formulate a $50\ \mu\text{L}$ reaction with a standard 5-fold safety unit margin, and verify the glycerol safety limit.</p>
          <div style="background:var(--bg-subtle); padding:1rem; border-radius:var(--radius-sm); font-size:0.9rem; line-height:1.6; border:1px solid var(--border-color);">
            <strong>Step 1: Determine Required Enzyme Units:</strong>
            <br>By definition, $1\text{ U}$ digests $1\ \mu\text{g}$ in 1 hour.
            $$\text{Units Needed} = 3.0\ \mu\text{g DNA} \times 5\ (\text{safety factor}) = \mathbf{15.0\text{ Units}}$$
            <strong>Step 2: Calculate Enzyme Pipetting Volume ($V_{\text{enz}}$):</strong>
            $$V_{\text{enz}} = \frac{15.0\text{ U}}{20.0\text{ U/}\mu\text{L}} = \mathbf{0.75\ \mu\text{L}}$$
            <strong>Step 3: Check Glycerol Concentration:</strong>
            $$\text{Glycerol } \% = \frac{0.75\ \mu\text{L} \times 50\%}{50\ \mu\text{L}} = \mathbf{0.75\%} \ll 5\% \quad \text{(Safe from star activity)}$$
            <strong>Step 4: Final $50\ \mu\text{L}$ Assembly Recipe:</strong>
            <br>&bull; Nuclease-free water: $38.25\ \mu\text{L}$ (assuming DNA stock is $0.5\ \mu\text{g/}\mu\text{L}$, so $V_{\text{DNA}} = 6.0\ \mu\text{L}$)
            <br>&bull; $10\times$ Reaction Buffer: $5.0\ \mu\text{L}$
            <br>&bull; Plasmid DNA ($3.0\ \mu\text{g}$): $6.0\ \mu\text{L}$
            <br>&bull; BamHI ($20\text{ U/}\mu\text{L}$): $0.75\ \mu\text{L}$
            <br><em>Incubation:</em> 37°C for 60 min; heat-inactivate at 80°C for 20 min.
          </div>
        </div>

        <!-- Calculation 2 -->
        <div class="worked-box">
          <div class="worked-header">
            <h3 class="worked-title">Calculation 2: Molar Ratio Ligation Stoichiometry ($3:1$ Insert:Vector)</h3>
            <span class="worked-tag">Molecular Cloning</span>
          </div>
          <p><strong>Scenario:</strong> You are setting up a cohesive-end ligation with T4 DNA Ligase. You have $50\text{ ng}$ of a linearized plasmid vector ($4,000\text{ bp}$) and a purified PCR insert ($1,000\text{ bp}$). Calculate the exact mass of insert required to achieve an optimal $3:1$ molar ratio.</p>
          <div style="background:var(--bg-subtle); padding:1rem; border-radius:var(--radius-sm); font-size:0.9rem; line-height:1.6; border:1px solid var(--border-color);">
            <strong>Fundamental Formula:</strong>
            $$\text{Mass of Insert (ng)} = \text{Mass of Vector (ng)} \times \left(\frac{\text{Size of Insert (bp)}}{\text{Size of Vector (bp)}}\right) \times (\text{Molar Ratio } \text{Insert:Vector})$$
            <strong>Substitution:</strong>
            $$\text{Mass of Insert} = 50\text{ ng} \times \left(\frac{1,000\text{ bp}}{4,000\text{ bp}}\right) \times 3 = 50\text{ ng} \times 0.25 \times 3 = \mathbf{37.5\text{ ng}}$$
            <br>
            <strong>Interpretation:</strong> Mix $50.0\text{ ng}$ of linearized vector with $37.5\text{ ng}$ of digested insert in a $20\ \mu\text{L}$ ligation reaction with $1\times$ T4 DNA Ligase Buffer (containing 1 mM ATP) and 1 Weiss Unit of T4 DNA Ligase at 16°C overnight.
          </div>
        </div>

        <!-- Tool Banner -->
        <div class="tool-banner">
          <div>
            <div style="font-weight:800; font-size:1.05rem; color:var(--text-main); margin-bottom:0.25rem;">
              Verify Sequence Restriction Sites In Silico
            </div>
            <div style="font-size:0.88rem; color:var(--text-secondary);">
              Analyze plasmid sequences, inspect Open Reading Frames, and generate reverse complements using BioBuddy's Sequence Lab.
            </div>
          </div>
          <a href="/" class="tool-btn">Open Sequence Lab &rarr;</a>
        </div>
      </section>

      <!-- SECTION 7: TROUBLESHOOTING -->
      <section id="sec-troubleshooting" class="content-section">
        <h2><span style="color:var(--color-primary);">7.</span> Diagnostic Troubleshooting Matrix</h2>
        <div class="table-responsive">
          <table class="academic-table">
            <thead>
              <tr>
                <th style="width:20%;">Observed Result</th>
                <th style="width:38%;">Probable Underlying Mechanism</th>
                <th style="width:42%;">Actionable Corrective Protocol</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Incomplete Digestion (Partial Bands)</strong></td>
                <td>
                  1. Impure DNA containing residual salts, phenol, or EDTA that chelate essential $\text{Mg}^{2+}$ ions.<br>
                  2. Enzyme lost activity due to repeated freeze-thaw cycles without cold-block insulation.<br>
                  3. Inadequate incubation time or enzyme units.<br>
                  4. Overlapping CpG or Dam/Dcm bacterial DNA methylation blocking enzyme binding.
                </td>
                <td>
                  &bull; Re-purify template via ethanol precipitation or silica spin column.<br>
                  &bull; Increase enzyme to $10\text{ U}/\mu\text{g}$ and extend incubation to 2 hours.<br>
                  &bull; Check REBASE database to see if the target recognition site is methylation-sensitive; if blocked, propagate plasmid in a *dam*-/*dcm*- deficient *E. coli* host (e.g., JM110 or C2925).
                </td>
              </tr>
              <tr>
                <td><strong>Non-Specific Smearing / Degraded DNA</strong></td>
                <td>
                  Non-specific nuclease contamination introduced from unautoclaved water, contaminated pipettes, or dirty miniprep buffers.
                </td>
                <td>
                  &bull; Use fresh molecular-biology grade nuclease-free water and barrier filter tips.<br>
                  &bull; Test plasmid DNA on agarose gel prior to enzyme addition to confirm baseline integrity.
                </td>
              </tr>
              <tr>
                <td><strong>Unexpected Extra Bands (Star Activity)</strong></td>
                <td>
                  Relaxed specificity caused by glycerol concentration $>5\%$, prolonged incubation ($>8\text{ hours}$), or incorrect buffer pH.
                </td>
                <td>
                  &bull; Ensure enzyme stock volume does not exceed 10% of total reaction volume.<br>
                  &bull; Switch to certified High-Fidelity (HF) restriction enzymes.<br>
                  &bull; Reduce incubation duration to 15–60 minutes.
                </td>
              </tr>
              <tr>
                <td><strong>High Background of Empty Vector Colonies (Post-Cloning)</strong></td>
                <td>
                  Vector self-ligation due to incomplete restriction digestion or absence of 5'-dephosphorylation.
                </td>
                <td>
                  &bull; Treat linearized vector with Alkaline Phosphatase (CIP or Shrimp Alkaline Phosphatase - rSAP) to remove terminal 5'-phosphates, preventing self-ligation.<br>
                  &bull; Use directional double digestion with non-compatible overhangs (e.g., EcoRI + HindIII).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- SECTION 8: FAQS -->
      <section id="sec-faq" class="content-section">
        <h2><span style="color:var(--color-primary);">8.</span> Frequently Asked Academic Questions (FAQ)</h2>

        <div class="faq-item">
          <div class="faq-q">Q1: How do you perform a double digestion when two enzymes require different buffers?</div>
          <div class="faq-a">
            1. <strong>Universal Buffer System:</strong> Modern suppliers formulate universal buffers (such as NEB CutSmart or Thermo Anza) that provide &ge;50%–100% activity for over 90% of restriction enzymes.
            <br>2. <strong>Salt-Gradient Sequential Digestion:</strong> If no shared buffer exists, digest first with the enzyme requiring low-salt buffer (e.g., 50 mM NaCl) for 1 hour, adjust the salt concentration by adding NaCl/KCl stock up to 150 mM, and add the second enzyme.
            <br>3. <strong>Intermediate Column Clean-Up:</strong> If reaction conditions are completely incompatible (e.g., different cofactors or incubation temperatures), purify the DNA over a silica spin column between the two sequential digests.
          </div>
        </div>

        <div class="faq-item">
          <div class="faq-q">Q2: Why do restriction enzymes require $\text{Mg}^{2+}$ but not ATP?</div>
          <div class="faq-a">
            Type II restriction endonucleases cleave pre-existing high-energy phosphodiester backbones; phosphodiester hydrolysis is a thermodynamically favorable exergonic reaction ($\Delta G^\circ < 0$) that does not require input of metabolic energy from ATP. The divalent magnesium cation ($\text{Mg}^{2+}$) acts as a Lewis acid catalyst: it coordinates the negatively charged non-bridging oxygen atoms of the scissile phosphate group and activates a water molecule into a nucleophilic hydroxide ion ($-\text{OH}$) for attack.
          </div>
        </div>

        <div class="faq-item">
          <div class="faq-q">Q3: What is the biological function of bacterial Dam and Dcm methyltransferases?</div>
          <div class="faq-a">
            Bacteria protect their own chromosome from self-cleavage by expressing paired sequence-specific methyltransferases. <strong>Dam methylase</strong> transfers a methyl group from S-adenosylmethionine to the N6 position of adenine in <code>5'-GATC-3'</code> sequences. <strong>Dcm methylase</strong> methylates the internal cytosine at C5 in <code>5'-CCWGG-3'</code> (where W is A or T). When a restriction enzyme's recognition site overlaps with a methylated motif (e.g., *ClaI*, *BclI*, or *MboI*), cleavage is completely inhibited.
          </div>
        </div>
      </section>

      <!-- SECTION 9: REFERENCES -->
      <section id="sec-references" class="content-section">
        <h2><span style="color:var(--color-primary);">9.</span> Peer-Reviewed Academic Literature &amp; Authoritative Sources</h2>
        <ul class="ref-list">
          <li><strong>Roberts, R. J. (1976).</strong> Restriction endonucleases. <em>CRC Critical Reviews in Biochemistry</em>, 4(2), 123–164. PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/795607/" target="_blank" rel="noopener noreferrer">795607</a>. DOI: 10.3109/10409237609102556.</li>
          <li><strong>Pingoud, A., &amp; Jeltsch, A. (2001).</strong> Structure and function of type II restriction endonucleases. <em>Nucleic Acids Research</em>, 29(18), 3705–3727. PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/11557805/" target="_blank" rel="noopener noreferrer">11557805</a>. DOI: 10.1093/nar/29.18.3705.</li>
          <li><strong>Wei, H., et al. (2008).</strong> The fidelity index provides a systematic approach to define the specificity and star activity of restriction endonucleases. <em>Nucleic Acids Research</em>, 36(9), e50. PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/18385237/" target="_blank" rel="noopener noreferrer">18385237</a>. DOI: 10.1093/nar/gkn182.</li>
          <li><strong>Sambrook, J., &amp; Russell, D. W. (2001).</strong> <em>Molecular Cloning: A Laboratory Manual</em> (3rd ed.). Cold Spring Harbor Laboratory Press. ISBN: 978-0879695774.</li>
        </ul>
      </section>

    </article>
  </div>

  <!-- Footer -->
  <footer class="page-footer">
    <div class="footer-links">
      <a href="/">Home</a>
      <a href="/library">Learning Library</a>
      <a href="/library/crispr-cas9">CRISPR-Cas9 Guide</a>
      <a href="/library/pcr">PCR Guide</a>
      <a href="/resources">Resources</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
      <a href="/privacy">Privacy</a>
      <a href="/terms">Terms</a>
    </div>
    <p>&copy; 2026 BioBuddy. Academic Biotechnology &amp; Life Sciences Platform. All rights reserved.</p>
  </footer>

  <script>
    function toggleTheme() {
      var current = document.documentElement.getAttribute('data-theme') || 'light';
      var next = current === 'light' ? 'night' : (current === 'night' ? 'study' : 'light');
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('biobuddy_theme', next);
      localStorage.setItem('biobuddy_academic_theme', next);
    }
  </script>

</body>
</html>
`;

fs.writeFileSync('C:/Users/ACER/BioBuddy/library/restriction-digestion.html', restrictionHtml, 'utf8');
console.log('Successfully written library/restriction-digestion.html, size:', restrictionHtml.length);
