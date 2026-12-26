// ===== kboy.js · v0.99.52 · PICK YOUR BOY (Ashah's ask 26 Dec 2026) ==============================================================
// New game asks which of the five boys you are, and his hair. The choice lives in the save (story.boy), so every slot keeps its own boy.
// A save from before this has no choice in it: it keeps the boy it had. A story-beat jump uses the last boy picked on this PC.
// Each boy is one set of day sheets with his hair in marker colours; hair, and the gold / dusk / night / indoor light, are worked out here.
const BOY60 = /*BOYS*/0;
const PICK60 = {n: 3, h: 1, on: false, go: null, el: null, img: {}, ready: false, lastKey: 'scape.boy.last', now: ''};
const OLD60 = {hb: {...HB}, p: [PCF.w, PCF.h, PCF.ox, PCF.oy], m: [MCF.w, MCF.h, MCF.ox, MCF.oy], slv: null, sheets: null, kneel: null};
const cv60 = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const hex60 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
Promise.all(BOY60.order.flatMap(n => ['walk', 'punch', 'moves', 'kneel'].map(k => { const im = PICK60.img[n + k] = new Image(); im.src = 'data:image/png;base64,' + BOY60.boys[n][k]; return im.decode().catch(() => {}); })))
  .then(() => { PICK60.ready = true; if (!TITLE) boyApply(); if (PICK60.on) pickDraw60(); });
// one sheet in this hair and this light
function boySheet60(n, k, h, st) { const im = PICK60.img[n + k], c = cv60(im.width, im.height), q = c.getContext('2d', {willReadFrequently: true}); q.drawImage(im, 0, 0);
  const id = q.getImageData(0, 0, c.width, c.height), d = id.data, H = BOY60.hair[h][1].map(x => hex60('#' + x)), A = BOY60.light[st], M = new Map();
  for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const key = d[i] << 16 | d[i + 1] << 8 | d[i + 2]; let o = M.get(key);
    if (!o) { o = d[i] === 255 && d[i + 1] === 0 && d[i + 2] >= 240 && d[i + 2] <= 244 ? H[d[i + 2] - 240] : [d[i], d[i + 1], d[i + 2]];
      if (A) o = [0, 1, 2].map(j => Math.max(0, Math.min(255, Math.round(o[0] * A[0][j] + o[1] * A[1][j] + o[2] * A[2][j] + A[3][j])))); M.set(key, o); }
    d[i] = o[0]; d[i + 1] = o[1]; d[i + 2] = o[2]; }
  q.putImageData(id, 0, 0); return c; }
function boySize60(w, p, m) { Object.assign(HB, w); [PCF.w, PCF.h, PCF.ox, PCF.oy] = p; [MCF.w, MCF.h, MCF.ox, MCF.oy] = m;
  hc.width = HB.w; hc.height = HB.h; pc.width = PCF.w; pc.height = PCF.h; mc.width = MCF.w; mc.height = MCF.h; for (const q of [hg, pg, mg]) q.imageSmoothingEnabled = false;
  for (const c of ghostPool) { c.width = Math.max(PCF.w, HB.w); c.height = Math.max(PCF.h, HB.h); } slip.ghosts.length = 0; curSpr = null; pcLive = false; }
// dress the hero as this save's boy (or put today's boy back)
function boyApply() { const B = story.boy, ok = B && BOY60.boys[B.n] && BOY60.hair[B.h], key = ok ? B.n + '.' + B.h : ''; if (ok && !PICK60.ready) return;
  if (!OLD60.sheets) { if (key === '') { PICK60.now = ''; return; } OLD60.sheets = [{...sheet}, {...PSHEET}, {...MSHEET}]; OLD60.kneel = IMP8.kneelboy; OLD60.slv = SLV50.boy; }
  if (key === PICK60.now) return; PICK60.now = key; window.__BOYPACK = null; BOYK60.on = null;
  if (!ok) { Object.assign(sheet, OLD60.sheets[0]); Object.assign(PSHEET, OLD60.sheets[1]); Object.assign(MSHEET, OLD60.sheets[2]); IMP8.kneelboy = OLD60.kneel; SLV50.boy = OLD60.slv; boySize60(OLD60.hb, OLD60.p, OLD60.m); return; }
  const G = BOY60.geo, D = BOY60.boys[B.n];
  for (const [T, k] of [[sheet, 'walk'], [PSHEET, 'punch'], [MSHEET, 'moves']]) for (const s of Object.keys(OLD60.sheets[0])) T[s] = boySheet60(B.n, k, B.h, s);
  IMP8.kneelboy = boySheet60(B.n, 'kneel', B.h, 'day'); SLV50.boy = [D.top[0], D.top[2], D.top[3], D.top[1]]; BOYK60.on = {knee: [D.pants[2], D.pants[3], D.pants[1]], shoe: D.shoe[2]};
  boySize60({w: G.walk[0], h: G.walk[1], ox: G.walk[2], oy: G.walk[3]}, G.punch, G.moves);
  boyPack60(B); }
