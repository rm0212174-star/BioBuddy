const fs = require('fs');

let about = fs.readFileSync('about.html', 'utf8');
about = about.replace('($G_1/S$ and $G_2/M$)', '(G₁/S and G₂/M)');
about = about.replace('($k_L a$)', '(<i>k</i><sub>L</sub><i>a</i>)');
fs.writeFileSync('about.html', about, 'utf8');

let index = fs.readFileSync('index.html', 'utf8');
index = index.replace('($k_L a$)', '(<i>k</i><sub>L</sub><i>a</i>)');
fs.writeFileSync('index.html', index, 'utf8');

console.log('Fixed about.html and index.html from script file!');
