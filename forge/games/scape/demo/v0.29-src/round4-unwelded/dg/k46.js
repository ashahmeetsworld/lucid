// =====================================================================================================================
// v0.29 · EP 19 "DAYLIGHT" (k46.js). M7-8, the tunnels. Funny, with a quiet loveliness underneath. The breath before the end.
//   Out of Kindlewick the only way is down. Under the square the old smugglers' tunnels run towards the coast, and a family of
//   tiny smugglers has run them for five generations without once going up for a look at the sky. They'll take the party
//   through, a bit of tunnel for a bit of sky, and they argue about every answer. The witch and the Ranger argue about clouds.
//   Three places, laid out by how a smugglers' run works: the toll arch (a counterweighted slab only they can lift), their
//   parlour in a hollow of the wall (the sky painted on the back of it by someone who was only ever told about it), and the
//   sea end: a false barrel in a port cellar, daylight under the door at the top of the steps.
// Hand-off in: S17().e45.done (ep 18). Way in: the Undercroft fork's left arch (under1, 92,74) leads into the tunnels while on46.
// Hand-off out: S17().e46 = {done: 1, ...}; the party stands in cel46 (port cellar). CEL46.up() is the stair's act: with k47 loaded it
//   sits the day out (hour 19.2), sets e47.cel and goes up through SCENES.cellar47's own door (wild, the goods shed door).
// =====================================================================================================================
const E46 = () => { const s = S17(); if (!s.e46 || typeof s.e46 !== 'object') s.e46 = {}; return s.e46; };
const on46 = () => !!story.s17 && !!(S17().e45 && S17().e45.done) && !E46().done;
const done46 = () => !!(story.s17 && S17().e46 && S17().e46.done);
Object.assign(ROLES, {nan46: 'Smuggler nan', dad46: 'Smuggler dad', aunt46: 'Smuggler aunt', kid46: 'Littlest smuggler'});
// ---- the rooms -----------------------------------------------------------------------------------------------------------------------
// tun46a · the toll arch. You come in from the Undercroft at the bottom. Barrow rails run up the floor to an arch in the back wall
//   (right), shut by a stone slab on a rope and pulley: the smugglers' gate, which only works from their side of the rope.
//   Little doors in the skirting are theirs (the run has a tunnel inside the tunnel, their size).
const TA46 = {slab: [252, 64], pull: [252, 78], meet: [[236, 118], [254, 112], [220, 114], [246, 130]], gate: [[238, 76], [264, 74], [228, 80], [252, 82]], doors: [[40, 64], [118, 64], [292, 64]], drip: [72, 92]};
// v0.33 (dungeons-v1): the run's stone goes to his dungeon pins (p48's blue-teal blocks and orange torches, n87's wet wall):
// the same rooms, darker stone, moss in the joints, a torch in an iron cage at each end of the back wall, damp lines and a thread of water.
const ST46 = ['#12171e', '#1e2a34', '#2c3e4a', '#40586a', '#5c7888'];
function dress46(R) { const {P} = R;
  for (let i = 0; i < 34; i++) { const mx = 20 + ((i * 47) % 280), my = 8 + ((i * 31) % 54); P(mx, my, 2 + (i % 3), 1, i % 2 ? '#2e5a46' : '#244a3c'); if (i % 4 === 0) P(mx, my + 1, 1, 2, '#244a3c'); }
  for (let i = 0; i < 46; i++) { const fx = 20 + ((i * 61) % 280), fy = 70 + ((i * 37) % 96); P(fx, fy, 3, 1, i % 3 ? '#1a2c2c' : '#2a4a3e'); }
  // v0.36: the end-wall torches moved onto the pillars (deep36), so no glow lands outside the room
  for (const dx of [70, 250]) { P(dx, 40, 1, 24, '#3a6a80'); P(dx, 40, 1, 2, '#a8e0f0'); P(dx - 2, 63, 5, 1, '#3a6a80'); }
  // v0.35 (dungeons-v2, p48 / n87): broken flags, grime, rubble at the wall feet, the torches' orange pools tinting the teal stone, violet in the far corners
  if (typeof floorBreak35 === 'function') { floorBreak35(R, 16, 304, 65, 170, ST46, 46); streaks35(R, 18, 302, 2, 60, 9); rubble35(R, 48, 74, 4, ST46, 3); rubble35(R, 270, 160, 5, ST46, 4);
    tint35(R, 160, 120, 70, '110,60,170', .1); } }
