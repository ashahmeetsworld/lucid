// =====================================================================================================================
// v0.25 · MILESTONE 5, KINDLEWICK (eps 13-14) (k25.js). Appetite and making: the lantern town.
// The town was a walled field with a few houses. Now: the lantern fair building up across the north field (stalls in rows,
// strings of lanterns over every street and lane), a cottage row and workshops to the west and east.
// EP 13 · LANTERNS: the town's own trouble: three days to the fair, and every night the fair's lanterns walk off their hooks.
//   The lamplighter can't catch them (they don't run from her, they just don't come back). The turn: catch them and bring them
//   to her; she hangs them. Kindlewick pays (a coin each) and Kindlewick charges (she'll sell you one back at a markup).
// EP 14 · THE MUSIC'S GONE: the bells, the first night: the Ranger goes to pieces and you find him on the wall and sit with
//   him; no words till "...Thanks." The square at night: spirits work the night market (one pours cider, one carries lanterns on
//   a pole). The square's quiet: no music since spring. The papermaker's price and the grille (v0.17) carry on from here.
// =====================================================================================================================
const KW25 = {places: [["c_stall_fruit", 4319, 166], ["stall15", 4462, 165], ["c_stall_flower", 4544, 165], ["c_stall_bread", 4684, 172], ["stall15", 4833, 170], ["c_stall_fruit", 4912, 165], ["stall15", 4983, 165], ["c_stall_flower", 5062, 170], ["c_stall_bread", 5128, 173], ["stall15", 4398, 244], ["c_stall_fruit", 4545, 243], ["stall15", 4616, 234], ["c_stall_flower", 4687, 234], ["c_stall_bread", 4766, 236], ["stall15", 4836, 240], ["c_stall_fruit", 4908, 242], ["stall15", 5058, 242], ["c_stall_flower", 4839, 314], ["c_stall_bread", 4914, 310], ["stall15", 4992, 309], ["c_stall_fruit", 5061, 313], ["stall15", 5135, 309], ["c_stall_flower", 4318, 377], ["c_stall_bread", 4473, 386], ["stall15", 4539, 375], ["c_stall_fruit", 4692, 381], ["stall15", 4763, 385], ["c_stall_flower", 4839, 378], ["c_stall_bread", 4915, 375], ["stall15", 5060, 376], ["c_stall_fruit", 5140, 379], ["stall15", 4316, 451], ["c_stall_flower", 4472, 445], ["c_stall_bread", 4548, 452], ["stall15", 4619, 456], ["c_stall_fruit", 4689, 449], ["stall15", 4841, 451], ["c_stall_flower", 4915, 456], ["c_stall_bread", 4987, 445], ["stall15", 5055, 448], ["c_stall_fruit", 5135, 455], ["stall15", 4764, 524], ["c_stall_flower", 4837, 514], ["c_stall_bread", 4913, 519], ["stall15", 4982, 523], ["c_stall_fruit", 5055, 521], ["c_cottage", 4057, 140], ["c_cottage2", 4062, 258], ["c_tailor", 4059, 384], ["c_cottage3", 4190, 377], ["c_shop2", 4057, 504], ["c_cottage", 4187, 494], ["c_house2", 4190, 1240], ["c_shop3", 5175, 875]]};
{ const DECOR = /^(rock|boulder|grass_|bush_|fern|mush|rock15|boulder15)/;
  KW25.places = KW25.places.filter(([k, x, y]) => Math.hypot(x - 4800, y - 566) > 60 && !(k === 'c_shop3' && Math.hypot(x - 5175, y - 875) < 20));
  for (let i = WL_PLACES.length - 1; i >= 0; i--) { const q = WL_PLACES[i]; if (/^(rock|boulder)/.test(q[0]) && q[1] > 4280 && q[1] < 5180 && q[2] > 120 && q[2] < 545) WL_PLACES.splice(i, 1); }   // r1: the fair ground is cleared, no boulders in the aisles
  for (const [k, x, y] of KW25.places) { const I = WL_IDX[k], w = I ? I.r[2] : 40, h = I ? I.r[3] : 40;
    for (let i = WL_PLACES.length - 1; i >= 0; i--) { const q = WL_PLACES[i]; if (DECOR.test(q[0]) && Math.abs(q[1] - x) < w / 2 + 8 && q[2] > y - h * .5 - 8 && q[2] < y + 10) WL_PLACES.splice(i, 1); }
    WL_PLACES.push([k, x, y]); } }
{ const wa = wlAdd; wlAdd = function (k, x, y, o) { if (/^(rock15|boulder15|log_|stump_|bush_)/.test(k) && x > 4280 && x < 5180 && y > 120 && y < 545) return null; return wa(k, x, y, o); }; }   // r1: no boulders in the fair aisles
Object.assign(ROLES, {lamp25: 'Lamplighter', cider25: '', pole25: ''});
const K25 = () => S17();
const inKW = () => scene === 'wild' && inCity(hero.x, hero.y);
// ---- lantern strings: over the fair rows and the streets ----------------------------------------------------------------------
const STR25 = [];   // [x0, y, x1, sag, seed]
for (const y of [204, 278, 346, 416, 487]) for (let x = 4330; x < 5130; x += 100) STR25.push([x, y, x + 100, 8, x + y]);   // r1: between the stall rows, not along them
for (const y of [880, 990, 1120, 1240, 1360]) STR25.push([4434, y, 4490, 4, y]);   // r2: across the main street, from each lamp post to an iron pole opposite
for (const [x0, x1] of [[4760, 4880], [4880, 5000], [5000, 5120]]) STR25.push([x0, 720, x1, 7, x0]);   // r2: Chandlers' Lane, post to post along the south kerb (clear of the house fronts and roofs)
for (let x = 4250; x < 4560; x += 80) STR25.push([x, 1500, x + 80, 6, x * 3]);   // over the gate plaza
const ND25 = {}; function nDim25(h, n) { const k = h + (n * 10 | 0); if (ND25[k]) return ND25[k]; const v = parseInt(h.slice(1), 16), c = [(v >> 16) & 255, (v >> 8) & 255, v & 255], M = [1 - .55 * n, 1 - .5 * n, 1 - .3 * n]; return ND25[k] = `rgb(${c.map((q, i) => Math.round(q * M[i])).join(',')})`; }
const pole25ok = (x, y) => !KW25.places.some(([k, px, py]) => Math.abs(px - x) < 30 && y - py > -6 && y - py < 16) && !(typeof KWNT !== 'undefined' && KWNT.posts.some(p => Math.abs(p[0] - x) < 6 && Math.abs(p[1] - y) < 8));   // r2: no pole where a lamp post stands
const LCOL25 = ['#e8503a', '#f2b84b', '#e8783a', '#d8c060', '#c85a8a'];
function str25Draw(s) { const [x0, y, x1, sag, sd] = s, n = chNight(), fair = !!K25().fair25, top = y - 30, dk = h => n18Warm(h, 0) && (n > .2 ? nDim25(h, n) : h);
  if (s.p0 === undefined || s.pk === false) { s.p0 = pole25ok(x0, y); s.p1 = pole25ok(x1, y); s.pk = typeof KWNT !== 'undefined' && KWNT.ok; }
  for (const [px, ok] of [[x0, s.p0], [x1, s.p1]]) if (ok) { g.fillStyle = 'rgba(20,14,40,.25)'; g.fillRect(px - 1, y, 5, 2); g.fillStyle = dk('#4e4840'); g.fillRect(px - 1, y - 2, 4, 3); g.fillStyle = dk('#8e8474'); g.fillRect(px - 1, y - 2, 4, 1);   // a stone foot
    g.fillStyle = dk('#2e2e38'); g.fillRect(px, top, 2, 30); g.fillStyle = dk('#6a6a78'); g.fillRect(px, top, 1, 29); g.fillStyle = dk('#2e2e38'); g.fillRect(px - 1, top - 2, 4, 2); g.fillStyle = dk('#d8a040'); g.fillRect(px, top - 4, 2, 2); }   // an iron pole, a brass finial
  const N = Math.max(3, Math.round((x1 - x0) / 13)), P = i => { const t = i / N; return [Math.round(x0 + 1 + (x1 - x0) * t), Math.round(top + 2 + Math.sin(t * Math.PI) * sag)]; };
  const M = Math.max(N * 4, x1 - x0); for (let i = 0; i < M; i++) { const t = i / M, q = (t * N) % 1, near = Math.min(q, 1 - q) < .12;   // r3: at night the cord catches the lanterns' light, so they hang from it, not in the air
    g.fillStyle = n > .3 ? (near ? '#b88a58' : '#5e4e4a') : dk('#2a2026'); g.fillRect(Math.round(x0 + 1 + (x1 - x0) * t), Math.round(top + 2 + Math.sin(t * Math.PI) * sag), 1, 1);
    if (n > .3) { g.fillStyle = 'rgba(16,12,24,.5)'; g.fillRect(Math.round(x0 + 1 + (x1 - x0) * t), Math.round(top + 3 + Math.sin(t * Math.PI) * sag), 1, 1); } }
  for (let i = 1; i < N; i++) { const [lx, ly] = P(i), gone = !fair && n > .5 && (sd + i) % 4 === 0; if (gone) { g.fillStyle = '#4a3a2a'; g.fillRect(lx, ly, 1, 2); continue; }   // an empty hook
    const c = LCOL25[(sd + i) % LCOL25.length], lit = n > .25, cc = lit ? c : dk(c), Y = ly + 1;   // a round paper lantern: a cap, a ribbed belly lit from inside, a tassel
    g.fillStyle = dk('#2a2026'); g.fillRect(lx, Y, 1, 1); g.fillRect(lx - 1, Y + 1, 3, 1);
    g.fillStyle = cc; g.fillRect(lx - 1, Y + 2, 3, 1); g.fillRect(lx - 2, Y + 3, 5, 3); g.fillRect(lx - 1, Y + 6, 3, 1);
    g.fillStyle = lit ? '#fff0c0' : dk('#f4e6c8'); g.fillRect(lx - 1, Y + 3, 1, 2); if (lit) { g.fillStyle = '#ffe6a0'; g.fillRect(lx, Y + 3, 1, 2); }
    g.fillStyle = 'rgba(40,16,20,.35)'; g.fillRect(lx - 2, Y + 4, 5, 1); g.fillStyle = dk('#2a2026'); g.fillRect(lx - 1, Y + 7, 3, 1); g.fillStyle = cc; g.fillRect(lx, Y + 8, 1, 2);
    if (n > .25) { g.save(); g.globalCompositeOperation = 'lighter'; glow(lx, ly + 4, 9, 'rgba(255,190,110,A)', .35 * n); g.restore(); } } }
