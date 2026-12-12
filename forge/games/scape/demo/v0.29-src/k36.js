// =====================================================================================================================
// v0.29 · EP 10 "RAIN" (k36.js). M4, the road east. Quiet; a format break: one room, no fights.
//   A whole day's rain drums on an old shipping container on the only high ground; the low road east (the bridge just past
//   the old gate) is under water below. The wall's logic: the creek goes down at dark, never before, and the day has to be
//   spent. Inside: a stranger sheltering with a baby who cries at every thunderclap. The gruff Ranger hums it to sleep with
//   his dad's old marching song. A storm reach for a dog who isn't there, and the boy says the dog's name out loud for the
//   first time. Inside the door, everyone who sheltered here has scratched their name; the boy adds his.
//   Passing the day: Enter interactions (kettle, the water, the door, sitting with them) each move the clock.
// Hand-off in: S17().left (ep 9, the Ranger in the party). Hand-off out: S17().e36 = {done: 1} (the water's down, the road east
//   is open), then e36.saw: from the overpass that night, a lighthouse standing dark on the heath, smoke from a camp under it.
// Gates: the flood blocks the bridge (wlBlock) until done; r24's old road-east people/acts stay off until done.
// =====================================================================================================================
const E36 = () => { const s = S17(); if (!s.e36 || typeof s.e36 !== 'object') s.e36 = {}; return s.e36; };
const on36 = () => !!story.s17 && !!S17().left;
const done36 = () => !!(story.s17 && S17().e36 && S17().e36.done);
// ---- art: M4 props (art-m4/m4props.js, painted into own canvases) ------------------------------------------------------------------
const ART36 = (() => {
  // eslint-disable-next-line
// m4props.js · art for M4 "The road east" (eps 10-12: Rain, Outlander Law, The Lighthouse).
// Same rulebook as paint17: 3/4 view, light from the top-left, coloured outlines, 3-4 tone ramps,
// a lit top lip, a dark ground line, chunky shapes. No readable text anywhere.
// Call: m4Paint(mk) with the game's mk(name, w, h, ax, ay, fn, opt) (as in v17Paint). rain4(ctx, w, h, t) is separate.
function m4Paint(mk) {
  const G = ['#9ccc5c', '#7cb944', '#5e9a40', '#467832'];
  const tuft = (S, x, y) => { S.px(x, y, G[2]); S.px(x + 1, y - 1, G[1]); S.px(x + 2, y, G[2]); S.px(x + 1, y - 2, G[0]); S.px(x + 3, y - 1, G[1]); };
  const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const hsh = (x, y) => { let n = (x * 374761393 + y * 668265263) | 0; n = (n ^ (n >>> 13)) * 1274126177 | 0; return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  // tint every painted pixel within an area toward a light colour (warm lamp, cold rain light)
  const light = (S, test, col, k) => { for (let y = 0; y < S.h; y++) for (let x = 0; x < S.w; x++) { const c = S.get(x, y); if (!c || c[0] !== '#' || c.length !== 7) continue; const t = test(x, y); if (t > 0) S.px(x, y, mix(c, col, Math.min(1, t) * k)); } };

  // ---------------------------------------------------------------- ep 10 · Rain
  // the container on the only high ground: faded oxblood steel, a blue tarp on the roof, a stovepipe,
  // a cut-in side door swung open (its inner face scratched with names, too small to read), lamplight inside.
  const CR = {lip: '#e8a48a', l: '#cc7660', m: '#ae5848', d: '#8a4038', s: '#6a3230', e: '#58282a', rf: '#d48c74', rfd: '#b8705c'};
  const RU = ['#d0904c', '#a8643a', '#7a4430'];
  mk('container', 70, 52, 29, 47, S => {
    const yb = 47, top = 21, s = 14, d = 12, L = 2, R = 52;
    S.poly([[R, top], [R + s, top - d], [R + s, yb - d], [R, yb]], (x, y) => ((x - R) % 3 === 0) ? CR.e : y > yb - 3 - (x - R) * d / s ? '#4a2224' : CR.s);   // the end, in shade
    S.poly([[L, top], [R, top], [R + s, top - d], [L + s, top - d]], (x, y) => { const k = Math.floor(x - (top - y) * s / d); return y <= top - d ? '#f0b8a0' : k % 4 === 0 ? CR.rfd : CR.rf; });   // the roof
    S.rect(L, top, R - L, yb - top, (i, j) => j === 0 ? CR.lip : j === yb - top - 1 ? '#4a2224' : (j === 1 || j === 2 || j === yb - top - 3) ? CR.d : i % 4 === 0 ? CR.l : i % 4 === 3 ? CR.d : CR.m);   // ribbed side
    for (const px of [L, R - 3]) S.rect(px, top, 3, yb - top, (i, j) => j === 0 ? CR.lip : i === 0 ? CR.l : i === 2 ? CR.s : CR.d);   // corner posts
    // rust: patches low down, streaks from the rail
    for (const [ex, ey, rx, ry] of [[8, 43, 4, 2], [23, 44, 4, 1.5], [47, 42, 2, 3], [16, 24, 1.5, 1]]) S.ell(ex, ey, rx, ry, (x, y) => y < ey - ry / 2 ? RU[1] : RU[2]);
    for (const x of [6, 13, 21, 27, 46]) S.line(x, top + 3, x, top + 7 + (x % 5), RU[1]);
    // tarp on the roof, roped
    S.poly([[L + 13, top - d], [L + 33, top - d], [L + 26, top + 1], [L + 1, top + 1]], (x, y) => y <= top - d + 1 ? '#8ab0e0' : ((x + y) % 7 === 0) ? '#3e5c9a' : y > top - 3 ? '#4a6cae' : '#5e84c4');
    S.line(L + 6, top + 1, L + 6, top + 6, '#d8c89a'); S.line(L + 24, top + 1, L + 24, top + 5, '#d8c89a');
    // stovepipe with a rain cap
    S.rect(36, 1, 3, 13, (i, j) => i === 0 ? '#9a9aa4' : i === 2 ? '#3e3e48' : '#6a6a76'); S.rect(34, 0, 7, 2, (i, j) => j === 0 ? '#b4b4bc' : '#4e4e5a');
    // a small window, cut and patched with plastic, lamp-yellow
    S.rect(8, 27, 10, 7, (i, j) => j === 0 || i === 0 ? '#5a2a28' : (i === 5) ? '#7a4a30' : j < 3 ? '#f4cc70' : '#e0a050');
    // the doorway, cut in the side: dark inside, warm lamp low
    const dx = 30, dw = 12, dt = top + 4;
    S.rect(dx, dt, dw, yb - dt, (i, j) => i === 0 ? '#1a1012' : j === 0 ? '#e0b8a0' : (Math.hypot(i - 4, j - 14) < 1.6) ? '#f4c070' : (Math.hypot(i - 4, (j - 14) * 1.3) < 5) ? '#5a3428' : j > 16 ? '#3e2622' : '#241618');
    S.px(dx + 4, dt + 13, '#fff0c0'); S.rect(dx + 2, dt + 15, 5, 1, '#6a4a34'); S.rect(dx + 7, dt + 8, 3, 9, (i, j) => j === 0 ? '#8a6aa0' : '#5a4470');   // lamp on a box, a coat on a peg
    // the door, swung open on its right hinge: we see its inside face, scratched all over with names
    S.poly([[dx + dw, dt], [dx + dw + 11, dt + 3], [dx + dw + 11, yb + 3], [dx + dw, yb]], (x, y) => { const u = x - dx - dw; return y <= dt + Math.ceil(u * 3 / 11) ? '#e8d4c4' : u <= 1 ? '#c4a89a' : u >= 10 ? '#7a5a54' : '#a8887c'; });
    for (let j = 0; j < 11; j++) { const y = dt + 4 + j * 2 - (j % 2), x0 = dx + dw + 2 + (j * 5) % 4; const n = 2 + ((j * 7) % 5); for (let i = 0; i < n; i++) if (hsh(x0 + i, y) > .3) S.px(x0 + i, y + Math.round(i * 3 / 11), hsh(i, j) > .5 ? '#f4ece0' : '#5e423e'); }
    S.px(dx + dw + 9, dt + 13, '#3a2420'); S.px(dx + dw + 9, dt + 14, '#d8c8b8');   // the handle
    // a crate step and a bucket catching the drip
    S.rect(dx + 1, yb - 1, 10, 4, (i, j) => j === 0 ? '#d4a870' : i % 5 === 0 ? '#6a4a30' : '#a07448');
    S.rect(L + 1, yb - 3, 6, 5, (i, j) => j === 0 ? '#c8ccd4' : i === 0 ? '#a4aab4' : i === 5 ? '#5a6070' : '#7e8696'); S.rect(L + 2, yb - 3, 4, 1, '#6a9cc0');
    for (let x = 8; x < 30; x += 5) tuft(S, x, yb + 2); for (let x = 54; x < 64; x += 5) tuft(S, x, yb - 3 - (x - 54) / 2);
    S.rect(L + 7, yb, 23, 1, '#4a2224');
  }, {o: '#3a1a1e', b: [[[-27, 0], [23, 0], [37, -12], [-13, -12]]], s: ['blob', 6, 0, 34, 4]});

  // the room inside, a background (200x140, no outline, anchor top-left). The doorway (right) and window show the rain.
  // NAME panel (the scratched names by the door, where the boy adds his): x 166..193, y 66..98 of this image.
  mk('containerin', 200, 140, 0, 0, S => {
    const WB = 62;   // where the back wall meets the floor
    const wall = (x, y) => { const k = x % 7; let c = k === 0 ? '#6e868a' : k === 6 ? '#3e5258' : k === 5 ? '#4a6066' : '#566e74'; if (y < 6) c = mix(c, '#1e2228', .6); if (y >= WB - 3) c = mix(c, '#2a2a30', .5); return c; };
    const boardC = ['#9a7452', '#8c6848', '#a47c58', '#86623e'];
    const floor = (x, y) => { const r = Math.floor((y - WB) / 7), off = (r % 2) * 19, b = Math.floor((x + off) / 38); if ((y - WB) % 7 === 0) return '#5a4230'; if ((x + off) % 38 === 0) return '#6a4e36'; let c = boardC[(r * 3 + b) % 4]; if ((y - WB) % 7 === 1) c = mix(c, '#d8b890', .25); if (hsh(x, y) > .97) c = mix(c, '#3a2a20', .4); return c; };
    S.rect(0, 0, 200, WB, wall); S.rect(0, WB, 200, 140 - WB, (i, j) => floor(i, j + WB));
    S.rect(0, WB - 1, 200, 2, '#3a3036');                                                       // the skirting shadow
    for (const x of [33, 61, 128, 143]) S.line(x, 6 + (x % 9), x, 20 + (x % 13), '#9a5a3a');       // rust runs on the wall
    // side walls in perspective
    S.poly([[0, 0], [10, 0], [10, WB], [0, WB + 14]], (x, y) => x === 9 ? '#7a9296' : (y % 5 === 0) ? '#2e3c42' : '#3a4a50');
    S.poly([[190, 0], [200, 0], [200, WB + 14], [190, WB]], (x, y) => x === 190 ? '#2a363c' : (y % 5 === 0) ? '#26323a' : '#323e46');
    // the window, rain outside: grey-blue, a dark hill line, streaks on the glass
    const wx = 72, wy = 14, ww = 24, wh = 18;
    S.rect(wx - 2, wy - 2, ww + 4, wh + 4, (i, j) => j === 0 ? '#a8b4b8' : '#4a3a34');
    S.rect(wx, wy, ww, wh, (i, j) => j > 12 ? '#4a5e6a' : j > 10 ? '#5a6e7a' : j < 4 ? '#8ea4b4' : '#7a92a4');
    for (let i = 0; i < 9; i++) { const x = wx + 1 + (i * 7) % ww, y = wy + (i * 5) % 10; S.line(x, y, x - 1, y + 4, '#c4d4dc'); }
    S.rect(wx + 11, wy, 2, wh, '#4a3a34'); S.rect(wx - 3, wy + wh + 2, ww + 6, 2, (i, j) => j === 0 ? '#c49a6a' : '#7a5636');   // cross bar, sill
    S.rect(wx + 1, wy + wh - 1, 4, 3, '#8ac0a0'); S.px(wx + 2, wy + wh - 2, '#c4e4cc'); S.rect(wx + 18, wy + wh - 2, 3, 4, '#c8a050');   // a jar, a tin on the sill
    // the doorway in the right end: the flood under a grey sky, rain coming down
    const dx = 150, dy = 10, dw = 26;
    S.rect(dx - 2, dy - 2, dw + 4, WB - dy + 2, (i, j) => j === 0 ? '#c4d0d0' : i < 2 ? '#2a2026' : '#3a3036');
    S.rect(dx, dy, dw, WB - dy, (i, j) => { const y = j; if (y < 20) return mix('#9aaab8', '#7a8c9c', y / 20); if (y < 24) return '#4a5c58'; if (y < 27) return '#5e7068'; return ((i + y * 3) % 11 === 0) ? '#a8bcc4' : y < 36 ? '#6e8490' : '#5e7480'; });
    for (let i = 0; i < 14; i++) { const x = dx + 2 + (i * 11) % (dw - 3), y = dy + 2 + (i * 7) % (WB - dy - 8); S.px(x, y, '#d4e0e8'); S.px(x - 1, y + 1, '#d4e0e8'); S.px(x - 1, y + 2, '#b4c4d0'); }
    S.rect(dx, WB - 2, dw, 2, '#c4d0d0');   // wet sill catching the sky
    // the NAME panel: the door swung back against the inside wall, scratched with names (marks only, unreadable)
    S.poly([[178, 2], [190, 0], [190, WB + 2], [178, WB + 8]], (x, y) => x === 178 ? '#c4a89a' : x >= 189 ? '#5e4440' : '#9a7a6e');
    for (let j = 0; j < 22; j++) { const y = 6 + j * 2 + (j % 3 === 0 ? 1 : 0), x0 = 180 + (j * 3) % 4, n = 2 + (j * 5) % 6; for (let i = 0; i < n && x0 + i < 189; i++) if (hsh(x0 + i, y) > .28) S.px(x0 + i, y - Math.floor(i / 6), hsh(j, i) > .45 ? '#efe4d4' : '#4e3632'); }
    // shelf: jars, cans, a little radio
    S.rect(14, 30, 44, 3, (i, j) => j === 0 ? '#c49a6a' : j === 1 ? '#8a6440' : '#4a3426'); S.px(18, 33, '#4a3426'); S.px(52, 33, '#4a3426');
    [[16, '#c86a4a', 6], [21, '#d8b850', 5], [25, '#8ac0a0', 7], [30, '#a8acb4', 4], [33, '#a8acb4', 4]].forEach(([x, c, h]) => S.rect(x, 30 - h, 4, h, (i, j) => j === 0 ? mix(c, '#ffffff', .4) : i === 0 ? mix(c, '#ffffff', .2) : i === 3 ? mix(c, '#000000', .35) : c));
    S.rect(39, 22, 12, 8, (i, j) => j === 0 ? '#e8d4a8' : (i > 1 && i < 6 && j > 2 && j < 6) ? ((i + j) % 2 ? '#3a3036' : '#6a6064') : i === 11 ? '#7a5a40' : '#b89468'); S.line(49, 22, 52, 16, '#a8acb4');
    // the washing line, two cloths
    for (let x = 12; x < 66; x++) S.px(x, 8 + Math.round(4 * Math.sin((x - 12) / 54 * Math.PI)), '#c8bca0');
    S.rect(20, 10, 9, 10, (i, j) => j === 0 ? '#e8b0a0' : i % 3 === 2 ? '#a85a50' : '#c8706a'); S.rect(40, 12, 11, 8, (i, j) => j === 0 ? '#e8e0c8' : i === 10 ? '#a89c84' : '#d0c6ac');
    // the stove: pot-bellied iron, its pipe up through the roof, the grate glowing
    S.rect(112, 0, 5, 42, (i, j) => i === 0 ? '#7a7680' : i === 4 ? '#24222a' : '#4a4652');
    S.ell(114.5, 52, 10, 11, (x, y) => x < 109 ? '#5e5a66' : x > 120 ? '#26242c' : '#3e3a46'); S.rect(105, 39, 19, 3, (i, j) => j === 0 ? '#8a8692' : '#3a3640');
    S.rect(109, 50, 11, 5, (i, j) => (i % 2 === 1) ? '#2a1a1a' : j < 2 ? '#ffd27a' : '#f08a3a');
    S.rect(106, 63, 3, 4, '#2a262e'); S.rect(121, 63, 3, 4, '#2a262e');
    S.ell(116, 37, 4, 2.5, (x, y) => y < 36 ? '#a8b0b8' : '#6a727e'); S.line(120, 36, 123, 34, '#6a727e');   // the kettle
    // the mattress: patchwork blanket, a pillow, a basket for the baby beside it
    S.rect(16, 78, 52, 22, (i, j) => { if (j === 0) return '#f0e0c0'; const q = (Math.floor(i / 9) + Math.floor(j / 7)) % 4; return ['#c86a50', '#d8b060', '#5e8a86', '#a8584a'][q]; });
    S.rect(16, 100, 52, 5, (i, j) => j === 0 ? '#e0d4bc' : (i % 6 === 0) ? '#a89c84' : '#c4b89e'); S.rect(16, 105, 52, 1, '#3e2e2a');
    S.rect(18, 72, 16, 8, (i, j) => j === 0 ? '#ffffff' : j === 7 ? '#b8b4ac' : i === 0 ? '#f4f0e8' : '#e0dcd4');
    S.ell(84, 90, 10, 6, (x, y) => y < 87 ? '#e0b878' : ((x + y) % 3 === 0) ? '#8a6038' : '#b08250'); S.ell(84, 89, 7, 3.5, (x, y) => y < 88 ? '#e8e4f0' : '#c4bcd8'); S.ell(81, 88, 2.2, 2, '#f0c8a0');
    // the crate table with a lamp; a stool; a rug
    S.ell(108, 122, 30, 10, (x, y) => { const r = Math.hypot((x - 108) / 30, (y - 122) / 10); return r > .85 ? '#7a3a3a' : r > .7 ? '#d8b070' : r > .45 ? '#a84a44' : ((x + y) % 4 === 0) ? '#d8b070' : '#963e3a'; });
    S.rect(96, 98, 26, 8, (i, j) => j === 0 ? '#e0b47a' : (i % 9 === 0) ? '#7a5434' : '#c49460'); S.rect(96, 106, 26, 10, (i, j) => j === 0 ? '#6a4a30' : (j === 4) ? '#5a3e28' : i === 0 ? '#a07448' : '#8a6038'); S.rect(96, 116, 26, 1, '#3a2620');
    S.rect(104, 92, 6, 7, (i, j) => j === 0 ? '#e8c060' : i === 0 || i === 5 ? '#8a6a2a' : '#ffe8a0'); S.px(106, 94, '#ffffff'); S.rect(105, 91, 4, 1, '#5a4a2a');   // the lamp
    S.rect(114, 95, 3, 4, (i, j) => j === 0 ? '#f0f0f0' : '#c86a4a'); S.rect(118, 96, 3, 3, '#d8dce4');   // two cups
    S.rect(130, 100, 9, 5, (i, j) => j === 0 ? '#c49a6a' : '#8a6440'); S.rect(131, 105, 2, 6, '#5a3e28'); S.rect(136, 105, 2, 6, '#5a3e28');
    // drips: a pot under a leak, a puddle at the door catching the sky
    S.rect(140, 70, 9, 7, (i, j) => j === 0 ? '#b8c0c8' : i === 0 ? '#8a929c' : i === 8 ? '#4a505c' : '#6a727e'); S.rect(141, 70, 7, 1, '#7aa8c8'); S.px(144, 64, '#b4d4e8'); S.px(144, 66, '#b4d4e8');
    S.ell(168, 72, 16, 4, (x, y) => y < 71 ? '#9ab0c0' : ((x + y) % 5 === 0) ? '#c4d4dc' : '#6e8494');
    // coats on hooks by the door: a yellow oilskin, a grey one
    S.rect(132, 20, 9, 20, (i, j) => j < 2 ? '#3a3036' : j === 2 ? '#f4dc7a' : i === 0 ? '#e8c450' : i === 8 ? '#9a7a20' : '#d4aa38'); S.rect(143, 22, 7, 17, (i, j) => j < 2 ? '#3a3036' : j === 2 ? '#a8a4ac' : i === 6 ? '#4e4a56' : '#6e6a78');
    // light: warm round the lamp and stove, cold falling in from the door and window, a dark vignette
    light(S, (x, y) => 1 - Math.hypot(x - 106, (y - 96) * 1.3) / 46, '#ffcf7a', .45);
    light(S, (x, y) => 1 - Math.hypot(x - 114, (y - 54) * 1.2) / 34, '#ff9a4a', .35);
    light(S, (x, y) => y >= WB ? (1 - Math.abs(x - 158 + (y - WB) * .9) / 22) * (1 - (y - WB) / 80) : 0, '#b8d0e4', .5);
    light(S, (x, y) => { const e = Math.min(x, 199 - x, y * 1.4, 139 - y) / 28; return 1 - e; }, '#141218', .55);
  }, {outline: false});

  // the flooded road: brown-grey water over the tarmac, the centre line ghosting under it, rings where the rain lands
  for (let f = 0; f < 2; f++) mk('floodpool' + f, 90, 40, 45, 20, S => {
    const inW = (x, y) => { const a = Math.atan2(y - 20, (x - 45) / 2.3); const r = 17 + 2.2 * Math.sin(a * 3 + 1) + 1.5 * Math.sin(a * 5 + 2); return Math.hypot((x - 45) / 2.3, y - 20) <= r; };
    for (let y = 0; y < 40; y++) for (let x = 0; x < 90; x++) {
      if (!inW(x, y)) { if (inW(x - 1, y) || inW(x + 1, y) || inW(x, y - 1) || inW(x, y + 1) || inW(x, y - 2)) S.px(x, y, y < 20 ? '#8a7050' : '#6e5840'); continue; }
      let c = y < 8 ? '#8a9c98' : y < 15 ? '#728682' : y < 30 ? '#62746e' : '#56665e';
      if (!inW(x, y - 1)) c = '#5a6058';                                   // the far bank's shadow on the water
      else if (!inW(x, y - 2)) c = '#c8d0c4';                              // a lit lip of foam
      if (Math.abs(y - 22) < 1 && (x + f * 3) % 12 < 6) c = '#7e8e84';     // the drowned centre line
      if (((x * 3 + y * 17 + f * 5) % 61 === 0) && y > 6) c = '#a4b4ac';
      S.px(x, y, c);
    }
    const rings = f ? [[20, 14, 3], [62, 24, 2], [40, 30, 4], [70, 12, 1]] : [[22, 15, 1], [60, 24, 4], [42, 29, 2], [68, 12, 3]];
    for (const [x, y, r] of rings) for (let a = 0; a < 6.28; a += .35) { const px = Math.round(x + Math.cos(a) * r * 2), py = Math.round(y + Math.sin(a) * r); if (inW(px, py)) S.px(px, py, Math.sin(a) < 0 ? '#c4d0c8' : '#4e5e58'); }
    for (const [x, y] of [[24, 8], [56, 7], [34, 19], [76, 20]]) { S.rect(x - 2 + f, y, 4, 1, '#b4c4bc'); }   // sky sheen
    S.rect(8, 33, 3, 5, '#6e7276'); S.rect(8, 32, 3, 1, '#a8acb0'); S.rect(9, 38 - 1, 1, 1, '#5a6058');      // a drowned post
  }, {o: '#3e3428', g: true, b: [], s: null});

  // ---------------------------------------------------------------- ep 11 · Outlander Law (the camp under the overpass)
  // the chalk board: a slate in a plank frame on legs; tallies, a ring, an arrow (marks, never words)
  mk('chalkboard', 20, 26, 10, 25, S => {
    S.rect(3, 15, 2, 10, (i, j) => i === 0 ? '#a07448' : '#6a4a30'); S.rect(15, 15, 2, 10, (i, j) => i === 0 ? '#a07448' : '#6a4a30');
    S.rect(1, 1, 18, 16, (i, j) => j === 0 ? '#e0b47a' : (i === 0 || i === 17 || j === 15 || j === 1) ? (i === 0 ? '#c49460' : '#7a5434') : '#3a4a44');
    S.rect(2, 2, 16, 1, '#c49460');
    const ch = '#e8ecdc', cs = '#a8b4a8';
    for (let i = 0; i < 4; i++) S.line(3 + i * 2, 4, 3 + i * 2, 7, ch); S.line(2, 7, 10, 4, cs);   // a bundle of five
    for (let i = 0; i < 3; i++) S.line(12 + i * 2, 4, 12 + i * 2, 7, ch);
    S.ell(6, 11.5, 2.5, 2.5, ch); S.ell(6, 11.5, 1.3, 1.3, '#3a4a44');                          // a ring
    S.line(10, 12, 16, 12, ch); S.line(14, 10, 16, 12, ch); S.line(14, 14, 16, 12, ch);           // an arrow, east
    S.rect(12, 16, 3, 1, '#f4f4e8');                                                              // a stub of chalk on the ledge
  }, {o: '#2e2420', b: [[[-8, 0], [8, 0], [8, -2], [-8, -2]]], s: ['blob', 0, 0, 8, 1]});

  // a string of bottle tops between two sticks: it rattles when someone comes
  mk('bottlestring', 36, 18, 18, 17, S => {
    S.rect(1, 2, 2, 15, (i, j) => j === 0 ? '#d4a870' : i === 0 ? '#a07448' : '#6a4a30'); S.rect(33, 3, 2, 14, (i, j) => j === 0 ? '#d4a870' : i === 0 ? '#a07448' : '#6a4a30');
    const yAt = x => 4 + Math.round(5 * Math.sin((x - 3) / 30 * Math.PI));
    for (let x = 3; x < 33; x++) S.px(x, yAt(x), '#d8ccb0');
    const caps = ['#d84a3a', '#e8c060', '#4a86c8', '#c8ccd4', '#5eaa5a', '#d84a3a', '#e8c060', '#c8ccd4', '#4a86c8'];
    caps.forEach((c, i) => { const x = 5 + i * 3, y = yAt(x) + 1 + (i % 2); S.px(x, y - 1 + 1, '#b4a890'); S.rect(x - 1, y + 1, 3, 2, (u, v) => v === 0 ? mix(c, '#ffffff', .45) : u === 2 ? mix(c, '#000000', .3) : c); });
  }, {o: '#2e2420', b: [], s: ['blob', 0, 0, 16, 1]});

  // the table: a blue car door laid on two crates, its window hole the far edge; a tin mug and a candle stub on it
  mk('cardoortable', 36, 24, 18, 22, S => {
    for (const x of [3, 24]) S.rect(x, 12, 9, 10, (i, j) => j === 0 ? '#d4a870' : j === 9 ? '#4a3424' : (j === 4) ? '#6a4a30' : i === 0 ? '#b08a5e' : i === 8 ? '#6a4a30' : '#966e48');
    S.rect(1, 4, 34, 8, (i, j) => j === 0 ? '#a8c4e4' : (j === 1 && i > 3 && i < 30) ? '#2a2c34' : j === 7 ? '#2e4a7a' : i === 0 ? '#7aa0d0' : i === 33 ? '#3a5a8e' : '#5a80b8');
    S.rect(5, 5, 24, 2, (i, j) => j === 0 ? '#2a2c34' : '#4a4e5a');                 // the empty window channel
    S.rect(29, 8, 3, 1, '#d8dce4'); S.px(29, 9, '#8a8e96');                         // the handle
    S.ell(9, 9.5, 2.5, 1.5, RU[1]); S.px(20, 10, RU[0]); S.px(21, 10, RU[1]);         // rust
    S.rect(1, 12, 34, 2, (i, j) => j === 0 ? '#3a5a8e' : '#24365a');                // the door's thick edge
    S.rect(14, 5, 4, 5, (i, j) => j === 0 ? '#e4e8ee' : i === 0 ? '#c8ccd4' : i === 3 ? '#7e8696' : '#a8aeb8'); S.rect(14, 6, 4, 1, '#5a4030'); S.px(18, 7, '#a8aeb8');
    S.rect(23, 6, 2, 3, '#f4ecd8'); S.px(23, 5, '#ffd27a'); S.px(23, 4, '#fff0b0');
  }, {o: '#2a2030', b: [[[-17, 0], [17, 0], [17, -8], [-17, -8]]], s: ['blob', 0, 0, 17, 2]});

  // the law: a red car door nailed up on a post like a coat of arms, three rules painted as signs:
  // a fire (share fire), a mouth crossed out (never ask a name), a coin in an open hand (always pay your debt)
  mk('cardoorsign', 24, 38, 12, 37, S => {
    S.rect(10, 26, 4, 11, (i, j) => j === 10 ? '#3a2618' : i === 0 ? '#a07448' : i === 3 ? '#4e3424' : '#7a5636');
    S.poly([[2, 2], [21, 2], [21, 27], [5, 27], [2, 23]], (x, y) => y === 2 ? '#f09080' : x <= 3 ? '#d86a5a' : x >= 20 ? '#7a2a28' : y >= 26 ? '#7a2a28' : '#b8463e');
    S.rect(4, 3, 16, 4, (i, j) => j === 0 ? '#2a2026' : '#4a3e48');                  // the window hole
    S.ell(18, 24, 1.5, 1, RU[1]); S.px(6, 25, RU[0]);
    const P = '#f4ecd8', Y = '#ffd27a';
    S.poly([[8, 13], [10.5, 8], [11.5, 10], [13, 8.5], [16, 13]], P); S.rect(11, 11, 2, 2, Y);                       // a fire
    S.rect(8, 15, 8, 4, (i, j) => (j === 1 || j === 2) && i > 0 && i < 7 ? (j === 1 ? '#7a2a28' : '#e8a0a0') : P);    // a mouth...
    S.line(7, 19, 16, 14, '#2a2026'); S.line(7, 20, 16, 15, '#5a2224');                                            // ...struck out
    S.ell(12, 22, 1.8, 1.6, Y); S.px(12, 22, '#c89030'); S.rect(8, 24, 8, 1, P); S.px(8, 23, P); S.px(15, 23, P);  // a coin in an open hand
    for (const [x, y] of [[3, 4], [20, 4], [3, 24], [20, 25]]) S.px(x, y, '#d8dce4');   // nails
  }, {o: '#2a1a1c', b: [[[-2, 0], [2, 0], [2, -2], [-2, -2]]], s: ['blob', 0, 0, 5, 1]});

  // the stash's guard: an old fridge that bites. Its door hangs a crack open on a row of crooked teeth.
  mk('fridge', 20, 30, 10, 29, S => {
    S.poly([[15, 4], [18, 2], [18, 25], [15, 28]], (x, y) => x === 15 ? '#8a8676' : '#a4a08e');     // the side
    S.rect(2, 4, 14, 24, (i, j) => j === 0 ? '#fffbe8' : i === 0 ? '#f0ead0' : i === 13 ? '#a8a48e' : j === 23 ? '#6a6658' : j > 18 ? '#c8c2a8' : '#e0dac0');
    S.poly([[2, 4], [15, 4], [18, 2], [5, 2]], '#f4f0dc');
    S.poly([[2, 10], [16, 10], [16, 15], [2, 13]], (x, y) => y <= 10 ? '#2a1a1c' : '#7a2a34');                 // the door gapes: a mouth
    for (let x = 3; x < 16; x += 3) { S.px(x, 11, '#fffbe8'); S.px(x + 1, 11, '#fffbe8'); S.px(x, 12, '#d8d0b8'); }   // top teeth
    for (let x = 4; x < 15; x += 3) S.px(x, 13 + Math.floor((x - 2) / 7), '#fffbe8');                               // bottom teeth
    S.rect(13, 6, 1, 4, '#8a8e96'); S.rect(13, 14, 1, 5, '#8a8e96');                                  // handles
    S.ell(5, 21, 2, 1.5, RU[1]); S.px(11, 24, RU[0]); S.px(12, 25, RU[1]);
    for (let i = 0; i < 8; i++) S.px(16 + (i % 2), 14 + i * 2 - (i % 2), i % 2 ? '#8a8e96' : '#c8ccd4');   // a chain
    S.rect(2, 28, 14, 1, '#3e3a30');
  }, {o: '#2e2a26', b: [[[-8, 0], [8, 0], [8, -4], [-8, -4]]], s: ['blob', 0, 0, 8, 2]});

  // a drum of lamp oil: what the crew trade for a favour, with a chalk mark on the lid
  mk('oildrum', 16, 21, 8, 20, S => {
    S.rect(1, 4, 14, 16, (i, j) => (j === 3 || j === 11) ? '#2a4a52' : i < 2 ? '#7ab0b0' : i > 11 ? '#2e5a62' : i < 5 ? '#5a9496' : '#407a80');
    S.ell(8, 4, 7, 2.5, (x, y) => y < 3 ? '#a8d0cc' : '#7ab0b0'); S.ell(11, 4, 1.2, .9, '#2a4a52');
    S.line(3, 3, 6, 5, '#f4f4e8'); S.line(3, 5, 6, 3, '#f4f4e8');
    S.ell(5, 15, 2, 1.5, RU[1]); S.rect(1, 19, 14, 1, '#1e3a40');
  }, {o: '#1e2a30', b: [[[-6, 0], [6, 0], [6, -3], [-6, -3]]], s: ['blob', 0, 0, 7, 2]});

  // ---------------------------------------------------------------- ep 12 · The Lighthouse
  // the keeper's oil can: dented red, brass long spout up-right, a handle on the back
  mk('oilcan', 14, 13, 6, 12, S => {
    S.ell(6, 8, 5, 4, (x, y) => y < 6 ? '#f08068' : x < 4 ? '#d85a4a' : x > 8 ? '#8a2a28' : '#b8403a');
    S.rect(1, 11, 10, 1, '#6a2224'); S.rect(4, 3, 4, 2, (i, j) => j === 0 ? '#ffe090' : '#c89a30');
    S.line(9, 6, 13, 1, '#e8c060'); S.line(9, 7, 12, 3, '#a87a28');
    S.line(1, 5, 0, 8, '#4a3a34'); S.px(1, 4, '#4a3a34'); S.px(2, 4, '#4a3a34');
    S.px(5, 9, '#f08068');                                                            // a dent catching the light
  }, {o: '#3a1a1a', b: [], s: ['blob', 0, 0, 4, 1]});

  // the lamp itself: a brass base and a ribbed glass lens round a flame
  mk('lamp', 26, 32, 13, 31, S => {
    S.rect(5, 24, 16, 7, (i, j) => j === 0 ? '#ffe090' : j === 6 ? '#6a4a1e' : i === 0 ? '#e8c060' : i === 15 ? '#8a6420' : '#c89a30');
    S.rect(8, 22, 10, 2, '#a87a28');
    S.ell(13, 13, 9, 10, (x, y) => { const rib = (y % 3 === 0); const c = x < 9 ? '#fff4c8' : x > 17 ? '#c8a050' : '#f0d488'; return rib ? mix(c, '#ffffff', .35) : c; });
    S.ell(13, 13, 3, 4.5, (x, y) => y < 11 ? '#ffffff' : '#ffe8a0'); S.px(13, 15, '#ff9a3a');
    S.rect(9, 2, 8, 2, (i, j) => j === 0 ? '#ffe090' : '#a87a28'); S.rect(12, 0, 2, 2, '#c89a30');
  }, {o: '#4a3010'});

  // the lamp-room glow: a soft round to lay over the lamp (translucent, no outline; anchor at its centre)
  mk('lampglow', 72, 72, 36, 36, S => {
    for (let y = 0; y < 72; y++) for (let x = 0; x < 72; x++) { const r = Math.hypot(x - 35.5, y - 35.5) / 36; if (r > 1) continue;
      const band = r < .25 ? .55 : r < .45 ? .32 : r < .7 ? .17 : .07;                 // stepped, so it stays pixel-art
      if (r > .7 && (x + y) % 2) continue;
      S.px(x, y, `rgba(255,214,120,${band})`); }
  }, {outline: false});
}

// Rain overlay: slanting pixel rain plus splashes, drawn straight on a 2D context sized to the game view (in game pixels).
// t in seconds. Cheap: about one drop per 160 px², fillRect only, no state. Call after the world, before the UI.
function rain4(ctx, w, h, t, opt = {}) {
  const n = opt.n || Math.floor(w * h / 160), slant = opt.slant ?? .35, speed = opt.speed || 260;
  const hs = i => { let v = (i * 2654435761) >>> 0; v = (v ^ (v >>> 15)) * 2246822519 >>> 0; return (v ^ (v >>> 13)) / 4294967296; };
  ctx.fillStyle = opt.col || 'rgba(206,222,240,.7)';
  for (let i = 0; i < n; i++) {
    const sp = speed * (.8 + hs(i * 3) * .4), len = 4 + (hs(i * 7) * 4 | 0), span = h + 40;
    const y = ((hs(i) * span + t * sp) % span) - 20, x = ((hs(i * 5) * (w + 40) - y * slant) % (w + 40) + w + 40) % (w + 40) - 20;
    for (let k = 0; k < len; k++) ctx.fillRect(Math.round(x - k * slant), Math.round(y - k), 1, 1);
  }
  ctx.fillStyle = opt.splash || 'rgba(220,232,244,.6)';
  const m = Math.floor(n / 3), cyc = .35;
  for (let i = 0; i < m; i++) {
    const ph = (t / cyc + hs(i * 11)) % 1, c = Math.floor(t / cyc + hs(i * 11));
    const x = Math.floor(hs(i * 13 + c * 7919) * w), y = Math.floor(hs(i * 17 + c * 104729) * h);
    if (ph < .33) ctx.fillRect(x, y, 1, 1);
    else if (ph < .66) { ctx.fillRect(x - 1, y - 1, 1, 1); ctx.fillRect(x + 1, y - 1, 1, 1); }
    else if (ph < .85) { ctx.fillRect(x - 2, y, 1, 1); ctx.fillRect(x + 2, y, 1, 1); }
  }
}


  const out = {};
  const mk = (name, w, h, ax, ay, fn, opt = {}) => {
    if (!['container', 'containerin', 'floodpool0', 'floodpool1'].includes(name)) return;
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
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x_ = cv.getContext('2d');
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c || c === '#000001') continue; x_.fillStyle = c; x_.fillRect(x, y, 1, 1); }
    out[name] = {cv, ax, ay, w, h}; };
  try { m4Paint(mk); } catch (e) { console.error('m4Paint', e); }
  return {spr: out, rain4};
})();
function spr36(name, x, y, al) { const S = ART36.spr[name]; if (!S) return; if (al != null) { const a0 = g.globalAlpha; g.globalAlpha = a0 * al; g.drawImage(S.cv, Math.round(x - S.ax), Math.round(y - S.ay)); g.globalAlpha = a0; } else g.drawImage(S.cv, Math.round(x - S.ax), Math.round(y - S.ay)); }
// ---- the stranger's look: folk-m4 row 0 (green-grey waxed hood and cape, a swaddled baby), through the folk3 sheet trick -------------
const FOLK36_B64 = 'iVBORw0KGgoAAAANSUhEUgAAADAAAACbCAYAAAAk2RiqAAAWfmNhQlgAABZ+anVtYgAAAB5qdW1kYzJwYQARABCAAACqADibcQNjMnBhAAAAFlhqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOjk5NTg3M2U4LTMzYzgtNDkzYy1hMzQxLTE4MDA2ZDhlNDEyNAAAAAOTanVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAAuGp1bWIAAABEanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzAAAAABhjMnNoDbJP5HFxQus6c6jRo6pDNgAAAGxjYm9yo2lkYzpmb3JtYXRpaW1hZ2UvcG5namluc3RhbmNlSUR4LHhtcDppaWQ6YmQzYzk5MDMtN2EwNC00MmI3LThmNGQtYmYwODQzZDQ1MTIxbHJlbGF0aW9uc2hpcGhwYXJlbnRPZgAAAeJqdW1iAAAAQWp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuYWN0aW9ucy52MgAAAAAYYzJzaO3Jj6RdwdKmOHAKC7NIrrgAAAGZY2JvcqJnYWN0aW9uc4KiZmFjdGlvbmtjMnBhLm9wZW5lZGpwYXJhbWV0ZXJzoWtpbmdyZWRpZW50c4GiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYIP1EKhrutfRkuJ/ujiWu0nqk94hyLlRVVSHPVpvjFWtHpGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2ipIuLUdT9Eho/oiL8OyIMXAAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkTQAAAAAAAAAAAAAAAABkaGFzaFggybS99m41lIS8fK9LGH2sU71lpKPEW6xWUmrYArZrgXlkbmFtZW5qdW1iZiBtYW5pZmVzdGpleGNsdXNpb25zgaJlc3RhcnQYIWZsZW5ndGgZFooAAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTo5OTU4NzNlOC0zM2M4LTQ5M2MtYTM0MS0xODAwNmQ4ZTQxMjQvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDo3MmQ2ZjBhMy1iNTAzLTRkYzAtYWU1ZS0xMGQzODFiOGViY2VyY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFgg/UQqGu619GS4n+6OJa7SeqT3iHIuVFVVIc9Wm+MVa0eiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYIP6rB/GiIcn7RQDoGSckcWG5eqqykawrptvlP5EzGJZqomN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYIMx2GmtUwFK++lrZhMkIV5AYEXqEtCBsAqSs36rIyc76dGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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';
const FOLKIMG36 = new Image(); FOLKIMG36.src = 'data:image/png;base64,' + FOLK36_B64;
{ const df = drawFolk; drawFolk = function (f, a, b, t) {
    if (!f.sheet36) return df(f, a, b, t);
    const keep = {}, F2 = A.folk2; for (const k in FOLKIMG2) keep[k] = FOLKIMG2[k];
    for (const k in FOLKIMG2) FOLKIMG2[k] = FOLKIMG36; A.folk2 = A.folk3 || F2; const s2 = f.sheet2; f.sheet2 = true;
    try { return df(f, a, b, t); } finally { f.sheet2 = s2; A.folk2 = F2; for (const k in keep) FOLKIMG2[k] = keep[k]; } }; }
