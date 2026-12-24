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
  lamps: [[5286, 3540], [5286, 3742], [5282, 3498], [5398, 3494]], boss: [5236, 3498], door: [5262, 3500], couple: [[5206, 3524], [5186, 3512]],
  hand: [5322, 3706], clerk: [5322, 3560], mend: [5448, 3544], unl: [5330, 3438], deck: [5350, 3720]};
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
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c) continue; c1.fillStyle = c; c1.fillRect(x, y, 1, 1); const lc = c === '#5a7898' ? '#ffd884' : c === '#486480' ? '#ffb84a' : c; if (lc === '#ffd884' || lc === '#ffb84a') { c2.fillStyle = lc; c2.fillRect(x, y, 1, 1); ng++; } }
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
  // ==== port v2: redrawn from the pins. n02 canal town (lilac stone, teal and brick-red roofs, 2-3 storeys wall to wall), n44 lantern
  // pier (red-orange planks, cross-arm lantern, string of lights, lit boats), n55 harbour ship (curved hull, raised stern, full rig), n75 stilt house
  const GL = '#5a7898', GL2 = '#486480', OL = '#2a2026';
  const R7 = s => { let r = s; return () => (r = (r * 9301 + 49297) % 233280) / 233280; };
  const hsh = (x, y, s) => { let h = (x * 374761393 + y * 668265263 + s * 974634217) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  // a window: dark frame, glass (lit at night through gv), a mullion, a sill; optional shutters and a flower box
  const pane = (S, x, y, w, h, o = {}) => { S.rect(x - 1, y - 1, w + 2, h + 2, '#2a2026'); S.rect(x, y, w, h, (i, j) => j === 0 ? GL2 : GL);
    S.rect(x + (w >> 1), y, 1, h, '#3a2a22'); if (h > 6) S.rect(x, y + (h >> 1), w, 1, '#3a2a22'); S.rect(x - 1, y + h + 1, w + 2, 1, '#c8bca0');
    if (o.arch) { S.rect(x, y - 2, w, 1, '#2a2026'); S.rect(x + 1, y - 1, w - 2, 1, GL2); }
    if (o.sh) { S.rect(x - 4, y - 1, 3, h + 2, (i, j) => j % 2 ? o.sh[0] : o.sh[1]); S.rect(x + w + 1, y - 1, 3, h + 2, (i, j) => j % 2 ? o.sh[0] : o.sh[1]); }
    if (o.box) { S.rect(x - 2, y + h + 2, w + 4, 3, (i, j) => j === 0 ? '#8a5a38' : '#5a3a26'); const F = ['#e85a6a', '#f4c040', '#e87aa8', '#f4f0e0'];
      for (let i = 0; i < w + 4; i++) { S.px(x - 2 + i, y + h + 1, i % 2 ? '#3e7a3e' : '#5a9a4a'); S.px(x - 2 + i, y + h, (i * 5 + x) % 3 ? '#4a8a46' : null); if ((i * 7 + x) % 3 === 0) S.px(x - 2 + i, y + h, F[(i + x) % 4]); }
      for (let i = 0; i < w + 4; i += 3) S.px(x - 2 + i, y + h + 5, '#3e7a3e'); } };
  // roof plane seen from above (n02): courses of tiles, staggered joints, a capped ridge, moss, a deep dark eave
  const roofP = (S, x, y, w, h, P, seed) => { S.rect(x, y, w, h, (i, j) => { if (j < 2) return j === 0 ? P[4] : P[3];
      const row = Math.floor((j - 2) / 4), r = (j - 2) % 4, off = (row % 2) * 4; if (i === 0) return P[0]; if (i === w - 1) return P[0];
      if (r === 3) return P[0]; if ((i + off) % 8 === 0) return P[0]; const v = hsh(Math.floor((i + off) / 8), row, seed); const shade = j > h * .7 ? 1 : 0;
      if (r === 0) return v < .2 ? P[4] : P[3 - shade]; return v < .12 ? P[1] : v > .9 ? P[3] : P[2 - shade]; });
    for (let k = 0; k < w * h / 140; k++) { const mx = x + 2 + hsh(k, 1, seed) * (w - 4) | 0, my = y + 4 + hsh(k, 2, seed) * (h - 6) | 0; S.px(mx, my, '#5a7a3a'); S.px(mx + 1, my, '#4a6a32'); }
    S.rect(x, y + h, w, 1, '#1a1216'); };
  const walls = (S, x, y, w, h, kind, P, seed) => {
    if (kind === 'brick') S.rect(x, y, w, h, (i, j) => j % 4 === 3 ? P[0] : ((i + (Math.floor(j / 4) % 2) * 4) % 8 === 0) ? P[0] : (hsh(Math.floor((i + (Math.floor(j / 4) % 2) * 4) / 8), j >> 2, seed) < .2 ? P[2] : hsh(i >> 3, j >> 2, seed + 1) > .85 ? P[3] || P[1] : P[1]));
    else if (kind === 'stone') S.rect(x, y, w, h, (i, j) => { const row = Math.floor(j / 6), r = j % 6, off = row % 2 ? 6 : 0; if (r === 5 || (i + off) % 12 === 0) return P[0]; const v = hsh(Math.floor((i + off) / 12), row, seed); return r === 0 ? P[2] : v < .25 ? P[3] : v > .8 ? P[2] : P[1]; });
    else if (kind === 'timber') S.rect(x, y, w, h, (i, j) => i % 5 === 4 ? P[0] : j === 0 ? P[3] : hsh(i / 5 | 0, j >> 3, seed) < .3 ? P[1] : (j * 7 + i) % 23 === 0 ? P[1] : P[2]);
    else S.rect(x, y, w, h, (i, j) => hsh(i >> 1, j >> 1, seed) < .05 ? P[0] : j > h - 10 && hsh(i, j, seed + 3) < .25 + (j - h + 10) * .04 ? P[0] : P[1]);
    if (kind === 'plaster') { S.rect(x, y, 2, h, '#5a3e2c'); S.rect(x + w - 2, y, 2, h, '#4a3226'); }
    S.rect(x, y, w, 3, (i, j) => j === 0 ? '#1a1216' : j === 1 ? '#2e2228' : P[0]);
    S.rect(x, y + h - 4, w, 4, (i, j) => j === 0 ? '#9a92a2' : (i % 8 === 7 ? '#3e3848' : j === 3 ? '#3e3848' : '#625a6e')); };
  const doorway = (S, x, y, w, h, col) => { S.rect(x - 1, y - 2, w + 2, h + 2, '#2a2026'); S.rect(x, y - 1, w, 1, '#8a8296'); S.rect(x, y, w, h, (i, j) => i === 0 ? col[0] : j < 1 ? '#1a1214' : (i % 3 === 0 ? col[0] : col[1]));
    S.px(x + w - 2, y + (h >> 1) + 1, '#e8c870'); S.rect(x - 2, y + h, w + 4, 2, (i, j) => j ? '#4e4858' : '#a8a0b0'); };
  const potPlant = (S, x, y, k) => { S.rect(x - 2, y - 3, 5, 4, (i, j) => j === 0 ? '#c87a50' : '#a85a38'); const L = k ? ['#3e7a3e', '#5a9a4a', '#7aba5a'] : ['#2e6a4a', '#4a8a5a', '#6aaa6a'];
    S.ell(x + .5, y - 6, 4, 4, (px, py) => ((px + py) % 3 === 0) ? L[0] : py < y - 7 ? L[2] : L[1]); if (k === 2) { S.px(x - 1, y - 8, '#e85a6a'); S.px(x + 2, y - 6, '#f4c040'); S.px(x, y - 4, '#e85a6a'); } };
  const hangSign = (S, x, y, c, glyph) => { S.rect(x, y, 9, 1, '#24242c'); S.rect(x + 1, y + 1, 1, 2, '#24242c'); S.rect(x + 7, y + 1, 1, 2, '#24242c'); S.rect(x, y + 3, 9, 7, '#3a2a22'); S.rect(x + 1, y + 4, 7, 5, c); glyph && glyph(x + 1, y + 4); };
  // a house (n02): storeys of wall, a big roof plane with eaves, dormers and chimneys, an optional side wall for depth
  const ROOF = {teal: ['#102a28', '#1a443e', '#245a50', '#30705e', '#4e9078'], red: ['#3a1410', '#5e1e18', '#7e2c22', '#9c3e2c', '#bc5c42'], slate: ['#1e2430', '#2c3444', '#3a4458', '#4c586e', '#6a7890'], terra: ['#4a1c10', '#7a3218', '#9a4422', '#b45a30', '#d07a4a']};
  const WALL = {stone: ['#2e2838', '#544c60', '#625a6e', '#4a4456'], lilac: ['#3a3446', '#6a6278', '#7a7288', '#5e566c'], brick: ['#4a2420', '#7a3a2e', '#924a38', '#6a3428'], cream: ['#8a7a60', '#d8c8a4'], pink: ['#8a5a5a', '#d49890'], ochre: ['#8a6a38', '#d4b068'], timber: ['#2e2018', '#4a3226', '#5a3e2c', '#7a5638']};
  const house = (name, W, o) => { const side = o.side || 0, ch = o.chim ? 10 : 0, dm = o.dorm ? 6 : 0, rh = o.rh || 26, wh = o.wh, H = ch + dm + rh + wh + 2; mk(name, W, H, (W - side) >> 1, H - 1, S => {
      const fw = W - side, wy = ch + dm + rh - 1, wk = o.wall, wp = WALL[o.wp || wk] || WALL.stone, kind = wk === 'lilac' ? 'stone' : wk === 'cream' || wk === 'pink' || wk === 'ochre' ? 'plaster' : wk;
      walls(S, 2, wy, fw - 4, wh + 2, kind, wp, W + rh);
      if (side) { S.rect(fw - 2, wy - 2, side + 1, wh + 4, (i, j) => j % 6 === 5 ? '#241e2c' : i === 0 ? '#3a3446' : hsh(i >> 2, j / 6 | 0, 5) < .3 ? '#38323f' : '#423a4c'); S.rect(fw - 2, wy + wh - 2, side + 1, 4, '#2e2838');
        S.poly([[fw - 3, ch + dm], [W, ch + dm + 6], [W, wy + 2], [fw - 3, wy]], (x, y) => (y - x) % 4 === 0 ? ROOF[o.roof][0] : ROOF[o.roof][1]); }
      for (let s = 1; s < (o.st || 2); s++) { const sy = wy + Math.round(wh * s / (o.st || 2)); S.rect(2, sy, fw - 4, 2, (i, j) => j ? '#3a3446' : '#9a92a2'); }
      roofP(S, 0, ch + dm, fw, rh, ROOF[o.roof], W + 7);
      S.rect(2, wy, fw - 4, 2, (i, j) => j ? '#2a2230' : '#1a1216');
      if (o.dorm) for (const dx of o.dorm) { S.rect(dx, ch, 12, 10, (i, j) => j < 3 ? ROOF[o.roof][3] : i === 0 || i === 11 ? '#2a2026' : '#e8e0d0'); S.rect(dx + 2, ch + 4, 8, 6, (i, j) => j ? GL : GL2); S.rect(dx + 6, ch + 4, 1, 6, '#3a2a22'); S.rect(dx - 1, ch - 1, 14, 2, ROOF[o.roof][4]); }
      if (o.chim) for (const cx of [].concat(o.chim)) { S.rect(cx, 1, 7, ch + dm + 6, (i, j) => j === 0 ? '#9a8e88' : j % 3 === 2 ? '#4a3a34' : i < 2 ? '#8a6a5a' : '#6a4a40'); S.rect(cx - 1, 0, 9, 2, '#3a3036'); S.rect(cx + 2, 0, 3, 1, '#120e10'); }
      o.dec && o.dec(S, wy, H, fw); }); };
  // ---- the goods shed: long timber warehouse, slate roof with a loft door and hoist, the doors rolled open on a dark mouth
  house('shed', 104, {rh: 28, wh: 38, roof: 'slate', wall: 'timber', side: 6, dec(S, wy, H) {
    S.rect(40, 6, 20, 14, (i, j) => j < 2 ? '#7a5638' : '#3a2a22'); S.rect(42, 9, 16, 11, '#1a1214'); S.rect(43, 10, 14, 1, '#4a3226');
    S.rect(48, 0, 4, 7, '#6a4832'); S.rect(44, 0, 22, 2, '#8a6040'); S.rect(63, 2, 1, 14, '#c8b48a'); S.rect(62, 16, 3, 2, '#5a5a62');
    const dy = wy + 8; S.rect(32, dy, 36, H - 1 - dy, (i, j) => j < 2 ? '#0e0a0e' : '#140f14'); S.rect(31, dy - 2, 38, 2, '#6a4832');
    S.rect(36, H - 17, 11, 15, (i, j) => j === 0 ? '#a87a50' : i % 5 === 0 ? '#4a3226' : '#6a4832'); S.rect(52, H - 13, 10, 11, (i, j) => j === 0 ? '#8a6040' : '#4a3226');
    S.rect(45, dy + 3, 6, 2, '#ffb84a'); S.rect(46, dy + 5, 4, 3, '#ffd884');
    for (const dx of [22, 68]) { S.rect(dx, dy - 1, 10, H - dy, (i, j) => i === 0 ? '#a87a50' : i % 3 === 0 ? '#5a3e2c' : '#8a6040'); S.line(dx + 1, dy + 1, dx + 8, H - 3, '#4a3226'); S.line(dx + 8, dy + 1, dx + 1, H - 3, '#4a3226'); }
    pane(S, 9, wy + 9, 8, 7, {}); pane(S, 84, wy + 9, 8, 7, {}); S.rect(40, wy + 2, 20, 5, '#c8b48a'); S.rect(41, wy + 3, 18, 3, '#a88a60'); S.rect(47, wy + 3, 6, 3, '#3a4a60'); } });
  // ---- the favour house: three storeys of dark stone on the canal wall, a deep red roof; the ground floor chalked with every debt in town
  house('fav', 88, {rh: 28, wh: 62, st: 3, chim: [10, 66], dorm: [24, 50], roof: 'red', wall: 'stone', dec(S, wy, H) {
    for (const x of [10, 38, 66]) { pane(S, x, wy + 6, 9, 9, {sh: ['#1e3a32', '#2e5a4a'], box: x !== 38, arch: true}); pane(S, x, wy + 26, 9, 8, {sh: ['#1e3a32', '#2e5a4a'], box: x === 38}); }
    doorway(S, 38, H - 22, 12, 19, ['#3a1e18', '#5a2a22']); S.rect(36, H - 26, 16, 3, '#6a6278');
    hangSign(S, 54, H - 34, '#a87a50', (x, y) => { S.line(x + 1, y, x + 5, y + 4, '#f0ecdc'); S.line(x + 5, y, x + 1, y + 4, '#f0ecdc'); });
    pane(S, 66, H - 19, 10, 8, {});
    // the chalk: neat rows of crosses and tallies, some rubbed out to a smear, a few fresh and bright
    const CH = ['#f2f0e2', '#d8d6cc'], RUB = '#6e6878'; let k = 0;
    for (let row = 0; row < 3; row++) for (let col = 0; col < 5; col++) { const X = 5 + col * 6, Y = H - 20 + row * 6; k++;
      if ((k * 7) % 5 === 0) { S.rect(X, Y + 1, 4, 2, RUB); S.px(X + 1, Y, RUB); continue; }
      const c = CH[k % 3 === 0 ? 1 : 0]; if (k % 4 === 1) { for (let t = 0; t < 4; t++) S.rect(X + t, Y, 1, 4, c); S.line(X - 1, Y + 3, X + 4, Y, c); } else { S.line(X, Y, X + 3, Y + 3, c); S.line(X + 3, Y, X, Y + 3, c); } }
    for (let col = 0; col < 2; col++) for (let row = 0; row < 2; row++) { const X = 53 + col * 6, Y = H - 18 + row * 6; if (col + row === 1) { S.line(X, Y, X + 3, Y + 3, CH[0]); S.line(X + 3, Y, X, Y + 3, CH[0]); } else S.rect(X, Y + 1, 4, 2, RUB); }
    potPlant(S, 32, H - 3, 1); potPlant(S, 56, H - 3, 2); } });
  // ---- the store (the fence): warm brick, a teal roof, a striped awning over the counter, goods out front
  house('store', 72, {rh: 26, wh: 44, roof: 'teal', wall: 'brick', chim: 54, dorm: [14], dec(S, wy, H) {
    pane(S, 10, wy + 5, 9, 8, {box: true}); pane(S, 46, wy + 5, 9, 8, {box: true});
    S.rect(6, H - 24, 32, 15, '#1e1618'); S.rect(7, H - 23, 30, 13, (i, j) => j < 2 ? GL2 : GL); S.rect(21, H - 23, 1, 13, '#3a2a22');
    S.poly([[3, H - 30], [41, H - 30], [43, H - 22], [1, H - 22]], (x, y) => y === H - 23 ? '#7a2e22' : Math.floor(x / 4) % 2 ? '#b8463a' : '#ece0c4');
    for (let i = 0; i < 11; i++) S.px(2 + i * 4, H - 21, i % 2 ? '#b8463a' : '#ece0c4');
    S.rect(3, H - 9, 38, 6, (i, j) => j === 0 ? '#c89a68' : '#6a4832'); const fr = ['#e85a3a', '#f4a030', '#7aba5a', '#e8c040']; for (let i = 0; i < 9; i++) S.ell(7 + i * 4, H - 10, 2, 1.6, fr[i % 4]);
    doorway(S, 50, H - 21, 11, 18, ['#1e3a32', '#2e5a4a']); hangSign(S, 61, H - 34, '#c8a878', (x, y) => { S.ell(x + 3.5, y + 2.5, 3, 1.2, '#5a7898'); S.px(x + 6, y + 1, '#5a7898'); S.px(x + 6, y + 3, '#5a7898'); }); } });
  // ---- the cook's house: cream plaster, terracotta roof, a smoking chimney, herbs at the door; sits right on the canal wall
  house('cook', 60, {rh: 26, wh: 44, roof: 'terra', wall: 'cream', chim: 42, dec(S, wy, H) {
    S.rect(30, wy, 2, H - wy - 4, '#5a3e2c'); pane(S, 9, wy + 6, 11, 8, {box: true}); pane(S, 40, wy + 6, 10, 8, {box: true}); pane(S, 9, H - 20, 11, 9, {sh: ['#2e4a7a', '#3e5e92']}); doorway(S, 38, H - 20, 11, 17, ['#4a3226', '#6a4832']);
    S.rect(34, H - 25, 18, 3, '#6a4832'); for (let i = 0; i < 5; i++) S.rect(35 + i * 4, H - 22, 2, 3 + (i % 2), i % 2 ? '#7aaa5a' : '#c8a040'); potPlant(S, 54, H - 3, 1); } });
  // ---- the rest of the town, shoulder to shoulder
  house('hA', 66, {rh: 26, wh: 46, roof: 'teal', wall: 'pink', side: 6, chim: 44, dec(S, wy, H) {
    pane(S, 8, wy + 6, 9, 8, {box: true}); pane(S, 38, wy + 6, 9, 8, {box: true}); pane(S, 8, H - 20, 9, 9, {sh: ['#2e4a7a', '#3e5e92']}); doorway(S, 25, H - 19, 10, 16, ['#2e4a7a', '#3e5e92']); potPlant(S, 21, H - 3, 2); potPlant(S, 40, H - 3, 0);
    hangSign(S, 44, H - 30, '#2e5a4a', (x, y) => { S.rect(x + 2, y + 1, 3, 3, '#e8c040'); }); } });
  house('hB', 48, {rh: 24, wh: 44, roof: 'red', wall: 'lilac', chim: 8, dec(S, wy, H) { pane(S, 8, wy + 6, 8, 8, {box: true}); pane(S, 30, wy + 6, 8, 8, {}); pane(S, 8, H - 19, 8, 8, {}); doorway(S, 28, H - 18, 10, 15, ['#5a2a22', '#7a3a2a']); } });
  house('hC', 62, {rh: 26, wh: 46, roof: 'red', wall: 'ochre', dorm: [24], dec(S, wy, H) { pane(S, 8, wy + 6, 9, 8, {sh: ['#2e4a7a', '#3e5e92'], box: true}); pane(S, 42, wy + 6, 9, 8, {sh: ['#2e4a7a', '#3e5e92'], box: true}); doorway(S, 26, H - 18, 10, 15, ['#3e6a4a', '#4e8a5a']); pane(S, 42, H - 18, 9, 8, {}); } });
  house('hD', 44, {rh: 24, wh: 64, st: 3, roof: 'teal', wall: 'lilac', chim: 30, dec(S, wy, H) { for (const yy of [6, 27]) { pane(S, 7, wy + yy, 8, 9, {arch: true, box: yy === 6}); pane(S, 27, wy + yy, 8, 9, {arch: true}); } doorway(S, 17, H - 18, 10, 15, ['#1e3a32', '#2e5a4a']); } });
  house('hE', 72, {rh: 28, wh: 46, roof: 'teal', wall: 'brick', chim: [12, 54], dorm: [30], dec(S, wy, H) { for (const x of [8, 30, 54]) pane(S, x, wy + 6, 9, 8, {box: x !== 30}); pane(S, 8, H - 19, 9, 8, {}); doorway(S, 32, H - 19, 10, 16, ['#5a2a22', '#7a3a2a']); pane(S, 54, H - 19, 9, 8, {}); } });
  house('hF', 52, {rh: 26, wh: 44, roof: 'red', wall: 'cream', side: 6, dec(S, wy, H) { pane(S, 8, wy + 6, 9, 8, {box: true}); pane(S, 8, H - 19, 9, 8, {sh: ['#7a2e22', '#a04030']}); doorway(S, 28, H - 18, 10, 15, ['#2e4a7a', '#3e5e92']); } });
  house('hG', 34, {rh: 22, wh: 62, st: 3, roof: 'red', wall: 'lilac', chim: 22, dec(S, wy, H) { pane(S, 10, wy + 6, 9, 8, {box: true}); pane(S, 10, wy + 26, 9, 8, {}); doorway(S, 11, H - 18, 10, 15, ['#3e6a4a', '#4e8a5a']); } });
  // a fish stall on the east wharf: posts, striped awning, crates of catch
  mk('stall', 42, 34, 21, 33, S => { for (const x of [2, 38]) S.rect(x, 8, 2, 25, '#4a3226'); S.poly([[0, 2], [42, 2], [42, 10], [0, 10]], (x, y) => y > 8 ? '#7a2e22' : Math.floor(x / 5) % 2 ? '#2e6a5a' : '#ece0c4');
    S.rect(3, 20, 36, 10, (i, j) => j === 0 ? '#c89a68' : j < 3 ? '#a87a50' : i % 9 === 0 ? '#4a3226' : '#6a4832'); for (let i = 0; i < 8; i++) S.ell(7 + i * 4, 20, 2, 1, i % 3 ? '#9ab0c0' : '#c8d8e0'); S.rect(6, 30, 8, 3, '#5a3e2c'); });
  // a market stall (n89): a shingled roof plane with moss on it, lanterns at the eave, a counter of fish and baskets, a string of little lights
  mk('mstall', 50, 44, 25, 43, S => { const RF = ['#2e2420', '#4a3a30', '#5e4a3c', '#74604e', '#8a7662'];
    for (const x of [3, 45]) S.rect(x, 16, 3, 27, (i) => i === 0 ? '#8a6040' : '#4a3226');
    S.poly([[0, 18], [50, 18], [46, 2], [4, 2]], (x, y) => { const r = (y - 2) >> 2, k = (y - 2) & 3, off = (r & 1) * 3; if (k === 3 || (x + off) % 6 === 0) return RF[0]; const v = hsh((x + off) / 6 | 0, r, 41); return k === 0 ? RF[4] : v < .3 ? RF[2] : RF[3]; });
    for (let k = 0; k < 6; k++) { const mx = 8 + k * 7, my = 5 + (k % 3) * 4; S.ell(mx, my, 3, 1.6, (x, y) => (x + y) % 3 ? '#4a7a3a' : '#6a9a4a'); }
    S.rect(0, 18, 50, 2, (i, j) => j ? '#1e1612' : '#a88a6a');
    S.rect(4, 30, 42, 11, (i, j) => j === 0 ? '#c89a68' : j < 3 ? '#a87a50' : i % 10 === 0 ? '#4a3226' : '#6a4832');
    for (let i = 0; i < 4; i++) { const bx = 6 + i * 10; S.rect(bx, 26, 8, 5, (ii, j) => j === 0 ? '#8a5a32' : '#a87038'); for (let f = 0; f < 3; f++) S.ell(bx + 1.5 + f * 2.5, 27, 1.4, .9, (i + f) % 2 ? '#a8c0cc' : '#d8e4e8'); }
    S.ell(40, 29, 3, 2, '#c8a040'); S.px(39, 28, '#e85a3a');
    for (const lx of [4, 46]) { S.rect(lx, 20, 1, 3, '#24242c'); S.rect(lx - 2, 23, 5, 5, '#24242c'); S.rect(lx - 1, 24, 3, 3, '#5a7898'); }
    for (let x = 6; x < 45; x += 4) S.px(x, 21 + Math.round(Math.sin((x - 6) / 39 * Math.PI) * 2), ['#e85a6a', '#f4c040', '#7aba5a', '#5aa8e8'][(x >> 2) % 4]);
    S.rect(2, 41, 46, 2, '#2a1c14'); });
  // fish crates stacked on the hard: slatted boxes, ice, silver fish, one tipped on its side
  mk('fishbox', 30, 20, 15, 19, S => { const B = (x, y, full) => { S.rect(x, y, 13, 8, (i, j) => j === 0 ? '#d8b07a' : (i === 0 || i === 12) ? '#6a4228' : j % 3 === 0 ? '#7a5030' : '#b08050');
      if (full) for (let f = 0; f < 4; f++) { S.ell(x + 2.5 + f * 2.6, y + 1, 1.6, 1, f % 2 ? '#b8ccd8' : '#e8f0f4'); S.px(x + 1 + f * 3, y + 1, '#5a6a7a'); } };
    B(1, 11, true); B(15, 11, true); B(8, 4, true); S.rect(8, 3, 13, 1, '#e8f0f4'); S.ell(25, 19, 3, 1, '#9ab0c0'); });
  // ---- props
  mk('barrel', 12, 15, 6, 14, S => { S.rect(1, 3, 10, 11, (i, j) => j === 2 || j === 8 ? '#3a3a40' : i < 2 ? '#c8905a' : i > 7 ? '#6a4228' : (i + j) % 5 === 0 ? '#8a5a32' : '#a06a3a'); S.ell(6, 3, 5, 2.5, '#8a5a32'); S.ell(6, 3, 3.5, 1.5, '#6a4228'); S.rect(2, 2, 8, 1, '#c8905a'); });
  mk('barrels', 30, 20, 15, 19, S => { const B = (x, y) => { S.rect(x + 1, y + 3, 10, 11, (i, j) => j === 2 || j === 8 ? '#3a3a40' : i < 2 ? '#c8905a' : i > 7 ? '#6a4228' : '#a06a3a'); S.ell(x + 6, y + 3, 5, 2.5, '#8a5a32'); S.ell(x + 6, y + 3, 3.5, 1.5, '#6a4228'); };
    B(9, 0); B(1, 5); B(16, 5); });
  mk('crates', 28, 18, 14, 17, S => { const C = (x, y, w, h) => { S.rect(x, y, w, h, (i, j) => j < 3 ? (j === 0 ? '#f0b068' : '#d89050') : (i === 0 || i === w - 1 || j === 3 || j === h - 1) ? '#8a4a24' : (i + j * 3) % 7 === 0 ? '#a8642e' : '#c07a3c');
      S.line(x + 1, y + 4, x + w - 2, y + h - 2, '#8a4a24'); S.line(x + w - 2, y + 4, x + 1, y + h - 2, '#8a4a24'); }; C(1, 5, 13, 12); C(14, 6, 13, 11); C(8, 0, 11, 7); });
  mk('rope', 16, 9, 8, 8, S => { for (let r = 0; r < 3; r++) S.ell(8, 5 - r, 7 - r * 1.6, 3.4 - r * .6, (x, y) => (x + y + r) % 3 === 0 ? '#8a6a40' : '#c8a46a'); S.ell(8, 3, 1.6, .8, '#4a3a28'); });
  mk('bollard', 8, 10, 4, 9, S => { S.rect(1, 3, 6, 6, (i, j) => i === 0 ? '#6a6a72' : i > 4 ? '#24242c' : '#3a3a44'); S.ell(4, 3, 3.4, 2, '#7a7a84'); S.ell(4, 3, 2, 1, '#9a9aa4'); S.rect(1, 8, 6, 1, '#2a2a30'); });
  mk('netpile', 22, 10, 11, 9, S => { S.ell(11, 6, 10, 4, (x, y) => (x + y) % 2 ? '#4a6a5a' : '#5a7a62'); S.ell(6, 5, 1.4, 1.2, '#e8a040'); S.ell(15, 6, 1.4, 1.2, '#e8a040'); });
  mk('pots', 26, 18, 13, 17, S => { const P = (x, y) => { S.rect(x, y, 10, 8, (i, j) => (i % 3 === 0 || j % 3 === 0) ? '#7a5a38' : j < 2 ? '#3a4a40' : '#24302a'); S.rect(x, y, 10, 1, '#a88050'); }; P(2, 9); P(14, 9); P(8, 1); S.ell(20, 4, 2, 1.5, '#e8a040'); });
  mk('shrub', 22, 24, 11, 23, S => { S.rect(2, 15, 18, 8, (i, j) => j === 0 ? '#a8a0b0' : j < 2 ? '#7a7288' : i % 6 === 5 ? '#3a3446' : '#5a526a');
    const L = ['#1e4a30', '#2e6a3e', '#4a8a4a', '#6aaa5a']; S.ell(11, 9, 10, 8, (x, y) => { const v = hsh(x, y, 3); return y < 6 && v < .5 ? L[3] : v < .15 ? L[0] : y > 12 ? L[1] : L[2]; }); S.px(7, 5, '#f4c040'); S.px(14, 8, '#e85a6a'); });
  mk('planter', 40, 50, 20, 49, S => { S.rect(3, 38, 34, 11, (i, j) => j === 0 ? '#c8c0d0' : j < 3 ? '#a8a0b0' : (i + j * 3) % 8 === 0 ? '#3a3446' : '#5a526a');
    S.rect(5, 39, 30, 2, '#4a3a2a'); S.rect(18, 26, 4, 13, (i) => i === 0 ? '#8a6040' : '#5a3e2c');
    const L = ['#1e4a30', '#2e6a3e', '#4a8a4a', '#6aaa5a']; S.ell(20, 18, 18, 16, (x, y) => { const v = (x * 5 + y * 7) % 11; return y < 12 && v < 4 ? L[3] : v === 0 ? L[0] : y > 24 ? L[1] : L[2]; }); });
  mk('bench', 26, 14, 13, 13, S => { S.rect(1, 1, 24, 4, (i, j) => j === 0 ? '#f08a50' : j === 3 ? '#7a2a1e' : '#c8582e'); S.rect(1, 6, 24, 3, (i, j) => j === 0 ? '#e87a44' : '#a8442a'); S.rect(2, 9, 2, 4, '#4a2018'); S.rect(22, 9, 2, 4, '#4a2018'); S.rect(8, 6, 6, 2, '#e8c060'); });
  // an upturned boat on the quay: keel down the middle, strakes, a pointed bow, a square stern, two oars leaning on it
  mk('dinghy', 66, 30, 33, 23, S => { const cy = 13, L = 62;
    for (let x = 2; x < 2 + L; x++) { const u = (x - 2) / (L - 1), hw = Math.round(10 * Math.pow(Math.sin(Math.PI * Math.min(.97, .12 + u * .88)), .62) * (u > .68 ? 1 - (u - .68) * 1.7 : 1));
      for (let y = cy - hw; y <= cy + hw; y++) { const d = y - cy, a = Math.abs(d), sk = a % 3 === 2;
        S.px(x, y, a === 0 ? '#e0b47a' : a === 1 ? '#b88250' : d < 0 ? (sk ? '#7a4e2e' : a > hw - 2 ? '#c89058' : '#a06e42') : (sk ? '#3e2618' : a > hw - 2 ? '#6a4228' : '#55361f')); }
      for (let k = 1; k < 4; k++) S.px(x, cy + hw + k, k === 1 ? '#3a2416' : '#1e140e'); }
    S.rect(2, cy - 7, 3, 15, (i, j) => i === 0 ? '#5a3a24' : '#3a2418'); S.rect(3, cy - 6, 1, 13, '#7a5232');
    S.line(5, cy, L, cy, '#f0c890'); S.px(L + 1, cy, '#3a2418'); S.px(L, cy - 1, '#3a2418');
    for (const rx of [18, 34, 50]) S.px(rx, cy, '#8a5a32');
    S.line(10, 1, 40, 27, '#d8b47a'); S.line(11, 1, 41, 27, '#8a6a40'); S.rect(38, 25, 6, 3, '#c8a46a'); S.rect(9, 0, 3, 2, '#8a6a40');
    S.line(18, 2, 48, 27, '#c8a46a'); S.line(19, 2, 49, 27, '#7a5a34'); S.rect(46, 25, 6, 3, '#b8945a'); }, {o: '#1e140e'});
  // rowboats on the water from above: planked hull, thwarts, a cushion, cargo, a little lamp of its own
  const boat = (name, w, P, o = {}) => mk(name, w, 18, w >> 1, 15, S => { const cy = 8, rx = w / 2 - 1, ry = 6.5;
    S.ell(w / 2, cy, rx, ry, (x, y) => y > cy + 3 ? P[0] : P[1]);
    S.ell(w / 2, cy - 1, rx - 2, ry - 2.5, (x, y) => (y % 2 ? P[2] : P[3]));
    for (const f of [.3, .55, .78]) S.rect(Math.round(w * f), cy - 3, 2, 5, P[4]);
    if (o.oars) S.line(4, cy - 4, w - 6, cy - 1, '#c8a46a');
    if (o.cargo) { S.rect(w * .4 | 0, cy - 4, 6, 4, '#c07a3c'); S.ell(w * .62, cy - 2, 2.5, 2, '#a06a3a'); }
    if (o.cush) { S.rect(w * .18 | 0, cy - 3, 6, 4, (i, j) => j === 0 ? '#f0a0b0' : '#d06878'); S.rect(w * .62 | 0, cy - 3, 5, 3, '#e8c060'); }
    if (o.lamp) { S.rect(w - 8, cy - 6, 1, 4, '#24242c'); S.rect(w - 9, cy - 9, 3, 3, '#ffb84a'); S.px(w - 8, cy - 8, '#ffd884'); } });
  boat('rowR', 34, ['#4a1e1a', '#8e3430', '#8a6040', '#a87a50', '#5a3e2c'], {oars: true, cush: true, lamp: true});
  boat('rowB', 30, ['#1e2e44', '#3e5e8a', '#8a6040', '#a87a50', '#5a3e2c'], {cargo: true, lamp: true});
  boat('rowG', 32, ['#1e3a2e', '#3e7a5a', '#8a6040', '#a87a50', '#5a3e2c'], {cush: true});
  // the lantern pier's sailboat (n44): red-brown hull, cushions and cargo, a rust sail half set, its own lamp
  mk('sailboat', 48, 66, 22, 60, S => { S.ell(22, 52, 21, 8, (x, y) => y > 56 ? '#4a1e16' : '#8a3a22'); S.ell(22, 51, 18, 5.5, (x, y) => y % 2 ? '#a8582e' : '#c06a36');
    S.rect(26, 2, 2, 50, '#5a3e2c'); S.poly([[28, 4], [46, 44], [28, 46]], (x, y) => (x + y) % 9 === 0 ? '#b0644e' : x > 38 ? '#c87a5e' : y < 12 ? '#f0b090' : '#e09a78'); S.line(28, 46, 46, 44, '#5a3e2c');
    S.rect(8, 47, 7, 5, (i, j) => j === 0 ? '#f0a0b0' : '#d06878'); S.ell(16, 50, 2, 1.6, '#3e7a3e'); S.rect(32, 48, 6, 4, '#c07a3c'); S.rect(3, 44, 1, 6, '#24242c'); S.rect(2, 42, 3, 3, '#ffb84a'); });
  mk('float', 92, 20, 46, 15, S => { const W = ['#3a2418', '#5a3a26', '#6e4a30', '#8a6040', '#a87a50'];
    for (let x = 4; x < 90; x += 14) S.ell(x + 3, 15, 4, 3, (px, py) => py > 15 ? '#2a3a44' : '#4a6a7a');
    S.rect(1, 4, 90, 10, (i, j) => { if (j === 0) return W[4]; if (i % 6 === 5) return W[0]; const v = hsh(i / 6 | 0, 0, 51); return j > 7 ? W[1] : v < .3 ? W[2] : W[3]; });
    S.rect(1, 14, 90, 2, W[0]); for (const cx of [10, 46, 82]) { S.rect(cx, 2, 3, 3, '#2a2a30'); S.px(cx + 1, 2, '#8a8a94'); }
    S.line(0, 9, -6, 12, '#6a6a72'); S.ell(60, 8, 4, 2, (x, y) => (x + y) % 3 ? '#c8a46a' : '#8a6a40'); S.rect(22, 6, 7, 5, '#c07a3c'); S.rect(22, 6, 7, 1, '#f0b068'); });
  mk('mbuoy', 10, 8, 5, 6, S => { S.ell(5, 4, 4, 3, (x, y) => y < 3 ? '#f0ecdc' : '#c84a3a'); S.px(5, 1, '#3a3a40'); });
  mk('swan', 12, 12, 6, 11, S => { S.ell(6, 8, 5, 3, '#f4f4f0'); S.ell(5, 7, 3, 1.5, '#ffffff'); S.rect(9, 2, 2, 6, '#f4f4f0'); S.rect(9, 1, 2, 2, '#ffffff'); S.px(11, 2, '#e8803a'); S.px(10, 1, '#1a1012'); }, {o: '#5a6a7a'});
  mk('buoy', 12, 18, 6, 17, S => { S.ell(6, 13, 5, 3, '#a83a30'); S.rect(3, 4, 6, 9, (i, j) => j % 4 < 2 ? '#c84a3a' : '#f0ecdc'); S.rect(5, 1, 2, 3, '#3a3a40'); S.px(5, 0, '#ffd884'); S.px(6, 0, '#ffd884'); });
  mk('lily', 14, 6, 7, 5, S => { S.ell(4, 3, 3, 2, '#3e7a3e'); S.ell(10, 3, 3, 1.6, '#4e8a4a'); S.px(4, 2, '#f4c0d0'); S.px(9, 3, '#2e5a32'); }, {outline: false});
  mk('reeds', 12, 16, 6, 15, S => { for (let i = 0; i < 6; i++) S.line(2 + i * 2, 15, 1 + i * 2 + (i % 3), 3 + (i % 3) * 2, i % 2 ? '#4a7a3a' : '#6a9a4a'); S.rect(4, 2, 2, 4, '#6a4a2a'); }, {outline: false});
  // a wall lantern on an iron bracket
  mk('bracket', 12, 16, 2, 15, S => { S.rect(0, 2, 8, 2, '#24242c'); S.rect(0, 0, 2, 6, '#24242c'); S.rect(5, 4, 1, 2, '#24242c'); S.rect(3, 6, 6, 7, '#24242c'); S.rect(4, 7, 4, 5, (i, j) => j < 1 ? '#ffb84a' : '#ffd884'); });
  // the n44 lantern post: a timber post with a cross-arm, a lantern hanging from each end, a flower pot at its foot
  mk('xpost', 34, 54, 17, 53, S => { S.rect(15, 6, 4, 46, (i) => i === 0 ? '#f08a50' : i === 3 ? '#5a2416' : '#b8542e'); S.rect(3, 6, 28, 3, (i, j) => j === 0 ? '#f0a060' : '#7a2e1a'); S.line(9, 9, 15, 15, '#7a2e1a'); S.line(25, 9, 19, 15, '#7a2e1a');
    S.rect(16, 2, 2, 4, '#5a2416'); S.ell(17, 2, 2, 1.5, '#e8c060');
    for (const lx of [5, 29]) { S.rect(lx - 1, 9, 1, 4, '#24242c'); S.rect(lx - 3, 13, 6, 8, '#24242c'); S.rect(lx - 2, 14, 4, 6, (i, j) => j < 1 ? '#c8e860' : j > 4 ? '#e8d050' : '#f0f8a0'); S.rect(lx - 3, 12, 6, 1, '#3a3a44'); S.px(lx - 1, 21, '#24242c'); }
    S.rect(11, 46, 12, 7, (i, j) => j === 0 ? '#d87a50' : '#a8502e'); S.ell(17, 45, 7, 4, (x, y) => (x + y) % 3 ? '#4a8a4a' : '#2e6a3e'); S.px(13, 44, '#f4c040'); S.px(20, 43, '#e85a6a'); S.px(17, 42, '#f4f0e0'); });
  // flower pots for the pier deck
  mk('flowers', 16, 14, 8, 13, S => { S.rect(3, 8, 10, 5, (i, j) => j === 0 ? '#e08a5a' : '#b0583a'); const F = ['#e85a6a', '#f4c040', '#f4f0e0', '#e87aa8']; S.ell(8, 6, 6, 4.5, (x, y) => (x * 3 + y) % 4 === 0 ? F[(x + y) % 4] : (x + y) % 2 ? '#3e7a3e' : '#5a9a4a'); });
  // the stilt house (n75): orange planks, a roof plane with moss and leaf clumps and a vent, a side wall, a railed deck all round,
  // thick braced piles with a wet band, stairs down to a landing with a boat tied up
  mk('stilt', 108, 116, 50, 115, S => {
    const PL = ['#4a1c0c', '#7a3016', '#a8481c', '#d0662e', '#ec8a48', '#f8aa66'], RF = ['#4a160a', '#7a2810', '#a43c18', '#c85224', '#e8743a', '#f89a5a'];
    // piles: back row (short, in shadow), front row (thick, braced), a wet band and weed at the water
    for (const x of [18, 46, 74]) { S.rect(x, 84, 5, 18, (i) => i === 0 ? PL[2] : PL[0]); S.rect(x, 96, 5, 4, '#1e3a32'); }
    for (const [a, b] of [[10, 36], [38, 64], [66, 92]]) { S.line(a, 88, b, 100, PL[1]); S.line(a, 89, b, 101, PL[0]); S.line(b, 88, a, 100, PL[2]); }
    for (const x of [4, 32, 60, 92]) { S.rect(x, 82, 8, 24, (i) => i === 0 ? PL[5] : i === 1 ? PL[4] : i > 5 ? PL[0] : i > 3 ? PL[1] : PL[2]); S.rect(x, 98, 8, 4, '#2e5a3a'); S.rect(x, 102, 8, 2, '#1a3a32'); S.rect(x - 1, 81, 10, 2, PL[4]); }
    // the deck: a wide plane in front of the house (seen from above, planks running across), then its thick fascia beam
    S.rect(0, 56, 106, 24, (i, j) => { if (j === 0) return PL[5]; const r = (j - 1) / 3 | 0, k = (j - 1) % 3, butt = (i + r * 13) % 26 === 0; if (k === 2 || butt) return PL[1]; const v = hsh((i + r * 13) / 26 | 0, r, 4); return k === 0 ? (v < .3 ? PL[5] : PL[4]) : v < .25 ? PL[2] : PL[3]; });
    S.rect(0, 80, 106, 4, (i, j) => j === 0 ? PL[4] : j === 3 ? PL[0] : PL[1]);
    // the house: front wall of boards with a sill band, the side wall in shade (depth), windows with boxes, a door with a lamp
    S.rect(10, 32, 72, 26, (i, j) => i % 6 === 5 ? PL[1] : j === 0 ? PL[0] : (j * 3 + i) % 19 === 0 ? PL[1] : hsh(i / 6 | 0, j >> 3, 2) < .3 ? PL[2] : PL[3]);
    S.rect(10, 46, 72, 2, (i, j) => j ? PL[1] : PL[4]); S.rect(10, 56, 72, 2, PL[0]);
    S.poly([[82, 32], [96, 26], [96, 52], [82, 58]], (x, y) => (x - 82) % 5 === 4 ? '#5a200c' : y % 7 === 0 ? '#6a2810' : '#86361a');
    pane(S, 18, 36, 12, 8, {box: true}); pane(S, 58, 36, 12, 8, {box: true}); pane(S, 86, 34, 5, 7, {}); doorway(S, 38, 40, 11, 16, ['#5a2a12', '#7a3a1a']);
    S.rect(51, 38, 3, 4, '#24242c'); S.rect(52, 39, 1, 2, '#ffd884');
    // the roof: a big hipped plane of red-orange shingles, the far slope lighter, a hip on the near side over the side wall, deep eaves
    S.poly([[16, 2], [90, 2], [98, 10], [8, 10]], (x, y) => (y % 3 === 0) ? RF[3] : (x + (y >> 1) * 3) % 7 === 0 ? RF[4] : RF[5]);
    S.poly([[2, 34], [96, 34], [100, 30], [98, 10], [8, 10]], (x, y) => { const r = (y - 10) >> 2, k = (y - 10) & 3, off = (r & 1) * 4; if (k === 3) return RF[1]; if ((x + off) % 8 === 0) return RF[1];
      const v = hsh((x + off) >> 3, r, 6); return k === 0 ? (v < .3 ? RF[5] : RF[4]) : y > 28 ? RF[2] : v < .15 ? RF[2] : RF[3]; });
    S.poly([[98, 10], [100, 30], [104, 27], [102, 8]], (x, y) => y % 3 === 0 ? RF[0] : RF[1]);
    S.rect(8, 9, 90, 2, (i, j) => j ? RF[3] : '#fbc088'); S.rect(2, 34, 98, 3, (i, j) => j === 0 ? RF[1] : j === 1 ? '#3a120a' : '#24100a');
    for (let k = 0; k < 9; k++) { const mx = 14 + k * 9 + (k % 2) * 3, my = 14 + (k % 3) * 6; S.ell(mx, my, 3.5, 1.8, (x, y) => (x + y) % 3 ? '#8aa83a' : '#a8c048'); S.px(mx - 1, my - 1, '#e8c040'); S.px(mx + 2, my, '#f4d860'); }
    S.rect(64, 3, 12, 8, (i, j) => j === 0 ? '#f0e0b0' : i === 0 || i === 11 ? '#8a7a58' : '#c8b888'); S.rect(66, 5, 8, 4, '#5a7898'); S.rect(70, 5, 1, 4, '#3a2a22');
    S.rect(26, 0, 5, 8, (i, j) => j === 0 ? '#9a8e88' : i < 2 ? '#8a6a5a' : '#5a4a40');
    // the railing: a top rail, a mid rail and posts along the deck's front and both ends (a gap at the stair head)
    const rail = (x0, x1, y) => { S.rect(x0, y, x1 - x0, 1, PL[5]); S.rect(x0, y + 1, x1 - x0, 1, PL[1]); S.rect(x0, y + 5, x1 - x0, 1, PL[2]); for (let x = x0; x <= x1; x += 6) S.rect(x, y, 2, 10, (i) => i ? PL[1] : PL[4]); };
    rail(0, 82, 70); S.rect(0, 56, 2, 24, (i, j) => j % 6 === 0 ? PL[5] : PL[1]); S.rect(104, 56, 2, 14, (i, j) => j % 6 === 0 ? PL[5] : PL[1]); S.rect(1, 56, 1, 14, PL[4]);
    // stairs down from the stair head to the landing, stringer on the near side
    for (let s = 0; s < 7; s++) S.rect(88 - s * 5, 84 + s * 3, 12, 3, (i, j) => j === 0 ? PL[5] : PL[1]); S.line(100, 82, 66, 104, PL[0]); S.line(100, 83, 66, 105, PL[1]);
    // the landing at the water, its posts, a boat tied up, a lantern
    S.rect(30, 102, 44, 6, (i, j) => j === 0 ? PL[5] : (i % 7 === 6 ? PL[1] : PL[3])); S.rect(30, 108, 44, 3, PL[0]);
    for (const x of [31, 50, 69]) { S.rect(x, 111, 4, 4, PL[0]); S.rect(x, 113, 4, 2, '#1e3a3a'); }
    S.ell(16, 108, 13, 5, (x, y) => y > 109 ? '#5a2a12' : '#a8582e'); S.ell(16, 107, 10, 3, (x, y) => y % 2 ? '#c87a4a' : '#e09060'); S.rect(12, 106, 5, 2, '#e8c060'); S.line(28, 106, 31, 103, '#c8a46a');
    S.rect(70, 94, 1, 8, '#24242c'); S.rect(69, 91, 3, 3, '#ffb84a'); S.px(70, 92, '#ffd884');
    S.rect(8, 62, 7, 6, (i, j) => j === 0 ? '#c89a68' : '#8a6040'); S.ell(26, 64, 4, 2.4, '#b8945c'); S.ell(26, 64, 1.6, 1, '#6a4a2a');
    for (const [fx, fy] of [[84, 64], [94, 66]]) { S.rect(fx, fy, 6, 4, '#b0583a'); S.ell(fx + 3, fy - 1, 4, 2.5, (x, y) => (x + y) % 3 ? '#4a8a4a' : '#e85a6a'); } });
  // ---- the tall ship (n55): drawn in four parts so people on deck sort between them
  // shipBack: the deck seen from above, the far bulwark, the stern castle with its windows and rail, the deck cabin, hatch, barrels, rope
  const SW = ['#2a160e', '#4a2a18', '#6a3e22', '#8a5530', '#a86a3c', '#c8884e'], GOLD = ['#7a5420', '#c89a40', '#f0cc70'];
  mk('shipBack', 206, 96, 0, 95, S => {
    const deck = [[8, 52], [140, 52], [178, 73], [140, 93], [8, 93]];
    S.poly([[6, 44], [142, 44], [184, 72], [178, 74], [140, 52], [8, 52]], (x, y) => y < 46 || (y - 44) < (x - 142) * .66 + 2 && x > 142 ? GOLD[1] : (x % 6 === 0 ? SW[1] : SW[2]));
    S.line(6, 44, 142, 44, GOLD[2]); S.line(142, 44, 184, 72, GOLD[2]);
    S.poly(deck, (x, y) => { const r = Math.floor((y - 52) / 3), k = (y - 52) % 3, butt = (x + r * 23) % 46 === 0; if (k === 2 || butt) return SW[2]; const v = hsh(Math.floor((x + r * 23) / 46), r, 11); return k === 0 ? (v < .3 ? SW[5] : SW[4]) : v < .2 ? SW[3] : SW[4]; });
    for (let x = 12; x < 140; x += 8) S.px(x, 92, SW[1]);
    // the stern castle (n55): the poop deck sweeps up and back in one curve to a high carved stern; its breastwork bulkhead faces the
    // main deck with a door, windows and lanterns, a ladder down at its forward end, a balustrade rail along its edge
    const ct = x => Math.round(30 - Math.pow(Math.max(0, 62 - x) / 60, 1.7) * 24), cr = y => 60 - Math.round(Math.pow(Math.max(0, y - 44) / 20, 2) * 7);
    for (let x = 2; x <= 62; x++) for (let y = ct(x); y <= 46; y++) { const d = y - ct(x); S.px(x, y, d === 0 ? GOLD[2] : d === 1 ? GOLD[1] : d < 4 ? SW[2] : (y % 3 === 2 ? SW[2] : hsh((x + (y / 3 | 0) * 9) / 18 | 0, y / 3 | 0, 7) < .3 ? SW[5] : SW[4])); }
    for (let y = 46; y <= 64; y++) { const xr = cr(y); for (let x = 2; x <= xr; x++) { const d = y - 46; S.px(x, y, d === 0 ? GOLD[2] : d === 1 ? GOLD[0] : x === xr ? SW[0] : d > 15 ? SW[0] : (x % 6 === 5 ? SW[1] : d % 5 === 4 ? SW[1] : SW[3])); } }
    for (let x = 4; x < 56; x += 3) S.rect(x, 47, 2, 1, GOLD[1]);
    for (const wx of [8, 20, 44]) { S.rect(wx - 1, 50, 9, 9, '#1e140e'); S.rect(wx, 51, 7, 7, (i, j) => j === 0 ? GL2 : GL); S.rect(wx + 3, 51, 1, 7, '#3a2418'); S.rect(wx, 54, 7, 1, '#3a2418'); S.rect(wx - 1, 49, 9, 1, GOLD[1]); }
    S.rect(31, 50, 9, 14, '#1e140e'); S.rect(32, 51, 7, 13, (i, j) => j === 0 ? SW[3] : i % 3 === 0 ? SW[1] : SW[2]); S.px(37, 57, GOLD[2]); S.rect(30, 48, 11, 2, GOLD[2]);
    for (let s = 0; s < 6; s++) S.rect(52 + s, 48 + s * 3, 8, 2, (i, j) => j ? SW[1] : SW[5]);
    for (let x = 3; x <= 60; x += 3) { const y = ct(x); S.rect(x, y - 5, 1, 5, GOLD[1]); } for (let x = 2; x <= 61; x++) S.px(x, ct(x) - 6, GOLD[2]);
    for (let x = 4; x <= 58; x += 3) S.rect(x, 39, 1, 6, GOLD[1]); S.rect(3, 38, 57, 1, GOLD[2]);
    S.rect(3, 4, 2, 8, '#24242c'); S.rect(0, 0, 8, 6, '#24242c'); S.rect(1, 1, 6, 4, (i, j) => j ? '#ffd884' : '#ffb84a'); S.px(3, -1, GOLD[2]);
    S.rect(14, 22, 7, 4, '#5a3a24'); S.rect(14, 21, 7, 1, '#a87a50'); S.ell(40, 28, 3, 2, '#3a2418'); S.rect(39, 22, 2, 6, '#5a3e2c');
    for (const lx of [2, 61]) { S.rect(lx - 1, 40, 3, 7, '#24242c'); S.rect(lx, 41, 1, 5, '#ffd884'); }
    // a low deckhouse forward of the main mast
    S.rect(78, 44, 24, 9, (i, j) => j === 0 ? SW[5] : j % 3 === 2 ? SW[2] : SW[4]); S.rect(78, 53, 24, 9, (i, j) => j === 0 ? GOLD[1] : i % 5 === 4 ? SW[1] : SW[3]);
    S.rect(82, 55, 6, 7, '#2a1810'); S.rect(92, 55, 7, 5, '#1e140e'); S.rect(93, 56, 5, 3, (i, j) => j ? GL : GL2);
    // the hatch grating, barrels lashed by the far rail, coiled rope
    S.rect(96, 62, 22, 16, (i, j) => (i % 3 === 0 || j % 3 === 0) ? SW[1] : '#140c08'); S.rect(95, 61, 24, 1, GOLD[1]); S.rect(95, 78, 24, 1, SW[1]);
    for (const [bx, by] of [[124, 50], [134, 52], [84, 50]]) { S.rect(bx, by, 9, 10, (i, j) => j === 3 || j === 7 ? '#3a3a40' : i < 2 ? '#c8905a' : i > 6 ? '#6a4228' : '#a06a3a'); S.ell(bx + 4.5, by, 4.5, 2, '#8a5a32'); }
    for (let r = 0; r < 3; r++) S.ell(150, 82 - r, 7 - r * 2, 3.5 - r, (x, y) => (x + y + r) % 3 === 0 ? '#8a6a40' : '#d8b478');
    S.rect(60, 78, 6, 5, '#5a6470'); S.rect(60, 78, 6, 1, '#9aa4ae'); }, {o: '#140c08'});
  // shipFront: the near bulwark with its rail, the hull side curving up to a raised stern with gallery windows, the gold bands,
  // gunports, a dark waterline and the broken reflection under it; the bowsprit and figurehead
  mk('shipFront', 212, 84, 0, 40, S => {
    const top = x => 40 - Math.round(x < 66 ? Math.pow((66 - x) / 62, 1.8) * 34 : x > 150 ? (x - 150) * .3 : 0) - (x < 8 ? Math.max(0, x - 4) * 2 : x < 30 ? 8 : x < 50 ? Math.round(8 * (50 - x) / 20) : 0), bot = x => 64 - Math.round(x > 140 ? (x - 140) * .55 : 0) - Math.round(x < 14 ? (14 - x) * .6 : 0);
    for (let x = 4; x < 186; x++) { const t = top(x), b = bot(x); if (b <= t) continue;
      for (let y = t; y <= b; y++) { const d = y - t; let c;
        if (d === 0) c = GOLD[2]; else if (d < 3) c = SW[2]; else if (d === 3) c = GOLD[1]; else if (d === 6 || d === 7) c = d === 6 ? GOLD[2] : GOLD[0];
        else if (d >= 10 && d <= 12) c = (x % 6 < 2 && d === 11) ? GOLD[2] : d === 11 ? '#7a2a1e' : GOLD[0];
        else if (y >= b - 2) c = '#120a08'; else c = (y % 3 === 0 ? SW[1] : (x + (y >> 1) * 11) % 29 === 0 ? SW[0] : y > b - 7 ? SW[1] : SW[3]);
        S.px(x, y, c); } }
    for (let x = 70; x < 140; x += 16) { S.rect(x, 44, 5, 3, '#120a08'); S.rect(x, 43, 5, 1, GOLD[1]); }
    for (let x = 8; x < 50; x += 8) { const t = top(x) + 13; S.rect(x, t, 6, 6, '#1e140e'); S.rect(x + 1, t + 1, 4, 4, GL); S.px(x + 2, t + 1, GL2); S.rect(x, t - 1, 6, 1, GOLD[2]); }
    for (let y = 8; y < 50; y += 2) { const x = 4 + Math.round(Math.pow(Math.max(0, 40 - y) / 32, 2) * 2); S.px(x, y, (y >> 1) % 2 ? GOLD[2] : GOLD[1]); }
    for (let x = 8; x < 186; x += 5) { const t = top(x); S.rect(x, t - 3, 1, 3, GOLD[1]); } for (let x = 6; x < 186; x++) S.px(x, top(x) - 4, GOLD[2]);
    S.line(184, 32, 210, 20, SW[3]); S.line(184, 33, 210, 21, SW[1]); S.line(185, 34, 209, 23, SW[1]); S.ell(186, 36, 3, 3, GOLD[1]);
    for (let y = 66; y < 82; y += 2) { const x0 = 12 + (y - 66) * 2, x1 = 168 - (y - 66) * 4; for (let x = x0; x < x1;) { const L = 3 + (hsh(x, y, 21) * 9 | 0), gap = 2 + (hsh(x, y, 22) * 5 | 0);
        for (let k = 0; k < L && x + k < x1; k++) S.px(x + k, y, y < 70 ? '#2a1c1a' : y < 76 ? '#22202a' : '#1a1e2a'); x += L + gap; } } }, {o: '#120a08'});
  // a mast: tapering spar, tops, yards braced to the hull's angle (seen 3/4, they fall left to right), one sail set and bellied, the rest furled
  // round 4 (n55): moored, so every square sail is furled to its yard (a tight canvas roll with gasket ties), the yards braced round to the
  // hull's 3/4 angle; only one small jib is left half set. The deck, cabin, hatch and masts all read through.
  const mast = (name, h, yw) => { const W = yw * 2 + 16, cx = W >> 1, SL = .36; mk(name, W, h + 2, cx, h, S => {
      const yard = (y, a) => { const s = Math.round(a * SL); S.line(cx - a, y - s, cx + a, y + s, '#5a3e2c'); S.line(cx - a, y - s + 1, cx + a, y + s + 1, '#3a2418'); S.px(cx - a, y - s, '#a87a50'); S.px(cx + a, y + s, '#a87a50');
        S.line(cx - a, y - s - 1, cx, y - 9, '#4a3226'); S.line(cx + a, y + s - 1, cx, y - 9, '#4a3226'); return s; };
      // the furled sail: a 4 px roll lying on top of the yard, lit on its upper edge, shaded under, a gasket tie every 6 px, sagging a touch between ties
      const furl = (y, a) => { const s = a * SL; for (let i = -a + 2; i <= a - 2; i++) { const yy = y + Math.round(i * s / a) - 3, k = ((i % 6) + 6) % 6, sag = k === 3 ? 1 : 0;
          S.px(cx + i, yy + sag, '#f2ead2'); S.px(cx + i, yy + 1 + sag, k === 0 ? '#6a5a44' : '#ddd3b6'); S.px(cx + i, yy + 2 + sag, k === 0 ? '#6a5a44' : '#bcb292'); S.px(cx + i, yy + 3, '#8e8468');
          if (k === 0) S.px(cx + i, yy - 1, '#6a5a44'); } };
      const yR = Math.round(h * .12), yA = Math.round(h * .32), yB = Math.round(h * .55), yC = Math.round(h * .76);
      S.rect(cx - 1, 0, 3, h, (i, j) => i === 0 ? '#a87a50' : i === 2 ? '#3a2418' : j % 9 === 0 ? '#5a3e2c' : '#7a5034');
      for (const [y, a] of [[yR, yw - 16], [yA, yw - 10], [yB, yw - 4], [yC, yw]]) { yard(y, a); furl(y, a); }
      for (const ty of [yA - 4, yB - 4]) S.rect(cx - 6, ty, 13, 2, (i, j) => j ? '#3a2418' : '#8a6040');
      S.rect(cx - 2, 0, 5, 2, '#3a2418'); S.rect(cx - 1, h - 4, 3, 4, '#2a1810'); S.ell(cx, h - 1, 4, 2, '#3a2418'); }, {o: '#140c08'}); };
  mast('mastA', 156, 38); mast('mastB', 142, 34);
  // one jib, half set: a slim curved wedge from the fore stay to the bowsprit, seams across, the luff in light
  const jibM = (name, W, H, head, tack, clew, bow) => mk(name, W + 10, H + 4, 8, H + 1, S => {
      const [hx, hy] = head, [tx, ty] = tack, [kx, ky] = clew, N = 30, pts = [];
      for (let k = 0; k <= N; k++) { const u = k / N; pts.push([hx + (tx - hx) * u, hy + (ty - hy) * u]); }
      for (let k = 0; k <= N; k++) { const u = k / N; pts.push([tx + (kx - tx) * u, ty + (ky - ty) * u + Math.sin(u * Math.PI) * 2]); }
      for (let k = 0; k <= N; k++) { const u = k / N; pts.push([kx + (hx - kx) * u - Math.sin(u * Math.PI) * bow, ky + (hy - ky) * u]); }
      const lx = y => hx + (tx - hx) * (y - hy) / (ty - hy);
      S.poly(pts.map(([x, y]) => [x + 8, y]), (x, y) => { const d = lx(y) + 8 - x, seam = Math.round((y + (x - 8) * .55)) % 8 === 0;
        return seam ? '#c8bea0' : d < 2 ? '#f6f0e0' : d < 7 ? '#e8e0c8' : d > 16 ? '#b0a688' : '#d6ccb0'; });
      for (let k = 0; k <= N; k++) { const u = k / N; S.px(hx + 8 + (tx - hx) * u, hy + (ty - hy) * u, '#9a8e70'); }
      S.line(kx + 8, ky, kx + 16, ky + 3, '#5a4a38'); }, {o: '#5a4a38'});
  jibM('jib2', 44, 70, [2, 0], [42, 64], [18, 68], 4);
  // the ship's wheel on the poop deck, and a coil of rope by the mainmast
  mk('wheel', 14, 16, 7, 15, S => { S.rect(6, 8, 2, 7, '#4a2a18'); S.ell(7, 7, 6, 6, (x, y) => '#8a5a30'); S.ell(7, 7, 4, 4, null); for (let k = 0; k < 8; k++) { const an = k * Math.PI / 4; S.line(7, 7, 7 + Math.cos(an) * 6.5, 7 + Math.sin(an) * 6.5, k % 2 ? '#c8904e' : '#6a4022'); } S.ell(7, 7, 1.5, 1.5, '#e8c070'); }, {o: '#1a0e08'});
  mk('deckrope', 14, 8, 7, 7, S => { for (let r = 0; r < 3; r++) S.ell(7, 4, 6 - r * 1.8, 3.2 - r * .9, (x, y) => (x + y + r) % 3 === 0 ? '#8a6a40' : '#d8b478'); S.ell(7, 4, 1.2, .7, '#3a2a1a'); }, {o: '#1a0e08'});
  } catch (e) { console.error('art47', e); }
  return out; })();
