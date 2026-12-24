// =====================================================================================================================
// v0.26 · MILESTONE 6, BEYOND KINDLEWICK (eps 15-16) (k26.js). Out the east postern: the grey orchard, then the fells.
// EP 15 · THE GREY ORCHARD: the rot in daylight. An orchard on the gold field, going grey from the trees' side, a row a morning.
//   The fence-mender moves her fence back a row every day. Her losing fight; you set three posts with her. "That's a day."
// EP 16 · THE OLD ONE ON THE FELLS (format break): something as big as a barn lying by the water. You can only sit with it at
//   dusk. Sit till dark. It remembers the sea, further in. (Seeds the coast.) Only after this does the papermaker name a price.
// =====================================================================================================================
const K26 = () => S17();
Object.assign(ROLES, {mend26: 'Fence-mender', old26: 'The old one'});
// ---- the east postern: two wall pieces out, a door off its hinges --------------------------------------------------------------
const POST26 = {x: 5260, y0: 1284, y1: 1316, done: false};
function post26Fix() { if (POST26.done || typeof WL_READY === 'undefined' || !WL_READY) return; POST26.done = true;
  const R = OR26.rect; PK22.packs = PK22.packs.filter(q => !(q.x > R[0] - 70 && q.x < R[2] + 70 && q.y > R[1] - 70 && q.y < R[3] + 70) && Math.hypot(q.x - OLD26.x, q.y - OLD26.y) > 200 && Math.hypot(q.x - POST26.x, q.y - 1300) > 140);
  sweep26Folk();
  const drop = o => { const i = WL_OBJ.indexOf(o); if (i >= 0) WL_OBJ.splice(i, 1); const b = WL_BUCK.get((o.x >> 8) + ',' + (o.y >> 8)); if (b) { const j = b.indexOf(o); if (j >= 0) b.splice(j, 1); } };
  for (const o of WL_OBJ.slice()) { if (o.s === 'wallv' && o.x === POST26.x && (o.y === 1292 || o.y === 1308)) drop(o);
    if (o.s === 'wallv' && o.x === POST26.x && o.y === 1276 && WL_IDX.wallvend) { o.s = 'wallvend'; o.I = WL_IDX.wallvend; }
    if (/^(log_|rock15|boulder15|stump_|bush_|grass_|bloom|mush_)/.test(o.s) && o.x > OLD26.x - 90 && o.x < OLD26.x + 130 && o.y > OLD26.y - 40 && o.y < OLD26.y + 80) drop(o); } }
function path26Draw() { const x = POST26.x, n = chNight(), dk = h => n > .2 ? nDim25(h, n) : h;   // r2: its own ground item, irregular, two tones
  for (let y = POST26.y0 + 6; y < POST26.y1 - 2; y++) { const w = 8 + Math.round(Math.sin(y * .5) * 2 + Math.sin(y * 1.3)), o = Math.round(Math.sin(y * .23) * 2);
    g.fillStyle = dk('#a88a5a'); g.fillRect(x - w + o, y, w * 2, 1); if (y % 3 === 0) { g.fillStyle = dk('#8a6e46'); g.fillRect(x - w + o + 2 + (y % 5), y, 2, 1); } } }
function post26Draw() { const x = POST26.x, n = chNight(), dk = h => n > .2 ? nDim25(h, n) : h;
  // a trodden patch through the gap, and the door off its hinges, leant against the outside of the wall
  const dx = x + 13, dy = POST26.y1 + 6; g.fillStyle = dk('#2e1c12'); g.fillRect(dx - 1, dy - 28, 12, 29); g.fillStyle = dk('#6e4a2c'); g.fillRect(dx, dy - 27, 10, 27);
  for (let k = 0; k < 3; k++) { g.fillStyle = dk('#8a5e38'); g.fillRect(dx + k * 3 + 1, dy - 27, 2, 27); g.fillStyle = dk('#4a2e1c'); g.fillRect(dx + k * 3 + 3, dy - 27, 1, 27); }
  g.fillStyle = dk('#9a6c42'); g.fillRect(dx, dy - 27, 10, 1); g.fillStyle = dk('#3a3a40'); g.fillRect(dx, dy - 22, 8, 2); g.fillRect(dx, dy - 8, 8, 2); g.fillStyle = dk('#6a6a72'); g.fillRect(dx, dy - 22, 8, 1); g.fillRect(dx, dy - 8, 8, 1);
  g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(dx + 10, dy - 26, 2, 27); }
// ---- the sweep: nobody stands in water, inside a prop, or lost under a canopy. Each one steps to the nearest clear spot -----
function cover26(x, y) { const near = WL_OBJ.filter(o => Math.abs(o.x - x) < 70 && o.y > y - 4 && o.y - y < 120 && o.tag !== 'grass' && o.tag !== 'flower');
  for (const o of near) { const [, , w, h] = o.I.r, ax = o.I.a[0], ay = o.I.a[1], x0 = o.f ? o.x - (w - ax) : o.x - ax; if (h < 28) continue;
    if (o.tag === 'tree') { if (y < o.y - 2 && y > o.y - ay + 6 && Math.abs(x - o.x) < w * .42) return true; }
    else if (x > x0 + 3 && x < x0 + w - 3 && y < o.y - 2 && y > o.y - ay + 8) return true; }
  return false; }
const SWEEP26 = [];
function sweep26Folk() { for (const f of FOLK) { if (f.scene !== 'wild' || ['sergeant', 'captain', 'watch', 'mend26', 'lamp25', 'shack'].includes(f.id)) continue;
    const bad = p => FOLK.some(o => o !== f && o.scene === 'wild' && Math.abs(o.x - p[0]) < 16 && Math.abs(o.y - p[1]) < 12) || wlBlock(p[0] | 0, (p[1] | 0) + 1) || wlBlock((p[0] | 0) - 5, p[1] | 0) || wlBlock((p[0] | 0) + 5, p[1] | 0) || cover26(p[0], p[1]);
    if (!bad([f.x, f.y])) continue; let best = null;
    for (let r = 6; r <= 96 && !best; r += 6) for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, q = [Math.round(f.x + Math.cos(a) * r), Math.round(f.y + Math.sin(a) * r * .8)]; if (!bad(q)) { best = q; break; } }
    if (best) { SWEEP26.push([f.id, f.x | 0, f.y | 0, best[0], best[1]]); f.x = f.hx = best[0]; f.y = best[1]; if ('hy' in f) f.hy = best[1]; } } }
