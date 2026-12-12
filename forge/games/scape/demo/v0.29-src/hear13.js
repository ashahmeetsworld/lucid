// ==== v0.13 · deeper in the hearing ruin ('hear2') ============================================================================
// Past the first room's back door: a landing, the drip hall (three ways: an echo that goes nowhere, an iron door, and a way you
// only find by following the dripping), the first fight, a bell somewhere north (follow it to a key), the iron door, the second
// fight, and a still pool at the bottom where the sound comes from. One secret off the second fight's room, found only in the
// dream slip. The map is carved from rects at load and painted once (8 px tiles); lights and sounds are live.
const H2T = 8, H2W = 96, H2H = 88;
const H2R = {                                       // rooms [x0, y0, x1, y1] in tiles (x1, y1 exclusive)
  r0: [10, 74, 25, 85], r1: [6, 46, 34, 62], r2: [46, 42, 72, 64], r3: [70, 2, 88, 10], r4: [8, 14, 34, 34], r5: [38, 2, 66, 18], r6: [2, 28, 13, 36], r7: [1, 20, 8, 28]};
const H2C = [[15, 62, 19, 74], [18, 34, 22, 46], [2, 50, 6, 54], [2, 36, 6, 50], [34, 52, 46, 56], [57, 24, 61, 42], [44, 20, 61, 24], [61, 20, 80, 24], [76, 10, 80, 20], [34, 12, 38, 16]];
const H2 = {w: H2W * H2T, h: H2H * H2T, grid: new Uint8Array(H2W * H2H), bg: null, mush: [], drips: [], cp: [136, 640], fight: null, rings: [], said: {}, bellT: 0, dripT: 0, deep: 0, nudge: null};
// gates (each is a short span of tiles that stays solid until it opens)
const H2G = {roots: [34, 52, 35, 56], door: [18, 45, 22, 46], crack: [7, 22, 8, 26], sealA: [[34, 52, 35, 56], [57, 41, 61, 42]], sealB: [[18, 33, 22, 34], [33, 12, 34, 16], [7, 22, 8, 26]]};
const H2P = {stair: [136, 672], exit: [520, 26], drip: [33 * 8, 54 * 8], bell: [79 * 8, 4 * 8 + 10], key: [79 * 8, 7 * 8 + 6], pool: [52 * 8, 9 * 8 + 4], whistle: [4 * 8, 23 * 8 + 4], chest: [66 * 8, 46 * 8]};
(function carve() {
  const G = H2.grid, set = ([x0, y0, x1, y1]) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) G[y * H2W + x] = 1; };
  for (const k in H2R) set(H2R[k]); H2C.forEach(set);
  for (let y = 4; y < 15; y++) for (let x = 42; x < 63; x++) if (((x + .5 - 52) / 9.5) ** 2 + ((y + .5 - 9) / 4.6) ** 2 < 1) G[y * H2W + x] = 2;   // the still pool
})();
const h2Tile = (tx, ty) => tx < 0 || ty < 0 || tx >= H2W || ty >= H2H ? 0 : H2.grid[ty * H2W + tx];
const inRect = (x, y, [x0, y0, x1, y1]) => x >= x0 * H2T && x < x1 * H2T && y >= y0 * H2T && y < y1 * H2T;
function h2Shut(x, y) {
  const S = story;
  if (!S.h2roots && inRect(x, y, H2G.roots)) return true;
  if (!S.h2door && inRect(x, y, H2G.door)) return true;
  if (!S.h2secret && inRect(x, y, H2G.crack)) return true;
  if (H2.fight === 'a' && H2G.sealA.some(r => inRect(x, y, r))) return true;
  if (H2.fight === 'b' && H2G.sealB.some(r => inRect(x, y, r))) return true;
  return false;
}
function h2Walk(x, y) { return h2Tile(Math.floor(x / H2T), Math.floor(y / H2T)) === 1 && !h2Shut(x, y) && !h2Pillar(x, y) && h2Tile(Math.floor(x / H2T), Math.floor((y - 3) / H2T)) === 1; }
function h2Clear(x, y) { const F = H2.fight && H2F[H2.fight]; if (!F) return h2Walk(x, y); return ((x - F.c[0]) / F.r[0]) ** 2 + ((y - F.c[1]) / F.r[1]) ** 2 < 1 && h2Walk(x, y); }
function h2Respawn() { return H2.cp.slice(); }
A.hear2 = {w: H2.w, h: H2.h, block: [], occl: []};
LOOK_NAMES.hear2 = 'The humming mound, deeper';
SCENES.hear2 = {w: H2.w, h: H2.h, dodge: true, fight: true, zone: true, doors: [
  edge(H2P.stair[0] - 14, H2P.stair[0] + 14, H2P.stair[1] - 4, H2P.stair[1] + 8, 'hear', [232, 62], 0, 's'),
  {x0: H2P.exit[0] - 12, x1: H2P.exit[0] + 12, y0: H2P.exit[1] - 8, y1: H2P.exit[1] + 6, to: 'wild', at: [4300, 1030], dir: 0, kind: 'press', badge: [H2P.exit[0], H2P.exit[1] - 26], label: 'to climb out',
    gate: () => story.h2done ? null : 'The stair climbs toward daylight. Not yet: the sound is still down here.'}]};
