// =====================================================================================================================
// v0.29 · kfix29.js: art fixes from the glitch + art check r1 (qa/m3m4-v0.29/glitch-art-r1.md). Loads after k38. Wrappers only.
//   S2-3 the fig (ep 9): a bespoke wide old fig (grey elephant-skin trunk, spreading arms, dark leaves), trunk block to match.
//   S2-4 the sister (ep 9): her own sprite row, an old woman (grey bun + plait, plum pinafore, long skirt, the pot and shoot).
//   S2-2 the keeper (ep 12): once his knees are done (night 2, the end), a kitchen chair with a rug at his spot; he sits in it.
//   S2-5 the Ranger: never settles in a prop or within ~12 px of a person; nudged to the nearest clear spot beside the boy.
//   S3-5 the farm notes tree: painted in the house style (coloured outline, 4 tones, lit lip, dark underline).
//   S3-4 the HUD quest line: a soft dark backing so it reads on bright desert.
// Wraps: v17WildItems, wlBlock, drawFolk, fol14Member, f14room, story13After. Redefines fig35Draw (k35's function declaration).
// =====================================================================================================================
const ART29 = {};
{ const mk = (name, w, h, ax, ay, fn, opt = {}) => {
    const buf = new Array(w * h).fill(null);
    const S = {w, h, buf,
      px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) buf[y * w + x] = c || null; },
      get(x, y) { return x >= 0 && y >= 0 && x < w && y < h ? buf[y * w + x] : null; },
      rect(x, y, ww, hh, c) { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) S.px(x + i, y + j, c); },
      ell(ex, ey, rx, ry, c) { for (let y = Math.floor(ey - ry); y <= ey + ry; y++) for (let x = Math.floor(ex - rx); x <= ex + rx; x++) if (((x + .5 - ex) / rx) ** 2 + ((y + .5 - ey) / ry) ** 2 <= 1) S.px(x, y, typeof c === 'function' ? c(x, y) : c); }};
    fn(S);
    if (opt.outline !== false) { const add = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!buf[y * w + x]) { const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => S.get(x + dx, y + dy)).find(q => q);
        if (n) add.push([y * w + x, opt.oc ? opt.oc(n) : (opt.o || '#2a2026')]); }
      for (const [i, c] of add) buf[i] = c; }
    if (opt.post) opt.post(S);
    const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d');
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = buf[y * w + x]; if (!k) continue; q.fillStyle = k; q.fillRect(x, y, 1, 1); }
    ART29[name] = {c, ax, ay};
  };
  const hash = (x, y) => { let n = (x * 374761393 + y * 668265263) | 0; n = (n ^ (n >>> 13)) * 1274126177; return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  // a thick limb: discs lit upper-left, shadowed lower-right (the k33 way)
  const limb = (S, x0, y0, x1, y1, r0, r1, P) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2 || 1;
    for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, r = r0 + (r1 - r0) * t;
      S.ell(x, y, Math.max(.6, r), Math.max(.6, r), (px, py) => { const s = (px + .5 - x + (py + .5 - y) * .6) / Math.max(1, r); return s < -.5 ? P[0] : s < .15 ? P[1] : s < .7 ? P[2] : P[3]; }); } };
  // a canopy of leaf clumps (back to front), 4 tones lit from the upper left, leafy dither, then a lit lip on top and a dark underline
  const canopy = (S, clumps, P, lip) => { const mine = new Set();
    for (const [cx, cy, rx, ry] of clumps.slice().sort((a, b) => a[1] - b[1]))
      S.ell(cx, cy, rx, ry, (x, y) => { mine.add(y * S.w + x); const s = ((x + .5 - cx) / rx) * .55 + ((y + .5 - cy) / ry) * .9 + (hash(x >> 1, y >> 1) - .5) * .5 + (y - 30) * .006;
        return s < -.62 ? P[0] : s < .02 ? P[1] : s < .62 ? P[2] : P[3]; });
    for (let x = 0; x < S.w; x++) { let top = -1, bot = -1; for (let y = 0; y < S.h; y++) if (mine.has(y * S.w + x)) { if (top < 0) top = y; bot = y; }
      if (top >= 0) { S.px(x, top, lip); if (hash(x, 7) < .5) S.px(x, top + 1, P[0]); S.px(x, bot, P[3]); S.px(x, bot - 1, P[3]); } }
    // leaf texture: little lit dabs with a dark notch under them, thicker on the lit side
    const base = [...mine];
    for (const i of base) { const x = i % S.w, y = (i / S.w) | 0, c = S.get(x, y); if (c === lip) continue;
      const hsh = hash(x * 3 + 1, y * 5 + 2); if (hsh > .16) continue;
      const lit = c === P[0] || c === P[1], up = lit ? P[0] : P[1];
      if (mine.has(i + 1) && mine.has(i + S.w)) { S.px(x, y, up); S.px(x + 1, y, up); if (S.get(x + 1, y + 1) !== lip) S.px(x + 1, y + 1, P[3]); } } };
  // ---- the fig: wide and low, older than the wall. Grey elephant-skin trunk, arms spreading out under the leaves, roots over the dirt
  const BARK = ['#aaa298', '#857e78', '#625b5e', '#423b46'], LEAF = ['#5f8f4e', '#3f7044', '#2a5238', '#1a372c'];
  mk('fig', 124, 108, 62, 100, S => {
    for (const [x0, y0, x1, y1, r0, r1] of [[56, 99, 24, 104, 4, 1.4], [66, 99, 100, 104, 4, 1.4], [60, 100, 46, 107, 3, 1.2], [80, 101, 112, 106, 2, 1], [44, 101, 14, 99, 2.2, 1]]) limb(S, x0, y0, x1, y1, r0, r1, BARK);
    limb(S, 62, 101, 61, 80, 11, 9, BARK);
    // the arms: thick, low, bending out and up, then off under the leaves
    for (const L of [[58, 84, 40, 76, 7.5, 5.5], [40, 76, 24, 70, 5.5, 4], [24, 70, 12, 60, 4, 2.4], [66, 84, 84, 74, 7.5, 5.5], [84, 74, 100, 70, 5.5, 4], [100, 70, 112, 58, 4, 2.4],
      [60, 80, 54, 62, 6, 4], [54, 62, 46, 46, 4, 2.6], [64, 80, 72, 62, 6, 4], [72, 62, 80, 46, 4, 2.6], [40, 76, 38, 58, 3, 2], [84, 74, 88, 58, 3, 2]]) limb(S, ...L, BARK);
    for (const [x, y, n] of [[55, 92, 5], [63, 88, 6], [57, 84, 4], [64, 96, 4], [36, 76, 3], [86, 74, 3], [56, 98, 3]]) for (let i = 0; i < n; i++) S.px(x + i, y + (i % 3 === 2 ? 1 : 0), BARK[3]);   // wrinkles
    for (const [x, y] of [[56, 90], [62, 86], [53, 95]]) S.px(x, y, BARK[0]);
    canopy(S, [[62, 30, 30, 18], [34, 38, 24, 15], [90, 36, 24, 15], [14, 50, 13, 10], [110, 48, 12, 10], [46, 20, 21, 13], [80, 19, 21, 13], [62, 47, 28, 12], [28, 54, 17, 8], [96, 54, 17, 8], [62, 10, 15, 8]], LEAF, '#86b06a');
  }, {oc: c => (BARK.includes(c) ? '#3a2e36' : '#142a22')});
  // ---- the notes tree on the farm line: an old box-gum shape, notes nailed up the trunk after the outline
  const WD = ['#b08a60', '#8a6440', '#644830', '#3e2c22'], GL = ['#86c050', '#5e9a40', '#467832', '#2c5426'];
  mk('notes', 80, 104, 40, 100, S => {
    for (const [x0, y0, x1, y1, r0, r1] of [[36, 99, 26, 102, 3, 1], [44, 99, 56, 102, 3, 1]]) limb(S, x0, y0, x1, y1, r0, r1, WD);
    limb(S, 40, 100, 40, 50, 6.5, 5, WD); limb(S, 40, 56, 24, 40, 3.5, 2, WD); limb(S, 40, 54, 56, 40, 3.5, 2, WD);
    canopy(S, [[22, 42, 18, 14], [58, 40, 18, 14], [40, 26, 22, 16], [36, 48, 20, 10], [40, 12, 14, 9]], GL, '#a8d870');
  }, {oc: c => (WD.includes(c) ? '#3a2418' : '#243a1e'), post: S => {
    for (const [nx, ny, c] of [[-5, -40, '#f2ead2'], [0, -35, '#e8dcb8'], [-4, -29, '#f4f0e0'], [1, -24, '#dcd0aa'], [-5, -19, '#efe4c4'], [0, -13, '#e4d8b4'], [-3, -8, '#f0e6cc']]) {
      const x = 40 + nx, y = 100 + ny; S.rect(x - 1, y - 1, 7, 7, '#3a2a22'); S.rect(x, y, 5, 5, c); S.rect(x + 1, y + 2, 3, 1, '#8a8476'); S.px(x + 2, y, '#5a5048'); S.rect(x, y + 4, 5, 1, '#c8bc9c'); } }});
  // ---- the keeper's chair: a wooden kitchen chair with a red-and-green rug thrown over the seat (back half / front half)
  const CW = ['#b0784a', '#8a5634', '#663c26'];
  mk('chairB', 16, 22, 8, 21, S => { S.rect(1, 1, 2, 20, CW[1]); S.rect(13, 1, 2, 20, CW[2]); S.rect(1, 1, 14, 3, CW[1]); S.rect(1, 1, 14, 1, CW[0]); S.rect(1, 6, 14, 2, CW[2]); S.rect(1, 1, 1, 20, CW[0]); }, {o: '#2a1a14'});
  mk('chairF', 18, 8, 9, 7, S => { S.rect(2, 3, 2, 5, CW[1]); S.rect(14, 3, 2, 5, CW[2]); S.rect(1, 1, 16, 2, CW[1]); S.rect(1, 1, 16, 1, CW[0]); S.rect(1, 2, 16, 1, CW[2]);
    // the rug over his knees and the seat edge, a fold hanging on the left
    const R = (x, y) => ((x >> 1) + (y >> 1)) % 2 ? '#a83a34' : '#2e5a3a'; for (let y = 0; y < 3; y++) for (let x = 4; x < 13; x++) S.px(x, y, R(x, y)); S.rect(4, 0, 9, 1, '#d06a5a'); S.rect(4, 3, 3, 2, '#7a2a28'); }, {o: '#2a1a14'});
}
const spr29 = (name, x, y) => { const A_ = ART29[name]; if (A_) g.drawImage(A_.c, Math.round(x - A_.ax), Math.round(y - A_.ay)); };
// night: the fig takes a softer tint than nt24 so its outline and lit lip still read against the dark
function nt29(fn, k) { return function () { const n = typeof chNight === 'function' ? chNight() : 0; if (n < .05) return fn.apply(this, arguments); g.save(); const f0 = g.filter && g.filter !== 'none' ? g.filter + ' ' : '';
  g.filter = f0 + `brightness(${(1 - k * n).toFixed(2)}) saturate(${(1 - .6 * n).toFixed(2)}) hue-rotate(${Math.round(26 * n)}deg)`; try { return fn.apply(this, arguments); } finally { g.restore(); } }; }
