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
    for (const bx of [5, 40]) { S.px(bx + 1, 15, '#3a2418'); for (let k = 0; k < 4; k++) S.rect(bx + k, 16, 1, 6 - (k % 2), (i, j) => j === 5 - (k % 2) ? CR[2] : k === 0 ? CR[0] : (k === 2 ? RD[1] : CR[1])); }   // bundles hung from the awning
    for (let x = 0; x < 50; x += 4) { S.px(x + 1, 15, '#000001'); S.px(x + 2, 15, (x >> 2) % 2 ? '#8a3418' : '#b8a47a'); }
    S.rect(1, 42, 4, 3, (i, j) => j === 0 ? '#d4865a' : '#94502e'); S.px(2, 41, '#6ea456'); S.px(3, 40, '#e8506a'); S.px(1, 40, '#4a7e44');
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

  // ================= r3 · STREET AND YARD DRESSING ==============================================================================
  const hh3 = (x, y, s) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const dk3 = (c, k) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, parseInt(c.slice(i, i + 2), 16) * k | 0)).toString(16).padStart(2, '0')).join('');
  // ---- a picket fence run (kw1's garden fences): two rails, pointed pickets lit on the left
  mk('kwFence', 26, 13, 13, 12, S => { S.rect(0, 5, 26, 1, WD[1]); S.rect(0, 9, 26, 1, WD[2]);
    for (let x = 1; x < 26; x += 3) { S.rect(x, 2, 2, 10, (i, j) => j === 0 && i === 1 ? null : i ? '#c8bea8' : '#f0e8d4'); S.px(x, 1, '#f0e8d4'); } }, {o: '#3a3028', s: ['blob', 0, 0, 13, 1]});
  // ---- a clipped box hedge: lit top face, leafy front, a dark foot
  mk('kwHedge', 28, 19, 14, 18, S => { S.rect(1, 2, 26, 5, (i, j) => hh3(i, j, 3) < .25 ? '#b4d884' : j < 2 ? '#9cc870' : '#86b660');
    S.rect(1, 7, 26, 10, (i, j) => { const v = hh3(i, j, 4); return j > 7 ? '#1e3e2a' : v < .15 ? '#6ea456' : v < .55 ? '#4a7e44' : '#3a6a3c'; }); S.rect(1, 17, 26, 1, '#2a2418'); }, {o: '#1e3020', s: ['blob', 0, 0, 14, 2]});
  // ---- a garden shed: plank walls, a mossy lean-to roof, a half door
  mk('kwShedS', 34, 38, 17, 36, S => { planks(S, 3, 16, 28, 19, 4); S.rect(3, 34, 28, 1, WD[4]);
    S.poly([[0, 17], [33, 17], [31, 5], [2, 5]], (x, y) => (y % 3 === 0) ? '#405038' : hh3(x >> 1, y, 5) < .3 ? '#8aa070' : '#6c845a'); S.rect(0, 17, 34, 1, '#2c3828');
    S.rect(12, 21, 9, 14, (i, j) => (i === 0 || j === 0) ? WD[4] : j === 6 ? WD[3] : i % 3 === 0 ? WD[3] : WD[1]); S.px(19, 28, BS[0]);
    S.rect(24, 20, 5, 5, (i, j) => (i === 0 || j === 0 || i === 4 || j === 4) ? WD[4] : j < 2 ? '#46587a' : '#2e3850'); S.rect(4, 30, 5, 5, (i, j) => j === 0 ? '#d4865a' : '#94502e'); S.px(5, 28, '#6ea456'); S.px(6, 27, '#e8506a'); }, {o: '#2a2018', s: ['blob', 0, 0, 17, 2]});
  // ---- a washing line between two posts: shirts, a sheet, a striped towel
  mk('kwWash', 48, 32, 24, 30, S => { post(S, 1, 4, 2, 26); post(S, 45, 4, 2, 26); for (let x = 3; x < 45; x++) S.px(x, 6 + Math.round(Math.sin((x - 3) / 42 * Math.PI) * 3), '#d8d0c0');
    const hang = (x0, w, h, c, c2) => { for (let i = 0; i < w; i++) { const y0 = 7 + Math.round(Math.sin((x0 + i - 3) / 42 * Math.PI) * 3); S.rect(x0 + i, y0, 1, h - (i % 4 === 3 ? 1 : 0), (q, j) => j === 0 ? dk3(c, 1.1) : (c2 && (j >> 1) % 2) ? c2 : i === 0 ? dk3(c, 1.1) : j > h - 3 ? dk3(c, .82) : c); } };
    hang(6, 8, 9, '#f4f0e4'); hang(16, 10, 13, '#e8dcc0'); hang(28, 6, 8, '#6a8ab8'); hang(36, 6, 10, '#e8d8c0', '#c03a30'); for (const x of [8, 12, 18, 24, 30, 38, 41]) S.px(x, 6 + Math.round(Math.sin((x - 3) / 42 * Math.PI) * 3), '#8a5a3a'); }, {o: '#3a3028', s: ['blob', 0, 0, 22, 1]});
  // ---- a drying rack of tapers: a frame of rods, pairs hung by their wicks to harden
  mk('kwTaperRack', 42, 42, 21, 40, S => { post(S, 2, 3, 3, 37); post(S, 37, 3, 3, 37); S.rect(1, 1, 40, 3, (i, j) => j === 0 ? WD[0] : WD[2]);
    for (const [by, R0] of [[6, CR], [19, RD], [31, CR]]) { S.rect(0, by, 42, 1, FE[1]); for (let x = 7; x < 36; x += 4) { const R = (x >> 2) % 3 === 0 && R0 === CR ? WX : R0, len = by === 31 ? 6 : 9; S.px(x + 1, by - 1, '#f4f0e4');
        for (const dx of [0, 2]) S.rect(x + dx, by + 1, 1, len, (i, j) => j === len - 1 ? R[2] : R[dx ? 1 : 0]); } }
    S.rect(5, 39, 32, 1, WX[2]); S.px(12, 38, WX[1]); S.px(26, 38, WX[1]); }, {o: '#3e2a1a', s: ['blob', 0, 0, 20, 2]});
  // ---- stacked wax blocks against a wall, a sack of wicks on top
  mk('kwWaxStack', 30, 26, 15, 24, S => { for (const [x, y] of [[1, 15], [10, 15], [19, 15], [5, 8], [14, 8], [9, 1]]) block(S, x, y, 9, 7);
    S.rect(20, 3, 8, 6, (i, j) => j === 0 ? '#e8dcc0' : i === 0 ? '#d8ccb0' : '#b8a888'); S.px(23, 2, '#8a5a3a'); S.rect(0, 22, 30, 1, WX[4]); }, {o: '#5a3e1a', s: ['blob', 0, 0, 15, 2]});
  // ---- the chandlery workshop: an open-fronted lean-to, a tile roof, a bench of moulds and tapers, bundles from the beam, a warm stove at the back
  mk('kwWorkshop', 80, 62, 40, 60, S => {
    planks(S, 4, 14, 72, 32, 6); S.rect(4, 14, 72, 3, WD[4]);
    S.rect(52, 24, 16, 20, (i, j) => (i === 0 || i === 15) ? BR[3] : (j % 4 === 3) ? BR[3] : BR[1]); S.rect(55, 34, 10, 8, (i, j) => j > 4 ? GL[2] : j > 2 ? GL[1] : '#2a1410'); S.px(59, 38, GL[0]); S.px(60, 37, GL[0]);
    S.rect(58, 4, 4, 20, (i) => i ? FE[2] : FE[1]);
    S.poly([[0, 16], [80, 16], [76, 2], [4, 2]], (x, y) => (y % 3 === 0) ? CU[3] : ((x + (y / 3 | 0) * 3) % 6 === 0) ? CU[2] : y < 6 ? CU[0] : CU[1]); S.rect(0, 16, 80, 2, (i, j) => j ? '#3a1e14' : WD[3]);
    for (const px_ of [2, 38, 75]) post(S, px_, 18, 3, 41);
    S.rect(8, 22, 40, 1, WD[3]); for (const bx of [10, 18, 26, 34, 42]) { S.px(bx + 1, 23, '#e8e4dc'); for (let k = 0; k < 3; k++) S.rect(bx + k, 24, 1, 8 - (k % 2), (i, j) => j > 5 ? CR[2] : (bx / 8 | 0) % 2 && k === 1 ? RD[0] : CR[k ? 1 : 0]); }
    S.rect(6, 42, 46, 3, (i, j) => j === 0 ? WD[0] : WD[2]); planks(S, 7, 45, 44, 12, 5); S.rect(7, 56, 44, 1, WD[4]);
    for (let x = 9; x < 50; x += 4) { const R = [CR, RD, WX][(x >> 2) % 3]; S.rect(x, 36, 2, 6, (i, j) => j === 0 ? R[0] : i ? R[1] : R[0]); }
    S.rect(24, 38, 3, 4, CR[0]); S.px(25, 37, '#3a2418'); flame(S, 25, 35);
    S.rect(54, 47, 18, 11, (i, j) => (j === 0) ? CU[0] : i < 3 ? CU[1] : CU[2]); S.rect(55, 47, 16, 2, WX[0]); }, {o: '#3a2418', s: ['blob', 0, 0, 40, 3]});
  // ---- the Taper Tower: Kindlewick's mark at the end of Chandlers' Lane. A stone drum, then a tall stack of bundled tapers, wax run down its sides,
  // a brass collar of small lights, and one great wick burning on top day and night
  mk('kwTaperTower', 36, 96, 18, 94, S => {
    S.rect(3, 80, 30, 14, (i, j) => j === 0 ? ST[0] : j === 13 ? ST[3] : i < 3 ? ST[1] : i > 26 ? ST[3] : (j % 5 === 4 || (i + (j / 5 | 0) * 4) % 9 === 0) ? ST[3] : ST[2]);
    S.rect(1, 78, 34, 3, (i, j) => j === 0 ? ST[0] : ST[1]);
    for (let x = 7; x < 29; x++) { const k = x - 7, R = k % 5 === 4 ? CR[2] : (k / 5 | 0) % 2 ? CR[1] : CR[0], top = 18 + Math.abs(k - 10.5) * .6 | 0; for (let y = top; y < 78; y++) S.px(x, y, (y > 44 && y < 48) ? (y === 44 + 1 ? RD[0] : RD[1]) : (y > 66 && y < 69) ? RD[2] : x === 7 ? CR[0] : R); }
    for (const [x, y0, l] of [[9, 26, 9], [14, 22, 14], [20, 24, 7], [25, 28, 11], [11, 50, 8], [23, 50, 12]]) for (let y = y0; y < y0 + l; y++) { S.px(x, y, WX[0]); if (y === y0 + l - 1) S.px(x, y + 1, WX[1]); }
    S.rect(5, 56, 26, 3, (i, j) => j === 0 ? BS[0] : j === 1 ? BS[1] : BS[2]); for (const x of [7, 12, 17, 22, 27]) { S.rect(x, 52, 2, 4, CR[0]); S.px(x, 51, '#3a2418'); S.px(x, 50, GL[1]); S.px(x, 49, GL[0]); }
    S.rect(16, 12, 4, 7, (i, j) => i < 2 ? CR[0] : CR[1]); S.px(17, 11, '#3a2418');
    for (const [x, y, c] of [[17, 1, GL[1]], [17, 2, GL[0]], [16, 3, GL[1]], [17, 3, GL[0]], [18, 3, GL[0]], [16, 4, GL[2]], [17, 4, GL[0]], [18, 4, GL[1]], [15, 5, GL[2]], [16, 5, GL[1]], [17, 5, GL[0]], [18, 5, GL[1]], [19, 5, GL[2]], [15, 6, GL[3]], [16, 6, GL[2]], [17, 6, GL[1]], [18, 6, GL[2]], [19, 6, GL[3]], [16, 7, GL[3]], [17, 7, GL[2]], [18, 7, GL[3]], [17, 8, GL[3]], [17, 9, GL[2]], [17, 10, GL[3]]]) S.px(x, y, c);
  }, {o: '#3a2a22', s: ['blob', 0, 0, 16, 3]});
}


const FOLK40_B64 = 'iVBORw0KGgoAAAANSUhEUgAAADAAAABdCAYAAADjaOUDAAAKOUlEQVR4nO1afWwUxxX/re/sw76zYxsTG3o1xdj0kAq4xg6CgAolpEkobdMAqlJC1aiqCg1QKQihEKEU1ShFoAqEoCKpCsZq+HICIrgypoYCAUMbiE1ND2Owa1/9ednD9n1/ePvHeta7t7t3O+e9Jmr9k063+2bnN++9mXkz83aBCUzgi4E118Z9GfhTEiX3BcJJM4KGn9FCFi3zBcL4qPYwXn5pA9JNRjhYe1yeZPGrFhBiXyAsKyPkAJBuMgIAtRFJ5bfm2rjJ5mJusrmY4yI+2a+3u4PjIj7u6l/rhedohpOe/DKryPhzDt3jBZy0Xl9/v+Q+Pz8f165f1zyc9OaPPYm5+E7t6+uL+0wy+SXWiL1Dq1jrw4dxeyEZ/AmF0S8T4hrQ9F6l8E9+0WXjwXj5jUrCMyfOIqutAQCwqbYRqF0FALi5hw9tC19ehRv7ZmL+cuDSgRcwKW0J3r/t0qy0nvyqPVC+9JvYVNuIBx/XwNXmx809G7Bw22Es3HZYaAgAdl5ORVHxNM3K682vaMCx4zXCNXv/kmLF2d9vARN5nlrxpPNbc21c+fTXOS40yHGhIW7WgjnCjwsNcVxoMErGP1c+/XVNi1ks/uYrVRwXGuSar1Rp5lecAzwYABweXP8EAIczp2px5tQFAEDl5reweu1KAJzwHD2k/Pc+OYcH/04FRv+JPB6/arwuyFwEAPhb2+9EJPL/iuJfAQB6h29o3q/oyR9zM8fNscAyJRemTOW5PtTjRsjnB3PPndBmjvA7//wYLx1aJymv3ViNzCUFcflVe4CbY8HkojwAwLrAkKIS1aYsBIZH4B5gqYzQyv/bc/3Ie7EoJr/iZo6bY8HXKorh7GBhykxB2YM2GXmH0wv22bkIDI8AgGYj9OZXXQecHSzcA2wsXTDU45Y8Q3NK04ufai/07u7FeHf3YuF++FovTXVqfi2IEUbl2P7Wdck9mWR6IZpfC5R7gGFwdOHX41YO+fzw//0JPA2dYO65tZ+PdeSX9YCDtTPWZhu3Go0wNIXApqiPUyYlRVIvrkZJ4FfsAQdrZ5jmYQBAZr5ZtQFDKtUITAq/Jg0uW55GyB+AsZnPIJhfyIXXEtBSVRPGw6+6kHl9QZiNUyRyT3iAb0Ak94QHkJGeRrUS68mv2gOGDAM83gGZDIBETqv8f4t/AhPQiLi5Ua1INDc6Xn7FSWzNtXE//ME3aPjx4VlwNNtpvfhVo5C9rZOqAVroxf+/l5lL9K2LKdCnqa7e/LLkboE1EXoerkd9CJjyYyZ39eAHxia1ZA7wQhtnCvCZ4+pldBm3dY9il+vBT+pac22cg7UzEgOsuTz5SsYIe4TBusvd+MvGFXGJlx+qxw4rSYdow0rGSMUPABfeewOdXT0AgA27amDNtXGyISQ2QCsepYRGDQAqHYzqMBoPPwAc3vmKRL5hV038KLRx23PCP/lFl80cSUWlg4mp/HgwcyRVJtuwi8+vqq4DRLmyilJs3Mb/j5VBKPvpL30AgN0Hr8BroFdu47bncGjPJYljDu25JCkDgIwIr/SbPy5H8czpAICAKV/dALHCWw9eRcOxUknZt39yAA3HSlFUUjQqvUKtOOHS6iAA+GO4C3jQJTyrOIQuh+XvbvVGWUWpoPTWg1dlZURWVFIkchIPtssjXEsMcLB2JmDKR3lBIQAg+JhP+TUc2yxTgMgmB9LR1e5AeUGh5vGvp4MUe8Bj4BNWaUVZsrKtW/ZJ7j83+SR1YoE4aPZX0gDQOYjUKb3lRfnjkLoBDtbO3HDlYOuWfTJlAWDv/jeFa3tLK/btqcap01dww5VDHX1oHATwk7ahYxhZk9IEWczzwDzzAKZlmZEXyVB85nHoCdzBEJo8U6gP9Yty+Jd2YodEw97SivePnAcA3HDlABhbiclwVd2zzDMPYK6Zzw6EIxEAwIIZMwAAn3Z2SuT3/WxCRhAHZQdNAACjQRqHCf8HnxsEbrKhU9wLiYlfnFaMJncPsoMmQXGC+YWF0krtADAAwKbpUCN2UDgYkfHL0Y4PIFWcQHUlbnL3oHvIo1asCC1barGDnAavZu555gFFfqoDTf+Q8puURKDkoET4qQx4OkseNfQ0KhF+RQPMaUasWa/tJTNptMkzJSkbOSWjxFCNQotyXPAEw5IooQZxlIgHwv2zn6/C/oMf8RN5NNrE4ieIbifuOjDXPAVOgxdD/iDcQX4FJDIAaOgYpvY8mYh68H8hWQk9h5lqYsvo60Yo3YBPh8e+rGpl+a4OjYzJIiOxuz/Z/KpzYBLjRtgrjQDGDH5CieXh9GkJpRWTyT+BCfw/gTp2R0OvCZYov+av19eX9SiWV92ZqqmhZPGrplWiiSu/swJIMQAkLgvX9aMNaTsLRLcxXn7VdUBCrAE76upRdWcq1Z5ofVnPuPkV85cyrzApQGQ0ExB9b0gFuBFgJKLZCInyCfADMY6UMoxEAETU7yOh6BoxIXZQIvykLhlSks0cIV9bOB0lBWbsqKvnPRLnt6OuHvC7qQxZWzidin9HXT0qlyzA0hVrsHTFGqwv6+H3VLEaKSkw4+jda5qVqvzWQgA3VSec2EF3g05q/vpJY8mEpSvWADgtH0I17VnIfrYEt27zh5jXninB8dsP8dozJcIzx28/lJQhFbAdbQEAeFyx50A0vyakAv9o7cVSkWjTkToAWepzgChMErDi7DFBWUUpfB4+c9bhYOH2BrUrJWonroMAWDLSsOlIHbYstwnpdY/LrC29vr26ERdF92UVpXh+y+9xsUKUXq9rplZc3E48B+118F92Xc2w4aooBiieyE5++Jlw/erbVcjLVE4tjgckvf7q21XYe65ZVra9uhGAcnq9u13l/YCDtTMelxnLFs8DwGeP//Sb9YoKXNz/CwBj2eNli+fB4zJrWsjEDlLj14qYZ2KSPRY3cvDjW5JnxNnjeFByUDQ/gZKDlKCYXj9x8j4OXGjEgQuNsgpvfHeBcG1vacXpz9rROBjCiZP3dUmvx3KQx2XG3fNnMW3GVwVZzLSKJS+InKeegjlDeQ44XSz8/gDcTvpv5gqLec4TO3+k+py9pRXv1NwBAHS28WmW9BzeIJ8rPXZ63ZIXhHUqv+/wePnKs22zeLJOh0TuGhxMyAjiIIJoRxH+rkc+uvS6JS+I2bNK0NvXL1GcoLBQ+sHDP+2tAAZhpUivEwd5vF4ZvxytAG16vbevH67BwXi6SJCe49OUXicOIh7WAkteUJGfKjMXDNKvtGpQclAi/FQGpKWlyWR6GpUIv6IBudnZ+PXq+VSNup1pQmTQVFEjlIwSQzUKFRZngH3yRBIl1CCOEvFAuN95pQyb/9AgTOR4/ARU6XVxpPAF/PD7+Q+yxY06WZba82Qi6sEf80AzkpGNBWu/h0cPHehu74L3X/zrVSIDAPb8Wa16C3Cwdsaaa+P04FfPTmcNYWp+jkTe08e/nBbLe/pc8A9lUfeAXvyqPWA0TBIIxTJxQwColdeb/z/nDzB8E4HJXgAAAABJRU5ErkJggg==';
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
  // r4 (review r3 #8): the second chandlery booth is not a clone: its red tile roof becomes a mossy plank roof (n89), and its
  // shutter is propped open on a lit counter of candles
  try { const A_ = out.kwChandlery; if (A_) { const cv = document.createElement('canvas'); cv.width = A_.w; cv.height = A_.h; const c = cv.getContext('2d'); c.drawImage(A_.cv, 0, 0);
      const im = c.getImageData(0, 0, A_.w, A_.h), D = im.data, MP = [[168, 200, 88], [122, 162, 62], [94, 120, 70], [86, 130, 46], [58, 96, 36], [70, 60, 40]];
      for (let y = 0; y < A_.h; y++) for (let x = 0; x < A_.w; x++) { const i = (y * A_.w + x) * 4; if (!D[i + 3]) continue; const r = D[i], g_ = D[i + 1], b = D[i + 2];
        if (r > 120 && r > g_ * 1.35 && r > b * 1.6 && y < A_.h * .45) { const L = (r + g_ + b) / 3, v = (x * 7 + y * 3 + ((x >> 2) * 5)) % 11; let m = L > 150 ? 0 : L > 120 ? 1 : L > 95 ? 3 : 4; if (v < 3 && m > 0) m = 2; if ((x + 40) % 5 === 0) m = 5; [D[i], D[i + 1], D[i + 2]] = MP[m]; } }
      c.putImageData(im, 0, 0); out.kwChandlery2 = Object.assign({}, A_, {cv, nt: null, nd: null}); } } catch (e) { console.warn('kw40 booth2', e); }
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
  fronts: [['kwChandlery', 4790, 790], ['kwChandlery2', 4880, 790]],       // chandlery half-doors facing the lane from the south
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
// r3 (A1, A7): the Low Lanes' gardens, the Wax Yard's workshop, racks, vat and wax stacks, and the Taper Tower at the end of Chandlers' Lane.
// [sprite, x, y, footprint w, footprint h, lit]; every footprint is the drawn base, so you're stopped only where you can see a thing
const KWA3 = [['kwHedge', 4150, 604, 26, 7], ['kwFence', 4138, 788, 26, 4], ['kwShedS', 4140, 820, 30, 14],
  ['kwWorkshop', 5036, 902, 76, 22, 1], ['kwTaperRack', 5180, 890, 38, 6], ['kwVat', 5228, 884, 40, 14, 2], ['kwWaxStack', 5232, 962, 26, 8], ['kwWaxStack', 5150, 962, 26, 8], ['kwWaxStack', 5006, 960, 26, 8],
  ['kwTaperTower', 5228, 726, 20, 8, 1]];
