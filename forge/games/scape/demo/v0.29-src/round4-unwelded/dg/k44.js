// =====================================================================================================================
// v0.29 · EP 17 "UNDER THE SQUARE" (k44.js, dungeon 3, loads after k43). M7. Dungeon.
//   Image: under Kindlewick, a dark that is exactly Grandma's kitchen.
//   Feeling: longing as a trap. Not every familiar thing is home.
//   The old one looked down at the square (ep 16). In the middle of Candle Square the old cellar grille stands lifted a hand's width,
//   grey coming up through the bars. Down there: the chandlers' wax cellars, an old brick cistern, a smugglers' stair, the leak.
//   THE MECHANIC (never explained): every room has two ways on. One glows like her stove, orange and alive, the kettle ticking up to
//   the boil, and it PULLS him (a slow drift towards it while he's near; he can walk against it). The other is cold and plain, with dust
//   drifting into it on a draught. The warm way opens into her kitchen, whole and perfect, until it isn't: the kettle never boils, the
//   chair is pulled out for nobody, the colour drains, and the things in it get up. Fight, and the kitchen is a damp cellar wall; you
//   come out where you went in. Each visit goes wrong a different way. The cold way is the true one.
//   FOES (ghostly, not material; the boy can hit them, arrows and fists of the waking world can't; each has one ability):
//     moth  · light-eaters: they flutter in, cling, and his pool of light shrinks while they hang on; a hit shakes one off for good.
//     steam · kettle-breath: winds up with a rising whistle, then shoots across the room and leaves scalding steam where it went.
//     coat  · (tough) her cardigan with no one in it: opens its arms and draws him in like a hug, then closes. Only when it's
//             hanging spent after a close (or pinned by the witch's spark, or in the slip) can it be hit. Four hits.
//     hearth· (boss, at the leak) her stove, huge and pale: warm patches bloom on the floor and burst; then the oven door hangs
//             open and it can be hit. It calls steam and moths as it weakens.
//   The witch (the heckler from ep 14; crew Take A "Blazer and Wand", the old v0.17 party member witch17_png reused) is down here
//   trying to shut the leak alone, stuck in her own chalk ring in the cistern with a coat and two steams going round it. Once they're
//   gone she joins (his rule: mid-dungeon), insufferable about it. Her spark pins a ghost now and then.
//   The dream slip: held empty in the dungeon; it fills by itself at the leak once the hearth has him down to half (k30's refill, here).
//   At the bottom, a rusted gate on a smugglers' tunnel running off towards the coast. They shut the leak together: her ring, his hands on
//   the iron lid (a ring of little stones cut in it). Up the stair: the square is full of night things, and the town is blaming outlanders.
// Hand-off in: S17().e43.done. Hand-off out: S17().e44 = {done: 1, witch: 1}, 'witch' in the party, S17().witch = true.
// Rooms: u44a (wax cellar) > u44b (cistern, the witch) > u44c (smugglers' stair) > u44d (the leak). u44k = the kitchen (every warm way).
// =====================================================================================================================
const E44 = () => { const s = S17(); if (!s.e44 || typeof s.e44 !== 'object') s.e44 = {}; return s.e44; };
const pre44 = () => !!story.s17 && !!(S17().e43 && S17().e43.done);
const on44 = () => pre44() && !E44().done;
const done44 = () => !!(story.s17 && S17().e44 && S17().e44.done);
const ROOMS44 = ['u44a', 'u44b', 'u44c', 'u44d', 'u44k'];
const in44 = () => ROOMS44.includes(scene);
const GRATE44 = [4440, 784];                                   // the old cellar grille, set in Candle Square's flags (south of the stage)
const F44 = {list: [], fx: [], patches: [], enc: null, lightR: 52, lightT: 52, pull: 0, pullCd: 0, pt: 0, boss: null, wit: 0, said: {}, back: null, kt: 0, wrong: 0, bare: 0};
const ARCH44 = {u44a: {warm: 'w', cold: 'e'}, u44b: {warm: 'e', cold: 'w'}, u44c: {warm: 'w', cold: 'e'}};
const AX44 = {w: [52, 84], e: [236, 268]};                     // arch openings in the back wall (x range); floor in front of them y ~ 80
const WITCH44 = {x: 160, y: 116};
Object.assign(ROLES, {chand44: 'Chandler', watch44: 'Watch'});

// ---- the rooms (painted once, by hand) ------------------------------------------------------------------------------------------------
// v0.33: the cellars' stone, his dungeon pins' teal-grey (p44, p48), in place of the plain grey-brown
const ST44 = ['#121c22', '#1e3036', '#2c4646', '#3e6060', '#5a807a'];
function arch44(R, x0, x1, warm) { const {P} = R; const w = x1 - x0;
  P(x0 - 4, 10, w + 8, 56, ST44[2]); P(x0 - 4, 10, w + 8, 1, ST44[4]);
  for (let i = 0; i < 5; i++) P(x0 - 4 + i * ((w + 8) / 5 | 0), 10, 1, 4, ST44[1]);
  P(x0, 16, w, 50, '#07060b'); P(x0 + 2, 14, w - 4, 2, '#07060b');
  P(x0 - 4, 16, 4, 50, ST44[3]); P(x0 - 4, 16, 1, 50, ST44[4]); P(x1, 16, 4, 50, ST44[1]);
  if (warm) { P(x0 + 6, 52, w - 12, 12, '#120c0c'); P(x0 + 10, 40, 4, 1, '#1e1410'); }                    // a step down, nothing more: it's the light that does it
  else { P(x0 + 4, 56, w - 8, 8, '#0a0a10'); P(x0 + 4, 56, w - 8, 1, '#24222e'); } }
// ---- v0.35 (dungeons-v2): depth and light for the cellars, from p44 / p48 / n87 -----------------------------------------------------------------
// buttresses that come forward off the back wall, broken and cracked flagstones of mixed sizes, rubble, grime streaks, the drains spilling bright
// cyan into a pool (n87), and pools of light tinting the teal stone. Ep 17 keeps its lights cold and violet: the only warm light down here is the lure.
const H35 = (a, b, s) => { const q = Math.sin(a * 127.1 + b * 311.7 + (s || 0) * 74.7) * 43758.5453; return q - Math.floor(q); };
function rubble35(R, x, y, n, ramp, s) { const {P} = R; for (let i = 0; i < n; i++) { const rx = x + (H35(i, 1, s) - .5) * n * 3, ry = y + (H35(i, 2, s) - .5) * 5, w = 2 + (H35(i, 3, s) * 3 | 0), h = 2 + (H35(i, 4, s) * 2 | 0);
    P(rx, ry + h, w + 1, 1, 'rgba(6,8,12,.5)'); P(rx, ry, w, h, ramp[2]); P(rx, ry, w, 1, ramp[4]); P(rx + w - 1, ry + 1, 1, h - 1, ramp[1]); } }
function floorBreak35(R, x0, x1, y0, y1, ramp, s) { const {P} = R;
  for (let y = y0, r = 0; y < y1; y += 12, r++) for (let x = x0 - (r % 2) * 14; x < x1; x += 28) { const h = H35(x, y, s), xa = Math.max(x0, x), w = Math.min(x1, x + 28) - xa; if (w <= 2) continue;
    if (h < .22) { P(xa + 1, y + 1, w - 2, 10, ramp[1]); P(xa + 1, y + 1, w - 2, 1, ramp[2]); }                        // a sunk slab
    else if (h < .36) { P(xa + 1, y + 1, w - 2, 10, ramp[3]); P(xa + 1, y + 1, w - 2, 1, ramp[4]); }                   // a proud one, catching the light
    if (h > .3 && h < .5 && w > 14) P(xa + (w >> 1), y + 1, 1, 10, ramp[0]);                                            // split in two: mixed sizes
    if (h > .55 && h < .64) { let cx = xa + 4 + (H35(x, y, s + 1) * (w - 8) | 0); for (let k = 1; k < 11; k++) { cx += H35(k, x + y, s) < .5 ? 1 : -1; P(cx, y + k, 1, 1, ramp[0]); } }   // a crack
    if (h > .93) rubble35(R, xa + w - 5, y + 7, 3, ramp, x); } }
function streaks35(R, x0, x1, top, bot, s) { const {P} = R; for (let i = 0; i < 18; i++) { const x = x0 + H35(i, 5, s) * (x1 - x0) | 0, len = 8 + H35(i, 6, s) * (bot - top - 8) | 0;
    for (let k = 0; k < len; k++) P(x + (k > len * .7 && i % 2 ? 1 : 0), top + k, 1, 1, `rgba(6,14,16,${(.35 * (1 - k / len)).toFixed(2)})`); } }
function buttress35(R, x, ramp) { pillar36(R, x - 2, ramp, {torch: 1, crack: x % 3 === 0}); }   // v0.36: the buttresses stand forward, and carry the torches
function spill35(R, dx) { const {P, q} = R;   // n87: a drain arch spilling bright cyan into a pool on the floor
  P(dx + 3, 56, 6, 10, '#3ab8d8'); P(dx + 4, 56, 4, 10, '#8af4ff'); P(dx + 5, 56, 1, 10, '#e8ffff'); for (let k = 0; k < 4; k++) P(dx + 3 + (k % 2) * 4, 58 + k * 2, 1, 1, '#e8ffff');
  for (let y = 64; y < 78; y++) for (let x = dx - 10; x < dx + 22; x++) { const e = ((x - dx - 6) / 16) ** 2 + ((y - 70) / 6) ** 2; if (e > 1) continue; q.fillStyle = e > .8 ? '#1a4a5a' : e > .5 ? '#2a8aa8' : (x + y) % 5 === 0 ? '#a8f4ff' : '#48c4e0'; q.fillRect(x, y, 1, 1); }
  P(dx - 2, 66, 10, 1, '#e8ffff'); P(dx + 10, 72, 6, 1, '#c8faff'); }
function tint35(R, x, y, r, rgb, a) { const q = R.q, gr = q.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
  q.save(); q.beginPath(); q.rect(16, 0, 288, 170); q.clip(); q.globalCompositeOperation = 'lighter'; q.fillStyle = gr; q.fillRect(x - r, y - r, r * 2, r * 2); q.restore(); }
// ---- v0.36 (dungeons-v3, p48): tall walls with a lit top course, pillars that stand forward of the wall with a shadow at the foot,
// blind arches, missing and sunk flags, rubble at the wall foot, and torches whose orange pools sit on the stone floor and fade to teal.
// Everything outside the pools drops two steps. All of it is clipped to the room (never on the black margins).
const TORCH36 = {};
function clip36(q, fn) { q.save(); q.beginPath(); q.rect(16, 0, 288, 170); q.clip(); try { fn(); } finally { q.restore(); } }
function vault36(R, ramp) { const {P, q} = R;
  P(16, 0, 288, 4, ramp[3]); P(16, 0, 288, 1, ramp[4]); P(16, 4, 288, 1, ramp[0]); for (let x = 16; x < 304; x += 11) P(x, 1, 1, 3, ramp[1]);
  clip36(q, () => { const gr = q.createLinearGradient(0, 5, 0, 34); gr.addColorStop(0, 'rgba(4,6,12,.55)'); gr.addColorStop(1, 'rgba(4,6,12,0)'); q.fillStyle = gr; q.fillRect(16, 5, 288, 29); }); }