// ---- places ------------------------------------------------------------------------------------------------------------------------
// The old gate (3600,1728) opens onto a dry rise; the road runs down it to a plank bridge over the creek (3797,1922). The creek
// comes up over the bridge and the low road both sides. The container sits on the rise, off the road, the only high ground.
const CONT36 = {x: 3690, y: 1888};
const DOOR36 = [CONT36.x + 7, CONT36.y + 8];
const FLOOD36 = [[3782, 1906], [3804, 1930], [3828, 1954]];
const OVER36 = {x: 4128, y: 2664};
PK22_KEEP.push([3700, 1900, 150]);
// the room: containerin (200x140) drawn at (60,20) of a 320x180 room canvas
const RX36 = 60, RY36 = 20;
const SEAT36 = {str: [100, 114], rng: [204, 128], kettle: [176, 96], water: [223, 92], names: [244, 94]};
r17Make('cont36', R => { const {q, P} = R; P(0, 0, 320, 180, '#07060a'); const S = ART36.spr.containerin; if (S) q.drawImage(S.cv, RX36, RY36);
  R.blk.push([[0, 0], [211, 0], [211, 85], [0, 85]], [[235, 0], [320, 0], [320, 85], [235, 85]], [[211, 0], [235, 0], [235, 77], [211, 77]],
    [[0, 0], [72, 0], [72, 180], [0, 180]], [[248, 0], [320, 0], [320, 180], [248, 180]], [[0, 157], [320, 157], [320, 180], [0, 180]],
    [[155, 125], [183, 125], [183, 138], [155, 138]], [[163, 80], [188, 80], [188, 91], [163, 91]], [[199, 91], [210, 91], [210, 99], [199, 99]]); },
  {entry: [223, 98], exit: {x0: 212, x1: 234, y0: 78, y1: 89}, lights: [[166, 116, 46, 1.0], [174, 74, 30, .7]]});