for (const [, x, y, w, h] of KWA3) foot40(x, y, w, h);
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
    KW40.low.forEach(([x, y], i) => P((lit ? 'kwRoomLit' : 'kwRoomShut') + i, x, y, lit, 26, 70));
    for (const [k, x, y, , , l] of KWA3) P(k, x, y, l === 2 ? work40() || !!E40().dusk : !!l, ART40[k] ? ART40[k].w >> 1 : 20, ART40[k] ? ART40[k].ay : 40);
    for (const [x, y] of KW40.hooks) P('kwHookPost', x, y, nt > .3, 6, 48);
    if (near(KW40.sign[0], KW40.sign[1], 460)) { items_.push({x: KW40.sign[0], y: KW40.shop[1] + 1, hw: 10, hh: 30, d: sign40Draw}); if (pre40()) items_.push({x: KW40.lw[0] + 26, y: KW40.lw[1] + 3, hw: 14, hh: 20, d: counter40Draw}); }
    if (near(KW40.gate.x, KW40.gate.y0, 520)) { items_.push({x: KW40.gate.x, y: KW40.gate.y0 - 6, hw: 16, hh: 34, d: cgate40Draw}); items_.push({x: KW40.gate.x, y: KW40.gate.y1 + 2, hw: 8, hh: 40, d: cboom40Draw});
      if (on40() && !in40()) items_.push({x: KW40.waitCart[0], y: KW40.waitCart[1], hw: 28, hh: 38, d: wcart40Draw}); }
    if (CG40.cart) { const c = CG40.cart; items_.push({x: c.x, y: c.y, hw: 28, hh: 38, d: () => rcart40Draw(c)}); }
    if (pre40() && outside40() && near(4462, 1630, 460)) items_.push({x: 4462, y: 1633, hw: 22, hh: 16, d: sbarDraw40});
    if (SMK40.length && near(5060, 1000, 600)) items_.push({x: 5060, y: 1400, hw: 200, hh: 500, d: smoke40Draw}); }; }
{ const nl = n18Lights; n18Lights = function () { const L = nl(); if (!story.s17 || chNight() < .45) return L;
    L.push([KW40.stage[0], KW40.stage[1] - 30, 110, 1]); L.push([5228, 650, 70, .9]); L.push([5040, 880, 40, .5]); for (const [x, y] of KW40.low) L.push([x, y - 20, 54, .9]); for (let i = 0; i < KW40.hooks.length; i += 2) L.push([KW40.hooks[i][0] + 6, KW40.hooks[i][1] - 40, 40, .6]); return L; }; }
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
// =====================================================================================================================================
// KINDLEWICK v1 LOOK (k40.js). Redrawn from the haven pins (board section 5 + rooms inside): p9 (stone-and-timber shopfronts, slate
// roofs, striped awnings, fan cobbles, potted topiary, picture signs), n69 (the dark village: one lit window, lamp pools), n56 (red
// brick, arched windows, ivy), n79 (a hanging picture sign in ivy), p22 (the night square: dark ground, warm stalls, lantern strings),
// p19 (cobbled forecourt, lamp posts, flower beds), p45/p46 (dense lanes, a lane between yards). Same footprints, doors and anchors as
// the old city sprites (collision unchanged), so every story spot and path stays where it was.
//   Ground: one painted canvas (day + night copy) laid under everything in the walls, drawn before the shadow pass.
//   Buildings, walls, towers, gates: the old atlas sprites are re-skinned in the town (wlSpr), painted once per key and style.
//   Night: windows go dark except one in a few; lit glass, lamp posts, hooks and the stage throw warm pools on the ground.
// =====================================================================================================================================
const KWV = {x0: 3860, y0: 60, x1: 5260, y1: 1620};
const kwvIn = (x, y) => x >= KWV.x0 - 40 && x <= KWV.x1 + 40 && y >= KWV.y0 - 40 && y <= KWV.y1 + 90;
const kwvH = (x, y, s) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const kwvRgb = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const kwvHex = c => '#' + c.map(v => Math.max(0, Math.min(255, v | 0)).toString(16).padStart(2, '0')).join('');
const kwvDk = (h, k) => kwvHex(kwvRgb(h).map(v => v * k));
// glass: dark by day; the same pixels light warm at night (only in the windows that are lit)
const KWG = ['#2e3850', '#46587a', '#7e94b6'], KWG_LIT = {'#2e3850': '#d88a38', '#46587a': '#ffc468', '#7e94b6': '#fff0b8'};
const ARTV = {};
function kwvMk(name, w, h, ax, ay, fn, oc) {
  const buf = new Array(w * h).fill(null);
  const S = {w, h, px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) buf[y * w + x] = c || null; },
    get(x, y) { return x >= 0 && y >= 0 && x < w && y < h ? buf[y * w + x] : null; },
    rect(x, y, ww, hh, c) { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) S.px(x + i, y + j, typeof c === 'function' ? c(i, j) : c); },
    line(x0, y0, x1, y1, c) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) S.px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c); },
    ell(ex, ey, rx, ry, c) { for (let y = Math.floor(ey - ry); y <= ey + ry; y++) for (let x = Math.floor(ex - rx); x <= ex + rx; x++) if (((x + .5 - ex) / rx) ** 2 + ((y + .5 - ey) / ry) ** 2 <= 1) S.px(x, y, typeof c === 'function' ? c(x, y) : c); }};
  try { fn(S); } catch (e) { console.warn('kwv paint', name, e); }
  if (oc) { const add = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!buf[y * w + x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const q = S.get(x + dx, y + dy); return q && q !== '#000001'; })) add.push(y * w + x); for (const i of add) buf[i] = oc; }
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c1 = cv.getContext('2d');
  const gv = document.createElement('canvas'); gv.width = w; gv.height = h; const c2 = gv.getContext('2d'); let ng = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c || c === '#000001') continue; c1.fillStyle = c; c1.fillRect(x, y, 1, 1);
    const L = KWG_LIT[c] || (KW_GLOW.includes(c) ? c : null); if (L) { c2.fillStyle = L; c2.fillRect(x, y, 1, 1); ng++; } }
  return ARTV[name] = {cv, gv: ng ? gv : null, ax, ay, w, h}; }
// ---- palettes (light > dark) -------------------------------------------------------------------------------------------------------
const KWP = {
  honey: ['#f2dca6', '#e0c286', '#c8a468', '#a6824e', '#7c5c38'],          // honey sandstone (the wax town's own stone)
  stone: ['#c8beac', '#aca290', '#8e8474', '#6e665a', '#4e4840'],          // p9's warm grey rubble
  plaster: ['#f6ecd2', '#e8dab8', '#cebc96', '#a8966e', '#7c6c4e'],        // limewash between the timbers
  brick: ['#d27058', '#b4543e', '#92402f', '#6c2e24', '#4a2018'],          // n56's red brick
  plank: ['#a8784e', '#8c603e', '#6e4a30', '#523624', '#3a2618'],
  rose: ['#e8b4a8', '#d4968a', '#b8786e', '#945a54', '#6e3e3c'],           // the Low Lanes' rose plaster
  slate: ['#9cb0c4', '#7a90a8', '#5c7088', '#44546a', '#2e3a4c'],          // p9 blue slate
  tile: ['#f09a66', '#d6784a', '#b45c38', '#8e4430', '#642e22'],           // terracotta
  plum: ['#8a7898', '#6c5a7c', '#524462', '#3c3248', '#282034'],           // n69 / p22 dusk slate
  moss: ['#8aa070', '#6c845a', '#566a48', '#405038', '#2c3828'],           // old mossed tile
  timber: ['#7a5236', '#5e3c28', '#462c1e'], iron: ['#6a6a78', '#4a4a56', '#2e2e38'], brass: ['#f4d070', '#d8a040', '#a87428'],
  leaf: ['#9cc870', '#6ea456', '#4a7e44', '#2e5a36', '#1e3e2a'], flower: ['#e8506a', '#f4c040', '#f4f0e0', '#e87aa8', '#b06ad8', '#f08040']};
// ---- painters -----------------------------------------------------------------------------------------------------------------------
function kwvWall(S, x, y, w, h, kind, P, seed) {
  const R = (a, b) => kwvH(a + seed * 7, b, seed);
  if (kind === 'honey' || kind === 'stone') { const ch = kind === 'honey' ? 5 : 4;
    S.rect(x, y, w, h, (i, j) => { const row = Math.floor(j / ch), r = j % ch, off = (row * 5) % 11, bw = kind === 'honey' ? 11 : 7 + (row % 3), k = Math.floor((i + off) / bw), ii = (i + off) % bw;
      if (r === ch - 1 || ii === bw - 1) return P[3]; const v = R(k, row); const base = v < .18 ? P[0] : v < .62 ? P[1] : v < .9 ? P[2] : P[3];
      if (r === 0 && ii < bw - 2) return v < .5 ? P[0] : P[1]; if (ii === 0) return P[1]; return base; }); }
  else if (kind === 'brick') S.rect(x, y, w, h, (i, j) => { const row = j >> 2, r = j & 3, off = (row % 2) * 4, ii = (i + off) % 8; if (r === 3 || ii === 7) return P[3]; const v = R((i + off) >> 3, row); if (r === 0) return v < .3 ? P[0] : P[1]; return v < .15 ? P[0] : v < .7 ? P[1] : P[2]; });
  else if (kind === 'plank') S.rect(x, y, w, h, (i, j) => i % 5 === 4 ? P[4] : i % 5 === 0 ? P[1] : (R(i / 5 | 0, j >> 3) < .2 ? P[3] : P[2]));
  else S.rect(x, y, w, h, (i, j) => { const v = R(i >> 1, j >> 1); return v < .06 ? P[2] : v < .5 ? P[1] : P[0]; }); }
// a pane: frame, glass (lights at night), mullion and transom, a sill; options: arch top, shutters, a flower box, goods behind
function kwvPane(S, x, y, w, h, o = {}) {
  const F = o.frame || '#4a3226'; S.rect(x - 1, y - 1, w + 2, h + 2, F);
  if (o.arch) { for (let i = 0; i < w + 2; i++) { const d = Math.abs(i - (w + 1) / 2) / ((w + 2) / 2); const up = Math.round(Math.sqrt(Math.max(0, 1 - d * d)) * (w >> 1)); for (let k = 1; k <= up; k++) S.px(x - 1 + i, y - 1 - k, k === up ? F : (i === 0 || i === w + 1) ? F : k > up - 2 && i > 1 && i < w ? KWG[0] : KWG[1]); } }
  S.rect(x, y, w, h, (i, j) => j === 0 ? KWG[0] : (i + j) % 7 === 0 && j < h - 1 ? KWG[2] : j < 2 ? KWG[0] : KWG[1]);
  S.px(x + 1, y + 1, KWG[2]); S.px(x + 2, y + 1, KWG[2]); S.px(x + 1, y + 2, KWG[2]);
  if (w > 5) S.rect(x + (w >> 1), y, 1, h, F); if (h > 7) S.rect(x, y + (h >> 1) - 1, w, 1, F);
  if (o.goods) for (let i = 1; i < w - 1; i += 2) { const c = o.goods[(i + x) % o.goods.length]; S.rect(x + i, y + h - 4 - (i % 3 === 0 ? 1 : 0), 1, 3 + (i % 3 === 0 ? 1 : 0), c); S.px(x + i, y + h - 1, '#5a3e2c'); }
  S.rect(x - 2, y + h + 1, w + 4, 1, o.sill || '#d8ccb0'); S.rect(x - 2, y + h + 2, w + 4, 1, '#6e665a');
  if (o.sh) { for (const sx of [x - 5, x + w + 2]) S.rect(sx, y - 1, 3, h + 2, (i, j) => j === 0 ? kwvDk(o.sh, 1.25) : j % 3 === 2 ? kwvDk(o.sh, .7) : i === 0 ? kwvDk(o.sh, 1.1) : o.sh); }
  if (o.box) { S.rect(x - 1, y + h + 2, w + 2, 2, (i, j) => j ? '#5a3a26' : '#8a5a3a'); for (let i = 0; i < w + 2; i++) { S.px(x - 1 + i, y + h + 1, i % 2 ? KWP.leaf[2] : KWP.leaf[1]); if ((i * 7 + x) % 3 === 0) S.px(x - 1 + i, y + h, KWP.flower[(i + x + y) % 5]); if (i % 4 === 1) S.px(x - 1 + i, y + h + 4, KWP.leaf[2]); } } }
function kwvDoor(S, x, y, w, h, col, o = {}) {
  const D = [kwvDk(col, 1.25), col, kwvDk(col, .75), kwvDk(col, .5)];
  S.rect(x - 2, y - 2, w + 4, h + 2, o.surround || '#d8ccb0'); S.rect(x - 1, y - 1, w + 2, h + 1, '#2a1c16');
  S.rect(x, y, w, h, (i, j) => j === 0 ? D[3] : i === 0 ? D[0] : i % 3 === 0 ? D[2] : (j === (h >> 1) ? D[2] : D[1]));
  if (o.fan) { for (let i = 1; i < w - 1; i++) S.px(x + i, y + 1, i % 2 ? KWG[2] : KWG[1]); S.rect(x + 1, y + 2, w - 2, 1, D[3]); }
  S.px(x + w - 2, y + (h >> 1) + 1, KWP.brass[0]); S.px(x + w - 2, y + (h >> 1) + 2, KWP.brass[2]);
  S.rect(x - 3, y + h, w + 6, 2, (i, j) => j ? '#6a6458' : '#c4b89c'); }