// ---- 1 · the fig ---------------------------------------------------------------------------------------------------------------
const figDraw29 = nt29(function () { const x = FIG35.x, y = FIG35.y;
  g.fillStyle = 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(x + 4, y + 2, 50, 9, 0, 0, 7); g.fill(); spr29('fig', x, y); }, .44);
fig35Draw = function () { figDraw29(); };
// ---- 2 · the sister: her own row (folk3 cell format, 24x31, 2 frames; both rows the same) ------------------------------------------
const SIS29_B64 = 'iVBORw0KGgoAAAANSUhEUgAAADAAAAA+CAYAAABtCJj3AAADo0lEQVR4nO2YX0hTURzHv7NllCSlPUSIhawYw5SNPUWLoWBgPtgQnyTMJx9K7SUKIubb2sOIPUQY6rAk8EEjxqBAkQwjHZOtMYea6LA5olxEaklwe5B72b3Xu3Pc7prK+cKY95zf+fzOn3uOZ19gn0tDG1hWoudSn1fWotRt884vK9Fz8USSiyeSnNc3zjmdTzhpwnzxC3aTKBAIZtbDHPLTLpN0FjrudQAA3A63KC7T5VaDv2MFD56KfBDKlGYnEo4ICWkHoiZfVlBWoud4MO2SRsIRANszRxqE2nzFPbCb99FQaaCOVZtPtYlNpmrqZJkoG75sAJt//srgtLMlbUsTky2fuAJ78ehM1a7+D+xFEQdweHpQ+OY/0rpslC1fm/pQWqTjPn2exouBl6jenAEAmK1G+McHYbYaUyIj8I/PwGw1YmJ0O8m7qSQxWS74ohU4ekQrvJNmq1GAtrjHZQ35MkutERW6M8TO54p/8PZA6pmcDMYBANHhO7KGfFkyGMfq6hoSs8X4vr5AvEqozU+7AierxUs3MTqDidEZUdnGiUOkPueUr5UW8O/o1Rt+AMCbAbNQZ6k1imLn/LO47V4HAPiX+6gucmrzZQPg5V/u0wTGPNz8xy3FzmhwET39hTDVtO76Oq0WX3EPBMY8HACEQ3PCp8nhEn2HQ3OiWBop8ZscLsRsYTQ5XHj4+ymaHC5c63YS+dSnkN3nhWuqDnafF4auY7D7vKL6asvNrH5i2usb8NNeCJunHM1zNbDXN+DR9UYiX3EP7JwAsHnKUTVUBdQDocUlmFApxJQW6TjSSSTlSyfC1lwuKnvdlp6vuAdoE7SigYQgarKrEnffRgEAX51xXDZo4azT49LjMLGtbAC6LQ90F4ANWFVJQMOPxb7hlv6U8ByK/YD3/QIVTzaAhcJWtLe04/TxAvT0XyEm8DzwYvJLMYLL/VQnkZQfHOnA7POhHWN7Oy1EvmgTr6xFNe0t7cLvzkBfGMGRDsXO9HZaaPqclp+tZCugtuNG4nffH8NwNLFjrO0X+YZL3MQjzxZh92WegKSqinPC368i8wCARsN56vbEAQDbR6hUocUl6iQk8YNIHQwtP+3rYj7bxhUWBQAAW+smUV1qOe096H/z94WYvZ5vPrPXAWavZ8Vn9jrA7HVmr6fVXjw6U3XwrEWpmL2eYz6z1/MtZq8ze53Z6xIxez1DMXtdScxep+Aze50Xs9cpxOx1iZi9nm97/R+dty9Lto1WewAAAABJRU5ErkJggg==';
const SISIMG29 = new Image(); SISIMG29.src = 'data:image/png;base64,' + SIS29_B64;
if (typeof sis35 !== 'undefined') { sis35.sheetM3 = false; sis35.sheet29 = true; sis35.row = 1; }
// ---- 3 · the keeper, seated once his knees are done -------------------------------------------------------------------------------
const seat29 = () => { if (typeof keeper24 === 'undefined' || scene !== 'wild' || !story.s17) return false; const e = S17().e38; return !!(e && typeof e === 'object' && (e.kdown || e.n === 2 || e.done)); };
const chairB29 = nt24(() => spr29('chairB', FOOT38.keeper[0], FOOT38.keeper[1] - 1));
const chairF29 = nt24(() => { const [x, y] = FOOT38.keeper; spr29('chairF', x, y);
  g.fillStyle = '#2a2026'; g.fillRect(x - 4, y - 1, 3, 2); g.fillRect(x + 1, y - 1, 3, 2); });           // his boots under the rug
{ const df = drawFolk; drawFolk = function (f, a, b, t) {
    if (f.sheet29) { const keep = {}, F2 = A.folk2; for (const k in FOLKIMG2) keep[k] = FOLKIMG2[k];
      for (const k in FOLKIMG2) FOLKIMG2[k] = SISIMG29; A.folk2 = A.folk3; const s2 = f.sheet2; f.sheet2 = true;
      try { return df(f, a, b, t); } finally { f.sheet2 = s2; A.folk2 = F2; for (const k in keep) FOLKIMG2[k] = keep[k]; } }
    if (typeof keeper24 !== 'undefined' && f === keeper24 && seat29()) {
      const y0 = f.y, h0 = f.hop, f0 = f.f; f.hop = 0; f.f = 0;
      chairB29();
      g.save(); g.beginPath(); g.rect(f.x - 20, y0 - 60, 40, 54); g.clip(); f.y = y0 + 2;
      try { df(f, a, b, t); } finally { g.restore(); f.y = y0; f.hop = h0; f.f = f0; }
      chairF29(); return; }
    return df(f, a, b, t); }; }
