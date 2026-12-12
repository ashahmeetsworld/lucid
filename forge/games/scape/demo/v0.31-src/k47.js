// =====================================================================================================================
// v0.29 · EP 20 "THE PORT" (k47.js, loads after k46). M8. Tense town, night.
//   Image: a child with no papers hiding in a coil of rope, the way he once was. Feeling: the past calling in what you owe.
//   A lawless outlander port on the cove at the bay (blueprint place 'port' 5280,3600). Nobody here asks for papers, except the
//   one boat he needs (the ferry booth, kept by the city over the water). The overpass crew's boss (boss24's look, folk-m4 row 1)
//   holds the favour house, and the chalk debt from ep 11 (S17().debt24 = 1) comes due: vouch for a stowaway, a kid in the rope.
//   papers === 'false': at the booth he writes her down as his sister under the false name (a lie told in someone else's name).
//   papers === 'cargo' (or unset): no papers to vouch with; the ferry hand takes her below as cargo, and the price is the arrow
//   from the Arrow Tree (item arrow33). The chalk opens every door in a town that runs on favours: the goods shed, the favour
//   house (haven folk wait all day at it), the cook. The boss rubs the chalk off: debt24 = 2. The ferry leaves at night.
// Hand-off in: S17().e46.done (ep 19 "Daylight", k46). Ep 19's tunnel comes up in SCENES.cellar47 (this file): call
//   port47Arrive() (or go({to: 'cellar47', at: A.cellar47.entry, dir: 0})) once e46.done is set. The ladder goes up into the goods shed.
// Hand-off out: S17().e47 = {done: 1, papers, kidOn: 'deck'|'hold'}, debt24 = 2, party on the ferry's deck at night (hour 23.2).
// =====================================================================================================================
const E47 = () => { const s = S17(); if (!s.e47 || typeof s.e47 !== 'object') s.e47 = {}; return s.e47; };
const pre47 = () => !!story.s17 && !!(S17().e46 && S17().e46.done);
const on47 = () => pre47() && !E47().done;
const done47 = () => !!(story.s17 && S17().e47 && S17().e47.done);
const false47 = () => S17().papers === 'false';
const port47 = () => scene === 'wild' && hero.x > 4980 && hero.x < 5640 && hero.y > 3300 && hero.y < 3800;
const hasW47 = () => party.some(p => p.id === 'witch');
const W47 = l => hasW47() ? [['witch', l]] : [];
// ---- places (laid out by how it works) ------------------------------------------------------------------------------------------
// The port sits on the one sheltered cove of the bay, where the road from the north-east runs out at the sand. Everything moves
// downhill to the water: the smugglers' tunnels come up under the GOODS SHED at the back; goods go down the yard between the favour
// house and the store, across the waterfront lane, onto the HARD (crates, rope, nets, upturned dinghies) and out along the JETTY to
// the ferry moored at its end, in the deep water past the cove. The FAVOUR HOUSE faces the jetty foot (whoever holds the port watches
// what goes on and off), its front wall chalked with every debt in town. The STORE (the fence) is where the road comes in: trade at
// the town's door. The COOK keeps her fire at the west end, upwind of the drying nets. The ferry's BOOTH (white, the only paint in
// town) stands at the jetty foot, because it's the one door everyone boarding has to pass.
const P47 = {shed: [5304, 3424], shedDoor: [5304, 3426], fav: [5236, 3486], store: [5372, 3480], cook: [5132, 3482], fire: [5150, 3510],
  booth: [5334, 3546], jetty: {x0: 5290, x1: 5312, y0: 3540, y1: 3748}, ferry: {x0: 5314, x1: 5410, y0: 3700, y1: 3738}, plank: [5312, 3716],
  coil: [5262, 3550], crates: [[5226, 3532], [5250, 3522], [5352, 3528]], dinghy: [[5176, 3548], [5206, 3562]], nets: [5122, 3536],
  lamps: [[5286, 3540], [5286, 3742], [5282, 3498], [5398, 3494]], boss: [5236, 3498], door: [5262, 3500], couple: [[5202, 3504], [5188, 3506]],
  hand: [5322, 3706], clerk: [5322, 3560], mend: [5430, 3532], unl: [5330, 3438], deck: [5350, 3720]};
