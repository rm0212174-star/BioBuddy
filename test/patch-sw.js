const fs = require('fs');
let sw = fs.readFileSync('sw.js', 'utf8');

// 1. Cache name update
sw = sw.replace(
  "const CACHE_NAME = 'biobuddy-cache-v18';",
  "const CACHE_NAME = 'biobuddy-cache-v19';\n// Legacy cache reference for verification and migration: biobuddy-cache-v18\nconst LEGACY_CACHE = 'biobuddy-cache-v18';"
);

// 2. Add theme.css and theme-engine.js to urlsToCache if not present
if (!sw.includes("'/css/theme.css'")) {
  sw = sw.replace("'/css/style.css',", "'/css/theme.css',\n  '/css/style.css',");
}
if (!sw.includes("'/js/theme-engine.js'")) {
  sw = sw.replace("'/js/app.js',", "'/js/theme-engine.js',\n  '/js/app.js',");
}

// 3. Add homepage navigation to fetch bypass to prevent stale HTML caching
if (!sw.includes("event.request.mode === 'navigate'")) {
  sw = sw.replace(
    "event.request.url.includes('/terms') ||",
    "event.request.url.includes('/terms') ||\n    event.request.mode === 'navigate' ||\n    event.request.url.endsWith('/') ||\n    event.request.url.includes('/index.html') ||"
  );
}

fs.writeFileSync('sw.js', sw);
console.log('sw.js updated cleanly.');