const WARM47 = new Set(['stilt', 'dinghy', 'mstall', 'shipBack', 'shipFront', 'xpost', 'bench', 'flowers', 'rowR', 'rowB', 'sailboat', 'wheel', 'deckrope']);
// the ship and the lantern pier keep their warmth at night (n44 is warm-dominant): less dark, barely desaturated, no cool shift
const spr47w = function (name, x, y) { const S = ART47[name]; if (!S) return; const n = chNight(); g.save(); if (n > .05) g.filter = `brightness(${(1 - .3 * n).toFixed(2)}) saturate(${(1 - .08 * n).toFixed(2)})`;
  g.drawImage(S.cv, Math.round(x - S.ax), Math.round(y - S.ay)); g.restore(); };
const spr47d = nt24(function (name, x, y, sy0, sy1) { const S = ART47[name]; if (!S) return; x = Math.round(x - S.ax); y = Math.round(y - S.ay);
  if (sy0 == null) g.drawImage(S.cv, x, y); else g.drawImage(S.cv, 0, sy0, S.w, sy1 - sy0, x, y + sy0, S.w, sy1 - sy0); });
function spr47(name, x, y, lit, sy0, sy1) { if (WARM47.has(name) && sy0 == null) spr47w(name, x, y); else spr47d(name, x, y, sy0, sy1); const S = ART47[name], n = chNight();
  if (lit !== false && S && S.gv && n > .3) { const X = Math.round(x - S.ax), Y = Math.round(y - S.ay); g.globalAlpha = Math.min(1, (n - .3) * 3); if (sy0 == null) g.drawImage(S.gv, X, Y); else g.drawImage(S.gv, 0, sy0, S.w, sy1 - sy0, X, Y + sy0, S.w, sy1 - sy0); g.globalAlpha = 1; } }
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
const cook47 = npc32('cook47', 'wild', P47.fire[0] + 6, P47.fire[1] - 18, 4, () => pre47(), f => cookTalk47(f), {face: -1});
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
{ const q = INTERACT.wild.find(q => q.label === 'to make camp'); if (q) { const w0 = q.when; q.when = function () { return (!w0 || w0.apply(this, arguments)) && !(pre47() && scene === 'wild' && hero.x > 5030 && hero.x < 5580 && hero.y > 3360 && hero.y < 4000); }; } }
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
// port v2: the town is laid on its own ground, painted once into one canvas from the plan below (n02: two narrow canals cut up through
// the town under stone arch bridges, a raised terrace with its own wall face and steps, steps down to the water, a stone quay with coping
// and a moss band); the plan is also what you can walk on (no invisible walls, nothing walk-through)
const G47 = {x0: 5072, y0: 3388, w: 440, h: 600, qy: 3577, wArm: [5098, 3830], eArm: [5498, 3830]};
const CAN47 = [[5166, 5192], [5410, 5436]], CANY47 = 3446, BR47 = [3494, 3518];
const TER47 = {x1: 5165, y0: 3486, face: 3540, fh: 16, st: [5128, 5148]};
const STEP47 = [[5204, 5226], [5462, 5484]];
// lower terraces in the basin (n02): [x0, y0, x1, y1, level]; each has a stone face on its water side and coping round its edge.
// The west pair steps down from the beach arm, the east one hangs off the east arm, the small ledge sits at the foot of the west steps.
const LOW47 = [[5098, 3716, 5152, 3830, 0], [5152, 3772, 5218, 3830, 1], [5190, 3588, 5246, 3600, 2], [5434, 3788, 5498, 3830, 0]];
const lowAt47 = (x, y) => { for (const r of LOW47) if (x >= r[0] && x < r[2] && y >= r[1] && y < r[3]) return r; return null; };
const lowFace47 = (x, y) => { for (const r of LOW47) if (x >= r[0] && x < r[2] && y >= r[3] && y < r[3] + 11) return y - r[3]; return -1; };
const WHARF47 = {x0: 5316, x1: 5408, y0: 3552, y1: 3574};
const PIER47 = {x0: 5244, x1: 5291, y0: 3638, y1: 3694};
const SX47 = () => P47.ferry.x0 - 2;
P47.ferry = {x0: 5314, x1: 5478, y0: 3688, y1: 3734};
P47.dinghy = [[5122, 3812], [5470, 3822]]; P47.crates = [[5232, 3542], [5254, 3538], [5352, 3528]]; P47.nets = [5098, 3526];
const HOUSE47 = [['hB', 5098, 3428, 48, 16], ['hD', 5146, 3432, 44, 16], ['hE', 5212, 3432, 72, 16], ['shed', 5304, 3424, 104, 22], ['hF', 5394, 3432, 52, 16], ['hC', 5466, 3430, 62, 16],
  ['hG', 5086, 3484, 34, 16], ['cook', 5132, 3482, 60, 18], ['fav', 5236, 3486, 88, 20], ['store', 5372, 3480, 72, 18], ['hA', 5470, 3482, 66, 18]];
