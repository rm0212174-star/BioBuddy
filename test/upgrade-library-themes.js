const fs = require('fs');
const path = require('path');

const libraryDir = path.join(__dirname, '../library');
const files = fs.readdirSync(libraryDir).filter(f => f.endsWith('.html') && f !== 'index.html');

console.log('Upgrading theme architecture across all 12 library articles...');

files.forEach(filename => {
  const filePath = path.join(libraryDir, filename);
  let html = fs.readFileSync(filePath, 'utf8');

  // 1. Ensure theme-engine.js and theme.css in <head>
  if (!html.includes('theme-engine.js')) {
    // Replace early script if present, or add before first <style> or </head>
    const earlyScriptRegex = /<script>\s*\(function\(\)\s*\{\s*try\s*\{\s*var t = localStorage\.getItem\('biobuddy_theme'\)[\s\S]*?<\/script>/;
    if (earlyScriptRegex.test(html)) {
      html = html.replace(earlyScriptRegex, `<!-- Central Theme Engine & Stylesheet -->\n  <script src="/js/theme-engine.js?v=1.0.0"></script>\n  <link rel="stylesheet" href="/css/theme.css?v=1.0.0">`);
    } else {
      html = html.replace('</head>', `  <!-- Central Theme Engine & Stylesheet -->\n  <script src="/js/theme-engine.js?v=1.0.0"></script>\n  <link rel="stylesheet" href="/css/theme.css?v=1.0.0">\n</head>`);
    }
  }

  // 2. Standardize theme tokens in CSS
  // Replace [data-theme="study"] block
  const studyRegex = /\[data-theme=["']study["']\]\s*\{[^}]+\}/;
  const standardStudyCss = `[data-theme="study"], .study-theme {
    color-scheme: light;
    --bg-app: #FAF7F2;
    --bg-surface: #FFFDF9;
    --bg-subtle: #F3ECE2;
    --bg-card: #FFFDF9;
    --text-main: #2C2420;
    --text-secondary: #4D423D;
    --text-muted: #786B63;
    --border-color: #E5DCD2;
    --border-strong: #D5C8BA;
    --color-primary: #8A5836;
    --color-primary-hover: #734526;
    --color-primary-light: #F6ECDF;
    --color-primary-subtle: #EDDCC8;
    --color-primary-border: #DEC7AB;
  }`;
  if (studyRegex.test(html)) {
    html = html.replace(studyRegex, standardStudyCss);
  }

  // Replace [data-theme="night"] block
  const nightRegex = /\[data-theme=["']night["']\]\s*\{[^}]+\}/;
  const standardNightCss = `[data-theme="night"], [data-theme="dark"], .night-theme, .dark-theme {
    color-scheme: dark;
    --bg-app: #0F172A;
    --bg-surface: #1E293B;
    --bg-subtle: #172033;
    --bg-card: #1E293B;
    --text-main: #F8FAFC;
    --text-secondary: #CBD5E1;
    --text-muted: #94A3B8;
    --border-color: #334155;
    --border-strong: #475569;
    --color-primary: #14B8A6;
    --color-primary-hover: #2dd4bf;
    --color-primary-light: rgba(20, 184, 166, 0.12);
    --color-primary-subtle: rgba(20, 184, 166, 0.2);
    --color-primary-border: #0f766e;
  }`;
  if (nightRegex.test(html)) {
    html = html.replace(nightRegex, standardNightCss);
  }

  // 3. Standardize header theme buttons
  // If toggle button is present
  const toggleBtnRegex = /<button type="button" class="theme-toggle-btn"[\s\S]*?<\/button>/;
  const standardGroup = `<div class="theme-toggle-group" role="group" aria-label="Theme Selector">
          <button type="button" class="theme-pill-btn" data-set-theme="light">Light</button>
          <button type="button" class="theme-pill-btn" data-set-theme="study">Study</button>
          <button type="button" class="theme-pill-btn" data-set-theme="night">Dark</button>
        </div>`;
  if (toggleBtnRegex.test(html)) {
    html = html.replace(toggleBtnRegex, standardGroup);
  }

  // If pill group with old data-theme or Night text is present
  const oldPillGroupRegex = /<div class="theme-toggle-group"[\s\S]*?<\/div>/;
  if (oldPillGroupRegex.test(html)) {
    html = html.replace(oldPillGroupRegex, standardGroup);
  }

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`  ✅ Upgraded: ${filename}`);
});

console.log('All 12 library articles upgraded successfully.');
