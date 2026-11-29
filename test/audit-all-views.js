const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

// Match all app-views
const viewRegex = /<div\s+id="(view-[^"]+)"\s+class="app-view"[^>]*>([\s\S]*?)(?=(?:<div\s+id="view-|\s*<\/main>|\s*<!--\s*==+\s*VIEW:|$))/g;

let match;
const views = [];
while ((match = viewRegex.exec(html)) !== null) {
  const viewId = match[1];
  const viewContent = match[2];
  
  // Find headings
  const headings = (viewContent.match(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/gi) || []).map(h => h.replace(/\s+/g, ' ').substring(0, 80));
  
  // Find inline font styles
  const inlineFonts = (viewContent.match(/style="[^"]*font-[^"]*"/gi) || []);
  
  // Find buttons
  const buttons = (viewContent.match(/<button[^>]*class="([^"]*)"[^>]*>/gi) || []).map(b => {
    const cls = b.match(/class="([^"]*)"/);
    return cls ? cls[1] : '';
  });
  
  views.push({
    viewId,
    contentLength: viewContent.length,
    headingsCount: headings.length,
    sampleHeadings: headings.slice(0, 3),
    inlineFontsCount: inlineFonts.length,
    uniqueButtonClasses: [...new Set(buttons.flatMap(c => c.split(/\s+/)).filter(Boolean))]
  });
}

console.log(JSON.stringify(views, null, 2));