// a hanging picture sign on an iron arm (no words): candle, bee, loaf, mask, spool, cup, shield, horseshoe, star-lamp, key, honey pot
function kwvSign(S, x, y, pic, flip) {
  const d = flip ? -1 : 1; S.rect(Math.min(x, x + d * 12), y, 13, 1, KWP.iron[2]); S.px(x + d * 12, y - 1, KWP.iron[1]); S.px(x + d * 2, y + 1, KWP.iron[2]); S.px(x + d * 3, y + 2, KWP.iron[2]);
  const bx = x + d * 7 - 6; S.px(bx + 2, y + 1, KWP.iron[1]); S.px(bx + 10, y + 1, KWP.iron[1]);
  S.rect(bx, y + 2, 13, 11, (i, j) => (i === 0 || j === 0 || i === 12 || j === 10) ? '#4a2e1e' : j === 1 ? '#c8a878' : '#e8d4a8');
  const P = (xx, yy, c) => S.px(bx + xx, y + 2 + yy, c);
  const F = (xs, c) => xs.forEach(([a, b]) => P(a, b, c));
  if (pic === 'candle') { F([[6, 2], [6, 3]], '#ffb040'); P(6, 1, '#ffd870'); for (let j = 4; j < 9; j++) { P(5, j, '#fbf2d8'); P(6, j, '#fbf2d8'); P(7, j, '#d0b884'); } F([[4, 9], [5, 9], [6, 9], [7, 9], [8, 9]], '#a87428'); }
  else if (pic === 'bee') { F([[4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6]], '#3a2a1e'); F([[4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [5, 7], [6, 7], [7, 7], [5, 3], [6, 3], [7, 3]], '#f4c040'); F([[5, 2], [7, 2], [4, 2], [8, 2], [3, 3], [9, 3]], '#cfe6f4'); P(9, 5, '#3a2a1e'); }
  else if (pic === 'loaf') { for (let i = 3; i < 10; i++) for (let j = 4; j < 8; j++) if (!((i === 3 || i === 9) && j === 4)) P(i, j, j === 4 ? '#e8b060' : '#c07a38'); F([[5, 5], [7, 5]], '#f4d090'); }
  else if (pic === 'mask') { for (let i = 3; i < 10; i++) for (let j = 2; j < 8; j++) if (!((i === 3 || i === 9) && (j === 2 || j === 7))) P(i, j, '#fbf2d8'); F([[5, 4], [7, 4]], '#2a1a20'); F([[5, 6], [6, 7], [7, 6]], '#c03a30'); F([[3, 8], [9, 8], [2, 9]], '#c03a30'); }
  else if (pic === 'spool') { for (let i = 4; i < 9; i++) { P(i, 2, '#8a5a3a'); P(i, 8, '#8a5a3a'); } for (let j = 3; j < 8; j++) for (let i = 5; i < 8; i++) P(i, j, j % 2 ? '#c03a30' : '#e85a48'); P(9, 5, '#c0c0c8'); P(10, 4, '#c0c0c8'); }
  else if (pic === 'cup') { for (let j = 3; j < 8; j++) for (let i = 4; i < 9; i++) P(i, j, i === 4 ? '#f4d070' : '#d8a040'); F([[9, 4], [10, 5], [9, 6]], '#a87428'); F([[5, 2], [7, 1]], '#ece6dc'); F([[4, 8], [5, 8], [6, 8], [7, 8], [8, 8]], '#a87428'); }
  else if (pic === 'shield') { for (let j = 2; j < 9; j++) for (let i = 3 + (j > 6 ? j - 6 : 0); i < 10 - (j > 6 ? j - 6 : 0); i++) P(i, j, i < 6 ? '#3a5a8a' : '#c03a30'); F([[6, 3], [6, 4], [6, 5], [6, 6]], '#f4d070'); }
  else if (pic === 'shoe') { F([[4, 3], [4, 4], [4, 5], [4, 6], [5, 7], [6, 8], [7, 7], [8, 6], [8, 5], [8, 4], [8, 3]], '#7a7a8a'); F([[5, 3], [7, 3]], '#4a4a56'); }
  else if (pic === 'pot') { for (let j = 3; j < 9; j++) for (let i = 4 - (j > 4 && j < 8 ? 1 : 0); i < 9 + (j > 4 && j < 8 ? 1 : 0); i++) P(i, j, j === 3 ? '#a87428' : i < 6 ? '#f4c040' : '#e0a030'); F([[6, 1], [6, 2]], '#7a5a3a'); F([[9, 7], [9, 8]], '#f4c040'); }
  else if (pic === 'key') { F([[3, 4], [4, 3], [5, 4], [4, 5], [3, 3], [5, 5]], '#d8a040'); for (let i = 5; i < 10; i++) P(i, 5, '#d8a040'); F([[8, 6], [9, 6], [9, 7]], '#d8a040'); }
  else { F([[6, 2], [5, 3], [7, 3]], '#a87428'); for (let j = 4; j < 8; j++) for (let i = 4; i < 9; i++) P(i, j, '#d8eef0'); P(6, 5, '#f4d070'); P(6, 6, '#f4d070'); P(5, 6, '#f4d070'); P(7, 6, '#f4d070'); P(6, 7, '#f4d070'); F([[4, 8], [5, 8], [6, 8], [7, 8], [8, 8]], '#a87428'); } }
function kwvIvy(S, x, yb, ht, seed, spread = 7) {
  for (let k = 0; k < ht; k++) { const y = yb - k, xx = x + Math.round(Math.sin(k * .35 + seed) * 2); S.px(xx, y, KWP.leaf[3]);
    if (k % 2 === 0) for (let m = -spread; m <= spread; m++) { const v = kwvH(x + m, y, seed); if (v < .55 - Math.abs(m) / (spread * 2.2)) { const c = v < .12 ? KWP.leaf[0] : v < .3 ? KWP.leaf[1] : v < .45 ? KWP.leaf[2] : KWP.leaf[3]; S.px(xx + m, y, c); if (v < .2) S.px(xx + m, y - 1, KWP.leaf[1]); } } } }
function kwvTopiary(S, x, yb) { S.rect(x - 3, yb - 4, 7, 4, (i, j) => j === 0 ? '#d4865a' : i < 2 ? '#b8683e' : '#94502e'); S.ell(x + .5, yb - 9, 4.5, 5, (px, py) => (px + py) % 3 === 0 ? KWP.leaf[3] : py < yb - 11 ? KWP.leaf[1] : px < x ? KWP.leaf[1] : KWP.leaf[2]); S.px(x - 1, yb - 12, KWP.leaf[0]); }
function kwvAwning(S, x, y, w, A, B) {
  for (let j = 0; j < 6; j++) for (let i = -j * 0; i < w; i++) { const c = Math.floor(i / 4) % 2 ? A : B; S.px(x + i, y + j, j === 0 ? kwvDk(c, 1.15) : j > 3 ? kwvDk(c, .82) : c); }
  for (let i = 0; i < w; i += 4) { S.px(x + i + 1, y + 6, Math.floor(i / 4) % 2 ? kwvDk(A, .8) : kwvDk(B, .8)); S.px(x + i + 2, y + 6, Math.floor(i / 4) % 2 ? kwvDk(A, .8) : kwvDk(B, .8)); }
  for (let i = 0; i < w; i++) S.px(x + i, y + 7, '#000001'); }
// roofs seen from the front-top: courses parallel to the eave, staggered seams, a lit ridge, scalloped slates or round tiles
function kwvRoofPx(P, kind, i, j, n, seed) {   // i: along the eave, j: rows up from the eave, n: rows total
  if (j >= n - 2) return j === n - 1 ? P[0] : P[1];
  if (j === 0) return P[4];
  const cs = kind === 'tile' ? 3 : 4, row = Math.floor((j - 1) / cs), r = (j - 1) % cs, off = (row % 2) * (kind === 'tile' ? 3 : 4), bw = kind === 'tile' ? 6 : 8, ii = (i + off) % bw, v = kwvH(Math.floor((i + off) / bw), row, seed);
  const lift = j / n;
  if (r === 0) return (kind === 'slate' && (ii === 0 || ii === bw - 1)) ? P[4] : P[3];
  if (ii === 0) return P[3];
  if (kind === 'moss' && v < .22 && r > 0) return v < .1 ? '#7a9a58' : '#5e7e46';
  if (r === cs - 1) return lift > .5 ? P[0] : P[1];
  return v < .12 ? P[1] : v > .88 ? P[3] : lift > .6 ? P[1] : P[2]; }
// =====================================================================================================================================
// KINDLEWICK v2 HOUSE KIT (round 2, houses and streets). True 3/4 front view, the way kw1 and kw6 draw a town: the front wall seen
// straight on, the roof above it seen from the top, gable ends drawn as front gables; no slanted side face. Six shapes:
//   gable (one steep front gable), eave (ridge along the street, dormers), cross (eave with a gable over the door), twin (two front
//   gables), tall (three storeys, jettied), shed (a plank lean-to). Walls: honey ashlar, grey rubble, red brick, limewash and timber.
// Every footprint is the drawn front wall times its depth D; collision is rewritten to match the drawing exactly (kwvRefoot).
// =====================================================================================================================================
// a gable seen from the front: the wall triangle under the raking edges, then the two roof planes running back, then the ridge
function kwvGable(S, cx, hw, ye, G, Rd, RP, seed, wallFn, o = {}) {
  const e = x => { const d = Math.abs(x + .5 - cx); return Math.round(ye + 2 - (G + 2) * (1 - Math.min(1, d / (hw + 2)))); };
  if (wallFn) for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) for (let y = e(x) + 1; y <= ye; y++) wallFn(x, y);
  for (let x = Math.floor(cx - hw - 2); x < Math.ceil(cx + hw + 2); x++) { const d = Math.abs(x + .5 - cx), left = x + .5 < cx, ex = e(x);
    for (let t = 0; t <= Rd; t++) { const y = ex - t; let c;
      if (t <= 1) c = t === 0 ? KWP.timber[2] : (left ? KWP.timber[0] : KWP.timber[1]);
      else if (t === Rd) c = RP[4];
      else { const row = Math.floor((t - 2) / 3), r = (t - 2) % 3, off = (row % 2) * 3, s = Math.floor(d) + off, v = kwvH(Math.floor(s / 6), row, seed);
        c = r === 2 ? RP[left ? 3 : 4] : s % 6 === 0 ? RP[left ? 2 : 3] : v < .1 ? RP[left ? 0 : 2] : RP[left ? 1 : 3];
        if (o.moss && kwvH(x >> 2, y >> 1, seed + 5) < .14) c = v < .5 ? '#7a9a58' : '#5e7e46'; }
      S.px(x, y, c); } }
  for (let t = 1; t <= Rd; t++) { const y = e(cx) - t; S.px(Math.floor(cx) - 1, y, RP[0]); S.px(Math.floor(cx), y, t % 3 ? RP[1] : RP[3]); }
  return e; }
// an eave roof seen from the top: courses parallel to the eave, verges with barge boards, a lit ridge with caps, moss in patches
function kwvEave(S, x0, x1, ye, Rr, RP, rk, seed, o = {}) {
  for (let j = 0; j <= Rr; j++) { const y = ye + 1 - j, ins = o.hip ? Math.round(j * .5) : 0, xs = x0 - 2 + ins, xe = x1 + 1 - ins;
    for (let x = xs; x <= xe; x++) { let c = x === xs ? KWP.timber[0] : x === xe ? KWP.timber[2] : j === 0 ? KWP.timber[2] : j >= Rr - 1 ? (j === Rr ? RP[4] : ((x - xs) % 4 === 0 ? RP[3] : RP[0])) : kwvRoofPx(RP, rk, x - xs, j, Rr - 1, seed);
      if (o.moss && j > 1 && j < Rr - 2 && kwvH(x >> 2, y >> 1, seed + 9) < .12) c = kwvH(x, y, 3) < .5 ? '#7a9a58' : '#5e7e46';
      S.px(x, y, c); } } }
function kwvChimney(S, x, yTop, yBot) { for (let y = yTop; y <= yBot; y++) for (let i = 0; i < 7; i++) S.px(x + i, y, y === yTop + 2 ? '#c8beac' : i < 2 ? '#b4543e' : i > 4 ? '#6c2e24' : ((y - yTop) % 3 === 2 ? '#6c2e24' : '#92402f'));
  S.rect(x - 1, yTop, 9, 2, (i, j) => j ? '#4e4840' : '#8e8474'); S.rect(x + 1, yTop - 2, 2, 2, '#8a5a3a'); S.rect(x + 4, yTop - 2, 2, 2, '#7a4a2e'); }
// heavy ivy: a mass that climbs from the foot over a third of a wall, thinning upward; it leaves the glass mostly clear
function kwvIvyMass(S, xa, xb, yb, ht, seed) { const G = new Set(KWG);
  for (let x = xa; x < xb; x++) { const top = yb - Math.round(ht * (.55 + .45 * Math.sin((x - xa) / (xb - xa) * Math.PI)) * (.8 + .2 * kwvH(x >> 1, 0, seed)));
    for (let y = top; y <= yb; y++) { const v = kwvH(x, y, seed), edge = (y - top) / Math.max(1, yb - top), dens = .35 + edge * .5;
      if (v > dens) continue; const cur = S.get(x, y); if (G.has(cur) && v > .12) continue;
      S.px(x, y, v < .08 ? KWP.leaf[0] : v < .2 ? KWP.leaf[1] : v < .38 ? KWP.leaf[2] : v < .5 ? KWP.leaf[3] : KWP.leaf[4]); } } }
// a door: stone surround, plank leaf, fanlight, two stone steps, a lamp on the wall beside it
function kwvDoor2(S, x, base, w, h, col, o = {}) { const y = base - h - 2, D = [kwvDk(col, 1.25), col, kwvDk(col, .75), kwvDk(col, .5)];
  if (o.arch) for (let i = -2; i < w + 2; i++) { const d = Math.abs(i + .5 - w / 2) / (w / 2 + 2), up = Math.round(Math.sqrt(Math.max(0, 1 - d * d)) * (w / 2 + 1)); for (let k = 0; k <= up; k++) S.px(x + i, y - k, k === up || i < 0 || i >= w ? (o.sur || '#d8ccb0') : (k > up - 2 ? KWG[2] : KWG[1])); }
  S.rect(x - 2, y - 2, w + 4, h + 2, o.sur || '#d8ccb0'); S.rect(x - 1, y - 1, w + 2, h + 1, '#2a1c16');
  S.rect(x, y, w, h, (i, j) => j === 0 ? D[3] : i === 0 ? D[0] : i % 3 === 0 ? D[2] : (j === (h >> 1) ? D[2] : D[1]));
  if (!o.arch) { for (let i = 1; i < w - 1; i++) S.px(x + i, y + 1, i % 2 ? KWG[2] : KWG[1]); S.rect(x + 1, y + 2, w - 2, 1, D[3]); }
  S.px(x + w - 2, y + (h >> 1) + 1, KWP.brass[0]);
  S.rect(x - 3, base - 2, w + 6, 2, (i, j) => j ? '#8e8474' : '#d4c8ac'); S.rect(x - 5, base, w + 10, 3, (i, j) => j === 0 ? '#c4b89c' : j === 2 ? '#4e4840' : '#8e8474');
  if (o.lamp !== false) { const lx = x + w + 4; S.rect(lx, y - 1, 3, 1, KWP.iron[2]); S.rect(lx + 2, y, 1, 2, KWP.iron[2]); S.rect(lx, y + 2, 5, 1, KWP.iron[1]); S.rect(lx, y + 3, 5, 5, (i, j) => i === 0 || i === 4 ? KWP.iron[2] : j < 2 ? KWG[2] : KWG[1]); S.rect(lx + 1, y + 8, 3, 1, KWP.iron[2]); } }
// a striped scalloped awning over a shopfront (kw2)
function kwvAwning2(S, x, y, w, A, B) { for (let j = 0; j < 7; j++) for (let i = 0; i < w; i++) { const c = Math.floor(i / 5) % 2 ? A : B; S.px(x + i, y + j, j === 0 ? kwvDk(c, 1.2) : j > 4 ? kwvDk(c, .8) : c); }
  for (let i = 0; i < w; i++) { const k = i % 5; if (k > 0 && k < 4) S.px(x + i, y + 7, Math.floor(i / 5) % 2 ? kwvDk(A, .78) : kwvDk(B, .78)); if (k === 2) S.px(x + i, y + 8, Math.floor(i / 5) % 2 ? kwvDk(A, .7) : kwvDk(B, .7)); } }
// timber framing over a limewash storey: posts, a rail, studs and a brace (kw1's black-and-white fronts)
function kwvTimber(S, x0, x1, ya, yb, seed) { const T = KWP.timber; S.rect(x0, ya, x1 - x0, 2, T[1]); S.rect(x0, yb - 2, x1 - x0, 2, T[2]); S.rect(x0, ya, 2, yb - ya, T[0]); S.rect(x1 - 2, ya, 2, yb - ya, T[2]);
  for (let bx = x0 + 12; bx < x1 - 8; bx += 12) S.rect(bx, ya, 2, yb - ya, T[1]);
  if (seed % 2) for (let bx = x0 + 2; bx < x1 - 12; bx += 24) S.line(bx + 1, yb - 3, bx + 10, ya + 2, T[1]); }