const SIDE47 = {shed: 6, hA: 6, hF: 6};
const PROP47 = [['barrels', 5268, 3450, 26, 8], ['crates', 5364, 3448, 26, 9], ['barrel', 5116, 3498, 10, 5], ['shrub', 5156, 3530, 18, 6], ['shrub', 5200, 3492, 18, 6], ['shrub', 5402, 3532, 18, 6], ['shrub', 5446, 3492, 18, 6],
  ['pots', 5240, 3570, 24, 6], ['rope', 5352, 3570, 14, 4], ['barrel', 5372, 3530, 10, 5], ['barrels', 5470, 3562, 26, 8], ['netpile', 5446, 3572, 20, 5], ['stall', 5486, 3530, 40, 8], ['mstall', 5376, 3566, 46, 9], ['fishbox', 5212, 3570, 28, 8], ['fishbox', 5392, 3550, 28, 8], ['nets', 5482, 3546, 38, 4], ['fishbox', 5180, 3796, 28, 8], ['pots', 5448, 3806, 24, 6]];
const PIERPROP47 = [['bench', 5268, 3662, 24, 4], ['flowers', 5254, 3690, 12, 4], ['flowers', 5280, 3690, 12, 4], ['barrel', 5254, 3672, 10, 5], ['flowers', 5306, 3746, 10, 3]];
const BOLL47 = [[5112, 3575], [5160, 3575], [5240, 3575], [5284, 3575], [5322, 3575], [5400, 3575], [5446, 3575], [5494, 3575]];
const BOAT47 = [['rowR', 5226, 3668], ['rowB', 5334, 3626], ['rowG', 5474, 3602], ['sailboat', 5228, 3730], ['rowG', 5206, 3614], ['rowB', 5236, 3616], ['rowR', 5170, 3768], ['rowB', 5200, 3766], ['rowG', 5446, 3778], ['rowR', 5484, 3778], ['rowB', 5168, 3730]];
const XPOST47 = [[5250, 3642], [5280, 3750]];
// round 4: the basin is a working harbour, not open water (n02): a floating jetty on its chain with boats tied either side, moorings, buoys
const BASIN47 = [['float', 5384, 3800], ['rowR', 5352, 3788], ['rowG', 5410, 3790], ['rowB', 5364, 3822], ['rowR', 5418, 3824], ['sailboat', 5262, 3858],
  ['rowG', 5240, 3836], ['rowB', 5300, 3846], ['buoy', 5320, 3806], ['buoy', 5212, 3868], ['mbuoy', 5476, 3854], ['mbuoy', 5292, 3772], ['rowG', 5330, 3884], ['buoy', 5236, 3890], ['lily', 5262, 3812], ['lily', 5332, 3866]];
