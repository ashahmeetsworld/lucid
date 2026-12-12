// Small on-disk store: JSON files under the app's data folder, written atomically.
const fs = require('fs');
const path = require('path');

let ROOT = null;
function init(root) { ROOT = root; fs.mkdirSync(ROOT, { recursive: true }); }
function p(...parts) { return path.join(ROOT, ...parts); }
function readJSON(rel, dflt) {
  try { return JSON.parse(fs.readFileSync(p(rel), 'utf8')); } catch { return dflt; }
}
function writeFileAtomic(abs, data) {
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  const tmp = abs + '.tmp-' + process.pid + '-' + Date.now();
  fs.writeFileSync(tmp, data);
  for (let i = 0; ; i++) { // Windows: antivirus/indexer can hold the file for a moment
    try { fs.renameSync(tmp, abs); return; }
    catch (e) { if (i >= 8 || !['EPERM', 'EBUSY', 'EACCES'].includes(e.code)) { try { fs.rmSync(tmp, { force: true }); } catch {} throw e; } const t = Date.now() + 40 * (i + 1); while (Date.now() < t) {} }
  }
}
function writeJSON(rel, obj) { writeFileAtomic(p(rel), JSON.stringify(obj, null, 2)); }
module.exports = { init, p, readJSON, writeJSON, writeFileAtomic, root: () => ROOT };