function kwvHouse3(S, o) {
  const {ax, ay, X0, X1, D, seed} = o, x0 = ax + X0, x1 = ax + X1, base = ay, Wd = x1 - x0, cx = (x0 + x1) / 2, shape = o.shape;
  const WP = KWP[o.wall] || KWP.honey, RP = KWP[o.roof] || KWP.slate, rk = o.roof === 'tile' ? 'tile' : o.roof === 'moss' ? 'moss' : 'slate', moss = o.roof === 'moss' || seed % 3 === 0;
  const st = o.storeys, gH = 24, uH = 19, Hw = shape === 'shed' ? 20 : gH + uH * (st - 1), ye = base - Hw, room = ye - 3;
  const wallPx = (x, y) => { const T = KWP.timber, P = o.gwall ? KWP[o.gwall] : WP; if (o.wall === 'plaster' || o.gwall === 'plaster') { const v = kwvH(x >> 1, y >> 1, seed); S.px(x, y, Math.abs(x + .5 - cx) < 1 ? T[1] : (y % 9 === 0) ? T[1] : v < .06 ? KWP.plaster[2] : KWP.plaster[v < .5 ? 0 : 1]); }
    else S.px(x, y, (y % 5 === 4) ? P[3] : ((x + (y >> 2) * 3) % 9 === 0) ? P[3] : kwvH(x >> 2, y >> 2, seed) < .25 ? P[2] : P[1]); };
  // 1. the roof (drawn first: walls and gables lay over its eave)
  const hw = Wd / 2; let gTop = ye;
  if (shape === 'eave' || shape === 'cross' || shape === 'tall' || shape === 'shed') { const Rr = Math.min(room, shape === 'shed' ? 16 : Math.min(36, Math.round(D * .7 + 14))); kwvEave(S, x0, x1, ye, Rr, RP, rk, seed, {moss, hip: o.hip}); gTop = ye - Rr; }
  // 2. the front wall, storey by storey (a jettied upper floor on the tall ones), a plinth, the eave's shadow
  const lw = o.lower || o.wall;
  kwvWall(S, x0, base - gH, Wd, gH, lw, KWP[lw] || WP, seed + 3);
  if (st > 1) { const jt = shape === 'tall' ? 2 : 0; kwvWall(S, x0 - jt, ye + 1, Wd + jt * 2, base - gH - ye - 1, o.wall, WP, seed);
    if (o.wall === 'plaster') for (let k = 0; k < st - 1; k++) kwvTimber(S, x0 - jt, x1 + jt, ye + 1 + k * uH, ye + 1 + (k + 1) * uH, seed + k);
    if (jt) { S.rect(x0 - 2, base - gH, Wd + 4, 2, (i, j) => j ? '#2a1c16' : KWP.timber[1]); for (let bx = x0; bx < x1; bx += 10) S.rect(bx, base - gH + 2, 2, 2, KWP.timber[2]); } }
  if (o.wall === 'plaster' && lw === 'plaster') kwvTimber(S, x0, x1, base - gH, base - 2, seed + 7);
  if (lw === 'stone' || lw === 'honey') S.rect(x0, base - gH, Wd, 1, (i) => i % 2 ? WP[0] : WP[1]);
  S.rect(x0, base - 3, Wd, 3, (i, j) => j === 0 ? '#9a9080' : (i % 7 === 6 ? '#4e4840' : '#6e665a'));
  S.rect(x0, ye + 1, Wd, 2, (i, j) => kwvDk(S.get(x0 + i, ye + 1 + j) || WP[2], j ? .8 : .62));
  // 3. gables over the wall
  const gwin = (gx, gy, w, h) => kwvPane(S, Math.round(gx - w / 2), gy, w, h, {frame: '#3a2a22', arch: o.arch});
  let chG = null;
  if (shape === 'gable') { const G = Math.min(Math.round(hw * 1.05), room - 12), Rd = Math.min(Math.round(D * .8), room - G);
    kwvGable(S, cx, hw, ye, G, Rd, RP, seed, wallPx, {moss}); gwin(cx, ye - Math.round(G * .55), 7, 8); gTop = ye - G - Rd; chG = [cx, hw, G, Rd]; }
  else if (shape === 'twin') { const h2 = hw / 2, G = Math.min(Math.round(h2 * 1.2), room - 10), Rd = Math.min(Math.round(D * .8), room - G);
    for (const gx of [x0 + h2, x1 - h2]) { kwvGable(S, gx, h2, ye, G, Rd, RP, seed + gx, wallPx, {moss}); gwin(gx, ye - Math.round(G * .55), 5, 7); } gTop = ye - G - Rd; chG = [x0 + h2, h2, G, Rd]; }
  else if (shape === 'cross') { const h2 = Math.min(16, hw * .38), G = Math.min(Math.round(h2 * 1.3), ye - gTop + 6), Rd = Math.max(2, ye - G - gTop - 1);
    for (let y = ye + 1; y < base - gH; y++) for (let x = Math.round(ax - h2); x < Math.round(ax + h2); x++) wallPx(x, y);
    kwvGable(S, ax, h2, ye, G, Rd, RP, seed + 5, wallPx, {moss}); gwin(ax, ye - Math.round(G * .5), 6, 7); }
  // 4. chimneys and dormers on the roof
  if (o.chim != null && shape !== 'shed') { if (chG) { const [gx, gh, G, Rd] = chG, d = gh * .45, top = Math.round(ye + 2 - (G + 2) * (1 - d / (gh + 2)) - Rd); kwvChimney(S, Math.round(gx + (o.chim < .5 ? -d : d)) - 3, Math.max(1, top - 6), top + 8); }
    else { const chx = Math.round(x0 + Wd * o.chim) - 3; kwvChimney(S, chx, Math.max(1, gTop - 7), gTop + 6); } }
  if ((shape === 'eave' || shape === 'tall') && Wd > 56 && !o.noDorm) for (const f of (Wd > 90 ? [.25, .75] : [.5])) { const dx = Math.round(x0 + Wd * f), Rr = ye - gTop, dy = ye - Math.round(Rr * .25);
    const dyy = Math.min(dy, ye - 4); for (let y = dyy - 9; y <= dyy; y++) for (let x = dx - 6; x <= dx + 6; x++) S.px(x, y, x === dx - 6 || x === dx + 6 ? KWP.timber[1] : WP[1]);
    kwvPane(S, dx - 3, dyy - 7, 7, 6, {frame: '#3a2a22'}); kwvGable(S, dx, 7, dyy - 9, 6, 4, RP, seed + dx, null, {}); }
  // 5. windows: upper storeys (shutters, boxes), then the ground storey (a shopfront, or plain windows beside the door)
  const dw = o.dw || 10, dh = 16, nU = Math.max(2, Math.round(Wd / 22));
  if (st > 1) for (let k = 0; k < st - 1; k++) { const wy = ye + 5 + k * uH; for (let i = 0; i < nU; i++) { const wx = Math.round(x0 + Wd * (i + .5) / nU) - 4;
      if (shape === 'cross' && Math.abs(wx + 4 - ax) < 14 && k === st - 2) { if (i === Math.floor(nU / 2)) kwvPane(S, Math.round(ax) - 4, wy, 8, 10, {frame: '#3a2a22', box: 1}); continue; }
      kwvPane(S, wx, wy, 8, 10, {arch: o.arch && k === st - 2, sh: o.sh, box: o.box && (i + k) % 2 === 0, frame: o.soot ? '#2e2e38' : '#3a2a22'}); } }
  const dx = Math.round(ax - dw / 2); o.wins = [];
  if (shape === 'shed') { S.rect(x0 + 4, base - 16, Wd - 8, 13, (i, j) => j < 1 ? '#2a1c16' : (i % 4 === 0 ? '#523624' : '#8c603e')); for (let i = 0; i < Wd - 8; i += 3) S.px(x0 + 5 + i, base - 15, '#e8c870'); }
  else if (o.shop) { S.rect(x0 + 1, base - gH + 1, Wd - 2, 4, (i, j) => j === 0 ? kwvDk(o.fascia, 1.3) : j === 3 ? kwvDk(o.fascia, .6) : o.fascia);
    for (let i = 4; i < Wd - 4; i += 3) S.px(x0 + i, base - gH + 2, i % 6 === 1 ? '#f4d070' : kwvDk(o.fascia, 1.15));
    for (const [sa, sb] of [[x0 + 3, dx - 5], [dx + dw + 7, x1 - 3]]) { if (sb - sa < 7) continue; kwvPane(S, sa, base - 15, sb - sa, 10, {goods: o.goods, sill: '#c8a878', frame: kwvDk(o.fascia, .7)}); o.wins.push((sa + sb) / 2 - ax); }
    if (o.aw) kwvAwning2(S, x0 - 1, base - gH + 4, Wd + 2, o.aw[0], o.aw[1]); }
  else { const n2 = Math.max(2, Math.round(Wd / 24)); for (let i = 0; i < n2; i++) { const wx = Math.round(x0 + Wd * (i + .5) / n2) - 5; if (wx + 10 > dx - 5 && wx < dx + dw + 10) continue;
      kwvPane(S, wx, base - 17, 10, 10, {arch: o.arch, sh: o.sh, box: o.box, frame: o.soot ? '#2e2e38' : '#3a2a22'}); o.wins.push(wx + 5 - ax); } }
  if (shape !== 'shed' && !o.noDoor) kwvDoor2(S, dx, base, dw, dh, o.door || '#5a3a2a', {arch: o.arch, sur: o.wall === 'brick' ? '#e0d4b8' : o.wall === 'honey' ? '#f2dca6' : '#c8beac', lamp: o.shop ? false : true});
  if (o.soot) for (let k = 0; k < 22; k++) { const sx = x0 + 3 + ((k * 37 + seed) % (Wd - 6)), sy = ye + 3 + (k % 6); S.px(sx, sy, '#3a2a28'); S.px(sx, sy + 1, '#5a3a32'); }
  // 6. ivy, signs, planters
  if (o.ivy) { const side = seed % 2, span = Math.max(10, Math.round(Wd * .34)); kwvIvyMass(S, side ? x0 : x1 - span, side ? x0 + span : x1, base - 3, Math.round((base - gTop) * .75), seed); }
  if (o.pic) kwvSign(S, o.signR ? x1 - 2 : (o.shop ? x0 + 3 : x1 - 3), base - gH - 1 - (o.shop ? 11 : 0) + (o.signR ? -4 : 0), o.pic, !o.signR && !o.shop);
  if (o.shop) { kwvTopiary(S, dx - 5, base + 1); S.rect(x1 - 9, base - 5, 7, 5, (i, j) => j === 0 ? '#d4865a' : '#94502e'); for (let i = 0; i < 7; i++) S.px(x1 - 9 + i, base - 6 - (i % 2), i % 3 ? KWP.leaf[1] : KWP.flower[(seed + i) % 5]); }
  else if (o.box) { S.rect(dx - 9, base - 5, 5, 5, (i, j) => j === 0 ? '#d4865a' : '#94502e'); S.px(dx - 8, base - 7, KWP.leaf[1]); S.px(dx - 7, base - 8, KWP.flower[seed % 5]); S.px(dx - 6, base - 6, KWP.leaf[2]); }
  if (o.lamp2) for (const px_ of [x0 + 3, x1 - 4]) { S.rect(px_, ye + 4, 1, 3, KWP.iron[2]); S.rect(px_ - 1, ye + 7, 3, 5, (i, j) => j === 0 ? KWP.iron[1] : j < 3 ? KWG[2] : KWG[1]); }
  if (o.barn) { const bw = 22, bx = Math.round(ax - bw / 2) + 8, by = base - 22; S.rect(bx - 2, by - 2, bw + 4, 24, KWP.timber[2]); S.rect(bx, by, bw, 20, (i, j) => i === bw >> 1 ? '#2a1c16' : i % 4 === 0 ? KWP.plank[3] : j < 2 ? KWP.plank[1] : KWP.plank[2]);
    S.line(bx, by + 19, bx + (bw >> 1) - 1, by, KWP.plank[0]); S.line(bx + bw - 1, by + 19, bx + (bw >> 1) + 1, by, KWP.plank[0]); S.rect(bx - 4, base - 2, bw + 8, 2, (i, j) => j ? '#6a6458' : '#c4b89c');
    S.rect(x0 + 8, base - 18, 10, 8, (i, j) => (i === 0 || j === 0 || i === 9 || j === 7) ? KWP.timber[2] : j < 3 ? KWG[0] : KWG[1]); S.rect(x1 - 18, base - 9, 12, 6, (i, j) => j === 0 ? '#e8cc6a' : (i + j) % 3 ? '#d4b450' : '#b89a3a'); }
  if (o.hero) { const T = ['#4e3424', '#6e4a2e', '#8a5a3a'], doorTop = base - dh - 4, tx = dx + dw + 4;
    // the display windows: tiers of candles, each with a flame that lights at night
    for (const [sa, sb] of [[x0 + 3, dx - 5], [dx + dw + 7, x1 - 3]]) { if (sb - sa < 7) continue; for (let i = sa + 1; i < sb - 1; i += 2) { const hgt = 3 + ((i * 7) % 3), yb = base - 7 - ((i >> 1) % 2 ? 0 : 3); S.rect(i, yb - hgt, 1, hgt, (i % 4 === 1) ? '#fbf2d8' : '#e85a48'); S.px(i, yb - hgt - 1, (i % 3) ? '#ffd870' : '#ffb040'); } }
    // a vine: a twisting trunk up beside the door that arches right over it, leaf clusters and a few flowers along the arch
    for (let y = base - 2; y > doorTop; y--) { const xx = tx + Math.round(Math.sin(y * .5) * .8); S.px(xx, y, T[1]); S.px(xx + 1, y, T[0]); }
    for (let a = 0; a <= 1; a += 1 / 40) { const r = (dw + 8) / 2, cxA = dx + dw / 2, xx = Math.round(cxA + Math.cos(a * Math.PI) * r), yy = Math.round(doorTop - Math.sin(a * Math.PI) * 6); S.px(xx, yy, T[2]); S.px(xx, yy + 1, T[0]);
      for (let k = 0; k < 4; k++) { const lx = xx + Math.round((kwvH(xx, k, 51) - .5) * 6), ly = yy + Math.round((kwvH(k, xx, 52) - .5) * 5); const v = kwvH(lx, ly, 53); S.px(lx, ly, v < .15 ? KWP.leaf[0] : v < .5 ? KWP.leaf[1] : v < .85 ? KWP.leaf[2] : KWP.flower[(lx + ly) % 5]); } }
    // an A-frame board on the paving, chalked with a candle
    const ab = x1 - 20; S.rect(ab, base - 12, 9, 11, (i, j) => (i === 0 || i === 8 || j === 0) ? '#8a5a3a' : '#34383e'); S.px(ab + 1, base - 1, '#5a3a26'); S.px(ab + 7, base - 1, '#5a3a26'); S.px(ab, base, '#5a3a26'); S.px(ab + 8, base, '#5a3a26');
    S.rect(ab + 4, base - 7, 1, 4, '#e8e4dc'); S.px(ab + 4, base - 8, '#f4c040'); S.rect(ab + 2, base - 3, 5, 1, '#e8e4dc'); S.rect(ab + 2, base - 10, 5, 1, '#c8c4bc');
    kwvTopiary(S, x1 - 5, base + 1); }
  o.dec && o.dec(S, {base}); }
// the town's houses: district sets the materials (kw1 stone and timber, kw6 red brick, kw2 ivy shopfronts), a hash picks the shape
const KWV_SIGN = {'4480,580': 'mask', '4330,580': 'cup', '4634,580': 'loaf', '4806,660': 'candle', '5060,660': 'spool', '5176,660': 'bee', '4916,1000': 'pot', '5040,1000': 'key', '4320,1100': 'loaf', '4330,1460': 'shield', '4600,1460': 'shoe', '4879,1427': 'shoe', '4740,1220': 'pot', '4590,1220': 'cup', '5060,1220': 'candle',
  '4296,690': 'mask', '4296,792': 'cup', '4370,840': 'loaf', '4530,840': 'spool', '4668,652': 'bee', '4668,768': 'candle'};
// r3 (A4): kw2-grade hero shops: the chandler, the tailor and the two bakers
const KWV_HERO = {'4806,660': {hero: 1, shop: 1}, '5060,660': {hero: 1, shop: 1}, '4634,580': {hero: 1, shop: 1},
  '4320,1100': {hero: 1, shop: 1, fascia: '#5a3a22', aw: ['#f4e6c4', '#a8401e'], goods: ['#e8b060', '#c07a38', '#f4d090']}};