const land47 = (x, y) => {
  for (const [a, b] of CAN47) if (x >= a && x <= b && y >= CANY47 && y < G47.qy + 1) return y >= BR47[0] + 2 && y <= BR47[1] - 2;
  if (x <= TER47.x1 && y >= TER47.face - 1 && y < TER47.face + TER47.fh) return x >= TER47.st[0] + 2 && x <= TER47.st[1] - 2;
  if (y < G47.qy) return true;
  if (lowAt47(x, y)) return true;
  for (const [a, b] of STEP47) if (x >= a + 3 && x <= b - 3 && y < G47.qy + 11) return true;
  if (x < G47.wArm[0] && y < G47.wArm[1]) return true; if (x > G47.eArm[0] && y < G47.eArm[1]) return true; return false; };
const in47 = (x, y) => x >= G47.x0 && x < G47.x0 + G47.w && y >= G47.y0 && y < G47.y0 + G47.h;
const onPier47 = (x, y) => { const J = P47.jetty, Q = PIER47; return (x > J.x0 && x < J.x1 && y > J.y0 && y < J.y1) || (x > Q.x0 && x < Q.x1 + 1 && y > Q.y0 && y < Q.y1); };
// the wild dressing (rocks, bushes, tall grass) is cleared off the town and its harbour so nothing grows through a floor
{ const wa = wlAdd; wlAdd = function (k, x, y, o) { if (x > 5064 && x < 5520 && y > 3380 && y < 3800) return null; return wa(k, x, y, o); }; }
const FOOT47 = [];
const foot47 = (x, y, w, h) => FOOT47.push([x - w / 2, y - h, x + w / 2, y]);
for (const [name, x, y, w, d] of HOUSE47) { const s = SIDE47[name] || 0, fw = w - s; FOOT47.push([x - fw / 2 + 2, y - d, x + fw / 2 + s - 2, y]); }
for (const [, x, y, w, d] of PROP47) foot47(x, y, w, d);
for (const [, x, y, w, d] of PIERPROP47) foot47(x, y, w, d);
for (const [x, y] of BOLL47) foot47(x, y, 6, 3);
foot47(XPOST47[0][0], XPOST47[0][1], 10, 6);
foot47(P47.booth[0], P47.booth[1], 30, 8); for (const [x, y] of P47.crates) foot47(x, y, 26, 9); for (const [x, y] of P47.dinghy) foot47(x, y, 60, 16);
foot47(P47.nets[0], P47.nets[1], 38, 4); foot47(P47.coil[0], P47.coil[1], 26, 8); foot47(P47.fire[0], P47.fire[1], 18, 5);
// on the ship: the stern castle, the deck cabin, the two mast feet
const DECK47 = {x0: 5316, x1: 5452, y0: 3707, y1: 3731};
const SHIPFOOT47 = [[5314, 3684, 5374, 3708], [5390, 3690, 5414, 3707], [5379, 3709, 5385, 3714], [5437, 3709, 5443, 3714]];
const hit47 = (x, y, L) => { for (const r of L) if (x > r[0] && x < r[2] && y > r[1] && y < r[3]) return true; return false; };
{ const wb = wlBlock; wlBlock = function (x, y) {
    if (scene === 'wild' && story.s17 && pre47() && in47(x, y)) {
      const F = P47.ferry, D = DECK47, e = E47();
      if (onPier47(x, y)) return hit47(x, y, FOOT47);
      if ((e.sq || e.board) && x > D.x0 && x < D.x1 && y > D.y0 && y < D.y1) return hit47(x, y, SHIPFOOT47);
      if (e.sq && x >= P47.jetty.x1 - 1 && x <= F.x0 + 8 && y > P47.plank[1] - 5 && y < P47.plank[1] + 5) return false;
      if (!land47(x, y)) return true;
      if (hit47(x, y, FOOT47)) return true;
      return y < 3436 ? wb(x, y) : false; }
    return wb(x, y); }; }
