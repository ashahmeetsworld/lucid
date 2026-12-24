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
    for (const [x, y] of KW40.hooks) P(lit ? 'kwHookPost' : 'kwHookEmpty', x, y, lit, 6, 48);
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
  const FLAG = C(['#b8ae98', '#b2a892', '#bdb39c', '#ada38c', '#b6ac96']), FLG = kwvRgb('#958a74'), KERB = C(['#e6dcc2', '#a49880', '#7e7462']);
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
    else if (m === 3 || m === 5) { col = kwvCob(x, y, m === 3 ? FLAG : APR, m === 3 ? FLG : AG, 1); if (col === (m === 3 ? FLG : AG) && kwvH(x >> 3, y >> 3, 34) < .22 && kwvH(x, y, 35) < .5) col = GARD[(x + y) & 1 ? 1 : 3]; }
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

// =====================================================================================================================
// v0.29 · EP 14 "LANTERN NIGHT" (k41.js). M5, Kindlewick. Funny and tender. Loads after k40 (the rebuilt town, ep 13).
//   At the bell the square turns into a theatre: the stall boards fold down into benches, low candles go out along every
//   street, and the lanterns climb down off their hooks to watch. A street troupe is one actor short (their stranger ran off
//   with a chandler's daughter) and hands the boy the part in an old play whose last page went in a fire: whoever plays the
//   stranger makes the ending up. He knocks, says his lines (one fluffed), makes up the ending, and bows. For the first time a
//   whole crowd looks at him. A sharp girl in the front row (blazer, ponytail, a wand; the future Controller, unnamed, does not
//   join) heckles every line. After, the lanterns get up and walk out through the cart gate towards the orchard, as every night.
//   The troupe: the light's been failing since the bees started dying.
// Hand-off in: S17().e40.done (ep 13). Hand-off out: S17().e41 = {done: 1, ...}; quest text leans to the orchard (ep 15).
// Reuses k25: lw25Draw (the walking lanterns' look, legs and all), LCOL25 colours; pauses lw25Step (the catch-a-lantern game)
//   and bells25Step while the episode runs.
// ALL world coordinates live in K41 (built from one anchor: the stage's front-centre foot, layout.md "Lantern Stage").
// =====================================================================================================================
const K41 = (() => { const sx = 4480, sy = 690;            // <-- the one nudge point at weld time (Candle Square, north side)
  const o = (dx, dy) => [sx + dx, sy + dy];
  return {sx, sy, drawStage: false,                          // drawStage: false if k40 paints its own Lantern Stage here
    clear: [0, 0, 0, 0],                          // old-town props hidden/unblocked here while this module owns the square (delete once k40 lands)
    stage: {x0: sx - 68, x1: sx + 68, y0: sy - 48, y1: sy},  // solid: the boards and the backdrop
    deck: {boy: o(0, -27), lead: o(-30, -29), king: o(32, -29), prompt: o(-84, 6)},
    wagon: o(124, -26),                                       // the troupe's wagon, parked behind the stage's east wing
    pre: {lead: o(96, -6), king: o(130, 4), prompt: o(150, -10)},
    benches: [[-62, 40], [0, 40], [62, 40], [-62, 66], [0, 66], [62, 66], [-62, 92], [62, 92]].map(([x, y]) => o(x, y)),
    girl: o(-34, 28), rng: o(110, 120), after: o(0, 18),
    hooks: [o(-62, -6), o(62, -6), o(-120, 30), o(-120, 100), o(110, 40), o(130, 100)],
    arrive: [o(-40, -150), o(30, -170), o(-90, -140), o(80, -160), o(0, -190), o(-150, -120), o(150, -130), o(60, -200)],
    exit: [o(140, 140), [4780, 790], [4980, 790], [5236, 772]],   // down Chandlers' Lane, through the yard, out the cart gate
    candles: (() => { const c = [];                          // low candles: the square's south and side edges, and down the three streets
      for (let x = -140; x <= 140; x += 20) c.push(o(x, 150)); for (let y = 10; y < 150; y += 22) { c.push(o(-150, y)); c.push(o(168, y)); }
      for (let x = 4790; x < 5200; x += 26) { c.push([x, 770]); c.push([x + 13, 806]); }    // Chandlers' Lane, east
      for (let y = 900; y < 1500; y += 30) { c.push([4462, y]); c.push([4494, y + 15]); }     // Main Street, south
      for (let x = 4280; x < 4460; x += 24) c.push([x, 820 + (x % 48 ? 0 : 6)]);           // the Low Lanes mouth, west
      return c; })()}; })();
const E41 = () => { const s = S17(); if (!s.e41 || typeof s.e41 !== 'object') s.e41 = {}; return s.e41; };
const on41 = () => !!story.s17 && !!(S17().e40 && S17().e40.done) && !E41().done;
const done41 = () => !!(story.s17 && S17().e41 && S17().e41.done);
const town41 = () => !!story.s17 && !!(S17().e40 && S17().e40.done);
const bell41 = () => hour >= 18.5 || hour < 4.5;            // after the bell: the town's night
const near41 = r => scene === 'wild' && Math.abs(hero.x - K41.sx) < (r || 520) && Math.abs(hero.y - K41.sy) < (r || 520);
// ---- art: the Lantern Stage (back + front, so actors stand on the boards), the troupe's wagon, the stall-board benches, hook-posts.
//      Painted here with the house mk rules (coloured outline, light top-left), after kwprops.js (kindlewick/), kept self-contained.
const GL41 = ['#fff4c0', '#ffd870', '#ffb040', '#e07a28', '#ffe6a0', '#f0a050'];
const ART41 = (() => { const out = {};
  const mk = (name, w, h, ax, ay, fn, opt = {}) => { const buf = new Array(w * h).fill(null);
    const S = {w, h,
      px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) buf[y * w + x] = c || null; },
      get(x, y) { return x >= 0 && y >= 0 && x < w && y < h ? buf[y * w + x] : null; },
      rect(x, y, ww, hh, c) { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) S.px(x + i, y + j, typeof c === 'function' ? c(i, j) : c); },
      poly(pts, c) { let a = 1e9, b = 1e9, e = -1e9, f = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); e = Math.max(e, x); f = Math.max(f, y); }
        for (let y = Math.floor(b); y <= f; y++) for (let x = Math.floor(a); x <= e; x++) if (inPoly(x + .5, y + .5, pts)) S.px(x, y, typeof c === 'function' ? c(x, y) : c); },
      ell(ex, ey, rx, ry, c) { for (let y = Math.floor(ey - ry); y <= ey + ry; y++) for (let x = Math.floor(ex - rx); x <= ex + rx; x++) if (((x + .5 - ex) / rx) ** 2 + ((y + .5 - ey) / ry) ** 2 <= 1) S.px(x, y, typeof c === 'function' ? c(x, y) : c); }};
    fn(S);
    if (opt.outline !== false) { const oc = opt.o || '#3a2a22', add = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!buf[y * w + x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const q = S.get(x + dx, y + dy); return q && q !== '#000001'; })) add.push(y * w + x);
      for (const i of add) buf[i] = oc; }
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x_ = cv.getContext('2d'); const glows = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c || c === '#000001') continue; x_.fillStyle = c; x_.fillRect(x, y, 1, 1); if (c === GL41[0] || c === GL41[1]) glows.push([x, y, c]); }
    out[name] = {cv, ax, ay, w, h, glows}; };
  const WD = ['#d4b07a', '#b08a5e', '#8e6844', '#6e4a2e', '#4e3424'], RD = ['#e85a48', '#c03a30', '#8a2a24'], CR = ['#fbf2d8', '#eedcae', '#d0b884'];
  const CU = ['#f4b080', '#d47a48', '#a85a34', '#7a3e26'], FE = ['#7a7a8a', '#5a5a68', '#3e3e4a', '#2a2a34'], BS = ['#f4d070', '#d8a040', '#a87428'], ST = ['#d8ccb0', '#b4a68c', '#8e8068', '#6a5c48'];
  const GN = ['#6aa080', '#3e7a5e', '#2a5a46', '#1c3e32'], GL = GL41;
  const flame = (S, x, y) => { S.px(x, y, GL[0]); S.px(x, y - 1, GL[1]); S.px(x, y + 1, GL[2]); };
  const post = (S, x, y, w, h) => S.rect(x, y, w, h, (i, j) => j === 0 ? WD[0] : i === 0 ? WD[1] : i === w - 1 ? WD[4] : WD[2]);
  const planks = (S, x, y, w, h, bw = 5) => S.rect(x, y, w, h, (i, j) => i % bw === 0 ? WD[3] : i % bw === 1 ? WD[1] : j > h * .6 ? WD[3] : WD[2]);
  try {
    // the stage, back half: frame, a painted night drop (moon, a far hill, an orchard in rows), drapes tied back, the boards' top
    mk('stageB', 144, 96, 72, 95, S => {
      post(S, 8, 4, 5, 46); post(S, 131, 4, 5, 46);
      S.rect(6, 1, 132, 6, (i, j) => j === 0 ? WD[0] : j === 5 ? WD[4] : (i % 14 === 7 && j === 2) ? BS[0] : WD[2]);
      S.rect(13, 7, 118, 42, (i, j) => j > 32 ? '#3a3858' : j > 20 ? '#2e2c4e' : '#262444');
      S.ell(94, 18, 5, 5, (x, y) => x < 93 ? '#fff4d8' : '#e8d8b0');
      S.poly([[13, 40], [40, 32], [70, 36], [100, 30], [131, 37], [131, 49], [13, 49]], '#3e3a5a');
      for (let x = 30; x < 120; x += 9) { const y = 40 - Math.round(Math.sin(x / 20) * 2); S.ell(x, y, 3, 2, '#4e4a6e'); S.px(x, y + 2, '#2e2c44'); }   // painted orchard rows
      for (const [x, y] of [[30, 12], [52, 10], [110, 14], [44, 20], [120, 22], [24, 24], [70, 14]]) S.px(x, y, '#c8c0e8');
      for (const [x, y] of [[48, 37], [76, 35], [108, 34]]) S.px(x, y, '#ffd870');
      const drape = (x0, w, dir) => S.rect(x0, 7, w, 42, (i, j) => { const tie = j > 21 && j < 24, k = dir > 0 ? i : w - 1 - i;
        if (j > 23 && k > w - 3 - ((j - 24) >> 2)) return null; if (j > 21 && k > w - 7) return tie ? BS[1] : null;
        if (tie) return BS[i % 2]; return k % 4 === 0 ? RD[0] : k % 4 === 3 ? RD[2] : '#a8323a'; });
      drape(13, 18, 1); drape(113, 18, -1);
      S.rect(13, 7, 118, 4, (i, j) => j === 3 && i % 6 > 2 ? null : j === 0 ? RD[0] : '#9a2a34');
      S.poly([[4, 74], [140, 74], [134, 49], [10, 49]], (x, y) => y === 49 ? WD[0] : (x + (y - 49) * 2) % 11 === 0 ? WD[2] : (y - 49) % 8 === 7 ? '#b08a5e' : '#c09868');
      for (let x = 58; x < 86; x += 5) S.rect(x, 56, 4, 1, WD[3]); S.rect(58, 56, 1, 8, WD[3]); S.rect(85, 56, 1, 8, WD[3]); S.rect(58, 63, 28, 1, WD[3]);   // the trap
    }, {o: '#2a1a14'});
    // the stage, front half: the lip, the skirt, the steps, and the footlights (drawn over the actors' feet)
    mk('stageF', 144, 96, 72, 95, S => {
      S.rect(4, 74, 136, 2, (i, j) => j ? WD[3] : WD[1]); planks(S, 4, 76, 136, 13, 6); S.rect(4, 88, 136, 1, WD[4]);
      for (const rx of [24, 72, 120]) { S.rect(rx, 80, 3, 3, BS[1]); S.px(rx, 80, BS[0]); }
      for (let k = 0; k < 3; k++) S.rect(6 - k * 2, 89 + k * 2, 18, 2, (i, j) => j === 0 ? ST[0] : ST[2]);
      for (let x = 14; x < 134; x += 10) { S.rect(x - 1, 71, 4, 3, (i, j) => j === 2 ? CU[3] : i === 0 ? CU[0] : CU[2]); S.rect(x + 1, 68, 1, 3, CR[0]); flame(S, x + 1, 66); }
    }, {o: '#2a1a14'});
    // the troupe's wagon: a painted box on wheels, a mask on the side, the back door a curtain with a lamp inside
    mk('wagon', 66, 54, 33, 52, S => {
      S.poly([[4, 10], [33, 2], [62, 10]], (x, y) => y < 5 ? '#8a3a4a' : (x + y) % 4 === 0 ? '#6a2a3a' : '#7a3242');
      S.rect(4, 10, 58, 30, (i, j) => j === 0 ? GN[0] : i === 0 ? GN[1] : i === 57 ? GN[3] : j > 24 ? GN[2] : GN[1]);
      for (let i = 0; i < 58; i += 6) S.rect(4 + i, 12, 1, 26, GN[2]);
      S.rect(4, 38, 58, 2, BS[2]); S.rect(4, 12, 58, 1, BS[0]);
      S.ell(20, 22, 6, 6, (x, y) => x < 19 ? '#f4ead0' : '#d8ccb0'); S.rect(17, 20, 2, 2, '#2a1a20'); S.rect(22, 20, 2, 2, '#2a1a20'); S.rect(18, 25, 5, 1, '#8a2a34'); S.px(17, 24, '#8a2a34'); S.px(23, 24, '#8a2a34');   // the mask, smiling
      S.rect(38, 16, 16, 22, (i, j) => j > 16 ? GL[1] : i > 9 ? GL[0] : GL[1]); S.rect(38, 15, 16, 1, BS[1]);
      S.rect(38, 16, 9, 22, (i, j) => i > 7 - (j > 10 ? 2 : 0) ? null : i % 3 === 0 ? RD[0] : i % 3 === 2 ? RD[2] : '#a8323a');
      for (const wx of [14, 52]) { S.ell(wx, 44, 8, 8, (x, y) => Math.hypot(x - wx, y - 44) < 6 ? (Math.abs(x - wx) < 1 || Math.abs(y - 44) < 1 ? WD[1] : null) : WD[3]); S.ell(wx, 44, 2, 2, WD[1]); }
      S.rect(56, 34, 6, 3, WD[2]); S.rect(0, 30, 6, 2, WD[3]);
    }, {o: '#2a1418'});
    // a stall board, folded down off its trestles into a bench (the awning rolled under)
    mk('bench', 44, 14, 22, 13, S => {
      S.rect(1, 3, 42, 3, (i, j) => j === 0 ? WD[0] : WD[1]); S.rect(1, 6, 42, 2, WD[3]);
      for (const lx of [4, 37]) S.rect(lx, 8, 3, 5, (i) => i ? WD[3] : WD[2]);
      S.rect(10, 8, 24, 2, (i) => (i >> 2) % 2 ? '#b04a20' : '#d8c49a');
    }, {o: '#3e2418'});
    // the hook-post (iron crook and drip cup), lit or empty
    const hook = (S, lit) => { S.rect(2, 44, 9, 5, (i, j) => j === 0 ? ST[0] : i === 0 ? ST[1] : i === 8 ? ST[3] : ST[2]); S.rect(5, 10, 3, 34, (i) => FE[i]);
      S.rect(4, 26, 5, 2, (i, j) => j ? BS[2] : BS[0]);
      for (const [x, y] of [[6, 9], [6, 8], [6, 7], [6, 6], [6, 5], [7, 4], [7, 3], [8, 2], [9, 2], [10, 2], [11, 2], [12, 3], [13, 3], [14, 4], [14, 5], [14, 6]]) { S.px(x, y, FE[1]); S.px(x + (y > 4 ? 1 : 0), y + (y <= 4 ? 1 : 0), FE[2]); }
      if (!lit) { S.px(14, 7, FE[2]); S.px(15, 8, FE[1]); return; }
      S.rect(11, 9, 7, 2, (i, j) => j === 0 ? FE[0] : FE[2]); S.rect(11, 11, 7, 8, (i, j) => (i === 0 || i === 6) ? FE[2] : j < 3 ? GL[0] : GL[1]); S.rect(11, 19, 7, 1, FE[2]); };
    mk('hookLit', 20, 50, 6, 48, S => hook(S, true), {o: '#22222c'});
    mk('hookEmpty', 20, 50, 6, 48, S => hook(S, false), {o: '#22222c'});
  } catch (e) { console.warn('k41 art', e); }
  return out; })();
