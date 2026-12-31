const { spawnSync } = require('child_process');
const path = require('path');

const files = [
  'app-syntax-and-sync.test.js',
  'category-crud.test.js',
  'account-crud.test.js',
  'ai-analyses.test.js',
];

let failed = false;
for (const file of files) {
  console.log('\n=== ' + file + ' ===');
  const result = spawnSync(process.execPath, [path.join(__dirname, file)], { stdio: 'inherit' });
  if (result.status !== 0) failed = true;
}
process.exit(failed ? 1 : 0);