// ---- the ground canvas ------------------------------------------------------------------------------------------------------------------
const hx47 = (x, y, s) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const rgb47 = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const WAT47 = ['#0c2230', '#123246', '#18435c', '#1e506a', '#2c6686', '#5a96b6'].map(rgb47);
let GCV47 = null;
// the open bay's own water by day and by night: the harbour's water steps into it over its last 28 px, so the lagoon and the basin meet without a seam
const EDGE_D47 = rgb47('#2c829e'), EDGE_N47 = rgb47('#0b1127'), mix47 = (a, b, k) => a.map((v, j) => Math.round(v + (b[j] - v) * k));
function ground47Build() {
  const {x0, y0, w, h, qy} = G47, B = BR47, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'), im = c.createImageData(w, h), D = im.data;
  const put = (i, col) => { D[i * 4] = col[0]; D[i * 4 + 1] = col[1]; D[i * 4 + 2] = col[2]; D[i * 4 + 3] = 255; };
  const COB = ['#6a6450', '#736c56', '#625c48', '#5c5a54'].map(rgb47), GROUT = rgb47('#46412f'), HI = rgb47('#847d64'), LO = rgb47('#57523f'), EARTH = ['#6e6448', '#665c42', '#5e5640'].map(rgb47);
  const SLAB = ['#6e6878', '#76707e', '#686272', '#625c6a'].map(rgb47), SG = rgb47('#46404e'), FL = ['#4e4a52', '#56525a', '#5e5a62', '#48444c'].map(rgb47), FG = rgb47('#34303a');
  const COPE = ['#b8b0c0', '#948ca2', '#6e6680', '#2a2432'].map(rgb47), FACE = ['#4e4660', '#5a5270', '#463e56', '#2a2434', '#665e7a'].map(rgb47);
  const MOSS = ['#2e5a3e', '#4a7a46', '#6a9a52'].map(rgb47), WEED = ['#4a7a3e', '#6a9a4a'].map(rgb47), PUD = ['#6a7484', '#8a94a4'].map(rgb47), EDGE = rgb47('#38342a'), TUFT = ['#4e7a34', '#6a9a42', '#3e6a2e'].map(rgb47);
  const WH = ['#5a3a24', '#6a4630', '#7a5236', '#8a6040'].map(rgb47), WHS = rgb47('#2e1e14');
  const inCan = (x, y) => { for (const [a, b] of CAN47) if (x >= a && x <= b && y >= CANY47 && y < qy + 13) return [a, b]; return null; };
  // where the town's floor stops: stepped 4px blocks, never a dither
  const edgeE = (x, y) => { if (bits21((x >> 2 << 2) + 2, (y >> 2 << 2) + 2) & 1) return 99; const bx = x, by = y;
    const wv = 6 * (Math.sin(by * .07) + Math.sin(by * .19 + 1)) + 4 * Math.sin(bx * .11); return Math.min(bx - x0 - 8 + wv, x0 + w - 9 - bx - wv * .8, by - y0 - 6 + 4 * Math.sin(bx * .09) + 3 * Math.sin(bx * .23)); };
  const floorIn = (x, y) => land47(x, y) && !inCan(x, y) && edgeE(x, y) >= 2;
  // shadows cast by the houses (sun from the upper left) and contact shadows under props, baked into the floor
  const shadeR = [], contact = [];
  for (const [name, x, y, ww, d] of HOUSE47) { const s = SIDE47[name] || 0, fw = ww - s; shadeR.push([x - fw / 2 + 4, y, x + fw / 2 + s + 8, y + 7, 1], [x + fw / 2 + s, y - d - 24, x + fw / 2 + s + 9, y + 7, 0]); }
  for (const [, x, y, ww] of PROP47) contact.push([x + 1, y, ww * .55, 2.6]); for (const [x, y] of P47.crates) contact.push([x + 1, y, 15, 3]); for (const [x, y] of P47.dinghy) contact.push([x, y + 1, 31, 4]);
  for (const [x, y] of BOLL47) contact.push([x + 1, y, 4, 1.6]); contact.push([P47.booth[0] + 1, P47.booth[1], 17, 3], [P47.coil[0], P47.coil[1], 15, 3], [P47.nets[0], P47.nets[1], 20, 2.5], [P47.fire[0], P47.fire[1], 10, 2.5]);
  // what kind of thing each pixel is, and the water's distance from the nearest wall
  const N = w * h, water = new Uint8Array(N), dist = new Uint8Array(N), WI = new Int8Array(N).fill(-1), EQ = new Uint8Array(N);
  const isWater = (x, y) => { const cn = inCan(x, y); if (cn) { if (x <= cn[0] + 2 || x >= cn[1] - 2) return false; if (y >= B[0] - 2 && y <= B[1] + 9) return y > B[1] + 1 && Math.hypot((x - (cn[0] + cn[1]) / 2) / 8.5, (y - B[1] - 10) / 7.5) < .9; if (y < CANY47 + 11) return false; return true; }
    if (x <= TER47.x1 && y >= TER47.face - 2 && y < TER47.face + TER47.fh) return false;
    if (land47(x, y)) return false; if (lowFace47(x, y) >= 0) return false; for (const [a, b] of STEP47) if (x >= a && x <= b && y < qy + 13) return false;
    if (y >= qy && y < qy + 13 && x >= G47.wArm[0] && x <= G47.eArm[0]) return false; if (x < G47.wArm[0] && y >= G47.wArm[1] && y < G47.wArm[1] + 11) return false; if (x > G47.eArm[0] && y >= G47.eArm[1] && y < G47.eArm[1] + 11) return false; return true; };
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) { const i = py * w + px; water[i] = isWater(x0 + px, y0 + py) ? 1 : 0; dist[i] = water[i] ? 40 : 0; }
  for (let py = 1; py < h; py++) for (let px = 1; px < w - 1; px++) { const i = py * w + px; if (!water[i]) continue; dist[i] = Math.min(dist[i], dist[i - 1] + 1, dist[i - w] + 1, dist[i - w - 1] + 1, dist[i - w + 1] + 1); }
  for (let py = h - 2; py >= 0; py--) for (let px = w - 2; px > 0; px--) { const i = py * w + px; if (!water[i]) continue; dist[i] = Math.min(dist[i], dist[i + 1] + 1, dist[i + w] + 1, dist[i + w + 1] + 1, dist[i + w - 1] + 1); }
  const stoneFace = (x, yy, s) => { const row = yy >> 2, off = (row % 2) * 5; if (yy % 4 === 3 || (x + off) % 10 === 0) return FACE[3]; const v = hx47((x + off) / 10 | 0, row, s); return yy % 4 === 0 ? FACE[4] : v < .3 ? FACE[2] : v > .8 ? FACE[0] : FACE[1]; };
  for (let py = 0; py < h; py++) for (let pxx = 0; pxx < w; pxx++) { const x = x0 + pxx, y = y0 + py, i = py * w + pxx;
    if (water[i]) { const d = dist[i], band = Math.sin(y * .21 + Math.sin(x * .05) * 1.4), dash = hx47(x >> 3, y, 6) < .05 && (x & 7) < 5, dash2 = hx47(x >> 2, y, 7) < .04;
      const wi = d <= 2 ? 0 : d <= 5 ? 1 : dash ? 4 : dash2 ? 3 : band > .65 ? 3 : 2; WI[i] = wi;
      const de = Math.min(pxx, w - 1 - pxx, h - 1 - py), q = de >= 28 ? 0 : Math.min(4, Math.floor((1 - de / 28) * 4 + hx47(x >> 1, y >> 1, 41)));
      EQ[i] = q; put(i, q ? mix47(WAT47[wi], EDGE_D47, q / 4) : WAT47[wi]); continue; }
    const cn = inCan(x, y);
    if (cn) { const [a, b] = cn;
      if (y >= B[0] - 2 && y <= B[1] + 1) { const yy = y - B[0];                                                 // the bridge's deck: big lilac slabs between coping rows
        if (yy <= -1) put(i, yy === -2 ? COPE[3] : COPE[0]); else if (yy === 0) put(i, COPE[1]); else if (yy >= B[1] - B[0]) put(i, yy === B[1] - B[0] ? COPE[1] : COPE[2]);
        else put(i, ((x + (yy >> 2) * 5) % 9 === 0 || yy % 5 === 0) ? SG : SLAB[hx47((x + (yy / 5 | 0) * 5) / 9 | 0, yy / 5 | 0, 2) * 4 | 0]); continue; }
      if (x <= a + 2 || x >= b - 2) { if (y >= qy) { put(i, stoneFace(x, y - qy, 4)); continue; } put(i, (x === a || x === b) ? COPE[3] : (x === a + 1 || x === b - 1) ? COPE[0] : COPE[1]); continue; }
      if (y > B[1] + 1 && y <= B[1] + 9) { put(i, (y - B[1] - 2) === 7 ? MOSS[0] : stoneFace(x, y - B[1] - 2, 5)); continue; }          // the bridge's face round its arch
      if (y < CANY47 + 3) { put(i, y === CANY47 ? COPE[3] : COPE[y - CANY47]); continue; }
      if (y < CANY47 + 11) { put(i, y >= CANY47 + 9 ? MOSS[(x >> 1) & 1] : stoneFace(x, y - CANY47 - 3, 6)); continue; } }
    // the terrace's wall face and its steps
    if (x <= TER47.x1 && y >= TER47.face - 2 && y < TER47.face + TER47.fh && edgeE(x, y) >= 2) { const yy = y - TER47.face;
      if (x >= TER47.st[0] && x <= TER47.st[1]) { const k = (yy + 2) % 4; put(i, x === TER47.st[0] || x === TER47.st[1] ? COPE[3] : k === 0 ? COPE[0] : k === 1 ? COPE[1] : k === 3 ? FACE[3] : FACE[1]); continue; }
      put(i, yy < 0 ? (yy === -2 ? COPE[0] : COPE[1]) : yy >= TER47.fh - 2 ? MOSS[(x >> 1) & 1] : stoneFace(x, yy, 8)); continue; }
    // steps down to the water, cut into the quay
    { let st = null; for (const [a, b] of STEP47) if (x >= a && x <= b && y >= qy - 3 && y < qy + 13) st = [a, b];
      if (st) { const k = (y - qy + 3) % 3; put(i, x === st[0] || x === st[1] ? COPE[3] : k === 0 ? COPE[0] : k === 1 ? COPE[2] : FACE[3]); continue; } }
    if (land47(x, y)) {
      if (y < 3440 && (lv21(x, y) !== 0 || c21At(x, y))) continue;
      const e = edgeE(x, y);
      // round 4: where the town stops, a drawn stone embankment (coping, a dressed face, a dark foot) with grass tufts grown over it, not a block staircase
      if (e < 2) { if (e < -4) { if (e > -7 && y < qy && hx47(x >> 1, y >> 1, 21) < .22) put(i, TUFT[(x + y) % 3]); continue; }
        put(i, hx47(x >> 1, y, 22) < .1 ? TUFT[(x * 3 + y) % 3] : e >= .5 ? COPE[1] : e >= -1.5 ? (((x + y) % 5) ? FACE[1] : FACE[3]) : FACE[3]); continue; }
      let col;
      if (e < 3) col = COPE[0];
      else if (x <= TER47.x1 && y >= TER47.y0 && y < TER47.face - 2) { const r = Math.floor((y - TER47.y0) / 6), j = (y - TER47.y0) % 6, off = r % 2 ? 4 : 0, k = Math.floor((x + off) / 9), ii = (x + off) % 9;   // the terrace: big slate flags
        col = j === 5 || ii === 8 ? (hx47(x, y, 12) < .2 ? MOSS[0] : FG) : j === 0 && ii < 7 ? FL[2] : FL[(k * 3 + r * 5) % 4 === 0 ? 3 : hx47(k, r, 13) < .5 ? 0 : 1]; }
      else if (x >= WHARF47.x0 && x <= WHARF47.x1 && y >= WHARF47.y0 && y <= WHARF47.y1) { const r = Math.floor((y - WHARF47.y0) / 3), j = (y - WHARF47.y0) % 3, butt = (x + r * 17) % 34 === 0;   // the wharf: timber decking
        col = j === 2 || butt ? WHS : WH[j === 0 ? 3 : hx47((x + r * 17) / 34 | 0, r, 14) < .3 ? 0 : (x * 7 + r) % 23 === 0 ? 0 : 2]; }
      else if (y >= qy - 3 && y < qy && x >= G47.wArm[0] - 2 && x <= G47.eArm[0] + 2) col = y === qy - 3 ? COPE[0] : y === qy - 2 ? COPE[1] : COPE[2];
      else if (y >= qy - 15 && y < qy - 3 && x >= G47.wArm[0] && x <= G47.eArm[0]) { const r = Math.floor((y - qy + 15) / 6), j = (y - qy + 15) % 6, off = r % 2 ? 6 : 0, k = Math.floor((x + off) / 12), ii = (x + off) % 12;
        col = j === 5 || ii === 11 ? SG : j === 0 ? SLAB[0] : SLAB[hx47(k, r, 15) * 4 | 0]; }
      else if (lowAt47(x, y)) { const r = lowAt47(x, y), rr = Math.floor((y - r[1]) / 9), j = (y - r[1]) % 9, off = Math.floor(hx47(rr, 0, 33) * 14), k = Math.floor((x + off) / 15), ii = (x + off) % 15, v = hx47(k, rr, 32);
        col = j === 8 || ii === 14 ? (hx47(x, y, 31) < .3 ? MOSS[0] : SG) : j === 0 || ii === 0 ? SLAB[0] : hx47(x >> 1, y >> 1, 34) < .04 ? MOSS[1] : v < .3 ? SLAB[3] : v < .6 ? SLAB[2] : SLAB[1];
        if (r[4] === 1 && x < r[0] + 6) { const kk = (x - r[0]) % 3; col = kk === 0 ? FACE[3] : kk === 1 ? COPE[0] : COPE[2]; }
        let dd = 9; for (let q = 1; q <= 3; q++) if (!land47(x + q, y) || !land47(x - q, y) || !land47(x, y - q) || !land47(x, y + q)) { dd = q - 1; break; }
        if (dd < 3 && !(x < G47.wArm[0] + 1)) col = COPE[dd]; }
      else if (y >= qy) { col = SLAB[hx47(x >> 3, y >> 2, 16) * 3 | 0]; const ax = x < G47.wArm[0] ? G47.wArm[0] - 1 - x : x - G47.eArm[0] - 1, ay = (x < G47.wArm[0] ? G47.wArm[1] : G47.eArm[1]) - 1 - y, dd = Math.min(ax, ay); if (dd < 3) col = COPE[dd]; }
      else { const zone = hx47(x >> 5, y >> 5, 17);
        if (zone < .12 && hx47(x >> 2, y >> 2, 18) < .7) col = EARTH[hx47(x >> 1, y >> 1, 19) * 3 | 0];
        else if (zone > .7) { const r = Math.floor(y / 6), j = y % 6, off = (r % 2) * 5, k = Math.floor((x + off) / 10), ii = (x + off) % 10; col = j === 5 || ii === 9 ? GROUT : j === 0 && ii < 7 ? HI : j === 4 && ii > 2 ? LO : COB[(k * 5 + r * 3) % 4]; }
        else { const r = Math.floor(y / 4), j = y % 4, off = (r % 2) * 3, k = Math.floor((x + off) / 6), ii = (x + off) % 6; col = j === 3 || ii === 5 ? GROUT : j === 0 && ii < 4 ? HI : j === 2 && ii > 1 ? LO : COB[(k * 5 + r * 3 + (k >> 2)) % 4]; }
        if (col === GROUT && hx47(x, y, 5) < .05) col = WEED[(x + y) & 1]; }
      let f = 1;
      for (const [a, b, c2, d, kind] of shadeR) if (x >= a && x < c2 && y >= b && y < d && (kind ? (x - a) > (y - b) : (y - b) > (x - a) * 2 - 10)) { f = .7; break; }
      for (const [cx, cy, rx, ry] of contact) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1) { f = Math.min(f, .62); break; }
      if (Math.hypot((x - 5246) / 12, (y - 3524) / 3) < 1 || Math.hypot((x - 5124) / 10, (y - 3512) / 3) < 1) col = PUD[hx47(x, y, 9) < .2 ? 1 : 0];
      put(i, f < 1 ? col.map(v => v * f | 0) : col); continue; }
    // the quay face and the arms' faces: dressed lilac stone, a dark tide line, a moss band at the water
    let faceD = -1;
    if (y >= qy && y < qy + 13 && x >= G47.wArm[0] && x <= G47.eArm[0]) faceD = y - qy;
    if (x < G47.wArm[0] && y >= G47.wArm[1] && y < G47.wArm[1] + 11) faceD = y - G47.wArm[1];
    if (x > G47.eArm[0] && y >= G47.eArm[1] && y < G47.eArm[1] + 11) faceD = y - G47.eArm[1];
    if (faceD < 0) faceD = lowFace47(x, y);
    if (faceD >= 0) { const L = y >= qy && y < qy + 13 ? 13 : 11; put(i, faceD >= L - 2 ? MOSS[faceD === L - 1 ? 0 : 1 + ((x >> 1) & 1)] : faceD === L - 4 ? FACE[3] : stoneFace(x, faceD, 3)); continue; } }
  c.putImageData(im, 0, 0); GCV47 = cv;
  // the night copy: land takes the bay's own blue night; the water is mapped onto the open bay's night water so the two meet without a seam
  const WN = ['#060c18', '#0c1628', '#121e38', '#182844', '#263a5e', '#3e5a84'].map(rgb47), key = WAT47.map(c => c.join()), stoneK = new Set([...COPE, ...FACE, ...SLAB, ...FL, SG, FG].map(c => c.join()));
  const cv2 = document.createElement('canvas'); cv2.width = w; cv2.height = h; const c3 = cv2.getContext('2d'), im2 = c3.createImageData(w, h), E = im2.data;
  for (let i = 0; i < w * h; i++) { const a = D[i * 4 + 3]; if (!a) continue; const r = D[i * 4], gg = D[i * 4 + 1], b = D[i * 4 + 2], wi = key.indexOf(r + ',' + gg + ',' + b);
    const o = WI[i] >= 0 ? (EQ[i] ? mix47(WN[WI[i]], EDGE_N47, EQ[i] / 4) : WN[WI[i]]) : wi >= 0 ? WN[wi] : stoneK.has(r + ',' + gg + ',' + b) ? [r * .58 + 4 | 0, gg * .52 | 0, Math.min(255, b * .72 + 14 | 0)] : [r * .44 + 2 | 0, gg * .42 | 0, Math.min(255, b * .6 + 18 | 0)]; E[i * 4] = o[0]; E[i * 4 + 1] = o[1]; E[i * 4 + 2] = o[2]; E[i * 4 + 3] = a; }
  c3.putImageData(im2, 0, 0); GCV47.night = cv2; }