function spr41(k, x, y) { const S = ART41[k]; if (S) g.drawImage(S.cv, Math.round(x - S.ax), Math.round(y - S.ay)); }
function glows41(k, x, y, a, every) { const S = ART41[k]; if (!S || a <= 0) return; const ox = Math.round(x - S.ax), oy = Math.round(y - S.ay); let i = 0;
  for (const [gx, gy, c] of S.glows) { g.fillStyle = c; g.fillRect(ox + gx, oy + gy, 1, 1); if (c === GL41[0] && (i++ % (every || 1)) === 0) { g.save(); glow(ox + gx, oy + gy, 14, 'rgba(255,190,110,A)', .22 * a); g.restore(); } } }
// ---- the looks: folk41 (gen_folk41.py from folk1/folk2 rows + recolours + props), through the folk3 sheet trick ------------------
//   row 0 the troupe lead: grey hair, glasses, crimson coat with gold frogging, plum hat with a cream feather
//   row 1 the big actor (plays the King): gold robe, a paper crown with red jewels, an ermine-ish hem
//   row 2 the prompter: ginger, teal smock with ink on it, the script held up like a shield
//   row 3 the girl in the front row: blonde ponytail and black bow, navy blazer, white shirt, red skirt, a wand with a spark
const FOLK41_B64 = 'iVBORw0KGgoAAAANSUhEUgAAADAAAAB8CAYAAAAvmDOQAAAO9ElEQVR4nO2ce3QUVZrAf51AAnl2OkDSmQDmITTPQAiBUVBQd5x1lHUcGHX3iKDusB6WHXbOmVFGV8+4w/gcD8OIIkcRwnp0JjoDwy6rK4IQEJRgDAJ5SBICeT86nUcnpEmo/aOoSlVXVXdVpzOuZ/nO6dNV36363e/77rNu3W4Io/Q0HRd6mo4L4WQG40eEEw7gmr4qXMi/Hv+biLwko4xuSne4TBlUfnZHSFEJF9/QAYDbJuQxc9KUgBn885JXAKhzl9vMGBRufkAHAE5fqLRqlyUZLj9sjfibElWxpDtcgpliNZLTFyrZ31JsWNwjwdetQv/Xq41SNJEy2zsYSbDGHG6+pgT6+gfYuu3fOXyk2BK4pqaWY0VfBr0u3PxvfSMO6sCdqV3yt/TxTxuODJdvOA5IN6/bdxyAD4FjLzwq6n7xmqx74faFALxRE5rhYecnx2YLhW+/I7QfelWYsmCWILRWCuOTr5fPpyyYJbQfelWlO1XwtHDn95cLybHZQRtouPm6VWjnrvflY/fZ/SZdNy/h5Ot2eXmTHxI+LMijo7SBO97eI+ulIv7u1SIG2PcPf0dVXydPvOqluHa7qfmQEf+953/Od2w91AtxLH/sRVP8gHOhpJw0juWIRh+oS+JAnajf+C+/5Jb0DgDqa5uhz4zZgfn1QhwV9aPhO+K3FKxgfMOI5U1+SAD4sCDP8ObK4jLWbfYCmI6+Ed/b3aNKj42PM8UPmOkGR4Lgio/HGXWdbnppVwXuyz6edXdZnkor+T9rG0vN2e2qtIzpD/F4nCco33Ac2OBIEJYmz1IZf0vmVG7JnCqf5yRMxRUfzwZHguXpgR5fKTVnt/Ncjz0oX9eBDY4E4R+zl9LoOw9A7uvjyX19PDbEIpPOJbHqhD+/Yu9MfFUvy+m+qpfxVb3MO2kpQfmGjbiouZjy7m6cyTD1rtPUnN2Od5uYFoW6iF3x8YDYx7d7z5mqTkr+F2taub+hGXhITn8nLUWuooH4puZCehGq2DuT53rsZm4PKrmvj6di70zeSUuhedFNVOydqSrhQBL0kRKGSkCSqKyfKUogNKOV8sWaVkBsYweqK2CN+Xt1HYjAxuKUPMq7DwJDJTD1rtPyecXemfx2+QG29U+g3S0Vq7nJnT9fivaBNRWq84PLvwrKN6yvTzgShV1XrmNVZK2s67gshts5Jpq8xGkccZ9hy6VxmK33I8E3bAMb3Z02gOmxWYyJjKD/yhX2RGSzJyKbzDEZFHeWMSYy9MeJcPG/9Q80hkXjGJspxI5S9wTeAbGxKfXegVbcfdWWq1C4+Ia9UGRMJN7eVo0OUOlDMf6vwb8m1+SaBBFnXMaIvdCwIoYtXFoCrHOX2/SOu0gg1tdKZFQ0UpqVjIPxB339MjsQX3cgS3e4hMriu1XHg75++biLBBLoourUvQBUFt9tac1Tj++fV2RUNJI+EN9wGVy62axMydttuhTCyVeVQLrDJfh7em7lEayc6zFGkm9TJkyZPBqAytrLhBIhACVDGbGR4stTiTp3uW3QJ/YskVHRnPrgiA4msAz6+in7uh+Axp4aVXGHg69kSHw5E2dchpDguARAl3sMsfZeS/CW3snE+lpRMpROjBRfNZm7POYOnOOy6XJvo9uWD0DBI6msfKOJgkdS5etWvtGkShOlWcPwFz2+edHna2ajjW3nZOMA8pbMpYAS8pbMla8poEROe31QPF75SrOGoSf+aeYDpM9Q1VNpdHVO+zEfvTRZ1s+850VO/+nnKoikq68VDV+0/r+J9Q1Ng/3bgD//2TvdgBiE4k/UASr+ZChARR9LASrV5au6UUl5ruqgxmuz0thTY9Mz3t+pvCVzZaNXbVYvsectmSvrMrPTyMxOM+RrRuLIqGjyE7MA6ChtANBEX6mL8QzS2OgmPzFLNfQHklADpBeYgM/ESTlpGt3yB4+qznvtkZaMGE6A9AZITSO+OvgI964Sz/+wY7Eq/b2dN8rHlcVl/NsrbQCUd5ZYntAZBUiZR689MrT3A+kOl/D4+g7mJjnInmjXvaaosYGm1ks8tykJMD8jldgA99/8tOF1Dtuf2fLJKQCe25SkyzeczD2+voMVszNV+glpYtG3NFTJunMXPbhmrwMg54ebLTthJkCSk3p8TRWSwGuX5vLpl+cN4UopP/V7Pq5pBiaYsd10gBY70zg34GHLnie5Y4q2ukGARvzpl+cp6XAHNKSosYGSDjcf1zQbZmBk/NqluZy76DF1TyCxtDKnrDrDFSsBCiSWHJiQlhVWJ/zFiH1rRgr7Kht00wxX5m7ISafkE7X3ygykBrbxhRhxAFvVgNk2YCSBAuSwj9bV6zogdoti96Wsp42jxCmwcyCGxRPFBgbi9HbbDmvGWwuQACQFh6Y7XILH0yC8Oin070AP9yPB1+yZ+2WcqQAaym96jAe0keAbbjn7p9Wt2BPVNczTOQCg0ns6B9j61tByuNktZ+HiG2bmTM4Q1q5Sv5PasiMBAKV+61vjQ9r0OtL8a3JNrsm3REy37pgMh+4A1VvjDksPESo/aOYS2P3APKLHxtDfJ04npGPHrpOmMhopvmGmSrAZcew6admJmAyHMFy+7nTaPyrRyUOrZprz5FSix8bgfmCeYTUIZPxw+UG32/T39UJfr/F5u3bpz4zxofKle6XS0DgQk+EQdn7PTl17H45dJ/H+ZLH/JRqJ3VbEp7ddZ8mJnd+zW+IDeNcsZuCSOH1P3HlC6K1x2zR1SumAWXniZL/swA37zwdsC6HyATofnK/SJ+48EfyRcvX1Lvlb+vinbZwXzQ37zwc1PlTZOE+7ZJm48wRg0Abuj7bz3gxx13jX/DlkRDnpmj9HTs+IcsppqZftAAyePUxkn7k2fH+0HZtHjGrhjTez4ughCm+8WU5fcfSQKg0gYqyNxJ0neOlv5pGdNRk4QW+N22bYiHMVBj9c8BElivPc+XOYu+5FSubPIfN6aW3nsCnjJZEMzp0/h0K//AoV+RR4xaq2qkHkb//w6rJ/hOpLLZH7a/XUYZXc+XNkox8u+EiTJukyr89UBEmUnr56+VjjQG+N25aSL3rpqxYfLEp+r109lnTJ/WO5WFNHSv5k0/U/nAEK2IijMhM0uhve36U6b4+2tnV9OAHSE902cGHHF7ZFIAAcWX6fKu3THz0gH5efqeSRsi/keyx5gnGAlHkoA9Rb47adzfiTMH3sPbIuYKZOe44g5GcSFROvm97X0cao0noaPaWWjZ/8o9UCwLR7bje8xtPYSOMxcX2q9v23bKAdiY0f6u05wuglOQDEZl3dhH2T2HOcfOuPKr3nzf8JyQkpQEmzsgHwVjWr0iV+2W9fNL/pL93hEi42BXmL/rcLmZi6CNfqlwAoB3gTwYwTpvig4gOCkRO6bcDbpb+QGkxiMhyCmZ4oFL7TniN0Jl3U9HQBe6FfP7ObXz+zW3McLgkHP+B0+smn7tY9VkpXW5vlTMPJH3YJfP2rzQA0ekptVidyVvhGors2Wl75x6CZu6b8mPjVdwGBe4mR5g/r98QDedPo+vqQpSl0uPlGL7qBobHA19vNYH8/o0rFSZSkC0XCzTdsxGMmJQmDWRMZ7BTfotgiIuhIuABAQudE+borg6FtHw0X39CBuEn5dFUd1egAlf7ShY6QnsBGmn9Nrsn/Fwm5gWSNSxKq2jpsqeMmqbqJprYLYW10wfgh/Yopa1yS8OhPZ5A1LkkAmO1axGzXotCtNMhDOg7EDxotJUiSR386g9d+dwYAL+qntXCUgBSg1353JijfcByQDH+3cJkm7XRZE+8WLuPQkSrZkf4rKSEb669TBkgy2NT2e+mi6Ihm3i1cRqIvhgqP+jGvrd2rOp85LZVDR6r4+6XiT8vzl30A6L/wVv7QIViAJK7kSNHuB3X5cgmkO1zCxc9XAZC98HkAjfF6crpsaPm7uvw8ABc/X8XE/B2C/+51BV+QA9SiH6DTZU0kJ8fKJW3EV+1ez174vBwVpWHBJDk5VnWevfB56tzqKYCSL4nVAOnx5V4oa1ySsGnLUjZtWcp9K/5i2ng92bRlqaZuK/mSYW3tXs1HT/wDpORrutGpdnVjTGudJH9LH/+0YAyzaWZFydD0QlKxSsaJm7Px25yNnOZwpgPQ2NKhYeiJf1pa6yQaxl9QBaNh/AVVWiCG7EBVW4dt/dqDAsCa6XepDF67ZS+fKc7zlsxlwYpn+GzJXL46fgWAcYoF5PVrD1LVpm4D/vy01miZFShARR9fVc7W56uqkKTcfeYzjddWxN94Pb1y9/raLXtV1+UtmSvr/Hev+3M0baD/SgrTp4rRkTZnf1b4lMYYSSdtzlZKsOfe4QZIybe8e32D4p9tYGj3ev6yD7jvF+UAFFSXGToRaoCM+BoH6tzltg/KfTy2YSuPbdiqAT979V9nQNy9vnnrnyncc0jWFVSXsTQxsBOSWAnQ911RuvyAu9ejE2cwPmMqsbF23Wuam6roa2ujv1Mc7qXfQhZUl7Eyc1rAzX8RseI+6ZL/+IGhg7c/WU3L+TIArnirdPmGGUQnzuC6mQtU+j+8+RMA7n146BdKXq+H/3pa7EpzfiiuokWNAd+lwBsA9QLkz5cC9PmOWw35miokgacvuA2v16PJ+PhNd2p0P/hVHdOWv21p670UIP/SVfJTUrMYnzGVacvf5rvrjumyDBtxa8tFWmsqNPqFh/9TPm5uqqK1poLqrw5hd2aS7nAJwaIfLEBKvp748y0/kemVQChiFCAlXwpQILHsQKAIman7ofAzZ92Mp7Fal6/7RHZ54BIDl30avbLxSg2M7gO0iCOjEKe/wdy0PPKvhXR3deimxcelIvS3a/S6i7vpIOSWnyB21Gjy6odeczZ2ewBwxtuZEJ9IS1IfT11dg21pPWqLcrgEM9G/taeIBW2dnL5Uxh1dUUMJio28pQ211PfU8pfLvdR9eUZln5KlW4Xq3OW2fYMOACbEJ8rG1/eI0AnxibR0d+reF8x4if10XZ2sa+nupLShln2Vh9lXKe6JcMbbyXPmyPdIH3/eN/LnMOHcC23Y1S2+0oI9Kkql9/jEdqHUe3w+iiImWDIqnHzDZZWuAe1/T+nprBofbv7/ApPGkghbiI6/AAAAAElFTkSuQmCC';
const FOLKIMG41 = new Image(); FOLKIMG41.src = 'data:image/png;base64,' + FOLK41_B64;
{ const df = drawFolk; drawFolk = function (f, a, b, t) {
    if (!f.sheet41) return df(f, a, b, t);
    const keep = {}, F2 = A.folk2; for (const k in FOLKIMG2) keep[k] = FOLKIMG2[k];
    for (const k in FOLKIMG2) FOLKIMG2[k] = FOLKIMG41; A.folk2 = A.folk3 || F2; const s2 = f.sheet2; f.sheet2 = true;
    const ga = g.globalAlpha; if (f.pale != null) g.globalAlpha = ga * f.pale;
    try { return df(f, a, b, t); } finally { g.globalAlpha = ga; f.sheet2 = s2; A.folk2 = F2; for (const k in keep) FOLKIMG2[k] = keep[k]; } }; }
Object.assign(ROLES, {lead41: 'Troupe lead', king41: 'Actor', prompt41: 'Prompter', girl41: 'Front row'});
const troupe41 = () => town41() && bell41();
const lead41 = npc17('lead41', 'wild', K41.pre.lead[0], K41.pre.lead[1], 0, true, troupe41, f => leadTalk41(f), {face: -1});
const king41 = npc17('king41', 'wild', K41.pre.king[0], K41.pre.king[1], 1, true, troupe41, f => kingTalk41(f), {face: -1});
const prompt41 = npc17('prompt41', 'wild', K41.pre.prompt[0], K41.pre.prompt[1], 2, true, troupe41, f => promptTalk41(f), {face: -1});
const girl41 = npc17('girl41', 'wild', K41.girl[0], K41.girl[1], 3, true, () => on41() && !!E41().stage && !E41().girlGone, f => {}, {face: 1, label: ''});
for (const f of [lead41, king41, prompt41, girl41]) { f.sheet41 = true; SPK[f.id] = () => [f.x, f.y, f.y - 31]; }
{ const i = INTERACT.wild.findIndex(q => q.label === '' && q.when === girl41.when); if (i >= 0) INTERACT.wild.splice(i, 1); }   // she isn't one to be talked to tonight
const put41 = (f, p) => { f.x = f.hx = p[0]; f.y = p[1]; };
// ---- the walking lanterns (k25's look) -------------------------------------------------------------------------------------------
const LW41 = {list: [], hooks: K41.hooks.map(() => true), glow: 0, cheer: 0};
const SEATS41 = (() => { const s = []; K41.benches.forEach(([bx, by], i) => { for (const dx of [-13, 0, 13]) s.push([bx + dx, by + 1, 6, i]); }); return s; })();
function lw41Gather() { LW41.list.length = 0; const seats = SEATS41.filter(([x, y]) => Math.hypot(x - K41.girl[0], y - K41.girl[1]) > 14); let k = 0;
  const take = () => seats[(k++ * 7) % seats.length];
  K41.hooks.forEach(([hx, hy], i) => { const [tx, ty, lift] = take(); LW41.list.push({x: hx + 14, y: hy - 30, tx, ty, lift, c: LCOL25[i % 5], t: i * .7, hop: 0, st: 'hook', dl: .4 + i * .55, hook: i, a: 1}); });
  K41.arrive.forEach(([ax, ay], i) => { const [tx, ty, lift] = take(); LW41.list.push({x: ax, y: ay, tx, ty, lift, c: LCOL25[(i + 2) % 5], t: i, hop: 0, st: 'go', dl: 1 + i * .45, hook: -1, a: 1}); });
  for (const [x, y] of [K41.after.map((v, j) => v + (j ? 70 : -130)), K41.after.map((v, j) => v + (j ? 80 : 140))]) LW41.list.push({x: x, y: y + 200, tx: x, ty: y, lift: 0, c: LCOL25[4], t: 0, hop: 0, st: 'go', dl: 3, hook: -1, a: 1}); }
