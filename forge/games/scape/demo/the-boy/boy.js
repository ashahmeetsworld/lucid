// ===== boy.js · v0.99.54 · THE BOY (Ashah's pick, 26 Dec 2026: "ship him to the game as the only version") ======================
// One boy, no choosing. He is a set of day sheets; the gold / dusk / night / indoor light is worked out here.
// Every save, every story-beat jump and Dungeon Mode gets him. An old story.boy in a save is dropped.
const BOY60 = /*BOY*/0;
const BOYS60 = {img: {}, ready: false, on: false, load: null};   // the game waits for load, then calls boyApply before the title shows
const cv60 = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
BOYS60.load = Promise.all(['walk', 'punch', 'moves', 'kneel'].map(k => { const im = BOYS60.img[k] = new Image(); im.src = 'data:image/png;base64,' + BOY60.boy[k]; return im.decode(); }))
  .then(() => { BOYS60.ready = true; }).catch(e => console.warn('the boy did not load', e));   // never holds the game up
function boySheet60(k, st) { const im = BOYS60.img[k], c = cv60(im.width, im.height), q = c.getContext('2d', {willReadFrequently: true}); q.drawImage(im, 0, 0);
  const A = BOY60.light[st]; if (!A) return c; const id = q.getImageData(0, 0, c.width, c.height), d = id.data, M = new Map();
  for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const key = d[i] << 16 | d[i + 1] << 8 | d[i + 2]; let o = M.get(key);
    if (!o) M.set(key, o = [0, 1, 2].map(j => Math.max(0, Math.min(255, Math.round(d[i] * A[0][j] + d[i + 1] * A[1][j] + d[i + 2] * A[2][j] + A[3][j])))));
    d[i] = o[0]; d[i + 1] = o[1]; d[i + 2] = o[2]; }
  q.putImageData(id, 0, 0); return c; }
function boySize60(w, p, m) { [HB.w, HB.h, HB.ox, HB.oy] = w; [PCF.w, PCF.h, PCF.ox, PCF.oy] = p; [MCF.w, MCF.h, MCF.ox, MCF.oy] = m;
  hc.width = HB.w; hc.height = HB.h; pc.width = PCF.w; pc.height = PCF.h; mc.width = MCF.w; mc.height = MCF.h; for (const q of [hg, pg, mg]) q.imageSmoothingEnabled = false;
  for (const c of ghostPool) { c.width = Math.max(PCF.w, HB.w); c.height = Math.max(PCF.h, HB.h); } slip.ghosts.length = 0; curSpr = null; pcLive = false; }
// dress the hero, once
function boyApply() { if (BOYS60.on || !BOYS60.ready) return; BOYS60.on = true; const G = BOY60.geo, D = BOY60.boy, K = D.skin;
  for (const [T, k] of [[sheet, 'walk'], [PSHEET, 'punch'], [MSHEET, 'moves']]) for (const s of Object.keys(T)) T[s] = boySheet60(k, s);
  const kn = boySheet60('kneel', 'day'); Object.defineProperty(IMP8, 'kneelboy', {get: () => kn, set() {}, configurable: true});   // the old drawing may still be loading: it can't overwrite this
  SLV50.boy = [K[0], K[2], K[3], K[1]]; Object.assign(SKIN50.boy, {d: K[1], m: K[3], l: K[4]});   // close-up of his arm: a tee, so it's bare
  BOYK60.on = {knee: [D.pants[2], D.pants[3], D.pants[1]], shoe: D.shoe[2]};
  boySize60(G.walk, G.punch, G.moves);
  const u = (k, s) => boySheet60(k, s).toDataURL(), geo = ([w, h, ox, oy]) => ({w, h, ox, oy});
  window.__BOYPACK = {hero: u('walk', 'night'), punch: u('punch', 'night'), moves: u('moves', 'night'), day: u('walk', 'day'), hb: geo(G.walk), p: geo(G.punch), m: geo(G.moves)}; }
// the dungeons and the city run in frames of their own: he gets handed in
window.__boyDoc = t => { boyApply(); const k = window.__BOYPACK; return k ? t.replace('<head>', () => '<head><script>window.__BOY=' + JSON.stringify(k) + '</' + 'script>') : t; };
{ const l0 = loadGame; loadGame = function () { const r = l0.apply(this, arguments); delete story.boy; boyApply(); return r; };
  const n0 = newGame; newGame = function () { const r = n0.apply(this, arguments); delete story.boy; boyApply(); return r; }; }
