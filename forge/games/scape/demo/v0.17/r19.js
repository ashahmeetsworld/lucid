<script>
{
const CYCLE_MINUTES = 30;          // one full day and night, in real minutes (his call 6 Dec: 30)
const START_HOUR = 16.5;
const TUTORIAL_ENTRIES = 2;        // full "Press Enter to go in" for the first entries, then just the Enter key
let LOOK = 'green', PROMPT = 2;       // world look (keys 1 2 3 4; v0.10: green loads first, dry stays on 1), prompt design 0/1/2 (key P)
const PROMPTS = ['tag', 'warm', 'cap'], PROMPT_NAMES = ['Parchment tag', 'Warm bubble', 'Chunky keycap'], LOOK_NAMES = {dry: 'Dry outlands', green: 'Green countryside', circle: 'The stone circle', haven: 'The first haven'};
// story flags (v0.8): set by play, read by the haven's hall door
const story = {dungeon1Done: false};
const A = __ASSETS__;
// v0.10.1 r2 · the barn inside (barn15.py): the owner picked take B (middle), so there is one barn again (A.barn).
let W = 480, H = 270;          // view size: set by fit() so the boy is ~4x on a 1080p TV and the screen fills the window
{ const gc = HTMLCanvasElement.prototype.getContext;                      // r3: no smoothing anywhere: every 2d context starts with it off
  HTMLCanvasElement.prototype.getContext = function (t, o) { const c = gc.call(this, t, o); if (c && t === '2d') c.imageSmoothingEnabled = false; return c; }; }
const cv = document.getElementById('c'), g = cv.getContext('2d');
g.imageSmoothingEnabled = false;
const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; });
const STATES = ['day', 'gold', 'dusk', 'night'];
const KEYS = [[0, 'night'], [4.5, 'night'], [5.5, 'dusk'], [6.5, 'day'], [16, 'day'], [17.2, 'gold'], [18.6, 'gold'], [19.4, 'dusk'], [20.4, 'night'], [24, 'night']];
const NIGHTNESS = {day: 0, gold: .15, dusk: .6, night: 1};
const PHASE = h => h < 5 ? 'deep night' : h < 6.5 ? 'dawn' : h < 12 ? 'morning' : h < 16 ? 'afternoon' : h < 17.2 ? 'late afternoon' : h < 18.8 ? 'golden hour' : h < 20.2 ? 'dusk' : 'night';
function inPoly(x, y, p) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; }
// the front edge of a footprint at column x: he is behind an object when his feet are above this line
function frontY(p, x) {
  let lo = Infinity, hi = -Infinity; for (const [px] of p) { lo = Math.min(lo, px); hi = Math.max(hi, px); }
  x = Math.max(lo + .01, Math.min(hi - .01, x)); let best = -Infinity;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [x1, y1] = p[j], [x2, y2] = p[i];
    if ((x1 <= x && x <= x2) || (x2 <= x && x <= x1)) { const y = x1 === x2 ? Math.max(y1, y2) : y1 + (y2 - y1) * (x - x1) / (x2 - x1); best = Math.max(best, y); } }
  return best;
}
// scenes: the ranch outside, and the rooms
const SCENES = {
  out: {w: 480, h: 300, timed: true, doors: [
    {x0: 194, x1: 220, y0: 112, y1: 124, to: 'house', at: [160, 133], dir: 1, kind: 'press', badge: [207, 84]},
    {x0: 30, x1: 66, y0: 91, y1: 101, to: 'barn', at: [160, 145], dir: 1, kind: 'press', badge: [47, 56]}]},
  house: {w: 320, h: 180, doors: [{x0: 148, x1: 172, y0: 139, y1: 180, to: 'out', at: [207, 118], dir: 0, kind: 'auto'}]},
  barn: {w: 320, h: 180, view: A.barn.view, doors: [{x0: 146, x1: 174, y0: 150, y1: 180, to: 'out', at: [47, 97], dir: 0, kind: 'auto'}]},   // v0.10.1: the barn's doorway (x 144..175, the outside door's 32 px). r3: no zoom, the house's 4x; its view only centres it
  circle: {w: A.circle.w, h: A.circle.h, timed: true, dodge: true, doors: [
    {x0: A.circle.hole[0] + 4, x1: A.circle.hole[2] - 4, y0: A.circle.hole[1] + 4, y1: A.circle.hole[3], to: 'dungeon', at: [A.dungeon.stair[0], A.dungeon.stair[1] - 12], dir: 1, kind: 'auto', up: true, when: () => rune.state === 'open'}]},
  haven: {w: A.haven.w, h: A.haven.h, timed: true, doors: [
    {x0: A.haven.gate[0] - 22, x1: A.haven.gate[0] + 22, y0: A.haven.h - 8, y1: A.haven.h, to: 'out', at: [190, 140], dir: 0, kind: 'auto'}]},
  dungeon: {w: A.dungeon.w, h: A.dungeon.h, zoom: 1.5, dodge: true, doors: [
    {x0: A.dungeon.stair[0] - 10, x1: A.dungeon.stair[0] + 10, y0: A.dungeon.stair[1] + 4, y1: A.dungeon.stair[1] + 20, to: 'circle', at: [A.circle.mono[0], A.circle.mono[1] + 12], dir: 0, kind: 'auto'}]},
};
let scene = 'out', fade = 0, pending = null, entries = 0;
const img = {out: {dry: {bg: {}, atlas: {}}, green: {bg: {}, atlas: {}}}, house: {}, barn: {}, circle: {bg: {}, bgOpen: {}, atlas: {}, strip: {}}, dungeon: {}, haven: {bg: {}, atlas: {}, npc: {}, cat: {}, door: {}}}, sheet = {};
const hero = {x: 190, y: 140, dir: 0, walk: 0, moving: false, punch: 0, z: 0, inv: 0, flash: 0, kx: 0, ky: 0, dodge: null, dodgeCd: 0, down: 0, trail: [],
  move: 'jab1', combo: 0, comboT: 0, atkBuf: 0, held: 0, charge: null, dashOk: 0, dashQ: false};   // v0.9 move state
let pWas = false, pTap = false;
const DIRV = [[0, 1], [0, -1], [-1, 0], [1, 0], [-1, 1], [1, 1], [-1, -1], [1, -1]];
const cam = {x: 0, y: 0};
const keys = {};
let hour = START_HOUR, last = performance.now(), anim = 0, aWas = false, aTap = false;   // aTap: a quick Enter tap seen even if released within one frame (haven talk)
const motes = Array.from({length: 34}, () => ({x: Math.random() * W, y: Math.random() * H, s: .5 + Math.random(), p: Math.random() * 6}));
const flies = Array.from({length: 22}, () => ({x: Math.random() * 480, y: 140 + Math.random() * 150, p: Math.random() * 6, v: Math.random() * 6}));
const bulbs = []; for (let x = 66; x < 170; x += 7) bulbs.push([x + 120, 49 + 32 + (x < 124 ? Math.floor(5 * Math.sin((x - 66) / (58 / Math.PI)) ** 2) : Math.floor(4 * Math.sin((x - 124) / (46 / Math.PI)) ** 2))]);
const FIRE = [218, 176], MILL = [432, 66];
function mixAt(h) { for (let i = 0; i < KEYS.length - 1; i++) { const [h0, a] = KEYS[i], [h1, b] = KEYS[i + 1]; if (h >= h0 && h <= h1) { const t = h1 === h0 ? 0 : (h - h0) / (h1 - h0); return [a, b, a === b ? 0 : t]; } } return ['night', 'night', 0]; }
function layer(imgs, a, b, t, fn) { g.globalAlpha = 1; fn(imgs[a]); if (t > 0) { g.globalAlpha = t; fn(imgs[b]); } g.globalAlpha = 1; }
function glow(x, y, r, col, a) { if (a <= 0) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col.replace('A', a.toFixed(3))); gr.addColorStop(1, col.replace('A', '0')); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.globalCompositeOperation = 'source-over'; }
const DIRS = {'0,1': 0, '0,-1': 1, '-1,0': 2, '1,0': 3, '-1,1': 4, '1,1': 5, '-1,-1': 6, '1,-1': 7};
const S = () => SCENES[scene], D = () => scene === 'out' ? A.out[LOOK] : A[scene];
// blocking polygons for the current scene (the stone circle's middle changes once the rune breaks)
const blocks = () => scene === 'circle' ? (rune.state === 'open' ? CBLK_OPEN : CBLK_SHUT) : D().block;
const free = (x, y) => { const s = S(); return x > 4 && x < s.w - 4 && y > 8 && y < s.h - 1 && ![[x - 4, y], [x + 4, y], [x - 4, y - 2], [x + 4, y - 2], [x, y]].some(([px, py]) => (blocks().some(p => inPoly(px, py, p)) || liveBlock(px, py))); };
const doorAt = () => S().doors.find(d => (!d.when || d.when()) && hero.x >= d.x0 && hero.x <= d.x1 && hero.y >= d.y0 && hero.y <= d.y1);
function go(d) { if (pending) return; pending = d; }
let lastDoor = null, lastNear = false, SIM = false;      // v0.9: update() split from draw so the playtest bot can run the fight headless
function step(now) {
  const rdt = Math.min(.05, (now - last) / 1000); last = now;
  if (!SIM) update(rdt);
  draw(lastDoor, lastNear); requestAnimationFrame(step);
}
function update(rdt) {
  const [ws, hs] = slipStep(rdt), wdt = rdt * ws, dt = rdt * hs;        // B: dream slip slows the world (wdt) more than the hero (dt)
  anim += wdt; fxStep(rdt);
  hour = (hour + wdt * (keys.t ? 40 : 1) * 24 / (CYCLE_MINUTES * 60)) % 24;
  // fade between scenes
  if (pending) { fade = Math.min(1, fade + rdt * 3.5); if (fade >= 1) { const d = pending; if (d.to === 'house' || d.to === 'barn') entries++; const was = scene; scene = d.to; hero.x = d.at[0]; hero.y = d.at[1]; hero.dir = d.dir; pending = null;
    hero.dodge = null; hero.z = 0; hero.kx = hero.ky = 0; hero.punch = 0; hero.charge = null; hero.combo = 0; hero.grace = null; hero.trail = []; if (scene !== was) parts.length = 0; if (d.respawn) respawn(); uiSync(); fit(); snapCam(); } }
  else if (fade > 0) fade = Math.max(0, fade - rdt * 3.5);
  let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
  attackStep(rdt, dt, ix, iy); graceStep(dt);                                                               // v0.9 moves: combo, dash-strike, charged heavy
  hero.inv = Math.max(0, hero.inv - dt); hero.flash = Math.max(0, hero.flash - dt); hero.dodgeCd = Math.max(0, hero.dodgeCd - dt);
  const knocked = Math.abs(hero.kx) + Math.abs(hero.ky) > 18;
  if (knocked) { const nx = hero.x + hero.kx * dt, ny = hero.y + hero.ky * dt; if (free(nx, ny)) { hero.x = nx; hero.y = ny; } else if (free(nx, hero.y)) hero.x = nx; else if (free(hero.x, ny)) hero.y = ny; }
  hero.kx *= Math.pow(.004, dt); hero.ky *= Math.pow(.004, dt);
  if (pending || hero.punch || hero.charge != null || knocked || hero.down) ix = iy = 0;
  const dodging = dodgeStep(dt);
  if (dodging) ix = iy = 0;
  hero.moving = !!(ix || iy);
  if (hero.moving) {
    hero.dir = DIRS[ix + ',' + iy];
    const k = (ix && iy) ? .7071 : 1, sp = (keys.run ? 72 : 44) * dt;
    const nx = hero.x + ix * k * sp, ny = hero.y + iy * k * sp;
    if (free(nx, ny)) { hero.x = nx; hero.y = ny; } else if (free(nx, hero.y)) hero.x = nx; else if (free(hero.x, ny)) hero.y = ny;
    hero.walk += dt * (keys.run ? 12 : 8);
  } else hero.walk = 0;
  if (scene === 'out') { liveStep(wdt); granStep(wdt, rdt); }
  let nearRune = false;
  if (scene === 'circle') nearRune = circleStep(wdt);
  if (scene === 'dungeon') spiritStep(wdt);
  if (scene === 'haven') havenStep(wdt, rdt);
  partsStep(wdt, rdt);
  const d = doorAt();
  if (d && d.kind === 'auto' && (d.up ? iy < 0 : iy > 0)) go(d);   // open doorways, cave mouths and stairs: walk straight through
  if (d && d.kind === 'press' && keys.a && !aWas) go(d);        // doors: press Enter
  aWas = !!keys.a; aTap = false;
  const [tx, ty] = camT();
  cam.x += (tx - cam.x) * Math.min(1, rdt * 4); cam.y += (ty - cam.y) * Math.min(1, rdt * 4);
  lastDoor = d; lastNear = nearRune; tipStep(rdt);
}
function camT() { const s = S(); if (s.view && s.view[2] - s.view[0] <= W && s.view[3] - s.view[1] <= H) return [Math.round((s.view[0] + s.view[2] + 1 - W) / 2), Math.round((s.view[1] + s.view[3] + 1 - H) / 2)];   // r2: a room that fits sits still, centred
  return [s.w <= W ? (s.w - W) / 2 : Math.max(0, Math.min(s.w - W, hero.x - W / 2)), s.h <= H ? (s.h - H) / 2 : Math.max(0, Math.min(s.h - H, hero.y - 14 - H / 2))]; }
function snapCam() { [cam.x, cam.y] = camT(); }
const hc = document.createElement('canvas'); hc.width = 16; hc.height = 28; const hg = hc.getContext('2d');
// punch frames: his own arm throws the punch (sheet built by punch_frames.py: 32x34 cells, 5 frames x 8 directions)
const PCF = A.heroPunch, PSHEET = {};
const pc = document.createElement('canvas'); pc.width = PCF.w; pc.height = PCF.h; const pg = pc.getContext('2d');
let pcLive = false;                                                     // pc holds this punch's current frame
// v0.9 move frames (moves_frames.py: 40x40 cells, 6 frames x 8 directions): jab 2 (other hand), kick, dash lunge
const MCF = A.heroMoves, MSHEET = {};
const mc = document.createElement('canvas'); mc.width = MCF.w; mc.height = MCF.h; const mg = mc.getContext('2d');
let curSpr = null;                                                      // [canvas, ox, oy] of the attack frame on screen now
const heroSpr = () => (hero.punch || hero.charge != null) && pcLive && curSpr ? curSpr : [hc, 8, 27];   // what ghosts, the dodge trail and the canopy x-ray copy
function blitHero(x, y) { const [c, ox, oy] = heroSpr(); g.drawImage(c, Math.round(x) - ox, Math.round(y) - oy); }
let coolK = 0;                            // haven only: a cool moonlit tint on the walking sprites at dusk / night (0 elsewhere)
let hvN = 0;                              // haven only: the current nightness, for the sprite night ramp
// the haven's night colour ramp: multiply toward a cool moonlit blue (no alpha fade), lamps pull it back toward warm
const NRAMP = [.5, .56, .9], WRAMP = [1.0, .84, .6];
const rampM = n => NRAMP.map(v => 1 + (v - 1) * n);
const rampCache = {};
function rampHex(hex, n) { if (n <= .02) return hex; const key = hex + (n * 20 | 0); if (rampCache[key]) return rampCache[key];
  const v = parseInt(hex.slice(1), 16), M = rampM(Math.round(n * 20) / 20), c = [(v >> 16) & 255, (v >> 8) & 255, v & 255].map((q, i) => Math.round(q * M[i]));
  return rampCache[key] = `rgb(${c[0]},${c[1]},${c[2]})`; }
// a sprite on its own small canvas: night ramp per pixel (warm on the side facing a lamp), then a 1px dark outline
function rampSprite(cx, w, h, n, warm, hx) {
  const id = cx.getImageData(0, 0, w, h), d = id.data, M = rampM(n), al = new Uint8Array(w * h);
  const L = (warm || []).filter(l => l[2] > .02);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (d[i + 3] < 8) continue; al[y * w + x] = 1;
    let m0 = M[0], m1 = M[1], m2 = M[2];
    for (const [lx, , k] of L) { const side = lx < hx ? x / (w - 1) : 1 - x / (w - 1), kk = Math.min(.6, k) * (1 - .7 * side);
      m0 += (WRAMP[0] - m0) * kk; m1 += (WRAMP[1] - m1) * kk; m2 += (WRAMP[2] - m2) * kk; }
    d[i] = Math.min(255, d[i] * m0); d[i + 1] = Math.min(255, d[i + 1] * m1); d[i + 2] = Math.min(255, d[i + 2] * m2); }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (al[y * w + x]) continue;
    if ((x > 0 && al[y * w + x - 1]) || (x < w - 1 && al[y * w + x + 1]) || (y > 0 && al[(y - 1) * w + x]) || (y < h - 1 && al[(y + 1) * w + x])) {
      const i = (y * w + x) * 4; d[i] = 16; d[i + 1] = 12; d[i + 2] = 30; d[i + 3] = 255; } }
  cx.putImageData(id, 0, 0);
}
function coolTint(cx, w, h) { if (coolK <= 0) return; cx.globalCompositeOperation = 'source-atop'; cx.fillStyle = `rgba(46,62,132,${coolK.toFixed(3)})`; cx.fillRect(0, 0, w, h); cx.globalCompositeOperation = 'source-over'; }
function heroLit(cx, w, h, hx, warm) {   // warm light from nearby fires and lamps, stronger on the side facing the light; white hit flash
  coolTint(cx, w, h);
  for (const [lx, ly, k, rgb] of warm) { if (k < .02) continue;
    const gr = cx.createLinearGradient(lx < hx ? 0 : w, 0, lx < hx ? w : 0, 0);
    gr.addColorStop(0, `rgba(${rgb || '255,170,80'},${Math.min(.6, k).toFixed(3)})`); gr.addColorStop(1, `rgba(${rgb || '255,140,60'},${(Math.min(.6, k) * .3).toFixed(3)})`);
    cx.globalCompositeOperation = 'source-atop'; cx.fillStyle = gr; cx.fillRect(0, 0, w, h); }
  if (hero.flash > 0) { cx.globalCompositeOperation = 'source-atop'; cx.fillStyle = 'rgba(255,255,255,.9)'; cx.fillRect(0, 0, w, h); }
  cx.globalCompositeOperation = 'source-over';
}
function heroFlash(cx, w, h) { if (hero.flash > 0) { cx.globalCompositeOperation = 'source-atop'; cx.fillStyle = 'rgba(255,255,255,.9)'; cx.fillRect(0, 0, w, h); cx.globalCompositeOperation = 'source-over'; } }
function drawHero(sheets, a, b, t, warm) {
  const hx = Math.round(hero.x), hy = Math.round(hero.y - (hero.z || 0));
  const col = hero.dodge ? 3 : hero.moving ? 2 + (Math.floor(hero.walk) % 4) : hero.punch ? 0 : Math.floor(anim * 1.6) % 2;
  hg.clearRect(0, 0, 16, 28); hg.globalCompositeOperation = 'source-over';
  const ramp = coolK > 0 && sheets.day;                                // haven at dusk / night: the day sprite through the night ramp
  if (ramp) { hg.globalAlpha = 1; hg.drawImage(sheets.day, col * 16, hero.dir * 28, 16, 28, 0, 0, 16, 28); rampSprite(hg, 16, 28, hvN, warm, hx); heroFlash(hg, 16, 28); }
  else {
  hg.globalAlpha = 1; hg.drawImage(sheets[a], col * 16, hero.dir * 28, 16, 28, 0, 0, 16, 28);
  if (t > 0) { hg.globalAlpha = t; hg.drawImage(sheets[b], col * 16, hero.dir * 28, 16, 28, 0, 0, 16, 28); hg.globalAlpha = 1; }
  heroLit(hg, 16, 28, hx, warm); }
  const blink = hero.inv > 0 && !hero.dodge && hero.flash <= 0 && Math.floor(anim * 14) % 2 === 0;
  if (blink) g.globalAlpha = .45;
  if (!(hero.punch || hero.charge != null) || !PSHEET[a]) { pcLive = false; g.drawImage(hc, hx - 8, hy - 27); g.globalAlpha = 1; return; }
  const P = punchPose(), [dx, dy] = DIRV[hero.dir], mv = P.sh === 'm', CF = mv ? MCF : PCF, SH = mv ? MSHEET : PSHEET, cc = mv ? mc : pc, cg = mv ? mg : pg, fw = CF.w, fh = CF.h;
  if (hero.charge != null) chargeFx(P, true);
  cg.clearRect(0, 0, fw, fh); cg.globalCompositeOperation = 'source-over';
  if (ramp && SH.day) { cg.globalAlpha = 1; cg.drawImage(SH.day, P.f * fw, hero.dir * fh, fw, fh, 0, 0, fw, fh); rampSprite(cg, fw, fh, hvN, warm, hx); heroFlash(cg, fw, fh); }
  else {
  cg.globalAlpha = 1; cg.drawImage(SH[a], P.f * fw, hero.dir * fh, fw, fh, 0, 0, fw, fh);
  if (t > 0 && SH[b]) { cg.globalAlpha = t; cg.drawImage(SH[b], P.f * fw, hero.dir * fh, fw, fh, 0, 0, fw, fh); cg.globalAlpha = 1; }
  heroLit(cg, fw, fh, hx, warm); }
  pcLive = true; curSpr = [cc, CF.ox, CF.oy];
  if (P.sh === 'p' && P.f === 5 && (hero.move === 'heavy' || (hero.move === 'jab1' && PSTYLE === 2))) heavyTrail(P, dx, dy, Math.max(0, 1 - Math.max(0, P.fk - .45) * 1.8));   // v0.9 r3: UNDER the sprite, so the arm is never hidden
  g.drawImage(cc, hx - CF.ox, hy - CF.oy);
  if (hero.charge != null) chargeFx(P, false);
  else if (hero.move === 'jab1') drawSwoosh(P, hx, hy, dx, dy); else moveSwoosh(P, hx, hy, dx, dy);
  g.globalAlpha = 1;
}
// ---- three punch styles (7 Jab, 8 Smear, 9 Haymaker): the same frames, different timing and effects ----
// frames: 0 wind-up, 1 extend (the hit lands here), 2 impact hold, 3 recover, 4 big wind-up (Haymaker dips and twists further back),
// 5 hook (Haymaker's hit: the arm arcs across)
let PSTYLE = 1; const PDUR = [.24, .3, .5], PNAMES = ['Jab', 'Smear', 'Haymaker'];
const PSEQ = [[[.08, 0], [.32, 1], [.55, 2], [1, 3]],                   // Jab: a blink of wind-up, straight out
              [[.14, 0], [.36, 1], [.6, 2], [1, 3]],                    // Smear: the arc rides the extend frame
              [[.1, 0], [.38, 4], [.68, 5], [1, 3]]];                   // Haymaker: long wind-up with the bigger twist, then the hook