function lw41Leave() { LW41.list.forEach((L, i) => { L.st = 'out'; L.dl = i * .35; L.wp = 0; L.lift = 0; }); }
function lw41Step(dt) { LW41.glow = Math.max(0, LW41.glow - dt * .25); LW41.cheer = Math.max(0, LW41.cheer - dt);
  for (const L of LW41.list) { L.t += dt; if (L.dl > 0) { L.dl -= dt; L.hop = L.st === 'sit' ? Math.abs(Math.sin(L.t * 2)) * .6 : 0; continue; }
    if (L.st === 'hook') { L.y += 60 * dt; if (L.y >= K41.hooks[L.hook][1] + 2) { L.y = K41.hooks[L.hook][1] + 2; L.st = 'go'; } LW41.hooks[L.hook] = false; continue; }
    let tx = L.tx, ty = L.ty; if (L.st === 'out') { const P = K41.exit[L.wp]; if (!P) { L.a = Math.max(0, L.a - dt * 1.2); if (!L.a) L.st = 'gone'; continue; } tx = P[0]; ty = P[1]; }
    if (L.st === 'sit') { L.hop = LW41.cheer > 0 ? Math.abs(Math.sin(L.t * 9 + L.tx)) * 5 : Math.abs(Math.sin(L.t * 1.6 + L.tx)) * .8; continue; }
    if (L.st === 'gone') continue;
    const dx = tx - L.x, dy = ty - L.y, d = Math.hypot(dx, dy), sp = L.st === 'out' ? 40 : 46; L.hop = Math.abs(Math.sin(L.t * 7)) * 3;
    if (d < 2) { if (L.st === 'out') L.wp++; else { L.st = 'sit'; L.x = tx; L.y = ty; } continue; }
    L.x += dx / d * Math.min(d, sp * dt); L.y += dy / d * Math.min(d, sp * dt); } }
function lw41Draw(L) { if (L.st === 'gone' || L.a <= 0) return; const lift = L.st === 'sit' ? L.lift : 0; g.save(); g.globalAlpha *= L.a;
  lw25Draw({x: L.x, y: L.y - lift, hop: L.hop, c: L.c}); if (LW41.glow > 0) glow(Math.round(L.x), Math.round(L.y - lift - 5), 16, 'rgba(255,210,140,A)', .3 * LW41.glow); g.restore(); }
// ---- the episode ---------------------------------------------------------------------------------------------------------------
// seq41: lines arrays (say2), {ch, o:[{t, then}]} (choose17), {fn} (do it), {wait} (a beat), in order
function seq41(steps, done) { let i = 0; const next = () => { if (i >= steps.length) return done && done(); const s = steps[i++];
    if (Array.isArray(s) && typeof s[0] === 'string') { const ls = [s]; while (Array.isArray(steps[i]) && typeof steps[i][0] === 'string') ls.push(steps[i++]); return say2(ls, next); }   // single lines in a row: one talk
    if (Array.isArray(s)) return say2(s, next);
    if (s.ch !== undefined) return choose17(s.ch, s.o, o => { const th = typeof o.then === 'function' ? o.then() : o.then; if (th && th.length) seq41(th, next); else next(); });
    if (s.wait) return runCut([{at: 0, fn: () => {}}, {at: s.wait, fn: next}]);
    if (s.fn) { s.fn(); return next(); } next(); };
  next(); }
const brighten41 = (k = 1) => { LW41.glow = Math.min(1.4, LW41.glow + k); };
function leadTalk41(f) { const e = E41();
  if (done41()) return say2([['lead41', ['Same time tomorrow. Different ending.', 'Wax is dear this year. We do the second act by one candle now.', 'You were a bit much. That\'s the job.'][f.line++ % 3]]]);
  if (e.stage) return;
  const ask = () => seq41([{ch: '', o: [{t: 'Take the coat', then: () => { e.yes = 1; return [{fn: () => play41()}]; }},
    {t: 'Not tonight', then: [['lead41', 'The coat\'s on the hook. It\'s not going anywhere. Neither are we.'], ['ranger', 'Your ears have gone red.']]}]}]);
  if (e.met) return say2([['lead41', 'Still four lines. Still no ending.']], ask);
  e.met = 1;
  seq41([[['lead41', 'You. Yes, you, with the face. Can you stand still and say words out loud?'], ['boy', 'Some words.'],
    ['lead41', 'Our stranger ran off with a chandler\'s daughter. Ten minutes to curtain.'], ['king41', 'It was a lovely exit. I\'ll give him that.'],
    ['lead41', 'It\'s four lines. You knock, you come in, you say who you are, and you say the last thing.'], ['prompt41', 'Nobody knows the last thing.'],
    ['lead41', 'Nobody knows the last thing. It\'s an old play. The last page went in a fire before any of us were born.'],
    ['lead41', 'So whoever plays the stranger makes it up. A different ending every night. The crowd loves it.'], ['king41', 'The crowd\'s mostly lanterns.'],
    ['lead41', 'The crowd loves it.'], ['boy', 'She holds out a coat. It\'s been patched so many times it\'s mostly patches.'],
    ['ranger', 'Don\'t look at me. I\'m not wearing a hat with a feather in it.']]], ask); }
function kingTalk41(f) { if (done41()) return say2([['king41', ['I was the stranger once. Then I put on a bit of weight and got promoted.', 'Thinner every week, the crowd. Like the candles.'][f.line++ % 2]]]);
  if (E41().stage) return; say2([['king41', ['I\'m the King. I die in act two. Beautifully.', 'Don\'t mind her. She\'s been running this troupe since the moon was painted on.'][f.line++ % 2]]]); }
function promptTalk41(f) { if (done41()) return say2([['prompt41', ['I know every line in it. Except the last one. Nobody does.', 'They used to come back brighter. The lanterns.'][f.line++ % 2]]]);
  if (E41().stage) return; say2([['prompt41', ['(Reading.) Knock knock. No. Just knock. There\'s no "knock knock" in it.', 'I sit on the steps with the book. If it all goes quiet, that\'s me, breathing.'][f.line++ % 2]]]); }
function place41() { const e = E41(); put41(lead41, K41.deck.lead); put41(king41, K41.deck.king); put41(prompt41, K41.deck.prompt); lead41.face = 1; king41.face = -1; prompt41.face = 1;
  hero.x = K41.deck.boy[0]; hero.y = K41.deck.boy[1]; hero.dir = 0; const p = party.find(q => q.id === 'ranger'); if (p) { p.x = K41.rng[0]; p.y = K41.rng[1]; p.dir = 0; p.vx = p.vy = 0; } }
function play41() { const e = E41();
  card32('They put you in a coat made for someone taller and braver. It smells of smoke and other people\'s nerves.',
    () => { hour = Math.max(hour, 20.4); e.stage = 1; lw41Gather(); place41(); }, () => seq41([
    [['ranger', '(From somewhere down the back.) I\'ll be down here. Pretending I don\'t know you.']],
    {fn: () => say('Up on the field, the lanterns are climbing down from their hooks. One by one, they come.', 3.4)}, {wait: 4.2},
    [['boy', 'They hop in between the benches and sit, all facing the boards. Facing you.'], ['boy', 'You\'ve never had this many things look at you at once. Your knees have opinions about it.'],
     ['girl41', 'Oh no. They\'ve got a kid doing it.'], ['girl41', 'He\'s wearing a curtain.'],
     ['lead41', '(Grand, to the lanterns.) Wind at the shutters, and the wax burnt low!'], ['lead41', 'Who knocks at the door of the last lit house?'],
     ['prompt41', '(A hiss from the wings.) Knock. You knock first.']],
    {ch: 'Knock.', o: [
      {t: 'Knock on the painted door', then: [['boy', 'Three knocks on the painted door. It wobbles. The whole sky wobbles with it.'], ['girl41', 'The moon\'s coming off.']]},
      {t: 'Knock on the Queen', then: [['boy', 'You knock on the Queen. Three times, on the shoulder. She takes it like a professional.'], ['lead41', '...Enter.'], ['girl41', 'Ten out of ten. Do it again.']]},
      {t: 'Say "knock knock"', then: [{fn: () => brighten41(.6)}, ['lead41', '(Without blinking.) Who\'s there?'], ['boy', '...'], ['girl41', 'Go on. Who\'s there? We\'re all dying to know.'], ['boy', 'The lanterns rock on their little legs. It takes you a second to work out they\'re laughing.']]}]},
    [['lead41', 'Speak, stranger! Who are you, to come so far in the dark?']],
    {ch: '"A traveller, Majesty. I have walked a long way."', o: [
      {t: 'Say it to the back row', then: [{fn: () => brighten41(1)}, ['boy', '"A TRAVELLER, MAJESTY." It goes all the way to the town wall and comes back.'], ['girl41', 'They got that one up on the fells.'], ['boy', 'Every lantern in the square brightens a notch. The back of your neck goes hot.']]},
      {t: 'Say it to your boots', then: [['boy', '"A traveller. Majesty. I have walked a long way." You tell it to your boots. Your boots believe you.'], ['girl41', 'Louder! The lanterns can\'t lip-read!'], ['king41', '(Out of the side of his mouth.) They don\'t bite. Mostly they don\'t.']]}]},
    [['king41', '(As the Old King, enormous.) And what do you carry, traveller, that the dark wants so badly?'], ['prompt41', '(From the wings.) I carry the light from over the hills.']],
    {ch: 'Your line.', o: [
      {t: '"I carry the light from over the hills."', then: [['girl41', '...Fine. That one was fine.'], ['boy', 'She looks annoyed about it.']]},
      {t: '"I carry the hills from over the light."', then: [{fn: () => brighten41(.7)}, ['king41', '(Without missing a beat.) Heavy things, hills. Set them down, lad. Set them down.'], ['girl41', 'The hills from over the light. Somebody write that down.']]},
      {t: '"I carry..."', then: [['boy', 'The line\'s gone. There\'s nothing behind your eyes but footlights.'], ['boy', 'Everyone is looking. Every single light.'], ['prompt41', '(Much louder.) THE LIGHT. FROM OVER. THE HILLS.'], ['boy', '"...The light from over the hills."'], ['girl41', 'Give the one with the book a hand, everybody.']]}]},
    [['lead41', 'Then stay, stranger, and tell us. When the wax is gone and the last wick drowns...'], ['lead41', 'What did the stranger say?'],
     ['boy', 'She stops. That\'s the last page. Everybody\'s waiting. Even the moon on the backdrop looks like it\'s waiting.'], ['girl41', 'Go on, then. Make it up. Everyone else does.']],
    {ch: 'The last thing.', o: [
      {t: '"I\'ll stay till it\'s lit again."', then: [['boy', '"I\'ll stay till it\'s lit again."'], ['lead41', '(Very quietly. Not the Queen.) ...That\'s a good one.']]},
      {t: '"I\'ll carry it home with me."', then: [['boy', '"I\'ll carry it home with me."'], ['king41', '(Softly.) Home. Hm.']]},
      {t: 'Say nothing. Look at them.', then: [['boy', 'You don\'t say anything. You look at them: a square full of little lights. They look back.'], ['boy', 'It\'s the longest anyone\'s ever looked at you. You don\'t hide.']]}]},
    {fn: () => brighten41(1.2)},
    [['boy', 'For one breath nobody moves. Not the troupe, not the lanterns. Not her.'], ['girl41', '...Wrong ending.'], ['boy', 'She says it quieter than the rest.'],
     ['boy', 'The Queen takes one of your hands. The King takes the other.']],
    {ch: '', o: [{t: 'Bow', then: [{fn: () => { LW41.cheer = 3; brighten41(1); }}, ['boy', 'You bow. The lanterns jump up and down on the benches, clattering like a box of cups.']]},
      {t: 'Bow lower', then: [{fn: () => { LW41.cheer = 4; brighten41(1.3); }}, ['boy', 'Too low. The coat goes over your head. They love it. They jump up and down on the benches, clattering like a box of cups.']]}]},
    [['girl41', 'Bow like that again and they\'ll make you King.'], ['boy', 'She flicks the stick in her hand at the footlights on her way out. A spark jumps off it, small and blue.'],
     ['boy', 'Then she\'s gone, off into the lanes, like she\'s late for something nobody else knows about.']],
    {fn: () => after41()}])); }
function after41() { const e = E41(); e.girlGone = 1; e.stage = 0; hero.x = K41.after[0]; hero.y = K41.after[1]; hero.dir = 0;
  put41(lead41, [K41.sx - 26, K41.sy + 16]); put41(king41, [K41.sx + 26, K41.sy + 18]); put41(prompt41, [K41.sx - 52, K41.sy + 22]);
  lead41.face = 1; king41.face = -1; prompt41.face = 1;
  const p = party.find(q => q.id === 'ranger'); if (p) { p.x = K41.sx + 54; p.y = K41.sy + 30; p.dir = 0; }
  runCut([{at: 0, fn: () => { lw41Leave(); say('Then the lanterns get up, all at once, the way birds do. They don\'t go back to their hooks.', 3.6); }},
    {at: 4.6, fn: () => seq41([
      [['boy', 'They file out of the square in a long wobbling line, east, down the lane towards the cart gate.'],
       ['lead41', 'Every night. Show\'s over, off they go. Out the cart gate and up to the orchard.'], ['prompt41', 'They used to come back brighter.'],
       ['king41', 'They used to come back. All of them.'], ['lead41', 'The light\'s been failing since the bees started dying. Thin wax. The wicks drown in it.'],
       ['lead41', 'Fewer every week, out there. Fewer every week, on the benches.'],
       ['ranger', 'Saw you up there.'], ['boy', 'Everyone saw me up there.'], ['ranger', 'Yeah. That\'s what I meant.'], ['ranger', '(He hands you back the coat you dropped. He takes his time about it.)']],
      {fn: () => { e.done = 1; e.lit = 1; questSync(); saveGame('e41'); }}])}]); }
// ---- the square's collision: the boards, the wagon, the benches (at night), the hook-posts; old props cleared in K41.clear --------
const IN41 = (x, y, r) => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3];
function block41(x, y) { const st = K41.stage, w = K41.wagon;
  if (K41.drawStage && x > st.x0 && x < st.x1 && y > st.y0 && y < st.y1) return true;
  if (Math.abs(x - w[0]) < 30 && y > w[1] - 14 && y < w[1]) return true;
  if (bell41()) for (const [bx, by] of K41.benches) if (Math.abs(x - bx) < 20 && y > by - 5 && y < by + 1) return true;
  for (const [hx, hy] of K41.hooks) if (Math.abs(x - hx) < 4 && y > hy - 4 && y < hy + 1) return true;
  return false; }
// ---- drawing ------------------------------------------------------------------------------------------------------------------
const stB41 = nt24(() => spr41('stageB', K41.sx, K41.sy)), stF41 = nt24(() => spr41('stageF', K41.sx, K41.sy)), wag41 = nt24(() => spr41('wagon', K41.wagon[0], K41.wagon[1]));
const bench41 = nt24((x, y) => spr41('bench', x, y)), hook41 = nt24((k, x, y) => spr41(k, x, y));
const lit41 = () => bell41() && chNight() > .3;
function candle41(x, y) { const n = chNight(); g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 2, y, 5, 1); g.fillStyle = n > .3 ? '#9a8e78' : '#eedcae'; g.fillRect(x - 1, y - 3, 2, 3);
  if (!lit41()) return; const fl = Math.sin(anim * 9 + x * .7 + y) > .6 ? 1 : 0; g.fillStyle = '#ffd870'; g.fillRect(x - 1 + fl, y - 5, 1, 2); g.fillStyle = '#fff4c0'; g.fillRect(x - 1 + fl, y - 4, 1, 1);
  glow(x, y - 4, 10, 'rgba(255,180,90,A)', .32); }