function blind36(R, x, w, ramp) { const {P} = R;   // a walled-up arch: a shallow recess, no way through
  for (let y = 14; y < 60; y++) { const hw = y < 14 + w / 2 ? Math.round(Math.sqrt(Math.max(0, (w / 2) ** 2 - (14 + w / 2 - y) ** 2))) : w / 2; if (hw < 1) continue;
    P(x + w / 2 - hw - 2, y, 2, 1, ramp[3]); P(x + w / 2 + hw, y, 2, 1, ramp[0]); P(x + w / 2 - hw, y, hw * 2, 1, (y >> 2) % 2 ? ramp[1] : '#141c22'); }
  for (let y = 22; y < 60; y += 6) for (let k = (y / 6) % 2 ? 0 : 5; k < w - 2; k += 10) P(x + k, y, 1, 6, '#0c1014');
  P(x - 2, 59, w + 4, 2, ramp[3]); }
function pillar36(R, x, ramp, o = {}) { const {P, q} = R, b = o.base || 80, w = 16;
  q.fillStyle = 'rgba(4,6,14,.5)'; q.fillRect(x + 2, b - 1, w + 8, 3); q.fillStyle = 'rgba(4,6,14,.28)'; q.fillRect(x + w + 4, b - 8, 6, 9);   // floor shadow at the foot
  P(x - 1, 0, w + 2, b - 6, ramp[0]); P(x, 0, w, b - 6, ramp[2]); P(x + 1, 0, 3, b - 6, ramp[3]); P(x + 1, 0, 1, b - 6, ramp[4]); P(x + w - 4, 0, 4, b - 6, ramp[1]);
  for (let y = 10; y < b - 8; y += 9) { P(x, y, w, 1, ramp[0]); P(x + 1, y + 1, w - 5, 1, ramp[3]); if ((y + x) % 3 === 0) P(x + 6 + (y % 5), y + 2, 1, 4, ramp[1]); }
  P(x - 3, 5, w + 6, 4, ramp[3]); P(x - 3, 5, w + 6, 1, ramp[4]); P(x - 3, 9, w + 6, 1, ramp[0]);                                       // the impost band
  P(x - 3, b - 9, w + 6, 4, ramp[3]); P(x - 3, b - 9, w + 6, 1, ramp[4]); P(x - 3, b - 5, w + 6, 5, ramp[2]); P(x + w, b - 5, 3, 5, ramp[1]); P(x - 3, b - 5, 1, 5, ramp[3]); P(x - 4, b, w + 8, 1, '#06080c');   // the plinth (3/4 top)
  if (o.crack) { let cx = x + 5; for (let k = 20; k < 46; k++) { cx += ((k * 7 + x) % 3) - 1; P(cx, k, 1, 1, ramp[0]); } }
  R.blk.push([[x - 3, 60], [x + w + 3, 60], [x + w + 3, b - 2], [x - 3, b - 2]]);
  if (o.torch) torch36(R, x + w / 2, 30); }
function torch36(R, x, y) { const {P} = R; const nm = R.nm36; (TORCH36[nm] = TORCH36[nm] || []).push([x, y]);
  P(x - 1, y + 2, 3, 10, '#1a1418'); P(x - 3, y, 7, 3, '#2a2228'); P(x - 3, y, 7, 1, '#6a5a50'); P(x - 3, y - 6, 1, 6, '#2a2228'); P(x + 3, y - 6, 1, 6, '#2a2228');
  P(x - 2, y - 6, 5, 6, '#e8742c'); P(x - 1, y - 9, 3, 6, '#ffb050'); P(x, y - 10, 1, 3, '#fff0b0'); }
function pool36(R, x, y, r, rgb) { const q = R.q; rgb = rgb || '255,138,52';
  clip36(q, () => { q.save(); q.translate(x, y); q.scale(1, .6); const gr = q.createRadialGradient(0, 0, 0, 0, 0, r);
    gr.addColorStop(0, `rgba(${rgb},.62)`); gr.addColorStop(.3, `rgba(${rgb},.42)`); gr.addColorStop(.62, 'rgba(230,110,60,.16)'); gr.addColorStop(1, 'rgba(60,140,150,0)');
    q.globalCompositeOperation = 'overlay'; q.fillStyle = gr; q.fillRect(-r, -r, r * 2, r * 2); q.globalCompositeOperation = 'lighter'; q.globalAlpha = .6; q.fillRect(-r, -r, r * 2, r * 2); q.restore();
    q.save(); q.translate(x, y - 50); const g2 = q.createRadialGradient(0, 0, 0, 0, 0, r * .75); g2.addColorStop(0, `rgba(${rgb},.28)`); g2.addColorStop(1, `rgba(${rgb},0)`); q.globalCompositeOperation = 'lighter'; q.fillStyle = g2; q.fillRect(-r, -r, r * 2, r * 2); q.restore(); }); }