const lerp = (a, b, k) => a + (b - a) * k;
function punchPose() {
  const [dx, dy] = DIRV[hero.dir], mvName = hero.charge != null ? 'charge' : hero.move || 'jab1';
  let f, fk = 0, sh = 'p', live = false, pt = hero.punch;
  if (mvName === 'charge') { f = 4; }                                      // holding for the heavy: the Haymaker's big wind-up
  else if (mvName === 'jab1') { const seq = PSEQ[PSTYLE]; let i = 0; while (i < seq.length - 1 && pt >= seq[i][0]) i++;
    f = seq[i][1]; const t0 = i ? seq[i - 1][0] : 0; fk = (pt - t0) / (seq[i][0] - t0); live = f === 1 || f === 2 || f === 5; }
  else { const seq = MOVES[mvName].seq; let i = 0; while (i < seq.length - 1 && pt >= seq[i][0]) i++;
    const q = seq[i]; f = q[2]; sh = q[1]; live = !!q[3]; const t0 = i ? seq[i - 1][0] : 0; fk = (pt - t0) / (q[0] - t0); }
  const CF = sh === 'm' ? MCF : PCF, hx = Math.round(hero.x), hy = Math.round(hero.y);
  const m = CF.meta[hero.dir][f], mh = sh === 'p' && f === 5 ? PCF.meta[hero.dir][1] : m;   // the hook lands where the straight would
  const P = {pt, f, fk, sh, mv: mvName, sx: hx + m[0], sy: hy + m[1], dfx: hx + (m[4] ?? m[2]), dfy: hy + (m[5] ?? m[3]), live, bx: 0, by: 0, tx: 0, ty: 0};
  const n = Math.hypot(dx, dy * .8) || 1, reach = mvName === 'kick' ? 5 : mvName === 'heavy' ? 6 : 4;   // the blow reaches a little past the drawn knuckles
  P.fx = hx + mh[2] + dx / n * reach; P.fy = hy + mh[3] + dy * .8 / n * reach;
  P.ext = live ? 9 : (sh === 'p' && f === 3) ? 4 : 0;
  return P;
}
// =====================================================================================================================
// v0.9 · MOVES. Space / K is the attack button:
//   tap, tap, tap   -> 3-hit combo: jab (the 7/8/9 style), jab with the other hand, kick finisher (2 pips on an OPEN spirit)
//   during / just after a dodge -> dash-strike: a lunge punch that travels ~24px and hits anything along the way
//   hold >= .45s, release -> heavy haymaker: big knockback, dazes; on a GUARDED spirit it is a safe "break" (no rage)
// seq rows: [end of segment (0..1), sheet ('p' punch sheet | 'm' moves sheet), frame, live]
// =====================================================================================================================
const MOVES = {
  jab1:  {dur: () => PDUR[PSTYLE], step: 3},
  jab2:  {dur: () => .26, step: 3, seq: [[.14, 'p', 3, 0], [.6, 'm', 0, 1], [1, 'm', 1, 0]]},
  kick:  {dur: () => .44, step: 3, stepK: .55, seq: [[.32, 'm', 2, 0], [.7, 'm', 3, 1], [1, 'm', 4, 0]]},
  dash:  {dur: () => .3, step: 24, stepK: .7, seq: [[.7, 'm', 5, 1], [1, 'p', 3, 0]]},
  heavy: {dur: () => .46, step: 4, seq: [[.14, 'p', 4, 0], [.62, 'p', 5, 1], [1, 'p', 3, 0]]},
};
const COMBO = ['jab1', 'jab2', 'kick'], COMBO_WIN = .35, CHARGE_T = .45, DASH_WIN = .15;
const HEAVY = () => hero.move === 'heavy' || hero.move === 'kick' || (hero.move === 'jab1' && PSTYLE === 2);
// soft lock: a new hit turns him toward the nearest spirit in reach (8 directions), else toward the held stick
function softAim(ix, iy, reach) {
  let best = null, bd = reach;
  if (scene === 'dungeon') for (const s of spirits) { if (s.state === 'calm') continue; const d = Math.hypot(s.x - hero.x, (s.y - hero.y) * 1.2); if (d < bd) { bd = d; best = s; } }
  if (best) { const vx = best.x - hero.x, vy = best.y - hero.y, a = Math.atan2(vy, vx), o = Math.round(a / (Math.PI / 4));
    const v = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]][(o + 8) % 8]; hero.dir = DIRS[v[0] + ',' + v[1]]; return best; }
  if (ix || iy) hero.dir = DIRS[ix + ',' + iy];
  return null;
}
const moveLog = [];                                                                           // last moves thrown (QA hook)
function startMove(m, ix = 0, iy = 0) {
  moveLog.push(m); if (moveLog.length > 40) moveLog.shift();
  hero.move = m; hero.punch = .0001; hero.hitDone = false; hero.wasLive = false; hero.charge = null; hero.atkBuf = 0; hero.stepped = 0; hero.dust = false;
  hero.cp = slip.counterT > 0 ? slip.counterT : 0;
  softAim(ix, iy, m === 'dash' ? 46 : m === 'heavy' ? 36 : 30);
  if (m === 'dash') { hero.trail = []; hero.inv = Math.max(hero.inv, .16); for (let i = 0; i < 5; i++) { const [dx, dy] = DIRV[hero.dir]; puff(hero.x - dx * 4, hero.y, -dx * 30 + (Math.random() - .5) * 20, -dy * 16 - Math.random() * 6, 'rgba(206,190,150,A)', 0, 0, .4, 1); } }
  if (m === 'heavy') { shakeT = Math.max(shakeT, .05); }
}
function attackStep(rdt, dt, ix, iy) {
  const press = pTap || (keys.punch && !pWas); pWas = !!keys.punch; pTap = false;   // pTap: a tap shorter than a frame still counts
  hero.comboT = Math.max(0, hero.comboT - dt); hero.dashOk = Math.max(0, hero.dashOk - rdt); hero.atkBuf = Math.max(0, hero.atkBuf - rdt);
  if (press) { hero.held = 0; hero.atkBuf = .3; } else if (keys.punch) hero.held += dt;
  if (pending || hero.down) { hero.charge = null; return; }
  // dash-strike: a press during the dodge lunges out of it (once the hop is under way); just after it, straight away
  if (hero.dodge) { if (press) { hero.dashQ = true; hero.atkBuf = 0; }
    if (hero.dashQ && hero.dodge.t >= .14) { hero.dodge = null; hero.z = 0; hero.dashQ = false; startMove('dash', ix, iy); }
    return; }
  if (hero.dashQ) { hero.dashQ = false; startMove('dash', ix, iy); return; }
  if (press && hero.dashOk > 0 && !hero.punch) { hero.dashOk = 0; startMove('dash', ix, iy); return; }
  // charging the heavy
  if (hero.charge != null) {
    hero.charge += dt;
    if (hero.held >= CHARGE_T && !hero.charged) { hero.charged = true; chargeReady(); }
    if (!keys.punch) { const go_ = hero.charged; hero.charge = null; hero.charged = false; if (go_) startMove('heavy', ix, iy); else hero.combo = 0; }
    return; }
  if (hero.punch) {
    if (hero.hold) return;                                                                  // posed by a test hook
    const M = MOVES[hero.move], before = hero.punch;
    hero.punch += dt / M.dur();
    const sk = M.stepK || .4, k0 = Math.min(1, before / sk), k1 = Math.min(1, hero.punch / sk), [dx, dy] = DIRV[hero.dir], n = Math.hypot(dx, dy) || 1;
    if (k1 > k0) { const d_ = M.step * (k1 - k0), nx = hero.x + dx / n * d_, ny = hero.y + dy / n * d_;   // the step into each hit (the dash: the lunge itself)
      if (free(nx, ny)) { hero.x = nx; hero.y = ny; } else if (free(nx, hero.y)) hero.x = nx; else if (free(hero.x, ny)) hero.y = ny;
      if (hero.move === 'dash') hero.trail.push([hero.x, hero.y, .2]); }
    const P = punchPose();
    if (P.live) hero.wasLive = true;
    else if (hero.wasLive && !hero.hitDone && !hero.whiffed) { hero.whiffed = true; whoosh(P); }
    if (hero.punch >= 1) {
      const m = hero.move; hero.punch = 0; hero.hitDone = false; hero.cp = 0;
      if (keys.punch && hero.held > .12 && (m === 'jab1' || m === 'jab2')) { hero.charge = 0; hero.charged = false; return; }   // still holding: wind up the heavy
      if (m === 'jab1' || m === 'jab2') { hero.combo = COMBO.indexOf(m) + 1; hero.comboT = COMBO_WIN; } else { hero.combo = 0; hero.comboT = 0; }
      if (hero.atkBuf > 0 && hero.combo) { startMove(COMBO[hero.combo], ix, iy); }        // a press in the second half of the hit chains on at once
    }
    return; }
  if (hero.atkBuf > 0 && !hero.dodge) { const i = hero.comboT > 0 ? hero.combo : 0; hero.comboT = 0; startMove(COMBO[i], ix, iy); }
  else if (keys.punch && hero.held > .2 && hero.charge == null) { hero.charge = 0; hero.charged = false; }
  if (hero.comboT <= 0 && !hero.punch) hero.combo = 0;
}
function chargeReady() {                                                                   // the heavy is ready: a small flash on the fist (r2: fist-sized, never over his body)
  const P = punchPose(); fx.push({k: 'ring', x: P.dfx, y: P.dfy, r0: 1, r1: 4, t: 0, max: .18, col: '255,236,190', w: 1});
  const [dx] = DIRV[hero.dir], bx = dx || 1;                                                    // two sparks flick off the fist AWAY from his body (never across his face)
  for (const vy of [-9, 9]) fx.push({k: 'star', x: P.dfx, y: P.dfy, vx: -bx * 14, vy, t: 0, max: .18, col: '255,220,150'});
}
// charge: a warm glow building on the drawn-back fist, sparks drawn in, a little dust at his feet
function chargeFx(P, under) {                                                                    // v0.9 r2: the glow sits on the FIST only (~6px), BEHIND his hand
  const k = Math.min(1, hero.held / CHARGE_T), x = P.dfx, y = P.dfy;                                 // (drawn before the sprite, so his body and arm stay clean)
  if (under) { if (Math.random() < .25 * k) puff(hero.x + (Math.random() - .5) * 10, hero.y, (Math.random() - .5) * 18, -Math.random() * 4, 'rgba(206,190,150,A)', 0, 0, .4, 1);
    stepGlow(x, y, 3, 3, hero.charged ? '255,214,140' : '255,180,110', .35 + .35 * k + (hero.charged && Math.sin(anim * 30) > 0 ? .2 : 0));
    const t = anim * 9; g.fillStyle = hero.charged ? '#fff6dc' : '#ffd8a0';                           // sparks drawn in toward the fist, also behind him
    for (let i = 0; i < 3; i++) { const a = t + i * 2.1, r = 5 - 3 * ((anim * 3 + i / 3) % 1); g.fillRect(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r * .7), 1, 1); }
    return; }
  if (hero.charged && Math.sin(anim * 30) > 0) { g.fillStyle = '#fff6dc'; g.fillRect(Math.round(x), Math.round(y) - 1, 1, 1); }   // ready: a glint ON the knuckles
}
// a miss: a quick pale arc of air where the blow went
function whoosh(P) {
  const [dx, dy] = DIRV[hero.dir], big = hero.move === 'kick' || hero.move === 'heavy';
  fx.push({k: 'arc', x: P.sx, y: P.sy, ex: P.fx, ey: P.fy, t: 0, max: big ? .2 : .14, s: (hero.move === 'jab2' ? -1 : 1) * (dy < 0 ? -1 : 1), big});
}
// the new moves' own effects (jab 1 keeps the 7/8/9 style effects)
function moveSwoosh(P, hx, hy, dx, dy) {
  g.save();
  if (dy < 0) { g.beginPath(); g.rect(hx - 60, hy - 70, 120, 100); g.rect(hx - 8, hy - 29, 16, 17); g.clip('evenodd'); }   // facing away: nothing crosses his head
  const k = P.live ? Math.max(0, 1 - P.fk * .9) : 0, mv = P.mv;
  if (mv === 'jab2' && k > 0) {                                                                 // two short speed ticks, like the jab
    if (dx === 0) impact(P, dy, k);
    else { g.fillStyle = `rgba(255,240,206,${(.9 * k).toFixed(2)})`;                             // r2: toward / away from camera the ticks would ring the fist in white
    const ux = dx || (dy > 0 ? .3 : .2), uy = dy * (dx ? .35 : 1), m = Math.hypot(ux, uy), vx = ux / m, vy = uy / m;
    for (const s of [-1, 1]) g.fillRect(Math.round(P.dfx - vx * 4 - vy * s * 3), Math.round(P.dfy - vy * 4 + vx * s * 3), 2, 1); } }
  if (mv === 'kick' && k > 0) kickWhoosh(P, dx, dy, k);                                         // v0.9 r2: from the boot, along the kick
  if (mv === 'dash' && P.live) {                                                               // speed smear: long streaks streaming back from him
    const n = Math.hypot(dx, dy) || 1, vx = dx / n, vy = dy / n, a = 1 - P.fk * .6;
    for (let i = 0; i < 5; i++) { const o = (i - 2) * 3, L = 10 + ((i * 7) % 5) * 3, ox = hx - vy * o, oy = hy - 12 + vx * o * .8;
      for (let q = 6; q < 6 + L; q++) { g.fillStyle = `rgba(255,236,200,${(a * (1 - (q - 6) / L) * .8).toFixed(2)})`; g.fillRect(Math.round(ox - vx * q), Math.round(oy - vy * q * .8), 1, 1); } }
    if (dx === 0) impact(P, dy, a); }
  if (mv === 'heavy') {
    if (P.f === 5 && dx === 0) impact(P, dy, Math.max(0, 1 - Math.max(0, P.fk - .45) * 1.8));   // (the trail itself is drawn under the sprite: heavyTrail)
    if (P.f === 5 && !hero.dust) { hero.dust = true; for (let i = 0; i < 8; i++) puff(hero.x - dx * 4 + (Math.random() - .5) * 8, hero.y, -dx * 26 + (Math.random() - .5) * 24, -Math.random() * 8, 'rgba(214,186,140,A)', 0, 0, .5, 1); } }
  g.restore();
}
// v0.9 r2 kick whoosh: starts AT the boot and sweeps on in the kick's direction, 2px wide at the boot tapering to 1px,
// with a slight curl to the open side (a warm leading edge, pale core), so it reads as the foot's own path, not a loose ribbon
function kickWhoosh(P, dx, dy, a) {
  if (a <= .02) return;
  const n = Math.hypot(dx, dy * .8) || 1, vx = dx / n, vy = dy * .8 / n, side = dy === 0 ? 1 : dx === 0 ? 1 : -1, px = -vy * side, py = vx * side, L = 11, seen = new Set();
  for (let q = 1; q <= L; q++) { const k = q / L, bend = Math.sin(k * Math.PI * .8) * 1.6, wdt = k < .5 ? 2 : 1, al = a * (1 - k * .75);
    for (let w = 0; w < wdt; w++) { const x = Math.round(P.dfx + vx * q + px * (bend + w)), y = Math.round(P.dfy + vy * q + py * (bend + w)), key = x * 999 + y;
      if (seen.has(key)) continue; seen.add(key);
      g.fillStyle = w === 0 ? `rgba(255,236,196,${al.toFixed(2)})` : `rgba(214,138,72,${(al * .9).toFixed(2)})`; g.fillRect(x, y, 1, 1); } }
}
// Smear: a fat crescent in warm off-white swept around the shoulder and ending at the fist, for a couple of frames
function smear(P, dx, dy, a) {
  if (a <= .02) return;
  const cx = dx === 0 ? hero.x + 1 : P.sx, cy = dx === 0 ? hero.y - 10 : P.sy;
  const r = Math.max(7, Math.hypot(P.dfx - cx, P.dfy - cy)), th = Math.atan2(P.dfy - cy, P.dfx - cx);
  const [ux, uy] = dy === 0 ? [0, 1] : dx === 0 ? [1, 0] : [0, 1];                                 // sweep on the open side (below / to his right)
  const s = Math.cos(th + 1) * ux + Math.sin(th + 1) * uy > Math.cos(th - 1) * ux + Math.sin(th - 1) * uy ? 1 : -1;
  const n = Math.ceil(r * 2.2), seen = new Set();
  for (let i = 0; i <= n; i++) { const k = i / n, an = th + s * (1 - k) * 1.9, wdt = 1 + Math.round(k * 2.2);
    for (let q = 0; q < wdt; q++) { const rr = r + 1 - q, x = Math.round(cx + Math.cos(an) * rr), y = Math.round(cy + Math.sin(an) * rr), key = x * 999 + y;
      if (seen.has(key)) continue; seen.add(key);
      g.fillStyle = q === 0 ? `rgba(214,138,72,${(a * .9).toFixed(2)})` : `rgba(255,232,186,${a.toFixed(2)})`; g.fillRect(x, y, 1, 1); } }
}
// v0.9 r3 heavy release: a tapered warm streak trailing BEHIND the fist (back along the punch, 3px at the knuckles -> 1px),
// drawn under the sprite so his sleeve and fist always sit on top of it; two thin speed lines either side of the arm
function heavyTrail(P, dx, dy, a) {
  if (a <= .02 || dx === 0) return;                                                              // toward / away from camera: impact ticks instead
  const n = Math.hypot(dx, dy * .8) || 1, vx = dx / n, vy = dy * .8 / n, px = -vy, py = vx, L = 13, seen = new Set();
  for (let q = 2; q <= L; q++) { const k = q / L, wdt = k < .35 ? 3 : k < .7 ? 2 : 1, al = a * (1 - k * .8);
    for (let w = 0; w < wdt; w++) { const o = w - (wdt - 1) / 2, x = Math.round(P.dfx - vx * q + px * o), y = Math.round(P.dfy - vy * q + py * o), key = x * 999 + y;
      if (seen.has(key)) continue; seen.add(key);
      g.fillStyle = Math.abs(o) < .6 ? `rgba(255,236,196,${al.toFixed(2)})` : `rgba(214,138,72,${(al * .9).toFixed(2)})`; g.fillRect(x, y, 1, 1); } }
  g.fillStyle = `rgba(255,232,186,${(a * .8).toFixed(2)})`;
  for (const o of [-4, 4]) for (let q = 4; q < 10; q++) g.fillRect(Math.round(P.dfx - vx * q + px * o), Math.round(P.dfy - vy * q + py * o), 1, 1);
}
// impact ticks around the fist for punches toward / away from the camera, where a straight line can't show the motion
function impact(P, dy, k) { if (k <= 0) return;
  g.fillStyle = `rgba(255,236,196,${(.95 * k).toFixed(2)})`; const ox = P.dfx, oy = P.dfy + (dy > 0 ? 0 : -1);
  for (const [a, b] of [[1, -1], [1, 1], [-.4, dy]]) { g.fillRect(Math.round(ox + a * 5), oy + b * 5, 1, 1); g.fillRect(Math.round(ox + a * 6), oy + b * 6, 1, 1); }   // ticks on the open side only, never across his face
  g.fillRect(ox + 6, oy, 2, 1); }
function drawSwoosh(P, hx, hy, dx, dy) {
  const f = P.f, k = f === 1 ? 1 : f === 2 ? Math.max(0, 1 - P.fk * 1.4) : f === 5 ? Math.max(0, 1 - Math.max(0, P.fk - .45) * 1.8) : 0;   // full on the hit, fading through the hold
  if (k <= 0 && f !== 0) return;
  g.save();
  if (dy < 0) { g.beginPath(); g.rect(hx - 60, hy - 70, 120, 100); g.rect(hx - 8, hy - 29, 16, 17); g.clip('evenodd'); }   // facing away: no effect ever crosses his head
  swooshFx(P, f, k, dx, dy); g.restore();
}
function swooshFx(P, f, k, dx, dy) {
  if (k > 0 && dx === 0 && PSTYLE !== 1) impact(P, dy, k);
  if (PSTYLE === 0) { if (k > 0) { g.fillStyle = `rgba(255,240,206,${(.9 * k).toFixed(2)})`;   // two short speed ticks
      const ux = dx || (dy > 0 ? .3 : .2), uy = dy * (dx ? .35 : 1), m = Math.hypot(ux, uy), vx = ux / m, vy = uy / m;
      for (const s of [-1, 1]) g.fillRect(Math.round(P.dfx - vx * 4 - vy * s * 3), Math.round(P.dfy - vy * 4 + vx * s * 3), 2, 1); } }
  else if (PSTYLE === 1) smear(P, dx, dy, k);
  else if (f === 5) { /* Haymaker release: heavyTrail, drawn under the sprite in drawHero */ }
  else { if (k > 0) {                                                                            // (straight frames) heavy speed lines behind the fist
      const r = Math.hypot(P.dfx - P.sx, P.dfy - P.sy) || 1, vx = (P.dfx - P.sx) / r, vy = (P.dfy - P.sy) / r;
      g.fillStyle = `rgba(255,232,186,${(.85 * k).toFixed(2)})`;
      for (const o of [-4, 4]) for (let q = 3; q < 9; q++) g.fillRect(Math.round(P.dfx - vx * q - vy * o), Math.round(P.dfy - vy * q + vx * o), 1, 1); } }
  if (PSTYLE === 2) {                                                                             // Haymaker: dust from the planted foot
    if ((f === 1 || f === 5) && !hero.dust) { hero.dust = true; for (let i = 0; i < 6; i++) puff(hero.x - dx * 4 + (Math.random() - .5) * 6, hero.y, -dx * 20 + (Math.random() - .5) * 20, -Math.random() * 8, 'rgba(214,186,140,A)'); }
    if (f === 0) hero.dust = false; }
}
// ---- a living yard: chickens, the dog, a breakable crate, particles ----
const LV = A.live, LIVEIMG = {chicken: {}, dog: {}, crate: {}};
const chickens = LV.spawn.chickens.map(([x, y, hen, flip], i) => ({x, y, hx: x, hy: y, hen: hen === 'b' ? 1 : 0, face: flip ? -1 : 1, st: 'idle', t: Math.random() * 2, tx: x, ty: y, peck: 0, z: 0, vz: 0, vx: 0, vy: 0, spin: 0, bob: Math.random() * 6}));
const DG = LV.spawn.dog; const dogS = {x: DG[0], y: DG[1], face: DG[3] ? -1 : 1, sit: 0, wag: 0, wt: 0};
const crate = {x: LV.crate[0], y: LV.crate[1], hp: 3, shake: 0, broken: false};
const parts = []; let shakeT = 0;
function puff(x, y, vx, vy, col, z = 0, vz = 0, life = .5, sz = 1) { parts.push({x, y, z, vx, vy, vz, life, max: life, col, sz}); }
function feather(x, y, hen, z) { parts.push({x, y, z, vx: (Math.random() - .5) * 30, vy: (Math.random() - .5) * 10, vz: 40 + Math.random() * 30, life: 1.8, max: 1.8, col: hen ? 'rgba(208,154,90,A)' : 'rgba(255,250,238,A)', sz: 1, fe: Math.random() * 6 }); }
function liveBlock(px, py) { if (scene === 'haven') return havenBlock(px, py); return scene === 'out' && (granBlock(px, py) || !crate.broken && px > crate.x - 8 && px < crate.x + 7 && py > crate.y - 6 && py < crate.y + 2); }
const cfree = (x, y) => x > 6 && x < 474 && y > 10 && y < 296 && !A.out[LOOK].block.some(p => inPoly(x, y, p) || inPoly(x - 3, y, p) || inPoly(x + 3, y, p)) && !liveBlock(x, y);
// a landing spot near (x, y) that is walkable and clear of the other hens, the dog, the crate, the hero and anything solid
function landSpot(c, x, y) {
  const T = 2 * c.vz / 460, path = (px, py) => [.3, .5, .7, .9].every(k => { const e = 1 - (1 - k) * (1 - k), t = k * T, z = Math.max(0, c.vz * t - 230 * t * t),
      qx = c.x + (px - c.x) * e, qy = c.y + (py - c.y) * e - z;                                    // where the hen is drawn mid-air: keep it off the other hens
    return chickens.every(o => o === c || Math.hypot(o.x - qx, (o.y - 6) - (qy - 6)) > 15); });
  const ok = (px, py) => [[0, 0], [-10, 0], [10, 0], [0, 4], [0, 9], [-8, 6], [8, 6], [0, -6], [-8, -4], [8, -4]].every(([u, v]) => cfree(px + u, py + v)) && path(px, py) && !A.out[LOOK].occl.some(([, , w, h, ox, oy]) => px + 9 > ox && px - 9 < ox + w && py + 3 > oy && py - 14 < oy + h) &&   // not tucked behind or into a bush, post or wall
   
    chickens.every(o => o === c || Math.hypot(o.x - px, o.y - py) > 18 && (o.st !== 'fly' || Math.hypot(o.lx - px, o.ly - py) > 18) && (o.st !== 'walk' && o.st !== 'flee' || Math.hypot(o.tx - px, o.ty - py) > 18)) &&
    Math.hypot(dogS.x - px, dogS.y - py) > 22 && Math.hypot(crate.x - px, crate.y - py) > 16 && Math.hypot(hero.x - px, hero.y - py) > 12;
  for (let r = 0; r <= 60; r += 4) for (let i = 0; i < (r ? 16 : 1); i++) { const a = i / 16 * Math.PI * 2, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * .6; if (ok(px, py)) return [px, py]; }
  return [c.x, c.y];
}
function liveStep(dt) {
  // punch contact: once per punch, at the live frames
  if (hero.punch && !hero.hitDone && scene === 'out') { const P = punchPose();
    if (P.live && Math.hypot(gran.x - P.fx, (gran.y - 12) - P.fy) < 16) { hero.hitDone = true; gran.bang = 1.1; gran.hop = .15; }   // v0.10.4: never her
    if (P.live && !hero.hitDone) {
      let c = null, cd = 11;                                                     // nearest chicken in reach: one punch, one hen
      for (const k of chickens) { const d = Math.hypot(k.x - P.fx, (k.y - 5) - P.fy); if (k.z === 0 && k.st !== 'fly' && d < cd) { c = k; cd = d; } }
      if (c) {
        const [dx, dy] = DIRV[hero.dir], pow = HEAVY() ? 1.4 : 1;
        c.st = 'fly'; c.vz = (125 + Math.random() * 20) * pow; c.z = .1; c.spin = (dx || 1); c.ft = 0; c.face = dx ? -dx : c.face;
        const T = 2 * c.vz / 460 * 1.15, [lx, ly] = landSpot(c, c.x + (dx * 68 + (Math.random() - .5) * 20) * pow * T, c.y + (dy * 48 + (Math.random() - .5) * 14) * pow * T);
        c.x0 = c.x; c.y0 = c.y; c.lx = lx; c.ly = ly; c.T = T;
        for (let i = 0; i < 3; i++) feather(c.x + (Math.random() - .5) * 6, c.y, c.hen, 6 + i * 2);
        for (let i = 0; i < 7; i++) puff(c.x, c.y - 5, (Math.random() - .5) * 50, (Math.random() - .5) * 30, c.hen ? 'rgba(200,120,70,A)' : 'rgba(255,250,240,A)', 0, 0, .9, 1);
        hero.hitDone = true; shakeT = HEAVY() ? .12 : .05; }
      if (!hero.hitDone && !crate.broken && crate.hp > 0 && Math.hypot(crate.x - P.fx, (crate.y - 6) - P.fy) < 13) {
        crate.hp = hero.move === 'heavy' ? 0 : crate.hp - 1; crate.shake = .22; hero.hitDone = true; shakeT = HEAVY() ? .15 : .08;
        for (let i = 0; i < 5; i++) puff(crate.x + (Math.random() - .5) * 10, crate.y - 6 - Math.random() * 6, (Math.random() - .5) * 60, -Math.random() * 30, 'rgba(200,140,80,A)', 0, 0, .5, 1);
        if (crate.hp <= 0) { crate.cave = hero.move === 'heavy' ? .12 : .45; shakeT = .2; } }                // 3rd hit: it caves in, then falls apart
      if (!hero.hitDone && Math.hypot(dogS.x - P.fx, (dogS.y - 5) - P.fy) < 14) { hero.hitDone = true; dogS.sit = 1; dogS.wt = 1.2; }   // the dog just thinks it's a game: no hit
    } }
  if (crate.cave > 0) { crate.cave -= dt; if (crate.cave <= 0) { crate.broken = true;
      for (let i = 0; i < 18; i++) puff(crate.x + (Math.random() - .5) * 12, crate.y - 4, (Math.random() - .5) * 110, (Math.random() - .5) * 50, i % 3 ? 'rgba(176,122,70,A)' : 'rgba(110,70,38,A)', 2, 40 + Math.random() * 70, 1 + Math.random() * .6, 2); } }
  for (const c of chickens) {
    c.bob += dt * 10;
    if (c.st === 'fly') {
      c.vz -= 460 * dt; c.z += c.vz * dt; c.ft += dt; const k = Math.min(1, c.ft / c.T), e = 1 - (1 - k) * (1 - k);   // flies to a landing spot picked clear of others
      c.x = c.x0 + (c.lx - c.x0) * e; c.y = c.y0 + (c.ly - c.y0) * e;
      if (c.z <= 0) { if (c.vz < -60) { c.vz = -c.vz * .3; c.z = .1; puff(c.x, c.y, 0, 0, 'rgba(214,186,140,A)', 0, 0, .4, 2); } else { c.z = 0; c.x = c.lx; c.y = c.ly; c.st = 'dazed'; c.t = 2.2; c.vx = c.vy = 0; } }
      continue; }
    if (c.st === 'dazed') { c.t -= dt; if (c.t <= 0) { c.st = 'walk'; c.tx = c.hx + (Math.random() - .5) * 50; c.ty = c.hy + (Math.random() - .5) * 26; } continue; }
    const hd = Math.hypot(hero.x - c.x, hero.y - c.y);
    if (hd < 20 && hero.moving && c.st !== 'flee') { c.st = 'flee'; const a = Math.atan2(c.y - hero.y, c.x - hero.x); c.tx = c.x + Math.cos(a) * 30; c.ty = c.y + Math.sin(a) * 18; }
    if (c.st === 'idle') { c.t -= dt; c.peck = Math.max(0, c.peck - dt); if (Math.random() < dt * .7) c.peck = .35;
      if (c.t <= 0) { c.st = 'walk'; c.tx = c.hx + (Math.random() - .5) * 60; c.ty = c.hy + (Math.random() - .5) * 30; } }
    if (c.st === 'walk' || c.st === 'flee') { const sp = c.st === 'flee' ? 38 : 13, ddx = c.tx - c.x, ddy = c.ty - c.y, d = Math.hypot(ddx, ddy);
      if (d < 1.5) { c.st = 'idle'; c.t = 1 + Math.random() * 3; } else { const nx = c.x + ddx / d * sp * dt, ny = c.y + ddy / d * sp * dt;
        if (Math.abs(ddx) > .3) c.face = ddx > 0 ? 1 : -1;
        const crowd = chickens.some(o => o !== c && Math.hypot(o.x - nx, o.y - ny) < 13 && Math.hypot(o.x - nx, o.y - ny) < Math.hypot(o.x - c.x, o.y - c.y));   // never walk into another hen
        if (cfree(nx, ny) && !crowd) { c.x = nx; c.y = ny; } else { c.st = 'idle'; c.t = .5 + Math.random(); } } }
  }
  // dog: lies in the shade, sits up and wags when he comes near
  const dd = Math.hypot(hero.x - dogS.x, hero.y - dogS.y); dogS.wt -= dt;
  if (dd < 46) { dogS.sit = 1; dogS.wt = 1.5; } else if (dogS.wt <= 0) dogS.sit = 0;
  dogS.wag += dt * (dogS.sit ? 9 : 1.2);
  crate.shake = Math.max(0, crate.shake - dt);
}
function partsStep(dt, rdt = dt) {
  shakeT = Math.max(0, shakeT - dt); flashT = Math.max(0, flashT - dt); hudPulse = Math.max(0, hudPulse - dt);
  if (sayT > 0) { sayT -= rdt; if (sayT <= 0) sayEl.classList.remove('on'); }
  for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.life -= dt; if (p.life <= 0) { parts.splice(i, 1); continue; }
    p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .92; p.vy *= .92; if (p.fe !== undefined) { p.fe += dt * 7; p.vz = Math.max(p.vz - 220 * dt, -9); p.z = Math.max(0, p.z + p.vz * dt); p.x += Math.sin(p.fe) * 10 * dt; continue; }
    if (p.vz || p.z) { p.vz -= 220 * dt; p.z = Math.max(0, p.z + p.vz * dt); if (p.z === 0) { p.vz = 0; p.vx *= .6; p.vy *= .6; } } }
}
function spr(kind, frame, x, y, flip, a, b, t, rot = 0, sy = 1, piv = 0) {
  const W_ = LV[kind + 'W'], H_ = LV[kind + 'H'], im = LIVEIMG[kind];
  g.save(); g.translate(Math.round(x), Math.round(y)); if (rot) g.rotate(rot); if (flip) g.scale(-1, 1); if (sy !== 1) g.scale(1, sy);
  layer(im, a, b, t, I => g.drawImage(I, frame * W_, 0, W_, H_, -W_ / 2, -H_ + 2 + piv, W_, H_)); g.restore();
}
// dazed: a ring of three little stars circling over its head (back half drawn dimmer)
function dizzy(x, y, tl) {
  const al = Math.min(1, tl / .4);
  g.strokeStyle = `rgba(255,236,160,${(.35 * al).toFixed(2)})`; g.lineWidth = 1; g.beginPath(); g.ellipse(Math.round(x) + .5, Math.round(y) + .5, 7, 2.5, 0, 0, 7); g.stroke();
  for (let i = 0; i < 3; i++) { const an = anim * 5 + i * Math.PI * 2 / 3, sx = Math.round(x + Math.cos(an) * 7), sy = Math.round(y + Math.sin(an) * 2.5), front = Math.sin(an) > 0;
    const k = al * (front ? 1 : .6);
    g.fillStyle = `rgba(58,32,22,${(.85 * k).toFixed(2)})`; g.fillRect(sx - 2, sy - 1, 5, 3); g.fillRect(sx - 1, sy - 2, 3, 5);
    g.fillStyle = `rgba(255,${i % 2 ? 214 : 240},${i % 2 ? 90 : 150},${k.toFixed(2)})`; g.fillRect(sx - 1, sy, 3, 1); g.fillRect(sx, sy - 1, 1, 3);
    if (front) { g.fillStyle = `rgba(255,255,240,${k.toFixed(2)})`; g.fillRect(sx, sy, 1, 1); } }
}
function liveItems() {
  const out = [];
  for (const c of chickens) out.push({y: c.y, d: (a, b, t) => {
    const sh = c.z > 0 ? Math.max(.4, 1 - c.z / 34) : 1;                          // ground shadow: stays on the ground, shrinks as it rises
    g.fillStyle = `rgba(52,28,44,${(c.z > 0 ? .3 + .25 * sh : .38).toFixed(2)})`; g.beginPath(); g.ellipse(Math.round(c.x), Math.round(c.y) + 1, Math.max(2, Math.round(5 * sh)), Math.max(1, Math.round(2 * sh)), 0, 0, 7); g.fill();
    const walking = c.st === 'walk' || c.st === 'flee', fr = c.hen * 2 + (c.st === 'idle' && c.peck > 0 ? 1 : 0);
    const by = walking ? -Math.abs(Math.round(Math.sin(c.bob) * 1)) : 0;
    if (c.st === 'fly') spr('chicken', 4 + c.hen, c.x, c.y - c.z, c.face < 0, a, b, t);   // knocked onto its back (frame turned 90 degrees, rim lit on top)
    else if (c.st === 'dazed') { const sq = c.t > 2 ? .7 : 1;                 // squash on landing, then sits flat and dazed
      spr('chicken', 6 + c.hen, c.x, c.y, c.face < 0, a, b, t, 0, sq);
      dizzy(c.x + (c.face < 0 ? -2 : 2), c.y - 10, c.t); }
    else spr('chicken', fr, c.x, c.y + by, c.face < 0, a, b, t); }});
  out.push({y: dogS.y, d: (a, b, t) => { const fr = (dogS.sit ? 2 : 0) + (Math.sin(dogS.wag) > 0 ? 1 : 0); spr('dog', fr, dogS.x + (dogS.face < 0 ? -2 : 2), dogS.y, dogS.face < 0, a, b, t); }});
  out.push({y: crate.y, d: (a, b, t) => {                                   // frames: intact, hit 1, hit 2, caved in (hit 3), broken; cast shadow baked in
    const fr = crate.broken ? 4 : 3 - crate.hp, jx = crate.shake > 0 ? Math.round(Math.sin(crate.shake * 90) * 1.5) : 0; spr('crate', fr, crate.x + jx, crate.y, false, a, b, t, 0, 1, 2); }});
  return out;
}
// =====================================================================================================================
// v0.10.4 · THE GRANDMOTHER: the ranch is hers. She is out in the yard in both settings (1 dry, 2 green), never inside:
// she walks between her jobs (sweeping in front of the porch, watering and hoeing the garden patch, scattering feed for
// the hens), works each one a few seconds, then moves on. She finds her way round anything solid on a 4 px grid (A*),
// waits for the boy, the hens and the dog rather than walking through them, and is depth-sorted with the other actors.
// At night she goes and stands by the fire. Enter near her: one short line. A swing near her hurts nobody.
// Sheet (gran.py): rows 0..7 = his 8 directions (cols 0-1 idle, 2-5 walk); rows 8.. = the work loops, facing right.
// =====================================================================================================================
const GR = A.gran, GRIMG = {};
// ---- her lines (PLACEHOLDER: mood only, edit freely; no names) ----
const GRAN_LINES = [
  'Mind my hens. They lay your breakfast.',
  'Wipe your boots before you go in, love.',
  "Supper's at dusk. Don't make me holler.",
];
const GRAN_SPOTS = [                                   // feet position, facing (1 right, -1 left), job (a work row), seconds
  {job: 'sweep', x: 160, y: 140, face: 1, drift: 5},   // along the porch front, well left of the steps (the door and the boy's start stay clear)
  {job: 'water', x: 262, y: 240, face: 1},             // the near end of the garden patch
  {job: 'hoe', x: 352, y: 246, face: -1},              // the far end of the garden patch
  {job: 'feed', x: 296, y: 176, face: -1}];            // by the hens
const GRAN_NIGHT = {x: 244, y: 178, face: -1};         // by the fire, facing it
const GRAN_RATE = {sweep: 5, water: 3, hoe: 4, feed: 3.5};
const gran = {x: 160, y: 140, hx: 160, dir: 0, walk: 0, st: 'work', spot: 0, t: 0, dur: 6, path: [], face: 1, line: 0, bang: 0, hop: 0, wait: 0, f: 0, ff: -1, night: false};
const GN = {cs: 4, w: 120, h: 75, walk: {}, bb: {}};
function granOk(x, y) {                                // her feet fit here (the same five points the boy's feet use, a touch wider)
  if (x < 8 || x > 472 || y < 12 || y > 292) return false;
  const B = A.out[LOOK].block, BB = GN.bb[LOOK] || (GN.bb[LOOK] = B.map(p => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [u, v] of p) { a = Math.min(a, u); b = Math.min(b, v); c = Math.max(c, u); d = Math.max(d, v); } return [a, b, c, d]; }));
  for (const [px, py] of [[x - 6, y], [x + 6, y], [x - 6, y - 2], [x + 6, y - 2], [x, y], [x, y + 2]])
    for (let i = 0; i < B.length; i++) { const q = BB[i]; if (px >= q[0] && px <= q[2] && py >= q[1] && py <= q[3] && inPoly(px, py, B[i])) return false; }
  if (Math.abs(x - crate.x) < 15 && y > crate.y - 8 && y < crate.y + 7) return false;
  return true;
}
let GN_LOOSE = false;                                  // the strict grid keeps 2 px of air round everything; the loose one is the fallback
function granGrid() { const key = LOOK + (GN_LOOSE ? 'L' : ''); if (GN.walk[key]) return GN.walk[key];
  const W_ = GN.w, gr = new Uint8Array(W_ * GN.h), pad = GN_LOOSE ? [[2, 2]] : [[2, 2], [0, 2], [4, 2], [2, 0], [2, 4]];
  for (let j = 0; j < GN.h; j++) for (let i = 0; i < W_; i++) gr[j * W_ + i] = pad.every(([u, v]) => granOk(i * 4 + u, j * 4 + v)) ? 1 : 0;
  return GN.walk[key] = gr; }