// ---- EP 15: the grey orchard ----------------------------------------------------------------------------------------------------
const OR26 = {x0: 5352, y0: 566, dx: 58, dy: 54, cols: 5, rows: 8, rect: [5320, 520, 5625, 990]};
for (let r = 0; r < OR26.rows; r++) for (let c = 0; c < OR26.cols; c++) { if ((r * 7 + c * 3) % 11 === 5) continue; if (Math.hypot(OR26.x0 + c * OR26.dx + (r % 2) * 6 - 5436, OR26.y0 + r * OR26.dy - 684) < 30) continue;   // a gap here and there: a tree that went
  const x = OR26.x0 + c * OR26.dx + (r % 2) * 6, y = OR26.y0 + r * OR26.dy, f = (r + c) % 2 === 0; WL_PLACES.push(['oak_lime_' + ((r * 3 + c) % 5), x, y, f]); WL_PLACES.push(['apples', x + (f ? 1 : -1), y + 1]); }
{ const wa = wlAdd; wlAdd = function (k, x, y, o) { const R = OR26.rect; if (/^(rock15|boulder15|log_|stump_|bush_|mush_)/.test(k) && x > R[0] - 10 && x < R[2] + 10 && y > R[1] && y < R[3] + 10) return null; return wa(k, x, y, o); }; }
function or26Cols() { const s = K26(); const d = s.or26Day === undefined ? 0 : Math.max(0, Math.min(2, dayNo() - s.or26Day)); return 2 + d; }   // 2, then 3, then 4 of the 5 columns   // grey columns from the east; one more a morning
function or26GX() { return OR26.x0 + (OR26.cols - or26Cols()) * OR26.dx - 26; }
function or26Grey(x, y) { const R = OR26.rect; return x >= or26GX() && x < R[2] + 30 && y > R[1] - 20 && y < R[3] + 6; }
{ const ws = wlSpr; wlSpr = function (o, a, b, t, alpha) { if (scene === 'wild' && o.x > 5300 && o.y > 480 && o.y < 1010 && o.x < 5660 && or26Grey(o.x, o.y)) { const f0 = g.filter, n = chNight(); g.filter = n < .15 ? 'grayscale(.92) brightness(1.06) contrast(.88)' : `grayscale(.92) brightness(${(1.06 - .3 * n).toFixed(2)}) sepia(${(.7 * n).toFixed(2)}) hue-rotate(${Math.round(190 * n)}deg) saturate(${(1 + 2 * n).toFixed(2)}) contrast(.9)`; ws(o, a, b, t, alpha); g.filter = f0; return; } return ws(o, a, b, t, alpha); }; }
function or26Ground() { const R = OR26.rect, gx = or26GX(), n = chNight(); g.save(); g.globalAlpha = .5 * (1 - n * .5); g.fillStyle = '#a8a69c';
  for (let y = R[1]; y < R[3]; y += 2) { const e = Math.round(Math.sin(y * .13) * 5 + Math.sin(y * .041) * 7); g.fillRect(gx + e, y, R[2] + 30 - gx - e, 2); }
  g.globalAlpha = .28 * (1 - n * .5); for (let y = R[1]; y < R[3]; y += 3) for (let k = 0; k < 4; k++) { const x = gx + Math.round(Math.sin(y * .13) * 5 + Math.sin(y * .041) * 7) - 4 - k * 4 - ((y * 7 + k * 13) % 5); if ((y + k) % 2) g.fillRect(x, y, 2, 2); }
  g.restore(); }
// the fence: posts every 16 px along the grey line; three gaps until you set them
const GAP26 = [652, 764, 876];   // fence posts stand every 16 px from y 540: these three are missing
function fen26Post(y) { const s = K26(), gx = or26GX() - 10, n = chNight(), dk = h => n > .2 ? nDim25(h, n) : h, set = s.post26 || 0, gap = GAP26.findIndex(q => Math.abs(q - y) < 9), fresh = gap >= 0 && gap < set;
  if (gap >= set) return; g.fillStyle = 'rgba(20,14,40,.28)'; g.fillRect(gx - 1, y, 6, 2);
  g.fillStyle = dk('#3a2618'); g.fillRect(gx - 1, y - 16, 5, 17); g.fillStyle = dk('#e0c898'); g.fillRect(gx, y - 16, 3, 1); g.fillStyle = dk(fresh ? '#d2b080' : '#8a6a48'); g.fillRect(gx, y - 15, 3, 15); g.fillStyle = dk(fresh ? '#ecd0a0' : '#a8845a'); g.fillRect(gx, y - 15, 1, 15); g.fillStyle = dk(fresh ? '#b08a5a' : '#5e4630'); g.fillRect(gx + 2, y - 15, 1, 15);
  const py = y - 16; if (py < 540 || GAP26.findIndex(q => Math.abs(q - py) < 9) >= set && GAP26.findIndex(q => Math.abs(q - py) < 9) >= 0) return;
  for (const yy of [-10, -5]) { g.fillStyle = dk('#4a3424'); g.fillRect(gx + 1, y + yy - 15, 1, 15); } }