// ---- 4 · the Ranger never stands in a prop or a person ----------------------------------------------------------------------------
const folkNear29 = (x, y) => { for (const f of FOLK) { if (f.scene !== scene) continue; if (typeof f.when === 'function') { try { if (!f.when()) continue; } catch (e) { continue; } }
    if (Math.abs(x - f.x) < 16 && y - f.y > -10 && y - f.y < 24) return true; } return false; };
const PROPS29 = () => { const o = []; if (scene === 'out') o.push([245, 203, 15, 8]);   // fix r2: the round shrub in the ranch yard (by the dam path)
  if (scene !== 'wild') return o;
  if (typeof TREE33 !== 'undefined') o.push([TREE33.x, TREE33.y, 12, 10]);
  if (typeof CREW24 !== 'undefined' && CREW24.fire) o.push([CREW24.fire[0], CREW24.fire[1], 12, 10]);
  if (typeof FIG35 !== 'undefined') o.push([FIG35.x, FIG35.y, 16, 8]);
  if (typeof FOOT38 !== 'undefined' && seat29()) o.push([FOOT38.keeper[0], FOOT38.keeper[1], 13, 12]);
  return o; };
// fix r1: after the bell, the bench rows in the square are no place to stand (the aisles are too tight: he wedged and jittered there)
const bench29 = (x, y) => { if (scene !== 'wild') return false; try { if (typeof K41 === 'undefined' || !K41.benches || !bell41() || !(story.s17 && S17().e40 && S17().e40.done)) return false;
    for (const [bx, by] of K41.benches) if (Math.abs(x - bx) < 32 && y > by - 16 && y < by + 12) return true; } catch (e) { return false; } return false; };