function ground47() { if (!GCV47) ground47Build(); const n = chNight(); if (n < .98) g.drawImage(GCV47, G47.x0, G47.y0); if (n > .02) { g.globalAlpha = Math.min(1, n); g.drawImage(GCV47.night, G47.x0, G47.y0); g.globalAlpha = 1; } }
// at night the open field round the town takes the dark first, so the lit quay is the brightest ground in the frame
function field47Night() { const n = chNight(); if (n < .05) return; g.save(); g.globalCompositeOperation = 'multiply';
  const gr = g.createRadialGradient(5300, 3620, 260, 5300, 3620, 560), c = `rgb(${255 - 122 * n | 0},${255 - 120 * n | 0},${255 - 92 * n | 0})`;
  gr.addColorStop(0, c); gr.addColorStop(.6, c); gr.addColorStop(1, '#ffffff'); g.fillStyle = gr; g.fillRect(4700, 3060, 1200, 1140); g.restore(); }
// live water: glints that come and go, and at night the lamps laid on the water in broken strokes
const GLINT47 = []; { let r7 = 17; const R = () => (r7 = (r7 * 9301 + 49297) % 233280) / 233280; for (let k = 0; k < 220; k++) { const x = G47.x0 + 30 + R() * (G47.w - 60) | 0, y = G47.qy + 16 + R() * (G47.h - (G47.qy - G47.y0) - 60) | 0; if (!land47(x, y)) GLINT47.push([x, y, R() * 6.28, 2 + (R() * 3 | 0)]); } }
const REFL47 = () => [[5244, 3612], [5232, 3612], [5268, 3612], [5268, 3722], [5292, 3722], [5226, 3664], [5334, 3622], [5318, 3654], [5352, 3654], [5174, 3600], [5146, 3640]];
function water47Draw() { const n = chNight(), t = performance.now() / 1000, L = hero.x - 220, Rr = hero.x + 220, T = hero.y - 150, Bo = hero.y + 150;
  for (const [x, y, ph, w] of GLINT47) { if (x < L || x > Rr || y < T || y > Bo) continue; const s = Math.sin(t * 1.3 + ph); if (s < .55) continue;
    g.fillStyle = n > .4 ? `rgba(120,150,200,${((s - .55) * 1.2 * (1 - n * .5)).toFixed(2)})` : `rgba(190,220,250,${((s - .55) * 1.6).toFixed(2)})`; g.fillRect(x + Math.round(Math.sin(t * .7 + ph) * 2), y, w, 1); }
  if (n > .3) { g.save(); g.globalCompositeOperation = 'lighter'; const k = Math.min(1, (n - .3) * 2);
    for (const [lx, ly] of REFL47()) { for (let j = 0; j < 14; j++) { const yy = ly + 30 + j * 3; if (land47(lx, yy) || onPier47(lx, yy)) continue; const ww = 3 + (j % 3) + Math.round(Math.sin(t * 2 + j * 1.7) * 2), xx = lx - (ww >> 1) + Math.round(Math.sin(t * 1.5 + j) * 2);
        g.fillStyle = `rgba(255,${170 + (j % 2) * 30},90,${(.4 * k * (1 - j / 14)).toFixed(2)})`; g.fillRect(xx, yy, ww, 1); } }
    g.restore(); } }