const KWV_SHAPES = ['gable', 'eave', 'cross', 'twin', 'gable', 'eave'];
function kwvStyle2(o, F, ay) {
  const s = o.s, x = o.x, y = o.y, v = kwvH(x, y, 41), v2 = kwvH(x, y, 43), k = x + ',' + y, Wd = F.X1 - F.X0, big = ay >= 100;
  let shape = KWV_SHAPES[Math.floor(v2 * 6)]; if (Wd < 64 && shape === 'twin') shape = 'gable'; if (Wd > 100 && shape === 'gable') shape = 'twin';
  const st0 = shape === 'gable' ? (Wd < 66 ? 2 : 1) : 2, base = {shape, storeys: st0, door: ['#3a6a5a', '#7a2a24', '#5a3a6a', '#6a4a2a', '#2e4a6a'][(x >> 3) % 5], sh: ['#3a5a4a', '#6a3a3a', '#3a4a6a', null][(y >> 3) % 4],
    ivy: v > .4, box: 1, chim: v < .5 ? .22 : .78, pic: KWV_SIGN[k], seed: (x * 7 + y * 3) % 97};
  if (s === 'c_stable') return Object.assign(base, {shape: 'eave', storeys: 1, wall: 'plank', roof: 'tile', hip: 1, chim: null, ivy: v > .5, box: 0, noDoor: 1, noDorm: 1, barn: 1});   // r3 (A6): a real 3/4 barn roof
  if (/^c_shed/.test(s)) return Object.assign(base, {shape: 'shed', storeys: 1, wall: 'plank', roof: v < .5 ? 'tile' : 'moss', chim: null, ivy: v > .6, box: 0});
  if (o.ring) return Object.assign(base, o.ring, {pic: KWV_SIGN[k]});
  if (y >= 1400) return Object.assign(base, {wall: 'stone', roof: 'slate', shape: s === 'c_guard' ? 'tall' : shape, storeys: s === 'c_guard' ? 2 : st0, arch: 1, ivy: 1, lamp2: s === 'c_guard'});
  if (y <= 600 && x > 4250 && x < 4710) return s === 'c_pub' ? Object.assign(base, {shape: 'cross', storeys: 3, wall: 'plaster', lower: 'stone', roof: 'tile', door: '#8a2a24', shop: 1, fascia: '#5a2a22', aw: ['#c03a30', '#f2e6c8'], goods: ['#e8c070', '#a85a34', '#d8eef0'], ivy: 1, lamp2: 1, dw: 14})
    : Object.assign(base, {shape: big ? 'tall' : 'eave', storeys: big ? 3 : 2, wall: x < 4400 ? 'plaster' : 'brick', lower: 'stone', roof: 'slate', shop: 1, fascia: x < 4400 ? '#2e5a4a' : '#6a2a22', aw: x < 4400 ? ['#e8dcc0', '#3a6a5a'] : ['#f2e6c8', '#d47a48'], goods: ['#e8b060', '#e85a6a', '#f4f0e0', '#c07a38'], ivy: 1});
  if (y > 640 && y < 680 && x > 4700) return Object.assign(base, {shape: big ? 'tall' : ['cross', 'eave', 'twin', 'gable'][(x >> 4) % 4], storeys: big ? 3 : 2, wall: ['honey', 'brick', 'plaster', 'stone'][(x >> 5) % 4], lower: 'honey', roof: v < .5 ? 'tile' : 'moss', shop: k !== '4944,660', fascia: ['#5a3a22', '#2e4a5a', '#6a2a22', '#3e5a2a'][(x >> 4) % 4], aw: k === '4944,660' ? null : ['#f4d070', '#a8401e'], goods: ['#fbf2d8', '#e85a48', '#f4d878', '#fbf2d8', '#c03a30'], ivy: x === 5176 || x === 4806});
  if (y > 980 && y < 1010 && x > 4700) return Object.assign(base, {wall: 'brick', roof: s === 'c_undercroft' ? 'plum' : 'slate', door: '#3a3a44', soot: 1, arch: 1, shape: ['eave', 'twin', 'gable', 'cross'][(x >> 5) % 4], storeys: big ? 3 : 2, ivy: x === 5164 || x === 4916, box: 0, lamp2: 1});
  if (x < 4250 && y < 560) return Object.assign(base, {wall: v < .5 ? 'plaster' : 'stone', lower: 'stone', roof: ['tile', 'plum', 'moss'][Math.floor(v * 3)], ivy: v > .3});
  return Object.assign(base, {wall: ['plaster', 'stone', 'brick', 'honey', 'plaster'][Math.floor(v * 5)], lower: v < .2 ? 'stone' : null, roof: ['tile', 'slate', 'moss', 'plum'][Math.floor(kwvH(x, y, 44) * 4)], gableWin: 1}); }
// footprint: the drawn front wall (X0..X1 from the door) times the depth D; set by kwvRefoot, else the old one's bounding front
const kwvFoot = o => o.kwF || (() => { const b = o.I.b[0]; return {X0: b[0][0], X1: b[2][0], D: -b[2][1]}; })();
function kwvBuild(o) {
  const key = o.s + '@' + o.x + ',' + o.y; if (ARTV[key]) return ARTV[key];
  const I = o.I, [, , w, h] = I.r, [ax, ay] = I.a, b = I.b && I.b[0]; if (!b) return null;
  const F = kwvFoot(o), st = kwvStyle2(o, F, ay); if (KWV_HERO[o.x + ',' + o.y]) Object.assign(st, KWV_HERO[o.x + ',' + o.y]);
  const A_ = kwvMk(key, w, h, ax, ay, S => kwvHouse3(S, Object.assign(st, {ax, ay, X0: F.X0, X1: F.X1, D: F.D})), '#2a1e1a');
  A_.wins = st.wins || []; return A_; }
// ---- collision that matches the drawing: each house's old slanted footprint is cleared and its drawn front x depth is set instead.
// The front is widened over the old side face only where no story spot, NPC, path or street is in the way (else it stops short).
const KWV_RING = [
  // Candle Square's ring (west, south and east sides; the north side is the stage's back): {x, y, X0, X1, D, h}
  {x: 4296, y: 690, X0: -30, X1: 30, D: 46, h: 98, ring: {shape: 'gable', storeys: 2, wall: 'plaster', lower: 'stone', roof: 'slate', ivy: 1, signR: 1, door: '#3a6a5a'}},
  {x: 4296, y: 792, X0: -30, X1: 30, D: 60, h: 98, ring: {shape: 'eave', storeys: 2, wall: 'brick', roof: 'tile', signR: 1, shop: 1, fascia: '#6a2a22', aw: ['#f2e6c8', '#c03a30'], goods: ['#e8b060', '#e85a6a', '#f4f0e0']}},
  {x: 4370, y: 840, X0: -64, X1: 58, D: 36, h: 96, ring: {shape: 'twin', storeys: 2, wall: 'honey', roof: 'moss', ivy: 1, lamp2: 1, door: '#7a2a24'}},
  {x: 4530, y: 840, X0: -36, X1: 36, D: 36, h: 96, ring: {shape: 'cross', storeys: 2, wall: 'stone', roof: 'slate', ivy: 1, lamp2: 1, door: '#2e4a6a'}},
  {x: 4668, y: 652, X0: -32, X1: 32, D: 34, h: 98, ring: {shape: 'gable', storeys: 2, wall: 'brick', lower: 'stone', roof: 'tile', shop: 1, fascia: '#2e4a5a', aw: ['#e8dcc0', '#3a6a5a'], goods: ['#fbf2d8', '#f4d878', '#c03a30'], ivy: 1}},
  {x: 4668, y: 768, X0: -30, X1: 32, D: 40, h: 98, ring: {shape: 'eave', storeys: 2, wall: 'plaster', lower: 'brick', roof: 'plum', ivy: 1, lamp2: 1, door: '#5a3a6a'}},
  // r3 (A1): the south gate's plaza is cut down by a short terrace on its east side (shops facing the arch; the well and the board stand in front)
  {x: 4610, y: 1550, X0: -22, X1: 22, D: 26, h: 98, up: 60, ring: {shape: 'gable', storeys: 2, wall: 'stone', roof: 'slate', ivy: 1, door: '#2e4a6a', shop: 1, fascia: '#3e5a2a', aw: ['#f2e6c8', '#3e5a2a'], goods: ['#e8b060', '#f4f0e0', '#6ea456'], box: 1}},
  {x: 4658, y: 1550, X0: -22, X1: 22, D: 26, h: 98, up: 60, ring: {shape: 'cross', storeys: 2, wall: 'brick', lower: 'honey', roof: 'tile', door: '#7a2a24', lamp2: 1, box: 1}}];
// infill: more houses and sheds shoulder to shoulder in the old dirt (each one checked against every spot, path and street first)
const KWV_CAND2 = [[4600, 900, 28, 28], [4290, 1000, 28, 28], [4250, 1240, 26, 26], [4330, 1240, 30, 30], [4420, 1300, 26, 26], [4640, 1340, 30, 30], [4560, 1340, 26, 26],
  [4740, 1340, 30, 30], [5000, 1330, 30, 26], [5100, 1330, 30, 26], [4100, 1000, 28, 28], [4000, 1000, 30, 28], [3940, 880, 30, 26], [4040, 880, 30, 26], [4560, 980, 26, 26],
  [5160, 1220, 24, 24], [4180, 140, 30, 26], [4200, 260, 30, 26], [4950, 1140, 0, 0], [4640, 1160, 28, 28], [4280, 1500, 0, 0], [4760, 900, 0, 0], [5000, 900, 0, 0]];
const KWV_SHED = [[4106, 1170], [4250, 1170], [4520, 1170], [4800, 1170], [4900, 1290], [4060, 1290], [4380, 1180], [4240, 940], [4560, 1290], [4700, 1290], [3990, 560], [4120, 560], [4120, 440], [3990, 1430], [4250, 1430], [5040, 1290]];
let KWV_RF = false;
function kwvRefoot() { if (KWV_RF) return; KWV_RF = true;
  const pts = []; for (const f of FOLK) if (f.scene === 'wild' && kwvIn(f.x, f.y)) pts.push([f.x, f.y]);
  for (const e of INTERACT.wild) { const x = typeof e.x === 'function' ? e.x() : e.x, y = typeof e.y === 'function' ? e.y() : e.y; if (kwvIn(x, y)) pts.push([x, y]); }
  for (const s of [...KW40.stalls, KW40.dip, KW40.wick, KW40.beam, KW40.yardCart, ...KW40.skeps, ...KW40.render.vats, KW40.render.casks, ...KW40.low, ...KW40.fronts.map(q => [q[1], q[2]]), ...KW40.hooks, KW40.lw, KW40.sign]) pts.push(s);
  if (typeof K41 !== 'undefined') for (const s of [K41.wagon, ...K41.benches, ...K41.hooks, K41.girl, K41.rng, K41.after, ...K41.exit, ...Object.values(K41.pre), ...Object.values(K41.deck)]) pts.push(s);
  const pave = (typeof CITY_PAVE !== 'undefined' ? CITY_PAVE : []).filter(p => p.x0 >= 3800 && p.x1 <= 5300 && p.y0 < 1700 && p.k === 'cob');
  const hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  const town = WL_OBJ.filter(o => /^c_/.test(o.s) && o.I.b && o.I.b.length && o.I.r[2] > 60 && kwvIn(o.x, o.y));
  const rects = [];
  const setRect = (o, X0, X1, D) => { o.kwF = {X0, X1, D}; o.I = Object.assign({}, o.I, {b: [[[X0, 0], [X1, 0], [X1, -D], [X0, -D]]]}); rects.push([o.x + X0, o.y - D, o.x + X1, o.y, o]); };
  for (const o of town) { const b = o.I.b[0], L = -b[0][0], R = b[1][0], D = -b[2][1], old = b.map(([x, y]) => [o.x + x, o.y + y]);
    let E = D; const bad = E_ => { const r = [o.x + R, o.y - D - 3, o.x + R + E_ + 6, o.y + 4]; return pts.some(([px, py]) => px > r[0] && px < r[2] && py > r[1] && py < r[3]) || pave.some(p => hit([o.x + R, o.y - D, o.x + R + E_, o.y], [p.x0, p.y0, p.x1, p.y1])); };
    while (E > 0 && bad(E)) E -= 2;
    const X0 = -L, X1 = R + E;
    // clear the old slanted cells the new front doesn't cover (unless something else stands there), then set the new rectangle
    for (let y = o.y - D - 4; y <= o.y + 4; y += 4) for (let x = o.x - L - 4; x <= o.x + R + D + 4; x += 4) { const cx = (x >> 2 << 2) + 2, cy = (y >> 2 << 2) + 2;
      if (!inPoly(cx, cy, old)) continue; if (cx >= o.x + X0 && cx < o.x + X1 && cy >= o.y - D && cy < o.y) continue;
      if (WL_OBJ.some(q => q !== o && q.I.b && q.I.b.length && Math.abs(q.x - cx) < 120 && Math.abs(q.y - cy) < 80 && q.I.b.some(p => inPoly(cx, cy, p.map(([a, c]) => [q.x + (q.f ? -a : a), q.y + c]))))) continue;
      if ((bits21(cx, cy) & 1) || c21Wet(cx, cy)) continue; cgSet(cx, cy, 0); }
    setRect(o, X0, X1, D); cgPoly(o.I.b[0], o.x, o.y, false); }
  // the square's ring and the infill: new WL objects with their own index entry
  const addB = (key, x, y, X0, X1, D, h, extra) => { const w = X1 - X0 + 10, I = {r: [0, 0, Math.max(w, 64), h], a: [-X0 + 5, h - 4], b: [[[X0, 0], [X1, 0], [X1, -D], [X0, -D]]], s: null, g: false};
    WL_IDX[key] = I; const o = Object.assign({s: key, x, y, f: false, I, tag: 'house', kwF: {X0, X1, D}}, extra || {}); WL_OBJ.push(o); const bk = (x >> 8) + ',' + (y >> 8); let bb = WL_BUCK.get(bk); if (!bb) WL_BUCK.set(bk, bb = []); bb.push(o);
    cgPoly(I.b[0], x, y, false); rects.push([x + X0, y - D, x + X1, y, o]); return o; };
  const drop = r => { for (let i = WL_OBJ.length - 1; i >= 0; i--) { const q = WL_OBJ[i]; if (/^(c_|wall|tower|gate|postern)/.test(q.s) || q.tag === 'house') continue;
      if (q.x > r[0] - 4 && q.x < r[2] + 4 && q.y > r[1] - 4 && q.y < r[3] + 8) { WL_OBJ.splice(i, 1); const bb = WL_BUCK.get((q.x >> 8) + ',' + (q.y >> 8)); if (bb) { const j = bb.indexOf(q); if (j >= 0) bb.splice(j, 1); } } } };
  KWV_RING.forEach((R_, i) => { drop([R_.x + R_.X0, R_.y - R_.D - (R_.up || 0), R_.x + R_.X1, R_.y]); addB('c_kwr' + i, R_.x, R_.y, R_.X0, R_.X1, R_.D, R_.h, {ring: R_.ring}); });
  const free = (r, pad) => !pts.some(([px, py]) => px > r[0] - pad && px < r[2] + pad && py > r[1] - pad && py < r[3] + pad + 6) && !pave.some(p => hit([r[0] - 6, r[1], r[2] + 6, r[3] + 8], [p.x0, p.y0, p.x1, p.y1]))
    && ![KWZ.square, KWZ.gate, KWZ.yard, KWZ.render, KWZ.low, KWZ.field, ...KWZ.crop].some(z => z && hit([r[0], r[1] - 60, r[2], r[3]], z)) && !rects.some(q => hit([r[0] - 8, r[1] - 50, r[2] + 8, r[3] + 10], [q[0], q[1] - 40, q[2], q[3]]))
    && (() => { for (let yy = r[1] - 4; yy <= r[3] + 12; yy += 4) for (let xx = r[0] - 6; xx <= r[2] + 6; xx += 4) if (WL_CG[(yy >> 2) * CGW + (xx >> 2)] || c21Wet(xx, yy) || (bits21(xx, yy) & 1)) return false; return true; })() && r[0] > 3894 && r[2] < 5226 && r[1] > 96 && r[3] < 1588;
  let n = 0; for (const [x, y, L, R] of KWV_CAND2) { if (!L) continue; const D = 26, r = [x - L, y - D, x + R + D, y]; if (!free(r, 16)) continue; addB('c_kwi' + n++, x, y, -L, R + D, D, 94); }
  for (const [x, y] of KWV_SHED) { const r = [x - 18, y - 18, x + 18, y]; if (!free(r, 14)) continue; addB('c_shed' + n++, x, y, -18, 18, 18, 70); }
  // r3 (A6): nothing stands on a roof, and no tree hides a person. A tree, snag or sign whose foot is just behind a house (so it pokes out
  // over the ridge) goes, and so does a tree whose canopy would cover someone standing behind it; its cells are cleared with it
  const TALL = /^(oak_|pine_|apple|fruit|birch|willow|snag|signboard|signpost|apples)/, folk = FOLK.filter(f => f.scene === 'wild' && kwvIn(f.x, f.y)), its = [];
  for (const e of INTERACT.wild) { const x = typeof e.x === 'function' ? e.x() : e.x, y = typeof e.y === 'function' ? e.y() : e.y; if (kwvIn(x, y)) its.push([x, y]); }
  for (let i = WL_OBJ.length - 1; i >= 0; i--) { const q = WL_OBJ[i]; if (!TALL.test(q.s) || !kwvIn(q.x, q.y)) continue;
    if (its.some(([x, y]) => Math.abs(x - q.x) < 14 && Math.abs(y - q.y) < 14)) continue;
    const behind = rects.some(R => q.x > R[0] - 2 && q.x < R[2] + 2 && q.y < R[1] + 2 && q.y > R[1] - 64), hides = /^(oak_|pine_|apple|fruit|birch|willow|apples)/.test(q.s) && folk.some(f => Math.abs(f.x - q.x) < 30 && q.y - f.y > 0 && q.y - f.y < 52);
    if (!behind && !hides) continue;
    WL_OBJ.splice(i, 1); const bb = WL_BUCK.get((q.x >> 8) + ',' + (q.y >> 8)); if (bb) { const j = bb.indexOf(q); if (j >= 0) bb.splice(j, 1); }
    if (q.I && q.I.b) for (const p of q.I.b) { const P_ = p.map(([a, c]) => [q.x + (q.f ? -a : a), q.y + c]); let a0 = 1e9, a1 = -1e9, c0 = 1e9, c1 = -1e9; for (const [a, c] of P_) { a0 = Math.min(a0, a); a1 = Math.max(a1, a); c0 = Math.min(c0, c); c1 = Math.max(c1, c); }
      for (let y = (c0 >> 2 << 2) - 4; y <= c1 + 4; y += 4) for (let x = (a0 >> 2 << 2) - 4; x <= a1 + 4; x += 4) { const cx = (x >> 2 << 2) + 2, cy = (y >> 2 << 2) + 2; if (!inPoly(cx, cy, P_)) continue;
        if ((bits21(cx, cy) & 1) || c21Wet(cx, cy) || rects.some(R => cx >= R[0] && cx < R[2] && cy >= R[1] && cy < R[3])) continue;
        if (WL_OBJ.some(o2 => o2.I && o2.I.b && Math.abs(o2.x - cx) < 100 && Math.abs(o2.y - cy) < 80 && o2.I.b.some(pp => inPoly(cx, cy, pp.map(([a, c]) => [o2.x + (o2.f ? -a : a), o2.y + c]))))) continue; cgSet(cx, cy, 0); } } }
  KWV_RECTS = rects; KWV_PREP = false; KWV_GCV = null; }
