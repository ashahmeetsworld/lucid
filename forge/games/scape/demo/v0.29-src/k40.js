// =====================================================================================================================
// v0.29 · EP 13 "THE WAX CARTS" + KINDLEWICK RE-DRESSED (k40.js). M5. Wonder. Loads after k38 (and kfix29 if present).
//   Image: a town in daylight thick with smoke and honey, where everyone makes light they'll never get to sit in.
//   Feeling: a beautiful place that looks straight through you.
//   Outlanders aren't let in at the south gate (papers; a boom across the arch). The wax carts come down off the fells to a cart gate in
//   the east wall; the gate-keeper counts carts, not what's under them. The boy and the Ranger ride in on the drovers' sling under a
//   waiting cart and drop off in Render Row's smoke. West along Chandlers' Lane (vats, dipping racks, wick bench) to a brass sign with the
//   same star as the base of her lamp: the old lampwright made it forty winters back; she came every winter for oil and wicks. He gives
//   the boy her line from his order book (LAMPWRIGHT_GIFT40, a placeholder). Then dusk: the bell, the makers walk home, the lamplighter's
//   loop, the stalls turn to face the stage. S17().e40 = {done: 1}.
// The town is laid along its one run: source (cart gate, Wax Yard, east) > made (Render Row SE, Chandlers' Lane) > sold (Candle Square)
// > burned (Lantern Stage, Low Lanes W, Hanging Field N). Props: kindlewick/kwprops.js (embedded below). Notes: k40-notes.md.
// Hand-off in: S17().e38.done. Out: S17().e40.done (+ items line40).
// =====================================================================================================================
// =====================================================================================================================
// Kindlewick props (kwprops.js) · draft v1 for M5 (eps 13-14). Not wired in. Call kwPaint(mk) with the same mk the
// v17 painters use: mk(name, w, h, ax, ay, fn(S), {o, b, s, g, post}). Same rulebook: 3/4, light top-left, coloured
// outlines, 3-4 tone ramps, a lit top lip, a dark ground line, chunky shapes.
// KW_GLOW lists the flame and lit-glass colours, so a night grade can leave them bright (everything else dims).
// The chain these follow: source (skeps, wax cart, weigh beam) > made (vat, oil casks, dip rack, wick bench,
// chandlery) > sold (candle stall) > burned (hook-post, stage, the lit and shut night-room fronts).
// =====================================================================================================================
const KW_GLOW = ['#fff4c0', '#ffd870', '#ffb040', '#e07a28', '#ffe6a0', '#f0a050'];
function kwPaint(mk) {
  // ---- ramps (light > dark)
  const WD = ['#d4b07a', '#b08a5e', '#8e6844', '#6e4a2e', '#4e3424'];       // wood
  const WX = ['#fff0b0', '#f4d878', '#e0b448', '#b8862e', '#8a5e22'];       // raw wax / honey
  const CR = ['#fbf2d8', '#eedcae', '#d0b884'];                              // finished taper cream
  const RD = ['#e85a48', '#c03a30', '#8a2a24'];                              // red taper / curtain red
  const CU = ['#f4b080', '#d47a48', '#a85a34', '#7a3e26'];                   // copper
  const BR = ['#d07a5a', '#b05a42', '#8a4234', '#62302a'];                   // brick
  const FE = ['#7a7a8a', '#5a5a68', '#3e3e4a', '#2a2a34'];                   // iron
  const BS = ['#f4d070', '#d8a040', '#a87428'];                              // brass
  const ST = ['#d8ccb0', '#b4a68c', '#8e8068', '#6a5c48'];                   // stone
  const GL = KW_GLOW;                                                        // flame ramp: core > edge
  const flame = (S, x, y) => { S.px(x, y, GL[0]); S.px(x, y - 1, GL[1]); S.px(x, y + 1, GL[2]); };
  const ramp = (R, i, n) => R[Math.min(R.length - 1, Math.floor(i / Math.max(1, n) * R.length))];
  // a wooden post, lit on its left edge
  const post = (S, x, y, w, h) => S.rect(x, y, w, h, (i, j) => j === 0 ? WD[0] : i === 0 ? WD[1] : i === w - 1 ? WD[4] : WD[2]);
  // a plank face: vertical boards, each lit on its left edge, darker toward the ground
  const planks = (S, x, y, w, h, bw = 5) => S.rect(x, y, w, h, (i, j) => i % bw === 0 ? WD[3] : i % bw === 1 ? WD[1] : j > h * .6 ? WD[3] : WD[2]);
  // a block of wax seen in 3/4: a light top strip, lit left column, dark foot
  const block = (S, x, y, w, h) => S.rect(x, y, w, h, (i, j) => j < 2 ? WX[0] : j === h - 1 ? WX[3] : i === 0 ? WX[1] : i === w - 1 ? WX[3] : WX[2]);
  // a hanging cage lantern, lit or dark, hung from (x, y)
  const lantern = (S, x, y, lit) => {
    S.px(x, y, FE[2]); S.px(x, y + 1, FE[1]);
    S.rect(x - 3, y + 2, 7, 2, (i, j) => j === 0 ? FE[0] : FE[2]);                               // the cap
    S.rect(x - 3, y + 4, 7, 7, (i, j) => (i === 0 || i === 6) ? FE[i ? 3 : 1] : (i === 3 && !lit) ? FE[2] : lit ? (j < 2 ? GL[1] : j > 4 ? GL[2] : GL[i === 3 ? 0 : 1]) : '#4a5060');
    if (lit) { S.px(x, y + 6, GL[0]); S.px(x, y + 7, '#fbf2d8'); S.px(x, y + 8, '#fbf2d8'); }
    S.rect(x - 2, y + 11, 5, 1, FE[2]); S.px(x, y + 12, FE[2]);
  };

  // ================= SOURCE =========================================================================================
  // ---- straw skeps on a plank bench (the orchard hives; the right one has started to go grey)
  mk('kwSkeps', 48, 28, 24, 26, S => {
    S.rect(1, 19, 46, 2, (i, j) => j === 0 ? WD[0] : WD[2]); S.rect(1, 21, 46, 1, WD[3]);
    for (const lx of [3, 22, 42]) S.rect(lx, 22, 2, 5, (i) => i ? WD[4] : WD[2]);
    [[9, 0], [24, 0], [39, 1]].forEach(([cx, grey]) => {
      const R = grey ? ['#d8d4c4', '#b8b4a4', '#94907e', '#6e6a5c'] : ['#f4d880', '#e0b450', '#b88a34', '#8a6224'];
      S.ell(cx, 13, 7, 8, (x, y) => y > 19 ? null : (y % 3 === 0) ? R[2] : x < cx - 3 ? R[0] : x > cx + 3 ? R[2] : R[1]);
      S.px(cx - 3, 7, R[0]); S.px(cx - 2, 6, R[0]);
      S.rect(cx - 1, 16, 3, 3, R[3]);                                                             // the door
      if (!grey) { S.px(cx + 4, 3, '#2a2010'); S.px(cx + 5, 3, WX[1]); S.px(cx - 6, 5, '#2a2010'); S.px(cx - 5, 5, WX[1]); }   // bees
    });
  }, {o: '#4a3418', b: [[[-22, 0], [22, 0], [22, -6], [-22, -6]]], s: ['blob', 0, 0, 22, 2]});

  // ---- a wax cart down from the fells: blocks and raw comb, a big wheel, shafts to the mule
  mk('kwWaxCart', 58, 40, 30, 38, S => {
    S.line(0, 28, 10, 24, WD[3]); S.line(0, 29, 10, 25, WD[2]); S.line(2, 31, 10, 27, WD[3]);      // the shafts
    // the load: comb slabs at the back, blocks at the front
    for (const [x, y] of [[13, 4], [25, 3], [37, 5]]) S.rect(x, y, 11, 8, (i, j) => j === 0 ? WX[0] : ((i + (j % 2) * 2) % 4 === 0 || j % 2 === 0 && i % 4 === 2) ? WX[3] : i < 2 ? WX[1] : WX[2]);
    for (const [x, y] of [[10, 11], [19, 10], [28, 11], [37, 10], [46, 12]]) block(S, x, y, 9, 7);
    // the bed: a top lip, plank sides, an end board receding up-right
    S.rect(8, 18, 42, 2, (i, j) => j === 0 ? WD[0] : WD[1]);
    planks(S, 8, 20, 42, 8, 7); S.rect(8, 27, 42, 1, WD[4]);
    S.poly([[50, 18], [54, 14], [54, 24], [50, 28]], (x, y) => y < 17 ? WD[1] : WD[3]);
    // the wheel: rim, spokes, hub
    const wx = 32, wy = 29;
    S.ell(wx, wy, 9, 9, (x, y) => { const d = Math.hypot(x + .5 - wx, y + .5 - wy); return d > 7 ? (x < wx && y < wy ? WD[1] : WD[3]) : null; });
    for (let a = 0; a < 8; a++) { const t = a * Math.PI / 4; S.line(wx, wy, wx + Math.cos(t) * 7, wy + Math.sin(t) * 7, WD[2]); }
    S.rect(wx - 1, wy - 1, 3, 3, FE[2]); S.px(wx - 1, wy - 1, FE[0]);
    S.px(14, 30, WX[2]); S.px(15, 31, WX[1]);                                                     // a dropped crumb of comb
  }, {o: '#3a2418', b: [[[-22, -2], [24, -2], [24, -14], [-22, -14]]], s: ['blob', 2, 0, 26, 3]});

  // ---- the weigh beam: every cart's wax hung and chalked to its hive
  mk('kwWeighBeam', 46, 50, 12, 48, S => {
    post(S, 8, 6, 4, 41); S.rect(6, 45, 8, 3, (i, j) => j === 0 ? ST[0] : ST[2]);                 // the post on a stone foot
    S.rect(6, 4, 34, 3, (i, j) => j === 0 ? WD[0] : j === 2 ? WD[4] : WD[2]);                       // the arm
    S.line(12, 16, 22, 7, WD[3]); S.line(12, 17, 23, 7, WD[2]);                                     // the brace
    for (let y = 7; y < 15; y++) S.px(30, y, y % 2 ? FE[1] : FE[0]);                                // the hanger
    S.rect(18, 15, 26, 2, (i, j) => j ? FE[2] : FE[0]); S.rect(29, 14, 3, 4, BS[1]);                // the beam and pivot
    for (let y = 17; y < 33; y++) { S.px(20 + (y > 30 ? -2 : 0), y, FE[1]); }                        // the pan chain
    S.line(20, 30, 15, 34, FE[1]); S.line(20, 30, 25, 34, FE[1]);
    S.rect(13, 34, 15, 2, (i, j) => j ? BS[2] : BS[0]);                                             // the pan
    block(S, 15, 27, 11, 7);                                                                        // a block of wax
    S.rect(41, 17, 1, 2, FE[1]); S.ell(41.5, 21, 2.5, 2.5, (x, y) => x < 41 && y < 21 ? FE[0] : FE[2]);   // the counterweight
    S.rect(1, 22, 7, 9, (i, j) => (i === 0 || j === 0 || i === 6 || j === 8) ? WD[3] : '#34383e');   // the chalk slate, tallies
    for (const [x, y] of [[2, 24], [3, 24], [4, 24], [2, 26], [3, 26], [5, 26], [2, 28], [4, 28]]) S.px(x, y, '#e8e4dc');
  }, {o: '#3a2618', b: [[[-6, 0], [2, 0], [2, -4], [-6, -4]]], s: ['blob', 6, 0, 18, 2]});

  // ================= MADE ===========================================================================================
  // ---- a rendering vat: a copper pot of melted wax on a brick firebox, the fire mouth lit, steam rising
  mk('kwVat', 46, 50, 22, 48, S => {
    // brick firebox: front face, side face receding up-right, a stone lip
    S.rect(5, 30, 32, 17, (i, j) => { const row = j >> 2, off = (row % 2) * 3; return j % 4 === 3 ? BR[3] : ((i + off) % 6 === 5) ? BR[3] : j < 4 ? BR[0] : i < 3 ? BR[0] : i > 28 ? BR[2] : BR[1]; });
    S.poly([[37, 30], [42, 25], [42, 42], [37, 47]], (x, y) => y % 4 === 1 ? BR[3] : BR[2]);
    S.rect(4, 28, 34, 2, (i, j) => j === 0 ? ST[0] : ST[1]); S.poly([[38, 28], [43, 23], [43, 25], [38, 30]], ST[2]);
    // the fire mouth
    S.rect(14, 36, 14, 11, (i, j) => j === 0 && (i === 0 || i === 13) ? null : '#2a1410');
    S.rect(16, 39, 10, 8, (i, j) => j > 5 ? GL[2] : (j > 2 && i > 1 && i < 8) ? GL[1] : j > 3 ? GL[3] : '#3a1a12');
    S.px(20, 42, GL[0]); S.px(21, 41, GL[0]); S.px(18, 44, GL[0]);
    // the copper pot: belly, then the rim, then the wax inside
    S.ell(22, 20, 17, 10, (x, y) => y < 14 ? null : x < 12 ? CU[0] : x < 24 ? CU[1] : x < 34 ? CU[2] : CU[3]);
    S.rect(7, 22, 30, 1, CU[3]);                                                                    // a band
    S.ell(22, 14, 17, 5, (x, y) => CU[0]);
    S.ell(22, 14, 15, 4, (x, y) => y < 12 ? CU[3] : x < 16 ? WX[0] : WX[1]);
    S.px(13, 14, '#ffffff'); S.px(14, 14, WX[0]); S.px(27, 15, WX[2]); S.px(30, 14, WX[2]);
    S.line(31, 2, 26, 14, WD[1]); S.line(32, 2, 27, 14, WD[3]);                                     // the paddle
  }, {o: '#4a2418', b: [[[-18, 0], [20, 0], [20, -16], [-18, -16]]], s: ['blob', 1, 0, 21, 3],
    post: S => { for (const [x, y, c] of [[15, 6, '#e8e4dc'], [16, 5, '#e8e4dc'], [15, 3, '#d4d0c8'], [17, 1, '#d4d0c8'], [23, 7, '#f0ece4'], [24, 4, '#e8e4dc'], [22, 2, '#d4d0c8'], [19, 8, '#f0ece4']]) if (!S.get(x, y)) S.px(x, y, c); }});

  // ---- oil casks: one lying on a cradle with a brass tap in its end, one stood behind
  mk('kwOilCasks', 40, 34, 20, 32, S => {
    const cask = (x, y, w, h) => S.rect(x, y, w, h, (i, j) => (j === 2 || j === h - 3 || j === (h >> 1)) ? FE[2] : i % 4 === 0 ? WD[3] : i < 3 ? WD[0] : i > w - 4 ? WD[3] : WD[1]);
    cask(22, 4, 14, 20); S.ell(29, 4, 7, 2, (x, y) => y < 4 ? WD[0] : WD[1]); S.px(29, 3, WD[3]);
    // the lying cask: staves run sideways, hoops stand up, the belly bulges, the round end faces left
    S.poly([[8, 12], [30, 12], [32, 15], [32, 24], [30, 27], [8, 27], [6, 24], [6, 15]], (x, y) => (x === 10 || x === 18 || x === 27) ? FE[2] : (y - 12) % 4 === 0 ? WD[3] : y < 15 ? WD[0] : y > 23 ? WD[3] : WD[1]);
    S.ell(6, 19.5, 4, 7.5, (x, y) => { const d = ((x + .5 - 6) / 4) ** 2 + ((y + .5 - 19.5) / 7.5) ** 2; return d > .6 ? FE[2] : x < 5 ? WD[1] : WD[2]; });
    S.rect(1, 21, 4, 2, (i, j) => j ? BS[2] : BS[0]); S.px(1, 23, BS[2]);                          // the tap
    S.rect(5, 27, 26, 4, (i, j) => j === 0 ? WD[0] : (i === 3 || i === 22) ? WD[2] : j === 3 ? WD[4] : WD[3]);   // the cradle
  }, {o: '#3a2618', b: [[[-18, 0], [16, 0], [16, -10], [-18, -10]]], s: ['blob', 0, 0, 18, 2],
    post: S => { S.px(1, 25, WX[1]); S.px(1, 27, WX[2]); S.rect(0, 30, 3, 1, WX[2]); S.rect(0, 31, 4, 1, WX[1]); }});

  // ---- a dipping rack: tapers hung in pairs by their wicks over two rods, a tank of melted wax under them
  mk('kwDipRack', 46, 46, 23, 44, S => {
    post(S, 4, 4, 3, 34); post(S, 39, 4, 3, 34);
    S.rect(3, 2, 40, 3, (i, j) => j === 0 ? WD[0] : j === 2 ? WD[3] : WD[1]);
    for (const by of [8, 22]) {
      S.rect(0, by, 46, 2, (i, j) => j ? FE[2] : FE[0]);                                            // an iron rod, ends sticking out
      for (let x = 10; x < 37; x += 7) {
        const R = by === 22 && (x / 7 | 0) % 2 ? RD : CR, len = by === 8 ? 9 : 7 + (x % 3);
        S.px(x + 1, by - 1, '#f4f0e4');                                                             // the wick over the rod
        for (const dx of [0, 2]) { S.rect(x + dx, by + 2, 1, len, (i, j) => j === len - 1 ? R[2] : R[dx ? 1 : 0]); S.px(x + dx, by + 2, R[0]); }
      }
    }
    // the tank: a lit lip, wax inside, a wooden side
    S.rect(6, 34, 34, 3, (i, j) => j === 0 ? WD[0] : (i === 0 || i === 33) ? WD[2] : j === 1 ? WX[0] : WX[1]);
    planks(S, 6, 37, 34, 6, 6); S.rect(6, 42, 34, 1, WD[4]);
    S.px(14, 35, '#ffffff'); S.px(26, 36, WX[2]);
  }, {o: '#3e2a1a', b: [[[-17, 0], [17, 0], [17, -8], [-17, -8]]], s: ['blob', 0, 0, 20, 2]});

  // ---- the wick bench: a twisting wheel, skeins of wick, a basket of spools
  mk('kwWickBench', 46, 34, 22, 32, S => {
    S.poly([[2, 16], [36, 16], [40, 12], [6, 12]], (x, y) => y < 13 ? WD[0] : WD[1]);                 // the top
    S.rect(2, 16, 34, 3, (i, j) => j === 0 ? WD[2] : WD[3]); S.poly([[36, 16], [40, 12], [40, 15], [36, 19]], WD[3]);
    post(S, 4, 19, 3, 12); post(S, 31, 19, 3, 12); S.rect(38, 15, 2, 12, WD[4]);
    // the wheel, standing on the right end
    const wx = 33, wy = 5;
    S.ell(wx, wy, 6, 6, (x, y) => Math.hypot(x + .5 - wx, y + .5 - wy) > 4.6 ? (x < wx ? WD[1] : WD[3]) : null);
    S.line(wx - 4, wy, wx + 4, wy, WD[2]); S.line(wx, wy - 4, wx, wy + 4, WD[2]); S.px(wx, wy, BS[1]);
    S.rect(wx, wy + 5, 2, 7, WD[3]);
    // skeins and the line of wick being twisted
    for (const cx of [10, 19]) S.ell(cx, 12, 4, 2, (x, y) => (x + y) % 3 === 0 ? '#c8c0b0' : '#f4f0e4');
    S.line(21, 11, wx - 2, wy + 1, '#f4f0e4');
    // a basket of spools under the bench
    S.rect(12, 24, 14, 7, (i, j) => j === 0 ? '#e0c070' : (i + j) % 2 ? '#a07a38' : '#c8a050');
    for (const sx of [14, 18, 22]) { S.rect(sx, 21, 3, 3, '#f4f0e4'); S.px(sx + 1, 21, WD[2]); }
  }, {o: '#3e2a1a', b: [[[-20, 0], [18, 0], [18, -12], [-20, -12]]], s: ['blob', 0, 0, 21, 2]});

  // ---- a chandlery front: half-timber, a stable door with its top half open, candle bundles hung under the eave,
  // a sign board shaped like a candle (no words)
  mk('kwChandlery', 70, 62, 34, 60, S => {
    const yb = 56, top = 24;
    // the side wall, then the roof
    S.poly([[62, top], [67, top - 5], [67, yb - 5], [62, yb]], (x, y) => (y - top) % 9 === 0 ? '#5a3c28' : '#c4ae88');
    S.poly([[0, top + 1], [63, top + 1], [68, top - 4], [68, 4], [5, 4]], (x, y) => (y % 4 === 0) ? '#8a3a28' : y < 8 ? '#e07a58' : ((x + (y >> 2) * 3) % 7 === 0) ? '#9a4430' : '#c45a3e');
    S.rect(0, top - 1, 63, 2, (i, j) => j ? '#6e2a1e' : '#a84a34');
    // the plaster front and its beams
    S.rect(2, top + 1, 60, yb - top - 1, (i, j) => j > 24 ? '#dcc8a0' : '#f0e0c0');
    for (const bx of [2, 21, 41, 60]) S.rect(bx, top + 1, 2, yb - top - 1, (i) => i ? '#4e3424' : '#6e4a2e');
    S.rect(2, top + 13, 60, 2, (i, j) => j ? '#4e3424' : '#6e4a2e');
    // the shop window: shelves of candles
    S.rect(6, top + 4, 13, 8, (i, j) => (i === 0 || j === 0) ? '#8e6844' : j === 4 ? '#6e4a2e' : '#3a2a26');
    for (let x = 8; x < 18; x += 2) { S.rect(x, top + 6, 1, 2, CR[0]); S.rect(x + 1, top + 10, 1, 1, x % 4 ? RD[0] : WX[1]); }
    // the stable door: top half open onto a warm workroom, bottom half shut
    S.rect(26, top + 9, 12, 22, (i, j) => (i === 0 || j === 0) ? '#8e6844' : WD[3]);
    S.rect(27, top + 10, 10, 9, (i, j) => j > 6 ? '#e07a28' : i > 6 ? '#7a3e26' : j > 3 ? '#a85a34' : '#4a2a20');
    for (const x of [29, 31, 33]) { S.rect(x, top + 13, 1, 4, CR[0]); S.px(x, top + 12, GL[1]); }
    S.rect(27, top + 19, 10, 2, (i, j) => j ? WD[3] : WD[0]);
    planks(S, 27, top + 21, 10, 10, 3); S.px(35, top + 25, BS[0]);
    S.rect(24, yb, 16, 2, (i, j) => j ? ST[2] : ST[0]);                                             // the step
    // candle bundles under the eave
    S.rect(44, top + 2, 17, 1, WD[3]);                                                             // the hanging pole
    for (const bx of [46, 51, 56]) { S.rect(bx + 1, top + 3, 1, 1, '#e8e4dc');
      for (let k = 0; k < 4; k++) S.rect(bx + k, top + 4, 1, 7, (i, j) => j === 6 ? CR[2] : k === 0 ? CR[0] : CR[1]);
      S.rect(bx, top + 6, 4, 1, RD[1]); }
    // the sign: a board with a candle on it, on an iron arm
    S.rect(43, top + 16, 16, 1, FE[2]); S.px(44, top + 17, FE[2]); S.px(57, top + 17, FE[2]);
    S.rect(44, top + 18, 14, 10, (i, j) => (i === 0 || j === 0) ? WD[0] : (i === 13 || j === 9) ? WD[4] : '#3e4a5a');
    S.rect(50, top + 22, 3, 5, CR[0]); S.px(52, top + 22, CR[1]); S.px(51, top + 21, GL[1]); S.px(51, top + 20, GL[2]);
  }, {o: '#3a2418', b: [[[-32, -2], [32, -2], [32, -32], [-32, -32]]], s: ['blob', 2, 0, 34, 3]});

  // ================= SOLD ===========================================================================================
  // ---- a candle stall: a striped awning, tiers of tapers and pillars, one candle lit to show they burn
  mk('kwCandleStall', 50, 46, 25, 44, S => {
    post(S, 3, 12, 3, 32); post(S, 43, 12, 3, 32);
    // awning: lit top lip, stripes, a scalloped hem
    S.rect(0, 4, 50, 2, (i) => (i >> 2) % 2 ? '#f0a060' : '#fff4d8');
    S.rect(0, 6, 50, 8, (i, j) => (i >> 2) % 2 ? (j > 5 ? '#b04a20' : '#e06a2a') : (j > 5 ? '#d8c49a' : '#f4e6c4'));
    for (let x = 0; x < 50; x += 4) { S.px(x + 1, 14, (x >> 2) % 2 ? '#b04a20' : '#d8c49a'); S.px(x + 2, 14, (x >> 2) % 2 ? '#b04a20' : '#d8c49a'); }
    // the back shelf
    S.rect(6, 22, 37, 2, (i, j) => j ? WD[3] : WD[1]);
    for (let x = 8; x < 42; x += 3) { const R = [CR, WX, RD][(x / 3 | 0) % 3]; S.rect(x, 16, 2, 6, (i, j) => i ? R[1] : R[0]); }
    // the counter
    S.rect(2, 30, 46, 2, (i, j) => j ? WD[1] : WD[0]); planks(S, 3, 32, 44, 10, 6); S.rect(3, 41, 44, 1, WD[4]);
    // on the counter: pillars, a bundle, a lit one
    for (const [x, w, h, R] of [[6, 5, 6, CR], [12, 4, 4, WX], [18, 5, 7, RD], [31, 4, 5, CR], [36, 6, 4, WX]]) S.rect(x, 30 - h, w, h, (i, j) => j === 0 ? R[0] : i === 0 ? R[0] : i === w - 1 ? R[2] : R[1]);
    S.rect(25, 24, 3, 6, (i) => i ? CR[1] : CR[0]); S.px(26, 23, '#3a2418'); flame(S, 26, 21);
    S.rect(42, 26, 4, 4, (i, j) => j === 0 ? '#c8d8dc' : '#8aa4b0');                              // a jug of oil
  }, {o: '#3e2418', b: [[[-23, -2], [23, -2], [23, -14], [-23, -14]]], s: ['blob', 0, 0, 24, 2]});

  // ================= BURNED =========================================================================================
  // ---- the Kindlewick hook-post: an iron crook with a drip cup, a cage lantern on the hook (the lanterns climb down)
  const hookPost = (S, lit) => {
    S.rect(2, 44, 9, 5, (i, j) => j === 0 ? ST[0] : i === 0 ? ST[1] : i === 8 ? ST[3] : ST[2]);    // a stone foot
    S.rect(5, 10, 3, 34, (i) => FE[i]);
    S.rect(4, 26, 5, 2, (i, j) => j ? BS[2] : BS[0]); S.px(4, 28, WX[1]);                            // the drip cup, a run of wax
    S.rect(4, 40, 5, 1, FE[0]);                                                                       // a collar
    for (const [x, y] of [[6, 9], [6, 8], [6, 7], [6, 6], [6, 5], [7, 4], [7, 3], [8, 2], [9, 2], [10, 2], [11, 2], [12, 3], [13, 3], [14, 4], [14, 5], [14, 6]]) { S.px(x, y, FE[1]); S.px(x + (y > 4 ? 1 : 0), y + (y <= 4 ? 1 : 0), FE[2]); }
    S.px(7, 3, FE[0]); S.px(9, 2, FE[0]); S.px(5, 7, FE[0]);
    if (lit === null) { S.px(14, 7, FE[2]); S.px(15, 8, FE[1]); return; }                             // empty: a loose chain end
    lantern(S, 14, 7, lit);
  };
  mk('kwHookPost', 20, 50, 6, 48, S => hookPost(S, true), {o: '#22222c', b: [[[-4, 0], [4, 0], [4, -4], [-4, -4]]], s: ['blob', 0, 0, 5, 1]});
  mk('kwHookEmpty', 20, 50, 6, 48, S => hookPost(S, null), {o: '#22222c', b: [[[-4, 0], [4, 0], [4, -4], [-4, -4]]], s: ['blob', 0, 0, 5, 1]});

  // ---- the Lantern Stage: plank boards, red drapes tied back, a painted night drop, footlight candles in shells
  mk('kwStage', 104, 72, 52, 70, S => {
    // the frame and the header beam
    post(S, 8, 6, 4, 32); post(S, 90, 6, 4, 32);
    S.rect(6, 3, 90, 5, (i, j) => j === 0 ? WD[0] : j === 4 ? WD[4] : (i % 12 === 6 && j === 2) ? BS[0] : WD[2]);
    // the painted drop: night, a moon, a far hill with tiny lit windows
    S.rect(12, 8, 78, 30, (i, j) => j > 22 ? '#3a3858' : j > 14 ? '#2e2c4e' : '#262444');
    S.ell(62, 16, 4, 4, (x, y) => x < 61 ? '#fff4d8' : '#e8d8b0');
    S.poly([[12, 32], [30, 26], [48, 29], [70, 25], [90, 30], [90, 38], [12, 38]], '#3e3a5a');
    for (const [x, y] of [[24, 12], [40, 10], [76, 12], [33, 18], [84, 20], [20, 22]]) S.px(x, y, '#c8c0e8');
    for (const [x, y] of [[34, 31], [52, 29], [72, 29]]) S.px(x, y, GL[1]);
    // the drapes: folds as vertical ramps, tied with gold
    const drape = (x0, w, dir) => S.rect(x0, 8, w, 30, (i, j) => { const tie = j > 15 && j < 18; const k = dir > 0 ? i : w - 1 - i;
      if (j > 17 && k > w - 3 - ((j - 18) >> 2)) return null; if (j > 15 && k > w - 6) return tie ? BS[1] : null;
      if (tie) return BS[(i % 2)]; return k % 4 === 0 ? RD[0] : k % 4 === 3 ? RD[2] : '#a8323a'; });
    drape(12, 14, 1); drape(76, 14, -1);
    S.rect(12, 8, 78, 3, (i, j) => j === 2 && i % 6 > 2 ? null : j === 0 ? RD[0] : '#9a2a34');          // the valance
    // the boards: top face receding, front face planks, the right side
    S.poly([[4, 44], [94, 44], [99, 38], [9, 38]], (x, y) => y === 38 ? WD[0] : (x + (y - 38) * 2) % 9 === 0 ? WD[2] : '#c09868');
    S.rect(4, 44, 90, 2, (i, j) => j ? WD[3] : WD[1]);
    planks(S, 4, 46, 90, 14, 6); S.rect(4, 59, 90, 1, WD[4]);
    S.poly([[94, 44], [99, 38], [99, 54], [94, 60]], (x, y) => (y + x) % 6 === 0 ? WD[4] : WD[3]);
    for (const rx of [20, 50, 80]) { S.rect(rx, 50, 3, 3, BS[1]); S.px(rx, 50, BS[0]); }                // brass bosses on the skirt
    for (let x = 40; x < 60; x += 4) S.rect(x, 39, 3, 1, WD[3]);                                      // the trap, in the boards
    // steps up at the left
    for (let k = 0; k < 3; k++) S.rect(10 - k * 2, 60 + k * 3, 16, 3, (i, j) => j === 0 ? ST[0] : ST[2]);
    // footlights: candles in copper shells along the lip, warm light thrown up the boards
    for (let x = 12; x < 92; x += 8) {
      S.rect(x - 1, 40, 4, 3, (i, j) => j === 2 ? CU[3] : i === 0 ? CU[0] : CU[2]);
      S.px(x + 1, 39, CR[0]); flame(S, x + 1, 37);
      S.px(x, 37, GL[4]); S.px(x + 2, 37, GL[4]); S.px(x + 1, 35, GL[4]);
    }
  }, {o: '#2a1a14', b: [[[-48, -10], [48, -10], [48, -32], [-48, -32]]], s: ['blob', 0, 0, 50, 3]});

  // ---- night-room fronts in the Low Lanes: rose plaster, a slate roof, a curtained arch. Lit: the curtain held back
  // on a glow, a candle in the round window, the lamp on. Shut: shutters closed, a plain door, a slate by it.
  const room = (S, lit) => {
    const yb = 50, top = 18;
    S.poly([[48, top], [52, top - 4], [52, yb - 4], [48, yb]], (x, y) => (y % 5 === 0) ? '#6e3a3a' : '#8a4a46');
    S.poly([[0, top + 1], [49, top + 1], [53, top - 3], [53, 4], [4, 4]], (x, y) => y % 3 === 0 ? '#3a3448' : y < 7 ? '#7a7290' : (x + y) % 5 === 0 ? '#4a4458' : '#5c5470');
    S.rect(0, top, 49, 2, (i, j) => j ? '#2e2838' : '#6a6280');
    S.rect(2, top + 2, 46, yb - top - 2, (i, j) => (i * 7 + j * 3) % 23 === 0 ? '#a85a50' : j > 22 ? '#a8584c' : i < 2 ? '#d8887a' : '#c06c5e');
    S.rect(2, yb - 3, 46, 3, (i, j) => j === 0 ? '#8a4a42' : '#6e3a34');                               // a plinth
    // the arch
    const ax = 18, aw = 14, ay = top + 8;
    S.ell(ax + aw / 2, ay + 2, aw / 2 + 2, 5, (x, y) => y > ay + 2 ? null : ST[1]);
    S.rect(ax - 2, ay + 2, aw + 4, yb - ay - 2, (i, j) => (i < 2 || i > aw + 1) ? (i === 0 ? ST[0] : ST[2]) : null);
    if (lit) {
      S.ell(ax + aw / 2, ay + 2, aw / 2, 4, (x, y) => y > ay + 2 ? null : GL[2]);
      S.rect(ax, ay + 2, aw, yb - ay - 2, (i, j) => j > 14 ? GL[1] : i > 9 ? GL[0] : GL[1]);
      S.rect(ax + 2, ay + 10, 2, 10, '#5a2a30');                                                    // someone, sitting in the glow
      S.ell(ax + 3, ay + 8, 2, 2, '#5a2a30');
      S.rect(ax, ay - 1, 9, yb - ay + 1, (i, j) => { const edge = 8 - (j > 10 && j < 14 ? 3 : 0) - (j > 13 ? 2 : 0); if (i > edge) return null; return j > 10 && j < 13 && i > edge - 2 ? BS[1] : i % 3 === 0 ? RD[0] : i % 3 === 2 ? RD[2] : '#a8323a'; });
      S.rect(ax + 9, ay + 1, 5, 1, RD[1]);
    } else {
      S.ell(ax + aw / 2, ay + 2, aw / 2, 4, (x, y) => y > ay + 2 ? null : WD[3]);
      planks(S, ax, ay + 2, aw, yb - ay - 2, 4); S.px(ax + aw - 3, ay + 12, BS[0]);
      S.rect(5, top + 20, 7, 9, (i, j) => (i === 0 || j === 0 || i === 6 || j === 8) ? WD[3] : '#34383e');   // the slate by the door
      S.rect(7, top + 23, 2, 4, '#e8e4dc'); S.px(8, top + 22, '#e8e4dc'); S.rect(6, top + 27, 5, 1, '#e8e4dc'); // a chalked candle, unlit
    }
    // the round window
    S.ell(9, top + 12, 5, 5, (x, y) => ST[1]);
    S.ell(9, top + 12, 4, 4, (x, y) => lit ? (y > top + 13 ? GL[2] : GL[1]) : (x === 9 ? WD[4] : x < 9 ? WD[1] : WD[2]));
    if (lit) { S.rect(8, top + 12, 2, 3, CR[0]); S.px(9, top + 11, GL[0]); S.px(8, top + 10, GL[0]); }
    // the wall lamp
    S.rect(40, top + 6, 4, 1, FE[2]); S.px(43, top + 7, FE[2]);
    S.rect(41, top + 8, 5, 6, (i, j) => j === 0 ? FE[2] : (i === 0 || i === 4) ? FE[2] : lit ? (j < 3 ? GL[0] : GL[1]) : '#4a5060');
    // a hanging swag over the arch (both: it's always there, only lit at night)
    for (let i = 0; i < 18; i++) S.px(ax - 2 + i, ay - 6 + Math.round(Math.sin(i / 17 * Math.PI) * 2), i % 2 ? RD[1] : RD[0]);
  };
  mk('kwRoomLit', 54, 54, 26, 52, S => room(S, true), {o: '#3a1e22', b: [[[-24, -2], [24, -2], [24, -30], [-24, -30]]], s: ['blob', 1, 0, 26, 3],
    post: S => { for (let j = 0; j < 3; j++) for (let i = -6 + j; i <= 6 - j; i++) if (!S.get(25 + i, 51 + j)) S.px(25 + i, 51 + j, j === 0 ? GL[3] : j === 1 ? GL[5] : GL[2]); }});
  mk('kwRoomShut', 54, 54, 26, 52, S => room(S, false), {o: '#3a1e22', b: [[[-24, -2], [24, -2], [24, -30], [-24, -30]]], s: ['blob', 1, 0, 26, 3]});
}


