// =====================================================================================================================
// v0.29 · MILESTONE 3 "Found", ep 7: THE ARROW TREE (k33.js, loads after k32.js).
//   The arrows from the night bus lead east from the dead stop, across the scrub, to a dead tree on its own, bristling with
//   hundreds of arrows: one for every night someone slept outside the wall. The Ranger is asleep under it. Same gate turned
//   him away, years back; he prefers it out here. The turn: he knew her. For years she left food on a post at the ranch's
//   edge for him, and never once asked his name. He owes her, so he comes. The boy pulls one arrow out and keeps it.
// Replaces k32's placeholder: meet32() is a no-op, the Ranger sleeps under the tree (RNG17.st = 'tree33' / 'tree33w'),
// never at CAMP_BACK, until he joins. Art: art-m3/m3props.js (arrowtree, rcamp, foodpost), painted into canvases at load.
// =====================================================================================================================
// ---- art: m3props.js's m3Paint, scoped, painted with a copy of v17Paint's mk into one canvas per sprite ----------------------------
const M3P33 = (() => {
// m3props.js · Scape M3 "Found" (eps 7-9) props, painted with the sprite-maker-v17 mk API.
// Same rulebook: 3/4, light top-left, coloured outlines, 3-4 tone ramps, a lit top lip, a dark ground line, chunky shapes.
// Usage: m3Paint(mk) where mk(name, w, h, ax, ay, fn, opt) is v17Paint's own mk (needs the global inPoly the maker uses).
// No text anywhere: carved names are scratch-marks only.
function m3Paint(mk) {
  // a tiny seeded RNG so every load paints the same arrows / carvings
  const rng = seed => () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  const G = ['#9ccc5c', '#7cb944', '#5e9a40', '#467832'];
  const DRY = ['#d8c47a', '#b8a058', '#8e7a40'];                    // dry scrub grass
  const tuft = (S, x, y, P = G) => { S.px(x, y, P[2]); S.px(x + 1, y - 1, P[1]); S.px(x + 2, y, P[2]); S.px(x + 1, y - 2, P[0]); S.px(x + 3, y - 1, P[1]); };
  // a thick limb: a run of discs, lit on its upper-left, shadowed lower-right
  const limb = (S, x0, y0, x1, y1, r0, r1, P) => {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2 || 1;
    for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, r = r0 + (r1 - r0) * t;
      S.ell(x, y, Math.max(.6, r), Math.max(.6, r), (px, py) => { const dx = px + .5 - x, dy = py + .5 - y, s = (dx + dy * .6) / Math.max(1, r);
        return s < -.55 ? P[0] : s < .15 ? P[1] : s < .7 ? P[2] : P[3]; }); }
  };

  // =====================================================================================================================
  // 7 · THE ARROW TREE: a dead, silvered gum with hundreds of arrows in it, all from the same side, one for every night
  //     someone slept outside the wall. The arrows are drawn after the outline (opt.post) so they stay crisp 1px shafts.
  const WOOD = ['#a8988a', '#7e6e64', '#5e5050', '#443a40'];        // silvered dead wood
  const TREE_LIMBS = [  // x0,y0,x1,y1,r0,r1
    [35, 86, 34, 56, 7, 5], [34, 58, 30, 40, 5, 4], [30, 42, 18, 22, 3.5, 2], [18, 23, 10, 12, 2, 1], [18, 23, 20, 9, 1.6, .8],
    [31, 44, 44, 26, 3.5, 2.2], [44, 27, 54, 14, 2.2, 1.2], [44, 27, 40, 10, 1.6, .8], [54, 15, 60, 8, 1.2, .7],
    [34, 54, 50, 46, 3, 1.6], [50, 46, 62, 40, 1.6, .9], [33, 62, 18, 55, 3, 1.6], [18, 55, 8, 50, 1.6, .8],
    [26, 32, 24, 18, .9, .7], [36, 36, 38, 22, 1.8, .9], [38, 22, 36, 8, 1, .6], [11, 13, 6, 6, .8, .6], [60, 9, 64, 4, .7, .6],
  ];
  const ARROW_SEED = 7;
  mk('arrowtree', 70, 92, 35, 88, S => {
    S.ell(35, 87, 14, 3, (x, y) => x < 30 ? WOOD[2] : WOOD[3]);                         // root flare
    for (const [x0, y0, x1, y1] of [[28, 86, 20, 89], [42, 86, 52, 89], [33, 87, 30, 90]]) limb(S, x0, y0, x1, y1, 2.2, .8, WOOD);
    for (const L of TREE_LIMBS) limb(S, ...L, WOOD);
    // bark cracks running up the trunk (long, dark), and a split where a limb tore away long ago
    for (const cx of [31, 35, 39]) for (let y = 60; y < 86; y++) if ((y + cx) % 7 < 5) S.px(cx + Math.round(Math.sin(y / 5 + cx) * .8), y, WOOD[3]);
    S.ell(37, 70, 1.6, 3, '#3a3036'); S.px(36, 68, WOOD[2]);                             // a knot-hole
    for (let x = 22; x < 50; x += 3) tuft(S, x + (x % 2), 90, DRY);
  }, {o: '#2e2430', b: [[[-8, 1], [8, 1], [8, -4], [-8, -4]]], s: ['blob', 0, 0, 16, 3],
    post: S => {
      // Arrows go in AFTER the outline so each one stays a crisp 1px shaft. Each is stuck at the silhouette's edge and
      // stands out into the air, so the tree bristles; most came from the right (the haven side), a few from the left.
      const r = rng(ARROW_SEED), wood = new Set(WOOD.concat(['#3a3036', '#2e2430']));
      const SH = '#ecdcb0', SHD = '#5a4638', NK = '#3a2a22';
      const arrow = (x, y, dx, dy, len, red) => {
        for (let i = 1; i <= len; i++) { const px = Math.round(x + dx * i), py = Math.round(y + dy * i);
          if (!S.get(px, py + 1)) S.px(px, py + 1, SHD); S.px(px, py, SH); }
        const fx = Math.round(x + dx * (len + 1)), fy = Math.round(y + dy * (len + 1));
        S.px(fx, fy, red ? '#d04a3c' : '#fbf6ea'); S.px(fx, fy - 1, red ? '#e8705c' : '#fbf6ea'); S.px(fx, fy + 1, red ? '#8a2a24' : '#c8bca8');
      };
      let n = 0;
      for (let t = 0; t < 40000 && n < 400; t++) {
        const x = Math.floor(r() * 70), y = Math.floor(4 + r() * 82);
        if (!wood.has(S.get(x, y))) continue;
        const right = r() < .72, ang = (right ? 0 : Math.PI) + (r() - .5) * .9 * (right ? 1 : -1) - (right ? .15 : -.15);
        const dx = Math.cos(ang), dy = -Math.sin(ang), len = 4 + Math.floor(r() * 3);
        let ok = true;   // the whole arrow must stand in clear air, clear of other arrows
        for (let i = 1; i <= len + 1; i++) for (const e of [0]) { const q = S.get(Math.round(x + dx * i), Math.round(y + dy * i) + e); if (q) { ok = false; break; } }
        if (!ok) continue;
        if (y < 24 && r() < .3) continue;                                    // thinner up in the twigs
        arrow(x, y, dx, dy, len, r() < .2); n++;
      }
      // and on the trunk's face, arrows that came straight at us: just a nock and a feather, dozens of them
      for (let t = 0, m = 0; t < 4000 && m < 40; t++) {
        const x = Math.floor(r() * 70), y = Math.floor(30 + r() * 56);
        if (![WOOD[0], WOOD[1], WOOD[2]].includes(S.get(x, y)) || ![WOOD[0], WOOD[1], WOOD[2]].includes(S.get(x + 1, y + 1))) continue;
        S.px(x, y, r() < .25 ? '#c04a3c' : '#d8ccb4'); S.px(x + 1, y + 1, NK); m++;
      }
      // a few spent ones in the dirt at the foot, all leaning the same way
      for (const [x, y] of [[10, 89], [16, 91], [52, 90], [57, 88], [47, 92], [22, 92]]) arrow(x, y, .8, -.6, 4, false);
    }});

  // =====================================================================================================================
  // 7 · THE RANGER'S CAMP: a bedroll, a sack of old-world things, a ring of blackened stones with embers in it
  const STN = ['#c8c4bc', '#a09a92', '#787068', '#565058'];
  mk('rcamp', 48, 28, 24, 25, S => {
    // the bedroll: a long oilcloth swag, a blanket folded back at the head, a rolled pillow
    S.poly([[3, 20], [27, 20], [29, 25], [5, 25]], (x, y) => y === 20 ? '#8a9a6a' : y > 23 ? '#4e5a3c' : x > 25 ? '#56623e' : '#6e7e52');
    S.poly([[3, 20], [12, 20], [13, 25], [5, 25]], (x, y) => y === 20 ? '#e07a5e' : (x + y) % 4 === 0 ? '#7a2e2a' : y > 23 ? '#8a3430' : '#b84a3c');   // the red blanket
    for (let y = 21; y < 25; y++) S.px(9 + (y - 21) * .25, y, '#e8d8a8');                 // its cream stripe
    S.ell(5, 21, 3, 2, (x, y) => y < 20 ? '#f0e6cc' : x > 5 ? '#b0a080' : '#d8ccae');      // pillow roll
    // the sack, slumped, with old-world things showing: a green bottle, a hubcap, a bent antenna, a tin
    S.ell(36, 15, 6, 6.5, (x, y) => (x + y) % 5 === 0 ? '#8a7048' : y < 11 ? '#d8b880' : x > 38 ? '#8e7248' : '#b8955e');
    S.rect(32, 19, 10, 3, (i, j) => j === 0 ? '#a8885a' : '#7a5e3a');
    S.rect(34, 6, 3, 4, (i, j) => i === 0 ? '#8ae0a0' : i === 2 ? '#2e7a50' : '#4aa870'); S.rect(35, 4, 1, 2, '#2e7a50');   // bottle
    S.ell(40, 8, 3, 2, (x, y) => y < 8 ? '#e8ecf0' : '#9ca4b0'); S.px(40, 8, '#6a7280');  // hubcap
    S.line(37, 8, 43, 1, '#c8ccd4'); S.px(43, 1, '#e8c060');                              // antenna
    S.rect(31, 18, 3, 3, (i, j) => j === 0 ? '#e8ecf0' : i === 2 ? '#7a8490' : '#b0b8c4');   // a tin
    // the fire ring: stones round a dark ash bed, a few sticks, embers
    S.ell(20, 13, 9, 4.4, (x, y) => y < 11 ? STN[0] : y > 14 ? STN[2] : STN[1]);          // a ring of stones, touching
    S.ell(20, 13, 6.4, 2.6, '#3a3036'); S.ell(20, 13.4, 5.4, 1.9, (x, y) => (x + y) % 3 ? '#5a4e4e' : '#6e625e');   // the ash bed
    for (let k = 0; k < 10; k++) { const th = k / 10 * Math.PI * 2 + .3; S.px(20 + Math.cos(th) * 7.8, 13 + Math.sin(th) * 3.6, STN[3]); }   // the joins
    S.line(17, 13, 23, 11, '#6a4a30'); S.line(18, 11, 22, 14, '#7a5636');
    S.px(20, 12, '#f0a040'); S.px(19, 13, '#d85a30'); S.px(21, 11, '#ffd070'); S.px(22, 13, '#d85a30');   // embers
    for (let x = 2; x < 46; x += 5) tuft(S, x, 27, DRY);
  }, {o: '#2e2228', b: [[[-21, 1], [19, 1], [19, -12], [-21, -12]]], s: ['blob', 0, 0, 22, 3]});
  // the Ranger's wisp of smoke over it, 2 frames, drawn ghost-light (no outline) for an overlay above rcamp's ring at (20,8)
  for (let f = 0; f < 2; f++) mk('rcampsmoke' + f, 7, 12, 3, 11, S => {
    const P = ['rgba(220,214,210,.55)', 'rgba(200,196,196,.35)', 'rgba(190,186,190,.2)'];
    for (let y = 0; y < 11; y++) { const x = 3 + Math.round(Math.sin((y + f * 3) / 2.2) * 1.6); S.px(x, y, P[y < 4 ? 2 : y < 8 ? 1 : 0]); if (y > 5) S.px(x + 1, y, P[2]); }
  }, {outline: false});

  // =====================================================================================================================
  // 7 · THE FOOD POST: a grey fence post at the ranch's edge, a little shelf nailed on top, a cloth bundle tied up on it
  mk('foodpost', 16, 34, 8, 32, S => {
    S.rect(6, 12, 4, 20, (i, j) => i === 0 ? '#b8aa98' : i === 3 ? '#5e5450' : (j + i * 3) % 6 === 0 ? '#6e6460' : '#8e8278');   // post
    S.px(7, 18, '#4a4044'); S.px(8, 25, '#4a4044');                                        // nail holes
    S.rect(2, 10, 12, 2, (i, j) => j === 0 ? '#d8c8a8' : '#9a8668'); S.rect(2, 12, 12, 1, '#6e5e48');   // the shelf
    S.line(4, 13, 6, 15, '#7a6a52'); S.line(11, 13, 9, 15, '#5e5040');                     // its brackets
    // the bundle: a blue-checked cloth knotted at the top, a tin cup beside it
    S.ell(7, 7, 5, 3.2, (x, y) => (Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? (x > 8 ? '#5e7ea0' : '#86a6c8') : (x > 8 ? '#c8ccd4' : '#eceee8'));
    S.px(4, 4, '#86a6c8'); S.px(3, 3, '#a8c0d8'); S.px(10, 4, '#5e7ea0'); S.px(11, 3, '#5e7ea0');   // the knot's two ears
    S.rect(6, 4, 3, 1, '#4e6a8a'); S.px(7, 3, '#a8c0d8');
    S.rect(12, 6, 2, 4, (i, j) => j === 0 ? '#e8ecf0' : i === 1 ? '#7a8490' : '#b0b8c4');   // tin cup
    for (const x of [1, 6, 11]) tuft(S, x, 33);
  }, {o: '#2e2630', b: [[[-2, 1], [2, 1], [2, -2], [-2, -2]]], s: ['blob', 0, 0, 5, 2]});

  // =====================================================================================================================
  // 8 · GRANDMA'S LAMP, COLD: a brass hurricane lamp, glass smoked and empty, wick trimmed short, nothing lit
  mk('lampcold', 14, 20, 7, 19, S => {
    S.line(4, 3, 4, 6, '#8a6a30'); S.line(9, 3, 9, 6, '#8a6a30'); S.line(5, 1, 8, 1, '#c8a050'); S.px(4, 2, '#c8a050'); S.px(9, 2, '#8a6a30');   // bail handle
    S.rect(4, 5, 6, 2, (i, j) => j === 0 ? '#f0d080' : i > 3 ? '#8a6a30' : '#c8a050');     // the cap
    S.ell(7, 10, 3.6, 3.6, (x, y) => x < 5 && y < 9 ? '#dce6e4' : x > 8 ? '#5e6a70' : '#8a9ca0');   // the cold glass globe
    S.px(5, 8, '#f4fafa'); S.px(5, 9, '#f4fafa');                                         // a glint (no flame)
    S.rect(6, 11, 2, 2, '#3a3036'); S.px(6, 10, '#1e1a20');                                // the wick, trimmed short
    for (const x of [4, 10]) S.line(x, 8, x, 12, '#a88440');                               // the guard wires
    S.rect(3, 13, 8, 4, (i, j) => j === 0 ? '#f0d080' : i === 0 ? '#d8b060' : i > 5 ? '#7a5a28' : '#b8903e');   // the brass font
    S.px(10, 15, '#e8c060'); S.px(11, 15, '#8a6a30');                                      // wick key
    S.rect(2, 17, 10, 1, '#8a6a30');                                                       // base rim
  }, {o: '#2a2024', b: [[[-3, 1], [3, 1], [3, -2], [-3, -2]]], s: ['blob', 0, 0, 5, 1]});

  // =====================================================================================================================
  // 9 · THE FOUNDING ROOTS: under the haven's tree. The great roots come down out of the earth wall and spread over the
  //     chamber floor. Every root has a family's name cut into it (scratches only, never letters). One root is cut
  //     clean through; from its stump a small green shoot comes up.
  const ROOT = ['#c89a68', '#9a6c44', '#704a30', '#4c3026'];       // living root bark
  const EARTH = ['#5e4636', '#4a3628', '#382a24', '#281c20'];
  const CUT = ['#f4e2b8', '#dcbc8a', '#b08458'];                    // fresh-cut heartwood: pale centre, rings
  const SHOOT = ['#d4f488', '#8ccc58', '#4e9a3c'];
  // a root along a smooth path (Catmull-Rom through pts), tapering r0 -> r1, with bark grooves running along it
  const rootPath = (S, pts, r0, r1, P = ROOT) => {
    const seg = []; for (let k = 0; k < pts.length - 1; k++) { const p0 = pts[Math.max(0, k - 1)], p1 = pts[k], p2 = pts[k + 1], p3 = pts[Math.min(pts.length - 1, k + 2)];
      for (let t = 0; t < 1; t += .05) { const t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => .5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
        seg.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
    seg.push(pts[pts.length - 1]);
    seg.forEach(([x, y], k) => { const r = r0 + (r1 - r0) * k / (seg.length - 1);
      S.ell(x, y, r, r, (px, py) => { const dx = px + .5 - x, dy = py + .5 - y, s = (dx + dy * .5) / Math.max(1, r);
        return s < -.5 ? P[0] : s < .25 ? P[1] : s < .75 ? P[2] : P[3]; }); });
    return seg;
  };
  const grooves = (S, seg, r0, r1, seed) => { const rr = rng(seed);
    for (let k = 2; k < seg.length - 2; k++) { const [x, y] = seg[k], [x2, y2] = seg[k + 1], r = r0 + (r1 - r0) * k / (seg.length - 1);
      const nx = -(y2 - y), ny = x2 - x, l = Math.hypot(nx, ny) || 1;
      for (const off of [-.35, .3]) if ((k + Math.floor(off * 10)) % 5 < 3 && r > 2) S.px(x + nx / l * r * off, y + ny / l * r * off, ROOT[3]);
      if (rr() < .04 && r > 3) S.px(x - nx / l * r * .4, y - ny / l * r * .4, ROOT[0]); } };
  // a family's name: a shaved pale patch with lines of cut dashes in it. Deliberately illegible, never letters.
  const carve = (S, x, y, seed) => { const r = rng(seed);
    S.rect(x, y, 7, 5, (i, j) => j === 0 ? CUT[0] : i === 6 || j === 4 ? CUT[2] : CUT[1]);
    for (const row of [1, 3]) { let cx = x + 1; while (cx < x + 6) { const l = 1 + Math.floor(r() * 2); for (let k = 0; k < l && cx + k < x + 6; k++) S.px(cx + k, y + row, '#5a3a28'); cx += l + 1; } } };
  mk('foundroot', 124, 76, 62, 72, S => {
    // the earth wall of the chamber: a ragged ceiling line, a ragged foot where it meets the floor
    const top = x => 4 + Math.round(Math.sin(x / 9) * 2 + Math.sin(x / 3.7));
    const foot = x => 34 + Math.round(Math.sin(x / 11 + 1) * 3 + Math.sin(x / 4.3) * 1.2);
    for (let x = 0; x < 124; x++) for (let y = top(x); y <= foot(x); y++)
      S.px(x, y, y === top(x) ? EARTH[0] : ((x * 7 + y * 13) % 53 === 0) ? EARTH[0] : ((x * 5 + y * 3) % 37 === 0) ? EARTH[3] : ((x + y * 2) % 11 === 0 && y % 4 === 0) ? EARTH[2] : y > foot(x) - 4 ? EARTH[2] : EARTH[1]);
    for (const [x, y] of [[8, 16], [40, 12], [96, 10], [116, 24], [26, 27], [82, 28], [58, 20]]) S.ell(x, y, 2.2, 1.5, (px, py) => py < y ? '#8a7a6a' : '#5e5250');
    for (const [x, y] of [[20, 10], [64, 8], [104, 16]]) S.line(x, y, x + 1, y + 6, '#7a5a40');   // root hairs hanging out of the earth
    // the roots, each a family: out of the wall, down, and away across the floor
    const R = [
      [[[10, 3], [12, 18], [8, 36], [2, 50], [3, 62]], 5, 2.2],
      [[[32, 3], [30, 20], [26, 40], [16, 54], [6, 70]], 6.5, 2.4],
      [[[50, 2], [50, 22], [46, 44], [40, 58], [34, 72]], 6, 2.6],
      [[[94, 2], [92, 22], [96, 42], [104, 58], [112, 70]], 6.5, 2.4],
      [[[114, 4], [112, 20], [116, 38], [121, 52]], 4.5, 2],
    ];
    const segs = R.map(([pts, r0, r1]) => [rootPath(S, pts, r0, r1), r0, r1]);
    segs.forEach(([seg, r0, r1], k) => grooves(S, seg, r0, r1, 31 + k));
    // side rootlets across the floor
    for (const pts of [[[26, 44], [36, 50], [44, 52]], [[96, 46], [88, 54], [82, 62]], [[48, 50], [56, 60], [58, 68]], [[8, 40], [16, 46]]]) rootPath(S, pts, 1.8, .8);
    // THE CUT ROOT (front and centre): it comes out of the wall and stops dead in a clean pale face...
    const up = rootPath(S, [[72, 1], [72, 14], [70, 28]], 7.5, 7); grooves(S, up, 7.5, 7, 41);
    const face = (cx, cy, rx) => S.ell(cx, cy, rx, rx * .45, (x, y) => { const d = ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / (rx * .45)) ** 2;
      return d > .72 ? CUT[2] : d > .3 ? CUT[1] : d > .12 ? CUT[2] : CUT[0]; });
    face(70, 30, 7);
    // ...and below, after a gap of nothing, the rest of it lies on the floor as a stump, cut just as clean
    const dn = rootPath(S, [[70, 46], [72, 56], [80, 64], [92, 70]], 7, 2.6); grooves(S, dn, 7, 2.6, 43);
    face(70, 45, 7);
    // carved names, one per root; his line's is on the cut root, above the cut
    carve(S, 9, 20, 3); carve(S, 26, 24, 5); carve(S, 46, 26, 9); carve(S, 89, 24, 11); carve(S, 110, 22, 13); carve(S, 67, 13, 17);
    // the shoot, up out of the stump's face: a pale stem, two leaves, a bud
    S.px(71, 44, SHOOT[2]); S.px(71, 43, SHOOT[1]); S.px(71, 42, SHOOT[1]); S.px(70, 41, SHOOT[1]); S.px(70, 40, SHOOT[0]);
    S.rect(67, 41, 3, 1, SHOOT[1]); S.px(68, 40, SHOOT[0]); S.px(67, 42, SHOOT[2]);
    S.rect(72, 41, 3, 1, SHOOT[1]); S.px(73, 40, SHOOT[0]); S.px(74, 42, SHOOT[2]);
    // ground lines under the floor roots
    for (const [x, y, w] of [[1, 64, 6], [4, 72, 8], [31, 74, 8], [88, 72, 10], [110, 72, 8], [118, 54, 5]]) S.rect(x, y, w, 1, '#1e1418');
  }, {o: '#24161a', b: [[[-60, 0], [60, 0], [60, -38], [-60, -38]]], s: null});

  // =====================================================================================================================
  // 8 · THE HUM: dungeon 2's creature, mostly heard. A faint, half-there shape in total black: two dim glints and the
  //     soft rings of its hum. Ghost-light only (translucent, no outline), 3 frames: humwisp, humwisp1, humwisp2.
  for (let f = 0; f < 3; f++) mk(f ? 'humwisp' + f : 'humwisp', 32, 24, 16, 20, S => {
    const body = (a) => `rgba(120,110,190,${a})`;
    // the body: barely there, a low hunched oval, darker at its heart
    S.ell(16, 14 - (f === 1 ? 1 : 0), 8, 5, (x, y) => { const d = Math.hypot((x + .5 - 16) / 8, (y + .5 - 14) / 5); return body((.28 * (1 - d) + .04).toFixed(2)); });
    S.ell(16, 16, 5, 2, 'rgba(20,16,40,.35)');
    // two eye-glints, the only sure thing (blink shut on frame 2)
    if (f !== 2) { S.px(13, 12 - (f === 1 ? 1 : 0), 'rgba(170,240,230,.9)'); S.px(18, 12 - (f === 1 ? 1 : 0), 'rgba(170,240,230,.9)'); S.px(13, 13 - (f === 1 ? 1 : 0), 'rgba(110,200,200,.4)'); S.px(18, 13 - (f === 1 ? 1 : 0), 'rgba(110,200,200,.4)'); }
    else { S.px(13, 12, 'rgba(110,200,200,.35)'); S.px(18, 12, 'rgba(110,200,200,.35)'); }
    // the hum: broken rings going out from it, each frame one step further and fainter
    for (let k = 0; k < 2; k++) { const rr = 9 + ((f + k * 1.5) % 3) * 2.4, a = (.42 - ((f + k * 1.5) % 3) * .12).toFixed(2);
      for (let t = 0; t < 64; t++) { const th = t / 64 * Math.PI * 2; if ((t + f * 3 + k * 5) % 8 > 4) continue;
        const x = 16 + Math.cos(th) * rr * 1.25, y = 14 + Math.sin(th) * rr * .6; S.px(x, y, `rgba(150,220,220,${a})`); } }
  }, {outline: false, b: [], s: null});
}
return m3Paint; })();
const ART33 = {};
{ const mk = (name, w, h, ax, ay, fn, opt = {}) => {
    const buf = new Array(w * h).fill(null);
    const S = {w, h,
      px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) buf[y * w + x] = c || null; },
      get(x, y) { return x >= 0 && y >= 0 && x < w && y < h ? buf[y * w + x] : null; },
      rect(x, y, ww, hh, c) { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) S.px(x + i, y + j, typeof c === 'function' ? c(i, j) : c); },
      poly(pts, c) { let a = 1e9, b = 1e9, e = -1e9, f = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); e = Math.max(e, x); f = Math.max(f, y); }
        for (let y = Math.floor(b); y <= f; y++) for (let x = Math.floor(a); x <= e; x++) if (inPoly(x + .5, y + .5, pts)) S.px(x, y, typeof c === 'function' ? c(x, y) : c); },
      ell(ex, ey, rx, ry, c) { for (let y = Math.floor(ey - ry); y <= ey + ry; y++) for (let x = Math.floor(ex - rx); x <= ex + rx; x++) if (((x + .5 - ex) / rx) ** 2 + ((y + .5 - ey) / ry) ** 2 <= 1) S.px(x, y, typeof c === 'function' ? c(x, y) : c); },
      line(x0, y0, x1, y1, c) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) S.px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c); }};
    fn(S);
    if (opt.outline !== false) { const oc = opt.o || '#3a2a22', add = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!buf[y * w + x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const q = S.get(x + dx, y + dy); return q && q !== '#000001'; })) add.push(y * w + x);
      for (const i of add) buf[i] = oc; }
    if (opt.post) opt.post(S);
    const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d');
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = buf[y * w + x]; if (!k || k === '#000001') continue; q.fillStyle = k; q.fillRect(x, y, 1, 1); }
    ART33[name] = {c, ax, ay, s: opt.s || null};
  };
  try { M3P33(mk); } catch (err) { console.warn('k33 art', err); } }