ROOMS17.push('cont36'); INTERACT.cont36 = INTERACT.cont36 || [];
SCENES.cont36 = {w: 320, h: 180, room: true, doors: [{...A.cont36.exit, to: 'wild', at: [DOOR36[0], DOOR36[1] + 6], dir: 0, kind: 'auto', side: 'n'}]};
SCENES.wild.doors.push({x0: DOOR36[0] - 7, x1: DOOR36[0] + 7, y0: DOOR36[1] - 8, y1: DOOR36[1] + 6, to: 'cont36', at: A.cont36.entry, dir: 0, kind: 'press', label: 'to go in', badge: [DOOR36[0], DOOR36[1] - 46], when: on36});
Object.assign(ROLES, {str36: 'Stranger'});
const R36 = {flash: 0, thT: 14, rain: 0, rk: 0, cry: 0};
// ---- the people ----------------------------------------------------------------------------------------------------------------------
const str36 = npc17('str36', 'cont36', SEAT36.str[0], SEAT36.str[1], 0, true, () => on36() && !E36().gone, f => strTalk(f), {face: 1});
str36.sheet36 = true;
SPK.str36 = () => [str36.x, str36.y, str36.y - 31];
{ const sp = SPK.ranger; SPK.ranger = () => scene === 'cont36' && !party.some(q => q.id === 'ranger') ? [SEAT36.rng[0], SEAT36.rng[1], SEAT36.rng[1] - 33] : sp(); }
INTERACT.cont36.push({x: SEAT36.rng[0], y: SEAT36.rng[1], r: 22, label: 'to talk', badge: [SEAT36.rng[0], SEAT36.rng[1] - 40], when: () => on36() && !party.some(q => q.id === 'ranger'), act: () => rngTalk36()});
// ---- the clock: every Enter in here costs some of the day. The creek goes down at dark, never before. -----------------------------------
const CAP36 = () => E36().name ? 18.6 : 17.4;
function tick36(h) { hour = Math.min(CAP36(), Math.max(hour, 9) + h); }
// after each thing you do, the day decides what happens next
const soon36 = () => { R36.next = 1; };
function next36() { const e = E36(); if (e.done) return;
  if (!e.song && hour >= 12.9) return song36();
  if (e.song && !e.dog && hour >= 15.4) return dog36();
  if (e.name && !e.done) return end36(); questSync(); saveGame('rain'); }