// the dungeons and the city run in frames of their own: they get the same boy handed in (from the title's Dungeon Mode: the last boy picked)
function boyPack60(B) { const G = BOY60.geo, u = (k, s) => boySheet60(B.n, k, B.h, s).toDataURL(), geo = ([w, h, ox, oy]) => ({w, h, ox, oy});
  return window.__BOYPACK = {hero: u('walk', 'night'), punch: u('punch', 'night'), moves: u('moves', 'night'), day: u('walk', 'day'), hb: geo(G.walk), p: geo(G.punch), m: geo(G.moves)}; }
window.__boyDoc = t => { let k = window.__BOYPACK; if (TITLE) { const B = boyLast60(); k = B && PICK60.ready ? boyPack60(B) : null; window.__BOYPACK = null; PICK60.now = null; }
  return k ? t.replace('<head>', () => '<head><script>window.__BOY=' + JSON.stringify(k) + '</' + 'script>') : t; };
function boyLast60() { try { const b = JSON.parse(localStorage.getItem(PICK60.lastKey)); return b && BOY60.boys[b.n] && BOY60.hair[b.h] ? {n: b.n, h: b.h} : null; } catch (e) { return null; } }
{ const l0 = loadGame; loadGame = function () { delete story.boy; const r = l0.apply(this, arguments);
    if (r) { let d = null; try { d = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) {} if (d && d.why === 'jump' && !story.boy) { const b = boyLast60(); if (b) { story.boy = b; try { d.story = {...d.story, boy: b}; localStorage.setItem(SAVE_KEY, JSON.stringify(d)); } catch (e) {} } } boyApply(); } return r; };
  const n0 = newGame; newGame = function () { delete story.boy; if (PICK60.chosen) story.boy = PICK60.chosen; PICK60.chosen = null; const r = n0.apply(this, arguments); boyApply(); return r; }; }
// ---- the screen ----
{ const st = document.createElement('style'); st.textContent = '#title.pick60 .menu,#title.pick60 .tagline{visibility:hidden}' +
  '#pick60{position:fixed;inset:0;z-index:62;display:none;font-family:"Pixelify Sans",sans-serif;color:#fff3dc;background:linear-gradient(rgba(8,8,24,0) 24%,rgba(8,8,24,.55) 36%)}#pick60.on{display:block}' +
  '#pick60 .in{position:absolute;left:0;right:0;top:32vh;display:flex;flex-direction:column;align-items:center;gap:2.2vh}#pick60 h2{margin:0;font:600 clamp(20px,4.2vh,38px)/1 "Pixelify Sans",sans-serif;text-shadow:0 3px 0 #14101f}' +
  '#pick60 .boys{display:flex;gap:min(1.2vw,2vh)}#pick60 .boy{width:min(16vw,26vh);height:31vh;padding:0;border:3px solid #080a14;border-radius:10px;background:rgba(18,20,44,.62);cursor:pointer;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}' +
  '#pick60 .boy canvas{position:static;inset:auto;transform:none;margin:0 0 8px;flex:none;image-rendering:pixelated;filter:brightness(.8)}#pick60 .boy.sel{border-color:#f4ecdc;background:rgba(244,236,220,.18)}#pick60 .boy.sel canvas{filter:none}' +
  '#pick60 .hair{display:flex;align-items:center;gap:12px;font:600 clamp(16px,2.6vh,24px)/1 "Pixelify Sans",sans-serif}#pick60 .hair span{min-width:9em;text-align:right;margin-left:-9em}#pick60 .hair button{width:clamp(28px,5vh,46px);height:clamp(28px,5vh,46px);padding:0;border:3px solid #080a14;border-radius:7px;cursor:pointer}#pick60 .hair button.sel{border-color:#f4ecdc}' +
  '#pick60 .go{display:flex;gap:18px}#pick60 .go button{min-width:150px;font:600 clamp(16px,2.6vh,23px)/1 "Pixelify Sans",sans-serif;padding:12px 18px 13px;border:2px solid #080a14;border-radius:8px;cursor:pointer;background:#161a30;color:#fff3dc}#pick60 .go .start{background:#f4ecdc;color:#3a2618}' +
  '#pick60 .keys{font:500 clamp(12px,1.9vh,16px)/1 "Pixelify Sans",sans-serif;color:#cdbfa8}'; document.head.appendChild(st); }