let KWV_RECTS = [];
// ---- clutter (kw1, kw6, n91): barrels, crates, woodpiles, carts, sacks and the odd tree in the yards and beside the houses; each one
// keeps a clear way round it (no blocked cell within 16 px), off every story spot, street and doorway
let KWV_CL = false;
function kwvClutter() { if (KWV_CL) return; KWV_CL = true;
  const kinds = ['barrel', 'barrelfl', 'woodpile', 'crate_or', 'bale', 'pots', 'sack', 'wheelbarrow', 'bucket', 'cartwheel', 'barrel', 'planter', 'tank'].filter(k => WL_IDX[k]);
  const trees = ['oak_lime_0', 'oak_lime_2', 'oak_farm_1', 'oak_farm_3'].filter(k => WL_IDX[k]); if (!kinds.length) return;
  const pts = []; for (const f of FOLK) if (f.scene === 'wild' && kwvIn(f.x, f.y)) pts.push([f.x, f.y]);
  for (const e of INTERACT.wild) { const x = typeof e.x === 'function' ? e.x() : e.x, y = typeof e.y === 'function' ? e.y() : e.y; if (kwvIn(x, y)) pts.push([x, y]); }
  if (typeof K41 !== 'undefined') for (const s of [...K41.benches, ...K41.hooks, ...K41.candles, ...K41.exit]) pts.push(s);
  for (const s of KW40.hooks) pts.push(s);
  const pave = (typeof CITY_PAVE !== 'undefined' ? CITY_PAVE : []).filter(p => p.x0 >= 3800 && p.x1 <= 5300 && p.y0 < 1700);
  const placed = [], near = WL_OBJ.filter(o => kwvIn(o.x, o.y) && !/^(grass|bloom|reeds|wheat|cabbage|carrot)/.test(o.s));
  const ok = (x, y) => { if (x < 3900 || x > 5220 || y < 110 || y > 1580) return false;
    if (pts.some(([px, py]) => Math.abs(px - x) < 26 && Math.abs(py - y) < 22)) return false;
    if (pave.some(p => x > p.x0 - 10 && x < p.x1 + 10 && y > p.y0 - 6 && y < p.y1 + 12)) return false;
    if ([KWZ.square, KWZ.gate, KWZ.field, KWZ.low, KWZ.yard, KWZ.render, ...KWZ.crop].some(z => z && x > z[0] - 8 && x < z[2] + 8 && y > z[1] - 8 && y < z[3] + 10)) return false;
    for (const R of KWV_RECTS) if (x > R[0] - 6 && x < R[2] + 6 && y > R[1] - 4 && y < R[3] + 22) return false;
    for (let yy = y - 16; yy <= y + 16; yy += 4) for (let xx = x - 18; xx <= x + 18; xx += 4) if (WL_CG[(yy >> 2) * CGW + (xx >> 2)] || (bits21(xx, yy) & 1) || c21Wet(xx, yy)) return false;
    if (placed.some(([a, b]) => Math.hypot(a - x, b - y) < 22) || near.some(o => Math.abs(o.x - x) < 16 && Math.abs(o.y - y) < 12)) return false; return true; };
  const add = (k, x, y, tag) => { const I = WL_IDX[k]; if (!I) return; const o = {s: k, x, y, f: kwvH(x, y, 3) < .5 && tag !== 'tree', I, tag: tag || 'prop'}; WL_OBJ.push(o);
    const bk = (x >> 8) + ',' + (y >> 8); let bb = WL_BUCK.get(bk); if (!bb) WL_BUCK.set(bk, bb = []); bb.push(o);
    if (I.b && I.b.length) for (const p of I.b) cgPoly(p, x, y, o.f); else if (tag === 'tree') cgEll(x, y - 2, 10, 5); else cgEll(x, y - 2, Math.max(4, I.r[2] / 2 - 2 | 0), 3); placed.push([x, y]); };
  // beside each house (kw1: a woodpile or barrels against the end wall), then a loose scatter through the yards
  for (const R of KWV_RECTS) for (const [x, y] of [[R[2] + 22, R[3] - 6], [R[0] - 22, R[3] - 6], [R[2] + 22, R[1] + 8]]) if (ok(x, y)) add(kinds[Math.floor(kwvH(x, y, 7) * kinds.length)], x, y);
  for (let y = 130; y < 1580; y += 26) for (let x = 3910 + (y % 52 ? 13 : 0); x < 5220; x += 26) { const v = kwvH(x, y, 21); if (v > .34) continue; const jx = x + Math.round((kwvH(x, y, 22) - .5) * 10), jy = y + Math.round((kwvH(x, y, 23) - .5) * 8);
    if (!ok(jx, jy)) continue; if (v < .06 && trees.length) add(trees[Math.floor(kwvH(x, y, 24) * trees.length)], jx, jy, 'tree'); else add(kinds[Math.floor(kwvH(x, y, 25) * kinds.length)], jx, jy); } }
// ---- the culvert: where the river runs under the north wall, the wall is carried over it on a stone arch with an iron grille
const kwvCulv = o => o.s === 'wallh' && [-12, -8, -4, 0, 4, 8, 12].some(d => [-3, 1].some(e => c21Wet(o.x + d, o.y + e) || (bits21(o.x + d, o.y + e) & 1)));
function kwvCulvert() { if (ARTV.culv) return ARTV.culv; const base = kwvWallH(1);
  return kwvMk('culv', 32, 37, 16, 36, S => { const P = KWP.honey; kwvWall(S, 0, 9, 32, 25, 'honey', P, 13);
    for (let x = 0; x < 32; x++) { const m = (x % 10) < 6; S.px(x, 8, '#8a6a46'); S.px(x, 7, P[0]); S.px(x, 6, P[1]); if (m) { S.px(x, 0, P[0]); S.px(x, 1, P[0]); for (let y = 2; y < 6; y++) S.px(x, y, x % 10 === 5 ? P[3] : P[2]); } else for (let y = 3; y < 6; y++) S.px(x, y, '#8e7458'); }
    for (let x = 0; x < 32; x++) { const d = Math.abs(x + .5 - 16) / 15, up = Math.round(Math.sqrt(Math.max(0, 1 - d * d)) * 15); for (let k = 0; k <= up + 2; k++) { const y = 36 - k;
        S.px(x, y, k > up ? (Math.floor(x / 3) % 2 ? P[0] : P[2]) : k > up - 1 ? '#3a2a22' : (y > 30 ? (((x + y) % 5 === 0) ? '#5a7a8a' : '#1e3440') : '#141a20')); } }
    for (let x = 4; x < 29; x += 4) for (let y = 22; y < 37; y++) if (S.get(x, y) === '#141a20' || S.get(x, y) === '#1e3440' || S.get(x, y) === '#5a7a8a') S.px(x, y, y % 5 === 0 ? KWP.iron[0] : KWP.iron[1]);
    S.rect(14, 19, 4, 3, (i, j) => j === 0 ? P[0] : P[1]); kwvIvy(S, 3, 33, 14, 7, 3); }, '#2a1e1a'); }
// ---- the walls, towers and gates: honey ashlar under a crenellated walk, moss at the foot, ivy here and there, iron lanterns --------
function kwvWallH(v) { const key = 'wh' + v; if (ARTV[key]) return ARTV[key];
  return kwvMk(key, 32, 37, 16, 36, S => { const P = KWP.honey;
    kwvWall(S, 0, 9, 32, 25, 'honey', P, 11 + v);
    for (let x = 0; x < 32; x++) { const m = (x % 10) < 6; S.px(x, 8, '#8a6a46'); S.px(x, 7, P[0]); S.px(x, 6, P[1]);
      if (m) { S.px(x, 0, P[0]); S.px(x, 1, x % 10 === 0 ? P[1] : P[0]); for (let y = 2; y < 6; y++) S.px(x, y, x % 10 === 5 ? P[3] : x % 10 === 0 ? P[1] : P[2]); }
      else { for (let y = 3; y < 6; y++) S.px(x, y, y === 3 ? '#6e5a44' : '#8e7458'); } }
    S.rect(0, 33, 32, 4, (i, j) => j === 0 ? '#8e8474' : (i * 3 + j) % 7 === 0 ? KWP.leaf[2] : '#5a5248');
    for (let i = 0; i < 32; i++) if (kwvH(i, v, 3) < .4) S.px(i, 32, kwvH(i, v, 4) < .5 ? KWP.leaf[2] : KWP.leaf[1]);
    if (v % 7 === 3) { S.rect(15, 14, 2, 1, KWP.iron[2]); S.rect(16, 13, 1, 3, KWP.iron[2]); S.rect(14, 16, 5, 1, KWP.iron[1]); S.rect(14, 17, 5, 6, (i, j) => i === 0 || i === 4 ? KWP.iron[2] : j < 2 ? '#ffd870' : '#ffb040'); S.px(16, 19, '#fff4c0'); S.rect(15, 23, 3, 1, KWP.iron[2]); }
    else if (v % 7 === 5) { S.rect(15, 14, 2, 10, '#3a2a22'); S.rect(14, 13, 4, 1, P[0]); }
    if (v % 5 === 1) kwvIvy(S, 6 + (v % 3) * 8, 33, 22 + (v % 4) * 3, v, 4);
    if (v % 9 === 4) for (let y = 12; y < 30; y++) S.px(24, y, y % 3 ? '#9a7a54' : '#8a6a48'); }); }
function kwvWallV(v) { const key = 'wv' + v; if (ARTV[key]) return ARTV[key];
  return kwvMk(key, 36, 16, 10, 15, S => { const P = KWP.honey;
    for (let y = 0; y < 16; y++) { const m = ((y + v * 16) % 20) < 12;
      for (let x = 0; x < 36; x++) { let c = null;
        if (x < 2) c = '#6e5a44'; else if (x < 8) c = m ? (x === 2 ? P[0] : x === 7 ? P[3] : P[1]) : (x < 5 ? '#8e7458' : '#6e5a44');
        else if (x < 21) c = ((y + (x > 14 ? 3 : 0)) % 6 === 0 || x === 14) ? '#a08060' : (kwvH(x, y + v * 16, 5) < .1 ? P[2] : '#c4a878');
        else if (x < 25) c = x === 21 ? '#8a6a46' : P[0];
        else if (x < 33) { const j = (y + v * 16) % 5; c = j === 4 ? P[3] : x === 25 ? P[1] : P[2]; }
        S.px(x, y, c); } }
    if (v % 6 === 2) for (let y = 2; y < 14; y++) for (let x = 25; x < 33; x++) if (kwvH(x, y, v) < .45) S.px(x, y, KWP.leaf[1 + ((x + y) % 3)]); }); }
function kwvTower() { if (ARTV.tower) return ARTV.tower;
  return kwvMk('tower', 49, 77, 20, 76, S => { const P = KWP.honey, Q = P.map(c => kwvDk(c, .72)), RP = KWP.slate;
    for (let i = 0; i <= 8; i++) for (let y = 26 - i; y <= 76 - i; y++) S.px(41 + i, y, (y + i) % 5 === 0 ? Q[3] : Q[2]);
    kwvWall(S, 1, 26, 40, 50, 'honey', P, 77);
    for (let x = 1; x < 41; x++) { const m = (x % 8) < 5; for (let y = 18; y < 26; y++) { if (!m && y < 22) continue; S.px(x, y, y === 18 && m ? P[0] : y === 25 ? '#7c5c38' : x % 8 === 0 ? P[1] : P[2]); } }
    for (let y = 0; y <= 18; y++) { const t = y / 18, xs = Math.round(21 - t * 23), xe = Math.round(21 + t * 28); for (let x = Math.max(0, xs); x <= Math.min(48, xe); x++) S.px(x, y, x === xs ? RP[3] : kwvRoofPx(RP, 'slate', x - xs, 18 - y + 1, 20, 5)); }
    S.rect(20, 0, 2, 3, KWP.brass[1]); S.px(20, 0, KWP.brass[0]);
    for (const [sx, sy] of [[12, 36], [28, 36], [20, 52]]) { S.rect(sx - 1, sy - 1, 4, 10, '#4a3226'); S.rect(sx, sy, 2, 8, (i, j) => j < 3 ? KWG[0] : KWG[1]); S.px(sx, sy - 2, P[0]); S.px(sx + 1, sy - 2, P[0]); }
    S.rect(32, 28, 7, 14, (i, j) => j === 13 ? null : (i + (j >> 1)) % 2 ? '#a8401e' : '#c03a30'); S.rect(34, 32, 3, 5, '#f4d070'); S.px(35, 31, '#ffd870'); S.rect(31, 27, 9, 1, KWP.iron[2]);
    S.rect(1, 72, 40, 4, (i, j) => j === 0 ? '#8e8474' : '#5a5248'); kwvIvy(S, 6, 72, 30, 3, 5); }, '#2a1e1a'); }
function kwvGate(kind) { if (ARTV[kind]) return ARTV[kind];
  const big = kind === 'gatearch', w = big ? 72 : 40, h = big ? 54 : 40, ow = big ? 42 : 18, oh = big ? 36 : 26, ox = (w - ow) >> 1;
  return kwvMk(kind, w, h, w >> 1, h - 1, S => { const P = KWP.honey;
    kwvWall(S, 0, 8, w, h - 8, 'honey', P, big ? 91 : 93);
    for (let x = 0; x < w; x++) { const m = (x % 9) < 5; if (m) for (let y = 0; y < 8; y++) S.px(x, y, y === 0 ? P[0] : x % 9 === 0 ? P[1] : P[2]); else for (let y = 4; y < 8; y++) S.px(x, y, '#8e7458'); }
    S.rect(0, 7, w, 2, (i, j) => j ? '#8a6a46' : P[0]);
    const cx = w / 2, top = h - oh; for (let y = top - (ow >> 1) + 2; y < h; y++) for (let x = ox; x < ox + ow; x++) { const dy = y - top, inside = dy >= 0 || Math.hypot(x + .5 - cx, (dy) * 1.1) < ow / 2; if (inside) S.px(x, y, null); }
    for (let a = 0; a <= 1; a += 1 / 40) { const t = Math.PI * a, r = ow / 2 + 2, x = cx - Math.cos(t) * r, y = top - Math.sin(t) * r / 1.1 + 1; S.px(x, y, Math.floor(a * 9) % 2 ? P[0] : P[1]); S.px(x, y - 1, P[3]); S.px(x + (x < cx ? -1 : 1), y, P[2]); }
    S.rect(Math.round(cx) - 3, top - Math.round(ow / 2.2) - 4, 6, 6, (i, j) => j === 0 ? P[0] : i === 0 ? P[1] : P[2]); S.px(Math.round(cx) - 1, top - Math.round(ow / 2.2) - 2, '#ffb040'); S.px(Math.round(cx), top - Math.round(ow / 2.2) - 3, '#ffd870'); S.rect(Math.round(cx) - 1, top - Math.round(ow / 2.2) - 1, 2, 2, '#fbf2d8');
    for (const s of [-1, 1]) { const dx0 = s < 0 ? ox : ox + ow - (big ? 6 : 4); S.rect(dx0, top + 2, big ? 6 : 4, oh - 3, (i, j) => j === 0 ? '#3a2618' : i % 2 ? '#6e4a30' : '#8c603e'); S.rect(dx0, top + 8, big ? 6 : 4, 1, KWP.iron[2]); S.rect(dx0, h - 8, big ? 6 : 4, 1, KWP.iron[2]); }
    S.rect(0, h - 4, ox, 4, (i, j) => j === 0 ? '#8e8474' : '#5a5248'); S.rect(ox + ow, h - 4, w - ox - ow, 4, (i, j) => j === 0 ? '#8e8474' : '#5a5248');
    if (big) { for (const lx of [8, w - 9]) { S.rect(lx, 16, 2, 2, KWP.iron[2]); S.rect(lx - 2, 18, 6, 1, KWP.iron[1]); S.rect(lx - 2, 19, 6, 7, (i, j) => i === 0 || i === 5 ? KWP.iron[2] : j < 2 ? '#ffd870' : '#ffb040'); S.px(lx, 21, '#fff4c0'); S.px(lx + 1, 21, '#fff4c0'); S.rect(lx - 1, 26, 4, 1, KWP.iron[2]); }
      kwvIvy(S, 4, h - 4, 30, 9, 4); kwvIvy(S, w - 4, h - 4, 24, 4, 4); } }, '#2a1e1a'); }
function kwvWallEnd() { if (ARTV.wvend) return ARTV.wvend; return kwvMk('wvend', 20, 37, 10, 36, S => { kwvWall(S, 0, 8, 20, 26, 'honey', KWP.honey, 61); S.rect(0, 0, 20, 8, (i, j) => j === 0 ? KWP.honey[0] : (i % 10) < 6 ? KWP.honey[2] : '#8e7458'); S.rect(0, 33, 20, 4, (i, j) => j === 0 ? '#8e8474' : '#5a5248'); }); }
// draw: the world's grade is laid on by the same per-channel night dim the props use (nTint40), then lit glass on top when lit
function kwvLit(o) { if (!/^c_/.test(o.s)) return 'wall'; const k = o.x + ',' + o.y;
  if (k === '4480,580') return true; if (k === '4944,660') return hour < 20.5 && hour > 5; if (k === '5164,1000' || k === '4320,1100' || k === '4330,1460') return true;
  return o.ring || kwvH(o.x, o.y, 17) < .82; }