const solid29 = (x, y) => bench29(x, y) || !free(x, y) || (scene === 'wild' && wlBlock(x, y)) || PROPS29().some(([px, py, rx, ry]) => Math.abs(x - px) < rx && y > py - ry && y < py + ry);
const bad29 = (p, x, y) => solid29(x, y) || folkNear29(x, y);
function nudge29(p, force) { if (!p || (p.wait > 0 && !convo && !cut) || (!force && !bad29(p, p.x, p.y))) return false;
  const c = [];
  for (const sd of [p.x >= hero.x ? 1 : -1, p.x >= hero.x ? -1 : 1]) for (const [dx, dy] of [[20, 0], [20, -6], [20, 6], [28, 0], [28, -8], [28, 8], [36, 0]]) c.push([hero.x + dx * sd, hero.y + dy]);
  c.push([hero.x, hero.y - 16], [hero.x, hero.y + 16]);
  for (const r of [24, 32, 42, 54]) for (let k = 0; k < 16; k++) { const an = k / 16 * Math.PI * 2; c.push([hero.x + Math.cos(an) * r, hero.y + Math.sin(an) * r * .7]); }
  c.sort((u, v) => Math.hypot(u[0] - p.x, u[1] - p.y) - Math.hypot(v[0] - p.x, v[1] - p.y));
  for (const [x, y] of c) if (!bad29(p, x, y) && f14roomHero(x, y) && f14clear(hero.x, hero.y, x, y) && !party.some(q => q !== p && Math.hypot(q.x - x, q.y - y) < 14)) {
    p.x = Math.round(x); p.y = Math.round(y); p.vx = p.vy = 0; p.fvx = p.fvy = 0; if (typeof f14Settle === 'function' && p.mode14 === 'rest') f14Settle(p); return true; }
  return false; }
{ const fr = f14room; f14room = function (o, x, y) { if (!fr(o, x, y)) return false; if (o !== dogC && (folkNear29(x, y) || solid29(x, y))) return false; return true; }; }
{ const fm = fol14Member; fol14Member = function (p, i, dt) {
    // fix r1: while the boy is among the bench rows, a party member already standing clear within reach waits there (no pacing in and out of the aisles)
    if (p !== dogC && bench29(hero.x, hero.y + 14) || p !== dogC && bench29(hero.x, hero.y)) { if (!bad29(p, p.x, p.y) && Math.hypot(p.x - hero.x, p.y - hero.y) < 90) { const x0 = p.x, y0 = p.y, r = fm(p, i, dt); p.x = x0; p.y = y0; p.vx = p.vy = 0; p.fvx = p.fvy = 0; p.moving = false; return r; } }
    const r = fm(p, i, dt); if (p.mode14 === 'rest' || !p.moving) nudge29(p);
    // fix r2: any follower who can't get back to the boy (stuck going for his slot while he stands still) is put beside him
    if (!hero.moving && p.mode14 === 'go' && !p.moving && (p.stuck14 || 0) > 1.2 && !f14clear(p.x, p.y, hero.x, hero.y) && nudge29(p, true)) { p.stuck14 = 0; p.mode14 = 'rest'; f14Settle(p); }
    return r; }; }