function shade36(R, pools) { const t = document.createElement('canvas'); t.width = 320; t.height = 180; const c = t.getContext('2d');
  c.fillStyle = 'rgba(4,6,18,.56)'; c.fillRect(0, 0, 320, 180); c.globalCompositeOperation = 'destination-out';
  for (const [x, y, r] of pools) { c.save(); c.translate(x, y); c.scale(1, .7); const gr = c.createRadialGradient(0, 0, 0, 0, 0, r * 1.15); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(.6, 'rgba(0,0,0,.7)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(-r * 1.2, -r * 1.2, r * 2.4, r * 2.4); c.restore(); }
  clip36(R.q, () => R.q.drawImage(t, 0, 0)); }
function holes36(R, ramp, s) { const {P} = R;   // missing and sunk flags (a shallow dip, earth and grit in it; you can walk it): ragged edges, shards left in
  for (let y = 65, r = 0; y < 166; y += 12, r++) for (let x = 16 - (r % 2) * 14; x < 304; x += 28) { const h = H35(x + 3, y + 7, s + 9), xa = Math.max(18, x + 1), w = Math.min(302, x + 27) - xa; if (w < 10) continue;
    if (h < .07) { P(xa + 1, y + 2, w - 2, 8, '#1c1612'); P(xa + 5, y + 2, w - 8, 1, '#06080c'); P(xa + 1, y + 1, 5, 4, ramp[2]); P(xa + 1, y + 1, 5, 1, ramp[3]); P(xa + w - 7, y + 7, 6, 4, ramp[2]); P(xa + w - 7, y + 7, 6, 1, ramp[3]);
      P(xa + 1, y + 10, w - 8, 1, ramp[3]); for (let k = 0; k < 4; k++) { const rx = xa + 7 + ((k * 7 + x) % Math.max(1, w - 16)), ry = y + 4 + (k * 3) % 4; P(rx, ry, 2, 2, ramp[1]); P(rx, ry, 2, 1, ramp[3]); } }
    else if (h < .12) { P(xa + 1, y + 2, w - 2, 9, ramp[1]); P(xa + 1, y + 2, w - 2, 1, ramp[0]); P(xa + (w >> 1), y + 2, 1, 9, ramp[0]); P(xa + 2, y + 10, w - 4, 1, ramp[2]); }
    else if (h > .9) { let cx = xa + 3; for (let k = 1; k < 11; k++) { cx += H35(k, x, s) < .5 ? 2 : -1; if (cx > xa && cx < xa + w) P(cx, y + k, 1, 1, ramp[0]); } let cy = y + 3; for (let k = 0; k < w - 4; k += 2) { cy += H35(k, y, s) < .5 ? 1 : 0; if (cy < y + 11) P(xa + 2 + k, cy, 2, 1, ramp[0]); } } } }
function barred36(R, x, w, ramp) { const {P} = R;   // a stair mouth going down behind iron bars (you see it, you can't take it)
  for (let y = 16; y < 64; y++) { const hw = y < 16 + w / 2 ? Math.round(Math.sqrt(Math.max(0, (w / 2) ** 2 - (16 + w / 2 - y) ** 2))) : w / 2; if (hw < 1) continue;
    P(x + w / 2 - hw - 3, y, 3, 1, ramp[3]); P(x + w / 2 + hw, y, 3, 1, ramp[1]); P(x + w / 2 - hw, y, hw * 2, 1, '#07060b'); }
  for (let i = 0; i < 5; i++) { P(x + 3 + i * 2, 36 + i * 5, w - 6 - i * 4, 4, i % 2 ? '#141820' : '#1c2430'); P(x + 3 + i * 2, 36 + i * 5, w - 6 - i * 4, 1, '#34404c'); }
  for (let k = 3; k < w - 2; k += 5) { P(x + k, 18, 2, 46, '#3a3640'); P(x + k, 18, 1, 46, '#6a6470'); } P(x, 30, w, 2, '#3a3640'); P(x, 30, w, 1, '#6a6470'); }
function deepA36(R, nm, ramp, cfg) { R.nm36 = nm; TORCH36[nm] = TORCH36[nm] || [];
  vault36(R, ramp); for (const [x, w] of cfg.blind || []) blind36(R, x, w, ramp); for (const [x, w] of cfg.barred || []) barred36(R, x, w, ramp);
  holes36(R, ramp, nm.length * 13 + nm.charCodeAt(nm.length - 1));
  for (const [x, n] of cfg.rubble || []) rubble35(R, x, 72, n, ramp, x); }
function deep36(R, nm, ramp, cfg) { R.nm36 = nm; TORCH36[nm] = TORCH36[nm] || [];
  for (const p of cfg.pillars || []) pillar36(R, p[0], ramp, {torch: p[1], crack: p[2]});
  for (const [x, y] of cfg.torches || []) torch36(R, x, y);
  const pools = TORCH36[nm].map(([x, y]) => [x, Math.min(150, y + 52), 44]).concat(cfg.extra || []);
  shade36(R, pools); for (const [x, y] of TORCH36[nm]) { pool36(R, x, y + 52, 56, cfg.rgb); clip36(R.q, () => tint35(R, x, y, 22, '255,150,70', .25)); }
  if (cfg.violet !== false) { tint35(R, 30, 160, 40, '110,60,170', .12); tint35(R, 290, 160, 40, '110,60,170', .12); } }
// the live flames: flicker, and a warm wash that breathes (clipped to the room)
function torches36Draw() { const T = TORCH36[scene]; if (!T || !T.length) return;
  g.save(); g.beginPath(); g.rect(16, 0, 288, 170); g.clip();
  for (const [x, y] of T) { const f = Math.sin(anim * 11 + x) * Math.sin(anim * 4.3 + y), k = .85 + .15 * f;
    g.fillStyle = '#e8742c'; g.fillRect(x - 2, y - 6, 5, 6); g.fillStyle = '#ffb050'; g.fillRect(x - 1, y - 9 - (f > .3 ? 1 : 0), 3, 6); g.fillStyle = '#fff0b0'; g.fillRect(x, y - 10 - (f > 0 ? 1 : 0), 1, 3);
    if (f > .5) { g.fillStyle = 'rgba(255,200,120,.8)'; g.fillRect(x + (f > .8 ? 1 : -1), y - 13 - Math.round(anim * 7 % 4), 1, 1); }
    g.globalCompositeOperation = 'lighter'; glow(x, y - 4, 18, 'rgba(255,150,70,A)', .2 * k); glow(x, y + 50, 40, 'rgba(255,120,50,A)', .06 * k); g.globalCompositeOperation = 'source-over'; }
  g.restore(); }
function cellar44(nm, paint, opt) { r17Make(nm, R => { const {P} = R; R.nm36 = nm; TORCH36[nm] = []; r17Walls(R, 16, 304, 64, ST44, 'stone'); r17Floor(R, 16, 304, 65, 170, ST44, 'flags');
  for (let i = 0; i < 40; i++) { const x = 20 + ((i * 73) % 280), y = 70 + ((i * 41) % 96); P(x, y, 2, 1, i % 3 ? '#243a3c' : '#3e5c5a'); }    // grit
  for (let x = 20; x < 300; x += 9) P(x, 60 + ((x * 7) % 4), 1, 4, '#1e3a34');                                                                         // damp line along the foot of the wall
  // v0.33 (p44, p48, n87): old teal dungeon stone, moss in the joints, a drain arch low in the wall either end with a thread of water
  for (let i = 0; i < 26; i++) { const mx = 20 + ((i * 53) % 280), my = 18 + ((i * 29) % 44); P(mx, my, 2 + (i % 3), 1, i % 2 ? '#3a6a4a' : '#2a5040'); if (i % 3 === 0) P(mx + 1, my + 1, 1, 2, '#2a5040'); }
  floorBreak35(R, 16, 304, 65, 170, ST44, nm.length * 7); streaks35(R, 18, 302, 2, 60, nm.charCodeAt(3));
  for (const dx of [22, 286]) { P(dx - 1, 34, 14, 26, ST44[0]); for (let y = 34; y < 46; y++) { const hw = Math.round(Math.sqrt(Math.max(0, 36 - (40 - y) ** 2))); P(dx + 6 - hw, y, hw * 2, 1, '#06080c'); } P(dx + 1, 40, 10, 18, '#06080c');
    P(dx - 1, 33, 14, 1, ST44[4]); P(dx - 2, 35, 1, 25, ST44[3]); P(dx + 13, 35, 1, 25, ST44[1]); for (let k = 0; k < 4; k++) P(dx + 2 + k * 3, 40, 1, 14, '#3a4a50');
    spill35(R, dx); tint35(R, dx + 6, 64, 30, '40,170,200', .22); }
  rubble35(R, 40, 154, 5, ST44, 1); rubble35(R, 282, 160, 4, ST44, 2);
  deepA36(R, nm, ST44, {rubble: [[120, 4], [196, 5], [44, 3]], barred: nm === 'u44d' ? [[138, 44]] : []});
  paint(R); if (nm !== 'u44kx') deep36(R, nm, ST44, {rgb: '255,150,64'}); r17Exit(R, 146, 174, 170, ST44); }, Object.assign({entry: [160, 158], exit: {x0: 146, x1: 174, y0: 168, y1: 180}, lights: []}, opt || {})); }
// u44a: the wax cellar under the chandlers. Blocks of wax stacked on pallets, candle boxes, a hoist hook. Stair up behind (the exit).
cellar44('u44a', R => { const {P} = R; arch44(R, 52, 84, 1); arch44(R, 236, 268, 0); buttress35(R, 92, ST44); buttress35(R, 216, ST44); tint35(R, 160, 120, 60, '120,70,170', .12);
  for (const [x, y] of [[112, 30], [168, 30]]) { P(x, y, 40, 30, '#3a3028'); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { P(x + 1 + c * 10, y + 1 + r * 7, 9, 6, '#d8c890'); P(x + 1 + c * 10, y + 1 + r * 7, 9, 1, '#f0e4b0'); P(x + 1 + c * 10, y + 6 + r * 7, 9, 1, '#a89860'); } }
  P(150, 4, 1, 30, '#5a5048'); P(148, 34, 5, 3, '#7a6a5a');                                                                                              // the hoist hook
  r17Box(R, 30, 128, 26, 14, 8, ['#4a3a20', '#7a6a3a', '#b8a86a', '#d8c890', '#f0e4b0']); r17Box(R, 264, 120, 24, 12, 8, ['#4a3a20', '#7a6a3a', '#b8a86a', '#d8c890', '#f0e4b0']);
  r17Box(R, 266, 150, 22, 10, 7, RW.wood); r17Sack(R, 40, 154); r17Barrel(R, 100, 150); });
// u44b: the old cistern: brick, a dry channel across the floor, a grating in the wall
cellar44('u44b', R => { const {P} = R; arch44(R, 52, 84, 0); arch44(R, 236, 268, 1);
  buttress35(R, 92, ST44); buttress35(R, 216, ST44);
  for (let y = 14; y < 60; y += 5) for (let x = 110 + ((y / 5) % 2) * 6; x < 210; x += 12) { P(x, y, 11, 4, ST44[1 + ((x + y) % 3 === 0)]); P(x, y, 11, 1, ST44[3]); }   // v0.35: the cistern's brick in the cellar's own teal, not a brown patch
  for (let y = 22; y < 50; y++) { const hw = y < 30 ? Math.round(Math.sqrt(Math.max(0, 64 - (30 - y) ** 2)) * 2.6) : 21; P(160 - hw, y, hw * 2, 1, '#0a0e12'); }
  P(138, 20, 44, 2, ST44[4]); for (let x = 143; x < 180; x += 5) P(x, 24, 2, 26, '#4a5a62'); P(139, 36, 42, 1, '#4a5a62');                             // an old grating in an arch, dry
  for (let i = 0; i < 9; i++) P(144 + ((i * 7) % 32), 48 + (i % 3), 2, 2, '#2a5040');
  tint35(R, 160, 112, 54, '120,70,170', .14);
  for (let x = 20; x < 300; x++) { P(x, 96 + Math.round(Math.sin(x * .05) * 2), 1, 6, '#2a2228'); P(x, 96 + Math.round(Math.sin(x * .05) * 2), 1, 1, '#4a4048'); }   // the dry channel
  r17Barrel(R, 28, 150); r17Bucket(R, 280, 156); });
// u44c: the smugglers' stair: a cut stone passage; in the middle of the back wall a tunnel mouth with a rusted gate, going off east
cellar44('u44c', R => { const {P} = R; arch44(R, 52, 84, 1); buttress35(R, 92, ST44); tint35(R, 250, 130, 50, '120,70,170', .12);
  // the stair down (the cold way): steps going down into the right-hand wall
  P(232, 14, 40, 52, '#06050a'); for (let i = 0; i < 6; i++) { P(234 + i * 2, 30 + i * 6, 36 - i * 4, 5, ST44[2 - (i % 2)]); P(234 + i * 2, 30 + i * 6, 36 - i * 4, 1, ST44[3]); } P(228, 12, 48, 3, ST44[3]);
  // the smugglers' tunnel: low, round-topped, a gate of rusted bars, old rope, a painted arrow pointing on into it
  for (let y = 22; y < 64; y++) { const hw = y < 32 ? Math.round(Math.sqrt(Math.max(0, 100 - (32 - y) ** 2)) * 2.2) : 22; P(160 - hw, y, hw * 2, 1, '#050408'); }
  P(136, 20, 48, 2, ST44[4]); for (let x = 140; x < 182; x += 6) { P(x, 24, 2, 40, '#6a3a24'); P(x, 24, 1, 40, '#9a5a34'); } P(138, 34, 46, 2, '#6a3a24'); P(138, 52, 46, 2, '#6a3a24');
  P(188, 34, 14, 3, '#c8c0a0'); P(200, 32, 3, 7, '#c8c0a0');                                                                                              // the arrow, whitewash, pointing east
  for (let i = 0; i < 9; i++) P(110 + i * 3, 40 + Math.round(Math.sin(i) * 2), 3, 2, '#8a7a56');                                                         // rope
  r17Box(R, 104, 70, 22, 12, 8, RW.wood, {free: false}); P(108, 64, 14, 3, '#2a2a2a');                                                                    // a crate with a stencil
  for (let x = 20; x < 300; x += 2) P(x, 52 + Math.round(Math.sin(x * .1)), 1, 1, '#5a6a6a');                                                              // an old tide-line on the stone
  r17Sack(R, 34, 150); r17Barrel(R, 272, 150);
  R.blk.push([[228, 0], [320, 0], [320, 74], [228, 74]].map(([x, y]) => [x, y])); });
// u44d: the leak: a round chamber, the iron lid tipped off a hole in the floor, a ring of little stones cut round the lid's rim
cellar44('u44d', R => { const {P, q} = R; buttress35(R, 60, ST44); buttress35(R, 248, ST44); tint35(R, 160, 106, 70, '120,90,190', .16);
  for (let y = 90; y < 122; y++) for (let x = 124; x < 197; x++) { const e = ((x - 160) / 36) ** 2 + ((y - 106) / 15) ** 2; if (e > 1) continue; q.fillStyle = e > .8 ? '#1a1620' : '#040306'; q.fillRect(x, y, 1, 1); }
  for (let y = 120; y < 138; y++) for (let x = 196; x < 244; x++) { const e = ((x - 220) / 24) ** 2 + ((y - 129) / 8) ** 2; if (e > 1) continue; q.fillStyle = e > .75 ? '#2a2a32' : (x + y) % 7 === 0 ? '#5a5a66' : '#3e3e48'; q.fillRect(x, y, 1, 1); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; P(220 + Math.cos(a) * 17, 129 + Math.sin(a) * 5, 2, 1, '#8a8a96'); }                         // the little stones, cut in the iron
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; P(160 + Math.cos(a) * 46, 106 + Math.sin(a) * 20, 3, 2, ST44[3]); } });
// u44k: her kitchen. Exactly. (and its bare twin, crossfaded in when it's over)
r17Make('u44k', R => { const {P} = R; r17Walls(R, 16, 304, 64, RW.plaster, 'plaster');
  P(16, 52, 288, 12, '#c8b48a'); P(16, 52, 288, 1, '#e8d8b0');                                                                                            // the dado
  r17Window(R, 196, 14, 34, 24, ['#e8a068', '#c87060', '#5a4a7a'], RW.wood);                                                                              // dusk in the window
  P(40, 10, 56, 46, '#26201e'); P(40, 10, 56, 1, '#4a403a'); P(44, 34, 20, 16, '#120c0a'); P(46, 36, 16, 12, '#ff9a40'); P(46, 36, 16, 3, '#ffd070');      // the stove, firebox lit
  P(70, 34, 20, 18, '#1a1412'); P(72, 40, 16, 1, '#8a7a6a'); P(40, 8, 56, 3, '#3a3230'); P(62, 0, 8, 10, '#2a2220');                                       // oven door, rail, flue
  P(72, 2, 14, 6, '#b8b0a8'); P(72, 2, 14, 1, '#e8e0d8'); P(84, 0, 4, 2, '#b8b0a8');                                                                      // the kettle on the hob
  P(100, 40, 16, 2, '#b8a088'); P(100, 42, 16, 10, '#e8e0d0'); P(102, 44, 12, 1, '#c84848');                                                              // tea towel on the oven rail
  P(130, 14, 50, 36, '#6a4a30'); P(130, 14, 50, 1, '#8a6a48'); for (let i = 0; i < 4; i++) { P(134 + i * 12, 18, 9, 9, '#e8e4dc'); P(136 + i * 12, 20, 5, 5, '#5a7ab0'); }   // the dresser, blue plates
  P(130, 32, 50, 2, '#4a3020'); for (let i = 0; i < 5; i++) P(134 + i * 10, 35, 6, 6, ['#d84a3a', '#e8c048', '#5a9a5a', '#d8d0c0', '#a86a3a'][i]);    // jars on the shelf
  P(250, 16, 2, 4, '#6a5a4a'); P(246, 20, 10, 26, '#9a5a6a'); P(246, 20, 10, 1, '#b87a8a'); P(248, 24, 6, 1, '#f0e0e0');                                 // her apron on its hook
  P(276, 18, 3, 3, '#8a7a5a'); P(277, 21, 1, 6, '#8a7a5a');                                                                                               // the lamp hook, empty
  r17Floor(R, 16, 304, 65, 170, ['#3a2a22', '#5a4030', '#7a5a40', '#9a7454', '#b88e68'], 'planks');
  for (let y = 70; y < 168; y += 8) for (let x = 120; x < 200; x += 8) if (((x + y) / 8) % 2) P(x, y, 8, 8, 'rgba(240,220,180,.18)');                    // the rag rug
  r17Box(R, 112, 96, 64, 20, 10, RW.wood); P(124, 86, 10, 6, '#e8e4dc'); P(126, 84, 6, 2, '#f8f4ec'); P(150, 88, 12, 4, '#d8b878');                       // the table: a cup, the bread board
  r17Box(R, 98, 120, 12, 8, 12, RW.wood, {free: true}); r17Box(R, 184, 128, 12, 8, 12, RW.wood, {free: true});                                           // two chairs, one pulled right out
  r17Exit(R, 146, 174, 170, ['#2a1e18', '#4a3628', '#6a4e38', '#8a6a4a', '#aa8a62']); },
  {entry: [160, 158], exit: {x0: 146, x1: 174, y0: 168, y1: 180}, lights: [[56, 44, 60, .8], [218, 26, 40, .5]]});
cellar44('u44kx', R => { const {P} = R; P(40, 10, 56, 46, '#16141a'); P(44, 34, 20, 16, '#0c0a0e'); for (let i = 0; i < 6; i++) P(60 + i * 9, 20 + (i % 3) * 7, 3, 9, '#2a3a2e'); });
for (const r of ROOMS44) { ROOMS17.push(r); INTERACT[r] = INTERACT[r] || []; }
// doors: each room's stair/exit at the bottom goes back the way you came; arches in the back wall go on (cold) or to the kitchen (warm)
const veil44 = () => live44() ? 'Pale threads hang across it, thick as wool. They give a little, and close again.' : null;
const archDoor44 = (side, to, at) => ({x0: AX44[side][0] + 4, x1: AX44[side][1] - 4, y0: 58, y1: 80, to, at, dir: 1, kind: 'auto', side: 'n', gate: to === 'u44k' ? () => { const v = veil44(); if (!v) { F44.back = scene; F44.kin = 0; } return v; } : veil44});
const front44 = (side, y = 88) => [(AX44[side][0] + AX44[side][1]) / 2, y];
SCENES.u44a = {w: 320, h: 180, room: true, dodge: true, doors: [{...A.u44a.exit, to: 'wild', at: [GRATE44[0], GRATE44[1] + 16], dir: 0, kind: 'auto', side: 's', gate: veil44},
  archDoor44('w', 'u44k', [160, 156]), archDoor44('e', 'u44b', [160, 156])]};
SCENES.u44b = {w: 320, h: 180, room: true, dodge: true, doors: [{...A.u44b.exit, to: 'u44a', at: front44('e'), dir: 0, kind: 'auto', side: 's', gate: veil44},
  archDoor44('e', 'u44k', [160, 156]), archDoor44('w', 'u44c', [160, 156])]};
SCENES.u44c = {w: 320, h: 180, room: true, dodge: true, doors: [{...A.u44c.exit, to: 'u44b', at: front44('w'), dir: 0, kind: 'auto', side: 's', gate: veil44},
  archDoor44('w', 'u44k', [160, 156]), {x0: 226, x1: 238, y0: 76, y1: 100, to: 'u44d', at: [160, 156], dir: 1, kind: 'auto', side: 'e', gate: veil44}]};
SCENES.u44d = {w: 320, h: 180, room: true, dodge: true, doors: [{...A.u44d.exit, to: 'u44c', at: [214, 92], dir: 0, kind: 'auto', side: 's', gate: () => live44() || (F44.boss && !E44().shut) ? veil44() || 'Pale threads hang across the stair, thick as wool.' : null}]};
SCENES.u44k = {w: 320, h: 180, room: true, dodge: true, doors: [{...A.u44k.exit, to: 'u44a', at: [160, 150], dir: 0, kind: 'auto', side: 's', gate: veil44}]};
SCENES.u44kx = {w: 320, h: 180, room: true, doors: []};
// the kitchen sends you back out where you went in (the warm arch of the room you came from)
{ const d = SCENES.u44k.doors[0]; Object.defineProperty(d, 'to', {get: () => F44.back || 'u44a'}); Object.defineProperty(d, 'at', {get: () => { const r = F44.back || 'u44a'; return front44(ARCH44[r].warm, 96); }}); }
// the way down from the square: the grille, lifted a hand's width, grey coming up between the bars
SCENES.wild.doors.push({x0: GRATE44[0] - 12, x1: GRATE44[0] + 12, y0: GRATE44[1] - 4, y1: GRATE44[1] + 14, to: 'u44a', at: [160, 156], dir: 1, kind: 'press', label: 'to go down', badge: [GRATE44[0], GRATE44[1] - 30], when: () => on44() && !E44().up});
INTERACT.wild.push({x: GRATE44[0], y: GRATE44[1] + 4, r: 18, label: 'to look', badge: [GRATE44[0], GRATE44[1] - 30], when: () => pre44() && (!on44() || !!E44().up) && !E44().flood, act() {
  say2([['boy', done44() ? 'The grille, shut. Somebody\'s put a chain through it since, and a new padlock.' : 'The grille\'s back down. Under it, a long way, something ticking like a cooling stove.']]); }});

// ---- foes ------------------------------------------------------------------------------------------------------------------------------
const HP44 = {moth: 1, steam: 2, coat: 4, hearth: 8};
function foe44(k, x, y) { return {k, x, y, hp: HP44[k], st: k === 'hearth' ? 'idle' : 'drift', t: 1.2 + Math.random() * 1.6, a: Math.random() * 6.283, spin: Math.random() < .5 ? -1 : 1, flash: 0, pin: 0, gone: false, dx: 0, dy: 0, trail: 0, ph: Math.random() * 6}; }
const live44 = () => F44.list.some(c => !c.gone);
const clampF = c => { c.x = Math.max(26, Math.min(294, c.x)); c.y = Math.max(76, Math.min(164, c.y)); };
function seek44(c, x, y, sp, dt) { const dx = x - c.x, dy = y - c.y, d = Math.hypot(dx, dy); if (d > 1) { c.x += dx / d * Math.min(sp * dt, d); c.y += dy / d * Math.min(sp * dt, d); } clampF(c); }
function ring44(x, y, col, r0, r1, max, w) { F44.fx.push({k: 'ring', x, y, col, r0, r1, t: 0, max, w: w || 1}); }
function nudgeHero44(vx, vy, dt) { const nx = hero.x + vx * dt, ny = hero.y + vy * dt; if (free(nx, hero.y)) hero.x = nx; if (free(hero.x, ny)) hero.y = ny; }
function stepFoe44(c, dt) { const d = Math.hypot(c.x - hero.x, c.y - hero.y); c.t -= dt; c.ph += dt;
  if (c.pin > 0) { c.pin -= dt; return; }
  if (c.k === 'moth') {
    if (c.st === 'drift') { c.a += dt * 2.2 * c.spin; seek44(c, hero.x + Math.cos(c.a) * 52, hero.y - 8 + Math.sin(c.a) * 30, 90, dt); if (c.t <= 0) { c.st = 'dive'; c.t = .6; } }
    else if (c.st === 'dive') { seek44(c, hero.x, hero.y - 10, 170, dt); if (d < 12) { c.st = 'cling'; c.t = 1.6; } else if (c.t <= 0) { c.st = 'drift'; c.t = 1.5 + Math.random() * 1.5; } }
    else if (c.st === 'cling') { c.x = hero.x + Math.cos(c.ph * 9) * 6; c.y = hero.y - 4 + Math.sin(c.ph * 7) * 3; if (c.t <= 0) { hurtHero(c.x, c.y + 6); c.st = 'drift'; c.t = 2 + Math.random(); c.a = Math.random() * 6.283; } }
    return; }
  if (c.k === 'steam') {
    if (c.st === 'drift') { c.a += dt * .7 * c.spin; seek44(c, hero.x + Math.cos(c.a) * 84, hero.y + Math.sin(c.a) * 44, 50, dt); if (c.t <= 0) { c.st = 'wind'; c.t = 1; } }
    else if (c.st === 'wind') { if (Math.random() < dt * 30) F44.fx.push({k: 'puff', x: c.x + (Math.random() - .5) * 14, y: c.y - 10, t: 0, max: .5}); if (c.t <= 0) { const dx = hero.x - c.x, dy = hero.y - c.y, n = Math.hypot(dx, dy) || 1; c.dx = dx / n; c.dy = dy / n; c.st = 'dash'; c.t = (n + 60) / 230; c.trail = 0; c.hit = 0; } }
    else if (c.st === 'dash') { c.x += c.dx * 230 * dt; c.y += c.dy * 230 * dt; clampF(c); c.trail -= dt; if (c.trail <= 0) { c.trail = .05; F44.patches.push({x: c.x, y: c.y, t: 0, max: 1.8, r: 8, k: 'steam'}); }
      if (!c.hit && d < 11 && !hero.dodge) { c.hit = 1; hurtHero(c.x - c.dx * 10, c.y - c.dy * 10); } if (c.t <= 0) { c.st = 'drift'; c.t = 2.2 + Math.random() * 1.2; } }
    return; }
  if (c.k === 'coat') {
    if (c.st === 'drift') { seek44(c, hero.x, hero.y - 4, 20, dt); if (c.t <= 0 && d < 150) { c.st = 'hold'; c.t = 1.7; } }
    else if (c.st === 'hold') { const k = 1 - c.t / 1.7; if (d > 8) nudgeHero44((c.x - hero.x) / d * (40 + 30 * k), (c.y - hero.y) / d * (30 + 24 * k), dt);
      if (Math.random() < dt * 6) ring44(c.x, c.y - 4, '255,190,200', 40 - 26 * k, 8, .5); if (c.t <= 0) { c.st = 'close'; c.t = .25; ring44(c.x, c.y - 4, '255,170,190', 6, 34, .35, 2); if (d < 30) hurtHero(c.x, c.y); shakeT = Math.max(shakeT, .08); } }
    else if (c.st === 'close') { if (c.t <= 0) { c.st = 'spent'; c.t = 1.8; } }
    else if (c.st === 'spent') { if (c.t <= 0) { c.st = 'drift'; c.t = 2.2 + Math.random(); } }
    return; }
  if (c.k === 'hearth') stepBoss44(c, dt); }
const hittable44 = c => slip.on || c.pin > 0 || (c.k === 'coat' ? c.st === 'spent' : c.k === 'hearth' ? c.st === 'open' : c.k === 'steam' ? c.st !== 'dash' : true);
function hit44(c) { hero.hitDone = true; hitstop = Math.max(hitstop, .05);
  if (!hittable44(c)) { ring44(c.x, c.y - 10, '220,220,240', 4, 16, .3); const a = Math.atan2(c.y - hero.y, c.x - hero.x); if (c.k !== 'hearth') { c.x += Math.cos(a) * 12; c.y += Math.sin(a) * 8; clampF(c); } return; }
  c.hp -= 1; c.flash = .25; shakeT = Math.max(shakeT, .1); ring44(c.x, c.y - 10, '240,236,255', 4, 34, .45, 2);
  for (let i = 0; i < 10; i++) puff(c.x, c.y - 12, (Math.random() - .5) * 80, (Math.random() - .5) * 50, 'rgba(236,232,255,A)', 0, 0, .6, 1);
  if (c.k === 'moth' && c.st === 'cling') { c.st = 'drift'; }
  if (c.hp <= 0) { c.gone = true; for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; puff(c.x, c.y - 10, Math.cos(a) * 60, Math.sin(a) * 36, 'rgba(240,236,255,A)', 0, 0, .9, 1); } return; }
  if (c.k === 'coat') { c.st = 'drift'; c.t = 1.6; }
  if (c.k === 'hearth') { c.st = 'glow'; c.t = .8; c.wave = 0; } }