// ---- the lantern pier (n44): red-orange planks on heavy round posts (n55), a wide deck with a bench and flowers, the gangplank -----------
const PLK47 = ['#4a1810', '#7a2a1a', '#a03c22', '#c0502c', '#d86a3a', '#f08a52'];
const PLKN47 = ['#220a0a', '#3a1010', '#5e1a14', '#6e2218', '#80301e', '#9a4226'];
const PMIX47 = {}; function pdk47(c) { const n = chNight(); if (n <= .05) return c; const i = PLK47.indexOf(c), k = Math.min(1, n * 1.1), key = c + (k * 10 | 0); if (PMIX47[key]) return PMIX47[key];
  if (i < 0) return PMIX47[key] = nDim25(c, Math.min(1, n * .45)); const a = rgb47(c), b = rgb47(PLKN47[i]); return PMIX47[key] = `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * k)).join(',')})`; }
function planks47(x0, y0, x1, y1, seed) { for (let y = y0; y < y1; y += 3) { const r = (y / 3) | 0;
    for (let x = x0; x < x1; x += 12) { const v = hx47((x + r * 7) / 12 | 0, r, seed), ww = Math.min(12, x1 - x); g.fillStyle = pdk47(v < .2 ? PLK47[2] : v > .8 ? PLK47[4] : PLK47[3]); g.fillRect(x, y, ww, 2);
      g.fillStyle = pdk47(PLK47[5]); g.fillRect(x, y, Math.max(1, ww - 3), 1); if (v > .5) { g.fillStyle = pdk47(PLK47[2]); g.fillRect(x + 3 + (r % 5), y + 1, 4, 1); } }
    g.fillStyle = pdk47(PLK47[1]); g.fillRect(x0, y + 2, x1 - x0, 1); if (r % 4 === 0) { g.fillStyle = pdk47(PLK47[0]); g.fillRect(x0 + 2, y + 1, 1, 1); g.fillRect(x1 - 3, y + 1, 1, 1); } } }
function post47(px, y, big) { const n = chNight(), dk = c => n > .05 ? nDim25(c, Math.min(1, n * .4)) : c, r = big ? 3.5 : 3;
  g.fillStyle = dk('#3a2418'); g.fillRect(px - r, y, r * 2, 10); g.fillStyle = dk('#7a5034'); g.fillRect(px - r, y, 1, 10); g.fillStyle = dk('#2a5a3a'); g.fillRect(px - r, y + 7, r * 2, 3);
  g.fillStyle = 'rgba(200,225,250,' + (.3 * (1 - n * .5)).toFixed(2) + ')'; g.fillRect(px - r - 1, y + 10, r * 2 + 2, 1); }
function cap47Draw(px, y) { const n = chNight(), dk = c => n > .05 ? nDim25(c, Math.min(1, n * .35)) : c;
  g.fillStyle = dk('#4a2c1c'); g.fillRect(px - 3, y - 5, 7, 6); g.fillStyle = dk('#8a5a38'); g.fillRect(px - 3, y - 6, 7, 2); g.fillStyle = dk('#c08a58'); g.fillRect(px - 2, y - 7, 5, 2); g.fillStyle = dk('#2a1810'); g.fillRect(px + 3, y - 5, 1, 6); }
function jetty47Draw() { const J = P47.jetty, Q = PIER47, qy = G47.qy;
  g.fillStyle = 'rgba(6,12,24,.5)'; g.fillRect(J.x1, qy + 13, 5, J.y1 - qy - 13); g.fillRect(Q.x0 + 3, Q.y1 + 3, Q.x1 - Q.x0, 5);
  for (let y = qy + 18; y < J.y1 + 2; y += 22) { post47(J.x0 - 1, y); post47(J.x1 + 1, y); }
  for (let x = Q.x0 + 2; x < Q.x1; x += 22) post47(x, Q.y1 + 2, true);
  planks47(J.x0, J.y0, J.x1, J.y1, 3); planks47(Q.x0, Q.y0, Q.x1, Q.y1, 4);
  g.fillStyle = pdk47(PLK47[5]); g.fillRect(J.x0, J.y0, 1, Q.y0 - J.y0); g.fillRect(Q.x0, Q.y0, Q.x1 - Q.x0, 1); g.fillRect(Q.x0, Q.y0, 1, Q.y1 - Q.y0);
  g.fillStyle = pdk47(PLK47[0]); g.fillRect(J.x1 - 1, J.y0, 1, J.y1 - J.y0);
  for (const [a, b, y] of [[J.x0, J.x1, J.y1], [Q.x0, Q.x1, Q.y1]]) { g.fillStyle = pdk47(PLK47[1]); g.fillRect(a, y, b - a, 3); g.fillStyle = pdk47(PLK47[0]); g.fillRect(a, y + 3, b - a, 1); }
  if (E47().sq || E47().board) { const y = P47.plank[1], x0 = J.x1 - 2, x1 = P47.ferry.x0 + 10;   // the gangplank, rising to the rail, cleats across it, rope hand-line
    g.fillStyle = pdk47('#6a4228'); g.fillRect(x0, y - 4, x1 - x0, 8); g.fillStyle = pdk47('#c89a68'); g.fillRect(x0, y - 4, x1 - x0, 1);
    g.fillStyle = pdk47('#3a2418'); for (let x = x0 + 2; x < x1; x += 3) g.fillRect(x, y - 3, 1, 6); g.fillRect(x0, y + 4, x1 - x0, 1); g.fillStyle = pdk47('#c8a46a'); g.fillRect(x0, y - 7, x1 - x0, 1); g.fillRect(x0, y - 7, 1, 4); g.fillRect(x1 - 1, y - 7, 1, 4); } }