function stageF41() { stF41(); if (lit41()) glows41('stageF', K41.sx, K41.sy, 1, 2); }
function wagon41() { wag41(); if (chNight() > .3) glows41('wagon', K41.wagon[0], K41.wagon[1], .8, 6); }
function hookD41(i) { const [x, y] = K41.hooks[i], on = LW41.hooks[i] && !(done41() && bell41()); hook41(on ? 'hookLit' : 'hookEmpty', x, y); if (on && chNight() > .3) glows41('hookLit', x, y, 1, 9); }
// ---- wiring --------------------------------------------------------------------------------------------------------------------
if (!window.__k41) {
  const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !town41() || !near41(560)) return;
    for (let i = items_.length - 1; i >= 0; i--) { const q = items_[i]; if (('occ' in q || (q.x === BUSK25[0] && q.y === BUSK25[1] && q.hw === 10)) && IN41(q.x, q.y, K41.clear)) items_.splice(i, 1); }
    if (K41.drawStage) { items_.push({x: K41.sx, y: K41.sy - 50, hw: 72, hh: 96, d: stB41}); items_.push({x: K41.sx, y: K41.sy, hw: 72, hh: 30, d: stageF41}); }
    items_.push({x: K41.wagon[0], y: K41.wagon[1], hw: 33, hh: 52, d: wagon41});
    K41.hooks.forEach(([x, y], i) => items_.push({x, y, hw: 8, hh: 48, d: () => hookD41(i)}));
    if (bell41()) { for (const [x, y] of K41.benches) items_.push({x, y, hw: 22, hh: 13, d: () => bench41(x, y)});
      for (const [x, y] of K41.candles) if (Math.abs(x - hero.x) < 300 && Math.abs(y - hero.y) < 220) items_.push({x, y, hw: 3, hh: 6, d: () => candle41(x, y)}); }
    for (const L of LW41.list) if (L.st !== 'gone') items_.push({x: L.x, y: L.y + (L.st === 'sit' ? 1 : 0), hw: 4, hh: 12, d: () => lw41Draw(L)}); };
  const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild' && town41()) { if (block41(x, y)) return true; if (IN41(x, y, K41.clear)) return false; } return wb.apply(this, arguments); };
  for (const q of INTERACT.wild) if (q.x === BUSK25[0] && q.y === BUSK25[1] + 6) { const w0 = q.when; q.when = () => !town41() && (!w0 || w0()); }   // the old busker's crate sits where the benches go
  const ls = lw25Step; lw25Step = function (dt) { if (on41() || (done41() && near41(400))) return; return ls(dt); };
  const bs = bells25Step; bells25Step = function () { if (on41() || E41().stage) return; return bs(); };
  const sa = story13After; story13After = function (dt) { sa(dt); if (!story.s17) return; const e = E41();
    if (town41() && near41(700)) lw41Step(dt);
    if (e.stage) { hero.x = K41.deck.boy[0]; hero.y = K41.deck.boy[1]; const p = party.find(q => q.id === 'ranger'); if (p) { p.x = K41.rng[0]; p.y = K41.rng[1]; p.vx = p.vy = 0; } }
    if (!e.stage && (!e.girlGone || (done41() && !LW41.list.some(L => L.st !== 'gone')))) { put41(lead41, K41.pre.lead); put41(king41, K41.pre.king); put41(prompt41, K41.pre.prompt); }
    if (done41() && !LW41.list.some(L => L.st !== 'gone') && !bell41()) LW41.hooks = K41.hooks.map(() => true);   // morning: back on their hooks, as every day
    let q = (on41() ? 1 : 0) + (bell41() ? 2 : 0) + (done41() ? 4 : 0); if (q !== LW41.q) { LW41.q = q; questSync && questSync(); } };
  const qt0 = questText; questText = function () { if (!story.s17 || !town41()) return qt0(); const e = E41();
    if (done41() && !(S17().e42 && S17().e42.done)) return 'Every night the lanterns walk out the cart gate to the orchard. Every night, fewer of them.';
    if (on41() && bell41()) return e.met ? 'Four lines and no ending. The coat\'s on a hook by the wagon.' : 'The square\'s gone gold and quiet. Somebody\'s setting up on the boards.';
    if (on41()) return 'At the bell, they say, the whole town changes.';
    return qt0(); };
  window.__k41 = {K41, LW41, ev: s => eval(s)};
}

// weld v0.30: the old plaza well stood dead centre between the stage and the benches; take it out of the square
(function () { const iv = setInterval(() => { if (typeof WL_READY === 'undefined' || !WL_READY) return; clearInterval(iv);
  for (const o of WL_OBJ.slice()) if (o.s === 'well' && Math.abs(o.x - 4480) < 4 && Math.abs(o.y - 700) < 4) { const i = WL_OBJ.indexOf(o); if (i >= 0) WL_OBJ.splice(i, 1);
    const b = WL_BUCK.get((o.x >> 8) + ',' + (o.y >> 8)); if (b) { const j = b.indexOf(o); if (j >= 0) b.splice(j, 1); } } }, 200); })();

// =====================================================================================================================
// v0.29 · EP 15 "THE GREY ORCHARD" (k42.js, loads after k41). M5-6. Melancholy, gentle.
//   Image: the orchard gone grey in full daylight, a row closer every morning, the hives going quiet.
//   Feeling: tending something that's afraid.
//   The hives along the orchard's south edge feed every candle in Kindlewick. By day the grey side's hives are silent and the
//   keeper moves her fence back a row every morning. At night the walking lanterns sit among the grey rows like visitors at a
//   sickbed, each one dimming, and night things slip through the fence gaps to the town's edge. One hive at the far end still
//   hums: the SCARED hum from the humming dark (k34: teal rings that wobble, a wavering sine). He lifts it and carries it home
//   in his arms to the old stone hive shelter against the town wall. Carrying: he walks slower; steady walking keeps it level,
//   running, dodging, swinging or being touched by a night thing makes it panic (louder, wobblier, bees spill out); standing
//   still he hums to it (warm smooth rings from him, a low tone; the Ranger joins in under it) and it settles. Night things
//   (k34's hunting language: amber rings that tighten, a climbing note) only turn on him when the hive is loud.
//   Morning: the grey has come another row, and its lines all point up the fells, to something huge sitting still on the sky.
// Reuses k26: OR26 trees + grey wrap (or26Cols re-wrapped from e42.cols), the fence + GAP26 gaps (post26 reset: the fence has
//   moved), mend26 (now the hive-keeper; her old post/apple beats are switched off), the pile (props only), OLD26 (drawn at the
//   end pan only if the hero is far from it). Reuses k34: IMG34/spr34 (humwisp), drawRing34 + COL34, AU34's audio context.
// Hand-off in: S17().e41 && S17().e41.done (ep 14). Hand-off out: S17().e42 = {done: 1, ...}; quest: up the fells (ep 16).
// =====================================================================================================================
const E42 = () => { const s = S17(); if (!s.e42 || typeof s.e42 !== 'object') s.e42 = {}; return s.e42; };
const on42 = () => !!story.s17 && !!S17().e41 && !!S17().e41.done && !E42().done;
const done42 = () => !!story.s17 && !!E42().done;
const in42 = () => on42() || done42();
ROLES.mend26 = 'Hive-keeper';
// ---- places (laid out by how they work): the hive row runs along the orchard's south edge, one hive under each aisle, where a cart
// can back up to them from the track. The stone shelter stands against the outside of the town wall, north of the cart gate, out
// of the wind: three arched holes for hives in a bad winter (her nan built it). The keeper works the hive row by day.
const HIVES42 = [[5381, 990], [5439, 990], [5497, 990], [5555, 990], [5613, 990]];
const LAST42 = 4;
const SH42 = {x: 5292, y: 700};             // the shelter's base (centre of its front)
const KEEP42 = {day: [5470, 1014], night: [5316, 716]};
const CRATE42 = [5452, 1018];
const LANT42 = [[5592, 1004, 1], [5634, 1000, 3], [5620, 1016, 7], [5600, 976, 2], [5555, 900, 5], [5526, 846, 6], [5613, 792, 4], [5497, 734, 8], [5584, 680, 9], [5468, 1006, 10]];
const C42 = {carry: false, p: 0, still: 0, hum: 0, lastDir: -1, nts: [], rings: [], spawnT: 1, ringT: 0, humT: 0, bees: [], pan: null, said: {}, hiveRingT: 0, fixed: false, rgHum: 0};
COL34.hum42 = '255,226,180';
// ---- the grey: e42.cols columns (3 by day one, 4 the next morning) -------------------------------------------------------------------
{ const oc = or26Cols; or26Cols = function () { if (in42()) return E42().cols || 3; return oc(); }; }
const grey42 = (x, y) => or26Grey(x, y);
const night42 = () => chNight() > .55;
// ---- drawing ------------------------------------------------------------------------------------------------------------------------
const dk42 = h => { const n = chNight(); return n > .2 ? nDim25(h, n) : h; };
function hiveBox42(x, y, grey, s) {   // a painted two-box hive on a little stand; s = 1 in the row, smaller in arms
  const P = grey ? {o: '#3e3e3a', b: '#b6b4ac', l: '#d2d0c8', d: '#8a8882', lid: '#76746e', lidL: '#9a9892'} : {o: '#3a2a1e', b: '#e6dcc2', l: '#f6eedc', d: '#b8a888', lid: '#8a6a46', lidL: '#b08a5e'};
  const c = h => dk42(h); x = Math.round(x); y = Math.round(y);
  if (s === 1) { g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 8, y, 17, 2); g.fillStyle = c(P.o); g.fillRect(x - 6, y - 4, 1, 4); g.fillRect(x + 5, y - 4, 1, 4); g.fillRect(x - 7, y - 4, 15, 1); }
  const top = s === 1 ? y - 22 : y - 14, h1 = s === 1 ? 8 : 6, w = s === 1 ? 14 : 10, x0 = x - (w >> 1);
  g.fillStyle = c(P.o); g.fillRect(x0 - 1, top, w + 2, (s === 1 ? 18 : 13));
  g.fillStyle = c(P.lid); g.fillRect(x0 - 1, top, w + 2, 2); g.fillStyle = c(P.lidL); g.fillRect(x0, top, w, 1);
  for (let k = 0; k < 2; k++) { const yy = top + 2 + k * h1; g.fillStyle = c(P.b); g.fillRect(x0, yy, w, h1 - 1); g.fillStyle = c(P.l); g.fillRect(x0, yy, w, 1); g.fillRect(x0, yy, 1, h1 - 1); g.fillStyle = c(P.d); g.fillRect(x0 + w - 2, yy + 1, 2, h1 - 2); }
  g.fillStyle = c('#1a1410'); g.fillRect(x - 3, top + (s === 1 ? 16 : 11), 6, 1); }
function hiveAlive42(i) { const e = E42(); if (i === LAST42) return !e.lifted; if (grey42(HIVES42[i][0], HIVES42[i][1])) return false; return !night42() && (e.ph || 0) < 2; }
function hiveDraw42(i) { const [x, y] = HIVES42[i], e = E42(); if (i === LAST42 && e.lifted) { g.fillStyle = dk42('#3e3e3a'); g.fillRect(x - 7, y - 4, 15, 1); g.fillRect(x - 6, y - 4, 1, 4); g.fillRect(x + 5, y - 4, 1, 4); g.fillStyle = 'rgba(20,14,40,.25)'; g.fillRect(x - 7, y - 3, 15, 1); return; }
  hiveBox42(x, y, grey42(x, y), 1);
  if (hiveAlive42(i) && !night42()) for (let k = 0; k < 3; k++) { const a = anim * (1.6 + k * .4) + k * 2.1, bx = Math.round(x + Math.cos(a) * (6 + k * 3)), by = Math.round(y - 8 + Math.sin(a * 1.3) * 3 - k * 2); g.fillStyle = '#2a2012'; g.fillRect(bx, by, 1, 1); g.fillStyle = '#d8a83a'; g.fillRect(bx + (k % 2), by, 1, 1); } }
function crate42Draw() { const [x, y] = CRATE42; g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 6, y, 13, 2); g.fillStyle = dk42('#3a2618'); g.fillRect(x - 6, y - 8, 13, 8); g.fillStyle = dk42('#9a7650'); g.fillRect(x - 5, y - 7, 11, 2); g.fillRect(x - 5, y - 4, 11, 3); g.fillStyle = dk42('#c09a6a'); g.fillRect(x - 5, y - 7, 11, 1); }
// the shelter: field-stone, waist high, three arched holes facing the morning
function shelter42Draw() { const {x, y} = SH42, n = chNight(), e = E42();
  g.fillStyle = 'rgba(20,14,40,.32)'; g.fillRect(x - 19, y - 1, 40, 3);
  g.fillStyle = dk42('#3a332c'); g.fillRect(x - 18, y - 26, 37, 26);
  for (let r = 0; r < 6; r++) for (let k = 0; k < 6; k++) { const sx = x - 17 + k * 6 + (r % 2) * 3, sy = y - 25 + r * 4; if (sx > x + 15) continue; g.fillStyle = dk42(['#8e8476', '#9e9484', '#7e7466'][(r * 5 + k * 3) % 3]); g.fillRect(sx, sy, 5, 3); g.fillStyle = dk42('#b2a896'); g.fillRect(sx, sy, 5, 1); }
  g.fillStyle = dk42('#6a6258'); g.fillRect(x - 19, y - 28, 39, 3); g.fillStyle = dk42('#a69c8a'); g.fillRect(x - 18, y - 28, 37, 1);
  for (let k = 0; k < 3; k++) { const hx = x - 13 + k * 11, hy = y - 16; g.fillStyle = dk42('#3a332c'); g.fillRect(hx - 1, hy - 1, 9, 11); g.fillStyle = dk42('#140e0a'); g.fillRect(hx, hy + 1, 7, 9); g.fillRect(hx + 1, hy, 5, 1);
    if (k === 1 && e.home) { hiveBox42(hx + 3.5, hy + 23, false, 0); }
  }
  if (e.home && n > .3) { const k = .5 + .3 * Math.sin(anim * 1.4); g.fillStyle = `rgba(255,214,150,${(.35 * k).toFixed(2)})`; g.fillRect(x - 2, y - 15, 7, 1); } }
// a walking lantern, sitting: a paper body on two stick legs, folded under; L = how lit it still is
function lantern42(x, y, L, k) { x = Math.round(x); y = Math.round(y); const br = .5 + .5 * Math.sin(anim * .7 + k);
  g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 4, y, 9, 2);
  g.fillStyle = '#2a1c14'; g.fillRect(x - 4, y - 2, 3, 1); g.fillRect(x + 2, y - 2, 3, 1); g.fillRect(x - 3, y - 3, 1, 2); g.fillRect(x + 3, y - 3, 1, 2);
  const lit = Math.max(0, Math.min(1, L)), mix = (a, b) => { const A_ = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16); return '#' + [16, 8, 0].map(s => Math.round(((A_ >> s) & 255) * (1 - lit) + ((B >> s) & 255) * lit).toString(16).padStart(2, '0')).join(''); };
  g.fillStyle = '#2a1c14'; g.fillRect(x - 4, y - 14, 9, 11); g.fillStyle = mix('#5a4a3a', '#ffd88a'); g.fillRect(x - 3, y - 13, 7, 9); g.fillStyle = mix('#6e5c46', '#fff0c0'); g.fillRect(x - 1, y - 12, 3, 6);
  g.fillStyle = mix('#3a2c20', '#c08a40'); g.fillRect(x - 3, y - 10, 7, 1); g.fillRect(x - 3, y - 7, 7, 1);
  g.fillStyle = '#2a1c14'; g.fillRect(x - 2, y - 16, 5, 2); g.fillRect(x, y - 18, 1, 2);
  if (lit > .05) { g.fillStyle = `rgba(255,250,220,${(.6 * lit * (.7 + .3 * br)).toFixed(2)})`; g.fillRect(x, y - 10, 1, 2); } }
function lantL42(i) { const e = E42(), t = e.lt || 0; return Math.max(.12, 1 - t * (.012 + (i % 4) * .006) - (i % 3) * .08); }
// the boy, the box in his arms
function carry42Draw() { const x = Math.round(hero.x), y = Math.round(hero.y), p = C42.p, sh = p > .5 ? Math.round(Math.sin(anim * 40) * p) : 0;
  hiveBox42(x + sh, y - 9, false, 0); g.fillStyle = dk42('#e8b48a'); g.fillRect(x - 7 + sh, y - 14, 2, 2); g.fillRect(x + 6 + sh, y - 14, 2, 2); }
// night things: k34's hum, dark, slipping west through the gaps
function nt42Draw(c) { glow(c.x, c.y - 12, 16, 'rgba(150,120,220,A)', .22 * Math.max(0, c.fade)); const f = Math.floor(anim * 4 + c.k) % 3, im = typeof spr34 === 'function' ? spr34(f ? 'humwisp' + f : 'humwisp', '40,26,70') : null; if (!im) return;
  const a0 = g.globalAlpha; g.globalAlpha = a0 * Math.max(0, Math.min(1, c.fade)) * .8; const bob = Math.round(Math.sin(anim * 3 + c.k) * 2);
  g.drawImage(im, Math.round(c.x - 16), Math.round(c.y - 24 + bob)); g.globalAlpha = a0; }
