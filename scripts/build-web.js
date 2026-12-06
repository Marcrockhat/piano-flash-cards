// Copies the web page into www/ for the Android app. The page itself (index.html at the repo root) stays the single source.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'www');
const items = ['index.html', 'vendor', 'fonts', 'icon.svg', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const item of items) fs.cpSync(path.join(root, item), path.join(out, item), { recursive: true });
console.log('www/ built from ' + items.join(', '));