// the string of lights along the pier, poles on the pile caps of the east edge, and from the cross-arm post across the deck
const POLE47 = [[5314, 3586], [5314, 3632], [5314, 3678], [5314, 3724]];
function string47() { const n = chNight(), t = performance.now() / 1000, dk = c => n > .05 ? nDim25(c, Math.min(1, n * .7)) : c, H = 26;
  for (const [x, y] of POLE47) { g.fillStyle = dk('#3a2418'); g.fillRect(x, y - H, 1, H); g.fillStyle = dk('#8a5a38'); g.fillRect(x - 1, y - H - 1, 3, 1); }
  const span = (ax, ay, bx, by, sag, k0) => { const L = Math.max(4, Math.hypot(bx - ax, by - ay) | 0);
    for (let s = 0; s <= L; s++) { const u = s / L, x = Math.round(ax + (bx - ax) * u), y = Math.round(ay + (by - ay) * u + Math.sin(u * Math.PI) * sag);
      g.fillStyle = dk('#2a2026'); g.fillRect(x, y, 1, 1);
      if (s % 5 === 2) { const ph = (s + k0) % 3, on = n > .3; g.fillStyle = on ? (ph === 0 ? '#fff0a0' : ph === 1 ? '#ffb870' : '#f8e0b0') : (ph === 0 ? '#f0d890' : ph === 1 ? '#e89a60' : '#e8d8c0');
        g.fillRect(x, y + 1, 1, 2); if (on) { g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,200,110,${(.22 + .06 * Math.sin(t * 3 + s)).toFixed(2)})`; g.fillRect(x - 1, y, 3, 4); g.globalCompositeOperation = 'source-over'; } } } };
  for (let i = 0; i < POLE47.length - 1; i++) span(POLE47[i][0], POLE47[i][1] - H, POLE47[i + 1][0], POLE47[i + 1][1] - H, 7, i * 3);
  span(XPOST47[0][0] + 12, XPOST47[0][1] - 47, POLE47[1][0], POLE47[1][1] - H, 9, 1); span(XPOST47[0][0] - 12, XPOST47[0][1] - 47, 5236, 3700 - 20, 6, 2); }
// ---- the ship -----------------------------------------------------------------------------------------------------------------------------
function ship47Back() { const sx = SX47(); spr47('shipBack', sx, 3641 + 95, true); spr47('wheel', sx + 26, 3682); spr47('deckrope', sx + 100, 3714); spr47('deckrope', sx + 150, 3726); }
function ship47Front() { spr47('shipFront', SX47(), P47.ferry.y1, true); }
function ship47Lamp() { const n = chNight(); if (n > .3) { g.save(); const sx = SX47(); glow(sx + 8, 3664, 22, 'rgba(255,190,110,A)', .45 * n); glow(sx + 43, 3664, 22, 'rgba(255,190,110,A)', .45 * n); glow(sx + 66, 3700, 26, 'rgba(255,170,90,A)', .3 * n); g.restore(); } }
function pools47() { const n = chNight(); if (n < .3) return; const k = Math.min(1, (n - .3) * 2); g.save();
  for (const [x, y, r, a] of [[5322, 3546, 30, .45], [P47.fire[0], P47.fire[1] + 2, 44, .6], [5290, 3490, 30, .35], [5410, 3486, 28, .35],
    [5236, 3492, 26, .3], [5132, 3486, 22, .3], [5470, 3486, 22, .3], [5340, 3716, 40, .45], [5400, 3716, 34, .35]]) glow(x, y, r, 'rgba(255,140,60,A)', a * k * 1.3);
  for (const [x, y, r, a] of [[5268, 3666, 46, .22], [5300, 3630, 34, .16], [5300, 3700, 40, .2], [5286, 3740, 34, .18]]) glow(x, y, r, 'rgba(220,60,30,A)', a * k);
  const fl = .92 + .08 * Math.sin(performance.now() / 300);
  for (const [x, y] of XPOST47) { glow(x, y - 36, 30, 'rgba(120,210,70,A)', .26 * k * fl); for (const dx of [-12, 12]) { glow(x + dx, y - 36, 14, 'rgba(200,240,90,A)', .4 * k * fl); glow(x + dx, y - 36, 5, 'rgba(250,250,170,A)', .35 * k); } }
  g.restore(); }
function px47line(x0, y0, x1, y1, c) { g.fillStyle = c; const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) | 0; for (let i = 0; i <= n; i++) g.fillRect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 1, 1); }
const MAST47 = [[5382, 3713, 156], [5440, 3713, 142]];
function rig47(near) { const n = chNight(), c = n > .05 ? nDim25('#2a1c16', n * .8) : '#2a1c16', [[ax, ay, ah], [bx, by, bh]] = MAST47, at = ay - ah + 4, bt = by - bh + 4, sx = SX47();
  if (!near) { px47line(ax, at, bx, bt, c); px47line(ax, at, sx + 6, 3672, c); px47line(bx, bt, sx + 210, 3714, c); px47line(bx, bt + 30, sx + 196, 3722, c);
    for (const [mx, top] of [[ax, at], [bx, bt]]) for (const dx of [-8, -2, 4]) px47line(mx, top + 20, mx + dx, 3692, c); return; }
  for (const [mx, top] of [[ax, at], [bx, bt]]) { const feet = [-16, -10, -4, 2]; for (const dx of feet) px47line(mx, top + 22, mx + dx, 3730, c);
    for (let k = 1; k < 9; k++) { const yy = top + 22 + k * ((3730 - top - 22) / 9); const u = (yy - top - 22) / (3730 - top - 22); px47line(Math.round(mx - 16 * u), Math.round(yy), Math.round(mx + 2 * u), Math.round(yy), c); } } }
function parapet47(south) { const n = chNight(), dk = c => n > .05 ? nDim25(c, Math.min(1, n * 1.05)) : c, y = south ? BR47[1] - 3 : BR47[0] - 5;
  for (const [a, b] of CAN47) { g.fillStyle = dk('#c0b8c8'); g.fillRect(a - 2, y, b - a + 5, 2); g.fillStyle = dk('#6a6278'); g.fillRect(a - 2, y + 2, b - a + 5, 3); g.fillStyle = dk('#3a3446'); g.fillRect(a - 2, y + 5, b - a + 5, 1);
    for (let x = a; x < b; x += 6) { g.fillStyle = dk('#4e4660'); g.fillRect(x, y + 2, 1, 3); } g.fillStyle = dk('#2a2432'); g.fillRect(a - 3, y, 1, 6); g.fillRect(b + 3, y, 1, 6); } }
// iron railings along the canal walls south of the bridges (one post at a time, so they sort with people beside them)
const RAIL47 = []; for (const [a, b] of CAN47) for (const x of [a + 1, b - 2]) for (let y = BR47[1] + 8; y < G47.qy - 2; y += 6) RAIL47.push([x, y, 0, Math.min(6, G47.qy - 2 - y)]);
for (const [a, b] of CAN47) for (let x = a + 1; x < b - 2; x += 6) RAIL47.push([x, CANY47 + 2, Math.min(6, b - 2 - x), 0]);
for (const [x0, x1] of [[5100, TER47.st[0] - 1], [TER47.st[1] + 2, TER47.x1 - 1]]) for (let x = x0; x < x1; x += 6) RAIL47.push([x, TER47.face - 2, Math.min(6, x1 - x), 0]);
function rail47(x, y, dx, dy) { const n = chNight(), dk = c => n > .05 ? nDim25(c, n * .8) : c, H = 10;
  g.fillStyle = dk('#1a1820'); g.fillRect(x, y - H, 2, H); g.fillStyle = dk('#6a6878'); g.fillRect(x, y - H, 1, H - 1);
  g.fillStyle = dk('#1a1820'); g.fillRect(x - 1, y - H - 2, 4, 2); g.fillStyle = dk('#8a8898'); g.fillRect(x, y - H - 2, 1, 1);
  g.fillStyle = 'rgba(20,14,30,.35)'; g.fillRect(x + 1, y, 3, 1);
  if (dx || dy) { const L = Math.max(Math.abs(dx), Math.abs(dy)); for (let s = 0; s <= L; s++) { const xx = Math.round(x + dx * s / L), yy = Math.round(y + dy * s / L);
      g.fillStyle = dk('#22202a'); g.fillRect(xx, yy - H + 1, 2, 1); g.fillRect(xx, yy - 5, 2, 1); g.fillStyle = dk('#7a7888'); g.fillRect(xx, yy - H, 1, 1);
      if (dx && s % 2 === 1) { g.fillStyle = dk('#2a2832'); g.fillRect(xx, yy - H + 2, 1, H - 3); } } } }
let SMOKE47 = 0;
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !story.s17 || !pre47()) return;
    if (Math.abs(hero.x - 5300) > 700 || Math.abs(hero.y - 3560) > 520) return;
    const e = E47(), P = (name, x, y, hw = 20, hh = 40, occ) => items_.push({x, y, hw, hh, occ, d: () => spr47(name, x, y)}), J = P47.jetty, F = P47.ferry;
    items_.push({x: G47.x0 + G47.w / 2, y: G47.y0 - 40, hw: G47.w / 2, hh: 2, d: () => { field47Night(); ground47(); water47Draw(); }});
    items_.push({x: J.x0 + 10, y: J.y0 - 4, hw: 14, hh: 10, d: () => { jetty47Draw(); pools47(); }});
    for (let y = G47.qy + 18; y < J.y1 + 2; y += 22) { items_.push({x: J.x0 - 1, y: y - 3, hw: 4, hh: 8, d: () => cap47Draw(J.x0 - 1, y - 3)}); items_.push({x: J.x1 + 1, y: y - 3, hw: 4, hh: 8, d: () => cap47Draw(J.x1 + 1, y - 3)}); }
    for (let x = PIER47.x0 + 2; x < PIER47.x1; x += 22) items_.push({x, y: PIER47.y1 + 1, hw: 4, hh: 8, d: () => cap47Draw(x, PIER47.y1 + 1)});
    items_.push({x: F.x0 + 80, y: F.y0, hw: 100, hh: 96, d: () => { ship47Back(); rig47(false); }});
    for (const [i, [mx, my]] of MAST47.entries()) items_.push({x: mx, y: my, hw: 34, hh: 150, d: () => { spr47(i ? 'mastB' : 'mastA', mx, my); if (i) ship47Lamp(); }});
    items_.push({x: F.x0 + 90, y: F.y1 + 6, hw: 100, hh: 40, d: () => { ship47Front(); rig47(true); }});
    items_.push({x: 5480, y: F.y1 + 7, hw: 30, hh: 80, d: () => spr47('jib2', 5470, 3701)});
    for (const [name, x, y] of HOUSE47) P(name, x, y, (ART47[name] ? ART47[name].w : 60) / 2, ART47[name] ? ART47[name].h : 60, true);
    for (const [name, x, y] of PROP47) P(name, x, y, (ART47[name] ? ART47[name].w : 20) / 2, ART47[name] ? ART47[name].h : 20, name === 'stall' || name === 'crates' || name === 'barrels');
    for (const [name, x, y] of PIERPROP47) P(name, x, y, 12, 14);
    for (const [x, y] of BOLL47) P('bollard', x, y, 4, 10);
    for (const [name, x, y] of BOAT47) P(name, x, y, (ART47[name] ? ART47[name].w : 30) / 2, ART47[name] ? ART47[name].h : 16);
    for (const [x, y] of XPOST47) P('xpost', x, y, 16, 54, true);
    for (const [x, y, dx, dy] of RAIL47) items_.push({x, y, hw: 3, hh: 13, d: () => rail47(x, y, dx, dy)});
    items_.push({x: 5300, y: 3762, hw: 80, hh: 200, d: string47});
    const tt = performance.now() / 1000; for (const [x, y, ph] of [[5372, 3804, 0], [5390, 3816, 2], [5196, 3660, 4]]) { const X = x + Math.round(Math.sin(tt * .15 + ph) * 8), Y = y + Math.round(Math.sin(tt * .1 + ph) * 3); items_.push({x: X, y: Y, hw: 6, hh: 12, d: () => spr47('swan', X, Y)}); }
    P('buoy', 5250, 3792, 6, 18); P('stilt', 5146, 3706, 48, 112, true);
    for (const [k, x, y] of BASIN47) P(k, x, y, ART47[k] ? ART47[k].w / 2 : 12, ART47[k] ? ART47[k].h : 16);
    for (const [k, x, y] of [['lily', 5226, 3806], ['lily', 5194, 3742], ['lily', 5248, 3822], ['lily', 5420, 3800], ['reeds', 5158, 3742], ['reeds', 5222, 3790], ['reeds', 5430, 3782]]) P(k, x, y, 7, 16);
    items_.push({x: 5300, y: BR47[0] - 3, hw: 160, hh: 6, d: () => parapet47(false)}); items_.push({x: 5300, y: BR47[1] + 3, hw: 160, hh: 6, d: () => parapet47(true)});
    P('booth', P47.booth[0], P47.booth[1], 18, 52, true); P('nets', P47.nets[0], P47.nets[1], 20, 26); P('pot', P47.fire[0], P47.fire[1], 12, 18);
    for (const [x, y] of P47.crates) P('crates', x, y, 14, 18, true);
    for (const [x, y] of P47.dinghy) P('dinghy', x, y, 32, 26);
    items_.push({x: 5280, y: P47.fav[1] + 1, hw: 6, hh: 30, d: () => spr47('bracket', 5279, 3470)});
    items_.push({x: 5408, y: P47.store[1] + 1, hw: 6, hh: 30, d: () => spr47('bracket', 5407, 3466)});
    items_.push({x: 5318, y: P47.booth[1] + 1, hw: 6, hh: 40, d: () => spr47('bracket', 5318, 3522)});
    P(e.out ? 'coil' : 'coilkid', P47.coil[0], P47.coil[1], 16, 22);
    if (e.out) { const [x, y] = KID47.at(); P('kid', x, y, 8, 22); }
    if (Math.random() < .04) for (const [cx, cy] of [[5132 - 30 + 45, 3482 - 108], [5236 - 44 + 13, 3486 - 108], [5236 - 44 + 69, 3486 - 108]]) puff(cx + Math.random() * 2, cy, 2 + Math.random() * 3, -8 - Math.random() * 4, 'rgba(200,196,190,A)', 0, 0, .45, 1.4);
    if (e.vouch && !e.sq) { boss47.x = BOSS47_JETTY[0]; boss47.y = BOSS47_JETTY[1]; } else if (!e.vouch) { boss47.x = P47.boss[0]; boss47.y = P47.boss[1]; }
    if (e.door) door47.x = P47.door[0] + 18; }; }
{ const nl = n18Lights; n18Lights = function () { const L = nl(); if (!story.s17 || !pre47() || chNight() < .3) return L;
    for (const [x, y] of P47.lamps) L.push([x, y - 30, 50, .95]); L.push([P47.fire[0], P47.fire[1] - 6, 70, 1], [P47.booth[0], P47.booth[1] - 22, 40, .8], [P47.fav[0], P47.fav[1] - 30, 50, .6], [P47.shed[0], P47.shed[1] - 20, 40, .7],
      [P47.store[0] - 12, P47.store[1] - 18, 40, .6], [P47.cook[0] - 16, P47.cook[1] - 16, 36, .6], [5470, 3462, 36, .55], [5098, 3408, 30, .5],
      [5262, 3640, 56, .7], [5290, 3700, 52, .7], [5300, 3610, 40, .55], [5330, 3660, 44, .6], [5380, 3700, 50, .6]); return L; }; }
// followers at the port always stand on walkable ground: on the pier they keep to the planks, anywhere else they're snapped out of walls/water
function snap47() { if (scene !== 'wild' || Math.abs(hero.x - 5300) > 400 || Math.abs(hero.y - 3560) > 300) return; const J = P47.jetty;
  const onJ = (x, y) => x > J.x0 - 2 && x < J.x1 + 2 && y > J.y0 - 4 && y < J.y1;
  for (const p of party) { if (p.fadeIn !== undefined && p.wait > 0 && Math.hypot(p.x - hero.x, p.y - hero.y) < 2) continue;
    if (onJ(hero.x, hero.y) && p.y > J.y0 - 4 && p.y < J.y1 && !onPier47(p.x, p.y) && !(p.x > P47.ferry.x0 && (E47().sq || E47().board))) p.x = Math.max(J.x0 + 5, Math.min(J.x1 - 5, p.x));
    if (!free(p.x, p.y)) { const [x, y] = free27Near(p.x, p.y); p.x = x; p.y = y; if ('tx' in p) { p.tx = x; p.ty = y; } } } }
// the wild scrub laid before this file loaded (grass, flowers, reeds) is lifted off the port's floors once the world is ready
function clean47() { if (G47.clean || typeof WL_READY === 'undefined' || !WL_READY) return; G47.clean = 1;
  for (const o of WL_OBJ.slice()) { if (!(o.x > 5064 && o.x < 5520 && o.y > 3380 && o.y < 3860) || !/^(grass_|bloom|reeds_|bush_|mush_|rock15|boulder15|log_|stump_)/.test(o.s || '')) continue;
    const i = WL_OBJ.indexOf(o); if (i >= 0) WL_OBJ.splice(i, 1); const bk = WL_BUCK.get((o.x >> 8) + ',' + (o.y >> 8)); if (bk) { const j = bk.indexOf(o); if (j >= 0) bk.splice(j, 1); } } }
{ const sa = story13After; let q47 = ''; story13After = function (dt) { sa(dt); try { clean47(); } catch (e) {} if (!story.s17 || !pre47()) return; try { snap47(); } catch (e) {}
    if (on47() && scene === 'cellar47' && !E47().cel && !cut && !convo) { E47().cel = 1; say2([['boy', 'The tunnel ends in a cellar. Crates. Damp. A ladder going up to a square of lamplight.'], ['ranger', 'That\'s the sea, that is.']]); }
    if (on47() && scene === 'wild' && !E47().up && port47() && !cut && !convo) up47();
    if (on47() && E47().vouch && !E47().sq && scene === 'wild' && Math.hypot(hero.x - BOSS47_JETTY[0], hero.y - BOSS47_JETTY[1]) < 40 && !cut && !convo) square47();
    if (on47() && hour > 22.6 && !E47().sq) hour = 22.6;
    const k = JSON.stringify([E47(), S17().debt24]); if (k !== q47) { q47 = k; questSync && questSync(); } }; }
{ const r = v17Region; v17Region = function (x, y) { if (story.s17 && pre47() && x > 5060 && x < 5520 && y > 3360 && y < 3800) return 'The port'; return r(x, y); }; }
window.__k47 = {ev: s => eval(s)};
