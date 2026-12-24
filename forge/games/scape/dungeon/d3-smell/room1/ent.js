
// =====================================================================================================================
// Scape · Dungeon 3 · SMELL · the OUTSIDE ENTRANCE (23 Dec 2026). Rebuilt from the owner's entrance pick (refs n92 / d3-000):
// a golden-domed white-stone shrine at the top of a long pale stair, inside a dense hedge-maze garden (green and blue-violet foliage,
// small roses), amber twisted trees either side, hanging vines, light shafts from the top-left, small pillars at the foot.
// Beautiful outside; only a faint green haze seeps from the doorway. No enemies, no text.
// Layout is authored in the picture's own coordinates (720x720) and mapped to the world at half size: the picture's boy on the
// stair is ~50px tall there = ~25 world px here, the same as our boy (28).
// This file comes after d3.js: it takes over update / draw / walkable / camStep and hands Room 1 back its own (d3Update ...).
// =====================================================================================================================
const EO = [220, 100], EI = ix => EO[0] + ix / 2, EJ = iy => EO[1] + iy / 2;          // picture px -> world
const ENT = {ent: true, x0: 220, y0: 100, x1: 580, y1: 460, wallH: 0, start: [400, 412], door: [400, 247], seed: 92, obs: []};
const EP = {   // palette: sampled from the picture
  soil: '#3c3c30', soil2: '#483830', soil3: '#3c3c3c', soilD: '#2e2c26',
  g0: '#24543c', g1: '#246c3c', g2: '#287048', g3: '#3c6c3c', g4: '#688040', rim: '#a09848', rim2: '#c8c068', rimD: '#908838',
  b0: '#3c3c6c', b1: '#3c3c84', b2: '#483880', b3: '#3c5484', b4: '#406890', b5: '#8078a8', v0: '#543c54',
  t0: '#245454', t1: '#248484', t2: '#307888', t3: '#68c0c0', t4: '#78b8b8', t5: '#588888',
  path: '#f0f0cc', path2: '#fcfcd8', path3: '#e4e4c0', mort: '#b4b490', edge: '#787854', edge2: '#848460',
  dome: '#fcc000', dome2: '#f0c00c', domeL: '#fcfcb4', domeS: '#e4c03c', domeD: '#c09018', rib: '#8878b8', ribD: '#584880',
  col: '#78789c', colL: '#c8c8e0', colD: '#54546c', ivory: '#f0f0cc', door: '#2a2024', door2: '#3c3030',
  am: '#e89018', am2: '#e09028', amL: '#f8c050', amD: '#a86018', amDD: '#5c3818', fl: '#f0f8f8', flB: '#406890', pink: '#805860', pinkL: '#b08898', pinkD: '#543c54'};
const ETREES = [[240, 432, 1], [480, 432, -1], [110, 488, 1], [612, 488, -1]];   // picture coords of each trunk's foot, facing
const EPIL = [[279, 648], [441, 648]];                                            // the foot pillars (teal)
const ECOL = [[278, 346], [442, 346]];                                            // the shrine's front columns
function entWalk(x, y) {
  const ix = (x - EO[0]) * 2, iy = (y - EO[1]) * 2;
  let ok = (ix >= 306 && ix <= 414 && iy >= 300 && iy <= 650)                      // landing, stair, path
    || (ix >= 334 && ix <= 386 && iy >= 270 && iy <= 300)                          // the doorway
    || (ix >= 232 && ix <= 488 && iy >= 486 && iy <= 650)                          // the garden either side of the path (round the pillars)
    || (ix >= 196 && ix <= 524 && iy >= 360 && iy <= 486 && !(ix > 268 && ix < 300) && !(ix > 420 && ix < 452));   // round the trees (not through the stair rails)
  if (!ok) return false;
  for (const [px, py] of EPIL) if (Math.hypot(ix - px, (iy - py) * 1.6) < 22) return false;
  for (const [px, py] of ECOL) if (Math.hypot(ix - px, (iy - py) * 1.6) < 22) return false;
  for (const [px, py] of ETREES) if (Math.hypot(ix - px, (iy - py) * 1.8) < 26) return false;
  return true;
}
function walkable(x, y) { return D3.room && D3.room.ent ? entWalk(x, y) : d3Walkable(x, y); }