const mend26 = npc17('mend26', 'wild', 5466, 712, 7, true, () => true, f => { const s = K26();
  if (!s.or26) return say2([['mend26', 'Mind your fingers.'], ['mend26', 'It came over from the trees in spring. Not dead. Grey. Like it\'s finished with being anything.'], ['mend26', 'Every morning it\'s a row closer. Every morning I move the fence back a row.'], ['mend26', 'Grab a post off the pile, would you? Three gaps.']],
    () => { s.or26 = 1; s.or26Day = dayNo(); s.post26 = s.post26 || 0; saveGame('or26'); questSync(); });
  if (!s.orDone26 && (s.post26 || 0) >= 3) return say2([['mend26', 'There. That\'s a day.'], ['mend26', 'Here. Last red one off the good side.'], ['boy', 'She hands you an apple. It\'s warm from her pocket.'], ['mend26', 'Eat it on the road. Not here.']], () => { s.orDone26 = true; items.add('apple26'); saveGame('orDone'); questSync(); });
  if (!s.orDone26) return say2([['mend26', [(3 - (s.post26 || 0)) === 1 ? 'One gap left.' : (['Three', 'Two'][s.post26 || 0] || 'Three') + ' gaps. Posts are on the pile by the wall.', 'Lean on it. If it leans back, it\'s in.'][f.line++ % 2]]]);
  say2([['mend26', ['A row closer. Same as yesterday, only greyer.', 'I don\'t mind the grey. I mind it being quiet.', 'Birds don\'t sing in it. They just sit.'][f.line++ % 3]]]); }, {face: 1});
SPK.mend26 = () => [mend26.x, mend26.y, mend26.y - 31];
const PILE26 = [5300, 1004]; let carry26 = false;
INTERACT.wild.push({x: PILE26[0], y: PILE26[1] + 6, r: 18, label: 'to take a post', badge: [PILE26[0], PILE26[1] - 22], when: () => !!K26().or26 && (K26().post26 || 0) < 3 && !carry26, act() { carry26 = true; say('Heavier than it looks.', 1.4); questSync(); }});
for (let i = 0; i < 3; i++) INTERACT.wild.push({x: () => or26GX() - 9, y: GAP26[i] + 2, r: 16, label: 'to set the post', badge: () => [or26GX() - 9, GAP26[i] - 22], when: () => carry26 && (K26().post26 || 0) === i, act() { const s = K26(); carry26 = false; s.post26 = i + 1; shakeT = .08; v17Audio && v17Audio('thud', hero.x, hero.y);
  say(['In it goes. It leans back. It\'s in.', 'Your hands smell of the grey side.', 'The fence runs the whole way now.'][i], 1.8); saveGame('post26'); questSync(); }});
function carry26Draw() { const x = Math.round(hero.x), y = Math.round(hero.y), n = chNight(), dk = h => n > .2 ? nDim25(h, n) : h; for (let i = 0; i < 22; i++) { const px = x - 9 + i, py = y - 25 + Math.round(i * .35); g.fillStyle = dk('#3a2618'); g.fillRect(px, py - 1, 1, 4); g.fillStyle = dk('#a8845a'); g.fillRect(px, py, 1, 2); } }
function pile26Draw() { const [x, y] = PILE26, n = chNight(), dk = h => n > .2 ? nDim25(h, n) : h, left = carry26 ? 2 - (K26().post26 || 0) : 3 - (K26().post26 || 0); g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 12, y, 25, 2);
  for (const lx of [-20, -16]) { g.fillStyle = dk('#3a2618'); g.fillRect(x + lx, y - 22, 4, 22); g.fillStyle = dk('#8a6a48'); g.fillRect(x + lx + 1, y - 21, 2, 21); }   // two leant on the wall
  for (let i = 0; i < Math.max(0, left) + 3; i++) { const yy = y - 3 - (i % 3) * 3 - Math.floor(i / 3) * 3, xx = x - 11 + (i % 2) * 2; g.fillStyle = dk('#4a3424'); g.fillRect(xx, yy, 23, 4); g.fillStyle = dk('#8a6a48'); g.fillRect(xx + 1, yy, 21, 2); g.fillStyle = dk('#b08a5e'); g.fillRect(xx + 21, yy, 2, 3); } }
// the bird on the grey branch
const BIRD26 = [0, 988];; const bird26X = () => or26GX() - 8;
INTERACT.wild.push({x: () => bird26X(), y: BIRD26[1] + 14, r: 18, label: 'to look', badge: () => [bird26X(), BIRD26[1] - 26], when: () => chNight() < .5, act() { say2([['boy', 'A bird on the fence. Grey, like the trees behind it.'], ['boy', 'It doesn\'t fly off. It doesn\'t do anything.']]); }});
function bird26Draw() { const x = bird26X(), y = BIRD26[1] - 15; if (chNight() > .5) return; g.fillStyle = '#4a4a46'; g.fillRect(x - 3, y - 5, 7, 5); g.fillStyle = '#8e8c86'; g.fillRect(x - 2, y - 5, 5, 4); g.fillStyle = '#aeaca4'; g.fillRect(x - 2, y - 5, 2, 1); g.fillStyle = '#4a4a46'; g.fillRect(x + 3, y - 4, 2, 1); g.fillRect(x - 5, y - 3, 2, 1); g.fillStyle = '#2a2a28'; g.fillRect(x + 1, y - 4, 1, 1); }
// ---- EP 16: the old one on the fells ----------------------------------------------------------------------------------------------
const OLD26 = {x: 5988, y: 192, eye: 0, hold: false};
const dusk26 = () => hour >= 16.5 && hour <= 20.6;
INTERACT.wild.push({x: OLD26.x, y: OLD26.y + 26, r: 30, label: () => dusk26() && !K26().old26 ? 'to sit' : 'to look', badge: [OLD26.x - 8, OLD26.y - 50], act() { const s = K26();
  if (s.old26) return say2([['boy', ['It\'s asleep. One ear turns when you say its name. It hasn\'t got a name.', 'The grass grows right up its side, as if it\'s a hill. Maybe it is.'][(OLD26.l = (OLD26.l || 0) + 1) % 2]]]);
  if (!dusk26()) return say2([['boy', 'Something on the fells as big as a barn, lying very still. Moss on its back. It\'s breathing. Very slowly.'], ['boy', hour < 16.5 ? 'It\'s asleep. Or it\'s waiting for the light to go.' : 'Too dark. Whatever it was waiting for, it\'s missed it.']]);
  old26Cut(); }});