r17Make('tun46a', R => { const {P, q} = R; r17Walls(R, 16, 304, 64, ST46, 'stone');
  // brick ribs of the vault, every bay
  P(136, 0, 8, 64, ST46[1]); P(136, 0, 1, 64, ST46[3]); P(143, 0, 1, 64, ST46[0]); for (let y = 4; y < 60; y += 6) P(137, y, 6, 1, ST46[0]);   // v0.36: the middle rib stays flat; the bays either side get forward pillars
  // the arch round the toll slab: a dark way through, rope and pulley in the roof
  P(232, 6, 40, 58, '#060509'); P(230, 4, 44, 3, ST46[4]); P(230, 4, 2, 60, ST46[3]); P(272, 4, 2, 60, ST46[1]);
  for (let i = 0; i < 5; i++) P(234 + i * 8, 2, 6, 2, ST46[3]);
  // the little doors in the skirting: arched, a pea of a knocker, a tiny lamp
  for (const [x, y] of TA46.doors) { P(x - 4, y - 10, 8, 10, '#1a1018'); P(x - 3, y - 9, 6, 9, RW.wood[2]); P(x - 3, y - 9, 6, 1, RW.wood[3]); P(x - 2, y - 10, 4, 1, RW.wood[2]); P(x, y - 8, 1, 8, RW.wood[1]); P(x + 2, y - 5, 1, 1, RW.brass[4]); P(x + 5, y - 9, 1, 2, '#f8e0a0'); }
  r17Floor(R, 16, 304, 65, 170, ST46, 'flags'); dress46(R); if (typeof deepA36 === 'function') deepA36(R, 'tun46a', ST46, {rubble: [[84, 4], [184, 3], [290, 4]]});
  // the barrow rails: up from the bottom, curving to the arch
  for (let t = 0; t <= 1; t += .004) { const x = 150 + (252 - 150) * t * t, y = 168 - (168 - 70) * t; P(x - 6, y, 2, 1, '#7a7482'); P(x + 6, y, 2, 1, '#7a7482'); if (Math.round(t * 250) % 9 === 0) P(x - 7, y, 16, 2, RW.wood[1]); }
  // crates of the trade: a stack against the left wall, a cask by the arch
  r17Box(R, 24, 112, 22, 14, 9, RW.wood, {deep: 22}); r17Box(R, 26, 97, 16, 9, 7, RW.wood, {free: true}); r17Barrel(R, 284, 104); r17Sack(R, 30, 150); r17Bucket(R, TA46.drip[0] - 3, TA46.drip[1] + 4);
  r17WallLamp(R, 96, 40); r17WallLamp(R, 180, 40); if (typeof spill35 === 'function') { P(149, 38, 14, 20, ST46[0]); P(151, 42, 10, 16, '#06080c'); P(149, 37, 14, 1, ST46[4]); for (let k = 0; k < 3; k++) P(153 + k * 3, 42, 1, 13, '#3a4a50'); spill35(R, 150); tint35(R, 156, 66, 30, '40,170,200', .2); }
  for (const [x, y] of [[18, 6], [292, 6]]) for (let k = 0; k < 8; k++) { P(x + k, y + k, 1, 1, '#9a96a6'); P(x + 8 - k, y + k, 1, 1, '#7a7686'); }
  if (typeof deep36 === 'function') deep36(R, 'tun46a', ST46, {pillars: [[50, 1], [206, 1, 1]], extra: [[156, 72, 26]]});
  r17Exit(R, 146, 174, 170, ST46);
}, {entry: [160, 156], exit: {x0: 146, x1: 174, y0: 168, y1: 180}, lights: [[98, 30, 40, .3], [182, 30, 40, .3], [58, 30, 40, .45], [214, 30, 40, .45]]});
// tun46b · the parlour. In from the crawl (a low hole, back wall left). Their home is a hollow in the back wall, middle: a teacup
//   bath, matchbox beds, a playing card for a door, and on the back of it the painted sky. A leak drips into a bucket on the right.
//   The way on is the back of a barrel set into the east end of the run (the far side of it is a cellar).
const TB46 = {hole: [34, 64], home: [100, 204], sky: [112, 14, 76, 24], drip: [238, 118], barrel: [278, 64], at: [[132, 78], [152, 76], [174, 80], [116, 84]], go: [[262, 78], [282, 76], [272, 84], [292, 84]], entry: [56, 92]};
r17Make('tun46b', R => { const {P} = R; r17Walls(R, 16, 304, 64, ST46, 'stone');
  // the crawl: a low hole you come out of on your knees
  P(20, 44, 30, 20, '#060509'); P(18, 42, 34, 2, ST46[4]); P(18, 42, 2, 22, ST46[3]); P(50, 42, 2, 22, ST46[1]);
  // the hollow: a parlour their size, the sky on the back
  P(96, 6, 112, 58, RW.earth[1]); P(96, 6, 112, 1, RW.earth[0]); P(94, 4, 2, 60, ST46[4]); P(208, 4, 2, 60, ST46[1]); P(96, 56, 112, 8, RW.earth[2]); P(96, 56, 112, 1, RW.earth[3]);
  P(110, 12, 80, 28, RW.wood[1]); P(110, 12, 80, 1, RW.wood[3]);     // the frame the sky is painted in (the paint itself is live, drawn over)
  // furniture: teacup bath, matchbox beds, thimble stools, a playing-card door, a cotton-reel table, a spoon on a nail
  P(102, 52, 9, 6, '#e8e4dc'); P(102, 52, 9, 1, '#ffffff'); P(103, 57, 7, 1, '#b8b0a4'); P(111, 53, 2, 3, '#e8e4dc'); P(104, 53, 5, 1, '#88b0c8');
  for (const x of [176, 190]) { P(x, 54, 12, 5, '#c8483a'); P(x, 54, 12, 1, '#e8786a'); P(x + 1, 55, 10, 3, '#e8dcc0'); P(x + 2, 55, 3, 2, '#f4f0e8'); }
  for (const x of [130, 142]) { P(x, 54, 4, 4, '#b4b8c4'); P(x, 54, 4, 1, '#dcdfe6'); P(x + 1, 56, 1, 1, '#8a8e9a'); }
  P(150, 52, 8, 2, '#d8c49a'); P(152, 54, 4, 4, '#a86a3a'); P(150, 57, 8, 1, '#d8c49a');
  P(198, 40, 8, 14, '#f4f0e8'); P(198, 40, 8, 1, '#ffffff'); P(200, 44, 4, 4, '#c8303a'); P(201, 43, 2, 1, '#c8303a'); P(198, 53, 8, 1, '#8a8478');
  P(120, 44, 1, 8, '#a4a8b4'); P(119, 51, 3, 3, '#c4c8d4');
  // the barrel back: the end of a great cask set into the wall, hoops and staves
  for (let y = 18; y < 64; y++) for (let x = 258; x < 298; x++) { const e = ((x - 278) / 20) ** 2 + ((y - 42) / 24) ** 2; if (e > 1) continue;
    const st = (x - 258) % 6 === 0, hoop = Math.abs(e - .78) < .07; R.q.fillStyle = hoop ? '#4a4a56' : st ? RW.wood[1] : x < 270 ? RW.wood[3] : RW.wood[2]; R.q.fillRect(x, y, 1, 1); }
  r17Floor(R, 16, 304, 65, 170, ST46, 'flags'); dress46(R); if (typeof deepA36 === 'function') deepA36(R, 'tun46b', ST46, {rubble: [[90, 4], [250, 5]]});
  r17Box(R, 26, 150, 20, 10, 8, RW.wood, {deep: 17}); r17Sack(R, 274, 140); r17Sack(R, 286, 146, ['#5a4a3a', '#7a6248', '#9a7e5c', '#baa074']); r17Bucket(R, TB46.drip[0] - 3, TB46.drip[1]);
  if (typeof deep36 === 'function') deep36(R, 'tun46b', ST46, {pillars: [[60, 1, 1], [224, 1]], extra: [[150, 80, 40]]}); else { r17WallLamp(R, 72, 40); r17WallLamp(R, 236, 40); }
  R.blk.push([[0, 157], [320, 157], [320, 180], [0, 180]]);
}, {entry: TB46.entry, exit: {x0: -60, x1: -50, y0: -60, y1: -50}, lights: [[150, 40, 50, .25], [68, 30, 40, .45], [232, 30, 40, .45]]});
// cel46 · a cellar under the port. You come out of a false barrel (back wall, left: the rack's end cask, its head on hinges).
//   Real barrels in a rack along the back, rope, crates of the trade. Steps up the back wall on the right to a street door; daylight
//   under it runs down the steps and across the floor, and stops just short of the barrel.
const CEL46 = {barrel: [44, 64], out: [104, 118], stair: [222, 74], door: [282, 8], at: [[40, 80], [56, 80], [30, 84], [70, 90]], tip: [80, 96],
  up() { const d = typeof port47Arrive === 'function' && SCENES.cellar47 && SCENES.cellar47.doors && SCENES.cellar47.doors[0];
    if (!d) return say2([['boy', 'The door at the top. Daylight all round the edges. On the other side: voices, gulls, a cart going over cobbles.']]);
    // ep 20 is in: sit the day out on the steps, then up through the door into the goods shed (k47's cellar47 is skipped; its first line too)
    card32('You sit on the top step with the stripe of daylight across your boots. It goes orange. Then pink. Then purple. Then it\'s gone, and somebody up there lights a lamp.',
      () => { hour = Math.max(hour, 19.2); const s = S17(); if (!s.e47 || typeof s.e47 !== 'object') s.e47 = {}; s.e47.cel = 1;
        __scape.setScene(d.to, d.at[0], d.at[1], d.dir); placeCompanions(true); }, () => questSync()); }};