// ---- painting ------------------------------------------------------------------------------------------------------------------
function entPaint() {
  const c = hrCan(W, H), x = c.getContext('2d'), rng = mulberry(ENT.seed), P = (col, px, py, w = 1, h = 1) => { x.fillStyle = col; x.fillRect(Math.round(px), Math.round(py), w, h); };
  const X0 = EO[0], Y0 = EO[1], S = 360, inn = (px, py) => px >= X0 && px < X0 + S && py >= Y0 && py < Y0 + S;
  const clear = (px, py) => { const ix = (px - X0) * 2, iy = (py - Y0) * 2;                                 // the shrine, its stair and path stay open
    return (ix > 252 && ix < 468 && iy > 84 && iy < 352) || (ix > 286 && ix < 434 && iy > 340 && iy < 476) || (ix > 298 && ix < 422 && iy > 460) || (iy > 652) || ETREES.some(([tx, ty]) => Math.abs(ix - tx) < 34 && iy > ty - 70 && iy < ty + 8) || EPIL.some(([tx, ty]) => Math.abs(ix - tx) < 16 && iy > ty - 74 && iy < ty + 6); };
  // ---- the garden, painted here by hand in code (drawn from his picture by eye, never from its pixels): a dark soil ground,
  // long horizontal hedge tiers with bright clipped tops (a maze read as terraces), a thick layered carpet of overlapping foliage
  // clumps (deep green, blue-violet, teal) lit from the top-left, gathered into big groups with calmer soil between, roses in drifts.
  const GP = {soil: ['#36312a', '#3e362c', '#2e2a24', '#443a2e'],
    b: ['#24284a', '#2e3464', '#383f78', '#44508a', '#5a66a2', '#7e88ba'], t: ['#1a4246', '#225a62', '#2c7076', '#3e8c8e', '#66b2aa', '#92d0c2'],
    g: ['#1a4430', '#225c36', '#2c7240', '#3e8a3e', '#86a640', '#c2c858'], rim: ['#cac65a', '#b0a846', '#7e7432', '#e2dc78']};
  const XA = X0 - 40, YA = Y0 - 40, SA = S + 80;
  const sn = (px, py, s) => { const a = Math.sin(px * .9 / s + Math.sin(py * .7 / s) * 1.7) * .5 + Math.sin(py * 1.1 / s - px * .37 / s + 2.3) * .5; return .5 + .5 * a; };
  const dens = (px, py) => .55 * sn(px, py, 31) + .45 * sn(px + 77, py - 41, 13);                                    // where the carpet is thick
  const famAt = (px, py) => { const n = sn(px + 300, py + 120, 26) * .7 + sn(px - 50, py + 9, 9) * .3; return n < .42 ? 'b' : n < .6 ? 't' : 'g'; };
  x.fillStyle = GP.soil[0]; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 7000; i++) { const r = rng(); P(r < .4 ? GP.soil[1] : r < .75 ? GP.soil[2] : GP.soil[3], XA + rng() * SA, YA + rng() * SA, rng() < .3 ? 2 : 1, 1); }
  // a clump: an overlapping mound of leaves, dark underside, mid body, leaf dabs, a lit crest on its top-left
  const clump = (cx, cy, rx, ry, f) => { const C = GP[f], top = f === 'g' ? GP.g[4] : C[4], crest = f === 'g' ? GP.g[5] : rng() < .45 ? GP.g[4] : C[5];
    for (let yy = -ry; yy <= ry; yy++) { const hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (yy / (ry + .5)) ** 2))); if (hw <= 0) continue; const t = (yy + ry) / (2 * ry);
      P(t > .75 ? C[0] : C[1], cx - hw, cy + yy, hw * 2 + 1, 1); }
    const n = Math.round(rx * ry * .55);
    for (let k = 0; k < n; k++) { const a = rng() * 6.283, d = Math.sqrt(rng()), px = cx + Math.cos(a) * d * rx, py = cy + Math.sin(a) * d * ry, up = (cy - py) / ry - (px - cx) / rx * .5;
      const c = up > .55 ? (rng() < .5 ? crest : top) : up > .1 ? (rng() < .6 ? C[3] : C[2]) : up > -.5 ? C[2] : C[0];
      P(c, px, py, rng() < .6 ? 2 : 1, 1); if (up > .1 && rng() < .3) P(C[1], px + 1, py + 1, 1, 1); }
    for (let k = 0; k < rx * .4; k++) { const sy = cy - ry * rng() * .8, sx = cx - rx * .7 + rng() * rx * 1.1; P(rng() < .5 ? C[3] : C[2], sx, sy, 3 + Math.floor(rng() * 3), 1); }   // leaf streaks
    for (let k = 0; k < rx; k++) P(C[0], cx - rx * .8 + rng() * rx * 1.6, cy + ry * (.7 + rng() * .3), 2, 1); };
  // the hedge tiers: long horizontal runs, gaps between, a few short drops joining them (the maze, read as terraces)
  const tiers = [];
  for (let k = 0, ty = Y0 - 22; ty < Y0 + S + 20; k++, ty += 24 + Math.round(rng() * 6)) { let tx = XA - rng() * 40;
    while (tx < XA + SA) { const L = 46 + rng() * 120, gap = 10 + rng() * 22; tiers.push([tx, ty, L, rng() < .32 ? 18 + rng() * 6 : 0]); tx += L + gap; } }
  const hedgeRun = (tx, ty, L) => {                                                         // one run: a band of green/teal mounds, a bright clipped top, its shadow
    const segs = []; for (let xx = tx; xx < tx + L; xx += 2) if (!clear(xx, ty) && !clear(xx, ty - 6)) segs.push(xx);
    if (segs.length < 4) return;
    for (const xx of segs) { P('rgba(18,14,10,.6)', xx, ty + 7, 2, 3); P(GP.g[0], xx, ty - 3, 2, 10); }
    for (let i = 0; i < segs.length; i += 3) { const xx = segs[i]; clump(xx + 1, ty + 2, 4 + rng() * 2, 4, rng() < .25 ? 't' : rng() < .2 ? 'b' : 'g'); }
    for (const xx of segs) { if (rng() < .12) continue; P(rng() < .55 ? GP.rim[0] : GP.rim[1], xx, ty - 5 + (rng() < .25 ? 1 : 0), 2, 2); if (rng() < .35) P(GP.rim[3], xx, ty - 4, 1, 1); P(GP.rim[2], xx, ty - 3, 2, 1); } };
  const hedgeDrop = (tx, ty, L) => { for (let yy = ty; yy < ty + L; yy += 2) { if (clear(tx, yy)) return; P('rgba(18,14,10,.5)', tx + 4, yy, 2, 2); P(GP.g[1], tx - 2, yy, 6, 2); if (rng() < .7) P(GP.rim[1], tx - 3, yy, 1, 2); if (rng() < .5) P(GP.g[3], tx, yy, 2, 1); } };
  // the carpet: clumps sorted back to front, thick where dens() is high, sparse tufts in the calm soil between
  const cl = [];
  for (let i = 0; i < 3400; i++) { const px = XA + rng() * SA, py = YA + rng() * SA; if (clear(px, py)) continue; const d = dens(px, py);
    if (d > .28 + rng() * .14) cl.push([px, py, 6 + Math.round(d * 9 * (.6 + rng() * .5)), 3 + Math.round(d * 3 * (.6 + rng() * .4)), famAt(px, py)]);
    else if (rng() < .25) P(rng() < .5 ? GP.g[1] : GP.b[1], px, py, 2, 1); }
  cl.sort((a, b) => a[1] - b[1]);
  let ci = 0; const tierSorted = tiers.slice().sort((a, b) => a[1] - b[1]);
  for (const [tx, ty, L, drop] of tierSorted) { while (ci < cl.length && cl[ci][1] < ty - 2) { const [a, b, c, d, f] = cl[ci++]; if (!clear(a + c, b) && !clear(a - c, b)) clump(a, b, c, d, f); } hedgeRun(tx, ty, L); if (drop) hedgeDrop(tx + L - 2, ty + 3, drop); }
  while (ci < cl.length) { const [a, b, c, d, f] = cl[ci++]; if (!clear(a + c, b) && !clear(a - c, b)) clump(a, b, c, d, f); }
  // roses: big white-blue blooms, in drifts on the thick carpet and along hedge tops (more of them up the garden, toward the shrine)
  const rose = (px, py) => { px = Math.round(px); py = Math.round(py);
    P('#22223e', px - 4, py + 3, 9, 2); P('#3a3c78', px - 4, py - 3, 9, 6); P('#3a3c78', px - 3, py - 4, 7, 9); P('#2e5274', px - 3, py - 3, 7, 7); P('#526488', px - 3, py - 3, 6, 5); P('#cad4e4', px - 2, py - 2, 5, 4); P('#8c90b0', px - 1, py - 1, 3, 2);
    P('#8c90b0', px - 2, py - 4, 4, 1); P('#cad4e4', px - 2, py - 3, 3, 1); P('#cad4e4', px - 3, py - 2, 1, 2); P('#cad4e4', px - 1, py - 1, 3, 1); P('#cad4e4', px + 2, py - 2, 1, 2); P('#f6f8fc', px - 1, py - 2, 1, 1);
    P('#cad4e4', px - 2, py + 1, 3, 1); P('#8c90b0', px + 1, py + 1, 2, 1); P('#3a3c78', px, py, 1, 1); P(GP.g[1], px + 4, py + 1, 3, 2); P(GP.g[3], px - 6, py + 2, 3, 1); };
  for (let i = 0; i < 70; i++) { const cx = XA + rng() * SA, cy = YA + rng() * SA * (rng() < .6 ? .55 : 1); if (dens(cx, cy) < .5 || clear(cx, cy)) { i -= rng() < .8 ? 1 : 0; continue; }
    const n = 2 + Math.floor(rng() * 4); for (let k = 0; k < n; k++) { const px = cx + (rng() - .5) * 22, py = cy + (rng() - .5) * 12; if (clear(px, py) || clear(px + 5, py + 4) || clear(px - 5, py - 4)) continue; rose(px, py); } }
  for (let i = 0; i < 900; i++) { const px = XA + rng() * SA, py = YA + rng() * SA; if (clear(px, py) || clear(px, py + 6) || dens(px, py) < .3) continue;   // fern sprigs and tendrils catching the light
    const L = 3 + Math.floor(rng() * 5), dx = rng() < .5 ? -1 : 1, warm = famAt(px, py) !== 'b' || rng() < .35;
    for (let k = 0; k < L; k++) { const yy = py + k, xx = px + (k > 1 && rng() < .4 ? dx : 0); P(k === 0 ? (warm ? GP.g[5] : GP.t[5]) : warm ? (k % 2 ? GP.g[4] : GP.g[3]) : GP.t[4], xx, yy); if (k % 2 === 0 && warm) P(rng() < .5 ? GP.rim[0] : GP.g[4], xx + dx, yy); } }
  for (let i = 0; i < 120; i++) { const px = X0 + rng() * S, py = Y0 + rng() * S; if (clear(px, py) || dens(px, py) < .45) continue; P(rng() < .5 ? GP.rim[3] : '#e8a040', px, py); }   // tiny yellow blossoms
  for (let i = 0; i < 40; i++) { let vx = X0 + rng() * S, vy = Y0 + rng() * S; if (clear(vx, vy)) continue; const L = 6 + rng() * 12;   // vines trailing down the hedge faces
    for (let k = 0; k < L; k++) { if (clear(vx, vy + k)) break; P(k % 4 ? GP.g[2] : GP.g[4], vx, vy + k); if (k % 3 === 1) P(rng() < .5 ? GP.rim[2] : GP.g[4], vx + (rng() < .5 ? -1 : 1), vy + k); vx += rng() < .25 ? (rng() < .5 ? -1 : 1) : 0; } }
  // the courtyard ground round the shrine and stair: dark soil, grassy, a few flowers
  // ---- the path (picture y 470..650): pale cobbles, darker worn edges, moss creeping in
  const pL = EI(306), pR = EI(414);
  const cobble = (L, T, R, B, keep) => {   // his path: a pale cream crazy-paving, small irregular stones with grey-green gaps
    for (let yy = T; yy < B; yy++) for (let xx = L; xx < R; xx++) if (!keep || keep(xx, yy)) P((xx + yy) % 3 ? '#9e9e7d' : '#7e8370', xx, yy);
    for (let n = 0; n < (R - L) * (B - T) * .5; n++) { const xx = L + rng() * (R - L), yy = T + rng() * (B - T); if (keep && !keep(xx, yy)) continue; const r = rng(), w = rng() < .5 ? 3 : 2;
      P(r < .3 ? '#f8f7cd' : r < .55 ? '#e3e1bc' : r < .8 ? '#fdfcdb' : '#c7c59f', Math.min(xx, R - w), yy, w, rng() < .6 ? 2 : 1); } };
  cobble(pL, EJ(470), pR, EJ(652));
  for (let yy = EJ(470); yy < EJ(652); yy++) { P(EP.edge, pL - 2, yy, 2, 1); P(EP.edge, pR, yy, 2, 1); if (rng() < .5) P(EP.edge2, pL, yy); if (rng() < .5) P(EP.edge2, pR - 1, yy); }
  for (let i = 0; i < 70; i++) { const side = rng() < .5, px = side ? pL + rng() * 7 : pR - rng() * 7, py = EJ(470) + rng() * 90; P(rng() < .5 ? EP.g3 : EP.g4, px, py, rng() < .5 ? 2 : 1, 1); if (rng() < .2) P(EP.rim, px, py - 1); }
  for (let i = 0; i < 18; i++) { let vx = rng() < .5 ? pL - 2 : pR + 2, vy = EJ(350) + rng() * 140; const sgn = vx < 400 ? 1 : -1, L = 5 + rng() * 14;   // creepers reaching onto the stone
    for (let k = 0; k < L; k++) { P(k % 3 ? EP.g1 : EP.rimD, vx, vy); if (k % 3 === 0) P(rng() < .5 ? EP.g4 : EP.rim, vx, vy - 1, 2, 1); vx += sgn; vy += Math.sin(k * .8 + i) > .5 ? 1 : Math.sin(k * .8 + i) < -.5 ? -1 : 0; } }
  for (let i = 0; i < 14; i++) { const px = pL + 4 + rng() * (pR - pL - 8), py = EJ(480) + rng() * 80; P(EP.mort, px, py, 2, 1); }   // worn stones
  // ---- the stair (picture y 340..470): wide pale steps, a shadow line under each nose; ivory balustrades curving out at the foot
  const sL = EI(300), sR = EI(420);
  for (let yy = EJ(340), n = 0; yy < EJ(470); yy += 4, n++) { P(EP.path2, sL, yy, sR - sL, 2); P(EP.path3, sL, yy + 2, sR - sL, 1); P(EP.edge, sL, yy + 3, sR - sL, 1);
    for (let k = 0; k < 4; k++) if (rng() < .5) P(EP.mort, sL + rng() * (sR - sL), yy + 1); }
  cobble(sL + 2, EJ(398), sR - 2, EJ(410));   // his mid-flight landing
  for (let i = 0; i < 26; i++) { const side = rng() < .5, px = side ? sL + rng() * 8 : sR - rng() * 8, py = EJ(345) + rng() * 62; P(rng() < .6 ? EP.g3 : EP.rimD, px, py, rng() < .5 ? 2 : 1, 1); }   // moss in the corners
  // ---- the landing and the shrine's round plinth (picture y 290..345)
  for (let yy = EJ(296); yy < EJ(342); yy++) { const t = (yy - EJ(296)) / (EJ(342) - EJ(296)), hw = 34 + 20 * Math.sqrt(Math.max(0, 1 - ((t - .5) * 2) ** 2)); P(t > .85 ? EP.edge : t > .7 ? EP.mort : EP.path3, 400 - hw, yy, hw * 2, 1);
    if (t < .12) P(EP.mort, 400 - hw, yy, hw * 2, 1); }
  cobble(400 - 54, EJ(298), 400 + 54, EJ(336), (xx, yy) => { const t = (yy - EJ(296)) / (EJ(342) - EJ(296)); return Math.abs(xx - 400) < 34 + 20 * Math.sqrt(Math.max(0, 1 - ((t - .5) * 2) ** 2)) - 1; });
  // ---- the shrine (his picture x 262..458, y 100..300): a round mauve plinth, an OPEN arcade under a squat gold dome, vines choking it
  const DK = '#2a2024', MV = '#775250', MV2 = '#896767', MVD = '#5d4036', LAV = '#877986', LAVL = '#a8a0c0';
  for (let yy = EJ(214); yy < EJ(300); yy++) { const t = (yy - EJ(214)) / (EJ(300) - EJ(214)), hw = 50 * Math.sqrt(Math.max(0, 1 - ((t - .55) * 1.8) ** 2)) + 6;   // the round plinth behind
    P(t > .8 ? MVD : MV, 400 - hw, yy, hw * 2, 1); P(MV2, 400 - hw, yy, 3, 1); P(MVD, 400 + hw - 3, yy, 3, 1); }
  const ax0 = EI(292), ax1 = EI(428), ay0 = EJ(222), ay1 = EJ(298);
  P(DK, ax0, ay0, ax1 - ax0, ay1 - ay0);                                                           // the dark inside of the arcade
  for (let i = 0; i < 60; i++) P(rng() < .5 ? '#3c3030' : '#342a2c', ax0 + rng() * (ax1 - ax0), ay0 + 4 + rng() * (ay1 - ay0 - 4), 2, 1);
  const slim = (cxp) => { const X = Math.round(EI(cxp)); P('#54546c', X - 3, ay0 + 5, 6, ay1 - ay0 - 7); P(LAV, X - 2, ay0 + 5, 4, ay1 - ay0 - 7); P(LAVL, X - 1, ay0 + 5, 1, ay1 - ay0 - 7); P('#dcdcec', X, ay0 + 5, 1, ay1 - ay0 - 7);
    P(EP.ivory, X - 4, ay0 + 3, 8, 3); P(EP.mort, X - 4, ay0 + 5, 8, 1); P(EP.ivory, X - 4, ay1 - 3, 8, 3); P(EP.edge, X - 4, ay1, 8, 1); };
  for (const c0 of [302, 324, 396, 418]) slim(c0);
  // the doorway arch (x 334..386): the trigger; a pale seated figure in its niche, half in the dark
  const dx0 = EI(338), dx1 = EI(382), dy0 = EJ(248), dy1 = EJ(298);
  for (let yy = dy0 - 5; yy < dy1; yy++) { const t = yy - (dy0 - 5), hw = t < 6 ? Math.round((dx1 - dx0) / 2 * Math.sqrt(t / 6)) + 1 : (dx1 - dx0) / 2 + 1; P(EP.ivory, 400 - hw - 2, yy, 2, 1); P(EP.ivory, 400 + hw, yy, 2, 1); P('#1c1618', 400 - hw, yy, hw * 2, 1); }
  { const fx = 400, fy = dy0 + 4; P('#c8c098', fx - 3, fy, 6, 6); P('#f0ecc8', fx - 2, fy, 4, 5); P('#e1d68d', fx - 1, fy - 1, 2, 1); P('#56668a', fx - 5, fy + 6, 10, 6); P('#8f93ae', fx - 4, fy + 6, 3, 5); P('#f0ecc8', fx - 3, fy + 6, 1, 1); P('#3e417e', fx + 2, fy + 7, 3, 5); P('#c0bd6e', fx - 1, fy + 8, 2, 2); P('#f7c11d', fx - 6, fy + 11, 12, 1); P('#7a672e', fx - 6, fy + 12, 12, 1); }
  // the entablature over the arcade: lavender with a gold cornice
  P('#54546c', ax0 - 4, ay0 - 2, ax1 - ax0 + 8, 7); P(LAV, ax0 - 4, ay0 - 2, ax1 - ax0 + 8, 5); P(LAVL, ax0 - 4, ay0 - 2, ax1 - ax0 + 8, 1); P(EP.domeD, ax0 - 4, ay0 + 3, ax1 - ax0 + 8, 1); P(EP.dome, ax0 - 4, ay0 + 4, ax1 - ax0 + 8, 1);
  for (let xx = ax0 - 2; xx < ax1 + 2; xx += 4) P('#c0bd6e', xx, ay0, 2, 1);
  // ---- the back columns (picture x 266..292 / 430..456, y 165..272): lavender fluted shafts, cream capitals
  const column = (cx, top, bot) => { const X = EI(cx), T = EJ(top), B = EJ(bot);
    P(EP.colD, X - 6, T + 4, 12, B - T - 4); P(EP.col, X - 5, T + 4, 9, B - T - 4); P(EP.colL, X - 3, T + 4, 3, B - T - 4); P('#dcdcec', X - 2, T + 4, 1, B - T - 4); P(EP.colD, X + 3, T + 4, 2, B - T - 4); P('#3e417e', X - 5, T + 4, 1, B - T - 4);
    P(EP.ivory, X - 8, T, 16, 5); P(EP.path2, X - 7, T, 14, 1); P(EP.mort, X - 8, T + 4, 16, 1); P(EP.ivory, X - 8, B - 3, 16, 4); P(EP.edge, X - 8, B, 16, 1); };
  column(278, 170, 290); column(442, 170, 290);
  // ---- the squat dome (picture x 288..432, y 118..222): gold panels, cream checker glare upper-left, mauve ribs, a pink-lavender shade right
  const cx = 400, cy = EJ(222), rx = 37, ry = 41;
  for (let yy = cy - ry; yy <= cy; yy++) { const t = (cy - yy) / ry, hw = Math.round(rx * Math.sqrt(1 - t * t)); for (let xx = cx - hw; xx <= cx + hw; xx++) { const u = (xx - cx) / (hw || 1);
      let col = u < -.55 ? ((xx + yy) % 2 ? EP.domeL : '#f5d85d') : u < -.05 ? ((xx + yy) % 2 ? EP.dome : EP.domeL) : u < .45 ? EP.dome : u < .75 ? ((xx + yy) % 2 ? EP.dome2 : '#dfbe58') : ((xx + yy) % 2 ? MV2 : '#9b7f76');
      if (t > .8 && u < .3) col = (xx + yy) % 2 ? EP.domeL : '#fcfbab'; if (Math.abs(u) > .93) col = LAV; P(col, xx, yy); } }
  for (const ru of [-.72, -.36, 0, .36, .72]) for (let yy = cy - ry + 2; yy <= cy; yy++) { const t = (cy - yy) / ry, hw = rx * Math.sqrt(1 - t * t); P(ru > .5 ? MV : LAV, Math.round(cx + ru * hw), yy); if (Math.abs(ru) < .1) P(LAVL, cx - 1, yy); }   // ribs
  for (const tt of [.28, .6]) { const yy = Math.round(cy - tt * ry), hw = Math.round(rx * Math.sqrt(1 - tt * tt)); P(LAV, cx - hw, yy, hw * 2 + 1, 1); }
  P(LAV, cx - rx - 3, cy - 1, rx * 2 + 7, 4); P(LAVL, cx - rx - 3, cy - 1, rx * 2 + 7, 1); P(EP.domeD, cx - rx - 3, cy + 3, rx * 2 + 7, 1);
  P(EP.domeD, cx - 2, cy - ry - 6, 5, 6); P(EP.dome, cx - 1, cy - ry - 6, 2, 5); P(EP.domeL, cx - 1, cy - ry - 9, 2, 3); P(EP.dome, cx, cy - ry - 11, 1, 2);
  // gold-and-green vines choking the arcade and the entablature (his: thick gold stems with green leaves curling over the openings)
  for (let i = 0; i < 34; i++) { let vx = ax0 - 4 + rng() * (ax1 - ax0 + 8), vy = ay0 - 2 + rng() * 4; const L = 10 + rng() * 30; if (Math.abs(vx - 400) < 12 && rng() < .7) continue;
    for (let k = 0; k < L; k++) { P(k % 4 ? '#c0bd6e' : '#7a672e', vx, vy); if (rng() < .6) P(k % 2 ? '#dfbe58' : '#7a672e', vx + 1, vy); if (k % 3 === 0) P(rng() < .5 ? '#1e6b44' : '#39641e', vx + (rng() < .5 ? -2 : 1), vy, 2, 2); if (k % 7 === 3) P('#608142', vx - 1, vy + 1, 3, 1);
      vx += Math.sin(k * .5 + i * 1.7) > .3 ? 1 : Math.sin(k * .5 + i * 1.7) < -.3 ? -1 : 0; vy += rng() < .8 ? 1 : 0; if (vy > ay1) break; } }
  for (const c0 of [278, 442]) for (let k = 0; k < 56; k++) { const yy = EJ(150) + k * 1.2, xx = EI(c0) + Math.round(Math.sin(k * .45) * 6); P(k % 4 ? '#c0bd6e' : '#1e6b44', xx, yy); if (k % 4 === 0) P(rng() < .5 ? '#39641e' : '#608142', xx + 1, yy, 2, 2); if (k % 5 === 0) P('#dfbe58', xx - 1, yy); }
  for (let i = 0; i < 40; i++) { const a = rng() * 3.14, px = cx + Math.cos(a) * (rx + 2) * (rng() < .5 ? 1 : -1), py = cy - Math.sin(a) * 8 - 2; P(rng() < .5 ? '#1e6b44' : '#366242', px, py, 2, 2); if (rng() < .4) P('#c0bd6e', px, py - 1); }
  // ---- the bottom railing (picture y 652..700): mauve posts and a fretwork rail, a gilt boss in the middle
  for (let xx = EI(200); xx < EI(520); xx++) { const u = xx - EI(200); P(EP.pinkD, xx, EJ(660), 1, 2); P(u % 6 < 3 ? EP.pink : EP.pinkL, xx, EJ(662), 1, 1); P(EP.pinkD, xx, EJ(676), 1, 2); if (u % 6 === 0) P(EP.pink, xx, EJ(664), 1, 6); if (u % 6 === 3) P(EP.pinkL, xx, EJ(666), 1, 3); }
  for (const px of [EI(204), EI(516), EI(300), EI(420)]) { P(EP.pinkD, px - 2, EJ(650), 5, 14); P(EP.pinkL, px - 1, EJ(650), 2, 12); P(EP.am2, px - 1, EJ(648), 3, 2); }
  P(EP.amD, 396, EJ(658), 9, 8); P(EP.am, 397, EJ(658), 7, 6); P(EP.amL, 399, EJ(659), 3, 2); P(EP.g3, 392, EJ(664), 4, 2); P(EP.g3, 405, EJ(664), 4, 2);
  x.fillStyle = 'rgba(0,0,0,0)';
  return c;
}
// the stair's balustrades on their own layer, sorted with the trees (his rails sit in front of the inner trees)
function entRails() {
  const c = hrCan(W, H), x = c.getContext('2d'), rng = mulberry(31), P = (col, px, py, w = 1, h = 1) => { x.fillStyle = col; x.fillRect(Math.round(px), Math.round(py), w, h); };
  const sL = EI(300), sR = EI(420);
  const rail = (sx) => {   // his: a chunky ivory balustrade, stacked blocks with a lavender shadow side, that sweeps out in an S to a scroll at the foot
    for (let t = 0; t <= 1; t += .008) { const yy = EJ(366) + t * 52, xx = sx * (3 + Math.sin(t * 3.4 - .3) * 9 + t * t * 12); const bx = sx < 0 ? sL + xx : sR + xx, band = Math.floor(t * 9) % 2;
      P('#877986', bx - 3, yy, 7, 2); P(band ? EP.ivory : '#e1d68d', bx - 3 + (sx < 0 ? 0 : 1), yy, 5, 2); P('#fcfbab', bx - 2 + (sx < 0 ? 0 : 1), yy, 2, 1); P(sx < 0 ? '#54546c' : '#877986', sx < 0 ? bx - 3 : bx + 3, yy, 1, 2); if (Math.floor(t * 18) % 4 === 0) P('#9b8e52', bx - 3, yy, 7, 1); }
    const fx = sx < 0 ? sL - 22 : sR + 22, fy = EJ(470);
    for (let a = 0; a < 6.6; a += .12) { const r = 5 - a * .6; P(a > 3 ? '#e1d68d' : EP.ivory, fx + Math.cos(a) * r * sx - 1, fy - 8 + Math.sin(a) * r, 2, 2); }   // the scroll
    P('#877986', fx - 5, fy - 3, 10, 5); P(EP.ivory, fx - 5, fy - 4, 10, 3); P(EP.edge, fx - 5, fy + 1, 10, 1); P(EP.domeS, fx - 5, fy - 4, 10, 1);
    for (let k = 0; k < 14; k++) { const yy = EJ(380) + k * 3, xx = (sx < 0 ? sL - 4 : sR + 4) + sx * Math.sin(k * .6) * 3; P(k % 2 ? '#c0bd6e' : '#39641e', xx, yy, 2, 2); if (k % 3 === 0) P('#7a672e', xx + sx * 2, yy + 1); } };
  rail(-1); rail(1);
  return c;
}
// light shafts from the top-left, drawn over the garden (translucent teal bands, pale motes), like the picture's
function entShafts() {
  const c = hrCan(W, H), x = c.getContext('2d'), rng = mulberry(7);
  const bands = [[20, 36, .42], [70, 18, .34], [100, 40, .46], [150, 14, .3], [196, 22, .26]];   // picture x at the top, width, strength
  for (const [bx, bw, a] of bands) for (let iy = 0; iy < 300; iy++) { const k = Math.min(1, (1 - iy / 300) * 1.4), xs = bx + iy * .62, w = bw * (1 + iy / 600);
    for (let ix = xs; ix < xs + w; ix += 2) { const px = Math.round(EI(ix)), py = Math.round(EJ(iy)); if ((px + py) % 2 && rng() > .5) continue;
      x.fillStyle = `rgba(${(ix + iy) % 7 < 2 ? '200,200,72' : '108,192,180'},${(a * k * (rng() < .15 ? 1.8 : 1)).toFixed(3)})`; x.fillRect(px, py, 1, 1); } }
  for (let i = 0; i < 90; i++) { const iy = rng() * 240, bx = bands[Math.floor(rng() * bands.length)], ix = bx[0] + iy * .62 + rng() * bx[1]; x.fillStyle = rng() < .5 ? 'rgba(232,240,180,.7)' : 'rgba(200,200,72,.6)'; x.fillRect(Math.round(EI(ix)), Math.round(EJ(iy)), 1, 1); }
  return c;
}
// props drawn sorted with the boy and the Ranger: the amber trees, the foot pillars, the shrine's front columns
function entTree(ix, iy, f) {   // his trees, drawn our way: an upright gnarled amber trunk, limbs climbing and curling up and out, splayed roots, leafy bushes at its feet
  const X = Math.round(EI(ix)), Y = Math.round(EJ(iy)), key = ix + ',' + iy;
  if (!ENTS.trees) ENTS.trees = {};
  if (!ENTS.trees[key]) { const CW = 96, CH = 96, c = hrCan(CW, CH), x = c.getContext('2d'), rr = mulberry(ix * 13 + iy), ox = CW / 2, oy = CH - 10;
    const P = (col, px, py, w = 1, h = 1) => { x.fillStyle = col; x.fillRect(Math.round(px), Math.round(py), w, h); };
    const A = ['#663a14', '#b4641a', '#ea9822', '#f8c44a', '#fde49a'];
    const bush = (bx, by, r) => { for (let i = 0; i < r * r * 2.2; i++) { const a = rr() * 6.28, d = Math.sqrt(rr()) * r, px = bx + Math.cos(a) * d * 1.3, py = by + Math.sin(a) * d * .75, up = (by - py) / r - (px - bx) / r * .4, q = rr();
      P(up > .5 ? (q < .5 ? '#c2c858' : '#86a640') : up > 0 ? (q < .5 ? '#3e8a3e' : '#2c7240') : (q < .5 ? '#225c36' : '#1a4430'), px, py, q < .6 ? 2 : 1, 1); } };
    P('rgba(10,8,6,.45)', ox - 18, oy - 1, 36, 4);
    bush(ox - 12 * f, oy - 9, 11); bush(ox + 10 * f, oy - 5, 8);                                               // the bushes behind its feet
    const limb = (px, py, a, len, w0, curl) => { for (let q = 0; q < len; q++) { const w = Math.max(1, w0 * (1 - q / len) + .6);
      P(A[0], px - 1, py, w + 2, 2); P(A[1], px, py, w + 1, 1); P(q % 3 ? A[2] : A[3], px, py, Math.max(1, w - 1), 1);
      a += Math.sin(q * .55 + curl) * .16 + curl * .02; px += Math.cos(a) * 1.1; py += Math.sin(a) * 1.1;
      if (q > 4 && q % 5 === 0 && w0 > 1.5) { let tx = px, ty = py; const a2 = a + (rr() < .5 ? -.8 : .8); for (let k = 0; k < 6; k++) { P(A[1], tx, ty + 1); P(A[2], tx, ty); tx += Math.cos(a2) * 1.2; ty += Math.sin(a2) * 1.1; } } }
      return [px, py]; };
    for (let r = 0; r < 9; r++) { const sg = r % 2 ? -1 : 1; let px = ox + (rr() - .5) * 8, py = oy - 4;              // roots: splayed, gripping
      for (let q = 0; q < 10 + rr() * 10; q++) { const w = Math.max(1, 4 - q * .2); P(A[0], px, py + 1, w + 1, 2); P(A[1], px, py, w + 1, 1); P(A[2], px, py, w, 1); px += sg * (1 + rr() * .4); py += .25 + (rr() - .5) * .6; } }
    let tx = ox, ty = oy - 2; const tw = [];                                                                  // the trunk: upright, twisting, thinning
    for (let k = 0; k < 30; k++) { const w = 12 - k * .2; tw.push([tx, ty, w]); tx += Math.sin(k * .32 + ix * .1) * .55 * f; ty -= 1; }
    for (const [px, py, w] of tw) { const L = Math.round(px - w / 2); P(A[0], L - 1, py, Math.round(w) + 2, 1); P(A[1], L, py, Math.round(w), 1); P(A[2], L, py, Math.max(1, Math.round(w * .55)), 1); P(A[3], L + 1, py, 1, 1);
      const gv = (Math.floor(py / 2) + Math.round(px)) % 5; if (gv === 0) P(A[1], L + 2 + ((py >> 2) % 3), py, 1, 1); if (gv === 2) P(A[4], L + 1, py, 1, 1); }
    P('#2a1e1c', ox - 2 + f, oy - 15, 4, 5); P('#3c2c26', ox - 1 + f, oy - 16, 2, 1);                        // the hollow
    const [hx, hy] = tw[tw.length - 1], tips = [];
    for (let b = 0; b < 5; b++) { const a = -Math.PI / 2 + (b - 2) * .62 + (rr() - .5) * .25; tips.push(limb(hx + (b - 2) * 2, hy + 3 + Math.abs(b - 2) * 3, a, 16 + rr() * 12, 4.6 - Math.abs(b - 2) * .7, (b - 2) * .9 + f * .3)); }
    for (const [px, py] of tips) for (let i = 0; i < 16; i++) { const a = rr() * 6.28, d = Math.sqrt(rr()) * 6, q = rr();   // little leaf tufts at the tips: amber and green
      P(q < .3 ? '#2c7240' : q < .5 ? '#86a640' : q < .8 ? '#de8e2a' : '#f4bc56', px + Math.cos(a) * d * 1.2, py + Math.sin(a) * d * .8, q < .5 ? 2 : 1, 1); }
    bush(ox + 6 * f, oy + 1, 4); bush(ox - 7 * f, oy + 2, 3);                                                // low leaves in front of its feet
    ENTS.trees[key] = {c, ox, oy, tips}; }
  const T = ENTS.trees[key]; g.drawImage(T.c, X - T.ox, Y - T.oy);
  for (let i = 0; i < 3; i++) { const [px, py] = T.tips[i * 2 % T.tips.length], L = 5 + i * 3, sway = Math.sin(anim * 1.3 + i + ix) * .6;   // hanging vines, a slow sway
    for (let k = 0; k < L; k++) { g.fillStyle = k % 3 ? '#2c7240' : '#c2c858'; g.fillRect(Math.round(X - T.ox + px + sway * k / L), Math.round(Y - T.oy + py + 2 + k), 1, 1); } }
}
function entPillar(ix, iy) { const X = Math.round(EI(ix)), Y = Math.round(EJ(iy)), P = (col, px, py, w = 1, h = 1) => { g.fillStyle = col; g.fillRect(px, py, w, h); };
  P('rgba(10,8,6,.45)', X - 8, Y, 16, 2); P(EP.t5, X - 6, Y - 4, 12, 4); P(EP.t4, X - 6, Y - 4, 12, 1);
  P(EP.t0, X - 4, Y - 30, 9, 26); P(EP.t5, X - 4, Y - 30, 8, 26); P(EP.t3, X - 2, Y - 30, 2, 26); P(EP.t4, X - 3, Y - 30, 1, 26); P(EP.t2, X + 2, Y - 30, 2, 26);
  P(EP.t5, X - 6, Y - 35, 12, 5); P(EP.t3, X - 5, Y - 35, 10, 1); P(EP.t0, X - 6, Y - 31, 12, 1); P(EP.am2, X - 1, Y - 37, 3, 2); P(EP.amL, X, Y - 38, 1, 1);
  P(EP.g3, X - 6, Y - 6, 3, 2); P(EP.rimD, X + 3, Y - 12, 1, 6); }