// ---- EP 13: the walking lanterns + the lamplighter ----------------------------------------------------------------------------
const LW25 = {list: [], carry: 0, said: 0};
function lw25Spawn() { LW25.list.length = 0; const left = 5 - (K25().hung25 || 0); for (let i = 0; i < left; i++) LW25.list.push({x: 4500 + i * 140 + (i % 2) * 40, y: 250 + (i % 3) * 90, a: i, t: 0, hop: 0, c: LCOL25[i % 5]}); }
function lw25Step(dt) { const s = K25(); if (s.fair25 || !inKW() || chNight() < .5 || cut || convo) return; if (!LW25.list.length && LW25.carry + (s.hung25 || 0) < 5) lw25Spawn();
  for (let i = LW25.list.length - 1; i >= 0; i--) { const L = LW25.list[i]; L.t += dt; L.hop = Math.abs(Math.sin(L.t * 7)) * 3;
    const dx = L.x - hero.x, dy = L.y - hero.y, d = Math.hypot(dx, dy); let vx = Math.cos(L.a) * 12, vy = Math.sin(L.a) * 8; L.a += (Math.sin(L.t * .7 + i) * .8) * dt;
    if (d < 60) { vx = dx / d * 34; vy = dy / d * 26; }   // they edge away, not fast
    const nx = L.x + vx * dt, ny = L.y + vy * dt; if (!wlBlock(nx | 0, ny | 0) && inCity(nx, ny) && Math.hypot(nx - 4390, ny - 320) > 70) { L.x = nx; L.y = ny; } else L.a += 2;
    if (d < 12) { LW25.list.splice(i, 1); LW25.carry++; v17Audio && v17Audio('wires', L.x, L.y);
      say(LW25.said++ ? 'Got one.' : 'A lantern, off its hook, hopping down the lane on its own. You catch it. It wriggles, then settles, warm in your hands.', 2.6); } } }