function pickOpen60(go) { const P = PICK60; P.go = go; P.on = true; P.t0 = performance.now(); const b = boyLast60(); if (b) { P.n = b.n; P.h = b.h; } else P.h = BOY60.boys[P.n].hair;
  if (!P.el) { const el = P.el = document.createElement('div'); el.id = 'pick60'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Pick your boy');
    el.innerHTML = '<div class="in"><h2>Pick your boy</h2><div class="boys"></div><div class="hair"><span>Hair</span></div><div class="go"><button type="button" class="back">Back</button><button type="button" class="start">\u25B8 Start</button></div><div class="keys">\u2190 \u2192 boy \u00b7 \u2191 \u2193 hair \u00b7 Enter start \u00b7 Esc back</div></div>';
    BOY60.order.forEach((n, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'boy'; b.dataset.n = n; b.setAttribute('aria-label', 'Boy ' + (i + 1)); b.appendChild(cv60(BOY60.geo.walk[0], BOY60.geo.walk[1])); b.addEventListener('click', () => pickSet60(n)); b.addEventListener('dblclick', pickGo60); el.querySelector('.boys').appendChild(b); });
    BOY60.hair.forEach(([name, r], i) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.h = i; b.title = name; b.setAttribute('aria-label', name + ' hair'); b.style.background = '#' + r[3]; b.addEventListener('click', () => pickSet60(P.n, i)); el.querySelector('.hair').appendChild(b); });
    el.querySelector('.back').addEventListener('click', pickClose60); el.querySelector('.start').addEventListener('click', pickGo60); document.body.appendChild(el); }
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); titleEl.classList.add('pick60'); P.el.classList.add('on'); pickDraw60(); P.iv = setInterval(pickDraw60, 130); }
function pickClose60() { const P = PICK60; if (!P.on) return; P.on = false; P.go = null; clearInterval(P.iv); P.el.classList.remove('on'); titleEl.classList.remove('pick60'); menuSync(); }
function pickSet60(n, h) { const P = PICK60; if (h === undefined) h = P.touched ? P.h : BOY60.boys[n].hair; else P.touched = true; P.n = n; P.h = h; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); pickDraw60(); }
function pickGo60() { const P = PICK60, go = P.go; if (!P.on || !go || !P.ready) return; P.chosen = {n: P.n, h: P.h}; try { localStorage.setItem(P.lastKey, JSON.stringify(P.chosen)); } catch (e) {} pickClose60(); go(); }
function pickDraw60() { const P = PICK60; if (!P.on || !P.ready) return; const [w, h] = BOY60.geo.walk, t = Math.floor((performance.now() - P.t0) / 130), room = P.el.querySelector('.boy').clientHeight - 14, k = Math.max(2, Math.floor(room / h * (devicePixelRatio || 1)) / (devicePixelRatio || 1));
  for (const b of P.el.querySelectorAll('.boy')) { const n = +b.dataset.n, on = n === P.n, c = b.firstChild, q = c.getContext('2d'), H = on ? P.h : P.touched ? P.h : BOY60.boys[n].hair, key = n + '.' + H; P.sh = P.sh || {}; const S = P.sh[key] = P.sh[key] || boySheet60(n, 'walk', H, 'day');
    const kk = on ? k : Math.max(2, k * .78); b.classList.toggle('sel', on); c.style.width = Math.round(w * kk) + 'px'; c.style.height = Math.round(h * kk) + 'px'; q.clearRect(0, 0, w, h); q.drawImage(S, (on ? 2 + t % 4 : 0) * w, 0, w, h, 0, 0, w, h); }
  P.el.querySelectorAll('.hair button').forEach(b => b.classList.toggle('sel', +b.dataset.h === P.h)); P.el.querySelector('.hair span').textContent = BOY60.hair[P.h][0] + ' hair'; }
function pickKey60(e) { const P = PICK60, O = BOY60.order, k = e.code; if (k === 'KeyF') return; e.preventDefault(); if (e.repeat && (k === 'Enter' || k === 'Space')) return;
  if (k === 'ArrowLeft' || k === 'KeyA') pickSet60(O[(O.indexOf(P.n) + O.length - 1) % O.length]); else if (k === 'ArrowRight' || k === 'KeyD') pickSet60(O[(O.indexOf(P.n) + 1) % O.length]);
  else if (k === 'ArrowDown' || k === 'KeyS') pickSet60(P.n, (P.h + 1) % BOY60.hair.length); else if (k === 'ArrowUp' || k === 'KeyW') pickSet60(P.n, (P.h + BOY60.hair.length - 1) % BOY60.hair.length);
  else if (k === 'Enter' || k === 'Space') pickGo60(); else if (k === 'Escape' || k === 'Backspace') pickClose60(); }
window.__boy = {PICK60, BOY60, ev: s => eval(s)};
