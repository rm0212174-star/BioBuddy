const fs = require('fs');
const path = require('path');

const repoDir = 'C:\\Users\\ACER\\BioBuddy';

// 1. UPDATE js/app.js
console.log('1. Updating js/app.js...');
const appJsPath = path.join(repoDir, 'js/app.js');
let appJs = fs.readFileSync(appJsPath, 'utf8');

// Replace in navLinks.forEach
const oldNavBlock = `      // Standalone Multi-Page HTML Routes
      if (
        target === 'about' || target === 'about-us' || href === '/about' || href.endsWith('/about') ||
        target === 'library' || target === 'learning-library' || href === '/library' || href.endsWith('/library') || href.startsWith('/library/') ||
        target === 'resources' || target === 'learning-resources' || href === '/resources' || href.endsWith('/resources') ||
        target === 'contact' || target === 'contact-us' || href === '/contact' || href.endsWith('/contact')
      ) {
        e.preventDefault();
        closeMobileSidebar();
        const dest = href || (
          target === 'about' ? '/about' :
          target === 'library' ? '/library' :
          target === 'resources' ? '/resources' :
          target === 'contact' ? '/contact' : '/'
        );
        window.location.assign(dest);
        return;
      }`;

const newNavBlock = `      // Standalone Multi-Page HTML Routes
      if (
        target === 'about' || target === 'about-us' || href === '/about' || href.endsWith('/about') ||
        target === 'library' || target === 'learning-library' || href === '/library' || href.endsWith('/library') || href.startsWith('/library/') ||
        target === 'resources' || target === 'learning-resources' || href === '/resources' || href.endsWith('/resources') ||
        target === 'contact' || target === 'contact-us' || href === '/contact' || href.endsWith('/contact')
      ) {
        closeMobileSidebar();
        e.stopPropagation();
        const dest = (
          (target === 'about' || href.includes('/about')) ? '/about' :
          (target === 'library' || href.includes('/library')) ? '/library' :
          (target === 'resources' || href.includes('/resources')) ? '/resources' :
          (target === 'contact' || href.includes('/contact')) ? '/contact' : href || '/'
        );
        if (!href || href.startsWith('#')) {
          e.preventDefault();
          window.location.assign(dest);
        }
        return;
      }`;

const normalizedAppJs = appJs.replace(/\r\n/g, '\n');
const normalizedOldNavBlock = oldNavBlock.replace(/\r\n/g, '\n');
const normalizedNewNavBlock = newNavBlock.replace(/\r\n/g, '\n');

if (normalizedAppJs.includes(normalizedOldNavBlock)) {
  console.log('  Found oldNavBlock in js/app.js. Replacing...');
  appJs = normalizedAppJs.replace(normalizedOldNavBlock, normalizedNewNavBlock);
} else {
  console.log('  WARNING: oldNavBlock not matched in js/app.js!');
}

// Replace in document delegated click handler
const oldDocBlock = `    if (dest === 'contact' || dest === 'contact-us' || dest === 'contactus') {
      e.preventDefault();
      closeMobileSidebar();
      window.location.assign('/contact');
      return;
    }

    if (dest === 'about' || dest === 'about-us') {
      e.preventDefault();
      closeMobileSidebar();
      window.location.assign('/about');
      return;
    }

    if (dest === 'library' || dest === 'learning-library') {
      e.preventDefault();
      closeMobileSidebar();
      window.location.assign('/library');
      return;
    }

    if (dest === 'resources' || dest === 'learning-resources') {
      e.preventDefault();
      closeMobileSidebar();
      window.location.assign('/resources');
      return;
    }`;

const newDocBlock = `    if (
      dest === 'about' || dest === 'about-us' ||
      dest === 'library' || dest === 'learning-library' ||
      dest === 'resources' || dest === 'learning-resources' ||
      dest === 'contact' || dest === 'contact-us' || dest === 'contactus'
    ) {
      closeMobileSidebar();
      const href = trigger.getAttribute('href');
      if (trigger.tagName === 'A' && href && !href.startsWith('#')) {
        return;
      }
      e.preventDefault();
      const url = (
        (dest === 'about' || dest === 'about-us') ? '/about' :
        (dest === 'library' || dest === 'learning-library') ? '/library' :
        (dest === 'resources' || dest === 'learning-resources') ? '/resources' : '/contact'
      );
      window.location.assign(url);
      return;
    }`;

const normalizedOldDocBlock = oldDocBlock.replace(/\r\n/g, '\n');
const normalizedNewDocBlock = newDocBlock.replace(/\r\n/g, '\n');