function old26Cut() { const s = K26(), h0 = hour, rg = party.find(q => q.id === 'ranger');
  runCut([{at: 0, fn: () => { hero.x = OLD26.x - 8; hero.y = OLD26.y + 30; hero.dir = 1; if (rg) { rg.x = OLD26.x - 44; rg.y = OLD26.y + 54; rg.dir = 1; } say('You sit down in the grass in front of it. It takes a long time for anything to happen.', 4); }},
    {at: 0, dur: 11, during: k => { hour = h0 + (21 - h0) * k; if (rg) { rg.x = OLD26.x - 44; rg.y = OLD26.y + 54; rg.dir = 1; } hero.x = OLD26.x - 8; hero.y = OLD26.y + 30; hero.dir = 1; }},
    {at: 6, fn: () => say('The light goes. A cloud goes over. A long while.', 3.5)},
    {at: 9, dur: 2, during: k => { OLD26.eye = k; }},
    {at: 11.2, fn: () => { hour = 21; OLD26.hold = true; say2([['old26', '...small.'], ['old26', 'You smell of the low country. Of dog.'], ['boy', '...'], ['old26', 'There was a sea here. I lay in it.'],
      ['old26', 'Then it went further in. Or I came further out. It is hard to tell, lying still.'], ['old26', 'Go and look. Tell it I am still here.'],
      ['boy', 'Its eye closes. It\'s dark. The Ranger has been sitting behind you the whole time.'], ['ranger', 'Didn\'t want to interrupt.']], () => { OLD26.eye = 0; OLD26.hold = false; s.old26 = true; hour = 21.1; saveGame('old26'); questSync(); }); }}]); }
SPK.old26 = () => [OLD26.x - 56, OLD26.y - 10, OLD26.y - 40];
// a great sleeping beast: head down on its paws, a long furred back gone hill-like, moss in the fur. Warm hide ramp, warm dark outline.
const OH26 = {o: '#3a2a22', h: '#d6c4a4', l: '#b8a284', m: '#957f64', s: '#6e5a46', d: '#50402f', b: '#b4946e', moss: '#6e8a46', mossL: '#94ae5a'};
function old26Col(cx, top, bot, n, dk) {   // one column of hide: outline, lit top, mid, shade, a warm under-glow at the belly
  const H = bot - top; if (H <= 0) return; g.fillStyle = dk(OH26.o); g.fillRect(cx, top - 1, 1, H + 2);
  const t1 = top + Math.max(1, Math.round(H * .16)), t2 = top + Math.round(H * .5), t3 = top + Math.round(H * .8);
  g.fillStyle = dk(OH26.h); g.fillRect(cx, top, 1, Math.max(1, Math.round(H * .06))); g.fillStyle = dk(OH26.l); g.fillRect(cx, top + Math.max(1, Math.round(H * .06)), 1, t1 - top);
  g.fillStyle = dk(OH26.m); g.fillRect(cx, t1, 1, t2 - t1); if ((cx + t2) % 2) { g.fillStyle = dk(OH26.l); g.fillRect(cx, t1, 1, 1); }
  g.fillStyle = dk(OH26.s); g.fillRect(cx, t2, 1, t3 - t2); if ((cx + t2) % 2) { g.fillStyle = dk(OH26.m); g.fillRect(cx, t2, 1, 1); }
  g.fillStyle = dk(OH26.b); g.fillRect(cx, t3, 1, bot - t3); if (cx % 2) { g.fillStyle = dk(OH26.s); g.fillRect(cx, t3, 1, 1); } }