// the hearth: warm patches bloom under him and burst; then the oven door hangs open
function stepBoss44(c, dt) {
  if (c.st === 'idle') return;
  if (c.st === 'glow') { if (c.t <= 0) { c.wave = (c.wave || 0) + 1; const n = c.hp <= 3 ? 4 : 3;
      for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r = i === 0 ? 0 : 20 + Math.random() * 40; F44.patches.push({x: Math.max(30, Math.min(290, hero.x + Math.cos(a) * r)), y: Math.max(80, Math.min(162, hero.y + Math.sin(a) * r * .6)), t: 0, max: 1.5, r: 16, k: 'warm'}); }
      if (c.hp <= 5 && F44.list.filter(q => !q.gone && q.k === 'steam').length < 1) F44.list.push(foe44('steam', c.x + 60 * (Math.random() < .5 ? -1 : 1), c.y + 20));
      if (c.hp <= 3 && F44.list.filter(q => !q.gone && q.k === 'moth').length < 2) F44.list.push(foe44('moth', c.x, c.y - 10));
      c.st = 'burst'; c.t = 1.7; } }
  else if (c.st === 'burst') { if (c.t <= 0) { c.st = 'open'; c.t = 2.4; ring44(c.x, c.y, '160,180,220', 50, 10, .6); } }
  else if (c.st === 'open') { if (c.t <= 0) { c.st = 'glow'; c.t = 1.4; } } }