const spr33 = nt24(function (name, x, y, al) { const A_ = ART33[name]; if (!A_) return; x = Math.round(x); y = Math.round(y);
  if (A_.s && A_.s[0] === 'blob') { g.fillStyle = 'rgba(20,14,40,.28)'; g.beginPath(); g.ellipse(x + A_.s[1] + 2, y + A_.s[2] + 1, A_.s[3], A_.s[4], 0, 0, 7); g.fill(); }
  const ga = g.globalAlpha; if (al != null) g.globalAlpha = ga * al; g.drawImage(A_.c, x - A_.ax, y - A_.ay); g.globalAlpha = ga; });
// ---- places --------------------------------------------------------------------------------------------------------------------
// The tree stands on its own out in the dry scrub south-east of the dead bus stop, well off the highway, nowhere near a wall.
// His camp is tucked in on its lee side. The food post is on the ranch track, just outside the ranch's north-east corner.
const TREE33 = {x: 2440, y: 3780};
const CAMP33 = {x: TREE33.x + 34, y: TREE33.y + 18};
const SLEEP33 = {x: CAMP33.x + 6, y: CAMP33.y - 5};          // his feet, on the bedroll; his head lies to the west
const UP33 = {x: CAMP33.x + 30, y: CAMP33.y + 6};            // where he stands once he's awake
const POST33 = {x: 1556, y: 3420};
PK22_KEEP.push([TREE33.x, TREE33.y, 150], [POST33.x, POST33.y, 40]);
const E33 = () => E32();
// the arrows in the ground now lead from the stop across the scrub to the tree (k32 draws MARKS32; we draw them pointing along the path)
MARKS32.length = 0; MARKS32.push([2034, 3630], [2098, 3652], [2162, 3676], [2226, 3698], [2288, 3720], [2346, 3742], [2392, 3768]);
const markDir33 = i => { const a = MARKS32[i], b = MARKS32[i + 1] || [TREE33.x, TREE33.y]; const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; return [dx / d, dy / d]; };
const mark33 = nt24(function (x, y, ux, uy) { const tx = x - ux * 9, ty = y - uy * 9, hx = x + ux * 8, hy = y + uy * 8;
  g.fillStyle = 'rgba(30,20,20,.3)'; g.fillRect(Math.round(tx), Math.round(ty) + 2, Math.round(hx - tx) || 1, 1);
  g.strokeStyle = '#3a2a22'; g.lineWidth = 3; g.beginPath(); g.moveTo(tx, ty); g.lineTo(hx, hy); g.stroke(); g.strokeStyle = '#b08050'; g.lineWidth = 1; g.beginPath(); g.moveTo(tx, ty - .5); g.lineTo(hx, hy - .5); g.stroke();
  g.fillStyle = '#3a2a22'; g.fillRect(Math.round(hx) - 1, Math.round(hy) - 2, 4, 4); g.fillStyle = '#9aa0a8'; g.fillRect(Math.round(hx), Math.round(hy) - 1, 2, 2);
  g.fillStyle = '#3a2a22'; g.fillRect(Math.round(tx) - 3, Math.round(ty) - 3, 6, 6); g.fillStyle = '#f4ece0'; g.fillRect(Math.round(tx) - 2, Math.round(ty) - 2, 4, 4); g.fillStyle = '#c84a3a'; g.fillRect(Math.round(tx) - 2, Math.round(ty), 4, 1); });