const FOLK40_B64 = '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';
// ---- distinct looks: folk-k40 (gen_folk40.py: 0 the lampwright, 1 the gate-keeper, 2 the render crew boss) ------------------------------------
const FOLKIMG40 = new Image(); FOLKIMG40.src = 'data:image/png;base64,' + FOLK40_B64;
{ const df = drawFolk; drawFolk = function (f, a, b, t) {
    if (!f.sheet40) return df(f, a, b, t);
    const keep = {}, F2 = A.folk2; for (const k in FOLKIMG2) keep[k] = FOLKIMG2[k];
    for (const k in FOLKIMG2) FOLKIMG2[k] = FOLKIMG40; A.folk2 = A.folk3 || F2; const s2 = f.sheet2; f.sheet2 = true;
    try { return df(f, a, b, t); } finally { f.sheet2 = s2; A.folk2 = F2; for (const k in keep) FOLKIMG2[k] = keep[k]; } }; }
// ---- the props (kwprops.js, painted once into two canvases each: the whole prop, and only its flame/lit-glass pixels) -----------------
const ART40 = (() => { const out = {}, GLOW = new Set(KW_GLOW);
  const mk = (name, w, h, ax, ay, fn, opt = {}) => {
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
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c1 = cv.getContext('2d');
    const gv = document.createElement('canvas'); gv.width = w; gv.height = h; const c2 = gv.getContext('2d'); let ng = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c || c === '#000001') continue; c1.fillStyle = c; c1.fillRect(x, y, 1, 1); if (GLOW.has(c)) { c2.fillStyle = c; c2.fillRect(x, y, 1, 1); ng++; } }
    out[name] = {cv, gv: ng ? gv : null, ax, ay, w, h, sh: opt.s}; };
  try { kwPaint(mk); } catch (e) { console.warn('kw40 paint', e); }
  return out; })();