function patches44(dt) { for (const p of F44.patches) { p.t += dt;
    if (p.k === 'steam' && p.t < p.max - .3 && Math.hypot(p.x - hero.x, p.y - hero.y) < p.r && !hero.dodge) hurtHero(p.x, p.y - 4);
    if (p.k === 'warm' && !p.boom && p.t >= 1.2) { p.boom = 1; ring44(p.x, p.y, '255,150,70', 4, p.r + 6, .4, 2); if (Math.hypot(p.x - hero.x, p.y - hero.y) < p.r && !hero.dodge) hurtHero(p.x, p.y - 4); } }
  F44.patches = F44.patches.filter(p => p.t < p.max); }

// ---- encounters --------------------------------------------------------------------------------------------------------------------------
const SPAWN44 = {
  u44a: [['moth', 90, 100], ['moth', 230, 100], ['moth', 120, 150], ['moth', 200, 150]],
  u44b: [['coat', 160, 84], ['steam', 100, 130], ['steam', 220, 130]],
  u44c: [['coat', 100, 110], ['coat', 220, 120], ['moth', 160, 90], ['moth', 140, 150], ['moth', 190, 150]],
  k1: [['steam', 110, 110], ['steam', 210, 120]], k2: [['coat', 150, 132], ['moth', 90, 100], ['moth', 230, 100]], k3: [['steam', 100, 100], ['coat', 220, 110], ['moth', 160, 150]]};
function start44(key) { F44.enc = key; F44.list = SPAWN44[key].map(([k, x, y]) => foe44(k, x, y)); F44.pt = 0; }
function clear44() { F44.list = []; F44.patches = []; F44.enc = null; }
function cleared44(key) { const e = E44(); F44.enc = null;
  if (key === 'u44a') { e.a = 1; setTimeout(() => say2([['boy', 'Gone. The light comes back out to where it was.'], ['ranger', 'Moths.'], ['boy', 'Off to the left, through the arch: an orange glow, low down, the way her stove looked from the hall at night.']]), 500); }
  if (key === 'u44b') { e.b = 1; setTimeout(witchJoin44, 500); }
  if (key === 'u44c') { e.c = 1; setTimeout(() => say2([['witch', 'Two of them. I\'d have had them.'], ['ranger', 'You had one.'], ['witch', 'I was pacing myself.']]), 500); }
  if (key[0] === 'k') setTimeout(kitchenBare44, 400);
  saveGame('ep17-' + key); questSync(); }
// ---- the kitchen ---------------------------------------------------------------------------------------------------------------------------
const KLINES44 = [
  [['boy', 'Her kitchen.'], ['boy', 'The stove\'s going. Tea towel on the rail. The kettle\'s on, just starting to tick.'], ['boy', 'Your chair\'s pulled out for you.'], ['boy', 'The rug by the stove, nothing on it. Your hand goes down by your knee anyway.'], ['boy', 'The kettle ticks. And ticks. It doesn\'t come to the boil.'], ['boy', 'It\'s been ticking a long time.']],
  [['boy', 'Her kitchen again. The dusk in the window. Plates on the dresser, the blue ones.'], ['boy', 'Her cardigan on the back of her chair.'], ['boy', 'The cardigan sits up.']],
  [['boy', 'Her kitchen.'], ['boy', 'Everything where it goes. Her apron on the hook. The bread board out.'], ['boy', 'The lamp hook by the door is empty. You\'ve got that lamp.'], ['boy', 'So whose kitchen is this.']]];
function kitchenIn44() { const e = E44(), n = Math.min(3, (e.kv || 0) + 1); e.kv = (e.kv || 0) + 1; F44.wrong = 0; F44.bare = 0; F44.kn = n;
  const lines = KLINES44[n - 1].slice(); if (n === 1 && party.some(p => p.id === 'witch')) lines.push(['witch', 'It\'s a cellar.']);
  if (n >= 2 && party.some(p => p.id === 'witch')) lines.push(['witch', 'You walked at a wall. Smiling. I watched you do it.']);
  say2(lines, () => { F44.wrong = .01; start44('k' + n); }); }
function kitchenBare44() { F44.bare = .01; setTimeout(() => say2([['boy', 'A cellar wall, wet. A hole low down where something went in.'], ['boy', n44Kline()]]), 900); }
const n44Kline = () => ['Nothing on the hob. Nothing on the hook.', 'There never was a chair.', 'Not hers. It never was.'][Math.min(2, (F44.kn || 1) - 1)];
// ---- the witch -------------------------------------------------------------------------------------------------------------------------------
function witchJoin44() { const e = E44();
  say2([['boy', 'In a ring of chalk in the middle of the floor: the girl from the front row. Blazer. That stick.'], ['witch', 'Oh, good. It\'s the actor.'],
    ['witch', 'I had that.'], ['ranger', 'You were stuck.'], ['witch', 'I was holding a position.'], ['witch', 'There\'s a leak down the bottom. I\'ve been shutting it.'],
    ['boy', 'How long have you been down here?'], ['witch', 'Since before your play. Which I saw. All of it.'], ['witch', 'Fine. You can come. Stay out of my ring.']],
    () => { e.witch = 1; addParty('witch', true); const p = party.find(q => q.id === 'witch'); if (p) { p.x = WITCH44.x; p.y = WITCH44.y; } S17().witch = true; questSync(); saveGame('ep17-witch'); }); }
SPK.witch = (sp => () => scene === 'u44b' && !party.some(q => q.id === 'witch') ? [WITCH44.x, WITCH44.y, WITCH44.y - 34] : sp())(SPK.witch);
function witchSprite44(x, y, row) { const im = PARTY_IMG.witch && PARTY_IMG.witch.day; if (!im || !im.width) return; g.drawImage(im, 0, (row || 0) * 48, 36, 48, Math.round(x - 18), Math.round(y - 46), 36, 48); }
function witchPin44(dt) { const w = party.find(q => q.id === 'witch'); if (!w || !live44() || cut || convo) return; F44.wit -= dt; if (F44.wit > 0) return;
  F44.wit = 4.2; const c = F44.list.filter(q => !q.gone && q.k !== 'hearth').sort((p, q) => Math.hypot(p.x - w.x, p.y - w.y) - Math.hypot(q.x - w.x, q.y - w.y))[0]; if (!c) return;
  c.pin = 1.3; F44.fx.push({k: 'spark', x0: w.x + 8, y0: w.y - 30, x1: c.x, y1: c.y - 12, t: 0, max: .35}); ring44(c.x, c.y - 8, '140,200,255', 18, 6, .5); }
// the smugglers' tunnel and the lid
INTERACT.u44c.push({x: 160, y: 80, r: 22, label: 'to look', badge: [160, 16], when: () => true, act() { const w = party.some(q => q.id === 'witch');
  say2([['boy', 'A low tunnel going off east, behind a gate of rusted bars. A whitewash arrow on the stone, pointing on into it.'], ['boy', 'The air coming out of it is cold and wet. Like the beach in winter.'],
    ...(w ? [['witch', 'Smugglers\' run. Goes all the way to the coast, they say.'], ['ranger', 'Who says?'], ['witch', 'Smugglers.']] : [['ranger', 'Old.']])]); }});
INTERACT.u44d.push({x: 220, y: 130, r: 24, label: 'to look', badge: [220, 104], when: () => !F44.boss || E44().shut, act() { say2([['boy', 'The iron lid off the hole. Cut round the rim: a ring of little stones.'], ['boy', 'Same as the ring on the hill at home.']]); }});

// ---- the leak: the hearth ------------------------------------------------------------------------------------------------------------------
function bossIn44() { const e = E44(); if (e.shut || F44.boss) return; hearts = HMAX;
  say2([['boy', 'The bottom. A hole in the floor, the lid tipped off it.'], ['boy', 'Out of the hole: her stove. All of it. Pale, and the size of a house.'], ['witch', 'That\'s it. That\'s what\'s been coming up.'],
    ['boy', 'The oven door\'s open a crack. It\'s warm in there. It\'s so warm.']], () => { const c = foe44('hearth', 160, 100); c.st = 'glow'; c.t = 1.4; F44.list = [c]; F44.boss = c; F44.enc = 'u44d'; });
  saveGame('ep17-leak'); }