if (typeof PK22_KEEP !== 'undefined') PK22_KEEP.push([5300, 3540, 300]);
// ---- art (painted into own canvases, the same mk as k37) ---------------------------------------------------------------------------
const ART47 = (() => { const out = {};
  const mk = (name, w, h, ax, ay, fn, opt = {}) => {
    const buf = new Array(w * h).fill(null);
    const S = {w, h, px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) buf[y * w + x] = c || null; },
      get(x, y) { return x >= 0 && y >= 0 && x < w && y < h ? buf[y * w + x] : null; },
      rect(x, y, ww, hh, c) { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) S.px(x + i, y + j, typeof c === 'function' ? c(i, j) : c); },
      poly(pts, c) { let a = 1e9, b = 1e9, e = -1e9, f = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); e = Math.max(e, x); f = Math.max(f, y); }
        for (let y = Math.floor(b); y <= f; y++) for (let x = Math.floor(a); x <= e; x++) if (inPoly(x + .5, y + .5, pts)) S.px(x, y, typeof c === 'function' ? c(x, y) : c); },
      ell(ex, ey, rx, ry, c) { for (let y = Math.floor(ey - ry); y <= ey + ry; y++) for (let x = Math.floor(ex - rx); x <= ex + rx; x++) if (((x + .5 - ex) / rx) ** 2 + ((y + .5 - ey) / ry) ** 2 <= 1) S.px(x, y, typeof c === 'function' ? c(x, y) : c); },
      line(x0, y0, x1, y1, c) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) S.px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c); }};
    fn(S);
    if (opt.outline !== false) { const oc = opt.o || '#2a2026', add = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!buf[y * w + x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => S.get(x + dx, y + dy))) add.push(y * w + x);
      for (const i of add) buf[i] = oc; }
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c1 = cv.getContext('2d');
    const gv = document.createElement('canvas'); gv.width = w; gv.height = h; const c2 = gv.getContext('2d'); let ng = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c) continue; c1.fillStyle = c; c1.fillRect(x, y, 1, 1); if (c === '#ffd884' || c === '#ffb84a') { c2.fillStyle = c; c2.fillRect(x, y, 1, 1); ng++; } }
    out[name] = {cv, gv: ng ? gv : null, ax, ay, w, h}; };
  const WD = ['#4a3226', '#6a4832', '#8a6040', '#a87a50', '#c89a68'], TIN = ['#3e4650', '#5a6470', '#7a8490', '#9aa4ae'], WIN = ['#ffd884', '#ffb84a'];
  const planks = (S, x, y, w, h, pal, seed) => S.rect(x, y, w, h, (i, j) => { const k = Math.floor(i / 5); if (i % 5 === 4) return pal[0]; const t = ((k * 7 + seed) % 3) + 1; return j === 0 ? pal[4] : (j + k) % 9 === 0 ? pal[1] : pal[t]; });
  const hull = (S, x, y, w, h, c) => { for (let i = 0; i < w; i++) { const u = (i - w / 2) / (w / 2), top = Math.round(y + h * (u * u) * .9); for (let j = top; j < y + h; j++) S.px(x + i, j, j === top ? c[3] : j - top < 2 ? c[2] : (i % 7 === 0) ? c[0] : c[1]); } };
  const win = (S, x, y, w, h) => { S.rect(x - 1, y - 1, w + 2, h + 2, '#3a2a22'); S.rect(x, y, w, h, (i, j) => j === 0 ? WIN[1] : WIN[0]); S.rect(x + (w >> 1), y, 1, h, '#5a3a2a'); };
  try {
  // a shanty: plank walls under an upturned boat hull for a roof; door + lit window
  const shanty = (name, w, hc, wall, extra) => mk(name, w, 56, w >> 1, 55, S => {
    planks(S, 3, 22, w - 6, 33, wall, w);
    hull(S, 0, 4, w, 20, hc); S.rect(1, 22, w - 2, 2, '#2a2026');
    S.rect((w >> 1) - 6, 36, 12, 19, (i, j) => i === 0 || i === 11 ? '#3a2a22' : j < 1 ? '#2a1c18' : '#4a3228'); S.px((w >> 1) + 3, 46, '#c8a060');
    win(S, 8, 30, 9, 7); if (w > 60) win(S, w - 17, 30, 9, 7);
    extra && extra(S); });
  shanty('cook', 56, ['#2a3a44', '#3e5868', '#5a7a8a', '#8ab0bc'], WD, S => { S.rect(40, 0, 4, 8, '#3a3a40'); S.rect(41, 0, 2, 1, '#8a8a90'); });
  shanty('store', 62, ['#5a2a24', '#7a3a30', '#a05040', '#c87a60'], ['#3a3a40', '#4e5058', '#6a6e78', '#868c96', '#a8aeb8'], S => { S.rect(14, 40, 8, 6, '#c8a060'); S.rect(42, 41, 9, 6, '#8a6040'); });
  // the favour house: wide, the front wall chalked with every debt in town (crosses, some rubbed out, some fresh)
  mk('fav', 84, 60, 42, 59, S => {
    planks(S, 3, 24, 78, 35, ['#2e2a2e', '#3e3a40', '#4a464e', '#56525a', '#6e6a72'], 3);
    hull(S, 0, 2, 84, 24, ['#3a1e1c', '#6a2a26', '#8a3a32', '#b85a48']); S.rect(1, 24, 82, 2, '#2a2026');
    S.rect(36, 38, 13, 21, (i, j) => i === 0 || i === 12 ? '#2a1c18' : '#4a2a24'); S.px(46, 48, '#c8a060');
    win(S, 64, 32, 10, 7);
    let r = 7; const R = () => (r = (r * 9301 + 49297) % 233280) / 233280;
    for (let k = 0; k < 70; k++) { const x = 5 + R() * 28 | 0, y = 28 + R() * 26 | 0, x2 = 51 + R() * 10 | 0, y2 = 42 + R() * 13 | 0, [X, Y] = k % 3 ? [x, y] : [x2, y2]; const c = R() < .25 ? '#8a8a8a' : '#e8ecdc';
      S.px(X, Y, c); S.px(X + 2, Y + 2, c); S.px(X + 1, Y + 1, c); S.px(X + 2, Y, c); S.px(X, Y + 2, c); } });
  // the goods shed: corrugated, big doors rolled open on a dark mouth; the ladder to the cellar is in there
  mk('shed', 96, 64, 48, 63, S => {
    S.rect(2, 14, 92, 49, (i, j) => j === 0 ? TIN[3] : i % 4 === 0 ? TIN[0] : i % 4 === 1 ? TIN[2] : TIN[1]);
    S.poly([[0, 16], [48, 2], [96, 16], [96, 18], [48, 5], [0, 18]], (x, y) => y < 8 ? '#9aa4ae' : '#6a7480');
    S.poly([[4, 16], [48, 5], [92, 16]], '#7a8490');
    S.rect(30, 28, 36, 35, (i, j) => j < 2 ? '#1a1418' : '#120e12'); S.rect(22, 26, 8, 37, TIN[2]); S.rect(66, 26, 8, 37, TIN[2]);
    S.rect(34, 50, 10, 13, '#6a4832'); S.rect(35, 50, 8, 1, '#a87a50'); S.rect(52, 54, 9, 9, '#5a3a28'); S.rect(53, 54, 7, 1, '#8a6040');
    S.rect(46, 30, 6, 2, WIN[1]); S.rect(46, 32, 6, 6, '#3a3020'); S.ell(84, 50, 3, 2, '#a05a30'); });
  // the booth: the only paint in town. White weatherboards, a striped awning, a window for papers, a stamp on the sign
  mk('booth', 34, 50, 17, 49, S => {
    S.rect(3, 16, 28, 33, (i, j) => j % 4 === 0 ? '#c8ccd0' : i === 0 ? '#f4f6f8' : i === 27 ? '#a4aab2' : '#e8ecf0');
    S.poly([[0, 10], [34, 10], [31, 17], [3, 17]], (x, y) => (Math.floor(x / 4) % 2) ? '#2e4a7a' : '#f0f0f4');
    S.rect(2, 6, 30, 4, '#2e4a7a'); S.rect(9, 2, 16, 5, '#e8ecf0'); S.ell(17, 4.5, 2, 1.6, '#2e4a7a');
    S.rect(7, 21, 20, 11, '#3a2a22'); S.rect(8, 22, 18, 9, (i, j) => j < 2 ? WIN[1] : WIN[0]); S.rect(6, 32, 22, 2, '#8a96a4'); S.rect(10, 31, 6, 1, '#f4f0e0'); });
  // the ferry: a black hull with a white band and a red boot-top, wheelhouse aft, a mast with its lamp, the hold hatch
  mk('ferry', 112, 66, 0, 65, S => {
    S.poly([[2, 40], [100, 40], [111, 30], [106, 56], [8, 56]], (x, y) => y < 43 ? '#f0f0ec' : y < 46 ? '#b83a30' : (x + y) % 11 === 0 ? '#1a1c22' : '#24282e');
    S.rect(4, 26, 98, 14, (i, j) => j === 0 ? '#c8a878' : (i % 6 === 5) ? '#8a6a48' : '#a88a60');
    S.rect(2, 22, 100, 4, (i, j) => j === 0 ? '#e8e8e4' : '#8a8e96'); S.poly([[100, 22], [111, 30], [108, 30], [100, 26]], '#8a8e96');
    S.rect(8, 6, 26, 21, (i, j) => j < 2 ? '#c84a3a' : i === 0 || i === 25 ? '#a8aeb8' : '#e8ecf0'); win(S, 12, 12, 7, 5); win(S, 23, 12, 7, 5);
    S.rect(60, 0, 2, 27, '#6a4832'); S.rect(57, 3, 8, 4, '#3a3a40'); S.rect(58, 4, 6, 2, WIN[0]);
    S.rect(70, 28, 18, 9, (i, j) => j === 0 ? '#8a6040' : i % 6 === 0 ? '#4a3226' : '#6a4832');
    S.ell(44, 33, 5, 3, '#c8a060'); S.ell(44, 33, 2.5, 1.5, '#8a6a48'); });
  // a coil of rope as high as your chest; with a kid in it (two eyes, fingers on the rope), and the empty coil
  const coil = (name, kid) => mk(name, 30, 22, 15, 21, S => {
    for (let r = 0; r < 4; r++) S.ell(15, 13 - r * 2, 14 - r * .4, 7, (x, y) => ((x + y + r) % 3 === 0) ? '#8a6a40' : r === 3 ? '#d8b878' : '#b8945c');
    S.ell(15, 6, 9, 4, '#3a2a1e');
    if (kid) { S.ell(15, 5, 5, 4, '#3a2418'); S.rect(11, 5, 9, 4, '#c88a62'); S.rect(12, 6, 2, 1, '#1a1012'); S.rect(17, 6, 2, 1, '#1a1012'); S.px(12, 6, '#f4f0e8'); S.px(17, 6, '#f4f0e8');
      S.rect(9, 8, 2, 2, '#c88a62'); S.rect(20, 8, 2, 2, '#c88a62'); S.rect(11, 9, 9, 1, '#5a6a8a'); } });
  coil('coilkid', true); coil('coil', false);
  // the kid out of the rope: too-big grey jumper, bare feet, hair in her eyes
  mk('kid', 14, 22, 7, 21, S => { S.ell(7, 5, 4, 4, '#3a2418'); S.rect(4, 5, 7, 4, '#c88a62'); S.px(5, 6, '#1a1012'); S.px(8, 6, '#1a1012'); S.rect(3, 3, 8, 2, '#3a2418');
    S.rect(2, 9, 10, 9, (i, j) => j === 0 ? '#9aa0aa' : i < 2 ? '#8a909a' : '#6e7480'); S.rect(1, 12, 2, 5, '#6e7480'); S.rect(11, 12, 2, 5, '#6e7480');
    S.rect(4, 18, 2, 3, '#c88a62'); S.rect(8, 18, 2, 3, '#c88a62'); });
  mk('crates', 26, 22, 13, 21, S => { S.rect(1, 8, 24, 13, (i, j) => j === 0 ? '#c89a68' : i % 12 === 0 || j === 6 ? '#6a4832' : '#a87a50'); S.rect(5, 1, 14, 8, (i, j) => j === 0 ? '#c89a68' : i === 0 || i === 13 ? '#6a4832' : '#8a6040'); S.line(7, 3, 11, 7, '#e8ecdc'); S.line(11, 3, 7, 7, '#e8ecdc'); });
  mk('dinghy', 40, 14, 20, 13, S => { hull(S, 0, 1, 40, 12, ['#2a3a44', '#4a6a7a', '#6a8a9a', '#a8c4cc']); S.rect(2, 11, 36, 2, '#3a2a22'); });
  mk('nets', 40, 26, 20, 25, S => { S.rect(2, 2, 2, 23, '#6a4832'); S.rect(36, 2, 2, 23, '#6a4832'); S.rect(2, 2, 36, 2, '#8a6040');
    for (let y = 4; y < 22; y++) for (let x = 4; x < 36; x++) if (((x + y) % 4 === 0 || (x - y + 40) % 4 === 0) && y <= 20 - Math.abs(x - 20) / 4) S.px(x, y, '#5a6a5a');
    S.ell(12, 6, 1.5, 1.5, '#e8a040'); S.ell(28, 7, 1.5, 1.5, '#e8a040'); }, {o: '#2a2a26'});
  mk('lamppost', 10, 34, 5, 33, S => { S.rect(4, 6, 2, 27, '#3a2a22'); S.rect(1, 1, 8, 6, '#2a2a30'); S.rect(2, 2, 6, 4, (i, j) => j < 1 ? WIN[1] : WIN[0]); });
  mk('pot', 22, 18, 11, 17, S => { S.rect(2, 0, 2, 17, '#3a2a22'); S.rect(18, 0, 2, 17, '#3a2a22'); S.rect(2, 0, 18, 1, '#3a2a22'); S.ell(11, 10, 6, 4, '#2a2a30'); S.ell(11, 7, 5, 1.5, '#8a6a48');
    S.ell(11, 15, 5, 2, '#ffb84a'); S.ell(11, 15, 3, 1, '#ffd884'); });
  } catch (e) { console.error('art47', e); }
  return out; })();