// the first room's back door: up into the dark doorway in its north wall
SCENES.hear.doors.push(edge(214, 254, 44, 56, 'hear2', [H2P.stair[0], H2P.stair[1] - 14], 1, 'n', () => story.d2room1 ? null : 'Something in this room is still listening. Not yet.'));
// the fights: who, where (centre and half-size of the clearing)
const H2F = {a: {c: [59 * 8, 53 * 8], r: [96, 80], homes: [['hush', 52 * 8, 49 * 8], ['echo', 66 * 8, 50 * 8], ['pip', 60 * 8, 59 * 8]], flag: 'h2a'},
  b: {c: [21 * 8, 24 * 8], r: [100, 76], homes: [['elder', 14 * 8, 20 * 8], ['echo', 28 * 8, 19 * 8], ['hush', 27 * 8, 29 * 8], ['moss', 14 * 8, 29 * 8]], flag: 'h2b'}};
let h2Spirits = null;
function h2FightStart(k) {
  const F = H2F[k]; H2.fight = k; H2.cp = [F.c[0], F.c[1] + F.r[1] - 20];
  h2Spirits = F.homes.map(([kind, x, y], i) => { const s = ambSpirit(kind, x, y, i); s.state = 'idle'; s.t = 1 + i * .3; s.seen = 0; return s; });
  spirits = h2Spirits; FIRE_ = F.c.slice(); orbs.length = 0; shots.length = 0; arrows.length = 0; atkTok = null; tokCd = 0;
  say(k === 'a' ? 'Roots creak shut across the way you came. Something here is listening.' : 'Roots grind across the doorways behind you. Four of them, this time.', 3.2);
  setTimeout(() => rangerFlinch(true), 700);
}
function h2FightEnd() {
  const k = H2.fight, F = H2F[k]; story[F.flag] = true; H2.fight = null; spirits = []; beat(F.flag);
  if (k === 'a') setTimeout(() => say2([['boy', 'Quiet. Then, far off to the north: a bell. Once. And again.'], ['ranger', '...You hear that?'], ['boy', 'Yeah. This way.']]), 900);
  else setTimeout(() => say2([['boy', 'The roots let go of the doorways. Off to the east: a low sound, like someone humming under water.']]), 900);
}
// ---- interactables down here -------------------------------------------------------------------------------------------------
INTERACT.hear2 = [];
INTERACT.hear2.push({x: H2P.drip[0] - 10, y: H2P.drip[1] + 4, r: 26, label: 'to listen', badge: [H2P.drip[0] - 10, H2P.drip[1] - 22], when: () => !story.h2roots,
  act() { say2([['boy', 'The dripping is loudest right here, behind a curtain of hanging moss.'], ['boy', 'You push your arm through. Cold air on the other side. A way through.']], () => { story.h2roots = true; for (let i = 0; i < 20; i++) puff(H2P.drip[0] + 4, H2P.drip[1] - 6 + Math.random() * 20, (Math.random() - .5) * 40, Math.random() * 20, 'rgba(90,140,80,A)', 0, 0, .7, 1); saveGame('h2roots'); }); }});
INTERACT.hear2.push({x: 20 * 8, y: 46 * 8 + 6, r: 22, label: () => items.has('h2key') ? 'to unlock' : 'to look', badge: [20 * 8, 46 * 8 - 26], when: () => !story.h2door,
  act() { if (!items.has('h2key')) say2([['boy', 'An iron door, rusted shut. A keyhole the size of your thumb.'], ['boy', 'Water drips somewhere off to the east. The other way, west, just your own footsteps coming back.']]);
    else say2([['boy', 'The little key turns, grudging. The door swings in on the dark.']], () => { story.h2door = true; items.delete('h2key'); saveGame('h2door'); }); }});
