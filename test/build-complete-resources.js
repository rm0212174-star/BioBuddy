const fs = require('fs');

const originalHtml = fs.readFileSync('resources.html', 'utf8');

// Extract head, meta, style, and navigation headers up to main tag
const headerPart = originalHtml.slice(0, originalHtml.indexOf('<main class="resources-card" role="main">'));

// Extra CSS styles for the new sections
const extraStyles = `
  .exam-box {
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-left: 5px solid #8b5cf6;
    border-radius: var(--radius-md);
    padding: 1.5rem 1.75rem;
    margin: 1.5rem 0;
    box-shadow: var(--shadow-sm);
  }
  .exam-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.75rem;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .exam-title {
    font-size: 1.05rem;
    font-weight: 800;
    color: #6d28d9;
    margin: 0;
  }
  .exam-tag {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    background: #f3e8ff;
    color: #7e22ce;
    padding: 0.2rem 0.6rem;
    border-radius: var(--radius-full);
    border: 1px solid #d8b4fe;
  }
  .exam-question {
    font-weight: 600;
    color: var(--text-main);
    margin-bottom: 0.75rem;
    line-height: 1.5;
  }
  .exam-solution {
    background: var(--bg-subtle);
    border-radius: var(--radius-sm);
    padding: 0.85rem 1.15rem;
    font-size: 0.92rem;
    line-height: 1.6;
    border: 1px solid var(--border-color);
  }
  .exam-solution strong { color: #6d28d9; }

  .tool-doc-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.75rem;
    margin: 1.5rem 0;
  }
  .tool-card {
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    padding: 1.75rem;
    box-shadow: var(--shadow-sm);
    border-top: 4px solid var(--color-primary);
  }
  .tool-card h3 {
    margin: 0 0 0.5rem 0;
    font-size: 1.25rem;
    font-weight: 800;
    color: var(--text-main);
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .tool-meta-badge {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    padding: 0.2rem 0.6rem;
    border-radius: var(--radius-full);
    background: var(--color-primary-light);
    color: var(--color-primary);
    border: 1px solid var(--color-primary-border);
    margin-bottom: 0.75rem;
  }
  .tool-io-block {
    background: var(--bg-subtle);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    padding: 1rem 1.25rem;
    margin: 0.75rem 0;
    font-size: 0.9rem;
    font-family: var(--font-family-mono);
    line-height: 1.5;
    overflow-x: auto;
  }
  .tool-label {
    font-family: var(--font-family-sans);
    font-weight: 700;
    font-size: 0.85rem;
    color: var(--text-main);
    margin-bottom: 0.25rem;
    display: block;
  }
  .ref-list {
    margin: 1rem 0 0 1.5rem;
    line-height: 1.8;
    color: var(--text-secondary);
    font-size: 0.92rem;
  }
  .ref-list li { margin-bottom: 0.4rem; }
  .ref-list strong { color: var(--text-main); }
`;

let customHead = headerPart;
if (!customHead.includes('.exam-box')) {
  customHead = customHead.replace('</style>', extraStyles + '\n</style>');
}

console.log('customHead prepared.');
fs.writeFileSync('test/temp_head.html', customHead, 'utf8');