// ---- the placeholder goes: no fire under the back wall ------------------------------------------------------------------------------
meet32 = function () {};
// ---- the Ranger: asleep under the tree until you wake him, then up beside it until he joins -------------------------------------------
{ const rs1 = rangerStep; rangerStep = function (dt) { const S = story, e = E33();
    if (S.dogGone && !S.ranger && e.arrows) { const st = e.woke33 ? 'tree33w' : 'tree33';
      if (RNG17.st !== st) { RNG17.st = st; if (st === 'tree33') rngAt(SLEEP33.x, SLEEP33.y, 0); else rngAt(UP33.x, UP33.y, 0); }
      if (st === 'tree33w') rangerNpc.dir = Math.abs(hero.x - rangerNpc.x) > Math.abs(hero.y - rangerNpc.y) ? (hero.x < rangerNpc.x ? 1 : 2) : (hero.y < rangerNpc.y ? 3 : 0);
      return; }
    return rs1(dt); }; }
// asleep: his head on the camp's pillow, the rest of him a lump under the red blanket and the swag; a slow z now and then
const rngSleep33 = nt24(function () { const X = CAMP33.x - 24, Y = CAMP33.y - 25, r = (lx, ly, w, h, c) => { g.fillStyle = c; g.fillRect(X + lx, Y + ly, w, h); };
  const br = Math.sin(anim * 1.6) > .2 ? 1 : 0;                                    // breathing: the lump rises a pixel
  r(8, 15 - br, 20, 9 + br, '#2e2228'); r(9, 16 - br, 18, 7 + br, '#6e7a4a'); r(9, 16 - br, 18, 2, '#8a9660'); r(9, 22, 18, 1, '#55603a'); r(24, 17 - br, 2, 5 + br, '#5e6a40');
  r(8, 15 - br, 7, 9 + br, '#2e2228'); r(9, 16 - br, 5, 7 + br, '#a8423a'); r(9, 16 - br, 5, 2, '#c45a48'); r(13, 16 - br, 1, 7 + br, '#82302c');
  r(1, 14, 8, 8, '#2e2228'); r(2, 15, 6, 6, '#4a3226'); r(2, 15, 4, 2, '#5e4230'); r(3, 18, 4, 3, '#e0b090'); r(3, 18, 1, 3, '#c89070'); r(4, 19, 2, 1, '#6a4a3a'); r(7, 17, 1, 3, '#c89070');
  const k = (anim * .45) % 1; if (k < .85) { g.save(); g.globalAlpha = .8 * Math.sin(k / .85 * Math.PI); g.fillStyle = '#f4f0fa'; const zx = Math.round(X + 6 + k * 8), zy = Math.round(Y + 10 - k * 16);
    g.fillRect(zx, zy, 4, 1); g.fillRect(zx + 2, zy + 1, 1, 1); g.fillRect(zx + 1, zy + 2, 1, 1); g.fillRect(zx, zy + 3, 4, 1); g.restore(); } });
{ const rd0 = rangerDraw; rangerDraw = function (out, a, b, t) {
    if (scene === 'wild' && (RNG17.st === 'tree33' || RNG17.st === 'tree33w')) {
      if (RNG17.st === 'tree33') out.push({x: CAMP33.x, y: CAMP33.y - 7.5, hw: 16, hh: 10, d: () => rngSleep33()});
      else out.push({x: rangerNpc.x, y: rangerNpc.y, hw: 8, hh: 31, d: () => drawMember({id: 'ranger', x: rangerNpc.x, y: rangerNpc.y, dir: rangerNpc.dir, moving: false, walk: 0, shot: 0}, a, b, t)});
      return; }
    return rd0(out, a, b, t); }; }