r17Make('cel46', R => { const {P, q} = R; r17Walls(R, 16, 304, 64, RW.stone, 'stone');
  // the barrel rack along the back: casks lying on their sides; the left-hand one is the false one
  P(20, 60, 176, 4, RW.wood[1]); P(20, 60, 176, 1, RW.wood[3]);
  for (const [x, r] of [[44, 20], [88, 18], [128, 18], [168, 18]]) { for (let y = 60 - 2 * r; y < 60; y++) for (let xx = x - r; xx < x + r; xx++) { const e = ((xx - x) / r) ** 2 + ((y - (60 - r)) / r) ** 2; if (e > 1) continue;
      const hoop = Math.abs(e - .78) < .08, st = (xx - x + 40) % 5 === 0; q.fillStyle = hoop ? '#4a4a56' : st ? RW.wood[1] : xx < x - r / 3 ? RW.wood[3] : RW.wood[2]; q.fillRect(xx, y, 1, 1); }
    P(x - 2, 60 - r - 2, 4, 4, RW.wood[0]); }
  // the steps: up the back wall on the right, to the street door
  for (let i = 0; i < 9; i++) { const x = 206 + i * 9, y = 58 - i * 6; P(x, y, 12, 6, RW.stone[3]); P(x, y, 12, 1, RW.stone[4]); P(x, y + 5, 12, 1, RW.stone[1]); P(x, y + 6, 12, 64 - y - 6 > 0 ? 64 - y - 6 : 0, RW.stone[1]); }
  P(272, 0, 22, 10, RW.wood[2]); P(272, 0, 1, 10, RW.wood[3]); P(293, 0, 1, 10, RW.wood[0]); P(276, 3, 2, 2, RW.brass[3]);
  r17Floor(R, 16, 304, 65, 170, RW.stone, 'flags');
  // rope, crates, sacks
  for (const [x, y] of [[262, 148], [110, 154]]) for (let r = 8; r > 0; r -= 2) P(x - r, y - 3 - (8 - r) / 2, r * 2, 2, r % 4 === 0 ? '#c8b07a' : '#a88a5c');
  r17Box(R, 228, 134, 22, 12, 9, ['#4a3a2a', '#6a5038', '#8a6a48', '#a88a5c', '#c8aa74'], {deep: 20}); r17Box(R, 254, 122, 18, 10, 8, ['#4a3a2a', '#6a5038', '#8a6a48', '#a88a5c', '#c8aa74'], {deep: 17});
  r17Barrel(R, 22, 130); r17Barrel(R, 36, 140); r17Sack(R, 160, 152); r17Sack(R, 174, 156, ['#5a4a3a', '#7a6248', '#9a7e5c', '#baa074']);
  for (const [x, y] of [[18, 2], [292, 20]]) for (let k = 0; k < 8; k++) { P(x + k, y + k, 1, 1, '#9a96a6'); P(x + 8 - k, y + k, 1, 1, '#7a7686'); }
  R.blk.push([[0, 162], [320, 162], [320, 180], [0, 180]], [[196, 64], [210, 64], [210, 72], [196, 72]]);
}, {entry: CEL46.out, exit: {x0: -60, x1: -50, y0: -60, y1: -50}, lights: [[120, 30, 30, .15]]});
ROOMS17.push('tun46a', 'tun46b', 'cel46');
for (const r of ['tun46a', 'tun46b', 'cel46']) INTERACT[r] = INTERACT[r] || [];
SCENES.tun46a = {w: 320, h: 180, room: true, doors: [{...A.tun46a.exit, to: 'under1', at: [92, 92], dir: 0, kind: 'auto', side: 's'}]};
SCENES.tun46b = {w: 320, h: 180, room: true, doors: []};
SCENES.cel46 = {w: 320, h: 180, room: true, doors: []};
// the way in: the Undercroft fork's left arch runs on into the old tunnels once there's no other way out of town
{ const q = INTERACT.under1 && INTERACT.under1.find(q => q.x === 92 && q.y === 74); if (q) { const a0 = q.act; q.act = function () { if (on46() || done46()) return go({to: 'tun46a', at: [160, 156], dir: 1}); return a0.apply(this, arguments); }; } }
// ---- the family: four tiny smugglers, drawn by hand (knee high to the boy) -----------------------------------------------------------
const TINY46 = [{id: 'nan46', face: -1}, {id: 'dad46', face: -1}, {id: 'aunt46', face: -1}, {id: 'kid46', face: -1}];
for (const p of TINY46) { p.x = p.tx = 0; p.y = p.ty = 0; p.hop = 0; p.sc = null; SPK[p.id] = () => [p.x, p.y, p.y - 18]; }
const T46 = {sc: null, wait: 0, lastWho: null};
function tinyHere46() { const e = E46(); if (!story.s17 || !(on46() || (done46() && !e.gone))) return false; return ['tun46a', 'tun46b', 'cel46'].includes(scene) && !e.gone; }
function place46(set, snap) { TINY46.forEach((p, i) => { p.tx = set[i][0]; p.ty = set[i][1]; if (snap) { p.x = p.tx; p.y = p.ty; } }); }
function tiny46(p) {
  if (p.out) return;
  const x = Math.round(p.x), y = Math.round(p.y), mv = Math.hypot(p.tx - p.x, p.ty - p.y) > 1, b = mv ? Math.floor(anim * 10 + x) % 2 : 0, hop = p.hop > 0 ? Math.round(Math.sin(p.hop / .25 * Math.PI) * 3) : 0, Y = y - b - hop, f = p.face;
  const F = (a, c, w, h, col) => { g.fillStyle = col; g.fillRect(x + (f > 0 ? a : -a - w + 1), Y + c, w, h); };
  const cand = (cx, cy) => { const fl = Math.sin(anim * 13 + x) > .2 ? '#ffe070' : '#ffb040'; F(cx, cy, 1, 3, '#f4ecd8'); F(cx, cy - 1, 1, 1, fl); glow(x + (f > 0 ? cx : -cx) + .5, Y + cy - 1, 16, 'rgba(255,190,110,A)', .32); };
  g.fillStyle = 'rgba(16,10,30,.35)'; g.fillRect(x - 3, y, 7, 1);
  const C = {nan46: {o: '#2a1a34', b: ['#3e2a52', '#6a4a8a', '#8e70b0'], ft: '#2a1a22'}, dad46: {o: '#2a1a12', b: ['#4a2e1a', '#7a5030', '#a0703e'], ft: '#1a1010'},
    aunt46: {o: '#14281c', b: ['#1e3e2a', '#3a6a4a', '#5a8e64'], ft: '#1a1a12'}, kid46: {o: '#14223a', b: ['#22406a', '#4a7ab0', '#78a4d0'], ft: '#1a1a24'}}[p.id];
  const sk = p.id === 'dad46' ? ['#7a4a3a', '#c8865e', '#e8b08a'] : ['#8a5a4a', '#d8967a', '#f0c0a0'];
  g.fillStyle = C.ft; g.fillRect(x - 3, y - 1, 2, 1); g.fillRect(x + 1, y - 1, 2, 1);               // feet (no bob)
  F(-3, -7, 7, 6, C.o); F(-2, -7, 5, 5, C.b[1]); F(-2, -7, 2, 5, C.b[2]); F(2, -6, 1, 4, C.b[0]);     // body
  F(-3, -13, 7, 7, sk[0]); F(-2, -12, 5, 5, sk[1]); F(-2, -12, 2, 2, sk[2]);                          // head, lit top-left
  F(0, -10, 1, 1, '#1a1018'); F(2, -10, 1, 1, '#1a1018');                                            // eyes (looking the way they face)
  if (p.id === 'nan46') { F(-2, -13, 5, 2, '#d8d4e4'); F(-1, -15, 3, 2, '#f4f0f8'); F(-1, -15, 1, 1, '#ffffff'); F(-3, -7, 7, 2, '#a07ac8');   // white bun, shawl
    F(3, -5, 3, 1, '#c8c0b0'); cand(4, -8); }                                                          // candle on a saucer
  if (p.id === 'dad46') { F(-2, -9, 5, 4, '#6a3a20'); F(-1, -6, 3, 2, '#5a2e18'); F(-1, -9, 1, 1, '#8a5030');   // a beard down to his belt
    F(-3, -15, 7, 2, '#2a2228'); F(-2, -16, 5, 1, '#4a4248'); cand(1, -19); }                          // hat with a candle on it
  if (p.id === 'aunt46') { F(-3, -14, 7, 2, '#b84a2a'); F(-3, -12, 1, 3, '#b84a2a'); F(3, -12, 1, 2, '#8a3a1e');   // red hair
    F(-1, -11, 2, 2, '#e8c048'); F(2, -11, 2, 2, '#e8c048'); F(0, -10, 1, 1, '#2a2a3a'); F(3, -10, 1, 1, '#2a2a3a');   // brass goggles
    F(4, -18, 1, 14, '#6a4a30'); F(4, -21, 3, 3, '#e8c048'); F(5, -20, 1, 1, '#fff4c0'); glow(x + (f > 0 ? 5.5 : -5.5), Y - 19.5, 14, 'rgba(255,200,120,A)', .28); }   // a lamp on a stick
  if (p.id === 'kid46') { F(-3, -18, 7, 6, '#8a8e9a'); F(-2, -18, 5, 5, '#b4b8c4'); F(-2, -18, 2, 5, '#dcdfe6'); F(-2, -19, 5, 1, '#c4c8d4');   // a thimble for a hat, far too big
    for (const [a, c] of [[-1, -16], [1, -16], [0, -14], [2, -14]]) F(a, c, 1, 1, '#7a7e8a');
    if (E46().hand) { glow(x + (f > 0 ? 5 : -5), Y - 6, 10, 'rgba(255,236,180,A)', .5); F(4, -6, 2, 2, '#fff0d0'); } }
}
// ---- the sky, in five bits -----------------------------------------------------------------------------------------------------------
const SKY46 = [['clouds', 'The clouds'], ['stars', 'The stars'], ['moon', 'The moon'], ['rain', 'Rain'], ['sunset', 'Sunset']];
const TELL46 = {
  clouds: [['boy', 'There\'s clouds. Big white ones. They just sort of float.'], ['aunt46', 'Float on what?'], ['boy', 'On nothing. They\'re just up there.'], ['aunt46', 'Nothing floats on nothing.'],
    ['ranger', 'They\'re like sheep. Big woolly ones, all drifting the same way—'], ['witch', 'They\'re water.'], ['ranger', 'They\'re not water. You can walk through one and come out dry.'],
    ['witch', 'You\'ve never walked through a cloud.'], ['ranger', 'Up on the range. Fog on the tops.'], ['witch', 'That was fog.'], ['ranger', 'Fog\'s a cloud that\'s come down for a sit.'],
    ['witch', 'So it IS water.'], ['ranger', 'It\'s weather. Different thing.'], ['dad46', 'So is it sheep or a sit?'], ['nan46', 'Let them finish.'], ['witch', 'We have finished.'], ['ranger', 'We have not.'],
    ['boy', 'Sometimes they look like things. A dog. A boat. You lie on your back and find them.'],
    ['boy', 'The littlest one lies down flat on the stone and stares up at the roof of the tunnel, very hard.'], ['kid46', '...A boat.']],
  stars: [['boy', 'When it gets dark, there\'s stars. Little lights. Thousands of them.'], ['dad46', 'Candles.'], ['boy', 'Not candles.'], ['dad46', 'Who lights them, then?'],
    ['boy', 'Nobody. They\'re just on.'], ['aunt46', 'Somebody lights them. Somebody always lights them.'], ['kid46', 'How many?'],
    ['boy', 'Too many. You start counting and you lose your place, and you start again.'], ['nan46', 'We do that with the barrels.'],
    ['witch', 'Some of them aren\'t even there any more. They went out ages ago. The light just hasn\'t finished getting here.'], ['kid46', 'That\'s sad.'], ['ranger', 'Nah. It\'s still coming, isn\'t it.']],
  moon: [['boy', 'There\'s the moon. Big and round and white. Some nights there\'s only a slice of it.'], ['aunt46', 'Who\'s eating it?'], ['boy', 'Nobody. It comes back.'],
    ['dad46', 'Like cheese.'], ['nan46', 'Cheese doesn\'t come back.'], ['dad46', 'It does if you know a bloke.'], ['kid46', 'Where does it go?'],
    ['boy', 'Dunno. It goes thin and then it comes back fat. And it follows you. Wherever you walk, it\'s there over your shoulder.'], ['aunt46', 'That\'s creepy.'], ['nan46', 'That\'s company.']],
  rain: [['boy', 'Sometimes it rains. Water comes down out of the sky.'], ['aunt46', 'On purpose?'], ['boy', 'It just comes down. Little drops. Everything gets wet.'],
    ['dad46', 'We get that. Third left past the brandy. Comes through every winter. We put a bucket under it.'], ['boy', 'Like that. But everywhere at once. The whole land.'],
    ['nan46', 'The whole land leaks?'], ['ranger', 'Best bit\'s after. Everything\'s washed. The dust lies down.'], ['kid46', 'Does it hurt?'], ['boy', 'No. You can stand in it with your mouth open.'],
    ['boy', 'The littlest one goes and finds a drip in the wall, and stands under it with her mouth wide open.'], ['kid46', '(Gargling.) It\'s good.']],
  sunset: [['boy', 'At the end of the day the sun goes down, and the whole sky goes orange. Then pink. Then purple.'], ['aunt46', 'All of it?'], ['boy', 'All of it. Edge to edge.'],
    ['dad46', 'Who paints it?'], ['witch', 'Nobody paints it. It\'s the light coming the long way through the air, and the blue gets lost on the—'], ['ranger', 'Don\'t.'], ['witch', 'Don\'t what?'],
    ['ranger', 'Let it be painted.'], ['witch', '...'], ['witch', 'Fine. Somebody paints it.'], ['nan46', 'And then?'], ['boy', 'Then it gets dark, and everyone goes inside.'],
    ['nan46', 'Every day the whole sky goes orange, and pink, and purple. And you all go inside.'], ['boy', '...Yeah.'],
    ['boy', 'She shakes her head, slowly. Like it\'s the saddest thing anyone\'s ever told her.']]};