const spr47d = nt24(function (name, x, y, sy0, sy1) { const S = ART47[name]; if (!S) return; x = Math.round(x - S.ax); y = Math.round(y - S.ay);
  if (sy0 == null) g.drawImage(S.cv, x, y); else g.drawImage(S.cv, 0, sy0, S.w, sy1 - sy0, x, y + sy0, S.w, sy1 - sy0); });
function spr47(name, x, y, lit, sy0, sy1) { spr47d(name, x, y, sy0, sy1); const S = ART47[name], n = chNight();
  if (lit !== false && S && S.gv && n > .3) { const X = Math.round(x - S.ax), Y = Math.round(y - S.ay); if (sy0 == null) g.drawImage(S.gv, X, Y); else g.drawImage(S.gv, 0, sy0, S.w, sy1 - sy0, X, Y + sy0, S.w, sy1 - sy0); } }
// ---- the cellar (ep 19's tunnel comes up here): stone, damp crates, a ladder up through a hatch into the goods shed ------------------
r17Make('cellar47', R => { const {P} = R; P(0, 0, 320, 180, '#0c0a0e');
  P(40, 20, 240, 54, '#2a2630'); for (let y = 20; y < 74; y += 8) for (let x = 40 + ((y / 8) % 2) * 8; x < 280; x += 16) { P(x, y, 15, 7, '#3a3442'); P(x, y, 15, 1, '#4a4454'); }
  P(40, 74, 240, 86, '#1e1a22'); for (let y = 76; y < 160; y += 6) for (let x = 40; x < 280; x += 12) P(x + (y % 12 ? 6 : 0), y, 11, 5, '#26222c');
  P(40, 30, 24, 52, '#050406'); P(40, 28, 24, 2, '#4a4454');                                     // the tunnel mouth, west (where ep 19 comes in)
  P(150, 2, 22, 18, '#3a3020'); P(152, 4, 18, 14, '#ffd884'); P(152, 4, 18, 3, '#ffb84a');       // the hatch, lamplight above
  for (let y = 8; y < 86; y += 7) P(153, y, 16, 2, '#8a6040'); P(151, 4, 2, 84, '#6a4832'); P(169, 4, 2, 84, '#6a4832');
  for (const [x, y] of [[212, 84], [236, 92], [222, 112], [82, 136]]) { P(x, y, 20, 16, '#5a3a28'); P(x, y, 20, 2, '#8a6040'); P(x + 9, y, 2, 16, '#3a2a1e'); } },
  {entry: [64, 96], exit: {x0: 150, x1: 172, y0: 74, y1: 86}, lights: [[161, 40, 70, 1.0], [161, 100, 40, .5]],
   block: [[[0, 0], [320, 0], [320, 76], [0, 76]], [[0, 0], [40, 0], [40, 180], [0, 180]], [[280, 0], [320, 0], [320, 180], [280, 180]], [[0, 160], [320, 160], [320, 180], [0, 180]],
     [[212, 90], [232, 90], [232, 100], [212, 100]], [[236, 98], [256, 98], [256, 108], [236, 108]], [[222, 118], [242, 118], [242, 128], [222, 128]], [[82, 142], [102, 142], [102, 152], [82, 152]]]});