function lw25Draw(L) { const x = Math.round(L.x), y = Math.round(L.y - L.hop); g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 3, Math.round(L.y), 7, 1);
  g.fillStyle = '#2a1a14'; g.fillRect(x - 3, y - 9, 7, 9); g.fillStyle = L.c; g.fillRect(x - 2, y - 8, 5, 7); g.fillStyle = '#fff0c0'; g.fillRect(x - 1, y - 6, 2, 3); g.fillStyle = '#2a1a14'; g.fillRect(x, y - 11, 1, 2);
  g.fillStyle = '#2a1a14'; g.fillRect(x - 2, y, 1, 1 + (L.hop > 1.5 ? 0 : 1)); g.fillRect(x + 2, y, 1, 1 + (L.hop > 1.5 ? 1 : 0));   // two little legs, of course
  g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y - 5, 12, 'rgba(255,190,110,A)', .45); g.restore(); }
const lamp25 = npc17('lamp25', 'wild', 4733, 556, 5, false, () => true, f => { const s = K25();
  if (LW25.carry) { const n = LW25.carry; LW25.carry = 0; s.hung25 = (s.hung25 || 0) + n; inv.coins += n; coinSync(true);
    if (s.hung25 >= 5) return say2([['lamp25', 'That\'s the last hook full. Every one. First time since spring.'], ['lamp25', 'Here. A coin each. Kindlewick pays.'], ['lamp25', 'Spend it here, mind. Kindlewick charges, too.'], ['boy', 'The whole fair ground is lit. People come out to look at it.']], () => { s.fair25 = true; saveGame('fair'); questSync(); });
    return say2([['lamp25', n > 1 ? 'Look at that. ' + n + ' of them.' : 'Oh, there it is.'], ['lamp25', 'Up you go. Stay.'], ['boy', 'She hangs it back on its hook. It sulks a bit, then shines.'], ['lamp25', 'A coin each. Kindlewick pays.']], () => saveGame('hung')); }
  if (s.fair25) return say2([['lamp25', ['Every hook. I still check, every night.', 'They behave now. Mostly. The red one doesn\'t.', 'Spend it here. It all comes back round.'][f.line++ % 3]]]);
  if (!s.lamp25) return say2([['lamp25', 'Three days to the fair. Every night they walk off their hooks.'], ['lamp25', 'They don\'t run from me. They just don\'t come back.'], ['lamp25', 'If you see one about after dark, I\'d be grateful. Grateful\'s a coin, here.']], () => { s.lamp25 = 1; saveGame('lamp25'); });
  say2([['lamp25', ['After dark. They go after dark.', (h => ['None back yet. All five still out.', 'One back on its hook. Four still out.', 'Two back. Three still out.', 'Three back. Two still out.', 'Four back. One still out.'][h] || '')(s.hung25 || 0)][f.line++ % 2]]]); });
