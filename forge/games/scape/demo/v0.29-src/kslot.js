// ===== kslot.js · v0.34.1 · SAVE SLOTS + THE JUMP IS A REAL SAVE (his ask 13 Dec 2026) ========================================
// - Up to 4 save files. Slot 1 is the old single save (same key, so every existing save is already slot 1).
// - Continue: one save = straight in; more = pick which. New game: pick a slot (a full one asks once more before it's overwritten).
// - Jump to a story beat: pick the beat, then the slot. It's a real start, like New game: it autosaves there and Continue resumes it.
// - The old "kept aside" save from the jump menu (if any) moves into the first empty slot, so nothing is lost.
const SLOT = {n: 4, curKey: 'scape.slot.cur', el: null, saved: null, i0: 0, mode: '', beat: -1, arm: 0, played: false};
const slotKey = i => i === 1 ? 'scape.save.v013' : 'scape.save.v013.s' + i;
const slotRaw = i => { try { return localStorage.getItem(slotKey(i)); } catch (e) { return null; } };
const slotCur = () => { let i = 1; try { i = +localStorage.getItem(SLOT.curKey) || 1; } catch (e) {} return Math.min(SLOT.n, Math.max(1, i)); };
function slotUse(i) { SAVE_KEY = slotKey(i); try { localStorage.setItem(SLOT.curKey, String(i)); } catch (e) {} }
slotUse(slotCur());
try { const mine = localStorage.getItem(MINE27);
  if (mine) { let put = 0; for (let i = 1; i <= SLOT.n && !put; i++) if (!slotRaw(i)) put = i;
    if (put) { localStorage.setItem(slotKey(put), mine); localStorage.removeItem(MINE27); localStorage.removeItem(ACT27); } } } catch (e) {}
const slotFilled = () => { const r = []; for (let i = 1; i <= SLOT.n; i++) if (slotRaw(i)) r.push(i); return r; };
const SLOT_PLACE = {out: 'the ranch', house: 'the ranch house', barn: 'the ranch', haven: 'the first haven', circle: 'the stones', wild: 'the outlands',
  shed17: 'the haven shed', mall17r: 'the swallowed mall', pond: 'Pond Country', lamp38: 'the lighthouse', cel46: 'the smugglers\' cellar', hold48: 'the ferry', ferry48: 'the ferry'};
function slotLabel(i) { const raw = slotRaw(i); if (!raw) return 'Slot ' + i + ' · empty';
  let d; try { d = JSON.parse(raw); } catch (e) { return 'Slot ' + i + ' · a save'; }
  const day = d.story && d.story.day ? 'Day ' + d.story.day : '', where = SLOT_PLACE[d.scene] || 'on the road';
  let when = ''; if (d.t) { const t = new Date(d.t); when = t.toLocaleDateString('en-AU', {day: 'numeric', month: 'short'}) + ', ' + t.toLocaleTimeString('en-AU', {hour: 'numeric', minute: '2-digit'}); }
  return 'Slot ' + i + ' · ' + [day, where, when && 'saved ' + when].filter(Boolean).join(' · '); }
{ const st = document.createElement('style');
  st.textContent = '#slot49{position:fixed;inset:0;z-index:61;display:none;align-items:center;justify-content:center;background:rgba(10,8,16,.72)}#slot49.on{display:flex}' +
    '#slot49 .box{background:rgba(24,18,30,.94);border:2px solid rgba(243,230,207,.4);border-radius:10px;padding:18px 22px;max-height:86vh;overflow:auto;min-width:360px}' +
    '#slot49 h3{margin:0 0 4px;font:600 20px/1.2 "Pixelify Sans",sans-serif;color:#fff3dc}#slot49 p{margin:0 0 12px;font:500 13px/1.35 "Pixelify Sans",sans-serif;color:#cdbfa8}' +
    '#slot49 button{display:block;width:100%;text-align:left;margin:3px 0;padding:7px 10px;font:600 15px/1.2 "Pixelify Sans",sans-serif;color:#f3e6cf;background:transparent;border:1px solid transparent;border-radius:6px;cursor:pointer}' +
    '#slot49 button.sel{background:rgba(243,230,207,.14);border-color:rgba(243,230,207,.45)}#slot49 button.cur{color:#ffd36b}#slot49 button.warn{color:#ff9d7a}#slot49 button:disabled{opacity:.4;cursor:default}';
  document.head.appendChild(st); }