function late42() {   // drawn over everything: lantern glows through the leaves, the rings (sounds you can see), the eyes
  const e = E42(), n = chNight();
  if (n > .4 && (e.ph >= 2 || done42())) LANT42.forEach(([x, y], i) => { if (e.home && !done42() && i > 6) return; const L = lantL42(i); glow(x, y - 9, 14 + 14 * L, 'rgba(255,196,120,A)', .32 * L * (n - .3)); });
  if (n > .3 && e.home) glow(SH42.x + 1, SH42.y - 12, 16, 'rgba(255,214,150,A)', .2);
  if (n > .3 && on42() && e.ph >= 2) { const [kx, ky] = [mend26.x + 6, mend26.y - 8]; glow(kx, ky, 26, 'rgba(255,200,130,A)', .35); g.fillStyle = '#ffe6a8'; g.fillRect(Math.round(kx), Math.round(ky), 2, 3); }
  for (const c of C42.nts) nt42Draw(c);
  for (const r of C42.rings) drawRing34(r);
  for (const c of C42.nts) if (c.st === 'charge' || c.st === 'spent' || c.st === 'lunge') { const k = .6 + .4 * Math.sin(anim * 14); g.fillStyle = `rgba(255,236,200,${(.85 * k * c.fade).toFixed(2)})`; g.fillRect(Math.round(c.x) - 3, Math.round(c.y) - 12, 2, 1); g.fillRect(Math.round(c.x) + 2, Math.round(c.y) - 12, 2, 1); }
  for (const b of C42.bees) { g.fillStyle = b.c; g.fillRect(Math.round(b.x), Math.round(b.y), 1, 1); } }