SPK.lamp25 = () => [lamp25.x, lamp25.y, lamp25.y - 31];
// ---- EP 14: the bells (the first night) -----------------------------------------------------------------------------------------
const WALL25 = [5236, 772];   // r1: the inner foot of the east wall (clear ground), not on it
const BH25 = {on: false};
function bells25Place() { hero.x = WALL25[0]; hero.y = WALL25[1]; hero.dir = 2; const p = party.find(q => q.id === 'ranger'); if (p) { p.x = WALL25[0] - 15; p.y = WALL25[1] + 1; p.dir = 0; p.vx = p.vy = 0; } }
function bells25Hold() { if (BH25.on) { bells25Place(); if (!convo && !cut) BH25.on = false; } }
function bells25Step() { const s = K25(); if (s.bells25 || !inKW() || cut || convo || hour < 21 || hour > 23.5 || !party.some(p => p.id === 'ranger')) return; s.bells25 = 1;
  const C = (t, txt) => ({at: t, fn: () => { cardText = txt; }});
  runCut([{at: 0, fn: () => { shakeT = .2; v17Audio && v17Audio('bell', hero.x, hero.y); say((typeof BELLS25_TXT === 'string' && BELLS25_TXT) || 'The bells. All of them, all at once, right over your head.', 2.4); }},
    {at: 1.6, fn: () => { shakeT = .2; }}, {at: 2.4, fn: () => { document.body.classList.add('carding'); }}, {at: 2.4, dur: .8, during: k => { blackout = k; }},
    C(3.3, 'He\'s gone from beside you.'), C(5.6, 'You find him under the wall, hands flat over his ears.'), C(8.6, 'You stand next to him. You don\'t say anything.'),
    C(11.4, 'The bells go on for a long time. Then they stop.'),
    {at: 14, fn: () => { cardText = ''; BH25.on = true; bells25Place(); snapCam(); }},
    {at: 14.1, dur: 1.2, during: k => { blackout = 1 - k; }},
    {at: 15.4, fn: () => { blackout = 0; document.body.classList.remove('carding');
      say2([['ranger', '...'], ['ranger', '...Thanks.']], () => saveGame('bells')); }}]); }