const told46 = k => (E46().told || []).includes(k);
function tell46(k, done) { const e = E46(); e.told = e.told || []; if (!e.told.includes(k)) e.told.push(k); say2(TELL46[k].slice(), () => { saveGame('sky46'); done && done(); }); }
function pick46(q, extra, done) { const left = SKY46.filter(([k]) => !told46(k)); if (!left.length) return done && done(null);
  const opts = left.map(([k, t]) => ({t, k})); if (extra) opts.push({t: extra, k: null});
  choose17(q, opts, o => { if (!o.k) return done && done(null); tell46(o.k, () => done && done(o.k)); }); }
// ---- 1 · the toll arch -------------------------------------------------------------------------------------------------------------------
function meet46() { const e = E46(); e.met = 1; place46(TA46.meet, false);
  say2([['boy', 'Down at the far end, four little lights come on, one after another. Low down. About knee high.'], ['boy', 'Under each light, somebody. Very small. Very cross.'],
    ['nan46', 'Halt. Toll.'], ['boy', 'We haven\'t got anything.'], ['dad46', 'Everyone\'s got something. Brandy. Tea. Lace. We\'re not fussy.'], ['aunt46', 'Look at him. He\'s all knees. He\'s got nothing.'],
    ['kid46', 'They came from up.'], ['boy', 'All four candles lean in at once.'], ['nan46', 'From up. That right?'], ['boy', 'From Kindlewick. The square.'], ['nan46', 'Higher.'], ['boy', '...The sky?'],
    ['nan46', 'Five generations we\'ve run these tunnels. Not one of us has been up for a look at it.'], ['dad46', 'My grandad\'s grandad went up a ladder once. Came back down and wouldn\'t talk about it.'],
    ['aunt46', 'Because there isn\'t one. It\'s a thing you tell kids so they eat their crusts.'], ['kid46', 'There is so.'],
    ['nan46', 'Here\'s the toll, then. A bit of sky for a bit of tunnel. You tell, we take you. All the way to the sea end.'], ['ranger', 'Fair price.'], ['witch', 'Cheap, if anything.']],
    () => pick46('A bit of sky.', null, () => paid46a())); }