function arrive36() { const e = E36(); if (e.in) return; e.in = 1;
  const late = hour >= 15 || hour < 6;
  const lines = [['boy', 'Rain like gravel on a tin roof. Inside, a lamp, a stove, and a woman in a waxed hood with a baby asleep inside it.'],
    ['str36', 'In you come. Mind the bucket.'], ['ranger', 'Bridge is under.'],
    ['str36', 'Creek does that. Goes down at dark. Always has. Not a minute before.'], ['str36', 'Kettle\'s there. Might as well.']];
  say2(lines, () => { if (late) card32('You sleep sitting up against the steel. All night the rain doesn\'t let up once. Morning, and still raining.',
      () => { const s = S17(); s.hd = (s.hd || 0) + 1; hour = 9.4; }, () => { questSync(); saveGame('rain-in'); });
    else { hour = Math.max(hour, 9.2); questSync(); saveGame('rain-in'); } }); }
// the stranger
function strTalk(f) { const e = E36();
  if (e.done) return say2([['str36', ['West, me. Back to Mum\'s. She doesn\'t know I\'m coming yet.', 'Mind how you go.'][f.line++ % 2]]]);
  if (!e.song) { const L = [[['str36', 'He\'s eleven weeks. Hasn\'t had a quiet day yet. Not one.'], ['boy', 'She tucks the blanket in under his chin. He frowns at it in his sleep.']],
      [['str36', 'Somebody always leaves something in here. Tea, last time. Before that, a jar of pickled onions.'], ['str36', 'Nobody\'s ever that hungry.']],
      [['str36', 'You two going east?'], ['boy', 'Yeah.'], ['str36', 'Nothing east. That\'s what they say. They say that about everywhere, mind.']]];
    return say2(L[f.line++ % 3], () => { tick36(1); soon36(); }); }
  if (!e.dog) return say2([[['str36', 'Never seen him go off like that for anyone. Not even me.'], ['ranger', '...'], ['str36', 'Don\'t get a big head about it.']],
      [['str36', 'His dad\'s not... He\'s not around.'], ['boy', 'She says it to the baby, not to you. You don\'t ask.']]][f.line++ % 2], () => { tick36(1); soon36(); });
  return say2([['str36', ['Go on, then. Put your name on. Everyone does.', 'Mars. I like that.'][f.line++ % 2]]], () => { tick36(.5); soon36(); }); }
