const fs = require('fs');

const head = fs.readFileSync('test/temp_head.html', 'utf8');
const bodyStart = fs.readFileSync('test/temp_body_start.html', 'utf8');
const part1 = fs.readFileSync('test/temp_part1.html', 'utf8');
const part2 = fs.readFileSync('test/temp_part2.html', 'utf8');
const part3 = fs.readFileSync('test/temp_part3.html', 'utf8');

const fullResourcesHtml = head + bodyStart + part1 + part2 + part3;

console.log('Total characters in fullResourcesHtml:', fullResourcesHtml.length);
fs.writeFileSync('resources.html', fullResourcesHtml, 'utf8');
console.log('Successfully written to resources.html!');