function kwvPut(A_, x, y, lit, alpha) { const n = chNight(); const X = Math.round(x - A_.ax), Y = Math.round(y - A_.ay); g.globalAlpha = alpha;
  g.drawImage(n < .05 ? A_.cv : nTint40(A_, Math.min(1, n * 1.05)), X, Y);
  if (A_.gv && n > .25 && lit) { g.globalAlpha = alpha * Math.min(1, (n - .25) * 2.2); g.drawImage(A_.gv, X, Y); }
  g.globalAlpha = 1; }
{ const ws = wlSpr; wlSpr = function (o, a, b, t, alpha = 1) {
    if (scene === 'wild' && o && o.s && kwvIn(o.x, o.y)) {
      let A_ = null;
      if (/^c_/.test(o.s) && o.I && o.I.b && o.I.b.length && o.I.r[2] > 60) A_ = kwvBuild(o);
      else if (o.s === 'wallh' && kwvCulv(o)) A_ = kwvCulvert();
      else if (o.s === 'wallh') A_ = kwvWallH((Math.abs(o.x * 7 + o.y * 3) >> 5) % 63);
      else if (o.s === 'wallv') A_ = kwvWallV((o.y >> 4) % 12);
      else if (o.s === 'wallvend') A_ = kwvWallEnd();
      else if (o.s === 'tower') A_ = kwvTower();
      else if (o.s === 'gatearch' || o.s === 'postern') A_ = kwvGate(o.s);
      if (A_) { kwvPut(A_, o.x, o.y, kwvLit(o), alpha); return; } }
    return ws.apply(this, arguments); }; }
// ---- the ground -----------------------------------------------------------------------------------------------------------------------
// districts, by how the town works: Candle Square in fan cobbles (p9) with a dark slab border; the streets in warm setts with kerbs;
// every house stands on a flagged apron with a worn path to its street; the Wax Yard packed earth and straw; Render Row sooty brick;
// the Low Lanes dark slabs; the Hanging Field a mown green with trodden rows; the rest small kitchen gardens, beds and dirt yards.
const KWZ = {square: [4256, 576, 4704, 804], gate: [4256, 1416, 4684, 1612], yard: [4996, 716, 5244, 968], render: [4952, 1052, 5244, 1190],
  low: [4112, 590, 4258, 836], field: [4280, 110, 5200, 548], pond: [], crop: []};
let KWV_BLD = null, KWV_PAVE = null, KWV_PREP = false;
function kwvPrep() { if (KWV_PREP) return; KWV_PREP = true;
  KWV_PAVE = (typeof CITY_PAVE !== 'undefined' ? CITY_PAVE : []).filter(p => p.x0 >= 3800 && p.x1 <= 5300 && p.y0 < 1700);
  KWV_BLD = []; for (const o of WL_OBJ) if (/^c_/.test(o.s) && o.I.b && o.I.b.length && o.I.r[2] > 60 && kwvIn(o.x, o.y)) { const F = kwvFoot(o); KWV_BLD.push({x: o.x, y: o.y, L: -F.X0, R: F.X1, D: F.D}); }
  const cr = WL_OBJ.filter(o => o.tag === 'crop' && kwvIn(o.x, o.y)); KWZ.crop = [];
  for (const o of cr) { let r = KWZ.crop.find(q => o.x > q[0] - 20 && o.x < q[2] + 20 && o.y > q[1] - 20 && o.y < q[3] + 20); if (!r) KWZ.crop.push(r = [o.x, o.y, o.x, o.y]); r[0] = Math.min(r[0], o.x); r[1] = Math.min(r[1], o.y); r[2] = Math.max(r[2], o.x); r[3] = Math.max(r[3], o.y); }
  KWZ.crop = KWZ.crop.map(r => [r[0] - 8, r[1] - 10, r[2] + 8, r[3] + 4]); }
const kwvR = (r, x, y) => x >= r[0] && x < r[2] && y >= r[1] && y < r[3];
// material at a point: 0 leave the land, 1 setts, 2 fan cobbles, 3 flagstones, 4 kerb, 5 apron flags, 6 dirt path, 7 packed earth, 8 soot brick,
// 9 dark slab, 10 mown green, 11 trodden path, 12 garden green, 13 flower bed, 14 veg bed, 15 square border slabs
function kwvMat(x, y) {
  if (x < 3878 || x > 5244 || y < 80 || y > 1600) return 0;
  for (const r of KWZ.crop) if (kwvR(r, x, y)) return 0;
  if (kwvR(KWZ.square, x, y)) { const e = Math.min(x - KWZ.square[0], KWZ.square[2] - 1 - x, y - KWZ.square[1], KWZ.square[3] - 1 - y); return e < 6 ? (e < 2 ? 4 : 15) : 2; }
  if (kwvR(KWZ.gate, x, y)) { const e = Math.min(x - KWZ.gate[0], KWZ.gate[2] - 1 - x, y - KWZ.gate[1]); if (e < 2) return 4;
    for (const B of KWV_BLD) if (x >= B.x - B.L - 8 && x < B.x + B.R + 8 && y >= B.y - B.D - 6 && y < B.y + 15) return y < B.y + 12 ? 5 : y < B.y + 14 ? 18 : 19; return 3; }
  // r3 (kw6, n91): every street is a darker cobble road between raised pavements; the pavement's kerb shows a lit lip and a short face
  for (const p of KWV_PAVE) { if (x >= p.x0 - 3 && x < p.x1 + 3 && y >= p.y0 - 3 && y < p.y1 + 3) { if (p.k === 'flag') return 3;
      const hz = p.x1 - p.x0 > p.y1 - p.y0, a = hz ? y - p.y0 + 3 : x - p.x0 + 3, b = hz ? p.y1 + 2 - y : p.x1 + 2 - x, pw = hz ? 12 : 9;
      if (a < pw) return 5; if (a < pw + 2) return hz ? 18 : 21; if (a === pw + 2 && hz) return 19;
      if (b < pw - 2) return 5; if (b < pw) return 21; return 1; } }
  if (kwvR(KWZ.yard, x, y)) return 7;
  if (kwvR(KWZ.render, x, y)) return 8;
  if (kwvR(KWZ.low, x, y)) { for (const [cx, cy] of KW40.low) { if (x >= cx - 27 && x < cx + 27 && y >= cy - 30 && y < cy + 12) return 5; if (x >= cx - 27 && x < cx + 27 && y >= cy + 12 && y < cy + 14) return 18; }
    if ((x > 4174 && x < 4192) || x > 4238 || (y > 686 && y < 704 && x > 4120) || y > 820) return 1;
    const v = kwvH(x >> 4, y >> 4, 71); return x < 4126 ? 12 : v < .5 ? 14 : 12; }
  for (const B of KWV_BLD) { if (x >= B.x - B.L - 8 && x < B.x + B.R + 8 && y >= B.y - B.D - 6 && y < B.y + 15) return y < B.y + 12 ? 5 : y < B.y + 14 ? 18 : 19; }
  if (kwvR(KWZ.field, x, y)) { for (const ry of [200, 250, 380, 460]) if (Math.abs(y - ry + 6) < 7) return 11; return 10; }
  const s = Math.sin(x * .021 + Math.sin(y * .017) * 1.7) + Math.sin(y * .026 - x * .011) + .6 * Math.sin((x + y) * .05) + .3 * Math.sin(x * .13) * Math.sin(y * .11);
  const j = (kwvH(x >> 1, y >> 1, 31) - .5) * .42 + (kwvH(x >> 3, y >> 3, 32) - .5) * .3;   // r3: a ragged, organic edge, no hard polygons
  if (s > .62 + j) return 12; if (s > .42 + j) return 20;
  return 1; }
const KWV_DECOR = /^(grass_|bloom|rock15|boulder15|mush_|log_|stump_|cairn|reeds)/;
{ const wa = wlAdd; wlAdd = function (k, x, y, o) { if (KWV_DECOR.test(k) && x > 3878 && x < 5244 && y > 80 && y < 1600) { if (!KWV_PAVE) { try { KWV_PAVE = (typeof CITY_PAVE !== 'undefined' ? CITY_PAVE : []).filter(p => p.x0 >= 3800 && p.x1 <= 5300 && p.y0 < 1700); KWV_BLD = KWV_BLD || []; } catch (e) {} }
      const m = kwvMat(x, y); if (/^reeds/.test(k)) { if (m === 1 || m === 3 || m === 5) return null; return wa(k, x, y, o); } if (m && m !== 10 && m !== 12 && !(m === 13 && /^bloom/.test(k))) return null; if (m === 12 && /^(rock15|boulder15|log_|stump_)/.test(k) && x > 4240 && x < 5200) return null; }
    return wa(k, x, y, o); }; }

// ---- infill (density, p45/n69): terraces along the street fronts and yards between, each one checked against every story spot,
// path, prop and street before it's built; real WL objects (so they sort, cast shadows, x-ray and block like the old houses)
const KWV_CAND = [[4232, 1096, 28, 28], [4088, 1356, 26, 26], [4520, 1216, 26, 26], [4864, 1216, 32, 32], [4966, 1216, 30, 30],
  [4380, 900, 30, 30], [4380, 1000, 28, 28], [4536, 900, 30, 30], [4620, 900, 26, 26], [4560, 1080, 30, 30], [4650, 980, 24, 24],
  [3944, 196, 30, 26], [3944, 320, 30, 26], [3944, 444, 30, 26], [3950, 600, 32, 30], [4044, 640, 30, 28], [3950, 720, 32, 30], [4044, 760, 30, 28],
  [3960, 1240, 30, 30], [4080, 1250, 28, 28], [3960, 1480, 32, 30], [4080, 1480, 32, 28], [4190, 1500, 30, 26], [5186, 1320, 30, 22], [5186, 1460, 30, 22],
  [4800, 900, 30, 28], [4900, 900, 30, 28], [4310, 820, 0, 0]];
const KWV_INF = []; let KWV_INFD = false;
function kwvInfill() { if (KWV_INFD || typeof WL_READY === 'undefined' || !WL_READY) return; KWV_INFD = true;
  const pts = []; for (const f of FOLK) if (f.scene === 'wild' && kwvIn(f.x, f.y)) pts.push([f.x, f.y]);
  for (const e of INTERACT.wild) { const x = typeof e.x === 'function' ? e.x() : e.x, y = typeof e.y === 'function' ? e.y() : e.y; if (kwvIn(x, y)) pts.push([x, y]); }
  for (const s of KW40.stalls) pts.push(s); for (const s of [KW40.dip, KW40.wick, KW40.beam, KW40.yardCart, ...KW40.skeps, ...KW40.render.vats, KW40.render.casks, ...KW40.low, ...KW40.fronts.map(q => [q[1], q[2]]), ...KW40.hooks]) pts.push(s);
  if (typeof K41 !== 'undefined') for (const s of [K41.wagon, ...K41.benches, ...K41.hooks, ...K41.candles]) pts.push(s);
  const bl = WL_OBJ.filter(o => /^c_/.test(o.s) && o.I.b && o.I.b.length && kwvIn(o.x, o.y)).map(o => { const b = o.I.b[0]; return [o.x - (-b[0][0]) - 6, o.y - o.I.a[1], o.x + b[1][0] - b[2][1] + 6, o.y + 8]; });
  const pave = (typeof CITY_PAVE !== 'undefined' ? CITY_PAVE : []).filter(p => p.x0 >= 3800 && p.x1 <= 5300 && p.y0 < 1700);
  const hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  for (const [x, y, L, R] of KWV_CAND) { if (!L) continue; const D = 22, H = 86, foot = [x - L, y - D, x + R + D, y], art = [x - L - 3, y - H, x + R + D + 3, y + 2], near = [x - L - 14, y - H - 6, x + R + D + 14, y + 20];
    if (foot[0] < 3892 || foot[2] > 5228 || foot[1] < 96 || y > 1586) continue;
    if (pts.some(([px, py]) => px > near[0] && px < near[2] && py > near[1] && py < near[3])) continue;
    if (pave.some(p => hit(foot, [p.x0, p.y0, p.x1, p.y1]))) continue;
    if ([KWZ.square, KWZ.gate, KWZ.yard, KWZ.render, KWZ.low, KWZ.field, ...KWZ.crop].some(r => r && hit(art, r))) continue;
    if (bl.some(r => hit(art, r))) continue;
    let bad = false; for (let yy = foot[1] - 4; yy <= y + 12 && !bad; yy += 4) for (let xx = foot[0] - 4; xx <= foot[2] + 4 && !bad; xx += 4) if (WL_CG[(yy >> 2) * CGW + (xx >> 2)] || c21Wet(xx, yy) || (bits21(xx, yy) & 1)) bad = true; if (bad) continue;
    const w = L + R + D + 8, h = H + 6, key = 'c_kw' + KWV_INF.length, I = {r: [0, 0, w, h], a: [L + 3, h - 4], b: [[[-L, 0], [R, 0], [R + D, -D], [-L + D, -D]]], s: null, g: false};
    WL_IDX[key] = I; const o = {s: key, x, y, f: false, I, tag: 'house'}; WL_OBJ.push(o); const bk = (x >> 8) + ',' + (y >> 8); let bb = WL_BUCK.get(bk); if (!bb) WL_BUCK.set(bk, bb = []); bb.push(o);
    cgPoly(I.b[0], x, y, false); bl.push([x - L - 6, y - h, x + R + D + 6, y + 8]); KWV_INF.push([x, y, L, R]); }
  kwvRefoot(); kwvClutter(); KWV_PREP = false; KWV_GCV = null; }
(function () { const iv = setInterval(() => { if (typeof WL_READY === 'undefined' || !WL_READY) return; clearInterval(iv); try { kwvInfill(); } catch (e) { console.warn('kwv infill', e); } }, 120); })();
// r3 ground: small setts laid in loose clusters (kw4 pavers, kw6 grey cobbles), low contrast; tone drifts in patches, not per stone
function kwvCob(x, y, P, G, fine) { const cs = fine ? 6 : 4, gx = Math.floor(x / cs), gy = Math.floor(y / cs); let d1 = 1e9, d2 = 1e9, best = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const cx = gx + i, cy = gy + j, px = (cx + .2 + kwvH(cx, cy, 45) * .6) * cs, py = (cy + .2 + kwvH(cx, cy, 46) * .6) * cs, d = Math.hypot((x + .5 - px) * (fine ? .85 : 1), y + .5 - py);
    if (d < d1) { d2 = d1; d1 = d; best = cx * 7919 + cy; } else if (d < d2) d2 = d; }
  if (d2 - d1 < .9) return G;
  const patch = kwvH(x >> 4, y >> 4, 38) * .6 + kwvH(x >> 3, y >> 3, 39) * .4, v = kwvH(best, 0, 37), k = Math.min(P.length - 1, Math.floor((v * .5 + patch * .5) * P.length));
  return (d1 < 1.2 && d2 - d1 > 2) ? P[0] : P[k]; }
// the Wax Yard floor: smooth packed earth, two cart ruts from the gate, straw in clumps, wax drips round the dip rack and the vat
function kwvYard(x, y, EARTH, STRAW, WAX) {
  const ax = 5262, ay = 744, bx = 5118, by = 896, dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L2)), px = ax + dx * t, py = ay + dy * t, d = Math.hypot(x - px, y - py);
  const lf = Math.sin(x * .031 + Math.sin(y * .023) * 2) * .5 + Math.sin(y * .041 - x * .017) * .5 + (kwvH(x >> 1, y >> 1, 40) - .5) * .25; let col = EARTH[lf < -.45 ? 1 : lf < .55 ? 0 : 2];
  if (t > 0 && t < 1 && (Math.abs(d - 8) < 1.2)) col = EARTH[3]; else if (t > 0 && t < 1 && Math.abs(d - 8) < 2.2) col = EARTH[1];
  const scx = x >> 4, scy = y >> 4, sc = kwvH(scx, scy, 42); if (sc < .16 && d > 12) { const ox = (scx << 4) + 8, oy = (scy << 4) + 8, rr = Math.hypot((x - ox) * .6, y - oy); if (rr < 5 && (x + 2 * y + Math.floor(kwvH(scx, y, 43) * 3)) % 4 === 0) col = STRAW[rr < 2.5 ? 0 : 1]; }
  const cx = x >> 3, cy = y >> 3, h = kwvH(cx, cy, 44), near = Math.hypot(x - 4990, y - 790) < 60 || Math.hypot(x - 5040, y - 880) < 50 || Math.hypot(x - 5226, y - 880) < 40;
  if (near && h < .12) { const ox = (cx << 3) + 2 + Math.floor(h * 13) % 4, oy = (cy << 3) + 2 + Math.floor(h * 31) % 4, r = Math.hypot(x - ox, (y - oy) * 1.3); if (r < 1.3) col = r < .7 ? WAX[0] : WAX[1]; }
  return col; }