// ---- the story ---------------------------------------------------------------------------------------------------------------------
const TREE33_LOOK = ['Arrows from the foot of it to the last thin branch. Some as grey as the wood. Some still have colour in the feathers.',
  'Low down they\'re packed close. Higher up they\'re further apart, like whoever shot them got taller.',
  'The newest ones are on the side that faces the haven.'];
const TREE33_GAP = 'Low down, where they\'re thickest, one small clean hole. Where yours came out.';   // r2 · after-state
function arrive33() { const e = E33(); if (e.saw33) return; e.saw33 = 1; questSync();
  say('A dead tree out on its own, grey as bone. Arrows in it. Hundreds of them.', 4.2); }
function wake33() { const e = E33(); if (e.woke33) return;
  say2([['boy', 'A man asleep on a bedroll in the lee of the tree. Boots on. A bow where his hand can find it.'],
    ['boy', 'You crouch down. Before you can say anything his eyes are open.'],
    ['ranger', 'You followed them.'], ['boy', 'They were in the ground. All pointing here.'], ['ranger', 'I pick them up, mostly. Was tired.'],
    ['boy', 'On the highway. Those things. That was you.'], ['ranger', 'You were sitting at a dead stop. At night. On your own.'], ['ranger', 'Don\'t, again.'],
    ['boy', 'What\'s the tree?'], ['ranger', '(He looks up at it like he\'d forgotten it was there.)'], ['ranger', 'One for every night out here.'],
    ['boy', 'Out of where?'], ['ranger', 'Out of the wall.'], ['boy', 'They wouldn\'t let me in. Not past one o\'clock.'], ['ranger', 'Same gate. Years back.'],
    ['ranger', 'Could\'ve tried the next haven. Didn\'t bother. I like it out here.'],
    ['boy', 'You start counting the arrows on the lowest branch. You get to forty. It\'s one branch.'], ['ranger', 'Don\'t count them.'],
    ['ranger', '...You\'re the ranch kid.'], ['boy', 'How do you know that?'],
    ['ranger', 'There\'s a post on the track at the top of her place. Every few nights, something on it.'], ['ranger', 'Bread. Plums. Eggs done up in a cloth. Tea in a tin cup, if it was cold.'],
    ['ranger', 'Years of it. She never once asked my name.'], ['boy', 'She doesn\'t ask. She just leaves it there.'], ['ranger', 'Yeah.'],
    ['boy', 'She\'s gone. The house was empty when I got back.'], ['ranger', '(He doesn\'t say anything for a while.)'], ['ranger', 'Post\'s been bare four nights. I went to look. Found you instead.'],
    ['ranger', 'More of those things come up every night. Out of a mound where the ground hums. You feel it in your teeth.'],
    ['ranger', 'Last time I saw her lamp, it was out there. Moving. In the dark.'],
    ['ranger', '(He sits up and starts rolling the bedroll, tight, the way you do when you\'ve done it a thousand times.)'],
    ['ranger', 'I owe her about a thousand dinners. So I\'m coming.']],
    () => { e.woke33 = 1; RNG17.st = 'off'; questSync(); saveGame('tree-woke'); }); }