function slipFill44() { const e = E44(); if (e.slip || scene !== 'u44d' || !F44.boss || cut || convo) return; if (hearts > Math.ceil(HMAX / 2)) return;
  e.slip = 1; story.slip30 = true; SLIP30.fillT = 1.6; slip.lock = false; shakeT = Math.max(shakeT, .12); SLIP30.kcT = 5;
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; fx.push({k: 'star', x: hero.x + Math.cos(a) * 14, y: hero.y - 12 + Math.sin(a) * 9, vx: -Math.cos(a) * 12, vy: -Math.sin(a) * 8, t: 0, max: .6, col: '214,196,255'}); }
  setTimeout(() => say('Like at the dam. Again.', 3), 700); }
function shut44() { const e = E44(); F44.list = []; F44.patches = []; F44.enc = null;
  for (const o of [hero, ...party]) { const u = (o.x - 160) / 38; if (Math.abs(u) < 1.1 && Math.abs(o.y - 108) < 18) { o.y = Math.max(o.y, Math.round(108 + 16 * Math.sqrt(Math.max(0, 1 - Math.min(1, u * u))) + 4)); if ('tx' in o) { o.tx = o.x; o.ty = o.y; } } }   // out of the hole before the lid goes on
  say2([['boy', 'It folds down small, back into the hole. Just a little pale stove, the size of a matchbox. Then not even that.'], ['witch', 'Now. Lid. Quick.'],
    ['boy', 'You get your hands on the iron. It\'s heavy as a door.'], ['boy', 'She draws a ring round the hole in one go, without looking. Blue sparks run round it.'], ['witch', 'Down.'],
    ['boy', 'It shuts like an oven door. A clunk that goes all the way up your arms.'], ['boy', 'The little stones round the rim line up. They\'re warm. Then they aren\'t.'],
    ['witch', '...That\'ll hold.'], ['ranger', 'For how long?'], ['witch', 'For now.'], ['witch', 'You can say thank you. People do.'], ['boy', 'Thank you.'], ['witch', 'Not you. Him. He held the light.']],
    () => { e.shut = 1; F44.boss = null; saveGame('ep17-shut'); questSync(); }); }
INTERACT.u44d.push({x: 160, y: 150, r: 18, label: 'to go up', badge: [160, 124], when: () => !!E44().shut && !E44().up, act: () => up44()});
function up44() { const e = E44();
  card32('Up. The smugglers\' stair, the cistern, the wax cellar, the grille. It takes longer going up.', () => { e.up = 1; e.flood = 1; if (hour >= 6 && hour < 22.6) hour = 22.6; clear44(); __scape.setScene('wild', GRATE44[0], GRATE44[1] + 14, 0); },
    () => say2([['boy', 'The square is full.'], ['boy', 'Night things, dozens, drifting between the stalls. The candles in the windows are all out. Somebody\'s put the stage curtain over a cart.'],
      ['chand44', 'There! Up out of the grille, them!'], ['watch44', 'Outlanders. I said at the gate. I said.'], ['chand44', 'We were fine. We were fine till they came.'],
      ['ranger', 'Not the first town.'], ['witch', 'They\'ll be fine. They\'ll be loud first.'], ['witch', '...My circle\'s going to find out I went down on my own.'], ['boy', 'She says it to the grille, not to you.']],
      () => { e.done = 1; e.witch = 1; S17().witch = true; questSync(); saveGame('ep17-done'); }));}
// townsfolk at the doors (the night of the flood)
const chand44 = npc17('chand44', 'wild', GRATE44[0] - 70, GRATE44[1] - 36, 6, false, () => !!E44().flood && chNight() > .4 && !S17().e45, f => say2([['chand44', ['Go on. Back where you came from. Or over the water, I don\'t care which.', 'Every candle on the square. Out.', 'We had one rule. Papers.'][f.line++ % 3]]]), {face: 1});
const watch44 = npc17('watch44', 'wild', GRATE44[0] + 64, GRATE44[1] - 30, 9, false, () => !!E44().flood && chNight() > .4 && !S17().e45, f => say2([['watch44', ['I\'ve got eyes on you.', 'Gate\'s shut to your sort from the morning. Council\'s orders.', 'The grille\'s getting a chain.'][f.line++ % 3]]]), {face: -1});

// ---- the step -------------------------------------------------------------------------------------------------------------------------------
const AU44 = {v: null, tk: 0};
function au44(warmK) { const ac = typeof AU34 === 'object' && AU34.ac; if (!ac) return; const t = ac.currentTime, vol = typeof au34Vol === 'function' ? au34Vol() : .3;
  if (!AU44.v) { try { const o = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain(), gn = ac.createGain(); o.type = 'sine'; o.frequency.value = 1500; lfo.frequency.value = 7; lg.gain.value = 18;
      lfo.connect(lg); lg.connect(o.frequency); gn.gain.value = 0; o.connect(gn); gn.connect(ac.destination); o.start(); lfo.start(); AU44.v = {o, gn}; } catch (e) { AU44.v = {o: null, gn: null}; } }
  if (!AU44.v.gn) return; const amp = (convo || cut ? .3 : 1) * warmK * .025 * vol; AU44.v.gn.gain.setTargetAtTime(amp, t, .2); AU44.v.o.frequency.setTargetAtTime(1300 + 500 * warmK, t, .4);
  AU44.tk -= 1 / 60; if (warmK > .05 && AU44.tk <= 0) { AU44.tk = .5; try { const o = ac.createOscillator(), gn = ac.createGain(); o.type = 'square'; o.frequency.value = 2400; gn.gain.value = .03 * warmK * vol; o.connect(gn); gn.connect(ac.destination); o.start(t); gn.gain.setTargetAtTime(0, t + .01, .01); o.stop(t + .06); } catch (e) {} } }
function warmK44() { if (scene === 'u44k') return F44.wrong ? Math.max(0, 1 - F44.wrong) * .7 : 1; const A_ = ARCH44[scene]; if (!A_ || live44()) return 0; const [x] = front44(A_.warm); return Math.max(0, 1 - Math.hypot(hero.x - x, hero.y - 74) / 170); }
function step44(dt) {
  const k = in44() && on44() ? warmK44() : 0; au44(k);
  for (const f of F44.fx) f.t += dt; F44.fx = F44.fx.filter(f => f.t < f.max);
  if (!in44() || !on44()) return;
  if (!E44().slip) slip.meter = 0;
  slipFill44();
  if (hero.down) { hero.down -= dt; if (hero.down <= 0) { hero.down = 0; hearts = HMAX; hero.inv = 2; const en = F44.enc; hero.x = 160; hero.y = 156; F44.patches = [];
      if (en && SPAWN44[en]) start44(en); else if (en === 'u44d' && F44.boss) { F44.boss.hp = Math.max(F44.boss.hp, 5); F44.boss.st = 'glow'; F44.boss.t = 2; F44.list = [F44.boss]; }
      say('On the floor. Up again. It\'s still here.', 2.4); } return; }
  F44.lightR += (F44.lightT - F44.lightR) * Math.min(1, dt * 3);
  for (const c of F44.list) c.flash = Math.max(0, c.flash - dt);
  patches44(dt);
  if (cut || convo || pending) return;
  F44.pt += dt; const e = E44();
  // first time in each room
  if (scene === 'u44a' && !e.a && !F44.enc && F44.pt > .5) { if (!e.inA) { e.inA = 1; say2([['boy', 'Down the steps, and the dark closes over the top of your head.'], ['boy', 'Wax. Blocks of it, stacked to the roof. Then, from somewhere deeper: her kitchen. Exactly.'], ['ranger', '...What?'], ['boy', 'Nothing.']], () => start44('u44a')); } else start44('u44a'); }
  if (scene === 'u44b' && !e.b && !F44.enc && F44.pt > .4) { if (!e.inB) { e.inB = 1; say2([['boy', 'Brick. An old cistern, dry. In the middle of the floor, a ring of chalk, and a light inside it, small and blue.'], ['boy', 'Things going round it, round and round.']], () => start44('u44b')); } else start44('u44b'); }
  if (scene === 'u44c' && !e.c && !F44.enc && F44.pt > .4) { if (!e.inC) { e.inC = 1; say2([['boy', 'A stair cut in the rock, worn into dips by a lot of boots. Going down.'], ['witch', 'Further than I got.']], () => start44('u44c')); } else start44('u44c'); }
  if (scene === 'u44d' && !e.shut && !F44.boss && F44.pt > .4) bossIn44();
  if (scene === 'u44k' && !F44.enc && !F44.wrong && F44.pt > .3 && !F44.kin) { F44.kin = 1; kitchenIn44(); }
  if (F44.wrong > 0 && F44.wrong < 1) F44.wrong = Math.min(1, F44.wrong + dt / 2.5);
  if (F44.bare > 0 && F44.bare < 1) F44.bare = Math.min(1, F44.bare + dt / 1.6);
  // the pull: near the warm way, out of a fight, he drifts towards it; walk in and it's her kitchen
  F44.pullCd = Math.max(0, F44.pullCd - dt);
  const A_ = ARCH44[scene]; if (A_ && !live44() && F44.pullCd <= 0) { const [ax, ay] = front44(A_.warm, 76), d = Math.hypot(ax - hero.x, ay - hero.y);
    if (d < 170) { const s = 26 * (1 - d / 190) + 6; nudgeHero44((ax - hero.x) / (d || 1) * s, (ay - hero.y) / (d || 1) * s, dt); }
    if (hero.x > AX44[A_.warm][0] + 2 && hero.x < AX44[A_.warm][1] - 2 && hero.y < 80) { F44.back = scene; F44.kin = 0; go({to: 'u44k', at: [160, 156], dir: 1}); } }
  // the fight
  let moths = 0;
  for (const c of F44.list) { if (c.gone) continue; stepFoe44(c, slip.on ? dt * .45 : dt); if (c.k === 'moth' && c.st === 'cling') moths++; }
  F44.lightT = Math.max(16, 52 - moths * 13) + (scene === 'u44k' ? 60 * (1 - F44.wrong) : 0);
  if (hero.punch && !hero.hitDone) { const P = punchPose(); if (P.live) for (const c of F44.list) if (!c.gone && Math.hypot(P.fx - c.x, P.fy - (c.y - 10)) < (c.k === 'hearth' ? 34 : c.k === 'coat' ? 18 : 14)) { hit44(c); break; } }
  witchPin44(dt);
  if (F44.enc && !live44() && F44.pt > .3) { const key = F44.enc; if (key === 'u44d') { F44.boss = F44.boss || {}; shut44(); } else cleared44(key); } }
// entering a room resets what's live there; a cleared room stays cleared
function enter44(from) { F44.pt = 0; F44.list = []; F44.patches = []; F44.enc = null; F44.lightR = F44.lightT = 52;
  if (scene === 'u44k') { F44.kin = 0; F44.wrong = 0; F44.bare = 0; }
  if (from === 'u44k') F44.pullCd = 2.5;
  if (scene === 'u44d' && !E44().shut) F44.boss = null; }

