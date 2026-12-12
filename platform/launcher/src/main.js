// Lucid launcher · main process · v0.1.0
const { app, BrowserWindow, ipcMain, protocol, session, net, shell, dialog, safeStorage } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');
const crypto = require('crypto');
const { pathToFileURL } = require('url');

if (process.env.LUCID_DATA_DIR) app.setPath('userData', path.resolve(process.env.LUCID_DATA_DIR));
if (!app.requestSingleInstanceLock()) { app.quit(); process.exit(0); }

protocol.registerSchemesAsPrivileged([{ scheme: 'lucid-game', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true } }]);

const store = require('./store');
const API = require('./api');
const Saves = require('./saves');
const Installer = require('./installer');

let win = null;
let token = null;
let api, saves, installer;
const games = new Map();          // game id -> last library entry
const running = new Map();        // game id -> { win, started, slot, version }
const byContents = new Map();     // webContents id -> { game, mode, inject, prefix }
const pushTimers = {};

function emit(event, data) { if (win && !win.isDestroyed()) win.webContents.send('lucid-event:' + event, data); }

// ---------- identity on this computer ----------
function device() {
  let d = store.readJSON('device.json', null);
  if (!d) { d = { id: crypto.randomUUID(), name: os.hostname() || 'Computer', platform: process.platform }; store.writeJSON('device.json', d); }
  return d;
}
function saveToken(t) {
  token = t;
  if (!t) { try { fs.rmSync(store.p('session.bin'), { force: true }); fs.rmSync(store.p('session.txt'), { force: true }); } catch {} return; }
  if (safeStorage.isEncryptionAvailable()) store.writeFileAtomic(store.p('session.bin'), safeStorage.encryptString(t));
  else store.writeFileAtomic(store.p('session.txt'), t); // no OS keychain (rare): plain file inside the user's own app folder
}
function loadToken() {
  try { if (fs.existsSync(store.p('session.bin'))) return safeStorage.decryptString(fs.readFileSync(store.p('session.bin'))); } catch {}
  try { return fs.readFileSync(store.p('session.txt'), 'utf8').trim() || null; } catch { return null; }
}
const uid = () => String((store.readJSON('user.json', null) || {}).id || 'signed-out').replace(/[^a-zA-Z0-9-]/g, '');
const settings = () => store.readJSON('settings.json', { installDir: path.join(app.getPath('userData'), 'games'), autoUpdate: true, cloudSaves: true });
const setSettings = patch => { const s = { ...settings(), ...patch }; store.writeJSON('settings.json', s); return s; };

// ---------- serving installed games ----------
const handled = new Set();
function gameSession(gameId) {
  const part = `persist:game-${uid()}-${gameId}`; // each account has its own game storage on this computer
  const ses = session.fromPartition(part);
  if (!handled.has(part)) {
    handled.add(part);
    ses.protocol.handle('lucid-game', async req => {
      const u = new URL(req.url);
      if (u.hostname !== gameId) return new Response('wrong game', { status: 403 });
      if (u.pathname === '/__probe') return new Response('<!doctype html><title>probe</title>', { headers: { 'content-type': 'text/html' } });
      const inst = installer.installed()[gameId];
      if (!inst) return new Response('not installed', { status: 404 });
      const rel = decodeURIComponent(u.pathname === '/' ? '/' + inst.entry : u.pathname);
      const file = path.normalize(path.join(inst.dir, rel));
      if (!file.startsWith(path.normalize(inst.dir + path.sep))) return new Response('no', { status: 403 });
      if (!fs.existsSync(file)) return new Response('missing', { status: 404 });
      return net.fetch(pathToFileURL(file).toString());
    });
    ses.setPermissionRequestHandler((_wc, perm, cb) => cb(['fullscreen', 'pointerLock', 'clipboard-sanitized-write'].includes(perm)));
  }
  return ses;
}
function lockDown(w) {
  w.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  w.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('lucid-game://')) e.preventDefault(); });
}