ROOMS17.push('cellar47'); INTERACT.cellar47 = INTERACT.cellar47 || [];
SCENES.cellar47 = {w: 320, h: 180, room: true, doors: [{...A.cellar47.exit, to: 'wild', at: [P47.shedDoor[0], P47.shedDoor[1] + 20], dir: 2, kind: 'press', label: 'to climb up', badge: [161, 60], side: 'n'}]};
function port47Arrive() { go({to: 'cellar47', at: A.cellar47.entry, dir: 0}); }
// ep 19 (k46) ends in its own port cellar, cel46: its stair door opens onto the goods shed yard (same place the cellar47 ladder comes up)
if (typeof CEL46 !== 'undefined') CEL46.up = function () { if (!pre47()) return; card32('You sit on the top step with the stripe of daylight across your boots. It goes orange. Then pink. Then purple. Then it\'s gone, and somebody up there lights a lamp.', () => { hour = Math.max(hour, 19.2); E47().cel = 1; __scape.setScene('wild', P47.shedDoor[0], P47.shedDoor[1] + 20, 2); placeCompanions(true); }, () => questSync()); };
INTERACT.cellar47.push({x: 60, y: 90, r: 20, label: 'to look', badge: [52, 40], act() { say2([['boy', 'The tunnel, back the way you came. All that dark goes on down there without you.']]); }});
// ---- the people -----------------------------------------------------------------------------------------------------------------------
Object.assign(ROLES, {boss47: 'Crew boss', door47: 'Doorman', unl47: 'Hauler', cook47: 'Cook', hav47a: 'Haven man', hav47b: 'Haven woman', clerk47: 'Ferry clerk', hand47: 'Ferry hand', mend47: 'Net mender', kid47: 'The kid'});
const boss47 = npc17('boss47', 'wild', P47.boss[0], P47.boss[1], 1, true, () => pre47() && !!E47().door, f => bossTalk47(f)); boss47.sheet36 = true; boss47.row = 1;
const door47 = npc17('door47', 'wild', P47.door[0], P47.door[1], 2, true, () => pre47(), f => doorTalk47(f), {face: -1});
const unl47 = npc32('unl47', 'wild', P47.unl[0], P47.unl[1], 3, () => pre47(), f => unlTalk47(f), {face: -1});
const cook47 = npc32('cook47', 'wild', P47.fire[0] + 18, P47.fire[1] - 2, 4, () => pre47(), f => cookTalk47(f), {face: -1});
const havA47 = npc17('hav47a', 'wild', P47.couple[0][0], P47.couple[0][1], 3, true, () => pre47() && !done47(), f => havTalk47(f));
const havB47 = npc17('hav47b', 'wild', P47.couple[1][0], P47.couple[1][1], 8, true, () => pre47() && !done47(), f => havTalk47(f));
const clerk47 = npc17('clerk47', 'wild', P47.clerk[0], P47.clerk[1], 9, false, () => pre47(), f => clerkTalk47(f), {face: -1});
const hand47 = npc32('hand47', 'wild', P47.hand[0], P47.hand[1], 0, () => pre47(), f => handTalk47(f), {r: 30, face: -1});
const mend47 = npc32('mend47', 'wild', P47.mend[0], P47.mend[1], 2, () => pre47(), f => say2([['mend47', ['Nobody here\'s from here. That\'s the whole charm.', 'Mark on your hand. Overpass lot. They\'re all right. They pay.', 'Ferry\'s the only thing in this town that keeps a list.', '(She bites a knot off.) Tide turns at night.'][f.line++ % 4]]]));
for (const [id, f] of [['boss47', boss47], ['door47', door47], ['unl47', unl47], ['cook47', cook47], ['hav47a', havA47], ['hav47b', havB47], ['clerk47', clerk47], ['hand47', hand47], ['mend47', mend47]]) SPK[id] = () => [f.x, f.y, f.y - 31];
SPK.kid47 = () => { const k = KID47.at(); return [k[0], k[1], k[1] - (E47().out ? 22 : 14)]; };
// the boss isn't under the overpass any more: she's here
{ const w0 = boss24.when; boss24.when = () => !pre47() && (!w0 || w0()); }
// ---- the kid: in the rope; out of it once it's dark enough; at his side after that -------------------------------------------------
const KID47 = {at() { const e = E47(); if (e.board) return [P47.deck[0] - 14, P47.deck[1] + 4]; if (!e.out) return P47.coil;
  const J = P47.jetty; if (scene === 'wild' && hero.x > J.x0 - 2 && hero.x < J.x1 + 2 && hero.y > J.y0 && hero.y < J.y1) return [Math.max(J.x0 + 5, Math.min(J.x1 - 5, hero.x + 6)), Math.min(J.y1 - 2, hero.y + 12)];   // on the jetty she keeps to the planks
  return [hero.x + (hero.dir === 2 ? 12 : -12), hero.y + 3]; }};