// the Ranger (he sits by the crate; nobody's going anywhere)
function rngTalk36() { const e = E36(), r = (e.rl = (e.rl || 0) + 1);
  if (e.done) return say2([['ranger', 'There\'s an overpass on a bit. You can see the whole heath off it.']]);
  if (!e.song) return say2([[['ranger', 'Don\'t look at me. I\'m no good with small ones.']], [['boy', 'He\'s whittling a tent peg. It doesn\'t need whittling.'], ['ranger', 'It\'s nearly a peg.']],
      [['ranger', 'Creek\'s a creek. It\'ll go down. Sit.']]][r % 3], () => { tick36(1); soon36(); });
  if (!e.dog) return say2([[['boy', 'He keeps looking over at the baby. Checking. Like it might need another verse.']], [['ranger', 'He walked it all the way home. The whole song, over and over.'], ['ranger', 'Gate wouldn\'t have him, after. So he sang it at the gate.']]][r % 2], () => { tick36(1); soon36(); });
  if (!e.name) return say2([['ranger', 'Here.'], ['boy', 'He holds his knife out, handle first, and nods at the door.']]);
  return say2([['ranger', 'Didn\'t know how to spell it.']]); }
// the stove
INTERACT.cont36.push({x: SEAT36.kettle[0], y: SEAT36.kettle[1], r: 14, label: 'to put the kettle on', badge: [SEAT36.kettle[0], SEAT36.kettle[1] - 52], when: () => on36() && !E36().done,
  act() { const e = E36(), k = (e.tea = (e.tea || 0) + 1);
    say2([[['boy', 'The kettle takes forever. Nobody minds. There\'s nowhere to be.'], ['str36', 'Two sugars. Ta.']],
      [['boy', 'Tea again. Somebody\'s left a tin of biscuits with one biscuit in it. Nobody eats it. It\'s a matter of principle now.']],
      [['boy', 'The stove ticks. Steam off three cups. The rain doesn\'t care either way.']]][(k - 1) % 3], () => { tick36(1.25); soon36(); }); }});