// ---- EP 14: the night market's spirit workers (jobs, not mysteries) ---------------------------------------------------------------
const NM25 = [{id: 'cider', x: 4332, y: 724, look: ['A spirit behind the cider barrel, pouring. It pours exactly one cup, every time, and slides it over.', 'Nobody thanks it. Nobody blinks.']},
  {id: 'pole', x: 4612, y: 726, look: ['A spirit with a long pole, carrying lanterns from one side of the square to the other, and back.', 'It doesn\'t seem to be going anywhere. It seems to be enjoying it.']}];
for (const m of NM25) { m.x0 = m.x; INTERACT.wild.push({x: () => m.x, y: () => m.y + 6, r: 18, label: 'to look', badge: () => [m.x, m.y - 34], when: () => chNight() > .5,
  act() { say2(m.look.map(l => ['boy', l]).concat(K25().fair25 ? [] : [['boy', 'No music, though. The square\'s quiet as a shut shop.']])); }}); }
function nm25Step(dt) { const m = NM25[1]; m.t = (m.t || 0) + dt; if (!convo) { const k = Math.sin(m.t * .35); m.x = m.x0 + (k > 0 ? k * 20 : k * 46); } m.face = Math.cos(m.t * .35) >= 0 ? 1 : -1; }
function nm25Body(x, y, f) {   // a soft spirit: rounded head, shoulders, a hem that ripples; outline, light side, shade side
  const W = [5, 7, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10]; const n = W.length, top = y - n;
  for (let i = 0; i < n; i++) { const w = W[i], yy = top + i; g.fillStyle = '#4a5888'; g.fillRect(x - w, yy, w * 2 + 1, 1);
    if (i > 0) { g.fillStyle = '#b4c2e6'; g.fillRect(x - w + 1, yy, w * 2 - 1, 1); g.fillStyle = '#dce6fa'; g.fillRect(x - w + 1 + (f < 0 ? 3 : 0), yy, w - 1, 1); g.fillStyle = '#f4f8ff'; if (i < 8) g.fillRect(x - w + 2 + (f < 0 ? 4 : 0), yy, 2, 1); g.fillStyle = '#8e9cc8'; g.fillRect(f < 0 ? x - w + 1 : x + w - 2, yy, 2, 1); } }
  for (let k = -9; k <= 9; k += 3) { const h = (Math.sin(anim * 4 + k) > 0) ? 1 : 0; g.fillStyle = '#4a5888'; g.fillRect(x + k, y, 2, 1 + h); g.fillStyle = '#8e9cc8'; g.fillRect(x + k, y - 1, 2, 1); }
  g.fillStyle = '#2a2a48'; g.fillRect(x - 3 + f, top + 6, 2, 2); g.fillRect(x + 2 + f, top + 6, 2, 2); g.fillStyle = 'rgba(232,160,180,.5)'; g.fillRect(x - 5 + f, top + 9, 2, 1); g.fillRect(x + 4 + f, top + 9, 2, 1); }