function old26Draw() { const x = OLD26.x, y = OLD26.y, n = chNight(), dk = h => n > .2 ? nDim25(h, n) : h, br = (Math.sin(anim * .9) + 1) * 1.3, e = OLD26.eye;
  // shadow
  g.fillStyle = 'rgba(20,14,40,.3)'; for (let i = -78; i <= 82; i += 2) { const w = Math.sqrt(Math.max(0, 1 - ((i - 2) / 80) ** 2)) * 9; g.fillRect(x + i, y + 4 - w * .4, 2, w); }
  // tail, curled round the back end
  for (let i = 0; i <= 18; i++) { const tx = x + 62 + i, h = Math.round(Math.sqrt(Math.max(0, 1 - ((i - 9) / 9.5) ** 2)) * 7); old26Col(tx, y - h - 1, y + 6, n, dk); }
  // the back: a long low hill of fur that rises and falls
  for (let i = -52; i <= 66; i++) { const u = (i - 7) / 60, h = Math.sqrt(Math.max(0, 1 - u * u)) * 34 + (u > -.6 && u < .6 ? br * (1 - Math.abs(u) * 1.4) : 0), tuft = (i * 7 + 3) % 6 < 2 ? 1 : 0;
    old26Col(x + i, Math.round(y - h - tuft), y + 6, n, dk); }
  // the hind leg folded under, a rounded haunch line
  g.fillStyle = dk(OH26.d); for (let i = 0; i < 20; i++) g.fillRect(x + 34 + i, Math.round(y - 4 - Math.sin(i / 19 * Math.PI) * 9), 1, 1);
  // forepaws, out in front, the head resting on them; three pale claws each
  for (const px of [-62, -42]) { for (let i = 0; i <= 16; i++) { const h = Math.round(Math.sqrt(Math.max(0, 1 - ((i - 8) / 8.5) ** 2)) * 5); old26Col(x + px + i, y + 5 - h, y + 9, n, dk); }
    g.fillStyle = dk('#efe4c8'); for (const c of [1, 4, 7]) g.fillRect(x + px + c, y + 8, 1, 2); }
  // the head: broad, low, resting; a long muzzle to the left; a brow over a closed eye
  for (let i = -82; i <= -34; i++) { const u = (i + 52) / 20, skull = Math.sqrt(Math.max(0, 1 - u * u)) * 20, muz = i < -62 ? Math.sqrt(Math.max(0, 1 - ((i + 70) / 12) ** 2)) * 10 : 0; const h = Math.max(skull, muz);
    if (h <= 0) continue; old26Col(x + i, Math.round(y - 4 - h), y + 6, n, dk); }
  g.fillStyle = dk(OH26.o); g.fillRect(x - 81, y - 3, 2, 2); g.fillRect(x - 78, y - 2, 1, 1);   // nostril
  g.fillRect(x - 80, y + 3, 14, 1);                                                             // mouth line
  g.fillStyle = dk(OH26.h); g.fillRect(x - 62, y - 21, 16, 1); g.fillStyle = dk(OH26.d); g.fillRect(x - 62, y - 19, 16, 2);   // the brow ridge
  if (e <= 0) { g.fillStyle = dk(OH26.o); g.fillRect(x - 60, y - 15, 9, 1); g.fillRect(x - 61, y - 16, 1, 1); g.fillRect(x - 51, y - 16, 1, 1); g.fillStyle = dk(OH26.d); for (const l of [-58, -55, -52]) g.fillRect(x + l, y - 14, 1, 1); }   // closed lid, lashes
  else { const o = Math.round(e * 3); g.fillStyle = dk(OH26.o); g.fillRect(x - 61, y - 16 - o, 11, o * 2 + 2); g.fillStyle = '#e8e2b8'; g.fillRect(x - 60, y - 15 - o, 9, o * 2); g.fillStyle = '#c8c090'; g.fillRect(x - 60, y - 15 - o + o * 2 - 1, 9, 1); g.fillStyle = '#2a2418'; g.fillRect(x - 56, y - 15 - o, 1, o * 2);
    g.save(); g.globalCompositeOperation = 'lighter'; glow(x - 55, y - 15, 16, 'rgba(230,226,170,A)', .4 * e); g.restore(); }
  // the ear, laid back; it twitches now and then
  const tw = Math.sin(anim * .7) > .97 ? 2 : 0; for (let i = 0; i < 10; i++) { const w = Math.max(1, Math.round((10 - i) * .6)); g.fillStyle = dk(OH26.o); g.fillRect(x - 44 + i, y - 25 - Math.round(i * .5) - (i > 6 ? tw : 0), 1, w + 2); g.fillStyle = dk(i < 3 ? OH26.m : OH26.l); g.fillRect(x - 44 + i, y - 24 - Math.round(i * .5) - (i > 6 ? tw : 0), 1, w); }
  // moss and lichen in the fur, little flowers on top: it has been lying here a very long time
  for (const [mx, w] of [[-20, 14], [2, 20], [28, 12], [48, 7]]) { const u = (mx + w / 2 - 7) / 60, top = Math.round(y - Math.sqrt(Math.max(0, 1 - u * u)) * 34 - br * .6); g.fillStyle = dk(OH26.moss); g.fillRect(x + mx, top, w, 3); g.fillStyle = dk(OH26.mossL); g.fillRect(x + mx + 2, top - 1, w - 4, 1); }
  g.fillStyle = dk('#f0e0a0'); for (const mx of [-14, 8, 16, 32]) { const u = (mx - 7) / 60; g.fillRect(x + mx, Math.round(y - Math.sqrt(Math.max(0, 1 - u * u)) * 34 - br * .6) - 2, 1, 1); }
  g.fillStyle = dk('#c8ceb8'); for (const [mx, my] of [[-4, -16], [20, -20], [44, -10], [-28, -8]]) g.fillRect(x + mx, y + my, 2, 1); }
// ---- the papermaker waits for this: no price till you've been out past the grey ----------------------------------------------------
{ const pe = INTERACT.wild.find(e => typeof e.x === 'function' && e.label === 'to talk' && Math.abs(e.x() - paperF.x) < 1 && Math.abs(e.y() - paperF.y) < 1);
  if (pe) { const act0 = pe.act; let ln = 0; pe.act = function () { const s = K26(); if (s.paper1 && !s.paper2 && !s.old26) { paperF.hop = .2; return say2([['papermaker', ['Still thinking, love. These things take as long as they take.', 'Come back another time, love. I\'m still thinking.'][ln++ % 2]]]); } return act0.apply(this, arguments); }; } }
