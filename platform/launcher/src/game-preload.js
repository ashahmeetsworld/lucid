// Runs inside every game window, before the game's own code.
// Save adapter "web-storage": the game keeps its save in localStorage under a key prefix.
// 1. Boot: if the platform hands over a cloud save, write it in before the game reads storage.
// 2. Watch: every 15 s, when the window is hidden, and when it closes, send a snapshot back.
// Games can also call window.lucidPlatform.saveNow() after a big moment (optional SDK hook).
const { ipcRenderer, contextBridge } = require('electron');

// Electron also runs this for the window's first blank page: only act on the game's own address.
if (location.protocol === 'lucid-game:') start();

function start() {
const boot = ipcRenderer.sendSync('game:boot') || {};
const prefix = boot.prefix || '';
const own = k => k && k.startsWith(prefix);

function snapshot() {
  const items = {};
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (own(k)) keys.push(k); }
  keys.sort();
  for (const k of keys) items[k] = localStorage.getItem(k);
  if (!keys.length) return null;
  return JSON.stringify({ format: 'web-storage/1', prefix, items });
}

if (boot.inject) {
  try {
    const d = JSON.parse(boot.inject);
    const drop = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (own(k)) drop.push(k); }
    drop.forEach(k => localStorage.removeItem(k));
    for (const [k, v] of Object.entries(d.items || {})) if (own(k)) localStorage.setItem(k, v);
    ipcRenderer.sendSync('game:injected', { ok: snapshot() === boot.inject });
  } catch (e) { ipcRenderer.sendSync('game:injected', { ok: false, error: e.message }); }
}

if (boot.probe) {
  ipcRenderer.send('game:probe', snapshot());
} else {
  let last = null;
  const send = (final) => {
    const s = snapshot();
    if (s && s !== last) { last = s; if (final) ipcRenderer.sendSync('game:snapshot-final', s); else ipcRenderer.send('game:snapshot', s); }
  };
  setInterval(() => send(false), 15000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') send(false); });
  window.addEventListener('beforeunload', () => send(true));
  ipcRenderer.on('game:collect', () => send(true));
  contextBridge.exposeInMainWorld('lucidPlatform', { version: '0.1', saveNow: () => send(false) });
}
}