// the lines at morning: the grey runs in streaks, every one pointing up the fells at the old one
const LINES42 = []; { let sd = 7; const r = () => (sd = (sd * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 26; i++) LINES42.push([5330 + r() * 300, 560 + r() * 440, 60 + r() * (i < 8 ? 640 : 220), r()]); }
function lines42Draw() { const e = E42(); if (!(e.cols >= 4)) return; const n = chNight(), ox = OLD26.x, oy = OLD26.y + 30;
  for (const [x0, y0, len, q] of LINES42) { if (x0 < or26GX() - 20) continue; const dx = ox - x0, dy = oy - y0, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, L = Math.min(len, d - 60);
    for (let s = 0; s < L; s += 1) { if (((s + q * 40) | 0) % 23 > 17) continue; const fade = 1 - s / Math.max(1, L), x = Math.round(x0 + ux * s), y = Math.round(y0 + uy * s);
      g.fillStyle = `rgba(${n > .4 ? '90,94,110' : '112,110,104'},${(.6 * fade + .25).toFixed(2)})`; g.fillRect(x, y, 2, 2); if (s % 2 === 0) { g.fillStyle = `rgba(214,212,204,${(.55 * fade + .1).toFixed(2)})`; g.fillRect(x - 1, y - 1, 2, 1); } } } }
// ---- sound: the hive (a wavering sine, k34's scared hum), the boy's hum under it, the Ranger's lower still, the night things ---------
const AU42 = {out: null, v: {}};
function au42Node() { const ac = AU34.ac; if (!ac) return null; if (!AU42.out) { try { AU42.out = ac.createGain(); AU42.out.gain.value = 0; AU42.out.connect(ac.destination); } catch (e) { return null; } } return ac; }
function au42Voice(id, type) { const ac = au42Node(); if (!ac) return null; if (AU42.v[id]) return AU42.v[id]; try {
    const o = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain(), g_ = ac.createGain(); o.type = type; o.frequency.value = 220; lfo.frequency.value = 5; lg.gain.value = 0;
    lfo.connect(lg); lg.connect(o.frequency); g_.gain.value = 0; o.connect(g_); g_.connect(AU42.out); o.start(); lfo.start(); return AU42.v[id] = {o, lfo, lg, g: g_}; } catch (e) { return null; } }
function au42Set(id, type, f, dep, rate, amp) { const v = amp > .001 ? au42Voice(id, type) : AU42.v[id]; if (!v) return; const t = AU34.ac.currentTime;
  v.o.frequency.setTargetAtTime(f, t, .08); v.lg.gain.setTargetAtTime(dep, t, .1); v.lfo.frequency.setTargetAtTime(rate, t, .1); v.g.gain.setTargetAtTime(amp, t, .1); }
function au42Step() { if (!AU34.ac || !au42Node()) return; const t = AU34.ac.currentTime, e = E42(), live = scene === 'wild' && on42() && (e.ph || 0) >= 1 && !TITLE && !(typeof card32 === 'function' && cardText);
  AU42.out.gain.setTargetAtTime(live ? au34Vol() : 0, t, .2); if (!live) return; const q = convo || cut ? .4 : 1;
  // the hive: in the row (scared, quiet) or in his arms
  const [hx, hy] = C42.carry ? [hero.x, hero.y] : HIVES42[LAST42], d = Math.hypot(hx - hero.x, hy - hero.y), near = C42.carry ? 1 : Math.max(0, 1 - d / 260);
  const p = C42.carry ? C42.p : .6, alive = !e.lifted || C42.carry || e.home;
  if (e.home) au42Set('hive', 'sine', 196, 1.5, 3, .03 * Math.max(0, 1 - Math.hypot(SH42.x - hero.x, SH42.y - hero.y) / 200) * q);
  else au42Set('hive', 'sine', 230 + p * 150, 2 + p * 48, 3 + p * 9, alive && (night42() || C42.carry) ? (.03 + p * .08) * near * q : 0);
  au42Set('boy', 'triangle', 131 + Math.sin(anim * .6) * 2, 2, 4, C42.carry && C42.hum > .2 ? .05 * Math.min(1, C42.hum) * q : 0);
  au42Set('rg', 'sine', 98, 1.5, 3.5, C42.carry && C42.rgHum > .2 && party.some(m => m.id === 'ranger') ? .035 * Math.min(1, C42.rgHum) * q : 0);
  const h = C42.nts.find(c => c.st === 'charge' || c.st === 'lunge' || c.st === 'stalk'), hn = h ? Math.max(.15, 1 - Math.hypot(h.x - hero.x, h.y - hero.y) / 260) : 0;
  const k = h ? (h.st === 'charge' ? 1 - Math.max(0, h.t) / h.T : h.st === 'lunge' ? 1 : 0) : 0;
  au42Set('nt', 'triangle', 150 + 180 * k * k, 1, 3, h ? (.04 + .07 * k) * hn * q : 0);
  const sl = C42.nts.find(c => c.st === 'slip' && Math.hypot(c.x - hero.x, c.y - hero.y) < 200);
  au42Set('slip', 'triangle', 92, 1, 1.5, sl ? .02 * (1 - Math.hypot(sl.x - hero.x, sl.y - hero.y) / 200) * q : 0); }
// ---- the carry: panic p in [0, 1] -------------------------------------------------------------------------------------------------
function ring42(o) { C42.rings.push(Object.assign({t: 0, max: 1, kind: 'shy', r0: 6, r1: 26, w: 0, a: .7}, o)); }
function lift42() { const e = E42(); e.lifted = 1; C42.carry = true; C42.p = .85; C42.still = 0; C42.hum = 0; C42.lastDir = hero.dir; questSync();
  say2([['boy', 'You lift it off the stand. It\'s light. Lighter than it should be.'], ['boy', 'Against your chest the hum goes high and shaky, like it\'s holding its breath and can\'t.']], () => { questSync(); }); }
function drop42() { const e = E42(); C42.carry = false; e.lifted = 0; C42.p = 0; C42.bees.length = 0; questSync(); }
function panic42(k) { C42.p = Math.min(1, C42.p + k); C42.still = 0; }
function carry42Step(dt) { const e = E42();
  if (scene !== 'wild' || hero.down || !on42()) { if (C42.carry) drop42(); return; }
  if (cut || convo) return;
  const busy = hero.moving || !!hero.dodge, run = hero.moving && keys.run;
  if (hero.punch || hero.charge != null) { hero.punch = 0; hero.charge = null; hero.combo = 0; panic42(.25); }
  if (hero.dodge && !C42.dodged) { C42.dodged = 1; panic42(.35); } if (!hero.dodge) C42.dodged = 0;
  if (busy) { C42.still = 0; C42.hum = Math.max(0, C42.hum - dt * 3); C42.rgHum = Math.max(0, C42.rgHum - dt * 2);
    if (run) C42.p = Math.min(1, C42.p + .5 * dt); else C42.p += (.28 - C42.p) * .5 * dt;
    if (hero.moving && C42.lastDir >= 0 && hero.dir !== C42.lastDir) C42.p = Math.min(1, C42.p + .05); C42.lastDir = hero.dir; }
  else { C42.still += dt; if (C42.still > .45) { C42.hum = Math.min(1.2, C42.hum + dt * 2); C42.p = Math.max(0, C42.p - .32 * dt); if (C42.still > 1.4) C42.rgHum = Math.min(1.2, C42.rgHum + dt); } }
  for (const c of C42.nts) { const d = Math.hypot(c.x - hero.x, c.y - hero.y); if (d < 60 && c.fade > .3) C42.p = Math.min(1, C42.p + .06 * dt * (1 - d / 60)); }
  // the rings: the hive's (teal, wobbling with panic, smooth once it settles), and his (warm, slow) when he hums
  C42.hiveRingT -= dt; if (C42.hiveRingT <= 0) { const p = C42.p; C42.hiveRingT = .85 - p * .5; ring42(p > .3 ? {x: hero.x, y: hero.y, r0: 6, r1: 22 + p * 26, a: .55 + p * .4, wob: .4 + p * 3} : {x: hero.x, y: hero.y, r0: 6, r1: 20, max: 1.3, a: .35, smooth: 1}); }
  if (C42.hum > .3) { C42.humT -= dt; if (C42.humT <= 0) { C42.humT = 1.1; ring42({x: hero.x, y: hero.y - 1, kind: 'hum42', r0: 4, r1: 44, max: 1.6, a: .85, w: 1, smooth: 1}); } }
  { const loud = C42.p > .55; if (loud !== C42.wasLoud) { C42.wasLoud = loud; questSync(); } }
  // bees spill out when it's frightened, and go back in when it isn't
  const want = Math.max(0, Math.round((C42.p - .5) * 24)); while (C42.bees.length < want) C42.bees.push({a: Math.random() * 6.3, r: 6 + Math.random() * 10, s: (Math.random() < .5 ? -1 : 1) * (3 + Math.random() * 3), z: Math.random() * 6, x: hero.x, y: hero.y, c: Math.random() < .5 ? '#d8a83a' : '#2a2012'});
  if (C42.bees.length > want && Math.random() < dt * 8) C42.bees.pop();
  for (const b of C42.bees) { b.a += b.s * dt; const rr = b.r * (.6 + C42.p * .8); b.x = hero.x + Math.cos(b.a) * rr; b.y = hero.y - 12 - b.z + Math.sin(b.a * 1.3) * rr * .5; } }
// the night things: spawn at the fence gaps, slip west to the wall; turn only on a loud hive
function nt42Step(dt) { const e = E42(); const night = scene === 'wild' && on42() && e.ph >= 2 && night42() && !e.home && Math.abs(hero.x - 5460) < 520 && Math.abs(hero.y - 850) < 420;
  if (!night) { C42.nts.length = 0; return; } if (cut || convo) return;
  C42.spawnT -= dt; if (C42.spawnT <= 0 && C42.nts.length < 4) { C42.spawnT = 3 + Math.random() * 2; const gy = GAP26[(Math.random() * 3) | 0]; C42.nts.push({x: or26GX() - 8, y: gy + 4, tx: 5282, ty: 600 + Math.random() * 560, st: 'slip', t: 0, T: 1, fade: 0, k: Math.random() * 6, ring: 0, dx: 0, dy: 0}); }
  for (const c of C42.nts) { const d = Math.hypot(c.x - hero.x, c.y - hero.y), loud = C42.carry && C42.p > .55;
    if (c.st === 'slip') { c.fade = Math.min(1, c.fade + dt); const dx = c.tx - c.x, dy = c.ty - c.y, n = Math.hypot(dx, dy); if (n > 4) { c.x += dx / n * 20 * dt + Math.sin(anim * 1.3 + c.k) * 6 * dt; c.y += dy / n * 20 * dt; } else { c.fade -= dt * .8; if (c.fade <= 0) c.gone = 1; }
      if (loud && d < 120 && !c.had) { c.st = 'stalk'; c.t = 1; c.ring = 0; } }
    else if (c.st === 'stalk') { if (C42.p < .4) { c.st = 'slip'; continue; } const dx = hero.x - c.x, dy = hero.y - c.y, n = Math.hypot(dx, dy) || 1; if (n > 50) { c.x += dx / n * 30 * dt; c.y += dy / n * 30 * dt; }
      c.ring -= dt; if (c.ring <= 0) { c.ring = 1; ring42({x: c.x, y: c.y, kind: 'hunt', r0: 40, r1: 8, max: 1, a: .6}); }
      c.t -= dt; if (c.t <= 0 && n < 110) { c.st = 'charge'; c.T = c.t = 1.4; c.ring = 0; } }
    else if (c.st === 'charge') { if (C42.p < .4) { c.st = 'slip'; ring42({x: c.x, y: c.y, kind: 'hunt', r0: 8, r1: 30, max: .5, a: .4, smooth: 1}); continue; }
      c.t -= dt; const k = 1 - Math.max(0, c.t) / c.T; c.ring -= dt; if (c.ring <= 0) { c.ring = Math.max(.14, .5 - .38 * k); ring42({x: c.x, y: c.y, kind: 'hunt', r0: 44 - k * 16, r1: 4, max: .55 + .25 * (1 - k), a: .5 + .45 * k, w: k > .7 ? 1 : 0}); }
      if (c.t <= 0) { c.st = 'lunge'; const dx = hero.x - c.x, dy = hero.y - c.y, n = Math.hypot(dx, dy) || 1; c.dx = dx / n; c.dy = dy / n; c.t = (n + 20) / 170; c.hit = 0; ring42({x: c.x, y: c.y, kind: 'hunt', r0: 4, r1: 30, max: .35, a: 1, w: 1}); } }
    else if (c.st === 'lunge') { c.x += c.dx * 170 * dt; c.y += c.dy * 170 * dt; c.t -= dt;
      if (!c.hit && d < 11 && hero.inv <= 0 && !hero.dodge && !hero.down) { c.hit = 1; c.had = 1; if (hearts > 1) hurtHero(c.x - c.dx * 12, c.y - c.dy * 12); else { hero.inv = 1; hero.flash = .16; shakeT = Math.max(shakeT, .16); hero.kx = c.dx * 150; hero.ky = c.dy * 110; } if (C42.carry) { C42.p = 1; C42.still = 0; ring42({x: hero.x, y: hero.y, r0: 4, r1: 60, max: .7, a: 1, wob: 4}); } }
      if (c.t <= 0) { c.st = 'spent'; c.t = 1.4; } }
    else if (c.st === 'spent') { c.t -= dt; if (c.t <= 0) { c.st = 'slip'; c.had = 1; c.ty = c.y + (Math.random() - .5) * 200; } } }
  C42.nts = C42.nts.filter(c => !c.gone); }
// ---- the story -------------------------------------------------------------------------------------------------------------------
function inOrchard42(x, y, pad) { const R = OR26.rect; return x > R[0] - pad && x < R[2] + pad && y > R[1] - pad && y < R[3] + 40 + pad; }
function arrive42() { const e = E42(), s = S17(); s.post26 = 0;
  if (!night42()) { e.ph = 1; return say2([['boy', 'Rows and rows of apple trees, and half of them have gone grey. Leaves, apples, bark. Grey right through.'], ['boy', 'Full daylight, and it looks like a photo of an orchard someone left out in the sun.'],
    ['boy', 'Along the bottom, a row of hives. You can tell which ones are still going. Barely.']], () => { questSync(); saveGame('e42-in'); }); }
  e.ph = 2; e.night1 = 1; nightIn42(true); }
function nightIn42(first) { const e = E42(); e.ph = 2;
  say2([...(first ? [['boy', 'Out past the wall, in the dark: rows of trees, half of them gone grey even by moonlight.']] : []),
    ['boy', 'The lanterns from town are here. Sitting in the grey rows on their little folded legs, very still.'], ['boy', 'Like people sitting by a bed in a hospital. Every one of them burning low.'],
    ['boy', 'All the hives have gone quiet. All but one, right down the far end.']], () => { questSync(); saveGame('e42-night'); }); }
function keep42Talk(f) { const e = E42();
  if (!in42()) return say2([['mend26', ['A row closer. Same as yesterday, only greyer.', 'I don\'t mind the grey. I mind it being quiet.', 'Birds don\'t sing in it. They just sit.'][f.line++ % 3]]]);
  if (C42.carry) return say2([['boy', 'She looks at the box in your arms for a long time.'], ['mend26', '(Quietly.) Walk like it\'s asleep on you.']]);
  if (done42() || e.home) return say2([['mend26', ['It\'s still going. I put my hand on the stone this morning to make sure.', 'Fence stays where it is today. First time in a while.'][f.line++ % 2]]]);
  if (!e.met) return say2([['mend26', 'Forty hives, this side of the fells. Every candle in that town started out in one of these boxes.'], ['mend26', 'It came over from the far trees. Not dead. Grey. Like it\'s finished with being anything.'],
      ['mend26', 'Every morning it\'s a row closer. Every morning I move the fence back a row.'], ['boy', 'The hives on the grey side don\'t make a sound.'], ['mend26', 'You used to have to shout out here.'],
      ['mend26', 'The lanterns come out of town at night and sit in the grey rows. Don\'t know what they reckon they\'re doing.'], ['mend26', 'I sit with them. Somebody should.']], () => { e.met = 1; questSync(); saveGame('e42-met'); });
  if (e.ph >= 2) return say2([['mend26', ['Every night a few less of them get up and walk home.', 'That one down the end. Still talking. Go on.'][f.line++ % 2]]]);
  return say2([['mend26', 'You get so you can hear one giving up. The middle goes quiet first.']]); }
function sit42() { const e = E42();
  card42q('You wait with her on the crates. Behind the wall, the town starts lighting candles. Then it\'s dark.',
    () => { hour = 21.4; e.ph = 2; hero.x = CRATE42[0] + 2; hero.y = CRATE42[1] + 12; hero.dir = 3; C42.nts.length = 0; }, () => nightIn42(false)); }
function home42() { const e = E42(); C42.carry = false; C42.bees.length = 0; e.home = 1; C42.p = 0; questSync(); saveGame('e42-home');
  say2([['boy', 'You slide it into the middle hole, where the stone\'s still warm from the day.'], ['boy', 'The hum goes low. Lower. And stays there.'], ['mend26', 'My nan built that. For the bad winters.'], ['mend26', 'Nobody\'s needed it in sixty years.'],
    ['ranger', 'You had the tune wrong.'], ['boy', 'There\'s no tune.'], ['ranger', 'Still wrong.']], () => dawn42()); }
function dawn42() { const e = E42();
  card32('You sit against the wall with her till the hum goes slow and even. Somewhere in there the dark goes grey, then gold.',
    () => { hour = 6.6; e.cols = 4; e.ph = 5; e.lt = 0; C42.nts.length = 0; C42.rings.length = 0; hero.x = SH42.x - 3; hero.y = SH42.y + 12; hero.dir = 1; const rg = party.find(q => q.id === 'ranger'); if (rg) { rg.x = SH42.x + 24; rg.y = SH42.y + 22; rg.dir = 1; } }, () => still42()); }
// r2 · the after-image at dawn: no words, his hand on the warm stone; the Ranger copies him
function still42() { const rg = party.find(q => q.id === 'ranger'), r0 = [SH42.x + 24, SH42.y + 22], r1 = [SH42.x + 14, SH42.y + 12], T = rg ? 8.6 : 4.3;
  const hold = k => { hero.x = SH42.x - 3; hero.y = SH42.y + 12; hero.dir = 1; hero.moving = false; if (!rg) return; const t = k * T, q = Math.max(0, Math.min(1, (t - 3.9) / .9)); rg.x = r0[0] + (r1[0] - r0[0]) * q; rg.y = r0[1] + (r1[1] - r0[1]) * q; rg.dir = 1; rg.moving = q > 0 && q < 1; };
  runCut([{at: 0, dur: T, during: hold}, {at: .3, fn: () => say('Your hand flat on the stone. Warm.', 3.6)},
    ...(rg ? [{at: 4.9, fn: () => say('The Ranger puts his hand on it too.', 3.4)}] : []),
    {at: T + .05, fn: () => end42()}]); }
function card42q(text, change, after) { runCut([{at: 0, fn: () => { talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('carding'); }}, {at: 0, dur: .6, during: k => { cardDim = k; }},
  {at: .7, fn: () => { cardText = text; }}, {at: 4.3, fn: () => { cardText = ''; change && change(); }},
  {at: 4.4, dur: .8, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
  {at: 5.3, fn: () => { cardDim = 0; document.body.classList.remove('carding'); saveGame('card42'); questSync(); after && after(); }}]); }
function end42() { const e = E42(), hx = hero.x, hy = hero.y - 14, ox = OLD26.x, oy = OLD26.y + 10;
  say2([['boy', 'Morning. The grey\'s come another row in the night.'], ['boy', 'It isn\'t even, though. It lies in streaks, like a broom\'s been through it.'], ['boy', 'Every streak runs the same way.']], () => {
    runCut([{at: 0, fn: () => { C42.pan = {x: hx, y: hy}; }}, {at: 0, dur: 4.5, during: k => { const q = k * k * (3 - 2 * k); C42.pan = {x: hx + (ox - hx) * q, y: hy + (oy - hy) * q}; }},
      {at: 4.6, fn: () => say('Up the fells. Right at the top, against the sky: something huge, sitting very still.', 4.2)},
      {at: 8.4, dur: 2.4, during: k => { const q = k * k * (3 - 2 * k); C42.pan = {x: ox + (hx - ox) * q, y: oy + (hy - oy) * q}; }},
      {at: 10.9, fn: () => { C42.pan = null; say2([['ranger', 'That a hill?'], ['boy', '...']], () => { e.done = 1; questSync(); saveGame('e42-done'); }); }}]); }); }
// ---- interactions -----------------------------------------------------------------------------------------------------------------
HIVES42.forEach(([x, y], i) => INTERACT.wild.push({x, y: y + 6, r: 15, badge: [x, y - 30],
  label: () => (i === LAST42 && on42() && E42().ph >= 2 && !E42().lifted && !E42().home) ? 'to lift' : 'to listen',
  when: () => in42() && !C42.carry && !(i === LAST42 && (E42().lifted || E42().home)) && (E42().ph || 0) >= 1,
  act() { const e = E42();
    if (i === LAST42 && on42() && e.ph >= 2) return lift42();
    if (hiveAlive42(i)) return say2([['boy', i === LAST42 ? 'Your ear to the box. Something in there, way down. Thin and shaky, like it\'s cold.' : 'Your ear to the box. A hum in there, slow and low, like someone humming in another room.']]);
    say2([['boy', ['Your ear to the box. Nothing. Not even the wood ticking.', 'Nothing. The lid\'s cold.', 'You knock on the lid, gently. Nothing knocks back.'][(C42.said.l = (C42.said.l || 0) + 1) % 3]]]); }}));
INTERACT.wild.push({x: CRATE42[0], y: CRATE42[1] + 6, r: 14, label: 'to sit', badge: [CRATE42[0], CRATE42[1] - 20], when: () => on42() && E42().ph === 1 && !!E42().met && !C42.carry, act() { sit42(); }});
INTERACT.wild.push({x: SH42.x, y: SH42.y + 10, r: 22, label: 'to set it down', badge: [SH42.x, SH42.y - 40], when: () => on42() && C42.carry && C42.p < .45, act() { home42(); }});
INTERACT.wild.push({x: SH42.x, y: SH42.y + 10, r: 22, label: 'to look', badge: [SH42.x, SH42.y - 40], when: () => !C42.carry && in42(), act() { const e = E42();
  if (e.home) return say2([['boy', ['A hive in the middle hole. Your hand on the stone: it\'s humming, a little, right through the wall.', 'Low and even. Still going.'][(C42.said.s = (C42.said.s || 0) + 1) % 2]]]);
  say2([['boy', 'A little stone house against the wall, waist high, with three arched holes in the front. All three empty. The stone\'s warm.']]); }});
// ---- hooks -------------------------------------------------------------------------------------------------------------------------
if (!window.__k42) {
  // the keeper: her old post-and-apple beats are off; she talks here now. By day at the hive row, at night by the shelter with a lamp.
  { const ke = INTERACT.wild.find(q => typeof q.x === 'function' && q.label === 'to talk' && Math.abs(q.x() - mend26.x) < 1 && Math.abs(q.y() - mend26.y) < 1);
    if (ke) { ke.act = function () { mend26.hop = .2; keep42Talk(mend26); }; ke.when = () => !C42.pan; } }
  for (const q of INTERACT.wild) if (q.label === 'to take a post' || q.label === 'to set the post') q.when = () => false;
  carry26 = false;
  { const q = INTERACT.wild.find(q => q.label === 'to make camp'); if (q) { const w0 = q.when; q.when = () => w0() && !(on42() && (E42().ph || 0) >= 1 && inOrchard42(hero.x, hero.y, 260)); } }
  { const na = nightActive; nightActive = function () { if (on42() && (E42().ph || 0) >= 1 && inOrchard42(hero.x, hero.y, 300)) return false; return na(); }; }
  // carrying: he walks at a little over half pace (a run is still faster, and frightens it)
  { const up0 = update; update = function (rdt) { const c = C42.carry && scene === 'wild', x0 = hero.x, y0 = hero.y; up0(rdt);
      if (c && scene === 'wild' && hero.moving && !hero.dodge && Math.abs(hero.kx) + Math.abs(hero.ky) < 18) { const dx = hero.x - x0, dy = hero.y - y0; if (Math.hypot(dx, dy) < 8) { hero.x = x0 + dx * .58; hero.y = y0 + dy * .58; } } }; }
  { const ct = camT; camT = function () { if (C42.pan && scene === 'wild') return [Math.round(C42.pan.x - W / 2), Math.round(C42.pan.y - H / 2)]; return ct(); }; }
  // the shelter is solid; you walk round it
  { const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild' && in42() && x > SH42.x - 19 && x < SH42.x + 20 && y > SH42.y - 9 && y < SH42.y + 1) return true; return wb(x, y); }; }
  const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild') return; const e = E42();
    const near = (x, y, r) => Math.abs(x - hero.x) < r && Math.abs(y - hero.y) < r * .75, nearC = (x, y, r) => Math.abs(x - cam.x - W / 2) < r && Math.abs(y - cam.y - H / 2) < r;
    if (!C42.fixed && typeof WL_READY !== 'undefined' && WL_READY) { C42.fixed = true; const drop = o => { const i = WL_OBJ.indexOf(o); if (i >= 0) WL_OBJ.splice(i, 1); const bk = WL_BUCK.get((o.x >> 8) + ',' + (o.y >> 8)); if (bk) { const j = bk.indexOf(o); if (j >= 0) bk.splice(j, 1); } };
      for (const o of WL_OBJ.slice()) { if (o.tag === 'tree' || o.tag === 'wall' || o.tag === 'arch' || /^wall/.test(o.s || '')) continue; if ((Math.abs(o.x - SH42.x) < 30 && o.y > SH42.y - 30 && o.y < SH42.y + 16) || HIVES42.some(([hx, hy]) => Math.abs(o.x - hx) < 14 && Math.abs(o.y - hy) < 12) || (Math.abs(o.x - CRATE42[0]) < 12 && Math.abs(o.y - CRATE42[1]) < 10)) drop(o); } }
    if (in42() && !C42.packs && typeof PK22 === 'object' && PK22.packs) { C42.packs = true; PK22.packs = PK22.packs.filter(q => !(q.x > 5240 && q.x < 5720 && q.y > 480 && q.y < 1220)); }
    if (!in42()) return;
    if (near(5470, 800, 560) || nearC(5470, 800, 400)) {
      HIVES42.forEach(([x, y], i) => items_.push({x, y, hw: 8, hh: 24, d: () => hiveDraw42(i)}));
      if (on42() && e.ph === 1) items_.push({x: CRATE42[0], y: CRATE42[1], hw: 7, hh: 10, d: crate42Draw});
      if (chNight() > .4 && (e.ph >= 2 || done42())) LANT42.forEach(([x, y], i) => { if (e.home && !done42() && i > 6) return; items_.push({x, y, hw: 5, hh: 18, d: () => lantern42(x, y, lantL42(i), i)}); });
      if (e.cols >= 4) items_.push({x: 5470, y: 518, hw: 320, hh: 4, d: lines42Draw}); }
    if (near(SH42.x, SH42.y, 420) || nearC(SH42.x, SH42.y, 300)) items_.push({x: SH42.x, y: SH42.y, hw: 20, hh: 30, d: shelter42Draw});
    if (C42.carry) { const up = hero.dir === 1 || hero.dir === 6 || hero.dir === 7; items_.push({x: hero.x, y: hero.y + (up ? -.3 : .3), hw: 8, hh: 24, d: carry42Draw}); }
    if (C42.pan && Math.hypot(cam.x + W / 2 - OLD26.x, cam.y + H / 2 - OLD26.y) < 400 && !(Math.abs(OLD26.x - hero.x) < 460 && Math.abs(OLD26.y - hero.y) < 345) && typeof old26Draw === 'function') items_.push({x: OLD26.x, y: OLD26.y + 10, hw: 80, hh: 46, d: old26Draw});
    if (near(5470, 800, 600) || nearC(5470, 800, 400) || C42.carry) items_.push({x: hero.x, y: hero.y + 4000, hw: 1, hh: 1, d: late42}); };
  const sa = story13After; story13After = function (dt) { sa(dt); if (!story.s17) return; const e = E42();
    for (let i = C42.rings.length - 1; i >= 0; i--) { C42.rings[i].t += dt; if (C42.rings[i].t > C42.rings[i].max) C42.rings.splice(i, 1); }
    au42Step();
    if (!in42()) return;
    // the keeper: by day at the hives, by night at the shelter with her lamp
    if (scene === 'wild') { const at = on42() && e.ph >= 2 && e.ph < 5 ? KEEP42.night : KEEP42.day; if (!(on42() && e.ph === 0)) { mend26.x = mend26.hx = at[0]; mend26.y = at[1]; mend26.face = at === KEEP42.night ? 1 : -1; } }
    if (!on42()) return;
    if (e.ph >= 2 && night42()) e.lt = (e.lt || 0) + dt;
    if ((e.ph === 2 || e.ph === 3) && hour > 4 && hour < 12) hour = 4;   // the night holds while the hive's out in it
    if (!e.ph && scene === 'wild' && !cut && !convo && inOrchard42(hero.x, hero.y, 50)) arrive42();
    if (e.ph === 1 && night42() && !cut && !convo && scene === 'wild') nightIn42(!e.met);
    if (C42.carry) carry42Step(dt); else if (e.lifted && !e.home) e.lifted = 0;
    if (C42.carry && !C42.said.calm && C42.p < .15 && !convo && !cut && party.some(m => m.id === 'ranger')) { C42.said.calm = 1; setTimeout(() => { if (!convo && !cut) say('Behind you, the Ranger is humming too. Lower, and nowhere near the same note.', 3.6); }, 500); }
    nt42Step(dt); };
  const qt0 = questText; questText = function () { if (!story.s17) return qt0(); const e = E42();
    if (done42()) { if (S17().e43 && S17().e43.done) return qt0(); return 'The grey streaks all point up the fells.'; }
    if (!on42()) return qt0();
    if (C42.carry) return C42.p > .55 ? 'It\'s shaking against your chest.' : 'Against your chest, a hum. The stone shelter by the wall.';
    if (e.ph >= 5) return 'Morning.';
    if (e.home) return 'The hum in the wall.';
    if (e.ph >= 2) return 'Lanterns in the grey rows, burning low.';
    if (e.ph === 1) return e.met ? 'The grey side\'s gone quiet.' : 'The orchard. Half of it has no colour left.';
    return 'The lanterns walked out of town. East of the wall, the orchard.'; };
  window.__k42 = {ev: s => eval(s)};
}

// =====================================================================================================================
// v0.29 · EP 16 "THE OLD ONE" (k43.js). M6, Kindlewick. Format break: dusk to dark, nothing is said.
//   Up the fells from the grey orchard, something as big as the hill lies still against the sky, half there: you can see the
//   grass through it. It remembers the sea. You sit (the Ranger sits too) from dusk to dark, and pictures pass over it: a tide,
//   something huge moving under green water, a far shore with lights, hands setting stones in a ring, grass bending behind
//   someone walking away fast. Its eye opens on the boy. At dark it turns its head down the hill, towards Kindlewick: the grey
//   isn't coming down the fells, it's coming up from under the square.
// Reuses k26: OLD26 (place), its INTERACT entry (act/label replaced), old26Draw (replaced), the S17().old26 flag (papermaker).
// Hand-off in: S17().e42.done. Hand-off out: S17().e43 = {done: 1} and S17().old26 = true.
// =====================================================================================================================
const E43 = () => { const s = S17(); if (!s.e43 || typeof s.e43 !== 'object') s.e43 = {}; return s.e43; };
const on43 = () => !!story.s17 && !!(S17().e42 && S17().e42.done) && !E43().done;
const done43 = () => !!(story.s17 && S17().e43 && S17().e43.done);
const dusk43 = () => hour >= 16.5 && hour <= 20.6;
// SIT43: the sit. t = seconds in, tau = head turned down (0..1), eye = open (0..1), look = pupil toward the boy (1) or the town (-1)
const SIT43 = {on: false, t: 0, T: 50, h0: 17, tau: 0, eye: 0, look: 0, bars: 0, pic: null, picA: 0, breath: 0};

// ---- art: a pixel buffer painter (ImageData), cached per night level / head turn ------------------------------------------------
const ART43 = (() => {
  const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mixc = (p, q, t) => p.map((v, i) => Math.round(v + (q[i] - v) * t));
  const night = (c, n) => { const M = [1 - .5 * n, 1 - .42 * n, 1 - .2 * n]; return mixc(c.map((v, i) => v * M[i]), [150, 176, 214], .22 * n); };
  // ghost sea-glass ramp: rim, lit, mid, shade, deep
  const RAMP = ['#f2f7f2', '#cfdedd', '#a7bcc4', '#8197a9', '#62738c'].map(hx), OUTL = hx('#3a4660'), PALE = hx('#eef6ee'), LICH = hx('#b8cbb4');
  const BW = 340, BH = 150, OX = 172, OY = 124;   // body canvas: local (0,0) = OLD26 at canvas (OX,OY)
  const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const seg = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l)); return [Math.hypot(px - ax - dx * t, py - ay - dy * t), t]; };
  const bodyTop = x => { const u = (x - 25) / 126; if (Math.abs(u) >= 1) return -1; const s = Math.sqrt(1 - u * u); return 104 * Math.pow(s, .85) * (1 + .05 * Math.sin(x * .045)) + (s > .3 ? 2.2 * Math.max(0, Math.sin(x * .33)) ** 4 : 0); };
  const bodyBot = x => { const u = (x - 25) / 126; return Math.abs(u) >= 1 ? -1 : 12 * Math.sqrt(1 - u * u); };
  // shape sample: returns v (0 top lit .. 1 bottom) or -1; part tags for detail
  function body(x, y) {
    const t = bodyTop(x); if (t > 0 && y >= -t && y <= bodyBot(x)) return {v: (y + t) / (t + bodyBot(x)), p: 'b', side: (x - 25) / 126};
    // the flipper, lying in the grass in front
    { const [d, s] = seg(x, y, -50, 2, -86, 13); if (d < 8 - s * 5) return {v: .25 + .6 * ((y - (2 + 11 * s)) / (16 - s * 10) + .5), p: 'f', side: -.6}; }
    // the tail, laid round the back end
    for (const [a, b, c, d_, r0, r1] of [[138, -14, 160, 2, 10, 7], [160, 2, 154, 16, 7, 4], [154, 16, 132, 20, 4, 2]]) { const [d, s] = seg(x, y, a, b, c, d_); const r = r0 + (r1 - r0) * s; if (d < r) return {v: .3 + .5 * ((d * Math.sign(y - (b + (d_ - b) * s)) / r) * .5 + .5), p: 't', side: .9}; }
    return null; }
  function head(x, y, tau) {  // neck + skull + snout, turned by tau (0 resting west, 1 down-left towards the town)
    const th = tau * .62, dir = [-Math.cos(th), Math.sin(th)], per = [dir[1], -dir[0]], hc = [-126 + tau * 8, -16 + tau * 20], fs = 1 - .22 * tau;
    { const [d, s] = seg(x, y, -78, -50, hc[0] + 8, hc[1] - 2); if (d < 19 - s * 5) return {v: (y - (-50 + (hc[1] + 48) * s) + (19 - s * 5)) / (2 * (19 - s * 5)), p: 'n', side: -.7}; }
    const qx = x - hc[0], qy = y - hc[1], a = (qx * dir[0] + qy * dir[1]) / fs, b = qx * per[0] + qy * per[1];
    const sk = (a / 21) ** 2 + (b / 17) ** 2, sn = ((a - 24) / 19) ** 2 + ((b - 2) / 11) ** 2;
    if (sk < 1 || sn < 1) return {v: Math.max(0, Math.min(1, (b + 17) / 32)), p: 'h', a, b, side: -.85};
    return null; }
  function paint(fn, w, h, ox, oy, n) {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const cx = cv.getContext('2d'), im = cx.createImageData(w, h), D = im.data;
    const S = new Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) S[j * w + i] = fn(i - ox, j - oy);
    const at = (i, j) => i >= 0 && j >= 0 && i < w && j < h ? S[j * w + i] : null;
    const put = (i, j, c, a) => { const k = (j * w + i) * 4; const q = night(c, n); D[k] = q[0]; D[k + 1] = q[1]; D[k + 2] = q[2]; D[k + 3] = a; };
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const s = S[j * w + i], lx = i - ox, ly = j - oy;
      if (!s) { // a soft fuzz just outside the top edge: it doesn't quite end
        const below = at(i, j + 1) || at(i, j + 2); if (below && below.v < .5 && (i + j) % 2 === 0 && hash(i, j) < .7) put(i, j, RAMP[1], 70); continue; }
      const up = at(i, j - 1); let v = s.v + (s.side || 0) * .12, c;
      if (!up && s.v < .6) { put(i, j, OUTL, 150); continue; }                                                  // the line against the land, top side only
      const lv = Math.max(0, Math.min(4.999, v * 5)), bi = lv | 0, fr = lv - bi;
      c = RAMP[Math.min(4, bi + (fr > .5 && ((i + j) % 2) ? 1 : 0))];
      if (!up || (j > 0 && !at(i, j - 2))) c = RAMP[0];
      if (s.p === 'b' || s.p === 'n') {
        if (((ly + 3 * Math.sin(lx * .07)) | 0) % 11 === 0 && s.v > .15 && s.v < .8) c = mixc(c, PALE, .45);            // light lines, as if through water
        if (hash(i >> 1, j >> 1) < .045 && s.v < .55) c = (hash(i, j) < .5 ? PALE : LICH);                               // barnacle and lichen
        if (s.p === 'b' && Math.abs(((lx + 200) % 36) - 18) < 1 && s.v > .1 && s.v < .7) c = mixc(c, RAMP[3], .35); }    // old plates, very faint
      if (s.p === 'h' && s.b > 3.5 && s.b < 5.2 && s.a > 8 && s.a < 40) c = RAMP[4];                                     // the long mouth
      if (s.p === 'h' && Math.hypot(s.a - 38, s.b + 1) < 1.6) c = RAMP[4];                                               // nostril
      let a = 235; if (s.v > .62) a = Math.round(235 * (1 - (s.v - .62) / .38 * .82));                                  // the bottom goes into the grass
      if (s.p === 'f' || s.p === 't') a = Math.min(a, 190);
      if (s.v > .8 && (i + j) % 2) a = Math.round(a * .5);
      put(i, j, c, a); }
    cx.putImageData(im, 0, 0); return cv; }
  const lvl = n => Math.max(0, Math.min(7, Math.round(n * 7)));
  const bodyC = {}, headC = {};
  return {BW, BH, OX, OY, head,
    body: n => bodyC[lvl(n)] || (bodyC[lvl(n)] = paint(body, BW, BH, OX, OY, lvl(n) / 7)),
    headCv: (tau, n) => { const k = Math.round(tau * 12) + ':' + lvl(n); return headC[k] || (headC[k] = paint((x, y) => head(x, y, Math.round(tau * 12) / 12), 150, 120, 172, 80, lvl(n) / 7)); },
    eyeAt: tau => { const th = tau * .62, dir = [-Math.cos(th), Math.sin(th)], per = [dir[1], -dir[0]], hc = [-126 + tau * 8, -16 + tau * 20], fs = 1 - .22 * tau, a = 4 * fs, b = -7;
      return [hc[0] + dir[0] * a + per[0] * b, hc[1] + dir[1] * a + per[1] * b]; }};
})();

