// Start helper for hosts that run only `npm run start` and skip `npm install`
// (the "Cannot find module 'express'" / "No live port found" deploy error).
// If dependencies are missing it installs them once, then boots the server.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.join(__dirname, '..');
const missing = ['express'].filter((m) => !fs.existsSync(path.join(root, 'node_modules', m)));
if (missing.length) {
  console.log('[start] missing dependencies (' + missing.join(', ') + '), running npm install...');
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const r = spawnSync(npm, ['install', '--omit=dev', '--no-audit', '--no-fund'], { cwd: root, stdio: 'inherit' });
  if (r.status !== 0) {
    console.error('[start] npm install failed with code ' + r.status);
    process.exit(r.status || 1);
  }
}
require('../server.js');