function nm25Draw(m) { const n = chNight(); if (n < .5) return; const f = m.face || 1, x = Math.round(m.x), b = Math.round(Math.sin(anim * 2 + m.x0) * 1.5), y = Math.round(m.y) + b - 2, A = Math.min(1, (n - .5) * 3);
  g.save(); g.globalAlpha = .9 * A; g.fillStyle = 'rgba(20,14,40,.25)'; g.fillRect(x - 7, Math.round(m.y) + 1, 15, 2);
  if (m.id === 'cider') { g.fillStyle = '#3a2418'; g.fillRect(x + 9, y - 13, 12, 14); g.fillStyle = '#7a4e32'; g.fillRect(x + 10, y - 12, 10, 12); g.fillStyle = '#9a6a42'; g.fillRect(x + 10, y - 12, 4, 12); g.fillStyle = '#c89a4a'; g.fillRect(x + 10, y - 9, 10, 1); g.fillRect(x + 10, y - 4, 10, 1); }
  nm25Body(x, y, f);
  if (m.id === 'cider') { g.fillStyle = '#3a2418'; g.fillRect(x + 6, y - 10, 4, 4); g.fillStyle = '#e8c070'; g.fillRect(x + 7, y - 9, 2, 2); }
  else { g.fillStyle = '#3a2a1e'; g.fillRect(x - 22, y - 23, 45, 2); g.fillStyle = '#7a5a3a'; g.fillRect(x - 22, y - 23, 45, 1); g.fillStyle = '#3a2a1e'; g.fillRect(x + 6 * f, y - 22, 2, 10);
    for (const o of [-18, 0, 18]) { const sw = Math.round(Math.sin(anim * 3 + o) * 1); g.fillStyle = '#2a1a14'; g.fillRect(x + o - 2 + sw, y - 21, 5, 7); g.fillStyle = LCOL25[(o + 36) % 5]; g.fillRect(x + o - 1 + sw, y - 20, 3, 5); g.fillStyle = '#fff0c0'; g.fillRect(x + o + sw, y - 19, 1, 2);
      g.save(); g.globalCompositeOperation = 'lighter'; glow(x + o, y - 17, 9, 'rgba(255,190,110,A)', .45); g.restore(); } }
  g.restore(); }
// ---- r1: stallholders by day, and the busker's empty crate ---------------------------------------------------------------------
Object.assign(ROLES, {fr25: 'Fruit seller', br25: 'Baker', fl25: 'Flower seller', tk25: 'Tinker', br25b: 'Baker', tk25b: 'Tinker'});
const day25 = () => chNight() < .5;
const SH25 = [['fr25', 4571, 247, 0, false, ['Plums. Grew them myself.', 'Well. The tree did. I supervised.']], ['br25', 4710, 176, 1, false, ['Bread by the loaf, not the slice. We\'re not animals.']],
  ['fl25', 4865, 318, 2, false, ['Everyone\'s making something for the fair. I\'m making change.']], ['tk25', 4488, 169, 1, true, ['Fixed it, sold it, bought it back broken. Good week.']],
  ['br25b', 4499, 390, 3, true, ['Three days to the fair. Nobody\'s slept.', 'You can tell who\'s from here. They\'re the ones eating while they walk.']],
  ['tk25b', 4645, 460, 7, true, ['You\'re not from here. You\'ve got the look.', 'Hungry and not buying.']]];
for (const [id, x, y, row, two, lines] of SH25) npc17(id, 'wild', x, y, row, two, day25, f => say2([[id, lines[f.line++ % lines.length]]]), {face: -1});
// r1: a flagstone landing in front of the gate arch, over the cliff lip, so the way in reads as a way in
function land25Draw() { land25Slab(4436, 4486, 1621, 1647); land25Slab(4486, 4534, 1631, 1647); }
function land25Slab(x0, x1, y0, y1) { const n = chNight(), dk = h => n > .2 ? nDim25(h, n) : h; g.fillStyle = dk('#5a4c3c'); g.fillRect(x0 - 1, y0, x1 - x0 + 2, y1 - y0 + 5);
  for (let y = y0; y < y1; y += 6) for (let x = x0 + ((y / 6) % 2) * 5; x < x1; x += 10) { const w = Math.min(9, x1 - x), h = Math.min(5, y1 - y); g.fillStyle = dk('#b4a68c'); g.fillRect(x, y, w, h); g.fillStyle = dk('#cbbea2'); g.fillRect(x, y, w, 1); g.fillStyle = dk('#968870'); g.fillRect(x, y + h - 1, w, 1); }
  g.fillStyle = dk('#7a6a54'); g.fillRect(x0 - 1, y1, x1 - x0 + 2, 3); g.fillStyle = dk('#4a3c2e'); g.fillRect(x0 - 1, y1 + 3, x1 - x0 + 2, 2); g.fillStyle = dk('#8a9a5a'); g.fillRect(x0 + 3, y1 - 1, 3, 1); g.fillRect(x1 - 9, y0 + 7, 2, 1); }