function entColumn(ix, iy) { const X = Math.round(EI(ix)), Y = Math.round(EJ(iy)), T = Y - 30, P = (col, px, py, w = 1, h = 1) => { g.fillStyle = col; g.fillRect(px, py, w, h); };
  P('rgba(10,8,6,.4)', X - 9, Y, 18, 2); P(EP.ivory, X - 8, Y - 4, 16, 4); P(EP.edge, X - 8, Y - 1, 16, 1);
  P(EP.colD, X - 6, T + 4, 12, Y - T - 8); P(EP.col, X - 5, T + 4, 9, Y - T - 8); P(EP.colL, X - 3, T + 4, 3, Y - T - 8); P('#dcdcec', X - 2, T + 4, 1, Y - T - 8); P(EP.colD, X + 3, T + 4, 2, Y - T - 8);
  P(EP.ivory, X - 8, T, 16, 5); P(EP.path2, X - 7, T, 14, 1); P(EP.mort, X - 8, T + 4, 16, 1);
  for (let k = 0; k < 24; k++) { const yy = T + 4 + k, xx = X + Math.round(Math.sin(k * .55 + ix) * 5); P(k % 4 ? EP.rimD : EP.g1, xx, yy); if (k % 5 === 0) P(EP.rim2, xx + 1, yy); } }