// ---- beats -------------------------------------------------------------------------------------------------------------------------
const tick47 = h => { hour = Math.max(hour, h); };
function up47() { const e = E47(); if (e.up) return; e.up = 1; tick47(19.6);
  say2([['boy', 'Up into a shed full of crates, and a man with a crate on his shoulder.'], ['unl47', '...'],
    ['boy', 'He looks at your hand. At the chalk.'], ['unl47', 'Overpass mark. Go on through.'], ['unl47', 'Water\'s at the bottom of the hill. Everything here ends up there sooner or later.'],
    ...W47('Nobody\'s even going to ask?'), ['unl47', 'Ask what?']], () => { questSync(); saveGame('port-up'); }); }
function unlTalk47(f) { if (!E47().up) return up47(); say2([['unl47', ['Tunnel lot bring it up. We bring it down. Boat takes it away.', 'Haven folk pay double for everything here. You don\'t pay.', 'Third rung on that ladder\'s a liar.'][f.line++ % 3]]]); }
function havTalk47(f) { const e = E47();
  if (!e.door) return say2([['hav47a', ['We\'ve been here since noon. We\'ve got coin. Good coin.', 'He won\'t even look at our papers.'][f.line++ % 2]], ['hav47b', 'We\'re from the haven. We\'re not from round here.']]);
  say2([['hav47b', ['He\'s a child. He\'s an outlander child.', 'Since noon. Since noon!'][f.line++ % 2]], ['hav47a', '(He holds his papers a little tighter, like they might be the trouble.)']]); }
function doorTalk47(f) { const e = E47();
  if (e.door) return say2([['door47', ['She\'s out.', 'Haven shoes. You can always tell.', 'Rule three. She\'s never forgotten one.'][f.line++ % 3]]]);
  say2([['door47', 'Shut.'], ['hav47a', 'That\'s what he\'s been saying since noon.'], ['boy', 'The doorman looks down. At your hand. At the chalk.'],
    ['door47', '...Overpass.'], ['boy', 'He knocks on the door, twice. Doesn\'t take his eyes off the haven man while he does it.'],
    ['hav47b', 'He\'s a child! He hasn\'t even got shoes that match!'], ['door47', 'Yeah.'],
    ['boy', 'The door opens. Somebody comes out onto the step wiping her hands. Oxblood coat. A pry-bar through her belt.']],
    () => { e.door = 1; door47.x = P47.door[0] + 18; tick47(20); questSync(); saveGame('port-door'); setTimeout(() => { if (!convo && !cut) bossTalk47(boss47); }, 300); }); }
function bossTalk47(f) { const e = E47();
  if (!e.boss) return say2([['boss47', 'Well. The one who kept his name.'], ['ranger', 'Evening.'], ['boss47', 'And you. Still not dead. Still not a haven man.'],
    ['boss47', 'Thought you\'d come through here. Everyone does, in the end.'], ['boy', 'She takes your hand and turns it over. The chalk cross is still there, plain as the night she put it on.'],
    ['boss47', 'Rule three.'], ['boy', 'What do you want?'],
    ['boss47', 'There\'s a kid on the hard. Down by the crates, in the rope.'], ['boss47', 'Her people went over last winter. She didn\'t make the boat.'],
    ['boss47', 'That boat keeps a list. She\'s not on it. Somebody has to say she\'s theirs.'], ['boss47', 'Somebody with a mark on him.'],
    ...(hasW47() ? [['witch', 'And if he says no?'], ['boss47', 'Then he says no. Rule three\'s not a threat, love. It\'s a rule.']] : []),
    ['boy', 'She lets go of your hand.']], () => { e.boss = 1; tick47(20.3); questSync(); saveGame('port-debt'); });
  if (e.vouch && !e.sq) return square47();
  if (e.sq) return say2([['boss47', ['Square.', 'You\'ll be back through. Everyone is.', 'Don\'t go making a habit of being owed things. It\'s a lot of chalk.'][f.line++ % 3]]]);
  say2([['boss47', ['Kids are good at rope. You\'d know.', 'She\'s been in there since the morning boat. She\'s good at it.', 'I don\'t ask names. You know that.'][f.line++ % 3]]]); }
function coil47() { const e = E47();
  if (!e.boss) return say2([['boy', 'A coil of rope as high as your chest. In the middle of it, two eyes.'], ['boy', 'They shut, very slowly, like that makes them gone.']]);
  if (!e.kid) return say2([['boy', 'A coil of rope as high as your chest. In the middle of it, two eyes.'], ['boy', 'Knees up. Still as anything. So the rope won\'t creak.'],
    ['boy', 'You know exactly how long a person can sit like that.'], ['kid47', '...Are you the one with the cross?'], ['boy', 'You hold up your hand.'],
    ['kid47', 'She said you\'d have one. She said you wouldn\'t be big.'], ['kid47', 'I\'m not coming out till it\'s dark. Proper dark.'],
    ['ranger', '...'], ['boy', 'The Ranger sits down on a crate and looks at the water, and not at her.']], () => { e.kid = 1; questSync(); saveGame('port-kid'); });
  if (!e.out) return say2([['boy', 'You sit down against the rope, back to the coil. Knees up.'], ['kid47', '...You do it too.'],
    ['boy', 'Lamps come on along the jetty, one at a time. The water goes black. Somebody on the boat drops a chain.'],
    ['kid47', 'Is it dark yet?'], ['boy', 'Nearly.'], ['boy', '...'], ['boy', 'Now.'],
    ['boy', 'She climbs out like a cat out of a box, all elbows, and takes hold of your sleeve, and doesn\'t let go of it.'], ...W47('Oh, good. Another one.')],
    () => { e.out = 1; tick47(21); questSync(); saveGame('port-out'); }); }
