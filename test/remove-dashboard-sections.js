const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const startMarker = '          <!-- Featured Biotechnology Learning Library Guides -->';
const endMarker = '          <!-- 3. Major Learning Features & Student Workflow Guide -->';

const startIndex = html.indexOf(startMarker);
const endIndex = html.indexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
  console.error('Markers not found!');
  process.exit(1);
}

console.log(`Removing from index ${startIndex} to ${endIndex} (${endIndex - startIndex} bytes)`);

// Replace with a clean transition comment or just the next section
const newSectionHeading = '          <!-- 2. Major Learning Features & Student Workflow Guide -->';

html = html.slice(0, startIndex) + newSectionHeading + '\n' + html.slice(endIndex + endMarker.length + 1);

// Also renumber FAQ from 4 to 3
html = html.replace('<!-- 4. Frequently Asked Educational Questions (FAQ) -->', '<!-- 3. Frequently Asked Educational Questions (FAQ) -->');

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully updated index.html!');