// the doorway: watch the water
const WATER36 = [[10.5, 'Brown water, quick and wide, over the bridge rail. Rain hammers rings into all of it.'], [12, 'A whole tree goes by, upside down, turning slow, like it\'s having a look round.'],
  [13.5, 'A plastic chair goes past. Then its cushion, separately, a while later.'], [15, 'It\'s stopped coming up. It hasn\'t started going down.'], [16.5, 'The light\'s going yellow under the cloud. The water\'s the colour of tea.'], [99, 'Still raining. Still water. Still here.']];
INTERACT.cont36.push({x: SEAT36.water[0], y: SEAT36.water[1], r: 11, label: 'to watch the water', badge: [SEAT36.water[0], SEAT36.water[1] - 40], when: () => on36() && !E36().done,
  act() { const line = (WATER36.find(w => hour < w[0]) || WATER36[WATER36.length - 1])[1]; card32(line, () => { tick36(1.5); }, () => soon36()); }});
// the door: the names
INTERACT.cont36.push({x: SEAT36.names[0], y: SEAT36.names[1], r: 11, label: () => E36().dog && !E36().name ? 'to scratch your name' : 'to read the door', badge: [SEAT36.names[0], SEAT36.names[1] - 46], when: on36,
  act() { const e = E36();
    if (e.dog && !e.name) return say2([...(e.read ? [] : [['boy', 'The inside of the door is scratched all over with names. Dozens, over and under each other, years of them.'], ['str36', 'Everyone who\'s sat out a flood in here. You put yours on before you go. That\'s the rule.']]), ['ranger', 'Here.'], ['boy', 'His knife, handle first.'], ['boy', 'You find a bit of door nobody\'s used yet, low down, by the hinge.'],
      ['boy', 'Your name. You go over it twice, so the rain can\'t have it.'], ['boy', 'Last time you saw it written anywhere, somebody had cut it through.'],
      ['boy', 'He takes the knife back. Then he crouches, and under yours he scratches something small.'], ['boy', 'A dog. Badly. Four legs, a tail, one ear up.'], ['ranger', 'Didn\'t know how to spell it.']],
      () => { e.name = 1; tick36(1.5); hour = Math.max(hour, 18.1); soon36(); });
    if (e.name && typeof done37 === 'function' && done37()) return say2([['boy', 'Your name, gone over twice, and the dog under it. Under the dog, a name you don\'t know. The scratches are still pale.']]);
    if (e.name) return say2([['boy', 'Down by the hinge, under all the others: your name, gone over twice. Under it, a dog with one ear up.']]);
    const first = !e.read; e.read = 1;
    say2(first ? [['boy', 'The inside of the door is scratched all over with names. Dozens. Over and under each other, years of them.'], ['boy', 'Some have dates. One\'s a row of tally marks somebody gave up on. One\'s just a drawing of a duck.'],
      ['str36', 'Everyone who\'s sat out a flood in here. You put yours on before you go. That\'s the rule.'], ['boy', 'Whose rule?'], ['str36', 'Dunno. It\'s on the door.']]
      : [['boy', ['Names on names. Somebody went over theirs so many times it\'s a hole.', 'Hers is on here, she says. Up high. She doesn\'t show you which.'][(e.rd = (e.rd || 0) + 1) % 2]]], () => { tick36(.5); soon36(); }); }});
