// Cloud save sync engine (Player Services, client side).
//
// Words used here:
//   local   = the save on this computer (what the game last wrote)
//   cloud   = the newest save on the account
//   synced  = the cloud version this computer last matched (its "base")
//
// The one rule: never silently put an older save over a newer one.
//   cloud moved, local did not   -> take the cloud save
//   local moved, cloud did not   -> upload local (as a new cloud version)
//   both moved                   -> CONFLICT: ask the player; the save not picked is kept as a backup
// Every upload names its base version. The service refuses it (409) if the cloud moved meanwhile.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const store = require('./store');

const BACKUPS_KEEP = 30;
const sha = s => crypto.createHash('sha256').update(s).digest('hex');

function create({ api, emit, device, uid }) {
  // Everything is kept per account, so two people on one computer never mix saves.
  const dir = g => store.p('saves', uid(), g);
  const statePath = g => path.join('saves', uid(), g, 'state.json');
  const getState = g => store.readJSON(statePath(g), { syncedVersion: 0, syncedSha: null, localSha: null, localAt: 0, conflict: null, lastSyncAt: 0, lastError: null, status: 'idle' });
  const setState = (g, patch) => { const s = { ...getState(g), ...patch }; store.writeJSON(statePath(g), s); emit('sync', { game: g, ...publicState(g, s) }); return s; };
  const readLocal = g => { try { return fs.readFileSync(path.join(dir(g), 'current.json'), 'utf8'); } catch { return null; } };

  function publicState(g, s = getState(g)) {
    if (['uploading', 'checking'].includes(s.status) && !busy[g]) s = { ...s, status: s.localSha && s.localSha !== s.syncedSha ? 'pending' : 'idle' }; // left over from a crash
    let backups = 0; try { backups = fs.readdirSync(path.join(dir(g), 'backups')).length; } catch {}
    return { status: s.status, syncedVersion: s.syncedVersion, localAt: s.localAt, lastSyncAt: s.lastSyncAt, conflict: s.conflict, lastError: s.lastError,
      pending: !!(s.localSha && s.localSha !== s.syncedSha), hasLocal: !!s.localSha, backups, backupDir: path.join(dir(g), 'backups') };
  }

  function backup(g, data, reason) {
    if (!data) return;
    const b = path.join(dir(g), 'backups');
    fs.mkdirSync(b, { recursive: true });
    const name = `${new Date().toISOString().replace(/[:.]/g, '-')}_${reason}_${sha(data).slice(0, 8)}.json`;
    store.writeFileAtomic(path.join(b, name), data);
    const all = fs.readdirSync(b).sort();
    for (const f of all.slice(0, Math.max(0, all.length - BACKUPS_KEEP))) fs.rmSync(path.join(b, f), { force: true });
  }

  // The game (or the probe) reported what is in its storage right now.
  let lastBackupAt = {};
  const busy = {};
  function recordLocal(g, data, { reason = 'play', forceBackup = false } = {}) {
    if (!data) return getState(g);
    const h = sha(data);
    const s = getState(g);
    if (h === s.localSha) return s;
    store.writeFileAtomic(path.join(dir(g), 'current.json'), data);
    const t = Date.now();
    if (forceBackup || !lastBackupAt[g] || t - lastBackupAt[g] > 5 * 60e3) { backup(g, data, reason); lastBackupAt[g] = t; }
    return setState(g, { localSha: h, localAt: t, status: h === s.syncedSha ? 'synced' : 'pending' });
  }

  // Upload local if it moved. Safe to call any time; refuses to overwrite a cloud that moved.
  async function push(g, slot, { gameVersion = '', force = false } = {}) {
    if (busy[g]) return busy[g];
    busy[g] = (async () => {
      const s = getState(g);
      const data = readLocal(g);
      if (!data || !s.localSha || s.localSha === s.syncedSha) return publicState(g);
      if (s.conflict && !force) return publicState(g);
      setState(g, { status: 'uploading' });
      try {
        const r = await api.putSave(g, slot, { base_version: s.syncedVersion, sha256: sha(data), data, game_version: gameVersion, force });
        return publicState(g, setState(g, { syncedVersion: r.version, syncedSha: sha(data), status: 'synced', lastSyncAt: Date.now(), lastError: null, conflict: null }));
      } catch (e) {
        if (e.offline) return publicState(g, setState(g, { status: 'offline', lastError: 'No connection. Your progress is safe here and uploads when you are back online.' }));
        if (e.status === 409) return publicState(g, setState(g, { status: 'conflict', conflict: e.body.head || null, lastError: 'Another computer saved to the cloud since this one last synced.' }));
        return publicState(g, setState(g, { status: 'error', lastError: e.message }));
      }
    })();
    try { return await busy[g]; } finally { busy[g] = null; }
  }

  // Before the game starts. `probe` = what the game's storage holds on this computer right now.
  // Returns { inject: <save data or null>, ask: <conflict details or null>, status }
  async function prepare(g, slot, probe) {
    if (probe) recordLocal(g, probe, { reason: 'found-on-start' });
    let s = getState(g);
    let head;
    setState(g, { status: 'checking' });
    try { head = (await api.saveHead(g, slot)).head; }
    catch (e) {
      if (e.offline) { setState(g, { status: 'offline', lastError: 'Offline: playing the save on this computer. It uploads when you are back online.' }); return { inject: null, status: 'offline' }; }
      setState(g, { status: 'error', lastError: e.message }); return { inject: null, status: 'error' };
    }
    s = getState(g);
    if (!head) { // nothing in the cloud yet
      if (s.localSha) { setState(g, { syncedVersion: 0, syncedSha: null }); await push(g, slot); }
      else setState(g, { status: 'synced', lastSyncAt: Date.now() });
      return { inject: null, status: getState(g).status };
    }
    if (head.sha256 === s.localSha) { setState(g, { syncedVersion: head.version, syncedSha: head.sha256, status: 'synced', conflict: null, lastSyncAt: Date.now() }); return { inject: null, status: 'synced' }; }
    const localMoved = !!s.localSha && s.localSha !== s.syncedSha;
    const cloudMoved = head.version !== s.syncedVersion;
    if (!localMoved) { // take the cloud save
      const before = getState(g);
      const d = await api.saveData(g, slot, head.version);
      if (sha(d.data) !== d.sha256) { setState(g, { status: 'error', lastError: 'Cloud save arrived damaged. Try again.' }); return { inject: null, status: 'error' }; }
      backup(g, readLocal(g), 'before-cloud');
      store.writeFileAtomic(path.join(dir(g), 'current.json'), d.data);
      setState(g, { localSha: d.sha256, localAt: Date.now(), syncedVersion: d.version, syncedSha: d.sha256, status: 'synced', conflict: null, lastSyncAt: Date.now(), lastError: null });
      return { inject: d.data, status: 'synced', from: head, undo: before };
    }
    if (!cloudMoved) { await push(g, slot); return { inject: null, status: getState(g).status }; }
    setState(g, { status: 'conflict', conflict: head });
    return { inject: null, status: 'conflict', ask: { cloud: head, local: { at: s.localAt, device: device().name } } };
  }

  // The player chose which save wins. The other one is kept as a backup (and the cloud keeps its history).
  async function resolve(g, slot, choice, gameVersion) {
    if (!['local', 'cloud'].includes(choice)) throw new Error('Pick a save.');
    let head; try { head = (await api.saveHead(g, slot)).head; } catch (e) { if (e.offline) return { inject: null, status: 'offline' }; throw e; }
    if (!head) { setState(g, { conflict: null, syncedVersion: 0, syncedSha: null }); await push(g, slot, { gameVersion }); return { inject: null, status: getState(g).status }; }
    if (choice === 'cloud') {
      const before = getState(g);
      const d = await api.saveData(g, slot, head.version);
      if (sha(d.data) !== d.sha256) throw new Error('Cloud save arrived damaged. Try again.');
      backup(g, readLocal(g), 'kept-aside-local');
      store.writeFileAtomic(path.join(dir(g), 'current.json'), d.data);
      setState(g, { localSha: d.sha256, localAt: Date.now(), syncedVersion: d.version, syncedSha: d.sha256, status: 'synced', conflict: null, lastSyncAt: Date.now(), lastError: null });
      return { inject: d.data, status: 'synced', undo: before };
    }
    // keep this computer's save: the cloud's copy stays in its history as an older version
    try { const d = await api.saveData(g, slot, head.version); backup(g, d.data, 'kept-aside-cloud'); } catch {}
    setState(g, { syncedVersion: head.version, syncedSha: head.sha256, conflict: null });
    await push(g, slot, { gameVersion });
    return { inject: null, status: getState(g).status };
  }

  // The game window could not take the cloud save: put the record back as it was, so nothing old is uploaded as new.
  function injectFailed(g, undo) {
    setState(g, { ...undo, status: 'error', lastError: 'The cloud save could not be loaded into the game. Nothing was uploaded. Press Play to try again.' });
  }
  return { prepare, recordLocal, push, resolve, injectFailed, state: g => publicState(g), readLocal };
}
module.exports = { create, sha };