const land25N = land25Draw;
{ const sg = FOLK.find(f => f.id === 'sergeant'), cp = FOLK.find(f => f.id === 'captain'); if (sg) { sg.x = 4434; sg.y = 1645; } if (cp) { cp.x = 4540; cp.y = 1629; } }   // r2: the guards flank the landing, not the way in
const BUSK25 = [4650, 772];
INTERACT.wild.push({x: BUSK25[0], y: BUSK25[1] + 6, r: 16, label: 'to look', badge: [BUSK25[0], BUSK25[1] - 22], act() { say2(K25().fair25 ? [['boy', 'Still no busker. The hat\'s still there, and the one coin in it.']] : [['boy', 'A crate with a hat on it, upside down. No busker.'], ['boy', 'One coin in the hat. It\'s gone green.']]); }});
const busk25N = busk25Draw;
function busk25Draw() { const x = BUSK25[0], y = BUSK25[1], n = chNight(), dk = h => n > .2 ? nDim25(h, n) : h; g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 9, y, 19, 2); g.fillStyle = dk('#3a2418'); g.fillRect(x - 9, y - 11, 19, 12); g.fillStyle = dk('#9a6a42'); g.fillRect(x - 8, y - 10, 17, 10); g.fillStyle = dk('#b8844e'); g.fillRect(x - 8, y - 10, 17, 2); g.fillStyle = dk('#6a4228'); g.fillRect(x - 8, y - 5, 17, 1);
  g.fillStyle = dk('#2a2030'); g.fillRect(x - 5, y - 14, 10, 4); g.fillStyle = dk('#4a3a58'); g.fillRect(x - 4, y - 14, 8, 1); g.fillStyle = dk('#7a9a6a'); g.fillRect(x - 1, y - 13, 2, 1); }
// night grade on the drawn things

// ---- hooks -------------------------------------------------------------------------------------------------------------------------
if (!window.__k25) { window.__k25 = true;
  { const wb = wlBlock; wlBlock = function (x, y) { if (x > 4440 && x < 4482 && y > 1594 && y < 1648 || x >= 4482 && x < 4532 && y > 1631 && y < 1648) return false; return wb(x, y); }; }   // r1: the gate arch is a way in (the new land had sealed it with the cliff lip)
  const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !inCity(hero.x, hero.y) && Math.hypot(hero.x - 4460, hero.y - 1640) > 400) return;
    const near = (x, y, r) => Math.abs(x - hero.x) < r && Math.abs(y - hero.y) < r * .75;
    for (const s of STR25) if (near((s[0] + s[2]) / 2, s[1], 420)) items_.push({x: (s[0] + s[2]) / 2, y: s[1], hw: (s[2] - s[0]) / 2, hh: 32, d: () => str25Draw(s)});
    if (chNight() > .5 && !K25().fair25) for (const L of LW25.list) items_.push({x: L.x, y: L.y, hw: 4, hh: 12, d: () => lw25Draw(L)});
    for (const m of NM25) if (near(m.x, m.y, 400)) items_.push({x: m.x, y: m.y, hw: 8, hh: 24, d: () => nm25Draw(m)});
    if (near(4476, 1630, 420)) items_.push({x: 4476, y: 1598, hw: 32, hh: 4, d: () => land25N()});
    if (near(BUSK25[0], BUSK25[1], 400)) items_.push({x: BUSK25[0], y: BUSK25[1], hw: 10, hh: 16, d: () => busk25N()}); };
  const sa = story13After; let qn25 = -1; story13After = function (dt) { sa(dt); lw25Step(dt); bells25Step(); bells25Hold(); nm25Step(dt); if (scene === 'wild' && hero.x > 4474 && hero.x < 4500 && hero.y > 1620 && hero.y < 1641 && !cut && !convo) hero.x = Math.max(4474, hero.x - 45 * dt);   // r2: the landing funnels you into the arch
    const qn = (chNight() > .5 ? 1 : 0) + LW25.carry * 2; if (inKW() && qn !== qn25) { qn25 = qn; questSync && questSync(); } };
  { const qt0 = questText; questText = function () { const s = K25(), r = qt0(); if (!s.kwGate || s.undercroft) return r;
    if (LW25.carry) return LW25.carry > 1 ? 'A warm lantern in each hand.' : 'A warm lantern, held in both hands.'; if (s.lamp25 && !s.fair25 && chNight() > .5) return 'Somewhere in the lanes, a lantern is walking.'; return r; }; }
}
window.__k25h = {KW25, STR25, LW25, NM25, WALL25, ev: s => eval(s)};