function paid46a() { const e = E46();
  say2([['nan46', 'That\'ll do for this stretch.'], ['aunt46', 'It won\'t. But fine.'], ['boy', 'Two of them haul on a rope as thick as their arms. Up in the arch, the slab grinds up into the dark, a finger at a time.'],
    ['dad46', 'Mind your heads. Mind your knees. Mind all of you, really.']], () => { e.ph = 1; e.lift = e.lift || 0.01; place46(TA46.gate, false); questSync(); saveGame('tun46-toll'); }); }
INTERACT.tun46a.push({x: TA46.pull[0], y: TA46.pull[1], r: 18, label: () => E46().ph >= 1 ? 'to go through' : 'to look', badge: [TA46.slab[0], TA46.slab[1] - 50], when: () => true,
  act() { const e = E46(); if (!(e.ph >= 1)) return say2([['boy', 'A slab of stone in an arch. A rope runs up to a pulley in the roof, and off through a hole far too small for a hand.']]);
    if ((e.lift || 0) < 1) return;
    card32('The tunnel drops to a crawl. They walk it upright, candles held high. You don\'t. Somewhere behind you the Ranger gets stuck at the shoulders, and the witch says nothing, very loudly.',
      () => { __scape.setScene('tun46b', TB46.entry[0], TB46.entry[1], 1); placeCompanions(true); place46(TB46.at, true); },
      () => questSync()); }});