const gcell = (x, y) => [Math.max(0, Math.min(GN.w - 1, Math.floor(x / 4))), Math.max(0, Math.min(GN.h - 1, Math.floor(y / 4)))];
function granSight(x0, y0, x1, y1) { const gr = granGrid(), n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 2);
  for (let i = 1; i < n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n, [cx_, cy_] = gcell(x, y); if (!gr[cy_ * GN.w + cx_] || !granOk(x, y)) return false; } return true; }
function granPath(tx, ty) {                            // A* over the 4 px grid, 8 ways (no corner cutting), then pulled straight
  const gr = granGrid(), W_ = GN.w, [sx, sy] = gcell(gran.x, gran.y), [ex, ey] = gcell(tx, ty), S_ = sy * W_ + sx, E = ey * W_ + ex;
  const G = new Float32Array(W_ * GN.h).fill(1e9), from = new Int32Array(W_ * GN.h).fill(-1), shut = new Uint8Array(W_ * GN.h), heap = [];
  const hh = i => { const dx = Math.abs(i % W_ - ex), dy = Math.abs((i / W_ | 0) - ey); return Math.max(dx, dy) + .414 * Math.min(dx, dy); };
  const push = (i, f) => { heap.push([f, i]); let k = heap.length - 1; while (k) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let k = 0; for (;;) { const l = 2 * k + 1, r = l + 1; let m = k;
    if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === k) break; [heap[m], heap[k]] = [heap[k], heap[m]]; k = m; } } return top; };
  G[S_] = 0; push(S_, hh(S_)); let found = false;
  while (heap.length) { const [, i] = pop(); if (shut[i]) continue; shut[i] = 1; if (i === E) { found = true; break; }
    const x = i % W_, y = i / W_ | 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W_ || ny >= GN.h) continue; const j = ny * W_ + nx; if (!gr[j] && j !== E) continue;
      if (dx && dy && (!gr[y * W_ + nx] || !gr[ny * W_ + x])) continue;
      const c = G[i] + (dx && dy ? 1.414 : 1); if (c < G[j]) { G[j] = c; from[j] = i; push(j, c + hh(j)); } } }
  if (!found) return null;
  const pts = []; for (let i = E; i !== -1 && i !== S_; i = from[i]) pts.push([(i % W_) * 4 + 2, (i / W_ | 0) * 4 + 2]);
  pts.reverse(); if (pts.length) pts[pts.length - 1] = [tx, ty]; else pts.push([tx, ty]);
  const out = []; let cx_ = gran.x, cy_ = gran.y, k = 0;
  while (k < pts.length) { let far = k; for (let m = pts.length - 1; m > k; m--) if (granSight(cx_, cy_, pts[m][0], pts[m][1])) { far = m; break; }
    out.push(pts[far]); [cx_, cy_] = pts[far]; k = far + 1; }
  return out;
}
function granGo(t) { let P = granPath(t.x, t.y); if (!P) { GN_LOOSE = true; P = granPath(t.x, t.y); GN_LOOSE = false; } if (!P) { gran.st = 'work'; gran.t = 0; gran.dur = 2; return; } gran.path = P; gran.goal = t; gran.st = 'go'; gran.wait = 0; }   // no way through: stay put a moment, then try another job
function granNext() { let i; do i = Math.floor(Math.random() * GRAN_SPOTS.length); while (i === gran.spot && GRAN_SPOTS.length > 1); gran.spot = i; granGo(GRAN_SPOTS[i]); }
const dir8 = (dx, dy) => { const m = Math.hypot(dx, dy) || 1, ix = Math.abs(dx) / m > .38 ? Math.sign(dx) : 0, iy = Math.abs(dy) / m > .38 ? Math.sign(dy) : 0; return DIRS[ix + ',' + iy] ?? 0; };
function granNear() { if (scene !== 'out' || pending) return false; return Math.hypot(hero.x - gran.x, (hero.y - gran.y) * 1.25) < 24; }
function granPrompt() { if (talk.on || !granNear() || doorAt()) return null; return {badge: [gran.x, gran.y - 32], label: 'to talk', always: true}; }
const granIn = (px, py) => px > gran.x - 5 && px < gran.x + 5 && py > gran.y - 4 && py < gran.y + 2;
function granBlock(px, py) { if (granIn(hero.x, hero.y)) return false; return granIn(px, py); }   // never trap him: if they overlap, he can always walk out
function granStep(dt, rdt) {
  const [a_, b_, t_] = mixAt(hour), n = NIGHTNESS[a_] * (1 - t_) + NIGHTNESS[b_] * t_;
  gran.bang = Math.max(0, gran.bang - dt); gran.hop = Math.max(0, gran.hop - dt);
  // Enter: talk to her (a door under his feet wins)
  if (((keys.a && !aWas) || aTap) && !pending && !doorAt()) {
    if (talk.on && talk.who === 'gran') talkClose();
    else if (granNear()) { talkOpen(GRAN_LINES[gran.line++ % GRAN_LINES.length], 'gran'); gran.hop = .15; } }
  if (talk.on && talk.who === 'gran') { talk.t += rdt; const k = Math.min(talk.text.length, Math.floor(talk.t * 42)); if (talkLine.textContent.length !== k) talkLine.textContent = talk.text.slice(0, k);
    if (Math.hypot(hero.x - gran.x, hero.y - gran.y) > 46) talkClose(); }
  const chatting = talk.on && talk.who === 'gran';
  if (chatting || gran.bang > 0) { gran.dir = dir8(hero.x - gran.x, hero.y - gran.y); gran.moving = false; gran.facing = true; return; }   // she stops and looks at him
  gran.facing = false;
  // night: to the fire; morning: back to work
  if (n > .55 && !gran.night) { gran.night = true; granGo(GRAN_NIGHT); }
  else if (n < .45 && gran.night) { gran.night = false; granNext(); }
  gran.t += dt; gran.moving = false;
  if (gran.st === 'go') {
    const p = gran.path[0]; if (!p) { gran.st = gran.night ? 'rest' : 'work'; gran.t = 0; gran.dur = 5 + Math.random() * 4; gran.hx = gran.x; return; }
    const dx = p[0] - gran.x, dy = p[1] - gran.y, d = Math.hypot(dx, dy), sp = 17 * dt;
    if (d < .8) { gran.x = p[0]; gran.y = p[1]; gran.path.shift(); return; }
    const nx = gran.x + dx / d * Math.min(sp, d), ny = gran.y + dy / d * Math.min(sp, d);
    const inWay = Math.hypot(hero.x - nx, hero.y - ny) < 13 && Math.hypot(hero.x - nx, hero.y - ny) < Math.hypot(hero.x - gran.x, hero.y - gran.y)
      || (gran.wait < 1.5 && chickens.some(c => c.z === 0 && Math.hypot(c.x - nx, c.y - ny) < 8 && Math.hypot(c.x - nx, c.y - ny) < Math.hypot(c.x - gran.x, c.y - gran.y)))
      || Math.hypot(dogS.x - nx, dogS.y - ny) < 12;
    gran.dir = dir8(dx, dy);
    if (inWay) { gran.wait += dt; if (gran.wait > 4) { gran.wait = 0; granGo(gran.goal); } return; }   // wait for him; if it goes on, think again
    gran.wait = 0; gran.x = nx; gran.y = ny; gran.moving = true; gran.walk += dt * 5;
    return; }
  if (gran.st === 'rest') { gran.dir = 2; return; }                                                  // by the fire, warming her hands
  if (gran.st === 'work') {
    const S_ = GRAN_SPOTS[gran.spot]; gran.face = S_.face;
    if (S_.drift) { const nx = gran.hx + Math.sin(gran.t * .6) * S_.drift; if (Math.hypot(hero.x - nx, hero.y - gran.y) > 14 && granOk(nx, gran.y)) { gran.face = nx >= gran.x ? 1 : -1; gran.x = nx; } }
    const f = Math.floor(gran.t * GRAN_RATE[S_.job]) % 4;
    if (f !== gran.ff) { gran.ff = f;
      if (S_.job === 'sweep' && f === 1) for (let i = 0; i < 3; i++) puff(gran.x + gran.face * (10 + Math.random() * 4), gran.y - 1, gran.face * (14 + Math.random() * 16), (Math.random() - .5) * 8, 'rgba(214,186,140,A)', 1, 8, .5, 1);
      if (S_.job === 'hoe' && f === 2) for (let i = 0; i < 3; i++) puff(gran.x + gran.face * 12, gran.y - 1, (Math.random() - .5) * 24, -Math.random() * 6, 'rgba(120,84,52,A)', 1, 14, .45, 1);
      if (S_.job === 'feed' && f === 3) { for (let i = 0; i < 6; i++) puff(gran.x + gran.face * 12, gran.y - 10, gran.face * (20 + Math.random() * 30), (Math.random() - .5) * 20, 'rgba(240,216,144,A)', 6, 10, .9, 1);
        for (const c of chickens) if (c.st === 'idle' && Math.hypot(c.x - gran.x, c.y - gran.y) < 80 && Math.random() < .6) { c.st = 'walk'; c.tx = gran.x + gran.face * (16 + Math.random() * 14); c.ty = gran.y + (Math.random() - .5) * 14; } } }
    if (gran.t > gran.dur) granNext(); }
}
// her lights: the fire and the porch lamp warm the side that faces them (her sheet is already lit for the time of day)
const gcv = document.createElement('canvas'); gcv.width = GR.w; gcv.height = GR.h; const gcg = gcv.getContext('2d');
function granItem(a, b, t, n, fk, f2, fl) { return {y: gran.y, d: () => {
  const W_ = GR.w, H_ = GR.h, x = Math.round(gran.x), y = Math.round(gran.y), hop = gran.hop > 0 ? -Math.round(Math.sin(gran.hop / .15 * Math.PI) * 2) : 0;
  g.fillStyle = `rgba(20,14,40,${(.32 - .1 * n).toFixed(2)})`; g.beginPath(); g.ellipse(x + (n > .5 ? -3 : 3), y + 1, 8, 2, 0, 0, Math.PI * 2); g.fill();
  let row, col, flip = false;
  if (gran.st === 'work' && !gran.moving && !gran.facing && gran.bang <= 0) { const S_ = GRAN_SPOTS[gran.spot]; row = 8 + GR.work.indexOf(S_.job); col = Math.floor(gran.t * GRAN_RATE[S_.job]) % 4; flip = gran.face < 0; }
  else { row = gran.dir; col = gran.moving ? 2 + (Math.floor(gran.walk) % 4) : Math.floor(anim * 1.2) % 2; }
  gcg.clearRect(0, 0, W_, H_); gcg.globalCompositeOperation = 'source-over';
  gcg.globalAlpha = 1; gcg.drawImage(GRIMG[a], col * W_, row * H_, W_, H_, 0, 0, W_, H_);
  if (t > 0) { gcg.globalAlpha = t; gcg.drawImage(GRIMG[b], col * W_, row * H_, W_, H_, 0, 0, W_, H_); gcg.globalAlpha = 1; }
  const dist = (lx, ly) => Math.hypot(gran.x - lx, (gran.y - 14) - ly);
  for (const [lx, ly, k] of [[FIRE[0], FIRE[1], fk * f2 * .75 * Math.max(0, 1 - dist(FIRE[0], FIRE[1] - 4) / 46)], [210, 100, n * .5 * fl * Math.max(0, 1 - dist(210, 100) / 34)]]) { if (k < .02) continue;
    const lxs = flip ? 2 * x - lx : lx, gr = gcg.createLinearGradient(lxs < x ? 0 : W_, 0, lxs < x ? W_ : 0, 0);
    gr.addColorStop(0, `rgba(255,170,80,${Math.min(.6, k).toFixed(3)})`); gr.addColorStop(1, `rgba(255,140,60,${(Math.min(.6, k) * .3).toFixed(3)})`);
    gcg.globalCompositeOperation = 'source-atop'; gcg.fillStyle = gr; gcg.fillRect(0, 0, W_, H_); gcg.globalCompositeOperation = 'source-over'; }
  g.save(); g.translate(x, y + hop); if (flip) g.scale(-1, 1); g.drawImage(gcv, -GR.ox, -GR.oy); g.restore();
  if (gran.bang > 0) drawBang(x, y - 38, gran.bang);
  // anything solid in front of her is laid back over her (posts, bushes, the porch rail)
  const O = img.out[LOOK];
  for (const [ax, ay, w, h, ox, oy, foot] of A.out[LOOK].occl) {
    if (x + 10 < ox || x - 10 > ox + w || y < oy || y - 30 > oy + h) continue;
    if (y < frontY(foot, x)) layer(O.atlas, a, b, t, im => g.drawImage(im, ax, ay, w, h, ox, oy, w, h)); }
}}; }
function drawParts() { for (const p of parts) { const k = Math.min(1, p.life / p.max * 1.5);
  if (p.fe !== undefined) { const x = Math.round(p.x), y = Math.round(p.y - p.z), tilt = Math.sin(p.fe) > 0 ? 1 : -1;      // feather: quill tip + vane, rocking
    if (p.z > 0) { g.fillStyle = `rgba(30,18,28,${(.18 * k).toFixed(2)})`; g.fillRect(Math.round(p.x) - 1, Math.round(p.y) + 1, 3, 1); }
    const px_ = [[-1, 0], [0, 0], [1, 0], [2 * tilt, -1]];                                   // a curved 4px feather, rocking left/right
    g.fillStyle = `rgba(58,32,22,${(.55 * k).toFixed(2)})`; for (const [u, v] of px_) for (const [a2, b2] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) if (!px_.some(([u2, v2]) => u2 === u + a2 && v2 === v + b2)) g.fillRect(x + u + a2, y + v + b2, 1, 1);
    g.fillStyle = p.col.replace('A', k.toFixed(2)); for (const [u, v] of px_) g.fillRect(x + u, y + v, 1, 1); continue; }
  g.fillStyle = p.col.replace('A', k.toFixed(2)); g.fillRect(Math.round(p.x), Math.round(p.y - p.z), p.sz, p.sz); } }