// fix r2: hold a follower's slot while the boy stands still (no re-picking from side to side, no circling him)
{ const fs0 = f14Slot; f14Slot = function (o, k) {
    if (o !== dogC && o.slot29 && !hero.moving && Math.hypot(hero.x - o.slot29[2], hero.y - o.slot29[3]) <= 6) { const [x, y] = o.slot29; if (f14free(x, y) && f14room(o, x, y) && !f14prop(x, y)) return [x, y]; }
    const r = fs0(o, k); if (o !== dogC) o.slot29 = [r[0], r[1], hero.x, hero.y]; return r; }; }
{ const sa = story13After; story13After = function (dt) { sa(dt); try { if (convo || cut) for (const p of party) nudge29(p); } catch (err) { console.error(err); } }; }
// ---- 5 · the farm notes tree in the house style; the fig's trunk block widened to its size --------------------------------------
const notes29 = nt24(() => { const [x, y] = FARM32.tree; g.fillStyle = 'rgba(20,14,40,.28)'; g.beginPath(); g.ellipse(x + 4, y + 1, 30, 7, 0, 0, 7); g.fill(); spr29('notes', x, y); });
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild') return;
    for (const it of items_) {
      if (typeof FARM32 !== 'undefined' && it.x === FARM32.tree[0] && it.y === FARM32.tree[1] && it.hh === 96) it.d = notes29;
      if (typeof FIG35 !== 'undefined' && it.x === FIG35.x && it.y === FIG35.y && it.hh === 80) { it.hw = 56; it.hh = 100; } } }; }
{ const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild' && typeof FIG35 !== 'undefined' && x >= FIG35.x - 14 && x <= FIG35.x + 14 && y >= FIG35.y - 5 && y <= FIG35.y + 2) return true; return wb(x, y); }; }
// ---- 6 · the HUD quest line: a soft dark backing ---------------------------------------------------------------------------------
{ const st = document.createElement('style');
  st.textContent = '#quest span{background:rgba(22,14,12,.5);padding:1px 8px 2px;border-radius:5px;box-shadow:0 0 6px 2px rgba(22,14,12,.32);-webkit-box-decoration-break:clone;box-decoration-break:clone}';
  document.head.appendChild(st); }
window.__kfix29 = {ART29, nudge29, seat29, ev: s => eval(s)};