// ---- the entrance's loop -------------------------------------------------------------------------------------------------------
const ENTS = {on: false, fade: 0, fadeDir: 0, haze: [], paint: null, shafts: null};
function entStart() {
  if (!ENTS.paint) { ENTS.paint = entPaint(); ENTS.shafts = entShafts(); ENTS.rails = entRails(); }
  D3.room = ENT; ENTS.on = true; window.__entOn = true; ENTS.fade = 1; ENTS.fadeDir = -1; ENTS.haze = [];
  const [sx, sy] = ENT.start;
  Object.assign(BOY, {hearts: 8, hmax: 8, x: sx, y: sy, dir: 1, walk: 0, moving: false, punch: 0, z: 0, inv: 1, flash: 0, kx: 0, ky: 0, dodge: null, dodgeCd: 0, down: 0, trail: [],
    move: 'jab1', combo: 0, comboT: 0, atkBuf: 0, held: 0, charge: null, charged: false, dashOk: 0, dashQ: false, cp: 0, grace: null, expo: 0,
    ain: {punch: false, tap: false, was: false}, ai: {t: 0, cd: 0, cd2: 2, hold: 0, mv: false, wd: 1, wt: 0}});
  units = [BOY]; lead = 0; hero = BOY;
  const Rg = makeCrew('ranger', sx + 18, sy + 2); Rg.dir = 1; Rg.expo = 0; units.push(Rg);
  spirits = []; shots.length = 0; orbs.length = 0; arrows.length = 0; fx.length = 0; parts.length = 0; timers = []; toks.clear();
  slip.on = false; slip.meter = 1; slip.k = 0; slip.ghosts = []; hitstop = 0; PIN.punch = PIN.tap = PIN.was = false;
  mode = 'play'; showScreen(null); anim = 0; shakeT = 0; CAM.snap = true; fit();
}
function buildPick() { entStart(); }
function entFollow(u, dt) {   // the Ranger walks a step behind and beside the boy
  const tx = BOY.x + (u.x < BOY.x ? -14 : 14), ty = BOY.y + 16, dx = tx - u.x, dy = ty - u.y, d = Math.hypot(dx, dy * 1.2);
  if (d < 9) return [0, 0]; return [Math.abs(dx) > 4 ? Math.sign(dx) : 0, Math.abs(dy) > 4 ? Math.sign(dy) : 0];   // whole steps (the engine's facing table is keyed by -1/0/1)
}
function entUpdate(rdt) {
  if (pressed.esc && mode === 'play') { mode = 'paused'; showScreen('pause'); for (const k in keys) keys[k] = false; PIN.punch = false; return; }
  rdt = Math.max(0, rdt); anim += rdt; fxStep(rdt); D3.t += rdt;
  if (ENTS.fadeDir) { ENTS.fade = clamp(ENTS.fade + ENTS.fadeDir * rdt / .55, 0, 1);
    if (ENTS.fadeDir > 0 && ENTS.fade >= 1) { ENTS.on = false; window.__entOn = false; d3Start(); fit(); ENTS.fade = 1; ENTS.fadeDir = -1; return; }
    if (ENTS.fadeDir < 0 && ENTS.fade <= 0) ENTS.fadeDir = 0; }
  for (const u of units) { let ix = 0, iy = 0, run = false;
    if (u === BOY) { if (ENTS.fadeDir <= 0) { ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0); iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0); run = !!keys.run; }
      hero = u; IN = PIN; attackStep(rdt, rdt, ix, iy); graceStep(rdt); }
    else [ix, iy] = entFollow(u, rdt);
    hero = u; bodyStep(u, rdt, ix, iy, run); }
  hero = BOY; partsStep(rdt);
  const [ex, ey] = ENT.door; if (ENTS.fadeDir === 0 && BOY.y < ey + 2 && Math.abs(BOY.x - ex) < 14) ENTS.fadeDir = 1;   // into the doorway: fade into Room 1
  if (Math.random() < rdt * 9) ENTS.haze.push({x: ex + (Math.random() - .5) * 20, y: ey + 2 - Math.random() * 6, t: 0, max: 1.8 + Math.random() * 1.6, ph: Math.random() * 6});   // a faint green breath out of the dark
  for (const m of ENTS.haze) { m.t += rdt; m.y += rdt * 3; m.x += Math.sin(m.ph + m.t * 2) * rdt * 3; } ENTS.haze = ENTS.haze.filter(m => m.t < m.max);
}
function update(rdt) { if (ENTS.on) return entUpdate(rdt);
  if (ENTS.fadeDir < 0) { ENTS.fade = Math.max(0, ENTS.fade - rdt / .55); if (!ENTS.fade) ENTS.fadeDir = 0; }
  d3Update(rdt); }