// ---- the beats -------------------------------------------------------------------------------------------------------------------------
function thunder36(big) { R36.flash = big ? 1 : .7; R36.cry = big ? 4 : 2.5; }
function song36() { const e = E36(); thunder36(true);
  say2([['boy', 'Thunder, right on top of you. The whole box rings like a bell.'], ['boy', 'The baby goes off like a kettle.'], ['str36', 'Shh. Shh. I know. I know.'],
    ['boy', 'She walks him three steps one way, three steps back. There isn\'t room for four.'], ['boy', 'He won\'t stop. She looks like she hasn\'t slept since the roads went.'],
    ['ranger', '...Give him here.'], ['boy', 'He holds the baby like a sack of flour he\'s worried about. Then he starts to hum.'],
    ['boy', 'Something slow, with a march in it. Left, right. Left, right.'], ['boy', 'The crying runs out of puff. A hiccup. Nothing.'],
    ['str36', '(Whispering.) Where\'d you get that?'], ['ranger', 'My dad\'s. They sang it walking.'], ['ranger', 'He said it keeps your feet going when nothing else will.'],
    ['boy', 'He doesn\'t give the baby back for a long while. Nobody asks him to. When he does, it\'s asleep, and she very nearly is.']],
    () => { e.song = 1; tick36(1); questSync(); saveGame('rain-song'); }); }
function dog36() { const e = E36(); thunder36(false);
  say2([['boy', 'Thunder again, further off. The baby only frowns.'], ['boy', 'Your hand goes down by your knee, to where a head always was in a storm.'], ['boy', 'Just the floor.'],
    ['str36', 'You had a dog.'], ['boy', '...'], ['boy', 'Mars.'], ['boy', 'His name was Mars.'], ['boy', 'You haven\'t said it out loud since. It sounds smaller than he was.'],
    ['str36', 'Mars. That\'s a good name for a dog.'], ['ranger', '(Quietly, like he\'s putting it somewhere safe.) Mars.']],
    () => { e.dog = 1; tick36(1); questSync(); saveGame('rain-dog'); }); }
function end36() { const e = E36();
  say2([['str36', 'Listen.'], ['boy', 'Nothing on the roof. Then one drip. Then a long gap before the next.']],
    () => card32('The water goes down the way it came up. All at once, and then slowly.', () => { e.done = 1; S17().e36.done = 1; hour = Math.max(hour, 18.7); R36.flash = 0; },
      () => say2([['str36', 'West, me. Back to Mum\'s. She doesn\'t know I\'m coming yet.'], ['str36', 'Mind how you go, you two.'],
        ['boy', 'The Ranger gets up and stretches, slow, the way he does at the end of a long day\'s walking.'], ['ranger', 'There\'s an overpass on a bit. You can see the whole heath off it.']],
        () => { questSync(); saveGame('rain-done'); }))); }
// that night, from the overpass
function over36() { const e = E36(); if (e.saw) return; e.saw = 1;
  runCut([{at: 0, fn: () => { talkClose(); document.body.classList.add('carding'); }}, {at: 0, dur: 1, during: k => { cardDim = k; }},
    {at: 1.2, fn: () => { cardText = 'Up the broken end of the overpass, on your hands. It stops in the air.'; }}, {at: 4.4, fn: () => { cardText = ''; hour = Math.max(hour, 20.4); __scape.setScene('wild', OVER36.x - 20, OVER36.y + 16, 1); }},
    {at: 4.6, dur: 1.2, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: 6, fn: () => { cardDim = 0; document.body.classList.remove('carding');
      say2([['boy', 'From up here the whole heath is laid out, flat and black, still wet.'], ['boy', 'Right out in the middle of it, a lighthouse. No sea for days in any direction.'], ['boy', 'No light in it, either.'],
        ['ranger', 'That\'s not right. That\'s always lit.'], ['boy', 'Below you, under the span, a thread of smoke. Somebody\'s fire.'], ['ranger', 'Crew. They live under there.'], ['ranger', '...I nearly ran with them, once.']],
        () => { questSync(); saveGame('rain-overpass'); }); }}]); }
// ---- the Ranger sits with them in here (out of the party while inside; back in at the door) --------------------------------------------
{ const se = sceneEntered; sceneEntered = function (from) { const r = se(from);
    if (scene === 'cont36') { const i = party.findIndex(q => q.id === 'ranger'); if (i >= 0) { party.splice(i, 1); R36.took = 1; } if (on36() && !E36().in) setTimeout(() => arrive36(), 350); }
    if (from === 'cont36' && done36()) E36().gone = 1;
    if (from === 'cont36' && scene === 'wild' && R36.took) { R36.took = 0; rangerNpc.x = hero.x; rangerNpc.y = hero.y; addParty('ranger', true); const q = party.find(z => z.id === 'ranger'); if (q) { q.x = hero.x; q.y = hero.y; q.wait = .001; } }
    return r; }; }
// ---- drawing -----------------------------------------------------------------------------------------------------------------------------
const cont36Draw = nt24(function () { spr36('container', CONT36.x, CONT36.y); });
// the pools: up till ep 10 ends, then going down over the evening; once dry they stay gone (e36.dry)
const pool36Fal = () => { if (!done36()) return 1; const e = E36(); if (e.dry) return 0; return Math.max(0, Math.min(1, 1 - (hour - 18.7) / 1.3)); };
const pool36Draw = nt24(function (x, y, al) { spr36('floodpool' + (Math.floor(anim / .4) % 2), x, y, al); });
function rainWild36() { const k = R36.rk; if (k <= 0) return; const m = g.getTransform(), x0 = -m.e / (m.a || 1), y0 = -m.f / (m.d || 1);
  g.save(); g.translate(x0, y0); g.fillStyle = `rgba(40,52,70,${(.35 * k).toFixed(3)})`; g.fillRect(0, 0, W, H);
  g.globalAlpha = k; ART36.rain4(g, W, H, anim); g.globalAlpha = 1;
  if (R36.flash > 0) { g.fillStyle = `rgba(230,236,255,${(.45 * R36.flash).toFixed(3)})`; g.fillRect(0, 0, W, H); } g.restore(); }