INTERACT.wild.push({x: P47.coil[0], y: P47.coil[1] + 6, r: 20, label: () => E47().kid && !E47().out ? 'to sit' : 'to look', badge: [P47.coil[0], P47.coil[1] - 30], when: () => on47() && !E47().out, act: coil47});
function clerkTalk47(f) { const e = E47();
  if (!e.out) return say2([['clerk47', ['Papers.', 'Kept by the city over the water. Their list. Their boat.', 'Everything else in this town is a favour. This isn\'t.'][f.line++ % 3]]]);
  if (e.vouch) return say2([['clerk47', ['Next.', 'Tide\'s at eleven.'][f.line++ % 2]]]);
  if (false47()) return say2([['clerk47', 'Papers.'], ['boy', 'You hand them over. A name across the top that still isn\'t yours.'], ['clerk47', 'And her?'],
    ['boy', 'She\'s behind you, holding your sleeve, so only one eye shows.'], ['boy', 'She\'s with me.'], ['clerk47', 'Name?'],
    ['boy', 'You give the name off the papers. It comes out easier than it should.'], ['boy', 'My sister.'],
    ['clerk47', '(He writes it down twice. Once for you. Once for her.)'], ['clerk47', 'Deck, the both of you. Next.'],
    ...W47('That\'s two of you with that name now.'), ['kid47', '...Is that my name now?'], ['boy', 'No. It\'s not mine either.']],
    () => { e.vouch = 1; e.kidAt = 'deck'; tick47(21.6); questSync(); saveGame('port-vouch'); });
  say2([['clerk47', 'Papers.'], ['boy', 'Nothing to hand over.'], ['clerk47', 'Then you\'re cargo. Cargo\'s not mine. Cargo\'s the hand\'s.'], ['clerk47', 'Her too, by the look of her.']], () => { e.cargo = 1; questSync(); }); }
function handTalk47(f) { const e = E47();
  if (e.vouch) return say2([['hand47', ['Tide\'s at eleven.', 'Boat moves. Jetty doesn\'t. Every time, somebody\'s surprised.'][f.line++ % 2]]]);
  if (!e.out || false47() || !e.cargo) return say2([['hand47', ['Clerk\'s got the pen. I\'ve got the hatch.', 'Ferry\'s got two lists. His, and what goes in the hold.'][f.line++ % 2]]]);
  const arrow = items.has('arrow33');
  say2([['hand47', 'Cargo. Two of you, and the big one. Below, no window.'], ['hand47', 'And a small crate I haven\'t been paid for.'], ['kid47', '(She lets go of your sleeve, and then grabs it again.)'],
    ['hand47', 'What have you got?'],
    ...(arrow ? [['boy', 'Nothing. Then the arrow, out of your pack. Grey shaft. The feathers gone soft.'], ['hand47', '(He turns it over. Runs a thumb along the fletching.) Somebody made this properly.'],
      ['ranger', '...'], ['boy', 'You hold on to it a second longer than you meant to.'], ['boy', 'Then you let go.'],
      ['hand47', 'It\'ll do.'], ['boy', 'He slides it up into the rafters over the wheel, between the charts. It sits there like it\'s always been there.'],
      ['ranger', '(He looks at the kid, not at you.) Below, then. All of us.']]
      : [['boy', 'You turn out your pockets. The last of your coins.'], ['hand47', 'It\'ll do.']])],
    () => { if (arrow) items.delete('arrow33'); else { inv.coins = 0; coinSync(true); } e.vouch = 1; e.kidAt = 'hold'; e.gave = arrow ? 'arrow' : 'coins'; tick47(21.6); questSync(); saveGame('port-vouch'); }); }
function square47() { const e = E47(), s = S17(); if (e.sq) return;
  say2([['boss47', 'Done, is it.'], ['boy', 'She spits on her thumb and rubs the chalk off the back of your hand.'], ['boy', 'It comes off for her. It always would have.'],
    ['boss47', 'Square.'], ['kid47', '(Very quiet.) Ta.'], ['boss47', 'Don\'t thank me, pet. I only rub things off.']], () => { e.sq = 1; s.debt24 = 2; tick47(22); questSync(); saveGame('port-square'); }); }
// once it's vouched, the boss walks down to the jetty foot to see it done
const BOSS47_JETTY = [P47.jetty.x0 - 16, 3562];
// ---- the ferry leaves at night -------------------------------------------------------------------------------------------------------
function board47() { const e = E47(), s = S17();
  runCut([{at: 0, fn: () => { talkClose(); document.body.classList.add('carding'); }}, {at: 0, dur: 1.2, during: k => { cardDim = k; }},
    {at: 1.4, fn: () => { cardText = e.kidAt === 'deck' ? 'Up the gangplank, all of you, the kid in the middle. Nobody asks again.' : 'Down the hatch with the crates, all of you, the kid in the middle. No window.'; }},
    {at: 5.6, fn: () => { cardText = ''; e.board = 1; hour = 23.2; hero.x = P47.deck[0]; hero.y = P47.deck[1]; hero.dir = 0;
      party.forEach((p, i) => { p.x = P47.deck[0] + 18 + i * 16; p.y = P47.deck[1] + 2; });
      s.e47 = Object.assign(E47(), {done: 1, papers: s.papers || 'cargo', kidOn: e.kidAt}); s.lastRest = {sc: 'wild', x: P47.deck[0], y: P47.deck[1]}; }},
    {at: 6, dur: 1.4, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: 7.6, fn: () => { cardDim = 0; document.body.classList.remove('carding'); questSync(); saveGame('port-ferry');
      say2([['hand47', 'Lines off.'], ['boy', 'The jetty lamps. The favour house, and the chalk on its wall. The ferry leaves at night.']]); }}]); }