INTERACT.tun46a.push({x: 160, y: 120, r: 16, label: 'to look', badge: [160, 96], when: () => E46().ph >= 1 || done46(), act() { say2([['boy', 'Barrow rails. Worn bright down the middle, by a hundred years of somebody else\'s barrels.']]); }});
INTERACT.tun46a.push({x: TA46.doors[1][0], y: TA46.doors[1][1] + 10, r: 12, label: 'to look', badge: [TA46.doors[1][0], TA46.doors[1][1] - 24], when: () => true,
  act() { say2([['boy', 'A door the size of a book, in the bottom of the wall. A knocker the size of a pea. Somebody\'s polished it.']]); }});
// ---- 2 · the parlour -----------------------------------------------------------------------------------------------------------------------
function home46() { const e = E46(); e.home = 1;
  say2([['dad46', 'Home. Wipe your feet.'], ['boy', 'A hollow in the wall, done up like a parlour. A teacup for a bath. Matchboxes for beds. A playing card for a door.'],
    ['boy', 'On the back of it, somebody\'s painted the sky.'], ['aunt46', 'Mum did that. From what she was told.'], ['kid46', 'It\'s got a handle. Grandad\'s grandad said.'],
    ['ranger', '...It hasn\'t got a handle.'], ['kid46', 'How do they open it, then?'], ['ranger', '...'],
    ['nan46', 'Tell us another bit. He\'ll put it on.']],
    () => { e.paint = (e.told || []).slice(); pick46('Another bit of sky.', null, () => paid46b()); }); }
function paid46b() { const e = E46();
  const L = told46('clouds') ? [] : [['kid46', 'What about the white bits? Mum always said white bits.'], ...TELL46.clouds];
  if (!told46('clouds')) { e.told.push('clouds'); }
  say2(L.concat([['boy', 'The dad climbs the wall and paints, quick and careful, with a brush of three hairs.'], ['nan46', 'The handle stays.'], ['ranger', 'It hasn\'t got a—'], ['nan46', 'The handle stays.'],
    ['dad46', 'Barrel\'s this way. It\'s a barrel.']]), () => { e.paint = e.told.slice(); e.ph = 2; place46(TB46.go, false); questSync(); saveGame('tun46-home'); });
  e.paint = e.told.slice(); }
INTERACT.tun46b.push({x: 150, y: 74, r: 16, label: 'to look', badge: [150, 4], when: () => !!E46().home,
  act() { const p = E46().paint || []; say2([['boy', p.length >= 5 ? 'The whole sky, as told: sheep with legs, stars with candles in them, a moon with a bite out of it, rain and a bucket, a sunset along the bottom. And a handle.'
    : p.length ? 'The painted sky. Brown-blue, a sun with a face, a handle in the middle. And now the bits you told, a bit wrong, wet and shining.' : 'The painted sky. Brown-blue, a sun with a face on it, and a brass handle right in the middle.']]); }});
INTERACT.tun46b.push({x: TB46.drip[0], y: TB46.drip[1] + 6, r: 14, label: 'to look', badge: [TB46.drip[0] + 2, TB46.drip[1] - 26], when: () => true,
  act() { say2([['boy', told46('rain') ? 'The leak. Drip, into the bucket. Third left past the brandy, comes through every winter.' : 'A leak in the roof, drip by drip, into a bucket. The bucket\'s been mended more than once.']]); }});
INTERACT.tun46b.push({x: TB46.hole[0], y: 76, r: 14, label: 'to crawl back', badge: [TB46.hole[0] + 1, 36], when: () => true,
  act() { go({to: 'tun46a', at: [TA46.pull[0] - 4, TA46.pull[1] + 6], dir: 0}); }});
INTERACT.tun46b.push({x: TB46.barrel[0], y: 76, r: 16, label: () => E46().ph >= 2 ? 'to go through' : 'to look', badge: [TB46.barrel[0], 12], when: () => true,
  act() { const e = E46(); if (!(e.ph >= 2)) return say2([['boy', 'The end of a great cask, set into the wall. Hoops, staves. You knock on it. It doesn\'t sound like a barrel.']]);
    card32('The last stretch climbs. The air goes cold, with salt in it. Then the dad puts his shoulder to the end of the barrel, and the end of the barrel opens like a door.',
      () => { __scape.setScene('cel46', CEL46.out[0], CEL46.out[1], 1); placeCompanions(true); place46(CEL46.at, true); },
      () => questSync()); }});
// talk to the family any time on the way through: another bit of sky, if you've one left
function chat46() { const e = E46(); if (cut || convo) return;
  if (!SKY46.some(([k]) => !told46(k))) return say2([['nan46', ['That\'s the lot, is it? Hm. Do it again from the start.', 'Sea end\'s this way. Same as it was.'][(e.chat = (e.chat || 0) + 1) % 2]]]);
  say2([['kid46', 'Is there more? Tell more.']], () => pick46('Another bit?', 'That\'s all I\'ve got.', k => { if (!k) return say2([['aunt46', 'He\'s got more. Look at his face.']]); if (scene === 'tun46b' && e.home) e.paint = e.told.slice(); say2([['nan46', 'Good. That one\'s going on the wall.']]); })); }
for (const sc of ['tun46a', 'tun46b']) INTERACT[sc].push({x: () => TINY46[0].x, y: () => TINY46[0].y, r: 26, label: 'to talk', badge: () => [TINY46[0].x, TINY46[0].y - 30],
  when: () => tinyHere46() && ((scene === 'tun46a' && E46().ph === 1) || (scene === 'tun46b' && E46().ph === 2)), act: () => chat46()});