function pull33() { const e = E33(); if (e.pull33) return;
  say2([['boy', 'You pick one low down, where they\'re thickest. It comes out of the wood with a small dry sound.'],
    ['boy', 'Grey shaft. The feathers worn soft as a moth.'], ['ranger', '(He watches you put it away. He doesn\'t tell you to put it back.)'],
    ['ranger', 'That one was a cold night.'], ['ranger', 'Come on, then.']],
    () => { items.add('arrow33'); e.pull33 = 1; beat('ranger'); RNG17.st = 'off'; S17().outT = 0; questSync(); saveGame('ranger'); setTimeout(() => kcHint17('pass'), 600); }); }
INTERACT.wild.push({x: () => SLEEP33.x - 14, y: () => SLEEP33.y + 4, r: 24, label: 'to wake him', badge: () => [SLEEP33.x - 14, SLEEP33.y - 26], when: () => RNG17.st === 'tree33' && !convo, act: wake33});
INTERACT.wild.push({x: () => rangerNpc.x, y: () => rangerNpc.y + 2, r: 22, label: 'to talk', badge: () => [rangerNpc.x, rangerNpc.y - 36], when: () => RNG17.st === 'tree33w',
  act() { const e = E33(); say2([['ranger', ['Take one if you want. I\'ve got plenty.', 'Bedroll\'s done. Whenever you\'re ready.', 'Don\'t count them.'][(e.rl33 = (e.rl33 || 0) + 1) % 3]]]); }});
