const https = require('https');

function check() {
  https.get('https://biobuddy-2wq3.onrender.com/', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      const hasTopbar = data.includes('topbar-quick-links');
      const hasSwVer = data.includes('sw.js?v=2.21.0');
      const hasAcademicSection = data.includes('Academic Library &amp; Info') || data.includes('Academic Library & Info');
      console.log(JSON.stringify({
        status: res.statusCode,
        hasTopbar,
        hasSwVer,
        hasAcademicSection,
        length: data.length
      }));
    });
  }).on('error', (err) => console.error(err));
}

check();
