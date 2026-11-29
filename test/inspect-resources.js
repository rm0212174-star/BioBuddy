const fs = require('fs');
const html = fs.readFileSync('resources.html', 'utf8');

const regex = /<section[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/gi;
let match;
while ((match = regex.exec(html)) !== null) {
  const id = match[1];
  const body = match[2];
  const title = (body.match(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/i) || [])[1] || id;
  const clean = body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = clean.split(/\s+/).length;
  const svgs = (body.match(/<svg/gi) || []).length;
  const tables = (body.match(/<table/gi) || []).length;
  console.log('ID:', id.padEnd(25), 'Title:', title.replace(/<[^>]+>/g, '').trim().slice(0, 35).padEnd(35), 'Words:', words, 'SVGs:', svgs, 'Tables:', tables);
}