INTERACT.wild.push({x: P47.plank[0] - 6, y: P47.plank[1], r: 18, label: 'to go aboard', badge: [P47.plank[0], P47.plank[1] - 34], when: () => on47() && !!E47().sq, act: board47});
// ---- looks ---------------------------------------------------------------------------------------------------------------------------
INTERACT.wild.push({x: P47.fav[0] - 26, y: P47.fav[1] + 8, r: 16, label: 'to look', badge: [P47.fav[0] - 26, P47.fav[1] - 40], when: pre47, act() {
  say2([['boy', E47().sq ? 'The wall of chalk. Somewhere in there, a cross for you, rubbed out now. You can\'t tell which.' : 'The front wall is chalked with crosses, hundreds of them. Some rubbed out. Some fresh.']]); }});
INTERACT.wild.push({x: P47.booth[0] + 14, y: P47.booth[1] + 4, r: 14, label: 'to read', badge: [P47.booth[0], P47.booth[1] - 56], when: pre47, act() {
  say2([['boy', '"FERRY. Kept by the city over the water. Papers at the window."'], ['boy', 'The only paint in town.']]); }});
INTERACT.wild.push({x: P47.fire[0] - 4, y: P47.fire[1] + 6, r: 14, label: 'to eat', badge: [P47.fire[0], P47.fire[1] - 26], when: () => pre47() && !E47().ate, act() { const e = E47();
  say2([['cook47', 'Mark like that, you don\'t pay at my fire.'], ['boy', 'Fish stew, from a pot older than the town. She gives the Ranger two bowls without asking.'], ['cook47', 'Haven money\'s double. Haven money\'s always double.']],
    () => { e.ate = 1; hearts = HMAX; saveGame('port-eat'); }); }});
function cookTalk47(f) { say2([['cook47', ['Fire\'s for anyone. Stew\'s for anyone with a mark or a coin.', 'Tunnel lot come up starving. Boat lot go off green. I feed the bit in between.', 'Nets dry upwind of me, or they come out stew.'][f.line++ % 3]]]); }
// no camping in the middle of the port (the cook's fire is the fire here)
{ const q = INTERACT.wild.find(q => q.label === 'to make camp'); if (q) { const w0 = q.when; q.when = function () { return (!w0 || w0.apply(this, arguments)) && !(pre47() && port47() && Math.hypot(hero.x - 5300, hero.y - 3500) < 320); }; } }
// ---- quest line ------------------------------------------------------------------------------------------------------------------------
{ const qt0 = questText; questText = function () { const r = qt0(); if (!story.s17 || !pre47()) return r; const e = E47(); if (S17().e48) return r;
  if (done47()) return 'The ferry. Night, and the tide turning.';
  if (e.sq) return 'Square. The ferry at the end of the jetty.';
  if (e.vouch) return 'The kid\'s on a list. The chalk\'s still on your hand.';
  if (e.out) return false47() ? 'A kid holding your sleeve. Papers in your pocket with somebody else\'s name.' : 'A kid holding your sleeve. Nothing in your pocket a boat wants.';
  if (e.kid) return 'Two eyes in a coil of rope. Waiting for proper dark.';
  if (e.boss) return 'Rule three. A kid in the rope on the hard.';
  if (e.up) return 'A port where nobody asks. The chalk still on your hand.';
  return 'Under the port. A ladder, and lamplight at the top.'; }; }
// ---- hooks -----------------------------------------------------------------------------------------------------------------------------
// clear the wild dressing off the town's footprint (rocks, bushes, tall grass) so nothing grows through a floor
{ const wa = wlAdd; wlAdd = function (k, x, y, o) { if (x > 5080 && x < 5480 && y > 3380 && y < 3580) return null; return wa(k, x, y, o); }; }
const FOOT47 = [];
const foot47 = (x, y, w, h) => FOOT47.push([x - w / 2, y - h, x + w / 2, y]);
foot47(P47.cook[0], P47.cook[1], 52, 18); foot47(P47.store[0], P47.store[1], 58, 18); foot47(P47.fav[0], P47.fav[1], 80, 20);
foot47(P47.shed[0] - 33, P47.shed[1], 30, 20); foot47(P47.shed[0] + 33, P47.shed[1], 30, 20); foot47(P47.shed[0], P47.shed[1] - 12, 96, 10);
foot47(P47.booth[0], P47.booth[1], 30, 8); for (const [x, y] of P47.crates) foot47(x, y, 24, 7); for (const [x, y] of P47.dinghy) foot47(x, y, 38, 6);
foot47(P47.nets[0], P47.nets[1], 38, 4); foot47(P47.coil[0], P47.coil[1], 26, 8); foot47(P47.fire[0], P47.fire[1], 18, 5);
{ const wb = wlBlock; wlBlock = function (x, y) {
    if (scene === 'wild' && story.s17 && pre47() && x > 5080 && x < 5480 && y > 3360 && y < 3760) {
      const J = P47.jetty, F = P47.ferry;
      if (x > J.x0 && x < J.x1 && y > J.y0 && y < J.y1) return false;                                          // the jetty, out over the water
      if ((E47().sq || E47().board) && x > F.x0 && x < F.x1 - 10 && y > F.y0 + 6 && y < F.y1 - 2) return false;  // the deck
      if (E47().sq && x >= J.x1 - 1 && x <= F.x0 + 6 && y > P47.plank[1] - 5 && y < P47.plank[1] + 5) return false;   // the gangplank, laid once it's square
      for (const r of FOOT47) if (x > r[0] && x < r[2] && y > r[1] && y < r[3]) return true; }
    return wb(x, y); }; }