function occluders(list, atl, a, b, t, ghostH = 30) {
  const hx = hero.x, hy = hero.y; let hid = 0;
  for (const [ax, ay, w, h, ox, oy, foot] of list) {
    if (hx + 8 < ox || hx - 8 > ox + w || hy < oy || hy - 28 > oy + h) continue;
    if (hy < frontY(foot, hx)) { layer(atl, a, b, t, im => g.drawImage(im, ax, ay, w, h, ox, oy, w, h)); if (oy < hy - (ghostH < 30 ? 4 : 20) && h > ghostH) hid++; }
  }
  if (hid) { g.globalAlpha = .38; blitHero(hx, hy); g.globalAlpha = 1; }   // see him through tall canopies
}
function flame(x, y, k, s = 1) {
  [[0, 0, '#ffd070'], [-2, 1, '#ff9a3a'], [2, 1, '#ff9a3a'], [0, -2, '#fff0b0'], [-1, -1, '#ffb050'], [1, -3, '#ff9a3a'], [-1, -4, '#ffd070']].forEach(([dx, dy, c], i) => {
    if (Math.sin(anim * 9 + i * 2.1) > -.6) { g.globalAlpha = k; g.fillStyle = c; g.fillRect(x + dx * s, y - 3 + dy * s - Math.floor((anim * 6 + i) % 2), s, (1 + (i % 2)) * s); } });
  g.globalAlpha = 1;
}
function badge(x, y, full) {
  const bob = Math.round(Math.sin(anim * 4) * 1.5);
  g.font = '8px "Pixelify Sans", sans-serif'; g.textBaseline = 'middle';
  const label = 'Press   to enter', tw = full ? Math.ceil(g.measureText(label).width) + 8 : 12;
  const bx = Math.round(x - tw / 2), by = y - 12 + bob;
  g.fillStyle = 'rgba(13,15,31,.88)'; g.fillRect(bx, by, tw, 12); g.fillStyle = '#e9e4f2'; g.fillRect(bx, by, tw, 1); g.fillRect(bx, by + 11, tw, 1); g.fillRect(bx, by, 1, 12); g.fillRect(bx + tw - 1, by, 1, 12);
  g.fillRect(x - 1, by + 12, 3, 1); g.fillRect(x, by + 13, 1, 1);
  const ax = full ? bx + 4 + Math.ceil(g.measureText('Press ').width) - 1 : bx + 2;
  g.fillStyle = '#c8483a'; g.beginPath(); g.arc(ax + 4, by + 6, 4, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#fff'; g.fillText('A', ax + 2, by + 6.5);
  if (full) { g.fillStyle = '#e9e4f2'; g.fillText('Press', bx + 4, by + 6.5); g.fillText('to enter', ax + 10, by + 6.5); }
}
const bub = document.getElementById('bub'); let bubState = '';
const RUNE_PROMPT = {badge: [A.circle.mono[0] + 1, A.circle.mono[1] - 52], label: 'to break the rune'};
function bubble(d, cx, cy) {
  if (!d) { if (bubState) { bub.style.display = 'none'; bubState = ''; } return; }
  const full = entries < TUTORIAL_ENTRIES || !!d.always, st = (full ? 'full' : 'solo') + PROMPT + (d.label || '');
  if (st !== bubState) { bub.innerHTML = full ? `<span>Press</span><b>Enter</b><span>${d.label || 'to go in'}</span>` : '<b>Enter</b>'; bub.className = PROMPTS[PROMPT] + (full ? '' : ' solo'); bub.style.display = 'flex'; bubState = st; }
  const k = cv.clientWidth / W, bob = Math.round(Math.sin(anim * 4) * 1.5);
  const r = cv.getBoundingClientRect(); bub.style.left = (r.left + (d.badge[0] - cx) * k) + 'px'; bub.style.top = (r.top + (d.badge[1] - cy + bob) * k) + 'px';
}
// window light from outside: the two front windows and the side window, coloured by the time of day
const BEAM = {day: [255, 240, 205, .16], gold: [255, 168, 88, .22], dusk: [200, 140, 225, .14], night: [120, 165, 255, .17]};
const beamMotes = Array.from({length: 26}, () => ({b: Math.floor(Math.random() * 3), u: Math.random(), v: Math.random(), p: Math.random() * 6}));
function beams(a, b, t, n) {
  const A_ = BEAM[a], B_ = BEAM[b], c = A_.map((v, i) => v + (B_[i] - v) * t);
  const rgb = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},`;
  const sk = n > .7 ? -14 : 16;                 // sun from the west in the afternoon, moon from the east at night
  const shapes = [
    [[44, 140], [84, 140], [84 + sk, 104], [44 + sk, 104]],
    [[224, 140], [268, 140], [268 + sk, 104], [224 + sk, 104]],
    [[304, 92], [304, 118], [262, 126], [262, 100]]];
  g.globalCompositeOperation = 'lighter';
  shapes.forEach((p, k) => {
    for (const [al, sh] of [[c[3], 0], [c[3] * .8, 4]]) {
      g.fillStyle = rgb + al.toFixed(3) + ')'; g.beginPath();
      const cx = p.reduce((s, q) => s + q[0], 0) / 4, cy = p.reduce((s, q) => s + q[1], 0) / 4;
      p.forEach(([x, y], i) => { const X = x + Math.sign(cx - x) * sh, Y = y + Math.sign(cy - y) * sh * .6; i ? g.lineTo(X, Y) : g.moveTo(X, Y); });
      g.closePath(); g.fill();
    }
  });
  beamMotes.forEach(m => { const p = shapes[m.b]; const u = (m.u + anim * .01) % 1, v = (m.v + Math.sin(anim * .5 + m.p) * .05 + 1) % 1;
    const x = p[0][0] + (p[1][0] - p[0][0]) * u + (p[3][0] - p[0][0]) * v, y = p[0][1] + (p[1][1] - p[0][1]) * u + (p[3][1] - p[0][1]) * v - 10;
    const k = .25 + .25 * Math.sin(anim * 1.7 + m.p * 4); g.fillStyle = rgb + k.toFixed(2) + ')'; g.fillRect(Math.floor(x), Math.floor(y), 1, 1); });
  g.globalCompositeOperation = 'source-over';
}
// v0.10 r2 · the BARN: one interior for the dry and the green barn (barn14.py). Its light follows the clock like the house's,
// all of it flat and hard-edged: the room takes one flat multiply for the time of day, except where the lanterns' two baked
// steps (A.barn.pool: the bench bay, the plank floor, the floor under the loft, a patch round the barrel, whole props)
// hold it back warm. Window light (the open door, gaps in the side boards) is two flat tones, drawn under the hero and
// clipped to the bare floor (A.barn.fmask), so it never pastes over a prop. Dusk is warm violet, night cool and darker.
let BARN_LAMPS = A.barn.lamps;                                                               // v0.10.1: one lantern per take (x, y, reach, strength)
const BAMB = {day: [255, 250, 242], gold: [255, 226, 196], dusk: [206, 160, 196], night: [86, 98, 160]};
const BSPILL = {day: [255, 240, 204, .16], gold: [255, 172, 96, .2], dusk: [255, 150, 170, .2], night: [140, 180, 255, .36]};
const barnMotes = Array.from({length: 40}, () => ({b: Math.floor(Math.random() * 5), u: Math.random(), v: Math.random(), p: Math.random() * 6}));
const bcv = document.createElement('canvas'); bcv.width = 320; bcv.height = 180; const bg_ = bcv.getContext('2d');
function stepGlow(x, y, rx, ry, rgb, a) {                    // (kept for other scenes' callers: a pool in hard rings)
  if (a <= .005) return; g.globalCompositeOperation = 'lighter';
  for (const [k, al] of [[1, .34], [.62, .33], [.3, .33]]) { g.fillStyle = `rgba(${rgb},${(a * al).toFixed(3)})`; g.beginPath(); g.ellipse(x, y, Math.round(rx * k), Math.round(ry * k), 0, 0, Math.PI * 2); g.fill(); }
  g.globalCompositeOperation = 'source-over';
}
function quadFill(c, p) {                                    // a convex quad by whole-pixel scanlines: hard edges, no antialias
  const ys = p.map(q => q[1]), y0 = Math.ceil(Math.min(...ys)), y1 = Math.floor(Math.max(...ys));
  for (let y = y0; y <= y1; y++) { let lo = 1e9, hi = -1e9;
    for (let i = 0; i < p.length; i++) { const [ax, ay] = p[i], [bx, by] = p[(i + 1) % p.length];
      if ((ay <= y && by >= y) || (by <= y && ay >= y)) { const x = ay === by ? Math.min(ax, bx) : ax + (bx - ax) * (y - ay) / (by - ay), x2 = ay === by ? Math.max(ax, bx) : x; lo = Math.min(lo, x, x2); hi = Math.max(hi, x, x2); } }
    if (hi >= lo) c.fillRect(Math.round(lo), y, Math.round(hi) - Math.round(lo) + 1, 1); }
}
function barnShapes(n) {
  const sk = n > .7 ? -8 : 9, G = A.barn.geo, [d0, d1] = G.door, f1 = G.f1;   // the light leans with the sun (west) or the moon (east)
  const w = (x, [y0, y1], dx) => [[x, y0], [x, y1], [x + dx, Math.min(f1, y1 + 10)], [x + dx, Math.min(f1, y0 + 10)]];
  return [
    [[d0, f1], [d1, f1], [d1 - 4 + sk, f1 - 24], [d0 + 4 + sk, f1 - 24]],      // the open doorway
    w(G.x0, G.gapsW[0], 34), w(G.x0, G.gapsW[1], 30),                           // west wall gaps
    w(G.x1, G.gapsE[0], -34), w(G.x1, G.gapsE[1], -30)];                        // east wall gaps
}
const inset = (p, d) => { const cx = p.reduce((s, q) => s + q[0], 0) / 4, cy = p.reduce((s, q) => s + q[1], 0) / 4; return p.map(([x, y]) => [x + Math.sign(cx - x) * d, y + Math.sign(cy - y) * Math.round(d * .6)]); };
function barnUnder(a, b, t, n, fl) {
  if (!img.barn.fmask) return;
  const c = BSPILL[a].map((v, i) => v + (BSPILL[b][i] - v) * t), sh = barnShapes(n), west = n > .7 ? .35 : 1, east = n > .7 ? 1 : .3, wk = [.8, west, west, east, east];
  bg_.globalCompositeOperation = 'source-over'; bg_.clearRect(0, 0, 320, 180);
  sh.forEach((p, k) => { for (const [al, d] of [[c[3] * wk[k] * .55, 0], [c[3] * wk[k], 5]]) {
    bg_.fillStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${al.toFixed(3)})`; quadFill(bg_, inset(p, d)); } });
  bg_.globalCompositeOperation = 'destination-in'; bg_.drawImage(img.barn.fmask, 0, 0); bg_.globalCompositeOperation = 'source-over';
  g.globalCompositeOperation = 'lighter'; g.drawImage(bcv, 0, 0); g.globalCompositeOperation = 'source-over';
}
// v0.10 r3 · the hero in the barn at night: the room's multiply never takes him below a minimum light (a 'lighten' floor in
// the multiply map, his own pixels only, minus whatever stands in front of him), and the nearest lantern puts a thin warm
// rim on the side that faces it. The hero sheet itself is untouched.
const hmc = document.createElement('canvas'); hmc.width = 320; hmc.height = 180; const hm_ = hmc.getContext('2d');
const hrc = document.createElement('canvas'); hrc.width = 320; hrc.height = 180; const hr_ = hrc.getContext('2d');
const BARN_HERO_MIN = [176, 164, 178];
function barnHeroMask(n) {
  if (n < .05 || !img.barn.atlas) return null;
  const [cv, ox, oy] = heroSpr(), hx = Math.round(hero.x), hy = Math.round(hero.y - (hero.z || 0));
  hm_.globalCompositeOperation = 'source-over'; hm_.clearRect(0, 0, 320, 180); hm_.drawImage(cv, hx - ox, hy - oy);
  hm_.globalCompositeOperation = 'destination-out';                       // anything drawn in front of him keeps the room's light
  for (const [ax, ay, w, h, ox2, oy2, foot] of A.barn.occl) {
    if (hero.x + 8 < ox2 || hero.x - 8 > ox2 + w || hero.y < oy2 || hero.y - 28 > oy2 + h) continue;
    if (hero.y < frontY(foot, hero.x)) hm_.drawImage(img.barn.atlas, ax, ay, w, h, ox2, oy2, w, h); }
  // the warm rim: his edge pixels on the side facing the nearest lantern
  let best = null, bd = 1e9; for (const [x, y] of BARN_LAMPS) { const d = Math.hypot(hero.x - x, hero.y - 16 - y); if (d < bd) { bd = d; best = [x, y]; } }
  const sx = best[0] > hero.x ? 1 : -1, rk = Math.min(.55, .2 + .35 * Math.max(0, 1 - bd / 120)) * n;
  hr_.globalCompositeOperation = 'source-over'; hr_.clearRect(0, 0, 320, 180); hr_.drawImage(hmc, 0, 0);
  hr_.globalCompositeOperation = 'destination-out'; hr_.drawImage(hmc, -sx, 0);
  hr_.globalCompositeOperation = 'source-in'; hr_.fillStyle = `rgba(255,188,120,${rk.toFixed(3)})`; hr_.fillRect(0, 0, 320, 180);
  hr_.globalCompositeOperation = 'source-over';
  // the floor of his light (mixed in with the night, so at day it does nothing: 'lighten' keeps the brighter room)
  const m = BARN_HERO_MIN.map(v => Math.round(v * Math.min(1, n * 1.2)));
  hm_.globalCompositeOperation = 'source-in'; hm_.fillStyle = `rgb(${m[0]},${m[1]},${m[2]})`; hm_.fillRect(0, 0, 320, 180); hm_.globalCompositeOperation = 'source-over';
  return {floor: hmc, rim: hrc};
}
// r2 · the animals at night: their own baked night layer (cooler, never black, a 1 px lantern rim on the lamp side), faded in
// with the nightness over the room's multiply. The hero always stands in front of them, so his pixels are cut out of it.
const anc = document.createElement('canvas'); anc.width = 320; anc.height = 180; const an_ = anc.getContext('2d');
function barnAnimalsNight(n) {
  if (n < .05 || !img.barn.night) return;
  an_.globalCompositeOperation = 'source-over'; an_.clearRect(0, 0, 320, 180); an_.drawImage(img.barn.night, 0, 0);
  const [hcv, ox, oy] = heroSpr(); an_.globalCompositeOperation = 'destination-out'; an_.drawImage(hcv, Math.round(hero.x) - ox, Math.round(hero.y - (hero.z || 0)) - oy);
  an_.globalCompositeOperation = 'source-over'; g.globalAlpha = Math.min(1, n); g.drawImage(anc, 0, 0); g.globalAlpha = 1;
}
function barnOver(a, b, t, n, fl) {
  const mixc = (T) => T[a].map((v, i) => v + (T[b][i] - v) * t), am = mixc(BAMB), c = mixc(BSPILL);
  // the room by the time of day: one flat multiply, held back to warm in the lamps' two baked steps
  bg_.globalCompositeOperation = 'source-over'; bg_.globalAlpha = 1; bg_.fillStyle = `rgb(${am[0] | 0},${am[1] | 0},${am[2] | 0})`; bg_.fillRect(0, 0, 320, 180);
  if (img.barn.pool) { bg_.globalAlpha = Math.min(1, .25 + .75 * n) * (.94 + .06 * fl); bg_.drawImage(img.barn.pool, 0, 0); bg_.globalAlpha = 1; }
  const hm = barnHeroMask(n);
  if (hm) { bg_.globalCompositeOperation = 'lighten'; bg_.drawImage(hm.floor, 0, 0); bg_.globalCompositeOperation = 'source-over'; }
  const G_ = A.barn.geo; g.save(); g.beginPath(); g.rect(G_.x0, G_.w0, G_.x1 - G_.x0 + 1, G_.f1 - G_.w0); g.clip();
  g.globalCompositeOperation = 'multiply'; g.drawImage(bcv, 0, 0); g.globalCompositeOperation = 'source-over';
  if (hm && hm.rim) { g.globalCompositeOperation = 'lighter'; g.drawImage(hm.rim, 0, 0); g.globalCompositeOperation = 'source-over'; }
  barnAnimalsNight(n);
  g.restore();
  for (const [x, y, , k] of BARN_LAMPS) flame(x, y + 3, .9 * k, 1);
  const rgb = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},`, sh = barnShapes(n), west = n > .7 ? .35 : 1, east = n > .7 ? 1 : .3, wk = [.75, west, west, east, east];
  g.globalCompositeOperation = 'lighter';
  barnMotes.forEach(m => { const p = sh[m.b]; const u = (m.u + anim * .008) % 1, v = (m.v + Math.sin(anim * .5 + m.p) * .05 + 1) % 1;
    const x = p[0][0] + (p[1][0] - p[0][0]) * u + (p[3][0] - p[0][0]) * v, y = p[0][1] + (p[1][1] - p[0][1]) * u + (p[3][1] - p[0][1]) * v - 8;
    const k = (.22 + .22 * Math.sin(anim * 1.7 + m.p * 4)) * Math.min(1, wk[m.b]); g.fillStyle = rgb + k.toFixed(2) + ')'; g.fillRect(Math.floor(x), Math.floor(y), 1, 1); });
  g.globalCompositeOperation = 'source-over';
  // the cat's sleepy z's: r2 · two of them, one after the other, rising from just over her head and growing (4 px, then
  // 5 px), each one a clear Z (top bar, diagonal, bottom bar) in pale ink with a dark drop, fading as it drifts off
  if (A.barn.zzz) for (const ph of [0, .5]) {
    const zt = (anim * .32 + ph) % 1, big = zt > .45, s = big ? 5 : 4, zx = Math.round(A.barn.zzz[0] + zt * 7), zy = Math.round(A.barn.zzz[1] - zt * 12) - s;
    const al = zt < .1 ? zt * 10 : zt > .8 ? (1 - zt) * 5 : 1; if (al <= .02) continue;
    g.globalAlpha = al; for (const [o, col] of [[1, '#1c1420'], [0, '#f4eefa']]) { g.fillStyle = col;
      g.fillRect(zx, zy + o, s, 1); for (let i = 1; i < s - 1; i++) g.fillRect(zx + s - 1 - i, zy + i + o, 1, 1); g.fillRect(zx, zy + s - 1 + o, s, 1); }
    g.globalAlpha = 1; }
}
// =====================================================================================================================
// v0.7 · the STONE CIRCLE (setting 3) and the SPIRIT WOOD (first dungeon): rune, dodge, hearts, spirits, orbs
// =====================================================================================================================
const CI = A.circle, DG_ = A.dungeon;
const MONO = CI.mono, HOLE = CI.hole;
const ENTRY = [DG_.stair[0], DG_.stair[1] - 12];            // where he stands when he comes down (and wakes up again)
const rune = {state: 'intact', t: 0, bgK: 0, sink: 0, slide: 0, cracks: null};
let flashT = 0, sayT = 0, sayDone = false;
const sayEl = document.getElementById('say');
function say(text, dur = 4) { sayEl.textContent = text; sayEl.classList.add('on'); sayT = dur; }
const easeIO = k => k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
// jagged crack paths across the rune panel, grown live when the rune breaks
function makeCracks() {
  const cs = []; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 4; i++) { const p = [[MONO[0] + 1, MONO[1] - 38 + i * 8]];
    for (let k = 0; k < 9; k++) { const [x, y] = p[p.length - 1]; p.push([x + (rnd() < .5 ? -1 : 1) * (1 + Math.round(rnd())), y + (rnd() < .6 ? 1 : -1)]); }
    cs.push(p); }
  return cs;
}
function breakRune() {
  if (rune.state !== 'intact') return;
  rune.state = 'crack'; rune.t = 0; rune.cracks = makeCracks(); shakeT = .12;
}
function circleStep(dt) {
  rune.t += dt;
  if (rune.state === 'crack' && rune.t > .55) {                       // the rune shatters: flash, shake, shards
    rune.state = 'sink'; rune.t = 0; shakeT = .5;                    // no screen wash: stone shards + a short cyan ring
    for (let c = 0; c < 8; c++) { const a = (c + Math.random() * .6) / 8 * Math.PI * 2, v = 40 + Math.random() * 50, x0 = MONO[0] + 1 + (Math.random() - .5) * 10, z0 = 14 + Math.random() * 26;
      for (let j = 0; j < 3; j++) { const jv = .8 + Math.random() * .4;                                  // a cluster: one chunk + two chips, grey with a dark underside
        puff(x0 + j, MONO[1] + 2, Math.cos(a) * v * jv, Math.sin(a) * v * .5 * jv, j === 0 ? 'rgba(170,167,148,A)' : j === 1 ? 'rgba(103,100,90,A)' : 'rgba(71,68,58,A)', z0 - j, 40 + Math.random() * 50, 2.2 + Math.random() * .8, j === 0 ? 2 : 1); } }
    for (let i = 0; i < 8; i++) { const a = Math.random() * Math.PI * 2, v = 30 + Math.random() * 40;
      puff(MONO[0] + 1, MONO[1] - 20, Math.cos(a) * v, Math.sin(a) * v * .5, 'rgba(160,236,255,A)', 0, 0, .45, 1); }
    fx.push({k: 'ring', t: 0, max: .32, x: MONO[0] + 1, y: MONO[1] + 2, r0: 6, r1: 34, col: '150,230,255', w: 1, gnd: true, sq: .42});
    fx.push({k: 'ring', t: -.06, max: .3, x: MONO[0] + 1, y: MONO[1] + 2, r0: 3, r1: 22, col: '220,250,255', w: 1, gnd: true, sq: .42}); }
  if (rune.state === 'sink') {
    rune.bgK = Math.min(1, rune.t / .35);
    rune.sink = easeIO(Math.min(1, Math.max(0, (rune.t - .25) / 1.7)));
    rune.slide = easeIO(Math.min(1, Math.max(0, (rune.t - .5) / 1.3)));
    if (rune.t < 2.1) shakeT = Math.max(shakeT, .05);
    if (Math.random() < dt * 26) puff(MONO[0] + (Math.random() - .5) * 26, MONO[1] + 1 + Math.random() * 2, (Math.random() - .5) * 40, Math.random() * 6, 'rgba(206,196,170,A)', 0, 10 + Math.random() * 20, .7, Math.random() < .3 ? 2 : 1);
    if (rune.t > 2.3) { rune.state = 'open'; rune.t = 0; rune.sink = rune.slide = rune.bgK = 1; } }
  // Enter at the stone, or a punch that lands on it
  const near = rune.state === 'intact' && Math.abs(hero.x - MONO[0]) < 17 && hero.y >= MONO[1] && hero.y < MONO[1] + 20;
  if (near && keys.a && !aWas) breakRune();
  if (rune.state === 'intact' && hero.punch && !hero.hitDone) { const P = punchPose();
    if (P.live && Math.abs(P.fx - MONO[0]) < 14 && P.fy > MONO[1] - 50 && P.fy < MONO[1] + 2) { hero.hitDone = true; breakRune(); } }
  return near;
}
// ---- ambient life in the circle: butterflies by day, fireflies at night, a blinking owl
const bflies = Array.from({length: 4}, (_, i) => ({x: 200 + i * 50, y: 150 + (i % 2) * 70, p: i * 1.7, c: ['#fbf6e4', '#f6d24c', '#bfe0ff', '#fbf6e4'][i]}));
const cflies = Array.from({length: 26}, () => ({x: 90 + Math.random() * 380, y: 70 + Math.random() * 250, p: Math.random() * 6, v: Math.random() * 6}));
// ---- spirits ------------------------------------------------------------------------------------------------------
// Each spirit has a mood (0 calm .. 1 agitated) and a small state machine:
//   idle -> notice -> windup -> attack -> recover -> notice ...;  hurt (on a punch) -> notice;  hp 0 -> calm (for good)
// Mood drifts toward a target set by the state; it scales how fast they move and how often they attack, so a later
// mood system can push it (gifts, music, time of day) without touching the states.
const half = rows => rows.map(r => r + r.slice(0, -1).split('').reverse().join(''));
const SPIRIT_KINDS = {
  pip: {name: 'Pip', hp: 4, r: 6, speed: 30, notice: 84, range: 42, keep: 24, wind: .5, recover: .8, cool: 1.1, attack: 'lunge', lunge: 175, float: 7,
    grid: half(['....LL', '..LLWW', '.LWWWW', '.LWeWW', 'LWWeWW', 'LWWWWm', 'LWcWWW', '.LWWWW', '.LLWWW', '..MLLW', '...MLL', '....ML', '.....M']),
    col: {W: '#ecfff4', L: '#a6f0cc', M: '#5ec4a6', O: '#1c4c48', e: '#0f2a2c', m: '#2a6a5a', a: '#a6f0cc'}, glow: [150, 255, 210]},
  moss: {name: 'Moss', hp: 4, r: 7, speed: 22, notice: 104, range: 112, keep: 70, wind: .55, recover: .7, cool: 1.7, attack: 'orb', float: 5,
    grid: half(['......a', '....LLL', '...LWWW', '..LWWWW', '..LWeWW', '..LWeWW', '..LWcWm', '...LWWW', 'L..LLWW', 'LL.LWWW', '.LLLWWW', '...LWWW', '...MLWW', '...ML..', '...M...']),
    col: {W: '#f0ffe0', L: '#bcec9c', M: '#74c27a', O: '#1e4a30', e: '#14301c', m: '#3a6a3a', a: '#8ad86a'}, glow: [190, 255, 160]},
  elder: {name: 'Elder', hp: 5, r: 9, speed: 15, notice: 92, range: 96, keep: 46, wind: .75, recover: 1.0, cool: 2.0, attack: 'fan', lunge: 120, float: 9,
    grid: half(['a.a......', '.aa......', '..aa.LLLL', '...LLWWWW', '..LWWWWWW', '..LWWWWWW', '..LWeWWWW', '..LWeWWWW', '..LWcWWWm', '...LWWWWW', '..LLWWWWW', '.LWWWWWWW', 'LWWWWWWWW', 'LWWWWWWWW', '.LWWWWWWW', '.LWWWWWWW', '..MLWWLWW', '..M.MLM.L', '...M..M..']),
    col: {W: '#f2f4ff', L: '#c0c8fa', M: '#8090e0', O: '#283066', e: '#1a1e40', m: '#4a5090', a: '#e8dcff'}, glow: [175, 195, 255]},
};
const CALM_COL = {W: '#fff8ec', L: '#ffdcc8', M: '#f2acbc', O: '#7a3e58', e: '#5a2a3a', m: '#c0607a', a: '#ffe8a0', c: '#ff9ab0'};
const HOMES = [['pip', 146, 186], ['moss', 300, 104], ['elder', 318, 196]];
// ---- A · CALM THE SPIRIT: a rule that belongs to an ENCOUNTER (this fight), not to spirits in general -------------------
// steps = mood pips to clear; open/guard = seconds of each half of the mood rhythm.
// A hit while OPEN calms it; what a hit while GUARDED does is the spirit type's `guardRule` (v0.9.1, see below).
// v0.9: pips split in halves (unit = 2 per pip; s.steps counts halves): a jab chips half a pip, the kick finisher,
// the dash-strike and the heavy a whole one (calm table), so a full combo clears two pips.
// v0.9 (fairer openings): OPEN ~2x longer, GUARDED shorter; ONE spirit attacks at a time (the attack token), the others
// hover at mid range; every attack has a clear >= minWind wind-up and a >= minRecover OPEN recover; dodging through or
// past an attack (within overPx during the dodge) leaves that spirit OVEREXTENDED: dazed + OPEN for `overext` seconds.
// The heavy: on OPEN 1 pip + big knockback + daze; on GUARDED a safe "break" (no rage, knockback, shorter daze) - in every rule.
//
// v0.9.1 · GUARD RULES. Each spirit TYPE picks what a (non-heavy) hit on it while GUARDED does: kinds[k].guardRule, falling
// back to the encounter's guardRule. No rule can ever push its pips above the starting max.
//   'bounce' : the blow deflects. No calm, no heal, no rage: a steel "clink" spark, the shell flashes, the hero is nudged
//              back (deflectPush) and his combo string is broken. The starter spirits (Pip, Moss, Elder) use this.
//   'refill' : the guard mends it: 1 lost pip comes back (refillUnits halves), never above its start. For tougher spirits.
//   'rage'   : the v0.9 rule, kept for reference: rageUnits back (capped at its start) and its next attack winds up faster.
// COMBO GRACE (all rules): once a combo opener / dash-strike / heavy lands while it is OPEN, the rest of that combo string
// counts as OPEN on that spirit even if it guards mid-string (ends with the string or after graceT seconds).
// GUARD WARNING: warnT seconds before an OPEN spirit guards, its corner brackets blink in 3x at half strength + a soft tick.
// v0.9.1 rebalance: with no rage heals each spirit gets one more pip (7 / 9 / 10) so a decent run stays ~60s.
const ENCOUNTERS = {
  spiritWood: {rule: 'calm', unit: 2, calm: {jab1: 1, jab2: 1, kick: 2, dash: 2, heavy: 2}, soothePush: 22, kickPush: 80, heavyPush: 110,
    guardRule: 'bounce', deflectPush: 90, refillUnits: 2, rageUnits: 2, rageWind: .8, rageCd: .25, graceT: .9, warnT: .5,
    minWind: .5, minRecover: .9, shaken: 3.4, shy: .9, shyPx: 40, overext: 1.5, overPx: 10, heavyDaze: 1.2, breakDaze: 1.0, tokenGap: .8, hoverMin: 54,
    kinds: {pip: {steps: 7, open: 2.5, guard: 1.0, guardRule: 'bounce'}, moss: {steps: 9, open: 2.9, guard: 1.2, guardRule: 'bounce'},   // steps in whole pips (x unit halves)
      elder: {steps: 10, open: 3.2, guard: 1.4, guardRule: 'bounce'}}},
};
// v0.9.1 · tiny WebAudio blips (the page had no sound before): armed by the first key / tap, silent in the headless sim
// and while sfx.muted. tick: three soft rising ticks across the guard warning; clink: a bright metallic deflect.
const sfx = (() => { let ac = null, armed = false, mute = false;
  const arm = () => { armed = true; }; addEventListener('keydown', arm, {once: true}); addEventListener('pointerdown', arm, {once: true});
  const ctx = () => { if (mute || SIM || !armed || document.hidden) return null;
    if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; try { ac = new A(); } catch (e) { mute = true; return null; } }
    if (ac.state === 'suspended') ac.resume().catch(() => {}); return ac; };
  const blip = (a, at, f0, f1, dur, type, vol) => { const t = a.currentTime + at, o = a.createOscillator(), v = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + .005); v.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(v); v.connect(a.destination); o.start(t); o.stop(t + dur + .02); };
  return {
    tick() { const a = ctx(); if (!a) return; [[0, 660], [.16, 790], [.32, 940]].forEach(([at, f]) => blip(a, at, f, f * 1.12, .05, 'sine', .035)); },
    clink() { const a = ctx(); if (!a) return; blip(a, 0, 2350, 2150, .14, 'triangle', .06); blip(a, 0, 3520, 3300, .1, 'sine', .03); blip(a, .004, 1250, 1000, .04, 'square', .012); },
    get muted() { return mute; }, set muted(v) { mute = !!v; } }; })();
const guardRule = s => { const [E, C] = calmCfg(s); return (C && C.guardRule) || (E && E.guardRule) || 'bounce'; };
const calmCfg = s => { const E = s.enc && ENCOUNTERS[s.enc]; return E && E.rule === 'calm' ? [E, E.kinds[s.kind]] : [null, null]; };
function calmInit(s) { const [, C] = calmCfg(s); if (!C) return s;
  const E = ENCOUNTERS[s.enc]; s.U = E.unit || 1; s.steps = s.start = C.steps * s.U; s.open = true; s.ph = C.open * (.35 + .3 * s.i); s.openK = 1; s.rflash = 0; s.soft = 0; s.rage = false; s.daze = 0; s.backT = 0; s.orbit = s.i % 2 ? 1 : -1; return s; }
function makeSpirits() { return HOMES.map(([k, x, y], i) => ({kind: k, K: SPIRIT_KINDS[k], i, x, y, hx: x, hy: y, z: SPIRIT_KINDS[k].float, vx: 0, vy: 0,
  state: 'idle', t: Math.random() * 2, hp: SPIRIT_KINDS[k].hp, mood: .35, calmK: 0, flash: 0, face: 1, tx: x, ty: y, cd: 1, shot: 0, bob: i * 2, orbOut: false, alt: 0, enc: 'spiritWood'})).map(calmInit); }
let spirits = makeSpirits();
const shots = [], orbs = [];
const HMAX = 8;                                                                 // v0.9: 8 hearts
let orbCount = 0, hearts = HMAX, quietShown = false, atkTok = null, tokCd = 0;
const stats = {hits: 0, calmHits: 0, rages: 0, deflects: 0, refills: 0, graced: 0, warns: 0, breaks: 0, over: 0, hurt: 0, deaths: 0, perfect: 0, heartsPicked: 0, calmed: 0, t: 0};   // read by the playtest bot
const FIRE_ = DG_.fire;
function inClearing(x, y) { return ((x - FIRE_[0]) / 124) ** 2 + ((y - FIRE_[1] - 6) / 80) ** 2 < 1 && Math.hypot(x - FIRE_[0], (y - FIRE_[1]) * 1.5) > 16 && !(Math.abs(x - ENTRY[0]) < 20 && y > ENTRY[1] - 6); }
function moveSpirit(s, dx, dy) { const nx = s.x + dx, ny = s.y + dy; if (inClearing(nx, ny)) { s.x = nx; s.y = ny; return true; } if (inClearing(nx, s.y)) { s.x = nx; return true; } if (inClearing(s.x, ny)) { s.y = ny; return true; } return false; }
function hurtHero(fromX, fromY) {
  if (hero.inv > 0 || hero.down) return;
  hearts = Math.max(0, hearts - 1); hero.inv = 1.0; hero.flash = .16; shakeT = Math.max(shakeT, .16); stats.hurt++;   // 1s of blinking invulnerability
  const d = Math.hypot(hero.x - fromX, hero.y - fromY) || 1; hero.kx = (hero.x - fromX) / d * 150; hero.ky = (hero.y - fromY) / d * 110;
  hero.punch = 0; hero.charge = null; hero.charged = false; hero.combo = 0; hero.comboT = 0; hero.dodge = null;
  for (let i = 0; i < 8; i++) puff(hero.x, hero.y - 12, (Math.random() - .5) * 70, (Math.random() - .5) * 40, 'rgba(255,240,230,A)', 0, 0, .45, 1);
  if (hearts === 0) { hero.down = .9; stats.deaths++; }
  else if (stats.hurt >= 2 && slip.meter >= .5) tip('slip', 'Hold <b>Q</b>: every spirit opens up');
}
// dazed = OPEN, can't move or attack; stars over its head. Used by overextension and by the heavy.
function daze(s, t) {
  if (s.state === 'calm') return;
  if (atkTok === s) { atkTok = null; tokCd = Math.max(tokCd, .3); }
  const was = s.state === 'dazed' ? s.t : 0; s.state = 'dazed'; s.t = Math.max(was, t); s.dazeMax = s.t; s.open = true;
}
function overextend(s) {
  if (s.state === 'calm' || s.state === 'dazed') return;
  const [E] = calmCfg(s); stats.over++;
  const dx = hero.x - s.x, dy = hero.y - s.y, d = Math.hypot(dx, dy) || 1;
  if (s.atk !== 'lunge') { s.vx = dx / d * 70; s.vy = dy / d * 50; } else { s.vx *= .25; s.vy *= .25; }   // a shooter stumbles after its shot
  daze(s, E ? E.overext : 1.5);
  fx.push({k: 'ring', x: s.x, y: s.y - s.z - 6, r0: 3, r1: 18, t: 0, max: .35, col: '255,244,200', w: 1});
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; fx.push({k: 'star', x: s.x, y: s.y - s.z - 6, vx: Math.cos(a) * 34, vy: Math.sin(a) * 22, t: 0, max: .4, col: '255,240,200'}); }
}
function spiritStep(dt) {
  const hx = hero.x, hy = hero.y;
  stats.t += dt; tokCd = Math.max(0, tokCd - dt);
  if (atkTok && !['windup', 'attack', 'recover'].includes(atkTok.state)) { atkTok = null; tokCd = Math.max(tokCd, ENCOUNTERS.spiritWood.tokenGap); }
  for (const s of spirits) {
    const K = s.K, [E, C] = calmCfg(s); s.bob += dt * (s.state === 'calm' ? 3.2 : 4.4); s.flash = Math.max(0, s.flash - dt); s.t -= dt;
    if (C) { s.rflash = Math.max(0, s.rflash - dt); s.soft = Math.max(0, s.soft - dt); s.dflash = Math.max(0, (s.dflash || 0) - dt); }
    const dx = hx - s.x, dy = hy - s.y, dist = Math.hypot(dx, dy) || 1;
    if (Math.abs(dx) > 2 && s.state !== 'attack' && s.state !== 'dazed') s.face = dx > 0 ? 1 : -1;
    // mood drifts toward what the state wants (see note above)
    const want = {idle: .35, notice: .7, windup: 1, attack: 1, recover: .6, hurt: .8, dazed: .4, calm: 0}[s.state];
    s.mood += (Math.min(want, (C ? s.steps / s.start : s.hp / K.hp) + .2) - s.mood) * Math.min(1, dt * 1.5);
    if (s.state === 'calm') {                                                          // happy little bob, drifts up, then circles the fire
      s.calmK = Math.min(1, s.calmK + dt * .8); s.z += (K.float + 12 - s.z) * Math.min(1, dt * 1.2);
      if (s.calmT > 0) { s.calmT -= dt; if (s.calmT <= 0 && !s.orbOut) { s.orbOut = true; let ox = s.x, oy = s.y + 2;                       // drop it on open ground, never under the trees
        while (((ox - FIRE_[0]) / 104) ** 2 + ((oy - FIRE_[1] - 6) / 64) ** 2 > 1) { ox += (FIRE_[0] - ox) * .1; oy += (FIRE_[1] + 6 - oy) * .1; }
        orbs.push({x: s.x, y: s.y + 2, tx: ox - 5, ty: oy, z: s.z, vz: 46, t: 0, taken: false, col: K.glow});
        orbs.push({x: s.x, y: s.y + 2, tx: ox + 6, ty: oy + 3, z: s.z, vz: 58, t: 0, taken: false, col: [255, 120, 110], kind: 'heart'}); } }   // v0.9: and a heart (+2)
      const a = anim * .25 + s.i * 2.1, tx = FIRE_[0] + Math.cos(a) * (40 + s.i * 9), ty = FIRE_[1] + 4 + Math.sin(a) * (24 + s.i * 5);
      if (s.calmT <= 0) moveSpirit(s, (tx - s.x) * Math.min(1, dt * .5), (ty - s.y) * Math.min(1, dt * .5));
      continue; }
    s.vx *= Math.pow(.02, dt); s.vy *= Math.pow(.02, dt);
    if (Math.abs(s.vx) + Math.abs(s.vy) > 1) moveSpirit(s, s.vx * dt, s.vy * dt);
    const sp = K.speed * (.7 + .5 * s.mood) * dt;
    const go = (tx, ty, k = 1) => { const ex = tx - s.x, ey = ty - s.y, e = Math.hypot(ex, ey); if (e > 1) moveSpirit(s, ex / e * sp * k, ey / e * sp * k); };
    if (FREEZE) continue;
    if (C) {                                                                          // the mood rhythm: OPEN <-> GUARDED
      if (s.state === 'dazed') s.open = true;
      else if (s.state === 'windup' || s.state === 'attack') { s.open = false; s.ph = .3; }
      else if (s.state === 'recover') { s.open = true; s.ph = Math.max(s.ph, C.open * .5); }   // just after its attack: always OPEN
      else if ((s.ph -= dt) <= 0) { s.open = !s.open; s.ph = (s.open ? C.open : C.guard) * (.85 + Math.random() * .3); }
      // v0.9.1 guard warning: the last warnT of an OPEN spell (the brackets blink in, a soft rising tick)
      const w_ = s.open && s.ph < E.warnT && (s.state === 'notice' || s.state === 'hurt' || s.state === 'idle');
      if (w_ && !s.warn) { stats.warns++; if (s.state !== 'idle' && scene === 'dungeon') sfx.tick(); }
      s.warn = w_;
      s.openK += ((s.open ? 1 : 0) - s.openK) * Math.min(1, dt * 9); }
    s.backT = Math.max(0, (s.backT || 0) - dt);
    switch (s.state) {
      case 'idle':
        if (s.t <= 0) { s.t = 1.6 + Math.random() * 2; s.tx = s.hx + (Math.random() - .5) * 50; s.ty = s.hy + (Math.random() - .5) * 30; }
        go(s.tx, s.ty, .5);
        if (dist < K.notice && !hero.down) { s.state = 'notice'; s.t = .55; s.alert = .55; s.cd = .6; }
        break;
      case 'notice': {                                                                 // engaged: the token holder closes in and strikes,
        s.alert = Math.max(0, (s.alert || 0) - dt); s.cd -= dt * (.6 + .6 * s.mood);   // the others hover at mid range
        const free_ = !E || atkTok === s || (!atkTok && tokCd <= 0), ready = free_ && s.cd <= 0;
        const keep = ready || !E ? K.keep : Math.max(K.keep, E.hoverMin);
        if (s.alert <= 0) {
          if (s.backT > 0) go(s.x - dx, s.y - dy, 1.15);                               // backing off after taking a hit
          else if (E && s.open && !ready && dist < E.shyPx) go(s.x - dx, s.y - dy, E.shy);  // soft-glowing and not about to strike: it shies off (dash in to catch it)
          else if (dist > keep + 10) go(hx, hy); else if (dist < keep - 8) go(s.x - dx, s.y - dy, .8);
          else go(s.x - dy / dist * 20 * (s.orbit || 1), s.y + dx / dist * 20 * (s.orbit || 1), .5);   // circle round him a little
        }
        if (ready && s.alert <= 0 && s.backT <= 0 && dist < K.range && !hero.down) {
          s.state = 'windup'; s.t = Math.max(E ? E.minWind : 0, K.wind * (s.rage && E ? E.rageWind : 1)); s.rage = false; s.aim = [hx, hy - 10]; if (E) atkTok = s; stats.attacks = (stats.attacks || 0) + 1; }
        if (dist > K.notice * 1.9 || hero.down) { s.state = 'idle'; s.t = 0; }
        break; }
      case 'windup':
        if (s.t > .12) s.aim = [hx, hy - 10];                                          // the aim locks just before it goes
        if (s.t <= 0) { s.state = 'attack'; s.overDone = false;
          const kind = K.attack === 'fan' ? (s.alt++ % 2 ? 'lunge' : 'fan') : K.attack; s.atk = kind;
          const ax = s.aim[0] - s.x, ay = s.aim[1] + 10 - s.y, ad = Math.hypot(ax, ay) || 1;
          if (kind === 'lunge') { s.t = .32; s.vx = ax / ad * K.lunge; s.vy = ay / ad * K.lunge; s.hit = false; s.minD = undefined; s.perfDone = false; }
          else { s.t = .3; const n = kind === 'fan' ? 3 : 1;
            for (let k = 0; k < n; k++) { const an = Math.atan2(ay, ax) + (k - (n - 1) / 2) * .38;
              shots.push({x: s.x, y: s.y, z: s.z + 6, vx: Math.cos(an) * 52, vy: Math.sin(an) * 52, life: 3.4, col: K.glow, from: s}); }
            s.vx = -ax / ad * 40; s.vy = -ay / ad * 40; } }
        break;
      case 'attack':
        if (s.atk === 'lunge') { moveSpirit(s, s.vx * dt, s.vy * dt);
          const d_ = Math.hypot(hx - s.x, (hy - 6) - s.y), R_ = K.r + 7;
          if (hero.dodge && !hero.down && d_ < R_ + (E ? E.overPx : 0) && !s.overDone) {            // dodged through / past it
            s.overDone = s.hit = true; if (slip.on && !s.perfDone) { s.perfDone = true; perfectSlip(); }
            if (E) { overextend(s); break; } }
          if (!s.hit && d_ < R_ && hero.inv <= 0) { s.hit = true; hurtHero(s.x, s.y); }
          else if (!s.hit) nearMiss(s, d_, R_, s.t <= 0); }
        if (s.t <= 0) { s.state = 'recover'; s.t = Math.max(E ? E.minRecover : 0, K.recover); s.vx *= .2; s.vy *= .2; }
        break;
      case 'recover': if (s.t <= 0) { s.state = 'notice'; s.cd = K.cool * (1.4 - .6 * s.mood); s.alert = 0; } break;
      case 'hurt': if (s.t <= 0) { s.state = 'notice'; s.cd = Math.max(s.cd, .9); s.alert = 0; s.backT = s.backAfter || .4; } break;
      case 'dazed': s.vx *= Math.pow(.2, dt); s.vy *= Math.pow(.2, dt);
        if (s.t <= 0) { s.state = 'notice'; s.cd = Math.max(s.cd, .7); s.alert = 0; s.backT = .5; if (C) { s.open = false; s.ph = s.shake_ ? E.shaken : C.guard * .7; s.shake_ = false; } }
        break;
    }
  }
  // the hero's hit lands on a spirit (the dash-strike hits anything along its path)
  if (hero.punch && !hero.hitDone) { const P = punchPose();
    if (P.live) { const big = hero.move === 'kick' || hero.move === 'heavy' ? 3 : hero.move === 'dash' ? 2 : 0;
      for (const s of spirits) { if (s.state === 'calm') continue;
        const d1 = Math.hypot(P.fx - s.x, P.fy - (s.y - s.z - 6)), d2 = Math.hypot(P.fx - s.x, P.fy - s.y), d3 = hero.move === 'dash' ? Math.hypot(hero.x - s.x, hero.y - s.y) - 3 : 99;
        if (Math.min(d1, d2, d3) < s.K.r + 7 + big) { hero.hitDone = true; landOnSpirit(s, P); break; } } } }
  // orbs fired by spirits: slow, glowing, fade out
  for (let i = shots.length - 1; i >= 0; i--) { const o = shots[i]; o.life -= dt; o.x += o.vx * dt; o.y += o.vy * dt;
    if (Math.random() < dt * 20) puff(o.x, o.y - o.z, (Math.random() - .5) * 6, (Math.random() - .5) * 6, `rgba(${o.col.join(',')},A)`, 0, 0, .35, 1);
    const od = Math.hypot(o.x - hero.x, o.y - hero.y), E = o.from && calmCfg(o.from)[0];
    if (od < 7 + (E ? E.overPx : 0) && hero.dodge && !o.overDone && !hero.down) { o.overDone = true;           // dodged past its shot: it overreached
      if (od < 7 && slip.on && !o.perfDone) { o.perfDone = true; perfectSlip(); }
      if (E) overextend(o.from); }
    if (od < 7 && hero.inv <= 0 && !hero.down) { hurtHero(o.x - o.vx * .1, o.y - o.vy * .1); o.life = 0; }
    else if (!hero.down) nearMiss(o, od, 7, false);
    if (o.life <= 0 || !inClearing(o.x, o.y) && o.life < 3) { for (let k = 0; k < 5; k++) puff(o.x, o.y - o.z, (Math.random() - .5) * 30, (Math.random() - .5) * 20, `rgba(${o.col.join(',')},A)`, 0, 0, .4, 1); shots.splice(i, 1); } }
  // dropped orbs and hearts: pop out, settle, get collected by walking over them
  for (const o of orbs) { if (o.taken) continue; o.t += dt;
    if (o.z > 0 || o.vz > 0) { o.x += (o.tx - o.x) * Math.min(1, dt * 3); o.y += (o.ty - o.y) * Math.min(1, dt * 3); o.vz -= 160 * dt; o.z = Math.max(0, o.z + o.vz * dt); if (o.z === 0 && o.vz < 0) o.vz = o.vz < -30 ? -o.vz * .35 : 0; }
    if (o.t > .6 && Math.hypot(o.x - hero.x, o.y - hero.y) < 10 && !hero.down) { o.taken = true;
      if (o.kind === 'heart') { hearts = Math.min(HMAX, hearts + 2); heartPulse = .6; stats.heartsPicked++; } else { orbCount++; hudPulse = .5; }
      for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; puff(o.x, o.y - 5, Math.cos(a) * 50, Math.sin(a) * 30 - 10, k % 2 ? 'rgba(255,250,220,A)' : `rgba(${o.col.join(',')},A)`, 0, 0, .7, 1); } } }
  // first-time hints, when each move becomes relevant
  for (const s of spirits) { if (s.state === 'calm' || s.state === 'idle') continue; const d = Math.hypot(hx - s.x, hy - s.y);
    if (s.openK > .6 && d < 60) tip('combo', 'Tap <b>Space</b> x3 for a combo');
    if (s.openK < .3 && d < 44 && hints.tip_combo) { s.nearG = (s.nearG || 0) + dt; if (s.nearG > 1.2) tip('heavy', 'Hold <b>Space</b> for a heavy hit'); } else s.nearG = 0; }
  if (stats.t > 26 && hints.tip_heavy && slip.meter > .6 && spirits.some(s => s.state !== 'calm')) tip('slip', 'Hold <b>Q</b>: every spirit opens up');
  if (spirits.every(s => s.state === 'calm')) story.dungeon1Done = true;                // v0.8 story flag: all three spirits are calm
  if (!quietShown && spirits.every(s => s.state === 'calm') && spirits.every(s => s.calmK > .9)) { quietShown = true; say('The clearing is quiet.', 6); }
  if (hero.down) { hero.down -= dt; if (hero.down <= 0 && !pending) go({to: 'dungeon', at: ENTRY, dir: 1, respawn: true}); }
}
let hudPulse = 0, heartPulse = 0, FREEZE = false;
function respawn() {
  hearts = HMAX; hero.inv = 1.4; hero.down = 0; hero.kx = hero.ky = 0; shots.length = 0; atkTok = null; tokCd = 0;
  for (const s of spirits) if (s.state !== 'calm') { s.x = s.hx; s.y = s.hy; s.state = 'idle'; s.t = 1; s.vx = s.vy = 0; s.mood = .35; calmInit(s); }
  slip.on = false; slip.meter = 1; slip.counterT = 0;
  say('You wake by the stair.', 2.6);
}
// ---- B · DREAM SLIP: the hero's own skill (works in any fight scene). Each party member can get an entry in SKILLS. ----
// v0.9: while held the world runs at `world` speed AND every spirit counts as OPEN (its guard dissolves into the dream).
// The meter lasts ~3s (drain per real second); it refills mainly by landing calm hits (gainHit each, gainOn while
// slipping) plus a slow trickle (refill). Perfect slip (an attack passing within perfectPx while slipping) is a bonus:
// freeze-frame, counterWindow seconds to throw a counter worth counterSteps [late, quick] pips, and a refund.
const dreamSlip = {id: 'dreamSlip', name: 'Dream slip', keys: ['KeyQ', 'KeyC'], hold: true, world: .35, self: .85, drain: .34, refill: .03, refillDelay: .6,
  minStart: .2, perfectPx: 6, freeze: .16, counterWindow: 1, quick: .5, counterSteps: [2, 3], refund: .25, gainHit: .2, gainOn: .04, allOpen: true};
const SKILLS = {hero: {slip: dreamSlip}};
const slip = {cfg: SKILLS.hero.slip, on: false, lock: false, meter: 1, k: 0, idle: 0, shimmer: 0, flash: 0, counterT: 0, perfCd: 0, ghosts: [], ghostT: 0, gain: 0, gainFrom: 0};
let hitstop = 0;
const fx = [], hints = {};
function hint(id, text, dur) { if (hints[id]) return; hints[id] = true; say(text, dur); }
// small first-time move hints: one line under the HUD, a keycap for the key (same language as the prompts)
const tipEl = document.getElementById('tip'), tipQ = []; let tipT = 0;
function tip(id, html, dur = 4.2) { if (hints['tip_' + id]) return; hints['tip_' + id] = true; tipQ.push([html, dur]); }
function tipStep(rdt) {
  if (tipT > 0) { tipT -= rdt; if (tipT <= 0) { tipEl.classList.remove('on'); tipT = -.45; } return; }
  if (tipT < 0) { tipT = Math.min(0, tipT + rdt); return; }
  if (tipQ.length && !pending && scene === 'dungeon') { const [h, d] = tipQ.shift(); tipEl.innerHTML = h; tipEl.classList.add('on'); tipT = d; }
  else if (scene !== 'dungeon' && tipEl.classList.contains('on')) tipEl.classList.remove('on');
}
function gainSlip() {                                                                    // a calm hit feeds the dream: the meter visibly fills
  const from = slip.meter; slip.meter = Math.min(1, slip.meter + (slip.on ? slip.cfg.gainOn : slip.cfg.gainHit));
  if (slip.meter > from + .001) { slip.gain = .7; slip.gainFrom = Math.min(slip.gainFrom && slip.gain > 0 ? slip.gainFrom : from, from); }
}
const slipOpen = () => slip.cfg.allOpen && slip.k > .5;                                   // every spirit counts as OPEN in the dream
function slipStep(rdt) {
  const c = slip.cfg, can = !!SCENES[scene].dodge && !pending && !hero.down;
  if (!keys.slip) slip.lock = false;
  if (slip.on && (!keys.slip || slip.meter <= 0 || !can)) {                           // snap back with a short shimmer
    slip.on = false; slip.shimmer = .35; slip.idle = 0; if (slip.meter <= 0) slip.lock = true;
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; fx.push({k: 'star', x: hero.x + Math.cos(a) * 9, y: hero.y - 12 + Math.sin(a) * 7, vx: Math.cos(a) * 10, vy: Math.sin(a) * 6 - 6, t: 0, max: .45, col: '214,196,255'}); } }
  else if (!slip.on && keys.slip && !slip.lock && can && slip.meter >= c.minStart) { slip.on = true; slip.ghostT = 0; stats.slips = (stats.slips || 0) + 1; }
  if (slip.on) slip.meter = Math.max(0, slip.meter - c.drain * rdt);
  else if ((slip.idle += rdt) > c.refillDelay) slip.meter = Math.min(1, slip.meter + c.refill * rdt);
  slip.k += ((slip.on ? 1 : 0) - slip.k) * Math.min(1, rdt * (slip.on ? 8 : 14)); if (!slip.on && slip.k < .02) slip.k = 0;
  slip.shimmer = Math.max(0, slip.shimmer - rdt); slip.flash = Math.max(0, slip.flash - rdt); slip.ghostT -= rdt; slip.perfCd = Math.max(0, slip.perfCd - rdt);
  slip.gain = Math.max(0, slip.gain - rdt); if (slip.gain <= 0) slip.gainFrom = 0; heartPulse = Math.max(0, heartPulse - rdt);
  for (const gh of slip.ghosts) gh.a -= rdt * .9; slip.ghosts = slip.ghosts.filter(gh => gh.a > 0);
  if (hitstop > 0) { hitstop -= rdt; return [0, 0]; }                                  // freeze-frame
  slip.counterT = Math.max(0, slip.counterT - rdt);
  return [1 - (1 - c.world) * slip.k, 1 - (1 - c.self) * slip.k];
}
// an attack slid past him: track its closest pass; a pass within perfectPx while slipping is a PERFECT SLIP
function nearMiss(o, d, R, ending) {
  if (o.perfDone) return;
  if (d < R) { o.perfDone = true; return; }                                             // went through him without a dodge
  if (o.minD === undefined || d < o.minD) { o.minD = d; o.minSlip = slip.on; if (!ending) return; }
  if (o.minSlip && slip.on && o.minD < R + slip.cfg.perfectPx && (d > o.minD + 1.5 || ending)) { o.perfDone = true; perfectSlip(); }
}
function perfectSlip() {
  if (slip.perfCd > 0) return; const c = slip.cfg; slip.perfCd = .5; stats.perfect++;
  hitstop = c.freeze; slip.counterT = c.counterWindow; slip.flash = .1; slip.meter = Math.min(1, slip.meter + c.refund); hero.inv = Math.max(hero.inv, .5);
  fx.push({k: 'ring', x: hero.x, y: hero.y - 12, r0: 4, r1: 44, t: 0, max: .5, col: '214,196,255', w: 2}, {k: 'ring', x: hero.x, y: hero.y - 12, r0: 2, r1: 24, t: -.08, max: .4, col: '255,255,255', w: 1});
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; fx.push({k: 'star', x: hero.x, y: hero.y - 12, vx: Math.cos(a) * 46, vy: Math.sin(a) * 30, t: 0, max: .6, col: i % 2 ? '255,255,255' : '200,170,255'}); }
  hint('counter', 'Dream counter. Punch!', 1.8);
}
function chime(x, y, rgb, n = 7) {                                                       // soft, chime-like sparkle: no flash, no shake
  fx.push({k: 'ring', x, y, r0: 3, r1: 15, t: 0, max: .4, col: '210,240,255', w: 1});
  for (let i = 0; i < n; i++) fx.push({k: 'star', x: x + (Math.random() - .5) * 14, y: y + (Math.random() - .5) * 8, vx: (Math.random() - .5) * 8, vy: -10 - Math.random() * 10, t: -i * .05, max: .7 + Math.random() * .3, col: i % 3 === 0 ? '255,240,190' : i % 3 === 1 ? '220,245,255' : rgb.join(',')});
}
// hit sparks in the spirit's own colour, flung away from him; streaks + a white core on the contact point
function sparks(s, x, y, n) {
  const [dx, dy] = DIRV[hero.dir], base = Math.atan2(dy, dx), col = s.K.glow.join(',');
  if (hero.move === 'dash') fx.push({k: 'burst', x, y, rays: 5, rot: base, t: 0, max: .2});   // v0.9 r3: the dash lands as a 5-ray burst with a warm core (a thin ring read as a letter "C")
  else fx.push({k: 'ring', x, y, r0: 1, r1: 6 + n * .5, t: 0, max: .16, col: '255,255,255', w: 1});
  for (let i = 0; i < n; i++) { const a = base + (Math.random() - .5) * 2.2, v = 50 + Math.random() * 70;
    fx.push({k: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .7, t: 0, max: .18 + Math.random() * .16, col: i % 3 ? col : '255,255,255'}); }
}
// GUARDED, cracked by the heavy: its pale shell flies off in chips
function breakFx(s, y) {
  fx.push({k: 'ring', x: s.x, y, r0: 4, r1: 22, t: 0, max: .3, col: '226,232,246', w: 1});
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; fx.push({k: 'spark', x: s.x + Math.cos(a) * 6, y: y + Math.sin(a) * 6, vx: Math.cos(a) * 60, vy: Math.sin(a) * 40, t: 0, max: .35, col: i % 2 ? '226,232,246' : '255,255,255'}); }
}
// v0.9.1 deflect: the blow glances off the shell - steel sparks fan back toward the hero, a small pale ring, the shell flashes
function clinkFx(s, x, y) {
  const a0 = Math.atan2(hero.y - 10 - y, hero.x - x);
  fx.push({k: 'ring', x, y, r0: 1, r1: 7, t: 0, max: .18, col: '220,236,255', w: 1});
  for (let i = 0; i < 7; i++) { const a = a0 + (i - 3) * .32 + (Math.random() - .5) * .2, v = 70 + Math.random() * 50;
    fx.push({k: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .7, t: 0, max: .2 + Math.random() * .12, col: i % 2 ? '200,220,255' : '255,255,255'}); }
  fx.push({k: 'star', x, y, vx: 0, vy: 0, t: 0, max: .14, col: '255,255,255'});
  s.dflash = .22;
}
// v0.9.1 combo grace: hero.grace = {s, t} while a string that opened on an OPEN spirit is still going
function graceStep(dt) { const G = hero.grace; if (!G) return; G.t -= dt;
  if (G.t <= 0 || (!hero.punch && hero.comboT <= 0 && hero.atkBuf <= 0 && hero.charge == null && !hero.dashQ && !hero.dodge) || G.s.state === 'calm') hero.grace = null; }
// a hit lands on a spirit: counter > encounter rule (OPEN soothes; GUARDED per guardRule; the heavy breaks a guard) > plain hit
function landOnSpirit(s, P) {
  const [E, C] = calmCfg(s), K = s.K, [ddx, ddy] = DIRV[hero.dir], m = Math.hypot(ddx, ddy) || 1, cy_ = s.y - s.z - 6, mv = hero.move;
  const push = pw => { s.vx = ddx / m * pw; s.vy = ddy / m * pw * .7; };
  const heavy = mv === 'heavy', fin = mv === 'kick', open0 = C && (s.openK > .4 || s.state === 'dazed' || slipOpen());
  const graced = C && !open0 && hero.grace && hero.grace.s === s && hero.grace.t > 0, open = open0 || graced;
  const rule = C ? guardRule(s) : null, bounce = C && !open && !heavy && hero.cp <= 0 && rule === 'bounce';
  let rage = false; stats.hits++; const why = graced ? 'grace' : slipOpen() && s.openK <= .4 ? 'slip' : s.state === 'dazed' ? 'dazed' : s.state === 'recover' ? 'recover' : s.openK > .4 ? 'open' : 'guarded';
  stats['by_' + why] = (stats['by_' + why] || 0) + 1;
  if (graced) stats.graced++;
  if (C && open0 && hero.cp <= 0 && (mv === 'jab1' || mv === 'dash' || mv === 'heavy' || (mv === 'jab2' && !hero.grace))) hero.grace = {s, t: E.graceT};   // arm (or re-arm) the grace
  // feel: a hitstop on every connect, sparks in its colour, a small shake on the finisher / heavy
  const hx_ = P ? (P.fx + s.x) / 2 : s.x, hy_ = P ? (P.fy + cy_) / 2 : cy_;
  if (bounce) { hitstop = Math.max(hitstop, .05); clinkFx(s, hx_, hy_); sfx.clink(); }
  else { hitstop = Math.max(hitstop, heavy || fin ? .075 : .04); sparks(s, hx_, hy_, heavy || fin ? 14 : 8); }
  if (heavy || fin) shakeT = Math.max(shakeT, heavy ? .2 : .14);
  if (hero.cp > 0) {                                                                      // DREAM COUNTER: 2-3 steps, whatever its mood
    const c = slip.cfg, n = hero.cp > c.counterWindow - c.quick ? c.counterSteps[1] : c.counterSteps[0];
    hero.cp = 0; slip.counterT = 0; hitstop = .09; shakeT = Math.max(shakeT, .26); push(170);
    if (C) { s.steps = Math.max(0, s.steps - n * s.U); s.open = false; s.openK = .3; s.ph = C.guard; } else s.hp -= n;
    s.soft = .8; s.lastDrop = n * (s.U || 1); stats.calmHits++; gainSlip();
    fx.push({k: 'ring', x: s.x, y: cy_, r0: 4, r1: 34, t: 0, max: .45, col: '230,214,255', w: 2}, {k: 'ring', x: s.x, y: cy_, r0: 2, r1: 20, t: -.06, max: .4, col: '255,255,255', w: 1});
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; fx.push({k: 'star', x: s.x, y: cy_, vx: Math.cos(a) * 60, vy: Math.sin(a) * 36, t: 0, max: .7, col: i % 2 ? '255,255,255' : '196,160,255'}); }
    chime(s.x, cy_, K.glow, 5);
  } else if (!C) {                                                                        // no encounter rule: the old hit
    s.hp--; s.flash = .14; shakeT = Math.max(shakeT, HEAVY() ? .16 : .09); push(HEAVY() ? 190 : 140);
    for (let i = 0; i < 9; i++) puff(s.x, s.y - s.z - 5, (Math.random() - .5) * 80, (Math.random() - .5) * 50, `rgba(${K.glow.join(',')},A)`, 0, 0, .5, 1);
  } else if (heavy) {                                                                     // HEAVY: OPEN -> 1 pip + daze; GUARDED -> a break (no rage)
    if (open) { s.steps = Math.max(0, s.steps - E.calm.heavy); s.soft = .7; s.lastDrop = E.calm.heavy; chime(s.x, cy_, K.glow); stats.calmHits++; gainSlip(); }
    else { breakFx(s, cy_); stats.breaks++; s.flash = .1; }
    push(E.heavyPush); if (open) s.shake_ = true; if (s.steps > 0) daze(s, open ? E.heavyDaze : E.breakDaze);
  } else if (open) {                                                                      // OPEN: it calms a step (the kick: two)
    const n = E.calm[mv] || 1; s.steps = Math.max(0, s.steps - n); s.soft = .7; s.lastDrop = n; chime(s.x, cy_, K.glow, fin ? 9 : 6); stats.calmHits++; gainSlip();
    if (fin) { push(E.kickPush); s.shake_ = true; if (s.state !== 'dazed') { s.open = false; s.ph = E.shaken * (.85 + Math.random() * .3); } }   // the finisher sends it reeling: it backs off and stays shut a while
    else push(E.soothePush);
  } else if (bounce) {                                                                    // GUARDED, 'bounce': deflected - nothing changes on it
    rage = true; stats.deflects++; hero.grace = null;
    const dx_ = hero.x - s.x, dy_ = hero.y - s.y, d_ = Math.hypot(dx_, dy_) || 1; hero.kx = dx_ / d_ * E.deflectPush; hero.ky = dy_ / d_ * E.deflectPush * .75;
    hero.combo = 0; hero.comboT = 0; hero.atkBuf = 0;                                     // the string is broken: the next press starts a fresh combo
    tip('heavy', 'Guarded: it bounces off. Hold <b>Space</b> for a heavy hit');
  } else if (rule === 'refill') {                                                         // GUARDED, 'refill': one lost pip comes back (never past its start)
    rage = true; stats.refills++; const was = s.steps; s.steps = Math.min(s.start, s.steps + E.refillUnits); s.lastRage = s.steps - was; s.rflash = .32; push(30);
    fx.push({k: 'ring', x: s.x, y: cy_, r0: 3, r1: 18, t: 0, max: .3, col: '255,60,90', w: 1});
    for (let i = 0; i < 8; i++) puff(s.x, cy_, (Math.random() - .5) * 80, (Math.random() - .5) * 50, i % 2 ? 'rgba(255,70,100,A)' : 'rgba(255,170,120,A)', 0, 0, .45, 1);
    tip('heavy', 'Hold <b>Space</b> for a heavy hit');
  } else {                                                                                // GUARDED, 'rage' (v0.9, reference): it RAGES
    rage = true; stats.rages++; s.steps = Math.min(s.start, s.steps + E.rageUnits); s.lastRage = E.rageUnits; s.rflash = .32; s.rage = true; s.mood = Math.min(1, s.mood + .3); s.ph = Math.max(s.ph, .6);
    shakeT = Math.max(shakeT, .12); push(30);
    fx.push({k: 'ring', x: s.x, y: cy_, r0: 3, r1: 18, t: 0, max: .3, col: '255,60,90', w: 1});
    for (let i = 0; i < 10; i++) puff(s.x, cy_, (Math.random() - .5) * 90, (Math.random() - .5) * 60, i % 2 ? 'rgba(255,70,100,A)' : 'rgba(255,170,120,A)', 0, 0, .45, 1);
    if (s.state === 'idle' || s.state === 'notice' || s.state === 'hurt') { s.state = 'notice'; s.alert = 0; s.cd = Math.min(s.cd > 0 ? s.cd : 9, E.rageCd); }
    tip('heavy', 'Hold <b>Space</b> for a heavy hit');
    if (stats.rages >= 3 && slip.meter >= .5) tip('slip', 'Hold <b>Q</b>: every spirit opens up');
  }
  if (C ? s.steps <= 0 : s.hp <= 0) { s.state = 'calm'; s.calmT = .7; shakeT = Math.max(shakeT, .22); stats.calmed++; if (atkTok === s) atkTok = null;
    for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; puff(s.x, s.y - s.z - 5, Math.cos(a) * 70, Math.sin(a) * 40, i % 2 ? 'rgba(255,236,200,A)' : 'rgba(255,190,210,A)', 0, 0, .9, 1); }
    if (C) hint('calm', `${K.name} is calm.`, 2.4); }
  else if (!rage && !heavy && s.state !== 'dazed') { s.state = 'hurt'; s.t = fin ? .4 : .5; s.backAfter = fin || mv === 'dash' ? .7 : .35; }
}
function fxStep(rdt) { for (let i = fx.length - 1; i >= 0; i--) { const f = fx[i]; f.t += rdt; if (f.t >= f.max) { fx.splice(i, 1); continue; }
  if ((f.k === 'star' || f.k === 'spark') && f.t > 0) { f.px = f.x; f.py = f.y; f.x += f.vx * rdt; f.y += f.vy * rdt; f.vx *= Math.pow(f.k === 'spark' ? .02 : .1, rdt); f.vy *= Math.pow(f.k === 'spark' ? .02 : .3, rdt); } } }
function drawFx(gnd = false) {                                                                   // gnd: only the rings that lie on the ground (drawn under him)
  for (const f of fx) { if (f.t < 0 || !!f.gnd !== gnd) continue; const q = f.t / f.max, al = 1 - q;
    if (f.k === 'ring') { const r = f.r0 + (f.r1 - f.r0) * (1 - (1 - q) ** 3), n = Math.ceil(Math.PI * 2 * r);
      g.fillStyle = `rgba(${f.col},${(al * .9).toFixed(2)})`;
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; g.fillRect(Math.round(f.x + Math.cos(a) * r), Math.round(f.y + Math.sin(a) * r * (f.sq || .72)), f.w, f.w); } }
    else if (f.k === 'burst') {                                                                // impact burst: short thick rays round a warm core
      const x = Math.round(f.x), y = Math.round(f.y), L = 3 + Math.round(3 * Math.min(1, q * 2.5));
      for (let i = 0; i < f.rays; i++) { const an = f.rot + i / f.rays * Math.PI * 2, cx = Math.cos(an), cy = Math.sin(an) * .8;
        for (let r = 2; r <= L; r++) { g.fillStyle = r === L ? `rgba(255,150,60,${(al * .9).toFixed(2)})` : `rgba(255,240,200,${al.toFixed(2)})`; g.fillRect(Math.round(x + cx * r), Math.round(y + cy * r), 1, 1); } }
      g.fillStyle = `rgba(255,176,80,${al.toFixed(2)})`; g.fillRect(x - 1, y - 1, 3, 3);
      g.fillStyle = `rgba(255,248,224,${al.toFixed(2)})`; g.fillRect(x, y - 1, 1, 3); g.fillRect(x - 1, y, 3, 1); }
    else if (f.k === 'spark') {                                                                // a hit spark: a short streak along its flight, bright head
      const n = Math.hypot(f.vx, f.vy) || 1, L = Math.min(4, 1 + n / 40), x = f.x, y = f.y;
      g.fillStyle = `rgba(${f.col},${(al * .55).toFixed(2)})`; for (let q = 1; q <= L; q++) g.fillRect(Math.round(x - f.vx / n * q), Math.round(y - f.vy / n * q), 1, 1);
      g.fillStyle = `rgba(${f.col},${al.toFixed(2)})`; g.fillRect(Math.round(x), Math.round(y), 1, 1); }
    else if (f.k === 'arc') {                                                                  // a whiff: a thin pale crescent of air, from the shoulder past the blow
      const cx = f.x, cy = f.y, r = Math.max(6, Math.hypot(f.ex - cx, f.ey - cy)), th = Math.atan2(f.ey - cy, f.ex - cx), n = Math.ceil(r * 2);
      for (let i = 0; i <= n; i++) { const k = i / n, an = th + f.s * (k - .5) * (f.big ? 2.2 : 1.5), a2 = al * (1 - Math.abs(k - .6) * 1.3); if (a2 <= .02) continue;
        g.fillStyle = `rgba(240,236,226,${(a2 * .75).toFixed(2)})`; g.fillRect(Math.round(cx + Math.cos(an) * (r + 1)), Math.round(cy + Math.sin(an) * (r + 1) * .8), 1, 1);
        if (f.big && k > .3) g.fillRect(Math.round(cx + Math.cos(an) * r), Math.round(cy + Math.sin(an) * r * .8), 1, 1); } }
    else { const x = Math.round(f.x), y = Math.round(f.y), tw = Math.sin(f.t * 22 + f.x) > -.2;
      g.fillStyle = `rgba(${f.col},${al.toFixed(2)})`; g.fillRect(x, y, 1, 1);
      if (tw && al > .3) { g.fillRect(x - 1, y, 1, 1); g.fillRect(x + 1, y, 1, 1); g.fillRect(x, y - 1, 1, 1); g.fillRect(x, y + 1, 1, 1); g.fillStyle = `rgba(255,255,255,${al.toFixed(2)})`; g.fillRect(x, y, 1, 1); } } }
}
// GUARDED: a pale hard shell round it: four corner brackets (dark-backed, pale face), snapping in 1px now and then
// v0.9.1: mode 'warn' = the half-strength blink before it guards; s.dflash > 0 = a deflect: the shell pops out 1px, white
function drawAura(s, bx, by, bw, bh, hot0, mode) {
  if (hot0 <= .5 && mode !== 'warn') return;                                                     // same switch point as the pips' colour
  const df = s.dflash > 0 && mode !== 'warn', p = df ? -1 : Math.sin(anim * 5 + s.i * 1.3) > .7 ? 1 : 0, x0 = bx - 3 + p, y0 = by - 3 + p, x1 = bx + bw + 2 - p, y1 = by + bh + 1 - p, L = 3;
  const dk = slip.k, hot = hot0 * (1 - dk);                                                     // v0.9: in the dream the shell dissolves into violet motes
  if (dk > .02) for (const [cx, cy, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) for (let k = 0; k <= L; k++) for (const [qx, qy] of [[cx + sx * k, cy], [cx, cy + sy * k]]) {
    const r = Math.sin(qx * 12.9898 + qy * 78.233 + s.i) * 43758.5453, fr = r - Math.floor(r), lift = Math.round(dk * (2 + fr * 6)), dr = Math.round((fr - .5) * dk * 4);
    g.fillStyle = `rgba(206,186,255,${(dk * (1 - dk * .6) * (fr > .3 ? .9 : .5)).toFixed(2)})`; g.fillRect(qx + dr, qy - lift, 1, 1); }
  if (hot <= .05) return;
  for (const [cx, cy, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) {
    g.fillStyle = `rgba(14,16,30,${(.85 * hot).toFixed(2)})`;                                       // dark backing so it reads on any ground
    g.fillRect(Math.min(cx, cx + sx * L) - (sx < 0 ? 0 : 0), cy - sy, L + 1, 1); g.fillRect(cx - sx, Math.min(cy, cy + sy * L), 1, L + 1);
    g.fillStyle = df ? '#ffffff' : `rgba(226,232,246,${hot.toFixed(2)})`;
    for (let k = 0; k <= L; k++) { g.fillRect(cx + sx * k, cy, 1, 1); g.fillRect(cx, cy + sy * k, 1, 1); }
    g.fillStyle = `rgba(255,255,255,${hot.toFixed(2)})`; g.fillRect(cx, cy, 1, 1); }
}
// mood pips over its head (like the hearts HUD): filled = steps still to calm; cool when OPEN, hot when GUARDED, red past its start
const openLook = s => Math.max(s.openK, s.state === 'dazed' ? 1 : 0, slip.cfg.allOpen ? slip.k : 0);   // how OPEN it reads (dazed and the dream count)
// v0.9 r2: three proper 5px yellow five-point stars, dark-outlined, wheeling round above its head (the far ones dimmer)
const DSTAR = ['..Y..', '..Y..', 'YYYYY', '.YYY.', '.Y.Y.'];
function dazeStars(s, cx, y) {
  const st = [];
  for (let i = 0; i < 3; i++) { const a = anim * 4 + i * 2.094; st.push([Math.round(cx + Math.cos(a) * 8), Math.round(y + Math.sin(a) * 2), Math.sin(a)]); }
  st.sort((p, q) => p[2] - q[2]);                                                                // far side first
  for (const [x, yy, z] of st) { const x0 = x - 2, y0 = yy - 2, front = z > -.2;
    g.fillStyle = '#2a1608';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) if (DSTAR[r][c] === 'Y') for (const [u, v] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const rr = r + v, cc = c + u; if (rr < 0 || rr > 4 || cc < 0 || cc > 4 || DSTAR[rr][cc] !== 'Y') g.fillRect(x0 + cc, y0 + rr, 1, 1); }
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) if (DSTAR[r][c] === 'Y') { g.fillStyle = front ? (r < 2 || (r === 2 && c === 2) ? '#fff6a8' : '#ffd23a') : (r < 3 ? '#d8b040' : '#a88024'); g.fillRect(x0 + c, y0 + r, 1, 1); } }
}
// v0.9 r2: each spirit's pips carry its own tint (o: OPEN fill, e: empty slot, g: glint) so three bars never read as one;
// GUARDED stays the shared hot pink and rage the red, so the state still reads at a glance. Rows cap at 6 pips (the 7th+
// wrap onto a 2nd row), and a bar that would sit over another spirit or bar stacks straight up (r3: never sideways).
const PIPT = {pip: {o: '#6ff0c4', e: '#1c4a44', g: '#eafff6'}, moss: {o: '#c6ec62', e: '#3a4a1e', g: '#f8ffe0'}, elder: {o: '#a4b0ff', e: '#30366e', g: '#f2f0ff'}};
const PIP_ROW = 6, pipQ = [];                                                                  // pipQ: bars queued by drawSpirit, drawn over the world
function spiritBox(t) { const G_ = t.K.grid, w = G_[0].length, h = G_.length, x = Math.round(t.x) - (w >> 1), y = Math.round(t.y - t.z) - h - 2; return [x, y, w, h + 3]; }
function drawPips(s, cx, y, al, placed = []) {                                                                // v0.9: each pip is two halves (a jab chips one half)
  const U = s.U || 1, pw = U > 1 ? 4 : 3, slots = Math.ceil(Math.max(s.start, s.steps) / U), op = openLook(s) > .5, st = Math.ceil(s.start / U);
  const T = PIPT[s.kind] || PIPT.pip, per = Math.min(PIP_ROW, slots), rows = Math.ceil(slots / PIP_ROW), w = per * (pw + 1) + 1;
  let top = y - (rows - 1) * 4, x0 = cx - (w >> 1);                                              // extra rows grow upward, away from its head
  // v0.9 r3: the bar stays CENTRED on its own head, always (never side-stepped toward a neighbour). If it would sit on
  // another spirit (its shell brackets included, 3px round the body) or on a bar already placed, it stacks straight UP.
  const H = rows * 4 + 3, hitB = bt => spirits.some(t => { if (t === s || (t.state === 'calm' && t.calmK >= 1)) return false; const [bx, by, bw, bh] = spiritBox(t);
      return x0 - 1 < bx + bw + 3 && x0 + w + 1 > bx - 3 && bt - 2 < by + bh + 2 && bt - 2 + H > by - 3; }),
    hitP = bt => placed.some(([px, py, pw2, ph]) => x0 - 1 < px + pw2 && x0 + w + 1 > px && bt - 2 < py + ph && bt - 2 + H > py);
  if (hitB(top) || hitP(top)) { let dy = 0; while (dy < 30 && (hitB(top - dy) || hitP(top - dy))) dy++;
    if (dy >= 30) { dy = 0; while (dy < 40 && hitP(top - dy)) dy++; }                                // no spot clear of both: at least never on another bar
    top -= dy; }
  placed.push([x0, top - 2, w, H]);
  g.globalAlpha = al; g.fillStyle = '#1a0f0a'; g.fillRect(x0, top - 1, w, rows * 4 + 1); g.fillRect(x0 + 1, top - 2, w - 2, rows * 4 + 3);
  const body = rage => rage ? '#ff3048' : op ? T.o : '#ff5a80', glint = rage => rage ? '#ffb0b8' : op ? T.g : '#ffd0dc';
  for (let i = 0; i < slots; i++) { const r = Math.floor(i / PIP_ROW), c = i % PIP_ROW, inRow = Math.min(PIP_ROW, slots - r * PIP_ROW);
    const px = x0 + 1 + c * (pw + 1) + (((per - inRow) * (pw + 1)) >> 1), py = top + r * 4, rage = i >= st, have = Math.max(0, Math.min(U, s.steps - i * U));
    g.fillStyle = T.e; g.fillRect(px, py, pw, 3);
    if (have > 0) { const fw = have >= U ? pw : Math.round(pw * have / U); g.fillStyle = body(rage); g.fillRect(px, py, fw, 3); g.fillStyle = glint(rage); g.fillRect(px, py, 1, 1); }
    if (s.soft > 0) { const lo = s.steps, hi = s.steps + (s.lastDrop || 1);                     // the part just calmed flashes white
      for (let u = 0; u < U; u++) { const k = i * U + u; if (k >= lo && k < hi) { g.fillStyle = `rgba(255,255,255,${Math.min(1, s.soft * 2).toFixed(2)})`; g.fillRect(px + Math.round(u * pw / U), py, Math.round(pw / U), 3); } } } }
  g.globalAlpha = 1;
}
// the slip meter: a violet bar on its own small keycap plate under the hearts, a crescent (dream) icon at its left
const MOON = ['.oo.', 'oMo.', 'oM..', 'oMo.', '.oo.'];
function drawSlipMeter(x, y) {
  const pw = HMAX * 8 + 6 + 18, w = pw - 15, c = slip.cfg, f = Math.round(w * slip.meter), bx = x + 11, by = y + 3;
  keyPlate(x, y, pw, 9);
  const hot = slip.counterT > 0 || hero.cp > 0, blink = hot && Math.sin(performance.now() / 70) > 0;
  MOON.forEach((r, j) => { for (let k = 0; k < 4; k++) { const ch = r[k]; if (ch === '.') continue;
    g.fillStyle = ch === 'o' ? (blink ? '#ffffff' : '#c8b0ff') : (blink ? '#ffffff' : '#efe6ff'); g.fillRect(x + 4 + k, y + 2 + j, 1, 1); } });
  g.fillStyle = '#080a14'; g.fillRect(bx - 1, by - 1, w + 2, 5); g.fillStyle = '#2c2a4a'; g.fillRect(bx, by, w, 3);
  const live = slip.on ? .75 + .25 * Math.sin(performance.now() / 90) : 1;
  g.fillStyle = slip.meter < c.minStart && !slip.on ? '#7a64a8' : `rgba(${slip.on ? '214,192,255' : '180,148,255'},${live.toFixed(2)})`; g.fillRect(bx, by, f, 3);
  g.fillStyle = '#efe6ff'; g.fillRect(bx, by, f, 1);
  if (slip.gain > 0) {                                                                             // v0.9: a calm hit just fed it: the new part flashes, a "+" pops
    const g0 = Math.round(w * slip.gainFrom), bl = Math.floor(slip.gain * 14) % 2 === 0;
    g.fillStyle = bl ? '#ffffff' : '#e6dcff'; g.fillRect(bx + g0, by - (bl ? 1 : 0), Math.max(1, f - g0), 3 + (bl ? 1 : 0));
    const px = bx + f + 2, py = y - 1 - Math.round((.7 - slip.gain) * 6); g.fillStyle = '#080a14'; g.fillRect(px - 1, py, 5, 3); g.fillRect(px, py - 1, 3, 5);
    g.fillStyle = '#ffffff'; g.fillRect(px, py + 1, 3, 1); g.fillRect(px + 1, py, 1, 3); }
  if (hot) { g.fillStyle = '#ffffff'; g.fillRect(x + 9, y + 1, 1, 1); g.fillRect(x + 3, y + 7, 1, 1); }
}
// the dream layer: violet tint, soft vignette, drifting motes; shimmer on the way out; flash on a perfect slip
function dreamOverlay() {
  g.setTransform(1, 0, 0, 1, 0, 0); const k = slip.k;
  if (k > 0) {
    g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgb(${Math.round(255 - 80 * k)},${Math.round(255 - 105 * k)},255)`; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(70,30,120,${(.14 * k).toFixed(3)})`; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'source-over';
    const vg = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .3, W / 2, H / 2, Math.hypot(W, H) * .55);
    vg.addColorStop(0, 'rgba(24,8,48,0)'); vg.addColorStop(1, `rgba(24,8,48,${(.62 * k).toFixed(3)})`); g.fillStyle = vg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 28; i++) { const x = (i * 53.7 + anim * 6 * (1 + i % 3)) % W, y = (i * 37.3 + Math.sin(anim + i) * 8 + H) % H;
      g.fillStyle = `rgba(225,205,255,${(.55 * k * (.5 + .5 * Math.sin(anim * 3 + i))).toFixed(2)})`; g.fillRect(x | 0, y | 0, 1, 1); } }
  if (slip.shimmer > 0) { const q = slip.shimmer / .35;
    for (let y = 0; y < H; y += 2) { const dx = Math.round(Math.sin(y * .35 + slip.shimmer * 60) * 2 * q); if (dx) g.drawImage(cv, 0, y, W, 2, dx, y, W, 2); }
    g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(150,110,230,${(.18 * q).toFixed(3)})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
  if (slip.flash > 0) { g.fillStyle = `rgba(236,224,255,${Math.min(.45, slip.flash * 4.5).toFixed(3)})`; g.fillRect(0, 0, W, H); }
}
// faint violet afterimages while slipping
const ghostPool = Array.from({length: 9}, () => { const c = document.createElement('canvas'); c.width = PCF.w; c.height = PCF.h; return c; }); let ghostI = 0;
function snapGhost() {
  if (!slip.on || slip.ghostT > 0 || hero.down) return; slip.ghostT = .07;
  const c = ghostPool[ghostI++ % ghostPool.length], cg = c.getContext('2d');
  const [sc, sox, soy] = heroSpr(); cg.globalCompositeOperation = 'source-over'; cg.clearRect(0, 0, c.width, c.height); cg.drawImage(sc, 0, 0);
  cg.globalCompositeOperation = 'source-atop'; cg.fillStyle = 'rgba(176,140,255,.7)'; cg.fillRect(0, 0, c.width, c.height); cg.globalCompositeOperation = 'source-over';
  slip.ghosts.push({c, ox: sox, oy: soy, x: Math.round(hero.x), y: Math.round(hero.y - (hero.z || 0)), a: .4}); if (slip.ghosts.length > 8) slip.ghosts.shift();
}
function drawGhosts() { for (const gh of slip.ghosts) { g.globalAlpha = Math.max(0, gh.a); g.drawImage(gh.c, gh.x - (gh.ox || 8), gh.y - (gh.oy || 27)); } g.globalAlpha = 1; }
function counterGlow() { const p = performance.now() / 60;
  glow(hero.x, hero.y - 12, 16, 'rgba(190,150,255,A)', .4 + .15 * Math.sin(p));
  const [dx] = DIRV[hero.dir], fx_ = Math.round(hero.x + dx * 6), fy_ = Math.round(hero.y - 10);
  g.fillStyle = Math.sin(p * 2) > 0 ? '#ffffff' : '#d4c0ff'; g.fillRect(fx_, fy_ - 1, 1, 3); g.fillRect(fx_ - 1, fy_, 3, 1); }

// ---- drawing the spirits ------------------------------------------------------------------------------------------
const hex = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const mixc = (a, b, k) => { const A_ = hex(a), B_ = hex(b); return `rgb(${A_.map((v, i) => Math.round(v + (B_[i] - v) * k)).join(',')})`; };
const spc = document.createElement('canvas'); spc.width = 40; spc.height = 40; const sg = spc.getContext('2d');
function drawSpirit(s) {
  const K = s.K, G_ = K.grid, w = G_[0].length, h = G_.length;
  const wind = s.state === 'windup', shake = 0, leanDir = s.x >= hero.x ? 1 : -1;                  // wind-up: squash + lean back, away from him
  const bob = Math.round(Math.sin(s.bob) * (s.state === 'calm' ? 2 : 1.5));
  const lift = 0;
  const ox = Math.round(s.x) - (w >> 1) + shake, oy = Math.round(s.y - s.z) - h + bob - lift;
  // ground shadow: one flat tone, pixel ellipse, smaller and further below the higher it floats
  const sk = Math.max(.45, 1 - (s.z + lift) / 40), srx = Math.round(3 * sk + K.r * .4), sry = Math.max(1, Math.round(2 * sk)), sx0 = Math.round(s.x) + (s.z > 6 ? 1 : 0), sy0 = Math.round(s.y) + 1;
  g.fillStyle = 'rgba(4,8,10,.42)';
  for (let j = -sry; j <= sry; j++) { const hw = Math.round(srx * Math.sqrt(Math.max(0, 1 - (j / (sry + .5)) ** 2))); g.fillRect(sx0 - hw, sy0 + j, hw * 2 + 1, 1); }
  const [, C] = calmCfg(s), live = C && s.state !== 'calm', ol = openLook(s), ok = live ? ol : 1, hot = live ? 1 - ol : 0, hotShell = live ? 1 - Math.max(s.openK, s.state === 'dazed' ? 1 : 0) : 0;
  let gc = s.calmK > 0 ? K.glow.map((v, i) => Math.round(v + ([255, 214, 196][i] - v) * s.calmK * .4)) : K.glow;
  if (live) gc = gc.map((v, i) => Math.round(v + ([185, 225, 255][i] - v) * ok * .7 + ([150, 160, 190][i] - v) * hot * .5));   // OPEN: soft cool, GUARDED: cooled, shelled
  stepGlow(s.x, s.y + 1, 6 + K.r * .8, 2, gc.join(','), .07 + (wind ? .05 : 0));                            // its light on the ground
  stepGlow(s.x, oy + h / 2, 5 + K.r, 4 + K.r * .8, gc.join(','), (wind ? .11 : .06) + (live && ok > .5 ? .05 * ok : 0) + (Math.sin(anim * 3 + s.i) > .3 ? .02 : 0));   // 2-ring halo (OPEN: a touch brighter)
  const fl = s.flash > 0, cK = s.calmK * .35;                                                  // calm: keep its own hue, only warmed a touch
  const col = ch => { if (fl) return ch === 'e' ? K.col.e : '#ffffff'; if (live && s.rflash > 0 && Math.floor(s.rflash * 20) % 2 === 0) return ch === 'e' ? '#3a0a14' : ch === 'O' ? '#5a0a1a' : '#ff5a6a'; const base = K.col[ch] || K.col.L;
    if (ch === 'e' && wind) return '#ff3a5a';
    if (ch === 'c') return s.calmK > 0 ? mixc(K.col.L, CALM_COL.c, s.calmK) : K.col.L;
    return s.calmK > 0 ? mixc(base, CALM_COL[ch] || CALM_COL.L, cK) : base; };
  const sway = (r) => r > h - 5 ? Math.round(Math.sin(anim * 5 + s.i + r * .5) * (r - (h - 5)) * .5) : 0;
  const has = (x, y) => y >= 0 && y < h && x >= 0 && x < w && G_[y][x] !== '.';
  // drawn 1:1 into a small buffer (2px margin), then blitted (squashed on the wind-up) with nearest-neighbour scaling
  const M = 2, c = sg; c.clearRect(0, 0, 40, 40);
  const outline = live && s.rflash > 0 ? '#ff2a4a' : s.calmK > 0 ? mixc(K.col.O, CALM_COL.O, cK) : K.col.O;
  c.fillStyle = outline;                                                                      // outline stays on a hit flash too
  const isOut = (x, y) => !has(x, y) && (has(x - 1, y) || has(x + 1, y) || has(x, y - 1) || has(x, y + 1));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (isOut(x, y)) { c.globalAlpha = y > h - 4 ? .35 : hot > .5 || fl ? .95 : .8; c.fillRect(M + x + sway(y), M + y, 1, 1); }
  if (wind && Math.sin(anim * 22) > -.2) {                                                    // wind-up: a 1px red outline, pulsing
    c.fillStyle = '#ff2a4a'; c.globalAlpha = .9;
    for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) if (!has(x, y) && !isOut(x, y) && (isOut(x - 1, y) || isOut(x + 1, y) || isOut(x, y - 1) || isOut(x, y + 1)) && y < h - 3) c.fillRect(M + x + sway(y), M + y, 1, 1); }
  const armsUp = wind && s.kind === 'moss';
  const eyes = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let ch = G_[y][x]; if (ch === '.') continue;
    if (s.kind === 'moss' && (y === 8 || y === 9 || y === 10) && (x < 3 || x > w - 4) && armsUp) continue;
    if (ch === 'e' && !(G_[y + 1] && G_[y + 1][x] === 'e')) eyes.push([x, y]);
    if (ch === 'e' && s.calmK > .5 && !fl) {                                                  // happy eyes: ^ ^
      if (G_[y - 1] && G_[y - 1][x] === 'e') ch = 'W'; else { c.globalAlpha = 1; c.fillStyle = col('e'); c.fillRect(M + x, M + y, 1, 1); c.fillRect(M + x - 1, M + y + 1, 1, 1); c.fillRect(M + x + 1, M + y + 1, 1, 1); continue; } }
    if (ch === 'e' && live && ok > .5 && !wind && !fl && G_[y + 1] && G_[y + 1][x] === 'e') ch = 'W';   // OPEN: relaxed, half-lidded eyes
    if (ch === 'c' && s.calmK < .3) ch = 'W';
    if (ch === 'W' && (x > w * .64 || y > h * .74)) ch = 'L'; else if (ch === 'L' && x > w * .78 && y > 2) ch = 'M';
    if (fl && ch === 'e') { c.globalAlpha = 1; c.fillStyle = col('e'); c.fillRect(M + x + sway(y), M + y, 1, 1); continue; }
    c.globalAlpha = y > h - 3 ? .55 : y > h - 5 ? .8 : .96; c.fillStyle = col(ch); c.fillRect(M + x + sway(y), M + y, 1, 1); }
  if (armsUp) { c.globalAlpha = 1; c.fillStyle = col('L'); for (const sx of [0, w - 1]) for (let y = 3; y < 8; y++) c.fillRect(M + sx, M + y, 1, 1); }
  if (s.calmK > .3 && !fl) { c.globalAlpha = Math.min(1, (s.calmK - .3) * 2); c.fillStyle = '#ff8aa8';   // calm: a blush under each eye
    for (const [x, y] of eyes) { const d = x < w / 2 ? -1 : 1; c.fillRect(M + x + d, M + y + 2, 1, 1); c.fillRect(M + x + d * 2, M + y + 2, 1, 1); } }
  c.globalAlpha = 1;
  const bw = w + 2 * M, bh = h + 2 * M;
  if (wind) {                                                                                 // wind-up: squashed 2px (wider, feet kept), leaning back away from him
    const dh = bh - 2, dw = bw + 2;
    for (let j = 0; j < dh; j++) { const sr = Math.min(bh - 1, Math.floor(j * bh / dh)), lx = leanDir * Math.round(2.4 * (1 - j / dh));
      g.drawImage(spc, 0, sr, bw, 1, ox - M - 1 + lx, oy - M + 2 + j, dw, 1); }
  } else g.drawImage(spc, 0, 0, bw, bh, ox - M, oy - M, bw, bh);
  if (live && (hotShell > .05 || s.dflash > 0)) drawAura(s, ox, oy + (wind ? 2 : 0), w, h - (wind ? 2 : 0), Math.max(hotShell, s.dflash > 0 ? 1 : 0));
  else if (live && s.warn && slip.k < .02) { const wT = ENCOUNTERS[s.enc].warnT, q = 1 - Math.max(0, s.ph) / wT;   // v0.9.1: about to guard - blink in 3x at half strength
    if (Math.floor(q * 6) % 2 === 0) drawAura(s, ox, oy, w, h, .5, 'warn'); }
  if (live && s.state === 'dazed') dazeStars(s, Math.round(s.x), oy - 4);
  const pipY = oy - 9 - (s.kind === 'elder' ? 1 : 0) - (live && s.state === 'dazed' ? 5 : 0);   // dazed: the bar lifts over the stars                                         // lifted clear of horns and leaves
  if (C && (s.state !== 'calm' || s.calmK < 1)) pipQ.push([s, Math.round(s.x), pipY, s.state === 'calm' ? 1 - s.calmK : 1]);   // drawn over the world (and the dream tint) in draw()
  if (s.alert > 0 && s.state === 'notice') {                                                 // "!" pops over its head when it notices you
    const ax = Math.round(s.x), ay = pipY - 9 - Math.round((.55 - s.alert) * 6);
    g.fillStyle = '#1a0f0a'; g.fillRect(ax - 1, ay - 1, 3, 7); g.fillStyle = '#fff3dc'; g.fillRect(ax, ay, 1, 3); g.fillRect(ax, ay + 4, 1, 1); }
}
// a heart dropped by a calmed spirit: bobbing, softly glowing, restores two hearts
function drawHeartPickup(o) { const b = o.z > 0 ? 0 : Math.round(Math.sin(anim * 3.4 + o.x) * 1.5), x = Math.round(o.x), y = Math.round(o.y - o.z) - 6 + b;
  g.fillStyle = 'rgba(4,8,10,.35)'; g.fillRect(x - 2, Math.round(o.y), 5, 1);
  stepGlow(x, y, 6, 5, '255,120,110', .3 + (Math.sin(anim * 4) > 0 ? .08 : 0));
  HEART.forEach((r, j) => { for (let k = 0; k < 7; k++) { const ch = r[k]; if (ch === '.') continue;
    g.fillStyle = ch === 'o' ? '#1a0f0a' : ch === 'H' ? '#ffe8dc' : '#e0483e'; g.fillRect(x - 3 + k, y - 3 + j, 1, 1); } });
  if (Math.sin(anim * 2 + o.x) > .7) { g.fillStyle = '#ffffff'; g.fillRect(x + 4, y - 4, 1, 1); } }
function drawShot(o) { const x = Math.round(o.x), y = Math.round(o.y - o.z);
  g.fillStyle = 'rgba(4,8,10,.3)'; g.fillRect(x - 2, Math.round(o.y), 5, 1);
  stepGlow(x, y, 5, 4, o.col.join(','), .4);
  g.fillStyle = `rgb(${o.col.join(',')})`; g.fillRect(x - 1, y - 1, 3, 3); g.fillStyle = '#ffffff'; g.fillRect(x, y, 1, 1); }
function drawOrb(o) { if (o.taken) return; if (o.kind === 'heart') return drawHeartPickup(o); const b = o.z > 0 ? 0 : Math.round(Math.sin(anim * 3 + o.x) * 1.5), x = Math.round(o.x), y = Math.round(o.y - o.z) - 5 + b;
  g.fillStyle = 'rgba(4,8,10,.35)'; g.fillRect(x - 2, Math.round(o.y), 5, 1);
  stepGlow(x, y, 6, 5, o.col.join(','), .32 + (Math.sin(anim * 4) > 0 ? .08 : 0));
  g.fillStyle = '#1a2a30'; g.fillRect(x - 2, y - 1, 5, 3); g.fillRect(x - 1, y - 2, 3, 5);
  g.fillStyle = `rgb(${o.col.join(',')})`; g.fillRect(x - 1, y - 1, 3, 3); g.fillStyle = '#ffffff'; g.fillRect(x - 1, y - 1, 1, 1);
  if (Math.sin(anim * 2 + o.x) > .7) { g.fillStyle = '#ffffff'; g.fillRect(x + 3, y - 4, 1, 1); } }
// ---- HUD: hearts and the orb count on a small keycap plate (navy fill, light rim, rounded corners, like the key prompts) --
const ORB_ICON = ['..ooo..', '.oWGGo.', 'oWGGGgo', 'oGGGGgo', 'oGGGggo', '.oggggo', '..ooo..'].map(r => r.length < 7 ? r + '.' : r);
const HEART = ['.oo.oo.', 'oRHoRRo', 'oHRRRRo', 'oRRRRRo', '.oRRRo.', '..oRo..', '...o...'];
// a proper 3x5 pixel font: round 0 / 6 / 8 / 9, open 2 / 3 / 5, so a zero never reads as a hollow box
const DIGITS = {0: ['.xxx.', 'xx.xx', 'xx.xx', 'xx.xx', '.xxx.'], 1: ['.x.', 'xx.', '.x.', '.x.', 'xxx'], 2: ['xx.', '..x', '.x.', 'x..', 'xxx'], 3: ['xx.', '..x', '.x.', '..x', 'xx.'],
  4: ['x.x', 'x.x', 'xxx', '..x', '..x'], 5: ['xxx', 'x..', 'xx.', '..x', 'xx.'], 6: ['.xx', 'x..', 'xx.', 'x.x', '.x.'], 7: ['xxx', '..x', '.x.', '.x.', '.x.'], 8: ['.x.', 'x.x', '.x.', 'x.x', '.x.'], 9: ['.x.', 'x.x', '.xx', '..x', 'xx.']};
function keyPlate(x, y, w, h) {                       // keycap language: dark edge, light rim, navy face, a 2px darker base lip, 1px rounded corners
  g.fillStyle = '#080a14'; g.fillRect(x - 1, y, w + 2, h + 2); g.fillRect(x, y - 1, w, h + 4);
  g.fillStyle = '#0e1122'; g.fillRect(x, y + h - 1, w, 2);                       // base lip (the key's side)
  g.fillStyle = '#4a5488'; g.fillRect(x + 1, y, w - 2, 1); g.fillRect(x, y + 1, 1, h - 2);   // light rim, top + left
  g.fillStyle = '#2c3254'; g.fillRect(x + w - 1, y + 1, 1, h - 2); g.fillRect(x + 1, y + h - 2, w - 2, 1);
  g.fillStyle = '#161a30'; g.fillRect(x + 1, y + 1, w - 2, h - 3);
}
function drawHUD() {
  const x0 = 4, y0 = 4, pw = HMAX * 8 + 6 + 18, ph = 12, hw = HMAX * 8;
  keyPlate(x0, y0, pw, ph);
  const hp = heartPulse > 0 && Math.floor(heartPulse * 12) % 2 === 0;                                   // picked up a heart: the two new ones blink white
  for (let i = 0; i < HMAX; i++) { const full = i < hearts, fresh = hp && i >= hearts - 2 && full, hx_ = x0 + 3 + i * 8, hy_ = y0 + 2 + (i === hearts - 1 && hero.inv > .6 ? -1 : 0) - (fresh ? 1 : 0);
    HEART.forEach((r, j) => { for (let k = 0; k < 7; k++) { const ch = r[k]; if (ch === '.') continue;
      g.fillStyle = ch === 'o' ? '#080a14' : !full ? '#2c3254' : fresh ? (ch === 'H' ? '#ffffff' : '#ffb0a0') : ch === 'H' ? '#ffd8c8' : '#e0483e'; g.fillRect(hx_ + k, hy_ + j, 1, 1); } }); }
  g.fillStyle = '#2c3254'; g.fillRect(x0 + hw + 3, y0 + 2, 1, ph - 5);
  const ox = x0 + hw + 9, oy = y0 + 5, pul = hudPulse > 0 ? 1 : 0;
  if (pul) { g.fillStyle = 'rgba(160,255,210,.45)'; g.fillRect(ox - 3, oy - 3, 7, 7); }      // pickup pulse: a flat pixel halo, inside the plate
  ORB_ICON.forEach((r, j) => { for (let k = 0; k < 7; k++) { const ch = r[k]; if (ch === '.') continue;      // a round orb: outline, body, rim shade, glint
    g.fillStyle = ch === 'o' ? '#080a14' : ch === 'W' ? '#ffffff' : ch === 'G' ? '#9ef0c8' : '#4aa888'; g.fillRect(ox - 3 + k, oy - 3 + j, 1, 1); } });
  const d = DIGITS[Math.min(9, orbCount)]; g.fillStyle = '#e8ecff';
  d.forEach((r, j) => { for (let k = 0; k < r.length; k++) if (r[k] === 'x') g.fillRect(ox + 6 + k, oy - 2 + j - pul, 1, 1); });
  drawSlipMeter(x0, y0 + ph + 4);
}
// ---- dodge: a quick hop in the facing (or held) direction, ~0.3s of invulnerability, dust ---------------------------
function startDodge() {
  if (hero.dodge || pending || hero.down || (hero.dodgeCd || 0) > 0 || !SCENES[scene].dodge || hitstop > 0) return;
  if (hero.punch || hero.charge != null) { hero.punch = 0; hero.charge = null; hero.charged = false; hero.hitDone = false; hero.combo = 0; hero.comboT = 0; }   // v0.9: a dodge cancels any attack
  let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
  if (!ix && !iy) [ix, iy] = DIRV[hero.dir]; else hero.dir = DIRS[ix + ',' + iy];
  const m = Math.hypot(ix, iy); hero.dodge = {t: 0, dur: .3, dx: ix / m, dy: iy / m}; hero.inv = Math.max(hero.inv || 0, .32); hero.trail = [];
  for (let i = 0; i < 6; i++) puff(hero.x - ix * 3 + (Math.random() - .5) * 6, hero.y, -ix * 24 + (Math.random() - .5) * 24, -iy * 12 - Math.random() * 6, 'rgba(206,190,150,A)', 0, 0, .45, Math.random() < .4 ? 2 : 1);
}
function dodgeStep(dt) {
  const D_ = hero.dodge; if (!D_) return false;
  D_.t += dt; const k = Math.min(1, D_.t / D_.dur), v = 200 * (1 - k) ** 1.4 + 26;
  const nx = hero.x + D_.dx * v * dt, ny = hero.y + D_.dy * v * dt;
  if (free(nx, ny)) { hero.x = nx; hero.y = ny; } else if (free(nx, hero.y)) hero.x = nx; else if (free(hero.x, ny)) hero.y = ny;
  hero.z = Math.sin(Math.PI * k) * 5; hero.trail.push([hero.x, hero.y - hero.z, .22]);
  if (k >= 1) { hero.dodge = null; hero.z = 0; hero.dodgeCd = .2; hero.dashOk = DASH_WIN;
    for (let i = 0; i < 5; i++) puff(hero.x + (Math.random() - .5) * 8, hero.y, (Math.random() - .5) * 40, Math.random() * 4, 'rgba(206,190,150,A)', 0, 0, .4, 1); }
  return true;
}
// ---- generic y-sorted pass for the new scenes: live items + any occluder object overlapping one of them -----------
function drawSorted(items, occl, atl, a, b, t) {
  const hx = hero.x, hy = hero.y; let ghost = false;
  const list = items.map(o => ({k: o.y, d: o.d, hero: o.hero,                                    // a moving stone in front of him gets the same x-ray ghost
    tall: !!o.occ && o.y > hy && !(hx + 6 < o.x - o.hw || hx - 6 > o.x + o.hw) && hy > o.y - o.hh + 4}));
  for (const [ax, ay, w, h, ox, oy, foot] of occl) {
    let hit = false;
    for (const it of items) { if (it.x + it.hw < ox || it.x - it.hw > ox + w || it.y < oy || it.y - it.hh > oy + h) continue; hit = true; break; }
    if (!hit) continue;
    const overHero = !(hx + 8 < ox || hx - 8 > ox + w || hy < oy || hy - 28 > oy + h);
    let k = overHero ? frontY(foot, hx) : Math.max(...foot.map(p => p[1]));
    if (overHero && h > 30) { let lo = Infinity, hi = -Infinity; for (const [px] of foot) { lo = Math.min(lo, px); hi = Math.max(hi, px); }   // a canopy: its overlap is cut off
      if (hi - lo <= 12 && (hx < lo - 1 || hx > hi + 1)) k -= 7; }                                // at the trunk base line, so beside the trunk he stays in front
    list.push({k: k - .01, d: () => layer(atl, a, b, t, im => g.drawImage(im, ax, ay, w, h, ox, oy, w, h)), tall: overHero && oy < hy - 20 && h > 30 && hy < k});
  }
  list.sort((p, q) => p.k - q.k);
  for (const e of list) { e.d(); if (e.tall) ghost = true; }
  if (ghost && !hero.down) { g.globalAlpha = .38; blitHero(hx, hy - (hero.z || 0)); g.globalAlpha = 1; }
}
function heroItem(sheets, a, b, t, lights) { return {x: hero.x, y: hero.y, hw: 8, hh: 30, hero: true, d: () => {
  const n_ = scene === 'dungeon' ? 1 : null;
  g.fillStyle = scene === 'dungeon' ? 'rgba(4,6,10,.45)' : 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(Math.round(hero.x) + (scene === 'dungeon' ? (hero.x > FIRE_[0] ? 2 : -2) : 3), Math.round(hero.y) + 1, hero.z > 1 ? 5 : 7, 2, 0, 0, Math.PI * 2); g.fill();
  drawGhosts();
  if (hero.trail) { for (const tr of hero.trail) { tr[2] -= 1 / 60; if (tr[2] > 0) { g.globalAlpha = tr[2]; blitHero(tr[0], tr[1]); } } g.globalAlpha = 1; hero.trail = hero.trail.filter(tr => tr[2] > 0); }
  drawHero(sheets, a, b, t, lights); snapGhost(); if (slip.counterT > 0 || hero.cp > 0) counterGlow(); }}; }
// ---- drawing the stone circle ---------------------------------------------------------------------------------------
function layerA(imgs, a, b, t, al, fn) { g.globalAlpha = al; fn(imgs[a]); if (t > 0) { g.globalAlpha = al * t; fn(imgs[b]); } g.globalAlpha = 1; }
function drawCircle(a, b, t, n, cx, cy, near) {
  const C = img.circle;
  layer(C.bg, a, b, t, im => g.drawImage(im, cx, cy, W, H, 0, 0, W, H));
  if (rune.bgK > 0) layerA(C.bgOpen, a, b, t, rune.bgK, im => g.drawImage(im, cx, cy, W, H, 0, 0, W, H));
  g.setTransform(1, 0, 0, 1, -cx, -cy);
  const pulse = .75 + .25 * Math.sin(anim * 2.3), live = rune.state === 'intact' || rune.state === 'crack';
  const runeK = rune.state === 'intact' ? 1 : rune.state === 'crack' ? 1 + rune.t * 2 : 0;
  // rune light on the paving, stronger at night
  if (live) stepGlow(MONO[0], MONO[1] + 3, 34, 12, '90,200,255', (.07 + .16 * n) * pulse * Math.min(2, runeK));
  if (rune.state === 'sink' || rune.state === 'open') {                                  // cold light breathing up out of the stair
    const k = rune.state === 'open' ? 1 : rune.sink;
    stepGlow((HOLE[0] + HOLE[2]) / 2, HOLE[1] + 5, 9, 3, '110,170,230', .16 * n * k);       // no sparkles: only a faint cold breath at night
  }
  const rc = CI.rects, strip = C.strip;
  const items = [];
  // the monolith: sinks into its shaft (clipped at its base line), trembling
  if (rune.sink < 1) { const [sx, sy, w, h, ox, oy] = rc[0], dy = Math.round(rune.sink * (h + 2)), jx = rune.state === 'sink' ? Math.round(Math.sin(anim * 47) * .8) : 0;
    items.push({x: MONO[0], y: MONO[1], hw: 12, hh: h - dy, occ: true, d: () => {
      g.save(); g.beginPath(); g.rect(ox - 4, oy - 4, w + 8, h + 4 - (oy + h - MONO[1] - 2)); g.clip();
      layer(strip, a, b, t, im => g.drawImage(im, sx, sy, w, h, ox + jx, oy + dy, w, h));
      if (live || rune.state === 'sink') drawGlyphs(jx, dy, runeK, pulse);
      g.restore(); }}); }
  CI.flanks.forEach(([fdx, fby, slide], i) => { const [sx, sy, w, h, ox, oy] = rc[1 + i], dx = Math.round(slide * rune.slide);
    items.push({x: MONO[0] + fdx + dx, y: fby - .5, hw: 8, hh: h, occ: true, d: () => layer(strip, a, b, t, im => g.drawImage(im, sx, sy, w, h, ox + dx, oy, w, h))}); });   // own foot line, x-ray ghost when he's behind
  const cool = live ? [[MONO[0], MONO[1] - 20, (.12 + .3 * n) * Math.max(0, 1 - Math.hypot(hero.x - MONO[0], hero.y - MONO[1] - 8) / 40), '120,210,255']] : [];
  items.push(heroItem(sheet, a, b, t, cool));
  items.push({x: CI.fox[0], y: CI.fox[1], hw: 8, hh: 12, d: () => drawFox(CI.fox[0], CI.fox[1], n)});
  drawFx(true);
  drawSorted(items, CI.occl, C.atlas, a, b, t);
  drawParts(); drawFx();
  if (CI.candle) { const [qx, qy] = CI.candle, fk = Math.sin(anim * 11) * Math.sin(anim * 7.3 + 1);              // the candle stub at the offering bowl
    g.fillStyle = fk > .2 ? '#fff4c0' : '#ffd070'; g.fillRect(qx, qy - (fk > .5 ? 1 : 0), 1, 1); if (n > .3) stepGlow(qx, qy + 1, 7, 4, '255,190,90', .1 * n); }
  // the owl blinks now and then
  if (CI.owl) { const [ox, oy] = CI.owl; if ((anim % 3.7) < .14) { g.fillStyle = n > .5 ? '#3a3450' : '#8a5e3c'; g.fillRect(ox - 1, oy - 5, 1, 1); g.fillRect(ox + 1, oy - 5, 1, 1); }
    else if (n > .5) { g.fillStyle = 'rgba(255,214,110,.9)'; g.fillRect(ox - 1, oy - 5, 1, 1); g.fillRect(ox + 1, oy - 5, 1, 1); } }
  if (n < .5) bflies.forEach(f => { const tt = anim * .6 + f.p; f.x += Math.cos(tt * 1.3) * .35 + Math.sin(tt * .4) * .2; f.y += Math.sin(tt * 1.9) * .22;
    f.x = Math.max(150, Math.min(410, f.x)); f.y = Math.max(110, Math.min(290, f.y));
    const up = Math.sin(anim * 18 + f.p * 5) > 0, x = Math.round(f.x), y = Math.round(f.y - 8 + Math.sin(anim * 3 + f.p) * 2);
    g.fillStyle = 'rgba(20,14,40,.18)'; g.fillRect(x, Math.round(f.y), 2, 1);
    g.fillStyle = f.c; if (up) { g.fillRect(x - 1, y - 1, 1, 1); g.fillRect(x + 1, y - 1, 1, 1); } else { g.fillRect(x - 1, y, 1, 1); g.fillRect(x + 1, y, 1, 1); }
    g.fillStyle = '#3a2618'; g.fillRect(x, y, 1, 1); });
  if (n > .55) cflies.forEach(f => { f.x += Math.sin(anim * .9 + f.v) * .15; f.y += Math.cos(anim * .7 + f.p) * .1;
    const k = Math.max(0, Math.sin(anim * 2 + f.p * 3)) * (n - .5) * 2; if (k > .05) { g.fillStyle = `rgba(214,255,140,${k.toFixed(2)})`; g.fillRect(Math.floor(f.x), Math.floor(f.y), 1, 1); stepGlow(Math.floor(f.x), Math.floor(f.y), 3, 2, '190,255,120', k * .25); } });
  g.setTransform(1, 0, 0, 1, 0, 0);
  motes.forEach(m => { m.x = (m.x + m.s * .12) % W; const y = m.y + Math.sin(anim * .7 + m.p) * 3; const al = .3 + .25 * Math.sin(anim * 1.3 + m.p);
    g.fillStyle = n > .5 ? `rgba(200,215,255,${(al * .6).toFixed(2)})` : `rgba(255,232,180,${al.toFixed(2)})`; g.fillRect(Math.floor(m.x), Math.floor(y), 1, 1); });
}
// the fox by the dais: idles, ears twitch, the tail flicks up now and then
const FOX = ['..o.o...........', '.oLoLo..........', '.oOLOo..........', 'oeOOOOooooooo...', 'nWWOOOOLLLLLLo..', '.oWWWOOOOOOOODo.', '..ooWWOODDDDDo..', '...oKo.oKoooKo..', '...oKo..oK..oKo.', '...oo...oo..oo..'];
const FOXT = [['...........', '...........', '...ooo.....', 'ooOOOLo....', 'OOOOLWWo...', 'oOOLWWo....', '.oooo......'],
              ['...........', '....oo.....', '...oLWo....', 'oooOOWo....', 'OOOOOo.....', 'ooooo......', '...........'],
              ['....ooo....', '...oOLWo...', '..oOOLWo...', 'ooOOOoo....', 'OOOOo......', 'oooo.......', '...........']];
const FOXP = {o: '#3a1a0e', O: '#e0702a', L: '#f6a050', W: '#fbf2e0', D: '#b0501e', K: '#2a1a14', e: '#1a0f0a', n: '#1a0f0a'};
function drawFox(x, y, n) {
  const ph = anim % 5.2, tf = ph < .12 || (ph > .3 && ph < .42) ? 2 : ph < .3 ? 1 : 0, breath = Math.sin(anim * 2.2) > .6 ? 1 : 0;
  const ear = (anim % 3.3) < .1, x0 = x - 8, y0 = y - 10, dk = n > .5 ? .55 : n > .2 ? .8 : 1;
  g.fillStyle = 'rgba(20,14,40,.28)'; g.fillRect(x0 + 2, y, 13, 1); g.fillRect(x0 + 4, y + 1, 9, 1);
  g.globalAlpha = 1;
  const put = (c, px_, py_) => { g.fillStyle = dk < 1 && c !== 'e' && c !== 'n' && c !== 'o' ? mixc(FOXP[c], '#1a1830', 1 - dk) : FOXP[c]; g.fillRect(px_, py_, 1, 1); };
  FOXT[tf].forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== '.') put(r[i], x0 + 13 + i, y0 + j + 3); });
  FOX.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = r[i]; if (c === '.') continue; if (ear && j < 2 && i < 3) continue;
    put(c, x0 + i, y0 + j + (j >= 3 && j < 7 ? breath * 0 : 0)); } });
  if (ear) { put('o', x0 + 1, y0 + 1); put('L', x0 + 1, y0 + 2); }
}
// a crisp pixel halo: two flat stepped ellipses (outer faint, inner stronger), no smooth gradient
function stepGlow(x, y, rx, ry, rgb, al) {
  if (al <= 0) return; g.globalCompositeOperation = 'lighter';
  for (const [k, a2] of [[1, al * .55], [.62, al]]) { const RX = rx * k, RY = Math.max(1, Math.round(ry * k)); g.fillStyle = `rgba(${rgb},${a2.toFixed(3)})`;
    for (let j = -RY; j <= RY; j++) { const hw = Math.round(RX * Math.sqrt(Math.max(0, 1 - (j / (RY + .5)) ** 2))); if (hw > 0) g.fillRect(Math.round(x) - hw, Math.round(y) + j, hw * 2 + 1, 1); } }
  g.globalCompositeOperation = 'source-over';
}
let RH1 = null, RH2 = null;
function runeHalo(jx, dy, al) {                                                                  // two flat rings of light hugging each carved rune
  if (!RH1) { const S = new Set(CI.glyphs.map(([x, y]) => x + ',' + y)), r1 = new Set(), r2 = new Set();
    for (const [x, y] of CI.glyphs) for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const q = (x + a) + ',' + (y + b); if (S.has(q)) continue;
      if (Math.abs(a) + Math.abs(b) === 1) r1.add(q); else if (Math.abs(a) + Math.abs(b) === 2) r2.add(q); }
    for (const q of r1) r2.delete(q); RH1 = [...r1].map(s => s.split(',').map(Number)); RH2 = [...r2].map(s => s.split(',').map(Number)); }
  g.globalCompositeOperation = 'lighter';
  g.fillStyle = `rgba(110,220,255,${(al * .45).toFixed(3)})`; for (const [x, y] of RH2) g.fillRect(x + jx, y + dy, 1, 1);
  g.fillStyle = `rgba(110,220,255,${al.toFixed(3)})`; for (const [x, y] of RH1) g.fillRect(x + jx, y + dy, 1, 1);
  g.globalCompositeOperation = 'source-over';
}
function drawGlyphs(jx, dy, k, pulse) {
  const cr = rune.state === 'crack' ? Math.min(1, rune.t / .5) : rune.state === 'sink' ? 1 : 0;
  if (rune.state !== 'sink') {
    const hot = rune.state === 'crack' ? (Math.sin(anim * 50) > 0 ? '#ffffff' : '#d8f8ff') : '#a8eeff';
    for (const [x, y] of CI.glyphs) { g.fillStyle = hot; g.fillRect(x + jx, y + dy, 1, 1); }
    for (const [x, y] of CI.glyphs) if ((x + y) % 3 === 0) { g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(x + jx, y + dy, 1, 1); }
    runeHalo(jx, dy, (.08 + .07 * (pulse > .85 ? 1 : 0)) * Math.min(2.4, k));
  } else {                                                                       // dead runes: a faint ember of blue fading out
    const f = Math.max(0, 1 - rune.t / .8); if (f > 0) for (const [x, y] of CI.glyphs) { g.fillStyle = `rgba(120,200,255,${(f * .8).toFixed(2)})`; g.fillRect(x + jx, y + dy, 1, 1); } }
  if (cr > 0 && rune.cracks) { g.fillStyle = rune.state === 'sink' ? '#1a1816' : '#ffffff';
    for (const p of rune.cracks) { const nn = Math.floor(p.length * cr); for (let i = 0; i < nn; i++) g.fillRect(p[i][0] + jx, p[i][1] + dy, 1, 1); } }
}
// ---- drawing the spirit wood ----------------------------------------------------------------------------------------
const wisps = Array.from({length: 30}, () => ({x: 30 + Math.random() * 390, y: 30 + Math.random() * 250, p: Math.random() * 6, v: Math.random() * 6, c: Math.random() < .5}));
function campfire(x, y) {
  for (let c = -4; c <= 4; c++) {
    const base = 11 * (1 - (c / 5) ** 2), n = Math.sin(anim * 11 + c * 1.7) * Math.sin(anim * 7.3 + c * .9 + 1);
    const h = Math.max(1, Math.round(base * (.72 + .28 * n)));
    for (let j = 0; j < h; j++) { const f = j / h, edge = Math.abs(c) >= 3 || j >= h - 2;
      g.fillStyle = f < .4 && Math.abs(c) <= 1 ? '#fff4c0' : f < .62 && Math.abs(c) <= 2 ? '#ffd070' : !edge ? '#ff9a3a' : '#e8582a';
      g.fillRect(x + c, y - 2 - j, 1, 1); } }
  const tip = Math.floor(anim * 9) % 4; g.fillStyle = '#ffb050'; g.fillRect(x - 1 + tip % 3, y - 15 - (tip & 1), 1, 1);
}
function drawDungeon(cx, cy) {
  const R = img.dungeon, F = FIRE_;
  g.fillStyle = '#06080c'; g.fillRect(0, 0, W, H); g.setTransform(1, 0, 0, 1, -cx, -cy);
  g.drawImage(R.bg, 0, 0);
  const fl = .82 + .18 * Math.sin(anim * 9.1) * Math.sin(anim * 5.3 + 1), f2 = .7 + .3 * Math.sin(anim * 13) * Math.sin(anim * 7.7);
  stepGlow(F[0], F[1] - 2, 56, 36, '255,140,50', fl > .9 ? .08 : .065);                           // stepped, like the baked fire bands
  // stair rune posts: faint blue pulse, stepped
  for (const s of [-1, 1]) stepGlow(DG_.stair[0] + s * 21, DG_.stair[1] - 5, 3, 3, '110,190,255', .2 + (Math.sin(anim * 2 + s) > 0 ? .08 : 0));
  const items = [];
  const fireNear = Math.max(0, 1 - Math.hypot(hero.x - F[0], hero.y - 12 - F[1]) / 90);
  items.push(heroItem({night: sheet.night}, 'night', 'night', 0, [[F[0], F[1] - 4, .75 * fl * fireNear]]));
  items.push({x: F[0], y: F[1] + 2, hw: 6, hh: 14, d: () => campfire(F[0], F[1] + 1)});
  for (const s of spirits) items.push({x: s.x, y: s.y, hw: 11, hh: 24 + s.z, d: () => drawSpirit(s)});
  for (const o of orbs) if (!o.taken) items.push({x: o.x, y: o.y, hw: 4, hh: 10, d: () => drawOrb(o)});
  for (const o of shots) items.push({x: o.x, y: o.y, hw: 4, hh: 14, d: () => drawShot(o)});
  drawSorted(items, DG_.occl, {in: R.atlas}, 'in', 'in', 0);
  drawParts();
  stepGlow(F[0], F[1] - 5, 22, 14, '255,170,70', f2 > .85 ? .2 : .16);
  if (Math.random() < .3) puff(F[0] + (Math.random() - .5) * 4, F[1] - 4, (Math.random() - .5) * 8, -18 - Math.random() * 14, 'rgba(255,200,110,A)', 0, 0, .8, 1);
  wisps.forEach(f => { f.x += Math.sin(anim * .6 + f.v) * .12; f.y += Math.cos(anim * .5 + f.p) * .08;
    const k = Math.max(0, Math.sin(anim * 1.4 + f.p * 3)); if (k > .1) { g.fillStyle = f.c ? `rgba(150,170,255,${(k * .9).toFixed(2)})` : `rgba(170,255,210,${(k * .8).toFixed(2)})`; g.fillRect(Math.floor(f.x), Math.floor(f.y), 1, 1); stepGlow(Math.floor(f.x), Math.floor(f.y), 3, 2, f.c ? '120,150,255' : '140,255,190', k * .22); } });
  drawFx();
  g.setTransform(1, 0, 0, 1, 0, 0);
}

// =====================================================================================================================
// v0.8 · THE FIRST HAVEN (setting 4): a safe town on a hill. Townsfolk to talk to (nothing gets hurt here), koi in the
// pond, falling cherry petals, a cat, birds by day, lamps that glow at dusk, and the hall door on the hilltop: the story
// gate. It stays shut until story.dungeon1Done (all three spirits in the spirit wood are calm).
// =====================================================================================================================
const HV = A.haven, HN = HV.npc, HALL_BASE = HV.door[3];
// ---- every line the townsfolk say (placeholder, mood only: edit freely) ----
const NPC_LINES = {
  vendor:   ['Take your time. No rush here.', 'The plums are sweet this week.', 'Pick whatever looks happy.'],
  sitter:   ['Lovely day for it.', 'Best seat on the square, this.', 'The tea here is never in a hurry.'],
  sweeper:  ['Petals everywhere this time of year.', 'Mind the pile, now.', 'Sweep, sweep. Never quite done.'],
  gardener: ['They like a drink in the evening.', 'Shh. The bees are busy.', 'This one is my favourite pot.'],
  cat:      ['Mrrp.', 'The cat blinks at you, slowly.'],
  hallShut: 'The hall is closed for now.',
  hallOpen: 'The hall doors open.',
};
const NPCS = HV.npcs.map(([id, row, x, y, talkR, fr, sweep]) => ({id, row, x, y, hx: x, talkR, fr, sweep: !!sweep, t: Math.random() * 3, f: 0, bang: 0, hop: 0, line: 0}));
function havenBlock(px, py) { return NPCS.some(n => px > n.x - 5 && px < n.x + 5 && py > n.y - 4 && py < n.y + 2); }
// ---- the talk box (keycap language, bottom of the screen) ----
const talkEl = document.getElementById('talk'), talkLine = talkEl.querySelector('.line'), talkRole = talkEl.querySelector('.role');
const talk = {on: false, who: null, t: 0, text: ''};
const ROLES = {gran: 'Grandma', vendor: 'Grocer', sitter: 'Café regular', sweeper: 'Sweeper', gardener: 'Gardener', cat: 'Cat', door: 'Hall door'};   // roles only, never names
function talkOpen(text, who) { talk.on = true; talk.who = who; talk.t = 0; talk.text = text; talkLine.textContent = ''; talkRole.textContent = ROLES[who] || ''; talkEl.classList.add('on'); }
// the box sits above the speaker and the boy (never over the folk's heads); if there's no room above, under their feet;
// the tail points at whoever is talking
function placeTalk(cx, cy) {
  if (!talk.on) return;
  const sp = talk.who === 'gran' ? [gran.x, gran.y, gran.y - 32] : talk.who === 'door' ? [(HV.door[0] + HV.door[1]) / 2, HV.door[3], HV.door[2] - 36] : talk.who === 'cat' ? [CAT.x, CAT.y, CAT.y - 13]
    : (n_ => n_ ? [n_.x, n_.y, n_.y - 31] : null)(NPCS.find(q => q.id === talk.who));
  if (!sp) return;
  const r = cv.getBoundingClientRect(), k = cv.clientWidth / W, X = x => r.left + (x - cx) * k, Y = y => r.top + (y - cy) * k;
  const bw = talkEl.offsetWidth, bh = talkEl.offsetHeight, vw = innerWidth, vh = innerHeight;
  const headY = Math.min(Y(sp[2]), Y(hero.y - 30)), feetY = Math.max(Y(sp[1]), Y(hero.y));
  let top = headY - 18 - bh, below = false;
  if (top < Math.max(8, r.top + 6)) { top = feetY + 20; below = true;
    if (top + bh > Math.min(vh, r.bottom) - 8) { top = Math.max(8, r.top + 6); below = false; } }
  const sx = X(sp[0]); let left = Math.round(sx - bw / 2); left = Math.max(8, Math.min(vw - bw - 8, left));
  talkEl.style.left = left + 'px'; talkEl.style.top = Math.round(top) + 'px';
  talkEl.style.setProperty('--tx', Math.max(18, Math.min(bw - 18, sx - left)) + 'px');
  talkEl.classList.toggle('below', below); talkEl.classList.toggle('notail', !below && top + bh > headY + 4);
}
function talkClose() { talk.on = false; talk.who = null; talkEl.classList.remove('on'); }
function talkTo(id) { if (id === 'door') { talkOpen(story.dungeon1Done ? NPC_LINES.hallOpen : NPC_LINES.hallShut, 'door'); return; }
  const n = NPCS.find(q => q.id === id); const L = NPC_LINES[id]; if (L) talkOpen(L[(n ? n.line++ : CAT.line++) % L.length], id); }
// what Enter would do here: the nearest townsfolk within reach, the cat, or the hall door
function havenNear() {
  let best = null, bd = 1e9;
  for (const n of NPCS) { const d = Math.hypot(hero.x - n.x, (hero.y - n.y) * 1.25); if (d < n.talkR && d < bd) { bd = d; best = {kind: 'npc', n}; } }
  const dc = Math.hypot(hero.x - CAT.x, (hero.y - CAT.y) * 1.25); if (CAT.st === 'sit' && dc < 18 && dc < bd) { bd = dc; best = {kind: 'cat'}; }
  const [dx0, dx1, , dbot] = HV.door;
  if (!best && hero.x > dx0 - 4 && hero.x < dx1 + 4 && hero.y >= dbot && hero.y < dbot + 22) best = {kind: 'door'};
  return best;
}
function havenPrompt() {
  if (talk.on) return null;
  const q = havenNear(); if (!q) return null;
  if (q.kind === 'door') return {badge: [(HV.door[0] + HV.door[1]) / 2, HV.door[2] - 6], label: 'to try the doors', always: true};
  if (q.kind === 'cat') return {badge: [CAT.x, CAT.y - 16], label: 'to say hello', always: true};
  return {badge: [q.n.x, q.n.y - 33], label: 'to talk', always: true};
}
// ---- the cat: sits, flicks its tail; trots off to another spot if you rush it or swing near it ----
const CAT = {spots: HV.catSpots, i: 0, x: HV.catSpots[0][0], y: HV.catSpots[0][1], st: 'sit', t: 0, face: 1, f: 0, tx: 0, ty: 0, line: 0, blink: 0};
function catFlee() { let far = 0, fd = -1; CAT.spots.forEach(([x, y], i) => { const d = Math.hypot(x - hero.x, y - hero.y); if (i !== CAT.i && d > fd) { fd = d; far = i; } });
  CAT.i = far; [CAT.tx, CAT.ty] = CAT.spots[far]; CAT.st = 'walk'; CAT.face = CAT.tx > CAT.x ? 1 : -1; }
function catStep(dt) {
  CAT.t += dt;
  if (CAT.st === 'sit') { CAT.f = (CAT.t % 4.2) < .4 ? 1 : 0;
    if (Math.hypot(hero.x - CAT.x, hero.y - CAT.y) < 16 && hero.moving && keys.run) catFlee(); }
  else { const dx = CAT.tx - CAT.x, dy = CAT.ty - CAT.y, d = Math.hypot(dx, dy);
    if (d < 1) { CAT.st = 'sit'; CAT.t = 0; CAT.x = CAT.tx; CAT.y = CAT.ty; }
    else { const sp = 34 * dt; CAT.x += dx / d * Math.min(sp, d); CAT.y += dy / d * Math.min(sp, d); CAT.f = 2 + Math.floor(CAT.t * 9) % 2; } }
}
function drawCat(a, b, t) {
  const W_ = HN.catW, H_ = HN.catH, x = Math.round(CAT.x), y = Math.round(CAT.y);
  g.fillStyle = 'rgba(20,14,40,.28)'; g.fillRect(x - 5, y, 10, 1); g.fillRect(x - 4, y + 1, 8, 1);
  g.save(); g.translate(x, y); if (CAT.st === 'walk' && CAT.face < 0) g.scale(-1, 1);
  const ox = CAT.st === 'sit' ? -5 : -8;
  tintedLayer(img.haven.cat, a, b, t, CAT.f * W_, 0, W_, H_, ox, -H_ + 1); g.restore();
}
// ---- townsfolk: two-frame idles, a startled hop and a "!" if a punch comes near ----
function drawNpc(q, a, b, t) {
  const x = Math.round(q.x), y = Math.round(q.y), hop = q.hop > 0 ? -Math.round(Math.sin(q.hop / .25 * Math.PI) * 3) : 0;
  g.fillStyle = 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(x + 1, y + 1, 6, 2, 0, 0, Math.PI * 2); g.fill();
  const fl = q.sweep && Math.sin(q.t * .35) < 0;
  g.save(); g.translate(x, y + hop); if (fl) g.scale(-1, 1);
  tintedLayer(img.haven.npc, a, b, t, q.f * HN.w, q.row * HN.h, HN.w, HN.h, -HN.ox, -HN.oy); g.restore();
}
// a sprite cell drawn through a small offscreen canvas so the night tint touches only its own pixels
const tcv = document.createElement('canvas'), tcg = tcv.getContext('2d');
function tintedLayer(imgs, a, b, t, sx, sy, w, h, dx, dy) {
  if (coolK <= 0) { layer(imgs, a, b, t, I => g.drawImage(I, sx, sy, w, h, dx, dy, w, h)); return; }
  if (tcv.width !== w || tcv.height !== h) { tcv.width = w; tcv.height = h; tcg.imageSmoothingEnabled = false; } tcg.clearRect(0, 0, w, h);
  tcg.globalAlpha = 1; tcg.drawImage(imgs.day || imgs[a], sx, sy, w, h, 0, 0, w, h);       // the day cell through the night ramp, outlined
  rampSprite(tcg, w, h, hvN, null, 0); g.drawImage(tcv, dx, dy);
}
const BANG = ['.ooooo.', 'oWWRWWo', 'oWWRWWo', 'oWWRWWo', 'oWWWWWo', 'oWWRWWo', '.ooooo.', '...o...'];
function drawBang(x, y, k) { const c = {o: '#1a0f0a', W: '#fff3dc', R: '#c8483a'};
  g.globalAlpha = Math.min(1, k * 3); BANG.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== '.') { g.fillStyle = c[r[i]]; g.fillRect(x - 3 + i, y + j, 1, 1); } }); g.globalAlpha = 1; }
// ---- koi: four fish on smooth loops inside the pond, bodies follow their own path; clipped to the water ----
// each fish: [base, spot, accent] + a 3x5 body pattern (rows: one flank, spine, other flank; cols head -> tail root),
// W white, O orange, K black, R red-orange; fins are pale and half see-through, the tail is a forked pair of pixels
const KOIC = {W: '#fff6ec', O: '#f07a30', R: '#e04a2a', K: '#2a2228', Y: '#f2b840', w: '#e8dccc'};
const KOI = [['WOOWW', 'OOWOW', 'WWOOW', 'O', '#ffe8d6'], ['WKWRW', 'RWKWK', 'WRWKW', 'R', '#ffe2d0'], ['OOWOO', 'OWOOO', 'OOOWO', 'O', '#ffd2a8'], ['WKWWK', 'WWKWW', 'KWWKW', 'K', '#e8e4ee']]
  .map((c, i) => ({c, ax: 16 + i * 3, ay: 9 + (i % 2) * 4, w1: [1, .7, 1.3, .9][i], w2: [1.6, 1.4, .9, 2][i], p1: i * 1.9, p2: i * .7, sp: .22 + i * .03, ph: i * 2.3, trail: []}));
function koiStep(dt) { const [cx, cy] = HV.pond;
  for (const k of KOI) { k.ph += dt * k.sp * (1 + .5 * Math.sin(anim * .3 + k.p1));
    const x = cx + k.ax * Math.sin(k.ph * k.w1 + k.p1), y = cy + 1 + k.ay * Math.sin(k.ph * k.w2 + k.p2);
    const L = k.trail[0]; if (!L || Math.hypot(L[0] - x, L[1] - y) > .45) { k.trail.unshift([x, y]); if (k.trail.length > 40) k.trail.pop(); } } }
function drawKoi(n) {
  g.save(); g.beginPath(); HV.water.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.clip();
  const dim = n > .5 ? .6 : n > .1 ? .82 : 1, P = (x, y) => g.fillRect(Math.round(x), Math.round(y), 1, 1), R = h => rampHex(h, n);   // colours through the night ramp
  for (const k of KOI) { if (k.trail.length < 2) continue;
    const pts = []; let acc = 0, i = 0; pts.push(k.trail[0]);            // resample the trail every 1px: 7 points, head first
    while (pts.length < 7 && i < k.trail.length - 1) { const [x0, y0] = k.trail[i], [x1, y1] = k.trail[i + 1], d = Math.hypot(x1 - x0, y1 - y0); acc += d; i++; if (acc >= 1) { pts.push([x1, y1]); acc = 0; } }
    if (pts.length < 7) continue;
    const [hx, hy] = pts[0], [nx, ny] = pts[4], dx = hx - nx, dy = hy - ny, m = Math.hypot(dx, dy) || 1, ux = dx / m, uy = dy / m, px = -uy, py = ux;
    const [pat0, pat1, pat2, fin, finC] = k.c, wig = Math.sin(anim * 8 + k.p1) > 0 ? .6 : -.6;
    g.globalAlpha = .3 * dim; g.fillStyle = '#082424';                   // its shadow on the pond floor
    for (let j = 0; j < 5; j++) P(pts[j][0] + 1, pts[j][1] + 2);
    g.globalAlpha = .7 * dim; g.fillStyle = R(finC);                         // two pectoral fins, swept back
    P(pts[1][0] + px * 2 - ux * .5, pts[1][1] + py * 2 - uy * .5); P(pts[1][0] - px * 2 - ux * .5, pts[1][1] - py * 2 - uy * .5);
    g.globalAlpha = dim;
    for (let j = 0; j < 5; j++) { const [x, y] = pts[j];                  // body: 1 wide at the snout, 3 wide through the middle
      g.fillStyle = R(KOIC[pat1[j]]); P(x, y);
      if (j >= 1 && j <= 3) { g.fillStyle = R(KOIC[pat0[j]]); P(x + px, y + py); g.fillStyle = R(KOIC[pat2[j]]); P(x - px, y - py); } }
    const [tx, ty] = pts[6];                                              // forked tail, flicking
    g.fillStyle = R(finC); P(tx + px * (1 + wig), ty + py * (1 + wig)); P(tx - px * (1 - wig), ty - py * (1 - wig));
    g.fillStyle = R(KOIC[fin]); P(pts[5][0], pts[5][1]);
    g.fillStyle = '#1a1416'; P(hx - ux * .6 + px * .8, hy - uy * .6 + py * .8); }
  g.globalAlpha = 1; g.restore();
}
// ---- cherry petals: drift down from the blossom, settle, fade ----
const PET = [];
function petalStep(dt) {
  if (PET.length < 70 && Math.random() < dt * 5) { const c = HV.cherries[Math.floor(Math.random() * HV.cherries.length)];
    PET.push({x: c[0] + (Math.random() - .5) * 44, y: c[1] + 34 + Math.random() * 24, z: 26 + Math.random() * 22, ph: Math.random() * 6, st: 'fall', t: 0, c: Math.random() < .5}); }
  for (let i = PET.length - 1; i >= 0; i--) { const p = PET[i];
    if (p.st === 'fall') { p.ph += dt * 3.2; p.z -= dt * (7 + 3 * Math.sin(p.ph * .7)); p.x += (Math.sin(p.ph) * 9 + 5) * dt; if (p.z <= 0) { p.z = 0; p.st = 'land'; p.t = 3 + Math.random() * 3; } }
    else { p.t -= dt; if (p.t <= 0) PET.splice(i, 1); } }
}
function drawPetal(p, n) { const x = Math.round(p.x), y = Math.round(p.y - p.z), k = p.st === 'land' ? Math.min(1, p.t / 1.2) : 1, dk = n > .5 ? .55 : 1;
  g.globalAlpha = k * dk; g.fillStyle = p.c ? '#fcc8d8' : '#ee90b0'; g.fillRect(x, y, 1, 1);
  if (p.st === 'land' || Math.sin(p.ph * 2) > 0) { g.fillStyle = p.c ? '#ee90b0' : '#d0628c'; g.fillRect(x + 1, y, 1, 1); }
  if (p.st === 'fall' && p.z > 2) { g.globalAlpha = .18 * dk; g.fillStyle = '#3a1e30'; g.fillRect(x, Math.round(p.y), 1, 1); }
  g.globalAlpha = 1; }
// ---- sparrows on the square by day: hop and peck; flutter off when he comes close, come back later ----
const BIRDS = HV.birds.map(([x, y], i) => ({hx: x, hy: y, x, y, z: 0, st: 'hop', t: Math.random() * 2, face: i % 2 ? 1 : -1, peck: 0, vx: 0, vz: 0}));
function birdStep(dt, n) {
  for (const b of BIRDS) { b.t -= dt; b.peck = Math.max(0, b.peck - dt);
    if (b.st === 'hop') { if (Math.random() < dt * .8) b.peck = .25;
      if (b.t <= 0) { b.t = .8 + Math.random() * 2; const nx = b.hx + (Math.random() - .5) * 26, ny = b.hy + (Math.random() - .5) * 12; b.face = nx > b.x ? 1 : -1; b.x = nx; b.y = ny; b.hopT = .15; }
      if (n > .55) { b.st = 'gone'; b.t = 1; }                       // dusk / night: the sparrows have gone to roost
      else if (Math.hypot(hero.x - b.x, hero.y - b.y) < 30 && (hero.moving || hero.punch)) { b.st = 'fly'; b.vx = (b.x > hero.x ? 1 : -1) * (40 + Math.random() * 20); b.vz = 34; b.t = 7 + Math.random() * 4; b.face = Math.sign(b.vx); } }
    else if (b.st === 'fly') { b.x += b.vx * dt; b.z += b.vz * dt; b.vz += 6 * dt; if (b.z > 160) { b.st = 'gone'; } }
    else if (b.st === 'gone' && b.t <= 0 && n < .5 && Math.hypot(hero.x - b.hx, hero.y - b.hy) > 70) { b.st = 'hop'; b.x = b.hx; b.y = b.hy; b.z = 0; b.t = 1; }
    if (b.hopT > 0) b.hopT -= dt; }
}
const BIRD = [['..oo..', '.oHHo.', 'oBBHek', '.oWWo.', '..o.o.'], ['......', '..oo..', '.oHHo.', 'oBBHek', 'ooWWo.']];
const BIRDF = [['o....o', 'oB..Bo', '.oBHHek', '..oWo..'], ['......', '.oBHHek', 'oBBWo..', 'o.oo...']];
function drawBird(b, n) { const fly = b.st === 'fly', rows = fly ? BIRDF[Math.floor(anim * 14) % 2] : BIRD[b.peck > 0 ? 1 : 0];
  const x = Math.round(b.x), y = Math.round(b.y - b.z - (b.hopT > 0 ? 1 : 0)), c = {o: '#3a2418', B: '#8a5a32', H: '#b07a46', W: '#f0e0c0', e: '#1a0f0a', k: '#e0a040'};
  if (!fly) { g.fillStyle = 'rgba(20,14,40,.25)'; g.fillRect(x - 2, Math.round(b.y) + 1, 4, 1); }
  else { g.fillStyle = 'rgba(20,14,40,.15)'; g.fillRect(x - 1, Math.round(b.y), 3, 1); }
  rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== '.') { g.fillStyle = c[r[i]]; g.fillRect(b.face < 0 ? x + 3 - i : x - 3 + i, y - 5 + j, 1, 1); } }); }
const HBFLY = Array.from({length: 6}, (_, i) => ({x: HV.flowers[i % HV.flowers.length][0], y: HV.flowers[i % HV.flowers.length][1], ax: HV.flowers[i % HV.flowers.length][0], ay: HV.flowers[i % HV.flowers.length][1], p: i * 1.3, c: ['#fbf6e4', '#f6d24c', '#bfe0ff', '#f0a6bc', '#fbf6e4', '#d0aef2'][i]}));
const HFLY = Array.from({length: 30}, () => ({x: 20 + Math.random() * 600, y: 60 + Math.random() * 520, p: Math.random() * 6, v: Math.random() * 6}));
const SMOKE = [];
// ---- step ----
function havenStep(dt, rdt) {
  const [a_, b_, t_] = mixAt(hour), n = NIGHTNESS[a_] * (1 - t_) + NIGHTNESS[b_] * t_;
  if (((keys.a && !aWas) || aTap) && !pending) {
    if (talk.on) talkClose();
    else { const q = havenNear();
      if (q && q.kind === 'door') talkTo('door');
      else if (q && q.kind === 'cat') { talkTo('cat'); CAT.blink = .6; }
      else if (q) { talkTo(q.n.id); q.n.hop = .2; } } }
  if (talk.on) { talk.t += rdt; const k = Math.min(talk.text.length, Math.floor(talk.t * 42)); if (talkLine.textContent.length !== k) talkLine.textContent = talk.text.slice(0, k);
    const w = talk.who === 'door' ? [(HV.door[0] + HV.door[1]) / 2, HV.door[3] + 8] : talk.who === 'cat' ? [CAT.x, CAT.y] : (n_ => n_ ? [n_.x, n_.y] : null)(NPCS.find(q => q.id === talk.who));
    if (!w || Math.hypot(hero.x - w[0], hero.y - w[1]) > 46) talkClose(); }
  for (const q of NPCS) { q.t += dt; q.f = Math.floor(q.t / q.fr) % 2; q.bang = Math.max(0, q.bang - dt); q.hop = Math.max(0, q.hop - dt);
    if (q.sweep) { const nx = q.hx + Math.sin(q.t * .35) * 8; if (Math.hypot(hero.x - nx, hero.y - q.y) > 12) q.x = nx; } }
  // a punch near the townsfolk hurts nobody here: they startle, a "!" pops up
  if (hero.punch && !hero.hitDone) { const P = punchPose();
    if (P.live) { for (const q of NPCS) if (Math.hypot(P.fx - q.x, P.fy - (q.y - 12)) < 18) { q.bang = 1.1; q.hop = .25; hero.hitDone = true; }
      if (Math.hypot(P.fx - CAT.x, P.fy - (CAT.y - 4)) < 18) { hero.hitDone = true; CAT.bang = 1; catFlee(); } } }
  CAT.bang = Math.max(0, (CAT.bang || 0) - dt);
  catStep(dt); koiStep(dt); petalStep(dt); birdStep(dt, n);
  for (const [sx, sy] of HV.smoke) if (Math.random() < dt * 1.1) SMOKE.push({x: sx + Math.random() * 2, y: sy, t: 0, max: 2.6 + Math.random(), s: Math.random() < .4 ? 2 : 1});
  for (let i = SMOKE.length - 1; i >= 0; i--) { const s = SMOKE[i]; s.t += dt; s.y -= dt * 7; s.x += dt * (3 + Math.sin(s.t * 2 + i) * 3); if (s.t > s.max) SMOKE.splice(i, 1); }
}
// ---- draw ----
function drawHaven(a, b, t, n, cx, cy) {
  const H_ = img.haven;
  layer(H_.bg, a, b, t, im => g.drawImage(im, cx, cy, W, H, 0, 0, W, H));
  g.setTransform(1, 0, 0, 1, -cx, -cy);
  const DO = HV.doorOpen;
  const doorPatch = () => layer(H_.door, a, b, t, im => g.drawImage(im, DO.x, DO.y));
  if (story.dungeon1Done) {                                       // the hall doors stand open: leaves swung in, the hall lit inside
    doorPatch();
    const k = .35 + .65 * n, fk = Math.sin(anim * 3.1) > .7 ? 1 : 0;
    stepGlow(DO.light[0], DO.light[1] + 12, 14, 18, '255,200,120', (.05 + .02 * fk) * k);
    stepGlow(DO.light[0], HV.door[3] + 6, 20, 5, '255,196,120', .09 * k); }
  drawKoi(n);
  for (const p of PET) if (p.st === 'land') drawPetal(p, n);
  const near = n > .2 ? HV.lights.map(([lx, ly, r, amt]) => [lx, ly, n * amt * .6 * Math.max(0, 1 - Math.hypot(hero.x - lx, hero.y - 12 - ly) / (r * 1.1))]).filter(l => l[2] > .02) : [];
  const items = [heroItem(sheet, a, b, t, near)];
  for (const q of NPCS) items.push({x: q.x, y: q.y, hw: 8, hh: 30, d: () => drawNpc(q, a, b, t)});
  items.push({x: CAT.x, y: CAT.y, hw: 8, hh: 12, d: () => drawCat(a, b, t)});
  if (n <= .55) for (const bd of BIRDS) if (bd.st === 'hop') items.push({x: bd.x, y: bd.y, hw: 4, hh: 6, d: () => drawBird(bd, n)});
  if (story.dungeon1Done) items.push({x: 320, y: HALL_BASE + .02, hw: 0, hh: 0, d: doorPatch});   // re-laid over the hall's own occluder sprite
  coolK = n > .3 ? .36 * Math.min(1, (n - .3) / .7) + .08 : 0; hvN = n;          // dusk ~.2, night ~.44 of a cool blue over the folk, the cat, the boy
  drawSorted(items, HV.occl, H_.atlas, a, b, t); coolK = 0;
  drawParts();
  if (n <= .55) for (const bd of BIRDS) if (bd.st === 'fly') drawBird(bd, n);
  for (const p of PET) if (p.st === 'fall') drawPetal(p, n);
  for (const s of SMOKE) { const k = 1 - s.t / s.max; g.fillStyle = `rgba(${n > .5 ? '150,160,190' : '236,232,226'},${(.45 * k).toFixed(2)})`; g.fillRect(Math.round(s.x), Math.round(s.y), s.s, s.s); }
  if (n < .5) HBFLY.forEach(f => { const tt = anim * .6 + f.p; f.x = f.ax + Math.sin(tt * 1.1) * 14 + Math.sin(tt * .37) * 6; f.y = f.ay + Math.sin(tt * 1.7) * 5;
    const up = Math.sin(anim * 18 + f.p * 5) > 0, x = Math.round(f.x), y = Math.round(f.y - 10 + Math.sin(anim * 3 + f.p) * 2);
    g.fillStyle = 'rgba(20,14,40,.18)'; g.fillRect(x, Math.round(f.y), 2, 1);
    g.fillStyle = f.c; if (up) { g.fillRect(x - 1, y - 1, 1, 1); g.fillRect(x + 1, y - 1, 1, 1); } else { g.fillRect(x - 1, y, 1, 1); g.fillRect(x + 1, y, 1, 1); }
    g.fillStyle = '#3a2618'; g.fillRect(x, y, 1, 1); });
  if (n > .3) {                                                                                   // lamp glass and lanterns: a soft stepped flicker
    HV.emit.forEach(([x, y], i) => { const fk = Math.sin(anim * (3 + i % 3) + i * 1.7) > .6 ? 1 : 0; stepGlow(x, y, 6, 5, '255,196,120', (.07 + .04 * fk) * n); });
    if (n > .55) HFLY.forEach(f => { f.x += Math.sin(anim * .9 + f.v) * .15; f.y += Math.cos(anim * .7 + f.p) * .1;
      const k = Math.max(0, Math.sin(anim * 2 + f.p * 3)) * (n - .5) * 2; if (k > .05) { g.fillStyle = `rgba(214,255,140,${k.toFixed(2)})`; g.fillRect(Math.floor(f.x), Math.floor(f.y), 1, 1); stepGlow(Math.floor(f.x), Math.floor(f.y), 3, 2, '190,255,120', k * .22); } });
    HV.lights.forEach(([x, y], i) => { if (i % 3) return; const a2 = anim * 2.2 + i, mx = Math.round(x + Math.cos(a2) * 5), my = Math.round(y - 2 + Math.sin(a2 * 1.3) * 3);   // moths at the lamps
      g.fillStyle = `rgba(240,230,210,${(.7 * n).toFixed(2)})`; g.fillRect(mx, my, 1, 1); }); }
  placeTalk(cx, cy);
  for (const q of NPCS) if (q.bang > 0) drawBang(Math.round(q.x), Math.round(q.y) - 40, q.bang);
  if (CAT.bang > 0) drawBang(Math.round(CAT.x), Math.round(CAT.y) - 22, CAT.bang);
  if (CAT.blink > 0) { CAT.blink -= 1 / 60; }
  g.setTransform(1, 0, 0, 1, 0, 0);
  motes.forEach(m => { m.x = (m.x + m.s * .12) % W; const y = m.y + Math.sin(anim * .7 + m.p) * 3; const al = .3 + .25 * Math.sin(anim * 1.3 + m.p);
    g.fillStyle = n > .5 ? `rgba(200,215,255,${(al * .6).toFixed(2)})` : `rgba(255,232,180,${al.toFixed(2)})`; g.fillRect(Math.floor(m.x), Math.floor(y), 1, 1); });
}

const CBLK_SHUT = A.circle.block.concat(A.circle.monoBlock), CBLK_OPEN = A.circle.block.concat(A.circle.openBlock);
function setLook(L) {
  if (L === 'circle') { if (scene !== 'circle' && scene !== 'dungeon') go({to: 'circle', at: [A.circle.gate[0], A.circle.gate[1] + 22], dir: 1}); return; }
  if (L === 'haven') { if (scene !== 'haven') go({to: 'haven', at: A.haven.entry, dir: 1}); return; }
  if (!A.out[L]) return; LOOK = L;
  if (scene === 'circle' || scene === 'dungeon' || scene === 'haven') go({to: 'out', at: [190, 140], dir: 0});
  uiSync(); }
function setPrompt(i) { PROMPT = (i + 3) % 3; bubState = ''; uiSync(); }
function setPunch(i) { PSTYLE = i; uiSync(); }
function uiSync() {
  document.querySelectorAll('[data-punch]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.punch === PSTYLE));
  const inCircle = scene === 'circle' || scene === 'dungeon';
  document.querySelectorAll('[data-look]').forEach(b => b.setAttribute('aria-pressed', inCircle ? b.dataset.look === 'circle' : scene === 'haven' ? b.dataset.look === 'haven' : b.dataset.look === LOOK));
  document.getElementById('clockbox').style.display = scene === 'dungeon' ? 'none' : '';
  document.querySelectorAll('[data-prompt]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.prompt === PROMPT));
  const el = document.getElementById('lookname'); if (el) el.textContent = LOOK_NAMES[inCircle ? 'circle' : scene === 'haven' ? 'haven' : LOOK];
  if (scene !== 'haven' && !(scene === 'out' && talk.who === 'gran')) talkClose();
}
function draw(door, nearRune) {
  const [a, b, t] = mixAt(hour);
  const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t;
  const cx = Math.round(cam.x) + (shakeT > 0 ? Math.round((Math.random() - .5) * 3) : 0), cy = Math.round(cam.y) + (shakeT > 0 ? Math.round((Math.random() - .5) * 3) : 0);
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const fl = .82 + .18 * Math.sin(anim * 9.1) * Math.sin(anim * 5.3 + 1);
  if (scene === 'circle') drawCircle(a, b, t, n, cx, cy, nearRune);
  else if (scene === 'dungeon') drawDungeon(cx, cy);
  else if (scene === 'haven') drawHaven(a, b, t, n, cx, cy);
  else if (scene === 'out') {
    const O = img.out[LOOK];
    layer(O.bg, a, b, t, im => g.drawImage(im, cx, cy, W, H, 0, 0, W, H));
    g.setTransform(1, 0, 0, 1, -cx, -cy);
    glow(224, 98, 16, 'rgba(255,190,90,A)', n * .45 * fl); glow(208, 107, 22, 'rgba(255,170,70,A)', n * .22 * fl); glow(67, 72, 12, 'rgba(255,190,90,A)', n * .4 * fl);
    bulbs.forEach(([x, y], i) => { const k = n * (.55 + .45 * Math.sin(anim * 2.2 + i * 1.7)); if (k > .05) { g.fillStyle = `rgba(255,224,130,${k.toFixed(2)})`; g.fillRect(x, y + 1, 1, 1); glow(x + .5, y + 1.5, 4, 'rgba(255,200,100,A)', k * .35); } });
    { const ang = anim * 1.4, [mx, my] = MILL; g.strokeStyle = n > .5 ? '#3a4470' : '#5a4a50'; g.lineWidth = 1;
      for (let i = 0; i < 6; i++) { const a2 = ang + i * Math.PI / 3; g.beginPath(); g.moveTo(mx + .5, my + .5); g.lineTo(mx + .5 + Math.cos(a2) * 13, my + .5 + Math.sin(a2) * 13); g.stroke(); }
      g.fillStyle = n > .5 ? '#5a6490' : '#8a7a70'; g.fillRect(mx - 1, my - 1, 3, 3); }
    const fk = n > .4 ? (n - .4) / .6 : 0, f2 = .7 + .3 * Math.sin(anim * 13) * Math.sin(anim * 7.7);
    const fireInFront = hero.y < FIRE[1];
    if (fk && !fireInFront) flame(FIRE[0], FIRE[1] - 2, fk);
    const hx = Math.round(hero.x), hy = Math.round(hero.y);
    g.fillStyle = `rgba(20,14,40,${(.32 - .1 * n).toFixed(2)})`; g.beginPath(); g.ellipse(hx + (n > .5 ? -3 : 3), hy + 1, 7, 2, 0, 0, Math.PI * 2); g.fill();
    const dist = (x, y) => Math.hypot(hero.x - x, (hero.y - 14) - y);
    const LI = liveItems(); LI.push(granItem(a, b, t, n, fk, f2, fl)); LI.filter(o => o.y <= hero.y).forEach(o => o.d(a, b, t));
    drawHero(sheet, a, b, t, [[FIRE[0], FIRE[1], fk * f2 * .75 * Math.max(0, 1 - dist(FIRE[0], FIRE[1] - 4) / 46)], [210, 100, n * .5 * fl * Math.max(0, 1 - dist(210, 100) / 34)], [67, 72, n * .4 * Math.max(0, 1 - dist(67, 72) / 24)]]);
    LI.filter(o => o.y > hero.y).forEach(o => o.d(a, b, t)); drawParts(); drawFx();
    occluders(A.out[LOOK].occl, O.atlas, a, b, t);
    if (fk && fireInFront) flame(FIRE[0], FIRE[1] - 2, fk);
    if (fk) glow(FIRE[0], FIRE[1] - 5, 34, 'rgba(255,150,60,A)', fk * .45 * f2);
    if (n > .55) flies.forEach(f => { f.x += Math.sin(anim * .9 + f.v) * .15; f.y += Math.cos(anim * .7 + f.p) * .1;
      const k = Math.max(0, Math.sin(anim * 2 + f.p * 3)) * (n - .5) * 2; if (k > .05) { g.fillStyle = `rgba(214,255,140,${k.toFixed(2)})`; g.fillRect(Math.floor(f.x), Math.floor(f.y), 1, 1); glow(f.x + .5, f.y + .5, 4, 'rgba(190,255,120,A)', k * .3); } });
    g.setTransform(1, 0, 0, 1, 0, 0);
    motes.forEach(m => { m.x = (m.x + m.s * .12) % W; const y = m.y + Math.sin(anim * .7 + m.p) * 3; const al = .3 + .25 * Math.sin(anim * 1.3 + m.p);
      g.fillStyle = n > .5 ? `rgba(200,215,255,${(al * .6).toFixed(2)})` : `rgba(255,232,180,${al.toFixed(2)})`; g.fillRect(Math.floor(m.x), Math.floor(y), 1, 1); });
  } else {
    const R = img[scene], one = {in: R.bg}, oneA = {in: R.atlas};
    g.fillStyle = '#06050a'; g.fillRect(0, 0, W, H); g.setTransform(1, 0, 0, 1, -cx, -cy);
    g.drawImage(R.bg, 0, 0);
    if (scene === 'house') {
      flame(204, 76, 1, 2); glow(204, 70, 40, 'rgba(255,150,60,A)', .3 * fl);
      glow(147, 50, 30, 'rgba(255,210,130,A)', .18 * (.92 + .08 * fl));
      flame(248, 66, .9, 1); glow(248, 64, 12, 'rgba(255,200,110,A)', .3 * fl);
    } else barnUnder(a, b, t, n, fl);
    const near = scene === 'house' ? [[204, 72, .7 * fl * Math.max(0, 1 - Math.hypot(hero.x - 204, hero.y - 84) / 60)], [147, 56, .45 * Math.max(0, 1 - Math.hypot(hero.x - 147, hero.y - 90) / 55)], [248, 66, .3 * Math.max(0, 1 - Math.hypot(hero.x - 248, hero.y - 80) / 30)]] : BARN_LAMPS.map(([x, y, r, k]) => [x, y, k * .6 * fl * Math.max(0, 1 - Math.hypot(hero.x - x, hero.y - 16 - y) / (r * 1.2))]);
    const hx = Math.round(hero.x), hy = Math.round(hero.y);
    g.fillStyle = 'rgba(30,14,10,.35)'; g.beginPath(); g.ellipse(hx, hy + 1, 7, 2, 0, 0, Math.PI * 2); g.fill();
    drawHero({in: sheet.in}, 'in', 'in', 0, near);
    occluders(A[scene].occl, oneA, 'in', 'in', 0, scene === 'barn' ? 12 : 30);
    if (scene === 'house') beams(a, b, t, n); else barnOver(a, b, t, n, fl);
  }
  if (slip.k > 0 || slip.shimmer > 0 || slip.flash > 0) dreamOverlay();
  if (pipQ.length) { g.setTransform(1, 0, 0, 1, -cx, -cy); const placed = []; for (const q of pipQ) drawPips(...q, placed); g.setTransform(1, 0, 0, 1, 0, 0); pipQ.length = 0; }   // v0.9 r2: mood pips on top, own tint per spirit
  if (scene === 'dungeon') drawHUD(); else if (scene === 'circle' && (slip.on || slip.meter < 1)) drawSlipMeter(4, 4);
  if (scene === 'out') { g.setTransform(1, 0, 0, 1, 0, 0); placeTalk(cx, cy); }
  bubble(scene === 'out' && !pending ? (door && door.kind === 'press' ? door : granPrompt()) : scene === 'circle' && nearRune && !pending ? RUNE_PROMPT : scene === 'haven' && !pending ? havenPrompt() : null, cx, cy);
  if (flashT > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(225,246,255,${Math.min(.85, flashT * 3).toFixed(3)})`; g.fillRect(0, 0, W, H); }
  if (fade > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(5,6,12,${fade.toFixed(3)})`; g.fillRect(0, 0, W, H); }
  const hh = Math.floor(hour), mm = Math.floor((hour - hh) * 60);
  clockEl.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`; phaseEl.textContent = scene === 'out' || scene === 'circle' || scene === 'haven' ? PHASE(hour) : (scene === 'house' ? 'inside, home' : 'inside, the barn');
}
const clockEl = document.getElementById('clock'), phaseEl = document.getElementById('phase');
function fit() {
  const vw = window.innerWidth, vh = window.innerHeight;
  const k0 = Math.max(1, Math.round(vh / 270));                // ~4x at 1080p, like the TV reference
  const sc = SCENES[scene]; let k = sc.zoom ? Math.max(2, Math.round(k0 * sc.zoom)) : k0;     // dungeons sit closer: 6x at 1080p
  const big = scene === 'circle' || scene === 'dungeon' || scene === 'haven';
  W = Math.min(big ? sc.w : 480, Math.ceil(vw / k)); H = Math.min(big ? sc.h : 300, Math.ceil(vh / k));
  cv.width = W; cv.height = H; g.imageSmoothingEnabled = false;
  cv.style.width = W * k + 'px'; cv.style.height = H * k + 'px';
  cv.style.left = Math.floor((vw - W * k) / 2) + 'px'; cv.style.top = Math.floor((vh - H * k) / 2) + 'px';   // r3: whole-pixel placement (no -50% transform: no half-pixel resample)
  for (const c of [g, bg_, hm_, hr_, an_, hg, pg, mg, sg, tcg]) if (c) c.imageSmoothingEnabled = false;
  document.body.style.setProperty('--hudk', k + 'px');                  // v0.9: the move hint sits just under the fight HUD
  if (typeof snapCam === 'function' && img.out[LOOK].bg.day) snapCam();
}
addEventListener('resize', fit); fit();
const MAP = {ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', KeyT: 't', Space: 'punch', KeyK: 'punch', ShiftLeft: 'run', ShiftRight: 'run', Enter: 'a', NumpadEnter: 'a'};
for (const c of SKILLS.hero.slip.keys) MAP[c] = 'slip';                 // Q / C: dream slip (hold)
addEventListener('keydown', e => { const k = MAP[e.code]; if (k) { keys[k] = true; e.preventDefault(); if (k === 'a' && !e.repeat) aTap = true; if (k === 'punch' && !e.repeat) pTap = true; }
  if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyL') && !e.repeat) { startDodge(); e.preventDefault(); }
  if (e.code === 'Digit3') setLook('circle');
  if (e.code === 'Digit4') setLook('haven');
  if (e.code === 'Digit1') setLook('dry'); if (e.code === 'Digit2') setLook('green'); if (e.code === 'KeyP' && !e.repeat) setPrompt(PROMPT + 1);
  if (e.code === 'Digit7') setPunch(0); if (e.code === 'Digit8') setPunch(1); if (e.code === 'Digit9') setPunch(2);
  if (e.code === 'KeyF' && !e.repeat) { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); }
  if (e.code === 'KeyH' && !e.repeat) document.body.classList.toggle('help'); });