if (appJs.includes(normalizedOldDocBlock)) {
  console.log('  Found oldDocBlock in js/app.js. Replacing...');
  appJs = appJs.replace(normalizedOldDocBlock, normalizedNewDocBlock);
} else {
  console.log('  WARNING: oldDocBlock not matched in js/app.js!');
}

fs.writeFileSync(appJsPath, appJs, 'utf8');
console.log('  ✅ js/app.js updated successfully.');

// 2. UPDATE index.html
console.log('\n2. Updating index.html...');
const indexHtmlPath = path.join(repoDir, 'index.html');
let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8').replace(/\r\n/g, '\n');

// Wrap About, Library, Resources in clean dedicated nav section in sidebar
const oldSidebarSection = `            <li class="nav-item">
              <a href="#profile" class="nav-link" data-nav="profile">
                <span class="nav-icon" data-lucide="user" aria-hidden="true"></span>
                <span class="nav-label">Student Profile</span>
              </a>
            </li>
            <li class="nav-item">
              <a href="/about" class="nav-link" id="sidebarAboutLink" data-nav="about" title="BioBuddy Mission, Pedagogical Philosophy & Leadership">
                <span class="nav-icon" data-lucide="info" aria-hidden="true"></span>
                <span class="nav-label">About BioBuddy</span>
                <span class="nav-badge" style="background:#e0f2fe; color:#0369a1;">Mission</span>
              </a>
            </li>
            <li class="nav-item">
              <a href="/library" class="nav-link" id="sidebarLibraryLink" data-nav="library" title="Biotechnology Learning Library & Technical Guides">
                <span class="nav-icon" data-lucide="book-open-check" aria-hidden="true"></span>
                <span class="nav-label">Learning Library</span>
                <span class="nav-badge" style="background:#ccfbf1; color:#0f766e;">6 Guides</span>
              </a>
            </li>
            <li class="nav-item">
              <a href="/resources" class="nav-link" id="sidebarResourcesLink" data-nav="resources" title="Biotechnology Study Notes, Protocols & Glossaries">
                <span class="nav-icon" data-lucide="book-marked" aria-hidden="true"></span>
                <span class="nav-label">Learning Resources</span>
                <span class="nav-badge" style="background:#dcfce7; color:#15803d;">Guides</span>
              </a>
            </li>
            <li class="nav-item">
              <a href="/contact" class="nav-link" id="sidebarContactLink" data-nav="contact" title="Questions, feedback, or support? Contact the BioBuddy team">
                <span class="nav-icon" data-lucide="mail" aria-hidden="true"></span>
                <span class="nav-label">Contact Us</span>
                <span class="nav-badge" style="background:var(--color-primary-subtle); color:var(--color-primary);">Support</span>
              </a>
            </li>
            <li class="nav-item" id="sidebarInstallItem" style="display: none;">
              <button type="button" class="nav-link sidebar-install-btn" id="sidebarInstallBtn" aria-label="Install BioBuddy App">
                <span class="nav-icon" data-lucide="download" aria-hidden="true"></span>
                <span class="nav-label">Install App</span>
                <span class="nav-badge nav-badge-pwa" id="sidebarInstallBadge">App</span>
              </button>
            </li>
          </ul>
        </div>`;

const newSidebarSection = `            <li class="nav-item">
              <a href="#profile" class="nav-link" data-nav="profile">
                <span class="nav-icon" data-lucide="user" aria-hidden="true"></span>
                <span class="nav-label">Student Profile</span>
              </a>
            </li>
          </ul>
        </div>

        <!-- Academic Knowledge & Platform Information Section -->
        <div class="nav-section">
          <div class="nav-section-label">Academic Library &amp; Info</div>
          <ul class="nav-list">
            <li class="nav-item">
              <a href="/about" class="nav-link" id="sidebarAboutLink" data-nav="about" title="BioBuddy Mission, Pedagogical Philosophy & Leadership">
                <span class="nav-icon" data-lucide="info" aria-hidden="true"></span>
                <span class="nav-label">About BioBuddy</span>
                <span class="nav-badge" style="background:#e0f2fe; color:#0369a1;">Mission</span>
              </a>
            </li>
            <li class="nav-item">
              <a href="/library" class="nav-link" id="sidebarLibraryLink" data-nav="library" title="Biotechnology Learning Library & Technical Guides">
                <span class="nav-icon" data-lucide="book-open-check" aria-hidden="true"></span>
                <span class="nav-label">Learning Library</span>
                <span class="nav-badge" style="background:#ccfbf1; color:#0f766e;">6 Guides</span>
              </a>
            </li>
            <li class="nav-item">
              <a href="/resources" class="nav-link" id="sidebarResourcesLink" data-nav="resources" title="Biotechnology Study Notes, Protocols & Glossaries">
                <span class="nav-icon" data-lucide="book-marked" aria-hidden="true"></span>
                <span class="nav-label">Learning Resources</span>
                <span class="nav-badge" style="background:#dcfce7; color:#15803d;">Guides</span>
              </a>
            </li>
            <li class="nav-item">
              <a href="/contact" class="nav-link" id="sidebarContactLink" data-nav="contact" title="Questions, feedback, or support? Contact the BioBuddy team">
                <span class="nav-icon" data-lucide="mail" aria-hidden="true"></span>
                <span class="nav-label">Contact Us</span>
                <span class="nav-badge" style="background:var(--color-primary-subtle); color:var(--color-primary);">Support</span>
              </a>
            </li>
            <li class="nav-item" id="sidebarInstallItem" style="display: none;">
              <button type="button" class="nav-link sidebar-install-btn" id="sidebarInstallBtn" aria-label="Install BioBuddy App">
                <span class="nav-icon" data-lucide="download" aria-hidden="true"></span>
                <span class="nav-label">Install App</span>
                <span class="nav-badge nav-badge-pwa" id="sidebarInstallBadge">App</span>
              </button>
            </li>
          </ul>
        </div>`;