// night tint (fix r1): the same per-channel dim as nDim25 (red down most, blue least), so props go blue with the town; cached per tenth of night
function nTint40(A_, n) { const k = Math.min(10, Math.round(n * 10)); A_.nt = A_.nt || []; if (A_.nt[k]) return A_.nt[k]; const m = k / 10;
  const c = document.createElement('canvas'); c.width = A_.cv.width; c.height = A_.cv.height; const x = c.getContext('2d'); x.drawImage(A_.cv, 0, 0);
  x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgb(${Math.round(255 * (1 - .6 * m))},${Math.round(255 * (1 - .55 * m))},${Math.round(255 * (1 - .3 * m))})`; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'source-atop'; x.fillStyle = `rgba(46,54,112,${(.22 * m).toFixed(3)})`; x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'destination-in'; x.drawImage(A_.cv, 0, 0); return A_.nt[k] = c; }
// draw one prop: dims with the world at night (nt24's grade), then lays its own flames back on bright when lit
function spr40(name, x, y, lit, flip) { const A_ = ART40[name]; if (!A_) return; x = Math.round(x); y = Math.round(y); const n = chNight();
  if (A_.sh) { g.fillStyle = 'rgba(20,14,40,.22)'; g.beginPath(); g.ellipse(x + A_.sh[1], y + A_.sh[2], A_.sh[3], A_.sh[4] + 1, 0, 0, Math.PI * 2); g.fill(); }
  const put = cv => g.drawImage(cv, x - A_.ax, y - A_.ay);
  if (n < .05) { put(A_.cv); return; }
  put(nTint40(A_, n));
  if (lit && A_.gv) { put(A_.gv); g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y - A_.ay * .55, Math.max(14, A_.w * .45), 'rgba(255,180,100,A)', .22 * n); g.restore(); } }
// =====================================================================================================================================
// THE TOWN, laid along its one run: source (east cart gate, Wax Yard) > made (Render Row, Chandlers' Lane) > sold (Candle Square)
// > burned (the Lantern Stage, the Low Lanes, the Hanging Field). Coordinates are the built world's (CITY 3860-5260 x 60-1620).
// =====================================================================================================================================
const KW40 = {
  square: {x0: 4262, y0: 590, x1: 4700, y1: 810, c: [4480, 705]},       // Candle Square (the old plaza; the tree clump and the cottage are gone)
  stage: [4480, 662],                                                     // the Lantern Stage, north side of the square, its back to the Hanging Field
  stalls: [[4386, 742], [4576, 742], [4338, 800], [4624, 800]],
  lane: {y: 690, x0: 4700, x1: 5240},                                     // Chandlers' Lane: the old east street, yard at one end, square at the other
  shop: [4944, 660], sign: [4978, 628], lw: [4944, 680],                  // the lampwright's (the old records front), his counter on the step
  fronts: [['kwChandlery', 4790, 790], ['kwChandlery', 4880, 790]],       // chandlery half-doors facing the lane from the south
  dip: [4986, 770], wick: [5080, 770],
  yard: {x0: 5000, y0: 730, x1: 5240, y1: 960},                           // the Wax Yard, inside the cart gate
  beam: [5170, 830], yardCart: [5120, 900], skeps: [[5206, 930], [5056, 948]],
  gate: {x: 5262, y0: 720, y1: 766},                                      // the cart gate in the east wall
  road: [[5700, 744], [5262, 744]],                                       // the fells road, in to the gate
  waitCart: [5352, 742],                                                  // the cart that waits outside at the trough
  render: {vats: [[4990, 1092], [5062, 1092], [5134, 1092]], casks: [5204, 1084], drop: [5100, 1064]},
  low: [[4214, 628], [4150, 668], [4214, 716], [4150, 756], [4214, 806]], // the Low Lanes night rooms, west of the square, facing the sunset
  hooks: [], south: {x: 4462, y: 1622}};
for (const y of [200, 250, 380, 460]) for (let x = 4330; x <= 5130; x += 96) KW40.hooks.push([x + (y % 100 ? 48 : 0), y]);
const LAMPWRIGHT_GIFT40 = {   // HIS PICK (12 Dec): her winter order, wrapped and waiting; he doesn't know she's gone. + one small story of her young.
  line: 'Her usual. Tell her the wicks are better this year.',
  item: {name: 'Her usual', key: true, d: 'A tin of lamp oil and two wicks in waxed paper, tied with string. Her winter order, ready on his shelf like every year.'}};
Object.assign(ITEMS, {line40: LAMPWRIGHT_GIFT40.item});
Object.assign(ROLES, {lw40: 'Lampwright', gk40: 'Gate-keeper', boss40: 'Render crew', wg40: 'Weigher', pr40: 'Presser', dp40: 'Dipper', wk40: 'Wick twister', wk40b: 'Wick twister', st40: 'Candle seller'});
const E40 = () => { const s = S17(); if (!s.e40 || typeof s.e40 !== 'object') s.e40 = {}; return s.e40; };
const pre40 = () => !!story.s17 && !!(S17().e38 && S17().e38.done);
const on40 = () => pre40() && !E40().done;
const done40 = () => !!(story.s17 && S17().e40 && S17().e40.done);
const in40 = () => !!E40().in || done40();
const kw40 = () => scene === 'wild' && hero.x > 3860 && hero.x < 5800 && hero.y > 40 && hero.y < 1720;
const work40 = () => hour >= 6 && hour < 17.4 && chNight() < .5;
// ---- re-dress: the fair ground becomes the Hanging Field; the clump in the plaza goes so the square reads as a square --------------------
{ const STALL = /^(stall15|c_stall_)/;
  for (let i = WL_PLACES.length - 1; i >= 0; i--) { const q = WL_PLACES[i];
    if (STALL.test(q[0]) && q[1] > 4280 && q[1] < 5180 && q[2] > 120 && q[2] < 545) WL_PLACES.splice(i, 1);                       // the old fair stalls
    else if (q[0] === 'c_cottage3' && Math.abs(q[1] - 4462) < 4 && Math.abs(q[2] - 747) < 4) WL_PLACES.splice(i, 1);            // the cottage in the trees
    else if (/^cafetable/.test(q[0]) && q[1] > 4370 && q[1] < 4600 && q[2] > 740 && q[2] < 780) WL_PLACES.splice(i, 1);
    else if (/^(c_stall_|cafetable|flowercart|aframe|planter|bench)/.test(q[0]) && q[1] > 4262 && q[1] < 4700 && q[2] > 590 && q[2] < 810) WL_PLACES.splice(i, 1); }   // fix r1: the old plaza's dressing (the lampposts stay)
  if (typeof KW25 !== 'undefined') KW25.places = KW25.places.filter(([k, x, y]) => !(STALL.test(k) && y < 545) && !(k === 'c_cottage3' && Math.abs(x - 4462) < 4));
  for (let i = STR25.length - 1; i >= 0; i--) if (STR25[i][1] < 500 && STR25[i][1] > 190) STR25.splice(i, 1);                   // fair strings over the old rows
  const wa = wlAdd; wlAdd = function (k, x, y, o) { if ((o && o.tag === 'tree' || k === 'apples') && x > 4300 && x < 4660 && y > 640 && y < 840) return null;
    if ((o && o.tag === 'tree' || /^(apples|oak_|pine_|apple|fruit)/.test(k)) && x > 5290 && x < 5440 && y > 690 && y < 850) return null;                          // fix r1: the orchard stands back off the waiting cart and the fells road
    if (k === 'wallv' && Math.abs(x - 5260) < 4 && y > 726 && y < 766) return null;                                                     // fix r1: the cart gate is a real gap in the east wall
    return wa(k, x, y, o); }; }
// footprints (so nothing is walked through, and nothing stops you where you can see a way)
const FOOT40 = [];
const foot40 = (x, y, w, h) => FOOT40.push([x - w / 2, y - h, x + w / 2, y]);
foot40(KW40.stage[0], KW40.stage[1], 100, 26);
const night40 = () => done40() && (hour >= 18.5 || hour < 4.5);              // fix r1: after the bell the stalls are packed away; k41's benches are the seating
for (const [x, y] of KW40.stalls) { foot40(x, y, 44, 10); FOOT40[FOOT40.length - 1].stall = 1; }
for (const [, x, y] of KW40.fronts) foot40(x, y, 64, 26);
foot40(KW40.dip[0], KW40.dip[1], 40, 8); foot40(KW40.wick[0], KW40.wick[1], 40, 8); foot40(KW40.beam[0] - 4, KW40.beam[1], 30, 6); foot40(KW40.yardCart[0], KW40.yardCart[1], 50, 10);
for (const [x, y] of KW40.skeps) foot40(x, y, 44, 8);
for (const [x, y] of KW40.render.vats) foot40(x, y, 40, 14); foot40(KW40.render.casks[0], KW40.render.casks[1], 36, 10);
for (const [x, y] of KW40.low) foot40(x, y, 48, 28);
// ---- the gates: south (papers, visibly barred to outlanders) and the cart gate (a counting boom, lifted only for carts) ----------------
const outside40 = () => !in40();
function boom40Draw(x0, x1, y, up) { const n = chNight(), dk = c => n > .2 ? nDim25(c, n) : c; g.fillStyle = dk('#3a2a1e'); g.fillRect(x0 - 2, y - 16, 4, 17); g.fillRect(x1 - 2, y - 16, 4, 17);
  if (up) { g.fillStyle = dk('#c0392b'); g.fillRect(x0 - 1, y - 40, 3, 26); g.fillStyle = dk('#f2e6c8'); for (let j = 0; j < 26; j += 8) g.fillRect(x0 - 1, y - 40 + j, 3, 4); return; }
  g.fillStyle = dk('#3a2a1e'); g.fillRect(x0, y - 12, x1 - x0, 5); for (let i = 0; i < x1 - x0; i += 8) { g.fillStyle = dk(i % 16 ? '#f2e6c8' : '#c0392b'); g.fillRect(x0 + i, y - 11, Math.min(8, x1 - x0 - i), 3); } }
// the cart gate: a timber frame set into the east wall, the comb-cart road running out of it to the fells
const CG40 = {t: 0, cart: null, n: 13};
function cgate40Draw() { const {x, y0, y1} = KW40.gate, n = chNight(), dk = c => n > .2 ? nDim25(c, n) : c;
  g.fillStyle = dk('#8a7a62'); g.fillRect(x - 14, y0 - 4, 28, y1 - y0 + 10);                               // the cart ruts, worn into the wall's foot
  g.fillStyle = dk('#6e604c'); g.fillRect(x - 14, y0 + 8, 28, 3); g.fillRect(x - 14, y1 - 12, 28, 3);
  g.fillStyle = dk('#4e3424'); g.fillRect(x - 14, y0 - 30, 28, 6); g.fillStyle = dk('#8e6844'); g.fillRect(x - 14, y0 - 30, 28, 2);   // lintel
  g.fillStyle = dk('#4e3424'); g.fillRect(x - 14, y0 - 30, 5, 34); g.fillRect(x + 9, y0 - 30, 5, 34);
  g.fillStyle = dk('#e0b448'); g.fillRect(x - 3, y0 - 28, 6, 3); }   // a wax-yellow board over the gate: carts only
function cboom40Draw() { const {x, y0, y1} = KW40.gate, up = !!CG40.cart && CG40.cart.x < x + 60 && CG40.cart.x > x - 60;
  if (up) { boom40Draw(x - 6, x + 6, y1 + 4, true); return; } const n = chNight(), dk = c => n > .2 ? nDim25(c, n) : c;
  g.fillStyle = 'rgba(20,14,40,.28)'; g.fillRect(x + 2, y0 + 4, 3, y1 - y0);                                                     // its shadow on the ruts
  g.fillStyle = dk('#3a2a1e'); g.fillRect(x - 3, y0 - 8, 5, y1 - y0 + 6); for (let j = 0; j < y1 - y0 + 4; j += 8) { g.fillStyle = dk(j % 16 ? '#f2e6c8' : '#c0392b'); g.fillRect(x - 2, y0 - 7 + j, 3, 4); }
  for (const py of [y0 - 2, y1 + 4]) { g.fillStyle = dk('#2a1c12'); g.fillRect(x - 4, py - 18, 7, 18); g.fillStyle = dk('#6e4a2e'); g.fillRect(x - 4, py - 18, 7, 2); } }
// carts come down off the fells all day and roll in; the counting boom lifts for each
function cart40Step(dt) { if (!kw40() || !work40()) { CG40.cart = null; return; } CG40.t += dt;
  if (!CG40.cart && CG40.t > 9) { CG40.t = 0; CG40.cart = {x: KW40.road[0][0], y: KW40.road[0][1], ph: 0}; }
  const c = CG40.cart; if (!c) return; c.ph += dt;
  if (c.x > KW40.gate.x - 40) c.x -= 34 * dt; else if (c.y < KW40.yardCart[1] - 40) { c.x -= 20 * dt; c.y += 26 * dt; } else { CG40.cart = null; CG40.n++; } }
function sbarDraw40() { boom40Draw(4442, 4482, 1632, false); }
// ---- smoke: the vats smoke all day, and the north-west breeze lays it out over the south-east wall --------------------------------
const SMK40 = [];
function smoke40Step(dt) { if (!kw40()) return; const on = work40() || (E40().dusk && !done40());
  if (on && SMK40.length < 70) for (const [x, y] of KW40.render.vats) if (Math.random() < dt * 3) SMK40.push({x: x + (Math.random() * 10 - 5), y: y - 44, a: 0, r: 3 + Math.random() * 3});
  for (let i = SMK40.length - 1; i >= 0; i--) { const p = SMK40[i]; p.a += dt; p.x += (8 + p.a * 4) * dt; p.y += (-14 + p.a * 5) * dt; p.r += dt * 2.6; if (p.a > 7) SMK40.splice(i, 1); } }
function smoke40Draw() { for (const p of SMK40) { const k = Math.max(0, 1 - p.a / 7) * .3; g.fillStyle = `rgba(214,206,190,${k.toFixed(3)})`; g.beginPath(); g.arc(Math.round(p.x), Math.round(p.y), Math.round(p.r), 0, Math.PI * 2); g.fill(); } }
// ---- the makers' sign over the lampwright's: the same mark as on the base of her lamp (a lamp with a star in its glass) -------------
function sign40Draw() { const [x, y] = KW40.sign, n = chNight(), dk = c => n > .2 ? nDim25(c, n) : c;
  g.fillStyle = dk('#2a2030'); g.fillRect(x - 12, y - 24, 14, 2); g.fillRect(x - 1, y - 24, 2, 4);
  g.fillStyle = dk('#62302a'); g.fillRect(x - 9, y - 20, 18, 16); g.fillStyle = dk('#a87428'); g.fillRect(x - 8, y - 19, 16, 14);
  g.fillStyle = dk('#f4d070'); g.fillRect(x - 2, y - 17, 4, 1); g.fillRect(x - 3, y - 16, 6, 6); g.fillRect(x - 4, y - 10, 8, 2);
  g.fillStyle = dk('#62302a'); g.fillRect(x, y - 15, 1, 3); g.fillRect(x - 1, y - 14, 3, 1); }
// the counter on his step: brass and glass, old lamps in a row
function counter40Draw() { const [x, y] = KW40.lw, n = chNight(), dk = c => n > .2 ? nDim25(c, n) : c, X = x + 14, Y = y + 2;
  g.fillStyle = 'rgba(20,14,40,.22)'; g.fillRect(X - 1, Y, 26, 2); g.fillStyle = dk('#4e3424'); g.fillRect(X, Y - 10, 24, 10); g.fillStyle = dk('#b08a5e'); g.fillRect(X, Y - 12, 24, 3); g.fillStyle = dk('#d4b07a'); g.fillRect(X, Y - 12, 24, 1);
  for (let i = 0; i < 3; i++) { const lx = X + 3 + i * 8; g.fillStyle = dk('#a87428'); g.fillRect(lx, Y - 15, 5, 3); g.fillStyle = dk(i === 1 ? '#bfe0e8' : '#d8eef0'); g.fillRect(lx + 1, Y - 20, 3, 5); g.fillStyle = dk('#f4d070'); g.fillRect(lx + 1, Y - 21, 3, 1); } }
// the waiting cart outside, its sacking sling slung under the axle (drovers' kids ride there, out of the sun)
function wcart40Draw() { const [x, y] = KW40.waitCart; spr40('kwWaxCart', x, y, false, false);
  const n = chNight(), dk = c => n > .2 ? nDim25(c, n) : c; g.fillStyle = dk('#8e7a58'); g.fillRect(x - 14, y - 7, 26, 3); g.fillStyle = dk('#6e5a40'); g.fillRect(x - 14, y - 5, 26, 1); }
function rcart40Draw(c) { spr40('kwWaxCart', c.x, c.y, false); }
// ---- the people: makers, busy; nobody looks up ----------------------------------------------------------------------------------
const P40 = [];
const w40 = (id, x, y, row, two, lines, opt = {}) => { const f = npc17(id, 'wild', x, y, row, two, () => pre40() && work40() && in40() && !(E40().dusk && !done40()), ff => say2(lines(ff)), opt); if (opt.s40) { f.sheet40 = true; f.row = opt.s40r; } P40.push(f); return f; };
const gk40 = npc17('gk40', 'wild', KW40.gate.x - 26, KW40.gate.y1 + 10, 1, false, () => pre40() && work40() && !E40().dusk, f => say2([['gk40', ['(He chalks a mark on his board for the cart. Not for you.) ' + (CG40.n) + '.', 'Carts. I count carts.', '(He looks at the road, past you, for the next one.)'][f.line++ % 3]]]));
gk40.sheet40 = true; gk40.row = 1;
w40('wg40', KW40.beam[0] + 18, KW40.beam[1] + 6, 6, false, f => [['wg40', ['Hive nine. Twenty-two and a half. Chalk it.', 'Mind the beam. Hive four. Light again. Chalk it.', '(She knows every hive by name. She doesn\'t ask yours.)'][f.line++ % 3]]], {face: -1});
w40('boss40', KW40.render.vats[1][0] - 4, KW40.render.vats[1][1] + 16, 0, false, f => [['boss40', ['STRAINER! Thank you, love!', 'MIND YOUR ELBOWS, the copper\'s HOT. Good lad.', 'NUMBER THREE\'S CATCHING! Lovely. Lovely.'][f.line++ % 3]]], {s40: 1, s40r: 2});
w40('pr40', KW40.render.casks[0] - 4, KW40.render.casks[1] + 16, 9, true, f => [['pr40', ['Seed oil. For the lamps, not the candles. Lamps are for people who stay in.', 'There was a woman, every winter, first frost. Two jugs. Always paid in coin, never in talk.', '(He turns the press. He\'s still turning it when you go.)'][f.line++ % 3]]], {face: -1});
w40('dp40', KW40.dip[0] + 26, KW40.dip[1] + 4, 4, true, f => [['dp40', ['Nineteen. Twenty. I\'m paid by the coat. Twenty-one.', 'You\'ve made me lose count. Twenty. No. Twenty-one.'][f.line++ % 2]]], {face: -1});
w40('wk40', KW40.wick[0] - 6, KW40.wick[1] + 14, 7, false, f => [[['wk40', 'Over, under,'], ['wk40b', '...and through.']], [['wk40', 'You\'re in my light, love.'], ['wk40b', 'She means the window.']], [['wk40', '(Two pairs of hands, one plait. Neither of them looks up.)']]][f.line++ % 3]);
w40('wk40b', KW40.wick[0] + 14, KW40.wick[1] + 14, 8, false, f => [['wk40b', ['...and through.', 'Mind the skein. She\'s mind the skein.'][f.line++ % 2]]], {face: -1});
w40('st40', KW40.stalls[0][0], KW40.stalls[0][1] + 14, 3, false, f => [['st40', ['Tapers, pillars, paper. Oil by the jug.', '(She smiles at someone behind you.) Two? Lovely.'][f.line++ % 2]]]);
const lw40 = npc17('lw40', 'wild', KW40.lw[0], KW40.lw[1], 0, false, () => pre40() && (hour >= 6 && hour < 20.5), f => lwTalk40(f)); lw40.sheet40 = true;
SPK.lw40 = () => [lw40.x, lw40.y, lw40.y - 31];
// the old stallholders of the old fair go with it; the bells stay cut
if (typeof SH25 !== 'undefined') for (const [id] of SH25) { const f = FOLK.find(q => q.id === id); if (f) { const w0 = f.when; f.when = () => !pre40() && w0(); const it = INTERACT.wild.find(e => typeof e.x === 'function' && Math.abs(e.x() - f.x) < 1 && Math.abs(e.y() - f.y) < 1 && e.label === 'to talk'); if (it) it.when = f.when; } }
// the lamplighter: her old lantern-catching chores stay off in this town; she walks the dusk loop
{ const it = typeof lamp25 !== 'undefined' && INTERACT.wild.find(e => typeof e.x === 'function' && e.label === 'to talk' && Math.abs(e.x() - lamp25.x) < 1 && Math.abs(e.y() - lamp25.y) < 1);
  if (it) { const a0 = it.act; it.act = function () { if (!pre40()) return a0.call(this); lamp25.hop = .2; const n = chNight() > .4;
      say2([['lamp25', n ? ['Every hook. I check them twice.', 'Up you go. Stay.', '(She\'s up a ladder, talking to a lantern.)'][(lamp25.line = (lamp25.line || 0) + 1) % 3] : ['Wicks trimmed, glass wiped. Dusk does the rest.', '(She\'s counting hooks, not people.)'][(lamp25.line = (lamp25.line || 0) + 1) % 2]]]); }; } }
// ---- EP 13 · THE WAX CARTS --------------------------------------------------------------------------------------------------------
function south40() { const e = E40(); if (e.turned) return say2([['captain', ['Papers.', 'No papers, no gate.', '(He\'s already looking at the next one in the line.)'][(e.tn = (e.tn || 0) + 1) % 3]]]);
  say2([['captain', 'Papers.'], ['boy', 'I haven\'t got any.'], ['captain', 'Then you haven\'t got a gate.'], ['boy', 'Behind him, people with papers go in and out, folding them away without looking.'],
    ['ranger', 'Honey. The whole town\'s honey.'], ['boy', 'Away round the east wall, a cart track runs off up the fells. Smoke over the wall, drifting off over the heath.']],
    () => { e.turned = 1; questSync(); saveGame('kw-turned'); }); }
function under40() { const e = E40();
  if (!e.under) return say2([['boy', 'A wax cart, stood at the trough while the mules drink. Blocks of honey-coloured wax stacked high, warm in the sun.'],
    ['boy', 'Under the axle, a sling of sacking, worn shiny. Room for two, lying down.'], ['ranger', '...'], ['ranger', 'I\'ve done worse.']], () => { e.under = 1; questSync(); });
  ride40(); }
function ride40() { const e = E40(), s = S17();
  const C = (t, txt) => ({at: t, fn: () => { cardText = txt; }});
  runCut([{at: 0, fn: () => { talkClose(); document.body.classList.add('carding'); }}, {at: 0, dur: 1, during: k => { cardDim = k; }},
    C(1.2, 'The sacking is all wax and mule. The wheels start to turn a hand\'s width from your ear.'),
    C(4.4, 'The boom goes up. Boots in the dust beside you. A voice: "Fourteen." A bit of chalk squeaks.'),
    C(7.6, 'Nobody looks under a cart. Nobody counts what\'s under it.'),
    C(10.6, 'The yard. Then heat, and smoke, thick and sweet as burnt toffee. You let go.'),
    {at: 13.6, fn: () => { cardText = ''; e.in = 1; s.kwGate = true; CG40.n = Math.max(CG40.n, 14); __scape.setScene('wild', KW40.render.drop[0], KW40.render.drop[1], 3);
      const rg = party.find(p => p.id === 'ranger'); if (rg) { rg.x = KW40.render.drop[0] + 16; rg.y = KW40.render.drop[1] + 4; } snapCam && snapCam(); }},
    {at: 13.7, dur: 1.2, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: 15, fn: () => { cardDim = 0; document.body.classList.remove('carding'); questSync(); saveGame('kw-in');
      say2([['boy', 'You roll out of the smoke onto warm stones. Three copper vats, men in vests, someone shouting kindly.'], ['boy', 'Nobody stops. Nobody looks.'],
        ['ranger', '(Coughing.) Toffee.']]); }}]); }
function signLook40() { const e = E40(); e.mark = 1; questSync();
  say2([['boy', 'A brass sign over a narrow door: a lamp with a star in the glass.'], ['boy', 'You turn her lamp over. The same lamp, the same star, stamped in the base. You\'ve looked at it a hundred times.']]); }
function lwTalk40(f) { const e = E40();
  if (!in40()) return;
  if (e.gift) return say2([['lw40', ['Mind the glass on your way.', '(He\'s polishing a chimney. He holds it up to the light, then to you, then back.)', 'First frost. ...Never mind.'][f.line++ % 3]]]);
  if (!e.mark) return say2([['lw40', '(He doesn\'t look up from the glass.) Brass is extra. Glass is extra. Everything\'s extra.']], () => { e.metLw = 1; });
  say2([['boy', 'You hold out her lamp.'], ['lw40', '(He doesn\'t look up.) Brass is extra. Glass is extra.'], ['boy', 'You keep holding it out.'],
    ['lw40', '(He takes it. He turns it over. His thumb finds the star on the base and stops there.)'], ['lw40', 'That\'s one of mine.'],
    ['lw40', 'Forty winters back, near enough. I did the glass twice. She made me.'],
    ['lw40', 'Came in every winter, first frost. Oil and wicks. Never looked at the candles. Everyone looks at the candles.'],
    ['lw40', 'First time, she can\'t have been much older than you. Haggled me down on the glass till I was paying her.'],
    ['lw40', 'Then left the difference in my till when I wasn\'t looking. Found it a week after. Never said a word about it, either of us.'],
    ['lw40', '(He nearly smiles. He goes in. A drawer sticks, then gives.)'],
    ['boy', 'He comes back with a small parcel in waxed paper, tied with string. Her writing on a tag, the one off the jam labels.'],
    ['lw40', 'Her usual. Been on the shelf since the first frost. She\'s late this year.'],
    ['lw40', 'Tell her the wicks are better this year.'],
    ['boy', 'You open your mouth to tell him.'], ['boy', 'You don\'t.'],
    ['boy', 'You take the parcel. It weighs exactly what it should.'],
    ['lw40', '(He looks at you over the loupe for a long moment, the way he looked at the glass.)'], ['lw40', 'Shop\'s shutting.']],
    () => { e.gift = 1; items.add('line40'); questSync(); saveGame('kw-lw'); dusk40(); }); }
function dusk40() { const e = E40(), s = S17(), h0 = Math.max(hour, 15);
  runCut([{at: 0, fn: () => { e.dusk = 1; say('Down the yard, a hand bell, once. Tools go down all along the lane.', 3.2); }},
    {at: 0, dur: 9, during: k => { hour = h0 + (18.7 - h0) * k; }},
    {at: 3.4, fn: () => { say('The makers walk home past you, south, the way they came this morning. Nobody looks. They\'re tired, and talking.', 3.6); }},
    {at: 7.2, fn: () => { say('Up on the field, a woman with a ladder lights a lantern. Then the next. Then the next.', 3.4); }},
    {at: 10.6, fn: () => { say('In the square the awnings come down. The stall boards turn round to face the stage.', 3.4); }},
    {at: 14.2, fn: () => { hour = Math.max(hour, 18.7); e.done = 1; s.e40 = Object.assign(s.e40 || {}, {done: 1}); questSync(); saveGame('kw-dusk');
      say2([['ranger', '...'], ['ranger', 'Different town.']]); }}]); }
// south gate: the captain stands in the arch; the boom is down for anyone outside without papers
INTERACT.wild.push({x: KW40.south.x, y: KW40.south.y + 18, r: 26, label: 'to talk', badge: [KW40.south.x, KW40.south.y - 30], when: () => on40() && outside40(), act() { south40(); }});
INTERACT.wild.push({x: KW40.waitCart[0], y: KW40.waitCart[1] + 6, r: 26, label: () => E40().under ? 'to climb under' : 'to look', badge: [KW40.waitCart[0], KW40.waitCart[1] - 46], when: () => on40() && !in40() && work40(), act() { under40(); }});
INTERACT.wild.push({x: KW40.sign[0], y: KW40.lw[1] - 4, r: 18, label: 'to look', badge: [KW40.sign[0], KW40.sign[1] - 34], when: () => in40() && !E40().mark, act() { signLook40(); }});
// ---- the quest line ----------------------------------------------------------------------------------------------------------------
{ const qt0 = questText; questText = function () { const r = qt0(); if (!pre40() || !story.s17) return r; const e = E40();
  if (done40()) { if (S17().e41 || S17().e14) return r; return (hour >= 18.5 || hour < 5) ? 'Night in Kindlewick. The whole square is facing the stage.' : 'Kindlewick. Her usual, wrapped, in your pack.'; }
  if (e.dusk) return 'Dusk. The town turning round.';
  if (e.gift) return 'Her usual, in your hands.';
  if (e.in) return e.mark ? 'A star in the glass. The narrow door on Chandlers\' Lane.' : 'Inside. Smoke, honey, and nobody looking.';
  if (e.under) return 'A sling under a wax cart. Room for two.';
  if (e.turned) return 'Papers at the gate. Away round the east wall, the wax carts roll in off the fells.';
  return r; }; }
// ---- hooks ------------------------------------------------------------------------------------------------------------------------
{ const wb = wlBlock; wlBlock = function (x, y) {
    if (scene === 'wild' && story.s17 && x > 4100 && x < 5800 && y < 1700) {
      if (pre40() && x > 4436 && x < 4486 && y > 1616 && y < 1648 && outside40() && hero.y > 1624) return true;                       // the boom across the arch
      if (x > KW40.gate.x - 16 && x < KW40.gate.x + 16 && y > KW40.gate.y0 - 4 && y < KW40.gate.y1 + 4) return true;                 // the cart gate: a striped counting boom, lifted only for carts
      if (on40() && !in40() && x > KW40.waitCart[0] - 25 && x < KW40.waitCart[0] + 25 && y > KW40.waitCart[1] - 10 && y < KW40.waitCart[1]) return true;
      const nn = night40(); for (const r of FOOT40) if (!(nn && r.stall) && x > r[0] && x < r[2] && y > r[1] && y < r[3]) return true; }
    return wb(x, y); }; }
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !story.s17 || !kw40()) return;
    const near = (x, y, r) => Math.abs(x - hero.x) < r && Math.abs(y - hero.y) < r * .8, nt = chNight(), lit = nt > .45;
    const P = (name, x, y, l, hw = 24, hh = 40) => { if (near(x, y, 460)) items_.push({x, y, hw, hh, d: () => spr40(name, x, y, l)}); };
    P('kwStage', KW40.stage[0], KW40.stage[1], lit || !!E40().dusk, 52, 70);
    if (!night40()) for (const [x, y] of KW40.stalls) P('kwCandleStall', x, y, false, 25, 44);
    for (const [k, x, y] of KW40.fronts) P(k, x, y, false, 34, 60);
    P('kwDipRack', KW40.dip[0], KW40.dip[1], false); P('kwWickBench', KW40.wick[0], KW40.wick[1], false); P('kwWeighBeam', KW40.beam[0], KW40.beam[1], false);
    P('kwWaxCart', KW40.yardCart[0], KW40.yardCart[1], false); for (const [x, y] of KW40.skeps) P('kwSkeps', x, y, false);
    for (const [x, y] of KW40.render.vats) P('kwVat', x, y, work40() || !!E40().dusk); P('kwOilCasks', KW40.render.casks[0], KW40.render.casks[1], false);
    for (const [x, y] of KW40.low) P(lit ? 'kwRoomLit' : 'kwRoomShut', x, y, lit, 26, 52);
    for (const [x, y] of KW40.hooks) P(lit ? 'kwHookPost' : 'kwHookEmpty', x, y, lit, 6, 48);
    if (near(KW40.sign[0], KW40.sign[1], 460)) { items_.push({x: KW40.sign[0], y: KW40.shop[1] + 1, hw: 10, hh: 30, d: sign40Draw}); if (pre40()) items_.push({x: KW40.lw[0] + 26, y: KW40.lw[1] + 3, hw: 14, hh: 20, d: counter40Draw}); }
    if (near(KW40.gate.x, KW40.gate.y0, 520)) { items_.push({x: KW40.gate.x, y: KW40.gate.y0 - 6, hw: 16, hh: 34, d: cgate40Draw}); items_.push({x: KW40.gate.x, y: KW40.gate.y1 + 2, hw: 8, hh: 40, d: cboom40Draw});
      if (on40() && !in40()) items_.push({x: KW40.waitCart[0], y: KW40.waitCart[1], hw: 28, hh: 38, d: wcart40Draw}); }
    if (CG40.cart) { const c = CG40.cart; items_.push({x: c.x, y: c.y, hw: 28, hh: 38, d: () => rcart40Draw(c)}); }
    if (pre40() && outside40() && near(4462, 1630, 460)) items_.push({x: 4462, y: 1633, hw: 22, hh: 16, d: sbarDraw40});
    if (SMK40.length && near(5060, 1000, 600)) items_.push({x: 5060, y: 1400, hw: 200, hh: 500, d: smoke40Draw}); }; }
{ const nl = n18Lights; n18Lights = function () { const L = nl(); if (!story.s17 || chNight() < .45) return L;
    L.push([KW40.stage[0], KW40.stage[1] - 30, 110, 1]); for (const [x, y] of KW40.low) L.push([x, y - 20, 54, .9]); for (let i = 0; i < KW40.hooks.length; i += 2) L.push([KW40.hooks[i][0] + 6, KW40.hooks[i][1] - 40, 40, .6]); return L; }; }
{ const sa = story13After; let q40 = ''; story13After = function (dt) { sa(dt); if (!story.s17) return;
    if (pre40() && !S17().bells25) S17().bells25 = 1;                         // the bells are cut: the stage replaced them
    if (on40() && !in40() && kw40() && inCity(hero.x, hero.y) && hero.y < 1600 && !cut && !convo) { E40().in = 1; S17().kwGate = true; }   // (debug teleports only: no walking way in)
    cart40Step(dt); smoke40Step(dt);
    if (on40() && !E40().turned && !in40() && scene === 'wild' && hero.x > 4420 && hero.x < 4580 && hero.y > 1612 && hero.y < 1680 && !cut && !convo) south40();
    const k = JSON.stringify([E40(), chNight() > .4]); if (k !== q40) { q40 = k; questSync && questSync(); } }; }
var BELLS25_TXT = '';
// ---- r2 · the Ranger at the bells (k25's beat, cut by the stage above) plays once, on a later Kindlewick night: from the end of
// ep 14 until ep 17's cellar is cleared, when he comes by the cart gate (the way out to the orchard, where k25 puts them under the wall),
// never while the hive is out (ep 15). k25 keeps its own conditions (21:00-23:30, in town, the Ranger along).
{ const bs = bells25Step; bells25Step = function () { const s = S17(); if (!story.s17 || !pre40()) return bs();
    if (s.bellsR2 || typeof done41 !== 'function' || !done41() || (typeof E44 === 'function' && (E44().a || E44().done))) return;
    if (typeof on42 === 'function' && on42() && E42().ph >= 2) return;
    if (Math.hypot(hero.x - WALL25[0], hero.y - WALL25[1]) > 170) return;
    const was = s.bells25; s.bells25 = 0; BELLS25_TXT = 'The gatehouse rings the lanterns out. Tonight, every bell on the wall.'; bs(); if (s.bells25) s.bellsR2 = 1; else s.bells25 = was || 1; }; }
// ---- fix r1 -----------------------------------------------------------------------------------------------------------------------
// the old plaza's folk leave the square once Kindlewick is the candle town (the crier stood inside a bench); the lane's day folk go home at night
{ const hideF = (id, cond) => { const f = FOLK.find(q => q.id === id && q.scene === 'wild'); if (!f) return; const w0 = f.when; f.when = () => !cond() && (!w0 || w0());
    for (const e of INTERACT.wild) if (typeof e.x === 'function' && e.label === 'to talk' && Math.abs(e.x() - f.x) < 1 && Math.abs(e.y() - f.y) < 1) { const i0 = e.when; e.when = () => f.when() && (!i0 || i0()); } };
  const kwOn = () => pre40() || done40();
  for (const id of ['crier', 'fiddler', 'dancer2', 'porter']) hideF(id, kwOn);
  for (const id of ['neonkid', 'trader']) hideF(id, () => kwOn() && chNight() > .45); }
// the old region banner (bells, orchard lanterns) is out of date in the rebuilt town
{ const OLD = 'Bells, over the top of the stair. Lanterns in the orchards below. The next step up, in view.';
  const sy = say; say = function (text, ...a) { if (text === OLD && story.s17) text = 'Smoke and honey over the wall. A lantern on every hook. The next step up, in view.'; return sy.call(this, text, ...a); }; }
// the Low Lanes after dark: red curtains lit from behind, and three rooms worth a look
const LOOK40 = [[0, 'Red curtain, half drawn. In the gap, a bare shoulder, and somebody else\'s hands tying a ribbon on it. Slowly. The curtain twitches shut.'],
  [2, 'A red curtain, lit from behind. Two shadows on it, close, sharing one cup. Someone laughs, low, and the candle gutters.'],
  [3, 'Behind the red, a shadow lets its hair down, pin by pin. It takes its time, like the whole night was made for this.']];
for (const [i, line] of LOOK40) { const [x, y] = KW40.low[i];
  INTERACT.wild.push({x, y: y + 6, r: 18, label: 'to look', badge: [x, y - 58], when: () => in40() && kw40() && (chNight() > .45 || i === 2), act() { say(chNight() > .45 ? line : 'Slates over the window. A chalked note on the door: "Back at the bell."', 5); }}); }
function curtain40Draw(x, y) { const n = chNight(); if (n < .45) return; const k = Math.min(1, (n - .45) / .3), fl = .85 + .15 * Math.sin(performance.now() / 260 + x);
  g.save(); g.fillStyle = `rgba(190,34,52,${(.6 * k).toFixed(3)})`; g.fillRect(x - 21, y - 23, 7, 7); g.restore();
  g.save(); glow(x - 17, y - 20, 16, 'rgba(230,60,70,A)', .32 * k * fl); glow(x + 3, y - 2, 12, 'rgba(220,50,60,A)', .18 * k * fl); g.restore(); }
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !story.s17 || !kw40() || chNight() < .45) return;
    for (const [x, y] of KW40.low) if (Math.abs(x - hero.x) < 460 && Math.abs(y - hero.y) < 370) items_.push({x, y: y + .5, hw: 26, hh: 52, d: () => curtain40Draw(x, y)}); }; }
window.__k40 = {KW40, E40, ev: s => eval(s)};
