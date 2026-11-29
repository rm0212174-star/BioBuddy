const fs = require('fs');
const path = require('path');

const guardScript = `  <!-- Strict Access Control: Unauthenticated visitors redirected to login -->
  <script>
    (function() {
      function hasValidSession() {
        try {
          for (var i = 0; i < localStorage.length; i++) {
            var k = localStorage.key(i);
            if (k && (k.indexOf('-auth-token') !== -1 || k === 'supabase.auth.token')) {
              var val = localStorage.getItem(k);
              if (val && (val.indexOf('access_token') !== -1 || val.indexOf('currentSession') !== -1)) return true;
            }
          }
        } catch (_) {}
        return false;
      }
      if (!hasValidSession()) {
        try {
          sessionStorage.setItem('biobuddy_pending_nav', window.location.pathname + window.location.search + window.location.hash);
        } catch (_) {}
        window.location.replace('/#login');
      }
    })();
  </script>`;

const libDir = path.join(__dirname, '../library');
const files = fs.readdirSync(libDir);

files.forEach(f => {
  if (f.endsWith('.html')) {
    const filePath = path.join(libDir, f);
    let content = fs.readFileSync(filePath, 'utf8');
    if (content.includes('hasValidSession')) {
      console.log(`Already guarded: ${f}`);
      return;
    }
    const target = '<script src="/js/theme-engine.js?v=4.1.0"></script>';
    if (content.includes(target)) {
      content = content.replace(target, target + '\n' + guardScript);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Guarded: ${f}`);
    } else {
      console.warn(`Target not found in: ${f}`);
    }
  }
});