function camStep(dt) { if (!ENTS.on) return d3Cam(dt); const U = units[lead];
  const tx = VW >= ENT.x1 - ENT.x0 ? (ENT.x0 + ENT.x1 - VW) / 2 : clamp(U.x - VW / 2, ENT.x0, ENT.x1 - VW), ty = clamp(U.y - 14 - VH / 2, ENT.y0, Math.max(ENT.y0, ENT.y1 - VH));
  if (CAM.snap) { CAM.x = tx; CAM.y = ty; CAM.snap = false; } else { const k = Math.min(1, dt * 7); CAM.x += (tx - CAM.x) * k; CAM.y += (ty - CAM.y) * k; } }
function entDraw() {
  TEXTQ = []; camStep(1 / 60);
  g.save(); g.drawImage(ENTS.paint, 0, 0);
  // the doorway's faint green breath (the only hint of the rot inside)
  const [ex, ey] = ENT.door;
  for (const m of ENTS.haze) { const q = m.t / m.max, al = Math.min(1, q * 3) * (1 - q) * .45; g.fillStyle = `rgba(140,240,90,${al.toFixed(3)})`; g.fillRect(Math.round(m.x), Math.round(m.y), 1, 1);
    if ((Math.round(m.x) + Math.round(m.y)) % 2) { g.fillStyle = `rgba(110,190,80,${(al * .5).toFixed(3)})`; g.fillRect(Math.round(m.x) + 1, Math.round(m.y), 1, 1); } }
  drawFx(true);
  const items = units.map(u => ({y: u.y, d: () => u === BOY ? drawHeroItem() : drawCrew(u)}));
  for (const t of ETREES) items.push({y: EJ(t[1]), d: () => entTree(t[0], t[1], t[2])});
  for (const p of EPIL) items.push({y: EJ(p[1]), d: () => entPillar(p[0], p[1])});
  for (const p of ECOL) items.push({y: EJ(p[1]), d: () => entColumn(p[0], p[1])});
  items.push({y: EJ(446), d: () => g.drawImage(ENTS.rails, 0, 0)});
  items.sort((a, b) => a.y - b.y); for (const it of items) it.d();
  drawParts(); drawFx(false);
  g.drawImage(ENTS.shafts, 0, 0);
  g.restore();
  g = gh; g.clearRect(0, 0, VW, VH); g = gw;     // the entrance has no HUD
  present();
}
function draw() {
  if (!D3.room) return;
  if (ENTS.on) entDraw(); else d3Draw();
  if (ENTS.fade > 0) { hg.fillStyle = `rgba(4,7,6,${ENTS.fade.toFixed(3)})`; hg.fillRect(0, 0, cv.width, cv.height); }
}
addEventListener('keydown', e => { if (e.code === 'KeyE' && (mode === 'play' || mode === 'over' || mode === 'paused')) { e.preventDefault(); entStart(); } });
addEventListener('keydown', e => { if (e.code === 'KeyR' && ENTS.on) { ENTS.on = false; window.__entOn = false; ENTS.fade = 0; ENTS.fadeDir = 0; } }, true);   // R: Room 1 (d3.js's handler restarts it)
document.getElementById('quit').onclick = () => { ENTS.on = false; window.__entOn = false; ENTS.fade = 0; ENTS.fadeDir = 0; d3Start(); };
window.__ent = {ENTS, ENT, start: entStart};