let KWV_GCV = null;
function kwvGroundBuild() { kwvInfill(); kwvPrep();
  const x0 = KWV.x0, y0 = KWV.y0, w = KWV.x1 - KWV.x0, h = KWV.y1 - KWV.y0, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'), im = c.createImageData(w, h), D = im.data;
  const C = a => a.map(kwvRgb);
  const SETT = C(['#b4a284', '#a8967a', '#bcaa8a', '#9e8c70']), SG = kwvRgb('#6e604c'), SHI = kwvRgb('#d0c0a0'), SLO = kwvRgb('#8a7a62');
  const FAN = C(['#e2ca98', '#dcc28e', '#e6d0a0', '#d8be8a']), FG = kwvRgb('#b49c72'), FHI = kwvRgb('#ecdab0');   // r3: half the contrast
  const ROAD = C(['#8e8676', '#868070', '#968e7c', '#7e786a', '#8a8474']), RG = kwvRgb('#6c665a'), AG = kwvRgb('#9a8e76');
  const FLAG = C(['#b8ae98', '#b2a892', '#bdb39c', '#ada38c', '#b6ac96']), FLG = kwvRgb('#a09580'), KERB = C(['#e6dcc2', '#a49880', '#7e7462']);
  const APR = C(['#c2b598', '#bcae90', '#c8bb9e', '#b6a88a', '#c0b292']), DIRT = C(['#a88a5e', '#9a7c52', '#b4966a']), EARTH = C(['#8e7048', '#84663e', '#9a7a50', '#76583a']);
  const SOOT = C(['#6e4a3e', '#624034', '#7a5244', '#4e342c']), DSL = C(['#857868', '#786b5c', '#908272']), DG = kwvRgb('#4e4236');
  const MOWN = C(['#7a9c50', '#6e9048', '#86a65a']), GARD = C(['#6e9446', '#62883e', '#7aa050', '#567a38']), HEDGE = C(['#2e5a36', '#3e7a44', '#5a9a52', '#1e3e2a']), TROD = C(['#a8945e', '#9c8854', '#b4a06a']);
  const STRAW = C(['#e8cc6a', '#d4b450']), WAX = C(['#f4d878', '#e0b448']), BORD = C(['#8a7a62', '#7e6e58', '#968670']);
  const put = (i, col) => { D[i * 4] = col[0]; D[i * 4 + 1] = col[1]; D[i * 4 + 2] = col[2]; D[i * 4 + 3] = 255; };
  const skip = new Uint8Array(((w >> 2) + 1) * ((h >> 2) + 1)), SW = (w >> 2) + 1;
  for (let j = 0; j <= h >> 2; j++) for (let i = 0; i <= w >> 2; i++) { const x = x0 + i * 4 + 2, y = y0 + j * 4 + 2; if ((bits21(x, y) & 1) || c21Wet(x, y) || c21At(x, y)) skip[j * SW + i] = 1; }
  const shade = []; for (const B of KWV_BLD) shade.push([B.x + B.R, B.y, B.D]);
  for (let py = 0; py < h; py++) for (let pxx = 0; pxx < w; pxx++) { const x = x0 + pxx, y = y0 + py, i = py * w + pxx;
    if (skip[(py >> 2) * SW + (pxx >> 2)]) continue; const m = kwvMat(x, y); if (!m) continue; let col;
    if (m === 1 || m === 19 || m === 20) { col = kwvCob(x, y, ROAD, RG, 0); if (m === 19) col = col.map(v => v * .7); else if (m === 20) { const v = kwvH(x >> 1, y >> 1, 33); if (v < .5 || col === RG) col = GARD[v < .15 ? 3 : v < .3 ? 0 : 1]; } }
    else if (m === 2) { const TW = 16, TH = 8, row = Math.floor((y - 576) / TH), cy_ = (y - 576) % TH, sx = (x - 4256) + (row % 2) * (TW >> 1), col_ = Math.floor(sx / TW), cx_ = sx % TW - (TW >> 1) + .5, d = Math.hypot(cx_, (TH - cy_ - .5) * 1.15);
      if (d < 8.6) { col = Math.abs(d - 8) < .75 ? FG : (d > 6.1 && d < 7.1) ? FHI : FAN[(col_ * 3 + row * 5) % 4]; } else { const pc = Math.floor(((x - 4256) + ((row + 1) % 2) * (TW >> 1)) / TW); col = FAN[(pc * 3 + (row - 1) * 5 + 40) % 4]; } }
    else if (m === 3 || m === 5) { col = kwvCob(x, y, m === 3 ? FLAG : APR, m === 3 ? FLG : AG, 1); if (col === (m === 3 ? FLG : AG) && kwvH(x >> 3, y >> 3, 34) < (m === 3 ? .06 : .14) && kwvH(x, y, 35) < .5) col = GARD[(x + y) & 1 ? 1 : 3]; }
    else if (m === 4) { const kk = (x + y) % 9 === 0 ? 2 : 0; col = KERB[kk || (y % 2 ? 1 : 0)]; }
    else if (m === 18) { const top = (y > 0 && kwvMat(x, y - 1) !== 18); col = top ? KERB[0] : (x % 11 === 0 ? KERB[2] : KERB[1]); }
    else if (m === 21) { col = (x % 9 === 0 || y % 7 === 0) ? KERB[1] : KERB[0]; }
    else if (m === 15) { const k = Math.floor(x / 9) + Math.floor(y / 9); col = (x % 9 === 8 || y % 9 === 8) ? FLG : BORD[k % 3]; }
    else if (m === 6 || m === 11) { const P = m === 6 ? DIRT : TROD, v = kwvH(x >> 1, y >> 1, 4); col = P[v < .3 ? 1 : v < .85 ? 0 : 2]; if (m === 6 && v > .97) col = SG; }
    else if (m === 7) { col = kwvYard(x, y, EARTH, STRAW, WAX); if (!col) { col = kwvCob(x, y, APR, AG, 1); } }
    else if (m === 8) { const r = y >> 2, off = (r % 2) * 4, ii = (x + off) % 8; col = ((y & 3) === 3 || ii === 7) ? SOOT[3] : SOOT[kwvH((x + off) >> 3, r, 9) < .3 ? 2 : (r + (x >> 3)) % 2]; }
    else if (m === 9) { const r = Math.floor(y / 8), off = (r % 2) * 6, ii = (x + off) % 12; col = (y % 8 === 7 || ii === 11) ? DG : DSL[((x + off) / 12 | 0) % 3]; }
    else if (m === 10 || m === 12) { const P = m === 10 ? MOWN : GARD, v = kwvH(x, y, 10), s = Math.sin(x * .09 + Math.sin(y * .05) * 2) + Math.sin(y * .07 - x * .03); col = P[v < .08 ? 3 % P.length : s > .9 ? 2 : s < -1 ? 1 : 0]; if (v > .992) col = kwvRgb(KWP.flower[(x + y) % 5]); }
    else if (m === 13) { const v = kwvH(x >> 1, y >> 1, 11); col = v < .45 ? kwvRgb(v < .2 ? '#3e6a3a' : '#4e7e44') : v < .62 ? kwvRgb(KWP.flower[(((x >> 1) + (y >> 1)) * 7) % 6]) : v < .7 ? kwvRgb(KWP.flower[2]) : kwvRgb('#5a8a4a'); if (y % 9 === 0) col = kwvRgb('#7a5a3a'); }
    else if (m === 14) { const ly = y % 46; col = ly % 7 === 3 ? kwvRgb('#5a4028') : (kwvH(x >> 1, y, 12) < .5 ? kwvRgb('#4e8a3e') : kwvRgb('#6aa44e')); if (ly % 7 === 0 || ly % 7 === 4) col = kwvRgb('#7a5a38'); }
    else if (m === 16) { const v = kwvH(x >> 1, y >> 1, 13); col = HEDGE[v < .3 ? 2 : v < .8 ? 1 : 0]; if (v > .96) col = kwvRgb(KWP.flower[(x + y) % 3]); }
    else if (m === 17) { const v = kwvH(x >> 1, y >> 1, 15); col = v < .55 ? GARD[v < .2 ? 3 : (x >> 1) & 1] : EARTH[v < .8 ? 0 : 2]; }
    else continue;
    // shade: the side of every house throws a short shadow east, onto whatever it stands on
    for (const [sx, sy, sd] of shade) if (x >= sx && x < sx + 6 + ((sy - y) >> 3) && y <= sy + 2 && y > sy - sd) { col = col.map(v => v * .72); break; }
    const wn = .035 * (Math.sin(x * .045 + Math.sin(y * .03) * 2) + Math.sin(y * .06 - x * .02)); put(i, col.map(v => Math.max(0, Math.min(255, v * (1 + wn) | 0)))); }
  c.putImageData(im, 0, 0); KWV_GCV = cv;
  const cv2 = document.createElement('canvas'); cv2.width = w; cv2.height = h; const c3 = cv2.getContext('2d'), im2 = c3.createImageData(w, h), E = im2.data;
  for (let i = 0; i < w * h; i++) { const a = D[i * 4 + 3]; if (!a) continue; E[i * 4] = D[i * 4] * .34 | 0; E[i * 4 + 1] = D[i * 4 + 1] * .37 | 0; E[i * 4 + 2] = Math.min(255, D[i * 4 + 2] * .52 + 26 | 0); E[i * 4 + 3] = a; }
  c3.putImageData(im2, 0, 0); KWV_GCV.night = cv2; }
const kwvOn = () => scene === 'wild' && story.s17 && hero.x > 3700 && hero.x < 5420 && hero.y > -60 && hero.y < 1800;
function kwvGround(cx, cy) { if (!KWV_GCV) kwvGroundBuild(); const n = chNight(), sx = Math.max(0, Math.floor(cx - KWV.x0)), sy = Math.max(0, Math.floor(cy - KWV.y0)), sw = Math.min(KWV_GCV.width - sx, W + 2), sh = Math.min(KWV_GCV.height - sy, H + 2);
  if (sw <= 0 || sh <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, -cx, -cy);
  if (n < .98) g.drawImage(KWV_GCV, sx, sy, sw, sh, KWV.x0 + sx, KWV.y0 + sy, sw, sh);
  if (n > .02) { g.globalAlpha = Math.min(1, n); g.drawImage(KWV_GCV.night, sx, sy, sw, sh, KWV.x0 + sx, KWV.y0 + sy, sw, sh); g.globalAlpha = 1; }
  g.restore(); }
const KWV_PX = new WeakMap();
const kwvSkinned = o => kwvIn(o.x, o.y) && (/^(wallh|wallv|wallvend|tower|gatearch|postern)$/.test(o.s) || (/^c_/.test(o.s) && o.I.b && o.I.b.length && o.I.r[2] > 60));
{ const wv = wlVisible; wlVisible = function (cx, cy) { const on = kwvOn(); if (on) try { kwvGround(cx, cy); } catch (e) { console.warn('kwv ground', e); } const vis = wv(cx, cy); if (!on) return vis;
    for (let i = 0; i < vis.length; i++) { const o = vis[i]; if (!o.I.g || !kwvSkinned(o)) continue; let q = KWV_PX.get(o); if (!q) { q = Object.create(o); q.I = Object.assign({}, o.I, {g: false}); KWV_PX.set(o, q); } vis[i] = q; }
    return vis; }; }
// ---- night: the lamp-pool rule. Lit glass, lamp posts, wall lanterns, the gate lamps and the hooks each lay a warm pool on the ground;
// everything between stays dark.
function kwvPools(n) { if (n < .3 || !kwvOn()) return; const k = Math.min(1, (n - .3) * 2), L = [];
  for (const o of WL_OBJ) { if (!kwvIn(o.x, o.y) || Math.abs(o.x - hero.x) > 300 || Math.abs(o.y - hero.y) > 200) continue;
    if (/^c_/.test(o.s) && o.I.b && o.I.b.length && o.I.r[2] > 60) { if (kwvLit(o)) { const A_ = kwvBuild(o); L.push([o.x, o.y + 10, 26, .6]); if (A_) for (const wx of A_.wins) L.push([o.x + wx, o.y + 9, 22, .5]); } }
    else if (o.s === 'lamppost') L.push([o.x, o.y + 2, 34, .5]);
    else if (o.s === 'wallh' && ((Math.abs(o.x * 7 + o.y * 3) >> 5) % 63) % 7 === 3) L.push([o.x, o.y + 6, 24, .4]);
    else if (o.s === 'gatearch') { L.push([o.x - 28, o.y + 8, 30, .5]); L.push([o.x + 27, o.y + 8, 30, .5]); } }
  if (typeof KW40 !== 'undefined') for (let i = 0; i < KW40.hooks.length; i += 2) { const [x, y] = KW40.hooks[i]; if (Math.abs(x - hero.x) < 300 && Math.abs(y - hero.y) < 200) L.push([x + 12, y + 4, 26, .35]); }
  g.save(); g.globalCompositeOperation = 'lighter';
  for (const [x, y, r, a] of L) { g.save(); g.translate(x, y); g.scale(1, .55); const gr = g.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, `rgba(255,170,80,${(a * k * .55).toFixed(3)})`); gr.addColorStop(.5, `rgba(230,120,50,${(a * k * .22).toFixed(3)})`); gr.addColorStop(1, 'rgba(200,90,40,0)'); g.fillStyle = gr; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }
  g.restore(); }
{ const vp = v15Pools; v15Pools = function (n, cx, cy) { vp(n, cx, cy); try { kwvPools(n); } catch (e) {} }; }
{ const nl = n18Lights; n18Lights = function () { const L = nl(); if (!story.s17 || chNight() < .45 || !kwvOn()) return L;
    for (const o of WL_OBJ) if (/^c_/.test(o.s) && kwvIn(o.x, o.y) && o.I.b && o.I.b.length && o.I.r[2] > 60 && kwvLit(o) && Math.abs(o.x - hero.x) < 400 && Math.abs(o.y - hero.y) < 300) L.push([o.x, o.y + 12, 46, .7]);
    return L; }; }
// ---- the Low Lanes' night rooms, redrawn in the house rules (n69's one lit doorway; rose plaster, plum slate, a curtained arch)
// r3 (A5): five different houses, not one clone. Three silhouettes (a steep gable, a two-storey eave, a low hipped cottage, a cross-gable),
// their own walls and roofs, door lamps in different glass and different pots; the curtained arch and the round window stay where the story looks.
const KWLOW3 = [{shape: 'gable', storeys: 1, wall: 'rose', roof: 'plum', lamp: '#ffb040', pot: 'topiary', ivy: 0},
  {shape: 'eave', storeys: 2, wall: 'plaster', roof: 'moss', lamp: '#9ad070', pot: 'flowers', ivy: 1, sh: '#3a5a4a'},
  {shape: 'eave', storeys: 1, wall: 'honey', roof: 'tile', lamp: '#f0a050', pot: 'tree', hip: 1, ivy: 1},
  {shape: 'gable', storeys: 2, wall: 'brick', roof: 'slate', lamp: '#e87aa8', pot: 'flowers', ivy: 0, sh: '#6a3a3a'},
  {shape: 'cross', storeys: 1, wall: 'stone', roof: 'moss', lamp: '#ffd870', pot: 'topiary', ivy: 1}];
for (let vi = 0; vi < 5; vi++) for (const lit of [true, false]) { const nm = (lit ? 'kwRoomLit' : 'kwRoomShut') + vi, V = KWLOW3[vi];
  const A_ = kwvMk(nm + 'V', 56, 84, 28, 80, S => kwvHouse3(S, {ax: 28, ay: 80, X0: -24, X1: 24, D: 28, shape: V.shape, storeys: V.storeys, wall: V.wall, roof: V.roof, hip: V.hip, sh: V.sh, seed: 5 + vi * 11, chim: vi % 2 ? .25 : .75, noDoor: 1, ivy: V.ivy,
    dec(S, G) { const {base} = G, ax = 28;
      for (let j = 0; j < 18; j++) for (let i = -6; i <= 6; i++) { const r = Math.hypot(i, Math.max(0, 6 - j) * 1.1); if (j < 6 && r > 6.4) continue; S.px(ax + i, base - 18 + j, Math.abs(i) === 6 || (j < 6 && r > 5.4) ? '#f2dcc8' : null); }
      for (let j = 1; j < 18; j++) for (let i = -5; i <= 5; i++) { const r = Math.hypot(i, Math.max(0, 6 - j) * 1.1); if (j < 6 && r > 5.2) continue;
        S.px(ax + i, base - 18 + j, lit ? (Math.abs(i) > 2 ? (i % 2 ? '#c03a30' : '#a8323a') : j < 8 ? '#ffd870' : '#ffb040') : (i % 3 === 0 ? '#4e3424' : '#6e4a2e')); }
      if (!lit) S.px(ax + 3, base - 9, KWP.brass[0]);
      S.rect(ax - 8, base, 17, 2, (i, j) => j ? '#6a6458' : '#c4b89c');
      for (let i = 0; i < 18; i++) S.px(ax - 9 + i, base - 22 + Math.round(Math.sin(i / 17 * Math.PI) * 2), i % 2 ? '#c03a30' : '#e85a48');
      S.ell(ax - 17, base - 20, 3.5, 3.5, (x, y) => (x === ax - 17 || y === base - 20) ? '#4a3226' : (x < ax - 17 && y < base - 20) ? KWG[2] : KWG[1]);
      for (let a = 0; a < 6.3; a += .3) S.px(ax - 17 + Math.round(Math.cos(a) * 4.3), base - 20 + Math.round(Math.sin(a) * 4.3), '#4a3226');
      if (lit) { S.rect(ax - 18, base - 22, 2, 3, '#fbf2d8'); S.px(ax - 17, base - 23, '#ffd870'); }
      S.rect(ax + 9, base - 21, 1, 2, KWP.iron[2]); S.rect(ax + 8, base - 19, 3, 4, (i, j) => j === 0 ? KWP.iron[1] : lit ? V.lamp : KWG[0]); if (lit) S.px(ax + 9, base - 17, '#fff4c0');
      if (V.pot === 'topiary') kwvTopiary(S, ax + 15, base + 1);
      else if (V.pot === 'tree') { S.rect(ax + 12, base - 5, 7, 5, (i, j) => j === 0 ? '#c8beac' : i < 2 ? '#aca290' : '#8e8474'); S.rect(ax + 15, base - 12, 1, 7, '#6e4a2e'); S.ell(ax + 15.5, base - 16, 5, 5, (px, py) => (px + py) % 4 === 0 ? KWP.leaf[3] : py < base - 18 ? KWP.leaf[0] : px < ax + 15 ? KWP.leaf[1] : KWP.leaf[2]); for (const [fx, fy] of [[-2, -18], [2, -15], [0, -13]]) S.px(ax + 15 + fx, base + fy, '#e8506a'); }
      else { S.rect(ax + 12, base - 4, 8, 4, (i, j) => j === 0 ? '#d4865a' : '#94502e'); for (let i = 0; i < 8; i++) { S.px(ax + 12 + i, base - 5, KWP.leaf[1 + (i % 2)]); if (i % 2 === 0) S.px(ax + 12 + i, base - 6 - (i % 4 === 0 ? 1 : 0), KWP.flower[(vi + i) % 6]); } }
      S.rect(ax - 21, base - 4, 4, 4, (i, j) => j === 0 ? '#d4865a' : '#94502e'); S.px(ax - 20, base - 6, KWP.flower[vi % 6]); S.px(ax - 19, base - 5, KWP.leaf[1]); }}), '#3a1e22');
  if (A_) ART40[nm] = Object.assign({}, A_, {sh: ['blob', 1, 0, 26, 3]}); }
window.__k40 = {KW40, E40, ev: s => eval(s)};
