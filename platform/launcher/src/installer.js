// Distribution, client side: download queue, verify, install, update, uninstall.
// A build arrives in parts (resumable: parts already on disk are not fetched again),
// is checked against its sha256, then moved into <install dir>/<game>/<version>/.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const store = require('./store');

function create({ api, emit, installRoot }) {
  const queue = [];   // { game, title, version, sha256, size, chunks, entry, state, received, error }
  let running = false;
  const installedPath = () => 'installed.json';
  const installed = () => store.readJSON(installedPath(), {});
  const setInstalled = obj => store.writeJSON(installedPath(), obj);
  const tell = () => emit('downloads', list());
  const list = () => ({ queue: queue.map(j => ({ game: j.game, title: j.title, version: j.version, size: j.size, received: j.received, state: j.state, error: j.error, kind: j.kind })), installed: installed() });

  function enqueue(game, kind) {
    if (!game.build) throw new Error('No build to download yet.');
    if (!/^[\w.-]{1,64}$/.test(game.build.entry || 'index.html')) throw new Error('This build has a bad file name.');
    const have = installed()[game.id];
    if (have && have.version === game.build.version) return list();
    if (queue.find(j => j.game === game.id && ['queued', 'downloading', 'verifying'].includes(j.state))) return list();
    for (let i = queue.length - 1; i >= 0; i--) if (queue[i].game === game.id) queue.splice(i, 1);
    queue.push({ game: game.id, title: game.title, version: game.build.version, sha256: game.build.sha256, size: game.build.size, chunks: game.build.chunks, entry: game.build.entry || 'index.html', state: 'queued', received: 0, error: null, kind: kind || (have ? 'update' : 'install') });
    tell(); run();
    return list();
  }
  function cancel(gameId) {
    const j = queue.find(x => x.game === gameId && ['queued', 'downloading'].includes(x.state));
    if (j) { j.state = 'cancelled'; tell(); }
    return list();
  }
  function clearDone() { for (let i = queue.length - 1; i >= 0; i--) if (['done', 'cancelled'].includes(queue[i].state)) queue.splice(i, 1); tell(); return list(); }

  async function run() {
    if (running) return; running = true;
    try {
      let j;
      while ((j = queue.find(x => x.state === 'queued'))) {
        try { await download(j); } catch (e) { j.state = j.state === 'cancelled' ? 'cancelled' : 'failed'; j.error = e.offline ? 'No connection. Retry when you are back online.' : e.message; tell(); }
      }
    } finally { running = false; }
  }

  async function download(j) {
    j.state = 'downloading'; tell();
    const root = installRoot();
    const tmp = path.join(root, '.downloads', `${j.game}-${j.version}`);
    fs.mkdirSync(tmp, { recursive: true });
    j.received = 0;
    for (let n = 0; n < j.chunks; n++) {
      const part = path.join(tmp, `part-${n}`);
      if (fs.existsSync(part + '.ok')) { j.received += fs.statSync(part).size; tell(); continue; }
      if (j.state === 'cancelled') return;
      const r = await api.chunk(j.game, j.version, n);
      const out = fs.createWriteStream(part);
      const reader = r.body.getReader();
      let last = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (j.state === 'cancelled') { out.destroy(); return; }
        out.write(Buffer.from(value)); j.received += value.byteLength;
        if (Date.now() - last > 150) { tell(); last = Date.now(); }
      }
      await new Promise((res, rej) => out.end(err => err ? rej(err) : res()));
      fs.writeFileSync(part + '.ok', '');
      tell();
    }
    j.state = 'verifying'; tell();
    const h = crypto.createHash('sha256'); let size = 0;
    for (let n = 0; n < j.chunks; n++) { const b = fs.readFileSync(path.join(tmp, `part-${n}`)); h.update(b); size += b.length; }
    const got = h.digest('hex');
    if (got !== j.sha256 || size !== j.size) { fs.rmSync(tmp, { recursive: true, force: true }); throw new Error('Download did not match its fingerprint. Retry to fetch it fresh.'); }
    const dest = path.join(root, j.game, j.version);
    fs.rmSync(dest, { recursive: true, force: true });
    fs.mkdirSync(dest, { recursive: true });
    const entryPath = path.join(dest, j.entry);
    const fd = fs.openSync(entryPath + '.part', 'w');
    for (let n = 0; n < j.chunks; n++) fs.writeSync(fd, fs.readFileSync(path.join(tmp, `part-${n}`)));
    fs.closeSync(fd); fs.renameSync(entryPath + '.part', entryPath);
    fs.rmSync(tmp, { recursive: true, force: true });
    const inst = installed();
    const old = inst[j.game];
    inst[j.game] = { version: j.version, sha256: j.sha256, size: j.size, entry: j.entry, dir: dest, installed_at: Date.now() };
    setInstalled(inst);
    if (old && old.dir && old.dir !== dest) fs.rmSync(old.dir, { recursive: true, force: true }); // old version out once the new one is in
    j.state = 'done'; j.received = j.size; tell();
    emit('installed', { game: j.game, version: j.version });
  }

  function uninstall(gameId) {
    const inst = installed(); const it = inst[gameId];
    if (it && it.dir) fs.rmSync(path.join(it.dir, '..'), { recursive: true, force: true });
    delete inst[gameId]; setInstalled(inst);
    emit('installed', { game: gameId, version: null });
    return list();
  }
  function diskUse() {
    let total = 0; for (const it of Object.values(installed())) total += it.size || 0; return total;
  }
  return { enqueue, cancel, clearDone, uninstall, list, installed, diskUse, retry: g => { const j = queue.find(x => x.game === g && x.state === 'failed'); if (j) { j.state = 'queued'; j.error = null; tell(); run(); } return list(); } };
}
module.exports = { create };
