// Lucid platform · browser edition · bridge v0.1
// Gives the shared screens (ui/app.js) the same `window.lucid` calls the desktop app has,
// but everything lives in this browser: session, downloaded games (IndexedDB), saves.
// Games run in a full-screen frame on this same site, so their localStorage is readable here.
(() => {
  const VERSION = '0.1.0-web';
  const API = location.origin;
  const enc = new TextEncoder();
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  const sha = async data => hex(await crypto.subtle.digest('SHA-256', typeof data === 'string' ? enc.encode(data) : data));
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const LS = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set: (k, v) => localStorage.setItem(k, JSON.stringify(v)), del: k => localStorage.removeItem(k) };
  const listeners = {};
  const emit = (ev, data) => (listeners[ev] || []).forEach(fn => { try { fn(data); } catch (e) { console.error(e); } });

  // ---------- IndexedDB: builds + save copies ----------
  let dbp = null;
  function db() {
    if (!dbp) dbp = new Promise((res, rej) => { const r = indexedDB.open('lucid-platform', 1); r.onupgradeneeded = () => { r.result.createObjectStore('chunks'); r.result.createObjectStore('saves'); }; r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    return dbp;
  }
  async function idb(store, mode, fn) { const d = await db(); return new Promise((res, rej) => { const t = d.transaction(store, mode); const s = t.objectStore(store); let out; Promise.resolve(fn(s)).then(v => { out = v; }); t.oncomplete = () => res(out); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error('Storage full?')); }); }
  const req = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const idbGet = (store, key) => idb(store, 'readonly', s => req(s.get(key)));
  const idbPut = (store, key, val) => idb(store, 'readwrite', s => { s.put(val, key); });
  const idbDelPrefix = (store, prefix) => idb(store, 'readwrite', s => { s.delete(IDBKeyRange.bound(prefix, prefix + '￿')); });
  const idbKeys = (store, prefix) => idb(store, 'readonly', s => req(s.getAllKeys(IDBKeyRange.bound(prefix, prefix + '￿'))));

  // ---------- identity ----------
  function device() {
    let d = LS.get('lucid.device', null);
    if (!d) {
      const ua = navigator.userAgent;
      const os = /Windows/.test(ua) ? 'Windows' : /Mac OS/.test(ua) ? 'Mac' : /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Linux/.test(ua) ? 'Linux' : 'Computer';
      const br = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Browser';
      d = { id: crypto.randomUUID(), name: `${os} · ${br}`, platform: 'web' };
      LS.set('lucid.device', d);
    }
    return d;
  }
  let token = LS.get('lucid.session', null);
  const setToken = t => { token = t; if (t) LS.set('lucid.session', t); else LS.del('lucid.session'); };
  const user = () => LS.get('lucid.user', null);
  const uid = () => String((user() || {}).id || 'signed-out');
  const settings = () => ({ cloudSaves: true, autoUpdate: true, ...LS.get('lucid.settings', {}) });

  // ---------- API ----------
  async function call(method, path, body, { raw = false, timeout = 20000 } = {}) {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), timeout);
    let r;
    try {
      const headers = {}; if (token) headers.authorization = 'Bearer ' + token; if (body !== undefined) headers['content-type'] = 'application/json';
      r = await fetch(API + path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined, signal: ctl.signal, cache: 'no-store' });
    } catch (e) { const x = new Error('offline'); x.offline = true; x.code = 'offline'; throw x; } finally { clearTimeout(t); }
    if (raw && r.ok) return r;
    let j = null; try { j = await r.json(); } catch {}
    if (r.status === 401 && j && j.error === 'signed_out') { setToken(null); emit('signed-out', {}); }
    if (!r.ok) { const e = new Error((j && j.message) || 'HTTP ' + r.status); e.status = r.status; e.code = j && j.error; e.body = j || {}; throw e; }
    return j;
  }
  async function pwKey(email, password, check = true) {
    const pw = String(password || '');
    if (check && pw.length < 10) { const e = new Error('Password needs at least 10 characters.'); e.code = 'weak_password'; throw e; }
    const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('lucid-platform:v1:' + String(email || '').trim().toLowerCase()), iterations: 310000 }, key, 256);
    return hex(bits);
  }

  // ---------- one browser, several people: each account's game storage is parked when another signs in ----------
  const prefixes = () => LS.get('lucid.prefixes', []);
  function gameKeys(prefix) { const k = []; for (let i = 0; i < localStorage.length; i++) { const x = localStorage.key(i); if (x && x.startsWith(prefix)) k.push(x); } return k.sort(); }
  async function switchUser(newUid) {
    const last = LS.get('lucid.lastUid', null);
    if (last === newUid) return;
    for (const p of prefixes()) {
      const keys = gameKeys(p);
      if (last && keys.length) { const items = {}; keys.forEach(k => items[k] = localStorage.getItem(k)); await idbPut('saves', `parked/${last}/${p}`, JSON.stringify(items)); }
      keys.forEach(k => localStorage.removeItem(k));
      const back = await idbGet('saves', `parked/${newUid}/${p}`);
      if (back) { for (const [k, v] of Object.entries(JSON.parse(back))) localStorage.setItem(k, v); }
    }
    LS.set('lucid.lastUid', newUid);
  }

  // ---------- cloud saves (same rules as the desktop app; see docs/ARCHITECTURE.md) ----------
  const stKey = g => `lucid.save.${uid()}.${g}`;
  const getState = g => LS.get(stKey(g), { syncedVersion: 0, syncedSha: null, localSha: null, localAt: 0, conflict: null, lastSyncAt: 0, lastError: null, status: 'idle' });
  const busy = {};
  function publicState(g, s = getState(g)) {
    if (['uploading', 'checking'].includes(s.status) && !busy[g]) s = { ...s, status: s.localSha && s.localSha !== s.syncedSha ? 'pending' : 'idle' };
    return { status: s.status, syncedVersion: s.syncedVersion, localAt: s.localAt, lastSyncAt: s.lastSyncAt, conflict: s.conflict, lastError: s.lastError, pending: !!(s.localSha && s.localSha !== s.syncedSha), hasLocal: !!s.localSha, backups: s.backups || 0 };
  }
  function setState(g, patch) { const before = getState(g), s = { ...before, ...patch }; if (JSON.stringify(s) === JSON.stringify(before)) return s; LS.set(stKey(g), s); emit('sync', { game: g, ...publicState(g, s) }); return s; }
  const curKey = g => `cur/${uid()}/${g}`;
  async function backup(g, data, reason) {
    if (!data) return;
    const base = `bak/${uid()}/${g}/`;
    await idbPut('saves', base + new Date().toISOString() + '_' + reason, data);
    const keys = (await idbKeys('saves', base)).sort();
    for (const k of keys.slice(0, Math.max(0, keys.length - 30))) await idb('saves', 'readwrite', s => { s.delete(k); });
    setState(g, { backups: Math.min(keys.length, 30) });
  }
  const lastBackup = {};
  async function recordLocal(g, data, { reason = 'play', force = false } = {}) {
    if (!data) return;
    const h = await sha(data); const s = getState(g);
    if (h === s.localSha) return;
    await idbPut('saves', curKey(g), data);
    if (force || !lastBackup[g] || Date.now() - lastBackup[g] > 5 * 60e3) { await backup(g, data, reason); lastBackup[g] = Date.now(); }
    setState(g, { localSha: h, localAt: Date.now(), status: h === s.syncedSha ? 'synced' : 'pending' });
  }
  async function push(g, slot, { gameVersion = '' } = {}) {
    if (busy[g]) return busy[g];
    busy[g] = (async () => {
      const s = getState(g); const data = await idbGet('saves', curKey(g));
      if (!data || !s.localSha || s.localSha === s.syncedSha || s.conflict) return;
      setState(g, { status: 'uploading' });
      try {
        const r = await call('PUT', `/v1/saves/${g}/${slot}`, { base_version: s.syncedVersion, sha256: await sha(data), data, game_version: gameVersion }, { timeout: 30000 });
        setState(g, { syncedVersion: r.version, syncedSha: await sha(data), status: 'synced', lastSyncAt: Date.now(), lastError: null, conflict: null });
      } catch (e) {
        if (e.offline) setState(g, { status: 'offline', lastError: 'No connection. Your progress is safe in this browser and uploads when you are back online.' });
        else if (e.status === 409) setState(g, { status: 'conflict', conflict: e.body.head || null, lastError: 'Another computer saved to the cloud since this one last synced.' });
        else setState(g, { status: 'error', lastError: e.message });
      }
    })();
    try { await busy[g]; } finally { busy[g] = null; }
  }
  function snapshot(prefix) {
    const keys = gameKeys(prefix); if (!keys.length) return null;
    const items = {}; keys.forEach(k => items[k] = localStorage.getItem(k));
    return JSON.stringify({ format: 'web-storage/1', prefix, items });
  }
  function inject(prefix, data) {
    gameKeys(prefix).forEach(k => localStorage.removeItem(k));
    for (const [k, v] of Object.entries(JSON.parse(data).items || {})) if (k.startsWith(prefix)) localStorage.setItem(k, v);
    return snapshot(prefix) === data;
  }
  async function takeCloud(g, slot, head, prefix) {
    const d = await call('GET', `/v1/saves/${g}/${slot}/data?version=${head.version}`, undefined, { timeout: 30000 });
    if (await sha(d.data) !== d.sha256) throw new Error('Cloud save arrived damaged. Try again.');
    const before = getState(g);
    await backup(g, snapshot(prefix), 'before-cloud');
    if (!inject(prefix, d.data)) { setState(g, { ...before, status: 'error', lastError: 'The cloud save could not be loaded. Nothing was uploaded. Try again.' }); throw new Error('The cloud save could not be loaded. Nothing was uploaded.'); }
    await idbPut('saves', curKey(g), d.data);
    setState(g, { localSha: d.sha256, localAt: Date.now(), syncedVersion: d.version, syncedSha: d.sha256, status: 'synced', conflict: null, lastSyncAt: Date.now(), lastError: null });
  }
  async function prepare(g, slot, prefix) {
    await recordLocal(g, snapshot(prefix), { reason: 'found-on-start' });
    setState(g, { status: 'checking' });
    let head;
    try { head = (await call('GET', `/v1/saves/${g}/${slot}`, undefined, { timeout: 8000 })).head; }
    catch (e) { if (e.offline) { setState(g, { status: 'offline', lastError: 'Offline: playing the save in this browser. It uploads when you are back online.' }); return { status: 'offline' }; } setState(g, { status: 'error', lastError: e.message }); return { status: 'error' }; }
    const s = getState(g);
    if (!head) { if (s.localSha) { setState(g, { syncedVersion: 0, syncedSha: null }); await push(g, slot); } else setState(g, { status: 'synced', lastSyncAt: Date.now() }); return { status: getState(g).status }; }
    if (head.sha256 === s.localSha) { setState(g, { syncedVersion: head.version, syncedSha: head.sha256, status: 'synced', conflict: null, lastSyncAt: Date.now() }); return { status: 'synced' }; }
    const localMoved = !!s.localSha && s.localSha !== s.syncedSha;
    const cloudMoved = head.version !== s.syncedVersion;
    if (!localMoved) { await takeCloud(g, slot, head, prefix); return { status: 'synced' }; }
    if (!cloudMoved) { await push(g, slot); return { status: getState(g).status }; }
    setState(g, { status: 'conflict', conflict: head });
    return { ask: { cloud: head, local: { at: s.localAt, device: device().name } } };
  }
  async function resolve(g, slot, choice, prefix) {
    if (!['local', 'cloud'].includes(choice)) throw new Error('Pick a save.');
    const head = (await call('GET', `/v1/saves/${g}/${slot}`)).head;
    if (!head) { setState(g, { conflict: null, syncedVersion: 0, syncedSha: null }); await push(g, slot); return; }
    if (choice === 'cloud') { await backup(g, snapshot(prefix), 'kept-aside-local'); await takeCloud(g, slot, head, prefix); return; }
    try { const d = await call('GET', `/v1/saves/${g}/${slot}/data?version=${head.version}`); await backup(g, d.data, 'kept-aside-cloud'); } catch {}
    setState(g, { syncedVersion: head.version, syncedSha: head.sha256, conflict: null });
    await push(g, slot);
  }

  // ---------- downloads (into this browser) ----------
  const queue = []; let running = false;
  const instKey = () => `lucid.installed`;
  const installed = () => LS.get(instKey(), {});
  const list = () => ({ queue: queue.map(j => ({ ...j })), installed: installed() });
  const tell = () => emit('downloads', list());
  function enqueue(g, kind) {
    if (!g || !g.build) throw new Error('No build to download yet.');
    const have = installed()[g.id];
    if (have && have.version === g.build.version) return list();
    if (queue.find(j => j.game === g.id && ['queued', 'downloading', 'verifying'].includes(j.state))) return list();
    for (let i = queue.length - 1; i >= 0; i--) if (queue[i].game === g.id) queue.splice(i, 1);
    queue.push({ game: g.id, title: g.title, version: g.build.version, sha256: g.build.sha256, size: g.build.size, chunks: g.build.chunks, entry: g.build.entry || 'index.html', state: 'queued', received: 0, error: null, kind: kind || (have ? 'update' : 'install') });
    tell(); run(); return list();
  }
  async function run() {
    if (running) return; running = true;
    try { let j; while ((j = queue.find(x => x.state === 'queued'))) { try { await download(j); } catch (e) { if (j.state !== 'cancelled') { j.state = 'failed'; j.error = e.offline ? 'No connection. Retry when you are back online.' : /quota|full/i.test(e.message) ? 'This browser is out of space for games.' : e.message; } tell(); } } }
    finally { running = false; }
  }
  async function download(j) {
    j.state = 'downloading'; j.received = 0; tell();
    if (navigator.storage && navigator.storage.persist) { try { await navigator.storage.persist(); } catch {} }
    const base = `${j.game}/${j.version}/`;
    const have = new Set(await idbKeys('chunks', base));
    for (let n = 0; n < j.chunks; n++) {
      const key = base + n;
      if (have.has(key)) { const b = await idbGet('chunks', key); j.received += b.byteLength; tell(); continue; }
      const r = await call('GET', `/v1/games/${j.game}/builds/${encodeURIComponent(j.version)}/chunks/${n}`, undefined, { raw: true, timeout: 180000 });
      const reader = r.body.getReader(); const parts = []; let last = 0;
      for (;;) { const { done, value } = await reader.read(); if (done) break; if (j.state === 'cancelled') return; parts.push(value); j.received += value.byteLength; if (Date.now() - last > 150) { tell(); last = Date.now(); } }
      await idbPut('chunks', key, await new Blob(parts).arrayBuffer());
    }
    j.state = 'verifying'; tell();
    const blob = await buildBlob(j.game, j.version, j.chunks);
    const got = await sha(await blob.arrayBuffer());
    if (got !== j.sha256 || blob.size !== j.size) { await idbDelPrefix('chunks', base); throw new Error('Download did not match its fingerprint. Retry to fetch it fresh.'); }
    const inst = installed(); const old = inst[j.game];
    inst[j.game] = { version: j.version, sha256: j.sha256, size: j.size, entry: j.entry, dir: 'This browser', installed_at: Date.now(), chunks: j.chunks };
    LS.set(instKey(), inst);
    if (old && old.version !== j.version) await idbDelPrefix('chunks', `${j.game}/${old.version}/`);
    j.state = 'done'; j.received = j.size; tell(); emit('installed', { game: j.game });
  }
  async function buildBlob(game, version, chunks) {
    const parts = []; for (let n = 0; n < chunks; n++) parts.push(await idbGet('chunks', `${game}/${version}/${n}`));
    return new Blob(parts, { type: 'text/html' });
  }

  // ---------- playing ----------
  const games = new Map(); let current = null;
  const slotOf = g => (g && g.save_adapter && g.save_adapter.slot) || 'main';
  const prefixOf = g => (g && g.save_adapter && g.save_adapter.prefix) || (g.id + '.');
  async function play(id, choice) {
    const g = games.get(id); if (!g) throw new Error('Game not in library.');
    if (current) throw new Error('A game is already open.');
    const inst = installed()[id]; if (!inst) throw new Error('Download the game first.');
    const slot = slotOf(g), prefix = prefixOf(g);
    let status = 'synced';
    if (settings().cloudSaves) {
      if (choice) await resolve(id, slot, choice, prefix);
      else { const p = await prepare(id, slot, prefix); if (p.ask) return { ask: p.ask }; status = p.status; }
    }
    const blob = await buildBlob(id, inst.version, inst.chunks);
    const url = URL.createObjectURL(blob);
    const wrap = document.createElement('div');
    wrap.className = 'player';
    wrap.innerHTML = `<iframe allow="fullscreen; autoplay; gamepad" title="${g.title.replace(/"/g, '')}"></iframe><div class="player-bar"><span class="mono">${g.title.replace(/</g, '')}</span><span class="grow"></span><span class="mono dim" id="player-sync">Cloud save on</span><button class="btn btn-quiet" id="player-full">Full screen (F)</button><button class="btn btn-quiet" id="player-close">Close game</button></div>`;
    document.body.append(wrap);
    const frame = wrap.querySelector('iframe'); frame.src = url;
    // Full screen belongs to the platform (his rule, 12 Dec 2026): F toggles it in every game, and while it is on,
    // Escape goes to the game (its menu / back) instead of leaving full screen. Escape capture uses the Keyboard Lock
    // API (Chrome, Edge, Opera); Firefox and Safari always let Escape leave full screen, browsers don't allow otherwise.
    let lastToggle = 0;
    // his 21 Dec: starting a game takes Catalyst itself full screen (the game fills it), so closing the game keeps you full screen
    const isFull = () => !!document.fullscreenElement;
    const goFull = async () => { if (!isFull()) await document.documentElement.requestFullscreen().catch(() => {}); if (isFull() && navigator.keyboard && navigator.keyboard.lock) await navigator.keyboard.lock(['Escape']).catch(() => {}); };
    // all = leave full screen completely (F); otherwise only step out of the game's full screen (closing the game keeps the platform full screen if it was)
    const leaveFull = async (all = true) => { if (navigator.keyboard && navigator.keyboard.unlock) navigator.keyboard.unlock(); for (let i = 0; i < 3 && all && document.fullscreenElement; i++) await document.exitFullscreen().catch(() => {}); };
    const toggleFull = () => { const n = Date.now(); if (n - lastToggle < 250) return; lastToggle = n; return isFull() ? leaveFull() : goFull(); }; // one press = one toggle, even if the game also handles F
    const onFsChange = () => {
      if (!isFull() && navigator.keyboard && navigator.keyboard.unlock) navigator.keyboard.unlock();
      const b = wrap.querySelector('#player-full'); if (b) b.textContent = isFull() ? 'Exit full screen (F)' : 'Full screen (F)';
      try { frame.contentDocument.dispatchEvent(new Event('fullscreenchange')); } catch {}
    };
    document.addEventListener('fullscreenchange', onFsChange);
    const hookFrame = () => {
      try {
        const w = frame.contentWindow, d = frame.contentDocument;
        if (!w || w.__lucidHooked) return; w.__lucidHooked = true;
        w.lucidPlatform = { version: '0.3', saveNow: () => tick(), fullscreen: { toggle: toggleFull, enter: goFull, exit: () => leaveFull(true) },
          // games award their own medals: lucidPlatform.medal('first-steps') (ids from the game's catalogue entry)
          medal: slug => call('POST', `/v1/games/${id}/medals/${encodeURIComponent(slug)}`, {}).then(r => { if (r.new && r.new.length) emit('medals', r.new); return r; }).catch(() => ({ ok: false })) };
        // a game's own full screen calls go through the platform, so Escape capture works for it too
        w.Element.prototype.requestFullscreen = function () { lastToggle = 0; return Promise.resolve(goFull()); };
        d.exitFullscreen = () => { lastToggle = 0; return Promise.resolve(leaveFull(true)); };
        Object.defineProperty(d, 'fullscreenElement', { configurable: true, get: () => (isFull() ? d.documentElement : null) });
        w.addEventListener('keydown', e => {
          if (e.code !== 'KeyF' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
          const el = d.activeElement; if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
          toggleFull();
        }, true);
        w.focus();
      } catch {}
    };
    frame.addEventListener('load', hookFrame);
    const early = setInterval(() => { try { if (frame.contentDocument && frame.contentDocument.URL.startsWith('blob:') && frame.contentDocument.readyState !== 'uninitialized') hookFrame(); if (frame.contentWindow && frame.contentWindow.__lucidHooked) clearInterval(early); } catch {} }, 20);
    setTimeout(() => clearInterval(early), 60000);
    let hideT; wrap.addEventListener('mousemove', () => { wrap.classList.add('show-bar'); clearTimeout(hideT); hideT = setTimeout(() => wrap.classList.remove('show-bar'), 2200); });
    const started = Date.now();
    current = { id, wrap, url, started };
    call('POST', '/v1/presence', { game: id }).catch(() => {});
    emit('running', { game: id, running: true });
    let pushT = null;
    const tick = async (final) => {
      await recordLocal(id, snapshot(prefix), { reason: final ? 'exit' : 'play', force: final });
      if (!settings().cloudSaves) return;
      clearTimeout(pushT);
      const go = () => push(id, slot, { gameVersion: inst.version }).then(() => { const el = wrap.querySelector('#player-sync'); if (el) el.textContent = { synced: 'Saved to cloud', offline: 'Offline · saved here', conflict: 'Cloud has another save', uploading: 'Saving…' }[getState(id).status] || 'Cloud save on'; });
      if (final) await go(); else pushT = setTimeout(go, 20000);
    };
    const iv = setInterval(() => tick(false), 15000);
    wrap.querySelector('#player-full').onclick = () => { toggleFull(); try { frame.contentWindow.focus(); } catch {} };
    wrap.querySelector('#player-close').onclick = async () => {
      clearInterval(iv);
      await tick(true);
      clearInterval(early); document.removeEventListener('fullscreenchange', onFsChange);
      await leaveFull(false);
      wrap.remove(); URL.revokeObjectURL(url); current = null;
      try { await call('POST', `/v1/library/${id}/played`, { seconds: Math.round((Date.now() - started) / 1000) }); } catch {}
      call('POST', '/v1/presence', { game: '' }).catch(() => {});
      emit('running', { game: id, running: false }); emit('library-changed', {});
    };
    goFull();
    return { status };
  }
  // Closing the tab mid-game: progress is still in this browser's storage; the next visit picks it up and uploads it.
  addEventListener('pagehide', () => { if (current) { const g = games.get(current.id); try { const s = snapshot(prefixOf(g)); if (s) localStorage.setItem('lucid.lastExit', String(Date.now())); } catch {} } });

  // retry waiting uploads
  async function retryAll() { if (!token || !settings().cloudSaves) return; for (const [id, g] of games) { const st = publicState(id); if (st.pending && !st.conflict && (!current || current.id !== id)) await push(id, slotOf(g)); } }
  setInterval(retryAll, 60000); addEventListener('online', retryAll);

  // ---------- library ----------
  async function library() {
    let r, online = true;
    try { r = await call('GET', '/v1/library'); LS.set(`lucid.libcache.${uid()}`, r); }
    catch (e) { if (!e.offline) throw e; r = LS.get(`lucid.libcache.${uid()}`, { games: [] }); online = false; }
    const inst = installed();
    LS.set('lucid.prefixes', [...new Set([...prefixes(), ...r.games.map(prefixOf)])]);
    const out = r.games.map(g => {
      games.set(g.id, g);
      const i = inst[g.id] || null;
      if (online && settings().autoUpdate && i && g.build && i.version !== g.build.version && !(current && current.id === g.id)) setTimeout(() => enqueue(g, 'update'), 0);
      return { ...g, installed: i, update: !!(i && g.build && i.version !== g.build.version), running: !!(current && current.id === g.id), sync: publicState(g.id),
        artUrl: Object.fromEntries(['cover', 'hero', 'cover_video', 'hero_video'].map(k => [k, g.art[k] ? `${API}/v1/assets/${g.art[k]}` : null])) };
    });
    if (online) retryAll();
    return { games: out, online };
  }
  async function signedIn(r) { setToken(r.token); LS.set('lucid.user', r.user); await switchUser(r.user.id); return r; }

  const H = {
    boot: async () => ({ signedIn: !!token, device: device(), api: API, version: VERSION, settings: settings(), user: user(), platform: 'web' }),
    register: async b => { const r = await signedIn(await call('POST', '/v1/auth/register', { email: b.email, handle: b.handle, password_key: await pwKey(b.email, b.password), device: device() })); return { user: r.user, recovery_code: r.recovery_code }; },
    login: async b => { const r = await signedIn(await call('POST', '/v1/auth/login', { email: b.email, password_key: await pwKey(b.email, b.password, false), device: device() })); return { user: r.user }; },
    recover: async b => { const r = await signedIn(await call('POST', '/v1/auth/recover', { email: b.email, recovery_code: b.recovery_code, new_password_key: await pwKey(b.email, b.new_password), device: device() })); return { user: r.user, recovery_code: r.recovery_code }; },
    logout: async () => { try { await call('POST', '/v1/auth/logout'); } catch {} setToken(null); return { ok: true }; },
    me: async () => { const r = await call('GET', '/v1/me'); LS.set('lucid.user', r.user); await switchUser(r.user.id); return r; },
    updateMe: async b => { const r = await call('PATCH', '/v1/me', b); LS.set('lucid.user', r.user); return r; },
    changePassword: async b => { const email = (user() || {}).email; return call('POST', '/v1/me/password', { current_password_key: await pwKey(email, b.current_password, false), new_password_key: await pwKey(email, b.new_password) }); },
    devices: () => call('GET', '/v1/devices'),
    signOutDevice: id => call('DELETE', '/v1/devices/' + encodeURIComponent(id)),
    library,
    install: id => enqueue(games.get(id), 'install'),
    cancel: id => { const j = queue.find(x => x.game === id && ['queued', 'downloading'].includes(x.state)); if (j) { j.state = 'cancelled'; tell(); } return list(); },
    retry: id => { const j = queue.find(x => x.game === id && x.state === 'failed'); if (j) { j.state = 'queued'; j.error = null; tell(); run(); } return list(); },
    clearDownloads: () => { for (let i = queue.length - 1; i >= 0; i--) if (['done', 'cancelled'].includes(queue[i].state)) queue.splice(i, 1); tell(); return list(); },
    uninstall: async id => { if (current && current.id === id) throw new Error('Close the game first.'); const inst = installed(); if (inst[id]) await idbDelPrefix('chunks', `${id}/`); delete inst[id]; LS.set(instKey(), inst); emit('installed', { game: id }); return list(); },
    downloads: () => list(),
    play: (id, choice) => play(id, choice),
    syncNow: async id => { await push(id, slotOf(games.get(id))); return publicState(id); },
    saveState: id => publicState(id),
    openBackups: () => null,
    settings: () => settings(),
    setSettings: p => { LS.set('lucid.settings', { ...settings(), ...p }); return settings(); },
    chooseInstallDir: () => settings(),
    // Catalyst v0.2: Lucid ID, medals, players, store (screens call the API through this one door)
    api: (method, path, body) => call(method, path, body),
    giftFile: async id => (await call('GET', `/v1/arcade/gifts/${encodeURIComponent(id)}/file`, undefined, { raw: true, timeout: 180000 })).blob(),
    config: () => call('GET', '/v1/config'),
    oauthStart: async (provider, extra) => (await call('POST', `/v1/auth/oauth/${provider}/start`, extra || {})).url,
    oauthFinish: async code => { const r = await call('POST', '/v1/auth/oauth/finish', { code, device: device() }); await signedIn(r); return r; },
    storage: async () => { let quota = 0, usage = 0; try { const e = await navigator.storage.estimate(); quota = e.quota; usage = e.usage; } catch {} return { installed: Object.values(installed()).reduce((a, i) => a + (i.size || 0), 0), installDir: 'This browser', dataDir: 'This browser', quota, usage }; },
  };
  window.lucid = {
    call: async (name, ...args) => { try { return { ok: true, data: await H[name](...args) }; } catch (e) { return { ok: false, error: e.message, code: e.code || (e.offline ? 'offline' : null), status: e.status || 0 }; } },
    on: (ev, fn) => { (listeners[ev] = listeners[ev] || []).push(fn); return () => { listeners[ev] = listeners[ev].filter(x => x !== fn); }; },
  };
})();