// ---- hooks ---------------------------------------------------------------------------------------------------------------------------
if (!window.__k26) { window.__k26 = true;
  // sweep: open water was walkable on the new land (90% of it). Water blocks now, except where a road crosses (bridges, fords)
  { const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild' && x >= 0 && y >= 0 && x < WL.w && y < WL.h && (bits21(x | 0, y | 0) & 1) && !c21Road(x | 0, y | 0) && !c21Road(x | 0, (y | 0) - 6) && !c21Road(x | 0, (y | 0) + 6)) return true; return wb(x, y); }; }
  { const wb = wlBlock; wlBlock = function (x, y) { if (x > 5240 && x < 5284 && y > POST26.y0 + 2 && y < POST26.y1 - 2) return false;
      if (Math.abs(x - OLD26.x - 2) < 72 && y > OLD26.y - 30 && y < OLD26.y + 16 && ((x - OLD26.x - 2) / 72) ** 2 + ((y - OLD26.y + 7) / 22) ** 2 < 1) return true; return wb(x, y); }; }
  const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild') return; post26Fix(); const near = (x, y, r) => Math.abs(x - hero.x) < r && Math.abs(y - hero.y) < r * .75;
    if (near(POST26.x, 1300, 420)) items_.push({x: POST26.x, y: POST26.y0 - 4, hw: 10, hh: 2, d: path26Draw}); if (near(POST26.x, 1300, 420)) items_.push({x: POST26.x + 14, y: POST26.y1 + 6, hw: 8, hh: 30, d: post26Draw});
    if (near(5470, 760, 520)) { items_.push({x: 5470, y: 516, hw: 160, hh: 4, d: or26Ground}); for (let y = 540; y < 980; y += 16) items_.push({x: or26GX() - 9, y, hw: 3, hh: 16, d: () => fen26Post(y)}); if (carry26) items_.push({x: hero.x, y: hero.y + 1, hw: 8, hh: 30, d: carry26Draw}); items_.push({x: PILE26[0], y: PILE26[1], hw: 12, hh: 10, d: pile26Draw}); items_.push({x: bird26X(), y: BIRD26[1] + 1, hw: 4, hh: 24, d: bird26Draw}); }
    if (near(OLD26.x, OLD26.y, 460)) items_.push({x: OLD26.x, y: OLD26.y + 10, hw: 80, hh: 46, d: old26Draw}); };
  const sa = story13After; story13After = function (dt) { sa(dt); const s = K26(); if (scene === 'wild') { mend26.x = or26GX() - 22; }
    if (OLD26.hold) { const rg = party.find(q => q.id === 'ranger'); if (rg) { rg.x = OLD26.x - 44; rg.y = OLD26.y + 54; rg.dir = 1; } hero.x = OLD26.x - 8; hero.y = OLD26.y + 30; hero.dir = 1; if (!convo && !cut) OLD26.hold = false; }
    if (scene === 'wild' && !s.orSaid26 && or26Grey(hero.x, hero.y) && party.some(p => p.id === 'ranger') && !convo && !cut) { s.orSaid26 = true; say2([['ranger', 'Seen this before. Out past Dad\'s old post. Whole streets of it.']]); } };
  { const qt0 = questText; questText = function () { if (carry26) return 'A fence post over your shoulder.'; return qt0(); }; }
}
window.__k26h = {SWEEP26, OR26, OLD26, POST26, GAP26, ev: s => eval(s)};
// ---- his ask 8 Dec: New game / Continue start slowly: fade to black (title theme fades out), 1 s of black and quiet,
// the theme fades in, then the scene comes up out of black.
{ const go26 = menuGo; let fading26 = false;
  const blk = document.createElement('div'); blk.id = 'blk26';
  blk.style.cssText = 'position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:2147483000;transition:opacity 1s ease-in-out';
  document.body.appendChild(blk);
  menuGo = function (m) {
    if (fading26) return;
    const starts = (m === 'new' && (!hasSave() || confirmNew)) || (m === 'cont' && hasSave());
    if (!starts) return go26(m);
    fading26 = true; blk.style.pointerEvents = 'auto'; blk.style.transition = 'opacity 1s ease-in-out'; blk.style.opacity = '1';
    if (window.S20 && S20.hold) S20.hold(true);
    setTimeout(() => {                                   // 1 s fade + 1 s black: start the game under the black, theme fades in
      go26(m); if (window.S20 && S20.hold) S20.hold(false, 1.6);
      setTimeout(() => { blk.style.transition = 'opacity 1.4s ease-in-out'; blk.style.opacity = '0'; }, 700);
      setTimeout(() => { blk.style.pointerEvents = 'none'; fading26 = false; }, 2200);
    }, 2000);
  };
  window.__blk26 = () => ({fading: fading26, op: blk.style.opacity});
}
// ---- polish 8 Dec (M6 checker r2 leftovers) --------------------------------------------------------------------------------------------
// prompt badge never sits on top of a caption line: hide it while they overlap
{ const bb0 = bubble; bubble = function (d, cx, cy) { bb0(d, cx, cy); if (!d || !bub || bub.style.display === 'none') return;
    let hide = false; if (sayEl && sayEl.classList.contains('on')) { const a = bub.getBoundingClientRect(), b = sayEl.getBoundingClientRect(); hide = !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom); }
    bub.style.visibility = hide ? 'hidden' : ''; }; }
// anyone standing behind the old one shows through it, like the tall canopies
{ const od0 = old26Draw; old26Draw = function () { od0(); const x = OLD26.x, y = OLD26.y;
    const ghost = (px, py, fn) => { if (py < y + 10 && py > y - 70 && px > x - 86 && px < x + 84) { g.globalAlpha = .38; fn(); g.globalAlpha = 1; } };
    ghost(hero.x, hero.y, () => blitHero(hero.x, hero.y)); }; }
// the eye at night: one almond eye with a slit pupil, not a lit window
{ const od1 = old26Draw; old26Draw = function () { const e = OLD26.eye; if (e <= 0) return od1(); OLD26.eye = 0; od1(); OLD26.eye = e;
    const x = OLD26.x - 56, y = OLD26.y - 15, o = Math.max(1, Math.round(e * 3));
    g.fillStyle = OH26.d; g.fillRect(x - 6, y - 1, 12, 2);                                     // wipe the shut lid line
    for (let i = -5; i <= 5; i++) { const h = Math.round(Math.sqrt(Math.max(0, 1 - (i / 5.5) ** 2)) * o); if (h <= 0) continue;
      g.fillStyle = OH26.o; g.fillRect(x + i, y - h - 1, 1, h * 2 + 2); g.fillStyle = Math.abs(i) < 3 ? '#f0e6a8' : '#d8cc88'; g.fillRect(x + i, y - h, 1, h * 2); }
    g.fillStyle = '#1e1810'; g.fillRect(x, y - o, 1, o * 2); g.fillStyle = '#fffbe0'; g.fillRect(x - 2, y - o + (o > 1 ? 1 : 0), 1, 1);
    g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y, 14, 'rgba(230,226,170,A)', .35 * e); g.restore(); }; }