// v0.9 Tab key bar: hold = shown, tap = 5s, double-tap = pinned until Tab again
(() => { let pinned = false, lastDown = 0, timer = 0; const B = document.body;
  const show = () => { clearTimeout(timer); B.classList.add('tabshow', 'tabhid'); }, hide = () => { B.classList.remove('tabshow', 'tabpin'); };
  addEventListener('keydown', e => { if (e.code !== 'Tab') return; e.preventDefault(); if (e.repeat) return; const now = performance.now();
    if (pinned) { pinned = false; hide(); lastDown = 0; return; }
    if (now - lastDown < 320) { pinned = true; show(); B.classList.add('tabpin'); lastDown = 0; return; }
    lastDown = now; show(); }, true);
  addEventListener('keyup', e => { if (e.code !== 'Tab') return; e.preventDefault(); if (pinned) return; clearTimeout(timer); timer = setTimeout(() => { if (!pinned) hide(); }, 5000); }, true);
})();

document.querySelectorAll('[data-look]').forEach(b => b.addEventListener('click', () => { setLook(b.dataset.look); b.blur(); }));
document.querySelectorAll('[data-prompt]').forEach(b => b.addEventListener('click', () => { setPrompt(+b.dataset.prompt); b.blur(); }));
document.querySelectorAll('[data-punch]').forEach(b => b.addEventListener('click', () => { setPunch(+b.dataset.punch); b.blur(); }));
uiSync();
addEventListener('keyup', e => { const k = MAP[e.code]; if (k) keys[k] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
document.querySelectorAll('#pad button, #abtn, #pbtn').forEach(b => { const k = b.dataset.k;
  b.addEventListener('pointerdown', e => { keys[k] = true; if (k === 'punch') pTap = true; b.setPointerCapture(e.pointerId); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => b.addEventListener(ev, () => keys[k] = false)); });
const jobs = [];
for (const s of STATES) { jobs.push(load(A.hero[s]).then(i => sheet[s] = i)); for (const L of ['dry', 'green']) jobs.push(load(A.out[L].bg[s]).then(i => img.out[L].bg[s] = i), load(A.out[L].atlas[s]).then(i => img.out[L].atlas[s] = i)); }
jobs.push(load(A.hero.in).then(i => sheet.in = i));
for (const s of [...STATES, 'in']) jobs.push(load(A.heroPunch[s]).then(i => PSHEET[s] = i));   // punch frames
for (const s of [...STATES, 'in']) jobs.push(load(A.heroMoves[s]).then(i => MSHEET[s] = i));   // v0.9 move frames
for (const m of STATES) jobs.push(load(GR.sheet[m]).then(i => GRIMG[m] = i));
for (const k of ['chicken', 'dog', 'crate']) for (const m of STATES) jobs.push(load(LV[k + 'Sheet'][m]).then(i => LIVEIMG[k][m] = i));
jobs.push(load(A.house.bg).then(i => img.house.bg = i), load(A.house.atlas).then(i => img.house.atlas = i));
{ const T = A.barn, I = img.barn;                                                   // the barn: room, atlas, lamp steps, bare-floor mask, animals at night
  jobs.push(load(T.bg).then(i => I.bg = i), load(T.atlas).then(i => I.atlas = i), load(T.pool).then(i => I.pool = i), load(T.fmask).then(i => I.fmask = i), load(T.night).then(i => I.night = i)); }
for (const m of STATES) jobs.push(load(A.circle.bg[m]).then(i => img.circle.bg[m] = i), load(A.circle.bgOpen[m]).then(i => img.circle.bgOpen[m] = i),
  load(A.circle.atlas[m]).then(i => img.circle.atlas[m] = i), load(A.circle.strip[m]).then(i => img.circle.strip[m] = i));
jobs.push(load(A.dungeon.bg).then(i => img.dungeon.bg = i), load(A.dungeon.atlas).then(i => img.dungeon.atlas = i));
for (const m of STATES) jobs.push(load(A.haven.bg[m]).then(i => img.haven.bg[m] = i), load(A.haven.atlas[m]).then(i => img.haven.atlas[m] = i),
  load(A.haven.npc.sheet[m]).then(i => img.haven.npc[m] = i), load(A.haven.npc.cat[m]).then(i => img.haven.cat[m] = i),
  load(A.haven.doorOpen.bg[m]).then(i => img.haven.door[m] = i));
Promise.all(jobs).then(() => { snapCam(); window.__scape = {hero, gran, granGo, granNext, GRAN_SPOTS, GRAN_NIGHT, granPath, granOk, chickens, crate, dogS, setPunch, pose(st, pt) { setPunch(st); hero.punch = pt; hero.hold = pt > 0; hero.hitDone = true; }, get cam() { return cam; }, get W() { return W; }, get free() { return free; }, get scene() { return scene; }, setLook, setPrompt, set hour(h) { hour = h; }, set entries(v) { entries = v; },
  // v0.7 hooks
  rune, spirits: () => spirits, orbs, shots, breakRune, startDodge, keys, get hearts() { return hearts; }, set hearts(v) { hearts = v; }, get orbCount() { return orbCount; },
  set freeze(v) { FREEZE = v; }, get H() { return H; }, get k() { return cv.clientWidth / W; },
  setScene(name, x, y, dir = 0) { scene = name; hero.x = x; hero.y = y; hero.dir = dir; pending = null; fade = 0; parts.length = 0; uiSync(); fit(); snapCam(); },
  slip, fx, SKILLS, ENCOUNTERS, perfectSlip, landOnSpirit, get hitstop() { return hitstop; }, set hitstop(v) { hitstop = v; },
  // v0.9 hooks: moves, the fight's numbers, and a headless fixed-step runner for the playtest bot
  MOVES, startMove, moveLog, punchPose, stats, SPIRIT_KINDS, overextend, daze, get atkTok() { return atkTok; }, HMAX, get shakeT() { return shakeT; }, set shakeT(v) { shakeT = v; },
  get SIM() { return SIM; }, set SIM(v) { SIM = v; }, update, resetFight() { spirits = makeSpirits(); orbs.length = 0; shots.length = 0; hearts = HMAX; orbCount = 0; atkTok = null; tokCd = 0;
    for (const k in stats) stats[k] = 0; slip.meter = 1; slip.on = false; hero.down = 0; hero.inv = 0; quietShown = false; story.dungeon1Done = false; },
  sim(sec, dt, bot) { const n = Math.round(sec / dt); for (let i = 0; i < n; i++) { if (bot) bot(); update(dt); } },
  openNow() { rune.state = 'open'; rune.sink = rune.slide = rune.bgK = 1; },
  // v0.8 hooks
  story, npcs: () => NPCS, cat: () => CAT, koi: () => KOI, talkTo, talkClose, get talking() { return talk.on; }, havenPrompt}; requestAnimationFrame(t => { last = t; step(t); }); });
}
</script>