INTERACT.hear2.push({x: H2P.key[0], y: H2P.key[1] + 8, r: 22, label: 'to take the key', badge: [H2P.key[0], H2P.key[1] - 30], when: () => !!story.h2a && !story.h2door && !items.has('h2key'),
  act() { items.add('h2key'); H2.bellT = 99; say2([['boy', 'An old bell on a beam, still swaying. Tied to its rope: a little iron key.'], ['boy', 'The iron door\'s, surely. Back past the drip hall.']], () => saveGame('h2key')); }});
INTERACT.hear2.push({x: 7 * 8, y: 32 * 8, r: 24, label: 'to read', badge: [7 * 8, 30 * 8 - 12],
  act: lineTo('note', 'Scratched in the wall, low down, in a child\'s hand: a spiral, and under it a little arrow pointing back the way you came.')});
INTERACT.hear2.push({x: H2P.chest[0], y: H2P.chest[1] + 6, r: 18, label: 'to open', badge: [H2P.chest[0], H2P.chest[1] - 20], when: () => !!story.h2a && !story.h2chest,
  act() { story.h2chest = true; invAdd('coin', 6); invAdd('feather'); say2([['boy', 'A box gone soft with damp. Six coins and a grey owl feather.']], () => saveGame('h2chest')); }});
ITEMS.h2key = {name: 'Little iron key', key: true, d: 'Off a bell rope, deep in the ruin. Rusty, but it turns.'};
ITEMS.whistle = {name: 'Carved whistle', key: true, d: 'Wood, worn smooth. A dog on one side, very small. It makes no sound you can hear.'};
FULL_CIRCLE_SEEDS.push('whistle');
INTERACT.hear2.push({x: H2P.whistle[0], y: H2P.whistle[1] + 6, r: 18, label: 'to pick up', badge: [H2P.whistle[0], H2P.whistle[1] - 22], when: () => !!story.h2secret && !story.whistle,
  act() { story.whistle = true; items.add('whistle'); say2([['boy', 'On a little shelf of stone: a carved wooden whistle. A dog on one side, very small.'], ['boy', 'You blow it. Nothing you can hear. You keep it anyway.']], () => saveGame('whistle')); }});
// ---- the step: rooms start fights, the drip and the bell sound, the dream crack, the pool --------------------------------------
function h2Room(x, y) { for (const k in H2R) if (inRect(x, y, H2R[k])) return k; return ''; }
function h2Enter(from) { H2.fight = null; spirits = []; FIRE_ = [20 * 8, 54 * 8]; hearts = HMAX; orbs.length = 0; shots.length = 0; arrows.length = 0; H2.deep = 0; H2.said.deep = 0;
  if (from === 'hear') { H2.cp = [H2P.stair[0], H2P.stair[1] - 14]; if (!story.hear2in) { story.hear2in = true; setTimeout(() => say('Down here the dark is thicker. Somewhere, water drips.', 3.4), 600); } } }