// ---- 3 · the sea end: the cellar, daylight under the door -------------------------------------------------------------------------------
function light46() { const e = E46(); e.cel = 1;
  say2([['boy', 'A cellar. Barrels, rope, crates. And at the top of the steps, a door with a line of daylight round it.'], ['boy', 'It comes in under the door and down the steps and across the floor, and stops just short of the barrel.'],
    ['boy', 'The four of them stop at the edge of it.'], ['kid46', 'Is that it?'], ['boy', 'That\'s a bit of it.'], ['aunt46', 'Bit bright, for a bit.'], ['kid46', 'What\'s it like? Right now? Up there?']],
    () => choose17('', [{t: 'Blue, probably. Morning blue.', k: 'a'}, {t: 'I don\'t know. I\'ve been down here with you.', k: 'b'}, {t: 'Come up and have a look.', k: 'c'}], o => {
      e.ans = o.k;
      const A_ = {a: [['kid46', 'Morning blue.'], ['aunt46', 'Different to the other blue?'], ['boy', 'Paler. Like it\'s just woken up.'], ['aunt46', '...Show-off.']],
        b: [['kid46', 'Oh.'], ['nan46', 'That\'s fair.'], ['dad46', 'Best place to be, down here. Ask anyone. Ask us.']],
        c: [['boy', 'Nobody moves.'], ['nan46', 'And then what? Come back down, knowing?'], ['boy', '...'], ['nan46', 'Somebody\'s got to keep the tunnels. Somebody always keeps them.']]}[o.k];
      say2(A_.concat([['boy', 'The littlest one creeps up to the end of the stripe and puts one hand in it. Just the hand.']]), () => { e.hand = 1; TINY46[3].tx = CEL46.tip[0] - 6; TINY46[3].ty = CEL46.tip[1]; TINY46[3].face = 1;
        T46.wait = 1.6; T46.then = () => say2([['kid46', '...It\'s warm.'], ['boy', 'She keeps it there. Nobody tells her to take it out.'],
          ['nan46', 'Well. Sea end. Toll\'s paid, and then some.'], ['dad46', 'Go careful up there. It\'s very big, they say.'], ['aunt46', 'Still say somebody lights them.'], ['witch', 'They don\'t.'], ['ranger', 'They might.']],
          () => bye46()); }); })); }
function bye46() { const e = E46(); e.hand = 0; place46([[CEL46.barrel[0] - 2, CEL46.barrel[1] + 4], [CEL46.barrel[0] + 2, CEL46.barrel[1] + 4], [CEL46.barrel[0] - 4, CEL46.barrel[1] + 6], [CEL46.barrel[0] + 4, CEL46.barrel[1] + 8]], false);
  TINY46.forEach(p => p.face = -1);
  T46.wait = 1.8; T46.then = () => { TINY46.forEach(p => p.out = true); e.shut = 1;
    say2([['boy', 'The end of the barrel swings shut. Through the bung hole, four little lights go off down the dark, one after another. The littlest one last, her hand held up in front of her like she\'s carrying something.']],
      () => { e.gone = 1; e.done = 1; S17().e46 = e; questSync(); saveGame('tun46-done'); }); }; }
INTERACT.cel46.push({x: CEL46.stair[0], y: CEL46.stair[1], r: 14, label: 'to go up', badge: [CEL46.stair[0] + 6, 30], when: () => done46(), act: () => CEL46.up()});
INTERACT.cel46.push({x: CEL46.barrel[0], y: 76, r: 14, label: 'to look', badge: [CEL46.barrel[0], 12], when: () => done46(),
  act() { say2([['boy', 'Just a barrel, in a rack of barrels. You knock. It sounds full.']]); }});
INTERACT.cel46.push({x: 150, y: 84, r: 14, label: 'to look', badge: [150, 62], when: () => done46(),
  act() { say2([['boy', 'The stripe of daylight on the floor. Dust turning over and over in it, slow.']]); }});