function gameWindow(game, opts) {
  const w = new BrowserWindow({
    show: !opts.hidden, width: 1280, height: 800, backgroundColor: '#000000', title: game.title, autoHideMenuBar: true,
    webPreferences: { session: gameSession(game.id), preload: path.join(__dirname, 'game-preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, backgroundThrottling: false },
  });
  w.setMenuBarVisibility(false);
  lockDown(w);
  byContents.set(w.webContents.id, { game: game.id, mode: opts.hidden ? 'probe' : 'play', inject: opts.inject || null, prefix: (game.save_adapter && game.save_adapter.prefix) || '' });
  const wcId = w.webContents.id;
  w.on('closed', () => byContents.delete(wcId));
  return w;
}

function probe(game) {
  return new Promise(resolve => {
    const w = gameWindow(game, { hidden: true });
    const wcId = w.webContents.id;
    const done = res => { clearTimeout(t); ipcMain.removeListener('game:probe', on); if (!w.isDestroyed()) w.destroy(); resolve(res); };
    const on = (e, data) => { if (e.sender.id === wcId) done({ data }); };
    const t = setTimeout(() => done({ timedOut: true }), 12000);
    ipcMain.on('game:probe', on);
    w.loadURL(`lucid-game://${game.id}/__probe`);
  });
}

ipcMain.on('game:boot', e => {
  const c = byContents.get(e.sender.id);
  if (!c) { e.returnValue = {}; return; }
  if (process.env.LUCID_DEBUG) fs.appendFileSync('/tmp/lucid-debug.log', JSON.stringify(['boot', c.game, c.mode, e.sender.getURL(), c.inject ? c.inject.length : null]) + '\n');
  e.returnValue = c.mode === 'probe' ? { probe: true, prefix: c.prefix } : { inject: c.inject, prefix: c.prefix };
  c.inject = null; // only on the first page load
});
function onSnapshot(e, data, final) {
  const c = byContents.get(e.sender.id); if (!c || c.mode !== 'play' || c.injectFailed) return;
  const g = games.get(c.game); const r = running.get(c.game);
  try { saves.recordLocal(c.game, data, { reason: final ? 'exit' : 'play', forceBackup: final }); } catch (err) { console.error('save record failed', err); return; }
  if (!settings().cloudSaves) return;
  clearTimeout(pushTimers[c.game]);
  pushTimers[c.game] = setTimeout(() => saves.push(c.game, slotOf(g), { gameVersion: r ? r.version : '' }), final ? 0 : 20000);
}
ipcMain.on('game:snapshot', (e, d) => onSnapshot(e, d, false));
ipcMain.on('game:snapshot-final', (e, d) => { onSnapshot(e, d, true); e.returnValue = true; });
ipcMain.on('game:injected', (e, r) => {
  e.returnValue = true;
  const c = byContents.get(e.sender.id); if (!c || (r && r.ok)) return;
  c.injectFailed = true; badInject.add(e.sender.id);
  const run = running.get(c.game);
  if (run && run.undo) saves.injectFailed(c.game, run.undo);
  emit('notice', { text: 'Could not load your cloud save into the game. Nothing was uploaded. Press Play to try again.' });
  const w = BrowserWindow.fromWebContents(e.sender); if (w) setImmediate(() => w.destroy());
});
ipcMain.on('game:log', (_e, m) => { if (process.env.LUCID_DEBUG) fs.appendFileSync('/tmp/lucid-debug.log', 'game: ' + m + '\n'); });

const pendingExit = new Set();
const badInject = new Set();
const slotOf = g => (g && g.save_adapter && g.save_adapter.slot) || 'main';

async function play(gameId, choice) {
  const g = games.get(gameId);
  if (!g) throw new Error('Game not in library.');
  if (running.has(gameId)) { running.get(gameId).win.focus(); return { status: 'running' }; }
  const inst = installer.installed()[gameId];
  if (!inst) throw new Error('Install the game first.');
  const slot = slotOf(g);
  let prep;
  if (settings().cloudSaves) {
    if (choice) prep = await saves.resolve(gameId, slot, choice, inst.version);
    else {
      const found = await probe(g);
      if (found.timedOut) throw new Error('Could not read the save on this computer. Nothing was changed. Try again.');
      prep = await saves.prepare(gameId, slot, found.data);
      if (prep.ask) return { ask: prep.ask };
    }
  } else prep = { inject: null };
  const w = gameWindow(g, { inject: prep.inject });
  const wc = w.webContents.id;
  running.set(gameId, { win: w, started: Date.now(), slot, version: inst.version, undo: prep.undo || null });
  emit('running', { game: gameId, running: true });
  w.on('close', () => { try { w.webContents.send('game:collect'); } catch {} });
  w.on('closed', () => { pendingExit.add(gameId); onGameClosed().finally(() => pendingExit.delete(gameId)); });
  const onGameClosed = async () => {
    const r = running.get(gameId); running.delete(gameId);
    emit('running', { game: gameId, running: false });
    const secs = r ? Math.round((Date.now() - r.started) / 1000) : 0;
    try { await api.played(gameId, secs); } catch {}
    // Read the game's storage once more after it closed (covers crashes and windows killed without warning).
    if (badInject.has(wc)) { badInject.delete(wc); emit('library-changed', {}); return; } // nothing from that window counts
    try { const last = await probe(g); if (last.data) saves.recordLocal(gameId, last.data, { reason: 'exit', forceBackup: true }); } catch {}
    if (settings().cloudSaves) { clearTimeout(pushTimers[gameId]); await saves.push(gameId, slot, { gameVersion: inst.version }); }
    emit('library-changed', {});
  };
  w.loadURL(`lucid-game://${gameId}/`);
  return { status: prep.status || 'running' };
}

// Retry anything waiting to upload (offline play, interrupted uploads).
setInterval(async () => {
  if (!token || !settings().cloudSaves) return;
  for (const [id, g] of games) {
    const st = saves.state(id);
    if (st.pending && !st.conflict && !running.has(id)) await saves.push(id, slotOf(g));
  }
}, 60000);

// ---------- artwork cache ----------
async function art(key) {
  if (!key || !/^[a-z0-9-]+\/[a-z0-9._-]+$/.test(key)) return null;
  const file = store.p('art', key);
  if (!fs.existsSync(file)) {
    try { const r = await api.asset(key); store.writeFileAtomic(file, Buffer.from(await r.arrayBuffer())); } catch { return null; }
  }
  return pathToFileURL(file).toString().replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29');
}

async function library() {
  const r = await api.library();
  const inst = installer.installed();
  const out = [];
  for (const g of r.games) {
    games.set(g.id, g);
    const i = inst[g.id] || null;
    out.push({ ...g, installed: i, update: !!(i && g.build && i.version !== g.build.version), running: running.has(g.id), sync: saves.state(g.id),
      artUrl: { cover: await art(g.art.cover), hero: await art(g.art.hero) } });
    if (settings().autoUpdate && i && g.build && i.version !== g.build.version && !running.has(g.id)) installer.enqueue(g, 'update');
  }
  store.writeJSON('library-cache.json', out);
  return out;
}

// Passwords never leave this computer. We send a stretched key (PBKDF2-SHA256, 310k rounds, salted with the email).
function pwKey(email, password, check = true) {
  const pw = String(password || '');
  if (check && pw.length < 10) { const e = new Error('Password needs at least 10 characters.'); e.code = 'weak_password'; throw e; }
  return crypto.pbkdf2Sync(pw, 'lucid-platform:v1:' + String(email || '').trim().toLowerCase(), 310000, 32, 'sha256').toString('hex');
}

// ---------- calls from the screens ----------
const handlers = {
  async boot() {
    return { signedIn: !!token, device: device(), api: api.root(), version: app.getVersion(), settings: settings(), user: store.readJSON('user.json', null), platform: process.platform };
  },
  async register(b) { const r = await api.register({ email: b.email, handle: b.handle, password_key: pwKey(b.email, b.password), device: device() }); saveToken(r.token); store.writeJSON('user.json', r.user); return { user: r.user, recovery_code: r.recovery_code }; },
  async login(b) { const r = await api.login({ email: b.email, password_key: pwKey(b.email, b.password, false), device: device() }); saveToken(r.token); store.writeJSON('user.json', r.user); return { user: r.user }; },
  async recover(b) { const r = await api.recover({ email: b.email, recovery_code: b.recovery_code, new_password_key: pwKey(b.email, b.new_password), device: device() }); saveToken(r.token); store.writeJSON('user.json', r.user); return { user: r.user, recovery_code: r.recovery_code }; },
  async logout() { try { await api.logout(); } catch {} saveToken(null); return { ok: true }; },
  async me() { const r = await api.me(); store.writeJSON('user.json', r.user); return r; },
  async updateMe(b) { const r = await api.updateMe(b); store.writeJSON('user.json', r.user); return r; },
  changePassword: b => { const email = (store.readJSON('user.json', {}) || {}).email; return api.changePassword({ current_password_key: pwKey(email, b.current_password, false), new_password_key: pwKey(email, b.new_password) }); },
  devices: () => api.devices(),
  signOutDevice: id => api.signOutDevice(id),
  async library() {
    try { return { games: await library(), online: true }; }
    catch (e) {
      if (e.offline) { const cached = store.readJSON('library-cache.json', []); for (const g of cached) games.set(g.id, g); return { games: cached.map(g => ({ ...g, installed: installer.installed()[g.id] || null, sync: saves.state(g.id), running: running.has(g.id) })), online: false }; }
      throw e;
    }
  },
  install: id => installer.enqueue(games.get(id), 'install'),
  cancel: id => installer.cancel(id),
  retry: id => installer.retry(id),
  clearDownloads: () => installer.clearDone(),
  uninstall: id => { if (running.has(id)) throw new Error('Close the game first.'); return installer.uninstall(id); },
  downloads: () => installer.list(),
  play: (id, choice) => play(id, choice),
  syncNow: id => saves.push(id, slotOf(games.get(id))),
  saveState: id => saves.state(id),
  openBackups: id => shell.openPath(saves.state(id).backupDir),
  settings: () => settings(),
  setSettings: patch => setSettings(patch),
  async chooseInstallDir() {
    const r = await dialog.showOpenDialog(win, { properties: ['openDirectory', 'createDirectory'], defaultPath: settings().installDir });
    if (r.canceled || !r.filePaths[0]) return settings();
    return setSettings({ installDir: r.filePaths[0] });
  },
  storage: () => ({ installed: installer.diskUse(), installDir: settings().installDir, dataDir: app.getPath('userData') }),
};
for (const [name, fn] of Object.entries(handlers)) {
  ipcMain.handle('lucid:' + name, async (_e, ...args) => {
    try { return { ok: true, data: await fn(...args) }; }
    catch (e) { return { ok: false, error: e.message, code: e.code || (e.offline ? 'offline' : null), status: e.status || 0 }; }
  });
}

app.whenReady().then(() => {
  store.init(app.getPath('userData'));
  token = loadToken();
  api = API.create({ base: () => process.env.LUCID_API || '', getToken: () => token, onSignedOut: () => { saveToken(null); emit('signed-out', {}); } });
  saves = Saves.create({ api, emit, device, uid });
  installer = Installer.create({ api, emit, installRoot: () => settings().installDir });
  win = new BrowserWindow({
    width: 1360, height: 860, minWidth: 1040, minHeight: 680, backgroundColor: '#05060A', title: 'Lucid', show: false,
    titleBarStyle: 'hidden', titleBarOverlay: { color: '#05060A', symbolColor: '#C9CDE0', height: 44 },
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false },
  });
  lockDown(win);
  win.webContents.on('will-navigate', e => e.preventDefault());
  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, '..', 'ui', 'index.html'));
  win.on('closed', () => { win = null; });
});
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('window-all-closed', () => app.quit());
// Don't quit while a closed game is still saving/uploading (max 20 s).
let quitting = false;
app.on('before-quit', e => {
  if (quitting || !pendingExit.size) return;
  e.preventDefault(); quitting = true;
  const stop = Date.now() + 20000;
  const wait = () => (!pendingExit.size || Date.now() > stop) ? app.quit() : setTimeout(wait, 200);
  wait();
});