function h2Step(dt) {
  const S = story, room = h2Room(hero.x, hero.y);
  if (room === 'r1' && !H2.fight) H2.cp = [20 * 8, 58 * 8];
  if (!H2.fight && room === 'r2' && !S.h2a && hero.x > 48 * 8) h2FightStart('a');
  if (!H2.fight && room === 'r4' && !S.h2b && hero.y < 32 * 8) h2FightStart('b');
  if (H2.fight && spirits.length && spirits.every(s => s.state === 'calm')) h2FightEnd();
  for (const s of spirits) { const d = Math.hypot(s.x - hero.x, s.y - hero.y), vis = d < 34 || s.state === 'windup' || s.state === 'attack' || s.state === 'dazed' || s.flash > 0 || s.soft > 0 || slip.k > .3 || s.state === 'calm' ? 1 : 0;
    s.seen = (s.seen || 0) + (vis - (s.seen || 0)) * Math.min(1, dt * (vis ? 8 : 2.5));
    s.ft = (s.ft || 0) - dt; if (s.state !== 'calm' && s.ft <= 0 && Math.hypot(s.vx, s.vy) > 4) { s.ft = .32; steps.push({x: s.x + (Math.random() < .5 ? -2 : 2), y: s.y + 1, t: 0, max: 1.4, c: s.K.glow}); } }
  for (let i = steps.length - 1; i >= 0; i--) { steps[i].t += dt; if (steps[i].t > steps[i].max) steps.splice(i, 1); }
  // the drip (until the roots are found) and the bell (after the first fight, until the key is taken): sounds you can follow
  H2.dripT -= dt; if (!S.h2roots && H2.dripT <= 0) { H2.dripT = 1.1; h2Sound(H2P.drip, 'drip'); }
  H2.bellT -= dt; if (S.h2a && !items.has('h2key') && !S.h2door && H2.bellT <= 0) { H2.bellT = 3.2; h2Sound(H2P.bell, 'bell'); if (Math.hypot(hero.x - H2P.bell[0], hero.y - H2P.bell[1]) < 260) rangerFlinch(); }
  for (let i = H2.rings.length - 1; i >= 0; i--) { H2.rings[i].t += dt; if (H2.rings[i].t > H2.rings[i].max) H2.rings.splice(i, 1); }
  for (const d of H2.drips) { d.y += 90 * dt; if (d.y > d.y1) { d.y = d.y0; H2.rings.push({x: d.x, y: d.y1, t: 0, max: .8, r: 6, c: '150,200,255'}); } }
  // the dream crack in the second fight room's west wall: only there while he slips; a punch opens it
  if (!S.h2secret && S.h2b && slip.k > .4 && hero.punch && !hero.hitDone) { const P = punchPose(); if (P.live && Math.abs(P.fx - 8 * 8) < 16 && P.fy > 20 * 8 && P.fy < 28 * 8) {
    hero.hitDone = true; S.h2secret = true; shakeT = .3; flashT = .15; for (let i = 0; i < 24; i++) puff(8 * 8, 24 * 8, (Math.random() - .5) * 80, (Math.random() - .5) * 50, 'rgba(214,196,255,A)', 0, 0, .8, 1);
    say('The crack you could only see half-asleep gives like paper. A little room behind it.', 3.4); saveGame('h2secret'); } }
  if (!S.h2secret && S.h2b && room === 'r4' && hero.x < 13 * 8 && !H2.said.crack) { H2.said.crack = 1; say('This wall hums when you\'re not looking straight at it.', 3); }
  // the still pool: the sound everyone stops at. Walk toward it.
  if (room === 'r5' && !S.h2done) {
    H2.deep += dt; if (H2.deep > .2 && !H2.said.deep) { H2.said.deep = 1; const p = party.find(q => q.id === 'ranger'); if (p) p.flinch = 5;
      say2([['boy', 'A low note comes up out of the water. You feel it in your teeth.'], ['ranger', '...'], ['boy', 'He\'s stopped dead in the doorway, white-knuckled on his bow.']]); }
    if (H2.deep > 1 && Math.random() < dt * 1.2) h2Sound(H2P.pool, 'deep');
    { const p = party.find(q => q.id === 'ranger'); if (p && H2.said.deep) p.flinch = Math.max(p.flinch || 0, .4); }                // he stays stopped until the boy walks to it
    if (Math.hypot(hero.x - H2P.pool[0], (hero.y - H2P.pool[1] - 44) * 1.4) < 50 && !convo) { beat('h2done'); const p = party.find(q => q.id === 'ranger'); if (p) p.flinch = 0;
      say2([['boy', 'The closer you get, the quieter it is. At the edge, nothing at all. Just water, very still.'], ['ranger', '...Huh.'], ['ranger', 'Thought it\'d be worse up close.'], ['boy', 'Me too.'],
        ['boy', 'Far down in the pool, something like a door. Not yet.'], ['ranger', 'There\'s a stair out, top corner. Daylight. Come on.']], () => saveGame('h2done')); } }
}
// a sound at a spot: rings there, and a tiny panned tone (quieter with distance)
function h2Sound(at, kind) {
  const [x, y] = at, d = Math.hypot(x - hero.x, y - hero.y);
  H2.rings.push({x, y, t: 0, max: kind === 'bell' ? 1.6 : kind === 'deep' ? 2.2 : .9, r: kind === 'bell' ? 26 : kind === 'deep' ? 40 : 10, c: kind === 'bell' ? '255,230,160' : kind === 'deep' ? '190,150,255' : '150,210,255'});
  // v0.14: no sound effects: the ring is the sound
}
// ---- painting the ruin once ------------------------------------------------------------------------------------------------------
function h2Paint() {
  const c = document.createElement('canvas'); c.width = H2.w; c.height = H2.h; const x = c.getContext('2d'), G = H2.grid, T = H2T;
  const R = (a, b, s) => wlH(a, b, s), id = x.createImageData(H2.w, H2.h), D_ = id.data;
  // floor: violet flagstones (a jittered cell pattern, mortar where two cells meet), wall tops near-black, water
  const CS = 15, seeds = (i, j) => [i * CS + R(i, j, 3) * CS, j * CS + R(i, j, 4) * CS];
  for (let py = 0; py < H2.h; py++) for (let px = 0; px < H2.w; px++) {
    const t = G[(py >> 3) * H2W + (px >> 3)], o = (py * H2.w + px) * 4; let r, g_, b;
    if (t === 1 || t === 2) {
      const i0 = Math.floor(px / CS), j0 = Math.floor(py / CS); let d1 = 1e9, d2 = 1e9, ci = 0;
      for (let j = j0 - 1; j <= j0 + 1; j++) for (let i = i0 - 1; i <= i0 + 1; i++) { const [sx, sy] = seeds(i, j), d = (sx - px) ** 2 + (sy - py) ** 2; if (d < d1) { d2 = d1; d1 = d; ci = i * 31 + j; } else if (d < d2) d2 = d; }
      const edge = Math.sqrt(d2) - Math.sqrt(d1) < 1.3, v = R(ci, 7, 9) * .12 + wlN(px, py, 40, 11) * .1;
      r = 44 + v * 60; g_ = 33 + v * 40; b = 66 + v * 70; if (edge) { r = 28; g_ = 20; b = 44; }
      const dk = ((px / 8 - 52) / 9.5) ** 2 + ((py / 8 - 9) / 4.6) ** 2;
      if (dk < 1) { const w = Math.sin(px * .35 + py * .9) > .93 ? 1 : 0; r = 58 + w * 40; g_ = 34 + w * 30; b = 150 + w * 50; if (dk < .45) { r -= 14; g_ -= 8; b -= 26; } if (dk > .9) { r = 40; g_ = 28; b = 96; } }
      else if (dk < 1.13) { r = 72 + v * 40; g_ = 60 + v * 30; b = 104 + v * 40; if (dk < 1.04) { r = 24; g_ = 16; b = 40; } }
    } else { r = 15; g_ = 11; b = 26; if (R(px >> 2, py >> 2, 5) < .05) { r = 24; g_ = 18; b = 38; } }
    D_[o] = r; D_[o + 1] = g_; D_[o + 2] = b; D_[o + 3] = 255; }
  x.putImageData(id, 0, 0);
  // wall faces: violet brick on every wall tile that has floor below it; a lit top edge round every wall
  for (let ty = 0; ty < H2H; ty++) for (let tx = 0; tx < H2W; tx++) {
    if (G[ty * H2W + tx]) continue; const below = h2Tile(tx, ty + 1) >= 1;
    if (below) { const X = tx * T, Y = ty * T;
      x.fillStyle = '#4a3a74'; x.fillRect(X, Y, T, T);
      x.fillStyle = '#2a1f44'; x.fillRect(X, Y + 3, T, 1); x.fillRect(X, Y + 7, T, 1); x.fillRect(X + ((tx + ty) % 2 ? 1 : 5), Y, 1, 3); x.fillRect(X + ((tx + ty) % 2 ? 5 : 1), Y + 4, 1, 3);
      x.fillStyle = '#5a4a88'; x.fillRect(X, Y, T, 1);
      if (R(tx, ty, 21) < .1) { x.fillStyle = '#7a68b0'; x.fillRect(X + 2, Y + 1, 4, 1); x.fillRect(X + 5, Y + 1, 1, 3); x.fillRect(X + 3, Y + 3, 3, 1); x.fillRect(X + 3, Y + 2, 1, 1); }   // a little spiral glyph
      if (R(tx, ty, 22) < .35) { x.fillStyle = R(tx, ty, 23) < .5 ? '#2e6a4a' : '#3f8a5a'; const n = 2 + Math.floor(R(tx, ty, 24) * 4); for (let k = 0; k < n; k++) x.fillRect(X + Math.floor(R(tx, k, 25) * 8), Y + Math.floor(R(k, ty, 26) * 6), 1, 1 + Math.floor(R(tx + k, ty, 27) * 4)); }   // roots and moss down the face
      x.fillStyle = 'rgba(10,6,20,.4)'; x.fillRect(X, Y + T, T, 2); }
    x.fillStyle = '#3b2d5a';
    if (!below && h2Tile(tx, ty + 2) >= 1 && h2Tile(tx, ty + 1) === 0) x.fillRect(tx * T, ty * T + T - 1, T, 1);
    if (h2Tile(tx + 1, ty) >= 1) x.fillRect(tx * T + T - 1, ty * T, 1, T);
    if (h2Tile(tx - 1, ty) >= 1) x.fillRect(tx * T, ty * T, 1, T);
    if (h2Tile(tx, ty - 1) >= 1) x.fillRect(tx * T, ty * T, T, 1);
  }
  // floor clutter: moss tufts, pebbles, rubble along the walls (the rich edge), puddles; mushrooms by the walls
  for (let ty = 0; ty < H2H; ty++) for (let tx = 0; tx < H2W; tx++) { if (G[ty * H2W + tx] !== 1) continue; const X = tx * T, Y = ty * T, edgeT = !h2Tile(tx - 1, ty) || !h2Tile(tx + 1, ty) || !h2Tile(tx, ty - 1) || !h2Tile(tx, ty + 1);
    const r1 = R(tx, ty, 31);
    if (edgeT && r1 < .55) { x.fillStyle = r1 < .2 ? '#2e6a4a' : r1 < .35 ? '#3f8a5a' : '#5a4a7a'; for (let k = 0; k < 5; k++) x.fillRect(X + Math.floor(R(tx, k, 32) * 7), Y + Math.floor(R(k, ty, 33) * 7), 1 + (k % 2), 1); }
    else if (r1 < .07) { x.fillStyle = '#5a4a7a'; x.fillRect(X + 2, Y + 4, 3, 2); x.fillStyle = '#7a6a9a'; x.fillRect(X + 2, Y + 4, 2, 1); }
    else if (r1 > .985) { x.fillStyle = 'rgba(60,90,160,.5)'; x.beginPath(); x.ellipse(X + 4, Y + 4, 5, 2, 0, 0, 7); x.fill(); }
    if (edgeT && R(tx, ty, 34) < .08) H2.mush.push([X + 4, Y + 6, R(tx, ty, 35) < .4 ? 1 : 0]); }
  // set pieces: broken pillars, the pool's lip, the stairs
  const pillar = (px, py) => { x.fillStyle = '#140f22'; x.fillRect(px - 5, py - 2, 11, 3); x.fillStyle = '#3a2c5c'; x.fillRect(px - 4, py - 22, 9, 21); x.fillStyle = '#4a3a74'; x.fillRect(px - 4, py - 22, 9, 2); x.fillRect(px - 4, py - 14, 9, 1);
    x.fillStyle = '#6a58a0'; x.fillRect(px - 1, py - 18, 3, 1); x.fillRect(px + 1, py - 18, 1, 3); x.fillStyle = '#2e6a4a'; x.fillRect(px - 4, py - 23, 3, 1); x.fillRect(px + 2, py - 23, 2, 1); };
  H2.pillars = [[9 * 8, 50 * 8], [31 * 8, 50 * 8], [49 * 8, 45 * 8], [69 * 8, 45 * 8], [11 * 8, 17 * 8], [31 * 8, 17 * 8], [41 * 8, 5 * 8], [64 * 8, 5 * 8], [73 * 8, 5 * 8], [86 * 8, 5 * 8]];
  for (const [px, py] of H2.pillars) pillar(px, py);
  
  for (const [sx, sy, up] of [[H2P.stair[0], H2P.stair[1], 0], [H2P.exit[0], H2P.exit[1], 1]]) for (let k = 0; k < 4; k++) { x.fillStyle = k % 2 ? '#2a1f44' : '#5a4a88'; x.fillRect(sx - 12, sy + (up ? -10 + k * 3 : k * 3 - 2), 24, 2); }
  H2.drips = [0, 1, 2].map(i => ({x: H2P.drip[0] - 2 + i * 3, y0: H2P.drip[1] - 18 - i * 7, y1: H2P.drip[1] + 10, y: H2P.drip[1] - 18 - i * 11}));
  H2.bg = c; return c;
}
// pillars stand in the way (feet only)
function h2Pillar(x, y) { return (H2.pillars || []).some(([px, py]) => Math.abs(x - px) < 6 && y > py - 4 && y < py + 2); }
const H2DARK = document.createElement('canvas'), h2d = H2DARK.getContext('2d');
function drawHear2(cx, cy) {
  if (!H2.bg) h2Paint();
  const S = story;
  g.fillStyle = '#07060c'; g.fillRect(0, 0, W, H); g.setTransform(1, 0, 0, 1, -cx, -cy);
  g.drawImage(H2.bg, 0, 0);
  for (let k = 0; k < 4; k++) { g.fillStyle = 'rgba(190,160,255,.1)'; g.fillRect(Math.round(52 * 8 - 40 + Math.sin(anim * .4 + k * 2) * 14), Math.round(9 * 8 - 14 + k * 9 + Math.sin(anim * .7 + k) * 2), 34, 1); }
  // gates: the root curtain, the iron door, the dream crack (seen only in the slip), the fights' root seals
  const roots = (x0, y0, w, h, k = 1) => { for (let i = 0; i < w; i += 2) { const len = h * (.6 + .4 * Math.sin(i * 1.7 + 1)) * k; g.fillStyle = i % 4 ? '#2e5a3a' : '#3f7a4a'; g.fillRect(x0 + i, y0, 1, Math.round(len)); if (i % 6 === 0) { g.fillStyle = '#5aa86a'; g.fillRect(x0 + i, y0 + Math.round(len) - 1, 1, 1); } } };
  if (!S.h2roots) roots(34 * 8 - 2, 51 * 8, 10, 40);
  if (!S.h2door) { const X = 18 * 8, Y = 44 * 8; g.fillStyle = '#1a1424'; g.fillRect(X, Y, 32, 14); g.fillStyle = '#5a5068'; g.fillRect(X + 1, Y + 1, 30, 12); g.fillStyle = '#3a3448'; for (let i = 0; i < 4; i++) g.fillRect(X + 3 + i * 7, Y + 1, 1, 12); g.fillStyle = '#7a6a50'; g.fillRect(X + 15, Y + 6, 2, 3); g.fillStyle = '#8a4a2a'; g.fillRect(X + 4, Y + 10, 3, 1); g.fillRect(X + 22, Y + 3, 2, 1); }
  if (H2.fight) for (const [x0, y0, x1, y1] of H2G['seal' + H2.fight.toUpperCase()]) roots(x0 * 8, y0 * 8 - 10, (x1 - x0) * 8, (y1 - y0) * 8 + 16);
  if (!S.h2secret) { const k = slip.k; if (k > .05) { g.globalAlpha = Math.min(1, k * 1.3); g.fillStyle = '#e8d8ff'; for (let j = 0; j < 30; j++) g.fillRect(8 * 8 - 1 + Math.round(Math.sin(j * 1.3) * 2), 21 * 8 + j, 2, 1); glow(8 * 8, 24 * 8, 22, 'rgba(214,196,255,A)', .4 * k); g.globalAlpha = 1; } }
  // the bell (sways after the first fight), the key on its rope, the chest, the whistle on its shelf
  { const [bx, by] = H2P.bell, ring = S.h2a && !items.has('h2key') && !S.h2door, sw = ring ? Math.sin(anim * 3) * 3 : 0; g.fillStyle = '#3a2a1a'; g.fillRect(bx - 10, by - 18, 20, 2);
    g.fillStyle = '#c8a050'; g.fillRect(Math.round(bx - 4 + sw), by - 16, 9, 7); g.fillStyle = '#e8c870'; g.fillRect(Math.round(bx - 3 + sw), by - 15, 3, 4); g.fillStyle = '#8a6a30'; g.fillRect(Math.round(bx - 5 + sw), by - 9, 11, 1);
    g.fillStyle = '#9a8a70'; g.fillRect(Math.round(bx + sw * .5), by - 8, 1, 12);
    if (!items.has('h2key') && !S.h2door) { g.fillStyle = '#b0a8b8'; g.fillRect(Math.round(bx - 1 + sw * .3), by + 3, 3, 2); g.fillRect(Math.round(bx + sw * .3), by + 5, 1, 3); if (Math.floor(anim * 2) % 3 === 0) { g.fillStyle = '#fff'; g.fillRect(Math.round(bx + 2 + sw * .3), by + 2, 1, 1); } } }
  if (!S.h2chest) { const [x, y] = H2P.chest; g.fillStyle = '#1a1018'; g.fillRect(x - 7, y - 8, 14, 9); g.fillStyle = S.h2a ? '#6a4a30' : '#4a3424'; g.fillRect(x - 6, y - 7, 12, 7); g.fillStyle = '#8a6a40'; g.fillRect(x - 6, y - 7, 12, 1); g.fillStyle = '#c8a050'; g.fillRect(x - 1, y - 5, 2, 2); }
  if (S.h2secret && !S.whistle) { const [x, y] = H2P.whistle; g.fillStyle = '#4a3a74'; g.fillRect(x - 6, y - 4, 12, 3); g.fillStyle = '#c8a070'; g.fillRect(x - 3, y - 6, 6, 2); g.fillStyle = '#8a6040'; g.fillRect(x + 2, y - 6, 1, 2); glow(x, y - 5, 10, 'rgba(255,230,180,A)', .25); }
  // sound rings: where a sound comes from, so you can follow it with your eyes as well
  for (const r of H2.rings) { const k = r.t / r.max; g.strokeStyle = `rgba(${r.c},${(.6 * (1 - k)).toFixed(2)})`; g.lineWidth = 1; for (const m of [1, .55]) { g.beginPath(); g.ellipse(Math.round(r.x) + .5, Math.round(r.y) + .5, 2 + k * r.r * m, 1 + k * r.r * .45 * m, 0, 0, 7); g.stroke(); } }
  if (!S.h2roots) for (const d of H2.drips) { g.fillStyle = 'rgba(170,210,255,.8)'; g.fillRect(Math.round(d.x), Math.round(d.y), 1, 2); }
  for (const s of steps) { const k = 1 - s.t / s.max; g.fillStyle = `rgba(${s.c.join(',')},${(.6 * k).toFixed(2)})`; g.fillRect(Math.round(s.x), Math.round(s.y), 2, 1); }
  // everything that stands
  const items_ = [heroItem({night: sheet.night}, 'night', 'night', 0, [])];
  for (const s of spirits) items_.push({x: s.x, y: s.y, hw: 11, hh: 24 + s.z, d: () => { const a0 = g.globalAlpha, q0 = pipQ.length; g.globalAlpha = Math.max(0, Math.min(1, s.seen || 0)); if ((s.seen || 0) > .02) drawSpirit(s); g.globalAlpha = a0; if ((s.seen || 0) < .7) pipQ.length = q0; }});
  for (const o of orbs) if (!o.taken) items_.push({x: o.x, y: o.y, hw: 4, hh: 10, d: () => drawOrb(o)});
  for (const o of shots) items_.push({x: o.x, y: o.y, hw: 4, hh: 14, d: () => drawShot(o)});
  drawSorted(items_, [], {}, 'night', 'night', 0);
  drawParts(); drawFx();
  // the dark: a pool of light round the boy, round each glowing mushroom, the pool, the bell
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (H2DARK.width !== W || H2DARK.height !== H) { H2DARK.width = W; H2DARK.height = H; }
  h2d.globalCompositeOperation = 'source-over'; h2d.clearRect(0, 0, W, H); h2d.fillStyle = 'rgba(4,3,12,.74)'; h2d.fillRect(0, 0, W, H); h2d.globalCompositeOperation = 'destination-out';
  const hole = (x, y, r, k) => { const gr = h2d.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(0,0,0,${k})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); h2d.fillStyle = gr; h2d.fillRect(x - r, y - r, r * 2, r * 2); };
  hole(hero.x - cx, hero.y - 14 - cy, 100, 1);
  for (const [mx, my] of H2.mush) if (Math.abs(mx - cx - W / 2) < W && Math.abs(my - cy - H / 2) < H) hole(mx - cx, my - cy, 34, .8);
  for (const s of spirits) if (s.state !== 'calm' && (s.seen || 0) > .3) hole(s.x - cx, s.y - 14 - cy, 30, .5);
  hole(H2P.pool[0] - cx, H2P.pool[1] - cy, 110, .7); if (S.h2a) hole(H2P.bell[0] - cx, H2P.bell[1] - cy, 40, .6);
  g.drawImage(H2DARK, 0, 0);
  g.setTransform(1, 0, 0, 1, -cx, -cy);
  H2.mush.forEach(([mx, my, c], i) => { if (Math.abs(mx - cx - W / 2) > W || Math.abs(my - cy - H / 2) > H) return; const p = Math.sin(anim * 1.6 + i * 1.3) > .4 ? 1 : 0;
    g.fillStyle = c ? '#ff7ac8' : '#5ef0d8'; g.fillRect(mx - 1, my - 3, 3, 1); g.fillRect(mx - 2, my - 2, 5, 1); g.fillStyle = '#d8d0e8'; g.fillRect(mx, my - 1, 1, 2); glow(mx, my - 2, 9, c ? 'rgba(255,120,200,A)' : 'rgba(90,255,220,A)', .22 + .1 * p); });
  // an edge-of-screen nudge toward a sound you can't see yet
  for (const r of H2.rings) { if (r.t > .05 || (Math.abs(r.x - cx - W / 2) < W / 2 - 10 && Math.abs(r.y - cy - H / 2) < H / 2 - 10)) continue; const dx = r.x - hero.x, dy = r.y - hero.y, d = Math.hypot(dx, dy); if (d > 520) continue;
    H2.nudge = {x: dx / d, y: dy / d, t: .9, c: r.c}; }
  if (H2.nudge && H2.nudge.t > 0) { H2.nudge.t -= 1 / 60; const n = H2.nudge, ex = cx + W / 2 + n.x * (W / 2 - 14), ey = cy + H / 2 + n.y * (H / 2 - 14); g.strokeStyle = `rgba(${n.c},${(n.t * .7).toFixed(2)})`; g.lineWidth = 1;
    for (const m of [6, 10]) { g.beginPath(); g.arc(ex, ey, m * (1.4 - n.t * .4), Math.atan2(n.y, n.x) - .7, Math.atan2(n.y, n.x) + .7); g.stroke(); } }
  placeTalk(cx, cy);
  g.setTransform(1, 0, 0, 1, 0, 0);
}
function h2Hooks() { return {H2, H2R, H2P, H2F, h2Walk, h2Room, h2FightStart, h2Paint, get h2Spirits() { return h2Spirits; }}; }
