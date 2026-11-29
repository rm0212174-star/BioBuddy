const fs = require('fs');

const enzymeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, viewport-fit=cover">
  <title>Lineweaver-Burk Plot &amp; Enzyme Kinetics: Derivation, Linear Regression &amp; Worked Examples — BioBuddy Library</title>
  <meta name="description" content="Master enzyme kinetics: Michaelis-Menten derivation, Lineweaver-Burk double reciprocal transformation, competitive and non-competitive inhibition slopes, and worked Km/Vmax calculations.">
  <link rel="canonical" href="https://biobuddy-2wq3.onrender.com/library/enzyme-kinetics">
  <meta name="google-site-verification" content="ptEqV2XjDyPi0CwomLHil5wDz0BRNoJFl5aVBOb7fuk">
  
  <!-- Open Graph -->
  <meta property="og:title" content="Lineweaver-Burk Plot &amp; Enzyme Kinetics: Derivation &amp; Worked Examples — BioBuddy">
  <meta property="og:description" content="Rigorous mathematical and biochemical guide to Michaelis-Menten kinetics, Lineweaver-Burk transformations, and enzyme inhibition mechanisms.">
  <meta property="og:url" content="https://biobuddy-2wq3.onrender.com/library/enzyme-kinetics">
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
        "headline": "Lineweaver-Burk Plot and Enzyme Kinetics: Derivation, Linear Regression, and Worked Examples",
        "description": "Comprehensive academic study guide on enzyme kinetics covering Briggs-Haldane steady-state derivation, Lineweaver-Burk double reciprocal transformation, competitive vs non-competitive inhibition, and worked Km/Vmax determinations.",
        "url": "https://biobuddy-2wq3.onrender.com/library/enzyme-kinetics",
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
        "educationalLevel": "University undergraduate, postgraduate, and CSIR NET / GATE XL biochemistry scholars",
        "about": [
          { "@type": "Thing", "name": "Enzyme Kinetics" },
          { "@type": "Thing", "name": "Michaelis-Menten Equation" },
          { "@type": "Thing", "name": "Lineweaver-Burk Plot" },
          { "@type": "Thing", "name": "Enzyme Inhibition" }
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
            "name": "Lineweaver-Burk & Enzyme Kinetics",
            "item": "https://biobuddy-2wq3.onrender.com/library/enzyme-kinetics"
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
      <span style="color:var(--text-main); font-weight:600;">Lineweaver-Burk &amp; Enzyme Kinetics</span>
    </nav>

    <article class="article-card" role="main">

      <div class="meta-badge-row">
        <span class="meta-badge">Biochemical Kinetics</span>
        <span class="meta-badge" style="background:var(--color-accent-light); color:var(--color-accent); border-color:var(--color-accent-subtle);">Mathematical Enzymology</span>
        <span class="meta-badge" style="background:#fef3c7; color:#b45309; border-color:#fde68a;">Linear Regression</span>
      </div>

      <h1 class="article-title">Lineweaver-Burk Plot &amp; Enzyme Kinetics: Derivation, Linear Regression &amp; Worked Examples</h1>
      
      <p class="lead-summary">
        A rigorous mathematical and biochemical treatise on single-substrate enzyme kinetics: from Briggs-Haldane steady-state derivation to double-reciprocal Lineweaver-Burk transformations, diagnostic inhibition slope shifts, and worked numerical determination of $K_m$, $V_{max}$, $k_{cat}$, and catalytic efficiency.
      </p>

      <!-- Featured Snippet Direct Answer Box -->
      <div class="featured-snippet-box">
        <div class="snippet-title">
          <span>⚡</span> Quick Reference: What is a Lineweaver-Burk Plot?
        </div>
        <div class="snippet-content">
          A <strong>Lineweaver-Burk Plot (Double-Reciprocal Plot)</strong> is a linear transformation of the hyperbolic Michaelis-Menten enzyme kinetics equation:
          $$\frac{1}{v} = \left(\frac{K_m}{V_{max}}\right) \frac{1}{[S]} + \frac{1}{V_{max}}$$
          By plotting reciprocal reaction velocity ($1/v$) on the $y$-axis against reciprocal substrate concentration ($1/[S]$) on the $x$-axis, kinetic constants are directly extracted:
          <br>&bull; <strong>$y$-intercept:</strong> $= \frac{1}{V_{max}}$
          <br>&bull; <strong>$x$-intercept:</strong> $= -\frac{1}{K_m}$
          <br>&bull; <strong>Slope ($m$):</strong> $= \frac{K_m}{V_{max}}$
        </div>
      </div>

      <!-- Table of Contents -->
      <nav class="toc-box" aria-label="Table of Contents">
        <div class="toc-title">Table of Contents</div>
        <ul class="toc-list">
          <li><a href="#sec-objectives">1. Learning Objectives</a></li>
          <li><a href="#sec-derivation">2. Mathematical Derivation: Michaelis-Menten to Lineweaver-Burk</a></li>
          <li><a href="#sec-inhibition">3. Enzyme Inhibition Patterns on Double-Reciprocal Axes</a></li>
          <li><a href="#sec-diagram">4. Comparative Lineweaver-Burk Coordinate Diagram</a></li>
          <li><a href="#sec-worked">5. Step-by-Step Worked Numerical Calculation</a></li>
          <li><a href="#sec-kcat">6. Turnover Number ($k_{cat}$) &amp; Catalytic Perfection</a></li>
          <li><a href="#sec-troubleshooting">7. Mathematical Limitations &amp; Error Amplification</a></li>
          <li><a href="#sec-faq">8. Frequently Asked Examination Questions</a></li>
          <li><a href="#sec-references">9. Peer-Reviewed Academic Citations</a></li>
        </ul>
      </nav>

      <!-- SECTION 1: OBJECTIVES -->
      <section id="sec-objectives" class="content-section">
        <h2><span style="color:var(--color-primary);">1.</span> Core Learning Objectives</h2>
        <div class="objectives-card">
          <p>Upon mastering this treatise, students and life sciences researchers will be able to:</p>
          <ul>
            <li><strong>Derive the Kinetic Model:</strong> Reconstruct the Briggs-Haldane steady-state assumption to derive $v = \frac{V_{max}[S]}{K_m + [S]}$ from fundamental mass action equations.</li>
            <li><strong>Execute Reciprocal Transformations:</strong> Linearize hyperbolic data into $y = mx + c$ coordinates and extract exact $K_m$ and $V_{max}$ values using least-squares linear regression.</li>
            <li><strong>Discriminate Inhibition Modalities:</strong> Diagnose competitive, uncompetitive, and non-competitive enzyme inhibition mechanisms from characteristic slope and intercept shifts.</li>
            <li><strong>Calculate Catalytic Parameters:</strong> Derive turnover number ($k_{cat}$) and determine catalytic efficiency ($k_{cat}/K_m$) relative to the aqueous diffusion limit ($10^8 - 10^9\text{ M}^{-1}\text{s}^{-1}$).</li>
            <li><strong>Mitigate Statistical Distortion:</strong> Recognize reciprocal weighting errors at low substrate concentrations and leverage non-linear regression using BioBuddy's Graph Studio.</li>
          </ul>
        </div>
      </section>

      <!-- SECTION 2: DERIVATION -->
      <section id="sec-derivation" class="content-section">
        <h2><span style="color:var(--color-primary);">2.</span> Mathematical Derivation: Michaelis-Menten to Lineweaver-Burk</h2>
        <p>Consider the classic single-substrate uninhibited catalytic scheme:</p>
        $$E + S \\underset{k_{-1}}{\overset{k_1}{\\rightleftharpoons}} ES \\xrightarrow{k_2} E + P$$
        <p>
          where $E$ is free enzyme, $S$ is substrate, $ES$ is enzyme-substrate complex, and $P$ is reaction product. $k_1$ is the bimolecular association rate constant, $k_{-1}$ is unimolecular dissociation, and $k_2$ ($k_{cat}$) is the catalytic turnover rate constant.
        </p>

        <div class="formula-card">
          <div class="formula-card-title">1. The Briggs-Haldane Steady-State Assumption (1925)</div>
          <p>
            During initial velocity ($v_0$) conditions, the concentration of the intermediate complex $[ES]$ remains approximately constant because its rate of formation equals its rate of breakdown:
          </p>
          $$\frac{d[ES]}{dt} = k_1 [E][S] - (k_{-1} + k_2)[ES] = 0$$
          $$k_1 [E][S] = (k_{-1} + k_2)[ES]$$
          $$\frac{[E][S]}{[ES]} = \frac{k_{-1} + k_2}{k_1} \equiv K_m \quad \text{(The Michaelis Constant)}$$
        </div>

        <p>
          By conservation of mass, total enzyme concentration $[E]_t = [E] + [ES] \implies [E] = [E]_t - [ES]$. Substituting $[E]$ into the steady-state equation gives:
        </p>
        $$\frac{([E]_t - [ES])[S]}{[ES]} = K_m \implies ([E]_t - [ES])[S] = K_m [ES]$$
        $$[E]_t [S] - [ES][S] = K_m [ES] \implies [E]_t [S] = [ES](K_m + [S])$$
        $$[ES] = \frac{[E]_t [S]}{K_m + [S]}$$
        <p>
          The initial velocity of product formation is $v = k_2 [ES]$. When all enzyme active sites are saturated with substrate ($[ES] = [E]_t$), the reaction attains maximum theoretical velocity $V_{max} = k_2 [E]_t$. Substituting $V_{max}$ yields the <strong>Michaelis-Menten Equation (1913)</strong>:
        </p>
        $$v = \frac{V_{max} [S]}{K_m + [S]}$$

        <div class="formula-card" style="border-left-color:var(--color-accent);">
          <div class="formula-card-title" style="color:var(--color-accent);">2. Lineweaver &amp; Burk Double-Reciprocal Transformation (1934)</div>
          <p>Taking the mathematical reciprocal of both sides:</p>
          $$\frac{1}{v} = \frac{K_m + [S]}{V_{max} [S]} = \frac{K_m}{V_{max} [S]} + \frac{[S]}{V_{max} [S]}$$
          $$\mathbf{\frac{1}{v} = \left(\frac{K_m}{V_{max}}\right) \frac{1}{[S]} + \frac{1}{V_{max}}}$$
          <p style="font-size:0.88rem; color:var(--text-muted); margin-top:0.5rem;">
            This corresponds directly to the linear standard equation $y = mx + c$, where $y = \frac{1}{v}$, $x = \frac{1}{[S]}$, slope $m = \frac{K_m}{V_{max}}$, and $y$-intercept $c = \frac{1}{V_{max}}$. Setting $y = 0$ yields $0 = \left(\frac{K_m}{V_{max}}\right) x + \frac{1}{V_{max}} \implies x = -\frac{1}{K_m}$.
          </p>
        </div>
      </section>

      <!-- SECTION 3: INHIBITION MODALITIES -->
      <section id="sec-inhibition" class="content-section">
        <h2><span style="color:var(--color-primary);">3.</span> Enzyme Reversible Inhibition on Double-Reciprocal Axes</h2>
        <p>
          Lineweaver-Burk plots provide immediate visual diagnostics to distinguish competitive, uncompetitive, and non-competitive enzyme inhibitors based on the pivot point of the plotted lines:
        </p>

        <div class="table-responsive">
          <table class="academic-table">
            <thead>
              <tr>
                <th>Inhibition Type</th>
                <th>Inhibitor Binding Target</th>
                <th>Apparent $K_m$ ($K_m'$)</th>
                <th>Apparent $V_{max}$ ($V_{max}'$)</th>
                <th>Lineweaver-Burk Intersection Point</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Competitive</strong></td>
                <td>Binds exclusively to free enzyme ($E$) at catalytic active site. Directly competes with substrate.</td>
                <td><strong>Increases:</strong><br>$K_m' = \alpha K_m$<br>($\alpha = 1 + [I]/K_I$)</td>
                <td><strong>Unchanged:</strong><br>$V_{max}' = V_{max}$ (Substrate saturation outcompetes inhibitor).</td>
                <td>Lines intersect directly on the <strong>$y$-axis</strong> at $(0, 1/V_{max})$. Slope steepens.</td>
              </tr>
              <tr>
                <td><strong>Uncompetitive</strong></td>
                <td>Binds exclusively to enzyme-substrate complex ($ES$) at allosteric site created upon substrate binding.</td>
                <td><strong>Decreases:</strong><br>$K_m' = K_m / \alpha'$</td>
                <td><strong>Decreases:</strong><br>$V_{max}' = V_{max} / \alpha'$</td>
                <td>Lines are strictly <strong>parallel</strong> ($\text{Slope } m = \frac{K_m}{V_{max}}$ is unchanged). Shifts upward and leftward.</td>
              </tr>
              <tr>
                <td><strong>Non-Competitive (Pure)</strong></td>
                <td>Binds with identical affinity ($K_I = K_I'$) to both free enzyme ($E$) and complex ($ES$).</td>
                <td><strong>Unchanged:</strong><br>$K_m' = K_m$</td>
                <td><strong>Decreases:</strong><br>$V_{max}' = V_{max} / \alpha$</td>
                <td>Lines intersect directly on the <strong>negative $x$-axis</strong> at $(-1/K_m, 0)$. Slope steepens and $y$-intercept rises.</td>
              </tr>
              <tr>
                <td><strong>Mixed Inhibition</strong></td>
                <td>Binds both $E$ and $ES$, but with unequal affinities ($K_I \neq K_I'$).</td>
                <td><strong>Altered:</strong><br>$K_m' = K_m \frac{\alpha}{\alpha'}$</td>
                <td><strong>Decreases:</strong><br>$V_{max}' = V_{max} / \alpha'$</td>
                <td>Lines intersect in the second quadrant (above negative $x$-axis) or third quadrant.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- SECTION 4: DIAGRAM -->
      <section id="sec-diagram" class="content-section">
        <h2><span style="color:var(--color-primary);">4.</span> Diagnostic Lineweaver-Burk Coordinate Diagram</h2>
        <p>A comparative geometric visualization contrasting uninhibited enzyme kinetics with competitive, non-competitive, and uncompetitive inhibition profiles:</p>

        <div style="background:var(--bg-subtle); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.5rem; text-align:center; margin:1.5rem 0;">
          <svg viewBox="0 0 760 360" style="max-width:100%; height:auto;" aria-label="Lineweaver-Burk enzyme inhibition coordinate plot" role="img">
            <title>Lineweaver-Burk Plots: Competitive, Non-Competitive and Uncompetitive Inhibition</title>
            <desc>Coordinate graph displaying reciprocal velocity versus reciprocal substrate concentration with intersecting uninhibited, competitive, non-competitive, and uncompetitive lines.</desc>

            <!-- Coordinate Axes -->
            <line x1="60" y1="280" x2="720" y2="280" stroke="var(--border-strong)" stroke-width="2" />
            <line x1="300" y1="40" x2="300" y2="330" stroke="var(--border-strong)" stroke-width="2" />

            <!-- Axis Labels -->
            <text x="710" y="305" fill="var(--text-main)" font-family="var(--font-family-sans)" font-weight="700" font-size="13" text-anchor="end">1 / [S] (mM⁻¹)</text>
            <text x="290" y="30" fill="var(--text-main)" font-family="var(--font-family-sans)" font-weight="700" font-size="13" text-anchor="end">1 / v (μmol⁻¹·min)</text>
            <text x="305" y="295" fill="var(--text-muted)" font-family="var(--font-family-mono)" font-size="11">Origin (0,0)</text>

            <!-- 1. Uninhibited Baseline Line (Blue) -->
            <line x1="160" y1="280" x2="680" y2="80" stroke="#0284c7" stroke-width="3" />
            <!-- x-intercept: (160, 280) -> -1/Km -->
            <!-- y-intercept: (300, 226) -> 1/Vmax -->
            <circle cx="160" cy="280" r="5" fill="#0284c7" />
            <text x="145" y="300" fill="#0284c7" font-family="var(--font-family-mono)" font-weight="700" font-size="11" text-anchor="middle">-1/Km</text>
            
            <circle cx="300" cy="226" r="5" fill="#0284c7" />
            <text x="345" y="232" fill="#0284c7" font-family="var(--font-family-mono)" font-weight="700" font-size="11">1/Vmax</text>
            <text x="690" y="80" fill="#0284c7" font-family="var(--font-family-sans)" font-weight="800" font-size="12">Uninhibited</text>

            <!-- 2. Competitive Inhibition Line (Red) -->
            <!-- Same y-intercept (300, 226), steeper slope, x-intercept closer to origin at (220, 280) -->
            <line x1="220" y1="280" x2="650" y2="40" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="6,3" />
            <circle cx="220" cy="280" r="4" fill="#ef4444" />
            <text x="220" y="315" fill="#ef4444" font-family="var(--font-family-mono)" font-weight="700" font-size="10" text-anchor="middle">-1/Km' (Higher Km)</text>
            <text x="660" y="45" fill="#ef4444" font-family="var(--font-family-sans)" font-weight="800" font-size="12">+ Competitive Inhibitor (Same 1/Vmax)</text>

            <!-- 3. Non-Competitive Inhibition Line (Purple) -->
            <!-- Same x-intercept (160, 280), steeper slope, higher y-intercept at (300, 160) -->
            <line x1="160" y1="280" x2="560" y2="40" stroke="#8b5cf6" stroke-width="2.5" />
            <circle cx="300" cy="160" r="4" fill="#8b5cf6" />
            <text x="350" y="165" fill="#8b5cf6" font-family="var(--font-family-mono)" font-weight="700" font-size="11">1/Vmax' (Lower Vmax)</text>
            <text x="570" y="45" fill="#8b5cf6" font-family="var(--font-family-sans)" font-weight="800" font-size="12">+ Non-Competitive (Same -1/Km)</text>

            <!-- 4. Uncompetitive Inhibition Line (Green - Parallel) -->
            <!-- Parallel to Blue, shifted up and left: x-intercept at (110, 280), y-intercept at (300, 175) -->
            <line x1="110" y1="280" x2="630" y2="80" stroke="#10b981" stroke-width="2" stroke-dasharray="4,4" />
            <text x="640" y="95" fill="#10b981" font-family="var(--font-family-sans)" font-weight="800" font-size="12">+ Uncompetitive (Parallel)</text>
          </svg>
          <p style="font-size:0.85rem; color:var(--text-muted); margin-top:0.75rem;">
            <em>Figure 1:</em> Lineweaver-Burk diagnostic coordinate patterns. Competitive inhibitors pivot around the $y$-axis (constant $V_{max}$). Non-competitive inhibitors pivot around the negative $x$-axis (constant $K_m$). Uncompetitive inhibitors produce strictly parallel lines.
          </p>
        </div>
      </section>

      <!-- SECTION 5: WORKED EXAMPLE -->
      <section id="sec-worked" class="content-section">
        <h2><span style="color:var(--color-primary);">5.</span> Step-by-Step Worked Numerical Calculation</h2>

        <div class="worked-box">
          <div class="worked-header">
            <h3 class="worked-title">Complete Worked Problem: Determination of Km and Vmax from Raw Kinetic Data</h3>
            <span class="worked-tag">Biochemistry Problem</span>
          </div>
          <p>
            An investigator evaluates recombinant beta-galactosidase activity by measuring initial reaction velocities ($v$, $\mu\text{mol/min}$) at six distinct lactose substrate concentrations ($[S]$, mM). Calculate the Lineweaver-Burk linear regression parameters ($y = mx + c$), and determine the exact values of $V_{max}$ and $K_m$.
          </p>
          
          <div class="table-responsive" style="margin:1rem 0;">
            <table class="academic-table">
              <thead>
                <tr>
                  <th>Point ($i$)</th>
                  <th>Substrate $[S]$ (mM)</th>
                  <th>Initial Velocity $v$ ($\mu\text{mol/min}$)</th>
                  <th>Reciprocal $x = 1/[S]$ ($\text{mM}^{-1}$)</th>
                  <th>Reciprocal $y = 1/v$ ($(\mu\text{mol/min})^{-1}$)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>1</td><td>0.50</td><td>0.140</td><td><strong>2.000</strong></td><td><strong>7.143</strong></td></tr>
                <tr><td>2</td><td>1.00</td><td>0.220</td><td><strong>1.000</strong></td><td><strong>4.545</strong></td></tr>
                <tr><td>3</td><td>2.00</td><td>0.320</td><td><strong>0.500</strong></td><td><strong>3.125</strong></td></tr>
                <tr><td>4</td><td>4.00</td><td>0.430</td><td><strong>0.250</strong></td><td><strong>2.326</strong></td></tr>
                <tr><td>5</td><td>8.00</td><td>0.500</td><td><strong>0.125</strong></td><td><strong>2.000</strong></td></tr>
                <tr><td>6</td><td>16.00</td><td>0.550</td><td><strong>0.063</strong></td><td><strong>1.818</strong></td></tr>
              </tbody>
            </table>
          </div>

          <div style="background:var(--bg-subtle); padding:1rem; border-radius:var(--radius-sm); font-size:0.9rem; line-height:1.6; border:1px solid var(--border-color);">
            <strong>Step 1: Compute Least-Squares Linear Regression Parameters:</strong>
            <br>For $N = 6$ data points:
            <br>&bull; $\sum x = 3.938$, $\bar{x} = 0.656\text{ mM}^{-1}$
            <br>&bull; $\sum y = 20.957$, $\bar{y} = 3.493\ (\mu\text{mol/min})^{-1}$
            <br>&bull; $\sum x^2 = 5.347$
            <br>&bull; $\sum xy = 20.892$
            <br>Compute Slope ($m$):
            $$m = \frac{N \sum xy - \sum x \sum y}{N \sum x^2 - (\sum x)^2} = \frac{6(20.892) - (3.938)(20.957)}{6(5.347) - (3.938)^2} = \frac{125.352 - 82.529}{32.082 - 15.508} = \frac{42.823}{16.574} = \mathbf{2.5836\ \text{min}}$$
            Compute $y$-Intercept ($c$):
            $$c = \bar{y} - m \bar{x} = 3.493 - (2.5836 \times 0.656) = 3.493 - 1.695 = \mathbf{1.798\ (\mu\text{mol/min})^{-1}}$$
            Linear Equation: $\mathbf{y = 2.5836 x + 1.798}$ with Pearson $R^2 = 0.9984$.
            <br><br>
            <strong>Step 2: Calculate Maximum Velocity ($V_{max}$):</strong>
            $$c = \frac{1}{V_{max}} \implies V_{max} = \frac{1}{c} = \frac{1}{1.798\ (\mu\text{mol/min})^{-1}} = \mathbf{0.556\ \mu\text{mol/min}}$$
            <strong>Step 3: Calculate Michaelis Constant ($K_m$):</strong>
            $$m = \frac{K_m}{V_{max}} \implies K_m = m \times V_{max} = 2.5836 \times 0.556\text{ mM} = \mathbf{1.437\text{ mM}}$$
            <em>Check via $x$-intercept:</em> $x_{\text{int}} = -\frac{c}{m} = -\frac{1.798}{2.5836} = -0.6959\text{ mM}^{-1}$. Since $x_{\text{int}} = -\frac{1}{K_m}$, $K_m = \frac{1}{0.6959} = \mathbf{1.437\text{ mM}}$. Perfect mathematical concordance.
          </div>
        </div>

        <!-- Tool Banner -->
        <div class="tool-banner">
          <div>
            <div style="font-weight:800; font-size:1.05rem; color:var(--text-main); margin-bottom:0.25rem;">
              Plot Lineweaver-Burk &amp; Michaelis-Menten Curves Interactively
            </div>
            <div style="font-size:0.88rem; color:var(--text-secondary);">
              Input your raw $([S], v)$ laboratory datasets into BioBuddy Graph Studio to generate publication-grade double-reciprocal regression curves automatically.
            </div>
          </div>
          <a href="/" class="tool-btn">Open Graph Studio &rarr;</a>
        </div>
      </section>

      <!-- SECTION 6: KCAT & CATALYTIC EFFICIENCY -->
      <section id="sec-kcat" class="content-section">
        <h2><span style="color:var(--color-primary);">6.</span> Turnover Number ($k_{cat}$) &amp; Catalytic Perfection</h2>
        <p>
          While $K_m$ reflects apparent enzyme-substrate affinity and $V_{max}$ reflects maximal velocity at a given enzyme concentration, neither allows direct comparison between different enzymes or laboratories because $V_{max}$ depends on total enzyme mass $[E]_t$.
        </p>

        <div class="formula-card">
          <div class="formula-card-title">Turnover Number ($k_{cat}$) Formulation</div>
          $$k_{cat} = \frac{V_{max}}{[E]_t}$$
          <p style="font-size:0.88rem; color:var(--text-muted); margin-top:0.4rem;">
            $k_{cat}$ (units: $\text{s}^{-1}$) represents the maximum number of substrate molecules converted to product per active site per unit time when the enzyme is fully saturated.
          </p>
        </div>

        <div class="formula-card" style="border-left-color:var(--color-accent);">
          <div class="formula-card-title" style="color:var(--color-accent);">Catalytic Efficiency ($k_{cat}/K_m$) &amp; The Diffusion Limit</div>
          <p>
            Under physiological cellular conditions, substrate concentrations are rarely saturating ($[S] \ll K_m$). The Michaelis-Menten equation simplifies to:
          </p>
          $$v = \frac{V_{max}[S]}{K_m + [S]} \approx \left(\frac{k_{cat}}{K_m}\right) [E]_t [S]$$
          <p style="font-size:0.88rem; color:var(--text-muted); margin-top:0.4rem;">
            The ratio $\mathbf{k_{cat}/K_m}$ (units: $\text{M}^{-1}\text{s}^{-1}$) is the apparent second-order rate constant for the reaction between free enzyme and free substrate. The upper theoretical ceiling for this parameter is governed by the aqueous diffusion collision limit ($10^8 - 10^9\ \text{M}^{-1}\text{s}^{-1}$). Enzymes operating at this ceiling (such as <strong>Triosephosphate Isomerase</strong>, <strong>Catalase</strong>, and <strong>Carbonic Anhydrase</strong>) have achieved <em>"catalytic perfection"</em>—every encounter with substrate instantaneously yields product.
          </p>
        </div>
      </section>

      <!-- SECTION 7: TROUBLESHOOTING & LIMITATIONS -->
      <section id="sec-troubleshooting" class="content-section">
        <h2><span style="color:var(--color-primary);">7.</span> Mathematical Limitations: Why Double-Reciprocal Plots Distort Error</h2>
        <p>
          Although widely taught for pedagogy, the Lineweaver-Burk plot suffers from a severe statistical flaw: <strong>reciprocal error distortion</strong>.
        </p>
        <div class="table-responsive">
          <table class="academic-table">
            <thead>
              <tr>
                <th>Alternative Kinetic Plot</th>
                <th>Mathematical Equation</th>
                <th>Plotted Axes</th>
                <th>Statistical Advantage / Disadvantage</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Lineweaver-Burk</strong></td>
                <td>$\frac{1}{v} = \frac{K_m}{V_{max}}\frac{1}{[S]} + \frac{1}{V_{max}}$</td>
                <td>$y = 1/v$<br>$x = 1/[S]$</td>
                <td><strong>Disadvantage:</strong> Inverts small experimental errors at low $[S]$ into massive, disproportionate leverage points at the far right of the plot. Violates equal variance assumption (homoscedasticity).</td>
              </tr>
              <tr>
                <td><strong>Eadie-Hofstee</strong></td>
                <td>$v = -K_m \left(\frac{v}{[S]}\right) + V_{max}$</td>
                <td>$y = v$<br>$x = v/[S]$</td>
                <td><strong>Advantage:</strong> Does not compress high-$[S]$ points into a tight cluster. Slope is directly $-K_m$. <strong>Disadvantage:</strong> Velocity appears on both axes, violating independent variable assumptions.</td>
              </tr>
              <tr>
                <td><strong>Hanes-Woolf</strong></td>
                <td>$\frac{[S]}{v} = \frac{1}{V_{max}}[S] + \frac{K_m}{V_{max}}$</td>
                <td>$y = [S]/v$<br>$x = [S]$</td>
                <td><strong>Advantage:</strong> Most accurate linear transformation; least susceptible to error amplification. Slope $= 1/V_{max}$; $y$-intercept $= K_m/V_{max}$.</td>
              </tr>
              <tr>
                <td><strong>Non-Linear Regression (Direct Hyperbolic Fit)</strong></td>
                <td>$v = \frac{V_{max}[S]}{K_m + [S]}$</td>
                <td>$y = v$<br>$x = [S]$</td>
                <td><strong>Gold Standard:</strong> Fits raw data directly using the Gauss-Newton or Levenberg-Marquardt algorithm. Avoids all reciprocal weighting distortions entirely.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- SECTION 8: FAQS -->
      <section id="sec-faq" class="content-section">
        <h2><span style="color:var(--color-primary);">8.</span> Frequently Asked Academic Questions (FAQ)</h2>

        <div class="faq-item">
          <div class="faq-q">Q1: What is the physical biological meaning of $K_m$?</div>
          <div class="faq-a">
            $K_m$ is the substrate concentration at which the reaction velocity proceeds at exactly half of its theoretical maximum ($v = 0.5 V_{max}$). Under classic Michaelis-Menten equilibrium assumptions ($k_{-1} \gg k_2$), $K_m \approx K_d = \frac{k_{-1}}{k_1}$, meaning $K_m$ reflects the inverse affinity of the enzyme for its substrate (a smaller $K_m$ indicates higher binding affinity). However, under Briggs-Haldane steady-state kinetics ($K_m = \frac{k_{-1} + k_2}{k_1}$), $K_m$ is a kinetic parameter influenced by both substrate dissociation and catalytic turnover.
          </div>
        </div>

        <div class="faq-item">
          <div class="faq-q">Q2: Why does a competitive inhibitor not change $V_{max}$?</div>
          <div class="faq-a">
            A competitive inhibitor binds reversibly and mutually exclusively to the free enzyme's active site. Because the substrate and inhibitor compete for the same physical pocket, introducing an infinite or saturating excess of substrate ($[S] \to \infty$) completely overwhelms the inhibitor molecules by mass action. Under saturating substrate conditions, 100% of the enzyme is driven into the active $ES$ state, allowing the reaction to reach its true theoretical $V_{max}$.
          </div>
        </div>

        <div class="faq-item">
          <div class="faq-q">Q3: How does a non-competitive inhibitor alter the Lineweaver-Burk plot?</div>
          <div class="faq-a">
            A non-competitive inhibitor binds with equal affinity to both free enzyme ($E$) and enzyme-substrate complex ($ES$) at an allosteric regulatory site. Because binding $I$ prevents productive catalytic turnover regardless of whether substrate is present, saturating substrate cannot overcome the inhibition. Consequently, $V_{max}$ decreases to $V_{max}/\alpha$, elevating the $y$-intercept ($1/V_{max}$). However, because the inhibitor does not interfere with initial substrate binding at the active site, apparent $K_m$ remains unchanged, causing all lines to intersect exactly at $-1/K_m$ on the negative $x$-axis.
          </div>
        </div>
      </section>

      <!-- SECTION 9: REFERENCES -->
      <section id="sec-references" class="content-section">
        <h2><span style="color:var(--color-primary);">9.</span> Peer-Reviewed Academic Literature &amp; Authoritative Sources</h2>
        <ul class="ref-list">
          <li><strong>Michaelis, L., &amp; Menten, M. L. (1913).</strong> Die Kinetik der Invertinwirkung. <em>Biochemische Zeitschrift</em>, 49, 333–369. Translated by Johnson, K. A., &amp; Goody, R. S. (2011). <em>Biochemistry</em>, 50(39), 8264–8269. PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/21888407/" target="_blank" rel="noopener noreferrer">21888407</a>. DOI: 10.1021/bi201284u.</li>
          <li><strong>Lineweaver, H., &amp; Burk, D. (1934).</strong> The determination of enzyme dissociation constants. <em>Journal of the American Chemical Society</em>, 56(3), 658–666. DOI: 10.1021/ja01318a036.</li>
          <li><strong>Briggs, G. E., &amp; Haldane, J. B. (1925).</strong> A note on the kinetics of enzyme action. <em>Biochemical Journal</em>, 19(2), 338–339. PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/16743508/" target="_blank" rel="noopener noreferrer">16743508</a>. DOI: 10.1042/bj0190338.</li>
          <li><strong>Cornish-Bowden, A. (2012).</strong> <em>Fundamentals of Enzyme Kinetics</em> (4th ed.). Wiley-Blackwell. ISBN: 978-3527330744.</li>
          <li><strong>Nelson, D. L., &amp; Cox, M. M. (2021).</strong> <em>Lehninger Principles of Biochemistry</em> (8th ed.). W. H. Freeman / Macmillan Learning. ISBN: 978-1319228002.</li>
        </ul>
      </section>

    </article>
  </div>

  <!-- Footer -->
  <footer class="page-footer">
    <div class="footer-links">
      <a href="/">Home</a>
      <a href="/library">Learning Library</a>
      <a href="/library/glycolysis">Glycolysis Guide</a>
      <a href="/library/sds-page">SDS-PAGE Guide</a>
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

fs.writeFileSync('C:/Users/ACER/BioBuddy/library/enzyme-kinetics.html', enzymeHtml, 'utf8');
console.log('Successfully written library/enzyme-kinetics.html, size:', enzymeHtml.length);