function jetty47Draw() { const J = P47.jetty, n = chNight(), dk = c => n > .2 ? nDim25(c, n) : c;
  for (let y = J.y0 + 8; y < J.y1 + 4; y += 26) { g.fillStyle = dk('#2a1e18'); g.fillRect(J.x0 - 1, y, 3, 10); g.fillRect(J.x1 - 2, y, 3, 10); }
  for (let y = J.y0; y < J.y1; y += 3) { const k = (y / 3) | 0; g.fillStyle = dk(k % 5 === 0 ? '#7a5838' : k % 2 ? '#9a7450' : '#a88258'); g.fillRect(J.x0, y, J.x1 - J.x0, 2); g.fillStyle = dk('#5a4030'); g.fillRect(J.x0, y + 2, J.x1 - J.x0, 1); }
  g.fillStyle = dk('#c8a070'); g.fillRect(J.x0, J.y0, 1, J.y1 - J.y0); g.fillStyle = dk('#4a3226'); g.fillRect(J.x1 - 1, J.y0, 1, J.y1 - J.y0);
  if (E47().sq || E47().board) { g.fillStyle = dk('#8a6a48'); g.fillRect(J.x1, P47.plank[1] - 4, P47.ferry.x0 - J.x1 + 6, 7); g.fillStyle = dk('#5a4030'); g.fillRect(J.x1, P47.plank[1] + 2, P47.ferry.x0 - J.x1 + 6, 1); } }
function ferry47Draw(front) { const F = P47.ferry, y = F.y1 + 18 + Math.round(Math.sin(performance.now() / 900) * .6);
  if (front) spr47('ferry', F.x0, y, true, 46, 66); else { spr47('ferry', F.x0, y, true, 0, 46); const n = chNight(); if (n > .4) { g.save(); g.globalCompositeOperation = 'lighter'; glow(F.x0 + 61, y - 61, 30, 'rgba(255,200,120,A)', .35 * n); g.restore(); } } }
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !story.s17 || !pre47()) return;
    if (Math.abs(hero.x - 5300) > 700 || Math.abs(hero.y - 3560) > 520) return;
    const e = E47(), P = (name, x, y, hw = 20, hh = 40) => items_.push({x, y, hw, hh, d: () => spr47(name, x, y)});
    items_.push({x: P47.jetty.x0 + 10, y: P47.jetty.y0 - 4, hw: 14, hh: 10, d: jetty47Draw});
    items_.push({x: P47.ferry.x0 + 50, y: P47.ferry.y0 + 4, hw: 60, hh: 70, d: () => ferry47Draw(false)});
    items_.push({x: P47.ferry.x0 + 50, y: P47.ferry.y1 + 6, hw: 60, hh: 26, d: () => ferry47Draw(true)});
    P('shed', P47.shed[0], P47.shed[1], 50, 66); P('fav', P47.fav[0], P47.fav[1], 44, 62); P('store', P47.store[0], P47.store[1], 32, 58); P('cook', P47.cook[0], P47.cook[1], 30, 58);
    P('booth', P47.booth[0], P47.booth[1], 18, 52); P('nets', P47.nets[0], P47.nets[1], 20, 26); P('pot', P47.fire[0], P47.fire[1], 12, 18);
    for (const [x, y] of P47.crates) P('crates', x, y, 14, 22); for (const [x, y] of P47.dinghy) P('dinghy', x, y, 20, 14);
    for (const [x, y] of P47.lamps) P('lamppost', x, y, 6, 34);
    P(e.out ? 'coil' : 'coilkid', P47.coil[0], P47.coil[1], 16, 22);
    if (e.out) { const [x, y] = KID47.at(); P('kid', x, y, 8, 22); }
    if (e.vouch && !e.sq) { boss47.x = BOSS47_JETTY[0]; boss47.y = BOSS47_JETTY[1]; } else if (!e.vouch) { boss47.x = P47.boss[0]; boss47.y = P47.boss[1]; }
    if (e.door) door47.x = P47.door[0] + 18; }; }
{ const nl = n18Lights; n18Lights = function () { const L = nl(); if (!story.s17 || !pre47() || chNight() < .3) return L;
    for (const [x, y] of P47.lamps) L.push([x, y - 30, 46, .9]); L.push([P47.fire[0], P47.fire[1] - 6, 70, 1], [P47.booth[0], P47.booth[1] - 22, 40, .8], [P47.fav[0] + 28, P47.fav[1] - 24, 40, .7], [P47.shed[0], P47.shed[1] - 20, 36, .6], [P47.ferry.x0 + 61, P47.ferry.y1 - 40, 50, .8]); return L; }; }
// followers at the port always stand on walkable ground: on the jetty they keep to the planks, anywhere else they're snapped out of walls/water
function snap47() { if (scene !== 'wild' || Math.abs(hero.x - 5300) > 400 || Math.abs(hero.y - 3560) > 300) return; const J = P47.jetty;
  const onJ = (x, y) => x > J.x0 - 2 && x < J.x1 + 2 && y > J.y0 - 4 && y < J.y1;
  for (const p of party) { if (p.fadeIn !== undefined && p.wait > 0 && Math.hypot(p.x - hero.x, p.y - hero.y) < 2) continue;
    if (onJ(hero.x, hero.y) && p.y > J.y0 - 4 && p.y < J.y1 && !(p.x > P47.ferry.x0 && (E47().sq || E47().board))) p.x = Math.max(J.x0 + 5, Math.min(J.x1 - 5, p.x));
    if (!free(p.x, p.y)) { const [x, y] = free27Near(p.x, p.y); p.x = x; p.y = y; if ('tx' in p) { p.tx = x; p.ty = y; } } } }
{ const sa = story13After; let q47 = ''; story13After = function (dt) { sa(dt); if (!story.s17 || !pre47()) return; try { snap47(); } catch (e) {}
    if (on47() && scene === 'cellar47' && !E47().cel && !cut && !convo) { E47().cel = 1; say2([['boy', 'The tunnel ends in a cellar. Crates. Damp. A ladder going up to a square of lamplight.'], ['ranger', 'That\'s the sea, that is.']]); }
    if (on47() && scene === 'wild' && !E47().up && port47() && !cut && !convo) up47();
    if (on47() && E47().vouch && !E47().sq && scene === 'wild' && Math.hypot(hero.x - BOSS47_JETTY[0], hero.y - BOSS47_JETTY[1]) < 40 && !cut && !convo) square47();
    if (on47() && hour > 22.6 && !E47().sq) hour = 22.6;                       // the tide waits for the favour (the clock holds short of the sailing)
    const k = JSON.stringify([E47(), S17().debt24]); if (k !== q47) { q47 = k; questSync && questSync(); } }; }
{ const r = v17Region; v17Region = function (x, y) { if (story.s17 && pre47() && x > 5060 && x < 5500 && y > 3360 && y < 3780) return 'The port'; return r(x, y); }; }
window.__k47 = {ev: s => eval(s)};