// ---- drawing ---------------------------------------------------------------------------------------------------------------------------------
function ghostA44(c) { return (c.flash > 0 ? 1 : .78) * (.85 + .15 * Math.sin(anim * 5 + c.ph)); }
function drawFoe44(c, faint) { if (!c || !c.k) return; const x = Math.round(c.x), y = Math.round(c.y), a0 = g.globalAlpha, al = ghostA44(c) * (faint || 1); g.globalAlpha = a0 * al;
  // v0.33 (dungeons-v1): moth = n21's white winged one with the eye; steam = n28's screaming one, in kettle steam; coat = n28's drape with one eye
  const fl44 = c.flash > 0 ? .8 : 0, fp = hero.x < c.x;
  if (c.k === 'moth') { const f = Math.sin(anim * 30 + c.ph) > 0 ? 0 : 1, yy = y - 8 + Math.round(Math.sin(anim * 6 + c.ph) * 2);
    if (!faint) glow(x, yy - 9, 14, 'rgba(230,226,255,A)', .22); spxDraw22('moth', f, x, yy + 2, fl44, fp); }
  else if (c.k === 'steam') { const f = c.st === 'wind' ? 2 : Math.floor(anim * 4 + c.ph) % 2, sh = c.st === 'wind' ? Math.round(Math.sin(anim * 40)) : 0;
    spxDraw22('steam', f, x + sh, y - 2 + Math.round(Math.sin(anim * 3 + c.ph) * 1.5), fl44, fp);
    if (c.st === 'wind') { g.fillStyle = 'rgba(236,240,248,.8)'; for (let i = 0; i < 3; i++) { const k = (anim * 3 + i / 3) % 1; g.fillRect(Math.round(x - 1 + Math.sin(i * 2 + anim * 9) * 3), Math.round(y - 22 - k * 10), 2, 2); } } }
  else if (c.k === 'coat') { const open = c.st === 'hold' ? 1 : c.st === 'close' ? 0 : c.st === 'spent' ? .2 : 0, sag = c.st === 'spent' ? 3 : 0, bob = Math.round(Math.sin(anim * 2 + c.ph) * 2);
    const yy = y - 30 + bob + sag; g.fillStyle = '#7a7486'; g.fillRect(x - 1, yy - 6, 2, 4); g.fillRect(x - 5, yy - 3, 10, 1);   // the hanger
    const ax = Math.round(9 + 10 * open), ay = yy + Math.round(4 - 6 * open), ah = 15 - Math.round(7 * open);
    for (const sd of [-1, 1]) { const sx = sd < 0 ? x - ax - 3 : x + ax - 1; g.fillStyle = '#2c1448'; g.fillRect(sx - 1, ay - 1, 6, ah + 2); g.fillStyle = '#a676e0'; g.fillRect(sx, ay, 4, ah); g.fillStyle = '#6a40b0'; g.fillRect(sx + (sd < 0 ? 0 : 3), ay, 1, ah); g.fillStyle = '#1a0e1e'; g.fillRect(sx + 1, ay + ah - 2, 2, 2); }
    spxDraw22('coat', Math.floor(anim * 3 + c.ph) % 2, x, yy + 22, c.st === 'spent' ? .15 : fl44, false); }
  else if (c.k === 'hearth') {   // v0.35 (dungeons-v2): n28's candle-dome ghost, not a stove: a ragged grey cloak, sleeves held out, a glass cloche for a head
    // with the flue flame on top, the oven only a little door glowing in its chest. Open = it splits into n28's grin ghost (the tooth grin, orange slit eyes).
    const o = c.st === 'open', hot = c.st === 'glow' || c.st === 'burst', fr = (o ? 4 : hot ? 2 : 0) + (Math.floor(anim * 6) % 2), hov = Math.round(Math.sin(anim * 1.6) * 2);
    g.fillStyle = 'rgba(16,10,30,.32)'; g.beginPath(); g.ellipse(x, y + 4, 30 + hov, 6, 0, 0, 7); g.fill();
    spxDraw22('hearth', fr, x, y + 8 + hov, fl44, false);
    g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y - 82 + hov, 14, 'rgba(255,150,70,A)', .3);
    if (hot) glow(x, y - 38 + hov, 22, 'rgba(255,140,60,A)', .35); if (o) glow(x, y - 37 + hov, 26, 'rgba(255,120,80,A)', .2); g.restore();
    for (let i = 0; i < 7; i++) { const k = (anim * .5 + i / 7) % 1; g.fillStyle = `rgba(255,196,150,${(.55 * (1 - k)).toFixed(2)})`; g.fillRect(Math.round(x - 24 + ((i * 37) % 48) + Math.sin(anim + i) * 3), Math.round(y - 10 - k * 40), 1, 2); } }
  if (c.pin > 0) { g.strokeStyle = 'rgba(140,200,255,.8)'; g.beginPath(); g.ellipse(x, y - 2, 10, 4, 0, 0, 7); g.stroke(); }
  g.globalAlpha = a0; }
function drawFx44() {
  for (const p of F44.patches) { const k = p.t / p.max;
    if (p.k === 'warm') { const r = p.r * Math.min(1, p.t / 1.1), a = p.boom ? (1 - (p.t - 1.2) / (p.max - 1.2)) * .5 : .25 + .35 * (p.t / 1.2);
      g.fillStyle = `rgba(255,${p.boom ? 200 : 150},80,${Math.max(0, a).toFixed(2)})`; g.beginPath(); g.ellipse(p.x, p.y, r, r * .45, 0, 0, 7); g.fill(); }
    else { g.fillStyle = `rgba(236,240,248,${(.45 * (1 - k)).toFixed(2)})`; g.beginPath(); g.ellipse(p.x, p.y - 2, p.r * (1 + k * .4), p.r * .5, 0, 0, 7); g.fill(); } }
  for (const f of F44.fx) { const k = f.t / f.max;
    if (f.k === 'ring') { const r = f.r0 + (f.r1 - f.r0) * k; g.strokeStyle = `rgba(${f.col},${(.8 * (1 - k)).toFixed(2)})`; g.lineWidth = f.w; g.beginPath(); g.ellipse(f.x, f.y, Math.max(1, r), Math.max(.5, r * .45), 0, 0, 7); g.stroke(); g.lineWidth = 1; }
    else if (f.k === 'puff') { g.fillStyle = `rgba(236,240,248,${(.6 * (1 - k)).toFixed(2)})`; g.fillRect(f.x, f.y - k * 10, 3, 3); }
    else if (f.k === 'spark') { g.strokeStyle = `rgba(160,214,255,${(1 - k).toFixed(2)})`; g.beginPath(); g.moveTo(f.x0, f.y0); for (let i = 1; i <= 5; i++) g.lineTo(f.x0 + (f.x1 - f.x0) * i / 5 + (i < 5 ? (Math.random() - .5) * 6 : 0), f.y0 + (f.y1 - f.y0) * i / 5 + (i < 5 ? (Math.random() - .5) * 6 : 0)); g.stroke(); } } }
// what's drawn on the floor before the actors: arch glows, the draught, the witch's ring, the kitchen going wrong
// nobody stands in the hole (except mid-fight, when the leak hangs over it and the fists need the room)
{ const lb44 = liveBlock; liveBlock = function (px, py) { if (scene === 'u44d' && (!F44.boss || E44().shut) && ((px - 160) / 38) ** 2 + ((py - 108) / 16) ** 2 < 1) return true; return lb44(px, py); }; }
function floor44() { const fl = .8 + .2 * Math.sin(anim * 9.1) * Math.sin(anim * 5.3 + 1);
  if (scene === 'u44d' && E44().shut) {   // the lid back on the hole; a scuff where it lay
    g.fillStyle = 'rgba(30,26,36,.45)'; g.beginPath(); g.ellipse(220, 129, 24, 8, 0, 0, 7); g.fill();
    g.fillStyle = '#1a1620'; g.beginPath(); g.ellipse(160, 107, 37, 16, 0, 0, 7); g.fill();
    g.fillStyle = '#3e3e48'; g.beginPath(); g.ellipse(160, 106, 35, 14, 0, 0, 7); g.fill();
    g.fillStyle = '#5a5a66'; g.beginPath(); g.ellipse(158, 104, 30, 10, 0, 0, 7); g.fill();
    g.fillStyle = '#3e3e48'; g.beginPath(); g.ellipse(160, 106, 24, 8, 0, 0, 7); g.fill();
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g.fillStyle = '#8a8a96'; g.fillRect(Math.round(160 + Math.cos(a) * 29), Math.round(106 + Math.sin(a) * 11), 2, 1); }
    g.fillStyle = '#a8aeb8'; g.fillRect(156, 104, 8, 2); g.fillStyle = '#2a2a32'; g.fillRect(156, 106, 8, 1); }
  if (scene === 'u44k') { if (F44.wrong > 0) { g.fillStyle = `rgba(40,50,80,${(.55 * F44.wrong).toFixed(2)})`; g.fillRect(0, 0, 320, 180); }
    if (F44.bare > 0) { g.globalAlpha = F44.bare; g.drawImage(img.u44kx.bg, 0, 0); g.globalAlpha = 1; }
    if (!F44.wrong) glow(56, 44, 70, 'rgba(255,170,90,A)', .3 * fl); return; }
  const A_ = ARCH44[scene];
  if (A_) { const [cx] = front44(A_.cold);
    for (let i = 0; i < 10; i++) { const t = (anim * .25 + i / 10) % 1, x = cx + Math.sin(i * 3.1) * 12 * (1 - t), y = 150 - t * 110; g.fillStyle = `rgba(200,200,220,${(.5 * Math.sin(t * Math.PI)).toFixed(2)})`; g.fillRect(Math.round(x), Math.round(y), 1, 1); } }
  if (scene === 'u44c') for (let i = 0; i < 8; i++) { const t = (anim * .2 + i / 8) % 1; g.fillStyle = `rgba(200,200,220,${(.45 * Math.sin(t * Math.PI)).toFixed(2)})`; g.fillRect(Math.round(250 - t * 30 + Math.sin(i) * 6), Math.round(140 - t * 70), 1, 1); }
  if (scene === 'u44b' && !party.some(q => q.id === 'witch') && !E44().witch) { g.strokeStyle = `rgba(230,236,255,${(.55 + .2 * fl).toFixed(2)})`; g.beginPath(); g.ellipse(WITCH44.x, WITCH44.y, 22, 9, 0, 0, 7); g.stroke(); }
  if (scene === 'u44d' && !E44().shut) { const k = .6 + .4 * Math.sin(anim * 2); glow(160, 104, 40, 'rgba(170,176,200,A)', .25 * k); for (let i = 0; i < 6; i++) { const t = (anim * .4 + i / 6) % 1; g.fillStyle = `rgba(190,196,214,${(.5 * (1 - t)).toFixed(2)})`; g.fillRect(150 + ((i * 7) % 20), Math.round(104 - t * 40), 2, 2); } }
  }