INTERACT.wild.push({x: TREE33.x, y: TREE33.y + 6, r: 22, label: () => (E33().woke33 && !E33().pull33) ? 'to pull one out' : 'to look', badge: [TREE33.x, TREE33.y - 96],
  when: () => !!E33().arrows || !!story.ranger,
  act() { const e = E33(); if (e.woke33 && !e.pull33 && !story.ranger) return pull33();
    if (e.pull33) { e.tl33b = (e.tl33b || 0) + 1; return say2([['boy', [TREE33_GAP, TREE33_LOOK[1], TREE33_LOOK[2]][(e.tl33b - 1) % 3]]]); }
    e.tl33 = (e.tl33 || 0) + 1; say2([['boy', TREE33_LOOK[(e.tl33 - 1) % TREE33_LOOK.length]]]); }});
// the food post: there all along; a look line only once you know what it was for
INTERACT.wild.push({x: POST33.x, y: POST33.y + 6, r: 18, label: 'to look', badge: [POST33.x, POST33.y - 40], when: () => !!story.ranger && !!E33().pull33,
  act() { const e = E33(); e.pl33 = (e.pl33 || 0) + 1;
    say2([['boy', ['A post at the top of the track. A blue cloth knotted on the shelf, the way she knots everything.', 'The tin cup\'s full of rainwater.', 'Nothing in the cloth. You do the knot up again anyway.'][(e.pl33 - 1) % 3]]]); }});