// presence: hardly there by day, most there at dusk, a pale glow after dark
function pres43() { const n = chNight(); let p = hour < 15 || hour > 21.5 ? .42 : hour < 17.5 ? .42 + (hour - 15) / 2.5 * .48 : .9;
  if (n > .7 && !SIT43.on) p = .62; if (SIT43.on) p = .94; return p * (.9 + .1 * Math.sin(anim * .35)); }
// ---- the old one, redrawn: enormous, still, half there --------------------------------------------------------------------------
old26Draw = function () {
  const n = chNight(), P = pres43(), X = Math.round(OLD26.x) - ART43.OX, Y = Math.round(OLD26.y) - ART43.OY, B = ART43.body(n), Hc = ART43.headCv(SIT43.tau, n), t = anim;
  g.fillStyle = `rgba(20,14,40,${(.16 * P).toFixed(3)})`; for (let i = -150; i <= 160; i += 2) { const w = Math.sqrt(Math.max(0, 1 - ((i - 10) / 152) ** 2)) * 14; g.fillRect(OLD26.x + i, OLD26.y + 6 - w * .5, 2, w); }
  const strip = (cv, x0, y0, w, h) => { for (let r = 0; r < h; r += 2) { const wy = y0 + r, off = Math.round(Math.sin(wy * .13 + t * .9) * .8);
      g.globalAlpha = Math.max(0, Math.min(1, P * (.84 + .16 * Math.sin(wy * .21 - t * 1.1)))); g.drawImage(cv, 0, r, w, 2, x0 + off, wy, w, 2); } g.globalAlpha = 1; };
  strip(B, X, Y, ART43.BW, ART43.BH); strip(Hc, Math.round(OLD26.x) - 172, Math.round(OLD26.y) - 80, 150, 120);
  if (n > .3) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .1 * n * P; g.drawImage(B, X, Y); g.restore(); }
  // the eye: shut, a long lid line; open, a dark sea-green eye with a pale ring that knows you
  const [ex0, ey0] = ART43.eyeAt(SIT43.tau), ex = Math.round(OLD26.x + ex0), ey = Math.round(OLD26.y + ey0), e = SIT43.eye;
  g.globalAlpha = Math.min(1, P + .1);
  if (e < .08) { g.fillStyle = '#3a4660'; g.fillRect(ex - 4, ey, 9, 1); g.fillRect(ex - 5, ey - 1, 1, 1); g.fillRect(ex + 5, ey - 1, 1, 1); }
  else { const o = Math.max(1, Math.round(e * 3));
    for (let i = -5; i <= 5; i++) { const h = Math.round(Math.sqrt(Math.max(0, 1 - (i / 5.6) ** 2)) * o); if (h <= 0) continue;
      g.fillStyle = '#2a3348'; g.fillRect(ex + i, ey - h - 1, 1, h * 2 + 2); g.fillStyle = Math.abs(i) > 3 ? '#9cc8be' : '#3e6e6c'; g.fillRect(ex + i, ey - h, 1, h * 2); }
    const px = ex + Math.round(SIT43.look * 1.4) - (SIT43.look < 0 ? 1 : 0), py = ey + (SIT43.look ? 1 : 0) - (o > 1 ? 1 : 0);
    g.fillStyle = '#0e1a1e'; g.fillRect(px - 1, py - 1 + (o === 1 ? 1 : 0), 2, o > 1 ? 2 : 1); if (o > 1) { g.fillStyle = '#f4fbf4'; g.fillRect(px - 2, py - 1, 1, 1); }
    g.fillStyle = '#3a4660'; g.fillRect(ex - 4, ey - o - 1, 9, 1); }
  g.globalAlpha = 1;
  if (e > .08) glow(ex, ey, 12, 'rgba(160,220,206,A)', .18 * e * (.4 + n));
  // motes lift off its back and are gone
  for (let i = 0; i < 26; i++) { const lx = -96 + ((i * 97) % 236), per = 5 + (i % 4), k = ((t / per + i * .37) % 1), top = OLD26.y - (Math.max(0, (() => { const u = (lx - 25) / 126; return Math.abs(u) < 1 ? 104 * Math.pow(Math.sqrt(1 - u * u), .85) : 0; })()));
    const a = Math.sin(k * Math.PI) * .7 * P; if (a < .05) continue; g.fillStyle = `rgba(232,244,238,${a.toFixed(3)})`; g.fillRect(Math.round(OLD26.x + lx + Math.sin(t * .6 + i) * 3), Math.round(top - 4 - k * 34), 1, 1); }
  // anyone behind it shows through
  if (hero.y < OLD26.y + 8 && hero.y > OLD26.y - 120 && hero.x > OLD26.x - 170 && hero.x < OLD26.x + 170) { g.globalAlpha = .5; blitHero(hero.x, hero.y); g.globalAlpha = 1; }
  if (SIT43.breath > 0) glow(hero.x, hero.y - 14, 26, 'rgba(190,230,220,A)', .3 * SIT43.breath);
};

