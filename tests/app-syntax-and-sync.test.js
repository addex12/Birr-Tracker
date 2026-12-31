const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const root = path.join(__dirname, '..');

// The Android wrapper bundles app_src/index.html; keep them identical.
const shared = fs.readFileSync(path.join(root, 'app_src', 'index.html'), 'utf8');
const android = fs.readFileSync(
  path.join(root, 'BirrTrackerAndroid', 'app', 'src', 'main', 'assets', 'index.html'),
  'utf8',
);
assert.strictEqual(android, shared, 'Android asset index.html must match app_src/index.html');

function checkHtmlScripts(file, required) {
  const html = fs.readFileSync(file, 'utf8');
  const blocks = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (required) assert(blocks.length > 0, file + ' must contain a script block');
  blocks.forEach((block, i) => {
    if (block.trim()) new vm.Script(block, { filename: file + '#script' + i });
  });
}

checkHtmlScripts(path.join(root, 'app_src', 'index.html'), true);
checkHtmlScripts(path.join(root, 'birr-tracker-pwa', 'index.html'), true);
checkHtmlScripts(path.join(root, 'Birr_Tracker.html'), true);

for (const rel of [
  'app_src/manifest.webmanifest',
  'birr-tracker-pwa/manifest.webmanifest',
  'BirrTrackerAndroid/app/src/main/assets/manifest.webmanifest',
]) {
  JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
}

console.log('ok - shared app source syntax, manifests, and Android bundle sync');