SPK.post33 = () => [POST33.x, POST33.y, POST33.y - 34];
// clear the scrub's own clutter (rocks, tufts, a bush) off the tree's ground, his camp and the post, once the world is built
let clear33 = false;
function clear33Fix() { if (clear33 || typeof WL_READY === 'undefined' || !WL_READY) return; clear33 = true;
  const drop = o => { const i = WL_OBJ.indexOf(o); if (i >= 0) WL_OBJ.splice(i, 1); const b = WL_BUCK.get((o.x >> 8) + ',' + (o.y >> 8)); if (b) { const j = b.indexOf(o); if (j >= 0) b.splice(j, 1); } };
  for (const o of WL_OBJ.slice()) if (/^(log_|rock15|boulder15|stump_|bush_|grass_|bloom|mush_)/.test(o.s) &&
    ((o.x > TREE33.x - 70 && o.x < TREE33.x + 90 && o.y > TREE33.y - 40 && o.y < TREE33.y + 60) || (Math.abs(o.x - POST33.x) < 22 && o.y > POST33.y - 12 && o.y < POST33.y + 22))) drop(o);
  PK22.packs = PK22.packs.filter(q => Math.hypot(q.x - TREE33.x, q.y - TREE33.y) > 260); }
// ---- hooks ------------------------------------------------------------------------------------------------------------------------
if (!window.__k33) {
  const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild') return;
    const hx = hero.x, hy = hero.y, near = (x, y, r) => Math.abs(x - hx) < r && Math.abs(y - hy) < r, e = E33();
    if (e.arrows && !story.ranger) {   // swap k32's one-way glyphs for ones that point along the path
      for (let i = items_.length - 1; i >= 0; i--) { const it = items_[i]; if (it.hw === 4 && it.hh === 10 && MARKS32.some(([x, y]) => x === it.x && y === it.y)) items_.splice(i, 1); }
      MARKS32.forEach(([x, y], i) => { if (near(x, y, 600)) { const [ux, uy] = markDir33(i); items_.push({x, y: y - 14, hw: 10, hh: 6, d: () => mark33(x, y, ux, uy)}); } }); }
    if (near(TREE33.x, TREE33.y, 720)) {
      items_.push({x: TREE33.x, y: TREE33.y, hw: 34, hh: 90, d: () => spr33('arrowtree', TREE33.x, TREE33.y)});
      if (!story.ranger) items_.push({x: CAMP33.x, y: CAMP33.y - 8, hw: 24, hh: 10, d: () => { spr33('rcamp', CAMP33.x, CAMP33.y);
        if (!e.woke33) spr33('rcampsmoke' + (Math.floor(anim * 3) % 2), CAMP33.x - 24 + 20, CAMP33.y - 25 + 9, .8); }}); }
    if (near(POST33.x, POST33.y, 700)) items_.push({x: POST33.x, y: POST33.y, hw: 8, hh: 32, d: () => spr33('foodpost', POST33.x, POST33.y)}); };
  const sa = story13After; story13After = function (dt) { sa(dt); clear33Fix(); const e = E33();
    if (e.arrows && !story.ranger && !e.saw33 && scene === 'wild' && Math.hypot(hero.x - TREE33.x, hero.y - TREE33.y) < 170 && !cut && !convo) arrive33(); };
  window.__k33 = {ev: s => eval(s)};
}
// solid: the trunk, the camp (while it's there), the post
{ const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild') {
      if (x >= TREE33.x - 9 && x <= TREE33.x + 9 && y >= TREE33.y - 5 && y <= TREE33.y + 2) return true;
      if (!story.ranger && x >= CAMP33.x - 21 && x <= CAMP33.x + 19 && y >= CAMP33.y - 12 && y <= CAMP33.y + 1) return true;
      if (x >= POST33.x - 3 && x <= POST33.x + 3 && y >= POST33.y - 3 && y <= POST33.y + 1) return true; }
    return wb(x, y); }; }
// ---- quest lines ------------------------------------------------------------------------------------------------------------------
{ const q1 = questText; questText = function () { const S = story; if (!S.s17) return q1(); const e = E33();
    if (S.dogGone && e.arrows && !S.ranger) return !e.saw33 ? 'The arrows all point one way.' : !e.woke33 ? 'Someone\'s asleep under the tree.' : 'The arrow tree.';
    if (S.ranger && e.pull33 && !e.hum33 && !S17().left) return 'The humming mound. Her lamp was out there.';
    return q1(); }; }
Object.assign(ITEMS, {arrow33: {name: 'An arrow from the tree', key: true, d: 'Grey shaft, feathers worn soft. One of his nights, from years back.'}});