if (indexHtml.includes(oldSidebarSection)) {
  console.log('  Found oldSidebarSection in index.html. Replacing...');
  indexHtml = indexHtml.replace(oldSidebarSection, newSidebarSection);
} else {
  console.log('  WARNING: oldSidebarSection not found in index.html!');
}

// Add desktop topbar quick links
const oldBreadcrumbEnd = `            <span class="breadcrumb-separator" aria-hidden="true">/</span>
            <span class="breadcrumb-item active" id="breadcrumbCurrent">Dashboard</span>
          </div>
        </div>`;

const newBreadcrumbEnd = `            <span class="breadcrumb-separator" aria-hidden="true">/</span>
            <span class="breadcrumb-item active" id="breadcrumbCurrent">Dashboard</span>
          </div>

          <!-- Topbar Desktop Quick Nav Pills -->
          <nav class="topbar-quick-links" aria-label="Academic Hub Quick Links">
            <a href="/library" class="topbar-quick-link" id="topbarLibraryLink" title="Biotechnology Learning Library & Technical Guides">
              <i data-lucide="book-open-check"></i>
              <span>Library</span>
            </a>
            <a href="/resources" class="topbar-quick-link" id="topbarResourcesLink" title="Biotechnology Study Notes, Protocols & Glossaries">
              <i data-lucide="book-marked"></i>
              <span>Resources</span>
            </a>
            <a href="/about" class="topbar-quick-link" id="topbarAboutLink" title="About BioBuddy Mission & Pedagogy">
              <i data-lucide="info"></i>
              <span>About</span>
            </a>
          </nav>
        </div>`;

if (indexHtml.includes(oldBreadcrumbEnd)) {
  console.log('  Found oldBreadcrumbEnd in index.html. Adding topbar quick nav...');
  indexHtml = indexHtml.replace(oldBreadcrumbEnd, newBreadcrumbEnd);
} else {
  console.log('  WARNING: oldBreadcrumbEnd not found in index.html!');
}

fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');
console.log('  ✅ index.html updated successfully.');

// 3. UPDATE css/style.css FOR TOPBAR QUICK LINKS & SIDEBAR SMOOTH SCROLLING
console.log('\n3. Updating css/style.css...');
const cssPath = path.join(repoDir, 'css/style.css');
let css = fs.readFileSync(cssPath, 'utf8');

const topbarQuickLinksCss = `
/* Topbar Desktop Quick Nav Pills */
.topbar-quick-links {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-left: 1.25rem;
}

@media (max-width: 860px) {
  .topbar-quick-links {
    display: none !important;
  }
}

.topbar-quick-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.75rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-secondary);
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-full);
  text-decoration: none;
  transition: all var(--transition-fast);
}

.topbar-quick-link:hover {
  color: var(--color-primary);
  border-color: var(--color-primary-border);
  background: var(--color-primary-light);
  transform: translateY(-1px);
}

.topbar-quick-link svg,
.topbar-quick-link i {
  width: 14px;
  height: 14px;
}
`;

if (!css.includes('.topbar-quick-links')) {
  css += '\n' + topbarQuickLinksCss;
  fs.writeFileSync(cssPath, css, 'utf8');
  console.log('  ✅ css/style.css updated with .topbar-quick-links styling.');
} else {
  console.log('  .topbar-quick-links already in css/style.css.');
}

console.log('\n🎉 ALL UPDATES APPLIED CLEANLY!');