function room36Draw() { const e = E36(), h = hour;
  // the afternoon going down in here: the box gets dimmer and bluer as the day goes (the lamp holds its own)
  const k = Math.max(0, Math.min(1, (h - 11) / 8)); g.fillStyle = `rgba(16,20,40,${(.32 * k).toFixed(3)})`; g.fillRect(RX36, RY36, 200, 140);
  glow(RX36 + 106, RY36 + 94, 34, 'rgba(255,200,120,A)', .18 + .12 * k);
  if (!e.done) { for (const [x, y, w, hh] of [[RX36 + 150, RY36 + 10, 26, 52], [RX36 + 72, RY36 + 14, 24, 18]]) { g.save(); g.beginPath(); g.rect(x, y, w, hh); g.clip(); g.translate(x, y); ART36.rain4(g, w, hh, anim, {n: Math.floor(w * hh / 60)}); g.restore(); }
    // the leak into the pot
    const d = (anim * 1.6) % 1; g.fillStyle = 'rgba(180,212,232,.9)'; g.fillRect(RX36 + 144, RY36 + 40 + Math.round(d * 30), 1, 2); }
  if (e.name) { g.fillStyle = '#f4ece0'; g.fillRect(RX36 + 181, RY36 + 52, 5, 1); g.fillRect(RX36 + 182, RY36 + 54, 4, 1); g.fillStyle = '#5e423e'; g.fillRect(RX36 + 182, RY36 + 57, 3, 1); g.fillRect(RX36 + 182, RY36 + 58, 1, 1); g.fillRect(RX36 + 184, RY36 + 58, 1, 1); g.fillRect(RX36 + 184, RY36 + 56, 1, 1); } }
function roomFx36() { if (R36.flash > 0) { g.fillStyle = `rgba(230,236,255,${(.4 * R36.flash).toFixed(3)})`; g.fillRect(RX36, RY36, 200, 140); }
  if (R36.cry > 0 && !E36().song) { const x = str36.x + 6, y = str36.y - 30, b = Math.floor(anim * 8) % 2; g.fillStyle = '#fff3dc'; g.fillRect(x + 2, y - 4 - b, 1, 3); g.fillRect(x + 5, y - 6 + b, 1, 3); g.fillRect(x + 8, y - 4 - b, 1, 3); }
  if (R36.cry > 0 && E36().song) { const x = SEAT36.rng[0] - 2, y = SEAT36.rng[1] - 40, b = Math.floor(anim * 2) % 2; g.fillStyle = 'rgba(255,243,220,.85)'; g.fillRect(x + b, y, 2, 1); g.fillRect(x + 4 - b, y - 3, 2, 1); } }
{ const ro = roomOver17; roomOver17 = function (cx, cy) { ro(cx, cy); if (scene === 'cont36') room36Draw(); }; }
// ---- hooks -----------------------------------------------------------------------------------------------------------------------------
if (!window.__k36) {
  const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild') return;
    const near = (x, y, r) => Math.abs(x - hero.x) < r && Math.abs(y - hero.y) < r;
    if (near(CONT36.x, CONT36.y, 700)) items_.push({x: CONT36.x, y: CONT36.y, hw: 36, hh: 52, d: cont36Draw});
    const fal = pool36Fal();
    if (fal > 0 && hour < 23 && near(FLOOD36[1][0], FLOOD36[1][1], 700)) for (const [x, y] of FLOOD36) items_.push({x, y: y - 40, hw: 45, hh: 20, d: () => pool36Draw(x, y, fal < 1 ? fal : null)});
    if (R36.rk > 0) items_.push({x: hero.x, y: hero.y + 5000, hw: 1, hh: 1, d: rainWild36}); };
  const i13 = items13; items13 = function (out, a, b, t) { i13(out, a, b, t); if (scene !== 'cont36') return;
    if (!party.some(q => q.id === 'ranger') && on36()) out.push({x: SEAT36.rng[0], y: SEAT36.rng[1], hw: 8, hh: 31, d: () => drawMember({id: 'ranger', x: SEAT36.rng[0], y: SEAT36.rng[1], dir: 2, moving: false, walk: 0, shot: 0, fadeIn: 1}, a, b, t)});
    out.push({x: 160, y: 999, hw: 1, hh: 1, d: roomFx36}); };
  const sa = story13After; story13After = function (dt) { sa(dt); if (!story.s17) return; const e = E36();
    if (R36.next && !cut && !convo) { R36.next = 0; next36(); }
    R36.flash = Math.max(0, R36.flash - dt * 2.2); R36.cry = Math.max(0, R36.cry - dt);
    const wet = on36() && !e.done && scene === 'wild' && Math.hypot(hero.x - CONT36.x, hero.y - CONT36.y) < 1000;
    R36.rk += ((wet ? 1 : 0) - R36.rk) * Math.min(1, dt * 1.5); if (R36.rk < .01) R36.rk = 0;
    if (e.done && !e.dry && (hour >= 20 || hour < 18.7)) e.dry = 1;
    if (!on36() || e.done) { if (e.done && !e.saw && scene === 'wild' && Math.hypot(hero.x - OVER36.x, hero.y - OVER36.y) < 170 && !cut && !convo) over36(); return; }
    // the day is held while the creek's up: it won't go dark on you out there either
    if (e.in && (scene === 'cont36' || wet) && hour > CAP36() && hour < 23) hour = CAP36();
    if (scene === 'wild' && !e.seen && Math.hypot(hero.x - FLOOD36[1][0], hero.y - FLOOD36[1][1]) < 190 && !cut && !convo) { e.seen = 1;
      say2([['boy', 'The low road east is just water, brown and quick. The bridge is somewhere under it.'], ['ranger', 'Not wading that.'], ['ranger', 'There\'s a box up the rise. Light in it.']], () => { questSync(); saveGame('rain-seen'); }); }
    // thunder now and then while you wait; the baby cries every time
    if ((scene === 'cont36' || wet) && !cut && !convo) { R36.thT -= dt; if (R36.thT <= 0) { R36.thT = 22 + Math.random() * 12; thunder36(false);
      if (scene === 'cont36' && e.in) say(e.song ? 'Thunder. The baby stirs. Two bars of the marching song, under his breath, and it settles.' : 'Thunder. The baby wakes and wails. She rocks him till he stops.', 3.4); } } };
  // the flood is a wall till the day's spent: the bridge and the low road both sides
  const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild') {
      if (Math.abs(x - 3805) < 80 && Math.abs(y - 1930) < 60 && pool36Fal() > .25) for (const [fx, fy] of FLOOD36) if (((x - fx) / 44) ** 2 + ((y - fy) / 19) ** 2 < 1) return true;
      if (Math.abs(x - CONT36.x) < 40 && Math.abs(y - CONT36.y) < 16 && inPoly(x, y, [[CONT36.x - 27, CONT36.y - 2], [CONT36.x + 23, CONT36.y - 2], [CONT36.x + 37, CONT36.y - 14], [CONT36.x - 13, CONT36.y - 14]])) return true; }
    return wb(x, y); };
  // the old road-east content (r24) waits until the water's down
  { const gate = w => function () { return done36() && w.apply(this, arguments); };
    for (const f of FOLK) if (f.scene === 'wild' && /24$/.test(f.id) && f.when) f.when = gate(f.when);
    for (const q of INTERACT.wild) if (q.when && (q.when === onRoad24 || /onRoad24/.test(String(q.when)))) q.when = gate(q.when);
    if (typeof fr24On === 'function') { const fo = fr24On; fr24On = function () { return done36() && fo(); }; } }
  const qt0 = questText; questText = function () { const S = story; if (!S.s17 || !on36()) return qt0(); const e = E36();
    if (!e.done) { if (!e.in) return e.seen ? 'The box up the rise. Light in it.' : 'East, then. He knows the road. Mostly.';
      if (scene !== 'cont36') return 'The creek\'s up. It goes down at dark. In out of the rain.';
      if (!e.song) return 'Wait it out. Nobody\'s going anywhere.'; if (!e.dog) return 'Wait it out. The rain doesn\'t care.';
      if (!e.name) return 'Everyone who waited in here put their name on the door.'; return 'Listen.'; }
    if (!e.saw) return 'An overpass on a bit. You can see the whole heath off it.'; const r = qt0(); return /^East, then/.test(r) ? 'A dark lighthouse. Smoke under the overpass.' : r; };
  window.__k36 = {ev: s => eval(s)};
}