function slotOpen(mode, beat) {
  SLOT.mode = mode; SLOT.beat = beat ?? -1; SLOT.arm = 0;
  let el = SLOT.el; if (!el) { el = SLOT.el = document.createElement('div'); el.id = 'slot49'; document.body.appendChild(el); }
  const T = {cont: ['Continue', 'Pick a save.'], new: ['New game', 'Pick a slot for the new game.'],
    jump: ['Start from: ' + (JUMP27[SLOT.beat] ? JUMP27[SLOT.beat][1] : 'a story beat'), 'Pick a slot. This becomes a real save, and Continue picks it up later.']}[mode];
  el.innerHTML = '<div class="box"><h3></h3><p></p></div>'; el.querySelector('h3').textContent = T[0]; el.querySelector('p').textContent = T[1];
  const box = el.firstChild, btns = [], cur = slotCur();
  const add = (m, txt, cls, dis) => { const b = document.createElement('button'); b.dataset.m = m; b.textContent = txt; if (cls) b.className = cls; if (dis) b.disabled = true; box.appendChild(b); btns.push(b);
    b.addEventListener('click', () => { if (b.disabled) return; menuI = btns.indexOf(b); menuGo(m); }); b.addEventListener('mouseenter', () => { if (b.disabled) return; menuI = btns.indexOf(b); menuSync(); }); };
  for (let i = 1; i <= SLOT.n; i++) add('s49_' + i, slotLabel(i) + (i === cur && slotRaw(i) ? '  (last played)' : ''), i === cur ? 'cur' : '', mode === 'cont' && !slotRaw(i));
  add('s49_back', 'Back');
  if (!SLOT.saved) { SLOT.saved = MENU.splice(0, MENU.length, ...btns); SLOT.i0 = menuI; } else MENU.splice(0, MENU.length, ...btns);
  menuI = Math.max(0, btns.findIndex(b => !b.disabled && b.classList.contains('cur'))); if (btns[menuI].disabled) menuI = btns.findIndex(b => !b.disabled);
  el.classList.add('on'); menuSync(); }
function slotClose() { if (!SLOT.saved) return; MENU.splice(0, MENU.length, ...SLOT.saved); SLOT.saved = null; SLOT.el.classList.remove('on'); menuI = SLOT.i0; menuSync(); }
// switching saves mid-session: wipe this session's story flags first (as New game does), so nothing from one run leaks into the other
function slotFresh() { if (!SLOT.played) return; for (const k of Object.keys(story)) if (typeof story[k] === 'boolean') story[k] = false; }
{ const sp0 = startPlay; startPlay = function () { SLOT.played = true; return sp0.apply(this, arguments); }; }
{ const ms0 = menuSync; menuSync = function () { if (SLOT.saved) { MENU.forEach((b, i) => b.classList.toggle('sel', i === menuI)); const b = MENU[menuI]; if (b) b.scrollIntoView({block: 'nearest'}); return; } return ms0(); }; }
{ const go49 = menuGo; menuGo = function (m) {
    if (m === 's49_back') { const mode = SLOT.mode, was = SLOT.saved; slotClose(); if (was && mode === 'jump') return jump27Open(); return; }
    if (/^s49_\d$/.test(m)) { const i = +m.slice(4), full = !!slotRaw(i), mode = SLOT.mode;
      if (mode === 'cont') { if (!full) return; slotClose(); slotFresh(); slotUse(i); return go49('cont'); }
      if (full && SLOT.arm !== i) { SLOT.arm = i; MENU.forEach(x => { const n = /^s49_(\d)$/.exec(x.dataset.m); if (n && x.classList.contains('warn')) { x.classList.remove('warn'); x.textContent = slotLabel(+n[1]); } }); const b = MENU[menuI]; if (b) { b.textContent = 'Slot ' + i + ' · overwrite this save? Press again to confirm'; b.classList.add('warn'); } return; }
      if (mode === 'new') { slotClose(); slotUse(i); confirmNew = true; return go49('new'); }
      if (mode === 'jump') { const j = JUMP27[SLOT.beat]; if (!j) return; slotClose(); slotFresh(); slotUse(i);
        try { const d = JSON.parse(j[2]); d.t = Date.now(); d.why = 'jump'; localStorage.setItem(SAVE_KEY, JSON.stringify(d)); } catch (e) { return; }
        return go49('cont'); }
      return; }
    if (m === 'cont') { const f = slotFilled(); if (!f.length) return; if (f.length === 1) { if (f[0] !== slotCur()) slotFresh(); slotUse(f[0]); return go49('cont'); } return slotOpen('cont'); }
    if (m === 'new') { if (!slotFilled().length) { slotUse(1); confirmNew = true; return go49('new'); } return slotOpen('new'); }
    if (/^j\d+$/.test(m)) { const k = +m.slice(1); if (!JUMP27[k]) return; jump27Close(); return slotOpen('jump', k); }
    if (m === 'jmine') return;   // gone: the kept-aside save now lives in its own slot
    return go49(m); }; }
// Continue on the title lights up when any slot has a save
{ window.slotAny = () => slotFilled().length > 0;
  const ms1 = menuSync; menuSync = function () { const r = ms1(); if (!SLOT.saved && !jump27.saved) { const c = titleEl.querySelector('[data-m=cont]'); if (c) c.disabled = !slotAny(); } return r; }; }
{ const jo0 = jump27Open; jump27Open = function () { const r = jo0.apply(this, arguments); const p = jump27.el && jump27.el.querySelector('p');
    if (p) p.textContent = 'Pick a beat, then a save slot. It starts there like a new game and saves as you play; Continue picks it up.'; return r; }; }
window.__slot = {SLOT, slotKey, slotCur, slotUse, slotFilled, slotLabel, ev: s => eval(s)};