// the dark: a pool round the boy; the warm way shines through it; ghosts show faint past the edge
const DK44 = document.createElement('canvas'), dk44 = DK44.getContext('2d');
function dark44(cx, cy) { if (scene === 'u44k' && F44.wrong < .3) return;
  if (DK44.width !== W || DK44.height !== H) { DK44.width = W; DK44.height = H; }
  const sk = Math.max(0, Math.min(1, slip.k || 0)), R = F44.lightR, hx = hero.x - cx, hy = hero.y - 14 - cy, fl = .85 + .15 * Math.sin(anim * 9.1) * Math.sin(anim * 5.3 + 1);
  dk44.globalCompositeOperation = 'source-over'; dk44.clearRect(0, 0, W, H); dk44.fillStyle = sk > .05 ? `rgba(12,8,30,${(.88 - .3 * sk).toFixed(3)})` : 'rgba(8,8,24,.88)'; dk44.fillRect(0, 0, W, H);
  dk44.globalCompositeOperation = 'destination-out';
  const hole = (x, y, r, a) => { const gr = dk44.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(.55, `rgba(0,0,0,${a * .9})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); dk44.fillStyle = gr; dk44.fillRect(x - r, y - r, r * 2, r * 2); };
  hole(hx, hy, R * 1.35, 1);
  const A_ = ARCH44[scene]; if (A_ && !live44()) { const [ax] = front44(A_.warm); hole(ax - cx, 50 - cy, 46 * fl, .85); }
  if (scene === 'u44b' && !E44().witch) hole(WITCH44.x - cx, WITCH44.y - 20 - cy, 30, .7);
  if (scene === 'u44d' && !E44().shut) hole(160 - cx, 80 - cy, 70, .55);
  if (scene !== 'u44k') for (const dx of [28, 292]) hole(dx - cx, 66 - cy, 30, .6);
  for (const [x, y] of TORCH36[scene] || []) { hole(x - cx, y - cy, 26, .8); hole(x - cx, y + 44 - cy, 50, .62); }   // v0.36: the torches' pools show through the dark
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(DK44, 0, 0); g.setTransform(1, 0, 0, 1, -cx, -cy);
  if (A_ && !live44()) { const [ax] = front44(A_.warm); g.save(); g.globalCompositeOperation = 'lighter'; glow(ax, 44, 40, 'rgba(255,150,70,A)', .32 * fl); glow(ax, 70, 30, 'rgba(255,120,50,A)', .2 * fl); g.restore(); }
  if (live44() && A_) for (const s of ['w', 'e']) { const [x0, x1] = AX44[s]; for (let i = 0; i < 9; i++) { const hx = x0 + 3 + i * (x1 - x0 - 6) / 8, len = 30 + ((i * 13) % 17); for (let k = 0; k < len; k++) { const a = (.28 - k / len * .22) * (.8 + .2 * Math.sin(anim * 2 + i)); g.fillStyle = `rgba(214,220,236,${a.toFixed(3)})`; g.fillRect(Math.round(hx + Math.sin(k * .2 + anim * 1.3 + i) * 1.5), 17 + k, 1, 1); } }   // v0.35: the veil = pale threads hanging like wool, not stripes
    g.fillStyle = 'rgba(214,220,236,.12)'; g.fillRect(x0 + 2, 17, x1 - x0 - 4, 2); }
  if (scene !== 'u44k') { g.save(); g.globalCompositeOperation = 'lighter'; for (const dx of [28, 292]) glow(dx, 68, 26, 'rgba(60,200,230,A)', .16 + .03 * Math.sin(anim * 3 + dx)); g.restore(); }
  for (const c of F44.list) if (!c.gone && Math.hypot(c.x - hero.x, c.y - hero.y) > R * .9) drawFoe44(c, .45);
  if (scene === 'u44b' && !E44().witch) { g.fillStyle = 'rgba(160,214,255,.9)'; g.fillRect(WITCH44.x + 9, WITCH44.y - 33, 2, 2); glow(WITCH44.x + 10, WITCH44.y - 32, 10, 'rgba(140,200,255,A)', .4); }
  drawFx44(); }

// ---- the square, the night they come up: night things everywhere ----------------------------------------------------------------------------
const FLOOD44 = Array.from({length: 26}, (_, i) => ({x: 4290 + ((i * 97) % 400), y: 610 + ((i * 61) % 190), k: i % 3 === 0 ? 'steam' : 'moth', ph: i * 1.7, spin: i % 2 ? 1 : -1, flash: 0, pin: 0, st: 'drift'}));
function flood44On() { return done44() && E44().flood && chNight() > .4 && !S17().e45; }
// v0.36 (dungeons-v3, n49 / n57): the Undercroft grille gets its crypt mouth: a ring of worn kerbstones, two carved corner posts with a skull boss,
// rust on the bars, a chain, and at night a cold violet breath coming up between them.
function grateRim44() { const [x, y] = GRATE44, n = chNight(), F = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(x + a, y + b, w, h); };
  F(-19, -9, 38, 19, '#3a3640'); F(-18, -9, 36, 1, '#9a94a0'); F(-19, 9, 38, 1, '#1a161e'); for (let i = 0; i < 6; i++) { F(-18 + i * 6, -8, 1, 2, '#5a5660'); F(-18 + i * 6, 7, 1, 2, '#5a5660'); }
  F(-17, -7, 34, 15, '#6a6670'); F(-17, -7, 34, 1, '#8a8690');
  for (const s of [-1, 1]) { const px = s < 0 ? -22 : 17; F(px, -16, 5, 18, '#2a2630'); F(px, -16, 5, 1, '#8a8490'); F(px + 1, -15, 3, 16, '#56525c'); F(px + 1, -13, 3, 3, '#c8c0b0'); F(px + 1, -12, 1, 1, '#2a2630'); F(px + 3, -12, 1, 1, '#2a2630'); }
  if (n > .35) { g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y, 20, 'rgba(130,110,220,A)', .16 * n); g.restore(); } }
function grateDraw44() { grateRim44(); const [x, y] = GRATE44; g.fillStyle = '#1a161e'; g.fillRect(x - 13, y - 5, 26, 10); g.fillStyle = '#4a4652'; for (let i = 0; i < 6; i++) g.fillRect(x - 12 + i * 5, y - 5, 2, 10); g.fillStyle = '#6a6672'; g.fillRect(x - 13, y - 6, 26, 1); g.fillRect(x - 13, y + 4, 26, 1);
  if (on44() && !E44().up) { g.fillStyle = '#08060c'; g.fillRect(x - 12, y + 3, 24, 3); for (let i = 0; i < 5; i++) { const t = (anim * .5 + i / 5) % 1; g.fillStyle = `rgba(180,186,204,${(.5 * (1 - t)).toFixed(2)})`; g.fillRect(x - 8 + i * 4, Math.round(y - t * 26), 2, 2); } }
  g.fillStyle = '#8a4a2a'; for (let i = 0; i < 6; i++) g.fillRect(x - 12 + i * 5, y - 2 + (i % 3), 1, 2);
  if (done44()) { g.fillStyle = '#8a8a90'; for (let i = 0; i < 5; i++) g.fillRect(x - 10 + i * 5, y - 1 + (i % 2), 3, 2); } }
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !pre44()) return;
    if (Math.abs(hero.x - GRATE44[0]) < 500 && Math.abs(hero.y - GRATE44[1]) < 400) items_.push({x: GRATE44[0], y: GRATE44[1] - 30, hw: 14, hh: 8, d: grateDraw44});
    if (flood44On()) for (const c of FLOOD44) { c.x += Math.sin(anim * .3 + c.ph) * .3 * c.spin; c.y += Math.cos(anim * .25 + c.ph) * .2; items_.push({x: c.x, y: c.y, hw: 8, hh: 24, d: () => drawFoe44(c, .9)}); } }; }

// ---- wiring ------------------------------------------------------------------------------------------------------------------------------------
if (!window.__k44) {
  { const sa = story13After; story13After = function (dt) { sa(dt); try { step44(dt); } catch (e) { console.error(e); } }; }
  { const ro = roomOver17; roomOver17 = function (cx, cy) { ro(cx, cy); if (in44()) floor44(); }; }
  { const ro = roomOver17; roomOver17 = function (cx, cy) { ro(cx, cy); try { torches36Draw(); } catch (e) {} }; }
  // v0.36: no "Welcome back." over a boss fight (the big one in ep 8, the hearth in ep 17)
  { const sa = story13After; story13After = function (dt) { sa(dt); try { const fight = (typeof R34 !== 'undefined' && R34.enc === 'big' && R34.list && R34.list.length > 0) || (in44() && !!F44.boss && !E44().shut);
      if (fight && typeof sayEl !== 'undefined' && sayEl && /^Welcome back/.test(sayEl.textContent)) { sayEl.classList.remove('on'); sayT = 0; } } catch (e) {} }; }
  { const dr = drawRoom2; drawRoom2 = function (cx, cy) { dr(cx, cy); if (!in44() || !on44()) return; g.setTransform(1, 0, 0, 1, -cx, -cy); try { dark44(cx, cy); } finally { g.setTransform(1, 0, 0, 1, 0, 0); } }; }
  { const i13 = items13; items13 = function (out, a, b, t) { i13(out, a, b, t); if (!in44()) return;
      for (const c of F44.list) if (!c.gone) out.push({x: c.x, y: c.y, hw: c.k === 'hearth' ? 42 : 10, hh: c.k === 'hearth' ? 100 : 34, d: () => drawFoe44(c)});
      if (scene === 'u44b' && !party.some(q => q.id === 'witch')) out.push({x: WITCH44.x, y: WITCH44.y, hw: 10, hh: 46, d: () => witchSprite44(WITCH44.x, WITCH44.y, 0)}); }; }
  { const se = sceneEntered; sceneEntered = function (from) { const r = se(from); try { if (in44()) enter44(from); } catch (e) { console.error(e); } return r; }; }
  { const vh = v17Hud; v17Hud = function () { return vh() || (in44() && on44() && (live44() || !!F44.boss)); }; }
  // the slip at the leak: k30 lets it run only in its dungeon list, so the leak borrows that name while it steps
  SCENES.under1.dodge = SCENES.under1.dodge || false;
  { const ss = slipStep; slipStep = function (rdt) { if (scene !== 'u44d' || !E44().slip) return ss(rdt); const sc = scene, dg = SCENES.under1.dodge; scene = 'under1'; SCENES.under1.dodge = true; try { return ss(rdt); } finally { scene = sc; SCENES.under1.dodge = dg; } }; }
  window.__k44 = {F44, E44, ev: s => eval(s)};
}
// ---- quest lines -------------------------------------------------------------------------------------------------------------------------------
{ const q0 = questText; questText = function () { if (!pre44()) return q0(); const e = E44();
    if (on44()) {
      if (e.up) return 'The square, full of night things.';
      if (scene === 'u44k') return F44.bare >= 1 ? 'A cellar wall, wet.' : 'Her kitchen.';
      if (scene === 'u44d') return e.shut ? 'Shut. For now.' : 'The bottom.';
      if (scene === 'u44c') return 'Down. Past the smugglers\' run.';
      if (scene === 'u44b') return e.witch ? 'Down, with her. She isn\'t lost.' : 'A ring of chalk, and a light in it.';
      if (scene === 'u44a') return 'Under the square.';
      return 'Under the square. The grille\'s up a hand\'s width.'; }
    if (done44() && !S17().e45) return chNight() > .4 ? 'They want the outlanders gone. The papermaker works late.' : 'The gate shuts on outlanders. The ferry wants papers. The papermaker.';
    return q0(); }; }