// outland spirits never drift onto the grey orchard (checker r2 #12)
{ const pf = pk22Free; pk22Free = function (x, y) { return !or26Grey(x, y) && pf(x, y); }; }
// ---- his play notes 8 Dec: day 1 chores read plainly ------------------------------------------------------------------------------
// the crate: hits rattle the lid, the third knocks it open (the crate stays whole and solid)
{ const sp0 = spr; spr = function (kind, frame, x, y, flip, a, b, t, rot, sy, piv) {
    if (kind !== 'crate' || scene !== 'out') return sp0(kind, frame, x, y, flip, a, b, t, rot, sy, piv);
    const open = crate.broken || crate.cave > 0; sp0(kind, 0, x, y, flip, a, b, t, rot, sy, piv);
    const n = chNight(), dk = h => n > .2 ? nDim25(h, n) : h, X = Math.round(x), Y = Math.round(y);
    if (!open) { if (crate.shake > 0) { g.fillStyle = dk('#3a2010'); g.fillRect(X - 6, Y - 15 - 1, 12, 1); } return; }   // the lid jumps on its nails
    g.fillStyle = dk('#3a2010'); g.fillRect(X - 6, Y - 15, 12, 4);            // the open mouth
    g.fillStyle = dk('#1e120a'); g.fillRect(X - 5, Y - 14, 10, 2);
    if (!story.feedGot) { g.fillStyle = dk('#e6d2a0'); g.fillRect(X - 3, Y - 15, 5, 2); g.fillStyle = dk('#c8ac74'); g.fillRect(X - 3, Y - 14, 5, 1); }   // the sack's top
    // the lid, knocked back and leant on the right side
    g.fillStyle = dk('#3a2010'); g.fillRect(X + 7, Y - 17, 4, 16); g.fillStyle = dk('#d89a5a'); g.fillRect(X + 8, Y - 16, 2, 14); g.fillStyle = dk('#a86a3a'); g.fillRect(X + 8, Y - 9, 2, 1); g.fillRect(X + 9, Y - 16, 1, 14);
    return; }; }
{ const lb0 = liveBlock; liveBlock = function (px, py) { if (scene === 'out' && crate.broken && px > crate.x - 8 && px < crate.x + 11 && py > crate.y - 6 && py < crate.y + 2) return true; return lb0(px, py); }; }
// plain words for day 1 (his note: nobody knows the "knot"/"round" is the stump)
const WORDS26 = [
  ['Hens, kindling, trough. Go on.', 'Feed the hens, split that old stump by the chopping block, fill the trough at the pump. Go on.'],
  ['That round\'s got a knot in it like a fist. Put your whole weight behind it.', 'That old stump by the chopping block. Don\'t just tap it, love. Hold back and put your whole weight behind it.'],
  ['There\'s one last round of wood by the block wants splitting, and the trough wants filling.', 'Then that old stump by the chopping block wants splitting for kindling, and the trough wants filling at the pump.'],
  ['Crack. It splits clean down the knot, and falls into a week of kindling.', 'Crack. The old stump splits clean down the middle, and falls into a week of kindling.'],
  ['Thock. It doesn\'t even notice. That knot needs real weight behind it.', 'Thock. The stump doesn\'t even notice. It needs real weight behind it.']];
let word26 = s => { if (typeof s !== 'string') return s; for (const [a, b] of WORDS26) if (s === a) return b; return s; };
{ const to0 = talkOpen; talkOpen = function (text, who) { return to0(word26(text), who); }; }
{ const s20 = say2; say2 = function (lines, done) { return s20(lines.map(l => Array.isArray(l) ? [l[0], word26(l[1])] : l), done); }; }
{ const sy0 = say; say = function (text, dur) { return sy0(word26(text), dur); }; }
for (const l of GRAN_D1) l[1] = word26(l[1]);
// the stump splits from any side: stand by it and hit
{ const ch0 = choreHit; choreHit = function (P) { if (scene === 'out' && roundLive() && Math.hypot(hero.x - ROUND.x, (hero.y - ROUND.y) * 1.2) < 24) P = Object.assign({}, P, {fx: ROUND.x, fy: ROUND.y - 6}); return ch0(P); }; }
{ const ch1 = choreHit; choreHit = function (P) { const r = round_.rings; ch1(P); if (round_.rings === 1 && r === 0) say('Thock. The stump doesn\'t even notice. It needs real weight behind it.', 2.6); }; }
// no wood splinters when the crate lid pops: just a little dust
{ const pf0 = puff; puff = function (x, y, vx, vy, c, ...r) { if (scene === 'out' && (c === 'rgba(176,122,70,A)' || c === 'rgba(110,70,38,A)') && Math.hypot(x - crate.x, y - crate.y) < 20) return pf0(x, y - 10, vx * .25, vy * .3 - 10, 'rgba(220,200,160,A)', ...r); return pf0(x, y, vx, vy, c, ...r); }; }
// Grandma's "nearly there" names what's left
{ const w0 = word26; const left26 = () => { const t = []; if (!story.hens) t.push(story.feedGot ? 'the hens want their feed' : 'the feed\'s in the old crate by the steps'); if (!story.wood) t.push('that old stump by the chopping block wants splitting'); if (!story.water) t.push('the trough wants filling at the pump'); return t; };
  WORDS26.push(['Nearly there. Go on.', null]);
  word26 = s => { if (s === 'Nearly there. Go on.') { const t = left26(); return t.length ? 'Nearly there. Just ' + t.join(', and ') + '.' : s; } return w0(s); }; }
// a tiny glint on whatever Grandma named, until it's done (day 1 only, after she's told you)
function glint26(x, y, k) { const p = (anim * 1.3 + k) % 2.4; if (p > 1) return; const a = Math.sin(p * Math.PI), r = 1 + Math.round(a * 2);
  g.fillStyle = `rgba(255,248,210,${(a * .95).toFixed(2)})`; g.fillRect(Math.round(x), Math.round(y) - r, 1, r * 2 + 1); g.fillRect(Math.round(x) - r, Math.round(y), r * 2 + 1, 1);
  g.save(); g.globalCompositeOperation = 'lighter'; glow(x + .5, y + .5, 5, 'rgba(255,230,150,A)', .35 * a); g.restore(); }
{ const ci0 = choreItems; choreItems = function () { const o = ci0(); if (scene !== 'out' || story.day !== 1 || !story.talkedGran || cut) return o;
    o.push({y: 9999, d: () => {
      if (!story.feedGot) { if (feedDrop.on) glint26(feedDrop.x + 3, feedDrop.y - 8, 0); else glint26(crate.x + 4, crate.y - 16, 0); }
      else if (!story.hens) glint26(CHORE.hens[0], CHORE.hens[1] - 12, .6);
      if (!story.wood && roundLive()) glint26(ROUND.x + 4, ROUND.y - 13, 1.2);
      if (!story.water) glint26(CHORE.water[0], CHORE.water[1] - 16, 1.8); }});
    return o; }; }