// ---- the pictures: soft painted vignettes in the dark over it (no words) --------------------------------------------------------
const PIC43 = (() => {
  const VW = 150, VH = 84, cv = document.createElement('canvas'); cv.width = VW; cv.height = VH; const c = cv.getContext('2d');
  const mask = document.createElement('canvas'); mask.width = VW; mask.height = VH; { const m = mask.getContext('2d'), BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (let y = 0; y < VH; y++) for (let x = 0; x < VW; x++) { const dx = Math.max(0, Math.abs(x + .5 - VW / 2) - (VW / 2 - 16)) / 16, dy = Math.max(0, Math.abs(y + .5 - VH / 2) - (VH / 2 - 14)) / 14, d = Math.hypot(dx, dy);
      if (1 - d > BY[(y % 4) * 4 + (x % 4)] / 16) { m.fillStyle = '#fff'; m.fillRect(x, y, 1, 1); } } }
  const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const hash = i => { const s = Math.sin(i * 127.1) * 43758.5; return s - Math.floor(s); };
  const bands = (y0, y1, cols) => { const n = cols.length; for (let y = y0; y < y1; y++) { const k = (y - y0) / (y1 - y0) * (n - 1), i = Math.min(n - 2, k | 0), f = k - i; R(0, y, VW, 1, (f > .5 && y % 2) || f > .8 ? cols[i + 1] : cols[i]); } };
  const P = {
    tide(t) { bands(0, 40, ['#5a4e78', '#8a6a8c', '#c88a8a', '#eab08a']); R(64, 30, 22, 10, '#f6d8a0'); R(60, 33, 30, 7, '#f6d8a0'); R(66, 28, 18, 2, '#f6d8a0');   // a low sun
      bands(40, 62, ['#6a6a8a', '#4e5a7a', '#3e4a6a']); for (let y = 41; y < 62; y += 3) { const w = 4 + (y - 40) * .7; R(75 - w / 2 + Math.sin(t * 2 + y) * 2, y, w, 1, '#f0c890'); }
      for (let y = 44; y < 62; y += 5) for (let x = (y * 7) % 13; x < VW; x += 22) R(x + ((t * 6 + y) % 22), y, 6, 1, '#7a84a4');
      bands(62, VH, ['#c8a87e', '#b8946c']); const reach = 62 + 8 + Math.sin(t * .9) * 7;                                  // the tide comes in and goes out
      c.fillStyle = '#5a6a8a'; for (let x = 0; x < VW; x++) { const yy = reach + Math.sin(x * .09 + t * .9) * 2.5; R(x, 62, 1, yy - 62, '#56648a'); R(x, yy, 1, 1, '#f4f0e4'); if (x % 3 === 0) R(x, yy - 2, 1, 1, '#c8d4e0'); } },
    under(t) { bands(0, VH, ['#6ab4a8', '#3e8a8c', '#2a6274', '#1e4058']); for (let i = 0; i < 6; i++) { const x0 = 10 + i * 26 + Math.sin(t * .5 + i) * 6; c.globalAlpha = .18; c.fillStyle = '#d8f4e0'; c.beginPath(); c.moveTo(x0, 0); c.lineTo(x0 + 8, 0); c.lineTo(x0 - 10, VH); c.lineTo(x0 - 18, VH); c.fill(); c.globalAlpha = 1; }
      for (let x = 0; x < VW; x += 2) R(x, 2 + Math.sin(x * .2 + t * 1.5) * 1.5, 2, 1, '#c8f0e0');
      const sx = -60 + ((t * 9) % 240), sy = 48;                                                                                // something huge, passing, slow
      c.fillStyle = '#163448'; for (let x = 0; x < 90; x++) { const h = Math.sqrt(Math.max(0, 1 - ((x - 45) / 45) ** 2)) * 13; c.fillRect(Math.round(sx + x), Math.round(sy - h), 1, Math.round(h * 1.6)); }
      R(sx + 86, sy - 3, 14, 5, '#163448'); R(sx - 14, sy - 8, 16, 3, '#163448'); R(sx - 20, sy - 11, 8, 3, '#163448'); R(sx - 20, sy - 3, 8, 3, '#163448'); R(sx + 40, sy + 8, 18, 3, '#1a3c50');
      for (let i = 0; i < 9; i++) { const fx = (hash(i) * VW + t * (8 + i)) % VW, fy = 14 + hash(i + 9) * 30 + Math.sin(t + i) * 2; R(fx, fy, 2, 1, '#e8f4d8'); }
      for (let i = 0; i < 7; i++) { const k = (t * .3 + hash(i + 3)) % 1; R(20 + hash(i + 5) * 110, VH - k * VH, 1, 1, '#a8e0d0'); } },
    shore(t) { bands(0, 46, ['#0e1428', '#1a2240', '#2a2e50']); for (let i = 0; i < 40; i++) { if (Math.sin(t * 2 + i * 3) > .6 && i % 3) continue; R(hash(i) * VW, hash(i + 40) * 36, 1, 1, i % 5 ? '#c8ccf0' : '#fff6d8'); }
      R(0, 40, VW, 6, '#141a2e'); for (let x = 0; x < VW; x += 1) R(x, 38 + Math.round(Math.sin(x * .05) * 2 + Math.sin(x * .17) * 1), 1, 3, '#141a2e');   // the far shore, low
      for (let i = 0; i < 14; i++) { const lx = 18 + i * 8.6 + hash(i) * 4, on = Math.sin(t * 1.3 + i * 2.1) > -.85; if (!on) continue; R(lx, 41, 1, 1, '#ffd890'); c.globalAlpha = .35; R(lx, 47 + (i % 3) * 2, 1, 6 + hash(i + 2) * 6, '#e8b870'); c.globalAlpha = 1; }
      bands(46, VH, ['#1e2644', '#141c34', '#0c1226']); for (let y = 48; y < VH; y += 4) for (let x = (y * 5) % 17; x < VW; x += 19) R(x + Math.sin(t + y) * 2, y, 5, 1, '#2e3a5e');
      const bx = 20 + ((t * 4) % 110); R(bx, 58, 1, 1, '#ffe0a0'); c.globalAlpha = .4; R(bx, 60, 1, 5, '#e0b070'); c.globalAlpha = 1; },
    hands(t) { bands(0, VH, ['#4a5a3a', '#5e6e42', '#6e7e4a']); for (let i = 0; i < 160; i++) { const x = hash(i) * VW, y = hash(i + 7) * VH; R(x, y, 1, 3, hash(i + 3) > .5 ? '#86965a' : '#3e4e30'); }
      const ring = []; for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + .3; ring.push([75 + Math.cos(a) * 54, 46 + Math.sin(a) * 20]); }
      ring.sort((p, q) => p[1] - q[1]); for (const [x, y] of ring) { R(x - 4, y - 9, 8, 10, '#8a8a84'); R(x - 4, y - 9, 8, 2, '#b4b4ac'); R(x + 2, y - 7, 2, 8, '#6a6a66'); R(x - 5, y, 10, 1, '#2e3626'); }
      const k = Math.min(1, t / 3.2), sx = 75, sy = 70 - 4 + (1 - k) * -10;                                            // the last stone, set in its place by two hands
      R(sx - 6, sy - 14, 12, 14, '#9a9890'); R(sx - 6, sy - 14, 12, 2, '#c0beb4'); R(sx + 3, sy - 12, 3, 12, '#74726c'); if (k >= 1) R(sx - 7, sy, 14, 1, '#2e3626');
      const lift = (1 - k) * 10 + (k >= 1 ? Math.min(6, (t - 3.2) * 4) : 0);
      for (const [hxs, d] of [[sx - 11, -1], [sx + 7, 1]]) { const hy = sy - 12 - (k >= 1 ? lift : 0);
        for (let yy = 0; yy < hy - 7; yy++) { const ox = Math.round((hy - 7 - yy) * .35 * d); R(hxs - 1 + ox, yy, 7, 1, yy > hy - 10 ? '#5a3e30' : (yy % 5 ? '#7a5a44' : '#6a4a38')); }   // arms reaching in from above
        R(hxs, hy - 7, 5, 9, '#d8a882'); R(hxs + (d < 0 ? 0 : 4), hy - 6, 1, 7, '#b88466'); R(hxs, hy + 2, 5, 1, '#b88466'); R(hxs + 1, hy - 7, 3, 1, '#ecc49e'); } },
    grass(t) { bands(0, VH, ['#6a7a4a', '#7e8e52', '#8a9a5a']); const k = t / 4.6, px = 75 + Math.sin(t * .8) * 6, head = VH + 6 - k * (VH + 40);    // a path bending away, fast, then springing back
      for (let i = 0; i < 520; i++) { const x = (hash(i) * (VW + 10)) - 5, y = hash(i + 11) * (VH + 8), dist = Math.abs(x - (px + (y - VH / 2) * .12)), on = y > head - 4;
        const since = on ? (y - head) / 40 : 0, bend = dist < 10 && on ? Math.max(0, 1 - since) * (10 - dist) / 10 : 0, sway = Math.sin(t * 2 + i) * .6;
        const dx = (x < px ? -1 : 1) * bend * 5 + sway; const col = hash(i + 4) > .55 ? '#b4c27a' : hash(i + 4) > .25 ? '#94a462' : '#5e6e3e';
        c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y - 7 + bend * 3), 1, 3); c.fillRect(Math.round(x + dx * .5), Math.round(y - 10 + bend * 4), 1, 3); c.fillRect(Math.round(x + dx), Math.round(y - 12 + bend * 5), 1, 2); }
      if (head > -10) for (let j = 0; j < 4; j++) R(px - 3 + j * 2 + Math.sin(t * 9 + j) , head - 3 - j, 1, 1, '#e8f0c8'); },
    town(t) { bands(0, VH, ['#0c1020', '#121a2c', '#18223a']); for (let x = 0; x < VW; x++) R(x, 12 + Math.round(Math.sin(x * .04) * 4 + Math.sin(x * .13)), 1, 3, '#1e2a40');   // the dark fells, and below, the town
      const cx = 75, cy = 52; c.fillStyle = '#20283e'; for (let y = -18; y <= 18; y++) { const w = 46 * Math.sqrt(1 - (y / 19) ** 2); c.fillRect(Math.round(cx - w), cy + y, Math.round(w * 2), 1); }
      for (let i = 0; i < 70; i++) { const a = hash(i) * Math.PI * 2, r = .32 + hash(i + 70) * .66, x = cx + Math.cos(a) * r * 44, y = cy + Math.sin(a) * r * 17; if (Math.sin(t * 1.7 + i) < -.9) continue; R(x, y, 1, 1, hash(i + 3) > .3 ? '#ffd27e' : '#ffefc0'); }
      const fade = Math.min(1, t / 4); for (let i = 0; i < 8; i++) { if (hash(i + 99) < fade) continue; R(cx - 6 + hash(i) * 12, cy - 3 + hash(i + 5) * 6, 1, 1, '#ffd27e'); }   // the square's lights, going out
      for (let i = 0; i < 16; i++) { const k = ((t * .22 + hash(i + 20)) % 1), x = cx - 5 + hash(i + 30) * 10 + Math.sin(t + i) * (2 + k * 6), y = cy + 2 - k * 40;     // grey, coming up out of the middle of it
        c.globalAlpha = Math.sin(k * Math.PI) * .7 * Math.min(1, t / 1.5); R(x, y, 2 + (k > .5 ? 1 : 0), 2, '#9a9a94'); } c.globalAlpha = 1; }};
  // r2 · the pictures rise in the water by its head: a soft, wavering edge, kept to the pond, rippled a pixel row by row (no window)
  const out = document.createElement('canvas'); out.width = VW; out.height = VH; const o = out.getContext('2d'), sm = mask.getContext('2d'), WAT = {k: '', a: null};
  const wat = (wx, wy) => { const k = wx + ',' + wy; if (WAT.k === k) return WAT.a; const A = new Float32Array(VW * VH);
    for (let y = 0; y < VH; y++) for (let x = 0; x < VW; x++) { let n = 0; for (const [dx, dy] of [[0, 0], [-5, 0], [5, 0], [0, -5], [0, 5], [-4, -4], [4, 4], [4, -4], [-4, 4]]) n += (typeof bits21 === 'function' && (bits21(wx + x + dx, wy + y + dy) & 1)) ? 1 : 0; A[y * VW + x] = n / 9; }
    WAT.k = k; WAT.a = A; return A; };
  function draw(name, t, a) { if (!name || a <= 0) return; c.clearRect(0, 0, VW, VH); P[name](t);
    const wx = Math.round(OLD26.x - 149 - VW / 2), wy = Math.round(OLD26.y - 84 - VH / 2), A = wat(wx, wy), id = sm.createImageData(VW, VH), d = id.data, T = performance.now() / 1000;
    for (let y = 0; y < VH; y++) for (let x = 0; x < VW; x++) { const u = (x + .5 - VW / 2) / 54, v = (y + .5 - VH / 2) / 33, r = Math.hypot(u, v), an = Math.atan2(v, u);
      const edge = 1 + .1 * Math.sin(3 * an + T * .7) + .07 * Math.sin(5 * an - T * .5 + 1) + .05 * Math.sin(9 * an + T * .9 + 2), k = Math.max(0, Math.min(1, (edge - r) / .38));
      const al = Math.round(k * k * (3 - 2 * k) * A[y * VW + x] * 6) / 6; d[(y * VW + x) * 4 + 3] = al * 255; }
    sm.putImageData(id, 0, 0); c.globalCompositeOperation = 'destination-in'; c.drawImage(mask, 0, 0); c.globalCompositeOperation = 'source-over';
    o.clearRect(0, 0, VW, VH); for (let y = 0; y < VH; y++) o.drawImage(cv, 0, y, VW, 1, Math.round(Math.sin(y * .45 + T * 2.2) * .9), y, VW, 1);
    const k = Math.max(0, Math.min(1, a)), rise = Math.round((1 - k) * 7);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = k * .82; g.drawImage(out, Math.round(wx - cam.x), Math.round(wy - cam.y) + rise);
    g.globalAlpha = k * .18; g.fillStyle = '#c8e4f0'; for (let y = 6; y < VH - 6; y += 7) { const xx = Math.round(wx - cam.x + VW / 2 - 30 + Math.sin(T * .8 + y) * 14); if (A[y * VW + VW / 2 | 0] > .9) g.fillRect(xx, Math.round(wy - cam.y) + rise + y, 12 + (y % 3) * 6, 1); }
    g.globalAlpha = 1; }
  return {draw, VW, VH, P};
})();
// timeline (seconds): [name, from, to]; each fades 1.4 s in and out
const TL43 = [['tide', 3.5, 10.5], ['under', 11.5, 18.5], ['shore', 21.5, 28.5], ['hands', 29.5, 35.2], ['grass', 34.8, 40], ['town', 43.2, 48.6]];
function tick43(T) { const s = SIT43, rg = party.find(q => q.id === 'ranger'); s.t = T;
  hour = Math.min(21.4, s.h0 + (21.4 - s.h0) * Math.max(0, Math.min(1, (T - 1) / 39)));
  s.bars = T < 2 ? T / 2 : T > 48.6 ? Math.max(0, (50 - T) / 1.4) : 1;
  s.eye = T < 18.5 ? 0 : T < 21 ? (T - 18.5) / 2.5 : T < 40 ? 1 - Math.max(0, Math.sin((T - 26) * 2.4)) * (T > 26 && T < 27.3 ? 1 : 0) : 1;   // one slow blink
  s.look = T < 18.5 ? 0 : T < 40.5 ? 1 : T < 41.2 ? 0 : -1;
  s.breath = T > 20 && T < 24 ? Math.sin((T - 20) / 4 * Math.PI) : 0;
  s.tau = T < 41 ? 0 : Math.min(1, (T - 41) / 3) ** .8 * (1 - 0) ;
  hero.x = OLD26.x - 6; hero.y = OLD26.y + 56; hero.dir = 1; hero.z = -4; hero.moving = false;
  if (rg) { rg.x = OLD26.x - 40; rg.y = OLD26.y + 60; rg.dir = 1; rg.moving = false; } }
function sit43() { const s = SIT43; s.on = true; s.t = 0; s.h0 = hour; talkClose && talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('sit43');
  runCut([{at: 0, dur: s.T, during: k => tick43(k * s.T)},
    {at: s.T + .05, fn: () => { tick43(s.T); s.on = false; s.bars = 0; hero.z = 0; hour = 21.4; document.body.classList.remove('sit43');
      const e = E43(); e.done = 1; e.at = Date.now(); S17().old26 = true; saveGame('e43'); questSync(); }}]); }
// the sit's frame: thin bars, the HUD gone, and the pictures
{ const so = storyOverlay; storyOverlay = function () { so(); const s = SIT43; if (!s.on && s.bars <= 0) return;
    if (s.on) for (const [nm, a, b] of TL43) { if (s.t < a || s.t > b) continue; const k = Math.min(1, (s.t - a) / 1.4, (b - s.t) / 1.4); PIC43.draw(nm, s.t - a, k); }
    if (s.bars > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#05040a'; const h = Math.round(s.bars * 12); g.fillRect(0, 0, W, h); g.fillRect(0, H - h, W, h); } }; }
{ const st = document.createElement('style'); st.textContent = 'body.sit43 #clockbox,body.sit43 #quest,body.sit43 #dials,body.sit43 #pad,body.sit43 #bub,body.sit43 #hint,body.sit43 #tip,body.sit43 #fsbtn,body.sit43 #helpbtn,body.sit43 #coins,body.sit43 #kc,body.sit43 #abtn,body.sit43 #pbtn{visibility:hidden!important}';
  document.head.appendChild(st); }
// camera: during the sit, it frames the whole of it and the sky over it
{ const ct = camT; camT = function () { if (SIT43.on && scene === 'wild') return [Math.round(OLD26.x - 4 - W / 2), Math.max(0, Math.round(OLD26.y + 64 - H + 8))]; return ct(); }; }

// ---- the act at its feet: replace k26's sit (k26 cut had words) ------------------------------------------------------------------
{ const ie = INTERACT.wild.find(q => q.x === OLD26.x && q.y === OLD26.y + 26);
  if (ie) { ie.y = OLD26.y + 30; ie.r = 36; ie.badge = [OLD26.x - 6, OLD26.y - 118];
    ie.label = () => on43() && dusk43() ? 'to sit' : 'to look';
    ie.act = function () { const s = S17();
      if (on43() && dusk43()) return sit43();
      if (done43() || s.old26) return say2([['boy', ["Its head's still turned down the hill. Towards the town.", "You can see the grass through it. It hasn't moved since.", 'The eye stays shut. One slow breath, then nothing for a long time.'][(OLD26.l = (OLD26.l || 0) + 1) % 3]]]);
      if (on43()) return say2([['boy', hour < 16.5 ? "Something as big as the hill it's lying on. You can see the grass through it." : "It's hardly there in the dark. Like breath on a window."], ['boy', hour < 16.5 ? "It isn't asleep. It's waiting for the light to go." : "Come back when the light's going."]]);
      return say2([['boy', "Something as big as the hill it's lying on. You can see the grass through it."], ['boy', "It doesn't look at you."]]); }; } }
// sit pose: he and the Ranger are down in the long grass
function tuft43(x, y) { const n = chNight(), dk = h => n > .2 ? nDim25(h, n) : h; for (let i = -7; i <= 7; i++) { const h = 6 + ((i * 7 + 3) % 4) - Math.abs(i) * .25; g.fillStyle = dk(i % 3 ? '#7e9a4c' : '#a0b860'); g.fillRect(x + i, Math.round(y - h), 1, Math.round(h)); }
  g.fillStyle = dk('#5e7a3a'); g.fillRect(x - 7, y - 2, 15, 2); }
// collision: the whole of where it lies (half there, but you can't walk into it); a gap is left round its tail end
{ const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild') { const dx = x - OLD26.x - 18, dy = y - OLD26.y + 2;
      if ((dx / 142) ** 2 + (dy / 24) ** 2 < 1) return true;
      if (Math.hypot(x - OLD26.x + 68, y - OLD26.y - 8) < 18) return true; }   // the flipper in the grass
    return wb(x, y); }; }
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !SIT43.on) return; const rg = party.find(q => q.id === 'ranger');
    items_.push({x: hero.x, y: hero.y + .5, hw: 8, hh: 8, d: () => tuft43(Math.round(hero.x), Math.round(hero.y) + 2)}); if (rg) items_.push({x: rg.x, y: rg.y + .5, hw: 8, hh: 8, d: () => tuft43(Math.round(rg.x), Math.round(rg.y) + 2)}); }; }
{ const sa = story13After; story13After = function (dt) { sa(dt); if (SIT43.on) tick43(SIT43.t); }; }
{ const qt0 = questText; questText = function () { if (!story.s17) return qt0(); const s = S17();
    if (done43()) { if (s.e44 && s.e44.done) return qt0(); return 'Under the square. That\'s where it looked.'; }
    if (on43()) return dusk43() || hour < 16.5 ? 'Up the fells, to the thing against the sky. Sit with it at dusk.' : 'Up the fells, to the thing against the sky. Come back at dusk.';
    return qt0(); }; }
window.__k43 = {ev: s => eval(s)};

// =====================================================================================================================