// ---- live drawing -------------------------------------------------------------------------------------------------------------------
function sky46Draw() { const [x, y, w, h] = TB46.sky, p = E46().paint || [], F = (a, b, ww, hh, c) => { g.fillStyle = c; g.fillRect(x + a, y + b, ww, hh); };
  F(0, 0, w, h, '#4a6290'); for (let i = 0; i < 10; i++) F(2 + i * 7, 1 + (i * 5) % 6, 5, 1, '#5a74a4');   // brushy brown-blue
  F(0, h - 3, w, 3, '#5a5a6a');
  if (p.includes('sunset')) { F(0, h - 9, w, 3, '#e88a3a'); F(0, h - 6, w, 3, '#e86a8a'); F(0, h - 3, w, 3, '#7a4a9a'); }
  F(5, 3, 7, 7, '#f0c040'); F(6, 4, 2, 2, '#fff0a0'); F(7, 6, 1, 1, '#4a3010'); F(10, 6, 1, 1, '#4a3010'); F(8, 8, 2, 1, '#4a3010');   // the sun, with a face
  F(34, 9, 9, 2, '#e8c048'); F(34, 9, 1, 5, '#e8c048'); F(42, 9, 1, 5, '#e8c048'); F(33, 13, 3, 2, '#9a7030'); F(41, 13, 3, 2, '#9a7030'); F(35, 9, 7, 1, '#fff0a0');   // the handle
  if (p.includes('clouds')) for (const [a, b] of [[18, 4], [52, 3]]) { F(a, b, 9, 4, '#f4f4f8'); F(a + 1, b - 1, 6, 1, '#ffffff'); for (const l of [1, 3, 5, 7]) F(a + l, b + 4, 1, 2, '#2a2a3a'); F(a + 8, b + 1, 2, 2, '#2a2a3a'); }   // sheep, with legs
  if (p.includes('stars')) for (const [a, b] of [[16, 12], [28, 2], [48, 12], [64, 8], [70, 2], [24, 15]]) { F(a, b + 1, 1, 2, '#f4ecd8'); F(a, b, 1, 1, Math.sin(anim * 6 + a) > 0 ? '#ffe070' : '#ffb040'); }   // stars, lit like candles
  if (p.includes('moon')) { F(60, 13, 6, 6, '#f4f0dc'); F(64, 13, 2, 2, '#4a6290'); F(65, 15, 1, 1, '#4a6290'); }                     // a moon with a bite out of it
  if (p.includes('rain')) { for (const a of [20, 26, 32, 50, 56]) { F(a, 9, 1, 2, '#a8c8e8'); F(a - 1, 12, 1, 2, '#a8c8e8'); } F(46, 17, 5, 4, '#9a9eaa'); F(46, 17, 5, 1, '#c4c8d4'); }   // rain, and a bucket
}
function room46Draw() { const e = E46();
  if (scene === 'tun46a') { const k = Math.min(1, e.lift || 0), [sx, sy] = TA46.slab, top = 6 - Math.round(k * 54);
    g.save(); g.beginPath(); g.rect(232, 6, 40, 58); g.clip();
    g.fillStyle = '#5a4e54'; g.fillRect(234, top + 0, 36, 58); g.fillStyle = '#7a6c6c'; g.fillRect(234, top, 36, 2); g.fillStyle = '#3e343c'; g.fillRect(266, top + 2, 4, 56);
    for (let r = 0; r < 4; r++) { g.fillStyle = '#463c44'; g.fillRect(234, top + 14 + r * 12, 36, 1); }
    g.fillStyle = '#2a2228'; g.fillRect(250, top + 6, 4, 3); g.restore();
    g.fillStyle = '#a88a5c'; g.fillRect(252, 0, 1, Math.max(2, top + 6)); g.fillStyle = '#4a4a56'; g.fillRect(249, 0, 7, 3);   // the rope to the pulley
    if (k >= 1) glow(252, 52, 30, 'rgba(255,190,110,A)', .08);
    // the drip by the bucket
    const t = (anim * .7) % 1, [dx, dy] = TA46.drip; g.fillStyle = 'rgba(170,200,230,.8)'; g.fillRect(dx, Math.round(dy - 28 + t * 26), 1, 2); }
  if (scene === 'tun46b') { sky46Draw(); const t = (anim * .8) % 1, [dx, dy] = TB46.drip; g.fillStyle = 'rgba(170,200,230,.8)'; g.fillRect(dx, Math.round(2 + t * (dy - 10)), 1, 2);
    if (t > .92) { g.fillStyle = 'rgba(200,220,240,.7)'; g.fillRect(dx - 2, dy - 6, 1, 1); g.fillRect(dx + 2, dy - 6, 1, 1); } }
  if (scene === 'cel46') {
    // the false barrel: its head swung open (dark inside) while they're through it; shut after
    if (!e.shut) { const [bx] = CEL46.barrel; g.fillStyle = '#0a080e'; g.beginPath(); g.ellipse(bx, 40, 17, 17, 0, 0, 7); g.fill(); g.fillStyle = RW.wood[2]; g.fillRect(bx - 26, 22, 6, 38); g.fillStyle = RW.wood[3]; g.fillRect(bx - 26, 22, 2, 38); g.fillStyle = '#4a4a56'; g.fillRect(bx - 26, 30, 6, 1); g.fillRect(bx - 26, 50, 6, 1); }
    // daylight: a crack under the door, down the steps, across the floor to just short of the barrel
    g.save(); g.globalCompositeOperation = 'lighter';
    g.fillStyle = 'rgba(255,244,210,.9)'; g.fillRect(272, 10, 22, 1); g.fillStyle = 'rgba(255,244,210,.5)'; g.fillRect(271, 0, 1, 10); g.fillRect(294, 0, 1, 10);
    const tip = CEL46.tip, st = [[272, 11], [294, 11], [tip[0] + 10, tip[1] + 3], [tip[0], tip[1]]];
    const gr = g.createLinearGradient(283, 11, tip[0], tip[1]); gr.addColorStop(0, 'rgba(255,236,190,.42)'); gr.addColorStop(1, 'rgba(255,236,190,.2)'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(...st[0]); g.lineTo(...st[1]); g.lineTo(...st[2]); g.lineTo(...st[3]); g.closePath(); g.fill();
    for (let i = 0; i < 14; i++) { const u = (i * .137 + anim * .02 * (1 + i % 3)) % 1, x = 283 + (tip[0] + 5 - 283) * u + Math.sin(anim * .7 + i) * 4, y = 11 + (tip[1] + 1 - 11) * u - 6 + Math.sin(anim * .5 + i * 2) * 3;
      g.fillStyle = `rgba(255,248,220,${(.35 + .3 * Math.sin(anim * 2 + i)).toFixed(2)})`; g.fillRect(Math.round(x), Math.round(y), 1, 1); }
    g.restore(); }
}
// ---- hooks ---------------------------------------------------------------------------------------------------------------------------
if (!window.__k46) {
  { const ro = roomOver17; roomOver17 = function (cx, cy) { ro(cx, cy); if (['tun46a', 'tun46b', 'cel46'].includes(scene)) room46Draw(); }; }
  { const i13 = items13; items13 = function (out, a, b, t) { i13(out, a, b, t); if (!tinyHere46()) return; for (const p of TINY46) if (!p.out) out.push({x: p.x, y: p.y, hw: 5, hh: 20, d: () => tiny46(p)}); }; }
  const sa = story13After; story13After = function (dt) { sa(dt); if (!story.s17) return; const e = E46();
    if (T46.sc !== scene) { T46.sc = scene;
      if (on46() && scene === 'tun46a') place46(e.ph >= 1 ? TA46.gate : TA46.meet.map(([x, y]) => [x + 10, y - 40]), true);
      if (on46() && scene === 'tun46b') place46(e.ph >= 2 ? TB46.go : TB46.at, true);
      if (on46() && scene === 'cel46') place46(CEL46.at, true); }
    if (!tinyHere46()) return;
    for (const p of TINY46) { const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy); if (d > .5) { const v = Math.min(d, 40 * dt); p.x += dx / d * v; p.y += dy / d * v; if (Math.abs(dx) > 2) p.face = dx > 0 ? 1 : -1; }
      else if (!convo && !cut) p.face = hero.x > p.x ? 1 : -1;
      if (p.hop > 0) p.hop = Math.max(0, p.hop - dt); }
    const who = convo && convo.lines[convo.i] ? convo.lines[convo.i][0] + ':' + convo.i : null;
    if (who !== T46.lastWho) { T46.lastWho = who; const p = who && TINY46.find(q => who.startsWith(q.id + ':')); if (p) p.hop = .25; }
    if (scene === 'tun46a' && e.ph >= 1 && (e.lift || 0) < 1) e.lift = Math.min(1, (e.lift || 0) + dt * .45);
    if (T46.wait > 0 && !convo && !cut) { T46.wait -= dt; if (T46.wait <= 0 && T46.then) { const f = T46.then; T46.then = null; f(); } }
    if (cut || convo || CH17) return;
    if (scene === 'tun46a' && !e.met && hero.y < 148) meet46();
    else if (scene === 'tun46b' && e.ph === 1 && !e.home) home46();
    else if (scene === 'cel46' && e.ph === 2 && !e.cel) light46(); };
  const qt0 = questText; questText = function () { if (!story.s17) return qt0(); const s = S17(), e = E46();
    if (done46()) { if (s.e47 && s.e47.done) return qt0(); return 'A cellar under the port. Daylight round the door.'; }
    if (!on46()) return qt0();
    if (scene === 'cel46') return 'The sea end.';
    if (e.ph >= 1) return 'A bit of sky for a bit of tunnel.';
    return 'The old smugglers\' tunnels, towards the coast.'; };
  window.__k46 = {ev: s => eval(s)};
}
