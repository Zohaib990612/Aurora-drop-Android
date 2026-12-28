const fs = require('fs');
const path = require('path');
const source = path.join(__dirname, '..', 'node_modules', 'matter-js', 'build', 'matter.min.js');
const target = path.join(__dirname, '..', 'www', 'matter.min.js');
fs.copyFileSync(source, target);
console.log('Bundled Matter.js locally for offline gameplay.');