// the rooster tells you he's coming before the Shift keycap shows (his note: it came out of nowhere)
{ const rs0 = rooStep; rooStep = function (dt) { const was = roo.st; rs0(dt);
    if (roo.st === 'puff' && was !== 'puff') { if (!roo.told26) { roo.told26 = true; roo.t = 1.4; say('The rooster puffs himself up and scrapes the dirt. He\'s about to charge you.', 3); } else roo.t = Math.max(roo.t, .9); } }; }
// the hay pen's north wall had gaps in its footprint (x 57-62, 105-117): the dog and party stood inside the wall and drew on top of it
{ const lb1 = liveBlock; liveBlock = function (px, py) { if (scene === 'out' && px > 36 && px < 146 && py > 148 && py < 162) return true; return lb1(px, py); }; }
// his note 8 Dec: the crate lid only gives to a 3-hit combo; stop between hits and it settles shut again
{ let last26 = 3, t26 = 0; const cs0 = choresStep; choresStep = function (dt, rdt) { cs0(dt, rdt);
    if (scene === 'out' && crate.cave > 0 && last26 === 3) { crate.cave = 0; crate.hp = 2; }   // a heavy hit alone doesn't open it: it counts as one
    if (scene !== 'out' || crate.broken || crate.cave > 0) { last26 = crate.hp; return; }
    if (crate.hp < last26) t26 = 0; else t26 += dt;
    if (crate.hp < 3 && t26 > 1.4 && !(crate.hp === 0)) { crate.hp = 3; if (!crate.said26) { crate.said26 = true; say('The lid settles back shut. It needs three quick thumps in a row.', 2.8); } }
    last26 = crate.hp; }; }
WORDS26.push(['Hens want their breakfast. Feed\'s in that old crate by the steps. Lid\'s swollen shut again, so give it a good thump.', 'Hens want their breakfast. Feed\'s in that old crate by the steps. Lid\'s swollen shut again, so give it three good thumps, quick as you like.'],
  ['Feed\'s in the crate by the steps. Thump the lid, it sticks.', 'Feed\'s in the crate by the steps. Three quick thumps on the lid, it sticks.']);
for (const l of GRAN_D1) l[1] = word26(l[1]);
// his note 8 Dec: hits on the crate land from any side (the crate is solid, so from the front the fist never reached it)
{ const pp0 = punchPose; punchPose = function () { const P = pp0();
    if (P && scene === 'out' && story.day === 1 && !crate.broken && crate.hp > 0 && Math.hypot(hero.x - crate.x, (hero.y - crate.y) * 1.2) < 26 && Math.hypot(crate.x - P.fx, (crate.y - 6) - P.fy) >= 13) return Object.assign({}, P, {fx: crate.x, fy: crate.y - 6});
    return P; }; }
// his note 8 Dec: the Shift keycap shows only in the last moment before the rooster strikes, so you react in time
{ const rs1 = rooStep; rooStep = function (dt) { rs1(dt); if (roo.st === 'puff' && roo.t > .45 && kcWant && kcWant.key === 'Shift') kcWant = null; }; }
// TEMP (his ask 8 Dec): a link on the title menu to the old land build (v0.20, the vaster outlands), opens in its own tab. Remove after the land rebuild.
{ const st = document.createElement('style'); st.textContent = '#old26{position:fixed;left:16px;bottom:14px;z-index:40;display:none;font:600 13px/1 "Pixelify Sans",sans-serif;color:#fff3dc;text-decoration:none;background:rgba(20,16,24,.72);border:1px solid rgba(243,230,207,.35);border-radius:6px;padding:8px 11px}body.titling #old26{display:block}#old26:hover{background:rgba(60,40,50,.85)}';
  document.head.appendChild(st); const a = document.createElement('a'); a.id = 'old26'; a.href = 'https://claude.ai/artifact/9UkBCApvbxHSPEcSUxpgHX'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Old land (v0.20) ↗'; document.body.appendChild(a); }
// polish: choice menus and key hints in the game's pixel type (they were in a system font)
{ const st = document.createElement('style'); st.textContent = '#ch17,#ch17 *{font-family:"Pixelify Sans",sans-serif!important}#ch17{font-size:16px!important;line-height:1.45!important}kbd,#tip b,#title .ctl kbd,.sat .foot kbd{font-family:"Pixelify Sans",sans-serif!important}#fsbtn,#fsbtn *{font-family:"Pixelify Sans",sans-serif!important}';
  document.head.appendChild(st); }
// polish (his rule: the dog and party only stand where the boy can): if a follower has been inside something solid for a moment,
// it steps out to the nearest open spot (no fights, no cuts)
function unstick26(o, dt) { if (!o || cut || convo || TITLE || (typeof f14fight === 'function' && f14fight())) { if (o) o.in26 = 0; return; }
  if (free(o.x, o.y)) { o.in26 = 0; return; } o.in26 = (o.in26 || 0) + dt; if (o.in26 < .35) return;
  for (let r = 3; r <= 30; r += 3) for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, x = o.x + Math.cos(a) * r, y = o.y + Math.sin(a) * r * .8; if (free(x, y)) { o.x = x; o.y = y; o.in26 = 0; if ('tx' in o) { o.tx = x; o.ty = y; } return; } } }
{ const ds0 = dogStep; dogStep = function (dt) { ds0(dt); if (typeof dogC === 'object' && dogC.on) unstick26(dogC, dt); }; }
{ const fm0 = fol14Member; fol14Member = function (p, i, dt) { const r = fol14Member0(p, i, dt); unstick26(p, dt); return r; }; var fol14Member0 = fm0; }
